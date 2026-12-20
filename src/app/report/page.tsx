import {redirect} from 'next/navigation';
export default async function Report({searchParams}:{searchParams:Promise<{kind?:string}>}){const {kind}=await searchParams;const selected=['missing_person','found_person','lost_item','found_item'].includes(kind||'')?kind!:'missing_person';redirect('/user?kind='+selected+'#complaint-form');}
