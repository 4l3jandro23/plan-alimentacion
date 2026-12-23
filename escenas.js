/* ==========================================================================
   ESCENAS DE COCINA — Plan de Alimentación

   Un dibujo que se mueve por cada gesto de cocina: lavar, cortar, sartén,
   olla, airfryer… En «Cocinar paso a paso» se ve qué toca de un vistazo, sin
   leer, con las manos ocupadas. Se elige sola según el texto del paso; si el
   texto no lo deja claro, no sale ninguna: mejor nada que un dibujo equivocado.

   escenaDePaso(texto, antes) → nombre de la escena, o ''
   escenaHTML(nombre)         → SVG en una cadena
   El movimiento está en diseno.css (bloque «Escenas»).
   ========================================================================== */
(function(){
'use strict';

/* Manda lo que se nombra antes en el paso. */
const PISTAS = {
  lavar:/\b(lava|lavalas?|lavalos?|enjuaga|enjuagal[ao]s?|escurre|escurrel[ao]s?|colador|grifo)\b/,
  cortar:/\b(corta\w*|pica|picalos?|picalas?|pela|pelalos?|pelalas?|trocea\w*|lamina\w*|ralla\w*|pinchala?s?|parte|abre el pan)\b/,
  micro:/\bmicroondas\b/,
  airfryer:/\b(airfryer|cesta|molde)\b/,
  horno:/\b(horno|bandeja|hornea\w*)\b/,
  olla:/\b(olla|cazo|hierv\w*|hervir|cuece\w*|cocer|caldo)\b/,
  sarten:/\b(sarten|dora|doralos?|doralas?|sofrie\w*|saltea\w*|plancha|espatula|a fuego)\b/,
  tostar:/\b(tuesta\w*|tostadora|tostad[ao]s?)\b/,
  mezclar:/\b(mezcla\w*|remueve\w*|removiendo|bate\w*|chafa\w*|aplasta\w*|tritura\w*|en un bol)\b/,
  alinar:/\b(salpimenta\w*|sal|sazona\w*|alina\w*|chorr\w+ de (aceite|limon)|unta\w*|pimenton|espolvorea\w*|por encima)\b/,
  reposar:/\b(reposar?|enfriar?|templar?|nevera|deja que se enfrie)\b/,
  servir:/\b(sirve\w*|servir|emplata\w*|al plato|monta\w*|a comer)\b/
};
const FUEGOS = ['micro', 'airfryer', 'horno', 'olla', 'sarten'];
function escenaDePaso(texto, antes){
  const t = String(texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let mejor = '', donde = Infinity;
  Object.keys(PISTAS).forEach(k => { const m = PISTAS[k].exec(t); if(m && m.index < donde){ mejor = k; donde = m.index; } });
  /* «10 minutos más, hasta que…»: sigue en el mismo fuego que el paso anterior. */
  if(FUEGOS.indexOf(antes) !== -1 && (!mejor || mejor === 'mezclar') && /\bminutos?\b|\bfuego\b|\bvuelta\b/.test(t)) return antes;
  return mejor;
}

const MESA = '<path class="e-l" d="M20 138H220"/>';
const veces = (n, f) => Array.from({ length:n }, (x, i) => f(i)).join('');
const vapor = (xs, y) => xs.map((x, i) => '<path class="e-l e-vapor" style="animation-delay:' + -i * .7 + 's" d="M' + x + ' ' + y + 'c-7 -8 7 -14 0 -22"/>').join('');
const trozo = (x, y, c) => '<rect class="' + (c || 'e-a') + '" x="' + (x - 7) + '" y="' + (y - 6) + '" width="14" height="12" rx="4"/>';
const ESCENAS = {
  lavar:'<path class="e-g" d="M112 12h34a14 14 0 0 1 14 14v12h-14V28h-34z"/><rect class="e-g" x="120" y="4" width="10" height="12" rx="3"/>' +
    veces(3, i => '<path class="e-agua e-gota" style="animation-delay:' + -i * .3 + 's" d="M153 44c4 6 5 8 5 10a5 5 0 0 1 -10 0c0 -2 1 -4 5 -10z"/>') +
    '<g class="e-mece">' + trozo(134, 86) + trozo(152, 83) + trozo(170, 87) + trozo(143, 76) + trozo(161, 75) + '</g>' +
    '<path class="e-t" d="M106 88h92c0 26 -18 40 -46 40s-46 -14 -46 -40z"/>' + veces(5, i => '<circle class="e-f" cx="' + (128 + i * 12) + '" cy="' + (i % 2 ? 112 : 103) + '" r="2.4"/>') + MESA,
  cortar:'<rect class="e-g" x="44" y="122" width="152" height="12" rx="6"/>' +
    '<rect class="e-a" x="122" y="100" width="58" height="22" rx="11"/>' +
    veces(3, i => '<rect class="e-a e-rodaja" style="animation-delay:' + i * .55 + 's" x="' + (104 - i * 17) + '" y="100" width="11" height="22" rx="5"/>') +
    '<g class="e-cuchillo"><path class="e-t" d="M58 78h64v18c-34 0 -56 -4 -64 -18z"/><rect class="e-g2" x="120" y="76" width="42" height="12" rx="6"/></g>' + MESA,
  sarten:'<g>' + veces(4, i => '<g class="e-salta" style="animation-delay:' + i * .09 + 's">' + trozo(76 + i * 20, 104, i % 2 ? 'e-a2' : 'e-a') + '</g>') + '</g>' +
    '<g class="e-agita"><path class="e-t" d="M48 108h104l-7 16a10 10 0 0 1 -9 6H64a10 10 0 0 1 -9 -6z"/><rect class="e-g2" x="150" y="106" width="62" height="9" rx="4.5"/></g>' +
    vapor([78, 102, 126], 74) + MESA,
  olla:'<g>' + veces(4, i => '<circle class="e-agua e-burbuja" style="animation-delay:' + -i * .45 + 's" cx="' + (92 + i * 19) + '" cy="74" r="' + (4 + i % 2 * 2) + '"/>') + '</g>' +
    vapor([98, 122, 146], 52) + '<path class="e-t" d="M72 74h96v44a12 12 0 0 1 -12 12H84a12 12 0 0 1 -12 -12z"/>' +
    '<rect class="e-g2" x="56" y="84" width="16" height="9" rx="4.5"/><rect class="e-g2" x="168" y="84" width="16" height="9" rx="4.5"/>' + MESA,
  airfryer:'<rect class="e-t" x="76" y="18" width="88" height="118" rx="22"/><circle class="e-f" cx="120" cy="40" r="11"/><path class="e-la e-aguja" d="M120 40V32"/>' +
    '<rect class="e-f" x="88" y="62" width="64" height="54" rx="10"/>' + trozo(106, 104) + trozo(122, 105, 'e-a2') + trozo(137, 103) + trozo(114, 93, 'e-a2') + trozo(130, 92) +
    '<g class="e-aire"><path class="e-la" d="M98 80c6 -9 14 9 22 0s16 9 22 0"/></g><g class="e-aire" style="animation-delay:-.8s"><path class="e-la" d="M98 72c6 -9 14 9 22 0s16 9 22 0"/></g>' +
    '<rect class="e-g2" x="106" y="121" width="28" height="8" rx="4"/>' + MESA,
  horno:'<rect class="e-t" x="58" y="20" width="124" height="116" rx="12"/>' + veces(4, i => '<circle class="e-f" cx="' + (84 + i * 24) + '" cy="35" r="4.5"/>') +
    '<rect class="e-f" x="72" y="50" width="96" height="70" rx="8"/>' + veces(3, i => '<path class="e-la e-vapor" style="animation-delay:' + -i * .7 + 's" d="M' + (96 + i * 24) + ' 84c-6 -7 6 -12 0 -20"/>') +
    trozo(98, 99) + trozo(120, 99, 'e-a2') + trozo(142, 99) + '<path class="e-l" d="M80 108H160"/>' + MESA,
  micro:'<rect class="e-t" x="46" y="44" width="148" height="92" rx="12"/><rect class="e-f" x="58" y="56" width="96" height="68" rx="8"/>' +
    '<g class="e-la">' + veces(3, i => '<path class="e-onda" style="animation-delay:' + -i * .3 + 's" d="M' + (82 + i * 24) + ' 66v14"/>') + '</g>' +
    '<path class="e-l" d="M76 114H136"/><g class="e-gira">' + trozo(94, 103) + trozo(118, 103, 'e-a2') + '</g>' +
    veces(3, i => '<circle class="e-f" cx="174" cy="' + (70 + i * 18) + '" r="5"/>') + MESA,
  tostar:'<g class="e-pan"><path class="e-pan-c" d="M88 60a12 12 0 0 1 12 -12h16a12 12 0 0 1 8 20v34H92V68a12 12 0 0 1 -4 -8z"/></g><g class="e-pan" style="animation-delay:.08s"><path class="e-pan-c" d="M126 60a12 12 0 0 1 12 -12h12a12 12 0 0 1 8 20v34H130V68a12 12 0 0 1 -4 -8z"/></g>' +
    '<rect class="e-t" x="66" y="82" width="112" height="52" rx="16"/><rect class="e-g2" x="178" y="96" width="12" height="9" rx="4"/>' + vapor([98, 144], 40) + MESA,
  mezclar:'<g class="e-cuchara"><path class="e-lg" d="M122 92L150 22"/></g>' + '<g class="e-mece">' + trozo(96, 80) + trozo(118, 77, 'e-a2') + trozo(142, 80) + '</g>' +
    '<path class="e-t" d="M66 82h108c0 32 -20 50 -54 50s-54 -18 -54 -50z"/>' + MESA,
  alinar:'<g class="e-salero"><rect class="e-t" x="104" y="16" width="30" height="38" rx="8"/><rect class="e-g2" x="104" y="46" width="30" height="13" rx="4"/></g>' +
    veces(6, i => '<circle class="e-grano" style="animation-delay:' + -i * .22 + 's" cx="' + (100 + i * 8) + '" cy="68" r="2.4"/>') +
    trozo(98, 114) + trozo(118, 113, 'e-a2') + trozo(138, 114) + trozo(108, 104, 'e-a2') + trozo(128, 103) + '<path class="e-t" d="M58 118h124c-6 10 -16 14 -30 14H88c-14 0 -24 -4 -30 -14z"/>' + MESA,
  reposar:trozo(84, 114) + trozo(104, 113, 'e-a2') + trozo(94, 104) + vapor([82, 104], 90) + '<path class="e-t" d="M48 118h92c-5 10 -12 14 -22 14H70c-10 0 -17 -4 -22 -14z"/>' +
    '<circle class="e-t" cx="178" cy="66" r="28"/><circle class="e-f" cx="178" cy="66" r="21"/><path class="e-la e-reloj" d="M178 66V51"/>' + MESA,
  servir:veces(5, i => '<g class="e-cae" style="animation-delay:' + i * .16 + 's">' + trozo([98, 118, 138, 108, 128][i], [112, 111, 112, 101, 100][i], i % 2 ? 'e-a2' : 'e-a') + '</g>') +
    vapor([104, 132], 88) + '<path class="e-t" d="M54 116h132c-6 11 -17 16 -32 16H86c-15 0 -26 -5 -32 -16z"/>' + MESA,
  carro:veces(5, i => '<g class="e-cae una" style="animation-delay:' + i * .13 + 's">' + trozo([98, 118, 138, 108, 129][i], [70, 69, 70, 59, 58][i], i % 2 ? 'e-a2' : 'e-a') + '</g>') +
    '<path class="e-lg" d="M52 46h16l16 66h72"/><path class="e-t" d="M74 72h94l-11 34H83z"/><circle class="e-g2" cx="94" cy="126" r="9"/><circle class="e-g2" cx="146" cy="126" r="9"/>' + MESA
};
function escenaHTML(nombre){
  return ESCENAS[nombre] ? '<svg class="escena" viewBox="0 0 240 142" aria-hidden="true" focusable="false">' + ESCENAS[nombre] + '</svg>' : '';
}
window.escenaDePaso = escenaDePaso;
window.escenaHTML = escenaHTML;
window.NOMBRES_ESCENAS = Object.keys(ESCENAS);
})();
