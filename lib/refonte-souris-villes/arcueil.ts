import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Arcueil (refonte du 19/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/arcueil.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94003', 'Arcueil')
const WIKI = wiki('Arcueil', 'vallée et cours de la Bièvre, quartiers, cités HLM, cité-jardin, aqueducs, patrimoine, commerces, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Premiers lotissements autour de Saint-Denys, pavillons accolés de la cité-jardin de l’Aqueduc, résidences de sept étages, réserves des commerces de l’avenue Laplace : à Arcueil, la souris domestique s’installe sur les deux versants de la vallée de la Bièvre. Nous localisons son refuge, la piégeons sur ses trajets et condamnons ses passages.',
  societe: {
    titre: 'Société de dératisation à Arcueil (94110) : une vallée urbanisée à plus de 90 %, des souris d’un versant à l’autre',
    paras: [
      'Arcueil compte **22 200 habitants** sur **2,33 km²**, soit **9 509 habitants au km²** selon l’Insee. Bâtie sur les deux pentes de la **vallée de la Bièvre**, que dominent le plateau de Longboyau d’un côté et celui de Montrouge de l’autre, elle s’étend de l’A6 jusqu’à l’ex-RN 20, frontière avec les Hauts-de-Seine (Wikipédia). Urbanisée à plus de 90 %, elle juxtapose briques, maisons de maître, immeubles de béton, friches industrielles et bâtiments à l’abandon. Pour une souris, chacun de ces bâtis offre un abri différent, et une façon différente d’entrer.',
      'La souris domestique se glisse par une fente d’environ **6 mm**, garnit son nid de fibres déchiquetées et n’a nul besoin d’abreuvoir : selon l’université de Californie, ce qu’elle mange l’hydrate. Son domaine dépasse rarement **9 mètres** autour du nid. Notre **société de dératisation** raisonne donc en distance : une souris vue près du four signale un refuge dans la cuisine même ou dans la pièce voisine. Le traitement porte sur ce refuge, ses trajets et ses accès.',
      'Nos techniciens **Certibiocide** sont basés à **Saint-Maurice** et interviennent à Arcueil tous les jours, en soirée comme le samedi et le dimanche. Des terriers au jardin ou des crottes de grande taille orientent vers la [dératisation à Arcueil](/deratisation/arcueil) ; des piqûres sur les chevilles, vers les [puces à Arcueil](/puces/arcueil). Lorsqu’un appartement déborde d’objets, un [nettoyage Diogène à Arcueil](/nettoyage-diogene/arcueil) précède le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '9 509 hab/km²', texte: 'à Arcueil d’après l’Insee : un tissu continu d’immeubles et de maisons, des sous-sols qui communiquent et des cuisines séparées par une cloison : des raccourcis tout trouvés pour une souris.', source: GEO },
    { valeur: '38 %', texte: 'du parc locatif arcueillais relève du logement HLM, dans des cités de sept étages au plus (Wikipédia) : caves, locaux à déchets et gaines y forment le premier terrain de traitement.', source: WIKI },
    { valeur: '3 mètres', texte: 'au maximum entre deux paires de pièges, recommande l’université de Californie : la souris se déplace peu, il faut donc quadriller finement les trajets repérés.', source: UC_IPM_SOURIS },
    { valeur: '5 à 10', texte: 'portées annuelles d’environ cinq ou six souriceaux, qui se reproduisent à leur tour dès 5 ou 6 semaines (université de Californie) : à l’abri d’une maison chauffée, la colonie grossit vite si rien n’est fait.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Arcueil : de la Bièvre aux aqueducs, cinq secteurs à surveiller',
    intro: 'La ville compte six quartiers, le **plateau Kergomard**, **Laplace**, **Jules-Ferry**, **Joliot-Curie**, **Jean-Macé et la Cité-jardins** et **Henri-Barbusse**, chacun avec son conseil (Wikipédia). Pour la souris, nous lisons plutôt la ville en cinq ensembles qui n’offrent pas les mêmes abris : la vallée, les aqueducs au sud, le centre historique, la cité-jardin de l’Aqueduc et le parc Paul-Vaillant-Couturier.',
    zones: [
      {
        nom: 'Le fond de vallée : la Bièvre revenue au jour',
        texte: 'Canalisée en **1913**, la **Bièvre** a été recouverte au début des années 1950, de la rue de l’Ardenay jusqu’à Gentilly ; plus en amont, depuis la limite de Cachan, c’est sous la rue de la Convention, percée en 1900, que passe le lit couvert (Wikipédia). En **2022**, un tronçon de **600 mètres** a retrouvé l’air libre, à Arcueil et à Gentilly. Après le pont de l’**A6a**, la rivière longeait jadis des prairies et le moulin de la Roche, détruit en 1959, à l’emplacement de l’actuel **parc du Coteau**. L’eau et les ouvrages enterrés attirent surtout le rat ; la souris choisit les immeubles et maisons du fond de vallée. Nous identifions le rongeur avant de proposer quoi que ce soit.',
        photo: photoVille('arcueil', 'bievre-a6.jpg', 'La Bièvre découverte sous l’autoroute A6a, au parc du Coteau à Arcueil', 'La **Bièvre rouverte en 2022**, sous l’A6a : le ruisseau intéresse le rat, la souris préfère les sous-sols secs des bâtiments qui l’entourent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Bi%C3%A8vre_Parc_Coteau_Bi%C3%A8vre_-_Arcueil_(FR94)_-_2022-05-19_-_5.jpg'),
      },
      {
        nom: 'Les aqueducs, à la frontière avec Cachan',
        texte: 'Le nom d’Arcueil viendrait du « domaine des arches » (Wikipédia). Au sud, les aqueducs séparent la ville de Cachan : l’**aqueduc Médicis**, bâti de 1613 à 1624 sur le tracé d’un ouvrage romain, long de 400 mètres et haut de 24 mètres au plus, et l’**aqueduc Belgrand** ; ils sont illuminés la nuit depuis 2009. La gare **Arcueil - Cachan** du RER B se trouve juste de l’autre côté, sur le territoire de Cachan. Dans le bâti ancien de la commune, un joint de pierre usé suffit à ouvrir un passage de 6 mm : nous inspectons ces soubassements façade par façade.',
        photo: photoVille('arcueil', 'aqueducs-medicis-belgrand.jpg', 'Les arches superposées des aqueducs Médicis et Belgrand au-dessus des toits d’Arcueil', 'Les **aqueducs Médicis et Belgrand** au-dessus des toits : sur un mur de pierre ancien, chaque joint creusé se contrôle.', 'DurandMatthieu', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:AqueducArcueilBelMed.JPG'),
      },
      {
        nom: 'Saint-Denys, le centre historique et ses commerces',
        texte: 'L’**église Saint-Denys**, classée monument historique en 1908, a vu aménager sa place sur l’ancien cimetière, puis naître les premiers lotissements (Wikipédia). La ville garde d’autres témoins anciens : la **maison des Gardes**, construction médiévale qui abrite le conservatoire et l’école de dessin, et l’ancienne mairie de 1886, aujourd’hui centre Marius-Sidobre. Le commerce de proximité se partage entre le **centre historique** et l’**avenue Laplace**. Caves, réserves de boutiques et cuisines s’y côtoient : la souris trouve le gîte en bas et le couvert à l’étage. Les commerces sont traités en dehors des heures d’ouverture.',
        photo: photoVille('arcueil', 'eglise-saint-denys.jpg', 'L’église Saint-Denys d’Arcueil', 'L’**église Saint-Denys**, classée en 1908 : dans les maisons et boutiques anciennes, la souris cherche d’abord la cave.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Denys_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg'),
      },
      {
        nom: 'Pavillons groupés : la cité-jardin de l’Aqueduc',
        texte: 'Construite de **1921 à 1923** par l’Office HBM de la Seine, la **cité-jardin de l’Aqueduc** comptait **228 logements** en pavillons regroupés par deux à six, avec un groupe scolaire, une coopérative d’alimentation et un stade ; **43 pavillons** d’origine subsistent (Wikipédia). Des maisons accolées ont des murs en commun, voire des greniers ou des vides sous plancher continus : une souris installée chez l’un peut gagner le logement voisin sans sortir. Avant tout traitement, nous repérons ces liaisons, puis conseillons d’agir avec les voisins concernés pour ne laisser aucun refuge.',
        photo: photoVille('arcueil', 'cite-jardin.jpg', 'Le bâtiment de la coopérative de la cité-jardin de l’Aqueduc à Arcueil', 'L’ancienne **coopérative de la cité-jardin de l’Aqueduc** : dans les pavillons groupés du quartier, un mur mitoyen n’arrête pas toujours un rongeur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_Union_Coop%C3%A9rateurs_Cit%C3%A9_Jardin_Aqueduc_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg'),
      },
      {
        nom: 'Le parc Paul-Vaillant-Couturier et son nymphée',
        texte: 'Sur l’ancien domaine du château de Guise, le **parc Paul-Vaillant-Couturier** conserve un **nymphée** : deux escaliers encadrent l’entrée d’une grotte fermée par une grille (Wikipédia). La commune ne disposait en 2010 que de quelques espaces verts, ce qui fait de ce parc un lieu de promenade. Pour la souris, pelouses et corbeilles offrent un appoint de nourriture, mais son nid se trouve dans le bâti le plus proche : local technique, loge, cave, rez-de-chaussée. Pour un local qui donne sur le parc et où des crottes apparaissent, nous plaçons les pièges entre le dehors et le dedans, puis ajustons bas de portes et grilles.',
        photo: photoVille('arcueil', 'parc-paul-vaillant-couturier.jpg', 'Les pelouses et les arbres du parc Paul-Vaillant-Couturier à Arcueil', 'Les pelouses du **parc Paul-Vaillant-Couturier** : un pique-nique oublié nourrit une souris, mais c’est dans un bâtiment qu’elle dort.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Paul_Vaillant_Couturier_-_Arcueil_(FR94)_-_2026-10-18_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une souris à Arcueil : l’animal et trois indices qu’elle laisse',
    intro: 'On croise rarement la souris en pleine journée : l’université du Nebraska situe ses sorties surtout au crépuscule et avant l’aube. Une maison de la cité-jardin ou un appartement d’une résidence livrent donc d’abord des indices. Rapprochez-les de ces quatre photos ; en cas de doute, un cliché envoyé sur WhatsApp suffit pour un devis gratuit.',
    items: [
      {
        nom: 'L’animal : menu, à longue queue',
        texte: 'Longueur totale : **13 à 18 cm**, dont **7,5 à 10 cm** de queue. Poids : **11 à 30 g**. Ces mesures sont celles de l’université de Californie et de Wikipédia. Un saut d’**environ 25 cm** (université du Nebraska) lui donne accès à une marche, un rebord ou le bas d’une étagère. Vous hésitez avec un jeune rat ? Notre guide : [les critères pour départager rat et souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** vue de dessus : à Arcueil, elle se montre surtout le soir, au pied d’un mur de cuisine ou dans un coin de cave.' },
      },
      {
        nom: 'Les déjections, premier signe',
        texte: 'Chaque jour, un seul animal dépose **50 à 75** crottes de **3 à 6 mm** (université du Nebraska) : dans un tiroir, derrière la poubelle, au bord d’une plinthe. Elles ne se manipulent pas à main nue : pour Santé publique France, la souris fait partie des rongeurs porteurs de la **leptospirose**, et l’université de Californie y ajoute **salmonellose** et **chorioméningite lymphocytaire**. Comparer avec un rat : [identifier une crotte de rongeur](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des pièces de monnaie à côté de **crottes de souris** : envoyez-nous ce type de photo depuis Arcueil, l’échelle suffit pour reconnaître le rongeur.' },
      },
      {
        nom: 'Le garde-manger pillé et le nid de fibres',
        texte: 'Biscuits entamés, sachet de semoule ouvert par un coin, essuie-tout réduit en charpie, placard qui sent le musc dès qu’on l’ouvre : la souris est passée par là. Elle niche dans une boule de papier, d’isolant ou de chiffon lacérés, derrière les tiroirs, sous l’évier, contre l’isolant d’une cloison ou au fond d’un carton de cave. Si elle gratte derrière la cloison : [souris dans les murs](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_PLACARD, legende: 'Un **placard de cuisine** souillé de crottes : dans une maison arcueillaise, nous ouvrons aussi les coffrages et le dessous de l’escalier.' },
      },
      {
        nom: 'Les fentes de 6 mm et plus',
        texte: 'Sous l’évier autour d’un tuyau, à la base d’une maçonnerie ancienne, sous une porte de cave, derrière une grille de ventilation : dès **6 mm**, l’ouverture suffit au passage (université de Californie). Pour la condamner, les matériaux conseillés par l’université du Nebraska sont le **mortier**, la **grille à mailles de 6 mm**, la **laine d’inox** et le **treillis de cuivre**. À lire : [toutes les portes d’entrée du rongeur](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Tapie entre un mur et une pierre, **une souris** : sur les soubassements anciens d’Arcueil, ces interstices sont nos premiers points de contrôle.' },
      },
    ],
  },
  local: {
    titre: 'Arcueil côté souris : cités basses, friches, centres commerciaux et versants de vallée',
    paras: [
      'Arcueil comptait **45 %** de logements sociaux en 2010, et environ **38 %** de son parc locatif est en HLM (Wikipédia). Ces cités, de sept étages au plus, servent même de repères pour situer un lieu : le **Chaperon-Vert**, la **Vache-Noire**, en renouvellement urbain, les résidences des **Irlandais**, **Cherchefeuille**, du **Clos des Guises** ou de la **Maison des Gardes**, parmi d’autres. Dans chacune, caves, locaux à déchets et gaines relient les logements. Le traitement efficace est collectif : le bailleur fait traiter les parties communes pendant que nous intervenons dans les appartements touchés.',
      'La ville garde aussi des **friches industrielles** et des bâtiments à l’abandon, à côté de friches devenues lieux culturels (Wikipédia). Un bâtiment vide, encombré de matériaux, offre à la souris un abri tranquille d’où elle rayonne vers les maisons voisines. Si une telle bâtisse entretient le problème chez vous, le traitement de votre logement s’accompagne d’un signalement écrit au propriétaire du site ou aux services municipaux.',
      'Deux pôles commerciaux s’ajoutent : **Forum 20**, sur l’ancienne RN 20, et le carrefour de la **Vache-Noire**, réaménagé dans le cadre de deux zones d’aménagement concerté, avec un centre commercial sans hypermarché qui figure parmi les cinq plus grands du Val-de-Marne ; s’y ajoutent les commerces de proximité de l’avenue Laplace et du vieux centre (Wikipédia). La gare de **Laplace** du RER B, la station Barbara de la ligne 4 en limite communale et plusieurs réseaux de bus complètent le tableau. Livraisons, cartons et déchets alimentaires transitent par les réserves : les sortir chaque soir laisse le rongeur sans cachette.',
      'Sur les versants, entre fond de vallée et plateaux, des maisons ont un niveau semi-enterré, une cave ou un garage en contrebas. Météo-France classe le climat local en océanique altéré, avec un hiver froid : de quoi pousser la souris vers ces volumes tièdes, où elle vit deux à trois ans au lieu de moins d’un an dehors (Wikipédia). Une gestation de **18 à 21 jours** suffit ensuite à renouveler les portées (université de Californie). Nous inspectons donc toujours la maison du niveau enterré jusqu’au toit.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Arcueil (94110) : nos quatre étapes, du cliché au colmatage',
    etapes: [
      { t: 'Le diagnostic par message', x: 'Prenez en photo un paquet rongé, l’animal ou une crotte près d’une pièce, et envoyez-la sur WhatsApp ; vous pouvez aussi appeler le **07 68 07 72 19**. Nous confirmons la présence de souris et vous annonçons le prix du traitement : **dès 120 € TTC** pour un appartement ; pavillon, boutique ou sous-sol de résidence sur devis gratuit ([voir nos tarifs](/tarifs/deratisation)).' },
      { t: 'La recherche du refuge', x: 'Le technicien suit les indices jusqu’au nid : dessous d’évier, socles de meubles, coffrages, plinthes, dessous d’escalier, puis cave, garage ou local à déchets. Il note l’emplacement de chaque ouverture de 6 mm ou davantage pour le colmatage final.' },
      { t: 'Le maillage des trajets', x: 'Sur les passages identifiés, des pièges mécaniques ou connectés en duos espacés de 3 mètres maximum, comme le préconise l’université de Californie ; contre les parois, des plaques de glu ; et des **postes d’appâtage sécurisés** verrouillés, contenant un biocide réservé aux professionnels qui agit en quelques jours. Option sans raticide : le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Condamner, revenir, certifier', x: 'Les captures faites, nous condamnons les brèches avec du mortier, du cuivre, de l’inox ou une grille fine. Lors de la visite de contrôle, nous cherchons de nouvelles traces ; un second passage suit si besoin. Traitement garanti **un an**, attestation à présenter au bailleur, au syndic ou à un inspecteur sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Arcueil (94110) : cinq situations courantes dans la commune',
    cas: [
      { t: 'L’appartement d’une cité de sept étages', x: 'Crottes dans le placard à provisions, bruit derrière l’habillage de la colonne d’eau : l’animal arrive de la cave en grimpant dans les gaines. Traitement du logement, traversées de tuyaux calfeutrées, et courrier au bailleur afin qu’il fasse aussi traiter le sous-sol.' },
      { t: 'Le pavillon de la cité-jardin', x: 'Une souris chez vous, une autre chez le voisin : les maisons accolées communiquent parfois par les combles ou un vide sous plancher. Nous traitons votre pavillon, repérons les liaisons et proposons une intervention coordonnée avec la maison mitoyenne.' },
      { t: 'La boutique de l’avenue Laplace', x: 'Sacs de pain grignotés, crottes près du comptoir : pour tout commerce alimentaire, le règlement (CE) 852/2004 impose d’organiser la lutte contre les nuisibles. Plan des postes, numérotation, registre des relevés, attestation pour l’inspection, et passages avant l’ouverture.' },
      { t: 'La maison ancienne du centre historique', x: 'Une souris au cellier, puis dans la cuisine : elle a suivi un joint de pierre creusé ou un soupirail sans grille. Inspection de la cave aux combles, pièges sur ses passages, ouvertures condamnées au mortier et à la grille à mailles de 6 mm.' },
      { t: 'Les bureaux d’une entreprise', x: 'Traces de dents sur une goulotte, crottes près de la machine à café, bruit au-dessus des dalles en fin d’après-midi : la souris a colonisé le faux plafond. Comme des fils rongés peuvent déclencher un incendie (université de Californie), nous vérifions les câbles, posons les pièges au-dessus des dalles en dehors des heures de travail et refermons les passages de gaines.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Arcueil : bailleur HLM, syndic, propriétaire ou locataire, qui finance le traitement ?',
    paras: [
      'Dans une commune où le logement social pèse lourd, la question se pose d’abord aux locataires. Le bailleur doit remettre un logement sans nuisibles ni parasites : c’est l’article 6 de la loi du 6 juillet 1989. Service-public.fr cite d’ailleurs l’absence d’animaux nuisibles parmi les conditions d’un logement décent. Des souris dès votre emménagement : prévenez le bailleur par lettre, photos datées jointes.',
      'Caves, locaux à déchets, gaines et parkings sont des parties communes : le bailleur ou le syndic les fait dératiser, et le coût peut être refacturé aux locataires au titre des charges récupérables (service-public.fr). Plus le signalement est collectif, plus le traitement a de chances de couvrir tout le sous-sol.',
      'Propriétaire d’un pavillon, vous commandez et payez vous-même ; commerçant, vous devez démontrer votre maîtrise des nuisibles en cas de contrôle. Notre attestation recense pièces traitées, ouvertures condamnées et dates de passage. Le détail : [répartition des frais entre locataire, bailleur et syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il compter pour traiter des souris à Arcueil ?', a: 'Pour un appartement, **dès 120 € TTC**. Pavillon de la cité-jardin, boutique de l’avenue Laplace ou parties communes d’une résidence : le prix vous est donné gratuitement, sur photo ou après passage, avant le moindre travail ([voir nos tarifs](/tarifs/deratisation)).' },
    { q: 'Souris découverte un samedi soir à Arcueil : est-ce une urgence que vous prenez ?', a: 'Oui. Nous travaillons 7j/7, y compris en soirée. Bébé à la maison, contrôle d’hygiène proche, gaines rongées : expliquez-nous ce que vous constatez par appel ou WhatsApp, et nous convenons d’un horaire et d’un tarif.' },
    { q: 'La Bièvre a été rouverte en 2022 : y a-t-il plus de souris près du parc du Coteau ?', a: 'Rien ne l’indique : une souris domestique n’a pas à boire, d’après l’université de Californie, et ne recherche donc pas la proximité de l’eau ; son habitat, ce sont les bâtiments. Le ruisseau et les ouvrages enterrés concernent davantage le rat : voyez la [dératisation à Arcueil](/deratisation/arcueil).' },
    { q: 'J’habite une cité HLM d’Arcueil : qui doit traiter les souris des caves ?', a: 'Le bailleur, que vous alertez par écrit avec photos, si possible avec vos voisins de cage. Le sous-sol est une partie commune, et votre bailleur est tenu de vous louer un logement décent. Chez vous, rangez les aliments dans des boîtes fermées en attendant l’intervention.' },
    { q: 'Ma maison de la cité-jardin de l’Aqueduc est accolée à celle du voisin : la souris passe-t-elle de l’une à l’autre ?', a: 'C’est possible : des pavillons groupés se touchent par les murs, et parfois par le grenier ou le vide sous plancher. Le nid d’une souris se trouve rarement à plus de 9 mètres de ses sorties (université de Californie) : il peut très bien être côté voisin. Un traitement coordonné des deux maisons évite le va-et-vient.' },
    { q: 'Je tiens une boutique avenue Laplace : comment protéger ma réserve ?', a: 'Rangez les denrées sur des étagères, à distance du sol, en contenants fermés ; évacuez cartons et déchets chaque soir ; posez un bas de porte sur l’entrée de service. Si vous vendez des denrées, le texte européen 852/2004 impose un suivi documenté, que nous assurons hors des heures d’ouverture.' },
    { q: 'Une maison ancienne près de l’église Saint-Denys : quels points contrôler ?', a: 'Les soupiraux, les joints au pied des murs de pierre, le seuil de la porte de cave et les traversées de canalisations. Avec le temps, ces points s’ouvrent au-delà de 6 mm, seuil de passage d’une souris selon l’université de Californie. Le technicien les note sur sa fiche, puis les ferme au mortier.' },
    { q: 'Une friche ou un bâtiment vide près de chez moi entretient les souris : que faire ?', a: 'Traitez et rebouchez votre propre logement, puis signalez par écrit la situation au propriétaire du site et aux services municipaux d’hygiène. Arcueil compte encore des friches industrielles et des bâtiments à l’abandon (Wikipédia) : notre constat écrit appuie votre démarche.' },
    { q: 'Locataire d’un studio à deux pas de la gare de Laplace : qui règle la note ?', a: 'Votre bailleur si les souris étaient là à votre arrivée ou viennent de l’immeuble : un propriétaire est tenu, par la loi de 1989, de fournir un logement sans nuisibles. Écrivez-lui, photos datées à l’appui ; quand la source est collective, il lui appartient de saisir le syndic.' },
    { q: 'Les bureaux d’Arcueil peuvent-ils avoir des souris dans les faux plafonds ?', a: 'Oui : la commune accueille de grandes entreprises et un réseau de PME (Wikipédia), donc des faux plafonds, des goulottes et des coins repas où une souris trouve abri et miettes. Nous intervenons hors des heures de travail et contrôlons les câbles rongés.' },
    { q: 'Une souris dans un commerce de la Vache-Noire ou de Forum 20 : intervenez-vous ?', a: 'Oui, à la demande de l’exploitant ou du gestionnaire du site, avant l’ouverture ou après la fermeture. Postes numérotés, registre et attestation répondent aux exigences du règlement (CE) 852/2004 pour les commerces alimentaires.' },
    { q: 'Comment savoir si une souris vit encore chez moi après le traitement ?', a: 'Nettoyez soigneusement les anciennes crottes, puis surveillez : de nouvelles traces, un sachet entamé ou une capture dans un piège de contrôle signalent une activité. Prévenez-nous, la garantie d’un an couvre ce cas ([où poser un piège de surveillance](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Comment nettoyer les endroits souillés en protégeant sa santé ?', a: 'Dans l’ordre recommandé par les CDC américains : trente minutes d’aération, des gants, une pulvérisation d’eau de Javel diluée (une part pour neuf parts d’eau), cinq minutes de pose, un essuyage au papier, puis le tout dans un sac fermé. Aspirateur et balai sont proscrits ([prévenir la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les souris peuvent-elles endommager l’installation électrique ?', a: 'Oui. En rongeant les gaines, elles mettent les fils à nu, et l’université de Californie mentionne le risque d’incendie qui en découle. Nous relevons ces dégâts près des tableaux, dans les combles et les faux plafonds, et vous signalons les circuits à faire expertiser.' },
    { q: 'Quelle différence entre piège, plaque engluée et poste d’appâtage ?', a: 'Le piège capture dès qu’il est déclenché ; la plaque engluée retient l’animal sur son trajet, contre un mur ; le poste d’appâtage, fermé à clé, contient un appât professionnel dont l’effet se fait attendre quelques jours (université de Californie). Nous combinons les trois selon le lieu, puis rebouchons.' },
    { q: 'À quoi ressemble un nid de souris et où le chercher ?', a: 'À une pelote de charpie : papier, isolant ou tissu mis en lambeaux (université de Californie). Cherchez derrière les tiroirs de cuisine, sous la baignoire, dans un doublage, un carton de cave ou un vieux matelas, à moins de 9 mètres en général de l’endroit où l’animal se montre.' },
    { q: 'Faut-il quitter son logement pendant le traitement ?', a: 'Non. Les appâts sont enfermés dans des postes verrouillés, inaccessibles aux petits et aux animaux, et pièges et plaques sont placés dans des recoins choisis. Nous vous indiquons où se trouve chaque dispositif, et vous pouvez vivre normalement chez vous pendant que nous travaillons à vous débarrasser des souris.' },
    { q: 'Peut-on relâcher au parc Paul-Vaillant-Couturier une souris capturée vivante ?', a: 'Mauvaise idée : une souris lâchée à environ 800 mètres ou moins peut revenir (université de Californie), et le parc est entouré d’habitations. Après une capture vivante, fermez les passages sans tarder.' },
    { q: 'Intervenez-vous dans les communes qui bordent Arcueil ?', a: 'Oui : [Gentilly](/souris/gentilly), qui partage avec elle la Bièvre rouverte en 2022, [Cachan](/souris/cachan), au-delà des aqueducs, [Villejuif](/souris/villejuif), à l’est, ainsi que Montrouge et Bagneux, dans les [Hauts-de-Seine](/souris/hauts-de-seine). Pour le reste du département : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Combien de temps êtes-vous garants du résultat, et comment avoir un devis ?', a: '**Douze mois** sur les zones traitées : un retour de souris déclenche une nouvelle visite et la reprise du traitement. Devis gratuit, par WhatsApp avec une photo ou en appelant le **07 68 07 72 19** ; véhicule banalisé sur simple demande.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Arcueil (94110) : 7 repères avant d’agir',
      points: [
        '**Appartement : dès 120 € TTC** ; pavillon, boutique ou résidence sur devis gratuit ([voir nos tarifs](/tarifs/deratisation)).',
        '**38 % du parc locatif en HLM** : les parties communes entrent dans le plan de traitement.',
        '**6 mm d’ouverture** : le seuil à partir duquel nous condamnons chaque passage.',
        '**9 mètres** : la distance que la souris s’autorise en général autour de son nid.',
        '**Pavillons accolés** de la cité-jardin : agir avec le voisin évite le va-et-vient.',
        '**Pièges, plaques, postes verrouillés**, ou multicapture Ekomille sans raticide.',
        '**7j/7**, soirées comprises, certification Certibiocide, garantie de douze mois, attestation remise.',
      ],
    },
    barometre: 'Côté souris, nos sources sont Santé publique France, les CDC américains et deux universités, Nebraska et Californie ; côté Arcueil, l’Insee et Wikipédia. Toutes nos méthodes : [notre service souris en Île-de-France](/services/souris).',
    interventionNote: 'Pour voir un vrai chantier : [le récit d’une capture à la glu, dans un appartement parisien du 11e](/blog/souris-plaque-engluee-paris-11). Et si la souris s’est installée dans la cuisine : [les premiers gestes](/blog/souris-dans-la-cuisine-que-faire).',
    methodes: {
      titre: 'Les outils de nos dératiseurs contre les souris à Arcueil',
      intro: 'Cave de pierre au centre historique, réserve d’une boutique, sous-sol d’une cité, pavillon de la cité-jardin : l’élimination des souris se règle lieu par lieu. Nos cinq outils :',
      items: [
        { t: 'Le piège à déclenchement', x: 'Mécanique ou connecté, posé en paire sur la trajectoire de la souris. Le modèle connecté avertit à distance, ce qui convient aux caves et aux locaux rarement visités.' },
        { t: 'La plaque engluée', x: 'Placée à plat contre une paroi, à l’endroit exact où passe le rongeur, relevée à chaque visite et réservée aux recoins fermés aux enfants et aux animaux.' },
        { t: 'Le poste verrouillé', x: 'Un boîtier fermé à clé, chargé par un technicien **Certibiocide** d’un biocide professionnel actif en quelques jours : la réponse aux grands sous-sols.' },
        { t: 'Le multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) prend plusieurs rongeurs sans produit, pour un jardin partagé, une école, ou un foyer avec chien ou chat.' },
        { t: 'Le colmatage', x: 'Mortier, fibre d’inox, treillis de cuivre, grillage fin (université du Nebraska) : la condition pour que le résultat dure.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de dératisation à Arcueil : six raisons de nous appeler',
      items: [
        { t: 'Un prix clair', x: 'Annoncé sur photo : dès 120 € TTC en appartement, sans frais de devis ailleurs.' },
        { t: 'Un diagnostic d’abord', x: 'Le traitement suit l’inspection du nid, des trajets et des sources de nourriture.' },
        { t: 'Des techniciens Certibiocide', x: 'Indispensable pour manipuler un biocide professionnel.' },
        { t: 'Des ouvertures condamnées', x: 'Faute de colmatage, d’autres souris reprendraient la place : chaque trou repéré est bouché.' },
        { t: 'Une attestation détaillée', x: 'Pièces traitées et passages fermés, à transmettre à qui de droit : bailleur, syndic, inspecteur.' },
        { t: 'Une équipe voisine, joignable en urgence', x: 'Départ de Saint-Maurice, intervention 7j/7, voiture banalisée si vous préférez.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Arcueil : quoi faire, quoi éviter',
      faire: [
        'Transférer farine, biscuits et croquettes en **bocaux hermétiques**.',
        'Vider la **poubelle de cuisine** chaque soir.',
        'Photographier **les crottes** près d’une pièce.',
        'Noter **où et quand** vous entendez des grattements.',
        'Faciliter l’accès au **cellier, à la cave** et au dessous de l’évier.',
      ],
      eviter: [
        'Ramasser les crottes **à l’aspirateur**.',
        'Reboucher les trous **avant le diagnostic**.',
        'Poser des **granulés achetés en grande surface** là où un enfant peut les atteindre.',
        'Remplir la **gamelle** de l’animal pour la nuit.',
        'Brancher un **boîtier à ultrasons** et attendre.',
      ],
      note: 'Avant d’acheter un répulsif : [les ultrasons sont-ils efficaces ?](/blog/ultrasons-anti-rongeurs-efficaces).',
    },
    tarifsIntro: 'À Arcueil, nous fixons le prix selon le lieu (appartement en cité, pavillon de la cité-jardin, maison ancienne, commerce, sous-sol collectif), le nombre de pièces et les passages à condamner. Comptez dès 120 € TTC pour un appartement ; les autres cas font l’objet d’un devis offert.',
    garantie: {
      titre: 'Souris réapparue à Arcueil ? Notre garantie d’un an',
      paras: [
        'Quand une souris revient, une entrée a échappé au colmatage ou se trouve hors du logement : maison mitoyenne, cave collective, gaine, friche voisine.',
        'Durant **un an**, nous revenons sur les zones couvertes par le devis, recherchons ce passage et reprenons le traitement. Quand la cause se situe chez un voisin ou au sous-sol commun, nous vous remettons un rapport écrit pour obtenir une action.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et bailleurs d’Arcueil : un suivi souris adapté',
      intro: 'Pour une entreprise, une souris, ce sont des stocks jetés, des câbles abîmés et un contrôle d’hygiène à risque : le suivi épouse votre activité.',
      items: [
        { t: 'Commerces alimentaires et restaurants', x: 'Plan, postes numérotés, registre et attestation exigés par le règlement 852/2004, visites hors ouverture.' },
        { t: 'Bureaux et sièges d’entreprise', x: 'Faux plafonds et goulottes contrôlés, câbles vérifiés, interventions en dehors des heures de travail.' },
        { t: 'Bailleurs sociaux et syndics', x: 'Sous-sols traités dans leur ensemble, compte rendu par résidence et par cage.' },
        { t: 'Établissements scolaires et culturels', x: 'Dispositifs hors de portée du public, passages en dehors des heures d’ouverture.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder les souris hors de votre logement à Arcueil',
      items: [
        { t: 'Les ouvertures', x: 'Vérifiez au fil des saisons le pied des murs, les soupiraux et les traversées de tuyaux ; colmatez dès 6 mm.' },
        { t: 'La nourriture', x: 'Contenants fermés, graines pour oiseaux tenues loin de la maison, gamelles vidées le soir.' },
        { t: 'Les déchets', x: 'Sacs noués, bacs fermés, local à déchets tenu propre ; un conteneur cassé se signale au bailleur.' },
        { t: 'La cave et le garage', x: 'Rayonnages plutôt que cartons posés au sol ; matelas et textiles sortis ou emballés.' },
        { t: 'Un piège témoin', x: 'Placé derrière l’électroménager ou au cellier, il révèle tout retour avant qu’une nouvelle colonie ne s’installe.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Arcueil (94110) : un exterminateur 7j/7 depuis Saint-Maurice',
      paras: [
        'Un rongeur près du lit d’un enfant, crottes dans la réserve d’une boutique avant un contrôle, gaines entamées près du disjoncteur : ces **urgences** sont prioritaires, en soirée comme le week-end.',
        'Un coup de fil au **07 68 07 72 19** ou une photo par WhatsApp : nous fixons le prix et l’heure de passage. Le technicien arrive équipé pour piéger, poser des postes verrouillés et colmater, et engage l’élimination dès sa première visite.',
      ],
    },
    mairieNote: 'À Arcueil, le syndic ou le bailleur reste l’interlocuteur pour des souris dans un immeuble. Quand une friche, un bâtiment abandonné ou un logement voisin entretient le problème et que rien n’avance, les services municipaux d’hygiène peuvent être saisis.',
  },
}
export default fiche
