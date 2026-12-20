# FindBack

Live app: https://missing-people-and-lost-items.vercel.app

- [Current deployment and account status](docs/DEPLOYMENT-STATUS.md)
- [SRS and PBL documentation](docs/pbl/README.md)
- [Editable 15-slide PowerPoint](output/presentations/FindBack-PBL.pptx)
- [Editable system design diagrams](docs/design/FindBack-Design.drawio)
- [Editable UML diagrams](docs/uml/FindBack-UML.drawio)
- [Downloadable academic package](FindBack-PBL-Submission.zip)

Next.js App Router frontend and backend with Supabase Auth, PostgreSQL row-level permissions and private Storage. White/black/grey responsive design, Pakistani fictional cases, public reporting/search, private case workflows and staff review.

## Run locally

Latest portal flow: `/login` and `/signup` open the local user preview; `/staff/login` opens the local admin preview, landing on `/admin/preview/home`. In development on localhost, any valid email and non-empty password work, including old `?mode=live` links. These entries do not create accounts, save complaints or unlock private Supabase records. Production retains real authentication and staff permissions.

The user preview includes complaint type selection and a non-submitting form, help and case updates. The admin navigation includes the main website, collection network, review desk, verification, new complaints, updates, help, official contacts, recovery steps and hiring requirements/interview time planning. The interview planner is temporary page state.

Migrations `009_user_case_updates.sql` and `010_new_complaint_notifications.sql` are tested locally but are not confirmed applied to the connected Supabase project. Apply each once after 001–008 to enable private handover updates and new-complaint notifications for active owners/admins. Five founder accounts are active as owners; see docs/DEPLOYMENT-STATUS.md for current hosted validation.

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

## Supabase setup

The connected project already has migrations 001–008. Do not rerun `supabase/SETUP.sql` or the already-applied `UPGRADE_EXISTING.sql` there. Those scripts are for a fresh database or the documented earlier schema respectively. Add future changes as new numbered migrations.

For a new project only, run `supabase/SETUP.sql` once. Keep credentials in `.env.local`, never Git or browser code. The public key cannot execute migrations or manage authentication settings.

The current signup policy is **email + password with Confirm email OFF**, as explicitly selected by the user. Supabase returns a session immediately for new accounts; this does not establish ownership of the email address. Password recovery and staff invitation acceptance use separate email flows. See `EMAIL-PASSWORD-SIGNUP.md`.

The five founders are **Adan, Saman, Rafia, Zarkish and Mairaj**, all Owners. Actual emails/accounts have not been supplied for role activation. Use `FIVE-OWNER-SETUP.md` and `supabase/BOOTSTRAP_FOUNDERS.sql` only after matching the correct registered accounts. Signup never grants staff privileges.

Configure local Site URL and allowed callback/recovery URLs for the hostname in use (`127.0.0.1:3000` or `localhost:3000`). Match `/auth/callback` and `/auth/accept`. The Vercel application is deployed; see docs/DEPLOYMENT-STATUS.md for current links and validation.

Run `npm run check:connection` to verify public schema access. Public seed records are fictional demonstrations without real owners or evidence. Keep them separate from actual reports and outcome statistics.

## Optional server-only integrations

Copy optional variable names from `.env.example` into `.env.local`, never into public variables:

- `SUPABASE_SECRET_KEY`: server-only Supabase secret or legacy service-role key. Used only for owner-authorized invitations, moderated photos, protected anonymous removal writes and operator maintenance. Do not expose it to the browser.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`: configure Cloudflare Turnstile for localhost/domain. Anonymous removal submissions stay disabled until configured; no unprotected fallback exists.
- `RESEND_API_KEY`, `EMAIL_FROM`, `APP_URL`: optional generic update email worker. Supabase Auth emails are separately configured in Supabase.

Restart the dev server after changing environment variables.

## Implemented workflows

- Cookie-based email/password signup/login, signed-in submissions, password recovery and invite acceptance.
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

See `FOLLOWUP-UPDATE.md` and `IMPLEMENTATION-STATUS.md` for current scope and verification.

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
- Extend reviewer availability/training metadata, explicit safety-request resolution controls, assignment inactivity reminders and 30-day follow-up notification scheduling. Current UI surfaces overdue cases but does not run these scheduled processes.
- Verify the new report correction/resubmission, withdrawal, dispute holds and request-specific private conversations with real hosted accounts. These are implemented in migration 008.
- Perform upload malware scanning, operational/privacy review, accessibility review, load testing, production monitoring and restoration testing.
- Complete the academic SRS, diagrams and actual post-implementation screenshots/test documentation.

The application is deployed on Vercel. No authority partnership, real recovery or complete production readiness is claimed. See docs/DEPLOYMENT-STATUS.md.
