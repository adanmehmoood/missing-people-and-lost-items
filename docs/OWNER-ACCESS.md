# FindBack owner access

The five intended founding owners are Adan Mehmood, Rafia, Muhammad Mairaj,
Saman and Zarkish. The application stores their access as the `owner` role;
the dashboard displays that role as **Superadmin**.

Names on the dashboard do not create or activate accounts. Placeholder email
addresses must not be promoted. Passwords are managed by Supabase Auth and
must never be placed in source files, SQL migrations or a shared credentials list.

## Activate the five real accounts

1. Each founder signs up with an email address they actually control and their
   own password. With Supabase email confirmation disabled, successful signup
   returns a session immediately; no confirmation email is required by the app.
2. An authorized Supabase project operator reviews the five existing Auth users.
3. Complete `supabase/BOOTSTRAP_FOUNDERS.sql` with those actual emails and run it
   in the project SQL Editor. The script checks all five accounts before assigning
   owner roles. If owners already exist, review them rather than rerunning bootstrap.
4. Sign in at `/staff/login`. The authenticated owner lands on `/admin/home`.

## Hosted requirements

- Apply migrations 009 and 010 if not already installed: private verification,
  progress and handover updates; new complaint notifications for active admins.
- Staff invitations require `SUPABASE_SECRET_KEY` in Vercel's server environment.
  Set it directly in Vercel; never put it in chat, GitHub or a `NEXT_PUBLIC_` variable.
- The existing interview planner is a planning aid that resets on refresh. It
  does not send meeting invitations, save candidate applications or hire staff.
- User signup does not grant staff permissions. User verification screens filter
  by the signed-in complaint owner, in addition to database row-level security.
- Arbitrary credential entry is a development-only preview; deployed portals
  require a real Supabase session and preserve private case access controls.
