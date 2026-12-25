import type { Gaze } from './gaze'

export const CYAN = 'c'
export const MAGENTA = 'm'
export const YELLOW = 'y'
export const BLUE = 'cm'
export const RED = 'my'
export const GREEN = 'cy'
export const BLACK = 'cmy'

export type Ink = typeof CYAN | typeof MAGENTA | typeof YELLOW
export type InkMix = Ink | typeof BLUE | typeof RED | typeof GREEN | typeof BLACK
export type Corners = readonly [number, number, number, number]

// Offsets are in board units, width and height multiply the size of the piece.
export interface Motion {
  x?: number
  y?: number
  width?: number
  height?: number
}

export type Animate = (time: number, gaze: Gaze) => Motion

export interface Piece {
  inks: InkMix
  x: number
  y: number
  width: number
  height: number
  corners: Corners
  rotation: number
  thickness: number
  animate?: Animate
}

interface PieceOptions {
  rotation?: number
  thickness?: number
  animate?: Animate
}

function toCorners(radius: number | Corners): Corners {
  return typeof radius === 'number' ? [radius, radius, radius, radius] : radius
}

// Drawings live on a board of 100 by 100. Blocks are placed by their top left corner.
export function block(
  inks: InkMix,
  left: number,
  top: number,
  width: number,
  height: number,
  radius: number | Corners = 0,
  { rotation = 0, thickness = Math.min(width, height) / 2, animate }: PieceOptions = {},
): Piece {
  return {
    inks,
    x: left + width / 2,
    y: top + height / 2,
    width,
    height,
    corners: toCorners(radius),
    rotation,
    thickness,
    animate,
  }
}

export function dot(inks: InkMix, x: number, y: number, diameter: number, options?: PieceOptions): Piece {
  return block(inks, x - diameter / 2, y - diameter / 2, diameter, diameter, diameter / 2, options)
}
