import { mix, smoothstep } from '@/lib/math'

import { BLACK, block, BLUE, CYAN, dot, MAGENTA, RED, YELLOW, type Motion, type Piece } from '../piece'

const LAST_STEP = 3

// A ball climbs one step at a time and starts again from the bottom.
function climb(time: number): Motion {
  const cycle = (time * 0.55) % (LAST_STEP + 1)
  const step = Math.floor(cycle)
  const jump = smoothstep(0.35, 0.95, cycle - step)
  const onTop = step === LAST_STEP
  const position = onTop ? LAST_STEP : step + jump
  const size = onTop ? mix(1, 0, jump) : 1

  return {
    x: position * 23,
    y: -position * 17 - (onTop ? 0 : Math.sin(Math.PI * jump) * 11),
    width: onTop ? size : smoothstep(0, 0.2, cycle),
    height: size,
  }
}

export const stairs: Piece[] = [
  block(CYAN, 4, 70, 23, 20),
  block(BLUE, 27, 53, 23, 37),
  block(RED, 50, 36, 23, 54),
  block(YELLOW, 73, 19, 23, 71),
  block(BLACK, 84, -8, 2.6, 27, 1),
  block(MAGENTA, 86.6, -8, 15, 11, [0, 5.5, 5.5, 0], {
    animate: (time) => ({ width: 1 + Math.sin(time * 2.4) * 0.07 }),
  }),
  block(BLACK, 0, 90, 100, 4, 2),
  dot(BLACK, 16, 64, 12, { animate: climb }),
]
