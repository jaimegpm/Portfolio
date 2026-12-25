import { trackBox, untrackBox } from '@/scroll/layout'

import type { Plates } from './plates'
import type { Surface } from './surface'

// Where the 100 by 100 board of a drawing sits on the page.
export interface Frame {
  x: number
  y: number
  scale: number
}

// A place of the page where the pieces come together.
export interface Stop {
  center: () => number
  frame: () => Frame
  plates: () => Plates
  // A drawing that does not move with the page brings its own canvas.
  surface?: Surface
}

const stops = new Set<Stop>()

export function addStop(stop: Stop) {
  stops.add(stop)
  return () => {
    stops.delete(stop)
  }
}

export function addDrawing(element: Element, plates: Plates) {
  const box = trackBox(element)
  const remove = addStop({
    center: () => box.top + box.height / 2,
    frame: () => ({ x: box.left, y: box.top, scale: box.width / 100 }),
    plates: () => plates,
  })
  return () => {
    remove()
    untrackBox(element)
  }
}

export interface Leg {
  from: Stop
  to: Stop
  progress: number
}

// Finds the two stops around a point of the page and how far it is between them.
export function findLeg(position: number): Leg | null {
  let before: Stop | null = null
  let after: Stop | null = null
  let start = -Infinity
  let end = Infinity

  for (const stop of stops) {
    const center = stop.center()
    if (center <= position && center > start) {
      before = stop
      start = center
    } else if (center > position && center < end) {
      after = stop
      end = center
    }
  }

  const from = before ?? after
  if (!from) return null
  if (!before || !after) return { from, to: from, progress: 0 }
  return { from: before, to: after, progress: (position - start) / (end - start) }
}
