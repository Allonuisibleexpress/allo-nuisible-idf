// Cafards à Alfortville (94140) : page refondue le 18/12/2026, écrite pour la ville.
// Faits sur la ville : geo.api.gouv.fr (Insee) et Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/alfortville.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94002', 'Alfortville')
const WIKI_ALF = wiki('Alfortville', 'confluent, zone inondable, logement, transports, histoire')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une langue de terre entre la Seine et la Marne, des quais aux sous-sols humides, des résidences à balcons, des maisons de brique et des cités ouvrières : à Alfortville, le cafard des cuisines côtoie celui des caves. Nous repérons d’abord l’espèce et son chemin, puis nous traitons au gel, en pulvérisation ciblée ou à la vapeur.',
  societe: {
    titre: 'Société de désinsectisation à Alfortville (94140) : la ville entre deux rivières',
    paras: [
      'Alfortville rassemble **45 531 habitants** sur **3,67 km²** (Insee), soit environ **12 400 habitants au km²**. La commune occupe une étroite bande de plaine au **confluent de la Seine et de la Marne**, à faible altitude. D’après Wikipédia, les plans de prévention des années 2010 classent **la totalité de la commune en zone inondable**. Une ville d’eau, donc, où sous-sols, regards et réseaux d’assainissement sont les premiers endroits à contrôler dans la lutte contre les blattes.',
      'Les logements sont surtout des appartements (**85,4 %** en 2020, selon Wikipédia), où règne la **blatte germanique**, petite et brun clair, attirée par les cuisines chauffées. Mais près des quais, dans les caves des maisons anciennes et des immeubles proches de l’eau, la **blatte orientale**, grosse et presque noire, remonte par les canalisations. Avant de sortir le moindre produit, notre **société de désinsectisation** tranche entre les deux, car l’une se combat dans la cuisine et l’autre au sous-sol.',
      'Nos techniciens partent de **Saint-Maurice**, sur l’autre rive de la Marne : Alfortville est l’une des communes que nous rejoignons le plus vite, 7 jours sur 7, soirs compris. Nous y intervenons aussi pour les rongeurs, les punaises de lit et les syndromes de Diogène : [dératisation à Alfortville](/deratisation/alfortville), [punaises de lit à Alfortville](/punaises-de-lit/alfortville), [souris à Alfortville](/souris/alfortville), [nettoyage Diogène à Alfortville](/nettoyage-diogene/alfortville).',
    ],
  },
  chiffres: [
    { valeur: '85,4 %', texte: 'des logements d’Alfortville sont des appartements (Wikipédia, 2020) : des cuisines empilées et reliées par les mêmes colonnes, terrain de prédilection de la blatte germanique.', source: WIKI_ALF },
    { valeur: '98 %', texte: 'du territoire serait potentiellement submergé en cas de crue exceptionnelle, et les plans de prévention des années 2010 classent toute la commune en zone inondable (Wikipédia). À la visite, nous regardons donc l’état des caves et des siphons.', source: WIKI_ALF },
    { valeur: '12 à 18', texte: 'œufs dans l’oothèque de la blatte orientale, que la femelle dépose près d’une source de nourriture : l’espèce des caves, des égouts et des canalisations.', source: WIKI_ORIENTALE },
    { valeur: '3 mm', texte: 'environ : la taille d’une jeune blatte germanique à la sortie de l’œuf. Sombre et sans ailes, elle passe facilement inaperçue derrière l’électroménager.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Alfortville : du confluent au Port-à-l’Anglais, nos points de contrôle',
    intro: 'Alfortville s’étire du nord au sud, entre la **Marne**, la **Seine**, la voie ferrée Paris-Lyon et l’**A86**. On passe en quelques minutes des bords de Marne aux cités ouvrières, des résidences à balcons au barrage du **Port-à-l’Anglais**. À chaque secteur, sa cachette à blattes.',
    zones: [
      {
        nom: 'Le confluent et les bords de Marne',
        texte: 'Au nord, la Marne rejoint la Seine. Dans les immeubles et les bureaux de ce secteur, nous regardons en premier les **parkings souterrains** et les locaux techniques, au plus près de l’eau. Ces sous-sols frais, traversés par les canalisations, peuvent héberger la blatte orientale, tandis que les cuisines des étages attirent la germanique. Nous contrôlons les deux niveaux, avec le syndic quand les parties communes sont en cause.',
        photo: photoVille('alfortville', 'confluent-seine-marne.jpg', 'Le confluent de la Seine et de la Marne à la pointe nord d’Alfortville', 'Le **confluent de la Seine et de la Marne**, au nord de la ville : près de l’eau, parkings et caves fraîches conviennent à la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Confluence_Seine_Marne_Alfortville_1.jpg'),
      },
      {
        nom: 'Les quais de Seine et l’île Saint-Pierre',
        texte: 'Le long de la Seine, maisons et petits immeubles anciens ont connu la grande crue de **1910**, qui a noyé les rues de l’île Saint-Pierre. Aujourd’hui encore, leurs **caves** et leurs rez-de-chaussée restent les parties les plus humides du bâti. Siphons de sol oubliés, regards anciens, tuyaux qui traversent les murs : nous vérifions chaque passage avant de traiter la cave et les pièces d’eau.',
        photo: photoVille('alfortville', 'crue-1910-ile-saint-pierre.jpg', 'Carte postale de la crue de 1910 à Alfortville, rue de Rome, île Saint-Pierre', 'La **crue de 1910**, rue de Rome, île Saint-Pierre : près de la Seine, caves et rez-de-chaussée restent humides, ce que recherche la blatte orientale.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Alfortville.1910.Ile_Saint-Pierre.Rue_de_Rome.jpg'),
      },
      {
        nom: 'Les cités ouvrières et les maisons de brique',
        texte: 'Alfortville garde de son passé industriel des **cités ouvrières** comme la villa Saint-Louis, des maisons de brique et des pavillons construits sur d’anciens terrains marécageux. Petites cuisines, caves basses, canalisations parfois très anciennes : dans ce bâti, les deux espèces peuvent cohabiter. Nous traitons la cuisine contre la blatte germanique, puis la cave et la salle d’eau si la blatte orientale est présente.',
        photo: photoVille('alfortville', 'villa-saint-louis.jpg', 'Les maisons de brique de la cité ouvrière de la villa Saint-Louis à Alfortville', 'La **villa Saint-Louis**, cité ouvrière de brique : dans les maisons anciennes, la cave se traite autant que la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Ouvri%C3%A8re_Villa_Saint_Louis_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg'),
      },
      {
        nom: 'Les résidences, les tours et les grands ensembles',
        texte: 'Les quartiers de **Chantereine** et du **Grand Ensemble**, ainsi que les résidences à balcons, regroupent leurs logements autour de colonnes d’eau, de gaines et de locaux à déchets communs. D’après Wikipédia, des travaux de rénovation du centre commercial du Grand Ensemble ont démarré fin 2021. Dans ces immeubles, nous désinsectisons votre appartement et indiquons par écrit au gestionnaire quelles colonnes reprendre : sans action collective, les blattes risquent de revenir par les étages voisins.',
        photo: photoVille('alfortville', 'allee-des-jardins.jpg', 'L’allée des Jardins entre une résidence à balcons et des tours à Alfortville', 'L’**allée des Jardins**, entre résidence et tours : dans un grand immeuble, les cafards voyagent par les colonnes d’eau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Jardins_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg'),
      },
      {
        nom: 'Le sud, le Port-à-l’Anglais et la zone d’activités',
        texte: 'Au sud, le **barrage-écluse du Port-à-l’Anglais**, construit de 1861 à 1863, a fait naître le premier hameau, avec ses restaurants et débits de boissons pour les ouvriers puis les mariniers. Plus loin s’étend une vaste zone d’entreprises : entrepôts, logistique, résidence hôtelière. Pour ces locaux, les réceptions de marchandises et les espaces de restauration du personnel sont les premiers points que nous contrôlons.',
        photo: photoVille('alfortville', 'ecluse-port-a-l-anglais.jpg', 'Le barrage-écluse du Port-à-l’Anglais sur la Seine à Alfortville', 'Le **barrage-écluse du Port-à-l’Anglais** : au sud de la ville, entrepôts et locaux d’activité reçoivent des marchandises où les blattes peuvent voyager.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_%C3%89cluse_Port_Anglais_Alfortville_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle blatte avez-vous à Alfortville ? 4 photos pour l’identifier',
    intro: 'Entre une cuisine de résidence et une cave des quais de Seine, on ne rencontre pas le même insecte. Regardez ces photos, puis comparez avec ce que vous avez vu ; si vous hésitez, une photo sur WhatsApp nous suffit pour vous répondre.',
    items: [
      {
        nom: 'La blatte germanique, l’hôte des cuisines',
        texte: 'De taille modeste (**13 à 16 mm**) et de couleur fauve, elle se signale par **deux rayures sombres** juste en arrière de la tête. Elle ne vit qu’en intérieur, collée aux sources de chaleur et d’eau : arrière du réfrigérateur, moteur du lave-linge, dessous de l’évier. C’est l’espèce à chercher en premier dans un appartement alfortvillais ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : brun clair, deux rayures sombres, l’espèce des appartements d’Alfortville.' },
      },
      {
        nom: 'La blatte orientale, le cafard des bords de l’eau',
        texte: 'Grosse (**18 à 29 mm**), marron très foncé à noire, d’aspect luisant, elle avance lentement et ne vole pas. Son domaine, ce sont les **caves**, les **égouts** et les tuyaux d’évacuation ; elle débouche dans les pièces par un siphon sec ou une fissure au ras du sol. Dans une ville bordée par deux rivières, on la croise surtout dans les caves et les rez-de-chaussée ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, adultes sombres et jeunes brun-rouge : l’espèce des sous-sols humides.' },
      },
      {
        nom: 'L’oothèque, ou la boîte à œufs',
        texte: 'Chez la blatte germanique, cette capsule brune d’**environ 6 mm** abrite une trentaine d’œufs ; la mère la transporte accrochée à son corps durant presque toute l’incubation, qui dure à peu près **30 jours**. La blatte orientale abandonne la sienne près de la nourriture. Une capsule découverte dans un tiroir signifie que la reproduction a lieu chez vous.',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle de **blatte germanique** portant son **oothèque** : une trentaine d’œufs à l’abri.' },
      },
      {
        nom: 'Les jeunes blattes, faciles à confondre',
        texte: 'De **3 mm environ** à la naissance, foncées, sans ailes, elles grandissent par mues successives. On les prend pour des fourmis, des punaises ou de petits coléoptères. Si vous voyez à la fois des jeunes et des adultes, la colonie est déjà installée ([bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques**, sombres et sans ailes : plusieurs générations sont déjà là.' },
      },
    ],
  },
  local: {
    titre: 'Alfortville au quotidien : sous-sols humides, colonnes d’immeuble et livraisons',
    paras: [
      'Ville de plaine entourée par deux cours d’eau, Alfortville a connu plusieurs inondations, dont celles de 1876 et de 1910 ; Wikipédia rappelle qu’en cas de crue exceptionnelle, **98 %** du territoire serait potentiellement submergé. Conséquence pratique : une cave peut rester fraîche et humide longtemps, avec les réseaux d’assainissement tout près. C’est le milieu que recherche la blatte orientale. Après une montée des eaux, ne laissez pas sécher à la cave des cartons détrempés : ils se transforment vite en refuge.',
      'La commune compte peu de propriétaires occupants : **30,6 %** des habitants possèdent leur logement, contre **44,8 %** dans le Val-de-Marne (Wikipédia). Plus des deux tiers ne le possèdent donc pas, et louent pour la plus grande part à un bailleur social ou privé. Pour un locataire, des blattes se signalent d’abord au propriétaire ou au gestionnaire. Les règles sont claires : un logement loué doit être exempt de nuisibles, et les parties communes relèvent du bailleur ou du syndic.',
      'La blatte germanique, elle, ne doit rien aux rivières : elle vit dans les cuisines et salles de bains chauffées, toute l’année, car son développement ne ralentit vraiment que sous **15 °C** ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)). Dans une résidence à chauffage collectif, l’hiver ne la gêne pas. Elle se faufile entre appartements le long des canalisations et des gaines, d’où ces infestations qui touchent tout un escalier.',
      'Desservie par le **RER D** (gares Maisons-Alfort - Alfortville et Vert de Maisons), proche de la ligne 8 à École vétérinaire, et bientôt par la future **ligne 15** au Vert de Maisons, Alfortville est une ville où l’on emménage et d’où l’on repart facilement. Cartons de déménagement, meubles de cuisine, appareils d’occasion : c’est ainsi que la blatte germanique change d’adresse. Inspectez à la lampe le moteur d’un réfrigérateur ou d’un micro-ondes récupéré avant de le brancher chez vous.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Alfortville (94140) : notre méthode en 4 temps',
    etapes: [
      { t: 'Identifier et chiffrer', x: 'Envoyez-nous une photo de l’insecte, de ses crottes ou d’une capsule d’œufs. Nous reconnaissons l’espèce et vous indiquons le prix avant de venir : **dès 120 € TTC** pour un T1 ou un T2, devis gratuit au-delà ([nos prix](/tarifs/cafards)).' },
      { t: 'Remonter jusqu’au refuge', x: 'Lampe en main, le technicien inspecte l’électroménager, le dessous de l’évier, les coffrages et les passages de tuyaux. À Alfortville, il descend aussi à la **cave** ou au **parking** quand l’espèce ou l’étage le justifient, et vérifie siphons et regards.' },
      { t: 'Traiter au bon endroit', x: 'Gel appât professionnel posé au ras des cachettes ; face à une colonie déjà bien installée, un technicien **Certibiocide** ajoute une **pulvérisation localisée** d’insecticide professionnel au pied des plinthes, dans les coffrages ou à la cave. Les fentes de carrelage reçoivent, si besoin, un passage de **vapeur sèche**, sans produit.' },
      { t: 'Contrôler et garantir', x: 'Les jeunes issus des oothèques sortent après le premier passage : un contrôle et un complément ont lieu selon ce que prévoit le devis. Vous gardez une attestation écrite et une **garantie d’un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Alfortville (94140) : cinq situations types',
    cas: [
      { t: 'L’appartement d’une tour où les cafards reviennent', x: 'Le locataire a traité trois fois avec des produits du commerce. Les blattes vivent dans la gaine technique et ressortent dès que l’effet s’estompe. Nous appliquons le gel chez lui, notons chaque traversée de canalisation et lui remettons un constat écrit : c’est une pièce utile pour demander au bailleur une intervention sur toute la colonne.' },
      { t: 'La maison de brique avec cave près de la Seine', x: 'Des blattes noires, lentes, le soir dans la buanderie ou l’escalier de la cave : la blatte orientale, remontée des réseaux. Nous intervenons au sous-sol, dans la buanderie et la salle d’eau, puis montrons au propriétaire les **évacuations asséchées** et les fissures à colmater ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'Le restaurant ou le snack du centre', x: 'Plonge, four, frigos, dessous des plans de travail : une cuisine professionnelle offre chaleur et eau en continu. Nous intervenons hors service, assurons un **suivi régulier** avec registre et attestation, comme le demande le règlement européen sur l’hygiène des denrées ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'L’entrepôt ou le local d’activité du sud', x: 'Des blattes repérées dans une salle de pause ou près des quais de réception. Elles arrivent avec les palettes et les cartons. Nous traitons les zones chaudes (cuisine du personnel, distributeurs, locaux techniques) et conseillons un contrôle des marchandises à la réception.' },
      { t: 'Le logement trouvé infesté à l’arrivée', x: 'Des cafards dès les premiers jours dans un appartement fraîchement loué : le problème était sans doute là avant l’entrée dans les lieux. Photos datées, courrier au propriétaire, puis traitement : la loi l’oblige à louer un logement exempt de nuisibles ([qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Alfortville : à qui revient la facture du traitement ?',
    paras: [
      'L’article 6 de la loi du 6 juillet 1989 exige qu’un logement loué soit **exempt de toute infestation d’espèces nuisibles et parasites**. Si des blattes étaient là quand vous êtes arrivé, ou se montrent dans les premiers jours du bail, le traitement revient en principe au **propriétaire**. Prévenez-le par écrit, avec photos et dates.',
      'Plus tard dans le bail, une infestation limitée à votre logement et liée à son occupation est en général à votre charge. En revanche, si plusieurs logements sont touchés ou si la source se trouve dans les **parties communes** (caves, parkings, locaux à déchets, gaines), c’est au **bailleur** ou au **syndic** de faire traiter l’immeuble. Cette désinsectisation des parties communes entre dans les **charges récupérables** (service-public.fr).',
      'À Alfortville, où moins d’un habitant sur trois est propriétaire de son logement, la démarche la plus efficace consiste à écrire au gestionnaire en même temps que les voisins concernés. Un passage organisé sur une colonne ou un bâtiment réussit mieux que des traitements dispersés. Notre attestation détaille les pièces traitées et les accès repérés, ce qui appuie votre demande.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour se débarrasser des cafards à Alfortville ?', a: 'Comptez **dès 120 € TTC** pour un T1 ou un T2. Pour une maison avec cave, un grand appartement, un commerce ou un local d’activité, nous établissons un devis gratuit à partir d’une photo ou d’un appel, toujours avant de venir ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Venez-vous en urgence à Alfortville le soir ou le week-end ?', a: 'Nous travaillons tous les jours de la semaine, y compris tard le soir, le samedi et le dimanche, sans supplément. Notre base de Saint-Maurice est juste en face, sur l’autre rive de la Marne. Pour une urgence dans un commerce alimentaire, nous venons avant l’ouverture ou après la fermeture.' },
    { q: 'J’habite près des quais de Seine : pourquoi de gros cafards noirs dans ma cave ?', a: 'Ce sont très probablement des **blattes orientales**. Elles vivent dans les égouts, les caves et les canalisations, et apprécient les sous-sols humides, un point à surveiller dans une ville entièrement classée en zone inondable. Elles entrent par un regard, un siphon sec ou une fissure au ras du sol.' },
    { q: 'Les crues de la Seine et de la Marne ont-elles un lien avec les cafards ?', a: 'Pas directement, mais l’humidité qu’elles laissent dans les caves et les rez-de-chaussée favorise la blatte orientale. Après une montée des eaux, sortez les cartons et objets mouillés de la cave, laissez sécher et aérez : un sous-sol sec et dégagé l’attire bien moins.' },
    { q: 'Je vis à Chantereine ou au Grand Ensemble : comment obtenir un traitement de l’immeuble ?', a: 'Écrivez au bailleur, avec photos et dates, en précisant si vos voisins sont aussi touchés. Colonnes, gaines et locaux à déchets appartiennent aux parties communes, donc au gestionnaire. Nous traitons votre logement et vous remettons un constat qui appuie la demande collective.' },
    { q: 'Ma maison de brique dans une ancienne cité ouvrière a des cafards : par où commencer ?', a: 'Par l’identification : blatte germanique dans la cuisine, blatte orientale à la cave, ou les deux. Dans le bâti ancien, nous contrôlons les canalisations, les siphons et les passages de tuyaux, puis nous traitons chaque zone avec la méthode adaptée.' },
    { q: 'Les travaux du Grand Ensemble peuvent-ils déplacer les cafards ?', a: 'Une rénovation ou une démolition dérange les blattes présentes dans les bâtiments concernés, et certaines peuvent gagner des immeubles proches par les réseaux. Si vous en voyez apparaître pendant un chantier voisin, signalez-le vite au gestionnaire et faites traiter avant que la colonie ne s’installe.' },
    { q: 'Traitez-vous les entrepôts et les locaux d’activité du sud d’Alfortville ?', a: 'Oui. Salles de pause, cuisines du personnel, quais de réception et locaux techniques : nous traitons en dehors des heures d’activité, avec un plan de passage, un registre et une attestation. Pour les marchandises alimentaires, le règlement européen sur l’hygiène impose des procédures de lutte contre les nuisibles.' },
    { q: 'Je viens d’emménager près de la gare du Vert de Maisons et je vois des cafards : que faire ?', a: 'Photographiez-les, notez la date et écrivez au propriétaire : si l’infestation existait avant votre arrivée, il doit la faire traiter. Videz rapidement vos cartons et ne les stockez pas : ils peuvent avoir apporté ou abriter des blattes.' },
    { q: 'Cafard des étages ou cafard de la cave : la méthode change-t-elle ?', a: 'Oui, du tout au tout. Le petit cafard fauve des étages, la **blatte germanique**, se combat surtout au gel autour de l’évier et des appareils. Le gros cafard sombre de la cave, la **blatte orientale**, impose un traitement du sous-sol, sur les évacuations et les murs bas, puis de couper ses accès depuis les réseaux.' },
    { q: 'Puis-je rester chez moi pendant le traitement ?', a: 'Avec un traitement au gel seul, rien ne change pour vous. Si une pulvérisation est nécessaire, prévoyez de vous absenter quelques heures et d’ouvrir les fenêtres à votre retour ; c’est encore plus important avec un bébé, une grossesse en cours ou des animaux. La consigne précise dépend du produit, et elle vous est donnée par écrit.' },
    { q: 'Combien de temps avant que les cafards disparaissent ?', a: 'Selon les travaux de l’université de Californie, un appât en gel réduit nettement la population après **une semaine au moins**. Le bilan du traitement se fait vers la troisième semaine : les dernières oothèques ont éclos et les jeunes ont, à leur tour, consommé l’appât.' },
    { q: 'Une petite coque brune derrière le frigo, de quoi s’agit-il ?', a: 'Il y a de fortes chances que ce soit une **oothèque**, l’étui à œufs des blattes ; chez l’espèce des appartements, elle fait environ 6 mm. Ramassez-la avec un mouchoir, enfermez-la dans un sachet et photographiez-la pour nous : sa présence signe une reproduction sur place ([œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).' },
    { q: 'Pourquoi le gel que j’ai acheté n’a pas suffi ?', a: 'Trois explications sont possibles : il a été posé loin des refuges, en trop grosses quantités, ou à côté d’un insecticide en bombe qui l’a rendu moins appétent. Nous plaçons le gel au plus près des cachettes et en changeons si besoin ([le gel anti-cafard qui ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Un fumigène peut-il régler le problème ?', a: 'Non : il ne pénètre ni dans les moteurs ni dans les gaines, pousse les blattes vers les logements voisins et contamine les surfaces où le gel sera posé. Si vous en avez déjà utilisé un, dites-le-nous avant le passage ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards sont-ils mauvais pour la santé ?', a: 'Une blatte passe sans transition de la poubelle au plan de travail et y laisse des souillures. Ses excréments et ses anciennes enveloppes libèrent des **allergènes** connus pour aggraver l’asthme, notamment chez l’enfant. Dans un petit logement où l’on cuisine et dort à quelques mètres, c’est une raison d’agir tôt.' },
    { q: 'Avez-vous une méthode sans insecticide ?', a: 'Oui : un générateur de **vapeur sèche** brûle insectes et capsules d’œufs dans les fentes, sous les plinthes et à l’arrière des appareils, sans aucun produit. Il atteint mal le fond d’une gaine ou d’une cave encombrée ; dans ce cas, nous ajoutons un peu de gel et nous vous disons pourquoi.' },
    { q: 'Comment préparer le logement avant votre passage ?', a: 'Le technicien doit pouvoir atteindre l’évier, l’arrière du réfrigérateur et le bas de la cuisinière : libérez ces accès, sortez ce qui encombre le meuble sous l’évier et enfermez la nourriture. Pas de produit dans les jours qui précèdent, et pas de grand lavage des plinthes la veille. Si la cave est concernée, laissez-nous y accéder.' },
    { q: 'Intervenez-vous dans les villes autour d’Alfortville ?', a: 'Oui, dans toutes les communes limitrophes : [Maisons-Alfort](/cafards/maisons-alfort), de l’autre côté de la voie ferrée, [Charenton-le-Pont](/cafards/charenton-le-pont), au-delà de la Marne, [Vitry-sur-Seine](/cafards/vitry-sur-seine) et [Ivry-sur-Seine](/cafards/ivry-sur-seine), sur l’autre rive de la Seine, ainsi que [Créteil](/cafards/creteil) et [Choisy-le-Roi](/cafards/choisy-le-roi) au sud. Et dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un devis pour des cafards à Alfortville ?', a: 'Appelez le **07 68 07 72 19** ou envoyez sur WhatsApp une photo d’un cafard, de crottes ou d’une oothèque. Nous identifions l’espèce, évaluons l’infestation et vous envoyons un prix écrit, gratuit et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    WIKI_ALF,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Alfortville (94140) : les 7 points clés',
      points: [
        '**Combien ?** Dès 120 € TTC pour un T1 ou un T2 ; maison avec cave, commerce ou local d’activité : sur devis gratuit ([nos prix](/tarifs/cafards)).',
        '**Deux blattes** : la germanique dans les cuisines, l’orientale dans les caves humides des bords de Seine et de Marne.',
        '**Le chemin avant le produit** : électroménager, évier, gaines, cave, siphons et regards.',
        '**Gel appât** en priorité, **pulvérisation ciblée** si nécessaire, **vapeur sèche** près des aliments.',
        '**Résidences et grands ensembles** : colonnes et parties communes à la charge du bailleur ou du syndic.',
        '**Commerces et entrepôts** : suivi, registre et attestation pour les contrôles.',
        '**7j/7** depuis Saint-Maurice, garantie 1 an, techniciens Certibiocide.',
      ],
    },
    barometre: 'Tailles, nombre d’œufs, durée d’incubation, délai d’action du gel : nos chiffres sont tirés d’universités, d’encyclopédies et de textes officiels. Pour tout comprendre sur ces insectes, voyez notre page [cafards et blattes en Île-de-France](/services/cafards-blattes) et notre article [cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    interventionNote: 'Des photos de nos chantiers sont présentées plus bas. Pour savoir si l’insecte que vous avez vu est bien une blatte, consultez [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Gel, pulvérisation ou vapeur : notre traitement des cafards à Alfortville',
      intro: 'La cuisine d’une tour, la cave d’une maison des quais et la salle de pause d’un entrepôt ne se traitent pas de la même manière. Le technicien vous présente la méthode retenue et la raison de ce choix.',
      items: [
        { t: 'Le gel appât', x: 'Déposé en fines gouttes sur les trajets des blattes, il est ingéré puis rapporté dans les refuges, où il touche aussi les congénères. L’université de Californie estime que les appâts sont plus efficaces que les pulvérisations contre la blatte germanique.' },
        { t: 'La pulvérisation ciblée', x: 'Pour les colonies importantes ou les caves infestées par la blatte orientale : un technicien **Certibiocide** applique un insecticide professionnel rémanent dans les plinthes, les coffrages et les parties basses, jamais sur les plans de travail.' },
        { t: 'La vapeur sèche', x: 'Projetée à très haute température avec très peu d’eau, elle tue insectes et capsules d’œufs au fond des fentes de carrelage et sous les meubles bas, sans produit. C’est notre outil de choix au contact des denrées, en cuisine professionnelle comme à la maison.' },
        { t: 'La fermeture des accès', x: 'Siphons secs, regards mal ajustés, passages de tuyaux, coffrages ouverts : à Alfortville, ce sont les portes d’entrée depuis les réseaux et les logements voisins. Nous les repérons et vous disons comment les fermer.' },
        { t: 'Les erreurs à éviter', x: 'Bombes et fumigènes du commerce dispersent la colonie dans les murs et rendent le gel moins appétent. Le problème ne disparaît pas : il change d’endroit, parfois jusque chez le voisin.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qui distingue notre société de désinsectisation à Alfortville',
      items: [
        { t: 'Un prix clair', x: 'Dès 120 € TTC pour un T1 ou un T2, devis gratuit au-delà, communiqué avant de vous déplacer.' },
        { t: 'Le bon diagnostic', x: 'Germanique ou orientale, cuisine ou cave : nous identifions l’espèce, puis nous choisissons le traitement et l’endroit où l’appliquer.' },
        { t: 'Une recherche minutieuse', x: 'Moteurs, coffrages, siphons, regards : nous allons jusqu’au nid, que les sprays vendus en magasin n’atteignent jamais.' },
        { t: 'Des techniciens certifiés', x: 'Tous titulaires du Certibiocide ; les produits autorisés sont placés là où ni un enfant ni un animal ne peut les toucher.' },
        { t: 'Une attestation détaillée', x: 'Pour le bailleur, le syndic ou un contrôle d’hygiène : pièces concernées par le traitement et accès repérés.' },
        { t: 'Des exterminateurs voisins', x: 'Basés à Saint-Maurice, juste de l’autre côté de la Marne, nous revenons sans difficulté pour un contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Alfortville : les bons réflexes',
      faire: [
        'Enfermer **riz, pâtes, biscuits et croquettes** dans des boîtes hermétiques.',
        'Sécher l’**évier** et la **douche** avant la nuit.',
        'Sortir les **ordures** chaque soir, sac bien fermé.',
        'Dégager la **cave** des cartons humides et des objets entassés.',
        'Garder une **photo** de l’insecte ou d’une oothèque pour le devis.',
      ],
      eviter: [
        'Utiliser **bombes** et **fumigènes** avant notre passage.',
        'Laver à grande eau les **plinthes** la veille du traitement.',
        'Prêter ou déménager un appareil **infesté** avant notre passage.',
        'Laisser **nourriture** ou **gamelle** accessibles la nuit.',
        'Négliger les **siphons** des pièces peu utilisées, qui sèchent.',
      ],
      note: 'Pour comprendre ce qui les attire : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Alfortville, le prix varie selon le nombre de pièces, l’espèce (une cave à traiter en plus de la cuisine, par exemple) et l’importance de l’infestation. Nous le fixons à distance, avant toute intervention.',
    garantie: {
      titre: 'Les cafards réapparaissent à Alfortville ? Notre garantie s’applique',
      paras: [
        'Un retour de blattes a toujours une origine. Dans une tour ou une résidence, nous contrôlons d’abord la **colonne** et les logements voisins ; dans une maison des quais, la **cave** et les siphons secs. Il arrive aussi que des oothèques aient éclos après notre passage, ou qu’une bombe ait rendu le gel inefficace.',
        'La garantie court **douze mois** : si des blattes se montrent à nouveau dans une pièce que nous avons traitée, nous repassons, vérifions et refaisons le nécessaire. Quand l’origine est extérieure à votre logement, notre rapport sert d’argument auprès du **bailleur** ou du **syndic** pour faire traiter l’immeuble.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces et entreprises d’Alfortville : un suivi contre les cafards',
      intro: 'Toute entreprise qui stocke, prépare ou vend des aliments doit prévoir une lutte organisée contre les nuisibles : c’est une exigence européenne (règlement 852/2004). Du snack du centre à la zone d’activités du sud, nous bâtissons ce dispositif avec vous.',
      items: [
        { t: 'Restaurants et snacks', x: 'Plonge, fourneaux, réfrigérateurs : traitement hors service, plan de lutte, registre et attestation.' },
        { t: 'Commerces de bouche', x: 'Boulangeries, épiceries, boucheries : réserves et livraisons contrôlées, gel près des moteurs et des fours.' },
        { t: 'Entrepôts et locaux d’activité', x: 'Quais de réception, salles de pause, cuisines du personnel : passages programmés et compte rendu.' },
        { t: 'Bailleurs et syndics', x: 'Traitement par colonne ou par bâtiment, caves, parkings et locaux à déchets compris.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : tenir les cafards loin de votre logement à Alfortville',
      items: [
        { t: 'Assécher', x: 'Fuites réparées, évier essuyé, cave aérée : la blatte, surtout l’orientale, a besoin d’humidité.' },
        { t: 'Protéger les aliments', x: 'Boîtes fermées, gamelles rangées le soir, miettes ramassées sous les appareils.' },
        { t: 'Boucher', x: 'Mastic autour des tuyaux, couvercles sur les regards, coffrages refermés.' },
        { t: 'Entretenir les siphons', x: 'Un peu d’eau chaque semaine dans les évacuations peu utilisées, à la cave comme dans la salle d’eau.' },
        { t: 'Surveiller', x: 'Des pièges collants sous l’évier et derrière le frigo pour repérer très tôt un éventuel retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Alfortville (94140) : notre société de désinsectisation intervient rapidement',
      paras: [
        'Blattes visibles en plein jour, cuisine de restaurant à la veille d’un contrôle, chambre d’enfant envahie : ces **urgences** passent en tête de notre planning, 7 jours sur 7.',
        'Appelez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp : vous recevez un prix et un horaire. Notre **exterminateur** de cafards traverse la Marne depuis Saint-Maurice avec gel, pulvérisateur et vapeur, pour traiter dès la première visite.',
      ],
    },
    mairieNote: 'À Alfortville, le premier interlocuteur pour une cave, un parking ou un local à déchets envahi reste le **bailleur** ou le **syndic**, contacté par écrit. Faute de réaction, et si l’hygiène du bâtiment se dégrade, la mairie peut être alertée : elle veille au respect des règles de salubrité dans la commune.',
  },
}

export default fiche
