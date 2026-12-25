import { BLACK, block, BLUE, CYAN, dot, MAGENTA, RED, YELLOW, type InkMix, type Piece } from '../piece'

const CABLES: InkMix[] = [CYAN, MAGENTA, YELLOW]

function rack(row: number): Piece[] {
  const top = 16 + row * 22
  const middle = top + 9
  return [
    block(BLUE, 5, top, 31, 18, 4),
    block(RED, 64, top, 31, 18, 4),
    block(CABLES[row]!, 36, top + 7, 28, 4),
    dot(BLACK, 50, middle, 7, { animate: (time) => ({ x: Math.sin(time * (1.1 + row * 0.23) + row * 2) * 11 }) }),
    dot(YELLOW, 12.5, middle, 5.4),
    dot(CYAN, 87.5, middle, 5.4),
  ]
}

export const servers: Piece[] = [...[0, 1, 2].flatMap(rack), block(BLACK, 0, 84, 100, 4, 2)]
