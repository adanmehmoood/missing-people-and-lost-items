# Current deployment status

- Live application: https://missing-people-and-lost-items.vercel.app
- The homepage now shows only User Portal and Staff Portal choices, followed by
  their separate sign-in pages. It does not query or display case galleries.
- The previous full website overview remains inside the authenticated team
  workspace at `/admin/overview`.
- Staff entrance: https://missing-people-and-lost-items.vercel.app/staff/login
- Team dashboard: `/admin/home`; collection network: `/admin/collections`.
- User entrance: `/login` or `/signup`; own complaints, help, updates and verification stay in the user portal.
- Adan, Rafia, Mairaj, Saman and Zarkish were observed as five active `owner`
  records in the connected Supabase project. Adan's live sign-in and owner
  dashboard were verified. Account passwords and activation SQL are not published.
- The collection access fix redirects an unsigned or non-admin session to staff
  login, then returns an owner/admin directly to collections. Signing into another
  account in the same browser changes the shared session for all tabs.
- User signup requires email/password. Production does not accept arbitrary
  passwords for existing accounts. Email confirmation was disabled by the project
  operator; that does not establish ownership of an entered email address.

## Validation and remaining work

Production build, TypeScript and 23 database/logic tests passed for the collection
fix. Live review, help, research, verification, team and collection sections were
opened. These checks do not certify every hosted workflow or production readiness.
The subsequent portal-choice change passed 8 targeted desktop/mobile browser
checks covering both destinations, Urdu/RTL, staff navigation and user separation.

Staff email invitations still require a server-only Supabase key in Vercel.
The interview planner does not persist candidate records or send appointments.
The collection network currently has no activated partner centers or intake
receipts; no organization partnerships or actual recoveries are claimed.
Hosted migrations 009/010 and complete multi-user, notification, storage,
recovery and handover checks still need explicit verification.

## Academic artifacts

The SRS, test evidence and screenshots in `docs/pbl` were produced before the
latest hosted account activation and login fix. Read them as a dated implementation
snapshot; deployment-paused or account-pending statements in those artifacts are
superseded by this page. Earlier test evidence remains historical evidence.

The editable 15-slide PowerPoint is `output/presentations/FindBack-PBL.pptx`.
The earlier 12-slide HTML presentation remains available separately.
Research limitations and provider configuration notes still apply.
