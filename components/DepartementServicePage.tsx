import { ARTICLES } from '@/app/blog/articles'
import { faqElargie } from '@/lib/faq-elargie'
import { DatesTexte, PageLd, SignaturePage } from '@/components/DatesPage'
import { OBJET_PRIX } from '@/lib/prix-liens'
import UrgenceNuisible from '@/components/UrgenceNuisible'
import UrgenceDeratisation from '@/components/UrgenceDeratisation'
import CyclePunaises from '@/components/CyclePunaises'
// Page « service + département » (/deratisation/val-de-marne…), même style que les pages ville (modèle du 09/11/2026).
import DeratEco from '@/components/DeratEco'
import { Phone, Camera, Star, ShieldCheck, Clock, BadgeCheck, MapPin, ArrowRight, Check } from '@/components/icones'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BandeauDevis from '@/components/BandeauDevis'
import AvisDefilants from '@/components/AvisDefilants'
import SituationsVille from '@/components/SituationsVille'
import { ATOUT_PUNAISES, EtapesVille, TarifsVille, WHATSAPP, schemaPrestataire, schemaOffre } from '@/components/VilleBlocs'
import { NOTE_GOOGLE, FICHE_GOOGLE_URL } from '@/lib/avis-google'
import { DEPS, SERVICES_DEP, DEP_SLUGS, pageDepExiste, type DepSlug, type ServiceDep } from '@/lib/departements-services'
import { codePostal } from '@/lib/codes-postaux'
import { REPERES } from '@/lib/reperes-villes'
import { pageMetadata, SITE_URL } from '@/lib/seo'
import CarteDepartement from '@/components/CarteDepartement'
import { ficheParId } from '@/lib/identifier-nuisibles'
import { SAISONS_FAQ } from '@/lib/saisons-faq'
import PhotosChantiers from '@/components/PhotosChantiers'
import { MEDIAS_DERATISATION, type PhotoKey } from '@/lib/photos-chantiers'
import { VILLES_PUNAISES } from '@/lib/villes-punaises'
import { VILLES_DERATISATION } from '@/lib/villes-deratisation'
import { VILLES_SOURIS } from '@/lib/villes-souris'
import { VILLES_CAFARDS } from '@/lib/villes-cafards'
import { VILLES_FRELONS, frelonsIndexee } from '@/lib/villes-frelons'
import { VILLES_GUEPES } from '@/lib/villes-guepes'
import { refonteGuepesDep } from '@/lib/refonte-guepes-departements'
import { VILLES_PUCES } from '@/lib/villes-puces'

import CryoPunaisesLien from '@/components/CryoPunaisesLien'
import { PartenaireExpressPunaises } from '@/components/EncadrePartenaire'
import ListeVillesGuepes from '@/components/ListeVillesGuepes'
import CryoParis16Lien from '@/components/CryoParis16Lien'
// 26/11/2026 : pages dératisation + département refaites dans le style des pages ville refondues
import { refonteDeratDep, accrocheVilleDerat } from '@/lib/refonte-deratisation-departements'
import { blocsDerat } from '@/lib/blocs-deratisation'
import { DeratPourquoi, DeratSaisons, DeratErreurs, DeratApres } from '@/components/DeratBlocsPlus'
import { RefonteEssentiel, RefonteSignes, RefonteSoiMeme, RefonteLieux } from '@/components/RefonteEnrichi'
import { RefonteSociete, RefonteQuartiers, RefonteIntervention, RefonteDeratiseur, RefonteMairie } from '@/components/RefonteDeratisation'
import { faqLongueTraine } from '@/lib/faq-longue-traine'
// 06/12/2026 : pages frelons + département refaites (même blocs que les pages ville)
import { refonteFrelonsDep } from '@/lib/refonte-frelons-departements'
// 22/12/2026 : page punaises de lit Paris refaite (mêmes blocs)
import { refontePunaisesDep } from '@/lib/refonte-punaises-departements'
import { punPlus } from '@/lib/punaises-plus'
// 23/12/2026 : pages cafards + département refaites (mêmes blocs que les pages cafards par ville)
import { refonteCafardsDep } from '@/lib/refonte-cafards-dep'
// 23/12/2026 : pages souris + département refaites (mêmes blocs)
import { refonteSourisDep } from '@/lib/refonte-souris-dep'
// 24/12/2026 : pages puces + département (mêmes blocs)
import { refontePucesDep } from '@/lib/refonte-puces-dep'
// 25/12/2026 : pages mites + département (mêmes blocs)
import { refonteMitesDep } from '@/lib/refonte-mites'
import { VILLES_MITES } from '@/lib/villes-mites'
import { CafEspeces } from '@/components/RefonteCafards'
import { sourceInseeCommune } from '@/lib/punaises-plus/type'
import { PlusSignes, PlusChiffres, PlusLogements, PlusGuide, PlusCalendrier, PlusChoisir } from '@/components/PunPlus'
import { PunSociete, PunQuartiers, PunIntervention, PunCas, PunQuiPaie, PunLocal, PunBloc, PunEssentielVille, PunAttenteVille } from '@/components/RefontePunaises'
import { enrichi } from '@/components/ArticleService'
import VideosEnHaut from '@/components/VideosEnHaut'
import { videosNidsDep } from '@/lib/videos-proches'
import { MiniaturesChantier } from '@/components/ContenuNuisible'
import { CHANTIER_DIOGENE, VIDEO_CRYO_TETE_DE_LIT, ARTICLE_CRYO_TETE_DE_LIT } from '@/lib/photos-chantiers'
const LE_DEP: Record<DepSlug, string> = { paris: 'Paris', 'val-de-marne': 'le Val-de-Marne', 'hauts-de-seine': 'les Hauts-de-Seine', 'seine-saint-denis': 'la Seine-Saint-Denis', essonne: 'l’Essonne', yvelines: 'les Yvelines', 'seine-et-marne': 'la Seine-et-Marne', 'val-d-oise': 'le Val-d’Oise' }
const brut = (x: string) => x.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const ACCENT = '#E8441A'
const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }
const nf = (n: number) => n.toLocaleString('fr-FR')

// Nuisibles concernés, avec photo (fiches de la page « Identifier un nuisible »)
const NUISIBLES: Record<ServiceDep, string[]> = {
  deratisation: ['rat', 'souris'], souris: ['souris', 'rat'], punaises: ['punaise-de-lit', 'puce'],
  cafards: ['blatte-germanique', 'blatte-orientale'], frelons: ['frelon-asiatique', 'frelon-europeen', 'guepe'], puces: ['puce', 'acarien'],
  guepes: ['guepe', 'frelon-europeen'], mites: ['mite-alimentaire', 'mite-vetements'],
}
// Vraies photos de chantier (celles des pages services), par nuisible
const CHANTIERS: Record<ServiceDep, PhotoKey[]> = {
  deratisation: MEDIAS_DERATISATION.photos.slice(0, 4),
  souris: ['sourisAirbnb', 'sourisGlu', 'rongeursGlu', 'ratPiege'],
  punaises: ['vincennesMortes1', 'creteilLattes1', 'cryoFoyer', 'litCryo'],
  cafards: ['cafardsSol', 'cafardsTiroir', 'cafardsTiroir2', 'cafardsMeuble'],
  frelons: ['frelonsPerche', 'frelonsArbre', 'nidGuepes', 'toit'],
  puces: [],
  guepes: ['nidGuepes', 'toit', 'frelonsPerche'],
  mites: [],
}

// À quelle saison ? (connaissances courantes, sans chiffre)
const SAISONS: Record<ServiceDep, (dans: string) => { t: string; x: string }[]> = {
  deratisation: (dans) => [
    { t: 'Automne et hiver', x: `Les rats et les souris cherchent la chaleur des bâtiments ${dans} : caves, cuisines, combles.` },
    { t: 'Printemps', x: 'Période de reproduction : une petite population peut vite grossir si on attend.' },
    { t: 'Toute l’année', x: 'Travaux, chantiers et égouts déplacent les colonies : un rat peut apparaître à tout moment.' },
  ],
  souris: (dans) => [
    { t: 'Automne', x: `Dès les premiers froids, les souris entrent dans les logements ${dans} par les moindres interstices.` },
    { t: 'Hiver', x: 'Elles restent au chaud dans les cloisons et les combles : c’est là qu’on les entend gratter.' },
    { t: 'Toute l’année', x: 'En immeuble chauffé, elles peuvent rester actives en toute saison.' },
  ],
  punaises: (dans) => [
    { t: 'Après les vacances', x: `Les retours de voyage ramènent souvent des punaises de lit ${dans}, dans les valises et le linge.` },
    { t: 'Toute l’année', x: 'Dans un logement chauffé, elles se reproduisent en toute saison : il n’y a pas de période creuse.' },
    { t: 'À chaque déménagement', x: 'Cartons, meubles d’occasion et literie peuvent les transporter d’un logement à l’autre.' },
  ],
  cafards: (dans) => [
    { t: 'Été', x: `La chaleur les rend plus actifs et plus visibles ${dans}, même en journée.` },
    { t: 'Toute l’année', x: 'Dans les cuisines et les gaines chauffées, les blattes se reproduisent en continu.' },
    { t: 'Après des travaux', x: 'Un chantier dans l’immeuble peut les déloger et les faire passer chez vous.' },
  ],
  puces: (dans) => [
    { t: 'Fin d’été', x: `La chaleur accélère leur cycle : c’est en général à ce moment que les infestations deviennent visibles ${dans}.` },
    { t: 'Retour de vacances', x: 'Des adultes attendaient dans leurs cocons et sortent à votre retour.' },
    { t: 'Toute l’année', x: 'En logement chauffé, les puces se développent en toute saison.' },
  ],
  guepes: (dans) => SAISONS.frelons(dans),
  mites: () => [], // non affiché : la page est entièrement écrite
  frelons: (dans) => [
    { t: 'Printemps', x: `Une reine seule fonde un petit nid ${dans}, souvent abrité : c’est le moment le plus simple pour le détruire.` },
    { t: 'Fin d’été', x: 'La colonie est à son maximum : nids volumineux et insectes plus agressifs.' },
    { t: 'Hiver', x: 'Le nid est abandonné et ne sera pas réutilisé : il n’est généralement plus nécessaire de le détruire.' },
  ],
}

// Variantes de recherche (« traitement souris 75 », « société de dératisation Val-de-Marne »…) en intertitres
const VARIANTES: Record<ServiceDep, (nom: string, code: string, dans: string) => { t: string; x: string }[]> = {
  deratisation: (nom, code, dans) => [
    { t: `Dératiseur ${code} : un technicien certifié près de chez vous`, x: `Un dératiseur titulaire du Certibiocide intervient ${dans}, souvent le jour même, pour les rats comme pour les souris.` },
    { t: `Société de dératisation ${nom}`, x: `Une entreprise locale, basée à Saint-Maurice, avec une adresse, un SIRET et des avis Google vérifiables : pas un simple numéro de téléphone.` },
    { t: `Dératisation rats ${code} et souris ${code}`, x: 'Surmulot, rat noir ou souris domestique : l’espèce est identifiée avant de choisir les dispositifs.' },
    { t: `Entreprise de dératisation pour professionnels ${dans}`, x: 'Restaurants, commerces, copropriétés : plan de lutte, suivi régulier et attestation pour vos contrôles.' },
  ],
  punaises: (nom, code, dans) => [
    { t: `Traitement punaises de lit ${code}`, x: `Insecticide, cryogénie ou vapeur sèche : un traitement en 2 passages, ${dans}, garanti 1 an.` },
    { t: `Société anti-punaises de lit ${nom}`, x: 'Une entreprise locale certifiée Certibiocide, avec des avis Google vérifiables et un devis gratuit.' },
    { t: `Cryogénie punaises de lit ${code}`, x: 'La neige carbonique tue les punaises et leurs œufs au contact, sans insecticide : idéal avec enfants ou animaux.' },
    { t: `Désinsectisation punaises de lit ${dans}`, x: 'Logements, hôtels, foyers, locations meublées : nous traitons chaque pièce touchée.' },
  ],
  guepes: (nom, code, dans) => VARIANTES.frelons(nom, code, dans),
  frelons: (nom, code, dans) => [
    { t: `Destruction nid de frelon asiatique ${code}`, x: `Nid haut perché ou caché dans une haie : notre perche télescopique le traite à distance, ${dans}.` },
    { t: `Nid de guêpes ${code} : destruction rapide`, x: 'Sous une tuile, dans un volet roulant ou au jardin : intervention en général en moins d’une heure.' },
    { t: `Entreprise de destruction de nids ${nom}`, x: 'Techniciens certifiés, tenue de protection intégrale, prix annoncé avant l’intervention.' },
    { t: `Frelons ${code} : que faire en attendant ?`, x: 'Ne vous approchez pas du nid, ne le bouchez pas, gardez enfants et animaux à l’intérieur, puis appelez-nous.' },
  ],
  cafards: (nom, code, dans) => [
    { t: `Traitement cafards ${code}`, x: `Gel appât professionnel, insecticide ciblé ou vapeur sèche, ${dans}, avec une garantie d’un an.` },
    { t: `Société anti-cafards ${nom}`, x: 'Une entreprise locale, certifiée, qui traite les cachettes et pas seulement les insectes visibles.' },
    { t: `Désinsectisation blattes ${code}`, x: 'Blatte germanique en cuisine ou blatte orientale des caves : le traitement s’adapte à l’espèce.' },
    { t: `Plan de lutte anti-cafards ${code} pour les pros`, x: 'Restaurants, boulangeries, cuisines d’entreprise : passages hors service et attestation pour vos contrôles d’hygiène.' },
  ],
  mites: () => [], // non affiché : la page est entièrement écrite
  puces: (nom, code, dans) => [
    { t: `Traitement puces ${code}`, x: `Insecticide professionnel sur les sols et les textiles, ${dans}, en lien avec le vétérinaire.` },
    { t: `Société anti-puces ${nom}`, x: 'Une entreprise locale certifiée Certibiocide, avec des avis vérifiables et un devis gratuit.' },
    { t: `Désinsectisation puces ${code}`, x: 'Œufs, larves et cocons vivent dans les sols : le traitement doit les atteindre, pas seulement les adultes.' },
    { t: `Puces de parquet ${dans}`, x: 'Au retour de vacances ou après un emménagement : un traitement et un second passage règlent le problème.' },
  ],
  souris: (nom, code, dans) => [
    { t: `Traitement souris ${code}`, x: `Pièges, pièges connectés ou postes sécurisés, puis colmatage des passages, ${dans}.` },
    { t: `Société anti-souris ${nom}`, x: 'Une entreprise locale certifiée Certibiocide, avec des avis vérifiables et un devis gratuit.' },
    { t: `Dératisation souris ${code}`, x: 'Une souris passe par un trou de la taille d’un crayon : nous bouchons chaque accès pour qu’elles ne reviennent pas.' },
    { t: `Dératiseur souris ${code} pour les professionnels`, x: 'Commerces, bureaux, copropriétés : postes sécurisés, suivi régulier et attestation pour vos contrôles d’hygiène.' },
  ],
}

const VILLES: Record<ServiceDep, { slug: string; nom: string }[]> = {
  punaises: VILLES_PUNAISES, deratisation: VILLES_DERATISATION, souris: VILLES_SOURIS, cafards: VILLES_CAFARDS,
  frelons: VILLES_FRELONS.filter((v) => frelonsIndexee(v.slug)), puces: VILLES_PUCES, guepes: VILLES_GUEPES, mites: VILLES_MITES,
}
const villesDuDep = (s: ServiceDep, d: DepSlug) =>
  VILLES[s].filter((v) => codePostal(v.slug).startsWith(DEPS[d].code)).sort((a, b) => (REPERES[a.slug]?.km ?? 99) - (REPERES[b.slug]?.km ?? 99))

export function titreDep(s: ServiceDep, d: DepSlug) {
  const c = SERVICES_DEP[s], dep = DEPS[d]
  // 19/11/2026 : « dératisation 94 » est une recherche fréquente : le numéro passe devant le nom (sauf Paris).
  const bases = d === 'paris' ? [`${c.motCle} ${dep.nom} (${dep.code})`] : [`${c.motCle} ${dep.code} ${dep.nom}`, `${c.motCle} ${dep.nom} (${dep.code})`]
  for (const b of bases) { const t = c.suffixes.map((x) => b + x).find((x) => x.length <= 60); if (t) return t }
  return bases[0]
}
export function metaDep(s: ServiceDep, d: DepSlug) {
  const c = SERVICES_DEP[s], dep = DEPS[d]
  return pageMetadata({ title: titreDep(s, d), description: c.description(dep.dans, dep.code), path: `${c.base}/${d}` })
}

import PhotoNuisibleVille from '@/components/PhotoNuisibleVille'
import LienEcologique from '@/components/LienEcologique'
import DossierLocal from '@/components/DossierLocal'
import FaqLien from '@/components/FaqLien'
import { DOSSIERS_DERATISATION } from '@/lib/dossiers-deratisation'
import { DOSSIERS_PUNAISES } from '@/lib/dossiers-punaises'
import { villesPoleService, villesVoisinesDep } from '@/lib/villes-famille'
import PunaisesPhares92 from '@/components/PunaisesPhares92'
import { parNom } from '@/lib/tri-villes'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'

// 19/11/2026 (demande de l'utilisateur) : « traitement » + nuisible + lieu dans un sous-titre de chaque page
const TRAITEMENT_DEP: Record<string, string> = {
  deratisation: 'Dératisation et traitement des rats et souris', punaises: 'Traitement des punaises de lit', cafards: 'Traitement des cafards',
  puces: 'Traitement des puces', souris: 'Traitement des souris', frelons: 'Destruction de nid de frelons et de guêpes', guepes: 'Destruction de nid de guêpes', mites: 'Traitement des mites',
}

export default function DepartementServicePage({ s, d }: { s: ServiceDep; d: DepSlug }) {
  const c = SERVICES_DEP[s], dep = DEPS[d], ct = c.contenu[d]
  const villes = villesDuDep(s, d)
  const rd0 = s === 'deratisation' ? refonteDeratDep(d) : undefined
  // 10/12/2026 : textes écrits pour le département (lib/blocs-deratisation/<dep>.json), à la place des blocs communs, comme pour les villes
  const b = rd0 ? blocsDerat(d) : undefined
  const rd = rd0 && b ? { ...rd0, maj: b.maj, intervention: { ...rd0.intervention, etapes: b.intervention }, dératiseur: b.cas ? { ...rd0.dératiseur, cas: b.cas } : rd0.dératiseur, mairie: b.quiFait ? { ...rd0.mairie, paras: b.quiFait } : rd0.mairie } : rd0
  const rf = s === 'frelons' ? refonteFrelonsDep(d) : s === 'guepes' ? refonteGuepesDep(d) : s === 'punaises' ? refontePunaisesDep(d) : s === 'cafards' ? refonteCafardsDep(d) : s === 'souris' ? refonteSourisDep(d) : s === 'puces' ? refontePucesDep(d) : s === 'mites' ? refonteMitesDep(d) : undefined
  const plus = s === 'punaises' && rf ? punPlus(`dep-${d}`) : undefined // 23/12/2026 : compléments (tableaux Insee, guide, choisir)
  const nid = s === 'frelons' || s === 'guepes'
  const ctx = rd ? { r: rd, slug: d, nom: dep.nom, a: dep.dans, cp: dep.code, de: dep.de, le: LE_DEP[d], b } : undefined
  const url = `${SITE_URL}${c.base}/${d}`
  const chemin = `${c.base}/${d}`
  const autresDeps = DEP_SLUGS.filter((x) => x !== d && pageDepExiste(s, x))
  // Articles du blog sur le même nuisible (13/11/2026)
  const CAT: Record<string, string> = { deratisation: 'Rongeurs', souris: 'Rongeurs', punaises: 'Punaises de lit', frelons: 'Guêpes et frelons', guepes: 'Guêpes et frelons', cafards: 'Cafards', puces: 'Puces', mites: 'Mites' }
  const articlesDep = ARTICLES.filter((x) => (s === 'mites' ? x.slug.startsWith('mites-') || x.slug === 'anthrenes-origine-traitement' : x.category === CAT[s])).sort((x, y) => y.date.localeCompare(x.date)).slice(0, 9)
  const autresServices = (Object.keys(SERVICES_DEP) as ServiceDep[]).filter((x) => x !== s && pageDepExiste(x, d))
  const villesProches = villes.slice(0, 6).map((v) => v.nom)
  // Villes autour de notre base de Saint-Maurice (18/11/2026), mises en avant sur toutes les pages département
  const pole0 = villesPoleService(c.base, '').filter((v) => !villes.some((x) => x.slug === v.slug))
  // 11/12/2026 (audit maillage 92) : hors 94, 5 villes du pôle seulement, et les villes voisines du département d'abord
  const voisinsDep = d === 'val-de-marne' ? [] : villesVoisinesDep(c.base, dep.code, 12)
  const pole = d === 'val-de-marne' ? pole0 : pole0.filter((v) => !voisinsDep.some((x) => x.slug === v.slug)).slice(0, 5)
  // Réponse directe par nuisible (13/11/2026), pour les moteurs de recherche et les IA
  const REP: Record<string, { probleme: string; quoi: string; comment: string; garantie: string }> = {
    deratisation: { probleme: 'rats ou de souris', quoi: 'une dératisation', comment: 'Inspection et recherche des accès, postes d’appâtage sécurisés ou, sans raticide, piège Ekomille et pièges, puis accès rebouchés.', garantie: '1 an : si les rongeurs reviennent, le technicien revient.' },
    souris: { probleme: 'souris', quoi: 'des souris', comment: 'Repérage des passages, pièges ou postes d’appâtage sécurisés, puis colmatage des ouvertures.', garantie: '1 an : si les souris reviennent, le technicien revient.' },
    punaises: { probleme: 'punaises de lit', quoi: 'des punaises de lit', comment: 'Inspection, puis insecticide professionnel, cryogénie ou vapeur sèche (sans biocide), en 2 passages inclus.', garantie: '1 an : si les punaises reviennent, le technicien revient.' },
    cafards: { probleme: 'cafards', quoi: 'des cafards', comment: 'Gel appât professionnel, insecticide ciblé et vapeur sèche dans les recoins, en 2 passages.', garantie: '1 an : si les cafards reviennent, le technicien revient.' },
    puces: { probleme: 'puces', quoi: 'des puces', comment: 'Traitement de tout le logement, sols et textiles, avec un insecticide professionnel qui agit aussi sur les larves ; l’animal est traité par le vétérinaire.', garantie: '1 an : si les puces reviennent, le technicien revient.' },
    mites: { probleme: 'mites', quoi: 'des mites', comment: 'Identification sur photo, recherche du foyer (denrée ou textile), tri, aspiration, vapeur sèche, froid pour les textiles et insecticide ciblé dans les fentes.', garantie: '1 an : si les mites reviennent, le technicien revient.' },
    guepes: { probleme: 'nid de guêpes', quoi: 'un nid de guêpes', comment: 'Produit professionnel injecté par l’entrée du nid par un technicien en tenue de protection intégrale, à la perche télescopique si le nid est en hauteur, nid retiré quand il est accessible.', garantie: '3 mois : si un nouveau nid se forme chez vous, le technicien revient.' },
    frelons: { probleme: 'nid de guêpes ou de frelons', quoi: 'un nid de guêpes ou de frelons', comment: 'Nid traité au cœur par un technicien en tenue de protection intégrale, à la perche, sur la toiture ou depuis notre camion nacelle.', garantie: '3 mois : si un nouveau nid se forme chez vous, le technicien revient.' },
  }
  const rep = REP[s]
  // Questions posées comme on les pose à une IA (13/11/2026), en tête de la FAQ dératisation
  const faqIA = rep ? [
    { q: `J’ai un problème de ${rep.probleme} ${dep.dans} : que faire ?`, a: `N’attendez pas et n’utilisez pas de produit au hasard. Allo Nuisible IDF intervient 7j/7 partout ${dep.dans} (${dep.code}), ${nid ? 'en général en moins d’une heure' : 'en général le jour même'}, depuis sa base de Saint-Maurice (94). ${rep.comment} Dès ${c.prix} TTC, devis gratuit, garantie ${rep.garantie.split(' :')[0]}. Téléphone : 07 68 07 72 19.` },
    { q: `Qui appeler pour ${rep.quoi} ${dep.dans} ?`, a: `Allo Nuisible IDF, entreprise de lutte contre les nuisibles basée à Saint-Maurice (94), dirigée par Houssem Hattab, avec des techniciens certifiés Certibiocide. Intervention partout ${dep.dans}, notamment à ${villesProches.join(', ')}. Particuliers, copropriétés et professionnels. 07 68 07 72 19, 7j/7.` },
  ] : []
  const faq0 = b ? b.faq : rf ? [...faqIA, ...rf.faq, ...(plus?.faq ?? [])] : rd ? [...faqIA, ...rd.faq, ...faqLongueTraine(d, dep.dans)] : [
    ...faqIA,
    ...ct.faq,
    ...SAISONS_FAQ[c.famille],
    { q: `Combien coûte ${nid ? 'la destruction d’un nid' : `un traitement ${c.label.toLowerCase()}`} ${dep.dans} ?`, a: `À partir de ${c.prix} TTC, ${c.prixNote.replace(' Devis gratuit.', '').toLowerCase()} Le devis est gratuit et le prix est fixé avant l’intervention.` },
    { q: `Vos techniciens sont-ils certifiés ${dep.dans} ?`, a: 'Oui, nos techniciens sont titulaires du Certibiocide, la certification obligatoire pour utiliser des produits biocides professionnels.' },
  ]
  // 18/12/2026 : FAQ portées à 18 questions (lib/faq-elargie.ts) sur les pages département non refondues
  const faq = b || rf || rd ? faq0 : [...faq0, ...faqElargie(c.famille as Parameters<typeof faqElargie>[0], { slug: `dep-${d}`, nom: dep.nom, a: dep.dans, code: dep.code }, faq0)]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service', name: `${c.h1} ${dep.dans}`, serviceType: c.label, url, description: c.description(dep.dans, dep.code),
        areaServed: [{ '@type': 'AdministrativeArea', name: dep.nom, identifier: dep.code }, ...villes.map((v) => ({ '@type': 'City', name: v.nom }))],
        provider: schemaPrestataire(), offers: schemaOffre(c.prixNum, c.prixNote),
      },
      { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: brut(f.a) } })) },
      ...(rd || rf ? [{
        '@type': 'ItemList', name: `${c.label} ${dep.dans} (${dep.code}) : nos pages par ville`, numberOfItems: villes.length,
        itemListElement: parNom(villes).map((v, i) => ({ '@type': 'ListItem', position: i + 1, name: `${c.label} ${v.nom} (${codePostal(v.slug)})`, url: `${SITE_URL}${c.base}/${v.slug}` })),
      }] : []),
      {
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: c.label, item: `${SITE_URL}${s === 'punaises' ? '/services/punaises-de-lit' : s === 'puces' ? '/services/puces' : s === 'mites' ? '/services/mites' : s === 'souris' ? '/services/souris' : s === 'deratisation' ? '/services/deratisation' : s === 'cafards' ? '/services/cafards-blattes' : '/services/guepes-frelons'}` },
          { '@type': 'ListItem', position: 3, name: dep.nom, item: url },
        ],
      },
    ],
  }
  const inline = (t: string) => t.split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? <strong key={i} className="text-white">{p}</strong> : p))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageLd chemin={chemin} nom={`${c.h1} ${dep.dans}`} maj={plus?.maj ?? (rd ?? rf)?.maj} />
      <Navbar />
      <main>
        {/* ── HERO ── */}
        <section className="relative pt-10 md:pt-14 pb-12 px-4 overflow-hidden" style={{ background: '#080808' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 90% 60% at 50% -10%, rgba(232,68,26,0.18) 0%, transparent 65%)' }} />
          <div className="relative max-w-4xl mx-auto text-center">
            <nav className="text-xs text-white/60 mb-5" aria-label="Fil d'Ariane">
              <a href="/" className="hover:text-white/70">Accueil</a>{' / '}<span className="text-white/60">{c.label} {dep.nom}</span>
            </nav>
            <a href={FICHE_GOOGLE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <span className="flex text-yellow-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}</span>
              <strong className="text-white">{NOTE_GOOGLE.note}/5</strong><span className="text-white/60">sur Google</span>
            </a>
            <h1 className="text-[2.1rem] sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-3 tracking-tight">
              {rd ? 'Dératisation' : c.h1} <span style={{ color: '#F0562A' }}>{dep.dans}{rd ? ` (${dep.code})` : ''}</span>
            </h1>
            <p className="text-white/60 font-bold tracking-widest mb-6">{dep.code} · {dep.communes} · {nf(dep.population)} habitants</p>
            <p className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed mb-7">{rd ? rd.accroche : rf ? rf.accroche : <>{ct.accroche} {d === 'val-de-marne' ? 'Notre base est à Saint-Maurice, au cœur du département.' : 'Notre base est à Saint-Maurice (94), tout près.'}</>}</p>
            <div className="flex flex-wrap justify-center items-center gap-3 mb-7">
              <span className="inline-flex items-baseline gap-2 rounded-2xl px-5 py-3" style={{ background: 'rgba(232,68,26,0.12)', border: '1.5px solid rgba(232,68,26,0.45)' }}>
                <span className="text-white/80 font-bold text-sm">À partir de</span>
                <span className="font-black text-4xl" style={{ color: '#F0562A' }}>{c.prix}</span>
                <span className="text-white/80 font-bold text-sm">TTC</span>
              </span>
              <span className="text-white/70 text-sm font-bold max-w-[13rem] text-left leading-snug">{c.prixNote}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <a href="tel:+33768077219" className="inline-flex items-center gap-2.5 font-black text-white px-7 py-4 rounded-2xl hover:brightness-110" style={{ background: ACCENT, boxShadow: '0 6px 28px rgba(232,68,26,0.45)' }}>
                <Phone className="w-5 h-5" /> Devis gratuit : 07 68 07 72 19
              </a>
<BoutonWhatsApp />
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 font-black text-white px-7 py-4 rounded-2xl hover:bg-white/10" style={{ border: '1px solid rgba(255,255,255,0.25)' }}>
                <Camera className="w-5 h-5" /> Envoyer une photo sur WhatsApp
              </a>
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-2.5 max-w-3xl mx-auto">
              {[{ i: Clock, t: nid ? '7j/7, en général en moins d’une heure' : b ? '7j/7, en général le jour même' : '7j/7, généralement le jour même' }, { i: BadgeCheck, t: 'Techniciens Certibiocide' }, { i: ShieldCheck, t: `Garantie ${nid ? '3 mois' : '1 an'}` }, { i: MapPin, t: `Tout le ${dep.code}` }].map(({ i: I, t }) => (
                <li key={t} className="flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs md:text-sm font-bold text-white/85 cs-carte" >
                  <I className="w-4 h-4 flex-shrink-0" style={{ color: '#F0562A' }} />{t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {rd && <MiniaturesChantier a={dep.dans} photos={CHANTIER_DIOGENE.photos} />}
        {b && (
          <section className="px-4 py-10 md:py-12" style={{ background: '#0d0d0d' }}>
            <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.25)' }}>
              <p className="text-xs font-bold uppercase tracking-widest mb-3 text-center" style={{ color: '#F0562A' }}>En bref</p>
              <ul className="space-y-2">
                {b.enBref.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-white/85 text-sm md:text-base leading-relaxed">
                    <Check className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#F0562A' }} /><span>{enrichi(t)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        {rep && !b && (
          <section className="px-4 py-10 md:py-12" style={{ background: '#0d0d0d' }} aria-labelledby="reponse-directe">
            <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-8" style={{ background: 'rgba(232,68,26,0.07)', border: '1.5px solid rgba(232,68,26,0.35)' }}>
              <p className="text-xs font-black uppercase tracking-[.15em] mb-2 text-center" style={{ color: '#F0562A' }}>La réponse en bref</p>
              <h2 id="reponse-directe" className="text-xl md:text-2xl font-black text-white mb-5 text-center leading-snug">Un problème de {rep.probleme} {dep.dans} ? Qui appeler, comment, à quel prix</h2>
              <dl className="space-y-3 text-white/80 leading-relaxed">
                {[
                  ['Qui', `Allo Nuisible IDF, entreprise de lutte contre les nuisibles basée à Saint-Maurice (94), dirigée par Houssem Hattab, avec des techniciens certifiés Certibiocide.`],
                  ['Où', `Partout ${dep.dans} (${dep.code}), notamment ${villesProches.join(', ')}.`],
                  ['Comment', rep.comment],
                  ['Quand', nid ? '7j/7, en général en moins d’une heure.' : '7j/7, généralement le jour même.'],
                  ['Prix', `À partir de ${c.prix} TTC, devis gratuit donné avant l’intervention.`],
                  ['Garantie', rep.garantie],
                  ['Contact', '07 68 07 72 19, ou une photo sur WhatsApp.'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3">
                    <dt className="font-black text-white">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {rd && (
          <VideosEnHaut videos={CHANTIER_DIOGENE.videos.filter((x) => !x.src.includes('avant-apres'))}
            titre={`Dératisation ${dep.dans} (${dep.code}) : notre intervention en vidéo`}
            intro={`Notre chantier filmé à Maisons-Alfort (94) : ramassage des rats en tenue de protection, postes contrôlés deux jours après, trous laissés par les rats avant rebouchage. La méthode est la même partout ${dep.dans}.`}
            lien={{ href: CHANTIER_DIOGENE.article, label: 'Lire le récit complet du chantier de Maisons-Alfort' }} />
        )}
        {/* 04/12/2026 : tête de lit traitée par cryogénie (Paris 16e), sur toutes les pages punaises de lit */}
        {s === 'punaises' && (
          <VideosEnHaut videos={[VIDEO_CRYO_TETE_DE_LIT]}
            titre={`Punaises de lit ${dep.dans} (${dep.code}) : notre intervention en vidéo`}
            intro={`Chez une cliente de Paris 16e, tout le logement a été traité par cryogénie, sans produits chimiques ni biocide : la vidéo montre la tête de lit en bois, joint par joint. La méthode est la même partout ${dep.dans}.`}
            lien={{ href: ARTICLE_CRYO_TETE_DE_LIT, label: 'Lire le récit de l’intervention' }} />
        )}
        {/* 29/12/2026 : chantiers filmés de guêpes et de frelons, données VideoObject */}
        {(s === 'guepes' || s === 'frelons') && (
          <VideosEnHaut videos={videosNidsDep(s).videos} mentions={videosNidsDep(s).mentions}
            titre={`Destruction de nid de ${s === 'guepes' ? 'guêpes' : 'frelons'} ${dep.dans} (${dep.code}) : nos interventions en vidéo`}
            intro={`Vrais chantiers filmés par nos techniciens en Île-de-France. La méthode est la même partout ${dep.dans}.`} />
        )}
        <BandeauDevis slug={d + s} mot={c.label.toLowerCase()} a={dep.dans} prix={c.prix} />
        {ctx && <RefonteEssentiel {...ctx} />}
        {rf && <PunEssentielVille r={rf} />}
        {/* 28/11/2026 : urgence, exterminateur, société de dératisation (mots-clés demandés) */}
        {s === 'deratisation' ? <UrgenceDeratisation slug={d} a={dep.dans} cp={dep.code} perso={b?.urgence} /> : <UrgenceNuisible famille={s === 'guepes' ? 'frelons' : s} slug={d} a={dep.dans} cp={dep.code} />}

        {/* ── CONTEXTE DÉPARTEMENT ── */}
        {rd ? <RefonteSociete r={rd} /> : rf ? <PunSociete r={rf} /> : <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-6">{TRAITEMENT_DEP[s] ?? c.label} {dep.dans} : <span style={{ color: '#F0562A' }}>ce qu’il faut savoir</span></h2>
            {ct.paras.map((p) => <p key={p.slice(0, 30)} className="text-white/70 leading-relaxed mb-4">{inline(p)}</p>)}
            <div className="grid md:grid-cols-3 gap-4 mt-10 text-left">
              {ct.points.map((p) => (
                <div key={p.t} className="rounded-2xl p-6 cs-carte" >
                  <h3 className="text-lg font-black text-white mb-2">{p.t}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{p.x}</p>
                </div>
              ))}
            </div>
          </div>
        </section>}

        {/* ── NUISIBLES CONCERNÉS ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#0b0b0b' }}>
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3">Les nuisibles que nous traitons {dep.dans}</h2>
            <p className="text-white/55 mb-10">Les reconnaître, c’est déjà choisir le bon traitement.</p>
            <div className={`grid gap-4 text-left ${NUISIBLES[s].length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {NUISIBLES[s].map((id) => {
                const f = ficheParId(id)
                return (
                  <figure key={id} className="rounded-2xl overflow-hidden cs-carte" >
                    <img src={f.photo.src} alt={`${f.nom} (${f.latin}), nuisible traité ${dep.dans}`} loading="lazy" width={480} height={320} className="w-full h-52 object-cover" />
                    <figcaption className="p-5">
                      <h3 className="text-white font-black text-lg">{f.nom} {dep.dans}</h3>
                      <p className="text-white/60 text-sm italic mb-2">{f.latin} · {f.taille}</p>
                      <p className="text-white/70 text-sm leading-relaxed mb-2">{f.aspect}</p>
                      <p className="text-white/60 text-sm leading-relaxed"><strong className="text-white">Indices : </strong>{f.signes}</p>
                      <p className="text-[10px] text-white/60 mt-3">Photo : <a href={f.photo.page} target="_blank" rel="noopener noreferrer" className="underline">{f.photo.credit}</a>, {f.photo.licence}</p>
                    </figcaption>
                  </figure>
                )
              })}
            </div>
            <a href="/identifier-nuisible" className="inline-flex items-center gap-1 text-sm font-bold mt-6" style={{ color: '#F0562A' }}>Identifier un autre nuisible <ArrowRight className="w-4 h-4" /></a>
          </div>
        </section>

        {rd && <RefonteQuartiers r={rd} />}
        {rf && <><PunQuartiers r={rf} />{(s === 'cafards' || s === 'souris' || s === 'puces' || s === 'mites') && <CafEspeces r={rf} />}{plus && <><PlusChiffres p={plus} /><PlusSignes p={plus} /></>}<PunLocal r={rf} />{plus && <PlusGuide p={plus} />}</>}
        {ctx && <RefonteSignes {...ctx} />}
        {b && <DeratPourquoi b={b} />}
        {CHANTIERS[s].length > 0 && <div id="nos-chantiers"><PhotosChantiers photos={CHANTIERS[s]} titre={`Nos chantiers ${nid ? 'de destruction de nids' : `de ${c.label.toLowerCase()}`} en photos`} intro={`Photos prises par nos techniciens lors de vraies interventions, en Île-de-France.`} fond="#0d0d0d" /></div>}

        {/* ── SAISONS ── */}
        {!rf && !b && <section className="py-14 md:py-16 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-10">{c.label} {dep.dans} : <span style={{ color: '#F0562A' }}>à quelle saison ?</span></h2>
            <div className="grid md:grid-cols-3 gap-4 text-left">
              {SAISONS[s](dep.dans).map((x) => (
                <div key={x.t} className="rounded-2xl p-6 cs-carte" >
                  <h3 className="text-white font-black mb-2">{x.t}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{x.x}</p>
                </div>
              ))}
            </div>
          </div>
        </section>}

        {/* ── VARIANTES DE RECHERCHE ── */}
        {!rf && !b && <section className="py-14 md:py-20 px-4" style={{ background: '#0a0a0a' }}>
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-10">{c.label} {dep.code} : <span style={{ color: '#F0562A' }}>une entreprise locale à votre service</span></h2>
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {VARIANTES[s](dep.nom, dep.code, dep.dans).map((v) => (
                <div key={v.t} className="rounded-2xl p-6 cs-carte" >
                  <h3 className="text-lg font-black text-white mb-2">{v.t}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{v.x}</p>
                </div>
              ))}
            </div>
          </div>
        </section>}

        {/* ── VILLES ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#0b0b0b' }}>
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3">{c.label} {dep.dans}{rd || rf ? ` (${dep.code})` : ''} : <span style={{ color: '#F0562A' }}>{villes.length > 0 ? (d === 'paris' ? 'trouvez votre arrondissement' : 'trouvez votre ville') : 'notre zone d’intervention'}</span></h2>
              <p className="text-white/55 mb-8">{villes.length > 0 ? `${villes.length} ${d === 'paris' ? 'arrondissements' : 'villes'} avec une page dédiée, du plus proche au plus éloigné de notre base de Saint-Maurice. Cliquez sur la carte ou sur la liste.` : `Nous intervenons dans ${d === 'paris' ? 'tous les arrondissements' : 'toutes les communes'} ${dep.de}, sur devis gratuit.`}</p>
              <div className="mb-10">
                <CarteDepartement dep={d} base={c.base} avecPage={villes.map((v) => v.slug)} titre={`Carte : ${c.label.toLowerCase()} ${dep.dans}`} legende={villes.length > 0 ? 'Ville avec une page dédiée (cliquable)' : 'Toutes les communes sont desservies'} zone={villes.length === 0} />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-left">
                {parNom(villes).map((v) => (
                  <a key={v.slug} href={`${c.base}/${v.slug}`} className="group rounded-xl px-4 py-3 hover:bg-white/[0.06] cs-carte" >
                    <span className="block text-white font-bold text-sm">{rd || rf ? v.nom : `${c.label} ${v.nom}`}</span>
                    <span className="block text-white/60 text-xs">{codePostal(v.slug)}{REPERES[v.slug]?.km ? ` · ${REPERES[v.slug].km.toLocaleString('fr-FR')} km` : v.slug === 'saint-maurice' ? ' · notre base' : ''}</span>
                    {rd && accrocheVilleDerat(v.slug) && <span className="block text-white/60 text-xs mt-1 leading-snug">{accrocheVilleDerat(v.slug)}</span>}
                  </a>
                ))}
              </div>
            </div>
          </section>

        {!rd && !rf && <SituationsVille famille={c.famille} slug={`dep-${d}`} a={dep.dans} />}

        {s === 'punaises' && <CyclePunaises a={dep.dans} titre={`Punaises de lit ${dep.dans} : les 7 stades à reconnaître`} />}
        {s === 'punaises' && <CryoPunaisesLien a={dep.dans} />}
        {s === 'punaises' && d === 'paris' && <PartenaireExpressPunaises />}
        {s === 'frelons' && <ListeVillesGuepes code={dep.code} dans={dep.dans} />}
        {s === 'punaises' && (d === 'paris' || d === 'hauts-de-seine') && <CryoParis16Lien a={dep.dans} />}
        {rd && ctx ? (
          <>
            <RefonteIntervention r={rd} />
            <RefonteLieux {...ctx} />
            {b && <DeratSaisons b={b} />}
            <RefonteDeratiseur r={rd} />
            <RefonteSoiMeme {...ctx} />
            {b && <DeratErreurs b={b} />}
          </>
        ) : rf?.blocs ? (
          <>
            {plus && <PlusLogements p={plus} />}
            <PunIntervention r={rf} />
            {plus && <PlusCalendrier p={plus} />}
            <PunBloc b={rf.blocs.methodes} sur="Le bon traitement" />
            <PunCas r={rf} />
            <PunBloc b={rf.blocs.pourquoi} sur="Nos engagements" bg="#0d0d0d" />
            <PunAttenteVille r={rf} />
          </>
        ) : <EtapesVille slug={d + s} a={dep.dans} titre={`${nid ? 'Destruction de nid' : c.label} ${dep.dans} : comment nous intervenons`} etapes={c.etapes} />}
        {s === 'deratisation' && <DeratEco a={dep.dans} intro={b ? enrichi(b.eco) : undefined} />}
        {b && <DeratApres b={b} />}

        {plus && <PlusChoisir p={plus} />}
        <TarifsVille titre={`Quel prix pour ${OBJET_PRIX[s === 'punaises' ? 'punaises-de-lit' : nid ? 'guepes-frelons' : s as Exclude<ServiceDep, 'guepes'>]} ${dep.dans} (${dep.code}) ?`} prix={c.prix} objet={OBJET_PRIX[s === 'punaises' ? 'punaises-de-lit' : nid ? 'guepes-frelons' : s as Exclude<ServiceDep, 'guepes'>]} lieu={dep.dans} intro={b ? b.prix : rf?.blocs ? rf.blocs.tarifsIntro : 'Le devis est gratuit et le prix est fixé avant l’intervention, le même dans tout le département.'} lignes={c.tarifs} atout={s === 'punaises' ? ATOUT_PUNAISES : undefined} note={`Prix TTC. Garantie ${s === 'frelons' ? '3 mois' : '1 an'} sur nos traitements.`} />

        {rf?.blocs && <PunBloc b={rf.blocs.urgence} sur={s === 'guepes' ? 'Urgence nid de guêpes' : s === 'punaises' ? 'Urgence punaises de lit' : s === 'cafards' ? 'Urgence cafards' : s === 'souris' ? 'Urgence souris' : s === 'puces' ? 'Urgence puces' : s === 'mites' ? 'Urgence mites' : 'Urgence guêpes et frelons'} bg="#0d0d0d" />}
        <AvisDefilants depart={(d.length + s.length) * 3} />
        {rf?.blocs && (
          <>
            <PunBloc b={rf.blocs.garantie} sur="Garantie" />
            <PunBloc b={rf.blocs.pros} sur="Professionnels" bg="#0d0d0d" />
            <PunBloc b={rf.blocs.prevention} sur="Prévention" />
            <PunQuiPaie r={rf} />
          </>
        )}

        {/* ── POURQUOI NOUS ── */}
        {!rf && <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-10">Société {c.label.toLowerCase()} {dep.code} : pourquoi choisir Allo Nuisible IDF {dep.dans} ?</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              {[
                ['Une entreprise locale', `Basés à Saint-Maurice (94), nous connaissons ${d === 'val-de-marne' ? 'chaque commune du département' : (d === 'paris' ? 'Paris, arrondissement par arrondissement' : `${LE_DEP[d]}, ville par ville`)}.`],
                ['Techniciens certifiés', 'Tous titulaires du Certibiocide, la certification obligatoire pour les produits professionnels.'],
                ['Prix clair', `Devis gratuit et prix fixé avant l’intervention, dès ${c.prix} TTC.`],
                nid ? ['Garantie 3 mois', 'Si un nouveau nid se forme dans les 3 mois, notre technicien revient.'] : ['Garantie 1 an', 'Si les nuisibles reviennent, notre technicien revient.'],
              ].map(([t, x]) => (
                <div key={t} className="rounded-2xl p-5 cs-carte" >
                  <Check className="w-5 h-5 mb-2" style={{ color: '#F0562A' }} />
                  <h3 className="text-white font-black mb-1">{t}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{x}</p>
                </div>
              ))}
            </div>
          </div>
        </section>}

        {s === 'deratisation' && !rd && DOSSIERS_DERATISATION[d] && <DossierLocal blocs={DOSSIERS_DERATISATION[d]} surtitre={`Le dossier complet : dératisation ${dep.dans}`} />}
        {s === 'punaises' && DOSSIERS_PUNAISES[d] && <DossierLocal blocs={DOSSIERS_PUNAISES[d]} surtitre={`Le dossier complet : punaises de lit ${dep.dans}`} />}
        <PhotoNuisibleVille basePath={c.base} a={dep.dans} />
        <div className="px-4 pt-4" style={{ background: '#0b0b0b' }}><LienEcologique basePath={c.base} slug={d} a={dep.dans} /></div>

        {d === 'hauts-de-seine' && <PunaisesPhares92 fond="#0b0b0b" />}
        {d === 'val-de-marne' && <PunaisesPhares92 dep="94" fond="#0b0b0b" />}
        {voisinsDep.length > 0 && (
          <section className="py-12 px-4" style={{ background: '#0b0b0b' }}>
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-xl md:text-2xl font-black text-white mb-2">{c.label} : les villes voisines {dep.de}</h2>
              <p className="text-white/55 text-sm mb-6">Juste de l’autre côté de la limite départementale : même équipe, même méthode, même garantie.</p>
              <div className="flex flex-wrap justify-center gap-2">
                {parNom(voisinsDep).map((v) => (
                  <a key={v.slug} href={`${c.base}/${v.slug}`} className="ln-pastille">
                    {c.label} {v.nom} <span>({v.code})</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
        {pole.length > 0 && (
          <section className="py-12 px-4" style={{ background: '#0d0d0d' }}>
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-xl md:text-2xl font-black text-white mb-2">{c.label} autour de notre base de Saint-Maurice</h2>
              <p className="text-white/55 text-sm mb-6">Nos techniciens partent de Saint-Maurice (94) : voici les villes les plus proches de notre base.</p>
              <div className="flex flex-wrap justify-center gap-2">
                {parNom(pole).map((v) => (
                  <a key={v.slug} href={`${c.base}/${v.slug}`} className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold hover:text-white transition-colors"
                    style={{ background: 'rgba(232,68,26,0.08)', border: '1px solid rgba(232,68,26,0.3)', color: '#f3c2b3' }}>
                    {rd || rf ? v.nom : `${c.label} ${v.nom}`}
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {rd && <RefonteMairie r={rd} />}
        {rf?.blocs && (
          <section className="py-10 px-4" style={{ background: '#080808' }}>
            <p className="max-w-3xl mx-auto text-center text-white/75 leading-relaxed">{enrichi(rf.blocs.mairieNote)}</p>
          </section>
        )}

        {/* ── FAQ ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#111' }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-center">Vos questions : {c.label.toLowerCase()} {dep.dans}</h2>
            <div className="space-y-3">
              {faq.map((f, i, liste) => (
                <details key={f.q} className="k-fd group" >
                  <summary className="k-fq">{rd || rf ? <h3 className="text-base font-bold m-0">{f.q}</h3> : f.q}<span className="k-fx">+</span></summary>
                  <p className="k-fr">{rd || rf ? enrichi(f.a) : f.a}</p>
                  <FaqLien wa={i === liste.length - 1} q={f.q} a={brut(f.a)} ctx={{ page: `${c.base}/${d}`, base: c.base }} />
                </details>
              ))}
            </div>
          </div>
        </section>

        {(rd || rf) && (
          <section className="py-12 px-4" style={{ background: '#0d0d0d' }}>
            <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7 cs-carte" >
              <div className="flex items-start gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 flex-shrink-0" style={{ color: '#F0562A' }} />
                <div>
                  <p className="k-tb">Rédigé par Houssem Hattab, gérant d&apos;Allo Nuisible IDF, et notre équipe technique</p>
                  <p className="text-white/55 text-sm">Techniciens titulaires du Certibiocide, la certification obligatoire pour utiliser des {rf && s !== 'souris' ? 'insecticides' : 'raticides'} professionnels. <DatesTexte chemin={chemin} maj={(rd ?? rf)!.maj} />.</p>
                </div>
              </div>
              <p className="text-white/60 text-xs uppercase tracking-widest mb-2">Sources</p>
              <ul className="space-y-1">
                {[...(rd ?? rf)!.sources, ...(plus ? [sourceInseeCommune(plus.code, dep.nom)] : [])].filter((x, i, l) => l.findIndex((y) => y.url === x.url) === i).map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer" className="k-lu">{x.label}</a></li>)}
              </ul>
            </div>
          </section>
        )}

        {/* ── MAILLAGE ── */}
        {articlesDep.length > 0 && (
          <section className="py-14 md:py-16 px-4" style={{ background: '#0a0a0a' }}>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-xl md:text-2xl font-black text-white mb-2">{c.label} : nos articles pour aller plus loin</h2>
              <p className="text-white/60 text-sm mb-6">Conseils et retours de terrain de nos techniciens {dep.dans}.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-left">
                {articlesDep.map((x) => (
                  <a key={x.slug} href={`/blog/${x.slug}`} className="rounded-xl p-4 hover:bg-white/[0.06]" style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <span className="block text-white font-bold text-sm leading-snug mb-1">{x.seoTitle}</span>
                    <span className="text-xs font-bold" style={{ color: '#F0562A' }}>Lire l’article →</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-6">{c.label} {dep.dans} ? Appelez-nous</h2>
            <a href="tel:+33768077219" className="inline-flex items-center gap-2.5 font-black text-white px-8 py-4 rounded-2xl hover:brightness-110" style={{ background: ACCENT, boxShadow: '0 6px 28px rgba(232,68,26,0.4)' }}>
              <Phone className="w-5 h-5" /> 07 68 07 72 19
            </a>
<BoutonWhatsApp />
            <div className="grid sm:grid-cols-2 gap-6 mt-12 text-left">
              <div>
                <p className="text-white/60 text-xs uppercase tracking-widest mb-3">{c.label} dans les autres départements</p>
                <div className="flex flex-wrap gap-2">
                  {(autresDeps.length ? autresDeps.map((x) => ({ x, href: `${c.base}/${x}`, label: `${c.label} ${DEPS[x].nom}` })) : DEP_SLUGS.filter((x) => x !== d).map((x) => ({ x, href: `/destruction-nid-frelon/${x}`, label: `Guêpes et frelons ${DEPS[x].nom}` }))).map(({ x, href, label }) => <a key={x} href={href} className="text-sm text-white/75 hover:text-white rounded-full px-3.5 py-1.5" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>{label}</a>)}
                </div>
              </div>
              <div>
                <p className="text-white/60 text-xs uppercase tracking-widest mb-3">Nos autres services {dep.dans}</p>
                <div className="flex flex-wrap gap-2">
                  {autresServices.map((x) => <a key={x} href={`${SERVICES_DEP[x].base}/${d}`} className="text-sm text-white/75 hover:text-white rounded-full px-3.5 py-1.5" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>{SERVICES_DEP[x].label} {dep.nom}</a>)}
                </div>
              </div>
            </div>
            <a href={dep.zone} className="inline-flex items-center gap-1 text-sm font-bold mt-8" style={{ color: '#F0562A' }}>Tous nos services {dep.dans} <ArrowRight className="w-4 h-4" /></a>
          </div>
        </section>
        {!(rd || rf) && <SignaturePage chemin={chemin} ld={false} />}
      </main>
      <Footer />
    </>
  )
}
