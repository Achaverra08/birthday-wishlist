// Prueba permisos y concurrencia. Uso: DATABASE_URL=postgres://... node tests/security/database.test.mjs
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { after, test } from 'node:test'
import pg from 'pg'

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 40 })
after(() => pool.end())
const ADMIN = randomUUID(), STRANGER = randomUUID()

const as = async (role, sub, work) => {
  const c = await pool.connect()
  try {
    await c.query('begin')
    await c.query("select set_config('request.jwt.claim.sub', $1, true)", [sub ?? ''])
    await c.query(`set local role ${role}`)
    const result = await work(c)
    await c.query('commit')
    return result
  } catch (error) { await c.query('rollback'); throw error } finally { c.release() }
}
const anon = (sql, args) => as('anon', null, (c) => c.query(sql, args))
const admin = (sql, args) => as('authenticated', ADMIN, (c) => c.query(sql, args))
const stranger = (sql, args) => as('authenticated', STRANGER, (c) => c.query(sql, args))
const denied = (promise) => assert.rejects(promise, { code: '42501' })
const newGift = async (over = '') => (await pool.query(`insert into gifts (name${over && ', ' + over.split('=')[0]}) values ('Prueba'${over && ', ' + over.split('=')[1]}) returning id`)).rows[0].id
const reserve = async (gift, contact, request = randomUUID()) =>
  (await anon('select reserve_gift($1, $2, $3, $4) r', [gift, request, 'Invitado', contact])).rows[0].r
const phone = () => '3' + String(Math.floor(Math.random() * 1e9)).padStart(9, '0')

test('preparación', async () => {
  await pool.query('insert into auth.users values ($1), ($2)', [ADMIN, STRANGER])
  await pool.query('insert into private.admins values ($1)', [ADMIN])
})
test('el invitado no lee reservas, estado interno ni administradores', async () => {
  await denied(anon('select * from reservations'))
  await denied(anon('select status from gifts'))
  await denied(anon('select * from private.admins'))
  await anon('select id, name, is_available from gifts')
})
test('el invitado no escribe en ninguna tabla ni usa funciones del panel', async () => {
  const gift = await newGift()
  await denied(anon("update gifts set name = 'x'"))
  await denied(anon("insert into gifts (name) values ('x')"))
  await denied(anon('delete from gifts'))
  await denied(anon("insert into payment_methods (provider, account_number, holder_name) values ('a','b','c')"))
  await denied(anon("update wishlist_settings set title = 'x'"))
  for (const fn of ['release_reservation', 'mark_gift_received', 'undo_gift_received']) await denied(anon(`select ${fn}($1)`, [gift]))
  await denied(anon("select save_gift(null, '{}', '[]')"))
  await denied(anon("insert into storage.objects (bucket_id, name) values ('wishlist-media', 'x')"))
  await denied(anon("insert into realtime.messages (topic, extension) values ('wishlist', 'broadcast')"))
})
test('una cuenta que no es administradora tampoco puede', async () => {
  const gift = await newGift(); await reserve(gift, phone())
  assert.equal((await stranger('select * from reservations')).rowCount, 0)
  assert.equal((await stranger("update gifts set name = 'x'")).rowCount, 0)
  assert.equal((await stranger('select is_admin() a')).rows[0].a, false)
  await denied(stranger('select release_reservation($1)', [gift]))
  await denied(stranger("select save_gift(null, '{\"name\":\"x\"}', '[]')"))
})
test('regalos y cuentas ocultos no se ven', async () => {
  const gift = await newGift('is_published=false')
  await pool.query("insert into gift_photos (gift_id, url) values ($1, 'https://x.co/a.jpg')", [gift])
  assert.equal((await anon('select id from gifts where id = $1', [gift])).rowCount, 0)
  assert.equal((await anon('select id from gift_photos where gift_id = $1', [gift])).rowCount, 0)
  assert.equal(await reserve(gift, phone()), 'unavailable')
})
test('30 reservas simultáneas del mismo regalo: gana una', async () => {
  for (let round = 0; round < 10; round++) {
    const gift = await newGift()
    const results = await Promise.all(Array.from({ length: 30 }, () => reserve(gift, phone())))
    assert.equal(results.filter((r) => r === 'reserved').length, 1)
    assert.equal(results.filter((r) => r === 'unavailable').length, 29)
    assert.equal((await pool.query('select 1 from reservations where gift_id = $1 and released_at is null', [gift])).rowCount, 1)
  }
})
test('límite de 3 por contacto, también en simultáneo y con otro formato', async () => {
  const number = phone(), gifts = await Promise.all(Array.from({ length: 8 }, () => newGift()))
  const forms = [number, `+57 ${number}`, `57${number}`, `${number.slice(0, 3)} ${number.slice(3)}`]
  const results = await Promise.all(gifts.map((gift, i) => reserve(gift, forms[i % 4])))
  assert.equal(results.filter((r) => r === 'reserved').length, 3)
  assert.equal(results.filter((r) => r === 'limit_reached').length, 5)
})
test('repetir la misma petición no crea otra reserva', async () => {
  const gift = await newGift(), contact = phone(), request = randomUUID()
  assert.deepEqual(await Promise.all([1, 2, 3].map(() => reserve(gift, contact, request))), ['reserved', 'reserved', 'reserved'])
  assert.equal(await reserve(gift, phone(), request), 'unavailable')
})
test('datos inválidos y metas de ahorro no se apartan', async () => {
  const gift = await newGift()
  for (const bad of ['hola mundo', '123', '', 'a@b']) assert.equal(await reserve(gift, bad), 'invalid_data')
  assert.equal(await reserve(await newGift('savings_goal=914000'), phone()), 'unavailable')
  await assert.rejects(pool.query("insert into gifts (name, purchase_options) values ('x', '[{\"label\":\"x\",\"url\":\"javascript:alert(1)\"}]')"), { code: '23514' })
})
test('el administrador ve, libera, recibe, guarda y elimina', async () => {
  const gift = await newGift(), contact = phone(); await reserve(gift, contact)
  const state = async () => (await admin('select status from gifts where id = $1', [gift])).rows[0]?.status
  assert.equal((await admin('select guest_contact from reservations where gift_id = $1', [gift])).rows[0].guest_contact, contact)
  await denied(admin("update gifts set status = 'available' where id = $1", [gift]))
  await assert.rejects(admin('delete from gifts where id = $1', [gift]), { code: 'P0001' })
  await admin('select mark_gift_received($1)', [gift]); assert.equal(await state(), 'received')
  await admin('select undo_gift_received($1)', [gift]); assert.equal(await state(), 'reserved')
  await admin('select release_reservation($1)', [gift]); assert.equal(await state(), 'available')
  assert.equal(await reserve(gift, phone()), 'reserved')
  await admin('select release_reservation($1)', [gift])
  const draft = { name: 'Nuevo', description: '', specs: [], priority: 'high', is_published: true, savings_goal: 10, savings_current: 4 }
  await admin('select save_gift($1, $2, $3)', [gift, draft, JSON.stringify([{ url: 'https://x.co/a.jpg' }, { url: 'https://x.co/b.jpg' }])])
  assert.equal((await anon('select 1 from gift_photos where gift_id = $1', [gift])).rowCount, 2)
  await assert.rejects(admin('select save_gift($1, $2, $3)', [gift, { ...draft, name: 'Roto' }, JSON.stringify([{ url: 'mala' }])]))
  assert.equal((await admin('select name from gifts where id = $1', [gift])).rows[0].name, 'Nuevo')
  assert.ok((await admin("select save_gift(null, $1, '[]') id", [draft])).rows[0].id)
  await admin('delete from gifts where id = $1', [gift]); assert.equal(await state(), undefined)
})
test('cualquiera suma una visita, solo el administrador ve el total', async () => {
  const totals = async () => (await admin('select visit_totals() t')).rows[0].t
  const before = await totals()
  await Promise.all([1, 2, 3].map(() => anon('select count_visit()')))
  assert.deepEqual(await totals(), { total: before.total + 3, today: before.today + 3 })
  await denied(anon('select visit_totals()')); await denied(anon('select * from private.daily_visits'))
})
test('los avisos en vivo no llevan datos personales y solo se escuchan en su canal', async () => {
  const { rows } = await pool.query('select distinct jsonb_object_keys(payload) k from realtime.messages order by 1')
  assert.deepEqual(rows.map(({ k }) => k), ['gift_id', 'is_available'])
  const listen = (topic) => as('anon', null, async (c) => { await c.query("select set_config('realtime.topic', $1, true)", [topic]); return (await c.query('select 1 from realtime.messages limit 1')).rowCount })
  assert.equal(await listen('wishlist'), 1); assert.equal(await listen('otro'), 0)
})
