import { clamp, mix, smoothstep } from '@/lib/math'

import { APPROVAL_PANE, paneRects, WINDOW_HEIGHT, type Rect } from './grid'
import type { StageLayout } from './stageLayout'

// The chat that each step explains. The first and the last one show the whole window.
export const PANE_OF_STEP: readonly (number | null)[] = [null, 0, 1, APPROVAL_PANE, null]
export const LAST_STEP = PANE_OF_STEP.length - 1

interface Shot {
  x: number
  y: number
  width: number
  height: number
  isClose: boolean
}

export interface CameraView {
  rect: Rect
  x: number
  y: number
  scale: number
  dim: number
}

function shotOf(step: number, { windowWidth, isTall }: StageLayout): Shot {
  const pane = PANE_OF_STEP[step]
  if (pane === null || pane === undefined) {
    return { x: windowWidth / 2, y: WINDOW_HEIGHT / 2, width: windowWidth, height: WINDOW_HEIGHT, isClose: false }
  }
  const { x, y, width, height } = paneRects(windowWidth)[pane]!
  return {
    x: x + width / 2,
    y: y + height / 2,
    width: width + (isTall ? 18 : 44),
    height: height + (isTall ? 18 : 40),
    isClose: true,
  }
}

function mixRects(from: Rect, to: Rect, amount: number): Rect {
  return {
    x: mix(from.x, to.x, amount),
    y: mix(from.y, to.y, amount),
    width: mix(from.width, to.width, amount),
    height: mix(from.height, to.height, amount),
  }
}

// Keeps the picture inside the window when it is bigger than the space it has.
function keepInside(center: number, visible: number, total: number) {
  return visible >= total ? total / 2 : clamp(center, visible / 2, total - visible / 2)
}

export function frameWindow(layout: StageLayout, position: number): CameraView {
  const step = Math.min(LAST_STEP - 1, Math.floor(position))
  const travel = smoothstep(0, 1, position - step)
  const from = shotOf(step, layout)
  const to = shotOf(step + 1, layout)
  const zoom = mix(Number(from.isClose), Number(to.isClose), travel)
  const stepBack = from.isClose && to.isClose ? Math.sin(Math.PI * travel) * 0.3 : 0

  const rect = mixRects(layout.whole, layout.close, zoom)
  const fit = (shot: Shot) => Math.min(rect.width / shot.width, rect.height / shot.height)
  const scale = Math.exp(mix(Math.log(fit(from)), Math.log(fit(to)), travel)) * (1 - stepBack)
  const x = keepInside(mix(from.x, to.x, travel), rect.width / scale, layout.windowWidth)
  const y = keepInside(mix(from.y, to.y, travel), rect.height / scale, WINDOW_HEIGHT)

  return {
    rect,
    x: rect.width / 2 - x * scale,
    y: rect.height / 2 - y * scale,
    scale,
    dim: smoothstep(0.45, 1, zoom) * (1 - Math.min(1, stepBack * 2.2)),
  }
}
