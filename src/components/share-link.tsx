'use client';
import {useState} from 'react';
export function ShareLink({shareable=true}:{shareable?:boolean}){
 const [label,setLabel]=useState('Copy report link ↗');
 async function copy(){try{await navigator.clipboard.writeText(location.href);setLabel('Link copied');}catch{setLabel('Copy this page’s URL from the address bar');}}
 function social(channel:'whatsapp'|'facebook'){if(!shareable||['localhost','127.0.0.1','::1'].includes(location.hostname)||location.protocol!=='https:'){setLabel('Social sharing needs a live approved report.');return;}const url=encodeURIComponent(location.origin+location.pathname);window.open(channel==='whatsapp'?`https://wa.me/?text=${url}`:`https://www.facebook.com/sharer/sharer.php?u=${url}`,'_blank','noopener,noreferrer');}
 return <div><div className="actions"><button className="button" onClick={copy}>{label}</button>{shareable&&<><button className="button" onClick={()=>social('whatsapp')}>Share on WhatsApp</button><button className="button" onClick={()=>social('facebook')}>Share on Facebook</button></>}</div><p className="fine">Share only the approved report link. A copied local address is accessible on this computer only. Preview records cannot be shared as real reports.</p></div>
}
