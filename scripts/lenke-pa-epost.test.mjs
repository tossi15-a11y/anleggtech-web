import test from 'node:test'
import assert from 'node:assert/strict'
import { lagNettleser, lastTs } from './ts-modul.mjs'

const svar = (status) => async () => ({ ok: status >= 200 && status < 300, status })
const leads = (n) => n.kø().filter((a) => a[0] === 'track' && a[1] === 'Lead')

test('Lead sendes til Meta når lisensserveren har svart OK, uten e-postadressen', async (t) => {
  const n = lagNettleser({ lagret: 'all-meta', sokestreng: '?utm_source=meta&utm_campaign=sv360-des&utm_content=h1-nb' })
  const fetch = t.mock.method(globalThis, 'fetch', svar(200))
  const { bestillLenke, LENKE_ENDEPUNKT } = await lastTs('src/lib/lenkePaEpost.ts')

  assert.equal(await bestillLenke('ola@example.com', 'nb', ''), 'sendt')

  const [url, init] = fetch.mock.calls[0].arguments
  assert.equal(url, LENKE_ENDEPUNKT)
  assert.deepEqual(JSON.parse(init.body), { epost: 'ola@example.com', sprak: 'nb', kilde: 'meta:h1-nb', nettside: '' })
  const [lead] = leads(n)
  assert.deepEqual(lead.slice(0, 3), ['track', 'Lead', { content_category: 'siteview360' }])
  assert.match(lead[3].eventID, /^[0-9a-f-]{36}$/)
  assert.doesNotMatch(JSON.stringify(n.kø()), /ola@example\.com/)
})

test('ingen Lead når serveren avviser adressen eller feiler', async (t) => {
  const n = lagNettleser({ lagret: 'all-meta' })
  const { bestillLenke } = await lastTs('src/lib/lenkePaEpost.ts')
  t.mock.method(globalThis, 'fetch', svar(400))
  assert.equal(await bestillLenke('feil@adresse', 'en', ''), 'ugyldig')
  t.mock.method(globalThis, 'fetch', svar(500))
  assert.equal(await bestillLenke('kari@example.com', 'en', ''), 'feil')
  t.mock.method(globalThis, 'fetch', async () => { throw new TypeError('Failed to fetch') })
  assert.equal(await bestillLenke('kari@example.com', 'en', ''), 'feil')
  assert.equal(leads(n).length, 0)
})

test('uten samtykke sendes lenka, men ingenting går til Meta', async (t) => {
  const n = lagNettleser()
  t.mock.method(globalThis, 'fetch', svar(200))
  const { bestillLenke } = await lastTs('src/lib/lenkePaEpost.ts')
  assert.equal(await bestillLenke('ola@example.com', 'nb', ''), 'sendt')
  assert.equal(n.vindu.fbq, undefined)
  assert.equal(n.skript.length, 0)
})
