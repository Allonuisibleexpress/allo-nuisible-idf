// Sources, aides et photos communes aux pages « Puces à [ville] » refondues (18/12/2026, demande de l'utilisateur :
// texte trop commun entre les pages puces). Même modèle que les pages cafards refondues (type RefontePun).
// Une ville = un fichier lib/refonte-puces-villes/<slug>.ts. Chiffres vérifiés le 18/12/2026 (voir lib/service-plus/puces.ts).
import type { Source, PhotoVille } from '@/lib/refonte-deratisation'

export { W, geo, wiki, photoVille, LOI_89_CAF as LOI_89, CHARGES_F947 } from '@/lib/refonte-cafards-commun'
import { W } from '@/lib/refonte-cafards-commun'

// ── Sources communes ──
// Kentucky 602 : puces encore visibles quelques semaines ; au-delà de 4 semaines, nouveau traitement possible ;
// fumigènes non recommandés ; logement vacant : émergence retardée.
export const KENTUCKY_602: Source = { label: 'Université du Kentucky, ENTFACT-602 : Flea Control and Prevention', url: 'https://entomology.mgcafe.uky.edu/ef602' }
// UC IPM : puce formée qui attend jusqu'à 12 mois dans son cocon au frais ; émergences environ deux semaines après un
// traitement avec régulateur de croissance ; aspirer tous les jours ou tous les deux jours.
export const UC_IPM_PUCES: Source = { label: 'Université de Californie, UC IPM : Pest Notes Fleas', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7419.html' }
// NPIC : 1 à 3 mm ; rongeurs et animaux sauvages peuvent apporter des puces ; le soleil dessèche les jeunes puces.
export const NPIC_PUCES: Source = { label: 'National Pesticide Information Center (NPIC, université d’État de l’Oregon) : Fleas', url: 'http://npic.orst.edu/pest/flea.html' }
// Wikipédia Ctenocephalides felis : 95 % des puces dans l'habitat, 5 % sur l'animal ; 25 œufs par jour, 1 000 à 2 000 au
// cours de la vie ; cycle de 12 à 174 jours ; aspiration : 90 % des œufs, 15 à 27 % des larves.
export const WIKI_FELIS: Source = { label: 'Wikipédia, Ctenocephalides felis (puce du chat)', url: 'https://fr.wikipedia.org/wiki/Ctenocephalides_felis' }
// Wikipédia Flea : répartition 50 % œufs, 35 % larves, 10 % cocons, 5 % adultes ; saut de 18 cm de haut, 33 cm de long.
export const WIKI_FLEA: Source = { label: 'Wikipédia (en anglais), Flea (répartition des stades, saut)', url: 'https://en.wikipedia.org/wiki/Flea' }
// Wikipédia Cat flea : plus de 90 % des puces trouvées sur les chiens et les chats sont des puces du chat.
export const WIKI_CATFLEA: Source = { label: 'Wikipédia (en anglais), Cat flea', url: 'https://en.wikipedia.org/wiki/Cat_flea' }
// Wikipédia Dipylidium caninum : ténia transmis par l'ingestion d'une puce.
export const WIKI_DIPY: Source = { label: 'Wikipédia, Dipylidium caninum (ténia du chien et du chat)', url: 'https://fr.wikipedia.org/wiki/Dipylidium_caninum' }
export const SP_DECENT: Source = { label: 'Service-public.fr, logement décent (absence d’animaux nuisibles)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042' }

// ── Photos (Wikimedia Commons, déjà publiées sur le site) : { ...PH_PUCE, legende: '…' } ──
export const PH_PUCE: PhotoVille = { src: '/puces/puce-du-chat.jpg', alt: 'Puce du chat adulte, brun foncé, aplatie sur les côtés', legende: '', credit: 'Erturac', licence: 'CC BY-SA 3.0', page: W + 'Flea.JPG' }
export const PH_LARVE: PhotoVille = { src: '/puces/larve-puce.jpg', alt: 'Larve de puce blanche et allongée, sans pattes', legende: '', credit: 'Daniel J. Drew, Yale Peabody Museum', licence: 'CC0', page: W + 'Ctenocephalides_felis_(YPM_IZ_099582)_004.jpeg' }
export const PH_COCONS: PhotoVille = { src: '/blog/cocons-puces-plinthe.jpg', alt: 'Cocons de puces du chat alignés le long d’une plinthe', legende: '', credit: 'Auguste Le Roux', licence: 'CC BY 3.0', page: W + 'Ctenocephalides_felis,_cocons_le_long_d%27une_plinthe.JPG' }
export const PH_PIQURES: PhotoVille = { src: '/puces/piqures-puces.jpg', alt: 'Piqûres de puces : petits boutons rouges groupés sur la peau', legende: '', credit: 'Wikimedia Commons', licence: 'CC BY-SA 3.0', page: W + 'Flea_bites.jpg' }
