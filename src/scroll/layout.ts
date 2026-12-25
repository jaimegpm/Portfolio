export interface Box {
  top: number
  left: number
  width: number
  height: number
}

const boxes = new Map<Element, Box>()

function measure(element: Element, box: Box) {
  const rect = element.getBoundingClientRect()
  box.top = rect.top + window.scrollY
  box.left = rect.left
  box.width = rect.width
  box.height = rect.height
}

function measureAll() {
  boxes.forEach((box, element) => measure(element, box))
}

const observer = new ResizeObserver(measureAll)

// Keeps the position of an element in the document, so frames never read the DOM.
export function trackBox(element: Element): Box {
  const known = boxes.get(element)
  if (known) return known

  if (boxes.size === 0) {
    observer.observe(document.body)
    window.addEventListener('resize', measureAll)
  }
  observer.observe(element)
  const box = { top: 0, left: 0, width: 0, height: 0 }
  measure(element, box)
  boxes.set(element, box)
  return box
}

export function untrackBox(element: Element) {
  boxes.delete(element)
  observer.unobserve(element)
  if (boxes.size > 0) return
  observer.disconnect()
  window.removeEventListener('resize', measureAll)
}
