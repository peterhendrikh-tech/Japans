/* ============================================================
   Kana Master · Flow (Numberlink) — dagelijkse 7×7 puzzel
   Verbind elk gekleurd puntpaar met een pad; vul het hele raster,
   paden mogen niet kruisen. Munten bij voltooiing (1×/dag).
   Blootgesteld: window.startFlowInit(), window.KanaFlow
   ============================================================ */
(function () {
  const N = 7, K = 5, REWARD = 15;
  const COLORS = ['var(--shu)','var(--ai)','var(--matsuba)','var(--kincha)','var(--budou)'];

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
  const kk=(x,y)=>y*N+x;

  function snake(){const p=[];for(let y=0;y<N;y++){if(y%2===0)for(let x=0;x<N;x++)p.push([x,y]);else for(let x=N-1;x>=0;x--)p.push([x,y]);}return p;}
  function nb(x,y){const r=[];if(x>0)r.push([x-1,y]);if(x<N-1)r.push([x+1,y]);if(y>0)r.push([x,y-1]);if(y<N-1)r.push([x,y+1]);return r;}
  function backbite(rng,it){let p=snake();const m=p.length;let pos=new Map();p.forEach((c,i)=>pos.set(kk(c[0],c[1]),i));
    const step=h=>{const e=h?p[0]:p[m-1];const nn=nb(e[0],e[1]);const u=nn[Math.floor(rng()*nn.length)];const j=pos.get(kk(u[0],u[1]));if(h){if(j<=1)return;p=p.slice(0,j).reverse().concat(p.slice(j));}else{if(j>=m-2)return;p=p.slice(0,j+1).concat(p.slice(j+1).reverse());}pos=new Map();p.forEach((c,i)=>pos.set(kk(c[0],c[1]),i));};
    for(let i=0;i<it;i++)step(rng()<0.5);return p;}
  function buildDaily(dateStr){
    const rng=mulberry32(hashStr(dateStr+'#flow'));const path=backbite(rng,N*N*6);const m=path.length;
    let cuts=null;for(let t=0;t<200&&!cuts;t++){const cs=[0];const per=m/K;for(let i=1;i<K;i++)cs.push(Math.round(i*per+(rng()*2-1)*per*0.3));cs.push(m);cs.sort((a,b)=>a-b);let ok=true;for(let i=1;i<cs.length;i++)if(cs[i]-cs[i-1]<3)ok=false;if(ok)cuts=cs;}
    if(!cuts){cuts=[];for(let i=0;i<=K;i++)cuts.push(Math.round(i*m/K));}
    const endpoints=new Map(),pairs=[];
    for(let i=1;i<cuts.length;i++){const seg=path.slice(cuts[i-1],cuts[i]);const col=i-1;const a=seg[0],b=seg[seg.length-1];endpoints.set(kk(a[0],a[1]),col);endpoints.set(kk(b[0],b[1]),col);pairs.push([a,b]);}
    return {endpoints,pairs,dateStr};
  }

  let root,puz,colorPath,active,startT,clockId,cdId,elapsed,locked;
  function start(container){root=container;const date=todayStr();puz=buildDaily(date);colorPath=Array.from({length:K},()=>[]);
    const done=LS.get('kp-flow-'+date,null);render();
    if(done){locked=true;puz.pairs.forEach((pr,c)=>{colorPath[c]=[pr[0],pr[1]];});rebuildFromDone();showDone(done.time||0,false);}
    else{locked=false;startT=Date.now();startClock();refresh();}}
  function startClock(){clearInterval(clockId);clockId=setInterval(()=>{elapsed=Math.floor((Date.now()-startT)/1000);const t=root.querySelector('#fl-timer');if(t)t.textContent=fmt(elapsed);},1000);}

  function cellColorGrid(){
    const g=Array.from({length:N},()=>Array(N).fill(-1));
    puz.endpoints.forEach((col,k)=>{const x=k%N,y=(k-x)/N;g[y][x]=col;});
    for(let c=0;c<K;c++)for(const [x,y] of colorPath[c])g[y][x]=c;
    return g;
  }
  function render(){
    root.innerHTML=`
      <div class="fl-wrap">
        <div class="fl-head"><div><div class="fl-title">🔵 Flow</div><div class="fl-date">${nlDate(puz.dateStr)}</div></div>
          <div class="fl-meta"><span class="fl-chip">🪙 ${REWARD}</span><span class="fl-chip">⏱️ <span id="fl-timer">0:00</span></span></div></div>
        <p class="fl-uitleg">Verbind elk gekleurd puntpaar met een pad door aangrenzende vakjes te slepen. Vul het héle raster; paden mogen elkaar niet kruisen. Tik een punt aan om dat pad opnieuw te tekenen.</p>
        <div class="fl-boardwrap"><div id="fl-grid" class="fl-grid" style="--n:${N}"></div></div>
        <div class="fl-status" id="fl-status"></div>
        <div class="fl-btns"><button class="btn fl-btn-2" id="fl-reset">✕ Opnieuw</button></div>
        <button class="btn" id="fl-back" style="background:var(--muted);margin-top:10px;">← Menu</button>
      </div>`;
    injectStyle();buildGrid();
    root.querySelector('#fl-reset').onclick=()=>{if(locked)return;colorPath=Array.from({length:K},()=>[]);refresh();};
    root.querySelector('#fl-back').onclick=()=>{clearInterval(clockId);clearInterval(cdId);(window.switchScreen||function(){})('screen-menu');};
  }
  function buildGrid(){const g=root.querySelector('#fl-grid');g.innerHTML='';
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=document.createElement('div');c.className='fl-cell';c.dataset.x=x;c.dataset.y=y;g.appendChild(c);}
    bindPointer(g);refresh();}
  function refresh(){
    const grid=cellColorGrid();
    root.querySelectorAll('.fl-cell').forEach(cell=>{const x=+cell.dataset.x,y=+cell.dataset.y;const col=grid[y][x];const ep=puz.endpoints.get(kk(x,y));
      cell.className='fl-cell'+(col>=0?' fl-on':'');
      cell.style.background=col>=0?`color-mix(in srgb, ${COLORS[col]} 42%, var(--input-bg))`:'';
      cell.innerHTML=ep!==undefined?`<span class="fl-dot" style="background:${COLORS[ep]}"></span>`:'';
    });
    let filled=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(grid[y][x]>=0)filled++;
    let done=0;for(let c=0;c<K;c++)if(complete(c))done++;
    const st=root.querySelector('#fl-status');if(st)st.textContent=`${filled}/${N*N} vakjes · ${done}/${K} verbonden`;
    if(filled===N*N&&done===K)win();
  }
  function complete(c){const p=colorPath[c];if(p.length<2)return false;const [a,b]=puz.pairs[c];const f=p[0],l=p[p.length-1];
    const match=(u,v)=>u[0]===v[0]&&u[1]===v[1];return (match(f,a)&&match(l,b))||(match(f,b)&&match(l,a));}

  const adj=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])===1;
  function cellFromPoint(cx,cy){const el=document.elementFromPoint(cx,cy);const c=el&&el.closest?el.closest('.fl-cell'):null;return c?[+c.dataset.x,+c.dataset.y]:null;}
  function bindPointer(g){
    g.onpointerdown=e=>{if(locked)return;const c=cellFromPoint(e.clientX,e.clientY);if(!c)return;e.preventDefault();g.setPointerCapture&&g.setPointerCapture(e.pointerId);
      const ep=puz.endpoints.get(kk(c[0],c[1]));const grid=cellColorGrid();const occ=grid[c[1]][c[0]];
      if(ep!==undefined){active={color:ep,start:c};colorPath[ep]=[c];refresh();}
      else if(occ>=0){const p=colorPath[occ];const ix=p.findIndex(q=>q[0]===c[0]&&q[1]===c[1]);if(ix>=0){colorPath[occ]=p.slice(0,ix+1);active={color:occ,start:p[0]};refresh();}}
    };
    g.onpointermove=e=>{if(!active||locked)return;const c=cellFromPoint(e.clientX,e.clientY);if(!c)return;const p=colorPath[active.color];if(!p.length)return;
      const last=p[p.length-1];if(c[0]===last[0]&&c[1]===last[1])return;
      if(p.length>=2){const prev=p[p.length-2];if(c[0]===prev[0]&&c[1]===prev[1]){p.pop();refresh();return;}}
      if(!adj(last,c))return;
      if(p.some(q=>q[0]===c[0]&&q[1]===c[1]))return; // geen lus in eigen pad
      const grid=cellColorGrid();const occ=grid[c[1]][c[0]];const ep=puz.endpoints.get(kk(c[0],c[1]));
      // toegestaan: leeg vak, of het bijpassende andere eindpunt
      if(occ<0 || (ep===active.color)){ p.push(c);refresh(); }
    };
    const end=()=>{if(!active)return;active=null;refresh();};
    g.onpointerup=end;g.onpointercancel=end;
  }
  function rebuildFromDone(){/* toon alle paren als directe lijn niet nodig; markeer opgelost */}

  function win(){if(locked)return;clearInterval(clockId);locked=true;const date=todayStr();const time=elapsed;LS.set('kp-flow-'+date,{time,coins:REWARD});
    try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(REWARD);}catch(e){}
    celebrate();setTimeout(()=>showDone(time,true),700);}
  function showDone(time,fresh){const st=root.querySelector('#fl-status');
    if(st)st.innerHTML=`<div class="fl-done">🎉 ${fresh?`Alles verbonden! +🪙 ${REWARD}`:'Vandaag al opgelost'} · ⏱️ ${fmt(time)}<div class="fl-count">Nieuwe puzzel over <b id="fl-cd">–</b></div></div>`;
    const el=root.querySelector('#fl-cd');if(!el)return;const upd=()=>{const now=new Date(),m=new Date(now);m.setHours(24,0,0,0);let s=Math.floor((m-now)/1000);const h=s/3600|0;s%=3600;el.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};upd();clearInterval(cdId);cdId=setInterval(upd,1000);}
  function celebrate(){const c=document.createElement('div');c.className='fl-coinpop';c.textContent=`+🪙${REWARD}`;root.appendChild(c);setTimeout(()=>c.remove(),1500);
    const em=['🔵','🟢','🔴','🟡','🟣'];for(let i=0;i<14;i++){const s=document.createElement('div');s.className='fl-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){if(document.getElementById('fl-style'))return;const s=document.createElement('style');s.id='fl-style';s.textContent=`
    .fl-wrap{position:relative}
    .fl-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
    .fl-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
    .fl-date{font-size:13px;color:var(--muted)}
    .fl-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
    .fl-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
    .fl-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 10px}
    .fl-boardwrap{display:flex;justify-content:center}
    .fl-grid{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:0;width:100%;max-width:360px;aspect-ratio:1;background:var(--border);border:3px solid var(--sumi);border-radius:8px;overflow:hidden;touch-action:none;user-select:none}
    .fl-cell{position:relative;aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:var(--input-bg);border:1px solid color-mix(in srgb,var(--sumi) 12%,transparent);cursor:pointer}
    .fl-dot{width:66%;height:66%;border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.5) inset,0 1px 3px rgba(0,0,0,.3)}
    .fl-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 6px;min-height:18px;font-weight:700}
    .fl-btns{display:grid;grid-template-columns:1fr;gap:10px}
    .fl-btn-2{background:var(--input-bg)!important;color:var(--text)!important;border:1px solid var(--border)!important;box-shadow:none!important}
    .fl-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px}
    .fl-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:6px}
    .fl-coinpop{position:absolute;top:40%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:fl-coin 1.5s ease-out forwards;z-index:60}
    @keyframes fl-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
    .fl-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:fl-fall 1.5s ease-in forwards;z-index:50}
    @keyframes fl-fall{to{transform:translateY(440px) rotate(220deg);opacity:0}}
  `;document.head.appendChild(s);}

  window.KanaFlow={start};
  window.startFlowInit=function(){(window.switchScreen||function(){})('screen-flow');const el=document.getElementById('flow-root');if(el)start(el);};
})();
