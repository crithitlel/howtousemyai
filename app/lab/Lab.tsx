"use client";

import { useEffect, useRef, useState } from "react";
import { mountArt } from "./monolith";
import { Lessons, Command } from "./Lessons";

const paths = [
  ["Run locally","Choose a model","M7 31V10q0-2 2-2h30q2 0 2 2v21ZM7 31l-5 5v2q0 2 2 2h40q2 0 2-2v-2l-5-5M20 35h8"],
  ["Fine-tune","Adapt a model","M3 10h10m6 0h26M3 24h26m6 0h10M3 38h14m6 0h22M19 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0M35 24a3 3 0 1 1-6 0 3 3 0 1 1 6 0M23 38a3 3 0 1 1-6 0 3 3 0 1 1 6 0"],
  ["Build from scratch","Train a tiny GPT","M2 14 24 4l22 10-22 10ZM2 24l22 10 22-10M2 34l22 10 22-10"],
];

function Icon({d="M5 24h38M29 10l14 14-14 14"}:{d?:string}) {
  return <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 48 48"><path d={d}/></svg>;
}

function go(id:string) {
  const target=document.getElementById(id);
  target?.focus({preventScroll:true});
  target?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
}

function Sky(){
  const sky=useRef<HTMLCanvasElement>(null), gem=useRef<HTMLCanvasElement>(null), control=useRef<HTMLButtonElement>(null);
  useEffect(()=>mountArt(sky.current!,gem.current!,control.current!),[]);
  return <>
    <canvas ref={sky} className="lab-sky" aria-hidden="true" />
    <canvas ref={gem} className="lab-gem" aria-hidden="true" />
    <button ref={control} className="lab-pause" aria-label="Pause animation"><Icon d="M16 10v28M32 10v28"/><Icon d="M15 8v32l24-16Z"/></button>
  </>;
}

// Ollama lists rounded decimal file sizes. Convert these to binary GiB.
const models = [
  {tag:"0.6b",gb:.523,layers:28}, {tag:"1.7b",gb:1.4,layers:28},
  {tag:"4b",gb:2.5,layers:36}, {tag:"8b",gb:5.2,layers:36},
  {tag:"14b",gb:9.3,layers:40}, {tag:"32b",gb:20,layers:64}
];
const devices = ["Apple silicon","CPU only","Dedicated GPU"];
const gib=2**30;
function estimate(i:number,tokens:number,reserve:number) {
  const {gb,layers}=models[i];
  const weights=gb*1e9/gib, cache=2*layers*8*128*tokens*2/gib;
  return {weights,cache,total:weights+cache+reserve};
}

export default function Lab(){
  const [device,setDevice]=useState(0),[capacity,setCapacity]=useState(8),[context,setContext]=useState(4096);
  const [model,setModel]=useState(1),[track,setTrack]=useState(0);
  const reserve=device===2?2:5;
  const {weights,cache,total}=estimate(model,context,reserve);
  const remaining=capacity-total;
  const fits=remaining>=0;
  const available=models.map((_,i)=>i).filter(i=>estimate(i,context,reserve).total<=capacity);
  // Avoid recommending a near-limit configuration when a smaller option fits.
  const headroom=Math.max(.5,capacity*.05);
  const tight=fits&&remaining<headroom;
  const smaller=available.filter(i=>estimate(i,context,reserve).total<=capacity-headroom).at(-1) ?? available.at(-1);
  const {tag,layers}=models[model];
  const command="ollama run qwen3:"+tag;
  function lesson(i:number){setTrack(i);go("lab-lessons")}
  return <main className="lab">
    <section className="lab-hero" aria-labelledby="lab-title">
      <div className="lab-stage">
        <Sky/>
        <div className="lab-intro">
          <div className="lab-kicker"><span aria-hidden="true">03</span>Neural monolith</div>
          <h1 id="lab-title">Local AI Lab</h1>
          <p>Run AI on your own hardware. <span>Learn how it works.</span></p>
          <div className="lab-actions">
            <button className="lab-primary" onClick={()=>go("lab-hardware")}>Check my hardware <Icon/></button>
            <button onClick={()=>lesson(0)}>Explore lessons</button>
          </div>
        </div>
      </div>
      <div className="lab-paths">
        {paths.map(([name,sub,d],i)=><button key={name} onClick={()=>lesson(i)}>
          <Icon d={d}/><span>{name}<small>{sub}</small></span><Icon/>
        </button>)}
      </div>
    </section>
    <div className="lab-body">
      <section tabIndex={-1} id="lab-hardware" aria-label="Hardware check">
        <div className="lab-kicker">Hardware check</div>
        <h2>What can I run?</h2>
        <p>Enter your specs to estimate memory for one local Qwen3 chat. The defaults are an example.</p>
        <div className="lab-console">
          <div className="lab-controls">
            <label>Hardware<select value={device} onChange={e=>setDevice(+e.target.value)}>{devices.map((d,i)=><option key={d} value={i}>{d}</option>)}</select></label>
            <label>{["Unified memory","System RAM","GPU memory (VRAM)"][device]}<select value={capacity} onChange={e=>setCapacity(+e.target.value)}>{[4,6,8,10,12,16,18,20,24,32,36,40,48,64,80,96,128,192,256,512].map(n=><option key={n} value={n}>{n} GiB</option>)}</select></label>
            <label>Model<select value={model} onChange={e=>setModel(+e.target.value)}>{models.map(({tag},i)=><option key={tag} value={i}>Qwen3 {tag.toUpperCase()}</option>)}</select></label>
            <label>Context window<select value={context} onChange={e=>setContext(+e.target.value)}>{[2048,4096,8192,16384,32768].map(n=><option key={n} value={n}>{n.toLocaleString("en-US")} tokens</option>)}</select></label>
          </div>
          <div className="lab-results">
            <div aria-live="polite" aria-atomic="true">
              <strong>{total.toFixed(2)} <small>/ {capacity} GiB</small></strong>
              <span className={fits&&!tight?"":"lab-warning"}>{tight?"Tight fit":fits?"Within budget":"Over budget"} · {Math.abs(remaining).toFixed(2)} GiB {fits?"left":"short"}</span>
            </div>
            <div className="lab-bar" aria-hidden="true">{[weights,cache,reserve].map((v,i)=><i key={i} style={{width:v/Math.max(capacity,total)*100+"%"}}/>)}</div>
            <div className="lab-key">{["Weights","KV cache","Reserve"].map((n,i)=><span key={n}>{n} {[weights,cache,reserve][i].toFixed(2)}</span>)}</div>
            {tight&&<p>Little room for variation. Try a smaller model or a shorter context before opening other apps.</p>}
            {fits?<><Command text={command}/><button className="lab-link" onClick={()=>lesson(0)}>Open setup instructions <Icon/></button></>:
              smaller!==undefined?<button className="lab-link" onClick={()=>setModel(smaller)}>Switch to Qwen3 {models[smaller].tag.toUpperCase()} <Icon/></button>:
              <p>None of these models fit this budget. Try a shorter context or a device with more memory.</p>}
          </div>
        </div>
        <details><summary>How the estimate works</summary>
        <p>Weights approximate the <a href={"https://ollama.com/library/qwen3:"+tag}>Ollama download</a> in GiB. The key and value cache holds attention data for the conversation. For a full window at 16-bit precision, the estimate in bytes is 2 × {layers} layers × 8 KV heads × 128 values × {context} tokens × 2 bytes. See the <a href={"https://huggingface.co/Qwen/Qwen3-"+tag.toUpperCase()+"/blob/main/config.json"}>model configuration</a>.</p>
        <p>We allow 1 GiB for runtime buffers plus {reserve-1} GiB for {device===2?"other GPU use":"the OS and apps"}. These are planning allowances. The GPU estimate assumes full offload and excludes system RAM. Parallel chats, different quantization and other apps can change the result. Check actual memory use before loading long documents. We flag a tight fit below 5% free or 0.5 GiB, whichever is larger. Training needs a separate budget.</p></details>
      </section>
      <section tabIndex={-1} id="lab-lessons" aria-label="Lessons">
        <div className="lab-kicker">Lessons</div>
        <h2>Choose your path</h2>
        <div className="lab-switch">{[0,3,1,2].map(i=>{const name=i===3?"Build a wiki":paths[i][0]; return <button key={name} aria-pressed={track===i} onClick={()=>setTrack(i)}>{name}</button>})}</div>
        <Lessons track={track} command={command} context={context} fits={fits} wiki={()=>lesson(3)} check={()=>go("lab-hardware")}/>
      </section>
    </div>
  </main>;
}
