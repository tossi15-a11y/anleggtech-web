import type { VercelRequest, VercelResponse } from '@vercel/node'

const REPO = 'tossi15-a11y/mini5planner-releases'
const FALLBACK_URL = `https://github.com/${REPO}/releases/latest`
// DMG-en har samme navn i hver utgave, så GitHub sender alltid siste ferdige utgave uten API-kall
const MAC_URL = `https://github.com/${REPO}/releases/latest/download/Mini5Planner.dmg`
const CACHE_MS = 10 * 60 * 1000

type WindowsFil = 'windows' | 'windows-zip'
type Release = { tag_name?: string, prerelease?: boolean, draft?: boolean, assets?: { name?: string, browser_download_url?: string }[] }
type Nedlasting = { versjon: string, url: string }

// Windows-filene har versjonen i navnet (Mini5Planner-1.3.8.Setup.exe) og må slås opp i API-et.
const finnFil: Record<WindowsFil, (navn: string) => boolean> = {
  windows: (navn) => navn.endsWith('Setup.exe'),
  // Zip uten installasjon, fra 1.3.11. Mangler den, går lenken til releases/latest
  'windows-zip': (navn) => navn.endsWith('-Windows-portable.zip'),
}

// GitHub-oppslaget caches i minnet, ikke svaret i CDN-et: da når hvert klikk funksjonen og havner i loggen.
// Uten GITHUB_TOKEN er grensen 60 kall i timen per IP, og Vercels IP-er deles med andre.
let cache: { hentet: number, nedlastinger: Partial<Record<WindowsFil, Nedlasting>> } | undefined

export function nullstillCache() {
  cache = undefined
}

async function hentWindows() {
  if (cache && Date.now() - cache.hentet < CACHE_MS) return cache.nedlastinger

  try {
    const token = process.env.GITHUB_TOKEN
    const response = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=20`, {
      headers: {
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'anleggtech-web',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) throw new Error(`GitHub svarte ${response.status}`)
    const releases = await response.json() as Release[]
    const release = Array.isArray(releases) ? releases.find((r) => !r.prerelease && !r.draft) : undefined
    if (!release?.tag_name) throw new Error('Fant ingen ferdig release')

    const nedlastinger: Partial<Record<WindowsFil, Nedlasting>> = {}
    for (const fil of Object.keys(finnFil) as WindowsFil[]) {
      const asset = release.assets?.find((a) => typeof a.name === 'string' && finnFil[fil](a.name))
      if (asset?.browser_download_url) nedlastinger[fil] = { versjon: release.tag_name, url: asset.browser_download_url }
    }
    cache = { hentet: Date.now(), nedlastinger }
    return nedlastinger
  } catch (error) {
    console.error('mini5planner-last-ned: GitHub-oppslag feilet:', error instanceof Error ? error.message : error)
    return cache?.nedlastinger ?? {}
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const query = req.query?.plattform
  const plattform = query === 'mac' || query === 'windows' || query === 'windows-zip' ? query : undefined
  const nedlasting: Nedlasting | undefined =
    plattform === 'mac' ? { versjon: 'latest', url: MAC_URL }
    : plattform ? (await hentWindows())[plattform]
    : undefined

  console.log(`mini5planner-last-ned plattform=${plattform ?? 'ukjent'} versjon=${nedlasting?.versjon ?? 'ukjent'}`)

  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Location', nedlasting?.url ?? FALLBACK_URL)
  return res.status(302).end()
}
