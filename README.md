# FindBack

Next.js App Router frontend and backend with Supabase Auth, PostgreSQL row-level permissions and private Storage. White/black/grey responsive design, Pakistani fictional cases, public reporting/search, private case workflows and staff review.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000. `.env.local` is ignored by Git and already contains the project URL and publishable key supplied in chat. The live schema must be installed before live database pages work.

For a fully labeled, read-only fictional preview without database access:

```powershell
npm run demo
```

Demo mode never saves reports or impersonates a staff session. The original standalone prototype remains in `prototype.html`.

## Supabase setup — required next step

The supplied publishable key can access permitted application data but cannot execute schema migrations. Never share a database password or server secret in chat.

1. In the supplied Supabase project, open **SQL Editor → New query**.
2. Copy the full contents of [`supabase/SETUP.sql`](supabase/SETUP.sql) and click **Run** once. It creates the schema, permission policies, private buckets and 20 fictional sample cases in one transaction. Use a fresh project; do not rerun over an existing installation. Do not run the individual migrations as well.
3. Enable email confirmation in Auth settings. Set **Site URL** to `http://localhost:3000` and allow redirects to `http://localhost:3000/auth/callback` and `http://localhost:3000/auth/accept`. Configure production URLs only when deployment is authorized.
4. Sign up through `/login` and verify your email.
5. In SQL Editor, promote your own verified account (replace the email):

```sql
insert into public.staff_roles(user_id, role)
select id, 'owner' from auth.users where email = 'YOUR-VERIFIED-EMAIL'
on conflict(user_id) do update set role='owner', active=true;
```

6. In Auth password settings, set a suitable minimum length (the UI uses 12 characters), configure recovery/confirmation templates and SMTP limits. Verify both email callback flows with a real test account.
7. Run `npm run check:connection` to confirm the schema is reachable.

Seed cases have no real owner or evidence. They demonstrate public listings and simulated resolved/private cases; create separate verified test accounts to exercise actual claims, assignments and private messages. All names are fictional, including Ahmed Raza, Ayesha Noor, Zainab Fatima, Bilal Hussain, Maryam Ali and Usman Shah.

## Optional server-only integrations

Copy optional variable names from `.env.example` into `.env.local`, never into public variables:

- `SUPABASE_SECRET_KEY`: server-only Supabase secret or legacy service-role key. Used only for owner-authorized invitations, moderated photos, protected anonymous removal writes and operator maintenance. Do not expose it to the browser.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`: configure Cloudflare Turnstile for localhost/domain. Anonymous removal submissions stay disabled until configured; no unprotected fallback exists.
- `RESEND_API_KEY`, `EMAIL_FROM`, `APP_URL`: optional generic update email worker. Supabase Auth emails are separately configured in Supabase.

Restart the dev server after changing environment variables.

## Implemented workflows

- Cookie-based signup/login, verified-email submissions, password recovery and invite acceptance.
- Public approved-case search; always-private found-person reports.
- Pending submissions through validated Next.js APIs and controlled SQL functions.
- Private reporter/team messages, evidence uploads (5 MB), owner-only case workspaces and assigned-moderator permissions.
- Initial risk flags, review decisions, admin assignments and workload-based reviewer suggestion.
- Private tips/claims, independent-admin appeal checks and admin-reviewed reopening.
- Admin-only missing-person closure after recovery-review stage; finder and claimant both confirm item handover.
- Separate homepage consent and link-only sharing.
- Anonymous removal route guarded by CAPTCHA and server-only credentials; admin review can temporarily hide the corresponding report.
- Admin directory/research publishing, change audit, optional case-email preference and dashboard notifications.
- Moderated case photo re-encoding without metadata; private bucket served through a status-checked, no-store route. Resolved/hidden reports stop serving photos.
- Owner-only staff invitations. Public signup never grants a role.

## Checks

```powershell
npm run typecheck
npm test
npm run test:browser
npm run build
```

Database tests execute the actual SQL migrations in embedded PostgreSQL (PGlite), with simulated Supabase Auth/Storage schemas and real PostgreSQL roles/RLS. They do not replace integration testing against your hosted Supabase project.

Browser tests use installed Chrome at the Windows path in `playwright.config.ts`, in desktop and mobile viewport modes. They run the explicitly labeled demo environment on port 3100. Adjust the executable path for a different machine.

## Maintenance

```powershell
node --env-file=.env.local scripts/maintenance.mjs
# Only after reviewing dry-run results:
node --env-file=.env.local scripts/maintenance.mjs --apply
```

The optional worker deletes eligible resolved-case files, then scrubs private case records after 90 days, honoring retention holds. It also sends generic queued case-update emails when configured. **No automatic schedule is installed.** Backups, removal-request retention, log retention, concurrent-worker coordination and operational monitoring need a separate production setup.

## Remaining before real public use

- Apply/verify hosted migrations, owner setup, Auth emails, Storage and multi-account end-to-end workflows.
- Complete Urdu translation of detailed forms, dashboards, validation and messages; primary navigation/homepage RTL is implemented.
- Configure CAPTCHA, staff server credentials, actual email delivery, maintenance schedules and backup/deletion procedures.
- Complete individual center verification, comparable 2022–2026 Pakistan data research and chart reconciliation. Starter statistics are attributed research previews, not a complete national dataset.
- Extend reviewer availability/training metadata, explicit safety-request resolution controls, staff revocation UI, priority editing, assignment inactivity reminders and 30-day follow-up notification scheduling. Current UI surfaces overdue cases but does not run these scheduled processes.
- Finish full report correction/resubmission, withdrawal, dispute/hold controls and request-specific messaging for claimants/tipsters; the current team-message workspace is for case owners and assigned staff.
- Perform upload malware scanning, operational/privacy review, accessibility review, load testing, production monitoring and restoration testing.
- Complete the academic SRS, diagrams and actual post-implementation screenshots/test documentation.

Deployment remains paused. No public service, authority partnership, real recovery or complete production readiness is claimed.
