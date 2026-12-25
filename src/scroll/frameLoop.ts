type FrameCallback = (time: number, delta: number) => void

const MAX_DELTA = 0.05

const callbacks = new Set<FrameCallback>()
let handle = 0
let previous = 0
let time = 0

function tick(now: number) {
  handle = requestAnimationFrame(tick)
  const delta = Math.min(MAX_DELTA, (now - previous) / 1000)
  previous = now
  time += delta
  callbacks.forEach((callback) => callback(time, delta))
}

// Runs everything that moves in one loop, in the order it was added.
export function onFrame(callback: FrameCallback) {
  if (callbacks.size === 0) {
    previous = performance.now()
    handle = requestAnimationFrame(tick)
  }
  callbacks.add(callback)

  return () => {
    callbacks.delete(callback)
    if (callbacks.size === 0) cancelAnimationFrame(handle)
  }
}
