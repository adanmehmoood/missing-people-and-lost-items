import {notFound} from 'next/navigation';
import {localPreviewAllowed} from '@/lib/local-preview';
import Home from '@/components/main-website';
import Help from '@/app/help/page';
import {RecoveryNetwork} from '@/components/recovery-network';
import {HiringPlan} from '@/components/hiring-plan';
export const dynamic='force-dynamic';
export default async function Section({params,searchParams}:{params:Promise<{section:string}>;searchParams:Promise<{city?:string;category?:string;region?:string}>}){if(!await localPreviewAllowed())notFound();const {section}=await params;
 if(section==='home')return <Home/>;
 if(section==='help'||section==='contacts')return <Help searchParams={searchParams} basePath={'/admin/preview/'+section}/>;
 if(section==='team')return <div className="container page-space"><h1>Team hiring</h1><p>Founding team: Adan, Saman, Rafia, Zarkish and Mairaj.</p><HiringPlan/></div>;
 if(section==='resolution'||section==='how-we-solve')return <div className="container page-space"><h1>{section==='resolution'?'Verification & resolutions':'How we solve cases'}</h1><RecoveryNetwork/></div>;
 if(section==='new-complaints'||section==='updates')return <div className="container page-space"><h1>{section==='updates'?'Case updates':'New complaints'}</h1><p className="notice">Local preview only. Real complaint notifications and private updates require an authorized team account.</p><p>No live records are loaded in this preview.</p></div>;
 notFound();
}
