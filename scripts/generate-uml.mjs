import {mkdir,writeFile} from 'node:fs/promises';
const dir='docs/uml';await mkdir(dir,{recursive:true});
export const diagrams=[];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
async function diagram(file,title,subtitle,w,h,nodes,edges){
 diagrams.push({file,title,subtitle,w,h,nodes,edges});
 const byId=Object.fromEntries(nodes.map(n=>[n.id,n]));
 const routes=file==='04-state-machine'?{'pending:changes':['M520,120 H730',625,108],'changes:pending':['M730,150 H520',625,180],'pending:withdrawn':['M280,135 H65 V560 H80',105,440],'pending:recovery':['M520,155 L640,260 V527',645,275],'resolved:pending':['M520,805 H30 V185 H400 V167',165,790],'published:resolved':['M970,350 H1220 V805 H760',1110,785],'published:hidden':['M970,370 H1060 V527',1110,430],'hidden:published':['M1170,560 H1190 V330 H970',1100,315]}:file==='02-class'?{'case:match':['M800,527 H850 V980 H830',850,855]}:{};
 const lines=edges.map(([a,b,label='',dashed=false])=>{const s=byId[a],t=byId[b];const horizontal=Math.abs(t.x-s.x)>Math.abs(t.y-s.y);const x1=s.x+(horizontal?Math.sign(t.x-s.x)*s.w/2:0),y1=s.y+(horizontal?0:Math.sign(t.y-s.y)*s.h/2),x2=t.x-(horizontal?Math.sign(t.x-s.x)*t.w/2:0),y2=t.y-(horizontal?0:Math.sign(t.y-s.y)*t.h/2);const route=routes[a+':'+b];return `<path d="${route?route[0]:`M${x1},${y1} L${x2},${y2}`}" fill="none" stroke="#747474" stroke-width="1.7" ${dashed?'stroke-dasharray="6 4"':''} ${file==='01-use-case'||file==='02-class'?'':'marker-end="url(#arrow)"'}/><text x="${route?route[1]:(x1+x2)/2}" y="${route?route[2]:(y1+y2)/2-7}" text-anchor="middle" font-size="11" fill="#444" style="paint-order:stroke;stroke:#fff;stroke-width:5px">${esc(label)}</text>`}).join('');
 const shapes=nodes.map(n=>{const x=n.x-n.w/2,y=n.y-n.h/2;let shape=n.shape==='ellipse'?`<ellipse cx="${n.x}" cy="${n.y}" rx="${n.w/2}" ry="${n.h/2}" fill="#f6f6f6" stroke="#333"/>`:n.shape==='diamond'?`<polygon points="${n.x},${y} ${x+n.w},${n.y} ${n.x},${y+n.h} ${x},${n.y}" fill="#fff3f4" stroke="#9b3348"/>`:n.shape==='dot'?`<circle cx="${n.x}" cy="${n.y}" r="12" fill="#222"/>${n.id==='end'?`<circle cx="${n.x}" cy="${n.y}" r="17" fill="none" stroke="#222" stroke-width="2"/>`:''}`:`<rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="${n.shape==='state'?18:5}" fill="${n.shape==='actor'?'#202020':'#fafafa'}" stroke="#444"/>`;const rows=(n.shape==='actor'?'«actor»\n'+n.text:n.text).split('\n');if(n.shape==='class'){shape+=`<line x1="${x}" y1="${y+36}" x2="${x+n.w}" y2="${y+36}" stroke="#aaa"/>`;return shape+rows.map((s,i)=>`<text x="${i===0?n.x:x+13}" y="${y+24+i*23}" text-anchor="${i===0?'middle':'start'}" font-size="${i===0?16:12}" font-weight="${i===0?700:400}">${esc(s)}</text>`).join('');}return shape+rows.map((s,i)=>`<text x="${n.x}" y="${n.y-(rows.length-1)*10+i*20+5}" text-anchor="middle" font-size="14" font-weight="${n.shape==='actor'?700:500}" fill="${n.shape==='actor'?'#fff':'#222'}">${esc(s)}</text>`).join('')}).join('');
 await writeFile(`${dir}/${file}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(subtitle)}</desc><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="#747474"/></marker></defs><rect width="100%" height="100%" fill="white"/><g font-family="Arial,sans-serif"><text x="35" y="42" font-size="26" font-weight="700">${esc(title)}</text><text x="35" y="68" font-size="12" fill="#666">${esc(subtitle)}</text>${file==='01-use-case'?'<rect x="345" y="90" width="410" height="920" fill="none" stroke="#bbb"/><text x="360" y="109" font-size="12">FindBack system boundary</text>':''}${lines}${shapes}<text x="35" y="${h-20}" font-size="11" fill="#666">FindBack · Software Engineering Project · Real service design; local preview does not grant real account access.</text></g></svg>`);
}
const n=(id,x,y,text,shape='state',w=240,h=65)=>({id,x,y,text,shape,w,h});
await diagram('01-use-case','FindBack — Use Case Diagram','Actors and their principal system interactions. Lines indicate participation; private access remains role-controlled.',1200,1050,[
 n('user',155,260,'Registered user','actor',205,65),n('mod',1045,390,'Assigned reviewer','actor',215,65),n('admin',1045,770,'Owner / Admin','actor',215,65),
 n('login',550,145,'Sign up / Sign in','ellipse',310,65),n('report',550,250,'File person / item complaint','ellipse',310,65),n('updates',550,355,'View own updates / messages','ellipse',310,65),n('help',550,460,'Browse help / official contacts','ellipse',310,65),n('review',550,565,'Verify reports / leads / claims','ellipse',310,65),n('handover',550,670,'Coordinate safe recovery / handover','ellipse',340,65),n('assign',550,775,'Assign cases / manage centers','ellipse',310,65),n('hire',550,880,'Select / invite staff; plan interviews','ellipse',340,65),n('close',550,975,'Approve person closure / appeals','ellipse',330,60)
 ],[['user','login'],['user','report'],['user','updates'],['user','help'],['mod','review'],['mod','handover'],['mod','updates'],['admin','review'],['admin','handover'],['admin','assign'],['admin','hire'],['admin','close']]);
await diagram('02-class','FindBack — Class Diagram','Domain model based on the database. Operations represent application services / SQL workflows, not existing TypeScript classes.',1300,1120,[
 n('user',210,200,'User\nid: UUID; email: String\nemailConfirmedAt: DateTime\n+ signIn(); submitComplaint()','class',330,140),
 n('role',1070,200,'StaffRole\nuserId: UUID; active: Boolean\nrole: Owner | Admin | Moderator\n+ assignCase(); inviteStaff()','class',350,140),
 n('case',640,445,'Case\nid: UUID; reference: String\nkind: CaseKind; status: CaseStatus\nownerId; assignedTo; city; priority\n+ submit(); review(); resolve()','class',365,165),
 n('private',210,445,'CasePrivate\ncaseId: UUID\nrelationship: String\ndetails: String','class',300,140),
 n('request',1070,445,'Request\nid; caseId; authorId: UUID\nkind: Tip | Claim | Appeal | Reopen\nstatus; finder/claimantConfirmed\n+ review(); confirmHandover()','class',350,165),
 n('update',210,725,'CaseUpdate / Notification\nid; caseId; createdAt\nkind / recipientId; body\n+ sendUpdate(); notify()','class',335,140),
 n('message',640,725,'CaseMessage\nid; caseId; senderId: UUID\nbody: String; createdAt\n+ sendMessage()','class',320,140),
 n('center',1070,725,'CollectionCenter\nid; city; hours; active\nagreementReference: String\n+ recordItemIntake()','class',350,140),
 n('match',640,980,'ItemMatch / ItemIntake\nlostCaseId; foundCaseId / centerId\nreviewStatus / receiptReference\n+ verifyMatch(); recordReceipt()','class',380,140)
 ],[['user','role','1 → 0..1'],['user','case','owner: 1 → 0..*'],['role','case','reviewer: 0..1 → 0..*'],['case','private','1 → 1'],['case','request','1 → 0..*'],['case','update','1 → 0..*'],['case','message','1 → 0..*'],['case','match','1 → 0..*'],['center','match','1 → 0..*']]);
await diagram('03-activity','FindBack — Complaint & Recovery Activity','Person and item workflows branch after private submission. Staff review precedes verification and closure.',1200,1390,[
 n('start',600,115,'','dot',25,25),n('submit',600,190,'User signs in and submits complaint'),n('save',600,285,'Validate → save Pending case\nNotify active Owners / Admins'),n('review',600,395,'Admin assigns reviewer\nCheck evidence and request corrections','state',360,65),n('kind',600,510,'Person or item?','diamond',230,90),
 n('person',300,640,'PERSON: check details / safeguarding\nFound-person report stays private','state',420,80),n('item',900,640,'ITEM: compare same-city reports\nReview ownership proof / claim','state',420,80),
 n('leads',300,770,'Check private sightings; coordinate\npolice / hospital / shelter referrals','state',420,80),n('collect',900,770,'Arrange agreed collection / handover\nSend private collection instructions','state',420,80),
 n('safe',300,900,'Reviewer verifies safe recovery\nProtect consent and location','state',420,80),n('confirm',900,900,'Finder AND claimant\nconfirm the handover','state',420,80),
 n('close',300,1030,'Authorized admin approves closure','state',420,65),n('resolve',900,1030,'System resolves item case','state',420,65),n('scrub',600,1170,'Remove public personal details\n90-day private retention unless held','state',420,80),n('end',600,1290,'','dot',25,25)
 ],[['start','submit'],['submit','save'],['save','review'],['review','kind'],['kind','person','person'],['kind','item','item'],['person','leads'],['item','collect'],['leads','safe'],['collect','confirm'],['safe','close'],['confirm','resolve'],['close','scrub'],['resolve','scrub'],['scrub','end']]);
await diagram('04-state-machine','FindBack — Case State Machine','Principal case lifecycle. Found-person cases cannot be Published; an approved item claim requires both confirmations.',1250,1080,[
 n('start',160,135,'','dot',25,25),n('pending',400,135,'Pending'),n('changes',850,135,'Changes requested'),n('rejected',400,350,'Rejected'),n('published',850,350,'Published'),n('hidden',1060,560,'Hidden', 'state',220),n('recovery',640,560,'Recovery review'),n('withdrawn',200,560,'Withdrawn'),n('resolved',640,805,'Resolved'),n('purged',640,970,'Personal details purged\n90 days; no retention hold','state',330,75)
 ],[['start','pending','submit'],['pending','changes','correction needed'],['changes','pending','resubmit'],['pending','rejected','reject'],['pending','published','approve eligible report'],['pending','recovery','private recovery review'],['published','recovery','recovery evidence'],['published','hidden','safety review'],['hidden','published','approve visibility'],['pending','withdrawn','reporter withdraws'],['recovery','resolved','person: admin approval'],['published','resolved','item: dual handover'],['resolved','pending','admin-approved reopen',true],['resolved','purged','retention cleanup']]);
const sources={
 '01-use-case':`@startuml
left to right direction
actor "Registered User" as User
actor "Assigned Reviewer" as Reviewer
actor "Owner / Admin" as Admin
rectangle FindBack {
usecase "Sign up / Sign in" as Login
usecase "File person / item complaint" as Report
usecase "View own updates / messages" as Updates
usecase "Browse help / official contacts" as Help
usecase "Verify reports / leads / claims" as Verify
usecase "Coordinate safe recovery / handover" as Recovery
usecase "Assign cases / manage centers" as Assign
usecase "Select / invite staff; plan interviews" as Hire
usecase "Approve person closure / appeals" as Close
}
User -- Login
User -- Report
User -- Updates
User -- Help
Reviewer -- Verify
Reviewer -- Recovery
Reviewer -- Updates
Admin -- Verify
Admin -- Recovery
Admin -- Assign
Admin -- Hire
Admin -- Close
@enduml`,
 '02-class':`@startuml
class User {\n+id: UUID\n+email: String\n+signIn()\n+submitComplaint()\n}
class StaffRole {\n+role: Owner|Admin|Moderator\n+active: Boolean\n+assignCase()\n+inviteStaff()\n}
class Case {\n+id: UUID\n+reference: String\n+kind: CaseKind\n+status: CaseStatus\n+city: String\n+submit()\n+review()\n+resolve()\n}
class CasePrivate {\n+relationship: String\n+details: String\n}
class Request {\n+kind: Tip|Claim|Appeal|Reopen\n+status: String\n+finderConfirmed: Boolean\n+claimantConfirmed: Boolean\n+review()\n+confirmHandover()\n}
class CaseMessage {\n+body: String\n+sendMessage()\n}
class CaseUpdate {\n+kind: String\n+body: String\n+sendUpdate()\n}
class Notification {\n+recipientId: UUID\n+body: String\n+readAt: DateTime\n}
class CollectionCenter {\n+city: String\n+hours: String\n+agreementReference: String\n}
class ItemMatch {\n+status: String\n+verifyMatch()\n}
class ItemIntake {\n+receiptReference: String\n+recordReceipt()\n}
User "1" -- "0..1" StaffRole
User "1" -- "0..*" Case : owns
StaffRole "0..1" -- "0..*" Case : assigned reviewer
Case "1" *-- "1" CasePrivate
Case "1" -- "0..*" Request
Case "1" -- "0..*" CaseMessage
Case "1" -- "0..*" CaseUpdate
Case "0..1" -- "0..*" Notification
User "1" -- "0..*" Notification : receives
Case "1" -- "0..*" ItemMatch : lost / found
Case "1" -- "0..*" ItemIntake
CollectionCenter "1" -- "0..*" ItemIntake
note bottom of Case
Domain operations map to application services / SQL functions.
This is a design model, not literal TypeScript classes.
end note
@enduml`,
 '03-activity':`@startuml
start
:User signs in and submits complaint;
:Validate and save Pending case;
:Notify active Owners / Admins;
:Admin assigns reviewer;
:Reviewer checks details and requests corrections as needed;
if (Person complaint?) then (yes)
:Check safeguarding and private sightings;
:Coordinate authorized police / hospital / shelter referrals;
:Reviewer verifies safe recovery and consent;
:Authorized admin approves closure;
else (item)
:Compare possible matches and verify ownership claim;
:Arrange agreed collection / safe handover;
:Send private collection instructions;
:Finder AND claimant confirm receipt;
:Resolve item case;
endif
:Remove public personal details;
:Retain private records for 90 days unless held;
stop
@enduml`,
 '04-state-machine':`@startuml
[*] --> Pending : submit
Pending --> ChangesRequested : correction needed
ChangesRequested --> Pending : reporter resubmits
Pending --> Rejected : reject
Pending --> Published : approve eligible report
Pending --> RecoveryReview : private recovery evidence
Published --> Hidden : safety review
Hidden --> Published : approve visibility
Published --> RecoveryReview : recovery evidence
RecoveryReview --> Resolved : person: authorized admin verifies closure
Published --> Resolved : item: approved claim + dual handover
Pending --> Withdrawn : reporter withdraws
Published --> Withdrawn : reporter withdraws
Resolved --> Pending : admin approves reopen request
Resolved --> PersonalDetailsPurged : 90 days elapsed and no retention hold
note right of Published : Found-person reports never enter Published.
note bottom of Resolved : Public personal details are removed at closure.
@enduml`
};
for(const [name,source] of Object.entries(sources))await writeFile(`${dir}/${name}.puml`,source+'\n');
await writeFile(`${dir}/README.md`,`# FindBack UML diagrams\n\nEnglish diagrams for SRS section 3.4. These model the real service workflow, not the unrestricted local preview. Notification migrations 009/010 require hosted installation; interview scheduling currently only plans a time in page memory. External organizations are referrals, not integrated tracking systems.\n\n${Object.keys(sources).map((key,i)=>`## 3.4.${[1,3,4,5][i]} ${['Use Case Diagram','Class Diagram','Activity Diagram','State Machine Diagram'][i]}\n\n![${key}](${key}.svg)\n\nEditable PlantUML source: [${key}.puml](${key}.puml)\n`).join('\n')}\n## 3.4.2 Use case descriptions\n\n| ID | Use case | Actor | Preconditions | Main result | Alternative flow |\n|---|---|---|---|---|---|\n| UC-01 | Submit complaint | Registered user | Real authenticated account; required details | Pending case reference; admin notification | Invalid details remain unsaved |\n| UC-02 | Review complaint | Assigned reviewer / admin | Authorized case access | Evidence reviewed; corrections or decision recorded | Insufficient information returns for correction |\n| UC-03 | Follow updates | Reporter | Own case / permitted private update | Progress and team messages shown | Other users' private records are denied |\n| UC-04 | Verify ownership | Reviewer / admin | Item claim and private proof | Claim approved or rejected | Conflicting proof requires further review |\n| UC-05 | Complete item handover | Finder and claimant; team coordinates | Approved claim and agreed handover | Both confirmations resolve item case | One confirmation or dispute keeps case open |\n| UC-06 | Close person case | Authorized admin | Reviewer recovery verification | Safe closure and public details removed | Unsafe disclosure withheld; request further verification |\n| UC-07 | Recruit staff | Owner | Candidate selection and training | Staff invitation; role access after acceptance | Interview time planning alone grants no access |\n\n## Modeling notes\n\n- SVG diagrams are presentation views; editable PlantUML contains additional relationship details.\n- Class operations represent workflow responsibilities; SQL functions and Next.js handlers implement the behavior.\n- Notification and update are separate database entities, grouped in the SVG for readability.\n- Activity diagram shows the main successful recovery paths; it does not imply guaranteed recovery.\n- State diagram shows principal transitions, not every authorized transition. Found-person records always stay private.\n- Authentication is real for live data. The no-verification local entry does not create real accounts or accept live complaints.\n`);
await writeFile(`${dir}/index.html`,`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FindBack UML Diagrams</title><style>body{margin:0;background:#eee;color:#171717;font:16px Arial,sans-serif}header,main{max-width:1250px;margin:auto;padding:24px}nav{display:flex;flex-wrap:wrap;gap:16px}a{color:#873147}section{margin:30px 0;background:white;padding:20px;border-radius:8px}img{display:block;width:100%;height:auto}p{line-height:1.6}</style><header><h1>FindBack UML Diagrams</h1><p>Use Case · Class · Activity · State Machine</p><nav>${Object.keys(sources).map(k=>`<a href="#${k}">${k.slice(3).replaceAll('-',' ')}</a>`).join('')}</nav></header><main>${Object.keys(sources).map(k=>`<section id="${k}"><img src="${k}.svg" alt="${k}"><p><a href="${k}.puml">Editable PlantUML source</a></p></section>`).join('')}</main></html>`);
console.log('Created four SVG diagrams, four PlantUML sources, a UML guide and an HTML viewer in docs/uml.');
