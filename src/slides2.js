/* ===== OpenCode ===== */
slide({id:'server',group:'OpenCode',title:'A server and a shared session',
  sub:'OpenCode puts an HTTP server in front of the agent and stores every step in SQLite.',
  cap:'Each step reloads the session rows, runs one stateless model pass and appends new events. Close the terminal and the same session carries on in the web app.',
  async play(A){
    const cl=[['terminal','terminal',130],['monitor','desktop',300],['globe','web',470]];
    const cs=cl.map(([ic,l,y])=>node(sv,150,y,'k',ic,l,{w:84,ls:17,ly:24,soft:true}));
    for(const c of cs) await A.pop(c,250);
    const srv=node(sv,560,300,'a','server','HTTP server',{w:120});await A.pop(srv);
    const db=node(sv,900,300,'c','database','SQLite',{w:120});await A.pop(db);
    const links=cl.map(([,,y])=>line(sv,`M200,${y} C 330,${y} 380,300 490,300`,'g',{noarrow:1,sw:4,dash:'3 10'}));
    const l2=line(sv,`M630,285 L830,285`,'a',{hide:1});const l3=line(sv,`M830,318 L630,318`,'c',{hide:1});
    const lab1=txt(sv,730,262,'load rows',{size:15,fill:TH.dark.a});const lab2=txt(sv,730,342,'append',{size:15,fill:TH.dark.c});lab1.style.opacity=lab2.style.opacity=0;
    const rowsG=G(sv,0,0,1);const cnt=G(sv,1110,110,0);const cn=bignum(cnt,0,0,'0',{size:46});txt(cnt,0,36,'events stored',{size:15,fill:TH.mute});await A.fade(cnt,1,200);
    let n=0;
    const activate=(i,on)=>{links[i].setAttribute('stroke',on?TH.acc.a:TH.grey);links[i].setAttribute('stroke-dasharray',on?'':'3 10');links[i].setAttribute('stroke-width',on?5:4);};
    activate(0,true);
    for(let step=0;step<6;step++){
      if(step===3){
        const x=badge(sv,190,95,'d','x');await A.pop(x,300);activate(0,false);await A.fade(cs[0],.35,300);
        cs[0].querySelector('text').textContent='closed';cs[0].querySelector('text').setAttribute('fill',TH.dark.d);const t=G(sv);t.style.opacity=0;await A.fade(t,1,200);
        activate(2,true);await A.press(cs[2]);
      }
      const d=dot(sv,630,285,'a',9);d.style.opacity=1;l2.style.opacity=1;lab1.style.opacity=1;await A.to(d,{x:820},380);d.remove();
      await A.press(srv);
      const d2=dot(sv,820,318,'c',9);d2.style.opacity=1;l3.style.opacity=1;lab2.style.opacity=1;await A.to(d2,{x:900,y:300},200);d2.remove();
      // new row in the table
      const y=150+n*52;const r=G(rowsG,0,0,0);block(r,1010,y+10,200,38,step>=3?'e':'k',{r:10,depth:4,noshadow:1});txt(r,1030,y+29,`event ${n+1}`,{a:'start',size:15,fill:'#fff'});ico(r,step>=3?'globe':'terminal',1188,y+29,16,'#fff');
      n++;cn.textContent=String(n);await A.fade(r,1,220);
    }
    const s=pill(sv,560,470,'k','refresh-cw','same session',{size:18,h:44});await A.pop(s);
  }});

slide({id:'codemode',group:'OpenCode',title:'Code Mode',
  sub:'One tool per turn, or one script that chains them all.',
  cap:'Based on CodeAct: the model writes a short script that calls several tools, runs them together and returns once all are done. Fewer round trips to the model.',
  async play(A){
    const lane=(xL,xT,title,k)=>{const g=G(sv,0,0,0);txt(g,(xL+xT)/2,40,title,{size:22,fill:TH.dark[k]});
      const m=node(g,xL,110,'a','cpu','model',{w:72,ls:16,ly:22,show:1});const t=node(g,xT,110,'b','wrench','tools',{w:72,ls:16,ly:22,show:1});
      E('line',{x1:xL,y1:180,x2:xL,y2:470,stroke:TH.faint,'stroke-width':3,'stroke-dasharray':'4 8'},g);E('line',{x1:xT,y1:180,x2:xT,y2:470,stroke:TH.faint,'stroke-width':3,'stroke-dasharray':'4 8'},g);return g;};
    const L=lane(150,470,'one tool per turn','b'), R=lane(790,1110,'Code Mode · based on CodeAct','c');
    await A.fade(L,1,300);await A.fade(R,1,300);
    const cL=G(sv,310,535,0);const nL=bignum(cL,0,0,'0',{size:48,fill:TH.dark.b});txt(cL,0,36,'model round trips',{size:15,fill:TH.mute});
    const cR=G(sv,950,535,0);const nR=bignum(cR,0,0,'0',{size:48,fill:TH.dark.c});txt(cR,0,36,'model round trips',{size:15,fill:TH.mute});
    await A.fade(cL,1,200);await A.fade(cR,1,200);
    const leftRun=(async()=>{
      for(let i=0;i<3;i++){const y=205+i*90;
        const c=line(sv,`M160,${y} L460,${y}`,'a',{hide:1});await A.draw(c,280);const ct=txt(sv,310,y-14,['read','grep','edit'][i]+'()',{size:15,mono:1,fill:TH.dark.a});
        const r=line(sv,`M460,${y+36} L160,${y+36}`,'b',{hide:1});await A.draw(r,280);txt(sv,310,y+22,'result',{size:14,fill:TH.dark.b});
        nL.textContent=String(i+1);await A.pulse(cL,1.15);}
    })();
    const rightRun=(async()=>{
      await A.wait(200);
      const card=G(sv,790,240,0);block(card,-100,-62,200,124,'c',{white:true,r:14,depth:5});
      ['a = read(f)','b = grep(a)','edit(b)'].forEach((s,i)=>txt(card,-82,-32+i*32,s,{a:'start',size:15,mono:1,fill:TH.dark.c,w:700}));
      await A.pop(card);await A.to(card,{x:950},700);
      const ticks=[0,1,2].map(i=>badge(sv,1110,215+i*50,'c','check',{r:15}));
      await all(...ticks.map((t,i)=>A.wait(i*80).then(()=>A.pop(t,260))));
      const r=line(sv,`M1100,410 L800,410`,'c',{hide:1});await A.draw(r,450);txt(sv,950,432,'all results',{size:15,fill:TH.dark.c});
      nR.textContent='1';await A.pulse(cR,1.15);
    })();
    await all(leftRun,rightRun);
  }});

slide({id:'plan',group:'OpenCode',title:'Plan mode is one switch',
  sub:'Same loop, same tools. Only one permission rule changes.',
  cap:'Plan mode blocks the edit tool for every file except plan.md. Build mode turns edits back on. As models get better, simple switches replace complicated planning systems.',
  async play(A){
    // toggle
    const tg=G(sv,640,70,0);block(tg,-140,-28,280,56,'g',{soft:true,r:28,depth:5,noshadow:1});
    const knob=G(tg,-70,0,1);block(knob,-66,-22,132,44,'c',{r:22,depth:4,noshadow:1});const kt=txt(knob,0,0,'Build',{size:18,fill:'#fff'});
    txt(tg,-70,0,'Build',{size:18,fill:TH.mute});const pl=txt(tg,70,0,'Plan',{size:18,fill:TH.mute});
    tg.appendChild(knob);
    await A.fade(tg,1,300);
    const loop=node(sv,200,330,'a','refresh-cw','same loop',{w:110});await A.pop(loop);
    const tools=[['file-text','read',210],['file-pen','edit',335],['terminal','bash',460]].map(([ic,l,y])=>node(sv,520,y,'b',ic,l,{w:78,ls:16,ly:0}));
    tools.forEach(t=>{const tt=t.querySelector('text');tt.setAttribute('x',56);tt.setAttribute('y',0);tt.setAttribute('text-anchor','start');});
    for(const t of tools) await A.pop(t,240);
    const la=line(sv,'M260,330 L470,335','g',{noarrow:1,sw:4,dash:'3 10'});
    const f1=node(sv,1000,220,'k','file-code','src/app.py',{w:84,ls:17,ly:24,soft:true});
    const f2=node(sv,1000,450,'k','file-text','plan.md',{w:84,ls:17,ly:24,soft:true});
    await A.pop(f1);await A.pop(f2);
    const e1=line(sv,'M620,335 C 760,335 820,220 948,220','c',{hide:1}), e2=line(sv,'M620,335 C 760,335 820,450 948,450','c',{hide:1});
    await A.draw(e1,300);await A.draw(e2,300);
    const send=async(path,ok,target)=>{const d=dot(sv,620,335,ok?'c':'d',10);d.style.opacity=1;const L=path.getTotalLength();
      await A.tw(600,p=>{const q=path.getPointAtLength(L*(ok?p:p*.55));d._x=q.x;d._y=q.y;place(d);});
      if(ok){d.remove();await A.press(target);const b=badge(sv,target._x+42,target._y-42,'c','check',{r:14});await A.pop(b,240);return b;}
      const b=badge(sv,d._x,d._y,'d','x',{r:18});d.remove();await A.pop(b,240);return b;};
    const b1=await send(e1,true,f1);
    await A.wait(500);
    // switch to plan
    await A.to(knob,{x:70},400);kt.textContent='Plan';knob.querySelector('rect:last-of-type');
    [...knob.querySelectorAll('rect')].forEach((r,i)=>r.setAttribute('fill',i?TH.acc.e:TH.dark.e));
    pl.style.opacity=0;
    const lock=badge(sv,555,300,'e','lock',{r:18});await A.pop(lock,300);
    e1.setAttribute('stroke',TH.acc.d);e1.setAttribute('stroke-dasharray','6 10');e1.setAttribute('marker-end','url(#ah-d)');
    await A.fade(b1,0,200);
    await send(e1,false);
    await send(e2,true,f2);
    const t=txt(sv,1000,540,'only plan.md is writable',{size:17,fill:TH.dark.e});t.style.opacity=0;await A.fade(t,1,250);
  }});

slide({id:'subagents',group:'OpenCode',title:'Subagents keep the context clean',
  sub:'Exploring a repo to find one function can burn thousands of tokens.',
  cap:'OpenCode hands read-only work (read, grep, glob) to a subagent. It reads about 40k tokens across 25 files and returns a summary of about 200 tokens.',
  async play(A){
    const X0=140,W=1000,Y=70,H=46,px=W/100; // main bar scale: 100k
    const fr=G(sv,0,0,0);E('rect',{x:X0,y:Y+6,width:W,height:H,rx:14,fill:TH.faint},fr);E('rect',{x:X0,y:Y,width:W,height:H,rx:14,fill:'#fff',filter:'url(#shadow)'},fr);
    txt(fr,X0,Y-22,'main agent context',{a:'start',size:17,fill:TH.mute});txt(fr,X0+W,Y-22,'100k',{a:'end',size:15,fill:TH.mute});
    await A.fade(fr,1,250);
    const used=block(sv,X0+4,Y+4,30*px,H-8,'a',{r:10,depth:4,noshadow:1});used.style.opacity=0;await A.fade(used,1,250);
    const mc=txt(sv,X0+30*px/2,Y+H/2,'30k',{size:17,fill:'#fff'});
    // ghost: what direct exploration would cost
    const ghost=E('rect',{x:X0+4+30*px,y:Y+4,width:40*px,height:H-8,rx:10,fill:TH.light.d,stroke:TH.acc.d,'stroke-width':3,'stroke-dasharray':'8 7'},sv);ghost.style.opacity=0;
    const gt=txt(sv,X0+4+50*px,Y+H/2,'+40k if read directly',{size:17,fill:TH.dark.d});gt.style.opacity=0;
    await A.fade(ghost,1,300);await A.fade(gt,1,300);await A.wait(900);await A.fade(ghost,0,300);await A.fade(gt,0,300);
    // subagent
    const sub=node(sv,700,300,'e','bot','read-only subagent',{w:120,ls:19});txt(sub,0,-82,'read · grep · glob',{size:15,fill:TH.dark.e,mono:1});await A.pop(sub);
    const sb=G(sv,0,0,0);const SX=560,SW=280;E('rect',{x:SX,y:430,width:SW,height:34,rx:10,fill:TH.faint},sb);E('rect',{x:SX,y:426,width:SW,height:34,rx:10,fill:'#fff'},sb);
    const sf=E('rect',{x:SX+3,y:429,width:1,height:28,rx:8,fill:TH.acc.e},sb);const st=txt(sb,SX+SW+16,443,'0',{a:'start',size:20,fill:TH.dark.e});
    txt(sb,SX,486,'subagent’s own context',{a:'start',size:15,fill:TH.mute});
    await A.fade(sb,1,250);
    const files=[];for(let i=0;i<25;i++){const c=i%5,r=Math.floor(i/5);const f=G(sv,150+c*62,230+r*62,0);E('rect',{x:-22,y:-26,width:44,height:52,rx:8,fill:'#fff',stroke:TH.grey,'stroke-width':2},f);ico(f,'file-code',0,0,22,TH.greyD);files.push(f);}
    await all(...files.map((f,i)=>A.wait(i*25).then(()=>A.fade(f,1,200))));
    const fl=txt(sv,274,540,'25 files',{size:19,fill:TH.mute});fl.style.opacity=0;A.fade(fl,1,200);
    let k=0;
    await all(...files.map((f,i)=>A.wait(i*70).then(()=>A.to(f,{x:700,y:300,s:.3,o:0},420)).then(()=>{k++;const w=(SW-6)*k/25;sf.setAttribute('width',w);st.textContent=fmtk(40000*k/25);})));
    st.textContent='40k tokens · 25 files';A.fade(fl,0,200);await A.press(sub);
    // summary back to main
    const s=pill(sv,700,300,'c','list','summary ~200 tokens',{size:16,h:40});s.style.opacity=1;
    await A.to(s,{x:X0+30*px+120,y:Y+H+46},800);
    const add=E('rect',{x:X0+4+30*px,y:Y+4,width:0,height:H-8,rx:2,fill:TH.acc.c},sv);await A.attr(add,{width:3},300);
    const pct=G(sv,1110,300,0);bignum(pct,0,0,'200×',{size:56,fill:TH.dark.c});txt(pct,0,44,'smaller',{size:17,fill:TH.mute});await A.pop(pct);
  }});

/* ===== Hermes ===== */
slide({id:'hmemory',group:'Hermes',title:'Memory it writes itself',
  sub:'Coding harnesses read an AGENTS.md you write. Hermes keeps its own notes.',
  cap:'Hermes writes two markdown files: USER.md for you (role, style, preferences) and MEMORY.md for the machine (environment facts, project layout, tooling quirks, lessons).',
  async play(A){
    // left: human-written AGENTS.md
    const lt=txt(sv,220,40,'pi · OpenCode',{size:21,fill:TH.mute});lt.style.opacity=0;await A.fade(lt,1,200);
    const u=node(sv,220,120,'k','user','you write',{w:72,ls:16,ly:22,soft:true});await A.pop(u);
    const ag=doc(sv,220,350,250,240,'k','AGENTS.md',{});
    await A.pop(ag);
    for(const l of ['build: make','tests: pytest','style: ruff']) await docLine(A,ag,'g',l,{icon:'pen-line'});
    E('line',{x1:420,y1:60,x2:420,y2:560,stroke:TH.faint,'stroke-width':3,'stroke-dasharray':'4 10'},sv);
    // right: Hermes self-written files
    const rt=txt(sv,850,40,'Hermes',{size:21,fill:TH.dark.e});rt.style.opacity=0;await A.fade(rt,1,200);
    const chat=node(sv,560,300,'e','message-circle','conversation',{w:96,ls:17});await A.pop(chat);
    const um=doc(sv,980,175,330,200,'a','USER.md',{icon:'user'});const mm=doc(sv,980,435,330,200,'c','MEMORY.md',{icon:'server'});
    await A.pop(um);await A.pop(mm);
    const ut=txt(sv,1160,175,'about you',{a:'start',size:15,fill:TH.dark.a});const mt=txt(sv,1160,435,'about the',{a:'start',size:15,fill:TH.dark.c});txt(sv,1160,455,'machine',{a:'start',size:15,fill:TH.dark.c}).style.opacity=mt.style.opacity;
    const facts=[['prefers pytest','a',um],['short replies','a',um],['monorepo layout','c',mm],['CI runner is slow','c',mm]];
    for(const [f,k,d] of facts){
      const p=pill(sv,560,300,k,'pen-line',f,{size:15,h:36});await A.pop(p,220);
      await A.to(p,{x:d._x,y:d._y+d._lineY},650);
      await A.fade(p,0,150);p.remove();await docLine(A,d,k,f,{});await A.press(chat);
    }
    const b=badge(sv,560,205,'e','bot',{r:20});await A.pop(b);
    const bt=txt(sv,560,170,'agent writes',{size:15,fill:TH.dark.e});bt.style.opacity=0;await A.fade(bt,1,200);
  }});

slide({id:'skills',group:'Hermes',title:'Skills load only when needed',
  sub:'50+ bundled skills. Turn 1 sees just a short header for each.',
  cap:'At start the model sees only each skill’s name and description, about 30 tokens. The full instructions, about 1,200 tokens, load only when it calls skill_view().',
  async play(A){
    const groups=[['Productivity','b','notebook-pen',14],['Software','a','code',16],['Security','d','shield',8],['External agents','e','bot',8]];
    const tiles=[];let gi=0;
    let gy=60;groups.forEach(([name,k,ic,n],g)=>{const y=gy;gy+=36+Math.ceil(n/8)*44+18;const lab=txt(sv,70,y,name,{a:'start',size:16,fill:TH.dark[k]});lab.style.opacity=0;tiles.push({lab});
      for(let i=0;i<n;i++){const c=i%8,r=Math.floor(i/8);const t=G(sv,90+c*52,y+36+r*44,0);block(t,-22,-17,44,34,k,{r:9,depth:4,noshadow:1});ico(t,ic,0,0,16,'#fff');tiles.push({t,k,g,i});}});
    for(const o of tiles){if(o.lab){await A.fade(o.lab,1,120);}else{A.fade(o.t,1,150);await A.wait(14);}}
    const cap=G(sv,265,548,0);txt(cap,0,0,'headers only · ~30 tokens each',{size:17,fill:TH.mute});await A.fade(cap,1,200);
    // meter
    const M=G(sv,0,0,0);const MX=1150,MY=80,MH=430;E('rect',{x:MX-24,y:MY+6,width:48,height:MH,rx:16,fill:TH.faint},M);E('rect',{x:MX-24,y:MY,width:48,height:MH,rx:16,fill:'#fff',filter:'url(#shadow)'},M);
    const mf=E('rect',{x:MX-18,y:MY+MH-6,width:36,height:0,rx:12,fill:TH.acc.a},M);txt(M,MX,MY+MH+30,'tokens',{size:15,fill:TH.mute});
    const mn=txt(M,MX-40,MY+MH-20,'',{a:'end',size:24,fill:TH.dark.a});
    await A.fade(M,1,250);
    const H1=MH-12, setM=v=>{const h=H1*v/1200;mf.setAttribute('height',h);mf.setAttribute('y',MY+MH-6-h);mn.setAttribute('y',Math.min(MY+MH-20,MY+MH-6-h+10));};
    await A.tw(300,p=>{setM(30*p);mn.textContent=fmt(30*p);});
    // call
    const pick=tiles.find(o=>o.k==='a'&&o.i===3).t;
    const call=pill(sv,770,70,'k','play','skill_view("tdd")',{size:17,h:44,mono:1});await A.pop(call);
    await A.pulse(pick,1.3);
    const full=doc(sv,800,330,360,380,'a','test-driven-development',{nsize:16,icon:'code'});full._s=.15;full._x=pick._x;full._y=pick._y;place(full);full.style.opacity=1;
    await A.to(full,{x:800,y:330,s:1},600);
    const lines=['write a failing test','run it, see it fail','write the code','run tests again','refactor','commit'];
    const meter=A.tw(1800,p=>{setM(30+1170*p);mn.textContent=fmt(30+1170*p);});
    for(const l of lines){await docLine(A,full,'a',l,{step:46,icon:'check'});}
    await meter;
    const x=G(sv,800,568,0);txt(x,0,0,'40× more tokens, only when called',{size:19,fill:TH.dark.a});await A.pop(x);
  }});

slide({id:'learn',group:'Hermes',title:'Skills it learns on its own',
  sub:'After a long task, a background reviewer turns the trace into a reusable skill.',
  cap:'If a session used more than 10 tool calls, a review agent reads the trace after the answer is sent and writes a SKILL.md, so next time the same job takes a few calls instead of 10+.',
  async play(A){
    const lab=txt(sv,90,110,'today',{a:'start',size:18,fill:TH.mute});lab.style.opacity=0;await A.fade(lab,1,200);
    const dots=[];for(let i=0;i<12;i++){const d=dot(sv,200+i*58,110,'b',14);dots.push(d);}
    const cn=G(sv,940,110,0);const cnt=bignum(cn,0,0,'0',{size:40,fill:TH.dark.b});txt(cn,0,32,'tool calls',{size:14,fill:TH.mute});await A.fade(cn,1,200);
    for(let i=0;i<12;i++){await A.pop(dots[i],140);cnt.textContent=String(i+1);}
    const u=node(sv,1150,110,'k','user','you',{w:72,ls:16,ly:22});await A.pop(u,250);
    const ans=pill(sv,940,110,'c','send','answer',{size:16,h:38});ans._x=1000;place(ans);await A.pop(ans,200);await A.to(ans,{x:1150,o:0},450);await A.press(u);
    const thr=pill(sv,940,190,'d',null,'> 10 calls → review',{size:16,h:38,soft:true});await A.pop(thr);
    // background review
    const bg=E('rect',{x:60,y:250,width:1160,height:320,rx:24,fill:TH.light.e,opacity:0},sv);await A.fade(bg,1,300);
    const bt=txt(sv,90,285,'in the background',{a:'start',size:17,fill:TH.dark.e});
    const rv=node(sv,270,420,'e','eye','review agent',{w:100,ls:17});await A.pop(rv);
    const scan=E('rect',{x:180,y:84,width:30,height:52,rx:10,fill:TH.acc.e,opacity:.35},sv);
    await A.tw(1400,p=>scan.setAttribute('x',180+p*(11*58+10)),lin);scan.remove();
    const sk=doc(sv,720,420,300,190,'e','SKILL.md',{icon:'sparkles'});await A.pop(sk);
    const ar=line(sv,'M330,420 L560,420','e',{hide:1});await A.draw(ar,300);
    for(let i=0;i<3;i++){const d=dot(sk,-70+i*70,10,'c',14);await A.pop(d,200);}
    const nx=txt(sv,720,475,'same job: 3 calls',{size:16,fill:TH.dark.c});nx.style.opacity=0;await A.fade(nx,1,200);
    const r=G(sv,1050,420,0);bignum(r,0,-6,'12 → 3',{size:48,fill:TH.dark.e});txt(r,0,40,'tool calls',{size:15,fill:TH.mute});await A.pop(r);
  }});

slide({id:'parallel',group:'Hermes',title:'Parallel subagents',
  sub:'Like OpenCode, but Hermes fans out several workers at once.',
  cap:'Each worker takes one piece (a file or a folder), works in its own context and returns a summary. The summaries merge back into the parent.',
  async play(A){
    const par=node(sv,640,100,'a','bot','parent agent',{w:104,ls:18,ly:0});const pt=par.querySelector('text');pt.setAttribute('x',70);pt.setAttribute('y',0);pt.setAttribute('text-anchor','start');
    await A.pop(par);
    const W=[['auth.py',300,1300],['jwt.py',640,900],['tests/',980,1700]];
    const ws=W.map(([l,x])=>node(sv,x,340,'e','bot',l,{w:96,ls:18}));
    const ls=W.map(([,x])=>line(sv,`M640,156 C 640,230 ${x},220 ${x},${284}`,'a',{hide:1}));
    await all(...ls.map(l=>A.draw(l,400)));
    for(const w of ws) A.pop(w,300);await A.wait(320);
    const dl=pill(sv,1150,340,'k',null,'depth 1',{size:16,h:36});await A.pop(dl,250);
    // progress rings
    const rings=W.map(([,x,ms])=>{const c=E('circle',{cx:x,cy:340,r:66,fill:'none',stroke:TH.acc.e,'stroke-width':6,'stroke-linecap':'round',transform:`rotate(-90 ${x} 340)`},sv);const L=2*Math.PI*66;c.style.strokeDasharray=L;c.style.strokeDashoffset=L;return {c,L,ms};});
    const sums=await all(...rings.map(({c,L,ms},i)=>A.tw(ms,p=>c.style.strokeDashoffset=L*(1-p),lin).then(async()=>{
      const s=pill(sv,W[i][1],470,'c','list','summary',{size:15,h:36});await A.pop(s,250);return s;})));
    await all(...sums.map((s,i)=>A.wait(i*120).then(()=>A.to(s,{x:640,y:220,s:.7},600))));
    sums.forEach(s=>s.remove());ls.forEach(l=>A.fade(l,.25,300));
    const m=pill(sv,640,215,'c','merge','3 summaries merged',{size:16,h:40});await A.pop(m);await A.press(par);
  }});
