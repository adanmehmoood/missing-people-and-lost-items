import 'server-only';import { createClient } from '@supabase/supabase-js';
export function adminClient(){const key=process.env.SUPABASE_SECRET_KEY;if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!key)throw new Error('Server-only Supabase key is not configured.');return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,key,{auth:{persistSession:false,autoRefreshToken:false}});}
