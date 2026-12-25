import { COLORS } from '../colors'
import type { Brand } from '../icons'
import { appear, clipBody, drawBubble, drawComposer, drawHeader, pulse, type PaneProps } from './parts'

const WORKERS: { brand: Brand; model: string; branch: string }[] = [
  { brand: 'claude', model: 'Opus 5.5', branch: 'buscador/pantalla' },
  { brand: 'codex', model: 'GPT-6 Astra', branch: 'buscador/indice' },
  { brand: 'grok', model: 'Grok 4', branch: 'buscador/pruebas' },
]

// One request, and the three agents that share it.
export function drawChat({ pen, rect, script, progress, time }: PaneProps) {
  const { chat } = script
  const left = rect.x + 20
  const right = rect.x + rect.width - 20
  const listOpen = appear(progress, 0.5, 0.16)
  const listHeight = 34 + 88 * listOpen

  drawHeader(pen, rect, { title: chat.title, brand: 'claude', status: COLORS.accent, view: 'chat', isFront: true })
  const composer = drawComposer(pen, rect, { mode: 'Auto', isWorking: true, model: 'Opus 5.5', effort: 'High' })
  const listTop = composer - listHeight - 8

  clipBody(pen, rect, listTop - 6, () => {
    let y = rect.y + 54
    pen.fade(appear(progress, 0, 0.08), () => {
      y += drawBubble(pen, chat.ask, right, y, rect.width - 66) + 16
    })
    const answered = appear(progress, 0.3)
    if (answered > 0) pen.fade(answered, () => pen.paragraph(chat.answer, left, y, rect.width - 44), 8)
    else if (progress > 0.06) pen.text('Thinking', left, y + 12, { color: COLORS.dim })
  })

  pen.fade(appear(progress, 0.42), () => {
    const middle = listTop + 17
    pen.box(rect.x + 13, listTop, rect.width - 26, listHeight, 16, COLORS.raised, COLORS.edge)
    pen.fade(pulse(time), () => pen.dot(rect.x + 29, middle, 3, COLORS.accent))
    pen.text('3 agents working', rect.x + 41, middle, { weight: 500 })
    pen.icon('chevrons-up-down', right - 74, middle, 13, COLORS.dim)
    pen.box(right - 58, listTop + 6, 56, 22, 7, COLORS.active)
    pen.text('Stop all', right - 30, middle, { size: 11.5, color: COLORS.soft, weight: 500, align: 'center' })

    WORKERS.forEach(({ brand, model, branch }, index) => {
      const shown = listOpen < 0.05 ? 0 : appear(progress, 0.54 + index * 0.07)
      const y = listTop + 48 + index * 27
      pen.fade(shown, () => {
        pen.brand(brand, rect.x + 32, y, 14)
        const jobWidth = pen.text(chat.jobs[index]!, rect.x + 48, y, { maxWidth: rect.width - 202 })
        pen.icon('git-branch', right - 126, y, 11, COLORS.dim)
        pen.text(branch, right - 117, y, { size: 12, color: COLORS.dim })
        if (rect.width <= 400) return
        const maxWidth = rect.width - 230 - jobWidth
        pen.text(model, right - 140, y, { size: 12, color: COLORS.dim, align: 'right', maxWidth })
      })
    })
  })
}
