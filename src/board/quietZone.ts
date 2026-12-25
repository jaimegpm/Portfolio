import { smoothstep } from '@/lib/math'
import { trackBox, untrackBox, type Box } from '@/scroll/layout'

let zone: Box | null = null

// Clears the pieces away while a block of plain text is being read.
export function setQuietZone(element: Element) {
  zone = trackBox(element)
  return () => {
    zone = null
    untrackBox(element)
  }
}

export function measureCalm(viewportHeight: number) {
  if (!zone) return 1
  const top = zone.top - window.scrollY
  const bottom = top + zone.height
  const distance = Math.max(0, top - viewportHeight * 0.62, viewportHeight * 0.3 - bottom)
  return smoothstep(0, viewportHeight * 0.3, distance)
}
