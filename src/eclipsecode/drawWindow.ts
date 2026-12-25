import type { Lang } from '@/i18n/types'

import { COLORS } from './colors'
import { APPROVAL_PANE, paneRects, WINDOW_HEIGHT, type Rect } from './grid'
import { drawApproval } from './panes/approval'
import { drawChat } from './panes/chat'
import { drawRoom } from './panes/room'
import { drawTerminal } from './panes/terminal'
import type { Pen } from './pen'
import { drawRepository, drawWindowButtons } from './repository'
import { SCRIPTS } from './script'
import { drawSidebar } from './sidebar'

const PANES = [drawChat, drawRoom, drawTerminal, drawApproval]
const APPROVED_AT = 0.84

export interface WindowView {
  x: number
  y: number
  scale: number
  windowWidth: number
  lang: Lang
  time: number
  progress: readonly number[]
  focus: { pane: number; amount: number } | null
}

// Darkens everything but the chat being explained.
function drawFocus(pen: Pen, windowWidth: number, pane: Rect, amount: number) {
  const { ctx } = pen
  ctx.beginPath()
  ctx.rect(0, 0, windowWidth, WINDOW_HEIGHT)
  ctx.roundRect(pane.x, pane.y, pane.width, pane.height, 10)
  ctx.fillStyle = `rgba(8, 8, 10, ${amount * 0.5})`
  ctx.fill('evenodd')
}

export function drawWindow(pen: Pen, view: WindowView) {
  const { x, y, scale, windowWidth, lang, time, progress, focus } = view
  const { ctx } = pen
  const script = SCRIPTS[lang]
  const rects = paneRects(windowWidth)

  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.fillStyle = COLORS.shell
  ctx.fillRect(0, 0, windowWidth, WINDOW_HEIGHT)
  pen.box(234, 45, windowWidth - 240, 819, 14, COLORS.bar, COLORS.edge)

  drawSidebar(pen, script, progress[APPROVAL_PANE]! < APPROVED_AT, time)
  drawWindowButtons(pen, windowWidth)
  drawRepository(pen, windowWidth, script, progress[0]!)
  PANES.forEach((drawPane, index) => {
    drawPane({ pen, rect: rects[index]!, script, progress: progress[index]!, time })
  })
  if (focus && focus.amount > 0.01) drawFocus(pen, windowWidth, rects[focus.pane]!, focus.amount)
  ctx.restore()
}
