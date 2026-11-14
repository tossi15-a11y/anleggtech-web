import { Link } from 'react-router-dom'
import GuideLayout from './GuideLayout'
import Ext from './ExternalLink'
import {
  SV_EN_PATH,
  SV_GUIDE_DOCUMENT_SITE_PATH,
  SV_GUIDE_INSTA360_PATH,
  SV_GUIDE_PHONE_PATH,
  SV_GUIDES,
  svRelated,
} from '../../lib/siteview360'
import styles from './Guide.module.css'

const READ = '28 November 2026'
const OSMAND_TRIP = 'https://osmand.net/docs/user/plugins/trip-recording'

const differences = [
  { what: 'Look around at each stop', phone: 'No. You see what the phone was pointed at', camera: 'Yes, in every direction' },
  {
    what: 'Arrows in the image',
    phone: 'Forward. Back with the Previous button or the arrow keys',
    camera: 'Forward and back, and with a GPS track also to nearby images in other directions',
  },
  { what: 'Images on the map', phone: 'With a GPX track', camera: 'With a GPX track' },
  { what: 'Patch that hides the person recording', phone: 'No', camera: 'Yes' },
  { what: 'Notes, QR code and HTML export', phone: 'Yes', camera: 'Yes' },
]

export default function GuidePhoneVideoTour() {
  return (
    <GuideLayout
      product="siteview360"
      path={SV_GUIDE_PHONE_PATH}
      title={SV_GUIDES.phone.title}
      description="Film a site walk with an ordinary phone, record a GPS track if you want the images on a map, and turn the video into a tour you step through on your own computer."
      datePublished="2026-11-28"
      dateModified="2026-11-29"
      related={svRelated('insta360', 'documentSite', 'openspaceAlt', 'comparison')}
      lead={
        <>
          <p>
            You don’t need a 360 camera to get a walk-through record of a site. A video
            filmed with your phone while you walk can become a tour you step through, image
            by image, with each image on a map if you also record a GPS track.
          </p>
          <p>
            This guide shows how with <Link to={SV_EN_PATH}>SiteView360</Link>, a desktop app
            for Mac and Windows that takes ordinary phone video from version 1.3.0. It also
            says plainly what you lose compared with a 360 camera, so you can decide whether
            the phone is enough for the job.
          </p>
        </>
      }
    >
      <h2>Phone or 360 camera: what changes</h2>
      <p>
        A phone records only what it is pointed at. SiteView360 shows each image as a flat
        view in the same viewer it uses for 360 images, so you step along the route but
        can’t turn around at a stop.
      </p>
      <div className={styles.tableWrap}>
        <table className={styles.stackTable}>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">Phone video</th>
              <th scope="col">360 camera</th>
            </tr>
          </thead>
          <tbody>
            {differences.map((d) => (
              <tr key={d.what}>
                <th scope="row">{d.what}</th>
                <td data-label="Phone video">{d.phone}</td>
                <td data-label="360 camera">{d.camera}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        The phone is enough when you want to show a route: along a road, a trench, a
        fence line or a façade, or through a building where you walk one way. If you need to
        see everything around each point, for example the condition of all four walls of a
        room, use a 360 camera. The steps for that are in{' '}
        <Link to={SV_GUIDE_INSTA360_PATH}>How to turn Insta360 X5 or X4 video into a virtual tour</Link>.
      </p>

      <h2>What you need</h2>
      <ul>
        <li>A phone that records video. SiteView360 takes .mp4, .mov and .m4v files.</li>
        <li>
          Optional: an app that records a GPS track and saves it as a GPX file, if you want
          the images on a map.
        </li>
        <li>
          <Link to={SV_EN_PATH}>SiteView360</Link> on a Mac with macOS 13 or later, or a 64-bit
          Windows 10 or 11 PC. New users get 14 days of Pro free; after that, the free
          edition makes one tour with up to 60 images.
        </li>
      </ul>

      <h2>Step 1: Set up the phone</h2>
      <ul>
        <li>
          Use the main camera (1x). SiteView360 can’t tell which lens was used, and assumes a
          view of 66° along the long side of the image. Video from the ultra-wide lens (0.5x)
          works, but is shown with a narrower view than it was filmed with.
        </li>
        <li>
          Upright or sideways both work. SiteView360 reads the rotation from the video file.
        </li>
        <li>
          4K gives sharper images than HD, but bigger files. 24 seconds of 4K from our phone
          was 177 MB.
        </li>
      </ul>

      <h2>Step 2: Start a GPS track (optional)</h2>
      <p>
        SiteView360 places the images on the map from a GPX track, matched by time. Use any
        app that records a track and can save it as GPX. As one example, OsmAnd’s{' '}
        <Ext href={OSMAND_TRIP}>Trip Recording plugin</Ext>, documented for Android and iOS,
        “captures your journey in a structured GPX file”. The same page warns that “iOS
        devices may sometimes temporarily suspend or stop apps from running in the
        background, which could interrupt track recording”, so check the track after your
        first walk.
      </p>
      <p>
        Start the track, then start filming. If your phone saves the location in the video
        file, SiteView360 uses it to put the project on the map even without a track, but
        the images then have no positions of their own.
      </p>

      <h2>Step 3: Film the walk</h2>
      <ul>
        <li>Point the phone the way you are walking and hold it steady at chest height.</li>
        <li>
          Walk slowly and evenly, and turn slowly at corners. SiteView360 takes out one image
          every 5 seconds unless you choose otherwise, so a quick turn between two images is
          lost.
        </li>
        <li>
          Film in good light. In our first indoor test in poor light, some images were
          blurred by movement.
        </li>
        <li>
          Tell the people on site that you are filming. SiteView360 does not blur faces or
          detect people.
        </li>
      </ul>
      <p>Stop filming, then stop the GPS track.</p>

      <h2>Step 4: Make the tour</h2>
      <ol>
        <li>Copy the video and the GPX file to your computer.</li>
        <li>Open SiteView360, create a project for the site and open it.</li>
        <li>
          Click <strong>New tour</strong> and drag in the video and the GPX file. SiteView360
          says “This is ordinary video, not 360” and makes a tour of images you step through.
        </li>
        <li>
          Set <strong>Seconds between images</strong>, from 0.5 to 60. Each phone image shows
          less than a 360 image, so fewer seconds between images, for example 2 or 3, gives a
          tour that is easier to follow. In the free edition that also means a shorter walk
          before you reach 60 images.
        </li>
        <li>Click <strong>Create tour</strong>.</li>
      </ol>
      <p>
        SiteView360 reads the recording time from the file name when it contains one, for
        example VID_20261124_101500.mp4, and uses it to match the images to the track. If
        the name has no time in it, SiteView360 assumes the video and the track started
        together. If the time in the name does not match the track, it says so and places
        the images the same way. Check the map, and if the images are off, make the tour
        again with a <strong>Time adjustment</strong> in seconds.
      </p>

      <h2>Step 5: Step through the tour and share it</h2>
      <p>
        Click the arrow in the image to go forward. Go back with the Previous button or the
        arrow keys. With a GPS track, the minimap shows the route and where you are.{' '}
        <strong>Note</strong> pins a note to a point in the image.
      </p>
      <p>SiteView360 uploads none of your video or images and has no cloud link. You share the tour as:</p>
      <ul>
        <li>a QR code for phones on the same Wi‑Fi as your computer</li>
        <li>
          an HTML folder you upload to your own website or any static web host, and send the
          link to
        </li>
        <li>a PDF report</li>
      </ul>

      <h2>Good to know</h2>
      <ul>
        <li>Tours are stored only on your computer. There is no account and no cloud copy.</li>
        <li>Phone tours only have a forward arrow in the image, even with a GPS track.</li>
        <li>
          The patch that hides the pole and the person recording is only added to 360 images.
        </li>
        <li>
          If you later want to look around at every stop, the same app, steps and sharing
          work with a 360 camera. See{' '}
          <Link to={SV_GUIDE_DOCUMENT_SITE_PATH}>How to document a construction site with a 360 camera</Link>.
        </li>
      </ul>
      <p className={styles.sourceNote}>
        OsmAnd quotes are from its own documentation, read {READ}. We have no connection with
        OsmAnd; any app that saves a GPX track works.
      </p>
    </GuideLayout>
  )
}
