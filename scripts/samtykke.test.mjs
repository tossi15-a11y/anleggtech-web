import test from 'node:test'
import assert from 'node:assert/strict'
import { lagNettleser, lastTs } from './ts-modul.mjs'

const ID = '1190444550303764'
const fraMeta = (skript) => skript.filter((s) => /facebook\.(com|net)/.test(s.src ?? ''))

test('uten svar i banneret lastes ikke Meta-pikselen, og ingen hendelser sendes', async () => {
  const n = lagNettleser()
  const m = await lastTs('src/lib/samtykke.ts')
  assert.equal(m.lesSamtykke(), null)
  m.metaSidevisning('/programvare')
  m.metaHendelse('Lead', { content_category: 'siteview360' }, 'id-1')
  m.metaNedlasting('siteview360', 'mac')
  m.metaKjop('mini5planner')
  assert.equal(n.skript.length, 0)
  assert.equal(n.vindu.fbq, undefined)
})

test('«Kun nødvendige» laster ikke pikselen og stopper Vercel-tellingen', async () => {
  const n = lagNettleser({ lagret: 'necessary' })
  const m = await lastTs('src/lib/samtykke.ts')
  assert.equal(m.lesSamtykke(), 'nodvendige')
  assert.equal(m.analyseAvslatt(), true)
  m.metaSidevisning('/en/siteview360')
  m.metaNedlasting('siteview360', 'windows')
  assert.equal(n.skript.length, 0)
  assert.equal(n.vindu.fbq, undefined)
})

test('«all» fra før Meta-pikselen gjelder ikke Meta, så banneret spør på nytt', async () => {
  const n = lagNettleser({ lagret: 'all' })
  const m = await lastTs('src/lib/samtykke.ts')
  assert.equal(m.lesSamtykke(), null)
  assert.equal(m.analyseAvslatt(), false)
  m.metaSidevisning('/programvare')
  assert.equal(n.skript.length, 0)
})

test('«Godta alle» laster pikselen én gang og sender én PageView per side', async () => {
  const n = lagNettleser()
  const m = await lastTs('src/lib/samtykke.ts')
  m.lagreSamtykke('alle')
  assert.equal(n.lager.get('anleggtech_cookie_consent'), 'all-meta')
  assert.equal(m.lesSamtykke(), 'alle')
  assert.deepEqual(fraMeta(n.skript).map((s) => s.src), ['https://connect.facebook.net/en_US/fbevents.js'])
  assert.equal(n.skript[0].async, true)
  assert.equal(n.vindu.fbq.disablePushState, true)
  assert.deepEqual(n.kø(), [
    ['set', 'autoConfig', false, ID],
    ['init', ID],
    ['track', 'PageView'],
  ])

  m.metaSidevisning('/programvare')
  assert.equal(n.kø().filter((a) => a[1] === 'PageView').length, 1, 'samme side gir ikke ny PageView')
  m.metaSidevisning('/personvern')
  assert.equal(n.kø().filter((a) => a[1] === 'PageView').length, 2)
  assert.equal(n.skript.length, 1, 'skriptet lastes bare én gang')
})

test('nedlasting og «Kjøp Pro» gir hendelser med bare produkt og plattform', async () => {
  const n = lagNettleser({ lagret: 'all-meta' })
  const m = await lastTs('src/lib/samtykke.ts')
  m.metaNedlasting('siteview360', 'windows')
  m.metaNedlasting('mini5planner', 'mac')
  m.metaKjop('siteview360')
  assert.deepEqual(n.kø().slice(2), [
    ['trackCustom', 'Nedlasting', { content_category: 'siteview360', plattform: 'windows' }],
    ['trackCustom', 'Nedlasting', { content_category: 'mini5planner', plattform: 'mac' }],
    ['track', 'InitiateCheckout', { content_category: 'siteview360' }],
  ])
})

test('trukket samtykke stopper pikselen og sletter _fbp og _fbc', async () => {
  const n = lagNettleser()
  const m = await lastTs('src/lib/samtykke.ts')
  m.lagreSamtykke('alle')
  m.lagreSamtykke('nodvendige')
  assert.equal(n.lager.get('anleggtech_cookie_consent'), 'necessary')
  assert.deepEqual(n.kø().at(-1), ['consent', 'revoke'])
  for (const navn of ['_fbp', '_fbc']) {
    assert.ok(n.kapsler.includes(`${navn}=; Max-Age=0; path=/; domain=.anleggtech.no`), navn)
    assert.ok(n.kapsler.includes(`${navn}=; Max-Age=0; path=/`), navn)
  }
  const før = n.kø().length
  m.metaHendelse('Lead', { content_category: 'siteview360' }, 'id-2')
  m.metaSidevisning('/en/siteview360')
  assert.equal(n.kø().length, før, 'ingen hendelser etter at samtykket er trukket')

  m.lagreSamtykke('alle')
  assert.deepEqual(n.kø().slice(før), [['consent', 'grant'], ['track', 'PageView']])
  assert.equal(n.skript.length, 1)
})

test('fotteksten kan åpne banneret igjen', async () => {
  const n = lagNettleser({ lagret: 'all-meta' })
  const m = await lastTs('src/lib/samtykke.ts')
  m.visSamtykke()
  assert.deepEqual(n.hendelser, [m.VIS_SAMTYKKE])
})

test('piksel-ID-en er 1190444550303764 når VITE_META_PIXEL_ID ikke er satt', async () => {
  lagNettleser()
  const m = await lastTs('src/lib/samtykke.ts')
  assert.equal(m.META_PIKSEL_ID, ID)
})
