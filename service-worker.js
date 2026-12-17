const CACHE_VERSION = 'plan-alimentacion-v80';
const APP_SHELL = [
  './',
  './index.html',
  './diseno.css',
  './fonts/instrument-sans.woff2',
  './fonts/instrument-serif.woff2',
  './fonts/fraunces-600.woff2',
  './dibujos.js',
  './fotos.js',
  './menu.js',
  './platos.js',
  './rescate.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-192-maskable.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

/* Las fotos de los platos también se guardan al instalar, para que se vean
   en el súper sin conexión aunque nunca hayas abierto esa receta. Si alguna
   falla, la app se instala igual (solo esa foto quedaría sin guardar). */
const FOTOS = [
  './fotos/alubias-pimiento-champinon-jamon.jpg',
  './fotos/apionabo-arce.jpg',
  './fotos/arroz-frito-sesamo.jpg',
  './fotos/arroz-pollo-familia.jpg',
  './fotos/bistec-ternera-ensalada-patata.jpg',
  './fotos/bocadillo-tortilla-francesa.jpg',
  './fotos/bolleria-capricho.jpg',
  './fotos/bowl-quinoa-oficina.jpg',
  './fotos/brochetas-pavo-pimiento.jpg',
  './fotos/caballa-papillote.jpg',
  './fotos/cafe-yogur-fruta.jpg',
  './fotos/calamar-plancha-ensalada.jpg',
  './fotos/chili-chipotle-cheddar.jpg',
  './fotos/comida-equipo.jpg',
  './fotos/ensalada-arroz-atun.jpg',
  './fotos/ensalada-lentejas-atun.jpg',
  './fotos/ensalada-pasta-atun.jpg',
  './fotos/gachas-avena-platano.jpg',
  './fotos/garbanzos-espinacas-pavo.jpg',
  './fotos/garbanzos-fritos-picantes.jpg',
  './fotos/huevo-escalfado-tomate-espinacas.jpg',
  './fotos/humus-hortalizas.jpg',
  './fotos/latkes-manzana.jpg',
  './fotos/muslitos-horno-patata.jpg',
  './fotos/patatas-rellenas-kumpir.jpg',
  './fotos/pavo-champinones-arroz.jpg',
  './fotos/pimientos-rellenos-arroz-coco.jpg',
  './fotos/pollo-curry-pimiento.jpg',
  './fotos/pollo-plancha-arroz-pimientos.jpg',
  './fotos/pulpo-gallega-patata.jpg',
  './fotos/pure-patata-chucrut.jpg',
  './fotos/rancheros-tofu.jpg',
  './fotos/ratatouille-garbanzos.jpg',
  './fotos/revuelto-huevo-champinones.jpg',
  './fotos/salmon-ahumado-ensalada.jpg',
  './fotos/salmon-airfryer-esparragos.jpg',
  './fotos/salsa-elote-chips.jpg',
  './fotos/sardinas-horno-ensalada.jpg',
  './fotos/solomillo-patata-pimientos.jpg',
  './fotos/sopa-tomate-pimiento.jpg',
  './fotos/torrijas-mascarpone.jpg',
  './fotos/tortilla-espinacas-ensalada.jpg',
  './fotos/tortilla-francesa-tomate.jpg',
  './fotos/tortilla-patata.jpg',
  './fotos/tostada-aguacate-huevo.jpg',
  './fotos/tostada-cacahuete-platano.jpg',
  './fotos/tostada-jamon-fruta.jpg',
  './fotos/tostada-tomate-queso-fresco.jpg',
  './fotos/yogur-fruta.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      /* cache:'reload' = pedirlo de verdad al servidor. Sin esto, el navegador
         podía dar el archivo viejo de su propia caché (GitHub la guarda 10 min)
         y la versión nueva se quedaba con el diseño anterior. */
      .then(cache => cache.addAll(APP_SHELL.map(u => new Request(u, { cache:'reload' }))).then(() =>
        Promise.all(FOTOS.map(f => cache.add(f).catch(() => null)))))
      /* Sin skipWaiting aquí: la versión nueva espera a que toques "Actualizar"
         o a que abras la app desde cero. Antes se activaba sola y la página se
         recargaba mientras la usabas. No volver a ponerlo. */
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_VERSION).map(key => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  // Solo se cachea lo de la propia app. Las peticiones a GitHub (la
  // sincronización) nunca pasan por la caché: una respuesta vieja pisaría
  // datos nuevos.
  if (new URL(event.request.url).origin !== self.location.origin) return;

  // El documento principal va red-primero: así una actualización se ve al momento,
  // sin depender de que el navegador detecte y active un service worker nuevo antes.
  // Cae a caché solo si no hay red (banner de "sin conexión" ya avisa de eso).
  const isDocument = event.request.mode === 'navigate' || event.request.url.endsWith('/index.html');
  if (isDocument) {
    /* Con cobertura mala (súper, sótano) la red puede tardar muchísimo sin
       llegar a fallar. Si en 4 segundos no ha respondido, se abre la copia
       guardada y la red sigue actualizando la caché por detrás. */
    const red = fetch(event.request).then(response => {
      if (response && response.ok) {
        const clone = response.clone();
        caches.open(CACHE_VERSION).then(cache => cache.put(event.request, clone));
      }
      return response;
    });
    const guardada = () => caches.match(event.request, { ignoreSearch:true })
      .then(r => r || caches.match('./index.html'));
    event.respondWith(new Promise(resolve => {
      let hecho = false;
      const listo = r => { if (!hecho && r) { hecho = true; resolve(r); } };
      const t = setTimeout(() => guardada().then(listo), 4000);
      red.then(r => { clearTimeout(t); listo(r); })
         .catch(() => { clearTimeout(t); guardada().then(r => r ? listo(r) : resolve(Response.error())); });
    }));
    event.waitUntil(red.catch(() => null));
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        if (response && response.ok) {
          const clone = response.clone();
          caches.open(CACHE_VERSION).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
