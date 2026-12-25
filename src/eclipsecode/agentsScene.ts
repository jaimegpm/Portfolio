import type { Gaze } from '@/board/gaze'
import { block, BLUE, CYAN, dot, GREEN, MAGENTA, RED, YELLOW, type InkMix, type Piece } from '@/board/piece'
import { mix, smoothstep, TAU } from '@/lib/math'

import { LAST_STEP } from './camera'
import type { Rect } from './grid'

interface Pose {
  x: [number, number, number]
  height: [number, number, number]
}

// Where the three agents stand on each step, across the window and how far they look over it.
const POSES: Pose[] = [
  { x: [0.2, 0.5, 0.8], height: [1, 1, 1] },
  { x: [0.16, 0.5, 0.84], height: [1, 1, 1] },
  { x: [0.3, 0.5, 0.7], height: [1.05, 0.5, 1.05] },
  { x: [0.22, 0.5, 0.78], height: [0.2, 1.1, 0.2] },
  { x: [0.2, 0.5, 0.8], height: [1, 1, 1] },
]

const AGENTS: { body: InkMix; eyes: InkMix }[] = [
  { body: CYAN, eyes: RED },
  { body: MAGENTA, eyes: GREEN },
  { body: YELLOW, eyes: BLUE },
]

const ASSIGN_STEP = 1
const TALK_STEP = 2
const ASK_STEP = 3

function blinkOnly(_time: number, gaze: Gaze) {
  return { height: gaze.open }
}

function during(step: number, position: number) {
  return smoothstep(0.55, 0.1, Math.abs(position - step))
}

// Three agents peek over the window and act out what the step explains.
export function agentsScene(rect: Rect, position: number, time: number, isTall: boolean): Piece[] {
  const step = Math.min(LAST_STEP - 1, Math.floor(position))
  const travel = smoothstep(0, 1, position - step)
  const from = POSES[step]!
  const to = POSES[step + 1]!
  const size = Math.min(rect.width * 0.17, isTall ? 74 : 118)
  const middle = rect.x + rect.width / 2
  const assigning = during(ASSIGN_STEP, position)
  const talking = during(TALK_STEP, position)
  const asking = during(ASK_STEP, position)

  const pieces = AGENTS.flatMap(({ body, eyes }, index) => {
    const x = rect.x + rect.width * mix(from.x[index]!, to.x[index]!, travel)
    const breath = 0.96 + Math.sin(time * 1.5 + index * 2) * 0.06
    const y = rect.y - size * mix(from.height[index]!, to.height[index]!, travel) * breath * 0.78
    const turn = time * 0.22 + (index * TAU) / 3 + position * 1.2
    const light = Math.min(rect.height * (isTall ? 0.84 : 0.8), rect.width * 0.56)

    return [
      block(body, x - size / 2, y, size, size * 1.5, [size / 2, size / 2, 6, 6]),
      ...[-1, 1].map((side) => dot(eyes, x + side * size * 0.16, y + size * 0.46, size * 0.17, { animate: blinkOnly })),
      dot(
        body,
        middle + Math.cos(turn) * rect.width * 0.3,
        rect.y + rect.height / 2 + Math.sin(turn) * rect.height * 0.15,
        light,
      ),
      block(
        eyes,
        x - size * 0.24 * assigning,
        y - size * 0.62 * assigning,
        size * 0.48 * assigning,
        size * 0.4 * assigning,
        5 * assigning,
      ),
    ]
  })

  const bubble = 12 * talking
  const bubbleTop = rect.y - size * 1.42
  pieces.push(
    block(RED, middle - size * 0.98 * talking, bubbleTop, size * 0.95 * talking, size * 0.46 * talking, [
      bubble,
      bubble,
      bubble,
      talking,
    ]),
    block(BLUE, middle + size * 0.04 * talking, bubbleTop + size * 0.1, size * 0.95 * talking, size * 0.46 * talking, [
      bubble,
      bubble,
      talking,
      bubble,
    ]),
  )

  const question = 13 * asking
  const questionLeft = middle + size * 0.42
  const questionTop = rect.y - size * 1.38
  pieces.push(
    block(GREEN, questionLeft, questionTop, size * 1.2 * asking, size * 0.5 * asking, [
      question,
      question,
      question,
      asking,
    ]),
    ...[0, 1, 2].map((index) =>
      dot(
        MAGENTA,
        questionLeft + size * (0.35 + index * 0.25) * asking,
        questionTop + size * 0.25 * asking,
        size * 0.12 * asking,
      ),
    ),
  )
  return pieces
}
