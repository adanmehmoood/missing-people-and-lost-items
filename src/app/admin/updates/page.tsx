import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentUser,role} from '@/lib/data';
import {supabase} from '@/lib/supabase/server';
export const dynamic='force-dynamic';
export default async function StaffUpdates(){
 if(!await currentUser())redirect('/staff/login');
 if(!['owner','admin','moderator'].includes(await role()))redirect('/staff/login?mode=live');
 const db=await supabase();
 const {data,error}=await db.from('case_updates').select('id,case_id,reference,kind,body,created_at').order('created_at',{ascending:false}).limit(100);
 return <div className="container page-space"><div className="eyebrow">TEAM WORKSPACE</div><h1 className="page-title">Case updates</h1><p>Latest private progress, verification and handover updates for cases you can access.</p><div className="actions"><Link className="button" href="/admin?status=pending">New complaints</Link><Link className="button" href="/admin">Review desk</Link></div>{error?<p className="notice">Updates could not load. If the private update migration has not been applied, complete database setup before using this queue.</p>:data?.length?data.map(update=><article className="panel" key={update.id}><div className="eyebrow">{update.reference} · {update.kind.replaceAll('_',' ')}</div><p>{update.body}</p><p className="fine">{new Date(update.created_at).toLocaleString('en-PK',{timeZone:'Asia/Karachi'})}</p><Link className="button" href={'/admin/cases/'+update.case_id}>Open case</Link></article>):<p className="panel">No private case updates yet.</p>}</div>;
}
