import type { Ink, Piece } from './piece'

export const INKS: readonly Ink[] = ['c', 'm', 'y']
export const PLATE_SIZE = 18

export type Plates = Record<Ink, Piece[]>

function hide(piece: Piece): Piece {
  return { ...piece, width: 0, height: 0, thickness: 0, corners: [0, 0, 0, 0], animate: undefined }
}

function toPlate(ink: Ink, drawing: Piece[]): Piece[] {
  const used = drawing.filter((piece) => piece.inks.includes(ink))
  return Array.from({ length: PLATE_SIZE }, (_, index) => used[index] ?? hide(used[index % used.length]!))
}

// Splits a drawing by ink, like a printing press. Every plate has the same size so any drawing can turn into any other.
export function toPlates(drawing: Piece[]): Plates {
  return { c: toPlate('c', drawing), m: toPlate('m', drawing), y: toPlate('y', drawing) }
}
