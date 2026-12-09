import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Målet regnes ut her, og ved første lasting først når stilarkene er på plass: Safari kan
// kjøre skriptet før CSS-en, og da havnet /programvare#siteview360 184 px ned, bak toppmenyen
function ankerTopp(el: Element) {
  const luft = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY - luft - margin)
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        const rull = () => window.scrollTo({ top: ankerTopp(el), behavior: 'smooth' })
        if (document.readyState === 'complete') return rull()
        window.addEventListener('load', rull, { once: true })
        return () => window.removeEventListener('load', rull)
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
