'use strict';

/* Service worker SI PERETAS (PWA offline-online).
   - App shell: cache-first, jadi aplikasi tetap terbuka tanpa sinyal.
   - Tile satelit Esri/OpenStreetMap yang pernah dibuka: stale-while-revalidate
     dengan batas jumlah cache, jadi area peta yang sudah dilihat
     tetap tampil offline. Tile yang belum pernah dibuka butuh internet.
   - Library CDN (Leaflet): stale-while-revalidate. */

const VERSI = 'v33';
const CACHE_SHELL = 'pertanahan-shell-' + VERSI;
const CACHE_TILE = 'pertanahan-tile-osm-' + VERSI;
const CACHE_CDN = 'pertanahan-cdn-' + VERSI;
const MAKS_TILE = 600;

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './logo-siperetas-v3.svg',
  './leaflet.css',
  './leaflet.js',
  './icons/dashboard.svg','./icons/desa.svg','./icons/penguasaan.svg',
  './icons/pelepasan.svg','./icons/pembatalan.svg','./icons/rekap.svg','./icons/bidang.svg',
  './icons/pihak.svg','./icons/transaksi.svg','./icons/peta.svg',
  './icons/arsip.svg','./icons/riwayat.svg'
];

const CDN = [];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const shell = await caches.open(CACHE_SHELL);
    await shell.addAll(SHELL);
    // hero.svg opsional (gambar tampilan awal): tidak menggagalkan install bila belum ada.
    await Promise.allSettled(['./hero.svg'].map(url => shell.add(url)));
    // CDN bersifat pelengkap: kegagalan satu file tidak menggagalkan install.
    const cdn = await caches.open(CACHE_CDN);
    await Promise.allSettled(CDN.map(url => cdn.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const aktif = [CACHE_SHELL, CACHE_TILE, CACHE_CDN];
    const semua = await caches.keys();
    await Promise.all(semua.filter(n => !aktif.includes(n)).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

async function batasiCache(nama, maks) {
  const cache = await caches.open(nama);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - maks; i++) {
    await cache.delete(keys[i]);
  }
}

async function staleWhileRevalidate(request, namaCache, maks) {
  const cache = await caches.open(namaCache);
  const tersimpan = await cache.match(request);
  const jaringan = fetch(request).then(async response => {
    if (response && (response.ok || response.type === 'opaque')) {
      await cache.put(request, response.clone());
      if (maks) await batasiCache(namaCache, maks);
    }
    return response;
  }).catch(() => null);
  return tersimpan || (await jaringan) || new Response('', { status: 504, statusText: 'Offline' });
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // Tile peta satelit Esri + OpenStreetMap.
  if (url.hostname === 'tile.openstreetmap.org' || url.hostname === 'server.arcgisonline.com') {
    event.respondWith(staleWhileRevalidate(request, CACHE_TILE, MAKS_TILE));
    return;
  }

  // Library dari CDN.
  if (url.hostname === 'unpkg.com') {
    event.respondWith(staleWhileRevalidate(request, CACHE_CDN, 0));
    return;
  }

  // Navigasi halaman: cache-first, fallback ke index.html saat offline.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_SHELL);
      const tersimpan = await cache.match('./index.html');
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put('./index.html', response.clone());
        return response;
      } catch {
        return tersimpan || new Response('SI PERETAS sedang offline dan belum tersimpan di perangkat ini.', {
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }

  // Aset satu origin (manifest, ikon, dll): cache-first.
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_SHELL);
      const tersimpan = await cache.match(request);
      if (tersimpan) return tersimpan;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })());
  }
});
