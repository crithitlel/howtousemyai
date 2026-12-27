import { flare } from "./light";
type Point = [number, number];
type Brush = CanvasRenderingContext2D;

// Deliberately simplified coast paths in longitude and latitude.
const continents: Point[][] = [
  [
    [-168, 66],
    [-144, 70],
    [-123, 69],
    [-94, 74],
    [-76, 68],
    [-94, 55],
    [-78, 55],
    [-66, 61],
    [-55, 48],
    [-71, 43],
    [-81, 31],
    [-81, 25],
    [-90, 30],
    [-97, 23],
    [-90, 18],
    [-86, 21],
    [-78, 9],
    [-85, 10],
    [-105, 20],
    [-122, 40],
    [-124, 51],
    [-149, 60],
    [-164, 55],
    [-168, 66],
  ],
  [
    [-78, 9],
    [-68, 12],
    [-52, 4],
    [-48, -1],
    [-35, -7],
    [-41, -22],
    [-51, -29],
    [-66, -54],
    [-74, -49],
    [-72, -21],
    [-82, -5],
    [-78, 9],
  ],
  [
    [-51, 59],
    [-64, 76],
    [-38, 83],
    [-18, 78],
    [-32, 64],
    [-51, 59],
  ],
  [
    [-17, 15],
    [-5, 36],
    [12, 37],
    [32, 31],
    [43, 12],
    [51, 12],
    [41, -3],
    [34, -23],
    [19, -35],
    [13, -20],
    [9, 3],
    [-9, 5],
    [-17, 15],
  ],
  [
    [-9, 37],
    [-9, 44],
    [6, 49],
    [7, 57],
    [28, 71],
    [44, 64],
    [100, 78],
    [168, 65],
    [139, 43],
    [119, 39],
    [105, 20],
    [103, 5],
    [90, 23],
    [77, 8],
    [65, 25],
    [54, 26],
    [42, 13],
    [34, 32],
    [29, 42],
    [15, 41],
    [8, 45],
    [-9, 37],
  ],
  [
    [113, -22],
    [129, -13],
    [138, -18],
    [144, -11],
    [153, -27],
    [142, -39],
    [129, -32],
    [115, -35],
    [113, -22],
  ],
];
const { sin, cos, PI } = Math;
const cycle = 2 * PI;
const palette = ["#629fff", "#639dff", "#478dff", "#e37d5f", "#8594ff"];
const cities: Point[] = [
  [-74,41],[-87,42],[-118,34],[-122,38],[-99,19],[-46,-23],[-58,-34],
  [0,51],[2,49],[13,52],[12,42],[31,30],[3,6],[37,56],[29,41],[55,25],
  [73,19],[77,29],[103,1],[116,40],[121,31],[139,36],[151,-34],
];

// A small, fixed set of surface samples for each projection. Coastlines and
// point samples share longitude and latitude, including at the limb.
function onLand(lon: number, lat: number) {
  return continents.some(path => {
    let hit = false;
    for (let i = 1; i < path.length; i++) {
      const [a, b] = path[i-1], [u, v] = path[i];
      if ((b > lat) !== (v > lat) && lon < a+(u-a)*(lat-b)/(v-b)) hit = !hit;
    }
    return hit;
  });
}
const terrain: Point[] = [];
for (let i=0; i<7400; i++) {
  const lon = (i*137.507764)%360-180;
  const lat = Math.asin((i+.5)/3700-1);
  if (onLand(lon, lat*180/PI)) terrain.push([lon*PI/180,lat]);
}

export function planet(c: Brush, id: number, x: number, y: number,
  r: number, t: number, lightX: number, lightY: number) {
  if (r < 1) return;
  c.save();
  c.translate(x,y);
  const roll = [-.29,.28,-.11,.24,.33][id];
  c.rotate(roll);
  const hue = palette[id];
  const angle = Math.atan2(lightY-y,lightX-x)-roll;
  const lx = cos(angle), ly = sin(angle);
  const phase = t*[.092,.115,.143,.085,.11][id] + [0,1.05,-.53,0,0][id];
  const tilt = id===0 ? .278 : .14;
  const st=sin(tilt), ct=cos(tilt);
  const size = Math.max(.62,Math.min(1.25,r/36));
  const ice = id===3 ? "#ffdec7" : "#d2e5ff";
  function gradient() {
    return c.createLinearGradient(-lx*r,-ly*r,lx*r,ly*r);
  }
  function point(a: number,b: number) {
    const z=cos(a)*cos(b);
    return [r*sin(a)*cos(b),r*(z*st-sin(b)*ct),z*ct+sin(b)*st];
  }
  function stroke(n:number, sample:(i:number)=>number[], alpha:number) {
    c.globalAlpha=alpha;
    c.beginPath();
    let visible=false;
    for(let i=0;i<=n;i++) {
      const [u,v,z]=sample(i);
      if(z>=0) {
        if(visible)c.lineTo(u,v); else c.moveTo(u,v);
      }
      visible=z>=0;
    }
    c.stroke();
  }
  function rings(front:boolean) {
    c.save();
    const start=front ? 0 : PI;
    const depth=front?1:.66;
    const g=c.createLinearGradient(-2.3*r,0,2.3*r,0);
    g.addColorStop(0,"#a7cfff");
    g.addColorStop(.22,"#689aff");
    g.addColorStop(.39,"#eaf3ff");
    g.addColorStop(.68,"#5998fa");
    g.addColorStop(.8,"#2d5fae");
    g.addColorStop(1,"#92baff");
    c.fillStyle=c.strokeStyle=g;
    function arc(q:number,reverse=false) {
      c.ellipse(0,0,q*r,q*r*st,0,start+(reverse?PI:0),start+(reverse?0:PI),reverse);
    }
    for (const [a,b,opacity] of [[1.18,1.48,.14],[1.51,1.88,.54],[1.92,2.17,.31],[2.21,2.29,.16]]) {
      c.beginPath(); arc(a); arc(b,true); c.closePath();
      c.globalAlpha=opacity*depth;
      c.fill();
    }
    c.lineWidth=.7*size;
    for (const q of [1.24,1.4,1.54,1.6,1.68,1.81,1.87,1.97,2.06,2.17,2.3]) {
      c.beginPath();arc(q);c.globalAlpha=depth*(.54+.22*sin(28*q));c.stroke();
    }
    c.fillStyle="#e4edff";
    for(let i=0;i<490;i++) {
      const q=1.26+(i*.618034)%1*1.03;
      if(q>1.87&&q<1.96)continue;
      const a=(i*2.41+t*.37/(q**1.5))%cycle;
      if((a<PI)!==front)continue;
      c.globalAlpha=depth*(.37+.33*cos(i));
      c.fillRect(q*r*cos(a),q*r*st*sin(a),.94*size,.94*size);
    }
    c.restore();
  }
  // Soft atmosphere outside a fully opaque planet. The rim faces the sphere.
  const air=c.createRadialGradient(0,0,r*.88,0,0,r*1.29);
  air.addColorStop(0,hue+"69");
  air.addColorStop(.34,hue+"31");
  air.addColorStop(1,hue+"00");
  c.fillStyle=air;
  c.fillRect(-r*1.3,-r*1.3,r*2.6,r*2.6);
  if(id===0)rings(false);
  c.beginPath();c.arc(0,0,r,0,cycle);
  c.save();c.clip();
  const body=gradient();
  body.addColorStop(0,"#060e24");
  body.addColorStop(.42,id===3?"#2f1821":"#091d40");
  body.addColorStop(.76,id===3?"#843e33":"#184b99");
  body.addColorStop(1,hue);
  c.fillStyle=body;c.fillRect(-r,-r,2*r,2*r);
  const gas=id===0||id===2;
  const line=gradient();
  line.addColorStop(0,hue+"7d");line.addColorStop(.57,hue);line.addColorStop(1,ice);
  c.strokeStyle=line;
  c.lineWidth=.69*size;
  if(gas) {
    const steps=id===2?52:35;
    for(let j=1;j<steps;j++) {
      const lat=PI*(j/steps-.5);
      const stripe=sin(j*1.12)+.53*sin(j*2.2)+.42*sin(j*.72);
      c.strokeStyle=stripe<-.3?"#030f2f":line;
      c.lineWidth=size*(j%4===0?1.58:.64);
      stroke(51,i=>{
        const a=(i/51-.5)*cycle;
        const q=a-phase;
        const wind=id===2 ? .025*sin(q*4+lat*11)+.011*sin(q*9+j*.38)+.007*sin(q*18+lat*24) : .003*sin(4*q+j);
        const curl=id===2 ? (lat+.34)*.9*Math.exp(-((sin(q/2)*5.1)**2+((lat+.34)*5.3)**2)) : 0;
        return point(a,lat+wind+curl);
      },.19+.25*Math.abs(stripe));
    }
  }
  c.lineWidth=.66*size;
  c.strokeStyle=line;
  for(let j=-4;j<=4;j++)stroke(48,i=>point(i*cycle/48,j*PI/10),gas?.29:.66);
  for(let j=0;j<12;j++)stroke(30,i=>point(j*PI/6+phase,PI*(i/30-.5)),gas?.19:.49);
  if(id===1) {
    c.fillStyle=ice;
    for (const [lon,lat] of terrain) {
      const [u,v,z]=point(lon+phase,lat);
      if(z<.04)continue;
      c.globalAlpha=.26+.5*z;
      c.fillRect(u,v,size,size);
    }
    c.strokeStyle=ice;c.lineWidth=.94*size;
    for (const path of continents)
      stroke(path.length-1,i=>point(path[i][0]*PI/180+phase,path[i][1]*PI/180),.93);
  }
  if (id===2) {
    // Nested wind contours around the storm.
    for (let i=0;i<5;i++){
      c.strokeStyle=i%2?"#643948":"#ffb57a";
      c.lineWidth=.93*size;
      const scale=1-i*.18;
      stroke(36,k=>point(phase+.318*scale*cos(k*cycle/36),-.34+.118*scale*sin(k*cycle/36)),.93);
    }
  }
  const shade=gradient();
  shade.addColorStop(0,"#00051a68");shade.addColorStop(.43,"#0008224f");
  shade.addColorStop(.61,"#0116400c");shade.addColorStop(1,"#091d4b00");
  c.globalAlpha=1;c.fillStyle=shade;c.fillRect(-r,-r,r*2,r*2);
  if(id===1) {
    for(const [lon,lat] of cities) {
      const [u,v,z]=point(lon*PI/180+phase,lat*PI/180);
      if(z<.02)continue;
      c.globalAlpha=Math.min(1,z*5);
      flare(c,u,v,3.8*size,"#ffad5b");
    }
  }
  c.restore();
  const edge=gradient();
  edge.addColorStop(0,hue+"82");edge.addColorStop(.65,hue);
  edge.addColorStop(.9,ice);edge.addColorStop(1,"#ffffff");
  c.beginPath();c.arc(0,0,r,0,cycle);
  c.strokeStyle=edge;c.lineWidth=size;c.stroke();
  c.beginPath();c.arc(0,0,r,angle-.96,angle+.96);
  c.shadowColor=hue;c.shadowBlur=5*size;c.lineWidth=1.32*size;c.stroke();
  c.shadowBlur=0;
  if(id===0)rings(true);
  c.globalAlpha=.72;
  flare(c,lx*r,ly*r,5.6*size,hue);
  c.restore();
}
