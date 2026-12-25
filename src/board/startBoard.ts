import { damp, easeOut } from '@/lib/math'
import { onFrame } from '@/scroll/frameLoop'
import { themeStore } from '@/theme/theme'

import { moveGaze, watchPointer, type Gaze } from './gaze'
import { drawTitle, isLetteringReady } from './lettering'
import { PALETTES } from './palette'
import { drawPrint, findHome, placePieces, type Scene } from './pieces'
import { INKS } from './plates'
import { findLeg } from './stops'
import { Strips } from './strips'
import type { Surface } from './surface'
import { titles } from './titles'

const INTRO_SECONDS = 2

let shake = 0

// Takes the titles apart for a moment, used when their words change.
export function shakeTitles() {
  shake = 0.5
}

export function startBoard(canvases: HTMLCanvasElement[]) {
  const strips = new Strips(canvases)
  const gaze: Gaze = { x: 0, y: 0, open: 1 }
  const scene: Scene = { scrollTop: 0, width: 0, height: 0, time: 0, gaze, intro: 1, isTall: false }
  let home: Surface | undefined
  let isResized = false
  let begun = 0

  const resize = () => {
    strips.resize()
    const { width, height } = strips
    scene.width = width
    scene.height = height
    scene.isTall = height > width
    isResized = true
  }

  const draw = (time: number, delta: number) => {
    if (!isLetteringReady()) return
    if (!isResized) resize()
    begun ||= time
    moveGaze(gaze, time, delta)
    shake = damp(shake, 0, 5, delta)
    scene.scrollTop = window.scrollY
    scene.time = time
    scene.intro = 1 - easeOut((time - begun) / INTRO_SECONDS)

    const palette = PALETTES[themeStore.get()]
    const leg = findLeg(scene.scrollTop + scene.height / 2)
    const prints = leg ? INKS.map((ink) => placePieces(ink, leg, scene)) : []
    const drawPieces = (surface: Surface) => prints.forEach((print) => drawPrint(surface, print, palette))

    home?.clear()
    home = leg ? findHome(leg) : undefined
    if (home) drawPieces(home)

    for (const surface of strips.follow(scene.scrollTop)) {
      surface.clear()
      if (!home) drawPieces(surface)
      titles.forEach((title) => drawTitle(surface, title, palette, scene, shake))
    }
  }

  const observer = new ResizeObserver(() => {
    isResized = false
  })
  observer.observe(canvases[0]!)
  const stopPointer = watchPointer()
  const stopFrames = onFrame(draw)

  return () => {
    observer.disconnect()
    stopPointer()
    stopFrames()
  }
}
