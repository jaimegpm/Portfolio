import type { Theme } from '@/theme/theme'

import type { Ink } from './piece'

export interface Palette {
  inks: Record<Ink, string>
  blend: GlobalCompositeOperation
}

// Ink on paper darkens where it overlaps. Light on black does the opposite.
export const PALETTES: Record<Theme, Palette> = {
  light: { inks: { c: '#18a0f5', m: '#ff3378', y: '#ffd23b' }, blend: 'multiply' },
  dark: { inks: { c: '#3366ff', m: '#22dd5f', y: '#ff5f24' }, blend: 'screen' },
}
