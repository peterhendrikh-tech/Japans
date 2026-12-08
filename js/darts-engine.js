/* ============================================================
   Kana Master · Kana Darts (ダーツ)
   Op het bord staan 20 kana. Bovenaan staat een doel in romaji
   (of andersom); gooi je pijl in het juiste vak.
   Mikken: houd muis/vinger ingedrukt -> vizier wiebelt (en wordt
   na ~2 s vasthouden steeds onrustiger), loslaten = gooien.
   Scoren: goed vak 10 · dubbel ×2 · triple ×3 · perfecte beurt +25.
   Een goede treffer telt mee als voortgang (verhoogScore = ook munt).
   Blootgesteld: window.startDartsInit(), window.KanaDarts
   ============================================================ */
(function () {
  const BEURTEN = 7, PIJLEN = 3, SEGMENTEN = 20;
  const PUNT_GOED = 10, BONUS_PERFECT = 25, PUNT_BULL = 5, PUNT_BULLSEYE = 10;
  // Stralen als fractie van de buitenrand van de dubbele ring (ringen iets breder dan echt, anders onspeelbaar op mobiel)
  const R_BULLSEYE = 0.045, R_BULL = 0.10, R_TRIPLE_IN = 0.53, R_TRIPLE_UIT = 0.62, R_DUBBEL_IN = 0.89, R_DUBBEL_UIT = 1.0;
  const R_LABEL = 1.135;           // middelpunt van de labelring (t.o.v. dubbel-buitenrand)
  const R_RAND = 1.27;             // buitenrand van het bord
  const WIEBEL = { rustig: 0.035, normaal: 0.06, wiebelig: 0.095 }; // amplitude t.o.v. R_DUBBEL_UIT
  const LS = {
    get: (k, f) => { try { const v = localStorage.getItem(k); return v == null ? f : JSON.parse(v); } catch (e) { return f; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cssVar = (n, f) => { const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return v || f; };
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  // ---------- data ----------
  function kanaPool(schrift) {
    const alle = (typeof kanaData !== 'undefined') ? kanaData : [];
    // Alleen losse tekens (geen combinaties, kleine tsu, lange klinkers, extra klanken): die passen in een vak.
    const los = alle.filter(k => k.kana && [...k.kana].length === 1 && !/Combinaties|Kleine|Lange|Extra/.test(k.groep || ''));
    if (schrift === 'beide') return los;
    return los.filter(k => (k.type || '').toLowerCase() === schrift);
  }
  function scoreVan(item) {
    try { const p = (typeof progressieKana !== 'undefined') ? progressieKana : {}; const s = (typeof itemSleutel === 'function') ? itemSleutel(item) : item.kana; return p[s] || 0; } catch (e) { return 0; }
  }
  const gewicht = (item) => 6 - Math.min(5, scoreVan(item)); // zwakke kana komen vaker voor
  function gewogenKeuze(lijst) {
    const tot = lijst.reduce((s, i) => s + gewicht(i), 0); let r = Math.random() * tot;
    for (const i of lijst) { r -= gewicht(i); if (r <= 0) return i; }
    return lijst[lijst.length - 1];
  }
  function maakBord(pool) {
    // 20 vakken, elk met unieke kana én unieke romaji (anders is 'ji' of 'zu' dubbelzinnig).
    const bord = [], romaji = new Set(), kana = new Set(); let rest = pool.slice(), pogingen = 0;
    while (bord.length < SEGMENTEN && rest.length && pogingen++ < 2000) {
      const k = gewogenKeuze(rest); rest = rest.filter(x => x !== k);
      if (romaji.has(k.romaji) || kana.has(k.kana)) continue;
      bord.push(k); romaji.add(k.romaji); kana.add(k.kana);
    }
    return bord;
  }

  // ---------- staat ----------
  let root, cv, ctx, maat = 360, dpr = 1, raf = 0;
  let inst, pool, bord, doel, vorigDoel, beurt, pijl, score, goedAantal, gegooid, beurtGoed, gemist, pijlen, mik, vlucht, pauze, flitsVak, afgelopen;

  function start(container) {
    root = container; stop();
    inst = Object.assign({ schrift: 'hiragana', richting: 'kana', wiebel: 'normaal' }, LS.get('kp-darts-inst', {}));
    injectStyle(); toonStartscherm();
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; window.removeEventListener('resize', schaal); }

  function toonStartscherm() {
    stop();
    const best = LS.get('kp-darts-best', 0);
    const keuze = (naam, waarden) => waarden.map(([w, l]) => `<button class="dt-keuze ${inst[naam] === w ? 'actief' : ''}" data-naam="${naam}" data-w="${w}">${l}</button>`).join('');
    root.innerHTML = `
      <div class="dt-wrap">
        <div class="dt-head"><div class="dt-title">🎯 Kana Darts</div><div class="dt-chip">🏅 Record: ${best}</div></div>
        <p class="dt-uitleg">Bovenaan staat een doel. Houd je muis of vinger ingedrukt om te mikken: het vizier wiebelt, en hoe langer je vasthoudt, hoe onrustiger je arm wordt. Laat los om te gooien. Goed vak = 10 punten, dubbele ring ×2, triple ring ×3. Drie keer raak in één beurt = +25.</p>
        <div class="dt-instelling"><span>Schrift</span><div>${keuze('schrift', [['hiragana', 'あ Hiragana'], ['katakana', 'ア Katakana'], ['beide', 'Beide']])}</div></div>
        <div class="dt-instelling"><span>Op het bord</span><div>${keuze('richting', [['kana', 'Kana (doel in romaji)'], ['romaji', 'Romaji (doel in kana)']])}</div></div>
        <div class="dt-instelling"><span>Hand</span><div>${keuze('wiebel', [['rustig', '🧘 Rustig'], ['normaal', '✋ Normaal'], ['wiebelig', '🍶 Wiebelig']])}</div></div>
        <button class="btn" id="dt-start" style="margin-top:14px;">🎯 Start (${BEURTEN} beurten × ${PIJLEN} pijlen)</button>
        <button class="btn btn-secondary" id="dt-terug" style="margin-top:8px;">Terug naar menu</button>
      </div>`;
    root.querySelectorAll('.dt-keuze').forEach(b => b.onclick = () => { inst[b.dataset.naam] = b.dataset.w; LS.set('kp-darts-inst', inst); toonStartscherm(); });
    root.querySelector('#dt-start').onclick = startSpel;
    root.querySelector('#dt-terug').onclick = terug;
  }
  function terug() { stop(); (window.switchScreen || function () {})('screen-menu'); }

  function startSpel() {
    pool = kanaPool(inst.schrift);
    if (pool.length < SEGMENTEN) { root.querySelector('.dt-uitleg').innerHTML = '⚠️ Te weinig kana gevonden. Controleer of data.js volledig geladen is.'; return; }
    beurt = 1; pijl = 0; score = 0; goedAantal = 0; gegooid = 0; beurtGoed = 0; gemist = new Map(); pijlen = []; mik = null; vlucht = null; pauze = false; flitsVak = null; afgelopen = false; vorigDoel = null;
    root.innerHTML = `
      <div class="dt-wrap">
        <div class="dt-head">
          <div class="dt-title">🎯 Kana Darts</div>
          <div class="dt-meta"><span class="dt-chip" id="dt-beurt"></span><span class="dt-chip" id="dt-score"></span></div>
        </div>
        <div class="dt-doel"><span class="dt-doel-label">Gooi op</span><span id="dt-doel" class="dt-doel-tekst"></span><span id="dt-pijlen" class="dt-pijlen"></span></div>
        <div class="dt-boardwrap"><canvas id="dt-canvas"></canvas></div>
        <div class="dt-status" id="dt-status">Houd ingedrukt om te mikken, laat los om te gooien.</div>
        <button class="btn btn-secondary" id="dt-stop" style="margin-top:6px;">Stoppen</button>
      </div>`;
    cv = root.querySelector('#dt-canvas'); ctx = cv.getContext('2d');
    root.querySelector('#dt-stop').onclick = () => { stop(); toonStartscherm(); };
    cv.addEventListener('pointerdown', pDown); cv.addEventListener('pointermove', pMove);
    cv.addEventListener('pointerup', pUp); cv.addEventListener('pointercancel', () => { mik = null; });
    cv.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('resize', schaal); schaal();
    nieuweBeurt(); lus();
  }

  function schaal() {
    if (!cv) return;
    const wrap = cv.parentElement; maat = Math.max(240, Math.min(420, (wrap.clientWidth || 360)));
    dpr = window.devicePixelRatio || 1;
    cv.style.width = maat + 'px'; cv.style.height = maat + 'px';
    cv.width = Math.round(maat * dpr); cv.height = Math.round(maat * dpr);
  }
  const middelpunt = () => maat / 2;
  const straal = () => maat / 2 / R_RAND * 0.98; // R_DUBBEL_UIT in css-pixels

  function nieuweBeurt() { bord = maakBord(pool); pijlen = []; pijl = 0; beurtGoed = 0; nieuwDoel(); hud(); }
  function nieuwDoel() {
    let kandidaten = bord.filter(k => k !== vorigDoel); doel = gewogenKeuze(kandidaten); vorigDoel = doel;
    const el = root.querySelector('#dt-doel');
    el.textContent = inst.richting === 'kana' ? doel.romaji : doel.kana;
    el.classList.toggle('jp', inst.richting !== 'kana');
  }
  function hud() {
    root.querySelector('#dt-beurt').textContent = `Beurt ${beurt}/${BEURTEN}`;
    root.querySelector('#dt-score').textContent = `⭐ ${score}`;
    root.querySelector('#dt-pijlen').textContent = '➶'.repeat(PIJLEN - pijl) + '·'.repeat(pijl);
  }
  function status(html, kleur) { const s = root.querySelector('#dt-status'); if (s) { s.innerHTML = html; s.style.color = kleur || ''; } }

  // ---------- invoer ----------
  function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function pDown(e) {
    if (pauze || vlucht || afgelopen) return;
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    const p = pos(e); const off = e.pointerType === 'touch' ? 70 : 0; // vizier boven je vinger, anders zie je niks
    mik = { bx: p.x, by: p.y - off, off, t0: performance.now(), fase: Math.random() * 10 };
    if (typeof laatsteActiviteit !== 'undefined') { try { laatsteActiviteit = Date.now(); } catch (_) {} }
  }
  function pMove(e) { if (!mik) return; const p = pos(e); mik.bx = p.x; mik.by = p.y - mik.off; }
  function pUp(e) { if (!mik) return; const v = vizier(performance.now()); mik = null; gooi(v.x, v.y); }

  function vizier(nu) {
    const t = (nu - mik.t0) / 1000, R = straal();
    const moe = 1 + Math.max(0, t - 2) * 0.55;                     // na 2 s vasthouden wordt je arm moe
    const A = WIEBEL[inst.wiebel] * R * moe;
    const f = t + mik.fase;
    return { x: mik.bx + A * (Math.sin(f * 2.3) + 0.35 * Math.sin(f * 5.1)), y: mik.by + A * (Math.sin(f * 1.7 + 1.3) + 0.35 * Math.cos(f * 4.3)) };
  }

  // ---------- gooien & scoren ----------
  function raak(x, y) {
    const c = middelpunt(), R = straal(); const dx = x - c, dy = y - c; const r = Math.hypot(dx, dy) / R;
    if (r <= R_BULLSEYE) return { soort: 'bullseye' };
    if (r <= R_BULL) return { soort: 'bull' };
    if (r > R_DUBBEL_UIT) return { soort: 'mis' };
    let hoek = Math.atan2(dx, -dy) * 180 / Math.PI; // 0° = boven, met de klok mee
    const vak = Math.floor((((hoek + 360 / SEGMENTEN / 2) % 360) + 360) % 360 / (360 / SEGMENTEN));
    const factor = (r >= R_DUBBEL_IN) ? 2 : (r >= R_TRIPLE_IN && r <= R_TRIPLE_UIT) ? 3 : 1;
    return { soort: 'vak', vak, factor };
  }

  function gooi(x, y) {
    const R = straal(); x += gauss() * 0.012 * R; y += gauss() * 0.012 * R; // kleine extra spreiding bij het loslaten
    vlucht = { x, y, t0: performance.now() };
    setTimeout(() => { vlucht = null; land(x, y); }, 230);
  }

  function land(x, y) {
    pijlen.push({ x, y }); pijl++; gegooid++;
    const h = raak(x, y); const doelVak = bord.indexOf(doel);
    const label = (k) => inst.richting === 'kana' ? `<span class="jp">${esc(k.kana)}</span> (${esc(k.romaji)})` : `${esc(k.romaji)} (<span class="jp">${esc(k.kana)}</span>)`;
    if (h.soort === 'vak' && h.vak === doelVak) {
      const pnt = PUNT_GOED * h.factor; score += pnt; goedAantal++; beurtGoed++;
      const extra = h.factor === 3 ? ' TRIPLE!' : h.factor === 2 ? ' Dubbel!' : '';
      status(`🎯 Raak! <span class="jp">${esc(doel.kana)}</span> = ${esc(doel.romaji)} · +${pnt}${extra}`, 'var(--success)');
      try { speelGeluid('goed'); } catch (_) {}
      try { spreekJapansUit(doel.kana); } catch (_) {}
      try { if (typeof verhoogScore === 'function') verhoogScore(doel); } catch (e) { console.warn('verhoogScore (darts):', e); }
    } else {
      gemist.set(doel.kana, doel);
      flitsVak = { vak: doelVak, tot: performance.now() + 1200 };
      let tekst;
      if (h.soort === 'bullseye') { score += PUNT_BULLSEYE; tekst = `🔴 Bullseye! +${PUNT_BULLSEYE}, maar het doel was ${label(doel)}`; }
      else if (h.soort === 'bull') { score += PUNT_BULL; tekst = `🟢 Bull, +${PUNT_BULL}. Het doel was ${label(doel)}`; }
      else if (h.soort === 'mis') tekst = `💨 Naast het bord. Het doel was ${label(doel)}`;
      else tekst = `❌ Je raakte ${label(bord[h.vak])}. Het doel was ${label(doel)}`;
      status(tekst, 'var(--danger)');
      try { speelGeluid('fout'); } catch (_) {}
      try { spreekJapansUit(doel.kana); } catch (_) {}
    }
    if (pijl >= PIJLEN) {
      if (beurtGoed === PIJLEN) { score += BONUS_PERFECT; setTimeout(() => status(`✨ Perfecte beurt! +${BONUS_PERFECT}`, 'var(--accent)'), 900); }
      hud(); pauze = true;
      setTimeout(() => {
        pauze = false;
        if (beurt >= BEURTEN) return einde();
        beurt++; nieuweBeurt(); status('Nieuwe beurt, nieuw bord. Houd ingedrukt om te mikken.', '');
      }, 1900);
    } else { nieuwDoel(); hud(); }
  }

  function einde() {
    afgelopen = true; stop();
    const best = LS.get('kp-darts-best', 0); const record = score > best; if (record) LS.set('kp-darts-best', score);
    const pct = gegooid ? Math.round(goedAantal / gegooid * 100) : 0;
    const oefen = [...gemist.values()].slice(0, 12).map(k => `<span class="dt-oefen"><span class="jp">${esc(k.kana)}</span> ${esc(k.romaji)}</span>`).join('');
    root.innerHTML = `
      <div class="dt-wrap dt-einde">
        <div class="dt-title">🎯 Kana Darts</div>
        <div class="dt-eindscore">${score}</div>
        <div class="dt-sub">${record ? '🏅 Nieuw record!' : `Record: ${Math.max(best, score)}`}</div>
        <div class="dt-stats"><div><b>${goedAantal}</b>/${gegooid}<br><small>raak</small></div><div><b>${pct}%</b><br><small>nauwkeurig</small></div></div>
        ${oefen ? `<div class="dt-sub" style="margin-top:12px;">Deze waren lastig:</div><div class="dt-oefenlijst">${oefen}</div>` : '<div class="dt-sub" style="margin-top:12px;">Geen enkele fout! 🎉</div>'}
        <button class="btn" id="dt-opnieuw" style="margin-top:16px;">🔁 Nog een potje</button>
        <button class="btn btn-secondary" id="dt-instellingen" style="margin-top:8px;">⚙️ Instellingen</button>
        <button class="btn btn-secondary" id="dt-terug" style="margin-top:8px;">Terug naar menu</button>
      </div>`;
    root.querySelector('#dt-opnieuw').onclick = startSpel;
    root.querySelector('#dt-instellingen').onclick = toonStartscherm;
    root.querySelector('#dt-terug').onclick = terug;
    if (record && score > 0) confetti();
  }

  // ---------- tekenen ----------
  function lus() {
    // Stop vanzelf zodra het scherm niet meer zichtbaar is (bijv. via een andere route weg genavigeerd).
    if (!cv || !cv.isConnected || !cv.offsetParent) { raf = 0; return; }
    teken(performance.now()); raf = requestAnimationFrame(lus);
  }

  function teken(nu) {
    const c = middelpunt(), R = straal();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, maat, maat);
    const kl = {
      rand: '#1d1a17', zwart: '#2b2420', creme: '#efe3c8', rood: cssVar('--shu', '#ab3a35'), groen: cssVar('--matsuba', '#4c6b4f'),
      draad: 'rgba(200,190,170,.55)', label: '#f6f0e3', goud: cssVar('--kincha', '#b8893f')
    };
    // buitenrand met labelring
    ctx.beginPath(); ctx.arc(c, c, R * R_RAND, 0, Math.PI * 2); ctx.fillStyle = kl.rand; ctx.fill();
    const seg = Math.PI * 2 / SEGMENTEN; const start0 = -Math.PI / 2 - seg / 2;
    const ring = (rIn, rUit, kleurFn) => {
      for (let i = 0; i < SEGMENTEN; i++) {
        const a0 = start0 + i * seg, a1 = a0 + seg;
        ctx.beginPath(); ctx.arc(c, c, R * rUit, a0, a1); ctx.arc(c, c, R * rIn, a1, a0, true); ctx.closePath();
        ctx.fillStyle = kleurFn(i); ctx.fill();
      }
    };
    ring(R_DUBBEL_IN, R_DUBBEL_UIT, i => i % 2 ? kl.groen : kl.rood);
    ring(R_TRIPLE_UIT, R_DUBBEL_IN, i => i % 2 ? kl.creme : kl.zwart);
    ring(R_TRIPLE_IN, R_TRIPLE_UIT, i => i % 2 ? kl.groen : kl.rood);
    ring(R_BULL, R_TRIPLE_IN, i => i % 2 ? kl.creme : kl.zwart);
    // flits: het goede vak oplichten na een misser (leermoment)
    if (flitsVak && nu < flitsVak.tot && flitsVak.vak >= 0) {
      const a0 = start0 + flitsVak.vak * seg, a1 = a0 + seg; const alpha = 0.35 + 0.25 * Math.sin(nu / 90);
      ctx.beginPath(); ctx.arc(c, c, R * R_RAND * 0.995, a0, a1); ctx.arc(c, c, R * R_BULL, a1, a0, true); ctx.closePath();
      ctx.fillStyle = `rgba(255,215,90,${alpha})`; ctx.fill();
    }
    // bull
    ctx.beginPath(); ctx.arc(c, c, R * R_BULL, 0, Math.PI * 2); ctx.fillStyle = kl.groen; ctx.fill();
    ctx.beginPath(); ctx.arc(c, c, R * R_BULLSEYE, 0, Math.PI * 2); ctx.fillStyle = kl.rood; ctx.fill();
    // draden
    ctx.strokeStyle = kl.draad; ctx.lineWidth = 1;
    for (let i = 0; i < SEGMENTEN; i++) { const a = start0 + i * seg; ctx.beginPath(); ctx.moveTo(c + Math.cos(a) * R * R_BULL, c + Math.sin(a) * R * R_BULL); ctx.lineTo(c + Math.cos(a) * R * R_DUBBEL_UIT, c + Math.sin(a) * R * R_DUBBEL_UIT); ctx.stroke(); }
    [R_BULLSEYE, R_BULL, R_TRIPLE_IN, R_TRIPLE_UIT, R_DUBBEL_IN, R_DUBBEL_UIT].forEach(r => { ctx.beginPath(); ctx.arc(c, c, R * r, 0, Math.PI * 2); ctx.stroke(); });
    // labels
    const jp = inst.richting === 'kana';
    ctx.fillStyle = kl.label; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    bord.forEach((k, i) => {
      const a = start0 + (i + 0.5) * seg; const t = jp ? k.kana : k.romaji;
      const fs = jp ? R * 0.15 : R * (t.length >= 3 ? 0.095 : 0.12);
      ctx.font = `700 ${fs}px ${jp ? "'Noto Sans JP','Zen Maru Gothic',sans-serif" : "'Zen Maru Gothic','Segoe UI',sans-serif"}`;
      ctx.fillText(t, c + Math.cos(a) * R * R_LABEL, c + Math.sin(a) * R * R_LABEL + (jp ? fs * 0.04 : 0));
    });
    // pijlen in het bord
    pijlen.forEach(p => tekenPijl(p.x, p.y, 1, kl.goud));
    // pijl in de lucht
    if (vlucht) { const f = Math.min(1, (nu - vlucht.t0) / 230); tekenPijl(vlucht.x, vlucht.y, 2.6 - 1.6 * f, kl.goud, 1 - f); }
    // vizier
    if (mik) {
      const v = vizier(nu); const moe = Math.max(0, (nu - mik.t0) / 1000 - 2);
      ctx.strokeStyle = moe > 0 ? 'rgba(255,120,90,.95)' : 'rgba(255,255,255,.95)'; ctx.lineWidth = 2;
      ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 4;
      ctx.beginPath(); ctx.arc(v.x, v.y, 9, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(v.x - 15, v.y); ctx.lineTo(v.x - 4, v.y); ctx.moveTo(v.x + 4, v.y); ctx.lineTo(v.x + 15, v.y);
      ctx.moveTo(v.x, v.y - 15); ctx.lineTo(v.x, v.y - 4); ctx.moveTo(v.x, v.y + 4); ctx.lineTo(v.x, v.y + 15); ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }
  function tekenPijl(x, y, s, goud, schaduwOffset = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (schaduwOffset > 0) { ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.ellipse(6 * schaduwOffset, 10 * schaduwOffset, 4, 2, 0, 0, Math.PI * 2); ctx.fillStyle = '#000'; ctx.fill(); ctx.globalAlpha = 1; }
    // schacht schuin naar rechtsonder, punt op (0,0)
    ctx.strokeStyle = '#d8d2c4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(9, 9); ctx.stroke();
    ctx.strokeStyle = goud; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(8, 8); ctx.lineTo(15, 15); ctx.stroke();
    ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(14, 14); ctx.lineTo(22, 15); ctx.lineTo(19, 19); ctx.lineTo(15, 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function confetti() {
    const em = ['🎯', '✨', '🎉', '🏅'];
    for (let i = 0; i < 14; i++) { const s = document.createElement('div'); s.className = 'dt-confetti'; s.textContent = em[i % em.length]; s.style.left = (Math.random() * 100) + '%'; s.style.animationDelay = (Math.random() * 0.3) + 's'; root.querySelector('.dt-wrap').appendChild(s); setTimeout(() => s.remove(), 1700); }
  }

  function injectStyle() {
    if (document.getElementById('dt-style')) return;
    const s = document.createElement('style'); s.id = 'dt-style'; s.textContent = `
      .dt-wrap{position:relative;overflow:hidden}
      .dt-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px}
      .dt-title{font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--dark)}
      .dt-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
      .dt-chip{background:var(--input-bg);border:1px solid var(--border);border-radius:20px;padding:4px 10px;font-size:14px;font-weight:700;white-space:nowrap}
      .dt-uitleg{font-size:13px;color:var(--muted);line-height:1.5;margin:0 0 12px}
      .dt-instelling{display:flex;flex-direction:column;gap:6px;margin:10px 0;text-align:left}
      .dt-instelling>span{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
      .dt-instelling>div{display:flex;gap:6px;flex-wrap:wrap}
      .dt-keuze{flex:1 1 auto;background:var(--input-bg);border:2px solid var(--border);border-radius:10px;padding:8px 10px;font-weight:700;font-size:14px;color:var(--dark);cursor:pointer;font-family:inherit}
      .dt-keuze.actief{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 12%,var(--input-bg))}
      .dt-doel{display:flex;align-items:center;justify-content:center;gap:12px;background:var(--input-bg);border:1px solid var(--border);border-radius:14px;padding:8px 12px;margin-bottom:10px}
      .dt-doel-label{font-size:12px;font-weight:800;text-transform:uppercase;color:var(--muted)}
      .dt-doel-tekst{font-family:var(--font-display);font-size:36px;font-weight:800;color:var(--dark);min-width:60px;text-align:center;line-height:1.1}
      .dt-pijlen{font-size:18px;color:var(--accent);letter-spacing:2px;min-width:54px}
      .dt-boardwrap{display:flex;justify-content:center}
      #dt-canvas{touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;border-radius:50%}
      .dt-status{text-align:center;font-size:14px;color:var(--muted);margin:10px 0 4px;min-height:40px;font-weight:700;line-height:1.4}
      .dt-einde{text-align:center}
      .dt-eindscore{font-family:var(--font-display);font-size:64px;font-weight:900;color:var(--accent);line-height:1.1;margin-top:8px}
      .dt-sub{color:var(--muted);font-weight:700;font-size:14px}
      .dt-stats{display:flex;justify-content:center;gap:28px;margin-top:14px;font-size:22px;color:var(--dark)}
      .dt-stats small{font-size:12px;color:var(--muted)}
      .dt-oefenlijst{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}
      .dt-oefen{background:var(--input-bg);border:1px solid var(--border);border-radius:10px;padding:4px 10px;font-weight:700}
      .dt-oefen .jp{font-size:20px;margin-right:4px}
      .dt-confetti{position:absolute;top:-10px;font-size:22px;pointer-events:none;animation:dt-val 1.6s ease-in forwards;z-index:50}
      @keyframes dt-val{to{transform:translateY(520px) rotate(220deg);opacity:0}}
    `; document.head.appendChild(s);
  }

  window.KanaDarts = { start };
  window.startDartsInit = function () { (window.switchScreen || function () {})('screen-darts'); const el = document.getElementById('darts-root'); if (el) start(el); };
})();
