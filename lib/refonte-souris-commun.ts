// Sources, aides et photos communes aux pages « Souris à [ville] » refondues (18/12/2026, demande de l'utilisateur :
// texte trop commun entre les pages souris). Même modèle que les pages cafards refondues (type RefontePun).
// Une ville = un fichier lib/refonte-souris-villes/<slug>.ts ; Créteil (page modèle) dans lib/refonte-souris.ts.
// Chiffres vérifiés le 18/12/2026 sur les pages citées (voir aussi lib/service-plus/souris.ts).
import type { Source, PhotoVille } from '@/lib/refonte-deratisation'

export { W, geo, wiki, photoVille, LOI_89_CAF as LOI_89, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'
import { W } from '@/lib/refonte-cafards-commun'

// ── Sources communes ──
// UC IPM : 13 à 18 cm queue comprise, passe par 6 mm, reste à moins de 9 m du nid, 5 à 10 portées de 5 ou 6 petits par an,
// gestation 18 à 21 jours, maturité 5 à 6 semaines, n'a pas besoin de boire, pièges tous les 3 m au plus, retour au nid
// jusqu'à 800 m, appâts qui agissent en plusieurs jours, ultrasons d'utilité très limitée, paille de fer qui rouille.
export const UC_IPM_SOURIS: Source = { label: 'Université de Californie, UC IPM : Pest Notes House Mouse (juillet 2025)', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7483.html' }
// Nebraska G1105 : 50 à 75 crottes par jour de 3 à 6 mm, sort jusqu'à 40 fois par jour, saute à 25 cm, entend jusqu'à 45 kHz,
// boucher toute ouverture de 6 mm ou plus (treillis de cuivre, fibre d'inox, grillage de 6 mm, mortier).
export const NEBRASKA_G1105: Source = { label: 'Université du Nebraska, publication G1105 : Controlling House Mice', url: 'https://extensionpubs.unl.edu/publication/g1105/html/view' }
// CDC : nettoyage des crottes (aérer 30 minutes, gants, javel diluée 1 pour 9, 5 minutes, ne jamais balayer ni aspirer)
export const CDC_NETTOYAGE: Source = { label: 'Centres américains de contrôle des maladies (CDC) : nettoyer après des rongeurs', url: 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html' }
// Santé publique France : la souris fait partie des rongeurs réservoirs de la leptospirose
export const SPF_LEPTO: Source = { label: 'Santé publique France : leptospirose, la maladie (rongeurs réservoirs)', url: 'https://www.santepubliquefrance.fr/leptospirose/la-maladie' }
// Wikipédia (en anglais) : 11 à 30 g ; moins d'un an à l'état sauvage, 2 à 3 ans à l'abri
export const WIKI_HOUSE_MOUSE: Source = { label: 'Wikipédia (en anglais), House mouse (poids, durée de vie)', url: 'https://en.wikipedia.org/wiki/House_mouse' }
export const WIKI_SOURIS_GRISE: Source = { label: 'Wikipédia, Souris grise (Mus musculus)', url: 'https://fr.wikipedia.org/wiki/Souris_grise' }
// Service-public : un logement décent n'est pas infesté par des animaux nuisibles
export const SP_DECENT: Source = { label: 'Service-public.fr, logement décent (absence d’animaux nuisibles)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042' }

// ── Photos (Wikimedia Commons, déjà publiées sur le blog) ──
// Réutiliser avec une légende propre à la ville : { ...PH_SOURIS, legende: '…' }.
export const PH_SOURIS: PhotoVille = { src: '/blog/souris-domestique-sol.jpg', alt: 'Souris domestique grise vue de dessus sur un sol en béton', legende: '', credit: 'Ahunt', licence: 'CC0', page: W + 'House_mouse_(Mus_musculus)_2732.jpg' }
export const PH_CROTTES: PhotoVille = { src: '/blog/crottes-souris-pieces.jpg', alt: 'Crottes de souris à côté de pièces de 10 et 20 centimes', legende: '', credit: 'Hansmuller', licence: 'CC BY-SA 4.0', page: W + 'Housemouse_(Mus_musculus)_droppings_with_10_and_20_euro_cent_coins,_Utrecht,_The_Netherlands,_December_14,_2019.jpg' }
export const PH_PLACARD: PhotoVille = { src: '/blog/crottes-souris-placard.jpg', alt: 'Crottes de souris dans le fond d’un placard, au pied d’une cloison', legende: '', credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: W + 'House_Mouse_Droppings_(10069590893).jpg' }
export const PH_FENTE: PhotoVille = { src: '/blog/souris-fente-mur.jpg', alt: 'Petite souris cachée dans une fente entre le mur d’une maison et une pierre', legende: '', credit: 'Kyu3a', licence: 'CC BY-SA 4.0', page: W + 'Tiny_mouse_hiding_in_the_gap_between_the_wall_of_the_house_and_a_rock_-_1.jpg' }
