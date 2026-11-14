import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const { headers } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
const hodeFor = (kilde, nokkel) =>
  headers.filter((h) => h.source === kilde && !h.has).flatMap((h) => h.headers).find((h) => h.key === nokkel)?.value

test('sikkerhetshoder på alle svar', () => {
  assert.equal(hodeFor('/(.*)', 'X-Content-Type-Options'), 'nosniff')
  assert.equal(hodeFor('/(.*)', 'X-Frame-Options'), 'DENY')
  assert.ok(hodeFor('/(.*)', 'Referrer-Policy'))
  assert.ok(hodeFor('/(.*)', 'Permissions-Policy'))
  assert.match(hodeFor('/(.*)', 'Content-Security-Policy'), /frame-ancestors 'none'/)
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
