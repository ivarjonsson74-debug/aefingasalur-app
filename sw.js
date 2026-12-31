/* Æfingasalur v4.4 offline-first Service Worker (app shell v8 + persistent media cache with 206 Range support). */
const CACHE = 'aefingasalur-pwa-v8';
const MEDIA_CACHE = 'aefingasalur-media-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
];
const CLIPS = [
  './clips/p0_idle.mp4',
  './clips/p0_warm.mp4',
  './clips/p0_glance.mp4',
  './clips/p0_frown.mp4',
  './clips/p1_idle.mp4',
  './clips/p1_warm.mp4',
  './clips/p1_glance.mp4',
  './clips/p1_frown.mp4',
  './clips/p2_idle.mp4',
  './clips/p2_warm.mp4',
  './clips/p2_glance.mp4',
  './clips/p2_frown.mp4',
  './clips/p3_idle.mp4',
  './clips/p3_warm.mp4',
  './clips/p3_glance.mp4',
  './clips/p3_frown.mp4',
  './clips/p4_idle.mp4',
  './clips/p4_warm.mp4',
  './clips/p4_glance.mp4',
  './clips/p4_frown.mp4',
  './clips/p5_idle.mp4',
  './clips/p5_warm.mp4',
  './clips/p5_glance.mp4',
  './clips/p5_frown.mp4'
];

async function respondWithRange(req, fullRes) {
  const range = req.headers.get('range');
  if (!range) {
    const headers = new Headers(fullRes.headers);
    headers.set('Accept-Ranges', 'bytes');
    if (!headers.has('Content-Type')) headers.set('Content-Type', 'video/mp4');
    return new Response(fullRes.body, { status: 200, statusText: 'OK', headers });
  }
  const buf = await fullRes.arrayBuffer();
  const total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  if (!m) return new Response(buf, { status: 200, headers: { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': String(total) } });
  let start, end;
  if (m[1] === '' && m[2] !== '') {
    const suffix = parseInt(m[2], 10);
    start = Math.max(0, total - suffix);
    end = total - 1;
  } else {
    start = parseInt(m[1], 10) || 0;
    end = m[2] !== '' ? Math.min(parseInt(m[2], 10), total - 1) : total - 1;
  }
  if (start >= total || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  }
  const chunk = buf.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': 'video/mp4',
      'Accept-Ranges': 'bytes',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
      'Content-Length': String(chunk.byteLength),
    },
  });
}

async function handleClipFetch(req, url) {
  const cache = await caches.open(MEDIA_CACHE);
  const key = new Request(url.origin + url.pathname);
  let full = await cache.match(key);
  if (!full) {
    const net = await fetch(key);
    if (net && net.ok && net.status === 200) {
      await cache.put(key, net.clone());
      full = net;
    } else {
      return net;
    }
  }
  return respondWithRange(req, full);
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== MEDIA_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => caches.open(MEDIA_CACHE).then(cache =>
        Promise.allSettled(CLIPS.map(async rel => {
          const hit = await cache.match(rel);
          if (!hit) {
            const res = await fetch(rel);
            if (res && res.ok && res.status === 200) await cache.put(rel, res);
          }
        }))
      ).catch(() => {}))
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.endsWith('/sw.js')) return;

  if (url.pathname.includes('/clips/') && url.pathname.endsWith('.mp4')) {
    event.respondWith(handleClipFetch(req, url));
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      if (req.mode === 'navigate') return caches.match('./index.html');
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
