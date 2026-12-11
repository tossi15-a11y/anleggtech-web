import assert from 'node:assert/strict'
import test from 'node:test'
import { fieldMapView, hasN50Coverage, n50Request, renderFieldMap } from '../public/mini5planner/feltkart-map.js'

test('kartutsnittet plasserer observasjonen i sentrum med plass til hele søkeradiusen', () => {
  const point = { lat: 60.18, lon: 5.47, r: 350 }
  const { parts, span, ring, metresPerPixel } = fieldMapView(point)
  assert.equal(parts.length, 1)
  const query = new URL(parts[0].url).searchParams
  const [west, south, east, north] = query.get('BBOX').split(',').map(Number)
  const R = 6378137
  assert.ok(Math.abs((west + east) / (2 * R) * 180 / Math.PI - point.lon) < 1e-8)
  assert.ok(Math.abs(Math.atan(Math.sinh((south + north) / (2 * R))) * 180 / Math.PI - point.lat) < 1e-8)
  assert.ok(ring.length >= 60)
  assert.ok(ring.every(({ x, y }) => Math.max(Math.abs(x), Math.abs(y)) / span < 0.4))
  assert.ok(ring[0].y > 0 && Math.abs(ring[0].x) < 1e-7)
  assert.ok(Math.abs(ring[0].y * 1024 / span * metresPerPixel - point.r) < 1)
  assert.equal(query.get('SRS'), 'EPSG:3857')
  assert.equal(query.get('LAYERS'), 'OSM-WMS')
})

test('begge sider av datolinjen blir med i ett sammenhengende kart', () => {
  for (const lon of [-180, -179.999, 179.999, 180]) {
    const { parts } = fieldMapView({ lat: -16.8, lon })
    const [left, right] = parts
    assert.equal(parts.length, 2)
    assert.equal(left.start, 0)
    assert.equal(left.width, right.start)
    assert.equal(left.width + right.width, 512)
    const box = part => new URL(part.url).searchParams.get('BBOX').split(',').map(Number)
    assert.ok(box(left)[0] < box(left)[2])
    assert.ok(box(right)[0] < box(right)[2])
    assert.ok(Math.abs(box(left)[2] + box(right)[0]) < 1e-5)
    assert.ok(box(left)[2] > 20037508)
  }
})

test('manglende eller null søkeradius gir et lokalt kart uten beregnet sirkel', () => {
  for (const r of [undefined, 0]) {
    const view = fieldMapView({ lat: 0, lon: 0, r })
    assert.equal(view.ring.length, 0)
    assert.ok(Math.abs(view.metresPerPixel * 1024 - 700) < 1e-6)
  }
})

test('ugyldig eller utilgjengelig kart vises ikke som lagret', async t => {
  for (const data of [{ lat: 89, lon: 0 }, { lat: 0, lon: 181 }, { lat: 84, lon: 15, r: 150000 }]) {
    assert.throws(() => fieldMapView(data), RangeError)
  }
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response('<ServiceException/>', {
    headers: { 'content-type': 'application/vnd.ogc.se_xml' },
  }))
  const canvas = { width: 0, height: 0 }
  await assert.rejects(renderFieldMap(canvas, { lat: 60, lon: 5 }), /Map image unavailable/)
  assert.equal(canvas.width, 0)
  assert.deepEqual(fetch.mock.calls.map(call => new URL(call.arguments[0]).hostname), [
    'wms.geonorge.no', 'ows.terrestris.de',
  ])
})

test('det norske kartet bruker kun frigitte N50-kartlag, med transparent bakgrunn for dekningskontroll', () => {
  const point = { lat: 60.413, lon: 5.349 }
  const view = fieldMapView(point)
  const url = new URL(n50Request(point, view).url)
  assert.equal(url.hostname, 'wms.geonorge.no')
  const layers = url.searchParams.get('LAYERS').split(',')
  assert(layers.every(name => name.startsWith('N50')))
  assert(layers.includes('N50Hoydekurver') && layers.includes('N50Veger'))
  assert.equal(url.searchParams.get('TRANSPARENT'), 'TRUE')
  assert.equal(url.searchParams.get('BBOX'), new URL(view.parts[0].url).searchParams.get('BBOX'))
  assert.equal(n50Request({ lat: 40, lon: -74 }, view), null)
})

test('utenfor dekningen og ved delvis kart brukes den globale reserven', () => {
  assert.equal(hasN50Coverage(new Uint8ClampedArray(80)), false)
  assert.equal(hasN50Coverage(new Uint8ClampedArray(80).fill(255)), false)
  const data = new Uint8ClampedArray(80).fill(255)
  data[8] = 50
  assert.equal(hasN50Coverage(data), true)
  data[3] = 0
  assert.equal(hasN50Coverage(data), false)
})
