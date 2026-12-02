/* ===== v2: architecture intros, new visuals from the post, comparison charts =====
   A slide defined here with the same id as an earlier one replaces it. ORDER sets the running order. */

/* ---------- shared intro diagram for each harness ---------- */
async function harnessIntro(A,c){
  // left: identity + stats
  const L=G(sv,0,0,0);
  const badgeN=node(L,190,100,c.k,c.icon,null,{w:92,show:1});
  txt(L,190,186,c.name,{size:34,w:900});
  txt(L,190,218,c.tag,{size:17,fill:TH.mute,w:700});
  E('line',{x1:375,y1:30,x2:375,y2:570,stroke:TH.faint,'stroke-width':3,'stroke-dasharray':'4 10'},sv);
  await A.fade(L,1,300);
  const statEls=c.stats.map(([v,label,f],i)=>{const g=G(sv,190,295+i*92,0);const n=bignum(g,0,0,'0',{size:42,fill:TH.dark[c.k]});txt(g,0,34,label,{size:15,fill:TH.mute,w:700});return {g,n,v,f};});
  // right: architecture
  const FX=560,FW=500,FY=165,FH=375,cx=FX+FW/2;
  const fr=G(sv,0,0,0);block(fr,FX,FY,FW,FH,'c',{soft:true,r:26,depth:8});await A.fade(fr,1,300);
  // inputs
  const ins=[];
  if(c.fan){
    const g=G(sv,0,0,0);const n=30;for(let i=0;i<n;i++){const x=600+i*(420/(n-1));E('rect',{x:x-5,y:72,width:10,height:10,rx:2,fill:'#fff',stroke:TH.ink,'stroke-width':1.5},g);E('line',{x1:x,y1:84,x2:660+i*(300/(n-1)),y2:FY+40,stroke:TH.greyD,'stroke-width':1.2},g);}
    txt(g,cx,48,c.fan,{size:19});ins.push(g);await A.fade(g,1,500);
  } else {
    const xs=c.inputs.length===1?[cx]:c.inputs.map((_,i)=>FX+40+(FW-80)*(c.inputs.length===2?[.15,.72][i]:i/(c.inputs.length-1)));
    for(let i=0;i<c.inputs.length;i++){const [ic,l,opt]=c.inputs[i];const p=pill(sv,xs[i],78,'k',ic,l,Object.assign({size:17,h:44,white:true,tcol:TH.ink},opt||{}));ins.push(p);await A.pop(p,260);}
  }
  let topY=285;
  let mid=null;
  if(c.mid){
    mid=G(sv,cx+(c.midDx||0),230,0);const mw=c.midW||340;block(mid,-mw/2,-25,mw,50,'k',{white:true,r:12,depth:5,noshadow:1});txt(mid,0,0,c.mid,{size:20});
    await A.pop(mid,300);
  }
  // arrows from inputs
  const arrows=[];
  if(!c.fan){
    for(let i=0;i<ins.length;i++){const p=ins[i];const toMid=mid&&(c.direct||[]).indexOf(i)<0;const ty=toMid?203:topY-6;const tx=toMid?(mid._x+(p._x-mid._x)*.35):p._x;
      const l=line(sv,`M${p._x},102 L${tx},${ty}`,'k',{sw:3.5,hide:1});arrows.push(l);await A.draw(l,220);}
  }
  if(mid){const l=line(sv,`M${mid._x},258 L${mid._x},${topY-6}`,'k',{sw:3.5,hide:1});await A.draw(l,200);}
  // LLM + strip
  const llm=G(sv,cx,320,0);block(llm,-200,-35,400,70,'a',{r:16,depth:7});ico(llm,'cpu',-44,0,32,'#fff');txt(llm,10,0,'LLM',{size:30,fill:'#fff',w:900});
  await A.pop(llm,320);
  const strip=['Memory','Tools','Planning'].map((s,i)=>{const p=pill(sv,cx-134+i*134,390,'k',null,s,{size:16,h:36,w:124});return p;});
  for(const p of strip) await A.pop(p,180);
  // tools
  if(c.toolChips){const n=c.toolChips.length;for(let i=0;i<n;i++){const p=pill(sv,cx-(n-1)*55+i*110,452,'d',null,c.toolChips[i],{size:15,h:36,w:98,mono:1});await A.pop(p,160);}}
  if(c.toolCount){const t=txt(sv,cx,452,c.toolCount,{size:24,fill:TH.dark.d,w:900});t.style.opacity=0;await A.fade(t,1,250);}
  if(c.note){const t=txt(sv,cx,500,c.note,{size:16,fill:TH.mute,w:700});t.style.opacity=0;await A.fade(t,1,250);}
  // side parts
  if(c.left){const d=G(sv,467,330,0);[2,1,0].forEach(o=>block(d,-72+o*6,-38-o*6,144,76,'b',{r:12,depth:4,noshadow:1,soft:o>0}));txt(d,0,0,c.left[0],{size:c.left[2]||18,fill:'#fff',w:900});txt(d,0,62,c.left[1],{size:15,fill:TH.mute,w:700});
    await A.pop(d,300);
    const l1=line(sv,`M${cx-204},${c.leftBoth?306:330} L${548},${c.leftBoth?306:330}`,'k',{sw:3.5,hide:1});await A.draw(l1,200);
    if(c.leftBoth){const l2=line(sv,`M548,352 L${cx-204},352`,'k',{sw:3.5,hide:1});await A.draw(l2,200);}}
  if(c.right){const r=G(sv,1165,330,0);block(r,-82,-34,164,68,'k',{white:true,r:14,depth:5});txt(r,0,0,c.right[0],{size:c.right[3]||18,w:900});txt(r,0,56,c.right[1],{size:15,fill:TH.mute,w:700});
    await A.pop(r,300);
    const y=c.right[2]==='gw'?230:330;const x0=1083,x1=c.right[2]==='gw'?cx+172:cx+206;
    const l=c.right[2]==='out'?line(sv,`M${cx+206},330 L1081,330`,'k',{sw:3.5,hide:1}):line(sv,`M${x0},${y} L${x1},${y}`,'k',{sw:3.5,hide:1});
    if(c.right[2]==='gw'){r._y=230;place(r);}
    await A.draw(l,220);}
  // counters
  await all(...statEls.map((s,i)=>A.wait(i*120).then(()=>A.fade(s.g,1,200)).then(()=>A.count(s.n,0,s.v,900,s.f))));
  // a request flows through
  if(c.flow){const d=dot(sv,c.flow[0][0],c.flow[0][1],'b',11);d.style.opacity=1;await A.along(d,c.flow,1400);await A.press(llm);await A.fade(d,0,200);}
}
const K=v=>Math.round(v/1000)+'K', Kd=v=>(v/1000).toFixed(1)+'k', N=v=>String(Math.round(v)), M=v=>(v/1e6).toFixed(1)+'M';

slide({id:'pi-intro',title:'Meet pi',sub:'A minimal terminal coding harness: four tools, a session tree, and you can steer it mid-run.',
  cap:'pi runs in one terminal process. Its four default tools are read, write, edit and bash. Sessions are saved as a branching JSONL tree, and you can type a steer message while it works.',
  async play(A){await harnessIntro(A,{name:'pi',k:'b',icon:'logo-pi',tag:'minimal terminal coding',
    stats:[[116000,'core lines',K],[1400,'Turn 1 tokens',Kd],[4,'default tools',N]],
    inputs:[['terminal','pi "Fix auth.py"',{mono:1,white:false}]],
    toolChips:['read','write','edit','bash'],note:'surgical edits · output truncation',
    left:['JSONL tree','branching'],right:['user: “Check tests”','mid-run steer','in',15],
    flow:[[810,102],[810,285]]});}});

slide({id:'oc-intro',title:'Meet OpenCode',sub:'A client-server coding harness: many front ends, one server, one shared session.',
  cap:'Terminal, desktop and web clients all talk to one HTTP server. Sessions live in a SQLite file (opencode.db). One permission rule switches between Plan and Build.',
  async play(A){await harnessIntro(A,{name:'OpenCode',k:'c',icon:'logo-opencode',tag:'client-server coding',
    stats:[[115000,'core lines',K],[5400,'Turn 1 tokens',Kd],[12,'default tools',N]],
    inputs:[['terminal','Terminal'],['monitor','Desktop'],['globe','Web']],mid:'Server',
    toolCount:'12 default tools',note:'Code Mode · subagents',
    left:['opencode.db','SQLite',16],right:['Plan / Build','permission rule','in'],
    flow:[[1010,102],[860,203],[810,258],[810,285]]});}});

slide({id:'hermes-intro',title:'Meet Hermes',sub:'A self-improving assistant: chat apps in, skills it writes for itself, sandboxes out.',
  cap:'Hermes adds a gateway for 32 chat apps, a library of 58 skills it reads and writes, an approval model for risky actions, parallel workers and 7 sandbox backends.',
  async play(A){await harnessIntro(A,{name:'Hermes',k:'e',icon:'logo-hermes',tag:'self-improving assistant',
    stats:[[344000,'core lines',K],[13900,'Turn 1 tokens',Kd],[51,'core tools (21 default)',N]],
    inputs:[['terminal','Terminal'],['message-circle','32 chat apps']],mid:'Gateway',midW:220,midDx:110,direct:[0],
    toolCount:'51 core tools',note:'approval LLM · parallel workers',
    left:['58 skills','self-learning'],leftBoth:1,right:['7 backends','sandboxes','out'],
    flow:[[1020,102],[950,203],[920,258],[920,285]]});}});

slide({id:'claw-intro',title:'Meet OpenClaw',sub:'An always-on personal gateway: 30+ chat channels, a heartbeat, and memory that consolidates overnight.',
  cap:'Every channel enters through one gateway. A heartbeat wakes the agent every 30 minutes. Memory is flushed to daily notes and promoted to MEMORY.md overnight. Personal and group chats run in separate sessions.',
  async play(A){await harnessIntro(A,{name:'OpenClaw',k:'d',icon:'logo-openclaw',tag:'always-on gateway',
    stats:[[1600000,'core lines',M],[14200,'Turn 1 tokens',Kd],[67,'tools',N]],
    fan:'30+ chat channels',mid:'Gateway',
    toolCount:'67 tools',note:'main + group sessions',
    left:['MEMORY.md','flush · dreaming',16],right:['Heartbeat','every 30 min','gw'],
    flow:[[700,84],[760,205],[810,258],[810,285]]});}});

slide({id:'tiny-intro',title:'Meet TinyAgent',sub:'The book’s educational harness: six small Python modules, about 600 lines in all.',
  cap:'TinyAgent turns a local model into an agent with no server and no chat apps. Each module maps to a chapter of “An Illustrated Guide to AI Agents”. It is the baseline the other harnesses are compared against.',
  async play(A){
    const L=G(sv,0,0,0);node(L,190,100,'k','bot',null,{w:92,show:1});txt(L,190,186,'TinyAgent',{size:34,w:900});txt(L,190,218,'educational baseline',{size:17,fill:TH.mute,w:700});
    E('line',{x1:375,y1:30,x2:375,y2:570,stroke:TH.faint,'stroke-width':3,'stroke-dasharray':'4 10'},sv);await A.fade(L,1,300);
    const stats=[[600,'lines of Python',v=>'~'+Math.round(v)],[400,'Turn 1 tokens',v=>'~'+(v/1000).toFixed(1)+'k'],[7,'tools',N]].map(([v,l,f],i)=>{const g=G(sv,190,295+i*92,0);const n=bignum(g,0,0,'0',{size:42,fill:TH.dark.k});txt(g,0,34,l,{size:15,fill:TH.mute,w:700});return {g,n,v,f};});
    const fr=G(sv,0,0,0);block(fr,470,250,700,290,'g',{soft:true,r:26,depth:8});txt(fr,820,515,'6 core modules',{size:17,fill:TH.mute});await A.fade(fr,1,300);
    const mods=[['LLM()','cpu','a','Ch 2–3'],['Memory()','database','e','Ch 4'],['Tools()','wrench','b','Ch 5'],['Planning()','list-checks','c','Ch 6'],['Agents()','users','d','Ch 8'],['CLI()','terminal','k','Ch 10']];
    const tiles=mods.map(([n,ic,k,ch],i)=>{const x=590+(i%3)*230,y=318+Math.floor(i/3)*100;const g=G(sv,x,y,0);block(g,-100,-32,200,64,k,{r:14,depth:6});ico(g,ic,-70,0,24,'#fff');txt(g,-50,-2,n,{a:'start',size:18,fill:'#fff',mono:1});txt(g,0,48,ch,{size:13,fill:TH.mute,op:0});return g;});
    for(const t of tiles) await A.pop(t,220);
    const top=G(sv,820,120,0);block(top,-160,-38,320,76,'c',{white:true,r:18,depth:7});txt(top,0,0,'TinyAgent()',{size:28,mono:1,w:700});
    const ar=line(sv,'M820,240 L820,168','k',{sw:4,hide:1});
    await A.draw(ar,300);await A.pop(top,350);
    await all(...tiles.map((t,i)=>A.wait(i*60).then(async()=>{const c=t.cloneNode(true);c._x=t._x;c._y=t._y;c._s=1;sv.appendChild(c);await A.to(c,{x:820,y:120,s:.3,o:0},500);c.remove();})));
    await A.press(top);
    await all(...stats.map((s,i)=>A.wait(i*120).then(()=>A.fade(s.g,1,200)).then(()=>A.count(s.n,0,s.v,800,s.f))));
  }});

/* ---------- Basics additions ---------- */
slide({id:'agentloop',title:'What an agent does',sub:'A user asks, the agent acts on its environment, reads the feedback, and answers.',
  cap:'An agent is a reasoning LLM plus memory, tools and planning. It turns a query into actions on the world, uses the feedback to decide what to do next, and finally answers.',
  async play(A){
    const u=node(sv,140,300,'k','user','user',{w:96,ls:20,ly:32});
    const env=node(sv,1140,300,'k','globe','environment',{w:96,ls:20,ly:32});
    const ag=G(sv,0,0,0);block(ag,400,150,480,300,'c',{soft:true,r:26,depth:8});txt(ag,430,128,'Agent',{a:'start',size:26,w:900});
    const llm=G(ag,640,250,1);block(llm,-190,-55,380,110,'a',{r:16,depth:7});txt(llm,0,-18,'Reasoning',{size:26,fill:'#fff',w:900});txt(llm,0,18,'large language model',{size:18,fill:'#fff',w:700});
    ['Memory','Tools','Planning'].forEach((s,i)=>pill(ag,640-130+i*130,370,'k',null,s,{size:16,h:40,w:120,show:1}));
    await A.pop(u);await A.fade(ag,1,400);await A.pop(env);
    const paths={q:'M140,240 C 140,170 250,170 392,200',a:'M888,200 C 1030,170 1140,170 1140,240',f:'M1140,402 C 1140,470 1030,450 888,415',r:'M392,415 C 250,450 140,470 140,402'};
    const L={q:line(sv,paths.q,'a',{hide:1}),a:line(sv,paths.a,'b',{hide:1}),f:line(sv,paths.f,'c',{hide:1}),r:line(sv,paths.r,'e',{hide:1})};
    const lab=(x,y,t,k)=>{const e=txt(sv,x,y,t,{size:19,fill:TH.dark[k]});e.style.opacity=0;return e;};
    const T={q:lab(250,150,'query','a'),a:lab(1030,150,'action','b'),f:lab(1040,478,'feedback','c'),r:lab(240,478,'answer','e')};
    const d=dot(sv,140,240,'b',11);
    const run=async(key,ms=700)=>{const p=L[key];if(p.style.opacity!=='1'){A.fade(T[key],1,200);await A.draw(p,ms);}const len=p.getTotalLength();d.style.opacity=1;await A.tw(ms,t=>{const q=p.getPointAtLength(len*t);d._x=q.x;d._y=q.y;place(d);});};
    await run('q');await A.press(llm);
    for(let i=0;i<2;i++){await run('a');await A.press(env);await run('f');await A.press(llm);}
    await run('r');await A.press(u);d.style.opacity=0;
  }});

slide({id:'modelharness',title:'Model + harness = agent',sub:'The model weights reason. The harness is the software around them.',
  cap:'Plug any reasoning LLM into a harness that adds memory (sessions), tools (sandboxes) and planning (the agent loop). Same model weights plus different harness software gives a different agent.',
  async play(A){
    const w=G(sv,190,280,0);block(w,-140,-60,280,120,'a',{r:18,depth:8});txt(w,0,-18,'Reasoning',{size:26,fill:'#fff',w:900});txt(w,0,20,'LLM',{size:24,fill:'#fff',w:800});
    const wl=txt(sv,190,170,'model weights',{size:20,fill:TH.mute});wl.style.opacity=0;
    await A.pop(w);await A.fade(wl,1,200);
    const plus=txt(sv,375,280,'+',{size:56,w:900});plus.style.opacity=0;await A.fade(plus,1,200);
    const h=G(sv,0,0,0);block(h,420,140,400,300,'c',{soft:true,r:24,depth:8});txt(h,620,118,'agent harness',{size:20,fill:TH.mute});
    E('rect',{x:450,y:165,width:340,height:90,rx:14,fill:'#fff',stroke:TH.greyD,'stroke-width':2.5,'stroke-dasharray':'8 7'},h);const slot=txt(h,620,210,'plug in any LLM',{size:18,fill:TH.mute,w:700});
    const parts=[['Memory','sessions','database'],['Tools','sandboxes','wrench'],['Planning','agent loop','refresh-cw']];
    parts.forEach(([a,b,ic],i)=>{const x=450+i*116;block(h,x,285,104,120,'k',{r:12,depth:5,noshadow:1});ico(h,ic,x+52,318,24,'#fff');txt(h,x+52,352,a,{size:16,fill:'#fff'});txt(h,x+52,378,b,{size:13,fill:'#C9D2E3',w:700});});
    await A.fade(h,1,400);
    const eq=txt(sv,860,280,'=',{size:56,w:900});eq.style.opacity=0;
    const c=w.cloneNode(true);c._x=190;c._y=280;c._s=1;sv.appendChild(c);
    await A.to(c,{x:620,y:210,s:.75},800);slot.style.opacity=0;
    await A.fade(eq,1,200);
    const ag=G(sv,0,0,0);block(ag,900,140,340,300,'c',{soft:true,r:24,depth:8});txt(ag,1070,118,'agent',{size:20,fill:TH.mute});
    const al=G(ag,1070,230,1);block(al,-140,-55,280,110,'a',{r:16,depth:7});txt(al,0,-16,'Reasoning',{size:24,fill:'#fff',w:900});txt(al,0,18,'LLM',{size:20,fill:'#fff'});
    ['Memory','Tools','Planning'].forEach((s,i)=>pill(ag,1070-104+i*104,360,'k',null,s,{size:14,h:36,w:98,show:1}));
    await A.pop(ag,450);
    const tag=pill(sv,640,530,'k',null,'same weights + different harness = different agent',{size:18,h:48});await A.pop(tag);
  }});

slide({id:'sizes',title:'How big is each harness?',sub:'Areas drawn to scale: solid square = core harness, dashed = full repository.',
  cap:'Counted as non-blank source lines, excluding tests, docs, examples and generated code. From ~600 lines in TinyAgent to 1.6M core lines (4.9M in the repo) in OpenClaw.',
  async play(A){
    const k=300/Math.sqrt(4.9e6), base=440;
    const H=[['TinyAgent','k',600,600,100],['pi','b',116e3,176e3,270],['OpenCode','c',115e3,385e3,440],['Hermes','e',344e3,1.3e6,650],['OpenClaw','d',1.6e6,4.9e6,1010]];
    for(const [n,c,core,repo,x] of H){
      const sc=Math.max(5,k*Math.sqrt(core)), sr=k*Math.sqrt(repo);
      const rg=E('rect',{x:x-sr/2,y:base-sr,width:sr,height:sr,fill:'#fff',stroke:TH.greyD,'stroke-width':2,'stroke-dasharray':'6 6',opacity:0},sv);
      const g=G(sv,x,base,0);const b=block(g,-sc/2,-sc,sc,sc,c,{r:Math.min(16,sc/5),depth:Math.max(2,Math.min(8,sc/12)),noshadow:sc<20});
      const lab=G(sv,x,0,0);const hw=n.length*6.4;txt(lab,17,base+40,n,{size:21});ico(lab,{pi:'logo-pi',OpenCode:'logo-opencode',Hermes:'logo-hermes',OpenClaw:'logo-openclaw'}[n]||'bot',-hw-6,base+39,26,TH.dark[c]);const cn=txt(lab,0,base+70,'0',{size:18,fill:TH.dark[c]});txt(lab,0,base+96,repo>core?'('+(repo>=1e6?M(repo):K(repo))+' repo)':'(educational)',{size:15,fill:TH.mute,w:700});
      g._s=.01;place(g);g.style.opacity=1;A.fade(lab,1,200);
      await all(A.to(g,{s:1},700,outBack),A.count(cn,0,core,700,v=>(core>=1e6?M(v):core>=1e4?K(v):'~'+N(v))+(core>=1e4?' core':' lines')));
      await A.fade(rg,1,300);
    }
    const note=txt(sv,100,base-32,'just a dot',{size:16,fill:TH.mute});note.style.opacity=0;await A.fade(note,1,300);
  }});

slide({id:'layers',title:'A coding core, plus an assistant layer',sub:'All four share the coding core. Hermes and OpenClaw add a personal-assistant layer on top.',
  cap:'Coding: an AGENTS.md file, read, edit and bash tools, and a test runner. Personal assistant: chat channels, a USER.md about you, and schedules that wake the agent up.',
  async play(A){
    const H=[['pi','b','logo-pi','minimal CLI'],['OpenCode','c','logo-opencode','CLI, desktop, web'],['Hermes','e','logo-hermes','CLI + gateway'],['OpenClaw','d','logo-openclaw','always-on gateway']];
    const xs=[200,490,780,1070];
    const ns=H.map(([n,k,ic,s],i)=>{const g=node(sv,xs[i],270,k,ic,n,{w:84,ls:21,ly:30,sub:s});return g;});
    for(const n of ns) await A.pop(n,250);
    const cg=G(sv,0,0,0);block(cg,60,450,1160,120,'c',{soft:true,r:24,depth:8});txt(cg,640,478,'Coding · shared by all four',{size:19,fill:TH.dark.c});
    [['AGENTS.md','b',true],['read','d'],['edit','d'],['bash','d'],['$ pytest','k']].forEach(([t,k,soft],i)=>pill(cg,330+i*155,528,k,null,t,{size:16,h:40,w:140,mono:1,show:1}));
    cg._y=40;place(cg);await A.to(cg,{y:0,o:1},500,outBack);
    for(const x of xs){const l=line(sv,`M${x},388 L${x},444`,'k',{sw:3.5,hide:1});A.draw(l,250);}await A.wait(300);
    const pa=G(sv,0,0,0);block(pa,640,40,560,120,'b',{soft:true,r:24,depth:8});txt(pa,920,68,'Personal assistant',{size:19,fill:TH.dark.b});
    [['message-circle','chat channels'],['user','USER.md'],['calendar','schedules']].forEach(([ic,t],i)=>pill(pa,740+i*180,118,'b',ic,t,{size:15,h:40,w:166,show:1}));
    pa._y=-40;place(pa);await A.to(pa,{y:0,o:1},500,outBack);
    for(const x of [780,1070]){const l=line(sv,`M${x},170 L${x},220`,'b',{sw:3.5,hide:1});await A.draw(l,250);}
    const f=txt(sv,345,100,'focused purely on code',{size:19,fill:TH.mute});f.style.opacity=0;await A.fade(f,1,300);
  }});

/* ---------- TinyAgent: the five-stage runtime loop ---------- */
slide({id:'tinystages',title:'One loop, five stages',sub:'What actually happens inside TinyAgent when you ask it to fix auth.py.',
  cap:'Build the prompt from system text, memory and tool schemas. The LLM reasons, calls a tool, and the call and its result are added to memory. Then the loop starts again.',
  async play(A){
    const S=[['Build context','k',true],['LLM','a'],['Reasoning','c'],['Tool call','d'],['Add to memory','b']];
    const ys=[120,205,290,375,460];
    const req=pill(sv,270,40,'k','user','“Fix auth.py”',{size:17,h:42,soft:true,tcol:TH.ink});await A.pop(req);
    const st=S.map(([t,k,w],i)=>{const g=G(sv,270,ys[i],0);block(g,-150,-30,300,60,k,{r:14,depth:6,white:w});txt(g,0,0,t,{size:20,fill:w?TH.ink:'#fff'});return g;});
    for(const g of st) await A.pop(g,200);
    for(let i=0;i<4;i++){const l=line(sv,`M270,${ys[i]+36} L270,${ys[i+1]-36}`,'k',{sw:3,hide:1});A.draw(l,150);}
    const back=line(sv,`M120,${ys[4]} L80,${ys[4]} L80,${ys[0]} L114,${ys[0]}`,'k',{sw:3.5,hide:1});
    const l0=line(sv,`M270,62 L270,84`,'k',{sw:3,hide:1});await A.draw(l0,150);await A.draw(back,500);
    const conn=y=>{const l=E('line',{x1:426,y1:y,x2:500,y2:y,stroke:TH.greyD,'stroke-width':2.5,'stroke-dasharray':'3 6'},sv);l.style.opacity=0;return l;};
    const hi=async(i)=>{await A.press(st[i]);};
    // stage 1: prompt
    await hi(0);const c1=conn(ys[0]);A.fade(c1,1,200);
    const pr=G(sv,0,0,0);E('rect',{x:510,y:ys[0]-48,width:700,height:96,rx:14,fill:'#fff',stroke:TH.greyD,'stroke-width':2,'stroke-dasharray':'6 6'},pr);
    [['System','g'],['Memory','b'],['Tools','d']].forEach(([t,k],i)=>pill(pr,580+i*120,ys[0]-18,k,null,t,{size:15,h:32,w:108,show:1,soft:k==='g'}));
    pill(pr,575,ys[0]+22,'d',null,'user',{size:14,h:30,w:70,show:1,soft:true});txt(pr,630,ys[0]+22,'Fix auth.py',{a:'start',size:17,mono:1,w:700});
    const pt=pill(pr,1150,ys[0]-30,'k',null,'prompt',{size:14,h:28,w:80,show:1});
    await A.fade(pr,1,300);
    await hi(1);
    // stage 3: think
    await hi(2);const c3=conn(ys[2]);A.fade(c3,1,200);
    const th=G(sv,0,0,0);block(th,510,ys[2]-26,560,52,'c',{white:true,r:14,depth:5,noshadow:1});txt(th,530,ys[2],'<think> Run pytest on auth.py </think>',{a:'start',size:17,mono:1,fill:TH.dark.c,w:700});
    await A.fade(th,1,300);
    // stage 4: tool call -> terminal
    await hi(3);const c4=conn(ys[3]);A.fade(c4,1,200);
    const tc=pill(sv,610,ys[3],'d',null,'bash("pytest")',{size:16,h:42,w:190,mono:1});await A.pop(tc,250);
    const ar=line(sv,`M710,${ys[3]} L760,${ys[3]}`,'k',{sw:3,hide:1});await A.draw(ar,150);
    const term=G(sv,0,0,0);block(term,770,ys[3]-36,300,72,'k',{r:12,depth:5,noshadow:1});txt(term,790,ys[3]-14,'pytest',{a:'start',size:16,mono:1,fill:'#8FB8F5'});const fail=txt(term,790,ys[3]+14,'FAIL  auth.py:42',{a:'start',size:16,mono:1,fill:'#fff'});
    await A.fade(term,1,250);
    // stage 5: memory rows
    await hi(4);const c5=conn(ys[4]);A.fade(c5,1,200);
    const mem=G(sv,0,0,0);block(mem,510,ys[4]-42,700,84,'b',{soft:true,r:14,depth:5,noshadow:1});
    txt(mem,530,ys[4]-18,'{ role: assistant, tool_calls: bash("pytest") }',{a:'start',size:15,mono:1,fill:TH.dark.b,w:700});
    txt(mem,530,ys[4]+16,'{ role: tool, content: "FAIL auth.py:42" }',{a:'start',size:15,mono:1,fill:TH.dark.b,w:700});
    await A.fade(mem,1,300);
    // loop back
    const d=dot(sv,120,ys[4],'b',10);d.style.opacity=1;await A.along(d,[[120,ys[4]],[80,ys[4]],[80,ys[0]],[120,ys[0]]],900);await A.fade(d,0,150);await A.press(st[0]);
  }});

/* ---------- pi: steering, matched to the post's example ---------- */
slide({id:'steering',title:'Steering mid-run',sub:'You can type while pi is working. Two kinds of messages, two moments.',
  cap:'Tools run in parallel. A steer message is injected right before the next LLM call, so the model sees it immediately. A follow-up waits until the turn is finished, then starts the next one.',
  async play(A){
    const llm=(x,y)=>{const g=G(sv,x,y,0);block(g,-60,-30,120,60,'a',{r:14,depth:6});txt(g,0,0,'LLM',{size:22,fill:'#fff',w:900});return g;};
    const l1=llm(110,330);await A.pop(l1);
    const t1=pill(sv,370,270,'d',null,'read("auth.py")',{size:15,h:42,w:200,mono:1}), t2=pill(sv,370,390,'d',null,'bash("pytest")',{size:15,h:42,w:200,mono:1});
    const b1=line(sv,'M172,330 C 220,330 220,270 262,270','k',{sw:3.5,hide:1}),b2=line(sv,'M172,330 C 220,330 220,390 262,390','k',{sw:3.5,hide:1});
    await all(A.draw(b1,250),A.draw(b2,250));await all(A.pop(t1,250),A.pop(t2,250));
    const par=txt(sv,370,450,'run in parallel',{size:16,fill:TH.mute});
    // progress fill on both tool calls
    const prog=[t1,t2].map(t=>{const r=E('rect',{x:t._x-100,y:t._y+14,width:0,height:5,rx:2,fill:'#fff',opacity:.8},sv);return r;});
    const work=all(A.attr(prog[0],{width:200},1600,lin),A.attr(prog[1],{width:200},2200,lin));
    const steer=pill(sv,560,110,'c','user','Check token.py',{size:16,h:42});
    await A.wait(500);await A.pop(steer);const st=txt(sv,560,72,'① steer',{size:17,fill:TH.dark.c});
    const j=G(sv,560,330,0);E('circle',{cx:0,cy:0,r:9,fill:TH.ink},j);
    const m1=line(sv,'M478,270 C 530,270 530,330 548,330','k',{sw:3.5,noarrow:1,hide:1}),m2=line(sv,'M478,390 C 530,390 530,330 548,330','k',{sw:3.5,noarrow:1,hide:1});
    const sd=line(sv,'M560,134 L560,316','c',{sw:3.5,dash:'6 8',hide:1});await A.draw(sd,400);
    const wait=txt(sv,600,230,'waits for the tools…',{a:'start',size:15,fill:TH.dark.c});
    await work;await all(A.draw(m1,200),A.draw(m2,200));await A.pop(j,200);wait.textContent='injected right before the next LLM call';
    const l2=llm(700,330);const a2=line(sv,'M570,330 L632,330','k',{sw:3.5,hide:1});await A.draw(a2,200);await A.pop(l2);
    const tag=E('rect',{x:640,y:300,width:10,height:60,rx:5,fill:TH.acc.c},sv);
    const fx=pill(sv,890,330,'e',null,'Fixed auth.py',{size:16,h:44,w:170});const a3=line(sv,'M766,330 L800,330','k',{sw:3.5,hide:1});await A.draw(a3,150);await A.pop(fx);
    const div=E('line',{x1:1010,y1:60,x2:1010,y2:520,stroke:TH.greyD,'stroke-width':2.5,'stroke-dasharray':'5 8'},sv);
    txt(sv,560,520,'active turn',{size:17,fill:TH.mute});txt(sv,1130,520,'next turn',{size:17,fill:TH.mute});
    const fu=pill(sv,1130,150,'b','user','Run lint',{size:16,h:42});await A.pop(fu);txt(sv,1130,108,'② follow-up',{size:17,fill:TH.dark.b});
    const fl=txt(sv,1130,392,'waits until the turn ends',{size:14,fill:TH.dark.b});
    const a4=line(sv,'M977,330 L1062,330','k',{sw:3.5,hide:1});await A.draw(a4,250);
    const l3=llm(1130,330);const fd=line(sv,'M1130,174 L1130,294','b',{sw:3.5,hide:1});await A.draw(fd,300);await A.pop(l3);
  }});

/* ---------- OpenClaw: heartbeat as a pulse chart ---------- */
slide({id:'heartbeat',title:'A heartbeat every 30 minutes',sub:'OpenClaw wakes itself up, reads its checklist and stays quiet unless something matters.',
  cap:'A cron job runs at a fixed time (the 08:00 email summary). The heartbeat reads HEARTBEAT.md every 30 minutes and answers NO_REPLY until an event crosses the notify threshold.',
  async play(A){
    const hb=doc(sv,170,240,250,170,'d','HEARTBEAT.md',{icon:'heart-pulse',nsize:16,mono:1});await A.pop(hb);
    await docLine(A,hb,'d','Flag urgent emails',{size:15});await docLine(A,hb,'d','Skip routine mail',{size:15});
    const rd=txt(sv,170,120,'read every 30 min',{size:16,fill:TH.mute});
    const X0=360,X1=1220,t0=7*60+40,t1=9*60+50,tx=m=>X0+(m-t0)*(X1-X0)/(t1-t0);
    const BASE=440,TH_Y=290;
    const ch=G(sv,0,0,0);
    E('rect',{x:X0,y:TH_Y,width:X1-X0,height:BASE+30-TH_Y,fill:TH.light.g},ch);
    E('line',{x1:X0,y1:TH_Y,x2:X1,y2:TH_Y,stroke:TH.greyD,'stroke-width':2.5,'stroke-dasharray':'8 7'},ch);
    txt(ch,X0+250,TH_Y-16,'notify threshold',{size:16,fill:TH.mute});txt(ch,X0+250,TH_Y+24,'quiet zone',{size:15,fill:TH.greyD});
    E('line',{x1:X0,y1:BASE+30,x2:X1,y2:BASE+30,stroke:TH.ink,'stroke-width':3},ch);
    for(const m of [480,510,540,570]){E('line',{x1:tx(m),y1:BASE+30,x2:tx(m),y2:BASE+40,stroke:TH.ink,'stroke-width':3},ch);txt(ch,tx(m),BASE+62,`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`,{size:17,mono:1,w:700});}
    await A.fade(ch,1,300);
    const spike=(m,c,h)=>{const d=m-c;if(d<-3||d>3)return 0;if(d<-1)return (d+3)*6;if(d<0)return 12+(d+1)*(h-12);if(d<1)return h*(1-d)-(d)*20;return -20*(3-d)/2;};
    const y=m=>BASE-spike(m,510,70)-spike(m,540,70)-spike(m,570,230);
    const path=E('path',{d:'',fill:'none',stroke:TH.ink,'stroke-width':4,'stroke-linejoin':'round'},sv);
    const clk=G(sv,X1-140,60,0);ico(clk,'clock',-70,0,28,TH.ink);const ct=txt(clk,-46,0,'07:40',{a:'start',size:34,w:900,mono:1});await A.fade(clk,1,200);
    let now=t0;const pts=[];
    const adv=async m=>{const a=now;await A.tw((m-a)*38,p=>{const v=a+(m-a)*p;for(let t=pts.length?pts[pts.length-1][0]+.25:t0;t<=v;t+=.25)pts.push([t,y(t)]);path.setAttribute('d','M'+pts.map(([t,yy])=>tx(t)+','+yy).join(' L'));ct.textContent=`${String(Math.floor(v/60)).padStart(2,'0')}:${String(Math.floor(v%60)).padStart(2,'0')}`;},lin);now=m;};
    await adv(480);
    const cl=E('line',{x1:tx(480),y1:180,x2:tx(480),y2:BASE+30,stroke:TH.ink,'stroke-width':2.5,'stroke-dasharray':'4 6'},sv);
    const es=pill(sv,tx(480),160,'e','mail','email summary',{size:15,h:40});await A.pop(es,300);const cr=txt(sv,tx(480),BASE+88,'cron',{size:15,fill:TH.mute});
    await adv(512);const n1=txt(sv,tx(510),BASE-95,'NO_REPLY',{size:15,mono:1,fill:TH.greyD,w:700});
    await adv(542);const n2=txt(sv,tx(540),BASE-95,'NO_REPLY',{size:15,mono:1,fill:TH.greyD,w:700});
    const em=pill(sv,tx(556),200,'d','mail','urgent email',{size:14,h:34,soft:true});await A.pop(em,250);await A.fade(em,0,300);
    await adv(572);
    const o=E('circle',{cx:tx(570),cy:y(570),r:9,fill:'#fff',stroke:TH.ink,'stroke-width':3},sv);
    const al=pill(sv,tx(570),130,'d','bell','alert sent to you',{size:16,h:44});await A.pop(al,300);
    await adv(590);
  }});

/* ---------- OpenClaw: what happens to one fact, day to night to next day ---------- */
slide({id:'dream',title:'Flush, dream, remember',sub:'Follow two notes from a busy day through the night into tomorrow’s session.',
  cap:'Before compaction, a silent turn flushes important facts to memory/daily.md. Overnight, dreaming runs Light, Deep and REM passes: noise is pruned, and what matters is promoted to MEMORY.md, which is loaded at the next boot.',
  async play(A){
    const lanes=[['active context',170,'ink'],['memory/daily.md',305,'mono'],['MEMORY.md',440,'mono']];
    const bg=G(sv,0,0,0);
    E('rect',{x:600,y:110,width:380,height:400,rx:18,fill:TH.light.e},bg);
    ['Light','Deep','REM'].forEach((t,i)=>{const x=660+i*130;E('line',{x1:x,y1:140,x2:x,y2:490,stroke:'#fff','stroke-width':4},bg);txt(bg,x,130,`${i+1} ${t}`,{size:17,fill:TH.dark.e});});
    lanes.forEach(([t,y,s])=>{E('line',{x1:250,y1:y,x2:1240,y2:y,stroke:TH.faint,'stroke-width':3},bg);txt(bg,40,y,t,{a:'start',size:17,mono:s==='mono',w:800});});
    [['daily sessions',410],['overnight dreaming',790],['next session',1110]].forEach(([t,x])=>txt(bg,x,60,t,{size:20}));
    ico(bg,'moon',790,90,0,TH.dark.e);
    await A.fade(bg,1,400);
    const mk=(k)=>{const g=G(sv,0,0,0);E('circle',{cx:0,cy:0,r:12,fill:TH.acc[k],stroke:'#fff','stroke-width':3},g);return g;};
    // fact 1: prefers pytest
    const f=pill(sv,330,128,'b',null,'“Prefers pytest”',{size:16,h:38,soft:true,tcol:TH.ink});await A.pop(f,250);
    const pth=E('path',{d:'',fill:'none',stroke:TH.ink,'stroke-width':4,'stroke-linejoin':'round','stroke-linecap':'round'},sv);
    const d=mk('b');d.style.opacity=1;
    const route=[[280,170],[470,170],[530,305],[820,305],[920,440],[1040,440],[1100,170],[1230,170]];
    const draw=async(from,to,ms,label)=>{const pts=route.slice(0,from+1);await A.tw(ms,p=>{const a=route[from],b=route[to];const x=a[0]+(b[0]-a[0])*p,y=a[1]+(b[1]-a[1])*p;d._x=x;d._y=y;place(d);pth.setAttribute('d','M'+pts.concat([[x,y]]).map(q=>q.join(',')).join(' L'));},lin);};
    // fact 2: CI check log (noise) starts in daily notes
    const g2=mk('g');g2._x=280;g2._y=305;place(g2);g2.style.opacity=1;
    const nl=txt(sv,330,272,'CI check log',{size:15,fill:TH.mute});
    const p2=E('path',{d:'M280,305',fill:'none',stroke:TH.greyD,'stroke-width':3,'stroke-dasharray':'6 7'},sv);
    await draw(0,1,700);
    const fl=txt(sv,535,240,'flush',{size:17,fill:TH.dark.b});
    await draw(1,2,500);await draw(2,3,900);
    await A.tw(900,p=>{const x=280+(790-280)*p;g2._x=x;place(g2);p2.setAttribute('d',`M280,305 L${x},305`);},lin);
    const x=badge(sv,790,305,'g','x',{r:16});g2.style.opacity=0;await A.pop(x,250);const pr=txt(sv,790,342,'pruned',{size:15,fill:TH.mute});
    await draw(3,4,500);
    const pm=pill(sv,920,505,'e','sparkles','promoted to MEMORY.md',{size:15,h:38});await A.pop(pm,300);
    await draw(4,5,500);await draw(5,6,500);
    const lb=txt(sv,1160,130,'loaded at boot',{size:17,fill:TH.dark.b});
    await draw(6,7,500);
  }});

/* ---------- Compare ---------- */
slide({id:'cmp-context',title:'Tokens spent before you type',sub:'Turn 1 starting context: system prompt, rules and files versus tool schemas.',
  cap:'Hermes and OpenClaw start at about the same size for opposite reasons. Hermes pays mostly for 21 tool schemas; OpenClaw exposes only 7 core tools but loads workspace files like SOUL.md and MEMORY.md.',
  async play(A){
    const X0=280,W=780,px=W/15000;
    const R=[['TinyAgent','k',400,null,'~0.4k','7 tools'],['pi','b',1400,null,'~1.4k','4 tools'],['OpenCode','c',[2100,3300],null,'~5.4k','12 tools'],['Hermes','e',[4000,9900],null,'~13.9k','21 tools'],['OpenClaw','d',[10500,3700],null,'~14.2k','files + 7 tools']];
    const lg=G(sv,0,0,0);E('rect',{x:X0,y:28,width:22,height:22,rx:5,fill:TH.acc.b},lg);txt(lg,X0+32,39,'system prompt, rules, files',{a:'start',size:16});E('rect',{x:X0+300,y:28,width:22,height:22,rx:5,fill:TH.acc.d},lg);txt(lg,X0+332,39,'tool schemas',{a:'start',size:16});E('rect',{x:X0+480,y:28,width:22,height:22,rx:5,fill:TH.grey},lg);txt(lg,X0+512,39,'total only',{a:'start',size:16});
    await A.fade(lg,1,250);
    const ax=G(sv,0,0,0);for(const v of [0,5000,10000,15000]){E('line',{x1:X0+v*px,y1:90,x2:X0+v*px,y2:540,stroke:TH.faint,'stroke-width':2,'stroke-dasharray':'3 7'},ax);txt(ax,X0+v*px,565,v/1000+'k',{size:16,fill:TH.mute});}
    await A.fade(ax,1,250);
    for(let i=0;i<R.length;i++){
      const [n,k,v,,tot,note]=R[i];const y=120+i*92;
      const lab=G(sv,0,0,0);node(lab,70,y,k,['bot','logo-pi','logo-opencode','logo-hermes','logo-openclaw'][i],null,{w:50,show:1});txt(lab,108,y,n,{a:'start',size:20});await A.fade(lab,1,150);
      const segs=Array.isArray(v)?[[v[0],'b'],[v[1],'d']]:[[v,'g']];
      let x=X0;
      for(const [val,c] of segs){const r=E('rect',{x,y:y-24,width:0,height:48,rx:8,fill:TH.acc[c]},sv);const w=val*px;await A.attr(r,{width:w-3},Math.max(250,w*2.2));
        if(w>70&&c!=='g'){const t=txt(sv,x+w/2,y,(val/1000).toFixed(1)+'k',{size:16,fill:'#fff'});}x+=w;}
      const t=txt(sv,x+16,y,tot,{a:'start',size:20,w:900});const t2=txt(sv,x+16+tot.length*12+12,y,'('+note+')',{a:'start',size:16,fill:TH.mute,w:700});
    }
    const hl=pill(sv,X0+9900*px/2+4000*px,200,'d',null,'Hermes: 2.5× prompt in tool schemas',{size:15,h:36,soft:true});
  }});

slide({id:'cmp-compact',title:'When each harness compacts',sub:'On a 200k-token window: older turns get summarized, recent turns are kept.',
  cap:'TinyAgent never compacts and grows until it hits the 200k limit. pi compacts at 184k (keeps 20k), OpenCode at 180k (15k), Hermes earliest at 150k (10k), OpenClaw at 180k (20k), flushing memory first.',
  async play(A){
    const X0=280,W=800,px=W/200;
    const R=[['TinyAgent','k',null,null,'no compaction'],['pi','b',164,20,'compacts at 184k'],['OpenCode','c',165,15,'compacts at 180k'],['Hermes','e',140,10,'compacts at 150k'],['OpenClaw','d',160,20,'compacts at 180k']];
    const lg=G(sv,0,0,0);E('rect',{x:X0,y:28,width:22,height:22,rx:5,fill:TH.acc.b},lg);txt(lg,X0+32,39,'older turns (summarized)',{a:'start',size:16});E('rect',{x:X0+270,y:28,width:22,height:22,rx:5,fill:TH.acc.c},lg);txt(lg,X0+302,39,'recent turns (kept)',{a:'start',size:16});
    await A.fade(lg,1,250);
    const ax=G(sv,0,0,0);for(const v of [0,50,100,150,200]){E('line',{x1:X0+v*px,y1:90,x2:X0+v*px,y2:540,stroke:TH.faint,'stroke-width':2,'stroke-dasharray':'3 7'},ax);txt(ax,X0+v*px,565,v+'k',{size:16,fill:TH.mute});}
    await A.fade(ax,1,250);
    const rows=R.map(([n,k,o,r,note],i)=>{const y=120+i*92;const lab=G(sv,0,0,1);node(lab,70,y,k,['bot','logo-pi','logo-opencode','logo-hermes','logo-openclaw'][i],null,{w:50,show:1});txt(lab,108,y,n,{a:'start',size:20});
      E('rect',{x:X0,y:y-24,width:W,height:48,rx:8,fill:'#fff',stroke:TH.grey,'stroke-width':2,'stroke-dasharray':'6 6'},sv);
      const bar=E('rect',{x:X0,y:y-24,width:0,height:48,rx:8,fill:TH.acc.g},sv);return {y,o,r,note,bar,k};});
    // all bars fill together
    await A.tw(1800,p=>rows.forEach(R=>{const lim=R.o==null?200:R.o+R.r;R.bar.setAttribute('width',Math.min(lim,200*p)*px);}),lin);
    for(const R of rows){
      if(R.o==null){R.bar.setAttribute('fill',TH.acc.d);const t=txt(sv,X0+W/2,R.y,'grows until the 200k limit',{size:16,fill:'#fff'});const n=txt(sv,X0+W+16,R.y,R.note,{a:'start',size:17,fill:TH.dark.d});continue;}
      const lim=R.o+R.r;const mark=E('line',{x1:X0+lim*px,y1:R.y-34,x2:X0+lim*px,y2:R.y+34,stroke:TH.acc.d,'stroke-width':3.5},sv);
      R.bar.setAttribute('fill',TH.acc.b);
      const kept=E('rect',{x:X0+R.o*px,y:R.y-24,width:0,height:48,rx:6,fill:TH.acc.c},sv);await A.attr(kept,{width:R.r*px},300);
      txt(sv,X0+R.o*px/2,R.y,R.o+'k',{size:17,fill:'#fff'});
      const kt=txt(sv,X0+R.o*px+R.r*px/2,R.r>=15?R.y:R.y-38,R.r+'k',{size:15,fill:R.r>=15?'#fff':TH.dark.c});
      const n=txt(sv,X0+W+16,R.y,R.note,{a:'start',size:17});
      if(R.k==='d'){const f=txt(sv,X0+lim*px,R.y-44,'flush',{size:14,fill:TH.dark.d});}
    }
  }});

slide({id:'cmp-memory',title:'Where memory lives',sub:'Session store, durable files and cross-session recall for each harness.',
  cap:'TinyAgent forgets on exit. pi and OpenCode keep sessions and read a human-written AGENTS.md. Hermes writes its own USER.md, MEMORY.md and skills. OpenClaw adds daily notes, MEMORY.md, hybrid search and dreaming.',
  async play(A){
    const cols=[['Session store',470],['Durable files',800],['Cross-session recall',1110]];
    const hdr=G(sv,0,0,0);cols.forEach(([t,x])=>txt(hdr,x,40,t,{size:21}));E('line',{x1:640,y1:70,x2:640,y2:575,stroke:TH.faint,'stroke-width':3,'stroke-dasharray':'4 9'},hdr);E('line',{x1:960,y1:70,x2:960,y2:575,stroke:TH.faint,'stroke-width':3,'stroke-dasharray':'4 9'},hdr);
    await A.fade(hdr,1,250);
    const R=[['TinyAgent','k','bot',[['RAM list []','g',1]],[['none · lost on exit','g',1]],'none'],
      ['pi','b','logo-pi',[['session.jsonl ⑂','b']],[['AGENTS.md (human)','g',1]],'manual /tree resume'],
      ['OpenCode','c','logo-opencode',[['opencode.db','c']],[['AGENTS.md (human)','g',1]],'shared CLI · web · app'],
      ['Hermes','e','logo-hermes',[['state.db','e']],[['USER.md','b'],['MEMORY.md','b'],['SKILL.md','e']],'agent-written + learned'],
      ['OpenClaw','d','logo-openclaw',[['SQLite + 180k flush','d']],[['daily.md → MEMORY.md','b']],'vector + BM25 + dreaming']];
    for(let i=0;i<R.length;i++){const [n,k,ic,ss,df,rc]=R[i];const y=115+i*96;
      const lab=G(sv,0,0,0);node(lab,70,y,k,ic,null,{w:50,show:1});txt(lab,108,y,n,{a:'start',size:20});await A.fade(lab,1,150);
      for(const [t,c,soft] of ss){const p=pill(sv,470,y,c,null,t,{size:15,h:40,w:250,mono:1,soft:!!soft,tcol:TH.mute});await A.pop(p,200);}
      const n2=df.length;for(let j=0;j<n2;j++){const [t,c,soft]=df[j];const w=n2>1?96:270;const x=n2>1?800+(j-1)*104:800;const p=pill(sv,x,y,c,null,t,{size:n2>1?12:15,h:40,w,mono:1,soft:!!soft,tcol:TH.mute});await A.pop(p,180);}
      const t=txt(sv,1110,y,rc,{size:16,w:i>=3?900:700,fill:i>=3?TH.ink:TH.mute});t.style.opacity=0;await A.fade(t,1,200);
    }
  }});

slide({id:'cmp-fit',title:'Which harness for what?',sub:'Best fit and the main trade-off of each.',
  cap:'No harness wins everywhere. TinyAgent teaches, pi stays minimal, OpenCode serves many front ends, Hermes learns, OpenClaw never sleeps. Each pays for it somewhere.',
  async play(A){
    const R=[['TinyAgent','k','bot','learning ReAct from scratch','no compaction, truncation or persistence'],
      ['pi','b','logo-pi','fast, minimal terminal coding','single process, no permission gate'],
      ['OpenCode','c','logo-opencode','multi-surface coding, Code Mode, subagents','heavier server, bigger Turn 1 than pi'],
      ['Hermes','e','logo-hermes','self-improving assistant with skills','largest tool-schema cost (~9.9k tokens)'],
      ['OpenClaw','d','logo-openclaw','always on across 30+ apps, dreaming','largest repo (4.9M lines)']];
    const hdr=G(sv,0,0,0);txt(hdr,560,36,'best fit',{size:19,fill:TH.dark.c});txt(hdr,1010,36,'main trade-off',{size:19,fill:TH.dark.d});await A.fade(hdr,1,200);
    for(let i=0;i<R.length;i++){const [n,k,ic,good,bad]=R[i];const y=100+i*100;
      const lab=G(sv,0,0,0);node(lab,70,y,k,ic,null,{w:56,show:1});txt(lab,112,y,n,{a:'start',size:21});await A.fade(lab,1,150);
      const g=G(sv,0,0,0);block(g,320,y-30,470,60,'c',{soft:true,r:14,depth:5,noshadow:1});ico(g,'circle-check',348,y,24,TH.dark.c);txt(g,372,y,good,{a:'start',size:16,fill:TH.dark.c});await A.fade(g,1,200);
      const b=G(sv,0,0,0);block(b,810,y-30,420,60,'d',{soft:true,r:14,depth:5,noshadow:1});ico(b,'triangle-alert',838,y,22,TH.dark.d);txt(b,862,y,bad,{a:'start',size:15,fill:TH.dark.d});await A.fade(b,1,200);
    }
  }});

slide({id:'anatomy',title:'The complete anatomy',sub:'The LLM sits in the middle, unchanged. Everything around it is the harness.',
  cap:'Interfaces feed the loop, multi-agent setups pass tasks and summaries, memory holds sessions and skills, tools make surgical edits, planning takes steering and switches Plan/Build. From words to actions.',
  async play(A){
    // centre
    const hf=G(sv,0,0,0);block(hf,430,215,420,190,'c',{soft:true,r:22,depth:8});txt(hf,640,196,'Agent harness',{size:21});
    E('rect',{x:460,y:235,width:360,height:72,rx:12,fill:'#fff',stroke:TH.greyD,'stroke-width':2.5,'stroke-dasharray':'7 6'},hf);txt(hf,640,271,'reasoning LLM',{size:19,fill:TH.dark.a});
    const st=['Memory','Tools','Planning'].map((s,i)=>pill(hf,640-128+i*128,355,'k',null,s,{size:16,h:42,w:118,show:1}));
    await A.fade(hf,1,400);
    const u=node(sv,140,310,'k','user','user',{w:80,ls:18,ly:26}),env=node(sv,1140,310,'k','globe','environment',{w:80,ls:18,ly:26});
    await all(A.pop(u),A.pop(env));
    const ls=[line(sv,'M140,262 C 140,225 300,228 422,240','a',{sw:4,hide:1}),line(sv,'M858,240 C 980,228 1140,225 1140,262','b',{sw:4,hide:1}),line(sv,'M1140,390 C 1140,418 980,410 858,394','c',{sw:4,hide:1}),line(sv,'M422,394 C 300,410 140,418 140,390','e',{sw:4,hide:1})];
    for(const l of ls) await A.draw(l,250);
    [['query',280,215,'a'],['action',1000,215,'b'],['feedback',1000,428,'c'],['answer',280,428,'e']].forEach(([t,x,y,k])=>txt(sv,x,y,t,{size:16,fill:TH.dark[k]}));
    const panel=(x,y,w,h,title,k)=>{const g=G(sv,0,0,0);block(g,x,y,w,h,k,{white:true,r:16,depth:5});txt(g,x+16,y+22,title,{a:'start',size:17,fill:TH.dark[k]});return g;};
    const conn=(x1,y1,x2,y2)=>{const l=E('line',{x1,y1,x2,y2,stroke:TH.greyD,'stroke-width':2.5,'stroke-dasharray':'3 6'},sv);l.style.opacity=0;return A.fade(l,1,250);};
    // interfaces
    const pI=panel(20,10,440,140,'Interfaces','a');['CLI','Web','Chat'].forEach((t,i)=>pill(pI,85,62+i*28,'g',null,t,{size:13,h:24,w:70,show:1,soft:true,tcol:TH.ink}));
    block(pI,170,62,110,70,'k',{white:true,r:10,depth:3,noshadow:1});txt(pI,225,97,'Gateway',{size:15});E('path',{d:'M122,62 L168,90 M122,90 L168,97 M122,118 L168,104',stroke:TH.greyD,'stroke-width':2,fill:'none'},pI);
    line(pI,'M286,97 L330,97','k',{sw:3});block(pI,340,72,90,50,'c',{soft:true,r:10,depth:3,noshadow:1});txt(pI,385,97,'Loop',{size:15,fill:TH.dark.c});
    await A.pop(pI,350);await conn(440,150,520,215);
    // multi-agent
    const pM=panel(820,10,440,140,'Multi-agent','e');block(pM,845,55,140,64,'a',{r:12,depth:4,noshadow:1});txt(pM,915,87,'Parent',{size:16,fill:'#fff'});block(pM,1095,55,140,64,'a',{r:12,depth:4,noshadow:1});txt(pM,1165,87,'Child',{size:16,fill:'#fff'});
    line(pM,'M992,72 L1085,72','d',{sw:3});txt(pM,1040,60,'task',{size:13,fill:TH.dark.d});line(pM,'M1088,104 L995,104','e',{sw:3});txt(pM,1040,128,'summary',{size:13,fill:TH.dark.e});
    await A.pop(pM,350);await conn(840,150,760,215);
    // memory
    const pMe=panel(20,455,390,135,'Memory','b');for(let i=0;i<8;i++){E('rect',{x:40+i*20,y:500,width:14,height:60,rx:4,fill:i<4?TH.greyD:i<6?TH.acc.b:'#fff',stroke:TH.greyD,'stroke-width':1.5},pMe);}
    pill(pMe,310,500,'b',null,'USER.md',{size:14,h:30,w:130,show:1,mono:1,soft:true,tcol:TH.ink});pill(pMe,310,545,'b',null,'SKILL.md',{size:14,h:30,w:130,show:1,mono:1});
    await A.pop(pMe,350);await conn(215,455,512,377);
    // tools
    const pT=panel(445,455,390,135,'Tools','d');pill(pT,530,525,'d',null,'edit()',{size:16,h:40,w:110,show:1,mono:1});line(pT,'M590,525 L626,525','k',{sw:3});
    block(pT,636,488,180,76,'k',{r:10,depth:3,noshadow:1});txt(pT,650,510,'- old line',{a:'start',size:14,mono:1,fill:'#C9D2E3'});txt(pT,650,542,'+ new line',{a:'start',size:14,mono:1,fill:'#8FE3C6'});
    await A.pop(pT,350);await conn(640,455,640,377);
    // planning
    const pP=panel(870,455,390,135,'Planning','c');pill(pP,935,525,'g',null,'steer',{size:14,h:32,w:80,show:1,soft:true,tcol:TH.ink});line(pP,'M978,525 L1004,525','k',{sw:3});
    block(pP,1010,503,80,44,'a',{r:10,depth:3,noshadow:1});txt(pP,1050,525,'LLM',{size:15,fill:'#fff'});E('path',{d:'M1094,525 L1112,525 M1112,500 L1112,550 M1112,500 L1130,500 M1112,550 L1130,550',stroke:TH.ink,'stroke-width':2.5,fill:'none'},pP);
    pill(pP,1185,500,'k',null,'plan.md',{size:13,h:28,w:100,show:1,mono:1,white:true,tcol:TH.ink});pill(pP,1185,550,'k',null,'Build',{size:13,h:28,w:100,show:1});
    await A.pop(pP,350);await conn(1065,455,768,377);
    // a request goes round once
    const d=dot(sv,140,262,'b',10);d.style.opacity=1;
    for(const l of ls){const L=l.getTotalLength();await A.tw(500,p=>{const q=l.getPointAtLength(L*p);d._x=q.x;d._y=q.y;place(d);});}
    await A.fade(d,0,200);
  }});

/* ---------- running order ---------- */
const ORDER=[
  ['Basics',['title','same4','agentloop','modelharness','sizes','layers']],
  ['TinyAgent',['tiny-intro','react','tinystages']],
  ['pi',['pi-intro','compaction','sessions','edit','logs','steering']],
  ['OpenCode',['oc-intro','server','codemode','plan','subagents']],
  ['Hermes',['hermes-intro','hmemory','skills','learn','parallel']],
  ['OpenClaw',['claw-intro','gateway','heartbeat','dream','search']],
  ['Compare',['cmp-context','cmp-compact','cmp-memory','cmp-fit','extras','anatomy']]];
/* concise text: no subtitle, one short takeaway per slide */
const CAP={
 "title": "Based on Maarten Grootendorst’s “A Visual Guide to Agent Harnesses”. Use ← → to move.",
 "same4": "The harness shapes the agent as much as the model does.",
 "agentloop": "Ask, act, read the feedback, repeat, then answer.",
 "modelharness": "Same model weights + a different harness = a different agent.",
 "sizes": "Drawn to scale, in source lines. Solid = core harness, dashed = whole repository.",
 "layers": "All four code. Hermes and OpenClaw add a personal-assistant layer on top.",
 "tiny-intro": "The teaching baseline: six small Python modules, about 600 lines.",
 "react": "Reason, act, observe. Repeat until the model says “done”.",
 "tinystages": "Each pass: build the prompt, reason, call a tool, save the result.",
 "pi-intro": "One terminal process, four tools, a branching session file.",
 "compaction": "At 184k tokens, old turns become a summary. The newest 20k stay word for word.",
 "sessions": "Every entry stores its parent’s id, so you can go back and branch, like git.",
 "edit": "Replace the one line that changes instead of rewriting the file.",
 "logs": "The model gets the last 2,000 lines. The full log stays on disk to search later.",
 "steering": "A steer lands before the next LLM call. A follow-up waits for the turn to end.",
 "oc-intro": "Many front ends, one server, one session stored in SQLite.",
 "server": "Close the terminal and the same session carries on in the web app.",
 "codemode": "One script chains several tools: one round trip to the model instead of three.",
 "plan": "Same loop, same tools. Plan mode only blocks edits, except to plan.md.",
 "subagents": "A read-only subagent reads 40k tokens and hands back about 200.",
 "hermes-intro": "Chat apps in, skills it writes itself, sandboxes out.",
 "hmemory": "Hermes writes its own notes: USER.md about you, MEMORY.md about the machine.",
 "skills": "Each skill costs about 30 tokens until it is called, then about 1,200.",
 "learn": "After a task with more than 10 tool calls, a reviewer saves it as a skill.",
 "parallel": "Workers run at once, each in its own context, and return summaries.",
 "claw-intro": "Always on: 30+ chat channels, a heartbeat, and memory that consolidates overnight.",
 "gateway": "Direct messages share one main session. Each group chat is walled off.",
 "heartbeat": "It wakes every 30 minutes and stays quiet unless something crosses the threshold.",
 "dream": "Facts are flushed to a daily file. Overnight, dreaming keeps what matters and prunes the rest.",
 "search": "0.7 × meaning + 0.3 × keywords, a 30-day recency decay, then duplicates drop. Scores are illustrative.",
 "cmp-context": "Hermes pays for tool schemas. OpenClaw pays for workspace files.",
 "cmp-compact": "The four production harnesses compact between 150k and 184k. TinyAgent never does.",
 "cmp-memory": "From nothing kept, to files you write, to memory the agent writes itself.",
 "cmp-fit": "No harness wins everywhere. Each strength has a cost.",
 "extras": "One shared core. The extras set each harness apart.",
 "anatomy": "The LLM stays the same. Everything around it is the harness."
};
(()=>{const by={};SLIDES.forEach(s=>by[s.id]=s);const out=[];for(const [g,ids] of ORDER)for(const id of ids){const s=by[id];if(!s){console.error('missing slide',id);continue;}s.group=g;s.sub='';if(CAP[id])s.cap=CAP[id];out.push(s);}SLIDES.length=0;out.forEach(s=>SLIDES.push(s));})();
