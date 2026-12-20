'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
export function TeamNavigation({preview=false}:{preview?:boolean}){
 const root=preview?'/admin/preview':'/admin';const pathname=usePathname();
 const links=[[root+'/home','Dashboard'],[root+'/collections','Collection network'],[root,'Review desk'],[root+'/resolution','Verification & resolutions'],[preview?root+'/new-complaints':'/admin?status=pending','New complaints'],[root+'/updates','Case updates'],[root+'/help','Help center'],[root+'/contacts','Official contacts'],[root+'/how-we-solve','How we solve cases'],[root+'/team','Team hiring'],[preview?'/research':root+'/research','Research center']];
 return <nav className="container actions" aria-label="Team tools" style={{paddingTop:16,paddingBottom:16}}>{links.map(([href,label])=>{
  const selected=pathname===href;const style=selected?{borderColor:'#e44959',boxShadow:'inset 0 -3px 0 #e44959'}:undefined;
  // A fresh request also rechecks the session when another browser tab changed accounts.
  if(label==='Collection network')return <a className="button small" key={label} href={preview?href:href+'#collection-network'} aria-current={selected?'page':undefined} style={style}>{label}</a>;
  return <Link className="button small" key={label} href={href} aria-current={selected?'page':undefined} style={style}>{label}</Link>;
 })}</nav>;
}
