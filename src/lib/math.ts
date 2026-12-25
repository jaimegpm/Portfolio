export const TAU = Math.PI * 2

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

export function mix(from: number, to: number, amount: number) {
  return from + (to - from) * amount
}

export function smoothstep(start: number, end: number, value: number) {
  const t = clamp((value - start) / (end - start))
  return t * t * (3 - 2 * t)
}

export function easeOut(value: number) {
  return 1 - (1 - clamp(value)) ** 3
}

// Moves towards a target at the same pace on every refresh rate.
export function damp(from: number, to: number, speed: number, delta: number) {
  return mix(from, to, 1 - Math.exp(-speed * delta))
}
