/* ============================================================
   Kana Master · Kanadle (かなドル) — Wordle met kana
   Elke dag 2 puzzels: 3 tekens en 4 tekens, uit woordenData.
   6 pogingen, feedback groen/geel/grijs per kana. Toetsenbord
   toont alleen de kana die in de kandidaatwoorden voorkomen.
   Blootgesteld: window.startKanadleInit(), window.KanaKanadle
   ============================================================ */
(function () {
  const LENGTES = [3, 4];
  const COUNT = LENGTES.length;
  const COINS = {3: 8, 4: 12};
  const MAXPOG = 6;
  const CIRC = ['①','②'];

  const FALLBACK = [
    {kana:'きつね',romaji:'kitsune',betekenis:'vos',thema:'dieren'},
    {kana:'みかん',romaji:'mikan',betekenis:'mandarijn',thema:'eten'},
    {kana:'りんご',romaji:'ringo',betekenis:'appel',thema:'eten'},
    {kana:'パンダ',romaji:'panda',betekenis:'panda',thema:'dieren'},
    {kana:'トマト',romaji:'tomato',betekenis:'tomaat',thema:'eten'},
    {kana:'はっぱ',romaji:'happa',betekenis:'blad',thema:'natuur'},
    {kana:'ペンギン',romaji:'pengin',betekenis:'pinguïn',thema:'dieren'},
    {kana:'きゅうり',romaji:'kyuuri',betekenis:'komkommer',thema:'eten'},
    {kana:'にんじん',romaji:'ninjin',betekenis:'wortel',thema:'eten'},
    {kana:'たてもの',romaji:'tatemono',betekenis:'gebouw',thema:'stad'}
  ];

  function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const pad=n=>String(n).padStart(2,'0');
  function todayStr(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
  const nlDate=s=>{const[y,m,d]=s.split('-');return `${d}-${m}-${y}`;};
  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

  function woorden(){
    let bron = (typeof window.woordenData!=='undefined' && Array.isArray(window.woordenData) && window.woordenData.length) ? window.woordenData
             : (typeof woordenData!=='undefined' && Array.isArray(woordenData) && woordenData.length) ? woordenData : FALLBACK;
    return bron.filter(w=>w && typeof w.kana==='string');
  }
  function lijstVoor(n){
    const seen=new Set(), uit=[];
    for(const w of woorden()){ if([...w.kana].length!==n) continue; if(seen.has(w.kana)) continue; seen.add(w.kana); uit.push(w); }
    return uit;
  }

  // ---- feedback (Wordle-regels, met dubbele tekens) ----
  function beoordeel(gok, doel){
    const g=[...gok], d=[...doel], uit=Array(g.length).fill('grijs');
    const rest={};
    g.forEach((c,i)=>{ if(c===d[i]) uit[i]='groen'; else rest[d[i]]=(rest[d[i]]||0)+1; });
    g.forEach((c,i)=>{ if(uit[i]==='groen') return; if(rest[c]>0){ uit[i]='geel'; rest[c]--; } });
    return uit;
  }

  let root, date, gi, lijst, doel, pogingen, huidig, klaar, cdId;

  function start(container){root=container;date=todayStr();gi=firstUnsolved();renderShell();laad(gi);}
  const key=i=>`kp-kanadle-${date}-${LENGTES[i]}`;
  const dat=i=>LS.get(key(i),null);
  const isKlaar=i=>!!dat(i);
  const aantalKlaar=()=>{let n=0;for(let i=0;i<COUNT;i++)if(isKlaar(i))n++;return n;};
  function firstUnsolved(){for(let i=0;i<COUNT;i++)if(!isKlaar(i))return i;return 0;}
  function volgendeOpen(i){for(let j=1;j<=COUNT;j++){const k=(i+j)%COUNT;if(!isKlaar(k))return k;}return null;}

  function renderShell(){
    root.innerHTML=`
      <div class="kd-wrap">
        <div class="kd-head">
          <div><div class="kd-title">🈁 Kanadle</div><div class="kd-date">${nlDate(date)}</div></div>
          <div class="kd-meta"><span class="kd-chip">🔥 <span id="kd-streak">${LS.get('kp-kanadle-streak',0)}</span></span><span class="kd-chip">📅 <span id="kd-prog">${aantalKlaar()}</span>/${COUNT}</span></div>
        </div>
        <div class="kd-picker" id="kd-picker"></div>
        <div id="kd-body"></div>
        <button class="btn" id="kd-back" style="background:var(--muted);margin-top:12px;">← Menu</button>
      </div>`;
    injectStyle();
    root.querySelector('#kd-back').onclick=()=>{clearInterval(cdId);(window.switchScreen||function(){})('screen-menu');};
    tekenPicker();
  }
  function tekenPicker(){
    const p=root.querySelector('#kd-picker');p.innerHTML='';
    for(let i=0;i<COUNT;i++){
      const b=document.createElement('button');
      const d=dat(i);
      b.className='kd-tab'+(i===gi?' kd-tab-on':'')+(d?(d.gewonnen?' kd-tab-win':' kd-tab-lose'):'');
      b.innerHTML=`<span class="kd-tab-n">${CIRC[i]}</span><span class="kd-tab-sz">${LENGTES[i]} tekens</span><span class="kd-tab-coin">${d?(d.gewonnen?'✓':'✗'):'🪙'+COINS[LENGTES[i]]}</span>`;
      b.onclick=()=>{if(i!==gi){gi=i;laad(i);tekenPicker();}};
      p.appendChild(b);
    }
  }

  function laad(i){
    clearInterval(cdId);
    const n=LENGTES[i];
    lijst=lijstVoor(n);
    if(lijst.length===0){root.querySelector('#kd-body').innerHTML=`<p class="kd-uitleg">Geen woorden van ${n} tekens gevonden in de woordenlijst.</p>`;return;}
    const rng=mulberry32(hashStr(date+'#kanadle#'+n));
    doel=lijst[Math.floor(rng()*lijst.length)];
    const opgeslagen=dat(i);
    pogingen = opgeslagen ? (opgeslagen.pogingen||[]) : [];
    huidig='';
    klaar = !!opgeslagen;
    renderSpel();
  }

  function renderSpel(){
    const n=LENGTES[gi];
    root.querySelector('#kd-body').innerHTML=`
      <p class="kd-uitleg">Raad het Japanse woord van ${n} tekens in ${MAXPOG} pogingen. <b class="kd-g">Groen</b> = juiste kana op de juiste plek, <b class="kd-y">geel</b> = komt voor maar staat elders. Alleen woorden uit je woordenlijst zijn toegestaan.</p>
      <div class="kd-hint" id="kd-hint"></div>
      <div class="kd-board" id="kd-board"></div>
      <div class="kd-melding" id="kd-melding"></div>
      <div class="kd-kb" id="kd-kb"></div>`;
    tekenBord();tekenHint();tekenToetsenbord();
    if(klaar)toonAfloop(false);
  }

  function tekenBord(){
    const n=LENGTES[gi], b=root.querySelector('#kd-board');
    b.style.setProperty('--n',n);
    let html='';
    for(let r=0;r<MAXPOG;r++){
      const gok=pogingen[r];
      const actief = !klaar && r===pogingen.length;
      const tekens = gok ? [...gok] : (actief ? [...huidig] : []);
      const fb = gok ? beoordeel(gok,doel.kana) : null;
      html+='<div class="kd-rij">';
      for(let c=0;c<n;c++){
        const t=tekens[c]||'';
        const cls = fb ? ' kd-'+fb[c] : (t?' kd-vol':'');
        html+=`<div class="kd-vak${cls}">${t}</div>`;
      }
      html+='</div>';
    }
    b.innerHTML=html;
  }
  function tekenHint(){
    const h=root.querySelector('#kd-hint');if(!h)return;
    const p=pogingen.length;
    if(klaar||p>=4) h.innerHTML=`💡 thema: <b>${doel.thema||'—'}</b> · betekenis: <b>${klaar||p>=5?(doel.betekenis||'—'):'???'}</b>`;
    else if(p>=2) h.innerHTML=`💡 thema: <b>${doel.thema||'—'}</b>`;
    else h.innerHTML=`💡 hints verschijnen na 2 pogingen`;
  }
  function tekenToetsenbord(){
    const kb=root.querySelector('#kd-kb');if(!kb)return;
    // alleen kana die in de kandidaatwoorden voorkomen
    const set=new Set();lijst.forEach(w=>[...w.kana].forEach(c=>set.add(c)));
    const tekens=[...set].sort();
    // status per teken uit eerdere pogingen
    const status={};
    pogingen.forEach(g=>{const fb=beoordeel(g,doel.kana);[...g].forEach((c,i)=>{
      const s=fb[i];
      if(s==='groen')status[c]='groen';
      else if(s==='geel'&&status[c]!=='groen')status[c]='geel';
      else if(!status[c])status[c]='grijs';
    });});
    let html='<div class="kd-keys">';
    tekens.forEach(c=>{html+=`<button class="kd-key ${status[c]?'kd-k-'+status[c]:''}" data-k="${c}">${c}</button>`;});
    html+='</div><div class="kd-acts"><button class="kd-act" id="kd-del">⌫ wis</button><button class="kd-act kd-enter" id="kd-ent">↵ raad</button></div>';
    kb.innerHTML=html;
    kb.querySelectorAll('.kd-key').forEach(b=>b.onclick=()=>typ(b.dataset.k));
    kb.querySelector('#kd-del').onclick=()=>{if(klaar)return;huidig=[...huidig].slice(0,-1).join('');tekenBord();};
    kb.querySelector('#kd-ent').onclick=raad;
  }
  function typ(c){
    if(klaar)return;
    const n=LENGTES[gi];
    if([...huidig].length>=n)return;
    huidig+=c;tekenBord();
  }
  function melding(t){const m=root.querySelector('#kd-melding');if(!m)return;m.textContent=t;m.classList.add('kd-toon');setTimeout(()=>m.classList.remove('kd-toon'),1600);}

  function raad(){
    if(klaar)return;
    const n=LENGTES[gi];
    if([...huidig].length!==n){melding(`Vul ${n} tekens in`);schud();return;}
    if(!lijst.some(w=>w.kana===huidig)){melding('Dit woord staat niet in je lijst');schud();return;}
    pogingen.push(huidig);
    const gewonnen = huidig===doel.kana;
    huidig='';
    tekenBord();tekenHint();tekenToetsenbord();
    if(gewonnen||pogingen.length>=MAXPOG)afronden(gewonnen);
  }
  function schud(){const b=root.querySelector('#kd-board');if(!b)return;b.classList.add('kd-schud');setTimeout(()=>b.classList.remove('kd-schud'),300);}

  function afronden(gewonnen){
    klaar=true;
    const reward = gewonnen ? COINS[LENGTES[gi]] : 0;
    LS.set(key(gi),{gewonnen,pogingen,coins:reward});
    if(gewonnen){try{ if(typeof window.wijsGachaMuntToe==='function') window.wijsGachaMuntToe(reward); }catch(e){console.warn('Munt kanadle mislukt:',e);}}
    if(aantalKlaar()===COUNT){
      const laatste=LS.get('kp-kanadle-last',null);
      if(laatste!==date){const y=new Date();y.setDate(y.getDate()-1);const yStr=`${y.getFullYear()}-${pad(y.getMonth()+1)}-${pad(y.getDate())}`;
        let st=LS.get('kp-kanadle-streak',0);st=(laatste===yStr)?st+1:1;LS.set('kp-kanadle-streak',st);LS.set('kp-kanadle-last',date);}
    }
    const sc=root.querySelector('#kd-streak');if(sc)sc.textContent=LS.get('kp-kanadle-streak',0);
    const pc=root.querySelector('#kd-prog');if(pc)pc.textContent=aantalKlaar();
    tekenHint();tekenPicker();
    if(gewonnen)feest(reward);
    setTimeout(()=>toonAfloop(true),gewonnen?700:200);
  }
  function toonAfloop(vers){
    const d=dat(gi)||{};const gewonnen=d.gewonnen;
    const alles=aantalKlaar()===COUNT, volgende=volgendeOpen(gi);
    const m=root.querySelector('#kd-melding');if(!m)return;
    m.classList.add('kd-toon');
    m.innerHTML=`<div class="kd-afloop ${gewonnen?'kd-ok':'kd-nok'}">
        ${gewonnen?`🎉 Geraden in ${(d.pogingen||[]).length} pogingen!${vers?` +🪙 ${COINS[LENGTES[gi]]}`:''}`:'😔 Niet geraden'}
        <div class="kd-antwoord">${doel.kana} <span>${doel.romaji||''}</span> — ${doel.betekenis||''}</div>
        ${alles?`<div class="kd-count">Beide klaar! Nieuw over <b id="kd-cd">–</b></div>`:(volgende!==null?`<button class="btn kd-next" id="kd-next">Volgende: ${LENGTES[volgende]} tekens →</button>`:'')}
        <button class="btn kd-b2" id="kd-share">📋 Deel resultaat</button>
      </div>`;
    const nb=root.querySelector('#kd-next');if(nb)nb.onclick=()=>{gi=volgende;laad(volgende);tekenPicker();};
    const sb=root.querySelector('#kd-share');if(sb)sb.onclick=deel;
    if(alles)tikCd();
  }
  function deel(){
    const em={groen:'🟩',geel:'🟨',grijs:'⬜'};
    let txt=`🈁 Kana Master · Kanadle\n${nlDate(date)}\n`;
    for(let i=0;i<COUNT;i++){
      const d=dat(i);
      txt+=`${LENGTES[i]} tekens: ${d?(d.gewonnen?`${(d.pogingen||[]).length}/${MAXPOG}`:`X/${MAXPOG}`):'–'}\n`;
      if(d&&d.pogingen){const rng=mulberry32(hashStr(date+'#kanadle#'+LENGTES[i]));const lst=lijstVoor(LENGTES[i]);const dl=lst[Math.floor(rng()*lst.length)];
        d.pogingen.forEach(g=>{txt+=beoordeel(g,dl.kana).map(s=>em[s]).join('')+'\n';});}
    }
    txt+=`🔥 Streak ${LS.get('kp-kanadle-streak',0)}`;
    if(navigator.clipboard)navigator.clipboard.writeText(txt);
    const b=root.querySelector('#kd-share');if(b){const o=b.textContent;b.textContent='✓ Gekopieerd!';setTimeout(()=>b.textContent=o,1500);}
  }
  function tikCd(){const el=root.querySelector('#kd-cd');if(!el)return;const upd=()=>{const now=new Date(),mid=new Date(now);mid.setHours(24,0,0,0);let s=Math.floor((mid-now)/1000);const h=s/3600|0;s%=3600;el.textContent=`${pad(h)}:${pad(s/60|0)}:${pad(s%60)}`;};upd();clearInterval(cdId);cdId=setInterval(upd,1000);}
  function feest(reward){const c=document.createElement('div');c.className='kd-coinpop';c.textContent=`+🪙${reward}`;root.appendChild(c);setTimeout(()=>c.remove(),1400);
    const em=['🌸','✨','🎉','🈁'];for(let i=0;i<12;i++){const s=document.createElement('div');s.className='kd-confetti';s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*0.3)+'s';root.appendChild(s);setTimeout(()=>s.remove(),1600);}}

  function injectStyle(){
    if(document.getElementById('kd-style'))return;
    const s=document.createElement('style');s.id='kd-style';s.textContent=`
      .kd-wrap{position:relative}
      .kd-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
      .kd-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
      .kd-date{font-size:13px;color:var(--muted)}
      .kd-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
      .kd-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
      .kd-picker{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
      .kd-tab{display:flex;flex-direction:column;align-items:center;gap:1px;padding:8px 4px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;cursor:pointer;font-family:var(--font-body);color:var(--text)}
      .kd-tab-on{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary) inset}
      .kd-tab-win{background:color-mix(in srgb,var(--success) 15%,var(--input-bg))}
      .kd-tab-lose{background:color-mix(in srgb,var(--danger) 10%,var(--input-bg))}
      .kd-tab-n{font-size:18px;line-height:1}.kd-tab-sz{font-size:11px;color:var(--muted);font-weight:700}
      .kd-tab-coin{font-size:11px;font-weight:700;color:var(--accent)}
      .kd-uitleg{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 8px}
      .kd-g{color:var(--matsuba)}.kd-y{color:var(--kincha)}
      .kd-hint{text-align:center;font-size:12.5px;color:var(--muted);background:var(--input-bg);border:1px solid var(--border);border-radius:10px;padding:6px;margin-bottom:10px}
      .kd-board{display:flex;flex-direction:column;gap:6px;align-items:center;margin-bottom:10px}
      .kd-rij{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:6px;width:100%;max-width:calc(var(--n) * 66px)}
      .kd-vak{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border:2px solid var(--border);border-radius:10px;background:var(--input-bg);font-family:var(--font-display);font-size:clamp(20px,7vw,30px);font-weight:800;color:var(--dark)}
      .kd-vol{border-color:var(--muted)}
      .kd-groen{background:var(--matsuba);border-color:var(--matsuba);color:#fff8ee}
      .kd-geel{background:var(--kincha);border-color:var(--kincha);color:#fff8ee}
      .kd-grijs{background:color-mix(in srgb,var(--sumi) 45%,var(--input-bg));border-color:transparent;color:#fff8ee}
      .kd-schud{animation:kd-shk .3s}@keyframes kd-shk{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
      .kd-melding{text-align:center;font-size:13px;font-weight:700;color:var(--muted);min-height:20px;opacity:0;transition:.2s}
      .kd-melding.kd-toon{opacity:1}
      .kd-kb{margin-top:10px}
      .kd-keys{display:flex;flex-wrap:wrap;gap:5px;justify-content:center}
      .kd-key{min-width:36px;padding:8px 4px;background:var(--input-bg);border:1px solid var(--border);border-radius:8px;font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--dark);cursor:pointer}
      .kd-key:active{background:var(--border)}
      .kd-k-groen{background:var(--matsuba);border-color:var(--matsuba);color:#fff8ee}
      .kd-k-geel{background:var(--kincha);border-color:var(--kincha);color:#fff8ee}
      .kd-k-grijs{background:color-mix(in srgb,var(--sumi) 35%,var(--input-bg));border-color:transparent;color:#fff8ee;opacity:.75}
      .kd-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
      .kd-act{padding:11px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-weight:800;font-family:var(--font-body);font-size:14px;color:var(--text);cursor:pointer}
      .kd-enter{background:var(--primary);color:#fff8ee;border-color:var(--primary)}
      .kd-afloop{text-align:center;padding:10px;border-radius:12px;font-weight:800;margin-top:6px}
      .kd-ok{background:color-mix(in srgb,var(--matsuba) 12%,var(--input-bg));border:1px solid var(--success);color:var(--success)}
      .kd-nok{background:color-mix(in srgb,var(--shu) 10%,var(--input-bg));border:1px solid var(--danger);color:var(--danger)}
      .kd-antwoord{font-family:var(--font-display);font-size:19px;color:var(--dark);margin:6px 0}
      .kd-antwoord span{font-size:13px;color:var(--muted);font-family:var(--font-body)}
      .kd-count{font-size:12.5px;color:var(--muted);font-weight:400;margin-top:4px}
      .kd-next{margin-top:8px}
      .kd-b2{background:var(--input-bg)!important;color:var(--text)!important;border:1px solid var(--border)!important;box-shadow:none!important;margin-top:8px!important}
      .kd-coinpop{position:absolute;top:35%;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;color:var(--accent);text-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;animation:kd-coin 1.4s ease-out forwards;z-index:60}
      @keyframes kd-coin{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1;transform:translate(-50%,-30px) scale(1)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
      .kd-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:kd-fall 1.5s ease-in forwards;z-index:50}
      @keyframes kd-fall{to{transform:translateY(480px) rotate(220deg);opacity:0}}
    `;
    document.head.appendChild(s);
  }

  window.KanaKanadle={start,beoordeel,lijstVoor};
  window.startKanadleInit=function(){(window.switchScreen||function(){})('screen-kanadle');const el=document.getElementById('kanadle-root');if(el)start(el);};
})();
