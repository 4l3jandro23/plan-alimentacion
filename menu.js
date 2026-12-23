/* Menú de 4 semanas del Plan de Alimentación.
   En archivo aparte para que otras apps tuyas (Mi Espacio) puedan enseñar qué comes hoy sin copiarlo. */
const weeksData = [
{ n:1, avg:1724, days:[
  {day:"Lunes 🐟", desayuno:"🍞 Tostada integral con jamón + manzana", media:"☕ Café con leche + yogur o fruta", comida:"🐟 Salmón al horno con espárragos y patata", merienda:"🍫 Yogur + plátano + onza de chocolate", cena:"🐟 Dorada al horno con espárragos y limón", kcal:1890,p:118,c:175,f:72},
  {day:"Martes 🍗", desayuno:"🥣 Kéfir + pera + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🍗 Pollo a la plancha con arroz integral y pimientos", merienda:"🍎 Yogur + manzana", cena:"🫘 Ensalada de lentejas con pimiento, tomate y atún", kcal:1870,p:120,c:196,f:57},
  {day:"Miércoles 🫘", desayuno:"🍞 Tostada con tomate, aceite y queso fresco + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Garbanzos salteados con espinacas y taquitos de pavo", merienda:"🍎 Yogur + fruta", cena:"🦑 Calamar a la plancha con ensalada verde", kcal:1770,p:99,c:184,f:58},
  {day:"Jueves 🐟", desayuno:"🥣 Kéfir + plátano + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🐟 Ensalada de pasta integral con atún, tomate y aceitunas", merienda:"🍫 Yogur + fruta + chocolate", cena:"🐟 Sardinas al horno con ensalada", kcal:1870,p:106,c:160,f:79},
  {day:"Viernes 🥩", desayuno:"🥣 Kéfir + manzana + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🥩 Solomillo de cerdo con patata al horno y pimientos", merienda:"🍎 Yogur + fruta", cena:"🎉 Cena libre — disfruta sin culpa", kcal:1450,p:82,c:141,f:60, libre:true},
  {day:"Sábado 🫘", desayuno:"🍳 Huevos revueltos + tostada + plátano", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Lentejas estofadas con pimiento y zanahoria", merienda:"🍫 Yogur + fruta + chocolate", cena:"🎉 Cena libre de finde — disfruta", kcal:1440,p:62,c:167,f:49, libre:true},
  {day:"Domingo 🍗", desayuno:"🍳 Huevos revueltos + tostada + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🍗 Arroz con pollo, pimiento y cebolla (comida en familia)", merienda:"🍎 Yogur + fruta", cena:"🫘 Ratatouille con garbanzos", kcal:1780,p:106,c:191,f:55}
]},
{ n:2, avg:1729, days:[
  {day:"Lunes 🫘", desayuno:"🥣 Kéfir + manzana + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Alubias con pimiento, zanahoria y jamón", merienda:"🍎 Yogur + fruta", cena:"🐟 Caballa al papillote con pimiento y cebolla al horno", kcal:1780,p:102,c:167,f:69},
  {day:"Martes 🐟", desayuno:"🍞 Tostada integral con jamón + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🐟 Salmón al airfryer con limón y ensalada de patata", merienda:"🍫 Yogur + fruta + chocolate", cena:"🥚 Huevo escalfado con tomate y espinacas", kcal:1870,p:106,c:172,f:78},
  {day:"Miércoles 🫘", desayuno:"🥣 Kéfir + pera + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Lentejas estofadas con pimiento y zanahoria", merienda:"🍎 Yogur + fruta", cena:"🍗 Brochetas de pavo con pimiento", kcal:1790,p:108,c:177,f:60},
  {day:"Jueves 🥐", desayuno:"🥐 Bollería o empanadilla (tu capricho)", media:"☕ Café con leche + yogur o fruta", comida:"🐙 Pulpo a la gallega con patata y pimentón", merienda:"🍫 Yogur + fruta + chocolate", cena:"🐟 Bacalao crujiente al horno con ajo", kcal:1870,p:102,c:177,f:72},
  {day:"Viernes 🐟", desayuno:"🍞 Tostada con tomate, aceite y queso fresco + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🐟 Ensalada de arroz con atún, maíz y pimiento", merienda:"🍎 Yogur + fruta", cena:"🎉 Cena libre — disfruta sin culpa", kcal:1410,p:77,c:153,f:48, libre:true},
  {day:"Sábado 🫘", desayuno:"🍳 Huevos revueltos + tostada + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Garbanzos salteados con espinacas y taquitos de pavo", merienda:"🍫 Yogur + fruta + chocolate", cena:"🎉 Cena libre de finde — disfruta", kcal:1480,p:76,c:155,f:55, libre:true},
  {day:"Domingo 🍗", desayuno:"🍳 Huevos revueltos + tostada + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🍗 Muslitos de pollo al horno con patata (comida familiar)", merienda:"🍎 Yogur + fruta", cena:"🫘 Ensalada de lentejas con pimiento, tomate y atún", kcal:1900,p:122,c:198,f:58}
]},
{ n:3, avg:1747, days:[
  {day:"Lunes 🫘", desayuno:"🍞 Tostada integral con jamón + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Garbanzos salteados con espinacas y taquitos de pavo", merienda:"🍎 Yogur + fruta", cena:"🍗 Pavo a la plancha con ensalada", kcal:1770,p:110,c:186,f:50},
  {day:"Martes 🐟", desayuno:"🥣 Kéfir + plátano + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🐟 Salmón a la plancha con arroz integral y brócoli", merienda:"🍫 Yogur + fruta + chocolate", cena:"🫘 Ensalada de lentejas con pimiento, tomate y atún", kcal:1830,p:106,c:190,f:63},
  {day:"Miércoles 🦑", desayuno:"🍞 Tostada con tomate, aceite y queso fresco + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🦑 Calamar encebollado con patata (hecho el domingo)", merienda:"🍎 Yogur + fruta", cena:"🥚 Revuelto de huevo con espárragos trigueros", kcal:1740,p:97,c:162,f:68},
  {day:"Jueves 🍗", desayuno:"🥣 Kéfir + manzana + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🍗 Pavo con judías verdes salteadas y arroz", merienda:"🍫 Yogur + fruta + chocolate", cena:"🫘 Alubias con pimiento, zanahoria y jamón", kcal:1970,p:116,c:217,f:60},
  {day:"Viernes 🥐", desayuno:"🥐 Bollería o empanadilla (tu capricho)", media:"☕ Café con leche + yogur o fruta", comida:"🥩 Bistec de ternera con ensalada de patata", merienda:"🍎 Yogur + fruta", cena:"🎉 Cena libre — disfruta sin culpa", kcal:1560,p:76,c:156,f:66, libre:true},
  {day:"Sábado 🐟", desayuno:"🍳 Huevos revueltos + tostada + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🐟 Ensalada de arroz con atún, maíz y aceitunas", merienda:"🍫 Yogur + fruta + chocolate", cena:"🎉 Cena libre de finde — disfruta", kcal:1490,p:84,c:150,f:56, libre:true},
  {day:"Domingo 🫘", desayuno:"🍳 Huevos revueltos + tostada + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Garbanzos con espinacas (comida familiar)", merienda:"🍎 Yogur + fruta", cena:"🐟 Sardinas al horno con ensalada", kcal:1870,p:110,c:176,f:71}
]},
{ n:4, avg:1771, days:[
  {day:"Lunes 🍗", desayuno:"🥣 Kéfir + pera + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🍗 Pollo a la plancha con pimiento y cebolla salteados, y arroz", merienda:"🍎 Yogur + fruta", cena:"🫘 Ensalada de lentejas con pimiento, tomate y atún", kcal:1870,p:120,c:196,f:57},
  {day:"Martes 🦑", desayuno:"🍞 Tostada integral con jamón + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🐙 Pulpo con patata y pimentón", merienda:"🍫 Yogur + fruta + chocolate", cena:"🐟 Caballa al papillote con pimiento y cebolla al horno", kcal:1910,p:114,c:178,f:73},
  {day:"Miércoles 🐟", desayuno:"🥣 Kéfir + manzana + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🐟 Salmón al airfryer con espárragos y patata", merienda:"🍎 Yogur + fruta", cena:"🫘 Garbanzos con espinacas", kcal:2110,p:104,c:244,f:72},
  {day:"Jueves 🫘", desayuno:"🍞 Tostada con tomate, aceite y queso fresco + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Alubias con pimiento, zanahoria y jamón", merienda:"🍫 Yogur + fruta + chocolate", cena:"🦑 Calamar a la plancha con ensalada", kcal:1800,p:97,c:188,f:60},
  {day:"Viernes 🍕", desayuno:"🥣 Kéfir + plátano + nueces", media:"☕ Café con leche + yogur o fruta", comida:"🍕 Comida de equipo: pizza Papa John's, hamburguesa o milanesas del Chalito", merienda:"🍎 Yogur + fruta", cena:"🎉 Cena libre — disfruta sin culpa", kcal:1470,p:62,c:171,f:58, libre:true, pizza:true},
  {day:"Sábado 🫘", desayuno:"🍳 Huevos revueltos + tostada + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🫘 Lentejas estofadas con pimiento y zanahoria", merienda:"🍫 Yogur + fruta + chocolate", cena:"🎉 Cena libre de finde — disfruta", kcal:1460,p:68,c:161,f:55, libre:true},
  {day:"Domingo 🍗", desayuno:"🍳 Huevos revueltos + tostada + fruta", media:"☕ Café con leche + yogur o fruta", comida:"🍗 Muslitos al horno con patata (comida familiar)", merienda:"🍎 Yogur + fruta", cena:"🫘 Ratatouille con garbanzos", kcal:1780,p:106,c:191,f:55}
]}
];
window.MENU_ALI = weeksData;
