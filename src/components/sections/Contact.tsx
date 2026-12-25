import { Title } from '@/components/board/Title'
import { Row } from '@/components/layout/Row'
import { ProfileLinks } from '@/components/ui/ProfileLinks'
import { profile } from '@/data/profile'
import { useLanguage } from '@/i18n/language'

export function Contact() {
  const { t } = useLanguage()

  return (
    <section className="px-gutter pb-[10svh]">
      <Row drawing="talk">
        <Title text={t.contact.title} className="h-title" />
        <p className="mt-3">{t.contact.text}</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-3 inline-block text-[clamp(1rem,3.15vw,3.4rem)] font-extrabold tracking-tighter underline decoration-3 underline-offset-[0.2em] tall:text-[6.2vw]"
        >
          {profile.email}
        </a>
        <ProfileLinks names={['github', 'linkedin', 'cv']} />
      </Row>
    </section>
  )
}
