# FindBack: separated workspaces and recovery workflows

Latest extension: see `RECOVERY-OPERATIONS.md`. `/user` is the minimal complaint portal; `/admin/cases/[id]` is the separate staff review route. Migration 006 adds agreed collection centers, receipts and reviewed match notifications. The help directory now includes 35 official-source contacts with per-entry source dates and explicit coverage limits.

## Implemented

- `/reports`: approved public listings, grouped missing people / lost / found items. No account needed to browse.
- `/signup` and `/login`: ordinary user registration and sign-in. Verified accounts submit reports, private tips and claims.
- `/dashboard`: authenticated account's own reports and updates. Signed-out visitors see an account entrance, never invented personal records.
- `/staff/login` and `/admin`: separate invited staff entrance. Server and database permissions still determine actual access. User signup never grants staff access.
- `/how-it-works`: missing-person recovery, item handover, team responsibilities and emergency limitations.
- Item detail pages suggest approved opposite-type listings with the same city/category within 30 days. Preview and real reports never match each other. Suggestions are leads, not proof of ownership.
- Approved real report pages offer link-only WhatsApp/Facebook sharing. Localhost and preview records cannot be shared through these buttons as real public reports. No external post is sent automatically.
- Private case workspace includes an admin handoff log: recipient organization, official channel, acknowledgement/reference, minimum shared information and permission confirmation. Assigned reviewers may read; ordinary users and public visitors cannot read it. Records are append-only and audited. No automated police integration or dispatch is claimed.
- Existing private messaging, assignment, recovery verification, independent appeals, dual item handover confirmation and invite-only staff remain in place.

## Database update for the existing Supabase project

Run `supabase/migrations/005_coordination.sql` if it has not yet been applied, then `006_collection_network.sql`, once each in Supabase SQL Editor. Do not rerun SETUP.sql against the existing database. New tools display setup notices until their migrations are applied. Coordination and collection records are removed by the existing 90-day retention scrub; the maintenance worker still needs scheduling before public launch.

For a brand-new database, regenerated SETUP.sql includes migration 005.

## Still required before live use

- The local preview intentionally disables sign-in and writes. Use the normal configured runtime to test real Supabase accounts.
- Owner email/account and first staff invitations have not been supplied/configured. Never share passwords or server secret keys in chat.
- Configure email verification, allowed auth redirect URLs and server-only credentials locally for staff invitation/photo operations. Test actual user and staff sessions against the hosted database.
- No deployment, external department contact or social-media posting has been performed.
- The later directory extension adds official-source contact numbers; they are not call-verified. Unknown hours and incomplete regional facility coverage remain explicit. Legal processes, agreements and local availability need operational review before public launch.

## Team operations

Adan, Saman, Rafia, Zarkish and Mairaj are the five founding owners, with equal all-case and hiring permissions. Assign one responsible reviewer per case. See FIVE-OWNER-SETUP.md and migration 007 for the current access model. Invite new staff only after role/training review. Give moderators assigned cases; admins make final assignments. Do not call a contact verified merely because the reporter's email is verified. Confirm leads and recovery independently. Ask an uninvolved admin to review appeals. Staff review hours remain 6–10 p.m. PKT, not emergency coverage.
