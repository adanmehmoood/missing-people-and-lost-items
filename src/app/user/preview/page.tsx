import Link from 'next/link';
import {ReportForm} from '@/components/report-form';
import {notFound} from 'next/navigation';
import {localPreviewAllowed} from '@/lib/local-preview';
export const dynamic='force-dynamic';
export default async function UserPreview(){if(!await localPreviewAllowed())notFound();return <div className="container page-space form-width"><div className="eyebrow">LOCAL USER PREVIEW</div><h1>Your portal</h1><p className="notice">This is a local preview. No real account is signed in and no private records are loaded.</p><div className="actions"><a className="button" href="#complaint-form">File a complaint</a><Link className="button" href="/help">Help center</Link><a className="button" href="#preview-updates">Case updates</a></div><section id="complaint-form" style={{scrollMarginTop:200}}><ReportForm kind="missing_person" connected={false} verified={false} demo/></section><section id="preview-updates" className="panel" style={{scrollMarginTop:200}}><h2>Case updates</h2><p>No case updates in this preview. Real progress and private team messages are available only in your registered account.</p></section></div>}
