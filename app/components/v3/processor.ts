import {seeded, line, haze, ramp, sin, PI, type Pen, type XY, type Lamp} from "./optics";

type Path={wire?:{line:Path2D;main:boolean;start:number};points:XY[];speed:number;offset:number;power:number;red:boolean|"green"};
type Blade={x:number;y:number;w:number;h:number;side:number};
export function processor(c:Pen,w:number,h:number,d:number,lab:boolean,cx:number,cy:number,r:number,lamp:Lamp){
  const small=w<740, random=seeded(8913), k=Math.min(1.65,Math.max(.55,Math.min(w/1450,h/760)));
  const horizon=h*(lab?.655:small?.445:.54);
  const axis=lab&&!small?w*.666:w*.5;
  const paths:Path[]=[];
  function signal(points:XY[],power=1,red:boolean|"green"=false,wire?:Path["wire"]){
    paths.push({points,power,red,wire,speed:.09+.19*random(),offset:random()});
  }
  c.setTransform(d,0,0,d,0,0);
  c.fillStyle="#010716";c.fillRect(0,0,w,h);
  haze(c,axis,h*.37,w*.61,h*.95,"#03183b",.44);
  haze(c,axis,h*.02,w*.33,h*.9,"#0c3b85",lab?.53:.13);
  // Vertical bands of light refracted by distant panes.
  for(let i=0;i<92;i++){
    const x=w*random(),bw=w*(.002+random()**3*.057);
    const light=c.createLinearGradient(x,0,x+bw,0);
    ramp(light,["#0a4eee00","#167eff","#0a47dd00"]);
    c.globalAlpha=random()*(lab?.045:.006);c.fillStyle=light;c.fillRect(x,0,bw,horizon);
  }
  c.globalAlpha=1;
  for(const side of [-1,1])for(let i=0;i<15;i++){
    const q=(i+1)/15, x=axis+side*w*(.1+.59*q*q), b=w*(.016+q*.055),y=horizon+h*q*.1;
    c.globalAlpha=(lab?.38:.04)*q;
    line(c,[[x,y],[x,h*.42-h*q],[x+side*b,h*.36-h*q],[x+side*b,y]],ramp(c.createLinearGradient(x,0,x+side*b,0),["#1f71ff","#01091b","#0a2854","#337dff"]),1,true);
    line(c,[[x,y],[x,h*.42-h*q]],"#75acff",1);
  }
  c.globalAlpha=1;
  c.fillStyle=ramp(c.createLinearGradient(0,horizon,0,h),["#03102b","#02102a","#020a1e","#041533","#020819"]);
  c.fillRect(0,horizon,w,h-horizon);
  haze(c,axis,horizon,w*.45,h*.092,"#0a51c1",lab?.16:.07);
  for(let i=0;i<88;i++){
    const y=horizon+random()**2*(h-horizon);
    line(c,[[0,y],[w,y]],"#4b8aff0c",.25+random());
  }
  for(let i=-23;i<24;i++)line(c,[[axis,horizon],[axis+i*w*.065,h]],"#398dff14",.65);
  const plates:Blade[]=[];
  if(lab){
    const pitch=w*(small?.139:.075), base=h*(small?.79:.76);
    for(let j=-3;j<=3;j++){
      const level=Math.abs(j);
      plates.push({x:axis+pitch*j,y:base,w:pitch*(level===0?.7:.62),h:h*([.73,.58,.46,.35][level]),side:j>0?-1:1});
    }
  }else{
    // Keep the inner glass edge clear of the measured orb, including its halo.
    const narrow=small||r>.18*w;
    const depth=small?3:narrow?5:9;
    const clearance=r/.98+w*(small?.06:.066);
    for(const side of [-1,1])for(let i=depth;i>=0;i--){
      const z=1/(1+i*.181), dist=(small?.285:.381)*w*z;
      const height=z*h*(small?.365:.67);
      const width=w*(small?.052:.074)*z*z;
      const nominal=w*(small?.19:.111)+dist*.89;
      const inner=Math.max(clearance,w*(small?.367:.258));
      const edge=inner+(w*(small?.455:.46)-inner)*(1-i/depth)*z;
      const distance=narrow?edge+width/2:nominal;
      plates.push({x:axis+side*distance,y:horizon+h*(small?.056:.15)*z,w:width,h:height,side:-side});
    }
  }
  // Use the same drawing in the reflector, compressed and scattered on the floor.
  const backing=document.createElement("canvas");
  backing.width=c.canvas.width;backing.height=c.canvas.height;
  const g=backing.getContext("2d")!;
  g.setTransform(d,0,0,d,0,0);g.lineJoin="round";
  function blade(b:Blade,mirror=false){
    const {x,y,w:a,h:t,side}=b;
    const height=Math.min(t,y-4),bevel=Math.min(height*.18,a*.82);
    const at=(u:number,v:number):XY=>[x+side*(u-.5)*a,y+(mirror?1:-1)*v*(height-bevel*(1-u))];
    const gradient=(...colors:string[])=>ramp(g.createLinearGradient(at(0,0)[0],0,at(1,0)[0],0),colors);
    const edge=Math.max(.62,Math.min(1.55,a/48))*k;
    const outer=[at(0,0),at(0,1),at(.86,1),at(.86,0),at(0,0)];
    line(g,outer,gradient("#3186ebcf","#04183ded","#010819ea","#02091ce7","#021131de","#2371ff91"),1,true);
    line(g,[at(.86,0),at(.86,1),[at(1,1)[0],at(.86,1)[1]+a*.09],at(1,0)],gradient("#04257a","#010825","#1043ae","#2165e6bd","#011442"),1,true);
    g.save();g.beginPath();outer.forEach(p=>g.lineTo(...p));g.clip();
    const vert=g.createLinearGradient(x,y,x,y+(mirror?1:-1)*height);
    line(g,outer,ramp(vert,["#308bffbb","#0754ec19","#01082280","#010b2885","#0c4ed44a"]),1,true);
    for(let n=0;n<14;n++){
      const u=random()*.84;
      line(g,[at(u,0),at(u+.01+random()*.11,0),at(u+.035,1),at(u,1)],n%3?"#73c2ff09":"#00081a32",1,true);
    }
    line(g,[at(0,.65),at(.86,.83),at(.86,.98),at(0,1)],"#73c1ff14",1,true);
    // Cool edge caustics and bands of reflected light at the polished bevels.
    if(a>12){
      const facet=g.createLinearGradient(x,y,x,y+(mirror?1:-1)*height);
      ramp(facet,["#bcf0ffaa","#0b62f711","#2682fa37","#06183b44","#5baaff70","#081b4111","#91ddffaf"]);
      for(const [u,width] of [[.044,.045],[.741,.087]]){
        line(g,[at(u,0),at(u,1),at(u+width,1),at(u+width,0)],facet,1,true);
      }
      for(const v of [.09,.46,.79]){
        line(g,[at(.77,v),at(.859,v+.012),at(.859,v+.035),at(.77,v+.031)],"#7acaff43",1,true);
      }
    }
    for(let n=0;n<8;n++){
      const u=.05+.78*random(),p=.21+.73*random();
      const v=u+(u>.45?-1:1)*(.1+.19*random());
      const points=[at(u,0),at(u,p-.12),at(v,p-.12+Math.abs(v-u)*a/height),at(v,p)];
      line(g,points,n%3?"#50a3ff97":"#afdfffce",Math.max(.34,edge*.65));
      const [nx,ny]=at(v,p),diameter=edge*(2.1+random()*6);
      if(n%3===0&&a>28){
        g.beginPath();g.arc(nx,ny,edge*1.31,0,PI*2);
        g.fillStyle="#001439";g.fill();g.strokeStyle="#75c4ff";g.lineWidth=edge*.55;g.stroke();
      }else lamp(g,nx,ny,diameter*.86);
      if(!mirror&&a>25&&n%4===0)signal(points,.55);
    }
    for(const u of [.04,.16,.79])line(g,[at(u,.01),at(u,.97)],"#70c2ff7a",edge*.58);
    line(g,[at(0,.975),at(.86,.975)],"#99e6ffab",edge*.7);
    g.restore();
    const top=at(.86,1);
    line(g,[at(0,1),top,[at(1,1)[0],top[1]+a*.09],at(1,0),at(0,0),at(0,1)],"#77c6ff",edge);
    line(g,[top,at(.86,0)],"#c7efff",edge*1.23);
    line(g,[at(0,1),top],"#e3f8ff",edge*1.24);
    for(const u of [0,.86,1]){
      const p=at(u,0);
      haze(g,p[0],y,a*.104,height*.28,"#0976ff",.49);
      line(g,[p,at(u,.093)],"#ccf5ff",edge*1.25);
      lamp(g,...p,Math.min(23,edge*14));
    }
    lamp(g,...top,edge*8);
    haze(g,x,y,a*1.05,Math.max(1,a*.077),"#196bff",.64);
    line(g,[at(0,0),at(1,0)],"#dbf8ff",1.35*edge);
  }
  for(const b of plates)blade(b,true);
  // Horizontal micro-roughness breaks up the reflected edges.
  for(let i=Math.floor(horizon*d);i<backing.height;i+=3){
    const progress=(i/d-horizon)/(h-horizon);
    c.globalAlpha=(.37-.275*progress)*(.62+.38*random());
    c.drawImage(backing,0,i,backing.width,3,(random()-.5)*progress*5,i/d,w,3/d);
  }
  c.globalAlpha=1;g.clearRect(0,0,w,h);
  for(const b of plates){
    if(b.w<14||(!lab&&b.w<w*.036))continue;
    const bend=lab?(b.x-axis)*.72+(b.x===axis?-.07*w:0):Math.sign(b.x-axis)*w*.065;
    haze(c,b.x,b.y+b.h*.06,b.w*.77,h*.36,"#005fff",.25);
    for(const u of [-.42,.39]){
      haze(c,b.x+b.w*u,b.y+b.h*.09,b.w*.132,h*.45,"#297bff",.39);
    }
    if(!lab&&!small){
      if(b.w<w*.067)continue;
      const side=Math.sign(b.x-axis),reach=h-b.y;
      for(let i=-2;i<=2;i++){
        const x=b.x-side*i*b.w*.129;
        const pts:XY[]=[[x,b.y],[x+side*8*k,b.y+reach*.12],
          [x-side*w*.067,b.y+reach*(.25-.011*i)],[x-side*w*.046,b.y+reach*(.43-.011*i)],
          [x-side*w*.087,b.y+reach*(.57-.011*i)],[x+side*w*.044,h+2]];
        line(c,pts,"#0c51ff3d",3.1*k);
        line(c,pts,i%2?"#207af99a":"#49adffdf",k*(i===0?1.9:1.04));
        if(i%2)signal(pts.reverse(),.72);
      }
      continue;
    }
    for(let i=-2;i<=2;i++){
      const x=b.x+i*b.w*.105, side=Math.sign(bend)||1;
      const t=b.y+(h-b.y)*(.12+Math.abs(i)*.028);
      const mid=x+bend*.30+side*i*k*2;
      const pts:XY[]=[[x,b.y],[x+bend*.055,t],[mid,t+h*.057],[mid+bend*.035,t+h*.078],[x+bend*1.38+i*b.w*.145,h+2]];
      line(c,pts,"#0757ee55",k*4);
      line(c,pts,i%2?"#218bfbca":"#68c5ff",k*(i===0?2:1.15));
      if(i%2)signal(pts.reverse(),.65);
    }
  }
  if(!lab){
    const fade=c.createLinearGradient(0,0,w,0);
    ramp(fade,["#0107140a","#01091d59","#01091d7c","#01091d59","#0107140a"]);
    c.fillStyle=fade;c.fillRect(0,horizon,w,h-horizon);
  }
  for(const b of plates)blade(b);
  c.drawImage(backing,0,0,w,h);
  function cable(a:XY,b:XY,sag:number,weight:number,red:boolean|"green"=false){
    const bend=(b[0]-a[0]), bendY=b[1]-a[1];
    const path:XY[]=[];
    for(let i=0;i<=56;i++){
      const f=i/56;
      path.push([a[0]+bend*f,a[1]+bendY*f*f*(3-2*f)+sag*sin(f*PI)*(1-.45*sin(2*f*PI))]);
    }
    line(c,path,"#064fff42",weight*5);
    line(c,path,red==="green"?"#499affcc":red?"#ff375255":weight>1?"#acdeff":"#499affcc",weight);
    signal(path,weight,red);
  }
  if(lab){
    for(let i=0;i<6;i++){
      const a=plates[i], b=plates[i+1];
      for(let j=0;j<6;j++){
        const u=.26+random()*.53,v=.19+random()*.61;
        const p:XY=[a.x+(random()-.5)*a.w*.7,a.y-a.h*u];
        const q:XY=[b.x+(random()-.5)*b.w*.7,b.y-b.h*v];
        const red=(i===0||i===3||i===5||i===2||i===4)&&j===1;
        cable(p,q,(random()-.78)*h*.128,k*(.5+random()*.84),i===3&&j===3?"green":false);
        for(const [x,y] of [p,q]){
          line(c,[[x,y],[x,a.y]],"#5fafff66",k*.7);
          lamp(c,x,y,k*(red?22+random()*2:5+random()*13),red&&x===p[0]?(i===3?"green":true):false);
        }
      }
    }
    for(const j of [1,2,3,4]){
      const a=plates[j],b=plates[j+2];
      cable([a.x,a.y-a.h*.57],[b.x,b.y-b.h*.49],-h*.14,k*.66);
    }
  }else{
    // Bundle incoming signals into three sweeping fans, each with a
    // single bright conductor. A slight phase shift keeps the two sides distinct.
    const ports=[.366,.499,.693];
    for(const side of [-1,1]){
      const group=plates.filter(b=>side*(b.x-axis)>0).reverse();
      const count=small?2:4;
      for(let fan=0;fan<3;fan++){
        for(let j=0;j<count;j++){
          const offset=(j-(count-1)*.5)/count;
          const b=group[(fan+j)%4];
          const sx=b.x+side*b.w*(.1+offset*.39);
          const sy=b.y-b.h*(.66-.148*fan+.113*offset);
          const v=ports[fan]*2-1+offset*.25;
          const ex=cx+side*r*.935*Math.sqrt(1-v*v),ey=cy+r*v;
          const points:XY[]=[];
          for(let i=0;i<=56;i++){
            const u=i/56,f=u*u*(3-2*u);
            const wobble=sin(PI*u)*sin(PI*2*u+.45*fan+offset*.87+side*.19);
            const y=sy+f*(ey-sy)+r*((small?.105:.194)+offset*.1)*wobble;
            points.push([sx+(ex-sx)*u,y]);
          }
          // Let the leads light up as the particle wave closes over them.
          // Cache their geometry so no loose ends hang in empty space.
          const main=j===1, weight=k*(main?1.05:.61);
          const wire=new Path2D();
          wire.moveTo(sx,sy);
          for(const p of points)wire.lineTo(...p);
          signal(points,weight,false,{line:wire,main,start:3.3+fan*.19+j*.07});
          lamp(c,sx,sy,k*(main?12:6),fan===1&&j===0);
        }
      }
    }
  }
  // Two optical diffusion radii give highlights a bright core and a soft falloff.
  g.clearRect(0,0,w,h);g.drawImage(c.canvas,0,0,w,h);
  c.save();c.globalCompositeOperation="lighter";
  for(const blur of [4,17]){
    c.filter="blur("+Math.round(d*blur*k)+"px)";c.globalAlpha=blur===4?.27:.16;
    c.drawImage(backing,0,0,w,h);
  }
  c.restore();backing.width=backing.height=1;
  if(lab&&!small){
    c.fillStyle=ramp(c.createLinearGradient(0,0,w*.43,0),["#01071986","#020818bf","#010819c7","#010919a6","#01071900"]);
    c.fillRect(0,0,w*.43,h);
  }
  if(!lab){
    if(small){
      const scrim=c.createLinearGradient(0,h*.436,0,h*.815);
      c.fillStyle=ramp(scrim,["#01081900","#01081aab","#01091e83","#010819ae","#01081900"]);
      c.fillRect(0,h*.436,w,h*.379);
    }
    // Feather both sides of the text area, including the aisle's vanishing point.
    haze(c,cx,horizon,w*.37,h*.33,"#010818",.86);
    haze(c,cx,h*.775,w*.39,h*.28,"#010819",.88);
    haze(c,cx,h*.995,w*.41,h*.118,"#074498",.43);
    for(let i=-3;i<=3;i++){
      const xx=cx+w*i*.112;
      haze(c,xx,h*1.016,w*.039,h*.122,"#0761ff",.58);
      haze(c,xx,h*1.012,w*.013,h*.134,"#3793ff",.53);
    }
    for(let j=0;j<106;j++){
      const y=h*(.917+random()*.083);
      line(c,[[0,y],[w,y]],"#00102b3b",.35+random()*1.35);
    }
  }
  return (pen:Pen,t:number,boost:number)=>{
    pen.save();pen.globalCompositeOperation="lighter";
    for(const {points,speed,offset,power,red,wire} of paths){
      if(wire&&t<=wire.start)continue;
      const gain=wire?Math.min(1,(t-wire.start)/1.35):1;
      if(wire){
        pen.globalAlpha=gain*.13;
        pen.lineWidth=power*5;pen.strokeStyle="#0550d3";pen.stroke(wire.line);
        pen.globalAlpha=gain*(wire.main?.9:.74);
        pen.lineWidth=power;pen.strokeStyle=wire.main?"#84bfff":"#3a88e9";
        pen.stroke(wire.line);
        lamp(pen,...points[points.length-1],k*(wire.main?7:4));
      }
      const u=(t*speed+offset)%1;
      const j=u*(points.length-1),index=Math.floor(j),f=j-index;
      const [x,y]=points[index],[x2,y2]=points[index+1];
      pen.globalAlpha=gain*sin(PI*u)*(.7+boost*.3);
      lamp(pen,x+(x2-x)*f,y+(y2-y)*f,k*4+power*(5+boost*6),red);
    }
    pen.restore();
  };
}
