import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import GuideLayout from './GuideLayout'
import Ext from './ExternalLink'
import {
  SV_EN_PATH,
  SV_GUIDE_COMPARISON_PATH,
  SV_GUIDE_INSTA360_PATH,
  SV_GUIDE_OPENSPACE_ALT_PATH,
  SV_GUIDE_PHONE_PATH,
  SV_GUIDES,
  svRelated,
} from '../../lib/siteview360'
import styles from './Guide.module.css'

const READ = '28 November 2026'

type Source = { label: string; url: string; quote?: string }

type Tool = {
  name: string
  price: ReactNode
  trial: string
  runs: string
  capture: string
  placement: string
  sharing: string
  offline: string
  sources: Source[]
}

const tools: Tool[] = [
  {
    name: 'OpenSpace',
    price:
      'Not published. Annual subscription priced on your annual construction volume, Core or Enterprise tier. “Our annual subscriptions work for one project or many.”',
    trial: 'Free trial not stated. You can ask for a pilot of Core',
    runs: 'Online platform with a mobile app for iOS and Android',
    capture:
      '360 camera and the app: “A 360° video walk is recorded at two frames per second.” Also 360 photo stills, LiDAR iPhone or iPad, smartphones, drones and laser scanners',
    placement: 'Automatic, on floor plans you upload: “Our Spatial AI engine timestamps and maps images to your floor plans.”',
    sharing: 'Links, JPGs or PDF reports, “even stakeholders without an OpenSpace account”',
    offline: 'Offline deliverable: a zip of the project, viewable “without cloud storage or a login”',
    sources: [
      {
        label: 'Pricing',
        url: 'https://www.openspace.ai/pricing/',
        quote: 'OpenSpace pricing is based on your annual construction volume (ACV) and the subscription tier you choose—Core or Enterprise.',
      },
      { label: 'Capture', url: 'https://www.openspace.ai/products/capture/' },
      { label: 'Home page (integrations)', url: 'https://www.openspace.ai/' },
    ],
  },
  {
    name: 'FARO Sphere XG (formerly HoloBuilder)',
    price:
      'Not published. Project, Enterprise and Point Cloud Management packages, “customizable based on your needs”',
    trial: '21-day free trial, started with a form',
    runs: 'Cloud platform, JobWalk app for Android and iOS',
    capture:
      '360 camera with the JobWalk app; the camera list includes Insta360 X6, X5, X4 Air, X4 and X3. VideoMode on supported devices. Laser scanners',
    placement: 'On your floor plan. In JobWalk you “determine your position on the floor plan and start capturing”',
    sharing: 'Projects can be shared via link: “No Sphere XG account is required to view the project.”',
    offline: 'The JobWalk app can set up a project offline and sync it to the cloud later. Downloading an online project needs internet first',
    sources: [
      {
        label: 'Pricing',
        url: 'https://www.holobuilder.com/pricing/',
        quote: 'Our subscription packages are customizable based on your needs, factoring in the size, duration, and specific requirements of your project(s).',
      },
      { label: 'Free trial', url: 'https://www.holobuilder.com/free-trial/', quote: 'This 21-day free trial enables you to:' },
      { label: 'Sphere XG', url: 'https://www.holobuilder.com/' },
      { label: 'Data capture', url: 'https://www.holobuilder.com/data-capture/' },
      { label: 'Compatible 360° cameras', url: 'https://help.holobuilder.com/en/articles/2460423-compatible-360-cameras-for-the-jobwalk-app' },
      {
        label: 'JobWalk app',
        url: 'https://help.holobuilder.com/en/articles/2541841-create-or-edit-a-project-with-the-jobwalk-app',
      },
      { label: 'Private or public projects', url: 'https://help.holobuilder.com/en/articles/10175667-make-projects-private-or-public' },
    ],
  },
  {
    name: 'DroneDeploy Ground',
    price: 'Not published: “Get a custom quote”',
    trial: '“Every new user gets a 14-day free trial – no credit card required.” Whether it covers Ground is not stated',
    runs: 'DroneDeploy platform with the DroneDeploy Ground mobile app',
    capture: '360 camera and the app. “DroneDeploy Ground accepts .INSV and .MP4 video files from a wide range of 360 cameras.”',
    placement: 'Automatic: “mapped to their location on your drawings or maps”',
    sharing: 'Shareable links; owners and trade partners can view, comment or export “without needing a full seat”',
    offline: 'Not stated',
    sources: [
      { label: 'Pricing', url: 'https://dronedeploy.com/pricing' },
      { label: '360 virtual walkthrough', url: 'https://www.dronedeploy.com/product/360-virtual-walkthrough' },
    ],
  },
  {
    name: 'SiteView360 (ours)',
    price: (
      <>
        Free for one tour at a time, up to 60 images.{' '}
        <Link to={SV_EN_PATH + '#pro'}>See the one-time Pro price</Link>.
      </>
    ),
    trial: 'One 14-day Pro trial per computer from first online use. No key, card or account',
    runs: 'Desktop app for Mac and Windows. Projects are stored locally',
    capture:
      'Video from a 360 camera (stitched MP4, 2:1, for example from Insta360 Studio) or ordinary video from a phone. GPX track optional',
    placement: 'On a map from the GPS track. No floor plans',
    sharing: 'Local QR sharing and basic PDF. Pro adds temporary external links, HTML export and handover packages with photo reports',
    offline: 'Work offline. Map tiles, external links, starting the trial and activating Pro require internet access',
    sources: [{ label: 'SiteView360', url: SV_EN_PATH }],
  },
]

const columns: { key: keyof Omit<Tool, 'name' | 'sources'>; label: string }[] = [
  { key: 'price', label: 'Price' },
  { key: 'trial', label: 'Trial' },
  { key: 'runs', label: 'How it runs' },
  { key: 'capture', label: 'Capture' },
  { key: 'placement', label: 'Where images are placed' },
  { key: 'sharing', label: 'Sharing' },
  { key: 'offline', label: 'Offline' },
]

export default function GuideOpenSpaceAlternative() {
  return (
    <GuideLayout
      product="siteview360"
      path={SV_GUIDE_OPENSPACE_ALT_PATH}
      title={SV_GUIDES.openspaceAlt.title}
      description="OpenSpace, FARO Sphere XG (HoloBuilder) and DroneDeploy Ground on price, trials, capture and sharing, from their own pages, and when a one-time desktop app is enough instead."
      datePublished="2026-11-28"
      dateModified="2026-12-30"
      related={svRelated('comparison', 'insta360', 'phone', 'documentSite')}
      lead={
        <>
          <p>
            OpenSpace and HoloBuilder are project platforms: 360 walks placed on floor plans,
            compared with BIM or design data, shared with the whole project team. Neither
            publishes a price. If you are a small contractor with a few sites a
            year, the question is often simpler: is there something that gives me a
            walk-through record of the site without an annual contract?
          </p>
          <p>
            Below is what OpenSpace, FARO Sphere XG (the new name for HoloBuilder) and
            DroneDeploy Ground say on their own pages about price, trials, capture and
            sharing, read on {READ}, and where our own app, SiteView360, fits. We updated
            the SiteView360 row for version 1.3.5 in December. Where a page doesn’t say, we write
            “not stated”. That doesn’t mean the feature is missing.
          </p>
        </>
      }
    >
      <h2>Side by side</h2>
      <div className={`${styles.tableWrap} ${styles.wideTable}`}>
        <table className={styles.stackTable}>
          <thead>
            <tr>
              <th scope="col">Tool</th>
              {columns.map((c) => (
                <th key={c.key} scope="col">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tools.map((t) => (
              <tr key={t.name}>
                <th scope="row">{t.name}</th>
                {columns.map((c) => (
                  <td key={c.key} data-label={c.label}>
                    {t[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.sourceNote}>As of {READ}. Sources for each row are listed at the end of the page.</p>

      <h2>What the big platforms give you</h2>
      <p>
        OpenSpace, Sphere XG and DroneDeploy Ground place 360 images on your floor plans or
        drawings, keep every walk in one online platform and let the project team and the
        owner look at the same record. OpenSpace and DroneDeploy place the images
        automatically. All three work with BIM or 3D design data, and OpenSpace and
        DroneDeploy list connections to Procore and Autodesk. If your client or general
        contractor asks for one of these, or you need progress against the model on a
        building with floor plans, SiteView360 is not a replacement.
      </p>
      <p>
        What none of the three publishes is a price. OpenSpace prices on annual construction
        volume, Sphere XG on “the size, duration, and specific requirements of your
        project(s)”, and DroneDeploy Ground on a custom quote. For a small company that means
        a sales call before you know the cost.
      </p>

      <h2>When a one-time desktop app is enough</h2>
      <p>
        Many small jobs don’t need a platform. They need a record: how the road, the
        neighbour’s wall and the drains looked before you started, how the site looked at
        handover, and something to send the client or attach to a claim. That is the job{' '}
        <Link to={SV_EN_PATH}>SiteView360</Link> does:
      </p>
      <ul>
        <li>
          Walk the site with a 360 camera, or with your phone. The video becomes a tour you
          click through, image by image.
        </li>
        <li>
          With a GPX track, the images are placed on a map. That works well outdoors, on
          roads, plots and earthworks, where GPS works and floor plans don’t exist.
        </li>
        <li>
          Build the tour on your own computer without an account or annual contract.
          You pay once for Pro. New users can try it free for 14 days.
        </li>
        <li>
          Several tours of the same site in one project, and two tours side by side for
          before and after (both Pro).
        </li>
      </ul>

      <h2>What you give up</h2>
      <ul>
        <li>No floor plans and no indoor positioning. Indoors without GPS, a tour is a sequence of images you step through.</li>
        <li>No BIM comparison, no AI, no automatic progress tracking.</li>
        <li>
          No shared editing workspace. With Pro, a temporary link shows the whole project
          while the app is open and sharing is active. For a lasting copy, export an
          HTML tour or a handover package.
        </li>
        <li>No integrations with Procore, Autodesk or other project tools.</li>
        <li>No face blurring and no automatic detection of people.</li>
      </ul>

      <h2>Try it on your next site</h2>
      <ol>
        <li>
          Download SiteView360 for Mac or Windows from the{' '}
          <Link to={SV_EN_PATH}>SiteView360 page</Link>. The 14-day Pro trial starts the first
          time the app connects to the licence server on your computer.
        </li>
        <li>
          Record a walk. With an Insta360 camera, follow{' '}
          <Link to={SV_GUIDE_INSTA360_PATH}>How to turn Insta360 X5 or X4 video into a virtual tour</Link>.
          With a phone, follow{' '}
          <Link to={SV_GUIDE_PHONE_PATH}>How to make a virtual tour of a site from phone video</Link>.
        </li>
        <li>Make the tour and add notes. Send a basic PDF or use Pro to deliver the interactive tour and photo report together.</li>
      </ol>
      <p>
        Matterport, Kuula, CloudPano and Cupix are in our{' '}
        <Link to={SV_GUIDE_COMPARISON_PATH}>comparison of site documentation tools</Link>, read on
        24 November 2026.
      </p>

      <h2>Sources</h2>
      {tools.map((t) => (
        <p key={t.name} className={styles.sourceNote}>
          <strong>{t.name}:</strong>{' '}
          {t.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ', '}
              {s.url.startsWith('/') ? <Link to={s.url}>{s.label}</Link> : <Ext href={s.url}>{s.label}</Ext>}
              {s.quote && <> (“{s.quote}”)</>}
            </span>
          ))}
          {t.sources[0].url.startsWith('/') ? '.' : `. Read ${READ}.`}
        </p>
      ))}
      <p className={styles.sourceNote}>
        Tools change quickly. If a row is wrong or out of date, email{' '}
        <a href="mailto:torstein@anleggtech.no?subject=OpenSpace%20alternatives%20guide">torstein@anleggtech.no</a>{' '}
        and we’ll correct it.
      </p>
    </GuideLayout>
  )
}
