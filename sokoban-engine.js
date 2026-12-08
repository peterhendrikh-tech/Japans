/* ============================================================
   Kana Master · Sokoban (倉庫番) — levelpakket
   300 vaste, altijd speelbare levels die oplopen in grootte
   (8×8 → 13×13). Levelkiezer + voortgang. Eenmalige munt-
   beloning per level (geen dagelijkse lock, geen farmen).
   Levels zijn deterministisch per levelnummer (reverse-pull =
   altijd oplosbaar). Blootgesteld: window.startSokobanInit()
   ============================================================ */
(function () {
  const DIRS=[[0,-1],[0,1],[-1,0],[1,0]];
  const TIERS=[
    {N:8, boxes:3, pulls:50,  reward:3,  label:'Klein · 8×8'},
    {N:9, boxes:3, pulls:60,  reward:4,  label:'9×9'},
    {N:10,boxes:4, pulls:70,  reward:5,  label:'10×10'},
    {N:11,boxes:4, pulls:85,  reward:6,  label:'11×11'},
    {N:12,boxes:5, pulls:95,  reward:8,  label:'12×12'},
    {N:13,boxes:5, pulls:110, reward:10, label:'Groot · 13×13'}
  ];
  const PER_TIER=50;
  const TOTAL=TIERS.length*PER_TIER;

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
  const tierOf=lvl=>TIERS[Math.floor((lvl-1)/PER_TIER)];

  // ---- generator (reverse-pull) ----
  function genGrid(N,rng,wallCount){const wall=Array.from({length:N},()=>Array(N).fill(0));for(let x=0;x<N;x++){wall[0][x]=1;wall[N-1][x]=1;}for(let y=0;y<N;y++){wall[y][0]=1;wall[y][N-1]=1;}let placed=0,tries=0;while(placed<wallCount&&tries<wallCount*8){tries++;const x=2+Math.floor(rng()*(N-4)),y=2+Math.floor(rng()*(N-4));if(!wall[y][x]){wall[y][x]=1;placed++;}}return wall;}
  function floorsOf(N,wall){const f=[];for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(!wall[y][x])f.push([x,y]);return f;}
  function reachable(N,wall,boxes,from){const kk=(x,y)=>y*N+x;const bs=new Set(boxes.map(b=>kk(b[0],b[1])));const seen=new Set([kk(from[0],from[1])]);const st=[from];while(st.length){const[x,y]=st.pop();for(const[dx,dy]of DIRS){const nx=x+dx,ny=y+dy;if(nx<0||nx>=N||ny<0||ny>=N||wall[ny][nx])continue;const k=kk(nx,ny);if(bs.has(k)||seen.has(k))continue;seen.add(k);st.push([nx,ny]);}}return seen;}
  function generate(N,K,pulls,rng){const kk=(x,y)=>y*N+x;const wc=Math.round((N-2)*(N-2)*0.08);const wall=genGrid(N,rng,wc);const fl=floorsOf(N,wall);if(fl.length<K+3)return null;
    const sh=fl.slice();for(let i=sh.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[sh[i],sh[j]]=[sh[j],sh[i]];}
    const targets=sh.slice(0,K);let boxes=targets.map(t=>t.slice());let player=fl.find(c=>!boxes.some(b=>b[0]===c[0]&&b[1]===c[1]));if(!player)return null;player=player.slice();
    const states=[{boxes:boxes.map(b=>b.slice()),player:player.slice()}];
    for(let step=0;step<pulls;step++){const reach=reachable(N,wall,boxes,player);const cand=[];
      boxes.forEach((b,bi)=>{for(const f of DIRS){const pp=[b[0]-f[0],b[1]-f[1]],pd=[b[0]-2*f[0],b[1]-2*f[1]];const inb=p=>p[0]>=0&&p[0]<N&&p[1]>=0&&p[1]<N;
        if(!inb(pp)||!inb(pd)||wall[pp[1]][pp[0]]||wall[pd[1]][pd[0]])continue;
        if(boxes.some(bb=>bb[0]===pp[0]&&bb[1]===pp[1]))continue;if(boxes.some(bb=>bb[0]===pd[0]&&bb[1]===pd[1]))continue;
        if(!reach.has(kk(pp[0],pp[1])))continue;cand.push({bi,newBox:pp,newPlayer:pd});}});
      if(!cand.length)break;const mv=cand[Math.floor(rng()*cand.length)];boxes=boxes.map((b,i)=>i===mv.bi?mv.newBox:b);player=mv.newPlayer;
      states.push({boxes:boxes.map(b=>b.slice()),player:player.slice()});}
    let best=states[states.length-1],bs=-1;
    for(const s of states){let off=0,disp=0;s.boxes.forEach((b,i)=>{if(!(b[0]===targets[i][0]&&b[1]===targets[i][1]))off++;disp+=Math.abs(b[0]-targets[i][0])+Math.abs(b[1]-targets[i][1]);});const score=off*100+disp;if(off>=Math.min(K,2)&&score>bs){bs=score;best=s;}}
    const off=best.boxes.filter((b,i)=>!(b[0]===targets[i][0]&&b[1]===targets[i][1])).length;
    return {wall,targets,boxStart:best.boxes,playerStart:best.player,off};}
  function buildLevel(lvl){const t=tierOf(lvl);const seed=hashStr('sokolevel#'+lvl);for(let a=0;a<8;a++){const r=generate(t.N,t.boxes,t.pulls,mulberry32(seed+a*7919));if(r&&r.off>=Math.min(t.boxes,2))return {...r,N:t.N};}const r=generate(t.N,t.boxes,t.pulls,mulberry32(seed));return {...r,N:t.N};}

  // ---- status ----
  let root,view,cur,done,N,walls,targetSet,boxes,player,history,moves,startT,clockId,locked,keyH,puz;
  const kk=(x,y)=>y*N+x;

  function start(container){root=container;done=new Set(LS.get('soko-done',[]));view='select';renderSelect();}

  function firstUndone(){for(let i=1;i<=TOTAL;i++)if(!done.has(i))return i;return 1;}

  // ---- levelkiezer ----
  function renderSelect(){
    stopPlay();
    let html=`<div class="sk-wrap">
      <div class="sk-head"><div><div class="sk-title">📦 Sokoban</div><div class="sk-date">${done.size}/${TOTAL} levels opgelost</div></div></div>
      <button class="btn" id="sk-resume" style="margin:0 0 12px">▶ Ga verder (level ${firstUndone()})</button>
      <div class="sk-tierbar">`;
    TIERS.forEach((t,i)=>{const from=i*PER_TIER+1,to=(i+1)*PER_TIER;let d=0;for(let l=from;l<=to;l++)if(done.has(l))d++;
      html+=`<button class="sk-tierbtn" data-tier="${i}">${t.label}<span>${d}/${PER_TIER}</span></button>`;});
    html+=`</div><div id="sk-levels"></div>
      <button class="btn" id="sk-menu" style="background:var(--muted);margin-top:12px;">← Menu</button></div>`;
    root.innerHTML=html;injectStyle();
    let openTier=Math.floor((firstUndone()-1)/PER_TIER);
    root.querySelectorAll('.sk-tierbtn').forEach(b=>b.onclick=()=>{openTier=+b.dataset.tier;drawLevels(openTier);root.querySelectorAll('.sk-tierbtn').forEach(x=>x.classList.toggle('sk-tsel',+x.dataset.tier===openTier));});
    root.querySelector('#sk-resume').onclick=()=>load(firstUndone());
    root.querySelector('#sk-menu').onclick=()=>{stopPlay();(window.switchScreen||function(){})('screen-menu');};
    drawLevels(openTier);root.querySelectorAll('.sk-tierbtn').forEach(x=>x.classList.toggle('sk-tsel',+x.dataset.tier===openTier));
  }
  function drawLevels(ti){const from=ti*PER_TIER+1,to=(ti+1)*PER_TIER;const wrap=root.querySelector('#sk-levels');
    let html='<div class="sk-lvlgrid">';
    for(let l=from;l<=to;l++)html+=`<button class="sk-lvl${done.has(l)?' sk-lvldone':''}" data-lvl="${l}">${done.has(l)?'✓':l}</button>`;
    html+='</div>';wrap.innerHTML=html;
    wrap.querySelectorAll('.sk-lvl').forEach(b=>b.onclick=()=>load(+b.dataset.lvl));
  }

  // ---- level laden/spelen ----
  function load(lvl){cur=lvl;puz=buildLevel(lvl);N=puz.N;walls=puz.wall;targetSet=new Set(puz.targets.map(t=>kk(t[0],t[1])));
    boxes=puz.boxStart.map(b=>b.slice());player=puz.playerStart.slice();history=[];moves=0;locked=false;view='play';renderPlay();startT=Date.now();startClock();}
  function reset(){boxes=puz.boxStart.map(b=>b.slice());player=puz.playerStart.slice();history=[];moves=0;drawGrid();}
  function startClock(){clearInterval(clockId);clockId=setInterval(()=>{const t=root.querySelector('#sk-timer');if(t)t.textContent=fmt(Math.floor((Date.now()-startT)/1000));},1000);}
  function stopPlay(){clearInterval(clockId);if(keyH){window.removeEventListener('keydown',keyH);keyH=null;}}

  function renderPlay(){
    const t=tierOf(cur);
    root.innerHTML=`<div class="sk-wrap">
      <div class="sk-head"><div><div class="sk-title">📦 Level ${cur}</div><div class="sk-date">${t.label} · ${t.boxes} dozen · 🪙 ${t.reward}${done.has(cur)?' ✓':''}</div></div>
        <div class="sk-meta"><span class="sk-chip">⏱️ <span id="sk-timer">0:00</span></span></div></div>
      <p class="sk-uitleg">Duw alle dozen 📦 op de doelvakken ◎. Je kunt duwen maar niet trekken. Pijltjes/toetsen/tik op een aangrenzend vak.</p>
      <div class="sk-boardwrap"><div id="sk-grid" class="sk-grid" style="--n:${N}"></div></div>
      <div class="sk-status" id="sk-status"></div>
      <div class="sk-controls">
        <div class="sk-dpad">
          <button class="sk-key sk-up" data-d="0,-1">▲</button>
          <button class="sk-key sk-left" data-d="-1,0">◀</button>
          <button class="sk-key sk-down" data-d="0,1">▼</button>
          <button class="sk-key sk-right" data-d="1,0">▶</button>
        </div>
        <div class="sk-side">
          <button class="btn sk-btn-2" id="sk-undo">↶ Ongedaan</button>
          <button class="btn sk-btn-2" id="sk-reset">✕ Opnieuw</button>
        </div>
      </div>
      <button class="btn" id="sk-back" style="background:var(--muted);margin-top:10px;">← Levels</button></div>`;
    injectStyle();buildGrid();
    root.querySelectorAll('.sk-key').forEach(b=>b.onclick=()=>{const[dx,dy]=b.dataset.d.split(',').map(Number);move(dx,dy);});
    root.querySelector('#sk-undo').onclick=undo;
    root.querySelector('#sk-reset').onclick=()=>{if(!locked)reset();};
    root.querySelector('#sk-back').onclick=()=>{stopPlay();renderSelect();};
    keyH=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};if(m[e.key]){e.preventDefault();move(m[e.key][0],m[e.key][1]);}};
    window.addEventListener('keydown',keyH);
  }
  function buildGrid(){const g=root.querySelector('#sk-grid');g.innerHTML='';
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=document.createElement('div');c.className='sk-cell';c.dataset.x=x;c.dataset.y=y;g.appendChild(c);}
    g.onpointerdown=e=>{if(locked)return;const el=e.target.closest?e.target.closest('.sk-cell'):null;if(!el)return;const x=+el.dataset.x,y=+el.dataset.y,dx=x-player[0],dy=y-player[1];if(Math.abs(dx)+Math.abs(dy)===1)move(dx,dy);};
    drawGrid();}
  const boxAt=(x,y)=>boxes.findIndex(b=>b[0]===x&&b[1]===y);
  function move(dx,dy){if(locked)return;const tx=player[0]+dx,ty=player[1]+dy;if(tx<0||tx>=N||ty<0||ty>=N||walls[ty][tx])return;
    const bi=boxAt(tx,ty);
    if(bi>=0){const bx=tx+dx,by=ty+dy;if(bx<0||bx>=N||by<0||by>=N||walls[by][bx]||boxAt(bx,by)>=0)return;history.push({p:player.slice(),boxes:boxes.map(b=>b.slice())});boxes[bi]=[bx,by];player=[tx,ty];}
    else{history.push({p:player.slice(),boxes:boxes.map(b=>b.slice())});player=[tx,ty];}
    moves++;drawGrid();if(boxes.every(b=>targetSet.has(kk(b[0],b[1]))))win();}
  function undo(){if(locked||!history.length)return;const s=history.pop();player=s.p;boxes=s.boxes;moves=Math.max(0,moves-1);drawGrid();}
  function drawGrid(){root.querySelectorAll('.sk-cell').forEach(c=>{const x=+c.dataset.x,y=+c.dataset.y;c.className='sk-cell';let h='';
      if(walls[y][x])c.classList.add('sk-wall');
      else{if(targetSet.has(kk(x,y)))c.classList.add('sk-target');const bi=boxAt(x,y);if(bi>=0)h=`<div class="sk-box${targetSet.has(kk(x,y))?' sk-box-on':''}"></div>`;if(player[0]===x&&player[1]===y)h+=`<div class="sk-player"></div>`;}
      c.innerHTML=h;});
    const st=root.querySelector('#sk-status');if(st&&!locked)st.textContent=`Dozen op doel: ${boxes.filter(b=>targetSet.has(kk(b[0],b[1]))).length}/${puz.targets.length} · zetten ${moves}`;}

  function win(){stopPlay();locked=true;const fresh=!done.has(cur);const reward=tierOf(cur).reward;
    if(fresh){done.add(cur);LS.set('soko-done',[...done]);try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(reward);}catch(e){}}
    const bestKey='soko-best';const best=LS.get(bestKey,{});if(best[cur]==null||moves<best[cur]){best[cur]=moves;LS.set(bestKey,best);}
    celebrate(fresh?reward:0);
    setTimeout(()=>{const st=root.querySelector('#sk-status');const next=cur<TOTAL?cur+1:null;
      st.innerHTML=`<div class="sk-done">🎉 Level ${cur} opgelost in ${moves} zetten!${fresh?` +🪙 ${reward}`:' (al eerder gehaald)'}</div>
        <div class="sk-nextrow">${next?`<button class="btn" id="sk-next">Volgend level (${next}) →</button>`:'<div class="sk-done">🏆 Alle levels in deze reeks!</div>'}<button class="btn sk-btn-2" id="sk-tolevels">Levels</button></div>`;
      const nb=root.querySelector('#sk-next');if(nb)nb.onclick=()=>load(next);
      root.querySelector('#sk-tolevels').onclick=()=>renderSelect();
    },650);
  }
  function celebrate(reward){if(reward>0){const c=document.createElement('div');c.className='sk-coinpop';c.textContent=`+🪙${reward}`;root.appendChild(c);setTimeout(()=>c.remove(),1500);}
    const em=['📦','✨','🎉','🏮'];for(let i=0;i<12;i++){const s=document.createElement('div');s.className='sk-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){if(document.getElementById('sk-style'))return;const s=document.createElement('style');s.id='sk-style';s.textContent=`
    .sk-wrap{position:relative}
    .sk-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
    .sk-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
    .sk-date{font-size:13px;color:var(--muted)}
    .sk-meta{display:flex;gap:6px}
    .sk-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
    .sk-tierbar{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
    .sk-tierbtn{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-weight:700;font-size:12px;color:var(--text);cursor:pointer}
    .sk-tierbtn span{font-size:11px;color:var(--muted);font-weight:600}
    .sk-tierbtn.sk-tsel{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary) inset}
    .sk-lvlgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
    .sk-lvl{aspect-ratio:1;background:var(--input-bg);border:1px solid var(--border);border-radius:8px;font-weight:700;font-size:13px;color:var(--text);cursor:pointer}
    .sk-lvldone{background:color-mix(in srgb,var(--success) 22%,var(--input-bg));border-color:var(--success);color:var(--success)}
    .sk-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 10px}
    .sk-boardwrap{display:flex;justify-content:center}
    .sk-grid{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:0;width:100%;max-width:min(94vw,380px);aspect-ratio:1;background:var(--sumi);border:3px solid var(--sumi);border-radius:8px;overflow:hidden;touch-action:manipulation;user-select:none}
    .sk-cell{position:relative;aspect-ratio:1;background:color-mix(in srgb,var(--sumi) 5%,var(--input-bg));border:1px solid color-mix(in srgb,var(--sumi) 10%,transparent);display:flex;align-items:center;justify-content:center}
    .sk-wall{background:var(--sumi)}
    .sk-target::after{content:"";position:absolute;width:42%;height:42%;border-radius:50%;border:3px solid color-mix(in srgb,var(--shu) 65%,transparent)}
    .sk-box{position:relative;z-index:2;width:80%;height:80%;border-radius:4px;background:var(--kincha);box-shadow:inset 0 0 0 3px color-mix(in srgb,#000 20%,transparent),inset 0 0 0 6px color-mix(in srgb,var(--kincha) 60%,#fff)}
    .sk-box-on{background:var(--matsuba);box-shadow:inset 0 0 0 3px color-mix(in srgb,#000 22%,transparent),inset 0 0 0 6px color-mix(in srgb,var(--matsuba) 55%,#fff)}
    .sk-player{position:relative;z-index:3;width:60%;height:60%;border-radius:50%;background:var(--ai);border:2px solid #fff8ee;box-shadow:0 1px 3px rgba(0,0,0,.4)}
    .sk-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 8px;min-height:18px;font-weight:700}
    .sk-controls{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
    .sk-dpad{display:grid;grid-template-columns:repeat(3,44px);grid-template-rows:repeat(2,44px);gap:6px}
    .sk-up{grid-column:2;grid-row:1}.sk-left{grid-column:1;grid-row:2}.sk-down{grid-column:2;grid-row:2}.sk-right{grid-column:3;grid-row:2}
    .sk-key{background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-size:18px;font-weight:800;color:var(--dark);cursor:pointer}
    .sk-key:active{background:var(--kincha);color:#fff8ee}
    .sk-side{display:flex;flex-direction:column;gap:8px;flex:1;min-width:130px}
    .sk-btn-2{background:var(--input-bg)!important;color:var(--text)!important;border:1px solid var(--border)!important;box-shadow:none!important;margin:0!important}
    .sk-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px;margin-bottom:8px}
    .sk-nextrow{display:grid;gap:8px}
    .sk-coinpop{position:absolute;top:35%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:sk-coin 1.5s ease-out forwards;z-index:60}
    @keyframes sk-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
    .sk-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:sk-fall 1.5s ease-in forwards;z-index:50}
    @keyframes sk-fall{to{transform:translateY(460px) rotate(220deg);opacity:0}}
  `;document.head.appendChild(s);}

  window.KanaSokoban={start};
  window.startSokobanInit=function(){(window.switchScreen||function(){})('screen-sokoban');const el=document.getElementById('sokoban-root');if(el)start(el);};
})();
