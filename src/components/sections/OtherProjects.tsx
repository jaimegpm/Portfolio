import { useEffect, useId, useRef, useState } from 'react'

import { setQuietZone } from '@/board/quietZone'
import { useLanguage } from '@/i18n/language'

export function OtherProjects() {
  const { t } = useLanguage()
  const [isOpen, setOpen] = useState(false)
  const list = useRef<HTMLUListElement>(null)
  const id = useId()

  useEffect(() => (isOpen ? setQuietZone(list.current!) : undefined), [isOpen])

  return (
    <section className="px-gutter pt-[4svh] pb-[12svh]">
      <h2>
        <button
          type="button"
          onClick={() => setOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={id}
          className="flex min-h-12 items-center gap-[0.4em] text-left text-title"
        >
          {t.otherProjects.title}
          <i className={`plus ${isOpen ? 'is-open' : ''}`} aria-hidden="true" />
        </button>
      </h2>
      <div className={`fold ${isOpen ? 'is-open' : ''}`} inert={!isOpen}>
        <ul
          ref={list}
          id={id}
          className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,19.5rem),1fr))] gap-x-[5vw] gap-y-7 overflow-hidden"
        >
          {t.otherProjects.items.map(({ title, text, url }) => (
            <li key={title}>
              <h3 className="text-[1.9rem] leading-none font-extrabold tracking-tighter">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-2 underline-offset-4"
                  >
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h3>
              <p className="mt-1">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
