/* ============================================================
   Kana Master · Patches (パッチ) — polyomino-legpuzzel
   Vul het raster met de gegeven lappen. Vormen zijn vrij (L, T,
   Z, trappen…), er staan blokkades ▨ in de weg, en stukken zijn
   draaibaar. Per constructie altijd oplosbaar.
   Drie dagformaten. Blootgesteld: window.startPatchesInit()
   ============================================================ */
(function () {
  const MATEN = [
    {N:7,  blok:4, min:3, max:5, coins:8,  label:'7×7'},
    {N:9,  blok:6, min:3, max:6, coins:14, label:'9×9'},
    {N:11, blok:9, min:4, max:7, coins:22, label:'11×11'}
  ];
  const COUNT = MATEN.length;
  const CIRC = ['①','②','③'];
  const D4 = [[1,0],[-1,0],[0,1],[0,-1]];
  const KLEUREN = ['--shu','--ai','--matsuba','--kincha','--budou','--special'];

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

  // ---------- vormhulp ----------
  const normaliseer=c=>{const mx=Math.min(...c.map(p=>p[0])),my=Math.min(...c.map(p=>p[1]));
    return c.map(p=>[p[0]-mx,p[1]-my]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);};
  const roteer=c=>normaliseer(c.map(([x,y])=>[-y,x]));
  const sleutelVan=c=>normaliseer(c).map(p=>p.join(',')).join(';');

  // ---------- generator ----------
  function genPuzzel(N,rng,nBlok,minSz,maxSz){
    const blok=new Set();let p=0;
    while(blok.size<nBlok&&p<nBlok*30){p++;blok.add(Math.floor(rng()*N)*N+Math.floor(rng()*N));}
    const geb=Array.from({length:N},()=>Array(N).fill(-1));
    for(const k of blok)geb[(k/N|0)][k%N]=-2;
    const regios=[];let id=0;
    while(true){
      const open=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(geb[y][x]===-1)open.push([x,y]);
      if(!open.length)break;
      const start=open[Math.floor(rng()*open.length)];
      const doel=minSz+Math.floor(rng()*(maxSz-minSz+1));
      const cel=[start];geb[start[1]][start[0]]=id;
      while(cel.length<doel){
        const rand=[];
        for(const[cx,cy]of cel)for(const[dx,dy]of D4){const nx=cx+dx,ny=cy+dy;
          if(nx>=0&&nx<N&&ny>=0&&ny<N&&geb[ny][nx]===-1&&!rand.some(q=>q[0]===nx&&q[1]===ny))rand.push([nx,ny]);}
        if(!rand.length)break;
        const q=rand[Math.floor(rng()*rand.length)];geb[q[1]][q[0]]=id;cel.push(q);
      }
      regios.push(cel);id++;
    }
    let veranderd=true;
    while(veranderd){
      veranderd=false;
      for(let i=0;i<regios.length;i++){
        if(!regios[i].length||regios[i].length>=minSz)continue;
        let doel=-1;
        for(const[x,y]of regios[i]){for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;
          if(nx>=0&&nx<N&&ny>=0&&ny<N&&geb[ny][nx]>=0&&geb[ny][nx]!==i){doel=geb[ny][nx];break;}}if(doel>=0)break;}
        if(doel>=0){for(const[x,y]of regios[i]){geb[y][x]=doel;regios[doel].push([x,y]);}regios[i]=[];veranderd=true;}
      }
    }
    const stukken=[];
    regios.forEach(r=>{if(r.length)stukken.push(normaliseer(r));});
    return {N,blok:[...blok],stukken};
  }
  function buildDaily(dateStr,idx){
    const m=MATEN[idx];
    for(let a=0;a<20;a++){
      const rng=mulberry32(hashStr(dateStr+'#patches2#'+m.N+'#'+a));
      const p=genPuzzel(m.N,rng,m.blok,m.min,m.max);
      const dekking=p.stukken.reduce((s,st)=>s+st.length,0)+p.blok.length;
      if(dekking===m.N*m.N&&p.stukken.length>=4){
        // stukken in willekeurige startrotatie en volgorde
        const stukken=p.stukken.map((cellen,i)=>{
          let c=cellen;const r=Math.floor(rng()*4);
          for(let k=0;k<r;k++)c=roteer(c);
          return {id:i,cellen:c,kleur:KLEUREN[i%KLEUREN.length],gelegd:null};
        });
        for(let i=stukken.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[stukken[i],stukken[j]]=[stukken[j],stukken[i]];}
        return {N:m.N,blok:new Set(p.blok),stukken};
      }
    }
    return null;
  }

  // ---------- status ----------
  let root,date,gi,puz,N,bord,gekozen,startT,clockId,cdId,elapsed,klaar,hoverCel;

  function start(container){root=container;date=todayStr();gi=eersteOpen();renderShell();laad(gi);}
  const sleutel=i=>`kp-patches2-${date}-${MATEN[i].N}`;
  const dat=i=>LS.get(sleutel(i),null);
  const isKlaar=i=>!!dat(i);
  const aantalKlaar=()=>{let n=0;for(let i=0;i<COUNT;i++)if(isKlaar(i))n++;return n;};
  function eersteOpen(){for(let i=0;i<COUNT;i++)if(!isKlaar(i))return i;return 0;}
  function volgendeOpen(i){for(let j=1;j<=COUNT;j++){const k=(i+j)%COUNT;if(!isKlaar(k))return k;}return null;}

  function renderShell(){
    root.innerHTML=`
      <div class="pt-wrap">
        <div class="pt-head">
          <div><div class="pt-title">◧ Patches</div><div class="pt-date">${nlDate(date)}</div></div>
          <div class="pt-meta"><span class="pt-chip">🔥 <span id="pt-streak">${LS.get('kp-patches2-streak',0)}</span></span><span class="pt-chip">📅 <span id="pt-prog">${aantalKlaar()}</span>/${COUNT}</span></div>
        </div>
        <div class="pt-picker" id="pt-picker"></div>
        <div id="pt-body"></div>
        <button class="btn" id="pt-back" style="background:var(--muted);margin-top:12px;">← Menu</button>
      </div>`;
    injectStyle();
    root.querySelector('#pt-back').onclick=()=>{stop();(window.switchScreen||function(){})('screen-menu');};
    tekenPicker();
  }
  function tekenPicker(){
    const p=root.querySelector('#pt-picker');p.innerHTML='';
    for(let i=0;i<COUNT;i++){
      const b=document.createElement('button');
      b.className='pt-tab'+(i===gi?' pt-tab-on':'')+(isKlaar(i)?' pt-tab-done':'');
      b.innerHTML=`<span class="pt-tab-n">${CIRC[i]}</span><span class="pt-tab-sz">${MATEN[i].label}</span><span class="pt-tab-coin">${isKlaar(i)?'✓':'🪙'+MATEN[i].coins}</span>`;
      b.onclick=()=>{if(i!==gi){gi=i;laad(i);tekenPicker();}};
      p.appendChild(b);
    }
  }

  function laad(i){
    stop();
    puz=buildDaily(date,i);
    if(!puz){root.querySelector('#pt-body').innerHTML='<p class="pt-uitleg">Kon de puzzel niet opbouwen.</p>';return;}
    N=puz.N;
    bord=Array.from({length:N},()=>Array(N).fill(-1));
    for(const k of puz.blok)bord[(k/N|0)][k%N]=-2;
    puz.stukken.forEach(s=>s.gelegd=null);
    gekozen=puz.stukken.length?puz.stukken[0].id:null;hoverCel=null;elapsed=0;
    klaar=isKlaar(i);
    renderSpel();
    if(klaar){legAlles();toonKlaar(dat(i).time||0,false);}
    else{startT=Date.now();startClock();}
  }
  function legAlles(){ /* toont opgeloste staat: alle stukken in hun bord-positie is niet bewaard; toon vinkje */ }
  function startClock(){clearInterval(clockId);clockId=setInterval(()=>{elapsed=Math.floor((Date.now()-startT)/1000);const t=root.querySelector('#pt-timer');if(t)t.textContent=fmt(elapsed);},1000);}
  function stop(){clearInterval(clockId);clearInterval(cdId);}

  function renderSpel(){
    root.querySelector('#pt-body').innerHTML=`
      <p class="pt-uitleg">Leg alle lappen zo neer dat het hele raster gevuld is. De donkere vakjes ▨ zijn blokkades waar niets past. Kies een lap, draai hem met ↻ en tik op het raster om hem te leggen. Tik een gelegde lap aan om hem terug te nemen.</p>
      <div class="pt-timerbar">⏱️ <span id="pt-timer">${fmt(elapsed)}</span></div>
      <div class="pt-boardwrap"><div class="pt-grid" id="pt-grid" style="--n:${N}"></div></div>
      <div class="pt-status" id="pt-status"></div>
      <div class="pt-tools">
        <button class="pt-tool" id="pt-rot">↻ Draaien</button>
        <button class="pt-tool" id="pt-reset">✕ Opnieuw</button>
      </div>
      <div class="pt-tray" id="pt-tray"></div>`;
    bouwBord();tekenTray();updateStatus();
    root.querySelector('#pt-rot').onclick=()=>{
      if(klaar||gekozen===null)return;
      const s=puz.stukken.find(q=>q.id===gekozen);
      if(s&&!s.gelegd){s.cellen=roteer(s.cellen);tekenTray();}
    };
    root.querySelector('#pt-reset').onclick=()=>{
      if(klaar)return;
      puz.stukken.forEach(s=>s.gelegd=null);
      bord=Array.from({length:N},()=>Array(N).fill(-1));
      for(const k of puz.blok)bord[(k/N|0)][k%N]=-2;
      tekenBord();tekenTray();updateStatus();
    };
  }
  function bouwBord(){
    const g=root.querySelector('#pt-grid');let html='';
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)html+=`<div class="pt-cel" data-x="${x}" data-y="${y}"></div>`;
    g.innerHTML=html;
    g.querySelectorAll('.pt-cel').forEach(el=>{
      const x=+el.dataset.x,y=+el.dataset.y;
      el.onclick=()=>tikBord(x,y);
      el.onpointerenter=()=>{if(!klaar){hoverCel=[x,y];tekenBord();}};
    });
    g.onpointerleave=()=>{hoverCel=null;tekenBord();};
    tekenBord();
  }
  function past(cellen,ax,ay){
    for(const [cx,cy] of cellen){
      const x=ax+cx,y=ay+cy;
      if(x<0||x>=N||y<0||y>=N)return false;
      if(bord[y][x]!==-1)return false;
    }
    return true;
  }
  function tikBord(x,y){
    if(klaar)return;
    const bezet=bord[y][x];
    if(bezet>=0){ // stuk terugnemen
      const s=puz.stukken.find(q=>q.id===bezet);
      if(s&&s.gelegd){
        for(const [cx,cy] of s.cellen)bord[s.gelegd[1]+cy][s.gelegd[0]+cx]=-1;
        s.gelegd=null;gekozen=s.id;tekenBord();tekenTray();updateStatus();
      }
      return;
    }
    if(bezet===-2||gekozen===null)return;
    const s=puz.stukken.find(q=>q.id===gekozen);
    if(!s||s.gelegd)return;
    // anker zo dat het eerste vakje van de vorm op de tik komt
    const [ox,oy]=s.cellen[0];
    const ax=x-ox, ay=y-oy;
    if(!past(s.cellen,ax,ay)){schud();return;}
    for(const [cx,cy] of s.cellen)bord[ay+cy][ax+cx]=s.id;
    s.gelegd=[ax,ay];
    const volgende=puz.stukken.find(q=>!q.gelegd);
    gekozen=volgende?volgende.id:null;
    tekenBord();tekenTray();updateStatus();checkWin();
  }
  function tekenBord(){
    const s=gekozen!==null?puz.stukken.find(q=>q.id===gekozen):null;
    let voorbeeld=new Set(),geldig=false;
    if(s&&!s.gelegd&&hoverCel&&!klaar){
      const [ox,oy]=s.cellen[0];
      const ax=hoverCel[0]-ox, ay=hoverCel[1]-oy;
      geldig=past(s.cellen,ax,ay);
      for(const [cx,cy] of s.cellen){const x=ax+cx,y=ay+cy;if(x>=0&&x<N&&y>=0&&y<N)voorbeeld.add(y*N+x);}
    }
    root.querySelectorAll('.pt-cel').forEach(el=>{
      const x=+el.dataset.x,y=+el.dataset.y,v=bord[y][x];
      el.className='pt-cel';el.style.background='';
      if(v===-2)el.classList.add('pt-blok');
      else if(v>=0){
        const st=puz.stukken.find(q=>q.id===v);
        el.classList.add('pt-vol');
        el.style.background=`color-mix(in srgb, var(${st.kleur}) 62%, var(--input-bg))`;
        // randen tussen verschillende stukken
        const buur=(dx,dy)=>{const nx=x+dx,ny=y+dy;return nx<0||nx>=N||ny<0||ny>=N?null:bord[ny][nx];};
        if(buur(0,-1)!==v)el.classList.add('pt-rt');
        if(buur(0,1)!==v)el.classList.add('pt-rb');
        if(buur(-1,0)!==v)el.classList.add('pt-rl');
        if(buur(1,0)!==v)el.classList.add('pt-rr');
      }
      if(voorbeeld.has(y*N+x))el.classList.add(geldig?'pt-prev-ok':'pt-prev-bad');
    });
  }
  function tekenTray(){
    const t=root.querySelector('#pt-tray');if(!t)return;
    let html='';
    puz.stukken.forEach(s=>{
      if(s.gelegd)return;
      const w=Math.max(...s.cellen.map(c=>c[0]))+1, h=Math.max(...s.cellen.map(c=>c[1]))+1;
      let mini='';
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const aan=s.cellen.some(c=>c[0]===x&&c[1]===y);
        mini+=`<div class="pt-mc${aan?' pt-mc-aan':''}" style="${aan?`background:color-mix(in srgb, var(${s.kleur}) 70%, var(--input-bg))`:''}"></div>`;
      }
      html+=`<button class="pt-stuk${s.id===gekozen?' pt-stuk-sel':''}" data-id="${s.id}">
        <div class="pt-mini" style="grid-template-columns:repeat(${w},1fr)">${mini}</div>
        <span class="pt-stuk-n">${s.cellen.length}</span></button>`;
    });
    const over=puz.stukken.filter(s=>!s.gelegd).length;
    t.innerHTML=html||`<div class="pt-leeg">Alle lappen gelegd 🎉</div>`;
    t.querySelectorAll('.pt-stuk').forEach(b=>b.onclick=()=>{gekozen=+b.dataset.id;tekenTray();tekenBord();});
  }
  function updateStatus(){
    const el=root.querySelector('#pt-status');if(!el||klaar)return;
    let vol=0,leeg=0;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(bord[y][x]>=0)vol++;else if(bord[y][x]===-1)leeg++;}
    const over=puz.stukken.filter(s=>!s.gelegd).length;
    el.textContent=`${vol} vakjes gevuld · nog ${leeg} leeg · ${over} lappen over`;
  }
  function schud(){const g=root.querySelector('#pt-grid');if(!g)return;g.classList.add('pt-schud');setTimeout(()=>g.classList.remove('pt-schud'),260);}
  function checkWin(){
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(bord[y][x]===-1)return;
    win();
  }

  function win(){
    stop();klaar=true;const reward=MATEN[gi].coins,time=elapsed;
    LS.set(sleutel(gi),{time,coins:reward});
    try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(reward);}catch(e){console.warn('Munt patches mislukt:',e);}
    if(aantalKlaar()===COUNT){
      const laatste=LS.get('kp-patches2-last',null);
      if(laatste!==date){const y=new Date();y.setDate(y.getDate()-1);const yStr=`${y.getFullYear()}-${pad(y.getMonth()+1)}-${pad(y.getDate())}`;
        let s=LS.get('kp-patches2-streak',0);s=(laatste===yStr)?s+1:1;LS.set('kp-patches2-streak',s);LS.set('kp-patches2-last',date);}
    }
    const sc=root.querySelector('#pt-streak');if(sc)sc.textContent=LS.get('kp-patches2-streak',0);
    const pc=root.querySelector('#pt-prog');if(pc)pc.textContent=aantalKlaar();
    tekenPicker();tekenTray();feest(reward);
    setTimeout(()=>toonKlaar(time,true),700);
  }
  function toonKlaar(time,vers){
    const alles=aantalKlaar()===COUNT, volgende=volgendeOpen(gi);
    const el=root.querySelector('#pt-status');if(!el)return;
    el.innerHTML=`<div class="pt-done">🎉 ${vers?`${MATEN[gi].label} gevuld! +🪙 ${MATEN[gi].coins}`:'Vandaag al opgelost'} · ⏱️ ${fmt(time)}
      ${alles?`<div class="pt-count">Alle drie klaar! 🔥 Streak ${LS.get('kp-patches2-streak',0)} · nieuw over <b id="pt-cd">–</b></div>`
        :(volgende!==null?`<button class="btn pt-next" id="pt-next">Volgende: ${MATEN[volgende].label} →</button>`:'')}</div>`;
    const nb=root.querySelector('#pt-next');if(nb)nb.onclick=()=>{gi=volgende;laad(volgende);tekenPicker();};
    if(alles){const c=root.querySelector('#pt-cd');if(c){const upd=()=>{const now=new Date(),m=new Date(now);m.setHours(24,0,0,0);let s=Math.floor((m-now)/1000);const h=s/3600|0;s%=3600;c.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};upd();clearInterval(cdId);cdId=setInterval(upd,1000);}}
  }
  function feest(reward){const c=document.createElement('div');c.className='pt-coinpop';c.textContent=`+🪙${reward}`;root.appendChild(c);setTimeout(()=>c.remove(),1400);
    const em=['🧵','✨','🎉','◧'];for(let i=0;i<12;i++){const s=document.createElement('div');s.className='pt-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){
    if(document.getElementById('pt2-style'))return;
    const s=document.createElement('style');s.id='pt2-style';s.textContent=`
      .pt-wrap{position:relative}
      .pt-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
      .pt-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
      .pt-date{font-size:13px;color:var(--muted)}
      .pt-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
      .pt-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
      .pt-picker{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
      .pt-tab{display:flex;flex-direction:column;align-items:center;gap:1px;padding:7px 4px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;cursor:pointer;font-family:var(--font-body);color:var(--text)}
      .pt-tab-on{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary) inset}
      .pt-tab-done{background:color-mix(in srgb,var(--success) 15%,var(--input-bg))}
      .pt-tab-n{font-size:17px;line-height:1}.pt-tab-sz{font-size:11px;color:var(--muted);font-weight:700}
      .pt-tab-coin{font-size:11px;font-weight:700;color:var(--accent)}.pt-tab-done .pt-tab-coin{color:var(--success)}
      .pt-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 8px}
      .pt-timerbar{text-align:center;font-size:14px;font-weight:700;color:var(--muted);margin-bottom:8px}
      .pt-boardwrap{display:flex;justify-content:center}
      .pt-grid{display:grid;grid-template-columns:repeat(var(--n),1fr);width:100%;max-width:min(94vw,400px);aspect-ratio:1;background:var(--input-bg);border:3px solid var(--sumi);border-radius:8px;overflow:hidden;touch-action:manipulation;user-select:none}
      .pt-cel{position:relative;aspect-ratio:1;border:1px solid color-mix(in srgb,var(--sumi) 12%,transparent);cursor:pointer}
      .pt-blok{background:var(--sumi);background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.10) 0 4px,transparent 4px 8px);cursor:default}
      .pt-vol{border-color:transparent}
      .pt-rt{border-top:2px solid color-mix(in srgb,var(--sumi) 65%,transparent)}
      .pt-rb{border-bottom:2px solid color-mix(in srgb,var(--sumi) 65%,transparent)}
      .pt-rl{border-left:2px solid color-mix(in srgb,var(--sumi) 65%,transparent)}
      .pt-rr{border-right:2px solid color-mix(in srgb,var(--sumi) 65%,transparent)}
      .pt-prev-ok{box-shadow:0 0 0 2px var(--matsuba) inset;background:color-mix(in srgb,var(--matsuba) 25%,var(--input-bg))!important}
      .pt-prev-bad{box-shadow:0 0 0 2px var(--danger) inset;background:color-mix(in srgb,var(--danger) 18%,var(--input-bg))!important}
      .pt-schud{animation:pt-shk .26s}@keyframes pt-shk{0%,100%{transform:translateX(0)}30%{transform:translateX(-5px)}70%{transform:translateX(5px)}}
      .pt-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 8px;min-height:18px;font-weight:700}
      .pt-tools{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
      .pt-tool{padding:11px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-weight:800;font-family:var(--font-body);font-size:14px;color:var(--text);cursor:pointer}
      .pt-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding-top:10px;border-top:1px dashed var(--border);min-height:40px}
      .pt-stuk{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;cursor:pointer}
      .pt-stuk-sel{border-color:var(--kincha);box-shadow:0 0 0 2px var(--kincha) inset}
      .pt-mini{display:grid;gap:1px}
      .pt-mc{width:11px;height:11px;border-radius:2px}
      .pt-mc-aan{box-shadow:0 0 0 1px color-mix(in srgb,var(--sumi) 40%,transparent) inset}
      .pt-stuk-n{font-size:10px;font-weight:800;color:var(--muted)}
      .pt-leeg{font-size:13px;color:var(--muted);font-weight:700;padding:8px}
      .pt-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px}
      .pt-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:6px}
      .pt-next{margin-top:8px}
      .pt-coinpop{position:absolute;top:38%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:pt-coin 1.4s ease-out forwards;z-index:60}
      @keyframes pt-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
      .pt-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:pt-fall 1.5s ease-in forwards;z-index:50}
      @keyframes pt-fall{to{transform:translateY(500px) rotate(220deg);opacity:0}}
    `;
    document.head.appendChild(s);
  }

  window.KanaPatches={start,buildDaily};
  window.startPatchesInit=function(){(window.switchScreen||function(){})('screen-patches');const el=document.getElementById('patches-root');if(el)start(el);};
})();
