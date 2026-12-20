'use client';

import {useRouter} from 'next/navigation';
export function LocalUserEntry(){const router=useRouter();return <form className="panel form-stack" onSubmit={e=>{e.preventDefault();e.currentTarget.reset();router.push('/user/preview')}}><h2>User sign in</h2><p className="notice">Local preview: enter any email and password. No verification, real account or private case access is created.</p><label>Email<input type="email" required autoComplete="off"/></label><label>Password<input type="password" required autoComplete="off"/></label><button className="button dark">Open user portal ↗</button></form>}
