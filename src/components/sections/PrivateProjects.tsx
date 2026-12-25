import { Title } from '@/components/board/Title'
import { Row } from '@/components/layout/Row'
import { useLanguage } from '@/i18n/language'

export function PrivateProjects() {
  const { t } = useLanguage()

  return (
    <section className="px-gutter py-[12svh] tall:py-[9svh]">
      <Row drawing="padlock" isReversed>
        <Title text={t.privateProjects.title} className="h-title" />
        <ul className="mt-[4svh] grid gap-[3.4svh] tall:gap-4">
          {t.privateProjects.items.map((item) => (
            <li key={item.title}>
              <h3 className="text-subheading">{item.title}</h3>
              <p className="mt-1 max-w-[24em]">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-[3.4svh] font-bold">{t.privateProjects.note}</p>
      </Row>
    </section>
  )
}
