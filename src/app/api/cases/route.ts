import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/server';
import { configured,demoMode } from '@/lib/config';
import { reportSchema } from '@/lib/validation';
export async function POST(request:Request){
 if(!configured||demoMode)return NextResponse.json({error:'Submissions are disabled in this preview. No report was saved.'},{status:503});
 try{const parsed=reportSchema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:parsed.error.issues[0].message},{status:400});const db=await supabase();const {data:{user}}=await db.auth.getUser();if(!user?.email_confirmed_at)return NextResponse.json({error:'Sign in with a verified email to submit.'},{status:401});const {data,error}=await db.rpc('submit_case',{payload:parsed.data});if(error)return NextResponse.json({error:'Report could not be saved. Check required fields or contact support.'},{status:400});return NextResponse.json({id:data},{status:201});}catch{return NextResponse.json({error:'Invalid request.'},{status:400});}
}
