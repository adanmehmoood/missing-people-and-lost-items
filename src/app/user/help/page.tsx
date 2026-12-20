import {redirect} from 'next/navigation';import {currentUser} from '@/lib/data';import Help from '@/app/help/page';
export const dynamic='force-dynamic';
export default async function UserHelp({searchParams}:{searchParams:Promise<{city?:string;category?:string;region?:string}>}){if(!await currentUser())redirect('/login');return <Help searchParams={searchParams} portal/>}
