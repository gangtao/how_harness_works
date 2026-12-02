/* Drawing and animation helpers for the clay style.
   Stage is an SVG with viewBox 1280 x 600. Colours are named a..e plus 'ink'/'mute'/'grey'. */
const NS='http://www.w3.org/2000/svg';
const sv=document.getElementById('sv');
const TH={
  ink:'#26324A', mute:'#5C6A82', faint:'#CBD3E0', grey:'#B7C1D3', greyD:'#97A3B8', card:'#FFFFFF',
  acc:{a:'#5B8DEF',b:'#F29E4C',c:'#3FB59D',d:'#E8655A',e:'#9B7BE0',g:'#B7C1D3',k:'#3B4A66'},
  dark:{a:'#3F6CC4',b:'#C97A2E',c:'#2B8B78',d:'#B94A41',e:'#7458B8',g:'#97A3B8',k:'#26324A'},
  light:{a:'#DCE7FD',b:'#FDEBD9',c:'#D9F3EC',d:'#FBDEDB',e:'#EAE2FA',g:'#EEF1F6',k:'#E3E7EF'},
  font:'Nunito, "Noto Sans SC", sans-serif', mono:'"JetBrains Mono", monospace'
};

function E(tag,a={},p){const e=document.createElementNS(NS,tag);for(const k in a){if(k==='text')e.textContent=a[k];else if(a[k]!==undefined&&a[k]!=='')e.setAttribute(k,a[k]);}(p||sv).appendChild(e);return e;}
function G(p,x=0,y=0,o){const g=E('g',{},p);g._x=x;g._y=y;g._s=1;place(g);if(o!=null)g.style.opacity=o;return g;}
function place(g){g.setAttribute('transform',`translate(${g._x} ${g._y}) scale(${g._s})`);}
function txt(p,x,y,s,o={}){return E('text',{x,y,'font-size':o.size||20,'font-weight':o.w||800,fill:o.fill||TH.ink,'text-anchor':o.a||'middle','dominant-baseline':'central','font-family':o.mono?TH.mono:TH.font,text:s,opacity:o.op},p);}
function ico(p,name,cx,cy,size,color){if(name&&name.startsWith('logo-')){const g=E('g',{},p);if(color==='#fff'){const b=size*1.3;E('rect',{x:cx-b/2,y:cy-b/2,width:b,height:b,rx:b*.28,fill:'#fff'},g);}const s=size*(color==='#fff'?0.9:1);const i=E('g',{transform:`translate(${cx-s/2} ${cy-s/2}) scale(${s/24})`},g);i.innerHTML=ICONS[name]||'';return g;}const px=size<=24?2:2.4;const g=E('g',{transform:`translate(${cx-size/2} ${cy-size/2}) scale(${size/24})`,fill:'none',stroke:color,'stroke-width':px*24/size,'stroke-linecap':'round','stroke-linejoin':'round'},p);g.innerHTML=ICONS[name]||'';return g;}
function defs(){
  const d=E('defs');
  for(const k in TH.acc){const m=E('marker',{id:'ah-'+k,viewBox:'0 0 10 10',refX:7,refY:5,markerWidth:5,markerHeight:5,orient:'auto-start-reverse'},d);E('path',{d:'M0,0 L10,5 L0,10 z',fill:TH.acc[k]},m);}
  const s=E('filter',{id:'shadow',x:'-30%',y:'-30%',width:'160%',height:'190%'},d);E('feDropShadow',{dx:0,dy:9,stdDeviation:8,'flood-color':'#26324A','flood-opacity':.14},s);
}
/* clay block: darker base offset downward, coloured top. kind: solid (default) | soft | white */
function block(p,x,y,w,h,k,o={}){
  const g=E('g',{},p), r=o.r??18, dep=o.depth??9;
  const top=o.white?'#fff':o.soft?TH.light[k]:TH.acc[k];
  const base=o.white?TH.faint:o.soft?TH.faint:TH.dark[k];
  g._base=E('rect',{x,y:y+dep,width:w,height:h,rx:r,fill:base},g);
  g._top=E('rect',{x,y,width:w,height:h,rx:r,fill:top,filter:o.noshadow?'':'url(#shadow)'},g);
  return g;
}
/* square icon tile with label underneath */
function node(p,cx,cy,k,iconName,label,o={}){
  if(iconName&&iconName.startsWith('logo-')){o={...o,white:true,isz:o.isz||Math.round((o.w||104)*.62)};}
  const w=o.w||104,h=o.h||w, g=G(p,cx,cy,o.show?1:0);
  g._b=block(g,-w/2,-h/2,w,h,k,{soft:o.soft,white:o.white,r:o.r??Math.min(24,w/4),depth:o.depth??Math.max(5,w/12),noshadow:o.noshadow});
  const icol=(o.soft||o.white)?TH.acc[k]:'#fff';
  ico(g,iconName,0,o.inner?-10:0,o.isz||Math.round(w*.44),icol);
  if(o.inner) txt(g,0,h/2-20,o.inner,{size:o.isize||14,fill:icol,w:800});
  if(label) txt(g,0,h/2+(o.ly||30),label,{size:o.ls||20,w:800});
  if(o.sub) txt(g,0,h/2+(o.ly||30)+24,o.sub,{size:15,w:700,fill:TH.mute});
  return g;
}
/* rounded pill with icon + text, centred at cx,cy. */
function pill(p,cx,cy,k,iconName,label,o={}){
  const h=o.h||44, size=o.size||18, w=o.w||Math.round(textW(T(label),size)+(iconName?h+14:28));
  const g=G(p,cx,cy,o.show?1:0);
  g._b=block(g,-w/2,-h/2,w,h,k,{soft:o.soft,white:o.white,r:h/2,depth:o.depth??5,noshadow:o.noshadow??true});
  const col=(o.soft||o.white)?(o.tcol||TH.acc[k]):'#fff';
  let tx=0;
  if(iconName){ico(g,iconName,-w/2+h/2+4,0,Math.round(h*.5),col);tx=h/2-4;}
  txt(g,tx/2+ (iconName?6:0),0,label,{size,fill:(o.soft||o.white)?(o.tcol||TH.ink):'#fff',w:800,mono:o.mono});
  g._w=w;return g;
}
/* document card: header strip with file name, then optional lines */
function doc(p,cx,cy,w,h,k,name,o={}){
  const g=G(p,cx,cy,o.show?1:0);
  g._b=block(g,-w/2,-h/2,w,h,k,{white:true,r:16,depth:7});
  E('rect',{x:-w/2,y:-h/2,width:w,height:42,rx:16,fill:TH.acc[k]},g);
  E('rect',{x:-w/2,y:-h/2+26,width:w,height:16,fill:TH.acc[k]},g);
  ico(g,o.icon||'file-text',-w/2+24,-h/2+21,20,'#fff');
  txt(g,-w/2+42,-h/2+21,name,{a:'start',size:o.nsize||18,fill:'#fff',w:900,mono:o.mono});
  g._lineY=-h/2+66; g._w=w;
  return g;
}
function docLine(A,g,k,label,o={}){ // add a text row to a doc
  const y=g._lineY; g._lineY+=o.step||36;
  const r=G(g,0,0,0);
  E('rect',{x:-g._w/2+16,y:y-14,width:g._w-32,height:28,rx:9,fill:TH.light[k]},r);
  if(o.icon)ico(r,o.icon,-g._w/2+32,y,16,TH.dark[k]);
  txt(r,-g._w/2+(o.icon?48:28),y,label,{a:'start',size:o.size||15,fill:TH.dark[k],w:800});
  return A.fade(r,1,300);
}
function line(p,d,k,o={}){return E('path',{d,fill:'none',stroke:TH.acc[k]||k,'stroke-width':o.sw||5,'stroke-linecap':'round','stroke-dasharray':o.dash,'marker-end':o.noarrow?'':`url(#ah-${k})`,opacity:o.op??(o.hide?0:1)},p);}
function arcPath(cx,cy,r,a1,a2,ry){ry=ry||r;const p=a=>[cx+r*Math.cos(a*Math.PI/180),cy+ry*Math.sin(a*Math.PI/180)];const [x1,y1]=p(a1),[x2,y2]=p(a2);return `M${x1},${y1} A${r},${ry} 0 0 1 ${x2},${y2}`;}
function badge(p,cx,cy,k,iconName,o={}){const g=G(p,cx,cy,0);const r=o.r||18;E('circle',{cx:0,cy:3,r,fill:TH.dark[k]},g);E('circle',{cx:0,cy:0,r,fill:TH.acc[k]},g);ico(g,iconName,0,0,r*1.15,'#fff');return g;}
function dot(p,x,y,k,r=11){const g=G(p,x,y,0);E('circle',{cx:0,cy:4,r,fill:TH.dark[k]},g);E('circle',{cx:0,cy:0,r,fill:TH.acc[k]},g);return g;}
function bignum(p,x,y,s,o={}){return txt(p,x,y,s,{size:o.size||64,w:900,a:o.a||'middle',fill:o.fill||TH.ink});}
const fmt=v=>Math.round(v).toLocaleString('en-US');
const fmtk=v=>(v>=1000?(Math.round(v/100)/10).toLocaleString('en-US')+'k':String(Math.round(v)));

/* ---------- animation runner ---------- */
const ABORT={};
let SPEED=1;
/* virtual clock: stops while paused, so every tween and wait freezes in place */
let PAUSED=false,_vt=0,_vl=performance.now();
function vnow(){const n=performance.now();if(!PAUSED)_vt+=n-_vl;_vl=n;return _vt;}
function setPaused(p){vnow();PAUSED=!!p;_vl=performance.now();}
const io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, lin=t=>t, outBack=t=>{const c=1.6;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
class Run{
  constructor(){this.alive=true;}
  wait(ms){return new Promise((res,rej)=>{const t0=vnow(),d=ms/SPEED;const f=()=>{if(!this.alive)return rej(ABORT);if(vnow()-t0>=d)return res();PAUSED?requestAnimationFrame(f):setTimeout(f,Math.min(50,Math.max(0,d-(vnow()-t0))));};f();});}
  tw(ms,fn,ease=io){return new Promise((res,rej)=>{if(!this.alive)return rej(ABORT);const t0=vnow(),d=Math.max(1,ms/SPEED);const f=()=>{if(!this.alive)return rej(ABORT);const p=Math.max(0,Math.min(1,(vnow()-t0)/d));fn(ease(p));p<1?requestAnimationFrame(f):res();};requestAnimationFrame(f);});}
  to(g,t,ms=500,ease){const s={x:g._x,y:g._y,s:g._s,o:g.style.opacity===''?1:+g.style.opacity};return this.tw(ms,p=>{if(t.x!=null)g._x=s.x+(t.x-s.x)*p;if(t.y!=null)g._y=s.y+(t.y-s.y)*p;if(t.s!=null)g._s=s.s+(t.s-s.s)*p;place(g);if(t.o!=null)g.style.opacity=s.o+(t.o-s.o)*p;},ease);}
  fade(el,o=1,ms=350){const s=el.style.opacity===''?1:+el.style.opacity;return this.tw(ms,p=>el.style.opacity=s+(o-s)*p);}
  attr(el,t,ms=500,ease){const s={};for(const k in t)s[k]=parseFloat(el.getAttribute(k))||0;return this.tw(ms,p=>{for(const k in t)el.setAttribute(k,s[k]+(t[k]-s[k])*p);},ease);}
  count(el,a,b,ms,f=fmt,ease=lin){return this.tw(ms,p=>el.textContent=f(a+(b-a)*p),ease);}
  async draw(path,ms=500){const L=path.getTotalLength(),m=path.getAttribute('marker-end'),da=path.getAttribute('stroke-dasharray');path.removeAttribute('marker-end');path.style.strokeDasharray=L;path.style.strokeDashoffset=L;path.style.opacity=1;path.setAttribute('opacity',1);await this.tw(ms,p=>path.style.strokeDashoffset=L*(1-p));path.style.strokeDasharray=da||'';path.style.strokeDashoffset=0;if(m)path.setAttribute('marker-end',m);}
  async pop(g,ms=420){const s1=g._s||1;g._s=.6*s1;place(g);g.style.opacity=0;await this.tw(ms,p=>{g._s=s1*(.6+.4*p);place(g);g.style.opacity=Math.min(1,p*1.6);},outBack);}
  async pulse(g,s=1.12){const s0=g._s;await this.to(g,{s:s0*s},200);await this.to(g,{s:s0},240);}
  async press(g){ // push a clay block down onto its base
    const b=g._b;if(!b)return this.pulse(g);const top=b._top,y0=+top.getAttribute('y'),dep=(+b._base.getAttribute('y'))-y0;
    await this.tw(140,p=>top.setAttribute('y',y0+dep*.8*p));await this.tw(220,p=>top.setAttribute('y',y0+dep*.8*(1-p)));
  }
  along(g,pts,ms){ // move through a polyline of points
    const seg=[];let L=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d;}
    return this.tw(ms,p=>{let t=p*L,i=0;while(i<seg.length-1&&t>seg[i]){t-=seg[i];i++;}const f=seg[i]?t/seg[i]:0;g._x=pts[i][0]+(pts[i+1][0]-pts[i][0])*f;g._y=pts[i][1]+(pts[i+1][1]-pts[i][1])*f;place(g);});
  }
}
const all=(...ps)=>Promise.all(ps);
const SLIDES=[];
function slide(o){SLIDES.push(o);}
