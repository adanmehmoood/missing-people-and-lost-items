import {LoginForm} from '@/components/forms';
import {configured,demoMode} from '@/lib/config';
import {localPreviewAllowed} from '@/lib/local-preview';
import {LocalUserEntry} from '@/components/local-user-entry';
export default async function Signup(){const local=await localPreviewAllowed();return <div className="container page-space form-width"><div className="eyebrow">USER PORTAL</div><h1>{local?'Open your user portal':'Create an account'}</h1>{local?<LocalUserEntry/>:<LoginForm connected={configured&&!demoMode} initialSignup/>}</div>}
