import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Map as LeafletMap, LayerGroup } from 'leaflet'
import type { Mini5plannerLanguage } from '../lib/mini5planner'
import { cameras, estimate, example } from '../lib/mini5plannerDemo'
import type { Drone, Point } from '../lib/mini5plannerDemo'
import { demoCopy } from '../lib/mini5plannerDemoCopy'
import { Check } from './Icons'
import 'leaflet/dist/leaflet.css'
import css from './Mini5plannerDemo.module.css'

type Props = { language: Mini5plannerLanguage }
type MapState = { lib: typeof import('leaflet'); map: LeafletMap; overlay: LayerGroup }

function Planner({ language }: Props) {
  const t = demoCopy[language]
  const container = useRef<HTMLDivElement>(null)
  const [mapState, setMapState] = useState<MapState>()
  const [points, setPoints] = useState<Point[]>(example)
  const [altitude, setAltitude] = useState(80)
  const [drone, setDrone] = useState<Drone>('mini5pro')
  const [lookup, setLookup] = useState('')
  const [badLocation, setBadLocation] = useState(false)
  const [offline, setOffline] = useState(false)
  const plan = useMemo(() => estimate(points, altitude, drone), [points, altitude, drone])

  useEffect(() => {
    let stop = false
    let map: LeafletMap | undefined
    let resize: ResizeObserver | undefined
    import('leaflet').then(L => {
      const node = container.current
      if (!node || stop) return
      map = L.map(node, {
        minZoom: 3, maxZoom: 19, scrollWheelZoom: false, doubleClickZoom: false,
        maxBounds: [[-85, -180], [85, 180]], preferCanvas: true, attributionControl: false,
      })
      L.control.attribution({ prefix: false }).addTo(map)
      map.fitBounds(L.latLngBounds(example), { padding: [26, 26], animate: false })
      const layer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, noWrap: true, keepBuffer: 1,
        attribution: '© <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      })
      layer.on('tileerror', () => { if (!stop) setOffline(true) })
      layer.on('tileload', () => { if (!stop) setOffline(false) })
      layer.addTo(map)
      L.control.scale({ imperial: false }).addTo(map)
      const add = ({ lat, lng }: Point) => {
        const p = { lat, lng }
        setPoints(prev => {
          if (prev === example) return [p]
          if (prev.length >= 250 || (prev.length && L.latLng(prev[prev.length - 1]).distanceTo(p) < 0.2)) return prev
          return [...prev, p]
        })
      }
      map.on('click', e => add(e.latlng))
      map.on('keydown', e => {
        if (e.originalEvent.key === 'Enter' && e.originalEvent.target === container.current && map) add(map.getCenter())
      })
      setMapState({ map, lib: L, overlay: L.layerGroup().addTo(map) })
      resize = new ResizeObserver(() => map?.invalidateSize())
      resize.observe(node)
    }).catch(() => { if (!stop) setOffline(true) })
    return () => { stop = true; resize?.disconnect(); map?.remove() }
  }, [])

  useEffect(() => {
    if (!mapState) return
    const { lib: L, overlay } = mapState
    overlay.clearLayers()
    const edge = { color: points.length > 2 && plan.error ? '#b81f30' : '#103b65', weight: 3, fillOpacity: 0.09, interactive: false }
    if (points.length > 2) L.polygon(points, edge).addTo(overlay)
    else if (points.length === 2) L.polyline(points, edge).addTo(overlay)
    if (!plan.error) {
      L.polyline(plan.points, { color: '#ffffff', weight: 4, opacity: 0.8, interactive: false }).addTo(overlay)
      L.polyline(plan.points, { color: '#c85a0b', weight: 2, interactive: false }).addTo(overlay)
      if (plan.points.length <= 450) for (const p of plan.points) {
        L.circleMarker(p, { radius: 2.5, color: '#793105', weight: 1, fillColor: '#ffc153', fillOpacity: 1, interactive: false }).addTo(overlay)
      }
    }
    points.forEach((p, i) => {
      L.circleMarker(p, { radius: i ? 5 : 7, color: '#fff', weight: 2,
        fillColor: i ? '#103b65' : '#087c53', fillOpacity: 1, interactive: false }).addTo(overlay)
    })
  }, [mapState, points, plan])

  const locate = (e: FormEvent) => {
    e.preventDefault()
    const pair = lookup.trim().split(/(?:\s*,\s*|\s+)/)
    const [lat, lng] = pair.map(Number)
    if (pair.length !== 2 || !pair.every(n => /^[-+]?\d+(\.\d+)?$/.test(n)) ||
      Math.abs(lat) > 85 || Math.abs(lng) > 180) { setBadLocation(true); return }
    setBadLocation(false)
    mapState?.map.setView([lat, lng], 17)
  }

  const save = () => {
    if (plan.error) return
    const url = URL.createObjectURL(new Blob([JSON.stringify(plan.project, null, 2)], { type: 'application/octet-stream' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'Mini5Planner.m5p'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 30000)
  }

  const values = !plan.error ? [
    [t.area, plan.area >= 10000 ? (plan.area / 10000).toLocaleString(language, { maximumFractionDigits: 2 }) + ' ha' : Math.round(plan.area).toLocaleString(language) + ' m²'],
    [t.time, Math.ceil(plan.seconds / 60).toLocaleString(language) + ' min'],
    [t.shots, plan.points.length.toLocaleString(language)],
    [t.batteries, String(plan.batteries)],
  ] : []

  return (
    <div className={css.editor}>
      <h2>{t.headline}</h2>
      <p>{t.hint}</p>
      <form className={css.locate} onSubmit={locate}>
        <input aria-label={t.gpsError} aria-invalid={badLocation} value={lookup} placeholder="60.188, 5.459"
          onChange={e => { setLookup(e.target.value); setBadLocation(false) }} />
        <button type="submit" disabled={!mapState}>{t.move}</button>
      </form>
      {badLocation && <p role="alert">{t.gpsError}</p>}
      <div className={css.frame}>
        <div role="region" ref={container} className={css.map} aria-label={t.map} />
        <span className={css.cross} aria-hidden="true">+</span>
      </div>
      {offline && <p role="status">{t.missing}</p>}
      <div className={css.tools}>
        <button onClick={() => setPoints(prev => prev.slice(0, -1))} disabled={!points.length}>{t.undo}</button>
        <button onClick={() => setPoints([])} disabled={!points.length}>{t.clear}</button>
        <button onClick={() => {
          setPoints(example)
          setLookup('')
          setBadLocation(false)
          mapState?.map.fitBounds(mapState.lib.latLngBounds(example), { padding: [26, 26], animate: false })
        }}>{t.reset}</button>
      </div>
      <div className={css.params}>
        <label>{t.drone}
          <select value={drone} onChange={e => setDrone(e.target.value as Drone)}>
            {Object.entries(cameras).map(([id, d]) => <option key={id} value={id}>{d.label}</option>)}
          </select>
        </label>
        <label>{t.altitude} <strong>{altitude} m</strong>
          <input type="range" min={30} max={120} step={5} value={altitude} aria-valuetext={altitude + ' m'}
            onChange={e => setAltitude(Number(e.target.value))} />
        </label>
      </div>
      <div role="status" aria-live="polite" className={css.results}>
        {plan.error ? <p>{t[plan.error]}</p> : <dl>{values.map(([k,v]) =>
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      </div>
      <p>{t.estimate}</p>
      <div className={css.save}>
        <button className={css.primary} disabled={!!plan.error} onClick={save}>{t.save}</button>
        <p>{t.openProject}</p>
      </div>
    </div>
  )
}

export function Mini5plannerDemo({ language }: Props) {
  const t = demoCopy[language]
  const [open, setOpen] = useState<boolean | null>(null)
  const panel = useRef<HTMLElement>(null)
  useEffect(() => {
    const showDemo = () => { if (window.location.hash === '#demo') setOpen(true) }
    showDemo()
    window.addEventListener('hashchange', showDemo)
    return () => window.removeEventListener('hashchange', showDemo)
  }, [])
  useEffect(() => { if (open) panel.current?.scrollIntoView({ block: 'start' }) }, [open])
  return (
    <section ref={panel} id="demo" className={css.panel} aria-label={t.cta}>
      <div className={css.bar}>
        <div>
          <strong><Check /> {t.trial}</strong>
          <p>{t.trialSub}</p>
        </div>
        <button className={css.primary} aria-expanded={!!open} aria-controls="mini5planner-map"
          onClick={() => setOpen(!open)}>{open ? t.close : t.cta} <span aria-hidden="true">{open ? '−' : '↗'}</span></button>
      </div>
      <div id="mini5planner-map" hidden={!open}>{open !== null && <Planner language={language} />}</div>
      <details className={css.updates}>
        <summary>{t.updates}</summary>
        <p>{t.how}</p>
      </details>
    </section>
  )
}

export function Mini5plannerWorkflow({ language }: Props) {
  const t = demoCopy[language]
  return (
    <section className={css.workflow}>
      <h2>{t.afterTitle}</h2>
      <ul>{[t.reflight, t.progress, t.interval].map(content => <li key={content}><Check /><span>{content}</span></li>)}</ul>
    </section>
  )
}
