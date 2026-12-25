import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { useLanguage } from '@/i18n/language'
import { revealFrom } from '@/theme/reveal'
import { nextPreference, preferenceStore, setPreference, themeOf, themeStore } from '@/theme/theme'

const LABEL_MS = 1400

// One button for three choices. The disc is empty in light, full in dark and half full when it follows the system.
export function ThemeSwitch() {
  const { t } = useLanguage()
  const preference = useSyncExternalStore(preferenceStore.subscribe, preferenceStore.get)
  const button = useRef<HTMLButtonElement>(null)
  const [turns, setTurns] = useState(0)
  const [isLabelled, setLabelled] = useState(false)
  const label = t.controls.theme[preference]

  useEffect(() => {
    if (turns === 0) return
    const timer = setTimeout(() => setLabelled(false), LABEL_MS)
    return () => clearTimeout(timer)
  }, [turns])

  const change = () => {
    const next = nextPreference(preference)
    setTurns(turns + 1)
    setLabelled(true)
    if (themeOf(next) === themeStore.get()) setPreference(next)
    else revealFrom(button.current!, () => setPreference(next))
  }

  return (
    <button
      ref={button}
      type="button"
      onClick={change}
      aria-label={`${t.controls.changeTheme}: ${label}`}
      className="relative grid size-11 place-items-center"
    >
      <span className={`theme-label ${isLabelled ? 'is-shown' : ''}`} aria-hidden="true">
        {label}
      </span>
      <svg
        viewBox="0 0 24 24"
        className="theme-disc size-6"
        data-preference={preference}
        style={{ rotate: `${turns * 180}deg` }}
        aria-hidden="true"
      >
        <clipPath id="disc">
          <circle cx="12" cy="12" r="10.6" />
        </clipPath>
        <g clipPath="url(#disc)">
          <rect className="theme-fill" width="24" height="24" fill="currentColor" />
        </g>
        <circle cx="12" cy="12" r="10.4" fill="none" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    </button>
  )
}
