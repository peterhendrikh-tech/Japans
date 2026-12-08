/* ============================================================
   Kana Master · Kanji-sudoku (漢数字ナンプレ)
   Klassieke 9×9 sudoku met kanji-telwoorden 一〜九 (of kana)
   in plaats van cijfers. Elke dag drie niveaus, elk met een
   gegarandeerd unieke oplossing. Voortgang wordt bewaard.
   Blootgesteld: window.startSudokuInit(), window.KanaSudoku
   ============================================================ */
(function () {
  const NIVEAUS = [
    {id:'makkelijk', naam:'Makkelijk', hints:40, coins:10},
    {id:'gemiddeld', naam:'Gemiddeld', hints:32, coins:15},
    {id:'pittig',    naam:'Pittig',    hints:26, coins:25}
  ];
  const COUNT = NIVEAUS.length;
  const CIRC = ['①','②','③'];

  const SETS = {
    kanji:{naam:'漢字', tekens:['一','二','三','四','五','六','七','八','九'],
           lezing:['ichi','ni','san','shi/yon','go','roku','shichi/nana','hachi','kyū']},
    kana: {naam:'かな', tekens:['あ','い','う','え','お','か','き','く','け'],
           lezing:['a','i','u','e','o','ka','ki','ku','ke']}
  };

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');const fmt=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

  // ---------- generator ----------
  const mag=(g,i,v)=>{const r=(i/9|0),c=i%9,br=r-r%3,bc=c-c%3;
    for(let k=0;k<9;k++){if(g[r*9+k]===v||g[k*9+c]===v)return false;}
    for(let y=0;y<3;y++)for(let x=0;x<3;x++)if(g[(br+y)*9+bc+x]===v)return false;
    return true;};
  function vulGrid(rng){
    const g=new Array(81).fill(0);
    (function bt(i){
      if(i===81)return true;
      const opts=[1,2,3,4,5,6,7,8,9];
      for(let k=opts.length-1;k>0;k--){const j=Math.floor(rng()*(k+1));[opts[k],opts[j]]=[opts[j],opts[k]];}
      for(const v of opts){if(mag(g,i,v)){g[i]=v;if(bt(i+1))return true;g[i]=0;}}
      return false;
    })(0);
    return g;
  }
  function telOpl(g0,max){
    const g=g0.slice();let count=0;
    (function bt(){
      if(count>=max)return;
      let best=-1,bestOpts=null;
      for(let i=0;i<81;i++){
        if(g[i])continue;
        const opts=[];for(let v=1;v<=9;v++)if(mag(g,i,v))opts.push(v);
        if(opts.length===0)return;
        if(!bestOpts||opts.length<bestOpts.length){best=i;bestOpts=opts;if(opts.length===1)break;}
      }
      if(best<0){count++;return;}
      for(const v of bestOpts){g[best]=v;bt();g[best]=0;if(count>=max)return;}
    })();
    return count;
  }
  function buildDaily(dateStr,niv){
    const rng=mulberry32(hashStr(dateStr+'#sudoku#'+niv.id));
    const vol=vulGrid(rng);
    const g=vol.slice();
    const order=[...Array(81).keys()];
    for(let i=order.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
    let hints=81;
    for(const i of order){
      if(hints<=niv.hints)break;
      const bak=g[i];g[i]=0;
      if(telOpl(g,2)!==1)g[i]=bak;else hints--;
    }
    return {start:g,oplossing:vol,hints};
  }

  // ---------- status ----------
  let root,date,gi,puz,waarden,notities,sel,notitieModus,setId,startT,clockId,cdId,elapsed,klaar;

  function start(container){root=container;date=todayStr();setId=LS.get('kp-sudoku-set','kanji');gi=firstOpen();renderShell();laad(gi);}
  const sleutel=i=>`kp-sudoku-${date}-${NIVEAUS[i].id}`;
  const staatSleutel=i=>`kp-sudoku-staat-${date}-${NIVEAUS[i].id}`;
  const dat=i=>LS.get(sleutel(i),null);
  const isKlaar=i=>!!dat(i);
  const aantalKlaar=()=>{let n=0;for(let i=0;i<COUNT;i++)if(isKlaar(i))n++;return n;};
  function firstOpen(){for(let i=0;i<COUNT;i++)if(!isKlaar(i))return i;return 0;}
  function volgendeOpen(i){for(let j=1;j<=COUNT;j++){const k=(i+j)%COUNT;if(!isKlaar(k))return k;}return null;}
  const T=v=>v?SETS[setId].tekens[v-1]:'';

  function renderShell(){
    root.innerHTML=`
      <div class="sd-wrap">
        <div class="sd-head">
          <div><div class="sd-title">🔢 Kanji-sudoku</div><div class="sd-date">${nlDate(date)}</div></div>
          <div class="sd-meta"><span class="sd-chip">🔥 <span id="sd-streak">${LS.get('kp-sudoku-streak',0)}</span></span><span class="sd-chip">📅 <span id="sd-prog">${aantalKlaar()}</span>/${COUNT}</span></div>
        </div>
        <div class="sd-picker" id="sd-picker"></div>
        <div id="sd-body"></div>
        <button class="btn" id="sd-back" style="background:var(--muted);margin-top:12px;">← Menu</button>
      </div>`;
    injectStyle();
    root.querySelector('#sd-back').onclick=()=>{bewaarStaat();stop();(window.switchScreen||function(){})('screen-menu');};
    tekenPicker();
  }
  function tekenPicker(){
    const p=root.querySelector('#sd-picker');p.innerHTML='';
    for(let i=0;i<COUNT;i++){
      const b=document.createElement('button');
      b.className='sd-tab'+(i===gi?' sd-tab-on':'')+(isKlaar(i)?' sd-tab-done':'');
      b.innerHTML=`<span class="sd-tab-n">${CIRC[i]}</span><span class="sd-tab-sz">${NIVEAUS[i].naam}</span><span class="sd-tab-coin">${isKlaar(i)?'✓':'🪙'+NIVEAUS[i].coins}</span>`;
      b.onclick=()=>{if(i!==gi){bewaarStaat();gi=i;laad(i);tekenPicker();}};
      p.appendChild(b);
    }
  }

  function laad(i){
    stop();
    puz=buildDaily(date,NIVEAUS[i]);
    const opgeslagen=LS.get(staatSleutel(i),null);
    waarden = opgeslagen && Array.isArray(opgeslagen.w) ? opgeslagen.w.slice() : puz.start.slice();
    notities = opgeslagen && Array.isArray(opgeslagen.n) ? opgeslagen.n.map(a=>a?a.slice():[]) : Array.from({length:81},()=>[]);
    sel=-1;notitieModus=false;elapsed = opgeslagen && opgeslagen.t ? opgeslagen.t : 0;
    klaar=isKlaar(i);
    renderSpel();
    if(klaar){waarden=puz.oplossing.slice();tekenBord();toonKlaar(dat(i).time||0,false);}
    else{startT=Date.now()-elapsed*1000;startClock();}
  }
  function bewaarStaat(){
    if(!puz||klaar)return;
    LS.set(staatSleutel(gi),{w:waarden,n:notities,t:elapsed});
  }
  function startClock(){clearInterval(clockId);clockId=setInterval(()=>{elapsed=Math.floor((Date.now()-startT)/1000);const t=root.querySelector('#sd-timer');if(t)t.textContent=fmt(elapsed);},1000);}
  function stop(){clearInterval(clockId);clearInterval(cdId);}

  function renderSpel(){
    const s=SETS[setId];
    root.querySelector('#sd-body').innerHTML=`
      <p class="sd-uitleg">Vul het rooster zo dat elke rij, elke kolom en elk blok van 3×3 alle negen tekens precies één keer bevat. Tik een vakje aan en kies daarna een teken. Met ✎ zet je kleine notities.</p>
      <div class="sd-bar">
        <span class="sd-timerbar">⏱️ <span id="sd-timer">${fmt(elapsed)}</span></span>
        <button class="sd-setbtn" id="sd-set">${s.naam} ⇄</button>
      </div>
      <div class="sd-boardwrap"><div class="sd-grid" id="sd-grid"></div></div>
      <div class="sd-status" id="sd-status"></div>
      <div class="sd-pad" id="sd-pad"></div>
      <div class="sd-acts">
        <button class="sd-act" id="sd-note">✎ notitie: uit</button>
        <button class="sd-act" id="sd-erase">⌫ wissen</button>
      </div>
      <div class="sd-legenda" id="sd-legenda"></div>`;
    bouwBord();tekenPad();tekenLegenda();
    root.querySelector('#sd-set').onclick=()=>{setId=setId==='kanji'?'kana':'kanji';LS.set('kp-sudoku-set',setId);renderSpel();if(klaar)tekenBord();};
    root.querySelector('#sd-note').onclick=()=>{notitieModus=!notitieModus;const b=root.querySelector('#sd-note');b.textContent=`✎ notitie: ${notitieModus?'aan':'uit'}`;b.classList.toggle('sd-act-on',notitieModus);};
    root.querySelector('#sd-erase').onclick=()=>wis();
  }
  function bouwBord(){
    const g=root.querySelector('#sd-grid');let html='';
    for(let i=0;i<81;i++){
      const r=(i/9|0),c=i%9;
      const cls=['sd-cel'];
      if(c%3===2&&c<8)cls.push('sd-br');
      if(r%3===2&&r<8)cls.push('sd-bb');
      html+=`<div class="${cls.join(' ')}" data-i="${i}"></div>`;
    }
    g.innerHTML=html;
    g.querySelectorAll('.sd-cel').forEach(el=>el.onclick=()=>{if(klaar)return;sel=+el.dataset.i;tekenBord();});
    tekenBord();
  }
  function conflict(i){
    const v=waarden[i];if(!v)return false;
    const r=(i/9|0),c=i%9,br=r-r%3,bc=c-c%3;
    for(let k=0;k<9;k++){
      if(r*9+k!==i&&waarden[r*9+k]===v)return true;
      if(k*9+c!==i&&waarden[k*9+c]===v)return true;
    }
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){const j=(br+y)*9+bc+x;if(j!==i&&waarden[j]===v)return true;}
    return false;
  }
  function tekenBord(){
    const selV = sel>=0 ? waarden[sel] : 0;
    root.querySelectorAll('.sd-cel').forEach(el=>{
      const i=+el.dataset.i, v=waarden[i], gegeven=puz.start[i]!==0;
      el.className=el.className.split(' ').filter(c=>['sd-cel','sd-br','sd-bb'].includes(c)).join(' ');
      if(gegeven)el.classList.add('sd-gegeven');
      if(i===sel)el.classList.add('sd-sel');
      else if(sel>=0){
        const r1=(i/9|0),c1=i%9,r2=(sel/9|0),c2=sel%9;
        if(r1===r2||c1===c2||((r1-r1%3)===(r2-r2%3)&&(c1-c1%3)===(c2-c2%3)))el.classList.add('sd-peer');
      }
      if(v&&selV&&v===selV&&i!==sel)el.classList.add('sd-gelijk');
      if(conflict(i))el.classList.add('sd-fout');
      if(v)el.innerHTML=`<span class="sd-teken">${T(v)}</span>`;
      else if(notities[i]&&notities[i].length){
        el.innerHTML=`<div class="sd-notities">${[1,2,3,4,5,6,7,8,9].map(n=>`<span>${notities[i].includes(n)?T(n):''}</span>`).join('')}</div>`;
      } else el.innerHTML='';
    });
    const vol=waarden.filter(v=>v).length;
    const st=root.querySelector('#sd-status');
    if(st&&!klaar)st.textContent=`Ingevuld: ${vol}/81`;
  }
  function tekenPad(){
    const p=root.querySelector('#sd-pad');if(!p)return;
    let html='';
    for(let v=1;v<=9;v++){
      const over=9-waarden.filter(w=>w===v).length;
      html+=`<button class="sd-key${over<=0?' sd-key-klaar':''}" data-v="${v}"><span class="sd-key-t">${T(v)}</span><span class="sd-key-n">${over>0?over:'✓'}</span></button>`;
    }
    p.innerHTML=html;
    p.querySelectorAll('.sd-key').forEach(b=>b.onclick=()=>zet(+b.dataset.v));
  }
  function tekenLegenda(){
    const l=root.querySelector('#sd-legenda');if(!l)return;
    const s=SETS[setId];
    l.innerHTML=s.tekens.map((t,i)=>`<span class="sd-leg"><b>${t}</b> ${s.lezing[i]} = ${i+1}</span>`).join('');
  }
  function zet(v){
    if(klaar||sel<0)return;
    if(puz.start[sel]!==0)return;
    if(notitieModus){
      const n=notities[sel];const ix=n.indexOf(v);
      if(ix>=0)n.splice(ix,1);else n.push(v);
      waarden[sel]=0;
    } else {
      waarden[sel]=waarden[sel]===v?0:v;
      if(waarden[sel])notities[sel]=[];
    }
    tekenBord();tekenPad();bewaarStaat();checkWin();
  }
  function wis(){
    if(klaar||sel<0||puz.start[sel]!==0)return;
    waarden[sel]=0;notities[sel]=[];tekenBord();tekenPad();bewaarStaat();
  }
  function checkWin(){
    for(let i=0;i<81;i++)if(!waarden[i]||conflict(i))return;
    win();
  }

  function win(){
    stop();klaar=true;const reward=NIVEAUS[gi].coins;const time=elapsed;
    LS.set(sleutel(gi),{time,coins:reward});
    try{localStorage.removeItem(staatSleutel(gi));}catch(e){}
    try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(reward);}catch(e){console.warn('Munt sudoku mislukt:',e);}
    if(aantalKlaar()===COUNT){
      const laatste=LS.get('kp-sudoku-last',null);
      if(laatste!==date){const y=new Date();y.setDate(y.getDate()-1);const yStr=`${y.getFullYear()}-${pad(y.getMonth()+1)}-${pad(y.getDate())}`;
        let s=LS.get('kp-sudoku-streak',0);s=(laatste===yStr)?s+1:1;LS.set('kp-sudoku-streak',s);LS.set('kp-sudoku-last',date);}
    }
    const sc=root.querySelector('#sd-streak');if(sc)sc.textContent=LS.get('kp-sudoku-streak',0);
    const pc=root.querySelector('#sd-prog');if(pc)pc.textContent=aantalKlaar();
    tekenPicker();feest(reward);
    setTimeout(()=>toonKlaar(time,true),700);
  }
  function toonKlaar(time,vers){
    const alles=aantalKlaar()===COUNT, volgende=volgendeOpen(gi);
    const st=root.querySelector('#sd-status');if(!st)return;
    st.innerHTML=`<div class="sd-done">🎉 ${vers?`${NIVEAUS[gi].naam} opgelost! +🪙 ${NIVEAUS[gi].coins}`:'Vandaag al opgelost'} · ⏱️ ${fmt(time)}
      ${alles?`<div class="sd-count">Alle drie klaar! 🔥 Streak ${LS.get('kp-sudoku-streak',0)} · nieuw over <b id="sd-cd">–</b></div>`
        :(volgende!==null?`<button class="btn sd-next" id="sd-next">Volgende: ${NIVEAUS[volgende].naam} →</button>`:'')}</div>`;
    const nb=root.querySelector('#sd-next');if(nb)nb.onclick=()=>{gi=volgende;laad(volgende);tekenPicker();};
    if(alles){const el=root.querySelector('#sd-cd');if(el){const upd=()=>{const now=new Date(),m=new Date(now);m.setHours(24,0,0,0);let s=Math.floor((m-now)/1000);const h=s/3600|0;s%=3600;el.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};upd();clearInterval(cdId);cdId=setInterval(upd,1000);}}
  }
  function feest(reward){const c=document.createElement('div');c.className='sd-coinpop';c.textContent=`+🪙${reward}`;root.appendChild(c);setTimeout(()=>c.remove(),1400);
    const em=['🎉','✨','🌸','🔢'];for(let i=0;i<12;i++){const s=document.createElement('div');s.className='sd-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){
    if(document.getElementById('sd-style'))return;
    const s=document.createElement('style');s.id='sd-style';s.textContent=`
      .sd-wrap{position:relative}
      .sd-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
      .sd-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
      .sd-date{font-size:13px;color:var(--muted)}
      .sd-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
      .sd-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
      .sd-picker{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
      .sd-tab{display:flex;flex-direction:column;align-items:center;gap:1px;padding:8px 4px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;cursor:pointer;font-family:var(--font-body);color:var(--text)}
      .sd-tab-on{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary) inset}
      .sd-tab-done{background:color-mix(in srgb,var(--success) 15%,var(--input-bg))}
      .sd-tab-n{font-size:17px;line-height:1}.sd-tab-sz{font-size:11px;color:var(--muted);font-weight:700}
      .sd-tab-coin{font-size:11px;font-weight:700;color:var(--accent)}.sd-tab-done .sd-tab-coin{color:var(--success)}
      .sd-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 8px}
      .sd-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
      .sd-timerbar{font-size:14px;font-weight:700;color:var(--muted)}
      .sd-setbtn{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:5px 12px;font-family:var(--font-display);font-weight:800;font-size:14px;color:var(--dark);cursor:pointer}
      .sd-boardwrap{display:flex;justify-content:center}
      .sd-grid{display:grid;grid-template-columns:repeat(9,1fr);width:100%;max-width:min(94vw,400px);aspect-ratio:1;background:var(--input-bg);border:3px solid var(--sumi);border-radius:8px;overflow:hidden;touch-action:manipulation;user-select:none}
      .sd-cel{position:relative;aspect-ratio:1;display:flex;align-items:center;justify-content:center;border:1px solid color-mix(in srgb,var(--sumi) 14%,transparent);cursor:pointer}
      .sd-br{border-right:2px solid var(--sumi)}
      .sd-bb{border-bottom:2px solid var(--sumi)}
      .sd-teken{font-family:var(--font-display);font-size:clamp(15px,4.6vw,24px);font-weight:700;color:var(--ai)}
      .sd-gegeven .sd-teken{color:var(--dark);font-weight:800}
      .sd-gegeven{background:color-mix(in srgb,var(--sumi) 5%,var(--input-bg))}
      .sd-peer{background:color-mix(in srgb,var(--ai) 8%,var(--input-bg))}
      .sd-gelijk{background:color-mix(in srgb,var(--kincha) 26%,var(--input-bg))}
      .sd-sel{background:color-mix(in srgb,var(--kincha) 40%,var(--input-bg));box-shadow:0 0 0 2px var(--kincha) inset}
      .sd-fout .sd-teken{color:var(--danger)}
      .sd-fout{background:color-mix(in srgb,var(--shu) 16%,var(--input-bg))}
      .sd-notities{display:grid;grid-template-columns:repeat(3,1fr);width:100%;height:100%;font-size:clamp(6px,1.9vw,9px);color:var(--muted);line-height:1}
      .sd-notities span{display:flex;align-items:center;justify-content:center}
      .sd-status{text-align:center;font-size:13px;color:var(--muted);margin:12px 0 8px;min-height:18px;font-weight:700}
      .sd-pad{display:grid;grid-template-columns:repeat(9,1fr);gap:4px}
      .sd-key{display:flex;flex-direction:column;align-items:center;gap:0;padding:7px 0;background:var(--input-bg);border:1px solid var(--border);border-radius:8px;cursor:pointer}
      .sd-key-t{font-family:var(--font-display);font-size:clamp(15px,4.4vw,21px);font-weight:800;color:var(--dark)}
      .sd-key-n{font-size:9px;color:var(--muted);font-weight:700}
      .sd-key-klaar{opacity:.45}
      .sd-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
      .sd-act{padding:10px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-weight:700;font-family:var(--font-body);font-size:14px;color:var(--text);cursor:pointer}
      .sd-act-on{background:var(--kincha);color:#fff8ee;border-color:var(--kincha)}
      .sd-legenda{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-top:12px;padding-top:10px;border-top:1px dashed var(--border)}
      .sd-leg{font-size:11px;color:var(--muted);background:var(--input-bg);border:1px solid var(--border);border-radius:14px;padding:3px 8px}
      .sd-leg b{font-family:var(--font-display);font-size:14px;color:var(--dark)}
      .sd-done{text-align:center;font-weight:700;color:var(--success);background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);border-radius:10px;padding:10px}
      .sd-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:6px}
      .sd-next{margin-top:8px}
      .sd-coinpop{position:absolute;top:38%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:sd-coin 1.4s ease-out forwards;z-index:60}
      @keyframes sd-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
      .sd-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:sd-fall 1.5s ease-in forwards;z-index:50}
      @keyframes sd-fall{to{transform:translateY(500px) rotate(220deg);opacity:0}}
    `;
    document.head.appendChild(s);
  }

  window.KanaSudoku={start,buildDaily,telOpl};
  window.startSudokuInit=function(){(window.switchScreen||function(){})('screen-sudoku');const el=document.getElementById('sudoku-root');if(el)start(el);};
})();
