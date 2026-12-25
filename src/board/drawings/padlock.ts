import { BLACK, block, CYAN, dot, RED, YELLOW, type Piece } from '../piece'

export const padlock: Piece[] = [
  block(BLACK, 24, 2, 52, 48, [26, 26, 0, 0], { thickness: 9 }),
  block(BLACK, 12, 41, 76, 9, [8, 8, 0, 0]),
  block(RED, 12, 42, 76, 54, 8),
  dot(CYAN, 50, 67, 14),
  block(CYAN, 47, 69, 6, 17, 3),
  block(YELLOW, 12, 42, 76, 54, 8, { animate: (time) => ({ x: Math.sin(time * 0.9) * 1.4 }) }),
]
