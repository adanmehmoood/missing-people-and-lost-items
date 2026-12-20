'use client';
import Link from 'next/link';
import {ArrowUpRight,ShieldCheck,UserRound} from 'lucide-react';
import {useLanguage} from '@/components/shell';
import styles from './portal-entry.module.css';

export function PortalEntry(){
 const {t}=useLanguage();
 return <div className={styles.entry}>
  <div className={styles.intro}><div className="eyebrow">FINDBACK / {t('PAKISTAN','پاکستان')}</div><h1>{t('Your next step starts here.','آپ کا اگلا قدم یہاں سے شروع ہوتا ہے۔')}</h1><p>{t('Choose your portal, then sign in to continue.','اپنا پورٹل منتخب کریں، پھر سائن اِن کریں۔')}</p></div>
  <div className={styles.choices}>
   <Link href="/login" className={styles.card}><UserRound size={32} aria-hidden="true"/><div><h2>{t('User Portal','صارف پورٹل')}</h2><p>{t('File a complaint, get help and follow your own case updates.','شکایت درج کریں، مدد حاصل کریں اور اپنی شکایت کی پیش رفت دیکھیں۔')}</p></div><span className={styles.action}>{t('User sign in','صارف سائن اِن')} <ArrowUpRight size={20} aria-hidden="true"/></span></Link>
   <Link href="/staff/login" className={styles.card}><ShieldCheck size={32} aria-hidden="true"/><div><h2>{t('Staff Portal','عملے کا پورٹل')}</h2><p>{t('For the FindBack team: review cases, coordinate returns and manage the network.','فائنڈ بیک ٹیم کے لیے: شکایات کا جائزہ، واپسی کے انتظامات اور نیٹ ورک کا انتظام۔')}</p></div><span className={styles.action}>{t('Staff sign in','عملے کا سائن اِن')} <ArrowUpRight size={20} aria-hidden="true"/></span></Link>
  </div>
  <p className={styles.note}>{t('Your complaints and team workspace stay behind sign-in.','آپ کی شکایات اور ٹیم کا کام سائن اِن کے بعد دستیاب ہیں۔')}</p>
 </div>;
}
