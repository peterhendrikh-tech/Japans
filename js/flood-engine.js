/* ============================================================
   Kana Master · Flood-It (色ぬり) — dagelijkse puzzel
   Overspoel het hele bord naar één kleur vanuit de hoek,
   binnen het zettenlimiet. Kleurknoppen tonen Japanse
   kleurwoorden (赤 青 緑 黄 紫 茶). Munten bij winst (1×/dag).
   Blootgesteld: window.startFloodInit(), window.KanaFlood
   ============================================================ */
(function () {
  const N = 8, REWARD = 10;
  const KLEUREN = [
    {kanji:'赤', nl:'rood',  css:'var(--shu)'},
    {kanji:'青', nl:'blauw', css:'var(--ai)'},
    {kanji:'緑', nl:'groen', css:'var(--matsuba)'},
    {kanji:'黄', nl:'geel',  css:'#d9a600'},
    {kanji:'紫', nl:'paars', css:'var(--budou)'},
    {kanji:'茶', nl:'bruin', css:'var(--kincha)'}
  ];
  const K = KLEUREN.length;

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

  function regionCells(g,col){ // cellen verbonden met (0,0), zelfde kleur als origine of doelkleur col
    const target=g[0][0];const seen=Array.from({length:N},()=>Array(N).fill(false));const st=[[0,0]];seen[0][0]=true;const cells=[[0,0]];
    while(st.length){const [x,y]=st.pop();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=x+dx,ny=y+dy;if(nx>=0&&nx<N&&ny>=0&&ny<N&&!seen[ny][nx]&&g[ny][nx]===target){seen[ny][nx]=true;st.push([nx,ny]);cells.push([nx,ny]);}});}
    return cells;
  }
  function apply(g,col){const cells=regionCells(g);for(const [x,y] of cells)g[y][x]=col;return g;}
  function uniform(g){const v=g[0][0];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(g[y][x]!==v)return false;return true;}
  function greedyMoves(g0){ // heuristiek: kies kleur die de meeste nieuwe cellen wint
    const g=g0.map(r=>r.slice());let moves=0;
    while(!uniform(g)&&moves<200){let best=-1,bestGain=-1;const before=regionCells(g).length;
      for(let c=0;c<K;c++){if(c===g[0][0])continue;const gg=g.map(r=>r.slice());apply(gg,c);const gain=regionCells(gg).length;if(gain>bestGain){bestGain=gain;best=c;}}
      apply(g,best);moves++;}
    return moves;
  }
  function buildDaily(dateStr){
    const rng=mulberry32(hashStr(dateStr+'#flood'));
    const g=Array.from({length:N},()=>Array.from({length:N},()=>Math.floor(rng()*K)));
    const limit=greedyMoves(g)+3;
    return {grid:g.map(r=>r.slice()),limit,dateStr};
  }

  let root,puz,grid,moves,startT,clockId,cdId,elapsed,locked;
  function start(container){root=container;const date=todayStr();puz=buildDaily(date);grid=puz.grid.map(r=>r.slice());moves=0;elapsed=0;
    const done=LS.get('kp-flood-'+date,null);render();
    if(done){locked=true;const v=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)grid[y][x]=grid[0][0];drawGrid();showDone(done.time||0,done.moves||0,done.coins>0,false);}
    else{locked=false;startT=Date.now();startClock();}}
  function startClock(){clearInterval(clockId);clockId=setInterval(()=>{elapsed=Math.floor((Date.now()-startT)/1000);const t=root.querySelector('#fd-timer');if(t)t.textContent=fmt(elapsed);},1000);}

  function render(){
    root.innerHTML=`
      <div class="fd-wrap">
        <div class="fd-head"><div><div class="fd-title">🎨 Kleurnet</div><div class="fd-date">${nlDate(puz.dateStr)}</div></div>
          <div class="fd-meta"><span class="fd-chip">🪙 ${REWARD}</span><span class="fd-chip">⏱️ <span id="fd-timer">0:00</span></span></div></div>
        <p class="fd-uitleg">Kies steeds een kleur; het gebied linksboven "overspoelt" naar die kleur en slokt aangrenzende vakjes op. Maak het hele bord één kleur binnen het zettenlimiet. De knoppen tonen de Japanse kleurwoorden.</p>
        <div class="fd-boardwrap"><div id="fd-grid" class="fd-grid" style="--n:${N}"></div></div>
        <div class="fd-status" id="fd-status"></div>
        <div class="fd-palette" id="fd-palette"></div>
        <button class="btn" id="fd-back" style="background:var(--muted);margin-top:10px;">← Menu</button>
      </div>`;
    injectStyle();drawGrid();drawPalette();updateStatus();
    root.querySelector('#fd-back').onclick=()=>{clearInterval(clockId);clearInterval(cdId);(window.switchScreen||function(){})('screen-menu');};
  }
  function drawGrid(){const g=root.querySelector('#fd-grid');g.innerHTML='';
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=document.createElement('div');c.className='fd-cell';c.style.background=KLEUREN[grid[y][x]].css;if(x===0&&y===0)c.classList.add('fd-origin');g.appendChild(c);}}
  function drawPalette(){const p=root.querySelector('#fd-palette');p.innerHTML='';
    KLEUREN.forEach((kl,c)=>{const b=document.createElement('button');b.className='fd-swatch';b.style.background=kl.css;b.innerHTML=`<span class="fd-kanji">${kl.kanji}</span><span class="fd-nl">${kl.nl}</span>`;b.onclick=()=>play(c);p.appendChild(b);});}
  function play(c){if(locked)return;if(c===grid[0][0]){const g=root.querySelector('#fd-grid');g.classList.add('fd-nudge');setTimeout(()=>g.classList.remove('fd-nudge'),200);return;}
    apply(grid,c);moves++;drawGrid();updateStatus();
    if(uniform(grid))win();else if(moves>=puz.limit)updateStatus(true);}
  function updateStatus(over){const el=root.querySelector('#fd-status');if(!el)return;
    const region=regionCells(grid).length;
    el.innerHTML=`Zetten: <b class="${moves>puz.limit?'fd-over':''}">${moves}</b>/${puz.limit} · veroverd ${region}/${N*N}${moves>puz.limit?' · <span class="fd-over">boven limiet</span>':''}`;}

  function win(){clearInterval(clockId);locked=true;const date=todayStr();const time=elapsed;const binnen=moves<=puz.limit;const coins=binnen?REWARD:0;
    LS.set('kp-flood-'+date,{time,moves,coins});
    if(binnen){try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(REWARD);}catch(e){}}
    celebrate(binnen);setTimeout(()=>showDone(time,moves,binnen,true),700);}
  function showDone(time,mv,binnen,fresh){const st=root.querySelector('#fd-status');
    if(st)st.innerHTML=`<div class="fd-done">${binnen?'🎉':'✅'} ${fresh?(binnen?`Opgelost in ${mv} zetten! +🪙 ${REWARD}`:`Opgelost in ${mv} zetten (boven limiet, geen munten)`):'Vandaag al gedaan'} · ⏱️ ${fmt(time)}<div class="fd-count">Nieuwe puzzel over <b id="fd-cd">–</b></div></div>`;
    const el=root.querySelector('#fd-cd');if(!el)return;const upd=()=>{const now=new Date(),m=new Date(now);m.setHours(24,0,0,0);let s=Math.floor((m-now)/1000);const h=s/3600|0;s%=3600;el.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};upd();clearInterval(cdId);cdId=setInterval(upd,1000);}
  function celebrate(binnen){const c=document.createElement('div');c.className='fd-coinpop';c.textContent=binnen?`+🪙${REWARD}`:'✓';root.appendChild(c);setTimeout(()=>c.remove(),1500);
    const em=['🎨','✨','🎉'];for(let i=0;i<12;i++){const s=document.createElement('div');s.className='fd-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){if(document.getElementById('fd-style'))return;const s=document.createElement('style');s.id='fd-style';s.textContent=`
    .fd-wrap{position:relative}
    .fd-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
    .fd-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
    .fd-date{font-size:13px;color:var(--muted)}
    .fd-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
    .fd-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
    .fd-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 10px}
    .fd-boardwrap{display:flex;justify-content:center}
    .fd-grid{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:0;width:100%;max-width:360px;aspect-ratio:1;border:3px solid var(--sumi);border-radius:8px;overflow:hidden}
    .fd-cell{aspect-ratio:1;transition:background .25s}
    .fd-origin{box-shadow:0 0 0 2px #fff8ee inset}
    .fd-nudge{animation:fd-nudge .2s}@keyframes fd-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(-4px)}}
    .fd-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 8px;min-height:18px;font-weight:700}
    .fd-over{color:var(--danger)}
    .fd-palette{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
    .fd-swatch{position:relative;aspect-ratio:.8;border:2px solid var(--sumi);border-radius:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff8ee;text-shadow:0 1px 3px rgba(0,0,0,.5);padding:2px}
    .fd-kanji{font-family:var(--font-display);font-weight:800;font-size:clamp(16px,5vw,22px)}
    .fd-nl{font-size:9px;font-weight:700;opacity:.95}
    .fd-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px}
    .fd-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:6px}
    .fd-coinpop{position:absolute;top:40%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:fd-coin 1.5s ease-out forwards;z-index:60}
    @keyframes fd-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
    .fd-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:fd-fall 1.5s ease-in forwards;z-index:50}
    @keyframes fd-fall{to{transform:translateY(440px) rotate(220deg);opacity:0}}
  `;document.head.appendChild(s);}

  window.KanaFlood={start};
  window.startFloodInit=function(){(window.switchScreen||function(){})('screen-flood');const el=document.getElementById('flood-root');if(el)start(el);};
})();
