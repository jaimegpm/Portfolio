import { toPlates, type Plates } from '../plates'
import { agents } from './agents'
import { chip } from './chip'
import { desk } from './desk'
import { gamepad } from './gamepad'
import { interfaces } from './interfaces'
import { padlock } from './padlock'
import { panes } from './panes'
import { projects } from './projects'
import { servers } from './servers'
import { stairs } from './stairs'
import { talk } from './talk'

export type DrawingName =
  | 'agents'
  | 'chip'
  | 'desk'
  | 'gamepad'
  | 'interfaces'
  | 'padlock'
  | 'panes'
  | 'projects'
  | 'servers'
  | 'stairs'
  | 'talk'

export const DRAWINGS: Record<DrawingName, Plates> = {
  agents: toPlates(agents),
  chip: toPlates(chip),
  desk: toPlates(desk),
  gamepad: toPlates(gamepad),
  interfaces: toPlates(interfaces),
  padlock: toPlates(padlock),
  panes: toPlates(panes),
  projects: toPlates(projects),
  servers: toPlates(servers),
  stairs: toPlates(stairs),
  talk: toPlates(talk),
}
