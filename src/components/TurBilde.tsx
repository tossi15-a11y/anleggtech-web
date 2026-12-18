import { useRef, useState, type MouseEvent } from 'react'
import { track } from '@vercel/analytics'
import { annonsekilde } from '../lib/annonsekilde'
import { SV_DEMO_URL } from '../lib/siteview360'
import styles from './TurBilde.module.css'

const TEKST = {
  nb: {
    start: 'Prøv 360°-turen',
    title: 'Demotur i SiteView360',
    place: 'Sandsli · 13 stopp',
    tip: 'Dra for å se deg rundt. Trykk på pilene for å gå videre.',
    open: 'Åpne i ny fane',
    close: 'Lukk demoturen',
  },
  en: {
    start: 'Explore the 360° tour',
    title: 'SiteView360 demo tour',
    place: 'Sandsli · 13 stops',
    tip: 'Drag to look around. Use the arrows to move through the tour.',
    open: 'Open in a new tab',
    close: 'Close demo tour',
  },
} as const

export default function TurBilde({ sprak }: { sprak: 'en' | 'nb' }) {
  const t = TEKST[sprak]
  const modal = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  function start(event: MouseEvent<HTMLAnchorElement>) {
    const d = modal.current
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !d?.showModal) return
    event.preventDefault()
    d.showModal()
    setOpen(true)
    track('SiteView360 demo', { visning: 'innebygd', annonse: annonsekilde(), sprak })
  }

  // Tastetrykk i den lokale turen bobler ikke opp til dialogen rundt den.
  function lukkMedEscape(event: KeyboardEvent) {
    if (event.key === 'Escape' && !event.defaultPrevented && !document.fullscreenElement) {
      event.preventDefault()
      modal.current?.close()
    }
  }

  return (
    <>
      <a id="demo" href={SV_DEMO_URL} onClick={start} aria-haspopup="dialog" className={styles.bilde}>
        <picture>
          <source media="(max-width: 640px)" srcSet="/images/siteview360/tur-mobil.webp" />
          <img src="/images/siteview360/viewer.webp" alt="" width={1400} height={868} />
        </picture>
        <span className={styles.start}>
          <svg width="28" height="24" viewBox="0 0 32 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19C6 18 2 16 2 13s6-6 14-6 14 3 14 6-4 5-9 6M8 14l5 5-6 3" />
            <path d="M16 2v4m0 14v4" />
          </svg>
          {t.start}
        </span>
      </a>
      <dialog ref={modal} aria-label={t.title} onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === modal.current) modal.current?.close() }}
        className={styles.modal}>
        <div className={styles.view}>
          <div className={styles.bar}>
            <strong>{t.place}</strong>
            <a href={SV_DEMO_URL} target="_blank" rel="noopener noreferrer"
              onClick={() => track('SiteView360 demo', { visning: 'ny fane', annonse: annonsekilde(), sprak })}>{t.open} ↗</a>
            <button type="button" aria-label={t.close} onClick={() => modal.current?.close()}>×</button>
          </div>
          {open && (
            <iframe src={SV_DEMO_URL} title={t.title} allowFullScreen
              onLoad={event => event.currentTarget.contentDocument?.addEventListener('keydown', lukkMedEscape)} />
          )}
          <p>{t.tip}</p>
        </div>
      </dialog>
    </>
  )
}
