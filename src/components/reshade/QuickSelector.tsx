import { useState, type KeyboardEvent } from 'react'

import { SearchIcon } from '@/components/ui/icons'
import type { GameMap } from '@/reshade/maps'
import { searchMaps } from '@/reshade/search'

import { MapScene } from './MapScene'

const MAX_RESULTS = 4

interface QuickSelectorProps {
  query: string
  label: string
  onType: (query: string) => void
  onApply: (map: GameMap) => void
}

// The search box of the app. It works for real, with the same order of results.
export function QuickSelector({ query, label, onType, onApply }: QuickSelectorProps) {
  const [selected, setSelected] = useState(0)
  const results = searchMaps(query).slice(0, MAX_RESULTS)
  const current = Math.min(selected, Math.max(0, results.length - 1))

  const handleKey = (event: KeyboardEvent) => {
    const map = results[current]
    if (event.key === 'Enter' && map) onApply(map)
    else if (event.key === 'ArrowDown') setSelected(Math.min(current + 1, results.length - 1))
    else if (event.key === 'ArrowUp') setSelected(Math.max(current - 1, 0))
    else return
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div className="app-panel w-[min(100%,28rem)]">
      <label className="flex h-13 items-center gap-3 rounded-lg border border-white/15 bg-[#1b1b1bf0] px-4">
        <SearchIcon className="size-4.5 shrink-0 text-[#afafaf]" />
        <input
          value={query}
          onChange={(event) => {
            setSelected(0)
            onType(event.target.value)
          }}
          onFocus={() => onType(query)}
          onKeyDown={handleKey}
          aria-label={label}
          placeholder="Search maps"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          className="w-full bg-transparent text-[max(1rem,16px)] outline-none placeholder:text-[#afafaf]"
        />
      </label>
      {results.length > 0 && (
        <ul className="mt-1.5 rounded-lg border border-white/15 bg-[#1b1b1bf0] p-1">
          {results.map((map, index) => (
            <li key={map.name}>
              <button
                type="button"
                onClick={() => onApply(map)}
                className={`flex h-12.5 w-full items-center gap-3 rounded-md px-2 text-left ${
                  index === current ? 'bg-white/12' : 'hover:bg-white/8'
                }`}
              >
                <MapScene map={map} className="h-8.5 w-14 shrink-0 rounded-sm" />
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-sm font-semibold">{map.name}</b>
                  <span className="block truncate text-xs text-[#afafaf]">{map.preset}</span>
                </span>
                {index === current && <kbd className="app-key">Enter</kbd>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
