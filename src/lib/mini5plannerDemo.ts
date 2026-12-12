// Den avgrensede nettdemoen bruker samme kamera, enkelt rutenett mot nord,
// 80/70 % overlapp, kameratakt, startpunkt og batterimodell som Mini5Planner.
export type Point = { lat: number; lng: number }
const mini5 = {
  sensorWidth_mm: 12.913, sensorHeight_mm: 9.685, imageWidth_px: 8192,
  imageHeight_px: 6144, focalLength_mm: 8.67, minPhotoInterval_s: 5.2,
}
export const cameras = {
  mini5pro: { label: 'DJI Mini 5 Pro', battery: 2160, camera: mini5 },
  mini4pro: { label: 'DJI Mini 4 Pro', battery: 2040, camera: {
    sensorWidth_mm: 9.6, sensorHeight_mm: 7.2, imageWidth_px: 4032,
    imageHeight_px: 3024, focalLength_mm: 6.72, minPhotoInterval_s: 2,
  } },
  air3s: { label: 'DJI Air 3S', battery: 2700, camera: mini5 },
}
export type Drone = keyof typeof cameras
const rad = Math.PI / 180
const radius = 6371008.8
const maxPoints = 20000
export const example: Point[] = [
  { lat: 60.18715, lng: 5.45712 }, { lat: 60.18746, lng: 5.46136 },
  { lat: 60.18903, lng: 5.46088 }, { lat: 60.18927, lng: 5.45815 },
  { lat: 60.18852, lng: 5.45668 },
]

function distance(a: Point, b: Point) {
  const h = Math.sin((a.lat - b.lat) * rad / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((a.lng - b.lng) * rad / 2) ** 2
  return 2 * radius * Math.asin(Math.min(1, Math.sqrt(h)))
}

function cross(a: Point, b: Point, c: Point) {
  return (b.lng - a.lng) * (c.lat - a.lat) - (b.lat - a.lat) * (c.lng - a.lng)
}

function invalid(points: Point[]) {
  if (points.length > 250 || points.some(p => !Number.isFinite(p.lat) || Math.abs(p.lat) > 85 ||
    !Number.isFinite(p.lng) || Math.abs(p.lng) > 180)) return true
  for (let i = 0; i < points.length; i++) {
    const a = points[i], b = points[(i + 1) % points.length]
    if (distance(a, b) < 0.2) return true
    for (let j = i + 2; j < points.length; j++) {
      if (i === 0 && j === points.length - 1) continue
      const c = points[j], d = points[(j + 1) % points.length]
      if (Math.max(a.lng, b.lng) < Math.min(c.lng, d.lng) || Math.max(c.lng, d.lng) < Math.min(a.lng, b.lng)
        || Math.max(a.lat, b.lat) < Math.min(c.lat, d.lat) || Math.max(c.lat, d.lat) < Math.min(a.lat, b.lat)) continue
      if (cross(a, b, c) * cross(a, b, d) <= 0 && cross(c, d, a) * cross(c, d, b) <= 0) return true
    }
  }
  return false
}

// Innhakk deler en linje. Bruk halvåpne intervaller så et hjørne telles én gang.
function photoGrid(polygon: Point[], across: number, step: number) {
  const mean = polygon.reduce((sum, p) => sum + p.lat, 0) / polygon.length
  const dx = across / (111320 * Math.cos(mean * rad))
  const min = Math.min(...polygon.map(p => p.lng))
  const width = Math.max(...polygon.map(p => p.lng)) - min
  const n = Math.max(1, Math.round(width / dx))
  if (width > 180 || n > maxPoints) return null
  const first = min + (width - (n - 1) * dx) / 2
  const points: Point[] = []
  let reverse = false
  for (let k = 0; k < n; k++) {
    const lng = first + k * dx
    const hits: number[] = []
    polygon.forEach((p, i) => {
      const q = polygon[(i + 1) % polygon.length]
      if ((p.lng <= lng) !== (q.lng <= lng)) hits.push(p.lat + (q.lat - p.lat) * (lng - p.lng) / (q.lng - p.lng))
    })
    hits.sort((a, b) => reverse ? b - a : a - b)
    const start = points.length
    for (let j = 1; j < hits.length; j += 2) {
      const [a, b] = [hits[j - 1], hits[j]]
      if (Math.abs(b - a) < 1e-12) continue
      const length = Math.abs(b - a) * rad * radius
      const steps = Math.floor(length / step + 1e-9)
      if (points.length + steps >= maxPoints) return null
      for (let s = 0; s <= steps; s++) points.push({ lat: a + (b - a) * Math.min(1, s * step / length), lng })
      if (length - steps * step >= 1) points.push({ lat: b, lng })
    }
    if (points.length > start) reverse = !reverse
  }
  return points
}

function timeAndBatteries(points: Point[], home: Point, speed: number, battery: number) {
  const transit = (p: Point) => distance(home, p) / 10
  const usable = battery * 0.75
  let seconds = 0, batteries = 1
  let leg = transit(points[0]) + 2
  for (let i = 1; i < points.length; i++) {
    const next = leg + distance(points[i - 1], points[i]) / speed + 2
    if (next + transit(points[i]) > usable) {
      seconds += leg + transit(points[i - 1])
      leg = transit(points[i]) + 2
      batteries++
    } else leg = next
    if (leg + transit(points[i]) > usable) return null
  }
  seconds += leg + transit(points[points.length - 1])
  return { seconds, batteries }
}

export function estimate(polygon: Point[], altitude: number, droneId: Drone) {
  if (polygon.length < 3) return { error: 'draw' } as const
  if (!Number.isFinite(altitude) || altitude < 30 || altitude > 120 || invalid(polygon)) return { error: 'invalid' } as const
  const area = Math.abs(polygon.reduce((acc, p, i) => acc + (
    polygon[(i + 1) % polygon.length].lng - polygon[(i + polygon.length - 1) % polygon.length].lng
  ) * rad * Math.sin(p.lat * rad), 0)) * radius ** 2 / 2
  if (area < 100 || area > 5000000) return { error: 'size' } as const
  const { camera, battery } = cameras[droneId]
  const step = altitude * camera.sensorHeight_mm / camera.focalLength_mm * (1 - 0.8)
  const across = altitude * camera.sensorWidth_mm / camera.focalLength_mm * (1 - 0.7)
  if (area / (step * across) > maxPoints) return { error: 'size' } as const
  const points = photoGrid(polygon, across, step)
  if (!points?.length || points.length > maxPoints) return { error: 'size' } as const
  const speed = Math.min(5, Math.floor(10 * step / camera.minPhotoInterval_s) / 10)
  const takeoff = polygon[0]
  const stats = timeAndBatteries(points, takeoff, speed, battery)
  if (!stats) return { error: 'size' } as const
  const project = {
    type: 'Mini5Planner', version: 1, polygon, takeoff, droneId, camera, rcId: 'rc2',
    params: {
      altitude_m: altitude, frontOverlap: 80, sideOverlap: 70, speed_ms: 5, heading_deg: 0,
      gimbalAngle: -90, missionType: 'single', orbitRadius_m: 0, terrainFollow: false, interval_s: 0,
    },
  }
  return { points, project, area, ...stats }
}
