import type { VercelRequest, VercelResponse } from '@vercel/node'

const MAKS_LENGDE = { navn: 100, bedrift: 150, epost: 254, telefon: 40, melding: 5000 } as const

const EPOST = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Produksjon, Vercels forhåndsvisninger av dette prosjektet og lokal utvikling
const TILLATT_OPPRINNELSE = /^(https:\/\/(www\.)?anleggtech\.no|https:\/\/anleggtech-web(-[a-z0-9-]+)?\.vercel\.app|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/

// Enkel brems i minnet. Gjelder per funksjonsinstans, men stopper et skript som sender i løkke
// før det tømmer Resend-kvoten.
const BREMS_VINDU_MS = 10 * 60 * 1000
const BREMS_PER_IP = 5
const BREMS_TOTALT = 30
let sendinger: { ip: string, tid: number }[] = []

export function nullstillBrems() {
  sendinger = []
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]!)
}

function header(req: VercelRequest, navn: string) {
  const verdi = req.headers?.[navn]
  return Array.isArray(verdi) ? verdi[0] : verdi
}

function opprinnelse(req: VercelRequest) {
  const origin = header(req, 'origin')
  if (origin) return origin
  const referer = header(req, 'referer')
  if (!referer) return undefined
  try {
    return new URL(referer).origin
  } catch {
    return undefined
  }
}

function klientIp(req: VercelRequest) {
  return header(req, 'x-real-ip') ?? header(req, 'x-forwarded-for')?.split(',')[0].trim() ?? 'ukjent'
}

function bremset(ip: string, naa: number) {
  sendinger = sendinger.filter((s) => naa - s.tid < BREMS_VINDU_MS)
  if (sendinger.length >= BREMS_TOTALT) return true
  if (sendinger.filter((s) => s.ip === ip).length >= BREMS_PER_IP) return true
  sendinger.push({ ip, tid: naa })
  return false
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const origin = opprinnelse(req)
  if (!origin || !TILLATT_OPPRINNELSE.test(origin)) {
    return res.status(403).json({ error: 'Ukjent avsender' })
  }

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Ugyldig forespørsel' })
  }

  const { navn, bedrift, epost, telefon, melding, nettadresse } = req.body

  // Honningfelle: feltet er skjult for mennesker. Roboten får samme svar som ved vellykket sending.
  if (typeof nettadresse === 'string' && nettadresse.trim()) {
    console.log('contact: honningfella slo til, ingen e-post sendt')
    return res.status(200).json({ success: true })
  }

  if ([navn, epost, melding].some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ error: 'Mangler påkrevde felt' })
  }
  if ([bedrift, telefon].some((value) => value != null && typeof value !== 'string')) {
    return res.status(400).json({ error: 'Ugyldige kontaktopplysninger' })
  }
  const felt = { navn, bedrift: bedrift ?? '', epost, telefon: telefon ?? '', melding } as Record<keyof typeof MAKS_LENGDE, string>
  for (const [navnPaFelt, maks] of Object.entries(MAKS_LENGDE) as [keyof typeof MAKS_LENGDE, number][]) {
    if (felt[navnPaFelt].length > maks) {
      return res.status(400).json({ error: `For langt felt: ${navnPaFelt} (maks ${maks} tegn)` })
    }
  }
  if (!EPOST.test(epost.trim())) {
    return res.status(400).json({ error: 'Ugyldig e-postadresse' })
  }

  if (bremset(klientIp(req), Date.now())) {
    res.setHeader('Retry-After', String(BREMS_VINDU_MS / 1000))
    return res.status(429).json({ error: 'For mange henvendelser på kort tid' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'Konfigurasjonsfeil' })
  }

  const enLinje = (value: string) => value.replace(/\s+/g, ' ').trim()

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'AnleggTech AS <noreply@anleggtech.no>',
        to: ['torstein@anleggtech.no'],
        subject: `Ny henvendelse fra ${enLinje(navn)}${bedrift ? ` (${enLinje(bedrift)})` : ''}`,
        html: `
          <h2>Ny henvendelse via anleggtech.no</h2>
          <p><strong>Navn:</strong> ${escapeHtml(navn)}</p>
          ${bedrift ? `<p><strong>Bedrift:</strong> ${escapeHtml(bedrift)}</p>` : ''}
          <p><strong>E-post:</strong> ${escapeHtml(epost)}</p>
          ${telefon ? `<p><strong>Telefon:</strong> ${escapeHtml(telefon)}</p>` : ''}
          <hr />
          <p><strong>Melding:</strong></p>
          <p>${escapeHtml(melding).replace(/\n/g, '<br />')}</p>
        `,
        reply_to: epost.trim(),
      }),
      signal: AbortSignal.timeout(10_000),
    })

    if (!response.ok) {
      const error = await response.text().catch(() => '')
      console.error(`contact: Resend svarte ${response.status}:`, error)
      return res.status(502).json({ error: 'Kunne ikke sende e-post' })
    }
  } catch (error) {
    console.error('contact: kallet til Resend feilet:', error instanceof Error ? error.message : error)
    return res.status(502).json({ error: 'Kunne ikke sende e-post' })
  }

  return res.status(200).json({ success: true })
}
