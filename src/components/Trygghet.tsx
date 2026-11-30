import { Link } from 'react-router-dom'
import { Check } from './Icons'
import { ORG, REFUND_DAYS, TERMS_EN_PATH, TERMS_NB_PATH } from '../lib/vilkar'
import styles from './Trygghet.module.css'

type Produkt = 'siteview360' | 'mini5planner'

const TEKST = {
  nb: {
    tittel: 'Trygt kjøp',
    betaling: 'Sikker betaling via Stripe. Mva er inkludert i prisen.',
    engangs: 'Engangskjøp. Ingen abonnement, ingen fornyelse.',
    prove: {
      siteview360: 'Prøv Pro gratis i 14 dager før du bestemmer deg.',
      mini5planner: 'Se Pro-funksjonene i forhåndsvisning før du kjøper.',
    },
    refusjon: `Full refusjon i ${REFUND_DAYS} dager etter kjøpet, uten spørsmål.`,
    apple: 'Mac-appen er signert og godkjent av Apple.',
    selger: `${ORG.name} · org.nr. ${ORG.orgNr} · Norge`,
    vilkar: 'Kjøps- og lisensvilkår',
    personvern: 'Personvern',
    kontakt: 'Kontakt',
  },
  en: {
    tittel: 'Buy with confidence',
    betaling: 'Secure payment via Stripe. Tax is included in the price.',
    engangs: 'One-time purchase. No subscription, no renewal.',
    prove: {
      siteview360: 'Try Pro free for 14 days before you decide.',
      mini5planner: 'See the Pro features in preview before you buy.',
    },
    refusjon: `Full refund within ${REFUND_DAYS} days of purchase, no questions asked.`,
    apple: 'The Mac app is signed and notarized by Apple.',
    selger: `${ORG.name} · Org. no. ${ORG.orgNr} · Norway`,
    vilkar: 'Terms of sale and licence',
    personvern: 'Privacy (in Norwegian)',
    kontakt: 'Contact',
  },
} as const

export default function Trygghet({ lang, produkt }: { lang: 'nb' | 'en'; produkt: Produkt }) {
  const t = TEKST[lang]
  const punkter = [t.betaling, t.engangs, t.prove[produkt], t.refusjon, t.apple]
  return (
    <aside className={styles.boks} aria-label={t.tittel}>
      <p className={styles.tittel}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {t.tittel}
      </p>
      <ul className={styles.liste}>
        {punkter.map((p) => (
          <li key={p}>
            <Check />
            {p}
          </li>
        ))}
      </ul>
      <p className={styles.selger}>{t.selger}</p>
      <p className={styles.lenker}>
        <Link to={lang === 'en' ? TERMS_EN_PATH : TERMS_NB_PATH}>{t.vilkar}</Link>
        {' · '}
        <Link to="/personvern" hrefLang="nb">{t.personvern}</Link>
        {' · '}
        <a href={`mailto:${ORG.email}?subject=${encodeURIComponent(produkt === 'siteview360' ? 'SiteView360 Pro' : 'Mini5Planner Pro')}`}>{t.kontakt}</a>
      </p>
    </aside>
  )
}
