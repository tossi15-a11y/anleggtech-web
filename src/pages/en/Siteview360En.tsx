import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import Navbar from '../../components/Navbar'
import Seo, { BASE_URL } from '../../components/Seo'
import Footer from '../../components/Footer'
import SendLenke from '../../components/SendLenke'
import TurBilde from '../../components/TurBilde'
import Trygghet from '../../components/Trygghet'
import { annonsekilde } from '../../lib/annonsekilde'
import { metaKjop, metaNedlasting } from '../../lib/samtykke'
import { Arrow, Check } from '../../components/Icons'
import {
  SV_ALTERNATES,
  SV_BUY_PRO_URL,
  SV_DEMO_URL,
  SV_DOWNLOAD_MAC_URL,
  SV_DOWNLOAD_WINDOWS_URL,
  SV_EN_PATH,
  SV_GUIDE_COMPARISON_PATH,
  SV_GUIDE_DOCUMENT_SITE_PATH,
  SV_GUIDE_INSTA360_PATH,
  SV_GUIDE_PHONE_PATH,
  SV_GUIDES,
  SV_NB_PATH,
  SV_RELEASES_URL,
  SV_TRADEMARK,
  SV_VERSION,
} from '../../lib/siteview360'
import { TERMS_EN_PATH } from '../../lib/vilkar'
import styles from '../Programvare.module.css'
import shared from './Mini5plannerEn.module.css'
import media from '../Mini5plannerMedia.module.css'
import own from './Siteview360En.module.css'

const PRO_DESCRIPTION =
  'Pro includes unlimited tours and images, before/after comparison, external sharing and handover packages with interactive HTML tours and branded PDF reports. The one-time price includes tax and all 1.x updates.'

const FLOW = ['Film a quick walk', 'The tour is made automatically', 'A Street View-style tour', 'Ready as documentation']

const downloadEvent = (plattform: string) => () => {
  track('SiteView360 nedlasting', { plattform, annonse: annonsekilde() })
  metaNedlasting('siteview360', plattform)
}

// a er ren tekst til FAQPage i strukturert data; body vises på siden når svaret trenger lenker
const faq: { q: string; a: string; body?: ReactNode }[] = [
  {
    q: 'Do I need a 360 camera?',
    a: 'No. From version 1.3.0 you can also use ordinary video from a phone. A 360 camera gives a tour where you can look in every direction at each stop. Phone video gives a tour of ordinary images you step through, without looking around. Notes, sharing and export work the same way for both.',
    body: (
      <p>
        No. From version 1.3.0 you can also use ordinary video from a phone. A 360 camera
        gives a tour where you can look in every direction at each stop. Phone video gives a
        tour of ordinary images you step through, without looking around. Notes, sharing and
        export work the same way for both. See{' '}
        <Link to={SV_GUIDE_PHONE_PATH} className={shared.inline}>
          how to make a tour from phone video
        </Link>
        .
      </p>
    ),
  },
  {
    q: 'Which 360 cameras work?',
    a: 'SiteView360 reads the exported video file, not the camera. If the camera’s own app can export a stitched 360 video as MP4 in 2:1 (equirectangular), SiteView360 can use it. Raw .insv files from Insta360 cameras must be exported in Insta360 Studio first. Our own recordings are from an Insta360 X4, exported with Insta360 Studio.',
    body: (
      <p>
        SiteView360 reads the exported video file, not the camera. If the camera’s own app can
        export a stitched 360 video as MP4 in 2:1 (equirectangular), SiteView360 can use it.
        Raw .insv files from Insta360 cameras must be exported in Insta360 Studio first. Our
        own recordings are from an Insta360 X4, exported with Insta360 Studio. The steps for
        the X5 and X4 are in{' '}
        <Link to={SV_GUIDE_INSTA360_PATH} className={shared.inline}>
          How to turn Insta360 X5 or X4 video into a virtual tour
        </Link>
        .
      </p>
    ),
  },
  {
    q: 'Do I need GPS?',
    a: 'No, a GPS track (GPX) is optional. With it, the images are placed on the map and the tour gets a minimap. Without it, the tour is a sequence of images you step through. If the camera clock does not match the track, SiteView360 warns you and you can adjust the offset.',
  },
  {
    q: 'Does anything leave my computer?',
    a: 'Projects are stored on your computer. You choose when to share them. With Pro, anyone with an external link can view the whole project and its client-facing notes, even if the link opens at a specific note. The link works through Cloudflare while the app is open and sharing is active.',
  },
  {
    q: 'How do other people see a tour?',
    a: 'Everyone can share over the same Wi‑Fi using a QR code or create a basic PDF without images. With Pro, you can also send a temporary link or deliver a handover folder with an interactive HTML tour, a PDF with images and viewing instructions. Clients open the tour in their browser.',
  },
  {
    q: 'Does SiteView360 place images on a floor plan?',
    a: 'No. It places images on a map from the GPS track. There are no floor plans, no BIM and no automatic indoor positioning. Several cloud services do this; our comparison of six of them is linked below.',
    body: (
      <p>
        No. It places images on a map from the GPS track. There are no floor plans, no BIM
        and no automatic indoor positioning. Several cloud services do this. See{' '}
        <Link to={SV_GUIDE_COMPARISON_PATH} className={shared.inline}>
          Street View-style site documentation tools compared
        </Link>
        .
      </p>
    ),
  },
  {
    q: 'Can several people work on the same project?',
    a: 'SiteView360 has no shared editing workspace. Others can view the project in a browser when you share it.',
  },
  {
    q: 'Does it blur faces?',
    a: 'No. Think about who is in the images before you share a tour. In our demo, faces were blurred before we published it.',
  },
  {
    q: 'Can I try Pro before I buy?',
    a: 'Yes. The full 14-day Pro trial starts when SiteView360 first connects to the licence server on your computer. You need no key, card or account. When the trial ends, you can still open your existing tours and use your exported files.',
  },
  {
    q: 'Is Pro a subscription?',
    a: 'No. Pro is a one-time purchase: €89, $99, £79 or 990 NOK, tax included, with all 1.x updates. The license key comes by email. You activate it online once, on up to three computers. After that, Pro also works offline and renews the activation when you are online.',
  },
  {
    q: 'What if I change my mind?',
    a: 'You get a full refund if you ask within 14 days of the purchase, with no reason needed. Email torstein@anleggtech.no. The licence is blocked when the purchase is refunded. The details are in our terms of sale.',
    body: (
      <p>
        You get a full refund if you ask within 14 days of the purchase, with no reason needed.
        Email <a href="mailto:torstein@anleggtech.no?subject=Refund" className={shared.inline}>torstein@anleggtech.no</a>.
        The licence is blocked when the purchase is refunded. The details are in our{' '}
        <Link to={TERMS_EN_PATH} className={shared.inline}>terms of sale and licence</Link>.
      </p>
    ),
  },
  {
    q: 'Who makes it?',
    a: 'AnleggTech AS in Bjørnafjorden, Norway (org. no. 936 032 265). We build software for the construction industry. SiteView360 is in English and Norwegian.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'SiteView360',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'macOS 13 or later, Windows 10 and 11 (64-bit)',
      softwareVersion: SV_VERSION,
      inLanguage: 'en',
      url: `${BASE_URL}${SV_EN_PATH}`,
      downloadUrl: `${BASE_URL}${SV_EN_PATH}#download`,
      screenshot: `${BASE_URL}/images/siteview360/viewer.webp`,
      description:
        'Desktop app for Mac and Windows that turns a 360 video of a site walk into a Street View-style tour for construction site documentation. Runs locally, with no account and no cloud. Pro is a one-time purchase.',
      offers: [
        { '@type': 'Offer', name: 'SiteView360 free edition', price: '0', priceCurrency: 'USD' },
        ...[
          ['99', 'USD'],
          ['89', 'EUR'],
          ['79', 'GBP'],
          ['990', 'NOK'],
        ].map(([price, priceCurrency]) => ({
          '@type': 'Offer',
          name: 'SiteView360 Pro',
          description: PRO_DESCRIPTION,
          price,
          priceCurrency,
          url: `${BASE_URL}${SV_EN_PATH}#pro`,
        })),
      ],
      publisher: { '@type': 'Organization', name: 'AnleggTech AS', url: BASE_URL },
    },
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

const features = [
  {
    title: 'A tour you click through',
    tagline: 'Street View-style, for your own site',
    description:
      'Every image is a full 360° view. Arrows in the image take you to the next or previous place, and the view keeps pointing the same way as you move.',
    points: [
      'A minimap with the track when you add a GPS track',
      'A compass, and a timeline to jump anywhere in the walk',
      'Notes pinned to a point in the image',
    ],
  },
  {
    title: 'Projects, tours and a map',
    tagline: 'Before, during and after',
    description:
      'Search for a note across projects. With Pro, record the same site on each visit and see what has changed.',
    points: [
      'All your projects on one map',
      'Several tours in each project (Pro)',
      'Compare two tours side by side (Pro)',
    ],
  },
  {
    title: 'Hand over the site record',
    tagline: 'From a site walk to client documentation',
    description:
      'Show exactly where a valve sits before you backfill the trench. Your client can open the tour in a browser.',
    points: [
      'Local QR sharing and a basic PDF',
      'A temporary link to the project (Pro)',
      'An interactive tour, PDF with images and instructions in one folder (Pro)',
    ],
  },
]

const useCases = [
  {
    title: 'Condition before work starts',
    description:
      'Walk the site and its surroundings before digging, blasting or demolition, so you have a record of how it looked.',
  },
  {
    title: 'Progress for the client',
    description:
      'Record a new tour every week or month. The client follows the work without travelling to the site.',
  },
  {
    title: 'Final documentation',
    description:
      'A walk through the finished site to keep with the other project documentation.',
  },
  {
    title: 'Disputes and insurance claims',
    description:
      'When there is disagreement about damage or about what was there before, the tour shows how the site looked when you walked it.',
  },
  {
    title: 'Health and safety',
    description:
      'Show how the site is set up: fencing, access routes and storage areas, for example as part of a safety round.',
  },
  {
    title: 'Handover',
    description:
      'Give the owner or the next contractor a walk through the site as you leave it.',
  },
]

const requirements = [
  {
    title: 'Mac',
    description: 'macOS 13 or later, Apple silicon or Intel. Signed and notarized by Apple.',
  },
  {
    title: 'Windows',
    description:
      'Windows 10 or 11, 64-bit. The app and installer are digitally signed by Anleggtech AS.',
  },
  {
    title: 'Video',
    description:
      'From a 360 camera: a stitched 360 video in MP4, 2:1 (equirectangular), exported from the camera’s own app, for example Insta360 Studio. Raw .insv files are not accepted. From a phone: ordinary video (.mp4, .mov or .m4v), which gives a tour without look-around.',
  },
  {
    title: 'GPS track (optional)',
    description:
      'A GPX file. With it, the images are placed on the map and the tour gets a minimap.',
  },
  {
    title: 'Languages',
    description: 'English and Norwegian.',
  },
  {
    title: 'Viewing shared tours',
    description: 'A web browser, on a computer or a phone. No app and no account needed.',
  },
]

const freePoints = [
  'One tour of your own at a time across all projects, up to 60 images per new import',
  'The Sandsli demo tour is separate from your own tour',
  'Map, notes, search and QR sharing on the same Wi‑Fi',
  'Basic PDF with text and available coordinates, without images',
  'SiteView360 branding on shared tours and reports',
]

const proPoints = [
  'Unlimited tours and images',
  'Compare two site visits side by side',
  'Share the whole project with a temporary external link',
  'Export an interactive HTML tour that clients can open locally',
  'Create PDFs with photos, views from 360° footage and a sketch of the route when GPS is available',
  'Deliver an HTML tour, PDF and instructions in one handover package',
  'Your company name and logo on shared tours, exports and reports',
  'Your logo on the patch that hides the pole and the person recording in 360 images',
  'All 1.x updates',
]

const guides = [SV_GUIDES.insta360, SV_GUIDES.phone, SV_GUIDES.documentSite, SV_GUIDES.openspaceAlt, SV_GUIDES.comparison]

const SCREENSHOTS = [
  {
    file: 'detail.png',
    caption: 'A project with its tours, and buttons for export, comparison, QR sharing and a new tour.',
    alt: 'SiteView360 project page for a garden and plot survey with one tour of 13 images',
  },
  {
    file: 'map.png',
    caption: 'The map page with the route of a tour that has a GPS track.',
    alt: 'SiteView360 map page with a short route drawn on an OpenStreetMap map',
  },
  {
    file: 'upload.png',
    caption: 'New tour: drop in the exported 360 video and a GPX track if you have one, and choose the seconds between images.',
    alt: 'SiteView360 new tour form with fields for tour name, 360 video, GPX track and seconds between images',
  },
]

function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <figure className={own.demo}>
      <div className={`${own.demoFrame} ${open ? own.demoFrameOpen : ''}`}>
        {open ? (
          <iframe src={SV_DEMO_URL} title="SiteView360 demo tour" allow="fullscreen" allowFullScreen />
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
              alt="The tour viewer in SiteView360 with an arrow to the next image, a minimap with the track and a compass"
              width={1400}
              height={868}
              loading="lazy"
            />
            <span className={own.demoPlay}>
              Walk through the demo
              <Arrow />
            </span>
          </a>
        )}
      </div>
      <div className={own.demoBar}>
        <figcaption>
          {open
            ? 'Drag to look around. Click the arrow in the image, or use Previous and Next. Each image is about 1 MB and loads when you get to it.'
            : 'The viewer in SiteView360: an arrow to the next image, a minimap with the track, a compass and a timeline. Click to load the exported demo tour here.'}
        </figcaption>
        <a
          href={SV_DEMO_URL}
          target="_blank"
          rel="noopener"
          className={own.demoLink}
          onClick={() => track('SiteView360 demo', { visning: 'ny fane', annonse: annonsekilde() })}
        >
          Open the demo in a new tab <Arrow />
        </a>
      </div>
    </figure>
  )
}

export default function Siteview360En() {
  return (
    <>
      <Seo
        title="SiteView360 – Street View-style 360 site documentation for Mac and Windows"
        description="Walk the site with a 360 camera or your phone and get a tour you can click through. Desktop app for Mac and Windows: local, no account, Pro is a one-time purchase."
        path={SV_EN_PATH}
        lang="en"
        alternates={SV_ALTERNATES}
        jsonLd={jsonLd}
      />
      <Navbar lang="en" basePath={SV_EN_PATH} />
      <main className={`${styles.main} ${own.mainMobil}`}>

        <section id="download" className={`${styles.hero} ${own.heroMobil}`}>
          <div className={`container ${styles.heroInner}`}>
            <div className={`${styles.backRow} ${styles.backRowSplit} ${own.backRowMobil}`}>
              <span className={shared.maker}>By AnleggTech AS, Norway</span>
              <Link to={SV_NB_PATH} className={styles.backLink} hrefLang="nb" lang="nb">
                På norsk
              </Link>
            </div>
            <span className={`${styles.tag} ${own.tagMobil}`}>360° site documentation</span>
            <h1 className={`${styles.title} ${own.tittelMobil}`}>
              Film the site with a 360 camera or your phone. <span className={styles.accent}>Get a tour you can click through.</span>
            </h1>
            <TurBilde sprak="en" />
            <SendLenke sprak="en" />
            <p className={styles.subtitle}>
              SiteView360 turns a video of a site walk into a Street View-style tour. You
              step from place to place, with a 360 camera you can look in every direction, and
              with a GPS track you see on a map where each image was taken. Use it to record the condition before work starts, show
              progress to the client and keep a record at handover. It is a desktop app for
              Mac and Windows and stores projects locally.
            </p>
            <ol className={own.flyt} aria-label="How it works">
              {FLOW.map((step, i) => (
                <li key={step}>
                  <span className={own.flytNr}>{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <div className={`${styles.heroCtas} ${styles.downloadCtas}`}>
              <div className={styles.downloadOption}>
                <a href={SV_DOWNLOAD_MAC_URL} className={styles.ctaPrimary} onClick={downloadEvent('mac')}>
                  Download for Mac
                  <Arrow />
                </a>
                <p className={styles.downloadNote}>
                  macOS 13 or later, Apple silicon and Intel. Signed and notarized by Apple.
                </p>
              </div>
              <div className={styles.downloadOption}>
                <a href={SV_DOWNLOAD_WINDOWS_URL} className={styles.ctaPrimary} onClick={downloadEvent('windows')}>
                  Download for Windows
                  <Arrow />
                </a>
                <p className={styles.downloadNote}>
                  Windows 10 or 11, 64-bit. Digitally signed by Anleggtech AS.
                </p>
              </div>
              <a href="#demo" className={styles.ctaSecondary}>
                Walk through the demo
              </a>
            </div>
            <p className={styles.heroSubnote}>
              Free to download. New users get 14 days of <a href="#pro">Pro</a> free, with no key,
              card or account. After that, the free edition allows one tour at a time with up to 60 images,
              and Pro is a one-time purchase. Release notes are on{' '}
              <a href={SV_RELEASES_URL} target="_blank" rel="noopener noreferrer">GitHub</a>.
            </p>
          </div>
        </section>

        <section id="demo" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Demo</span>
              <h2 className={styles.productHeading}>Walk through a real tour</h2>
              <p className={styles.productLead}>
                This sample HTML tour from SiteView360 Pro has 13
                images from a short walk through a garden, recorded with an Insta360 camera
                and a GPS track on 13 November 2026. We blurred faces before publishing.
                SiteView360 does not blur faces.
              </p>
            </div>
            <Demo />
          </div>
        </section>

        <section id="features" className={styles.product}>
          <div className={`container ${styles.productInner}`}>

            <div className={styles.productHeader}>
              <span className={styles.productLabel}>How it works</span>
              <h2 className={styles.productHeading}>Record → import → share</h2>
              <p className={styles.productLead}>
                You need a 360 camera whose app can export a stitched 360 video, or a phone
                that records ordinary video. SiteView360 builds the tour on your computer without an account.
              </p>
            </div>

            <div className={styles.howBlock}>
              <ol className={styles.howList}>
                <li>
                  <span className={styles.howStep}>1</span>
                  <div>
                    <strong>Walk the site with a 360 camera or your phone</strong>
                    <p>
                      Record while you walk at a steady pace. If the camera or its app records
                      GPS, the images can be placed on the map afterwards.
                    </p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Export and import</strong>
                    <p>
                      Export the recording from the camera’s own app, for example Insta360
                      Studio, as a stitched 360 video in MP4, 2:1. Drop it into SiteView360,
                      with a GPX track if you have one. The app takes out one image every 5
                      seconds (you can choose from 0.5 to 60) and saves it as WebP, up to
                      8192 pixels wide, plus a 4096-pixel copy for phones.
                    </p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Walk through and share</strong>
                    <p>
                      Pin notes to the images. Share on the same Wi‑Fi with a QR code or create
                      a basic PDF. With Pro, deliver an interactive tour and a photo report
                      in the same folder.
                    </p>
                  </div>
                </li>
              </ol>
              <p className={own.note}>
                One example: a 62-second 8K recording from an Insta360 camera became 13 images
                in 100 seconds on a Mac Studio. The time depends on the video and the
                computer. The full walkthrough is in the{' '}
                <Link to={SV_GUIDE_DOCUMENT_SITE_PATH} className={shared.inline}>step-by-step guide</Link>.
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
              <h2 className={styles.audienceHeading}>Keep projects local and choose what to share</h2>
              <p className={styles.audienceLead}>
                You need no account. When you share an external link in Pro, anyone with the link
                can see the whole project while sharing is active. Review the images and client-facing
                notes before you share.
              </p>
              <ul className={`${styles.useCasePoints} ${shared.blockList}`}>
                <li>
                  <Check />
                  You can work offline. Loading map tiles, starting the trial, activating Pro
                  and sharing externally require an internet connection.
                </li>
                <li>
                  <Check />
                  Activate Pro on up to three computers and work offline for up to 60 days at a time.
                </li>
                <li>
                  <Check />
                  Pro is paid once. No subscription.
                </li>
              </ul>
              <Link to={SV_GUIDE_COMPARISON_PATH} className={shared.textLink}>
                How this compares with cloud tools <Arrow />
              </Link>
            </div>

            <div className={styles.audienceBlock}>
              <h2 className={styles.audienceHeading}>What it is used for</h2>
              <p className={styles.audienceLead}>
                For contractors, builders and project managers who change a site and need to
                show how it looked before, during or after.
              </p>
              <div className={styles.audienceGrid}>
                {useCases.map((u) => (
                  <div key={u.title} className={styles.audienceCard}>
                    <h3 className={styles.audienceCardTitle}>{u.title}</h3>
                    <p className={styles.audienceCardDesc}>{u.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        <section id="screenshots" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Screenshots</span>
              <h2 className={styles.productHeading}>Projects, map and a new tour</h2>
            </div>
            <div className={media.gallery}>
              {SCREENSHOTS.map((shot) => (
                <figure key={shot.file} className={media.shot}>
                  <a href={`/images/siteview360/${shot.file}`} target="_blank" rel="noopener noreferrer">
                    <img src={`/images/siteview360/${shot.file}`} alt={shot.alt} width={1400} height={868} loading="lazy" />
                  </a>
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="pro" className={`${styles.product} ${styles.proSection}`}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Free and Pro</span>
              <h2 className={styles.productHeading}>Try Pro for 14 days. Pay once if you need it.</h2>
              <p className={styles.productLead}>
                Each computer gets one full Pro trial, starting when the app first connects to the licence
                server. You need no key, card or account. You can still open all your tours after the trial.
                With Pro, you can add the next visit and keep the earlier ones.
              </p>
            </div>

            <div className={styles.proGrid}>
              <article className={styles.useCase}>
                <h3 className={styles.useCaseTitle}>Free edition</h3>
                <ul className={`${styles.useCasePoints} ${own.proList}`}>
                  {freePoints.map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
                <h3 className={`${styles.useCaseTitle} ${own.proHeading}`}>Pro adds</h3>
                <ul className={styles.useCasePoints}>
                  {proPoints.map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>

              <div className={styles.proCard}>
                <p className={styles.proPrice}>
                  <span className={styles.proAmount}>€89 / $99 / £79</span> – one-time purchase, tax included
                </p>
                <p className={styles.proPriceSmall}>In Norway: 990 NOK. Checkout picks the currency for your country.</p>
                <p className={styles.proPriceSmall}>The 14-day trial starts when the app first connects to the licence server.</p>
                <a href={SV_BUY_PRO_URL} className={styles.ctaPrimary} target="_blank" rel="noopener noreferrer" onClick={() => { track('SiteView360 kjøp Pro', { annonse: annonsekilde() }); metaKjop('siteview360') }}>
                  Buy Pro
                  <Arrow />
                </a>
                <p className={styles.proNote}>
                  Payment is handled by Stripe. The license key is sent by email and activated
                  online once, on up to three computers.
                </p>
                <Trygghet lang="en" produkt="siteview360" />
              </div>
            </div>
          </div>
        </section>

        <section id="requirements" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>System requirements</span>
              <h2 className={styles.productHeading}>What you need</h2>
              <p className={styles.productLead}>
                SiteView360 {SV_VERSION}, released December 2026. It works from the exported 360
                video from a 360 camera, or from ordinary video from a phone.
              </p>
            </div>
            <div className={styles.audienceGrid}>
              {requirements.map((r) => (
                <div key={r.title} className={styles.audienceCard}>
                  <h3 className={styles.audienceCardTitle}>{r.title}</h3>
                  <p className={styles.audienceCardDesc}>{r.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="guides" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Guides</span>
              <h2 className={styles.productHeading}>360 site documentation</h2>
              <p className={styles.productLead}>
                How we record and share a site walk with an Insta360 camera or a phone, and
                how SiteView360 compares with OpenSpace, HoloBuilder and other cloud tools.
              </p>
            </div>
            <div className={styles.audienceGrid}>
              {guides.map((g) => (
                <Link key={g.path} to={g.path} className={`${styles.audienceCard} ${shared.guideCard}`}>
                  <h3 className={styles.audienceCardTitle}>{g.title}</h3>
                  <p className={styles.audienceCardDesc}>{g.description}</p>
                  <span className={shared.textLink}>
                    Read the guide <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className={`${styles.product} ${shared.faqSection}`}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>FAQ</span>
              <h2 className={styles.productHeading}>Questions before you download</h2>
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

        <p className={styles.trademark}>{SV_TRADEMARK}</p>
      </main>
      <Footer lang="en" product="siteview360" />
    </>
  )
}
