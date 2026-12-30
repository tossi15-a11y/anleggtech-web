import test from 'node:test'
import assert from 'node:assert/strict'
import { lastTs } from './ts-modul.mjs'

const { hentSiteviewPriser, proPris, proTilbud } = await lastTs('src/lib/siteviewPriser.ts')
const start = Date.parse('2026-12-31T23:00:00Z')
const slutt = Date.parse('2027-01-30T23:00:00Z')
const vanlig = { nok: 99000, eur: 8900, usd: 9900, gbp: 7900 }
const januar = { nok: 49500, eur: 4450, usd: 4950, gbp: 3950 }
const svar = { produkt: 'siteview360-pro', priser: januar, na: start, nesteBytte: slutt, januar: true }

test('prisene hentes uten informasjonskapsler og mellomlagring ved begge norske midnattsskifter', async (t) => {
  const signal = new AbortController().signal
  let data
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(url, 'https://siteview360-lisens.vercel.app/api/priser')
    assert.equal(init.cache, 'no-store')
    assert.equal(init.credentials, 'omit')
    assert.equal(init.method ?? 'GET', 'GET')
    assert.equal(init.signal, signal)
    return Response.json(data)
  })
  for (const [na, nesteBytte, aktiv] of [[start - 1, start, false], [start, slutt, true], [slutt - 1, slutt, true], [slutt, null, false]]) {
    data = { ...svar, na, nesteBytte, januar: aktiv, priser: aktiv ? januar : vanlig }
    const pris = await hentSiteviewPriser(signal)
    assert.deepEqual(pris, data)
    assert.equal(proPris(pris, 'nb'), aktiv ? '495 kr' : '990 kr')
    assert.equal(proPris(pris, 'en'), aktiv ? '€44.50 / $49.50 / £39.50' : '€89 / $99 / £79')
    const tilbud = proTilbud(pris, 'en', 'Pro', '/en/siteview360#pro')
    assert.equal(tilbud.length, 4)
    for (const t of tilbud) {
      assert.equal(t.priceValidUntil, aktiv ? '2027-01-30' : undefined)
      assert.equal(Number(t.price) * 100, data.priser[t.priceCurrency.toLowerCase()])
    }
    assert.deepEqual(proTilbud(pris, 'nb', 'Pro', '/programvare#pro').map(t => t.priceCurrency), ['NOK'])
  }
})

test('ingen Pro-pris i strukturert data ved forhåndsrendring eller mangelfullt svar', async (t) => {
  let data
  t.mock.method(globalThis, 'fetch', async () => data ? Response.json(data) : new Response(null, { status: 503 }))
  assert.deepEqual(proTilbud(null, 'nb', 'Pro', '/programvare#pro'), [])
  for (data of [null, {}, { ...svar, produkt: 'annet' }, { ...svar, priser: { ...januar, nok: 0 } },
    { ...svar, priser: { ...januar, usd: 49.5 } }, { ...svar, priser: { nok: 49500 } },
    { ...svar, januar: false }, { ...svar, na: slutt }, { ...svar, nesteBytte: null }]) {
    assert.equal(await hentSiteviewPriser(new AbortController().signal), null)
  }
})
