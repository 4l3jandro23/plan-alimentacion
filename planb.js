/* ==========================================================================
   PLAN B — comer bien por poco
   Una función general de la app: se elige un presupuesto y la app cambia el
   menú de esos días y prepara la compra que hace falta para ese menú. Se quita
   cuando se quiera, sin nada que recuperar.

   Menú y compra van emparejados: si se cambia uno, hay que repasar el otro
   (huevos, latas, botes y barras de pan están contados).

   Precios: Mercadona, 23 de diciembre de 2026 (RadarSuper y FACUA). Los que
   llevan «est» son estimados. Todo aproximado: cambian según tienda y semana.
   ========================================================================== */

Object.assign(PLATOS, {

'garbanzos-tomate-huevo': {
  nombre:'Garbanzos con tomate y huevo', coste:1,
  icono:'legumbre', tiempo:15, donde:'Sartén', tupper:'Perfecto — con el huevo duro',
  porQue:'Legumbre y huevo: fibra, proteína y te deja lleno por muy poco.',
  ingredientes:[
    {q:'1/2 bote', item:'garbanzos cocidos', nota:'De un bote grande (570 g). La otra mitad, tapada en la nevera, para dentro de 2-3 días'},
    {q:'1', item:'huevo'},
    {q:'100 g', item:'tomate triturado', nota:'Medio vaso'},
    {q:'1/2', item:'cebolla'},
    {q:'1 chorro', item:'aceite de oliva, sal y pimentón'}
  ],
  compra:'Todo de marca blanca. El tomate triturado sale más barato que el frito y no lleva azúcar.',
  pasos:[
    'Pica la media cebolla y ponla en la sartén con un chorrito de aceite, a fuego medio, 5 minutos.',
    'Echa el tomate triturado, sal y una pizca de pimentón. 3 minutos, hasta que espese.',
    'Añade los garbanzos escurridos y medio vaso de agua. 5 minutos removiendo de vez en cuando.',
    'Haz un hueco en el centro, casca el huevo dentro, tapa y espera 3 minutos, hasta que la clara esté blanca.'
  ],
  trucos:['Si es para tupper, cuece el huevo aparte 10 minutos y llévalo entero: aguanta mejor.'],
  diaMalo:'Garbanzos y tomate en un bol, 2 minutos de microondas, y un huevo duro encima.',
  conservar:'3 días en la nevera sin el huevo.',
  ojo:'Si el tomate queda ácido, media cucharadita de azúcar lo arregla.',
  kcal:460, p:22, c:43, f:20
},

'lentejas-arroz': {
  nombre:'Lentejas con arroz y zanahoria', coste:1,
  icono:'legumbre', tiempo:25, donde:'Cazuela', tupper:'Perfecto — mejor al día siguiente',
  porQue:'Lentejas y arroz juntos dan una proteína completa sin carne. Llena mucho, y hecho para dos ya tienes otra comida.',
  ingredientes:[
    {q:'1/2 bote', item:'lentejas cocidas', nota:'De un bote grande (570 g)'},
    {q:'80 g en crudo', item:'arroz', nota:'Medio vaso'},
    {q:'1', item:'zanahoria'},
    {q:'1/2', item:'cebolla'},
    {q:'1 chorro', item:'aceite de oliva, sal y pimentón'}
  ],
  compra:'Todo de marca blanca. El kilo de arroz te da para muchas más veces.',
  pasos:[
    'Pica la cebolla y corta la zanahoria en rodajas finas. A la cazuela con un chorrito de aceite, 6 minutos a fuego medio.',
    'Echa el pimentón, remueve 10 segundos y añade el arroz y vaso y medio de agua. Sal.',
    'Cuando hierva, baja el fuego y deja 13 minutos.',
    'Añade las lentejas escurridas y 4 minutos más. Si lo ves seco, un poco más de agua.'
  ],
  trucos:['Haz el doble: la otra ración va a la nevera o al congelador y cuesta lo mismo de tiempo.'],
  diaMalo:'Lentejas escurridas con arroz ya cocido, 2 minutos de microondas, aceite y pimentón.',
  conservar:'2 días en la nevera. Congela bien.',
  ojo:'El arroz cocido, a la nevera en cuanto se temple: no lo dejes horas fuera.',
  kcal:605, p:22, c:100, f:12
},

'arroz-tomate-atun-huevo': {
  nombre:'Arroz con tomate, atún y huevo duro', coste:2,
  icono:'pescado', tiempo:20, donde:'Cazo', tupper:'Perfecto — frío o caliente',
  porQue:'Una lata y un huevo ya son la proteína de una comida entera, sin encender más que un fuego.',
  ingredientes:[
    {q:'90 g en crudo', item:'arroz', nota:'Medio vaso largo'},
    {q:'1 lata', item:'atún al natural'},
    {q:'1', item:'huevo'},
    {q:'100 g', item:'tomate triturado'},
    {q:'Al gusto', item:'aceite de oliva, sal y orégano'}
  ],
  compra:'El atún al natural, en pack y de marca blanca.',
  pasos:[
    'Pon agua con sal a hervir. Echa el arroz y el huevo entero, con cáscara, y deja 10 minutos.',
    'Saca el huevo y pásalo por agua fría. El arroz, hasta que esté tierno (mira el paquete), y escúrrelo.',
    'En el mismo cazo, el tomate con un chorrito de aceite, sal y orégano, 3 minutos.',
    'Mezcla el arroz, el tomate y el atún escurrido. El huevo, troceado encima.'
  ],
  trucos:['Si tienes media zanahoria, rállala dentro: suma verdura y no se nota.'],
  diaMalo:'Arroz ya cocido, atún y tomate en un bol. 2 minutos de microondas.',
  conservar:'1-2 días en la nevera.',
  ojo:'El arroz cocido, a la nevera en cuanto se temple.',
  kcal:550, p:33, c:77, f:12
},

'pasta-tomate-atun': {
  nombre:'Pasta con tomate y atún', coste:2,
  icono:'pescado', tiempo:15, donde:'Cazo', tupper:'Muy bueno',
  porQue:'La cena de «no hay nada» que sí es una cena: hidrato, proteína y tomate.',
  ingredientes:[
    {q:'100 g en crudo', item:'pasta'},
    {q:'1 lata', item:'atún al natural'},
    {q:'150 g', item:'tomate triturado'},
    {q:'1 chorro', item:'aceite de oliva, sal y orégano'}
  ],
  compra:'Cualquier pasta de marca blanca. Si la integral cuesta parecido, mejor.',
  pasos:[
    'Pon a hervir agua con sal y cuece la pasta lo que diga el paquete.',
    'Mientras, el tomate en una sartén con aceite, sal y orégano, 6-8 minutos hasta que espese.',
    'Escurre el atún y mézclalo con el tomate, ya fuera del fuego.',
    'Escurre la pasta y júntalo todo.'
  ],
  trucos:['Guarda medio vaso del agua de la pasta: un chorrito deja la salsa más melosa.'],
  diaMalo:'Pasta hervida con el atún y un chorro de aceite. Sin salsa también vale.',
  conservar:'2-3 días en la nevera.',
  ojo:'El atún no se cocina: si lo dejas al fuego se queda seco.',
  kcal:570, p:35, c:80, f:12
},

'crema-zanahoria-patata': {
  nombre:'Crema de zanahoria y patata con huevo duro', coste:1,
  icono:'ensalada', tiempo:25, donde:'Cazo', tupper:'Muy bueno — en un bote que cierre bien',
  porQue:'Medio plato de verdura por céntimos. Con el huevo encima, es una cena completa.',
  ingredientes:[
    {q:'2', item:'zanahorias'},
    {q:'1', item:'patata mediana', nota:'Unos 200 g'},
    {q:'1/2', item:'cebolla'},
    {q:'1', item:'huevo'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'Zanahorias en bolsa y patata suelta: compras justo lo que gastas.',
  pasos:[
    'Pela y trocea las zanahorias, la patata y la cebolla. Cuanto más pequeño, antes está.',
    'Al cazo, cubiertas de agua con sal. Pon también el huevo, con cáscara y bien lavado.',
    'Cuando hierva, 10 minutos y saca el huevo. El resto, 10 minutos más, hasta que se pinche fácil.',
    'Aparta parte del caldo, tritura con un chorrito de aceite y añade caldo hasta que te guste el espesor.',
    'Pela el huevo y trocéalo por encima.'
  ],
  trucos:['Haz el doble: aguanta tres días y la segunda noche solo hay que calentar.'],
  diaMalo:'Sin batidora: chafado con un tenedor y un chorro de aceite.',
  conservar:'3 días en la nevera.',
  ojo:'No eches toda el agua de golpe al triturar: queda sopa.',
  kcal:420, p:14, c:55, f:16
},

'arroz-cubana': {
  nombre:'Arroz con tomate y huevos a la plancha', coste:1,
  icono:'huevo', tiempo:20, donde:'Cazo y sartén', tupper:'Regular — el huevo, mejor recién hecho',
  porQue:'El arroz a la cubana de siempre, con los huevos a la plancha en vez de fritos. Barato y apetece.',
  ingredientes:[
    {q:'90 g en crudo', item:'arroz'},
    {q:'2', item:'huevos'},
    {q:'100 g', item:'tomate triturado'},
    {q:'1 chorro', item:'aceite de oliva, sal y ajo'}
  ],
  compra:'Huevos por docena: por unidad salen bastante más baratos.',
  pasos:[
    'Cuece el arroz en agua con sal, lo que diga el paquete, y escúrrelo.',
    'El tomate en la sartén con unas gotas de aceite y sal, 6 minutos. Apártalo.',
    'En la misma sartén, limpia con papel, unas gotas de aceite y los huevos, 3 minutos con tapa.',
    'Arroz, tomate y los huevos encima.'
  ],
  trucos:['Si te sobra zanahoria, en tiras al lado: es la verdura del plato.'],
  diaMalo:'Arroz ya cocido, tomate por encima y los huevos revueltos.',
  conservar:'El arroz con tomate, 1-2 días en la nevera. El huevo, al momento.',
  ojo:'El arroz cocido, a la nevera en cuanto se temple.',
  kcal:580, p:20, c:77, f:20
},

'tostadas-huevo-tomate': {
  nombre:'Tostadas con huevo y tomate', coste:1,
  icono:'huevo', tiempo:8, donde:'Sartén', tupper:'Malo — cómelas hechas',
  porQue:'Ocho minutos y casi nada que fregar. La cena mínima que sigue siendo cena.',
  ingredientes:[
    {q:'2 rebanadas', item:'pan integral'},
    {q:'2', item:'huevos'},
    {q:'2 cucharadas', item:'tomate triturado', nota:'O un tomate rallado'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'El pan de molde, al congelador nada más llegar: va directo al tostador.',
  pasos:[
    'Tuesta el pan.',
    'Pon el tomate encima con un hilo de aceite y sal.',
    'Los huevos, a la plancha o revueltos, 3 minutos. Encima de las tostadas.'
  ],
  trucos:['Si te quedas con hambre, una zanahoria en palitos o una fruta.'],
  diaMalo:'Pan, tomate y un huevo duro que ya tengas hecho.',
  conservar:'Se hace y se come.',
  ojo:'Nada.',
  kcal:375, p:20, c:29, f:18
},

'patatas-atun': {
  nombre:'Patatas asadas con atún', coste:2,
  icono:'pescado', tiempo:25, donde:'Airfryer', tupper:'Bueno — también fría',
  porQue:'Una patata asada con una lata: sin ensuciar nada y con la proteína que toca.',
  ingredientes:[
    {q:'2', item:'patatas medianas', nota:'Unos 400 g'},
    {q:'1 lata', item:'atún al natural', nota:'O sardinillas en tomate: suman omega-3'},
    {q:'Al gusto', item:'aceite de oliva, sal y pimentón'}
  ],
  compra:'Si te llega, cambia una lata de atún por sardinillas: pescado azul, por menos de 2 €.',
  pasos:[
    'Lava las patatas y córtalas en dados de un dedo, con piel. Mézclalas con un chorrito de aceite y sal.',
    'Airfryer a 200°C, 18-20 minutos, sacudiendo la cesta a mitad.',
    'Al plato, con el atún escurrido y una pizca de pimentón por encima.'
  ],
  trucos:['Si te queda zanahoria, en rodajas a la cesta con la patata.'],
  diaMalo:'La patata entera, pinchada con un tenedor, 7-8 minutos de microondas. Abierta y con el atún dentro.',
  conservar:'2 días en la nevera.',
  ojo:'Si llenas mucho la cesta, no se doran. Mejor en dos veces.',
  kcal:480, p:28, c:70, f:11
},

'tostada-platano': {
  nombre:'Tostadas con plátano', coste:1, momentos:['desayuno'],
  icono:'desayuno', tiempo:4, donde:'Tostadora', tupper:'—',
  porQue:'Pan integral y fruta: un desayuno normal por menos de medio euro.',
  ingredientes:[
    {q:'2 rebanadas', item:'pan integral'},
    {q:'1', item:'plátano'},
    {q:'Al gusto', item:'canela'}
  ],
  compra:'Banana o plátano, el que esté más barato. Muy maduro, mejor.',
  pasos:['Tuesta el pan.', 'Chafa el plátano encima con un tenedor y un poco de canela.'],
  trucos:['Con un café con leche o un yogur al lado, aguantas mejor la mañana.'],
  diaMalo:'Un plátano y una tostada con aceite.',
  conservar:'—', ojo:'Nada.',
  kcal:280, p:8, c:54, f:3
}
});

/* Los de siempre que también salen por 2 € o menos por ración. */
[['lentejas-estofadas', 2], ['garbanzos-espinacas', 2], ['tortilla-francesa-tomate', 1], ['gachas-avena-platano', 1]]
  .forEach(x => { if(PLATOS[x[0]]) PLATOS[x[0]].coste = x[1]; });

/* menu: [comida, cena, desayuno] de cada día, contando desde el que empieza. */
const PLANES_B = {
  corto: {
    dias:4, euros:10,
    menu:[
      ['garbanzos-tomate-huevo', 'tostadas-huevo-tomate', 'tostada-platano'],
      ['lentejas-arroz',         'arroz-cubana',          'tostada-platano'],
      ['garbanzos-tomate-huevo', 'arroz-cubana',          'tostada-platano'],
      ['lentejas-arroz',         'tostadas-huevo-tomate', 'tostada-platano']
    ],
    compra:[
      { txt:'Garbanzos cocidos (bote grande)', p:0.8, nota:'570 g, marca blanca' },
      { txt:'Lentejas cocidas (bote grande)', p:0.9, nota:'570 g, marca blanca' },
      { txt:'Arroz (1 kg)', p:1.15, nota:'Te sobra para muchos días' },
      { txt:'Huevos (docena)', p:2.85, nota:'Los de marca blanca' },
      { txt:'Tomate triturado (800 g)', p:1, nota:'Abierto, en un bote en la nevera' },
      { txt:'Pan de molde integral', p:1.15, nota:'Al congelador al llegar' },
      { txt:'Zanahorias (medio kilo)', p:0.8, nota:'' },
      { txt:'Cebollas sueltas (2)', p:0.55, nota:'' },
      { txt:'Plátanos (4)', p:0.76, nota:'Sueltos; la banana es más barata' }
    ]
  },
  semana: {
    dias:7, euros:20,
    menu:[
      ['garbanzos-tomate-huevo',  'tostadas-huevo-tomate',  'gachas-avena-platano'],
      ['lentejas-arroz',          'crema-zanahoria-patata', 'tostada-platano'],
      ['pasta-tomate-atun',       'arroz-cubana',           'gachas-avena-platano'],
      ['garbanzos-tomate-huevo',  'crema-zanahoria-patata', 'tostada-platano'],
      ['arroz-tomate-atun-huevo', 'tostadas-huevo-tomate',  'gachas-avena-platano'],
      ['lentejas-arroz',          'patatas-atun',           'tostada-platano'],
      ['lentejas-arroz',          'crema-zanahoria-patata', 'gachas-avena-platano']
    ],
    compra:[
      { txt:'Garbanzos cocidos (bote grande)', p:0.8, nota:'570 g, marca blanca' },
      { txt:'Lentejas cocidas (dos botes grandes)', p:1.8, nota:'570 g, marca blanca' },
      { txt:'Arroz (1 kg)', p:1.15, nota:'Te sobra para muchos días' },
      { txt:'Pasta (500 g)', p:0.85, nota:'' },
      { txt:'Huevos (docena)', p:2.85, nota:'Los de marca blanca' },
      { txt:'Tomate triturado (800 g)', p:1, nota:'Mitad a la nevera, mitad al congelador' },
      { txt:'Atún en lata al natural (3 latas)', p:3, nota:'Marca blanca' },
      { txt:'Patatas sueltas (1 kg)', p:1.8, nota:'', est:true },
      { txt:'Zanahorias (1 kg)', p:1.2, nota:'' },
      { txt:'Cebollas (1 kg)', p:1.4, nota:'' },
      { txt:'Pan de molde integral', p:1.15, nota:'Al congelador al llegar' },
      { txt:'Copos de avena', p:1, nota:'', est:true },
      { txt:'Leche semidesnatada (1 L)', p:0.96, nota:'' },
      { txt:'Plátanos (7)', p:1.33, nota:'Sueltos; la banana es más barata' }
    ]
  }
};
const PLANB_FIJO = { media:'☕ Café o infusión de casa', merienda:'🍞 Tostadas con aceite', kcal:240, p:6, c:26, f:12 };

const K_PLANB = 'planAlimentacionPlanB';
const TIPO_PLANB = { ico:'carrito', label:'Plan B' };
let planBTengo = [], planBElegido = null, planBQuitar = false;

function eurosB(n){ return n.toFixed(2).replace('.', ',') + ' €'; }

/* { tipo, desde, tengo } si hoy o más adelante sigue puesto; si no, null. */
function planBGuardado(){
  try{
    const x = JSON.parse(localStorage.getItem(K_PLANB));
    if(!x || !PLANES_B[x.tipo] || !/^\d{4}-\d\d-\d\d$/.test(x.desde)) return null;
    return { tipo:x.tipo, desde:x.desde, tengo:Array.isArray(x.tengo) ? x.tengo : [] };
  }catch(e){ return null; }
}
function planBFin(x){
  const f = fechaDeClave(x.desde);
  f.setDate(f.getDate() + PLANES_B[x.tipo].dias - 1);
  return f;
}
function planBActivo(){
  const x = planBGuardado();
  return x && planBFin(x) >= hoyCero() ? x : null;
}
function planBOn(date){
  const x = planBGuardado();
  if(!x) return null;
  const i = diasEntre(fechaDeClave(x.desde), new Date(date.getFullYear(), date.getMonth(), date.getDate()));
  return PLANES_B[x.tipo].menu[i] || null;
}
/* El día del menú, con los platos del Plan B. `soloCena`: la comida de equipo
   ya está decidida; se respeta. */
function aplicarPlanB(d, date, soloCena){
  const m = planBOn(date);
  if(!m || isVacationOn(date)) return d;
  const ico = { legumbre:'🫘', pescado:'🐟', huevo:'🥚', ensalada:'🥕' };
  const txt = s => (ico[PLATOS[s].icono] || '🍞') + ' ' + PLATOS[s].nombre;
  const out = Object.assign({}, d, { cena:txt(m[1]), libre:false, planB:true });
  if(soloCena) return out;
  return Object.assign(out, { desayuno:txt(m[2]), media:PLANB_FIJO.media, comida:txt(m[0]), merienda:PLANB_FIJO.merienda, pizza:false, quinoa:false });
}
function planBCompraPendiente(x){
  return PLANES_B[x.tipo].compra.filter(c => x.tengo.indexOf(c.txt) === -1).map(c => ({ txt:c.txt, nota:c.nota }));
}
function planBRepintar(){
  renderHoy(); renderWeeks(); renderRecetas(); renderAtajos(); renderCompra();
}
function planBDiaTxt(f){ return 'el ' + nombreDiaAli(f.getDay()) + ' ' + f.getDate(); }

/* ---- Hoy: un botón que dice cómo está ---- */
function planBHoyHTML(){
  const x = planBActivo();
  return '<button class="sos-btn ancho planb-btn" onclick="abrirPlanB()">' +
    '<span class="sos-ico">' + ico('carrito') + '</span>' +
    (x ? '<span><b>Plan B puesto</b><span>Hasta ' + planBDiaTxt(planBFin(x)) + '. Toca para ver la compra o quitarlo</span></span>'
       : '<span><b>Plan B: gastar poco</b><span>Menú y compra por unos 10 o 20 €</span></span>') + '</button>';
}

/* ---- La hoja ---- */
function planBOpcion(accion, icono, titulo, sub, der){
  return '<button class="opt" onclick="' + accion + '">' +
    '<span class="opt-ico" style="background:' + degradado('ensalada') + '">' + ico(icono) + '</span>' +
    '<span class="opt-txt"><b>' + titulo + '</b><span>' + sub + '</span></span>' +
    '<span class="opt-min">' + (der || ico('flecha')) + '</span></button>';
}
function planBMenuHTML(tipo, desde){
  return PLANES_B[tipo].menu.map((m, i) => {
    const f = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate() + i);
    const n = nombreDiaAli(f.getDay());
    const plato = (s, mom) => '<button class="planb-plato" onclick="abrirFicha(\'' + s + '\',\'' + mom + '\')">' + esc(PLATOS[s].nombre) + '</button>';
    return '<div class="planb-dia"><b>' + n.charAt(0).toUpperCase() + n.slice(1) + ' ' + f.getDate() + '</b><span>' + plato(m[0], 'comida') + plato(m[1], 'cena') + '</span></div>';
  }).join('');
}
function abrirPlanB(){
  const x = planBActivo();
  if(x){
    const pend = planBCompraPendiente(x);
    abrirSheet(TIPO_PLANB, 'Plan B puesto', 'Hasta ' + planBDiaTxt(planBFin(x)) + '. Después vuelve solo el menú de siempre.',
      '<div class="ficha-h">' + ico('calendario') + 'Lo que toca</div>' + planBMenuHTML(x.tipo, fechaDeClave(x.desde)) +
      '<p class="planb-nota">¿Más hambre? Más arroz, patata o pan: hay de sobra. Y si un día comes otra cosa, no pasa nada.</p>' +
      (pend.length ? '<button class="ficha-cta" onclick="planBALaLista()">' + ico('carrito') + '<span>Poner la compra en la lista</span></button>' : '') +
      '<button class="btn-mini" onclick="quitarPlanB()">' + ico('flecha') + ' Volver al menú normal</button>');
    return;
  }
  abrirSheet(TIPO_PLANB, 'Comer bien por poco', '¿Cuánto quieres gastar? La app cambia el menú de esos días y te hace la compra.',
    planBOpcion('abrirNevera()', 'nevera', 'Nada', 'Marca lo que tienes en casa y te digo qué sale') +
    planBOpcion('verPlanB(\'corto\')', 'carrito', 'Unos 10 €', 'Cuatro días: desayuno, comida y cena') +
    planBOpcion('verPlanB(\'semana\')', 'carrito', 'Unos 20 €', 'Una semana entera, con algo más de variedad') +
    '<div class="ficha-h" style="margin-top:20px;">' + ico('sarten') + 'O solo una comida barata</div>' +
    Object.keys(PLATOS).filter(k => PLATOS[k].coste && PLATOS[k].icono !== 'desayuno' && !noMeGustaPlato(k).length)
      .sort((a, b) => PLATOS[a].coste - PLATOS[b].coste || tiempoDe(a) - tiempoDe(b)).slice(0, 5)
      .map(k => planBOpcion('abrirFicha(\'' + k + '\',\'cena\')', PLATOS[k].icono, esc(PLATOS[k].nombre), tiempoDe(k) + ' minutos', '~' + PLATOS[k].coste + ' €')).join('') +
    '<button class="btn-mini" style="margin-top:4px;" onclick="planBVerBaratas()">' + ico('lista') + ' Ver todas las baratas</button>' +
    '<div class="ficha-h" style="margin-top:20px;">' + ico('bombilla') + 'Lo que más ahorra</div><ul class="lista-si">' + [
      'Marca blanca en todo, y agua del grifo.',
      'Cocina para dos: la segunda ración ya es otra comida.',
      'El café y el desayuno, de casa: es lo que más suma sin notarlo.',
      'Lo rebajado por caducidad, si lo cocinas hoy o lo congelas.'
    ].map(t => '<li>' + ico('check') + '<span>' + t + '</span></li>').join('') + '</ul>');
}
function planBVerBaratas(){
  cerrarSheet();
  irA('recetas');
  setRecFiltro('baratas');
}
function planBDelMenuNormal(){ return loadCompra().filter(i => i.src === 'L:fresco' && !i.done); }
function verPlanB(tipo){
  if(!PLANES_B[tipo]) return;
  planBElegido = tipo;
  planBTengo = [];
  planBQuitar = false;
  const P = PLANES_B[tipo], sobra = planBDelMenuNormal().length;
  abrirSheet(TIPO_PLANB, 'Unos ' + P.euros + ' €, ' + P.dias + ' días', 'Toca lo que ya tengas en casa y se descuenta.',
    '<div id="planbCompra"></div>' +
    '<p class="planb-nota">Precios de Mercadona del 23 de diciembre de 2026, aproximados. Cuento con que tienes aceite, sal y pimentón.</p>' +
    (sobra ? '<button class="linea planb-linea" id="planbQuitar" aria-pressed="false" onclick="planBAlternarQuitar()"><span class="marca">' + ico('check') + '</span>' +
      '<span class="linea-txt">Quitar de la lista lo fresco del menú normal<i>' + sobra + (sobra === 1 ? ' cosa' : ' cosas') + ' sin comprar que estos días no usarás</i></span></button>' : '') +
    '<button class="ficha-cta" onclick="empezarPlanB()">' + ico('check') + '<span>Empezar hoy</span></button>' +
    '<div class="ficha-h" style="margin-top:20px;">' + ico('calendario') + 'Lo que comerías</div>' + planBMenuHTML(tipo, hoyCero()) +
    '<p class="planb-nota">Lleva bastante menos proteína que el menú normal (unos 60 g al día en vez de 100). Por unos días no pasa nada. Si te llega para unos 3,50 € más, una bandeja de jamoncitos de pollo es la mejor mejora.</p>', true);
  pintarPlanBCompra();
}
function pintarPlanBCompra(){
  const el = document.getElementById('planbCompra');
  if(!el || !planBElegido) return;
  const c = PLANES_B[planBElegido].compra;
  const total = c.reduce((s, x) => s + (planBTengo.indexOf(x.txt) === -1 ? x.p : 0), 0);
  el.innerHTML = '<div class="planb-total"><b>' + eurosB(total) + '</b><span>' + (planBTengo.length ? 'por comprar' : 'la compra entera') + '</span></div>' +
    c.map((x, i) => {
      const t = planBTengo.indexOf(x.txt) !== -1;
      return '<button class="linea planb-linea' + (t ? ' hecho' : '') + '" aria-pressed="' + t + '" onclick="planBAlternar(' + i + ')"><span class="marca">' + ico('check') + '</span>' +
        '<span class="linea-txt">' + esc(x.txt) + (x.nota ? '<i>' + esc(x.nota) + '</i>' : '') + '</span>' +
        '<span class="planb-p">' + (t ? 'lo tengo' : (x.est ? '~' : '') + eurosB(x.p)) + '</span></button>';
    }).join('');
}
function planBAlternar(i){
  const t = PLANES_B[planBElegido].compra[i].txt, j = planBTengo.indexOf(t);
  if(j === -1) planBTengo.push(t); else planBTengo.splice(j, 1);
  pintarPlanBCompra();
}
function planBAlternarQuitar(){
  planBQuitar = !planBQuitar;
  const b = document.getElementById('planbQuitar');
  if(b){ b.classList.toggle('hecho', planBQuitar); b.setAttribute('aria-pressed', planBQuitar); }
}
function empezarPlanB(){
  const x = { tipo:planBElegido, desde:calDateKeyLocal(new Date()), tengo:planBTengo.slice() };
  const antes = loadCompra();
  if(planBQuitar) saveCompra(antes.filter(i => !(i.src === 'L:fresco' && !i.done)));
  setLS(K_PLANB, JSON.stringify(x));
  addItems(planBCompraPendiente(x), 'L:planb');
  cerrarSheet();
  planBRepintar();
  toast('Plan B y compra listos', () => { quitarLS(K_PLANB); saveCompra(antes); planBRepintar(); });
}
function planBALaLista(){
  const x = planBActivo();
  if(!x) return;
  const n = addItems(planBCompraPendiente(x), 'L:planb');
  toast(n ? 'Añadidas ' + n + ' cosas a la lista' : 'Ya estaba todo en la lista');
}
function quitarPlanB(){
  const antes = localStorage.getItem(K_PLANB);
  quitarLS(K_PLANB);
  cerrarSheet();
  planBRepintar();
  toast('Vuelve el menú de siempre', () => { setLS(K_PLANB, antes); planBRepintar(); });
}
