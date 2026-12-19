'use client';import { useState } from 'react';
export function ShareLink(){const [label,setLabel]=useState('Copy report link ↗');return <button className="button" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);setLabel('Link copied');}catch{setLabel('Copy this page’s URL from the address bar');}}}>{label}</button>}
