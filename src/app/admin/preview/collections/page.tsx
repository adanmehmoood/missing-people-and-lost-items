import {notFound} from 'next/navigation';import {localPreviewAllowed} from '@/lib/local-preview';import {demoCases} from '@/lib/data';import {LocalCollections} from '@/components/local-collections';
export const dynamic='force-dynamic';
export default async function CollectionsPreview(){if(!await localPreviewAllowed())notFound();return <LocalCollections items={demoCases.filter(c=>c.kind==='found_item').map(c=>({id:c.id,title:c.title,city:c.city}))}/>}
