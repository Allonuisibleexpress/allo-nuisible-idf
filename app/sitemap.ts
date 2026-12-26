import { VILLES_MITES } from '@/lib/villes-mites'
import { VILLES_PIGEONS } from '@/lib/villes-pigeons'
import { refontePigeons } from '@/lib/refonte-pigeons'
import { refonteMites } from '@/lib/refonte-mites'
import { ficheTextile } from '@/lib/villes-textile'
import { SECTEURS_PRO } from '@/lib/pros'
import { REFONTE_DERATISATION } from '@/lib/refonte-deratisation'
import { REFONTE_DERAT_DEP } from '@/lib/refonte-deratisation-departements'
import { PAGES_PRIX } from '@/lib/prix-nuisibles'
import type { MetadataRoute } from 'next'
import { ARTICLES } from './blog/articles'
import { DEPARTEMENTS_IDF } from '@/lib/departements'
import { COMMUNES_94 } from '@/lib/communes94'
import { VILLES_DERATISATION, MAJ_DERATISATION } from '@/lib/villes-deratisation'
import { VILLES_PUNAISES, MAJ_PUNAISES } from '@/lib/villes-punaises'
import { VILLES_CAFARDS, CONFIG_CAFARDS } from '@/lib/villes-cafards'
import { VILLES_SOURIS, CONFIG_SOURIS } from '@/lib/villes-souris'
import { VILLES_FOURMIS, CONFIG_FOURMIS } from '@/lib/villes-fourmis'
import { VILLES_FRELONS, CONFIG_FRELONS, frelonsIndexee } from '@/lib/villes-frelons'
import { VILLES_GUEPES, CONFIG_GUEPES } from '@/lib/villes-guepes'
import { VILLES_DIOGENE } from '@/lib/villes-diogene'
import { VILLES_CHENILLES, CONFIG_CHENILLES } from '@/lib/villes-chenilles'
import { VILLES_ACARIENS, CONFIG_ACARIENS } from '@/lib/villes-acariens'
import { VILLES_ANTHRENES, CONFIG_ANTHRENES } from '@/lib/villes-anthrenes'
import { SERVICES_DEP, depsDuService, type ServiceDep } from '@/lib/departements-services'
import { refonteGuepesDep } from '@/lib/refonte-guepes-departements'
import { refonteCafardsDep } from '@/lib/refonte-cafards-dep'
import { refonteSourisDep } from '@/lib/refonte-souris-dep'
import { refontePucesDep } from '@/lib/refonte-puces-dep'
import { refonteMitesDep } from '@/lib/refonte-mites'
import { VILLES_PUCES, CONFIG_PUCES } from '@/lib/villes-puces'
import { datesArticle, datesPage, majFixe } from '@/lib/dates-pages'
import { refonteCafards } from '@/lib/refonte-cafards'
import { refonteSouris } from '@/lib/refonte-souris'
import { refonteFourmis } from '@/lib/refonte-fourmis'
import { refontePuces } from '@/lib/refonte-puces'
import { refonteChenilles } from '@/lib/refonte-chenilles'
import { refonteFrelons } from '@/lib/refonte-frelons'
import { refonteGuepes } from '@/lib/refonte-guepes'
import { refonteDiogene } from '@/lib/refonte-diogene'
import { blocsDerat } from '@/lib/blocs-deratisation'
import { refonteFrelonsDep } from '@/lib/refonte-frelons-departements'
import { MAJ_BAROMETRE } from '@/lib/bilan-nuisibles'
import { REFONTE_PUNAISES } from '@/lib/refonte-punaises'
import { punPlus } from '@/lib/punaises-plus'
import { refontePunaisesDep } from '@/lib/refonte-punaises-departements'

const BASE = 'https://allonuisibleidf.fr'

// 23/12/2026 : date réelle de mise à jour (la même que celle affichée sur la page), jamais la date de construction
const modif = (d?: string) => (d ? { lastModified: new Date(d) } : {})
// Pages ville : même calcul que components/VilleServicePage.tsx (textes refaits, sinon date commune de la famille)
const MAJ_VILLE: Record<string, (s: string) => string | undefined> = {
  cafards: (s) => refonteCafards(s)?.maj ?? CONFIG_CAFARDS.maj,
  souris: (s) => refonteSouris(s)?.maj ?? CONFIG_SOURIS.maj,
  fourmis: (s) => refonteFourmis(s)?.maj ?? CONFIG_FOURMIS.maj,
  puces: (s) => refontePuces(s)?.maj ?? CONFIG_PUCES.maj,
  mites: (s) => refonteMites(s)?.maj,
  depigeonnage: (s) => refontePigeons(s)?.maj,
  acariens: (s) => ficheTextile(`/acariens/${s}`)?.maj ?? CONFIG_ACARIENS.maj,
  anthrenes: (s) => ficheTextile(`/anthrenes/${s}`)?.maj ?? CONFIG_ANTHRENES.maj,
  'chenilles-processionnaires': (s) => refonteChenilles(s)?.maj ?? CONFIG_CHENILLES.maj,
  'destruction-nid-frelon': (s) => refonteFrelons(s)?.maj ?? CONFIG_FRELONS.maj,
  'destruction-nid-guepes': (s) => refonteGuepes(s)?.maj ?? CONFIG_GUEPES.maj,
  'nettoyage-diogene': (s) => refonteDiogene(s)?.maj,
}
const majVille = (p: string) => {
  const [, famille, slug] = p.split('/')
  return slug ? datesPage(p, MAJ_VILLE[famille]?.(slug)).maj : majFixe(p)
}
// Pages département : même calcul que components/DepartementServicePage.tsx
const majDep = (p: string) => {
  const [, famille, d] = p.split('/')
  const dep = d as Parameters<typeof refontePunaisesDep>[0]
  const maj = famille === 'deratisation' ? REFONTE_DERAT_DEP[dep] && (blocsDerat(dep)?.maj ?? REFONTE_DERAT_DEP[dep]?.maj)
    : famille === 'punaises-de-lit' ? refontePunaisesDep(dep) && (punPlus(`dep-${dep}`) ?? refontePunaisesDep(dep))?.maj
    : famille === 'destruction-nid-frelon' ? refonteFrelonsDep(dep)?.maj
    : famille === 'destruction-nid-guepes' ? refonteGuepesDep(dep)?.maj
    : famille === 'cafards' ? refonteCafardsDep(dep)?.maj
    : famille === 'souris' ? refonteSourisDep(dep)?.maj
    : famille === 'puces' ? refontePucesDep(dep)?.maj
    : famille === 'mites' ? refonteMitesDep(dep)?.maj
    : undefined
  return datesPage(p, maj).maj
}
const majDerat = (s: string) => {
  const r = REFONTE_DERATISATION[s]
  return datesPage(`/deratisation/${s}`, (r && blocsDerat(s)?.maj) ?? r?.maj ?? MAJ_DERATISATION).maj
}

export default function sitemap(): MetadataRoute.Sitemap {

  const staticPages = ['', '/contact', '/faq', '/identifier-nuisible', '/nos-interventions', '/blog', '/tarifs', '/professionnels', '/qui-sommes-nous', '/avis', '/auteur/houssem-hattab', '/mairies-collectivites', '/barometre-des-nuisibles-punaises-de-lit-deratisation-2026', ...PAGES_PRIX.map((p) => `/tarifs/${p.slug}`)]
  const services = [
    'cafards-blattes', 'deratisation', 'desinfection', 'fourmis',
    'guepes-frelons', 'pigeons', 'punaises-de-lit', 'cryogenie-punaises-de-lit', 'chenilles-processionnaires', 'acariens', 'anthrenes', 'nettoyage-diogene', 'puces', 'mites', 'souris', 'deratisation-ecologique', 'traitements-sans-produit-chimique',
  ]
  const legacyPosts = ['punaise-colza-invasion-idf-2026']

  return [
    ...staticPages.map((p) => ({
      // Accueil avec « / » final (06/12) : Semrush la voyait orpheline, les liens internes pointent vers « / »
      url: p === '' ? `${BASE}/` : `${BASE}${p}`,
      ...modif(p.startsWith('/barometre') ? MAJ_BAROMETRE : majFixe(p || '/')),
      changeFrequency: 'weekly' as const,
      priority: p === '' ? 1 : 0.7,
    })),
    // 25/12/2026 : une page par secteur professionnel
    ...SECTEURS_PRO.map((s) => ({
      url: `${BASE}/professionnels/${s.slug}`,
      ...modif(datesPage(`/professionnels/${s.slug}`, s.maj).maj),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...services.map((s) => ({
      url: `${BASE}/services/${s}`,
      ...modif(majFixe(`/services/${s}`)),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...[
      '/zones',
      ...DEPARTEMENTS_IDF.map((d) => `/zones/${d.slug}`),
      ...COMMUNES_94.map((c) => `/zones/val-de-marne/${c.slug}`),
    ].map((p) => ({
      url: `${BASE}${p}`,
      ...modif(datesPage(p).maj),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    // 27/11/2026 : date de refonte transmise à Google pour les pages dératisation refaites
    ...VILLES_DERATISATION.map((v) => ({
      url: `${BASE}/deratisation/${v.slug}`,
      ...modif(majDerat(v.slug)),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...VILLES_PUNAISES.map((v) => ({
      url: `${BASE}/punaises-de-lit/${v.slug}`,
      ...modif(datesPage(`/punaises-de-lit/${v.slug}`, punPlus(v.slug)?.maj ?? REFONTE_PUNAISES[v.slug]?.maj ?? MAJ_PUNAISES).maj),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...[...VILLES_CAFARDS.map((v) => `/cafards/${v.slug}`), ...VILLES_SOURIS.map((v) => `/souris/${v.slug}`), ...VILLES_FOURMIS.map((v) => `/fourmis/${v.slug}`), '/fourmis', ...VILLES_CHENILLES.map((v) => `/chenilles-processionnaires/${v.slug}`), ...VILLES_ACARIENS.map((v) => `/acariens/${v.slug}`), ...VILLES_ANTHRENES.map((v) => `/anthrenes/${v.slug}`), ...VILLES_MITES.map((v) => `/mites/${v.slug}`), ...VILLES_PIGEONS.map((v) => `/depigeonnage/${v.slug}`), ...VILLES_GUEPES.map((v) => `/destruction-nid-guepes/${v.slug}`), ...VILLES_PUCES.map((v) => `/puces/${v.slug}`), ...VILLES_FRELONS.filter((v) => frelonsIndexee(v.slug)).map((v) => `/destruction-nid-frelon/${v.slug}`), ...VILLES_DIOGENE.map((v) => `/nettoyage-diogene/${v.slug}`)].map((p) => ({
      url: `${BASE}${p}`,
      ...modif(majVille(p)),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    // Pages service + département (/deratisation/val-de-marne…)
    ...((Object.keys(SERVICES_DEP) as ServiceDep[]).flatMap((k) => depsDuService(k).filter((d) => k !== 'guepes' || refonteGuepesDep(d)).map((d) => `${SERVICES_DEP[k].base}/${d}`))).map((p) => ({
      url: `${BASE}${p}`,
      ...modif(majDep(p)),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...ARTICLES.map((a) => ({
      url: `${BASE}/blog/${a.slug}`,
      ...modif(datesArticle(a.slug, a.date).maj),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...legacyPosts.map((slug) => ({
      url: `${BASE}/blog/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
