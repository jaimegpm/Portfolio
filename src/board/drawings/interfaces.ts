import { smoothstep } from '@/lib/math'

import { BLACK, block, CYAN, dot, GREEN, MAGENTA, RED, YELLOW, type Motion, type Piece } from '../piece'

const LAYOUT_SECONDS = 3.2

// Goes from one arrangement to the other and back.
function swap(time: number) {
  const phase = (time / LAYOUT_SECONDS) % 2
  return phase < 1 ? smoothstep(0.7, 1, phase) : 1 - smoothstep(1.7, 2, phase)
}

function between(to: Motion) {
  return (time: number): Motion => {
    const t = swap(time)
    const { x = 0, y = 0, width = 1, height = 1 } = to
    return { x: x * t, y: y * t, width: 1 + (width - 1) * t, height: 1 + (height - 1) * t }
  }
}

function press(time: number): Motion {
  const push = 1 - 0.14 * smoothstep(0.12, 0, Math.abs(((time / LAYOUT_SECONDS) % 1) - 0.66))
  return { width: push, height: push }
}

function click(time: number): Motion {
  const phase = (time / LAYOUT_SECONDS) % 1
  const near = smoothstep(0.35, 0.62, phase) * (1 - smoothstep(0.78, 1, phase))
  return { x: -9 * near, y: -7 * near, width: 1 - 0.2 * smoothstep(0.1, 0, Math.abs(phase - 0.66)) }
}

export const interfaces: Piece[] = [
  block(BLACK, 1, 14, 66, 62, 5, { thickness: 3.2 }),
  block(BLACK, 2, 24, 64, 2.6),
  dot(MAGENTA, 8.6, 20.6, 2.8),
  dot(YELLOW, 13.4, 20.6, 2.8),
  dot(CYAN, 18.2, 20.6, 2.8),
  block(CYAN, 9, 31.5, 24, 21, 3, { animate: between({ x: 25 }) }),
  block(RED, 38, 32, 21, 4, 2, { animate: between({ x: -29 }) }),
  block(MAGENTA, 38, 39, 15, 3.4, 1.7, { animate: between({ x: -29 }) }),
  block(YELLOW, 38, 45.5, 14, 7, 3.5, { animate: between({ x: -29 }) }),
  block(MAGENTA, 9, 57, 14.6, 12.5, 2.4),
  block(YELLOW, 27, 57, 14.6, 12.5, 2.4),
  block(GREEN, 45, 57, 14.6, 12.5, 2.4),
  block(BLACK, 72, 34, 27, 54, 5.5, { thickness: 2.8 }),
  block(CYAN, 77, 41, 17, 15, 2.4, { animate: between({ y: 14 }) }),
  block(RED, 77, 59, 17, 3.6, 1.8, { animate: between({ y: -17 }) }),
  block(MAGENTA, 77, 65, 11, 3, 1.5, { animate: between({ y: -17 }) }),
  block(YELLOW, 77, 73, 17, 7.4, 3.7, { animate: press }),
  dot(BLACK, 97, 87, 7, { animate: click }),
  block(BLACK, 0, 90, 100, 4, 2),
]
