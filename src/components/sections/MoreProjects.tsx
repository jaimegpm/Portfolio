import { Drawing } from '@/components/board/Drawing'
import { Title } from '@/components/board/Title'
import { moreProjects } from '@/data/projects'
import { useLanguage } from '@/i18n/language'

export function MoreProjects() {
  const { t } = useLanguage()

  return (
    <section className="px-gutter py-[6svh]">
      <div className="grid min-h-[92svh] grid-cols-2 items-center gap-[7vw] tall:min-h-[80svh] tall:grid-cols-1 tall:content-center tall:gap-7">
        <Title text={t.moreProjects} className="h-title" />
        <div className="@container relative w-[min(100%,74svh)] justify-self-center tall:w-[min(100%,56svh)]">
          <Drawing name="projects" className="absolute inset-0" />
          <ul className="grid aspect-square grid-rows-5 items-center pl-[23%]">
            {moreProjects.map(({ name, url }) => (
              <li key={name}>
                <h3 className="text-[10.6cqw] leading-none font-extrabold tracking-[-0.05em]">
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="link font-extrabold">
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
