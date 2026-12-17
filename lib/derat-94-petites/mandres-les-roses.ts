// Dératisation à Mandres-les-Roses (17/12/2026) : page écrite à la main pour la commune.
// Sources : Insee (geo.api.gouv.fr et dossier complet, recensement 2023), Wikipédia (Mandres-les-Roses, gare de Mandres,
// voie verte la Végétale), règlement sanitaire départemental du Val-de-Marne. Cinq photos Wikimedia Commons neuves, regardées une à une.
import type { VilleDeratisation } from '@/lib/villes-deratisation'
import type { RefonteDerat, Source } from '@/lib/refonte-deratisation'

const W = 'https://commons.wikimedia.org/wiki/File:'
const RSD_94: Source = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }
const MANDRES_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94047, Mandres-les-Roses', url: 'https://geo.api.gouv.fr/communes?code=94047&fields=nom,code,codesPostaux,population,surface' }
const MANDRES_LOGEMENT: Source = { label: 'Insee, dossier complet de la commune de Mandres-les-Roses (94047) : logements, période d’achèvement et statut d’occupation, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94047' }
const MANDRES_WIKI: Source = { label: 'Wikipédia, Mandres-les-Roses (plateau de Brie, relief, cours, ferme des Tours Grises, roses et serres, Rosebrie et Roseval, patrimoine)', url: 'https://fr.wikipedia.org/wiki/Mandres-les-Roses' }
const GARE_MANDRES_WIKI: Source = { label: 'Wikipédia, Gare de Mandres (ouverte en 1876, fermée en 1953, « train des roses », voie verte la Végétale)', url: 'https://fr.wikipedia.org/wiki/Gare_de_Mandres' }
const VEGETALE_WIKI: Source = { label: 'Wikipédia, Voie verte la Végétale (3 km de voie verte en milieu boisé sur l’ancienne ligne, jusqu’à l’ancienne gare de Mandres)', url: 'https://fr.wikipedia.org/wiki/Voie_verte_la_V%C3%A9g%C3%A9tale' }

export const base: VilleDeratisation = {
  slug: 'mandres-les-roses',
  nom: 'Mandres-les-Roses',
  a: 'à Mandres-les-Roses',
  code: '94',
  departement: 'Val-de-Marne',
  zoneHref: '/zones/val-de-marne/mandres-les-roses',
  title: 'Dératisation à Mandres-les-Roses (94), intervention 7j/7',
  description: 'Dératisation à Mandres-les-Roses (94520) : rats et souris, de la serre à la maison, intervention 7j/7, dès 120 € TTC, postes verrouillés, devis gratuit.',
  contexte: [
    'Mandres-les-Roses appartient au plateau de Brie et son territoire reste aux deux tiers rural, à la charnière entre la banlieue urbanisée et les plaines agricoles de Seine-et-Marne. Champs, serres et coteau de l’Yerres entourent un vieux village de cours et de fermes.',
    'L’Insee compte 76,7 % de maisons parmi les 1 936 logements (2023), et 9,6 % des résidences principales ont été achevées avant 1919. Granges, caves anciennes, garages et abris de jardin sont les premiers lieux que nous inspectons, avant de reboucher chaque accès.',
  ],
  lieux: ['Cours et caves du vieux village', 'Granges et anciennes fermes', 'Serres et bords de champs', 'Garages et abris de jardin des pavillons'],
  proches: ['Santeny', 'Villecresnes', 'Périgny', 'Boissy-Saint-Léger', 'Brie-Comte-Robert'],
  guides: ['rat-compost', 'souris-par-ou-entrent-elles', 'rat-mode-de-vie'],
  faq: [
    { q: 'Rongeurs dans une serre à Mandres-les-Roses : que faire ?', a: 'Mettez graines, bulbes et terreau dans des bacs fermés, dégagez le pied des parois et des tablettes, puis faites poser des pièges ou des postes verrouillés le long des murs. Une serre reste un abri tempéré toute l’année : nous la suivons jusqu’à ce que les consommations s’arrêtent, avec un relevé à chaque passage.' },
    { q: 'Rats dans une cour commune à Mandres-les-Roses : qui doit agir ?', a: 'Tous les riverains de la cour, ensemble. Les rats passent d’une maison à l’autre par les murs mitoyens, les regards et les jardins : traiter une seule habitation pousse la colonie chez le voisin. Prévenez les autres occupants et, s’il existe un syndic, demandez un traitement de toute la cour en une seule fois.' },
  ],
}

export const refonte: RefonteDerat = {
  maj: '2026-12-17',
  accroche: 'Dératisation à Mandres-les-Roses : cours anciennes, fermes et serres dans un territoire encore aux deux tiers rural. Rats et souris passent du champ au hangar, puis du hangar à la maison ; nous suivons ce chemin, nous traitons là où ils passent, puis nous bouchons chaque entrée.',
  societe: {
    titre: 'Société de dératisation à Mandres-les-Roses (94520) : des cours, des fermes et des serres',
    paras: [
      'Notre société de dératisation se déplace à Mandres-les-Roses, commune de **4 922 habitants** sur **336,5 hectares**, à environ 25 km au sud-est de Paris, sur le **plateau de Brie**. Son territoire est **encore aux deux tiers rural**. Le centre du village se tient à **90 m** d’altitude ; le terrain descend jusqu’à **39 m** au bord de l’**Yerres** et remonte à **97 m** à la limite de Santeny. Pour un dératiseur, c’est une commune de lisières, où champs, serres, coteau et jardins se touchent.',
      'Son nom dit son activité : par décret du 10 octobre 1958, la commune a ajouté à son nom celui de la fleur cultivée sur ses terres. Sur des terres de culture sont nés deux lotissements à vocation horticole et maraîchère, **Rosebrie** et **Roseval**. Côté logement, l’Insee compte **76,7 %** de **maisons** sur **1 936 logements** (2023), et **9,6 %** des résidences principales datent d’avant 1919 : le vieux village garde ses **cours** et ses **puits**, cités parmi le patrimoine de la commune.',
      'Pour une urgence comme pour une visite de prévention, nous partons de **Saint-Maurice (94)**, **7j/7**, en général le jour même, sans majoration le soir, le week-end ni les jours fériés. Nos techniciens sont certifiés **Certibiocide**. Le tarif commence à **120 € TTC** pour un appartement ; pour une maison, une grange ou une serre, le devis est gratuit, établi sur photo avant l’intervention (voir le [prix d’une dératisation](/tarifs/deratisation)). La même méthode s’applique à la [dératisation à Santeny](/deratisation/santeny), à la [dératisation à Villecresnes](/deratisation/villecresnes) et à la [dératisation à Brie-Comte-Robert](/deratisation/brie-comte-robert).',
      'Nos autres pages pour la ville : [souris à Mandres-les-Roses](/souris/mandres-les-roses), [punaises de lit à Mandres-les-Roses](/punaises-de-lit/mandres-les-roses), [fourmis à Mandres-les-Roses](/fourmis/mandres-les-roses), [puces à Mandres-les-Roses](/puces/mandres-les-roses), [acariens à Mandres-les-Roses](/acariens/mandres-les-roses), [anthrènes à Mandres-les-Roses](/anthrenes/mandres-les-roses), [chenilles processionnaires à Mandres-les-Roses](/chenilles-processionnaires/mandres-les-roses), [nid de frelons à Mandres-les-Roses](/destruction-nid-frelon/mandres-les-roses), [nid de guêpes à Mandres-les-Roses](/destruction-nid-guepes/mandres-les-roses) et [toutes nos interventions à Mandres-les-Roses](/zones/val-de-marne/mandres-les-roses).',
    ],
  },
  chiffres: [
    { valeur: '4 922', texte: 'habitants (population légale Insee) sur 336,5 hectares, code postal 94520.', source: MANDRES_INSEE },
    { valeur: '76,7 %', texte: 'des 1 936 logements de la commune sont des maisons (recensement 2023).', source: MANDRES_LOGEMENT },
    { valeur: '9,6 %', texte: 'des résidences principales ont été achevées avant 1919, soit 173 logements (recensement 2023).', source: MANDRES_LOGEMENT },
    { valeur: '39 à 97 m', texte: 'd’altitude, du bord de l’Yerres à la limite de Santeny ; le centre du village est à 90 m.', source: MANDRES_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats et les souris à Mandres-les-Roses : des cours anciennes aux serres',
    intro: 'Le vieux Mandres s’est organisé en **cours**, des travées de maisons de colons bordées de jardins cultivés. Autour : les **fermes**, les **serres** et les champs, l’ancienne **voie ferrée** devenue voie verte, puis le **coteau de l’Yerres**. Voici les cinq secteurs où le dératiseur cherche d’abord le passage des rongeurs.',
    zones: [
      {
        nom: 'La Grand’cour et les cours du vieux village',
        texte: 'Les **cours** sont la marque de Mandres : des travées de maisons regroupées autour d’un espace commun, à l’origine bordées de jardins cultivés. Près de l’église, la **cour des Thibault** rappelle l’endroit où des ermites s’installèrent au Moyen Âge. Pour un rat, une cour forme un seul territoire : murs mitoyens, caves voisines, **regards** et canalisations partagés. Quand une maison est touchée, nous inspectons la cour entière et proposons un traitement coordonné entre voisins.',
        photo: { src: '/villes/mandres-les-roses/derat-grand-cour.jpg', alt: 'Allée de la Grand’cour avec regards au sol et vieux mur de pierre à Mandres-les-Roses', legende: 'La Grand’cour : une allée commune, des regards au sol et un vieux mur de pierre. Dans une cour partagée, un rat circule d’une maison à l’autre par les murs et les réseaux.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Grand_Cour_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg' },
      },
      {
        nom: 'La ferme des Tours Grises et les anciennes fermes',
        texte: 'Édifiée vers **1145**, la **ferme des Tours Grises**, dite **ferme de Monsieur**, est inscrite aux monuments historiques, et ses bâtiments ont accueilli la municipalité. Le village conserve d’autres bâtiments agricoles en pierre. Dans une grange ou une remise, bois empilé, matériel et sacs de grain offrent abri et nourriture, et les grandes portes laissent des jours au ras du sol. Le grain attire les animaux depuis longtemps : en 1789, le cahier de doléances demandait déjà que les pigeons soient enfermés pendant la saison des récoltes.',
        photo: { src: '/villes/mandres-les-roses/derat-ferme-de-la-mothe.jpg', alt: 'Bâtiment de ferme en pierre aux volets rouges, ferme de la Mothe à Mandres-les-Roses', legende: 'La ferme de la Mothe : murs de pierre, grandes portes de bois et végétation grimpante. Le rat noir monte par la verdure jusqu’au toit, la souris se glisse sous une porte mal ajustée.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ferme_Mothe_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg' },
      },
      {
        nom: 'Les serres et les champs du chemin d’Yerres-à-Brie',
        texte: 'Dans les années 1860, des descendants de vignerons adoptent la **rose en plein champ** ; les premières **serres vitrées et chauffées** arrivent dans les années 1930, puis la hausse du **fioul** de 1974 frappe durement les rosiéristes. Le long du **chemin d’Yerres-à-Brie**, un champ de céréales fait face à des serres. Pour les rongeurs, c’est un garde-manger l’été et un abri à la mauvaise saison : à l’automne, le **mulot** entre dans les maisons, et le **surmulot** creuse ses terriers en bordure de culture.',
        photo: { src: '/villes/mandres-les-roses/derat-chemin-d-yerres-a-brie.jpg', alt: 'Chemin d’Yerres-à-Brie entre un champ de céréales et des serres à Mandres-les-Roses', legende: 'Le chemin d’Yerres-à-Brie : un champ d’un côté ; de l’autre, des serres, des gravats et des branchages. Ces dépôts au pied des bâtiments servent de refuge aux rongeurs entre deux saisons.', credit: 'Chabe01 (tags et promeneurs floutés)', licence: 'CC BY-SA 4.0', page: W + 'Chemin_Yerres_Brie_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg' },
      },
      {
        nom: 'La Végétale, sur l’ancienne voie ferrée de la gare de Mandres',
        texte: 'Ouverte en 1876, la **gare de Mandres** avait été construite à l’écart, « déportée d’un bon kilomètre hors du village ». À partir de 1897, le train du soir emportait les roses des rosiéristes vers les Halles de Paris : on l’a appelé le « **train des roses** ». La gare a fermé en 1953, et l’ancienne voie est devenue un chemin pour piétons et cyclistes : sur 3 km, la **Végétale** (anciennement Tégéval) y court en milieu boisé jusqu’à l’ancienne gare. Talus, broussailles et lisières relient bois et jardins, et les rongeurs empruntent ce couloir comme les promeneurs.',
        photo: { src: '/villes/mandres-les-roses/derat-tegeval.jpg', alt: 'Allée stabilisée de la Végétale entre sous-bois et hautes herbes à Mandres-les-Roses', legende: 'La Végétale à Mandres-les-Roses : une allée stabilisée bordée de sous-bois et d’herbes hautes. Ces lisières continues conduisent les rongeurs jusqu’aux fonds de jardin.', credit: 'VVVCFFrance (promeneurs floutés)', licence: 'CC BY-SA 4.0', page: W + 'T%C3%A9g%C3%A9val_%C3%A0_Mandres-les-Roses.jpg' },
      },
      {
        nom: 'Le coteau de l’Yerres et la plaine des Vinots',
        texte: 'Au Moyen Âge, les ermites de Mandres mettaient déjà en valeur le **coteau de l’Yerres** et la **plaine des Vinots**. Le terrain descend du centre du village (90 m) jusqu’à la rivière (39 m), côté Essonne. Sentiers bordés de haies épaisses, bacs à ordures le long des chemins, talus en pente : le **surmulot**, qui vit près de l’eau et creuse des terriers, peut remonter jusqu’aux maisons du bas. Poubelles fermées, pied des haies dégagé et grilles sur les aérations limitent son installation.',
        photo: { src: '/villes/mandres-les-roses/derat-sentier-des-sources-des-vinots.jpg', alt: 'Sentier des Sources-des-Vinots entre deux haies épaisses à Mandres-les-Roses', legende: 'Le sentier des Sources-des-Vinots : haies hautes et denses, bacs à ordures au bord du chemin. Un couvert continu et des déchets à portée suffisent à retenir une colonie.', credit: 'Chabe01 (plaque floutée)', licence: 'CC BY-SA 4.0', page: W + 'Sentier_Sources_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Mandres-les-Roses (94520) : notre méthode, de la cour au hangar',
    etapes: [
      { t: 'Photo et prix avant de venir', x: 'Une photo de crottes, de terre remuée au pied d’un mur ou d’un sac de grain éventré suffit : nous reconnaissons rat, souris ou mulot. Le prix est fixé avant l’intervention, dès 120 € TTC pour un appartement, sur devis gratuit pour une maison, une grange ou une serre.' },
      { t: 'Le tour complet des bâtiments', x: 'Dans une cour, nous examinons les regards, les murs mitoyens et les caves voisines ; dans une ferme ou une serre, le pied des parois, les portes et les stocks ; dans un pavillon, le garage, le vide sanitaire et les combles.' },
      { t: 'Un traitement choisi pour le lieu', x: 'Postes d’appâtage fermés à clé, pièges mécaniques, pièges connectés qui signalent chaque capture, ou [dératisation écologique](/services/deratisation-ecologique) : sans biocide ni raticide, avec le piège multicapture Ekomille. Nous privilégions cette option près d’un potager, d’un poulailler ou d’animaux.' },
      { t: 'Fermer, contrôler, garantir', x: 'Les passages sont bouchés à la laine métallique, les aérations et soupiraux reçoivent des grilles, puis nous revenons contrôler jusqu’à ce que les consommations cessent. Attestation d’intervention, garantie 1 an, et véhicule discret si vous le souhaitez.' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Mandres-les-Roses (94520) : les situations propres à un village horticole',
    cas: [
      { t: 'Des rats dans une grange ou une remise', x: 'Grain, granulés, bois empilé et matériel offrent abri et nourriture. Nous rangeons avec vous ce qui doit l’être en bacs fermés, posons des postes verrouillés le long des murs et rebouchons le bas des portes. Le suivi continue jusqu’à l’arrêt complet des consommations.' },
      { t: 'Des souris et des mulots dans la maison à l’automne', x: 'Après les moissons et aux premiers froids, les rongeurs des champs se rapprochent des habitations : le mulot entre dans les maisons à l’automne, la souris domestique s’installe dans les cloisons. Pour aller plus loin : [par où entrent les souris](/blog/souris-par-ou-entrent-elles), puis notre page [souris à Mandres-les-Roses](/souris/mandres-les-roses).' },
      { t: 'Une colonie installée dans une cour commune', x: 'Quand plusieurs maisons partagent murs, caves et canalisations, traiter une seule habitation ne suffit pas : la colonie se réfugie chez le voisin le temps du traitement. Nous proposons un traitement coordonné, avec des postes sur chaque point de passage et un calendrier de contrôle commun.' },
      { t: 'Des rongeurs dans une serre ou un hangar horticole', x: 'Une serre offre chaleur et nourriture : graines, bulbes, jeunes plants. Pour un professionnel, nous installons des postes numérotés, un plan de localisation et un registre des passages, avec attestation et contrat de suivi. Voir [dératisation des professionnels](/professionnels).' },
      { t: 'Des rats attirés par le composteur ou le poulailler', x: 'Restes de cuisine, grain des poules et fruits tombés retiennent les rats au jardin. Le rat se reproduit toute l’année, et une femelle surmulot peut avoir 3 à 5 portées par an dès 8 semaines (Ville de Paris) : agissez dès les premiers signes. Voir [rats dans le compost](/blog/rat-compost).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Mandres-les-Roses',
    paras: [
      'Le texte de référence est l’**article 119** du **règlement sanitaire départemental du Val-de-Marne** (arrêté préfectoral du 26 février 1985) : propriétaires, syndics, bailleurs et occupants doivent empêcher l’introduction des rongeurs et faire détruire ceux qui sont installés. À Mandres-les-Roses, **72,6 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023) : l’appel à une entreprise de dératisation lui revient d’abord.',
      'Dans une cour partagée ou une copropriété, le **syndic** fait traiter les parties communes : caves, cours, locaux à poubelles. Les logements sociaux (**10,9 %** des résidences principales en 2023) relèvent du **bailleur**. Locataire, rappelez à votre bailleur que la loi du 6 juillet 1989 (article 6) l’oblige à fournir un logement exempt de nuisibles, et écrivez-lui en joignant photos et dates.',
      'Rats dans une rue ou sur un chemin communal : prévenez la **mairie de Mandres-les-Roses**, compétente pour la voie publique. Pour une exploitation horticole ou un commerce, nous établissons un contrat de suivi, avec des passages hors des heures d’ouverture.',
      'Nous intervenons aussi tout autour : [dératisation à Villecresnes](/deratisation/villecresnes), [dératisation à Santeny](/deratisation/santeny), [dératisation à Périgny](/deratisation/perigny), [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie), [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger) et [dératisation à Brie-Comte-Robert](/deratisation/brie-comte-robert).',
    ],
  },
  faq: [
    { q: 'Qui appeler pour des rats à Mandres-les-Roses ?', a: 'Un dératiseur certifié Certibiocide, que l’on appelle aussi exterminateur, et qui vous donne son prix avant de se déplacer. Nous couvrons Mandres-les-Roses 7j/7, y compris en urgence, depuis Saint-Maurice (94), en général le jour même et sans majoration le week-end. Envoyez-nous une photo : nous identifions le rongeur et fixons un créneau ([notre service de dératisation](/services/deratisation)).' },
    { q: 'Rats dans le jardin à Mandres-les-Roses : que faire ?', a: 'Commencez par leur retirer toute nourriture : composteur ouvert, grain des poules, fruits tombés, croquettes laissées dehors. Repérez les terriers au pied des murs et des abris, sans y glisser de raticide acheté en magasin ([les risques pour chiens et chats](/blog/raticide-chien-chat-risques)). Nous traitons ensuite avec des postes verrouillés ou le piège Ekomille.' },
    { q: 'La mairie de Mandres-les-Roses s’occupe-t-elle des rats ?', a: 'Pour la voie publique et les chemins communaux, oui ; pour une propriété privée, non. Chez vous, la lutte contre les rongeurs revient au propriétaire, au syndic ou au bailleur, selon l’article 119 du règlement sanitaire départemental du Val-de-Marne. Signalez tout de même en mairie un foyer visible dans la rue.' },
    { q: 'Les serres et les champs attirent-ils les rongeurs à Mandres-les-Roses ?', a: 'Oui : graines, récoltes et abris tempérés nourrissent et protègent souris, mulots et rats. À l’automne, le mulot gagne les maisons voisines. Les habitations en bordure de culture doivent surveiller les portes de garage, les aérations et les passages de tuyaux ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).' },
    { q: 'Quel est le prix d’une dératisation à Mandres-les-Roses ?', a: 'Un appartement envahi par des rats ou des souris se traite dès 120 € TTC. Pour une maison, une grange, une serre ou un commerce, le devis est gratuit et donné avant l’intervention, sur photo. Garantie 1 an ; désinfection possible dès 150 € après le passage des rongeurs. Tous les détails : [prix d’une dératisation](/tarifs/deratisation).' },
    { q: 'Souris dans la maison à Mandres-les-Roses : comment faire ?', a: 'Repérez les crottes de quelques millimètres le long des plinthes et dans les placards, puis cherchez par où la souris entre, car un trou gros comme un stylo lui ouvre la maison. Nous plaçons des pièges sur ses trajets et rebouchons les accès à la laine métallique. Plus de conseils sur notre page [souris à Mandres-les-Roses](/souris/mandres-les-roses).' },
  ],
  sources: [MANDRES_INSEE, MANDRES_LOGEMENT, MANDRES_WIKI, GARE_MANDRES_WIKI, VEGETALE_WIKI, RSD_94],
}
