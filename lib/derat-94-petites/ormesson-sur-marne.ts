// Dératisation à Ormesson-sur-Marne (94490) : page écrite à la main le 17/12/2026.
// Faits : Insee (geo.api.gouv.fr ; dossier complet de la commune, recensement 2023), Wikipédia (Ormesson-sur-Marne,
// Château d’Ormesson, Morbras, Amboile, église Notre-Dame-de-l’Assomption), article 119 du règlement sanitaire départemental
// du Val-de-Marne. Photos Wikimedia Commons neuves pour la ville, regardées une à une (aucune personne reconnaissable,
// aucune plaque lisible, aucune enseigne).
import type { VilleDeratisation } from '@/lib/villes-deratisation'
import type { RefonteDerat, Source } from '@/lib/refonte-deratisation'

const W = 'https://commons.wikimedia.org/wiki/File:'
const RSD_94: Source = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }
const ORMESSON_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94055, Ormesson-sur-Marne', url: 'https://geo.api.gouv.fr/communes?code=94055&fields=nom,code,codesPostaux,population,surface' }
const ORMESSON_LOGEMENT: Source = { label: 'Insee, dossier complet de la commune d’Ormesson-sur-Marne (94055) : types de logements et période d’achèvement des résidences principales, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94055' }
const ORMESSON_WIKI: Source = { label: 'Wikipédia, Ormesson-sur-Marne (communes limitrophes, Morbras, relief, logement social, toponymie)', url: 'https://fr.wikipedia.org/wiki/Ormesson-sur-Marne' }
const CHATEAU_WIKI: Source = { label: 'Wikipédia, Château d’Ormesson (construction, classements, domaine de 140 ha, parc classé, golf, pièce d’eau)', url: 'https://fr.wikipedia.org/wiki/Ch%C3%A2teau_d%27Ormesson' }
const MORBRAS_WIKI: Source = { label: 'Wikipédia, Morbras (limite entre Sucy-en-Brie et Ormesson-sur-Marne, bras de 0,6 km)', url: 'https://fr.wikipedia.org/wiki/Morbras' }
const AMBOILE_WIKI: Source = { label: 'Wikipédia, Amboile (ancien nom de la commune, moulin d’Amboile, rue d’Amboile)', url: 'https://fr.wikipedia.org/wiki/Amboile' }
const EGLISE_WIKI: Source = { label: 'Wikipédia, Église Notre-Dame-de-l’Assomption d’Ormesson-sur-Marne (1764, agrandissement de 1967-1968)', url: 'https://fr.wikipedia.org/wiki/%C3%89glise_Notre-Dame-de-l%27Assomption_d%27Ormesson-sur-Marne' }

export const base: VilleDeratisation = {
  slug: 'ormesson-sur-marne',
  nom: 'Ormesson-sur-Marne',
  a: 'à Ormesson-sur-Marne',
  code: '94',
  departement: 'Val-de-Marne',
  zoneHref: '/zones/val-de-marne/ormesson-sur-marne',
  title: 'Dératisation à Ormesson-sur-Marne (94), intervention 7j/7',
  description: 'Dératisation à Ormesson-sur-Marne (94490) : rats et souris, intervention 7j/7 dès 120 € TTC. Postes verrouillés, piège Ekomille sans raticide, devis gratuit.',
  contexte: [
    'Ormesson-sur-Marne est une ville de maisons (87,6 % des logements en 2023), longée au sud-est par le Morbras et occupée en partie par le domaine du château, avec son parc classé, son golf et sa pièce d’eau. Jardins, sous-sols, garages et vides sanitaires sont les premiers lieux visités par les rongeurs.',
    'Le surmulot suit le Morbras et les réseaux d’eau ; souris et mulots quittent les pelouses et les sous-bois à l’automne pour les maisons voisines. Un traitement utile commence par fermer les accès, puis se suit jusqu’à l’arrêt des consommations.',
  ],
  lieux: ['Jardins, terrasses et abris', 'Sous-sols, garages et vides sanitaires', 'Maisons proches du Morbras', 'Caves et locaux à poubelles des résidences'],
  proches: ['Chennevières-sur-Marne', 'Sucy-en-Brie', 'Noiseau', 'La Queue-en-Brie', 'Le Plessis-Trévise'],
  guides: ['rat-vide-sanitaire', 'rats-dans-les-combles', 'rat-mode-de-vie'],
  faq: [
    { q: 'Pourquoi des souris en automne près du parc du château d’Ormesson ?', a: 'Parce que le froid pousse souris et mulots à quitter pelouses et sous-bois pour des abris chauffés. Le domaine du château couvre 140 hectares : les maisons voisines sont sur leur trajet. Bouchez les jours autour des tuyaux et sous les portes, puis faites poser des pièges si les traces continuent.' },
    { q: 'Rat dans le sous-sol d’un pavillon à Ormesson-sur-Marne : que faire ?', a: 'Fermez la porte du sous-sol, ne laissez ni grain ni croquettes à portée et appelez un dératiseur. Nous cherchons l’entrée (soupirail, regard, passage de tuyau), posons des postes verrouillés ou des pièges, puis rebouchons à la laine métallique et posons des grilles.' },
  ],
}

export const refonte: RefonteDerat = {
  maj: '2026-12-17',
  accroche: 'Dératisation à Ormesson-sur-Marne : une ville faite de maisons à près de 88 %, longée par le Morbras et occupée en partie par le domaine du château. Entre jardins, parc et cours d’eau, nous trouvons par où passent rats et souris, nous traitons, puis nous refermons les accès.',
  societe: {
    titre: 'Société de dératisation à Ormesson-sur-Marne (94490) : une ville de pavillons entre château et Morbras',
    paras: [
      'Notre société de dératisation intervient à Ormesson-sur-Marne, **10 977 habitants** sur **3,43 km²**, entre **Chennevières-sur-Marne** au nord, **La Queue-en-Brie** à l’est, **Noiseau** au sud-est et **Sucy-en-Brie** au sud-ouest. Le **Morbras** longe le sud-est de la commune et la sépare de Sucy ; le relief va de **39,5 à 105,4 mètres** d’altitude. L’ancien bourg d’**Amboile** a pris le nom d’Ormesson après l’érection du marquisat d’Ormesson, en 1758, puis celui d’Ormesson-sur-Marne en 1927.',
      'Pour un dératiseur, Ormesson est d’abord une ville de **maisons** : **87,6 %** des logements en 2023, et seulement **1 %** de logements sociaux en 2015. **63,8 %** des résidences principales ont été achevées entre 1946 et 1990 (Insee). Les rongeurs y visitent les **jardins**, les **abris**, les **garages**, les **sous-sols** et les **vides sanitaires**. Le nombre d’**appartements** a pourtant plus que doublé, de 226 en 2012 à **528** en 2023 : les **caves**, **parkings** et **locaux à poubelles** des résidences entrent aussi dans notre travail.',
      'Basés à **Saint-Maurice (94)**, nous venons à Ormesson 7 jours sur 7, en urgence (un rat dans la cuisine, une souris dans une chambre d’enfant) comme pour un traitement planifié, en général le jour même et sans majoration le soir, le week-end ni les jours fériés. Un **véhicule discret** est possible sur simple demande. Les [prix d’une dératisation](/tarifs/deratisation) partent de 120 € TTC pour un appartement ; un pavillon se traite sur devis gratuit, établi avant l’intervention. Nous travaillons aussi sur les communes voisines : [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne), [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie) et [dératisation à Noiseau](/deratisation/noiseau).',
      'Nos autres pages pour la ville : [souris à Ormesson-sur-Marne](/souris/ormesson-sur-marne), [cafards à Ormesson-sur-Marne](/cafards/ormesson-sur-marne), [punaises de lit à Ormesson-sur-Marne](/punaises-de-lit/ormesson-sur-marne), [fourmis à Ormesson-sur-Marne](/fourmis/ormesson-sur-marne), [puces à Ormesson-sur-Marne](/puces/ormesson-sur-marne), [acariens à Ormesson-sur-Marne](/acariens/ormesson-sur-marne), [anthrènes à Ormesson-sur-Marne](/anthrenes/ormesson-sur-marne), [chenilles processionnaires à Ormesson-sur-Marne](/chenilles-processionnaires/ormesson-sur-marne), [nid de frelons à Ormesson-sur-Marne](/destruction-nid-frelon/ormesson-sur-marne) et [nid de guêpes à Ormesson-sur-Marne](/destruction-nid-guepes/ormesson-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '10 977', texte: 'habitants (population légale Insee) sur 3,43 km², code postal 94490.', source: ORMESSON_INSEE },
    { valeur: '87,6 %', texte: 'des logements sont des maisons : 3 888 sur 4 441 au recensement de 2023.', source: ORMESSON_LOGEMENT },
    { valeur: '140 ha', texte: 'pour le domaine du château, dont 66 ha de parc classé et 54 ha de golf ; sa pièce d’eau est alimentée par le Morbras.', source: CHATEAU_WIKI },
    { valeur: '1 %', texte: 'de logements sociaux en 2015 : un habitat surtout fait de pavillons et de jardins privés.', source: ORMESSON_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats et les souris à Ormesson-sur-Marne : du Morbras au parc du château',
    intro: 'À Ormesson, les rongeurs suivent l’eau et la verdure : le **Morbras** et l’ancien **moulin d’Amboile**, le **château** et sa pièce d’eau, le **parc classé** et le **golf**, le secteur de l’**église Notre-Dame-de-l’Assomption** et les rues de **pavillons** reliées par des sentiers. Voici ce que chacun de ces secteurs demande à un dératiseur.',
    zones: [
      {
        nom: 'Le Morbras et l’ancien moulin d’Amboile',
        texte: 'Au sud-est, le **Morbras** longe la commune et la sépare de Sucy-en-Brie ; un bras de 600 mètres se partage entre les deux villes. Sur sa rive droite, l’ancien **moulin d’Amboile**, moulin à eau des seigneurs d’Amboile puis d’Ormesson jusqu’à la Révolution, est tombé en ruine en 1892. Le **surmulot**, le rat d’égout, nage et suit les berges : les maisons proches du cours d’eau contrôlent leurs **soupiraux**, leurs **regards** et le pied des murs, surtout après de fortes pluies. Notre traitement commence par retrouver le chemin qui mène de la berge à la maison.',
        photo: { src: '/villes/ormesson-sur-marne/derat-morbras-avenue-maurice-schumann.jpg', alt: 'Le Morbras entre des berges herbeuses et boisées, vu depuis l’avenue Maurice-Schumann à Ormesson-sur-Marne', legende: 'Le Morbras vu depuis l’avenue Maurice-Schumann, à Ormesson-sur-Marne : berges herbeuses, racines et broussailles, le milieu où le surmulot creuse et circule à l’abri.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ruisseau_Morbras_vu_depuis_Avenue_Maurice_Schumann_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg' },
      },
      {
        nom: 'Le château d’Ormesson et sa pièce d’eau',
        texte: 'Bâti à la fin du XVIe siècle en pierre de taille et brique, agrandi vers 1760, le **château d’Ormesson** est classé monument historique depuis 1889, avec un second classement en 1993. Il est entouré d’une **pièce d’eau alimentée par le Morbras**. De l’eau et des abords verts : le surmulot sait en profiter. Le domaine est une propriété privée ; pour les maisons voisines, la bonne réponse se trouve chez soi : postes verrouillés le long des murs, rebouchage des passages et contrôle des regards.',
        photo: { src: '/villes/ormesson-sur-marne/derat-chateau-et-piece-d-eau.jpg', alt: 'Le château d’Ormesson et le pont sur sa pièce d’eau, vus depuis le parc, à Ormesson-sur-Marne', legende: 'Le château d’Ormesson vu depuis son parc : la pièce d’eau qui l’entoure est alimentée par le Morbras, une eau dont le surmulot, bon nageur, tire parti.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ch%C3%A2teau_Ormesson_Marne_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg' },
      },
      {
        nom: 'Le parc du château et le golf du domaine',
        texte: 'Le domaine du château couvre **140 hectares**, dont **66 hectares de parc classé** et **54 hectares de golf** ; une partie du parc s’étend sur Noiseau. Ces grandes pelouses et ces sous-bois abritent **mulots** et **souris**, qui gagnent les maisons voisines quand le froid arrive. **Garages**, **abris de jardin**, **tas de bois** et **vides sanitaires** sont les premiers lieux à protéger : le traitement consiste à boucher les entrées et à placer des pièges sur les trajets, le long des murs.',
        photo: { src: '/villes/ormesson-sur-marne/derat-parc-du-chateau.jpg', alt: 'Pelouses, grands arbres et lierre dans le parc du château, à Ormesson-sur-Marne', legende: 'Le parc du château d’Ormesson : pelouses, sous-bois et lierre forment un grand abri vert, d’où mulots et souris partent vers les jardins voisins à l’automne.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Parc_Ch%C3%A2teau_Ormesson_Marne_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_5.jpg' },
      },
      {
        nom: 'Autour de l’église Notre-Dame-de-l’Assomption',
        texte: 'L’**église Notre-Dame-de-l’Assomption**, commencée en 1764 et agrandie en 1967-1968, garde des dalles funéraires du XIVe au XVIIe siècle. Le bâti ancien est rare à Ormesson : **11 %** des résidences principales sont antérieures à 1946, selon l’Insee. Là où il subsiste, **caves**, murs de pierre et dépendances offrent des cachettes, et un soupirail sans grille suffit à laisser entrer les souris. Nous inspectons chaque accès, traitons, puis posons des grilles et rebouchons à la laine métallique.',
        photo: { src: '/villes/ormesson-sur-marne/derat-eglise-notre-dame-de-l-assomption.jpg', alt: 'Le haut de la façade et le clocheton à horloge de l’église Notre-Dame-de-l’Assomption, à Ormesson-sur-Marne', legende: 'L’église Notre-Dame-de-l’Assomption, commencée en 1764 : dans le bâti ancien en pierre, combles et joints usés offrent des passages aux souris et au rat noir, qui grimpe.', credit: 'Benjism89', licence: 'CC BY-SA 3.0', page: W + 'Ormesson-sur-Marne_-_Church_-_1.jpg' },
      },
      {
        nom: 'Le sentier de Gournay et les rues de pavillons',
        texte: 'Avec **87,6 %** de maisons, l’essentiel d’Ormesson est fait de rues de **pavillons** et de **jardins**, que relient des passages étroits comme le **sentier de Gournay**, entre deux murs de clôture. Pour un rat, murets, haies et clôtures mitoyennes sont des couloirs abrités d’un jardin à l’autre ; un composteur ouvert, des graines sous la mangeoire ou des croquettes dehors suffisent à fixer une colonie. Nous traitons les **terriers** et fermons l’accès aux sous-sols et aux vides sanitaires ([rat dans le vide sanitaire](/blog/rat-vide-sanitaire)).',
        photo: { src: '/villes/ormesson-sur-marne/derat-sentier-de-gournay.jpg', alt: 'Le sentier de Gournay entre deux murs de jardins, à Ormesson-sur-Marne', legende: 'Le sentier de Gournay, à Ormesson-sur-Marne : entre deux murs de clôture, ce type de passage relie les jardins et sert de couloir aux rongeurs, à l’abri des regards.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Sentier_Gournay_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Ormesson-sur-Marne (94490) : notre traitement, de l’appel au contrôle',
    etapes: [
      { t: 'Vous nous décrivez la situation', x: 'Au téléphone ou avec une photo de crottes, d’un trou ou d’un emballage rongé, nous identifions en général le rongeur ([rat ou souris ?](/blog/rat-ou-souris-comment-reconnaitre)). Le prix est annoncé avant le déplacement : dès 120 € TTC pour un appartement, devis gratuit pour un pavillon.' },
      { t: 'Le diagnostic, du jardin aux combles', x: 'Dans un pavillon d’Ormesson, nous suivons le trajet du rongeur : pied des murs et des clôtures, abri, composteur, garage, sous-sol, vide sanitaire, combles. Près du Morbras, nous ajoutons les regards et les soupiraux ; en résidence, les caves et le local à poubelles.' },
      { t: 'Le dispositif choisi avec vous', x: 'Postes d’appâtage fermés à clé, pièges mécaniques ou connectés, ou piège multicapture Ekomille sans raticide pour une [dératisation écologique](/services/deratisation-ecologique), sans biocide, quand un chien, un chat, des enfants ou un potager sont là. Nos techniciens sont certifiés Certibiocide.' },
      { t: 'Rebouchage, suivi et attestation', x: 'Nous rebouchons à la laine métallique, posons des grilles sur les aérations et les soupiraux, puis revenons contrôler les postes jusqu’à l’arrêt des consommations. Vous recevez une attestation d’intervention, et le traitement est garanti 1 an.' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Ormesson-sur-Marne (94490) : les situations typiques d’une ville de pavillons',
    cas: [
      { t: 'Un terrier sous la terrasse ou au pied d’un mur', x: 'Le surmulot creuse sous les dalles, les terrasses et les abris. Un trou net avec une coulée dans la pelouse le signale ; un monticule de terre fait plutôt penser à une taupe ([trou dans le jardin](/blog/trou-dans-le-jardin)). Nous traitons le terrier et coupons la route vers la maison.' },
      { t: 'Des souris dans la cuisine ou les cloisons', x: 'Une souris passe par un jour de la taille d’un stylo, autour d’un tuyau ou sous une porte. Nous trouvons l’entrée avant de traiter. Voir [souris à Ormesson-sur-Marne](/souris/ormesson-sur-marne) et [souris dans la cuisine : que faire ?](/blog/souris-dans-la-cuisine-que-faire).' },
      { t: 'Des bruits la nuit dans les combles', x: 'Le rat noir grimpe et s’installe en hauteur, sous le toit. Nous repérons son accès (branche contre la façade, tuile déplacée, gaine) avant de poser le dispositif, pour ne pas laisser un animal mourir dans l’isolant ([rats dans les combles](/blog/rats-dans-les-combles)).' },
      { t: 'Des câbles rongés dans le garage', x: 'Les incisives d’un rongeur poussent en continu : il ronge gaines et câbles, avec un risque électrique. Dans un garage d’Ormesson, nous identifions d’abord l’animal, puis nous traitons et rebouchons ([câbles de voiture rongés](/blog/rongeur-moteur-voiture-cables)).' },
      { t: 'Des rats près du Morbras après de fortes pluies', x: 'Les maisons proches du cours d’eau voient parfois arriver le surmulot par les regards et les soupiraux. Nous contrôlons ces points, posons des grilles et vous conseillons sur le clapet anti-retour ([rat dans les toilettes](/blog/rat-dans-les-toilettes)).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Ormesson-sur-Marne',
    paras: [
      'Le **règlement sanitaire départemental du Val-de-Marne** (arrêté préfectoral du 26 février 1985) consacre son **article 119** aux rongeurs : **propriétaires**, **syndics**, **bailleurs** et **occupants** doivent empêcher leur installation. Dans une ville où 87,6 % des logements sont des maisons, c’est en général le **propriétaire du pavillon** qui fait appel à une entreprise de dératisation.',
      'Locataire, votre **bailleur** vous doit un logement exempt de nuisibles (loi du 6 juillet 1989, article 6) : signalez-lui les rats **par écrit**, avec photos et dates. Dans les résidences d’appartements, les **caves**, **parkings** et **locaux à poubelles** sont des parties communes : leur traitement se fait à la demande du **syndic** ou du bailleur.',
      'Pour des rats sur la **voie publique**, dans un square ou un espace communal, prévenez la **mairie d’Ormesson-sur-Marne**. Le domaine du château est une propriété privée : un riverain se protège en traitant sa propre parcelle et en fermant ses accès.',
      'Les rongeurs ne s’arrêtent pas à la **rue d’Amboile**, qui sépare Ormesson de Chennevières-sur-Marne. Nous intervenons aussi tout autour : [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne), [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie), [dératisation à Noiseau](/deratisation/noiseau), [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie), [dératisation au Plessis-Trévise](/deratisation/le-plessis-trevise) et [dératisation à Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne).',
    ],
  },
  faq: [
    { q: 'Qui appeler pour des rats à Ormesson-sur-Marne ?', a: 'Une entreprise de dératisation (certains cherchent un « exterminateur ») dont les techniciens sont certifiés Certibiocide. Basés à Saint-Maurice, nous venons à Ormesson 7j/7, en général le jour même, sans majoration le soir ni le week-end. Décrivez la situation ou envoyez une photo : le prix vous est donné avant notre venue ([prix d’une dératisation](/tarifs/deratisation)).' },
    { q: 'Rats dans le jardin à Ormesson-sur-Marne : que faire ?', a: 'Supprimez d’abord ce qui les nourrit : composteur ouvert, graines sous la mangeoire, croquettes dehors. Un terrier au pied d’un mur ou sous une terrasse se traite ensuite avec des postes verrouillés ou des pièges, puis se rebouche pour couper l’accès à la maison ([rat dans le compost](/blog/rat-compost)).' },
    { q: 'La mairie d’Ormesson-sur-Marne s’occupe-t-elle des rats ?', a: 'Sur la voie publique et dans les espaces communaux, oui : signalez-les à la mairie. Chez vous, la dératisation incombe au propriétaire, au syndic ou au bailleur, selon l’article 119 du règlement sanitaire départemental du Val-de-Marne ([dératisation obligatoire](/blog/deratisation-obligatoire-reglement-sanitaire)).' },
    { q: 'Le Morbras attire-t-il les rats à Ormesson ?', a: 'Il offre au surmulot de l’eau et des berges abritées, et ce rat bon nageur suit les cours d’eau et les réseaux. Les maisons proches du Morbras, en limite de Sucy-en-Brie, ont intérêt à contrôler regards, soupiraux et pied des murs, surtout après de fortes pluies ([le mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'Quel prix pour dératiser un pavillon à Ormesson-sur-Marne ?', a: 'Un pavillon se traite sur devis gratuit, établi sur photo avant l’intervention, selon la surface, le jardin, le sous-sol et l’ampleur de l’infestation. Pour un appartement, le tarif part de 120 € TTC, rats ou souris. Garantie 1 an : tous les détails sont sur notre page [prix d’une dératisation](/tarifs/deratisation).' },
    { q: 'Peut-on dératiser sans poison à Ormesson-sur-Marne ?', a: 'Oui. Dans un pavillon avec enfants, chien, chat ou potager, nous proposons pièges mécaniques, piège multicapture Ekomille sans raticide et rebouchage des accès : c’est notre [dératisation écologique](/services/deratisation-ecologique), sans biocide. S’il faut un appât, il reste enfermé dans un poste verrouillé.' },
  ],
  sources: [ORMESSON_INSEE, ORMESSON_LOGEMENT, ORMESSON_WIKI, CHATEAU_WIKI, MORBRAS_WIKI, AMBOILE_WIKI, EGLISE_WIKI, RSD_94],
}
