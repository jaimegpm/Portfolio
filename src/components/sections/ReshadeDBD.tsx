import { useEffect, useRef, useState } from 'react'

import { Drawing } from '@/components/board/Drawing'
import { Title } from '@/components/board/Title'
import { Demo } from '@/components/reshade/Demo'
import { profile } from '@/data/profile'
import { useLanguage } from '@/i18n/language'
import { useDemo, type DemoMode } from '@/reshade/useDemo'

const MODES: DemoMode[] = ['auto', 'manual']

function useIsVisible() {
  const element = useRef<HTMLDivElement>(null)
  const [isVisible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry!.isIntersecting), { threshold: 0.4 })
    observer.observe(element.current!)
    return () => observer.disconnect()
  }, [])

  return [element, isVisible] as const
}

export function ReshadeDBD() {
  const { t } = useLanguage()
  const [frame, isVisible] = useIsVisible()
  const demo = useDemo(isVisible)

  return (
    <section className="px-gutter py-[14svh] tall:py-[9svh]">
      <div className="grid grid-cols-[3fr_1fr] items-end gap-[5vw] tall:grid-cols-1 tall:gap-3">
        <div>
          <Title text="ReshadeDBD" className="h-[13vw] tall:h-[19vw]" />
          <p className="mt-3 max-w-[27em] text-[1.5rem] leading-tight tall:text-[1.24rem]">{t.reshade.text}</p>
        </div>
        <Drawing name="gamepad" className="w-full tall:order-first tall:w-[46vw] tall:justify-self-center" />
      </div>

      <div className="mt-8 grid grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)] items-center gap-[4vw] tall:mt-5 tall:grid-cols-1 tall:gap-5">
        <div ref={frame}>
          <Demo demo={demo} label={t.reshade.demo} searchLabel={t.reshade.tryIt} />
        </div>
        <div className="grid gap-7 tall:gap-4">
          {MODES.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => demo.showMode(mode)}
              aria-pressed={demo.scene.mode === mode}
              className="mode text-left"
            >
              <span className="block text-subheading">{t.reshade.modes[mode].title}</span>
              <span className="mt-1.5 block">{t.reshade.modes[mode].text}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 font-bold">{t.reshade.facts}</p>
      <a href={profile.reshadeSource} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
        {t.reshade.source}
      </a>
    </section>
  )
}
