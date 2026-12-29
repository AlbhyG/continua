-- Steadier scores (December 2026).
--
-- Everyone now takes question set 1 first, and a retake alternates to set 2.
-- When a retake comes within 60 days of the attempt before it, the headline
-- score combines the two attempts (72 answers instead of 36). A retake after
-- 60 days stands on its own, so real change still shows.
--
-- scores                  the headline score: combined when a retake was combined,
--                         otherwise the attempt's own. Comparisons, shares, ratings
--                         and the latest orb all read this, as before.
-- attempt_scores          this attempt's own scores, from its 36 answers alone.
--                         The history chart and history cards read this.
-- answers                 every answer (1–5), in question order, so the
--                         questions themselves can be analyzed later.
-- combined_with_result_id the earlier attempt this one was combined with.
--
-- Older rows keep these new columns empty; code falls back to scores.

alter table public.quiz_results
  add column if not exists attempt_scores jsonb,
  add column if not exists answers smallint[],
  add column if not exists combined_with_result_id bigint
    references public.quiz_results(id) on delete set null;
