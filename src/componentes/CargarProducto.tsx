import { useState } from 'react'
import type { Producto, Tienda } from '../config/catalogo'
import { Cerrar } from './Iconos'
import { Contador } from './Contador'

type Props = { onAgregar: (p: Producto, cantidad: number) => void; onCerrar: () => void }

// Para productos que no están en el catálogo: la persona copia el nombre y el precio que ve en la tienda.
export function CargarProducto({ onAgregar, onCerrar }: Props) {
  const [nombre, setNombre] = useState('')
  const [tienda, setTienda] = useState<Tienda>('Temu')
  const [precio, setPrecio] = useState('')
  const [envio, setEnvio] = useState('')
  const [cantidad, setCantidad] = useState(1)
  const [link, setLink] = useState('')
  const precioUsd = Number(precio.replace(',', '.'))
  const valido = nombre.trim() && precioUsd > 0

  const agregar = () => {
    onAgregar({
      id: `propio-${Date.now()}`, nombre: nombre.trim(), tienda, categoria: 'Cargado por vos', precioUsd,
      envioUsd: Number(envio.replace(',', '.')) || 0, descripcion: '', medida: '', link: /^https?:\/\//.test(link.trim()) ? link.trim() : undefined, fondo: '#F1F1EE',
    }, cantidad)
    onCerrar()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center" onClick={onCerrar}>
      <div className="w-full max-w-md space-y-5 rounded-t-3xl bg-white p-6 dark:bg-[#1C1C1C] sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold">Cargá un producto de la tienda</h3>
            <p className="mt-1 text-sm opacity-70">Copiá el nombre y el precio en dólares tal como aparecen en Temu o Shein.</p>
          </div>
          <button onClick={onCerrar} aria-label="Cerrar" className="rounded-full p-1.5 hover:bg-black/5 dark:hover:bg-white/10"><Cerrar className="h-5 w-5" /></button>
        </div>
        <div className="segmento">
          {(['Temu', 'Shein'] as const).map((t) => <button key={t} aria-pressed={tienda === t} onClick={() => setTienda(t)}>{t}</button>)}
        </div>
        <label className="block text-sm font-semibold">Nombre del producto
          <input className="campo mt-1.5 font-normal" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej.: Organizador de cocina" autoFocus /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-semibold">Precio (USD)
            <input className="campo mt-1.5 font-normal" inputMode="decimal" value={precio} onChange={(e) => setPrecio(e.target.value)} placeholder="0,00" /></label>
          <label className="block text-sm font-semibold">Envío (USD)
            <input className="campo mt-1.5 font-normal" inputMode="decimal" value={envio} onChange={(e) => setEnvio(e.target.value)} placeholder="Gratis" /></label>
        </div>
        <label className="block text-sm font-semibold">Link del producto <span className="font-normal opacity-60">(opcional)</span>
          <input className="campo mt-1.5 font-normal" inputMode="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://…" /></label>
        <div className="flex items-center justify-between text-sm font-semibold">
          Cantidad
          <div className="flex items-center gap-3">
            <Contador valor={cantidad} onCambiar={(n) => setCantidad(Math.max(1, n))} />
          </div>
        </div>
        <button className="boton w-full" disabled={!valido} onClick={agregar}>Agregar al carrito</button>
      </div>
    </div>
  )
}
