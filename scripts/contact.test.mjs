import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import ts from 'typescript'

const source = await readFile(new URL('../api/contact.ts', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
})
const { default: handler, nullstillBrems } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)

function response() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; return this },
    status(code) { this.statusCode = code; return this },
    json(body) { this.body = body; return this },
  }
}

const HEADERS = { origin: 'https://www.anleggtech.no', 'x-real-ip': '192.0.2.1' }

function post(body, headers = HEADERS) {
  return { method: 'POST', headers, body }
}

function medNokkel(t) {
  const oldKey = process.env.RESEND_API_KEY
  process.env.RESEND_API_KEY = 'local-test-only'
  t.after(() => { if (oldKey === undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY = oldKey })
}

function stille(t) {
  t.mock.method(console, 'log', () => {})
  t.mock.method(console, 'error', () => {})
}

test.beforeEach(() => nullstillBrems())

const valid = { navn: 'Test', epost: 'test@example.com', melding: 'Hei' }
for (const [name, body] of [
  ['missing', undefined], ['null', null], ['array', []], ['string', 'null'],
  ['numeric message', { ...valid, melding: 123 }],
  ['blank name', { ...valid, navn: '  ' }],
  ['invalid company', { ...valid, bedrift: {} }],
  ['invalid phone', { ...valid, telefon: 123 }],
  ['invalid email', { ...valid, epost: 'ikke-en-adresse' }],
  ['too long name', { ...valid, navn: 'x'.repeat(101) }],
  ['too long company', { ...valid, bedrift: 'x'.repeat(151) }],
  ['too long phone', { ...valid, telefon: '1'.repeat(41) }],
  ['too long message', { ...valid, melding: 'x'.repeat(5001) }],
]) {
  test(`rejects ${name} before contacting email provider`, async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected network request') })
    const res = response()
    await handler(post(body), res)
    assert.equal(res.statusCode, 400)
    assert.equal(fetch.mock.callCount(), 0)
  })
}

for (const [name, headers] of [
  ['missing origin', { 'x-real-ip': '192.0.2.1' }],
  ['foreign origin', { origin: 'https://spam.example', 'x-real-ip': '192.0.2.1' }],
  ['look-alike origin', { origin: 'https://www.anleggtech.no.spam.example' }],
  ['foreign referer', { referer: 'https://spam.example/skjema' }],
]) {
  test(`rejects ${name}`, async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected network request') })
    const res = response()
    await handler(post(valid, headers), res)
    assert.equal(res.statusCode, 403)
    assert.equal(fetch.mock.callCount(), 0)
  })
}

test('accepts apex domain, previews and referer from the site', async (t) => {
  medNokkel(t)
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({ ok: true }))
  for (const headers of [
    { origin: 'https://anleggtech.no' },
    { origin: 'https://anleggtech-web-git-main-anleggtech.vercel.app' },
    { origin: 'http://localhost:5173' },
    { referer: 'https://www.anleggtech.no/#kontakt' },
  ]) {
    const res = response()
    await handler(post(valid, { ...headers, 'x-real-ip': `198.51.100.${fetch.mock.callCount()}` }), res)
    assert.equal(res.statusCode, 200, JSON.stringify(headers))
  }
  assert.equal(fetch.mock.callCount(), 4)
})

test('honeypot gives the same answer as success but sends nothing', async (t) => {
  medNokkel(t)
  stille(t)
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected network request') })
  const res = response()
  await handler(post({ ...valid, nettadresse: 'https://spam.example' }), res)
  assert.equal(res.statusCode, 200)
  assert.deepEqual(res.body, { success: true })
  assert.equal(fetch.mock.callCount(), 0)
})

test('valid contact escapes all HTML while preserving line breaks', async (t) => {
  medNokkel(t)
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({ ok: true }))
  const res = response()
  await handler(post({ ...valid, navn: '<em>Test</em>', bedrift: '<b>Firma</b>', telefon: '"123"', melding: '<img src=x>\nA & B', nettadresse: '' }), res)
  assert.equal(res.statusCode, 200)
  assert.deepEqual(res.body, { success: true })
  assert.equal(fetch.mock.callCount(), 1)
  const payload = JSON.parse(fetch.mock.calls[0].arguments[1].body)
  assert.ok(payload.html.includes('&lt;em&gt;Test&lt;/em&gt;'))
  assert.ok(payload.html.includes('&lt;b&gt;Firma&lt;/b&gt;'))
  assert.ok(payload.html.includes('&quot;123&quot;'))
  assert.ok(payload.html.includes('&lt;img src=x&gt;<br />A &amp; B'))
  assert.ok(!payload.html.includes('<img'))
  assert.equal(payload.reply_to, valid.epost)
})

test('subject stays on one line', async (t) => {
  medNokkel(t)
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({ ok: true }))
  await handler(post({ ...valid, navn: 'Ola\r\nBcc: x@example.com', bedrift: 'Firma\nAS' }), response())
  const payload = JSON.parse(fetch.mock.calls[0].arguments[1].body)
  assert.equal(payload.subject, 'Ny henvendelse fra Ola Bcc: x@example.com (Firma AS)')
})

test('the same IP is slowed down after five sends', async (t) => {
  medNokkel(t)
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({ ok: true }))
  const svar = []
  for (let i = 0; i < 6; i++) {
    const res = response()
    await handler(post(valid), res)
    svar.push(res)
  }
  assert.deepEqual(svar.map((r) => r.statusCode), [200, 200, 200, 200, 200, 429])
  assert.ok(svar[5].headers['retry-after'])
  assert.equal(fetch.mock.callCount(), 5)
  const annenIp = response()
  await handler(post(valid, { ...HEADERS, 'x-real-ip': '192.0.2.2' }), annenIp)
  assert.equal(annenIp.statusCode, 200)
})

test('total sends per instance are capped across IPs', async (t) => {
  medNokkel(t)
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({ ok: true }))
  const koder = []
  for (let i = 0; i < 31; i++) {
    const res = response()
    await handler(post(valid, { ...HEADERS, 'x-forwarded-for': `203.0.113.${i}, 10.0.0.1`, 'x-real-ip': undefined }), res)
    koder.push(res.statusCode)
  }
  assert.equal(koder.filter((k) => k === 200).length, 30)
  assert.equal(koder[30], 429)
  assert.equal(fetch.mock.callCount(), 30)
})

test('network error from Resend gives a JSON error instead of a crash', async (t) => {
  medNokkel(t)
  stille(t)
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('nede') })
  const res = response()
  await handler(post(valid), res)
  assert.equal(res.statusCode, 502)
  assert.ok(res.body.error)
})

test('error status from Resend gives 502', async (t) => {
  medNokkel(t)
  stille(t)
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 429, text: async () => 'quota' }))
  const res = response()
  await handler(post(valid), res)
  assert.equal(res.statusCode, 502)
})

test('GET never sends an email', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected network request') })
  const res = response()
  await handler({ method: 'GET', headers: HEADERS, body: valid }, res)
  assert.equal(res.statusCode, 405)
  assert.equal(fetch.mock.callCount(), 0)
})
