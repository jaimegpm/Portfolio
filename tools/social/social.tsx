import { createRoot } from 'react-dom/client'

import { Board } from '@/components/board/Board'
import { Drawing } from '@/components/board/Drawing'
import { profile } from '@/data/profile'
import { es } from '@/i18n/es'

import '@/styles/index.css'
import './social.css'

const NAME = [profile.firstName, profile.lastName]
const INKS = ['yellow', 'magenta', 'cyan', 'ink']

// The preview that LinkedIn or Discord show, made with the same pieces as the page.
createRoot(document.getElementById('root')!).render(
  <main className="social">
    <div>
      <h1>
        {INKS.map((ink) => (
          <span key={ink} className={`print print-${ink}`}>
            {NAME.map((word) => (
              <span key={word} className="block">
                {word}
              </span>
            ))}
          </span>
        ))}
      </h1>
      <p className="social-role">{es.hero.role}</p>
    </div>
    <Drawing name="desk" className="social-drawing" />
    <Board />
  </main>,
)
