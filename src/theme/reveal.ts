const DURATION = 850
const EASING = 'cubic-bezier(0.6, 0, 0.2, 1)'
const LAYERS = ['ink-c', 'ink-m', 'ink-y', 'page']
const LAYER_DELAY = 70

// Opens the new theme in a circle from a point, with the three inks running ahead of it.
export function revealFrom(origin: Element, update: () => void) {
  if (!document.startViewTransition) {
    update()
    return
  }

  const root = document.documentElement
  const { left, top, width, height } = origin.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

  const transition = document.startViewTransition(() => {
    root.classList.add('is-revealing')
    update()
  })

  const open = () => {
    LAYERS.forEach((layer, index) => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          pseudoElement: `::view-transition-new(${layer})`,
          duration: DURATION,
          delay: index * LAYER_DELAY,
          easing: EASING,
          fill: 'both',
        },
      )
    })
  }
  transition.ready.then(open, () => {})
  void transition.finished.finally(() => root.classList.remove('is-revealing'))
}
