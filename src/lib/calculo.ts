import { paisActivo } from '../config/paises'

export type MedioPago = 'tarjeta-pesos' | 'dolares-propios'

export type Entrada = {
  precioUsd: number // precio del producto en la tienda
  envioUsd: number
  unidades: number
  medio: MedioPago
  margen: number // % de ganancia que quiere al revender
}

// Los importes "Local" están en la moneda del país activo.
export type Resultado = {
  totalUsd: number
  ivaUsd: number
  derechosUsd: number
  percepcionLocal: number
  totalLocal: number
  costoUnitarioLocal: number
  precioVentaLocal: number
  gananciaUnidadLocal: number
  avisos: string[]
}

export function calcular(e: Entrada): Resultado {
  const p = paisActivo()
  const totalUsd = e.precioUsd * e.unidades + e.envioUsd
  const pasaUmbral = totalUsd > p.umbralUsd
  const excedente = Math.max(0, totalUsd - p.umbralUsd)
  const ivaUsd = !p.ivaSoloSobreUmbral || pasaUmbral ? totalUsd * (p.ivaPct / 100) : 0
  const derechosUsd = pasaUmbral ? (p.arancelSobre === 'excedente' ? excedente : totalUsd) * (p.arancelPct / 100) : 0
  const baseLocal = (totalUsd + ivaUsd + derechosUsd) * p.cambio
  // La percepción se calcula sobre lo pagado con tarjeta (compra + envío), no sobre los tributos de aduana.
  const percepcionLocal = e.medio === 'tarjeta-pesos' ? totalUsd * p.cambio * (p.percepcionTarjetaPct / 100) : 0
  const totalLocal = baseLocal + percepcionLocal
  const costoUnitarioLocal = totalLocal / Math.max(1, e.unidades)
  const precioVentaLocal = costoUnitarioLocal * (1 + e.margen / 100)

  const avisos: string[] = []
  if (p.unidadesMax && e.unidades > p.unidadesMax)
    avisos.push(`Más de ${p.unidadesMax} unidades iguales por envío: la Aduana puede considerarlo comercial y sacarlo del régimen courier.`)
  if (p.maxEnvioUsd && totalUsd > p.maxEnvioUsd) avisos.push(`Supera el máximo de USD ${p.maxEnvioUsd} por envío courier.`)
  if (pasaUmbral) avisos.push(`Pasás el umbral de USD ${p.umbralUsd}: se suman tributos de importación.`)
  if (percepcionLocal > 0) avisos.push('La percepción con tarjeta es un pago a cuenta: se puede recuperar o computar en tu declaración.')

  return { totalUsd, ivaUsd, derechosUsd, percepcionLocal, totalLocal, costoUnitarioLocal, precioVentaLocal, gananciaUnidadLocal: precioVentaLocal - costoUnitarioLocal, avisos }
}

export const local = (n: number) => { const p = paisActivo(); return n.toLocaleString(p.locale, { style: 'currency', currency: p.moneda, maximumFractionDigits: 0 }) }
export const dolares = (n: number) => n.toLocaleString('es-AR', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })

// Carrito: cada tienda manda su propio paquete, así que el umbral se calcula por tienda.
export type ItemCarrito = { precioUsd: number; envioUsd: number; cantidad: number; nombre: string }

export function calcularPaquete(items: ItemCarrito[], medio: MedioPago, margen = 0): Resultado {
  const precioUsd = items.reduce((s, i) => s + i.precioUsd * i.cantidad, 0)
  const envioUsd = Math.max(0, ...items.map((i) => i.envioUsd))
  const unidades = items.reduce((s, i) => s + i.cantidad, 0)
  const r = calcular({ precioUsd, envioUsd, unidades: 1, medio, margen })
  const avisos = r.avisos.filter((a) => !a.startsWith('Más de'))
  const max = paisActivo().unidadesMax
  for (const i of items)
    if (max && i.cantidad > max) avisos.unshift(`${i.nombre}: más de ${max} unidades iguales puede considerarse compra comercial.`)
  return { ...r, costoUnitarioLocal: r.totalLocal / Math.max(1, unidades), avisos }
}
