/* ============================================================
   Kana Master · Slitherlink (スリザーリンク) — één gesloten lus
   Dagelijkse 6×6 puzzel met gegarandeerd unieke oplossing.
   Het cijfer in een vakje geeft aan hoeveel van zijn 4 zijden
   deel uitmaken van de lus. Teken één doorlopende gesloten lus
   die zichzelf niet kruist of vertakt.
   Blootgesteld: window.startSlitherInit(), window.KanaSlither
   ============================================================ */
(function () {
  const W = 6, H = 6, REWARD = 18;
  const D4 = [[1,0],[-1,0],[0,1],[0,-1]];
  const TIJDBUDGET = 900;   // ms voor het uitdunnen van aanwijzingen

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

  // ---------- generator ----------
  function samenhangend(g,val){
    let start=null;
    for(let y=0;y<H&&!start;y++)for(let x=0;x<W;x++)if(g[y][x]===val){start=[x,y];break;}
    if(!start)return true;
    const seen=new Set([start[1]*W+start[0]]),st=[start];let tot=0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x]===val)tot++;
    while(st.length){const[x,y]=st.pop();for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;if(nx<0||nx>=W||ny<0||ny>=H||g[ny][nx]!==val)continue;const k=ny*W+nx;if(!seen.has(k)){seen.add(k);st.push([nx,ny]);}}}
    return seen.size===tot;
  }
  function buitenOk(g){
    const seen=new Set(),st=[];
    for(let x=0;x<W;x++){if(!g[0][x]){seen.add(x);st.push([x,0]);}if(!g[H-1][x]){seen.add((H-1)*W+x);st.push([x,H-1]);}}
    for(let y=0;y<H;y++){if(!g[y][0]){seen.add(y*W);st.push([0,y]);}if(!g[y][W-1]){seen.add(y*W+W-1);st.push([W-1,y]);}}
    while(st.length){const[x,y]=st.pop();for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;if(nx<0||nx>=W||ny<0||ny>=H||g[ny][nx])continue;const k=ny*W+nx;if(!seen.has(k)){seen.add(k);st.push([nx,ny]);}}}
    let tot=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!g[y][x])tot++;
    return seen.size===tot;
  }
  function geenKruis(g){
    for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){
      const a=g[y][x],b=g[y][x+1],c=g[y+1][x],d=g[y+1][x+1];
      if(a===d&&b===c&&a!==b)return false;
    }
    return true;
  }
  function genGebied(rng){
    const g=Array.from({length:H},()=>Array(W).fill(0));
    const sx=Math.floor(W/2),sy=Math.floor(H/2);g[sy][sx]=1;
    let cnt=1,doel=Math.round(W*H*0.4),tries=0;
    while(cnt<doel&&tries<doel*60){
      tries++;
      const x=Math.floor(rng()*W),y=Math.floor(rng()*H);
      if(g[y][x])continue;
      let raakt=false;for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;if(nx>=0&&nx<W&&ny>=0&&ny<H&&g[ny][nx])raakt=true;}
      if(!raakt)continue;
      g[y][x]=1;
      if(samenhangend(g,1)&&buitenOk(g)&&geenKruis(g))cnt++;else g[y][x]=0;
    }
    return g;
  }
  const aanwijzing=(g,x,y)=>{let c=0;for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;const v=(nx<0||nx>=W||ny<0||ny>=H)?0:g[ny][nx];if(v!==g[y][x])c++;}return c;};

  function telOplossingen(clues,max){
    const g=Array.from({length:H},()=>Array(W).fill(-1));
    let count=0;
    const val=(x,y)=>(x<0||x>=W||y<0||y>=H)?0:g[y][x];
    function checkCel(x,y){
      if(x<0||y<0||x>=W||y>=H)return true;
      const c=clues[y][x];if(c==null)return true;
      let diff=0;
      for(const[dx,dy]of D4){const nx=x+dx,ny=y+dy;const v=(nx<0||nx>=W||ny<0||ny>=H)?0:g[ny][nx];if(v<0)return true;if(v!==g[y][x])diff++;}
      return diff===c;
    }
    function checkHoek(x,y){
      const a=val(x,y),b=val(x+1,y),c=val(x,y+1),d=val(x+1,y+1);
      if(a<0||b<0||c<0||d<0)return true;
      return !(a===d&&b===c&&a!==b);
    }
    function bt(i){
      if(count>=max)return;
      if(i===W*H){
        if(!samenhangend(g,1))return;
        let heeft=false;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x])heeft=true;
        if(!heeft)return;
        if(!buitenOk(g))return;
        count++;return;
      }
      const x=i%W,y=(i-x)/W;
      for(let v=0;v<=1;v++){
        g[y][x]=v;
        if(checkCel(x,y-1)&&checkCel(x-1,y-1)&&checkHoek(x-1,y-1)&&
           (x===W-1?checkHoek(x,y-1):true)&&
           (y===H-1?(checkCel(x,y)&&checkCel(x-1,y)&&(x===W-1?checkHoek(x-1,y)&&checkHoek(x,y):checkHoek(x-1,y))):true))
          bt(i+1);
        g[y][x]=-1;
      }
    }
    bt(0);return count;
  }
  function buildDaily(dateStr){
    for(let a=0;a<12;a++){
      const rng=mulberry32(hashStr(dateStr+'#slither#'+a));
      const binnen=genGebied(rng);
      let n=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(binnen[y][x])n++;
      if(n<5)continue;
      const clues=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>aanwijzing(binnen,x,y)));
      if(telOplossingen(clues,2)!==1)continue;
      // aanwijzingen uitdunnen binnen tijdbudget
      const order=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)order.push([x,y]);
      for(let i=order.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
      const t0=Date.now();
      for(const[x,y]of order){
        if(Date.now()-t0>TIJDBUDGET)break;
        const bak=clues[y][x];clues[y][x]=null;
        if(telOplossingen(clues,2)!==1)clues[y][x]=bak;
      }
      return {clues,binnen};
    }
    const rng=mulberry32(hashStr(dateStr+'#slither#0'));
    const binnen=genGebied(rng);
    return {clues:Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>aanwijzing(binnen,x,y))),binnen};
  }

  // ---------- status ----------
  // randen: hEdge[y][x] = rand boven cel (x,y), y=0..H ; vEdge[y][x] = rand links van cel (x,y), x=0..W
  let root,date,puz,hE,vE,startT,clockId,cdId,elapsed,klaar;

  function start(container){root=container;date=todayStr();puz=buildDaily(date);
    hE=Array.from({length:H+1},()=>Array(W).fill(0));
    vE=Array.from({length:H},()=>Array(W+1).fill(0));
    elapsed=0;
    const d=LS.get('kp-slither-'+date,null);
    render();
    if(d){klaar=true;vulOplossing();teken();toonKlaar(d.time||0,false);}
    else{klaar=false;startT=Date.now();startClock();}
  }
  function startClock(){clearInterval(clockId);clockId=setInterval(()=>{elapsed=Math.floor((Date.now()-startT)/1000);const t=root.querySelector('#sl-timer');if(t)t.textContent=fmt(elapsed);},1000);}
  function stop(){clearInterval(clockId);clearInterval(cdId);}
  function vulOplossing(){
    const b=puz.binnen, v=(x,y)=>(x<0||x>=W||y<0||y>=H)?0:b[y][x];
    for(let y=0;y<=H;y++)for(let x=0;x<W;x++)hE[y][x]=v(x,y-1)!==v(x,y)?1:0;
    for(let y=0;y<H;y++)for(let x=0;x<=W;x++)vE[y][x]=v(x-1,y)!==v(x,y)?1:0;
  }

  function celTelling(x,y){
    let n=0;
    if(hE[y][x]===1)n++; if(hE[y+1][x]===1)n++;
    if(vE[y][x]===1)n++; if(vE[y][x+1]===1)n++;
    return n;
  }
  function hoekGraad(x,y){ // hoekpunt (x,y), x=0..W, y=0..H
    let n=0;
    if(x>0   && hE[y][x-1]===1)n++;
    if(x<W   && hE[y][x]===1)n++;
    if(y>0   && vE[y-1][x]===1)n++;
    if(y<H   && vE[y][x]===1)n++;
    return n;
  }
  function isOpgelost(){
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=puz.clues[y][x];if(c!=null&&celTelling(x,y)!==c)return false;}
    let totaal=0,start=null;
    for(let y=0;y<=H;y++)for(let x=0;x<=W;x++){const d=hoekGraad(x,y);if(d!==0&&d!==2)return false;if(d===2&&!start)start=[x,y];}
    for(let y=0;y<=H;y++)for(let x=0;x<W;x++)if(hE[y][x]===1)totaal++;
    for(let y=0;y<H;y++)for(let x=0;x<=W;x++)if(vE[y][x]===1)totaal++;
    if(totaal<4||!start)return false;
    // één gesloten lus: loop hem af
    const bez=new Set();let [cx,cy]=start,prev=null,stappen=0;
    while(stappen<totaal+2){
      const buren=[];
      if(cx>0&&hE[cy][cx-1]===1)buren.push([cx-1,cy,'h'+cy+'-'+(cx-1)]);
      if(cx<W&&hE[cy][cx]===1)buren.push([cx+1,cy,'h'+cy+'-'+cx]);
      if(cy>0&&vE[cy-1][cx]===1)buren.push([cx,cy-1,'v'+(cy-1)+'-'+cx]);
      if(cy<H&&vE[cy][cx]===1)buren.push([cx,cy+1,'v'+cy+'-'+cx]);
      const volgende=buren.find(b=>!bez.has(b[2]));
      if(!volgende)break;
      bez.add(volgende[2]);cx=volgende[0];cy=volgende[1];stappen++;
      if(cx===start[0]&&cy===start[1])break;
    }
    return bez.size===totaal && cx===start[0] && cy===start[1];
  }

  function render(){
    root.innerHTML=`
      <div class="sl-wrap">
        <div class="sl-head"><div><div class="sl-title">➰ Slitherlink</div><div class="sl-date">${nlDate(date)}</div></div>
          <div class="sl-meta"><span class="sl-chip">🪙 ${REWARD}</span><span class="sl-chip">⏱️ <span id="sl-timer">0:00</span></span></div></div>
        <p class="sl-uitleg">Teken één doorlopende gesloten lus langs de rasterlijnen. Het cijfer in een vakje zegt hoeveel van zijn vier zijden bij de lus horen. De lus mag zichzelf niet kruisen of vertakken. Tik een zijde aan voor een lijn, nogmaals voor een kruisje (zeker geen lijn), en nog eens om te wissen.</p>
        <div class="sl-boardwrap"><svg id="sl-svg" viewBox="-0.6 -0.6 ${W+1.2} ${H+1.2}" xmlns="http://www.w3.org/2000/svg"></svg></div>
        <div class="sl-status" id="sl-status"></div>
        <div class="sl-btns"><button class="btn sl-b2" id="sl-reset">✕ Opnieuw</button></div>
        <button class="btn" id="sl-back" style="background:var(--muted);margin-top:10px;">← Menu</button>
      </div>`;
    injectStyle();teken();
    root.querySelector('#sl-reset').onclick=()=>{if(klaar)return;hE=Array.from({length:H+1},()=>Array(W).fill(0));vE=Array.from({length:H},()=>Array(W+1).fill(0));teken();};
    root.querySelector('#sl-back').onclick=()=>{stop();(window.switchScreen||function(){})('screen-menu');};
  }

  function teken(){
    const svg=root.querySelector('#sl-svg');if(!svg)return;
    let h='';
    // punten
    for(let y=0;y<=H;y++)for(let x=0;x<=W;x++)h+=`<circle cx="${x}" cy="${y}" r="0.06" class="sl-dot"/>`;
    // aanwijzingen
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const c=puz.clues[y][x];if(c==null)continue;
      const vol=celTelling(x,y)===c;
      h+=`<text x="${x+0.5}" y="${y+0.5}" class="sl-num${vol?' sl-num-ok':''}">${c}</text>`;
    }
    // randen: lijn of kruis + trefvlak
    for(let y=0;y<=H;y++)for(let x=0;x<W;x++){
      const s=hE[y][x];
      if(s===1)h+=`<line x1="${x}" y1="${y}" x2="${x+1}" y2="${y}" class="sl-lijn"/>`;
      else if(s===2)h+=`<text x="${x+0.5}" y="${y}" class="sl-kruis">×</text>`;
      h+=`<rect x="${x+0.14}" y="${y-0.18}" width="0.72" height="0.36" class="sl-hit" data-t="h" data-x="${x}" data-y="${y}"/>`;
    }
    for(let y=0;y<H;y++)for(let x=0;x<=W;x++){
      const s=vE[y][x];
      if(s===1)h+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+1}" class="sl-lijn"/>`;
      else if(s===2)h+=`<text x="${x}" y="${y+0.5}" class="sl-kruis">×</text>`;
      h+=`<rect x="${x-0.18}" y="${y+0.14}" width="0.36" height="0.72" class="sl-hit" data-t="v" data-x="${x}" data-y="${y}"/>`;
    }
    svg.innerHTML=h;
    svg.querySelectorAll('.sl-hit').forEach(r=>r.onclick=()=>tik(r.dataset.t,+r.dataset.x,+r.dataset.y));
    const st=root.querySelector('#sl-status');
    if(st&&!klaar){
      let ok=0,tot=0;
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=puz.clues[y][x];if(c==null)continue;tot++;if(celTelling(x,y)===c)ok++;}
      st.textContent=`Cijfers kloppend: ${ok}/${tot}`;
    }
  }
  function tik(t,x,y){
    if(klaar)return;
    if(t==='h')hE[y][x]=(hE[y][x]+1)%3; else vE[y][x]=(vE[y][x]+1)%3;
    teken();
    if(isOpgelost())win();
  }

  function win(){
    stop();klaar=true;const time=elapsed;
    LS.set('kp-slither-'+date,{time,coins:REWARD});
    try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(REWARD);}catch(e){console.warn('Munt slither mislukt:',e);}
    feest();setTimeout(()=>toonKlaar(time,true),700);
  }
  function toonKlaar(time,vers){
    const st=root.querySelector('#sl-status');
    if(st)st.innerHTML=`<div class="sl-done">🎉 ${vers?`Lus gesloten! +🪙 ${REWARD}`:'Vandaag al opgelost'} · ⏱️ ${fmt(time)}<div class="sl-count">Nieuwe puzzel over <b id="sl-cd">–</b></div></div>`;
    const el=root.querySelector('#sl-cd');if(!el)return;
    const upd=()=>{const now=new Date(),m=new Date(now);m.setHours(24,0,0,0);let s=Math.floor((m-now)/1000);const h=s/3600|0;s%=3600;el.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};
    upd();clearInterval(cdId);cdId=setInterval(upd,1000);
  }
  function feest(){const c=document.createElement('div');c.className='sl-coinpop';c.textContent=`+🪙${REWARD}`;root.appendChild(c);setTimeout(()=>c.remove(),1400);
    const em=['➰','✨','🎉','🌸'];for(let i=0;i<12;i++){const s=document.createElement('div');s.className='sl-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){if(document.getElementById('sl-style'))return;const s=document.createElement('style');s.id='sl-style';s.textContent=`
    .sl-wrap{position:relative}
    .sl-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
    .sl-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
    .sl-date{font-size:13px;color:var(--muted)}
    .sl-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
    .sl-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
    .sl-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 10px}
    .sl-boardwrap{display:flex;justify-content:center}
    #sl-svg{width:100%;max-width:380px;aspect-ratio:1;background:var(--input-bg);border:3px solid var(--sumi);border-radius:10px;touch-action:manipulation}
    .sl-dot{fill:color-mix(in srgb,var(--sumi) 55%,transparent)}
    .sl-num{font-family:var(--font-display);font-size:.42px;font-weight:800;fill:var(--dark);text-anchor:middle;dominant-baseline:central;pointer-events:none}
    .sl-num-ok{fill:color-mix(in srgb,var(--muted) 70%,transparent)}
    .sl-lijn{stroke:var(--shu);stroke-width:.09;stroke-linecap:round;pointer-events:none}
    .sl-kruis{font-size:.3px;fill:var(--muted);text-anchor:middle;dominant-baseline:central;pointer-events:none}
    .sl-hit{fill:transparent;cursor:pointer}
    .sl-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 8px;min-height:18px;font-weight:700}
    .sl-btns{display:grid;grid-template-columns:1fr;gap:8px}
    .sl-b2{background:var(--input-bg)!important;color:var(--text)!important;border:1px solid var(--border)!important;box-shadow:none!important;margin:0!important}
    .sl-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px}
    .sl-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:6px}
    .sl-coinpop{position:absolute;top:35%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:sl-coin 1.4s ease-out forwards;z-index:60}
    @keyframes sl-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
    .sl-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:sl-fall 1.5s ease-in forwards;z-index:50}
    @keyframes sl-fall{to{transform:translateY(460px) rotate(220deg);opacity:0}}
  `;document.head.appendChild(s);}

  window.KanaSlither={start,buildDaily,telOplossingen};
  window.startSlitherInit=function(){(window.switchScreen||function(){})('screen-slither');const el=document.getElementById('slither-root');if(el)start(el);};
})();
