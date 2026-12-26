// Maillage local : pour une ville, la liste de nos autres pages service + ville.
// Renforce l'autorité locale (« Allo Nuisible IDF, expert des nuisibles à Maisons-Alfort ») et la navigation.
import { VILLES_PUNAISES } from './villes-punaises'
import { VILLES_DERATISATION } from './villes-deratisation'
import { VILLES_SOURIS } from './villes-souris'
import { VILLES_CAFARDS } from './villes-cafards'
import { VILLES_FOURMIS } from './villes-fourmis'
import { VILLES_ACARIENS } from './villes-acariens'
import { VILLES_ANTHRENES } from './villes-anthrenes'
import { VILLES_CHENILLES } from './villes-chenilles'
import { VILLES_FRELONS, frelonsIndexee } from './villes-frelons'
import { VILLES_PUCES } from './villes-puces'
import { DEPS_MITES } from './refonte-mites-dep/liste'
import { VILLES_MITES } from './villes-mites'
import { VILLES_PIGEONS } from './villes-pigeons'
import { VILLES_DIOGENE } from './villes-diogene'
import { VILLES_GUEPES } from './villes-guepes'
import { CENTRES, km } from './centres-villes'
import { DEPS, DEP_SLUGS } from './departements-services'

export type FamilleVille = 'punaises' | 'deratisation' | 'souris' | 'cafards' | 'fourmis' | 'acariens' | 'chenilles' | 'frelons' | 'puces' | 'mites' | 'pigeons' | 'anthrenes' | 'diogene' | 'guepes'

const FAMILLES: { id: FamilleVille; base: string; label: string; prix: string; slugs: string[] }[] = [
  { id: 'punaises', base: '/punaises-de-lit', label: 'Punaises de lit', prix: 'dès 290 €', slugs: VILLES_PUNAISES.map((v) => v.slug) },
  { id: 'deratisation', base: '/deratisation', label: 'Dératisation rats et souris', prix: 'dès 120 €', slugs: VILLES_DERATISATION.map((v) => v.slug) },
  { id: 'souris', base: '/souris', label: 'Souris', prix: 'dès 120 €', slugs: VILLES_SOURIS.map((v) => v.slug) },
  { id: 'cafards', base: '/cafards', label: 'Cafards et blattes', prix: 'dès 120 €', slugs: VILLES_CAFARDS.map((v) => v.slug) },
  { id: 'fourmis', base: '/fourmis', label: 'Fourmis', prix: 'dès 120 €', slugs: VILLES_FOURMIS.map((v) => v.slug) },
  { id: 'puces', base: '/puces', label: 'Puces', prix: 'dès 120 €', slugs: VILLES_PUCES.map((v) => v.slug) },
  { id: 'mites', base: '/mites', label: 'Mites (cuisine et vêtements)', prix: 'dès 120 €', slugs: VILLES_MITES.map((v) => v.slug) },
  { id: 'pigeons', base: '/depigeonnage', label: 'Dépigeonnage', prix: 'dès 150 €', slugs: VILLES_PIGEONS.map((v) => v.slug) },
  { id: 'acariens', base: '/acariens', label: 'Acariens', prix: 'dès 120 €', slugs: VILLES_ACARIENS.map((v) => v.slug) },
  { id: 'anthrenes', base: '/anthrenes', label: 'Anthrènes', prix: 'dès 120 €', slugs: VILLES_ANTHRENES.map((v) => v.slug) },
  { id: 'chenilles', base: '/chenilles-processionnaires', label: 'Chenilles processionnaires', prix: 'dès 89 €', slugs: VILLES_CHENILLES.map((v) => v.slug) },
  { id: 'frelons', base: '/destruction-nid-frelon', label: 'Nid de frelons ou de guêpes', prix: 'dès 89 €', slugs: VILLES_FRELONS.filter((v) => frelonsIndexee(v.slug)).map((v) => v.slug) },
  // 12/12/2026 : pages « nid de guêpes + ville » (lib/villes-guepes.ts)
  { id: 'guepes', base: '/destruction-nid-guepes', label: 'Nid de guêpes', prix: 'dès 89 €', slugs: VILLES_GUEPES.map((v) => v.slug) },
  // 06/12/2026 : nettoyage syndrome de Diogène (sur devis, aucun prix affiché)
  { id: 'diogene', base: '/nettoyage-diogene', label: 'Nettoyage syndrome de Diogène', prix: 'sur devis', slugs: VILLES_DIOGENE.map((v) => v.slug) },
]

// Autres services disponibles dans la même ville (la famille de la page courante est exclue)
// 30/11/2026 : si la ville n'a pas sa page pour une famille couverte par une page département (cafards, frelons, souris,
// puces, punaises, dératisation), on renvoie vers la page du département : maillage des pages département peu liées.
const FAMILLES_DEP: Partial<Record<FamilleVille, true>> = { deratisation: true, punaises: true, frelons: true, cafards: true, souris: true, puces: true, mites: true }
let CODES: Map<string, string> | undefined
function codeVille(slug: string) {
  if (!CODES) {
    CODES = new Map()
    for (const l of [VILLES_PUNAISES, VILLES_DERATISATION, VILLES_SOURIS, VILLES_CAFARDS, VILLES_FOURMIS, VILLES_ACARIENS, VILLES_ANTHRENES, VILLES_CHENILLES, VILLES_FRELONS, VILLES_PUCES] as { slug: string; code: string }[][])
      for (const v of l) if (!CODES.has(v.slug)) CODES.set(v.slug, v.code)
  }
  const c = CODES.get(slug)
  return c ? (slug.startsWith('paris-') ? '75' : c.slice(0, 2)) : undefined
}
export function autresServicesVille(slug: string, sauf: FamilleVille): { href: string; label: string; prix: string; dep?: string }[] {
  const ville = FAMILLES.filter((f) => f.id !== sauf && f.slugs.includes(slug)).map((f) => ({ href: `${f.base}/${slug}`, label: f.label, prix: f.prix }))
  const code = codeVille(slug)
  const d = DEP_SLUGS.find((x) => DEPS[x].code === code)
  const dep = d ? FAMILLES.filter((f) => f.id !== sauf && FAMILLES_DEP[f.id] && (f.id !== 'mites' || DEPS_MITES.includes(d)) && !f.slugs.includes(slug)).map((f) => ({ href: `${f.base}/${d}`, label: f.label, prix: f.prix, dep: DEPS[d].dans })) : []
  return [...ville, ...dep]
}

// Toutes les pages nuisible + ville d'une ville (pages /zones, 11/11/2026)
export function pagesVille(slug: string) {
  return FAMILLES.filter((f) => f.slugs.includes(slug)).map((f) => ({ href: `${f.base}/${slug}`, label: f.label }))
}

// Villes d'un département ayant au moins une page nuisible + ville, triées par nom
export function villesDuDepartement(code: string) {
  const toutes = [...VILLES_DERATISATION, ...VILLES_PUNAISES, ...VILLES_SOURIS, ...VILLES_CAFARDS, ...VILLES_FOURMIS, ...VILLES_PUCES, ...VILLES_ACARIENS, ...VILLES_CHENILLES]
  const vues = new Map<string, string>()
  for (const v of toutes) if (v.code === code && !vues.has(v.slug)) vues.set(v.slug, v.nom)
  return Array.from(vues.entries()).map(([slug, nom]) => ({ slug, nom, pages: pagesVille(slug) })).sort((a, b) => a.nom.localeCompare(b.nom, 'fr', { numeric: true }))
}

// Pages nuisible + ville d'un département, famille par famille, de la plus proche de Saint-Maurice à la plus éloignée
// (pages /zones/[département] refaites le 19/11/2026)
export function villesFamilleDep(code: string): Record<FamilleVille, { slug: string; nom: string; href: string }[]> {
  const base = CENTRES['saint-maurice']
  const dist = (s: string) => (CENTRES[s] ? km(CENTRES[s], base) : 999)
  const listes: Record<FamilleVille, { slug: string; nom: string; code: string }[]> = {
    punaises: VILLES_PUNAISES, deratisation: VILLES_DERATISATION, souris: VILLES_SOURIS, cafards: VILLES_CAFARDS,
    fourmis: VILLES_FOURMIS, puces: VILLES_PUCES, mites: VILLES_MITES, pigeons: VILLES_PIGEONS, acariens: VILLES_ACARIENS, anthrenes: VILLES_ANTHRENES,
    chenilles: VILLES_CHENILLES, frelons: VILLES_FRELONS.filter((v) => frelonsIndexee(v.slug)), diogene: VILLES_DIOGENE, guepes: VILLES_GUEPES,
  }
  const r = {} as Record<FamilleVille, { slug: string; nom: string; href: string }[]>
  for (const f of FAMILLES) {
    r[f.id] = listes[f.id].filter((v) => v.code === code).sort((a, b) => dist(a.slug) - dist(b.slug)).map((v) => ({ slug: v.slug, nom: v.nom, href: `${f.base}/${v.slug}` }))
  }
  return r
}

// Toutes les villes d'une famille, des plus proches de Saint-Maurice aux plus éloignées (pages prix, 20/11/2026)
export function villesFamille(famille: FamilleVille, n = 24) {
  const f = FAMILLES.find((x) => x.id === famille)
  if (!f) return []
  const base = CENTRES['saint-maurice']
  const toutes = [...VILLES_PUNAISES, ...VILLES_DERATISATION, ...VILLES_SOURIS, ...VILLES_CAFARDS, ...VILLES_FOURMIS, ...VILLES_PUCES, ...VILLES_ACARIENS, ...VILLES_ANTHRENES, ...VILLES_CHENILLES, ...VILLES_FRELONS]
  const noms = new Map(toutes.map((v) => [v.slug, v.nom]))
  return f.slugs.map((s) => ({ slug: s, nom: noms.get(s) ?? s, href: `${f.base}/${s}`, d: CENTRES[s] ? km(CENTRES[s], base) : 999 }))
    .sort((a, b) => a.d - b.d).slice(0, n)
}
