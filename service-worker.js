const CACHE_VERSION = 'plan-alimentacion-v93';
const APP_SHELL = [
  './',
  './index.html',
  './diseno.css',
  './fonts/instrument-sans.woff2',
  './dibujos.js',
  './escenas.js',
  './movimiento.js',
  './fotos.js',
  './menu.js',
  './platos.js',
  './rescate.js',
  './planb.js',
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
  './fotos/antojitos-queso.jpg',
  './fotos/apionabo-arce.jpg',
  './fotos/arroz-cubana.jpg',
  './fotos/arroz-frito-sesamo.jpg',
  './fotos/arroz-pollo-familia.jpg',
  './fotos/arroz-tomate-atun-huevo.jpg',
  './fotos/bacalao-horno-ajo.jpg',
  './fotos/bikini-ligero.jpg',
  './fotos/bistec-ternera-ensalada-patata.jpg',
  './fotos/bocadillo-tortilla-francesa.jpg',
  './fotos/bocata-atun-tomate.jpg',
  './fotos/bocata-caballa-pimiento.jpg',
  './fotos/bolleria-capricho.jpg',
  './fotos/bowl-quinoa-oficina.jpg',
  './fotos/brochetas-pavo-pimiento.jpg',
  './fotos/caballa-papillote.jpg',
  './fotos/cafe-yogur-fruta.jpg',
  './fotos/calamar-plancha-ensalada.jpg',
  './fotos/chili-chipotle-cheddar.jpg',
  './fotos/comida-equipo.jpg',
  './fotos/crema-zanahoria-patata.jpg',
  './fotos/dorada-horno-esparragos.jpg',
  './fotos/dorada-plancha-judias.jpg',
  './fotos/ensalada-arroz-atun.jpg',
  './fotos/ensalada-lentejas-atun.jpg',
  './fotos/ensalada-pasta-atun.jpg',
  './fotos/gachas-avena-platano.jpg',
  './fotos/garbanzos-espinacas-pavo.jpg',
  './fotos/garbanzos-fritos-picantes.jpg',
  './fotos/garbanzos-tomate-huevo.jpg',
  './fotos/huevo-escalfado-tomate-espinacas.jpg',
  './fotos/humus-hortalizas.jpg',
  './fotos/kefir-fruta-nueces.jpg',
  './fotos/latkes-manzana.jpg',
  './fotos/lentejas-arroz.jpg',
  './fotos/lentejas-estofadas.jpg',
  './fotos/muslitos-horno-patata.jpg',
  './fotos/pasta-tomate-atun.jpg',
  './fotos/patatas-atun.jpg',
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
  './fotos/tostada-platano.jpg',
  './fotos/tostada-tomate-aceite.jpg',
  './fotos/tostada-tomate-queso-fresco.jpg',
  './fotos/tostadas-huevo-tomate.jpg',
  './fotos/yogur-fruta.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      /* cache:'reload' = pedirlo de verdad al servidor. Sin esto, el navegador
         podía dar el archivo viejo de su propia caché (GitHub la guarda 10 min)
         y la versión nueva se quedaba con el diseño anterior. */
      .then(cache => cache.addAll(APP_SHELL.map(u => new Request(u, { cache:'reload' }))).then(() =>
        Promise.all(FOTOS.map(f => cache.add(new Request(f, { cache:'reload' })).catch(() => null)))))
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

  /* Lo guardado manda, y no se refresca archivo a archivo por detrás: así
     nunca se mezclan un index nuevo y un rescate.js viejo. Lo nuevo llega
     entero al subir CACHE_VERSION. */
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response && response.ok) {
        const clone = response.clone();
        event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.put(event.request, clone)));
      }
      return response;
    }).catch(err => {
      /* Sin conexión y con algo raro en la dirección (?utm=…): la app, igual. */
      if (event.request.mode === 'navigate') return caches.match('./index.html');
      throw err;
    }))
  );
});
