import Lenis from 'lenis'

import { onFrame } from './frameLoop'

let lenis: Lenis | null = null

// Smooths the wheel and the keyboard. Touch screens keep their own scroll, with nothing listening to the finger.
export function startSmoothScroll() {
  if (window.matchMedia('(pointer: coarse)').matches) return () => {}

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
