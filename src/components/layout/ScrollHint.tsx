import { useLanguage } from '@/i18n/language'
import { scrollToNextStop } from '@/scroll/nextStop'
import { scrollToPosition } from '@/scroll/smoothScroll'
import { useIdleHint } from '@/scroll/useIdleHint'

export function ScrollHint() {
  const { t } = useLanguage()
  const { direction, isShown } = useIdleHint()
  const goesUp = direction === 'up'

  return (
    <button
      type="button"
      onClick={() => (goesUp ? scrollToPosition(0) : scrollToNextStop())}
      className={`scroll-hint ${isShown ? 'is-shown' : ''}`}
    >
      <span className={`drops ${goesUp ? '-scale-y-100' : ''}`} aria-hidden="true">
        <i className="bg-cyan" />
        <i className="bg-magenta" />
        <i className="bg-yellow" />
      </span>
      {goesUp ? t.controls.backToTop : t.controls.scrollDown}
    </button>
  )
}
