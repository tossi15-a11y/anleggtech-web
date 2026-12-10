import { useEffect, useRef, useState } from 'react'
import { OMVISNING, OMVISNING_BREDDER, SKJERM, omvisningBilde, type OmvisningSteg } from '../lib/notertOmvisning'
import styles from './NotertOmvisning.module.css'

// Rutenett med fem telefoner på PC, sveipbar rad på mobil og nettbrett
const SIZES = '(min-width: 961px) 190px, (min-width: 641px) 230px, 66vw'
const VIST = { bredde: 360, hoyde: Math.round((360 * SKJERM.hoyde) / SKJERM.bredde) }

function srcSet(navn: string, format: 'avif' | 'webp') {
  return OMVISNING_BREDDER.map((b) => `${omvisningBilde(navn, b, format)} ${b}w`).join(', ')
}

function Skjermbilde({ steg }: { steg: OmvisningSteg }) {
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(steg.bilde, 'avif')} sizes={SIZES} />
      <source type="image/webp" srcSet={srcSet(steg.bilde, 'webp')} sizes={SIZES} />
      <img
        src={omvisningBilde(steg.bilde, 540, 'webp')}
        alt={steg.alt}
        width={VIST.bredde}
        height={VIST.hoyde}
        loading="lazy"
        decoding="async"
      />
    </picture>
  )
}

// Lydløst klipp i loop. Starter først når det er synlig, og aldri når brukeren har bedt om
// redusert bevegelse: da står plakatbildet. Knappen gir pause (WCAG 2.2.2).
function Klipp({ steg, klipp }: { steg: OmvisningSteg; klipp: NonNullable<OmvisningSteg['klipp']> }) {
  const ref = useRef<HTMLVideoElement>(null)
  const pausetAvBruker = useRef(false)
  const [autoplay, setAutoplay] = useState(false)
  const [spiller, setSpiller] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    video.muted = true
    video.defaultMuted = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setAutoplay(true)
    const spill = () => {
      if (!pausetAvBruker.current) video.play().catch(() => {})
    }
    if (!('IntersectionObserver' in window)) {
      spill()
      return
    }
    const observator = new IntersectionObserver(
      ([oppforing]) => (oppforing.isIntersecting ? spill() : video.pause()),
      { threshold: 0.4 },
    )
    observator.observe(video)
    return () => observator.disconnect()
  }, [])

  function veksle() {
    const video = ref.current
    if (!video) return
    if (video.paused) {
      pausetAvBruker.current = false
      video.play().catch(() => {})
    } else {
      pausetAvBruker.current = true
      video.pause()
    }
  }

  return (
    <>
      <video
        ref={ref}
        poster={omvisningBilde(steg.bilde, 540, 'webp')}
        width={540}
        height={1008}
        muted
        playsInline
        loop
        autoPlay={autoplay}
        preload="none"
        aria-label={klipp.etikett}
        onPlay={() => setSpiller(true)}
        onPause={() => setSpiller(false)}
      >
        <source src={klipp.webm} type="video/webm" />
        <source src={klipp.mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        className={styles.pause}
        onClick={veksle}
        aria-label={spiller ? 'Sett klippet på pause' : 'Spill av klippet'}
      >
        {spiller ? (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <rect x="3" y="2" width="3" height="10" rx="1" fill="currentColor" />
            <rect x="8" y="2" width="3" height="10" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M4 2.5v9l7.5-4.5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </>
  )
}

export function Telefonramme({ steg }: { steg: OmvisningSteg }) {
  return (
    <div className={styles.telefon}>
      <div className={styles.skjerm} style={steg.skjermfarge ? { background: steg.skjermfarge } : undefined}>
        <div className={styles.status}>
          <span className={styles.merke}>Eksempel</span>
        </div>
        {steg.klipp ? <Klipp steg={steg} klipp={steg.klipp} /> : <Skjermbilde steg={steg} />}
      </div>
    </div>
  )
}

export default function NotertOmvisning() {
  return (
    <div className={styles.omvisning} id="omvisning">
      <div>
        <h3 className={styles.tittel}>Slik virker Notert</h3>
        <p className={styles.ingress}>
          Ekte skjermbilder fra appen på mobil, med oppdiktede møter, navn og prosjekter. Steg 2 er et
          lydløst klipp av transkriberingen.
        </p>
      </div>
      <ol className={styles.steg} aria-label="Omvisning i Notert i fem steg" tabIndex={0}>
        {OMVISNING.map((steg, i) => (
          <li key={steg.bilde} className={styles.kort}>
            <Telefonramme steg={steg} />
            <div>
              <h4 className={styles.stegTittel}>
                <span className={styles.nr} aria-hidden="true">{i + 1}</span>
                {steg.tittel}
              </h4>
              <p className={styles.stegTekst}>{steg.tekst}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={styles.sveip} aria-hidden="true">Sveip for å se alle fem stegene →</p>
    </div>
  )
}
