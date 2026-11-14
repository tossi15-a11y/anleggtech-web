import { useEffect, useRef } from 'react'

// Demovideo med kontroller, så den kan settes på pause (WCAG 2.2.2). Den starter av seg selv
// bare når brukeren ikke har bedt om redusert bevegelse; ellers vises plakatbildet.
export default function DemoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    ref.current?.play().catch(() => {})
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      controls
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  )
}
