import { renderFieldMap } from './feltkart-map.js'
import { copy } from './feltkart-tekst.js'
import { coordinates, fieldDetails, fieldLanguage, parseFieldMap } from './feltkart-data.js'
import { mapImage } from './feltkart-bilde.js'

const get = id => document.getElementById(id)
let active
let imageUrl

const unsupported = {
  nb: 'Kartgrunnlaget dekker ikke dette utsnittet.', en: 'This area extends beyond the available map.',
  de: 'Dieser Ausschnitt liegt außerhalb des verfügbaren Kartenbereichs.', fr: 'Cette zone dépasse la couverture de la carte.',
  es: 'Esta zona supera la cobertura del mapa.', pt: 'Esta área ultrapassa a cobertura do mapa.',
  it: 'Questa zona supera la copertura della mappa.', nl: 'Dit gebied valt buiten de kaartdekking.',
  pl: 'Ten obszar wykracza poza zasięg mapy.', ja: 'この範囲は地図の表示可能な領域を超えています。',
}

function showRows(data, lang) {
  get('coords').textContent = coordinates(data)
  get('observations').replaceChildren(...fieldDetails(data, lang).map(row => {
    const group = document.createElement('div')
    group.className = 'datum'
    const label = document.createElement('dt')
    if (row.key !== 't') {
      const key = document.createElement('span')
      key.className = 'key key-' + row.key
      key.setAttribute('aria-hidden', 'true')
      label.append(key)
    }
    label.append(row.label)
    const value = document.createElement('dd')
    value.textContent = row.value
    group.append(label, value)
    return group
  }))
  get('estimate-note').hidden = data.r === undefined
}

function enableSave(blob, data, text) {
  imageUrl = URL.createObjectURL(blob)
  const filename = 'mini5planner-' + data.lat.toFixed(5) + '_' + data.lon.toFixed(5) + '.png'
  const save = get('save')
  const download = get('download')
  for (const link of [save, download]) {
    link.href = imageUrl
    link.download = filename
  }
  const file = typeof File !== 'undefined' ? new File([blob], filename, { type: 'image/png' }) : null
  const share = file && navigator.canShare?.({ files: [file] }) && typeof navigator.share === 'function'
  save.textContent = text.save
  download.hidden = !share
  if (share) {
    save.onclick = async event => {
      event.preventDefault()
      const current = active
      try {
        await navigator.share({ files: [file], title: text.title })
      } catch (error) {
        if (current === active && error.name !== 'AbortError') download.click()
      }
    }
  }
  get('actions').hidden = false
}

async function load() {
  active?.abort()
  const { signal } = active = new AbortController()
  if (imageUrl) URL.revokeObjectURL(imageUrl)
  imageUrl = null
  get('actions').hidden = true
  get('save').onclick = null
  for (const id of ['save', 'download']) get(id).removeAttribute('href')
  get('map').hidden = true
  get('credits').hidden = true
  get('map-state').hidden = false
  get('retry').hidden = true

  const hash = location.hash
  const lang = fieldLanguage(hash, navigator.language)
  const text = copy[lang]
  document.documentElement.lang = lang
  document.title = text.title + ' · Mini5Planner'
  get('title').textContent = text.title
  get('position-label').textContent = text.point
  get('download').textContent = text.download
  get('save-hint').textContent = text.hint
  get('retry').textContent = text.retry
  get('estimate-note').textContent = text.note
  get('invalid').textContent = text.invalid
  const data = parseFieldMap(hash)
  get('invalid').hidden = Boolean(data)
  get('field').hidden = !data
  if (!data) return
  showRows(data, lang)
  get('map-message').textContent = text.loading
  try {
    // Render offscreen. An older, slower request may finish after the user opens a new link.
    const canvas = document.createElement('canvas')
    const source = await renderFieldMap(canvas, { ...data, lang }, { signal })
    if (signal.aborted) return
    const blob = await mapImage(canvas, data, lang)
    if (signal.aborted) return
    canvas.id = 'map'
    canvas.setAttribute('role', 'img')
    canvas.setAttribute('aria-label', text.title + ' · ' + coordinates(data))
    get('map').replaceWith(canvas)
    get('source').textContent = source.name || new URL(source.url).hostname
    get('source').href = source.url
    get('osm-credit').hidden = !source.attribution.includes('OpenStreetMap')
    get('credits').hidden = false
    get('map-state').hidden = true
    enableSave(blob, data, text)
  } catch (error) {
    if (signal.aborted) return
    get('map').hidden = true
    get('map-state').hidden = false
    get('map-message').textContent = error instanceof RangeError ? unsupported[lang] : text.error
    get('retry').hidden = error instanceof RangeError
  }
}

get('retry').addEventListener('click', load)
window.addEventListener('hashchange', load)
load()
