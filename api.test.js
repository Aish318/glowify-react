import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { initSchema, openDb } from '../src/db.js'
import { seed } from '../src/seed.js'
import { createApp } from '../src/app.js'

let server, base
const call = async (path, { method = 'GET', body, token } = {}) => {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  })
  return { status: res.status, data: await res.json() }
}

const customer = { fullName: 'Ayesha Khan', email: 'ayesha@example.com', mobile: '0300 1234567', address: 'House 5, Street 2', city: 'Lahore', province: 'Punjab', postal: '54000' }

before(async () => {
  const db = openDb(':memory:')
  await initSchema(db)
  await seed(db)
  server = createApp(db).listen(0)
  base = `http://localhost:${server.address().port}`
})
after(() => server.close())

test('products: list, filter, sort, bestsellers, single', async () => {
  assert.equal((await call('/api/products')).data.length, 15)
  const serums = (await call('/api/products?category=serums&sort=low')).data
  assert.equal(serums.length, 5)
  assert.ok(serums[0].price <= serums[1].price)
  assert.deepEqual((await call('/api/products/bestsellers')).data.map((p) => p.id).sort(), ['c1', 'm1', 's1'])
  assert.equal((await call('/api/products/s1')).data.name, 'Vitamin C Serum')
  assert.equal((await call('/api/products/nope')).status, 404)
  assert.equal((await call('/api/categories')).data.length, 3)
})

test('auth: register, duplicate, login, wrong password, me', async () => {
  const reg = await call('/api/auth/register', { method: 'POST', body: { name: 'Sara', email: 'Sara@Example.com', password: 'secret1' } })
  assert.equal(reg.status, 201)
  assert.equal(reg.data.user.email, 'sara@example.com')
  assert.equal((await call('/api/auth/register', { method: 'POST', body: { name: 'Sara', email: 'sara@example.com', password: 'secret1' } })).status, 409)
  assert.equal((await call('/api/auth/register', { method: 'POST', body: { name: 'S', email: 'bad', password: '1' } })).status, 400)
  assert.equal((await call('/api/auth/login', { method: 'POST', body: { email: 'sara@example.com', password: 'wrongpass' } })).status, 401)
  const login = await call('/api/auth/login', { method: 'POST', body: { email: 'sara@example.com', password: 'secret1' } })
  assert.equal(login.status, 200)
  assert.equal((await call('/api/auth/me', { token: login.data.token })).data.user.name, 'Sara')
  assert.equal((await call('/api/auth/me')).status, 401)
})

test('orders: server recalculates totals, ignores client prices, guest ok', async () => {
  // s1 = 2200 x2 = 4400 -> free shipping
  const o = await call('/api/orders', { method: 'POST', body: { items: [{ id: 's1', qty: 2 }], customer, paymentMethod: 'cod', price: 1, total: 1 } })
  assert.equal(o.status, 201)
  assert.equal(o.data.subtotal, 4400)
  assert.equal(o.data.shipping, 0)
  assert.equal(o.data.total, 4400)
  assert.match(o.data.number, /^GLW-\d{5}$/)

  // c2 = 1250 -> shipping 250
  const small = await call('/api/orders', { method: 'POST', body: { items: [{ id: 'c2', qty: 1 }], customer, paymentMethod: 'card' } })
  assert.equal(small.data.shipping, 250)
  assert.equal(small.data.total, 1500)
})

test('orders: validation and unknown product', async () => {
  assert.equal((await call('/api/orders', { method: 'POST', body: { items: [], customer, paymentMethod: 'cod' } })).status, 400)
  assert.equal((await call('/api/orders', { method: 'POST', body: { items: [{ id: 'zzz', qty: 1 }], customer, paymentMethod: 'cod' } })).status, 400)
  assert.equal((await call('/api/orders', { method: 'POST', body: { items: [{ id: 's1', qty: 1 }], customer: { ...customer, mobile: '12345' }, paymentMethod: 'cod' } })).status, 400)
})

test('promo codes apply on validate and order', async () => {
  const v = await call('/api/promo/validate', { method: 'POST', body: { code: 'glow10', subtotal: 2000 } })
  assert.equal(v.data.discount, 200)
  assert.equal((await call('/api/promo/validate', { method: 'POST', body: { code: 'FAKE', subtotal: 2000 } })).status, 404)
  const o = await call('/api/orders', { method: 'POST', body: { items: [{ id: 's1', qty: 1 }], customer, paymentMethod: 'cod', promoCode: 'GLOW10' } })
  assert.equal(o.data.discount, 220)
  assert.equal(o.data.total, 2200 - 220 + 250)
})

test('my orders are private to the user', async () => {
  const a = (await call('/api/auth/register', { method: 'POST', body: { name: 'A User', email: 'a@x.com', password: 'secret1' } })).data
  const b = (await call('/api/auth/register', { method: 'POST', body: { name: 'B User', email: 'b@x.com', password: 'secret1' } })).data
  const o = await call('/api/orders', { method: 'POST', token: a.token, body: { items: [{ id: 'm1', qty: 1 }], customer, paymentMethod: 'cod' } })
  assert.equal((await call('/api/orders', { token: a.token })).data.length, 1)
  assert.equal((await call('/api/orders', { token: b.token })).data.length, 0)
  assert.equal((await call(`/api/orders/${o.data.number}`, { token: b.token })).status, 403)
  assert.equal((await call(`/api/orders/${o.data.number}`, { token: a.token })).status, 200)
  assert.equal((await call('/api/orders')).status, 401)
})
