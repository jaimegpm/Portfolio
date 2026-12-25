import { COLORS } from '../colors'
import { appear, clipBody, drawBubble, drawComposer, drawHeader, type PaneProps } from './parts'

const COMMAND = 'git push origin main'
const REQUEST_HEIGHT = 76
const PRESS_AT = 0.74
const DONE_AT = 0.84

// An agent that stops and asks before doing something it cannot undo.
export function drawApproval({ pen, rect, script, progress }: PaneProps) {
  const { title, ask, answer, done } = script.approval
  const left = rect.x + 20
  const right = rect.x + rect.width - 20
  const isDone = progress > DONE_AT
  const isPressed = progress > PRESS_AT && !isDone
  const status = isDone ? undefined : COLORS.warning

  drawHeader(pen, rect, { title, brand: 'claude', status, view: 'chat' })
  const composer = drawComposer(pen, rect, { mode: 'Auto', isWorking: !isDone, model: 'Opus 5.5', effort: 'High' })
  const top = composer - REQUEST_HEIGHT - 8

  clipBody(pen, rect, isDone ? composer - 6 : top - 4, () => {
    let y = rect.y + 54
    y += drawBubble(pen, ask, right, y, Math.min(330, rect.width - 50)) + 16
    const { rows } = pen.wrap(answer, 14, rect.width - 44)
    pen.fade(appear(progress, 0.12), () => pen.paragraph(answer, left, y, rect.width - 44))
    y += rows.length * 23 + 14
    pen.fade(appear(progress, 0.87), () => {
      pen.icon('square-terminal', left + 8, y + 11, 13, COLORS.dim)
      const width = pen.text('Ran ', left + 22, y + 11, { color: COLORS.soft })
      pen.text('git push', left + 22 + width, y + 11, { size: 12, color: COLORS.dim, mono: true })
      pen.paragraph(done, left, y + 28, rect.width - 44)
    })
  })

  pen.fade(
    appear(progress, 0.3) * (1 - appear(progress, DONE_AT, 0.05)),
    () => {
      const middle = top + 19
      const buttons = top + 53
      const grow = isPressed ? 2 : 0
      const quiet = { size: 12.5, color: COLORS.soft, weight: 500, align: 'center' } as const

      pen.box(rect.x + 13, top, rect.width - 26, REQUEST_HEIGHT, 16, COLORS.raised, COLORS.edge)
      pen.dot(rect.x + 29, middle, 3, COLORS.warning)
      const width = pen.text('Wants to run', rect.x + 41, middle, { weight: 500 })
      pen.text(COMMAND, rect.x + 50 + width, middle, { size: 12, color: COLORS.soft, mono: true })

      pen.box(right - 66 - grow, buttons - 13 - grow, 62 + grow * 2, 26 + grow * 2, 9, COLORS.button)
      pen.text('Allow', right - 35, buttons, { ...quiet, color: COLORS.buttonInk, weight: 600 })
      pen.box(right - 158, buttons - 13, 84, 26, 9, undefined, COLORS.edge)
      pen.text('In this chat', right - 116, buttons, quiet)
      pen.text('Decline', right - 196, buttons, quiet)
    },
    10,
  )
}
