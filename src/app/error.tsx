'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <div className="container page-space"><h2>We couldn’t load this page.</h2><p>Check your connection or the Supabase setup, then try again.</p><button className="button dark" onClick={reset}>Try again</button></div>}
