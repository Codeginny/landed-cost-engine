import { useState } from 'react'
import { tiendaInicio, type Tienda } from '../config/catalogo'
import { dolares } from '../lib/calculo'
import { registrar } from '../lib/almacen'
import { ArrowRight, Cerrar, Miniatura } from './Iconos'
import { CircleCheck, ExternalLink } from 'lucide-react'
import type { Linea } from './Carrito'

type Props = { tienda: Tienda; lineas: Linea[]; onCerrar: () => void }

// No se puede cargar el carrito de la tienda desde afuera: la persona abre cada producto
// (con tu link de afiliado) y lo agrega allá. Acá la guiamos y marcamos lo que ya agregó.
export function ComprarEnTienda({ tienda, lineas, onCerrar }: Props) {
  const [listos, setListos] = useState<string[]>([])
  const abrir = (l: Linea) => {
    window.open(l.producto.link ?? tiendaInicio[tienda], '_blank', 'noopener')
    registrar({ tipo: 'ir-tienda', datos: { tienda, producto: l.producto.id, conLink: Boolean(l.producto.link) } })
    if (!listos.includes(l.producto.id)) setListos([...listos, l.producto.id])
  }
  const completos = listos.length === lineas.length

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center" onClick={(e) => { e.stopPropagation(); onCerrar() }}>
      <div className="flex max-h-[90vh] w-full max-w-md flex-col rounded-t-3xl bg-white dark:bg-[#1C1C1C] sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 p-5 pb-3">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight">Comprar en {tienda}</h3>
            <p className="mt-1 text-sm opacity-70">Abrí cada producto y agregalo al carrito de {tienda}. Después pagás todo junto allá.</p>
          </div>
          <button onClick={onCerrar} aria-label="Cerrar" className="rounded-full p-1.5 hover:bg-black/5 dark:hover:bg-white/10"><Cerrar className="h-5 w-5" /></button>
        </div>

        <div className="px-5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>{listos.length} de {lineas.length} abiertos</span>
            {completos && <span className="text-emerald-700 dark:text-emerald-400">¡Listo! Ya podés pagar en {tienda}</span>}
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
            <div className="h-full rounded-full bg-violeta transition-all" style={{ width: `${(listos.length / lineas.length) * 100}%` }} />
          </div>
        </div>

        <ol className="flex-1 space-y-2 overflow-y-auto p-5">
          {lineas.map((l, i) => {
            const listo = listos.includes(l.producto.id)
            return (
              <li key={l.producto.id} className="flex items-center gap-3 rounded-2xl bg-black/[0.03] p-3 dark:bg-white/5">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl"><Miniatura categoria={l.producto.categoria} fondo={l.producto.fondo} className="h-6 w-6" /></div>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="truncate font-medium">{i + 1}. {l.producto.nombre}</p>
                  <p className="text-xs opacity-60">Cantidad: {l.cantidad} · {dolares(l.producto.precioUsd)} c/u</p>
                  {!l.producto.link && <p className="text-xs opacity-60">Sin link: se abre {tienda} para buscarlo.</p>}
                </div>
                <button onClick={() => abrir(l)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-sm font-bold transition ${listo ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-violeta text-white hover:bg-violeta-oscuro'}`}>
                  {listo ? <><CircleCheck className="h-4 w-4" />Abierto</> : <>Abrir<ExternalLink className="h-4 w-4" /></>}
                </button>
              </li>
            )
          })}
        </ol>

        <div className="border-t border-black/10 p-5 dark:border-white/10">
          <button className="boton w-full" onClick={() => (completos ? onCerrar() : abrir(lineas.find((l) => !listos.includes(l.producto.id))!))}>
            {completos ? 'Volver a mi carrito' : 'Abrir el siguiente'} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
