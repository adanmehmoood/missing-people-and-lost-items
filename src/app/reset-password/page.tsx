import { PasswordReset } from '@/components/forms';import { configured,demoMode } from '@/lib/config';
export default function Page(){return <div className="container narrow page-space"><PasswordReset connected={configured&&!demoMode}/></div>}
