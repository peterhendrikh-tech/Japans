/* ============================================================
   Kana Master · Koi-vijver (鯉の池) v2 — kweken/fokken
   Elke koi heeft genen (basiskleur, patroon, patroonkleur, finish).
   Fokken combineert twee ouders → nakomeling met gemengde genen +
   kans op mutatie, dus oneindig veel variëteiten. Koop basiskoi met
   munten; fokken kost een kleine fee. Alles server-veilig (RPC's).
   Blootgesteld: window.startKoiInit(), window.KanaKoi
   ============================================================ */
(function () {
  const FOK_FEE = 20;
  const PER_POND = 40;      // koi per vijver
  const MAX_PONDS = 6;
  const POND_PRIJS = n => n*150;  // prijs voor de volgende vijver
  const KLEUR = {
    wit:'#fbfbf7', rood:'#cf3a2c', zwart:'#242424', blauw:'#5b7a99', goud:'#e3b02a',
    geel:'#ece173', bruin:'#8f6f4a', oranje:'#e07b39', creme:'#efe4c4', zilver:'#e6e8ee',
    groen:'#4c8a5a', paars:'#7d5a86', roze:'#e39ab0', koper:'#b06a3a', turkoois:'#3fae9f'
  };
  const KL_KEYS = Object.keys(KLEUR);
  const RARE_COLORS = ['groen','paars','roze','turkoois','koper'];
  const PAT_TYPES = ['stripes','spots','patches','net','headspot'];
  const PAT_NL = {stripes:'strepen',spots:'stippen',patches:'vlekken',net:'netpatroon',headspot:'kroon'};

  // te koop: basiskoi (genomen) met prijs — je fokstock
  const SHOP = [
    {var:'wit',     prijs:0,   naam:'Shiro (wit)',       g:{base:'wit',finish:'matte',pat:{type:'none'}}},
    {var:'rood',    prijs:30,  naam:'Benigoi (rood)',    g:{base:'rood',finish:'matte',pat:{type:'none'}}},
    {var:'zwart',   prijs:30,  naam:'Karasu (zwart)',    g:{base:'zwart',finish:'matte',pat:{type:'none'}}},
    {var:'geel',    prijs:35,  naam:'Kigoi (geel)',      g:{base:'geel',finish:'matte',pat:{type:'none'}}},
    {var:'bruin',   prijs:35,  naam:'Chagoi (bruin)',    g:{base:'bruin',finish:'matte',pat:{type:'none'}}},
    {var:'oranje',  prijs:40,  naam:'Orenji (oranje)',   g:{base:'oranje',finish:'matte',pat:{type:'none'}}},
    {var:'blauw',   prijs:60,  naam:'Asagi (blauw)',     g:{base:'blauw',finish:'matte',pat:{type:'net',color:'wit'}}},
    {var:'goud',    prijs:90,  naam:'Ōgon (goud)',       g:{base:'goud',finish:'metallic',pat:{type:'none'}}},
    {var:'zilver',  prijs:120, naam:'Purachina (zilver)',g:{base:'zilver',finish:'metallic',pat:{type:'none'}}},
    {var:'kohaku',  prijs:110, naam:'Kōhaku',            g:{base:'wit',finish:'matte',pat:{type:'patches',color:'rood'}}},
    {var:'tancho',  prijs:160, naam:'Tanchō',            g:{base:'wit',finish:'matte',pat:{type:'headspot',color:'rood'}}},
    {var:'sanke',   prijs:200, naam:'Sanke',             g:{base:'wit',finish:'matte',pat:{type:'patches',color:'rood',color2:'zwart'}}},
    {var:'showa',   prijs:240, naam:'Shōwa',             g:{base:'zwart',finish:'matte',pat:{type:'patches',color:'rood',color2:'wit'}}},
    {var:'kujaku',  prijs:320, naam:'Kujaku',            g:{base:'goud',finish:'metallic',pat:{type:'net',color:'rood'}}}
  ];
  const shopByVar=v=>SHOP.find(s=>s.var===v);

  const LS={get:(k,f)=>{try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v);}catch(e){return f;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
  const user=()=> (typeof huidigeGebruiker!=='undefined')?huidigeGebruiker:null;
  const hasCloud=()=> (typeof supabaseClient!=='undefined') && !!user();
  const uid=()=>'k'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36);
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

  // ---- naam & rariteit uit genoom ----
  function koiNaam(g){
    if(!g.pat||g.pat.type==='none') return cap(g.base)+(g.finish==='metallic'?' (metallic)':'');
    let n=cap(g.base)+' met '+(g.pat.color?kleurNl(g.pat.color)+' ':'')+PAT_NL[g.pat.type];
    if(g.pat.color2)n+=' & '+kleurNl(g.pat.color2);
    if(g.finish==='metallic')n+=' (metallic)';
    return n;
  }
  const kleurNl=c=>c;
  function rariteit(g){let s=0;if(g.finish==='metallic')s+=2;if(g.pat&&g.pat.type!=='none')s+=1;if(g.pat&&g.pat.color2)s+=2;if(RARE_COLORS.includes(g.base))s+=2;if(g.pat&&RARE_COLORS.includes(g.pat.color))s+=1;
    return s>=8?'legendarisch':s>=6?'episch':s>=4?'zeldzaam':s>=2?'ongewoon':'gewoon';}
  const RAR_KLEUR={gewoon:'--matsuba',ongewoon:'--ai',zeldzaam:'--budou',episch:'--shu',legendarisch:'--kincha'};

  // ---- fokken ----
  function pick(a,b){return Math.random()<0.5?a:b;}
  function maybeMutate(g){
    if(Math.random()<0.12)g.base=KL_KEYS[Math.floor(Math.random()*KL_KEYS.length)];
    if(Math.random()<0.10)g.finish=(g.finish==='metallic')?'matte':'metallic';
    if(g.pat&&g.pat.type!=='none'&&Math.random()<0.12)g.pat.type=PAT_TYPES[Math.floor(Math.random()*PAT_TYPES.length)];
    if(g.pat&&g.pat.color&&Math.random()<0.10)g.pat.color=KL_KEYS[Math.floor(Math.random()*KL_KEYS.length)];
    return g;
  }
  function breed(ga,gb){
    const base=pick(ga.base,gb.base);
    const other=base===ga.base?gb.base:ga.base;
    const patA=ga.pat&&ga.pat.type!=='none', patB=gb.pat&&gb.pat.type!=='none';
    let pat;
    if(!patA&&!patB){
      // twee effen ouders → basis van de een met patroon in de kleur van de ander
      if(base!==other)pat={type:pick('stripes','spots'),color:other};
      else pat={type:'none'};
    } else {
      // erf een patroon van een ouder, patroonkleur vaak van de andere basis
      const src=patA&&patB?pick(ga.pat,gb.pat):(patA?ga.pat:gb.pat);
      pat={type:src.type, color: Math.random()<0.5?src.color:(other!==base?other:src.color)};
      // kans op driekleur
      const c2=(ga.pat&&ga.pat.color2)||(gb.pat&&gb.pat.color2)||(Math.random()<0.25?other:null);
      if(c2&&c2!==base&&c2!==pat.color)pat.color2=c2;
    }
    let finish = (ga.finish==='metallic'||gb.finish==='metallic') ? (Math.random()<0.6?'metallic':'matte') : (Math.random()<0.08?'metallic':'matte');
    return maybeMutate({base,finish,pat});
  }

  // ---- rassenboek (dex) ----
  const KL_N = KL_KEYS.length, PAT_N = PAT_TYPES.length;
  const DEX_TOTAAL = KL_N + KL_N*PAT_N*KL_N; // effen + (basis x patroontype x patroonkleur)
  function sig(g){return g.base+'|'+((g.pat&&g.pat.type)||'none')+'|'+((g.pat&&g.pat.color)||'-');}
  function dexAdd(g){if(!dex)dex=new Set();dex.add(sig(g));LS.set('koi-dex',[...dex]);}

  let root,koi,pondCount,curPond,dex,coins,tab,cv,ctx,fish,raf,W,H,sel;

  function start(container){root=container;koi=null;pondCount=LS.get('koi-ponds',1)||1;curPond=0;dex=new Set(LS.get('koi-dex',[]));coins=readCoinsLocal();tab='pond';sel=[];render();loadCloud();}
  function readCoinsLocal(){if(typeof huidigeCoins==='number')return huidigeCoins;return LS.get('koi-mockcoins',300);}
  async function loadCloud(){
    if(hasCloud()){
      try{const {data}=await supabaseClient.from('kana_users').select('coins_100yen').eq('username',user()).maybeSingle();if(data)coins=data.coins_100yen||0;}catch(e){}
      try{const {data}=await supabaseClient.rpc('get_pond',{p_username:user()});if(Array.isArray(data))koi=data;}catch(e){}
      try{const {data}=await supabaseClient.rpc('get_koi_ponds',{p_username:user()});if(typeof data==='number')pondCount=data;}catch(e){}
    }
    if(!Array.isArray(koi))koi=LS.get('koi-pond',[]);
    koi.forEach(k=>{if(typeof k.p!=='number')k.p=0;});
    if(koi.length===0){koi=[{id:uid(),p:0,g:JSON.parse(JSON.stringify(shopByVar('wit').g))}];savePond();}
    koi.forEach(k=>dexAdd(k.g));
    if(curPond>=pondCount)curPond=0;
    cachePond();buildFish();refresh();
  }
  function cachePond(){LS.set('koi-pond',koi);LS.set('koi-ponds',pondCount);}
  const inPond=idx=>koi.filter(k=>k.p===idx);
  const pondVol=idx=>inPond(idx).length>=PER_POND;

  function render(){
    root.innerHTML=`
      <div class="ki-wrap">
        <div class="ki-head"><div><div class="ki-title">🎏 Koi-vijver</div><div class="ki-sub">Kweek je eigen koi-variëteiten</div></div>
          <div class="ki-meta"><span class="ki-chip">🪙 <span id="ki-coins">${coins}</span></span></div></div>
        <div class="ki-tabs ki-tabs4">
          <button class="ki-tab" id="ki-tab-pond">🌊 Vijver</button>
          <button class="ki-tab" id="ki-tab-shop">🛒 Winkel</button>
          <button class="ki-tab" id="ki-tab-breed">🧬 Fokken</button>
          <button class="ki-tab" id="ki-tab-dex">📖 Boek</button>
        </div>
        <div id="ki-body"></div>
        <button class="btn" id="ki-back" style="background:var(--muted);margin-top:12px;">← Menu</button>
      </div>`;
    injectStyle();
    root.querySelector('#ki-tab-pond').onclick=()=>{tab='pond';refresh();};
    root.querySelector('#ki-tab-shop').onclick=()=>{tab='shop';refresh();};
    root.querySelector('#ki-tab-breed').onclick=()=>{tab='breed';sel=[];refresh();};
    root.querySelector('#ki-tab-dex').onclick=()=>{tab='dex';refresh();};
    root.querySelector('#ki-back').onclick=()=>{stopPond();(window.switchScreen||function(){})('screen-menu');};
  }
  function refresh(){
    const c=root.querySelector('#ki-coins');if(c)c.textContent=coins;
    ['pond','shop','breed','dex'].forEach(t=>root.querySelector('#ki-tab-'+t).classList.toggle('ki-on',tab===t));
    if(tab==='pond')renderPond(); else {stopPond(); if(tab==='shop')renderShop(); else if(tab==='breed')renderBreed(); else renderDex();}
  }

  // ---- vijver ----
  function renderPond(){
    root.querySelector('#ki-body').innerHTML=`
      <div class="ki-pondsel" id="ki-pondsel"></div>
      <div class="ki-pondwrap"><canvas id="ki-canvas"></canvas></div>
      <p class="ki-hint">Vijver ${curPond+1}: ${inPond(curPond).length}/${PER_POND} koi · in totaal ${koi.length} koi in ${pondCount} vijver(s).</p>`;
    renderPondSel();
    cv=root.querySelector('#ki-canvas');ctx=cv.getContext('2d');sizePond();buildFish();loopPond();
    window.addEventListener('resize',sizePond);
  }
  function renderPondSel(){
    const row=root.querySelector('#ki-pondsel');if(!row)return;row.innerHTML='';
    for(let i=0;i<pondCount;i++){const b=document.createElement('button');b.className='ki-pbtn'+(i===curPond?' ki-pon':'');b.textContent='Vijver '+(i+1);b.onclick=()=>{curPond=i;stopPond();renderPond();};row.appendChild(b);}
    if(pondCount<MAX_PONDS){const price=POND_PRIJS(pondCount);const nb=document.createElement('button');nb.className='ki-pbtn ki-pnew';nb.innerHTML='＋ nieuwe vijver 🪙'+price;nb.disabled=coins<price;nb.onclick=buyPond;row.appendChild(nb);}
  }
  function sizePond(){const wrap=root.querySelector('.ki-pondwrap');if(!wrap||!cv)return;W=Math.min(wrap.clientWidth||340,420);H=Math.round(W*0.78);cv.width=W;cv.height=H;cv.style.width=W+'px';cv.style.height=H+'px';}
  function buildFish(){fish=inPond(curPond).map(inst=>({g:inst.g,x:40+Math.random()*220,y:40+Math.random()*160,a:Math.random()*6.28,sp:16+Math.random()*16,turn:0,ph:Math.random()*6.28,size:15+Math.random()*7}));}
  function stopPond(){if(raf)cancelAnimationFrame(raf);raf=null;window.removeEventListener('resize',sizePond);}
  let lastT=0;
  function loopPond(){const now=performance.now();const dt=Math.min(0.05,(now-lastT)/1000||0.016);lastT=now;updateFish(dt);drawPond(now);raf=requestAnimationFrame(loopPond);}
  function updateFish(dt){if(!W)return;for(const f of fish){f.turn+=(Math.random()-0.5)*0.6;f.turn*=0.9;f.a+=f.turn*dt;f.x+=Math.cos(f.a)*f.sp*dt;f.y+=Math.sin(f.a)*f.sp*dt;f.ph+=dt*6;const m=24;if(f.x<m){f.x=m;f.a=Math.PI-f.a;}if(f.x>W-m){f.x=W-m;f.a=Math.PI-f.a;}if(f.y<m){f.y=m;f.a=-f.a;}if(f.y>H-m){f.y=H-m;f.a=-f.a;}}}
  function drawPond(now){if(!ctx)return;const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#20536b');g.addColorStop(1,'#123a4c');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=2;for(let i=0;i<5;i++){ctx.beginPath();const yy=(now/40+i*60)%(H+60)-30;ctx.ellipse(W/2,yy,W*0.42,10,0,0,6.28);ctx.stroke();}
    for(const f of fish)drawKoi(ctx,f.g,f.x,f.y,f.size,f.a,f.ph);}

  // ---- koi tekenen uit genoom ----
  function drawKoi(c,g,cx,cy,s,angle,ph){c.save();c.translate(cx,cy);if(angle!=null)c.rotate(angle);if(ph!=null)c.rotate(Math.sin(ph)*0.03);
    const base=KLEUR[g.base]||'#ccc';
    // staart
    c.fillStyle=shade(base,-10);c.beginPath();c.moveTo(-s*0.9,0);c.lineTo(-s*1.7,-s*0.6);c.lineTo(-s*1.5,0);c.lineTo(-s*1.7,s*0.6);c.closePath();c.fill();
    // lichaam
    c.fillStyle=base;c.beginPath();c.ellipse(0,0,s*1.15,s*0.62,0,0,6.28);c.fill();
    // patroon (geclipt)
    c.save();c.beginPath();c.ellipse(0,0,s*1.15,s*0.62,0,0,6.28);c.clip();
    const pc=g.pat&&g.pat.color?KLEUR[g.pat.color]:null, pc2=g.pat&&g.pat.color2?KLEUR[g.pat.color2]:null;
    if(g.pat)switch(g.pat.type){
      case 'patches': if(pc){c.fillStyle=pc;blot(c,s*0.35,-s*0.1,s*0.5);blot(c,-s*0.4,s*0.14,s*0.42);blot(c,s*0.8,s*0.12,s*0.3);} if(pc2){c.fillStyle=pc2;blot(c,-s*0.05,-s*0.24,s*0.3);blot(c,s*0.55,-s*0.22,s*0.24);} break;
      case 'spots': if(pc){c.fillStyle=pc;for(let i=0;i<7;i++)blot(c,(-1+ (i*0.32))*s, ((i%2)?-1:1)*s*0.22, s*0.16);} if(pc2){c.fillStyle=pc2;for(let i=0;i<3;i++)blot(c,(-0.4+i*0.5)*s, s*0.05, s*0.13);} break;
      case 'stripes': if(pc){c.fillStyle=pc;for(let i=-3;i<=3;i++){c.save();c.translate(i*s*0.42,0);c.rotate(0.3);c.fillRect(-s*0.09,-s*0.9,s*0.18,s*1.8);c.restore();}} break;
      case 'net': if(pc){c.strokeStyle=pc;c.globalAlpha=0.5;c.lineWidth=1.2;for(let yy=-s*0.6;yy<s*0.6;yy+=s*0.22)for(let xx=-s*1.1;xx<s*1.1;xx+=s*0.22){c.beginPath();c.arc(xx,yy,s*0.14,0,Math.PI);c.stroke();}c.globalAlpha=1;} break;
      case 'headspot': break;
    }
    c.restore();
    if(g.pat&&g.pat.type==='headspot'&&pc){c.fillStyle=pc;c.beginPath();c.arc(s*0.7,0,s*0.32,0,6.28);c.fill();}
    // metallic glans
    if(g.finish==='metallic'){const gg=c.createLinearGradient(0,-s*0.6,0,s*0.6);gg.addColorStop(0,'rgba(255,255,255,.5)');gg.addColorStop(.5,'rgba(255,255,255,0)');gg.addColorStop(1,'rgba(0,0,0,.15)');c.save();c.beginPath();c.ellipse(0,0,s*1.15,s*0.62,0,0,6.28);c.clip();c.fillStyle=gg;c.fillRect(-s*1.3,-s*0.7,s*2.6,s*1.4);c.restore();}
    // oog
    c.fillStyle='#1c1c1c';c.beginPath();c.arc(s*0.85,-s*0.18,s*0.09,0,6.28);c.fill();
    c.restore();
  }
  function blot(c,x,y,r){c.beginPath();c.ellipse(x,y,r,r*0.8,0.3,0,6.28);c.fill();}
  function shade(hex,amt){try{const n=parseInt(hex.slice(1),16);let r=(n>>16)+amt,g=((n>>8)&255)+amt,b=(n&255)+amt;const cl=v=>Math.max(0,Math.min(255,v));return`rgb(${cl(r)},${cl(g)},${cl(b)})`;}catch(e){return hex;}}
  function thumb(canvas,g){const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);drawKoi(c,g,canvas.width/2,canvas.height/2,Math.min(canvas.width,canvas.height)*0.32,0,0);}

  // ---- winkel ----
  function renderShop(){
    let html='<p class="ki-hint" style="margin:0 0 10px">Koop basiskoi als fokstock. Kweek daarna nieuwe kleuren in het Fokken-tabblad.</p><div class="ki-grid">';
    for(const it of SHOP){const rar=rariteit(it.g);const canBuy=coins>=it.prijs;
      html+=`<div class="ki-card"><div class="ki-fishbox"><canvas class="ki-thumb" width="120" height="78"></canvas></div>
        <div class="ki-name">${it.naam}</div>
        <div class="ki-rar" style="color:var(${RAR_KLEUR[rar]})">${rar}</div>
        <button class="ki-buy" data-buy="${it.var}" ${canBuy?'':'disabled'}>🪙 ${it.prijs}${it.prijs===0?' (gratis)':''}</button></div>`;
    }
    html+='</div>';
    root.querySelector('#ki-body').innerHTML=html;
    root.querySelectorAll('.ki-thumb').forEach((cvs,i)=>thumb(cvs,SHOP[i].g));
    root.querySelectorAll('.ki-buy').forEach(b=>b.onclick=()=>buy(b.dataset.buy));
  }

  // ---- fokken ----
  function renderBreed(){
    if(pond.length<2){root.querySelector('#ki-body').innerHTML='<p class="ki-hint">Je hebt minstens 2 koi nodig om te fokken. Koop er eentje bij in de winkel.</p>';return;}
    let html=`<p class="ki-hint" style="margin:0 0 10px">Kies twee ouders en fok een nieuwe koi (🪙 ${FOK_FEE}). Kleuren mengen: bv. rood + groen → rood met groene strepen. Soms muteert er iets nieuws!</p>`;
    html+='<div class="ki-selrow" id="ki-selrow"></div>';
    html+=`<button class="ki-fokbtn" id="ki-fok" disabled>🧬 Fok (🪙 ${FOK_FEE})</button>`;
    html+='<div class="ki-grid" id="ki-poolgrid"></div>';
    root.querySelector('#ki-body').innerHTML=html;
    renderPool();renderSel();
    root.querySelector('#ki-fok').onclick=doFok;
  }
  function renderPool(){
    const grid=root.querySelector('#ki-poolgrid');grid.innerHTML='';
    koi.forEach(inst=>{const rar=rariteit(inst.g);const on=sel.includes(inst.id);
      const card=document.createElement('div');card.className='ki-card ki-pick'+(on?' ki-picked':'');
      card.innerHTML=`<div class="ki-fishbox"><canvas class="ki-thumb" width="120" height="78"></canvas></div>
        <div class="ki-name" style="font-size:12px">${koiNaam(inst.g)}</div>
        <div class="ki-rar" style="color:var(${RAR_KLEUR[rar]})">${rar}</div>
        <button class="ki-rel" data-rel="${inst.id}">loslaten</button>`;
      thumb(card.querySelector('.ki-thumb'),inst.g);
      card.querySelector('.ki-thumb').onclick=()=>toggleSel(inst.id);
      card.querySelector('.ki-name').onclick=()=>toggleSel(inst.id);
      card.querySelector('.ki-rel').onclick=(e)=>{e.stopPropagation();release(inst.id);};
      grid.appendChild(card);
    });
  }
  function toggleSel(id){const i=sel.indexOf(id);if(i>=0)sel.splice(i,1);else{if(sel.length>=2)sel.shift();sel.push(id);}renderPool();renderSel();}
  function renderSel(){
    const row=root.querySelector('#ki-selrow');if(!row)return;row.innerHTML='';
    for(let k=0;k<2;k++){const id=sel[k];const slot=document.createElement('div');slot.className='ki-slot';
      if(id){const inst=koi.find(p=>p.id===id);const cvs=document.createElement('canvas');cvs.width=110;cvs.height=70;slot.appendChild(cvs);thumb(cvs,inst.g);const lbl=document.createElement('div');lbl.className='ki-slotlbl';lbl.textContent=koiNaam(inst.g);slot.appendChild(lbl);}
      else{slot.innerHTML='<div class="ki-slotempty">ouder '+(k+1)+'</div>';}
      row.appendChild(slot);
      if(k===0){const plus=document.createElement('div');plus.className='ki-plus';plus.textContent='+';row.appendChild(plus);}
    }
    const fb=root.querySelector('#ki-fok');if(fb)fb.disabled=!(sel.length===2&&coins>=FOK_FEE&&!pondVol(curPond));
  }

  async function buy(v){
    const it=shopByVar(v);if(!it)return;
    if(pondVol(curPond)){toast('Vijver '+(curPond+1)+' is vol — kies een andere vijver of laat een koi los.');return;}
    if(coins<it.prijs){toast('Niet genoeg munten');return;}
    const inst={id:uid(),p:curPond,g:JSON.parse(JSON.stringify(it.g))};const newPond=[...koi,inst];
    if(hasCloud()){
      try{const {data,error}=await supabaseClient.rpc('buy_koi',{p_username:user(),p_variety:v,p_pond:newPond});if(error)throw error;
        if(data&&data.ok){koi=newPond;coins=data.coins;syncCoins(coins);dexAdd(inst.g);cachePond();toast(it.naam+' gekocht! 🎉');refresh();}
        else{toast(data&&data.reason==='insufficient'?'Niet genoeg munten':'Kon niet kopen');}
      }catch(e){toast('Netwerkfout');}
    } else {let bal=LS.get('koi-mockcoins',coins);bal-=it.prijs;LS.set('koi-mockcoins',bal);coins=bal;koi=newPond;dexAdd(inst.g);cachePond();toast(it.naam+' gekocht! 🎉');refresh();}
  }
  async function doFok(){
    if(sel.length!==2||coins<FOK_FEE)return;
    if(pondVol(curPond)){toast('Vijver '+(curPond+1)+' is vol — kies een andere vijver.');return;}
    const a=koi.find(p=>p.id===sel[0]).g, b=koi.find(p=>p.id===sel[1]).g;
    const child={id:uid(),p:curPond,g:breed(a,b)};const newPond=[...koi,child];
    if(hasCloud()){
      try{const {data,error}=await supabaseClient.rpc('breed_koi',{p_username:user(),p_pond:newPond});if(error)throw error;
        if(data&&data.ok){koi=newPond;coins=data.coins;syncCoins(coins);dexAdd(child.g);cachePond();revealChild(child);}
        else{toast('Niet genoeg munten');}
      }catch(e){toast('Netwerkfout');}
    } else {let bal=LS.get('koi-mockcoins',coins);bal-=FOK_FEE;LS.set('koi-mockcoins',bal);coins=bal;koi=newPond;dexAdd(child.g);cachePond();revealChild(child);}
  }
  function revealChild(child){
    sel=[];const ov=document.createElement('div');ov.className='ki-reveal';
    ov.innerHTML=`<div class="ki-egg">🥚</div>`;root.appendChild(ov);
    setTimeout(()=>{const cvs=document.createElement('canvas');cvs.width=160;cvs.height=110;cvs.className='ki-revealcanvas';ov.innerHTML='';ov.appendChild(cvs);thumb(cvs,child.g);
      const nm=document.createElement('div');nm.className='ki-revealname';nm.innerHTML=`✨ Nieuwe koi!<br><b>${koiNaam(child.g)}</b><br><span style="color:var(${RAR_KLEUR[rariteit(child.g)]})">${rariteit(child.g)}</span>`;ov.appendChild(nm);
    },700);
    setTimeout(()=>{ov.remove();refresh();},2600);
  }
  async function release(id){
    if(koi.length<=1){toast('Je moet minstens 1 koi houden.');return;}
    const newPond=koi.filter(p=>p.id!==id);sel=sel.filter(s=>s!==id);
    if(hasCloud()){try{await supabaseClient.rpc('set_pond',{p_username:user(),p_pond:newPond});}catch(e){}}
    koi=newPond;cachePond();toast('Koi losgelaten 🌊');refresh();
  }
  function savePond(){if(hasCloud()){supabaseClient.rpc('set_pond',{p_username:user(),p_pond:koi}).catch(()=>{});}cachePond();}
  async function buyPond(){
    if(pondCount>=MAX_PONDS){toast('Je hebt het maximum aantal vijvers.');return;}
    const price=POND_PRIJS(pondCount);
    if(coins<price){toast('Niet genoeg munten voor een nieuwe vijver');return;}
    if(hasCloud()){
      try{const {data,error}=await supabaseClient.rpc('buy_pond',{p_username:user()});if(error)throw error;
        if(data&&data.ok){pondCount=data.ponds;coins=data.coins;syncCoins(coins);curPond=pondCount-1;cachePond();toast('Nieuwe vijver! 🎉');stopPond();renderPond();refresh();}
        else{toast(data&&data.reason==='max'?'Maximum bereikt':'Niet genoeg munten');}
      }catch(e){toast('Netwerkfout');}
    } else {let bal=LS.get('koi-mockcoins',coins);bal-=price;LS.set('koi-mockcoins',bal);coins=bal;pondCount++;LS.set('koi-ponds',pondCount);curPond=pondCount-1;cachePond();toast('Nieuwe vijver! 🎉');stopPond();renderPond();refresh();}
  }
  // ---- rassenboek weergave ----
  function renderDex(){
    const have=dex?dex.size:0;const pct=Math.round(have/DEX_TOTAAL*100);
    const basen=new Set(),paten=new Set();(dex||new Set()).forEach(k=>{const[b,pt]=k.split('|');basen.add(b);paten.add(pt);});
    let html=`<div class="ki-dexhead">
      <div class="ki-dexbig">${have} <span>/ ${DEX_TOTAAL}</span></div>
      <div class="ki-dexlbl">variëteiten ontdekt</div>
      <div class="ki-bar"><div class="ki-barfill" style="width:${Math.max(2,pct)}%"></div></div>
      <div class="ki-dexstats">Basiskleuren ${basen.size}/${KL_N} · patronen ${Math.min(paten.size,PAT_N+1)}/${PAT_N+1}</div>
    </div>`;
    const sigs=[...(dex||new Set())].sort();
    html+='<div class="ki-grid ki-dexgrid">';
    if(sigs.length===0)html+='<p class="ki-hint">Nog niets ontdekt — koop of fok koi!</p>';
    for(const sg of sigs){const[b,pt,pc]=sg.split('|');const g={base:b,finish:'matte',pat:pt==='none'?{type:'none'}:{type:pt,color:pc==='-'?null:pc}};
      html+=`<div class="ki-card"><div class="ki-fishbox"><canvas class="ki-thumb" width="120" height="70"></canvas></div><div class="ki-name" style="font-size:11.5px">${koiNaam(g)}</div></div>`;}
    html+='</div>';
    root.querySelector('#ki-body').innerHTML=html;
    const cvs=root.querySelectorAll('.ki-dexgrid .ki-thumb');
    sigs.forEach((sg,i)=>{const[b,pt,pc]=sg.split('|');const g={base:b,finish:'matte',pat:pt==='none'?{type:'none'}:{type:pt,color:pc==='-'?null:pc}};thumb(cvs[i],g);});
  }
  function syncCoins(v){try{if(typeof huidigeCoins!=='undefined')huidigeCoins=v;if(typeof updateCoinBadge==='function')updateCoinBadge();}catch(e){}}
  function toast(msg){let t=root.querySelector('.ki-toast');if(!t){t=document.createElement('div');t.className='ki-toast';root.appendChild(t);}t.textContent=msg;t.classList.add('ki-show');setTimeout(()=>t.classList.remove('ki-show'),1600);}

  function injectStyle(){if(document.getElementById('ki-style'))return;const s=document.createElement('style');s.id='ki-style';s.textContent=`
    .ki-wrap{position:relative}
    .ki-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;gap:8px}
    .ki-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
    .ki-sub{font-size:13px;color:var(--muted)}
    .ki-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:6px 12px;font-size:15px;font-weight:800;white-space:nowrap}
    .ki-tabs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px}
    .ki-tab{padding:9px 4px;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;font-weight:700;font-family:var(--font-body);color:var(--text);cursor:pointer;font-size:13px}
    .ki-tab.ki-on{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary) inset}
    .ki-pondwrap{display:flex;justify-content:center}
    #ki-canvas{border:3px solid var(--sumi);border-radius:14px;max-width:100%;box-shadow:inset 0 2px 12px rgba(0,0,0,.3)}
    .ki-hint{text-align:center;font-size:12.5px;color:var(--muted);margin-top:10px}
    .ki-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
    .ki-card{background:var(--input-bg);border:1px solid var(--border);border-radius:12px;padding:8px;text-align:center}
    .ki-fishbox{background:#173a4c;border-radius:8px;margin-bottom:6px}
    .ki-thumb{width:100%;height:auto;display:block;cursor:pointer}
    .ki-name{font-family:var(--font-display);font-weight:800;color:var(--dark);font-size:13.5px;line-height:1.2;cursor:pointer}
    .ki-rar{font-size:11px;font-weight:800;text-transform:capitalize;margin:2px 0 6px}
    .ki-buy{width:100%;padding:7px;background:var(--kincha);color:#fff8ee;border:none;border-radius:8px;font-weight:800;cursor:pointer}
    .ki-buy:disabled{background:var(--border);color:var(--muted);cursor:not-allowed}
    .ki-pick.ki-picked{border-color:var(--shu);box-shadow:0 0 0 2px var(--shu) inset}
    .ki-rel{margin-top:4px;background:none;border:none;color:var(--muted);font-size:11px;text-decoration:underline;cursor:pointer}
    .ki-selrow{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:10px}
    .ki-slot{width:118px;min-height:92px;background:#173a4c;border:2px dashed var(--border);border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px}
    .ki-slotlbl{font-size:10px;color:#fff8ee;text-align:center;line-height:1.1;margin-top:2px}
    .ki-slotempty{color:var(--muted);font-size:12px}
    .ki-plus{font-size:26px;font-weight:800;color:var(--muted)}
    .ki-fokbtn{display:block;width:100%;padding:11px;background:var(--budou);color:#fff8ee;border:none;border-radius:10px;font-weight:800;font-size:15px;cursor:pointer;margin-bottom:12px}
    .ki-fokbtn:disabled{background:var(--border);color:var(--muted);cursor:not-allowed}
    .ki-reveal{position:fixed;inset:0;background:rgba(20,16,12,.7);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:9998;gap:10px}
    .ki-egg{font-size:70px;animation:ki-wig .35s infinite alternate}
    @keyframes ki-wig{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
    .ki-revealcanvas{background:#173a4c;border-radius:12px;border:3px solid var(--kincha)}
    .ki-revealname{color:#fff8ee;text-align:center;font-size:15px;line-height:1.4}
    .ki-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);background:var(--sumi);color:#fff8ee;padding:10px 16px;border-radius:20px;font-weight:700;font-size:14px;opacity:0;transition:.25s;z-index:9999;pointer-events:none}
    .ki-toast.ki-show{opacity:1;transform:translateX(-50%) translateY(0)}
  `;document.head.appendChild(s);}

  window.KanaKoi={start};
  window.startKoiInit=function(){(window.switchScreen||function(){})('screen-koi');const el=document.getElementById('koi-root');if(el)start(el);};
})();
