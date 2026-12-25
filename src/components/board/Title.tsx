import { useEffect, useRef } from 'react'

import { addTitle } from '@/board/titles'

interface TitleProps {
  text: string
  className: string
  isFirst?: boolean
}

// A heading whose letters are printed by the board. The size of the box decides the size of the letters.
export function Title({ text, className, isFirst = false }: TitleProps) {
  const slot = useRef<HTMLHeadingElement>(null)
  const Heading = isFirst ? 'h1' : 'h2'

  useEffect(() => addTitle(slot.current!, isFirst ? text.split(' ') : [text], isFirst), [text, isFirst])

  return (
    <Heading ref={slot} className={className}>
      <span className="sr-only">{text}</span>
    </Heading>
  )
}
