import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import { annonsekilde } from '../lib/annonsekilde'
import { januarFrist, proPris, type SiteviewPriser } from '../lib/siteviewPriser'
import { metaNedlasting } from '../lib/samtykke'
import {
  SV_DOWNLOAD_MAC_URL,
  SV_DOWNLOAD_WINDOWS_URL,
  SV_EN_PATH,
  SV_NB_PATH,
  SV_RELEASES_URL,
  SV_TRIAL_DAYS,
} from '../lib/siteview360'
import SendLenke from './SendLenke'
import TurBilde from './TurBilde'
import styles from './SiteviewStart.module.css'

const INSTALLER = {
  windows: { url: SV_DOWNLOAD_WINDOWS_URL, label: 'Windows' },
  mac: { url: SV_DOWNLOAD_MAC_URL, label: 'Mac' },
}
type Plattform = keyof typeof INSTALLER
type StartProps = { sprak: 'nb' | 'en'; pris: SiteviewPriser | null }

const TEKST = {
  nb: {
    title: 'Vis byggeplassen',
    accent: 'slik den var.',
    intro: 'Film en runde med 360-kamera eller mobil før grøfta fylles igjen. SiteView360 lager en tur som byggherren kan gå gjennom i nettleseren.',
    demo: 'Sandsli · 13 stopp',
    report: 'Se rapporten (PDF)',
    download: 'Last ned for ',
    trial: ' dager gratis Pro uten kort eller konto.',
    free: 'Deretter er én tur med opptil 60 bilder gratis.',
    price: 'Se SiteView360 Pro.',
    once: 'Engangskjøp inkl. mva.',
    mac: 'Åpne .dmg-filen, dra SiteView360 til Programmer og åpne appen derfra.',
    windows: 'Åpne .exe-filen fra Nedlastinger, fullfør installasjonen og start SiteView360.',
    activation: 'Prøveperioden starter når appen får kontakt med lisensserveren. Sørg for at du er på nett.',
    fallback: 'Hent filen fra GitHub',
    requirements: 'Systemkrav',
    label: 'Overlevering med Pro',
    heading: 'Dette får byggherren',
    body: 'Se hvordan en stolpe under terrassen ble dokumentert før graving. I rapporten ser du bildeutsnitt og merknader. I turen kan du se deg rundt på stedet.',
    excerpt: 'Utdrag fra Sandsli med fire stopp. De tre merknadene og GPS-sporet er fiktive.',
    zip: 'Last ned eksempelpakken (ZIP, 5 MB)',
    guide: 'Pakk ut ZIP-filen og åpne index.html i nettleseren. Turen og PDF-en virker uten nett og uten SiteView360. Bakgrunnskartet krever nett.',
  },
  en: {
    title: 'Show the site',
    accent: 'as it was.',
    intro: 'Walk the site with a 360 camera or phone before the trench is filled in. SiteView360 turns your video into a tour your client can explore in a browser.',
    demo: 'Sandsli · 13 stops',
    report: 'View report (PDF)',
    download: 'Download for ',
    trial: ' days of Pro free. No card or account needed.',
    free: 'After that, keep one tour with up to 60 images for free.',
    price: 'Explore SiteView360 Pro.',
    once: 'One-time purchase, tax included.',
    mac: 'Open the .dmg file, drag SiteView360 to Applications, then open it from there.',
    windows: 'Open the .exe file in Downloads, finish the installation and launch SiteView360.',
    activation: 'Connect to the internet on first launch to activate your trial.',
    fallback: 'Get the file from GitHub',
    requirements: 'System requirements',
    label: 'Handover with Pro',
    heading: 'What your client receives',
    body: 'See how a post under the deck was documented before excavation. The report shows close-ups and notes. Open the tour to look around the site.',
    excerpt: 'Four stops from the Sandsli tour. The three notes and GPS track are fictional.',
    zip: 'Download sample package (ZIP, 5 MB)',
    guide: 'Unzip the folder and open index.html in a browser. The tour and PDF work offline without SiteView360. The background map needs internet access.',
  },
} as const

function Nedlasting({ sprak, pris }: StartProps) {
  const t = TEKST[sprak]
  const [anbefalt, setAnbefalt] = useState<Plattform>()
  const [valgt, setValgt] = useState<Plattform>()
  useEffect(() => {
    // Bare en lokal fremheving. Begge filer skal kunne velges på alle enheter.
    if (/Windows NT/i.test(navigator.userAgent)) setAnbefalt('windows')
    if (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints < 2) setAnbefalt('mac')
  }, [])

  function lastNed(plattform: Plattform) {
    setValgt(plattform)
    track('SiteView360 nedlasting', { plattform, annonse: annonsekilde(), sprak })
    metaNedlasting('siteview360', plattform)
  }

  const rekkefolge: Plattform[] = anbefalt === 'mac' ? ['mac', 'windows'] : ['windows', 'mac']
  return (
    <div className={styles.actions} id={sprak === 'nb' ? 'last-ned' : 'download'}>
      <SendLenke sprak={sprak} />
      <p className={styles.trial}>{SV_TRIAL_DAYS}{t.trial}</p>
      <div className={styles.buttons}>
        {rekkefolge.map((os) => (
          <a key={os} href={INSTALLER[os].url} onClick={() => lastNed(os)}
            className={anbefalt && anbefalt !== os ? styles.secondary : styles.primary}>
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 2v11m-5-5 5 5 5-5M2 13v4h16v-4" />
            </svg>
            {t.download}{INSTALLER[os].label}
          </a>
        ))}
      </div>
      <div role="status">
        {valgt && (
          <p className={styles.help}>
            {t[valgt]} {t.activation}{' '}
            <a href={sprak === 'nb' ? '#krav' : '#requirements'}>{t.requirements}</a> ·{' '}
            <a href={SV_RELEASES_URL} target="_blank" rel="noopener noreferrer">{t.fallback} ↗</a>
          </p>
        )}
      </div>
      <p className={styles.small}>
        {t.free}
        <span className={styles.price}>
          <a href="#pro" className={pris?.januar ? styles.january : undefined}>
            {pris ? 'Pro · ' + proPris(pris, sprak) : t.price}
          </a>{' '}
          {pris ? '– ' + t.once.charAt(0).toLowerCase() + t.once.slice(1) : t.once}
        </span>
        {pris?.januar && januarFrist[sprak]}
      </p>
    </div>
  )
}

export default function SiteviewStart({ sprak, pris }: StartProps) {
  const t = TEKST[sprak]
  const nb = sprak === 'nb'
  const base = '/demo/siteview360/eksempel/sandsli-' + sprak
  const pdf = { href: base + '.pdf', target: '_blank', rel: 'noopener noreferrer' }
  function eksempel(format: 'pdf' | 'zip', plassering: string) {
    track('SiteView360 eksempel', { format, plassering, sprak, annonse: annonsekilde() })
  }

  return (
    <>
      <section id="siteview360" className={styles.hero}>
        <div className={'container ' + styles.layout}>
          <div className={styles.intro}>
            <div className={styles.top}>
              <strong>SiteView360</strong>
              {nb
                ? <Link to={SV_EN_PATH} hrefLang="en" lang="en">In English</Link>
                : <Link to={SV_NB_PATH} hrefLang="nb" lang="nb">På norsk</Link>}
            </div>
            <h1>{t.title} <span>{t.accent}</span></h1>
            <p>{t.intro}</p>
          </div>
          <figure className={styles.media}>
            <TurBilde sprak={sprak} />
            <figcaption>
              {t.demo}
              <a {...pdf} onClick={() => eksempel('pdf', 'demo')}>{t.report} ↗</a>
            </figcaption>
          </figure>
          <Nedlasting sprak={sprak} pris={pris} />
        </div>
      </section>

      <section id={nb ? 'overlevering' : 'handover'} className={styles.package}>
        <div className={'container ' + styles.details}>
          <div className={styles.description}>
            <a href="#pro" className={styles.label}>{t.label}</a>
            <h2>{t.heading}</h2>
            <p>{t.body}</p>
            <p className={styles.small}>{t.excerpt}</p>
          </div>
          <a {...pdf} className={styles.pages} aria-label={t.report} onClick={() => eksempel('pdf', 'sider')}>
            {[1, 2].map(n => (
              <img key={n} src={base + '-' + n + '.webp'} width={708} height={1000} alt="" loading="lazy" />
            ))}
          </a>
          <div className={styles.resources}>
            <div className={styles.buttons}>
              <a {...pdf} className={styles.secondary} onClick={() => eksempel('pdf', 'pakke')}>{t.report} ↗</a>
              <a href={base + '.zip'} download className={styles.secondary} onClick={() => eksempel('zip', 'pakke')}>{t.zip} ↓</a>
            </div>
            <p className={styles.small}>{t.guide}</p>
          </div>
        </div>
      </section>
    </>
  )
}
