"use client";
import { useState } from "react";
import CopyPromptButton from "./CopyPromptButton";

export default function PromptCard({source}:{source:string}) {
  const [draft,setDraft]=useState(source);
  const [open,setOpen]=useState(false);
  const fields=/\[([^\[\]\n]{1,80})\]/g;
  return <li className="v2-promptrow v2-panel prompt-card">
    {open ? <textarea autoFocus aria-label="Edit prompt" rows={Math.max(5,draft.split("\n").length+2)}
      value={draft} onChange={e=>setDraft(e.target.value)}/>
      : <code>{draft.split(fields).map((part,i)=>i%2?<mark key={i}>[{part}]</mark>:part)}</code>}
    <div className="prompt-actions">
      {draft!==source && <button onClick={()=>setDraft(source)}>Reset</button>}
      <button aria-expanded={open} onClick={()=>setOpen(!open)} disabled={open&&!draft.trim()}>{open?"Done":"Edit"}</button>
      {draft.trim() && <CopyPromptButton key={draft} text={draft} literal/>}
    </div>
  </li>
}
