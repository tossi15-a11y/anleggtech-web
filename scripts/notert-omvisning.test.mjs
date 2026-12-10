import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { lastTs } from './ts-modul.mjs'

const { OMVISNING, OMVISNING_BREDDER, SKJERM, BRAKKE, omvisningBilde } = await lastTs('src/lib/notertOmvisning.ts')
const les = (fil) => readFile(new URL(`../${fil}`, import.meta.url))
const offentlig = (sti) => les(`public${sti}`)

// Bredde og høyde fra WebP-hodet (VP8, VP8L og VP8X)
function webpStorrelse(b) {
  assert.equal(b.toString('ascii', 0, 4), 'RIFF')
  assert.equal(b.toString('ascii', 8, 12), 'WEBP')
  const type = b.toString('ascii', 12, 16)
  if (type === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
  if (type === 'VP8L') {
    const v = b.readUInt32LE(21)
    return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]
  }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]
}

test('omvisningen har 4–5 steg med kort tekst og alt-tekst som sier at dataene er oppdiktet', () => {
  assert.ok(OMVISNING.length >= 4 && OMVISNING.length <= 5, `${OMVISNING.length} steg`)
  for (const steg of OMVISNING) {
    assert.ok(steg.tittel.length > 3 && steg.tekst.length <= 160, steg.bilde)
    assert.ok(steg.alt.length >= 60, `${steg.bilde}: for kort alt-tekst`)
    assert.match(steg.alt, /[Oo]ppdikte(de|t)/, `${steg.bilde}: alt-teksten må si at dataene er oppdiktet`)
    for (const tekst of [steg.tittel, steg.tekst, steg.alt, steg.klipp?.etikett ?? ''])
      assert.doesNotMatch(tekst, /\d\s*kr\b|kroner|NOK/i, `${steg.bilde}: ingen kronebeløp`)
  }
  assert.equal(OMVISNING.filter((s) => s.klipp).length, 1, 'ett steg har klippet')
})

test('hvert skjermbilde finnes i alle bredder som WebP og AVIF, med telefonskjermens format', async () => {
  for (const steg of OMVISNING) {
    for (const bredde of OMVISNING_BREDDER) {
      const [b, h] = webpStorrelse(await offentlig(omvisningBilde(steg.bilde, bredde, 'webp')))
      assert.equal(b, bredde, steg.bilde)
      assert.ok(Math.abs(h - (bredde * SKJERM.hoyde) / SKJERM.bredde) <= 1, `${steg.bilde}-${bredde}: høyde ${h}`)
      const avif = await offentlig(omvisningBilde(steg.bilde, bredde, 'avif'))
      assert.equal(avif.toString('ascii', 4, 8), 'ftyp')
      assert.ok(avif.length < 80_000, `${steg.bilde}-${bredde}.avif er ${avif.length} byte`)
    }
  }
})

test('klippet er lite, lydløst i koden og har plakatbilde', async () => {
  const { klipp, bilde } = OMVISNING.find((s) => s.klipp)
  for (const fil of [klipp.mp4, klipp.webm]) {
    const { size } = await stat(new URL(`../public${fil}`, import.meta.url))
    assert.ok(size < 1_500_000, `${fil} er ${size} byte`)
  }
  assert.equal((await offentlig(klipp.mp4)).toString('ascii', 4, 8), 'ftyp')
  await offentlig(omvisningBilde(bilde, 540, 'webp'))
  const kilde = (await les('src/components/NotertOmvisning.tsx')).toString()
  for (const attr of ['muted', 'playsInline', 'loop', 'autoPlay={autoplay}', 'poster=', "prefers-reduced-motion: reduce"])
    assert.ok(kilde.includes(attr), `NotertOmvisning.tsx mangler ${attr}`)
  assert.match(kilde, />Eksempel</, 'telefonrammen skal merkes «Eksempel»')
  // Merket står nede i skjermen, ikke i statuslinja ved kamerahullet
  assert.match(kilde, /<div className=\{styles\.status\} \/>/)
  const css = (await les('src/components/NotertOmvisning.module.css')).toString()
  assert.match(css, /\.merke \{[^}]*bottom:/)
  assert.match(kilde, /loading="lazy"/)
})

test('stemningsbildet sier at bakgrunnen er KI-laget, og finnes i alle bredder', async () => {
  assert.match(BRAKKE.alt, /KI-laget/)
  assert.match(BRAKKE.tekst, /KI-laget/)
  for (const bredde of BRAKKE.bredder) {
    const [b, h] = webpStorrelse(await offentlig(omvisningBilde(BRAKKE.navn, bredde, 'webp')))
    assert.deepEqual([b, h], [bredde, (bredde * 5) / 4])
    await offentlig(omvisningBilde(BRAKKE.navn, bredde, 'avif'))
  }
})

test('omvisningen står på /notert, men ikke på /notert-takst (ingen ekte skjermbilder fra Takst)', async () => {
  const notert = (await les('src/pages/Notert.tsx')).toString()
  assert.match(notert, /<NotertOmvisning \/>/)
  assert.match(notert, /alt=\{BRAKKE\.alt\}/)
  const takst = (await les('src/pages/NotertTakst.tsx')).toString()
  assert.doesNotMatch(takst, /NotertOmvisning|notertOmvisning|BRAKKE/)
})
