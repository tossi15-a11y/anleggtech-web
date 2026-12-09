// Oversetter en .ts-fil fra src/ og filene den importerer relativt til .mjs i en ny
// midlertidig mappe, og importerer den. Hvert kall gir nye moduler med fersk tilstand.
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'

const rot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

export async function lastTs(fil) {
  const ut = await mkdtemp(join(tmpdir(), 'anleggtech-ts-'))
  const ferdig = new Set()
  async function oversett(kilde) {
    if (ferdig.has(kilde)) return
    ferdig.add(kilde)
    const { outputText } = ts.transpileModule(await readFile(kilde, 'utf8'), {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
    })
    const avhengigheter = []
    const js = outputText.replace(/(from\s*|import\s*\(\s*)(['"])(\.{1,2}\/[^'"]+?)(\.ts)?\2/g, (_, foran, q, sti) => {
      avhengigheter.push(sti)
      return `${foran}${q}${sti}.mjs${q}`
    })
    const mal = join(ut, relative(rot, kilde)).replace(/\.ts$/, '.mjs')
    await mkdir(dirname(mal), { recursive: true })
    await writeFile(mal, js)
    for (const sti of avhengigheter) await oversett(resolve(dirname(kilde), `${sti}.ts`))
  }
  await oversett(resolve(rot, fil))
  return import(pathToFileURL(join(ut, fil.replace(/\.ts$/, '.mjs'))).href)
}

// Det lille av nettleseren som samtykke.ts, annonsekilde.ts og lenkePaEpost.ts bruker
export function lagNettleser({ lagret, sokestreng = '', sti = '/programvare' } = {}) {
  const lager = new Map(lagret === undefined ? [] : [['anleggtech_cookie_consent', lagret]])
  const skript = []
  const kapsler = []
  const hendelser = []
  const vindu = {
    location: { hostname: 'www.anleggtech.no', pathname: sti, search: sokestreng },
    dispatchEvent: (e) => hendelser.push(e.type),
  }
  const dokument = {
    head: { appendChild: (el) => skript.push(el) },
    createElement: (tag) => ({ tagName: tag.toUpperCase() }),
    set cookie(verdi) { kapsler.push(verdi) },
    get cookie() { return '' },
  }
  const lokaltLager = {
    getItem: (k) => (lager.has(k) ? lager.get(k) : null),
    setItem: (k, v) => lager.set(k, String(v)),
    removeItem: (k) => lager.delete(k),
  }
  for (const [navn, verdi] of [['window', vindu], ['document', dokument], ['localStorage', lokaltLager]]) {
    Object.defineProperty(globalThis, navn, { value: verdi, configurable: true, writable: true })
  }
  // Køen i fbq inneholder arguments-objekter, som i Metas egen snutt
  const kø = () => (vindu.fbq?.queue ?? []).map((a) => Array.from(a))
  return { vindu, skript, kapsler, hendelser, lager, kø }
}
