import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Marolles-en-Brie (refonte du 19/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94048 : 4 781 habitants,
// 4,60 km², 1 040 hab/km²), extrait Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/marolles-en-brie.txt et article
// complet maquettes/outils/derat-blocs/wiki/marolles-en-brie.txt (commune périurbaine à une vingtaine de km de Paris, dominante
// résidentielle et forestière, partie urbaine enserrée entre le domaine de Grosbois à l’ouest et la forêt de Notre-Dame au nord
// et à l’est, vallée du Réveillon au sud avec un golf passé à 18 trous en 2015, ligne TGV au sud, RN 19, plateau briard,
// chemin du Vieux-Colombier rattaché à Boissy-Saint-Léger en 2016-2017, Réveillon sous-affluent de la Seine par l’Yerres,
// climat Météo-France, centre équestre, écoles des Buissons et de la Forêt, église Saint-Julien-de-Brioude de la première moitié
// du XIIe siècle classée en 1909, presbytère de 1771 devenu mairie en 1844, prieuré devenu château avant 1810 avec canal et
// abreuvoir, grille du Buisson (fin XVIIe et XVIIIe) et deux pavillons restants, ferme de Combault (escalier du début du
// XVIIIe, remaniée au XIXe, grange et étable antérieures à 1770), ferme de Veaurichard remplacée par une école, Belle Image
// (début XVIIe et début XVIIIe, annexée à Grosbois en 1813, nom tiré d’une chapelle), monument aux morts de 1922, puits ;
// communes limitrophes : Sucy-en-Brie au nord, Boissy-Saint-Léger à l’ouest, Santeny à l’est, Villecresnes au sud).
// Cour entre maisons de ville, square pavillonnaire, cyprès et pelouses du cimetière des Prés du Réveillon : descriptions des
// photos Commons.
// Écartés : seigneurie de 1088 et donation de 1097 (« référence souhaitée »), toponymie, résidence liée à une impératrice,
// commanditaire du Buisson, acquéreur de la Belle Image, architecte et entreprise du monument aux morts (personnes et société),
// nom de l’opérateur du centre équestre, pyramide des âges et revenus (comparaisons), gentilé (absent des sources).
// Photos : cinq inédites (église, Belle Image, pavillon du château du Buisson, cimetière des Prés du Réveillon, square
// Lucien-Toulouse) ; aucune n’est utilisée par les pages puces ou chenilles de la ville. chateau-du-buisson.jpg (pavillon) est un
// fichier Commons distinct de grille-chateau-du-buisson.jpg (page puces). L’emplacement du cimetière n’est pas précisé dans le texte.
const GEO = geo('94048', 'Marolles-en-Brie')
const WIKI_VILLE = wiki('Marolles-en-Brie', 'commune périurbaine entre Grosbois et la forêt de Notre-Dame, Réveillon, RN 19, climat, centre équestre, écoles, patrimoine de la rue Pierre-Bezançon, Belle Image, Buisson, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Granges et greniers de la rue Pierre-Bezançon, logis à lucarnes de la Belle Image, pavillons cernés par le domaine de Grosbois et la forêt de Notre-Dame, vallée du Réveillon au sud : à Marolles-en-Brie, la souris domestique passe sans cesse du jardin à la maison. Nous trouvons son refuge, plaçons pièges et boîtiers sous clé, puis bouchons toute brèche de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Marolles-en-Brie (94440) : des maisons serrées entre deux massifs boisés',
    paras: [
      'L’Insee recense **4 781 habitants** sur **4,60 km²**. Selon Wikipédia, cette commune périurbaine située à environ 20 km de Paris mêle habitat et forêt : le bâti se loge entre deux massifs, **Grosbois** côté ouest, la **forêt de Notre-Dame** côté nord et est, et la **vallée du Réveillon** clôt le sud. Dans une commune ainsi encadrée de bois, une lisière n’est jamais loin d’un jardin, et la souris fait la navette entre les deux.',
      'Une brèche d’environ **6 mm** lui ouvre votre maison. L’université de Californie ajoute qu’elle se dispense de point d’eau, ses aliments lui apportant l’humidité voulue, et qu’elle évolue dans un périmètre réduit, rarement plus de **9 mètres** autour de son nid. Notre **société de dératisation** ne pose donc rien avant d’avoir compris d’où vient l’animal et ce qui le retient : c’est la condition d’un traitement qui tienne.',
      'Nos techniciens **Certibiocide** rallient la commune depuis **Saint-Maurice**, week-end et soirées compris. Un rongeur plus massif, aux crottes épaisses, relève de la [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie). Des insectes bruns qui détalent dans la cuisine ? Consultez [cafards à Marolles-en-Brie](/cafards/marolles-en-brie). Et si le chien se gratte au retour de la forêt : [puces à Marolles-en-Brie](/puces/marolles-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '1 040 hab/km²', texte: 'en moyenne d’après l’Insee : une ville de maisons et de jardins, où haies, remises et massifs fournissent aux souris des étapes entre la lisière et la façade.', source: GEO },
    { valeur: 'XIIe s.', texte: 'pour l’église Saint-Julien-de-Brioude, construite durant sa première moitié et classée monument historique en 1909 (Wikipédia) : tout autour, le bâti ancien de la rue Pierre-Bezançon, ses granges et ses greniers.', source: WIKI_VILLE },
    { valeur: '18 à 21 jours', texte: 'suffisent à une femelle pour mettre bas, selon l’université de Californie, et des jeunes aptes à se reproduire vers 5 ou 6 semaines : en un hiver, une grange tranquille peut abriter plusieurs générations.', source: UC_IPM_SOURIS },
    { valeur: '3 à 6 mm', texte: 'la longueur d’une crotte de souris pour l’université du Nebraska, qui chiffre leur production entre 50 et 75 unités quotidiennes : sur une étagère de cellier, les preuves s’accumulent vite.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Marolles-en-Brie : église, Belle Image, Buisson, Réveillon et rues pavillonnaires',
    intro: 'Wikipédia ne détaille pas de quartiers à Marolles-en-Brie. L’inventaire du patrimoine dessine pourtant un **vieux village** le long de la rue Pierre-Bezançon, de grandes demeures vers la **rue du Pressoir** et la **route de Santeny**, et une ville de **maisons** cernée de bois, bordée au sud par le **Réveillon**. Nos cinq étapes suivent ce plan, photo à l’appui.',
    zones: [
      {
        nom: 'Saint-Julien-de-Brioude et la rue Pierre-Bezançon',
        texte: 'Bâtie dans la première moitié du XIIe siècle à la place d’une chapelle carolingienne, l’**église Saint-Julien-de-Brioude** voisine avec l’ancien prieuré, transformé en château avant 1810, canal et abreuvoir compris. Dans la rue Pierre-Bezançon se succèdent le **presbytère** daté de 1771, la **ferme de Combault** (grange et étable d’avant 1770), un puits et l’école bâtie à l’emplacement de la ferme de Veaurichard (Wikipédia). Greniers, granges, caves : ce bâti offre à la souris des volumes calmes et des joints de pierre à surveiller. Notre traitement y démarre au pied des murs et aux accès de comble.',
        photo: photoVille('marolles-en-brie', 'eglise.jpg', 'L’église Saint-Julien-de-Brioude de Marolles-en-Brie et son clocher', 'Le clocher de **Saint-Julien-de-Brioude** : autour, granges et greniers du vieux village s’inspectent à la lampe quand une souris s’y installe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Julien_Brioude_-_Marolles-en-Brie_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'La Belle Image, rue du Pressoir',
        texte: 'Au 3 de la rue du Pressoir, la **Belle Image** réunit des bâtiments du début du XVIIe siècle et du début du XVIIIe ; elle fut rattachée en 1813 au **domaine de Grosbois**, la bordure boisée ouest de la commune (Wikipédia). Une ancienne chapelle mariale, devant l’entrée, lui a donné son nom. Vieux mur de pierre, portail, dépendances : dans une demeure de cet âge, une souris trouve en hiver des combles et des remises où personne ne la dérange. Nous commençons par les murs d’enceinte et les communs avant de monter vers le logis.',
        photo: photoVille('marolles-en-brie', 'belle-image.jpg', 'La Belle Image à Marolles-en-Brie : logis à lucarnes, toit pentu, vieux mur de pierre et portail', 'La **Belle Image**, ses lucarnes et son vieux mur : dans les communs d’une demeure ancienne, une souris peut hiverner sans jamais croiser personne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Belle_Image_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le Buisson et la route de Santeny',
        texte: 'Route de Santeny, aux numéros 2-4, subsiste la grille d’honneur du Buisson, réalisée entre la fin du XVIIe siècle et le XVIIIe ; du second château, démoli, seuls **deux pavillons** sont restés debout (Wikipédia). Le monument aux morts de 1922 se trouve sur cette même route. Ce secteur résume l’habitat de caractère de la commune : bâtiments remaniés, grands jardins, murs de clôture. Une souris y choisit une dépendance peu visitée, un cellier ou un grenier de pavillon, et descend la nuit vers les pièces habitées.',
        photo: photoVille('marolles-en-brie', 'chateau-du-buisson.jpg', 'Un pavillon de l’ancien château du Buisson à Marolles-en-Brie', 'L’un des **deux pavillons** restants du château du Buisson : sous une toiture ancienne, la souris niche dans les combles ou derrière un lambris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Buisson_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le Réveillon et les Prés du Réveillon',
        texte: 'Le **Réveillon**, qui rejoint l’Yerres puis la Seine, coule dans une vallée qui limite la commune au sud ; on y trouve un golf, agrandi à 18 trous en 2015, et la ligne TGV longe ce bord (Wikipédia). Le **cimetière paysager des Prés du Réveillon**, avec ses allées de cyprès et ses pelouses, porte le nom de la rivière. Pelouses, haies et massifs donnent à la souris couvert et graines durant la belle saison. Les maisons proches de ces espaces ouverts surveillent leurs grilles de vide sanitaire et leurs portes de garage à l’automne.',
        photo: photoVille('marolles-en-brie', 'cimetiere-des-pres-du-reveillon.jpg', 'Allée bordée de cyprès et pelouses du cimetière paysager des Prés du Réveillon à Marolles-en-Brie', 'Allées de cyprès et pelouses du **cimetière des Prés du Réveillon** : haies et massifs servent d’abri à la souris pendant la belle saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_Paysager_Pr%C3%A9s_R%C3%A9veillon_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le square Lucien-Toulouse et les rues de maisons',
        texte: 'La ville d’aujourd’hui se compose de pavillons et de maisons de ville distribués en squares et en allées, comme le **square Lucien-Toulouse**, avec ses haies et son terrain. Les écoles portent les noms des **Buissons** et de la **Forêt** (Wikipédia), clin d’œil au cadre boisé. Dans ces pavillons, notre traitement cible la grille du vide sanitaire, le seuil du garage, les fourreaux électriques et les coffres de volets roulants. Côté jardin, composteur, mangeoire à oiseaux et gamelle en libre accès retiennent la souris près de la façade.',
        photo: photoVille('marolles-en-brie', 'derat-square-lucien-toulouse.jpg', 'Pavillon, haies et terrain d’un square pavillonnaire à Marolles-en-Brie', 'Un **square pavillonnaire** de Marolles-en-Brie : haies et pelouses forment une trame continue que la souris suit sans se montrer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Lucien_Toulouse_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier une souris à Marolles-en-Brie : quatre photos, quatre indices',
    intro: 'La souris domestique se montre peu : active surtout au soir tombant et en fin de nuit, elle peut ressortir de son abri jusqu’à 40 fois sur une journée (université du Nebraska). Ce sont ses traces que l’on remarque, dans une grange de la rue Pierre-Bezançon comme dans la cuisine d’un pavillon. Une image par WhatsApp nous suffit pour confirmer.',
    items: [
      {
        nom: 'La souris grise, Mus musculus',
        texte: 'Longueur totale : **13 à 18 cm**, dont une queue de **7,5 à 10 cm**, d’après l’université de Californie. Pesée, elle affiche **11 à 30 g** (Wikipédia) et franchit sans élan un obstacle de **25 cm** environ, note l’université du Nebraska. Petit rat ou grosse souris ? Nos critères visuels : [rat ou souris, apprendre à les différencier](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** à découvert : à Marolles-en-Brie, on la surprend plutôt au garage ou au cellier qu’au milieu du salon.' },
      },
      {
        nom: 'Des crottes noires de quelques millimètres',
        texte: 'L’université du Nebraska en dénombre **50 à 75** par animal chaque jour : impossible de les rater derrière une cuisinière, au fond d’un tiroir ou sur un établi. Gardez le balai au placard. Pour Santé publique France, la souris fait partie des réservoirs de la **leptospirose** ; l’université californienne y ajoute **salmonellose** et **chorioméningite lymphocytaire**. Pour comparer : [nos photos de crottes, rat contre souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes de souris** près de pièces de 10 et 20 centimes : cette échelle aide à les distinguer de celles d’un rat sur la photo que vous nous envoyez.' },
      },
      {
        nom: 'Le garde-manger pillé et le nid',
        texte: 'Sachets troués, croquettes sorties du sac, bouts de carton effilochés, une **odeur musquée** qui s’échappe du placard : la souris a trouvé sa cantine. Pour nicher, elle déchiquette papier, isolant ou chiffons et en fait une boule compacte, cachée sous un meuble bas, dans un faux plafond ou au fond d’un carton de grenier. Les premiers réflexes : [la souris dans la cuisine, nos conseils](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un dépôt de **crottes dans un placard** bas : dans une cuisine de Marolles-en-Brie, nous cherchons ensuite le passage derrière les plinthes et sous l’évier.' },
      },
      {
        nom: 'Les brèches dans le bâti',
        texte: 'Il lui faut **6 mm** de jour, pas davantage. Joint creusé d’un vieux mur de moellons, jour sous la porte d’une grange, grille de soupirail cassée, fourreau électrique mal scellé, coffre de volet roulant : tout se vérifie. Côté matériaux, l’université du Nebraska cite **cuivre tressé**, **fibre d’inox**, **grillage de maille 6 mm** et **mortier**. Notre article détaillé : [comment les souris entrent dans une maison](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une souris tapie au creux d’une **maçonnerie disjointe** : sur les murs de moellons du vieux village, ce genre de fente se rebouche après les captures.' },
      },
    ],
  },
  local: {
    titre: 'Souris à Marolles-en-Brie : bois, vieilles pierres, hiver et limites communales',
    paras: [
      'À Marolles-en-Brie, la forêt n’est jamais loin : domaine de Grosbois d’un côté, forêt de Notre-Dame de l’autre, d’après Wikipédia. Les jardins qui s’adossent à ces lisières offrent aux petits rongeurs abri et nourriture pendant la belle saison. Mais dehors, la vie d’une souris est brève, moins d’un an selon Wikipédia, alors qu’à l’abri d’un bâtiment elle peut atteindre deux à trois ans. Voilà pourquoi le garage, la cave ou l’abri de jardin d’une maison proche du bois l’intéressent tant à l’approche de l’hiver.',
      'Côté climat, Wikipédia cite Météo-France : un océanique altéré, avec des pluies modestes au printemps et un hiver froid. Une cave tempérée devient alors précieuse. Sous un toit, l’université de Californie compte **5 à 10 portées annuelles** de 5 ou 6 souriceaux. Repousser l’intervention au printemps laisse donc la colonie s’étoffer : mieux vaut lancer le traitement au premier signe.',
      'Le patrimoine de la rue Pierre-Bezançon (presbytère, ancien prieuré, fermes de Combault et de Veaurichard, puits) témoigne d’un passé agricole lié au prieuré Saint-Julien-de-Brioude (Wikipédia). Ces bâtiments ont été repris à plusieurs époques : logis de Combault remanié au XIXe siècle, bâtiments de Veaurichard rénovés autour de l’école. Chaque reprise laisse des raccords entre maçonneries d’âges différents, et c’est là qu’une souris trouve sa brèche. Dans ce bâti, nous avançons pièce par pièce et rebouchons au mortier ou au treillis selon le support.',
      'La **RN 19**, qui relie Paris à Troyes, est la grande desserte routière de la commune (Wikipédia). Le chemin du Vieux-Colombier, bordé uniquement de pavillons, est passé à Boissy-Saint-Léger lors d’un ajustement des limites en 2016-2017 : la frontière communale traverse ici des quartiers de jardins. Pour une souris, elles n’existent pas. Une maison traitée à côté d’une parcelle voisine laissée en l’état reste exposée ; dans les rues de pavillons mitoyens, un traitement coordonné entre voisins donne de meilleurs résultats.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Marolles-en-Brie (94440) : de l’appel au rebouchage, notre méthode',
    etapes: [
      { t: 'Le devis sur photo', x: 'Photographiez une crotte, un sac rongé ou une gaine abîmée puis transmettez-la sur WhatsApp, ou composez le **07 68 07 72 19**. Espèce confirmée, prix annoncé : un appartement se traite **dès 120 € TTC**, une maison, une grange aménagée ou un local font l’objet d’un devis gratuit ([détail des tarifs](/tarifs/deratisation)).' },
      { t: 'L’inspection pièce par pièce', x: 'De la cave au grenier, le technicien relève crottes, traces de passage et matériaux grignotés. Une fois le nid localisé, il recense toutes les ouvertures d’au moins 6 mm : soupiraux, joints de moellons, fourreaux, seuils de garage, coffres de volets.' },
      { t: 'Les dispositifs de capture', x: 'Pièges mécaniques ou connectés groupés par deux, espacés de **3 mètres** au maximum sur les parcours repérés, comme le recommande l’université de Californie, puis plaques engluées contre les murs et **postes d’appâtage** sous clé renfermant un biocide réservé aux professionnels. Pour un traitement sans raticide, nous proposons le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Le rebouchage et le suivi', x: 'Après les captures, nous fermons chaque entrée : treillis de cuivre, fibre d’inox, grillage fin, mortier. Un contrôle vérifie l’efficacité du traitement, complété par un second passage si besoin. Vous recevez une attestation et bénéficiez de la **garantie d’un an** sur les locaux traités.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Marolles-en-Brie (94440) : cinq situations types',
    cas: [
      { t: 'La grange ou la dépendance du vieux village', x: 'Cartons, vieux meubles, outils et sacs stockés dans une grange ancienne : la souris s’y installe sans être dérangée. Nous posons des postes verrouillés au sol, cherchons les brèches dans les murs de moellons et rebouchons au mortier. Si la grange communique avec la maison, le traitement couvre les deux.' },
      { t: 'Le pavillon adossé à la forêt', x: 'Traces dans le garage en novembre, puis grattements dans le faux plafond de la cuisine : entrée depuis le jardin, la souris a profité d’une aération cassée ou d’un seuil abîmé. Traitement : pièges au garage et dans la cuisine, grillage fin sur les aérations, seuil calfeutré.' },
      { t: 'La demeure ancienne remaniée', x: 'Logis à lucarnes, combles aménagés, ailes ajoutées au fil des siècles : dans une maison de ce type, les souris circulent entre les planchers. Nous inspectons les pièces sous toiture, posons des pièges sur les solives accessibles et repérons les fils rongés, que l’université de Californie associe à un risque d’incendie.' },
      { t: 'L’écurie ou la sellerie', x: 'La commune compte un centre équestre (Wikipédia). Foin, paille et granulés pour chevaux peuvent nourrir une colonie de souris toute l’année. Dans une sellerie ou un local à aliments, nous installons des postes numérotés hors de portée des animaux, recommandons des coffres métalliques pour le grain et passons à intervalles réguliers.' },
      { t: 'La cuisine collective ou le commerce alimentaire', x: 'Cantines et commerces alimentaires doivent, d’après le règlement (CE) 852/2004, organiser la lutte contre les nuisibles. Nous passons hors des heures de service, posons des dispositifs numérotés, tenons un registre et préparons une attestation pour le contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Marolles-en-Brie : qui paie, du bailleur au syndic ?',
    paras: [
      'Côté location, l’article 6 de la loi n° 89-462 du 6 juillet 1989 oblige le propriétaire à louer un bien sans infestation de nuisibles ou de parasites. Service-public.fr intègre d’ailleurs l’absence d’animaux nuisibles à la définition du logement décent. Si des souris apparaissent à votre arrivée, prévenez le bailleur par écrit et joignez des photos datées.',
      'Copropriété, maisons de ville groupées autour d’une cour : quand les souris occupent des locaux communs, c’est au syndic de commander la dératisation, dont le coût fait partie des charges que le bailleur peut récupérer auprès du locataire (service-public.fr). Prévenez le conseil syndical et vos voisins, car un traitement isolé laisse le foyer intact.',
      'En maison individuelle, le propriétaire occupant assume seul la dépense. Notre attestation détaille les lieux traités et les brèches fermées, un justificatif utile si vous louez le bien plus tard. Pour la répartition des frais : [locataire, bailleur ou syndic, qui règle la dératisation](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement contre les souris à Marolles-en-Brie ?', a: 'Un appartement est traité **dès 120 € TTC**. Pour un pavillon avec sous-sol, une demeure ancienne avec grange ou un local, nous établissons un devis gratuit après photos ou visite. Le montant est arrêté avant l’intervention ([tarifs](/tarifs/deratisation)).' },
    { q: 'Pouvez-vous intervenir en urgence à Marolles-en-Brie un dimanche ou en soirée ?', a: 'Oui, 7j/7, dimanche et soirées compris. Souris dans une chambre d’enfant, gaine rongée près d’un tableau électrique, cuisine collective avant une inspection : appelez ou écrivez sur WhatsApp, un exterminateur se met en route depuis Saint-Maurice dès que le créneau est fixé.' },
    { q: 'Ma maison longe la forêt de Notre-Dame : comment éviter les souris ?', a: 'En fermant la maison plutôt qu’en surveillant la forêt : grilles fines sur les aérations du vide sanitaire, bas de porte du garage étanche, aucun stock de bûches contre le mur, graines et croquettes en bac fermé. Après notre traitement, ce sont ces précautions qui empêchent le retour.' },
    { q: 'J’habite près du domaine de Grosbois : la lisière explique-t-elle mes souris ?', a: 'Elle peut y contribuer : les jardins voisins d’une grande emprise boisée reçoivent la visite de petits rongeurs. Mais une souris n’entre que si elle trouve une brèche et de quoi manger. Notre diagnostic part donc de votre maison : passages, réserves, déchets.' },
    { q: 'Ma maison ancienne rue Pierre-Bezançon a une grange : faut-il la traiter aussi ?', a: 'Oui, si elle communique avec l’habitation ou si l’on y stocke des denrées. Une grange de moellons offre des joints creusés, des combles calmes et des cartons à déchiqueter. Nous l’intégrons au traitement et rebouchons les passages vers la maison.' },
    { q: 'Les bâtiments anciens du vieux village peuvent-ils être traités sans dégât ?', a: 'Oui. Pièges et postes se posent sans percer, et le rebouchage emploie des matériaux compatibles avec la maçonnerie ancienne, mortier adapté ou grillage amovible. Près d’un édifice protégé comme l’église classée, nous définissons d’abord la méthode avec le propriétaire ou le gestionnaire.' },
    { q: 'Le Réveillon coule au sud de la commune : attire-t-il les souris ?', a: 'Pas vraiment : l’université de Californie explique que cette espèce boit à peine, ses aliments couvrant ses besoins en eau. Au bord de l’eau, on rencontre plutôt des rats ; si les traces sont grosses, voyez la [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie).' },
    { q: 'J’ai un cheval ou des poules : comment protéger leur nourriture des souris ?', a: 'Grain et granulés en coffres métalliques fermés, sacs jamais posés au sol, restes ramassés chaque soir. Marolles-en-Brie compte un centre équestre (Wikipédia), et toute réserve d’aliments pour animaux attire les rongeurs. Pour n’utiliser aucun produit près des bêtes, le [piège Ekomille](/services/deratisation-ecologique) capture sans raticide.' },
    { q: 'Traitez-vous les écoles et équipements de Marolles-en-Brie ?', a: 'Oui, sur demande du gestionnaire. Les écoles des Buissons et de la Forêt (Wikipédia), comme tout bâtiment recevant des enfants, se traitent hors temps scolaire, avec des dispositifs verrouillés, fixés et reportés sur un plan.' },
    { q: 'Ma maison de ville donne sur une cour commune : que faire ?', a: 'Cour, local à poubelles ou murs mitoyens partagés : la souris circule d’un logement à l’autre. Un traitement simultané de toutes les maisons touchées, ou au minimum des parties communes, l’empêche de se réfugier chez le voisin.' },
    { q: 'Ma maison est dans un square pavillonnaire : les haies posent-elles problème ?', a: 'Une haie épaisse, au pied garni de feuilles, sert de corridor entre jardins. Dégagez sa base, ramassez les feuilles contre la façade et éloignez le composteur de la maison : ces gestes complètent notre traitement.' },
    { q: 'Une souris capturée vivante peut-elle être lâchée en forêt ?', a: 'C’est déconseillé : l’université de Californie signale qu’une souris déplacée jusqu’à 800 mètres environ sait revenir, et à Marolles-en-Brie les bois encadrent les maisons. Si vous capturez vivant, bouchez les entrées sans attendre.' },
    { q: 'Que faire des crottes trouvées dans un tiroir ?', a: 'D’abord ne pas les balayer. Le protocole des centres américains de contrôle des maladies : fenêtres ouvertes une demi-heure, gants, Javel diluée à un dixième pulvérisée sur la zone, pose de 5 minutes, essuyage au papier jeté en sac clos. Plus d’informations : [leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Des trottinements dans le plafond en soirée : est-ce une souris ?', a: 'C’est probable si les bruits sont brefs et reviennent en début de soirée et avant l’aube, ses heures d’activité selon l’université du Nebraska. Nous ouvrons les trappes, cherchons crottes et nid, puis posons les pièges au bon endroit ([souris dans les murs](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Un piège à glu, est-ce efficace ?', a: 'Bien placée, à plat contre un mur sur un trajet, la plaque engluée capture. Nous la plaçons hors d’atteinte des petits et des animaux, avec un contrôle à chaque passage. Dans un gîte ou une location saisonnière, voyez notre retour d’expérience : [plaque de glu en gîte](/blog/souris-piege-glu-gite-location).' },
    { q: 'Et les répulsifs à ultrasons ?', a: 'Pour l’université de Californie, leur apport reste très limité. Le résultat dépend du piégeage et surtout du rebouchage des brèches ([ultrasons : ce qu’il faut savoir](/blog/ultrasons-anti-rongeurs-efficaces)).' },
    { q: 'Pourquoi le nid est-il près de l’endroit où je vois la souris ?', a: 'Parce que son rayon d’action ne dépasse guère 9 mètres autour du gîte, d’après l’université de Californie. Vue sous l’évier, elle loge dans la cuisine ou la pièce d’à côté : doublage, plinthe creuse, socle de meuble. C’est là que nous concentrons la recherche.' },
    { q: 'Combien de temps faut-il pour se débarrasser des souris ?', a: 'Quelques nuits pour les premières prises au piège, plusieurs jours pour l’effet des appâts (université de Californie). La durée totale dépend du nombre d’individus et des brèches. Nous revenons constater la fin de l’activité, avec un second passage si besoin.' },
    { q: 'Quelles communes autour de Marolles-en-Brie desservez-vous ?', a: 'Oui : [Sucy-en-Brie](/souris/sucy-en-brie) au nord, [Boissy-Saint-Léger](/souris/boissy-saint-leger) à l’ouest, [Santeny](/souris/santeny) à l’est et [Villecresnes](/souris/villecresnes) au sud, et plus largement tout le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Comment fonctionne la garantie d’un an ?', a: 'Douze mois de couverture : en cas de retour d’une souris dans les pièces traitées, nous revenons faire le constat et reprendre le traitement. Pour le devis, sans engagement, le **07 68 07 72 19** et WhatsApp sont à votre disposition, avec un véhicule banalisé si vous le souhaitez.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Souris à Marolles-en-Brie (94440) : 7 points à retenir',
      points: [
        '**Tarif** : un appartement dès 120 € TTC ; maison, grange ou local sur devis gratuit ([prix](/tarifs/deratisation)).',
        '**Brèche de 6 mm** : la souris passe, nous la rebouchons une fois les captures faites.',
        '**Rayon de 9 m** : le nid se cache en général tout près de là où la souris apparaît.',
        '**Bois tout autour** : Grosbois et la forêt de Notre-Dame bordent les jardins, la maison doit rester close.',
        '**Vieux bâti** : granges, greniers et murs de moellons de la rue Pierre-Bezançon demandent une inspection fine.',
        '**Outils variés** : pièges, plaques, boîtiers verrouillés ou multicapture sans raticide.',
        '**Une équipe Certibiocide** joignable 7j/7, attestation remise et garantie d’un an.',
      ],
    },
    barometre: 'Pour la biologie de la souris, nous citons deux universités américaines (Californie, Nebraska), Santé publique France et Wikipédia ; Insee et article Wikipédia de la commune pour Marolles-en-Brie. Le détail de nos interventions : [service souris](/services/souris).',
    interventionNote: 'Exemple concret : [souris capturées à la plaque engluée dans un appartement parisien](/blog/souris-plaque-engluee-paris-11). Vous louez votre maison en courte durée ? Lisez aussi [souris dans une location de vacances](/blog/souris-airbnb-saint-maur-des-fosses).',
    methodes: {
      titre: 'Souris à Marolles-en-Brie : pièges, boîtiers, multicapture et rebouchage',
      intro: 'Une grange de moellons, un pavillon en lisière et une cuisine collective ne demandent pas le même équipement. Nos solutions pour l’élimination des souris à Marolles-en-Brie :',
      items: [
        { t: 'Les pièges, classiques ou connectés', x: 'Deux par deux, avec 3 mètres d’écart au maximum. Le modèle connecté signale chaque prise : commode pour une grange ou une dépendance où l’on va rarement.' },
        { t: 'Les plaques de glu', x: 'Appuyées contre les murs sur les passages, vérifiées à chaque visite et placées hors d’atteinte des enfants et des animaux.' },
        { t: 'Les boîtiers à appât sécurisés', x: 'Verrouillés, garnis d’un biocide professionnel, installés par un technicien Certibiocide ; l’effet de l’appât demande plusieurs jours. Pour les caves, garages et dépendances.' },
        { t: 'La capture sans raticide', x: 'Le [dispositif Ekomille](/services/deratisation-ecologique) piège les rongeurs en série sans poison : adapté près d’un potager, d’animaux d’élevage ou d’une écurie.' },
        { t: 'Le rebouchage', x: 'Cuivre en treillis, fibre d’inox, grillage maillé à 6 mm ou mortier (université du Nebraska), pour fermer la porte durablement.' },
      ],
    },
    pourquoi: {
      titre: 'Marolles-en-Brie : six atouts de notre société de dératisation contre les souris',
      items: [
        { t: 'Le prix connu à l’avance', x: 'Appartement dès 120 € TTC ; maison et local sur devis gratuit, envoyé après photos.' },
        { t: 'Un diagnostic avant la pose', x: 'Avant toute pose, notre dératiseur localise le gîte, les parcours et ce qui nourrit l’animal.' },
        { t: 'Des produits maniés par des certifiés', x: 'Le Certibiocide de nos techniciens encadre l’usage des biocides professionnels.' },
        { t: 'Le bâti refermé', x: 'Pas de résultat durable sans rebouchage : chaque brèche est fermée après les captures.' },
        { t: 'Des justificatifs clairs', x: 'Attestation listant pièces traitées et points d’entrée, pour votre propriétaire, votre syndic ou l’inspecteur sanitaire.' },
        { t: 'La réactivité en cas d’urgence', x: 'Une équipe basée à Saint-Maurice, mobilisable tous les jours, en voiture sans marquage si besoin.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Marolles-en-Brie : les bons et les mauvais réflexes',
      faire: [
        'Ranger céréales, farine, graines et croquettes dans des **récipients rigides et fermés**.',
        'Vider la **poubelle** chaque soir et fermer son couvercle.',
        'Photographier **crottes et emballages rongés**, avec un objet pour l’échelle.',
        'Noter **les moments et les pièces** où les bruits reviennent.',
        'Dégager les accès à la **grange**, au garage, à la cave et aux combles.',
      ],
      eviter: [
        'Aspirer ou balayer les **crottes sans les humidifier**.',
        'Combler les trous **avant le diagnostic** : ils trahissent les trajets.',
        'Disposer soi-même des **granulés raticides** dans les pièces de vie.',
        'Laisser **croquettes et grain** accessibles toute la nuit.',
        'Installer un **diffuseur à ultrasons** en pensant régler le problème.',
      ],
      note: 'Pour poser vous-même un piège de contrôle après notre passage : [les emplacements qui fonctionnent](/blog/ou-poser-piege-a-souris).',
    },
    tarifsIntro: 'À Marolles-en-Brie, nous chiffrons selon le bien (appartement, pavillon, maison ancienne avec dépendances, local), la surface à équiper et le nombre de brèches à fermer. Un appartement commence à 120 € TTC ; pour les autres biens, le devis est gratuit.',
    garantie: {
      titre: 'Une souris revient à Marolles-en-Brie ? Notre garantie d’un an',
      paras: [
        'Si une souris reparaît, une entrée a échappé au rebouchage : grille de soupirail derrière un massif, joint de grange hors de vue, coffre de volet, ou maison mitoyenne non traitée.',
        'Pendant **douze mois**, nous revenons, trouvons l’accès et refaisons le traitement des zones couvertes par le devis. Si la cause se trouve chez un voisin ou dans un local commun, notre rapport l’établit noir sur blanc.',
      ],
    },
    pros: {
      titre: 'Professionnels de Marolles-en-Brie : un suivi souris adapté à votre activité',
      intro: 'Écurie, cantine, commerce ou propriété de caractère ouverte au public : une souris abîme stocks et câbles et peut compromettre une inspection. Nous calons le suivi sur votre fonctionnement.',
      items: [
        { t: 'Centres équestres et élevages', x: 'Selleries, réserves de foin et de grain : postes numérotés hors de portée des animaux, conseils de stockage.' },
        { t: 'Écoles et cuisines collectives', x: 'Interventions hors service, dispositifs fixés et verrouillés, plan transmis au gestionnaire.' },
        { t: 'Commerces et restauration', x: 'Registre des visites, attestation, conformité au règlement (CE) 852/2004.' },
        { t: 'Propriétaires et gestionnaires de biens', x: 'Maisons louées, gîtes, demeures anciennes : intervention entre deux occupations, rapport détaillé.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : protéger durablement sa maison de Marolles-en-Brie',
      items: [
        { t: 'Les accès', x: 'Contrôlez au printemps et à l’automne soupiraux, seuils, fourreaux et joints de pierre ; fermez toute brèche dès 6 mm.' },
        { t: 'Le jardin et la lisière', x: 'Bois de chauffage loin de la façade, pied des haies dégagé, composteur fermé.' },
        { t: 'Les réserves', x: 'Grain, granulés, graines et croquettes en coffres métalliques ou bacs hermétiques.' },
        { t: 'Les dépendances', x: 'Granges et garages rangés sur étagères, portes ajustées, aérations grillagées.' },
        { t: 'Le contrôle', x: 'Un piège témoin dans la cave ou la grange signale toute nouvelle visite.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Marolles-en-Brie (94440) : un exterminateur disponible 7j/7',
      paras: [
        'Un rongeur près du berceau, des fils dénudés par les dents d’une souris derrière un compteur, des crottes dans la cuisine d’une cantine à la veille d’un contrôle : ce sont des **urgences**, prises en charge avant le reste, soirée et week-end inclus.',
        'Joignez-nous au **07 68 07 72 19** ou sur WhatsApp, photo à l’appui, pour convenir d’un rendez-vous et d’un prix. Depuis Saint-Maurice, le technicien emporte pièges, boîtiers sous clé et matériaux de rebouchage pour enclencher l’élimination dès le premier rendez-vous.',
      ],
    },
    mairieNote: 'À Marolles-en-Brie, lorsqu’une friche ou une maison voisine laissée sans entretien alimente les souris et que son propriétaire ne fait rien, la mairie, compétente en matière de salubrité, peut être alertée.',
  },
}
export default fiche
