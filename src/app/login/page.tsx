import { LoginForm } from '@/components/forms';
import { configured,demoMode } from '@/lib/config';
import { AuthStory } from '@/components/visuals';
export default function Login(){return <div className="container page-space"><div className="auth-layout"><AuthStory/><div className="auth-form-area"><div className="eyebrow">YOUR PRIVATE WORKSPACE</div><LoginForm connected={configured&&!demoMode}/></div></div></div>}
