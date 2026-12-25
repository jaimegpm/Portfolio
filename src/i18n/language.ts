import { useSyncExternalStore } from 'react'

import { readStorage, writeStorage } from '@/lib/storage'
import { createStore } from '@/lib/store'

import { en } from './en'
import { es } from './es'
import type { Dictionary, Lang } from './types'

const STORAGE_KEY = 'language'
const DICTIONARIES: Record<Lang, Dictionary> = { es, en }

function isLang(value: string | null): value is Lang {
  return value === 'es' || value === 'en'
}

// Follows the language of the system until somebody picks one.
function readLanguage(): Lang {
  const saved = readStorage(STORAGE_KEY)
  if (isLang(saved)) return saved
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

const store = createStore<Lang>(readLanguage())

function applyLanguage() {
  const { title, description } = DICTIONARIES[store.get()].meta
  document.documentElement.lang = store.get()
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
}

export function setLanguage(lang: Lang) {
  writeStorage(STORAGE_KEY, lang)
  store.set(lang)
}

export function useLanguage() {
  const lang = useSyncExternalStore(store.subscribe, store.get)
  return { lang, t: DICTIONARIES[lang] }
}

store.subscribe(applyLanguage)
window.addEventListener('languagechange', () => store.set(readLanguage()))
applyLanguage()
