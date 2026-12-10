import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'
import Pricing, { type PricingTier } from '../components/Pricing'
import NotertOmvisning from '../components/NotertOmvisning'
import { BRAKKE, omvisningBilde } from '../lib/notertOmvisning'
import styles from './Programvare.module.css'

const PILOT_URL = 'https://notert.anleggtech.no/pilot'

const audiences = [
  {
    title: 'Anleggsledere',
    description:
      'Slipp å skrive referatet fra bunnen av etter byggemøtet. Notert er en automatisk referent: den skriver mens dere snakker og lager et referatutkast med automatisk flagging av endringer og fristforlengelser.',
  },
  {
    title: 'Prosjektledere',
    description:
      'Du holder mange møter parallelt. Notert fanger NS 8405–8417-forhold du ellers ville glemt, og merker dem mens det fortsatt er tid til å varsle.',
  },
  {
    title: 'Byggherrekontakter',
    description:
      'Få et strukturert referatutkast etter møtet, med tydelig flagging av kontraktsmessige forhold som krever oppfølging.',
  },
  {
    title: 'HMS-ansvarlige',
    description:
      'Aktiver HMS-flagging og fang nesten-ulykker, SHA-avvik, SJA-krav og forskriftsforhold automatisk i alle vernerunder og byggemøter.',
  },
]

const useCases = [
  {
    title: 'Live byggemøter',
    tagline: 'Transkriberer mens dere snakker',
    description:
      'Sett mobilen på bordet og trykk start. Lyden går via Noterts relé til tale-til-tekst og blir til tekst mens dere snakker. Lyden lagres ikke, bare teksten.',
    points: [
      'Sanntids-transkripsjon som skiller mellom talerne',
      'Fungerer på 2-timers byggemøter med flere talere',
      'Lyden lagres ikke, bare teksten',
    ],
  },
  {
    title: 'NS-kontrakt-flagging',
    tagline: 'Se varslingspliktige forhold mens det er tid',
    description:
      'Referatutkastet merker mulige endringer, fristforlengelser, vederlagsjusteringer og avvik fra spesifikasjon. Hvert flagg viser hva som ble sagt og hvilket punkt det kan treffe i den valgte kontrakten. Du kontrollerer og avgjør.',
    points: [
      'Støtter NS 8405, 8406, 8407, 8408, 8415, 8416, 8417',
      'Punkthenvisning per flagg (f.eks. «NS 8405 pkt. 24.4»)',
      'Lukk flagg med notat, så det er sporbart hva som ble gjort',
    ],
  },
  {
    title: 'HMS, NS 3420 og forskriftsflagg',
    tagline: 'Ett verktøy, alle kategorier',
    description:
      'Velg per møte hvilke flagg-kategorier som skal aktiveres. HMS er krysset av fra start for byggemøte, oppstartsmøte, vernerunde og befaring. Vernerunde kan kombinere kontrakt + HMS + TEK17 + plan- og bygningsloven.',
    points: [
      'HMS: nesten-ulykker, SHA-avvik, sprengningsvarsel, SJA-krav',
      'NS 3420: mengde-, enhetspris-, beskrivelses-avvik',
      'Forskrift: TEK17, Plan- og bygningsloven',
    ],
  },
]

const brakkeSrcSet = (format: 'avif' | 'webp') =>
  BRAKKE.bredder.map((b) => `${omvisningBilde(BRAKKE.navn, b, format)} ${b}w`).join(', ')
const BRAKKE_SIZES = '(min-width: 961px) 400px, (min-width: 520px) 440px, calc(100vw - 2.5rem)'

const notertTiers: PricingTier[] = [
  {
    name: 'Prøv gratis',
    price: '0',
    unit: 'kr i 90 dager',
    priceNote: 'Uten kort og uten binding',
    description: 'Alle starter her. Bruk Notert i egne møter før dere bestemmer dere.',
    features: [
      '90 dagers gratis bruk',
      'Alt i Standard',
      '3 timer transkribering i måneden, omtrent to byggemøter',
      'Ta med så mange kolleger dere vil',
      'Trenger dere flere timer, starter dere abonnementet når som helst',
    ],
    highlighted: true,
    badge: 'Start her',
    cta: {
      label: 'Prøv gratis i 90 dager',
      href: PILOT_URL,
      event: 'Notert pilot',
    },
  },
  {
    name: 'Standard',
    price: '499',
    unit: 'kr / bruker / mnd',
    priceNote: 'Under 50 kr per møte ved 10 byggemøter i måneden',
    description: 'For anleggs- og prosjektledere som vil ha et referatutkast fra hvert møte.',
    features: [
      '20 timer transkribering per bruker i måneden',
      'Timene deles i firmaet',
      'Alle NS-standarder (8405–8417)',
      'HMS- og forskriftsflagging',
      'Live transkripsjon på norsk',
      'Referatutkastet på e-post etter møtet',
      'Aksjonsliste som føres videre fra møte til møte',
    ],
    cta: {
      label: 'Prøv gratis i 90 dager',
      href: PILOT_URL,
      event: 'Notert pilot',
    },
  },
  {
    name: 'Bedrift',
    price: '1 990',
    unit: 'kr / firma / mnd',
    priceNote: 'Tilsvarer 398 kr per bruker ved fem brukere',
    description: 'For entreprenører med flere prosjektledere som vil ha felles fagvokabular og flaggoversikt for hele firmaet.',
    features: [
      'Alt i Standard for inntil 5 brukere',
      '100 timer transkribering i måneden',
      'Felles fagvokabular for hele firmaet',
      'Felles oppgaveliste og flaggoversikt på tvers av prosjekter',
      'Referatvarsel til Slack eller Discord for teamet',
      'Prioritert support',
    ],
    cta: {
      label: 'Prøv gratis i 90 dager',
      href: PILOT_URL,
      event: 'Notert pilot',
    },
  },
]

export default function NotertPage() {
  return (
    <>
      <Seo
        title="Notert – automatisk referent med NS- og HMS-flagging | AnleggTech AS"
        description="Notert er en automatisk referent: den transkriberer byggemøter live og flagger NS 8405–8417-forhold og HMS-avvik. Lyden lagres ikke, bare teksten."
        path="/notert"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Notert',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description:
            'AI-referent for byggebransjen: live transkripsjon av byggemøter med automatisk flagging av NS-kontraktsforhold og HMS-avvik.',
          publisher: { '@type': 'Organization', name: 'AnleggTech AS', url: 'https://www.anleggtech.no' },
        }}
      />
      <Navbar cta={{ label: 'Prøv gratis', href: PILOT_URL, event: 'Notert pilot' }} />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner} ${styles.heroSplit}`}>
            <div>
              <div className={styles.backRow}>
                <Link to="/" className={styles.backLink}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M11 4L7 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Tilbake til AnleggTech
                </Link>
              </div>
              <span className={styles.tag}>AI-referent</span>
              <h1 className={styles.title}>
                En automatisk referent <span className={styles.accent}>som forstår byggeplassen</span>
              </h1>
              <p className={styles.subtitle}>
                Notert er en automatisk referent bygget for anleggsbransjen. Live transkripsjon
                av byggemøter, befaringer og vernerunder, med automatisk flagging av
                kontraktsmessige forhold (NS 8405–8417), HMS-avvik og forskriftspunkter.
                Den skriver mens dere snakker. Lyden lagres ikke, bare teksten.
              </p>
              <div className={styles.heroCtas}>
                <a
                  href={PILOT_URL}
                  className={styles.ctaPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('Notert pilot', { kilde: 'topp' })}
                >
                  Prøv gratis i 90 dager
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="#priser" className={styles.ctaSecondary}>
                  Se priser
                </a>
                <a
                  href="https://notert.anleggtech.no/last-ned"
                  className={styles.ctaSecondary}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Last ned appen
                </a>
              </div>
            </div>
            <figure className={styles.heroMedia}>
              <picture>
                <source type="image/avif" srcSet={brakkeSrcSet('avif')} sizes={BRAKKE_SIZES} />
                <source type="image/webp" srcSet={brakkeSrcSet('webp')} sizes={BRAKKE_SIZES} />
                <img
                  src={omvisningBilde(BRAKKE.navn, 720, 'webp')}
                  alt={BRAKKE.alt}
                  width={BRAKKE.bredde}
                  height={BRAKKE.hoyde}
                  decoding="async"
                />
              </picture>
              <figcaption>{BRAKKE.tekst}</figcaption>
            </figure>
          </div>
        </section>

        <section id="notert" className={styles.product}>
          <div className={`container ${styles.productInner}`}>

            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Slik fungerer det</span>
              <h2 className={styles.productHeading}>
                Live transkripsjon → automatisk flagging → referatutkast
              </h2>
              <p className={styles.productLead}>
                Notert skriver møtet som tekst via mikrofonen på telefonen eller PCen,
                kjenner igjen norsk fagspråk, og lager et referatutkast med strukturert flagging
                av hva som krever oppfølging, få minutter etter at møtet er slutt.
              </p>
            </div>

            <NotertOmvisning />

            <div className={styles.useCases}>
              {useCases.map((uc) => (
                <article key={uc.title} className={styles.useCase}>
                  <h3 className={styles.useCaseTitle}>{uc.title}</h3>
                  <p className={styles.useCaseTagline}>{uc.tagline}</p>
                  <p className={styles.useCaseDesc}>{uc.description}</p>
                  <ul className={styles.useCasePoints}>
                    {uc.points.map((p) => (
                      <li key={p}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M2 7l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className={styles.audienceBlock}>
              <h2 className={styles.audienceHeading}>Hvem er dette for?</h2>
              <p className={styles.audienceLead}>
                Alle som holder eller deltar i strukturerte byggeplassmøter, og som
                trenger sporbar dokumentasjon med kontrakts­messige og HMS-relaterte
                flagg.
              </p>
              <div className={styles.audienceGrid}>
                {audiences.map((a) => (
                  <div key={a.title} className={styles.audienceCard}>
                    <h3 className={styles.audienceCardTitle}>{a.title}</h3>
                    <p className={styles.audienceCardDesc}>{a.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.howBlock}>
              <h2 className={styles.howHeading}>Slik kommer du i gang</h2>
              <ol className={styles.howList}>
                <li>
                  <span className={styles.howStep}>1</span>
                  <div>
                    <strong>Opprett møte</strong>
                    <p>Velg møtetype, kontraktsstandard (NS 8405–8417) og hvilke flagg-kategorier som er aktive.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Trykk start</strong>
                    <p>Mobil på bordet. Notert skriver mens dere snakker. Lyden lagres ikke, bare teksten.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Få referatutkast</strong>
                    <p>Etter møtet får du et strukturert referatutkast på e-post, med flagg gruppert per kategori. Du kontrollerer det før det sendes videre.</p>
                  </div>
                </li>
              </ol>
            </div>

          </div>
        </section>

        <Pricing
          heading="Enkel pris, ingen overraskelser"
          lead="Alle starter med 90 dager gratis og 3 timer transkribering i måneden. Trenger dere flere timer, velger dere Standard eller Bedrift i Notert og betaler med kort. Det kan dere gjøre fra første dag."
          tiers={notertTiers}
          pilotNote="Trenger firmaet flere timer, eller er dere flere enn 50 brukere? Ta kontakt på torstein@anleggtech.no."
          accentColor="#f59e0b"
          footnote="Prisene er uten merverdiavgift. Anleggtech AS er ikke mva-registrert, så ingenting kommer i tillegg. Ingen binding: abonnementet betales månedlig med kort og kan sies opp når som helst. Timer som ikke brukes, overføres ikke til neste måned."
        />

        <section className={styles.cta}>
          <div className={`container ${styles.ctaInner}`}>
            <h2 className={styles.ctaHeading}>Klar for å prøve Notert?</h2>
            <p className={styles.ctaLead}>
              Start med 90 dager gratis og bruk Notert i et ekte byggemøte. Vil du heller
              se det først?{' '}
              <a href="mailto:torstein@anleggtech.no?subject=Notert%20%E2%80%94%20demo%2Finfo&body=Hei%2C%0A%0AJeg%20vil%20gjerne%20se%20en%20demo%20av%20Notert.%20Mitt%20firma%20er%20___%2C%20og%20vi%20har%20typisk%20___%20byggem%C3%B8ter%20i%20uka.%0A%0A">Bestill en 15-minutters demo på Teams</a>.
            </p>
            <a
              href={PILOT_URL}
              className={styles.ctaButton}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('Notert pilot', { kilde: 'bunn' })}
            >
              Prøv gratis i 90 dager
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
