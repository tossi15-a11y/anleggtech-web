import test from 'node:test'
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

async function kildefiler(mappe) {
  const ut = []
  for (const e of await readdir(mappe, { withFileTypes: true })) {
    const sti = join(mappe, e.name)
    if (e.isDirectory()) ut.push(...await kildefiler(sti))
    else if (e.name.endsWith('.tsx')) ut.push(sti)
  }
  return ut
}

test('«Kjøp Pro»-lenken har rel="nofollow", fordi hver GET lager en Stripe-økt', async () => {
  let antall = 0
  for (const fil of await kildefiler(new URL('../src', import.meta.url).pathname)) {
    for (const [lenke] of (await readFile(fil, 'utf8')).matchAll(/<a [^>]*href=\{BUY_PRO_URL\}[^>]*>/g)) {
      antall++
      assert.match(lenke, /rel="[^"]*\bnofollow\b/, `${fil}: ${lenke}`)
    }
  }
  assert.ok(antall >= 2, 'fant ikke lenkene på Mini5Planner-sidene')
})

test('robots.txt stenger /api/ for roboter', async () => {
  const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8')
  assert.match(robots, /^Disallow: \/api\/$/m)
})
