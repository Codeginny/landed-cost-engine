import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { cotizar } from './src/api/cotizar'

// Guardado local mientras no hay base de datos: cada respuesta es una línea en data/respuestas.jsonl.
// Cuando haya Supabase, sólo cambia src/lib/almacen.ts.
function almacenLocal(): Plugin {
  const archivo = path.resolve('data/respuestas.jsonl')
  return {
    name: 'almacen-local',
    configureServer(server) {
      // Misma API que la función serverless de producción (api/cotizar.ts).
      server.middlewares.use('/api/cotizar', (req, res) => {
        let cuerpo = ''
        req.on('data', (c) => (cuerpo += c))
        req.on('end', () => {
          res.setHeader('Content-Type', 'application/json')
          if (req.method !== 'POST') { res.statusCode = 405; return res.end(JSON.stringify({ ok: false, errores: ['Usá POST con un cuerpo JSON.'] })) }
          let datos: unknown
          try { datos = JSON.parse(cuerpo) } catch { res.statusCode = 400; return res.end(JSON.stringify({ ok: false, errores: ['JSON inválido.'] })) }
          const r = cotizar(datos)
          res.statusCode = r.ok ? 200 : 400
          res.end(JSON.stringify(r))
        })
      })
      server.middlewares.use('/api/respuestas', (req, res) => {
        if (req.method === 'POST') {
          let cuerpo = ''
          req.on('data', (c) => (cuerpo += c))
          req.on('end', () => {
            try {
              const dato = { visitante: 'anonimo', ...JSON.parse(cuerpo), recibido: new Date().toISOString() }
              fs.mkdirSync(path.dirname(archivo), { recursive: true })
              fs.appendFileSync(archivo, JSON.stringify(dato) + '\n')
              res.statusCode = 201
              res.end('{"ok":true}')
            } catch {
              res.statusCode = 400
              res.end('{"ok":false}')
            }
          })
          return
        }
        const lineas = fs.existsSync(archivo) ? fs.readFileSync(archivo, 'utf8').trim().split('\n').filter(Boolean) : []
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(lineas.map((l) => JSON.parse(l))))
      })
    },
  }
}

export default defineConfig({ plugins: [react(), almacenLocal()] })
