/* ===== Grammatica: uitleg + invuloefeningen per onderwerp (data: grammaticaData in data.js) =====
   Voortgang (beste score per onderwerp) staat in ecoStatus.grammatica en gaat mee met de cloud-sync. */
(function () {
  const root = () => document.getElementById('grammatica-root');
  const esc = (t) => escHtml(t);
  const LEZING = { 'は': 'wa', 'を': 'o', 'に': 'ni', 'で': 'de', 'が': 'ga', 'の': 'no', 'と': 'to', 'も': 'mo', 'へ': 'e', 'か': 'ka',
    'です': 'desu', 'じゃないです': 'ja nai desu', 'でした': 'deshita', 'ですか': 'desu ka', 'ます': 'masu', 'ません': 'masen',
    'ました': 'mashita', 'ませんでした': 'masen deshita', 'なん': 'nan', 'なに': 'nani', 'どこ': 'doko', 'だれ': 'dare', 'いつ': 'itsu', 'いくら': 'ikura', 'どの': 'dono' };
  const RONDE = 8;
  let ronde = [], index = 0, goed = 0, beantwoord = false, huidigId = null, opties = [];
  let toonRomaji = (() => { try { return localStorage.getItem('gram_romaji') !== 'nee'; } catch (e) { return true; } })();
  const schud = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const voortgang = (id) => ((ecoStatus.grammatica || {})[id]) || { beste: 0, gespeeld: 0 };
  const onderwerp = (id) => grammaticaData.find(t => t.id === id);

  function overzicht() {
    switchScreen('screen-grammatica'); huidigId = null;
    const kaarten = grammaticaData.map(t => { const v = voortgang(t.id);
      return `<button class="gram-kaart" onclick="gramOpen('${t.id}')"><span class="gram-kort">${esc(t.kort)}</span><span class="gram-titel">${esc(t.titel)}</span>
        <span class="gram-score">${v.gespeeld ? `Beste score: ${v.beste}%` : 'Nog niet geoefend'}</span></button>`; }).join('');
    const vm = voortgang('mix');
    root().innerHTML = `<h2>📖 Grammatica</h2>
      <p style="font-size:13px;color:var(--muted);margin-top:-6px;">Kies een onderwerp: eerst een korte uitleg, daarna ${RONDE} invulvragen. Elk goed antwoord levert een muntje op.</p>
      <div class="gram-lijst">${kaarten}
        <button class="gram-kaart" onclick="gramStart('mix')"><span class="gram-kort">🔀</span><span class="gram-titel">Alles door elkaar</span>
        <span class="gram-score">${vm.gespeeld ? `Beste score: ${vm.beste}%` : '10 vragen uit alle onderwerpen'}</span></button></div>
      <button class="btn btn-secondary" onclick="switchScreen('screen-menu')">Terug naar Menu</button>`;
  }
  window.startGrammaticaInit = overzicht;

  window.gramOpen = function (id) {
    const t = onderwerp(id); if (!t) return overzicht(); huidigId = id;
    const vb = t.voorbeelden.map(v => `<div class="gram-vb"><span class="gram-jp">${esc(v[0])}</span><br><i>${esc(v[1])}</i> — ${esc(v[2])}
      <button type="button" class="control-btn" style="font-size:11px;padding:2px 6px;margin-left:4px;" onclick="spreekJapansUit(${esc(JSON.stringify(v[0]))})">🔊</button></div>`).join('');
    root().innerHTML = `<h2>${esc(t.titel)}</h2>
      <div class="settings-section" style="text-align:left;"><p style="margin:0 0 10px;line-height:1.55;">${esc(t.uitleg)}</p>${vb}</div>
      <button class="btn" onclick="gramStart('${t.id}')">✏️ Start oefenen</button>
      <button class="btn btn-secondary" onclick="startGrammaticaInit()">Terug</button>`;
  };

  window.gramStart = function (id) {
    huidigId = id;
    if (id === 'mix') ronde = schud(grammaticaData.flatMap(t => t.oefeningen.map(o => Object.assign({ onderwerp: t.id }, o)))).slice(0, 10);
    else { const t = onderwerp(id); ronde = schud(t.oefeningen.map(o => Object.assign({ onderwerp: t.id }, o))).slice(0, RONDE); }
    index = 0; goed = 0; vraag();
  };

  function vraag() {
    const o = ronde[index]; beantwoord = false; opties = schud(o.opties);
    const t = onderwerp(o.onderwerp);
    const zin = esc(o.zin).replace('＿', '<span class="gram-gat" id="gram-gat">＿＿</span>');
    root().innerHTML = `<h3 id="quiz-progress-title" style="margin-bottom:4px;">${esc(huidigId === 'mix' ? 'Alles door elkaar' : t.titel)}</h3>
      <div style="font-size:12px;color:var(--muted);margin-bottom:12px;">Vraag ${index + 1} van ${ronde.length} · ${goed} goed</div>
      <div class="gram-zin">${zin}</div>
      <div class="gram-romaji" style="display:${toonRomaji ? 'block' : 'none'};">${esc(o.romaji)}</div>
      <div style="color:var(--muted);margin:6px 0 14px;">“${esc(o.vertaling)}”</div>
      <div class="choices-grid">${opties.map((op, i) => `<button class="choice-btn" onclick="gramKies(${i})"><span class="key-hint">${i + 1}</span>
        <span class="choice-text" style="font-size:20px;">${esc(op)}</span>${toonRomaji && LEZING[op] ? `<span style="display:block;font-size:11px;color:var(--muted);">${LEZING[op]}</span>` : ''}</button>`).join('')}</div>
      <div class="feedback" id="gram-feedback"></div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-secondary" style="margin:0;" onclick="gramRomaji()">${toonRomaji ? '🙈 Verberg romaji' : '🔤 Toon romaji'}</button>
        <button class="btn btn-secondary" style="margin:0;" onclick="startGrammaticaInit()">Stoppen</button></div>`;
  }

  window.gramRomaji = function () {
    toonRomaji = !toonRomaji; try { localStorage.setItem('gram_romaji', toonRomaji ? 'ja' : 'nee'); } catch (e) {}
    if (!beantwoord) vraag(); else { document.querySelector('.gram-romaji').style.display = toonRomaji ? 'block' : 'none'; }
  };

  window.gramKies = function (i) {
    if (beantwoord) return; beantwoord = true; laatsteActiviteit = Date.now();
    const o = ronde[index], keuze = opties[i], isGoed = keuze === o.antwoord;
    const knoppen = root().querySelectorAll('.choice-btn');
    knoppen.forEach((k, j) => { if (opties[j] === o.antwoord) { k.style.background = 'rgba(76, 107, 79, 0.18)'; k.style.borderColor = 'var(--success)'; } });
    if (!isGoed) { knoppen[i].style.background = 'rgba(171, 58, 53, 0.18)'; knoppen[i].style.borderColor = 'var(--danger)'; }
    const gat = document.getElementById('gram-gat'); gat.innerText = o.antwoord; gat.classList.add(isGoed ? 'goed' : 'fout');
    spreekJapansUit(o.zin.replace('＿', o.antwoord));
    const fb = document.getElementById('gram-feedback'); const t = onderwerp(o.onderwerp);
    if (isGoed) { goed++; speelGeluid('goed'); try { wijsGachaMuntToe(1); } catch (e) {} fb.style.color = 'var(--success)'; fb.innerHTML = 'Goed zo! 🎉'; }
    else { speelGeluid('fout'); fb.style.color = 'var(--danger)'; fb.innerHTML = `Het juiste antwoord is <b>${esc(o.antwoord)}</b>.<div class="uitleg-kaart">💡 ${esc(t.uitleg)}</div>`; }
    fb.insertAdjacentHTML('beforeend', `<div><button class="btn" style="margin-top:10px;" onclick="gramVolgende()">${index + 1 < ronde.length ? 'Volgende ➜' : 'Bekijk resultaat'} <span style="font-size:11px;opacity:.8;">(Enter)</span></button></div>`);
  };

  window.gramVolgende = function () { if (!beantwoord) return; index++; if (index >= ronde.length) resultaat(); else vraag(); };

  function resultaat() {
    const pct = Math.round(goed / ronde.length * 100);
    ecoStatus.grammatica = ecoStatus.grammatica || {};
    const oud = voortgang(huidigId);
    ecoStatus.grammatica[huidigId] = { beste: Math.max(oud.beste || 0, pct), gespeeld: (oud.gespeeld || 0) + 1, laatst: new Date().toISOString().slice(0, 10) };
    try { saveProgressie(); } catch (e) {}
    if (pct === 100) { try { toonConfetti(); } catch (e) {} }
    root().innerHTML = `<h2>${pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '📚'} ${goed} van de ${ronde.length} goed</h2>
      <p style="font-size:28px;font-weight:800;color:${pct >= 80 ? 'var(--success)' : pct >= 50 ? 'var(--accent)' : 'var(--danger)'};margin:0 0 8px;">${pct}%</p>
      <p style="color:var(--muted);">${pct >= 80 ? 'Dit onderwerp zit er goed in.' : 'Lees de uitleg nog eens en probeer het opnieuw.'}</p>
      <button class="btn" onclick="gramStart('${huidigId}')">🔁 Nog een keer</button>
      ${huidigId !== 'mix' ? `<button class="btn" style="background:var(--budou);" onclick="gramOpen('${huidigId}')">📖 Uitleg bekijken</button>` : ''}
      <button class="btn btn-secondary" onclick="startGrammaticaInit()">Ander onderwerp</button>`;
  }

  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('screen-grammatica').classList.contains('active') || !ronde.length) return;
    if (/^[1-4]$/.test(e.key) && !beantwoord && root().querySelector('.choice-btn')) { e.preventDefault(); gramKies(Number(e.key) - 1); }
    else if (e.key === 'Enter' && beantwoord && root().querySelector('#gram-feedback')) { e.preventDefault(); gramVolgende(); }
  });
})();
