// Función serverless (Vercel): POST /api/cotizar
import type { IncomingMessage, ServerResponse } from 'node:http'
import { cotizar } from '../src/api/cotizar'

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json')
  if (req.method !== 'POST') {
    res.statusCode = 405
    return res.end(JSON.stringify({ ok: false, errores: ['Usá POST con un cuerpo JSON.'] }))
  }
  const r = cotizar(req.body)
  res.statusCode = r.ok ? 200 : 400
  res.end(JSON.stringify(r))
}
