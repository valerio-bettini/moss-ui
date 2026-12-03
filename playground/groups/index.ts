import type { Group } from '../registry.ts'
import { actions } from './actions.tsx'
import { behaviour } from './behaviour.tsx'
import { containers } from './containers.tsx'
import { foundations } from './foundations.tsx'
import { forms } from './forms.tsx'
import { layers } from './layers.tsx'
import { materials } from './materials.tsx'
import { signs } from './signs.tsx'
import { structure } from './structure.tsx'

export const groups: Group[] = [
  foundations,
  actions,
  signs,
  containers,
  forms,
  layers,
  structure,
  materials,
  behaviour,
]
