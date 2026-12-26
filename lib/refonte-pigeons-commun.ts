// Sources, aides et photos communes aux pages « Dépigeonnage à [ville] » (26/12/2026). Même modèle que les pages mites.
// Une ville = un fichier lib/refonte-pigeons-villes/<slug>.ts. Tous les faits ont été lus sur ces pages les 22, 24 et 25/12/2026.
import type { Source, PhotoVille } from '@/lib/refonte-deratisation'

export { W, geo, wiki, photoVille } from '@/lib/refonte-cafards-commun'
import { W } from '@/lib/refonte-cafards-commun'

// 23 000 bisets à Paris (étude 2016-2017) ; jusqu'à 12 kg de fientes par an ; acidité et pierre ; gouttières ; 3 espèces ; 135 €.
export const PARIS_PIGEONS: Source = { label: 'Ville de Paris, pigeons : démêlez le vrai du faux', url: 'https://www.paris.fr/pages/pigeons-demelez-le-vrai-du-faux-sur-ces-oiseaux-des-villes-7515' }
export const SP_NOURRIR: Source = { label: 'Service-public.fr, a-t-on le droit de nourrir les pigeons ? (F34920)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34920' }
export const SP_LOCATIF: Source = { label: 'Service-public.fr, réparations locatives à la charge du locataire (F31697)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31697' }
export const INRS_ZOO: Source = { label: 'INRS, zoonoses : prévention, dont l’ornithose', url: 'https://www.inrs.fr/risques/zoonoses/prevention.html' }
export const AGRI_ORNITHOSE: Source = { label: 'Ministère de l’Agriculture, fiche ornithose-psittacose', url: 'https://agriculture.gouv.fr/telecharger/141014' }
export const WIKI_BISET: Source = { label: 'Wikipédia, Pigeon biset (nid, couvées, envol)', url: 'https://fr.wikipedia.org/wiki/Pigeon_biset' }
export const WIKI_RAMIER: Source = { label: 'Wikipédia, Pigeon ramier', url: 'https://fr.wikipedia.org/wiki/Pigeon_ramier' }
export const CODE_ENV: Source = { label: 'AIDA Ineris, code de l’environnement, article L. 424-10 (nids, œufs et dérogations)', url: 'https://aida.ineris.fr/reglementation/livre-iv-patrimoine-naturel-partie-legislative' }
export const RSD_120: Source = { label: 'Règlement sanitaire départemental de Paris, article 120 (Légifrance)', url: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006364005' }

// ── Photos (Wikimedia Commons, déjà publiées sur le site) : { ...PH_BISET, legende: '…' } ──
export const PH_BISET: PhotoVille = { src: '/blog/couple-pigeons-des-villes-paris.jpg', alt: 'Couple de pigeons bisets, les pigeons des villes, au sol dans un square', legende: '', credit: 'FreCha', licence: 'CC BY-SA 4.0', page: W + 'Couple_de_pigeons_des_villes.jpg' }
export const PH_RAMIER: PhotoVille = { src: '/blog/pigeon-ramier-jeunes-au-nid.jpg', alt: 'Pigeon ramier au nid avec deux jeunes, tache blanche visible au cou de l’adulte', legende: '', credit: 'Krigore', licence: 'CC BY-SA 4.0', page: W + 'Common_wood_pigeon_%E2%80%93_Go%C5%82%C4%85b_grzywacz_%E2%80%93_Columba_palumbus.jpg' }
export const PH_NID: PhotoVille = { src: '/blog/nid-pigeon-oeufs-jardiniere-balcon.jpg', alt: 'Nid de pigeon avec deux œufs blancs dans une jardinière de balcon', legende: '', credit: 'Eduardo Milla', licence: 'CC BY-SA 4.0', page: W + 'Nido_en_maceta.jpg' }
export const PH_FIENTES: PhotoVille = { src: '/blog/fientes-pigeon-accumulation-mur.jpg', alt: 'Tas de fientes de pigeon sèches accumulées sur un rebord de mur', legende: '', credit: 'Wolfmann', licence: 'CC BY-SA 4.0', page: W + 'Due_fuglem%C3%B8kk_avf%C3%B8ring_skitten_hvitmalt_vegg_mot_biltrafikk_Lepramuseet_St_J%C3%B8rgen_kirke_1706_(Pigeon_bird_droppings_feces_dirty_white_painted_wooden_panel_wall_Leprosy_Museum_Hospital_church)_Kong_Oscars_gate_Bergen_Norway_April_2022.jpg' }
