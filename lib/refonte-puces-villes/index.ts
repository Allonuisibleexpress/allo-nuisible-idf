// Généré par maquettes/outils/refonte-familles/index.py puces : une entrée par fichier <slug>.ts de ce dossier.
import type { RefontePun } from '@/lib/refonte-punaises'
import v_creteil from './creteil'
import v_maisons_alfort from './maisons-alfort'
import v_saint_maurice from './saint-maurice'
import v_vincennes from './vincennes'

export const VILLES_REFONTE_PUCES: Record<string, RefontePun> = {
  'creteil': v_creteil,
  'maisons-alfort': v_maisons_alfort,
  'saint-maurice': v_saint_maurice,
  'vincennes': v_vincennes,
}
