import { clamp } from '@/lib/math'

import { NARROW_WINDOW, WIDE_WINDOW, WINDOW_HEIGHT, type Rect } from './grid'

export interface StageLayout {
  // The window when it is seen whole, and the space it takes when it comes closer.
  whole: Rect
  close: Rect
  steps: { left: number; top: number; width: number }
  windowWidth: number
  isTall: boolean
}

const TALL_RATIO = 0.9
const PHONE = 760

function layoutTall(width: number, height: number, gutter: number): StageLayout {
  const margin = width < PHONE ? 12 : gutter
  const top = clamp(height * 0.2, 128, 210)
  const closeWidth = width - margin * 2
  const closeHeight = Math.min(height * 0.5, closeWidth * 1.16)
  const scale = Math.min(closeWidth / NARROW_WINDOW, closeHeight / WINDOW_HEIGHT)
  const wholeWidth = NARROW_WINDOW * scale
  const wholeHeight = WINDOW_HEIGHT * scale

  return {
    whole: {
      x: (width - wholeWidth) / 2,
      y: top + (closeHeight - wholeHeight) / 2,
      width: wholeWidth,
      height: wholeHeight,
    },
    close: { x: margin, y: top, width: closeWidth, height: closeHeight },
    steps: { left: gutter, top: top + closeHeight + 20, width: Math.min(620, width - gutter * 2) },
    windowWidth: NARROW_WINDOW,
    isTall: true,
  }
}

function layoutWide(width: number, height: number, gutter: number): StageLayout {
  const column = Math.max(230, width * 0.27)
  const ratio = WIDE_WINDOW / WINDOW_HEIGHT
  const windowWidth = Math.min(width - gutter * 2 - column - width * 0.045, (height - 120) * ratio)
  const windowHeight = windowWidth / ratio
  const rect = {
    x: width - gutter - windowWidth,
    y: (height - windowHeight) / 2 + 18,
    width: windowWidth,
    height: windowHeight,
  }
  return {
    whole: rect,
    close: rect,
    steps: { left: gutter, top: height * 0.36, width: column },
    windowWidth: WIDE_WINDOW,
    isTall: false,
  }
}

export function layoutStage(width: number, height: number, gutter: number): StageLayout {
  return width / height < TALL_RATIO ? layoutTall(width, height, gutter) : layoutWide(width, height, gutter)
}
