import { smoothstep } from '@/lib/math'

import { COLORS, FOLDER_COLORS } from '../colors'
import type { Rect } from '../grid'
import type { Brand } from '../icons'
import type { Pen } from '../pen'
import type { Script } from '../script'

export interface PaneProps {
  pen: Pen
  rect: Rect
  script: Script
  progress: number
  time: number
}

export const HEADER_HEIGHT = 38
const COMPOSER_HEIGHT = 76
const MARGIN = 13

export function appear(progress: number, start: number, length = 0.1) {
  return smoothstep(start, start + length, progress)
}

export function pulse(time: number, delay = 0) {
  return 0.725 + 0.275 * Math.cos(time * 3.6 + delay)
}

interface HeaderProps {
  title: string
  brand?: Brand
  status?: string
  view?: 'chat' | 'terminal'
  isFront?: boolean
}

export function drawHeader(pen: Pen, rect: Rect, { title, brand, status, view, isFront }: HeaderProps) {
  const { x, y, width, height } = rect
  const middle = y + HEADER_HEIGHT / 2
  const right = x + width
  let cursor = x + 14

  pen.box(x, y, width, height, 10, undefined, isFront ? COLORS.strongEdge : COLORS.edge)
  pen.line(x, y + HEADER_HEIGHT, width, 1)

  if (status) {
    pen.dot(cursor + 1, middle, 2.6, status)
    cursor += 12
  }
  pen.icon('folder-open', cursor + 7, middle, 14, FOLDER_COLORS[1])
  cursor += 20
  if (width > 400) {
    cursor += pen.text('ReshadeDBD', cursor, middle, { color: COLORS.soft }) + 8
    pen.text('/', cursor, middle, { color: COLORS.dim })
    cursor += 13
  }
  if (brand) pen.brand(brand, cursor + 6, middle, 13)
  else pen.icon('messages-square', cursor + 6, middle, 13)
  cursor += 18
  pen.text(title, cursor, middle, { weight: 500, maxWidth: right - (view ? 100 : 58) - cursor })

  pen.icon('x', right - 16, middle, 15, COLORS.dim)
  pen.icon('ellipsis', right - 40, middle, 15, COLORS.dim)
  if (!view) return
  pen.box(right - 92, y + 7, 36, 24, 8, COLORS.raised)
  pen.box(view === 'chat' ? right - 91 : right - 74, y + 8, 17, 22, 6, COLORS.active)
  pen.icon('message-square', right - 82.5, middle, 11, view === 'chat' ? COLORS.ink : COLORS.dim)
  pen.icon('square-terminal', right - 65.5, middle, 11, view === 'chat' ? COLORS.dim : COLORS.ink)
}

interface ComposerProps {
  mode: string
  isWorking: boolean
  placeholder?: string
  model?: string
  effort?: string
}

// Draws the box to write in and returns where it starts.
export function drawComposer(pen: Pen, rect: Rect, props: ComposerProps) {
  const { mode, isWorking, placeholder = 'What do you want to do?', model, effort } = props
  const left = rect.x + MARGIN
  const right = rect.x + rect.width - MARGIN
  const top = rect.y + rect.height - COMPOSER_HEIGHT - MARGIN
  const middle = top + 53

  pen.box(left, top, right - left, COMPOSER_HEIGHT, 22, COLORS.field, COLORS.strongEdge)
  pen.text(placeholder, left + 16, top + 22, { size: 14, color: COLORS.dim })
  pen.icon('plus', left + 20, middle, 16)
  pen.text(mode, left + 38, middle, { size: 13.5, color: COLORS.soft })
  pen.dot(right - 22, middle, 13, COLORS.button)
  if (isWorking) pen.box(right - 26.5, middle - 4.5, 9, 9, 2, COLORS.buttonInk)
  else pen.icon('arrow-up', right - 22, middle, 15, COLORS.buttonInk)
  pen.icon('mic', right - 52, middle, 15)

  if (!model || !effort) return top
  const isNarrow = rect.width < 400
  const effortWidth = isNarrow
    ? 0
    : pen.text(effort, right - 70, middle, { size: 13.5, color: COLORS.dim, align: 'right' }) + 5
  pen.text(model, right - 70 - effortWidth, middle, { size: 13.5, align: 'right' })
  return top
}

// Draws what you said, against the right side, and returns its height.
export function drawBubble(pen: Pen, content: string, right: number, y: number, maxWidth: number) {
  const { rows, width } = pen.wrap(content, 14, maxWidth - 32)
  const height = rows.length * 22 + 18
  const left = right - width - 32
  pen.box(left, y, width + 32, height, 18, COLORS.said)
  pen.paragraph(content, left + 16, y + 9, maxWidth - 32, 22)
  return height
}

// Everything between the header and a given line.
export function clipBody(pen: Pen, { x, y, width }: Rect, bottom: number, paint: () => void) {
  const top = y + HEADER_HEIGHT + 1
  pen.clip({ x: x + 1, y: top, width: width - 2, height: bottom - top }, paint)
}
