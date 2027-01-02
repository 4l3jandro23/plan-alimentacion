const fs = require('fs');
const path = require('path');
const { test, expect, RAIZ, MIERCOLES, vigilar, recorrerPestanas, instalada, GitHubFalso } = require('./ayudas');

const PESTANAS = ['hoy', 'menu', 'recetas', 'compra', 'mas'];

/* La compra como texto, con ✓ en lo cogido y en orden alfabético. */
const compra = page => page.evaluate(() =>
  (JSON.parse(localStorage.getItem('planAlimentacionCompra')) || []).map(i => (i.done ? '✓ ' : '') + i.txt).sort());

async function anadir(page, texto){
  await page.locator('#tabnav button').nth(3).click();
  await page.locator('#addItem').fill(texto);
  await page.locator('#tab-compra [onclick="addManual()"]').click();
}
const coger = (page, texto) => page.evaluate(t => toggleItem(loadCompra().find(i => i.txt === t).id), texto);

test.beforeEach(async ({ context }) => { await context.clock.setFixedTime(MIERCOLES); });

for(const [nombre, fecha] of [['un miércoles', MIERCOLES], ['un domingo', '2027-01-17T17:30:00+01:00'], ['un festivo', '2027-01-06T10:00:00+01:00']]){
  test('abre sin errores ' + nombre, async ({ context, page, servidor }) => {
    await context.clock.setFixedTime(fecha);
    const fallos = vigilar(page);
    await page.goto(servidor.url);
    await recorrerPestanas(page, PESTANAS);
    expect(fallos).toEqual([]);
  });
}

test('funciona sin conexión', async ({ context, page, servidor }) => {
  await page.goto(servidor.url);
  await instalada(page);
  await page.close();
  await servidor.apagar();

  const sinRed = await context.newPage();
  const fallos = vigilar(sinRed);
  await sinRed.goto(servidor.url);
  await recorrerPestanas(sinRed, PESTANAS);
  await anadir(sinRed, 'Manzanas');
  await expect(sinRed.locator('#compraLista')).toContainText('Manzanas');
  expect(await compra(sinRed)).toEqual(['Manzanas']);

  const fotos = fs.readdirSync(path.join(RAIZ, 'fotos'));
  const faltan = await sinRed.evaluate(async lista => {
    const mal = [];
    for(const f of lista) await fetch('./fotos/' + f).then(r => { if(!r.ok) mal.push(f); }, () => mal.push(f));
    return mal;
  }, fotos);
  expect(faltan, 'Fotos que no se ven sin conexión').toEqual([]);
  expect(fallos).toEqual([]);
});

test('no pierde la compra ni las favoritas al cerrar y abrir', async ({ context, page, servidor }) => {
  await page.goto(servidor.url);
  await anadir(page, 'Manzanas, arroz y tomates');
  await coger(page, 'Arroz');
  await page.locator('#tabnav button').nth(2).click();
  await page.locator('#tab-recetas [onclick^="toggleFavPlato("]:visible').first().click();
  const favoritas = await page.evaluate(() => localStorage.getItem('planAlimentacionFavPlatos'));
  expect(JSON.parse(favoritas)).toHaveLength(1);
  await page.close();

  const otra = await context.newPage();
  await otra.goto(servidor.url);
  expect(await compra(otra)).toEqual(['Manzanas', 'Tomates', '✓ Arroz']);
  expect(await otra.evaluate(() => localStorage.getItem('planAlimentacionFavPlatos'))).toBe(favoritas);
  await otra.locator('#tabnav button').nth(3).click();
  await expect(otra.locator('#compraLista')).toContainText('Manzanas');
});

test('la compra del menú es de lunes a viernes, y el finde solo si se pide', async ({ context, page, servidor }) => {
  await context.clock.setFixedTime('2027-01-10T11:00:00+01:00');   // domingo: la semana que viene entera
  await page.goto(servidor.url);
  const dias = conFinde => page.evaluate(c => frescoDeSemana(c).items.map(i => i.nota).join(' '), conFinde);
  expect(await dias(false)).not.toMatch(/sáb|dom/);
  expect(await dias(true)).toMatch(/sáb|dom|todos los días/);
  await page.locator('#tabnav button').nth(3).click();
  await expect(page.locator('#compraLista')).toContainText('de lunes a viernes');
  const sin = await page.evaluate(() => cuentaCompra(frescoDeSemana().items).total);
  const con = await page.evaluate(() => cuentaCompra(frescoDeSemana(true).items).total);
  expect(sin).toBeLessThan(con);
  await page.locator('#compraLista .super-btn').click();
  expect((await compra(page)).length).toBeGreaterThan(5);
});

test('avisa antes de una fiesta de que los súpers cierran', async ({ context, page, servidor }) => {
  await context.clock.setFixedTime('2027-01-05T18:00:00+01:00');
  await page.goto(servidor.url);
  await page.locator('#tabnav button').nth(3).click();
  await expect(page.locator('#compraFiesta')).toContainText('Mañana es fiesta');
  await context.clock.setFixedTime(MIERCOLES);
  await page.reload();
  await page.locator('#tabnav button').nth(3).click();
  await expect(page.locator('#compraFiesta')).toBeHidden();
});

test('la compra enseña lo que va a costar', async ({ page, servidor }) => {
  await page.goto(servidor.url);
  await anadir(page, 'Atún, 2 botes de garbanzos y salmón');
  const coste = page.locator('#compraCab .cab-coste');
  const total = () => page.evaluate(() => cuentaCompra(loadCompra().filter(i => !i.done)).total);
  const uno = await page.evaluate(() => precioDe('garbanzos').p);
  expect(await page.evaluate(() => precioDe('2 botes de garbanzos').p)).toBe(uno * 2);
  const antes = await total();
  await expect(coste).toContainText('~' + Math.round(antes) + ' €');
  await coger(page, 'Salmón');
  expect(await total()).toBeLessThan(antes);
  await expect(coste).toContainText('~' + Math.round(await total()) + ' €');
});

test('esconde lo que casi no se usa y con «Todo» vuelve', async ({ page, servidor }) => {
  await page.goto(servidor.url);
  await page.locator('#tabnav button').nth(4).click();
  const escondidos = page.locator('.tabpanel.active .poco-uso');
  expect(await escondidos.count()).toBeGreaterThan(0);
  for(const e of await escondidos.all()) await expect(e).toBeHidden();
  await page.evaluate(() => setVerTodo(true));
  await page.reload();
  await page.locator('#tabnav button').nth(4).click();
  await expect(escondidos.first()).toBeVisible();
});

test('no pierde datos al llegar una versión nueva', async ({ context, page, servidor }) => {
  await page.goto(servidor.url);
  await instalada(page);
  await anadir(page, 'Manzanas');
  await page.close();

  servidor.version = '-nueva';
  const otra = await context.newPage();
  await expect(async () => {
    await otra.goto(servidor.url);
    await expect.poll(() => otra.evaluate(async () => (await caches.keys()).join()), { timeout: 5000 }).toMatch(/^[^,]+-nueva$/);
  }).toPass({ timeout: 40000 });
  /* Al ponerse la versión nueva la app se recarga sola, y puede pillar a la lectura
     a medias: se abre otra vez y se mira con la nueva ya puesta. */
  await expect(async () => {
    await otra.goto(servidor.url);
    expect(await compra(otra)).toEqual(['Manzanas']);
  }).toPass({ timeout: 15000 });
});

test('la copia se descarga y se restaura entera', async ({ browser, page, servidor }) => {
  await page.goto(servidor.url);
  await anadir(page, 'Manzanas y arroz');
  /* Sin recargar, para que la app no intente usar este token inventado. */
  await page.evaluate(() => localStorage.setItem('planAlimentacionGhToken', 'token-inventado'));
  const descarga = page.waitForEvent('download');
  await page.evaluate(() => exportBackup());
  const archivo = await (await descarga).path();
  expect(fs.readFileSync(archivo, 'utf8')).not.toContain('token-inventado');

  const nuevo = await browser.newContext();
  await nuevo.clock.setFixedTime('2027-01-13T18:05:00+01:00');
  const otra = await nuevo.newPage();
  await otra.goto(servidor.url);
  /* Restaurar suma: lo que ya hay en este dispositivo se queda. */
  await anadir(otra, 'Tomates');
  await otra.locator('#backupFileInput').setInputFiles({ name:'copia.json', mimeType:'application/json', buffer: fs.readFileSync(archivo) });
  await expect.poll(() => compra(otra)).toEqual(['Arroz', 'Manzanas', 'Tomates']);
  await nuevo.close();
});

test('móvil y ordenador juntan sus datos sin perder nada', async ({ browser, servidor }) => {
  const github = new GitHubFalso();
  const abrir = async hora => {
    /* Sin service worker: así todas las llamadas a GitHub pasan por el de mentira. */
    const c = await browser.newContext({ serviceWorkers:'block' });
    await c.clock.setFixedTime(hora);
    await github.conectar(c);
    const p = await c.newPage();
    await p.goto(servidor.url);
    return p;
  };
  const conectar = async p => {
    await p.evaluate(() => conectarSync('token-inventado'));
    expect(await p.evaluate(() => localStorage.getItem('planAlimentacionSyncError'))).toBe('');
  };
  const movil = await abrir(MIERCOLES), pc = await abrir('2027-01-13T18:01:00+01:00');
  await anadir(movil, 'Manzanas');
  await anadir(pc, 'Tomates');

  await conectar(movil);
  await conectar(pc);
  await movil.evaluate(() => sincronizarAhora());
  for(const p of [movil, pc]) expect(await compra(p)).toEqual(['Manzanas', 'Tomates']);

  /* Quitar en uno también cuenta: no reaparece al abrir el otro. */
  await movil.context().clock.setFixedTime('2027-01-13T18:05:00+01:00');
  await movil.evaluate(() => { borrarItem(loadCompra().find(i => i.txt === 'Manzanas').id); return sincronizarAhora(); });
  await pc.evaluate(() => sincronizarAhora());
  await movil.evaluate(() => sincronizarAhora());
  for(const p of [movil, pc]) expect(await compra(p)).toEqual(['Tomates']);
  await movil.context().close();
  await pc.context().close();
});

test('las animaciones no dejan nada a medias', async ({ page, servidor }) => {
  const fallos = vigilar(page);
  await page.goto(servidor.url);
  await page.locator('#tabnav button').nth(2).click();
  const foto = page.locator('#recGrid .rec-top img.foto').first();
  await foto.click();
  await expect(page.locator('#fichaScroll .ficha-dibujo .dibujo')).toBeVisible();
  await expect(page.locator('.foto-vuela')).toHaveCount(0);
  await page.locator('.ficha-x').click();
  await expect(page.locator('#fichaBack')).toBeHidden();
  await expect(page.locator('.foto-vuela')).toHaveCount(0);
  await expect(foto).toBeVisible();

  /* Y la ficha se cierra arrastrándola hacia abajo, y vuelve a abrirse en su sitio. */
  await foto.click();
  await expect(page.locator('.foto-vuela')).toHaveCount(0);
  const cab = await page.locator('.ficha-top').boundingBox();
  await page.mouse.move(cab.x + 150, cab.y + 20);
  await page.mouse.down();
  await page.mouse.move(cab.x + 150, cab.y + 220, { steps:5 });
  await page.mouse.up();
  await expect(page.locator('#fichaBack')).toBeHidden();
  await foto.click();
  await expect(page.locator('#fichaScroll .ficha-dibujo .dibujo')).toBeVisible();
  expect(await page.locator('.ficha').evaluate(e => e.style.transform)).toBe('');
  expect(fallos).toEqual([]);
});

test('con «Reducir movimiento» no se anima nada', async ({ page, servidor }) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto(servidor.url);
  await page.locator('#tabnav button').nth(2).click();
  await page.locator('#recGrid .rec-top img.foto').first().click();
  expect(await page.locator('.foto-vuela, .chispas').count()).toBe(0);
  await expect(page.locator('#fichaScroll .ficha-dibujo .dibujo')).toBeVisible();
});
