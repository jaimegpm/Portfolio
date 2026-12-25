import { PANE_OF_STEP } from './camera'

const RESTING = [1, 1, 1, 0.7]
const SECONDS = [5, 9, 1, 6.5]

// Plays each conversation when its step comes up, and rewinds it when the reader goes back.
export class Playback {
  readonly progress = [...RESTING]
  private readonly playing = RESTING.map(() => false)

  update(position: number, delta: number) {
    PANE_OF_STEP.forEach((pane, step) => {
      if (pane === null) return
      const distance = position - step

      if (!this.playing[pane] && distance > -0.55 && distance < 0.5) {
        this.playing[pane] = true
        this.progress[pane] = 0
      }
      if (this.playing[pane] && distance < -0.7) {
        this.playing[pane] = false
        this.progress[pane] = RESTING[pane]!
      }
      if (!this.playing[pane]) return
      const speed = Math.abs(distance) > 0.7 ? 5 : distance > -0.3 ? 1 : 0.25
      this.progress[pane] = Math.min(1, this.progress[pane]! + (delta / SECONDS[pane]!) * speed)
    })
  }
}
