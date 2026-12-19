// Fourmis à Boissy-Saint-Léger (94470) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94004 : 17 325 habitants, 8,92 km², 1 943 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/boissy-saint-leger.txt (château de Grosbois : terres de 1190, domaine royal en 1226, corps
// de logis de 1597, mur d’enceinte de 1623, achèvement vers 1640, centre d’entraînement et musée du trot, protections de 1933, 1948
// et 1964) ; faute d’extrait sur la commune, article Wikipédia « Boissy-Saint-Léger » (RN 19, 18 km de Notre-Dame, altitude de 37
// à 102 m, communes limitrophes, RER A, bus et Noctilien, Haie Griselle 2 480 logements, Hêtraie, places des Érables et Boulaie,
// 4 146 habitants en 1962, grands ensembles au nord de la gare, Bucciacus, Boissy-la-Montagne, église, temple rue Mercière,
// chapelle du Bois-Clary, château du Piple inscrit en 1975) ; coulée verte et terminus du RER A : extrait du dossier limeil-brevannes.
// Ferme, lavoir, bains-douches, école Vallou, allée des Pêcheurs, square, presbytère, plan d’eau, rues : descriptions des photos.
// Voisines : les cinq communes limitrophes données par l’article Wikipédia de la commune (Bonneuil-sur-Marne, Sucy-en-Brie,
// Limeil-Brévannes, Villecresnes, Marolles-en-Brie) ; Villecresnes est aussi confirmée par le dossier villecresnes.
// Photos : 5 jamais utilisées sur les pages cafards, souris et chenilles de la ville (ferme de Boissy, lavoir du boulevard
// Léon-Révillon, école Vallou, allée des Pêcheurs, square Maréchal-Berthier). grosbois-facade.jpg écartée (même fichier
// Commons que chateau-de-grosbois.jpg, déjà pris par la page souris).
// Écartés par prudence : personnes liées à Grosbois, tournages, Seconde Guerre mondiale, musée présenté comme « le plus important »
// (palmarès), société acquéreuse du domaine et plate-forme d’un opérateur de transport (sociétés), population de la Haie Griselle
// et de la Hêtraie (chiffres contradictoires), « quartier prioritaire », surface de 450 ha et date d’achat (hors Wikipédia), nom du lycée.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94004', 'Boissy-Saint-Léger')
const WIKI_BSL = wiki('Boissy-Saint-Léger', 'RN 19, altitude, communes limitrophes, RER A et bus, cités de la Haie Griselle et de la Hêtraie, population depuis 1962, noms anciens, lieux de culte, château du Piple')
const WIKI_GROSBOIS = wiki('Château de Grosbois', 'histoire du domaine, construction du château, mur d’enceinte, centre d’entraînement et musée du trot, protections au titre des monuments historiques')
const WIKI_LB_COULEE = wiki('Limeil-Brévannes', 'coulée verte reliant la commune au terminus du RER A de Boissy-Saint-Léger')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Boissy-Saint-Léger tient en trois paysages : le vaste domaine du château de Grosbois, les immeubles de la Hêtraie et de la Haie Griselle au nord de la gare, et un vieux bourg prolongé de rues pavillonnaires. La fourmi d’un potager n’a rien en commun avec celle qui passe l’hiver dans un immeuble chauffé. Avant de traiter, nous la regardons donc de près.',
  societe: {
    titre: 'Fourmis à Boissy-Saint-Léger (94470) : notre société de désinsectisation, de Grosbois à la Haie Griselle',
    paras: [
      'Selon geo.api.gouv.fr, la commune compte **17 325 habitants** pour **8,92 km²**, pour une densité de **1 943 au km²**. Posée sur la RN 19, à 18 km de Notre-Dame d’après Wikipédia, elle s’étage entre 37 et 102 mètres d’altitude. On n’y comptait que 4 146 habitants en 1962 : les grands ensembles élevés dès les années 1960 au nord de la station du RER A ont transformé la ville, sans effacer le bourg ancien ni le domaine de Grosbois.',
      'Cette juxtaposition dicte notre façon de travailler. Dans un immeuble chauffé tout l’hiver, une fourmi d’intérieur peut vivre sans jamais sortir ; une maison avec jardin voit plutôt arriver les colonies du sol ; une vieille dépendance en bois exposée à la pluie peut attirer la charpentière. Notre **société de désinsectisation** identifie donc l’insecte avant d’ouvrir le moindre tube de gel.',
      'Notre point de départ est **Saint-Maurice**, tous les jours, soir et week-end compris. À Boissy-Saint-Léger, nous traitons également les [acariens](/acariens/boissy-saint-leger), les [punaises de lit](/punaises-de-lit/boissy-saint-leger), les [anthrènes](/anthrenes/boissy-saint-leger) et les [nids de frelons](/destruction-nid-frelon/boissy-saint-leger) ; pour les rongeurs, tout se trouve sur la page [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger).',
    ],
  },
  chiffres: [
    { valeur: '1 943', texte: 'habitants par km² (geo.api.gouv.fr), une moyenne qui cache des contrastes : domaine boisé d’un côté, immeubles resserrés de l’autre. Dans les seconds, une colonie d’intérieur voyage de logement en logement par les gaines ; dans le premier, les fourmis restent à leur place, dehors.', source: GEO },
    { valeur: '2 480 logements', texte: 'composent la cité de la Haie Griselle, d’après Wikipédia. Dans un ensemble de cette taille, soigner un seul appartement ne règle rien face à une espèce des bâtiments chauffés : il faut coordonner tous les foyers touchés et les parties communes.', source: WIKI_BSL },
    { valeur: '28 ans et 8 mois', texte: 'record de longévité relevé en laboratoire chez une reine de Lasius niger (Wikipédia), dont la vie ordinaire tourne autour de vingt ans. Tant qu’elle pond, la fourmilière se reconstitue : viser les seules ouvrières ne mène nulle part.', source: WIKI_LASIUS },
    { valeur: '1,5 à 2,5 mm', texte: 'au maximum : c’est la taille d’une ouvrière de pharaon, de teinte jaune pâle (Wikipédia). Cette espèce reste toute l’année à l’abri des bâtiments chauffés : sa colonne se devine à peine le long d’une plinthe ou au bord d’un plan de travail.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Boissy-Saint-Léger : cinq photos, de la ferme au square Maréchal-Berthier',
    intro: 'L’ancienne Bucciacus du VIe siècle, rebaptisée un temps Boissy-la-Montagne sous la Révolution, garde un patrimoine varié : église Saint-Léger, temple de la rue Mercière, chapelle du Bois-Clary, château du Piple inscrit en 1975, domaine de Grosbois classé en 1948. Les cinq lieux retenus ici sont plus modestes, mais ce sont eux qui montrent où vivent les fourmis.',
    zones: [
      {
        nom: 'La ferme de Boissy et ses bâtiments anciens',
        texte: 'Les **vieux bâtiments de la ferme de Boissy** rappellent le passé rural de la commune. Murs épais, granges, charpentes et appentis : dans ce type de bâti, deux fourmis peuvent concerner un propriétaire. La fourmi noire des jardins niche au pied des maçonneries, dans la terre ou sous un pavé, et s’infiltre par les joints dégradés ; la charpentière ne s’installe que là où le bois a pris l’eau, sous une gouttière percée ou au contact du sol. Tenir les pièces de charpente au sec reste la protection décisive.',
        photo: photoVille('boissy-saint-leger', 'ferme-de-boissy.jpg', 'Les bâtiments anciens de la ferme de Boissy à Boissy-Saint-Léger', 'La **ferme de Boissy** : vieilles charpentes et murs épais, un décor où seule l’humidité du bois ouvre la porte à la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Boissy_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Le lavoir du boulevard Léon-Révillon',
        texte: 'Un toit de tuiles posé sur des **poteaux de bois**, un bassin en contrebas : le **lavoir** du boulevard Léon-Révillon témoigne de la vie d’autrefois. Un abri ouvert et humide de ce genre illustre ce que recherche la charpentière : du bois exposé aux éclaboussures et à la pluie, qu’elle évide pour y loger sa colonie sans le manger. Chez un particulier, le même scénario se joue avec un auvent, une pergola ou un abri de jardin. L’indice à guetter, selon les entomologistes du Kentucky, est une poussière claire au pied d’un poteau.',
        photo: photoVille('boissy-saint-leger', 'lavoir-boulevard-revillon.jpg', 'Lavoir couvert d’un toit de tuiles sur poteaux de bois avec bassin, boulevard Léon-Révillon à Boissy-Saint-Léger', 'Le **lavoir** du boulevard Léon-Révillon : bois et eau, l’alliance que guette la charpentière ; chez vous, surveillez pergolas et abris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_21bis_Boulevard_L%C3%A9on_R%C3%A9villon_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'L’école Vallou et son portail de pierre',
        texte: 'Un **portail cintré en pierre**, gravé « École communale de filles » : l’**école Vallou** garde la trace de son histoire. Dans un établissement scolaire, les fourmis s’invitent là où l’on mange et là où l’on range : réfectoire, salle où traînent des goûters, local de rangement donnant sur la cour. Pour ces lieux, nous venons quand les enfants sont absents, sans aucune pulvérisation, avec des gouttes d’appât placées hors d’atteinte, et nous laissons un compte rendu au gestionnaire du bâtiment.',
        photo: photoVille('boissy-saint-leger', 'ecole-vallou.jpg', 'Portail cintré en pierre gravé École communale de filles, école Vallou à Boissy-Saint-Léger', 'L’**école Vallou** : goûters et réfectoire attirent les fourmis dans une école ; nous intervenons hors de la présence des élèves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_Primaire_Vallou_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Une passerelle de bois, allée des Pêcheurs',
        texte: 'Une **passerelle en bois** s’avance dans l’**allée des Pêcheurs**, entre des arbustes taillés et une rambarde. Planches, massifs et terre fraîche : fourmi des gazons et fourmi noire y trouvent un habitat à leur mesure. L’université du Kentucky rappelle que ces colonies retournent la terre et recyclent les débris, et qu’on ne les combat que si elles pénètrent dans un logement ou dégradent un ouvrage. Une passerelle saine et sèche n’intéresse pas la charpentière ; une planche qui pourrit au contact de l’humidité, si.',
        photo: photoVille('boissy-saint-leger', 'allee-des-pecheurs.jpg', 'Passerelle en bois entre des arbustes taillés et une rambarde, allée des Pêcheurs à Boissy-Saint-Léger', 'L’**allée des Pêcheurs** : massifs, planches et terre meuble, un territoire de fourmis de plein air qui ne réclame aucun produit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_P%C3%AAcheurs_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Gravier et marronniers au square Maréchal-Berthier',
        texte: 'Allée de gravier, pelouses fleuries, **marronniers** taillés : le **square Maréchal-Berthier** offre un petit jardin public. Sous un tel gravier et au bord des pelouses, Tetramorium et Lasius niger peuvent creuser leurs galeries sans causer le moindre dégât. Pour les maisons et immeubles qui bordent un espace de ce type, la règle consiste à garder les pieds de façade nets, sans paillage ni bac à fleurs plaqué contre le mur, comme le conseille l’université de Californie.',
        photo: photoVille('boissy-saint-leger', 'square-marechal-berthier.jpg', 'Allée de gravier, pelouses fleuries et marronniers taillés du square Maréchal-Berthier à Boissy-Saint-Léger', 'Le **square Maréchal-Berthier** : gravier et pelouses fleuries, le domaine des petites fourmis du sol, à laisser tranquilles tant qu’elles restent dehors.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Mar%C3%A9chal_Berthier_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi visite votre logement à Boissy-Saint-Léger, et quel traitement lui opposer ?',
    intro: 'Le diagnostic tient en quelques questions : quelle couleur, quelle taille, par où passe l’insecte, à quelle période se montre-t-il ? Une photo rapprochée prise à côté d’une règle, et une autre de son parcours, nous suffisent en général pour savoir si le nid se trouve au jardin, dans une cloison tiède ou dans une pièce de bois.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Entre noir et brun foncé, ses ouvrières mesurent **3 à 5 mm** ; selon la saison, on en compte **5 000 à 15 000** par colonie, autour d’une reine qui atteint ordinairement une vingtaine d’années ; en laboratoire, l’une d’elles a vécu **28 ans et 8 mois**. Une reine féconde remplace sans relâche les ouvrières perdues. Rues pavillonnaires, abords du bourg, jardins arborés : c’est l’espèce des maisons entourées de verdure.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger : le nid dort sous la pelouse ou une dalle, et seules ses pourvoyeuses visitent la cuisine.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Petite et jaunâtre, son ouvrière mesure de **1,5 à 2,5 mm**. Ce sont les **bâtiments chauffés** qui l’hébergent en toute saison : logements collectifs, hôpitaux, résidences. Elle se déplace par les gaines électriques, les colonnes d’eau et les doublages de cloisons. Dans un logement collectif, une file très fine qui persiste en hiver près d’un point d’eau doit la faire suspecter ; l’aérosol est alors à bannir, car il ne règle que la partie visible du problème.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : une miniature couleur paille, cantonnée aux immeubles et aux établissements chauffés ; le gel reste la seule parade.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Impossible à confondre avec les précédentes : ses ouvrières font **7 à 15 mm**, sa reine près de **19 mm**. Elle évide un bois **humide ou abîmé** pour y aménager ses loges, sans le consommer, et en rejette une sciure fine. Les ailés s’envolent pour l’essentiel en **mai** et en **juin**, quelques retardataires en août. Vieilles granges, appentis, pergolas, palissades et poteaux plantés en terre sont ses refuges possibles dans une commune où bâti ancien et jardins se mêlent.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : pas de bois humide ou dégradé, pas de colonie ; sa sciure la trahit au pied des poteaux.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Sombre et menue, Tetramorium vit sous le **gazon**, les **dallages** et les **pavés**. On la remarque au bord des allées, dans les joints d’une terrasse ou sur le gravier d’un square. Elle ne fait aucun dégât et ne mérite un traitement que si elle s’introduit sous une baie ou une porte-fenêtre posée au ras du dallage.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : terrasses, gravier et pelouses ; elle ne nous concerne qu’une fois à l’intérieur.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Boissy-Saint-Léger : ce que changent Grosbois, les grands ensembles et le vieux bourg',
    paras: [
      'Le domaine de Grosbois pèse dans l’histoire et le paysage de la commune. D’après Wikipédia, ses terres sont échangées en 1190 avec l’abbaye Saint-Victor de Paris contre des parcelles du bois de Vincennes, puis citées en 1226 comme domaine royal de chasse. Le corps de logis central est édifié en 1597, le mur d’enceinte en 1623, et le château s’achève vers 1640 avec deux ailes encadrant la cour d’honneur. Des chevaux de course s’y entraînent aujourd’hui, et le château héberge un musée consacré au trot. Pour les maisons proches d’un ensemble boisé de cette ampleur, les fourmis du sol sont des voisines ordinaires : elles ne posent problème que si elles franchissent un seuil.',
      'Au nord de la gare, la Haie Griselle et la Hêtraie forment les deux grandes cités de la commune ; la première compte à elle seule 2 480 logements, avec, d’après Wikipédia, la place Boulaie et la place des Érables. Une photo montre aussi un plan d’eau bordé de roseaux au pied d’immeubles, au nord de la ville. Dans un ensemble collectif de cette ampleur, une fourmi d’intérieur peut circuler entre appartements par les colonnes montantes, les gaines et les vides techniques : seul un traitement coordonné par le bailleur, appartement par appartement et dans les communs, vient à bout d’une telle colonie.',
      'Plusieurs repères anciens jalonnent la ville : l’église Saint-Léger, le presbytère de pierre du vieux bourg, le château du Piple et son parc planté de marronniers, le temple protestant situé rue Mercière, la chapelle du Bois-Clary. S’y ajoutent de petits édifices de la vie d’autrefois, des bains-douches en pierre et brique, un lavoir à poteaux de bois. Dans ces bâtiments comme dans les maisons anciennes, les points faibles face aux fourmis s’appellent joints de pierre usés, seuils affaissés et boiseries exposées à l’humidité.',
      'Terminus de la ligne A du RER, la gare de Boissy-Saint-Léger voit arriver, le long de ses voies de garage, la coulée verte de Limeil-Brévannes, tracée sur l’emprise de l’ancienne voie Paris-Bastille à Marles-en-Brie. Des bus du réseau Marne et Seine et, la nuit, du Noctilien complètent la desserte. Le reste de la commune aligne des rues de pavillons bordées de haies et de jardins, comme l’allée des Vignes ou la rue Stéphanie. Là, les fourmis viennent du dehors : pied de façade, terrasse, massif collé au mur.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Boissy-Saint-Léger (94470) : le déroulé',
    etapes: [
      { t: 'Le devis à partir d’une image', x: 'Il nous faut un cliché de la fourmi, posée près d’un mètre ruban, et un autre de la colonne en mouvement. Par WhatsApp, ou en appelant le **07 68 07 72 19**, ces deux images nous livrent l’espèce probable et le prix : un appartement se traite **dès 120 € TTC** ; maison, jardin, boutique ou immeuble font l’objet d’un devis gratuit ([détail des prix](/tarifs/fourmis)).' },
      { t: 'Pister la colonne', x: 'Une fois chez vous, notre technicien repère les fourmis là où vous les signalez, puis remonte leur chemin jusqu’à l’ouverture qu’elles empruntent : joint de plinthe, seuil, encadrement de fenêtre, traversée de tuyau ou de câble. À l’extérieur, il examine massifs, terrasse, bordures et soubassement, comme le préconise l’université du Kentucky.' },
      { t: 'Un appât pour atteindre la reine', x: 'Le long de la piste, il dépose un **gel appât professionnel** correspondant à la fourmi identifiée. Les ouvrières le consomment et en nourrissent la colonie, larves et reine comprises : c’est ainsi qu’on obtient l’élimination de la colonie. Quand le nid est accessible, dans un massif, sous une dalle ou dans une poutre, notre technicien **Certibiocide** le traite aussi de façon ciblée.' },
      { t: 'Boucher, contrôler, garantir', x: 'Quand la file s’est tarie, les accès sont colmatés, ou signalés au bailleur ou au syndic s’ils relèvent de lui. En général, l’activité devient faible dès **48 h**, la colonie complète pouvant résister plusieurs semaines. Nous revenons contrôler, repassons si besoin, assurons une garantie d’**un an** et fournissons une attestation sur simple demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Boissy-Saint-Léger (94470) : cinq situations courantes',
    cas: [
      { t: 'Des fourmis pâles dans une même cage d’escalier', x: 'Dans un immeuble chauffé, trois foyers repèrent en janvier de toutes petites fourmis couleur paille autour des éviers et des radiateurs. L’hypothèse de la pharaon s’impose : pas d’aérosol, gel dans chaque logement concerné, lettre au bailleur pour programmer les communs.' },
      { t: 'Une colonne venue du potager', x: 'Dans une maison avec jardin, une procession de fourmis noires quitte une bordure de potager, franchit le seuil de la cuisine et file vers le placard à sucre. Gel sur le trajet, bordure éloignée de la façade, seuil rejointoyé.' },
      { t: 'Une poutre qui laisse tomber de la poussière', x: 'Dans une dépendance ancienne, de grosses fourmis noires et de la sciure claire tombée d’une poutre où l’eau s’infiltre. Charpentière : fuite à réparer, galeries traitées, poutre à surveiller.' },
      { t: 'Une boutique alimentaire', x: 'Des ouvrières sur un présentoir et dans la réserve d’un commerce de bouche. Passage avant l’ouverture, gel à distance des produits, document remis pour le registre sanitaire.' },
      { t: 'Un essaim sorti du plancher', x: 'En mai, des fourmis ailées s’échappent du plancher d’un séjour. Si l’essaim naît à l’intérieur, le nid aussi : recherche de la colonie, gel, traitement ciblé, puis vérification des bois voisins.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Boissy-Saint-Léger : locataire, bailleur ou syndic, qui finance le traitement ?',
    paras: [
      'Vous louez ? Le texte de référence est l’article 6 de la loi du 6 juillet 1989 : le propriétaire doit vous fournir un logement **décent**, débarrassé des nuisibles et des parasites, rappelle service-public.fr. Si les fourmis étaient déjà là à votre arrivée, ou si un défaut du bâti les entretient (gaine non obturée, seuil fissuré, bois pourri), c’est à lui de payer. Prévenez-le par écrit, avec des photos datées.',
      'Une colonie surgie en cours de location, limitée à votre appartement, se règle en général à vos frais. Lorsque d’autres appartements sont touchés, ou que les fourmis arrivent du sous-sol, d’une colonne ou des communs, le **bailleur** ou le **syndic** prend la main ; il peut ensuite répercuter sur les charges récupérables le coût de la désinsectisation des parties communes.',
      'Côté pavillons, rue Stéphanie comme allée des Vignes, chaque propriétaire règle son propre traitement. Commerces alimentaires, cantines et restaurants sont tenus par le règlement (CE) 852/2004 de maîtriser les nuisibles : nous leur remettons un document mentionnant la fourmi en cause, les zones couvertes et les ouvertures colmatées. Tous les cas de figure sont détaillés dans [notre article sur les frais de nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte, à Boissy-Saint-Léger, un traitement anti-fourmis dans un appartement ?', a: 'Le prix démarre à **120 € TTC**. Maison, jardin, commerce ou immeuble : devis offert, établi sur photos ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite la Haie Griselle et mes voisins voient aussi des fourmis : que faut-il faire ?', a: 'Quand plusieurs logements d’un même immeuble sont touchés, la colonie circule probablement par les gaines et les colonnes. Ne pulvérisez rien et prévenez le bailleur par écrit, liste des appartements à l’appui : un traitement simultané, parties communes comprises, est la seule façon d’en finir.' },
    { q: 'Ma maison est proche du domaine de Grosbois : les bois favorisent-ils les fourmis ?', a: 'Les espaces boisés abritent leurs propres colonies, qui restent dehors. Au jardin, ces insectes brassent le sol et recyclent les débris végétaux (université du Kentucky) ; on n’intervient que s’ils entrent ou abîment quelque chose. Chez vous, surveillez surtout les seuils et les bois humides.' },
    { q: 'J’ai une vieille grange en bois dans ma propriété : comment savoir si la charpentière s’y est installée ?', a: 'Repérez des fourmis noires de belle taille (7 à 15 mm) et de petits amas de sciure sous les poutres, là où l’eau s’infiltre. Elle n’attaque que le bois humide ou abîmé : réparez la toiture, puis nous traitons les galeries.' },
    { q: 'Mon appartement se trouve près de la gare du RER A : pourquoi des fourmis en plein hiver ?', a: 'Une petite fourmi pâle qui s’active chez vous en plein hiver fait penser à une espèce des bâtiments chauffés, comme la pharaon. Gel uniquement, et information du gestionnaire pour traiter tous les logements concernés en même temps.' },
    { q: 'Ma maison ancienne de Boissy-Saint-Léger a des murs en pierre : par où entrent les fourmis ?', a: 'Les accès habituels sont les joints de mortier dégradés, les seuils affaissés, les passages de canalisations et le bas des portes. Nous suivons la file jusqu’à son entrée, posons le gel, puis vous indiquons quels joints refaire une fois la colonie éteinte.' },
    { q: 'Je tiens une boutique alimentaire à Boissy-Saint-Léger : intervenez-vous avant l’ouverture ?', a: 'Oui, avant le lever du rideau, en soirée ou un jour de relâche. Le règlement (CE) 852/2004 oblige chaque commerce de denrées à maîtriser les nuisibles ; le gel reste loin des aliments et l’attestation rejoint votre plan de maîtrise sanitaire.' },
    { q: 'Une école de la commune, comme l’école Vallou, peut-elle vous solliciter ?', a: 'Le gestionnaire du bâtiment peut nous mandater. Nous venons pendant les vacances ou en dehors des heures de classe, sans pulvérisation, avec un appât hors d’atteinte des élèves, et laissons un compte rendu écrit.' },
    { q: 'Mon pavillon de l’allée des Vignes a une pelouse et des massifs : faut-il les traiter ?', a: 'Non. Dehors, les fourmis aèrent la terre et décomposent la matière végétale ; seules celles qui entrent dans la maison justifient un passage. Écartez paillis et bacs des murs (recommandation de l’université de Californie) et gardez les seuils bien jointés.' },
    { q: 'Des petites fourmis brunes sortent des joints de ma terrasse à Boissy-Saint-Léger : faut-il intervenir ?', a: 'Ce sont peut-être des fourmis des gazons (Tetramorium), qui vivent sous les dalles et les pavés. Tant qu’elles restent dehors, aucun traitement n’est utile. Si elles passent sous la baie vitrée, nous posons un gel sur leur route et refermons ensuite le joint.' },
    { q: 'Un établissement de santé ou une maison de retraite de la ville peut-il vous appeler ?', a: 'Oui. Le créneau se décide avec la direction, loin des soins et des repas ; aucune pulvérisation, des gouttes d’appât dissimulées hors de portée, un rapport écrit à la fin.' },
    { q: 'Des ailées sortent d’une plinthe : la colonie est-elle dans la maison ?', a: 'Oui, si l’essaim jaillit de l’intérieur d’un mur ou d’un plancher. Photographiez une ailée sans rien vaporiser, puis lisez [notre guide des fourmis volantes](/blog/fourmis-volantes-maison) pour savoir si elles viennent du jardin ou de vos cloisons.' },
    { q: 'Les bombes et fumigènes vendus en grande surface sont-ils utiles ?', a: 'Guère. L’université de Californie note que la pulvérisation abat les ouvrières visibles sans toucher le nid, et l’université du Kentucky que les fumigènes n’atteignent pas les insectes cachés. En plus, le produit laissé sur la piste détourne les fourmis du gel.' },
    { q: 'Quand le gel commence-t-il à agir ?', a: 'Dès **48 h** en général, les fourmis se font rares. Selon l’université de Californie, le recul devient net au bout de cinq à dix jours, tandis que la colonie entière peut tenir plusieurs semaines. Des ouvrières groupées sur l’appât au début montrent qu’il est accepté.' },
    { q: 'Comment préserver le traitement une fois le technicien parti ?', a: 'N’effacez pas le gel : ni éponge, ni serpillière, ni insecticide sur la piste. Rangez le sucre et les biscuits en boîte, essuyez les miettes et sortez la poubelle chaque soir, pour que l’appât reste le seul repas disponible.' },
    { q: 'J’ai un nourrisson et un chien : le gel est-il compatible ?', a: 'Les doses sont minuscules et logées dans des interstices, sous des meubles ou dans des boîtiers inaccessibles. Précisez-nous la composition du foyer : le technicien choisit les emplacements en conséquence et vous les montre.' },
    { q: 'Et si les fourmis reviennent après quelques mois ?', a: 'Pendant **un an**, notre garantie joue : si la même espèce réapparaît, nous revenons chercher l’accès et refaire le traitement. Une autre colonie peut aussi trouver un nouveau passage ; mieux vaut alors ne rien vaporiser et nous prévenir.' },
    { q: 'Dois-je colmater la fente moi-même avant votre venue ?', a: 'Non, attendez : fermée trop tôt, l’ouverture serait remplacée par une autre, plus difficile à repérer. On pose d’abord l’appât, puis on bouche seuils, fenêtres et passages de canalisations, selon la recommandation de l’université du Kentucky.' },
    { q: 'Une intervention en urgence un soir ou un week-end est-elle possible à Boissy-Saint-Léger ?', a: 'Oui, nous couvrons la semaine entière, soirées comprises. Commerces alimentaires, crèches, chambres d’enfant en bas âge et lieux de soins sont servis en premier. Il suffit d’une image sur WhatsApp ou d’un coup de fil au **07 68 07 72 19** pour convenir d’un horaire.' },
    { q: 'Quelles communes voisines de Boissy-Saint-Léger couvrez-vous ?', a: 'Toutes celles que Wikipédia cite comme limitrophes : [Bonneuil-sur-Marne](/fourmis/bonneuil-sur-marne), [Sucy-en-Brie](/fourmis/sucy-en-brie), [Limeil-Brévannes](/fourmis/limeil-brevannes), [Villecresnes](/fourmis/villecresnes) et [Marolles-en-Brie](/fourmis/marolles-en-brie).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_BSL,
    WIKI_GROSBOIS,
    WIKI_LB_COULEE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Boissy-Saint-Léger (94470) : l’essentiel avant d’appeler',
      points: [
        '**Coût** : 120 € TTC pour commencer en appartement ; maison, commerce ou immeuble sur devis gratuit ([voir les tarifs](/tarifs/fourmis)).',
        '**Espèces** : Lasius niger côté jardin, pharaon côté immeubles chauffés, Camponotus dans les boiseries humides, fourmi des gazons sous les dalles.',
        '**Point de départ** : retrouver l’entrée de la file avant de poser l’appât.',
        '**Principe** : un gel que les ouvrières emportent au nid, jusqu’à la reine, pour obtenir l’élimination de la colonie.',
        '**Interdit** : aérosol et fumigène avant notre venue.',
        '**Après la visite** : un an de garantie et un justificatif pour le bailleur, la copropriété ou les services d’hygiène.',
        '**Horaires** : toute la semaine, soir compris, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Taille des fourmis, âge des reines, rapidité du gel : ces données viennent de publications universitaires et d’articles encyclopédiques, référencés en fin de page. Pour tout savoir de la naissance d’une colonie et de ses essaimages, ouvrez [notre article sur la vie et la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous ne parvenez pas à nommer l’insecte ? Essayez [notre page pour identifier un nuisible](/identifier-nuisible), parcourez [les espèces de fourmis présentées une à une](/fourmis), ou lisez [le détail de notre service anti-fourmis](/services/fourmis).',
    methodes: {
      titre: 'Boissy-Saint-Léger : notre traitement des fourmis, outil par outil',
      intro: 'Immeuble de la Haie Griselle, maison ancienne, pavillon avec jardin, commerce de bouche : les fourmis diffèrent, et nos outils avec elles.',
      items: [
        { t: 'Le gel adapté', x: 'Selon l’espèce et la saison, une colonie préfère le sucré ou les protéines. Le technicien choisit l’appât qu’elles accepteront et le dépose par petites touches sur leur trajet.' },
        { t: 'Le nid, quand il se laisse atteindre', x: 'Dans un massif, sous un pavé ou dans les galeries d’une poutre, un traitement localisé s’ajoute à l’appât, appliqué par notre technicien **Certibiocide**.' },
        { t: 'Les ouvertures fermées', x: 'Une fois la file éteinte, joints de seuil, gaines, passages de câbles et de tuyaux sont obturés, conformément aux conseils de l’université du Kentucky.' },
        { t: 'Le collectif traité d’un bloc', x: 'Face à une espèce des immeubles chauffés, nous soumettons au bailleur un plan couvrant en une même période les logements touchés, les caves et les halls.' },
        { t: 'Patience pendant l’action', x: 'Aucun spray, aucun fumigène tant que le gel travaille : chaque porteuse tuée trop tôt, c’est un trajet de moins vers la reine.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Boissy-Saint-Léger : les atouts de notre société de désinsectisation',
      items: [
        { t: 'Un prix annoncé', x: 'Appartement à partir de 120 € TTC ; ailleurs, devis écrit et gratuit.' },
        { t: 'L’espèce d’abord', x: 'Sans identification, le gel risque de rester intact.' },
        { t: 'La colonie entière', x: 'Atteindre la reine, pas seulement les fourmis visibles.' },
        { t: 'Des intervenants Certibiocide', x: 'Produits professionnels autorisés, quantités infimes, points de pose inaccessibles.' },
        { t: 'Un appui face au bailleur', x: 'Un rapport détaillé pour obtenir une intervention dans tout l’immeuble.' },
        { t: 'Une garantie suivie', x: 'Contrôle et retour pendant douze mois, de Grosbois à la Haie Griselle.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Boissy-Saint-Léger : en attendant le technicien',
      faire: [
        'Fermer **sucre, confitures et céréales** dans des bocaux.',
        'Vider la **gamelle** de l’animal après chaque repas.',
        'Repérer d’où **sort** la file.',
        'Photographier de près une **fourmi**, une pièce de monnaie à côté.',
        'Prévenir le **bailleur** si les voisins sont aussi touchés.',
      ],
      eviter: [
        'Allumer un **fumigène**.',
        'Asperger la piste d’**insecticide**.',
        'Effacer le trajet au **vinaigre** ou au savon.',
        'Disposer des **pièges du commerce** partout.',
        'Reboucher le **passage** avant notre venue.',
      ],
      note: 'Des fourmis dans les placards de la cuisine ? Lisez [comment se débarrasser des fourmis en cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) pour tenir jusqu’à notre passage.',
    },
    tarifsIntro: 'À Boissy-Saint-Léger, le tarif d’un traitement anti-fourmis varie selon l’espèce, la surface et l’éventuel jardin ou immeuble à couvrir. Deux photos suffisent pour en donner une idée.',
    garantie: {
      titre: 'Boissy-Saint-Léger : les fourmis reviennent dans l’année ?',
      paras: [
        'Trois raisons possibles : une colonie différente, venue d’un jardin, d’un logement contigu ou d’une gaine commune, a trouvé un passage ; une poutre toujours humide a attiré une nouvelle charpentière ; ou un insecticide utilisé trop tôt a tué en chemin les ouvrières chargées de gel.',
        'Pendant un an, un coup de téléphone déclenche notre retour : nous contrôlons l’espèce et les pièces concernées, puis relançons le traitement. Si la source se situe dans les communs ou derrière la cloison d’un voisin, notre compte rendu vous sert d’argument auprès du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces et établissements de Boissy-Saint-Léger : notre service anti-fourmis professionnel',
      intro: 'Grands ensembles, commerces de proximité, écoles et lieux de soins : tout client professionnel reçoit un compte rendu écrit.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Tous les logements touchés, puis caves, halls et colonnes : une seule cage oubliée suffit à relancer une colonie d’intérieur.' },
        { t: 'Commerces de bouche', x: 'Passage rideau baissé, appât loin des denrées, attestation présentable lors d’un contrôle (règlement (CE) 852/2004).' },
        { t: 'Entreprises et bureaux', x: 'L’exterminateur identifie la fourmi et installe l’appât à distance des bureaux et des marchandises, hors des heures de travail.' },
        { t: 'Écoles et établissements de soins', x: 'Créneau convenu avec la direction, pas de pulvérisation, appâts hors d’atteinte, compte rendu.' },
      ],
    },
    prevention: {
      titre: 'Boissy-Saint-Léger : prévenir le retour des fourmis après le traitement',
      items: [
        { t: 'Fermer les fentes', x: 'Joints de seuil, plinthes, gaines : un trait de mastic suffit.' },
        { t: 'Libérer le pied des murs', x: 'Paillis, bacs et haies à l’écart des façades (université de Californie).' },
        { t: 'Protéger le bois', x: 'Bois de chauffage surélevé, toiture et gouttières entretenues, planches pourries remplacées.' },
        { t: 'Ne rien laisser traîner', x: 'Miettes, paquets ouverts, poubelle pleine : supprimez ces repas faciles.' },
        { t: 'Ouvrir l’œil au printemps', x: 'Dès les premières douceurs, contrôlez seuils, appuis et bas des portes-fenêtres.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Boissy-Saint-Léger (94470) : notre société de désinsectisation vient sept jours sur sept',
      paras: [
        'Inspection d’hygiène imminente dans un commerce, maison de retraite colonisée, lit de nourrisson cerné, ailées échappées d’une cloison : ces **urgences** sont prioritaires, le soir et le dimanche compris.',
        'Écrivez-nous sur WhatsApp, photo à l’appui, ou téléphonez au **07 68 07 72 19** : tarif et heure d’arrivée vous sont communiqués sur-le-champ. L’**exterminateur** quitte notre base de Saint-Maurice équipé d’appâts pour les quatre espèces décrites ici, et peut venir dans un véhicule sans marquage si vous le demandez.',
      ],
    },
    mairieNote: 'À Boissy-Saint-Léger, des fourmis qui proviennent des caves, des colonnes techniques ou des parties communes d’un immeuble concernent d’abord son gestionnaire : informez-le par courrier. Si rien ne bouge et que la situation sanitaire empire, contactez la mairie.',
  },
}

export default fiche
