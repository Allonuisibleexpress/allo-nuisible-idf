// Dates de publication et de mise à jour de chaque page (13/12/2026).
// La date de publication est réelle : jour où la page a été ajoutée au site, d'après l'historique Git
// (fichier lib/dates-pages.json, recalculé par maquettes/outils/dates-pages.py avant chaque mise en ligne).
// La date de mise à jour vient du contenu de la page (champ maj), ou, pour les pages fixes, du dernier changement du fichier.
import D from './dates-pages.json'

const PUB = D.pub as unknown as Record<string, string>
const MAJ_FIXE = D.maj as unknown as Record<string, string>
const jour = (d?: string) => (d ? d.slice(0, 10) : undefined)

export function datesPage(chemin: string, maj?: string) {
  const pub = jour(PUB[chemin]) ?? jour(maj) ?? jour(MAJ_FIXE[chemin])
  let m = jour(maj) ?? jour(MAJ_FIXE[chemin]) ?? pub
  if (pub && m && m < pub) m = pub
  return { pub: pub!, maj: m! }
}

// Dernier changement réel d'une page fixe, pour le plan de site (undefined si inconnu)
export const majFixe = (chemin: string) => jour(MAJ_FIXE[chemin])

export const dateFr = (iso: string) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })

// Articles de blog : date de publication de l'article et jour du dernier changement de son contenu (historique Git)
const MAJ_BLOG = (D as { blog?: Record<string, string> }).blog ?? {}
export function datesArticle(slug: string, date: string) {
  const pub = jour(date)!
  const m = jour(MAJ_BLOG[slug])
  return { pub, maj: m && m > pub ? m : pub }
}
