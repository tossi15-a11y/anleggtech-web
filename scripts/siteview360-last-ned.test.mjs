import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import ts from 'typescript'

const source = await readFile(new URL('../api/siteview360-last-ned.ts', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
})
const { default: handler, nullstillCache } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)

const FALLBACK = 'https://github.com/tossi15-a11y/siteview360-releases/releases/latest'
const base = 'https://github.com/tossi15-a11y/siteview360-releases/releases/download'

function release(tag, { prerelease = false, draft = false } = {}) {
  const v = tag.slice(1)
  return {
    tag_name: tag,
    prerelease,
    draft,
    assets: ['latest-mac.yml', 'latest.yml', `SiteView360-${v}-universal-mac.zip`, `SiteView360-${v}-universal.dmg`,
      `SiteView360-${v}-universal.dmg.blockmap`, `SiteView360-Setup-${v}.exe`, `SiteView360-Setup-${v}.exe.blockmap`]
      .map((name) => ({ name, browser_download_url: `${base}/${tag}/${name}` })),
  }
}

const releases = [release('v1.4.0', { draft: true }), release('v1.3.3-beta.1', { prerelease: true }), release('v1.3.2'), release('v1.3.1')]

function response() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; return this },
    status(code) { this.statusCode = code; return this },
    end() { this.ended = true; return this },
  }
}

async function kall(t, plattform, fetchImpl) {
  nullstillCache()
  const fetch = t.mock.method(globalThis, 'fetch', fetchImpl)
  const log = t.mock.method(console, 'log', () => {})
  t.mock.method(console, 'error', () => {})
  const res = response()
  await handler({ method: 'GET', query: plattform === undefined ? {} : { plattform } }, res)
  assert.equal(res.statusCode, 302)
  assert.ok(res.ended)
  return { res, fetch, log }
}

const ok = async () => ({ ok: true, status: 200, json: async () => releases })

test('mac går til universal.dmg i siste ferdige release (ikke zip eller blockmap)', async (t) => {
  const { res, log } = await kall(t, 'mac', ok)
  assert.equal(res.headers.location, `${base}/v1.3.2/SiteView360-1.3.2-universal.dmg`)
  assert.equal(log.mock.calls[0].arguments[0], 'siteview360-last-ned plattform=mac versjon=v1.3.2')
})

test('windows går til Setup-<versjon>.exe, ikke blockmap', async (t) => {
  const { res, fetch } = await kall(t, 'windows', ok)
  assert.equal(res.headers.location, `${base}/v1.3.2/SiteView360-Setup-1.3.2.exe`)
  assert.match(fetch.mock.calls[0].arguments[0], /api\.github\.com\/repos\/tossi15-a11y\/siteview360-releases\/releases/)
})

test('kladd og forhåndsutgave hoppes over', async (t) => {
  const { res } = await kall(t, 'windows', ok)
  assert.ok(!/1\.4\.0|beta/.test(res.headers.location))
})

test('feil fra GitHub faller tilbake til releases/latest', async (t) => {
  const { res } = await kall(t, 'mac', async () => ({ ok: false, status: 403, json: async () => ({}) }))
  assert.equal(res.headers.location, FALLBACK)
})

test('nettverksfeil faller tilbake til releases/latest', async (t) => {
  const { res } = await kall(t, 'windows', async () => { throw new Error('nede') })
  assert.equal(res.headers.location, FALLBACK)
})

for (const plattform of [undefined, 'linux', '__proto__', 'MAC', 'windows-zip']) {
  test(`ukjent plattform (${plattform}) faller tilbake uten GitHub-kall`, async (t) => {
    const { res, fetch } = await kall(t, plattform, ok)
    assert.equal(res.headers.location, FALLBACK)
    assert.equal(fetch.mock.callCount(), 0)
  })
}

test('svaret caches ikke i CDN-et, og oppslaget gjenbrukes', async (t) => {
  nullstillCache()
  const fetch = t.mock.method(globalThis, 'fetch', ok)
  t.mock.method(console, 'log', () => {})
  const res = response()
  for (const plattform of ['windows', 'mac']) await handler({ method: 'GET', query: { plattform } }, res)
  assert.equal(res.headers['cache-control'], 'no-store')
  assert.equal(fetch.mock.callCount(), 1)
})
