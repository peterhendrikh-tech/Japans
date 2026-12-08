/* ============================================================
   Kana Master · Frogger (かえる) — dagelijkse arcade-uitdaging
   Langer bord (6 rivier- + 6 weglanen). Respawn-genade zodat je
   na een bloem/dood niet meteen weer sneuvelt. Munten als je alle
   5 huisjes vult (1x/dag).
   Blootgesteld: window.startFroggerInit(), window.KanaFrogger
   ============================================================ */
(function () {
  const COLS = 11, REWARD = 12;
  // rijen: 0 huisjes | 1-6 rivier | 7 berm | 8-13 weg | 14 start
  const RIVER_ROWS = [1,2,3,4,5,6];
  const MEDIAN = 7;
  const ROAD_ROWS = [8,9,10,11,12,13];
  const START_ROW = 14;
  const ROWS = 15;
  const BAY_COLS = [1,3,5,7,9];
  const CARS = ['🚗','🚕','🚙','🚌','🚚'];
  const GRACE_MS = 1000;

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

  function buildLanes(rng){
    const lanes={};
    const mk=(kind,minLen,maxLen,minPer,maxPer,minSp,maxSp)=>{
      const len=minLen+Math.floor(rng()*(maxLen-minLen+1));
      const period=Math.max(len+2, minPer+Math.floor(rng()*(maxPer-minPer+1)));
      const dir=rng()<0.5?-1:1;const speed=minSp+rng()*(maxSp-minSp);
      const L=period*Math.ceil((COLS+maxLen+2)/period);
      const bases=[];for(let x=0;x<L;x+=period)bases.push(x);
      return {kind,dir,speed,len,period,L,bases,offset0:rng()*L,emoji:kind==='car'?CARS[Math.floor(rng()*CARS.length)]:'🪵'};
    };
    // rivier: onderste lane (dichtst bij berm) makkelijker, bovenste (bij huisjes) rustiger
    RIVER_ROWS.forEach((r,i)=>{ const slow = (r===1); lanes[r]=mk('log',2,4,4,5, slow?0.8:1.0, slow?1.4:1.9); });
    // weg
    ROAD_ROWS.forEach((r,i)=>{ lanes[r]=mk('car',1,2,4,6,1.3,2.4); });
    return lanes;
  }
  function buildDaily(dateStr){const rng=mulberry32(hashStr(dateStr+'#frog2'));return {lanes:buildLanes(rng),dateStr};}

  function laneIntervals(l,t){const shift=l.dir*l.speed*t + l.offset0;const out=[];for(const b of l.bases){let x=((b+shift)%l.L+l.L)%l.L;out.push(x);out.push(x-l.L);}return out;}
  function overlaps(ax,aw,bx,bw){return ax<bx+bw && bx<ax+aw;}

  let root,puz,lanes,cv,ctx,cell,frogX,frogRow,bays,lives,t0,raf,startWall,cdId,locked,keyH,gameOver,graceUntil;
  function start(container){root=container;const date=todayStr();puz=buildDaily(date);lanes=puz.lanes;
    bays=[false,false,false,false,false];lives=5;gameOver=false;resetFrog();render();
    const done=LS.get('kp-frog-'+date,null);
    if(done){locked=true;bays=[true,true,true,true,true];updateHud();drawDoneOverlay(done.time||0,false);draw(0);}
    else{locked=false;startWall=performance.now();t0=performance.now();graceUntil=performance.now()+GRACE_MS;loop();}
  }
  function resetFrog(){frogX=Math.floor(COLS/2);frogRow=START_ROW;graceUntil=performance.now()+GRACE_MS;}

  function render(){
    root.innerHTML=`
      <div class="fr-wrap">
        <div class="fr-head"><div><div class="fr-title">🐸 Frogger</div><div class="fr-date">${nlDate(puz.dateStr)}</div></div>
          <div class="fr-meta"><span class="fr-chip">🪙 ${REWARD}</span><span class="fr-chip">❤️ <span id="fr-lives">${lives}</span></span><span class="fr-chip">🏠 <span id="fr-bays">0</span>/5</span></div></div>
        <p class="fr-uitleg">Breng de kikker naar de vijf huisjes bovenaan. Ontwijk de auto's en spring op de boomstammen om de rivier over te steken — in het water zonder stam verdrink je! Beweeg met de pijltjes, de pijltjestoetsen of door te vegen. Vlak na een respawn ben je even onkwetsbaar (kikker knippert).</p>
        <div class="fr-boardwrap"><canvas id="fr-canvas"></canvas></div>
        <div class="fr-status" id="fr-status"></div>
        <div class="fr-dpad">
          <button class="fr-key fr-up" data-d="0,-1">▲</button>
          <button class="fr-key fr-left" data-d="-1,0">◀</button>
          <button class="fr-key fr-down" data-d="0,1">▼</button>
          <button class="fr-key fr-right" data-d="1,0">▶</button>
        </div>
        <button class="btn" id="fr-back" style="background:var(--muted);margin-top:10px;">← Menu</button>
      </div>`;
    injectStyle();
    cv=root.querySelector('#fr-canvas');ctx=cv.getContext('2d');sizeCanvas();
    root.querySelectorAll('.fr-key').forEach(b=>b.onclick=()=>{const[dx,dy]=b.dataset.d.split(',').map(Number);hop(dx,dy);});
    root.querySelector('#fr-back').onclick=()=>{cleanup();(window.switchScreen||function(){})('screen-menu');};
    keyH=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(m[e.key]){e.preventDefault();hop(m[e.key][0],m[e.key][1]);}};
    window.addEventListener('keydown',keyH);
    let sx=0,sy=0;cv.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;});
    cv.addEventListener('pointerup',e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)<12&&Math.abs(dy)<12){hop(0,-1);return;}if(Math.abs(dx)>Math.abs(dy))hop(dx>0?1:-1,0);else hop(0,dy>0?1:-1);});
    window.addEventListener('resize',sizeCanvas);
  }
  function sizeCanvas(){const wrap=root.querySelector('.fr-boardwrap');if(!wrap||!cv)return;const w=Math.min(wrap.clientWidth||340,360);cell=Math.floor(w/COLS);cv.width=cell*COLS;cv.height=cell*ROWS;cv.style.width=cv.width+'px';cv.style.height=cv.height+'px';if(locked||gameOver)draw((performance.now()-t0)/1000||0);}
  function cleanup(){if(raf)cancelAnimationFrame(raf);clearInterval(cdId);if(keyH)window.removeEventListener('keydown',keyH);window.removeEventListener('resize',sizeCanvas);}

  function hop(dx,dy){
    if(locked||gameOver)return;
    let nx=frogX+dx, nr=frogRow+dy;
    if(nr<0)nr=0;if(nr>ROWS-1)nr=ROWS-1;
    nx=Math.max(0,Math.min(COLS-1,nx));
    frogX=Math.round(nx); frogRow=nr;
    if(frogRow===0){
      const col=Math.round(frogX);const bi=BAY_COLS.indexOf(col);
      if(bi>=0&&!bays[bi]){bays[bi]=true;updateHud();if(bays.every(Boolean)){win();return;}resetFrog();}
      else { die(); }
    }
  }
  function die(){ if(locked)return; if(performance.now()<graceUntil)return; lives--; updateHud(); if(lives<=0){gameOver=true;drawGameOver();} else resetFrog(); }
  function updateHud(){const l=root.querySelector('#fr-lives');if(l)l.textContent=Math.max(0,lives);const b=root.querySelector('#fr-bays');if(b)b.textContent=bays.filter(Boolean).length;}

  function loop(){const now=performance.now();const t=(now-t0)/1000;update(t,now);draw(t,now);raf=requestAnimationFrame(loop);}
  function update(t,now){
    if(locked||gameOver)return;const row=frogRow;const inGrace=now<graceUntil;
    if(RIVER_ROWS.includes(row)){
      const l=lanes[row];const ints=laneIntervals(l,t);let onLog=false;
      for(const x of ints){if(overlaps(frogX,1,x,l.len)){onLog=true;break;}}
      if(onLog){frogX += l.dir*l.speed*(1/60);if(frogX<0||frogX>COLS-1){if(!inGrace){die();return;} else {frogX=Math.max(0,Math.min(COLS-1,frogX));}}}
      else if(!inGrace){ die(); return; }
    }
    if(ROAD_ROWS.includes(row) && !inGrace){
      const l=lanes[row];const ints=laneIntervals(l,t);
      for(const x of ints){if(overlaps(frogX,0.8,x+0.1,l.len-0.2)){die();return;}}
    }
  }

  function draw(t,now){
    if(!ctx)return;const C=cell;
    for(let r=0;r<ROWS;r++){let col;
      if(r===0)col='#12303a'; else if(RIVER_ROWS.includes(r))col=getVar('--ai'); else if(r===MEDIAN||r===START_ROW)col=mix('--matsuba',22); else col=getVar('--sumi');
      ctx.fillStyle=col;ctx.fillRect(0,r*C,cv.width,C);
    }
    for(let i=0;i<BAY_COLS.length;i++){const cx=BAY_COLS[i]*C;ctx.font=`${Math.floor(C*0.8)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(bays[i]?'🐸':'🪷',cx+C/2,C/2);}
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`${Math.floor(C*0.8)}px serif`;
    RIVER_ROWS.concat(ROAD_ROWS).forEach(r=>{const l=lanes[r];const ints=laneIntervals(l,t);
      for(const x of ints){const px=x*C, w=l.len*C, py=r*C;if(px>cv.width||px+w<0)continue;
        if(l.kind==='log'){ctx.fillStyle=getVar('--kincha');roundRect(px+2,py+C*0.18,w-4,C*0.64,6);ctx.fill();ctx.fillStyle='rgba(0,0,0,.15)';for(let k=1;k<l.len;k++)ctx.fillRect(px+k*C,py+C*0.18,2,C*0.64);}
        else { for(let k=0;k<l.len;k++)ctx.fillText(l.emoji, px+k*C+C/2, py+C/2); }
      }});
    // kikker (knippert tijdens genade)
    const blink = now && now<graceUntil && (Math.floor(now/120)%2===0);
    if(!blink){ctx.font=`${Math.floor(C*0.82)}px serif`;ctx.fillText('🐸', frogX*C+C/2, frogRow*C+C/2);}
  }
  function roundRect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
  function getVar(n){return getComputedStyle(document.body).getPropertyValue(n).trim()||'#333';}
  function mix(n,pct){return `color-mix(in srgb, ${getVar(n)} ${pct}%, ${getVar('--input-bg')})`;}

  function win(){cleanup();locked=true;const date=todayStr();const time=Math.floor((performance.now()-startWall)/1000);LS.set('kp-frog-'+date,{time,coins:REWARD});
    try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(REWARD);}catch(e){}
    draw((performance.now()-t0)/1000);celebrate();setTimeout(()=>drawDoneOverlay(time,true),700);}
  function drawGameOver(){const st=root.querySelector('#fr-status');if(st)st.innerHTML=`<div class="fr-over">💥 Game over · <button class="fr-retry" id="fr-retry">Opnieuw proberen</button></div>`;
    const rb=root.querySelector('#fr-retry');if(rb)rb.onclick=()=>{if(locked)return;bays=[false,false,false,false,false];lives=5;gameOver=false;resetFrog();updateHud();t0=performance.now();startWall=performance.now();root.querySelector('#fr-status').innerHTML='';loop();};}
  function drawDoneOverlay(time,fresh){const st=root.querySelector('#fr-status');if(st)st.innerHTML=`<div class="fr-done">🎉 ${fresh?`Alle huisjes gevuld! +🪙 ${REWARD}`:'Vandaag al gehaald'} · ⏱️ ${fmt(time)}<div class="fr-count">Nieuwe uitdaging over <b id="fr-cd">–</b></div></div>`;
    const el=root.querySelector('#fr-cd');if(!el)return;const upd=()=>{const now=new Date(),m=new Date(now);m.setHours(24,0,0,0);let s=Math.floor((m-now)/1000);const h=s/3600|0;s%=3600;el.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};upd();clearInterval(cdId);cdId=setInterval(upd,1000);}
  function celebrate(){const c=document.createElement('div');c.className='fr-coinpop';c.textContent=`+🪙${REWARD}`;root.appendChild(c);setTimeout(()=>c.remove(),1500);
    const em=['🐸','✨','🎉','🪷'];for(let i=0;i<14;i++){const s=document.createElement('div');s.className='fr-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){if(document.getElementById('fr-style'))return;const s=document.createElement('style');s.id='fr-style';s.textContent=`
    .fr-wrap{position:relative}
    .fr-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
    .fr-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
    .fr-date{font-size:13px;color:var(--muted)}
    .fr-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
    .fr-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
    .fr-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 10px}
    .fr-boardwrap{display:flex;justify-content:center}
    #fr-canvas{border:3px solid var(--sumi);border-radius:8px;touch-action:none;max-width:100%}
    .fr-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 8px;min-height:18px;font-weight:700}
    .fr-over{color:var(--danger);font-weight:800}
    .fr-retry{margin-left:8px;background:var(--shu);color:#fff8ee;border:none;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer}
    .fr-dpad{display:grid;grid-template-columns:repeat(3,48px);grid-template-rows:repeat(2,48px);gap:6px;justify-content:center}
    .fr-up{grid-column:2;grid-row:1}.fr-left{grid-column:1;grid-row:2}.fr-down{grid-column:2;grid-row:2}.fr-right{grid-column:3;grid-row:2}
    .fr-key{background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-size:20px;font-weight:800;color:var(--dark);cursor:pointer}
    .fr-key:active{background:var(--matsuba);color:#fff8ee}
    .fr-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px}
    .fr-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:6px}
    .fr-coinpop{position:absolute;top:35%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:fr-coin 1.5s ease-out forwards;z-index:60}
    @keyframes fr-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
    .fr-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:fr-fall 1.5s ease-in forwards;z-index:50}
    @keyframes fr-fall{to{transform:translateY(560px) rotate(220deg);opacity:0}}
  `;document.head.appendChild(s);}

  window.KanaFrogger={start};
  window.startFroggerInit=function(){(window.switchScreen||function(){})('screen-frogger');const el=document.getElementById('frogger-root');if(el)start(el);};
})();
