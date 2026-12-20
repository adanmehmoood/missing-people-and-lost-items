import {notFound,redirect} from 'next/navigation';
import {currentUser,role} from '@/lib/data';
import Home from '@/components/main-website';
import Research from '@/app/research/page';
import {OwnerDashboard} from '@/components/owner-dashboard';
import Help from '@/app/help/page';
import {RecoveryNetwork} from '@/components/recovery-network';
export const dynamic='force-dynamic';
export default async function TeamSection({params,searchParams}:{params:Promise<{section:string}>;searchParams:Promise<{city?:string;category?:string;region?:string;q?:string}>}){const user=await currentUser();if(!user)redirect('/staff/login');const staffRole=await role();if(!['owner','admin','moderator'].includes(staffRole))redirect('/staff/login?mode=live');const {section}=await params;if(section==='home')return <OwnerDashboard userId={user.id} staffRole={staffRole}/>;if(section==='overview')return <Home/>;if(section==='research')return <Research searchParams={searchParams} basePath="/admin/research"/>;if(section==='help'||section==='contacts')return <Help searchParams={searchParams} basePath={'/admin/'+section}/>;if(section==='how-we-solve')return <div className="container page-space"><h1>How we solve cases</h1><RecoveryNetwork/></div>;notFound();}
