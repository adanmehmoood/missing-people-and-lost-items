import {notFound,redirect} from 'next/navigation';
import {currentUser,role} from '@/lib/data';
import Home from '@/app/page';
import Help from '@/app/help/page';
import {RecoveryNetwork} from '@/components/recovery-network';
export const dynamic='force-dynamic';
export default async function TeamSection({params,searchParams}:{params:Promise<{section:string}>;searchParams:Promise<{city?:string;category?:string;region?:string}>}){if(!await currentUser())redirect('/staff/login');if(!['owner','admin','moderator'].includes(await role()))redirect('/staff/login?mode=live');const {section}=await params;if(section==='home')return <Home/>;if(section==='help'||section==='contacts')return <Help searchParams={searchParams} basePath={'/admin/'+section}/>;if(section==='how-we-solve')return <div className="container page-space"><h1>How we solve cases</h1><RecoveryNetwork/></div>;notFound();}
