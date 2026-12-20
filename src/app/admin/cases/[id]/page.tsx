import {redirect} from 'next/navigation';
import {currentUser,role} from '@/lib/data';
import CaseWorkspace from '@/app/dashboard/cases/[id]/page';
export const dynamic='force-dynamic';
export default async function StaffCase({params}:{params:Promise<{id:string}>}){
 if(!await currentUser())redirect('/staff/login');
 if(!['owner','admin','moderator'].includes(await role()))return <div className="container page-space"><h1>Staff access required</h1><p>This review workspace is for invited team members.</p></div>;
 return <CaseWorkspace params={params}/>;
}
