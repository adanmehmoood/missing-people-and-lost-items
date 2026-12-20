import { ItemSections,SectionJumps } from '@/components/report-sections';
import { HomeHero,HomeSections } from '@/components/home';
import { CaseCard } from '@/components/case-card';
import { publicCases } from '@/lib/data';
import { PhotoCategories,ResolvedShowcase } from '@/components/photo-sections';
import { demoMode } from '@/lib/config';
import { PhotoRibbon,GuideCards } from '@/components/visuals';
import { MissingFocus,CaseReferenceGallery,ReviewPrinciples } from '@/components/missing-visuals';
export const dynamic='force-dynamic';
export default async function Home(){const allCases=await publicCases();const cases=allCases.filter(c=>c.kind==='missing_person'&&c.homepage_consent);const items=allCases.filter(c=>c.kind==='lost_item'||c.kind==='found_item');return <div className="container"><HomeHero/><SectionJumps/><MissingFocus/><HomeSections><div className="cards-grid missing-cards-grid">{cases.slice(0,12).map(c=><CaseCard key={c.id} item={c}/>)}</div>{!cases.length&&<div className="empty">No published missing-person reports yet. Approved reports will appear here.</div>}</HomeSections><PhotoCategories/><ItemSections cases={items}/><ReviewPrinciples/><CaseReferenceGallery/><ResolvedShowcase demo={demoMode}/><PhotoRibbon/><GuideCards/></div>}
