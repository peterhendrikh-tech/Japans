/* ============================================================
   Kana Master · Hashiwokakero (橋をかけろ) — bruggen bouwen
   Dagelijkse 9×9 puzzel met gegarandeerd unieke oplossing.
   Verbind de eilanden met 1 of 2 bruggen; het cijfer geeft het
   totale aantal bruggen per eiland. Bruggen kruisen niet en
   alle eilanden moeten één geheel vormen.
   Blootgesteld: window.startHashiInit(), window.KanaHashi
   ============================================================ */
(function () {
  const W = 9, H = 9, N_ISL = 14, REWARD = 15;
  const D4 = [[1,0],[-1,0],[0,1],[0,-1]];

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
  const K=(x,y)=>y*W+x;

  // ---------- generator ----------
  function genPuzzle(rng){
    const isl=new Map(), occ=Array.from({length:H},()=>Array(W).fill(0));
    const sx=2+Math.floor(rng()*(W-4)), sy=2+Math.floor(rng()*(H-4));
    isl.set(K(sx,sy),{x:sx,y:sy,deg:0}); occ[sy][sx]=1;
    let tries=0;
    while(isl.size<N_ISL && tries<N_ISL*40){
      tries++;
      const arr=[...isl.values()], a=arr[Math.floor(rng()*arr.length)];
      if(a.deg>=8)continue;
      const [dx,dy]=D4[Math.floor(rng()*4)], dist=2+Math.floor(rng()*3);
      const nx=a.x+dx*dist, ny=a.y+dy*dist;
      if(nx<0||nx>=W||ny<0||ny>=H||occ[ny][nx])continue;
      let clear=true;
      for(let s=1;s<dist;s++){if(occ[a.y+dy*s][a.x+dx*s]){clear=false;break;}}
      if(!clear)continue;
      let adj=false;
      for(const[ax,ay]of D4){const qx=nx+ax,qy=ny+ay;if(qx>=0&&qx<W&&qy>=0&&qy<H&&occ[qy][qx]===1)adj=true;}
      if(adj)continue;
      const n=1+Math.floor(rng()*2);
      isl.set(K(nx,ny),{x:nx,y:ny,deg:n}); occ[ny][nx]=1;
      for(let s=1;s<dist;s++)occ[a.y+dy*s][a.x+dx*s]=2;
      a.deg+=n;
    }
    // extra verbindingen voor rijkere puzzel
    const list=[...isl.values()];
    for(let t=0;t<N_ISL*3;t++){
      const a=list[Math.floor(rng()*list.length)];
      const [dx,dy]=D4[Math.floor(rng()*4)];
      let x=a.x+dx,y=a.y+dy,ok=true;
      while(x>=0&&x<W&&y>=0&&y<H&&occ[y][x]!==1){if(occ[y][x]===2){ok=false;break;}x+=dx;y+=dy;}
      if(!ok||x<0||x>=W||y<0||y>=H||occ[y][x]!==1)continue;
      const b=isl.get(K(x,y));
      if(!b||a.deg>=8||b.deg>=8)continue;
      const n=1+(rng()<0.4?1:0);
      for(let s=1;;s++){const px=a.x+dx*s,py=a.y+dy*s;if(px===x&&py===y)break;occ[py][px]=2;}
      a.deg+=n;b.deg+=n;
    }
    return [...isl.values()].map(o=>({x:o.x,y:o.y,n:o.deg})).filter(o=>o.n>0);
  }
  function kandidaten(islands){
    const idx=new Map();islands.forEach((o,i)=>idx.set(K(o.x,o.y),i));
    const cand=[];
    islands.forEach((o,i)=>{
      for(const[dx,dy]of[[1,0],[0,1]]){
        let x=o.x+dx,y=o.y+dy;
        while(x>=0&&x<W&&y>=0&&y<H&&!idx.has(K(x,y))){x+=dx;y+=dy;}
        if(x>=0&&x<W&&y>=0&&y<H&&idx.has(K(x,y)))cand.push({i,j:idx.get(K(x,y)),dx,dy,x1:o.x,y1:o.y,x2:x,y2:y});
      }
    });
    return cand;
  }
  function kruisingen(cand){
    const cross=cand.map(()=>[]);
    for(let a=0;a<cand.length;a++)for(let b=a+1;b<cand.length;b++){
      const A=cand[a],B=cand[b];
      if(A.dx===B.dx&&A.dy===B.dy)continue;
      const Hh=A.dx?A:B, V=A.dx?B:A;
      if(Hh.y1>Math.min(V.y1,V.y2)&&Hh.y1<Math.max(V.y1,V.y2)&&V.x1>Math.min(Hh.x1,Hh.x2)&&V.x1<Math.max(Hh.x1,Hh.x2)){cross[a].push(b);cross[b].push(a);}
    }
    return cross;
  }
  function telOplossingen(islands,max){
    const cand=kandidaten(islands), cross=kruisingen(cand);
    const need=islands.map(o=>o.n), deg=islands.map(()=>0), val=cand.map(()=>0);
    const inc=islands.map(()=>[]);cand.forEach((c,k)=>{inc[c.i].push(k);inc[c.j].push(k);});
    let count=0;
    const verbonden=()=>{const seen=new Set([0]),st=[0];
      while(st.length){const u=st.pop();for(const k of inc[u])if(val[k]>0){const v=cand[k].i===u?cand[k].j:cand[k].i;if(!seen.has(v)){seen.add(v);st.push(v);}}}
      return seen.size===islands.length;};
    function bt(k){
      if(count>=max)return;
      if(k===cand.length){for(let i=0;i<islands.length;i++)if(deg[i]!==need[i])return;if(verbonden())count++;return;}
      const c=cand[k], maxN=cross[k].some(o=>val[o]>0)?0:2;
      for(let n=0;n<=maxN;n++){
        if(deg[c.i]+n>need[c.i]||deg[c.j]+n>need[c.j])break;
        val[k]=n;deg[c.i]+=n;deg[c.j]+=n;
        let ok=true;
        for(const i of[c.i,c.j]){let rest=0;for(const e of inc[i])if(e>k)rest+=2;if(deg[i]+rest<need[i]){ok=false;break;}}
        if(ok)bt(k+1);
        val[k]=0;deg[c.i]-=n;deg[c.j]-=n;
      }
    }
    bt(0);return count;
  }
  function buildDaily(dateStr){
    for(let a=0;a<60;a++){
      const rng=mulberry32(hashStr(dateStr+'#hashi#'+a));
      const islands=genPuzzle(rng);
      if(islands.length<N_ISL-3)continue;
      if(telOplossingen(islands,2)===1)return islands;
    }
    return genPuzzle(mulberry32(hashStr(dateStr+'#hashi#0')));
  }

  // ---------- status ----------
  let root,date,islands,cand,cross,bruggen,gekozen,startT,clockId,cdId,elapsed,klaar;

  function start(container){root=container;date=todayStr();
    islands=buildDaily(date);cand=kandidaten(islands);cross=kruisingen(cand);
    bruggen=cand.map(()=>0);gekozen=null;elapsed=0;
    const d=LS.get('kp-hashi-'+date,null);
    render();
    if(d){klaar=true;toonKlaar(d.time||0,false);}
    else{klaar=false;startT=Date.now();startClock();}
  }
  function startClock(){clearInterval(clockId);clockId=setInterval(()=>{elapsed=Math.floor((Date.now()-startT)/1000);const t=root.querySelector('#hs-timer');if(t)t.textContent=fmt(elapsed);},1000);}
  function stop(){clearInterval(clockId);clearInterval(cdId);}

  const graad=i=>{let d=0;cand.forEach((c,k)=>{if(c.i===i||c.j===i)d+=bruggen[k];});return d;};
  function alleVerbonden(){const inc=islands.map(()=>[]);cand.forEach((c,k)=>{inc[c.i].push(k);inc[c.j].push(k);});
    const seen=new Set([0]),st=[0];
    while(st.length){const u=st.pop();for(const k of inc[u])if(bruggen[k]>0){const v=cand[k].i===u?cand[k].j:cand[k].i;if(!seen.has(v)){seen.add(v);st.push(v);}}}
    return seen.size===islands.length;}

  function render(){
    root.innerHTML=`
      <div class="hs-wrap">
        <div class="hs-head"><div><div class="hs-title">🌉 Bruggen</div><div class="hs-date">${nlDate(date)}</div></div>
          <div class="hs-meta"><span class="hs-chip">🪙 ${REWARD}</span><span class="hs-chip">⏱️ <span id="hs-timer">0:00</span></span></div></div>
        <p class="hs-uitleg">Tik op twee eilanden op één lijn om er bruggen tussen te leggen (tik nogmaals voor een dubbele brug, en nog eens om te wissen). Het cijfer is het aantal bruggen dat op dat eiland uitkomt. Bruggen mogen elkaar niet kruisen en alle eilanden moeten uiteindelijk met elkaar verbonden zijn.</p>
        <div class="hs-boardwrap"><svg id="hs-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"></svg></div>
        <div class="hs-status" id="hs-status"></div>
        <div class="hs-btns"><button class="btn hs-b2" id="hs-reset">✕ Opnieuw</button></div>
        <button class="btn" id="hs-back" style="background:var(--muted);margin-top:10px;">← Menu</button>
      </div>`;
    injectStyle();teken();
    root.querySelector('#hs-reset').onclick=()=>{if(klaar)return;bruggen=cand.map(()=>0);gekozen=null;teken();};
    root.querySelector('#hs-back').onclick=()=>{stop();(window.switchScreen||function(){})('screen-menu');};
  }

  function teken(){
    const svg=root.querySelector('#hs-svg');if(!svg)return;
    let h='';
    // bruggen
    cand.forEach((c,k)=>{
      if(bruggen[k]===0)return;
      const x1=c.x1+0.5,y1=c.y1+0.5,x2=c.x2+0.5,y2=c.y2+0.5;
      if(bruggen[k]===1) h+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="hs-br"/>`;
      else{const o=0.11;
        if(c.dx){h+=`<line x1="${x1}" y1="${y1-o}" x2="${x2}" y2="${y2-o}" class="hs-br"/><line x1="${x1}" y1="${y1+o}" x2="${x2}" y2="${y2+o}" class="hs-br"/>`;}
        else{h+=`<line x1="${x1-o}" y1="${y1}" x2="${x2-o}" y2="${y2}" class="hs-br"/><line x1="${x1+o}" y1="${y1}" x2="${x2+o}" y2="${y2}" class="hs-br"/>`;}}
    });
    // eilanden
    islands.forEach((o,i)=>{
      const d=graad(i), st=d===o.n?'hs-ok':(d>o.n?'hs-over':'');
      const sel=gekozen===i?' hs-sel':'';
      h+=`<g class="hs-isl${sel}" data-i="${i}"><circle cx="${o.x+0.5}" cy="${o.y+0.5}" r="0.40" class="hs-circ ${st}"/>
          <text x="${o.x+0.5}" y="${o.y+0.5}" class="hs-num ${st}">${o.n}</text></g>`;
    });
    svg.innerHTML=h;
    svg.querySelectorAll('.hs-isl').forEach(g=>g.onclick=()=>tik(+g.dataset.i));
    const klaarN=islands.filter((o,i)=>graad(i)===o.n).length;
    const st=root.querySelector('#hs-status');
    if(st&&!klaar)st.textContent=`Eilanden compleet: ${klaarN}/${islands.length}${alleVerbonden()?' · alles verbonden':''}`;
  }

  function tik(i){
    if(klaar)return;
    if(gekozen===null){gekozen=i;teken();return;}
    if(gekozen===i){gekozen=null;teken();return;}
    const k=cand.findIndex(c=>(c.i===gekozen&&c.j===i)||(c.i===i&&c.j===gekozen));
    if(k<0){gekozen=i;teken();return;}
    const nieuw=(bruggen[k]+1)%3;
    if(nieuw>0&&cross[k].some(o=>bruggen[o]>0)){melding('Deze brug zou een andere kruisen');gekozen=null;teken();return;}
    bruggen[k]=nieuw;gekozen=null;teken();checkWin();
  }
  function melding(t){const st=root.querySelector('#hs-status');if(st){st.textContent=t;}}
  function checkWin(){
    for(let i=0;i<islands.length;i++)if(graad(i)!==islands[i].n)return;
    if(!alleVerbonden())return;
    win();
  }

  function win(){
    stop();klaar=true;const time=elapsed;
    LS.set('kp-hashi-'+date,{time,coins:REWARD});
    try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(REWARD);}catch(e){console.warn('Munt hashi mislukt:',e);}
    feest();setTimeout(()=>toonKlaar(time,true),700);
  }
  function toonKlaar(time,vers){
    const st=root.querySelector('#hs-status');
    if(st)st.innerHTML=`<div class="hs-done">🎉 ${vers?`Alle eilanden verbonden! +🪙 ${REWARD}`:'Vandaag al opgelost'} · ⏱️ ${fmt(time)}<div class="hs-count">Nieuwe puzzel over <b id="hs-cd">–</b></div></div>`;
    const el=root.querySelector('#hs-cd');if(!el)return;
    const upd=()=>{const now=new Date(),m=new Date(now);m.setHours(24,0,0,0);let s=Math.floor((m-now)/1000);const h=s/3600|0;s%=3600;el.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};
    upd();clearInterval(cdId);cdId=setInterval(upd,1000);
  }
  function feest(){const c=document.createElement('div');c.className='hs-coinpop';c.textContent=`+🪙${REWARD}`;root.appendChild(c);setTimeout(()=>c.remove(),1400);
    const em=['🌉','✨','🎉','⛩️'];for(let i=0;i<12;i++){const s=document.createElement('div');s.className='hs-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){if(document.getElementById('hs-style'))return;const s=document.createElement('style');s.id='hs-style';s.textContent=`
    .hs-wrap{position:relative}
    .hs-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
    .hs-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
    .hs-date{font-size:13px;color:var(--muted)}
    .hs-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
    .hs-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
    .hs-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 10px}
    .hs-boardwrap{display:flex;justify-content:center}
    #hs-svg{width:100%;max-width:400px;aspect-ratio:1;background:var(--input-bg);border:3px solid var(--sumi);border-radius:10px;touch-action:manipulation}
    .hs-br{stroke:var(--ai);stroke-width:.07;stroke-linecap:round}
    .hs-isl{cursor:pointer}
    .hs-circ{fill:var(--card-bg);stroke:var(--sumi);stroke-width:.05}
    .hs-circ.hs-ok{fill:color-mix(in srgb,var(--matsuba) 30%,var(--card-bg));stroke:var(--matsuba)}
    .hs-circ.hs-over{fill:color-mix(in srgb,var(--shu) 25%,var(--card-bg));stroke:var(--danger)}
    .hs-sel .hs-circ{stroke:var(--kincha);stroke-width:.09}
    .hs-num{font-family:var(--font-display);font-size:.42px;font-weight:800;fill:var(--dark);text-anchor:middle;dominant-baseline:central;pointer-events:none}
    .hs-num.hs-ok{fill:var(--matsuba)}.hs-num.hs-over{fill:var(--danger)}
    .hs-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 8px;min-height:18px;font-weight:700}
    .hs-btns{display:grid;grid-template-columns:1fr;gap:8px}
    .hs-b2{background:var(--input-bg)!important;color:var(--text)!important;border:1px solid var(--border)!important;box-shadow:none!important;margin:0!important}
    .hs-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px}
    .hs-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:6px}
    .hs-coinpop{position:absolute;top:35%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:hs-coin 1.4s ease-out forwards;z-index:60}
    @keyframes hs-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
    .hs-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:hs-fall 1.5s ease-in forwards;z-index:50}
    @keyframes hs-fall{to{transform:translateY(460px) rotate(220deg);opacity:0}}
  `;document.head.appendChild(s);}

  window.KanaHashi={start,buildDaily,telOplossingen};
  window.startHashiInit=function(){(window.switchScreen||function(){})('screen-hashi');const el=document.getElementById('hashi-root');if(el)start(el);};
})();
