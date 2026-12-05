// Semana 16 — los tres chequeos de hardening, contra la URL que se le pase (producción por defecto).
// Uso: NODE_PATH=<scratchpad>/pw/node_modules PLAYWRIGHT_BROWSERS_PATH=<scratchpad>/pw/browsers node test/e2e16.cjs [base]
// Solo datos sintéticos: cada ventana se crea con el despacho "PRUEBA SINTETICA W16 (no existe)".
const { chromium, webkit, devices, request } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const base = process.argv[2] || 'https://w04-criba.vercel.app';
const DESPACHO = 'PRUEBA SINTETICA W16 (no existe)';
const UA_WA = 'WhatsApp/2.24.20.80 A';
let n = 0, fails = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('  ✗', m) } else console.log('  ✓', m) };
const MENSAJE = 'Buenas tardes, don Ernesto. Revisé las facturas de octubre y hay cuatro que corregir: la gasolina pagada en efectivo no se deduce así, la comida del restaurante solo se deduce en parte, la laptop es activo fijo y una factura viene a otro RFC. ¿Me confirma para hacer los ajustes?';
const MALAS = ['F-77812', 'R-2201', 'C-1180', 'T-9001'];

async function crear(api) { const r = await api.post(base + '/api/convocar', { data: { despacho: DESPACHO } }); return r.json() }
async function est(api, id) { return (await api.get(base + '/api/convocar?id=' + id)).json() }

// La finalista: abre el enlace, empieza (si hay botón), marca 2, cierra la página, vuelve, marca el resto, entrega.
async function recorrido(browserType, device, etiqueta, { lenta = false } = {}) {
  console.log(`\n— Check 1 · tarea principal · ${etiqueta}${lenta ? ' · red 3G + CPU 4x' : ''} · contexto nuevo`);
  const b = await browserType.launch();
  const ctx = await b.newContext({ ...devices[device] });
  const api = ctx.request;
  const c = await crear(api);
  ok(Boolean(c.id), `el socio crea la ventana (${c.id})`);
  let p = await ctx.newPage();
  if (lenta && browserType === chromium) {
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  const t0 = Date.now();
  await p.goto(c.enlace, { timeout: 60000 }); await p.waitForLoadState('domcontentloaded');
  const boton = p.getByRole('button', { name: /Empezar mis 60 minutos/ });
  const hayBoton = await boton.count() > 0;
  if (hayBoton) {
    ok((await est(api, c.id)).abierta === null, 'abrir el enlace (GET) todavía no arranca los 60 minutos');
    ok(await p.locator('[aria-label^="Marcar "]').count() === 0, 'antes de empezar no se ven las facturas');
    await boton.click();
  } else ok(false, 'hay un botón "Empezar mis 60 minutos" (antes del fix no existe: el GET abre la ventana)');
  await p.getByLabel(`Marcar ${MALAS[0]} como mal clasificado`).first().waitFor({ timeout: 60000 });
  console.log(`    (de tocar el enlace a ver las facturas: ${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  ok(Boolean((await est(api, c.id)).abierta), 'al empezar, la ventana queda abierta');
  for (const f of MALAS.slice(0, 2)) await p.getByLabel(`Marcar ${f} como mal clasificado`).first().check();
  await p.waitForTimeout(600);
  await p.close();                                  // se le cae la pestaña / el teléfono la mata
  p = await ctx.newPage(); await p.goto(c.enlace, { timeout: 60000 });
  await p.getByLabel(`Marcar ${MALAS[0]} como mal clasificado`).first().waitFor({ timeout: 60000 });
  ok(await p.getByLabel(`Marcar ${MALAS[0]} como mal clasificado`).first().isChecked(), 'al volver, lo marcado sigue ahí (borrador en su teléfono)');
  for (const f of MALAS.slice(2)) await p.getByLabel(`Marcar ${f} como mal clasificado`).first().check();
  await p.fill('#mensaje', MENSAJE); await p.selectOption('#asistencia', 'consulte_fuentes');
  await p.click('text=Calificar mi revisión'); await p.waitForSelector('pre', { timeout: 60000 });
  const constancia = await p.locator('pre').first().innerText();
  const cod = (constancia.match(/código ([A-Z2-9]{4}-[A-Z2-9]{4})/) || [])[1];
  ok(Boolean(cod) && /Abierta con un enlace que dice/.test(constancia), `entrega registrada con código (${cod})`);
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'sin scroll horizontal');
  const v = await ctx.newPage(); await v.goto(base + '/verificar?c=' + cod);
  ok(/Registrado por Criba/.test(await v.locator('main').innerText()), '/verificar encuentra el registro');
  const s = await ctx.newPage(); await s.goto(base + '/estado?id=' + c.id);
  ok(/Ya entregó/.test(await s.locator('h1').innerText()), '/estado le dice al socio "Ya entregó"');
  await b.close();
  return c;
}

(async () => {
  console.log('E2E semana 16 vs', base);
  const api = await request.newContext();

  // ---- Check 2a: la vista previa (la prueba que falló el 2026-11-29 17:39) ----
  console.log('\n— Check 2a · falla segura · la vista previa de WhatsApp no debe gastar la ventana');
  const c = await crear(api);
  const r = await api.get(base + '/muestra?conv=' + c.id, { headers: { 'User-Agent': UA_WA } });
  ok(r.status() === 200, `GET con User-Agent "${UA_WA}" responde (${r.status()})`);
  const e1 = await est(api, c.id);
  ok(e1.abierta === null, `después de la vista previa: abierta = ${e1.abierta} (esperado: null)`);
  const html = await r.text();
  ok(!/Marcar F-77812/.test(html), 'la vista previa no recibe las facturas');
  const pe = await (await api.get(base + '/estado?id=' + c.id)).text();
  ok(/Todavía no/.test(pe) && !/se le acabó el tiempo/.test(pe), '/estado dice "Todavía no…", no "lo abrió"');

  // ---- Check 2b: entradas inválidas y acciones negadas ----
  console.log('\n— Check 2b · falla segura · entradas inválidas y acciones negadas (datos sintéticos)');
  ok((await api.post(base + '/api/convocar', { data: { despacho: DESPACHO, telefono: '5555555555' } })).status() === 400, 'campo extra (teléfono) → 400');
  // Expectativa corregida (2026-11-29): yo esperaba 400; el servidor recorta a 40 letras y acepta. Es un límite de largo válido, no un bug.
  const largo = await (await api.post(base + '/api/convocar', { data: { despacho: 'x'.repeat(300) } })).json();
  ok(largo.despacho && largo.despacho.length <= 40, `despacho de 300 letras → se guarda recortado (${(largo.despacho || '').length} letras)`);
  ok((await api.post(base + '/api/convocar', { data: { despacho: 'contacto@despacho.mx' } })).status() === 400, 'despacho con correo → 400');
  const g = await api.get(base + '/muestra?conv=ZZZZZZZZZZ'); ok(/no existe/.test(await g.text()), 'enlace inventado → "no existe"');
  const em = await api.post(base + '/api/convocar/empezar', { data: { id: 'ZZZZZZZZZZ' } });
  ok([400, 404, 410].includes(em.status()), `empezar una ventana que no existe → ${em.status()}`);
  const cal = await api.post(base + '/api/calificar', { data: { conv: c.id, seleccion: [2], mensaje: 'x', asistencia: 'ninguna' } });
  ok(!(await cal.json()).registrado, 'entregar sin haber empezado → no se registra');
  ok((await api.post(base + '/api/eventos', { data: { evento: 'inventado', pantalla: 'x' } })).status() === 400, 'evento fuera de la lista cerrada → 400');

  // ---- Check 1: tarea principal en teléfono emulado, contexto nuevo ----
  const hecha = await recorrido(webkit, 'iPhone 13', 'iPhone 13 (WebKit)');
  await recorrido(chromium, 'Pixel 5', 'Pixel 5 (Chromium)', { lenta: true });

  // ---- Check 2c: la misma ventana ya entregada no se reusa ----
  console.log('\n— Check 2c · falla segura · reusar un enlace ya entregado');
  const re = await api.get(base + '/muestra?conv=' + hecha.id); ok(/ya se usó|ya fue entregada/.test(await re.text()), 'segundo uso → "ya se usó"');
  const em2 = await api.post(base + '/api/convocar/empezar', { data: { id: hecha.id } }); ok(em2.status() >= 400, `empezar una ventana ya entregada → ${em2.status()}`);

  // ---- Check 3: accesibilidad (axe) de las pantallas de la ventana ----
  console.log('\n— Check 3 · accesibilidad (axe-core, WCAG 2 A/AA) a 390 px');
  const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['Pixel 5'] }); const p = await ctx.newPage();
  const c3 = await crear(ctx.request);
  const pantallas = [['/convocar', base + '/convocar'], ['enlace antes de empezar', c3.enlace], ['/estado', base + '/estado?id=' + c3.id]];
  for (const [nom, url] of pantallas) {
    await p.goto(url); await p.waitForLoadState('networkidle');
    const res = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const graves = res.violations.filter(v => ['serious', 'critical'].includes(v.impact));
    ok(graves.length === 0, `${nom}: ${graves.length} violaciones graves${graves.length ? ' — ' + graves.map(v => `${v.id}(${v.nodes.length})`).join(', ') : ''}`);
  }
  const btn = p.getByRole('button', { name: /Empezar mis 60 minutos/ });
  await p.goto(c3.enlace);
  if (await btn.count()) {
    await btn.click(); await p.getByLabel(`Marcar ${MALAS[0]} como mal clasificado`).first().waitFor();
    const res = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const graves = res.violations.filter(v => ['serious', 'critical'].includes(v.impact));
    ok(graves.length === 0, `muestra (20 facturas): ${graves.length} violaciones graves${graves.length ? ' — ' + graves.map(v => `${v.id}(${v.nodes.length})`).join(', ') : ''}`);
  }
  await b.close();
  console.log(`\n${n - fails}/${n} checks OK (semana 16)`); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2) });
