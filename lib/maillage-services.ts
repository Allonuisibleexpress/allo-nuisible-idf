// Maillage des pages services (12/11/2026) : pages département du nuisible, tous les articles du blog sur le sujet,
// et les autres services. Calculé côté serveur et passé au modèle (seuls les liens sont envoyés au navigateur).
import { DEPS_MITES } from '@/lib/refonte-mites-dep/liste'
import { ARTICLES } from '@/app/blog/articles'

type Bloc = { title: string; links: Array<{ href: string; label: string }> }

const SERVICES: { path: string; base?: string; nom: string; themes: string[] }[] = [
  { path: '/services/deratisation', base: '/deratisation', nom: 'Dératisation', themes: ['Rongeurs'] },
  { path: '/services/punaises-de-lit', base: '/punaises-de-lit', nom: 'Punaises de lit', themes: ['Punaises de lit'] },
  { path: '/services/cryogenie-punaises-de-lit', base: '/punaises-de-lit', nom: 'Punaises de lit', themes: ['Punaises de lit'] },
  { path: '/services/deratisation-ecologique', base: '/deratisation', nom: 'Dératisation', themes: ['Rongeurs'] },
  { path: '/services/cafards-blattes', base: '/cafards', nom: 'Cafards', themes: ['Cafards'] },
  { path: '/services/puces', base: '/puces', nom: 'Puces', themes: ['Puces'] },
  { path: '/services/souris', base: '/souris', nom: 'Souris', themes: ['Rongeurs'] },
  { path: '/services/mites', base: '/mites', nom: 'Mites', themes: [] },
  { path: '/services/fourmis', nom: 'Fourmis', themes: ['Fourmis'] },
  { path: '/services/acariens', nom: 'Acariens', themes: ['Acariens'] },
  { path: '/services/anthrenes', nom: 'Anthrènes', themes: ['Insectes'] },
  { path: '/services/chenilles-processionnaires', nom: 'Chenilles processionnaires', themes: ['Chenilles processionnaires'] },
  { path: '/services/guepes-frelons', base: '/destruction-nid-frelon', nom: 'Nid de frelons', themes: ['Guêpes et frelons'] },
  { path: '/services/pigeons', base: '/depigeonnage', nom: 'Pigeons', themes: ['Pigeons'] },
  { path: '/services/desinfection', nom: 'Désinfection', themes: ['Conseils', 'Professionnels'] },
  { path: '/services/nettoyage-diogene', nom: 'Nettoyage Diogène', themes: ['Conseils'] },
]
const DEPS: [string, string][] = [['paris', 'Paris'], ['val-de-marne', 'Val-de-Marne (94)'], ['hauts-de-seine', 'Hauts-de-Seine (92)'], ['seine-saint-denis', 'Seine-Saint-Denis (93)'], ['essonne', 'Essonne (91)'], ['yvelines', 'Yvelines (78)'], ['seine-et-marne', 'Seine-et-Marne (77)'], ['val-d-oise', 'Val-d’Oise (95)']]
const LABELS: Record<string, string> = {
  '/services/deratisation': 'Dératisation rats et souris', '/services/punaises-de-lit': 'Punaises de lit', '/services/cryogenie-punaises-de-lit': 'Punaises de lit : traitement écologique par cryogénie', '/services/deratisation-ecologique': 'Dératisation écologique sans raticide',
  '/services/cafards-blattes': 'Cafards et blattes', '/services/puces': 'Puces', '/services/mites': 'Mites', '/services/souris': 'Souris', '/services/fourmis': 'Fourmis', '/services/acariens': 'Acariens',
  '/services/chenilles-processionnaires': 'Chenilles processionnaires', '/services/guepes-frelons': 'Guêpes et frelons', '/services/pigeons': 'Pigeons', '/services/desinfection': 'Désinfection', '/services/nettoyage-diogene': 'Nettoyage syndrome de Diogène',
}

// Liens ciblés vers des sujets voisins (13/11/2026) : seulement quand le rapport est direct pour le lecteur
const VOISINS: Record<string, Bloc> = {
  '/services/mites': { title: 'Nos articles sur les mites et les insectes voisins', links: [
    { href: '/blog/mites-alimentaires-ou-mites-des-vetements-difference', label: 'Mites alimentaires ou mites des vêtements : les 7 différences' },
    { href: '/blog/mites-alimentaires-cuisine', label: 'Mites alimentaires dans la cuisine : d’où viennent-elles ?' },
    { href: '/blog/mites-vetements-origine-traitement-prevention', label: 'Mites des vêtements : d’où viennent-elles, comment en finir' },
    { href: '/services/anthrenes', label: 'Anthrènes : l’autre insecte qui troue la laine' } ] },
  '/services/punaises-de-lit': { title: 'Ne pas confondre avec la punaise de lit', links: [
    { href: '/blog/punaises-des-bois-maison', label: 'Punaises des bois dans la maison : comment s’en débarrasser' },
    { href: '/blog/punaise-colza-invasion-idf-2026', label: 'Punaise de colza : l’invasion estivale en Île-de-France' } ] },
  '/services/acariens': { title: 'Les autres nuisibles des textiles', links: [
    { href: '/blog/mites-vetements-origine-traitement-prevention', label: 'Mites des vêtements : d’où viennent-elles, comment en finir' },
    { href: '/blog/anthrenes-origine-traitement', label: 'Anthrène : photos de la larve et comment s’en débarrasser' } ] },
  '/services/cafards-blattes': { title: 'Dans la cuisine, pensez aussi aux mites', links: [
    { href: '/blog/mites-alimentaires-cuisine', label: 'Mites alimentaires dans la cuisine : d’où viennent-elles ?' } ] },
  '/services/deratisation': { title: 'Avant de choisir une entreprise', links: [
    { href: '/blog/arnaques-deratisation-nuisibles', label: 'Arnaque dératisation : les 8 pièges à éviter' } ] },
}

// Pages écologiques (13/11/2026, maillage demandé par l'utilisateur) : chaque service qui a une méthode sans biocide
// renvoie vers la page centrale « Écologique » et, s'il existe, vers sa propre page écologique.
const HUB_ECO = { href: '/services/traitements-sans-produit-chimique', label: 'Tous nos traitements écologiques, sans produit chimique' }
const CANIN = { href: '/blog/detection-canine-punaises-de-lit', label: 'Détection canine des punaises de lit : fiabilité réelle et limites' }
const ECO: Record<string, Bloc> = {
  '/services/punaises-de-lit': { title: 'Version écologique, sans insecticide', links: [
    { href: '/services/cryogenie-punaises-de-lit', label: 'Punaises de lit : traitement écologique par cryogénie à −78 °C' }, HUB_ECO, CANIN ] },
  '/services/cryogenie-punaises-de-lit': { title: 'Localiser les punaises sans produit', links: [ CANIN, HUB_ECO ] },
  '/services/deratisation': { title: 'Version écologique, sans raticide', links: [
    { href: '/services/deratisation-ecologique', label: 'Dératisation écologique : pièges sans poison et accès rebouchés' }, HUB_ECO ] },
  '/services/acariens': { title: 'Traiter sans produit', links: [ HUB_ECO ] },
  '/services/chenilles-processionnaires': { title: 'Traiter sans produit', links: [ HUB_ECO ] },
  '/services/pigeons': { title: 'Traiter sans produit', links: [ HUB_ECO ] },
}

export function maillageService(path: string): Bloc[] {
  const s = SERVICES.find((x) => x.path === path)
  if (!s) return []
  const blocs: Bloc[] = []
  // 26/12/2026 : pigeons, aucune page département pour l'instant (à rouvrir quand elles existeront)
  if (s.base && s.base !== '/depigeonnage') blocs.push({ title: `${s.nom} par département`, links: DEPS.filter(([d]) => s.base !== '/mites' || DEPS_MITES.some((x) => x === d)).map(([d, n]) => ({ href: `${s.base}/${d}`, label: `${s.nom} : ${n}` })) })
  const articles = ARTICLES.filter((a) => s.themes.includes(a.category)).sort((a, b) => b.date.localeCompare(a.date))
  if (articles.length) blocs.push({ title: `Tous nos articles : ${s.nom.toLowerCase()}`, links: articles.map((a) => ({ href: `/blog/${a.slug}`, label: a.seoTitle })) })
  if (VOISINS[path]) blocs.push(VOISINS[path])
  if (ECO[path]) blocs.push(ECO[path])
  return blocs
}
