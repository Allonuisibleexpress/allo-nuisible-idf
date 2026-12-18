// Sources, aides et photos communes aux pages « Fourmis à [ville] » refondues (18/12/2026, demande de l'utilisateur :
// texte trop commun entre les pages fourmis). Même modèle que les pages cafards refondues (type RefontePun).
// Une ville = un fichier lib/refonte-fourmis-villes/<slug>.ts. Chiffres vérifiés le 18/12/2026 (lib/service-plus/fourmis.ts).
// Tapinoma magnum : présence non confirmée en Île-de-France (précision du gérant), ne jamais l'affirmer.
import type { Source, PhotoVille } from '@/lib/refonte-deratisation'

export { W, geo, wiki, photoVille, LOI_89_CAF as LOI_89, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'
import { W } from '@/lib/refonte-cafards-commun'

// ── Sources communes ──
// Lasius niger : ouvrière de 3 à 5 mm ; colonie de 5 000 à 15 000 individus selon la saison ; reine : environ 20 ans,
// record de 28 ans et 8 mois en laboratoire.
export const WIKI_LASIUS: Source = { label: 'Wikipédia, Lasius niger (fourmi noire des jardins)', url: 'https://fr.wikipedia.org/wiki/Lasius_niger' }
// Fourmi pharaon : ouvrière de 1,5 à 2,5 mm, jaune pâle, vit toute l'année dans les immeubles chauffés.
export const WIKI_PHARAON: Source = { label: 'Wikipédia, Fourmi pharaon (Monomorium pharaonis)', url: 'https://fr.wikipedia.org/wiki/Fourmi_pharaon' }
// Camponotus ligniperda : ouvrière de 7 à 15 mm, reine d'environ 19 mm ; essaimage surtout entre mai et juin, parfois août.
export const WIKI_CAMPONOTUS: Source = { label: 'Wikipédia, Camponotus ligniperda (fourmi charpentière)', url: 'https://fr.wikipedia.org/wiki/Camponotus_ligniperda' }
export const WIKI_TETRAMORIUM: Source = { label: 'Wikipédia, Tetramorium caespitum (fourmi des gazons)', url: 'https://fr.wikipedia.org/wiki/Tetramorium_caespitum' }
// UC IPM : avec un appât, nettement moins de fourmis en 5 à 10 jours ; la colonie entière peut demander plusieurs semaines ;
// éloigner végétation et paillage des murs ; les sprays tuent les ouvrières visibles sans atteindre le nid.
export const UC_IPM_FOURMIS: Source = { label: 'Université de Californie, UC IPM : Ants (Pest Notes 7411)', url: 'https://ipm.ucanr.edu/home-and-landscape/ants/' }
// Kentucky 619 : remonter la piste jusqu'à l'entrée ; calfeutrer seuils, fenêtres, passages de tuyaux et de câbles.
export const KENTUCKY_619: Source = { label: 'Université du Kentucky, ENTFACT-619 : Ant Control for Householders', url: 'https://entomology.mgcafe.uky.edu/ef619' }
// Kentucky 603 : fourmis charpentières, bois humide ou abîmé, sciure (« frass ») au pied des boiseries.
export const KENTUCKY_603: Source = { label: 'Université du Kentucky, ENTFACT-603 : Carpenter Ants', url: 'https://entomology.mgcafe.uky.edu/ef603' }
// Kentucky 643 : les diffuseurs automatiques (foggers) n'atteignent pas les insectes cachés.
export const KENTUCKY_643: Source = { label: 'Université du Kentucky, ENTFACT-643 : Limitations of Home Insect Foggers', url: 'https://entomology.mgcafe.uky.edu/ef643' }
// Kentucky 458 : au jardin, les fourmis aèrent le sol, recyclent les débris et chassent de petits insectes.
export const KENTUCKY_458: Source = { label: 'Université du Kentucky, ENTFACT-458 : Ants in Kentucky Landscapes and Gardens', url: 'https://entomology.mgcafe.uky.edu/ef458' }
export const SP_DECENT: Source = { label: 'Service-public.fr, logement décent (absence d’animaux nuisibles)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042' }

// ── Photos (Wikimedia Commons, déjà publiées sur /fourmis) : { ...PH_LASIUS, legende: '…' } ──
export const PH_LASIUS: PhotoVille = { src: '/fourmis/lasius-niger.jpg', alt: 'Fourmi noire des jardins Lasius niger élevant des cochenilles sur une tige', legende: '', credit: 'Katja Schulz', licence: 'CC BY 2.0', page: W + 'Black_Garden_Ant_tending_Citrus_Mealybug_(16063538972).jpg' }
export const PH_PHARAON: PhotoVille = { src: '/fourmis/monomorium-pharaonis.jpg', alt: 'Ouvrière de fourmi pharaon jaune pâle vue de profil', legende: '', credit: 'April Nobile', licence: 'CC BY 4.0', page: W + 'Monomorium_pharaonis_casent0173986_profile_1.jpg' }
export const PH_CAMPONOTUS: PhotoVille = { src: '/fourmis/camponotus-ligniperda.jpg', alt: 'Fourmi charpentière Camponotus ligniperda vue de profil', legende: '', credit: 'April Nobile', licence: 'CC BY 4.0', page: W + 'Camponotus_ligniperda_casent0173649_profile_1.jpg' }
export const PH_TETRAMORIUM: PhotoVille = { src: '/fourmis/tetramorium-caespitum.jpg', alt: 'Petite fourmi brun foncé Tetramorium caespitum vue de profil', legende: '', credit: 'AntWeb.org', licence: 'CC BY 4.0', page: W + 'Tetramorium_caespitum_casent0010669_profile_1.jpg' }
