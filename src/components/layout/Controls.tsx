import { LanguageSwitch } from './LanguageSwitch'
import { ThemeSwitch } from './ThemeSwitch'

export function Controls() {
  return (
    <div className="fixed top-[calc(10px+env(safe-area-inset-top))] right-[calc(var(--gutter)-10px)] z-20 flex items-center gap-1 rounded-lg bg-paper pr-0.5 pl-2">
      <LanguageSwitch />
      <ThemeSwitch />
    </div>
  )
}
