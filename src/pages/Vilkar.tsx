import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'
import { EN_PATH } from '../lib/mini5planner'
import { SV_EN_PATH, SV_NB_PATH } from '../lib/siteview360'
import { ORG, REFUND_DAYS, TERMS_ALTERNATES, TERMS_EN_PATH, TERMS_NB_PATH } from '../lib/vilkar'
import styles from './Privacy.module.css'

const OPPDATERT = { nb: '17. desember 2026', en: '17 December 2026' }
const NOTERT_VILKAR = 'https://notert.anleggtech.no/vilkar'

function Norsk() {
  return (
    <>
      <section className={styles.section}>
        <h2>1. Hvem du kjøper av</h2>
        <p>
          Programvaren og lisensen leveres av {ORG.name}. Vilkårene gjelder kjøp av{' '}
          <Link to="/mini5planner">Mini5Planner Pro</Link> og <Link to={SV_NB_PATH}>SiteView360 Pro</Link>.
        </p>
        <ul className={styles.infoList}>
          <li><strong>Selskap:</strong> {ORG.name}</li>
          <li><strong>Org.nr.:</strong> {ORG.orgNr}</li>
          <li><strong>Adresse:</strong> {ORG.address}</li>
          <li><strong>E-post:</strong> <a href={`mailto:${ORG.email}`}>{ORG.email}</a></li>
          <li><strong>Telefon:</strong> {ORG.phone}</li>
        </ul>
        <p>
          Betalingen skjer i kassen til Stripe. Kjøpet er «Solgt gjennom Link»: Link, Stripes
          betalingstjeneste, tar imot betalingen og beregner og betaler merverdiavgift eller
          salgsskatt i landet ditt. Prisen i kassen er inkludert avgift. Link sine egne vilkår gjelder
          for selve betalingen. Vi ser aldri kortopplysningene dine.
        </p>
        <p>
          Notert er et abonnement og har egne vilkår:{' '}
          <a href={NOTERT_VILKAR}>notert.anleggtech.no/vilkar</a>.
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. Hva du kjøper</h2>
        <ul>
          <li><strong>Mini5Planner Pro:</strong> terrengfølging og batterideling i Mini5Planner.</li>
          <li>
            <strong>SiteView360 Pro:</strong> ubegrenset antall turer og bilder, før/etter-sammenligning,
            midlertidige eksterne lenker, HTML-eksport, PDF med bilder og overleveringspakker.
            Du kan bruke eget firmanavn og logo på delte turer, eksporter og rapporter.
          </li>
        </ul>
        <p>
          Pro er et engangskjøp. Det er ikke et abonnement, og ingenting fornyes eller trekkes senere.
          Lisensen gjelder uten tidsbegrensning for hovedversjon 1, og alle oppdateringer i 1.x er
          inkludert. Gratisutgavene kan brukes uten kjøp.
        </p>
      </section>

      <section className={styles.section}>
        <h2>3. Lisensen</h2>
        <ul>
          <li>Lisensnøkkelen kommer på e-post rett etter kjøpet, og vises også på takkesiden.</li>
          <li>
            Lisensen gjelder for kjøperen: en person, eller et firma som bruker den på sine egne
            maskiner.
          </li>
          <li>
            Nøkkelen aktiveres på nett og kan være aktiv på et fast antall maskiner om gangen: én for
            Mini5Planner Pro, 5, 10 eller 25 for en teamlisens til Mini5Planner Pro, og tre for
            SiteView360 Pro. Mini5Planner Pro kjøpt før 10. desember 2026 gjelder fortsatt på tre
            maskiner. Med «Fjern lisens» i programmet frigjør du en plass, så du kan flytte lisensen
            til en annen maskin.
          </li>
          <li>
            Etter aktiveringen virker Pro også uten nett. Programmet fornyer aktiveringen når det er på
            nett. Har maskinen vært uten nett i mer enn 60 dager, må den på nett igjen før Pro virker.
          </li>
          <li>
            Du kan ikke selge, leie ut eller dele nøkkelen med andre, eller omgå lisenskontrollen.
          </li>
          <li>
            Du kjøper en bruksrett. Programvaren og rettighetene til den tilhører {ORG.name}.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>4. Prøv før du kjøper</h2>
        <p>
          SiteView360: nye brukere får Pro gratis i 14 dager, uten nøkkel, kort eller konto. Prøven er
          bundet til maskinen og registreres hos lisensserveren vår. Mini5Planner: du kan slå på
          Pro-funksjonene og se resultatet i forhåndsvisning før du kjøper.
        </p>
      </section>

      <section className={styles.section}>
        <h2>5. Full refusjon i {REFUND_DAYS} dager</h2>
        <p>
          Angrer du kjøpet, får du hele beløpet tilbake hvis du ber om det innen {REFUND_DAYS} dager
          etter kjøpet. Du trenger ikke oppgi grunn, og det gjelder også om du har lastet ned
          programmet og aktivert nøkkelen. Send en e-post til{' '}
          <a href={`mailto:${ORG.email}?subject=Refusjon`}>{ORG.email}</a> fra adressen du kjøpte med,
          eller legg ved kvitteringen. Beløpet betales tilbake til samme kort eller betalingsmåte
          gjennom Stripe.
        </p>
        <p>
          Når kjøpet er refundert, sperres lisensen. Pro stopper på maskinene neste gang de er i
          kontakt med lisensserveren, og nøkkelen kan ikke aktiveres igjen. Gratisutgaven og det du
          har laget, blir liggende på maskinen. Lisensen sperres også hvis betalingen blir tilbakeført
          eller bestridt gjennom banken.
        </p>
        <p>
          Refusjonsretten gjelder for alle kjøpere, også bedrifter, og kommer i tillegg til
          rettighetene du har som forbruker. Etter angrerettloven § 22 kan angreretten for digitalt
          innhold falle bort når leveringen har begynt. Det gjelder ikke her, fordi refusjonen over
          gjelder uansett.
        </p>
      </section>

      <section className={styles.section}>
        <h2>6. Feil, støtte og ansvar</h2>
        <ul>
          <li>
            Systemkravene står på produktsidene. Bruk gratisutgaven eller prøven til å se at
            programmet virker på maskinen din før du kjøper.
          </li>
          <li>
            Finner du en feil, rett oss på e-post. Vi retter feil vi får vite om i oppdateringer, og
            svarer på spørsmål om bruk så raskt vi kan.
          </li>
          <li>
            Mini5Planner: du er selv ansvarlig for å fly lovlig og trygt, kontrollere ruten før avgang
            og følge reglene for droneflyging. Kart og høydedata kan inneholde feil.
          </li>
          <li>
            SiteView360: du er selv ansvarlig for hva du filmer og deler, også personer i bildene.
            Programmet sladder ikke ansikter.
          </li>
          <li>
            {ORG.name} er ikke ansvarlig for indirekte tap, som tapt fortjeneste, tapte data eller
            driftsavbrudd. Vårt samlede ansvar er begrenset til beløpet du betalte for lisensen.
            Begrensningene gjelder ikke der ufravikelige forbrukerregler gir deg sterkere rettigheter.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>7. Personvern</h2>
        <p>
          Ved kjøp får vi e-postadressen din fra Stripe for å sende lisensnøkkelen. Ved prøve og
          aktivering lagrer lisensserveren et fingeravtrykk av maskinen, ikke selve maskin-ID-en.
          Prosjekter, ruter, turer og bilder forlater aldri maskinen din. Alt står i{' '}
          <Link to="/personvern">personvernerklæringen</Link>.
        </p>
      </section>

      <section className={styles.section}>
        <h2>8. Endringer, lovvalg og tvister</h2>
        <p>
          Vilkårene som gjaldt da du kjøpte, gjelder for kjøpet ditt. Nye versjoner legges ut her med
          dato. Vilkårene følger norsk rett. Ta kontakt med oss først hvis du er misfornøyd, så finner
          vi en løsning. Er du forbruker, kan du også få hjelp av Forbrukerrådet, og du kan alltid
          bruke domstolen der du bor. For bedriftskunder er verneting {ORG.name}s hjemting.
        </p>
      </section>
    </>
  )
}

function English() {
  return (
    <>
      <section className={styles.section}>
        <h2>1. Who you buy from</h2>
        <p>
          The software and the licence are provided by {ORG.name}, Norway. These terms apply to{' '}
          <Link to={EN_PATH}>Mini5Planner Pro</Link> and <Link to={SV_EN_PATH}>SiteView360 Pro</Link>.
        </p>
        <ul className={styles.infoList}>
          <li><strong>Company:</strong> {ORG.name}</li>
          <li><strong>Org. no.:</strong> {ORG.orgNr} (Norway)</li>
          <li><strong>Address:</strong> {ORG.address}, Norway</li>
          <li><strong>Email:</strong> <a href={`mailto:${ORG.email}`}>{ORG.email}</a></li>
          <li><strong>Phone:</strong> +47 {ORG.phone}</li>
        </ul>
        <p>
          Payment is made in Stripe’s checkout. The purchase is “Sold through Link”: Link, Stripe’s
          payment service, takes the payment and calculates and pays VAT or sales tax in your country.
          The price in the checkout includes tax. Link’s own terms apply to the payment itself. We
          never see your card details.
        </p>
        <p>
          Notert is a subscription service with its own terms:{' '}
          <a href={NOTERT_VILKAR}>notert.anleggtech.no/vilkar</a> (in Norwegian).
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. What you buy</h2>
        <ul>
          <li><strong>Mini5Planner Pro:</strong> terrain following and battery split in Mini5Planner.</li>
          <li>
            <strong>SiteView360 Pro:</strong> unlimited tours and images, before/after comparison,
            temporary external links, HTML export, PDF reports with images and handover packages.
            You can use your company name and logo on shared tours, exports and reports.
          </li>
        </ul>
        <p>
          Pro is a one-time purchase. It is not a subscription, and nothing renews or is charged later.
          The licence has no time limit for major version 1, and all 1.x updates are included. The free
          editions can be used without buying anything.
        </p>
      </section>

      <section className={styles.section}>
        <h2>3. The licence</h2>
        <ul>
          <li>The licence key is sent by email right after the purchase, and is also shown on the thank-you page.</li>
          <li>The licence is for the buyer: one person, or one company using it on its own computers.</li>
          <li>
            The key is activated online and can be active on a fixed number of computers at a time: one
            for Mini5Planner Pro, 5, 10 or 25 for a Mini5Planner Pro team licence, and three for
            SiteView360 Pro. Mini5Planner Pro bought before 10 December 2026 still covers three
            computers. “Remove licence” in the app frees a place, so you can move the licence to
            another computer.
          </li>
          <li>
            After activation, Pro also works offline. The app renews the activation when it is online.
            If a computer has been offline for more than 60 days, it must go online again before Pro works.
          </li>
          <li>You may not sell, rent out or share the key, or get around the licence check.</li>
          <li>You buy a right to use the software. The software and the rights to it belong to {ORG.name}.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>4. Try before you buy</h2>
        <p>
          SiteView360: new users get 14 days of Pro free, with no key, card or account. The trial is
          tied to the computer and registered with our licence server. Mini5Planner: you can turn on the
          Pro features and see the result in preview before you buy.
        </p>
      </section>

      <section className={styles.section}>
        <h2>5. Full refund within {REFUND_DAYS} days</h2>
        <p>
          If you change your mind, you get the full amount back if you ask within {REFUND_DAYS} days of
          the purchase. You don’t need to give a reason, and it applies even if you have downloaded the
          app and activated the key. Email <a href={`mailto:${ORG.email}?subject=Refund`}>{ORG.email}</a>{' '}
          from the address you bought with, or attach the receipt. The money is returned to the same card
          or payment method through Stripe.
        </p>
        <p>
          When a purchase is refunded, the licence is blocked. Pro stops on your computers the next time
          they contact the licence server, and the key cannot be activated again. The free edition and
          what you have made stay on your computer. The licence is also blocked if the payment is
          reversed or disputed through your bank.
        </p>
        <p>
          The refund applies to every buyer, including businesses, and comes in addition to any rights
          you have as a consumer under the law where you live.
        </p>
      </section>

      <section className={styles.section}>
        <h2>6. Bugs, support and liability</h2>
        <ul>
          <li>
            The system requirements are on the product pages. Use the free edition or the trial to check
            that the app works on your computer before you buy.
          </li>
          <li>If you find a bug, email us. We fix the bugs we learn about in updates and answer questions as quickly as we can.</li>
          <li>
            Mini5Planner: you are responsible for flying legally and safely, checking the route before
            take-off and following the drone rules where you fly. Maps and elevation data can contain errors.
          </li>
          <li>
            SiteView360: you are responsible for what you record and share, including people in the
            images. The app does not blur faces.
          </li>
          <li>
            {ORG.name} is not liable for indirect losses such as lost profit, lost data or downtime. Our
            total liability is limited to the amount you paid for the licence. These limits do not apply
            where mandatory consumer law gives you stronger rights.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>7. Privacy</h2>
        <p>
          When you buy, Stripe gives us your email address so we can send the licence key. For the trial
          and activation, the licence server stores a fingerprint of the computer, not the machine ID
          itself. Projects, routes, tours and images never leave your computer. The details are in our{' '}
          <Link to="/personvern" hrefLang="nb">privacy policy</Link> (in Norwegian).
        </p>
      </section>

      <section className={styles.section}>
        <h2>8. Changes, governing law and disputes</h2>
        <p>
          The terms that applied when you bought apply to your purchase. New versions are published here
          with a date. These terms are governed by Norwegian law. If you are unhappy, contact us first and
          we will find a solution. Consumers keep the protection of the mandatory law where they live and
          can use the courts there. For business customers, the venue is {ORG.name}’s home court.
        </p>
      </section>
    </>
  )
}

export default function Vilkar({ lang = 'nb' }: { lang?: 'nb' | 'en' }) {
  const en = lang === 'en'
  return (
    <>
      <Seo
        title={en ? 'Terms of sale and licence – Mini5Planner Pro and SiteView360 Pro | AnleggTech AS' : 'Kjøps- og lisensvilkår – Mini5Planner Pro og SiteView360 Pro | AnleggTech AS'}
        description={en
          ? 'One-time purchase, a fixed number of computers per licence, full refund within 14 days. Terms for Mini5Planner Pro and SiteView360 Pro from AnleggTech AS, Norway.'
          : 'Engangskjøp, fast antall maskiner per lisens og full refusjon i 14 dager. Vilkår for Mini5Planner Pro og SiteView360 Pro fra AnleggTech AS.'}
        path={en ? TERMS_EN_PATH : TERMS_NB_PATH}
        lang={lang}
        alternates={TERMS_ALTERNATES}
      />
      <Navbar {...(en ? { lang: 'en' as const, basePath: SV_EN_PATH } : {})} />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.backRow}>
            <Link to={en ? TERMS_NB_PATH : TERMS_EN_PATH} className={styles.backLink} hrefLang={en ? 'nb' : 'en'} lang={en ? 'nb' : 'en'}>
              {en ? 'På norsk' : 'In English'}
            </Link>
          </div>
          <header className={styles.header}>
            <span className={styles.tag}>{en ? 'Legal' : 'Juridisk'}</span>
            <h1 className={styles.title}>{en ? 'Terms of sale and licence' : 'Kjøps- og lisensvilkår'}</h1>
            <p className={styles.subtitle}>
              {en ? `Mini5Planner Pro and SiteView360 Pro · Last updated ${OPPDATERT.en}` : `Mini5Planner Pro og SiteView360 Pro · Sist oppdatert ${OPPDATERT.nb}`}
            </p>
          </header>
          <div className={styles.content}>{en ? <English /> : <Norsk />}</div>
        </div>
      </main>
      <Footer {...(en ? { lang: 'en' as const, product: 'siteview360' as const } : {})} />
    </>
  )
}
