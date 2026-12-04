// Stateful Vue composable wrapping window.js for Reader and Card screens.
import { ref, watch } from 'vue'
import { CURRENT_SLOT, shiftWindow, windowSlots } from './window.js'

export function usePagingWindow(session, size) {
  let total = session.items.length
  const slots = ref(windowSlots(total, session.index, size))

  function clampIndex() {
    const count = session.items.length
    if (count <= 0) return 0
    return Math.min(Math.max(session.index, 0), count - 1)
  }

  function sync() {
    const count = session.items.length
    if (count !== total || slots.value.length !== size) {
      total = count
      slots.value = windowSlots(count, clampIndex(), size)
      return
    }
    let guard = 0
    while (slots.value[CURRENT_SLOT] !== clampIndex() && guard <= size) {
      const direction = slots.value[CURRENT_SLOT] < clampIndex() ? 'next' : 'prev'
      const moved = shiftWindow(slots.value, count, direction)
      if (!moved) break
      slots.value = moved
      guard += 1
    }
  }

  watch(() => [session.items.length, session.index], sync, { immediate: true })

  return slots
}
