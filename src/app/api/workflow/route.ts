import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/server';
import { configured,demoMode } from '@/lib/config';
import { z } from 'zod';
const schema=z.object({action:z.enum(['message','request','review','assign','review_request','confirm','status','preferences','consent','withdraw','case_controls','request_message','user_update']),case_id:z.uuid().optional(),request_id:z.uuid().optional(),reviewer:z.uuid().optional(),body:z.string().trim().min(1).max(3000).optional(),kind:z.enum(['tip','claim','complaint','appeal','reopen']).optional(),decision:z.string().max(40).optional(),enabled:z.boolean().optional()});
export async function POST(request:Request){
 if(!configured||demoMode)return NextResponse.json({error:'Actions are disabled in this preview. Nothing was saved.'},{status:503});
 try{const p=schema.parse(await request.json());const db=await supabase();const {data:{user}}=await db.auth.getUser();if(!user?.email_confirmed_at)return NextResponse.json({error:'A verified account is required.'},{status:401});let error;
 switch(p.action){
 case 'user_update':if(!p.case_id||!p.decision||!p.body)throw Error();({error}=await db.rpc('send_case_update',{cid:p.case_id,category:p.decision,message:p.body,safety_confirmed:p.enabled||false}));break;
 case 'withdraw':if(!p.case_id||!p.body||p.body.length<10)throw Error();({error}=await db.rpc('withdraw_case',{cid:p.case_id,reason:p.body}));break;
 case 'case_controls':if(!p.case_id||!p.decision||typeof p.enabled!=='boolean'||!p.body||p.body.length<10)throw Error();({error}=await db.rpc('set_case_controls',{cid:p.case_id,new_priority:p.decision,hold:p.enabled,reason:p.body}));break;
 case 'request_message':if(!p.request_id||!p.body)throw Error();({error}=await db.from('request_messages').insert({request_id:p.request_id,sender_id:user.id,body:p.body}));break;
 case 'message':if(!p.case_id||!p.body)throw Error();({error}=await db.from('case_messages').insert({case_id:p.case_id,sender_id:user.id,body:p.body}));break;
 case 'request':if(!p.kind||!p.body||p.body.length<10||(p.kind!=='complaint'&&!p.case_id))throw Error();({error}=await db.from('requests').insert({case_id:p.case_id||null,author_id:user.id,kind:p.kind,body:p.body}));break;
 case 'review':if(!p.case_id||!p.decision||!p.body)throw Error();({error}=await db.rpc('review_case',{cid:p.case_id,decision:p.decision,reason:p.body}));break;
 case 'assign':if(!p.case_id||!p.reviewer)throw Error();({error}=await db.rpc('assign_case',{cid:p.case_id,reviewer:p.reviewer}));break;
 case 'review_request':if(!p.request_id||!p.decision||!p.body)throw Error();({error}=await db.rpc('review_request',{rid:p.request_id,decision:p.decision,reason:p.body}));break;
 case 'confirm':if(!p.request_id)throw Error();({error}=await db.rpc('confirm_handover',{rid:p.request_id}));break;
 case 'status':if(!p.case_id)throw Error();({error}=await db.rpc('confirm_status',{cid:p.case_id}));break;
 case 'preferences':if(typeof p.enabled!=='boolean')throw Error();({error}=await db.from('profiles').update({email_updates:p.enabled}).eq('id',user.id));break;
 case 'consent':if(!p.case_id||typeof p.enabled!=='boolean')throw Error();({error}=await db.rpc('set_homepage_consent',{cid:p.case_id,enabled:p.enabled}));break;
 }
 if(error)return NextResponse.json({error:'Action was not permitted or could not be saved. Check your role, case status and required verification.'},{status:400});return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:'Invalid action or missing required fields.'},{status:400});}
}
