# FindBack Software Requirements Specification

Software Engineering PBL Project<br>
Program and section: BSCS A<br>
Team: Adan Mehmood F25605125; Rafia F25605151; Saman Abdul Manan F25605114; Zarkish F25605101; Muhammad Mairaj F25605158<br>
Instructor: To be supplied by the team<br>
Submission deadline in supplied brief: 30 December 2026 before 11:59 p.m.<br>
Document version: 1.0 academic review draft

This specification follows the supplied PBL template. It defines FindBack, documents its implemented design, and links to evidence. Functional requirements describe the intended real service. The current local any-email entry is a clearly labelled demonstration and does not create a real authenticated account or save live complaints. Requirements, implementation and validation status are distinguished throughout; this document does not certify a public service launch.

## 1. Introduction

### 1.1 Problem Identification

People who lose a possession or cannot locate a family member need a consistent way to record details, contact appropriate services and follow progress. Messages distributed across informal channels can omit useful descriptions, expose private contact information and leave stale reports online. Lost items also require ownership checks so that a finder does not return an item to an unrelated claimant. These are information coordination and verification problems that software can help organize; recovery itself remains dependent on people and relevant organizations.

FindBack addresses reporting, review and follow-up across Pakistan. The design treats missing-person information as sensitive and separates public descriptions from private evidence. Hospitals, police, shelters and welfare organizations retain responsibility for their own records and procedures. FindBack does not obtain privileged access to those records or automatically track a person.

### 1.2 Purpose of Selecting This Project

The topic combines a community reporting need with the full software engineering lifecycle. It supports identifiable stakeholders, measurable requirements, relational database design, permission rules, state transitions, user interfaces and meaningful tests. The team selected a combined people-and-items system because both need reporting and follow-up, while their verification and closure rules differ. This distinction provides a practical opportunity to model business rules instead of building only static pages.

### 1.3 Project Description

FindBack is a responsive Next.js application with frontend pages and server API routes, backed by Supabase authentication, PostgreSQL and private file storage. The user portal contains a complaint form, help contacts and private updates. The admin portal opens the visual website overview after sign-in and provides collection management, a review desk, verification, new complaints, updates, help, official contacts, recovery guidance and hiring functions. Public approved listings and the research library remain separate from private case data.

The five intended founding owners are the members listed on the cover. Listing their names does not activate live owner accounts; actual account mapping and protected setup remain required. The planned review session is daily from 6 to 10 p.m. Pakistan time. Submitting a complaint is not emergency dispatch.

### 1.4 Project Scope

Included: four complaint categories; privacy-separated records; role-controlled review and assignment; private case and request conversations; proof-based item claims; possible item matches; agreed collection-point records and intake receipts; recovery verification; user/admin notifications; sourced help directory; guidance/research library; local demonstration; public source repository.

Excluded from the initial release: automatic person tracking, GPS surveillance, facial recognition, CCTV integration, automatic access to hospital/shelter/police records, guaranteed recovery, emergency dispatch, payments and a production AI investigator. The research center is a curated library. Phone OTP and external update delivery depend on services and configuration not currently provided.

Limitations: nationwide coverage is a design scope, not a claim that every Pakistani facility is listed. Current directory entries are source-linked contacts, not partner agreements. Local arbitrary-credentials preview cannot accept real complaints. Migrations 009 and 010 are present and tested locally but hosted installation is not confirmed. No live service deployment has been authorized. Load, accessibility and hosted multi-account integration testing are incomplete.

### 1.5 Target Users / Stakeholders

| Stakeholder | Role and information boundary |
|---|---|
| Reporter | Submits a complaint; follows own private case and messages |
| Finder / claimant | Reports a found item or supplies private ownership proof; confirms handover |
| Missing person / representative | Can request private safety-related removal through the protected support process |
| Owner | All-case oversight, founder setup, staff selection/invitations and account access management |
| Admin | All-case review, assignment, organization coordination and person-case closure |
| Moderator | Reviews only assigned private cases and permitted request threads |
| Police / hospitals / shelters / welfare centers | External referral organizations; no automatic access or partnership is implied |
| Instructor | Reviews SRS, source code, diagrams, tests and live/local demonstration |

## 2. Requirements Specification

### 2.1 Functional Requirements (FRs)

| ID | Requirement |
|---|---|
| FR-01 | The system shall provide separate user and team entry pages. |
| FR-02 | The system shall authenticate real-service accounts with Supabase and distinguish local preview entry from live authentication. |
| FR-03 | The system shall allow an authenticated reporter to submit missing-person, found-person, lost-item and found-item complaints. |
| FR-04 | The system shall validate required fields, reject future incident dates and require age and reporter relationship for missing-person complaints. |
| FR-05 | The system shall assign each stored complaint a reference and initial pending status. |
| FR-06 | The system shall keep reporter contacts, private descriptions and evidence outside public listings. |
| FR-07 | The system shall keep found-person reports private. |
| FR-08 | The system shall allow users to access only their own private cases and other updates they are explicitly permitted to receive. |
| FR-09 | The system shall allow active owners/admins to review all cases and moderators to review assigned cases only. |
| FR-10 | The system shall suggest an active staff member based on workload and require an admin to make the final assignment. |
| FR-11 | The system shall allow authorized reviewers to approve eligible public listings, request corrections, reject or temporarily hide reports with a reason. |
| FR-12 | The system shall return corrected complaints for review and hide any previous public listing until approval. |
| FR-13 | The system shall allow a reporter to withdraw their complaint through an authorized workflow. |
| FR-14 | The system shall support private reporter/team messages and private tip/claim/support threads without exposing a tipster's thread to the reporter. |
| FR-15 | The system shall restrict file access according to case access and moderation status. |
| FR-16 | The system shall require private proof and team review before approving an item ownership claim. |
| FR-17 | The system shall suggest opposite-type item reports using compatible city, category and date information; suggestions shall not establish ownership. |
| FR-18 | The system shall require a recorded agreement before activating a real collection center and shall record same-city physical intake with a receipt. |
| FR-19 | The system shall coordinate item handover through the team and require both finder and claimant confirmation before resolution. |
| FR-20 | The system shall require recovery verification and authorized admin approval before closing a person case. |
| FR-21 | The system shall allow staff to send private progress, verification and eligible collection/reunion instructions. |
| FR-22 | The system shall create notifications for active owners/admins when a complaint is saved and show a refreshable staff inbox. |
| FR-23 | The system shall provide the reporter's case progress and permitted notifications without exposing other users' private records. |
| FR-24 | The system shall provide source-linked medical, rescue, police, shelter and welfare directory filtering by city, region and category. |
| FR-25 | The system shall identify directory coverage limitations and require users to confirm current opening/admission availability directly. |
| FR-26 | The system shall provide numbered recovery steps and curated research resources with source, period, scope and limitations. |
| FR-27 | The system shall allow owners to invite selected staff and manage hired-staff role/active status; public signup shall not grant staff access. |
| FR-28 | The system shall provide a hiring-requirements checklist and an interview date/time planner in Pakistan time. The current planner is temporary page state. |
| FR-29 | The system shall support protected private removal requests, independent-admin appeal review and evidence-reviewed reopening. |
| FR-30 | The system shall remove public personal details after resolution and support eligible private-data cleanup after 90 days unless a hold applies. |
| FR-31 | The system shall require separate homepage consent and support sharing the approved report link. |
| FR-32 | The system shall record sensitive workflow changes in an audit trail. |

Implementation and test mappings appear in [TRACEABILITY.md](TRACEABILITY.md). Requirements dependent on unconfigured services remain identified as such rather than claimed complete.

### 2.2 Non-Functional Requirements (NFRs)

| ID | Requirement and acceptance measure | Current evidence / remaining work |
|---|---|---|
| NFR-01 Performance | Target a 95th-percentile directory/search response under 3 seconds for 20 concurrent requests in an agreed test environment. | Target only; load test not conducted. |
| NFR-02 Security | Real private data shall require validated authentication and PostgreSQL RLS; ordinary users shall not assign staff roles or publish cases. | Database permission tests; hosted multi-account check still needed. |
| NFR-03 Privacy | Public views shall omit private owner/assignee IDs, evidence, contacts and internal priority; found persons shall remain private. | SQL and automated database assertions. |
| NFR-04 Usability | Primary complaint choices shall remain visible; forms shall use labelled controls and the user portal shall omit team navigation. | Desktop/mobile browser checks and screenshots. Formal user study pending. |
| NFR-05 Compatibility | Main flows shall work at desktop and mobile Chromium viewport sizes without horizontal overflow on checked pages. | Playwright desktop and iPhone-sized Chromium projects. Safari/Firefox not claimed tested. |
| NFR-06 Maintainability | Frontend, API handlers, services and numbered migrations shall be organized by responsibility; production build and type checking shall pass. | Build log and folder structure. |
| NFR-07 Reliability | Failed saves shall not display successful submission; database workflow changes shall use guarded operations and transactional migrations. | Preview writes fail explicitly; database tests exercise guarded transitions. |
| NFR-08 Scalability | Initial target shall be 100–500 registered users; staff queue pages shall contain at most 50 cases. | Queue pagination implemented; capacity benchmark pending. |
| NFR-09 Retention | Eligible resolved private data shall be scrubbed after 90 days, excluding held cases. | Cleanup SQL tests pass; scheduled worker not configured. |
| NFR-10 Accessibility | Aim for keyboard operation, visible focus, labels and readable contrast; document a WCAG review before launch. | Labels/focus exist; comprehensive WCAG conformance not asserted. |
| NFR-11 Localization | The design shall support Urdu RTL and English. | Primary public translation exists; complete detailed-form/admin translation remains future work. |
| NFR-12 Availability | Review hours shall be shown as 6–10 p.m. PKT; the application shall not promise 24-hour human response. | Visible interface copy; no uptime SLA has been established. |

## 3. Analysis & Design Phase

### 3.1 System Design Overview

The system uses a three-layer design. Browser pages collect input and show permitted results. Next.js server components and route handlers validate requests and obtain the authenticated session. Supabase provides account identity, relational persistence and private object storage. Database policies remain the final boundary for private data even when navigation hides a page. Organization referral work is recorded by staff rather than automatically performed by an external tracking API.

The local demonstration is intentionally separate: arbitrary email/password inputs open local preview pages. Example assignments, messages and hiring time planning stay in page memory and reset. Neither the local preview nor screenshots prove a real account was authenticated, an item was physically received or a missing person was recovered.

### 3.2 System Architecture Diagram

![System architecture](../design/architecture.svg)

Editable source: [architecture.drawio](../design/architecture.drawio). Browser → Next.js → Supabase requests form the live path. The optional server-side email/maintenance worker is not an active scheduled service. GitHub stores source, not private case data or environment secrets.

### 3.3 Database Design

![Core ER diagram](../design/er-core.svg)

![Operations ER diagram](../design/er-operations.svg)

| Table | Primary / foreign keys | Purpose and major fields |
|---|---|---|
| auth.users | PK id | Supabase-managed account identity and confirmed/session state |
| profiles | PK/FK id → users | Display name and email-update preference |
| staff_roles | PK/FK user_id → users | owner/admin/moderator role and active flag |
| cases | PK id; FK owner_id, assigned_to → users | Reference, kind, description, city/region, incident date, status, priority, consent, demo marker, photo path and retention hold |
| case_private | PK/FK case_id → cases | Reporter relationship and restricted details |
| case_messages | PK id; FK case_id, sender_id | Private case conversation |
| requests | PK id; FK case_id, author_id, reviewed_by | Tip/claim/appeal/reopen/support record, decision and two-party confirmation flags |
| request_messages | PK id; FK request_id, sender_id | Request-author/team thread, separate from reporter conversation |
| notifications | PK id; FK user_id, case_id | Recipient-specific body, read state and timestamp |
| case_updates | PK id; FK case_id, created_by | Private progress/verification/collection/reunion updates; migration 009 |
| audit_log | PK id; FK case_id, actor_id | Decision/action history |
| collection_centers | PK id; FK created_by | City, official contacts/hours, agreement reference and active state |
| item_deposits | PK id; case and center FKs | Physical intake receipt and receiving team details |
| item_matches | PK id; lost/found case FKs | Suggested match, staff decision and notification state |
| case_coordination | PK id; case/staff FKs | Authorized external contact attempt, channel, consent and reference |
| directory_entries | PK id | Source-linked contacts, city/coverage/hours and publish status |
| research_entries | PK id | Title, source URL, period, scope, limitations and publish status |
| removal_requests | PK id | Private safety request, reference, safe contact and reason |

Each case has one incident record and at most one private-details record. A case may have many messages, requests and updates. Each notification belongs to one recipient. A center may receive many item intakes; a possible match links a lost case with a found case. FKs and check constraints enforce record structure; RLS limits reads and writes. The SQL migration files are authoritative when this summarized ERD omits an administrative field.

### 3.4 UML Diagrams

#### 3.4.1 Use Case Diagram

![Use case](../uml/01-use-case.svg)

Actors: registered user, assigned reviewer and owner/admin. User functions include complaints, own updates and help; team functions include review, safe recovery coordination, assignment, centers, hiring and closure. The rectangle identifies the FindBack boundary.

#### 3.4.2 Use Case Descriptions

**UC-01 File a complaint** — Actor: reporter. Preconditions: real authenticated account and a supported complaint category. Trigger: Submit for team review. Main flow: select type; enter incident/location details; separate public and private information; confirm understanding; validate input; save pending case with reference; notify active owners/admins. Alternatives: missing fields, invalid date, unavailable database or absent session reject the save with feedback. Postcondition: a persisted private case exists only after confirmed success. Related FRs: 02–07, 22.

**UC-02 Review and assign** — Actor: owner/admin, then assigned reviewer. Preconditions: active authorized staff account and a pending case. Main flow: filter queue; inspect details; assess priority; review workload suggestion; assign responsible reviewer; check evidence; publish eligible minimal fields or record another decision. Alternatives: request corrections, reject with reason, or retain private found-person record. Postcondition: audit trail and authorized status/assignment are updated. Related FRs: 09–12, 32.

**UC-03 Follow case progress** — Actor: reporter. Preconditions: own case or specifically permitted update. Main flow: open Case updates; read status; open private conversation; submit a message; team replies. Alternatives: unauthenticated access redirects; unrelated users receive no private record; update migration failure shows an unavailable notice. Postcondition: a message is saved only after authorized success. Related FRs: 08, 14, 21, 23.

**UC-04 Verify an item claim** — Actors: claimant and reviewer. Preconditions: found-item report and hidden identifying details. Main flow: submit private proof; reviewer compares evidence; approve/reject claim; team coordinates safe handover. Alternatives: conflicting claim, insufficient proof or dispute requires further review without public disclosure. Postcondition: approval establishes claim status; it does not itself close the case. Related FRs: 16–19.

**UC-05 Complete item handover** — Actors: finder, approved claimant and team. Preconditions: approved claim and agreed handover. Main flow: team sends eligible collection instructions; item is handed over safely; finder confirms; claimant confirms; system resolves case. Alternative: only one confirmation or a dispute keeps the case unresolved. Postcondition: closure requires both confirmations. Related FRs: 19, 21, 30.

**UC-06 Confirm person recovery** — Actors: reviewer and authorized admin. Preconditions: recovery evidence and permitted private access. Main flow: verify safe recovery; check consent/safeguarding; place case in recovery review; admin approves closure; public personal details are removed. Alternatives: unsafe disclosure, an adult requesting location privacy, child safeguarding concern or inconsistent evidence stops closure/disclosure. Related FRs: 07, 20–21, 29–30.

**UC-07 Find appropriate services** — Actor: user or team. Main flow: choose region/city/service; read matching listings; consult the official source; contact the service to confirm current coverage and availability. Alternatives: no results suggests broader filters; a directory entry is never treated as a partner agreement. Related FRs: 24–25.

**UC-08 Recruit staff** — Actor: owner. Preconditions: selection and training process. Main flow: review role requirements; plan interview; assess fictional case exercise; select candidate; send protected invitation; activate permitted access after acceptance. Alternatives: planner entry alone does not hire anyone; missing privileged server configuration prevents live invitations. Related FRs: 27–28.

#### 3.4.3 Class Diagram

![Class diagram](../uml/02-class.svg)

The class diagram is a domain model. User, Case, Request, Message, Center and related responsibilities map to PostgreSQL tables and service functions, not literal object-oriented TypeScript classes. The editable PlantUML source lists separate update/notification and match/intake relationships where the presentation image groups them.

#### 3.4.4 Activity Diagrams

![Complaint and recovery activities](../uml/03-activity.svg)

The diagram contains person and item branches after common submission/review steps. Person recovery requires human verification and admin closure; item recovery requires private ownership proof and dual handover confirmation. This is a successful-path model, not a guarantee of recovery.

#### 3.4.5 State Machine Diagram

![Case lifecycle](../uml/04-state-machine.svg)

Principal states: pending, changes requested, published, rejected, hidden, recovery review, resolved and withdrawn. Corrections return to review. Found-person cases cannot be published. Reopening requires admin evidence review. Retention cleanup is modeled separately from incident resolution.

## 4. User Interface (UI) & Screen Designs

### 4.1 UI Overview

Black/white/grey panels and restrained red accents support clear controls and visible sections. Person/item complaint choices use radio cards rather than a hidden dropdown. The user side has complaint entry, help and own updates; admin navigation excludes User portal and groups team tools. Privacy notices distinguish real actions from preview-only behavior. Responsive layout and labelled fields support mobile and desktop use.

### 4.2 Wireframes / Sketches (Before Implementation)

![Screen wireframes](../design/wireframes.svg)

The standalone [prototype.html](../../prototype.html) is retained. The wireframes supplied with this package were reconstructed from the agreed design after implementation and must not be represented as dated pre-implementation evidence. Preserve any earlier sketches/prototype history if the instructor requires proof of chronology. The four frames show account entry, complaint form, review desk and help/update structure.

### 4.3 Final Interface Screenshots (After Implementation)

Actual local-preview screenshots are attached below. They show the working interface and illustrative fixtures, not real incident outcomes or hosted authentication evidence. Full desktop/mobile captures are in [screenshots](screenshots/).

![User account entry](screenshots/desktop-01-user-login.png)

The local user entry accepts an email and password without provider verification. Its notice explains the preview boundary; no real account is created.

![User complaint form](screenshots/desktop-02-user-complaint.png)

Complaint choices distinguish missing persons from lost/found items. The preview submission control is disabled so that the demonstration does not claim to save real complaints.

![Lost item form](screenshots/desktop-03-lost-item-form.png)

Selecting Lost item changes the form to an item title and category. Person-specific age/relationship requirements are omitted for item submission.

![Hospital help](screenshots/desktop-04-hospital-help.png)

The hospital filter shows source-linked medical entries. Contact and hours statements include availability limits and direct confirmation guidance.

![Team entry](screenshots/desktop-06-staff-login.png)

The staff entrance is distinct from the user portal. Local arbitrary credentials route to the admin demonstration, while real private records remain protected.

![Admin overview](screenshots/desktop-07-admin-home.png)

The admin overview preserves the visual website and provides team navigation. Review, collection, verification, updates, help and hiring are grouped together.

![Review desk](screenshots/desktop-08-review-desk.png)

The local review desk demonstrates case selection, responsible reviewer assignment and status stages. Changes are in-memory examples and reset on refresh.

![Collection network](screenshots/desktop-09-collection-network.png)

Collection controls model agreed centers, item receipt and safe return. The preview does not claim an organization has accepted a real item.

![Hiring](screenshots/desktop-10-team-hiring.png)

Hiring requirements and interview time planning appear in the team workspace. Planning a time does not send an invitation or activate a role.

### 4.4 Navigation Flow Diagram

![Navigation flow](../design/navigation.svg)

User: login → complaint/help/own updates. Team: staff login → main overview → review, collection, verification, new complaints, updates, help, contacts, case-solving steps and hiring. Local preview destinations use `/user/preview` and `/admin/preview/...`; production paths use authenticated routes.

## 5. Implementation

### 5.1 Technology Stack

TypeScript; React; Next.js 16 App Router; Supabase JavaScript/SSR clients; PostgreSQL; Supabase Auth and private Storage; Zod validation; Lucide icons; Sharp photo re-encoding; Node test runner; PGlite database verification; Playwright with installed Chrome; Git and GitHub. Installed dependency versions are recorded in package-lock.json. Free-tier limits have not been accepted as a production capacity guarantee.

### 5.2 System Architecture / Folder Structure

| Location | Responsibility |
|---|---|
| src/app | Route pages, server components and shared styles |
| src/app/api | Cases, workflows, collections, coordination, staff and photo route handlers |
| src/components | Forms, shells, workflow controls and isolated local preview components |
| src/lib | Validation, data queries, help directory, item matching and Supabase clients |
| supabase/migrations | Numbered schema/workflow migrations 001–010 |
| supabase/seed.sql | Illustrative seed records; never real incident evidence |
| tests | Database/logic tests and browser checks |
| docs/uml and docs/design | Editable diagrams and rendered figures |
| docs/pbl | SRS, test report, traceability, evidence and demonstration material |
| .env.local | Local credentials/configuration; ignored by Git |

### 5.3 Important Code Snippets (Optional)

Core logic is kept in source rather than copied into an outdated report. Review `reportSchema` in src/lib/validation.ts for category/date requirements, `submit_case` in migration 001 for pending creation, `review_case` for guarded decisions, collection workflows in migration 006, and `notify_new_complaint` in migration 010. Tests invoke the actual SQL functions under separate database roles. Local preview entry uses page navigation only and does not bypass those real database guards.

### 5.4 API or Module Descriptions (If Applicable)

| Route / module | Purpose and permission |
|---|---|
| POST /api/cases | Validates a real authenticated complaint and calls submit_case |
| PATCH /api/cases/[id] | Authorized correction/resubmission |
| POST /api/workflow | Guarded review, assignment, messages, status/consent and user update actions |
| POST /api/collections | Authorized center activation, intake and match decisions |
| POST /api/coordination | Admin records consented external referral contact |
| POST /api/staff | Owner-authorized staff invitation; requires server-only configuration |
| POST /api/staff/access | Owner-authorized hired-staff role/active changes |
| /api/photos/[id] | Serves moderated photo content according to access/status rules |
| POST /api/removal | Protected private removal request; disabled without required protection/configuration |
| help-directory | Source-linked contact filtering; no automatic dispatch |
| item-matches | Possible item comparison by compatible report type, city, category and dates |

## 6. Testing

### 6.1 Test Plan

Database tests execute migrations in embedded PostgreSQL with simulated Supabase auth/storage schemas and actual RLS roles. They test privacy, authorization, report transitions, matching, handover and retention. Browser tests run the local demonstration in desktop/mobile Chromium and check interface navigation, category changes, local entry boundaries and controls. Screenshots provide reproducible visual evidence. Build/type checks validate compilation. No test result is presented as real recovery success.

Hosted multi-account integration tests, real upload/provider email delivery, browser-engine coverage, WCAG review, load testing and operational drills remain outside the completed evidence. [TEST-REPORT.md](TEST-REPORT.md) records actual results and limitations.

### 6.2 Test Cases (Minimum 10 Required)

The attached [TEST-CASES.md](TEST-CASES.md) contains 19 detailed cases with ID, description, preconditions, steps, expected and actual results. It covers ordinary-user privacy, unauthorized role escalation, reviewer assignment, private found persons, item dual confirmation, person admin closure, collection agreements, retention, update controls and admin notifications. Results are tied to named automated tests and machine-readable evidence, not manually assumed passes.

#### TC-01 verified report is created pending, not public

- **Description:** Verify verified report is created pending, not public.
- **Preconditions:** Authenticated reporter with complete person fixture.
- **Steps:** 1. Submit via submit_case → 2. query public view as anonymous.
- **Expected result:** Case reference exists in pending state; public view excludes it.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → verified report is created pending, not public.

#### TC-02 unassigned moderator cannot read case or private evidence

- **Description:** Verify unassigned moderator cannot read case or private evidence.
- **Preconditions:** Moderator not assigned to the case.
- **Steps:** 1. Read cases and case_private as unassigned moderator.
- **Expected result:** No private rows are returned.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → unassigned moderator cannot read case or private evidence.

#### TC-03 public cannot read base case table

- **Description:** Verify public cannot read base case table.
- **Preconditions:** Anonymous database role.
- **Steps:** 1. Attempt SELECT on base cases table.
- **Expected result:** Permission is denied.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → public cannot read base case table.

#### TC-04 ordinary owner cannot approve own case

- **Description:** Verify ordinary owner cannot approve own case.
- **Preconditions:** Ordinary reporter owns a pending case.
- **Steps:** 1. Call review_case with published decision.
- **Expected result:** Reporter cannot approve their own case.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → ordinary owner cannot approve own case.

#### TC-05 admin assignment allows moderator review

- **Description:** Verify admin assignment allows moderator review.
- **Preconditions:** Active admin and moderator; pending case.
- **Steps:** 1. Admin assigns moderator → 2. moderator reviews → 3. inspect public view.
- **Expected result:** Assigned review succeeds; public projection omits internal owner/priority fields.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → admin assignment allows moderator review.

#### TC-06 tip goes to reviewer and author, not reporter

- **Description:** Verify tip goes to reviewer and author, not reporter.
- **Preconditions:** A second reporter submits a tip.
- **Steps:** 1. Read requests as case owner, then assigned reviewer.
- **Expected result:** Reporter cannot see third-party tip; assigned reviewer can.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → tip goes to reviewer and author, not reporter.

#### TC-07 missing-person closure requires reviewer stage and admin

- **Description:** Verify missing-person closure requires reviewer stage and admin.
- **Preconditions:** Person case and authorized reviewer/admin.
- **Steps:** 1. Try direct closure → 2. enter recovery review → 3. try moderator closure → 4. close as admin.
- **Expected result:** Direct/moderator closure rejected; admin closure after verification succeeds and removes listing.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → missing-person closure requires reviewer stage and admin.

#### TC-08 found-person report cannot be published

- **Description:** Verify found-person report cannot be published.
- **Preconditions:** Authenticated user submits found-person case.
- **Steps:** 1. Attempt to approve it as published.
- **Expected result:** Publishing is refused; record remains private.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → found-person report cannot be published.

#### TC-09 found-item claim accepts proof and requires two confirmations

- **Description:** Verify found-item claim accepts proof and requires two confirmations.
- **Preconditions:** Found item, proof claim and approved ownership.
- **Steps:** 1. Approve claim → 2. claimant confirms → 3. inspect status → 4. finder confirms.
- **Expected result:** One confirmation leaves case open; both resolve item.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → found-item claim accepts proof and requires two confirmations.

#### TC-10 user cannot grant staff privileges or change case state directly

- **Description:** Verify user cannot grant staff privileges or change case state directly.
- **Preconditions:** Ordinary authenticated user.
- **Steps:** 1. Attempt staff_roles insert and direct cases status update.
- **Expected result:** Privilege escalation and direct unauthorized status change are denied.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → user cannot grant staff privileges or change case state directly.

#### TC-11 anonymous removal data is not publicly readable or directly writable

- **Description:** Verify anonymous removal data is not publicly readable or directly writable.
- **Preconditions:** Anonymous role and removal-request table.
- **Steps:** 1. Try to read table and directly insert a request.
- **Expected result:** Both are denied; protected server flow is required.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → anonymous removal data is not publicly readable or directly writable.

#### TC-12 retention cleanup cannot be called by a normal user

- **Description:** Verify retention cleanup cannot be called by a normal user.
- **Preconditions:** Ordinary user and resolved case.
- **Steps:** 1. Call purge_resolved_case as that user.
- **Expected result:** Cleanup operation denied.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → retention cleanup cannot be called by a normal user.

#### TC-13 remaining migrations and fictional seed apply and do not duplicate

- **Description:** Verify remaining migrations and fictional seed apply and do not duplicate.
- **Preconditions:** Baseline schema and illustrative seed.
- **Steps:** 1. Apply remaining early migrations → 2. seed twice → 3. query records.
- **Expected result:** Seed remains nonduplicated; private found-person records remain absent from public view.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → remaining migrations and fictional seed apply and do not duplicate.

#### TC-14 coordination is admin-written, assigned-reviewer readable, and never public

- **Description:** Verify coordination is admin-written, assigned-reviewer readable, and never public.
- **Preconditions:** Admin, assigned moderator and unrelated user.
- **Steps:** 1. Admin writes coordination → 2. compare authorized/unauthorized reads.
- **Expected result:** Only permitted team readers see referral records; no public access.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → coordination is admin-written, assigned-reviewer readable, and never public.

#### TC-15 collection network requires agreed centers and reviewed item matches before user notification

- **Description:** Verify collection network requires agreed centers and reviewed item matches before user notification.
- **Preconditions:** Migrated collection schema and supported cases.
- **Steps:** 1. Test center agreement, same-city receipt, match review and user notification guards.
- **Expected result:** Invalid agreement/intake/match paths rejected; authorized reviewed path produces notification.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → collection network requires agreed centers and reviewed item matches before user notification.

#### TC-16 five founders bootstrap atomically as owners, with all-case access and hired-staff control

- **Description:** Verify five founders bootstrap atomically as owners, with all-case access and hired-staff control.
- **Preconditions:** Fixture users representing founders and staff.
- **Steps:** 1. Run guarded founder bootstrap and test hired-staff management.
- **Expected result:** Atomic mapping and owner/admin/moderator permissions behave as asserted; no hosted promotion occurs.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → five founders bootstrap atomically as owners, with all-case access and hired-staff control.

#### TC-17 corrections requeue approval, request threads stay private, and dispute holds block cleanup

- **Description:** Verify corrections requeue approval, request threads stay private, and dispute holds block cleanup.
- **Preconditions:** Existing complaint, private requests and retention hold.
- **Steps:** 1. Correct/resubmit → 2. test thread access → 3. hold old resolved case → 4. release hold and purge.
- **Expected result:** Corrections requeue review; threads stay private; hold blocks cleanup until released.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → corrections requeue approval, request threads stay private, and dispute holds block cleanup.

#### TC-18 private user updates require review, verified reunion or approved ownership, and honor retention

- **Description:** Verify private user updates require review, verified reunion or approved ownership, and honor retention.
- **Preconditions:** Migration 009 with person/item cases and claimants.
- **Steps:** 1. Test sender permission, reunion stage/consent, ownership approval, recipient access and purge.
- **Expected result:** Unauthorized sends denied; verified paths allowed; retained private updates cleaned up as tested.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → private user updates require review, verified reunion or approved ownership, and honor retention.

#### TC-19 new complaints notify only active owners and admins and keep recipient inboxes private

- **Description:** Verify new complaints notify only active owners and admins and keep recipient inboxes private.
- **Preconditions:** Migration 010 and active/inactive staff fixtures.
- **Steps:** 1. Submit complaint → 2. read recipient inboxes → 3. deactivate admin → 4. submit next complaint.
- **Expected result:** Active owner/admin notifications created; unrelated user/moderator denied; inactive admin not notified.
- **Actual result:** PASS — the named automated test passed in the recorded local run.
- **Automation:** tests/database.test.mjs → new complaints notify only active owners and admins and keep recipient inboxes private.


### 6.3 Testing Tools Used

Node built-in test runner; @electric-sql/pglite; @playwright/test; installed Google Chrome using desktop/iPhone-sized Chromium profiles; TypeScript compiler; Next.js build. Playwright device emulation is not testing on a physical iPhone or Safari.

## 7. Deployment

### 7.1 Deployment Method

The source is pushed to a public GitHub repository. The application is presently demonstrated locally using Node.js and `npm run dev`; public service hosting remains paused at the user's instruction. This satisfies the brief's local-demonstration option but does not establish a public live service. Before a real launch, configure production environment variables, remaining migrations, founder accounts, invitation/photo credentials, operational safeguards and hosting. Do not rerun the fresh SETUP.sql over an existing database.

### 7.2 GitHub Repository Link

[https://github.com/adanmehmoood/missing-people-and-lost-items](https://github.com/adanmehmoood/missing-people-and-lost-items)

Owner: adanmehmoood. The last observed access screen showed pending invitations; the team must confirm current acceptance. GitHub collaboration is separate from application owner/admin permissions. Instructor GitHub username has not been provided and must be added when supplied. No instructor invitation is claimed sent.

### 7.3 Live Demo Link / Execution Instructions

1. Clone the public repository and install dependencies with `npm ci`.
2. For a self-contained read-only fixture demonstration, run `npm run demo` and use the URL printed by that command. For the configured local environment, use `npm run dev`.
3. Open `/login` for local user entry, then `/user/preview` for the form and help. Open `/staff/login` for team entry, then `/admin/preview/home`.
4. Use a valid email-shaped value and any non-empty password in the localhost preview. Do not use a real password for this demonstration.
5. Local preview changes reset; real submissions remain disabled there. To exercise real provider/database workflows, use an appropriately configured authenticated runtime and separate test accounts.
6. Run `npm test`, `npm run typecheck`, `npm run test:browser` and `npm run build` for verification.

See [RUNBOOK.md](RUNBOOK.md) for setup, troubleshooting and the demonstration sequence. A public live URL does not currently exist.

## 8. Future Enhancements

Complete detailed Urdu translation; install and verify remaining hosted migrations; map all founders to real accounts; add durable interview scheduling; configure optional email and notification workers; schedule retention and stale-case follow-ups; verify regional directory coverage and partner agreements; complete source-comparable Pakistan trend data; improve accessibility; benchmark real capacity; test backups and recovery. Any future AI assistance requires evaluation and consented, privacy-preserving use. Person tracking or automated identity matching is not included in the current implementation.

## 9. Conclusion

FindBack provides an implemented interface and guarded data-workflow design for missing people and lost/found items. Its central engineering contribution is separating reporting, evidence review and verified closure while preserving private information. The project demonstrates requirements analysis, UML/database modeling, responsive interface work and role-aware tests. The current deliverable supports an honest local academic demonstration; operational partnerships, hosted integration and public-service readiness still require further validation.

## 10. References

1. Course instructor. (2026). *Project Task Real World Problem Solving with Software Engineering Principles*. User-supplied PBL brief and SRS template.
2. FindBack team. (2026). *FindBack source code and numbered database migrations*. [GitHub repository](https://github.com/adanmehmoood/missing-people-and-lost-items).
3. Vercel. (n.d.). *Next.js documentation*. [https://nextjs.org/docs](https://nextjs.org/docs). Installed 16.5.3 documentation was consulted for framework behavior.
4. Supabase. (n.d.). *Supabase documentation*. [https://supabase.com/docs](https://supabase.com/docs).
5. Microsoft. (n.d.). *Playwright documentation*. [https://playwright.dev/docs/intro](https://playwright.dev/docs/intro).
6. Rizvic, A., et al. (2024). Managing large volume data sets in the process of identifying missing persons. *Journal of Forensic Sciences, 69*(5), 1690–1698. [https://doi.org/10.1111/1556-4029.15474](https://doi.org/10.1111/1556-4029.15474).
7. Ichsan, A. H. Z., et al. (2024). Missing Person Search Information System with User-Centered Design. *ICIMTech 2024*, 660–665. [https://doi.org/10.1109/ICIMTech63123.2024.10780932](https://doi.org/10.1109/ICIMTech63123.2024.10780932).
8. National Commission on the Rights of Child & UNICEF Pakistan. (2026). *The State of Children in Pakistan 2025*. [Official report](https://ncrc.gov.pk/wp-content/uploads/2026/05/State-of-Children-2025.cdr_.pdf), pp. 186–190. Reported child cases are not all national missing-person cases.
9. GitHub. (n.d.). *Inviting collaborators to a personal repository*. [GitHub Docs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository).
10. draw.io. (n.d.). *Supported URL parameters*. [draw.io documentation](https://www.drawio.com/docs/reference/supported-url-parameters/).

Additional 2022–2026 literature, limitations and design implications are recorded in [RESEARCH-REVIEW.md](RESEARCH-REVIEW.md).
