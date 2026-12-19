import Link from 'next/link';
import { ArrowUpRight,MapPin,UserRound,FileText,ScanLine } from 'lucide-react';
import type { Case } from '@/lib/data';
import { CasePortrait } from './case-portrait';import { previewPortrait } from '@/lib/preview-portraits';import { photos } from '@/lib/photos';
export function CaseCard({item}:{item:Case}){
 const person=item.kind==='missing_person';
 const overdue=person&&item.last_confirmed_at&&Date.now()-Date.parse(item.last_confirmed_at)>30*86400000;
 const reference=item.reference.replace(/^DEMO-/,'FB-');
 const portrait=person&&Boolean(item.photo_path||previewPortrait(item));
 const stockByCategory:Record<string,string>={Bags:photos.backpack.src,Accessories:photos.watch.src,Keys:photos.keys.src,Wallets:photos.wallet.src,Documents:photos.wallet.src,Headphones:photos.headphones.src,Laptops:photos.laptop.src};
 const stock=!person&&item.is_demo?stockByCategory[item.category]:null;
 return <article className={'case-card '+(person?'person-case':'item-case')}>
  <Link href={`/reports/${item.id}`} className={'case-visual '+(person?'person':'item')+(portrait?' has-portrait':'')}>
   <span className="visual-label">CASE FILE</span>
   {portrait?<><CasePortrait item={item}/><span className="portrait-missing-label">MISSING</span>{item.is_demo&&<span className="portrait-note">Illustrative portrait</span>}</>:stock?<img className="stock-item-photo" src={stock} alt="Illustrative product photograph, not real case evidence" loading="lazy"/>:person?<div className="person-placeholder"><span className="missing-word">MISSING</span><div className="portrait-frame"><UserRound size={77} strokeWidth={.9}/><span className="scan-corner corner-one"/><span className="scan-corner corner-two"/></div><span>Photo not provided</span></div>:<FileText size={80} strokeWidth={.8}/>}
   <span className="visual-ref"><ScanLine size={11}/>{reference}</span>
  </Link>
  <div className="case-content"><div className="eyebrow">{item.kind.replaceAll('_',' ')}</div><h3><Link href={`/reports/${item.id}`}>{item.title}</Link></h3><div className="case-location"><MapPin size={13}/>{item.city} · {item.area}</div><div className="case-meta-row"><span>{item.age!==null?`Age: ${item.age} years`:'Case review'}</span><span>{item.occurred_on}</span></div><div className="case-bottom"><span className={'badge '+(person?'badge-missing':'')}>{overdue?'Update overdue':person?'Open case':'Awaiting update'}</span><Link href={`/reports/${item.id}`} className="text-link">View case <ArrowUpRight size={14}/></Link></div></div>
 </article>
}
