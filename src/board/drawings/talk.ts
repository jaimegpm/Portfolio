import type { Gaze } from '../gaze'
import { block, CYAN, dot, GREEN, MAGENTA, RED, type Motion, type Piece } from '../piece'

function float(delay: number) {
  return (time: number): Motion => ({ y: Math.sin(time * 1.1 + delay) * 1.6 })
}

function write(index: number) {
  return (time: number): Motion => ({
    y: Math.sin(time * 1.1) * 1.6 - Math.max(0, Math.sin(time * 4 - index * 0.7)) * 3,
  })
}

function look(_time: number, gaze: Gaze): Motion {
  return { x: gaze.x * 1.5, y: gaze.y * 1.3, height: gaze.open }
}

export const talk: Piece[] = [
  block(CYAN, 2, 8, 66, 50, [25, 25, 25, 2], { animate: float(0) }),
  block(MAGENTA, 32, 40, 66, 50, [25, 25, 2, 25], { animate: float(2) }),
  ...[0, 1, 2].map((index) => dot(RED, 18 + index * 12, 27, 6.4, { animate: write(index) })),
  dot(GREEN, 57, 66, 6, { animate: look }),
  dot(GREEN, 75, 66, 6, { animate: look }),
  block(GREEN, 55, 74, 22, 9, [1, 1, 9, 9]),
]
