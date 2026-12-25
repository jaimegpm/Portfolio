import { profile } from '@/data/profile'
import { useLanguage } from '@/i18n/language'

type LinkName = 'email' | 'cv' | 'github' | 'linkedin'

const OPENS_TAB: Record<LinkName, boolean> = { email: false, cv: true, github: true, linkedin: true }

export function ProfileLinks({ names }: { names: LinkName[] }) {
  const { t } = useLanguage()
  const links: Record<LinkName, { label: string; href: string }> = {
    email: { label: t.links.email, href: `mailto:${profile.email}` },
    cv: { label: t.links.cv, href: profile.cv },
    github: { label: 'GitHub', href: profile.github },
    linkedin: { label: 'LinkedIn', href: profile.linkedin },
  }

  return (
    <ul className="mt-3 flex flex-wrap gap-x-[1.35em] max-sm:gap-x-[0.95em] max-sm:text-[1.06rem]">
      {names.map((name) => (
        <li key={name}>
          <a
            href={links[name].href}
            {...(OPENS_TAB[name] ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="link inline-block py-2.5"
          >
            {links[name].label}
          </a>
        </li>
      ))}
    </ul>
  )
}
