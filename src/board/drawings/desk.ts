import { clamp, smoothstep } from '@/lib/math'

import {
  BLACK,
  block,
  BLUE,
  CYAN,
  dot,
  GREEN,
  MAGENTA,
  RED,
  YELLOW,
  type InkMix,
  type Motion,
  type Piece,
} from '../piece'

const LINE_SECONDS = 1.25
const LINE_HEIGHT = 7.4
const LAST_ROW = 4
const FIRST_LINE = 17.5

interface CodeLine {
  indent: number
  words: [ink: InkMix, length: number][]
}

const CODE: CodeLine[] = [
  {
    indent: 0,
    words: [
      [MAGENTA, 11],
      [BLUE, 19],
    ],
  },
  { indent: 6, words: [[CYAN, 26]] },
  {
    indent: 6,
    words: [
      [RED, 9],
      [CYAN, 22],
    ],
  },
  {
    indent: 12,
    words: [
      [BLUE, 16],
      [MAGENTA, 12],
    ],
  },
  { indent: 6, words: [[GREEN, 21]] },
  { indent: 0, words: [[RED, 15]] },
]

function readLine(line: number, time: number) {
  const beat = Math.floor(time / LINE_SECONDS)
  const progress = time / LINE_SECONDS - beat
  const slot = (((line - beat) % CODE.length) + CODE.length) % CODE.length
  return { slot, progress, row: slot - smoothstep(0, 0.3, progress) }
}

// Lines move up one row and the last one is typed, over and over.
function typeWord(line: number, start: number, length: number) {
  return (time: number): Motion => {
    const { slot, progress, row } = readLine(line, time)
    const total = CODE[line]!.words.reduce((sum, [, word]) => sum + word, 0)
    const typed = clamp((smoothstep(0.3, 0.95, progress) * total - start) / length)
    const shown = slot === LAST_ROW + 1 ? typed : slot === 0 ? 1 - smoothstep(0, 0.25, progress) : 1
    return { x: (-(1 - shown) * length) / 2, y: row * LINE_HEIGHT, width: shown, height: shown > 0 ? 1 : 0 }
  }
}

function toPieces({ indent, words }: CodeLine, line: number): Piece[] {
  let start = 0
  return words.map(([ink, length], index) => {
    const piece = block(ink, 15 + indent + start + index * 2.4, FIRST_LINE, length, 3.6, 1.8, {
      animate: typeWord(line, start, length),
    })
    start += length
    return piece
  })
}

// Yellow over blue prints black, so the keys only need one ink.
function keyRow(top: number, keys: [left: number, width: number][], offset: number): Piece[] {
  return keys.map(([left, width], index) =>
    block(YELLOW, left, top, width, 2.4, 1, {
      animate: (time) => ({ y: 0.9 * smoothstep(0.82, 1, Math.sin(time * 9 + (index + offset) * 2.6)) }),
    }),
  )
}

function steam(delay: number) {
  return (time: number): Motion => {
    const t = (time * 0.3 + delay) % 1
    return {
      x: Math.sin(t * 6 + delay * 9) * 1.4,
      y: -t * 12,
      width: Math.sin(Math.PI * t),
      height: Math.sin(Math.PI * t),
    }
  }
}

export const desk: Piece[] = [
  dot(YELLOW, 67, 32, 58),
  block(BLACK, 5, 9, 72, 53, 5, { thickness: 3.2 }),
  block(BLACK, 37, 61, 8, 13),
  block(BLACK, 25, 72, 32, 3.4, 1.7),
  block(BLACK, 0, 90, 100, 4, 2),
  block(BLUE, 10, 79.4, 62, 10.6, [3, 3, 1, 1]),
  ...keyRow(
    82,
    [
      [14, 6],
      [22, 6],
      [30, 6],
      [38, 6],
      [46, 6],
      [54, 6],
      [62, 6],
    ],
    0,
  ),
  ...keyRow(
    86,
    [
      [14, 8],
      [24, 34],
      [60, 8],
    ],
    7,
  ),
  block(MAGENTA, 78, 73, 15, 17, [1.5, 1.5, 6, 6]),
  block(MAGENTA, 88, 75.8, 10, 9.6, 4.8, { thickness: 2.4 }),
  ...[0, 0.33, 0.66].map((delay, index) => block(CYAN, 80.2 + index * 4, 59, 2.8, 11, 1.4, { animate: steam(delay) })),
  ...CODE.flatMap(toPieces),
]
