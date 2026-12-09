import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { lagreSamtykke, lesSamtykke, VIS_SAMTYKKE } from '../lib/samtykke'
import styles from './CookieBanner.module.css'

export default function CookieBanner() {
  const english = useLocation().pathname.startsWith('/en/')
  const [visible, setVisible] = useState(false)
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const vis = () => {
      setHiding(false)
      setVisible(true)
    }
    window.addEventListener(VIS_SAMTYKKE, vis)
    const timer = lesSamtykke() ? undefined : setTimeout(vis, 600)
    return () => {
      window.removeEventListener(VIS_SAMTYKKE, vis)
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    document.documentElement.toggleAttribute('data-samtykke-apent', visible && !hiding)
  }, [visible, hiding])

  const velg = (valg: 'alle' | 'nodvendige') => {
    lagreSamtykke(valg)
    setHiding(true)
    setTimeout(() => setVisible(false), 400)
  }

  if (!visible) return null

  return (
    <div className={`${styles.banner} ${hiding ? styles.hiding : styles.visible}`} role="dialog" aria-label={english ? 'Cookies' : 'Informasjonskapsler'}>
      <div className={styles.inner}>
        {english ? (
          <p className={styles.text}>
            “Accept all” turns on the Meta pixel, which measures our ads (cookies, data sent to
            Meta), and anonymous visit counting. “Necessary only” turns both off.{' '}
            <Link to="/personvern" className={styles.link} hrefLang="nb">Privacy policy</Link> (Norwegian)
          </p>
        ) : (
          <p className={styles.text}>
            «Godta alle» slår på Meta-pikselen, som måler annonsene våre (informasjonskapsler,
            data til Meta), og anonym besøkstelling. «Kun nødvendige» slår av begge.{' '}
            <Link to="/personvern" className={styles.link}>Personvern</Link>
          </p>
        )}
        <div className={styles.actions}>
          <button type="button" className={styles.btn} onClick={() => velg('nodvendige')}>
            {english ? 'Necessary only' : 'Kun nødvendige'}
          </button>
          <button type="button" className={styles.btn} onClick={() => velg('alle')}>
            {english ? 'Accept all' : 'Godta alle'}
          </button>
        </div>
      </div>
    </div>
  )
}
