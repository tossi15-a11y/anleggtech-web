import { useEffect, useState } from 'react'
import { hentSiteviewPriser, type SiteviewPriser } from '../lib/siteviewPriser'

export default function useSiteviewPriser() {
  // Prisen skal ikke fryses i den forhåndsrendrede HTML-en.
  const [pris, settPris] = useState<SiteviewPriser | null>(null)
  useEffect(() => {
    let timer: number
    let aktiv: AbortController | undefined
    function stopp() {
      window.clearTimeout(timer)
      aktiv?.abort()
    }
    async function oppdater() {
      stopp()
      settPris(null)
      if (document.hidden || !navigator.onLine) return

      const start = performance.now()
      const kall = new AbortController()
      aktiv = kall
      timer = window.setTimeout(() => {
        kall.abort()
        timer = window.setTimeout(oppdater, 60_000)
      }, 8_000)

      const svar = await hentSiteviewPriser(kall.signal).catch(() => null)
      if (kall.signal.aborted) return
      window.clearTimeout(timer)
      // Trekk fra hele ventetiden så et svar mottatt over midnatt aldri viser utgått pris.
      const igjen = svar?.nesteBytte ? svar.nesteBytte - svar.na - (performance.now() - start) : Infinity
      if (igjen > 0) settPris(svar)
      timer = window.setTimeout(oppdater, svar ? Math.min(15 * 60_000, Math.max(igjen, 100)) : 60_000)
    }

    oppdater()
    window.addEventListener('focus', oppdater)
    window.addEventListener('online', oppdater)
    window.addEventListener('offline', oppdater)
    document.addEventListener('visibilitychange', oppdater)
    return () => {
      stopp()
      window.removeEventListener('focus', oppdater)
      window.removeEventListener('online', oppdater)
      window.removeEventListener('offline', oppdater)
      document.removeEventListener('visibilitychange', oppdater)
    }
  }, [])
  return pris
}
