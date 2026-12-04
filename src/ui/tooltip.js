// Horizontal clamp for a tooltip centred over its anchor chip.
export function tooltipShift({ anchorCenterX, width, viewportWidth, margin = 8 }) {
  const viewport = Number(viewportWidth) || 0
  const tipWidth = Math.max(0, Number(width) || 0)
  const center = Number(anchorCenterX) || 0
  const edge = Math.max(0, Number(margin) || 0)
  const half = tipWidth / 2

  const minCenter = edge + half
  const maxCenter = viewport - edge - half
  if (maxCenter < minCenter) return viewport / 2 - center
  const clamped = Math.min(Math.max(center, minCenter), maxCenter)
  return clamped - center
}
