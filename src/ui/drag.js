// Finger-tracking drag geometry and direction naming.
import { SWIPE_THRESHOLD, resolveSwipe } from './swipe.js'

export const DRAG_AXIS_THRESHOLD = 8

export function dragAxis(dx, dy, threshold = DRAG_AXIS_THRESHOLD) {
  if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return null
  return Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
}

export function paintRowOffset(row, x) {
  if (row) row.style.transform = `translateX(${x}px)`
}

export function dragShift(dx, { canPrev, canNext, width }) {
  if (dx > 0 && !canPrev) return 0
  if (dx < 0 && !canNext) return 0
  const max = Math.max(width, 0)
  return Math.min(Math.max(dx, -max), max)
}

export function dragDirection(dx, { canPrev, canNext, threshold = SWIPE_THRESHOLD } = {}) {
  const gesture = resolveSwipe(dx, threshold)
  if (!gesture) return null
  if (gesture === 'right' && !canPrev) return null
  if (gesture === 'left' && !canNext) return null
  return gesture === 'left' ? 'next' : 'prev'
}
