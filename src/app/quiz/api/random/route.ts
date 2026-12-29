import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { findPreviousAttempt, nextQuestionnaireId, FIRST_SET } from "@/lib/quiz/attempts";

// Which question set to take next. (The route keeps its old name; it no
// longer picks at random.) Everyone starts on set 1, and each later attempt
// alternates between sets 1 and 2. See src/lib/quiz/attempts.ts.
export async function GET(request: NextRequest) {
  const token = request.cookies.get("anonymous_token")?.value ?? null;
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ id: FIRST_SET });

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let personId: string | null = null;
  if (user) {
    const { data: self } = await admin
      .from("people")
      .select("id")
      .eq("owner_user_id", user.id)
      .eq("is_self", true)
      .maybeSingle();
    personId = self?.id ?? null;
  }

  const previous = await findPreviousAttempt(admin, {
    personId,
    anonymousToken: personId ? null : token,
  });
  return NextResponse.json(
    { id: nextQuestionnaireId(previous) },
    { headers: { "Cache-Control": "no-store" } }
  );
}
