import Lenis from 'lenis'

import { onFrame } from './frameLoop'

let lenis: Lenis | null = null

// Smooths the wheel and the keyboard. Touch keeps the scroll of the device.
export function startSmoothScroll() {
  const instance = new Lenis({ smoothKeyboard: true, respectReducedMotion: false })
  const stop = onFrame(() => instance.raf(performance.now()))
  lenis = instance

  return () => {
    stop()
    instance.destroy()
    lenis = null
  }
}

export function scrollToPosition(top: number) {
  if (lenis) lenis.scrollTo(top, { duration: 1.4 })
  else window.scrollTo({ top, behavior: 'smooth' })
}
