/* DATA: simpan rangka laman sahaja supaya aplikasi dibuka pantas.
   Data murid TIDAK disimpan: panggilan ke Apps Script (domain lain, POST) tidak melalui fail ini. */
var C = 'data-v3';
var RANGKA = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'jakarta.woff2', 'lencana.png', 'favicon.png', 'ikon-data-192.png', 'jspdf.min.js', 'autotable.min.js'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(RANGKA); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n !== C; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Rangkaian dahulu supaya kemas kini laman terus diterima; salinan simpanan dipakai jika tiada internet. */
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var s = r.clone(); caches.open(C).then(function (c) { c.put(e.request, s); }); }
    return r;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()); });
  }));
});
