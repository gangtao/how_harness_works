/* ===== Basics ===== */
slide({id:'title',group:'Basics',title:'How agent harnesses work',
  sub:'A visual walk through TinyAgent, pi, OpenCode, Hermes and OpenClaw.',
  cap:'Based on Maarten Grootendorst, “A Visual Guide to Agent Harnesses” (Nov 2026). Use ← → to move between slides.',
  async play(A){
    const cx=640,cy=300;
    const llm=node(sv,cx,cy,'a','cpu','LLM',{w:130,ls:24});
    await A.pop(llm);
    const parts=[['file-text','prompts','b'],['wrench','tools','c'],['database','memory','e'],['git-branch','sessions','a'],['shield','guardrails','d']];
    const ring=line(sv,`M${cx+330},${cy} A330,215 0 1 1 ${cx+329.9},${cy-4}`,'g',{noarrow:1,dash:'4 14',sw:5,hide:1});
    await A.draw(ring,700);
    const ns=parts.map(([ic,l,k],i)=>{const a=(-90+72*i)*Math.PI/180;return node(sv,cx+330*Math.cos(a),cy+215*Math.sin(a)-10,k,ic,l,{w:84,ls:18,ly:26});});
    for(const n of ns){await A.pop(n,320);}
    const tag=pill(sv,cx,cy+138,'k',null,'LLM + harness = agent',{size:20,h:46});
    await A.pop(tag);
    for(const n of ns) A.press(n);
    await A.press(llm);
  }});

slide({id:'same4',group:'Basics',title:'Same model, four agents',
  sub:'Drop one LLM into four harnesses and you get four very different agents.',
  cap:'The harness decides what the model can see, do and remember, so it shapes the agent as much as the model does.',
  async play(A){
    const llm=node(sv,170,280,'a','cpu','one LLM',{w:130,ls:22});
    await A.pop(llm);
    const H=[['pi','b',['terminal','git-branch'],'terminal coder','terminal'],
             ['OpenCode','c',['server','database'],'shared-session coder','monitor'],
             ['Hermes','e',['message-circle','sparkles'],'self-learning assistant','sparkles'],
             ['OpenClaw','d',['heart-pulse','moon'],'always-on assistant','bell']];
    const ys=[85,225,365,505];
    const frames=H.map(([name,k,ics],i)=>{const y=ys[i];const g=G(sv,0,0,0);block(g,420,y-50,340,100,k,{soft:true,r:22,depth:7});
      ico(g,['logo-pi','logo-opencode','logo-hermes','logo-openclaw'][i],548,y,40,TH.dark[k]);
      txt(g,582,y-16,name,{a:'start',size:24,fill:TH.dark[k],w:900});
      ics.forEach((ic,j)=>{E('circle',{cx:598+j*42,cy:y+20,r:15,fill:'#fff'},g);ico(g,ic,598+j*42,y+20,18,TH.dark[k]);});
      E('rect',{x:440,y:y-34,width:68,height:68,rx:16,fill:'#fff',opacity:.7,'stroke-dasharray':'5 6',stroke:TH.acc[k],'stroke-width':2.5},g);
      return g;});
    for(const f of frames) await A.fade(f,1,220);
    // copies of the LLM fly into each harness
    const flights=ys.map((y,i)=>{const c=node(sv,170,280,'a','cpu',null,{w:130,show:1});return A.wait(i*140).then(()=>A.to(c,{x:474,y,s:62/130},700));});
    await all(...flights);
    const outs=H.map(([n,k,,label,ic],i)=>pill(sv,1030,ys[i],k,ic,label,{size:19,h:52,depth:6}));
    for(let i=0;i<4;i++){const l=line(sv,`M770,${ys[i]} L${1030-outs[i]._w/2-14},${ys[i]}`,H[i][1],{hide:1});await A.draw(l,260);await A.pop(outs[i],320);}
    const n=G(sv,170,440,0);bignum(n,0,0,'1 → 4',{size:56});txt(n,0,46,'model → agents',{size:17,fill:TH.mute});
    await A.pop(n);
  }});

slide({id:'modelharness',group:'Basics',title:'Model + harness = agent',
  sub:'The model is stateless: tokens in, tokens out. The harness does everything else.',
  cap:'The harness builds the prompt, runs tools, stores sessions and enforces guardrails around an unchanged model.',
  async play(A){
    const cx=640,cy=290;
    const m=node(sv,cx,cy,'a','cpu','model weights',{w:120,ls:19,sub:'stateless'});
    await A.pop(m);
    for(let r=0;r<2;r++){
      const tin=pill(sv,300,cy,'g','message-square','tokens in',{soft:true,tcol:TH.mute,size:17});
      await A.pop(tin,260);await A.to(tin,{x:cx-20,s:.4,o:0},600);
      await A.press(m);
      const tout=pill(sv,cx+20,cy,'a','message-square','tokens out',{soft:true,size:17});tout._s=.4;place(tout);
      await A.to(tout,{x:980,s:1,o:1},600);await A.wait(200);await A.fade(tout,0,250);
    }
    const ring=line(sv,`M${cx+250},${cy} A250,205 0 1 1 ${cx+249.9},${cy-4}`,'g',{noarrow:1,dash:'4 14',hide:1});
    await A.draw(ring,600);
    const parts=[[cx,cy-205,'b','file-text','prompt'],[cx+250,cy,'c','wrench','tools'],[cx,cy+205,'e','database','memory'],[cx-250,cy,'d','shield','guardrails']];
    const ns=parts.map(([x,y,k,ic,l])=>node(sv,x,y,k,ic,l,{w:84,ls:17,ly:26}));
    for(const n of ns) await A.pop(n,300);
    const u=node(sv,95,cy,'k','user','you',{w:80,ls:18}), env=node(sv,1185,cy,'k','globe','world',{w:80,ls:18});
    await A.pop(u);
    const l1=line(sv,`M145,${cy} L${cx-305},${cy}`,'k',{hide:1});await A.draw(l1,300);
    const l2=line(sv,`M${cx+300},${cy} L1135,${cy}`,'k',{hide:1});await A.draw(l2,300);
    await A.pop(env);
    const tag=pill(sv,1040,90,'k',null,'agent = model + harness',{size:19,h:46});
    await A.pop(tag);
  }});

slide({id:'layers',group:'Basics',title:'A coding core, plus an assistant layer',
  sub:'From 600 lines to production size, and from coding tool to personal assistant.',
  cap:'All four share a coding core (read, edit, run code). Hermes and OpenClaw add a personal-assistant layer: chat apps, personal memory and scheduled wake-ups.',
  async play(A){
    // phase 1: true-area size comparison
    const p1=G(sv,0,0,1);
    const big=300, small=big/Math.sqrt(100000/600);
    const sq=(x,k,side)=>{const g=G(p1,x,300,0);block(g,-side/2,-side/2,side,side,k,{r:Math.min(22,side/4),depth:Math.max(3,side/30),noshadow:side<60});return g;};
    const s1=sq(330,'b',small); const s2=sq(800,'a',big);
    const l1=G(p1,330,0,0);txt(l1,0,360,'TinyAgent',{size:24});txt(l1,0,392,'≈ 600 lines',{size:19,fill:TH.mute});
    const l2=G(p1,800,0,0);txt(l2,0,490,'pi',{size:24});
    const c2=txt(l2,0,522,'600 lines',{size:19,fill:TH.mute});
    await A.pop(s1);await A.fade(l1,1,250);
    s2._s=small/big;place(s2);s2.style.opacity=1;await A.fade(l2,1,200);
    await all(A.to(s2,{s:1},1400),A.count(c2,600,100000,1400,v=>(v<1000?fmt(v):fmt(Math.round(v/1000)*1000))+(v>=99999?'+':'')+' lines'));
    const x=G(p1,1110,300,0);bignum(x,0,0,'~170×',{size:60});txt(x,0,48,'more code',{size:18,fill:TH.mute});
    await A.pop(x);await A.wait(1400);await A.fade(p1,0,400);
    // phase 2: layers
    const cols=[['pi','b'],['OpenCode','c'],['Hermes','e'],['OpenClaw','d']], xs=[230,510,790,1070];
    const W=240;
    const cores=xs.map((x,i)=>{const g=G(sv,x,0,0);block(g,-W/2,330,W,130,'c',{r:22});txt(g,0,356,'coding core',{size:17,fill:'#fff'});
      [['file-text','read'],['file-pen','edit'],['terminal','run']].forEach(([ic,l],j)=>{ico(g,ic,-70+j*70,400,30,'#fff');txt(g,-70+j*70,436,l,{size:14,fill:'#fff'});});
      txt(g,0,508,cols[i][0],{size:22});return g;});
    for(const c of cores) await A.pop(c,320);
    for(const i of [2,3]){
      const g=G(sv,xs[i],-200,0);block(g,-W/2,170,W,130,'e',{r:22});txt(g,0,196,'assistant layer',{size:17,fill:'#fff'});
      [['message-circle','chat apps'],['brain','memory'],['alarm-clock','wake-ups']].forEach(([ic,l],j)=>{ico(g,ic,-74+j*74,240,30,'#fff');txt(g,-74+j*74,276,l,{size:14,fill:'#fff'});});
      g.style.opacity=1;await A.to(g,{y:0},600,outBack);
    }
  }});

/* ===== TinyAgent ===== */
slide({id:'react',group:'TinyAgent',title:'The ReAct loop',
  sub:'TinyAgent: about 600 lines of Python, and the same loop every harness runs.',
  cap:'Reason, call a tool, observe the result, repeat until the model says “done”. TinyAgent’s whole step function is under 20 lines.',
  async play(A){
    const cx=720,cy=300,r=165;
    const P=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
    const mem=G(sv,0,0,0);
    block(mem,70,60,270,480,'a',{soft:true,depth:8,r:22});
    ico(mem,'database',112,100,28,TH.dark.a);
    txt(mem,136,100,'memory',{a:'start',size:22,w:900,fill:TH.dark.a});
    const rows=G(mem);
    const arcs=[[-90,30,'a'],[30,150,'b'],[150,270,'c']].map(([a,b,k])=>line(sv,arcPath(cx,cy,r,a+24,b-24),k,{hide:1}));
    const ctr=G(sv,cx,cy,0);const ctrNum=bignum(ctr,0,-12,'1',{size:72});txt(ctr,0,36,'loops',{size:18,fill:TH.mute});txt(ctr,0,62,'step() < 20 lines',{size:13,fill:TH.mute,mono:1});
    const [rx,ry]=P(-90),[ax,ay]=P(30),[ox,oy]=P(150);
    const nR=node(sv,rx,ry,'a','brain','Reason',{w:104});
    const nA=node(sv,ax,ay,'b','wrench','Act',{w:104});
    const nO=node(sv,ox,oy,'c','eye','Observe',{w:104});
    const env=node(sv,1150,ay,'e','globe','environment',{w:96,ls:18});
    const toEnv=line(sv,`M${ax+62},${ay-12} L${1150-58},${ay-12}`,'b',{hide:1});
    const fromEnv=line(sv,`M${1150-58},${ay+14} L${ax+62},${ay+14}`,'c',{hide:1});
    const d=dot(sv,rx,ry,'b',12);
    await A.pop(nR);await A.pop(nA);await A.pop(nO);
    for(const l of arcs) await A.draw(l,300);
    await A.pop(env);await A.fade(mem,1,300);await A.fade(ctr,1,300);
    let row=0;
    const addRow=async(k,label,iconName)=>{const y=140+row*42;row++;const g=G(rows,0,-12,0);
      block(g,92,y,226,32,k,{depth:4,r:9,noshadow:1});ico(g,iconName,112,y+16,18,'#fff');txt(g,130,y+16,label,{a:'start',size:16,fill:'#fff'});
      await A.to(g,{y:0,o:1},280);};
    const travel=(a1,a2,ms=650)=>A.tw(ms,p=>{const [x,y]=P(a1+(a2-a1)*p);d._x=x;d._y=y;place(d);});
    const steps=[['grep "def login"','search'],['read auth.py','file-text']];
    for(let i=0;i<3;i++){
      ctrNum.textContent=String(i+1);await A.pulse(ctr,1.15);
      d._x=rx;d._y=ry;place(d);d.style.opacity=1;
      await A.press(nR);await addRow('a',i<2?'thought':'thought: enough','brain');
      if(i===2){
        await addRow('d','done → answer','send');
        const ans=pill(sv,1050,110,'d','message-square','final answer',{size:21,h:60,depth:7});
        await A.to(d,{x:1050,y:110},600);d.style.opacity=0;await A.pop(ans);break;
      }
      await travel(-90,30);
      await A.press(nA);await addRow('b','call: '+steps[i][0],steps[i][1]);
      toEnv.style.opacity=1;await A.to(d,{x:1150,y:ay},450);await A.press(env);
      fromEnv.style.opacity=1;await A.to(d,{x:ax,y:ay},450);
      await travel(30,150);
      await A.press(nO);await addRow('c','result → memory','list');
      await travel(150,270);
    }
  }});

/* ===== pi ===== */
slide({id:'compaction',group:'pi',title:'Compaction',
  sub:'pi on a 200k-token context window: summarize the old, keep the new.',
  cap:'At 184k tokens, an LLM summarizes turns 1–38. The newest 20k tokens stay word for word, and the session keeps going.',
  async play(A){
    const X0=110,W=1060,Y=270,H=78,k2px=W/200, tx=k=>X0+k*k2px;
    const frame=G(sv,0,0,0);
    E('rect',{x:X0-8,y:Y-8+10,width:W+16,height:H+16,rx:20,fill:TH.faint},frame);E('rect',{x:X0-8,y:Y-8,width:W+16,height:H+16,rx:20,fill:'#fff',filter:'url(#shadow)'},frame);
    for(const k of [0,50,100,150,200]){E('line',{x1:tx(k),y1:Y+H+14,x2:tx(k),y2:Y+H+24,stroke:TH.mute,'stroke-width':2},frame);txt(frame,tx(k),Y+H+42,k+'k',{size:17,fill:TH.mute,w:700});}
    txt(frame,X0,Y-30,'context window',{a:'start',size:18,fill:TH.mute});
    const cg=G(sv,0,0,0);const cnum=bignum(cg,X0,140,'0',{a:'start',size:72});txt(cg,X0+4,192,'tokens in context',{a:'start',size:18,fill:TH.mute,w:700});
    const th=G(sv,0,0,0);
    E('line',{x1:tx(184),y1:Y-52,x2:tx(184),y2:Y+H+8,stroke:TH.acc.d,'stroke-width':3,'stroke-dasharray':'7 6'},th);
    const thl=pill(th,tx(184),Y-72,'d',null,'184k',{size:20,h:40,show:1,w:110});
    await A.fade(frame,1,300);await A.fade(cg,1,300);await A.fade(th,1,300);
    const segs=[];let used=0;const segW=i=>i<38?164/38:10;
    for(let i=0;i<40;i++){
      const w=segW(i),k=i>=38?'c':(i%2?'a':'e');const g=G(sv,0,0,0);const x=tx(used)+1,ww=w*k2px-2;
      E('rect',{x,y:Y+6+5,width:ww,height:H-12,rx:5,fill:TH.dark[k]},g);E('rect',{x,y:Y+6,width:ww,height:H-12,rx:5,fill:TH.acc[k]},g);
      g._w=ww;segs.push(g);used+=w;await A.fade(g,1,i<38?50:200);cnum.textContent=fmt(used*1000);
    }
    await A.pulse(thl,1.2);
    const brA=G(sv,0,0,0);E('path',{d:`M${tx(0)+2},${Y+H+60} v10 H${tx(164)-2} v-10`,fill:'none',stroke:TH.acc.b,'stroke-width':3},brA);txt(brA,tx(82),Y+H+96,'turns 1–38 → summarize',{size:20,fill:TH.dark.b});
    const brB=G(sv,0,0,0);E('path',{d:`M${tx(164)+2},${Y+H+60} v10 H${tx(184)-2} v-10`,fill:'none',stroke:TH.acc.c,'stroke-width':3},brB);txt(brB,tx(174),Y+H+96,'keep',{size:20,fill:TH.dark.c});
    await A.fade(brA,1,300);await A.fade(brB,1,300);await A.wait(800);
    const sumW=8*k2px;const sum=G(sv,0,0,0);
    E('rect',{x:X0+1,y:Y+11,width:sumW-2,height:H-12,rx:6,fill:TH.dark.b},sum);E('rect',{x:X0+1,y:Y+6,width:sumW-2,height:H-12,rx:6,fill:TH.acc.b},sum);ico(sum,'sparkles',X0+sumW/2,Y+H/2,26,'#fff');
    await A.fade(brA,0,200);await A.fade(brB,0,200);
    const old=segs.slice(0,38), st=old.map(g=>[...g.querySelectorAll('rect')].map(e=>+e.getAttribute('x')));
    await A.tw(900,p=>{old.forEach((g,i)=>{g.querySelectorAll('rect').forEach((e,j)=>{e.setAttribute('x',st[i][j]+(X0+1-st[i][j])*p);e.setAttribute('width',Math.max(1,g._w+(sumW-2-g._w)*p));});g.style.opacity=1-p*.9;});cnum.textContent=fmt(184000-156000*p);});
    old.forEach(g=>g.style.opacity=0);sum.style.opacity=1;cnum.textContent='20k + summary';
    const keep=segs.slice(38),ks=keep.map(g=>[...g.querySelectorAll('rect')].map(e=>+e.getAttribute('x')));
    await A.tw(600,p=>keep.forEach((g,i)=>g.querySelectorAll('rect').forEach((e,j)=>e.setAttribute('x',ks[i][j]+((X0+sumW+i*10*k2px+1)-ks[i][j])*p))));
    const kx=X0+sumW+10*k2px;
    const l1=G(sv,0,0,0);E('path',{d:`M${X0+sumW/2},${Y+H+12} V${Y+H+118}`,stroke:TH.acc.b,'stroke-width':3,fill:'none'},l1);txt(l1,X0+sumW/2-8,Y+H+138,'LLM summary',{a:'start',size:20,fill:TH.dark.b});
    const l2=G(sv,0,0,0);E('path',{d:`M${kx},${Y+H+12} V${Y+H+80}`,stroke:TH.acc.c,'stroke-width':3,fill:'none'},l2);txt(l2,kx+10,Y+H+92,'newest 20k, word for word',{a:'start',size:20,fill:TH.dark.c});
    const l3=G(sv,0,0,0);txt(l3,tx(118),Y+H/2+4,'room to keep working',{size:22,fill:TH.mute});
    await A.fade(l1,1,300);await A.fade(l2,1,300);await A.fade(l3,1,400);
  }});

slide({id:'sessions',group:'pi',title:'Sessions that survive, and branch',
  sub:'TinyAgent keeps messages in RAM. pi appends every turn to session.jsonl.',
  cap:'Each pi entry stores its own id and its parent’s id, so the log is a tree: you can go back to any turn and branch from it, much like git.',
  async play(A){
    // left: RAM list
    const L=G(sv,0,0,0);block(L,70,40,470,520,'g',{soft:true,r:24,depth:8});
    ico(L,'cpu',112,82,26,TH.mute);txt(L,136,82,'TinyAgent · in RAM',{a:'start',size:21,fill:TH.mute});
    await A.fade(L,1,300);
    const rows=[];
    for(let i=0;i<5;i++){const k=['a','b','c','a','b'][i];const g=pill(sv,305,150+i*62,k,['message-square','wrench','list','message-square','wrench'][i],['user message','tool call','tool result','assistant','tool call'][i],{w:300,size:18,h:46});rows.push(g);await A.pop(g,220);}
    const pw=node(sv,305,500,'d','power','exit',{w:64,ls:16,ly:0});pw.querySelector('text').setAttribute('x',58);pw.querySelector('text').setAttribute('y',0);pw.querySelector('text').setAttribute('text-anchor','start');
    await A.pop(pw);await A.press(pw);
    await all(...rows.map((g,i)=>A.wait(i*60).then(()=>A.to(g,{y:g._y+60,o:0},450))));
    const gone=G(sv,305,300,0);bignum(gone,0,-10,'0',{size:80,fill:TH.dark.d});txt(gone,0,46,'messages kept',{size:18,fill:TH.mute});await A.pop(gone);
    // right: jsonl tree
    const R=G(sv,0,0,0);block(R,600,40,610,520,'a',{soft:true,r:24,depth:8});
    ico(R,'file-json',642,82,26,TH.dark.a);txt(R,666,82,'pi · session.jsonl',{a:'start',size:21,fill:TH.dark.a});
    await A.fade(R,1,300);
    const pos=[[760,150],[760,230],[760,310],[760,390],[760,470]];
    const mk=(x,y,k,label)=>{const g=G(sv,x,y,0);E('circle',{cx:0,cy:4,r:24,fill:TH.dark[k]},g);E('circle',{cx:0,cy:0,r:24,fill:TH.acc[k]},g);txt(g,0,0,label,{size:18,fill:'#fff',w:900});return g;};
    const ids=[];
    for(let i=0;i<5;i++){
      if(i){const e=line(sv,`M760,${pos[i-1][1]+26} L760,${pos[i][1]-28}`,'a',{noarrow:1,sw:4,hide:1});await A.draw(e,150);}
      const n=mk(pos[i][0],pos[i][1],'a',String(i+1));await A.pop(n,240);
      const t=txt(sv,800,pos[i][1],`id ${i+1} · parent ${i?i:'–'}`,{a:'start',size:15,mono:1,fill:TH.mute,w:700});t.style.opacity=0;A.fade(t,1,200);ids.push(t);
    }
    await A.wait(500);
    ids.slice(3).forEach(t=>A.fade(t,0,200));
    const back=pill(sv,1030,250,'b','rotate-ccw','back to 3',{size:17,h:42});await A.pop(back);
    await all(A.fade(sv.lastChild,1,10));
    const br=line(sv,`M782,${pos[2][1]+14} C 860,${pos[2][1]+24} 950,${pos[2][1]+16} 960,${390-30}`,'b',{noarrow:1,sw:4,hide:1});await A.draw(br,400);
    const b4=mk(960,390,'b','4′');await A.pop(b4,260);
    const e2=line(sv,`M960,${416} L960,${470-28}`,'b',{noarrow:1,sw:4,hide:1});await A.draw(e2,150);
    const b5=mk(960,470,'b','5′');await A.pop(b5,260);
    const t2=txt(sv,1000,430,'new branch',{a:'start',size:18,fill:TH.dark.b});t2.style.opacity=0;await A.fade(t2,1,300);
  }});

slide({id:'edit',group:'pi',title:'Edit a line, not the file',
  sub:'How much the model has to write for a one-line fix.',
  cap:'TinyAgent rewrites the whole file. pi’s edit tool replaces only the line that changes, so the model writes far less.',
  async play(A){
    const N=24;
    const mkFile=(cx,title,k)=>{const g=G(sv,0,0,0);txt(g,cx,48,title,{size:22,fill:TH.dark[k]});
      const d=doc(g,cx,265,380,330,k,'auth.py',{show:1,icon:'file-code',mono:1});
      const ls=[];for(let i=0;i<N;i++){const w=60+((i*53)%200);ls.push(E('rect',{x:cx-160+(i%5===0?0:22),y:158+i*10.5,width:w,height:6,rx:3,fill:TH.faint},g));}
      return [g,ls];};
    const [gL,lsL]=mkFile(330,'TinyAgent: rewrite the file','b');
    const [gR,lsR]=mkFile(950,'pi: edit one line','c');
    await A.fade(gL,1,300);await A.fade(gR,1,300);
    const cL=G(sv,330,505,0);const nL=bignum(cL,0,0,'0',{size:58,fill:TH.dark.b});txt(cL,0,42,'lines written',{size:17,fill:TH.mute});
    const cR=G(sv,950,505,0);const nR=bignum(cR,0,0,'0',{size:58,fill:TH.dark.c});txt(cR,0,42,'lines written',{size:17,fill:TH.mute});
    await A.fade(cL,1,200);await A.fade(cR,1,200);
    // the bug lives on line 11 in both files
    lsL[11].setAttribute('fill',TH.acc.d);lsR[11].setAttribute('fill',TH.acc.d);
    await all(A.pulse(gL,1.02),A.pulse(gR,1.02));
    const sweep=A.tw(2200,p=>{const n=Math.floor(p*N);lsL.forEach((e,i)=>e.setAttribute('fill',i<n?TH.acc.b:(i===11?TH.acc.d:TH.faint)));nL.textContent=fmt(p*600);},lin);
    const fix=(async()=>{await A.wait(500);await A.tw(400,p=>lsR[11].setAttribute('opacity',1-p));lsR[11].setAttribute('fill',TH.acc.c);await A.tw(400,p=>lsR[11].setAttribute('opacity',p));nR.textContent='1';await A.pulse(cR,1.2);})();
    await all(sweep,fix);
    lsL.forEach(e=>e.setAttribute('fill',TH.acc.b));nL.textContent='600';
    await A.pulse(cL,1.15);
  }});

slide({id:'logs',group:'pi',title:'Long logs go to disk',
  sub:'A pytest run can print thousands of lines. pi sends the model only the tail.',
  cap:'pi saves the full output to a file and gives the model the last 2,000 lines plus the file path. Failures usually sit at the end, and the model can search the file later.',
  async play(A){
    const t=node(sv,120,300,'k','terminal','pytest',{w:96});await A.pop(t);
    const col=G(sv,0,0,0);const X=330,Y0=70,HH=460,Nst=45;
    E('rect',{x:X-8,y:Y0-8+8,width:156,height:HH+16,rx:16,fill:TH.faint},col);E('rect',{x:X-8,y:Y0-8,width:156,height:HH+16,rx:16,fill:'#fff',filter:'url(#shadow)'},col);
    await A.fade(col,1,200);
    const cn=G(sv,X+70,0,0);const cnt=bignum(cn,0,30,'0',{size:34});cnt.setAttribute('y',Y0-36);
    await A.fade(cn,1,150);
    const st=[];
    const fill=A.tw(1800,p=>{const n=Math.floor(p*Nst);while(st.length<n){const i=st.length;st.push(E('rect',{x:X+4,y:Y0+4+i*(HH-8)/Nst,width:40+((i*37)%90),height:6,rx:3,fill:i>=Nst-6?TH.acc.d:TH.grey},col));}cnt.textContent=fmt(p*15000)+' lines';},lin);
    await fill;cnt.textContent='15,000 lines';
    const disk=node(sv,720,130,'e','hard-drive','full log on disk',{w:96,ls:18});
    const l1=line(sv,`M${X+160},${Y0+120} C 600,${Y0+80} 620,130 ${720-60},130`,'e',{hide:1});await A.draw(l1,400);await A.pop(disk);
    // last 2,000 lines (2/15 of the column) move into the context
    const ctx=G(sv,0,0,0);block(ctx,880,300,330,230,'a',{soft:true,r:24,depth:8});ico(ctx,'brain',915,336,26,TH.dark.a);txt(ctx,940,336,'model context',{a:'start',size:20,fill:TH.dark.a});
    await A.fade(ctx,1,300);
    const tailH=(HH-8)*2/15, ty=Y0+4+(HH-8)-tailH;
    const hl=E('rect',{x:X-4,y:ty-4,width:148,height:tailH+8,rx:10,fill:'none',stroke:TH.acc.d,'stroke-width':4},sv);hl.style.opacity=0;await A.fade(hl,1,250);
    const tl=txt(sv,X+170,ty+tailH/2,'last 2,000',{a:'start',size:20,fill:TH.dark.d});tl.style.opacity=0;await A.fade(tl,1,250);
    const tail=G(sv,0,0,1);for(let i=0;i<6;i++)E('rect',{x:X+4,y:ty+4+i*tailH/6,width:60+i*10,height:6,rx:3,fill:TH.acc.d},tail);
    await A.to(tail,{x:920-X,y:380-ty},800);
    const c2=txt(sv,1110,410,'2,000 lines',{size:22,fill:TH.dark.d});c2.style.opacity=0;await A.fade(c2,1,250);
    const path=pill(sv,1045,480,'k','folder','+ log file path',{size:16,h:38});await A.pop(path);
    const l2=line(sv,`M960,300 C 920,220 860,150 ${720+62},150`,'e',{dash:'2 12',hide:1});await A.draw(l2,500);
    const sl=pill(sv,940,215,'e','search','search later',{size:16,h:38,soft:true});await A.pop(sl);
  }});

slide({id:'steering',group:'pi',title:'Steering mid-run',
  sub:'You can type while pi is working. Two kinds of messages, two moments.',
  cap:'A steer message is injected right after the running tools finish, before the next model call. A follow-up waits until the agent is completely done.',
  async play(A){
    const X0=200,X1=1200;
    const lanes=[['you','user',100],['model','cpu',250],['tools','wrench',405]];
    lanes.forEach(([l,ic,y])=>{const g=G(sv,0,0,1);ico(g,ic,50,y,26,TH.mute);txt(g,72,y,l,{a:'start',size:20,fill:TH.mute});E('line',{x1:X0-20,y1:y,x2:X1,y2:y,stroke:TH.faint,'stroke-width':2,'stroke-dasharray':'2 8'},g);});
    const cur=E('line',{x1:X0,y1:50,x2:X0,y2:560,stroke:TH.ink,'stroke-width':2.5,opacity:.25},sv);
    const bar=(x,y,k,h=48,label)=>{const g=G(sv,0,0,1);const b=block(g,x,y-h/2,1,h,k,{r:12,depth:5,noshadow:1});const t=label?txt(g,x+14,y,label,{a:'start',size:16,fill:'#fff'}):null;if(t)t.style.opacity=0;g._b=b;g._t=t;return g;};
    const grow=(g,w)=>{const s=+g._b._top.getAttribute('width');return A.tw(w*2.6,p=>{const ww=s+(w-s)*p;g._b._top.setAttribute('width',ww);g._b._base.setAttribute('width',ww);cur.setAttribute('x1',+g._b._top.getAttribute('x')+ww);cur.setAttribute('x2',+g._b._top.getAttribute('x')+ww);if(g._t&&ww>90)g._t.style.opacity=1;},lin);};
    // model call 1
    const m1=bar(X0,250,'a',52,'call 1');await grow(m1,130);
    // parallel tools
    const tx=X0+140, gx=tx+310;
    const t1=bar(tx,365,'b',30),t2=bar(tx,405,'b',30),t3=bar(tx,445,'b',30);
    const steer=pill(sv,430,100,'c','message-square','steer: “use JWT”',{size:17,h:44});
    const tools=all(grow(t1,220),grow(t2,160),grow(t3,300));
    await A.wait(400);await A.pop(steer);
    await A.to(steer,{x:gx+110,y:170},700);
    const gate=E('line',{x1:gx,y1:140,x2:gx,y2:470,stroke:TH.acc.c,'stroke-width':3,'stroke-dasharray':'6 6'},sv);gate.style.opacity=0;A.fade(gate,1,200);
    await tools;
    const m2=bar(gx+10,250,'a',52,'call 2 sees steer');
    const tag=E('rect',{x:gx+10,y:224,width:10,height:52,rx:5,fill:TH.acc.c},sv);
    const fu=pill(sv,760,100,'e','message-square','follow-up: “add docs”',{size:17,h:44});
    const g2=grow(m2,210);
    await A.wait(250);await A.pop(fu);await g2;
    const dx=gx+10+210+50;
    const done=pill(sv,dx,250,'k','check','done',{size:16,h:40,w:96});await A.pop(done,300);
    const nx=dx+70;
    await A.to(fu,{x:nx+95,y:170},500);
    const m3=bar(nx,250,'e',52,'new run');E('rect',{x:nx,y:224,width:10,height:52,rx:5,fill:TH.dark.e},sv);await grow(m3,190);
    const l1=txt(sv,gx,520,'steer → next call',{size:19,fill:TH.dark.c});const l2=txt(sv,nx+95,520,'follow-up → after done',{size:19,fill:TH.dark.e});
    l1.style.opacity=0;l2.style.opacity=0;await A.fade(l1,1,250);await A.fade(l2,1,250);
  }});
