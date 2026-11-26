import { useEffect, useState } from 'react'
import { Catalogo } from './componentes/Catalogo'
import { Carrito, type Linea } from './componentes/Carrito'
import { CargarProducto } from './componentes/CargarProducto'
import { Reglas } from './componentes/Reglas'
import { Encuesta } from './componentes/Encuesta'
import { Bolsa, Calculator, Luna, Lupa, Sol } from './componentes/Iconos'
import { Tiendas, MediosDePago } from './componentes/Tiendas'
import { Planes } from './componentes/Planes'
import { Panel } from './componentes/Panel'
import { marca } from './config/marca'
import { elegirPais, paises, type CodigoPais } from './config/paises'
import { categorias } from './config/catalogo'
import { Baby, PenTool, CircleCheck, CircleHelp, FileText, Gem, Headphones, Package, Shirt, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Truck, Briefcase, MessageCircle, Gift, House, PartyPopper, Scale, Store } from 'lucide-react'
import type { Producto } from './config/catalogo'
import { registrar } from './lib/almacen'

type PedidoInstalar = Event & { prompt: () => Promise<void> }

const queHacemos = [
  [Calculator, 'Sumamos IVA, percepción y envío a cada producto, en pesos.'],
  [Store, 'No vendemos ni cobramos: la compra la hacés en la tienda oficial.'],
  [Scale, 'Usamos las reglas públicas vigentes y te decimos de dónde salen.'],
] as const

const paraQuien = [
  [House, 'Para tu casa'], [Gift, 'Para regalar'], [PartyPopper, 'Para un cumple o evento'], [Truck, 'Para mudarte'], [Briefcase, 'Para tu emprendimiento'],
] as const

const pasos = [
  ['Elegí los productos', 'Del catálogo, o cargando el precio que ves en Temu o Shein.'],
  ['Armá tu carrito', 'Sumá todo lo que querés comprar. Separamos cada tienda porque viajan en paquetes distintos.'],
  ['Mirá el total final', 'En pesos, con IVA, percepción y envío. Y comparás si te conviene pagar con tarjeta o con dólares.'],
]

const ventajas = [
  ['/fotos/precio-final.jpg', 'Precio final real', 'Impuestos, percepción y envío incluidos, en pesos, antes de pagar.'],
  ['/fotos/carrito.jpg', 'Tu carrito completo', 'Sumá productos de Temu y Shein y mirá el total de cada paquete.'],
  ['/fotos/aduana.jpg', 'Sin sorpresas en la Aduana', 'Te avisamos si pasás la franquicia o el límite de unidades.'],
  ['/fotos/tarjeta.jpg', 'Tarjeta o dólares', 'Comparás cuánto te sale con cada medio de pago.'],
  ['/fotos/tamano.jpg', 'Tamaño real', 'La medida de cada producto, para que no te llegue en miniatura.'],
  ['/fotos/reventa.jpg', 'Si revendés', 'Calculás tu costo por unidad y tu margen, y te contamos qué papeles necesitás.'],
]

function temaInicial(): 'claro' | 'oscuro' {
  try {
    return localStorage.getItem('tema') === 'oscuro' ? 'oscuro' : 'claro'
  } catch {
    return 'claro'
  }
}

const iconoCategoria: Record<string, LucideIcon> = {
  Hogar: House, Ropa: Shirt, Chicos: Baby, Cotillón: PartyPopper, Accesorios: Gem, Tecnología: Headphones, Belleza: Sparkles, Librería: PenTool,
}

const ir = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export default function App() {
  const [ruta, setRuta] = useState(() => location.hash)
  useEffect(() => {
    const cambiar = () => setRuta(location.hash)
    window.addEventListener('hashchange', cambiar)
    return () => window.removeEventListener('hashchange', cambiar)
  }, [])
  return ruta === '#panel' ? <Panel /> : <Inicio />
}

function Inicio() {
  const [instalar, setInstalar] = useState<PedidoInstalar | null>(null)
  const [tema, setTema] = useState(temaInicial)
  const [busqueda, setBusqueda] = useState('')
  const [lineas, setLineas] = useState<Linea[]>([])
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [cargando, setCargando] = useState(false)
  const [categoria, setCategoria] = useState('Todo')
  const [pais, setPais] = useState<CodigoPais>('AR')
  const cambiarPais = (c: CodigoPais) => { elegirPais(c); setPais(c); registrar({ tipo: 'pais', datos: { pais: c } }) }

  const contactar = () => {
    if (!marca.whatsapp) return ir('sumate')
    registrar({ tipo: 'whatsapp' })
    window.open(`https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(marca.mensajeWhatsapp)}`, '_blank', 'noopener')
  }

  useEffect(() => {
    registrar({ tipo: 'visita' })
    const guardar = (e: Event) => { e.preventDefault(); setInstalar(e as PedidoInstalar) }
    window.addEventListener('beforeinstallprompt', guardar)
    return () => window.removeEventListener('beforeinstallprompt', guardar)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'oscuro')
    try { localStorage.setItem('tema', tema) } catch { /* sin almacenamiento, sólo no se recuerda */ }
  }, [tema])

  const agregar = (p: Producto, cantidad = 1) => {
    setLineas((ls) => ls.some((l) => l.producto.id === p.id)
      ? ls.map((l) => (l.producto.id === p.id ? { ...l, cantidad: l.cantidad + cantidad } : l))
      : [...ls, { producto: p, cantidad }])
    registrar({ tipo: 'carrito', datos: { producto: p.id } })
  }
  const cambiarCantidad = (id: string, cantidad: number) =>
    setLineas((ls) => (cantidad <= 0 ? ls.filter((l) => l.producto.id !== id) : ls.map((l) => (l.producto.id === id ? { ...l, cantidad } : l))))
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0)

  const elegirCategoria = (c: string) => { setCategoria(c); ir('catalogo') }

  return (
    <>
      <div className="bg-violeta text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:text-sm">
          <nav className="flex min-w-0 gap-4 whitespace-nowrap">
            <button onClick={() => ir('como-funciona')} className="hidden items-center gap-1.5 hover:underline sm:inline-flex"><CircleHelp className="h-4 w-4" />Cómo funciona</button>
            <button onClick={() => ir('planes')} className="inline-flex items-center gap-1.5 hover:underline"><PartyPopper className="h-4 w-4" />Eventos y mudanzas</button>
            <button onClick={() => ir('reglas')} className="hidden items-center gap-1.5 hover:underline sm:inline-flex"><FileText className="h-4 w-4" />Reglas</button>
            <button onClick={() => ir('sumate')} className="inline-flex items-center gap-1.5 hover:underline"><MessageCircle className="h-4 w-4" />Contacto</button>
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden font-semibold text-amarillo lg:inline">Compras en cantidad · Sin mínimo · Gratis</span>
            <div className="flex shrink-0 rounded-full bg-white/10 p-0.5" role="group" aria-label="País">
              {Object.values(paises).map((p) => (
                <button key={p.codigo} onClick={() => cambiarPais(p.codigo)} aria-pressed={pais === p.codigo} title={p.nombre}
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold transition ${pais === p.codigo ? 'bg-amarillo text-tinta' : 'text-white/80 hover:text-white'}`}>{p.codigo}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-[#111111]/95">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-6">
          <a href="#" className="flex shrink-0 items-center gap-2" aria-label="Lupa Mayorista, inicio">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violeta text-amarillo"><Lupa className="h-5 w-5" strokeWidth={2.75} /></span>
            <span className="hidden leading-none sm:block">
              <span className="block text-xl font-extrabold tracking-tight text-violeta dark:text-white">Lupa</span>
              <span className="mt-1.5 block text-[10px] font-bold uppercase tracking-[0.25em] text-violeta/70 dark:text-amarillo">Mayorista</span>
            </span>
          </a>
          <div className="flex min-w-0 flex-1 overflow-hidden rounded-xl bg-black/[0.04] ring-1 ring-black/10 focus-within:ring-violeta dark:bg-white/5 dark:ring-white/15">
            <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="¿Qué estás buscando?" aria-label="Buscar productos"
              className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-neutral-500" onFocus={() => ir('catalogo')} />
            <button className="bg-violeta px-3.5 text-white" aria-label="Buscar" onClick={() => ir('catalogo')}><Lupa className="h-4 w-4" /></button>
          </div>
          <button onClick={() => setTema(tema === 'claro' ? 'oscuro' : 'claro')} aria-label={tema === 'claro' ? 'Activar modo oscuro' : 'Activar modo claro'} className="p-1 text-violeta dark:text-amarillo">
            {tema === 'claro' ? <Luna /> : <Sol />}
          </button>
          <button onClick={() => setCarritoAbierto(true)} aria-label={`Abrir carrito (${unidades})`} className="relative flex items-center gap-1.5 p-1 text-violeta dark:text-amarillo">
            <Bolsa />
            <span className="hidden text-sm font-semibold sm:inline">Carrito</span>
            {unidades > 0 && <span className="absolute -top-1 left-4 flex h-5 min-w-5 items-center justify-center rounded-full bg-amarillo px-1 text-[11px] font-bold text-tinta">{unidades}</span>}
          </button>
        </div>
        <nav className="sin-barra mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 pb-2.5 text-xs font-bold uppercase tracking-wide sm:justify-center">
          {categorias.filter((c) => c !== 'Todo').map((c) => (
            <button key={c} onClick={() => elegirCategoria(c)} className="shrink-0 hover:text-violeta dark:hover:text-amarillo">{c}</button>
          ))}
        </nav>
      </header>

      <main className="pb-28">
        <div className="mx-auto max-w-6xl space-y-10 px-4 pt-6">
          <section className="relative overflow-hidden rounded-3xl bg-violeta px-6 py-10 text-white sm:px-12 sm:py-14">
            <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
            <div aria-hidden className="absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-amarillo/20" />
            <div className="relative max-w-2xl space-y-6">
              <h1 className="text-[1.9rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
                Mirá cuánto te queda cada producto en <span className="text-amarillo">pesos finales</span> y tu margen de ganancia, antes de comprar en Temu o Shein.
              </h1>
              <ul className="space-y-2 text-lg">
                {['Impuestos y envío incluidos', 'Ideal para compras grandes: eventos y mudanzas', 'Sin sorpresas en la Aduana'].map((t) => (
                  <li key={t} className="flex items-center gap-2"><CircleCheck className="h-6 w-6 shrink-0 fill-amarillo text-violeta" />{t}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <button className="boton" onClick={() => ir('catalogo')}>Ver productos</button>
                {instalar && (
                  <button className="rounded-xl px-5 py-3 font-semibold text-white/85 hover:text-white"
                    onClick={() => { instalar.prompt(); registrar({ tipo: 'instalar' }); setInstalar(null) }}>Instalar app</button>
                )}
              </div>
            </div>
          </section>

          <section className="grid grid-cols-4 gap-2 sm:mx-auto sm:max-w-3xl sm:gap-4">
            {categorias.filter((c) => c !== 'Todo').map((c) => {
              const Icono = iconoCategoria[c] ?? Package
              return (
                <button key={c} onClick={() => elegirCategoria(c)}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-white px-1 py-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-[#1C1C1C] dark:ring-white/10">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violeta-claro text-violeta dark:bg-violeta/30 dark:text-amarillo"><Icono className="h-5 w-5" /></span>
                  <span className="text-[10px] font-bold uppercase tracking-wide sm:text-xs">{c}</span>
                </button>
              )
            })}
          </section>
        </div>

        <div id="catalogo" className="mt-10 scroll-mt-28 bg-amarillo py-10">
          <div className="mx-auto max-w-6xl px-4">
            <Catalogo busqueda={busqueda} categoria={categoria} onCategoria={setCategoria} onAgregar={(p) => agregar(p)} onCargar={() => setCargando(true)} />
          </div>
        </div>

        <div className="mx-auto max-w-6xl space-y-14 px-4 pt-12">
          <Planes onVer={elegirCategoria} />

          <section id="como-funciona" className="scroll-mt-28 space-y-6">
            <h2 className="titulo text-center">Cómo funciona</h2>
            <ol className="grid gap-3 sm:grid-cols-3">
              {pasos.map(([titulo, texto], i) => (
                <li key={titulo} className="tarjeta flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violeta text-lg font-extrabold text-amarillo">{i + 1}</span>
                  <div><p className="font-bold">{titulo}</p><p className="mt-1 text-sm opacity-70">{texto}</p></div>
                </li>
              ))}
            </ol>
            <div className="grid gap-3 sm:grid-cols-3">
              {queHacemos.map(([Icono, texto]) => (
                <p key={texto} className="flex items-start gap-3 rounded-2xl bg-violeta-claro p-4 text-sm dark:bg-violeta/20">
                  <Icono className="mt-0.5 h-5 w-5 shrink-0 text-violeta dark:text-amarillo" />{texto}
                </p>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {paraQuien.map(([Icono, texto]) => (
                <span key={texto} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm ring-1 ring-black/5 dark:bg-[#1C1C1C] dark:ring-white/10">
                  <Icono className="h-4 w-4 text-violeta dark:text-amarillo" />{texto}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="titulo text-center">Qué ganás</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ventajas.map(([foto, titulo, texto]) => (
                <article key={titulo} className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-[#1C1C1C] dark:ring-white/10">
                  <img src={foto} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <div className="space-y-1 p-5">
                    <p className="text-lg font-extrabold tracking-tight">{titulo}</p>
                    <p className="text-sm opacity-70">{texto}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <Reglas />

          <section className="grid gap-6 overflow-hidden rounded-3xl bg-amarillo p-6 text-tinta sm:grid-cols-[1fr_auto] sm:items-center sm:p-10">
            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">El aliado que tu emprendimiento necesita</h2>
              <p className="max-w-xl text-lg">En {marca.nombre} te ayudamos a comprar en cantidad: el costo real de cada producto, cómo dividir tus envíos y las reglas para que no haya sorpresas. Sin mínimo de compra.</p>
              <p className="font-bold">Empezá hoy: es gratis y no necesitás registrarte.</p>
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-violeta px-6 py-4 font-bold text-white transition hover:bg-violeta-oscuro" onClick={contactar}>
              <MessageCircle className="h-5 w-5" /> {marca.whatsapp ? 'Hablemos por WhatsApp' : 'Quiero que me contacten'}
            </button>
          </section>

          <Tiendas />
          <MediosDePago />
          <div id="sumate" className="scroll-mt-28"><Encuesta /></div>
        </div>

        <footer className="mt-16 bg-violeta py-8 text-center text-xs text-white/80">
          <div className="mx-auto max-w-6xl space-y-1 px-4">
            <p className="text-sm font-bold text-white">{marca.nombre} · {marca.dominio}</p>
            <p><a href="#panel" className="underline">Panel de métricas</a></p>
            <p>{marca.nombre} no está afiliada a Temu ni a Shein. Las marcas pertenecen a sus dueños.</p>
          </div>
        </footer>
      </main>

      <button onClick={contactar} aria-label="Contacto"
        className={`fixed right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-violeta text-white shadow-lg transition hover:bg-violeta-oscuro ${unidades > 0 && !carritoAbierto ? 'bottom-24' : 'bottom-5'}`}>
        <MessageCircle className="h-6 w-6" />
      </button>

      {unidades > 0 && !carritoAbierto && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-[#1C1C1C]/95">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <p className="text-sm"><b>{unidades} {unidades === 1 ? 'producto' : 'productos'}</b> en tu carrito</p>
            <button className="boton" onClick={() => setCarritoAbierto(true)}>Ver total final</button>
          </div>
        </div>
      )}
      {carritoAbierto && (
        <Carrito lineas={lineas} onCantidad={cambiarCantidad} onCerrar={() => setCarritoAbierto(false)}
          onSumarme={() => { setCarritoAbierto(false); setTimeout(() => ir('sumate'), 50) }} />
      )}
      {cargando && <CargarProducto onAgregar={agregar} onCerrar={() => setCargando(false)} />}
    </>
  )
}
