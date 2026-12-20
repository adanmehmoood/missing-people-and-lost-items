import {LoginForm} from '@/components/forms';import {configured,demoMode} from '@/lib/config';
import {localPreviewAllowed} from '@/lib/local-preview';
import {LocalUserEntry} from '@/components/local-user-entry';
export default async function Login(){const local=await localPreviewAllowed();return <div className="container page-space form-width"><div className="eyebrow">USER PORTAL</div><h1>User login</h1><p>Get help and follow your private case updates.</p>{local?<LocalUserEntry/>:<LoginForm connected={configured&&!demoMode}/>}</div>}
