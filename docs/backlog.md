# Backlog de producto · Lupa Mayorista

Formato: historia de usuario + criterios de aceptación (Dado / Cuando / Entonces). Prioridad con matriz
valor/esfuerzo (V/E del 1 al 5). Estado al 2026-11-25. Exportable a Jira con `docs/backlog-jira.csv`.

## Épica 1 · Saber cuánto cuesta de verdad

### LUP-1 · Costo final por producto — ✅ Hecho (V5/E2)
**Como** persona que compra en Temu o Shein, **quiero** ver el precio final en mi moneda con impuestos y envío **para** no llevarme sorpresas al pagar.
- Dado un producto de USD 25 en Argentina, cuando lo veo en el catálogo, entonces muestra el total en pesos con IVA y percepción.
- Dado que cambio de país, cuando vuelvo al catálogo, entonces los precios se recalculan con las reglas y la moneda de ese país.
- El cálculo aclara que es una estimación y muestra la fuente de cada regla.

### LUP-2 · Comparar medios de pago — ✅ Hecho (V4/E1)
**Como** compradora argentina, **quiero** comparar tarjeta en pesos contra dólares propios **para** elegir el más barato.
- Dado un carrito, cuando elijo «Dólares propios», entonces el total no incluye percepción y se muestra cuánto ahorro.
- En países sin percepción, el selector no aparece.

### LUP-3 · Reglas por país — ✅ Hecho (V5/E3)
**Como** usuaria de Chile, Colombia o Argentina, **quiero** que el cálculo use las reglas de mi país **para** confiar en el resultado.
- Dado el país CO y un envío de USD 150, entonces no se cobra IVA ni arancel (umbral USD 200).
- Dado el país CL y un envío de USD 100, entonces se cobra IVA 19% y no arancel.
- Cada regla tiene fuente, fecha y marca de «verificar».

## Épica 2 · Armar la compra en pocos pasos

### LUP-4 · Carrito por tienda — ✅ Hecho (V5/E2)
- Dado productos de Temu y Shein, cuando abro el carrito, entonces veo un paquete por tienda con su propio total.
- Dado más de 3 unidades iguales (AR), entonces aparece un aviso de posible compra comercial.

### LUP-5 · Barra de envío gratis — ✅ Hecho (V4/E1)
- Dado un paquete de Temu por debajo del mínimo, entonces veo «Te faltan $X para el envío gratis».
- Dado que llego al mínimo, entonces la barra se pone verde y dice «¡Llegaste al envío gratis!».

### LUP-6 · Lista guiada para comprar en la tienda — ✅ Hecho (V4/E2)
- Dado un paquete, cuando toco «Comprar en Temu», entonces se abre una lista con un botón por producto.
- Cada producto abierto queda marcado y la barra muestra «N de M abiertos».

### LUP-7 · Ocasiones (eventos y mudanza) — ✅ Hecho (V3/E2)
- Dado que elijo «15 años», entonces veo ideas de compra, límites de mi país y un botón a los productos.

## Épica 3 · Integraciones

### LUP-8 · API pública de cotización — ✅ Hecho (V4/E3)
**Como** e-commerce o integradora logística, **quiero** consultar el costo puesto en destino por API **para** mostrarlo antes del checkout.
- Dado `POST /api/cotizar` con país e ítems válidos, entonces responde 200 con el total por tienda.
- Dado un país no soportado o ítems vacíos, entonces responde 400 con la lista de errores.

### LUP-9 · Links de afiliado por producto — 🟡 En curso (V3/E1)
- Dado un producto con link, cuando lo abro desde la lista, entonces se usa ese link; sin link, se abre la tienda.

### LUP-10 · Cotizaciones del dólar automáticas — ⏳ Pendiente (V3/E3)
- Dado que pasa un día, entonces el tipo de cambio se actualiza desde una fuente oficial y queda registrado.

## Épica 4 · Medir y aprender

### LUP-11 · Eventos del embudo — ✅ Hecho (V5/E2)
- Cada visita, cálculo, carrito, ida a la tienda y respuesta se registra con un identificador anónimo.

### LUP-12 · Panel de métricas — ✅ Hecho (V4/E3)
- Muestra visitantes, adopción, conversión, retención, satisfacción y lista de espera, con modo demostración.

### LUP-13 · Encuesta de satisfacción (CSAT) — ✅ Hecho (V3/E1)
- Dado que veo el total, cuando toco una nota del 1 al 5, entonces se registra y aparece «¡Gracias!».

## Roadmap

| Release | Objetivo | Historias |
|---|---|---|
| v0.1 · Test de humo | ¿Le interesa a la gente? | LUP-1, 2, 11, encuesta |
| v0.2 · Carrito | Armar la compra completa | LUP-4, 5, 6, 7 |
| v0.3 · Regional | Chile y Colombia + integraciones | LUP-3, 8, 12, 13 |
| v0.4 · Monetización | Afiliados y cotización automática | LUP-9, 10 |
| v1.0 · Perú y México | Nuevos países con reglas verificadas | por definir |

## Sprints (1 semana)

| Sprint | Objetivo | Resultado |
|---|---|---|
| S1 | Validar interés con una landing y la calculadora | Landing, calculadora y encuesta funcionando |
| S2 | Que la persona entienda qué es en 5 segundos | Rediseño: portada, pasos, reglas en 4 números |
| S3 | Pasar de un producto a una compra completa | Carrito por tienda, envío gratis, lista guiada |
| S4 | Escalar a la región y medir | Multipaís, API, panel de métricas y CSAT |

## Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Las reglas aduaneras cambian sin aviso | Alto | Panel de variables con fuente y fecha; marca «verificar» |
| Términos de afiliados (scraping prohibido) | Alto | Catálogo curado a mano; sin copiar catálogos |
| Fricción de ir y volver a la tienda | Medio | Lista guiada con avance; la API permite integrarse en el checkout |
