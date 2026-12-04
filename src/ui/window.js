// The sliding paging window: keeps neighbouring items pre-mounted around the
// current slot (index 2, 0-based) so turns never mount/unmount mid-slide.

export const CARD_WINDOW = 9
export const READER_WINDOW = 5
export const CURRENT_SLOT = 2
export const PAGING_GAP = 24

export function windowSlots(total, index, size) {
  const slots = new Array(size).fill(null)
  if (total <= 0) return slots
  const at = Math.min(Math.max(index, 0), total - 1)
  for (let slot = 0; slot < size; slot++) {
    const item = at - CURRENT_SLOT + slot
    if (item >= 0 && item < total) slots[slot] = item
  }
  return slots
}

export function windowOffset(slot) {
  return (slot - CURRENT_SLOT) * 100
}

export function windowGap(slot) {
  return (slot - CURRENT_SLOT) * PAGING_GAP
}

export function slotKey(at, slot) {
  return at === null ? `empty-${slot}` : `item-${at}`
}

export function shiftWindow(slots, total, direction) {
  const size = slots.length
  const index = slots[CURRENT_SLOT]
  if (index === null) return null
  if (direction === 'next') {
    if (index >= total - 1) return null
    const back = index + size - CURRENT_SLOT
    return [...slots.slice(1), back < total ? back : null]
  }
  if (direction === 'prev') {
    if (index <= 0) return null
    const front = index - CURRENT_SLOT - 1
    return [front >= 0 ? front : null, ...slots.slice(0, size - 1)]
  }
  return null
}
