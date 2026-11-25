import { useState } from 'react'
import { ArrowRight, Mas } from './Iconos'
import { registrar } from '../lib/almacen'

// Los nombres van como texto (uso nominativo). Los logos oficiales sólo con permiso de cada marca,
// por ejemplo con los materiales que da su programa de afiliados.
const tiendas = [
  { nombre: 'Temu', estado: 'Disponible' },
  { nombre: 'Shein', estado: 'Disponible' },
  { nombre: 'AliExpress', estado: 'Próximamente' },
  { nombre: 'Amazon', estado: 'Próximamente' },
]
const sugeridas = ['Mercado Libre internacional', 'eBay', 'Etsy', 'Walmart', 'Alibaba', 'iHerb']

export function Tiendas() {
  const [sugerir, setSugerir] = useState(false)
  const [texto, setTexto] = useState('')
  const [enviadas, setEnviadas] = useState<string[]>([])

  const enviar = (t: string) => {
    const nombre = t.trim()
    if (!nombre || enviadas.includes(nombre)) return
    registrar({ tipo: 'tienda', datos: { nombre } })
    setEnviadas([...enviadas, nombre])
    setTexto('')
  }

  return (
    <section id="tiendas" className="scroll-mt-28 space-y-4">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-lg font-extrabold tracking-tight">Calculamos tus compras en</h2>
        <button onClick={() => setSugerir(!sugerir)} className="text-sm font-semibold text-violeta hover:underline dark:text-amarillo">Sugerir otra tienda</button>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiendas.map((t) => (
          <div key={t.nombre} className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-white py-6 shadow-sm ring-1 ring-black/5 dark:bg-[#1C1C1C] dark:ring-white/10">
            <span className="text-2xl font-extrabold tracking-tight">{t.nombre}</span>
            <span className={`text-xs font-semibold ${t.estado === 'Disponible' ? 'text-emerald-700 dark:text-emerald-400' : 'opacity-50'}`}>{t.estado}</span>
          </div>
        ))}
      </div>

      {sugerir && (
        <div className="tarjeta space-y-3">
          <p className="font-bold">¿Qué tienda querés que sumemos?</p>
          <div className="flex flex-wrap gap-2">
            {sugeridas.map((s) => (
              <button key={s} onClick={() => enviar(s)} disabled={enviadas.includes(s)}
                className="inline-flex items-center gap-1 rounded-full bg-black/5 px-3 py-1.5 text-sm font-medium transition hover:bg-black/10 disabled:bg-amarillo disabled:text-tinta dark:bg-white/10">
                {!enviadas.includes(s) && <Mas className="h-3.5 w-3.5" />}{s}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input className="campo" value={texto} onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && enviar(texto)} placeholder="Otra tienda…" />
            <button className="boton shrink-0 px-4" onClick={() => enviar(texto)} aria-label="Enviar sugerencia"><ArrowRight className="h-5 w-5" /></button>
          </div>
          {enviadas.length > 0 && <p className="text-sm text-emerald-700 dark:text-emerald-400">¡Gracias! Anotamos: {enviadas.join(', ')}.</p>}
        </div>
      )}
    </section>
  )
}

export function MediosDePago() {
  const medios = [
    ['Tarjeta en pesos', 'Débito o crédito: suma la percepción del 30%.'],
    ['Dólares propios', 'Tarjetas y cuentas en USD: sin percepción.'],
    ['Billeteras virtuales', 'Comparamos el costo final de cada opción.'],
  ]
  return (
    <section className="grid gap-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 dark:bg-[#1C1C1C] dark:ring-white/10 sm:grid-cols-[12rem_1fr] sm:items-center">
      <h2 className="text-lg font-extrabold leading-tight tracking-tight">¿Con qué te conviene pagar?</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {medios.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-black/[0.03] p-4 dark:bg-white/5"><p className="font-bold">{t}</p><p className="text-sm opacity-70">{d}</p></div>
        ))}
      </div>
    </section>
  )
}
