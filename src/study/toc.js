// Table-of-contents grouping, substring search, and match highlight helpers.
import { ASPECTS, aspectName } from './sample-data.js'

export function matchParts(text, query) {
  if (!text) return [{ text: '', highlight: false }]
  if (!query) return [{ text, highlight: false }]
  const lowerText = text.toLowerCase()
  const lowerQuery = query.toLowerCase()
  const idx = lowerText.indexOf(lowerQuery)
  if (idx === -1) return [{ text, highlight: false }]
  const parts = []
  if (idx > 0) parts.push({ text: text.slice(0, idx), highlight: false })
  parts.push({ text: text.slice(idx, idx + query.length), highlight: true })
  if (idx + query.length < text.length) {
    parts.push({ text: text.slice(idx + query.length), highlight: false })
  }
  return parts
}

export function filterTocGroups(items, currentIndex, rawQuery = '') {
  const query = String(rawQuery ?? '').trim()
  const lower = query.toLowerCase()
  const groups = new Map()

  items.forEach((item, index) => {
    ASPECTS.forEach((aspect, aspectIdx) => {
      const data = item.aspects?.[aspect.id]
      if (!data) return

      const unitMatch = lower !== '' && String(item.unit).includes(lower)
      const termMatch = lower !== '' && data.term.toLowerCase().includes(lower)
      const readingMatch = lower !== '' && (data.reading ?? '').toLowerCase().includes(lower)
      const meaningMatch = lower !== '' && (data.meaning ?? '').toLowerCase().includes(lower)

      if (lower !== '' && !unitMatch && !termMatch && !readingMatch && !meaningMatch) {
        return
      }

      if (!groups.has(item.unit)) {
        groups.set(item.unit, {
          unit: item.unit,
          title: item.unitTitle ?? '',
          rows: [],
        })
      }

      groups.get(item.unit).rows.push({
        index,
        aspectId: aspect.id,
        aspectName: aspectName(aspect.id),
        term: data.term,
        current: index === currentIndex && aspectIdx === 0,
        parts: termMatch ? matchParts(data.term, query) : [{ text: data.term, highlight: false }],
      })
    })
  })

  return [...groups.values()]
}
