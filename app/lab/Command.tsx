import { useState, useRef, useEffect } from "react";

export function Command({text}:{text:string}) {
  const ref=useRef<HTMLElement>(null);
  const [status,set]=useState("Copy");
  useEffect(()=>{if(status==="Copy")return;const t=setTimeout(()=>set("Copy"),2400);return ()=>clearTimeout(t)},[status]);
  async function copy(){
    try {await navigator.clipboard.writeText(text);set("Copied")}
    catch {const selection=window.getSelection();selection?.selectAllChildren(ref.current!);set("Selected")}
  }
  return <div className="lab-code"><pre><code ref={ref}>{text}</code></pre><button aria-live="polite" onClick={copy}>{status}</button></div>;
}

