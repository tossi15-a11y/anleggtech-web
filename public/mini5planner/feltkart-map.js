// One rendered map image for the visible area. The coordinates in the URL fragment
// stay on the device; the map provider receives the projected extent it must draw.
const WMS = 'https://ows.terrestris.de/osm/service'
const GLOBAL = {
  name: 'terrestris',
  attribution: '© OpenStreetMap contributors, © Natural Earth Data, © GEBCO Bathymetric Compilation Group 2019, © terrestris',
  url: 'https://terrestris.de/produkte/freier-osm-wms/',
  lines: [
    '© OpenStreetMap contributors · openstreetmap.org/copyright · © Natural Earth Data',
    '© GEBCO Bathymetric Compilation Group 2019 · © terrestris',
  ],
}
// Kartdata WMS is CC BY 4.0. Request only named N50 layers, never mixed FKB/Geovekst layers.
const N50 = {
  name: '© Kartverket · N50 Kartdata · CC BY 4.0',
  attribution: '© Kartverket · N50 Kartdata · CC BY 4.0',
  url: 'https://www.kartverket.no/api-og-data/kartgrunnlag-fastlands-norge',
  lines: ['© Kartverket · N50 Kartdata · kartverket.no', 'CC BY 4.0 · creativecommons.org/licenses/by/4.0/'],
}
const N50_LAYERS = [
  'N50Arealdekkeflate', 'N50Vannflate', 'N50Bygningsflate', 'N50Vannkontur', 'N50Elver',
  'N50Hoydekurver', 'N50Veger', 'N50Jernbane', 'N50Turisthytte', 'N50Stedsnavn',
  'N50Terrenghoyde', 'N50Vannhoyde', 'N50Vegnavn',
].join(',')
const SIZE = 1024
const IMAGE_SIZE = 512
const EARTH = 6371008.8 // Spherical distances, matching the planner.
const MERCATOR = 6378137 // Radius used by EPSG:3857.
const WORLD = 2 * Math.PI * MERCATOR
const DEG = Math.PI / 180
const MAX_LATITUDE = Math.atan(Math.sinh(Math.PI)) / DEG
const OBSERVED = '#124e79'
const ESTIMATED = '#a94b00'

function projectedY(latitude) {
  return MERCATOR * Math.asinh(Math.tan(latitude * DEG))
}

// EPSG:3857 offsets from the marker, keeping Fiji and the Aleutians contiguous.
function destinationOffset(data, bearing, distance) {
  const angle = distance / EARTH
  const start = data.lat * DEG
  const heading = bearing * DEG
  const sinLat = Math.sin(start) * Math.cos(angle) + Math.cos(start) * Math.sin(angle) * Math.cos(heading)
  const lat = Math.asin(Math.max(-1, Math.min(1, sinLat)))
  const lonDelta = Math.atan2(Math.sin(heading) * Math.sin(angle) * Math.cos(start), Math.cos(angle) - Math.sin(start) * Math.sin(lat))
  return { x: MERCATOR * lonDelta, y: projectedY(lat / DEG) - projectedY(data.lat) }
}

export function fieldMapView(data) {
  if (!Number.isFinite(data.lat) || Math.abs(data.lat) > MAX_LATITUDE ||
      !Number.isFinite(data.lon) || Math.abs(data.lon) > 180) throw new RangeError('Outside map coverage')
  const radius = data.r ?? 0
  if (!Number.isFinite(radius) || radius < 0 || Math.abs(data.lat) + radius / EARTH / DEG >= MAX_LATITUDE) {
    throw new RangeError('Search area outside map coverage')
  }

  const ring = []
  const cosLat = Math.cos(data.lat * DEG)
  const mercatorToGround = cosLat * EARTH / MERCATOR
  let span = 700 / mercatorToGround
  if (radius > 0) {
    for (let bearing = 0; bearing < 360; bearing += 5) {
      const offset = destinationOffset(data, bearing, radius)
      ring.push(offset)
      span = Math.max(span, Math.abs(offset.x) * 2.65, Math.abs(offset.y) * 2.65)
    }
  }
  const centerX = data.lon * DEG * MERCATOR
  const centerY = projectedY(data.lat)
  if (span > WORLD || Math.abs(centerY) + span / 2 > WORLD / 2) throw new RangeError('Map extent outside coverage')
  const west = centerX - span / 2
  const east = centerX + span / 2
  const south = centerY - span / 2
  const north = centerY + span / 2

  // Web Map Service bounding boxes end at the antimeridian. Request both halves
  // in that case, and assemble them into the same continuous image.
  const seam = west < -WORLD / 2 ? -WORLD / 2 : WORLD / 2
  const edges = west < seam && seam < east ? [west, seam, east] : [west, east]
  const parts = []
  for (let i = 1; i < edges.length; i++) {
    const left = edges[i - 1]
    const right = edges[i]
    const start = Math.round((left - west) / span * IMAGE_SIZE)
    const end = Math.round((right - west) / span * IMAGE_SIZE)
    if (end === start) continue
    const wrap = Math.floor(((left + right) / 2 + WORLD / 2) / WORLD) * WORLD
    const bbox = [left - wrap, south, right - wrap, north].map(n => n.toFixed(5)).join(',')
    const query = new URLSearchParams({
      SERVICE: 'WMS', VERSION: '1.1.1', REQUEST: 'GetMap', LAYERS: 'OSM-WMS',
      STYLES: '', SRS: 'EPSG:3857', FORMAT: 'image/png', EXCEPTIONS: 'application/vnd.ogc.se_xml',
      WIDTH: String(end - start), HEIGHT: String(IMAGE_SIZE), BBOX: bbox,
    })
    parts.push({ start, width: end - start, url: WMS + '?' + query })
  }
  return { parts, span, ring, metresPerPixel: span * mercatorToGround / SIZE }
}

async function readMapImage(part, signal) {
  const response = await fetch(part.url, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
  if (!response.ok || !/^image\/png\b/i.test(response.headers.get('content-type') || '')) {
    throw new Error('Map image unavailable')
  }
  const blob = await response.blob()
  const url = URL.createObjectURL(blob)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    if (img.naturalWidth !== part.width || img.naturalHeight !== IMAGE_SIZE) throw new Error('Incomplete map image')
    return img
  } finally {
    URL.revokeObjectURL(url)
  }
}

function drawOverlays(ctx, data, view) {
  ctx.save()
  ctx.translate(SIZE / 2, SIZE / 2)
  const toPixels = SIZE / view.span
  if (view.ring.length) {
    ctx.beginPath()
    view.ring.forEach(({ x, y }, index) => {
      if (index === 0) ctx.moveTo(x * toPixels, -y * toPixels)
      else ctx.lineTo(x * toPixels, -y * toPixels)
    })
    ctx.closePath()
    ctx.fillStyle = 'rgba(221, 128, 32, .11)'
    ctx.fill()
    ctx.lineWidth = 7
    ctx.strokeStyle = 'rgba(255, 255, 255, .9)'
    ctx.stroke()
    ctx.lineWidth = 4
    ctx.strokeStyle = ESTIMATED
    ctx.setLineDash([13, 9])
    ctx.stroke()
    if (Number.isFinite(data.axis)) {
      ctx.beginPath()
      ctx.moveTo(0, 0)
      // A true course projects to a curve on larger Mercator map sheets.
      for (let i = 1; i <= 24; i++) {
        const { x, y } = destinationOffset(data, data.axis, data.r * i / 24)
        ctx.lineTo(x * toPixels, -y * toPixels)
      }
      ctx.stroke()
    }
  }
  ctx.setLineDash([])
  if (Number.isFinite(data.dir)) {
    ctx.save()
    ctx.rotate(data.dir * DEG)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -80)
    ctx.moveTo(-11, -64)
    ctx.lineTo(0, -80)
    ctx.lineTo(11, -64)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 11
    ctx.stroke()
    ctx.strokeStyle = OBSERVED
    ctx.lineWidth = 6
    ctx.stroke()
    ctx.restore()
  }
  ctx.beginPath()
  ctx.arc(0, 0, 11, 0, 2 * Math.PI)
  ctx.fillStyle = '#bc302e'
  ctx.fill()
  ctx.lineWidth = 4
  ctx.strokeStyle = '#fff'
  ctx.stroke()
  ctx.restore()
}

function drawFurniture(ctx, metresPerPixel, source) {
  ctx.fillStyle = 'rgba(255,255,255,.93)'
  ctx.fillRect(SIZE - 72, 14, 56, 85)
  ctx.fillStyle = '#172a31'
  ctx.font = 'bold 27px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('N', SIZE - 44, 46)
  ctx.beginPath()
  ctx.moveTo(SIZE - 44, 51)
  ctx.lineTo(SIZE - 32, 84)
  ctx.lineTo(SIZE - 44, 78)
  ctx.lineTo(SIZE - 56, 84)
  ctx.closePath()
  ctx.fill()

  const target = metresPerPixel * 190
  const magnitude = 10 ** Math.floor(Math.log10(target))
  const distance = [5, 2, 1].find(step => step * magnitude <= target) * magnitude
  const width = distance / metresPerPixel
  const scaleText = distance >= 1000 ? distance / 1000 + ' km' : distance + ' m'
  ctx.fillStyle = 'rgba(255,255,255,.94)'
  ctx.fillRect(0, SIZE - 125, width + 52, 60)
  ctx.fillRect(0, SIZE - 66, SIZE, 66)
  ctx.fillStyle = '#172a31'
  ctx.textAlign = 'left'
  ctx.font = 'bold 26px system-ui, sans-serif'
  ctx.fillText(scaleText, 18, SIZE - 98)
  ctx.beginPath()
  ctx.moveTo(18, SIZE - 89)
  ctx.lineTo(18, SIZE - 80)
  ctx.lineTo(18 + width, SIZE - 80)
  ctx.lineTo(18 + width, SIZE - 89)
  ctx.lineWidth = 4
  ctx.strokeStyle = '#172a31'
  ctx.stroke()
  ctx.font = '22px system-ui, sans-serif'
  source.lines.forEach((line, i) => ctx.fillText(line, 16, SIZE - 39 + i * 27, SIZE - 32))
}

async function loadImages(parts, signal, timeout) {
  const controller = new AbortController()
  const cancel = () => controller.abort()
  if (signal?.aborted) cancel()
  signal?.addEventListener('abort', cancel, { once: true })
  const timer = setTimeout(cancel, timeout)
  try {
    const images = await Promise.all(parts.map(part => readMapImage(part, controller.signal)))
    if (controller.signal.aborted) throw new DOMException('Map request aborted', 'AbortError')
    return images
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', cancel)
    controller.abort()
  }
}

export function n50Request(data, view) {
  // GetCapabilities' advertised bounding box includes neighbouring countries.
  // Confirm actual coverage from the transparent map response before using it.
  if (data.lat < 57.088087 || data.lat > 71.891239 || data.lon < -2.560072 || data.lon > 33.020085 ||
      view.parts.length !== 1) return null
  const query = new URL(view.parts[0].url).searchParams
  query.set('LAYERS', N50_LAYERS)
  query.set('TRANSPARENT', 'TRUE')
  return { ...view.parts[0], url: 'https://wms.geonorge.no/skwms1/wms.kartdata?' + query }
}

export function hasN50Coverage(pixels) {
  let missing = 0
  let hasDetails = false
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 32) missing++
    if (Math.abs(pixels[i] - pixels[0]) + Math.abs(pixels[i + 1] - pixels[1]) + Math.abs(pixels[i + 2] - pixels[2]) > 30) {
      hasDetails = true
    }
  }
  // Allow hairline antialiasing along adjoining shapes, but reject partial border maps.
  return hasDetails && missing <= pixels.length / 4 * 0.001
}

async function loadBasemap(data, view, signal) {
  const request = n50Request(data, view)
  if (request) {
    try {
      const images = await loadImages([request], signal, 8000)
      const probe = document.createElement('canvas')
      probe.width = IMAGE_SIZE
      probe.height = IMAGE_SIZE
      const ctx = probe.getContext('2d')
      ctx.drawImage(images[0], 0, 0)
      if (hasN50Coverage(ctx.getImageData(0, 0, IMAGE_SIZE, IMAGE_SIZE).data)) return { source: N50, images }
    } catch (error) {
      if (signal?.aborted) throw error
    }
  }
  return { source: GLOBAL, images: await loadImages(view.parts, signal, 25000) }
}

export async function renderFieldMap(canvas, data, { signal } = {}) {
  const view = fieldMapView(data)
  const { source, images } = await loadBasemap(data, view, signal)
  if (signal?.aborted) throw new DOMException('Map request aborted', 'AbortError')
  canvas.width = SIZE
  canvas.height = SIZE
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, SIZE, SIZE)
  view.parts.forEach((part, index) => {
    ctx.drawImage(images[index], part.start * SIZE / IMAGE_SIZE, 0, part.width * SIZE / IMAGE_SIZE, SIZE)
  })
  drawOverlays(ctx, data, view)
  drawFurniture(ctx, view.metresPerPixel, source)
  return source
}
