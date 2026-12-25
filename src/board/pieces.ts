import { mix, smoothstep, TAU } from '@/lib/math'

import type { Gaze } from './gaze'
import type { Palette } from './palette'
import type { Corners, Ink, Motion, Piece } from './piece'
import { PLATE_SIZE } from './plates'
import { addShape, type Shape } from './shape'
import type { Frame, Leg } from './stops'
import type { Surface } from './surface'

export interface Scene {
  scrollTop: number
  width: number
  height: number
  time: number
  gaze: Gaze
  intro: number
  isTall: boolean
}

const STILL: Motion = {}

// Each ink slips and scatters in its own direction.
export const INK_ANGLE: Record<Ink, number> = { c: -TAU / 4, m: TAU / 12, y: (TAU * 5) / 12 }
const INK_DELAY: Record<Ink, number> = { c: 0, m: 0.05, y: 0.1 }
const PIECE_DELAY = 0.2

// The part of a leg where the pieces travel. The slowest one lands last.
const TAKE_OFF = 0.24
const TRAVEL = 0.32
const LANDED = TAKE_OFF + TRAVEL + PIECE_DELAY + INK_DELAY.y
const SMALLEST = 0.4
const FLIGHT_FADE = 0.62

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

// The canvas of the drawing where the pieces rest, when it has its own.
export function findHome({ from, to, progress }: Leg): Surface | undefined {
  if (progress <= TAKE_OFF || from.surface === to.surface) return from.surface
  return progress >= LANDED ? to.surface : undefined
}

export interface Print {
  ink: Ink
  alpha: number
  shapes: Shape[]
}

// Places every piece of one ink on the page.
export function placePieces(ink: Ink, leg: Leg, scene: Scene): Print {
  const { width, height, time, intro, isTall } = scene
  const from = leg.from.plates()[ink]
  const to = leg.to.plates()[ink]
  const fromFrame = leg.from.frame()
  const toFrame = leg.to.frame()

  const angle = INK_ANGLE[ink]
  const slip = 1.5 + Math.sin(time * 0.8) * 0.7
  const slipX = Math.cos(angle + time * 0.25) * slip
  const slipY = Math.sin(angle + time * 0.25) * slip
  const shapes: Shape[] = []

  for (let index = 0; index < PLATE_SIZE; index++) {
    const start = TAKE_OFF + (((index * 5) % PLATE_SIZE) / PLATE_SIZE) * PIECE_DELAY + INK_DELAY[ink]
    const turn = from === to ? 0 : smoothstep(start, start + TRAVEL, leg.progress)
    const resting = place(from[index]!, fromFrame, scene)
    const shape = turn > 0 ? mixShapes(resting, place(to[index]!, toFrame, scene), turn) : resting
    if (shape.width < SMALLEST || shape.height < SMALLEST) continue

    const arc = Math.sin(Math.PI * turn)
    const reach = Math.min(width, height) * 0.16 * arc
    const side = index % 2 ? 1 : -1
    shape.x += Math.cos(angle + index * 0.7) * reach + slipX + Math.cos(angle + index * 1.3) * intro * width * 0.5
    shape.y += Math.sin(angle + index * 0.7) * reach + slipY + Math.sin(angle + index * 1.3) * intro * height * 0.5
    shape.rotation += side * (arc * 1.1 + intro * 2)
    shapes.push(shape)
  }

  // On a tall screen the pieces cross the text, so they fade on the way to keep it easy to read.
  const fade = isTall && from !== to ? FLIGHT_FADE * measureFlight(leg.progress) : 0
  return { ink, alpha: 1 - fade, shapes }
}

// All the pieces of an ink share a single path, so an ink never darkens itself.
export function drawPrint(surface: Surface, { ink, alpha, shapes }: Print, { inks, blend }: Palette) {
  const seen = shapes.filter(({ y, width, height }) => surface.shows(y - width - height, y + width + height))
  if (seen.length === 0) return

  const ctx = surface.paint(blend)
  ctx.fillStyle = inks[ink]
  ctx.globalAlpha = alpha
  ctx.beginPath()
  seen.forEach((shape) => addShape(ctx, shape))
  ctx.fill()
  ctx.globalAlpha = 1
}
