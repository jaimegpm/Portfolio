export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export const WINDOW_HEIGHT = 900
export const WIDE_WINDOW = 1440
export const NARROW_WINDOW = 1180
export const APPROVAL_PANE = 3

const PANE_HEIGHT = 397
const COLUMN = 242
const ROWS = [53, 458]
const GAP = 8

// The four chats of the window, from left to right and from top to bottom.
export function paneRects(windowWidth: number): Rect[] {
  const width = 452 + (windowWidth - WIDE_WINDOW) / 2
  return ROWS.flatMap((y) => [
    { x: COLUMN, y, width, height: PANE_HEIGHT },
    { x: COLUMN + width + GAP, y, width, height: PANE_HEIGHT },
  ])
}
