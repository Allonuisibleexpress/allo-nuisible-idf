// Sources et photos communes aux pages punaises de lit par département (23/12/2026)
import type { RefontePun } from '@/lib/refonte-punaises'
type Source = RefontePun['sources'][number]
export { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89 } from '@/lib/refonte-punaises'
export const inseeDep = (n: string, nom: string): Source => ({ label: `Insee, dossier complet, ${nom} (${n}) : logements, ménages, emménagements (RP 2023) et hôtels au 1er janvier 2026`, url: `https://www.insee.fr/fr/statistiques/2011101?geo=DEP-${n}` })
export const photo = (slug: string, fichier: string, alt: string, legende: string, credit: string, licence: string, page: string) => ({ src: `/villes/${slug}/${fichier}`, alt, legende, credit, licence, page })
