import { CheckIcon } from '@/components/ui/icons'
import type { useDemo } from '@/reshade/useDemo'

import { MapScene } from './MapScene'
import { QuickSelector } from './QuickSelector'

interface DemoProps {
  demo: ReturnType<typeof useDemo>
  label: string
  searchLabel: string
}

// A match of the game with the app on top of it.
export function Demo({ demo, label, searchLabel }: DemoProps) {
  const { mode, phase, map, query = '' } = demo.scene
  const isApplied = phase === 'applied'
  const isSearching = phase === 'search' || (!demo.isPlaying && isApplied)

  return (
    <div
      role="group"
      aria-label={label}
      className="app relative aspect-video overflow-hidden rounded-2xl bg-black text-white select-none tall:aspect-square"
    >
      <MapScene
        key={`${map.name}-dark`}
        map={map}
        className="absolute inset-0 size-full animate-appear brightness-[0.24] saturate-50"
      />
      <div className={`filter-on absolute inset-0 ${isApplied ? 'is-on' : ''}`}>
        <MapScene map={map} className="size-full" />
      </div>

      {mode === 'auto' && (
        <div className="absolute bottom-[7%] left-[5%] max-w-[90%]">
          <p
            className={`map-title relative animate-appear uppercase ${phase === 'reading' ? 'is-reading' : ''}`}
            key={map.name}
          >
            {map.name}
          </p>
        </div>
      )}

      {phase === 'shortcut' && (
        <p className="absolute inset-x-0 bottom-[12%] flex animate-appear items-center justify-center gap-2">
          <kbd className="app-key is-pressed">Ctrl</kbd>
          <span className="text-[#afafaf]">+</span>
          <kbd className="app-key is-pressed">Middle click</kbd>
        </p>
      )}

      {isSearching && (
        <div className="absolute inset-x-[4%] top-[8%] flex animate-appear justify-center">
          <QuickSelector query={query} label={searchLabel} onType={demo.type} onApply={demo.apply} />
        </div>
      )}

      {(phase === 'reading' || isApplied) && (
        <p
          key={`${map.name}-${phase}`}
          aria-live={demo.isPlaying ? 'off' : 'polite'}
          className={`absolute flex animate-appear items-center gap-2 rounded-lg border border-white/15 bg-[#1b1b1bf0] px-3 py-2 text-sm font-semibold whitespace-nowrap ${
            mode === 'auto' ? 'bottom-[20%] left-[5%]' : 'bottom-[7%] left-1/2 -translate-x-1/2'
          }`}
        >
          {isApplied ? (
            <CheckIcon className="size-4 text-[#3a83f7]" />
          ) : (
            <i className="size-2 animate-pulse rounded-full bg-[#3a83f7]" />
          )}
          {isApplied ? `${map.name} → ${map.preset}` : 'Reading the map title'}
        </p>
      )}
    </div>
  )
}
