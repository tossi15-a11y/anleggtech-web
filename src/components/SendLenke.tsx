import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import { annonsekilde } from '../lib/annonsekilde'
import styles from './SendLenke.module.css'

const ENDEPUNKT = 'https://siteview360-lisens.vercel.app/api/lenke'

const TEKST = {
  en: {
    tittel: 'On your phone? Get the link by email',
    ingress: 'SiteView360 runs on Mac and Windows. We send one email with the download link, so you can open it on your computer.',
    etikett: 'Your email',
    knapp: 'Email me the link',
    sender: 'Sending…',
    sendt: 'Sent. Check your inbox (and the spam folder) and open the link on your computer.',
    feil: 'Could not send right now. Try again in a minute.',
    ugyldig: 'Check the email address.',
    personvern: 'The address is only used for this one email and is not added to any list.',
    personvernLenke: 'Privacy',
  },
  nb: {
    tittel: 'På mobilen? Få lenka på e-post',
    ingress: 'SiteView360 er et program for Mac og Windows. Vi sender én e-post med nedlastingslenka, så du kan åpne den på maskinen.',
    etikett: 'E-postadressen din',
    knapp: 'Send meg lenka',
    sender: 'Sender …',
    sendt: 'Sendt. Se i innboksen (og søppelposten), og åpne lenka på maskinen.',
    feil: 'Fikk ikke sendt nå. Prøv igjen om et minutt.',
    ugyldig: 'Sjekk e-postadressen.',
    personvern: 'Adressen brukes bare til denne ene e-posten og legges ikke i noen liste.',
    personvernLenke: 'Personvern',
  },
} as const

type Tilstand = 'klar' | 'sender' | 'sendt' | 'feil' | 'ugyldig'

export default function SendLenke({ sprak }: { sprak: 'en' | 'nb' }) {
  const t = TEKST[sprak]
  const [epost, setEpost] = useState('')
  const [nettside, setNettside] = useState('')
  const [tilstand, setTilstand] = useState<Tilstand>('klar')

  async function send(e: FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(epost.trim())) return setTilstand('ugyldig')
    setTilstand('sender')
    try {
      const svar = await fetch(ENDEPUNKT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ epost: epost.trim(), sprak, kilde: annonsekilde(), nettside }),
      })
      if (svar.status === 400) return setTilstand('ugyldig')
      if (!svar.ok) return setTilstand('feil')
      setTilstand('sendt')
      track('SiteView360 lenke på e-post', { annonse: annonsekilde(), sprak })
    } catch {
      setTilstand('feil')
    }
  }

  return (
    <form className={styles.boks} onSubmit={send} noValidate>
      <p className={styles.tittel}>{t.tittel}</p>
      <p className={styles.ingress}>{t.ingress}</p>
      {tilstand === 'sendt' ? (
        <p className={styles.sendt} role="status">{t.sendt}</p>
      ) : (
        <>
          <div className={styles.rad}>
            <label className={styles.skjult} htmlFor={`sv-lenke-${sprak}`}>{t.etikett}</label>
            <input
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
      <p className={styles.personvern}>
        {t.personvern} <Link to="/personvern">{t.personvernLenke}</Link>
      </p>
    </form>
  )
}
