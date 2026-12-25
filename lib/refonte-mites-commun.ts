// Sources, aides et photos communes aux pages « Mites à [ville] » (25/12/2026, demande de l'utilisateur : mites alimentaires
// ET mites des vêtements, dès 120 € TTC, toute la petite couronne, communes de grande couronne sauf les toutes petites).
// Même modèle que les pages puces refondues (type RefontePun). Une ville = un fichier lib/refonte-mites-villes/<slug>.ts.
import type { Source, PhotoVille } from '@/lib/refonte-deratisation'

export { W, geo, wiki, photoVille, LOI_89_CAF as LOI_89, CHARGES_F947 } from '@/lib/refonte-cafards-commun'
import { W } from '@/lib/refonte-cafards-commun'

// ── Sources communes ──
// Mites des vêtements : larves sur laine, soie, fourrure, plumes, feutre, cuir ; adultes qui ne mangent pas et fuient la lumière ;
// 40 à 50 œufs ; un mois à deux ans ; nids d'oiseaux ; ne pas pulvériser les vêtements ; cèdre rarement efficace.
export const UKY_609: Source = { label: 'Université du Kentucky, ENTFACT-609 : Clothes Moths (mites des vêtements)', url: 'https://entomology.ca.uky.edu/ef609' }
// Mites alimentaires : tuer les papillons ne règle rien, trouver et détruire les aliments infestés ; cycle dès 25 jours ;
// farines grossières, fruits secs, chocolat, croquettes, graines pour oiseaux ; −18 °C pendant 4 jours.
export const UKY_612: Source = { label: 'Université du Kentucky, ENTFACT-612 : Stored Product Pests in the Pantry (ravageurs du garde-manger)', url: 'https://entomology.ca.uky.edu/ef612' }
export const WIKI_TINEOLA: Source = { label: 'Wikipédia, Tineola bisselliella (mite des vêtements)', url: 'https://fr.wikipedia.org/wiki/Tineola_bisselliella' }
export const WIKI_PLODIA: Source = { label: 'Wikipédia, Plodia interpunctella (pyrale des fruits secs, mite alimentaire)', url: 'https://fr.wikipedia.org/wiki/Plodia_interpunctella' }
// 100 à 300 œufs, éclosion en 2 à 14 jours, cycle de 30 à 300 jours ; pièges à phéromones : mâles seulement.
export const WIKI_EN_PLODIA: Source = { label: 'Wikipédia (en anglais), Indianmeal moth (œufs, cycle, pièges)', url: 'https://en.wikipedia.org/wiki/Plodia_interpunctella' }
// Congélation des textiles : au moins 2 semaines entre −18 et −20 °C.
export const EH_FROID: Source = { label: 'English Heritage, congélation contre les insectes des collections', url: 'https://www.english-heritage.org.uk/siteassets/home/learn/conservation/collections-advice--guidance/freezing-guidelines-for-controlling-insect-pest-infestation.pdf' }
export const EH_MITES: Source = { label: 'English Heritage, prévention et lutte contre les mites des vêtements', url: 'https://www.english-heritage.org.uk/siteassets/home/learn/conservation/collections-advice--guidance/clothes-moth-prevention-and-control-guideline.pdf' }
export const WIKI_PDB: Source = { label: 'Wikipédia, Paradichlorobenzène (interdit comme biocide dans l’Union européenne depuis 2008)', url: 'https://fr.wikipedia.org/wiki/Paradichlorobenz%C3%A8ne' }
export const REG_852: Source = { label: 'Règlement (CE) n° 852/2004 relatif à l’hygiène des denrées alimentaires (EUR-Lex)', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32004R0852' }
export const SP_DECENT: Source = { label: 'Service-public.fr, logement décent (absence d’animaux nuisibles)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042' }

// ── Photos (Wikimedia Commons, déjà publiées sur le site) : { ...PH_PYRALE, legende: '…' } ──
export const PH_PYRALE: PhotoVille = { src: '/blog/pyrale-fruits-secs-adulte.jpg', alt: 'Mite alimentaire (pyrale des fruits secs) aux ailes claires à la base et cuivrées au bout', legende: '', credit: 'Kaldari', licence: 'CC0', page: W + 'Indianmeal_moth_2009.jpg' }
export const PH_PLODIA: PhotoVille = { src: '/identifier/plodia.jpg', alt: 'Mite alimentaire Plodia interpunctella morte, ailes bicolores vues de près', legende: '', credit: 'Uhw', licence: 'CC BY 4.0', page: W + 'Dead_Plodia_interpunctella_(most_likely)_(3533).jpg' }
export const PH_TINEOLA: PhotoVille = { src: '/identifier/tineola.jpg', alt: 'Mite des vêtements Tineola bisselliella, petit papillon doré', legende: '', credit: 'Olaf Leillinger', licence: 'CC BY-SA 2.5', page: W + 'Tineola.bisselliella.7218.jpg' }
export const PH_DEGATS: PhotoVille = { src: '/blog/mites-degats-tissu.jpg', alt: 'Tissu de laine clair abîmé par des larves de mites, avec petites crottes sombres', legende: '', credit: 'Janbunde', licence: 'CC BY-SA 4.0', page: W + 'Mottenbefall.jpg' }
