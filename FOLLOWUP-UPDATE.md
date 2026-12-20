# Complaint follow-up and hosted database update

## Completed

- Complaint owners can correct editable reports and resubmit them for review. Previously published reports disappear from public view until reapproved. Report kind, ownership and preview flag cannot be changed through the revision function.
- Owners can withdraw eligible complaints. Closed/recovery-verification cases require the existing reviewed process.
- Tips, ownership claims and support requests have separate private author/team conversations. A missing-person report owner cannot read someone else's private tip conversation merely because it concerns their case.
- Authorized admins can set case priority and place/remove a private retention hold with a reason. Holds block the 90-day scrub; removing a hold is audited.
- Existing coordination, collection, item-match and five-owner staff-management schema is now present on the hosted Supabase project. Migrations 005–008 were applied atomically through the project SQL Editor; the UI returned “Success. No rows returned”. No founder roles, test accounts or collection partners were created.
- Read-only post-update checks confirmed public views are reachable while anonymous queries to coordination, centers, matches, request messages and staff-directory RPC receive permission-denied responses.
- Preview builds use `.next-preview` so read-only UI checks can run separately from the normal connected local server.

## Verification

21 embedded PostgreSQL/logic tests passed, including correction authorization/reapproval, private request threads, retention holds, five-owner initialization and collection receipts. Production build passed. Four mocked-provider signup checks passed on desktop/mobile without creating real accounts or sending emails. The full preview suite passed 30 checks; its four session-flow checks were intentionally skipped there because preview disables signup, and passed separately against the connected runtime with mocked provider responses.

## Activation still required

The five founding owner emails have not been supplied. Account roles therefore remain unassigned by this task; use the reviewed founder bootstrap procedure only with the correct signed-up accounts. Hosted multi-account end-to-end testing of real complaint submission, owner review, storage and handover is still required. Staff invitations/moderated photos require a locally configured server key. External mail, CAPTCHA and maintenance scheduling remain separate configuration work. Deployment is paused.

`UPGRADE_EXISTING.sql` records the already-applied upgrade and deliberately refuses a repeat run. Future changes should use new numbered migrations. Do not rerun SETUP.sql or this combined upgrade on the current project.
