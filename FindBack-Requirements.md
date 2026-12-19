# FindBack — Consolidated Requirements and Planning Brief

This document captures the decisions agreed during project discovery. FindBack is a proposed public website for missing-person reporting and lost/found items across Pakistan. It supports information review and recovery coordination; it does not guarantee recovery or dispatch emergency services.

This is a planning brief, not a completed SRS or evidence of an implemented system. Deployment is paused at the user's request. The eventual English SRS must follow the supplied academic template exactly.

## 1. Goal and Launch Scope

- Serve all cities in Pakistan through a responsive website for mobile and desktop.
- Support Urdu and English interfaces, including right-to-left Urdu layouts.
- Target an initial limited public launch of approximately 100–500 registered users. Capacity remains subject to testing.
- Start with free services. Provider limits, storage, security, backup capabilities and hosting region must be checked before selection.
- Launch with email verification. Phone OTP is deferred until a suitable provider and budget are available.
- Operate with five initial team members and support future staff growth.
- Accept submissions at any time. Team review hours are daily, 6:00–10:00 p.m. Pakistan Standard Time (Asia/Karachi).
- Clearly communicate that submitting a report does not trigger an emergency response or guarantee immediate review.

## 2. Visual Design and Navigation

### Agreed direction

- Graphite/black page backgrounds, white headings, grey panels and red accents inspired by the user's missing-person caseboard references. Use a stronger missing-person-first presentation with more case cards and fewer repeated data labels.
- No blue or green UI accents, and no prominent orange. Use bold typography, dark caseboard panels, photographic collages and structured layouts.
- Real-life photography where appropriate and permitted. Do not attach unrelated real people's photos to fictional missing-person cases.
- Content-rich, organized screens rather than empty layouts. Do not invent statistics or testimonials to fill space.
- Prominent reporting and search on the homepage, with a visible emergency-help shortcut.
- Search by manually selected province/territory, district, city and area; do not request GPS permission.
- Permit nationwide search without requiring a location selection.

### Proposed screen inventory

Home; missing-person search and report details; lost/found search and details; report forms; private found-person form; emergency contacts; centers directory; research/guidance library; account and verification screens; user dashboard; case messages; notification preferences; private removal request; complaints/appeals; staff access; admin dashboard; owner/staff management.

Exact wireframes, navigation and branding details remain to be designed. An English tagline has been proposed but not approved.

## 3. Accounts, Roles and Staff

### Public and user access

- Visitors may browse approved reports, contacts, centers and research resources without login.
- An email-verified account is required to submit reports, sightings, item claims and complaints.
- A private removal request is the agreed exception: it can be submitted without creating an account.
- Reporter phone numbers and email addresses are not displayed on public missing-person reports.

### Staff access

- Recruitment is invite-only. Public signup must never grant staff permissions.
- Admin/owner invites selected candidates; invitations should be expiring and revocable.
- Moderators may access private details only for their assigned cases.
- System suggests reviewers by category, eligibility/permissions, availability and workload; admin makes the final assignment.
- If a reviewer takes no action by the next review session, notify admin and suggest reassignment. Do not transfer automatically.
- Log assignments, reassignments, permission changes and sensitive decisions.
- Revoke access when a staff member leaves and reassign open work.
- A different admin reviews an appeal against a moderation decision.

Proposed role names are Owner/Super Admin, Admin, Moderator and Registered User. Exact permission matrix, staff authentication, training and supervised onboarding must be specified during technical design.

## 4. Missing-Person Cases

### 4.1 Report data

Collect the person's name, recent photo, age or approximate age, last-seen date/time and area, clothing and identifying description. Collect the reporter's relationship and verified contact privately. Police complaint/reference is optional supporting information.

Immediate medical or safety concerns are private review information. Public fields must be explicitly separated from restricted fields. Avoid collecting unnecessary identity documents or exact home addresses.

### 4.2 Review and publication

1. Verified user submits a report and receives a case reference.
2. Form responses generate an initial internal risk flag, for example a child report, reported immediate danger or urgent medical concern.
3. Team determines final priority and records assessment. A priority flag is not a promise of emergency response.
4. System suggests an eligible reviewer; admin assigns the case.
5. Reviewer checks reporter relationship, consistency, possible duplicates and privacy concerns, and requests clarification privately as necessary.
6. Team approves, requests changes or rejects the report with a reason.
7. Only approved reports become public.

Children are included with extra review and restricted sensitive details. A team-reviewed label must not imply police verification.

### 4.3 Sightings and messages

- Public reports provide a private-tip button instead of public reporter contact details.
- Verified users submit when/where they saw the person, their observations and optional evidence privately.
- Team reviews tips before sharing necessary information with the reporter.
- Exact sightings, evidence and tipster contact details are not automatically public or forwarded.
- Case dashboards support private messages between the reporter and authorized team for clarification and evidence.
- Do not encourage users to pursue, detain or confront a person.

### 4.4 Private found-person reports

- Provide a separate “Person found” submission for verified users.
- Collect date, area, approximate age, description, whether the person can communicate/wants help, immediate concerns and any authority contact.
- Reports remain private to the authorized team and, where necessary, relevant authorities.
- No public found-person listing or automatic family notification.
- Possible matches with missing reports require human verification; similarity is not proof of identity.
- Exact location must not be disclosed to someone solely because they claim a relationship.

### 4.5 Removal and safeguarding

- Each missing-person report offers a private “I am this person / Removal request” route.
- Permit requests without an account, with spam protection and safe-contact preferences.
- A request does not automatically delete or hide a report.
- For safety-related requests, initial team safety review may temporarily hide the report while verification continues.
- Review takes place within the published review hours; do not promise immediate removal.
- If an adult is verified safe and wants location privacy, remove the public report and do not disclose their location to the reporter.
- Children, disputed identity and guardianship require additional review and an appropriate authority process.
- Record the decision without exposing requester contact or location.

### 4.6 Follow-up, recovery and closure

- Request status confirmation every 30 days for unresolved reports.
- If no response is received, show “Update overdue” and the last confirmed date; do not automatically resolve or hide the case.
- A recovery claim enters recovery verification rather than directly closing the case.
- Reviewer records verification and unresolved concerns; an authorized admin approves final closure.
- At resolution, remove photos and personal details from public listings/search.
- Retain private case details for 90 days after resolution, then delete, with an active-dispute hold where applicable.
- User may request reopening; admin reviews evidence and records the reason. Re-publication needs a privacy review.
- Deleted evidence cannot be restored after retention expiry; obtain necessary information again.

### 4.7 Homepage and sharing

- Separate reporter consent is required to feature a missing-person report on the homepage; consent may be withdrawn.
- Share only a report link, with generic FindBack preview branding.
- Do not generate downloadable personal-photo posters.
- Hidden/resolved links show a generic unavailability message instead of personal information.
- External screenshots and copies cannot be guaranteed removable.

## 5. Lost and Found Items

- Support common personal items and documents with different handling rules.
- Both lost and found listings require approval before publication.
- Search/filter by category, date, city/area and status.
- Ownership claims require a verified account and private identifying proof.
- Keep distinguishing details private where they help verify ownership.
- Team reviews proof; the first claimant is not automatically the owner.
- Team coordinates approved handovers through separate private case conversations. User-to-user chat is not included.
- Do not automatically share phone numbers or addresses.
- Physical custody, delivery and handover are arranged by users; FindBack coordinates.
- Both finder and claimant must confirm receipt/handover before resolution.
- One confirmation leaves the other pending. Disagreement or missing response requires team review; no automatic closure.
- Apply resolution privacy, retention and admin-reviewed reopening rules.
- Do not publish CNIC/passport numbers, document images or sensitive identifying details.

Detailed document-return procedures and handling of hazardous/restricted categories remain to be defined using relevant official guidance.

## 6. Emergency Help and Centers Directory

- Include police stations, hospitals, shelters and welfare centers.
- Research initial entries from official public sources.
- Store organization/service name, category, location/coverage, contact, services, published hours, source and last checked date.
- Distinguish office hours from helpline availability. Do not assume 24/7 operation.
- Mark unknown hours as unknown and unverified entries as pending.
- Provide location filters, tap-to-call links where appropriate and public map links where safe.
- Users may report incorrect numbers, hours or entries.
- Keep sensitive shelter addresses restricted unless the organization publicly publishes them and publication is appropriate.
- Clearly show incomplete city coverage rather than implying a complete national directory.
- No police/rescue integration or partnership is assumed.

Initial source leads, requiring entry-level validation:

- [Punjab Police emergency directory](https://punjabpolice.gov.pk/emergency_help)
- [Sindh Emergency Rescue Service](https://sers.gos.pk/)
- [Punjab Social Welfare shelters](https://swd.punjab.gov.pk/women_shelter_homes)
- [KP Social Welfare shelters](https://www.swkpk.gov.pk/darul-aman.php)

## 7. Complaints, Appeals and Notifications

- Support fake-report, harassment, incorrect-information and technical complaints with ticket references and progress.
- Users may appeal rejection/moderation decisions privately with reasons and evidence.
- A different admin reviews the appeal and records the outcome and explanation.
- Provide dashboard notifications and optional case-update emails.
- Email updates contain a generic update notice and dashboard link, not private locations, tips or evidence.
- Users may disable case-update emails; dashboard updates remain available.
- Account verification/security emails are separate from optional case updates.
- Respect safe-contact preferences on removal requests.

## 8. Research and Guidance Center

The requested “AI Research Center” initially means a searchable guidance and research library. A live AI assistant, facial recognition, automated identity confirmation and AI-led case approval are not part of the agreed initial scope.

### Research coverage

- Review relevant papers from 2022–2026, checking publication dates rather than upload dates.
- Focus statistics on Pakistan; use international papers for supporting findings and design implications.
- Cover reported, recovered and unresolved cases and available breakdowns by year, age, gender and region.
- Include recovery duration/circumstances only where supported by the source.
- Keep missing, abducted, enforced-disappearance and other datasets distinct unless definitions justify comparison.
- An agency's reported cases are not automatically a complete national total.
- Do not equate closed/deleted records with confirmed recovery.
- Do not combine incompatible periods, overlapping datasets or definitions.
- Show unavailable data as unavailable, not zero. Label partial years and reporting gaps.

### Publication workflow

- Team verifies sources and figures; admin approves publication.
- Record source, reporting period, covered population, definitions, limitations and last checked date.
- Keep change history and correction notes.
- Publish charts in both the public Research Center and English SRS/presentation, using the same verified dataset.
- Keep official statistics separate from FindBack operational metrics and fictional demo counts.
- Maintain an English literature-review matrix: citation, year, setting, method, findings, limitations and FindBack implication.

### Initial research leads — not a completed literature review

1. [Data silos undermine efforts to characterize, predict, and mitigate dementia-related missing person incidents (2022)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9615336/) — relevant to fragmented records, incomplete information and inconsistent collection.
2. [Missing persons: a national survey approach assessing the predictors of case outcomes (2023)](https://www.tandfonline.com/doi/full/10.1080/1478601X.2023.2187791) — relevant to outcome definitions and limits of administrative case-clearance measures.
3. [Managing large volume data sets in the process of identifying missing persons (2024)](https://pubmed.ncbi.nlm.nih.gov/38308330/) — relevant to data quality, multiple stakeholders, privacy and data management.
4. [Classifying missing persons cases: an analysis of police risk assessments using multi-dimensional scaling (2024)](https://www.tandfonline.com/doi/abs/10.1080/15614263.2024.2330623) — relevant to risk-assessment evidence and data limitations.
5. [NCRC: State of Children in Pakistan 2025](https://ncrc.gov.pk/wp-content/uploads/2026/05/State-of-Children-2025.cdr_.pdf) — initial official Pakistan statistics lead; its ZARRA figures concern reported children, not all missing persons nationally.
6. [Ministry of Human Rights Yearbook 2023–2024](https://www.mohr.gov.pk/SiteImage/Misc/files/Final%20Year%20Book%202023-2024-26-03-25.pdf) — source lead distinguishing reported, open, closed, found, fake and duplicate categories.

Full source reading, chart extraction, bibliographic formatting and reconciliation of overlapping reports remain pending. No complete five-year national trend has yet been established.

## 9. Data Storage and Privacy Design

### Proposed structure, not a selected technology stack

- Backend database for accounts, reports, assignments, claims, messages, consent and decisions.
- File/object storage for photos and supporting files, with public/private access explicitly separated.
- Restricted audit records for staff actions and permission changes.
- Separate demo environment/database and production records.
- Public responses expose only approved fields; hiding a field in the UI is insufficient access control.
- Private data, uploaded evidence, credentials and service secrets must not enter the public GitHub repository.
- Browser storage must not serve as the authoritative private case database.
- Define backups, restore checks, retention enforcement and backup-deletion behavior before launch.

Public removal does not imply immediate deletion from backups or external copies. The final retention design must explain these limits clearly.

## 10. Fictional Demo Data

Only fictional cases are agreed for the initial demo. Every sample must be labeled “Demo — fictional case.” Simulated outcomes must never be presented as actual recoveries.

Proposed seed set, count not yet confirmed:

- 6 active missing-person cases.
- 4 simulated resolved missing-person cases.
- 6 lost/found item cases, including 3 simulated completed handovers.
- 2 private found-person cases.
- 2 disputed/reopened cases.

Exercise different cities, language layouts, incomplete information, duplicate suggestions, restricted evidence, removal requests and appeals. Use appropriate illustrative assets without suggesting unrelated real people are missing.

## 11. Academic Deliverables

The supplied instructions specify submission before 11:59 p.m. on 30 December 2026 and place the highest evaluation weight on the SRS. Preserve the following template structure in the eventual English submission:

1. **Introduction**
   - 1.1 Problem Identification
   - 1.2 Purpose of Selecting This Project
   - 1.3 Project Description
   - 1.4 Project Scope
   - 1.5 Target Users / Stakeholders
2. **Requirements Specification**
   - 2.1 Functional Requirements: numbered FR-01, FR-02, etc., using “The system shall…”
   - 2.2 Non-Functional Requirements: numbered NFR-01, NFR-02, etc.; measurable performance, security, usability, maintainability, reliability, scalability and compatibility requirements
3. **Analysis & Design Phase**
   - 3.1 System Design Overview
   - 3.2 System Architecture Diagram
   - 3.3 Database Design: ER diagram, table descriptions, keys and relationships
   - 3.4 UML Diagrams
   - 3.4.1 Use Case Diagram
   - 3.4.2 Use Case Descriptions, including flows
   - 3.4.3 Class Diagram
   - 3.4.4 Activity Diagrams
   - 3.4.5 State Machine Diagram
4. **User Interface & Screen Designs**
   - 4.1 UI Overview
   - 4.2 Wireframes / Sketches before implementation
   - 4.3 Actual Final Interface Screenshots after implementation, with 2–3 descriptive lines each
   - 4.4 Navigation Flow Diagram
5. **Implementation**
   - 5.1 Technology Stack
   - 5.2 System Architecture / Folder Structure
   - 5.3 Important Code Snippets, optional
   - 5.4 API or Module Descriptions, if applicable
6. **Testing**
   - 6.1 Test Plan
   - 6.2 Minimum 10 detailed test cases: ID, description, preconditions, steps, expected result and actual result
   - 6.3 Testing Tools Used
7. **Deployment**
   - 7.1 Deployment Method
   - 7.2 Public GitHub Repository Link and collaborator confirmation; instructor username still needed
   - 7.3 Live Demo Link or Local Execution Instructions
8. **Future Enhancements**
9. **Conclusion**
10. **References**, consistently using an accepted citation format

Provide a working interactive application, presentation and live demonstration. Public repository publication is an assignment requirement, not current authorization to publish. Deployment is currently paused. Record actual test results, screenshots, links and implementation details only after they exist.

## 12. Proposed Verification Priorities

These are planned checks, not executed tests:

- Unverified accounts cannot submit normal reports; private removal-request exception works.
- Reports remain private until approved.
- Moderators cannot retrieve unassigned private cases, even through direct requests.
- Private tips and locations do not leak into public pages, emails or share previews.
- Homepage consent can be granted and withdrawn independently.
- Child and safety flags reach the correct internal queue.
- Missing-person closure requires admin approval after reviewer verification.
- Item closure requires both handover confirmations.
- Appeals are assigned independently of the original decision.
- Removal, retention holds and admin-reviewed reopening preserve agreed privacy behavior.
- Research charts identify source, period and scope; demo data is excluded.
- Urdu right-to-left and English layouts work on mobile and desktop.
- Directory corrections, review-hour notices and notification preferences work.
- Capacity testing covers concurrent activity and uploads, not registered-user counts alone.

## 13. Open Technical Decisions and Pending Work

- Select frontend/backend, database, authentication, email and file-storage services after checking current free limits and requirements.
- Define the complete role/permission matrix, staff security and account recovery.
- Define upload limits, file validation, abuse controls and safe handling of attachments.
- Finalize document-return and authority-referral procedures; no partnership or integration is assumed.
- Define measurable quality targets, expected concurrent traffic and storage budgets.
- Define detailed state transitions, edit/reapproval rules, handover dispute handling and retention on reopened cases.
- Finalize private-record and backup deletion procedures and applicable launch requirements.
- Verify directory coverage entry by entry and complete the 2022–2026 literature review and Pakistan data inventory.
- Confirm demo record count, final wireframes, exact branding and instructor GitHub username.
- Obtain an explicit go-ahead before implementation or deployment; this file records requirements only.

## 14. Deferred or Excluded from Initial Scope

- Phone OTP until a suitable provider/budget is available.
- Native Android/iOS apps; initial product is a responsive website.
- Live AI assistant and automatic identity/ownership decisions.
- Public found-person listings, public reporter contacts and user-to-user handover chat.
- Automatic emergency dispatch or unconfirmed police/NGO integrations.
- Downloadable missing-person posters and automatic location collection.
- Claims of guaranteed recovery, complete national statistics or 24/7 FindBack staffing.
