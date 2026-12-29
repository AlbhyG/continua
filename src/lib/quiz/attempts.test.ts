import { test } from "node:test";
import assert from "node:assert/strict";
import { combineScores, nextQuestionnaireId, shouldCombine, type PreviousAttempt } from "./attempts";

const s = (v: number) => ({ social_attunement: v, empathy: v, self_orientation: v, conscientiousness: v, agency: v, reactivity: v });
const prev = (qid: number, daysAgo: number, own = s(4)): PreviousAttempt => ({
  id: 1, questionnaire_id: qid, taken_at: new Date(Date.now() - daysAgo * 864e5).toISOString(), scores: s(9), attempt_scores: own,
});

test("first attempt is set 1, then alternates", () => {
  assert.equal(nextQuestionnaireId(null), 1);
  assert.equal(nextQuestionnaireId({ questionnaire_id: 1 }), 2);
  assert.equal(nextQuestionnaireId({ questionnaire_id: 2 }), 1);
  assert.equal(nextQuestionnaireId({ questionnaire_id: 17 }), 1); // old random sets
});

test("combines within 60 days on the other set", () => {
  assert.equal(shouldCombine(prev(1, 10), 2), true);
  assert.equal(shouldCombine(prev(1, 61), 2), false);
  assert.equal(shouldCombine(prev(2, 10), 2), false);
  assert.equal(shouldCombine(null, 1), false);
});

test("uses the previous attempt's own scores, not its combined score", () => {
  const p = prev(1, 5, s(4));
  assert.deepEqual(combineScores(s(6), p.attempt_scores!), s(5));
});

test("rounds to one decimal", () => {
  assert.equal(combineScores(s(6.1), s(6.2)).agency, 6.2);
});
