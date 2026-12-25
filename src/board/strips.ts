import { Surface } from './surface'

const PER_SCREEN = 2
const LOOK_AHEAD_FRAMES = 3
const EDGE = 48

// What is on screen, plus one more screen in the direction of the reader.
export const STRIPS = PER_SCREEN * 2 + 1

// The board is as long as the page, so a few canvases of half a screen take turns along it.
// Each one only changes place out of sight, and then the browser moves it with the text.
export class Strips {
  width = 0
  height = 0
  readonly surfaces: Surface[]
  private step = 1
  private scrollTop = 0
  private isGoingUp = false

  constructor(canvases: HTMLCanvasElement[]) {
    this.surfaces = canvases.map((canvas) => new Surface(canvas))
  }

  resize() {
    this.surfaces.forEach((surface) => {
      surface.resize()
      surface.top = NaN
    })
    const { width, height } = this.surfaces[0]!
    this.width = width
    this.height = height * PER_SCREEN
    // Whole pixels keep the letters sharp where two canvases meet.
    this.step = Math.floor(height * window.devicePixelRatio) / window.devicePixelRatio
  }

  // Finds the canvases to paint on this frame: the ones in sight and the ones about to be.
  follow(scrollTop: number): Surface[] {
    const ahead = (scrollTop - this.scrollTop) * LOOK_AHEAD_FRAMES
    if (ahead !== 0) this.isGoingUp = ahead < 0
    this.scrollTop = scrollTop

    const top = scrollTop - EDGE + Math.min(0, ahead)
    const bottom = scrollTop + this.height + EDGE + Math.max(0, ahead)
    const first = Math.max(0, Math.floor(scrollTop / this.step) - (this.isGoingUp ? PER_SCREEN : 0))
    const count = this.surfaces.length

    return this.surfaces.filter((surface, index) => {
      const place = first + ((((index - first) % count) + count) % count)
      const isNew = this.move(surface, place * this.step)
      return isNew || surface.shows(top, bottom)
    })
  }

  private move(surface: Surface, top: number) {
    if (surface.top === top) return false
    surface.top = top
    surface.canvas.style.transform = `translateY(${top}px)`
    return true
  }
}
