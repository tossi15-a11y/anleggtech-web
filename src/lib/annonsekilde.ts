// Hvilken annonse eller lenke besøket kom fra (utm-feltene i adressen), lest én
// gang ved første sidevisning. Holdes bare i minnet, så nettstedet fortsatt ikke
// lagrer noe på enheten. Følger med som «kilde» i klikkene som telles.
function les(): string {
  if (typeof window === 'undefined') return ''
  const p = new URLSearchParams(window.location.search)
  const kilde = [p.get('utm_source'), p.get('utm_content') || p.get('utm_campaign')].filter(Boolean).join(':')
  return kilde.toLowerCase().replace(/[^a-z0-9_.:-]/g, '').slice(0, 60)
}

const forste = les()

export const annonsekilde = (): string => forste || 'direkte'
