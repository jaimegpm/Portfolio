import type { Gaze } from '../gaze'
import { BLACK, block, BLUE, CYAN, dot, MAGENTA, RED, YELLOW, type Motion, type Piece } from '../piece'

const SIZE = 18
const ROW = 20

function snip(side: number) {
  return (time: number): Motion => ({ x: side * Math.max(0, Math.sin(time * 5)) * 0.9 })
}

function rev(time: number): Motion {
  return { x: Math.sin(time * 1.6) * 1.2, y: Math.abs(Math.sin(time * 1.6)) * 0.6 }
}

function look(_time: number, gaze: Gaze): Motion {
  return { x: gaze.x * 1.1, y: gaze.y * 0.8, height: gaze.open }
}

function ride(time: number): Motion {
  return { y: -Math.abs(Math.sin(time * 5)) * 0.5 }
}

const scissors = (top: number) => [
  block(BLACK, 7.6, top, 2.6, 12.5, [1.3, 1.3, 0.4, 0.4], { rotation: 0.42, animate: snip(-1) }),
  block(BLACK, 7.8, top, 2.6, 12.5, [1.3, 1.3, 0.4, 0.4], { rotation: -0.42, animate: snip(1) }),
  dot(RED, 4.4, top + 14, 7.4, { thickness: 2, animate: snip(-1) }),
  dot(BLUE, 13.6, top + 14, 7.4, { thickness: 2, animate: snip(1) }),
]

const gauge = (top: number) => [
  dot(YELLOW, SIZE / 2, top + SIZE / 2, SIZE),
  dot(BLACK, SIZE / 2, top + SIZE / 2, SIZE, { thickness: 2 }),
  block(RED, 9.6, top + 3.6, 2, 7, 1, { rotation: 0.7, animate: rev }),
  dot(BLACK, SIZE / 2, top + SIZE / 2 + 1, 3.6),
]

const safe = (top: number) => [
  block(CYAN, 0, top, SIZE, 16, 3),
  block(BLACK, 0, top, SIZE, 16, 3, { thickness: 1.9 }),
  dot(BLACK, SIZE / 2, top + 8, 7, { thickness: 1.7 }),
  block(BLACK, 2.4, top + 15, 13.2, 2.6, [0, 0, 1.2, 1.2]),
]

const headset = (top: number) => [
  dot(MAGENTA, SIZE / 2, top + SIZE / 2, 14),
  dot(BLACK, SIZE / 2, top + SIZE / 2, SIZE - 1, { thickness: 1.8 }),
  block(CYAN, -0.6, top + 6, 4.6, 8, 2),
  block(CYAN, 14, top + 6, 4.6, 8, 2),
  dot(BLACK, 6.6, top + 8.6, 2.2, { animate: look }),
  dot(BLACK, 11.4, top + 8.6, 2.2, { animate: look }),
]

const bus = (top: number) => [
  block(RED, 0, top + 2.5, SIZE, 12, [3.4, 3.4, 1.6, 1.6], { animate: ride }),
  block(BLACK, 2, top + 5, 14, 3.8, 1, { animate: ride }),
  dot(BLACK, 4.6, top + 14.4, 4.4),
  dot(BLACK, 13.4, top + 14.4, 4.4),
]

// One icon for each name on the list, in the same order.
export const projects: Piece[] = [scissors, gauge, safe, headset, bus].flatMap((draw, row) =>
  draw(row * ROW + (ROW - SIZE) / 2),
)
