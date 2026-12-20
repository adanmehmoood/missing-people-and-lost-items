'use client';
import Link from 'next/link';
import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
export function AdminNotifications({items,unavailable}:{items:{id:string;case_id:string|null;body:string;created_at:string}[];unavailable:boolean}){
 const router=useRouter();useEffect(()=>{const timer=setInterval(()=>{if(document.visibilityState==='visible')router.refresh()},30000);return()=>clearInterval(timer)},[router]);
 return <section className="panel" aria-label="Admin notifications"><div className="workspace-title"><h2>Notifications</h2><button className="button small" onClick={()=>router.refresh()}>Refresh notifications</button></div><p className="fine">Updates refresh every 30 seconds while this tab is visible.</p>{unavailable?<p>Notifications could not load. Refresh before concluding there are no new complaints.</p>:items.length?items.map(n=><article className="message" key={n.id}><p>{n.body}</p><small>{new Date(n.created_at).toLocaleString('en-PK',{timeZone:'Asia/Karachi'})}</small>{n.case_id&&<p><Link className="text-link" href={'/admin/cases/'+n.case_id}>Review complaint ↗</Link></p>}</article>):<p>No notifications yet.</p>}</section>;
}
