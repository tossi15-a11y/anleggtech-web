// Skriver ferdig HTML for rutene i forhandsrender-ruter.json til dist/<rute>/index.html
// (forsiden til dist/index.html), så søkemotorer, KI-crawlere og delingskort ser innholdet
// og riktig metadata. 404-siden skrives til dist/404.html, som Vercel sender med status 404.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const rot = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(rot, 'dist')
const ruter = JSON.parse(await readFile(join(rot, 'scripts/forhandsrender-ruter.json'), 'utf8'))
const { render, applyHead } = await import(join(rot, 'dist-ssr/entry-server.js'))
// Malen leses før forsiden skriver over dist/index.html
const mal = await readFile(join(dist, 'index.html'), 'utf8')

async function skriv(fil, side, hva) {
  await mkdir(dirname(fil), { recursive: true })
  await writeFile(fil, side)
  console.log(`forhåndsrendret ${hva} → ${fil.slice(rot.length + 1)} (${(side.length / 1024).toFixed(1)} kB)`)
}

for (const rute of ruter) {
  const { html, head } = render(rute)
  if (!head) throw new Error(`Forhåndsrendering: ${rute} rendret ingen <Seo>, finnes ruten?`)
  if (head.path !== rute) throw new Error(`Forhåndsrendering: ${rute} har canonical ${head.path}`)
  if (head.noindex) throw new Error(`Forhåndsrendering: ${rute} ble 404-siden, finnes ruten i App.tsx?`)
  if (!/<h1[\s>]/.test(html)) throw new Error(`Forhåndsrendering: ${rute} mangler <h1>`)

  await skriv(join(dist, rute, 'index.html'), applyHead(mal, head, html), rute)
}

const ukjent = render('/404')
if (!ukjent.head?.noindex) throw new Error('Forhåndsrendering: /404 traff ikke 404-siden')
await skriv(join(dist, '404.html'), applyHead(mal, ukjent.head, ukjent.html), '404-siden')
