import type { Gaze } from '../gaze'
import { BLACK, block, BLUE, CYAN, dot, GREEN, MAGENTA, RED, YELLOW, type InkMix, type Piece } from '../piece'

const AGENTS: [body: InkMix, eyes: InkMix, left: number][] = [
  [CYAN, RED, 5],
  [MAGENTA, GREEN, 36],
  [YELLOW, BLUE, 67],
]

function agent([body, eyes, left]: (typeof AGENTS)[number], index: number): Piece[] {
  const hop = (time: number) => -Math.max(0, Math.sin(time * 1.6 - index * 2.1)) * 3
  const look = (time: number, gaze: Gaze) => ({ x: gaze.x * 1.5, y: gaze.y * 1.3 + hop(time), height: gaze.open })
  return [
    block(body, left, 50, 28, 38, [14, 14, 3, 3], { animate: (time) => ({ y: hop(time) }) }),
    dot(eyes, left + 9.5, 64, 4.8, { animate: look }),
    dot(eyes, left + 18.5, 64, 4.8, { animate: look }),
  ]
}

// The three dots of somebody writing.
export function typingDots(ink: InkMix, x: number, y: number, size: number, delay = 0): Piece[] {
  return [0, 1, 2].map((index) =>
    dot(ink, x + index * 11, y, size, {
      animate: (time) => ({ y: -Math.max(0, Math.sin(time * 4 - index * 0.7 + delay)) * 2 }),
    }),
  )
}

export const agents: Piece[] = [
  ...AGENTS.flatMap(agent),
  block(RED, 2, 8, 46, 20, [10, 10, 10, 1]),
  ...typingDots(CYAN, 14, 18, 5),
  block(BLUE, 54, 20, 44, 20, [10, 10, 1, 10]),
  ...typingDots(YELLOW, 65, 30, 5, 3),
  block(BLACK, 0, 88, 100, 4, 2),
]
