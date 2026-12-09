import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import AISection from './components/AISection'
import Referanser from './components/Referanser'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import ScrollToTop from './components/ScrollToTop'
import Seo from './components/Seo'
import Privacy from './pages/Privacy'
import Vilkar from './pages/Vilkar'
import Programvare from './pages/Programvare'
import Nettsider from './pages/Nettsider'
import Notert from './pages/Notert'
import NotertTakst from './pages/NotertTakst'
import Mini5planner from './pages/Mini5planner'
import Mini5plannerEn from './pages/en/Mini5plannerEn'
import LocalizedMini5planner from './pages/LocalizedMini5planner'
import GuideSkippedPhotos from './pages/en/GuideSkippedPhotos'
import GuideGridMission from './pages/en/GuideGridMission'
import GuideLitchiAlternative from './pages/en/GuideLitchiAlternative'
import GuidePlannerComparison from './pages/en/GuidePlannerComparison'
import GuideAir3sMapping from './pages/en/GuideAir3sMapping'
import GuideTerrainFollow from './pages/en/GuideTerrainFollow'
import GuideBatterySplit from './pages/en/GuideBatterySplit'
import Siteview360En from './pages/en/Siteview360En'
import GuideDocumentSite360 from './pages/en/GuideDocumentSite360'
import GuideSiteDocumentationComparison from './pages/en/GuideSiteDocumentationComparison'
import GuideInsta360Tour from './pages/en/GuideInsta360Tour'
import GuideOpenSpaceAlternative from './pages/en/GuideOpenSpaceAlternative'
import GuidePhoneVideoTour from './pages/en/GuidePhoneVideoTour'
import NotFound from './pages/NotFound'
import {
  EN_PATH,
  GUIDE_AIR_3S_PATH,
  GUIDE_BATTERY_SPLIT_PATH,
  GUIDE_GRID_MISSION_PATH,
  GUIDE_LITCHI_ALTERNATIVE_PATH,
  GUIDE_PLANNER_COMPARISON_PATH,
  GUIDE_SKIPPED_PHOTOS_PATH,
  GUIDE_TERRAIN_FOLLOW_PATH,
} from './lib/mini5planner'
import {
  SV_EN_PATH,
  SV_GUIDE_COMPARISON_PATH,
  SV_GUIDE_DOCUMENT_SITE_PATH,
  SV_GUIDE_INSTA360_PATH,
  SV_GUIDE_OPENSPACE_ALT_PATH,
  SV_GUIDE_PHONE_PATH,
} from './lib/siteview360'
import { analyseAvslatt, metaSidevisning } from './lib/samtykke'

function Home() {
  return (
    <>
      <Seo
        title="AnleggTech AS – Teknologi som jobber like hardt som deg"
        description="AnleggTech AS – AI og digital innovasjon for anleggsbransjen. Skreddersydde nettsider, AI-assistenter, markedsplasser og digitale verktøy for entreprenører i hele Norge."
        path="/"
      />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Products />
        <AISection />
        <Referanser />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

// Appen lenker til /programvare/mini5planner#pro og #prosessering.
// Omdirigeringene her står også i vercel.json, så de virker uten JavaScript.
function Mini5plannerRedirect() {
  const { search, hash } = useLocation()
  return <Navigate to={{ pathname: '/mini5planner', search, hash }} replace />
}

// Meta-pikselen får én sidevisning per side, og bare etter «Godta alle» (se lib/samtykke.ts)
function MetaSidevisning() {
  const { pathname } = useLocation()
  useEffect(() => metaSidevisning(pathname), [pathname])
  return null
}

// Felles for nettleseren (BrowserRouter) og forhåndsrenderingen (StaticRouter i entry-server.tsx)
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <MetaSidevisning />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/personvern" element={<Privacy />} />
        <Route path="/vilkar" element={<Vilkar />} />
        <Route path="/en/terms" element={<Vilkar lang="en" />} />
        <Route path="/programvare" element={<Programvare />} />
        <Route path="/nettsider" element={<Nettsider />} />
        <Route path="/notert" element={<Notert />} />
        <Route path="/notert-takst" element={<NotertTakst />} />
        <Route path="/mini5planner" element={<Mini5planner />} />
        <Route path="/programvare/mini5planner" element={<Mini5plannerRedirect />} />
        <Route path={EN_PATH} element={<Mini5plannerEn />} />
        <Route path="/de/mini5planner" element={<LocalizedMini5planner language="de" />} />
        <Route path="/fr/mini5planner" element={<LocalizedMini5planner language="fr" />} />
        <Route path="/es/mini5planner" element={<LocalizedMini5planner language="es" />} />
        <Route path="/pt/mini5planner" element={<LocalizedMini5planner language="pt" />} />
        <Route path="/it/mini5planner" element={<LocalizedMini5planner language="it" />} />
        <Route path="/nl/mini5planner" element={<LocalizedMini5planner language="nl" />} />
        <Route path="/pl/mini5planner" element={<LocalizedMini5planner language="pl" />} />
        <Route path="/ja/mini5planner" element={<LocalizedMini5planner language="ja" />} />
        <Route path={GUIDE_SKIPPED_PHOTOS_PATH} element={<GuideSkippedPhotos />} />
        <Route path={GUIDE_GRID_MISSION_PATH} element={<GuideGridMission />} />
        <Route path={GUIDE_LITCHI_ALTERNATIVE_PATH} element={<GuideLitchiAlternative />} />
        <Route path={GUIDE_PLANNER_COMPARISON_PATH} element={<GuidePlannerComparison />} />
        <Route path={GUIDE_AIR_3S_PATH} element={<GuideAir3sMapping />} />
        <Route path={GUIDE_TERRAIN_FOLLOW_PATH} element={<GuideTerrainFollow />} />
        <Route path={GUIDE_BATTERY_SPLIT_PATH} element={<GuideBatterySplit />} />
        <Route path={`${EN_PATH}/guides`} element={<Navigate to={`${EN_PATH}#guides`} replace />} />
        <Route path={SV_EN_PATH} element={<Siteview360En />} />
        <Route path={SV_GUIDE_DOCUMENT_SITE_PATH} element={<GuideDocumentSite360 />} />
        <Route path={SV_GUIDE_COMPARISON_PATH} element={<GuideSiteDocumentationComparison />} />
        <Route path={SV_GUIDE_INSTA360_PATH} element={<GuideInsta360Tour />} />
        <Route path={SV_GUIDE_OPENSPACE_ALT_PATH} element={<GuideOpenSpaceAlternative />} />
        <Route path={SV_GUIDE_PHONE_PATH} element={<GuidePhoneVideoTour />} />
        <Route path={`${SV_EN_PATH}/guides`} element={<Navigate to={`${SV_EN_PATH}#guides`} replace />} />
        <Route path="/siteview360" element={<Navigate to={SV_EN_PATH} replace />} />
        <Route path="/en" element={<Navigate to={EN_PATH} replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CookieBanner />
      <Analytics beforeSend={(event) => (analyseAvslatt() ? null : event)} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
