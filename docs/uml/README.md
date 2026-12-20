# FindBack UML diagrams

English diagrams for SRS section 3.4. These model the real service workflow, not the unrestricted local preview. Notification migrations 009/010 require hosted installation; interview scheduling currently only plans a time in page memory. External organizations are referrals, not integrated tracking systems.

## 3.4.1 Use Case Diagram

![01-use-case](01-use-case.svg)

Editable PlantUML source: [01-use-case.puml](01-use-case.puml)

## 3.4.3 Class Diagram

![02-class](02-class.svg)

Editable PlantUML source: [02-class.puml](02-class.puml)

## 3.4.4 Activity Diagram

![03-activity](03-activity.svg)

Editable PlantUML source: [03-activity.puml](03-activity.puml)

## 3.4.5 State Machine Diagram

![04-state-machine](04-state-machine.svg)

Editable PlantUML source: [04-state-machine.puml](04-state-machine.puml)

## 3.4.2 Use case descriptions

| ID | Use case | Actor | Preconditions | Main result | Alternative flow |
|---|---|---|---|---|---|
| UC-01 | Submit complaint | Registered user | Real authenticated account; required details | Pending case reference; admin notification | Invalid details remain unsaved |
| UC-02 | Review complaint | Assigned reviewer / admin | Authorized case access | Evidence reviewed; corrections or decision recorded | Insufficient information returns for correction |
| UC-03 | Follow updates | Reporter | Own case / permitted private update | Progress and team messages shown | Other users' private records are denied |
| UC-04 | Verify ownership | Reviewer / admin | Item claim and private proof | Claim approved or rejected | Conflicting proof requires further review |
| UC-05 | Complete item handover | Finder and claimant; team coordinates | Approved claim and agreed handover | Both confirmations resolve item case | One confirmation or dispute keeps case open |
| UC-06 | Close person case | Authorized admin | Reviewer recovery verification | Safe closure and public details removed | Unsafe disclosure withheld; request further verification |
| UC-07 | Recruit staff | Owner | Candidate selection and training | Staff invitation; role access after acceptance | Interview time planning alone grants no access |

## Modeling notes

- SVG diagrams are presentation views; editable PlantUML contains additional relationship details.
- Class operations represent workflow responsibilities; SQL functions and Next.js handlers implement the behavior.
- Notification and update are separate database entities, grouped in the SVG for readability.
- Activity diagram shows the main successful recovery paths; it does not imply guaranteed recovery.
- State diagram shows principal transitions, not every authorized transition. Found-person records always stay private.
- Authentication is real for live data. The no-verification local entry does not create real accounts or accept live complaints.
