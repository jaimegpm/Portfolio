import { useEffect, useRef } from 'react'

import { startBoard } from '@/board/startBoard'
import { STRIPS } from '@/board/strips'

// The board behind the page, where every piece and every title is painted.
export function Board() {
  const board = useRef<HTMLDivElement>(null)

  useEffect(() => startBoard([...board.current!.querySelectorAll('canvas')]), [])

  return (
    <div ref={board} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {Array.from({ length: STRIPS }, (_, index) => (
        <canvas key={index} className="absolute top-0 left-0 will-change-transform h-[50lvh] w-full" />
      ))}
    </div>
  )
}
