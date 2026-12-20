import {NextResponse} from 'next/server';
import {z} from 'zod';
import {configured,demoMode} from '@/lib/config';
import {supabase} from '@/lib/supabase/server';
const schema=z.object({case_id:z.uuid(),organization:z.string().trim().min(3).max(150),channel:z.enum(['Official phone','Official email','In person']),reference:z.string().trim().max(150),summary:z.string().trim().min(20).max(1500),consent:z.literal(true)});
export async function POST(request:Request){
 if(!configured||demoMode)return NextResponse.json({error:'Saving is disabled in preview.'},{status:503});
 try{const p=schema.parse(await request.json()),db=await supabase();const {data:{user}}=await db.auth.getUser();if(!user?.email_confirmed_at)return NextResponse.json({error:'Verified staff sign-in required.'},{status:401});const {data:role}=await db.rpc('my_role');if(!['owner','admin'].includes(role))return NextResponse.json({error:'Admin access required.'},{status:403});const {error}=await db.from('case_coordination').insert({...p,created_by:user.id});if(error)return NextResponse.json({error:'Could not save. Check case access and migration 005 setup.'},{status:400});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:'Check required fields and permission confirmation.'},{status:400})}
}
