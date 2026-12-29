// Vidéos du chantier le plus proche (19/11/2026, demande de l'utilisateur) : sur une page ville sans vidéo tournée
// dans la ville, on montre les vidéos des chantiers les plus proches du même nuisible, en indiquant clairement
// où l'intervention a eu lieu et à quelle distance. Le client reste sur la page de sa ville.
import { CENTRES, km } from './centres-villes'
import { CHANTIERS_PUNAISES_VILLE } from './photos-chantiers'

export type VideoProche = { src: string; legende: string; apercu?: number; banniere: boolean; ville: string; distance: number }

const fmt = (d: number) => (d < 10 ? d.toFixed(1).replace('.', ',') : String(Math.round(d)))

const NOMS: Record<string, string> = {
  creteil: 'Créteil', 'l-hay-les-roses': 'L’Haÿ-les-Roses', 'ivry-sur-seine': 'Ivry-sur-Seine', 'paris-1': 'Paris 1er',
  vincennes: 'Vincennes', 'champigny-sur-marne': 'Champigny-sur-Marne', 'paris-16': 'Paris 16e', 'paris-11': 'Paris 11e', 'paris-12': 'Paris 12e', 'paris-15': 'Paris 15e', 'maisons-alfort': 'Maisons-Alfort',
}

// « de Saint-Maurice », « du Perreux-sur-Marne », « d’Alfortville », « des Lilas »
export function deVille(nom: string) {
  if (/^Le /.test(nom)) return 'du ' + nom.slice(3)
  if (/^Les /.test(nom)) return 'des ' + nom.slice(4)
  if (/^[AEIOUYÉÈÊÂÎÔHaeiouyéèh]/.test(nom)) return 'd’' + nom
  return 'de ' + nom
}

export function mentionDistance(v: { ville: string; distance: number }, nom: string) {
  return `Chantier réalisé à ${NOMS[v.ville] ?? v.ville}, à ${fmt(v.distance)} km ${deVille(nom)}`
}

// Dératisation : le chantier filmé est celui de Maisons-Alfort (logement Diogène)
export function distanceDe(slug: string, chantier: string): number | null {
  const a = CENTRES[slug], b = CENTRES[chantier]
  return a && b ? km(a, b) : null
}

export function videosProchesPunaises(slug: string, n = 2): VideoProche[] {
  const c = CENTRES[slug]
  if (!c) return []
  return Object.entries(CHANTIERS_PUNAISES_VILLE)
    .filter(([s]) => s !== slug && CENTRES[s])
    .map(([s, ch]) => ({ ...ch.video, ville: s, distance: km(c, CENTRES[s]) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, n)
}

// ── Guêpes et frelons (29/12/2026) : mêmes règles que pour les punaises, lieu et distance réels sous chaque vidéo ──
// Centres des communes de chantier : Insee via geo.api.gouv.fr. La vidéo « sous une tuile » n'est située qu'au
// département (Essonne) dans le récit publié : aucune distance n'est donc affichée pour elle.
type ChantierNid = { src: string; ville?: string; nom?: string; centre?: [number, number]; lieu?: string }
const CHANTIERS_GUEPES: ChantierNid[] = [
  { src: '/chantiers/guepes-gretz-armainvilliers-nid-video.mp4', ville: 'gretz-armainvilliers', nom: 'Gretz-Armainvilliers', centre: [48.7536, 2.7272] },
  { src: '/chantiers/guepes-tuile-essonne-video.mp4', lieu: 'Chantier réalisé en Essonne (91)' },
]
const CHANTIERS_FRELONS: ChantierNid[] = [
  { src: '/chantiers/frelons-cheminee-nogent-sur-marne-video.mp4', ville: 'nogent-sur-marne', nom: 'Nogent-sur-Marne', centre: [48.837, 2.4811] },
  { src: '/chantiers/gros-nid-frelon-combles-grenier.mp4', ville: 'nogent-sur-marne', nom: 'Nogent-sur-Marne', centre: [48.837, 2.4811] },
  { src: '/chantiers/frelons-nacelle-champigny-sur-marne.mp4', ville: 'champigny-sur-marne', nom: 'Champigny-sur-Marne', centre: [48.8173, 2.5206] },
  { src: '/chantiers/nid-frelon-sous-toiture-echafaudage.mp4', ville: 'montevrain', nom: 'Montévrain', centre: [48.8673, 2.7511] },
]

export type VideosNids = { videos: { src: string }[]; mentions: Record<string, string>; surPlace: boolean }

// Page ville : 2 vidéos de guêpes ou 3 de frelons, la plus proche d'abord
export function videosNids(famille: 'guepes' | 'frelons', slug: string, nom: string, a: string): VideosNids | null {
  const c = CENTRES[slug]
  const l = (famille === 'guepes' ? CHANTIERS_GUEPES : CHANTIERS_FRELONS)
    .map((x) => ({ ...x, d: x.ville === slug ? 0 : c && x.centre ? km(c, x.centre) : null }))
    .sort((x, y) => (x.d ?? 999) - (y.d ?? 999))
    .slice(0, famille === 'guepes' ? 2 : 3)
  if (!l.length) return null
  const mention = (x: (typeof l)[number]) => {
    if (x.lieu) return x.lieu
    if (x.ville === slug) return `Chantier réalisé ${a}`
    return x.d === null ? `Chantier réalisé à ${x.nom}` : `Chantier réalisé à ${x.nom}, à ${fmt(x.d)} km ${deVille(nom)}`
  }
  return { videos: l.map((x) => ({ src: x.src })), mentions: Object.fromEntries(l.map((x) => [x.src, mention(x)])), surPlace: l.some((x) => x.ville === slug) }
}

// Page département : les mêmes vidéos, avec le lieu seul
export function videosNidsDep(famille: 'guepes' | 'frelons'): VideosNids {
  const l = famille === 'guepes' ? CHANTIERS_GUEPES : CHANTIERS_FRELONS.slice(0, 3)
  return { videos: l.map((x) => ({ src: x.src })), mentions: Object.fromEntries(l.map((x) => [x.src, x.lieu ?? `Chantier réalisé à ${x.nom}`])), surPlace: false }
}
