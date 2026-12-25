import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    title: 'Jaime García-Page',
    description:
      'Full stack developer. Whole applications, from the interface to the server, and my own tools with AI agents.',
  },
  controls: {
    language: 'Cambiar a español',
    theme: { light: 'Light', dark: 'Dark', system: 'System' },
    changeTheme: 'Change theme',
    scrollDown: 'Keep scrolling',
    backToTop: 'Back to the top',
  },
  links: { email: 'Email me', cv: 'CV (PDF)' },
  hero: {
    role: 'Full stack developer',
    text: 'I build whole applications, from what you see on screen to the server behind it. I also make my own tools with AI agents.',
  },
  skills: {
    title: 'What I do',
    items: {
      interfaces: {
        title: 'Interfaces',
        text: 'Websites and desktop programs that make sense at first sight, on a phone and on a computer. I use React, TypeScript and WPF.',
      },
      backend: {
        title: 'Backend',
        text: "I connect a company's systems so they share data without errors. Mostly in Java.",
      },
      lowLevel: {
        title: 'Low level',
        text: 'Windows programs in C++ and C#, and firmware for FPGA cards. I read assembly too.',
      },
      agents: {
        title: 'AI agents',
        text: 'I set several agents to code at once. I check their work before I accept it.',
      },
    },
  },
  experience: {
    title: 'Experience',
    items: [
      { label: 'Since 2025', title: 'Hiberus', text: 'Backend and middleware development, in Java.' },
      {
        label: 'Education',
        title: 'Web Application Development',
        text: 'Higher vocational degree. Before that, Systems and Networks.',
      },
      { label: 'Languages', title: 'English C1', text: 'Native Spanish.' },
    ],
  },
  eclipseCode: {
    text: 'My app for coding with several AI agents at once.',
    steps: [
      {
        title: 'All my agents in one window',
        text: 'Claude, Codex and Grok work together on my computer. I see what each one is doing without switching apps.',
      },
      {
        title: 'I ask once',
        text: 'The job gets split up. Each agent works in its own copy of the project, so nobody steps on anybody.',
      },
      {
        title: 'They talk to each other',
        text: 'One writes the code, another reviews it and sends it back if something fails. I read along and step in when I want.',
      },
      {
        title: 'I make the big calls',
        text: 'Before publishing or deleting anything, the agent stops and asks me.',
      },
      {
        title: 'Lighter than the official apps',
        text: 'Built with Rust and React. It works as a chat or as a terminal, and I use it to build almost all my projects.',
      },
    ],
  },
  reshade: {
    text: 'Dead by Daylight has very dark maps. ReShade brightens them, but changing the filter by hand in the middle of a match is slow. This app does it for you.',
    modes: {
      auto: {
        title: 'It works on its own',
        text: 'It reads the name of the map when the match starts and sets the filter for it.',
      },
      manual: {
        title: 'Or with a shortcut',
        text: 'Type a couple of letters and the closest maps come first. Pick one and you are done.',
      },
    },
    facts: 'Very light, and it never touches the game files. C#, .NET and Direct3D.',
    source: 'See it on GitHub',
    demo: 'ReshadeDBD demo',
    tryIt: 'Try typing',
  },
  privateProjects: {
    title: 'Private',
    items: [
      { title: 'EclipseScripts', text: 'An app that “helps” with recoil in the video game Rust.' },
      {
        title: 'Eclipse Makcu AI',
        text: 'More “help” for Rust. Aiming assisted by artificial intelligence, on a dual ESP32 board.',
      },
      {
        title: 'EclipseDMA',
        text: 'Firmware for FPGA based DMA cards, designed to bypass anti-cheats such as Easy Anti-Cheat or Vanguard.',
      },
    ],
    note: 'That is all I will say about these three.',
  },
  otherProjects: {
    title: 'Other projects',
    items: [
      { title: 'THELABARBER', text: 'Website and bookings for a barbershop. Next.js and Supabase.' },
      { title: 'EclipseOptimizer', text: 'Tunes Windows for gaming and can undo every change. C++.' },
      { title: 'EclipseBackup', text: 'Encrypted backups of my projects and settings. C# and .NET.' },
      { title: 'EclipseCord', text: 'A native Discord for Windows. C++ and Qt.' },
      {
        title: 'bus-tool',
        text: 'Splits the gold between Lost Ark players. React.',
        url: 'https://jaimegpm.github.io/bus-tool/',
      },
    ],
  },
  contact: { title: "Let's talk", text: 'If you have something to build, write to me.' },
}
