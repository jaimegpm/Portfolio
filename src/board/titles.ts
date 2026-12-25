import { trackBox, untrackBox, type Box } from '@/scroll/layout'

export interface TitleSlot {
  box: Box
  rows: readonly string[]
  isFirst: boolean
}

export const titles = new Set<TitleSlot>()

export function addTitle(element: Element, rows: readonly string[], isFirst: boolean) {
  const slot = { box: trackBox(element), rows, isFirst }
  titles.add(slot)
  return () => {
    titles.delete(slot)
    untrackBox(element)
  }
}
