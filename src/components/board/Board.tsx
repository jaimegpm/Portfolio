import { useEffect, useRef } from 'react'

import { startBoard } from '@/board/startBoard'

// The canvas behind the page, where every piece and every title is painted.
export function Board() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => startBoard(canvas.current!), [])

  return (
    <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full" />
  )
}
