const MAX_DENSITY = 2

// A canvas that belongs to a place of the page. The browser scrolls it with the text, so they never come apart.
export class Surface {
  readonly canvas: HTMLCanvasElement
  top = 0
  width = 0
  height = 0
  private readonly ctx: CanvasRenderingContext2D
  private density = 1
  private isBlank = true

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
  }

  resize() {
    const { width, height } = this.canvas.getBoundingClientRect()
    this.width = width
    this.height = height
    this.density = Math.min(window.devicePixelRatio, MAX_DENSITY)
    this.canvas.width = Math.round(width * this.density)
    this.canvas.height = Math.round(height * this.density)
    this.isBlank = true
  }

  shows(top: number, bottom: number) {
    return bottom > this.top && top < this.top + this.height
  }

  clear() {
    if (this.isBlank) return
    this.ctx.setTransform(1, 0, 0, 1, 0, 0)
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    this.isBlank = true
  }

  // Paints with the coordinates of the page, wherever the canvas is.
  paint(blend: GlobalCompositeOperation) {
    this.ctx.setTransform(this.density, 0, 0, this.density, 0, -this.top * this.density)
    this.ctx.globalCompositeOperation = blend
    this.isBlank = false
    return this.ctx
  }
}
