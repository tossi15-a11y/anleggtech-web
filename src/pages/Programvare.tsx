import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import Navbar from '../components/Navbar'
import Seo, { BASE_URL } from '../components/Seo'
import Footer from '../components/Footer'
import SendLenke from '../components/SendLenke'
import TurBilde from '../components/TurBilde'
import Trygghet from '../components/Trygghet'
import { Arrow, Check } from '../components/Icons'
import { annonsekilde } from '../lib/annonsekilde'
import { metaKjop, metaNedlasting } from '../lib/samtykke'
import {
  SV_ALTERNATES,
  SV_BUY_PRO_URL,
  SV_DEMO_URL,
  SV_DOWNLOAD_MAC_URL,
  SV_DOWNLOAD_WINDOWS_URL,
  SV_EN_PATH,
  SV_GUIDES,
  SV_NB_PATH,
  SV_TRADEMARK_NB,
  SV_VERSION,
} from '../lib/siteview360'
import styles from './Programvare.module.css'
import shared from './en/Mini5plannerEn.module.css'
import media from './Mini5plannerMedia.module.css'
import own from './en/Siteview360En.module.css'

const nedlasting = (plattform: string) => () => {
  track('SiteView360 nedlasting', { plattform, annonse: annonsekilde() })
  metaNedlasting('siteview360', plattform)
}

const PRO_BESKRIVELSE =
  'Pro gir ubegrenset antall turer og bilder, før/etter-sammenligning, ekstern deling og overleveringspakker med interaktiv HTML-tur og PDF med firmaprofil. Engangskjøpet inkluderer mva og alle 1.x-oppdateringer.'

// a er ren tekst til FAQPage i strukturert data; body vises på siden når svaret trenger lenker
const faq: { q: string; a: string; body?: ReactNode }[] = [
  {
    q: 'Må jeg ha 360-kamera?',
    a: 'Nei. Du kan også bruke vanlig video fra telefonen. Med 360-kamera kan du se deg rundt i alle retninger på hvert sted. Med telefon får du vanlige bilder langs ruten som du går gjennom, uten å kunne se deg rundt. Merknader, deling og eksport virker likt for begge.',
  },
  {
    q: 'Hvilke 360-kameraer virker?',
    a: 'SiteView360 leser den eksporterte videofila, ikke kameraet. Kan kameraets egen app eksportere ferdig 360-video som MP4 i 2:1, kan SiteView360 bruke den. Rå .insv-filer fra Insta360 må eksporteres i Insta360 Studio først. Våre egne opptak er fra et Insta360 X4.',
  },
  {
    q: 'Hvor lang tid tar det?',
    a: 'Du filmer så lenge runden tar. Etterpå lager programmet turen selv. Et eksempel: et 62 sekunder langt 8K-opptak fra et Insta360-kamera ble 13 bilder på 100 sekunder på en Mac Studio. Tiden avhenger av videoen og maskinen.',
  },
  {
    q: 'Trenger jeg GPS?',
    a: 'Nei, GPS-spor (GPX) er valgfritt. Med spor havner bildene på kartet, og turen får et minikart. Uten spor blir turen en rekke bilder du går gjennom. Stemmer ikke kameraklokka med sporet, sier programmet fra, og du kan justere forskyvningen.',
  },
  {
    q: 'Forlater noe maskinen min?',
    a: 'SiteView360 lagrer prosjektene på maskinen din. Du velger selv når du vil dele dem. Med en ekstern lenke i Pro får alle som har lenken, se hele prosjektet med kundesynlige merknader, også når lenken åpner én bestemt merknad. Lenken går via Cloudflare og virker mens appen er åpen og delingen er aktiv.',
  },
  {
    q: 'Hvordan ser andre turen?',
    a: 'Alle kan dele med QR-kode på samme trådløse nett eller lage en enkel PDF uten bilder. Med Pro kan du også sende en midlertidig lenke eller gi kunden en overleveringsmappe med interaktiv HTML-tur, PDF med bilder og en veiledning. Kunden åpner turen i nettleseren.',
  },
  {
    q: 'Sladder programmet ansikter?',
    a: 'Nei. Tenk på hvem som er med i bildene før du deler en tur. I demoen vår ble ansiktene sladdet før vi la den ut.',
  },
  {
    q: 'Kan jeg prøve Pro før jeg kjøper?',
    a: 'Ja. Du får prøve hele Pro i 14 dager fra første gang SiteView360 kobler seg til lisensserveren på maskinen. Du trenger verken kort, nøkkel eller konto. Når prøven er over, kan du fortsatt åpne turene du har laget. Eksporterte filer blir liggende som før.',
  },
  {
    q: 'Er Pro et abonnement?',
    a: 'Nei. Pro er et engangskjøp på 990 kr inkludert mva, med alle 1.x-oppdateringer. Lisensnøkkelen kommer på e-post. Du aktiverer den på nett én gang, på høyst tre maskiner, og etterpå virker Pro også uten nett.',
  },
  {
    q: 'Hva om jeg angrer?',
    a: 'Du får full refusjon hvis du ber om det innen 14 dager etter kjøpet, uten å oppgi grunn. Send en e-post til torstein@anleggtech.no. Lisensen sperres når kjøpet er refundert.',
    body: (
      <p>
        Du får full refusjon hvis du ber om det innen 14 dager etter kjøpet, uten å oppgi grunn.
        Send en e-post til <a href="mailto:torstein@anleggtech.no?subject=Refusjon" className={shared.inline}>torstein@anleggtech.no</a>.
        Lisensen sperres når kjøpet er refundert. Alt står i{' '}
        <Link to="/vilkar" className={shared.inline}>kjøps- og lisensvilkårene</Link>.
      </p>
    ),
  },
  {
    q: 'Hvem lager programmet?',
    a: 'AnleggTech AS i Bjørnafjorden, org.nr. 936 032 265. Vi lager programvare for anleggsbransjen. SiteView360 finnes på norsk og engelsk.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'SiteView360',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'macOS 13 eller nyere, Windows 10 og 11 (64-bit)',
      softwareVersion: SV_VERSION,
      inLanguage: 'nb',
      url: `${BASE_URL}${SV_NB_PATH}`,
      downloadUrl: `${BASE_URL}${SV_NB_PATH}#last-ned`,
      screenshot: `${BASE_URL}/images/siteview360/viewer.webp`,
      description:
        'Program for Mac og Windows som gjør video fra en gåtur over byggeplassen om til en tur du klikker deg gjennom, som i Street View. Kjører lokalt, uten konto og uten sky. Pro er et engangskjøp.',
      offers: [
        { '@type': 'Offer', name: 'SiteView360 gratisutgave', price: '0', priceCurrency: 'NOK' },
        { '@type': 'Offer', name: 'SiteView360 Pro', description: PRO_BESKRIVELSE, price: '990', priceCurrency: 'NOK', url: `${BASE_URL}${SV_NB_PATH}#pro` },
      ],
      publisher: { '@type': 'Organization', name: 'AnleggTech AS', url: BASE_URL },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

const flyt = ['Film en rask runde', 'Turen lages automatisk', 'Tur som i Street View', 'Klar som dokumentasjon']

const features = [
  {
    title: 'En tur du klikker deg gjennom',
    tagline: 'Som i Street View, på din egen plass',
    description:
      'Hvert bilde er 360° rundt deg. Pilene i bildet tar deg til neste eller forrige sted, og blikket holder samme retning når du går videre.',
    points: ['Minikart med sporet når du legger ved GPS-spor', 'Kompass, og tidslinje for å hoppe hvor som helst i runden', 'Merknader festet til et punkt i bildet'],
  },
  {
    title: 'Prosjekter, turer og kart',
    tagline: 'Før, under og etter',
    description:
      'Finn igjen en merknad på tvers av prosjekter. Med Pro kan du dokumentere samme sted flere ganger og se hva som har endret seg.',
    points: ['Kartside med alle prosjekter', 'Flere turer i hvert prosjekt (Pro)', 'To turer side om side (Pro)'],
  },
  {
    title: 'Lever til byggherren',
    tagline: 'Fra befaring til ferdig dokumentasjon',
    description: 'Vis hvor ventilen ligger før grøfta fylles igjen. Kunden kan åpne turen i en nettleser.',
    points: ['Lokal QR-deling og enkel PDF', 'Midlertidig lenke til prosjektet (Pro)', 'Interaktiv tur, PDF med bilder og veiledning i én mappe (Pro)'],
  },
]

const bruksomrader = [
  { title: 'Før graving, sprengning og riving', description: 'Gå over plassen og naboområdet før arbeidet starter, så har du dokumentert hvordan det så ut.' },
  { title: 'Framdrift til byggherren', description: 'Film en ny runde hver uke eller måned. Byggherren følger arbeidet uten å reise ut.' },
  { title: 'Overlevering og sluttdokumentasjon', description: 'En runde over den ferdige plassen til resten av prosjektdokumentasjonen, eller til eieren og neste entreprenør.' },
  { title: 'Tvist og forsikringssak', description: 'Blir det uenighet om skade eller om hva som var der fra før, viser turen hvordan plassen så ut den dagen den ble filmet.' },
  { title: 'HMS og riggplan', description: 'Vis hvordan plassen er rigget: gjerder, adkomst og lagerplass, for eksempel som del av en vernerunde.' },
  { title: 'Nabovarsel og befaring', description: 'Ta med turen på befaring eller i møte, så alle ser det samme uten å stå på plassen.' },
]

const krav = [
  { title: 'Mac', description: 'macOS 13 eller nyere, Apple silicon eller Intel. Signert og godkjent av Apple.' },
  {
    title: 'Windows',
    description:
      'Windows 10 eller 11, 64-bit. Appen og installasjonsprogrammet er digitalt signert med Anleggtech AS som utgiver.',
  },
  {
    title: 'Video',
    description:
      'Fra 360-kamera: ferdig 360-video i MP4, 2:1, eksportert fra kameraets egen app, for eksempel Insta360 Studio. Rå .insv-filer godtas ikke. Fra telefon: vanlig video (.mp4, .mov eller .m4v), som gir tur uten å se seg rundt.',
  },
  { title: 'GPS-spor (valgfritt)', description: 'En GPX-fil. Med den havner bildene på kartet, og turen får minikart.' },
  { title: 'Språk', description: 'Norsk og engelsk.' },
  { title: 'Å se en delt tur', description: 'En nettleser, på PC eller telefon. Ingen app og ingen konto.' },
]

const gratis = [
  'Én egen tur om gangen på tvers av prosjekter, inntil 60 bilder ved ny import',
  'Prøveturen på Sandsli kommer i tillegg',
  'Kart, merknader, søk og QR-deling på samme trådløse nett',
  'Enkel PDF med tekst og tilgjengelige koordinater, uten bilder',
  'Delte turer og rapporter merkes med SiteView360',
]

const pro = [
  'Ubegrenset antall turer og bilder',
  'Sammenlign to befaringer side om side',
  'Del hele prosjektet med en midlertidig ekstern lenke',
  'Eksporter en interaktiv HTML-tur som kunden kan åpne lokalt',
  'Lag PDF med bilder, 360°-utsnitt og en skisse av ruten når du har GPS-spor',
  'Samle HTML-tur, PDF og veiledning i én overleveringspakke',
  'Eget firmanavn og logo på delte turer, eksporter og rapporter',
  'Egen logo på lappen som skjuler stang og fotograf i 360-bildene',
  'Alle 1.x-oppdateringer',
]

const SKJERMBILDER = [
  { file: 'detail.png', caption: 'Et prosjekt med turene sine, og knapper for eksport, sammenligning, QR-deling og ny tur.', alt: 'Prosjektsiden i SiteView360 med én tur på 13 bilder' },
  { file: 'map.png', caption: 'Kartsiden med ruten til en tur som har GPS-spor.', alt: 'Kartsiden i SiteView360 med en kort rute på et OpenStreetMap-kart' },
  { file: 'upload.png', caption: 'Ny tur: slipp inn videoen og eventuelt et GPX-spor, og velg sekunder mellom bildene.', alt: 'Skjema for ny tur i SiteView360 med felt for navn, video, GPX-spor og sekunder mellom bildene' },
]

const veiledninger = [SV_GUIDES.insta360, SV_GUIDES.phone, SV_GUIDES.documentSite, SV_GUIDES.openspaceAlt]

function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <figure className={own.demo}>
      <div className={`${own.demoFrame} ${open ? own.demoFrameOpen : ''}`}>
        {open ? (
          <iframe src={SV_DEMO_URL} title="Demotur i SiteView360" allow="fullscreen" allowFullScreen />
        ) : (
          <a
            href={SV_DEMO_URL}
            className={own.demoPoster}
            onClick={(e) => {
              e.preventDefault()
              setOpen(true)
              track('SiteView360 demo', { visning: 'innebygd', annonse: annonsekilde() })
            }}
          >
            <img
              src="/images/siteview360/viewer.webp"
              alt="Turvisningen i SiteView360 med pil til neste bilde, minikart med sporet og kompass"
              width={1400}
              height={868}
              loading="lazy"
            />
            <span className={own.demoPlay}>
              Gå gjennom demoturen
              <Arrow />
            </span>
          </a>
        )}
      </div>
      <div className={own.demoBar}>
        <figcaption>
          {open
            ? 'Dra for å se deg rundt. Trykk på pilen i bildet, eller bruk Forrige og Neste. Hvert bilde er rundt 1 MB og lastes når du kommer dit.'
            : 'Visningen i SiteView360: pil til neste bilde, minikart med sporet, kompass og tidslinje. Trykk for å laste den eksporterte demoturen her. Brukerflaten i demoen er på engelsk.'}
        </figcaption>
        <a
          href={SV_DEMO_URL}
          target="_blank"
          rel="noopener"
          className={own.demoLink}
          onClick={() => track('SiteView360 demo', { visning: 'ny fane', annonse: annonsekilde() })}
        >
          Åpne demoen i ny fane <Arrow />
        </a>
      </div>
    </figure>
  )
}

export default function Programvare() {
  return (
    <>
      <Seo
        title="SiteView360 – 360-dokumentasjon av byggeplassen, som i Street View | AnleggTech AS"
        description="Film en rask runde med 360-kamera eller telefon, så lager SiteView360 turen automatisk: som i Street View, klar som dokumentasjon. For Mac og Windows. Pro er et engangskjøp."
        path={SV_NB_PATH}
        alternates={SV_ALTERNATES}
        jsonLd={jsonLd}
      />
      <Navbar />
      <main className={`${styles.main} ${own.mainMobil}`}>

        <section id="siteview360" className={`${styles.hero} ${own.heroMobil}`}>
          <div className={`container ${styles.heroInner}`}>
            <div className={`${styles.backRow} ${styles.backRowSplit} ${own.backRowMobil}`}>
              <span className={shared.maker}>Fra AnleggTech AS, Norge</span>
              <Link to={SV_EN_PATH} className={styles.backLink} hrefLang="en" lang="en">
                In English
              </Link>
            </div>
            <span className={`${styles.tag} ${own.tagMobil}`}>360°-dokumentasjon av byggeplassen</span>
            <h1 className={`${styles.title} ${own.tittelMobil}`}>
              Film en rask runde over plassen. <span className={styles.accent}>Turen lages automatisk.</span>
            </h1>
            <TurBilde sprak="nb" />
            <SendLenke sprak="nb" />
            <p className={styles.subtitle}>
              SiteView360 gjør videoen fra en gåtur om til en tur du klikker deg gjennom, som i Street
              View. Med 360-kamera ser du deg rundt i hvert bilde, og med GPS-spor ser du på kartet hvor
              hvert bilde er tatt. Bruk den som dokumentasjon før dere graver, sprenger eller river, som
              framdrift til byggherren og ved overlevering. Programmet kjører på Mac og Windows og
              lagrer prosjektene lokalt.
            </p>
            <ol className={own.flyt} aria-label="Slik virker det">
              {flyt.map((steg, i) => (
                <li key={steg}>
                  <span className={own.flytNr}>{i + 1}</span>
                  {steg}
                </li>
              ))}
            </ol>
            <div id="last-ned" className={`${styles.heroCtas} ${styles.downloadCtas}`}>
              <div className={styles.downloadOption}>
                <a href={SV_DOWNLOAD_MAC_URL} className={styles.ctaPrimary} onClick={nedlasting('mac')}>
                  Last ned for Mac
                  <Arrow />
                </a>
                <p className={styles.downloadNote}>macOS 13 eller nyere, Apple silicon og Intel. Signert og godkjent av Apple.</p>
              </div>
              <div className={styles.downloadOption}>
                <a href={SV_DOWNLOAD_WINDOWS_URL} className={styles.ctaPrimary} onClick={nedlasting('windows')}>
                  Last ned for Windows
                  <Arrow />
                </a>
                <p className={styles.downloadNote}>
                  Windows 10 eller 11, 64-bit. Digitalt signert med Anleggtech AS som utgiver.
                </p>
              </div>
              <a href="#demo" className={styles.ctaSecondary}>
                Gå gjennom demoturen
              </a>
            </div>
            <p className={styles.heroSubnote}>
              Gratis å laste ned. Nye brukere får <a href="#pro">Pro</a> gratis i 14 dager, uten nøkkel,
              kort eller konto. Etterpå får du én egen tur om gangen med inntil 60 bilder. Pro er et
              engangskjøp på 990 kr.
            </p>
          </div>
        </section>

        <section id="demo" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Demo</span>
              <h2 className={styles.productHeading}>Gå gjennom en ekte tur</h2>
              <p className={styles.productLead}>
                Slik ser en HTML-tur fra SiteView360 Pro ut. Her ser du 13 bilder fra en
                kort runde i en hage, filmet med Insta360-kamera og GPS-spor 13. november 2026.
                Vi sladdet ansiktene før publisering. SiteView360 sladder ikke ansikter.
              </p>
            </div>
            <Demo />
          </div>
        </section>

        <section id="slik-virker-det" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Slik virker det</span>
              <h2 className={styles.productHeading}>Film → slipp inn → del</h2>
              <p className={styles.productLead}>
                Du trenger et 360-kamera der appen kan eksportere ferdig 360-video, eller en telefon som
                filmer vanlig video. SiteView360 lager turen på maskinen din uten at du trenger konto.
              </p>
            </div>

            <div className={styles.howBlock}>
              <ol className={styles.howList}>
                <li>
                  <span className={styles.howStep}>1</span>
                  <div>
                    <strong>Gå en rask runde med 360-kamera eller telefon</strong>
                    <p>
                      Film mens du går i jevnt tempo. Tar kameraet eller appen opp GPS, havner bildene
                      på kartet etterpå. Hold 360-kameraet på stang over hodet, så du ikke fyller bildet.
                    </p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Slipp videoen inn i SiteView360. Turen lages automatisk.</strong>
                    <p>
                      Eksporter opptaket fra kameraets egen app, for eksempel Insta360 Studio, som ferdig
                      360-video i MP4 (2:1), eller bruk videoen fra telefonen. Programmet tar ut ett bilde
                      hvert 5. sekund (du kan velge fra 0,5 til 60), legger bildene på kartet og kobler dem
                      sammen til en tur med piler og veivalg.
                    </p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Gå gjennom, merk og del</strong>
                    <p>
                      Fest merknader i bildene. Del med QR-kode på samme trådløse nett eller lag en enkel PDF.
                      Med Pro kan du levere en interaktiv tur og en bilderapport i samme mappe.
                    </p>
                  </div>
                </li>
              </ol>
              <p className={own.note}>
                Et eksempel: et 62 sekunder langt 8K-opptak fra et Insta360-kamera ble 13 bilder på 100
                sekunder på en Mac Studio. Tiden avhenger av videoen og maskinen.
              </p>
            </div>

            <div className={styles.useCases}>
              {features.map((f) => (
                <article key={f.title} className={styles.useCase}>
                  <h3 className={styles.useCaseTitle}>{f.title}</h3>
                  <p className={styles.useCaseTagline}>{f.tagline}</p>
                  <p className={styles.useCaseDesc}>{f.description}</p>
                  <ul className={styles.useCasePoints}>
                    {f.points.map((p) => (
                      <li key={p}>
                        <Check />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className={styles.audienceBlock}>
              <h2 className={styles.audienceHeading}>Lagre lokalt og velg selv hva du deler</h2>
              <p className={styles.audienceLead}>
                Du trenger ingen konto. Når du deler en ekstern lenke i Pro, kan alle med lenken se
                hele prosjektet mens delingen er aktiv. Sjekk bilder og kundesynlige merknader før du deler.
              </p>
              <ul className={`${styles.useCasePoints} ${shared.blockList}`}>
                <li>
                  <Check />
                  Du kan jobbe lokalt uten nett. Du trenger nett for å hente kartbilder, starte
                  prøven, aktivere Pro og dele eksternt.
                </li>
                <li>
                  <Check />
                  Du kan aktivere Pro på opptil tre maskiner og bruke det uten nett i opptil 60 dager om gangen.
                </li>
                <li>
                  <Check />
                  Du betaler én gang for Pro, uten abonnement.
                </li>
              </ul>
            </div>

            <div className={styles.audienceBlock}>
              <h2 className={styles.audienceHeading}>Hva det brukes til</h2>
              <p className={styles.audienceLead}>
                For entreprenører, byggmestere, anleggsgartnere og prosjektledere som endrer en plass og
                må kunne vise hvordan den så ut før, under eller etter.
              </p>
              <div className={styles.audienceGrid}>
                {bruksomrader.map((u) => (
                  <div key={u.title} className={styles.audienceCard}>
                    <h3 className={styles.audienceCardTitle}>{u.title}</h3>
                    <p className={styles.audienceCardDesc}>{u.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skjermbilder" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Skjermbilder</span>
              <h2 className={styles.productHeading}>Prosjekter, kart og ny tur</h2>
              <p className={styles.productLead}>Skjermbildene viser den engelske brukerflaten. Programmet finnes også på norsk.</p>
            </div>
            <div className={media.gallery}>
              {SKJERMBILDER.map((s) => (
                <figure key={s.file} className={media.shot}>
                  <a href={`/images/siteview360/${s.file}`} target="_blank" rel="noopener noreferrer">
                    <img src={`/images/siteview360/${s.file}`} alt={s.alt} width={1400} height={868} loading="lazy" />
                  </a>
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="pro" className={`${styles.product} ${styles.proSection}`}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Gratis og Pro</span>
              <h2 className={styles.productHeading}>Prøv Pro i 14 dager. Betal én gang hvis du trenger det.</h2>
              <p className={styles.productLead}>
                Hver maskin får én prøveperiode med alle Pro-funksjonene fra første gang appen kobler seg
                til lisensserveren. Du trenger verken nøkkel, kort eller konto. Når prøven er over, kan
                du fortsatt åpne alle turene dine. Med Pro kan du legge til neste befaring og beholde de forrige.
              </p>
            </div>

            <div className={styles.proGrid}>
              <article className={styles.useCase}>
                <h3 className={styles.useCaseTitle}>Gratisutgaven</h3>
                <ul className={`${styles.useCasePoints} ${own.proList}`}>
                  {gratis.map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
                <h3 className={`${styles.useCaseTitle} ${own.proHeading}`}>Pro gir i tillegg</h3>
                <ul className={styles.useCasePoints}>
                  {pro.map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>

              <div className={styles.proCard}>
                <p className={styles.proPrice}>
                  <span className={styles.proAmount}>990 kr</span> – engangskjøp, mva inkludert
                </p>
                <p className={styles.proPriceSmall}>Ingen automatisk fornyelse. Lisensen gjelder på opptil tre maskiner.</p>
                <a href={SV_BUY_PRO_URL} className={styles.ctaPrimary} target="_blank" rel="noopener noreferrer" onClick={() => { track('SiteView360 kjøp Pro', { annonse: annonsekilde() }); metaKjop('siteview360') }}>
                  Kjøp Pro
                  <Arrow />
                </a>
                <p className={styles.proNote}>
                  Du betaler i Stripe-kassen. Lisensnøkkelen kommer på e-post med en gang og aktiveres på nett én gang.
                </p>
                <Trygghet lang="nb" produkt="siteview360" />
              </div>
            </div>
          </div>
        </section>

        <section id="krav" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Systemkrav</span>
              <h2 className={styles.productHeading}>Dette trenger du</h2>
              <p className={styles.productLead}>SiteView360 {SV_VERSION}, desember 2026.</p>
            </div>
            <div className={styles.audienceGrid}>
              {krav.map((r) => (
                <div key={r.title} className={styles.audienceCard}>
                  <h3 className={styles.audienceCardTitle}>{r.title}</h3>
                  <p className={styles.audienceCardDesc}>{r.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sporsmal" className={`${styles.product} ${shared.faqSection}`}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Spørsmål og svar</span>
              <h2 className={styles.productHeading}>Før du laster ned</h2>
            </div>
            <div className={styles.howBlock}>
              <ol className={styles.howList}>
                {faq.map((f) => (
                  <li key={f.q}>
                    <span className={styles.howStep}>?</span>
                    <div>
                      <h3 className={shared.faqQuestion}>{f.q}</h3>
                      {f.body ?? <p>{f.a}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="veiledninger" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Veiledninger (på engelsk)</span>
              <h2 className={styles.productHeading}>360-dokumentasjon steg for steg</h2>
            </div>
            <div className={styles.audienceGrid}>
              {veiledninger.map((g) => (
                <Link key={g.path} to={g.path} hrefLang="en" lang="en" className={`${styles.audienceCard} ${shared.guideCard}`}>
                  <h3 className={styles.audienceCardTitle}>{g.title}</h3>
                  <p className={styles.audienceCardDesc}>{g.description}</p>
                  <span className={shared.textLink}>
                    Les veiledningen <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="mer-programvare" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Mer programvare fra AnleggTech</span>
            </div>
            <div className={styles.audienceGrid}>
              <Link id="mini5planner" to="/mini5planner" className={`${styles.audienceCard} ${shared.guideCard}`}>
                <h3 className={styles.audienceCardTitle}>Mini5Planner</h3>
                <p className={styles.audienceCardDesc}>
                  Gratis flyveplan-app for Mac og Windows som lager flyveruter for DJI-, PX4- og
                  ArduPilot-droner, med maler for anleggsoppdrag. Pro med terrengfølging er et engangskjøp.
                </p>
                <span className={shared.textLink}>Les mer <Arrow /></span>
              </Link>
              <Link to="/notert" className={`${styles.audienceCard} ${shared.guideCard}`}>
                <h3 className={styles.audienceCardTitle}>Notert</h3>
                <p className={styles.audienceCardDesc}>
                  Automatisk referent for byggemøter: skriver mens dere snakker og lager referatutkast med
                  oppgaver og frister.
                </p>
                <span className={shared.textLink}>Les mer <Arrow /></span>
              </Link>
            </div>
          </div>
        </section>

        <p className={styles.trademark}>{SV_TRADEMARK_NB}</p>
      </main>
      <Footer />
    </>
  )
}
