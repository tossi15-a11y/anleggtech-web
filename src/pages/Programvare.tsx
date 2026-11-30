import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'
import SendLenke from '../components/SendLenke'
import Pricing, { type PricingTier } from '../components/Pricing'
import { SV_ALTERNATES, SV_DEMO_URL, SV_EN_PATH, SV_GUIDES } from '../lib/siteview360'
import styles from './Programvare.module.css'

const siteviewTiers: PricingTier[] = [
  {
    name: 'Gratis',
    price: '0',
    unit: 'kr',
    description: 'Prøv hele arbeidsflyten på et ekte prosjekt før du bestemmer deg. De første 14 dagene har du Pro gratis.',
    features: [
      'De første 14 dagene: alt i Pro, uten nøkkel eller konto',
      'Deretter én tur med inntil 60 bilder',
      'Kart, merknader og PDF-rapport',
      'Deling med QR-kode på samme nett og eksport til HTML',
      'Merket «Made with SiteView360»',
      'Alt lagres på din egen maskin',
    ],
    cta: {
      label: 'Last ned for Mac eller Windows',
      href: 'https://github.com/tossi15-a11y/siteview360-releases/releases/latest',
      event: 'SiteView360 nedlasting',
    },
  },
  {
    name: 'Pro',
    price: '990',
    unit: 'kr — engangskjøp',
    priceNote: 'Ingen abonnement. Prisen er inkludert mva.',
    description: 'For deg som dokumenterer flere prosjekter og vil ha ditt eget firmanavn på leveransen.',
    features: [
      'Ubegrenset antall turer og bilder',
      'Før/etter-sammenligning av samme sted',
      'Eget firmanavn og logo på deling, eksport og rapport',
      'Egen logo på lappen som skjuler stang og fotograf i 360-bilder',
      'Alle 1.x-oppdateringer',
      'Lisensnøkkel på e-post. Aktiveres på nett, virker uten nett etterpå',
    ],
    highlighted: true,
    badge: 'Engangskjøp',
    cta: {
      label: 'Kjøp Pro',
      href: 'https://siteview360-lisens.vercel.app/api/kjop',
      event: 'SiteView360 kjøp Pro',
    },
  },
]

const audiences = [
  {
    title: 'Byggmestere',
    description:
      'Dokumenter byggeplassen før, under og etter — perfekt grunnlag ved nabo- og kontraktstvister, sluttdokumentasjon og HMS.',
  },
  {
    title: 'Entreprenører',
    description:
      'Bevis tilstanden før graving, sprengning eller riving. Slipp diskusjoner om hva som var der fra før.',
  },
  {
    title: 'Anleggsgartnere',
    description:
      'Dokumenter terreng, vegetasjon og uteanlegg før omforming — gir tydelig før/etter-historie til kunden.',
  },
  {
    title: 'Utbyggere og prosjektledere',
    description:
      'Hold byggherre og kunder oppdatert uten at de må reise til byggeplassen. Vis dem turen i nettleseren i stedet.',
  },
]

const useCases = [
  {
    title: 'Før-dokumentasjon',
    tagline: 'Beviset på hvordan det var',
    description:
      'Spill inn 360° gjennom hele området før prosjektstart. Du får en navigerbar Street View-opplevelse som viser hvordan det så ut den dagen — dokumentasjon du kan vise til ved tvister, reklamasjoner eller forsikringssaker.',
    points: [
      'Tilstandsdokumentasjon før graving, sprengning eller riving',
      'Beskytter mot uberettigede krav fra naboer eller byggherre',
      'Lett å arkivere og hente fram år senere',
    ],
  },
  {
    title: 'Progresjonsrapportering til kunde',
    tagline: 'Kunden slipper å reise ut',
    description:
      'Har du kunder med lang reisevei? La dem gå rundt på byggeplassen i nettleseren i stedet. Spill inn ny runde hver uke eller måned — kunden ser progresjonen uten å bruke en hel arbeidsdag på reise.',
    points: [
      'Periodisk dokumentasjon viser fremdrift over tid',
      'Reduserer behovet for fysiske byggeplassmøter',
      'Kunde og byggherre kan «besøke» plassen når som helst',
    ],
  },
  {
    title: 'Sluttdokumentasjon',
    tagline: 'Et komplett arkiv av hele prosjektet',
    description:
      'Når prosjektet er ferdig har du en fullstendig visuell tidslinje fra start til slutt. Lever turen til byggherre som HTML-mappe eller PDF-rapport, eller bruk den selv som referanse i salgsmøter med neste kunde.',
    points: [
      'Profesjonell sluttleveranse som skiller deg fra konkurrentene',
      'Markedsføringsmateriale: vis fram tidligere prosjekter',
      'Internt læringsverktøy for nye ansatte',
    ],
  },
]

export default function Programvare() {
  return (
    <>
      <Seo
        title="Programvare for anleggsbransjen – SiteView360 og mer | AnleggTech AS"
        description="Digital dokumentasjon av anleggsprosjekter: SiteView360 konverterer 360°-video til navigerbar Street View-opplevelse av byggeplassen. Se programvaren vi utvikler."
        path="/programvare"
        alternates={SV_ALTERNATES}
      />
      <Navbar />
      <main className={styles.main}>

        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.backRow}>
              <Link to="/" className={styles.backLink}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Tilbake til forsiden
              </Link>
            </div>

            <span className={styles.tag}>Programvare vi utvikler</span>
            <h1 className={styles.title}>
              Digital dokumentasjon<br/>av anleggsprosjekter
            </h1>
            <p className={styles.subtitle}>
              Vi utvikler programvare som hjelper byggmestere, entreprenører og utbyggere med
              å dokumentere prosjekter — fra første spadetak til ferdig leveranse.
            </p>
          </div>
        </section>

        <section id="siteview360" className={styles.product}>
          <div className={`container ${styles.productInner}`}>

            <div className={styles.productHeader}>
              <span className={styles.productLabel}>SiteView360</span>
              <h2 className={styles.productHeading}>
                Street View-lignende dokumentasjon av byggeplasser
              </h2>
              <p className={styles.productLead}>
                SiteView360 konverterer video fra 360-kamera eller telefon til en navigerbar
                opplevelse av anleggsplassen — som å gå gjennom Google Street View, men på
                ditt eget prosjekt. Kunden klikker seg fra punkt til punkt og ser akkurat
                hvordan området så ut den dagen videoen ble spilt inn.
              </p>
              <SendLenke sprak="nb" />
              <div className={styles.heroCtas}>
                <a href={SV_DEMO_URL} target="_blank" rel="noopener" className={styles.ctaPrimary}>
                  Gå gjennom demoturen
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <Link to={SV_EN_PATH} className={styles.ctaSecondary} hrefLang="en" lang="en">
                  SiteView360 in English
                </Link>
              </div>
              <p className={styles.heroSubnote}>
                Demoturen er eksportert fra SiteView360: 13 bilder fra en kort runde i en hage,
                med kart. Den åpnes i en ny fane, og brukerflaten er på engelsk.
              </p>
              <p className={styles.heroSubnote}>
                Veiledninger (på engelsk):{' '}
                {[SV_GUIDES.insta360, SV_GUIDES.phone, SV_GUIDES.openspaceAlt].map((g, i) => (
                  <span key={g.path}>
                    {i > 0 && ' · '}
                    <Link to={g.path} hrefLang="en" lang="en">{g.title}</Link>
                  </span>
                ))}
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
                Alle som gjør endringer på et område og trenger å vise hvordan det var før,
                under eller etter — og som vil slippe at kunden må reise ut for å se status.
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
              <h2 className={styles.howHeading}>Slik fungerer det</h2>
              <ol className={styles.howList}>
                <li>
                  <span className={styles.howStep}>1</span>
                  <div>
                    <strong>Film med 360-kamera eller telefonen</strong>
                    <p>Gå gjennom prosjektet mens du filmer. Med 360-kamera kan du se deg rundt i hvert bilde etterpå, med telefon får du vanlige bilder langs ruten. Med et GPS-spor (GPX) havner bildene på kartet.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Last inn i SiteView360</strong>
                    <p>Programmet tar ut ett bilde med jevne mellomrom (standard hvert 5. sekund) og bygger en tur du kan klikke deg gjennom. Alt skjer på din egen maskin, og ingenting lastes opp.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Del med kunden</strong>
                    <p>Vis turen med QR-kode på telefoner som er på samme nett som maskinen, eksporter den som en HTML-mappe du kan legge på eget nettsted og sende lenke til, eller lag en PDF-rapport. Turen åpnes i nettleseren, uten app og konto.</p>
                  </div>
                </li>
              </ol>
            </div>

          </div>
        </section>

        <Pricing
          heading="Priser for SiteView360"
          lead="Nye brukere får prøve Pro gratis i 14 dager. Etterpå kan du fortsette gratis eller kjøpe Pro én gang. Programmet kjører på Mac og Windows."
          tiers={siteviewTiers}
          footnote="Prøven starter første gang du åpner programmet (versjon 1.3.1 eller nyere) og krever verken nøkkel, kort eller konto. Når den er over, gjelder gratisgrensene igjen, og turene du har laget, blir liggende på maskinen. Pro betales én gang. Prisen er inkludert mva. Ingen abonnement og ingen oppsigelsestid."
          accentColor="#22d3ee"
        />

        <section className={styles.cta}>
          <div className={`container ${styles.ctaInner}`}>
            <h2 className={styles.ctaHeading}>Vil du se SiteView360 i bruk?</h2>
            <p className={styles.ctaLead}>
              Ta kontakt for en demo eller for å diskutere hvordan SiteView360 kan passe
              inn i din arbeidsflyt.
            </p>
            <a
              href="mailto:torstein@anleggtech.no?subject=SiteView360%20%E2%80%94%20demo%2Finfo"
              className={styles.ctaButton}
            >
              Ta kontakt for demo
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </section>

        <section id="mini5planner" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Mini5Planner</span>
              <h2 className={styles.productHeading}>
                Gratis drone-fotogrammetri-planlegger for DJI
              </h2>
              <p className={styles.productLead}>
                Native Mac- og Windows-app som lager KMZ-flyveruter for 7 DJI-modeller.
                Tegn område på kart, velg en mal for anleggsoppdrag (Tomt / Byggegrop /
                Grustak / Fasade / Veitrasé), eksporter rett til DJI RC 2. Appen er
                gratis og Apple-notarisert. Pro med terrengfølging og batterideling er
                et engangskjøp.
              </p>
            </div>
            <div className={styles.heroCtas} style={{ marginTop: '1rem' }}>
              <Link to="/mini5planner" className={styles.ctaPrimary}>
                Les mer om Mini5Planner
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
