import type { DrawingName } from '@/board/drawings'
import { Title } from '@/components/board/Title'
import { Row } from '@/components/layout/Row'
import { useLanguage } from '@/i18n/language'
import type { Dictionary } from '@/i18n/types'

const SKILLS: { id: keyof Dictionary['skills']['items']; drawing: DrawingName }[] = [
  { id: 'interfaces', drawing: 'interfaces' },
  { id: 'backend', drawing: 'servers' },
  { id: 'lowLevel', drawing: 'chip' },
  { id: 'agents', drawing: 'agents' },
]

export function Skills() {
  const { t } = useLanguage()

  return (
    <section data-stops={SKILLS.length} className="px-gutter pt-[14svh]">
      <Title text={t.skills.title} className="h-title" />
      {SKILLS.map(({ id, drawing }) => (
        <Row key={id} drawing={drawing}>
          <h3 className="text-heading">{t.skills.items[id].title}</h3>
          <p className="mt-3 max-w-[23em]">{t.skills.items[id].text}</p>
        </Row>
      ))}
    </section>
  )
}
