import { COLORS, FACES } from '../colors'
import type { Pen } from '../pen'
import { YOU } from '../script'
import { appear, drawBubble, drawComposer, drawHeader, pulse, type PaneProps } from './parts'

const MODELS = ['Opus 5.5', 'Luna', 'Astra']
const MEMBERS_HEIGHT = 74

function drawFace(pen: Pen, index: number, name: string, x: number, y: number, size: number) {
  const { background, ink } = FACES[index]!
  pen.dot(x, y, size / 2, background)
  pen.text(name.charAt(0), x, y + size * 0.03, { size: size * 0.52, color: ink, weight: 600, align: 'center' })
}

// The shared room, where the agents answer each other.
export function drawRoom({ pen, rect, script, progress, time }: PaneProps) {
  const { names } = script
  const { title, messages } = script.room
  const shown = messages.map((_, index) => appear(progress, 0.02 + index * 0.17, 0.07))
  const last = Math.max(
    0,
    shown.findLastIndex((amount) => amount > 0.5),
  )
  const next = progress > 0.86 ? undefined : messages[last + 1]?.from
  const bubbleWidth = Math.min(332, rect.width - 50)
  const messageWidth = rect.width - 100

  drawHeader(pen, rect, { title, status: COLORS.accent })

  const memberWidth = (rect.width - 12) / 3
  names.forEach((name, index) => {
    const x = rect.x + 6 + index * memberWidth
    const y = rect.y + 56
    drawFace(pen, index, name, x + 16, y, 17)
    const nameWidth = pen.text(name, x + 31, y, { size: 12, weight: 500 })
    if (index === next) pen.fade(pulse(time, index), () => pen.dot(x + 41 + nameWidth, y, 3, COLORS.accent))
    else if (rect.width > 400) {
      const maxWidth = memberWidth - 42 - nameWidth
      pen.text(MODELS[index]!, x + 38 + nameWidth, y, { size: 12, color: COLORS.dim, maxWidth })
    }
  })
  pen.line(rect.x, rect.y + MEMBERS_HEIGHT - 1, rect.width, 1)

  const isWorking = next !== undefined
  const composer = drawComposer(pen, rect, {
    mode: `To ${last < 2 ? names[0] : names[2]}`,
    isWorking,
    placeholder: isWorking ? 'Say something more' : 'What do you want to say?',
  })

  const heights = messages.map(({ from, text }) => {
    const { rows } = pen.wrap(text, 14, from === YOU ? bubbleWidth - 32 : messageWidth)
    return rows.length * 22 + (from === YOU ? 30 : 50)
  })
  const total = heights.reduce((sum, height, index) => sum + height * shown[index]!, 0)
  const top = rect.y + MEMBERS_HEIGHT
  const area = { x: rect.x + 1, y: top, width: rect.width - 2, height: composer - top - 6 }

  pen.clip(area, () => {
    let y = top + 12 - Math.max(0, total - area.height + 12)
    messages.forEach(({ from, text }, index) => {
      const amount = shown[index]!
      pen.fade(
        amount,
        () => {
          if (from === YOU) {
            drawBubble(pen, text, rect.x + rect.width - 20, y, bubbleWidth)
            return
          }
          const { rows, width } = pen.wrap(text, 14, messageWidth)
          drawFace(pen, from, names[from]!, rect.x + 30, y + 12, 24)
          pen.text(names[from]!, rect.x + 52, y + 11, { size: 12, weight: 500 })
          pen.box(rect.x + 52, y + 25, width + 32, rows.length * 22 + 13, 18, COLORS.raised, COLORS.edge)
          pen.paragraph(text, rect.x + 68, y + 31.5, messageWidth, 22)
        },
        10,
      )
      y += heights[index]! * amount
    })
  })
}
