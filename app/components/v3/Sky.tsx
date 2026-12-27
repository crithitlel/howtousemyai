"use client";

import { useEffect, useRef } from "react";
import charts from "./charts.json";
import { planet } from "./planets";
import { flare } from "./light";
import { createNetwork } from "./neural";

// Normalized tangent-plane approximations using D3-Celestial star positions
// (see celestial-license.txt). Each chart is framed independently.
type Plot = [keyof typeof charts, number, number, number, number];
const desktop: Plot[] = [
  ["Gem", 0.845, 0.174, 199, -1.32],
  ["Cas", 0.336, 0.081, 124, -0.08],
  ["Peg", 0.184, 0.093, 125, 0.1],
  ["Cyg", 0.794, 0.878, 140, -0.18],
  ["Ori", 0.61, 0.846, 143, 0.12],
  ["Lyr", 0.418, 0.862, 92, 0.16],
  ["Cru", 0.19, 0.889, 81, 0.24],
  ["CrB", 0.93, 0.46, 100, 1.8],
  ["Tri", 0.093, 0.46, 89, 1.5],
];
const phone: Plot[] = [
  ["Gem", 0.83, 0.112, 94, -1.32],
  ["Cas", 0.25, 0.075, 86, -0.15],
  ["Ori", 0.44, 0.891, 92, 0.24],
  ["Cyg", 0.83, 0.929, 64, -0.2],
  ["Lyr", 0.12, 0.834, 50, 0.2],
];
const worlds = [
  [0.858, 0.725, 43],
  [0.866, 0.331, 39],
  [0.166, 0.727, 49],
  [0.19, 0.818, 13],
  [0.692, 0.082, 15],
];
const smallWorlds = [
  [0.785, 0.775, 23],
  [0.106, 0.186, 19],
  [0.248, 0.76, 19],
  [0.199, 0.928, 8],
  [0.51, 0.069, 10],
];
const { sin, cos, PI } = Math;

export default function Sky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    const field = document.createElement("canvas");
    const stars = field.getContext("2d")!;
    const anchor = canvas.parentElement!.querySelector(".orbit-sphere")!;
    const input = canvas.parentElement!.querySelector(".v2-console input");
    const network = createNetwork();
    const replay = canvas.parentElement!.querySelector<HTMLButtonElement>(".star-replay")!;
    let start = 0, actionBottom = 0, headerHeight = 0, sceneHeight = 0;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0,
      h = 0,
      d = 1,
      s = 1,
      phoneMode = false,
      lx = 0,
      ly = 0,
      r = 0;
    let tx = 0,
      ty = 0,
      px = 0,
      py = 0,
      frame = 0,
      last = 0,
      t = 0,
      visible = true;
    const planets = worlds.map(() => {
      const surface = document.createElement("canvas");
      return { surface, ctx: surface.getContext("2d")!, updated: -Infinity };
    });
    let quality=1, target=1, samples=0, load=0, idle=0, lastInput=-10;
    let vx=0, vy=0, due=0, previousLayout="";
    const sparks: number[][] = [];
    // Use a shared sprite instead of building hundreds of gradients per frame.
    const pin=document.createElement("canvas");
    pin.width=pin.height=48;
    flare(pin.getContext("2d")!,24,24,24,"#317bff");
    let scrollDepth=0;
    function scroll(){
      scrollDepth=Math.min(1,Math.max(0,window.scrollY/Math.max(1,h)));
    }
    function layout() {
      const rect = canvas.getBoundingClientRect(),
        box = anchor.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (!w || !h) return;
      // Only the distant sky extends under the header. Keep foreground
      // positions and scale relative to the original stage.
      headerHeight = Math.max(0, canvas.parentElement!.getBoundingClientRect().top - rect.top);
      sceneHeight = h - headerHeight;
      const key=[w,h,headerHeight,box.width,box.height,box.left-rect.left,box.top-rect.top,devicePixelRatio].join();
      if (key===previousLayout) return;
      previousLayout=key;
      scroll();
      for (const body of planets) body.updated=-Infinity;
      phoneMode = matchMedia("(max-width:700px)").matches;
      d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4400000 / (w * h)));
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
      field.width = canvas.width;
      field.height = canvas.height;
      s = phoneMode
        ? Math.min(w / 390, sceneHeight / 765, 1.12)
        : Math.min(w / 1450, sceneHeight / 965);
      lx = box.left + box.width * 0.5 - rect.left;
      ly = box.top + box.height * 0.5 - rect.top;
      r = box.width * 0.5;
      c.setTransform(d, 0, 0, d, 0, 0);
      stars.setTransform(d, 0, 0, d, 0, 0);
      // A deterministic background is painted once per resize.
      let seed = 27013;
      function random() {
        seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
        return (seed >>> 0) / 4294967296;
      }
      const step = phoneMode ? 37 : 49;
      stars.fillStyle = "#1877f210";
      for (let x = (w / 2) % step; x < w; x += step)
        stars.fillRect(x, 0, 0.85, h);
      for (let y = (h / 2) % step; y < h; y += step)
        stars.fillRect(0, y, w, 0.85);
      // Cache the small, distant stars and dust. Keep the foreground on
      // its own depth planes so its highlights move with their cores.
      sparks.length = 0;
      const spread = Math.min(w, h);
      const starScale = phoneMode ? .83 : Math.min(1.2, Math.max(.92, spread / 870));
      const area = w * h;
      const links = anchor.parentElement!.querySelector(".orbit-actions")?.getBoundingClientRect();
      actionBottom = links ? links.bottom - rect.top : 0;
      const labelY = links ? links.top + links.height*.5 - rect.top : h*.67;
      const labelWidth = links ? links.width*.52 : w*.34;
      function contrast(x: number, y: number) {
        const radius = Math.hypot(x - lx, y - ly) / Math.max(1, r);
        const nearOrb = Math.max(0, Math.min(1, (radius - .93) * 2.3));
        const underSearch = Math.exp(-((((y-headerHeight)/sceneHeight - .585) / .123)**2 + ((x/w - .5) / .31)**6));
        const atLabels = Math.exp(-(((y-labelY) / (phoneMode ? 20 : 32))**2
          + ((x-lx) / Math.max(1,labelWidth))**8));
        return (.26 + .74 * nearOrb) * (1 - .77 * underSearch) * (1 - .92 * atLabels);
      }
      // Asymmetric blue dust bands with wisps and gaps. Cache the
      // soft scattered light with the grains instead of blurring each frame.
      stars.globalCompositeOperation = "lighter";
      for (let j = 0, end = Math.min(36400, 5400 + area * .023); j < end; j++) {
        const flip = j % 2 === 0;
        const u = random() * .57;
        const knot = .55 + .25*sin(34*u) + .2*cos(79*u);
        const ridge = flip
          ? .42 - 1.07*u + .03*sin(16*u) + .007*sin(78*u)
          : .48 - 1.15*u - .022*cos(25*u) + .014*sin(55*u);
        const noise = random() + random() + random() - 1.5;
        const lane = j % 5;
        const offset = lane === 0 ? -.036 + .027*noise
          : lane === 1 ? .018*sin(48*u) + .054*noise
          : .036 + (.14 + .19*knot)*noise;
        const x = (flip ? u : 1-u) * w;
        const y = (flip ? ridge : 1-ridge) * h + offset*spread;
        if (y < 0 || y > h) continue;
        const lum = random()**3;
        const size = (.43 + lum*1.08)*starScale;
        const level = contrast(x,y) * (.57 + .43*knot);
        stars.globalAlpha = level * (.19 + lum*.58) * (lane < 2 ? .95 : .61);
        stars.fillStyle = j%3 ? "#578cff" : "#d3e2ff";
        stars.fillRect(x, y, size, size);
        if (j%41 === 0) {
          const radius = spread*(.016 + .083*random());
          const cloud = stars.createRadialGradient(x,y,0,x,y,radius);
          cloud.addColorStop(0,"#306bff");
          cloud.addColorStop(1,"#1838e300");
          stars.globalAlpha = .026 * level;
          stars.fillStyle = cloud;
          stars.fillRect(x-radius,y-radius,radius*2,radius*2);
        }
      }
      // Mostly tiny points, with irregular pockets of brighter stars.
      const tints = ["#afceff","#d8e7ff","#759fff","#8bb7ff","#f5f8ff"];
      const count = Math.min(14500, Math.ceil(area / (phoneMode ? 158 : 201)));
      for (let i=0; i<count; i++) {
        const x = random()*w, y = random()*h;
        const k = random()**4;
        const shade = contrast(x,y);
        const strength = shade * (.48 + .46*random());
        const radius = (.38 + .61*k + .18*random()) * starScale;
        if (k > .83 && shade > .56 && random() < .65) {
          sparks.push([x, y, 2*PI*random(), radius, strength, random()]);
          continue;
        }
        stars.fillStyle = tints[i%tints.length];
        stars.globalAlpha = strength * (.64 + .36*k);
        stars.beginPath();
        stars.arc(x,y,radius,0,2*PI);
        stars.fill();
        if (k > .57) {
          stars.globalAlpha = strength * .27;
          flare(stars,x,y,3.6*radius,"#326aff");
        }
      }
      stars.globalCompositeOperation = "source-over";
      stars.globalAlpha = 1;
      draw();
    }
    function draw() {
      const time = reduce.matches ? 0 : t;

      const dx = reduce.matches ? 0 : px * 7 + sin(time * 0.08) * 3,
        dy = reduce.matches ? 0 : py * 5 + sin(time * 0.15) * 2 + scrollDepth*Math.min(29,h*.034);
      c.clearRect(0, 0, w, h);
      // Anchor distant pinpoints at device pixel centers. Only nearby
      // layers drift, so the tiny stars remain sharp while moving the mouse.
      c.drawImage(field, 0, 0, w, h);
      c.save();
      c.globalCompositeOperation = "lighter";
      for (const [x, y, phase, radius, shade, depth] of sparks) {
        const u = x + dx*(.65+1.55*depth);
        const v = y + dy*(.65+1.55*depth);
        const pulse = .72 + .2*sin(phase + time*(.51+depth*.91))
          + .08*sin(phase*3+time*1.87);
        const a = Math.min(1, shade*pulse*1.45);
        c.globalAlpha = a * (.57 + .34*depth);
        const extent=radius*(3.4 + 4.9*depth);
        c.drawImage(pin,u-extent,v-extent,extent*2,extent*2);
        c.fillStyle = "#edf5ff";
        c.globalAlpha = a;
        c.beginPath();
        c.arc(u,v,radius*(.84+.49*depth),0,2*PI);
        c.fill();
        if (depth > .937) {
          const size = radius * (3.1 + 3*pulse);
          c.globalAlpha = a*.84;
          c.fillRect(u-.36,v-size,.72,2*size);
          c.fillRect(u-size,v-.36,size*2,.72);
        }
      }
      c.restore();
      c.save();
      c.translate(dx * .93, dy * .93);
      for (const [name, u, v, size, a] of phoneMode ? phone : desktop) {
        if (w < 1100 && (name === "CrB" || name === "Tri")) continue;
        c.save();
        c.translate(w * u, headerHeight + sceneHeight * v);
        c.rotate(a);
        const scale = s * size;
        const twins = name === "Gem";
        for (const path of charts[name]) {
          c.lineWidth = twins ? 1 : 0.73;
          c.strokeStyle = twins ? "#a4c6ffbe" : "#a4c6ff85";
          c.beginPath();
          for (const [x, y] of path) c.lineTo(x * scale, y * scale);
          c.stroke();
          path.forEach(([x, y, m], i) => {
            const head = twins && (i === 4 || i === 5);
            const radius = head
              ? (phoneMode ? 3.15 : 4.5) * Math.max(0.68, s)
              : Math.max(1, (3.65 - 0.51 * m) * Math.max(0.77, s));
            const tint = head && i === 5 ? "#ffa345" : "#4da3ff";
            const pulse = 1 + 0.17 * sin(1.33 * time + i * 0.55);
            flare(
              c,
              x * scale,
              y * scale,
              radius * (head ? 5 : 2.6) * pulse,
              tint,
            );
            if (head) {
              c.fillStyle = tint;
              c.fillRect(x*scale-.45,y*scale-radius*5,.9,radius*10);
              c.fillRect(x*scale-radius*5,y*scale-.45,radius*10,.9);
            }
            c.beginPath();
            c.arc(x * scale, y * scale, radius, 0, 2 * PI);
            c.fillStyle = head && i === 5 ? "#ffebc5" : "#eaf1ff";
            c.fill();
          });
          if (twins && path.length > 5 && !reduce.matches) {
            // Both arms send a glint toward Castor and Pollux, then rest.
            const phase=(time+1.6)%13;
            if(phase<4.6){
              const fraction=phase/4.6;
              const opacity=sin(PI*fraction)**2;
              for(const direction of [1,-1]){
                const u=direction>0 ? 4.5*fraction : path.length-1-(path.length-5.5)*fraction;
                const j=Math.floor(u), f=u-j;
                const [x,y]=path[j], [xx,yy]=path[j+1];
                c.globalAlpha=opacity;
                flare(c,(x+(xx-x)*f)*scale,(y+(yy-y)*f)*scale,8,"#82b3ff");
              }
              c.globalAlpha=1;
            }
          }
        }
        c.restore();
      }
      c.restore();
      (phoneMode ? smallWorlds : worlds).forEach(([u, v, size], i) => {
        // Place the two low planets outside the shortcuts in landscape.
        const lower = i === 0 || i === 2;
        const wide = w / sceneHeight > 1.28 && sceneHeight < 570;
        const side = i === 0 ? .91 : .085;
        const depth=[2.2,1.74,2.48,1.35,1.08][i];
        const x = (lower && wide ? side : u) * w + dx*depth + 5*s*sin(time*.1+i);
        const clearance = actionBottom + (size+6)*s + 6;
        const orbitY = headerHeight + v * sceneHeight;
        const baseY = lower && !wide ? Math.max(orbitY,clearance) : orbitY;
        const y = baseY + dy*depth + 5*s*cos(time*.12+i);
        // Slow rotating surfaces advance by less than a pixel between
        // refreshes. Their positions and parallax still update every frame.
        const cache=planets[i], radius=size*s;
        const box=Math.ceil((i===0?2.53:1.49)*radius+5);
        const edge=Math.ceil(box*2*Math.max(1.5,d));
        const interval=[.09,.074,.066,.19,.16][i];
        if (time<cache.updated || time-cache.updated>=interval || cache.surface.width!==edge) {
          if(cache.surface.width!==edge)cache.surface.width=cache.surface.height=edge;
          const g=cache.ctx;
          g.setTransform(edge/(2*box),0,0,edge/(2*box),0,0);
          g.clearRect(0,0,box*2,box*2);
          planet(g,i,box,box,radius,time,box+lx-x,box+ly-y);
          cache.updated=time;
        }
        c.drawImage(cache.surface,x-box,y-box,2*box,2*box);
      });
      const streak = phoneMode ? 2 : (time + 0.48) % 27;
      if (streak < 1.25) {
        c.save();
        c.translate(w * (0.98 - 0.14 * streak), headerHeight + sceneHeight * (0.018 + 0.098 * streak));
        c.rotate(-0.46);
        c.globalAlpha = sin((streak * PI) / 1.25);
        const l = 105 * s;
        const grad = c.createLinearGradient(0, 0, l, 0);
        grad.addColorStop(0, "#fff7dc");
        grad.addColorStop(1, "#b6cfff00");
        c.fillStyle = grad;
        c.beginPath();
        c.moveTo(0, -1);
        c.lineTo(l, 0);
        c.lineTo(0, 1);
        c.fill();
        flare(c, 0, 0, 8, "#ffcd9a");
        c.restore();
      }
      network.render(c, lx, ly + sin(time * 0.92) * r * 0.018, r, reduce.matches ? 7 : time - start,
        reduce.matches ? 0 : px, reduce.matches ? 0 : py, reduce.matches ? 1 : quality);
    }
    function restart() {
      if (reduce.matches) return;
      start = t;
      network.reset();
      draw();
    }
    function fire() {
      if (!reduce.matches) { lastInput=t; network.activate(t - start); }
    }
    function tick(now: number) {
      // Spend the frame budget on visible movement. Reassess over a
      // window, not on a single dropped frame or resize.
      const active=t-start<5.7 || t-lastInput<1.7;
      const hz=active && target>.78 ? 60 : 30;
      if (now >= due-1) {
        const elapsed=Math.max(0,now-last), dt=Math.min(.15,elapsed/1000);
        last=now;
        due=Math.max(now,due+1000/hz);
        t+=dt;
        // Closed-form critically damped spring. Independent of refresh rate.
        const omega=12, decay=Math.exp(-omega*dt);
        const ax=vx+omega*(px-tx), ay=vy+omega*(py-ty);
        px=tx+((px-tx)+ax*dt)*decay;
        py=ty+((py-ty)+ay*dt)*decay;
        vx=(vx-omega*ax*dt)*decay;
        vy=(vy-omega*ay*dt)*decay;
        quality+=(target-quality)*(1-Math.exp(-dt*3));
        if(Math.abs(quality-target)<.001) quality=target;
        const before=performance.now();
        draw();
        const cost=performance.now()-before;
        load+=Math.max(cost,elapsed>1000/hz*1.63 ? elapsed*.76 : 0);
        if(++samples>=24){
          const mean=load/samples;
          const budget=hz===60?14:28;
          if(mean>budget){
            target=Math.max(.54,target-.23);
            idle=0;
          } else if (mean<10 && ++idle>=4){
            target=Math.min(1,target+.23);
            idle=0;
          } else if(mean>=10) idle=0;
          samples=load=0;
        }
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (reduce.matches) draw();
      else {
        last = due = performance.now();
        samples=load=0;
        frame = requestAnimationFrame(tick);
      }
    }
    function move(e: PointerEvent) {
      if (reduce.matches || !visible || e.pointerType==="touch") return;
      lastInput=t;
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
    }
    function center() { tx=ty=0; }
    const resize = new ResizeObserver(layout);
    replay.addEventListener("click", restart);
    input?.addEventListener("input", fire);
    input?.addEventListener("focus", fire);
    window.addEventListener("scroll", scroll, { passive:true });
    resize.observe(canvas);
    resize.observe(anchor);
    resize.observe(anchor.parentElement!);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    layout();
    document.addEventListener("pointerleave", center);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      replay.removeEventListener("click", restart);
      input?.removeEventListener("input", fire);
      input?.removeEventListener("focus", fire);
      window.removeEventListener("scroll", scroll);
      io.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerleave", center);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);
  return <>
    <canvas ref={ref} aria-hidden="true" />
    <button type="button" className="star-replay" title="Replay star formation" aria-label="Replay star formation">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.5 10a8.6 8.6 0 1 1 1.2 6M3.5 4.5V10H9" />
      </svg>
    </button>
  </>;
}
