import { useState } from 'react'
import { registrar } from '../lib/almacen'

const usos = ['Para mí o mi casa', 'Para regalar', 'Para un evento', 'Para mudarme', 'Me gustaría revender']
const rubros = ['Ropa y accesorios', 'Hogar y organización', 'Cotillón y eventos', 'Bebés y chicos', 'Belleza', 'Tecnología', 'Otro']
const montos = ['Todavía no compro', 'Menos de USD 100', 'USD 100 a 300', 'Más de USD 300']
const dolores = ['No sé cuánto me sale al final', 'Me llegan cosas más chicas', 'Los límites de la Aduana', 'Cuándo me conviene pagar con dólares', 'Saber si es una oferta de verdad']

export function Encuesta() {
  const [uso, setUso] = useState('')
  const [rubro, setRubro] = useState<string[]>([])
  const [monto, setMonto] = useState('')
  const [dolor, setDolor] = useState('')
  const [contacto, setContacto] = useState('')
  const [enviada, setEnviada] = useState(false)

  if (enviada)
    return <section className="tarjeta text-center"><p className="text-2xl font-extrabold">¡Gracias!</p><p className="mt-2">Te avisamos apenas abramos.</p></section>

  const chip = (activo: boolean) => `rounded-full border px-3 py-1.5 text-sm ${activo ? 'border-amarillo bg-amarillo text-tinta font-semibold' : 'border-neutral-300 dark:border-neutral-600'}`

  return (
    <section className="tarjeta space-y-4">
      <div className="space-y-1"><p className="etiqueta">Lista de espera</p><h2 className="titulo">¿Te sirvió? Avisamos cuando abramos</h2></div>
      <div><p className="mb-2 text-sm font-semibold">¿Para qué comprás afuera?</p>
        <div className="flex flex-wrap gap-2">{usos.map((u) => <button key={u} className={chip(uso === u)} onClick={() => setUso(u)}>{u}</button>)}</div></div>
      <div><p className="mb-2 text-sm font-semibold">¿Qué solés comprar?</p>
        <div className="flex flex-wrap gap-2">{rubros.map((r) => (
          <button key={r} className={chip(rubro.includes(r))} onClick={() => setRubro(rubro.includes(r) ? rubro.filter((x) => x !== r) : [...rubro, r])}>{r}</button>))}</div></div>
      <div><p className="mb-2 text-sm font-semibold">¿Cuánto comprás afuera por mes?</p>
        <div className="flex flex-wrap gap-2">{montos.map((m) => <button key={m} className={chip(monto === m)} onClick={() => setMonto(m)}>{m}</button>)}</div></div>
      <div><p className="mb-2 text-sm font-semibold">¿Qué es lo que más te complica?</p>
        <div className="flex flex-wrap gap-2">{dolores.map((d) => <button key={d} className={chip(dolor === d)} onClick={() => setDolor(d)}>{d}</button>)}</div></div>
      <label className="block text-sm font-semibold">Tu mail o WhatsApp
        <input className="campo mt-1" value={contacto} onChange={(e) => setContacto(e.target.value)} placeholder="Para avisarte cuando abramos" /></label>
      <button className="boton w-full disabled:opacity-50" disabled={!contacto || !uso || !monto || !dolor}
        onClick={() => { registrar({ tipo: 'encuesta', datos: { uso, rubro, monto, dolor, contacto } }); setEnviada(true) }}>Quiero que me avisen</button>
      <p className="text-xs opacity-60">Sólo lo usamos para avisarte. No compartimos tus datos.</p>
    </section>
  )
}
