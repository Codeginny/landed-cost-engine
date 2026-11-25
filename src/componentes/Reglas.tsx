import { useState } from 'react'
import { reglas } from '../config/reglas'
import { paisActivo } from '../config/paises'
import { Boxes, CreditCard, PiggyBank, Receipt } from 'lucide-react'
import { ChevronDown } from './Iconos'

const filas: { titulo: string; regla: keyof typeof reglas; explicacion: string }[] = [
  { titulo: 'Franquicia por envío', regla: 'franquiciaUsd', explicacion: 'Hasta ese valor no pagás derechos de importación. El IVA se paga igual.' },
  { titulo: 'Máximo por envío', regla: 'maxEnvioUsd', explicacion: 'Por encima, ya no entra como courier: es importación formal.' },
  { titulo: 'Peso máximo', regla: 'maxPesoKg', explicacion: 'Por paquete, enviado por courier privado.' },
  { titulo: 'Envíos con franquicia', regla: 'enviosPorAnio', explicacion: 'Por persona y por año calendario.' },
  { titulo: 'Unidades iguales', regla: 'unidadesMismaEspecie', explicacion: 'Más que eso puede considerarse compra comercial.' },
  { titulo: 'IVA', regla: 'iva', explicacion: 'Se aplica sobre el valor del envío.' },
  { titulo: 'Percepción con tarjeta', regla: 'percepcionTarjeta', explicacion: 'Si pagás en pesos con tarjeta. Es un pago a cuenta que podés recuperar.' },
]

// Textos de orientación general: no son asesoramiento legal. Confirmar con ENACOM, ANMAT y ARCA antes de publicar.
const revisar = [
  {
    titulo: 'Celulares y electrónica',
    resumen: 'Pueden requerir homologación (ENACOM) o tener restricciones. Revisalo antes de comprar.',
    info: [
      'Todo lo que se conecta por wifi, Bluetooth o red celular (celulares, auriculares, relojes, parlantes) usa frecuencias que controla ENACOM.',
      'Si el modelo no está homologado, la Aduana puede pedirte un trámite o retener el paquete.',
      'Antes de comprar, buscá el modelo exacto en el registro de equipos homologados de ENACOM.',
      'Ojo con los cargadores y fuentes: tienen que tener ficha argentina o adaptador seguro.',
      'Las baterías sueltas o muy grandes pueden tener restricciones de transporte aéreo.',
    ],
  },
  {
    titulo: 'Alimentos, medicamentos, cosméticos y productos para bebés',
    resumen: 'Suelen tener controles sanitarios adicionales.',
    info: [
      'Estos productos pasan controles sanitarios (ANMAT o SENASA según el caso) y la Aduana puede retenerlos.',
      'Los medicamentos y suplementos son los más restringidos: en general no conviene comprarlos por courier.',
      'En cosméticos, fijate que tengan la lista de ingredientes y la fecha de vencimiento.',
      'Para bebés (chupetes, mamaderas, juguetes chicos), elegí productos con certificación de seguridad y sin piezas que se puedan tragar.',
    ],
  },
  {
    titulo: 'Marcas falsificadas',
    resumen: 'La Aduana puede retenerlas.',
    info: [
      'Las réplicas de marcas registradas (logos de marcas conocidas) pueden ser retenidas y no te devuelven la plata.',
      'Desconfiá de precios muy por debajo del original y de fotos con el logo borroso o cortado.',
      'Si el producto no tiene logo de marca, no hay problema: lo que se controla es la falsificación.',
    ],
  },
  {
    titulo: 'Mínimos de compra y envío gratis',
    resumen: 'Cambian según la tienda y la promoción; miralo en el carrito antes de pagar.',
    info: [
      'Muchas veces el envío es gratis sólo desde un monto mínimo: sumar un producto chico puede salir más barato que pagar el envío.',
      'Los cupones y descuentos suelen tener condiciones (monto mínimo, primera compra, fecha de vencimiento).',
      'Cada tienda manda su propio paquete: si comprás en Temu y Shein, son dos envíos y dos franquicias distintas.',
      'Antes de pagar, revisá el total final en el carrito de la tienda y compará con el de Lupa Mayorista.',
    ],
  },
]

function Punto({ titulo, resumen, info }: { titulo: string; resumen: string; info: string[] }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div className="rounded-xl bg-black/[0.03] p-3 dark:bg-white/5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm"><b>{titulo}:</b> {resumen}</p>
        <button onClick={() => setAbierto(!abierto)} aria-expanded={abierto}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amarillo px-3 py-1 text-xs font-bold text-tinta">{abierto ? 'Menos' : '+info'}</button>
      </div>
      {abierto && <ul className="mt-2 list-disc space-y-1 pl-5 text-sm opacity-90">{info.map((i) => <li key={i}>{i}</li>)}</ul>}
    </div>
  )
}

function destacadas() {
  const p = paisActivo()
  return [
    { Icono: PiggyBank, clave: 'umbral', valor: `USD ${p.umbralUsd}`, texto: p.ivaSoloSobreUmbral ? 'por envío sin pagar aranceles ni IVA' : 'por envío sin pagar aranceles' },
    p.unidadesMax
      ? { Icono: Boxes, clave: 'unidades', valor: `${p.unidadesMax} iguales`, texto: 'máximo por envío para uso personal' }
      : { Icono: Boxes, clave: 'arancel', valor: `${p.arancelPct}%`, texto: `de arancel si pasás los USD ${p.umbralUsd}` },
    { Icono: Receipt, clave: 'iva', valor: `${p.ivaPct}% IVA`, texto: p.ivaSoloSobreUmbral ? `sólo si pasás los USD ${p.umbralUsd}` : 'se paga siempre, aunque no pases el umbral' },
    p.percepcionTarjetaPct
      ? { Icono: CreditCard, clave: 'percepcion', valor: `${p.percepcionTarjetaPct}%`, texto: 'de percepción si pagás con tarjeta en pesos' }
      : { Icono: CreditCard, clave: 'cambio', valor: `${p.cambio.toLocaleString(p.locale)}`, texto: `${p.moneda} por dólar (referencia)` },
  ]
}

export function Reglas() {
  const [abierto, setAbierto] = useState(false)
  return (
    <section id="reglas" className="scroll-mt-28 space-y-6">
      <div className="space-y-1">
        
        <h2 className="titulo text-center">Las reglas del juego en {paisActivo().nombre}, en 4 números</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {destacadas().map(({ Icono, clave, valor, texto }) => (
          <div key={clave} className="relative overflow-hidden rounded-3xl bg-violeta p-5 text-white">
            <Icono className="h-6 w-6 text-amarillo" />
            <p className="mt-6 text-3xl font-extrabold tracking-tight text-amarillo sm:text-4xl">{valor}</p>
            <p className="mt-1 text-sm text-white/75">{texto}</p>
          </div>
        ))}
      </div>
      <button onClick={() => setAbierto(!abierto)} aria-expanded={abierto} className="boton-sec w-full sm:w-auto">
        {abierto ? 'Ver menos' : 'Ver todas las reglas y qué revisar'}
        <ChevronDown className={`h-4 w-4 transition ${abierto ? 'rotate-180' : ''}`} />
      </button>

      {abierto && (
        <div className="space-y-6">
          {paisActivo().codigo !== 'AR' && (
            <div className="tarjeta space-y-2 text-sm">
              <h3 className="text-lg font-extrabold">Fuentes para {paisActivo().nombre}</h3>
              <ul className="list-disc space-y-1 pl-5">{paisActivo().fuentes.map((f) => <li key={f}>{f}</li>)}</ul>
              <p className="opacity-60">Valores de referencia: hay que verificarlos con la aduana de cada país antes de publicar.</p>
            </div>
          )}
          {paisActivo().codigo === 'AR' && <div className="grid gap-3 sm:grid-cols-2">
            {filas.map(({ titulo, regla, explicacion }) => {
              const r = reglas[regla]
              return (
                <div key={regla} className="tarjeta">
                  <p className="text-sm opacity-70">{titulo}</p>
                  <p className="text-xl font-extrabold">{r.valor} <span className="text-sm font-semibold">{r.unidad}</span></p>
                  <p className="mt-1 text-sm">{explicacion}</p>
                  <p className="mt-2 text-xs opacity-60">Fuente: {r.fuente} · {r.actualizado}</p>
                </div>
              )
            })}
          </div>}
          <div className="tarjeta space-y-2">
            <h3 className="text-lg font-extrabold">Si comprás para revender</h3>
            {paisActivo().codigo === 'AR'
              ? <p className="text-sm">El courier es sólo para uso personal. Para importar y revender hay que ser Responsable Inscripta, estar en el Registro de Importadores y usar despachante (régimen general). El monotributo no permite importar para revender. Sí podés comprar insumos para fabricar tus productos. Confirmalo con un contador.</p>
              : <p className="text-sm">Los envíos de bajo valor están pensados para consumo personal. Si vas a importar para vender, consultá con un agente de aduanas el régimen comercial de {paisActivo().nombre}.</p>}
          </div>
          <div className="tarjeta space-y-3">
            <h3 className="text-lg font-extrabold">Qué conviene revisar antes de comprar</h3>
            {revisar.map((r) => <Punto key={r.titulo} {...r} />)}
          </div>
        </div>
      )}
    </section>
  )
}
