import { elegirPais, paises, type CodigoPais } from '../config/paises'
import { calcularPaquete, type MedioPago } from '../lib/calculo'

// API de cotización: recibe un carrito y devuelve el costo final por tienda en la moneda del país.
// La usan la app y cualquier integración externa (por ejemplo, un e-commerce que quiera mostrar
// el costo puesto en destino antes del checkout).

export type PedidoCotizacion = {
  pais: CodigoPais
  medio?: MedioPago
  items: { tienda: string; nombre?: string; precioUsd: number; envioUsd?: number; cantidad: number }[]
}

export type RespuestaCotizacion =
  | { ok: true; pais: CodigoPais; moneda: string; paquetes: PaqueteCotizado[]; totalLocal: number }
  | { ok: false; errores: string[] }

type PaqueteCotizado = {
  tienda: string
  totalUsd: number
  ivaUsd: number
  derechosUsd: number
  percepcionLocal: number
  totalLocal: number
  avisos: string[]
}

export function validar(cuerpo: unknown): string[] {
  const errores: string[] = []
  const p = cuerpo as Partial<PedidoCotizacion>
  if (!p || typeof p !== 'object') return ['El cuerpo tiene que ser un objeto JSON.']
  if (!p.pais || !(p.pais in paises)) errores.push(`"pais" tiene que ser uno de: ${Object.keys(paises).join(', ')}.`)
  if (p.medio && p.medio !== 'tarjeta-pesos' && p.medio !== 'dolares-propios') errores.push('"medio" tiene que ser "tarjeta-pesos" o "dolares-propios".')
  if (!Array.isArray(p.items) || p.items.length === 0) errores.push('"items" tiene que ser una lista con al menos un producto.')
  else p.items.forEach((i, n) => {
    if (!i?.tienda) errores.push(`items[${n}].tienda es obligatorio.`)
    if (!(Number(i?.precioUsd) > 0)) errores.push(`items[${n}].precioUsd tiene que ser mayor a 0.`)
    if (!(Number.isInteger(i?.cantidad) && i.cantidad > 0)) errores.push(`items[${n}].cantidad tiene que ser un entero mayor a 0.`)
  })
  return errores
}

export function cotizar(cuerpo: unknown): RespuestaCotizacion {
  const errores = validar(cuerpo)
  if (errores.length) return { ok: false, errores }
  const pedido = cuerpo as PedidoCotizacion
  elegirPais(pedido.pais)
  const tiendas = [...new Set(pedido.items.map((i) => i.tienda))]
  const paquetes = tiendas.map((tienda) => {
    const items = pedido.items.filter((i) => i.tienda === tienda)
      .map((i) => ({ nombre: i.nombre ?? 'Producto', precioUsd: i.precioUsd, envioUsd: i.envioUsd ?? 0, cantidad: i.cantidad }))
    const r = calcularPaquete(items, pedido.medio ?? 'tarjeta-pesos')
    return { tienda, totalUsd: r.totalUsd, ivaUsd: r.ivaUsd, derechosUsd: r.derechosUsd, percepcionLocal: r.percepcionLocal, totalLocal: r.totalLocal, avisos: r.avisos }
  })
  return { ok: true, pais: pedido.pais, moneda: paises[pedido.pais].moneda, paquetes, totalLocal: paquetes.reduce((s, p) => s + p.totalLocal, 0) }
}
