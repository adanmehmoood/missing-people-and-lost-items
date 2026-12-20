import {notFound} from 'next/navigation';import {localPreviewAllowed} from '@/lib/local-preview';import {demoCases} from '@/lib/data';import {LocalWorkspace} from '@/components/local-workspace';
export const dynamic='force-dynamic';
export default async function Preview(){if(!await localPreviewAllowed())notFound();return <LocalWorkspace initial={demoCases}/>}
