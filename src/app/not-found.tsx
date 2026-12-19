import Link from 'next/link';
export default function NotFound(){return <div className="container page-space"><div className="eyebrow">404 / NOT AVAILABLE</div><h1 className="page-title">This page isn’t here.</h1><p>The report may be private, removed or unavailable.</p><Link className="button dark" href="/reports">Browse public reports ↗</Link></div>}
