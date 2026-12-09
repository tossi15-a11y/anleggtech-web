import styles from './TurBilde.module.css'

const TEKST = {
  nb: {
    alt: 'Et bilde fra demoturen i SiteView360: hage med drivhus, pil til neste bilde, dato, bilde 3 av 13 og minikart med ruta',
    lenke: 'Prøv demoturen ↓',
  },
  en: {
    alt: 'An image from the SiteView360 demo tour: a garden with a greenhouse, an arrow to the next image, the date, image 3 of 13 and a minimap of the route',
    lenke: 'Try the demo tour ↓',
  },
} as const

// Resultatet i første skjermbilde på mobil: et bilde fra demoturen med pil, dato og minikart.
// Skjult på større skjermer, der demoen følger rett under toppen.
export default function TurBilde({ sprak }: { sprak: 'en' | 'nb' }) {
  const t = TEKST[sprak]
  return (
    <a href="#demo" className={styles.bilde}>
      <img src="/images/siteview360/tur-mobil.webp" alt={t.alt} width={720} height={360} loading="lazy" decoding="async" />
      <span className={styles.merke}>{t.lenke}</span>
    </a>
  )
}
