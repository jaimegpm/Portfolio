import { smoothstep } from '@/lib/math'

import type { Palette } from './palette'
import { INK_ANGLE, type Scene } from './pieces'
import { INKS } from './plates'
import type { Surface } from './surface'
import type { TitleSlot } from './titles'

const FONT = '"League Spartan"'
const TRACKING = -0.055
const LEADING = 0.84
const CAP_HEIGHT = 0.72
const REST = 1.3
const SPREAD = 0.13
const LOWEST = 0.05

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
export function drawTitle(
  surface: Surface,
  title: TitleSlot,
  { inks, blend }: Palette,
  { scrollTop, width, height, time, intro, isTall }: Scene,
  shake: number,
) {
  const { box, rows, isFirst } = title
  const middle = box.top + box.height / 2
  const position = (middle - scrollTop) / height
  const loose = Math.max(
    smoothstep(0.72, 1.06, position),
    smoothstep(0.03, -0.16, position),
    isFirst ? intro : 0,
    shake,
  )
  const distance = REST + loose * Math.min(width, height) * SPREAD
  const reach = box.height * 0.75 + distance
  if (box.width === 0 || !surface.shows(middle - reach, middle + reach)) return

  const ctx = surface.paint(blend)
  const size = fitTitle(ctx, title)
  const left = box.left - size * 0.035
  const baseline = middle - (size * (rows.length * LEADING + 0.02)) / 2 + size * CAP_HEIGHT

  // On a tall screen the text is right below, so no ink comes down on it.
  const lowest = isTall ? size * LOWEST : distance

  setFont(ctx, size)
  for (const ink of INKS) {
    const angle = INK_ANGLE[ink] + 0.5 + time * 0.25 * (1 - loose)
    const x = left + Math.cos(angle) * distance
    const y = baseline + Math.min(lowest, Math.sin(angle) * distance)
    ctx.fillStyle = inks[ink]
    rows.forEach((row, index) => {
      ctx.fillText(row, x, y + index * size * LEADING)
    })
  }
}
