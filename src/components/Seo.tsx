import { createContext, useContext, useEffect } from 'react'

export const BASE_URL = 'https://www.anleggtech.no'

export type SeoLang = 'nb' | 'en' | 'de' | 'fr' | 'es' | 'pt' | 'it' | 'nl' | 'pl' | 'ja'

export type SeoAlternate = { hreflang: string; path: string }

// Delebilde for Facebook, LinkedIn og Messenger. Stien er relativ til nettstedet.
export type SeoImage = { path: string; width: number; height: number }

export const DEFAULT_IMAGE: SeoImage = { path: '/og-image.jpg', width: 1200, height: 630 }
export const M5P_IMAGE_NB: SeoImage = { path: '/images/mini5planner/no-1-enkelt-rutenett.jpg', width: 1400, height: 872 }
export const M5P_IMAGE_EN: SeoImage = { path: '/images/mini5planner/mini5planner-grid-mission-en.jpg', width: 1400, height: 872 }

export type SeoProps = {
  title: string
  description: string
  path: string
  jsonLd?: Record<string, unknown>
  lang?: SeoLang
  alternates?: SeoAlternate[]
  type?: 'website' | 'article'
  image?: SeoImage
  // For 404-siden: ingen canonical, og søkemotorene skal ikke indeksere den
  noindex?: boolean
}

export const OG_LOCALE: Record<SeoLang, string> = {
  nb: 'nb_NO', en: 'en_US', de: 'de_DE', fr: 'fr_FR', es: 'es_ES',
  pt: 'pt_PT', it: 'it_IT', nl: 'nl_NL', pl: 'pl_PL', ja: 'ja_JP',
}

// Forhåndsrenderingen (src/entry-server.tsx) samler Seo-verdiene her i stedet for å vente på useEffect
export const SeoCollector = createContext<{ head?: SeoProps } | null>(null)

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export default function Seo(props: SeoProps) {
  const { title, description, path, jsonLd, lang = 'nb', alternates, type = 'website', image = DEFAULT_IMAGE, noindex = false } = props
  const collector = useContext(SeoCollector)
  if (collector) collector.head = props

  useEffect(() => {
    const url = `${BASE_URL}${path}`

    document.title = title
    document.documentElement.lang = lang
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:locale', OG_LOCALE[lang])
    setMeta('property', 'og:image', `${BASE_URL}${image.path}`)
    setMeta('property', 'og:image:width', String(image.width))
    setMeta('property', 'og:image:height', String(image.height))
    setMeta('name', 'twitter:image', `${BASE_URL}${image.path}`)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (noindex) {
      canonical?.remove()
    } else {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', url)
    }

    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
    for (const alt of alternates ?? []) {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = alt.hreflang
      link.href = `${BASE_URL}${alt.path}`
      document.head.appendChild(link)
    }

    // Fjerner også JSON-LD som forhåndsrenderingen la i <head>, så den ikke dobles
    document.head.querySelectorAll('script[data-seo]').forEach((el) => el.remove())
    let ldScript: HTMLScriptElement | null = null
    if (jsonLd) {
      ldScript = document.createElement('script')
      ldScript.type = 'application/ld+json'
      ldScript.dataset.seo = ''
      ldScript.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(ldScript)
    }
    return () => {
      if (ldScript) ldScript.remove()
    }
  }, [title, description, path, jsonLd, lang, alternates, type, image, noindex])

  return null
}
