import assert from 'node:assert/strict'
import test from 'node:test'
import { lastTs } from './ts-modul.mjs'

const { estimate, example, cameras } = await lastTs('src/lib/mini5plannerDemo.ts')
const { demoCopy } = await lastTs('src/lib/mini5plannerDemoCopy.ts')

test('webdemoen gir samme tall som Mini5Planner på eksempelområdet', () => {
  for (const [id, photos, seconds] of [['mini5pro', 86, 664], ['mini4pro', 90, 551], ['air3s', 86, 664]]) {
    const plan = estimate(example, 80, id)
    assert.equal(plan.points.length, photos)
    assert.equal(Math.round(plan.seconds), seconds)
    assert.equal(plan.batteries, 1)
    assert.equal(Math.round(plan.area), 46669)
    const { project } = plan
    assert.equal(project.type, 'Mini5Planner')
    assert.equal(project.version, 1)
    assert.equal(project.droneId, id)
    assert.deepEqual(project.camera, cameras[id].camera)
    assert.equal(project.params.interval_s, 0)
    assert.equal(project.params.terrainFollow, false)
    assert.equal(project.params.altitude_m, 80)
    assert.deepEqual(project.takeoff, example[0])
    assert.deepEqual(project.polygon, example)
    assert.equal(project.license, undefined)
  }
})

test('justering av høyde oppdaterer bilder, tid og batterier', () => {
  const high = estimate(example, 120, 'mini5pro')
  const low = estimate(example, 30, 'mini5pro')
  assert.ok(low.points.length > high.points.length)
  assert.ok(low.seconds > high.seconds)
  assert.ok(low.batteries > high.batteries)
})

test('avviser tomme, kryssende, store og ugyldige områder før eksport', () => {
  const [a,b,c,d] = example
  assert.equal(estimate([], 80, 'mini5pro').error, 'draw')
  assert.equal(estimate([a,c,b,d], 80, 'mini5pro').error, 'invalid')
  assert.equal(estimate([a,a,b,c], 80, 'mini5pro').error, 'invalid')
  assert.equal(estimate([a,b,{lat:NaN,lng:0}], 80, 'mini5pro').error, 'invalid')
  assert.equal(estimate([a,b,{lat:67,lng:5}], 80, 'mini5pro').error, 'size')
  assert.equal(estimate(example, 180, 'mini5pro').project, undefined)
})

test('konkavt område får ikke bildepunkter i innhakket', () => {
  const polygon = [[0,0],[4,0],[4,1],[1,1],[1,3],[4,3],[4,4],[0,4]].map(([x,y]) => ({
    lng: 5 + x / 1000, lat: 60 + y / 1000,
  }))
  const plan = estimate(polygon, 60, 'mini4pro')
  assert.ok(plan.points.length > 100)
  assert.equal(plan.points.some(p => p.lng > 5.001 && p.lat > 60.00100001 && p.lat < 60.00299999), false)
})

test('kart, prosjekt og gratis prøve vises på alle ti språk', () => {
  assert.equal(Object.keys(demoCopy).length, 10)
  for (const text of Object.values(demoCopy)) {
    assert.deepEqual(Object.keys(text).sort(), Object.keys(demoCopy.nb).sort())
    assert.ok(Object.values(text).every(s => s.length))
    assert.match(text.save, /\.m5p/)
    assert.match(text.trial, /Pro/)
    assert.match(text.interval, /DJI Fly/)
    assert.match(text.how, /macOS 11/)
    assert.match(text.how, /Windows/)
  }
})
