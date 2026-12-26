const CACHE = 'train21-v7';
const PRECACHE = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./files/uchet-finansov.xlsx", "./media/a1.webp", "./media/a2.webp", "./media/a3.webp", "./media/a4.webp", "./media/b1.webp", "./media/b2.webp", "./media/b3.webp", "./media/b4.webp", "./media/be1.webp", "./media/bi1.webp", "./media/bi2.webp", "./media/h1.webp", "./media/h2.webp", "./media/h3.webp", "./media/h4.webp", "./media/k1.webp", "./media/k2.webp", "./media/k3.webp", "./media/k4.webp", "./media/k5.webp", "./media/lu1.webp", "./media/lu2.webp", "./media/m1.webp", "./media/n1.webp", "./media/p1.webp", "./media/p2.webp", "./media/p3.webp", "./media/p4.webp", "./media/p5.webp", "./media/p6.webp", "./media/p7.webp", "./media/p8.webp", "./media/s1.webp", "./media/s2.webp", "./media/s3.webp", "./media/s4.webp", "./media/sh1.webp", "./media/sh2.webp", "./media/sh3.webp", "./media/sh4.webp", "./media/tr1.webp", "./media/x1.webp", "./media/x2.webp", "./anatomy/a1-back.svg", "./anatomy/a1-front.svg", "./anatomy/a2-back.svg", "./anatomy/a2-front.svg", "./anatomy/a3-back.svg", "./anatomy/a3-front.svg", "./anatomy/a4-back.svg", "./anatomy/a4-front.svg", "./anatomy/b1-back.svg", "./anatomy/b1-front.svg", "./anatomy/b2-back.svg", "./anatomy/b2-front.svg", "./anatomy/b3-back.svg", "./anatomy/b3-front.svg", "./anatomy/b4-back.svg", "./anatomy/b4-front.svg", "./anatomy/be1-back.svg", "./anatomy/be1-front.svg", "./anatomy/bi1-back.svg", "./anatomy/bi1-front.svg", "./anatomy/bi2-back.svg", "./anatomy/bi2-front.svg", "./anatomy/h1-back.svg", "./anatomy/h1-front.svg", "./anatomy/h2-back.svg", "./anatomy/h2-front.svg", "./anatomy/h3-back.svg", "./anatomy/h3-front.svg", "./anatomy/h4-back.svg", "./anatomy/h4-front.svg", "./anatomy/k1-back.svg", "./anatomy/k1-front.svg", "./anatomy/k2-back.svg", "./anatomy/k2-front.svg", "./anatomy/k3-back.svg", "./anatomy/k3-front.svg", "./anatomy/k4-back.svg", "./anatomy/k4-front.svg", "./anatomy/k5-back.svg", "./anatomy/k5-front.svg", "./anatomy/lu1-back.svg", "./anatomy/lu1-front.svg", "./anatomy/lu2-back.svg", "./anatomy/lu2-front.svg", "./anatomy/m1-back.svg", "./anatomy/m1-front.svg", "./anatomy/n1-back.svg", "./anatomy/n1-front.svg", "./anatomy/p1-back.svg", "./anatomy/p1-front.svg", "./anatomy/p2-back.svg", "./anatomy/p2-front.svg", "./anatomy/p3-back.svg", "./anatomy/p3-front.svg", "./anatomy/p4-back.svg", "./anatomy/p4-front.svg", "./anatomy/p5-back.svg", "./anatomy/p5-front.svg", "./anatomy/p6-back.svg", "./anatomy/p6-front.svg", "./anatomy/p7-back.svg", "./anatomy/p7-front.svg", "./anatomy/p8-back.svg", "./anatomy/p8-front.svg", "./anatomy/s1-back.svg", "./anatomy/s1-front.svg", "./anatomy/s2-back.svg", "./anatomy/s2-front.svg", "./anatomy/s3-back.svg", "./anatomy/s3-front.svg", "./anatomy/s4-back.svg", "./anatomy/s4-front.svg", "./anatomy/sh1-back.svg", "./anatomy/sh1-front.svg", "./anatomy/sh2-back.svg", "./anatomy/sh2-front.svg", "./anatomy/sh3-back.svg", "./anatomy/sh3-front.svg", "./anatomy/sh4-back.svg", "./anatomy/sh4-front.svg", "./anatomy/tr1-back.svg", "./anatomy/tr1-front.svg", "./anatomy/x1-back.svg", "./anatomy/x1-front.svg", "./anatomy/x2-back.svg", "./anatomy/x2-front.svg"];
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(PRECACHE).catch(function () {
        return Promise.all(PRECACHE.map(function (u) { return c.add(u).catch(function () {}); }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }).then(function () {
    return self.clients.matchAll({ type: 'window' }).then(function (cs) {
      cs.forEach(function (c) {
        try {
          var p = c.navigate(c.url);
          if (p && p.catch) p.catch(function () {});
        } catch (err) {}
      });
    });
  }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var req = e.request;
  var accept = req.headers.get('accept') || '';
  var isHTML = req.mode === 'navigate' || accept.indexOf('text/html') !== -1;
  if (isHTML) {
    // network-first: свежая страница при онлайне, кэш — только офлайн-запас
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (resp) {
        var copy = resp.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        return resp;
      }).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (resp) {
        var copy = resp.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return resp;
      }).catch(function () { return caches.match('./index.html'); });
    })
  );
});
