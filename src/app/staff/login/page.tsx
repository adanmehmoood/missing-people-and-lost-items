import { LoginForm } from '@/components/forms';
import { configured,demoMode } from '@/lib/config';
import {localPreviewAllowed} from '@/lib/local-preview';
import {LocalStaffEntry} from '@/components/local-staff-entry';
export default async function StaffLogin(){const local=await localPreviewAllowed();return <div className="container page-space form-width"><div className="eyebrow">{local?'LOCAL WORKSPACE ENTRY':'INVITE-ONLY TEAM ACCESS'}</div><h1>The staff entrance.</h1>{local?<LocalStaffEntry/>:<><p>For invited reviewers and administrators. Signing in does not grant staff permissions; your assigned role controls access.</p><LoginForm connected={configured&&!demoMode} staff/></>}</div>}
