// 18/12/2026 : « <Ville> en chiffres officiels » sur les pages ville + nuisible. Chaque chiffre vient de
// lib/donnees-locales (Insee via geo.api.gouv.fr, inventaire SRU, Île-de-France Mobilités, OpenStreetMap)
// et renvoie à sa source. Aucun chiffre inventé : un chiffre absent n'est pas affiché.
import { DONNEES_LOCALES } from '@/lib/donnees-locales'
import { CODES_INSEE } from '@/lib/codes-insee'
import { ChiffresCles, type ChiffreCle } from '@/components/ChiffresSources'

const nf = (n: number) => n.toLocaleString('fr-FR')

export default function ChiffresVille({ slug, nuisible: n }: { slug: string; nuisible: string }) {
  const nuisible = n.replace(/^Nid de /, '').toLowerCase()
  const d = DONNEES_LOCALES[slug]
  if (!d) return null
  const code = CODES_INSEE[slug]
  const insee = code ? `https://www.insee.fr/fr/statistiques/2011101?geo=COM-${code}` : 'https://geo.api.gouv.fr/decoupage-administratif/communes'
  const srcInsee = code ? `Insee, dossier complet ${d.nom}` : 'Insee via geo.api.gouv.fr'
  const osm = 'https://www.openstreetmap.org/'
  const items: ChiffreCle[] = []
  if (d.population) items.push({ valeur: nf(d.population), texte: `Habitants à ${d.nom} (population municipale). Plus il y a de logements, plus les ${nuisible} passent facilement d'un appartement à l'autre : nous regardons toujours les logements voisins.`, source: srcInsee, href: insee })
  if (d.densite) items.push({ valeur: `${nf(d.densite)} hab./km²`, texte: `Densité calculée sur ${String(d.surfaceKm2).replace('.', ',')} km². En tissu dense, l'intervention vise l'immeuble entier (caves, gaines, parties communes) et pas seulement un logement.`, source: srcInsee, href: insee })
  if (d.sru && !d.paris) items.push({ valeur: d.sru.taux.replace('%', ' %'), texte: `Part de logements sociaux (${nf(d.sru.lls)} logements). En logement social, le bailleur organise souvent le traitement des parties communes : nous travaillons avec lui sur devis.`, source: 'Inventaire SRU, data.gouv.fr', href: 'https://www.data.gouv.fr/datasets/communes-et-inventaire-sru' })
  if (d.gares?.length) items.push({ valeur: String(d.gares.length), texte: `Gares et stations sur la commune${d.lignes?.length ? ` (${d.lignes.join(', ').replace(/METRO /g, 'métro ').replace('CABLE', 'Câble')})` : ''}. Nos techniciens viennent de Saint-Maurice, en véhicule discret.`, source: 'Île-de-France Mobilités, gares et stations', href: 'https://data.iledefrance-mobilites.fr/explore/dataset/emplacement-des-gares-idf/' })
  if (d.poi && d.poi.resto + d.poi.commercesAlim > 0) items.push({ valeur: nf(d.poi.resto + d.poi.commercesAlim), texte: `Restaurants (${d.poi.resto}) et commerces alimentaires (${d.poi.commercesAlim}) recensés. Pour les professionnels, nous remettons un rapport d'intervention utile en cas de contrôle sanitaire.`, source: 'OpenStreetMap, contributeurs', href: osm })
  if (d.verts?.length) items.push({ valeur: String(d.verts.length + (d.jardins ?? 0)), texte: `Parcs, espaces verts et jardins recensés, dont ${d.verts.slice(0, 2).join(' et ')}. Les abords végétalisés comptent dans l'inspection extérieure.`, source: 'OpenStreetMap, contributeurs', href: osm })
  if (items.length < 3) return null
  return <ChiffresCles bloc={{ titre: `${d.nom} en chiffres officiels`, intro: `Les données publiques que nous utilisons pour préparer une intervention contre les ${nuisible} à ${d.nom}. Chaque chiffre renvoie à sa source.`, items }} />
}
