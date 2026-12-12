import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import { metaKjop, metaNedlasting } from '../lib/samtykke'
import Navbar from '../components/Navbar'
import Seo, { M5P_IMAGE_NB } from '../components/Seo'
import Footer from '../components/Footer'
import Trygghet from '../components/Trygghet'
import LangSwitch from '../components/LangSwitch'
import { Mini5plannerDemo, Mini5plannerWorkflow } from '../components/Mini5plannerDemo'
import DemoVideo from '../components/DemoVideo'
import { Arrow, Check } from '../components/Icons'
import {
  BUY_PRO_URL,
  CHANGELOG_URL,
  DOWNLOAD_MAC_URL,
  DOWNLOAD_WINDOWS_URL,
  DOWNLOAD_WINDOWS_ZIP_URL,
  LANDING_ALTERNATES,
  M5P_RELEASE_DATE,
  M5P_SIZE_MB,
  M5P_VERSION,
  NB_PATH,
  RELEASES_URL,
  formatDate,
  BUY_TEAM_PRO_URL,
} from '../lib/mini5planner'
import styles from './Programvare.module.css'
import media from './Mini5plannerMedia.module.css'

const WINDOWS_INSTALLASJON_ID = 'windows-installasjon'
const LOGGMAPPE = '%LOCALAPPDATA%\\SquirrelTemp'
const INSTALLASJONSLOGG_MAILTO =
  'mailto:torstein@anleggtech.no?subject=' + encodeURIComponent('Mini5Planner: Windows-installasjonen feilet')

// a er ren tekst til FAQPage i strukturert data; body vises på siden når svaret trenger lenker eller kode
const faq: { q: string; a: string; id?: string; body?: ReactNode }[] = [
  {
    q: 'Krever det DJI RC 2?',
    a: 'Overføringsveiviseren er laget for DJI RC 2 og viser stegene via USB-C. Andre fjernkontroller har vi ikke testet.',
  },
  {
    q: 'Er det virkelig gratis?',
    a: 'Ja. Appen er gratis å laste ned og bruke, også kommersielt, og alle droneprofiler er med. Du kan prøve én full Pro-eksport gratis per maskin uten betalingskort. Videre eksport med terrengfølging eller batterideling krever Pro, som er et engangskjøp.',
  },
  {
    q: 'Mac eller Windows?',
    a: 'Begge støttes. Knappene øverst på siden laster ned riktig fil for Mac eller Windows.',
  },
  {
    id: WINDOWS_INSTALLASJON_ID,
    q: 'Windows sier «Installation has failed». Hva gjør jeg?',
    a: `Det har vi sett på Windows 11, også når installasjonsfila ble kjørt som administrator. Det som løste det: høyreklikk på Setup.exe-fila du lastet ned, velg «Feilsøk kompatibilitet» (på engelsk Windows: «Troubleshoot compatibility») og følg stegene. Står det ikke i menyen, velg «Vis flere alternativer» først. Eller hopp over installasjonen: last ned zip-versjonen, pakk den ut og start Mini5Planner.exe i mappa. Den bruker de samme innstillingene og Pro-nøkkelen, og sier fra når det kommer en ny versjon. Feiler installasjonen fortsatt, send installasjonsloggen til torstein@anleggtech.no. Det er fila SquirrelSetup.log i ${LOGGMAPPE}. Lim inn den stien i adressefeltet i Filutforsker for å åpne mappa.`,
    body: (
      <>
        <p>
          Det har vi sett på Windows 11, også når installasjonsfila ble kjørt som
          administrator. Det som løste det: høyreklikk på Setup.exe-fila du lastet ned,
          velg «Feilsøk kompatibilitet» (på engelsk Windows: «Troubleshoot
          compatibility») og følg stegene. Står det ikke i menyen, velg «Vis flere
          alternativer» først.
        </p>
        <p>
          Eller hopp over installasjonen:{' '}
          <a href={DOWNLOAD_WINDOWS_ZIP_URL} className={styles.inlineLink} onClick={() => { track('Nedlasting', { plattform: 'windows-zip' }); metaNedlasting('mini5planner', 'windows-zip') }}>
            last ned zip-versjonen
          </a>
          , pakk den ut og start Mini5Planner.exe i mappa. Den bruker de samme
          innstillingene og Pro-nøkkelen, og sier fra når det kommer en ny versjon.
        </p>
        <p>
          Feiler installasjonen fortsatt, send installasjonsloggen til{' '}
          <a href={INSTALLASJONSLOGG_MAILTO} className={styles.inlineLink}>torstein@anleggtech.no</a>.
          Det er fila SquirrelSetup.log i <code className={styles.inlineCode}>{LOGGMAPPE}</code>.
          Lim inn den stien i adressefeltet i Filutforsker for å åpne mappa.
        </p>
      </>
    ),
  },
  {
    q: 'Sender appen data noe sted?',
    a: 'Nei. Planene og bildene dine blir på maskinen din. Appen henter kart, adresser, høydedata og kraftledninger, og sjekker om det finnes oppdateringer. Lisensnøkkelen aktiveres på nett én gang, og etterpå virker Pro også uten nett.',
  },
  {
    q: 'Hvem står bak?',
    a: 'AnleggTech AS i Bjørnafjorden. Vi lager programvare for anleggsbransjen, flyr drone selv og bearbeider bildene i Kubatur.',
  },
]

const softwareApplication = {
  '@type': 'SoftwareApplication',
  name: 'Mini5Planner',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'macOS 11 eller nyere, Windows 10 eller nyere (64-bit)',
  softwareVersion: M5P_VERSION,
  releaseNotes: CHANGELOG_URL,
  inLanguage: 'nb',
  url: `https://www.anleggtech.no${NB_PATH}`,
  downloadUrl: RELEASES_URL,
  offers: [
    {
      '@type': 'Offer',
      name: 'Mini5Planner',
      price: '0',
      priceCurrency: 'NOK',
    },
    {
      '@type': 'Offer',
      name: 'Mini5Planner Pro',
      description: 'Livstidslisens som engangskjøp: terrengfølging og batterideling. Mva inkludert.',
      price: '199',
      priceCurrency: 'NOK',
      url: 'https://www.anleggtech.no/mini5planner#pro',
    },
  ],
  description:
    'Gratis flyveplan-app som lager flyveruter for DJI-, PX4- og ArduPilot-droner med maler for anleggsbransjen. Pro med terrengfølging og batterideling er et engangskjøp.',
  publisher: { '@type': 'Organization', name: 'AnleggTech AS', url: 'https://www.anleggtech.no' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    softwareApplication,
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

const audiences = [
  {
    title: 'Oppmålere',
    description:
      'Planlegg flygingen over tomta. Bildene kan bearbeides til punktsky for masseberegning.',
  },
  {
    title: 'Anleggsentreprenører',
    description:
      'Dokumenter byggegroper, fyllinger og masseuttak før, under og etter. Dronen flyr ruta selv, og du følger med fra bakken.',
  },
  {
    title: 'Dronepiloter',
    description:
      'Slipp fiklingen med DJI Fly Waypoint-modus. Tegn et område, juster overlapp, eksporter KMZ til DJI RC 2 — ferdig.',
  },
]

const useCases = [
  {
    title: 'Rutenett for fotogrammetri',
    tagline: 'Riktig overlapp uten å regne selv',
    description:
      'Mini5Planner regner ut linjeavstand og fotointervall fra kameraet på dronen og høyden du velger. Du setter frontoverlapp og sideoverlapp selv, for eksempel 80\u00a0% og 70\u00a0%.',
    points: [
      'GSD og fotavtrykk regnes ut mens du justerer',
      'Enkelt rutenett eller kryssrutenett',
      'Gimbal rett ned (-90°) eller på skrå (-70° eller -45°), for eksempel mot fasader',
    ],
  },
  {
    title: 'Maler for anleggsoppdrag',
    tagline: 'Tomt, byggegrop, grustak, bygningsfasade, veitrasé',
    description:
      'Fem ferdige maler for typiske anleggsoppdrag. Velg en mal og juster om du vil.',
    points: [
      'Høyde, overlapp, fart og gimbal-vinkel er satt for hver oppdragstype',
      'Byggegrop flys som kryssrutenett med skrå gimbal',
      'Grensesnitt på ti språk, med adressesøk fra Geonorge i Norge',
    ],
  },
  {
    title: 'KMZ rett til DJI RC 2',
    tagline: 'Innebygd overføringsveiviser',
    description:
      'WPML 1.0.2-eksport som DJI Fly forstår. Innebygd veiviser viser deg steg-for-steg hvordan du flytter KMZ-en til DJI RC 2 via USB-C — også på Mac.',
    points: [
      'WPML 1.0.2 — samme format som DJI Pilot 2 bruker',
      '7 DJI Fly-droner og 5 DJI Enterprise-droner for DJI Pilot 2',
      'Du får oppdateringer automatisk',
    ],
  },
  {
    title: 'PX4, ArduPilot og andre droner',
    tagline: 'Egendefinert drone og åpne formater',
    description:
      'Fyll inn kameraet på dronen, eller hent det fra bildene etter en tidligere flyging. Lagre ruta som .plan for QGroundControl eller .waypoints for Mission Planner, der kameraet utløses etter avstand langs hver linje, eller som GeoJSON og CSV til QGIS.',
    points: [
      '.plan (PX4 og ArduPilot) og .waypoints (Mission Planner)',
      'GeoJSON og CSV med alle planlagte bildeposisjoner',
      'Sier fra når ruta har flere oppdragspunkter enn autopiloten vanligvis tar',
    ],
  },
]

const newFeatures = [
  {
    id: 'find-my-drone',
    title: 'Finn dronen',
    description:
      'Mistet du kontakten med dronen? Lim inn siste kjente posisjon fra DJI Fly, eller hent den fra et tidsstemplet flyspor (GPX).',
    points: [
      'Se siste posisjon sammen med den planlagte ruta, og del en kartlenke med dem som leter.',
      'Skann QR-koden med mobilen. Lagre kartbildet før du går ut, så har du det også uten dekning.',
      'Se når flysporet slutter, og hvilken vei dronen fløy hvis målingene viser det.',
      'Ved jevn nedstigning over flatt terreng kan du anslå et søkeområde ut fra høyde over bakken, synkefart og fart over bakken.',
    ],
  },
  {
    title: 'Kalibrer / kontroller flyging',
    description:
      'Velg bildemappa etter flygingen. Appen leser EXIF-dataene i bildene og viser hvordan flygingen faktisk ble.',
    points: [
      'Faktisk bildeintervall',
      'Kameraprofil fra bildene',
      'Frontoverlapp for hvert bildepar',
      'Svake steder vises på kartet',
    ],
  },
  {
    title: 'Flyttbart lettepunkt (H)',
    description:
      'Dra H-markøren dit dronen faktisk letter. Batteriberegningen og terrengfølgingen (Pro) regner ut fra dette punktet.',
    points: [
      'Et lettepunkt du har flyttet selv, blir stående',
      'Med terrengfølging må punktet bekreftes før eksport',
    ],
  },
]

const proFeatures = [
  'Terrengfølging med Kartverkets høydedata (DTM1) i Norge og Copernicus GLO-30 (30 m) i resten av verden. Dronen holder samme høyde over bakken, også i kupert terreng.',
  'Batterideling. Store oppdrag deles i etapper som passer til ett batteri hver.',
  'Oppdateringer i v1.x er inkludert.',
  'Livstidslisens. Ingen abonnement.',
]

const processingDeliveries = [
  {
    title: 'Volum av masselager og hauger',
    description: 'PDF-rapport med volum mot en grunnflate som følger foten av haugen.',
  },
  {
    title: 'Ortofoto med eiendomsgrenser',
    description: 'GeoTIFF og JPG med grensene fra Kartverkets matrikkel lagt oppå.',
  },
  {
    title: 'Punktsky (LAZ) og 3D-modell',
    description: 'Til visning, volum og relative mål.',
  },
]

const PROCESSING_MAILTO =
  'mailto:torstein@anleggtech.no?subject=' +
  encodeURIComponent('[Mini5Planner] Bearbeiding') +
  '&body=' +
  encodeURIComponent(
    'Hei,\n\nJeg har fløyet med Mini5Planner og ønsker tilbud på bearbeiding i Kubatur.\n\n' +
      'Hva trenger du (volum, ortofoto med eiendomsgrenser, punktsky/3D-modell): ___\n' +
      'Sted/adresse: ___\n' +
      'Antall bilder: ___\n\n' +
      'Hilsen,\n___',
  )

const drones = [
  { name: 'DJI Mini 5 Pro', sensor: '1" CMOS', class: 'C0 — 249 g' },
  { name: 'DJI Mini 4 Pro', sensor: '1/1.3" CMOS', class: 'C0 — 249 g' },
  { name: 'DJI Air 3', sensor: '1/1.3" CMOS', class: 'C1' },
  { name: 'DJI Air 3S', sensor: '1" CMOS', class: 'C1' },
  { name: 'DJI Mavic 3', sensor: '4/3" CMOS', class: 'C2' },
  { name: 'DJI Mavic 3 Pro', sensor: '4/3" Hasselblad', class: 'C2' },
  { name: 'DJI Mavic 4 Pro', sensor: '4/3" CMOS, regnes som 25 MP', class: 'C2' },
  { name: 'DJI Mavic 3 Enterprise', sensor: '4/3" CMOS', class: 'DJI Pilot 2' },
  { name: 'DJI Mavic 3 Multispectral', sensor: '4/3" CMOS', class: 'DJI Pilot 2' },
  { name: 'DJI Matrice 4E', sensor: '4/3" CMOS', class: 'DJI Pilot 2' },
  { name: 'DJI Matrice 4TD', sensor: '1/1.3" CMOS', class: 'DJI Pilot 2' },
  { name: 'DJI Matrice 400 + Zenmuse H30/H30T', sensor: '1/1.3" CMOS', class: 'DJI Pilot 2' },
  { name: 'Egendefinert drone', sensor: 'Ditt kamera', class: 'PX4, ArduPilot og andre' },
]

const SKJERMBILDER = [
  { fil: 'no-1-enkelt-rutenett.jpg', tekst: 'Enkelt rutenett med statistikk mens du planlegger. Farten settes ned automatisk fordi kameraet på Mini 5 Pro trenger 5,2 s per 50 MP-bilde.', alt: 'Mini5Planner med enkelt rutenett over en tomt, med GSD, antall bilder og flytid' },
  { fil: 'no-2-kryssrutenett-byggegrop.jpg', tekst: 'Kryssrutenett med malen Byggegrop: 50 m høyde, 85/75 % overlapp og skrått kamera for 3D.', alt: 'Mini5Planner med kryssrutenett og malen Byggegrop' },
  { fil: 'no-3-grustak-batterideling.jpg', tekst: 'Malen Grustak over et stort område. Appen viser at oppdraget trenger rundt to batterier, og kan dele det opp (Pro).', alt: 'Mini5Planner med malen Grustak over et stort område og varsel om batterideling' },
  { fil: 'no-4-bygningsfasade.jpg', tekst: 'Malen Bygningsfasade: lav høyde og 45° kameravinkel rundt et hus.', alt: 'Mini5Planner med malen Bygningsfasade rundt et hus' },
  { fil: 'no-5-veitrase.jpg', tekst: 'Malen Veitrasé: en smal stripe langs en veg, fløyet som én linje.', alt: 'Mini5Planner med malen Veitrasé langs en veg' },
]

export default function Mini5planner() {
  return (
    <>
      <Seo
        title="Mini5Planner – Gratis flyveplan-app for DJI-droner | AnleggTech AS"
        description="Gratis Mac- og Windows-app som lager flyveruter for DJI, PX4 og ArduPilot. Pro gir terrengfølging med Kartverkets høydedata og batterideling, som engangskjøp."
        path={NB_PATH}
        jsonLd={jsonLd}
        alternates={LANDING_ALTERNATES}
        image={M5P_IMAGE_NB}
      />
      <Navbar cta={{ label: 'Last ned', href: '#last-ned' }} />
      <main className={styles.main}>

        <section id="last-ned" className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={`${styles.backRow} ${styles.backRowSplit}`}>
              <Link to="/programvare" className={styles.backLink}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M11 4L7 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Tilbake til Programvare
              </Link>
              <LangSwitch current="nb" />
            </div>
            <span className={styles.tag}>Drone-fotogrammetri</span>
            <h1 className={styles.title}>
              Tegn området. <span className={styles.accent}>Fly ruta i DJI Fly.</span>
            </h1>
            <p className={styles.subtitle}>
              Mini5Planner er en gratis Mac- og Windows-app som lager flyveruter for
              DJI-, PX4- og ArduPilot-droner. Tegn et område på kartet, velg en mal, eksporter til
              fjernkontrollen — og fly. Laget av AnleggTech AS i Bjørnafjorden.
            </p>
            <div className={`${styles.heroCtas} ${styles.downloadCtas}`}>
              <div className={styles.downloadOption}>
                <a href={DOWNLOAD_MAC_URL} className={styles.ctaPrimary} onClick={() => { track('Nedlasting', { plattform: 'mac' }); metaNedlasting('mini5planner', 'mac') }}>
                  Last ned gratis for Mac
                  <Arrow />
                </a>
                <p className={styles.downloadNote}>Apple-notarisert DMG, {M5P_SIZE_MB.mac} MB. macOS 11 eller nyere, Apple silicon eller Intel.</p>
              </div>
              <div className={styles.downloadOption}>
                <a href={DOWNLOAD_WINDOWS_URL} className={styles.ctaPrimary} onClick={() => { track('Nedlasting', { plattform: 'windows' }); metaNedlasting('mini5planner', 'windows') }}>
                  Last ned gratis for Windows
                  <Arrow />
                </a>
                <p className={styles.downloadNote}>
                  Installasjonsfil, {M5P_SIZE_MB.windows} MB. Windows 10 eller nyere, 64-bit.
                  Digitalt signert med Anleggtech AS som utgiver.
                  Står det «Installation has failed»,{' '}
                  <a href={`#${WINDOWS_INSTALLASJON_ID}`} className={styles.inlineLink}>se hva du gjør</a>.
                </p>
              </div>
              <a href="#pro" className={styles.ctaSecondary}>
                Se Mini5Planner Pro
              </a>
            </div>
            <Mini5plannerDemo language="nb" />
            <p className={styles.heroSubnote}>
              Versjon {M5P_VERSION} fra {formatDate(M5P_RELEASE_DATE, 'nb')}.{' '}
              <a href={CHANGELOG_URL} target="_blank" rel="noopener noreferrer">Endringslogg</a>.
              Gratisversjonen inkluderer <a href="#find-my-drone">Finn dronen</a>. Filene ligger også på{' '}
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('GitHub', { sprak: 'nb' })}>GitHub</a>.
            </p>
            <figure className={media.demo}>
              <DemoVideo
                src="/videos/mini5planner-demo-no.mp4"
                poster="/images/mini5planner/no-1-enkelt-rutenett.jpg"
                label="Demo av Mini5Planner: tegner et område, bytter til kryssrutenett, velger malen Byggegrop og åpner overføringsveiviseren"
              />
              <figcaption>Tegn området, velg oppdragstype eller mal, og kopier KMZ-fila over til DJI RC 2.</figcaption>
            </figure>
            <Mini5plannerWorkflow language="nb" />
          </div>
        </section>

        <section id="mini5planner" className={styles.product}>
          <div className={`container ${styles.productInner}`}>

            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Slik bruker du det</span>
              <h2 className={styles.productHeading}>
                Tegn område → eksporter KMZ → fly
              </h2>
              <p className={styles.productLead}>
                Mini5Planner lager flyruta. Trenger du volum, ortofoto eller punktsky
                etterpå, kan du sende oss bildene, så bearbeider vi dem i Kubatur.
              </p>
            </div>

            <div className={styles.useCases}>
              {useCases.map((uc) => (
                <article key={uc.title} className={styles.useCase}>
                  <h3 className={styles.useCaseTitle}>{uc.title}</h3>
                  <p className={styles.useCaseTagline}>{uc.tagline}</p>
                  <p className={styles.useCaseDesc}>{uc.description}</p>
                  <ul className={styles.useCasePoints}>
                    {uc.points.map((p) => (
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
              <h2 className={styles.audienceHeading}>Nytt i appen – gratis for alle</h2>
              <div className={styles.useCases}>
                {newFeatures.map((f) => (
                  <div key={f.title} id={f.id} className={styles.audienceCard}>
                    <h3 className={styles.audienceCardTitle}>{f.title}</h3>
                    <p className={styles.audienceCardDesc}>{f.description}</p>
                    <ul className={`${styles.useCasePoints} ${styles.cardPoints}`}>
                      {f.points.map((p) => (
                        <li key={p}>
                          <Check />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div id="droner" className={styles.audienceBlock}>
              <h2 className={styles.audienceHeading}>Støttede droner</h2>
              <p className={styles.audienceLead}>
                Sju DJI Fly-droner, fem DJI Enterprise-droner og en egendefinert drone for
                PX4, ArduPilot og andre, alle gratis. Appen kjenner kameraet og maksfarten til hver
                drone og regner ut GSD og fotavtrykk. Farten settes etter hvor fort
                kameraet lagrer bildene. Foreløpig er det bare målt på Mini 5 Pro.
              </p>
              <div className={styles.audienceGrid}>
                {drones.map((d) => (
                  <div key={d.name} className={styles.audienceCard}>
                    <h3 className={styles.audienceCardTitle}>{d.name}</h3>
                    <p className={styles.audienceCardDesc}>
                      {d.sensor} · {d.class}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.audienceBlock}>
              <h2 className={styles.audienceHeading}>Hvem er dette for?</h2>
              <p className={styles.audienceLead}>
                For deg som vil planlegge fotogrammetri uten å lære tunge verktøy som
                UgCS eller betale abonnement.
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
                    <strong>Last ned appen</strong>
                    <p>Velg Mac eller Windows øverst på siden. Appen er gratis.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Tegn område + eksporter</strong>
                    <p>Velg en mal (Tomt, Byggegrop, Grustak, Bygningsfasade, Veitrasé) eller juster selv. Lagre KMZ.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Overfør til DJI RC 2</strong>
                    <p>Innebygd veiviser viser deg hvordan du flytter KMZ-en via USB-C. Fly oppdraget.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>4</span>
                  <div>
                    <strong>(Valgfritt) Få bildene bearbeidet</strong>
                    <p>Send oss bildene, så bearbeider vi dem i Kubatur. Se <a href="#prosessering">bearbeiding</a> under.</p>
                  </div>
                </li>
              </ol>
            </div>

          </div>
        </section>

        <section id="skjermbilder" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Skjermbilder</span>
              <h2 className={styles.productHeading}>Én app, fem typer oppdrag</h2>
            </div>
            <div className={media.gallery}>
              {SKJERMBILDER.map((bilde) => (
                <figure key={bilde.fil} className={media.shot}>
                  <a href={`/images/mini5planner/${bilde.fil}`} target="_blank" rel="noopener noreferrer">
                    <img src={`/images/mini5planner/${bilde.fil}`} alt={bilde.alt} width={1400} height={872} loading="lazy" />
                  </a>
                  <figcaption>{bilde.tekst}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="pro" className={`${styles.product} ${styles.proSection}`}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Mini5Planner Pro</span>
              <h2 className={styles.productHeading}>Pro: terrengfølging og batterideling</h2>
              <p className={styles.productLead}>
                «Finn dronen» følger med gratisversjonen. Pro er for deg som flyr i kupert terreng
                eller over store områder. Du betaler én gang.
              </p>
            </div>

            <div className={styles.proGrid}>
              <article className={styles.useCase}>
                <h3 className={styles.useCaseTitle}>Dette får du med Pro</h3>
                <ul className={styles.useCasePoints}>
                  {proFeatures.map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>

              <div className={styles.proCard}>
                <p className={styles.proPrice}>
                  <span className={styles.proAmount}>199 kr</span> – én maskin, engangskjøp, mva inkludert
                </p>
                <p className={styles.proPriceSmall}>Andre valutaer: €19 / $19 / £17</p>
                <a href={BUY_PRO_URL} className={styles.ctaPrimary} target="_blank" rel="nofollow noopener noreferrer" onClick={() => { track('Kjøp Pro'); metaKjop('mini5planner') }}>
                  Kjøp Pro
                  <Arrow />
                </a>
                <a href={BUY_TEAM_PRO_URL} className={styles.ctaSecondary} target="_blank" rel="nofollow noopener noreferrer" onClick={() => track('Se teamlisenser')}>
                  Teamlisenser for 5, 10 eller 25 maskiner
                </a>
                <p className={styles.proNote}>
                  Betalingen håndteres av Stripe/Link, som også tar seg av mva.
                </p>
                <Trygghet lang="nb" produkt="mini5planner" />
              </div>
            </div>

            <div className={styles.howBlock}>
              <h2 className={styles.howHeading}>Slik aktiverer du</h2>
              <ol className={styles.howList}>
                <li>
                  <span className={styles.howStep}>1</span>
                  <div>
                    <strong>Kjøp Pro</strong>
                    <p>Trykk «Kjøp Pro» og betal. Etterpå ser du lisensnøkkelen på skjermen, og du får den på e-post.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Åpne innstillingene</strong>
                    <p>Start Mini5Planner og gå til Innstillinger → Pro-lisens.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Lim inn nøkkelen</strong>
                    <p>Lim inn lisensnøkkelen og trykk «Aktiver». Maskinen må være på nett når du aktiverer. Etterpå virker Pro uten nett. Lisensen gjelder én maskin, og «Fjern lisens» flytter den til en annen. Teamlisensene gjelder 5, 10 eller 25 maskiner.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="prosessering" className={styles.cta}>
          <div className={`container ${styles.ctaInner}`}>
            <h2 className={styles.ctaHeading}>Trenger du volum eller kart etterpå?</h2>
            <p className={styles.ctaLead}>
              Send oss bildene fra flygingen, så bearbeider vi dem i Kubatur, vårt eget
              program for masseberegning. Du trenger ikke egen server eller lisens på
              fotogrammetriprogram.
            </p>
            <ul className={`${styles.useCasePoints} ${styles.ctaList}`}>
              {processingDeliveries.map((d) => (
                <li key={d.title}>
                  <Check />
                  <span>
                    <strong>{d.title}.</strong> {d.description}
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.ctaNote}>
              Uten fastmerker er volumet normalt innenfor ca. ±2 % når du flyr kryss og
              skråpass. Eiendomsgrensene er veiledende og erstatter ikke oppmåling.
              Punktskyen er ikke grunnlag for stikning.
            </p>
            <p className={styles.ctaLead}>Pris etter omfang. Du får tilbud på e-post.</p>
            <a href={PROCESSING_MAILTO} className={styles.ctaButton} onClick={() => track('Få tilbud', { sprak: 'nb' })}>
              Få tilbud
              <Arrow />
            </a>
          </div>
        </section>

        <section className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Ofte stilte spørsmål</span>
              <h2 className={styles.productHeading}>Spørsmål før du laster ned</h2>
            </div>

            <div className={styles.howBlock}>
              <ol className={styles.howList}>
                {faq.map((f) => (
                  <li key={f.q} id={f.id} className={f.id ? styles.faqAnchor : undefined}>
                    <span className={styles.howStep}>?</span>
                    <div>
                      <strong>{f.q}</strong>
                      {f.body ?? <p>{f.a}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <p className={styles.trademark}>Mini5Planner er et selvstendig produkt fra AnleggTech AS og er ikke tilknyttet, godkjent eller sponset av DJI. DJI, DJI Fly, DJI Mini og Mavic er varemerker for SZ DJI Technology Co., Ltd.</p>
      </main>
      <Footer />
    </>
  )
}
