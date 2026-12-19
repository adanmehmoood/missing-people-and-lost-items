import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/server';
import { configured } from '@/lib/config';
export async function GET(request:Request){const url=new URL(request.url);if(configured&&url.searchParams.get('code')){const db=await supabase();const {error}=await db.auth.exchangeCodeForSession(url.searchParams.get('code')!);if(!error)return NextResponse.redirect(new URL('/dashboard',url.origin));}return NextResponse.redirect(new URL('/login?error=verification',url.origin));}
