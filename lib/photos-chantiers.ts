// Vraies photos d'interventions, publiées par l'entreprise sur sa fiche Google Maps (juin 2026).
// Photo et vidéos rats (logement très encombré) : publiées sur la fiche Google le 01/11/2026.
// Photos cafards : publiées par notre client Gaëtan V. avec son avis Google, utilisées avec son accord (01/11/2026).
// Ne jamais ajouter ici d'image d'illustration ni de ville non vérifiée.
export interface PhotoChantier {
  src: string
  alt: string
  legende: string
  cadrage?: string // object-position quand la photo est recadrée en vignette
  banniere?: boolean // bannière « Allo Nuisible IDF » déjà incrustée : pas de second logo par-dessus
}

export const PHOTOS_CHANTIERS = {
  // 04/12/2026 : images tirées de la vidéo de la tête de lit traitée par cryogénie à Paris 16e (sans métadonnées)
  cryoTete1: {
    src: '/chantiers/cryogenie-tete-de-lit-paris-16-1.jpg',
    alt: 'Lance de cryogénie projetant de la neige carbonique au pied d’une tête de lit en bois, Paris 16e',
    legende: 'La neige carbonique au pied de la tête de lit en bois (Paris 16e)',
  },
  cryoTete2: {
    src: '/chantiers/cryogenie-tete-de-lit-paris-16-2.jpg',
    alt: 'Traitement par cryogénie d’une tête de lit en lames de bois, lance tenue au plus près du bois',
    legende: 'La lance au plus près des lames de bois, sans produit chimique',
  },
  cryoTete3: {
    src: '/chantiers/cryogenie-tete-de-lit-paris-16-3.jpg',
    alt: 'Neige carbonique projetée dans les joints d’une tête de lit en bois contre les punaises de lit',
    legende: 'Chaque joint entre les lames est traité par le froid',
  },
  cryoTete4: {
    src: '/chantiers/cryogenie-tete-de-lit-paris-16-4.jpg',
    alt: 'Cryogénie le long du cadre d’une tête de lit en bois, neige carbonique sur le rebord',
    legende: 'Le cadre et le rebord de la tête de lit, recoin par recoin',
  },
  cryoFoyer: {
    src: '/chantiers/cryogenie-punaises-foyer-enfants.jpg',
    alt: 'Technicien en combinaison traitant des punaises de lit par cryogénie dans un foyer pour enfants',
    legende: 'Cryogénie contre les punaises de lit dans un foyer pour enfants',
  },
  cryoSalle: {
    src: '/chantiers/cryogenie-punaises-salle-foyer.jpg',
    alt: 'Bouteille de neige carbonique et lance de cryogénie dans une salle de foyer',
    legende: 'Même foyer : traitement sans insecticide, pièce par pièce',
  },
  litCryo: {
    src: '/chantiers/lit-traite-cryogenie.jpg',
    alt: 'Cadre de lit en bois traité à la cryogénie contre les punaises de lit',
    legende: 'Lit traité à la cryogénie, jusque dans les lattes',
  },
  litEnfant: {
    src: '/chantiers/lit-enfant-apres-traitement-punaises.jpg',
    alt: 'Lit mezzanine d’enfant après une intervention contre les punaises de lit',
    legende: 'Lit d’enfant après intervention contre les punaises de lit',
  },
  nidGuepes: {
    src: '/chantiers/nid-de-guepes-retire-jardin.jpg',
    alt: 'Technicien en tenue de protection tenant un nid de guêpes retiré dans un jardin',
    legende: 'Nid de guêpes retiré dans un jardin',
  },
  toit: {
    src: '/chantiers/intervention-toit-cheminee.jpg',
    alt: 'Technicien intervenant sur un toit, près d’une cheminée',
    legende: 'Intervention en hauteur sur un toit',
  },
  balcon: {
    src: '/chantiers/intervention-balcon-tenue-protection.jpg',
    alt: 'Technicien en combinaison et masque de protection sur un balcon encombré',
    legende: 'Nettoyage d’un balcon en tenue de protection complète',
  },
  cafardsSol: {
    src: '/chantiers/cafards-morts-sol-cuisine.jpg',
    alt: 'Dizaines de cafards morts sur le sol d’une cuisine',
    legende: 'Cafards morts au sol de la cuisine (photo de notre client Gaëtan V., avis Google)',
  },
  cafardsTiroir: {
    src: '/chantiers/cafards-morts-tiroir-cuisine.jpg',
    alt: 'Tiroir de cuisine rempli de cafards morts et de déjections',
    legende: 'Tiroir de cuisine : cafards morts et déjections (photo de Gaëtan V.)',
  },
  cafardsTiroir2: {
    src: '/chantiers/cafards-morts-tiroir-ouvert.jpg',
    alt: 'Tiroir de cuisine ouvert avec des cafards morts au fond',
    legende: 'Autre tiroir de la même cuisine (photo de Gaëtan V.)',
  },
  cafardsMeuble: {
    src: '/chantiers/cafards-morts-pres-meuble.jpg',
    alt: 'Cafards morts au sol entre un meuble et le mur',
    legende: 'Cafards morts entre le meuble et le mur (photo de Gaëtan V.)',
  },
  ratDiogene: {
    src: '/chantiers/rat-capture-technicien.jpg',
    alt: 'Technicien en combinaison et masque à cartouches tenant un rat mort dans un logement très encombré',
    legende: 'Rat ramassé après la dératisation d’un logement très encombré',
  },
  // 24/12/2026 : dératisation d'une maison à Paris 16e, rongeurs morts récupérés au deuxième passage (bannière et date incrustées)
  ratMaison16a: {
    src: '/chantiers/rat-mort-deratisation-maison-paris-16-1.jpg',
    alt: 'Rat mort tenu par la queue avec un gant, après la dératisation d’une maison à Paris 16e',
    legende: 'Rat mort ramassé au deuxième passage, dans une maison à Paris 16e (15 décembre 2026)',
    banniere: true,
  },
  ratMaison16b: {
    src: '/chantiers/rat-mort-deratisation-maison-paris-16-2.jpg',
    alt: 'Technicien ganté tenant un rat mort devant une maison à Paris 16e, lors du deuxième passage de dératisation',
    legende: 'Le technicien récupère le rongeur devant la maison, à Paris 16e (15 décembre 2026)',
    banniere: true,
  },
  ratPiege: {
    src: '/chantiers/rat-piege-mecanique.jpg',
    alt: 'Rat pris dans un piège mécanique posé au sol, derrière des appareils électroménagers',
    legende: 'Rat pris dans un piège mécanique, derrière l’électroménager',
  },
  ratPlaque: {
    src: '/chantiers/rat-plaque-glu.jpg',
    alt: 'Rat capturé sur une plaque de glu posée au sol, près d’un mur en pierre',
    legende: 'Rat capturé près d’un trou au niveau de la cheminée',
  },
  rongeursGlu: {
    src: '/chantiers/rongeurs-plaques-glu.jpg',
    alt: 'Trois petits rongeurs capturés sur une plaque de glu posée le long d’un mur extérieur',
    legende: 'Trois petits rongeurs capturés le long d’un mur',
    cadrage: '85% center',
  },
  frelonsPerche: {
    src: '/chantiers/frelons-nid-perche-toit.jpg',
    alt: 'Technicien en tenue de protection retirant un gros nid de frelons sous un toit avec une perche télescopique',
    legende: 'Nid de frelons sous le toit, retiré à la perche télescopique',
    cadrage: '30% center',
  },
  frelonsPorte: {
    src: '/chantiers/frelons-nid-porte.jpg',
    alt: 'Perche de traitement dirigée vers un nid de frelons logé au-dessus d’une porte en bois',
    legende: 'Nid de frelons au-dessus d’une porte, traité à distance',
  },
  frelonsCombles: {
    src: '/chantiers/gros-nid-frelon-combles-grenier.jpg',
    alt: 'Gros nid de frelons énorme accroché à une poutre de la charpente, dans les combles d’une maison à Nogent-sur-Marne',
    legende: 'Un nid de frelons énorme, accroché sous la charpente des combles, à Nogent-sur-Marne (94)',
    cadrage: '40% center',
  },
  frelonsToiture: {
    src: '/chantiers/nid-frelon-sous-toiture-echafaudage.jpg',
    alt: 'Technicien en combinaison de protection sur un échafaudage, traitant un nid de frelons sous la toiture d’une maison à Montévrain',
    legende: 'Nid de frelons sous toiture à Montévrain (77), traité depuis un échafaudage',
    cadrage: '20% center',
  },
  frelonsArbre: {
    src: '/chantiers/frelons-arbre-echelle.jpg',
    alt: 'Grand arbre sans feuilles avec une échelle posée contre le tronc pour atteindre un nid de frelons',
    legende: 'Nid de frelons en haut d’un arbre, visible après la chute des feuilles',
  },
  balconEncombre: {
    src: '/chantiers/balcon-encombre.jpg',
    alt: 'Balcon couvert de fientes et de débris laissés par les pigeons, avant nettoyage',
    legende: 'Balcon envahi par les pigeons, avant le nettoyage',
  },
  sourisAirbnb: {
    src: '/chantiers/souris-airbnb-carrelage.jpg',
    alt: 'Souris sur le carrelage d’un logement loué en courte durée',
    legende: 'Souris repérée sur le carrelage du logement (Saint-Maur-des-Fossés, 94)',
  },
  frelonsAsiatiques: {
    src: '/chantiers/frelons-asiatiques-nid-arbre.jpg',
    alt: 'Gros nid de frelons asiatiques caché dans le feuillage d’un arbre',
    legende: 'Le nid de frelons asiatiques, caché dans le feuillage',
  },
  vapeur16a: {
    src: '/chantiers/vapeur-seche-paris-16-1.jpg',
    alt: 'Buse de vapeur sèche dirigée sur une tête de lit en bois, contre les punaises de lit, à Paris 16e',
    legende: 'La vapeur sèche sur la tête de lit en bois, sans produit chimique',
  },
  vapeur16b: {
    src: '/chantiers/vapeur-seche-paris-16-2.jpg',
    alt: 'Technicien traitant à la vapeur sèche le bas d’une tête de lit et le sommier à lattes, à Paris 16e',
    legende: 'Le bas de la tête de lit et le sommier à lattes, traités à la vapeur',
  },
  vapeur16c: {
    src: '/chantiers/vapeur-seche-paris-16-3.jpg',
    alt: 'Tête de lit en bois posée sur le sommier, traitée lame par lame à la vapeur sèche',
    legende: 'La tête de lit décollée du mur, traitée lame par lame',
  },
  vapeur16d: {
    src: '/chantiers/vapeur-seche-paris-16-4.jpg',
    alt: 'Générateur de vapeur sèche professionnel posé au sol d’une chambre',
    legende: 'Le générateur de vapeur sèche, sans aucun produit',
  },
  souris11a: {
    src: '/chantiers/souris-paris-11-1.jpg',
    alt: 'Deux souris domestiques prises sur une plaque engluée jaune posée sur le carrelage, à Paris 11e',
    legende: 'Plaque engluée posée contre le mur : les souris prises sur leur passage',
  },
  souris11b: {
    src: '/chantiers/souris-paris-11-2.jpg',
    alt: 'Souris domestique grise prise sur une plaque engluée, près d’un sachet d’appât',
    legende: 'Une souris domestique prise près du sachet d’appât',
  },
  souris11c: {
    src: '/chantiers/souris-paris-11-3.jpg',
    alt: 'Souris capturée au bord d’une plaque engluée posée sur le carrelage',
    legende: 'La troisième souris, au bord de la plaque',
  },
  sourisGlu: {
    src: '/chantiers/souris-glu-gite.jpg',
    alt: 'Souris capturée sur une plaque de glu posée sur un plancher en bois',
    legende: 'Souris capturée sur plaque, posée sept à huit jours plus tôt',
  },
  frelonsEcoleTech: {
    src: '/chantiers/frelons-nuit-ecole.jpg',
    alt: 'Technicien en tenue de protection, accroupi devant une haie avec un pulvérisateur',
    legende: 'Intervention en fin de journée, derrière une école',
    cadrage: '0% center',
  },
  frelonsEcoleNid: {
    src: '/chantiers/frelons-nuit-ecole.jpg',
    alt: 'Nid de frelons caché dans une haie, traité à la lance',
    legende: 'Le nid, caché au cœur de la haie',
    cadrage: '100% center',
  },
  frelonsBuissonTech: {
    src: '/chantiers/frelons-nid-buisson.jpg',
    alt: 'Technicien en combinaison traitant un buisson avec un pulvérisateur',
    legende: 'Traitement du nid dans le buisson',
    cadrage: '0% center',
  },
  vincennesMortes1: {
    src: '/chantiers/punaises-vincennes-mortes-1.jpg',
    alt: 'Punaises de lit mortes en grand nombre au sol, dans l’angle d’une pièce, après traitement',
    legende: '10 jours après notre passage : punaises de lit mortes dans l’angle (Vincennes, 94)',
  },
  vincennesMortes2: {
    src: '/chantiers/punaises-vincennes-mortes-2.jpg',
    alt: 'Angle de pièce avec murs tachés de déjections de punaises de lit et punaises mortes au sol',
    legende: 'Murs tachés de déjections et punaises mortes au sol (Vincennes, 94)',
  },
  creteilLattes1: {
    src: '/chantiers/punaises-creteil-lattes-1.jpg',
    alt: 'Punaises de lit et déjections autour de la fixation d’une latte de sommier',
    legende: 'Punaises et traces autour de la fixation d’une latte (Créteil, 94)',
  },
  creteilLattes2: {
    src: '/chantiers/punaises-creteil-lattes-2.jpg',
    alt: 'Points noirs de punaises de lit dans le trou de fixation des lattes d’un sommier',
    legende: 'Le trou de fixation des lattes, cachette des punaises (Créteil, 94)',
  },
  trouRat1: {
    src: '/chantiers/rats-trou-mur-1.jpg',
    alt: 'Trou de rat au ras du sol, dans l’angle d’un mur tapissé, avant rebouchage',
    legende: 'Trou de rat dans l’angle d’un mur, au ras du sol (Maisons-Alfort, 94)',
  },
  trouRat2: {
    src: '/chantiers/rats-trou-mur-2.jpg',
    alt: 'Trou de rat au bas d’un mur, à côté d’un radiateur, avec traces de passage',
    legende: 'Trou au bas du mur, à côté du radiateur (Maisons-Alfort, 94)',
  },
  trouRat3: {
    src: '/chantiers/rats-trou-mur-3.jpg',
    alt: 'Trou de rat creusé dans l’angle d’un mur, au-dessus de la plinthe, avec débris au sol',
    legende: 'Trou creusé dans l’angle, au-dessus de la plinthe (Maisons-Alfort, 94)',
  },
  frelonsNacelle1: {
    src: '/chantiers/frelons-nacelle-champigny-1.jpg',
    alt: 'Technicien en tenue de protection dans un camion nacelle, perche dirigée vers un nid de frelons asiatiques à 12 mètres de haut',
    legende: 'Nid de frelons asiatiques à 12 m de haut, traité depuis notre camion nacelle (Champigny-sur-Marne, 94)',
  },
  frelonsNacelle2: {
    src: '/chantiers/frelons-nacelle-champigny-2.jpg',
    alt: 'Technicien dans la nacelle levant la perche télescopique vers le haut d’un grand cèdre',
    legende: 'La perche télescopique depuis la nacelle, au pied du cèdre (Champigny-sur-Marne, 94)',
  },
  frelonsNacelle3: {
    src: '/chantiers/frelons-nacelle-champigny-3.jpg',
    alt: 'Grand cèdre avec la nacelle levée à mi-hauteur pour atteindre un nid de frelons asiatiques',
    legende: 'Vue d’ensemble : le cèdre et la nacelle déployée (Champigny-sur-Marne, 94)',
  },
  diogeneCrottes: {
    src: '/chantiers/diogene-crottes-rat-etagere.jpg',
    alt: 'Étagère d’armoire de garage couverte de crottes de rat, avant nettoyage',
    legende: 'Crottes de rat sur une étagère du garage, avant nettoyage (Maisons-Alfort, 94)',
  },
  diogeneNettoyage: {
    src: '/chantiers/diogene-nettoyage-maison.jpg',
    alt: 'Technicien en combinaison nettoyant le sol carrelé d’une maison après le débarras',
    legende: 'Nettoyage et désinfection de la maison après le débarras (Maisons-Alfort, 94)',
  },
} satisfies Record<string, PhotoChantier>

export type PhotoKey = keyof typeof PHOTOS_CHANTIERS

// Chantier Diogène à Maisons-Alfort (94) : photo et vidéos publiées sur la fiche Google le 01/11/2026.
export const CHANTIER_DIOGENE = {
  ville: 'maisons-alfort',
  article: '/blog/deratisation-logement-syndrome-diogene',
  photos: ['ratDiogene', 'diogeneCrottes', 'trouRat1', 'trouRat3', 'diogeneNettoyage'] as PhotoKey[],
  videos: [
    { src: '/chantiers/diogene-avant-apres-maisons-alfort.mp4', legende: 'Avant / après : du logement envahi au garage vidé et rincé (Maisons-Alfort, 94)', banniere: true, apercu: 3 },
    { src: '/chantiers/rats-diogene-video-1.mp4', legende: 'Ramassage d’un rat, placé dans un bac fermé (Maisons-Alfort, 94)' },
    { src: '/chantiers/rats-diogene-video-2.mp4', legende: 'Rats ramassés deux jours après la pose des postes (Maisons-Alfort, 94)' },
    { src: '/chantiers/rats-trous-cloison-video.mp4', legende: 'Retour sur le chantier : les trous laissés par les rats, avant rebouchage (Maisons-Alfort, 94)' },
  ],
}

// 24/12/2026 : maison dératisée à Paris 16e, rongeurs morts récupérés au deuxième passage (page dératisation Paris 16e)
export const CHANTIER_RAT_PARIS_16 = {
  ville: 'paris-16',
  date: '2026-12-15',
  photos: ['ratMaison16a', 'ratMaison16b'] as PhotoKey[],
}

// Médias de dératisation affichés sur toutes les pages dératisation (miniatures en haut, galerie au milieu).
export const MEDIAS_DERATISATION = {
  photos: ['ratDiogene', 'trouRat1', 'ratPiege', 'ratPlaque', 'rongeursGlu', 'ratMaison16a'] as PhotoKey[],
  videos: CHANTIER_DIOGENE.videos,
}

// Médias guêpes et frelons, et pigeons (photos de la fiche Google)
export const MEDIAS_FRELONS = {
  photos: ['frelonsNacelle1', 'frelonsPerche', 'frelonsPorte', 'frelonsArbre', 'nidGuepes', 'toit'] as PhotoKey[],
  videos: [
    { src: '/chantiers/frelons-nacelle-champigny-sur-marne.mp4', legende: 'Nid de frelons asiatiques à 12 m : intervention au camion nacelle (Champigny-sur-Marne, 94)', banniere: true, apercu: 2, poster: '/chantiers/posters/frelons-nacelle-champigny-sur-marne.jpg' },
    { src: '/chantiers/frelons-cheminee-nogent-sur-marne-video.mp4', legende: 'Nid de frelons dans une cheminée, sur la toiture (Nogent-sur-Marne, 94)', banniere: true, poster: '/chantiers/posters/frelons-cheminee-nogent-sur-marne-video.jpg' },
    { src: '/chantiers/guepes-gretz-armainvilliers-nid-video.mp4', legende: 'Nid de guêpes dans un abri de jardin (Gretz-Armainvilliers, 77)', banniere: true, poster: '/chantiers/posters/guepes-gretz-armainvilliers-nid-video.jpg' },
  ],
}
export const MEDIAS_PIGEONS = { photos: ['balconEncombre', 'balcon'] as PhotoKey[] }

// 04/12/2026 : tête de lit traitée par cryogénie à Paris 16e, vidéo montrée sur TOUTES les pages punaises de lit
// (villes, départements, service, cryogénie), à la demande de l'utilisateur.
export const VIDEO_CRYO_TETE_DE_LIT = { src: '/chantiers/cryogenie-tete-de-lit-paris-16-video.mp4', legende: 'Punaises de lit à Paris 16e : tout le logement traité par cryogénie, sans produit chimique ni biocide. Ici, la tête de lit en bois', banniere: true }
export const ARTICLE_CRYO_TETE_DE_LIT = '/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16'
// 06/12/2026 : punaises de lit traitées à la vapeur sèche à Paris 16e (tête de lit et sommier), sans produit chimique
export const ARTICLE_VAPEUR_PARIS_16 = '/blog/vapeur-seche-punaises-de-lit-paris-16'
// 06/12/2026 : trois souris capturées sur plaque engluée à Paris 11e (vidéo en tête de la page dératisation Paris 11e)
export const CHANTIER_SOURIS_PARIS_11 = {
  ville: 'paris-11',
  article: '/blog/souris-plaque-engluee-paris-11',
  video: { src: '/chantiers/souris-plaque-engluee-paris-11-video.mp4', legende: 'Paris 11e : trois souris domestiques capturées sur une plaque engluée posée sur leur passage', banniere: true, apercu: 4 },
}

// Vrais chantiers de punaises de lit, affichés sur la page de la ville où ils ont eu lieu (03/11/2026)
export const CHANTIERS_PUNAISES_VILLE: Record<string, { titre: string; photos?: PhotoKey[]; video: { src: string; legende: string; banniere: boolean; apercu?: number }; autres?: { src: string; legende: string; banniere: boolean; apercu?: number }[]; article?: string }> = {
  creteil: {
    titre: 'Notre chantier à Créteil : punaises localisées dans les sommiers',
    photos: ['creteilLattes1'],
    video: { src: '/chantiers/punaises-creteil-lattes-video.mp4', legende: 'Punaises dans les trous des lattes du sommier (Créteil, 94)', banniere: true },
    article: '/blog/punaises-de-lit-creteil-sommier-lattes',
  },
  'l-hay-les-roses': {
    titre: 'Notre chantier à L’Haÿ-les-Roses : cryogénie sur un sommier',
    video: { src: '/chantiers/cryogenie-cadre-lit-lattes-video.mp4', legende: 'Cryogénie sur un sommier, sans produit chimique (L’Haÿ-les-Roses, 94)', banniere: true },
    article: '/blog/cryogenie-punaises-de-lit-sommier',
  },
  'ivry-sur-seine': {
    titre: 'Notre chantier à Ivry-sur-Seine : énorme infestation chez une personne âgée',
    video: { src: '/chantiers/punaises-ivry-lit-medicalise-video.mp4', legende: 'Énorme infestation de punaises de lit autour d’un lit médicalisé (Ivry-sur-Seine, 94)', banniere: true, apercu: 12.5 },
    article: '/blog/punaises-de-lit-ivry-sur-seine-personne-agee',
  },
  'paris-1': {
    titre: 'Notre chantier à Paris 1er : les punaises cachées dans les goulottes d’un hôtel',
    video: { src: '/chantiers/punaises-goulotte-hotel-video.mp4', legende: 'Punaises de lit cachées dans une goulotte électrique, dans un hôtel (Paris 1er)', banniere: true, apercu: 4 },
    article: '/blog/punaises-de-lit-introuvables-goulotte-hotel',
  },
  vincennes: {
    titre: 'Notre chantier à Vincennes : grosse infestation, le résultat 10 jours après',
    photos: ['vincennesMortes1', 'vincennesMortes2'],
    video: { src: '/chantiers/punaises-vincennes-punaises-mortes-hd.mp4', legende: '10 jours après notre passage : le sol couvert de punaises de lit mortes (Vincennes, 94)', banniere: true, apercu: 13 },
    article: '/blog/punaises-de-lit-vincennes-punaises-mortes',
  },
  'champigny-sur-marne': {
    titre: 'Vidéo à Champigny-sur-Marne : punaises de lit éliminées par le froid (−78 °C) dans un établissement de tout-petits, sans produit chimique',
    video: { src: '/chantiers/cryogenie-punaises-etablissement-enfants-champigny-sur-marne.mp4', legende: 'Champigny-sur-Marne (94) : établissement scolaire accueillant des enfants en bas âge, infesté de punaises de lit. Traitement sans produit chimique (cryogénie) sur les lits à barreaux, à Champigny-sur-Marne.', banniere: true, apercu: 6 },
  },
  'paris-16': {
    autres: [{ src: '/chantiers/vapeur-seche-punaises-de-lit-paris-16-video.mp4', legende: 'Paris 16e : tête de lit en bois et sommier à lattes traités à la vapeur sèche, sans produit chimique ni biocide', banniere: true, apercu: 15 }],
    article: '/blog/vapeur-seche-punaises-de-lit-paris-16',
    titre: 'Énorme infestation de punaises de lit à Paris 16e : la vidéo choc, punaises vivantes en gros plan du matelas au sommier',
    video: { src: '/chantiers/punaises-de-lit-paris-16-gros-plan-video.mp4', legende: 'Paris 16e (75016) : énorme infestation de punaises de lit. Punaises vivantes et gorgées de sang filmées en gros plan sur le matelas, puis traitement du matelas et du sommier, à Paris 16e.', banniere: true, apercu: 27.2 },
  },
  // 24/12/2026 : nébulisation préventive avant l'emménagement d'un client à Paris 15e
  'paris-15': {
    titre: 'Notre chantier à Paris 15e : un appartement vide traité avant l’emménagement',
    video: { src: '/chantiers/nebulisation-punaises-de-lit-appartement-vide-paris-15-video.mp4', legende: 'Paris 15e : nébulisation préventive contre les punaises de lit, dans un appartement vide, avant l’emménagement du client', banniere: true },
  },
  'paris-12': {
    titre: 'Notre chantier à Paris 12e : le résultat du premier passage',
    video: { src: '/chantiers/punaises-paris-12-infestation-video.mp4', legende: 'Punaises mortes au sol : résultat du premier passage, avant le deuxième (Paris 12e)', banniere: true },
    article: '/blog/punaises-de-lit-paris-12-grosse-infestation',
  },
}

// Vrais chantiers mis en avant sur la page nuisible + ville où ils ont eu lieu (10/11/2026)
export const CHANTIERS_VILLE: Record<string, Record<string, { titre: string; photos: PhotoKey[]; videos: { src: string; legende: string; banniere?: boolean; apercu?: number }[]; lien?: { href: string; label: string } }>> = {
  frelons: {
    'champigny-sur-marne': {
      titre: 'Notre chantier à Champigny-sur-Marne : un nid de frelons asiatiques à 12 m, traité au camion nacelle',
      photos: ['frelonsNacelle1', 'frelonsNacelle2', 'frelonsNacelle3'],
      videos: [MEDIAS_FRELONS.videos[0]],
      lien: { href: '/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne', label: 'Lire le récit complet de l’intervention à la nacelle' },
    },
  },
  chenilles: {
    versailles: {
      titre: 'Vidéo à Versailles : nids de chenilles processionnaires décrochés à la perche, jusqu’au sommet des cèdres',
      photos: [],
      videos: [{ src: '/chantiers/chenilles-processionnaires-retrait-nids-video.mp4', legende: 'Retrait des nids à la perche télescopique, dans un pin puis dans des cèdres (Versailles, 78)', banniere: true, apercu: 3 }],
    },
  },
}

// Miniature légère (288 px, public/chantiers/mini) pour les petites vignettes en haut de page (13/11/2026)
export const mini = (src: string) => (/\.jpe?g$/i.test(src) ? src.replace('/chantiers/', '/chantiers/mini/') : src)
