/* ============================================================
   Kana Master · Akari (灯り / Light-up) — dagelijkse 7×7 puzzel
   Plaats lampen (🏮) op witte vakken zodat alles verlicht is,
   geen lamp een andere ziet, en de cijfers op de muren kloppen.
   Blootgesteld: window.startAkariInit(), window.KanaAkari
   ============================================================ */
(function () {
  const N = 7;
  const REWARD = 15;

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

  function genWalls(rng){
    const wall=Array.from({length:N},()=>Array(N).fill(0));
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(rng()<0.20)wall[y][x]=1;
    const hseg=Array.from({length:N},()=>Array(N).fill(-1)),vseg=Array.from({length:N},()=>Array(N).fill(-1));
    let hid=0;for(let y=0;y<N;y++){let c=-1;for(let x=0;x<N;x++){if(wall[y][x])c=-1;else{if(c<0)c=hid++;hseg[y][x]=c;}}}
    let vid=0;for(let x=0;x<N;x++){let c=-1;for(let y=0;y<N;y++){if(wall[y][x])c=-1;else{if(c<0)c=vid++;vseg[y][x]=c;}}}
    const whites=[],hcells={},vcells={};
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!wall[y][x]){whites.push([x,y]);(hcells[hseg[y][x]]=hcells[hseg[y][x]]||[]).push([x,y]);(vcells[vseg[y][x]]=vcells[vseg[y][x]]||[]).push([x,y]);}
    return {wall,hseg,vseg,whites,hcells,vcells};
  }
  function solve(P,budget){
    const {wall,hseg,vseg,whites,hcells,vcells}=P;
    const lit=Array.from({length:N},()=>Array(N).fill(false)),lamp=Array.from({length:N},()=>Array(N).fill(false));
    const hUsed=new Set(),vUsed=new Set();let steps=0,over=false;
    const recompute=()=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)lit[y][x]=false;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(lamp[y][x]){for(const[cx,cy]of hcells[hseg[y][x]])lit[cy][cx]=true;for(const[cx,cy]of vcells[vseg[y][x]])lit[cy][cx]=true;}};
    const firstUnlit=()=>{for(const[x,y]of whites)if(!lit[y][x])return[x,y];return null;};
    const bt=()=>{if(over)return false;if(++steps>budget){over=true;return false;}recompute();const c=firstUnlit();if(!c)return true;const[x,y]=c;const cands=[];
      for(const[cx,cy]of hcells[hseg[y][x]])if(!lamp[cy][cx]&&!hUsed.has(hseg[cy][cx])&&!vUsed.has(vseg[cy][cx]))cands.push([cx,cy]);
      for(const[cx,cy]of vcells[vseg[y][x]])if(!lamp[cy][cx]&&!hUsed.has(hseg[cy][cx])&&!vUsed.has(vseg[cy][cx]))cands.push([cx,cy]);
      for(const[cx,cy]of cands){lamp[cy][cx]=true;hUsed.add(hseg[cy][cx]);vUsed.add(vseg[cy][cx]);if(bt())return true;lamp[cy][cx]=false;hUsed.delete(hseg[cy][cx]);vUsed.delete(vseg[cy][cx]);if(over)return false;}
      return false;};
    return bt()?lamp:null;
  }
  function buildDaily(dateStr){
    for(let a=0;a<40;a++){const rng=mulberry32(hashStr(dateStr+'#akari#'+a));const P=genWalls(rng);const lamp=solve(P,20000);
      if(lamp){ // cijfers op muren (toon ~70%)
        const nums=new Map();
        for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(P.wall[y][x]){let c=0;[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{const nx=x+dx,ny=y+dy;if(nx>=0&&nx<N&&ny>=0&&ny<N&&lamp[ny][nx])c++;});if(rng()<0.7)nums.set(y*N+x,c);}
        return {wall:P.wall,hseg:P.hseg,vseg:P.vseg,whites:P.whites,nums,dateStr};
      }
    }
    return null;
  }

  let root,puz,lamp,startT,clockId,cdId,elapsed,locked;
  function start(container){root=container;const date=todayStr();puz=buildDaily(date);lamp=Array.from({length:N},()=>Array(N).fill(false));
    const done=LS.get('kp-akari-'+date,null);render();
    if(done){locked=true;showDone(done.time||0,false);}else{locked=false;startT=Date.now();startClock();drawGrid();}} // was refresh(): die functie bestaat niet in Akari
  function startClock(){clearInterval(clockId);clockId=setInterval(()=>{elapsed=Math.floor((Date.now()-startT)/1000);const t=root.querySelector('#ak-timer');if(t)t.textContent=fmt(elapsed);},1000);}

  function analyse(){
    const lit=Array.from({length:N},()=>Array(N).fill(false));
    const conflict=Array.from({length:N},()=>Array(N).fill(false));
    // verlicht + conflicten via stralen tot muur
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(lamp[y][x]){
      lit[y][x]=true;
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{let nx=x+dx,ny=y+dy;while(nx>=0&&nx<N&&ny>=0&&ny<N&&!puz.wall[ny][nx]){lit[ny][nx]=true;if(lamp[ny][nx]){conflict[y][x]=true;conflict[ny][nx]=true;}nx+=dx;ny+=dy;}});
    }
    let allLit=true;for(const[x,y]of puz.whites)if(!lit[y][x])allLit=false;
    let anyConflict=false;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(conflict[y][x])anyConflict=true;
    // cijfers
    let numsOK=true;const numState=new Map();
    puz.nums.forEach((val,k)=>{const x=k%N,y=(k-x)/N;let c=0;[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{const nx=x+dx,ny=y+dy;if(nx>=0&&nx<N&&ny>=0&&ny<N&&lamp[ny][nx])c++;});numState.set(k,c===val?'ok':(c>val?'bad':'part'));if(c!==val)numsOK=false;});
    return {lit,conflict,allLit,anyConflict,numsOK,numState};
  }

  function render(){
    root.innerHTML=`
      <div class="ak-wrap">
        <div class="ak-head"><div><div class="ak-title">🏮 Akari</div><div class="ak-date">${nlDate(puz.dateStr)}</div></div>
          <div class="ak-meta"><span class="ak-chip">🪙 ${REWARD}</span><span class="ak-chip">⏱️ <span id="ak-timer">0:00</span></span></div></div>
        <p class="ak-uitleg">Tik op een wit vak om een lamp te plaatsen. Elke lamp verlicht zijn rij en kolom tot aan een muur. Verlicht álle vakken, laat geen lamp een andere zien, en zorg dat het cijfer op een muur klopt met het aantal aangrenzende lampen.</p>
        <div class="ak-boardwrap"><div id="ak-grid" class="ak-grid" style="--n:${N}"></div></div>
        <div class="ak-status" id="ak-status"></div>
        <button class="btn" id="ak-back" style="background:var(--muted);margin-top:10px;">← Menu</button>
      </div>`;
    injectStyle();drawGrid();
    root.querySelector('#ak-back').onclick=()=>{clearInterval(clockId);clearInterval(cdId);(window.switchScreen||function(){})('screen-menu');};
  }
  function drawGrid(){
    const g=root.querySelector('#ak-grid');const A=analyse();g.innerHTML='';
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      const cell=document.createElement('div');cell.dataset.x=x;cell.dataset.y=y;
      if(puz.wall[y][x]){cell.className='ak-cell ak-wall';const k=y*N+x;if(puz.nums.has(k)){const st=A.numState.get(k);cell.innerHTML=`<span class="ak-num ak-${st}">${puz.nums.get(k)}</span>`;}}
      else{cell.className='ak-cell'+(A.lit[y][x]?' ak-lit':'');if(lamp[y][x])cell.innerHTML=`<span class="ak-lamp${A.conflict[y][x]?' ak-conf':''}">🏮</span>`;
        if(!locked)cell.onclick=()=>toggle(x,y);}
      g.appendChild(cell);
    }
    const st=root.querySelector('#ak-status');
    if(st){const litCount=A.lit.flat().filter(Boolean).length,total=puz.whites.length;
      st.textContent=`💡 ${A.lit.flat().reduce((a,v)=>a+(v?1:0),0)}/${N*N-(N*N-total)} verlicht · ${A.anyConflict?'⚠️ botsende lampen':(A.numsOK?'cijfers ✓':'cijfers…')}`;}
  }
  function toggle(x,y){if(locked||puz.wall[y][x])return;lamp[y][x]=!lamp[y][x];drawGrid();checkWin();}
  function checkWin(){const A=analyse();if(A.allLit&&!A.anyConflict&&A.numsOK)win();}

  function win(){clearInterval(clockId);locked=true;const date=todayStr();const time=elapsed;LS.set('kp-akari-'+date,{time,coins:REWARD});
    try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(REWARD);}catch(e){}
    celebrate();setTimeout(()=>showDone(time,true),700);}
  function showDone(time,fresh){const st=root.querySelector('#ak-status');
    if(st)st.innerHTML=`<div class="ak-done">🎉 ${fresh?`Alles verlicht! +🪙 ${REWARD}`:'Vandaag al opgelost'} · ⏱️ ${fmt(time)}<div class="ak-count">Nieuwe puzzel over <b id="ak-cd">–</b></div></div>`;
    const el=root.querySelector('#ak-cd');if(!el)return;const upd=()=>{const now=new Date(),m=new Date(now);m.setHours(24,0,0,0);let s=Math.floor((m-now)/1000);const h=s/3600|0;s%=3600;el.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};upd();clearInterval(cdId);cdId=setInterval(upd,1000);}
  function celebrate(){const c=document.createElement('div');c.className='ak-coinpop';c.textContent=`+🪙${REWARD}`;root.appendChild(c);setTimeout(()=>c.remove(),1500);
    const em=['🏮','✨','🎉','🌸'];for(let i=0;i<14;i++){const s=document.createElement('div');s.className='ak-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){if(document.getElementById('ak-style'))return;const s=document.createElement('style');s.id='ak-style';s.textContent=`
    .ak-wrap{position:relative}
    .ak-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
    .ak-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
    .ak-date{font-size:13px;color:var(--muted)}
    .ak-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
    .ak-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
    .ak-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 10px}
    .ak-boardwrap{display:flex;justify-content:center}
    .ak-grid{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:0;width:100%;max-width:360px;aspect-ratio:1;background:var(--border);border:3px solid var(--sumi);border-radius:8px;overflow:hidden;touch-action:manipulation}
    .ak-cell{position:relative;aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:var(--input-bg);border:1px solid color-mix(in srgb,var(--sumi) 14%,transparent);cursor:pointer;font-size:clamp(16px,6vw,26px)}
    .ak-lit{background:color-mix(in srgb,var(--kincha) 22%,var(--input-bg))}
    .ak-wall{background:var(--sumi);cursor:default}
    .ak-num{color:#fff8ee;font-weight:800;font-size:clamp(13px,4.4vw,18px)}
    .ak-num.ak-ok{color:#9fe0b0}.ak-num.ak-bad{color:#ff9b93}
    .ak-lamp{filter:drop-shadow(0 0 6px color-mix(in srgb,var(--kincha) 80%,transparent))}
    .ak-conf{filter:drop-shadow(0 0 6px var(--danger));animation:ak-pulse .6s infinite alternate}
    @keyframes ak-pulse{to{opacity:.5}}
    .ak-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 4px;min-height:18px;font-weight:700}
    .ak-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px}
    .ak-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:6px}
    .ak-coinpop{position:absolute;top:40%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:ak-coin 1.5s ease-out forwards;z-index:60}
    @keyframes ak-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
    .ak-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:ak-fall 1.5s ease-in forwards;z-index:50}
    @keyframes ak-fall{to{transform:translateY(440px) rotate(220deg);opacity:0}}
  `;document.head.appendChild(s);}

  window.KanaAkari={start};
  window.startAkariInit=function(){(window.switchScreen||function(){})('screen-akari');const el=document.getElementById('akari-root');if(el)start(el);};
})();
