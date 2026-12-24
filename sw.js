// Хранит копию приложения на телефоне, чтобы оно открывалось без интернета.
// Страница всегда сначала берётся из сети (так работают обновления), копия — только запасной вариант.
const CACHE = 'mera-087b420787';
// Рисунки техники лежат отдельно, чтобы не скачивать их заново при каждом обновлении приложения.
const PICS = 'meraex-190c8e3ed3';
const PIC_IDS = ["0004", "0005", "0014", "0018", "0024", "0025", "0026", "0027", "0029", "0030", "0031", "0032", "0033", "0042", "0043", "0048", "0049", "0054", "0055", "0056", "0060", "0061", "0066", "0075", "0077", "0078", "0079", "0081", "0086", "0091", "0092", "0093", "0096", "0099", "0101", "0103", "0105", "0107", "0109", "0112", "0113", "0114", "0115", "0117", "0118", "0119", "0120", "0121", "0122", "0123", "0124", "0127", "0129", "0130", "0137", "0138", "0142", "0147", "0152", "0155", "0156", "0157", "0158", "0162", "0183", "0188", "0198", "0199", "0204", "0205", "0206", "0211", "0212", "0216", "0220", "0224", "0226", "0227", "0231", "0239", "0261", "0273", "0279", "0281", "0282", "0284", "0286", "0287", "0288", "0291", "f90_1", "m01", "m02", "m03", "m04", "m05", "m06", "m07", "m08", "m09", "m10", "m11", "m12", "m13", "m14", "m16", "m17", "m18", "m19", "m20", "m21", "m22", "m23", "m24", "m25", "m26", "m27", "m28", "m29", "m30", "m31", "m32", "m33", "m34", "m35", "m36", "m37", "m38", "m39", "m40", "m41", "m42", "m43", "m44", "m45", "m46", "m47", "m48", "m49", "m50"];
const FILES = ['./', './apple-touch-icon.png', './icon-512.png', './manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => (key.startsWith('mera-') && key !== CACHE) || (key.startsWith('meraex-') && key !== PICS)).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Страница просит докачать рисунки уже после запуска, поэтому открытие не замедляется.
self.addEventListener('message', (event) => {
  if (event.data !== 'pics') return;
  event.waitUntil(caches.open(PICS).then(async (cache) => {
    for (const id of PIC_IDS) {
      const url = './ex/' + id + '.webp';
      if (!(await cache.match(url))) await cache.add(new Request(url, { cache: 'reload' })).catch(() => {});
    }
  }));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.endsWith('/version.json')) return;
  if (request.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
    event.respondWith(
      fetch(url.pathname, { cache: 'no-store', credentials: 'same-origin' })
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put('./', copy));
          }
          return response;
        })
        .catch(() => caches.match('./'))
    );
    return;
  }
  event.respondWith(caches.match(request).then((cached) => cached || fetch(request)));
});
