import { smoothstep } from '@/lib/math'

import type { Ink } from './piece'
import { INK_ANGLE, type Scene } from './pieces'
import { INKS } from './plates'
import type { TitleSlot } from './titles'

const FONT = '"League Spartan"'
const TRACKING = -0.055
const LEADING = 0.84
const CAP_HEIGHT = 0.72
const REST = 1.3
const SPREAD = 0.13

let isReady = false
void document.fonts.load(`900 1rem ${FONT}`).finally(() => {
  isReady = true
})

// Letters are measured to fit their space, so the board waits for their font.
export function isLetteringReady() {
  return isReady
}

interface Fit {
  width: number
  height: number
  size: number
}

const fits = new WeakMap<TitleSlot, Fit>()

function setFont(ctx: CanvasRenderingContext2D, size: number) {
  ctx.font = `900 ${size}px ${FONT}, sans-serif`
  ctx.letterSpacing = `${size * TRACKING}px`
}

// The biggest letters that fit in the space the page leaves for the title.
function fitTitle(ctx: CanvasRenderingContext2D, title: TitleSlot) {
  const { width, height } = title.box
  const known = fits.get(title)
  if (known?.width === width && known.height === height) return known.size

  setFont(ctx, 100)
  const widest = Math.max(...title.rows.map((row) => ctx.measureText(row).width)) / 100
  const size = Math.min(width / widest, height / (title.rows.length * LEADING + 0.06))
  fits.set(title, { width, height, size })
  return size
}

// Titles are three prints of the same word. They only separate near the edges of the screen.
export function drawTitle(title: TitleSlot, colors: Record<Ink, string>, scene: Scene, shake: number) {
  const { ctx, width, height, time, intro } = scene
  const { box, rows, isFirst } = title
  const top = box.top - window.scrollY
  if (box.width === 0 || top + box.height < -120 || top > height + 120) return

  const size = fitTitle(ctx, title)
  const position = (top + box.height / 2) / height
  const loose = Math.max(
    smoothstep(0.72, 1.06, position),
    smoothstep(0.03, -0.16, position),
    isFirst ? intro : 0,
    shake,
  )
  const distance = REST + loose * Math.min(width, height) * SPREAD
  const left = box.left - size * 0.035
  const baseline = top + (box.height - size * (rows.length * LEADING + 0.02)) / 2 + size * CAP_HEIGHT

  setFont(ctx, size)
  for (const ink of INKS) {
    const angle = INK_ANGLE[ink] + 0.5 + time * 0.25 * (1 - loose)
    ctx.fillStyle = colors[ink]
    rows.forEach((row, index) => {
      ctx.fillText(
        row,
        left + Math.cos(angle) * distance,
        baseline + index * size * LEADING + Math.sin(angle) * distance,
      )
    })
  }
}
