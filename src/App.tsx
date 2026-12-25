import { Board } from '@/components/board/Board'
import { Controls } from '@/components/layout/Controls'
import { ScrollHint } from '@/components/layout/ScrollHint'
import { Contact } from '@/components/sections/Contact'
import { EclipseCode } from '@/components/sections/EclipseCode'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { OtherProjects } from '@/components/sections/OtherProjects'
import { PrivateProjects } from '@/components/sections/PrivateProjects'
import { ReshadeDBD } from '@/components/sections/ReshadeDBD'
import { Skills } from '@/components/sections/Skills'

export function App() {
  return (
    <>
      <main>
        <Hero />
        <Skills />
        <Experience />
        <EclipseCode />
        <ReshadeDBD />
        <PrivateProjects />
        <OtherProjects />
        <Contact />
      </main>
      <Controls />
      <ScrollHint />
      <Board />
      {['c', 'm', 'y'].map((ink) => (
        <div key={ink} className={`reveal-ink reveal-ink-${ink}`} aria-hidden="true" />
      ))}
    </>
  )
}
