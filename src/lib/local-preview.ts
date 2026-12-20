import 'server-only';
import {headers} from 'next/headers';
export async function localPreviewAllowed(){
 if(process.env.NODE_ENV!=='development')return false;
 const host=(await headers()).get('host')||'';
 return /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(host);
}
