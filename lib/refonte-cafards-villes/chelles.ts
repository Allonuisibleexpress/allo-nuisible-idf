// Cafards à Chelles (77500) : page écrite le 23/12/2026 pour la ville. Fil conducteur : le tour de la maison, pièce par pièce, chez des habitants installés de longue date.
// Faits : geo.api.gouv.fr (77108), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/chelles.txt).
// Écartés par prudence : bâti exact de la Grande Prairie, quartier de la villa Max, résidences étudiantes en projet, sources et eau de la commune.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77108', 'Chelles')
const INSEE = { label: 'Insee, dossier complet, Chelles (77108) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77108' }
const WIKI_CHELLES = wiki('Chelles', 'Marne et canal, rus busés, mont Chalâts, quartiers, équipements')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Vous connaissez chaque marche qui grince de votre maison chelloise. Mais l’arrière du congélateur, au sous-sol ? Le siphon de la douche que personne n’utilise ? C’est là que nous commençons. Du garage aux combles, suivez le tour du propriétaire version cafards, puis laissez-nous placer le traitement dans la bonne pièce.',
  societe: {
    titre: 'Société de désinsectisation à Chelles (77500) : le tour de la maison, lampe à la main',
    paras: [
      'Un propriétaire chellois occupe son logement depuis **18,6 ans** en moyenne (Insee, 2023). En près de deux décennies, un sous-sol se remplit, une cuisine se transforme, un second réfrigérateur descend au garage. Les habitudes deviennent invisibles, et les cafards adorent ce que l’on ne regarde plus. La ville réunit **54 620 habitants** et **24 563 logements**, avec 41,3 % de maisons et 57,3 % d’appartements.',
      'Un technicien de notre **société de désinsectisation** arrive avec un œil neuf. Il suit un ordre simple : du bas vers le haut, de l’humide vers le sec, du tiède vers le froid. À chaque pièce, une question : l’insecte peut-il y boire, y manger, s’y cacher ? Trois oui, et nous posons un genou à terre. Trois non, et nous passons la porte suivante.',
      'Nous venons de **Saint-Maurice**, chaque jour de la semaine, soirées comprises et sans majoration. Le tour de la maison révèle parfois un autre locataire clandestin : voyez alors [fourmis à Chelles](/fourmis/chelles), [souris à Chelles](/souris/chelles), [acariens à Chelles](/acariens/chelles) ou [nid de guêpes à Chelles](/destruction-nid-guepes/chelles).',
    ],
  },
  chiffres: [
    { valeur: '50,7 %', texte: 'des ménages chellois vivent au même endroit depuis dix ans ou plus (11 591 ménages). Une maison bien connue garde des angles morts : c’est par eux que débute notre visite.', source: INSEE },
    { valeur: '6 282', texte: 'résidences principales de cinq pièces ou plus, soit 27,5 % de l’ensemble. Une grande surface ne se traite pas en entier ; on y cherche deux ou trois points précis.', source: INSEE },
    { valeur: '18 à 29 mm', texte: 'pour une blatte orientale adulte, celle des caves et des canalisations. Sa taille permet de la repérer au sous-sol avec une simple lampe de poche.', source: WIKI_ORIENTALE },
    { valeur: '15 °C', texte: 'la température sous laquelle une jeune blatte germanique ne parvient pas à l’âge adulte. Un garage froid la freine, le moteur d’un congélateur lui offre un radiateur.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Chelles : cinq secteurs, et la pièce à ouvrir en premier dans chacun',
    intro: 'Entre la Marne au sud et la montagne de Chelles, qui porte le fort, la ville change de relief et de logements. Nous avons associé chaque secteur à une pièce, celle que nous demandons à voir dès l’arrivée.',
    zones: [
      {
        nom: 'Autour de Saint-André : la cave',
        texte: 'L’église **Saint-André** se rejoint par un escalier de pierre, son cimetière ancien à côté. Dans les logements anciens de Chelles (**571** résidences principales ont été achevées avant 1919), nous demandons s’il existe une cave et ce qu’elle contient. Un sol frais, un robinet qui goutte, des bocaux oubliés : voilà un décor pour la blatte orientale. Nous éclairons le pied des murs, la grille d’évacuation, puis la première marche, par où l’insecte tenterait de monter.',
        photo: photoVille('chelles', 'saint-andre-escalier.jpg', 'L’escalier de pierre menant à l’église Saint-André de Chelles, entre deux rampes et un mur couvert de lierre', 'L’**escalier de Saint-André** : s’il y a une cave chez vous, c’est la première porte que nous ouvrons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Andr%C3%A9_Chelles_Seine_Marne_1.jpg'),
      },
      {
        nom: 'Gambetta : la buanderie et le mur du voisin',
        texte: 'Avec l’ancienne mairie devenue musée, **Gambetta** passe pour le quartier le plus ancien de Chelles, d’après Wikipédia. Quand deux maisons se touchent, une arrivée d’eau ou une ancienne évacuation peut traverser le mur commun. La buanderie, l’arrière-cuisine ou le cabinet de toilette sont les pièces à vérifier : tuyau du lave-linge, bonde, dessous du ballon d’eau chaude. Un voisin qui participe à l’enquête fait gagner une semaine ; prévenez-le avec une photo, pas avec un reproche.',
        photo: photoVille('chelles', 'musee-ancienne-mairie.jpg', 'L’ancienne mairie de Chelles en pierre de taille, avec son horloge et son toit d’ardoise', 'L’**ancienne mairie**, quartier Gambetta : entre deux maisons accolées, la buanderie mérite le premier coup de lampe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Alfred_Bonno_-_Chelles_%28FR77%29_-_2025-09-04_-_1.jpg'),
      },
      {
        nom: 'La gare et l’avenue de la Résistance : la kitchenette',
        texte: 'La gare de **Chelles-Gournay**, le marché et les commerces de l’avenue forment la partie la plus passante de la ville. On y rentre tard, un repas à emporter à la main. L’Insee compte **1 835 résidences principales d’une pièce** et **3 356 de deux pièces** à Chelles : la kitchenette y concentre tout ce qu’une blatte germanique recherche. Nous ouvrons le caisson sous l’évier, puis le tour de la plaque. En étage, nous vérifions le mur que la cuisine partage avec l’appartement voisin.',
        photo: photoVille('chelles', 'gare.jpg', 'Le bâtiment de la gare de Chelles-Gournay', 'La **gare de Chelles-Gournay** : dans un petit appartement, tout se joue autour du caisson sous l’évier.', 'Eole99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:GareChelles.jpg'),
      },
      {
        nom: 'Mont Chalâts, Coudreaux, Abbesses : le garage',
        texte: 'Le mail du **Mont Chalâts** a été aménagé au centre d’un quartier pavillonnaire ; aux **Coudreaux** et aux **Abbesses**, on retrouve des maisons et leurs jardins. Le garage n’y abrite pas que la voiture : congélateur, croquettes, sac de graines, bouteilles à rendre, vieux canapé. Pour nous, c’est une cuisine bis. Nous déplaçons ce qui se déplace, regardons sous le moteur du congélateur et suivons le passage qui mène à la maison.',
        photo: photoVille('chelles', 'mail-chalats.jpg', 'Allée sinueuse dans une pelouse plantée de jeunes arbres, bordée de grands arbres et d’une haie, au mail du Mont Chalâts à Chelles', 'Le **mail du Mont Chalâts** : dans les pavillons alentour, le congélateur du garage est un suspect sérieux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Mont_Chal%C3%A2ts_-_Chelles_(FR77)_-_2025-02-23_-_1.jpg'),
      },
      {
        nom: 'La Marne, le canal et la Grande Prairie : la salle d’eau du bas',
        texte: 'Au sud, la commune est bordée par la **Marne** et le **canal de Chelles**. Une rive n’envoie pas de blattes dans les salons, mais une salle d’eau de rez-de-chaussée peu utilisée peut leur ouvrir la voie : son siphon s’assèche, son joint durcit. Nous versons de l’eau, nous regardons si elle s’évacue bien, nous soulevons la grille. Si l’insecte est noir et large, la suite se passe au niveau des évacuations. S’il est petit et brun, retour à la cuisine.',
        photo: photoVille('chelles', 'canal.jpg', 'Le canal de Chelles, son chemin de halage et sa rangée d’arbres', 'Le **canal de Chelles** : au sud de la ville, on contrôle les siphons des salles d’eau qui servent peu.', 'Benoît Vicart', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_Chelles.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Dites-nous dans quelle pièce, nous vous dirons quel cafard : quatre visages à Chelles',
    intro: 'L’endroit de la rencontre est déjà la moitié de la réponse. Une petite blatte près du grille-pain et une grande près de la chaudière ne racontent pas la même histoire.',
    items: [
      {
        nom: 'Près du grille-pain : la germanique',
        texte: 'Brun clair, **13 à 16 mm**, avec **deux barres sombres** en arrière de la tête. La cuisine est son domaine, la salle de bains son annexe. Dans une maison, elle peut aussi occuper le congélateur du bas et le micro-ondes de l’atelier. Si vous ne la voyez que dans une seule pièce, tant mieux : ne la dispersez pas avec une bombe.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : vue près d’un appareil chaud, elle oriente la visite vers la cuisine.' },
      },
      {
        nom: 'Près de la chaudière : l’orientale',
        texte: 'Noire, brillante, large, lourde dans sa marche, elle ne prend jamais son envol. Elle sort d’une bonde de sol, d’une canalisation, d’un recoin frais. Son oothèque contient **12 à 18 œufs** et se dépose près de la nourriture, par exemple au pied d’un sac de croquettes. Voir [d’où vient un cafard noir à la maison](/blog/cafard-noir-maison).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : une rencontre de sous-sol, à relier à une évacuation ou à un recoin humide.' },
      },
      {
        nom: 'Au fond du tiroir : l’oothèque',
        texte: 'Chez la germanique, cette capsule d’**environ 6 mm** voyage accrochée à la mère et réunit de 18 à 50 œufs. On la découvre en cherchant un ouvre-boîte. Avant de vider tout le tiroir, regardez sous le rebord et derrière la glissière : une capsule tombée là indique un passage régulier. Une photo, un sachet, et l’on continue.',
        photo: { ...PH_OOTHEQUE, legende: 'La femelle et son **oothèque** : une capsule au fond d’un tiroir révèle un trajet emprunté chaque nuit.' },
      },
      {
        nom: 'Sous le lave-vaisselle : les jeunes',
        texte: 'Des points sombres de **3 mm** qui s’égaillent quand on tire l’appareil : ce sont des blattes récemment nées. Elles n’ont pas d’ailes et restent près du refuge. Ne les confondez pas avec un lépisme argenté ou un petit coléoptère de farine, notre page sur les [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) les met côte à côte.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : leur présence sous un appareil dit que le refuge est à portée de main.' },
      },
    ],
  },
  local: {
    titre: 'Ce qu’une maison de Chelles habitée depuis longtemps offre aux cafards, étage par étage',
    paras: [
      '**En bas, la réserve.** Chelles compte **10 152 maisons**. Avec les années, le sous-sol devient cellier, atelier, débarras. Le second congélateur ronronne, les bocaux s’alignent, un carton de décorations sert de cloison. Rien de cela n’est un défaut d’entretien. Simplement, une blatte trouve sur trois mètres carrés de quoi vivre sans jamais monter. On la découvre par hasard, en allant chercher une bouteille, alors qu’elle est peut-être là depuis des mois.',
      '**Au milieu, la cuisine qui a vieilli avec vous.** **7 251 résidences principales** datent de 1971 à 1990, soit 32,0 %, et 5 802 de 1946 à 1970. Si la vôtre est de celles-là, l’évier a pu être déplacé, un lave-vaisselle ajouté, un placard posé devant une vieille conduite. Nous regardons si ces changements ont laissé un trou derrière les meubles. Une photo des travaux, même floue, nous aide davantage qu’un plan officiel.',
      '**En haut, les pièces qui se vident.** Les enfants partent, une salle de bains d’étage ne sert plus qu’à Noël. L’Insee dénombre **4 587 couples sans enfant au foyer** à Chelles, et **8 333 personnes vivant seules**. Une pièce inutilisée n’attire pas les blattes par elle-même : il lui manque les repas. Mais un siphon sec ou une armoire à biscuits oubliée suffit à lui donner un intérêt. Le tour complet prend quelques minutes de plus, il les vaut.',
      '**Et dehors ?** La ville a été traversée par plusieurs rus, aujourd’hui en grande partie busés, rappelle Wikipédia ; celui de Chantereine la borde à l’est. On aimerait y voir l’origine de tous les cafards. Rien ne permet de l’affirmer. Ce que nous pouvons vérifier se trouve sur votre terrain : tampon fendu, évacuation désaffectée, bas de porte abîmé. Ce sont ces détails qui séparent la maison du reste.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Chelles (77500) : la visite commentée, du sous-sol à la cuisine',
    etapes: [
      { t: 'Le plan de la maison, au téléphone', x: 'Combien de niveaux, combien de points d’eau, où est le congélateur ? Vous répondez, vous envoyez une photo, nous annonçons un montant. Un T1 ou un T2 se traite **dès 120 € TTC** ; pour une maison, un devis gratuit est établi ([consulter les tarifs](/tarifs/cafards)).' },
      { t: 'Le tour, pièce après pièce', x: 'Nous ouvrons avec vous chaque pièce équipée d’une arrivée d’eau ou d’un moteur. Une pastille marque les endroits à traiter, une croix ceux que l’on écarte. À la fin, la maison entière tient sur une page.' },
      { t: 'Le traitement, là où il faut', x: '**Gel appât** dans les fentes de la cuisine, **vapeur sèche** sur les joints et les grilles lavables, **insecticide professionnel** en application étroite au sous-sol si la situation l’exige. Les techniciens détiennent le **Certibiocide**. Les chambres sans indice restent telles quelles.' },
      { t: 'Le second regard', x: 'Le devis indique si un contrôle est prévu et à quel moment. On relit alors les pièges de chaque niveau, on ferme les passages, on remplit l’attestation. Votre **garantie d’un an** démarre avec ce document.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Chelles (77500) : cinq pièces, cinq exemples types',
    cas: [
      { t: 'Exemple type, le garage : le congélateur du bas', x: 'On y descend deux fois par semaine, sans allumer la grande lampe. Un soir, trois insectes bruns fuient sous l’appareil. Le compartiment moteur est aspiré puis traité au gel, les cartons autour sont remplacés par des bacs. Un piège au pied de l’escalier vérifie que la cuisine n’est pas touchée.' },
      { t: 'Exemple type, la cave : la grande noire du tuyau', x: 'Une blatte orientale apparaît après chaque lessive. La bonde de sol a perdu sa grille et le siphon est vide. On traite le pourtour, on remet de l’eau, on pose une grille neuve. Si le tuyau est cassé plus loin, un plombier prend la suite.' },
      { t: 'Exemple type, la kitchenette : le retour du train', x: 'Un deux-pièces près de la gare, une locataire absente douze heures par jour. L’insecte vit derrière la plaque, nourri par le grille-pain. Gel le soir même de la visite, plan de travail dégagé, bailleur averti avec le compte rendu. Le voisin de palier accepte deux pièges.' },
      { t: 'Exemple type, la salle de bains : la fuite muette', x: 'Un joint de baignoire laisse passer un filet d’eau. Des blattes germaniques boivent là et mangent à la cuisine, de l’autre côté de la cloison. Tablier déposé, traitement des deux faces du mur, joint à refaire. Sans la réparation, l’endroit resterait attirant.' },
      { t: 'Exemple type, la chambre : le bureau d’un adolescent', x: 'Un ordinateur allumé jour et nuit, des paquets ouverts, un gobelet. L’insecte n’est pas né là, il a trouvé un relais. On débarrasse la nourriture, on place un piège derrière l’unité centrale et l’on traite la cuisine, qui reste le vrai point de départ.' },
    ],
  },
  quiPaie: {
    titre: 'Votre maison, votre appartement, votre location à Chelles : à qui de financer la lutte contre les cafards ?',
    paras: [
      '**Vous êtes chez vous.** C’est la situation de **12 714 ménages** à Chelles, soit 55,7 % (Insee, 2023). En maison individuelle, l’occupant propriétaire choisit la date, la méthode et règle le traitement. C’est aussi l’occasion de décider des petits travaux qui vont avec : grille de sol, bas de porte, joint de baignoire. Nous vous disons lesquels aident vraiment le traitement, sans vous pousser à tout refaire.',
      '**Vous êtes en copropriété.** Votre appartement relève de vous, les gaines, caves et locaux à déchets du **syndic**. Écrivez-lui dès que des insectes apparaissent hors de chez vous, et proposez que les occupants des étages voisins posent des pièges la même semaine. Les dépenses de désinsectisation des parties communes entrent dans la liste des charges récupérables publiée par service-public.fr.',
      '**Vous louez.** La loi du 6 juillet 1989, dans son article 6, demande au bailleur un logement **exempt de toute infestation d’espèces nuisibles et parasites**. **9 705 ménages** chellois sont concernés. Envoyez un courrier daté avec photos, en indiquant les pièces et en demandant un traitement. Sans réponse, tournez-vous vers l’**ADIL** pour un conseil gratuit, ou vers le **conciliateur de justice**, qui facilite un accord sans rendre de décision ([guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Faut-il traiter toute la maison quand on a des cafards à Chelles ?', a: 'Non. Nous visitons toutes les pièces équipées d’eau ou d’appareils, mais nous ne traitons que celles où des indices existent. Une chambre sans trace reçoit au plus un piège. Un traitement concentré est aussi plus simple à surveiller.' },
    { q: 'Quel est le prix d’un traitement anti-cafards pour un pavillon des Coudreaux ?', a: 'Il est fixé par un **devis gratuit**, selon les niveaux et les points d’eau concernés. Le tarif de départ de **120 € TTC** s’applique à un T1 ou un T2. Une photo du sous-sol et une de la cuisine suffisent en général pour vous répondre ([page tarifs cafards](/tarifs/cafards)).' },
    { q: 'Pourquoi trouve-t-on des cafards dans le garage alors que la cuisine est propre ?', a: 'Parce qu’un garage peut offrir la même chose qu’une cuisine : le moteur tiède d’un congélateur, un sac de croquettes, un point d’eau. Regardez sous l’appareil et derrière les cartons. Le ménage de la cuisine n’a aucun effet sur une colonie installée un étage plus bas.' },
    { q: 'Un congélateur de sous-sol peut-il vraiment abriter des cafards ?', a: 'Oui, dans la partie moteur, qui reste tiède, et non parmi les aliments congelés. Débrancher l’appareil ne règle rien et vous ferait perdre son contenu. Tirez-le doucement, éclairez la grille arrière et photographiez ce que vous voyez. Nous traitons ce compartiment avec des techniques adaptées à un appareil électrique.' },
    { q: 'Les anciens rus busés de Chelles expliquent-ils les cafards dans les sous-sols ?', a: 'Rien ne l’établit. La blatte orientale apprécie les caves, les égouts et les canalisations, mais sa présence se comprend maison par maison. Nous cherchons un défaut concret : siphon sec, tampon ouvert, tuyau abandonné. C’est lui que l’on peut réparer.' },
    { q: 'Je vis près du canal ou de la Marne : dois-je traiter chaque année par précaution ?', a: 'Non. Un traitement sans insecte n’a pas d’intérêt. Contrôlez plutôt deux points une fois par saison : l’eau dans les siphons du rez-de-chaussée et l’état du bas des portes. Un piège daté dans la pièce la plus basse vous préviendra si la situation change.' },
    { q: 'Mes parents habitent leur maison de Chelles depuis trente ans et ne voient plus les insectes : comment vérifier ?', a: 'Faites le tour avec eux, sans rien jeter. Une lampe sous l’évier, une derrière le réfrigérateur, une au pied de la chaudière. Prenez des photos des grains noirs ou des insectes. Nous pouvons venir en votre présence et déplacer nous-mêmes les objets lourds.' },
    { q: 'La salle de bains de l’étage ne sert plus : est-ce un risque ?', a: 'Oui, si son siphon s’assèche, car il ne ferme plus la canalisation. Faites couler l’eau une minute tous les mois dans le lavabo, la douche et la baignoire. Lisez aussi notre article sur les [cafards de salle de bain et de canalisations](/blog/cafards-salle-de-bain-canalisations).' },
    { q: 'J’ai un appartement près de la gare de Chelles-Gournay, qui dois-je prévenir en premier ?', a: 'Votre bailleur si vous êtes locataire, le syndic si vous êtes copropriétaire et que des insectes circulent dans l’immeuble. Faites-le par écrit, puis parlez-en aux occupants des logements qui touchent votre cuisine. Quelques pièges posés le même soir en diront plus qu’une réunion.' },
    { q: 'Le marché ou les commerces de l’avenue de la Résistance sont-ils en cause ?', a: 'Nous ne disposons d’aucune donnée qui le montre. Un insecte peut arriver avec n’importe quel emballage, d’où qu’il vienne. Videz vos sacs dès l’entrée, ne gardez pas de cageot au sous-sol et rincez les bouteilles consignées avant de les stocker.' },
    { q: 'Mon chien mange au garage : comment protéger sa gamelle pendant le traitement ?', a: 'Installez son coin repas dans une autre pièce le temps indiqué par le technicien. Les croquettes passent dans un seau à couvercle, ce qui retire aussi une source de nourriture aux blattes. Le gel est posé dans des interstices que l’animal ne peut pas atteindre, et nous vous les montrons.' },
    { q: 'Un cafard dans une chambre veut-il dire qu’il y en a partout ?', a: 'Non. Il peut s’agir d’un insecte égaré, d’un passage le long d’une cloison ou d’un relais autour d’un goûter oublié. Contrôlez la cuisine et la salle d’eau les plus proches. Notre article [cafard dans la chambre](/blog/cafard-dans-la-chambre) aide à faire la différence.' },
    { q: 'Puis-je poser un fumigène au sous-sol en attendant ?', a: 'Nous vous le déconseillons. Le produit chasse les insectes vers d’autres vides, parfois vers l’étage, et peut contaminer les endroits où l’appât devait être posé. Un sous-sol peut aussi abriter une chaudière ou un chauffe-eau, incompatibles avec certains de ces produits. Voir [les limites du fumigène anti-cafard](/blog/fumigene-anti-cafard).' },
    { q: 'Combien de temps dure le tour complet d’une maison ?', a: 'Il dépend du nombre de niveaux, de l’encombrement et de ce que l’on découvre. Nous vous donnons une estimation avec le devis. Vous pouvez raccourcir la visite en dégageant l’accès au moteur du congélateur, au dessous de l’évier et aux grilles d’évacuation.' },
    { q: 'Le froid du garage en hiver peut-il tuer les cafards ?', a: 'N’y comptez pas. En dessous de **15 °C**, les jeunes blattes germaniques cessent de devenir adultes, selon l’université Rutgers, mais un moteur ou une chaudière réchauffe leur cachette. L’hiver ralentit parfois la colonie, il ne la supprime pas. Au printemps, tout recommencerait.' },
    { q: 'Je prépare la vente de ma maison à Chelles : dois-je traiter avant les visites ?', a: 'Oui, si vous avez vu des blattes. Un logement traité, avec attestation et passages refermés, se présente plus sereinement qu’une cuisine où l’on espère que rien ne bouge. Pour ce que vous devez déclarer à l’acheteur, posez la question à votre notaire.' },
    { q: 'Une personne asthmatique vit chez nous : que faut-il prévoir ?', a: 'Signalez-le avant la visite. Les blattes produisent des allergènes qui peuvent aggraver un asthme ; il est donc utile d’agir tôt et de nettoyer les débris au chiffon humide. Côté traitement, nous donnons la priorité à l’appât et à la vapeur, et nous précisons les pièces à éviter.' },
    { q: 'Pouvez-vous venir en urgence à Chelles un dimanche ?', a: 'Oui, nous travaillons le dimanche au tarif de la semaine. Appelez le **07 68 07 72 19** et indiquez ce qui rend la situation urgente : nourrisson, personne malade, repas de famille, commerce ouvert le lendemain. Nous vous donnons alors le premier passage possible.' },
    { q: 'Vous déplacez-vous aussi à Champs-sur-Marne, Gagny ou Vaires-sur-Marne ?', a: 'Oui. [Champs-sur-Marne](/cafards/champs-sur-marne), limitrophe au sud, possède sa propre page. Pour Gagny et Montfermeil, consultez [cafards en Seine-Saint-Denis](/cafards/seine-saint-denis) ; pour Vaires-sur-Marne, Brou-sur-Chantereine, Courtry ou Le Pin, la page [cafards en Seine-et-Marne](/cafards/seine-et-marne).' },
    { q: 'Que me conseillez-vous de garder chez moi après le traitement ?', a: 'Un piège par niveau, daté au feutre, et l’attestation dans le classeur de la maison. Ajoutez une photo de chaque passage rebouché. Si vous refaites la cuisine dans quelques années, l’artisan saura où passent les tuyaux et ce qu’il doit refermer.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_CHELLES,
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
      titre: 'Cafards à Chelles (77500) : sept portes à ouvrir avant de conclure',
      points: [
        '**La porte du garage** : éclairez dessous et derrière le congélateur.',
        '**La trappe de la cave** : cherchez les grands insectes noirs près des évacuations.',
        '**Le caisson de l’évier** : grains sombres, étuis bruns, humidité.',
        '**La salle d’eau oubliée** : remettez de l’eau dans le siphon.',
        '**La porte du voisin** : une photo montrée poliment fait avancer l’enquête.',
        '**Le budget** : dès 120 € TTC en T1 ou T2, devis gratuit pour une maison ([tarifs](/tarifs/cafards)).',
        '**Notre numéro** : 07 68 07 72 19, sept jours sur sept, garantie d’un an.',
      ],
    },
    barometre: 'L’Insee mesure l’ancienneté des habitants, la taille et l’âge des logements. Il ne recense pas les blattes, et personne ne publie à notre connaissance de comptage pour Chelles. Les données sur les insectes viennent d’universités et d’encyclopédies ; pour suivre leur croissance, lisez [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Envie de voir une vraie inspection plutôt qu’un dessin ? Les photos de chantier présentées plus bas proviennent de nos propres interventions en Île-de-France. Le déroulé technique, produit par produit, est décrit dans notre [service cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'À chaque pièce son arme : les méthodes contre les cafards dans un logement de Chelles',
      intro: 'Une maison réunit des lieux très différents sous un même toit. Employer partout le même produit serait commode et peu efficace. Voici ce que nous choisissons, en montant l’escalier.',
      items: [
        { t: 'Au sous-sol, l’insecticide en bande étroite', x: 'Réservé aux professionnels, il s’applique au ras du mur et autour des évacuations lorsque des blattes orientales sont installées. La pièce reste fermée jusqu’au moment indiqué, animaux compris.' },
        { t: 'Au garage, l’appât près du moteur', x: 'Le gel se place sur le châssis du congélateur, à l’abri de la poussière, et non sur le sol où il sécherait. Les sacs de nourriture sont enfermés d’abord, sinon l’appât a de la concurrence.' },
        { t: 'À la cuisine, plusieurs petits points', x: 'Mieux vaut vingt gouttes bien réparties qu’une grosse. L’UC IPM juge les appâts plus performants que les pulvérisations et recommande de patienter au moins sept jours avant de juger leur effet.' },
        { t: 'Dans la salle d’eau, la vapeur puis le joint', x: 'La chaleur sèche atteint les rainures du carrelage et le bord du receveur. On répare ensuite, quand la surface est sèche. Une fuite laissée en place annulerait le bénéfice du traitement.' },
        { t: 'Dans les chambres, le piège et rien d’autre', x: 'Sauf découverte d’un refuge, aucun insecticide n’y est utile. Un capteur collant derrière un meuble confirme que l’étage est épargné. Le vinaigre ou le marc de café n’y changeront rien ([remèdes maison : le tri](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Confier les cafards de votre maison de Chelles à Allo Nuisible IDF : ce qui change',
      items: [
        { t: 'Un œil neuf sur un lieu familier', x: 'Nous voyons la grille manquante que vous enjambez depuis dix ans, et nous vous le disons avec le sourire.' },
        { t: 'Une page par logement', x: 'Le plan sommaire indique les pièces traitées, écartées ou à surveiller. Toute la famille peut s’y référer.' },
        { t: 'Un traitement mesuré', x: 'Le produit va aux insectes, pas aux mètres carrés. Une grande maison n’implique pas une grande quantité d’insecticide.' },
        { t: 'Des bras pour les objets lourds', x: 'Congélateur, machine à laver, étagère de bocaux : nous les déplaçons avec votre accord et les remettons en place.' },
        { t: 'Des applicateurs qualifiés', x: 'Le **Certibiocide** est la condition pour employer les produits professionnels. Nos techniciens l’ont.' },
        { t: 'Un tarif identique en soirée', x: 'Vous travaillez à Paris et rentrez par le train ? Un rendez-vous tardif ne modifie pas le devis.' },
      ],
    },
    attente: {
      titre: 'Avant la visite de votre logement chellois : préparer le terrain sans alerter les cafards',
      faire: [
        'Dégager **un passage** jusqu’au congélateur et à la chaudière.',
        'Noter, **niveau par niveau**, ce que vous avez vu et quand.',
        'Fermer les sacs de **croquettes et de graines** dans un seau à couvercle.',
        'Verser un verre d’eau dans chaque **siphon** peu utilisé.',
        'Retrouver la **clé de la cave** et du local technique.',
      ],
      eviter: [
        'Vider le **sous-sol** dans le salon.',
        'Passer le **nettoyeur haute pression** sur les traces.',
        'Boucher une **grille d’aération** avec du ruban adhésif.',
        'Répandre des **poudres** le long des plinthes.',
        'Laisser la **lumière du garage** allumée toute la nuit pour les faire partir.',
      ],
      note: 'La maison reste habitable pendant la préparation du traitement. Un seul principe : tout ce qui bouge le moins possible nous renseigne le mieux, alors photographiez avant de ranger.',
    },
    tarifsIntro: 'Une kitchenette près de la gare et une maison de cinq pièces au Mont Chalâts n’appellent pas le même devis. Nous comptons les zones à traiter, pas les mètres carrés du salon. Le document est gratuit, détaillé niveau par niveau, et vous permet de choisir ce que vous ferez vous-même, comme un joint ou une grille.',
    garantie: {
      titre: 'Une année de garantie dans votre maison ou votre appartement de Chelles, cafards compris',
      paras: [
        'La garantie s’attache aux pièces traitées et dure **douze mois**. Si une blatte s’y montre de nouveau, photographiez-la et dites-nous à quel niveau. Nous comparons avec le plan de la première visite avant de revenir. Cette comparaison évite de recommencer le tour depuis le début.',
        'Vous nous aiderez en signalant les changements : congélateur remplacé, chambre transformée en studio, extension, fuite sur une évacuation. Une maison bouge sans arrêt, même quand ses habitants restent. Un piège sur chaque niveau, relevé avec le compteur d’eau, est une assurance qui ne coûte presque rien.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, hôtels, Ehpad de Chelles : faire le tour des locaux avant que les cafards ne le fassent',
      intro: 'Un établissement a lui aussi son sous-sol, sa réserve et sa pièce que l’on ferme à clé. Le règlement européen 852/2004 demande aux métiers de bouche des procédures de lutte contre les nuisibles, pièce par pièce si besoin.',
      items: [
        { t: 'Restaurants et boulangeries', x: 'Tour du sous-sol au comptoir : cave à boissons, laboratoire, plonge, local poubelles. Les pièges numérotés suivent le même trajet à chaque relevé ([établir un plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtels et résidence de tourisme', x: 'L’Insee compte **3 hôtels et 155 chambres** à Chelles, plus une résidence de tourisme de 156 places. Offices, laveries et coins cuisine se contrôlent par roulement.' },
        { t: 'Boutiques et stands alimentaires', x: 'Réserve, arrière du meuble froid, stockage des cartons : un passage avant l’ouverture, sans gêner la clientèle.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'La salle de pause vaut la cuisine d’un appartement. Nous convenons d’une personne de liaison et d’horaires qui respectent les repas et les soins.' },
      ],
    },
    prevention: {
      titre: 'Le tour du dimanche : cinq arrêts pour garder une maison de Chelles sans cafards',
      items: [
        { t: 'Arrêt 1, le congélateur', x: 'Un coup d’aspirateur sur la grille du moteur, un regard dessous. La poussière chaude est un nid tout préparé.' },
        { t: 'Arrêt 2, les réserves', x: 'Bocaux et boîtes hermétiques plutôt que sacs pincés. Les graines pour oiseaux comptent comme des provisions.' },
        { t: 'Arrêt 3, les évacuations', x: 'Un litre d’eau dans la bonde de sol et dans la douche d’amis. L’odeur d’égout est un signal : le siphon ne joue plus son rôle.' },
        { t: 'Arrêt 4, le placard sous évier', x: 'On touche le fond avec un mouchoir en papier. Humide ? Le joint est à changer avant la fin de la semaine.' },
        { t: 'Arrêt 5, le seuil', x: 'Un balai de porte usé laisse entrer l’air et les insectes. Son remplacement est à la portée de tout bricoleur.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Chelles (77500) : ils ont quitté le sous-sol, que faire ce soir ?',
      paras: [
        'Des insectes à la cave inquiètent ; des insectes sur le plan de travail obligent à agir. Fermez la porte entre les deux, glissez un linge au bas, mettez les aliments au réfrigérateur et lavez la surface où vous cuisinez. N’utilisez aucun aérosol : vous risqueriez de les envoyer dans une troisième pièce.',
        'Composez ensuite le **07 68 07 72 19**, y compris le week-end. L’**exterminateur** traite d’abord la cuisine et le passage qu’ils ont emprunté, puis remonte jusqu’au foyer d’origine. Dans une telle **urgence**, si une personne âgée ou un nourrisson vit dans la maison, dites-le dès le premier mot : cela change l’ordre de nos visites.',
      ],
    },
    mairieNote: 'La ville de Chelles s’occupe de l’espace public, pas de votre sous-sol. Chez vous, la décision vous appartient ; en location, elle passe par le **bailleur**, et par le **syndic** pour les caves ou les gaines d’un immeuble. Un logement voisin manifestement insalubre peut, lui, être signalé aux services municipaux, avec des faits et des dates.',
  },
}

export default fiche
