// Valget i samtykkebanneret og Meta-pikselen. Pikselen lastes først etter «Godta alle»:
// før det går ingen forespørsel til facebook.com eller connect.facebook.net.
// Ingen personopplysninger sendes i hendelsene, bare produkt og plattform.

export const SAMTYKKE_NOKKEL = 'anleggtech_cookie_consent'
// «all» fra før 10.12.2026 gjaldt bare Vercel-tellingen, ikke Meta-pikselen, så de spørres på nytt
const LAGRET = { alle: 'all-meta', nodvendige: 'necessary' } as const

export const META_PIKSEL_ID: string = import.meta.env?.VITE_META_PIXEL_ID || '1190444550303764'
export const META_SKRIPT = 'https://connect.facebook.net/en_US/fbevents.js'

// Fotteksten åpner banneret igjen med denne hendelsen
export const VIS_SAMTYKKE = 'anleggtech:vis-samtykke'

export type Samtykke = 'alle' | 'nodvendige' | null
export type Produkt = 'siteview360' | 'mini5planner'

type Fbq = {
  (...args: unknown[]): void
  callMethod?: (...args: unknown[]) => void
  queue: unknown[]
  push: Fbq
  loaded: boolean
  version: string
  disablePushState?: boolean
}

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

let sistSidevisning: string | null = null
let trukket = false
// Brukes når nettleseren sperrer lagringen; valget gjelder da bare denne sidevisningen
let minne: Samtykke = null

export function lesSamtykke(): Samtykke {
  try {
    const verdi = localStorage.getItem(SAMTYKKE_NOKKEL)
    if (verdi === LAGRET.alle) return 'alle'
    if (verdi === LAGRET.nodvendige) return 'nodvendige'
  } catch {
    // sperret lagring, se minne
  }
  return minne
}

export const analyseAvslatt = () => lesSamtykke() === 'nodvendige'

export function lagreSamtykke(valg: 'alle' | 'nodvendige') {
  minne = valg
  try {
    localStorage.setItem(SAMTYKKE_NOKKEL, LAGRET[valg])
  } catch {
    // sperret lagring, se minne
  }
  if (valg === 'alle') metaSidevisning()
  else trekkMeta()
}

export function visSamtykke() {
  window.dispatchEvent(new Event(VIS_SAMTYKKE))
}

// Metas egen kø-snutt, uten inline-skript. disablePushState: sidevisningene sendes av
// metaSidevisning ved hvert sidebytte, ikke av pikselen selv. autoConfig av: pikselen
// skal ikke lese knapper eller skjemaer på siden.
function piksel(): Fbq | null {
  if (typeof window === 'undefined' || lesSamtykke() !== 'alle') return null
  if (window.fbq) {
    if (trukket) {
      trukket = false
      window.fbq('consent', 'grant')
    }
    return window.fbq
  }
  const fbq = function () {
    // eslint-disable-next-line prefer-rest-params
    const args = arguments
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args as unknown as unknown[])
    else fbq.queue.push(args)
  } as unknown as Fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  fbq.disablePushState = true
  window.fbq = fbq
  if (!window._fbq) window._fbq = fbq
  fbq('set', 'autoConfig', false, META_PIKSEL_ID)
  fbq('init', META_PIKSEL_ID)
  const skript = document.createElement('script')
  skript.async = true
  skript.src = META_SKRIPT
  document.head.appendChild(skript)
  return fbq
}

export function metaSidevisning(sti: string = typeof window === 'undefined' ? '' : window.location.pathname) {
  const fbq = piksel()
  if (!fbq || sti === sistSidevisning) return
  sistSidevisning = sti
  fbq('track', 'PageView')
}

export function metaHendelse(navn: 'Lead' | 'InitiateCheckout', data: Record<string, string | number>, eventID?: string) {
  const fbq = piksel()
  if (!fbq) return
  if (eventID) fbq('track', navn, data, { eventID })
  else fbq('track', navn, data)
}

export function metaEgenHendelse(navn: string, data: Record<string, string | number>) {
  piksel()?.('trackCustom', navn, data)
}

export const metaNedlasting = (produkt: Produkt, plattform: string) =>
  metaEgenHendelse('Nedlasting', { content_category: produkt, plattform })

export const metaKjop = (produkt: Produkt) => metaHendelse('InitiateCheckout', { content_category: produkt })

export function nyHendelseId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

// Skriptet kan ikke lastes ut igjen, men «revoke» stopper alle sendinger fra pikselen,
// og informasjonskapslene den har satt, slettes på alle nivåer av domenet
function trekkMeta() {
  sistSidevisning = null
  if (typeof window === 'undefined') return
  if (window.fbq && !trukket) {
    trukket = true
    window.fbq('consent', 'revoke')
  }
  const deler = window.location.hostname.split('.')
  const domener = ['', ...deler.slice(0, -1).map((_, i) => `; domain=.${deler.slice(i).join('.')}`)]
  for (const navn of ['_fbp', '_fbc']) {
    for (const domene of domener) document.cookie = `${navn}=; Max-Age=0; path=/${domene}`
  }
}
