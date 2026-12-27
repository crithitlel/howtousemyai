"use client";

import { useEffect, useRef, useState } from "react";
import { mountArt } from "./monolith";
import { Lessons } from "./Lessons";

const paths = [
  ["Run locally","Choose a model","M7 31V10q0-2 2-2h30q2 0 2 2v21ZM7 31l-5 5v2q0 2 2 2h40q2 0 2-2v-2l-5-5M20 35h8"],
  ["Fine-tune","Adapt a model","M3 10h10m6 0h26M3 24h26m6 0h10M3 38h14m6 0h22M19 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0M35 24a3 3 0 1 1-6 0 3 3 0 1 1 6 0M23 38a3 3 0 1 1-6 0 3 3 0 1 1 6 0"],
  ["Build from scratch","Train a tiny model","M2 14 24 4l22 10-22 10ZM2 24l22 10 22-10M2 34l22 10 22-10"],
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

export default function Lab(){
  const [track,setTrack]=useState(0);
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
            <button className="lab-primary" onClick={()=>lesson(0)}>Start learning <Icon/></button>
            <button onClick={()=>lesson(4)}>Compare answers</button>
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
      <section tabIndex={-1} id="lab-lessons" aria-label="Lessons">
        <div className="lab-kicker">Lessons</div>
        <h2>Choose your path</h2>
        <div className="lab-switch" role="group" aria-label="Choose a lesson">
          {([0,4,3,1,2]).map(i=><button key={i} aria-pressed={track===i} onClick={()=>setTrack(i)}>
            {["Run locally","Fine-tune","From scratch","Build a wiki","Compare answers"][i]}
          </button>)}
        </div>
        <Lessons track={track} lesson={lesson}/>
      </section>
    </div>
  </main>;
}
