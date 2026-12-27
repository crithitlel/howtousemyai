import charts from "../components/v3/charts.json";

type V = [number,number,number];
type XY = [number,number];
type Strand = {points:V[]; width:number; alpha:number; hot:boolean; seed:number};
const {cos,sin,PI,pow,min,max}=Math;
function seedRandom(seed:number) {
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
function halo(size:number,red=false) {
  const b=document.createElement("canvas");
  b.width=b.height=size;
  const g=b.getContext("2d")!, r=size/2, fill=g.createRadialGradient(r,r,0,r,r,r);
  const colors=red?["#fff8f2","#ff5368","#ff082ec2","#ff001528","#ff001500"]:["#ffffff","#cbe8ff","#547dffaf","#1045ff30","#0030ff00"];
  [0,.044,.15,.47,1].forEach((v,i)=>fill.addColorStop(v,colors[i]));
  g.fillStyle=fill;g.fillRect(0,0,size,size);return b;
}

// Branch order controls taper, curvature and how far the child can leave its parent.
function fibers(){
  const rand=seedRandom(714), strands:Strand[]=[];
  const noise=()=>rand()*2-1;
  const clip=(x:number,r:number)=>max(-r,min(r,x));
  function shoot(start:V,end:V,width:number,alpha:number,level:number,hot=false){
    const points:V[]=[], n=[7,11,17,26][level];
    const bend=noise()*(2+level*3), phase=rand()*PI*2;
    for(let i=0;i<=n;i++){
      const t=i/n,f=sin(PI*t),u=t*(.43+.57*t);
      const x=start[0]+(end[0]-start[0])*u+f*(bend+sin(t*8+phase)*level*1.6+noise()*.84);
      const y=start[1]+(end[1]-start[1])*t;
      const z=start[2]+(end[2]-start[2])*t+f*cos(phase+6*t)*3;
      points.push([clip(x,145),y,clip(z,47)]);
    }
    strands.push({points,width,alpha,hot,seed:rand()});
    const forks=[0,2,2,4][level];
    for(let j=0;j<forks;j++){
      const p=points[Math.floor(n*(.15+(j+rand())*.73/forks))];
      const dir=Math.sign(end[0]-start[0])*(j%2?-.37:1);
      const x=clip(p[0]+(dir+noise()*.76)*(14+12*level),144);
      const y=min(473,p[1]+(9+rand()*23)*level);
      if(y>p[1]+5)shoot(p,[x,y,clip(p[2]+noise()*18,46)],width*.72,alpha*(.69+rand()*.26),level-1);
    }
  }
  // Six continuous stems occasionally intersect, then diverge near the crown.
  for(let k=0;k<5;k++){
    const points:V[]=[];
    for(let j=0;j<=84;j++){
      const t=j/84,y=t*(405+rand()*1.2+k*8);
      const x=sin(y*.036)*5+cos(y*.032+2.4*k)*9+sin(y*.082+k)*3+(k-2)*18*pow(t,6);
      points.push([x+noise()*.8,y,12*sin(k+y*.036)]);
    }
    strands.push({points,width:1.05+k*.11,alpha:.69,seed:rand(),hot:false});
    for(let j=0;j<5;j++){
      const side=(k+j)%2?1:-1;
      const p=points[Math.floor(j*14+rand()*10)];
      const x=side*(62+rand()*81);
      shoot(p,[x,min(477,p[1]+44+rand()*104),noise()*43],.91+rand()*.42,.59+rand()*.34,3);
    }
  }
  for(let i=0;i<18;i++){
    const side=i%2?1:-1;
    shoot([side*rand()*99,0,noise()*43],[side*(88+rand()*56),17+rand()*88,noise()*42],.68+rand()*.5,.47+rand()*.36,2);
  }
  for(const [x,y,dx,dy] of [[-14,76,-104,151],[13,189,116,241],[-6,279,-94,337]]){
    shoot([x,y,-14],[dx,dy,-29],1.03,.69,0,true);
  }
  return strands;
}
export function mountArt(sky:HTMLCanvasElement,gem:HTMLCanvasElement,control:HTMLButtonElement) {
  const skyCtx=sky.getContext("2d"),ctx=gem.getContext("2d");
  if(!skyCtx||!ctx) return;
  const c=ctx, bg=skyCtx, blue=halo(96),red=halo(64,true);
  const net=fibers(),r=seedRandom(101);
  const sparks=Array.from({length:2700},()=>[r()*PI*2,18+pow(r(),1.6)*335,pow(r(),3),r()]);
  const clouds=Array.from({length:190},()=>[r()*2-1,r(),r()*2-1,r()]);
  const gleam=(x:number,y:number,radius:number,alpha:number,hot=false,ratio=1)=>{
    c.globalAlpha=min(1,alpha);
    c.drawImage(hot?red:blue,x-radius,y-radius*ratio,radius*2,radius*ratio*2);
  };
  function backdrop(w:number,h:number){
    const rand=seedRandom(1221);
    bg.clearRect(0,0,w,h);
    const star=(x:number,y:number,sz:number,a:number)=>{
      bg.globalAlpha=a;
      if(sz>1.53)bg.drawImage(blue,x-sz*4,y-sz*4,8*sz,8*sz);
      bg.fillStyle="#e2f1ff";bg.fillRect(x-sz/2,y-sz/2,sz,sz);
    };
    const mobile=w<740;
    for(let i=0;i<w*h/395;i++){
      const x=rand(),y=rand(),sz=rand();
      const dim=!mobile&&x<.51&&y>.23&&y<.74 ? .22 : 1;
      star(x*w,y*h,.48+pow(sz,21)*1.46,(rand()*.73+.16)*dim);
    }
    // Tilted dust lanes with a low-density gap down the middle.
    for(let i=0;i<w*h/93;i++){
      const u=rand(), s=(rand()+rand()+rand()-1.5);
      const x=(mobile?.24:.49)+u*(mobile?.72:.4)+s*.32;
      const y=1.1-u*1.24+s*.085;
      if(mobile&&y>.52)continue;
      if(!mobile&&x<.505&&y>.22&&y<.73)continue;
      star(x*w,y*h,rand()*1.02+.27,rand()*.52);
    }
    // Fine dust surrounding the silhouette, concentrated on the lit ground.
    const pivot=(gem.getBoundingClientRect().left-sky.getBoundingClientRect().left+gem.clientWidth*.493)/w;
    const height=gem.clientHeight;
    const offset=gem.getBoundingClientRect().top-sky.getBoundingClientRect().top;
    const scaleDust=min(gem.clientWidth/522,height/(mobile?597:582));
    for(let i=0;i<Math.min(14600,w*height/26);i++){
      const side=rand()>.5?1:-1, z=rand();
      const v=rand()+rand()+rand()-1.5;
      const px=side*(148-z*24+v*69+sin(z*8)*10);
      const x=w*pivot+px*scaleDust,y=offset+height*(.916-.99*z);
      star(x,y,(.24+pow(rand(),4)*1.27)*min(1.12,scaleDust+.29),rand()*(.8-z*.24));
    }
    for(let i=0;i<7500;i++){
      const r=i%2===0?rand()*386:136+(i%5)*46+rand()*12, a=rand()*PI*2;
      const px=r*cos(a),py=r*sin(a)*.092+(rand()-.5)*9+9;
      star(w*pivot+px*scaleDust,offset+height*.92+py*scaleDust,.42+rand()*1.16,rand()*(1-r/565));
    }
    for(const [id,x,y,k] of [["Cas",.078,.134,.087],["Gem",.946,.18,.088]] as const){

      for(const line of charts[id]){
        bg.beginPath();bg.globalAlpha=.56;bg.strokeStyle="#5689d5";bg.lineWidth=.72;
        const pts=line.map(([a,b])=>[x*w+a*w*k,offset+y*height+b*w*k]);
        pts.forEach(([x,y])=>bg.lineTo(x,y));bg.stroke();
        pts.forEach(([x,y])=>star(x,y,1.31+rand()*.76,.94));
      }
    }
    bg.globalAlpha=1;
  }
  let W=0,H=0,ratio=1,scale=1,frame=0,elapsed=0,last=0,visible=false;
  let paused=false, mouse=0,lean=0;
  const project=(x:number,y:number,z:number,angle:number):XY=>{
    const d=x*sin(angle)-z*cos(angle), k=1/(1+y*.00032-d/850);
    return [(x*cos(angle)+z*sin(angle))*k,(15-y)*k-15];
  };
  function polygon(pts:XY[],color:CanvasGradient|string){
    c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=color;c.fill();
  }
  function paint(t:number){
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,gem.width,gem.height);
    const angle=.566+sin(t*.143)*.051+lean*.063;
    const P=(p:V)=>project(...p,angle);
    c.setTransform(scale*ratio,0,0,scale*ratio,W*.493*ratio,H*.916*ratio);
    c.globalCompositeOperation="lighter";
    // Focused particles in orbital planes, viewed nearly edge-on.
    gleam(0,-130,372,.39);gleam(0,0,360,.54,false,.11);
    for(let j=0;j<4;j++){
      c.globalAlpha=.16+j*.021;c.strokeStyle="#418aff";c.lineWidth=.6;
      c.beginPath();c.ellipse(0,0,178+j*42,12+j*4,0,0,PI*2);c.stroke();
    }
    for(const [theta,dist,height,s] of sparks){
      const a=theta+t*(.04+s*.095),x=cos(a)*dist;
      const y=sin(a)*dist*.083-height*(s>.88?((t*18+dist)%125):16);
      c.globalAlpha=(.25+s*.7)*(1-dist/520);c.fillStyle=s>.65?"#d7eeff":"#428dff";
      c.fillRect(x,y,.57+s,.54+s*.5);
      if(s>.955)gleam(x,y,5+s*4,.45*(1-dist/410));
    }
    const lift=4+sin(t*.59)*1.6;
    c.translate(0,-lift);
    const outline=(h:number)=>[[-148,-50],[148,-50],[148,50],[-148,50]].map(([x,z])=>project(x,h,z,angle));
    const bars=Array.from({length:7},(_,i)=>{
      const low=i*72, top=low+(i===6?103:63);
      return {bottom:outline(low),top:outline(top),low};
    });
    // Tint the rear planes lightly. The sky canvas stays visible through both faces.
    c.globalCompositeOperation="source-over";c.globalAlpha=1;
    for(const {top,bottom} of bars){
      polygon([top[0],top[1],top[2],bottom[2],bottom[1],bottom[0]],"#3c82e410");
      polygon([top[0],top[3],top[2],bottom[2],bottom[3],bottom[0]],"#478cfa0c");
      c.strokeStyle="#9cccff3a";c.lineWidth=.78;c.stroke();
    }
    c.globalCompositeOperation="lighter";
    for(const [x,y,z,s] of clouds){
      const [u,v]=P([x*142,y*510,z*49]);gleam(u,v,6+s*42,(1-y)*.12);
    }
    gleam(0,-26,218,.55);gleam(6,-71,134,.44);
    for(let i=0;i<8;i++){
      const [x,y]=P([sin(i*.86)*8,i*46,0]);
      gleam(x,y,75,.23*(1-i/10));
    }
    for(const strand of net){
      const {points,alpha,width,hot,seed}=strand;
      const fade=(1-pow(points[0][1]/620,1.1))*(.93+.07*cos(4*seed+t));
      const power=alpha*fade*(points.length===85?1.13:1);
      const launch=points[0][1];
      c.beginPath();
      for(const p of points){const [x,y]=P(p);c.lineTo(x,y)}
      if(width>1.08||hot||points.length===85){
        c.lineWidth=width*4;c.strokeStyle=hot?"#ff0023":"#0064ff";c.globalAlpha=.12*power;c.stroke();
      }
      c.lineWidth=width;c.globalAlpha=min(1,power*(hot?2:1.25));
      c.strokeStyle=hot?"#ff1836":seed>.46||points.length===85?"#dbeaff":"#549fff";c.stroke();
      const [ex,ey]=P(points[points.length-1]);
      if(seed<.58||hot)gleam(ex,ey,seed*11+3,power*1.85,hot);
      if(seed>.957&&launch>12&&launch<425){
        const [nx,ny]=P(points[0]);
        gleam(nx,ny,21,.91);
        gleam(nx,ny,12,.87,false,.14);
        gleam(nx,ny,1.75,.76,false,6);
      }
      c.globalAlpha=min(1,power*3.4);
      c.fillStyle=hot?"#ff394b":"#dcedff";c.fillRect(ex-.68,ey-.68,1.36,1.36);
      if(seed>.86||hot){
        const n=points.length-1, fraction=((t*(.11+seed*.12)+seed*17)%1)*n;
        const j=Math.floor(fraction),u=fraction-j,A=P(points[j]),B=P(points[j+1]);
        const x=A[0]+u*(B[0]-A[0]),y=A[1]+u*(B[1]-A[1]);
        gleam(x,y,hot?15:11,min(1,power*2)*sin(fraction/n*PI),hot);
      }
    }
    // Each transparent layer refracts the sky along its rim and on its two faces.
    // The vanishing point is above the stack, so the top catches less light.
    c.globalCompositeOperation="source-over";
    function line(a:XY,b:XY,color:CanvasGradient|string,width:number){
      c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=width;c.strokeStyle=color;c.stroke();
    }
    function mix(a:XY,b:XY,t:number):XY{
      return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    }
    for(const {bottom,top,low} of bars){
      const power=1-low/480, near=bottom[1];
      c.globalAlpha=1;
      polygon(bottom,"rgba(88,147,232,"+(.06+.035*power)+")");
      for(let j=0;j<2;j++){
        const a=top[j], b=top[j+1], d=bottom[j], e=bottom[j+1];
        const face=[a,b,e,d];
        const skyLight=c.createLinearGradient(a[0],a[1],d[0],d[1]);
        skyLight.addColorStop(0,"rgba(146,192,255,"+(.085-.055*power)+")");
        skyLight.addColorStop(.52,"rgba(77,136,220,.013)");
        skyLight.addColorStop(1,"rgba(28,108,255,"+(.049+power*power*.093)+")");
        polygon(face,skyLight);
        // Project the bands of reflected light parallel to the beveled edge.
        const vx=d[0]-a[0],vy=d[1]-a[1],q=((b[0]-a[0])*vy-(b[1]-a[1])*vx)/(vx*vx+vy*vy);
        const fill=c.createLinearGradient(a[0],a[1],a[0]+q*vy,a[1]-q*vx);
        const stops: [number,string][] = j ?
          [[0,"#b9d8ff88"],[.028,"#f0faff33"],[.044,"#6faeff25"],[.18,"#3c76cd14"],[.68,"#a3c7ff13"],[.95,"#addfff30"],[1,"#deecff90"]]:
          [[0,"#eaf4ff98"],[.01,"#bad8ff3d"],[.049,"#83baff17"],[.058,"#588ede0e"],[.35,"#72adfc03"],[.84,"#3e87f205"],[.96,"#94cfff18"],[.973,"#568ac323"],[.992,"#b7ddff31"],[1,"#d5edff7a"]];
        for(const [v,col] of stops)fill.addColorStop(v,col);
        polygon(face,fill);
        // A narrow sliver of reflected starlight moves with the viewing angle.
        if(j===0){
          const band=.15+(angle-.56)*.66+low*.00047;
          polygon([mix(a,b,band),mix(a,b,band+.035),mix(d,e,band-.11),mix(d,e,band-.187)],"#c9e6ff0a");
        }
        // Two thin reflected planes create a polished lip around the dark gap.
        const innerL=mix(d,a,.06),innerR=mix(e,b,.06);
        polygon([d,e,innerR,innerL],low===0?"#84b9ff54":"#6893d432");
        line(innerL,innerR,"#91c3ff73",.62);
        const edge=c.createLinearGradient(a[0],a[1],b[0],b[1]);
        edge.addColorStop(0,"#e2efffc7");edge.addColorStop(.19,"#578cda68");
        edge.addColorStop(.76,"#88bdffb4");edge.addColorStop(1,"#f2fbff");
        line(a,b,edge,1.18);line(d,e,edge,1.17);
        line(a,d,j?"#bedfff73":"#dcefffbf",.88);
        if(j)line(b,e,"#d4edffb2",.82);
        if(low>0){
          const outerL=mix(d,a,-.096),outerR=mix(e,b,-.096);
          polygon([d,e,outerR,outerL],"#0209226e");
        }
        c.globalCompositeOperation="lighter";
        c.globalAlpha=power*.28;
        line(d,e,"#0c57ff",5.4);
        c.globalAlpha=power*.72;
        line(d,e,edge,1.06);
        c.globalAlpha=1;
        c.globalCompositeOperation="source-over";
      }
      c.globalCompositeOperation="lighter";
      if(low===432)gleam(...top[1],26,.72);
      if(low===0){
        gleam(...bottom[0],55,.84);
        gleam(...bottom[2],49,.85);
      }
      gleam(near[0],near[1],16+power*26,.23+.98*power);
      gleam(near[0],near[1],92,.87*power,false,.056);
      gleam(top[0][0],top[0][1],27,.22+.44*power);
      const glint=mix(bottom[0],near,.48+.44*sin(t*.37+low*.017));
      gleam(...glint,11,.18+.6*power);
      c.globalCompositeOperation="source-over";
    }
    c.globalCompositeOperation="lighter";
    gleam(0,-3,216,.35,false,.38);
    gleam(0,0,300,.81,false,.078);
    gleam(0,0,142,.67,false,.17);
    c.globalAlpha=1;c.globalCompositeOperation="source-over";
  }
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  function tick(now:number){
    frame=requestAnimationFrame(tick);
    if(now-last<1000/(W<500?24:30)-1)return;
    const dt=min(75,now-last);elapsed+=dt;last=now;
    lean+=(mouse-lean)*.06;
    paint(elapsed/1000);
  }
  function update(){
    cancelAnimationFrame(frame);last=0;
    if(visible&&!document.hidden&&!paused&&!motion.matches)frame=requestAnimationFrame(tick);
  }
  function resize(){
    W=gem.clientWidth;H=gem.clientHeight;
    if(!W||!H)return;
    ratio=min(2,window.devicePixelRatio||1);
    scale=min(W/522,H/(sky.clientWidth<740?597:582));
    gem.width=W*ratio;gem.height=H*ratio;
    const w=sky.clientWidth,h=sky.clientHeight;
    sky.width=w*ratio;sky.height=h*ratio;bg.setTransform(ratio,0,0,ratio,0,0);
    backdrop(w,h);paint(elapsed/1000);
  }
  const hover=(evt:PointerEvent)=>{mouse=evt.offsetX/W*2-1};
  const leave=()=>{mouse=0};
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()});
  const ro=new ResizeObserver(resize);
  io.observe(gem);ro.observe(gem);ro.observe(sky);
  gem.addEventListener("pointermove",hover);gem.addEventListener("pointerleave",leave);
  document.addEventListener("visibilitychange",update);motion.addEventListener("change",update);
  const toggle=()=>{
    paused=!paused;
    control.setAttribute("aria-label",paused?"Resume animation":"Pause animation");
    control.dataset.paused=String(paused);
    update();
  };
  control.addEventListener("click",toggle);
  resize();
  return ()=>{control.removeEventListener("click",toggle);cancelAnimationFrame(frame);io.disconnect();ro.disconnect();
    gem.removeEventListener("pointermove",hover);gem.removeEventListener("pointerleave",leave);
    document.removeEventListener("visibilitychange",update);motion.removeEventListener("change",update)};
}
