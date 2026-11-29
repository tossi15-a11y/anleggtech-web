import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const { headers } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
const hodeFor = (kilde, nokkel) =>
  headers.filter((h) => h.source === kilde && !h.has).flatMap((h) => h.headers).find((h) => h.key === nokkel)?.value

test('sikkerhetshoder på alle svar', () => {
  assert.equal(hodeFor('/(.*)', 'X-Content-Type-Options'), 'nosniff')
  assert.equal(hodeFor('/(.*)', 'X-Frame-Options'), 'SAMEORIGIN')
  assert.ok(hodeFor('/(.*)', 'Referrer-Policy'))
  assert.ok(hodeFor('/(.*)', 'Permissions-Policy'))
  assert.match(hodeFor('/(.*)', 'Content-Security-Policy'), /frame-ancestors 'self'/)
})

test('SiteView360-demoen kan vises i en iframe på eget nettsted, men ikke hos andre', async () => {
  const side = await readFile(new URL('../src/pages/en/Siteview360En.tsx', import.meta.url), 'utf8')
  assert.match(side, /<iframe src=\{SV_DEMO_URL\}/)
  for (const nokkel of ['Content-Security-Policy', 'Content-Security-Policy-Report-Only']) {
    const csp = hodeFor('/(.*)', nokkel)
    assert.match(csp, /frame-ancestors 'self'(;|$)/, nokkel)
    assert.doesNotMatch(csp, /frame-ancestors 'none'/, nokkel)
  }
  assert.doesNotMatch(hodeFor('/(.*)', 'Content-Security-Policy-Report-Only'), /frame-src 'none'/)
  assert.notEqual(hodeFor('/(.*)', 'X-Frame-Options'), 'DENY')
})

test('den håndhevede CSP-en styrer ikke lasting av ressurser (fonter, analyse, video)', () => {
  assert.doesNotMatch(hodeFor('/(.*)', 'Content-Security-Policy'), /(default|script|style|img|font|media|connect)-src/)
})

test('CSP-en som bare rapporterer, tillater fontene, Supabase og Vercel Analytics på eget domene', () => {
  const csp = hodeFor('/(.*)', 'Content-Security-Policy-Report-Only')
  assert.match(csp, /style-src [^;]*https:\/\/fonts\.googleapis\.com/)
  assert.match(csp, /font-src [^;]*https:\/\/fonts\.gstatic\.com/)
  assert.match(csp, /connect-src [^;]*https:\/\/rmbkwesjboumicckfwgs\.supabase\.co/)
  assert.match(csp, /script-src 'self'/)
})

test('filer med hash i /assets bufres i ett år', () => {
  assert.equal(hodeFor('/assets/(.*)', 'Cache-Control'), 'public, max-age=31536000, immutable')
})

const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))

test('avsluttende skråstrek omdirigeres, så /mini5planner/ ikke er en kopi', () => {
  assert.equal(vercel.trailingSlash, false)
})

test('vercel.app-adressen indekseres ikke', () => {
  const regel = headers.find((h) => h.has?.some((c) => c.type === 'host' && c.value === 'anleggtech-web.vercel.app'))
  assert.ok(regel?.headers.some((h) => h.key === 'X-Robots-Tag' && h.value === 'noindex'))
})
