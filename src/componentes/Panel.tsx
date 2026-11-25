import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Database, FlaskConical } from 'lucide-react'
import { leerEventos, type EventoGuardado } from '../lib/almacen'
import { calcularMetricas, eventosDemo } from '../lib/metricas'
import { paises, type CodigoPais } from '../config/paises'

// Panel de métricas del producto: adopción, conversión, retención y satisfacción.
export function Panel() {
  const [reales, setReales] = useState<EventoGuardado[]>([])
  const [fuente, setFuente] = useState<'demo' | 'reales'>('demo')
  useEffect(() => { leerEventos().then(setReales) }, [])
  const m = useMemo(() => calcularMetricas(fuente === 'demo' ? eventosDemo() : reales), [fuente, reales])
  const maxDia = Math.max(1, ...m.porDia.map((d) => d.visitantes))

  const kpis = [
    { titulo: 'Visitantes', valor: m.visitantes.toLocaleString('es-AR'), ayuda: 'personas distintas' },
    { titulo: 'Adopción', valor: `${m.adopcion}%`, ayuda: 'armaron un carrito' },
    { titulo: 'Conversión', valor: `${m.conversion}%`, ayuda: 'del carrito fueron a la tienda' },
    { titulo: 'Retención', valor: `${m.retencion}%`, ayuda: 'volvieron otro día' },
    { titulo: 'Satisfacción', valor: m.csat ? `${m.csat} / 5` : '—', ayuda: `${m.respuestasCsat} respuestas` },
    { titulo: 'Lista de espera', valor: String(m.listaEspera), ayuda: 'contactos' },
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-violeta hover:underline dark:text-amarillo"><ArrowLeft className="h-4 w-4" />Volver a Lupa</a>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Panel de métricas</h1>
          <p className="opacity-70">Cómo se usa Lupa: del primer cálculo hasta la tienda.</p>
        </div>
        <div className="segmento w-full sm:w-auto">
          <button aria-pressed={fuente === 'demo'} onClick={() => setFuente('demo')}><FlaskConical className="mr-1 inline h-4 w-4" />Demostración</button>
          <button aria-pressed={fuente === 'reales'} onClick={() => setFuente('reales')}><Database className="mr-1 inline h-4 w-4" />Datos reales ({reales.length})</button>
        </div>
      </div>
      {fuente === 'demo' && <p className="rounded-2xl bg-violeta-claro p-3 text-sm dark:bg-violeta/20">Datos ficticios generados para mostrar el panel. Con tráfico real, cambiá a «Datos reales».</p>}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {kpis.map((k) => (
          <div key={k.titulo} className="tarjeta p-4">
            <p className="text-xs font-semibold uppercase tracking-wide opacity-60">{k.titulo}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-violeta dark:text-amarillo">{k.valor}</p>
            <p className="text-xs opacity-60">{k.ayuda}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="tarjeta space-y-4">
          <h2 className="text-lg font-extrabold">Embudo</h2>
          {m.embudo.map((p, i) => {
            const ancho = m.embudo[0].personas ? (p.personas / m.embudo[0].personas) * 100 : 0
            const previo = i ? m.embudo[i - 1].personas : 0
            return (
              <div key={p.paso} className="space-y-1">
                <div className="flex justify-between text-sm"><span>{p.paso}</span><span className="font-bold tabular-nums">{p.personas}{i > 0 && previo ? <span className="ml-2 font-normal opacity-60">{Math.round((p.personas / previo) * 100)}%</span> : null}</span></div>
                <div className="h-3 overflow-hidden rounded-full bg-black/5 dark:bg-white/10"><div className="h-full rounded-full bg-violeta" style={{ width: `${ancho}%` }} /></div>
              </div>
            )
          })}
        </section>

        <section className="tarjeta space-y-4">
          <h2 className="text-lg font-extrabold">Visitantes por día</h2>
          <div className="flex h-40 items-end gap-1" role="img" aria-label="Gráfico de visitantes por día">
            {m.porDia.map((d) => (
              <div key={d.dia} title={`${d.dia}: ${d.visitantes}`} className="flex-1 rounded-t bg-amarillo" style={{ height: `${(d.visitantes / maxDia) * 100}%` }} />
            ))}
          </div>
          {m.porDia.length > 0 && <div className="flex justify-between text-xs opacity-60"><span>{m.porDia[0].dia}</span><span>{m.porDia[m.porDia.length - 1].dia}</span></div>}
        </section>

        <section className="tarjeta space-y-3">
          <h2 className="text-lg font-extrabold">Por país</h2>
          {m.porPais.map((p) => (
            <div key={p.pais} className="flex items-center gap-3 text-sm">
              <span className="w-24">{paises[p.pais as CodigoPais]?.nombre ?? p.pais}</span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-black/5 dark:bg-white/10"><div className="h-full rounded-full bg-violeta" style={{ width: `${(p.visitantes / Math.max(1, m.visitantes)) * 100}%` }} /></div>
              <span className="w-10 text-right font-bold tabular-nums">{p.visitantes}</span>
            </div>
          ))}
        </section>

        <section className="tarjeta space-y-3">
          <h2 className="text-lg font-extrabold">Tiendas que piden sumar</h2>
          {m.tiendasPedidas.length === 0 && <p className="text-sm opacity-60">Todavía no hay sugerencias.</p>}
          <ol className="space-y-2">
            {m.tiendasPedidas.map((t, i) => (
              <li key={t.nombre} className="flex justify-between rounded-xl bg-black/[0.03] px-3 py-2 text-sm dark:bg-white/5"><span><b className="mr-2 text-violeta dark:text-amarillo">{i + 1}</b>{t.nombre}</span><span className="font-bold">{t.votos}</span></li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
