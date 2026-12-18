// Puces à Orly : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94054) et dossier maquettes/outils/derat-blocs/dossiers/orly.txt (extraits Wikipédia).
// L’extrait Wikipédia d’Orly ne liste pas les communes limitrophes : voisines retenues car confirmées par d’autres dossiers
// (Thiais : Orly au sud ; Choisy-le-Roi : Orly au sud-ouest ; Villeneuve-le-Roi : « ses voisins, Villeneuve-Saint-Georges et Orly »).
// Paray-Vieille-Poste (limitrophe d’après son dossier) n’a pas de page puces. Écartés : nombres de logements sociaux de la
// Pierre au Prêtre et des Tilleuls (absents de l’extrait), quartier des Navigateurs (absent de l’extrait), personnes,
// club et fondation cités par Wikipédia, exploitant de l’aéroport.
// Faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94054', 'Orly')
const WIKI_O = wiki('Orly', 'plaine, coteau et plateau, quartiers, grand ensemble, logement en 2019, église Saint-Germain, urbanisation de 1956, RER C et tramways T7 et T9')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Appartement du grand ensemble où l’on se fait piquer sans chat ni chien, pavillon du Bas Clos dont le chien fouille le jardin, logement libéré près de la gare des Saules, maison du Vieil Orly rouverte après l’été : entre l’aéroport et la Seine, les puces d’Orly ont plusieurs origines. Nous trouvons d’abord la bonne, puis nous traitons le logement entier, du parquet au canapé.',
  societe: {
    titre: 'Société de désinsectisation à Orly (94310) : entre aéroport et Seine, des puces cachées dans l’habitat',
    paras: [
      'Le territoire d’Orly s’étire perpendiculairement à la rive droite de la Seine, décrit Wikipédia : plaine alluviale près du fleuve, coteau, puis plateau de Longboyau, que les terrains de l’aéroport occupent en partie. Sur **6,69 km²** vivent **24 658 Orlysiens** (Insee). En 2019, **80,4 %** des logements étaient des appartements et **18,3 %** des maisons individuelles : grand ensemble d’un côté, quartiers pavillonnaires de l’autre, et pour chaque type d’habitat ses propres cachettes à puces.',
      'Les puces, imagine-t-on, vivent sur le chien ou le chat. En réalité, selon la fiche Wikipédia de la puce du chat, l’animal n’en porte que **5 %** ; les **95 %** restants sont dans la maison, à l’état d’œufs, de larves et de cocons. C’est ce stock que vise notre **société de désinsectisation**, pendant que le vétérinaire s’occupe de l’animal.',
      'Depuis **Saint-Maurice**, nos techniciens **Certibiocide** se rendent à Orly sept jours sur sept, soirées et week-ends compris. Les rongeurs, qui peuvent introduire des puces par les caves, relèvent de nos pages [dératisation à Orly](/deratisation/orly) et [souris à Orly](/souris/orly) ; et si vous hésitez avec un autre insecte piqueur, voyez [punaises de lit à Orly](/punaises-de-lit/orly).',
    ],
  },
  chiffres: [
    { valeur: '80,4 %', texte: 'des logements d’Orly étaient des appartements en 2019, d’après Wikipédia : caves, halls et locaux partagés, que rongeurs et chats errants peuvent occuper, et d’où des puces gagnent parfois les étages.', source: WIKI_O },
    { valeur: '3 686 hab/km²', texte: 'à Orly (24 658 habitants sur 6,69 km², Insee), commune dont l’aéroport occupe une partie du territoire. Résidences et pavillons y abritent chiens et chats toute l’année.', source: GEO },
    { valeur: '33 cm', texte: 'c’est la longueur d’un bond de puce, pour 18 cm en hauteur : assez pour atteindre une cheville depuis le tapis, rarement plus haut.', source: WIKI_FLEA },
    { valeur: '15 à 27 %', texte: 'c’est tout ce que l’aspirateur extrait des larves d’une moquette, alors qu’il en retire environ neuf œufs sur dix. Le reste se traite au produit.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Orly : cinq lieux, du Vieil Orly aux sous-bois du parc Georges-Méliès',
    intro: 'Wikipédia détaille plus d’une quinzaine de quartiers à Orly : le **Vieil Orly**, cœur ancien ; des secteurs pavillonnaires (**Georges Méliès**, **Cité Jardin**, **les Sentiers**, **Grignon**, **Parc de la Cloche**, **Bas Clos**) ; le **Fer à Cheval**, autour de la place Gaston-Viens ; les quartiers du grand ensemble (**Pierre au Prêtre**, **Hautes Bornes**, **Calmette**, **Tilleuls**, **Aviateurs**) ; des zones d’activités (**SENIA**, **Chaudronniers**, **Clos Pantin**). Voici cinq lieux photographiés et ce qu’ils disent des puces.',
    zones: [
      {
        nom: 'Le Vieil Orly et l’église Saint-Germain',
        texte: 'Place du Maréchal-Leclerc, l’**église Saint-Germain** est, selon Wikipédia, le plus vieil édifice de la commune ; sa tour carrée, la partie la plus ancienne, est restée « écrasée » depuis le siège de **1360**, pendant la guerre de Cent Ans. Le **Vieil Orly**, centre ancien de la ville, rappelle le bourg de 982 habitants recensé en 1896. Dans une maison ancienne, un plancher aux joints ouverts ou une cave fraîche peuvent abriter larves et cocons loin des regards. Avant tout produit, nous demandons où dort l’animal et s’il descend à la cave, puis nous traitons lattes, plinthes et sous-sol en conséquence.',
        photo: photoVille('orly', 'eglise-saint-germain.jpg', 'Le chevet de l’église Saint-Germain dans le Vieil Orly', 'Le chevet de l’**église Saint-Germain**, au Vieil Orly : dans une maison ancienne, joints de plancher et cave fraîche abritent larves et cocons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Germain_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La cité de la Sablière et l’habitat collectif',
        texte: 'Balcons, portes de garage, pelouse : la **cité de la Sablière** montre l’Orly des immeubles. La ville a changé de visage à partir de 1956, quand immeubles et cités ont remplacé champs de blé, plantes médicinales et vignes ; les quartiers du grand ensemble (Pierre au Prêtre, Aviateurs, Hautes Bornes, Calmette, Tilleuls) sont classés en zone franche urbaine, et la Pierre au Prêtre comme les Aviateurs sont en rénovation. En immeuble, une infestation sans animal invite à regarder sous ses pieds : rongeurs dans les caves, chat errant dans un local peuvent apporter des puces jusqu’aux logements (NPIC). Nous cherchons ces indices avant de traiter, et proposons si besoin une intervention contre les [souris à Orly](/souris/orly).',
        photo: photoVille('orly', 'cite-sabliere.jpg', 'Immeuble à balcons, portes de garage et pelouse dans la cité de la Sablière à Orly', 'Un immeuble à balcons de la **cité de la Sablière** : en habitat collectif, des puces sans animal conduisent d’abord aux caves et aux locaux communs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Sabli%C3%A8re_-_Orly_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Le parc Georges-Méliès, ses allées et ses sous-bois',
        texte: 'Allées sablées sous les grands arbres, pelouse arrondie, ruisseau entre deux berges plantées, sous-bois couverts de lierre : le **parc Georges-Méliès** offre aux promeneurs, et à leurs chiens, des ambiances contrastées. C’est ce contraste qui compte pour les puces. Sur la pelouse en plein soleil, les jeunes puces se dessèchent ; sous le lierre, à l’ombre humide, elles trouvent de quoi survivre (NPIC). Un chien qui s’attarde dans le sous-bois peut y croiser un animal sauvage ou un chat errant et rentrer avec quelques adultes, qui pondent ensuite dans le logement.',
        photo: photoVille('orly', 'parc-georges-melies-sous-bois.jpg', 'Une allée longeant un sous-bois couvert de lierre au parc Georges-Méliès', 'Une allée le long du **sous-bois couvert de lierre** du parc Georges-Méliès : l’ombre humide convient aux jeunes puces, le plein soleil les dessèche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Georges_M%C3%A9li%C3%A8s_-_Orly_(FR94)_-_2022-06-05_-_2.jpg'),
      },
      {
        nom: 'Le clos des Vignes et les jardins des pavillons',
        texte: 'Rangs de vigne et allée de terre : le **clos des Vignes** garde la mémoire du passé agricole d’Orly, dont Wikipédia mentionne aussi le moulin, le four et le pressoir d’autrefois. Entre 1910 et 1938, des centaines de pavillons ont été bâtis, et les quartiers de maisons prolongent aujourd’hui ce lien avec la terre. Dans un jardin, une terre nue au soleil dessèche les jeunes puces ; ce sont les coins ombragés (dessous de terrasse, abri, pied de haie) où dorment les chats du voisinage qui posent problème. Le chien de la maison s’y couche et rapporte des puces au salon. Nous traitons la maison et vous aidons à repérer ces recoins.',
        photo: photoVille('orly', 'clos-des-vignes.jpg', 'Rangs de vigne et allée de terre au clos des Vignes à Orly', 'Les **rangs du clos des Vignes** : une terre exposée au soleil dessèche les jeunes puces, à l’inverse des recoins ombragés des jardins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Clos_Vignes_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La place du 8-Mai-1945 et son bassin',
        texte: 'Jets d’eau et massifs fleuris : la **place du 8-Mai-1945** soigne le décor urbain. Au fil de son développement, Orly s’est dotée de ses équipements, ceux qui permettaient de « créer la ville », écrit Wikipédia : écoles, gymnases, centres médicaux, centre culturel, centre équestre et espaces verts protégés. Au-delà des places et des parcs, c’est en réalité dans le logement que se joue une infestation : une femelle pond environ **25 œufs par jour**, entre 1 000 et 2 000 sur sa vie, et ces œufs, comme les larves et les cocons qui suivent, s’accumulent dans le panier, le tapis et les fentes du plancher plutôt que sur l’animal.',
        photo: photoVille('orly', 'plan-eau-8-mai.jpg', 'Bassin à jets d’eau bordé de massifs fleuris, place du 8-Mai-1945 à Orly', 'Le **bassin de la place du 8-Mai-1945** et ses massifs : en ville, une infestation de puces se joue d’abord à l’intérieur des logements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Plan_Eau_Place_8_Mai_1945_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Orly : adulte, larve, cocon, piqûres, savoir les reconnaître',
    intro: 'Personne ne voit d’abord une larve ou un cocon. On remarque un animal qui se mordille, des démangeaisons sur les jambes, parfois un insecte minuscule qui disparaît d’un saut. Ces quatre photos servent de repère ; une image envoyée sur WhatsApp, et nous confirmons gratuitement.',
    items: [
      {
        nom: 'La puce adulte, minuscule et sauteuse',
        texte: 'Brun foncé, **1 à 3 mm**, privée d’ailes, aplatie latéralement (NPIC) : l’adulte se reconnaît surtout à ses sauts, **18 cm** de haut pour **33 cm** de long. Les puces du chat composent plus de **90 %** de celles que l’on trouve sur chiens et chats. Et l’adulte n’est que la pointe de l’iceberg : **5 %** de la population, contre **50 %** d’œufs, **35 %** de larves et **10 %** de cocons.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte, de quelques millimètres : c’est elle qui bondit du tapis vers les chevilles dans un logement orlysien.' },
      },
      {
        nom: 'La larve, dans la poussière et les fibres',
        texte: 'Blanchâtre, sans pattes, allongée, la larve se tient loin de l’animal : dans la poussière d’un dessous de lit, la trame d’un tapis, une rainure de plancher, le fond du panier. Elle représente un bon tiers de la population (**35 %**). Contre elle, l’aspirateur manque d’efficacité : il en retire **15 à 27 %**, quand il ramasse environ **90 %** des œufs. Le régulateur de croissance pulvérisé au sol empêche les survivantes de devenir adultes.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement d’Orly, elle grandit sous le lit ou dans le tapis, jamais sur l’animal.' },
      },
      {
        nom: 'Le cocon, qui peut attendre un an',
        texte: 'La larve achève sa croissance dans un **cocon** collé à une plinthe, sous un meuble ou dans un recoin, où elle se transforme. Environ **10 %** d’une population se trouve à ce stade. Si l’air reste frais, l’adulte formé peut demeurer à l’intérieur **jusqu’à 12 mois**, selon l’université de Californie : c’est lui qui surprend les familles au retour de vacances, et lui encore qui sort pendant les deux semaines suivant un traitement avec régulateur de croissance.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** contre une plinthe : dans un logement orlysien inoccupé, ils attendent l’arrivée d’habitants.' },
      },
      {
        nom: 'Les piqûres, à hauteur de saut',
        texte: 'Des boutons rouges en petits groupes, qui démangent, sur les **pieds**, les **chevilles** et les **mollets** : c’est la hauteur qu’atteint la puce d’un bond depuis le sol. D’autres insectes laissent des marques différentes, et notre outil [identifier un nuisible](/identifier-nuisible) aide à les départager. Si une piqûre vous préoccupe, consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées au bas de la jambe, à hauteur de saut.' },
      },
    ],
  },
  local: {
    titre: 'Orly au quotidien : grand ensemble, pavillons, emménagements et retours d’été',
    paras: [
      'Le grand ensemble d’abord. Il est né de la croissance de la fin des années 1950, quand Orly devait loger en urgence des familles démunies, et réunit aujourd’hui la Pierre au Prêtre, les Hautes Bornes, Calmette, les Tilleuls et les Aviateurs, à l’est et au nord-est de la ville. Dans ces immeubles, caves, locaux à déchets et halls sont partagés : un rongeur installé au sous-sol, un chat errant abrité sous un escalier peuvent apporter des puces dans le bâtiment, et des logements sans animal se mettent à piquer. Traiter un appartement isolé ne suffit pas si la source reste en place : nous transmettons nos constats au bailleur, qui peut faire intervenir une [dératisation à Orly](/deratisation/orly).',
      'Les pavillons ensuite. Orly garde plusieurs quartiers de maisons : **Georges Méliès** entre le centre ancien et l’aéroport, la **Cité Jardin** à l’extrême ouest, **les Sentiers** et **Grignon** au nord, le **Parc de la Cloche** au sud, le **Bas Clos** à l’est. Jardin, terrasse, abri, niche : le chat d’un voisin qui dort à l’ombre y laisse des œufs, que le chien de la famille rapporte à l’intérieur. Le soleil dessèche les jeunes puces (NPIC) ; dégager ces coins sombres compte autant que le traitement de la maison.',
      'Les emménagements, troisième source. En 2019, Wikipédia relevait **4,6 %** de logements vacants à Orly et **32,5 %** d’habitants propriétaires de leur logement : la location y tient une large place. Quand un logement se libère, des cocons laissés par l’animal de l’occupant précédent peuvent rester dans le sol, et l’université du Kentucky observe que, dans un logement vide, la sortie des adultes peut être retardée jusqu’à l’arrivée de nouveaux occupants. Que vous arriviez près des gares RER des **Saules** ou d’**Orly-Ville**, ou d’une station des tramways **T7** et **T9**, photographiez les piqûres et écrivez au bailleur.',
      'Reste le calendrier. Le cycle de la puce dure de **12 à 174 jours** selon la température et l’humidité, et une puce formée patiente jusqu’à un an dans son cocon au frais. Partir tout l’été ne vide donc pas un logement de ses puces : au retour, ce sont les premiers rentrés qui se font piquer. Aspirez chaque pièce dès l’arrivée, sac jeté dehors, puis appelez-nous si les boutons continuent ; la marche à suivre est détaillée dans [puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide). Pas d’animal à la maison ? Les autres pistes sont réunies dans [puces à la maison sans animal](/blog/puces-maison-sans-animal).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Orly (94310) : comment nous procédons',
    etapes: [
      { t: 'Premier contact : situer la source', x: 'Quatre questions d’abord : un animal vit-il chez vous, depuis quand occupez-vous les lieux, revenez-vous de congés, avez-vous rapporté un meuble d’occasion ? Puis une photo de l’insecte ou des piqûres, pour confirmer la puce et vous indiquer le prix : **dès 120 € TTC** pour un appartement, devis pour une maison ou un local professionnel ([nos prix anti-puces](/tarifs/puces)).' },
      { t: 'Inspection : suivre l’animal à la trace', x: 'Le technicien démarre au panier, au coussin ou au fauteuil où dort l’animal, puis passe en revue ses trajets : tapis, canapé, dessous de lit, plinthes, lames du plancher. En maison, il visite la cave, les combles et les coins du jardin ; dans le grand ensemble, il cherche des indices de rongeurs aux abords des caves. Faute d’animal, c’est là que la cause se révèle.' },
      { t: 'Traitement : produit au sol, vapeur sur les tissus', x: 'Nous appliquons un **insecticide professionnel combiné à un régulateur de croissance** sur le plancher, au bas des murs et sur les textiles d’ameublement : il élimine les adultes et bloque la croissance des œufs et des larves. La **vapeur sèche** prend le relais sur le canapé, les coussins et le couchage. Le vétérinaire traite l’animal, nous ne le faisons pas : notre passage est calé sur sa consultation.' },
      { t: 'Suivi : aspirer, patienter, nous rappeler si besoin', x: 'Comptez environ deux semaines de sorties résiduelles. Aspirez chaque jour ou tous les deux jours, sans lessiver les sols, et jetez le sac à l’extérieur. Encore des puces après **quatre semaines** ? Un nouveau traitement peut être nécessaire, selon l’université du Kentucky : nous revenons **si besoin**, couverts par la **garantie 1 an**. Attestation remise pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Orly (94310) : cinq situations type',
    cas: [
      { t: 'Piqué au rez-de-chaussée, sans animal', x: 'Un appartement bas dans le grand ensemble, aucun animal, et des boutons qui reviennent chaque semaine. En cave, des traces de rongeurs. Nous traitons le logement, rédigeons un constat et vous aidons à le transmettre au bailleur, qui doit traiter la source dans les communs.' },
      { t: 'Le pavillon et le chien qui creuse au jardin', x: 'Le chien passe ses après-midi dans le jardin, sous la terrasse où un chat voisin a ses habitudes. Les œufs laissés à l’ombre finissent dans la maison. Nous traitons l’intérieur, puis vous montrons quels recoins dégager pour faire entrer la lumière.' },
      { t: 'Le logement repris près d’une gare', x: 'Remise des clés, aucun animal, et dès la première nuit des démangeaisons aux chevilles. L’ancien occupant avait un chat ; ses cocons dormaient dans la moquette. Nous traitons sols et textiles, et l’attestation remise appuie votre demande auprès du propriétaire.' },
      { t: 'La maison du Vieil Orly rouverte en septembre', x: 'Après deux mois de fermeture, la maison semble saine, jusqu’au premier soir. Les puces formées avaient attendu, enfermées au frais. Nous traitons toutes les pièces où vivait l’animal avant les vacances et laissons un programme d’aspiration pour la quinzaine.' },
      { t: 'Le chat qui ne sort jamais', x: 'Un chat d’appartement se gratte sans jamais mettre le nez dehors : puces d’un occupant précédent, d’un meuble chiné ou d’un rongeur passé par les caves. Le vétérinaire traite le chat, nous traitons le logement dans la même fenêtre, griffoir et panier compris, pour couper le cycle.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Orly : qui paie le traitement, du locataire au bailleur social ?',
    paras: [
      'La loi du 6 juillet 1989, en son article 6, oblige le bailleur à fournir un logement débarrassé de toute espèce nuisible et de tout parasite ; service-public.fr rattache l’absence d’animaux nuisibles à la notion de logement décent. Des puces qui se manifestent dès votre arrivée, dans un appartement reloué ou longtemps inoccupé, sont donc en principe à la charge du **propriétaire**. Écrivez-lui sans attendre, avec photos datées et état des lieux.',
      'Votre propre chien ou chat est à l’origine de l’infestation, bail déjà en cours ? Le traitement vous incombe d’ordinaire. Une cause partagée (caves occupées par des rongeurs, local squatté par des chats) renvoie en revanche au **bailleur** ou au **syndic**, qui fait désinsectiser les communs puis peut en répercuter le coût parmi les **charges récupérables**.',
      'Dans le grand ensemble comme en copropriété, informez par écrit le gardien et le bailleur, et parlez-en à vos voisins de palier : sans action sur la source commune, un appartement traité seul retombe. Notre attestation liste les pièces traitées et la source suspectée ; le partage des frais est développé dans [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des puces dans un appartement à Orly ?', a: 'À partir de **120 € TTC** pour un appartement, avec un devis gratuit avant le déplacement. Une maison avec jardin, un local professionnel ou une infestation ancienne se chiffrent sur photo ([tarifs puces](/tarifs/puces)).' },
    { q: 'Êtes-vous joignables en urgence à Orly le week-end ?', a: 'Oui, tous les jours, y compris le soir et le week-end, depuis Saint-Maurice. Un bébé piqué, un emménagement le lendemain : précisez-le, nous adaptons le créneau.' },
    { q: 'J’habite la Pierre au Prêtre et je me fais piquer sans animal : que faire ?', a: 'Prévenez le bailleur par écrit, photos à l’appui, et mentionnez toute trace de rongeurs dans les caves ou les locaux. Votre logement peut être traité, mais la source commune doit l’être aussi, sinon les puces reviendront.' },
    { q: 'Notre pavillon de la Cité Jardin est proche de l’aéroport : cela joue-t-il sur les puces ?', a: 'Rien ne l’indique. Ce qui compte, ce sont les animaux du foyer et du voisinage, les recoins ombragés du jardin et les rongeurs éventuels dans la cave ou l’abri. Nous inspectons ces points et traitons la maison.' },
    { q: 'Mon chien se promène au parc Georges-Méliès : où se trouvent les puces ?', a: 'Pas sur la pelouse en plein soleil, qui dessèche les jeunes puces, mais plutôt dans les sous-bois ombragés et humides, au contact d’autres animaux (NPIC). Au retour, vérifiez le pelage et aspirez le panier ; la protection de l’animal se décide avec le vétérinaire.' },
    { q: 'Nous habitons le Bas Clos et le chat du voisin dort dans notre jardin : est-ce un risque ?', a: 'Oui : là où il dort (sous la terrasse, dans l’abri, au pied d’une haie), il laisse des œufs que votre animal ramène à l’intérieur. Dégagez ces endroits, fermez l’accès à l’abri et faites protéger votre animal ; nous traitons la maison si les puces y sont déjà.' },
    { q: 'Ma maison du Vieil Orly a une cave : faut-il la traiter ?', a: 'Si l’animal y descend, si du linge ou des coussins y sont stockés ou si des rongeurs y passent, oui : nous l’inspectons et l’incluons au devis. Ne descendez pas les textiles de l’animal à la cave pendant l’infestation.' },
    { q: 'Je viens d’emménager près de la gare des Saules et je suis piqué : pourquoi ?', a: 'Sans animal chez vous, pensez d’abord au précédent occupant : dans un logement vide, les puces peuvent rester au cocon jusqu’à l’arrivée de quelqu’un (université du Kentucky). Gardez l’état des lieux, datez vos photos et prévenez le propriétaire.' },
    { q: 'Je loge aux Hautes Bornes et des chats errants dorment dans le local à poubelles : que faire ?', a: 'Signalez-le au gardien et au bailleur : là où les chats dorment, ils peuvent laisser des puces, qui gagnent ensuite les logements proches. Le local doit être traité et la présence des chats réglée. Chez vous, faites traiter dès les premières piqûres.' },
    { q: 'Nous rentrons de vacances et notre appartement d’Orly est infesté : comment est-ce possible ?', a: 'Au frais, une puce formée peut rester jusqu’à **12 mois** dans son cocon (université de Californie) et sortir au retour des occupants. Aspirez partout le premier jour, jetez le sac dehors, et appelez-nous si les piqûres continuent.' },
    { q: 'Je travaille dans une zone d’activités d’Orly, au SENIA ou aux Chaudronniers : traitez-vous les locaux professionnels ?', a: 'Oui, sur devis, en dehors des heures d’activité et avec attestation. Dans un local sans animal, nous cherchons d’abord la source (rongeurs, mobilier rapporté, ancien occupant) ; pour un toilettage, une pension ou un cabinet, nous proposons un suivi des sols et des textiles.' },
    { q: 'Comment coordonner votre passage avec le rendez-vous du vétérinaire ?', a: 'Prévenez-nous de la date de consultation : nous plaçons notre visite le même jour ou à un ou deux jours près. Un animal traité seul se réinfeste au sol ; un logement traité seul reçoit de nouvelles puces de l’animal. Le produit pour l’animal reste le choix du vétérinaire.' },
    { q: 'À quelle heure pourrons-nous rentrer chez nous après la pulvérisation ?', a: 'Une fois les sols secs ; le technicien vous indique l’heure selon le produit utilisé. Faites sortir l’animal, couvrez l’aquarium en coupant sa pompe, et attendez le séchage complet avant de laisser un enfant jouer par terre.' },
    { q: 'Deux semaines après votre visite, il reste quelques puces : est-ce un échec ?', a: 'Non : des adultes sortent de cocons formés avant le traitement pendant environ deux semaines (université de Californie). Si l’activité dure au-delà de quatre semaines, l’université du Kentucky envisage un nouveau traitement : appelez-nous, la garantie couvre notre retour si besoin.' },
    { q: 'Les puces transmettent-elles des vers aux enfants ?', a: 'Rarement : le ténia **Dipylidium caninum** se transmet par l’ingestion d’une puce, surtout chez le chien et le chat, plus rarement chez l’enfant. Pour l’animal, voyez le vétérinaire ; pour un enfant, consultez un médecin ou un pharmacien.' },
    { q: 'Pourquoi ne pas utiliser un fumigène en attendant ?', a: 'Parce que l’université du Kentucky ne le recommande pas contre les puces. Les jeunes stades vivent au ras du sol, dans les fibres et les joints, là où un traitement ciblé doit aller. En attendant notre venue, aspirez chaque jour.' },
    { q: 'Je ne suis piqué qu’aux pieds et aux chevilles : est-ce un signe de puces ?', a: 'C’est un indice fort, puisqu’une puce saute jusqu’à 18 cm de haut depuis le sol, mais pas une preuve. Comparez avec [puce, punaise ou moustique : différences des piqûres](/blog/piqures-punaise-puce-ou-moustique-difference), ou envoyez-nous une photo : votre **exterminateur** identifie l’insecte gratuitement avant de choisir le traitement.' },
    { q: 'En hiver, faut-il attendre le printemps pour traiter ?', a: 'Non. Dans un logement chauffé, les sols restent tièdes et le cycle, de 12 à 174 jours selon la température et l’humidité, se poursuit. Attendre laisse les œufs s’accumuler : une femelle en pond environ 25 par jour.' },
    { q: 'Intervenez-vous dans les communes voisines d’Orly ?', a: 'Oui : [Thiais](/puces/thiais), [Choisy-le-Roi](/puces/choisy-le-roi) et [Villeneuve-le-Roi](/puces/villeneuve-le-roi), qui bordent la commune, ainsi que dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que joindre à ma demande de devis ?', a: 'Si possible une puce prise sur un ruban adhésif, vos piqûres, le couchage de l’animal et le sol. Ajoutez la surface, l’étage ou le type de maison, la présence d’une cave ou d’un jardin et votre quartier, puis écrivez-nous sur WhatsApp ou appelez le **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_O,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Orly (94310) : sept choses à savoir',
      points: [
        '**Le prix** : 120 € TTC minimum pour un appartement ; maisons et locaux chiffrés sur photo ([tarifs détaillés](/tarifs/puces)).',
        '**Le bon endroit** : le logement, qui abrite 95 % des puces d’une infestation.',
        '**La bonne cause** : animal, ancien locataire, logement fermé, rongeurs des caves, chats des jardins.',
        '**Le bon produit** : insecticide professionnel et régulateur de croissance, vapeur sèche pour les tissus.',
        '**Le bon moment** : en même temps que le traitement vétérinaire de l’animal.',
        '**La suite** : aspiration deux semaines, retour si besoin, garantie 1 an.',
        '**L’urgence** : une équipe part de Saint-Maurice chaque jour, soirs et week-ends compris, en voiture sans marquage si vous le souhaitez.',
      ],
    },
    barometre: 'Chaque chiffre de cette page (taille de l’insecte, saut, ponte, cycle, répartition des stades) provient d’une source publique listée en bas de page. Pour en savoir plus, lisez [les puces, tout savoir](/blog/puces-tout-savoir) ou découvrez notre page [traitement anti-puces en Île-de-France](/services/puces).',
    interventionNote: 'Stades, durées, conditions : [le cycle de vie de la puce](/blog/cycle-de-vie-puce) explique ce que vise chaque étape de notre intervention.',
    methodes: {
      titre: 'Comment se passe l’élimination des puces à Orly : produit, vapeur, aspiration',
      intro: 'Selon leur âge, les puces ne vivent pas au même endroit. Pour les atteindre toutes, nous combinons plusieurs outils, chacun avec son rôle.',
      items: [
        { t: 'Le produit professionnel', x: 'Un insecticide associé à un régulateur de croissance, appliqué par un technicien Certibiocide au sol, en bas des murs et sur les tissus : il tue les adultes et stoppe le développement des jeunes stades.' },
        { t: 'La vapeur sèche', x: 'Sur les assises, les coussins, le couchage de l’animal : une chaleur forte et peu d’humidité, sans produit.' },
        { t: 'L’aspirateur', x: 'Il ramasse environ 90 % des œufs d’une moquette mais seulement 15 à 27 % des larves : il prépare et prolonge le traitement, sans le remplacer.' },
        { t: 'Le linge à 60 °C', x: 'Draps, plaids, housses et couverture du panier passent en machine avant notre venue.' },
        { t: 'Sans fumigène', x: 'Ces diffuseurs ne sont pas recommandés contre les puces par l’université du Kentucky : nous traitons précisément là où vivent les larves.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi faire appel à notre société de désinsectisation à Orly contre les puces',
      items: [
        { t: 'Un tarif clair', x: 'Un appartement à partir de 120 € TTC, les autres cas chiffrés gratuitement d’après vos photos, toujours avant le déplacement.' },
        { t: 'Une cause trouvée', x: 'Sans la source (animal, ancien occupant, rongeurs, meuble d’occasion), les puces reviennent : nous la cherchons à chaque visite.' },
        { t: 'Un traitement complet', x: 'Tout le logement où circule l’animal, pas uniquement la pièce des piqûres.' },
        { t: 'Des techniciens Certibiocide', x: 'Formés aux produits professionnels, ils vous laissent des consignes simples pour la famille et les animaux.' },
        { t: 'Un passage discret', x: 'Véhicule banalisé sur demande, au pied d’une cité comme devant un pavillon.' },
        { t: 'Des garanties', x: 'Douze mois de garantie, nouvelle visite si nécessaire, attestation écrite pour votre propriétaire ou votre syndic.' },
      ],
    },
    attente: {
      titre: 'Votre logement à Orly avant notre traitement anti-puces : la préparation',
      faire: [
        '**Aspirer** sols, plinthes, canapé et dessous de lits, puis sortir le **sac** fermé du logement.',
        'Laver à **60 °C** literie, plaids et couchage de l’animal.',
        'Prendre rendez-vous chez le **vétérinaire** à la même date.',
        'Dégager les **sols** de tout ce qui traîne.',
        'Photographier l’**insecte** ou les **piqûres**.',
      ],
      eviter: [
        'Utiliser un **fumigène** ou une bombe du commerce.',
        'Lessiver les sols **à grande eau** la veille.',
        'Installer le panier dans **une autre pièce**.',
        'Oublier de faire **soigner l’animal**.',
        'Ranger les textiles infestés **à la cave**.',
      ],
      note: 'Des piqûres sans animal chez vous ? Envoyez-nous une photo : nous identifions l’insecte et cherchons la source avec vous.',
    },
    tarifsIntro: 'À Orly, le coût du traitement anti-puces dépend de la superficie, de l’étage, des pièces que l’animal occupe et du revêtement ; pour une maison, s’ajoutent cave et jardin. Vous le connaissez avant notre déplacement.',
    garantie: {
      titre: 'Encore quelques puces après notre passage à Orly : la garantie expliquée',
      paras: [
        'Des adultes déjà formés quittent leurs cocons pendant environ deux semaines : en revoir est normal, et l’université du Kentucky indique que quelques-uns peuvent se montrer plusieurs semaines. Gardez le rythme de l’aspirateur.',
        'Au-delà de **quatre semaines**, si les puces restent actives, un nouveau traitement peut être nécessaire. Pendant **un an**, nous revenons constater, recherchons la cause (animal non traité, rongeurs, chat du voisinage, pièce oubliée) et traitons à nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs sociaux, syndics et entreprises d’Orly : les puces à l’échelle d’un bâtiment',
      intro: 'Dans une cité ou une copropriété, une source commune touche vite plusieurs foyers. Nous laissons un compte rendu et une attestation à chaque passage.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Recherche de la source dans les caves, les halls et les locaux, traitement des communs et des logements signalés, coordination avec la dératisation.' },
        { t: 'Syndics', x: 'Intervention dans les parties communes et chez les copropriétaires touchés, compte rendu pour le conseil syndical.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement d’un logement vide entre deux locataires, quand le précédent avait un animal, avec attestation.' },
        { t: 'Zones d’activités et métiers animaliers', x: 'Locaux du SENIA ou des Chaudronniers, toilettage, pension : interventions hors des heures d’ouverture, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement sans puces à Orly après le traitement',
      items: [
        { t: 'Un animal suivi', x: 'Un antiparasitaire choisi avec le vétérinaire, au rythme qu’il conseille.' },
        { t: 'Un sol entretenu', x: 'Un passage d’aspirateur régulier sur les sols, les plinthes et le canapé.' },
        { t: 'Un couchage propre', x: 'La couverture et le coussin de l’animal lavés à 60 °C à intervalles réguliers.' },
        { t: 'Un jardin dégagé', x: 'Moins de recoins ombragés sous la terrasse et au pied des haies : le soleil dessèche les jeunes puces.' },
        { t: 'Des caves surveillées', x: 'Signalez sans attendre au gardien toute trace de souris ou de rat : les rongeurs peuvent rapporter des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Orly (94310) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Enfant en bas âge couvert de piqûres, entrée dans un logement bloquée, personne âgée épuisée par les démangeaisons : nous considérons ces cas comme des **urgences**, soir et week-end compris.',
        'Un message WhatsApp illustré d’une photo, ou un appel au **07 68 07 72 19** : le tarif et l’heure de passage suivent aussitôt. Équipé d’un pulvérisateur et d’un générateur de vapeur sèche, notre **exterminateur de puces** prend la route depuis Saint-Maurice et traite le logement entier en une fois.',
      ],
    },
    mairieNote: 'À Orly, quand rongeurs ou chats errants des communs d’une cité ou d’une copropriété amènent des puces, c’est vers le **bailleur** ou le **syndic** qu’il faut se tourner en premier. En cas d’inertie, et si l’hygiène du bâtiment se dégrade, prévenez la mairie.',
  },
}

export default fiche
