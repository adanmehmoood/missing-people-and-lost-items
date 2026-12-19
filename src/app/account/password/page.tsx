import { NewPassword } from '@/components/forms';import { currentUser } from '@/lib/data';import { redirect } from 'next/navigation';
export default async function Page(){if(!await currentUser())redirect('/login');return <div className="container narrow page-space"><NewPassword/></div>}
