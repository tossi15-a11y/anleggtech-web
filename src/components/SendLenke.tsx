import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import { annonsekilde } from '../lib/annonsekilde'
import { bestillLenke } from '../lib/lenkePaEpost'
import styles from './SendLenke.module.css'

const TEKST = {
  en: {
    tittel: 'On your phone? Get the link by email',
    ingress: 'SiteView360 runs on Mac and Windows. Get the download link and open it on your computer.',
    etikett: 'Your email',
    knapp: 'Send link',
    sender: 'Sending…',
    sendt: 'Sent. Check your inbox (and the spam folder) and open the link on your computer.',
    feil: 'Could not send right now. Try again in a minute.',
    ugyldig: 'Check the email address.',
    personvern: 'The address is only used for this one email and is not added to any list.',
    personvernLenke: 'Privacy',
    fast: 'Email me the download link',
  },
  nb: {
    tittel: 'På mobilen? Få lenka på e-post',
    ingress: 'SiteView360 er et program for Mac og Windows. Få nedlastingslenka og åpne den på maskinen.',
    etikett: 'E-postadressen din',
    knapp: 'Send lenka',
    sender: 'Sender …',
    sendt: 'Sendt. Se i innboksen (og søppelposten), og åpne lenka på maskinen.',
    feil: 'Fikk ikke sendt nå. Prøv igjen om et minutt.',
    ugyldig: 'Sjekk e-postadressen.',
    personvern: 'Adressen brukes bare til denne ene e-posten og legges ikke i noen liste.',
    personvernLenke: 'Personvern',
    fast: 'Send meg lenka på e-post',
  },
} as const

type Tilstand = 'klar' | 'sender' | 'sendt' | 'feil' | 'ugyldig'

export default function SendLenke({ sprak }: { sprak: 'en' | 'nb' }) {
  const t = TEKST[sprak]
  const [epost, setEpost] = useState('')
  const [nettside, setNettside] = useState('')
  const [tilstand, setTilstand] = useState<Tilstand>('klar')
  const skjema = useRef<HTMLFormElement>(null)
  const felt = useRef<HTMLInputElement>(null)
  // Den faste knappen nederst vises når feltet er ute av syne og bunnteksten ikke er nådd
  const [feltSynlig, setFeltSynlig] = useState(true)
  const [bunnNadd, setBunnNadd] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !felt.current) return
    const feltVakt = new IntersectionObserver(([e]) => setFeltSynlig(e.intersectionRatio > 0.5), { threshold: [0, 0.5, 1] })
    feltVakt.observe(felt.current)
    const bunn = document.querySelector('footer')
    const bunnVakt = new IntersectionObserver(([e]) => setBunnNadd(e.isIntersecting))
    if (bunn) bunnVakt.observe(bunn)
    return () => {
      feltVakt.disconnect()
      bunnVakt.disconnect()
    }
  }, [])

  async function send(e: FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(epost.trim())) return setTilstand('ugyldig')
    setTilstand('sender')
    const svar = await bestillLenke(epost.trim(), sprak, nettside)
    setTilstand(svar)
    if (svar === 'sendt') track('SiteView360 lenke på e-post', { annonse: annonsekilde(), sprak })
  }

  function tilSkjema() {
    skjema.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    felt.current?.focus({ preventScroll: true })
  }

  const visFast = tilstand !== 'sendt' && !feltSynlig && !bunnNadd

  return (
    <>
      <form ref={skjema} className={styles.boks} onSubmit={send} noValidate>
        <p className={styles.tittel}>{t.tittel}</p>
        {tilstand === 'sendt' ? (
          <p className={styles.sendt} role="status">{t.sendt}</p>
        ) : (
          <>
            <div className={styles.rad}>
              <label className={styles.skjult} htmlFor={`sv-lenke-${sprak}`}>{t.etikett}</label>
              <input
                ref={felt}
                id={`sv-lenke-${sprak}`}
                className={styles.felt}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={t.etikett}
                value={epost}
                onChange={(e) => { setEpost(e.target.value); if (tilstand !== 'sender') setTilstand('klar') }}
                maxLength={254}
                required
              />
              <button className={styles.knapp} type="submit" disabled={tilstand === 'sender'}>
                {tilstand === 'sender' ? t.sender : t.knapp}
              </button>
            </div>
            <input
              className={styles.honning}
              type="text"
              name="nettside"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={nettside}
              onChange={(e) => setNettside(e.target.value)}
            />
            {tilstand === 'ugyldig' && <p className={styles.melding} role="alert">{t.ugyldig}</p>}
            {tilstand === 'feil' && <p className={styles.melding} role="alert">{t.feil}</p>}
          </>
        )}
        <p className={styles.ingress}>{t.ingress}</p>
        <p className={styles.personvern}>
          {t.personvern} <Link to="/personvern">{t.personvernLenke}</Link>
        </p>
      </form>
      <div className={`${styles.fast} ${visFast ? styles.fastVis : ''}`} aria-hidden={!visFast}>
        <button type="button" className={styles.fastKnapp} onClick={tilSkjema} tabIndex={visFast ? 0 : -1}>
          {t.fast}
        </button>
      </div>
    </>
  )
}
