"use client";
import { useState } from "react";

export default function FaviconImg({domain,alt,size,className}: {
  domain: string; alt: string; size: number; className?: string;
  fallbackIcon?: string; fallbackClassName?: string;
}) {
  const [loaded,setLoaded] = useState("");
  return (
    <span className="profile-logo" style={{width:size+12,height:size+12,flexShrink:0}}>
      {loaded!==domain && <span className="brand-initial" aria-hidden="true">{alt[0]}</span>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
        alt="" width={size} height={size} loading="lazy" className={className}
        style={{visibility:loaded===domain?"visible":"hidden"}} onLoad={()=>setLoaded(domain)}
        onError={()=>setLoaded("")} />
    </span>
  );
}
