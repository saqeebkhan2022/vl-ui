'use client';
import {useState} from 'react';
export default function SourceImage({src,alt=''}){const [failed,S]=useState(false);return <div className="content-image">{src&&!failed?<img src={src} alt={alt} loading="lazy" onError={()=>S(true)}/>:<div className="image-fallback" aria-hidden="true"><svg viewBox="0 0 300 130"><path d="M0 105L40 80 75 95 115 48 150 65 190 30 230 55 300 10" fill="none" stroke="#d6b268" strokeWidth="2"/><path d="M0 110H300M0 75H300M0 40H300" stroke="#ffffff22"/></svg><span>VICTORY LINE</span></div>}</div>}
