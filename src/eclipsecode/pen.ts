import { TAU } from '@/lib/math'

import { COLORS } from './colors'
import { BRANDS, ICONS, type Brand, type IconName } from './icons'

const TEXT_FONT = '"Segoe UI Variable Text", "Segoe UI", -apple-system, system-ui, Roboto, sans-serif'
const MONO_FONT = '"Cascadia Mono", ui-monospace, "SF Mono", "Roboto Mono", Menlo, monospace'
const MAX_CACHED_WIDTHS = 3000

interface TextOptions {
  size?: number
  color?: string
  weight?: number
  align?: 'left' | 'right' | 'center'
  maxWidth?: number
  mono?: boolean
}

interface Word {
  text: string
  x: number
}

export interface Paragraph {
  rows: Word[][]
  width: number
}

const iconPaths = new Map<IconName, Path2D>()
const brandPaths = new Map<Brand, Path2D>()
const widths = new Map<string, number>()
const paragraphs = new Map<string, Paragraph>()

function cached<Key, Value>(cache: Map<Key, Value>, key: Key, create: () => Value): Value {
  let value = cache.get(key)
  if (value === undefined) {
    value = create()
    cache.set(key, value)
  }
  return value
}

// The few brush strokes the whole window is painted with.
export class Pen {
  constructor(readonly ctx: CanvasRenderingContext2D) {}

  box(x: number, y: number, width: number, height: number, radius: number, fill?: string, edge?: string) {
    const { ctx } = this
    ctx.beginPath()
    ctx.roundRect(x, y, width, height, radius)
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
    if (edge) {
      ctx.strokeStyle = edge
      ctx.lineWidth = 1
      ctx.stroke()
    }
  }

  line(x: number, y: number, width: number, height: number) {
    this.ctx.fillStyle = COLORS.edge
    this.ctx.fillRect(x, y, width, height)
  }

  dot(x: number, y: number, radius: number, color: string) {
    this.ctx.beginPath()
    this.ctx.arc(x, y, radius, 0, TAU)
    this.ctx.fillStyle = color
    this.ctx.fill()
  }

  icon(name: IconName, x: number, y: number, size: number, color: string = COLORS.soft, weight = 2) {
    const { ctx } = this
    ctx.save()
    ctx.translate(x - size / 2, y - size / 2)
    ctx.scale(size / 24, size / 24)
    ctx.strokeStyle = color
    ctx.lineWidth = weight
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.stroke(cached(iconPaths, name, () => new Path2D(ICONS[name])))
    ctx.restore()
  }

  brand(name: Brand, x: number, y: number, size: number) {
    const { ctx } = this
    const { path, size: side, offset } = BRANDS[name]
    ctx.save()
    ctx.translate(x - size / 2, y - size / 2)
    ctx.scale(size / side, size / side)
    ctx.translate(-offset, -offset)
    ctx.fillStyle = name === 'claude' ? COLORS.claude : COLORS.soft
    ctx.fill(
      cached(brandPaths, name, () => new Path2D(path)),
      'evenodd',
    )
    ctx.restore()
  }

  // Writes one line and returns its width.
  text(content: string, x: number, y: number, options: TextOptions = {}) {
    const { size = 13, color = COLORS.ink, weight = 400, align = 'left', maxWidth = Infinity, mono = false } = options
    const { ctx } = this
    const font = `${weight} ${size}px ${mono ? MONO_FONT : TEXT_FONT}`
    const shown = this.shorten(content, font, maxWidth)

    ctx.font = font
    ctx.fillStyle = color
    ctx.textAlign = align
    ctx.textBaseline = 'middle'
    ctx.fillText(shown, x, y)
    return this.measure(shown, font)
  }

  wrap(content: string, size: number, maxWidth: number): Paragraph {
    return cached(paragraphs, `${size}|${maxWidth}|${content}`, () => {
      const font = `400 ${size}px ${TEXT_FONT}`
      const space = this.measure(' ', font)
      const rows: Word[][] = [[]]
      let x = 0
      let width = 0

      for (const text of content.split(' ')) {
        const wordWidth = this.measure(text, font)
        if (x > 0 && x + wordWidth > maxWidth) {
          rows.push([])
          x = 0
        }
        rows[rows.length - 1]!.push({ text, x })
        width = Math.max(width, x + wordWidth)
        x += wordWidth + space
      }
      return { rows, width }
    })
  }

  // Writes several lines and returns their height. Mentions get their own color.
  paragraph(content: string, x: number, y: number, maxWidth: number, lineHeight = 23, size = 14) {
    const { ctx } = this
    const { rows } = this.wrap(content, size, maxWidth)

    ctx.font = `400 ${size}px ${TEXT_FONT}`
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    rows.forEach((row, index) => {
      for (const word of row) {
        ctx.fillStyle = word.text.startsWith('@') ? COLORS.mention : COLORS.ink
        ctx.fillText(word.text, x + word.x, y + lineHeight * (index + 0.5))
      }
    })
    return rows.length * lineHeight
  }

  // Paints with some transparency, optionally sliding up into place.
  fade(alpha: number, paint: () => void, slide = 0) {
    if (alpha <= 0) return
    const { ctx } = this
    ctx.save()
    ctx.globalAlpha *= alpha
    if (slide) ctx.translate(0, (1 - alpha) * slide)
    paint()
    ctx.restore()
  }

  clip(area: { x: number; y: number; width: number; height: number }, paint: () => void) {
    const { ctx } = this
    ctx.save()
    ctx.beginPath()
    ctx.rect(area.x, area.y, area.width, area.height)
    ctx.clip()
    paint()
    ctx.restore()
  }

  private measure(content: string, font: string) {
    if (widths.size > MAX_CACHED_WIDTHS) widths.clear()
    return cached(widths, font + content, () => {
      this.ctx.font = font
      return this.ctx.measureText(content).width
    })
  }

  private shorten(content: string, font: string, maxWidth: number) {
    if (this.measure(content, font) <= maxWidth) return content
    let length = content.length
    while (length > 1 && this.measure(`${content.slice(0, length)}…`, font) > maxWidth) length--
    return `${content.slice(0, length).trimEnd()}…`
  }
}
