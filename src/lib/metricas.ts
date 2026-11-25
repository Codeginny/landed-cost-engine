import type { EventoGuardado } from './almacen'

// Indicadores de producto calculados a partir de los eventos del embudo.
export type Metricas = {
  visitantes: number
  adopcion: number // % de visitantes que armaron un carrito
  conversion: number // % de quienes armaron carrito que fueron a la tienda
  retencion: number // % de visitantes que volvieron otro día
  csat: number | null // promedio 1 a 5
  respuestasCsat: number
  listaEspera: number
  embudo: { paso: string; personas: number }[]
  porPais: { pais: string; visitantes: number }[]
  tiendasPedidas: { nombre: string; votos: number }[]
  porDia: { dia: string; visitantes: number }[]
}

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)

export function calcularMetricas(eventos: EventoGuardado[]): Metricas {
  const conTipo = (t: string) => new Set(eventos.filter((e) => e.tipo === t).map((e) => e.visitante))
  const visitantes = conTipo('visita')
  const carrito = conTipo('carrito')
  const tienda = conTipo('ir-tienda')

  const dias = new Map<string, Set<string>>()
  for (const e of eventos.filter((e) => e.tipo === 'visita')) {
    const d = e.recibido.slice(0, 10)
    if (!dias.has(e.visitante)) dias.set(e.visitante, new Set())
    dias.get(e.visitante)!.add(d)
  }
  const volvieron = [...dias.values()].filter((s) => s.size > 1).length

  const notas = eventos.filter((e) => e.tipo === 'csat').map((e) => Number(e.datos?.nota)).filter((n) => n >= 1 && n <= 5)

  const ultimoPais = new Map<string, string>()
  for (const e of eventos) if (e.tipo === 'pais') ultimoPais.set(e.visitante, String(e.datos?.pais))
  const paises = new Map<string, number>()
  for (const v of visitantes) {
    const p = ultimoPais.get(v) ?? 'AR'
    paises.set(p, (paises.get(p) ?? 0) + 1)
  }

  const tiendas = new Map<string, number>()
  for (const e of eventos.filter((e) => e.tipo === 'tienda')) {
    const n = String(e.datos?.nombre)
    tiendas.set(n, (tiendas.get(n) ?? 0) + 1)
  }

  const porDia = new Map<string, Set<string>>()
  for (const e of eventos.filter((e) => e.tipo === 'visita')) {
    const d = e.recibido.slice(0, 10)
    if (!porDia.has(d)) porDia.set(d, new Set())
    porDia.get(d)!.add(e.visitante)
  }

  return {
    visitantes: visitantes.size,
    adopcion: pct(carrito.size, visitantes.size),
    conversion: pct(tienda.size, carrito.size),
    retencion: pct(volvieron, visitantes.size),
    csat: notas.length ? Math.round((notas.reduce((s, n) => s + n, 0) / notas.length) * 10) / 10 : null,
    respuestasCsat: notas.length,
    listaEspera: eventos.filter((e) => e.tipo === 'encuesta').length,
    embudo: [
      { paso: 'Visitaron', personas: visitantes.size },
      { paso: 'Calcularon', personas: conTipo('calculo').size || carrito.size },
      { paso: 'Armaron carrito', personas: carrito.size },
      { paso: 'Fueron a la tienda', personas: tienda.size },
    ],
    porPais: [...paises].map(([pais, visitantes]) => ({ pais, visitantes })).sort((a, b) => b.visitantes - a.visitantes),
    tiendasPedidas: [...tiendas].map(([nombre, votos]) => ({ nombre, votos })).sort((a, b) => b.votos - a.votos).slice(0, 5),
    porDia: [...porDia].map(([dia, s]) => ({ dia, visitantes: s.size })).sort((a, b) => a.dia.localeCompare(b.dia)),
  }
}

// Datos de demostración (ficticios) para ver el panel sin tráfico real. Generador determinístico.
export function eventosDemo(): EventoGuardado[] {
  let semilla = 7
  const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647)
  const eventos: EventoGuardado[] = []
  const hoy = new Date('2026-11-25T12:00:00Z').getTime()
  const sugeridas = ['AliExpress', 'Amazon', 'eBay', 'Etsy', 'Mercado Libre internacional']
  for (let i = 0; i < 420; i++) {
    const visitante = `demo-${i}`
    const dia = Math.floor(azar() * 28)
    const fecha = (d: number) => new Date(hoy - d * 86400000).toISOString()
    const pais = azar() < 0.62 ? 'AR' : azar() < 0.55 ? 'CL' : 'CO'
    eventos.push({ tipo: 'visita', visitante, recibido: fecha(dia) })
    if (pais !== 'AR') eventos.push({ tipo: 'pais', visitante, recibido: fecha(dia), datos: { pais } })
    if (azar() < 0.22 && dia > 2) eventos.push({ tipo: 'visita', visitante, recibido: fecha(dia - 1 - Math.floor(azar() * 3)) })
    if (azar() < 0.71) eventos.push({ tipo: 'calculo', visitante, recibido: fecha(dia) })
    else continue
    if (azar() < 0.58) eventos.push({ tipo: 'carrito', visitante, recibido: fecha(dia) })
    else continue
    if (azar() < 0.46) eventos.push({ tipo: 'ir-tienda', visitante, recibido: fecha(dia) })
    if (azar() < 0.35) eventos.push({ tipo: 'csat', visitante, recibido: fecha(dia), datos: { nota: azar() < 0.7 ? 5 : azar() < 0.6 ? 4 : 3 } })
    if (azar() < 0.18) eventos.push({ tipo: 'encuesta', visitante, recibido: fecha(dia) })
    if (azar() < 0.1) eventos.push({ tipo: 'tienda', visitante, recibido: fecha(dia), datos: { nombre: sugeridas[Math.floor(azar() * sugeridas.length)] } })
  }
  return eventos
}
