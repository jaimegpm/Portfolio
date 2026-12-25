import { scrollToPosition } from './smoothScroll'

// Every section is a stop. A section that stays on screen while it moves counts as several.
function findStops() {
  return [...document.querySelectorAll<HTMLElement>('main > section')].flatMap((section) => {
    const top = section.getBoundingClientRect().top + window.scrollY
    const count = Number(section.dataset.stops ?? 1)
    const travel = section.offsetHeight - window.innerHeight
    return Array.from({ length: count }, (_, index) => top + (count > 1 ? (travel * (index + 0.3)) / count : 0))
  })
}

export function scrollToNextStop() {
  const next = findStops().find((top) => top > window.scrollY + window.innerHeight * 0.15)
  scrollToPosition(next ?? window.scrollY + window.innerHeight)
}
