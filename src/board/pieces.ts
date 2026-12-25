import { mix, smoothstep, TAU } from '@/lib/math'

import type { Gaze } from './gaze'
import type { Corners, Ink, Motion, Piece } from './piece'
import { PLATE_SIZE } from './plates'
import { addShape, type Shape } from './shape'
import type { Frame, Leg } from './stops'

export interface Scene {
  ctx: CanvasRenderingContext2D
  width: number
  height: number
  time: number
  gaze: Gaze
  intro: number
  calm: number
  fade: number
}

const STILL: Motion = {}

// Each ink slips and scatters in its own direction.
export const INK_ANGLE: Record<Ink, number> = { c: -TAU / 4, m: TAU / 12, y: (TAU * 5) / 12 }
const INK_DELAY: Record<Ink, number> = { c: 0, m: 0.05, y: 0.1 }

function place(piece: Piece, frame: Frame, { time, gaze }: Scene): Shape {
  const motion = piece.animate?.(time, gaze) ?? STILL
  return {
    x: frame.x + (piece.x + (motion.x ?? 0)) * frame.scale,
    y: frame.y + (piece.y + (motion.y ?? 0)) * frame.scale,
    width: piece.width * (motion.width ?? 1) * frame.scale,
    height: piece.height * (motion.height ?? 1) * frame.scale,
    corners: scaleCorners(piece.corners, frame.scale),
    rotation: piece.rotation,
    thickness: piece.thickness * frame.scale,
  }
}

function scaleCorners([a, b, c, d]: Corners, scale: number): Corners {
  return [a * scale, b * scale, c * scale, d * scale]
}

function mixCorners(from: Corners, to: Corners, amount: number): Corners {
  return [
    mix(from[0], to[0], amount),
    mix(from[1], to[1], amount),
    mix(from[2], to[2], amount),
    mix(from[3], to[3], amount),
  ]
}

function mixShapes(from: Shape, to: Shape, amount: number): Shape {
  return {
    x: mix(from.x, to.x, amount),
    y: mix(from.y, to.y, amount),
    width: mix(from.width, to.width, amount),
    height: mix(from.height, to.height, amount),
    corners: mixCorners(from.corners, to.corners, amount),
    rotation: mix(from.rotation, to.rotation, amount),
    thickness: mix(from.thickness, to.thickness, amount),
  }
}

// How far the pieces are from both drawings, from 0 to 1.
function measureFlight(progress: number) {
  return smoothstep(0.22, 0.42, progress) * smoothstep(0.88, 0.7, progress)
}

// Draws one ink. All its pieces share a single path, so an ink never darkens itself.
export function drawPlate(ink: Ink, leg: Leg, scene: Scene) {
  const { ctx, width, height, time, intro, calm } = scene
  const from = leg.from.plates()[ink]
  const to = leg.to.plates()[ink]
  const fromFrame = leg.from.frame()
  const toFrame = leg.to.frame()

  const angle = INK_ANGLE[ink]
  const slip = 1.5 + Math.sin(time * 0.8) * 0.7
  const slipX = Math.cos(angle + time * 0.25) * slip
  const slipY = Math.sin(angle + time * 0.25) * slip

  ctx.globalAlpha = from === to ? 1 : 1 - scene.fade * measureFlight(leg.progress)
  ctx.beginPath()
  for (let index = 0; index < PLATE_SIZE; index++) {
    const delay = (((index * 5) % PLATE_SIZE) / PLATE_SIZE) * 0.2 + INK_DELAY[ink]
    const turn = from === to ? 0 : smoothstep(0.24 + delay, 0.56 + delay, leg.progress)
    const start = place(from[index]!, fromFrame, scene)
    const shape = turn > 0 ? mixShapes(start, place(to[index]!, toFrame, scene), turn) : start

    const arc = Math.sin(Math.PI * turn)
    const reach = Math.min(width, height) * 0.16 * arc
    const side = index % 2 ? 1 : -1
    shape.x += Math.cos(angle + index * 0.7) * reach + slipX + Math.cos(angle + index * 1.3) * intro * width * 0.5
    shape.y += Math.sin(angle + index * 0.7) * reach + slipY + Math.sin(angle + index * 1.3) * intro * height * 0.5
    shape.rotation += side * (arc * 1.1 + intro * 2)
    shape.width *= calm
    shape.height *= calm

    const size = shape.width + shape.height
    if (shape.y + size > 0 && shape.y - size < height) addShape(ctx, shape)
  }
  ctx.fill()
  ctx.globalAlpha = 1
}
