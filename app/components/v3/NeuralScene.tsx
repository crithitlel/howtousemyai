"use client";
import {useEffect,useRef,useState} from "react";
import {processor} from "./processor";
import {createNetwork} from "./neural";
import {lamps} from "./optics";

export default function NeuralScene({lab=false}:{lab?:boolean}){
  const base=useRef<HTMLCanvasElement>(null),display=useRef<HTMLCanvasElement>(null);
  const [paused,pause]=useState(false);
  const clock=useRef(0);
  const setMotion=useRef<(stop:boolean)=>void>(()=>{});
  useEffect(()=>{setMotion.current(paused)},[paused]);
  useEffect(()=>{
    const wall=base.current!, canvas=display.current!,stage=canvas.parentElement!;
    const bg=wall.getContext("2d"), c=canvas.getContext("2d");
    if(!bg||!c)return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const target=stage.querySelector(".orbit-sphere"), input=stage.querySelector("input");
    const lamp=lamps(), sphere=lab?null:createNetwork();
    // Start on a formed network for reduced motion, even when toggled
    // in the middle of the opening. Leave the Lab clock independent.
    if(sphere&&reduced.matches)clock.current=Math.max(7,clock.current);
    let quality=1,goal=1,cost=0,samples=0;
    let pulses:ReturnType<typeof processor>|undefined;
    let stopped=false,visible=true,frame=0,last=0,tx=0,ty=0,mx=0,my=0,boost=0;
    let w=0,h=0,x=0,y=0,r=0,key="";
    function paint(){
      c!.clearRect(0,0,w,h);
      pulses?.(c!,clock.current,boost);
      sphere?.render(c!,x,y,r,clock.current,mx,my,quality);
    }
    function layout(){
      const rect=wall.getBoundingClientRect(), anchor=target?.getBoundingClientRect();
      w=rect.width;h=rect.height;
      if(!w||!h)return;
      x=anchor?anchor.left-rect.left+anchor.width/2:w/2;
      y=anchor?anchor.top-rect.top+anchor.height/2:h/2;
      r=anchor?anchor.width*.49:0;
      const d=Math.min(2,window.devicePixelRatio||1,Math.sqrt(3700000/(w*h)));
      const layoutKey=[w,h,x,y,r,d].map(n=>n.toFixed(2)).join();
      if(layoutKey===key)return;
      key=layoutKey;
      for(const el of [wall,canvas]){
        el.width=Math.round(w*d);el.height=Math.round(h*d);
      }
      c!.setTransform(d,0,0,d,0,0);
      pulses=processor(bg!,w,h,d,lab,x,y,r,lamp);
      paint();
    }
    function animate(now:number){
      frame=requestAnimationFrame(animate);
      const active=sphere&&(clock.current<5.7||boost>.035);
      const fast=active&&goal>.78;
      if(last&&now-last<1000/(fast?60:30)-1)return;
      const step=last?Math.min(.08,(now-last)/1000):0;
      last=now;
      clock.current+=step*(sphere ? 1 : 1+boost*.88);
      const smoothing=1-Math.exp(-5*step);
      mx+=(tx-mx)*smoothing;my+=(ty-my)*smoothing;
      boost*=Math.exp(-step*2.1);
      const start=performance.now();
      paint();
      // Reduce the number of light samples gradually on slower devices.
      if(sphere){
        cost+=performance.now()-start;
        if(++samples===24){
          const mean=cost/samples;
          if(mean>(fast?14:25))goal=Math.max(.56,goal-.16);
          if(mean<10)goal=Math.min(1,goal+.08);
          cost=samples=0;
        }
        quality+=(goal-quality)*(1-Math.exp(-step*2.8));
      }
    }
    function sync(){
      cancelAnimationFrame(frame);last=0;
      if(reduced.matches&&sphere&&(clock.current<7||boost>0)){
        clock.current=Math.max(7,clock.current);
        sphere.reset();boost=0;
        if(r)paint();
      }
      if(!stopped&&!reduced.matches&&visible&&!document.hidden)frame=requestAnimationFrame(animate);
    }
    function move(e:PointerEvent){
      tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;
    }
    function fire(){
      if(stopped||reduced.matches)return;
      boost=1;sphere?.activate(clock.current);
    }
    setMotion.current=stop=>{stopped=stop;sync()};
    const resize=new ResizeObserver(layout);
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    resize.observe(wall);if(target)resize.observe(target);
    io.observe(wall);
    layout();sync();
    stage.addEventListener("pointermove",move);
    input?.addEventListener("input",fire);input?.addEventListener("focus",fire);
    reduced.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);
    return ()=>{
      resize.disconnect();io.disconnect();cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove",move);
      input?.removeEventListener("input",fire);input?.removeEventListener("focus",fire);
      reduced.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);
    };
  },[lab]);
  return <>
    <canvas className="hall" aria-hidden="true" ref={base}/>
    <canvas className={"hall signals"+(lab?" lab-gem":"")} aria-hidden="true" ref={display}/>
    <button type="button" onClick={()=>pause(v=>!v)} data-paused={paused} className="scene-control lab-pause" aria-label={paused?"Resume animation":"Pause animation"}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paused?"M6 3v18l14-9Z":"M6 4h4v16H6zM14 4h4v16h-4z"}/></svg>
    </button>
  </>;
}
