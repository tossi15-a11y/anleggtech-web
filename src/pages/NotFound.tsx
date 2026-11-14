import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'
import { EN_PATH } from '../lib/mini5planner'
import styles from './Programvare.module.css'

// Forhåndsrendres til dist/404.html, som Vercel sender med status 404 for ukjente adresser.
// Teksten er den samme uansett adresse, ellers ville den ikke stemme med den forhåndsrendrede HTML-en.
export default function NotFound() {
  return (
    <>
      <Seo
        title="Fant ikke siden – AnleggTech AS"
        description="Adressen finnes ikke på anleggtech.no. Gå til forsiden eller til produktene våre."
        path="/404"
        noindex
      />
      <Navbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <span className={styles.tag}>404</span>
            <h1 className={styles.title}>Fant ikke siden</h1>
            <p className={styles.subtitle}>
              Adressen finnes ikke på anleggtech.no. Kanskje er den skrevet feil, eller siden
              er flyttet.
            </p>
            <div className={styles.heroCtas}>
              <Link to="/" className={styles.ctaPrimary}>Til forsiden</Link>
              <Link to="/notert" className={styles.ctaSecondary}>Notert</Link>
              <Link to="/mini5planner" className={styles.ctaSecondary}>Mini5Planner</Link>
              <Link to="/nettsider" className={styles.ctaSecondary}>Nettsider</Link>
            </div>
            <p className={styles.heroSubnote} lang="en">
              Page not found. The English Mini5Planner page and guides are at{' '}
              <Link to={EN_PATH} hrefLang="en">anleggtech.no{EN_PATH}</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
