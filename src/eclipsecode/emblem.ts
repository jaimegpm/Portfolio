import { TAU } from '@/lib/math'

const ORBITS = [
  { width: 110, height: 32.5, tilt: -20 },
  { width: 105, height: 37.5, tilt: 40 },
  { width: 100, height: 42.5, tilt: 100 },
]
const BACKGROUND = '#0b0d1a'
const EDGE = '#9aa1ff'
const LIGHT = '#f4f6ff'
const STROKE = 11

function drawOrbits(ctx: CanvasRenderingContext2D, isFront: boolean) {
  for (const { width, height, tilt } of ORBITS) {
    const gradient = ctx.createLinearGradient(-width, 0, width, 0)
    gradient.addColorStop(0, EDGE)
    gradient.addColorStop(0.6, LIGHT)
    gradient.addColorStop(1, EDGE)

    ctx.save()
    ctx.rotate((tilt / 360) * TAU)
    ctx.beginPath()
    ctx.ellipse(0, 0, width, height, 0, isFront ? 0 : Math.PI, isFront ? Math.PI : TAU)
    if (isFront) {
      ctx.strokeStyle = BACKGROUND
      ctx.lineWidth = STROKE + 3
      ctx.stroke()
    }
    ctx.strokeStyle = gradient
    ctx.lineWidth = STROKE
    ctx.stroke()
    ctx.restore()
  }
}

// The Eclipse emblem, a planet with three orbits.
export function drawEmblem(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size / 256, size / 256)
  ctx.lineCap = 'round'
  drawOrbits(ctx, false)
  ctx.beginPath()
  ctx.arc(0, 0, 49, 0, TAU)
  ctx.fillStyle = BACKGROUND
  ctx.fill()
  ctx.beginPath()
  ctx.arc(0, 0, 50, TAU * 0.4, TAU * 1.21)
  ctx.strokeStyle = LIGHT
  ctx.lineWidth = 7
  ctx.stroke()
  drawOrbits(ctx, true)
  ctx.restore()
}
