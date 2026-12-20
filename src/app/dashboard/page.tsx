import Link from 'next/link';
import {redirect} from 'next/navigation';
import {currentUser} from '@/lib/data';
import {SignOut} from '@/components/forms';
import {ReportForm} from '@/components/report-form';
export const dynamic='force-dynamic';
export default async function Dashboard({searchParams}:{searchParams:Promise<{kind?:string}>}){
 const user=await currentUser();if(!user)redirect('/login');
 const {kind:selected}=await searchParams;const kind=['missing_person','found_person','lost_item','found_item'].includes(selected||'')?selected!:'missing_person';
 return <div className="container page-space form-width"><div className="workspace-title"><div><div className="eyebrow">USER PORTAL</div><h1 className="page-title">File a complaint</h1><p>Submit your complaint privately and follow updates from the team.</p></div><SignOut/></div><nav className="actions" aria-label="User portal sections"><a className="button dark" href="#complaint-form">File a complaint</a><Link className="button" href="/user/help">Help center</Link><Link className="button" href="/user/updates">Case updates</Link><Link className="button" href="/user/verification">Verification</Link></nav><section id="complaint-form" className="section" style={{scrollMarginTop:200}}><div className="notice">Reviews: daily 6–10 p.m. PKT. For immediate danger, contact the <Link href="/user/help">appropriate emergency service</Link> directly.</div><ReportForm key={kind} kind={kind} connected verified={Boolean(user.email_confirmed_at)} demo={false}/></section></div>;
}
