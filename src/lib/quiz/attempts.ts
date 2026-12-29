import type { SupabaseClient } from "@supabase/supabase-js";
import type { AxisScores } from "./scoring";

// Which questions people get, and when two attempts are combined
// (December 2026, migration 00032).
//
// Everyone takes set 1 first. Each later attempt alternates between set 1 and
// set 2. A retake within COMBINE_WINDOW_DAYS of the attempt just before it is
// combined with that attempt for the headline score; a later retake stands on
// its own. Only two attempts are ever combined: the new one and the one just
// before it (using that one's own scores, not its combined score).

export const FIRST_SET = 1;
export const SECOND_SET = 2;
export const COMBINE_WINDOW_DAYS = 60;

const AXES: (keyof AxisScores)[] = [
  "social_attunement",
  "empathy",
  "self_orientation",
  "conscientiousness",
  "agency",
  "reactivity",
];

export interface PreviousAttempt {
  id: number;
  questionnaire_id: number;
  taken_at: string;
  scores: Partial<AxisScores> | null;
  attempt_scores: Partial<AxisScores> | null;
}

// Set 1 unless the attempt just before was on set 1.
export function nextQuestionnaireId(previous: Pick<PreviousAttempt, "questionnaire_id"> | null): number {
  return previous?.questionnaire_id === FIRST_SET ? SECOND_SET : FIRST_SET;
}

// The previous attempt's own scores (older rows only have scores).
export function ownScores(attempt: PreviousAttempt): Partial<AxisScores> | null {
  return attempt.attempt_scores ?? attempt.scores;
}

// Whether a new attempt on questionnaireId, taken at `now`, should be combined
// with the previous attempt.
export function shouldCombine(
  previous: PreviousAttempt | null,
  questionnaireId: number,
  now: Date = new Date()
): previous is PreviousAttempt {
  if (!previous) return false;
  if (previous.questionnaire_id === questionnaireId) return false;
  const own = ownScores(previous);
  if (!own || !AXES.every((axis) => Number.isFinite(own[axis]))) return false;
  const ageMs = now.getTime() - new Date(previous.taken_at).getTime();
  return ageMs >= 0 && ageMs <= COMBINE_WINDOW_DAYS * 24 * 60 * 60 * 1000;
}

// Every questionnaire has six questions per axis, so averaging the two
// attempts' axis scores equals scoring all twelve answers together.
export function combineScores(a: Partial<AxisScores>, b: Partial<AxisScores>): AxisScores {
  const out = {} as AxisScores;
  for (const axis of AXES) {
    out[axis] = Math.round(((Number(a[axis]) + Number(b[axis])) / 2) * 10) / 10;
  }
  return out;
}

// The most recent attempt by this person: by their "self" person when signed
// in, otherwise by this browser's anonymous token (results not yet attached
// to an account).
export async function findPreviousAttempt(
  db: SupabaseClient,
  who: { personId?: string | null; anonymousToken?: string | null }
): Promise<PreviousAttempt | null> {
  if (!who.personId && !who.anonymousToken) return null;
  let query = db
    .from("quiz_results")
    .select("id, questionnaire_id, taken_at, scores, attempt_scores")
    .order("taken_at", { ascending: false })
    .limit(1);
  query = who.personId
    ? query.eq("person_id", who.personId)
    : query.eq("anonymous_token", who.anonymousToken as string).is("user_id", null);
  const { data, error } = await query.maybeSingle();
  if (error || !data) return null;
  return data as PreviousAttempt;
}
