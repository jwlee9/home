# Manual database check

The GitHub Actions workflow `Scheduler database check` is manual-only. It no
longer runs on a schedule or attempts to keep the free Supabase project active.
Run it from GitHub Actions if you need to check database availability.

It uses the public key already shipped with the website. No private database
credentials or service-role keys are needed. It looks up a deliberately nonexistent
slug and recognizes only the exact PostgreSQL `P0002` / HTTP 500 response from
`get_schedule`. This confirms that the database query executed without fetching
participants or creating fake events. Other errors fail the workflow, without
printing response data. Enable GitHub Actions failure notifications to notice them.

This check does not prevent inactivity pauses. An already-paused project must be
resumed manually in Supabase. Do not rely on a free project for guaranteed
rehearsal availability.

References:
- https://supabase.com/docs/guides/platform/free-project-pausing
