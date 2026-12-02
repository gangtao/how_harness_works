/* ===== OpenClaw ===== */
slide({id:'gateway',group:'OpenClaw',title:'One gateway, private and group sessions',
  sub:'OpenClaw connects 30+ chat channels and keeps personal chats away from team chats.',
  cap:'All your direct messages share one main session with MEMORY.md. Each group chat gets its own isolated session, so nothing personal leaks into a team chat.',
  async play(A){
    const ch=[['message-circle','DM · Slack','a',90],['message-circle','DM · WhatsApp','a',185],['message-circle','DM · Telegram','a',280],['users','team chat A','b',400],['users','team chat B','b',495]];
    const cs=ch.map(([ic,l,k,y])=>{const g=G(sv,0,0,0);const n=node(g,90,y,k,ic,null,{w:64,show:1});txt(g,134,y,l,{a:'start',size:17});g._y0=y;return g;});
    for(const c of cs) await A.fade(c,1,180);
    const gw=node(sv,480,300,'k','workflow','gateway',{w:110});await A.pop(gw);
    const main=G(sv,0,0,0);block(main,700,50,500,250,'c',{soft:true,r:24,depth:8});ico(main,'user',738,88,24,TH.dark.c);txt(main,760,88,'main session',{a:'start',size:20,fill:TH.dark.c});
    const mem=doc(main,1080,190,190,130,'c','MEMORY.md',{show:1,nsize:15});
    await A.fade(main,1,300);
    const gs=[[700,'A'],[960,'B']].map(([x,l])=>{const g=G(sv,0,0,0);block(g,x,350,240,200,'b',{soft:true,r:24,depth:8});ico(g,'users',x+34,388,22,TH.dark.b);txt(g,x+54,388,'group '+l,{a:'start',size:19,fill:TH.dark.b});const lk=badge(g,x+205,388,'b','lock',{r:16});lk.style.opacity=1;return g;});
    for(const g of gs) await A.fade(g,1,250);
    // messages flow
    const send=async(i,tx,ty,k)=>{const d=dot(sv,130,ch[i][3],k,10);d.style.opacity=1;await A.along(d,[[130,ch[i][3]],[420,300],[540,300],[tx,ty]],900);await A.fade(d,0,150);d.remove();};
    const inMain=[[780,150],[850,150],[920,150]];
    for(let i=0;i<3;i++){await send(i,inMain[i][0],inMain[i][1],'a');const p=dot(sv,inMain[i][0],170,'a',12);await A.pop(p,200);}
    const ts=[[790,470],[1050,470]];
    for(let i=3;i<5;i++){await send(i,ts[i-3][0],ts[i-3][1],'b');const p=dot(sv,ts[i-3][0],470,'b',12);await A.pop(p,200);}
    // a personal fact tries to leak
    const f=pill(sv,880,240,'d','user','personal fact',{size:15,h:36});await A.pop(f);
    await A.to(f,{y:330},500);const x=badge(sv,880,330,'d','x',{r:20});await A.pop(x,250);await A.to(f,{y:240},400);
    const w=txt(sv,960,575,'walled off',{size:17,fill:TH.dark.d});w.style.opacity=0;await A.fade(w,1,200);
  }});

slide({id:'heartbeat',group:'OpenClaw',title:'A heartbeat every 30 minutes',
  sub:'OpenClaw wakes itself up, checks what is new and decides whether to act.',
  cap:'A cron job runs at a fixed time. The heartbeat wakes every 30 minutes, reads HEARTBEAT.md and stays silent (NO_REPLY) unless something needs you.',
  async play(A){
    const X0=140,X1=1060,t0=7*60+45,t1=10*60;const tx=m=>X0+(m-t0)*(X1-X0)/(t1-t0);const Y=320;
    const ax=G(sv,0,0,0);E('line',{x1:X0,y1:Y,x2:X1,y2:Y,stroke:TH.faint,'stroke-width':8,'stroke-linecap':'round'},ax);
    for(const m of [480,510,540,570,600]){const hh=Math.floor(m/60),mm=m%60;E('circle',{cx:tx(m),cy:Y,r:6,fill:TH.greyD},ax);txt(ax,tx(m),Y+34,`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`,{size:17,fill:TH.mute,mono:1});}
    await A.fade(ax,1,300);
    const ph=node(sv,1170,170,'k','smartphone','you',{w:80,ls:17,ly:24});await A.pop(ph);
    const hb=doc(sv,1160,440,170,110,'d','HEARTBEAT.md',{nsize:13,icon:'heart-pulse'});await A.pop(hb);
    const clk=G(sv,X0,90,0);ico(clk,'clock',0,0,34,TH.ink);const ct=txt(clk,30,0,'07:45',{a:'start',size:40,w:900,mono:1});await A.fade(clk,1,200);
    const cur=dot(sv,tx(t0),Y,'k',12);cur.style.opacity=1;
    let now=t0;
    const advance=async m=>{const a=now;await A.tw((m-a)*40,p=>{const v=a+(m-a)*p;cur._x=tx(v);place(cur);const hh=Math.floor(v/60),mm=Math.floor(v%60);ct.textContent=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;},lin);now=m;};
    await advance(480);
    const cron=node(sv,tx(480),190,'b','calendar','cron 08:00',{w:70,ls:15,ly:22});await A.pop(cron,300);
    const mail=pill(sv,tx(480),190,'b','mail','morning summary',{size:15,h:36});mail._s=.5;place(mail);mail.style.opacity=1;
    await A.to(mail,{x:1000,y:120,s:1},700);await A.to(mail,{x:1170,y:170,s:.3,o:0},300);await A.press(ph);
    const beat=async(m,alert)=>{await advance(m);const h=node(sv,tx(m),450,alert?'d':'e','heart-pulse',null,{w:62});await A.pop(h,260);
      const l=line(sv,`M${tx(m)+36},450 L${1160-92},450`,'d',{hide:1,sw:3,dash:'2 8',noarrow:1});await A.draw(l,250);await A.press(hb);await A.fade(l,0,200);
      if(!alert){const n=txt(sv,tx(m),510,'NO_REPLY',{size:15,mono:1,fill:TH.greyD,w:700});n.style.opacity=0;await A.fade(n,1,200);}
      return h;};
    await beat(510);await beat(540);
    await advance(555);
    const em=pill(sv,tx(555),190,'d','mail','urgent email',{size:15,h:36});await A.pop(em,300);
    const h=await beat(570,true);
    const bell=pill(sv,tx(570),450,'d','bell','alert sent',{size:15,h:36});bell.style.opacity=1;await A.to(bell,{x:1060,y:250},500);await A.to(bell,{x:1170,y:170,s:.3,o:0},300);await A.press(ph);
    const n=txt(sv,tx(570),510,'alert!',{size:16,fill:TH.dark.d});
    await advance(600);
  }});

slide({id:'dream',group:'OpenClaw',title:'Flush before forgetting, then dream',
  sub:'Always-on sessions run for days. Compaction alone would lose things.',
  cap:'Just before compaction, a silent turn writes notes to a daily file. Each night, “dreaming” runs three passes: Light scores the notes, Deep pulls out what matters, REM saves it to MEMORY.md.',
  async play(A){
    // left: flush
    const X0=70,W=460,Y=110,H=50;
    const fr=G(sv,0,0,0);E('rect',{x:X0,y:Y+6,width:W,height:H,rx:14,fill:TH.faint},fr);E('rect',{x:X0,y:Y,width:W,height:H,rx:14,fill:'#fff',filter:'url(#shadow)'},fr);
    txt(fr,X0,Y-24,'context',{a:'start',size:17,fill:TH.mute});E('line',{x1:X0+W*.85,y1:Y-14,x2:X0+W*.85,y2:Y+H+12,stroke:TH.acc.d,'stroke-width':3,'stroke-dasharray':'6 6'},fr);txt(fr,X0+W*.85,Y-26,'compact',{size:15,fill:TH.dark.d});
    await A.fade(fr,1,250);
    const f=E('rect',{x:X0+4,y:Y+4,width:0,height:H-8,rx:10,fill:TH.acc.a},sv);
    await A.attr(f,{width:W*.8},1200,lin);
    const sil=pill(sv,X0+W*.4,Y+H+60,'k','pen-line','silent turn',{size:16,h:38});await A.pop(sil);
    const folder=G(sv,0,0,0);
    const notes=[];for(let i=0;i<3;i++){const d=doc(sv,X0+90+i*140,420,120,130,'a',['11-29.md','11-30.md','12-01.md'][i],{nsize:13,icon:'file-text',show:i<2});notes.push(d);}
    const nl=txt(sv,X0+W/2,520,'daily notes',{size:17,fill:TH.mute});
    await A.to(sil,{x:notes[2]._x,y:notes[2]._y-80},600);await A.pop(notes[2]);await A.fade(sil,0,200);
    await A.attr(f,{width:W*.15},700);
    // right: night
    const night=G(sv,0,0,0);block(night,610,30,630,540,'k',{r:28,depth:8});ico(night,'moon',650,70,28,'#F3E6A8');txt(night,676,70,'every night',{a:'start',size:19,fill:'#fff'});
    await A.fade(night,1,400);
    const P=[['sun','Light','a',730],['search','Deep','e',925],['brain','REM','c',1120]];
    const ps=P.map(([ic,l,k,x])=>node(sv,x,170,k,ic,l,{w:84,ls:18,ly:24}));
    ps.forEach(p=>p.querySelector('text:last-of-type')&&p.querySelectorAll('text').forEach(t=>t.setAttribute('fill','#fff')));
    for(const p of ps) await A.pop(p,250);
    const pl1=line(sv,'M780,170 L870,170','g',{hide:1}),pl2=line(sv,'M975,170 L1065,170','g',{hide:1});A.draw(pl1,200);await A.draw(pl2,200);
    // notes go to Light and get scores
    const chips=notes.map((n,i)=>{const c=G(sv,n._x,n._y,0);E('rect',{x:-26,y:-32,width:52,height:64,rx:10,fill:'#fff'},c);ico(c,'file-text',0,0,24,TH.dark.a);return c;});
    for(const [i,c] of chips.entries()){c.style.opacity=1;A.to(c,{x:680+i*58,y:340},600);await A.wait(120);}
    await A.wait(500);await A.press(ps[0]);
    const sc=['0.2','0.9','0.7'];const badges=chips.map((c,i)=>{const b=pill(sv,680+i*58,290,i?'c':'g',null,sc[i],{size:14,h:28,w:50});return b;});
    for(const b of badges) await A.pop(b,180);
    await A.fade(chips[0],.25,200);await A.fade(badges[0],.25,200);
    // Deep extracts facts from the high scorers
    await A.press(ps[1]);
    const facts=[['chose Postgres',925,300],['deadline Fri',925,350]].map(([t,x,y])=>pill(sv,x,y,'e','sparkles',t,{size:14,h:34}));
    for(const f of facts) await A.pop(f,240);
    // REM writes to MEMORY.md
    await A.press(ps[2]);
    const mm=doc(sv,1100,440,220,160,'c','MEMORY.md',{nsize:15});await A.pop(mm);
    for(const f of facts){await A.to(f,{x:1100,y:440+mm._lineY,s:.85},500);f.remove();await docLine(A,mm,'c',f.textContent,{size:14,step:34});}
  }});

slide({id:'search',group:'OpenClaw',title:'Hybrid search over memory',
  sub:'Recall mixes meaning and keywords, favors recent notes and drops near-duplicates.',
  cap:'Score = 0.7 × embedding similarity + 0.3 × BM25 keyword score, then a 30-day recency decay, then MMR removes near-duplicates before the top notes reach the model. Scores shown are illustrative.',
  async play(A){
    const q=pill(sv,640,40,'k','search','“which database did we pick?”',{size:18,h:46});await A.pop(q);
    const notes=[['db decision','2d',.82,.9],['db decision (copy)','2d',.8,.88],['old db idea','60d',.78,.7],['deploy notes','5d',.35,.2],['team lunch','1d',.1,.05]];
    const Y0=120,DY=86, cols={note:70,dense:400,bm:560,mix:760,dec:920};
    const hdr=G(sv,0,0,0);[['meaning','×0.7',cols.dense,'a'],['keywords','×0.3',cols.bm,'b'],['combined','',cols.mix,'e'],['recency','',cols.dec,'c']].forEach(([a,b,x,k])=>{txt(hdr,x+55,Y0-6,a+' '+b,{size:16,fill:TH.dark[k]});});
    await A.fade(hdr,1,250);
    const rows=notes.map(([n,age],i)=>{const y=Y0+30+i*DY;const g=G(sv,0,0,0);block(g,cols.note,y,280,58,'g',{white:true,r:14,depth:5,noshadow:1});ico(g,'file-text',cols.note+28,y+29,20,TH.mute);txt(g,cols.note+50,y+29,n,{a:'start',size:16});txt(g,cols.note+262,y+29,age,{a:'end',size:14,fill:TH.mute,mono:1});return g;});
    for(const r of rows) await A.fade(r,1,150);
    const mk=(x,y,k)=>{const b=E('rect',{x,y,width:0,height:22,rx:6,fill:TH.acc[k]},sv);return b;};
    const W=110;
    const out=[];
    for(let i=0;i<notes.length;i++){const y=Y0+30+i*DY+18;const [,age,d,b]=notes[i];
      const bd=mk(cols.dense,y,'a'),bb=mk(cols.bm,y,'b');A.attr(bd,{width:W*d},400);await A.attr(bb,{width:W*b},300);out.push({y,d,b,age:parseInt(age)});}
    await A.wait(300);
    for(const o of out){o.mix=.7*o.d+.3*o.b;o.bm=mk(cols.mix,o.y,'e');}
    await all(...out.map(o=>A.attr(o.bm,{width:W*o.mix},500)));
    for(const o of out){o.dec=o.mix*Math.pow(.5,o.age/30);o.bc=mk(cols.dec,o.y,'c');}
    await all(...out.map(o=>A.attr(o.bc,{width:W*o.dec},500)));
    out.forEach((o,i)=>{const t=txt(sv,cols.dec+W+14,o.y+11,o.dec.toFixed(2),{a:'start',size:15,mono:1,fill:TH.dark.c,w:700});});
    // old note decays: highlight
    const old=pill(sv,cols.dec+60,out[2].y+48,'c','clock','60 days old',{size:13,h:28,soft:true});await A.pop(old,250);
    // MMR removes the duplicate
    await A.wait(300);
    const x=badge(sv,cols.note+270,Y0+30+1*DY+29,'d','x',{r:16});await A.pop(x,250);await A.fade(rows[1],.3,250);
    const mmr=pill(sv,cols.note+140,Y0+30+1*DY+70,'d',null,'near-duplicate (MMR)',{size:13,h:26,soft:true});await A.pop(mmr,250);
    // top results to the model
    const llm=node(sv,1180,330,'a','cpu','model',{w:90,ls:17});await A.pop(llm);
    for(const i of [0,3,2]){const d=dot(sv,cols.dec+W+60,out[i].y+11,'c',9);d.style.opacity=1;await A.to(d,{x:1130,y:330},400);d.remove();}
    await A.press(llm);
    const top=txt(sv,1180,445,'top 3',{size:17,fill:TH.dark.a});
  }});

/* ===== Big picture ===== */
slide({id:'extras',group:'Big picture',title:'Same core, different extras',
  sub:'Production harnesses converge on one core and differ in how they extend it.',
  cap:'Every production harness here runs the ReAct loop with compaction, surgical edits and output truncation. What sets them apart is what they add on top.',
  async play(A){
    const H=[['pi','b','logo-pi',['steering','session tree']],['OpenCode','c','logo-opencode',['server + SQLite','Code Mode','subagents']],['Hermes','e','logo-hermes',['self-written memory','learned skills','parallel workers']],['OpenClaw','d','logo-openclaw',['private sessions','heartbeat','dreaming']]];
    const xs=[480,665,850,1035], rowsY=[150,205,260,315];
    const core=[['refresh-cw','ReAct loop'],['minimize-2','compaction'],['file-pen','surgical edits'],['scissors','output truncation']];
    const hs=H.map(([n,k,ic],i)=>node(sv,xs[i],60,k,ic,null,{w:58}));
    const hl=H.map(([n,k],i)=>{const t=txt(sv,xs[i],106,n,{size:17,fill:TH.dark[k]});t.style.opacity=0;return t;});
    for(let i=0;i<4;i++){A.pop(hs[i],250);A.fade(hl[i],1,250);await A.wait(100);}
    const bg=E('rect',{x:60,y:128,width:1100,height:214,rx:20,fill:TH.light.c,opacity:0},sv);bg.parentNode.insertBefore(bg,sv.children[1]);await A.fade(bg,1,250);
    txt(sv,90,150-0,'shared core',{a:'start',size:14,fill:TH.dark.c,op:.0});
    for(let r=0;r<4;r++){const g=G(sv,0,0,0);ico(g,core[r][0]==='minimize-2'?'layers':core[r][0],100,rowsY[r]+10,22,TH.dark.c);txt(g,124,rowsY[r]+10,core[r][1],{a:'start',size:18});await A.fade(g,1,150);
      await all(...xs.map((x,i)=>A.wait(i*70).then(()=>A.pop(badge(sv,x,rowsY[r]+10,'c','check',{r:15}),200))));}
    const ex=txt(sv,100,400,'extras',{a:'start',size:18,fill:TH.mute});ex.style.opacity=0;await A.fade(ex,1,200);
    for(let i=0;i<4;i++){const [n,k,,extras]=H[i];for(let j=0;j<extras.length;j++){const p=pill(sv,xs[i],400+j*52,k,null,extras[j],{size:14,h:40,w:172});await A.pop(p,220);}}
  }});

slide({id:'anatomy',group:'Big picture',title:'The complete anatomy',
  sub:'The model sits in the middle, unchanged. The harness is everything around it.',
  cap:'Interfaces, tools, memory, planning and multi-agent orchestration turn a model that reads and writes text into an agent that acts. From words to actions.',
  async play(A){
    const cx=640,cy=285;
    const llm=node(sv,cx,cy,'a','cpu','LLM',{w:120,ls:22});await A.pop(llm);
    const parts=[['monitor','interfaces','k',-90],['wrench','tools','b',-18],['database','memory','e',54],['list-checks','planning','c',126],['users','multi-agent','d',198]];
    const rx=330,ry=200;
    const ring=line(sv,`M${cx+rx},${cy} A${rx},${ry} 0 1 1 ${cx+rx-.1},${cy-4}`,'g',{noarrow:1,dash:'4 14',hide:1});
    for(const [ic,l,k,a] of parts){const r=a*Math.PI/180,x=cx+rx*Math.cos(r),y=cy+ry*Math.sin(r);
      const n=node(sv,x,y,k,ic,l,{w:92,ls:18,ly:26});const ox=x+(x-cx)*1.2,oy=y+(y-cy)*1.2;n._x=ox;n._y=oy;place(n);n.style.opacity=0;
      await all(A.to(n,{x,y,o:1},450,outBack));
      const sp=line(sv,`M${cx+(x-cx)*.28},${cy+(y-cy)*.28} L${cx+(x-cx)*.72},${cy+(y-cy)*.72}`,k,{noarrow:1,sw:4,dash:'2 9',hide:1});sv.insertBefore(sp,sv.children[1]);A.draw(sp,250);
    }
    await A.draw(ring,600);
    const w=pill(sv,cx,560,'k','zap','from words to actions',{size:20,h:48});await A.pop(w);
    await A.press(llm);
  }});
