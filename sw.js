// Хранит копию приложения на телефоне, чтобы оно открывалось без интернета.
// Страница всегда сначала берётся из сети (так работают обновления), копия — только запасной вариант.
const CACHE = 'mera-6d00cf191b';
// Рисунки техники лежат отдельно, чтобы не скачивать их заново при каждом обновлении приложения.
const PICS = 'meraex-639709728d';
const PIC_IDS = ["0004", "0005", "0014", "0018", "0024", "0025", "0027", "0028", "0029", "0030", "0031", "0032", "0033", "0038", "0042", "0043", "0048", "0049", "0054", "0055", "0056", "0061", "0066", "0075", "0077", "0078", "0079", "0081", "0086", "0091", "0092", "0093", "0096", "0098", "0099", "0101", "0103", "0105", "0107", "0109", "0112", "0113", "0114", "0115", "0117", "0118", "0119", "0120", "0121", "0122", "0123", "0124", "0127", "0129", "0130", "0137", "0138", "0142", "0147", "0152", "0155", "0156", "0157", "0158", "0162", "0183", "0188", "0198", "0204", "0205", "0206", "0211", "0212", "0216", "0220", "0224", "0226", "0227", "0231", "0239", "0261", "0273", "0279", "0281", "0282", "0284", "0286", "0287", "0288", "0291", "c09", "c46", "f90_1", "s23", "s24", "s47"];
// База товаров с марками: тоже отдельно, меняется редко.
const BRANDS = 'merabr-29bf6226aa';
// Распознавание фото: большие файлы, сохраняются после первого использования.
const OCR = 'meraoc-6a76a77d88';
const FILES = ['./', './apple-touch-icon.png', './icon-512.png', './manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => (key.startsWith('mera-') && key !== CACHE) || (key.startsWith('meraex-') && key !== PICS) || (key.startsWith('merabr-') && key !== BRANDS) || (key.startsWith('meraoc-') && key !== OCR)).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Страница просит докачать рисунки уже после запуска, поэтому открытие не замедляется.
self.addEventListener('message', (event) => {
  if (event.data !== 'pics' && event.data !== 'extra') return;
  event.waitUntil(caches.open(BRANDS).then(async (cache) => {
    const url = './brands.js?29bf6226aa';
    if (!(await cache.match(url))) await cache.add(new Request(url, { cache: 'reload' })).catch(() => {});
  }));
  event.waitUntil(caches.open(PICS).then(async (cache) => {
    for (const id of PIC_IDS) {
      const url = './ex/' + id + '.webp?639709728d';
      if (!(await cache.match(url))) await cache.add(new Request(url, { cache: 'reload' })).catch(() => {});
    }
  }));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.endsWith('/version.json')) return;
  if (url.pathname.includes('/ocr/')) {
    event.respondWith(caches.open(OCR).then(async (cache) => {
      const cached = await cache.match(url.pathname);
      if (cached) return cached;
      const response = await fetch(request, { cache: 'no-cache' });
      if (response.ok) event.waitUntil(cache.put(url.pathname, response.clone()));
      return response;
    }));
    return;
  }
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
