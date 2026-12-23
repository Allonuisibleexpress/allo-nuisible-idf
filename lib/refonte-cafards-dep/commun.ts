// Sources et photos communes aux pages cafards par département (23/12/2026)
import type { RefontePun } from '@/lib/refonte-punaises'
type Source = RefontePun['sources'][number]
export { UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, RUTGERS_1322, HYGIENE_852, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, photoVille, wiki } from '@/lib/refonte-cafards-commun'
export const inseeDep = (n: string, nom: string): Source => ({ label: `Insee, dossier complet, ${nom} (${n}) : logements, ménages, emménagements (RP 2023) et hôtels au 1er janvier 2026`, url: `https://www.insee.fr/fr/statistiques/2011101?geo=DEP-${n}` })
