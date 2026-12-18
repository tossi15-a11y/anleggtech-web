import test from 'node:test'
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import ts from 'typescript'

const les = async (fil) => readFile(new URL(`../${fil}`, import.meta.url), 'utf8')
const ruter = JSON.parse(await les('scripts/forhandsrender-ruter.json'))
const { rewrites, redirects } = JSON.parse(await les('vercel.json'))
const sitemap = await les('public/sitemap.xml')

async function lastKonstanter(fil) {
  const { outputText } = ts.transpileModule(await les(fil), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  })
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
}
const konstanter = { ...(await lastKonstanter('src/lib/mini5planner.ts')), ...(await lastKonstanter('src/lib/siteview360.ts')) }

// Stiene i <Route path=…> i App.tsx: "/x", {KONSTANT} og {`${KONSTANT}/x`}
function appRuter(kilde) {
  const stier = []
  for (const [, bokstavelig, uttrykk] of kilde.matchAll(/<Route path=(?:"([^"]+)"|\{(`[^`]*`|\w+)\})/g)) {
    if (bokstavelig) stier.push(bokstavelig)
    else
      stier.push(
        uttrykk.replace(/^`|`$/g, '').replace(/\$\{(\w+)\}|^(\w+)$/g, (_, a, b) => {
          const verdi = konstanter[a ?? b]
          if (verdi === undefined) throw new Error(`App.tsx bruker ${a ?? b}, som testen ikke finner i src/lib/`)
          return verdi
        }),
      )
  }
  return stier
}

test('hver forhåndsrendret rute skrives om til sin egen index.html', () => {
  for (const rute of ruter.filter((r) => r !== '/')) {
    const i = rewrites.findIndex((r) => r.source === rute)
    assert.ok(i >= 0, `${rute} mangler i vercel.json`)
    assert.equal(rewrites[i].destination, `${rute}/index.html`)
  }
})

test('ingen SPA-reserve: ukjente adresser skal gi 404.html med status 404', () => {
  assert.ok(!rewrites.some((r) => r.source.includes('(')), 'en fang-alt-omskriving gir 200 for alle adresser')
})

test('hver rute i App.tsx er forhåndsrendret eller omdirigert i vercel.json', async () => {
  const stier = appRuter(await les('src/App.tsx'))
  assert.ok(stier.length >= 15, `fant bare ${stier.length} ruter i App.tsx`)
  for (const sti of stier.filter((s) => s !== '*')) {
    const omdirigert = redirects.some((r) => r.source === sti)
    assert.ok(ruter.includes(sti) || omdirigert, `${sti} gir 404 uten JavaScript: legg den i forhandsrender-ruter.json eller redirects`)
  }
  assert.ok(stier.includes('*'), 'App.tsx mangler 404-ruten (*)')
})

test('hver forhåndsrendret rute står i sitemap.xml', () => {
  for (const rute of ruter) {
    assert.ok(sitemap.includes(`<loc>https://www.anleggtech.no${rute}</loc>`), `${rute} mangler i sitemap.xml`)
  }
})

test('sitemap lenker norsk og engelsk Mini5Planner-side til hverandre', () => {
  for (const [hreflang, sti] of [['nb', '/mini5planner'], ['en', '/en/mini5planner'], ['x-default', '/en/mini5planner']]) {
    const lenke = `<xhtml:link rel="alternate" hreflang="${hreflang}" href="https://www.anleggtech.no${sti}" />`
    assert.equal(sitemap.split(lenke).length - 1, 2, `${hreflang} skal stå under begge språkversjonene`)
  }
})

test('sitemap lenker norsk og engelsk SiteView360-side til hverandre', () => {
  for (const [hreflang, sti] of [['nb', '/programvare'], ['en', '/en/siteview360'], ['x-default', '/en/siteview360']]) {
    const lenke = `<xhtml:link rel="alternate" hreflang="${hreflang}" href="https://www.anleggtech.no${sti}" />`
    assert.equal(sitemap.split(lenke).length - 1, 2, `${hreflang} skal stå under begge språkversjonene`)
  }
})

test('demoturen som SiteView360-siden viser, finnes i public/', async () => {
  const side = await les('src/lib/siteview360.ts')
  const demo = side.match(/SV_DEMO_URL = '([^']+)'/)[1]
  const html = await les(`public${demo}`)
  assert.match(html, /<title>[^<]*SiteView360<\/title>/)
})

test('guidenes lastmod i sitemap.xml er lik dateModified (eller datePublished)', async () => {
  const filer = (await readdir(new URL('../src/pages/en/', import.meta.url))).filter((f) => /^Guide.+\.tsx$/.test(f) && f !== 'GuideLayout.tsx')
  assert.ok(filer.length >= 12, `fant bare ${filer.length} guider`)
  for (const fil of filer) {
    const kilde = await les(`src/pages/en/${fil}`)
    const sti = konstanter[kilde.match(/<GuideLayout[^>]*?\spath=\{(\w+)\}/)[1]]
    const dato = kilde.match(/dateModified="([0-9-]+)"/)?.[1] ?? kilde.match(/datePublished="([0-9-]+)"/)[1]
    const lastmod = sitemap.match(new RegExp(`<loc>https://www\\.anleggtech\\.no${sti}</loc>\\s*<lastmod>([0-9-]+)</lastmod>`))?.[1]
    assert.equal(lastmod, dato, `${fil}: sitemap ${lastmod}, siden ${dato}`)
  }
})

test('SiteView360 har norsk og engelsk eksempelrapport, to sider og en tur i ZIP', async () => {
  for (const sprak of ['nb', 'en']) {
    const rot = new URL('../public/demo/siteview360/eksempel/sandsli-' + sprak, import.meta.url)
    const fil = (endelse) => readFile(new URL(rot.href + endelse))
    const rapport = await fil('.pdf')
    assert.equal(rapport.toString('ascii', 0, 5), '%PDF-')
    for (const side of [1, 2]) {
      const bilde = await fil('-' + side + '.webp')
      assert.equal(bilde.toString('ascii', 8, 12), 'WEBP')
    }
    const pakke = await fil('.zip')
    assert.equal(pakke.readUInt32LE(), 0x04034b50)
    assert.ok(pakke.includes('/index.html'))
    assert.ok(pakke.includes('.pdf'))
  }
})
