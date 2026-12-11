import { coordinates, fieldDetails } from './feltkart-data.js'
import { copy } from './feltkart-tekst.js'

function drawKey(ctx, key, x, y) {
  ctx.save()
  ctx.lineWidth = 4
  ctx.beginPath()
  if (key === 'point' || key === 'r') {
    ctx.arc(x, y, 11, 0, 2 * Math.PI)
    if (key === 'point') {
      ctx.fillStyle = '#bc302e'
      ctx.fill()
    } else {
      ctx.strokeStyle = '#a94b00'
      ctx.setLineDash([7, 4])
      ctx.stroke()
    }
  } else if (key === 'dir' || key === 'axis') {
    ctx.strokeStyle = key === 'dir' ? '#124e79' : '#a94b00'
    ctx.setLineDash(key === 'dir' ? [] : [6, 3])
    ctx.moveTo(x - 12, y)
    ctx.lineTo(x + 12, y)
    if (key === 'dir') {
      ctx.moveTo(x + 5, y - 6)
      ctx.lineTo(x + 12, y)
      ctx.lineTo(x + 5, y + 6)
    }
    ctx.stroke()
  }
  ctx.restore()
}

// Store both the map and the field notes in the file, so it needs no web fonts or connection.
export function mapImage(map, data, lang) {
  const page = document.createElement('canvas')
  page.width = map.width
  const ctx = page.getContext('2d')
  const text = copy[lang]
  const rows = [{ key: 'point', label: text.point, value: coordinates(data) }, ...fieldDetails(data, lang)]
  const margin = 36
  const labelFont = '500 28px system-ui, sans-serif'
  const noteFont = '400 26px system-ui, sans-serif'
  const note = []
  if (data.r !== undefined) {
    ctx.font = noteFont
    // Japanese paragraphs wrap between characters, European languages between words.
    const separator = lang === 'ja' ? '' : ' '
    let line = ''
    for (const token of text.note.split(separator)) {
      const next = line ? line + separator + token : token
      if (line && ctx.measureText(next).width > page.width - 2 * margin) {
        note.push(line)
        line = token
      } else line = next
    }
    note.push(line)
  }

  const headerHeight = 100
  const rowHeight = 64
  page.height = headerHeight + map.height + 32 + rows.length * rowHeight + note.length * 38 + 22
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, page.width, page.height)
  ctx.fillStyle = '#193b2c'
  ctx.font = '650 42px system-ui, sans-serif'
  ctx.fillText(text.title, margin, 65)
  ctx.fillStyle = '#43574c'
  ctx.textAlign = 'right'
  ctx.font = '600 28px system-ui, sans-serif'
  ctx.fillText('Mini5Planner', page.width - margin, 62)
  ctx.textAlign = 'left'
  ctx.drawImage(map, 0, headerHeight)
  let y = headerHeight + map.height + 32
  for (const row of rows) {
    ctx.fillStyle = '#dce4de'
    ctx.fillRect(margin, y, page.width - 2 * margin, 1)
    drawKey(ctx, row.key, margin + 12, y + 30)
    ctx.fillStyle = '#33463d'
    ctx.font = labelFont
    ctx.fillText(row.label, margin + 39, y + 40, page.width * 0.51 - margin - 39)
    ctx.fillStyle = '#14291d'
    ctx.font = '600 29px system-ui, sans-serif'
    ctx.textAlign = 'right'
    ctx.fillText(row.value, page.width - margin, y + 40, page.width * 0.49 - margin - 8)
    ctx.textAlign = 'left'
    y += rowHeight
  }
  ctx.font = noteFont
  ctx.fillStyle = '#394d40'
  for (const line of note) {
    ctx.fillText(line, margin, y + 26)
    y += 38
  }
  return new Promise((resolve, reject) => page.toBlob(blob => {
    if (blob) resolve(blob)
    else reject(new Error('PNG'))
  }, 'image/png'))
}
