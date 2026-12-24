/* ==========================================================================
   Ficha de cada plato del menú — Plan de Alimentación de Alejandro

   Para cada comida del menú: todo lo que hace falta para poder hacerla sin
   saber cocinar. Qué comprar, dónde, cómo se hace paso a paso, qué hacer si
   no te apetece, y la versión de cinco minutos para los días malos.

   Decisión deliberada: los números (kcal, macros) van AL FINAL y en pequeño.
   Su pauta es método del plato, sin contar calorías, y los números agobian
   — abrir una ficha y encontrarse una cifra en grande es justo
   lo que le hace abandonar. Aquí lo primero es siempre "cómo se hace".

   Las cantidades son PARA UNA PERSONA. Para el tupper del día siguiente se
   dobla todo; cada ficha dice si el plato aguanta bien o no.
   ========================================================================== */

const PLATOS = {

/* ============================ LEGUMBRES ============================ */

'garbanzos-espinacas-pavo': {
  nombre:'Garbanzos salteados con espinacas y taquitos de pavo',
  icono:'legumbre', tiempo:12, donde:'Sartén', tupper:'Perfecto — está mejor al día siguiente',
  porQue:'Es probablemente el mejor plato de todo tu menú para el colesterol. La fibra soluble del garbanzo arrastra parte del colesterol en el intestino, y como sacia muchísimo, es de los que mejor te protegen de llegar con hambre acumulada a la noche.',
  ingredientes:[
    {q:'1 bote', item:'garbanzos cocidos', nota:'400 g. De bote, ya cocidos. No compres secos: son 12 h de remojo.'},
    {q:'2 puñados', item:'espinacas frescas', nota:'O una bolsa de congeladas, van igual de bien'},
    {q:'80 g', item:'taquitos de pavo', nota:'Vienen ya cortados en tarrina'},
    {q:'1 diente', item:'ajo'},
    {q:'1 chorro', item:'aceite de oliva'},
    {q:'Al gusto', item:'sal y pimentón dulce'}
  ],
  compra:'Todo en cualquier súper. Los garbanzos, en la sección de conservas — los de bote de cristal suelen estar mejor que los de lata, pero cualquiera vale. Los taquitos de pavo están en la nevera de charcutería, en tarrinas pequeñas, al lado de los de jamón.',
  pasos:[
    'Escurre los garbanzos en un colador y pásalos por agua del grifo hasta que deje de salir espuma. Esto quita el sabor a bote.',
    'Pon la sartén a fuego medio con un chorro de aceite. Pela el ajo, córtalo en láminas y échalo.',
    'Cuando el ajo empiece a dorarse por los bordes (30-40 segundos, no más o amarga), echa los taquitos de pavo y remueve 2 minutos.',
    'Echa las espinacas. Parecerá muchísimo: no lo es, se reducen a nada en 1 minuto. Remueve hasta que se queden lacias.',
    'Echa los garbanzos, sal y una pizca de pimentón. Remueve 3-4 minutos para que se calienten y cojan el sabor.',
    'Listo. Si lo ves seco, un chorrito de agua o de aceite al final.'
  ],
  trucos:[
    'El pimentón se echa siempre con el fuego bajo o fuera del fuego: si se quema, amarga el plato entero.',
    'Si le pones un tomate rallado cuando echas los garbanzos y lo dejas 5 minutos más, tienes otro plato distinto sin comprar nada nuevo.'
  ],
  diaMalo:'Garbanzos del bote escurridos + espinacas de bolsa, 2 minutos al microondas, un chorro de aceite crudo y sal. Cuenta exactamente igual.',
  conservar:'3-4 días en la nevera. Aguanta perfectamente el tupper y se puede comer frío o templado.',
  ojo:'No lo dejes mucho rato en el fuego después de echar los garbanzos: se deshacen y quedan puré.',
  kcal:540, p:34, c:56, f:17
},

'lentejas-estofadas': {
  nombre:'Lentejas estofadas con pimiento y zanahoria',
  icono:'legumbre', tiempo:20, donde:'Cazuela', tupper:'Perfecto — mejor al día siguiente',
  porQue:'La legumbre que más hierro te aporta y la que más llena por poco dinero. Para el colesterol es de lo mejor que puedes comer, y es el plato más barato del menú con diferencia.',
  ingredientes:[
    {q:'1 bote', item:'lentejas cocidas', nota:'400 g, de bote'},
    {q:'1/2', item:'pimiento rojo o verde'},
    {q:'1', item:'zanahoria', nota:'Pelada y en rodajas finas'},
    {q:'1/2', item:'cebolla'},
    {q:'1 diente', item:'ajo'},
    {q:'1 cucharadita', item:'pimentón dulce'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'Las lentejas de bote, en conservas. La zanahoria, suelta en la sección de verdura: con una tienes de sobra y cuesta céntimos.',
  pasos:[
    'Corta la cebolla y el pimiento en trozos pequeños, y la zanahoria en rodajas finas. No tienen que ser perfectos, nadie lo va a ver.',
    'Sartén honda o cazuela a fuego medio con aceite. Echa cebolla, pimiento y zanahoria con una pizca de sal.',
    'Deja 8 minutos removiendo de vez en cuando, hasta que la cebolla esté blandita y transparente. Esto es lo que da todo el sabor, no te lo saltes.',
    'Añade el ajo picado. 1 minuto más, sin que se queme.',
    'Baja el fuego, echa el pimentón y remueve 10 segundos.',
    'Echa las lentejas escurridas y enjuagadas, más medio vaso de agua. Sal. Deja 5 minutos a fuego suave.'
  ],
  trucos:[
    'Si te sobra tiempo, dobla las cantidades y congela la mitad en un tupper. Es de las pocas cosas del menú que congela perfecto.',
    'Una hoja de laurel al principio cambia bastante el resultado y cuesta céntimos.'
  ],
  diaMalo:'Lentejas de bote enjuagadas + un tomate rallado + aceite y sal, al microondas. Tres minutos.',
  conservar:'4 días en nevera. Congela bien hasta 3 meses.',
  ojo:'Enjuaga siempre las lentejas de bote: el líquido de conserva lleva mucha sal y sabor metálico.',
  kcal:520, p:28, c:68, f:13
},

'ensalada-lentejas-atun': {
  nombre:'Ensalada de lentejas con pimiento, tomate y atún',
  icono:'legumbre', tiempo:8, donde:'En frío', tupper:'Ideal — hecha para llevar',
  porQue:'Legumbre y pescado azul en el mismo plato, sin encender el fuego. Es el plato con mejor relación entre lo poco que cuesta hacerlo y lo bien que te viene para el colesterol.',
  ingredientes:[
    {q:'1 bote', item:'lentejas cocidas'},
    {q:'1 lata', item:'atún al natural', nota:'Al natural, no en aceite de girasol'},
    {q:'1/2', item:'pimiento rojo'},
    {q:'1', item:'tomate'},
    {q:'Opcional', item:'cebolla o cebolleta'},
    {q:'Al gusto', item:'aceite de oliva, vinagre y sal'}
  ],
  compra:'El atún al natural viene en latas con la etiqueta "al natural" — es el que menos grasa añadida lleva. Si lo prefieres en aceite, que sea de oliva, no de girasol.',
  pasos:[
    'Escurre y enjuaga las lentejas. Escúrrelas bien, que no quede agua.',
    'Corta el pimiento y el tomate en dados pequeños.',
    'Mézclalo todo en un bol con el atún escurrido.',
    'Aliña con aceite, un poco de vinagre y sal. Remueve.',
    'Ya está. Mejora si la dejas 20 minutos en la nevera antes de comerla.'
  ],
  trucos:['Hazla la noche antes: al día siguiente está mejor porque todo ha cogido el aliño.'],
  diaMalo:'Es que esta ya es la versión de día malo. Ocho minutos y sin fuego.',
  conservar:'2-3 días en nevera. Si le pones el tomate al final aguanta mejor.',
  ojo:'No la aliñes con mucha antelación si le has puesto lechuga: se queda mustia.',
  kcal:480, p:34, c:52, f:14
},

'alubias-pimiento-champinon-jamon': {
  nombre:'Alubias con pimiento, zanahoria y jamón',
  icono:'legumbre', tiempo:15, donde:'Sartén', tupper:'Muy bueno',
  porQue:'Misma jugada que los garbanzos: fibra que ayuda con el colesterol y saciedad de la buena. El jamón está para dar sabor, no como fuente de proteína — con poca cantidad ya cambia el plato entero.',
  ingredientes:[
    {q:'1 bote', item:'alubias blancas cocidas'},
    {q:'1/2', item:'pimiento rojo'},
    {q:'1', item:'zanahoria', nota:'Pelada y en dados pequeños'},
    {q:'60 g', item:'taquitos de jamón serrano'},
    {q:'1 diente', item:'ajo'},
    {q:'1 chorro', item:'aceite de oliva'}
  ],
  compra:'Los taquitos de jamón vienen en tarrina en la nevera. Con una tarrina pequeña tienes para dos o tres platos.',
  pasos:[
    'Aceite en la sartén a fuego medio. Echa el ajo picado, el pimiento y la zanahoria en dados.',
    'Déjalo 8-10 minutos removiendo de vez en cuando, hasta que la zanahoria esté tierna.',
    'Echa los taquitos de jamón y remueve 1 minuto. No más: se ponen duros.',
    'Echa las alubias escurridas y enjuagadas. Remueve con cuidado 3-4 minutos.',
    'Prueba antes de echar sal — el jamón ya sala bastante.'
  ],
  trucos:['Las alubias se rompen con mucha facilidad. Remueve poco y con movimientos suaves, o mueve la sartén en vez de remover.'],
  diaMalo:'Alubias enjuagadas + jamón + aceite crudo. Microondas.',
  conservar:'3 días. Aguanta el tupper bien si no la has removido mucho.',
  ojo:'Prueba siempre antes de salar: entre el jamón y el líquido de la conserva es fácil pasarse.',
  kcal:530, p:32, c:58, f:18
},

'garbanzos-espinacas': {
  nombre:'Garbanzos con espinacas',
  icono:'legumbre', tiempo:15, donde:'Sartén', tupper:'Perfecto',
  porQue:'La versión clásica, sin el pavo. Es un plato de toda la vida y funciona igual de bien: la fibra del garbanzo es lo que te interesa para el colesterol.',
  ingredientes:[
    {q:'1 bote', item:'garbanzos cocidos'},
    {q:'2 puñados', item:'espinacas'},
    {q:'2 dientes', item:'ajo'},
    {q:'1 cucharadita', item:'pimentón dulce'},
    {q:'Opcional', item:'1 tomate rallado'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'Nada especial. Si vas justo de tiempo, espinacas congeladas en porciones: se echan directas a la sartén sin descongelar.',
  pasos:[
    'Ajo laminado en la sartén con aceite, fuego medio, hasta que se dore un poco.',
    'Si le pones tomate rallado, échalo ahora y deja que se haga 5 minutos.',
    'Echa las espinacas y remueve hasta que se reduzcan.',
    'Fuego bajo, pimentón, remueve rápido.',
    'Garbanzos escurridos y enjuagados, sal, 4 minutos.'
  ],
  trucos:['Si es comida familiar, dobla o triplica las cantidades: escala perfecto y no se complica.'],
  diaMalo:'Garbanzos + espinacas congeladas al microondas, aceite crudo por encima.',
  conservar:'3-4 días.',
  ojo:'El pimentón, siempre con el fuego bajo.',
  kcal:500, p:24, c:60, f:17
},

/* ============================ PESCADO ============================ */

'salmon-airfryer-esparragos': {
  nombre:'Salmón al airfryer con espárragos y patata',
  icono:'pescado', tiempo:20, donde:'Airfryer', tupper:'Bueno — cómelo en 2 días',
  porQue:'El salmón es pescado azul: sus grasas omega-3 son de las pocas cosas que la evidencia respalda de verdad para mejorar el perfil de colesterol. Deberías comer pescado azul dos o tres veces por semana, y este es el más fácil de todos.',
  ingredientes:[
    {q:'1 lomo', item:'salmón fresco', nota:'150-180 g, con piel o sin ella, da igual'},
    {q:'1 manojo', item:'espárragos verdes', nota:'Trigueros'},
    {q:'1', item:'patata mediana', nota:'Unos 200 g. Es el cuarto de hidrato del plato.'},
    {q:'1/2', item:'limón'},
    {q:'1 chorro', item:'aceite de oliva, sal y pimienta'}
  ],
  compra:'El salmón en la pescadería o en bandeja ya cortado, que es más cómodo. Si te da apuro pedir en la pescadería, la bandeja del lineal vale exactamente igual. Los espárragos trigueros vienen en manojo con una goma.',
  pasos:[
    'Lava la patata, pínchala con un tenedor por varios sitios y al microondas 6-7 minutos, hasta que entre el cuchillo sin resistencia. Mientras se hace, lo demás.',
    'Precalienta el airfryer a 180°C, 3 minutos. Si el tuyo no tiene precalentado, no pasa nada.',
    'Corta el extremo duro de los espárragos: cógelos por los dos extremos y dóblalos, se parten solos por donde toca.',
    'Salpimienta el salmón y ponle un chorrito de aceite y unas gotas de limón.',
    'Espárragos con aceite y sal en la cesta. 5 minutos a 180°C.',
    'Abre, pon el salmón encima, 8 minutos más a 180°C.',
    'Está hecho cuando al apretarlo con un tenedor se abre en láminas. Si se resiste, 2 minutos más.',
    'La patata, partida por la mitad con un chorrito de aceite y sal, al plato con el salmón y los espárragos.'
  ],
  trucos:[
    'No lo pases: el salmón seco es la razón número uno por la que la gente cree que no le gusta el pescado. Mejor quedarse corto que pasarse — por dentro puede quedar ligeramente más oscuro y está perfecto.',
    'Papel de horno en la cesta y no friegas nada.'
  ],
  diaMalo:'Salmón a la sartén, 3 minutos por cada lado, y hojas de bolsa con un tomate al lado.',
  conservar:'2 días en nevera. El pescado no aguanta tanto como la legumbre.',
  ojo:'Si tu airfryer es pequeño, haz primero los espárragos y luego el salmón por separado. Amontonado no se hace bien.',
  kcal:710, p:44, c:52, f:36
},

'salmon-horno-esparragos-patata': {
  nombre:'Salmón al horno con espárragos y patata',
  icono:'pescado', tiempo:35, donde:'Horno', tupper:'Bueno',
  porQue:'Mismo salmón, pero con patata: es la versión completa del método del plato — proteína, verdura e hidrato en la misma bandeja. Y como va todo al horno, el tiempo es de espera, no de trabajo.',
  ingredientes:[
    {q:'1 lomo', item:'salmón fresco', nota:'150-180 g'},
    {q:'1 manojo', item:'espárragos verdes'},
    {q:'1-2', item:'patatas medianas'},
    {q:'1/2', item:'limón'},
    {q:'1 chorro', item:'aceite de oliva, sal y pimienta'}
  ],
  compra:'Nada raro. Las patatas, las normales para cocer o para horno; las "especial freír" quedan más secas.',
  pasos:[
    'Horno a 200°C.',
    'Corta las patatas en rodajas finas, de medio centímetro. Cuanto más finas, antes se hacen.',
    'Extiéndelas en la bandeja con aceite y sal. Al horno 20 minutos ellas solas.',
    'Saca la bandeja. Pon los espárragos y el salmón encima de las patatas, con aceite, sal, pimienta y limón.',
    '10-12 minutos más.',
    'El salmón está cuando se abre en láminas al apretarlo con un tenedor.'
  ],
  trucos:['La patata tiene que ir sola los primeros 20 minutos: necesita mucho más tiempo que el pescado. Si lo metes todo a la vez, o el salmón sale seco o la patata sale cruda.'],
  diaMalo:'Sáltate la patata y hazlo al airfryer: 8 minutos y listo.',
  conservar:'2 días.',
  ojo:'No amontones las patatas: si están unas encima de otras se cuecen en vez de asarse y quedan blandurrias.',
  kcal:620, p:40, c:48, f:30
},

'salmon-airfryer-limon-patata': {
  nombre:'Salmón al airfryer con limón y ensalada de patata',
  icono:'pescado', tiempo:30, donde:'Airfryer', tupper:'Bueno — la ensalada de patata aguanta bien',
  porQue:'La ensalada de patata fría tiene una ventaja que casi nadie conoce: al enfriarse, parte de su almidón se convierte en almidón resistente, que se comporta como fibra. Sube menos el azúcar y alimenta a tu flora intestinal.',
  ingredientes:[
    {q:'1 lomo', item:'salmón fresco'},
    {q:'2', item:'patatas medianas'},
    {q:'1', item:'huevo', nota:'Opcional, para la ensalada'},
    {q:'1/2', item:'cebolleta'},
    {q:'1', item:'limón'},
    {q:'Al gusto', item:'aceite de oliva, vinagre y sal'}
  ],
  compra:'Nada especial.',
  pasos:[
    'Cuece las patatas enteras con piel en agua con sal, 20-25 minutos. Si le pones huevo, cuécelo en la misma olla los 10 primeros minutos. Están listas cuando entra un cuchillo sin resistencia.',
    'Mientras, salpimienta el salmón, riégalo con limón y ponlo en el airfryer: 9-10 minutos a 180°C.',
    'Escurre las patatas, deja que templen, pélalas (la piel sale sola) y córtalas en dados.',
    'Mezcla la patata con la cebolleta picada, el huevo si lo llevas, aceite, vinagre y sal.',
    'Sirve el salmón al lado.'
  ],
  trucos:['Cuece el doble de patata y guarda la mitad: te sirve para otra ensalada en dos días sin volver a cocer nada.'],
  diaMalo:'Salmón al airfryer y hojas de bolsa con un tomate. La patata te la saltas y no pasa nada.',
  conservar:'2 días el salmón, 3 la ensalada de patata.',
  ojo:'Las patatas se cuecen enteras y con piel. Si las cortas antes, se llenan de agua.',
  kcal:640, p:40, c:52, f:30
},

'salmon-plancha-arroz-brocoli': {
  nombre:'Salmón a la plancha con arroz integral y brócoli',
  icono:'pescado', tiempo:25, donde:'Sartén', tupper:'Muy bueno',
  porQue:'El método del plato de manual: medio plato de verdura, un cuarto de proteína, un cuarto de hidrato. El arroz integral tiene más fibra que el blanco, que otra vez es lo que ayuda con el colesterol.',
  ingredientes:[
    {q:'70 g en crudo', item:'arroz integral', nota:'Un vaso pequeño'},
    {q:'1 lomo', item:'salmón'},
    {q:'1/2', item:'brócoli', nota:'O una bolsa de congelado'},
    {q:'1 chorro', item:'aceite de oliva, sal y pimienta'}
  ],
  compra:'El arroz integral tarda más que el blanco, unos 25 minutos. Si te agobia, hay vasitos de arroz integral ya cocido que se hacen en 90 segundos al microondas — no es hacer trampa.',
  pasos:[
    'Pon el arroz a cocer según diga el paquete, normalmente 25 minutos en agua con sal.',
    'A los 15 minutos, echa el brócoli en trozos en la misma olla. Se cuecen juntos y friegas una cosa menos.',
    'Sartén bien caliente con un poco de aceite. Salmón salpimentado, 3-4 minutos por el lado de la piel sin tocarlo.',
    'Dale la vuelta, 2-3 minutos más.',
    'Escurre arroz y brócoli, y monta el plato.'
  ],
  trucos:['Sartén bien caliente antes de poner el pescado, y no lo muevas durante el primer par de minutos: así se despega solo y no se rompe.'],
  diaMalo:'Vasito de arroz integral al microondas, brócoli congelado al microondas, salmón al airfryer. Diez minutos.',
  conservar:'2 días.',
  ojo:'El brócoli pasado de cocción huele fuerte y se queda blando. En cuanto esté verde intenso y entre el tenedor, fuera.',
  kcal:620, p:42, c:56, f:26
},

'salmon-horno-brocoli': {
  nombre:'Salmón al horno con brócoli',
  icono:'pescado', tiempo:20, donde:'Horno', tupper:'Bueno',
  porQue:'Cena de pescado azul, ligera y con verdura. Buena opción de noche porque no te deja pesado y el omega-3 sigue ayudando con el colesterol.',
  ingredientes:[
    {q:'1 lomo', item:'salmón'},
    {q:'1/2', item:'brócoli'},
    {q:'1 diente', item:'ajo'},
    {q:'1 chorro', item:'aceite de oliva, sal y limón'}
  ],
  compra:'El brócoli congelado va perfectamente para esto y te ahorra lavarlo y cortarlo.',
  pasos:[
    'Horno a 200°C.',
    'Corta el brócoli en ramitos. Extiéndelo en la bandeja con aceite, sal y el ajo picado.',
    '10 minutos al horno.',
    'Saca, pon el salmón encima con sal, pimienta y limón.',
    '10-12 minutos más.'
  ],
  trucos:['El brócoli al horno queda con los bordes tostados y crujientes, muy distinto del hervido. Si crees que no te gusta el brócoli, pruébalo así antes de descartarlo.'],
  diaMalo:'Los dos al airfryer: brócoli 8 minutos, salmón 9 minutos.',
  conservar:'2 días.',
  ojo:'Nada especial.',
  kcal:520, p:40, c:16, f:34
},

'dorada-horno-esparragos': {
  nombre:'Dorada al horno con espárragos y limón',
  icono:'pescado', tiempo:20, donde:'Horno', tupper:'Regular — mejor comerla el día',
  porQue:'Pescado blanco con sabor y la carne firme: no se deshace ni queda aguada. Mucha proteína, poca grasa y la poca que tiene es de la buena (omega 3). Cena ligera que no te deja pesado.',
  ingredientes:[
    {q:'2 filetes', item:'dorada', nota:'Una dorada en filetes, con piel. En la pescadería te la limpian y la abren gratis'},
    {q:'1 manojo', item:'espárragos trigueros', nota:'Van en la misma fuente'},
    {q:'2 dientes', item:'ajo'},
    {q:'1', item:'limón'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'Pide en la pescadería «una dorada en filetes» (de ración, unos 400 g entera): salen los dos filetes justos para una cena. En el súper también vienen en bandeja o congelados.',
  pasos:[
    'Horno a 200°C.',
    'Corta el extremo duro de los espárragos (dóblalos y se parten solos por donde toca) y ponlos en la fuente con aceite y sal. 5 minutos solos en el horno.',
    'Mientras, seca los filetes con papel de cocina y ponles sal.',
    'Saca la fuente, haz hueco entre los espárragos y pon los filetes con la piel hacia arriba. Un hilo de aceite y el zumo de medio limón.',
    'Lamina los ajos y repártelos por encima.',
    '10-12 minutos, hasta que la carne esté blanca y se separe en láminas.',
    'Limón por encima al servir.'
  ],
  trucos:['Con la piel hacia arriba, la piel se queda crujiente y la carne jugosa. Los últimos 2 minutos a gratinar la dejan como de restaurante.'],
  diaMalo:'Filetes de dorada al microondas, tapados, con limón y sal: 3-4 minutos. Con unos espárragos de bote y listo.',
  conservar:'1-2 días. El pescado blanco pierde mucho de un día para otro.',
  ojo:'Si tiene alguna espina, está en la línea del centro del filete: se ve y se quita con los dedos antes de hornear.',
  kcal:410, p:36, c:8, f:25
},

'dorada-plancha-judias': {
  nombre:'Dorada a la plancha con judías verdes',
  icono:'pescado', tiempo:12, donde:'Sartén', tupper:'Mejor el mismo día',
  porQue:'Diez minutos, una sartén y ya tienes cena. La dorada a la plancha con la piel crujiente es de los pescados que más gustan a quien dice que no le gusta el pescado blanco.',
  ingredientes:[
    {q:'2 filetes', item:'dorada', nota:'Con piel'},
    {q:'200 g', item:'judías verdes', nota:'Congeladas, que ya vienen cortadas'},
    {q:'1', item:'limón'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'Filetes de dorada con piel, frescos o congelados. Las judías, congeladas.',
  pasos:[
    'Primero las judías: en un plato con un chorrito de agua, tapadas, 5 minutos al microondas. Escúrrelas y un poco de aceite y sal.',
    'Seca muy bien los filetes con papel de cocina, sobre todo la piel. Sal por los dos lados.',
    'Sartén bien caliente con un poco de aceite.',
    'Filetes con la piel hacia abajo. Aprieta con la espátula 10 segundos para que no se curven.',
    '3-4 minutos sin tocarlos, hasta que la carne esté blanca casi hasta arriba.',
    'Vuelta, 1 minuto más y fuera. Limón por encima al servir.'
  ],
  trucos:['Casi todo se hace por el lado de la piel: por eso queda crujiente por abajo y jugosa por arriba. Si le das muchas vueltas se rompe.'],
  diaMalo:'Es que ya es rapidísima.',
  conservar:'Mejor comerla hecha.',
  ojo:'Si la sartén no está bien caliente, la piel se pega. Espera a que el aceite brille antes de ponerla.',
  kcal:380, p:36, c:6, f:23
},

'bacalao-horno-ajo': {
  nombre:'Bacalao crujiente al horno con ajo',
  icono:'pescado', tiempo:20, donde:'Horno', tupper:'Regular',
  porQue:'Pescado blanco con mucha proteína y poca grasa. El bacalao aguanta bien la cocción, así que es difícil que te salga seco: buena opción mientras coges confianza.',
  ingredientes:[
    {q:'1-2 lomos', item:'bacalao fresco o desalado'},
    {q:'3 dientes', item:'ajo'},
    {q:'1 chorro', item:'aceite de oliva'},
    {q:'Opcional', item:'pan rallado o guindilla'}
  ],
  compra:'Búscalo como "bacalao desalado" o "al punto de sal" — ese va directo. El bacalao en salazón entero necesita dos días de desalado; ni lo mires.',
  pasos:[
    'Horno a 200°C.',
    'Bacalao en la fuente con un chorro de aceite.',
    'Lamina los ajos y dóralos en una sartén aparte con aceite, a fuego suave. Cuando estén dorados, échalos por encima del bacalao con su aceite.',
    'Si quieres que quede crujiente, una cucharada de pan rallado por encima.',
    '12-15 minutos. Gratina los últimos 3 si le has puesto pan rallado.'
  ],
  trucos:['El aceite de dorar los ajos vale oro: échalo todo por encima, es donde está el sabor.'],
  diaMalo:'Airfryer, 10 minutos a 180°C con ajo en polvo.',
  conservar:'2 días.',
  ojo:'Si compras bacalao en salazón por error, no lo cocines sin desalar: es incomible.',
  kcal:400, p:40, c:10, f:22
},

'caballa-papillote': {
  nombre:'Caballa al papillote con pimiento y cebolla',
  icono:'pescado', tiempo:25, donde:'Horno', tupper:'Bueno',
  porQue:'La caballa es de los pescados azules con más omega-3 que existen, y de los más baratos del mostrador. Para el colesterol es tan buena como el salmón y cuesta la mitad. Deberías comerla más.',
  ingredientes:[
    {q:'2', item:'filetes de caballa'},
    {q:'1/2', item:'pimiento rojo'},
    {q:'1/2', item:'cebolla', nota:'En tiras finas'},
    {q:'1/2', item:'limón'},
    {q:'1 chorro', item:'aceite de oliva y sal'},
    {q:'Necesario', item:'papel de horno'}
  ],
  compra:'La caballa está en la pescadería y es de lo más barato. Pide que te la limpien y te saquen los filetes: es gratis y te ahorra el único paso complicado.',
  pasos:[
    'Horno a 190°C.',
    'Corta un trozo grande de papel de horno, del tamaño de un folio y medio.',
    'Pon en el centro el pimiento y la cebolla en tiras finas, con aceite y sal.',
    'Encima, los filetes de caballa con sal, limón y un chorrito de aceite.',
    'Cierra el papel como un paquete: junta los dos lados largos y dóblalos varias veces, luego dobla los extremos hacia abajo. Tiene que quedar cerrado para que el vapor no escape.',
    '15-18 minutos. Abre con cuidado, sale vapor muy caliente.'
  ],
  trucos:['El papillote es la técnica más agradecida que hay para alguien que empieza: no puedes quemarlo, no puedes secarlo y no ensucias nada.'],
  diaMalo:'Caballa en lata al natural sobre una tostada, con tomate. Suena a poco y es una cena perfectamente digna.',
  conservar:'2 días.',
  ojo:'No lo abras antes de tiempo para mirar: pierdes el vapor, que es lo que lo cocina.',
  kcal:520, p:38, c:14, f:36
},

'sardinas-horno-ensalada': {
  nombre:'Sardinas al horno con ensalada',
  icono:'pescado', tiempo:20, donde:'Horno', tupper:'Malo — cómelas hechas',
  porQue:'Junto con la caballa, el pescado azul más barato y con más omega-3 del mercado. Además llevan calcio si te comes la espina pequeña. Es probablemente la mejor relación calidad-precio-salud de todo tu menú.',
  ingredientes:[
    {q:'6-8', item:'sardinas frescas'},
    {q:'2 puñados', item:'lechuga o mezcla de hojas', nota:'Iceberg, romana o una bolsa de mezclum, la que haya. Una bolsa da para 2-3 cenas.'},
    {q:'1', item:'tomate'},
    {q:'1/2', item:'pepino', nota:'O una zanahoria rallada, lo que tengas'},
    {q:'1', item:'limón'},
    {q:'Al gusto', item:'aceite de oliva, sal gorda y vinagre'}
  ],
  compra:'En la pescadería, y pide que te las limpien. Son de temporada: en primavera y verano están mejor y más baratas.',
  pasos:[
    'Horno a 200°C.',
    'Coloca las sardinas en la bandeja, sin amontonarlas. Sal gorda por encima y un chorro de aceite.',
    '10-12 minutos. No más.',
    'Mientras, la ensalada: hojas en el plato, el tomate en gajos y el pepino en rodajas finas por encima. Aceite, vinagre y sal.',
    'Limón sobre las sardinas al servir.'
  ],
  trucos:['Papel de horno debajo, o pasarás media hora fregando la bandeja.'],
  diaMalo:'Sardinillas de lata sobre tostada con tomate. En serio, cuenta.',
  conservar:'Cómelas el día. Al día siguiente huelen mucho y pierden.',
  ojo:'El olor se queda en la cocina. Enciende el extractor antes de empezar y abre una ventana.',
  kcal:480, p:36, c:12, f:32
},

'salmon-ahumado-ensalada': {
  nombre:'Salmón ahumado con ensalada verde',
  icono:'pescado', tiempo:5, donde:'En frío', tupper:'Bueno',
  porQue:'Cena de cinco minutos sin encender nada, con la proteína y el omega-3 resueltos. Es la cena que salva los domingos por la noche cuando no quieres ni ver la cocina.',
  ingredientes:[
    {q:'100 g', item:'salmón ahumado', nota:'Un paquete pequeño'},
    {q:'2 puñados', item:'lechuga o mezcla de hojas', nota:'Iceberg, romana o una bolsa de mezclum, la que haya. Una bolsa da para 2-3 cenas.'},
    {q:'6', item:'tomates cherry'},
    {q:'Opcional', item:'aguacate o cebolleta'},
    {q:'Al gusto', item:'aceite de oliva, limón y sal'}
  ],
  compra:'El salmón ahumado en lonchas está en la nevera. Ojo: lleva bastante sal, así que no le eches casi nada más de sal al plato.',
  pasos:[
    'Las hojas en el plato y los tomates cherry partidos por la mitad.',
    'Salmón ahumado por encima.',
    'Aceite, limón, y muy poca sal.',
    'Ya está.'
  ],
  trucos:['Es la cena que deberías tener siempre de reserva en la nevera para cuando no tengas fuerzas para cocinar. Sin abrir aguanta bastantes días.'],
  diaMalo:'Esta ya es la de día malo.',
  conservar:'Una vez abierto, 2 días.',
  ojo:'Lleva bastante sal de por sí: no la añadas por costumbre.',
  kcal:420, p:32, c:10, f:28
}

};

/* ============================ CEFALÓPODOS ============================ */
Object.assign(PLATOS, {

'calamar-plancha-ensalada': {
  nombre:'Calamar a la plancha con ensalada',
  icono:'marisco', tiempo:12, donde:'Sartén', tupper:'Regular — se pone duro',
  porQue:'Muchísima proteína y prácticamente nada de grasa. Como cena es de las más ligeras que puedes hacerte, y se hace en cinco minutos de fuego.',
  ingredientes:[
    {q:'250 g', item:'calamar limpio', nota:'En anillas o entero'},
    {q:'2 puñados', item:'lechuga o mezcla de hojas', nota:'Iceberg, romana o una bolsa de mezclum, la que haya. Una bolsa da para 2-3 cenas.'},
    {q:'1', item:'tomate'},
    {q:'1/2', item:'pepino', nota:'O una zanahoria rallada, lo que tengas'},
    {q:'1 diente', item:'ajo'},
    {q:'1', item:'limón'},
    {q:'1 chorro', item:'aceite de oliva, vinagre, sal y perejil'}
  ],
  compra:'Pide en la pescadería "calamar limpio" y te lo dan listo. También lo hay congelado en anillas, que va perfecto y es más barato.',
  pasos:[
    'Antes de encender el fuego, la ensalada, que el calamar va muy rápido y no te deja: hojas en el plato, el tomate en gajos y el pepino en rodajas finas por encima. Aceite, vinagre y sal.',
    'Seca muy bien el calamar con papel de cocina. Suelta mucha agua y es lo que impide que se dore.',
    'Sartén a fuego fuerte con poco aceite. Tiene que estar muy caliente.',
    'Echa el calamar en una sola capa. No lo amontones.',
    '2 minutos por un lado, 1-2 por el otro. Y fuera.',
    'Ajo picado y perejil al final, fuera del fuego. Limón al servir.'
  ],
  trucos:['El calamar tiene dos puntos buenos: menos de 3 minutos, o más de 30. Entre medias se pone como una goma. Aquí vamos a la plancha, así que cronometra y sé estricto.'],
  diaMalo:'Anillas de calamar congeladas al airfryer, 8 minutos, y hojas de bolsa con un tomate.',
  conservar:'Mejor el día. Recalentado se endurece.',
  ojo:'Fuego fuerte y poco tiempo. Es el error más típico y no tiene arreglo una vez hecho.',
  kcal:360, p:36, c:12, f:16
},

'calamar-encebollado-patata': {
  raciones:2,
  nombre:'Calamar encebollado con patata',
  icono:'marisco', tiempo:45, donde:'Cazuela', tupper:'Muy bueno — mejor al día siguiente',
  porQue:'Este es el otro extremo del calamar: cocción larga y suave hasta que queda tierno. Es un plato de domingo, para hacer con calma, y de los que mejor saben recalentados.',
  ingredientes:[
    {q:'400 g', item:'calamar limpio'},
    {q:'2', item:'cebollas grandes'},
    {q:'2', item:'patatas'},
    {q:'2 dientes', item:'ajo'},
    {q:'1 vaso', item:'vino blanco', nota:'Opcional, pero cambia mucho'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'Nada raro.',
  pasos:[
    'Corta las cebollas en tiras finas. Es lo más pesado del plato, pero es lo que le da todo.',
    'Cazuela con aceite a fuego medio-bajo. Cebolla con una pizca de sal.',
    'Déjala 15-20 minutos removiendo de vez en cuando, hasta que esté muy blanda y dorada. Con prisa no sale.',
    'Añade el ajo picado y el calamar en anillas. Sube el fuego 2 minutos.',
    'Echa el vino y deja que hierva 2 minutos para que se evapore el alcohol.',
    'Añade las patatas en trozos y agua hasta casi cubrir. Tapa y 20 minutos a fuego suave, hasta que la patata esté tierna.'
  ],
  trucos:[
    'Te toca un miércoles, pero no es plato de entre semana: hazlo el domingo antes. Sale para dos raciones, está mejor recalentado y el miércoles solo es calentarlo.',
    'La patata no se corta: se "casca". Clava el cuchillo un poco y haz palanca hasta que se rompa sola. Así suelta almidón y la salsa espesa.'
  ],
  diaMalo:'Si no lo dejaste hecho el domingo: calamar a la plancha con una patata al microondas, 15 minutos.',
  conservar:'3 días, y está mejor al día siguiente. Congela bien.',
  ojo:'No tengas prisa con la cebolla. Es literalmente el 80% del sabor del plato.',
  kcal:560, p:38, c:52, f:20
},

'pulpo-gallega-patata': {
  nombre:'Pulpo a la gallega con patata y pimentón',
  icono:'marisco', tiempo:30, donde:'Cazuela', tupper:'Bueno',
  porQue:'Proteína altísima, grasa casi cero. Y es un plato que impresiona muchísimo para lo poco que cuesta hacerlo, si compras el pulpo ya cocido.',
  ingredientes:[
    {q:'300 g', item:'pulpo cocido', nota:'Ya cocido, en bandeja o al vacío'},
    {q:'2', item:'patatas'},
    {q:'1 cucharadita', item:'pimentón', nota:'Dulce, o picante si te gusta'},
    {q:'Al gusto', item:'aceite de oliva virgen extra y sal gorda'}
  ],
  compra:'Busca "pulpo cocido" en la nevera o al vacío: te ahorra dos horas de cocción y el riesgo de que quede duro. Cuesta más, pero es la diferencia entre hacerlo y no hacerlo.',
  pasos:[
    'Cuece las patatas enteras con piel, 20-25 minutos, hasta que entre el cuchillo sin resistencia.',
    'Pélalas y córtalas en rodajas gruesas. Ponlas de base en el plato.',
    'Corta el pulpo en rodajas con tijeras, que va mucho mejor que con cuchillo.',
    'Pulpo encima de la patata.',
    'Sal gorda, pimentón por encima y un buen chorro de aceite de oliva virgen extra en crudo.'
  ],
  trucos:['Se sirve templado, ni ardiendo ni frío de nevera. Si el pulpo viene de la nevera, un golpe corto de microondas o un minuto en el agua caliente de las patatas.'],
  diaMalo:'Pulpo cocido en rodajas + patata del microondas + pimentón y aceite. Diez minutos.',
  conservar:'2 días.',
  ojo:'El aceite se echa en crudo al final, nunca se calienta. Es la mitad del plato.',
  kcal:520, p:40, c:48, f:18
},

'calamares-pulpo-gallega': {
  nombre:'Calamares y pulpo a la gallega con patata',
  icono:'marisco', tiempo:30, donde:'Sartén y cazuela', tupper:'Regular',
  porQue:'La versión de fin de semana del anterior: dos proteínas del mar en el mismo plato, muchísima proteína y poquísima grasa.',
  ingredientes:[
    {q:'200 g', item:'pulpo cocido'},
    {q:'200 g', item:'calamar limpio'},
    {q:'2', item:'patatas'},
    {q:'1 cucharadita', item:'pimentón'},
    {q:'Al gusto', item:'aceite de oliva virgen extra y sal gorda'}
  ],
  compra:'Igual que el anterior. El pulpo, siempre ya cocido.',
  pasos:[
    'Cuece las patatas enteras con piel, 20-25 minutos.',
    'Mientras, seca bien el calamar y hazlo a la plancha con fuego fuerte, 2 minutos por lado. Reserva.',
    'Corta el pulpo en rodajas con tijeras.',
    'Monta: patata en rodajas de base, calamar y pulpo encima.',
    'Sal gorda, pimentón y aceite en crudo.'
  ],
  trucos:['Aprovecha la olla de las patatas para templar el pulpo justo antes de servir.'],
  diaMalo:'Solo el pulpo, sin calamar. Igual de bueno y la mitad de trabajo.',
  conservar:'2 días, pero el calamar se endurece.',
  ojo:'El calamar, fuego fuerte y poco tiempo. El pulpo ya viene cocido, solo se templa.',
  kcal:540, p:46, c:48, f:18
},

/* ============================ AVES ============================ */

'pollo-plancha-arroz-pimientos': {
  nombre:'Pollo a la plancha con arroz y pimientos',
  icono:'ave', tiempo:25, donde:'Sartén', tupper:'Perfecto',
  porQue:'El plato más versátil del menú y el que mejor aguanta el tupper. La pechuga de pollo es proteína casi pura con muy poca grasa: es lo que te permite cuadrar el resto del día sin pensarlo.',
  ingredientes:[
    {q:'1', item:'pechuga de pollo', nota:'150-180 g, en filetes'},
    {q:'70 g en crudo', item:'arroz', nota:'Integral mejor que blanco'},
    {q:'1', item:'pimiento rojo o verde'},
    {q:'1/2', item:'cebolla', nota:'Opcional'},
    {q:'1 chorro', item:'aceite de oliva, sal y pimienta'}
  ],
  compra:'La pechuga ya fileteada te ahorra el paso más incómodo. En bandeja, en la nevera.',
  pasos:[
    'Pon el arroz a cocer según el paquete.',
    'Corta el pimiento en tiras. Sartén con aceite a fuego medio, pimiento con sal, 8-10 minutos hasta que esté blando.',
    'Saca el pimiento y reserva.',
    'Sube el fuego. Salpimienta el pollo y hazlo 3-4 minutos por cada lado, sin moverlo, hasta que esté dorado.',
    'Comprueba que está hecho: córtalo por el centro, tiene que estar blanco entero, sin nada rosa.',
    'Monta el plato con el arroz, el pimiento y el pollo.'
  ],
  trucos:[
    'Si haces el doble de pollo y el doble de arroz, tienes el tupper de mañana hecho sin trabajo extra. Es el plato ideal para eso.',
    'Salpimienta el pollo 10 minutos antes de hacerlo si tienes tiempo: queda bastante más jugoso.'
  ],
  diaMalo:'Vasito de arroz al microondas + pollo al airfryer 12 minutos + pimiento congelado. Ocho minutos de trabajo.',
  conservar:'3 días. Es de lo mejor del menú para tupper.',
  ojo:'El pollo poco hecho no se puede comer. Ante la duda, córtalo y mira: blanco entero.',
  kcal:600, p:48, c:62, f:16
},

'pechuga-quinoa-brocoli': {
  nombre:'Pechuga a la plancha con quinoa y brócoli',
  icono:'ave', tiempo:25, donde:'Sartén', tupper:'Perfecto',
  porQue:'La quinoa tiene más proteína y más fibra que el arroz, y se hace en 15 minutos. Como cereal es de los que mejor te vienen: sube el azúcar más despacio y llena más.',
  ingredientes:[
    {q:'60 g en crudo', item:'quinoa'},
    {q:'1', item:'pechuga de pollo'},
    {q:'1/2', item:'brócoli'},
    {q:'1 chorro', item:'aceite de oliva, sal y pimienta'}
  ],
  compra:'La quinoa está con los arroces y pastas. Compra la que viene ya lavada — si no, hay que enjuagarla o amarga.',
  pasos:[
    'Enjuaga la quinoa en un colador fino bajo el grifo, 30 segundos.',
    'Ponla a cocer con el doble de agua que de quinoa, 15 minutos. Está lista cuando ves que a cada grano le sale una especie de rabito blanco.',
    'A los 8 minutos, echa el brócoli en trozos en la misma olla.',
    'Sartén caliente, pechuga salpimentada, 3-4 minutos por cada lado.',
    'Comprueba que está blanca por dentro y monta el plato.'
  ],
  trucos:['El rabito blanco del grano es la señal infalible de que la quinoa está en su punto. Si no lo ves, le faltan minutos.'],
  diaMalo:'Quinoa en vasito al microondas, brócoli congelado, pollo al airfryer.',
  conservar:'3 días.',
  ojo:'Si la quinoa amarga es que no la enjuagaste. No tiene arreglo, pero la próxima vez ya lo sabes.',
  kcal:580, p:50, c:52, f:18
},

'pavo-champinones-arroz': {
  nombre:'Pavo con judías verdes salteadas y arroz',
  icono:'ave', tiempo:22, donde:'Sartén', tupper:'Perfecto',
  porQue:'El pavo es aún más magro que el pollo: es de las carnes con menos grasa que existen, lo cual viene muy bien para el corazón. Y las judías verdes ponen volumen, fibra y un punto crujiente sin sumar casi nada.',
  ingredientes:[
    {q:'150 g', item:'filetes de pavo'},
    {q:'70 g en crudo', item:'arroz'},
    {q:'200 g', item:'judías verdes', nota:'Congeladas valen igual y ya vienen cortadas'},
    {q:'1 diente', item:'ajo'},
    {q:'1 chorro', item:'aceite de oliva, sal y perejil'}
  ],
  compra:'Los filetes de pavo están al lado de los de pollo. Las judías verdes, en bolsa en congelados: ya vienen limpias y cortadas.',
  pasos:[
    'Arroz a cocer.',
    'Judías verdes: congeladas, 5 minutos al microondas en un plato tapado con un poco de agua; frescas, 8 minutos hervidas.',
    'Escúrrelas bien. Sartén con aceite a fuego fuerte, judías y ajo picado, 3-4 minutos hasta que cojan color.',
    'Sal y saca a un plato.',
    'En la misma sartén, el pavo salpimentado, 2-3 minutos por lado. Es fino y se hace enseguida.',
    'Junta todo y perejil por encima.'
  ],
  trucos:['Escurre bien las judías antes de la sartén: si van mojadas, en vez de dorarse se cuecen.'],
  diaMalo:'Vasito de arroz + pavo al airfryer + judías verdes congeladas al microondas, 10 minutos.',
  conservar:'3 días.',
  ojo:'El pavo se seca antes que el pollo porque tiene menos grasa. Cuidado con pasarlo.',
  kcal:560, p:48, c:60, f:14
},

'pavo-plancha-ensalada': {
  nombre:'Pavo a la plancha con ensalada',
  icono:'ave', tiempo:10, donde:'Sartén', tupper:'Bueno',
  porQue:'Cena rápida, ligerísima y con mucha proteína. Diez minutos de principio a fin.',
  ingredientes:[
    {q:'150 g', item:'filetes de pavo'},
    {q:'2 puñados', item:'lechuga o mezcla de hojas', nota:'Iceberg, romana o una bolsa de mezclum, la que haya. Una bolsa da para 2-3 cenas.'},
    {q:'1', item:'tomate'},
    {q:'1/2', item:'pepino', nota:'O una zanahoria rallada, lo que tengas'},
    {q:'Al gusto', item:'aceite de oliva, vinagre y sal'}
  ],
  compra:'Nada especial.',
  pasos:[
    'Sartén caliente con poco aceite.',
    'Pavo salpimentado, 2-3 minutos por lado.',
    'Al lado, la ensalada: hojas en el plato, el tomate en gajos y el pepino en rodajas finas por encima. Aceite, vinagre y sal.'
  ],
  trucos:['Un poco de ajo en polvo y pimentón sobre el pavo antes de la plancha cambia bastante y no cuesta nada.'],
  diaMalo:'Ya lo es.',
  conservar:'2 días.',
  ojo:'Nada.',
  kcal:400, p:44, c:12, f:18
},

'pavo-airfryer-pimiento-champinon': {
  nombre:'Pavo al airfryer con pimiento y cebolla asados',
  icono:'ave', tiempo:18, donde:'Airfryer', tupper:'Bueno',
  porQue:'Todo en el airfryer: enciendes, esperas y ya está. Es la cena de los días que no quieres estar de pie en la cocina.',
  ingredientes:[
    {q:'150 g', item:'filetes de pavo'},
    {q:'1', item:'pimiento rojo'},
    {q:'1', item:'cebolla', nota:'Mediana'},
    {q:'1 chorro', item:'aceite de oliva, sal, ajo en polvo y pimentón'}
  ],
  compra:'Nada especial.',
  pasos:[
    'Corta el pimiento en tiras y la cebolla en gajos gruesos, de un dedo.',
    'Mézclalos en un bol con aceite, sal y ajo en polvo.',
    'A la cesta del airfryer, 10 minutos a 190°C.',
    'Sacude la cesta y pon el pavo salpimentado encima.',
    '7-8 minutos más a 190°C.'
  ],
  trucos:['Sacudir la cesta a mitad es lo que hace que se dore todo por igual. Si no, la parte de abajo se hace y la de arriba no.'],
  diaMalo:'Solo el pavo al airfryer y hojas de bolsa con un tomate.',
  conservar:'2 días.',
  ojo:'No llenes la cesta hasta arriba: si va muy apretado, se cuece en vez de asarse.',
  kcal:440, p:46, c:18, f:20
},

'brochetas-pavo-pimiento': {
  nombre:'Brochetas de pavo con pimiento',
  icono:'ave', tiempo:20, donde:'Airfryer o sartén', tupper:'Bueno',
  porQue:'Lo mismo de siempre pero en formato distinto. Suena tonto, pero cambiar la forma de un plato ayuda a no aburrirse, y aburrirse es una de las razones por las que se abandonan los planes.',
  ingredientes:[
    {q:'150 g', item:'pavo en tacos'},
    {q:'1', item:'pimiento rojo'},
    {q:'1/2', item:'cebolla'},
    {q:'Necesario', item:'palos de brocheta'},
    {q:'1 chorro', item:'aceite, sal, pimentón y ajo en polvo'}
  ],
  compra:'Los palos de brocheta están en la sección de menaje o al lado del papel de aluminio. Si son de madera, mójalos 10 minutos antes.',
  pasos:[
    'Si los palos son de madera, déjalos en agua mientras preparas lo demás.',
    'Corta el pavo, el pimiento y la cebolla en trozos parecidos, del tamaño de un bocado.',
    'Mézclalo en un bol con aceite, sal, pimentón y ajo en polvo. Déjalo 10 minutos si puedes.',
    'Monta las brochetas alternando: pavo, pimiento, cebolla, pavo...',
    'Airfryer 12 minutos a 190°C, dándoles la vuelta a mitad. O sartén 10 minutos girándolas.'
  ],
  trucos:['Trozos del mismo tamaño = todo se hace a la vez. Es la única regla que importa en una brocheta.'],
  diaMalo:'Lo mismo pero sin montar brochetas: todo salteado en la sartén.',
  conservar:'2 días.',
  ojo:'Los palos de madera sin mojar se queman en el airfryer.',
  kcal:420, p:44, c:18, f:18
},

'pollo-curry-pimiento': {
  nombre:'Pollo al curry ligero con pimiento',
  icono:'ave', tiempo:20, donde:'Sartén', tupper:'Muy bueno',
  porQue:'Un plato con sabor de verdad, que es más importante de lo que parece: un plan del que disfrutas es un plan que sigues. Esta versión va con leche de coco ligera o yogur, no con nata.',
  ingredientes:[
    {q:'1', item:'pechuga de pollo en tacos'},
    {q:'1', item:'pimiento rojo'},
    {q:'1/2', item:'cebolla'},
    {q:'1 cucharada', item:'curry en polvo'},
    {q:'100 ml', item:'leche de coco ligera', nota:'O 2 cucharadas de yogur natural'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'El curry en polvo está en especias. La leche de coco ligera, en la sección internacional: busca la que pone "light" o "ligera", porque la normal lleva mucha grasa saturada y no interesa.',
  pasos:[
    'Cebolla y pimiento en tiras, a la sartén con aceite, 8 minutos.',
    'Añade el pollo en tacos, 5 minutos, hasta que esté blanco por fuera.',
    'Baja el fuego, echa el curry y remueve 30 segundos para que se tueste.',
    'Echa la leche de coco y sal, y deja 5 minutos a fuego suave.',
    'Comprueba que el pollo está hecho por dentro.'
  ],
  carboCena:'medio vasito de arroz (unos 50 g en crudo), que con la salsa del curry es lo que pega',
  trucos:['Si usas yogur en vez de leche de coco, échalo con el fuego apagado o se corta.'],
  diaMalo:'Pollo al airfryer con curry en polvo espolvoreado. Sin salsa, pero con el mismo sabor.',
  conservar:'3 días, y al día siguiente está mejor.',
  ojo:'El curry hay que tostarlo un momento en el aceite: si lo echas directamente al líquido, sabe a polvo.',
  kcal:540, p:46, c:28, f:26
},

'arroz-pollo-familia': {
  nombre:'Arroz con pollo, pimiento y cebolla',
  icono:'ave', tiempo:50, donde:'Cazuela', tupper:'Bueno',
  porQue:'El plato de domingo en familia. Es un arroz de toda la vida, escala fácil para varios y no requiere ninguna técnica complicada.',
  ingredientes:[
    {q:'80 g por persona', item:'arroz redondo'},
    {q:'1 por persona', item:'contramuslo o pechuga de pollo'},
    {q:'1', item:'pimiento rojo'},
    {q:'1', item:'cebolla'},
    {q:'2 dientes', item:'ajo'},
    {q:'1 vaso', item:'tomate triturado'},
    {q:'Doble que de arroz', item:'caldo de pollo o agua'},
    {q:'Al gusto', item:'aceite, sal, pimentón y azafrán o colorante'}
  ],
  compra:'Arroz redondo tipo bomba, o el normal de paella. Para esto no uses arroz largo: queda suelto y no es lo que buscas.',
  pasos:[
    'Cazuela ancha con aceite. Dora el pollo troceado y salado, 6-8 minutos. Sácalo.',
    'En el mismo aceite, cebolla, pimiento y ajo, 10 minutos a fuego medio.',
    'Echa el tomate triturado, 5 minutos más.',
    'Fuego bajo, pimentón, remueve rápido. Vuelve a meter el pollo.',
    'Echa el arroz y remueve 1 minuto para que se impregne.',
    'Echa el caldo caliente (el doble de volumen que de arroz), el azafrán y sal. Sube el fuego hasta que hierva.',
    'Baja a fuego medio-bajo, 18 minutos SIN REMOVER. Apaga y deja reposar 5 minutos tapado.'
  ],
  trucos:[
    'El arroz no se remueve nunca una vez echado el caldo. Si lo remueves suelta almidón y sale pastoso.',
    'El caldo tiene que estar caliente cuando lo echas. Si está frío, corta la cocción y el grano queda desigual.'
  ],
  diaMalo:'No es plato de día malo. Cambia por pollo a la plancha con arroz de vasito.',
  conservar:'2 días. El arroz pierde textura pero se come bien.',
  ojo:'Los 18 minutos son 18. Ni abrir, ni remover, ni probar.',
  kcal:680, p:44, c:82, f:20
},

'muslitos-horno-patata': {
  raciones:2,
  nombre:'Muslitos de pollo al horno con patata',
  icono:'ave', tiempo:50, donde:'Horno', tupper:'Muy bueno',
  porQue:'Plato de domingo que se hace solo: lo metes al horno y te olvidas 45 minutos. El muslo tiene algo más de grasa que la pechuga, pero también mucho más sabor, y es bastante más barato.',
  ingredientes:[
    {q:'4-6', item:'muslitos o jamoncitos de pollo'},
    {q:'3-4', item:'patatas'},
    {q:'1', item:'cebolla'},
    {q:'4 dientes', item:'ajo', nota:'Sin pelar, enteros'},
    {q:'Al gusto', item:'aceite, sal, pimentón, orégano y limón'}
  ],
  compra:'Los jamoncitos son la parte de abajo del muslo y son de lo más barato del pollo. En bandeja, en la nevera.',
  pasos:[
    'Horno a 200°C.',
    'Corta las patatas en rodajas de un centímetro y la cebolla en tiras. Extiéndelas en la bandeja con aceite y sal.',
    'Salpimienta los muslitos y frótalos con pimentón, orégano y un poco de aceite. Ponlos encima de las patatas.',
    'Reparte los ajos enteros sin pelar y riega todo con un chorro de limón.',
    '45-50 minutos. A los 25, dale la vuelta a los muslitos.',
    'Están listos cuando la piel está dorada y crujiente y al pinchar cerca del hueso sale jugo transparente, no rosado.'
  ],
  trucos:[
    'Los ajos sin pelar se asan enteros y luego se aprietan: sale una crema dulce que está buenísima con la patata.',
    'Los muslitos van encima de las patatas a propósito: la grasa que sueltan cae sobre ellas y las mejora mucho.'
  ],
  diaMalo:'Muslitos al airfryer, 25 minutos a 190°C dándoles la vuelta a mitad. Sin patata.',
  conservar:'3 días. Se recalienta muy bien al airfryer y queda crujiente otra vez.',
  ojo:'Jugo rosado cerca del hueso = le faltan minutos. Vuelve a meterlo sin miedo.',
  kcal:700, p:46, c:60, f:32
}

});

/* ============================ CARNE, HUEVO Y FRÍOS ============================ */
Object.assign(PLATOS, {

'solomillo-patata-pimientos': {
  nombre:'Solomillo de cerdo con patata al horno y pimientos',
  icono:'carne', tiempo:45, donde:'Horno y sartén', tupper:'Bueno',
  porQue:'El solomillo de cerdo es, con diferencia, la parte más magra del cerdo: tiene menos grasa que muchos cortes de ternera. Es la carne roja que mejor encaja en el plan.',
  ingredientes:[
    {q:'200 g', item:'solomillo de cerdo'},
    {q:'2', item:'patatas'},
    {q:'1', item:'pimiento rojo'},
    {q:'2 dientes', item:'ajo'},
    {q:'Al gusto', item:'aceite, sal, pimienta y romero'}
  ],
  compra:'Pide "solomillo de cerdo": es una pieza alargada y estrecha. No lo confundas con la cinta de lomo, que es más ancha y queda más seca.',
  pasos:[
    'Horno a 200°C. Patatas en rodajas y pimiento en tiras, a la bandeja con aceite y sal. 25 minutos.',
    'Mientras, saca el solomillo de la nevera para que se atempere.',
    'Sartén muy caliente con poco aceite. Sella el solomillo entero: 2 minutos por cada cara, hasta que esté dorado por fuera.',
    'Pásalo a la bandeja del horno con las patatas, 10-12 minutos más.',
    'MUY IMPORTANTE: sácalo y déjalo reposar 5 minutos antes de cortar.',
    'Córtalo en medallones de dos dedos.'
  ],
  trucos:[
    'El reposo de 5 minutos no es opcional: si lo cortas nada más sacarlo, todo el jugo se queda en la tabla y la carne sale seca.',
    'El solomillo puede quedar ligeramente rosado por dentro y está perfecto. No hay que hacerlo hasta que esté gris.'
  ],
  diaMalo:'Solomillo en medallones a la sartén, 3 minutos por lado, y hojas de bolsa con un tomate.',
  conservar:'2-3 días. Frío en ensalada está muy bueno.',
  ojo:'Pasado de horno queda como una suela. Es carne muy magra y perdona poco.',
  kcal:620, p:48, c:52, f:24
},

'bistec-ternera-ensalada-patata': {
  nombre:'Bistec de ternera con ensalada de patata',
  icono:'carne', tiempo:30, donde:'Sartén', tupper:'Regular',
  porQue:'La ternera aporta hierro que se absorbe muy bien, mejor que el de las legumbres. Una vez por semana está bien; más, no compensa.',
  ingredientes:[
    {q:'180 g', item:'bistec de ternera'},
    {q:'2', item:'patatas'},
    {q:'1/2', item:'cebolleta'},
    {q:'1', item:'huevo', nota:'Opcional'},
    {q:'Al gusto', item:'aceite, vinagre, sal y pimienta'}
  ],
  compra:'Para plancha pide "filete de ternera" o "babilla". No hace falta que sea la pieza más cara, al contrario.',
  pasos:[
    'Cuece las patatas enteras con piel, 20-25 minutos. Si le pones huevo, cuécelo en la misma olla los 10 primeros minutos.',
    'Saca la carne de la nevera 20 minutos antes. Es lo que más influye en cómo queda.',
    'Pela y corta las patatas en dados. Mezcla con cebolleta picada, aceite, vinagre y sal.',
    'Sartén muy caliente, casi sin aceite. Sala la carne justo antes.',
    '2-3 minutos por lado para que quede al punto. Un minuto más por lado si lo quieres hecho.',
    'Deja reposar 3 minutos antes de comerlo.'
  ],
  trucos:['Carne fría de nevera directa a la sartén = por fuera quemada y por dentro fría. Sácala antes, siempre.'],
  diaMalo:'Bistec a la plancha y hojas de bolsa con un tomate. Sin patata.',
  conservar:'2 días, pero recalentada pierde mucho.',
  ojo:'No la sales con mucha antelación: saca el jugo y se queda seca.',
  kcal:640, p:46, c:50, f:28
},

'ternera-plancha-champinones-patata': {
  nombre:'Ternera a la plancha con espárragos trigueros y patata',
  icono:'carne', tiempo:40, donde:'Sartén', tupper:'Regular',
  porQue:'Los espárragos trigueros a la plancha aportan mucho sabor sin sumar casi nada, y hacen que un plato de carne parezca mucho más completo.',
  ingredientes:[
    {q:'180 g', item:'filete de ternera'},
    {q:'1 manojo', item:'espárragos trigueros'},
    {q:'2', item:'patatas'},
    {q:'2 dientes', item:'ajo'},
    {q:'Al gusto', item:'aceite, sal, pimienta y perejil'}
  ],
  compra:'Nada especial.',
  pasos:[
    'Patatas en rodajas al horno con aceite y sal, 30 minutos a 200°C. O al microondas 8 minutos si vas justo.',
    'Saca la carne de la nevera con antelación.',
    'Quita el final duro de los espárragos: dobla cada uno y se parte solo por donde toca. Sartén fuerte con aceite, 5-6 minutos dándoles la vuelta, sal al final. Reserva.',
    'Misma sartén, más caliente aún. Ternera 2-3 minutos por lado.',
    'Reposo de 3 minutos y sírvela con los espárragos al lado.'
  ],
  trucos:['Haz los espárragos primero y la carne después en la misma sartén: la carne aprovecha el sabor que han dejado.'],
  diaMalo:'Ternera a la plancha y los espárragos al airfryer, 8 minutos a 200°C, mientras se hace la carne.',
  conservar:'2 días.',
  ojo:'Si los espárragos son muy gruesos, dales 2 minutos más o pártelos a lo largo.',
  kcal:620, p:46, c:46, f:28
},

'tortilla-francesa-tomate': {
  nombre:'Tortilla francesa con tomate aliñado',
  icono:'huevo', tiempo:8, donde:'Sartén', tupper:'Malo — cómela hecha',
  porQue:'La cena de emergencia por excelencia. El huevo es la proteína más completa que existe y la más barata. Hasta 4 por semana entran sin problema en lo que se recomienda en España.',
  ingredientes:[
    {q:'2-3', item:'huevos'},
    {q:'1-2', item:'tomates'},
    {q:'Opcional', item:'espinacas'},
    {q:'Al gusto', item:'aceite de oliva, sal y orégano'}
  ],
  compra:'Nada. Ten siempre huevos en casa: es lo que separa cenar de pedir a domicilio un martes malo.',
  pasos:[
    'Corta el tomate en rodajas y aliña con aceite, sal y orégano. Reserva.',
    'Bate los huevos con una pizca de sal. Bátelos bien, 20 segundos.',
    'Sartén pequeña a fuego medio con un poco de aceite.',
    'Echa el huevo. Espera 20 segundos y luego, con una espátula, ve llevando los bordes hacia el centro e inclina la sartén para que el huevo líquido ocupe el hueco.',
    'Cuando esté casi cuajada pero aún tierna por encima, dobla por la mitad.',
    'Fuera. Se hace en menos de 2 minutos.'
  ],
  trucos:[
    'Fuego medio, no fuerte. La tortilla francesa se hace despacio; a fuego fuerte se dora por fuera y queda cruda dentro.',
    'Si le echas espinacas, saltéalas antes 1 minuto y luego echa el huevo encima.'
  ],
  diaMalo:'Esta ya es la de día malo. Si ni esto, dos huevos duros y un tomate.',
  conservar:'Cómela hecha.',
  ojo:'Sartén pequeña. En una grande el huevo se extiende demasiado y sale una oblea.',
  kcal:380, p:24, c:14, f:26
},

'tortilla-espinacas-ensalada': {
  nombre:'Tortilla de espinacas con ensalada',
  icono:'huevo', tiempo:12, donde:'Sartén', tupper:'Regular',
  porQue:'Huevo y verdura en el mismo plato, y de las cenas que más llenan por lo poco que pesan. Las espinacas aportan hierro y fibra sin apenas calorías.',
  ingredientes:[
    {q:'3', item:'huevos'},
    {q:'2 puñados', item:'espinacas'},
    {q:'1 diente', item:'ajo'},
    {q:'2 puñados', item:'lechuga o mezcla de hojas', nota:'Iceberg, romana o una bolsa de mezclum, la que haya. Una bolsa da para 2-3 cenas.'},
    {q:'1', item:'tomate'},
    {q:'1/2', item:'pepino', nota:'O una zanahoria rallada, lo que tengas'},
    {q:'Al gusto', item:'aceite de oliva, vinagre y sal'}
  ],
  compra:'Espinacas frescas en bolsa o congeladas, las dos van bien.',
  pasos:[
    'Ajo picado en la sartén con aceite, 30 segundos.',
    'Espinacas, remueve hasta que se reduzcan, 2 minutos. Escurre el agua que hayan soltado.',
    'Bate los huevos con sal y échalos sobre las espinacas.',
    'Fuego medio-bajo. Cuando los bordes cuajen, dale la vuelta con la ayuda de un plato.',
    '2 minutos más y fuera.',
    'Al lado, la ensalada: hojas en el plato, el tomate en gajos y el pepino en rodajas finas por encima. Aceite, vinagre y sal.'
  ],
  trucos:['Escurre bien las espinacas antes de echar el huevo: si sueltan agua dentro, la tortilla no cuaja bien.'],
  diaMalo:'Revuelto en vez de tortilla: mismo sabor, sin darle la vuelta, imposible que salga mal.',
  conservar:'2 días, fría está buena.',
  ojo:'Darle la vuelta con un plato es más fácil de lo que parece: plato encima, giras la sartén, y la deslizas de vuelta.',
  kcal:420, p:28, c:12, f:30
},

'revuelto-huevo-champinones': {
  nombre:'Revuelto de huevo con espárragos trigueros',
  icono:'huevo', tiempo:10, donde:'Sartén', tupper:'Malo',
  porQue:'Como la tortilla pero sin el paso de darle la vuelta, que es donde la gente se pone nerviosa. Cena de diez minutos con la proteína resuelta.',
  ingredientes:[
    {q:'3', item:'huevos'},
    {q:'1 manojo', item:'espárragos trigueros', nota:'Sin la parte dura, en trozos de tres dedos'},
    {q:'1 diente', item:'ajo'},
    {q:'Al gusto', item:'aceite de oliva, sal y perejil'}
  ],
  compra:'Nada especial.',
  pasos:[
    'Espárragos en trozos a la sartén con aceite y sal, fuego medio-fuerte, 5 minutos removiendo de vez en cuando.',
    'Cuando estén tiernos y algo dorados, ajo picado, 30 segundos.',
    'Baja el fuego a medio-bajo.',
    'Bate los huevos con sal y échalos por encima.',
    'Remueve constantemente con una espátula. Retira del fuego cuando aún estén algo líquidos: se terminan de hacer con el calor de la sartén.'
  ],
  trucos:['El revuelto se saca del fuego antes de que esté hecho del todo. Si esperas a que parezca listo en la sartén, en el plato estará seco.'],
  diaMalo:'Ya lo es.',
  conservar:'Cómelo hecho.',
  ojo:'Fuego bajo cuando entra el huevo. Con fuego fuerte sale gomoso.',
  kcal:400, p:26, c:8, f:30
},

'huevo-escalfado-tomate-espinacas': {
  nombre:'Huevo escalfado con tomate y espinacas',
  icono:'huevo', tiempo:12, donde:'Cazo', tupper:'Malo',
  porQue:'El huevo escalfado no lleva nada de grasa añadida, a diferencia del frito. Parece de restaurante y es de las cenas más ligeras que hay.',
  ingredientes:[
    {q:'2', item:'huevos', nota:'Lo más frescos posible'},
    {q:'2', item:'tomates'},
    {q:'2 puñados', item:'espinacas'},
    {q:'1 chorro', item:'vinagre', nota:'Para el agua'},
    {q:'Al gusto', item:'aceite de oliva, sal y ajo'}
  ],
  compra:'Los huevos, cuanto más frescos mejor escalfan. Mira la fecha.',
  pasos:[
    'Pon un cazo con agua a hervir. Cuando hierva, baja a fuego suave y echa un chorro de vinagre.',
    'Saltea las espinacas con un poco de aceite y ajo. Reserva. Corta el tomate y aliña.',
    'Casca un huevo en una taza. Con una cuchara, haz un remolino en el agua y deja caer el huevo en el centro.',
    '3 minutos exactos. La clara tiene que estar cuajada y la yema líquida.',
    'Sácalo con una espumadera y ponlo sobre las espinacas.'
  ],
  trucos:[
    'El remolino es lo que hace que la clara se envuelva sobre sí misma en vez de dispersarse.',
    'Si se te desmonta, no pasa nada: sabe exactamente igual. Se llama huevo escalfado feo y está buenísimo.'
  ],
  diaMalo:'Huevo a la plancha en vez de escalfado. Cero técnica.',
  conservar:'Cómelo hecho.',
  ojo:'El agua no debe hervir a borbotones cuando echas el huevo, o lo deshace. Tiene que estar temblando.',
  kcal:340, p:22, c:14, f:22
},

'ensalada-arroz-atun': {
  nombre:'Ensalada de arroz con atún y maíz',
  icono:'ensalada', tiempo:20, donde:'Olla y frío', tupper:'Perfecto — es su formato natural',
  porQue:'El tupper perfecto: se come frío, no huele en la oficina, no hay que calentar nada y no se estropea. Además el arroz enfriado genera almidón resistente, que se comporta como fibra.',
  ingredientes:[
    {q:'70 g en crudo', item:'arroz'},
    {q:'1 lata', item:'atún al natural'},
    {q:'1 lata pequeña', item:'maíz dulce'},
    {q:'1/2', item:'pimiento rojo', nota:'O aceitunas, según la versión'},
    {q:'1', item:'tomate', nota:'Opcional'},
    {q:'Al gusto', item:'aceite de oliva, vinagre y sal'}
  ],
  compra:'Todo de conserva menos el arroz y el pimiento. Es de las compras más baratas del menú.',
  pasos:[
    'Cuece el arroz según el paquete. Escúrrelo y pásalo por agua fría para cortar la cocción.',
    'Déjalo enfriar del todo. Si tienes prisa, extiéndelo en un plato llano.',
    'Corta el pimiento y el tomate en dados pequeños.',
    'Mézclalo todo con el atún escurrido y el maíz escurrido.',
    'Aliña con aceite, vinagre y sal.'
  ],
  trucos:['Hazla la noche antes. Está mejor, y por la mañana solo tienes que cogerla de la nevera.'],
  diaMalo:'Vasito de arroz frío + lata de atún + lata de maíz. Tres minutos y sin cocinar nada.',
  conservar:'3 días. De lo mejor del menú para tupper.',
  ojo:'Enfría bien el arroz antes de mezclar, o el calor estropea el resto.',
  kcal:560, p:34, c:72, f:14
},

'ensalada-pasta-atun': {
  nombre:'Ensalada de pasta integral con atún, tomate y aceitunas',
  icono:'ensalada', tiempo:20, donde:'Olla y frío', tupper:'Perfecto',
  porQue:'La pasta integral tiene bastante más fibra que la normal, lo cual te interesa tanto por el colesterol como porque llena más. En frío se come sin calentar nada.',
  ingredientes:[
    {q:'70 g en crudo', item:'pasta integral corta', nota:'Macarrones, espirales o lazos'},
    {q:'1 lata', item:'atún al natural'},
    {q:'1-2', item:'tomates'},
    {q:'1 puñado', item:'aceitunas'},
    {q:'Opcional', item:'huevo duro o cebolleta'},
    {q:'Al gusto', item:'aceite de oliva, vinagre y sal'}
  ],
  compra:'La pasta integral está al lado de la normal. Al principio sabe distinta; en dos semanas ya no lo notas.',
  pasos:[
    'Cuece la pasta 1 minuto MENOS de lo que diga el paquete: en frío se endurece un poco y así queda perfecta.',
    'Escurre y pasa por agua fría.',
    'Corta el tomate en dados y deshuesa las aceitunas si hace falta.',
    'Mezcla todo con el atún escurrido.',
    'Aliña con aceite, vinagre y sal.'
  ],
  trucos:['Un chorrito de aceite sobre la pasta recién escurrida evita que se pegue en la nevera.'],
  diaMalo:'Pasta de ayer + lata de atún + tomate. Cinco minutos.',
  conservar:'3 días.',
  ojo:'Si la cueces el tiempo completo, en frío queda blanda.',
  kcal:580, p:32, c:74, f:18
},

/* ============================ DESAYUNOS Y MEDIAS ============================ */

'tostada-jamon-fruta': {
  nombre:'Tostada integral con jamón y fruta',
  icono:'desayuno', tiempo:5, donde:'Tostadora', tupper:'—',
  porQue:'Desayuno completo de verdad: hidrato con fibra, proteína y fruta. El jamón serrano tiene mucha menos grasa de la que la gente cree, y el pan integral te mantiene sin hambre hasta media mañana.',
  ingredientes:[
    {q:'1-2 rebanadas', item:'pan integral'},
    {q:'2-3 lonchas', item:'jamón serrano o york'},
    {q:'1', item:'pieza de fruta', nota:'La que tengas: manzana, pera, plátano, naranja o dos mandarinas. Si son fresas o uvas, un puñado grande.'},
    {q:'Opcional', item:'tomate rallado y aceite de oliva'}
  ],
  compra:'Pan integral de verdad: mira que en los ingredientes la harina integral sea el primer ingrediente. Muchos panes "integrales" son harina blanca con salvado añadido.',
  pasos:[
    'Tuesta el pan.',
    'Si quieres, tomate rallado y un hilo de aceite.',
    'Jamón encima.',
    'La fruta, entera y aparte.'
  ],
  trucos:['Con tomate y aceite de oliva no solo sabe mejor: el aceite en crudo por la mañana es de las mejores grasas que puedes tomar.'],
  diaMalo:'Pan y jamón sin tostar. Cuenta igual.',
  conservar:'—',
  ojo:'La fruta entera, no en zumo. Entera llena; el zumo no.',
  kcal:380, p:20, c:48, f:12
},

'huevos-revueltos-tostada': {
  nombre:'Huevos revueltos con tostada y fruta',
  icono:'desayuno', tiempo:8, donde:'Sartén', tupper:'—',
  porQue:'El desayuno con más proteína del menú, y el que mejor aguanta sin que te dé hambre. Va en los días que no tienes prisa, típicamente fin de semana.',
  ingredientes:[
    {q:'2', item:'huevos'},
    {q:'1-2 rebanadas', item:'pan integral'},
    {q:'1', item:'pieza de fruta', nota:'La que tengas: manzana, pera, plátano, naranja o dos mandarinas. Si son fresas o uvas, un puñado grande.'},
    {q:'Al gusto', item:'aceite de oliva y sal'}
  ],
  compra:'Nada especial.',
  pasos:[
    'Pon el pan a tostar.',
    'Bate los huevos con sal.',
    'Sartén a fuego MEDIO-BAJO con un poco de aceite.',
    'Echa el huevo y remueve constantemente con una espátula.',
    'Retira del fuego cuando aún estén algo líquidos.'
  ],
  trucos:['Fuego bajo y remover sin parar. Es todo el secreto de un revuelto cremoso frente a uno gomoso.'],
  diaMalo:'Tostada con jamón y ya.',
  conservar:'—',
  ojo:'Fuego fuerte = huevo gomoso. Sin excepción.',
  kcal:420, p:26, c:40, f:18
},

'kefir-fruta-nueces': {
  nombre:'Kéfir con fruta y nueces',
  icono:'desayuno', tiempo:2, donde:'Sin cocinar', tupper:'—',
  porQue:'Dos minutos y tienes probióticos, proteína, fruta y las grasas buenas de las nueces. Las nueces en concreto tienen evidencia sólida a favor para el colesterol: un puñado al día es de las cosas más rentables que puedes hacer.',
  ingredientes:[
    {q:'1 vaso', item:'kéfir natural', nota:'Sin azucarar'},
    {q:'1', item:'pieza de fruta', nota:'Manzana, pera o plátano'},
    {q:'1 puñado pequeño', item:'nueces', nota:'Unas 4-5'}
  ],
  compra:'El kéfir está al lado de los yogures. Cógelo natural, sin azúcar ni sabores. Al principio sabe ácido; en una semana te acostumbras.',
  pasos:[
    'Kéfir en un bol.',
    'Fruta troceada por encima.',
    'Nueces.',
    'Ya está.'
  ],
  trucos:['Un puñado de nueces son 4-5, no un cuenco. Son muy buenas, pero también muy calóricas.'],
  diaMalo:'Ya lo es. Dos minutos.',
  conservar:'—',
  ojo:'Kéfir sin azucarar. Los de sabores llevan tanto azúcar como un postre.',
  kcal:340, p:16, c:38, f:16
},

'bolleria-capricho': {
  nombre:'Bollería o empanadilla',
  icono:'capricho', tiempo:0, donde:'Comprado', tupper:'—',
  porQue:'Esto está en el plan a propósito, y es importante que entiendas por qué. Un plan sin ningún capricho es un plan que abandonas en tres semanas. Está puesto en un día concreto, contado dentro del total, y no hay nada que compensar después.',
  ingredientes:[
    {q:'1', item:'lo que te apetezca', nota:'Croissant, napolitana, empanadilla...'}
  ],
  compra:'Donde quieras. Es el desayuno del día que te lo puedes permitir sin pensarlo.',
  pasos:[
    'Cómpralo.',
    'Cómetelo.',
    'Sigue con tu día.'
  ],
  trucos:['Cómpralo el mismo día, de uno en uno. Tener el paquete en casa es lo que convierte un capricho en un problema.'],
  diaMalo:'—',
  conservar:'—',
  ojo:'Si te lo saltas un día no hay premio, y si lo repites otro día no hay castigo. Está aquí para que el plan sea sostenible, no para ponerte a prueba.',
  kcal:380, p:8, c:48, f:18
},

'cafe-yogur-fruta': {
  nombre:'Café con leche y yogur o fruta',
  icono:'media', tiempo:3, donde:'Sin cocinar', tupper:'—',
  porQue:'La media mañana existe para que no llegues a la comida con hambre acumulada. Es el mismo mecanismo que la merienda: saltarte estas dos es lo que suele disparar el picoteo de la noche.',
  ingredientes:[
    {q:'1', item:'café con leche'},
    {q:'1', item:'yogur natural o pieza de fruta'}
  ],
  compra:'Yogur natural, no de sabores. Si te sabe soso, un poco de canela o de fruta troceada.',
  pasos:['Poco más que servirlo.'],
  trucos:['Ponlo en la mochila la noche antes. La media mañana que no llevas encima es la media mañana que no te tomas.'],
  diaMalo:'Solo el café. Pero intenta que sea con algo.',
  conservar:'—',
  ojo:'No te la saltes los días de entreno. Es la que evita llegar con demasiada hambre a la cena.',
  kcal:180, p:9, c:22, f:6
},

'yogur-fruta': {
  nombre:'Yogur con fruta',
  icono:'media', tiempo:2, donde:'Sin cocinar', tupper:'—',
  porQue:'Merienda estándar. Su función no es nutrirte especialmente: es llegar a la cena sin hambre acumulada, que marca la diferencia entre cenar tranquilo y seguir picando después.',
  ingredientes:[
    {q:'1', item:'yogur natural'},
    {q:'1', item:'pieza de fruta', nota:'La que tengas: manzana, pera, plátano, naranja o dos mandarinas. Si son fresas o uvas, un puñado grande.'}
  ],
  compra:'Yogur natural. El griego tiene más proteína si quieres que llene más.',
  pasos:['Servir.'],
  trucos:['Si a media tarde tienes mucha hambre, cambia el yogur normal por griego: llena bastante más.'],
  diaMalo:'Una fruta. Lo que sea, pero algo.',
  conservar:'—',
  ojo:'La merienda es la comida que más te protege del picoteo nocturno. Es la que menos deberías saltarte.',
  kcal:160, p:8, c:24, f:3
},

'yogur-chocolate': {
  nombre:'Yogur con fruta y una onza de chocolate',
  icono:'media', tiempo:2, donde:'Sin cocinar', tupper:'—',
  porQue:'La onza de chocolate está en el plan a propósito, igual que la bollería. Un poco de dulce previsto y contado quita mucha más ansiedad que prohibirlo entero.',
  ingredientes:[
    {q:'1', item:'yogur natural'},
    {q:'1', item:'pieza de fruta', nota:'La que tengas: manzana, pera, plátano, naranja o dos mandarinas. Si son fresas o uvas, un puñado grande.'},
    {q:'1 onza', item:'chocolate negro', nota:'70% o más'}
  ],
  compra:'Chocolate negro del 70% o más. Cuanto más porcentaje, menos azúcar y más fácil parar en una onza.',
  pasos:['Servir.'],
  trucos:['Una onza es una onza. Saca una, guarda la tableta, y luego siéntate a comértela.'],
  diaMalo:'—',
  conservar:'—',
  ojo:'Con la tableta delante es muy difícil parar. Sepárala antes de empezar, no después.',
  kcal:220, p:9, c:26, f:9
},

/* ============================ ESPECIALES ============================ */

'comida-equipo': {
  nombre:'Comida de equipo en la oficina',
  icono:'equipo', tiempo:0, donde:'Fuera', tupper:'—',
  porQue:'Está en el plan, no es una excepción. Es el último viernes laboral de cada mes y ya está contada dentro de la semana: no rompes nada y no hay que compensar nada al día siguiente.',
  ingredientes:[
    {q:'—', item:'Pizza, hamburguesa o milanesas, según toque ese mes'}
  ],
  compra:'—',
  pasos:[
    'Ve y disfruta la comida con tu equipo.',
    'Si te apetece, bebe agua en vez de refresco. Es lo único que de verdad cambia algo aquí.',
    'Al día siguiente sigues con el plan normal. No hay nada que recuperar.'
  ],
  trucos:['Si puedes elegir, una porción menos y una ensalada de acompañamiento. Pero si no, tampoco pasa nada: es una comida al mes.'],
  diaMalo:'—',
  conservar:'—',
  ojo:'Lo único que puede hacerte daño de esta comida es lo que hagas después con la cabeza. Es una comida al mes dentro de un plan de treinta días.',
  kcal:900, p:35, c:95, f:42
},

'cena-libre': {
  nombre:'Cena libre',
  icono:'libre', tiempo:0, donde:'Donde quieras', tupper:'—',
  porQue:'Los viernes y sábados noche son libres todas las semanas, por diseño. No es un premio que te tengas que ganar ni algo que se pueda perder por haber tenido un mal día: está en el plan desde el principio y es parte de por qué el plan funciona.',
  ingredientes:[
    {q:'—', item:'Lo que te apetezca'}
  ],
  compra:'—',
  pasos:[
    'Cena lo que quieras.',
    'No lo cuentes, no lo apuntes y no lo compenses.',
    'El domingo se sigue como siempre.'
  ],
  trucos:['Si cenas fuera y quieres una regla sencilla que no te amargue: pide agua para beber. Con eso solo ya has hecho la mitad del trabajo, y puedes comer lo que te dé la gana.'],
  diaMalo:'—',
  conservar:'—',
  ojo:'Que sea libre significa libre. Si acabas midiendo también estas cenas, el plan deja de ser sostenible y vuelves al punto de partida.',
  kcal:0, p:0, c:0, f:0
},

/* Un día a la semana (jueves por defecto) se lleva esto a la oficina en vez
   del tupper del menú. Es lo que ya hacía él por su cuenta; aquí va con las
   cantidades y lo que le falta para cumplir el método del plato. */
'bowl-quinoa-oficina': {
  nombre:'Bowl de quinoa con salmón ahumado, espinacas y tomate',
  icono:'ensalada', tiempo:5, donde:'En frío', tupper:'Hecho para llevar — el aliño, aparte',
  porQue:'Quinoa integral, pescado azul y verdura: cumple el método del plato sin encender el fuego y aguanta bien hasta la hora de comer. El salmón ahumado aporta omega-3, que es justo lo que te interesa para el colesterol. Su única pega es la sal: una vez por semana está perfecto. Si algún jueves te apetece cambiar, atún al natural o dos huevos duros hacen el mismo papel.',
  ingredientes:[
    {q:'1 ración', item:'quinoa integral Brillante', nota:'Si es de vasito ya viene cocida. Si es de paquete, cuece 70 g la noche antes (lávala antes para que no amargue)'},
    {q:'60-80 g', item:'salmón ahumado', nota:'Medio sobre de los de 120-150 g'},
    {q:'2 puñados', item:'espinacas baby'},
    {q:'6-8', item:'tomates cherry'},
    {q:'1/4', item:'aguacate', nota:'Opcional. O un puñado de nueces'},
    {q:'Al gusto', item:'aceite de oliva virgen extra y limón'}
  ],
  compra:'La quinoa integral Brillante está en Bonpreu, en la zona de arroces. El salmón ahumado, en la nevera de los ahumados; en Lidl el de Ocean Sea sale más barato. Las espinacas baby lavadas te ahorran el único paso pesado.',
  pasos:[
    'La noche antes (o por la mañana): la quinoa al tupper. Si es de vasito, no hace falta calentarla.',
    'Encima, las espinacas y los tomates cherry partidos por la mitad.',
    'El salmón ahumado en tiras por encima. El aguacate, córtalo en el momento de comer para que no se ponga negro.',
    'El aceite y el limón, en un botecito aparte: se aliña justo antes de comer, o las espinacas se quedan mustias.',
    'A la nevera de la oficina nada más llegar.'
  ],
  trucos:[
    'Alterna la proteína para no aburrirte: salmón ahumado un jueves, atún al natural otro, dos huevos duros otro. El resto del bowl no cambia.',
    'Un puñado de garbanzos de bote enjuagados encima suma fibra, que es lo que mejor le va al colesterol.'
  ],
  diaMalo:'Quinoa + una lata de atún al natural + un puñado de espinacas, todo al tupper. Dos minutos.',
  conservar:'Móntalo como mucho la noche antes. El salmón ahumado tiene que estar en nevera: fuera de ella, no más de 2 horas.',
  ojo:'No le eches sal: el salmón ahumado ya lleva mucha. Con el limón basta.',
  kcal:520, p:30, c:46, f:24
}

});

/* ============================ OTROS DESAYUNOS ============================
   No entran en el menú ni rotan solos: están para las mañanas en que apetece
   otra cosa. Salen en «Otro desayuno» de Hoy (a la hora del desayuno) y en
   Recetas. Hay salados y dulces. */
Object.assign(PLATOS, {

'tostada-tomate-queso-fresco': {
  nombre:'Tostada con tomate, aceite y queso fresco',
  icono:'desayuno', tiempo:4, donde:'Tostadora', tupper:'—', momentos:['desayuno'],
  porQue:'El pan con tomate de toda la vida, con queso fresco encima para que lleve proteína y aguantes hasta media mañana. Salado, rápido y sin pensar.',
  ingredientes:[
    {q:'1-2 rebanadas', item:'pan integral'},
    {q:'1', item:'tomate maduro', nota:'O una cucharada de tomate triturado'},
    {q:'60 g', item:'queso fresco', nota:'Tipo Burgos, en lonchas'},
    {q:'1 hilo', item:'aceite de oliva virgen extra y sal'},
    {q:'Opcional', item:'pieza de fruta'}
  ],
  compra:'El queso fresco tipo Burgos está en la nevera de los quesos. El 0% vale igual, y abierto dura 5-7 días.',
  pasos:[
    'Tuesta el pan.',
    'Parte el tomate por la mitad y restriégalo sobre el pan caliente.',
    'Un hilo de aceite y una pizca de sal.',
    'Las lonchas de queso fresco encima.'
  ],
  trucos:['Un poco de orégano o pimienta negra sobre el queso cambia bastante y no suma nada.'],
  diaMalo:'Pan sin tostar, el queso fresco y un tomate cortado al lado. Cuenta igual.',
  conservar:'—',
  ojo:'El tomate se pone justo antes de comer: si lo dejas preparado, el pan se reblandece.',
  kcal:370, p:15, c:45, f:14
},

'tostada-aguacate-huevo': {
  nombre:'Tostada con aguacate y huevo',
  icono:'desayuno', tiempo:8, donde:'Sartén', tupper:'—', momentos:['desayuno'],
  porQue:'De los salados, el que más sacia: el huevo pone la proteína y el aguacate las grasas buenas, que además le vienen bien al colesterol. Para una mañana sin prisa.',
  ingredientes:[
    {q:'1-2 rebanadas', item:'pan integral'},
    {q:'1/3', item:'aguacate'},
    {q:'1', item:'huevo'},
    {q:'Al gusto', item:'sal, pimienta y unas gotas de limón'}
  ],
  compra:'Un aguacate que cede un poco al apretarlo está para hoy; si está duro, en 2-3 días. Lo que sobre, guárdalo con el hueso y tapado.',
  pasos:[
    'Pon el pan a tostar.',
    'Sartén a fuego medio con unas gotas de aceite. Casca el huevo y déjalo 3-4 minutos, hasta que la clara esté blanca del todo.',
    'Mientras, chafa el aguacate con un tenedor, con sal y unas gotas de limón.',
    'Unta el aguacate en la tostada y pon el huevo encima.'
  ],
  trucos:['Sin sartén: huevo duro en rodajas encima. Hervir seis el domingo te deja media semana de desayunos resuelta.'],
  diaMalo:'Tostada con el aguacate chafado y sal. Sin huevo también vale.',
  conservar:'—',
  ojo:'El aguacate abierto se pone negro en horas: el limón y guardarlo con el hueso lo retrasan.',
  kcal:330, p:13, c:30, f:17
},

'tostada-atun-tomate': {
  nombre:'Tostada con atún y tomate',
  icono:'desayuno', tiempo:4, donde:'Tostadora', tupper:'—', momentos:['desayuno'],
  porQue:'Salado y con mucha proteína sin encender nada. Parece más de merienda, pero por la mañana te deja lleno hasta la comida.',
  ingredientes:[
    {q:'1-2 rebanadas', item:'pan integral'},
    {q:'1 lata', item:'atún al natural'},
    {q:'1/2', item:'tomate'},
    {q:'1 hilo', item:'aceite de oliva virgen extra'},
    {q:'Opcional', item:'pieza de fruta'}
  ],
  compra:'Latas de atún al natural en pack: una por desayuno, y duran años en la despensa.',
  pasos:[
    'Tuesta el pan.',
    'Restriega el tomate encima o ponlo en rodajas.',
    'Escurre el atún y ponlo encima, con un hilo de aceite.'
  ],
  trucos:['Con unas aceitunas picadas o pimiento asado de bote es otro desayuno distinto sin comprar casi nada.'],
  diaMalo:'Atún con pan, sin tostar. Dos minutos.',
  conservar:'—',
  ojo:'Nada especial.',
  kcal:330, p:21, c:44, f:8
},

'bocadillo-tortilla-francesa': {
  nombre:'Bocadillo pequeño de tortilla francesa',
  icono:'desayuno', tiempo:6, donde:'Sartén', tupper:'—', momentos:['desayuno'], bocata:true,
  porQue:'El de los días que desayunas de camino: se envuelve y te lo comes andando o al llegar. Huevo y pan, y aguantas hasta media mañana.',
  ingredientes:[
    {q:'1 panecillo', item:'pan integral', nota:'O dos rebanadas de molde'},
    {q:'2', item:'huevos'},
    {q:'Opcional', item:'medio tomate'},
    {q:'1 chorro', item:'aceite de oliva y sal'}
  ],
  compra:'Nada especial.',
  pasos:[
    'Bate los huevos con una pizca de sal.',
    'Sartén a fuego medio con unas gotas de aceite. Echa el huevo y deja que cuaje 1-2 minutos.',
    'Dobla la tortilla en dos o en tres, al tamaño del pan.',
    'Si quieres, restriega tomate en el pan. Mete la tortilla y envuélvelo en papel de aluminio si te lo llevas.'
  ],
  trucos:['Envuelto en aluminio aguanta templado el trayecto de casa al trabajo.'],
  diaMalo:'Pan con un huevo duro chafado dentro. Igual de rápido y sin sartén.',
  conservar:'Hecho por la mañana, se come en unas horas.',
  ojo:'A fuego fuerte la tortilla queda seca: fuego medio, y en cuanto cuaje, fuera.',
  kcal:400, p:19, c:40, f:18
},

/* ---------- Bocatas (dic. 2026) ----------
   Salen en Recetas → Bocatas, al cambiar un desayuno y desde el antojo
   «Un bocata». No rotan solos en el menú. */

'bocata-lomo-tomate': {
  nombre:'Bocata de lomo embuchado con tomate',
  icono:'desayuno', tiempo:4, donde:'Tostadora', tupper:'Bueno — aguanta la mañana envuelto', momentos:['desayuno'], bocata:true,
  porQue:'Sabor a embutido curado del bueno, con bastante menos grasa que un fuet o un salchichón y mucha proteína. Con pan con tomate, no echas nada en falta.',
  ingredientes:[
    {q:'1 panecillo', item:'pan integral', nota:'O el que tengas'},
    {q:'6-8 lonchas finas', item:'lomo embuchado', nota:'Unos 40 g, medio sobre'},
    {q:'1/2', item:'tomate maduro'},
    {q:'1 hilo', item:'aceite de oliva virgen extra'}
  ],
  compra:'El lomo embuchado está con los embutidos curados, en sobre y ya loncheado. No es la cinta de lomo fresca ni el lomo adobado: esos hay que cocinarlos.',
  pasos:[
    'Abre el pan y tuéstalo un poco.',
    'Restriega el tomate por las dos caras y echa un hilo de aceite.',
    'Reparte las lonchas sin apretarlas: cuanto más aire, más sabor.'
  ],
  trucos:['Saca el lomo de la nevera cinco minutos antes: frío casi no sabe.'],
  diaMalo:'Pan y lomo, sin tostar ni tomate. Un minuto.',
  conservar:'El mismo día. Si te lo llevas, pon el tomate en el centro y no en los bordes para que el pan no se moje.',
  ojo:'No le pongas sal: el lomo ya trae la suya.',
  kcal:415, p:28, c:40, f:16
},

'bocata-atun-tomate': {
  nombre:'Bocata de atún con tomate y aceitunas',
  icono:'desayuno', tiempo:4, donde:'Sin cocinar', tupper:'Bueno — aguanta la mañana en frío', momentos:['desayuno'], bocata:true,
  porQue:'El de abrir una lata y listo. Mucha proteína, casi nada de grasa saturada, y la aceituna le da la gracia sin tener que poner mayonesa.',
  ingredientes:[
    {q:'1 panecillo', item:'pan integral'},
    {q:'1 lata', item:'atún al natural'},
    {q:'1/2', item:'tomate'},
    {q:'5-6', item:'aceitunas sin hueso'},
    {q:'1 hilo', item:'aceite de oliva virgen extra'}
  ],
  compra:'Todo aguanta en la despensa menos el tomate. Con un pack de latas y un bote de aceitunas tienes para muchos.',
  pasos:[
    'Escurre bien el atún.',
    'Pica las aceitunas y mézclalas con el atún y el hilo de aceite.',
    'Corta el tomate en rodajas finas y ponlo en el pan.',
    'Encima, el atún.'
  ],
  trucos:['Si te gusta cremoso, una cucharada de yogur natural o de queso fresco batido en la mezcla hace de mayonesa.'],
  diaMalo:'Atún escurrido y pan. Dos minutos.',
  conservar:'El mismo día, en la nevera si no te lo comes por la mañana.',
  ojo:'Escurre la lata de verdad: es lo que moja el pan.',
  kcal:345, p:22, c:40, f:11
},

'bikini-ligero': {
  nombre:'Bikini ligero de jamón cocido y queso',
  icono:'desayuno', tiempo:6, donde:'Sartén', tupper:'—', momentos:['desayuno'], bocata:true,
  porQue:'Un bikini de verdad, crujiente y con el queso fundido. Solo cambian dos cosas: se tuesta sin mantequilla y lleva una loncha de queso en vez de dos.',
  ingredientes:[
    {q:'2 rebanadas', item:'pan de molde integral'},
    {q:'2 lonchas', item:'jamón cocido extra', nota:'O pavo. Unos 50 g'},
    {q:'1 loncha', item:'queso havarti light', nota:'O el queso que tengas'},
    {q:'2-3 rodajas', item:'tomate', nota:'Opcional, finas'},
    {q:'Unas gotas', item:'aceite de oliva'}
  ],
  compra:'El jamón cocido, mejor si pone «extra» y el primer ingrediente es jamón, con un 85 % o más. El havarti light funde bien.',
  pasos:[
    'Monta el bikini: pan, jamón, queso, jamón y pan. Con el queso en medio no se escapa.',
    'Unas gotas de aceite en la sartén, repartidas con papel de cocina. Fuego medio.',
    '2 minutos por cada lado, apretando un poco con la espátula, hasta que esté dorado.',
    'Si quieres tomate, ábrelo y mételo ahora: dentro de la sartén moja el pan.'
  ],
  trucos:['Tapa la sartén el último minuto: el queso se funde antes de que se queme el pan.'],
  diaMalo:'Jamón y queso entre dos panes, a la tostadora de sándwiches o tal cual en frío.',
  conservar:'Recién hecho. Frío pierde la gracia.',
  ojo:'A fuego fuerte se quema el pan y el queso sigue entero. Fuego medio.',
  kcal:295, p:22, c:27, f:10
},

'bocata-caballa-pimiento': {
  nombre:'Bocata de caballa con pimiento asado',
  icono:'desayuno', tiempo:4, donde:'Sin cocinar', tupper:'Bueno — aguanta la mañana en frío', momentos:['desayuno'], bocata:true,
  porQue:'El más jugoso de todos y el que más omega-3 lleva: la caballa es pescado azul aunque venga en lata. Sabor potente, sin encender nada.',
  ingredientes:[
    {q:'1 panecillo', item:'pan integral'},
    {q:'1 lata', item:'filetes de caballa en lata', nota:'En aceite de oliva'},
    {q:'3-4 tiras', item:'pimiento asado de bote'},
    {q:'Opcional', item:'unas gotas de limón o vinagre'}
  ],
  compra:'La caballa está junto al atún, en conservas. El pimiento asado en tiras, en bote de cristal; una vez abierto, a la nevera.',
  pasos:[
    'Escurre la caballa y las tiras de pimiento.',
    'Pon el pimiento en el pan y la caballa encima, chafándola un poco con el tenedor.',
    'Unas gotas de limón si te apetece. Aceite no hace falta: ya lo trae la lata.'
  ],
  trucos:['Con sardinas en lata sale igual de bueno.'],
  diaMalo:'Caballa y pan. Un minuto.',
  conservar:'El mismo día, en la nevera si no te lo comes por la mañana.',
  ojo:'Si te lo llevas al trabajo, envuélvelo bien: la caballa huele.',
  kcal:415, p:19, c:41, f:19
},

'yogur-avena-fruta': {
  nombre:'Yogur griego con avena, fruta y canela',
  icono:'desayuno', tiempo:3, donde:'Sin cocinar', tupper:'—', momentos:['desayuno'],
  porQue:'Dulce, pero con proteína y fibra: la avena hace que aguante bastante más que un yogur solo. Se hace en el mismo bol en tres minutos.',
  ingredientes:[
    {q:'1', item:'yogur griego natural', nota:'O skyr, que lleva más proteína'},
    {q:'3 cucharadas', item:'copos de avena'},
    {q:'1', item:'pieza de fruta', nota:'Plátano, manzana o frutos rojos'},
    {q:'Al gusto', item:'canela'}
  ],
  compra:'Los copos de avena están con los cereales. Un paquete dura semanas.',
  pasos:[
    'El yogur en un bol.',
    'La avena por encima y remueve.',
    'La fruta troceada y un poco de canela.'
  ],
  trucos:['Déjalo hecho la noche antes en un tarro: la avena se ablanda y por la mañana solo hay que abrirlo.'],
  diaMalo:'Yogur con fruta, sin avena. Vale igual.',
  conservar:'Hecho en tarro, hasta la mañana siguiente en la nevera.',
  ojo:'Yogur natural, no de sabores: esos llevan tanto azúcar como un postre.',
  kcal:320, p:14, c:40, f:11
},

'gachas-avena-platano': {
  nombre:'Gachas de avena con plátano',
  icono:'desayuno', tiempo:4, donde:'Microondas', tupper:'—', momentos:['desayuno'],
  porQue:'Un desayuno caliente para los días de frío o de estómago revuelto. La avena es de lo que mejor le sienta al colesterol, y con leche te llena toda la mañana.',
  ingredientes:[
    {q:'40 g', item:'copos de avena', nota:'Unas 4 cucharadas'},
    {q:'1 vaso', item:'leche semidesnatada', nota:'O bebida de avena'},
    {q:'1', item:'plátano'},
    {q:'Al gusto', item:'canela'}
  ],
  compra:'Nada especial.',
  pasos:[
    'La avena y la leche en un bol grande, porque sube al hervir.',
    'Al microondas 2 minutos, remueve y 30 segundos más.',
    'El plátano en rodajas y canela por encima.'
  ],
  trucos:['Chafa medio plátano dentro antes del microondas: endulza sin nada de azúcar.'],
  diaMalo:'Ya lo es: cuatro minutos y un bol.',
  conservar:'—',
  ojo:'Usa un bol grande: la leche con avena sube y se sale en el microondas.',
  kcal:350, p:13, c:56, f:7
},

'tostada-cacahuete-platano': {
  nombre:'Tostada con crema de cacahuete y plátano',
  icono:'desayuno', tiempo:3, donde:'Tostadora', tupper:'—', momentos:['desayuno'],
  porQue:'Dulce, rápido y llena de verdad: la crema de cacahuete pone grasa buena y algo de proteína. Con un vaso de leche o un yogur al lado queda completo.',
  ingredientes:[
    {q:'1-2 rebanadas', item:'pan integral'},
    {q:'1 cucharada', item:'crema de cacahuete', nota:'100% cacahuete, sin azúcar'},
    {q:'1/2', item:'plátano'},
    {q:'1', item:'vaso de leche o yogur natural'}
  ],
  compra:'Crema de cacahuete que ponga «100% cacahuete» en los ingredientes, sin azúcar ni aceite de palma. Dura meses.',
  pasos:[
    'Tuesta el pan.',
    'Unta la crema de cacahuete.',
    'El plátano en rodajas encima, y la leche o el yogur al lado.'
  ],
  trucos:['Una pizca de canela sobre el plátano y parece otra cosa.'],
  diaMalo:'Medio plátano con una cucharada de crema de cacahuete, sin pan.',
  conservar:'—',
  ojo:'Mejor untada en la tostada que a cucharadas del bote: está tan buena que se va sola.',
  kcal:390, p:15, c:50, f:14
}

});

/* ============================ DEL LIBRO DE AIRFRYER ============================
   Recetas sacadas de su libro («Recetas vegetarianas para la freidora de aire»),
   reescritas para una persona, para alguien que no ha cocinado nunca y
   adaptadas a lo que le gusta: sin calabaza y con la berenjena fuera de
   protagonista. Las dos primeras son fichas normales. Las marcadas con
   extra:true son de «por si un día me apetece»: no entran en el menú, ni en
   Sorpréndeme, ni en «Qué hago con lo que tengo». Salen aparte, en Recetas.
   ============================================================================ */
Object.assign(PLATOS, {

'ratatouille-garbanzos': {
  nombre:'Ratatouille con garbanzos',
  icono:'legumbre', tiempo:35, donde:'Airfryer', tupper:'Perfecto — y frío también está bueno', libro:true,
  porQue:'Verdura y legumbre en el mismo plato, sin estar de pie delante del fuego: lo metes todo en el airfryer y te olvidas. El garbanzo hace de proteína y de hidrato a la vez, así que no le falta nada. Está adaptada a lo que te gusta: pimiento, cebolla, tomate y zanahoria.',
  ingredientes:[
    {q:'1/2 bote', item:'garbanzos cocidos', nota:'Unos 120 g escurridos. El otro medio bote, al tupper para mañana o para una ensalada.'},
    {q:'1', item:'pimiento rojo', nota:'En dados de un dedo'},
    {q:'1/2', item:'pimiento verde o amarillo', nota:'En dados de un dedo'},
    {q:'1', item:'zanahoria', nota:'En rodajas finas, que tarda más que lo demás'},
    {q:'1/2', item:'cebolla roja', nota:'O blanca, la que haya'},
    {q:'8', item:'tomates cherry', nota:'Partidos por la mitad'},
    {q:'1 cucharadita', item:'aceite de oliva'},
    {q:'1/2 cucharadita', item:'ajo picado', nota:'O ajo en polvo'},
    {q:'1 pizca', item:'guindilla en copos', nota:'Opcional, si te gusta que pique un poco'},
    {q:'Al gusto', item:'sal, pimienta, perejil y albahaca', nota:'Frescos o secos, lo que tengas'}
  ],
  compra:'Todo de cualquier súper. Lo único especial es el recipiente: necesitas un molde que quepa dentro de la cesta del airfryer (de silicona o de aluminio, de unos 18 cm). Cuesta 5-10 € en Lidl, Action, Ikea o Amazon, y te sirve para el arroz frito y más cosas.',
  pasos:[
    'Escurre los garbanzos y pásalos por agua del grifo.',
    'Corta los pimientos y la cebolla en dados de un dedo, más o menos iguales, y la zanahoria en rodajas finas. Los tomates cherry, por la mitad.',
    'En un bol, mézclalo todo con el aceite, el ajo, la guindilla si la usas y un poco de sal, hasta que brille.',
    'Pásalo al molde y el molde a la cesta.',
    'Airfryer a 190°C, 30 minutos. Cada 10 minutos, abre y remueve con una cuchara.',
    'Está cuando la zanahoria se deja partir con la cuchara y los tomates se han deshecho un poco.',
    'Perejil y albahaca por encima, pimienta, prueba de sal y listo.'
  ],
  trucos:[
    'Si haces el doble (botón ×2), la mitad es el tupper de mañana. Está incluso mejor al día siguiente.',
    'Sin molde también se puede: todo directo en la cesta, pero pon los tomates cherry solo los últimos 10 minutos, que si no gotean.',
    'Con un huevo a la plancha encima, o un poco de queso fresco, queda más completa.'
  ],
  diaMalo:'Garbanzos de bote salteados 5 minutos en la sartén con una bolsa de verdura congelada para saltear y una pizca de pimentón.',
  conservar:'3 días en la nevera. Se come caliente o fría.',
  ojo:'Si amontonas mucho el molde, la verdura se cuece en vez de asarse. Mejor un poco de espacio que llenarlo hasta arriba.',
  kcal:300, p:12, c:40, f:9
},

'arroz-frito-sesamo': {
  nombre:'Arroz frito con sésamo y huevo',
  icono:'huevo', tiempo:22, donde:'Airfryer', tupper:'Bueno', libro:true,
  porQue:'El arroz tres delicias del chino, hecho en casa con el arroz que te sobra. Lleva su verdura y su huevo, y si le añades pollo o pavo en tacos, es la forma perfecta de gastar lo que te haya quedado de otro día.',
  ingredientes:[
    {q:'1 vasito', item:'arroz cocido', nota:'Unos 150 g. Mejor del día anterior y frío de la nevera: es lo que hace que quede suelto. Vale el vasito de arroz de microondas.'},
    {q:'100 g', item:'verduras congeladas para saltear', nota:'La bolsa de verdura oriental o de salteado. Sin descongelar mucho: 1 minuto de microondas basta.'},
    {q:'1', item:'huevo', nota:'Batido'},
    {q:'1 cucharadita', item:'aceite de sésamo', nota:'Es el que le da el sabor a restaurante chino. Si no tienes, aceite de oliva'},
    {q:'1 cucharadita', item:'salsa de soja', nota:'Mejor la baja en sal'},
    {q:'1/2 cucharadita', item:'aceite de oliva'},
    {q:'1 pizca', item:'ajo en polvo y jengibre', nota:'Jengibre fresco rallado o en polvo'},
    {q:'1', item:'cebolleta', nota:'Solo la parte verde, picada'},
    {q:'1 cucharadita', item:'semillas de sésamo'},
    {q:'Opcional', item:'100 g de pollo o pavo cocinado en tacos', nota:'Lo que te haya sobrado de otro día'}
  ],
  compra:'El aceite de sésamo y las semillas, en la sección de productos asiáticos o internacionales de cualquier súper; los dos duran meses. Necesitas el mismo molde que para la ratatouille, uno que quepa en la cesta.',
  pasos:[
    'Airfryer a 180°C, 3 minutos para que se caliente.',
    'En un bol, mezcla el arroz con el aceite de sésamo, la soja, el aceite de oliva, el ajo y el jengibre, deshaciendo los grumos con la cuchara.',
    'Al molde, y el molde a la cesta. 10 minutos, removiendo a mitad, hasta que el arroz esté un poco tostado.',
    'Echa el huevo batido por encima del arroz y deja 3 minutos sin tocarlo, hasta que cuaje.',
    'Añade las verduras (y el pollo o el pavo si tienes), rompe el huevo con la cuchara mezclándolo todo, y 4-5 minutos más.',
    'Cebolleta y sésamo por encima.'
  ],
  trucos:[
    'Arroz recién hecho y caliente queda pastoso. Frío de la nevera, suelto. Cuando cuezas arroz, haz de más y guárdalo para esto.',
    'Un chorrito más de soja al final si lo quieres con más sabor, pero pruébalo antes: sala mucho.'
  ],
  diaMalo:'Vasito de arroz de microondas + huevo revuelto + verdura congelada, todo a la sartén 5 minutos con un chorro de soja.',
  conservar:'2 días en la nevera. El arroz cocinado no se deja fuera de la nevera: en cuanto se enfríe, a la nevera.',
  ojo:'Si el arroz va en bloque, no se tuesta. Deshaz bien los grumos en el bol antes de meterlo.',
  kcal:430, p:13, c:55, f:17
},

'tortilla-patata': {
  raciones:6,
  nombre:'Tortilla de patata con cebolla',
  icono:'huevo', tiempo:60, donde:'Sartén', tupper:'Muy bueno — fría está igual de rica', verduraAparte:true,
  porQue:'La de toda la vida, hecha para que guste a casi todo el mundo: con cebolla pochada despacio, que la hace más dulce, y jugosa por dentro pero cuajada, que es el punto que menos gente rechaza. Un plato de huevo, patata y aceite de oliva: la verdura, al lado.',
  ingredientes:[
    {q:'1 kg', item:'patatas', nota:'Las que pongan «para freír» (tipo agria o monalisa). Salen unas 6 raciones.'},
    {q:'1', item:'cebolla grande', nota:'Unos 250 g'},
    {q:'7', item:'huevos grandes (L)', nota:'8 si son medianos'},
    {q:'500 ml', item:'aceite de oliva suave', nota:'Para confitar las patatas. No se gasta: lo escurres y lo guardas para otras veces.'},
    {q:'1 cucharadita', item:'sal', nota:'Más una pizca para el huevo'}
  ],
  compra:'Todo de cualquier súper. Hace falta una sartén antiadherente de 24-26 cm que no se pegue nada (es lo más importante de todo) y un plato llano más grande que la sartén para darle la vuelta.',
  pasos:[
    'Pela las patatas, lávalas y sécalas con un trapo.',
    'Córtalas en láminas finas, de 2-3 mm: parte cada patata por la mitad a lo largo y luego en medias lunas. Que no sean perfectas no importa.',
    'La cebolla, en tiras finas (juliana).',
    'Sartén grande con el aceite a fuego medio-bajo. Echa la cebolla y déjala 10 minutos, removiendo de vez en cuando, hasta que esté blanda y empiece a dorarse. Este paso es lo que la hace dulce: sin prisa.',
    'Añade las patatas y la sal. El aceite tiene que casi cubrirlas y burbujear suave, no freír fuerte: se trata de que se hagan tiernas, no de que queden crujientes.',
    '20-25 minutos a fuego medio, dándoles la vuelta con cuidado cada 5 minutos. Están cuando se parten al apretar con la espátula.',
    'Escúrrelo todo en un colador puesto sobre un bol: ese aceite se guarda. Prueba una patata: tiene que estar un poco salada, porque luego el huevo le quita sal.',
    'En un bol grande, bate los huevos con una pizca de sal. Echa las patatas y la cebolla calientes, mezcla y chafa unas pocas con el tenedor.',
    'Deja reposar la mezcla 10 minutos. Es el truco que más se nota: la patata chupa el huevo y la tortilla queda jugosa y compacta.',
    'Sartén antiadherente de 24-26 cm con 1 cucharada del aceite, a fuego medio-alto hasta que esté bien caliente. Echa la mezcla, remueve el centro 10 segundos como si fuera un revuelto y baja a fuego medio.',
    'Con la espátula, mete los bordes hacia dentro para que quede redonda. 3 minutos.',
    'La vuelta: plato llano encima de la sartén, una mano plana sobre el plato, y gira todo de golpe y sin dudar, encima del fregadero. Una gota de aceite en la sartén y desliza la tortilla de vuelta.',
    'Vuelve a meter los bordes y 2 minutos más. Al plato, y deja que repose 5 minutos antes de cortarla.'
  ],
  trucos:[
    'La vuelta sale bien si se hace con decisión. Dudar a medias es cuando se rompe. Si se rompe, se recoloca con la espátula y no se nota.',
    'Si la tortilla se pega al moverla, es que la sartén no estaba bastante caliente o no es antiadherente de verdad.',
    'Para que salga más jugosa, 2 minutos por el primer lado en vez de 3. Para más cuajada, 1 minuto más por cada lado.',
    'Versión con menos aceite: la patata y la cebolla en el airfryer, 25 minutos a 180°C con 1 cucharada de aceite, removiendo cada 5 minutos, y a partir de ahí igual. Queda un poco menos melosa, pero muy buena.'
  ],
  diaMalo:'Tortilla de patata de la nevera del súper (la de cebolla), 1 minuto de microondas, con hojas y un tomate al lado.',
  conservar:'2-3 días en la nevera, tapada con film. Sácala media hora antes: fría de la nevera pierde mucho.',
  ojo:'El error típico es freír la patata a fuego fuerte: se dora por fuera y queda dura por dentro. Fuego medio y paciencia.',
  kcal:300, p:10, c:22, f:19
},

'pizza-pan-pita': {
  nombre:'Pizza de pan de pita',
  icono:'capricho', tiempo:12, donde:'Airfryer', tupper:'—', extra:true,
  porQue:'Pizza de viernes en diez minutos, con el pan de pita haciendo de base. Crujiente por abajo y con el queso fundido: sabe a pizza de verdad sin esperar a nadie.',
  ingredientes:[
    {q:'1', item:'pan de pita grande', nota:'Unos 20 cm. Si los tuyos son pequeños, dos.'},
    {q:'2 cucharadas', item:'pesto de albahaca', nota:'De bote. O tomate triturado con orégano si prefieres la clásica.'},
    {q:'1', item:'tomate', nota:'En rodajas finas'},
    {q:'4-5', item:'corazones de alcachofa de bote', nota:'En cuartos. Si no te gustan: pimiento en tiras o jamón york'},
    {q:'Unas', item:'aceitunas negras', nota:'En rodajitas'},
    {q:'50 g', item:'queso parmesano', nota:'En virutas. O mozzarella rallada'},
    {q:'1 puñado', item:'rúcula', nota:'Para el final'},
    {q:'1 pizca', item:'guindilla en copos', nota:'Opcional'}
  ],
  compra:'El pan de pita, en la zona del pan de molde o de productos internacionales. Las alcachofas y las aceitunas, de bote, en conservas. Si te apetece, unas lonchas de jamón serrano al sacarla quedan muy bien.',
  pasos:[
    'Airfryer a 190°C, 3 minutos para que se caliente.',
    'Unta el pesto por todo el pan de pita, hasta los bordes.',
    'Encima, las rodajas de tomate, la alcachofa y las aceitunas. La guindilla si quieres y el queso por encima de todo.',
    'A la cesta, 6-7 minutos, hasta que el borde esté crujiente y el queso fundido.',
    'La rúcula por encima al sacarla, y córtala en cuartos.'
  ],
  trucos:['Si tu airfryer es pequeño y no cabe entera, parte el pan de pita por la mitad antes y hazla en dos tandas de 5 minutos.'],
  diaMalo:'Pan de pita con tomate triturado y queso rallado, 6 minutos. Sin más.',
  conservar:'Recién hecha. Recalentada pierde lo crujiente.',
  ojo:'No la cargues demasiado: con mucho encima, el centro queda blando.',
  kcal:710, p:30, c:60, f:38
},

'patatas-rellenas-kumpir': {
  nombre:'Patata rellena a la turca (kumpir)',
  icono:'capricho', tiempo:45, donde:'Airfryer', tupper:'—', extra:true,
  porQue:'Una patata grande asada, abierta y cargada de cosas ricas. Es comida de sofá y peli, pero con lentejas, verdura y queso: más completa de lo que parece.',
  ingredientes:[
    {q:'1', item:'patata grande', nota:'Unos 300 g, de piel roja si hay'},
    {q:'1 chorro', item:'aceite de oliva'},
    {q:'1/2', item:'tomate', nota:'Picado'},
    {q:'50 g', item:'lentejas cocidas', nota:'De bote, escurridas. El resto, a un tupper'},
    {q:'Unas', item:'aceitunas negras sin hueso', nota:'En rodajas'},
    {q:'1 cucharada', item:'pepinillos o encurtidos', nota:'Picados'},
    {q:'15 g', item:'queso cheddar rallado', nota:'Un puñadito'},
    {q:'1', item:'cebolleta', nota:'Picada, la parte blanca y la verde'},
    {q:'1 cucharada', item:'nata agria', nota:'O yogur griego, que es casi igual'},
    {q:'Al gusto', item:'sal y pimienta'}
  ],
  compra:'Todo de cualquier súper. Los encurtidos (pepinillos, cebollitas) en conservas. La nata agria no siempre la hay: el yogur griego la sustituye perfecto.',
  pasos:[
    'Lava la patata, sécala, úntala con un poco de aceite y pínchala varias veces con un tenedor.',
    'A la cesta, 200°C, 40 minutos. A mitad, vuelve a pincharla. Está cuando el tenedor entra sin nada de resistencia.',
    'Córtala a lo largo por arriba, sin llegar al fondo, y ábrela apretando desde los extremos.',
    'Chafa la carne de dentro con un tenedor, sin romper la piel, y ponle sal.',
    'Rellena: el tomate, las lentejas, las aceitunas, los encurtidos, el queso, la cebolleta y la nata agria encima de todo. Pimienta y listo.'
  ],
  trucos:['Para ir más rápido: 7 minutos de microondas con la patata pinchada, y luego 15 minutos de airfryer a 200°C para que la piel quede crujiente.'],
  diaMalo:'Patata al microondas, abierta, con queso rallado y un poco de yogur.',
  conservar:'Recién hecha. La patata asada sola aguanta 2 días en la nevera.',
  ojo:'Si la sacas antes de tiempo, el centro queda duro. Mejor 5 minutos de más que de menos.',
  kcal:460, p:16, c:60, f:17
},

'torrijas-mascarpone': {
  nombre:'Tronquitos de torrija con crema de mascarpone',
  icono:'capricho', tiempo:20, donde:'Airfryer', tupper:'—', extra:true, etiqueta:'Desayuno de domingo',
  porQue:'Torrija doradita en trozos, para mojar en una crema de mascarpone con canela. Un desayuno de domingo o un postre de los que se recuerdan.',
  ingredientes:[
    {q:'2 rebanadas', item:'pan gordo', nota:'Brioche, pan de molde grueso o pan de barra del día anterior, cada rebanada en 3 trozos'},
    {q:'60 ml', item:'leche'},
    {q:'1', item:'huevo'},
    {q:'1 cucharadita', item:'azúcar moreno'},
    {q:'Unas gotas', item:'esencia de vainilla', nota:'Opcional'},
    {q:'1 pizca', item:'sal'},
    {q:'1 chorro', item:'aceite en spray o de oliva', nota:'Para el molde'},
    {q:'120 g', item:'mascarpone', nota:'Para la crema. Sale para 2-3 veces'},
    {q:'2 cucharadas', item:'sirope de arce o miel', nota:'Para la crema'},
    {q:'1/2 cucharadita', item:'canela molida', nota:'Para la crema. Y una pizca de clavo si tienes'}
  ],
  compra:'El mascarpone, en la nevera de los quesos o de los postres. El sirope de arce, junto a la miel (la miel vale igual). Necesitas el molde que cabe en la cesta.',
  pasos:[
    'Saca el mascarpone de la nevera un rato antes: frío no se mezcla bien.',
    'En un bol, bate la leche con el huevo, el azúcar, la vainilla y la sal.',
    'Airfryer a 190°C, 3 minutos. Unta el molde con un poco de aceite.',
    'Moja los trozos de pan en la mezcla, dándoles la vuelta, hasta que estén empapados.',
    'Sacúdelos para que escurran lo que sobra (es lo que hace que se doren parejos) y ponlos en el molde en una sola capa. Un poco de aceite por encima.',
    '4 minutos, dales la vuelta, otro poco de aceite y 2-3 minutos más, hasta que estén bien dorados.',
    'Mientras, mezcla el mascarpone con el sirope, la canela y el clavo. Sirve los tronquitos calientes con la crema para mojar.'
  ],
  trucos:['Sin crema también: recién salidos, rebózalos en azúcar con canela.'],
  diaMalo:'Una tostada de pan de molde con mantequilla, azúcar y canela.',
  conservar:'Los tronquitos, recién hechos. La crema, 5 días en la nevera tapada.',
  ojo:'Si el pan es muy tierno se deshace al mojarlo: mejor del día anterior.',
  kcal:640, p:16, c:60, f:36
},

'humus-hortalizas': {
  raciones:4,
  nombre:'Humus de pimiento asado',
  icono:'media', tiempo:30, donde:'Airfryer y batidora', tupper:'Perfecto', extra:true,
  porQue:'Humus con pimiento asado dentro, más suave y con más sabor que el de bote. Para picar con palitos de zanahoria o pepino, o como merienda con pan de pita. Sale para 4 días.',
  ingredientes:[
    {q:'1 bote', item:'garbanzos cocidos', nota:'400 g, escurridos y lavados'},
    {q:'2', item:'pimientos rojos', nota:'En dados de 1 cm'},
    {q:'1/2', item:'cebolla roja', nota:'En dados'},
    {q:'2 dientes', item:'ajo', nota:'Picados'},
    {q:'1 cucharada', item:'aceite de oliva'},
    {q:'1/2', item:'limón', nota:'El zumo'},
    {q:'Al gusto', item:'sal y pimienta'},
    {q:'Para mojar', item:'pan de pita, zanahoria o pepino en palitos'}
  ],
  compra:'Todo de cualquier súper. Necesitas una batidora de mano o un robot de cocina para triturarlo.',
  pasos:[
    'Airfryer a 190°C, 3 minutos.',
    'En un bol, mezcla el pimiento, la cebolla y el ajo con el aceite, y un poco de sal.',
    'A la cesta, 10-15 minutos, removiendo una o dos veces, hasta que el pimiento esté tierno y algo tostado por los bordes.',
    'Pásalo al vaso de la batidora con su jugo, los garbanzos y el zumo de limón.',
    'Tritura hasta que quede fino. Si queda muy espeso, un chorrito de agua.',
    'Prueba de sal y pimienta, y a un tupper.'
  ],
  trucos:['Un poco de comino o de pimentón por encima al servir le va muy bien.'],
  diaMalo:'Humus de bote con zanahoria en palitos.',
  conservar:'4 días en la nevera, en un tupper cerrado.',
  ojo:'Deja que la verdura se enfríe un poco antes de batir: muy caliente, la batidora salpica.',
  kcal:200, p:8, c:25, f:6
},

'apionabo-arce': {
  raciones:2,
  nombre:'Apionabo caramelizado con arce',
  icono:'ensalada', tiempo:25, donde:'Airfryer', tupper:'Bueno', extra:true,
  porQue:'Una guarnición dulce y tostada, distinta a todo lo demás. El apionabo es la raíz del apio: sabe suave, a medio camino entre patata y apio. Va muy bien al lado de pollo o de cerdo.',
  ingredientes:[
    {q:'1', item:'apionabo pequeño', nota:'Pelado y en dados de 2 cm. Salen 2 raciones.'},
    {q:'1 cucharadita', item:'aceite de oliva'},
    {q:'1 cucharada', item:'sirope de arce', nota:'O miel'},
    {q:'1 pizca', item:'canela y nuez moscada'},
    {q:'Al gusto', item:'sal y pimienta'}
  ],
  compra:'El apionabo no está en todos los súper: búscalo en Ametller Origen, en el mercado (el Ninot) o en fruterías grandes, sobre todo en otoño e invierno. Si no lo encuentras, con zanahoria o chirivía sale igual de bien.',
  pasos:[
    'Pela el apionabo con un cuchillo (la piel es gorda y rugosa) y córtalo en dados de 2 cm.',
    'En un bol, mézclalo con el aceite, el sirope, la canela y la nuez moscada.',
    'Airfryer a 190°C, 3 minutos para calentar.',
    'Al molde, 20 minutos, removiendo a mitad, hasta que esté tierno y caramelizado.',
    'Sal y pimienta al gusto.'
  ],
  trucos:['En versión salada: sin sirope ni canela, con ajo en polvo y pimentón. Sale como unas patatas asadas pero más ligeras.'],
  diaMalo:'Zanahoria en rodajas al airfryer con aceite y sal, 15 minutos.',
  conservar:'3 días en la nevera.',
  ojo:'Con el sirope se quema rápido en los bordes: si a los 15 minutos ya está muy oscuro, sácalo.',
  kcal:150, p:3, c:25, f:5
},

'rancheros-tofu': {
  nombre:'Tacos rancheros con tofu picante',
  icono:'huevo', tiempo:60, donde:'Airfryer', tupper:'—', extra:true,
  porQue:'Tortillas calientes con tofu especiado y crujiente, queso, salsa mexicana y aguacate. Es la versión del libro de los huevos rancheros: el tofu hace de revuelto. Si el tofu no te convence, con huevos revueltos sale el plato de verdad.',
  ingredientes:[
    {q:'200 g', item:'tofu firme', nota:'Medio bloque. El resto aguanta 3-4 días en la nevera cubierto de agua'},
    {q:'1 cucharadita', item:'aceite de oliva'},
    {q:'1/2 cucharadita', item:'comino molido, pimentón y ajo en polvo', nota:'Una pizca generosa de cada'},
    {q:'1 pizca', item:'cebolla en polvo y sal'},
    {q:'2', item:'tortillas de maíz o de trigo'},
    {q:'30 g', item:'queso cheddar rallado'},
    {q:'3 cucharadas', item:'salsa mexicana', nota:'De bote, tipo pico de gallo o salsa roja'},
    {q:'1/4', item:'aguacate', nota:'En dados'},
    {q:'Opcional', item:'cilantro, alubias negras, cebolla encurtida o lima'}
  ],
  compra:'El tofu firme, en la nevera de productos vegetales. Las tortillas y la salsa, en productos mexicanos o internacionales.',
  pasos:[
    'Envuelve el tofu en un trapo limpio, ponlo en un plato y algo que pese encima (una sartén, un bote grande). 30 minutos: así suelta el agua y luego queda crujiente.',
    'Córtalo en dados de 1 cm y mézclalo en un bol con el aceite, las especias y la sal. Déjalo 30 minutos (o hasta 3 horas en la nevera).',
    'Airfryer a 190°C, 3 minutos. Un poco de aceite en la cesta.',
    'El tofu en una sola capa, 14 minutos, removiendo cada 5, hasta que esté dorado.',
    'En los últimos minutos, calienta las tortillas envueltas en un trapo, 30 segundos de microondas.',
    'Monta: tofu, queso, salsa, aguacate y lo que quieras de lo opcional. Dobla y a comer.'
  ],
  trucos:['Con huevos revueltos en vez de tofu te ahorras la hora de espera: revuelto con comino y pimentón, y se monta igual.'],
  diaMalo:'Tortillas con huevo revuelto, queso y salsa de bote.',
  conservar:'Recién hechos. El tofu especiado sobrante, 2 días en la nevera.',
  ojo:'Si no escurres bien el tofu, en vez de crujiente queda blando.',
  kcal:690, p:38, c:45, f:38
}

});

/* ====================== DEL LIBRO DE AIRFRYER (2ª tanda) ======================
   Las que salen para varias raciones lo dicen en el primer ingrediente: el
   chili, la sopa o los garbanzos se hacen de una vez y duran días. */
Object.assign(PLATOS, {

'garbanzos-fritos-picantes': {
  raciones:4,
  nombre:'Garbanzos crujientes picantes',
  icono:'media', tiempo:15, donde:'Airfryer', tupper:'Bueno — en bote cerrado, fuera de la nevera', libro:true,
  porQue:'Para cuando te apetece picar algo salado y crujiente: hacen el mismo papel que una bolsa de patatas, pero son legumbre, con fibra y proteína. Un bote da para cuatro ratos de picoteo.',
  ingredientes:[
    {q:'1 bote', item:'garbanzos cocidos', nota:'400 g. Salen 4 raciones de picoteo'},
    {q:'1 cucharada', item:'aceite de oliva', nota:'Y un poco más para untar la cesta'},
    {q:'1 pizca', item:'sal'},
    {q:'1/4 cucharadita', item:'harissa en polvo', nota:'O pimentón picante, o curry: la especia que te guste'},
    {q:'1/4 cucharadita', item:'ajo en polvo'}
  ],
  compra:'Todo de cualquier súper. La harissa en polvo está en especias de algunos súper; si no la encuentras, el pimentón picante hace lo mismo.',
  pasos:[
    'Escurre los garbanzos, lávalos bajo el grifo y sécalos muy bien con papel de cocina. Si van húmedos no crujen.',
    'En un bol, mézclalos con el aceite, la sal, la especia y el ajo en polvo.',
    'Airfryer a 190°C, 3 minutos para que se caliente. Unta la cesta con un poco de aceite.',
    'Los garbanzos en una sola capa, 12 minutos, sacudiendo la cesta a mitad.',
    'Déjalos enfriar fuera: al enfriarse es cuando se ponen crujientes del todo.'
  ],
  trucos:[
    'Si al enfriar no están crujientes, 3-4 minutos más la próxima vez. Cada airfryer es un poco distinto.',
    'Saca tu ración a un cuenco y guarda el bote: igual que con cualquier cosa de picar.'
  ],
  diaMalo:'Un puñado de frutos secos o de garbanzos tostados de bolsa.',
  conservar:'3 días en un bote bien cerrado, a temperatura ambiente. En la nevera se ablandan.',
  ojo:'El error típico es no secarlos bien: quedan blandos por dentro y tostados por fuera.',
  kcal:165, p:7, c:17, f:6
},

'chili-chipotle-cheddar': {
  raciones:4,
  nombre:'Chili de alubias con cheddar y totopos',
  icono:'capricho', tiempo:45, donde:'Airfryer', tupper:'Perfecto — y congela de maravilla', extra:true,
  porQue:'Chili de sofá y peli: alubias, lentejas y verdura en salsa de tomate picantita, con queso fundido por encima y totopos para mojar. Parece de capricho y por dentro es legumbre y verdura. Sale para cuatro: uno hoy y tres al congelador.',
  ingredientes:[
    {q:'1 bote', item:'alubias rojas cocidas', nota:'Unos 250 g escurridos. Salen 4 raciones'},
    {q:'1/2 bote', item:'lentejas cocidas', nota:'Unos 190 g escurridos'},
    {q:'1 lata', item:'tomate troceado', nota:'400 g, con su jugo'},
    {q:'1/2', item:'cebolla', nota:'Picada fina'},
    {q:'1', item:'pimiento rojo pequeño', nota:'En daditos'},
    {q:'1', item:'pimiento verde pequeño', nota:'En daditos'},
    {q:'1/2', item:'jalapeño', nota:'De bote, picado. Opcional si no te va el picante'},
    {q:'1 cucharadita', item:'ajo picado'},
    {q:'1/2 cucharadita', item:'chipotle molido', nota:'Si no lo encuentras: pimentón picante ahumado'},
    {q:'1/2 cucharadita', item:'comino molido'},
    {q:'1 pizca', item:'cilantro molido y cayena', nota:'Opcional'},
    {q:'60 g', item:'queso cheddar rallado', nota:'Para el final'},
    {q:'1 bolsa', item:'totopos (nachos) para mojar'}
  ],
  compra:'Las legumbres y el tomate, de bote. El jalapeño, los totopos y el chipotle, en productos mexicanos. Necesitas el molde que cabe en la cesta y un trozo de papel de aluminio.',
  pasos:[
    'Escurre y lava las alubias y las lentejas.',
    'En un bol grande, mézclalo todo menos el queso y los totopos: legumbres, tomate con su jugo, cebolla, pimientos, jalapeño, ajo y especias.',
    'Al molde, y tápalo con papel de aluminio bien remetido por los bordes, que no se vuele.',
    'Airfryer a 190°C, 30 minutos, destapando para remover cada 10 minutos. Está cuando el pimiento está tierno.',
    'Quita el aluminio, echa el queso por encima y 5 minutos más, hasta que se funda.',
    'Con los totopos para mojar.'
  ],
  trucos:[
    'Lo que vayas a congelar, sin queso: se le pone al recalentar.',
    'Una cucharada de yogur griego encima enfría el picante si te ha quedado fuerte.'
  ],
  diaMalo:'Una lata de alubias con tomate frito y comino, 5 minutos en la sartén, con queso rallado por encima.',
  conservar:'3 días en la nevera o 3 meses en el congelador, en raciones.',
  ojo:'Sin tapar los primeros 30 minutos, la parte de arriba se seca antes de que la verdura se haga.',
  kcal:390, p:18, c:50, f:13
},

'pimientos-rellenos-arroz-coco': {
  nombre:'Pimientos rellenos de arroz con coco',
  icono:'ensalada', tiempo:50, donde:'Cazo y airfryer', tupper:'Bueno', extra:true,
  porQue:'Pimientos rojos asados rellenos de un arroz meloso con leche de coco, zanahoria, lima y anacardos. Dulce, ácido y crujiente a la vez. Salen cuatro pimientos: uno o dos por comida.',
  ingredientes:[
    {q:'4', item:'pimientos rojos', nota:'Con la parte de arriba cortada y sin pepitas. Salen 2-4 raciones'},
    {q:'1 cucharada', item:'aceite de oliva'},
    {q:'1', item:'zanahoria grande', nota:'Rallada'},
    {q:'1/2', item:'cebolla', nota:'Picada fina'},
    {q:'1 cucharadita', item:'ajo picado'},
    {q:'1/2 cucharadita', item:'jengibre rallado'},
    {q:'Un poco', item:'jalapeño picado', nota:'Opcional'},
    {q:'290 g', item:'arroz blanco', nota:'En crudo, unos 2 vasos pequeños'},
    {q:'1 brik', item:'leche de coco ligera', nota:'Unos 400-475 ml. La ligera: la normal tiene mucha grasa saturada y no le va al colesterol'},
    {q:'1 vaso', item:'agua', nota:'Unos 235 ml'},
    {q:'1 cucharada', item:'azúcar moreno'},
    {q:'35 g', item:'anacardos', nota:'Picados'},
    {q:'1', item:'lima o limón', nota:'El zumo'},
    {q:'Al gusto', item:'sal y cilantro fresco'}
  ],
  compra:'La leche de coco ligera, en la sección internacional. Los anacardos, en frutos secos (naturales, no fritos).',
  pasos:[
    'En un cazo, el aceite a fuego medio-alto. Echa la zanahoria, la cebolla, el ajo, el jengibre y el jalapeño, y remueve 3 minutos hasta que se ablanden.',
    'Añade el arroz, la leche de coco, el agua, el azúcar y una pizca de sal. Cuando hierva, fuego bajo, tapa y 20 minutos, hasta que el arroz se haya bebido el líquido.',
    'Fuera del fuego, mezcla los anacardos, el zumo de lima y el cilantro.',
    'Airfryer a 180°C, 3 minutos para calentar.',
    'Rellena los pimientos con el arroz, apretando un poco, y a la cesta de pie.',
    '12-15 minutos, hasta que los pimientos estén tiernos.'
  ],
  trucos:['Si no caben de pie, córtalos por la mitad a lo largo y rellénalos como barquitas: se hacen igual y antes.'],
  diaMalo:'Arroz de microondas con un chorrito de leche de coco y pimiento asado de bote.',
  conservar:'3 días en la nevera. Se recalientan bien en el airfryer, 8 minutos.',
  ojo:'Remueve el arroz alguna vez mientras se hace: con la leche de coco se pega al fondo.',
  kcal:500, p:9, c:80, f:15
},

'pure-patata-chucrut': {
  raciones:2,
  nombre:'Puré de patata gratinado con chucrut',
  icono:'ensalada', tiempo:40, donde:'Cazo y airfryer', tupper:'Bueno', extra:true,
  porQue:'Puré de patata con cebolla dorada y chucrut (col fermentada, ácida y suave), gratinado por arriba. Un plato de abuela irlandesa, reconfortante. La foto de esta página salía borrosa, así que los pasos son míos con la misma idea.',
  ingredientes:[
    {q:'2', item:'patatas grandes', nota:'Peladas y en dados de 2 cm. Salen 2 raciones'},
    {q:'1/2', item:'cebolla', nota:'En rodajas finas'},
    {q:'1 cucharada', item:'aceite de oliva'},
    {q:'2 cucharaditas', item:'ajo picado'},
    {q:'60 ml', item:'leche'},
    {q:'1 bote', item:'chucrut', nota:'Unos 290 g, escurrido'},
    {q:'Al gusto', item:'sal, pimienta y perejil fresco picado'}
  ],
  compra:'El chucrut, en bote, en Lidl casi siempre (sección alemana) y en algunos súper en conservas. Necesitas el molde que cabe en la cesta.',
  pasos:[
    'Las patatas en un cazo con agua fría y sal. Cuando hierva, 15 minutos, hasta que se deshagan al pincharlas. Escúrrelas.',
    'Mientras, la cebolla y el ajo con el aceite en el molde, al airfryer a 180°C 10 minutos, removiendo a mitad, hasta que estén dorados.',
    'Chafa las patatas con un tenedor y la leche caliente, con sal y pimienta.',
    'Mezcla el puré con el chucrut escurrido y la mitad de la cebolla.',
    'Al molde, el resto de la cebolla por encima, y 10 minutos a 200°C, hasta que la parte de arriba se dore.',
    'Perejil por encima.'
  ],
  trucos:['Al lado de una salchicha de pollo o de pavo a la plancha queda un plato muy completo.'],
  diaMalo:'Puré de patata de sobre con chucrut calentado al microondas.',
  conservar:'3 días en la nevera.',
  ojo:'Escurre bien el chucrut: con todo su líquido, el puré queda aguado.',
  kcal:300, p:6, c:45, f:8
},

'salsa-elote-chips': {
  raciones:4,
  nombre:'Salsa de maíz gratinada con chips de tortilla',
  icono:'capricho', tiempo:40, donde:'Airfryer', tupper:'—', extra:true, etiqueta:'Para compartir',
  porQue:'Maíz asado con jalapeño, lima y queso, en una salsa cremosa gratinada, para mojar con chips de tortilla hechos por ti. Es de las de poner en el centro de la mesa cuando viene alguien.',
  ingredientes:[
    {q:'6', item:'tortillas de maíz pequeñas', nota:'Para los chips. Sale para 4 personas'},
    {q:'1 cucharada', item:'aceite de oliva'},
    {q:'260 g', item:'maíz dulce', nota:'Congelado o de lata escurrido'},
    {q:'1', item:'jalapeño', nota:'De bote, picado fino'},
    {q:'75 g', item:'nata agria o yogur griego'},
    {q:'2 cucharadas', item:'mayonesa'},
    {q:'1', item:'lima', nota:'El zumo'},
    {q:'1/2 cucharadita', item:'chile en polvo o pimentón picante'},
    {q:'150 g', item:'queso feta', nota:'Desmenuzado. En el libro es queso cotija, que aquí no se encuentra: el feta es lo más parecido'}
  ],
  compra:'Las tortillas y el jalapeño, en productos mexicanos. El feta, en la nevera de quesos. Necesitas el molde que cabe en la cesta.',
  pasos:[
    'Pinta las tortillas con un poco del aceite y corta cada una en 8 triángulos.',
    'Airfryer a 190°C, 3 minutos. Los triángulos en una capa, 5 minutos, dándoles la vuelta a mitad, hasta que crujan. Por tandas. Resérvalos.',
    'El maíz y el jalapeño con el resto del aceite, al molde, 10 minutos removiendo a mitad, hasta que el maíz se tueste un poco.',
    'Baja a 180°C. Mezcla en el molde la nata agria, la mayonesa, la lima, el chile y la mitad del queso con el maíz.',
    'El resto del queso por encima y 10 minutos más, hasta que burbujee y se dore.',
    'Al centro de la mesa, con los chips.'
  ],
  trucos:['Con una mazorca de maíz fresca asada 10 minutos en el airfryer y desgranada sabe todavía mejor.'],
  diaMalo:'Totopos de bolsa con maíz de lata, queso rallado y salsa de bote, 5 minutos de airfryer.',
  conservar:'Recién hecha. Los chips, 2 días en una bolsa cerrada.',
  ojo:'Los chips pasan de dorados a quemados en un minuto: míralos a partir de los 4.',
  kcal:370, p:11, c:32, f:22
},

'antojitos-queso': {
  nombre:'Antojitos de queso y pimiento',
  icono:'capricho', tiempo:45, donde:'Airfryer', tupper:'—', extra:true, etiqueta:'Para compartir',
  porQue:'Tortillas enrolladas con queso crema, pimiento, jalapeño y cheddar, cortadas en rulitos y doradas hasta que crujen por fuera y se funden por dentro. De picoteo para compartir. La página salía girada y algo borrosa: las cantidades son las del libro, los pasos los he ordenado yo.',
  ingredientes:[
    {q:'225 g', item:'queso crema', nota:'Tipo Philadelphia, a temperatura ambiente. Salen unos 16 rulitos'},
    {q:'60 g', item:'pimiento rojo', nota:'En daditos muy pequeños'},
    {q:'1 cucharada', item:'jalapeño picado', nota:'De bote'},
    {q:'1', item:'cebolleta', nota:'En rodajitas'},
    {q:'Un poco', item:'cilantro fresco picado', nota:'Opcional'},
    {q:'1 pizca', item:'cayena, sal y pimienta'},
    {q:'2', item:'tortillas de trigo grandes'},
    {q:'120 g', item:'queso cheddar rallado'},
    {q:'Para servir', item:'nata agria o yogur griego'}
  ],
  compra:'Todo de cualquier súper. Hace falta film transparente.',
  pasos:[
    'En un bol, mezcla el queso crema con el pimiento, el jalapeño, la cebolleta, el cilantro, la cayena, sal y pimienta.',
    'Unta la mezcla sobre las dos tortillas, hasta casi los bordes, y reparte el cheddar por encima.',
    'Enróllalas bien apretadas, envuélvelas en film y a la nevera al menos 30 minutos: así se cortan sin deshacerse.',
    'Quita el film, recorta las puntas y corta cada rulo en rodajas de 2-3 cm.',
    'Airfryer a 190°C, 3 minutos. Un poco de aceite en la cesta, los rulitos tumbados sin que se toquen, 5-6 minutos, hasta que estén dorados. Por tandas.',
    'Con nata agria o yogur griego para mojar.'
  ],
  trucos:['Se pueden dejar enrollados en la nevera desde el día antes y dorarlos justo cuando llegue la gente.'],
  diaMalo:'Una quesadilla: tortilla con queso rallado doblada, 4 minutos de airfryer.',
  conservar:'Recién hechos. Enrollados sin cortar, 2 días en la nevera.',
  ojo:'Si el queso crema está frío, no se mezcla y rompe la tortilla al untar.',
  kcal:410, p:12, c:18, f:32
},

'sopa-tomate-pimiento': {
  raciones:4,
  nombre:'Sopa de tomate y pimiento asados',
  icono:'ensalada', tiempo:40, donde:'Airfryer y batidora', tupper:'Perfecto — y congela bien', extra:true,
  porQue:'El tomate y el pimiento asados se vuelven dulces y ahumados, y triturados dan una sopa con mucho más sabor que la de brik. De primero o de cena con un huevo o una tostada al lado. Salen cuatro cuencos.',
  ingredientes:[
    {q:'680 g', item:'tomates', nota:'En cuartos. Salen 4 raciones'},
    {q:'1', item:'pimiento rojo', nota:'En cuartos, sin pepitas'},
    {q:'2 ramas', item:'apio', nota:'En trozos de 2 cm'},
    {q:'1/2', item:'cebolla', nota:'En trozos de 2 cm'},
    {q:'3 dientes', item:'ajo', nota:'Pelados'},
    {q:'2 cucharadas', item:'aceite de oliva'},
    {q:'4 cucharadas', item:'vinagre balsámico'},
    {q:'475 ml', item:'caldo de verduras bajo en sal', nota:'De brik'},
    {q:'120 ml', item:'nata para cocinar ligera', nota:'O crema de coco. La pone cremosa; se puede quitar'},
    {q:'Unas hojas', item:'albahaca fresca'},
    {q:'Al gusto', item:'sal y pimienta'}
  ],
  compra:'Todo de cualquier súper. Necesitas batidora de mano o de vaso.',
  pasos:[
    'En un bol, mezcla el tomate, el pimiento, el apio, la cebolla y el ajo con el aceite y el vinagre.',
    'A la cesta del airfryer, 190°C, 15 minutos, removiendo a mitad, hasta que esté blando y algo tostado.',
    'Pásalo a la batidora con el caldo y tritura hasta que quede fino.',
    'A una cazuela a fuego medio, y cuando hierva, 5 minutos.',
    'Apaga, añade la nata y la albahaca picada, y prueba de sal y pimienta.'
  ],
  trucos:[
    'Batir algo muy caliente en una batidora de vaso cerrada puede hacer saltar la tapa. Quita el tapón pequeño de arriba, tápalo con un trapo doblado sujeto con la mano, y empieza a poca velocidad.',
    'Con un huevo duro picado por encima o una tostada con queso al lado, es una cena completa.'
  ],
  diaMalo:'Gazpacho o crema de tomate de brik, caliente o fría, con un huevo duro.',
  conservar:'4 días en la nevera o 3 meses en el congelador, sin la nata.',
  ojo:'Si la metes amontonada en la cesta se cuece en vez de asarse: si no cabe, en dos tandas.',
  kcal:230, p:3, c:15, f:18
},

'latkes-manzana': {
  raciones:2,
  nombre:'Latkes crujientes con nata agria y manzana',
  icono:'capricho', tiempo:50, donde:'Airfryer y cazo', tupper:'—', extra:true, etiqueta:'Desayuno de domingo',
  porQue:'Tortitas de patata rallada muy crujientes por fuera y tiernas por dentro, con nata agria y manzana caliente con canela. Un brunch de domingo. La página salía girada: las cantidades son las del libro y los pasos, míos con la misma idea.',
  ingredientes:[
    {q:'3', item:'patatas grandes', nota:'De las harinosas (para cocer o para puré). Salen 2 raciones'},
    {q:'1/2', item:'cebolla', nota:'Rallada'},
    {q:'2 cucharadas', item:'pan rallado'},
    {q:'1 cucharada', item:'harina'},
    {q:'1', item:'huevo'},
    {q:'1/2 cucharadita', item:'ajo en polvo'},
    {q:'Al gusto', item:'sal y pimienta'},
    {q:'1 chorro', item:'aceite en spray o de oliva'},
    {q:'2', item:'manzanas', nota:'Peladas y en dados, para la compota'},
    {q:'1 cucharada', item:'mantequilla', nota:'Para la compota'},
    {q:'1/2 cucharadita', item:'canela molida', nota:'Para la compota'},
    {q:'115 g', item:'nata agria o yogur griego'}
  ],
  compra:'Todo de cualquier súper. Hace falta un trapo limpio para escurrir la patata.',
  pasos:[
    'Ralla las patatas con la piel bien lavada y la cebolla, por el lado gordo del rallador.',
    'Ponlo todo en un trapo limpio, cierra y retuerce con fuerza encima del fregadero hasta que no salga más agua. Es lo que hace que crujan.',
    'En un bol, mézclalo con el pan rallado, la harina, el huevo, el ajo, sal y pimienta.',
    'Airfryer a 190°C, 3 minutos. Aceite en la cesta.',
    'Coge bolitas de la mezcla, aplástalas en tortitas de unos 7 cm y ponlas sin que se toquen. Un poco de aceite por encima. 10-12 minutos, dándoles la vuelta a mitad. Por tandas.',
    'Mientras, la manzana en un cazo con la mantequilla y la canela, a fuego medio, 8-10 minutos, hasta que esté blanda.',
    'Los latkes calientes, con la nata agria y la manzana por encima.'
  ],
  trucos:['Ralla la patata justo antes de hacerlos: si espera, se pone gris (no pasa nada, pero queda feo).'],
  diaMalo:'Tortitas de patata congeladas al airfryer, con yogur y manzana.',
  conservar:'Recién hechos. La compota de manzana, 4 días en la nevera.',
  ojo:'Si no escurres la patata a fondo, se deshacen y quedan blandos.',
  kcal:580, p:13, c:75, f:25
}

});

/* ==========================================================================
   Cada texto del menú apunta a su ficha. Se hace con un mapa explícito y no
   adivinando por palabras sueltas: es más largo de escribir, pero no falla.
   ========================================================================== */
const MENU_A_PLATO = {
  'Bowl de quinoa con salmón ahumado, espinacas y tomate':'bowl-quinoa-oficina',
  'Garbanzos salteados con espinacas y taquitos de pavo':'garbanzos-espinacas-pavo',
  'Lentejas estofadas con pimiento y zanahoria':'lentejas-estofadas',
  'Ensalada de lentejas con pimiento, tomate y atún':'ensalada-lentejas-atun',
  'Alubias con pimiento, zanahoria y jamón':'alubias-pimiento-champinon-jamon',
  'Garbanzos con espinacas (comida familiar)':'garbanzos-espinacas',
  'Salmón al airfryer con espárragos':'salmon-airfryer-esparragos',
  'Salmón al airfryer con espárragos y patata':'salmon-airfryer-esparragos',
  'Salmón al horno con espárragos y patata':'salmon-horno-esparragos-patata',
  'Salmón al airfryer con limón y ensalada de patata':'salmon-airfryer-limon-patata',
  'Salmón a la plancha con arroz integral y brócoli':'salmon-plancha-arroz-brocoli',
  'Ensalada de arroz con atún, maíz y aceitunas':'ensalada-arroz-atun',
  'Ensalada de arroz con atún, maíz y pimiento':'ensalada-arroz-atun',
  'Ensalada de pasta integral con atún, tomate y aceitunas':'ensalada-pasta-atun',
  'Pulpo a la gallega con patata y pimentón':'pulpo-gallega-patata',
  'Pulpo con patata y pimentón':'pulpo-gallega-patata',
  'Calamares y pulpo a la gallega con patata':'calamares-pulpo-gallega',
  'Calamar encebollado con patata':'calamar-encebollado-patata',
  'Calamar encebollado con patata (hecho el domingo)':'calamar-encebollado-patata',
  'Pollo a la plancha con arroz integral y pimientos':'pollo-plancha-arroz-pimientos',
  'Pollo a la plancha con pimiento y cebolla salteados, y arroz':'pollo-plancha-arroz-pimientos',
  'Pechuga a la plancha con quinoa y brócoli':'pechuga-quinoa-brocoli',
  'Pavo con judías verdes salteadas y arroz':'pavo-champinones-arroz',
  'Arroz con pollo, pimiento y cebolla (comida en familia)':'arroz-pollo-familia',
  'Muslitos de pollo al horno con patata (comida familiar)':'muslitos-horno-patata',
  'Muslitos al horno con patata (comida familiar)':'muslitos-horno-patata',
  'Solomillo de cerdo con patata al horno y ensalada':'solomillo-patata-pimientos',
  'Solomillo de cerdo con patata al horno y pimientos':'solomillo-patata-pimientos',
  'Solomillo con patata y pimientos':'solomillo-patata-pimientos',
  'Bistec de ternera con ensalada de patata':'bistec-ternera-ensalada-patata',
  'Ternera a la plancha con espárragos trigueros y patata':'ternera-plancha-champinones-patata',
  "Comida de equipo: pizza Papa John's, hamburguesa o milanesas del Chalito":'comida-equipo',
  'Dorada al horno con espárragos y limón':'dorada-horno-esparragos',
  'Dorada a la plancha con judías verdes':'dorada-plancha-judias',
  'Bacalao crujiente al horno con ajo':'bacalao-horno-ajo',
  'Caballa al papillote con pimiento y cebolla al horno':'caballa-papillote',
  'Sardinas al horno con ensalada':'sardinas-horno-ensalada',
  'Salmón al horno con brócoli':'salmon-horno-brocoli',
  'Salmón ahumado con ensalada verde ligera':'salmon-ahumado-ensalada',
  'Salmón ahumado con ensalada':'salmon-ahumado-ensalada',
  'Calamar a la plancha con ensalada verde':'calamar-plancha-ensalada',
  'Calamar a la plancha con pimientos':'calamar-plancha-ensalada',
  'Pavo al airfryer con pimiento y cebolla asados':'pavo-airfryer-pimiento-champinon',
  'Pavo a la plancha con ensalada':'pavo-plancha-ensalada',
  'Brochetas de pavo con pimiento':'brochetas-pavo-pimiento',
  'Pollo al curry ligero con pimiento':'pollo-curry-pimiento',
  'Tortilla francesa con espinacas y tomate aliñado':'tortilla-francesa-tomate',
  'Tortilla francesa con tomate':'tortilla-francesa-tomate',
  'Tortilla de espinacas con ensalada':'tortilla-espinacas-ensalada',
  'Revuelto de huevo con espárragos trigueros':'revuelto-huevo-champinones',
  'Huevo escalfado con tomate y espinacas':'huevo-escalfado-tomate-espinacas',
  'Cena libre — disfruta sin culpa':'cena-libre',
  'Cena libre de finde — disfruta':'cena-libre',
  'Tostada integral con jamón + fruta':'tostada-jamon-fruta',
  'Tostada con tomate, aceite y queso fresco + fruta':'tostada-tomate-queso-fresco',
  'Tostada integral con jamón + manzana':'tostada-jamon-fruta',
  'Huevos revueltos + tostada + fruta':'huevos-revueltos-tostada',
  'Huevos revueltos + tostada + plátano':'huevos-revueltos-tostada',
  'Kéfir + manzana + nueces':'kefir-fruta-nueces',
  'Kéfir + pera + nueces':'kefir-fruta-nueces',
  'Kéfir + plátano + nueces':'kefir-fruta-nueces',
  'Bollería o empanadilla (capricho controlado)':'bolleria-capricho',
  'Bollería o empanadilla (tu capricho)':'bolleria-capricho',
  'Café con leche + yogur o fruta':'cafe-yogur-fruta',
  'Yogur + fruta':'yogur-fruta',
  'Yogur + manzana':'yogur-fruta',
  'Yogur + fruta + chocolate':'yogur-chocolate',
  'Yogur + plátano + onza de chocolate':'yogur-chocolate'
};

/* Los textos del menú llevan un emoji delante; se quita antes de buscar. */
function slugDePlato(textoMenu){
  if(!textoMenu) return null;
  const limpio = String(textoMenu).replace(/^[^\p{L}\p{N}]+/u, '').trim();
  if(MENU_A_PLATO[limpio]) return MENU_A_PLATO[limpio];
  /* Un plato elegido con "Cambiar" llega con su nombre de ficha, no con el
     texto del menú: también tiene que encontrar su ficha. */
  return Object.keys(PLATOS).find(k => PLATOS[k].nombre === limpio) || null;
}
function platoDe(textoMenu){
  const slug = slugDePlato(textoMenu);
  return slug ? PLATOS[slug] : null;
}

/* ==========================================================================
   AIRFRYER PRIMERO
   Los platos que en airfryer salen igual o mejor: menos cacharros, sin
   precalentar el horno y sin estar pendiente de la sartén. La ficha propone
   esta versión y deja volver a la de siempre con un toque. Mismos
   ingredientes que la ficha. La carne a la plancha y los guisos se quedan
   como están, porque ahí la sartén gana.
   ========================================================================== */
const AIRFRYER = {
  'salmon-horno-esparragos-patata': {
    tiempo:25,
    pasos:[
      'Corta las patatas en dados de un dedo y mézclalas en un bol con un chorrito de aceite y sal.',
      'A la cesta del airfryer, 15 minutos a 200°C, sacudiendo la cesta a mitad.',
      'Salpimienta el salmón y riégalo con limón. Los espárragos, con un poco de aceite y sal.',
      'Sacude la cesta, pon el salmón y los espárragos encima de las patatas y baja a 180°C: 9-10 minutos más.',
      'El salmón está cuando se abre en láminas al apretarlo con un tenedor.'
    ],
    nota:'Sin precalentar el horno y en una sola cesta. Si tu airfryer es pequeño y no cabe sin amontonar, haz primero la patata y apártala.'
  },
  'salmon-plancha-arroz-brocoli': {
    tiempo:25, donde:'Airfryer y cazo',
    pasos:[
      'Pon el arroz a cocer según el paquete, o usa un vasito de arroz integral al microondas.',
      'El brócoli en ramitos, con un poco de aceite y sal, a la cesta del airfryer: 6 minutos a 180°C.',
      'Sacude la cesta, pon el salmón salpimentado al lado y 9-10 minutos más a 180°C.',
      'Monta el plato con el arroz, el brócoli y el salmón.'
    ],
    nota:'Sin salpicaduras ni olor a pescado en toda la casa, y el brócoli sale tostado por los bordes.'
  },
  'salmon-horno-brocoli': {
    tiempo:16,
    pasos:[
      'El brócoli en ramitos, con aceite, sal y el ajo picado, a la cesta del airfryer: 6 minutos a 180°C.',
      'Sacude la cesta y pon el salmón encima, con sal, pimienta y limón.',
      '9-10 minutos más a 180°C.'
    ],
    nota:'Lo mismo que al horno, sin precalentar y en la mitad de tiempo.'
  },
  'dorada-horno-esparragos': {
    tiempo:15,
    pasos:[
      'Los espárragos, sin el extremo duro, con aceite y sal a la cesta: 4 minutos a 190°C.',
      'Seca los filetes y ponlos encima de los espárragos con la piel hacia arriba, sal, aceite y el zumo de medio limón.',
      'Lamina los ajos y repártelos por encima.',
      '8-9 minutos más a 190°C.',
      'Está cuando la carne se separa en láminas.'
    ],
    nota:'La piel queda más crujiente que en el horno. Encima de los espárragos no se pega a la cesta.'
  },
  'dorada-plancha-judias': {
    tiempo:12,
    pasos:[
      'Las judías, 5 minutos al microondas tapadas con un chorrito de agua.',
      'Seca bien los filetes y ponlos en la cesta sobre un trozo de papel de horno, con la piel hacia arriba, sal y un hilo de aceite.',
      '8-9 minutos a 190°C, sin darles la vuelta.',
      'Limón por encima al servir.'
    ],
    nota:'Sin vuelta y sin que se pegue: la forma más fácil de que no se rompa.'
  },
  'bacalao-horno-ajo': {
    tiempo:15,
    pasos:[
      'Seca el bacalao con papel de cocina y ponlo en la cesta sobre papel de horno, con un chorro de aceite.',
      'Lamina los ajos y repártelos por encima. Si lo quieres crujiente, una cucharada de pan rallado.',
      '10-12 minutos a 190°C.',
      'Está cuando se separa en láminas al apretarlo.'
    ],
    nota:'Lo de «crujiente» sale mejor aquí que en el horno: el aire caliente dora el pan rallado por igual.'
  },
  'caballa-papillote': {
    tiempo:20,
    pasos:[
      'Corta un trozo de papel de aluminio del tamaño de un folio.',
      'En el centro, el pimiento y la cebolla en tiras finas, con aceite y sal. Encima, los filetes de caballa con sal, limón y un chorrito de aceite.',
      'Cierra el paquete doblando los bordes varias veces, para que no se escape el vapor.',
      'Al airfryer, 14-16 minutos a 180°C.',
      'Abre con cuidado: sale vapor muy caliente.'
    ],
    nota:'El papillote funciona igual en airfryer, con aluminio en vez de papel de horno.'
  },
  'sardinas-horno-ensalada': {
    tiempo:12,
    pasos:[
      'Las sardinas limpias, en la cesta sin amontonar, con sal gorda y un hilo de aceite.',
      '7-8 minutos a 200°C.',
      'Mientras, la ensalada: hojas en el plato, el tomate en gajos y el pepino en rodajas finas por encima. Aceite, vinagre y sal.',
      'Limón sobre las sardinas al servir.'
    ],
    nota:'Con el cajón cerrado huele bastante menos que con el horno abierto. Friega la cesta en cuanto se enfríe.'
  },
  'pollo-plancha-arroz-pimientos': {
    tiempo:25, donde:'Airfryer y cazo',
    pasos:[
      'Pon el arroz a cocer según el paquete.',
      'El pimiento (y la cebolla, si pones) en tiras, con aceite y sal, a la cesta: 8 minutos a 200°C.',
      'Sacude la cesta, pon los filetes de pollo salpimentados encima y 10-12 minutos a 190°C, dándoles la vuelta a mitad.',
      'Comprueba que está hecho: córtalo por el centro, tiene que estar blanco entero.',
      'Monta el plato con el arroz, el pimiento y el pollo.'
    ],
    nota:'La pechuga en airfryer queda más jugosa que en la sartén y no hay que estar encima.'
  },
  'pechuga-quinoa-brocoli': {
    tiempo:25, donde:'Airfryer y cazo',
    pasos:[
      'Enjuaga la quinoa y ponla a cocer con el doble de agua, 15 minutos.',
      'Mientras, la pechuga salpimentada y con unas gotas de aceite, a la cesta: 12-14 minutos a 190°C, dándole la vuelta a mitad.',
      'A los 6 minutos, añade el brócoli en ramitos alrededor.',
      'Comprueba que la pechuga está blanca por dentro y monta el plato.'
    ],
    nota:'Pechuga y brócoli en la misma cesta mientras se hace la quinoa: un cazo y el airfryer, nada más.'
  },
  'pavo-champinones-arroz': {
    tiempo:22, donde:'Airfryer y cazo',
    pasos:[
      'Pon el arroz a cocer.',
      'Judías verdes congeladas, 5 minutos al microondas en un plato tapado con un poco de agua. Escúrrelas bien.',
      'A la cesta con aceite, sal y ajo en polvo: 8 minutos a 200°C, sacudiendo a mitad.',
      'Aparta las judías a un lado, pon el pavo salpimentado y 6-8 minutos más a 190°C.',
      'Junta todo y perejil por encima.'
    ],
    nota:'Las judías salen tostadas en vez de hervidas, y el pavo, que se seca enseguida en la sartén, queda más jugoso.'
  },
  'pavo-plancha-ensalada': {
    tiempo:10,
    pasos:[
      'El pavo con sal, ajo en polvo y pimentón, a la cesta.',
      '8-10 minutos a 190°C, dándole la vuelta a mitad.',
      'Al lado, la ensalada: hojas en el plato, el tomate en gajos y el pepino en rodajas finas por encima. Aceite, vinagre y sal.'
    ],
    nota:'Mismo tiempo que en la sartén, pero sin estar de pie delante.'
  },
  'muslitos-horno-patata': {
    tiempo:30,
    pasos:[
      'Frota los muslitos con sal, pimentón, orégano y un poco de aceite.',
      'La patata en dados de un dedo y la cebolla en gajos, con aceite y sal.',
      'Primero los muslitos solos en la cesta: 12 minutos a 190°C.',
      'Dales la vuelta, pon la patata y la cebolla alrededor y 14-16 minutos más a 190°C, sacudiendo a mitad.',
      'Están cuando al pinchar cerca del hueso sale jugo transparente, no rosado.'
    ],
    nota:'Media hora en vez de cincuenta minutos de horno, con la piel crujiente. Si no cabe todo sin amontonar, hazlo en dos tandas.'
  },
  'solomillo-patata-pimientos': {
    tiempo:35,
    pasos:[
      'La patata en dados y el pimiento en tiras, con aceite y sal, a la cesta: 12 minutos a 200°C.',
      'Mientras, salpimienta el solomillo entero con un poco de romero.',
      'Sacude la cesta, pon el solomillo encima y 14-16 minutos a 190°C, dándole la vuelta a mitad.',
      'MUY IMPORTANTE: déjalo reposar 5 minutos antes de cortar.',
      'Córtalo en medallones de dos dedos.'
    ],
    nota:'Sin sellarlo en la sartén ni encender el horno: todo en la cesta.'
  },
  'ternera-plancha-champinones-patata': {
    tiempo:25, donde:'Airfryer y sartén',
    pasos:[
      'La patata en dados, con aceite y sal, a la cesta del airfryer: 12 minutos a 200°C.',
      'Quita el final duro de los espárragos (dóblalos y se parten solos) y añádelos a la cesta con un poco de aceite: 8 minutos más a 200°C.',
      'Mientras, saca la carne de la nevera y calienta bien la sartén.',
      'La ternera, 2-3 minutos por lado en la sartén muy caliente.',
      'Reposo de 3 minutos y sírvela con la patata y los espárragos.'
    ],
    nota:'La carne, en la sartén, que ahí se dora mejor. La patata y los espárragos, en el airfryer mientras tanto.'
  }
};
