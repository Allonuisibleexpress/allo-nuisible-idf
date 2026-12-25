// Lien vers la page prix du nuisible (/tarifs/[nuisible]) depuis une adresse ou un mot-clé (20/11/2026 : « relie-les
// entre elles, plein de liens partout »).
export const PRIX_LABELS: Record<string, string> = {
  'punaises-de-lit': 'punaises de lit', deratisation: 'dératisation', cafards: 'cafards', fourmis: 'fourmis', 'guepes-frelons': 'nid de guêpes ou de frelons',
  'chenilles-processionnaires': 'chenilles processionnaires', pigeons: 'dépigeonnage', puces: 'puces', mites: 'mites', acariens: 'acariens', anthrenes: 'anthrènes', desinfection: 'désinfection',
}
const REGLES: [RegExp, string][] = [
  [/punaise|cryog/i, 'punaises-de-lit'], [/derat|dérat|rongeur|souris|\brats?\b/i, 'deratisation'], [/cafard|blatte/i, 'cafards'], [/fourmi/i, 'fourmis'],
  [/frelon|guepe|guêpe/i, 'guepes-frelons'], [/chenille/i, 'chenilles-processionnaires'], [/pigeon/i, 'pigeons'], [/puce/i, 'puces'],
  [/acarien/i, 'acariens'], [/anthr[eè]ne/i, 'anthrenes'], [/\bmites?\b/i, 'mites'], [/desinfect|désinfect|diog[eè]ne/i, 'desinfection'],
]
export function prixSlug(texte?: string | null): string | null {
  if (!texte) return null
  for (const [re, s] of REGLES) if (re.test(texte)) return s
  return null
}
export const prixHref = (texte?: string | null) => { const s = prixSlug(texte); return s ? `/tarifs/${s}` : null }
export const prixLabel = (texte?: string | null) => { const s = prixSlug(texte); return s ? `Prix ${PRIX_LABELS[s]} : le détail` : null }

// 03/12/2026 : sous-titre H2 posé exactement comme la question tapée dans Google (« Quel prix pour une dératisation
// à Vitry-sur-Seine ? »), sur les pages ville, département, service, prix et zones.
export const OBJET_PRIX: Record<string, string> = {
  'punaises-de-lit': 'un traitement des punaises de lit', deratisation: 'une dératisation', cafards: 'un traitement anti-cafards',
  fourmis: 'un traitement contre les fourmis', 'guepes-frelons': 'une destruction de nid de guêpes ou de frelons',
  'chenilles-processionnaires': 'un traitement des chenilles processionnaires', pigeons: 'un dépigeonnage', puces: 'un traitement contre les puces', mites: 'un traitement contre les mites',
  acariens: 'un traitement anti-acariens', anthrenes: 'un traitement contre les anthrènes', desinfection: 'une désinfection',
  souris: 'un traitement contre les souris', 'cafards-blattes': 'un traitement anti-cafards',
  // pages services particulières
  'cryogenie-punaises-de-lit': 'un traitement écologique des punaises de lit par cryogénie', 'deratisation-ecologique': 'une dératisation écologique',
  'traitements-sans-produit-chimique': 'un traitement sans produit chimique',
}
export const questionPrix = (objet: string, lieu: string) => `Quel prix pour ${objet} ${lieu} ?`
