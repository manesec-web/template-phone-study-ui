// Item list builders, shuffling, and sentence highlight segmentation.
import { ASPECTS, SAMPLE_UNITS, aspectName } from './sample-data.js'

export function shuffleItems(list, rng = Math.random) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function collectSelectedUnits(selectedUnits, unitsData = SAMPLE_UNITS) {
  const set = new Set(selectedUnits)
  return unitsData
    .filter((u) => set.has(u.unit) && u.items.length > 0)
    .sort((a, b) => a.unit - b.unit)
}

export function buildReaderItems(selectedUnits, unitsData = SAMPLE_UNITS) {
  const out = []
  for (const unit of collectSelectedUnits(selectedUnits, unitsData)) {
    for (const item of unit.items) {
      out.push({
        id: item.id,
        unit: item.unit,
        unitTitle: unit.title,
        category: item.category,
        aspects: item.aspects,
      })
    }
  }
  return out
}

export function buildCardItems(modeSettings, unitsData = SAMPLE_UNITS, rng = Math.random) {
  const targetOrder = ASPECTS.map((a) => a.id).filter((id) => modeSettings.to.includes(id))
  const list = []
  for (const unit of collectSelectedUnits(modeSettings.units, unitsData)) {
    for (const item of unit.items) {
      for (const targetAspect of targetOrder) {
        const source = item.aspects[modeSettings.from]
        const target = item.aspects[targetAspect]
        if (!source || !target) continue
        if (modeSettings.skipErrorItems && target.errorFlag) continue
        list.push({
          id: `${item.id}-${targetAspect}`,
          unit: item.unit,
          category: item.category,
          fromAspect: modeSettings.from,
          targetAspect,
          source,
          target,
        })
      }
    }
  }
  return shuffleItems(list, rng)
}

export function buildQuizItems(modeSettings, unitsData = SAMPLE_UNITS, rng = Math.random) {
  return buildCardItems(modeSettings, unitsData, rng)
}

export function orderedAspectsForReader(item, readerSettings) {
  if (!item?.aspects) return []
  const { defaultAspect, displayAspects, skipErrorItems } = readerSettings
  const selected = new Set(displayAspects)
  const orderedIds = [
    defaultAspect,
    ...ASPECTS.map((a) => a.id).filter((id) => id !== defaultAspect),
  ]
  const blocks = []
  for (const id of orderedIds) {
    if (!selected.has(id)) continue
    const data = item.aspects[id]
    if (!data) continue
    if (skipErrorItems && data.errorFlag) continue
    blocks.push({
      id,
      name: aspectName(id),
      isDefault: id === defaultAspect,
      data,
    })
  }
  if (blocks.length > 0) {
    blocks[0] = { ...blocks[0], isDefault: true }
  }
  return blocks
}

// Split a sentence into plain and highlighted segments (case-insensitive exact hit).
export function sentenceParts(text, hit) {
  if (!text || !hit) return [{ text: text ?? '', hit: false }]
  const lowerText = text.toLowerCase()
  const lowerHit = hit.toLowerCase()
  const parts = []
  let cursor = 0
  let pos = lowerText.indexOf(lowerHit, cursor)
  if (pos === -1) return [{ text, hit: false }]
  while (pos !== -1) {
    if (pos > cursor) {
      parts.push({ text: text.slice(cursor, pos), hit: false })
    }
    parts.push({ text: text.slice(pos, pos + hit.length), hit: true })
    cursor = pos + hit.length
    pos = lowerText.indexOf(lowerHit, cursor)
  }
  if (cursor < text.length) {
    parts.push({ text: text.slice(cursor), hit: false })
  }
  return parts
}
