import { BLACK, block, BLUE, CYAN, dot, MAGENTA, RED, YELLOW, type Motion, type Piece } from '../piece'

const BUTTONS: [x: number, y: number][] = [
  [76, 43],
  [84.5, 51.5],
  [76, 60],
  [67.5, 51.5],
]

function press(index: number) {
  return (time: number): Motion => {
    const size = 1 - Math.max(0, Math.sin(time * 2.2 - index * 1.57)) ** 6 * 0.35
    return { width: size, height: size }
  }
}

export const gamepad: Piece[] = [
  block(BLUE, 4, 34, 92, 40, [24, 24, 14, 14]),
  block(CYAN, 4, 46, 30, 40, 15, { rotation: 0.22 }),
  block(MAGENTA, 66, 46, 30, 40, 15, { rotation: -0.22 }),
  block(YELLOW, 17, 48, 20, 7, 1.6),
  block(YELLOW, 23.5, 41.5, 7, 20, 1.6),
  ...BUTTONS.map(([x, y], index) => dot(YELLOW, x, y, 7.4, { animate: press(index) })),
  block(RED, 47.6, 14, 4.8, 20, 2.4),
  block(BLACK, 43, 50, 14, 4, 2),
]
