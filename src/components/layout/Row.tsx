import type { ReactNode } from 'react'

import type { DrawingName } from '@/board/drawings'
import { Drawing } from '@/components/board/Drawing'

interface RowProps {
  drawing: DrawingName
  isReversed?: boolean
  className?: string
  children: ReactNode
}

// Text on one side and a drawing on the other. On a phone the drawing goes first.
export function Row({ drawing, isReversed = false, className = '', children }: RowProps) {
  return (
    <div
      className={`grid min-h-[92svh] grid-cols-2 items-center gap-[7vw] tall:min-h-[88svh] tall:grid-cols-1 tall:content-center tall:gap-6 ${className}`}
    >
      <div>{children}</div>
      <Drawing
        name={drawing}
        className={`w-[min(100%,66svh)] justify-self-center tall:order-first tall:w-[min(78vw,42svh)] ${
          isReversed ? 'order-first' : ''
        }`}
      />
    </div>
  )
}
