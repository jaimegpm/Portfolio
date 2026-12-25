import { useEffect, useState } from 'react'

interface Hint {
  direction: 'down' | 'up'
  isShown: boolean
}

const WAIT = { start: 1800, middle: 9000, end: 2500 }

function readPlace(): keyof typeof WAIT {
  const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
  if (left < window.innerHeight * 0.25) return 'end'
  return window.scrollY < 40 ? 'start' : 'middle'
}

const ACTIVITY = ['scroll', 'keydown', 'pointerdown'] as const

// Suggests where to go when the page has been still for a while.
export function useIdleHint(): Hint {
  const [hint, setHint] = useState<Hint>({ direction: 'down', isShown: false })

  useEffect(() => {
    let timer = 0
    const wait = () => {
      setHint((last) => (last.isShown ? { ...last, isShown: false } : last))
      clearTimeout(timer)
      const place = readPlace()
      const direction = place === 'end' ? 'up' : 'down'
      timer = window.setTimeout(() => setHint({ direction, isShown: true }), WAIT[place])
    }
    wait()
    ACTIVITY.forEach((name) => window.addEventListener(name, wait, { passive: true }))
    return () => {
      clearTimeout(timer)
      ACTIVITY.forEach((name) => window.removeEventListener(name, wait))
    }
  }, [])

  return hint
}
