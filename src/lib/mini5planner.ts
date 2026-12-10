export const RELEASES_URL = 'https://github.com/tossi15-a11y/mini5planner-releases/releases/latest'
export const DOWNLOAD_MAC_URL = '/api/mini5planner-last-ned?plattform=mac'
export const DOWNLOAD_WINDOWS_URL = '/api/mini5planner-last-ned?plattform=windows'
export const DOWNLOAD_WINDOWS_ZIP_URL = '/api/mini5planner-last-ned?plattform=windows-zip'
// Hver GET lager en Stripe-økt. Lenken skal alltid ha rel="nofollow", så roboter ikke følger den.
export const BUY_PRO_URL = 'https://mini5planner-lisens.vercel.app/api/kjop'
export const CHANGELOG_URL = 'https://github.com/tossi15-a11y/mini5planner-releases/releases'
export const BUY_TEAM_PRO_URL = 'https://mini5planner-lisens.vercel.app/team'

// Siste ferdige utgave. Oppdateres for hånd ved hver utgivelse av appen (m5p-hoyde),
// sammen med filstørrelsene fra GitHub-releasen.
export const M5P_VERSION = '1.3.16'
export const M5P_RELEASE_DATE = '2026-12-10'
export const M5P_SIZE_MB = { mac: 180, windows: 114 }

const MONTHS = {
  nb: ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

// Formateres for hånd, så forhåndsrendringen (Node) og nettleseren gir samme tekst
export function formatDate(iso: string, lang: 'nb' | 'en') {
  const [y, m, d] = iso.split('-').map(Number)
  return lang === 'nb' ? `${d}. ${MONTHS.nb[m - 1]} ${y}` : `${d} ${MONTHS.en[m - 1]} ${y}`
}

export const NB_PATH = '/mini5planner'
export const EN_PATH = '/en/mini5planner'

export const MINI5PLANNER_LANGUAGES = [
  { code: 'nb', label: 'Norsk', short: 'NO', path: NB_PATH },
  { code: 'en', label: 'English', short: 'EN', path: EN_PATH },
  { code: 'de', label: 'Deutsch', short: 'DE', path: '/de/mini5planner' },
  { code: 'fr', label: 'Français', short: 'FR', path: '/fr/mini5planner' },
  { code: 'es', label: 'Español', short: 'ES', path: '/es/mini5planner' },
  { code: 'pt', label: 'Português', short: 'PT', path: '/pt/mini5planner' },
  { code: 'it', label: 'Italiano', short: 'IT', path: '/it/mini5planner' },
  { code: 'nl', label: 'Nederlands', short: 'NL', path: '/nl/mini5planner' },
  { code: 'pl', label: 'Polski', short: 'PL', path: '/pl/mini5planner' },
  { code: 'ja', label: '日本語', short: 'JA', path: '/ja/mini5planner' },
] as const

export type Mini5plannerLanguage = (typeof MINI5PLANNER_LANGUAGES)[number]['code']

export const MINI5PLANNER_PATHS = Object.fromEntries(
  MINI5PLANNER_LANGUAGES.map(({ code, path }) => [code, path]),
) as Record<Mini5plannerLanguage, string>
export const GUIDE_SKIPPED_PHOTOS_PATH = '/en/mini5planner/guides/mini-5-pro-skipped-photos'
export const GUIDE_GRID_MISSION_PATH = '/en/mini5planner/guides/mini-5-pro-grid-mapping-dji-fly'
export const GUIDE_LITCHI_ALTERNATIVE_PATH = '/en/mini5planner/guides/litchi-alternative-mini-5-pro-rc-2'
export const GUIDE_AIR_3S_PATH = '/en/mini5planner/guides/air-3s-mapping-mission'
export const GUIDE_PLANNER_COMPARISON_PATH = '/en/mini5planner/guides/dji-mapping-planner-comparison'
export const GUIDE_TERRAIN_FOLLOW_PATH = '/en/mini5planner/guides/mini-5-pro-terrain-follow-mapping'
export const GUIDE_BATTERY_SPLIT_PATH = '/en/mini5planner/guides/split-mapping-mission-multiple-batteries'

export const LANDING_ALTERNATES = [
  ...MINI5PLANNER_LANGUAGES.map(({ code, path }) => ({ hreflang: code, path })),
  { hreflang: 'x-default', path: EN_PATH },
]
