import Link from 'next/link';
import {supabase} from '@/lib/supabase/server';
import {SignOut} from '@/components/forms';
import {AdminNotifications} from '@/components/admin-notifications';

const sections = [
 ['/admin?status=pending','New complaints','Review incoming reports and assign the next action.'],
 ['/admin?kind=missing_person','Missing people','Private reports, leads and follow-up.'],
 ['/admin?kind=found_person','Found people','Restricted reports and safe authority referrals.'],
 ['/admin?kind=lost_item','Lost items','Ownership information and possible matches.'],
 ['/admin?kind=found_item','Found items','Finder reports and return coordination.'],
 ['/admin/resolution','Verification & resolutions','Check evidence before recovery and closure.'],
 ['/admin/collections','Collection network','Collection records, matches and handover.'],
 ['/admin/updates','Case updates','Progress messages and collection instructions.'],
 ['/admin/help','Help center','Hospitals, medical help, shelters and emergency contacts.'],
 ['/admin/contacts','Official contacts','Source-linked referral contacts across Pakistan.'],
 ['/admin/research','Research center','Research library, sources and guidance.'],
 ['/admin/how-we-solve','How we solve cases','From a report to the next right steps.'],
 ['/admin/team','Team hiring & access','Requirements, interview planning and staff invitations.'],
 ['/admin/overview','Main website overview','See the bigger picture and existing galleries.'],
] as const;

export async function OwnerDashboard({userId,staffRole}:{userId:string;staffRole:string}) {
 const db=await supabase();
 const [all,pending,resolution,notifications]=await Promise.all([
  db.from('cases').select('id',{count:'exact',head:true}),
  db.from('cases').select('id',{count:'exact',head:true}).eq('status','pending'),
  db.from('cases').select('id',{count:'exact',head:true}).eq('status','recovery_review'),
  db.from('notifications').select('id,case_id,body,created_at').eq('user_id',userId).order('created_at',{ascending:false}).limit(20),
 ]);
 return <div className="container page-space">
  <div className="workspace-title"><div><div className="eyebrow">FINDBACK / {staffRole==='owner'?'SUPERADMIN':staffRole.toUpperCase()}</div><h1 className="page-title">Your team dashboard.</h1><p>Review complaints, coordinate recovery and keep each person informed.</p></div><SignOut/></div>
  <div className="stats">{[[all,'Accessible cases'],[pending,'New complaints'],[resolution,'Recovery reviews']].map(([result,label])=>{const r=result as typeof all;return <div className="stat" key={String(label)}><strong>{r.error?'—':r.count??0}</strong><span>{String(label)}</span></div>})}</div>
  {(all.error||pending.error||resolution.error)&&<p className="notice">Some totals could not load. Open the review desk to retry; unavailable totals are not zero.</p>}
  <AdminNotifications items={notifications.data||[]} unavailable={Boolean(notifications.error)}/>
  <section className="section"><h2>All sections</h2><div className="cards-grid">{sections.map(([href,title,description])=><Link className="panel" href={href} key={href}><h3>{title}</h3><p>{description}</p><span className="text-link">Open section ↗</span></Link>)}</div></section>
  <section className="panel"><h2>Five founding superadmins</h2><p>Adan Mehmood · Rafia · Muhammad Mairaj · Saman · Zarkish</p><p>Active owner accounts can manage all cases and hire staff. Team & access shows which accounts are actually activated.</p><Link className="button" href="/admin/team">Manage team & interviews ↗</Link></section>
 </div>;
}
