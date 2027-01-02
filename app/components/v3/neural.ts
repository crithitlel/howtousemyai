type Brush = CanvasRenderingContext2D;
const {sin,cos,PI} = Math;
const turn = 2 * PI;
const mix = (a:number,b:number,t:number)=>a+(b-a)*t;
function ease(a:number,b:number,v:number){
  const t=Math.max(0,Math.min(1,(v-a)/(b-a)));
  return t*t*(3-2*t);
}

function light(star:boolean){
  const el=document.createElement("canvas");
  el.width=el.height=96;
  const g=el.getContext("2d")!;
  const grad=g.createRadialGradient(48,48,0,48,48,48);
  if(star){
    grad.addColorStop(0,"#ffffff");
    grad.addColorStop(.095,"#eaf3ff");
    grad.addColorStop(.165,"#83b9ffcf");
    grad.addColorStop(.35,"#387eff5f");
    grad.addColorStop(.62,"#145cff24");
  }else{
    grad.addColorStop(0,"#347aff");
    grad.addColorStop(.4,"#1759ed8a");
    grad.addColorStop(.75,"#124dce27");
  }
  grad.addColorStop(1,"#0d49ff00");
  g.fillStyle=grad;
  g.fillRect(0,0,96,96);
  return el;
}

export function createNetwork(){
  const halo=light(false),point=light(true);
  let seed=418631;
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }
  // Keep each sample for its entire flight. The horizon and the orb
  // are two curvatures of the same sheet of points.
  const samples=Array.from({length:18200},(_,i)=>{
    const u=random(), a=turn*random(), n=random()+random()+random()-1.5;
    const q=random(), sector=i%7;
    const filament=q<.55;
    const angle=filament ? sector*turn/7+n*(q<.31?.034:.19):a;
    const depth=q>.92?1+.4*random()**2:q>.74?.68+random()*.32:1+n*.027;
    return {
      latitude:Math.acos(1-2*u), latitudeSin:2*Math.sqrt(u*(1-u)), angle:angle+1.45* Math.acos(1-2*u), n, depth,
      phase:random()*turn, speed:.83+random()*.34,
      light:random()**4, dust:q>.92, filament,
      x:0,y:0,z:0,value:0,
    };
  });
  // Trace each of the seven particle streams with a fine central filament
  // and a pair of smaller tributaries. All share the particle projection.
  const steps=64;
  const fibers=Array.from({length:7*3},(_,id)=>{
    const sector=Math.floor(id/3), branch=id%3;
    return Array.from({length:steps+1},(_,i)=>{
      const f=i/steps;
      const latitude=PI*(.026+.948*f);
      const split=branch===0 ? 0 : (branch===1 ? 1 : -1)*sin(f*PI*2)**2;
      return {
        latitude,latitudeSin:sin(latitude),
        angle:sector*turn/7+1.45*latitude+split*(.053+.06*sin(f*11+sector)),
        phase:sector*1.3+f*7,depth:1+split*.022,n:0,speed:1,dust:false,
        x:0,y:0,z:0,
      };
    });
  }).flat();
  // Additive light buffer. The blue channel is the maximal component.
  // The canvas is local to the wave, capped independently of screen DPI.
  const layer=document.createElement("canvas");
  const raster=layer.getContext("2d")!;
  let buffer: ImageData;
  const touched=new Uint32Array(samples.length*4);
  const red=[55,135,222], green=[125,183,237];
  // Cache the scattered light just inside the limb of the sphere.
  const rim=document.createElement("canvas");
  rim.width=rim.height=768;
  const ctx=rim.getContext("2d")!;
  const edgeLight=ctx.createRadialGradient(384,384,0,384,384,384);
  edgeLight.addColorStop(0,"#0931c000");
  edgeLight.addColorStop(.62,"#185eff0c");
  edgeLight.addColorStop(.775,"#216aff40");
  edgeLight.addColorStop(.80,"#73acff68");
  edgeLight.addColorStop(.825,"#236aff28");
  edgeLight.addColorStop(1,"#184eff00");
  ctx.fillStyle=edgeLight;
  ctx.fillRect(0,0,768,768);
  function accent(colors:string[]){
    const sprite=document.createElement("canvas");
    sprite.width=sprite.height=64;
    const ink=sprite.getContext("2d")!;
    const glow=ink.createRadialGradient(32,32,0,32,32,32);
    [0,.095,.16,.32,1].forEach((stop,i)=>glow.addColorStop(stop,colors[i]));
    ink.fillStyle=glow;
    ink.fillRect(0,0,64,64);
    return sprite;
  }
  const ruby=accent(["#fff2f3","#ff91a1","#ff163c","#fb052c9a","#dd002100"]);
  const emerald=accent(["#f4fff5","#adffc2","#43fa79","#0de85185","#09c44000"]);
  // Separate clocks, with a quiet interval between trips. Keep the same
  // route throughout a trip, even after a pause or a viewport change.
  const tracks=Array.from({length:7},(_,k)=>({
    period:5.8+random()*4.9, offset:(k*.369+random()*.14)%1,
    seed:random(), reverse:k%2===1
  }));
  // Persistent surface connections share the particle sheet's orientation.
  // Compute the neighbors once rather than searching during each frame.
  const surface=Array.from({length:152},(_,i)=>{
    const lat=Math.acos(1-2*(i+.5)/152),lon=i*2.39996323+.09*sin(i*4.71);
    return {u:sin(lat)*sin(lon),v:cos(lat),w:sin(lat)*cos(lon),x:0,y:0,z:0};
  });
  const links=surface.flatMap((a,i)=>surface.slice(i+1)
    .filter(b=>(a.u-b.u)**2+(a.v-b.v)**2+(a.w-b.w)**2<.168)
    .map(b=>({a,b})));
  let pulse=-20;
  function render(c:Brush,cx:number,cy:number,r:number,t:number,px:number,py:number,quality=1){
    if(r<1) return;
    const full=Math.min(samples.length,Math.round(4200+r*82));
    const count=Math.round(full*quality);
    const gain=Math.sqrt(full/count);
    const taper=quality<.999 ? Math.max(0,1-quality)*.085 : 0;
    const w=c.canvas.width/c.getTransform().a;
    const scale=Math.min(1.28,Math.max(.68,r/155));
    const express=ease(0,1.65,t), roll=ease(1.23,5.15,t);
    const join=ease(2.1,5.55,t);
    const flare=Math.exp(-(((t-1.57)/.67)**2));
    const age=t-pulse;
    const signal=age>=0&&age<1.6?sin(PI*age/1.6)**2:0;
    const breath=1+.013*sin(t*1.37)+.028*signal;
    const spread=Math.min(3.45,w*.438/r);
    const width=mix(spread*.64,spread,express);
    const span=mix(.69,.98,express)+roll*(PI-.98);
    const radial=mix(width/sin(.98),.957*breath,1-(1-roll)**1.66);
    // Keep the southern edge above the search panel even on ultrawide screens.
    const height=mix((.54+.36*express)*Math.min(1,spread/2.5),1.914*breath,roll);
    const vertical=height/(1-cos(span));
    const tilt=ease(2.8,5.25,t);
    const top=mix(.22,-.52,express)-.44*roll-.957*(breath-1)*roll;
    const pitch=tilt*(.32+py*.43+.065*sin(.38*t));
    const bank=tilt*(-.41+px*.32+.085*sin(.26*t));
    const cp=cos(pitch),sp=sin(pitch),cb=cos(bank),sb=sin(bank);
    const twist=.21*t+1.1*express+1.35*roll+px*.47;
    c.save();
    c.translate(cx,cy);
    c.globalCompositeOperation="lighter";
    function glow(x:number,y:number,size:number,alpha:number,img=halo){
      c.globalAlpha=Math.min(1,Math.max(0,alpha));
      c.drawImage(img,x-size,y-size,size*2,size*2);
    }
    function glint(x:number,y:number,s:number,alpha:number){
      glow(x,y,s*2.3,.32*alpha);
      glow(x,y,s,alpha,point);
      c.globalAlpha=Math.min(1,alpha*.84);
      c.fillStyle="#bbd8ff";
      c.beginPath();
      c.moveTo(x-s*1.38,y);
      c.lineTo(x-.6,y-.6); c.lineTo(x,y-s*.88); c.lineTo(x+.6,y-.6);
      c.lineTo(x+s*1.38,y); c.lineTo(x+.6,y+.6);
      c.lineTo(x,y+s*.88); c.lineTo(x-.6,y+.6); c.fill();
    }
    glow(0,top*r*.65,1.64*r,.13+.21*flare+.09*signal);
    glow(0,0,1.22*r,.135*join);
    const settled=ease(4.45,5.6,t);
    if(settled) glow(0,0,1.20*r*breath,settled*(.26+.26*signal),rim);
    // Broad blue light behind the side facing the observer.
    glow(.24*r,-.32*r,.94*r,.14*join);
    glow(-.40*r,.37*r,.86*r,.085*join);
    c.save();
    c.translate(0,top*r); c.scale(1,.14);
    glow(0,0,width*r,.35*(1-join));
    c.restore();
    let extentX=0,extentY=0;
    const opening=(.54+.47*express)*(1-join);
    const waveFront=age*2.85-.55;
    const fiberFade=ease(2.45,5.25,t);
    for(let i=fiberFade ? -fibers.length : 0;i<count;i++){
      const p=i<0 ? fibers[-i-1] : samples[i];
      const lat=p.latitude;
      // Slow shear and traveling ripples split the surface into strands.
      const phi=p.angle+twist+join*( .18*lat+.49*sin(2.32*lat+p.angle*.75-.44*t)
        +.078*sin(7*lat+.57*t)+.21*sin(t*.59+p.angle))+(.035+.075*(1-join))*sin(.91*t+p.phase);
      const swell=sin(3*phi+lat*5-t*1.35);
      // Let adjacent meridians close a fraction of a beat apart.
      const bend=join<1 ? .115*join*(1-join)*4*sin(2*phi-.67*t)*p.latitudeSin : 0;
      const theta=lat*span/PI + join*.055*sin(4*phi+.56*t+lat*2)*p.latitudeSin + bend;
      // A damped pulse travels from the search field along the shell.
      const delta=signal ? waveFront-(PI-lat) : -10;
      const fired=signal && Math.abs(delta)<1 ? signal*Math.exp(-delta*delta*13) : 0;
      const shed=p.dust ? (1-cos(t*.79*p.speed+p.phase))*.135*join : 0;
      const d=p.depth+join*(.012*swell+.011*sin(6*lat-1.1*t+phi)+shed+.046*fired);
      const h=sin(theta)*radial*d;
      const x=sin(phi)*h,z=cos(phi)*h;
      const ct=cos(theta);
      const y=top+vertical*(1-ct)
        +(1-d)*ct*.96 + (opening ? opening*(p.n*.11+.075*sin(x*2.3-t*1.75+z*.43)-z*.057) : 0);
      const v=cp*y-sp*z, back=sp*y+cp*z;
      const factor=1+back*.042*join;
      p.x=(cb*x-sb*v)*r*factor;
      p.y=(sb*x+cb*v)*r*factor;
      p.z=back;
      if(i<0) continue;
      extentX=Math.max(extentX,Math.abs(p.x));
      extentY=Math.max(extentY,Math.abs(p.y));
      const edge=1/(1+back*back*22);
      const front=.48+.52*ease(-.62,.34,back);
      const wave=ease(1.24,0,Math.abs(y-top))*(1-join);
      const peak=1-.55*ease(.12,1,Math.abs(x)/width);
      const blink=.82+.18*sin(p.phase+2.3*t*p.speed);
      const fade=taper>0 ? ease(count,count-full*taper,i) : 1;
      const intensity=(.19+.58*front+.52*edge+.29*wave+fired*1.45)*
        mix(peak*(.75+express*.7),1,join)*blink*(p.dust?.52:1);
      const grain=samples[i];
      grain.value=gain*fade*intensity*(.48+.52*grain.light)*(grain.filament?.94:.59);
    }
    // Bilinear splats preserve subpixel travel. Reserve in blocks so the
    // buffer does not reallocate at every frame of the opening wave.
    const density=Math.min(c.getTransform().a,1.6,Math.sqrt(1050000/(4*r*r*3.5)));
    const halfW=Math.ceil(extentX*density)+3, halfH=Math.ceil(extentY*density)+3;
    const sw=2*halfW,sh=2*halfH;
    if(!buffer||sw>buffer.width||sh>buffer.height){
      layer.width=Math.ceil(Math.max(sw,buffer?.width||0)/128)*128;
      layer.height=Math.ceil(Math.max(sh,buffer?.height||0)/128)*128;
      buffer=raster.createImageData(layer.width,layer.height);
    }
    const stride=buffer.width*4, data=buffer.data;
    const snapX=Math.round(cx*density)-cx*density;
    const snapY=Math.round(cy*density)-cy*density;
    let used=0;
    for(let i=0;i<count;i++){
      const p=samples[i];
      const x=p.x*density+halfW-.5-snapX,y=p.y*density+halfH-.5-snapY;
      const u=x|0,v=y|0;
      const fx=x-u,fy=y-v,base=v*stride+4*u;
      const size=(.78+p.light*.94)*scale*density;
      const power=Math.min(1,p.value)*size*size;
      const channel=i%3;
      for(let k=0;k<4;k++){
        const off=base+(k&1)*4+(k>>1)*stride;
        const intensity=power*(k&1?fx:1-fx)*(k&2?fy:1-fy);
        if(!data[off+3]){
          touched[used++]=off;
          data[off+3]=255;
        }
        data[off]+=red[channel]*intensity;
        data[off+1]+=green[channel]*intensity;
        data[off+2]+=255*intensity;
      }
    }
    // Unpremultiply just the lit pixels. The unlit portion must stay
    // transparent so the particle layer never darkens the backdrop.
    for(let j=0;j<used;j++){
      const off=touched[j], alpha=data[off+2];
      if(alpha){
        data[off]*=255/alpha; data[off+1]*=255/alpha;
        data[off+2]=255;
      }
      data[off+3]=alpha;
    }
    raster.putImageData(buffer,0,0,0,0,sw,sh);
    for(let j=0;j<used;j++){
      const off=touched[j];
      data[off]=data[off+1]=data[off+2]=data[off+3]=0;
    }
    c.globalAlpha=1-.855*settled;
    c.drawImage(layer,0,0,sw,sh,(snapX-halfW)/density,(snapY-halfH)/density,sw/density,sh/density);
    // Signals travel along the rotating surface, disappearing behind
    // the sphere. The return path of each pulse fades out at the poles.
    if(fiberFade){
      c.lineJoin="round";
      for(let k=0;k<21;k++){
        const base=k*(steps+1), trunk=k%3===0;
        const sector=Math.floor(k/3);
        const sweep=((t*(.131+sector*.009)+sector*.381)%1);
        const center=(sector%2?sweep:1-sweep)*steps;
        const flash=(1-waveFront/PI)*steps;
        for(let j=0;j<steps;j+=4){
          const mid=fibers[base+j+2];
          const front=ease(-.1,.39,mid.z);
          if(!front) continue;
          const heat=Math.max(ease(9,0,Math.abs(center-j-2)),signal*ease(12,0,Math.abs(flash-j-2)));
          c.globalAlpha=fiberFade*front*(trunk?.32:.145)*(.76+heat*1.86);
          c.strokeStyle=heat>.56?"#bad7ff":"#528eff";
          c.lineWidth=(trunk?.96:.67)*scale;
          c.beginPath();
          for(let a=0;a<=4;a++){
            const b=fibers[base+j+a];
            c.lineTo(b.x,b.y);
          }
          c.stroke();
        }
        if(!trunk)continue;
        const j=Math.floor(center), a=fibers[base+j], b=fibers[base+Math.min(steps,j+1)];
        const x=mix(a.x,b.x,center-j),y=mix(a.y,b.y,center-j);
        const alpha=fiberFade*ease(-.04,.38,a.z)*sin(PI*sweep);
        glow(x,y,scale*32,.45*alpha);
        glint(x,y,scale*10,alpha);
      }
    }
    // Short, local synapses on the near side only.
    const nodes=Math.min(count,4777);
    if(join>0){
      c.lineWidth=.76*scale;
      c.strokeStyle="#699fff";
      for(let i=0;i<nodes;i+=17){
        const a=samples[i];
        if(a.z<-.06||a.dust)continue;
        for(let j=i+17;j<nodes;j+=17){
          const b=samples[j];
          if(b.z<-.06||b.dust)continue;
          const dist=((a.x-b.x)**2+(a.y-b.y)**2)/(r*r)+(a.z-b.z)**2;
          if(dist>.1)continue;
          c.globalAlpha=join*(1-dist*10)*(.21+.43*signal);
          c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
        }
      }
    }
    for(let i=0;i<count;i+=17){
      const p=samples[i];
      const hot=.5+.5*sin(1.96*t*p.speed+p.phase);
      const brightness=p.value*(.77+.54*hot)*(1-.63*settled);
      if(i<nodes && p.z>0 && !p.dust){
        glow(p.x,p.y,scale*(7+7*hot),brightness*.8+.2*signal,point);
      }
      if(i%629===0) glint(p.x,p.y,(5+8*hot)*scale,brightness*1.22);
      else glow(p.x,p.y,scale*(2.3+5*p.light+hot*1.8),brightness,point);
    }
    if(settled){
      const angle=twist*.62,ca=cos(angle),sa=sin(angle);
      for(const p of surface){
        const x=p.u*ca+p.w*sa,z=p.w*ca-p.u*sa;
        const v=cp*p.v-sp*z;
        p.z=sp*p.v+cp*z;
        const size=r*.983*breath*(1+p.z*.042);
        p.x=(cb*x-sb*v)*size;
        p.y=(sb*x+cb*v)*size;
      }
      c.lineWidth=.81;
      c.strokeStyle="#2094ff";
      for(const {a,b} of links){
        const depth=(a.z+b.z)*.5;
        c.globalAlpha=settled*(.056+.50*ease(-.18,.48,depth)+.14*signal);
        c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
      }
      c.fillStyle="#90e3ff";
      for(const [i,p] of surface.entries()){
        const front=ease(-.27,.28,p.z),hot=.5+.5*sin(1.43*t+i*2.1);
        const strength=settled*(.063+front*(.52+.28*hot));
        glow(p.x,p.y,scale*(6+6*hot),strength,point);
        c.globalAlpha=strength;
        c.beginPath();c.arc(p.x,p.y,scale*(1.09+.82*hot),0,turn);c.fill();
      }
    }
    // Small accent impulses on the near side, composited in normal
    // mode to keep their color even when they cross bright blue grains.
    if(settled){
      c.globalCompositeOperation="source-over";
      for(let k=0;k<7;k++){
        const track=tracks[k];
        const clock=t/track.period+track.offset, trip=Math.floor(clock);
        const variation=(track.seed+trip*.618033989)%1;
        const phase=(clock-trip)/(.74+.23*variation);
        if(phase>=1)continue;
        const backward=track.reverse!==(variation<.24);
        const progress=phase-.065*sin(turn*phase);
        const u=steps*(.12+.76*(backward?1-progress:progress));
        const branch=Math.floor(variation*3);
        const j=Math.floor(u), offset=(k*3+branch)*(steps+1)+j;
        const isGreen=k===2||k===5;
        const a=fibers[offset], b=fibers[offset+1];
        const alpha=settled*ease(.04,.38,a.z)*ease(0,.16,phase)*ease(1,.84,phase);
        if(alpha<.01) continue;
        const x=mix(a.x,b.x,u-j),y=mix(a.y,b.y,u-j);
        c.strokeStyle=isGreen?"#51f884":"#ff3154";
        c.lineWidth=1.2*scale;
        c.beginPath();c.moveTo(x,y);
        for(let m=0;m<3;m++){
          const v=fibers[backward?offset+1+m:offset-m];
          c.lineTo(v.x,v.y);
        }
        c.globalAlpha=.78*alpha;
        c.stroke();
        glow(x,y,scale*(21+signal*5),alpha*(isGreen?.88:1),isGreen?emerald:ruby);
      }
      c.globalCompositeOperation="lighter";
    }
    // A single bright crest rolls away as the underside closes.
    const focus=(.73+.27*express)*(1-ease(2.2,4.6,t));
    if(focus>0){
      const x=r*(.07*sin(t*2.4)-.42*join);
      const y=r*(top-.075*sin(1.75*t)*(.54+.47*express));
      glow(x,y,r*.66,focus*.37);
      glint(x,y,r*(.087+.064*flare),focus);
      c.save();c.translate(x,y);c.scale(1,.018);
      glow(0,0,r*(.92+flare),focus*.86,point);
      c.restore();
    }
    c.restore();
  }
  return {render,activate(time:number){if(time-pulse>1.43) pulse=time;},reset(){pulse=-20;}};
}
