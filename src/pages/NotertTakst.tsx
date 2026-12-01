import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'
import Pricing, { type PricingTier } from '../components/Pricing'
import styles from './Programvare.module.css'

const PILOT_URL = 'https://notert-takst.vercel.app/pilot'

const audiences = [
  {
    title: 'Takstmenn (boligsalg)',
    description:
      'Slipp å skrive notatene på nytt om kvelden. Notert Takst skriver mens du går gjennom boligen, og lager et strukturert utkast til befaringsnotat med undersøkelsespunktene.',
  },
  {
    title: 'Skadetakstmenn',
    description:
      'Fuktmålinger med verdi, instrument og målepunkt fanges ordrett. Bygning og innbo holdes fra hverandre, og alt som ble sagt om skadetidspunkt følger med begrunnelsen.',
  },
  {
    title: 'Våtromskontrollører',
    description:
      'Fall mot sluk, membran, gjennomføringer og ventilasjon flagges mot våtromsnormen. Måleverdier for fall gjengis slik de ble lest opp.',
  },
  {
    title: 'Bygningsingeniører',
    description:
      'Tilstandsanalyse etter NS 3424 med observasjoner strukturert per bygningsdel, og analysenivået registrert hvis det ble oppgitt.',
  },
]

const useCases = [
  {
    title: 'Live befaring',
    tagline: 'Transkriberer mens du går gjennom boligen',
    description:
      'Mobilen i lomma, trykk start. Notert Takst transkriberer live med norsk fagspråk fra NS 3600 og våtromsnormen, og lager et utkast til befaringsnotat når du er ute igjen. Fungerer med hansker på i kjelleren.',
    points: [
      'Sanntids-transkripsjon med gjenkjenning av flere talere',
      'Mobile-first — bygget for å brukes stående, ikke ved skrivebordet',
      'Lyden lagres ikke, bare teksten. Notert skriver aldri lyden til disk',
    ],
  },
  {
    title: 'TG-kandidater, ikke tilstandsgrader',
    tagline: 'Du signerer — derfor setter du graden',
    description:
      'Notert Takst flagger forhold som bør vurderes for TG2 eller TG3, med det ordrette utsagnet som utløste flagget. Den setter aldri graden selv. Tilstandsgrader har rettsvirkning etter avhendingsloven, og ansvaret ligger hos takstmannen som signerer rapporten.',
    points: [
      'Kandidat til TG2 og TG3 — alltid merket som forslag som må verifiseres',
      'Hvert flagg viser hva det gjelder og hvor sikkert det er',
      'Henvisning til undersøkelsespunkt der det er entydig, f.eks. «NS 3600 pkt. 5.3»',
    ],
  },
  {
    title: 'Fukt, dokumentasjon og BVN-avvik',
    tagline: 'Seks befaringstyper, egne flagg for hver',
    description:
      'Velg befaringstype når du starter, så tilpasser Notert Takst hva den ser etter. En boligsalgsbefaring følger NS 3600 og fanger fravikelsesgrunn hvis hulltaking ikke ble gjort. En skadebefaring skiller brann-, røyk- og slukkevannsone.',
    points: [
      'Fuktavvik med måleverdi, instrument og referansepunkt',
      'Dokumentasjonsmangler og «hulltaking bør vurderes»',
      'Avvik fra våtromsnormen med BVN-referanse',
    ],
  },
]

const takstTiers: PricingTier[] = [
  {
    name: 'Prøv gratis',
    price: '0',
    unit: 'kr i 90 dager',
    priceNote: 'Uten kort og uten binding',
    description: 'Alle starter her. Bruk Notert Takst på egne befaringer før du bestemmer deg.',
    features: [
      '90 dagers gratis bruk',
      'Alt i Standard',
      '3 timer transkribering i måneden, omtrent tre befaringer',
      'Ta med kollegene på kontoret',
      'Trenger du flere timer, starter du abonnementet når som helst',
    ],
    highlighted: true,
    badge: 'Start her',
    cta: {
      label: 'Prøv gratis i 90 dager',
      href: PILOT_URL,
      event: 'Notert Takst pilot',
    },
  },
  {
    name: 'Standard',
    price: '499',
    unit: 'kr / bruker / mnd',
    priceNote: 'Under 25 kr per befaring ved 20 befaringer i måneden',
    description: 'For takstmenn som vil ha strukturert befaringsnotat fra hver eneste befaring.',
    features: [
      '20 timer transkribering per bruker i måneden',
      'Timene deles på kontoret',
      'Alle seks befaringstyper',
      'Flagging mot NS 3600, NS 3424 og BVN',
      'Live transkripsjon på norsk',
      'Fuktavvik og dokumentasjonsmangler',
      'Befaringsnotat på e-post rett etter befaringen',
    ],
    cta: {
      label: 'Prøv gratis i 90 dager',
      href: PILOT_URL,
      event: 'Notert Takst pilot',
    },
  },
  {
    name: 'Kontor',
    price: '1 990',
    unit: 'kr / kontor / mnd',
    priceNote: 'Tilsvarer 398 kr per bruker ved fem takstmenn',
    description: 'For takstkontor med flere takstmenn og felles fagspråk.',
    features: [
      'Alt i Standard for inntil 5 brukere',
      '100 timer transkribering i måneden',
      'Felles fagvokabular for hele kontoret',
      'Prioritert support',
    ],
    cta: {
      label: 'Prøv gratis i 90 dager',
      href: PILOT_URL,
      event: 'Notert Takst pilot',
    },
  },
]

export default function NotertTakstPage() {
  return (
    <>
      <Seo
        title="Notert Takst – AI-befaringsassistent for takstmenn | AnleggTech AS"
        description="Notert Takst transkriberer befaringen live og flagger fuktavvik, dokumentasjonsmangler og kandidater til TG2/TG3 mot NS 3600, NS 3424 og våtromsnormen. Lyden lagres ikke, bare teksten."
        path="/notert-takst"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Notert Takst',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Android',
          description:
            'AI-befaringsassistent for takstmenn: live transkripsjon av befaringer med automatisk flagging av fuktavvik, dokumentasjonsmangler og kandidater til TG2/TG3.',
          publisher: { '@type': 'Organization', name: 'AnleggTech AS', url: 'https://www.anleggtech.no' },
        }}
      />
      <Navbar cta={{ label: 'Prøv gratis', href: PILOT_URL, event: 'Notert Takst pilot' }} />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.backRow}>
              <Link to="/" className={styles.backLink}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M11 4L7 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Tilbake til AnleggTech
              </Link>
            </div>
            <span className={styles.tag}>AI-befaringsassistent</span>
            <h1 className={styles.title}>
              Befaringsnotat <span className={styles.accent}>som forstår boligen</span>
            </h1>
            <p className={styles.subtitle}>
              Notert Takst er en AI-assistent bygget for takstmenn. Live transkripsjon
              av boligsalgsbefaringer, skadetakst, våtromskontroll og tilstandsanalyse,
              med automatisk flagging av fuktavvik, dokumentasjonsmangler og kandidater
              til TG2/TG3. Lyden lagres ikke, bare teksten.
            </p>
            <div className={styles.heroCtas}>
              <a
                href={PILOT_URL}
                className={styles.ctaPrimary}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('Notert Takst pilot', { kilde: 'topp' })}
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
                href="https://notert-takst.vercel.app"
                className={styles.ctaSecondary}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('Notert Takst innlogging')}
              >
                Logg inn
              </a>
            </div>
          </div>
        </section>

        <section id="notert-takst" className={styles.product}>
          <div className={`container ${styles.productInner}`}>

            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Slik fungerer det</span>
              <h2 className={styles.productHeading}>
                Live transkripsjon → avviksflagging → utkast til befaringsnotat
              </h2>
              <p className={styles.productLead}>
                Notert Takst skriver mens du går befaringen, kjenner igjen norsk
                takstfaglig språk fra NS 3600 og våtromsnormen, og lager et
                strukturert utkast til notat med flagging av hva som må følges opp — før du
                setter deg i bilen.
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
                Alle som går befaring og må levere sporbar dokumentasjon etterpå —
                der det du observerte på stedet skal kunne gjenfinnes i rapporten.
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
                    <strong>Velg befaringstype</strong>
                    <p>Boligsalgsbefaring, skadebefaring vann eller brann, våtromskontroll, tilstandsanalyse eller reklamasjonsbefaring.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Trykk start og gå befaringen</strong>
                    <p>Snakk som du pleier. Lyden går via Noterts relé til tale-til-tekst og blir til tekst underveis. Lyden lagres ikke.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Få notat med flagg</strong>
                    <p>Strukturert befaringsnotat, flagg gruppert per kategori med kilde, og en liste over det som gjenstår.</p>
                  </div>
                </li>
              </ol>
            </div>

          </div>
        </section>

        <Pricing
          heading="Enkel pris, ingen overraskelser"
          lead="Alle starter med 90 dager gratis og 3 timer transkribering i måneden. Trenger du flere timer, velger du Standard eller Kontor i Notert Takst og betaler med kort. Det kan du gjøre fra første dag."
          tiers={takstTiers}
          pilotNote="Trenger kontoret flere timer, eller er dere flere enn 50 brukere? Ta kontakt på torstein@anleggtech.no."
          accentColor="#3b82f6"
          footnote="Prisene er uten merverdiavgift. Anleggtech AS er ikke mva-registrert, så ingenting kommer i tillegg. Ingen binding: abonnementet betales månedlig med kort og kan sies opp når som helst. Timer som ikke brukes, overføres ikke til neste måned."
        />

        <section className={styles.cta}>
          <div className={`container ${styles.ctaInner}`}>
            <h2 className={styles.ctaHeading}>Klar for å prøve Notert Takst?</h2>
            <p className={styles.ctaLead}>
              Start med 90 dager gratis og bruk Notert Takst på en ekte befaring. Vil du heller
              se det først?{' '}
              <a href="mailto:torstein@anleggtech.no?subject=Notert%20Takst%20%E2%80%94%20demo%2Finfo&body=Hei%2C%0A%0AJeg%20vil%20gjerne%20se%20en%20demo%20av%20Notert%20Takst.%20Mitt%20firma%20er%20___%2C%20og%20jeg%20g%C3%A5r%20typisk%20___%20befaringer%20i%20uka.%0A%0A">Bestill en 15-minutters demo på Teams</a>.
            </p>
            <a
              href={PILOT_URL}
              className={styles.ctaButton}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('Notert Takst pilot', { kilde: 'bunn' })}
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
