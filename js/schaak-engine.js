/* ============================================================
   Kana Master · Schaak (将棋ならぬチェス)
   Twee modi: partij tegen de computer (8 niveaus) en een
   openingstrainer met 32 openingen. Slepen én klikken, premoves,
   animaties, pijlen, evaluatiebalk, PGN, thema's.
   Blootgesteld: window.startSchaakInit(), window.KanaSchaak
   ============================================================ */
(function () {
  const S = window.Schaak, E = window.SchaakEngine, OPENINGEN = window.Openingen;
  const {P,N,B,R,Q,K,WIT,ZWART,soort,kleur,idx,rijVan,kolVan,naarVeld} = S;

  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},
            set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
  const pad=n=>String(n).padStart(2,'0');
  const fmtTijd=s=>`${Math.floor(s/60)}:${pad(Math.max(0,Math.floor(s%60)))}`;
  function vandaag(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}

  // ---------- stukken als SVG ----------
  // eigen stukontwerp: heldere silhouetten die ook klein leesbaar blijven
  const VORM={
    [P]:[{d:'M22.5 9.5a4.6 4.6 0 00-3.2 7.9c-2.3 1.3-3.8 3.7-3.8 6.4 0 1.9.8 3.7 2 5-3.3 1.6-6 5.3-6 10.2h23c0-4.9-2.7-8.6-6-10.2 1.2-1.3 2-3.1 2-5 0-2.7-1.5-5.1-3.8-6.4A4.6 4.6 0 0022.5 9.5z'},
         {d:'M10.5 36.5h24a2 2 0 012 2v2.5h-28V38.5a2 2 0 012-2z'}],
    [N]:[{d:'M13.8 37c0-8 1.8-12.6 5.9-16.2-2.2.3-4.2 1.4-5.9 3.3-1.9-2.6-1.3-6 1.6-9.1 2.1-2.2 4.6-4 7.1-5.3l.6-4.2 3.1 3.3c4.6 2 7.3 6.8 7.8 13.2.3 4 .3 9.9.3 15z'},
         {d:'M17.6 21.6a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0z',lijn:true},
         {d:'M25.6 12.8c2.2 1.8 3.7 4.2 4.5 7.2',dun:true},
         {d:'M23.4 15.4c1.6 1.4 2.7 3.1 3.3 5.2',dun:true},
         {d:'M10.5 36.5h24a2 2 0 012 2v2.5h-28V38.5a2 2 0 012-2z'}],
    [B]:[{d:'M22.5 6a2.4 2.4 0 100 4.8 2.4 2.4 0 000-4.8z'},
         {d:'M22.5 11.2c5.6 3.2 9 8.4 9 13.4 0 4-3.8 6.4-9 6.4s-9-2.4-9-6.4c0-5 3.4-10.2 9-13.4z'},
         {d:'M23.8 15.5l3.6 5.4',dun:true},
         {d:'M13.8 31h17.4v3H13.8z'},
         {d:'M10.5 36.5h24a2 2 0 012 2v2.5h-28V38.5a2 2 0 012-2z'}],
    [R]:[{d:'M11 9h3v3h2.6V9h3.2v3h2.6V9h3.2v3h2.6V9h3.4v8H11z'},
         {d:'M13.2 18.5h18.6v2.6H13.2z'},
         {d:'M15 21.6h15v11.4H15z'},
         {d:'M12 33.4h21v3.1H12z'},
         {d:'M10.5 36.5h24a2 2 0 012 2v2.5h-28V38.5a2 2 0 012-2z'}],
    [Q]:[{d:'M8.6 25.8L11.4 13l4.4 9.2L19.2 10l3.3 10.4L25.8 10l3.4 12.2L33.6 13l2.8 12.8z'},
         {d:'M9 26c5.4-1.8 22.6-1.8 28 0l-2.2 8.4H11.2z'},
         {d:'M12.6 29.6h19.8',dun:true},
         {d:'M11 34.4h23v2.3H11z'},
         {d:'M10.5 36.5h24a2 2 0 012 2v2.5h-28V38.5a2 2 0 012-2z'},
         {c:[11.4,11.6],r:2.1},{c:[15.8,8.8],r:2.1},{c:[22.5,7.6],r:2.3},{c:[29.2,8.8],r:2.1},{c:[33.6,11.6],r:2.1}],
    [K]:[{d:'M21.1 3.8h2.8v3.1H27v2.8h-3.1v3.4h-2.8V9.7H18V6.9h3.1z'},
         {d:'M22.5 13.2c-3.4 0-5.8 2.2-5.8 5.2 0 3.2 3 6.4 5.8 9.4 2.8-3 5.8-6.2 5.8-9.4 0-3-2.4-5.2-5.8-5.2z'},
         {d:'M11.2 36.4c0-6.2 3.2-10.6 7.6-12.6 2.4-1.1 5-1.1 7.4 0 4.4 2 7.6 6.4 7.6 12.6z'},
         {d:'M10.5 36.5h24a2 2 0 012 2v2.5h-28V38.5a2 2 0 012-2z'}]
  };
  function stukSvg(p,maat){
    const s=soort(p), wit=kleur(p)===WIT;
    const vul  = wit ? '#faf6ec' : '#2f261d';
    const lijn = wit ? '#43372a' : '#0d0a07';
    const delen=VORM[s].map(o=>{
      if(o.c)return `<circle cx="${o.c[0]}" cy="${o.c[1]}" r="${o.r}" fill="${vul}" stroke="${lijn}" stroke-width="1.5"/>`;
      if(o.lijn)return `<path d="${o.d}" fill="${lijn}" stroke="${lijn}" stroke-width="1"/>`;
      if(o.dun)return `<path d="${o.d}" fill="none" stroke="${lijn}" stroke-width="1.3" stroke-linecap="round"/>`;
      return `<path d="${o.d}" fill="${vul}" stroke="${lijn}" stroke-width="1.5" stroke-linejoin="round"/>`;
    }).join('');
    return `<svg viewBox="0 0 45 45" width="${maat}" height="${maat}" class="ch-svg">
      <ellipse cx="22.5" cy="40.4" rx="12.6" ry="1.9" fill="rgba(0,0,0,.16)"/>
      ${delen}
    </svg>`;
  }

  const THEMAS={
    washi:{naam:'Washi',  licht:'#efe4cd', donker:'#b08d63', rand:'#3a2f24'},
    sumi: {naam:'Sumi',   licht:'#dcd6c8', donker:'#5d5a54', rand:'#241f1a'},
    ai:   {naam:'Ai',     licht:'#dde6ec', donker:'#4d7793', rand:'#22323d'},
    matcha:{naam:'Matcha',licht:'#e5ead3', donker:'#6d8a5a', rand:'#2c3a26'},
    sakura:{naam:'Sakura',licht:'#f6e3e7', donker:'#c07f93', rand:'#463037'}
  };

  // ---------- status ----------
  let root, modus='menu', st, mijnKleur=WIT, niveau=3, bordOm=false;
  let gekozen=-1, legaalCache=[], laatsteZet=null, premove=null, animBezig=false;
  let opties, statistiek, pijlen=[], denk=false, promoWacht=null;
  let evalWaarde=0, klok=null, klokId=null, historie=[], huidigePly=0;
  let trainer=null, sleep=null, hints=0;
  let idKaart=new Int32Array(128), idTeller=1;

  const standaardOpties=()=>({thema:'washi',legaleZetten:true,coordinaten:true,premoves:true,
    animaties:true,geluid:true,evalbalk:true,klokAan:false,klokMin:10,autoDame:false,bevestig:false});

  function start(container){
    root=container;
    opties=Object.assign(standaardOpties(),LS.get('schaak-opties',{}));
    statistiek=LS.get('schaak-stats',{gespeeld:0,gewonnen:0,remise:0,verloren:0,openingen:{}});
    modus='menu';renderMenu();
  }

  // ---------- menu ----------
  function renderMenu(){
    stopKlok();
    const st2=statistiek;
    const openGedaan=Object.keys(st2.openingen||{}).length;
    root.innerHTML=`
      <div class="ch-wrap">
        <div class="ch-head"><div><div class="ch-title">♞ Schaak</div><div class="ch-sub">speel tegen de computer of oefen openingen</div></div></div>
        <div class="ch-kaarten">
          <button class="ch-kaart" id="ch-partij">
            <span class="ch-k-ico">⚔️</span>
            <span class="ch-k-naam">Partij spelen</span>
            <span class="ch-k-uit">Acht niveaus, van beginner tot pittig. Met hints, terugnemen en analyse.</span>
          </button>
          <button class="ch-kaart" id="ch-trainer">
            <span class="ch-k-ico">📖</span>
            <span class="ch-k-naam">Openingen oefenen</span>
            <span class="ch-k-uit">${OPENINGEN.length} openingen met uitleg. Speel de juiste zetten en krijg direct feedback.</span>
          </button>
          <button class="ch-kaart" id="ch-puzzel">
            <span class="ch-k-ico">🧩</span>
            <span class="ch-k-naam">Vrij bord</span>
            <span class="ch-k-uit">Stel zelf een stelling op of speel tegen jezelf. Handig om iets na te spelen.</span>
          </button>
        </div>
        <div class="ch-statblok">
          <div><span>Gespeeld</span><b>${st2.gespeeld||0}</b></div>
          <div><span>Gewonnen</span><b>${st2.gewonnen||0}</b></div>
          <div><span>Remise</span><b>${st2.remise||0}</b></div>
          <div><span>Openingen</span><b>${openGedaan}/${OPENINGEN.length}</b></div>
        </div>
        <button class="btn ch-b2" id="ch-inst">⚙️ Instellingen</button>
        <button class="btn" id="ch-terug" style="background:var(--muted);margin-top:8px;">← Menu</button>
      </div>`;
    injectStijl();
    root.querySelector('#ch-partij').onclick=renderPartijOpzet;
    root.querySelector('#ch-trainer').onclick=renderTrainerKeuze;
    root.querySelector('#ch-puzzel').onclick=()=>startPartij({vrij:true});
    root.querySelector('#ch-inst').onclick=renderInstellingen;
    root.querySelector('#ch-terug').onclick=()=>{stopKlok();(window.switchScreen||function(){})('screen-menu');};
  }

  function renderPartijOpzet(){
    root.innerHTML=`
      <div class="ch-wrap">
        <div class="ch-head"><div><div class="ch-title">⚔️ Nieuwe partij</div><div class="ch-sub">kies je kleur en tegenstander</div></div></div>
        <div class="ch-sec">Jouw kleur</div>
        <div class="ch-keuze" id="ch-kleur">
          <button class="ch-opt ch-opt-on" data-k="wit">♔ Wit</button>
          <button class="ch-opt" data-k="zwart">♚ Zwart</button>
          <button class="ch-opt" data-k="random">🎲 Willekeurig</button>
        </div>
        <div class="ch-sec">Niveau</div>
        <div class="ch-niveaus" id="ch-niv"></div>
        <div class="ch-nivuit" id="ch-nivuit"></div>
        <div class="ch-sec">Bedenktijd</div>
        <div class="ch-keuze" id="ch-klok">
          <button class="ch-opt ch-opt-on" data-t="0">∞ Geen</button>
          <button class="ch-opt" data-t="5">5 min</button>
          <button class="ch-opt" data-t="10">10 min</button>
          <button class="ch-opt" data-t="30">30 min</button>
        </div>
        <button class="btn ch-start" id="ch-go">▶ Beginnen</button>
        <button class="btn ch-b2" id="ch-back">← Terug</button>
      </div>`;
    injectStijl();
    let kleurKeuze='wit', klokMin=0;
    const nivWrap=root.querySelector('#ch-niv');
    const NIVNAAM=['Beginner','Leerling','Clubspeler','Gevorderd','Sterk','Zeer sterk','Meester','Maximaal'];
    const NIVUIT=['Speelt vaak mis en geeft stukken weg — ideaal om te leren.',
      'Ziet eenvoudige slagen, maar mist tactiek.',
      'Rekent twee zetten vooruit en straft grove fouten af.',
      'Solide clubniveau: ziet vorkjes en spiesen.',
      'Rekent diep, moeilijk te verslaan zonder plan.',
      'Straft elke onnauwkeurigheid af.',
      'Zeer sterk, denkt langer na.',
      'Maximale sterkte — kan een paar seconden denken.'];
    nivWrap.innerHTML=[1,2,3,4,5,6,7,8].map(n=>`<button class="ch-niv${n===niveau?' ch-niv-on':''}" data-n="${n}">${n}</button>`).join('');
    const toonNiv=()=>{root.querySelector('#ch-nivuit').innerHTML=`<b>${NIVNAAM[niveau-1]}</b> — ${NIVUIT[niveau-1]}`;};
    toonNiv();
    nivWrap.querySelectorAll('.ch-niv').forEach(b=>b.onclick=()=>{niveau=+b.dataset.n;
      nivWrap.querySelectorAll('.ch-niv').forEach(x=>x.classList.toggle('ch-niv-on',+x.dataset.n===niveau));toonNiv();});
    root.querySelectorAll('#ch-kleur .ch-opt').forEach(b=>b.onclick=()=>{
      kleurKeuze=b.dataset.k;root.querySelectorAll('#ch-kleur .ch-opt').forEach(x=>x.classList.toggle('ch-opt-on',x===b));});
    root.querySelectorAll('#ch-klok .ch-opt').forEach(b=>b.onclick=()=>{
      klokMin=+b.dataset.t;root.querySelectorAll('#ch-klok .ch-opt').forEach(x=>x.classList.toggle('ch-opt-on',x===b));});
    root.querySelector('#ch-go').onclick=()=>{
      const k = kleurKeuze==='random' ? (Math.random()<0.5?WIT:ZWART) : (kleurKeuze==='wit'?WIT:ZWART);
      startPartij({kleur:k,klokMin});
    };
    root.querySelector('#ch-back').onclick=renderMenu;
  }

  // ---------- partij ----------
  function startPartij(cfg){
    st=S.laadFen(S.nieuwBord(),S.START_FEN);
    mijnKleur = cfg.vrij ? null : (cfg.kleur||WIT);
    bordOm = mijnKleur===ZWART;
    gekozen=-1;laatsteZet=null;premove=null;pijlen=[];historie=[];huidigePly=0;evalWaarde=0;hints=0;herbouwIds();
    modus = cfg.vrij ? 'vrij' : 'partij';
    trainer=null;
    klok = (cfg.klokMin&&cfg.klokMin>0) ? {wit:cfg.klokMin*60,zwart:cfg.klokMin*60,loopt:false} : null;
    renderBord();
    if(klok)startKlok();
    if(mijnKleur===ZWART)setTimeout(computerZet,420);
  }

  function renderBord(){
    const vrij=modus==='vrij', train=modus==='trainer';
    root.innerHTML=`
      <div class="ch-wrap ch-spel">
        <div class="ch-balk">
          <button class="ch-mini" id="ch-menu">←</button>
          <div class="ch-titelmini">${train?trainer.op.naam:(vrij?'Vrij bord':'Partij · niveau '+niveau)}</div>
          <button class="ch-mini" id="ch-flip">⇅</button>
        </div>
        <div class="ch-layout">
          <div class="ch-kol-bord">
            ${train?`<div class="ch-trainkop" id="ch-trainkop"></div>`:''}
            <div class="ch-spelerbalk" id="ch-boven"></div>
            <div class="ch-bordzone">
              ${opties.evalbalk&&!train?'<div class="ch-evalzuil"><div class="ch-evalbalk"><div class="ch-evalvul" id="ch-evalvul"></div></div><span class="ch-evalcijfer" id="ch-evalcijfer">0.0</span></div>':''}
              <div class="ch-bordwrap">
                <div class="ch-bord" id="ch-bord"></div>
                <svg class="ch-pijlen" id="ch-pijlen" viewBox="0 0 8 8"></svg>
                <div class="ch-melding" id="ch-melding"></div>
              </div>
            </div>
            <div class="ch-spelerbalk" id="ch-onder"></div>
          </div>
          <div class="ch-kol-zij">
            <div class="ch-statusregel" id="ch-status"></div>
            <div class="ch-knoppen">
              ${train?`
                <button class="ch-actie" id="ch-hint">💡 Hint<span class="ch-teller" id="ch-hintteller"></span></button>
                <button class="ch-actie" id="ch-terugzet">↶ Terug</button>
                <button class="ch-actie" id="ch-opnieuw">↺ Opnieuw</button>
                <button class="ch-actie" id="ch-volgende">⏭ Volgende</button>`
              :`
                <button class="ch-actie" id="ch-terugzet">↶ Terug</button>
                <button class="ch-actie" id="ch-hint">💡 Hint<span class="ch-teller" id="ch-hintteller"></span></button>
                <button class="ch-actie" id="ch-nieuw">↺ Nieuw</button>
                <button class="ch-actie" id="${vrij?'ch-fen':'ch-pgn'}">${vrij?'⛭ FEN':'📋 PGN'}</button>`}
            </div>
            <div class="ch-zetlijst" id="ch-zetlijst"></div>
          </div>
        </div>
      </div>`;
    injectStijl();
    bouwVelden();
    root.querySelector('#ch-menu').onclick=()=>{stopKlok();modus==='trainer'?renderTrainerKeuze():renderMenu();};
    root.querySelector('#ch-flip').onclick=()=>{bordOm=!bordOm;tekenAlles();};
    const h=root.querySelector('#ch-hint');if(h)h.onclick=geefHint;
    const t=root.querySelector('#ch-terugzet');if(t)t.onclick=neemTerug;
    const nw=root.querySelector('#ch-nieuw');if(nw)nw.onclick=()=>modus==='vrij'?startPartij({vrij:true}):renderPartijOpzet();
    const pg=root.querySelector('#ch-pgn');if(pg)pg.onclick=kopieerPgn;
    const fn=root.querySelector('#ch-fen');if(fn)fn.onclick=vraagFen;
    const op=root.querySelector('#ch-opnieuw');if(op)op.onclick=()=>startTrainer(trainer.op);
    const vo=root.querySelector('#ch-volgende');if(vo)vo.onclick=volgendeOpening;
    werkHintTellerBij();
    tekenAlles();
  }
  function werkHintTellerBij(){
    const el=root.querySelector('#ch-hintteller');if(!el)return;
    const n = modus==='trainer' ? (trainer?trainer.hints:0) : hints;
    el.textContent = n>0 ? ' · '+n : '';
    el.classList.toggle('ch-teller-aan',n>0);
  }

  function bouwVelden(){
    const b=root.querySelector('#ch-bord');
    let html='';
    for(let i=0;i<64;i++)html+=`<div class="ch-veld" data-i="${i}"></div>`;
    html+='<div class="ch-stukken" id="ch-stukken"></div>';
    b.innerHTML=html;
    bindInteractie(b);
  }

  const zichtIdx = (kol,rij) => bordOm ? (7-rij)*8+(7-kol) : rij*8+kol;
  const zichtNaar0x88 = v => {
    const r=Math.floor(v/8), k=v%8;
    return bordOm ? idx(7-k,7-r) : idx(k,r);
  };
  const veld0x88NaarZicht = i => zichtIdx(kolVan(i),rijVan(i));

  function tekenAlles(){
    if(modus==='trainer'&&trainer)tekenTrainerKop();
    tekenVelden();
    tekenStukken();
    tekenSpelerbalken();
    tekenStatus();
    tekenZetlijst();
    tekenPijlen();
    werkEvalBij();
  }

  function tekenVelden(){
    const th=THEMAS[opties.thema]||THEMAS.washi;
    const bord=root.querySelector('#ch-bord');
    if(!bord)return;
    bord.style.setProperty('--licht',th.licht);
    bord.style.setProperty('--donker',th.donker);
    bord.style.setProperty('--bordrand',th.rand);
    const inSchaak=S.schaak(st,st.aanZet);
    const koningVeld=inSchaak?st.koning[st.aanZet]:-1;
    root.querySelectorAll('.ch-veld').forEach(el=>{
      const v=+el.dataset.i, i=zichtNaar0x88(v);
      const r=Math.floor(v/8), k=v%8;
      el.className='ch-veld '+((r+k)%2?'ch-donker':'ch-licht');
      if(laatsteZet&&(i===laatsteZet.van||i===laatsteZet.naar))el.classList.add('ch-laatste');
      if(i===gekozen)el.classList.add('ch-gekozen');
      if(i===koningVeld)el.classList.add('ch-schaak');
      if(premove&&(i===premove.van||i===premove.naar))el.classList.add('ch-premove');
      if(opties.legaleZetten&&gekozen>=0&&legaalCache.some(z=>z.naar===i))
        el.classList.add(st.bord[i]||legaalCache.find(z=>z.naar===i).ep ? 'ch-slagbaar' : 'ch-mogelijk');
      el.innerHTML='';
      if(opties.coordinaten){
        const echteK=bordOm?7-k:k, echteR=bordOm?7-r:r;
        if(r===7)el.innerHTML+=`<span class="ch-coordk">${'abcdefgh'[echteK]}</span>`;
        if(k===0)el.innerHTML+=`<span class="ch-coordr">${8-echteR}</span>`;
      }
    });
  }

  // elk stuk krijgt een id dat zetten overleeft; daardoor blijft het DOM-element
  // bestaan en animeert de CSS-transitie de verplaatsing werkelijk
  function herbouwIds(){
    idKaart=new Int32Array(128);idTeller=1;
    for(let r=0;r<8;r++)for(let k=0;k<8;k++){const i=idx(k,r);if(st.bord[i])idKaart[i]=idTeller++;}
  }
  function verhuisIds(z){
    const geslagenVeld = z.ep ? z.naar + (kleur(st.bord[z.naar])===WIT?16:-16) : z.naar;
    if(z.ep)idKaart[geslagenVeld]=0;
    idKaart[z.naar]=idKaart[z.van]||idTeller++;
    idKaart[z.van]=0;
    if(z.rokade==='K'){idKaart[z.naar-1]=idKaart[z.naar+1];idKaart[z.naar+1]=0;}
    if(z.rokade==='Q'){idKaart[z.naar+1]=idKaart[z.naar-2];idKaart[z.naar-2]=0;}
  }
  function tekenStukken(){
    const laag=root.querySelector('#ch-stukken');
    if(!laag)return;
    const bestaand=new Map();
    laag.querySelectorAll('.ch-stuk').forEach(el=>bestaand.set(+el.dataset.id,el));
    const behouden=new Set();
    for(let r=0;r<8;r++)for(let k=0;k<8;k++){
      const i=idx(k,r), p=st.bord[i];
      if(!p)continue;
      if(!idKaart[i])idKaart[i]=idTeller++;
      const id=idKaart[i];
      const v=veld0x88NaarZicht(i);
      const transform=`translate(${(v%8)*100}%, ${Math.floor(v/8)*100}%)`;
      let el=bestaand.get(id);
      if(el){
        if(el.dataset.stuk!==String(p)){el.innerHTML=stukSvg(p,'100%');el.dataset.stuk=String(p);}
        if(!(sleep&&sleep.van===i))el.style.transform=transform;
      } else {
        el=document.createElement('div');
        el.className='ch-stuk';
        el.dataset.id=String(id);el.dataset.stuk=String(p);
        el.style.transform=transform;
        el.innerHTML=stukSvg(p,'100%');
        laag.appendChild(el);
      }
      el.dataset.veld=String(i);
      el.classList.toggle('ch-sleept',!!(sleep&&sleep.van===i));
      behouden.add(el);
    }
    laag.querySelectorAll('.ch-stuk').forEach(el=>{
      if(behouden.has(el))return;
      el.classList.add('ch-weg');
      setTimeout(()=>el.remove(),180);
    });
  }

  function tekenSpelerbalken(){
    const boven=root.querySelector('#ch-boven'), onder=root.querySelector('#ch-onder');
    if(!boven||!onder)return;
    const bovenKleur = bordOm?WIT:ZWART, onderKleur = bordOm?ZWART:WIT;
    const geslagen=telGeslagen();
    const maak=(kl)=>{
      const ik = mijnKleur===kl;
      const naam = modus==='vrij' ? (kl===WIT?'Wit':'Zwart')
                 : (modus==='trainer' ? (kl===WIT?'Wit':'Zwart')
                 : (ik?'Jij':'Computer (niveau '+niveau+')'));
      const bal=geslagen[kl];
      const klokTxt = klok ? `<span class="ch-klok${st.aanZet===kl?' ch-klok-actief':''}">${fmtTijd(kl===WIT?klok.wit:klok.zwart)}</span>` : '';
      return `<div class="ch-speler${st.aanZet===kl?' ch-aanzet':''}">
        <span class="ch-sp-ico">${kl===WIT?'♔':'♚'}</span>
        <span class="ch-sp-naam">${naam}</span>
        <span class="ch-sp-buit">${bal.lijst}${bal.plus>0?`<b>+${bal.plus}</b>`:''}</span>
        ${klokTxt}</div>`;
    };
    boven.innerHTML=maak(bovenKleur);
    onder.innerHTML=maak(onderKleur);
  }

  function telGeslagen(){
    const start={[P]:8,[N]:2,[B]:2,[R]:2,[Q]:1};
    const aanwezig={[WIT]:{},[ZWART]:{}};
    for(let r=0;r<8;r++)for(let k=0;k<8;k++){
      const p=st.bord[idx(k,r)];if(!p)continue;
      const kl=kleur(p),s=soort(p);
      aanwezig[kl][s]=(aanwezig[kl][s]||0)+1;
    }
    const sym={[P]:'♟',[N]:'♞',[B]:'♝',[R]:'♜',[Q]:'♛'};
    const waarde={[P]:1,[N]:3,[B]:3,[R]:5,[Q]:9};
    const uit={};
    for(const kl of [WIT,ZWART]){
      const tegen = kl===WIT?ZWART:WIT;
      let lijst='',score=0;
      for(const s of [Q,R,B,N,P]){
        const mist=(start[s]||0)-(aanwezig[tegen][s]||0);
        for(let n=0;n<mist;n++)lijst+=sym[s];
        score+=mist*waarde[s];
      }
      uit[kl]={lijst,score};
    }
    uit[WIT].plus=Math.max(0,uit[WIT].score-uit[ZWART].score);
    uit[ZWART].plus=Math.max(0,uit[ZWART].score-uit[WIT].score);
    return uit;
  }

  function tekenStatus(){
    const el=root.querySelector('#ch-status');if(!el)return;
    if(modus==='trainer')return tekenTrainerStatus();
    const toestand=S.status(st);
    let txt='';
    if(toestand==='mat')txt=`Schaakmat — ${st.aanZet===WIT?'zwart':'wit'} wint`;
    else if(toestand==='pat')txt='Pat — remise';
    else if(toestand==='50zetten')txt='Remise volgens de 50-zettenregel';
    else if(toestand==='materiaal')txt='Remise: onvoldoende materiaal';
    else if(denk)txt='De computer denkt na…';
    else if(toestand==='schaak')txt='Schaak!';
    else txt = st.aanZet===WIT?'Wit aan zet':'Zwart aan zet';
    if(premove)txt+=' · premove klaar';
    el.textContent=txt;
  }

  let evalTimer=null;
  function herberekenEval(){
    if(!opties.evalbalk||modus==='trainer')return;
    clearTimeout(evalTimer);
    evalTimer=setTimeout(()=>{
      try{evalWaarde=E.beoordeel(st,2);}catch(e){}
      werkEvalBij();
    },90);
  }
  function werkEvalBij(){
    if(!opties.evalbalk||modus==='trainer')return;
    const vul=root.querySelector('#ch-evalvul'), cij=root.querySelector('#ch-evalcijfer');
    if(!vul)return;
    const e=Math.max(-8,Math.min(8,evalWaarde));
    const pct=50+(e/8)*50;
    vul.style.height=pct+'%';
    cij.textContent=(evalWaarde>0?'+':'')+evalWaarde.toFixed(1);
  }

  function tekenZetlijst(){
    const el=root.querySelector('#ch-zetlijst');if(!el)return;
    if(!historie.length){el.innerHTML='<span class="ch-zl-leeg">Nog geen zetten</span>';return;}
    let html='';
    for(let i=0;i<historie.length;i+=2){
      const nr=i/2+1;
      html+=`<div class="ch-zl-rij"><span class="ch-zl-nr">${nr}.</span>`;
      html+=`<button class="ch-zl-zet${huidigePly===i+1?' ch-zl-nu':''}" data-p="${i+1}">${historie[i].san}</button>`;
      html+= historie[i+1]
        ? `<button class="ch-zl-zet${huidigePly===i+2?' ch-zl-nu':''}" data-p="${i+2}">${historie[i+1].san}</button>`
        : '<span class="ch-zl-leegvak"></span>';
      html+='</div>';
    }
    el.innerHTML=html;
    el.querySelectorAll('.ch-zl-zet').forEach(b=>b.onclick=()=>spoelNaar(+b.dataset.p));
    el.scrollLeft=el.scrollWidth;el.scrollTop=el.scrollHeight;
  }
  function spoelNaar(ply){
    if(ply>=historie.length)return;
    while(historie.length>ply){S.neemTerug(st);historie.pop();}
    herbouwIds();
    huidigePly=historie.length;
    laatsteZet=historie.length?historie[historie.length-1].zet:null;
    gekozen=-1;premove=null;pijlen=[];
    tekenAlles();
    if(modus==='trainer'&&trainer){trainer.index=historie.length;trainer.klaar=false;tekenTrainerKop();}
  }

  // ---------- interactie: klik + slepen ----------
  function bindInteractie(bord){
    const positieVanEvent=e=>{
      const rect=bord.getBoundingClientRect();
      const x=(e.clientX-rect.left)/rect.width*8, y=(e.clientY-rect.top)/rect.height*8;
      if(x<0||x>=8||y<0||y>=8)return null;
      return {v:Math.floor(y)*8+Math.floor(x), px:x, py:y, rect};
    };
    bord.addEventListener('pointerdown',e=>{
      if(e.button===2)return;
      const pos=positieVanEvent(e);if(!pos)return;
      const i=zichtNaar0x88(pos.v);
      const p=st.bord[i];
      if(p && magSpelen(kleur(p))){
        e.preventDefault();
        bord.setPointerCapture&&bord.setPointerCapture(e.pointerId);
        sleep={van:i,startX:e.clientX,startY:e.clientY,bewogen:false,rect:pos.rect};
        gekozen=i;legaalCache=zettenVan(i);
        tekenVelden();tekenStukken();
      } else if(gekozen>=0){
        e.preventDefault();
        probeerZet(gekozen,i);
      }
    });
    bord.addEventListener('pointermove',e=>{
      if(!sleep)return;
      const dx=e.clientX-sleep.startX, dy=e.clientY-sleep.startY;
      if(!sleep.bewogen && Math.abs(dx)+Math.abs(dy)<6)return;
      sleep.bewogen=true;
      const el=root.querySelector(`.ch-stuk[data-veld="${sleep.van}"]`);
      if(el){
        const v=veld0x88NaarZicht(sleep.van);
        el.classList.add('ch-sleept');
        el.style.transform=`translate(${(v%8)*100}%, ${Math.floor(v/8)*100}%) translate(${dx}px, ${dy}px) scale(1.12)`;
      }
      // hoverveld markeren
      const rect=bord.getBoundingClientRect();
      const hx=Math.floor((e.clientX-rect.left)/rect.width*8), hy=Math.floor((e.clientY-rect.top)/rect.height*8);
      root.querySelectorAll('.ch-veld').forEach(c=>c.classList.remove('ch-hover'));
      if(hx>=0&&hx<8&&hy>=0&&hy<8){
        const c=root.querySelector(`.ch-veld[data-i="${hy*8+hx}"]`);
        if(c)c.classList.add('ch-hover');
      }
    });
    const eindig=e=>{
      if(!sleep)return;
      const s=sleep;sleep=null;
      root.querySelectorAll('.ch-veld').forEach(c=>c.classList.remove('ch-hover'));
      if(!s.bewogen){tekenStukken();return;}          // gewone klik: selectie blijft staan
      const rect=bord.getBoundingClientRect();
      const x=Math.floor((e.clientX-rect.left)/rect.width*8), y=Math.floor((e.clientY-rect.top)/rect.height*8);
      if(x<0||x>=8||y<0||y>=8){gekozen=-1;tekenAlles();return;}
      probeerZet(s.van, zichtNaar0x88(y*8+x), true);
    };
    bord.addEventListener('pointerup',eindig);
    bord.addEventListener('pointercancel',()=>{sleep=null;tekenAlles();});

    // pijlen met rechtermuisknop
    let pijlStart=null;
    bord.addEventListener('contextmenu',e=>e.preventDefault());
    bord.addEventListener('mousedown',e=>{
      if(e.button!==2)return;
      const pos=positieVanEvent(e);if(!pos)return;
      pijlStart=pos.v;
    });
    bord.addEventListener('mouseup',e=>{
      if(e.button!==2||pijlStart===null)return;
      const pos=positieVanEvent(e);
      if(pos){
        if(pos.v===pijlStart){
          const bestaat=pijlen.findIndex(a=>a.type==='cirkel'&&a.van===pos.v);
          if(bestaat>=0)pijlen.splice(bestaat,1);else pijlen.push({type:'cirkel',van:pos.v});
        } else {
          const bestaat=pijlen.findIndex(a=>a.type==='pijl'&&a.van===pijlStart&&a.naar===pos.v);
          if(bestaat>=0)pijlen.splice(bestaat,1);else pijlen.push({type:'pijl',van:pijlStart,naar:pos.v});
        }
        tekenPijlen();
      }
      pijlStart=null;
    });
  }

  const magSpelen=kl=>{
    if(modus==='vrij')return true;
    if(modus==='trainer')return kl===trainer.speler && !trainer.klaar;
    if(kl!==mijnKleur)return false;
    return st.aanZet===mijnKleur || opties.premoves;   // premove tijdens computerbeurt
  };
  function zettenVan(i){
    const alle=S.legaleZetten(st);
    if(st.bord[i]&&kleur(st.bord[i])===st.aanZet)return alle.filter(z=>z.van===i);
    return [];
  }

  function probeerZet(van,naar,viaSleep){
    if(van===naar){gekozen=-1;tekenAlles();return;}
    const eigen=st.bord[naar]&&kleur(st.bord[naar])===kleur(st.bord[van]||0);
    // premove: niet aan zet
    if(modus==='partij'&&st.aanZet!==mijnKleur){
      if(opties.premoves&&st.bord[van]&&kleur(st.bord[van])===mijnKleur){
        premove={van,naar};gekozen=-1;tekenAlles();
        return;
      }
      gekozen=-1;tekenAlles();return;
    }
    if(eigen){gekozen=naar;legaalCache=zettenVan(naar);tekenAlles();return;}
    const kand=S.legaleZetten(st).filter(z=>z.van===van&&z.naar===naar);
    if(!kand.length){
      if(!viaSleep)flits();
      gekozen=-1;tekenAlles();return;
    }
    if(kand.length>1&&kand[0].promo){
      if(opties.autoDame){voerUit(kand.find(z=>z.promo===Q)||kand[0]);return;}
      toonPromotie(kand,naar);return;
    }
    voerUit(kand[0]);
  }

  function toonPromotie(kand,naar){
    promoWacht=kand;
    const kl=st.aanZet;
    const wrap=document.createElement('div');
    wrap.className='ch-promo';
    wrap.innerHTML=`<div class="ch-promo-kaart"><div class="ch-promo-titel">Promoveren tot</div><div class="ch-promo-rij">
      ${[Q,R,B,N].map(s=>`<button class="ch-promo-knop" data-s="${s}">${stukSvg(kl|s,44)}</button>`).join('')}
    </div></div>`;
    root.querySelector('.ch-bordwrap').appendChild(wrap);
    wrap.querySelectorAll('.ch-promo-knop').forEach(b=>b.onclick=()=>{
      const s=+b.dataset.s;
      const z=promoWacht.find(x=>x.promo===s);
      wrap.remove();promoWacht=null;
      if(z)voerUit(z);
    });
  }

  function voerUit(z){
    const san=S.naarSan(st,z);
    const slaat=!!(z.slag||z.ep);
    verhuisIds(z);
    S.doeZet(st,z);
    historie.push({san,zet:z,fen:S.naarFen(st)});
    huidigePly=historie.length;
    laatsteZet=z;gekozen=-1;legaalCache=[];pijlen=[];
    piep(slaat?'slag':'zet');
    herberekenEval();
    animeer(z);
    tekenAlles();
    if(klok)klok.loopt=true;
    if(modus==='trainer'){trainerNaZet(z,san);return;}
    const toestand=S.status(st);
    if(toestand==='mat'||toestand==='pat'||toestand==='50zetten'||toestand==='materiaal'){
      einde(toestand);return;
    }
    if(modus==='partij'&&st.aanZet!==mijnKleur)setTimeout(computerZet,260);
  }

  function animeer(z){
    if(!opties.animaties)return;
    const el=root.querySelector(`.ch-stuk[data-veld="${z.naar}"]`);
    if(el){el.classList.add('ch-net');setTimeout(()=>el&&el.classList.remove('ch-net'),240);}
  }
  function flits(){
    const b=root.querySelector('#ch-bord');if(!b)return;
    b.classList.add('ch-schud');setTimeout(()=>b.classList.remove('ch-schud'),260);
  }

  // ---- Denktank: de engine rekent in een Web Worker, zodat het bord soepel blijft ----
  const Denker=(function(){
    let worker=null, gestart=false, stuk=false, teller=0;
    const wacht=new Map();

    function bron(){
      const pak=id=>{const e=document.getElementById(id);return e?e.textContent:null;};
      const kern=pak('chess-core'), motor=pak('chess-engine');
      // De engine staat in losse bestanden (js/): de worker laadt ze zelf met importScripts.
      const url=f=>JSON.stringify(new URL('js/'+f+'.js?v='+(window.APP_VERSIE||''),location.href).href);
      const code=(kern&&motor)?kern+'\n'+motor:'importScripts('+url('chess-core')+','+url('chess-engine')+');';
      // in een Worker bestaat 'window' niet; de twee bestanden verwachten hem wel
      return 'var window=self;\n'+code+'\n'+
        'onmessage=function(ev){var d=ev.data,S=self.Schaak,E=self.SchaakEngine;try{'+
        'var st=S.nieuwBord();S.laadFen(st,d.fen);'+
        'var r=E.besteZet(st,d.niveau);'+
        'postMessage({id:d.id,zet:r?{van:r.zet.van,naar:r.zet.naar,promo:r.zet.promo||0}:null,'+
        'score:r?r.score:0,diepte:r?r.diepte:0});'+
        '}catch(e){postMessage({id:d.id,fout:String(e&&e.message||e)});}};';
    }

    function start(){
      if(gestart||stuk)return;
      gestart=true;
      try{
        const b=bron();
        if(!b)throw new Error('enginebron niet gevonden');
        const url=URL.createObjectURL(new Blob([b],{type:'text/javascript'}));
        worker=new Worker(url);
        worker.onmessage=e=>{
          const w=wacht.get(e.data.id);
          if(!w)return;
          wacht.delete(e.data.id);clearTimeout(w.klok);
          w.klaar(e.data.fout?null:e.data);
        };
        worker.onerror=()=>sluit();
      }catch(e){ sluit(); }
    }
    function sluit(){
      stuk=true;
      if(worker){try{worker.terminate();}catch(e){}worker=null;}
      wacht.forEach(w=>{clearTimeout(w.klok);w.klaar(null);});
      wacht.clear();
    }
    // vraagt de beste zet; roept klaar(null) als de worker niet beschikbaar is,
    // zodat de aanroeper synchroon kan terugvallen
    function besteZet(fen,niveau,klaar){
      start();
      if(stuk||!worker)return klaar(null);
      const id=++teller;
      const limiet=((E.NIVEAUS[niveau]||{}).tijd||2000)+8000;
      const klok=setTimeout(()=>{if(wacht.has(id)){wacht.delete(id);sluit();klaar(null);}},limiet);
      wacht.set(id,{klaar,klok});
      try{ worker.postMessage({id,fen,niveau}); }
      catch(e){ wacht.delete(id);clearTimeout(klok);sluit();klaar(null); }
    }
    return {besteZet, beschikbaar:()=>!stuk};
  })();

  // zoekt de echte zet in de huidige stelling die bij een workerantwoord hoort
  function zetVanVelden(van,naar,promo){
    const kand=S.legaleZetten(st).filter(z=>z.van===van&&z.naar===naar);
    if(!kand.length)return null;
    return promo?(kand.find(z=>z.promo===promo)||kand[0]):kand[0];
  }

  function computerZet(){
    if(modus!=='partij')return;
    if(S.status(st)==='mat'||S.status(st)==='pat')return;
    denk=true;tekenStatus();
    const fenNu=S.naarFen(st);
    Denker.besteZet(fenNu,niveau,antwoord=>{
      // stelling kan intussen veranderd zijn (nieuwe partij, zet terug) — dan negeren
      if(modus!=='partij'||S.naarFen(st)!==fenNu){denk=false;return;}
      let zet=null,score=0;
      if(antwoord&&antwoord.zet){zet=zetVanVelden(antwoord.zet.van,antwoord.zet.naar,antwoord.zet.promo);score=antwoord.score;}
      if(!zet){const t=E.besteZet(st,niveau);if(t){zet=t.zet;score=t.score;}}   // terugval: synchroon
      const r={zet,score};
      denk=false;
      if(!r.zet){tekenStatus();return;}
      const san=S.naarSan(st,r.zet);
      const slaat=!!(r.zet.slag||r.zet.ep);
      verhuisIds(r.zet);
      S.doeZet(st,r.zet);
      historie.push({san,zet:r.zet,fen:S.naarFen(st)});
      huidigePly=historie.length;
      laatsteZet=r.zet;
      piep(slaat?'slag':'zet');
      herberekenEval();
      tekenAlles();
      const toestand=S.status(st);
      if(toestand==='mat'||toestand==='pat'||toestand==='50zetten'||toestand==='materiaal'){einde(toestand);return;}
      if(premove){
        const pm=premove;premove=null;
        const kand=S.legaleZetten(st).filter(z=>z.van===pm.van&&z.naar===pm.naar);
        if(kand.length)setTimeout(()=>voerUit(kand[0].promo?(kand.find(z=>z.promo===Q)||kand[0]):kand[0]),140);
        else tekenAlles();
      }
    });
  }

  function neemTerug(){
    if(modus==='trainer'){trainerTerug();return;}
    if(!historie.length)return;
    const stappen = (modus==='partij'&&historie.length>1&&st.aanZet===mijnKleur)?2:1;
    for(let i=0;i<stappen&&historie.length;i++){S.neemTerug(st);historie.pop();}
    herbouwIds();
    huidigePly=historie.length;
    laatsteZet=historie.length?historie[historie.length-1].zet:null;
    gekozen=-1;premove=null;tekenAlles();
  }

  function geefHint(){
    if(modus==='trainer')return trainerHint();
    if(denk)return;
    hints++;werkHintTellerBij();
    denk=true;tekenStatus();
    const fenNu=S.naarFen(st), hintNiveau=Math.min(7,niveau+2);
    Denker.besteZet(fenNu,hintNiveau,antwoord=>{
      if(S.naarFen(st)!==fenNu){denk=false;return;}
      let zet=null;
      if(antwoord&&antwoord.zet)zet=zetVanVelden(antwoord.zet.van,antwoord.zet.naar,antwoord.zet.promo);
      if(!zet){const t=E.besteZet(st,hintNiveau);if(t)zet=t.zet;}
      denk=false;
      if(zet){
        pijlen=[{type:'pijl',van:veld0x88NaarZicht(zet.van),naar:veld0x88NaarZicht(zet.naar),hint:true}];
        toonMelding('Voorstel: '+S.naarSan(st,zet));
      }
      tekenAlles();
    });
  }

  function einde(toestand){
    stopKlok();
    let titel,tekst,gewonnen=false;
    if(toestand==='mat'){
      const winnaar = st.aanZet===WIT?ZWART:WIT;
      gewonnen = winnaar===mijnKleur;
      if(modus==='vrij'){
        titel='Schaakmat';
        tekst=`${winnaar===WIT?'Wit':'Zwart'} zet mat.`;
      } else {
        titel = gewonnen?'🏆 Je wint!':'Schaakmat';
        tekst = gewonnen?'Mooi gespeeld — de computer staat mat.':'De computer zet je mat. Probeer het nog eens.';
      }
    } else {
      titel='Remise';
      tekst = toestand==='pat'?'Pat: de speler aan zet heeft geen zetten maar staat niet schaak.'
            : toestand==='50zetten'?'Vijftig zetten zonder slag of pionzet.'
            : 'Er is te weinig materiaal om mat te zetten.';
    }
    if(modus==='partij'){
      statistiek.gespeeld=(statistiek.gespeeld||0)+1;
      if(toestand==='mat'){gewonnen?statistiek.gewonnen=(statistiek.gewonnen||0)+1:statistiek.verloren=(statistiek.verloren||0)+1;}
      else statistiek.remise=(statistiek.remise||0)+1;
      LS.set('schaak-stats',statistiek);
      statistiek.hints=(statistiek.hints||0)+hints;
      LS.set('schaak-stats',statistiek);
      if(gewonnen)beloon(Math.max(2,4+niveau*2-hints*2), 'schaak-winst');
    }
    if(modus==='partij')tekst += hints ? ` Je gebruikte ${hints} hint${hints===1?'':'s'}.` : ' Zonder hints gespeeld.';
    toonOverlay(titel,tekst, modus==='vrij'
      ? [{tekst:'↺ Nieuw bord',actie:()=>startPartij({vrij:true}),primair:true},
         {tekst:'← Menu',actie:renderMenu}]
      : [{tekst:'↺ Nieuwe partij',actie:renderPartijOpzet,primair:true},
         {tekst:'📋 PGN kopiëren',actie:kopieerPgn},
         {tekst:'← Menu',actie:renderMenu}]);
  }

  function toonOverlay(titel,tekst,knoppen){
    const wrap=document.createElement('div');
    wrap.className='ch-overlay';
    wrap.innerHTML=`<div class="ch-ov-kaart"><div class="ch-ov-titel">${titel}</div><div class="ch-ov-tekst">${tekst}</div>
      <div class="ch-ov-knoppen">${knoppen.map((k,i)=>`<button class="btn ${k.primair?'':'ch-b2'}" data-i="${i}">${k.tekst}</button>`).join('')}</div></div>`;
    root.querySelector('.ch-bordwrap').appendChild(wrap);
    wrap.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=knoppen[+b.dataset.i];wrap.remove();k.actie();});
  }
  function toonMelding(t){
    const el=root.querySelector('#ch-melding');if(!el)return;
    el.textContent=t;el.classList.add('ch-melding-aan');
    clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('ch-melding-aan'),1800);
  }

  function tekenPijlen(){
    const svg=root.querySelector('#ch-pijlen');if(!svg)return;
    let html=`<defs><marker id="ch-punt" markerWidth="3" markerHeight="3" refX="1.6" refY="1.5" orient="auto">
      <path d="M0,0 L3,1.5 L0,3 z" fill="rgba(180,120,40,.85)"/></marker></defs>`;
    for(const a of pijlen){
      if(a.type==='cirkel'){
        html+=`<circle cx="${(a.van%8)+0.5}" cy="${Math.floor(a.van/8)+0.5}" r="0.42" fill="none" stroke="rgba(180,120,40,.8)" stroke-width="0.08"/>`;
      } else {
        const x1=(a.van%8)+0.5,y1=Math.floor(a.van/8)+0.5,x2=(a.naar%8)+0.5,y2=Math.floor(a.naar/8)+0.5;
        const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1;
        const ex=x2-dx/len*0.32, ey=y2-dy/len*0.32;
        html+=`<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${a.hint?'rgba(76,107,79,.85)':'rgba(180,120,40,.75)'}" stroke-width="0.13" marker-end="url(#ch-punt)" stroke-linecap="round"/>`;
      }
    }
    svg.innerHTML=html;
  }

  function vraagFen(){
    const huidig=S.naarFen(st);
    const inv=prompt('Plak een FEN-stelling (leeg = huidige kopiëren):',huidig);
    if(inv===null)return;
    if(!inv.trim()){try{navigator.clipboard.writeText(huidig);toonMelding('FEN gekopieerd');}catch(e){}return;}
    laadStelling(inv.trim());
  }
  function laadStelling(fen){
    try{
      const proef=S.laadFen(S.nieuwBord(),fen);
      if(proef.koning[WIT]<0||proef.koning[ZWART]<0){toonMelding('Stelling mist een koning');return false;}
      st=proef;modus='vrij';mijnKleur=null;
      historie=[];huidigePly=0;laatsteZet=null;gekozen=-1;premove=null;pijlen=[];
      herbouwIds();tekenAlles();toonMelding('Stelling geladen');
      return true;
    }catch(e){toonMelding('Ongeldige FEN');return false;}
  }
  function kopieerPgn(){
    let pgn=`[Event "Kana Master"]\n[Date "${vandaag().replace(/-/g,'.')}"]\n[White "${mijnKleur===WIT?'Jij':'Computer'}"]\n[Black "${mijnKleur===ZWART?'Jij':'Computer'}"]\n\n`;
    for(let i=0;i<historie.length;i+=2){
      pgn+=`${i/2+1}. ${historie[i].san} ${historie[i+1]?historie[i+1].san+' ':''}`;
    }
    try{navigator.clipboard.writeText(pgn.trim());toonMelding('PGN gekopieerd');}catch(e){toonMelding('Kopiëren mislukt');}
  }

  // ---------- klok ----------
  function startKlok(){
    stopKlok();
    klokId=setInterval(()=>{
      if(!klok||!klok.loopt)return;
      if(st.aanZet===WIT)klok.wit--;else klok.zwart--;
      if(klok.wit<=0||klok.zwart<=0){
        stopKlok();
        const verliezer=klok.wit<=0?WIT:ZWART;
        toonOverlay('Tijd voorbij', `${verliezer===mijnKleur?'Je tijd is op.':'De computer is door de vlag gegaan.'}`,
          [{tekst:'↺ Nieuwe partij',actie:renderPartijOpzet,primair:true},{tekst:'← Menu',actie:renderMenu}]);
        return;
      }
      tekenSpelerbalken();
    },1000);
  }
  function stopKlok(){clearInterval(klokId);klokId=null;}

  // ---------- geluid ----------
  let audioCtx=null;
  function piep(soortGeluid){
    if(!opties.geluid)return;
    try{
      audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
      const o=audioCtx.createOscillator(), g=audioCtx.createGain();
      o.connect(g);g.connect(audioCtx.destination);
      const f={zet:380,slag:240,fout:160,goed:620}[soortGeluid]||380;
      o.frequency.value=f;o.type='sine';
      g.gain.setValueAtTime(0.0001,audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.16,audioCtx.currentTime+0.01);
      g.gain.exponentialRampToValueAtTime(0.0001,audioCtx.currentTime+0.16);
      o.start();o.stop(audioCtx.currentTime+0.18);
    }catch(e){}
  }
  function beloon(aantal,sleutel){
    const key=sleutel+'-'+vandaag();
    const al=LS.get(key,0);
    if(al>=60)return;                       // dagelijks plafond tegen farmen
    const geef=Math.min(aantal,60-al);
    LS.set(key,al+geef);
    try{if(typeof window.wijsGachaMuntToe==='function')window.wijsGachaMuntToe(geef);}catch(e){}
    if(geef>0)toonMelding(`+🪙 ${geef}`);
  }

  // ---------- openingstrainer ----------
  function renderTrainerKeuze(){
    stopKlok();
    const themas=[...new Set(OPENINGEN.map(o=>o.thema))];
    root.innerHTML=`
      <div class="ch-wrap">
        <div class="ch-head"><div><div class="ch-title">📖 Openingen</div><div class="ch-sub">${OPENINGEN.length} openingen · ${Object.keys(statistiek.openingen||{}).length} geoefend</div></div></div>
        <div class="ch-filters">
          <button class="ch-filt ch-filt-on" data-f="alle">Alle</button>
          <button class="ch-filt" data-f="wit">♔ Voor wit</button>
          <button class="ch-filt" data-f="zwart">♚ Voor zwart</button>
        </div>
        <div class="ch-filters ch-filters2">
          ${themas.map(t=>`<button class="ch-filt2" data-t="${t}">${t}</button>`).join('')}
        </div>
        <div class="ch-oplijst" id="ch-oplijst"></div>
        <button class="btn ch-b2" id="ch-back">← Terug</button>
      </div>`;
    injectStijl();
    let fKleur='alle', fThema=null;
    const teken=()=>{
      const lijst=OPENINGEN.filter(o=>(fKleur==='alle'||o.kleur===fKleur)&&(!fThema||o.thema===fThema));
      root.querySelector('#ch-oplijst').innerHTML = lijst.length?lijst.map(o=>{
        const s=(statistiek.openingen||{})[o.naam];
        const ster = s&&s.foutloos ? '★' : (s ? '☆' : '');
        return `<button class="ch-opkaart" data-naam="${o.naam.replace(/"/g,'&quot;')}">
          <div class="ch-op-top"><b>${o.naam}</b><span class="ch-op-eco">${o.eco}</span></div>
          <div class="ch-op-uit">${o.uitleg}</div>
          <div class="ch-op-voet"><span>${o.kleur==='wit'?'♔ wit':'♚ zwart'} · ${o.thema} · ${Math.floor(o.zetten.length/2)} zetten</span>
          <span class="ch-op-ster">${ster}${s?` ${s.beste||0}%`:''}</span></div>
        </button>`;}).join('') : '<div class="ch-leeg">Geen openingen met deze filters.</div>';
      root.querySelectorAll('.ch-opkaart').forEach(b=>b.onclick=()=>{
        const o=OPENINGEN.find(x=>x.naam===b.dataset.naam);if(o)startTrainer(o);});
    };
    root.querySelectorAll('.ch-filt').forEach(b=>b.onclick=()=>{
      fKleur=b.dataset.f;root.querySelectorAll('.ch-filt').forEach(x=>x.classList.toggle('ch-filt-on',x===b));teken();});
    root.querySelectorAll('.ch-filt2').forEach(b=>b.onclick=()=>{
      const t=b.dataset.t;
      fThema = fThema===t?null:t;
      root.querySelectorAll('.ch-filt2').forEach(x=>x.classList.toggle('ch-filt2-on',x.dataset.t===fThema));teken();});
    root.querySelector('#ch-back').onclick=renderMenu;
    teken();
  }

  function startTrainer(op){
    st=S.laadFen(S.nieuwBord(),S.START_FEN);
    trainer={op,index:0,fouten:0,klaar:false,speler:op.kleur==='wit'?WIT:ZWART,hints:0};
    mijnKleur=trainer.speler;bordOm=trainer.speler===ZWART;
    modus='trainer';klok=null;
    gekozen=-1;laatsteZet=null;premove=null;pijlen=[];historie=[];huidigePly=0;herbouwIds();
    renderBord();
    if(trainer.speler===ZWART)setTimeout(trainerTegenzet,420);
  }

  function tekenTrainerKop(){
    const el=root.querySelector('#ch-trainkop');if(!el||!trainer)return;
    const totaal=trainer.op.zetten.length;
    const pct=Math.round(trainer.index/totaal*100);
    el.innerHTML=`<div class="ch-tk-balk"><div class="ch-tk-vul" style="width:${pct}%"></div></div>
      <div class="ch-tk-uit">${trainer.op.uitleg}</div>`;
  }
  function tekenTrainerStatus(){
    const el=root.querySelector('#ch-status');if(!el||!trainer)return;
    const totaal=trainer.op.zetten.length;
    if(trainer.klaar){el.innerHTML=`<b>Opening compleet!</b> ${trainer.fouten?`${trainer.fouten} fout${trainer.fouten>1?'en':''}`:'foutloos ★'}`;return;}
    const aanBeurt = st.aanZet===trainer.speler;
    el.innerHTML = aanBeurt
      ? `Zet ${Math.floor(trainer.index/2)+1} — <b>jij bent aan zet</b> · ${trainer.fouten} fout${trainer.fouten===1?'':'en'}`
      : `De tegenstander antwoordt…`;
  }

  function trainerNaZet(z,san){
    const verwacht=trainer.op.zetten[trainer.index];
    const schoon=s=>s.replace(/[+#]/g,'');
    if(schoon(san)!==schoon(verwacht)){
      // fout: terugnemen en juiste zet tonen
      trainer.fouten++;
      S.neemTerug(st);historie.pop();herbouwIds();huidigePly=historie.length;
      laatsteZet=historie.length?historie[historie.length-1].zet:null;
      piep('fout');
      const juist=S.vanSan(st,verwacht);
      if(juist)pijlen=[{type:'pijl',van:veld0x88NaarZicht(juist.van),naar:veld0x88NaarZicht(juist.naar),hint:true}];
      toonMelding(`Niet ${schoon(san)} — de theoriezet is ${verwacht}`);
      tekenAlles();tekenTrainerKop();
      return;
    }
    piep('goed');
    trainer.index++;pijlen=[];
    tekenTrainerKop();
    if(trainer.index>=trainer.op.zetten.length){trainerKlaar();return;}
    setTimeout(trainerTegenzet,430);
  }
  function trainerTegenzet(){
    if(!trainer||trainer.klaar)return;
    const san=trainer.op.zetten[trainer.index];
    if(!san){trainerKlaar();return;}
    const z=S.vanSan(st,san);
    if(!z){trainerKlaar();return;}
    verhuisIds(z);
    S.doeZet(st,z);
    historie.push({san,zet:z,fen:S.naarFen(st)});
    huidigePly=historie.length;laatsteZet=z;
    trainer.index++;
    piep(z.slag?'slag':'zet');
    tekenAlles();tekenTrainerKop();
    if(trainer.index>=trainer.op.zetten.length)trainerKlaar();
  }
  function trainerKlaar(){
    trainer.klaar=true;
    const eigenZetten=Math.ceil(trainer.op.zetten.length/2);
    const score=Math.max(0,Math.round((1-trainer.fouten/Math.max(1,eigenZetten))*100));
    const st2=statistiek.openingen=statistiek.openingen||{};
    const oud=st2[trainer.op.naam]||{beste:0,keer:0};
    st2[trainer.op.naam]={beste:Math.max(oud.beste,score),keer:(oud.keer||0)+1,foutloos:oud.foutloos||trainer.fouten===0};
    LS.set('schaak-stats',statistiek);
    if(trainer.fouten===0&&!oud.foutloos)beloon(12,'schaak-opening');
    else if(!oud.keer)beloon(5,'schaak-opening');
    tekenAlles();tekenTrainerKop();
    toonOverlay(trainer.fouten===0?'★ Foutloos!':'Opening afgerond',
      trainer.fouten===0?`Je speelde de hele ${trainer.op.naam} zonder fout.`
        :`${trainer.fouten} fout${trainer.fouten>1?'en':''} · score ${score}%. Herhaal om de reeks vast te zetten.`,
      [{tekst:'↺ Nog eens',actie:()=>startTrainer(trainer.op),primair:true},
       {tekst:'⏭ Volgende opening',actie:volgendeOpening},
       {tekst:'← Openingen',actie:renderTrainerKeuze}]);
  }
  function volgendeOpening(){
    const i=OPENINGEN.findIndex(o=>o.naam===trainer.op.naam);
    startTrainer(OPENINGEN[(i+1)%OPENINGEN.length]);
  }
  function trainerHint(){
    if(trainer.klaar)return;
    const san=trainer.op.zetten[trainer.index];
    const z=san?S.vanSan(st,san):null;
    if(z){
      trainer.hints++;werkHintTellerBij();
      pijlen=[{type:'pijl',van:veld0x88NaarZicht(z.van),naar:veld0x88NaarZicht(z.naar),hint:true}];
      toonMelding('Theoriezet: '+san);tekenPijlen();
    }
  }
  function trainerTerug(){
    if(!historie.length)return;
    const stappen=Math.min(2,historie.length);
    for(let i=0;i<stappen;i++){S.neemTerug(st);historie.pop();trainer.index=Math.max(0,trainer.index-1);}
    herbouwIds();trainer.klaar=false;huidigePly=historie.length;
    laatsteZet=historie.length?historie[historie.length-1].zet:null;
    pijlen=[];tekenAlles();tekenTrainerKop();
  }

  // ---------- instellingen ----------
  function renderInstellingen(){
    const schakel=(sleutel,label,uitleg)=>`
      <label class="ch-schakel">
        <div><b>${label}</b><span>${uitleg}</span></div>
        <input type="checkbox" data-o="${sleutel}" ${opties[sleutel]?'checked':''}>
      </label>`;
    root.innerHTML=`
      <div class="ch-wrap">
        <div class="ch-head"><div><div class="ch-title">⚙️ Instellingen</div></div></div>
        <div class="ch-sec">Bordthema</div>
        <div class="ch-themas" id="ch-themas">
          ${Object.entries(THEMAS).map(([k,t])=>`
            <button class="ch-thema${opties.thema===k?' ch-thema-on':''}" data-t="${k}">
              <span class="ch-th-vb"><i style="background:${t.licht}"></i><i style="background:${t.donker}"></i></span>
              <span>${t.naam}</span></button>`).join('')}
        </div>
        <div class="ch-sec">Tijdens het spelen</div>
        ${schakel('legaleZetten','Mogelijke zetten tonen','Stippen op de velden waar het gekozen stuk heen kan.')}
        ${schakel('premoves','Premoves','Vast je zet invoeren terwijl de computer nog denkt.')}
        ${schakel('animaties','Animaties','Stukken glijden naar hun nieuwe veld.')}
        ${schakel('coordinaten','Coördinaten','Letters en cijfers langs de rand.')}
        ${schakel('evalbalk','Evaluatiebalk','Toont wie er volgens de computer beter staat.')}
        ${schakel('geluid','Geluid','Korte tonen bij zetten en slagen.')}
        ${schakel('autoDame','Altijd naar dame promoveren','Sla het keuzevenster over bij promotie.')}
        <button class="btn ch-b2" id="ch-reset">↺ Statistieken wissen</button>
        <button class="btn" id="ch-back" style="background:var(--muted);margin-top:8px;">← Terug</button>
      </div>`;
    injectStijl();
    root.querySelectorAll('.ch-thema').forEach(b=>b.onclick=()=>{
      opties.thema=b.dataset.t;LS.set('schaak-opties',opties);
      root.querySelectorAll('.ch-thema').forEach(x=>x.classList.toggle('ch-thema-on',x===b));});
    root.querySelectorAll('input[data-o]').forEach(inp=>inp.onchange=()=>{
      opties[inp.dataset.o]=inp.checked;LS.set('schaak-opties',opties);});
    root.querySelector('#ch-reset').onclick=()=>{
      if(confirm('Alle schaakstatistieken en openingsvoortgang wissen?')){
        statistiek={gespeeld:0,gewonnen:0,remise:0,verloren:0,openingen:{}};
        LS.set('schaak-stats',statistiek);renderMenu();
      }};
    root.querySelector('#ch-back').onclick=renderMenu;
  }

  // ---------- stijl ----------
  function injectStijl(){
    if(document.getElementById('ch-stijl'))return;
    const s=document.createElement('style');s.id='ch-stijl';s.textContent=`
      .ch-wrap{position:relative}
      .ch-head{margin-bottom:10px}
      .ch-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
      .ch-sub{font-size:13px;color:var(--muted)}
      .ch-sec{font-family:var(--font-display);font-weight:800;color:var(--dark);font-size:14px;margin:14px 0 8px;padding-bottom:4px;border-bottom:2px solid var(--border)}
      .ch-b2{background:var(--input-bg)!important;color:var(--text)!important;border:1px solid var(--border)!important;box-shadow:none!important}
      .ch-kaarten{display:grid;gap:10px}
      .ch-kaart{display:grid;grid-template-columns:44px 1fr;grid-template-rows:auto auto;gap:2px 12px;text-align:left;
        padding:14px;background:var(--input-bg);border:1px solid var(--border);border-radius:14px;cursor:pointer;font-family:var(--font-body);color:var(--text)}
      .ch-kaart:active{transform:scale(.99)}
      .ch-k-ico{grid-row:1/3;font-size:30px;display:flex;align-items:center;justify-content:center}
      .ch-k-naam{font-family:var(--font-display);font-weight:800;font-size:17px;color:var(--dark)}
      .ch-k-uit{font-size:12px;color:var(--muted);line-height:1.45}
      .ch-statblok{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:14px 0}
      .ch-statblok div{background:var(--input-bg);border:1px solid var(--border);border-radius:10px;padding:8px 4px;text-align:center}
      .ch-statblok span{display:block;font-size:10px;color:var(--muted);font-weight:700}
      .ch-statblok b{font-size:17px;color:var(--dark);font-family:var(--font-display)}
      .ch-keuze{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .ch-opt{padding:11px 4px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-weight:700;font-size:13.5px;color:var(--text);cursor:pointer;font-family:var(--font-body)}
      .ch-opt-on{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary) inset}
      #ch-klok.ch-keuze{grid-template-columns:repeat(4,1fr)}
      .ch-niveaus{display:grid;grid-template-columns:repeat(8,1fr);gap:5px}
      .ch-niv{aspect-ratio:1;background:var(--input-bg);border:1px solid var(--border);border-radius:9px;font-weight:800;font-size:14px;color:var(--text);cursor:pointer;font-family:var(--font-body)}
      .ch-niv-on{background:var(--primary);color:#fff8ee;border-color:var(--primary)}
      .ch-nivuit{font-size:12px;color:var(--muted);margin-top:8px;line-height:1.45;min-height:34px}
      .ch-nivuit b{color:var(--dark)}
      .ch-start{margin-top:16px!important}
      /* spel */
      .ch-balk{display:flex;align-items:center;gap:8px;margin-bottom:8px}
      .ch-mini{width:38px;height:34px;background:var(--input-bg);border:1px solid var(--border);border-radius:9px;font-size:16px;font-weight:800;color:var(--dark);cursor:pointer}
      .ch-titelmini{flex:1;text-align:center;font-family:var(--font-display);font-weight:800;font-size:15px;color:var(--dark)}
      .ch-trainkop{margin-bottom:8px}
      .ch-tk-balk{height:6px;background:var(--border);border-radius:4px;overflow:hidden}
      .ch-tk-vul{height:100%;background:linear-gradient(90deg,var(--matsuba),var(--kincha));transition:width .3s}
      .ch-tk-uit{font-size:11.5px;color:var(--muted);line-height:1.45;margin-top:6px}
      .ch-spelerbalk{margin:5px 0}
      .ch-speler{display:flex;align-items:center;gap:7px;padding:6px 10px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-size:12.5px}
      .ch-aanzet{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 8%,var(--input-bg))}
      .ch-sp-ico{font-size:17px}
      .ch-sp-naam{font-weight:800;color:var(--dark)}
      .ch-sp-buit{flex:1;color:var(--muted);font-size:13px;letter-spacing:-2px}
      .ch-sp-buit b{font-size:11px;font-weight:800;margin-left:5px;letter-spacing:0}
      .ch-klok{font-family:var(--font-display);font-weight:800;font-size:15px;color:var(--muted);background:var(--card-bg);border:1px solid var(--border);border-radius:7px;padding:1px 8px}
      .ch-klok-actief{color:var(--dark);border-color:var(--primary)}
      .ch-bordzone{display:flex;gap:7px;justify-content:center;align-items:stretch}
      .ch-evalzuil{display:flex;flex-direction:column;align-items:center;gap:3px;flex:0 0 auto}
      .ch-evalbalk{position:relative;width:16px;flex:1;border-radius:8px;overflow:hidden;background:#2b2420;border:2px solid var(--sumi)}
      .ch-evalvul{position:absolute;left:0;right:0;bottom:0;height:50%;background:#f4efe2;transition:height .45s cubic-bezier(.4,0,.2,1)}
      .ch-evalcijfer{font-size:10px;font-weight:800;color:var(--muted);font-variant-numeric:tabular-nums;letter-spacing:-.3px}
      .ch-bordwrap{position:relative;width:100%;max-width:min(92vw,440px);aspect-ratio:1}
      .ch-bord{position:absolute;inset:0;display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);
        border:3px solid var(--bordrand,#3a2f24);border-radius:8px;overflow:hidden;touch-action:none;user-select:none;
        box-shadow:0 6px 18px rgba(43,36,32,.22)}
      .ch-veld{position:relative;display:flex;align-items:center;justify-content:center}
      .ch-licht{background:var(--licht,#efe4cd)}
      .ch-donker{background:var(--donker,#b08d63)}
      .ch-laatste::before{content:"";position:absolute;inset:0;background:rgba(207,153,58,.55);box-shadow:0 0 0 2px rgba(150,104,30,.45) inset}
      .ch-gekozen::before{content:"";position:absolute;inset:0;background:rgba(76,107,79,.45)}
      .ch-schaak::before{content:"";position:absolute;inset:0;background:radial-gradient(circle,rgba(171,58,53,.85),rgba(171,58,53,0) 72%);animation:ch-puls 1.1s infinite}
      @keyframes ch-puls{0%,100%{opacity:.55}50%{opacity:1}}
      .ch-premove::before{content:"";position:absolute;inset:0;background:rgba(108,84,112,.5)}
      .ch-hover{box-shadow:0 0 0 3px rgba(255,255,255,.65) inset}
      .ch-mogelijk::after{content:"";position:absolute;width:26%;height:26%;border-radius:50%;background:rgba(43,36,32,.3)}
      .ch-slagbaar::after{content:"";position:absolute;inset:6%;border-radius:50%;border:4px solid rgba(171,58,53,.55)}
      .ch-coordk,.ch-coordr{position:absolute;font-size:9px;font-weight:800;opacity:.55;color:#2b2420}
      .ch-coordk{bottom:1px;right:3px}
      .ch-coordr{top:1px;left:3px}
      .ch-stukken{position:absolute;inset:0;pointer-events:none}
      .ch-stuk{position:absolute;width:12.5%;height:12.5%;display:flex;align-items:center;justify-content:center;
        transition:transform .19s cubic-bezier(.32,.72,.35,1);will-change:transform;z-index:2}
      .ch-stuk .ch-svg{width:80%;height:80%;filter:drop-shadow(0 1.5px 1.5px rgba(0,0,0,.28))}
      .ch-sleept{transition:none!important;z-index:9;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}
      .ch-net{animation:ch-land .24s}
      @keyframes ch-land{0%{filter:brightness(1.3)}100%{filter:brightness(1)}}
      .ch-schud{animation:ch-shk .26s}
      @keyframes ch-shk{0%,100%{transform:translateX(0)}30%{transform:translateX(-5px)}70%{transform:translateX(5px)}}
      .ch-pijlen{position:absolute;inset:3px;pointer-events:none;z-index:5}
      .ch-statusregel{text-align:center;font-size:13px;font-weight:700;color:var(--muted);margin:10px 0 8px;min-height:19px}
      .ch-statusregel b{color:var(--dark)}
      .ch-knoppen{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
      .ch-actie{padding:10px 2px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-weight:700;font-size:12px;color:var(--text);cursor:pointer;font-family:var(--font-body)}
      .ch-actie:active{background:var(--border)}
      .ch-zetlijst{display:flex;flex-wrap:wrap;gap:3px;align-items:center;margin-top:12px;padding-top:10px;border-top:1px dashed var(--border);max-height:92px;overflow-y:auto}
      .ch-zl-rij{display:flex;align-items:center;gap:2px}
      .ch-zl-leegvak{display:none}
      .ch-zl-nr{font-size:11px;color:var(--muted);font-weight:700;margin-left:4px}
      .ch-zl-zet{background:none;border:none;font-family:var(--font-body);font-size:12.5px;font-weight:700;color:var(--dark);padding:2px 5px;border-radius:5px;cursor:pointer}
      .ch-zl-nu{background:var(--kincha);color:#fff8ee}
      .ch-zl-leeg{font-size:12px;color:var(--muted)}
      .ch-melding{position:absolute;top:8px;left:50%;transform:translateX(-50%) translateY(-8px);background:rgba(43,36,32,.9);color:#fff8ee;
        padding:7px 14px;border-radius:18px;font-size:12.5px;font-weight:700;opacity:0;transition:.22s;pointer-events:none;z-index:20;white-space:nowrap;max-width:92%}
      .ch-melding-aan{opacity:1;transform:translateX(-50%) translateY(0)}
      .ch-promo{position:absolute;inset:0;background:rgba(20,16,12,.55);display:flex;align-items:center;justify-content:center;z-index:30;border-radius:8px}
      .ch-promo-kaart{background:var(--card-bg);border-radius:14px;padding:14px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.3)}
      .ch-promo-titel{font-family:var(--font-display);font-weight:800;color:var(--dark);margin-bottom:8px;font-size:14px}
      .ch-promo-rij{display:flex;gap:6px}
      .ch-promo-knop{width:54px;height:54px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;cursor:pointer;display:flex;align-items:center;justify-content:center}
      .ch-promo-knop:active{background:var(--kincha)}
      .ch-overlay{position:absolute;inset:0;background:rgba(20,16,12,.6);display:flex;align-items:center;justify-content:center;z-index:40;border-radius:8px;padding:12px}
      .ch-ov-kaart{background:var(--card-bg);border-radius:16px;padding:18px;text-align:center;max-width:92%;box-shadow:0 10px 30px rgba(0,0,0,.35)}
      .ch-ov-titel{font-family:var(--font-display);font-size:21px;font-weight:800;color:var(--dark)}
      .ch-ov-tekst{font-size:12.5px;color:var(--muted);line-height:1.5;margin:8px 0 12px}
      .ch-ov-knoppen{display:grid;gap:6px}
      .ch-ov-knoppen .btn{margin:0!important;font-size:14px!important;padding:10px!important}
      /* openingen */
      .ch-filters{display:flex;gap:6px;margin-bottom:8px}
      .ch-filt{flex:1;padding:9px 4px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-weight:700;font-size:12.5px;color:var(--text);cursor:pointer;font-family:var(--font-body)}
      .ch-filt-on{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary) inset}
      .ch-filters2{flex-wrap:wrap;margin-bottom:12px}
      .ch-filt2{padding:6px 11px;background:var(--input-bg);border:1px solid var(--border);border-radius:16px;font-size:11.5px;font-weight:700;color:var(--muted);cursor:pointer;font-family:var(--font-body)}
      .ch-filt2-on{background:var(--kincha);color:#fff8ee;border-color:var(--kincha)}
      .ch-oplijst{display:grid;gap:8px;margin-bottom:12px}
      .ch-opkaart{text-align:left;padding:11px;background:var(--input-bg);border:1px solid var(--border);border-radius:12px;cursor:pointer;font-family:var(--font-body);color:var(--text)}
      .ch-op-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
      .ch-op-top b{font-family:var(--font-display);font-size:15px;color:var(--dark)}
      .ch-op-eco{font-size:10.5px;font-weight:800;color:var(--muted);background:var(--card-bg);border:1px solid var(--border);border-radius:10px;padding:1px 7px}
      .ch-op-uit{font-size:11.5px;color:var(--muted);line-height:1.45;margin:5px 0 6px}
      .ch-op-voet{display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);font-weight:700}
      .ch-op-ster{color:var(--kincha)}
      .ch-leeg{text-align:center;font-size:12.5px;color:var(--muted);padding:18px}
      /* instellingen */
      .ch-themas{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
      .ch-thema{display:flex;flex-direction:column;align-items:center;gap:4px;padding:7px 2px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;cursor:pointer;font-size:10px;font-weight:700;color:var(--muted);font-family:var(--font-body)}
      .ch-thema-on{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary) inset;color:var(--dark)}
      .ch-th-vb{display:flex;width:28px;height:20px;border-radius:4px;overflow:hidden;border:1px solid var(--border)}
      .ch-th-vb i{flex:1}
      .ch-schakel{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;margin-bottom:6px;cursor:pointer}
      .ch-schakel b{display:block;font-size:13px;color:var(--dark)}
      .ch-schakel span{display:block;font-size:11px;color:var(--muted);line-height:1.4}
      .ch-schakel input{width:20px;height:20px;flex:0 0 auto;accent-color:var(--primary)}
      .ch-teller{font-weight:800;color:var(--muted)}
      .ch-teller-aan{color:var(--kincha)}
      .ch-layout{display:flex;flex-direction:column}
      .ch-kol-bord,.ch-kol-zij{min-width:0}

      /* breed scherm: bord groot links, informatie in een kolom ernaast */
      @media (min-width:880px){
        .container:has(#screen-schaak.active){max-width:1120px}
        .ch-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}
        .ch-bordwrap{max-width:min(62vw,640px,70vh)}
        .ch-kol-zij{display:flex;flex-direction:column;position:sticky;top:12px}
        .ch-statusregel{margin:0 0 10px;font-size:14px;padding:9px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px}
        .ch-knoppen{grid-template-columns:1fr 1fr;gap:8px}
        .ch-actie{padding:12px 4px;font-size:13px}
        .ch-zetlijst{flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:1px;
          max-height:min(46vh,420px);margin-top:12px;padding:8px;background:var(--input-bg);
          border:1px solid var(--border);border-radius:10px;border-top:1px solid var(--border)}
        .ch-zl-rij{display:grid;grid-template-columns:26px 1fr 1fr;gap:3px;align-items:center;padding:1px 0}
        .ch-zl-rij:nth-child(odd){background:color-mix(in srgb,var(--sumi) 4%,transparent);border-radius:5px}
        .ch-zl-nr{margin-left:2px;text-align:right;padding-right:2px}
        .ch-zl-zet{text-align:left;padding:3px 6px;font-size:13px}
        .ch-zl-leegvak{display:block}
        .ch-speler{padding:9px 12px;font-size:13.5px}
        .ch-sp-buit{font-size:15px}
        .ch-evalbalk{width:22px}
        .ch-evalcijfer{font-size:12px}
        .ch-trainkop .ch-tk-uit{font-size:12.5px}
        .ch-kaarten{grid-template-columns:repeat(3,1fr)}
        .ch-kaart{grid-template-columns:1fr;grid-template-rows:auto auto auto;text-align:center;gap:6px}
        .ch-k-ico{grid-row:auto;font-size:34px}
        .ch-oplijst{grid-template-columns:1fr 1fr}
        .ch-niveaus{max-width:520px}
        .ch-themas{max-width:560px}
      }
      @media (min-width:1280px){
        .container:has(#screen-schaak.active){max-width:1240px}
        .ch-layout{grid-template-columns:minmax(0,1fr) 330px}
        .ch-bordwrap{max-width:min(58vw,700px,74vh)}
      }
    `;
    document.head.appendChild(s);
  }

  window.KanaSchaak={start,laadStelling,huidigeFen:()=>S.naarFen(st)};
  window.startSchaakInit=function(){(window.switchScreen||function(){})('screen-schaak');
    const el=document.getElementById('schaak-root');if(el)start(el);};
})();
