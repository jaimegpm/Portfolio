import { shakeTitles } from '@/board/startBoard'
import { setLanguage, useLanguage } from '@/i18n/language'
import type { Lang } from '@/i18n/types'

const LANGUAGES: Lang[] = ['es', 'en']

export function LanguageSwitch() {
  const { lang, t } = useLanguage()

  const change = () => {
    shakeTitles()
    setLanguage(lang === 'es' ? 'en' : 'es')
  }

  return (
    <button
      type="button"
      onClick={change}
      aria-label={t.controls.language}
      className="flex h-11 items-center text-base font-bold"
    >
      {LANGUAGES.map((code) => (
        <span key={code} className={`language ${code === lang ? 'is-current' : ''}`}>
          {code.toUpperCase()}
        </span>
      ))}
    </button>
  )
}
