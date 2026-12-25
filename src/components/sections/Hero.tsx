import { Drawing } from '@/components/board/Drawing'
import { Title } from '@/components/board/Title'
import { ProfileLinks } from '@/components/ui/ProfileLinks'
import { profile } from '@/data/profile'
import { useLanguage } from '@/i18n/language'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="grid min-h-svh grid-cols-[6.4fr_5fr] items-center gap-[4vw] px-gutter tall:grid-cols-1 tall:content-center tall:gap-3.5 tall:pt-13 tall:pb-17">
      <div>
        <Title text={`${profile.firstName} ${profile.lastName}`} isFirst className="h-[17.5vw] tall:h-[33vw]" />
        <p className="mt-[0.5em] text-role tall:mt-[0.3em]">{t.hero.role}</p>
        <p className="mt-3 max-w-[25em]">{t.hero.text}</p>
        <ProfileLinks names={['email', 'cv', 'github', 'linkedin']} />
      </div>
      <Drawing
        name="desk"
        className="w-[min(100%,66svh)] justify-self-center tall:order-first tall:w-[min(76vw,37svh,100svh-28.5rem)]"
      />
    </section>
  )
}
