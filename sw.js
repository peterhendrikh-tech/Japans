// Kana Master - Service Worker
// Strategie: NETWORK-FIRST voor het app-shell. Je krijgt dus altijd de nieuwste
// versie zodra er internet is; de cache is puur een offline-vangnet.
// Cloud-functies (Supabase, leaderboard, marktplaats) blijven het netwerk nodig hebben.

const CACHE_NAAM = 'kana-master-v20'; // ← Bump dit nummer bij elke release!
const APP_SHELL = [
    './',
    './index.html',
    './data.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    // Spellen (worden pas geladen als je ze opent, maar staan offline klaar)
    './js/akari-engine.js',
    './js/buizen-engine.js',
    './js/buizenplus-engine.js',
    './js/chess-core.js',
    './js/chess-engine.js',
    './js/chess-openings.js',
    './js/darts-engine.js',
    './js/flood-engine.js',
    './js/flow-engine.js',
    './js/frogger-engine.js',
    './js/gacha-extra.js',
    './js/grammatica-engine.js',
    './js/hashi-engine.js',
    './js/hout-engine.js',
    './js/kanadle-engine.js',
    './js/kintsugi-engine.js',
    './js/koi-engine.js',
    './js/ninja-engine.js',
    './js/nonogram-engine.js',
    './js/patches-engine.js',
    './js/schaak-engine.js',
    './js/slither-engine.js',
    './js/sokoban-engine.js',
    './js/staal-engine.js',
    './js/studio-engine.js',
    './js/sudoku-engine.js',
    './js/woordzoeker-engine.js',
    './js/zip-engine.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAAM).then((cache) => cache.addAll(APP_SHELL)).catch((e) => console.warn('SW install: kon niet alles cachen', e))
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAAM).map((k) => caches.delete(k))))
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Alleen verzoeken binnen dit domein afhandelen. Supabase, Google Fonts en de
    // unpkg-CDN (cross-origin) altijd gewoon via het netwerk laten gaan.
    if (url.origin !== self.location.origin || event.request.method !== 'GET') return;

    // NETWORK-FIRST: probeer altijd eerst het netwerk (verse versie),
    // schrijf het resultaat naar de cache, en val alleen offline terug op de cache.
    event.respondWith(
        // cache: 'no-cache' = altijd bij de server navragen of het bestand gewijzigd is
        // (ETag-check). Zo blijft een oude data.js niet hangen in de HTTP-cache van de browser.
        fetch(event.request, { cache: 'no-cache' })
            .then((response) => {
                if (response && response.ok) {
                    const kopie = response.clone();
                    caches.open(CACHE_NAAM).then((cache) => cache.put(event.request, kopie));
                }
                return response;
            })
            // ignoreSearch: js/spel.js?v=... vindt offline ook de voorgeladen js/spel.js
            .catch(() => caches.match(event.request, { ignoreSearch: true }).then((cached) => cached || caches.match('./index.html')))
    );
});