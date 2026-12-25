import type { Lang } from '@/i18n/types'

export const YOU = -1

export interface Script {
  names: [string, string, string]
  chat: { title: string; ask: string; answer: string; jobs: [string, string, string] }
  room: { title: string; messages: { from: number; text: string }[] }
  terminal: { title: string; ask: string; answer: string }
  approval: { title: string; ask: string; answer: string; done: string }
  sidebar: { notes: string; bookings: string; cover: string }
  commit: string
}

export const SCRIPTS: Record<Lang, Script> = {
  es: {
    names: ['Interfaz', 'Datos', 'Revisor'],
    chat: {
      title: 'Buscador de mapas',
      ask: 'Añade un buscador de mapas. Repártelo entre tres agentes.',
      answer: 'Hecho. Ya están los tres con ello. Te aviso cuando acaben.',
      jobs: ['Pantalla', 'Índice de mapas', 'Pruebas'],
    },
    room: {
      title: 'Buscador, en grupo',
      messages: [
        { from: YOU, text: '@Interfaz, empieza tú. @Revisor, míralo cuando acabe.' },
        { from: 0, text: 'Ya se puede buscar. Te toca, @Revisor.' },
        { from: 2, text: 'Si escribo "lerys" no sale Lery\'s. Te lo devuelvo, @Interfaz.' },
        { from: 0, text: 'Cierto, era el apóstrofo. Arreglado.' },
        { from: 2, text: 'Ahora sí. Por mí está listo.' },
      ],
    },
    terminal: {
      title: 'Índice de mapas',
      ask: 'Haz el índice y pasa las pruebas',
      answer: 'Encuentra mapas al escribir.',
    },
    approval: {
      title: 'Publicar la versión',
      ask: 'Si todo pasa, publica la versión.',
      answer: 'Las pruebas pasan y el Revisor da el visto bueno. Solo falta subirla.',
      done: 'Publicada.',
    },
    sidebar: { notes: 'Notas de la versión', bookings: 'Reservas del sábado', cover: 'Portada nueva' },
    commit: 'Busca mapas mientras escribes',
  },
  en: {
    names: ['Interface', 'Data', 'Reviewer'],
    chat: {
      title: 'Map search',
      ask: 'Add a map search. Split it between three agents.',
      answer: 'Done. All three are on it. I will tell you when they finish.',
      jobs: ['Screen', 'Map index', 'Tests'],
    },
    room: {
      title: 'Search, as a group',
      messages: [
        { from: YOU, text: '@Interface, you start. @Reviewer, look at it when it is done.' },
        { from: 0, text: 'You can search now. Your turn, @Reviewer.' },
        { from: 2, text: 'If I type "lerys", Lery\'s does not show up. Back to you, @Interface.' },
        { from: 0, text: 'True, it was the apostrophe. Fixed.' },
        { from: 2, text: 'Works now. Good to go for me.' },
      ],
    },
    terminal: {
      title: 'Map index',
      ask: 'Build the index and run the tests',
      answer: 'It finds maps as you type.',
    },
    approval: {
      title: 'Publish the version',
      ask: 'If everything passes, publish the version.',
      answer: 'The tests pass and the Reviewer approved it. It only needs pushing.',
      done: 'Published.',
    },
    sidebar: { notes: 'Release notes', bookings: 'Saturday bookings', cover: 'New home page' },
    commit: 'Find maps while typing',
  },
}
