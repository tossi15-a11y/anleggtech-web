import { copy } from './feltkart-tekst.js'

const maxRadius = Math.PI * 6371008.8

export function fieldLanguage(hash, fallback = 'en') {
  const requested = new URLSearchParams(hash.slice(1)).get('lang')
  for (const candidate of [requested, fallback]) {
    const code = candidate?.toLowerCase().split(/[-_]/)[0]
    if (code === 'no' || code === 'nn') return 'nb'
    if (Object.prototype.hasOwnProperty.call(copy, code)) return code
  }
  return 'en'
}

function numberInRange(value, lower, upper) {
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value ?? '')) return null
  const result = Number(value)
  return Number.isFinite(result) && result >= lower && result <= upper ? result : null
}

function validTime(value) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(value)) return false
  const milliseconds = Date.parse(value)
  return Number.isFinite(milliseconds) && new Date(milliseconds).toISOString().slice(0, 19) === value.slice(0, 19)
}

export function parseFieldMap(hash) {
  if (!hash.startsWith('#') || hash.length > 2048) return null
  const fields = new URLSearchParams(hash.slice(1))
  if (fields.get('v') !== '1' || [...fields.keys()].some(key => fields.getAll(key).length !== 1)) return null
  const lat = numberInRange(fields.get('lat'), -90, 90)
  const lon = numberInRange(fields.get('lon'), -180, 180)
  if (lat === null || lon === null) return null
  const result = { lat, lon }
  if (fields.has('t')) {
    const t = fields.get('t')
    if (!validTime(t)) return null
    result.t = t
  }
  for (const key of ['dir', 'r', 'axis']) {
    if (!fields.has(key)) continue
    const value = numberInRange(fields.get(key), 0, key === 'r' ? maxRadius : 360)
    if (value === null || (key === 'axis' && !fields.has('r'))) return null
    result[key] = key === 'r' ? value : value % 360
  }
  return result
}

export function fieldDetails(data, lang) {
  const rows = []
  const text = copy[lang]
  if (data.t !== undefined) {
    const time = new Intl.DateTimeFormat(lang, {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'UTC', hourCycle: 'h23',
    }).format(new Date(data.t))
    rows.push({ key: 't', label: text.t, value: time + ' UTC' })
  }
  for (const key of ['dir', 'r', 'axis']) {
    if (data[key] === undefined) continue
    const value = data[key].toLocaleString(lang, { maximumFractionDigits: 1 })
    rows.push({ key, label: text[key], value: value + (key === 'r' ? ' m' : '°') })
  }
  return rows
}

export function coordinates(data) {
  return data.lat.toFixed(6) + ', ' + data.lon.toFixed(6)
}
