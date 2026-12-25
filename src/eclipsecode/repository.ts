import { COLORS } from './colors'
import { appear } from './panes/parts'
import type { Pen } from './pen'
import type { Script } from './script'

const WIDTH = 273
const BRANCHES = ['buscador/pantalla', 'buscador/indice', 'buscador/pruebas']
const ACTIONS = ['Commit 5', 'Push', 'Review', 'PR']
const CHANGES = [
  { file: 'Index.cs', folder: 'src/Maps', added: 64, removed: 12 },
  { file: 'Search.xaml', folder: 'src/Views', added: 88, removed: 3 },
  { file: 'Search.cs', folder: 'src/Views', added: 41, removed: 6 },
  { file: 'IndexTests.cs', folder: 'tests', added: 73, removed: 0 },
  { file: 'CHANGELOG.md', folder: '', added: 4, removed: 0 },
]
const WINDOW_BUTTONS = ['#febc2e', '#28c840', '#ff5f57']

export function drawWindowButtons(pen: Pen, windowWidth: number) {
  pen.icon('plus', windowWidth - 220, 19, 16)
  pen.icon('layout-grid', windowWidth - 187, 19, 15, COLORS.soft, 1.8)
  pen.icon('square-kanban', windowWidth - 154, 19, 15, COLORS.soft, 1.8)
  WINDOW_BUTTONS.forEach((color, index) => pen.dot(windowWidth - 85 + index * 30, 19, 6.5, color))
}

export function drawRepository(pen: Pen, windowWidth: number, script: Script, progress: number) {
  const left = windowWidth - WIDTH - 6
  const right = left + WIDTH - 14
  const small = { size: 12, color: COLORS.dim }

  pen.line(left, 45, 1, 819)
  pen.line(left, 83, WIDTH, 1)
  pen.text('Repository', left + 11, 64, { weight: 600 })
  pen.icon('refresh-cw', windowWidth - 57, 64, 14, COLORS.soft, 1.8)
  pen.icon('panel-right-close', windowWidth - 27, 64, 14, COLORS.soft, 1.8)
  pen.icon('git-branch', left + 18, 104, 13, COLORS.dim)
  pen.text('main', left + 32, 104)
  pen.text('origin/main', left + 32, 123, small)
  pen.line(left, 138, WIDTH, 1)

  pen.text('Other worktrees', left + 11, 158, small)
  BRANCHES.forEach((branch, index) => {
    const y = 186 + index * 29
    pen.fade(0.25 + 0.75 * appear(progress, 0.54 + index * 0.07), () => {
      pen.icon('git-branch', left + 18, y, 13, COLORS.dim)
      pen.text(branch, left + 32, y)
    })
  })

  pen.text('Changes', left + 11, 278, small)
  pen.text(String(CHANGES.length), right, 278, { ...small, align: 'right' })
  CHANGES.forEach(({ file, folder, added, removed }, index) => {
    const y = 306 + index * 29
    const fileWidth = pen.text(file, left + 14, y)
    pen.text(folder, left + 22 + fileWidth, y, { ...small, maxWidth: 90 })
    const removedWidth = removed
      ? pen.text(`-${removed}`, right, y, { size: 12, color: COLORS.removed, align: 'right' }) + 7
      : 0
    pen.text(`+${added}`, right - removedWidth, y, { size: 12, color: COLORS.added, align: 'right' })
  })

  pen.line(left, 762, WIDTH, 1)
  pen.box(left + 10, 772, WIDTH - 20, 46, 6, COLORS.raised, COLORS.edge)
  pen.text(script.commit, left + 19, 787, { size: 12, maxWidth: WIDTH - 44 })
  let x = left + 18
  for (const action of ACTIONS) {
    const width = pen.text(action, x, 838, { size: 12, color: COLORS.soft })
    pen.box(x - 8, 826, width + 16, 24, 6, undefined, COLORS.edge)
    x += width + 22
  }
}
