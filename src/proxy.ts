import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
export async function proxy(request: NextRequest) {
  if((request.nextUrl.pathname==='/user/preview'||request.nextUrl.pathname==='/admin/preview'||request.nextUrl.pathname.startsWith('/admin/preview/'))&&(process.env.NODE_ENV!=='development'||!/^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(request.headers.get('host')||'')))return new NextResponse('Not found',{status:404});
  if (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' || !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return NextResponse.next();
  let response = NextResponse.next({request});
  const client = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { cookies: {
    getAll: () => request.cookies.getAll(),
    setAll(values) { values.forEach(({name,value}) => request.cookies.set(name,value)); response = NextResponse.next({request}); values.forEach(({name,value,options}) => response.cookies.set(name,value,options)); }
  }});
  await client.auth.getUser();
  return response;
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp)$).*)'] };
