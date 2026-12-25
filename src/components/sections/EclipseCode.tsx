import { useEffect, useRef } from 'react'

import { Title } from '@/components/board/Title'
import { Row } from '@/components/layout/Row'
import { startStage } from '@/eclipsecode/startStage'
import { useLanguage } from '@/i18n/language'

export function EclipseCode() {
  const { t, lang } = useLanguage()
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const agents = useRef<HTMLCanvasElement>(null)
  const steps = useRef<HTMLOListElement>(null)

  useEffect(
    () =>
      startStage(
        {
          section: section.current!,
          stage: stage.current!,
          canvas: canvas.current!,
          agents: agents.current!,
          steps: steps.current!,
        },
        lang,
      ),
    [lang],
  )

  return (
    <>
      <section className="px-gutter pt-[12svh]">
        <Row drawing="panes">
          <Title text="EclipseCode" className="h-title" />
          <p className="mt-4 max-w-[15em] text-lead">{t.eclipseCode.text}</p>
        </Row>
      </section>
      <section ref={section} data-stops={t.eclipseCode.steps.length} className="h-[460svh] px-gutter">
        <div ref={stage} className="sticky top-0 -mx-gutter h-svh overflow-clip">
          <canvas ref={agents} aria-hidden="true" className="absolute inset-0 -z-10 size-full" />
          <div className="app-window">
            <canvas ref={canvas} role="img" aria-label={t.eclipseCode.text} />
          </div>
          <ol ref={steps} className="absolute">
            {t.eclipseCode.steps.map((step) => (
              <li key={step.title} className="invisible absolute inset-x-0 top-0">
                <h3 className="text-subheading">{step.title}</h3>
                <p className="mt-2.5">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
