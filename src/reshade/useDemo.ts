import { useEffect, useState } from 'react'

import { MAPS, type GameMap } from './maps'

export type DemoMode = 'auto' | 'manual'
export type DemoPhase = 'dark' | 'reading' | 'shortcut' | 'search' | 'applied'

interface Scene {
  mode: DemoMode
  phase: DemoPhase
  map: GameMap
  query?: string
  seconds: number
}

const [FARM, CITY, FOREST] = MAPS as [GameMap, GameMap, GameMap]

function autoScenes(map: GameMap): Scene[] {
  return [
    { mode: 'auto', phase: 'dark', map, seconds: 1.5 },
    { mode: 'auto', phase: 'reading', map, seconds: 1.3 },
    { mode: 'auto', phase: 'applied', map, seconds: 3.4 },
  ]
}

function manualScenes(map: GameMap, typed: string): Scene[] {
  const letters = Array.from(typed, (_, index) => typed.slice(0, index + 1))
  return [
    { mode: 'manual', phase: 'dark', map, seconds: 0.8 },
    { mode: 'manual', phase: 'shortcut', map, seconds: 1.1 },
    { mode: 'manual', phase: 'search', map, query: '', seconds: 0.6 },
    ...letters.map((query, index): Scene => {
      const isLast = index === letters.length - 1
      return { mode: 'manual', phase: 'search', map, query, seconds: isLast ? 1.9 : 0.4 }
    }),
    { mode: 'manual', phase: 'applied', map, seconds: 3.4 },
  ]
}

const SCRIPT = [...autoScenes(FARM), ...manualScenes(FOREST, 're'), ...autoScenes(CITY), ...manualScenes(FARM, 'co')]

type Playing = { by: 'script'; index: number }
type Typing = { by: 'visitor'; phase: DemoPhase; map: GameMap; query: string }

// Plays the demo on its own until somebody types in the search box.
export function useDemo(isVisible: boolean) {
  const [state, setState] = useState<Playing | Typing>({ by: 'script', index: 0 })
  const isPlaying = state.by === 'script'
  const scene = isPlaying ? SCRIPT[state.index]! : { ...state, mode: 'manual' as const }
  const index = isPlaying ? state.index : -1

  useEffect(() => {
    if (!isVisible || index < 0) return
    const next = () => setState({ by: 'script', index: (index + 1) % SCRIPT.length })
    const timer = setTimeout(next, SCRIPT[index]!.seconds * 1000)
    return () => clearTimeout(timer)
  }, [isVisible, index])

  return {
    scene,
    isPlaying,
    showMode: (mode: DemoMode) => setState({ by: 'script', index: SCRIPT.findIndex((step) => step.mode === mode) }),
    type: (query: string) => setState({ by: 'visitor', phase: 'search', map: scene.map, query }),
    apply: (map: GameMap) => setState({ by: 'visitor', phase: 'applied', map, query: map.name }),
  }
}
