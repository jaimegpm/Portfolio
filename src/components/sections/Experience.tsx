import { Title } from '@/components/board/Title'
import { Row } from '@/components/layout/Row'
import { useLanguage } from '@/i18n/language'

export function Experience() {
  const { t } = useLanguage()

  return (
    <section className="px-gutter py-[12svh] tall:py-[9svh]">
      <Title text={t.experience.title} className="h-title" />
      <Row drawing="stairs" isReversed>
        <ol className="grid gap-[5svh] tall:gap-4">
          {t.experience.items.map((item) => (
            <li key={item.title}>
              <p className="text-[1.1rem] font-bold">{item.label}</p>
              <h3 className="text-subheading">{item.title}</h3>
              <p className="mt-1">{item.text}</p>
            </li>
          ))}
        </ol>
      </Row>
    </section>
  )
}
