import { annonsekilde } from './annonsekilde'
import { metaHendelse, nyHendelseId } from './samtykke'

export const LENKE_ENDEPUNKT = 'https://siteview360-lisens.vercel.app/api/lenke'

export type LenkeSvar = 'sendt' | 'ugyldig' | 'feil'

// Ber lisensserveren sende nedlastingslenka. Meta får «Lead» først når serveren har svart OK,
// og bare med samtykke; adressen sendes aldri til Meta.
export async function bestillLenke(epost: string, sprak: 'en' | 'nb', nettside: string): Promise<LenkeSvar> {
  try {
    const svar = await fetch(LENKE_ENDEPUNKT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ epost, sprak, kilde: annonsekilde(), nettside }),
    })
    if (svar.status === 400) return 'ugyldig'
    if (!svar.ok) return 'feil'
  } catch {
    return 'feil'
  }
  metaHendelse('Lead', { content_category: 'siteview360' }, nyHendelseId())
  return 'sendt'
}
