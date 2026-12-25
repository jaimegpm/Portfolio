import type { Corners } from './piece'

const QUARTER = Math.PI / 2

function fitCorners([a, b, c, d]: Corners, width: number, height: number): Corners {
  const fit = Math.min(1, width / (a + b || 1), height / (b + c || 1), width / (c + d || 1), height / (d + a || 1))
  return [a * fit, b * fit, c * fit, d * fit]
}

function addBox(ctx: CanvasRenderingContext2D, width: number, height: number, corners: Corners) {
  const [a, b, c, d] = fitCorners(corners, width, height)
  const right = width / 2
  const bottom = height / 2

  ctx.moveTo(a - right, -bottom)
  ctx.lineTo(right - b, -bottom)
  ctx.arc(right - b, b - bottom, b, -QUARTER, 0)
  ctx.lineTo(right, bottom - c)
  ctx.arc(right - c, bottom - c, c, 0, QUARTER)
  ctx.lineTo(d - right, bottom)
  ctx.arc(d - right, bottom - d, d, QUARTER, QUARTER * 2)
  ctx.lineTo(-right, a - bottom)
  ctx.arc(a - right, a - bottom, a, QUARTER * 2, QUARTER * 3)
  ctx.closePath()
}

// The same outline drawn backwards cuts a hole in the shape around it.
function addHole(ctx: CanvasRenderingContext2D, width: number, height: number, corners: Corners) {
  const [a, b, c, d] = fitCorners(corners, width, height)
  const right = width / 2
  const bottom = height / 2

  ctx.moveTo(-right, a - bottom)
  ctx.lineTo(-right, bottom - d)
  ctx.arc(d - right, bottom - d, d, QUARTER * 2, QUARTER, true)
  ctx.lineTo(right - c, bottom)
  ctx.arc(right - c, bottom - c, c, QUARTER, 0, true)
  ctx.lineTo(right, b - bottom)
  ctx.arc(right - b, b - bottom, b, 0, -QUARTER, true)
  ctx.lineTo(a - right, -bottom)
  ctx.arc(a - right, a - bottom, a, -QUARTER, -QUARTER * 2, true)
  ctx.closePath()
}

export interface Shape {
  x: number
  y: number
  width: number
  height: number
  corners: Corners
  rotation: number
  thickness: number
}

export function addShape(ctx: CanvasRenderingContext2D, shape: Shape) {
  const { x, y, width, height, corners, rotation, thickness } = shape
  if (width < 0.4 || height < 0.4) return

  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  addBox(ctx, width, height, corners)
  if (thickness < Math.min(width, height) / 2 - 0.5) {
    const [a, b, c, d] = corners
    const inner: Corners = [
      Math.max(0, a - thickness),
      Math.max(0, b - thickness),
      Math.max(0, c - thickness),
      Math.max(0, d - thickness),
    ]
    addHole(ctx, width - thickness * 2, height - thickness * 2, inner)
  }
  ctx.restore()
}
