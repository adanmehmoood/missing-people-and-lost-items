import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentUser} from '@/lib/data';
import {supabase} from '@/lib/supabase/server';
export const dynamic='force-dynamic';

export default async function Verification(){
 const user=await currentUser();if(!user)redirect('/login');
 const db=await supabase();
 const {data:cases,error}=await db.from('cases').select('id,reference,title,status').eq('owner_id',user.id).order('created_at',{ascending:false});
 if(error)throw new Error('Your verification requests could not load. Please retry.');
 const ids=(cases||[]).map(c=>c.id);
 const updates=ids.length?await db.from('case_updates').select('id,case_id,body,created_at').in('case_id',ids).eq('kind','verification').order('created_at',{ascending:false}):{data:[],error:null};
 return <div className="container page-space form-width"><div className="eyebrow">USER PORTAL / PRIVATE</div><h1 className="page-title">Your verification requests.</h1><p>The team may ask for a distinguishing item detail, ownership evidence or clarification about your report. Send evidence only inside your private case.</p><div className="actions"><Link className="button" href="/user">Complaint center</Link><Link className="button" href="/user/updates">Case updates</Link></div>
 {updates.error?<p className="notice">Verification messages could not load. You can still open your complaint below and message the team.</p>:updates.data?.map(u=><article className="panel" key={u.id}><h2>{cases?.find(c=>c.id===u.case_id)?.reference}</h2><p>{u.body}</p><Link className="button" href={'/dashboard/cases/'+u.case_id}>Respond privately ↗</Link></article>)}
 {!updates.error&&!updates.data?.length&&<p className="notice">No verification messages yet.</p>}
 <h2>Your complaints</h2>{cases?.map(c=><article className="panel" key={c.id}><div className="eyebrow">{c.reference}</div><h3>{c.title}</h3><p>Status: {c.status.replaceAll('_',' ')}</p><Link className="text-link" href={'/dashboard/cases/'+c.id}>Open private case & evidence ↗</Link></article>)}{!cases?.length&&<p>You have not submitted a complaint yet.</p>}</div>;
}
