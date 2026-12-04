// Swipe resolution shared across gesture surfaces.
export const SWIPE_THRESHOLD = 72

export function resolveSwipe(dx, threshold = SWIPE_THRESHOLD) {
  if (dx <= -threshold) return 'left'
  if (dx >= threshold) return 'right'
  return null
}

// Gesture paging belongs to the phone layout (<= 550px). Above this width,
// selecting and copying text takes priority; footer controls handle paging.
export const GESTURE_MAX_WIDTH = 550

export function swipeEnabled(viewportWidth) {
  return viewportWidth <= GESTURE_MAX_WIDTH
}
