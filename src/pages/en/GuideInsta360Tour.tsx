import { Link } from 'react-router-dom'
import GuideLayout from './GuideLayout'
import Ext from './ExternalLink'
import {
  SV_EN_PATH,
  SV_GUIDE_COMPARISON_PATH,
  SV_GUIDE_INSTA360_PATH,
  SV_GUIDE_PHONE_PATH,
  SV_GUIDES,
  svRelated,
} from '../../lib/siteview360'
import styles from './Guide.module.css'

const READ = '28 November 2026'
const GPS_X5 = 'https://onlinemanual.insta360.com/x5/en-us/operating_tutorials/clips/gps'
const GPS_X4 = 'https://onlinemanual.insta360.com/x4/en-us/operating_tutorials/clips/gps'
const STUDIO_VR =
  'https://onlinemanual.insta360.com/studio/en-us/operation-guide/file-management/instructions-for-vr-panoramic-video-editing-and-export'
const STUDIO_EXPORT = 'https://onlinemanual.insta360.com/studio/en-us/operation-guide/file-management/file-export-instructions'
const STUDIO_REQUIREMENTS =
  'https://onlinemanual.insta360.com/studio/en-us/operation-guide/compatibility/compatibility-and-configuration-requirements'
const X_SPECS = 'https://onlinemanual.insta360.com/x5/en-us/specs/shooting-specs'
const VISTA = 'https://www.3dvista.com/en/products/virtualtour'

export default function GuideInsta360Tour() {
  return (
    <GuideLayout
      product="siteview360"
      path={SV_GUIDE_INSTA360_PATH}
      title={SV_GUIDES.insta360.title}
      description="Record a site walk with an Insta360 X5 or X4, export a 2:1 360 MP4 and a GPX track from Insta360 Studio, and make a tour you click through on your own computer. One-time price."
      datePublished="2026-11-28"
      dateModified="2026-11-29"
      related={svRelated('phone', 'documentSite', 'openspaceAlt', 'comparison')}
      lead={
        <>
          <p>
            An Insta360 X5 or X4 records the whole site around you in one walk. What most
            people want next is a tour they can click through, like Street View, without
            paying a monthly fee for a tour platform.
          </p>
          <p>
            This guide shows how we do it: record the walk with GPS from the Insta360 app,
            export a 360 MP4 and a GPX track from Insta360 Studio, and turn them into a tour in{' '}
            <Link to={SV_EN_PATH}>SiteView360</Link>, a desktop app for Mac and Windows. The tour
            stays on your computer. There is no account and no subscription; Pro is a one-time
            purchase, and new users get 14 days of Pro free.
          </p>
        </>
      }
    >
      <h2>What you need</h2>
      <ul>
        <li>
          An Insta360 X5 or X4. Insta360’s manual pages linked below cover the whole X
          series, so the steps should be the same for the other X cameras. We recorded our
          own tours with an X4 and have not tested an X5 recording yet. SiteView360 reads the
          exported video file, not the camera.
        </li>
        <li>The Insta360 app on your phone, if you want GPS (step 1).</li>
        <li>
          Insta360 Studio on your computer. Insta360 lists Windows 10 / 11 and macOS 13 or
          later on its{' '}
          <Ext href={STUDIO_REQUIREMENTS}>requirements page</Ext>.
        </li>
        <li>
          <Link to={SV_EN_PATH}>SiteView360</Link> on a Mac with macOS 13 or later, or a 64-bit
          Windows 10 or 11 PC.
        </li>
      </ul>

      <h2>Step 1: Turn on GPS in the Insta360 app</h2>
      <p>
        The camera cannot place itself on a map. Insta360’s{' '}
        <Ext href={GPS_X5}>GPS page for the X series</Ext> says: “Since the camera itself does
        not have a GPS module, it does not support capturing media with location information
        directly”. When you control the camera from the app, it records the location of the
        phone instead.
      </p>
      <ol>
        <li>Connect the camera to the Insta360 app.</li>
        <li>
          Insta360’s instruction is to “Enable the GPS switch on the Shooting page in the app
          before shooting”.
        </li>
        <li>
          Keep the phone with you during the walk. Insta360 recommends “placing the control
          device next to the camera” if you need accurate GPS data.
        </li>
      </ol>
      <p>
        Insta360 also lists a compatible GPS remote as another way to record the location.
        Without GPS, you still get a tour, but the images are not placed on a map.
      </p>

      <h2>Step 2: Record the walk</h2>
      <ul>
        <li>
          Put the camera on a pole above your head. It then sees over fences and cars, and
          SiteView360’s round patch straight below the camera hides the pole and you. The
          patch is on by default and comes in three sizes; the medium one is meant for a pole
          above your head. If you hold the camera in front of you, the patch hides very little.
        </li>
        <li>
          Walk at a steady pace. SiteView360 takes out one image every 5 seconds unless you
          choose otherwise, so at about one metre per second you get an image roughly every
          5 metres.
        </li>
        <li>
          Walk a loop or cross your own path where the site allows it. With a GPS track,
          SiteView360 adds arrows to nearby images in other directions, so the tour gets
          junctions instead of only forward and back.
        </li>
        <li>
          Tell the people on site that you are recording. SiteView360 does not blur faces or
          detect people.
        </li>
      </ul>

      <h2>Step 3: Export a 360 MP4 and a GPX file from Insta360 Studio</h2>
      <p>
        The camera saves raw .insv files. SiteView360 does not read them; it tells you to
        export the video first. It needs a stitched, full 360 video in MP4 where the width is
        twice the height (2:1). Insta360’s{' '}
        <Ext href={X_SPECS}>spec page</Ext> lists 8K 360 video as 7680 × 3840, which is 2:1.
      </p>
      <ol>
        <li>Import the clip into Insta360 Studio.</li>
        <li>
          Export it as a 360 video, not a reframed flat video. Insta360’s guide to{' '}
          <Ext href={STUDIO_VR}>exporting VR 360 videos</Ext> says to “set the ‘Aspect Ratio’ to
          2:1 (360° Panorama)” on the Project page (Studio v5.6.1 or later) and then click
          Export. You can also right-click the clip and choose Export, as described in{' '}
          <Ext href={STUDIO_EXPORT}>Insta360 Studio: File Export</Ext>.
        </li>
        <li>Choose MP4 as the format.</li>
        <li>
          For the GPS track, Insta360’s{' '}
          <Ext href={GPS_X4}>GPS page</Ext> describes exporting “via Insta360 Studio with the
          ‘Export GPX File’ option checked”: “The exported video itself contains no GPS data,
          but a separate GPX file containing all the GPS data is generated.”
        </li>
        <li>
          Keep the file name Studio gives the video, for example
          VID_20261113_102728_00_002.mp4. SiteView360 reads the recording time from it to line
          the images up with the GPS track.
        </li>
      </ol>
      <p>
        Our X4 test walk exported as a 7680 × 3840 MP4, 62 seconds long, with a GPX file
        made by Insta360 Studio. If SiteView360 says “This is ordinary video, not 360”, the
        export was not 2:1. Export it again as a 360 video.
      </p>

      <h2>Step 4: Make the tour in SiteView360</h2>
      <ol>
        <li>Open SiteView360, create a project for the site and open it.</li>
        <li>Click <strong>New tour</strong>.</li>
        <li>Drag the MP4 and the GPX file into the window, or use the file pickers.</li>
        <li>
          Set <strong>Seconds between images</strong>. The default is 5, and you can choose
          from 0.5 to 60.
        </li>
        <li>Click <strong>Create tour</strong>.</li>
      </ol>
      <figure className={styles.figure}>
        <img
          src="/images/siteview360/upload.png"
          alt="SiteView360 new tour form with fields for tour name, 360 video, GPX track, seconds between images and image quality"
          width={1400}
          height={868}
          loading="lazy"
        />
        <figcaption>New tour: the exported MP4, the GPX file and the seconds between images.</figcaption>
      </figure>
      <p>
        SiteView360 saves each image as WebP, up to 8192 pixels wide, plus a 4096-pixel copy
        for phones, and places it on the map from the GPS track. Our 62-second X4 walk became
        13 images in 100 seconds on a Mac Studio. The time depends on the video and the
        computer.
      </p>
      <p>
        If the time in the file name does not match the GPS track, SiteView360 places the
        images as if the video and the track started together and tells you to check the
        map. You can then set a <strong>Time adjustment</strong> in seconds and make the tour
        again.
      </p>

      <h2>Step 5: Walk through the tour</h2>
      <p>
        Drag to look around. Click an arrow in the image to move. Arrows to the next and
        previous image are always there; with a GPS track you also get arrows to nearby
        images in other directions, and a double-click in the image goes to the image nearest
        the direction you clicked. The minimap shows the route and where you are, and{' '}
        <strong>Note</strong> pins a note to a point in the image.
      </p>
      <figure className={styles.figure}>
        <img
          src="/images/siteview360/viewer.webp"
          alt="SiteView360 tour viewer with an arrow to the next image, a minimap with the route, a Note button, a compass and a timeline"
          width={1400}
          height={868}
          loading="lazy"
        />
        <figcaption>A tour from our X4 test walk, with the minimap, the compass and the timeline.</figcaption>
      </figure>

      <h2>Step 6: Share it</h2>
      <p>
        SiteView360 does not host tours and uploads none of your footage. There is no cloud link. You
        choose one of these:
      </p>
      <ul>
        <li>
          <strong>QR code</strong> for phones on the same Wi‑Fi as your computer.
        </li>
        <li>
          <strong>HTML export</strong>: a folder with the whole tour. Put it on your own
          website or any static web host, and send that link. It loads nothing from the
          internet except map tiles from OpenStreetMap. The{' '}
          <Link to={`${SV_EN_PATH}#demo`}>demo tour</Link> is such an export.
        </li>
        <li>
          <strong>PDF report</strong> for the project file.
        </li>
      </ul>

      <h2>What it costs</h2>
      <ul>
        <li>
          New users get 14 days of Pro free. The trial starts the first time you open
          SiteView360 and needs no key, card or account.
        </li>
        <li>
          After that, the free edition makes one tour with up to 60 images, about five minutes
          of walking at 5 seconds between images. Shared tours and exports are marked “Made
          with SiteView360”.
        </li>
        <li>
          Pro is €89 / $99 / £79 (990 NOK in Norway), tax included, paid once: unlimited tours
          and images, before/after comparison, your company name and logo on shared tours,
          exports and reports, and your logo on the patch below the camera.
        </li>
      </ul>

      <h2>Other ways to do it without a subscription</h2>
      <p>
        SiteView360 is built for one job: a walk filmed as video, turned into a tour of a
        site. If you want designed tours from 360 photos, with hotspots, menus and floor
        plans, look at tour builders instead. One example sold without a subscription is
        3DVista Virtual Tour Pro. Its{' '}
        <Ext href={VISTA}>product page</Ext> says “ONE TIME FEE. UNLIMITED TOURS FOREVER”, showed
        $399, and lists “1 year of free Upgrades included (optional afterwards)”. Its hosting
        is optional, and the page says “You can always upload your tours to your own or
        external servers”. The page describes building tours from panoramas and adding 360
        videos as content; turning a video walk into a sequence of images is not stated
        there.
      </p>
      <p>
        Hosted platforms with monthly or yearly plans, such as Kuula, CloudPano and
        Matterport, are in our{' '}
        <Link to={SV_GUIDE_COMPARISON_PATH}>comparison of site documentation tools</Link>. No
        360 camera? See{' '}
        <Link to={SV_GUIDE_PHONE_PATH}>how to make a tour from phone video</Link>.
      </p>
      <p className={styles.sourceNote}>
        Insta360 and 3DVista quotes are from their own pages, read {READ}. Menu names can
        change between versions of Insta360 Studio and the Insta360 app.
      </p>
    </GuideLayout>
  )
}
