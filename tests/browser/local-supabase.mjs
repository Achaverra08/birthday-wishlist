// Puente local para probar la app sin tocar el proyecto real: PostgREST auténtico y un inicio de sesión de prueba.
import { createHmac } from 'node:crypto'
import http from 'node:http'
const { JWT_SECRET, ADMIN_ID, POSTGREST = 'http://127.0.0.1:3901' } = process.env
const b64 = (v) => Buffer.from(typeof v === 'string' ? v : JSON.stringify(v)).toString('base64url')
const token = (claims) => { const h = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64(claims)}`; return `${h}.${createHmac('sha256', JWT_SECRET).update(h).digest('base64url')}` }
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' }
http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return res.writeHead(204, cors).end()
  const body = Buffer.concat(await Array.fromAsync(req))
  if (req.url.startsWith('/rest/v1')) {
    const auth = req.headers.authorization?.includes('.') ? { authorization: req.headers.authorization } : {}
    const { host, connection, 'content-length': _l, authorization: _a, ...headers } = req.headers
    const r = await fetch(POSTGREST + req.url.slice(8), { method: req.method, headers: { ...headers, ...auth }, body: body.length ? body : undefined })
    return res.writeHead(r.status, { ...cors, 'content-type': r.headers.get('content-type') ?? 'application/json' }).end(Buffer.from(await r.arrayBuffer()))
  }
  const json = (status, value) => res.writeHead(status, { ...cors, 'content-type': 'application/json' }).end(JSON.stringify(value))
  if (req.url.startsWith('/auth/v1/token')) {
    const { email, password } = JSON.parse(body)
    if (password !== 'clave-de-prueba') return json(400, { code: 'invalid_credentials', error_code: 'invalid_credentials', msg: 'Invalid login credentials' })
    const sub = email.startsWith('admin') ? ADMIN_ID : '00000000-0000-4000-8000-000000000001'
    const exp = Math.floor(Date.now() / 1000) + 3600
    return json(200, { access_token: token({ sub, role: 'authenticated', aud: 'authenticated', exp }), token_type: 'bearer', expires_in: 3600, expires_at: exp, refresh_token: 'x', user: { id: sub, email } })
  }
  if (req.url.startsWith('/auth/v1/logout')) return res.writeHead(204, cors).end()
  json(404, {})
}).listen(3900)
