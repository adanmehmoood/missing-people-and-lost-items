# FindBack: five founding owners

The founding owners are **Adan, Saman, Rafia, Zarkish and Mairaj**. Each has a separate verified account with the same owner permissions: all cases, private evidence and requests, assignment, collection network, staff invitations and hired-staff access management. Names alone never create permissions.

## Three portals

- `/user`: signup/login, file a complaint, view only your own complaints, status and case conversations, and access the help directory. Ordinary sign-in and email verification return here.
- `/reports`: approved minimum public listings and private tip/claim entry. No private complaints, contacts or evidence are public.
- `/admin`: paginated and filterable case queue. Owners/admins see all cases; future moderators see assigned cases. Assignment names one responsible reviewer without removing other owners’ access.
- `/admin/team`: the five-owner roster, hired-staff roles, activation/deactivation and owner-only invitations. Founders are not editable through hired-staff controls.

## Existing database activation

Apply missing migrations in order: `005_coordination.sql`, `006_collection_network.sql`, `007_team_management.sql`. Do not rerun SETUP.sql against the existing project. Only run each unapplied migration once.

1. Obtain the actual email address for each founder. No passwords or secret keys are needed in chat.
2. Each founder signs up and verifies their email in the configured normal runtime. The preview runtime disables authentication and writes.
3. In `supabase/BOOTSTRAP_FOUNDERS.sql`, replace the five email placeholders with the correct verified emails. Run the script once in Supabase SQL Editor. It initializes all five owners atomically; missing/unverified/duplicate accounts abort the setup. It refuses to run if owner setup already exists.
4. Sign in via `/staff/login` and check the roster. No founder account has been created or promoted by this coding session because verified email addresses have not been supplied.
5. Configure the server-only Supabase invitation key locally before using owner invitations. Owners choose Admin (all cases) or Moderator (assigned cases) for hires. Do not put server secrets into chat or Git.
6. Reassign active cases before deactivating a hired staff member. Staff changes and assignments are audited. Founding owner role changes require a separate deliberate administrative process.

Existing cases, messages, referral handling, medical directory and collection workflows remain available. New partner organizations still require real agreement; the software does not create partnerships or dispatch assistance. Deployment remains paused. Hosted multi-account testing is still required after activation.
