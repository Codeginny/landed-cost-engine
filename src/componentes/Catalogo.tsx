import { useState } from 'react'
import { catalogo, categorias, type Producto } from '../config/catalogo'
import { calcular, dolares, local } from '../lib/calculo'
import { Mas, Miniatura, Regla } from './Iconos'
import { Tag as Etiqueta } from 'lucide-react'

type Props = { busqueda: string; categoria: string; onCategoria: (c: string) => void; onAgregar: (p: Producto) => void; onCargar: () => void }

export function Catalogo({ busqueda, categoria, onCategoria: setCategoria, onAgregar, onCargar }: Props) {
  const [abierto, setAbierto] = useState<Producto | null>(null)
  const texto = busqueda.trim().toLowerCase()
  const lista = catalogo.filter(
    (p) => (categoria === 'Todo' || p.categoria === categoria) && (!texto || `${p.nombre} ${p.descripcion}`.toLowerCase().includes(texto)),
  )

  return (
    <section className="space-y-4">
      <div className="space-y-1 text-center">
        <h2 className="flex items-center justify-center gap-2 text-2xl font-extrabold uppercase tracking-tight text-violeta-oscuro sm:text-3xl"><Etiqueta className="h-7 w-7" /> Productos de la semana</h2>
        <p className="text-sm text-tinta/70">Precios finales con impuestos y envío · Productos de ejemplo</p>
      </div>
      <div className="sin-barra -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:justify-center">
        {categorias.map((c) => (
          <button key={c} onClick={() => setCategoria(c)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${categoria === c ? 'bg-violeta text-white' : 'bg-white/70 text-tinta hover:bg-white'}`}>{c}</button>
        ))}
      </div>
      {lista.length === 0 && <p className="text-center text-sm text-tinta/70">No encontramos productos con “{busqueda}”.</p>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {lista.map((p) => {
          const final = calcular({ precioUsd: p.precioUsd, envioUsd: p.envioUsd, unidades: 1, medio: 'tarjeta-pesos', margen: 0 }).totalLocal
          return (
            <article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-[#1C1C1C]">
              <button onClick={() => setAbierto(p)} className="aspect-square" aria-label={`Ver ${p.nombre}`}><Miniatura categoria={p.categoria} fondo={p.fondo} className="h-14 w-14" /></button>
              <div className="flex flex-1 flex-col gap-1 p-3">
                <span className="text-[11px] font-semibold uppercase opacity-60">{p.tienda}</span>
                <button onClick={() => setAbierto(p)} className="line-clamp-2 text-left text-sm leading-snug">{p.nombre}</button>
                <p className="text-xl font-extrabold text-violeta dark:text-amarillo">{local(final)}</p>
                <p className="text-[11px] opacity-70">Final con impuestos · {dolares(p.precioUsd)} en la tienda</p>
                <p className="flex items-center gap-1 text-[11px] opacity-70"><Regla className="h-3.5 w-3.5" />{p.medida}</p>
                <button onClick={() => onAgregar(p)} className="mt-auto rounded-lg bg-violeta py-2 text-sm font-bold text-white hover:bg-violeta-oscuro">Agregar</button>
              </div>
            </article>
          )
        })}
        <button onClick={onCargar}
          className="flex min-h-[16rem] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-violeta/40 bg-white/50 p-4 text-center text-tinta transition hover:bg-white">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violeta text-white"><Mas /></span>
          <span className="font-bold">¿No está tu producto?</span>
          <span className="text-sm opacity-70">Cargá el precio que ves en Temu o Shein y sumalo al carrito.</span>
        </button>
      </div>

      {abierto && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 sm:items-center" onClick={() => setAbierto(null)}>
          <div className="w-full max-w-md space-y-3 rounded-t-3xl bg-white p-5 dark:bg-[#1C1C1C] sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-video overflow-hidden rounded-2xl"><Miniatura categoria={abierto.categoria} fondo={abierto.fondo} className="h-16 w-16" /></div>
            <p className="text-xs font-semibold uppercase opacity-60">{abierto.tienda} · {abierto.categoria}</p>
            <h3 className="text-lg font-extrabold">{abierto.nombre}</h3>
            <p className="text-sm">{abierto.descripcion}</p>
            <p className="text-sm"><b>Medida real:</b> {abierto.medida}</p>
            <p className="text-sm">Precio en la tienda: {dolares(abierto.precioUsd)} {abierto.envioUsd > 0 && `+ envío ${dolares(abierto.envioUsd)}`}</p>
            <div className="flex gap-2">
              <button className="boton flex-1" onClick={() => { onAgregar(abierto); setAbierto(null) }}>Agregar al carrito</button>
              <button className="boton-sec" onClick={() => setAbierto(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
