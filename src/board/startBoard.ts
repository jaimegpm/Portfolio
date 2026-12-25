import { damp, easeOut } from '@/lib/math'
import { onFrame } from '@/scroll/frameLoop'
import { themeStore } from '@/theme/theme'

import { moveGaze, watchPointer, type Gaze } from './gaze'
import { drawTitle, isLetteringReady } from './lettering'
import { PALETTES } from './palette'
import { drawPlate, type Scene } from './pieces'
import { INKS } from './plates'
import { measureCalm } from './quietZone'
import { findLeg } from './stops'
import { titles } from './titles'

const MAX_DENSITY = 2
const INTRO_SECONDS = 2
const FLIGHT_FADE = 0.62

let shake = 0

// Takes the titles apart for a moment, used when their words change.
export function shakeTitles() {
  shake = 0.5
}

export function startBoard(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const gaze: Gaze = { x: 0, y: 0, open: 1 }
  const scene: Scene = { ctx, width: 0, height: 0, time: 0, gaze, intro: 1, calm: 1, fade: 0 }
  let density = 1
  let begun = 0

  const resize = () => {
    density = Math.min(window.devicePixelRatio, MAX_DENSITY)
    scene.width = canvas.clientWidth
    scene.height = canvas.clientHeight
    // On a tall screen the pieces cross the text, so they fade on the way to keep it easy to read.
    scene.fade = scene.height > scene.width ? FLIGHT_FADE : 0
    canvas.width = Math.round(scene.width * density)
    canvas.height = Math.round(scene.height * density)
  }

  const draw = (time: number, delta: number) => {
    if (!isLetteringReady()) return
    begun ||= time
    moveGaze(gaze, time, delta)
    shake = damp(shake, 0, 5, delta)
    scene.time = time
    scene.intro = 1 - easeOut((time - begun) / INTRO_SECONDS)
    scene.calm = damp(scene.calm, measureCalm(scene.height), 9, delta)

    const { inks, blend } = PALETTES[themeStore.get()]
    ctx.setTransform(density, 0, 0, density, 0, 0)
    ctx.clearRect(0, 0, scene.width, scene.height)
    ctx.globalCompositeOperation = blend

    const leg = findLeg(window.scrollY + scene.height / 2)
    for (const ink of INKS) {
      ctx.fillStyle = inks[ink]
      if (leg) drawPlate(ink, leg, scene)
    }
    titles.forEach((title) => drawTitle(title, inks, scene, shake))
  }

  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  const stopPointer = watchPointer()
  const stopFrames = onFrame(draw)

  return () => {
    observer.disconnect()
    stopPointer()
    stopFrames()
  }
}
