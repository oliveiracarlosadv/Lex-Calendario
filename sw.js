/* Lex Calendário (versão web) — funciona sem internet depois da primeira abertura. */
const VERSION = "v1.40.6";
const BASE = "/Lex-Calendario";
const FILES = ["/_next/static/chunks/1225-a459c309cb6438c0.js", "/_next/static/chunks/1346-6a52e1919945a93c.js", "/_next/static/chunks/1603-dd4325bf7d1034c6.js", "/_next/static/chunks/1613-cf8ee74768434d71.js", "/_next/static/chunks/1683-6bd4be1307b46133.js", "/_next/static/chunks/1e56933c-9830e898491f2de0.js", "/_next/static/chunks/2316.633fc9c94dabf8dd.js", "/_next/static/chunks/2826-a292921234723a49.js", "/_next/static/chunks/3489-24d47e0b6b63e0a2.js", "/_next/static/chunks/3813.7f899de5237ffae4.js", "/_next/static/chunks/4112-1d9e55fe37490ed2.js", "/_next/static/chunks/4721-bd048a09f4ed7e8b.js", "/_next/static/chunks/5116-287e74d4ba54be6d.js", "/_next/static/chunks/5318-125c8865f8c75aa2.js", "/_next/static/chunks/5517-94d114dd7c3c32de.js", "/_next/static/chunks/5649-00a98bf772ec80b9.js", "/_next/static/chunks/5823-5ee82bcaf9fbaa58.js", "/_next/static/chunks/6447.0cce9485e697c139.js", "/_next/static/chunks/6645.4d2c2a9fcdff829f.js", "/_next/static/chunks/7458.279610dcddd0a354.js", "/_next/static/chunks/7734-e884a74ac01be313.js", "/_next/static/chunks/7884.ac3c0619e9a9ae66.js", "/_next/static/chunks/7988-3dd39c3c1648f103.js", "/_next/static/chunks/8266-5270c379f9083683.js", "/_next/static/chunks/8466-f16973198556eb51.js", "/_next/static/chunks/8604-33760d62798083d8.js", "/_next/static/chunks/8806-7887fe78ce7e4670.js", "/_next/static/chunks/898.c8e01cf9339b5b15.js", "/_next/static/chunks/922aa7f5-febf535d65587975.js", "/_next/static/chunks/9424.5e353af2cdbd91a3.js", "/_next/static/chunks/9843.6119ac615070733a.js", "/_next/static/chunks/9981-c8763091e78b7d65.js", "/_next/static/chunks/9adaa8cb-97e8fc2e202bf137.js", "/_next/static/chunks/a43231fd-ad6baf7606fe4629.js", "/_next/static/chunks/app/(app)/buscar-processos/page-6e547173c74d8fe5.js", "/_next/static/chunks/app/(app)/calendario/page-e8b60cff8efd2889.js", "/_next/static/chunks/app/(app)/clientes/page-72561efde20bbbd3.js", "/_next/static/chunks/app/(app)/clientes/ver/page-1db01f41e8c5b78b.js", "/_next/static/chunks/app/(app)/comunicacoes/page-92471a09da8d143d.js", "/_next/static/chunks/app/(app)/configuracoes/[tab]/page-27ac671e00942db2.js", "/_next/static/chunks/app/(app)/configuracoes/page-6ccbc011e2626fb7.js", "/_next/static/chunks/app/(app)/error-688e6f79e38229f6.js", "/_next/static/chunks/app/(app)/eventos/ver/page-14031824247c8743.js", "/_next/static/chunks/app/(app)/intimacoes/page-23fef7564f77f043.js", "/_next/static/chunks/app/(app)/layout-749a8468b0900c34.js", "/_next/static/chunks/app/(app)/lista/page-8742d27721b06b2e.js", "/_next/static/chunks/app/(app)/monitoramento/page-f771e7449eb8f305.js", "/_next/static/chunks/app/(app)/notificacoes/page-311d0b3a32f7ee40.js", "/_next/static/chunks/app/(app)/painel/page-1015cd3e307371dd.js", "/_next/static/chunks/app/(app)/parceiros/page-e193d8cb10c97a71.js", "/_next/static/chunks/app/(app)/processos/page-a599e75f22405ba8.js", "/_next/static/chunks/app/(app)/processos/ver/page-aae8a144c26baf31.js", "/_next/static/chunks/app/(app)/sobre/page-84dc884c39108359.js", "/_next/static/chunks/app/inicio/page-82ea1a0b4212a7e5.js", "/_next/static/chunks/app/layout-4154f67ad9f4e987.js", "/_next/static/chunks/app/manifest.webmanifest/route-ffd7a4b865b8b4b0.js", "/_next/static/chunks/app/page-ad40f5c598c76873.js", "/_next/static/chunks/b3625936-0a56e0ec88e7528b.js", "/_next/static/chunks/b43366b2-2d599d0ab46fd1bb.js", "/_next/static/chunks/framework-03cffc6ddd85982b.js", "/_next/static/chunks/main-a48f117eecc19e33.js", "/_next/static/chunks/main-app-db1a330947d35067.js", "/_next/static/chunks/pages/_app-1889f3b0ecf488d6.js", "/_next/static/chunks/pages/_error-4318263ac734def0.js", "/_next/static/chunks/polyfills-42372ed130431b0a.js", "/_next/static/chunks/webpack-8d913006f4e59292.js", "/_next/static/css/4fa88fe6dac5f83a.css", "/_next/static/media/247f518b374dfebf-s.woff2", "/_next/static/media/586e57b3d60ee73a-s.p.woff2", "/_next/static/media/5d8150c9c1980af3-s.woff2", "/_next/static/media/67d05234e2c78330-s.woff2", "/_next/static/media/ab9845246b4c52db-s.woff2", "/_next/static/media/cf0b9ca3797ca3ed-s.woff2", "/_next/static/media/df744196b66eb53f-s.woff2", "/_next/static/media/initdb.84241436.wasm", "/_next/static/media/pg_trgm.tar.97841041.gz", "/_next/static/media/pgcrypto.tar.0955778e.gz", "/_next/static/media/pglite.358638d6.wasm", "/_next/static/media/pglite.adc77be7.data", "/_next/static/media/unaccent.tar.39a3bd44.gz", "/_next/static/woA9Q0nqiQQ5hpAljTTmL/_buildManifest.js", "/_next/static/woA9Q0nqiQQ5hpAljTTmL/_ssgManifest.js", "/apple-icon.png", "/auth-google/", "/brand/app-icon.svg", "/brand/olive-branch-mono.svg", "/brand/olive-branch.svg", "/brand/olive-dark.png", "/brand/olive-green-sm.png", "/brand/olive-light.png", "/brand/olive-slate-sm.png", "/brand/olive-white.png", "/buscar-processos/", "/calendario/", "/clientes/", "/clientes/ver/", "/comunicacoes/", "/configuracoes/backup/", "/configuracoes/categorias/", "/configuracoes/equipe/", "/configuracoes/", "/configuracoes/integracoes/", "/configuracoes/perfil/", "/eventos/ver/", "/icon-180.png", "/icon-192.png", "/icon-512.png", "/icon.svg", "/", "/inicio/", "/intimacoes/", "/lista/", "/manifest.webmanifest", "/monitoramento/", "/notificacoes/", "/painel/", "/parceiros/", "/privacidade.html", "/processos/", "/processos/ver/", "/sobre/", "/termos.html"];
const CACHE = `lex-web-${VERSION}`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      // Um arquivo que falhe não impede a instalação: ele entra no cache na primeira vez que for usado
      await Promise.all(FILES.map((f) => cache.add(new Request(BASE + f, { cache: "reload" })).catch(() => undefined)));
      await self.skipWaiting();
    }),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("lex-web-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  // Páginas: tenta a versão mais nova; sem internet, usa a guardada
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            void caches.open(CACHE).then((c) => c.put(url.pathname, copy));
          }
          return res.ok ? res : caches.match(url.pathname, { ignoreSearch: true }).then((hit) => hit ?? res);
        })
        .catch(() => caches.match(url.pathname, { ignoreSearch: true }).then((hit) => hit ?? caches.match(`${BASE}/calendario/`))),
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(
      (hit) =>
        hit ??
        fetch(request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            void caches.open(CACHE).then((c) => c.put(request, copy));
          }
          return res;
        }),
    ),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(`${BASE}/calendario/`));
});
