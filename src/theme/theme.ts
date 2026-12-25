import { readStorage, writeStorage } from '@/lib/storage'
import { createStore } from '@/lib/store'

export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'

const STORAGE_KEY = 'theme'
const PAPER: Record<Theme, string> = { light: '#f6f4ef', dark: '#000000' }

const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

function readPreference(): ThemePreference {
  const saved = readStorage(STORAGE_KEY)
  return saved === 'light' || saved === 'dark' ? saved : 'system'
}

function systemTheme(): Theme {
  return systemDark.matches ? 'dark' : 'light'
}

function resolve(preference: ThemePreference): Theme {
  return preference === 'system' ? systemTheme() : preference
}

export const preferenceStore = createStore<ThemePreference>(readPreference())
export const themeStore = createStore<Theme>(resolve(preferenceStore.get()))

function applyTheme() {
  const theme = resolve(preferenceStore.get())
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PAPER[theme])
  themeStore.set(theme)
}

export function setPreference(preference: ThemePreference) {
  writeStorage(STORAGE_KEY, preference)
  preferenceStore.set(preference)
  applyTheme()
}

// Starts with the opposite of what is on screen, so the first click always changes something.
export function nextPreference(preference: ThemePreference): ThemePreference {
  const opposite: Theme = systemTheme() === 'dark' ? 'light' : 'dark'
  if (preference === 'system') return opposite
  return preference === opposite ? systemTheme() : 'system'
}

export function themeOf(preference: ThemePreference): Theme {
  return resolve(preference)
}

systemDark.addEventListener('change', applyTheme)
applyTheme()
