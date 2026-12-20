import Link from 'next/link';
export function AccountEntry({compact=false}:{compact?:boolean}){
 return <section className={compact?'panel':'container page-space'}>
  <div className="eyebrow">USER COMPLAINT PORTAL / صارف پورٹل</div><h1>File your complaint.</h1>
  <p>Sign in or create an account to report a missing person or a lost/found item. Then follow your complaint status and reply privately to the team. Your account shows only your own complaints.</p>
  <div className="actions"><Link className="button dark" href="/signup">Create user account ↗</Link><Link className="button" href="/login">User sign in</Link></div>
  <p className="fine">Sign in before submitting. Staff use a separate invite-only entrance.</p>
 </section>
}
