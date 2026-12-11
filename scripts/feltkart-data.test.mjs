import test from 'node:test'
import assert from 'node:assert/strict'
import { coordinates, fieldDetails, fieldLanguage, parseFieldMap } from '../public/mini5planner/feltkart-data.js'
import { copy } from '../public/mini5planner/feltkart-tekst.js'

const point = '#v=1&lat=-12.25&lon=179.8'

test('feltkartet bevarer manuelt punkt uten å legge til tid, kurs eller radius', () => {
  const data = parseFieldMap(point)
  assert.deepEqual(data, { lat: -12.25, lon: 179.8 })
  assert.equal(coordinates(data), '-12.250000, 179.800000')
  assert.deepEqual(fieldDetails(data, 'nb'), [])
})

test('målte og antatte kurser holdes atskilt og kjente nullverdier beholdes', () => {
  const data = parseFieldMap(point + '&t=2026-12-11T04%3A13%3A07.000Z&dir=360&r=0&axis=44.8')
  assert.deepEqual(data, { lat: -12.25, lon: 179.8, t: '2026-12-11T04:13:07.000Z', dir: 0, r: 0, axis: 44.8 })
  for (const lang of Object.keys(copy)) {
    const rows = fieldDetails(data, lang)
    assert.deepEqual(rows.map(r => r.key), ['t', 'dir', 'r', 'axis'])
    assert.match(rows[0].value, /04:13:07 UTC/)
    assert.equal(rows[1].value, '0°')
    assert.equal(rows[2].value, '0 m')
    assert.deepEqual(Object.keys(copy[lang]).sort(), Object.keys(copy.en).sort())
  }
})

test('ufullstendige, ugyldige og tvetydige søkelenker avvises', () => {
  for (const hash of ['', '#', '#lat=1&lon=2', '#v=2&lat=1&lon=2', '#v=1&lon=2', '#v=1&lat=0&lon=', '#v=1&lat=91&lon=0', '#v=1&lat=-2&lon=-180.1',
    point + '&lat=70', point + '&dir=Infinity', point + '&dir=361', point + '&axis=23', point + '&r=-1', point + '&r=2e8', point + '&r=0x20',
    point + '&t=2026-02-30T04:00:00Z', point + '&t=2026-05-03T12:30:45', point + '&t=zzz']) {
    assert.equal(parseFieldMap(hash), null, hash)
  }
})

test('språket i appen følger med, og ukjent språk bruker nettleserens språk', () => {
  assert.equal(fieldLanguage(point + '&lang=pl', 'en-US'), 'pl')
  assert.equal(fieldLanguage(point + '&lang=constructor', 'nn-NO'), 'nb')
  assert.equal(fieldLanguage('', 'fr-CA'), 'fr')
  assert.equal(fieldLanguage('', 'ru-RU'), 'en')
})
