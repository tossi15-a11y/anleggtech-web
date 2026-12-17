import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'
import { visSamtykke } from '../lib/samtykke'
import styles from './Privacy.module.css'

export default function Privacy() {
  return (
    <>
      <Seo
        title="Personvernerklæring – AnleggTech AS"
        description="Personvernerklæring og informasjon om bruk av informasjonskapsler på anleggtech.no."
        path="/personvern"
      />
      <Navbar />
      <main className={styles.main}>
        <div className={styles.container}>

          <div className={styles.backRow}>
            <Link to="/" className={styles.backLink}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Tilbake til forsiden
            </Link>
          </div>

          <header className={styles.header}>
            <span className={styles.tag}>Juridisk</span>
            <h1 className={styles.title}>Personvernerklæring</h1>
            <p className={styles.subtitle}>Sist oppdatert 17. desember 2026</p>
          </header>

          <div className={styles.content}>

            <section className={styles.section}>
              <h2>1. Behandlingsansvarlig</h2>
              <p>
                AnleggTech AS er behandlingsansvarlig for personopplysningene som samles inn via
                dette nettstedet (anleggtech.no).
              </p>
              <ul className={styles.infoList}>
                <li><strong>Selskap:</strong> AnleggTech AS</li>
                <li><strong>Org.nr:</strong> 936 032 265</li>
                <li><strong>E-post:</strong>{' '}
                  <a href="mailto:torstein@anleggtech.no" className={styles.link}>
                    torstein@anleggtech.no
                  </a>
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>2. Hvilke personopplysninger samles inn</h2>
              <p>
                Vi samler kun inn personopplysninger som du frivillig oppgir til oss. Via
                kontaktskjemaet på nettstedet samler vi inn følgende opplysninger:
              </p>
              <ul>
                <li>Navn</li>
                <li>Bedrift / organisasjon</li>
                <li>E-postadresse</li>
                <li>Telefonnummer</li>
                <li>Innholdet i meldingen du sender</li>
              </ul>
              <p>
                Vi samler ikke inn sensitive personopplysninger, og vi ber deg ikke oppgi mer
                informasjon enn det som er nødvendig for å besvare din henvendelse.
              </p>
              <p>
                Når du besøker nettstedet, mottar vår driftsleverandør IP-adressen din og
                opplysninger om nettleseren, slik alle nettsteder gjør. Sender du skjemaet, bruker
                vi IP-adressen i noen minutter til å bremse misbruk av skjemaet. Den lagres ikke.
              </p>
              <p>
                <strong>Programvare (Mini5Planner og SiteView360).</strong> Kjøper du Pro, tar
                Stripe imot betalingen, og vi får e-postadressen din for å sende lisensnøkkelen.
                Når du starter prøveperioden eller aktiverer Pro, sender appen lisensnøkkelen og et
                fingeravtrykk av maskinen (sha256 av maskinvare-ID-en, ikke selve ID-en) til
                lisensserveren vår. Der lagres fingeravtrykket, en kode for kjøpet og tidspunktene
                for første og siste aktivering, hos Vercel i Frankfurt. Det brukes bare til å gi
                hver maskin én prøveperiode og begrense en lisens til det antallet maskiner den gjelder for.
                Lisensserveren mottar ingen prosjekter, ruter, turer eller bilder.
              </p>
              <p>
                <strong>Deling i SiteView360.</strong> Du velger selv om du vil dele prosjektet.
                QR-koden gir tilgang på samme lokale nett. Velger du en ekstern lenke i Pro,
                går trafikken via Cloudflare Tunnel. Alle med lenken kan se hele prosjektet
                med kundesynlige merknader mens appen er åpen og delingen er aktiv.
                Det gjelder også lenker som åpner én bestemt merknad.
              </p>
              <p>
                <strong>Nedlastingslenke på e-post (SiteView360).</strong> Ber du om å få
                nedlastingslenka på e-post, sender lisensserveren én e-post til adressen via
                Resend. Adressen legges ikke i noen liste, og du får ikke flere e-poster fra oss.
                For at samme adresse ikke skal få mange e-poster, lagrer vi et kryptografisk
                fingeravtrykk av adressen (HMAC, ikke selve adressen) og tidspunktet. I tillegg
                lagres språk, land og hvilken annonse eller lenke du kom fra, uten adressen, så vi
                kan telle forespørslene. IP-adressen brukes i inntil en time til å bremse misbruk
                og lagres ikke.
              </p>
              <p>
                <strong>Meta-pikselen (bare hvis du velger «Godta alle»).</strong> Da får Meta
                opplysninger om besøket ditt, se punkt 7.
              </p>
            </section>

            <section className={styles.section}>
              <h2>3. Formål med behandlingen</h2>
              <p>Personopplysningene brukes utelukkende til følgende formål:</p>
              <ul>
                <li>Besvare henvendelser sendt via kontaktskjemaet</li>
                <li>Oppfølging av forespørsler om tjenester og produkter</li>
                <li>Telle besøk og klikk samlet, uten å vite hvem du er (se punkt 7)</li>
                <li>Beskytte kontaktskjemaet mot søppelpost og misbruk</li>
                <li>Levere og håndheve lisenser for programvaren vår (prøveperiode og antall maskiner)</li>
                <li>Sende nedlastingslenke på e-post når du ber om det</li>
                <li>Måle og forbedre annonsene våre på Facebook og Instagram, bare hvis du har godtatt det (se punkt 7)</li>
              </ul>
              <p>
                Vi bruker ikke personopplysningene til automatisert beslutningstaking,
                profilering eller markedsføring uten ditt eksplisitte samtykke.
              </p>
            </section>

            <section className={styles.section}>
              <h2>4. Behandlingsgrunnlag</h2>
              <p>
                Behandling av personopplysninger skjer på følgende grunnlag i henhold til
                personvernforordningen (GDPR):
              </p>
              <ul>
                <li>
                  <strong>Berettiget interesse</strong> (artikkel 6 nr. 1 bokstav f) — for å
                  kunne besvare henvendelser fra potensielle kunder og samarbeidspartnere, for
                  å beskytte skjemaet mot misbruk, og for å telle besøk samlet og uten
                  informasjonskapsler. Du kan protestere mot tellingen ved å velge «Kun
                  nødvendige» i banneret.
                </li>
                <li>
                  <strong>Avtale</strong> (artikkel 6 nr. 1 bokstav b) — for å levere lisensen du har
                  kjøpt, og berettiget interesse i å hindre misbruk av lisenser og prøveperioder.
                </li>
                <li>
                  <strong>Samtykke</strong> (artikkel 6 nr. 1 bokstav a, og ekomloven for
                  informasjonskapslene) — for Meta-pikselen. Du gir samtykket med «Godta alle» og
                  kan trekke det når som helst, se punkt 7.
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>5. Lagringstid</h2>
              <p>
                Personopplysninger fra kontaktskjemaet slettes senest <strong>12 måneder</strong> etter
                at henvendelsen er besvart og saken er avsluttet, med mindre annet er påkrevd av
                lovgivningen eller du har samtykket til lengre oppbevaring.
              </p>
              <p>
                Informasjonskapslene fra Meta-pikselen (<code>_fbp</code> og <code>_fbc</code>)
                varer i 90 dager, eller til du trekker samtykket. Hvor lenge Meta lagrer det Meta
                har mottatt, står i Metas personvernerklæring.
              </p>
            </section>

            <section className={styles.section}>
              <h2>6. Deling av personopplysninger</h2>
              <p>
                Vi selger eller deler ikke personopplysningene dine med tredjeparter, med
                unntak av tjenesteleverandørene som drifter nettstedet:
              </p>
              <ul>
                <li><strong>Vercel</strong> — drift av nettstedet, kontaktskjemaet, besøksstatistikken og lisensserveren.</li>
                <li><strong>Resend</strong> — sender meldingen fra kontaktskjemaet til oss, og lisensnøkkelen og nedlastingslenka til deg på e-post.</li>
                <li><strong>Google Fonts</strong> — skrifttypen lastes fra Googles servere, som da mottar IP-adressen din.</li>
                <li><strong>Supabase</strong> — referanseprosjektene på forsiden hentes derfra.</li>
                <li><strong>GitHub</strong> — nedlastingene av Mini5Planner og SiteView360 ligger der, og GitHub mottar IP-adressen din når du laster ned.</li>
                <li><strong>Stripe</strong> — kjøp av Mini5Planner Pro og SiteView360 Pro betales hos Stripe, som behandler betalingsopplysningene.</li>
                <li><strong>OpenStreetMap</strong> — kartet i SiteView360-demoen henter kartbilder fra OpenStreetMaps servere, som da mottar IP-adressen din.</li>
                <li><strong>Meta Platforms Ireland Ltd.</strong> — mottar opplysningene fra Meta-pikselen, bare hvis du har valgt «Godta alle» (se punkt 7).</li>
              </ul>
              <p>
                Leverandørene behandler opplysningene på vegne av AnleggTech AS, bortsett fra
                Stripe, GitHub og OpenStreetMap, som er selvstendig ansvarlige for sin del. For
                Meta-pikselen er vi og Meta felles behandlingsansvarlige for innsamlingen på
                nettstedet og overføringen til Meta. Hva Meta gjør med opplysningene etterpå, er
                Metas eget ansvar og står i{' '}
                <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer" className={styles.link}>
                  Metas personvernerklæring
                </a>
                . Meta kan overføre opplysningene til USA.
              </p>
              <p>
                Vi overfører ikke personopplysninger til land utenfor EU/EØS uten at
                tilstrekkelige sikkerhetstiltak er på plass i henhold til GDPR kapittel V.
              </p>
            </section>

            <section className={styles.section}>
              <h2>7. Informasjonskapsler (cookies)</h2>
              <p>
                Uten samtykke setter nettstedet ingen informasjonskapsler. Valget ditt i banneret
                («Kun nødvendige» eller «Godta alle») lagres i nettleserens lokale lager under
                navnet <code>anleggtech_cookie_consent</code>, så vi ikke spør på nytt. Du kan
                slette det ved å tømme nettstedsdataene i nettleseren.
              </p>
              <p>
                <strong>Meta-pikselen:</strong> Velger du «Godta alle», laster nettstedet
                Meta-pikselen fra Meta (connect.facebook.net). Vi bruker den til å se hvilke
                annonser på Facebook og Instagram som fører til at folk ber om nedlastingslenka,
                laster ned eller kjøper, og til at Meta kan vise annonsene til folk som har nytte
                av dem. Pikselen setter informasjonskapselen <code>_fbp</code> (en tilfeldig kode
                for nettleseren) og, når du kom fra en annonse, <code>_fbc</code> (hvilket
                annonseklikk du kom fra). Den sender til Meta hvilken side du ser på, IP-adressen
                din, opplysninger om nettleseren og enheten, og disse hendelsene: sidevisning, at
                du fikk nedlastingslenka på e-post (ikke adressen), klikk på nedlasting av
                SiteView360 eller Mini5Planner, og klikk på «Kjøp Pro». Er du innlogget på
                Facebook eller Instagram i samme nettleser, kan Meta koble besøket til kontoen din.
              </p>
              <p>
                Velger du «Kun nødvendige» eller ikke svarer, lastes ikke pikselen, og ingenting
                sendes til Meta.
              </p>
              <p>
                <strong>Trekke samtykket:</strong>{' '}
                <button type="button" className={styles.linkButton} onClick={visSamtykke}>
                  Endre valget
                </button>{' '}
                (eller «Innstillinger for informasjonskapsler» nederst på siden) og velg «Kun
                nødvendige». Da slutter pikselen å sende, og
                informasjonskapslene <code>_fbp</code> og <code>_fbc</code> slettes. Det Meta
                allerede har mottatt, kan du be Meta om å slette.
              </p>
              <p>
                <strong>Besøksstatistikk:</strong> Vi bruker Vercel Web Analytics til å telle
                sidevisninger og noen klikk: nedlasting og kjøp av Mini5Planner og SiteView360,
                åpning av SiteView360-demoen, søknad om å prøve Notert og Notert Takst,
                innlogging i Notert Takst, GitHub-lenken, forespørsel om bearbeiding, og at
                kontaktskjemaet er sendt (ikke hva du skrev). Kom du fra en annonse eller en lenke
                merket med utm-felt, telles også hvilken. Den setter ingen
                informasjonskapsler og lagrer ingenting på enheten din. Besøk telles samlet,
                uten at vi kan se hvem du er eller følge deg til andre nettsteder.
              </p>
              <p>
                Tellingen starter når du åpner siden, før du har svart i banneret. Velger du
                «Kun nødvendige», blir du ikke telt videre.
              </p>
            </section>

            <section className={styles.section}>
              <h2>8. Dine rettigheter</h2>
              <p>
                I henhold til GDPR har du følgende rettigheter knyttet til behandlingen av
                dine personopplysninger:
              </p>
              <ul>
                <li>
                  <strong>Innsyn:</strong> Du har rett til å få vite hvilke opplysninger vi
                  har registrert om deg.
                </li>
                <li>
                  <strong>Retting:</strong> Du har rett til å få rettet opplysninger som er
                  feilaktige eller ufullstendige.
                </li>
                <li>
                  <strong>Sletting:</strong> Du kan be om at personopplysningene dine slettes
                  («retten til å bli glemt»), med mindre vi har et lovlig grunnlag for videre
                  behandling.
                </li>
                <li>
                  <strong>Begrensning:</strong> Du kan be om at behandlingen av
                  personopplysningene dine begrenses i visse tilfeller.
                </li>
                <li>
                  <strong>Dataportabilitet:</strong> Du har rett til å motta personopplysninger
                  du har gitt oss i et strukturert, alminnelig brukt og maskinlesbart format.
                </li>
                <li>
                  <strong>Innsigelse:</strong> Du kan protestere mot behandling basert på
                  berettiget interesse.
                </li>
                <li>
                  <strong>Trekke samtykke:</strong> Du kan når som helst trekke samtykket til
                  Meta-pikselen, se punkt 7.
                </li>
              </ul>
              <p>
                For å utøve dine rettigheter, ta kontakt med oss på{' '}
                <a href="mailto:torstein@anleggtech.no" className={styles.link}>
                  torstein@anleggtech.no
                </a>.
                Vi vil besvare din forespørsel innen 30 dager.
              </p>
            </section>

            <section className={styles.section}>
              <h2>9. Klagerett</h2>
              <p>
                Dersom du mener at vår behandling av personopplysninger er i strid med
                personvernregelverket, har du rett til å klage til{' '}
                <a
                  href="https://www.datatilsynet.no"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Datatilsynet
                </a>{' '}
                (datatilsynet.no). Vi oppfordrer deg imidlertid til å kontakte oss først,
                slik at vi kan forsøke å løse eventuelle problemer.
              </p>
            </section>

            <section className={styles.section}>
              <h2>10. Endringer i personvernerklæringen</h2>
              <p>
                Vi kan oppdatere denne personvernerklæringen dersom det skjer endringer i
                hvordan vi behandler personopplysninger, eller dersom lovgivningen endres.
                Vesentlige endringer vil bli varslet på nettstedet. Datoen øverst på denne
                siden angir når erklæringen sist ble oppdatert.
              </p>
            </section>

            <section className={styles.section}>
              <h2>11. Kontakt</h2>
              <p>
                Har du spørsmål om vår behandling av personopplysninger, ta gjerne kontakt:
              </p>
              <ul className={styles.infoList}>
                <li><strong>E-post:</strong>{' '}
                  <a href="mailto:torstein@anleggtech.no" className={styles.link}>
                    torstein@anleggtech.no
                  </a>
                </li>
                <li><strong>Selskap:</strong> AnleggTech AS</li>
              </ul>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
