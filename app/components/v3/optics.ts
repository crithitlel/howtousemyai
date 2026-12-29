// Optical primitives shared by the processor hall and neural graph.
export type Pen = CanvasRenderingContext2D;
export type XY = [number, number];
export const {cos,sin,PI,hypot} = Math;
export function seeded(seed:number) {
  return () => (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
}
export function ramp(g:CanvasGradient, colors:string[]){
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g;
}
export function line(c:Pen,p:XY[],color:string|CanvasGradient,width=1,fill=false){
  c.beginPath();
  for(const [x,y] of p)c.lineTo(x,y);
  if(fill){ c.fillStyle=color; c.fill() }
  else { c.lineWidth=width; c.strokeStyle=color; c.stroke() }
}
export function haze(c:Pen,x:number,y:number,w:number,h:number,rgb:string,alpha=1){
  c.save();
  c.translate(x,y);c.scale(w,h);c.globalAlpha*=alpha;
  c.fillStyle=ramp(c.createRadialGradient(0,0,0,0,0,1),[rgb,rgb+"68",rgb+"00"]);
  c.fillRect(-1,-1,2,2);c.restore();
}
type Tone=boolean|"green";
function sprite(red:Tone) {
  const el=document.createElement("canvas");
  el.width=el.height=128;
  const c=el.getContext("2d")!;
  const g=c.createRadialGradient(64,64,0,64,64,64);
  const colors=red==="green"?["#f4fff5","#aeffc4","#43fa79","#0de851ab","#09c44048","#09c44000"]:
    red?["#fff9fb","#ffedf1","#ff2042","#ff0021ab","#ff002348","#ff002000"]:
    ["#ffffff","#faffff","#9fdcff","#258affbb","#0656ff53","#0645ff00"];
  [0,.105,.17,.25,.47,1].forEach((stop,i)=>g.addColorStop(stop,colors[i]));
  c.fillStyle=g;c.fillRect(0,0,128,128);
  return el;
}
export function lamps(){
  const blue=sprite(false), ruby=sprite(true), emerald=sprite("green");
  return (c:Pen,x:number,y:number,r:number,red:Tone=false)=>{
    c.drawImage(red==="green"?emerald:red?ruby:blue,x-r,y-r,2*r,2*r);
  };
}
export type Lamp = ReturnType<typeof lamps>;
