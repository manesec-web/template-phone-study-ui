// Mode settings, validation, and locked-chip helpers. Pure functions only.
import { ASPECTS } from './sample-data.js'

export const EMPTY_UNIT_HINT = '該課沒有學習項目'
export const LOCKED_TARGET_HINT = '這和「來源」的類型相同，不能選為「目標」'
export const LOCKED_DEFAULT_HINT = '這是預設顯示類型，必須顯示，不能取消'

const ALL_ASPECT_IDS = ASPECTS.map((a) => a.id)
const DEFAULT_SELECTED_UNITS = [1, 2]

export function defaultSettings() {
  return {
    reader: {
      units: [...DEFAULT_SELECTED_UNITS],
      defaultAspect: 'basic',
      displayAspects: [...ALL_ASPECT_IDS],
      showReading: true,
      skipErrorItems: false,
    },
    card: {
      units: [...DEFAULT_SELECTED_UNITS],
      from: 'basic',
      to: ['extended'],
      showCategory: true,
      showReading: true,
      skipErrorItems: false,
    },
    quiz: {
      units: [...DEFAULT_SELECTED_UNITS],
      from: 'basic',
      to: ['extended'],
      autoSubmit: true,
      revealAfter: 3,
      showReading: true,
      skipErrorItems: false,
    },
  }
}

export function normalizeSettings(raw) {
  const base = defaultSettings()
  if (!raw || typeof raw !== 'object') return base

  if (raw.reader && typeof raw.reader === 'object') {
    const r = raw.reader
    if (Array.isArray(r.units)) base.reader.units = cleanUnits(r.units)
    if (ALL_ASPECT_IDS.includes(r.defaultAspect)) base.reader.defaultAspect = r.defaultAspect
    if (Array.isArray(r.displayAspects)) {
      const cleaned = r.displayAspects.filter((id) => ALL_ASPECT_IDS.includes(id))
      if (cleaned.length > 0) base.reader.displayAspects = [...new Set(cleaned)]
    }
    if (!base.reader.displayAspects.includes(base.reader.defaultAspect)) {
      base.reader.displayAspects = [base.reader.defaultAspect, ...base.reader.displayAspects]
    }
    if (typeof r.showReading === 'boolean') base.reader.showReading = r.showReading
    if (typeof r.skipErrorItems === 'boolean') base.reader.skipErrorItems = r.skipErrorItems
  }

  for (const mode of ['card', 'quiz']) {
    const src = raw[mode]
    if (!src || typeof src !== 'object') continue
    const dst = base[mode]
    if (Array.isArray(src.units)) dst.units = cleanUnits(src.units)
    if (ALL_ASPECT_IDS.includes(src.from)) dst.from = src.from
    if (Array.isArray(src.to)) {
      dst.to = [...new Set(src.to.filter((id) => ALL_ASPECT_IDS.includes(id) && id !== dst.from))]
    }
    if (typeof src.showReading === 'boolean') dst.showReading = src.showReading
    if (typeof src.skipErrorItems === 'boolean') dst.skipErrorItems = src.skipErrorItems
    if (mode === 'card' && typeof src.showCategory === 'boolean') {
      dst.showCategory = src.showCategory
    }
    if (mode === 'quiz') {
      if (typeof src.autoSubmit === 'boolean') dst.autoSubmit = src.autoSubmit
      if (Number.isInteger(src.revealAfter) && src.revealAfter >= 1 && src.revealAfter <= 5) {
        dst.revealAfter = src.revealAfter
      }
    }
  }

  return base
}

function cleanUnits(list) {
  return [...new Set(list.filter((n) => Number.isInteger(n) && n > 0))].sort((a, b) => a - b)
}

export function canStart(settings, mode) {
  const modeSettings = settings?.[mode]
  if (!modeSettings) return false
  if (!Array.isArray(modeSettings.units) || modeSettings.units.length === 0) return false
  if (mode === 'reader') return true
  return Array.isArray(modeSettings.to) && modeSettings.to.length > 0
}

export function startHint(settings, mode) {
  const modeSettings = settings?.[mode]
  if (!modeSettings || !modeSettings.units?.length) {
    return '請至少選擇一門課程才可以開始'
  }
  if (mode !== 'reader' && (!modeSettings.to || modeSettings.to.length === 0)) {
    return '請至少選擇一個目標才可以開始'
  }
  return ''
}

export function targetChips(fromId, toIds = []) {
  return ASPECTS.map((aspect) => {
    const locked = aspect.id === fromId
    return {
      id: aspect.id,
      name: aspect.name,
      locked,
      on: !locked && toIds.includes(aspect.id),
    }
  })
}

export function toggleTarget(currentTo, targetId, fromId) {
  if (targetId === fromId) return currentTo
  if (currentTo.includes(targetId)) {
    return currentTo.filter((id) => id !== targetId)
  }
  return [...currentTo, targetId]
}

export function nextSelectAllTargets(currentTo, fromId) {
  const available = ALL_ASPECT_IDS.filter((id) => id !== fromId)
  const allSelected = available.every((id) => currentTo.includes(id))
  if (!allSelected) return available
  const fallback = fromId === 'basic' ? 'extended' : 'basic'
  return [fallback]
}

export function selectAllTargetsLabel(currentTo, fromId) {
  const available = ALL_ASPECT_IDS.filter((id) => id !== fromId)
  const allSelected = available.every((id) => currentTo.includes(id))
  return allSelected ? '取消全選' : '全選'
}

export function selectAllUnitsLabel(units, selectedUnits) {
  const available = units.filter((u) => u.hasItems).map((u) => u.unit)
  if (available.length === 0) return '全選'
  const allSelected = available.every((u) => selectedUnits.includes(u))
  return allSelected ? '取消全選' : '全選'
}

export function selectAllDisplayLabel(displayAspects) {
  return displayAspects.length >= ALL_ASPECT_IDS.length ? '取消全選' : '全選'
}

export function nextSelectAllDisplayAspects(displayAspects, defaultAspect) {
  if (displayAspects.length >= ALL_ASPECT_IDS.length) {
    return [defaultAspect]
  }
  return [...ALL_ASPECT_IDS]
}
