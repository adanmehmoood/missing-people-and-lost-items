# Local workspace entry

In `next dev` on localhost only, `/staff/login` offers email/password entry into an isolated example workspace. Any syntactically valid email and any non-empty password are accepted for this preview. The form does not call Supabase Auth, save credentials, issue tokens, set staff roles or create accounts.

`/admin/preview` uses invented fixtures supplied by the server. Search, selection, assignment, status walkthrough and example messages run in component memory and reset on refresh. It cannot read or mutate real complaints. Production and non-local hosts receive a 404 for the preview route.

Real staff sign-in is explicitly available at `/staff/login?mode=live`. It continues to authenticate through Supabase and checks the active server-managed role. `/admin`, real APIs, database permissions, owner setup and real-case workflows remain protected.

Local collection tools are at `/admin/preview/collections`. In development, opening `/admin/collections` without an owner/admin role redirects to this isolated preview instead of an access-required screen. Example center creation, pausing and same-city receipt exercises stay in memory. Authorized owner/admin accounts still use the real collection workspace; production access rules remain enforced.

This is a visual/workflow preview, not a real account or recovery system. It is clearly labeled throughout; no claim of saved case decisions, delivered messages or actual partnerships is made.
