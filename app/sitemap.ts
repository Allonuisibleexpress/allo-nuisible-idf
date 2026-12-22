import { REFONTE_DERATISATION } from '@/lib/refonte-deratisation'
// Dernière modification commune à toutes les pages dératisation refondues (question « qui paie » ajoutée le 27/11/2026)
const MAJ_COMMUNE_DERAT = '2026-11-27'
import { REFONTE_DERAT_DEP } from '@/lib/refonte-deratisation-departements'
import { PAGES_PRIX } from '@/lib/prix-nuisibles'
import type { MetadataRoute } from 'next'
import { ARTICLES } from './blog/articles'
import { DEPARTEMENTS_IDF } from '@/lib/departements'
import { COMMUNES_94 } from '@/lib/communes94'
import { VILLES_DERATISATION } from '@/lib/villes-deratisation'
import { VILLES_PUNAISES } from '@/lib/villes-punaises'
import { VILLES_CAFARDS } from '@/lib/villes-cafards'
import { VILLES_SOURIS } from '@/lib/villes-souris'
import { VILLES_FOURMIS } from '@/lib/villes-fourmis'
import { VILLES_FRELONS, frelonsIndexee } from '@/lib/villes-frelons'
import { VILLES_GUEPES } from '@/lib/villes-guepes'
import { VILLES_DIOGENE } from '@/lib/villes-diogene'
import { VILLES_CHENILLES } from '@/lib/villes-chenilles'
import { VILLES_ACARIENS } from '@/lib/villes-acariens'
import { VILLES_ANTHRENES } from '@/lib/villes-anthrenes'
import { SERVICES_DEP, depsDuService, type ServiceDep } from '@/lib/departements-services'
import { refonteGuepesDep } from '@/lib/refonte-guepes-departements'
import { VILLES_PUCES } from '@/lib/villes-puces'
import { datesArticle, majFixe } from '@/lib/dates-pages'
import { REFONTE_PUNAISES } from '@/lib/refonte-punaises'
import { punPlus } from '@/lib/punaises-plus'
import { refontePunaisesDep } from '@/lib/refonte-punaises-departements'

const BASE = 'https://allonuisibleidf.fr'

// 23/12/2026 : date réelle de mise à jour (la même que celle affichée sur la page), jamais la date de construction
const modif = (d?: string) => (d ? { lastModified: new Date(d) } : {})
const majDep = (p: string) => {
  const [, famille, dep] = p.split('/')
  const refonte = famille === 'deratisation' ? REFONTE_DERAT_DEP[dep as keyof typeof REFONTE_DERAT_DEP]
    : famille === 'punaises-de-lit' ? punPlus(`dep-${dep}`) ?? refontePunaisesDep(dep as Parameters<typeof refontePunaisesDep>[0])
    : undefined
  return refonte?.maj
}

export default function sitemap(): MetadataRoute.Sitemap {

  const staticPages = ['', '/contact', '/faq', '/identifier-nuisible', '/nos-interventions', '/blog', '/tarifs', '/professionnels', '/qui-sommes-nous', '/avis', '/auteur/houssem-hattab', '/mairies-collectivites', '/barometre-des-nuisibles-punaises-de-lit-deratisation-2026', ...PAGES_PRIX.map((p) => `/tarifs/${p.slug}`)]
  const services = [
    'cafards-blattes', 'deratisation', 'desinfection', 'fourmis',
    'guepes-frelons', 'pigeons', 'punaises-de-lit', 'cryogenie-punaises-de-lit', 'chenilles-processionnaires', 'acariens', 'anthrenes', 'nettoyage-diogene', 'puces', 'souris', 'deratisation-ecologique', 'traitements-sans-produit-chimique',
  ]
  const legacyPosts = ['punaise-colza-invasion-idf-2026']

  return [
    ...staticPages.map((p) => ({
      // Accueil avec « / » final (06/12) : Semrush la voyait orpheline, les liens internes pointent vers « / »
      url: p === '' ? `${BASE}/` : `${BASE}${p}`,
      ...modif(majFixe(p || '/')),
      changeFrequency: 'weekly' as const,
      priority: p === '' ? 1 : 0.7,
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
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    // 27/11/2026 : date de refonte transmise à Google pour les pages dératisation refaites
    ...VILLES_DERATISATION.map((v) => ({
      url: `${BASE}/deratisation/${v.slug}`,
      ...(REFONTE_DERATISATION[v.slug] ? { lastModified: new Date([REFONTE_DERATISATION[v.slug].maj, MAJ_COMMUNE_DERAT].sort().pop()!) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...VILLES_PUNAISES.map((v) => ({
      url: `${BASE}/punaises-de-lit/${v.slug}`,
      ...modif(punPlus(v.slug)?.maj ?? REFONTE_PUNAISES[v.slug]?.maj),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...[...VILLES_CAFARDS.map((v) => `/cafards/${v.slug}`), ...VILLES_SOURIS.map((v) => `/souris/${v.slug}`), ...VILLES_FOURMIS.map((v) => `/fourmis/${v.slug}`), '/fourmis', ...VILLES_CHENILLES.map((v) => `/chenilles-processionnaires/${v.slug}`), ...VILLES_ACARIENS.map((v) => `/acariens/${v.slug}`), ...VILLES_ANTHRENES.map((v) => `/anthrenes/${v.slug}`), ...VILLES_GUEPES.map((v) => `/destruction-nid-guepes/${v.slug}`), ...VILLES_PUCES.map((v) => `/puces/${v.slug}`), ...VILLES_FRELONS.filter((v) => frelonsIndexee(v.slug)).map((v) => `/destruction-nid-frelon/${v.slug}`), ...VILLES_DIOGENE.map((v) => `/nettoyage-diogene/${v.slug}`)].map((p) => ({
      url: `${BASE}${p}`,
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
