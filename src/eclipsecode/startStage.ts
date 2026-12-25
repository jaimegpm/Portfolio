import { toPlates, type Plates } from '@/board/plates'
import { addStop } from '@/board/stops'
import { Surface } from '@/board/surface'
import type { Lang } from '@/i18n/types'
import { clamp, smoothstep } from '@/lib/math'
import { onFrame } from '@/scroll/frameLoop'
import { trackBox, untrackBox } from '@/scroll/layout'

import { agentsScene } from './agentsScene'
import { frameWindow, LAST_STEP, PANE_OF_STEP } from './camera'
import { drawWindow } from './drawWindow'
import { Pen } from './pen'
import { Playback } from './playback'
import { layoutStage, type StageLayout } from './stageLayout'

const MAX_DENSITY = 2.5
const IDLE_REFRESH = 0.1
const PAGE = { x: 0, y: 0, scale: 1 }

export interface StageElements {
  section: HTMLElement
  stage: HTMLElement
  canvas: HTMLCanvasElement
  agents: HTMLCanvasElement
  steps: HTMLElement
}

// Holds on each step and travels to the next one over the last part of its stretch.
function toPosition(progress: number) {
  const stretch = progress * (LAST_STEP + 1)
  const step = Math.min(LAST_STEP, Math.floor(stretch))
  return step === LAST_STEP ? LAST_STEP : step + smoothstep(0.62, 1, stretch - step)
}

function focusedPane(position: number) {
  const near = Math.round(position)
  const other = clamp(near + (position > near ? 1 : -1), 0, LAST_STEP)
  return PANE_OF_STEP[near] ?? PANE_OF_STEP[other] ?? null
}

// Moves the EclipseCode window with the scroll while its section stays on screen.
export function startStage({ section, stage, canvas, agents, steps }: StageElements, lang: Lang) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const pen = new Pen(ctx)
  const playback = new Playback()
  const surface = new Surface(agents)
  const box = trackBox(section)
  const items = [...steps.children] as HTMLElement[]
  const frame = canvas.parentElement!
  let layout: StageLayout
  let density = 1
  let position = 0
  let shownPosition = -1
  let time = 0
  let idle = 0
  let painted = ''
  let plates: { time: number; value: Plates } | null = null

  const resize = () => {
    const gutter = parseFloat(getComputedStyle(section).getPropertyValue('padding-left'))
    layout = layoutStage(stage.clientWidth, stage.clientHeight, gutter)
    density = Math.min(window.devicePixelRatio, MAX_DENSITY)
    const height = Math.max(layout.close.height, layout.whole.height)
    canvas.width = Math.round(layout.close.width * density)
    canvas.height = Math.round(height * density)
    canvas.style.width = `${layout.close.width}px`
    canvas.style.height = `${height}px`
    Object.assign(steps.style, {
      left: `${layout.steps.left}px`,
      top: `${layout.steps.top}px`,
      width: `${layout.steps.width}px`,
    })
    surface.resize()
    painted = ''
  }

  const travel = () => Math.max(1, box.height - stage.clientHeight)

  const moveSteps = () => {
    if (position === shownPosition) return
    shownPosition = position
    items.forEach((item, index) => {
      const shown = 1 - smoothstep(0.16, 0.46, Math.abs(position - index))
      item.style.opacity = String(shown)
      item.style.visibility = shown > 0.01 ? 'inherit' : 'hidden'
      item.style.transform = `translate3d(0, ${((index - position) * 34).toFixed(1)}px, 0)`
    })
  }

  const paint = (delta: number) => {
    const { rect, x, y, scale, dim } = frameWindow(layout, position)
    const pane = focusedPane(position)
    const state = [rect.x, rect.y, x, y, scale, dim, ...playback.progress].map((value) => value.toFixed(3)).join()
    idle += delta
    if (state === painted && idle < IDLE_REFRESH) return
    painted = state
    idle = 0

    frame.style.transform = `translate3d(${rect.x}px, ${rect.y}px, 0)`
    frame.style.width = `${rect.width}px`
    frame.style.height = `${rect.height}px`
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.setTransform(density, 0, 0, density, 0, 0)
    drawWindow(pen, {
      x,
      y,
      scale,
      windowWidth: layout.windowWidth,
      lang,
      time,
      progress: playback.progress,
      focus: pane === null ? null : { pane, amount: dim },
    })
  }

  const update = (now: number, delta: number) => {
    time = now
    const { scrollY, innerHeight } = window
    const travelled = clamp(scrollY - box.top, 0, travel())
    surface.top = box.top + travelled
    position = toPosition(travelled / travel())

    // The first picture takes the longest, so it is ready before anyone gets here.
    const isNear = box.top < scrollY + innerHeight * 1.1 && box.top + box.height > scrollY
    if (!isNear && painted) return
    playback.update(position, delta)
    moveSteps()
    paint(delta)
  }

  const scene = () => {
    if (plates?.time === time) return plates.value
    const { rect } = frameWindow(layout, position)
    const pieces = agentsScene({ ...rect, y: rect.y + surface.top }, position, time, layout.isTall)
    plates = { time, value: toPlates(pieces) }
    return plates.value
  }

  const observer = new ResizeObserver(resize)
  observer.observe(stage)
  resize()
  const stopFrames = onFrame(update)
  const removeStops = [0, 1].map((end) =>
    addStop({
      center: () => box.top + stage.clientHeight / 2 + end * travel(),
      frame: () => PAGE,
      plates: scene,
      surface,
    }),
  )

  return () => {
    observer.disconnect()
    stopFrames()
    removeStops.forEach((remove) => remove())
    untrackBox(section)
  }
}
