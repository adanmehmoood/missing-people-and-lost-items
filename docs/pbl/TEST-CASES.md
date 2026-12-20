# FindBack detailed test cases

Environment: embedded PostgreSQL through PGlite, simulated Supabase auth/storage schemas and actual PostgreSQL RLS roles. These are automated local database results, not hosted user recovery trials. Full evidence: [database-results.txt](evidence/database-results.txt).

## TC-01 verified report is created pending, not public

- **Description:** Verify verified report is created pending, not public.
- **Preconditions:** Authenticated reporter with complete person fixture.
- **Steps:** 1. Submit via submit_case → 2. query public view as anonymous.
- **Expected result:** Case reference exists in pending state; public view excludes it.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → verified report is created pending, not public.

## TC-02 unassigned moderator cannot read case or private evidence

- **Description:** Verify unassigned moderator cannot read case or private evidence.
- **Preconditions:** Moderator not assigned to the case.
- **Steps:** 1. Read cases and case_private as unassigned moderator.
- **Expected result:** No private rows are returned.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → unassigned moderator cannot read case or private evidence.

## TC-03 public cannot read base case table

- **Description:** Verify public cannot read base case table.
- **Preconditions:** Anonymous database role.
- **Steps:** 1. Attempt SELECT on base cases table.
- **Expected result:** Permission is denied.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → public cannot read base case table.

## TC-04 ordinary owner cannot approve own case

- **Description:** Verify ordinary owner cannot approve own case.
- **Preconditions:** Ordinary reporter owns a pending case.
- **Steps:** 1. Call review_case with published decision.
- **Expected result:** Reporter cannot approve their own case.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → ordinary owner cannot approve own case.

## TC-05 admin assignment allows moderator review

- **Description:** Verify admin assignment allows moderator review.
- **Preconditions:** Active admin and moderator; pending case.
- **Steps:** 1. Admin assigns moderator → 2. moderator reviews → 3. inspect public view.
- **Expected result:** Assigned review succeeds; public projection omits internal owner/priority fields.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → admin assignment allows moderator review.

## TC-06 tip goes to reviewer and author, not reporter

- **Description:** Verify tip goes to reviewer and author, not reporter.
- **Preconditions:** A second reporter submits a tip.
- **Steps:** 1. Read requests as case owner, then assigned reviewer.
- **Expected result:** Reporter cannot see third-party tip; assigned reviewer can.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → tip goes to reviewer and author, not reporter.

## TC-07 missing-person closure requires reviewer stage and admin

- **Description:** Verify missing-person closure requires reviewer stage and admin.
- **Preconditions:** Person case and authorized reviewer/admin.
- **Steps:** 1. Try direct closure → 2. enter recovery review → 3. try moderator closure → 4. close as admin.
- **Expected result:** Direct/moderator closure rejected; admin closure after verification succeeds and removes listing.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → missing-person closure requires reviewer stage and admin.

## TC-08 found-person report cannot be published

- **Description:** Verify found-person report cannot be published.
- **Preconditions:** Authenticated user submits found-person case.
- **Steps:** 1. Attempt to approve it as published.
- **Expected result:** Publishing is refused; record remains private.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → found-person report cannot be published.

## TC-09 found-item claim accepts proof and requires two confirmations

- **Description:** Verify found-item claim accepts proof and requires two confirmations.
- **Preconditions:** Found item, proof claim and approved ownership.
- **Steps:** 1. Approve claim → 2. claimant confirms → 3. inspect status → 4. finder confirms.
- **Expected result:** One confirmation leaves case open; both resolve item.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → found-item claim accepts proof and requires two confirmations.

## TC-10 user cannot grant staff privileges or change case state directly

- **Description:** Verify user cannot grant staff privileges or change case state directly.
- **Preconditions:** Ordinary authenticated user.
- **Steps:** 1. Attempt staff_roles insert and direct cases status update.
- **Expected result:** Privilege escalation and direct unauthorized status change are denied.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → user cannot grant staff privileges or change case state directly.

## TC-11 anonymous removal data is not publicly readable or directly writable

- **Description:** Verify anonymous removal data is not publicly readable or directly writable.
- **Preconditions:** Anonymous role and removal-request table.
- **Steps:** 1. Try to read table and directly insert a request.
- **Expected result:** Both are denied; protected server flow is required.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → anonymous removal data is not publicly readable or directly writable.

## TC-12 retention cleanup cannot be called by a normal user

- **Description:** Verify retention cleanup cannot be called by a normal user.
- **Preconditions:** Ordinary user and resolved case.
- **Steps:** 1. Call purge_resolved_case as that user.
- **Expected result:** Cleanup operation denied.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → retention cleanup cannot be called by a normal user.

## TC-13 remaining migrations and fictional seed apply and do not duplicate

- **Description:** Verify remaining migrations and fictional seed apply and do not duplicate.
- **Preconditions:** Baseline schema and illustrative seed.
- **Steps:** 1. Apply remaining early migrations → 2. seed twice → 3. query records.
- **Expected result:** Seed remains nonduplicated; private found-person records remain absent from public view.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → remaining migrations and fictional seed apply and do not duplicate.

## TC-14 coordination is admin-written, assigned-reviewer readable, and never public

- **Description:** Verify coordination is admin-written, assigned-reviewer readable, and never public.
- **Preconditions:** Admin, assigned moderator and unrelated user.
- **Steps:** 1. Admin writes coordination → 2. compare authorized/unauthorized reads.
- **Expected result:** Only permitted team readers see referral records; no public access.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → coordination is admin-written, assigned-reviewer readable, and never public.

## TC-15 collection network requires agreed centers and reviewed item matches before user notification

- **Description:** Verify collection network requires agreed centers and reviewed item matches before user notification.
- **Preconditions:** Migrated collection schema and supported cases.
- **Steps:** 1. Test center agreement, same-city receipt, match review and user notification guards.
- **Expected result:** Invalid agreement/intake/match paths rejected; authorized reviewed path produces notification.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → collection network requires agreed centers and reviewed item matches before user notification.

## TC-16 five founders bootstrap atomically as owners, with all-case access and hired-staff control

- **Description:** Verify five founders bootstrap atomically as owners, with all-case access and hired-staff control.
- **Preconditions:** Fixture users representing founders and staff.
- **Steps:** 1. Run guarded founder bootstrap and test hired-staff management.
- **Expected result:** Atomic mapping and owner/admin/moderator permissions behave as asserted; no hosted promotion occurs.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → five founders bootstrap atomically as owners, with all-case access and hired-staff control.

## TC-17 corrections requeue approval, request threads stay private, and dispute holds block cleanup

- **Description:** Verify corrections requeue approval, request threads stay private, and dispute holds block cleanup.
- **Preconditions:** Existing complaint, private requests and retention hold.
- **Steps:** 1. Correct/resubmit → 2. test thread access → 3. hold old resolved case → 4. release hold and purge.
- **Expected result:** Corrections requeue review; threads stay private; hold blocks cleanup until released.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → corrections requeue approval, request threads stay private, and dispute holds block cleanup.

## TC-18 private user updates require review, verified reunion or approved ownership, and honor retention

- **Description:** Verify private user updates require review, verified reunion or approved ownership, and honor retention.
- **Preconditions:** Migration 009 with person/item cases and claimants.
- **Steps:** 1. Test sender permission, reunion stage/consent, ownership approval, recipient access and purge.
- **Expected result:** Unauthorized sends denied; verified paths allowed; retained private updates cleaned up as tested.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → private user updates require review, verified reunion or approved ownership, and honor retention.

## TC-19 new complaints notify only active owners and admins and keep recipient inboxes private

- **Description:** Verify new complaints notify only active owners and admins and keep recipient inboxes private.
- **Preconditions:** Migration 010 and active/inactive staff fixtures.
- **Steps:** 1. Submit complaint → 2. read recipient inboxes → 3. deactivate admin → 4. submit next complaint.
- **Expected result:** Active owner/admin notifications created; unrelated user/moderator denied; inactive admin not notified.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → new complaints notify only active owners and admins and keep recipient inboxes private.

## Browser and build coverage

Desktop/mobile checks include local email entry without provider writes, user/admin separation, category result navigation, hospital/shelter listings, complaint field changes, admin navigation, interview planning, privacy notices, search and preview mutation blocking. See [TEST-REPORT.md](TEST-REPORT.md) for exact run totals and skipped-session limitations.
