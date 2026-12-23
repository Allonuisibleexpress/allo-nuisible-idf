// Cafards à Santeny (94440), page écrite le 23/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94070), Insee RP 2023 (logements, construction, statut, ménages), article Wikipédia de la
// commune (Réveillon, forêt de Notre-Dame, RN 19, lavoir, château, Commanderie) et descriptions des photos Wikimedia.
// Écartés par prudence : nom et classement de l’hôtel, dates contradictoires de l’église, personnalités.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94070', 'Santeny')
const WIKI_SANTENY = wiki('Santeny', 'Plateau briard, Réveillon, forêt de Notre-Dame, RN 19, lavoir, château, Commanderie')
const INSEE = { label: 'Insee, dossier complet, Santeny (94070) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94070' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'De grandes maisons, quelques ruelles anciennes près du lavoir, des appartements récents : à Santeny, un cafard dans la cuisine et un cafard dans la buanderie ne racontent pas la même histoire. Envoyez une photo, nous disons lequel des deux vous avez, puis nous cherchons d’où il sort.',
  societe: {
    titre: 'Société de désinsectisation à Santeny (94440) : de grandes maisons, donc plusieurs pistes',
    paras: [
      'Santeny réunit **3 913 habitants** sur **10,03 km²**, entre la **forêt de Notre-Dame** au nord et la rivière du **Réveillon** qui traverse la commune. L’Insee y compte **1 730 logements** en 2023, dont **1 220 maisons**, et 57,3 % des résidences principales ont cinq pièces ou plus. Chercher un cafard dans une maison de cette taille, c’est vérifier une cuisine, deux ou trois pièces d’eau, un garage, une buanderie, quelquefois une cave : la visite demande de la méthode.',
      'Notre **société de désinsectisation** part de l’insecte lui-même. Petit, blond et pressé, vu près de l’évier ? C’est le portrait de la **blatte germanique**, qui passe toute sa vie à l’intérieur et entre avec un colis, des courses ou un appareil d’occasion. Gros, presque noir et plutôt lent, vu au ras du sol ? Pensez à la **blatte orientale**, liée aux caves et aux canalisations. Confondre les deux conduit à poser un bon produit dans la mauvaise pièce.',
      'Depuis **Saint-Maurice**, nos techniciens rejoignent Santeny toute la semaine, samedi et dimanche inclus, et le tarif du soir est celui de la journée. Un autre visiteur indésirable à la maison ? Consultez nos pages [dératisation à Santeny](/deratisation/santeny), [souris à Santeny](/souris/santeny), [fourmis à Santeny](/fourmis/santeny), [puces à Santeny](/puces/santeny) et [punaises de lit à Santeny](/punaises-de-lit/santeny).',
    ],
  },
  chiffres: [
    { valeur: '57,3 %', texte: 'des résidences principales de Santeny comptent cinq pièces ou plus en 2023 (908 sur 1 585). Une grande surface, ce sont davantage de points d’eau et d’annexes à contrôler avant de décider où traiter.', source: INSEE },
    { valeur: '207 puis 482', texte: 'appartements à Santeny en 2012 et en 2023 : l’habitat collectif y a pris de la place. Dans un immeuble, un traitement se pense avec les logements voisins, ce qui n’est pas le cas d’un pavillon isolé.', source: INSEE },
    { valeur: '30 jours', texte: 'environ : le temps d’incubation des œufs de blatte germanique, que la femelle garde sur elle presque jusqu’au bout. Voilà pourquoi une cuisine traitée se surveille plusieurs semaines.', source: UC_IPM },
    { valeur: '12 à 18 œufs', texte: 'dans une capsule de blatte orientale. Elle est déposée près d’une source de nourriture : un sac de croquettes stocké en bas de la maison fait très bien l’affaire.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Cafards à Santeny : où chercher, de la cour du Lavoir à la forêt de Notre-Dame',
    intro: 'La commune est étendue et peu dense, avec **390 habitants au km²**. Un vieux village, une rivière, des rues de pavillons, une lisière et d’anciennes propriétés : voici cinq décors de Santeny et, pour chacun, la première chose que notre technicien vérifie.',
    zones: [
      {
        nom: 'Le vieux village, autour de la cour du Lavoir',
        texte: 'Près du lavoir communal de 1881, les ruelles gardent des **maisons anciennes** serrées les unes contre les autres. Elles sont rares à l’échelle de la commune : **54 résidences principales** seulement ont été achevées avant 1919 (Insee). Leur point faible se trouve en bas : cellier frais, évacuation reprise plusieurs fois, jour resté ouvert autour d’un tuyau. Nous commençons donc par le sol et les bondes, avant d’ouvrir les placards. Si deux façades se touchent, nous demandons aussi au voisin s’il a vu passer quelque chose.',
        photo: photoVille('santeny', 'cour-du-lavoir.jpg', 'Ruelle bordée de maisons anciennes et de rosiers rouges dans le vieux village de Santeny', 'La **cour du Lavoir** : entre maisons anciennes, on contrôle d’abord les celliers, les bondes et les passages de tuyaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Lavoir_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le Réveillon, du côté de l’avenue du Général-Leclerc',
        texte: 'La rivière passe ici sous un pont de pierre, entre des murs et des talus plantés. Habiter à côté ne suffit pas à amener des cafards : la **blatte orientale** ne vit pas dans l’eau courante, elle recherche la **fraîcheur humide** d’une cave, d’un égout ou d’un regard. Dans une maison proche du cours d’eau, nous regardons si le sous-sol reste humide, si les couvercles de regard ferment bien et si la buanderie possède une bonde qui ne sert plus. Une odeur d’égout dans la pièce est déjà un indice : le siphon est peut-être vide.',
        photo: photoVille('santeny', 'riviere-reveillon.jpg', 'La rivière du Réveillon sous un pont de pierre à Santeny', 'Le **Réveillon** sous son pont : près de la rivière, ce sont les pièces basses et humides de la maison qui comptent, pas l’eau elle-même.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_R%C3%A9veillon_pr%C3%A8s_Avenue_G%C3%A9n%C3%A9ral_Leclerc_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le chemin des Vignes et les rues de pavillons',
        texte: 'Haies basses, arbustes taillés, maisons en retrait : le **chemin des Vignes** montre le Santeny résidentiel. Entre 1971 et 1990 ont été achevées **669 résidences principales**, soit 43,3 % de l’ensemble. Dans un pavillon de ces années-là, les meubles de cuisine ont pu être remplacés sans que l’on rebouche derrière : le trou de l’ancienne arrivée d’eau peut rester béant, caché par un caisson. C’est un abri parfait pour la **blatte germanique**, au chaud contre le réfrigérateur. Le technicien retire les plinthes de la cuisine quand elles se déclipsent, puis éclaire le fond.',
        photo: photoVille('santeny', 'chemin-des-vignes.jpg', 'Rue résidentielle de Santeny bordée de haies basses et d’arbustes taillés', 'Le **chemin des Vignes** : dans une cuisine de pavillon refaite, un ancien passage de tuyau oublié derrière un meuble abrite facilement des blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Vignes_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le chemin Noir et la lisière de la forêt de Notre-Dame',
        texte: 'Au nord, les grandes allées de la **forêt de Notre-Dame** commencent tout près des habitations. Un insecte brun posé sur une bâche, une pile de bûches ou la vitre de la véranda n’est pas forcément un cafard : des bêtes de jardin ou de sous-bois lui ressemblent et ne feront pas souche dans votre cuisine. Avant tout achat de produit, prenez-le en photo de dessus et de profil. Si ce n’est pas une blatte, nous vous le disons et il n’y a rien à traiter ([les insectes que l’on confond avec les cafards](/blog/insectes-qui-ressemblent-aux-cafards)).',
        photo: photoVille('santeny', 'chemin-noir.jpg', 'Une large allée forestière sous les arbres de la forêt de Notre-Dame, à Santeny', 'Le **chemin Noir**, en forêt de Notre-Dame : en lisière, on vérifie d’abord que l’insecte aperçu est bien une blatte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Noir_-_Santeny_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'La Commanderie, la ferme des Lyons et les bâtiments à dépendances',
        texte: 'La demeure dite **la Commanderie** a été élevée au XVIIIe siècle à la place d’un ancien siège des Templiers, d’après Wikipédia, et la **ferme des Lyons** a conservé son colombier. Ces lieux rappellent qu’une propriété ancienne ne se limite pas au logis : cave, remise, atelier, cuisine d’appoint. Pour les cafards, ces annexes ne pèsent que si elles offrent à la fois de l’humidité et des restes à manger, par exemple un arrière-local avec un point d’eau et des aliments pour animaux. Nous les visitons après la maison, dans cet ordre.',
        photo: photoVille('santeny', 'commanderie.jpg', 'La maison dite la Commanderie à Santeny, haut mur clair et portail bleu', 'La **Commanderie** : dans une propriété à dépendances, chaque pièce dotée d’un point d’eau entre dans l’inspection.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Commanderie_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafard blond ou cafard noir à Santeny : quatre photos pour les départager',
    intro: 'La taille, la couleur et l’endroit suffisent dans bien des cas. Prenez un repère, une pièce de monnaie par exemple, posez-la près de l’insecte et comparez avec les images ci-dessous. Un cliché flou vaut mieux que pas de cliché du tout : nous vous dirons s’il en faut un second.',
    items: [
      {
        nom: 'La blatte germanique, côté cuisine',
        texte: 'Un corps fin, brun clair, de **13 à 16 mm**, et **deux bandes sombres** juste derrière la tête : voilà le cafard d’intérieur. Il ne vient ni du jardin ni de la forêt. Dans une maison de Santeny, cherchez-le là où un moteur chauffe à côté d’un tuyau : réfrigérateur, lave-vaisselle, cafetière, chauffe-eau. Nous le visons d’abord avec un **gel appât** ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : les deux traits sombres derrière la tête ne trompent pas, même sur une photo de téléphone.' },
      },
      {
        nom: 'La blatte orientale, côté cave',
        texte: 'De **18 à 29 mm**, marron très foncé ou noire, luisante : on la remarque à sa taille et à sa lenteur. Incapable de voler, elle marche au ras des murs, entre cave, égout et canalisation. Trouvée sur le carrelage d’une buanderie au petit matin, elle indique qu’il existe un passage vers le réseau ou un coin humide non loin.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : foncées et brillantes, elles s’observent surtout dans les pièces basses et fraîches.' },
      },
      {
        nom: 'L’oothèque, la preuve d’une ponte',
        texte: 'Ce petit étui brun contient les œufs. Pour la blatte germanique, comptez **6 mm** de long environ et **18 à 50 œufs** à l’intérieur. La femelle ne s’en sépare que peu avant la sortie des jeunes, ce qui explique qu’on trouve surtout des étuis déjà vides, au fond d’un tiroir ou derrière un four. Gardez-en un dans un sachet fermé pour nous le montrer ([à quoi ressemble une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'La capsule accrochée à l’abdomen est une **oothèque** : écraser la femelle ne suffit pas, il faut aussi jeter la capsule.' },
      },
      {
        nom: 'Les jeunes, minuscules et sans ailes',
        texte: 'Une blatte germanique qui vient de naître ne dépasse guère **3 mm** ; elle est sombre et n’a pas d’ailes. Dans un village entouré de jardins, on la prend facilement pour une fourmi. Regardez l’allure : le cafard file vers une fente dès que la lumière s’allume, la fourmi continue son chemin en colonne ([bébé cafard, comment le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : si vous en voyez de plusieurs tailles, la reproduction est en route.' },
      },
    ],
  },
  local: {
    titre: 'Ce que les logements de Santeny changent à la recherche des cafards',
    paras: [
      'À Santeny, on reste longtemps : **52,4 %** des ménages occupent leur logement depuis dix ans ou plus, et les propriétaires y sont installés depuis **20,2 ans** en moyenne (Insee, 2023). Une maison habitée depuis vingt ans peut accumuler des cartons au garage, un second réfrigérateur pour les boissons, une cuisine d’été qui sert deux mois. Rien d’anormal, mais ce sont des recoins que personne ne déplace. Quand la blatte germanique s’y glisse, elle peut y vivre un moment avant d’être vue dans la vraie cuisine.',
      'Le **réfrigérateur du garage** mérite un mot. Sous **15 °C**, les jeunes blattes germaniques ne deviennent plus adultes (université Rutgers), et un garage non chauffé en hiver leur convient mal. Le dos d’un appareil en marche, lui, reste tiède. Si vous avez des blattes à la cuisine, éclairez aussi l’arrière de cet appareil-là, et ne le rentrez surtout pas dans la maison avant de l’avoir contrôlé ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'Le parc a changé en une dizaine d’années. Les logements de **deux pièces** occupés comme résidence principale sont passés de **80 à 194** entre 2012 et 2023, et 380 résidences principales ont été achevées de 2006 à 2020. Un immeuble récent n’est pas protégé : les gaines y relient les cuisines comme ailleurs, et les blattes montent avec les cartons des emménagements. Dans un appartement, nous notons donc chaque passage de tuyau vers le palier ou vers le voisin.',
      'Enfin, l’Insee recense **82 logements vacants** et **63 résidences secondaires ou logements occasionnels** dans la commune. Une maison fermée plusieurs mois voit l’eau de ses siphons s’évaporer, et rien ne retient plus ce qui circule dans les tuyaux. Avant une longue absence, videz le réfrigérateur, sortez les denrées ouvertes et demandez à un proche de faire couler l’eau de temps en temps ([cafards, salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Santeny (94440) : comment se passe notre visite',
    etapes: [
      { t: 'Vous envoyez une image', x: 'L’insecte, de petits points noirs dans un tiroir ou une capsule brune : cela nous suffit pour nommer l’espèce. Nous vous demandons aussi la surface, le nombre de pièces d’eau et si la maison a une cave. Le tarif démarre à **120 € TTC pour un T1 ou un T2** ; au-delà, vous recevez un devis gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Nous suivons l’eau et la chaleur', x: 'Le technicien trace un parcours : cuisine, buanderie, salles d’eau, garage, cave. À chaque arrêt, il cherche des déjections, des mues, des étuis vides. Dans une grande maison, ce tour évite de traiter huit pièces alors que le foyer tient derrière un seul appareil.' },
      { t: 'Nous traitons le foyer trouvé', x: 'Le **gel appât** est déposé en points minuscules près des refuges. Si l’infestation est installée, le technicien **Certibiocide** pulvérise un **insecticide professionnel** dans les fentes et sous les meubles, loin des surfaces où l’on cuisine. La **vapeur sèche** prend en charge les joints et les recoins où aucun produit n’est souhaité.' },
      { t: 'Nous fermons et nous vérifions', x: 'Trous autour des tuyaux, bondes inutilisées, regards mal fermés : la liste vous est remise, et le colmatage peut se faire sur place. Une visite de contrôle est organisée quand le devis la prévoit. Vous gardez une attestation, et la **garantie court un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Santeny (94440) : cinq situations types',
    cas: [
      { t: 'Exemple type : la cuisine refaite il y a quelques années', x: 'Des blattes blondes le soir, toujours au même angle. Le plan de travail est neuf, le mur derrière ne l’est pas : une ancienne arrivée d’eau est restée ouverte. Le gel se pose autour de ce passage, puis on le ferme une fois le foyer éteint. Traiter toute la maison n’aurait rien apporté.' },
      { t: 'Exemple type : la grosse bête noire de la buanderie', x: 'Elle apparaît près de la machine à laver, une fois par semaine peut-être. Le coupable probable est une **blatte orientale**, et la bonde au sol, à sec depuis des mois, sa porte d’entrée. Remettre de l’eau dans le siphon, traiter la pièce et le pied des murs, contrôler le regard dehors ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Exemple type : l’appartement récent d’un petit immeuble', x: 'Un T2, des insectes sous l’évier, un locataire arrivé depuis peu. Nous traitons son logement et indiquons par écrit où les tuyaux traversent les murs. Si le voisin de palier est touché lui aussi, le gestionnaire dispose d’un document pour organiser un passage commun.' },
      { t: 'Exemple type : le congélateur racheté d’occasion', x: 'Il a été branché au garage, et les premières blattes ont suivi. L’appareil est à la fois le véhicule et le refuge : grille arrière, bac d’évaporation, joints de porte. On le traite là où il est, sans le promener à travers la maison, et l’on surveille la cuisine avec quelques pièges collants.' },
      { t: 'Exemple type : la maison rouverte après plusieurs mois', x: 'Odeur d’égout, siphons vides, un gros insecte sombre dans la salle d’eau. On ouvre d’abord tous les robinets quelques minutes, puis on inspecte les pièces basses. Si c’est bien une blatte, le traitement porte sur les évacuations et les murs proches, avant le retour des occupants.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Santeny : qui finance la désinsectisation ?',
    paras: [
      'Dans une commune où **69,5 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023), la réponse est simple pour la plus grande part des maisons : vous êtes chez vous, vous choisissez l’entreprise et la date. L’avantage est réel, car rien ne vous oblige à attendre un accord. Demandez un devis dès les premiers insectes, tant que le foyer tient dans une pièce.',
      'Les **450 ménages locataires** de la commune ont un autre interlocuteur. La loi du 6 juillet 1989, à l’article 6, prévoit que le bailleur remet un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Prévenez-le par un écrit daté, avec des photos, et gardez une copie. S’il ne répond pas ou conteste, l’**ADIL** vous renseigne gratuitement et un **conciliateur de justice** peut aider à trouver un accord ; ni l’une ni l’autre ne tranche à votre place.',
      'En copropriété, tout dépend du lieu où vivent les blattes. Local à vélos, gaine d’étage, cave commune : c’est au **syndic** de commander l’intervention. Le coût de la désinsectisation des parties communes figure parmi les charges que le bailleur peut récupérer auprès de son locataire, d’après service-public.fr. Notre attestation indique l’espèce et les pièces concernées, ce qui aide à discuter sur des faits ([location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les cafards dans une maison de Santeny ?', a: 'Pour un T1 ou un T2, le traitement commence à **120 € TTC**. Une maison de cinq pièces avec garage et buanderie passe par un devis, gratuit et rédigé d’après vos photos : si seule la cuisine est touchée, nous ne facturons pas une maison entière ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'La forêt de Notre-Dame peut-elle amener des cafards chez moi ?', a: 'Pas la blatte germanique, qui vit uniquement dans les bâtiments. Des insectes de sous-bois entrent bien par une porte ouverte ou avec du bois de chauffage, et certains ressemblent à un cafard. Une photo permet de savoir s’il faut traiter ou simplement remettre l’insecte dehors.' },
    { q: 'J’habite près du Réveillon : ma cave est humide, dois-je m’inquiéter ?', a: 'L’humidité seule ne suffit pas, mais elle plaît à la **blatte orientale**. Posez deux pièges collants au pied des murs, près des tuyaux, et relevez-les après une semaine. S’ils restent vides, aérez et gardez les siphons pleins. S’ils attrapent de gros insectes sombres, envoyez-nous la photo.' },
    { q: 'Ma maison du vieux village n’a pas de vide-ordures ni de gaine : d’où viennent-ils ?', a: 'D’ordinaire, de tout près : un regard dans la cour, un raccord de tuyau, le mur commun avec la maison d’à côté, ou un carton rapporté du magasin. Nous partons de l’endroit exact où vous les avez vus, puis nous remontons vers l’eau la plus proche.' },
    { q: 'Mon pavillon a une grande cuisine ouverte : où regarder en premier ?', a: 'Sous l’îlot s’il est raccordé à l’eau, derrière le réfrigérateur, dans le socle du lave-vaisselle et derrière la plinthe. Faites-le de nuit : éteignez, attendez un quart d’heure, puis rallumez d’un coup avec une lampe déjà braquée sur ces endroits.' },
    { q: 'Des cafards dans le réfrigérateur du garage, faut-il le jeter ?', a: 'Non, pas d’office. Un appareil peut être traité sur place, avec un gel ou de la vapeur sèche selon sa forme. Le jeter sur le trottoir sans précaution déplacerait le problème chez quelqu’un d’autre. En attendant, laissez-le où il est et rangez vos aliments dans des boîtes fermées.' },
    { q: 'Je loue un appartement récent à Santeny : est-il normal d’y voir des cafards ?', a: 'Un immeuble neuf peut être touché : les blattes arrivent avec des cartons ou des meubles, puis passent par les gaines. Écrivez à votre bailleur en joignant des photos datées, et demandez-lui si d’autres logements ont signalé la même chose. Nous pouvons traiter le vôtre et décrire les passages trouvés.' },
    { q: 'Faut-il traiter les dépendances et l’abri de jardin ?', a: 'Seulement si l’on y trouve des traces. Un abri froid et sec n’intéresse guère les blattes. Une remise avec un évier, des sacs d’aliments pour animaux ou un appareil qui chauffe mérite un contrôle. Le technicien vous donne son avis après l’avoir vue, pas avant.' },
    { q: 'Les croquettes du chien attirent-elles les cafards ?', a: 'Oui, comme toute nourriture sèche accessible la nuit. Versez-les dans un bac à couvercle, retirez la gamelle le soir et passez un coup d’éponge dessous. Dites-nous aussi quels animaux vivent à la maison : nous placerons le gel là où ni patte ni museau ne va.' },
    { q: 'Pouvez-vous intervenir en urgence à Santeny un dimanche ?', a: 'Oui, nous travaillons sept jours sur sept, soirée comprise, sans majoration. Appelez le **07 68 07 72 19** en précisant la pièce, le nombre d’insectes vus et la présence éventuelle d’un nourrisson : nous vous donnons le premier créneau libre depuis notre base de Saint-Maurice.' },
    { q: 'Un hôtel ou un restaurant de Santeny peut-il demander un suivi ?', a: 'Oui. Le traitement peut couvrir les cuisines, les réserves, les offices d’étage et les chambres. Pour la partie alimentaire, le règlement (CE) n° 852/2004 demande des procédures contre les nuisibles : nous écrivons le plan, notons chaque passage et remettons une attestation ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Au bout de combien de temps le gel agit-il ?', a: 'Comptez **sept jours ou plus** avant une baisse nette, d’après l’université de Californie. Ne nettoyez pas les points de gel pendant cette période et laissez les autres sources de nourriture hors de portée : une blatte rassasiée par des miettes s’intéresse moins à l’appât.' },
    { q: 'Puis-je rester à la maison avec mes enfants pendant le traitement ?', a: 'Oui si nous posons uniquement du gel, car il est placé dans des fentes hors de leur portée. En cas de pulvérisation, prévoyez une sortie de quelques heures, puis une bonne aération. Signalez-nous un bébé, une grossesse ou une maladie respiratoire dès l’appel, le choix de la méthode en dépend.' },
    { q: 'Peut-on se passer d’insecticide ?', a: 'Oui dans certains cas. Un petit foyer, bien localisé et accessible, peut se traiter à la **vapeur sèche**, avec des pièges et un colmatage soigné. Une colonie installée dans une cloison ou une gaine demande en revanche un appât. Nous vous disons quel traitement est réaliste avant de commencer.' },
    { q: 'J’ai déjà posé un gel acheté en magasin, sans résultat : pourquoi ?', a: 'Trois raisons possibles : il a été mis loin du refuge, il a séché, ou une bombe insecticide a été utilisée à côté et le rend repoussant. Laissez les choses en l’état et envoyez-nous le nom du produit, nous adapterons le nôtre ([gel anti-cafard inefficace](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Un seul cafard vu en un mois, est-ce une infestation ?', a: 'Pas toujours. Un gros insecte noir isolé peut être simplement passé par une bonde. Un petit brun clair mérite plus d’attention, car une femelle porte une trentaine d’œufs. Placez un piège collant sous l’évier et un autre derrière le réfrigérateur : le résultat d’une semaine vaut mieux qu’une supposition.' },
    { q: 'Les blattes représentent-elles un danger pour une personne asthmatique ?', a: 'Oui, elles peuvent aggraver son asthme : leurs déjections et leurs débris contiennent des allergènes. Après le traitement, aspirez soigneusement derrière les appareils et lavez les étagères. Pour toute gêne respiratoire, c’est à votre médecin qu’il faut en parler.' },
    { q: 'Que se passe-t-il si les cafards réapparaissent après votre venue ?', a: 'Vous nous écrivez, photo à l’appui. Pendant **un an**, nous revenons voir les pièces traitées et nous reprenons le traitement. Nous vérifions aussi ce qui a changé : nouvel appareil, travaux, siphon à sec, voisin infesté. Trouver la cause évite un troisième épisode.' },
    { q: 'Traitez-vous aussi les cafards dans les communes autour de Santeny ?', a: 'Oui, dans toutes ses voisines du Val-de-Marne : [Marolles-en-Brie](/cafards/marolles-en-brie), [Villecresnes](/cafards/villecresnes), [Mandres-les-Roses](/cafards/mandres-les-roses), [Sucy-en-Brie](/cafards/sucy-en-brie) et [La Queue-en-Brie](/cafards/la-queue-en-brie). Nos autres communes sont sur la page [cafards dans le Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment demander un devis depuis Santeny ?', a: 'Par WhatsApp ou au **07 68 07 72 19**. Joignez deux images, l’insecte et la pièce, et dites-nous depuis quand vous en voyez. Le devis est écrit, gratuit et sans engagement ; vous pouvez le comparer tranquillement avant de fixer une date.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_SANTENY,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Santeny (94440) : la page en 7 lignes',
      points: [
        '**Tarif** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour une maison ou un local ([détail des tarifs](/tarifs/cafards)).',
        '**Petit et brun clair** : blatte germanique, on cherche dans la cuisine et derrière les appareils.',
        '**Gros et noir** : blatte orientale, on cherche dans la buanderie, la cave et les évacuations.',
        '**Grande maison** : on localise le foyer avant de traiter, au lieu de couvrir toutes les pièces.',
        '**Méthodes** : gel appât, insecticide professionnel ciblé, vapeur sèche, colmatage des passages.',
        '**Après la visite** : attestation remise, garantie 1 an sur les pièces traitées.',
        '**Urgence** : une équipe joignable 7j/7, le soir et le week-end au même tarif.',
      ],
    },
    barometre: 'Un chiffre de l’Insee décrit ici les logements de Santeny, pas la présence de cafards : il ne faut pas y lire un nombre de foyers infestés. Les données sur l’insecte viennent d’universités et de Wikipédia ; retrouvez-les dans notre guide [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Plus bas, des photos envoyées par de vrais clients après traitement montrent à quoi ressemble une cuisine débarrassée de ses blattes. Pour comprendre leur trajet dans un logement, voyez [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    methodes: {
      titre: 'Quel traitement contre les cafards à Santeny, selon la pièce touchée ?',
      intro: 'Une cuisine équipée, une cave fraîche et un appartement de deux pièces n’acceptent pas les mêmes techniques. Voici comment nous choisissons, et à quoi sert chaque outil.',
      items: [
        { t: 'Cuisine : le gel appât', x: 'Les blattes viennent s’y nourrir puis rentrent mourir à l’abri. L’université de Californie lui attribue de meilleurs résultats que les pulvérisations. Il se glisse dans une charnière ou une rainure, sans vider toute la cuisine, et convient à une maison habitée.' },
        { t: 'Cave et buanderie : la pulvérisation ciblée', x: 'Contre des blattes orientales cachées dans des fissures basses, un insecticide professionnel est appliqué au pied des murs et autour des évacuations, par un technicien **Certibiocide**. La pièce reste fermée le temps indiqué, puis on aère.' },
        { t: 'Recoins délicats : la vapeur sèche', x: 'Joints de carrelage, dos de cuisinière, meuble où l’on range les biberons : la chaleur détruit insectes et œufs au contact, sans laisser de produit. Elle agit seulement là où la buse peut aller, d’où l’intérêt de l’associer à un gel.' },
        { t: 'Tuyaux et bondes : le colmatage', x: 'On ferme l’espace autour d’une évacuation, on remplace un couvercle de regard fendu, on condamne une bonde inutile. Pour la blatte orientale, cette étape compte plus que la quantité de produit déposée.' },
        { t: 'À laisser au magasin : bombes et fumigènes', x: 'Dans une grande maison, un fumigène disperse les insectes d’une pièce vers trois autres et souille les appâts. Le foyer, lui, survit derrière le meuble ([fumigène anti-cafard : ce qu’il faut savoir](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux habitants de Santeny',
      items: [
        { t: 'Un avis avant une facture', x: 'Si votre photo montre un insecte de jardin, nous vous le disons et l’échange s’arrête là.' },
        { t: 'Un périmètre raisonnable', x: 'Nous traitons les pièces où nous trouvons des traces. Une maison de cinq pièces n’a pas besoin de cinq pièces de produit.' },
        { t: 'Un technicien certifié', x: 'Le **Certibiocide** est exigé pour employer les insecticides professionnels ; nos techniciens en sont titulaires.' },
        { t: 'Une explication sur place', x: 'Vous voyez les points d’entrée, vous savez pourquoi le gel est ici et pas là, et vous savez quoi surveiller ensuite.' },
        { t: 'Un document à conserver', x: 'L’attestation mentionne l’espèce, la date et les pièces. Elle sert à un bailleur, à un syndic ou lors d’un contrôle.' },
        { t: 'Un tarif stable', x: 'Soir, samedi ou dimanche, le devis accepté ne change pas selon l’heure du rendez-vous.' },
      ],
    },
    attente: {
      titre: 'Cafards à Santeny : préparer la maison avant notre passage',
      faire: [
        'Noter sur un papier **où et quand** vous avez vu chaque insecte : c’est notre meilleur plan.',
        'Faire couler l’eau dans la **bonde de la buanderie** et le lavabo que personne n’utilise.',
        'Dégager le **réfrigérateur** et l’avant des meubles bas, sans tout vider.',
        'Mettre sous couvercle **farine, sucre, biscuits et croquettes**.',
        'Ouvrir l’accès à la **cave**, au garage et aux regards de la cour.',
      ],
      eviter: [
        'Vaporiser une **bombe** « en attendant » : le gel sera moins efficace.',
        'Déménager les **meubles** de la cuisine vers une pièce saine.',
        'Laver au jet la **cave** la veille : les traces disparaissent avec l’eau.',
        'Rentrer un **appareil d’occasion** sans en regarder l’arrière.',
        'Laisser passer un mois en espérant que **le jardin** les rappellera dehors.',
      ],
      note: 'Vous en voyez jusque dans une chambre ? Lisez [cafard dans la chambre : ce que cela signifie](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'À Santeny, deux maisons de même surface peuvent recevoir deux devis différents : l’une a un foyer derrière un four, l’autre des blattes orientales dans tout un niveau bas. Nous chiffrons le traitement des pièces touchées, pas la surface totale de la maison.',
    garantie: {
      titre: 'Garantie cafards à Santeny : un an pour être tranquille',
      paras: [
        'Dans une maison, un retour s’explique en général par un objet ou par un passage : un appareil rentré du garage, un carton gardé, une bonde qui s’est de nouveau asséchée. Dans un appartement, nous pensons d’abord au logement voisin. C’est pour cela que notre premier réflexe, en cas de rappel, est de poser des questions avant de reposer du produit.',
        'La garantie couvre les pièces traitées pendant **un an**. Elle vous demande peu : laisser le gel en place le temps conseillé, éviter les bombes, garder les siphons en eau et nous écrire dès le premier insecte. Nous revenons alors contrôler et compléter le traitement.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtellerie et bureaux de Santeny : prévenir les cafards',
      intro: 'La commune est posée sur la RN 19, à deux kilomètres de la Francilienne d’après Wikipédia : livraisons et passages y sont quotidiens. Pour un professionnel, tout se joue à la réception des marchandises et dans les pièces chaudes.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Contrôle des réserves et de la plonge, appâts près des moteurs, plan écrit pour répondre au règlement (CE) n° 852/2004, passages hors service.' },
        { t: 'Hôtels', x: 'Office du petit déjeuner, lingerie, chambres et salles d’eau : traitement par secteur, pour garder le reste de l’établissement ouvert.' },
        { t: 'Bureaux et ateliers', x: 'La kitchenette et la machine à café sont les deux premiers endroits inspectés. Intervention en fin de journée si besoin.' },
        { t: 'Foyers et Ehpad', x: 'Cuisine collective, tisaneries, chambres : méthode choisie avec la direction selon la fragilité des résidents, gel ou vapeur en priorité.' },
      ],
    },
    prevention: {
      titre: 'Éviter de nouveaux cafards à Santeny : cinq habitudes de maison',
      items: [
        { t: 'Le tour des siphons', x: 'Un dimanche par mois, ouvrez les robinets des pièces peu utilisées et versez un broc d’eau dans les bondes au sol.' },
        { t: 'Le garage allégé', x: 'Remplacez les cartons par des caisses en plastique à couvercle : moins de cachettes, et les traces se voient tout de suite.' },
        { t: 'L’arrivée des objets', x: 'Un meuble ou un appareil d’occasion se contrôle dehors, à la lampe, grille arrière et tiroirs compris.' },
        { t: 'Les travaux de cuisine', x: 'Profitez d’un meuble déposé pour reboucher les anciens passages de tuyaux avant de remonter le nouveau.' },
        { t: 'Le piège témoin', x: 'Une plaque collante derrière le réfrigérateur, changée de temps à autre, donne l’alerte bien avant vos yeux.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Santeny (94440) : que faire tout de suite ?',
      paras: [
        'Il y a **urgence** quand des blattes sortent en plein jour, qu’elles atteignent la chambre d’un tout-petit ou qu’un commerce alimentaire doit ouvrir le lendemain. Mettez les aliments sous couvercle, sortez la poubelle, ne pulvérisez rien et prenez une photo.',
        'Appelez ensuite le **07 68 07 72 19**. Notre **exterminateur** part de Saint-Maurice avec les appâts, le pulvérisateur et la vapeur sèche. Il commence par le foyer le plus actif, adapte le traitement, puis vous indique la suite, en semaine comme le week-end.',
      ],
    },
    mairieNote: 'Des cafards dans une maison privée ne relèvent pas de la mairie de Santeny. En immeuble, écrivez d’abord au **syndic** ou au bailleur ; si un défaut d’hygiène persiste et touche plusieurs logements, vous pouvez alors signaler la situation aux services municipaux.',
  },
}

export default fiche
