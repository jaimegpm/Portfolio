export type Lang = 'es' | 'en'

export interface Entry {
  title: string
  text: string
}

export interface Dictionary {
  meta: { title: string; description: string }
  controls: {
    language: string
    theme: Record<'light' | 'dark' | 'system', string>
    changeTheme: string
    scrollDown: string
    backToTop: string
  }
  links: { email: string; cv: string }
  hero: { role: string; text: string }
  skills: { title: string; items: Record<'interfaces' | 'backend' | 'lowLevel' | 'agents', Entry> }
  experience: { title: string; items: (Entry & { label: string })[] }
  eclipseCode: { text: string; steps: Entry[] }
  reshade: {
    text: string
    modes: Record<'auto' | 'manual', Entry>
    facts: string
    source: string
    demo: string
    tryIt: string
  }
  privateProjects: { title: string; items: Entry[]; note: string }
  otherProjects: { title: string; items: (Entry & { url?: string })[] }
  contact: { title: string; text: string }
}
