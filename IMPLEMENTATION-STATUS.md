# FindBack implementation status

## Connected and verified

- Next.js 16 App Router frontend/backend builds and TypeScript checks pass.
- Supabase URL and public key are configured in ignored `.env.local`.
- The normal local server uses Supabase; the separate read-only preview is explicitly labeled and disables writes.
- Email/password signup needs no confirmation email after the user changed the hosted Confirm email setting to OFF. A read-only settings check confirmed signup and email provider enabled, confirmation disabled. The signup UI opens the complaint portal only when a real session is returned.
- Hosted database migrations 001–008 are now present. Updates 005–008 were applied in the SQL Editor with a successful transaction result. Public views are reachable; anonymous access to private tables/functions remains denied.
- 21 embedded PostgreSQL/logic tests pass. Thirty read-only preview browser checks pass. Four session-flow checks are skipped in preview and passed separately on desktop/mobile with mocked provider responses against the connected local runtime.

## Implemented workflows

- Two main entry links: `/user` combines the complaint form, own complaints and updates on one page; `/admin` is the main authorized workspace with missing people, lost/found items, search, help, research, collection/matching and team section links. The existing visual overview remains available. Legacy `/report` links redirect into the complaint form on `/user`. Shared main navigation does not change database or administrative permissions.
- Users see only their own private cases, messages and updates. Found-person reports remain private; public listings are team-approved minimum fields.
- Five-owner model for Adan, Saman, Rafia, Zarkish and Mairaj. Named assignment identifies a responsible reviewer. Hired admins have all-case access; moderators only assigned cases. Owner invitations and hired-staff activation/revocation are separate from public signup.
- Paginated/filterable staff case queue, private evidence, review decisions, priority/dispute holds, report correction/resubmission and withdrawal.
- Private tip/claim/support conversations for the author and team. Report ownership does not reveal another user's private tip thread.
- Collection center activation after agreement, private intake receipts, rule-based item suggestions and team-reviewed dashboard notifications.
- Missing-person recovery verification and admin closure; item handover requires both parties' confirmations.
- Existing 90-day retention scrub honors holds and cascades through new private conversations, receipts and match records. Scheduling remains pending.
- Official-source help directory with 35 contacts, geographic filters, source dates and explicit coverage/telephone-verification limits. Listings do not imply partnerships.
- Public report sharing is link-only; local/preview reports are not shared as real public cases.

## Visual implementation

Black/white/grey with restrained red accents. Missing-person-first public pages retain lost/found item galleries. Preview portraits are AI-generated illustrations restricted to `is_demo` records; real cases use approved uploaded images. User screenshots/maps remain design references, not live tracking or face identification.

## Still required

- Five owner accounts are now active in hosted Supabase; remaining provider and full multi-account workflow checks are described in docs/DEPLOYMENT-STATUS.md.
- Hosted multi-account testing of real signup, case submission, staff review, storage, private threads and handover. Mocked browser sessions and embedded PostgreSQL do not replace this.
- Server-only invitation/photo credentials, CAPTCHA for anonymous removal, optional mail provider, scheduled maintenance, backups and monitoring.
- Real organization agreements and physical collection operations. No partner centers or recoveries have been invented.
- Complete Urdu translation, source rechecks, instructor metadata, final academic review and production-readiness work.

The application is deployed on Vercel; see docs/DEPLOYMENT-STATUS.md. Never rerun SETUP.sql or the already-applied UPGRADE_EXISTING.sql against the current project. Add future changes as new migrations.

## PBL documentation package

The docs/pbl package now includes the ten-section English SRS, 32 FRs, 12 NFRs, use-case descriptions, 19 detailed database test cases, traceability, 22 actual preview screenshots, a 12-slide HTML presentation and demo/viva guides. Additional editable architecture, ER, navigation and reconstructed wireframe diagrams are in docs/design. The recorded final suite has 23 database/logic passes and 48 browser passes, with 8 provider-session checks skipped in the local arbitrary-credentials runtime. Instructor name/username, hosted integration and migrations 009/010 remain unconfirmed. Wireframes are honestly labelled reconstructed after implementation.
