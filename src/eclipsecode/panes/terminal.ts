import { COLORS } from '../colors'
import { appear, drawHeader, type PaneProps } from './parts'

const FAINT = 'rgba(255, 255, 255, 0.62)'
const LINE_HEIGHT = 21
const GAP_HEIGHT = 11

type Span = [text: string, color: string, weight?: number]

interface Line {
  start: number
  spans: Span[]
}

function session(ask: string, answer: string): (Line | 'gap')[] {
  const { ink, added, removed } = COLORS
  return [
    {
      start: 0,
      spans: [
        ['› ', FAINT],
        [ask, ink],
      ],
    },
    'gap',
    {
      start: 0.1,
      spans: [
        ['• ', FAINT],
        ['Edited ', ink, 600],
        ['Maps/Index.cs ', ink],
        ['+64 ', added],
        ['-12', removed],
      ],
    },
    {
      start: 0.18,
      spans: [
        ['   41 ', FAINT],
        ['+ var found = index.Match(text);', added],
      ],
    },
    {
      start: 0.24,
      spans: [
        ['   42 ', FAINT],
        ['+ return found.Take(5);', added],
      ],
    },
    'gap',
    {
      start: 0.36,
      spans: [
        ['• ', FAINT],
        ['Ran ', ink, 600],
        ['dotnet test', ink],
      ],
    },
    {
      start: 0.5,
      spans: [
        ['  └ ', FAINT],
        ['212 passed', added],
        [', 0 failed', FAINT],
      ],
    },
    'gap',
    {
      start: 0.66,
      spans: [
        ['• ', FAINT],
        [answer, ink],
      ],
    },
  ]
}

// An agent that works as a terminal instead of a chat.
export function drawTerminal({ pen, rect, script, progress, time }: PaneProps) {
  const { title, ask, answer } = script.terminal
  const left = rect.x + 18
  const right = rect.x + rect.width
  const status = progress < 0.8 ? COLORS.accent : undefined
  let y = rect.y + 62

  drawHeader(pen, rect, { title, brand: 'codex', status, view: 'terminal' })

  for (const line of session(ask, answer)) {
    if (line === 'gap') {
      y += GAP_HEIGHT
      continue
    }
    pen.fade(appear(progress, line.start, 0.05), () => {
      let x = left
      for (const [content, color, weight] of line.spans) {
        x += pen.text(content, x, y, { size: 12.5, color, weight, mono: true, maxWidth: right - 14 - x })
      }
    })
    y += LINE_HEIGHT
  }

  const field = rect.y + rect.height - 62
  pen.box(rect.x + 8, field, rect.width - 16, 34, 0, 'rgba(255, 255, 255, 0.06)')
  pen.text('› ', left, field + 17, { size: 12.5, mono: true })
  if (time % 1.1 < 0.6) pen.box(left + 16, field + 9, 7, 16, 0, COLORS.ink)
  pen.text('gpt-6-astra high, auto', left, field + 48, { size: 11.5, color: FAINT, mono: true })
}
