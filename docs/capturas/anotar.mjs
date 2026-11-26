// Capturas para el README y el caso de estudio de Lupa Mayorista.
// - anotadas: recorte con zoom de una zona, agrandado, con etiquetas numeradas a la derecha;
// - planas: la pantalla tal cual, con marco, para las portadas.
// Uso, con la app corriendo (npm run dev): BASE_URL=http://localhost:5190 node anotar.mjs [carpeta-salida] [nombre]
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://localhost:5190';
const OUT = process.argv[2] ?? '.';
const SOLO = process.argv[3];
mkdirSync(OUT, { recursive: true });

const ESCRITORIO = { width: 1180, height: 900 };
const CELULAR = { width: 390, height: 844 };
const MEDIO = { width: 820, height: 900 };

const espera = (ms) => (page) => page.waitForTimeout(ms);
const tocar = (texto, n = 0) => (page) => page.getByRole('button', { name: texto, exact: true }).nth(n).click();
const ir = (id) => (page) => page.evaluate((id) => document.getElementById(id).scrollIntoView({ block: 'start' }), id);
const pasos = (...fs) => async (page) => { for (const f of fs) { await f(page); await page.waitForTimeout(250); } };
const armarCarrito = pasos(tocar('Agregar', 0), tocar('Agregar', 0), tocar('Agregar', 1), tocar('Agregar', 3), tocar('Ver total final'));

const CAPTURAS = [
  // Portadas
  { nombre: '00-portada', plana: true },
  { nombre: '00-celular', plana: true, viewport: CELULAR },
  { nombre: '00-panel', plana: true, ruta: '#panel' },
  { nombre: '00-carrito', plana: true, accion: armarCarrito },

  // 1. Producto
  {
    nombre: 'p01-promesa', viewport: MEDIO,
    zona: [{ s: 'main section', n: 0 }], margen: 0,
    notas: [
      { s: 'main h1', label: 'La promesa en una frase: el precio final, antes de comprar' },
      { t: 'Ideal para compras grandes', label: 'Para quién: compras en cantidad para eventos y mudanzas' },
      { t: 'Ver productos', exacto: true, en: 'abajo', label: 'Una sola acción principal: empezar a mirar productos' },
    ],
  },
  {
    nombre: 'p02-ocasiones', viewport: MEDIO,
    accion: pasos(ir('planes'), tocar('¿Te mudás?')),
    zona: [{ s: '#planes' }], margen: 0, alto: 900,
    notas: [
      { t: '¿Te mudás?', exacto: true, label: 'Se entra por la ocasión, no por el producto suelto' },
      { t: 'Armá la deco de tu casa nueva', label: 'Cada ocasión trae su lista de ideas' },
      { t: 'Tené en cuenta', label: 'Los límites de la aduana aparecen antes de comprar, no después' },
    ],
  },
  {
    nombre: 'p03-envio-gratis', accion: armarCarrito,
    zona: [{ s: 'aside section', n: 0 }], margen: 8, alto: 470,
    notas: [
      { t: 'envío gratis de Temu', label: 'La oportunidad comercial: llegar al envío gratis de cada tienda' },
      { t: 'Paquete Temu', exacto: true, label: 'Cada tienda viaja en su propio paquete, con su total' },
      { s: 'aside section li', n: 0, en: 'centro', label: 'Cantidades y precio por unidad en la misma fila' },
    ],
  },

  // 2. Diseño
  {
    nombre: 'd01-header', viewport: CELULAR,
    zona: [{ s: 'header' }, { s: '[aria-label="País"]' }], margen: 0, alto: 170,
    notas: [
      { s: '[aria-label="País"]', en: 'abajo', label: 'Selector de país siempre visible en la barra violeta' },
      { s: 'header input', label: 'Buscador al centro, como en cualquier tienda que la gente ya conoce' },
      { s: 'header nav', en: 'abajo', label: 'Rubros a un toque, sin menús escondidos' },
    ],
  },
  {
    nombre: 'd02-tarjetas', viewport: MEDIO, accion: ir('catalogo'),
    zona: [{ s: '#catalogo article', n: 0 }, { s: '#catalogo article', n: 1 }], margen: 12,
    notas: [
      { s: '#catalogo article p.text-xl', n: 0, label: 'El precio final es lo más grande de la tarjeta' },
      { t: 'Final con impuestos', n: 0, label: 'Y debajo, de dónde sale: el precio en la tienda en dólares' },
      { t: '24 × 15 × 18 cm', label: 'La medida real, para que nada llegue en miniatura' },
      { s: '#catalogo article button.mt-auto', n: 1, en: 'abajo', label: 'Un solo botón por tarjeta, en violeta' },
    ],
  },
  {
    nombre: 'd03-reglas', viewport: MEDIO, accion: ir('reglas'),
    zona: [{ s: '#reglas' }], margen: 0, alto: 560,
    notas: [
      { s: '#reglas p.text-3xl', n: 0, label: 'Las reglas de aduana, resumidas en cuatro números grandes' },
      { s: '#reglas p.text-3xl', n: 3, label: 'Cada número con una línea que explica cuándo aplica' },
      { t: 'Ver todas las reglas y qué revisar', en: 'abajo', label: 'El detalle con fuentes queda a un toque, para quien lo quiera' },
    ],
  },

  // 3. Programación
  {
    nombre: 'f01-desglose', accion: armarCarrito,
    zona: [{ s: 'aside dl', n: 0 }, { s: 'aside section ul', n: 1 }], margen: 10,
    notas: [
      { t: 'IVA', exacto: true, n: 0, label: 'El motor separa IVA, aranceles y percepción' },
      { t: 'Percepción', exacto: true, n: 0, label: 'La percepción va en pesos: se calcula sobre lo pagado con tarjeta' },
      { t: 'pago a cuenta', label: 'Los avisos salen de las reglas del país activo' },
    ],
  },
  {
    nombre: 'f02-paises', accion: pasos(tocar('CL'), ir('reglas')),
    zona: [{ s: '#reglas' }], margen: 0, alto: 400,
    notas: [
      { t: 'Las reglas del juego en Chile', label: 'Cambiar de país recalcula todo con otra moneda y otras reglas' },
      { t: 'USD 500', exacto: true, label: 'Chile: umbral de USD 500 y sin percepción' },
      { t: '950', exacto: true, label: 'Sin percepción, la cuarta tarjeta muestra el tipo de cambio' },
    ],
  },

  // 4. Datos
  {
    nombre: 'da01-kpis', ruta: '#panel', viewport: MEDIO,
    zona: [{ s: 'div.tarjeta', n: 0 }, { s: 'div.tarjeta', n: 5 }], margen: 12,
    notas: [
      { t: 'Adopción', exacto: true, en: 'abajo', label: 'Adopción: quién arma un carrito' },
      { t: 'Conversión', exacto: true, en: 'abajo', label: 'Conversión: del carrito a la tienda' },
      { t: 'Satisfacción', exacto: true, en: 'abajo', label: 'Satisfacción: encuesta de un toque' },
    ],
  },
  {
    nombre: 'da02-embudo', ruta: '#panel', viewport: MEDIO,
    zona: [{ s: 'section', n: 0 }], margen: 8,
    notas: [
      { t: 'Calcularon', exacto: true, label: 'Cada paso del embudo es un evento con visitante anónimo' },
      { t: 'Armaron carrito', exacto: true, label: 'El porcentaje compara contra el paso anterior' },
      { t: 'Fueron a la tienda', exacto: true, alerta: true, label: 'La mayor caída: ir y volver a la tienda. Es la próxima mejora' },
    ],
  },
  {
    nombre: 'da03-modos', ruta: '#panel', viewport: CELULAR,
    zona: [{ t: 'Volver a Lupa' }, { t: 'Datos ficticios generados' }], margen: 12,
    notas: [
      { t: 'Demostración', exacto: true, en: 'abajo', label: 'Modo demostración con datos ficticios y reproducibles' },
      { t: 'Datos reales', label: 'Con tráfico real, el mismo panel lee los eventos guardados' },
    ],
  },
];

function locator(page, nota) {
  const loc = nota.s ? page.locator(nota.s) : page.getByText(nota.t, { exact: Boolean(nota.exacto) });
  return nota.n === -1 ? loc.last() : loc.nth(nota.n ?? 0);
}

async function rect(page, nota) {
  const loc = locator(page, nota);
  const visible = await loc.isVisible().catch(() => false);
  if (!visible) return null;
  return loc.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
  });
}

const ANCHO_IMAGEN = 640;
const ANCHO_ETIQUETA = 360;
// Marco con la paleta del portfolio; etiquetas en el violeta de Lupa (ámbar = para mejorar).
const FONDO = 'linear-gradient(135deg,#F5F3FF,#E0F2FE)';
const SOMBRA = '0 20px 50px rgba(124,58,237,.22),0 0 0 1px rgba(192,132,252,.35)';

async function enMarco(browser, png, ancho, alto, notas, file) {
  const k = Math.min(1.6, ANCHO_IMAGEN / ancho);
  const pad = 40;
  const imgW = ancho * k;
  const imgH = alto * k;
  const lx = pad + imgW + 70;
  const W = Math.ceil(notas.length ? lx + ANCHO_ETIQUETA + pad : pad * 2 + imgW);
  // Cada nota marca su elemento con un recuadro; la flecha llega al borde de la imagen, a la altura
  // del recuadro, así nunca cruza por encima del contenido.
  const pts = notas.map((n) => {
    const bx = pad + Math.max(0, n.cx - 4) * k;
    const by = pad + Math.max(0, n.cy - 4) * k;
    const bw = (Math.min(ancho, n.cx + n.w + 4) - Math.max(0, n.cx - 4)) * k;
    const bh = (Math.min(alto, n.cy + n.h + 4) - Math.max(0, n.cy - 4)) * k;
    return { label: n.label, color: n.alerta ? '#F59E0B' : '#6A2C8E', bx, by, bw, bh, tx: pad + imgW + 6, ty: by + bh / 2 };
  });
  pts.sort((a, b) => a.ty - b.ty).forEach((p, i) => (p.i = i + 1));
  console.log(pts.map((p) => `    ${p.i}. ${p.label}`).join('\n'));
  const page = await browser.newPage({ viewport: { width: W, height: 400 }, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><html><head><style>
    body{margin:0;width:${W}px;background:${FONDO};font-family:Inter,system-ui,sans-serif;position:relative}
    img{position:absolute;left:${pad}px;top:${pad}px;width:${imgW}px;border-radius:18px;box-shadow:${SOMBRA}}
    .tag{position:absolute;left:${lx}px;width:${ANCHO_ETIQUETA}px;box-sizing:border-box;display:flex;align-items:flex-start;gap:12px;padding:14px 18px;border-radius:20px;color:#fff;font-weight:600;font-size:22px;line-height:1.3;box-shadow:0 8px 20px rgba(15,23,42,.18)}
    .n{flex:none;width:32px;height:32px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:18px;font-weight:800}
    svg{position:absolute;left:0;top:0;overflow:visible}
  </style></head><body>
    <img src="data:image/png;base64,${png.toString('base64')}" />
    ${pts.map((p) => `<div class="tag" style="background:${p.color}"><span class="n" style="color:${p.color}">${p.i}</span><span>${p.label}</span></div>`).join('')}
    <svg id="flechas"></svg>
  </body></html>`);
  await page.evaluate(({ pts, pad, imgH, lx }) => {
    const tags = [...document.querySelectorAll('.tag')];
    const orden = pts.map((p, i) => ({ ...p, el: tags[i] })).sort((a, b) => a.ty - b.ty);
    let piso = pad;
    for (const p of orden) {
      const h = p.el.offsetHeight;
      p.top = Math.max(piso, p.ty - h / 2);
      p.el.style.top = `${p.top}px`;
      p.sy = p.top + Math.min(h / 2, 30);
      piso = p.top + h + 16;
    }
    const H = Math.ceil(Math.max(pad * 2 + imgH, piso + pad - 16));
    document.body.style.height = `${H}px`;
    const svg = document.getElementById('flechas');
    svg.setAttribute('width', document.body.offsetWidth);
    svg.setAttribute('height', H);
    svg.innerHTML = orden
      .map((p) => {
        const sx = lx - 4;
        const mx = (sx + p.tx) / 2;
        const caja = `<rect x="${p.bx}" y="${p.by}" width="${p.bw}" height="${p.bh}" rx="10" fill="none" stroke="${p.color}" stroke-width="4"/>`;
        return caja + `<path d="M${sx},${p.sy} C${mx},${p.sy} ${mx},${p.ty} ${p.tx},${p.ty}" stroke="${p.color}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${p.tx}" cy="${p.ty}" r="9" fill="${p.color}" stroke="#fff" stroke-width="3"/>`;
      })
      .join('');
  }, { pts, pad, imgH, lx });
  const H = await page.evaluate(() => document.body.offsetHeight);
  await page.setViewportSize({ width: W, height: H });
  await page.screenshot({ path: file });
  await page.close();
}

// Código del servidor como tarjeta oscura con resaltado simple.
async function codigo(browser, archivo, desde, hasta, titulo, file) {
  const crudas = readFileSync(archivo, 'utf8').split('\n').slice(desde - 1, hasta);
  const sangria = Math.min(...crudas.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  const lineas = crudas.map((l) => l.slice(sangria));
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const resaltar = (l) => /^\s*\/\//.test(l) ? `<i class="c">${esc(l)}</i>` : esc(l)
    .replace(/('[^']*'|`[^`]*`)/g, '<i class="s">$1</i>')
    .replace(/\b(export|function|const|let|return|if|type|import|from|for|of|new)\b/g, '<i class="k">$1</i>')
    .replace(/(@app\.\w+)/g, '<i class="d">$1</i>');
  const page = await browser.newPage({ viewport: { width: 1300, height: 400 }, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><html><head><style>
    body{margin:0;padding:40px;background:${FONDO};font-family:Inter,system-ui,sans-serif;display:inline-block}
    .card{background:#1E1B2E;border-radius:18px;box-shadow:${SOMBRA};overflow:hidden;width:max-content;max-width:1150px}
    .bar{padding:12px 18px;color:#C4B5FD;font-size:15px;border-bottom:1px solid #2E2A44}
    pre{margin:0;padding:18px 22px;white-space:pre-wrap;color:#E9E7F5;font:15px/1.6 "JetBrains Mono",ui-monospace,monospace}
    .n{display:inline-block;width:2.6em;color:#6B6789;user-select:none}
    i{font-style:normal}.k{color:#C084FC}.s{color:#7DD3FC}.c{color:#8B87A8}.d{color:#FBBF24}
  </style></head><body><div class="card"><div class="bar">${esc(titulo)}</div><pre>${lineas
    .map((l, i) => `<span class="n">${desde + i}</span>${resaltar(l)}`).join('\n')}</pre></div></body></html>`);
  const caja = await page.locator('body').boundingBox();
  await page.setViewportSize({ width: Math.ceil(caja.width), height: Math.ceil(caja.height) });
  await page.screenshot({ path: file });
  await page.close();
}

const browser = await chromium.launch();
for (const cap of CAPTURAS) {
  if (SOLO && cap.nombre !== SOLO) continue;
  const ctx = await browser.newContext({ viewport: cap.viewport ?? ESCRITORIO, deviceScaleFactor: 2, locale: 'es-AR' });
  await ctx.addInitScript(() => localStorage.setItem('tema', 'claro'));
  const page = await ctx.newPage();
  await page.goto(BASE + (cap.ruta ?? '/'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  if (cap.accion) {
    await cap.accion(page);
    await page.waitForTimeout(800);
  }
  let clip = { x: 0, y: 0, width: page.viewportSize().width, height: Math.min(page.viewportSize().height, 900) };
  if (cap.zona) {
    const rs = [];
    for (const z of cap.zona) {
      const r = await rect(page, z);
      if (!r) throw new Error(`${cap.nombre}: no encontré la zona ${z.s ?? z.t}`);
      rs.push(r);
    }
    const m = cap.margen ?? 16;
    const x = Math.max(0, Math.min(...rs.map((r) => r.x)) - m);
    const y = Math.max(0, Math.min(...rs.map((r) => r.y)) - m);
    const x2 = Math.max(...rs.map((r) => r.x + r.w)) + m;
    const y2 = Math.max(...rs.map((r) => r.y + r.h)) + m;
    clip = { x, y, width: Math.min(cap.ancho ?? Infinity, x2 - x, page.viewportSize().width - x), height: Math.min(cap.alto ?? Infinity, y2 - y) };
  }
  clip = { x: Math.round(clip.x), y: Math.round(clip.y), width: Math.round(clip.width), height: Math.round(clip.height) };
  const notas = [];
  for (const n of cap.notas ?? []) {
    const r = await rect(page, n);
    if (r) notas.push({ ...n, ...r, cx: r.x - clip.x, cy: r.y - clip.y });
    else console.warn('  sin elemento:', cap.nombre, n.label);
  }
  const png = await page.screenshot({ clip });
  await enMarco(browser, png, clip.width, clip.height, notas, join(OUT, `${cap.nombre}.png`));
  console.log('ok', cap.nombre, `${notas.length}/${(cap.notas ?? []).length}`, `${clip.width}×${clip.height}`);
  await ctx.close();
}

// Tarjetas de código: [nombre, archivo, texto con el que empieza, cuántas líneas, título].
const raiz = new URL('../../', import.meta.url).pathname;
const CODIGO = [
  ['f03-motor-codigo', 'src/lib/calculo.ts', 'export function calcular', 13, 'src/lib/calculo.ts · un mismo motor para todos los países'],
  ['f04-pais-codigo', 'src/config/paises.ts', '  CO: {', 5, 'src/config/paises.ts · sumar un país es agregar un objeto'],
  ['f05-api-codigo', 'src/api/cotizar.ts', 'export function cotizar', 15, 'src/api/cotizar.ts · API de cotización con validación'],
];
for (const [nombre, archivo, inicio, cuantas, titulo] of CODIGO) {
  if (SOLO && SOLO !== nombre) continue;
  const ruta = join(raiz, archivo);
  const desde = readFileSync(ruta, 'utf8').split('\n').findIndex((l) => l.startsWith(inicio)) + 1;
  await codigo(browser, ruta, desde, desde + cuantas - 1, titulo, join(OUT, `${nombre}.png`));
  console.log('ok', nombre);
}
await browser.close();
