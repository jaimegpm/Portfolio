import { COLORS, FOLDER_COLORS } from './colors'
import { drawEmblem } from './emblem'
import { pulse } from './panes/parts'
import type { Pen } from './pen'
import type { Script } from './script'

const LEFT = 11
const WIDTH = 211
const ROW = 30

interface RowProps {
  label: string
  folder?: string
  isOpen?: boolean
  isActive?: boolean
  isQuiet?: boolean
  end?: string
  isWarning?: boolean
  pulseDelay?: number
}

function drawTop(pen: Pen) {
  drawEmblem(pen.ctx, 23, 19, 21)
  pen.text('EclipseCode', 40, 19.5, { weight: 600 })
  pen.icon('square-pen', 28, 67, 15)
  pen.box(111, 57, 54, 21, 7, COLORS.active)
  pen.text('Code', 138, 68, { size: 12.5, weight: 600, align: 'center' })
  pen.text('Agents', 193, 68, { size: 12.5, color: COLORS.soft, weight: 500, align: 'center' })
}

function drawRow(pen: Pen, y: number, time: number, props: RowProps) {
  const { label, folder, isOpen, isActive, isQuiet, end, isWarning, pulseDelay } = props
  const hasEnd = end !== undefined || pulseDelay !== undefined

  if (isActive) pen.box(LEFT, y - 15, WIDTH, ROW, 10, COLORS.active)
  if (folder) pen.icon(isOpen ? 'folder-open' : 'folder', 28, y, 15, folder, 1.8)
  pen.text(label, 44, y, {
    color: isQuiet ? COLORS.soft : COLORS.ink,
    weight: folder ? 600 : 400,
    maxWidth: hasEnd ? 114 : 160,
  })
  if (end) {
    pen.text(end, 214, y, {
      size: 12,
      color: isWarning ? COLORS.warning : COLORS.dim,
      weight: isWarning ? 500 : 400,
      align: 'right',
    })
  }
  if (pulseDelay !== undefined) pen.fade(pulse(time, pulseDelay), () => pen.dot(208, y, 2.6, COLORS.accent))
}

function drawBottom(pen: Pen, time: number) {
  pen.fade(pulse(time, 2), () => pen.dot(28, 750, 2.8, COLORS.accent))
  pen.text('3 working', 44, 750, { color: COLORS.soft })
  pen.icon('calendar-days', 28, 780, 14, COLORS.soft, 1.8)
  pen.text('Activity', 44, 780)
  pen.icon('archive', 28, 810, 14, COLORS.soft, 1.8)
  pen.text('Archived', 44, 810)
  pen.text('118', 196, 810, { size: 12, color: COLORS.dim, align: 'right' })
  pen.icon('chevron-right', 209, 810, 13, COLORS.dim)

  pen.line(LEFT, 830, WIDTH, 1)
  pen.icon('search', 28, 848, 14)
  pen.text('Search', 44, 848)
  pen.text('Ctrl K', 165, 848, { size: 12, color: COLORS.dim, align: 'right' })
  pen.icon('settings', 186, 848, 14, COLORS.soft, 1.8)
  pen.icon('panel-left-close', 210, 848, 14, COLORS.soft, 1.8)
}

function drawUsage(pen: Pen) {
  const usage = { size: 12, color: COLORS.soft }
  pen.brand('claude', 16, 885, 13)
  pen.text('76%', 27, 885, usage)
  pen.brand('codex', 68, 885, 13)
  pen.text('35%', 79, 885, usage)
  pen.brand('grok', 120, 885, 13)
  pen.text('12%', 131, 885, usage)
  pen.line(166, 879, 1, 13)
  pen.icon('globe', 183, 885, 13, COLORS.dim, 1.8)
  pen.text('3', 194, 885, usage)
}

export function drawSidebar(pen: Pen, script: Script, needsApproval: boolean, time: number) {
  const { chat, room, approval, sidebar } = script
  const groups: { title: string; rows: RowProps[] }[] = [
    { title: 'Finished', rows: [{ label: sidebar.notes, end: '4m' }] },
    {
      title: 'Workspaces',
      rows: [
        { label: 'ReshadeDBD', folder: FOLDER_COLORS[1], isOpen: true },
        { label: chat.title, isActive: true, pulseDelay: 0 },
        { label: room.title, isQuiet: true, pulseDelay: 1 },
        { label: 'EclipseCode', folder: FOLDER_COLORS[0] },
        { label: 'THELABARBER', folder: FOLDER_COLORS[2], isOpen: true },
        { label: sidebar.bookings, end: '2h', isQuiet: true },
        { label: 'Portfolio', folder: FOLDER_COLORS[3], isOpen: true },
        { label: sidebar.cover, end: '1d', isQuiet: true },
        { label: 'EclipseBackup', folder: FOLDER_COLORS[4] },
      ],
    },
  ]
  if (needsApproval) {
    groups.unshift({ title: 'Needs you', rows: [{ label: approval.title, end: 'Approve', isWarning: true }] })
  }

  drawTop(pen)
  let y = 104
  for (const { title, rows } of groups) {
    pen.text(title, 20, y, { size: 12, color: COLORS.dim })
    y += ROW
    for (const row of rows) {
      drawRow(pen, y, time, row)
      y += ROW
    }
    y += 6
  }
  drawBottom(pen, time)
  drawUsage(pen)
}
