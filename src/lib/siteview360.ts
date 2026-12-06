export const SV_RELEASES_URL = 'https://github.com/tossi15-a11y/siteview360-releases/releases/latest'
export const SV_BUY_PRO_URL = 'https://siteview360-lisens.vercel.app/api/kjop'
// Direkte til siste ferdige .dmg eller Setup-.exe (api/siteview360-last-ned.ts)
export const SV_DOWNLOAD_MAC_URL = '/api/siteview360-last-ned?plattform=mac'
export const SV_DOWNLOAD_WINDOWS_URL = '/api/siteview360-last-ned?plattform=windows'
export const SV_VERSION = '1.3.3'

export const SV_NB_PATH = '/programvare'
export const SV_EN_PATH = '/en/siteview360'
// Eksportert tur (ca. 15 MB bilder), lastes først når brukeren ber om det
export const SV_DEMO_URL = '/demo/siteview360/sandsli/index.html'

export const SV_GUIDE_DOCUMENT_SITE_PATH = '/en/siteview360/guides/document-construction-site-360-camera'
export const SV_GUIDE_COMPARISON_PATH = '/en/siteview360/guides/360-site-documentation-tools-compared'
export const SV_GUIDE_INSTA360_PATH = '/en/siteview360/guides/insta360-x5-x4-video-to-virtual-tour'
export const SV_GUIDE_OPENSPACE_ALT_PATH = '/en/siteview360/guides/openspace-holobuilder-alternative-small-contractors'
export const SV_GUIDE_PHONE_PATH = '/en/siteview360/guides/construction-site-virtual-tour-phone-video'

export const SV_TRIAL_DAYS = 14

// Felles titler og ingresser, brukt på produktsiden og i «More guides» under hver guide
export const SV_GUIDES = {
  insta360: {
    path: SV_GUIDE_INSTA360_PATH,
    title: 'How to turn Insta360 X5 or X4 video into a virtual tour, without a subscription',
    description:
      'Record a site walk with an Insta360 X5 or X4, export the 360 video and the GPS track from Insta360 Studio, and make a tour you click through on your own computer.',
  },
  phone: {
    path: SV_GUIDE_PHONE_PATH,
    title: 'How to make a virtual tour of a site from phone video (no 360 camera)',
    description:
      'Film a site walk with an ordinary phone, add a GPS track if you want the images on a map, and turn it into a tour you step through. What works and what doesn’t.',
  },
  openspaceAlt: {
    path: SV_GUIDE_OPENSPACE_ALT_PATH,
    title: 'OpenSpace and HoloBuilder alternatives for small contractors (November 2026)',
    description:
      'What OpenSpace and HoloBuilder (FARO Sphere XG) say about price, trials and capture, and when a one-time desktop app is enough instead.',
  },
  documentSite: {
    path: SV_GUIDE_DOCUMENT_SITE_PATH,
    title: 'How to document a construction site with a 360 camera',
    description:
      'Step by step: plan the walk, record, export a stitched 2:1 MP4 and a GPX track from the camera’s app, import, add notes and share.',
  },
  comparison: {
    path: SV_GUIDE_COMPARISON_PATH,
    title: 'Street View-style site documentation tools compared (November 2026)',
    description:
      'SiteView360, OpenSpace, Matterport, Kuula, CloudPano, HoloBuilder and Cupix side by side, from each maker’s own pages.',
  },
} as const

export type SvGuideKey = keyof typeof SV_GUIDES

export function svRelated(...keys: SvGuideKey[]) {
  return keys.map((k) => ({ path: SV_GUIDES[k].path, title: SV_GUIDES[k].title }))
}

export const SV_ALTERNATES = [
  { hreflang: 'nb', path: SV_NB_PATH },
  { hreflang: 'en', path: SV_EN_PATH },
  { hreflang: 'x-default', path: SV_EN_PATH },
]

export const SV_TRADEMARK =
  'SiteView360 is an independent product by AnleggTech AS. It is not affiliated with, endorsed by or sponsored by Google, Insta360 or any other company named on this site. Google Street View, Insta360 and other product names are trademarks of their respective owners.'

export const SV_TRADEMARK_NB =
  'SiteView360 er et selvstendig produkt fra AnleggTech AS. Det har ingen tilknytning til, og er ikke godkjent eller sponset av, Google, Insta360 eller andre selskaper som nevnes på siden. Google Street View, Insta360 og andre produktnavn er varemerker som tilhører eierne.'
