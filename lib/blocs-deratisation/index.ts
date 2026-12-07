// Fichier créé par maquettes/outils/derat-blocs/index.py : ne pas modifier à la main.
import type { BlocsDerat } from './types'
import b_creteil from './creteil.json'

export const BLOCS_DERATISATION = {
  'creteil': b_creteil,
} as unknown as Record<string, BlocsDerat>

export const blocsDerat = (slug: string): BlocsDerat | undefined => BLOCS_DERATISATION[slug]
