<p align="center"><img src="public/marca/logo.svg" alt="Lupa Mayorista" width="320"></p>

# Lupa Mayorista

**Mirá cuánto te queda cada producto en moneda local antes de comprar en Temu o Shein.**

Lupa es una web app instalable (PWA) que calcula el costo final de una compra internacional (IVA, aranceles, percepciones y envío) según las reglas de cada país, arma la compra por tienda con la barra de envío gratis y guía a la persona hasta el checkout de la tienda. Funciona para Argentina, Chile y Colombia.

> Proyecto de portfolio de Virginia Ponce. Los productos y las métricas del modo demostración son **ficticios**. Las reglas aduaneras vienen de fuentes públicas y de prensa: están marcadas para verificar y **no constituyen asesoramiento legal ni impositivo**.

<p align="center"><img src="docs/img/00-portada.png" alt="Portada de Lupa Mayorista" width="820"></p>

## Qué resuelve

Quien compra en marketplaces internacionales no sabe cuánto va a pagar al final, se pasa de los límites de la aduana sin darse cuenta y paga envíos que podría haber evitado. Lupa responde tres preguntas antes de pagar:

1. **¿Cuánto me sale de verdad?** Total en moneda local, por tienda, con el desglose de cada impuesto.
2. **¿Estoy dentro de las reglas?** Avisos de umbral libre de impuestos, unidades iguales por envío y tope por paquete.
3. **¿Cómo pago menos?** Barra de envío gratis por tienda y comparación tarjeta en pesos contra dólares propios.

<p align="center"><img src="docs/img/p03-envio-gratis.png" alt="Carrito con la barra de envío gratis, anotado" width="720"></p>

## Funciones

| Área | Qué hay |
|---|---|
| Catálogo | Búsqueda, rubros, ocasiones (15 años, bodas, cumpleaños, despedidas, cotillón, mudanza) y carga manual de productos |
| Cálculo | Motor por país con umbral, IVA, arancel sobre excedente o total, percepción y tipo de cambio |
| Carrito | Un paquete por tienda, barra de envío gratis, avisos de aduana, cálculo de reventa |
| Compra | Lista guiada «Comprar en Temu / Shein» con avance por producto |
| Integraciones | API REST `POST /api/cotizar` |
| Datos | Eventos del embudo con visitante anónimo, encuesta CSAT y panel de métricas (`/#panel`) |
| Producto | Backlog con criterios de aceptación, roadmap y sprints en [`docs/`](docs) |

<p align="center"><img src="docs/img/da02-embudo.png" alt="Embudo del panel de métricas, anotado" width="720"></p>

## API de cotización

```http
POST /api/cotizar
Content-Type: application/json

{
  "pais": "CO",
  "medio": "tarjeta-pesos",
  "items": [
    { "tienda": "Temu", "nombre": "Lámpara", "precioUsd": 150, "cantidad": 1 },
    { "tienda": "Shein", "precioUsd": 30, "cantidad": 2 }
  ]
}
```

Respuesta `200`:

```json
{
  "ok": true, "pais": "CO", "moneda": "COP", "totalLocal": 840000,
  "paquetes": [
    { "tienda": "Temu", "totalUsd": 150, "ivaUsd": 0, "derechosUsd": 0, "percepcionLocal": 0, "totalLocal": 600000, "avisos": [] }
  ]
}
```

Con datos inválidos responde `400` con `{ "ok": false, "errores": [...] }`. En desarrollo la sirve Vite; en producción, la función serverless [`api/cotizar.ts`](api/cotizar.ts).

## Reglas por país

Todas viven en [`src/config/paises.ts`](src/config/paises.ts) y [`src/config/reglas.ts`](src/config/reglas.ts), con fuente y fecha. Sumar un país es agregar un objeto: moneda, cambio, umbral, IVA, arancel y percepción.

| País | Umbral | IVA | Arancel | Percepción con tarjeta |
|---|---|---|---|---|
| Argentina | USD 400 | 21% siempre | sobre el excedente | 30% |
| Chile | USD 500 | 19% siempre | 6% sobre el total si se pasa | — |
| Colombia | USD 200 | 19% sólo si se pasa | 10% sobre el total si se pasa | — |

## Stack

| Capa | Tecnología |
|---|---|
| Interfaz | React 19 + TypeScript + Vite 6 |
| Estilos | Tailwind CSS 3, Plus Jakarta Sans, íconos Lucide |
| App instalable | Manifest + service worker |
| API | Middleware de Vite en desarrollo, función serverless en producción |
| Datos | Eventos en JSON Lines (local); preparado para Supabase/PostgreSQL |

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí `http://localhost:5173`. El panel de métricas está en `http://localhost:5173/#panel`.

## Marca

<p align="center"><img src="docs/branding/09-paleta.png" alt="Paleta de Lupa Mayorista" width="720"></p>

Las 15 láminas de identidad están en [`docs/branding`](docs/branding) (se regeneran con `node docs/branding/laminas.mjs`) y las capturas anotadas en [`docs/img`](docs/img) (`docs/capturas/anotar.mjs`).

Lupa: mirar de cerca antes de comprar. Violeta `#6A2C8E` para la confianza, amarillo `#FFD100` para el precio que salta a la vista, tipografía Plus Jakarta Sans e íconos Lucide.
