import {createClient} from '@supabase/supabase-js';
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if(!url||!key){console.error('Supabase environment is missing.');process.exit(1);}
const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
const {error,data,status}=await db.from('public_cases').select('id').limit(1);
if(error){console.error('Supabase check:',error.code||'network',error.message);process.exitCode=1;}else if(!Array.isArray(data)){console.error('Unexpected Supabase response; schema not confirmed. HTTP',status);process.exitCode=1;}else console.log('Supabase schema connected. Sample query rows:',data.length);
