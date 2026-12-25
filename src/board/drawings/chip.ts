import { block, BLUE, CYAN, MAGENTA, YELLOW, type Ink, type Motion, type Piece } from '../piece'

const PIN_INKS: Ink[] = [CYAN, YELLOW, MAGENTA, YELLOW, MAGENTA, CYAN]

function pulse(time: number, delay: number) {
  return 1 + Math.max(0, Math.sin(time * 2 - delay)) * 0.2
}

function pins(index: number): Piece[] {
  const offset = 30.5 + index * 11.2
  const ink = (shift: number) => PIN_INKS[(index + shift) % PIN_INKS.length]!
  const tall =
    (delay: number) =>
    (time: number): Motion => ({ height: pulse(time, delay) })
  const wide =
    (delay: number) =>
    (time: number): Motion => ({ width: pulse(time, delay) })
  return [
    block(ink(0), offset, 5, 5.4, 21, 2.7, { animate: tall(index) }),
    block(ink(2), offset, 74, 5.4, 21, 2.7, { animate: tall(index + 2) }),
    block(ink(1), 5, offset, 21, 5.4, 2.7, { animate: wide(index + 1) }),
    block(ink(3), 74, offset, 21, 5.4, 2.7, { animate: wide(index + 3) }),
  ]
}

function breathe(time: number): Motion {
  const size = 1 + Math.sin(time * 1.7) * 0.05
  return { width: size, height: size }
}

export const chip: Piece[] = [
  block(BLUE, 26, 26, 48, 48, 6),
  block(YELLOW, 38, 38, 24, 24, 12, { animate: breathe }),
  ...[0, 1, 2, 3].flatMap(pins),
]
