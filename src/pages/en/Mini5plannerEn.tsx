import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { track } from '@vercel/analytics'
import { metaKjop, metaNedlasting } from '../../lib/samtykke'
import Navbar from '../../components/Navbar'
import Seo, { BASE_URL, M5P_IMAGE_EN } from '../../components/Seo'
import Footer from '../../components/Footer'
import Trygghet from '../../components/Trygghet'
import LangSwitch from '../../components/LangSwitch'
import { Mini5plannerDemo, Mini5plannerWorkflow } from '../../components/Mini5plannerDemo'
import DemoVideo from '../../components/DemoVideo'
import { Arrow, Check } from '../../components/Icons'
import {
  BUY_PRO_URL,
  CHANGELOG_URL,
  DOWNLOAD_MAC_URL,
  DOWNLOAD_WINDOWS_URL,
  DOWNLOAD_WINDOWS_ZIP_URL,
  EN_PATH,
  GUIDE_GRID_MISSION_PATH,
  GUIDE_AIR_3S_PATH,
  GUIDE_BATTERY_SPLIT_PATH,
  GUIDE_LITCHI_ALTERNATIVE_PATH,
  GUIDE_PLANNER_COMPARISON_PATH,
  GUIDE_SKIPPED_PHOTOS_PATH,
  GUIDE_TERRAIN_FOLLOW_PATH,
  LANDING_ALTERNATES,
  M5P_RELEASE_DATE,
  M5P_SIZE_MB,
  M5P_VERSION,
  RELEASES_URL,
  formatDate,
  BUY_TEAM_PRO_URL,
} from '../../lib/mini5planner'
import styles from '../Programvare.module.css'
import own from './Mini5plannerEn.module.css'
import media from '../Mini5plannerMedia.module.css'

const PRO_DESCRIPTION =
  'One-time lifetime license: terrain following and battery split. Tax included.'

const WINDOWS_INSTALL_ID = 'windows-install'
const LOG_FOLDER = '%LOCALAPPDATA%\\SquirrelTemp'
const INSTALL_LOG_MAILTO =
  'mailto:torstein@anleggtech.no?subject=' + encodeURIComponent('Mini5Planner: Windows installation failed')

// a er ren tekst til FAQPage i strukturert data; body vises på siden når svaret trenger lenker eller kode
const faq: { q: string; a: string; id?: string; body?: ReactNode }[] = [
  {
    q: 'Does Mini5Planner make the map or the 3D model?',
    a: 'No. Mini5Planner plans the flight and exports the route as a mission file (KMZ for DJI, .plan or .waypoints for PX4 and ArduPilot). Stitching the photos into an orthophoto, point cloud or 3D model is done afterwards in photogrammetry software such as WebODM/ODM, or by us if you send us the photos.',
  },
  {
    q: 'Do I need a DJI RC 2?',
    a: 'The transfer guide in the app is made for the DJI RC 2 and walks you through copying the KMZ over USB-C. We have not tested other remote controllers.',
  },
  {
    q: 'Which drones does it support?',
    a: 'Seven DJI Fly drones (Mini 5 Pro, Mini 4 Pro, Air 3, Air 3S, Mavic 3, Mavic 3 Pro and Mavic 4 Pro), five DJI Enterprise drones for DJI Pilot 2 (Mavic 3 Enterprise, Mavic 3 Multispectral, Matrice 4E, Matrice 4TD and Matrice 400 with Zenmuse H30/H30T), and any other drone as a custom drone. For a custom drone you enter the camera or read it from your photos, and save the route as .plan for QGroundControl (PX4 and ArduPilot), .waypoints for Mission Planner, or GeoJSON and CSV. All of it is in the free version. Only the Mini 5 Pro profile has been measured in the field, and the ArduPilot export has been flown in ArduPilot’s simulator (SITL), not yet on a real PX4 or ArduPilot drone. The other profiles use published camera specs and an estimated photo interval, and you can calibrate them from your own photos with Calibrate / check flight.',
  },
  {
    q: 'Is it really free?',
    a: 'Yes. The app is free to download and use, also commercially, and all drones are included. You can try one full Pro export free per computer without a payment card. Further exports with terrain following or battery split require Pro, a one-time purchase.',
  },
  {
    q: 'Mac or Windows?',
    a: 'Both. The buttons at the top of the page download the right file for Mac or Windows. The Mac version is a universal app for Apple silicon and Intel and needs macOS 11 or later.',
  },
  {
    id: WINDOWS_INSTALL_ID,
    q: 'Windows says “Installation has failed”. What now?',
    a: `We have seen this on Windows 11, also when the installer was run as administrator. What solved it there: right-click the Setup.exe file you downloaded, choose “Troubleshoot compatibility” and follow the steps. If it is not in the menu, click “Show more options” first. Or skip the installer: download the zip version, unzip it and start Mini5Planner.exe in the folder. It uses the same settings and Pro key and tells you when a new version is out. If the installation still fails, send the installation log to torstein@anleggtech.no. It is the file SquirrelSetup.log in ${LOG_FOLDER}. Paste that path into the address bar in File Explorer to open the folder.`,
    body: (
      <>
        <p>
          We have seen this on Windows 11, also when the installer was run as administrator.
          What solved it there: right-click the Setup.exe file you downloaded, choose
          “Troubleshoot compatibility” and follow the steps. If it is not in the menu, click
          “Show more options” first.
        </p>
        <p>
          Or skip the installer:{' '}
          <a href={DOWNLOAD_WINDOWS_ZIP_URL} className={styles.inlineLink} onClick={() => { track('Nedlasting', { plattform: 'windows-zip' }); metaNedlasting('mini5planner', 'windows-zip') }}>
            download the zip version
          </a>
          , unzip it and start Mini5Planner.exe in the folder. It uses the same settings and Pro
          key and tells you when a new version is out.
        </p>
        <p>
          If the installation still fails, send the installation log to{' '}
          <a href={INSTALL_LOG_MAILTO} className={styles.inlineLink}>torstein@anleggtech.no</a>. It
          is the file SquirrelSetup.log in <code className={styles.inlineCode}>{LOG_FOLDER}</code>.
          Paste that path into the address bar in File Explorer to open the folder.
        </p>
      </>
    ),
  },
  {
    q: 'Does it work outside Norway?',
    a: 'Yes. The map (OpenStreetMap and satellite) and route planning work anywhere, and terrain following uses the global Copernicus GLO-30 elevation model (30 m) outside Norway. Address search and the power line layer only cover Norway, so elsewhere you find your site by moving the map.',
  },
  {
    q: 'Does the app send my data anywhere?',
    a: 'No. Your plans and photos stay on your computer. The app downloads maps, addresses, elevation data and power lines, and checks for updates. The license key is activated online once; after that, Pro also works offline.',
  },
  {
    q: 'Who makes it?',
    a: 'AnleggTech AS in Bjørnafjorden, Norway. We build software for the construction industry, fly drones ourselves and process the photos in our own software, Kubatur.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'Mini5Planner',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS 11 or later, Windows 10 or later (64-bit)',
      softwareVersion: M5P_VERSION,
      releaseNotes: CHANGELOG_URL,
      inLanguage: 'en',
      url: `${BASE_URL}${EN_PATH}`,
      downloadUrl: RELEASES_URL,
      description:
        'Free Mac and Windows app that creates grid mapping missions for DJI Fly, built around the DJI Mini 5 Pro, with export for DJI Pilot 2, PX4 and ArduPilot. Pro adds terrain following and battery split as a one-time purchase.',
      offers: [
        { '@type': 'Offer', name: 'Mini5Planner', price: '0', priceCurrency: 'USD' },
        ...[
          ['19', 'USD'],
          ['19', 'EUR'],
          ['17', 'GBP'],
          ['199', 'NOK'],
        ].map(([price, priceCurrency]) => ({
          '@type': 'Offer',
          name: 'Mini5Planner Pro',
          description: PRO_DESCRIPTION,
          price,
          priceCurrency,
          url: `${BASE_URL}${EN_PATH}#pro`,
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

const useCases = [
  {
    title: 'Grid missions for photogrammetry',
    tagline: 'The right overlap without doing the math',
    description:
      'Mini5Planner works out line spacing and photo interval from your drone’s camera and the altitude you choose. You set front and side overlap yourself, for example 80% and 70%.',
    points: [
      'GSD and footprint update as you adjust',
      'Single grid or double grid (crosshatch)',
      'Gimbal straight down (−90°) or oblique (−70° or −45°), for example for facades',
    ],
  },
  {
    title: 'Mission templates',
    tagline: 'Small site, excavation, gravel pit, facade, road corridor',
    description:
      'Five ready-made templates for typical construction and survey jobs. Pick one and adjust it if you like.',
    points: [
      'Altitude, overlap, speed and gimbal angle are set for each job type',
      'Excavation sites are flown as a double grid with an oblique gimbal',
      'Interface in ten languages, following your computer’s language',
    ],
  },
  {
    title: 'KMZ straight to the DJI RC 2',
    tagline: 'Built-in transfer guide',
    description:
      'Exports WPML 1.0.2 KMZ files that DJI Fly can run. A step-by-step guide in the app shows how to copy the KMZ to the DJI RC 2 over USB-C, on Windows and on Mac.',
    points: [
      'WPML 1.0.2, the same format DJI Pilot 2 uses',
      '7 DJI Fly drones and 5 DJI Enterprise drones for DJI Pilot 2',
      'Updates install automatically',
    ],
  },
  {
    title: 'PX4, ArduPilot and other drones',
    tagline: 'Custom drone and open formats',
    description:
      'Enter your drone’s camera, or read it from the photos of a previous flight. Save the route as .plan for QGroundControl or .waypoints for Mission Planner, with the camera triggered by distance along each line, or as GeoJSON and CSV for QGIS.',
    points: [
      '.plan (PX4 and ArduPilot) and .waypoints (Mission Planner)',
      'GeoJSON and CSV with every planned photo position',
      'Warns when the route has more mission items than the autopilot usually accepts',
    ],
  },
]

const freeTools = [
  {
    id: 'find-my-drone',
    title: 'Find my drone',
    description:
      'Paste the last known coordinates from DJI Fly or import a timestamped GPX flight track. See the last recorded position alongside your planned route.',
    points: [
      'Scan the QR code or share the link. Save the map image on your phone before you head out to use it offline.',
      'See when the track ends and, if the readings are clear enough, which way the drone was flying.',
      'If the drone was descending steadily over level ground, use its height above ground, descent rate and ground speed to estimate a search area.',
    ],
  },
  {
    title: 'Calibrate / check flight',
    description:
      'Choose the photo folder after the flight. The app reads the EXIF metadata in the photos and shows how the flight actually went. Photos are not changed or sent anywhere.',
    points: [
      'Actual photo interval',
      'Camera profile from the photos',
      'Front overlap for every photo pair',
      'Weak spots shown on the map',
    ],
  },
  {
    title: 'Movable takeoff point (H)',
    description:
      'Drag the H marker to where the drone actually takes off. Battery estimates and terrain following (Pro) are calculated from that point.',
    points: [
      'A takeoff point you have moved yourself stays put',
      'With terrain following, the point must be confirmed before export',
    ],
  },
]

const drones = [
  { name: 'DJI Mini 5 Pro', sensor: '1" CMOS', class: 'C0 — 249 g' },
  { name: 'DJI Mini 4 Pro', sensor: '1/1.3" CMOS', class: 'C0 — 249 g' },
  { name: 'DJI Air 3', sensor: '1/1.3" CMOS', class: 'C1' },
  { name: 'DJI Air 3S', sensor: '1" CMOS', class: 'C1' },
  { name: 'DJI Mavic 3', sensor: '4/3" CMOS', class: 'C2' },
  { name: 'DJI Mavic 3 Pro', sensor: '4/3" Hasselblad', class: 'C2' },
  { name: 'DJI Mavic 4 Pro', sensor: '4/3" CMOS, planned at 25 MP', class: 'C2' },
  { name: 'DJI Mavic 3 Enterprise', sensor: '4/3" CMOS', class: 'DJI Pilot 2' },
  { name: 'DJI Mavic 3 Multispectral', sensor: '4/3" CMOS', class: 'DJI Pilot 2' },
  { name: 'DJI Matrice 4E', sensor: '4/3" CMOS', class: 'DJI Pilot 2' },
  { name: 'DJI Matrice 4TD', sensor: '1/1.3" CMOS', class: 'DJI Pilot 2' },
  { name: 'DJI Matrice 400 + Zenmuse H30/H30T', sensor: '1/1.3" CMOS', class: 'DJI Pilot 2' },
  { name: 'Custom drone', sensor: 'Your camera', class: 'PX4, ArduPilot and others' },
]

const audiences = [
  {
    title: 'Site surveys',
    description:
      'Plan the flight over a plot. The photos can be processed into a point cloud for volume calculations.',
  },
  {
    title: 'Contractors',
    description:
      'Document excavations, fills and material pits before, during and after the work. The drone flies the route on its own while you watch from the ground.',
  },
  {
    title: 'Drone pilots',
    description:
      'Skip placing waypoints one by one in DJI Fly. Draw an area, adjust the overlap, export the KMZ to the DJI RC 2 and fly.',
  },
]

const proFeatures = [
  'Terrain following with Kartverket’s 1 m elevation model in Norway and the Copernicus GLO-30 model (30 m) everywhere else. The drone keeps the same height above the ground, also in hilly terrain. In steep terrain, keep a good margin: 30 m data can be off by 10–30 m.',
  'Battery split. Large missions are divided into legs that fit one battery each.',
  'Updates in v1.x are included.',
  'Lifetime license. No subscription.',
]

const processingDeliveries = [
  {
    title: 'Stockpile and heap volumes',
    description: 'PDF report with the volume measured against a base surface that follows the toe of the pile.',
  },
  {
    title: 'Orthophoto with property boundaries',
    description: 'GeoTIFF and JPG with boundaries from the Norwegian cadastre (Kartverket) on top. Norway only.',
  },
  {
    title: 'Point cloud (LAZ) and 3D model',
    description: 'For viewing, volumes and relative measurements.',
  },
]

const PROCESSING_MAILTO =
  'mailto:torstein@anleggtech.no?subject=' +
  encodeURIComponent('[Mini5Planner] Processing') +
  '&body=' +
  encodeURIComponent(
    'Hi,\n\nI have flown a mission with Mini5Planner and would like a quote for processing in Kubatur.\n\n' +
      'What do you need (volumes, orthophoto with property boundaries, point cloud/3D model): ___\n' +
      'Location/address: ___\n' +
      'Number of photos: ___\n\n' +
      'Best regards,\n___',
  )

const guides = [
  {
    path: GUIDE_SKIPPED_PHOTOS_PATH,
    title: 'Why your DJI Mini 5 Pro skips photos on mapping flights (and how to fix it)',
    description:
      'A 50 MP photo takes about 5 seconds to save. We planned 154 photos and got 89. Here is how to spot it and how to set the speed.',
  },
  {
    path: GUIDE_GRID_MISSION_PATH,
    title: 'How to fly a grid mapping mission with a DJI Mini 5 Pro in DJI Fly',
    description:
      'From drawing the area to checking the overlap afterwards: export a KMZ, load it on the DJI RC 2 and fly it in DJI Fly.',
  },
  {
    path: GUIDE_TERRAIN_FOLLOW_PATH,
    title: 'DJI Mini 5 Pro terrain follow mapping: constant height above ground',
    description:
      'Why GSD and overlap change when the ground rises or falls, how terrain follow sets a height for every waypoint, and what to check before flying steep terrain.',
  },
  {
    path: GUIDE_BATTERY_SPLIT_PATH,
    title: 'Split a large mapping mission across multiple batteries in DJI Fly',
    description:
      'How the mission is divided into legs that fit one battery each, one KMZ per leg, and how to load, fly and check them from one takeoff point.',
  },
  {
    path: GUIDE_LITCHI_ALTERNATIVE_PATH,
    title: 'Litchi alternative for DJI Mini 5 Pro and the DJI RC 2',
    description:
      'Third-party flight apps need a DJI SDK, and the Mini 5 Pro has none. What Litchi Hub and Dronelink can do with it, and how KMZ files for DJI Fly fill the gap.',
  },
  {
    path: GUIDE_PLANNER_COMPARISON_PATH,
    title: 'DJI grid mapping planners compared (November 2026)',
    description:
      'Seven planners that make KMZ files for DJI Fly, side by side: price, platform, grids, terrain following and the DJI RC 2.',
  },
  {
    path: GUIDE_AIR_3S_PATH,
    title: 'How to plan a mapping mission for the DJI Air 3S',
    description:
      'DJI’s camera specs, GSD and photo spacing per altitude, waypoints on the DJI RC 2, and how to measure the real photo interval after the first flight.',
  },
]

const SCREENSHOTS = [
  { file: '1-single-grid.jpg', caption: 'Single grid with live statistics. Speed drops automatically because the Mini 5 Pro camera needs 5.2 s per 50 MP photo.', alt: 'Mini5Planner single grid mission over a building plot with GSD, photo count and flight time' },
  { file: '2-double-grid-excavation.jpg', caption: 'Double grid (crosshatch) with the Excavation site template: 50 m, 85/75 % overlap, oblique gimbal for 3D.', alt: 'Mini5Planner double grid crosshatch mission with the Excavation site template' },
  { file: '3-gravel-pit-battery-split.jpg', caption: 'Gravel pit template over a large area. The app shows the mission needs about two batteries and can split it (Pro).', alt: 'Mini5Planner gravel pit template over a large area with a battery split warning' },
  { file: '4-building-facade.jpg', caption: 'Building facade template: low altitude and a 45° gimbal around a house.', alt: 'Mini5Planner building facade template around a house' },
  { file: '5-road-corridor.jpg', caption: 'Road corridor template: a narrow strip along a road, flown as a single line.', alt: 'Mini5Planner road corridor template along a road' },
]

export default function Mini5plannerEn() {
  return (
    <>
      <Seo
        title="Mini5Planner – DJI Mini 5 Pro mapping and grid missions for DJI Fly"
        description="Free drone mapping planner for Mac and Windows. Draw an area and get a grid mission for DJI Fly, DJI Pilot 2, PX4 or ArduPilot. Built for the DJI Mini 5 Pro."
        path={EN_PATH}
        lang="en"
        alternates={LANDING_ALTERNATES}
        jsonLd={jsonLd}
        image={M5P_IMAGE_EN}
      />
      <Navbar lang="en" />
      <main className={styles.main}>

        <section id="download" className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={`${styles.backRow} ${styles.backRowSplit}`}>
              <span className={own.maker}>By AnleggTech AS, Norway</span>
              <LangSwitch current="en" />
            </div>
            <span className={styles.tag}>DJI Mini 5 Pro mapping</span>
            <h1 className={styles.title}>
              Draw the area. <span className={styles.accent}>Fly the grid in DJI Fly.</span>
            </h1>
            <p className={styles.subtitle}>
              Mini5Planner is a free drone mapping planner for Mac and Windows, built
              around the DJI Mini 5 Pro. Draw an area on the map and pick a template, and it
              creates a KMZ grid mission that you load on your remote controller and fly as a
              waypoint mission in DJI Fly. It also saves routes for DJI Pilot 2, PX4 and
              ArduPilot.
            </p>
            <div className={`${styles.heroCtas} ${styles.downloadCtas}`}>
              <div className={styles.downloadOption}>
                <a href={DOWNLOAD_MAC_URL} className={styles.ctaPrimary} onClick={() => { track('Nedlasting', { plattform: 'mac' }); metaNedlasting('mini5planner', 'mac') }}>
                  Download free for Mac
                  <Arrow />
                </a>
                <p className={styles.downloadNote}>Apple-notarized DMG, {M5P_SIZE_MB.mac} MB. macOS 11 or later, Apple silicon or Intel.</p>
              </div>
              <div className={styles.downloadOption}>
                <a href={DOWNLOAD_WINDOWS_URL} className={styles.ctaPrimary} onClick={() => { track('Nedlasting', { plattform: 'windows' }); metaNedlasting('mini5planner', 'windows') }}>
                  Download free for Windows
                  <Arrow />
                </a>
                <p className={styles.downloadNote}>
                  Installer, {M5P_SIZE_MB.windows} MB. Windows 10 or later, 64-bit.
                  Digitally signed by Anleggtech AS. If it says “Installation has failed”,{' '}
                  <a href={`#${WINDOWS_INSTALL_ID}`} className={styles.inlineLink}>here is what to do</a>.
                </p>
              </div>
              <a href="#pro" className={styles.ctaSecondary}>
                See Mini5Planner Pro
              </a>
            </div>
            <Mini5plannerDemo language="en" />
            <p className={styles.heroSubnote}>
              Version {M5P_VERSION}, released {formatDate(M5P_RELEASE_DATE, 'en')}.{' '}
              The free app includes <a href="#find-my-drone">Find my drone</a>.{' '}
              <a href={CHANGELOG_URL} target="_blank" rel="noopener noreferrer">Release notes</a>. The installers are also on{' '}
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('GitHub', { sprak: 'en' })}>GitHub</a>.
            </p>
            <figure className={media.demo}>
              <DemoVideo
                src="/videos/mini5planner-demo.mp4"
                poster="/images/mini5planner/1-single-grid.jpg"
                label="Mini5Planner demo: drawing an area, switching to a double grid, picking the Excavation site template and opening the transfer guide"
              />
              <figcaption>Draw the area, pick a mission type or template, then copy the KMZ to the DJI RC 2.</figcaption>
            </figure>
            <Mini5plannerWorkflow language="en" />
          </div>
        </section>

        <section id="features" className={styles.product}>
          <div className={`container ${styles.productInner}`}>

            <div className={styles.productHeader}>
              <span className={styles.productLabel}>How it works</span>
              <h2 className={styles.productHeading}>
                Draw area → export KMZ → fly
              </h2>
              <p className={styles.productLead}>
                DJI Fly has waypoints, but no grid generator and no overlap calculator, so
                every point has to be placed by hand. Mini5Planner builds the grid for you.
                After the flight, check the photos against the plan in Mini5Planner.
                For an orthophoto, point cloud or 3D model, process the photos in software
                such as WebODM or send them to us.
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
              <h2 className={styles.audienceHeading}>Speed set by the camera, not just the map</h2>
              <p className={styles.audienceLead}>
                On the Mini 5 Pro, a 50 MP photo takes about 5 seconds to save. If a route
                asks for photos faster than that, the drone skips shots without any warning
                and the overlap collapses. On our first mapping flight, 154 planned photos
                became 89. Mini5Planner caps the mission speed so the camera keeps up, and
                tells you when it has lowered the speed.
              </p>
              <ul className={`${styles.useCasePoints} ${own.blockList}`}>
                <li>
                  <Check />
                  Measured on the Mini 5 Pro (5.2 s per 50 MP photo). The Air 3S profile
                  uses the same 5.2 s because it has a 50 MP camera of the same size, but
                  that has not been measured. The other DJI Fly profiles use an estimated
                  2 s, and the Enterprise profiles 0.5 to 2 s.
                </li>
                <li>
                  <Check />
                  After the change, two flights over the same site delivered 105 of 105
                  photos each, with 84% measured front overlap.
                </li>
              </ul>
              <Link to={GUIDE_SKIPPED_PHOTOS_PATH} className={own.textLink}>
                Read why the Mini 5 Pro skips photos <Arrow />
              </Link>
            </div>

            <div className={styles.audienceBlock}>
              <h2 className={styles.audienceHeading}>Tools included in the free version</h2>
              <div className={styles.useCases}>
                {freeTools.map((f) => (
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

            <div id="drones" className={styles.audienceBlock}>
              <h2 className={styles.audienceHeading}>Supported drones</h2>
              <p className={styles.audienceLead}>
                Seven DJI Fly drones, five DJI Enterprise drones and a custom drone for PX4,
                ArduPilot and anything else, all free. The app knows each drone’s camera and
                maximum speed and calculates GSD and footprint. Speed is set by how fast the camera saves
                photos. So far that has only been measured on the Mini 5 Pro; the other
                profiles are estimates until you calibrate them from your own photos.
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
              <h2 className={styles.audienceHeading}>Who is it for?</h2>
              <p className={styles.audienceLead}>
                For anyone who wants to plan photogrammetry flights without learning heavy
                tools like UgCS or paying for a subscription.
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
              <h2 className={styles.howHeading}>Getting started</h2>
              <ol className={styles.howList}>
                <li>
                  <span className={styles.howStep}>1</span>
                  <div>
                    <strong>Download the app</strong>
                    <p>Choose Mac or Windows at the top of the page. The app is free.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Draw an area and export</strong>
                    <p>Pick a template (Small site, Excavation site, Gravel pit, Building facade, Road corridor) or set the values yourself. Save the KMZ.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Transfer to the DJI RC 2</strong>
                    <p>The built-in guide shows how to copy the KMZ over USB-C. Then fly the mission in DJI Fly.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>4</span>
                  <div>
                    <strong>Process the photos</strong>
                    <p>Stitch them in photogrammetry software such as WebODM, or send them to us for <a href="#processing" className={own.inline}>processing</a>. The full walkthrough is in the <Link to={GUIDE_GRID_MISSION_PATH} className={own.inline}>grid mission guide</Link>.</p>
                  </div>
                </li>
              </ol>
            </div>

          </div>
        </section>

        <section id="screenshots" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Screenshots</span>
              <h2 className={styles.productHeading}>One app, five kinds of missions</h2>
            </div>
            <div className={media.gallery}>
              {SCREENSHOTS.map((shot) => (
                <figure key={shot.file} className={media.shot}>
                  <a href={`/images/mini5planner/${shot.file}`} target="_blank" rel="noopener noreferrer">
                    <img src={`/images/mini5planner/${shot.file}`} alt={shot.alt} width={1400} height={872} loading="lazy" />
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
              <span className={styles.productLabel}>Mini5Planner Pro</span>
              <h2 className={styles.productHeading}>Pro: terrain following and battery split</h2>
              <p className={styles.productLead}>
                Find my drone is included in the free version. Pro is for flying hilly terrain or large
                areas. You pay once.
              </p>
            </div>

            <div className={styles.proGrid}>
              <article className={styles.useCase}>
                <h3 className={styles.useCaseTitle}>What you get with Pro</h3>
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
                  <span className={styles.proAmount}>$19 / €19 / £17</span> – one computer, one-time purchase, tax included
                </p>
                <p className={styles.proPriceSmall}>In Norway: 199 NOK. Checkout picks the currency for your country.</p>
                <a href={BUY_PRO_URL} className={styles.ctaPrimary} target="_blank" rel="nofollow noopener noreferrer" onClick={() => { track('Kjøp Pro'); metaKjop('mini5planner') }}>
                  Buy Pro
                  <Arrow />
                </a>
                <a href={BUY_TEAM_PRO_URL} className={styles.ctaSecondary} target="_blank" rel="nofollow noopener noreferrer" onClick={() => track('View team licenses')}>
                  Team licenses for 5, 10 or 25 computers
                </a>
                <p className={styles.proNote}>
                  Payment is handled by Stripe (Link), which also takes care of VAT and
                  sales tax.
                </p>
                <Trygghet lang="en" produkt="mini5planner" />
              </div>
            </div>

            <div className={styles.howBlock}>
              <h2 className={styles.howHeading}>How to activate</h2>
              <ol className={styles.howList}>
                <li>
                  <span className={styles.howStep}>1</span>
                  <div>
                    <strong>Buy Pro</strong>
                    <p>Click “Buy Pro” and pay. Your license key is shown on screen afterwards and sent to you by email.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>2</span>
                  <div>
                    <strong>Open Settings</strong>
                    <p>Start Mini5Planner and click Settings (the gear at the top of the side panel) → Pro license.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.howStep}>3</span>
                  <div>
                    <strong>Paste the key</strong>
                    <p>Copy the key (or the whole email) and click “Paste”. The app finds the key and activates Pro right away. The “Activate in Mini5Planner” button on the receipt page does the same. The computer needs to be online to activate; after that Pro works offline. A license covers one computer, and “Remove license” moves it to another. Team licenses cover 5, 10 or 25 computers.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="processing" className={styles.cta}>
          <div className={`container ${styles.ctaInner}`}>
            <h2 className={styles.ctaHeading}>Need volumes or a map afterwards?</h2>
            <p className={styles.ctaLead}>
              Send us the photos from your flight and we process them in Kubatur, our own
              software for volume calculations. You don’t need your own server or a
              photogrammetry license.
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
              Without ground control points, the volume is normally within about ±2%
              when you fly a double grid plus oblique passes. Property boundaries are
              indicative and do not replace a land survey. The point cloud is not suitable
              for setting out.
            </p>
            <p className={styles.ctaLead}>Priced by scope. You get a quote by email.</p>
            <a href={PROCESSING_MAILTO} className={styles.ctaButton} onClick={() => track('Få tilbud', { sprak: 'en' })}>
              Get a quote
              <Arrow />
            </a>
          </div>
        </section>

        <section id="guides" className={styles.product}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>Guides</span>
              <h2 className={styles.productHeading}>Mapping with the Mini 5 Pro and other DJI Fly drones</h2>
              <p className={styles.productLead}>
                What we learned flying mapping missions with the Mini 5 Pro, and how the tools
                compare. Useful whichever planner you use.
              </p>
            </div>
            <div className={styles.audienceGrid}>
              {guides.map((g) => (
                <Link key={g.path} to={g.path} className={`${styles.audienceCard} ${own.guideCard}`}>
                  <h3 className={styles.audienceCardTitle}>{g.title}</h3>
                  <p className={styles.audienceCardDesc}>{g.description}</p>
                  <span className={own.textLink}>
                    Read the guide <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className={`${styles.product} ${own.faqSection}`}>
          <div className={`container ${styles.productInner}`}>
            <div className={styles.productHeader}>
              <span className={styles.productLabel}>FAQ</span>
              <h2 className={styles.productHeading}>Questions before you download</h2>
            </div>

            <div className={styles.howBlock}>
              <ol className={styles.howList}>
                {faq.map((f) => (
                  <li key={f.q} id={f.id} className={f.id ? styles.faqAnchor : undefined}>
                    <span className={styles.howStep}>?</span>
                    <div>
                      <h3 className={own.faqQuestion}>{f.q}</h3>
                      {f.body ?? <p>{f.a}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <p className={styles.trademark}>Mini5Planner is an independent product by AnleggTech AS. It is not affiliated with, endorsed by or sponsored by DJI. DJI, DJI Fly, DJI Mini and Mavic are trademarks of SZ DJI Technology Co., Ltd.</p>
      </main>
      <Footer lang="en" />
    </>
  )
}
