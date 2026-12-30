export const PRIS_URL = 'https://siteview360-lisens.vercel.app/api/priser'
const START = Date.parse('2027-01-01T00:00:00+01:00')
const SLUTT = Date.parse('2027-01-31T00:00:00+01:00')
const valutaer = ['nok', 'eur', 'usd', 'gbp'] as const

export type SiteviewPriser = {
  produkt: 'siteview360-pro'
  priser: Record<typeof valutaer[number], number>
  na: number
  nesteBytte: number | null
  januar: boolean
}

// Lisensserveren bestemmer både beløp og tid. Bruk ikke klokken på kundens maskin.
export async function hentSiteviewPriser(signal: AbortSignal): Promise<SiteviewPriser | null> {
  const svar = await fetch(PRIS_URL, { cache: 'no-store', credentials: 'omit', signal })
  if (!svar.ok) return null
  const data: SiteviewPriser = await svar.json()
  if (data?.produkt !== 'siteview360-pro' || !Number.isSafeInteger(data.na) || data.na <= 0) return null
  if (!valutaer.every(k => Number.isSafeInteger(data.priser?.[k]) && data.priser[k] > 0)) return null
  const neste = data.na < START ? START : data.na < SLUTT ? SLUTT : null
  if (data.januar !== (neste === SLUTT) || data.nesteBytte !== neste) return null
  return data
}

function belop(ore: number) {
  return (ore / 100).toFixed(ore % 100 ? 2 : 0)
}

export function proPris(pris: SiteviewPriser, sprak: 'nb' | 'en') {
  const { nok, eur, usd, gbp } = pris.priser
  return sprak === 'nb'
    ? belop(nok).replace('.', ',') + ' kr'
    : '€' + belop(eur) + ' / $' + belop(usd) + ' / £' + belop(gbp)
}

export const januarFrist = {
  nb: 'Åpne kassen senest 30. januar 2027 kl. 23.59 norsk tid.',
  en: 'Go to checkout by 23:59 on 30 January 2027 (Oslo time).',
}

export function proTilbud(pris: SiteviewPriser | null, sprak: 'nb' | 'en', description: string, url: string) {
  if (!pris) return []
  return valutaer.filter(k => sprak === 'en' || k === 'nok').map(k => ({
    '@type': 'Offer',
    name: 'SiteView360 Pro',
    description,
    price: belop(pris.priser[k]),
    priceCurrency: k.toUpperCase(),
    ...(pris.januar ? { priceValidUntil: '2027-01-30' } : {}),
    url,
  }))
}
