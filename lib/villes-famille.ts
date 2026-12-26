// Maillage par département (18/11/2026) : toutes les villes qui ont une page pour un même service,
// pour relier chaque page ville à toutes les autres villes du même département (94, 92, 75 en priorité).
import { VILLES_DERATISATION } from './villes-deratisation'
import { VILLES_PUNAISES } from './villes-punaises'
import { VILLES_SOURIS } from './villes-souris'
import { VILLES_CAFARDS } from './villes-cafards'
import { VILLES_FOURMIS } from './villes-fourmis'
import { VILLES_PUCES } from './villes-puces'
import { VILLES_MITES } from './villes-mites'
import { VILLES_PIGEONS } from './villes-pigeons'
import { VILLES_ACARIENS } from './villes-acariens'
import { VILLES_CHENILLES } from './villes-chenilles'
import { VILLES_ANTHRENES } from './villes-anthrenes'
import { VILLES_DIOGENE } from './villes-diogene'
import { VILLES_GUEPES } from './villes-guepes'
import { VILLES_FRELONS, frelonsIndexee } from './villes-frelons'
import { CENTRES } from './centres-villes'
import { POLE } from './pole-saint-maurice'
import { PHARES_92, BOULOGNE } from './phares-92'
import { PHARES_94, CRETEIL } from './phares-94'
import { PHARES_VILLES } from './phares-villes'

type V = { slug: string; nom: string; code: string }
const simple = (l: { slug: string; nom: string; code: string }[]): V[] => l.map(({ slug, nom, code }) => ({ slug, nom, code }))

export const VILLES_PAR_SERVICE: Record<string, V[]> = {
  '/deratisation': simple(VILLES_DERATISATION as any),
  '/punaises-de-lit': simple(VILLES_PUNAISES as any),
  '/souris': simple(VILLES_SOURIS as any),
  '/cafards': simple(VILLES_CAFARDS as any),
  '/fourmis': simple(VILLES_FOURMIS as any),
  '/puces': simple(VILLES_PUCES as any),
  '/mites': simple(VILLES_MITES as any),
  '/depigeonnage': simple(VILLES_PIGEONS as any),
  '/acariens': simple(VILLES_ACARIENS as any),
  '/chenilles-processionnaires': simple(VILLES_CHENILLES as any),
  '/anthrenes': simple(VILLES_ANTHRENES as any),
  '/destruction-nid-frelon': simple(VILLES_FRELONS as any).filter((v) => frelonsIndexee(v.slug)),
  '/nettoyage-diogene': simple(VILLES_DIOGENE as any),
  '/destruction-nid-guepes': simple(VILLES_GUEPES as any),
}

function km(a: string, b: string) {
  const p = CENTRES[a], q = CENTRES[b]
  if (!p || !q) return 999
  const R = 6371, r = Math.PI / 180
  const dLat = (q[0] - p[0]) * r, dLon = (q[1] - p[1]) * r
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(p[0] * r) * Math.cos(q[0] * r) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(x))
}

/** Toutes les autres villes du même service et du même département, les plus proches d'abord. */
export function villesDuDepartement(basePath: string, slug: string, code: string): (V & { km: number })[] {
  const liste = VILLES_PAR_SERVICE[basePath] ?? []
  return liste.filter((v) => v.code === code && v.slug !== slug)
    .map((v) => ({ ...v, km: km(slug, v.slug) }))
    .sort((a, b) => a.km - b.km || a.nom.localeCompare(b.nom))
}

/** Villes du pôle Saint-Maurice qui ont une page pour ce service (hors ville courante), pour les pages d'un autre département. */
export function villesPoleService(basePath: string, slug: string): V[] {
  const liste = VILLES_PAR_SERVICE[basePath] ?? []
  return POLE.map((p) => liste.find((v) => v.slug === p.slug)).filter((v): v is V => !!v && v.slug !== slug)
}

// Pour les liens de FAQ (19/11/2026) : une page ville existe-t-elle pour ce service ? Département d'un code postal.
export const existePage = (base: string, slug: string) => (VILLES_PAR_SERVICE[base] ?? []).some((v) => v.slug === slug)
const DEPS_CODE: Record<string, { slug: string; dans: string }> = {
  '75': { slug: 'paris', dans: 'à Paris' }, '94': { slug: 'val-de-marne', dans: 'dans le Val-de-Marne' }, '92': { slug: 'hauts-de-seine', dans: 'dans les Hauts-de-Seine' },
  '91': { slug: 'essonne', dans: 'en Essonne' }, '78': { slug: 'yvelines', dans: 'dans les Yvelines' }, '77': { slug: 'seine-et-marne', dans: 'en Seine-et-Marne' },
  '93': { slug: 'seine-saint-denis', dans: 'en Seine-Saint-Denis' }, '95': { slug: 'val-d-oise', dans: 'dans le Val-d’Oise' },
}
export const depDeCode = (code: string) => DEPS_CODE[code]

// Maillage entre départements (29/11/2026, demande de l'utilisateur : « je ne ressors pas dans les villes autres que celles du 94 ;
// renforce le 92 et les autres départements ») : jusqu'ici, les pages du 92, de Paris et de la grande couronne envoyaient des liens
// vers le 94 (pôle Saint-Maurice) mais aucune page du 94 ne renvoyait vers elles. Chaque page ville relie maintenant :
// 1. les villes les plus proches situées dans un AUTRE département (logique pour un habitant de la limite) ;
// 2. des villes du 92 puis des autres départements, en rotation d'une page à l'autre (hachage du slug) pour que chaque ville
//    reçoive des liens depuis les pages les plus fortes du site.
function hacher(s: string) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x }
function tourner<T>(liste: T[], cle: string, n: number): T[] {
  if (!liste.length) return []
  const d = hacher(cle) % liste.length
  return [...liste.slice(d), ...liste.slice(0, d)].slice(0, n)
}
export function villesAutresDepartements(basePath: string, slug: string, code: string): (V & { km: number })[] {
  const liste = (VILLES_PAR_SERVICE[basePath] ?? []).filter((v) => v.code !== code && v.slug !== slug)
  if (!liste.length) return []
  const avecKm = liste.map((v) => ({ ...v, km: km(slug, v.slug) })).sort((a, b) => a.km - b.km || a.nom.localeCompare(b.nom))
  const proches = avecKm.filter((v) => v.km < 999).slice(0, 5)
  // 30/11/2026 (demande de l'utilisateur) : les 11e, 13e et 20e, arrondissements les plus proches de notre base de
  // Saint-Maurice avec le 12e, sont liés depuis toutes les pages ville hors Paris
  if (code !== '75') for (const s of ['paris-11', 'paris-13', 'paris-20']) {
    const v = avecKm.find((x) => x.slug === s)
    if (v && !proches.some((x) => x.slug === s)) proches.push(v)
  }
  // 24/12/2026 : villes à mettre en avant pour ce nuisible (lib/phares-villes.ts)
  for (const p of PHARES_VILLES) {
    const v = p.base === basePath ? avecKm.find((x) => x.slug === p.slug) : undefined
    if (v && !proches.some((x) => x.slug === v.slug)) proches.push(v)
  }
  const pris = new Set(proches.map((v) => v.slug))
  // Rotation : 4 villes du 92 (sauf sur les pages du 92), puis 3 villes des autres départements hors 94 (le 94 est déjà très relié)
  // 11/12/2026 (demande de l'utilisateur) : sur les pages punaises hors 92, Boulogne-Billancourt toujours, 3 villes phares
  // (La Défense, grandes villes) en rotation, puis 4 autres villes du 92 en rotation (comme avant)
  const phares = basePath === '/punaises-de-lit' && code !== '92'
    ? (() => {
        const l = PHARES_92.map((s) => avecKm.find((v) => v.slug === s && !pris.has(s))).filter((v): v is V & { km: number } => !!v)
        const b = l.filter((v) => v.slug === BOULOGNE)
        return [...b, ...tourner(l.filter((v) => v.slug !== BOULOGNE), 'phares' + slug, 3)]
      })()
    : []
  phares.forEach((v) => pris.add(v.slug))
  // 11/12/2026 (demande de l'utilisateur, même travail pour le 94) : sur les pages punaises hors 94, Créteil toujours et
  // 3 villes phares du 94 (bords de Marne, grandes villes) en rotation
  const phares94 = basePath === '/punaises-de-lit' && code !== '94'
    ? (() => {
        const l = PHARES_94.map((s) => avecKm.find((v) => v.slug === s && !pris.has(s))).filter((v): v is V & { km: number } => !!v)
        return [...l.filter((v) => v.slug === CRETEIL), ...tourner(l.filter((v) => v.slug !== CRETEIL), 'phares94' + slug, 3)]
      })()
    : []
  phares94.forEach((v) => pris.add(v.slug))
  const du92 = code === '92' ? [] : [...phares, ...tourner(avecKm.filter((v) => v.code === '92' && !pris.has(v.slug)).sort((a, b) => a.slug.localeCompare(b.slug)), slug + basePath, 4)]
  du92.forEach((v) => pris.add(v.slug))
  // 30/11/2026 : 2 villes du 93 en rotation (les villes du 93 étaient les moins liées de leurs familles)
  const du93 = code === '93' ? [] : tourner(avecKm.filter((v) => v.code === '93' && !pris.has(v.slug)).sort((a, b) => a.slug.localeCompare(b.slug)), '93' + slug + basePath, 2)
  du93.forEach((v) => pris.add(v.slug))
  // 30/11/2026 (« fais ça pour toutes les pages ») : 3 autres arrondissements de Paris en rotation sur chaque page hors Paris
  const du75 = code === '75' ? [] : tourner(avecKm.filter((v) => v.code === '75' && !pris.has(v.slug)).sort((a, b) => a.slug.localeCompare(b.slug)), '75' + basePath + slug, 3)
  du75.forEach((v) => pris.add(v.slug))
  // 01/12/2026 (bilan : grande couronne à 40-49 liens entrants contre 55-80 dans le 94) : 8 villes de grande couronne en rotation au lieu de 3
  const autres = tourner(avecKm.filter((v) => !['75', '92', '93', '94'].includes(v.code) && !pris.has(v.slug)).sort((a, b) => a.slug.localeCompare(b.slug)), basePath + slug, 8)
  return [...proches, ...phares94, ...du92, ...du93, ...du75, ...autres]
}

// 11/12/2026 (audit du maillage punaises 92) : les pages département ne liaient, hors de leur département, que les villes
// autour de Saint-Maurice. Voici les villes des autres départements les plus proches de ce département (distance minimale à
// l'une de ses villes), pour relier chaque page département à ses vrais voisins.
export function villesVoisinesDep(basePath: string, code: string, n = 12): (V & { km: number })[] {
  const liste = VILLES_PAR_SERVICE[basePath] ?? []
  const dedans = liste.filter((v) => v.code === code)
  if (!dedans.length) return []
  return liste.filter((v) => v.code !== code)
    .map((v) => ({ ...v, km: Math.min(...dedans.map((x) => km(x.slug, v.slug))) }))
    .filter((v) => v.km < 999)
    .sort((a, b) => a.km - b.km || a.nom.localeCompare(b.nom))
    .slice(0, n)
}
