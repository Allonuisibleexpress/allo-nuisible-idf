// Sources, aides et photos communes aux pages cafards refondues (18/12/2026). Une ville = un fichier
// lib/refonte-cafards-villes/<slug>.ts, Créteil (page modèle) dans lib/refonte-cafards.ts.
import type { Source, PhotoVille } from '@/lib/refonte-deratisation'

export const W = 'https://commons.wikimedia.org/wiki/File:'
export const geo = (code: string, nom: string): Source => ({ label: `Découpage administratif (Insee), geo.api.gouv.fr : commune ${code}, ${nom}`, url: `https://geo.api.gouv.fr/communes?code=${code}&fields=nom,code,codesPostaux,population,surface` })
export const wiki = (titre: string, detail: string): Source => ({ label: `Wikipédia, ${titre} (${detail})`, url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/’/g, "'").replace(/ /g, '_'))}` })

// ── Sources communes ──
export const UC_IPM: Source = { label: 'Université de Californie, UC IPM : Pest Notes Cockroaches (décembre 2019)', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7467.html' }
export const KENTUCKY_614: Source = { label: 'Université du Kentucky, Entfact-614 : Cockroach Elimination in Homes and Apartments', url: 'https://entomology.ca.uky.edu/ef614' }
export const WIKI_GERMANIQUE: Source = { label: 'Wikipédia, Blatte germanique (taille, développement, allergies)', url: 'https://fr.wikipedia.org/wiki/Blatte_germanique' }
export const WIKI_ORIENTALE: Source = { label: 'Wikipédia, Blatte orientale (taille, habitat, oothèque)', url: 'https://fr.wikipedia.org/wiki/Blatte_orientale' }
export const LOI_89_CAF: Source = { label: 'Loi n° 89-462 du 6 juillet 1989, article 6 : logement exempt de toute infestation d’espèces nuisibles et parasites (Légifrance)', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000509310' }
export const CHARGES_F947: Source = { label: 'Service-public.fr, charges locatives récupérables (désinsectisation des parties communes)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F947' }
export const RUTGERS_1322: Source = { label: 'Université Rutgers, fiche FS1322 : blatte germanique (développement sous 15 °C)', url: 'https://extension.rutgers.edu/fs1322/' }
export const HYGIENE_852: Source = { label: 'Règlement (CE) n° 852/2004 relatif à l’hygiène des denrées alimentaires, annexe II (EUR-Lex)', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32004R0852' }

// Photos d'espèces (Wikimedia Commons, déjà publiées sur le blog) : réutiliser avec une légende propre à la ville,
// par exemple { ...PH_GERMANIQUE, legende: '…' }.
export const PH_GERMANIQUE: PhotoVille = { src: '/blog/blatte-germanique-adulte.jpg', alt: 'Blatte germanique adulte brun clair avec deux bandes sombres derrière la tête', legende: '', credit: 'Len Worthington', licence: 'CC BY-SA 2.0', page: W + 'Blattella_germanica_(Linnaeus,_1767)_German_Cockroach_(24516339107).jpg' }
export const PH_ORIENTALE: PhotoVille = { src: '/blog/blatte-orientale-adultes-larves.jpg', alt: 'Blattes orientales noires et luisantes, adultes et jeunes brun-rouge, sur des feuilles mortes', legende: '', credit: 'Acrocynus', licence: 'CC BY-SA 3.0', page: W + 'Blatta_orientalis_0001_L.D.jpg' }
export const PH_OOTHEQUE: PhotoVille = { src: '/blog/blatte-germanique-ootheque.jpg', alt: 'Femelle de blatte germanique portant son oothèque au bout de l’abdomen', legende: '', credit: 'CDC', licence: 'Domaine public', page: W + 'Blatella_germanica_cdc.jpg' }
export const PH_JEUNES: PhotoVille = { src: '/blog/bebes-cafards-nymphes.jpg', alt: 'Jeunes blattes germaniques sombres et sans ailes', legende: '', credit: 'JoeKunkel', licence: 'CC BY-SA 4.0', page: W + 'B_germanica-dish-2877.jpg' }
// Photo d'un quartier : chemin public/villes/<slug>/<fichier>
export const photoVille = (slug: string, f: string, alt: string, legende: string, credit: string, licence: string, page: string): PhotoVille => ({ src: `/villes/${slug}/${f}`, alt, legende, credit, licence, page })
