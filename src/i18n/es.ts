import type { Dictionary } from './types'

export const es: Dictionary = {
  meta: {
    title: 'Jaime García-Page',
    description:
      'Desarrollador full stack. Aplicaciones completas, de la interfaz al servidor, y herramientas propias con agentes de IA.',
  },
  controls: {
    language: 'Switch to English',
    theme: { light: 'Claro', dark: 'Oscuro', system: 'Sistema' },
    changeTheme: 'Cambiar tema',
    scrollDown: 'Sigue bajando',
    backToTop: 'Volver arriba',
  },
  links: { email: 'Escríbeme', cv: 'CV en PDF' },
  hero: {
    role: 'Desarrollador full stack',
    text: 'Hago aplicaciones enteras, desde lo que se ve en pantalla hasta el servidor. También construyo mis propias herramientas con agentes de IA.',
  },
  skills: {
    title: 'Qué hago',
    items: {
      interfaces: {
        title: 'Interfaces',
        text: 'Webs y programas de escritorio que se entienden a la primera, en el móvil y en el ordenador. Uso React, TypeScript y WPF.',
      },
      backend: {
        title: 'Backend',
        text: 'Conecto los sistemas de una empresa para que compartan datos sin errores. Sobre todo en Java.',
      },
      lowLevel: {
        title: 'Bajo nivel',
        text: 'Programas para Windows en C++ y C#, y firmware para tarjetas FPGA. También leo ensamblador.',
      },
      agents: {
        title: 'Agentes de IA',
        text: 'Pongo a varios agentes a programar a la vez. Reviso lo que hacen antes de darlo por bueno.',
      },
    },
  },
  experience: {
    title: 'Experiencia',
    items: [
      { label: 'Desde 2025', title: 'Hiberus', text: 'Desarrollo backend y middleware en Java.' },
      {
        label: 'Formación',
        title: 'Desarrollo de Aplicaciones Web',
        text: 'Grado superior. Antes, grado medio de Sistemas y Redes.',
      },
      { label: 'Idiomas', title: 'Inglés C1', text: 'Español nativo.' },
    ],
  },
  eclipseCode: {
    text: 'Mi aplicación para programar con varios agentes de IA a la vez.',
    steps: [
      {
        title: 'Todos mis agentes en una ventana',
        text: 'Claude, Codex y Grok trabajan juntos en mi ordenador. Veo lo que hace cada uno sin cambiar de aplicación.',
      },
      {
        title: 'Lo pido una vez',
        text: 'El encargo se reparte. Cada agente trabaja en su propia copia del proyecto y nadie pisa a nadie.',
      },
      {
        title: 'Hablan entre ellos',
        text: 'Uno programa, otro revisa y se lo devuelve si algo falla. Yo leo la conversación y entro cuando quiero.',
      },
      {
        title: 'Lo delicado lo decido yo',
        text: 'Antes de publicar o borrar algo, el agente se para y me pregunta.',
      },
      {
        title: 'Más ligera que las oficiales',
        text: 'Hecha en Rust y React. Sirve como chat o como terminal, y con ella programo casi todos mis proyectos.',
      },
    ],
  },
  reshade: {
    text: 'Dead by Daylight tiene mapas muy oscuros. ReShade los aclara, pero cambiar de filtro a mano con la partida en marcha es lento. Esta aplicación lo cambia por ti.',
    modes: {
      auto: {
        title: 'Lo hace sola',
        text: 'Lee el nombre del mapa cuando empieza la partida y pone el filtro que le toca.',
      },
      manual: {
        title: 'O con un atajo',
        text: 'Escribes un par de letras y salen los mapas ordenados por parecido. Eliges uno y listo.',
      },
    },
    facts: 'Muy ligera y sin tocar los archivos del juego. C#, .NET y Direct3D.',
    source: 'Ver en GitHub',
    demo: 'Demostración de ReshadeDBD',
    tryIt: 'Prueba a escribir',
  },
  privateProjects: {
    title: 'Privado',
    items: [
      {
        title: 'EclipseScripts',
        text: 'Una aplicación de “ayuda” para el retroceso en el videojuego Rust.',
      },
      {
        title: 'Eclipse Makcu AI',
        text: 'Otra “ayuda” para Rust. Apuntado asistido por inteligencia artificial, con una placa ESP32 doble.',
      },
      {
        title: 'EclipseDMA',
        text: 'Firmware para tarjetas DMA con FPGA, diseñado para saltarse anticheats como Easy Anti-Cheat o Vanguard.',
      },
    ],
    note: 'De estos tres no cuento más.',
  },
  otherProjects: {
    title: 'Otros proyectos',
    items: [
      { title: 'THELABARBER', text: 'Web y reservas para una barbería. Next.js y Supabase.' },
      { title: 'EclipseOptimizer', text: 'Ajusta Windows para jugar y deshace cada cambio. C++.' },
      { title: 'EclipseBackup', text: 'Copias cifradas de mis proyectos y ajustes. C# y .NET.' },
      { title: 'EclipseCord', text: 'Discord nativo para Windows. C++ y Qt.' },
      {
        title: 'bus-tool',
        text: 'Reparte el oro entre jugadores de Lost Ark. React.',
        url: 'https://jaimegpm.github.io/bus-tool/',
      },
    ],
  },
  contact: { title: 'Hablamos', text: 'Si tienes algo que construir, escríbeme.' },
}
