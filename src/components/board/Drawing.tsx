import { useEffect, useRef } from 'react'

import { DRAWINGS, type DrawingName } from '@/board/drawings'
import { addDrawing } from '@/board/stops'

interface DrawingProps {
  name: DrawingName
  className?: string
}

// Leaves room on the page for a drawing. The board paints it when the reader gets there.
export function Drawing({ name, className = '' }: DrawingProps) {
  const slot = useRef<HTMLDivElement>(null)

  useEffect(() => addDrawing(slot.current!, DRAWINGS[name]), [name])

  return <div ref={slot} aria-hidden="true" className={`aspect-square ${className}`} />
}
