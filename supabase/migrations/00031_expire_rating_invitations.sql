-- Delete unanswered "How Others See You" invitations after 30 days, every day,
-- as 00027 does for comparisons. Until now they were cleared only when someone
-- opened those pages (src/lib/ratings/service.ts, which still does it too).
DO $$
BEGIN
  CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA pg_catalog;
  PERFORM cron.schedule(
    'continua-expire-ratings',
    '27 9 * * *',
    $job$
      DELETE FROM public.ratings
      WHERE status = 'invited' AND created_at < NOW() - INTERVAL '30 days';
      DELETE FROM public.rating_invite_log
      WHERE sent_at < NOW() - INTERVAL '1 day';
    $job$
  );
EXCEPTION WHEN OTHERS THEN
  RAISE NOTICE 'pg_cron not available (%); the app-side cleanup still runs.', SQLERRM;
END
$$;
