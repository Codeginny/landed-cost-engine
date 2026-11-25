import { useState } from 'react'
import type { Producto, Tienda } from '../config/catalogo'
import { calcularPaquete, dolares, local, type MedioPago } from '../lib/calculo'
import { paisActivo } from '../config/paises'
import { ArrowRight, Aviso, Bolsa, Cerrar, Miniatura } from './Iconos'
import { Contador } from './Contador'
import { ComprarEnTienda } from './ComprarEnTienda'
import { Csat } from './Csat'

export type Linea = { producto: Producto; cantidad: number }
type Props = { lineas: Linea[]; onCantidad: (id: string, cantidad: number) => void; onCerrar: () => void; onSumarme: () => void }


// Lo que cuenta para el envío gratis es el precio de los productos en la tienda, sin impuestos de Aduana.
function EnvioGratis({ tienda, productosLocal }: { tienda: Tienda; productosLocal: number }) {
  const umbral = paisActivo().envioGratis?.[tienda]
  if (!umbral) return null
  const falta = umbral - productosLocal
  const avance = Math.min(100, (productosLocal / umbral) * 100)
  return (
    <div className="space-y-1.5 px-4 pb-3">
      <p className={`text-xs font-semibold ${falta <= 0 ? 'text-emerald-700 dark:text-emerald-400' : ''}`}>
        {falta <= 0 ? `¡Llegaste al envío gratis de ${tienda}!` : `Te faltan ${local(falta)} para el envío gratis de ${tienda}`}
      </p>
      <div className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
        <div className={`h-full rounded-full transition-all ${falta <= 0 ? 'bg-emerald-500' : 'bg-violeta'}`} style={{ width: `${avance}%` }} />
      </div>
    </div>
  )
}

const items = (ls: Linea[]) => ls.map((l) => ({ ...l.producto, cantidad: l.cantidad }))

export function Carrito({ lineas, onCantidad, onCerrar, onSumarme }: Props) {
  const [medio, setMedio] = useState<MedioPago>('tarjeta-pesos')
  const [revendo, setRevendo] = useState(false)
  const [margen, setMargen] = useState(60)
  const [comprando, setComprando] = useState<Tienda | null>(null)

  const tiendas = Array.from(new Set(lineas.map((l) => l.producto.tienda))) as Tienda[]
  const paquetes = tiendas.map((t) => {
    const ls = lineas.filter((l) => l.producto.tienda === t)
    return { tienda: t, lineas: ls, r: calcularPaquete(items(ls), medio) }
  })
  const total = paquetes.reduce((s, p) => s + p.r.totalLocal, 0)
  const otroMedio: MedioPago = medio === 'tarjeta-pesos' ? 'dolares-propios' : 'tarjeta-pesos'
  const totalOtro = paquetes.reduce((s, p) => s + calcularPaquete(items(p.lineas), otroMedio).totalLocal, 0)
  const ahorro = Math.abs(total - totalOtro)
  // Para reventa, cada producto carga su parte proporcional de impuestos y envío del paquete.
  const factor = (p: (typeof paquetes)[number]) => p.r.totalLocal / Math.max(0.01, p.lineas.reduce((s, l) => s + l.producto.precioUsd * l.cantidad, 0))
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0)

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm" onClick={onCerrar}>
      <aside className="flex h-full w-full max-w-md flex-col bg-[#FAFAF7] shadow-2xl dark:bg-[#111111]" onClick={(e) => e.stopPropagation()}>
        <header className="flex items-center justify-between px-5 pb-3 pt-5">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">Tu carrito</h2>
            <p className="text-sm opacity-60">{unidades} {unidades === 1 ? 'producto' : 'productos'} · simulación</p>
          </div>
          <button onClick={onCerrar} aria-label="Cerrar carrito" className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10"><Cerrar className="h-5 w-5" /></button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 pb-5">
          {lineas.length === 0 && (
            <div className="flex flex-col items-center gap-3 py-20 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amarillo/20"><Bolsa className="h-7 w-7" /></span>
              <p className="text-lg font-bold">Tu carrito está vacío</p>
              <p className="max-w-xs text-sm opacity-70">Agregá productos para ver cuánto te sale la compra completa.</p>
              <button className="boton mt-2" onClick={onCerrar}>Ver productos</button>
            </div>
          )}

          {paquetes.map((p) => (
            <section key={p.tienda} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-[#1C1C1C] dark:ring-white/10">
              <div className="flex items-center justify-between border-b border-black/5 px-4 py-3 dark:border-white/10">
                <p className="text-sm font-bold">Paquete {p.tienda}</p>
                <p className="text-sm font-bold">{local(p.r.totalLocal)}</p>
              </div>
              <div className="pt-3">
                <EnvioGratis tienda={p.tienda} productosLocal={p.lineas.reduce((t, l) => t + l.producto.precioUsd * l.cantidad, 0) * paisActivo().cambio} />
              </div>
              <ul className="divide-y divide-black/5 border-t border-black/5 dark:divide-white/10 dark:border-white/10">
                {p.lineas.map(({ producto: pr, cantidad }) => (
                  <li key={pr.id} className="flex gap-3 px-4 py-3">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Miniatura categoria={pr.categoria} fondo={pr.fondo} className="h-7 w-7" /></div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex justify-between gap-2 text-sm">
                        <p className="line-clamp-2 font-medium leading-snug">{pr.nombre}</p>
                        <p className="shrink-0 opacity-60">{dolares(pr.precioUsd)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <Contador valor={cantidad} onCambiar={(n) => onCantidad(pr.id, n)} quitable />
                        {revendo && (
                          <p className="text-right text-xs leading-tight"><span className="opacity-60">Vendelo a</span><br /><b className="text-sm">{local(pr.precioUsd * factor(p) * (1 + margen / 100))}</b></p>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <dl className="grid grid-cols-2 gap-y-1.5 bg-black/[0.02] px-4 py-3 text-sm dark:bg-white/[0.03]">
                <dt className="opacity-60">Productos y envío</dt><dd className="text-right tabular-nums">{dolares(p.r.totalUsd)}</dd>
                <dt className="opacity-60">IVA</dt><dd className="text-right tabular-nums">{dolares(p.r.ivaUsd)}</dd>
                {p.r.derechosUsd > 0 && <><dt className="opacity-60">Tributos por excedente</dt><dd className="text-right tabular-nums">{dolares(p.r.derechosUsd)}</dd></>}
                {p.r.percepcionLocal > 0 && <><dt className="opacity-60">Percepción</dt><dd className="text-right tabular-nums">{local(p.r.percepcionLocal)}</dd></>}
              </dl>
              {p.r.avisos.length > 0 && (
                <ul className="space-y-1.5 border-t border-black/5 px-4 py-3 dark:border-white/10">
                  {p.r.avisos.map((a) => (
                    <li key={a} className="flex gap-2 text-xs text-amber-800 dark:text-amarillo"><Aviso className="mt-px h-4 w-4 shrink-0" />{a}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {lineas.length > 0 && (
            <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 dark:bg-[#1C1C1C] dark:ring-white/10">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span><span className="block text-sm font-bold">Lo voy a revender</span><span className="text-xs opacity-60">Te sugerimos el precio de venta</span></span>
                <span className="relative inline-flex">
                  <input type="checkbox" className="peer sr-only" checked={revendo} onChange={(e) => setRevendo(e.target.checked)} />
                  <span className="h-7 w-12 rounded-full bg-black/15 transition peer-checked:bg-amarillo dark:bg-white/20" />
                  <span className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
                </span>
              </label>
              {revendo && (
                <div className="mt-4 space-y-2 border-t border-black/5 pt-4 dark:border-white/10">
                  <div className="flex items-center justify-between text-sm"><span>Margen de ganancia</span><b className="tabular-nums">{margen}%</b></div>
                  <input type="range" min={10} max={200} step={5} value={margen} onChange={(e) => setMargen(Number(e.target.value))} className="w-full accent-[#E6B800]" />
                  <p className="text-xs opacity-60">El precio incluye la parte de impuestos y envío de cada producto. Importar para revender exige ser Responsable Inscripta e importadora registrada: el monotributo y el courier no alcanzan. Consultá con un contador.</p>
                </div>
              )}
            </section>
          )}
        </div>

        {lineas.length > 0 && (
          <footer className="space-y-4 border-t border-black/10 bg-white px-5 pb-5 pt-4 dark:border-white/10 dark:bg-[#1C1C1C]">
            {paisActivo().percepcionTarjetaPct > 0 && (
              <div className="segmento">
                <button aria-pressed={medio === 'tarjeta-pesos'} onClick={() => setMedio('tarjeta-pesos')}>Tarjeta en pesos</button>
                <button aria-pressed={medio === 'dolares-propios'} onClick={() => setMedio('dolares-propios')}>Dólares propios</button>
              </div>
            )}
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm opacity-60">Total final estimado</p>
                {ahorro > 0 && (
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {medio === 'dolares-propios' ? `Ahorrás ${local(ahorro)}` : `Con dólares ahorrás ${local(ahorro)}`}
                  </p>
                )}
              </div>
              <p className="text-3xl font-extrabold tracking-tight tabular-nums">{local(total)}</p>
            </div>
            <Csat />
            <div className={`grid gap-2 ${paquetes.length > 1 ? 'grid-cols-2' : ''}`}>
              {paquetes.map((p) => (
                <button key={p.tienda} className="boton" onClick={() => setComprando(p.tienda)}>Comprar en {p.tienda} <ArrowRight className="h-4 w-4" /></button>
              ))}
            </div>
            <button className="w-full text-center text-sm font-semibold text-violeta hover:underline dark:text-amarillo" onClick={onSumarme}>Avisame de novedades y ofertas</button>
          </footer>
        )}
      </aside>
      {comprando && (
        <ComprarEnTienda tienda={comprando} lineas={lineas.filter((l) => l.producto.tienda === comprando)} onCerrar={() => setComprando(null)} />
      )}
    </div>
  )
}
