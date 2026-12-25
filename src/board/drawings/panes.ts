import { BLACK, block, BLUE, CYAN, dot, MAGENTA, RED, YELLOW, type InkMix, type Piece } from '../piece'

const PANES: [pane: InkMix, light: InkMix, left: number, top: number, width: number][] = [
  [CYAN, RED, 30, 27, 29],
  [RED, CYAN, 63, 27, 27],
  [BLUE, YELLOW, 30, 56, 29],
  [MAGENTA, CYAN, 63, 56, 27],
]

function pane([ink, light, left, top, width]: (typeof PANES)[number], index: number): Piece[] {
  return [
    block(ink, left, top, width, 24.5, 3),
    dot(light, left + width / 2, top + 12, 7, {
      animate: (time) => ({ y: Math.sin(time * 2 + index * 1.6) * 2 }),
    }),
  ]
}

export const panes: Piece[] = [
  block(BLACK, 2, 12, 96, 76, 8, { thickness: 4 }),
  block(BLACK, 6, 20, 88, 2.4, 1),
  block(YELLOW, 10, 27, 16, 53, 3),
  ...[0, 1, 2].map((row) => block(BLACK, 14, 34 + row * 8, 8, 2.4, 1.2)),
  ...PANES.flatMap(pane),
]
