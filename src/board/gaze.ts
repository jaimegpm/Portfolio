import { damp } from '@/lib/math'

export interface Gaze {
  x: number
  y: number
  open: number
}

const BLINK_EVERY = 3.7
const BLINK_LENGTH = 0.16

const pointer = { x: 0, y: 0, seen: false }

export function watchPointer() {
  const follow = (event: PointerEvent) => {
    pointer.x = event.clientX
    pointer.y = event.clientY
    pointer.seen = true
  }
  window.addEventListener('pointermove', follow, { passive: true })
  return () => window.removeEventListener('pointermove', follow)
}

// The eyes follow the pointer, or wander when there is none.
export function moveGaze(gaze: Gaze, time: number, delta: number) {
  const x = pointer.seen ? (pointer.x / window.innerWidth) * 2 - 1 : Math.sin(time * 0.6)
  const y = pointer.seen ? (pointer.y / window.innerHeight) * 2 - 1 : Math.sin(time * 0.43)
  const blink = time % BLINK_EVERY

  gaze.x = damp(gaze.x, x, 6, delta)
  gaze.y = damp(gaze.y, y, 6, delta)
  gaze.open = blink < BLINK_LENGTH ? Math.max(0.12, Math.abs((blink / BLINK_LENGTH) * 2 - 1)) : 1
}
