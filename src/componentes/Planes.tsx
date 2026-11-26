import { useState } from 'react'
import { Cake, Crown, Gem, GlassWater, PartyPopper, Truck, type LucideIcon } from 'lucide-react'
import { paisActivo } from '../config/paises'
import { ArrowRight, Aviso } from './Iconos'

type Plan = { id: string; nombre: string; Icono: LucideIcon; titulo: string; ideas: string[]; categoria: string }

const planes: Plan[] = [
  { id: '15', nombre: '15 años', Icono: Crown, categoria: 'Cotillón', titulo: 'Tu fiesta de 15, con el presupuesto claro', ideas: ['Centros de mesa y luces', 'Cotillón y props para fotos', 'Souvenirs y bolsitas', 'Accesorios para la quinceañera'] },
  { id: 'bodas', nombre: 'Bodas', Icono: Gem, categoria: 'Cotillón', titulo: 'Deco de casamiento sin pagar de más', ideas: ['Guirnaldas de luces', 'Centros de mesa', 'Carteles de bienvenida', 'Souvenirs para invitados'] },
  { id: 'cumple', nombre: 'Cumpleaños', Icono: Cake, categoria: 'Cotillón', titulo: 'Todo para el cumple en un solo carrito', ideas: ['Globos y arcos', 'Toppers y deco de torta', 'Vajilla temática', 'Piñata y sorpresitas'] },
  { id: 'despedida', nombre: 'Despedidas', Icono: GlassWater, categoria: 'Cotillón', titulo: 'Despedida de soltera o soltero', ideas: ['Bandas y coronas', 'Props para fotos', 'Remeras o accesorios iguales', 'Juegos y cotillón'] },
  { id: 'cotillon', nombre: 'Cotillón', Icono: PartyPopper, categoria: 'Cotillón', titulo: 'Cotillón para cualquier festejo', ideas: ['Globos y guirnaldas', 'Pistolas de confeti', 'Vinchas y anteojos', 'Velas y bengalas frías'] },
  { id: 'mudanza', nombre: '¿Te mudás?', Icono: Truck, categoria: 'Hogar', titulo: 'Armá la deco de tu casa nueva', ideas: ['Cortinas y almohadones', 'Espejos y lámparas', 'Organizadores de cocina y placard', 'Toallas, alfombras y textiles'] },
]

// Alerta de compra personal: estas compras no necesitan monotributo, pero tienen límites.
export function LimitesPersonales() {
  const p = paisActivo()
  return (
    <div className="rounded-2xl bg-violeta-claro p-4 text-sm dark:bg-violeta/20">
      <p className="flex items-center gap-2 font-bold text-violeta dark:text-amarillo"><Aviso className="h-4 w-4" />Compras para uso personal en {p.nombre}. Tené en cuenta:</p>
      <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
        {p.unidadesMax && <li>• Hasta <b>{p.unidadesMax} unidades iguales</b> por envío (los packs cuentan como 1).</li>}
        <li>• Hasta <b>USD {p.umbralUsd}</b> por envío sin pagar aranceles{p.ivaSoloSobreUmbral ? ' ni IVA' : ' (el IVA se paga igual)'}.</li>
        {p.enviosPorAnio && <li>• <b>{p.enviosPorAnio} envíos</b> con franquicia por persona y por año.</li>}
        {p.maxEnvioUsd && <li>• Máximo <b>USD {p.maxEnvioUsd.toLocaleString(p.locale)}</b> por envío. Si es más grande, dividilo en otro envío o en otra tienda.</li>}
      </ul>
    </div>
  )
}

export function Planes({ onVer }: { onVer: (categoria: string) => void }) {
  const [elegido, setElegido] = useState(planes[0])
  return (
    <section id="planes" className="scroll-mt-28 space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="titulo">¿Para qué estás comprando?</h2>
        <p className="opacity-70">Elegí tu ocasión y te armamos la lista con los límites claros.</p>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {planes.map((p) => (
          <button key={p.id} onClick={() => setElegido(p)} aria-pressed={elegido.id === p.id}
            className={`flex flex-col items-center gap-2 rounded-2xl px-1 py-4 text-xs font-bold transition ${elegido.id === p.id ? 'bg-violeta text-white shadow-md' : 'bg-white shadow-sm ring-1 ring-black/5 hover:-translate-y-0.5 dark:bg-[#1C1C1C] dark:ring-white/10'}`}>
            <p.Icono className={`h-6 w-6 ${elegido.id === p.id ? 'text-amarillo' : 'text-violeta dark:text-amarillo'}`} />{p.nombre}
          </button>
        ))}
      </div>
      <div className="tarjeta space-y-4">
        <h3 className="text-xl font-extrabold tracking-tight">{elegido.titulo}</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {elegido.ideas.map((i) => <li key={i} className="flex items-center gap-2 text-sm"><span className="h-1.5 w-1.5 rounded-full bg-amarillo-oscuro" />{i}</li>)}
        </ul>
        <LimitesPersonales />
        <button className="boton" onClick={() => onVer(elegido.categoria)}>{elegido.id === 'mudanza' ? 'Ver productos para tu casa nueva' : `Ver productos para ${elegido.nombre.toLowerCase()}`} <ArrowRight className="h-4 w-4" /></button>
      </div>
    </section>
  )
}
