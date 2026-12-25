// Mites à Levallois-Perret (25/12/2026). Angle : la commune la plus dense de France, petites cuisines, « chez moi ou chez le voisin ? ».
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/levallois-perret.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92044', 'Levallois-Perret')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vous avez tout jeté, tout nettoyé, et un papillon se pose encore sur le frigo. À Levallois-Perret, où les cuisines se touchent d’un immeuble à l’autre, la question revient à chaque appel : les mites viennent-elles de chez moi ou d’à côté ? Nous répondons par une enquête, puis par un traitement à la bonne adresse.',
  societe: {
    titre: 'Société de désinsectisation à Levallois-Perret (92300) : des mites dans la ville la plus dense de France',
    paras: [
      'Levallois réunit **68 092 habitants** sur **2,42 km²** : aucune commune de France n’est plus dense. Les façades se suivent sans interruption, les rues font une dizaine de mètres de large, les cuisines donnent sur la même cour. Une **mite alimentaire** qui sort par une fenêtre entrouverte n’a que quelques battements d’ailes à faire pour trouver un autre garde-manger. C’est ce voisinage que notre **société de désinsectisation** prend en compte avant de sortir le moindre appareil.',
      'Accuser le voisin est tentant, et c’est parfois une erreur. Avant de sonner à sa porte, il faut savoir où regarder. Une infestation née chez vous laisse des **fils de soie** dans un paquet ; une infestation venue d’ailleurs ne montre que des adultes, près d’une ouverture. La distinction prend quelques minutes à un œil entraîné et change tout le traitement.',
      'La **mite des vêtements**, elle, voyage peu. Si vos pulls sont troués, la source est dans vos placards, sous votre lit ou dans votre cave. Nos techniciens **Certibiocide**, basés à **Saint-Maurice**, traitent les deux espèces en semaine comme le week-end. Quand les insectes de la cuisine marchent au lieu de voler, il s’agit d’autre chose : voyez par exemple [les fourmis à Levallois-Perret](/fourmis/levallois-perret).',
    ],
  },
  chiffres: [
    { valeur: '28 187', texte: 'habitants au km² à Levallois-Perret : ici, le garde-manger du voisin est parfois plus proche que votre propre chambre.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire au moment où elle quitte la nourriture pour partir sur les murs.', source: WIKI_PLODIA },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion : un paquet sain le lundi peut contenir des larves la semaine d’après.', source: WIKI_EN_PLODIA },
    { valeur: '≈ 20 °C', texte: 'le seuil de température qui permet au papillon de sortir de son cocon. Une cuisine sans fenêtre l’atteint toute l’année.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Levallois-Perret : lire l’immeuble avant d’ouvrir le placard',
    intro: 'La ville tient dans un carré, mais son bâti a changé d’époque plusieurs fois. Selon l’immeuble, les mites ne disposent ni des mêmes passages ni des mêmes abris. Voici comment nous adaptons la recherche.',
    zones: [
      {
        nom: 'Le damier du centre et ses cours',
        texte: 'Des rues à angle droit, des immeubles en façade, des **courettes** où s’ouvrent toutes les cuisines : le centre est le terrain idéal des mites qui changent d’étage. En été, dix fenêtres ouvertes sur une même cour suffisent à brouiller les pistes. Nous posons un piège près de la fenêtre et un autre dans le placard, puis nous comparons. Si le premier capture et pas le second, le foyer est dehors, et le traitement de votre seule cuisine serait de l’argent perdu.',
        photo: photoVille('levallois-perret', 'rue-danton.jpg', 'Immeubles alignés en façade de la rue Danton à Levallois-Perret', 'La **rue Danton** : derrière ces façades continues, des cuisines sur cour où une mite passe d’une fenêtre à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Danton_-_Levallois-Perret_(FR92)_-_2023-07-06_-_2.jpg'),
      },
      {
        nom: 'Le quartier de l’Europe et la place Pompidou',
        texte: 'Les anciennes usines du bord de Seine ont été remplacées par des ensembles contemporains autour de la **place Georges-Pompidou**. Cuisines équipées, meubles suspendus, colonnes de four : dans ces logements, la larve trouve un abri entre la caisse du meuble et le mur, là où l’éponge ne passe jamais. Nous dévissons la plinthe du bas, nous contrôlons l’arrière des tiroirs et les **perçages d’étagère**, un par un, avant de passer à la vapeur.',
        photo: photoVille('levallois-perret', 'place-pompidou.jpg', 'La place Georges-Pompidou à Levallois-Perret et ses immeubles récents', 'La **place Georges-Pompidou** : dans une cuisine équipée récente, les cocons de mites se logent derrière les meubles suspendus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Georges_Pompidou_-_Levallois-Perret_(FR92)_-_2023-07-06_-_1.jpg'),
      },
      {
        nom: 'Front-de-Seine, Collange et Front de Villiers',
        texte: 'Près du fleuve, la nappe affleure et les **caves** sont humides. Les habitants les utilisent peu pour les textiles, et ils ont raison. En contrepartie, tout remonte dans l’appartement : valises sous le lit, couettes au-dessus de l’armoire, tapis debout derrière une porte. Ces empilements serrés gardent la chaleur et ne bougent pas de l’année, deux conditions qui profitent à la **mite des vêtements**. Nous les défaisons avec vous, couche par couche.',
        photo: photoVille('levallois-perret', 'petit-bras-seine.jpg', 'Le petit bras de la Seine à Levallois-Perret, berges arborées', 'Le **petit bras de la Seine** : quand la cave est trop humide, les lainages s’entassent dans la chambre, et les mites avec.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Petit_Bras_Fleuve_Seine_-_Levallois-Perret_(FR92)_-_2023-07-08_-_1.jpg'),
      },
      {
        nom: 'L’île de la Jatte et la Planchette',
        texte: 'Au nord de l’**île de la Jatte** comme autour du parc de la **Planchette**, un peu de verdure entre en ville, et avec elle les mangeoires de balcon. Les graines de tournesol et le mélange pour mésanges se gardent au sec, donc dans la cuisine. L’université du Kentucky les range parmi les produits à surveiller, au même titre que la nourriture pour chiens et chats. Un seau à couvercle étanche, posé dehors, supprime ce foyer sans priver les oiseaux.',
        photo: photoVille('levallois-perret', 'ile-de-la-jatte.jpg', 'Berges et arbres de l’île de la Jatte côté Levallois-Perret', 'L’**île de la Jatte** côté Levallois : le sac de graines pour mésanges est un foyer de mites que l’on oublie de vérifier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Jatte_Levallois_Perret_1.jpg'),
      },
      {
        nom: 'Front de Paris et Eiffel, vers le 17e',
        texte: 'De l’ancien **octroi** de la rue Baudin aux abords du périphérique, bureaux, commerces et petites surfaces se mélangent. Dans un deux-pièces, le même placard accueille les pâtes, l’aspirateur et le manteau d’hiver : on peut alors avoir **les deux mites à la fois**, chacune sur son étagère. Le technicien les traite séparément, l’une par les denrées et les fentes, l’autre par les textiles et le sol du placard.',
        photo: photoVille('levallois-perret', 'ancien-octroi-rue-baudin.jpg', 'Le bâtiment de l’ancien octroi rue Baudin à Levallois-Perret', 'L’ancien **octroi de la rue Baudin** : dans les petites surfaces voisines, provisions et manteaux partagent parfois le même placard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Octroi_Levallois_Perret_Rue_Baudin_-_Levallois-Perret_(FR92)_-_2023-11-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Levallois-Perret : le portrait des deux suspectes',
    intro: 'Une photo nette de l’aile vaut mieux qu’une longue description. Posez un verre sur l’insecte, glissez une feuille dessous, prenez le cliché et envoyez-le par WhatsApp : la réponse ne vous coûte rien.',
    items: [
      {
        nom: 'Suspecte n° 1 : la mite de cuisine',
        texte: 'Son signalement : ailes repliées en toit, **gris perle** devant, **rouge cuivré** derrière. Son horaire : la soirée, quand on allume. Son erreur : elle revient se poser au-dessus du paquet où elle est née. Cherchez dans un rayon d’un mètre. Si vous ne trouvez rien, élargissez aux autres pièces avant de regarder vers la cour.',
        photo: { ...PH_PYRALE, legende: 'La **mite de cuisine** au repos : le contraste entre l’avant et l’arrière de l’aile la trahit.' },
      },
      {
        nom: 'La même, tombée derrière un meuble',
        texte: 'Tirez le réfrigérateur et la cuisinière : des adultes desséchés s’accumulent dans la poussière. Même abîmés, ils gardent une **aile à deux tons**. Leur présence près d’une grille ou d’une fenêtre, sans aucune soie dans vos denrées, plaide pour une arrivée extérieure. Contre une plinthe de cuisine, elle plaide pour un foyer chez vous.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : l’endroit où on la ramasse aide à savoir d’où elle vient.' },
      },
      {
        nom: 'Suspecte n° 2 : la mite de placard',
        texte: 'Couleur **sable doré**, sans tache ni bande, taille d’un grain de riz. Elle marche plus qu’elle ne vole et disparaît dans la première couture. Ses larves, elles, restent sur place et grossissent entre deux pulls. Une seule aperçue sur la moquette de la chambre mérite de sortir tout ce qui se trouve sous le lit.',
        photo: { ...PH_TINEOLA, legende: 'La **mite de placard**, couleur sable : si vous la croisez dans la chambre, regardez sous le lit.' },
      },
      {
        nom: 'La preuve matérielle',
        texte: 'Un lainage troué, un feutre aminci, une manche dont le poil a disparu : le dégât est signé si l’on y trouve **soie et crottes**. Dépliez le vêtement devant une fenêtre, à contre-jour. Les attaques se concentrent aux emplacements qui ont touché la peau. Un accroc isolé, propre, sans dépôt, vient plutôt d’un bouton ou d’une griffe de chat.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine attaquée** : fibres coupées et dépôts sombres, la signature des larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Chez moi ou chez le voisin ? Comment naît une infestation de mites à Levallois',
    paras: [
      'Prenons l’hypothèse la plus simple : le foyer est **chez vous**. Une petite cuisine oblige à empiler, et ce qui est derrière n’est plus vu. Le fond de couscous, la chapelure de l’an dernier, les noix du calendrier de l’Avent forment une réserve que l’on croit vide. La mite n’a besoin que d’une cuillerée. Elle préfère d’ailleurs les moutures grossières, semoule ou flocons, aux farines très fines.',
      'Seconde hypothèse : le foyer est **à côté**. Un logement vide depuis des mois avec des placards garnis, un local de gardien où l’on stocke du pain, une réserve de commerce au rez-de-chaussée. Les adultes en sortent par la porte palière, la gaine ou la cour. Ils ne survivent que s’ils trouvent un endroit où pondre : des provisions en bocaux ferment la porte à une seconde génération, même quand on n’a aucune prise sur la première.',
      'Entre les deux se glisse le cas des **arrivées récentes**. À Levallois, on emménage dans du déjà meublé, on sous-loue, on vit en colocation. Le placard passe de main en main avec ses recoins. Une larve qui a filé son cocon dans la charnière attend que la pièce soit assez chaude, puis elle sort alors que l’ancien occupant est parti depuis longtemps. Un coup d’aspirateur dans chaque trou d’étagère, le jour de l’état des lieux, évite cette surprise.',
      'Pour les textiles, la densité joue autrement : elle prive de rangement. On garde tout dans une chambre de dix mètres carrés, et l’on ne vide jamais une penderie en entier. Or la **mite des vêtements** met parfois **deux ans** à boucler son cycle. Une saison sans trou ne prouve donc rien. Le grand déballage annuel, pénible mais efficace, reste le seul moyen de voir ce qui se passe au fond.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Levallois-Perret (92300) : l’enquête, puis l’action',
    etapes: [
      { t: 'Questions et photos', x: 'À quel étage êtes-vous, quelle fenêtre donne sur cour, depuis quand, dans quelle pièce ? Avec une image, ces réponses orientent déjà vers une espèce et une provenance. Le tarif suit : **120 € TTC au minimum** pour une pièce, devis gratuit au-delà ([ce que comprend le prix](/tarifs/mites)).' },
      { t: 'Recherche chez vous, puis autour', x: 'Placards, dessus de meubles, dos des appareils, angles du plafond. Si rien ne sort, nous examinons grilles, gaines et palier. Nous vous disons clairement où se situe la source, y compris quand elle n’est pas dans votre appartement.' },
      { t: 'Traitement du foyer trouvé', x: 'Denrées infestées évacuées en sac fermé, cocons **aspirés**, meubles et tapis passés à la **vapeur sèche**, lainages lavés ou soumis au **froid**. Si les larves se sont dispersées dans la structure, un **insecticide** de professionnel est déposé dans les fentes, à l’écart de tout ce qui se mange, se porte ou se couche.' },
      { t: 'Suivi sur le palier', x: 'Les **pièges à phéromones** restent en place chez vous et, avec leur accord, chez les voisins les plus proches. Ils disent où il reste des mâles. Une attestation est remise au gestionnaire si l’immeuble est concerné, et la garantie d’un an commence.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Levallois-Perret (92300) : cinq enquêtes types',
    cas: [
      { t: 'La cuisine irréprochable du troisième étage', x: 'Tout est dans du verre, rien au plafond, et des adultes chaque soir d’été. Dans ce scénario, les captures se font à la fenêtre sur cour. Nous le démontrons avec deux pièges, nous remettons une attestation pour le gestionnaire et nous évitons au client un traitement inutile de ses meubles.' },
      { t: 'La colocation et ses quatre étagères', x: 'Chacun son étage, chacun ses paquets, personne responsable de l’ensemble. Le foyer est dans la nourriture que tout le monde croit appartenir à un autre. Un tri commun, un soir où tous sont là, puis le traitement du meuble vide : c’est la condition pour ne pas recommencer un mois après.' },
      { t: 'Le placard mixte de l’entrée', x: 'Croquettes en bas, manteaux au milieu, bonnets en haut. Deux papillons différents en sortent. Nous séparons les deux problèmes, sac de croquettes d’un côté, lainages de l’autre, puis nous traitons le fond, les angles et la tringle. Le conseil final est gratuit : ne plus mélanger.' },
      { t: 'Le lit coffre plein à craquer', x: 'Sous le matelas, trois couettes et les pulls de ski. Des trous apparaissent sur tous les vêtements d’une même épaisseur. Nous vidons le coffre, aspirons ses angles, passons la vapeur sur le tissu du sommier si celui-ci l’accepte. Le linge revient propre, en housses séparées.' },
      { t: 'Le salon de thé au pied de l’immeuble', x: 'Des papillons dans la vitrine à gâteaux, une clientèle qui s’en aperçoit. Le sac de poudre d’amande est en cause. Nous venons après la fermeture, nous isolons les lots, le traitement porte sur les fentes du laboratoire et nous vérifions que l’appartement du dessus n’a rien reçu.' },
    ],
  },
  quiPaie: {
    titre: 'Mites venues du voisin à Levallois-Perret : qui prend en charge le traitement ?',
    paras: [
      'Si l’enquête montre un foyer dans vos placards, la note vous revient, comme pour l’entretien courant du logement. Entre **colocataires**, le partage se règle entre vous : le bail ne distingue pas l’étagère de l’un de celle de l’autre.',
      'Si la source est dans un **autre appartement**, commencez par une conversation, le constat à la main. Un voisin ignore en général qu’il héberge des mites. En cas de refus, le bailleur commun ou le syndic peut lui écrire. Le logement vacant relève de son propriétaire. Et un local collectif infesté, réserve ou couloir, se traite aux frais de la copropriété, dépense qui entre dans les charges récupérables.',
      'Si les insectes étaient là **avant votre arrivée**, le droit est de votre côté : un bailleur doit délivrer un logement sans infestation de nuisibles (loi du 6 juillet 1989, article 6), et la décence s’apprécie aussi sur ce point d’après service-public.fr. Notre [guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie) donne la marche à suivre et les preuves à réunir.',
    ],
  },
  faq: [
    { q: 'Comment savoir si les mites viennent de l’appartement voisin ?', a: 'Regardez l’endroit où elles apparaissent. Près d’un placard, avec des fils dans un paquet : c’est chez vous. Près d’une fenêtre, d’une grille ou de la porte, sans aucune larve dans vos denrées : l’origine est probablement extérieure. Deux pièges placés à ces deux endroits départagent les hypothèses avant tout traitement.' },
    { q: 'Quel est le tarif d’une désinsectisation contre les mites à Levallois-Perret ?', a: 'Le minimum est de **120 € TTC**, pour une seule pièce. Au-delà, nous établissons un devis sans frais, par exemple pour un appartement entier, plusieurs logements d’un même palier ou un commerce. Voir [les prix par situation](/tarifs/mites).' },
    { q: 'Ma cuisine donne sur une cour intérieure : dois-je garder la fenêtre fermée ?', a: 'Pas en permanence. Une moustiquaire bien ajustée est plus supportable et arrête les adultes. Fermez surtout le soir, lumière allumée. Et gardez vos provisions sous verre : une mite qui entre et ne trouve rien où pondre ne fonde pas de famille.' },
    { q: 'Le syndic levalloisien peut-il faire traiter tout l’immeuble ?', a: 'Il peut commander le traitement des parties communes et inviter chaque occupant à faire vérifier sa cuisine. Il ne peut pas entrer chez les gens sans leur accord. Un constat écrit, avec les étages touchés, l’aide à convaincre. Nous pouvons grouper les visites sur une même journée.' },
    { q: 'Je suis en colocation à Levallois : par où commencer ?', a: 'Par une réunion devant le placard. Chacun reprend ses paquets, les ouvre et décide. Ce que personne ne réclame part à la poubelle extérieure. Ensuite seulement, on nettoie les étagères. Si des larves sont déjà au plafond, le tri ne suffira pas et il faut nous contacter.' },
    { q: 'Ma cave de Front-de-Seine est humide, où ranger mes lainages ?', a: 'Dans l’appartement, mais propres et en housses étanches, avec une étiquette. Évitez la pile compacte : trois housses plates se contrôlent mieux qu’un gros sac. Un lainage humide redescendu à la cave prendrait la moisissure en plus des mites.' },
    { q: 'Les mites passent-elles par la ventilation ?', a: 'Un papillon adulte peut suivre un conduit ou une gaine mal fermée. C’est un chemin secondaire, bien après les fenêtres et les portes, mais il existe. Ne bouchez jamais une bouche d’aération : posez une grille fine compatible, et parlez-en au gestionnaire.' },
    { q: 'J’ai repris un appartement vide à Levallois et des papillons en sortent : est-ce possible ?', a: 'Oui. Une larve a pu filer son cocon dans une charnière ou un trou d’étagère avant le départ de l’occupant. Les adultes éclosent avec la chaleur revenue. Signalez-le par écrit au bailleur, puis faites traiter la cuisine avant de remplir les meubles.' },
    { q: 'Est-ce qu’une petite cuisine se traite plus facilement ?', a: 'Plus vite, oui. Il y a moins de meubles, donc moins de fentes. En revanche, les cachettes sont serrées, et il faut sortir les appareils encastrés que l’on peut déplacer. Prévoyez une table ou un plan dégagé pour y poser le contenu des placards.' },
    { q: 'Quels aliments faut-il ouvrir en premier ?', a: 'Commencez par ce qui est grossier, gras ou sucré : semoule, flocons, noix, amandes, chocolat, fruits secs, nourriture pour animaux. Passez ensuite au riz, aux légumes secs, au thé, au café et aux épices. Une décoration en fleurs séchées ou en épis compte aussi comme un aliment.' },
    { q: 'Pourquoi les papillons reviennent-ils un mois après mon grand ménage ?', a: 'Parce que le cycle peut être bouclé en moins d’un mois quand il fait chaud. Des œufs ou des cocons ont échappé à l’éponge, et la génération suivante est sortie. Il faut retirer la nourriture infestée, aspirer les recoins, puis surveiller plusieurs semaines sans relâcher.' },
    { q: 'Les bombes insecticides règlent-elles un problème de mites ?', a: 'Non. Elles tuent les adultes qui volent et laissent intactes les larves dans les paquets ou les plis d’un vêtement. Dans une cuisine de quelques mètres carrés, elles déposent surtout du produit là où l’on prépare les repas. La source reste, le problème aussi.' },
    { q: 'Un piège acheté dans le commerce peut-il servir ?', a: 'Comme indicateur, à condition de choisir celui de la bonne espèce. Il retient des mâles et ne touche ni aux femelles déjà fécondées, ni aux œufs, ni aux larves. Des captures régulières sont un signal : il est temps de faire chercher le foyer.' },
    { q: 'Mes lentilles contiennent des petits grains percés : est-ce une mite ?', a: 'La mite laisse de la soie et des grumeaux, pas un trou rond bien net. Des grains percés un par un font penser à un petit coléoptère des denrées. Envoyez-nous le cliché d’un grain et d’un insecte, nous vous dirons de quel ravageur il s’agit.' },
    { q: 'La mite des vêtements peut-elle passer d’un appartement à l’autre ?', a: 'C’est rare par ses propres moyens, car elle fuit la lumière et reste près de sa nourriture. Elle voyage plutôt avec les objets : un tapis donné, un sac de vêtements échangé, un canapé récupéré sur le trottoir. Contrôlez tout ce qui entre, avant de le poser dans une chambre.' },
    { q: 'Le sèche-linge détruit-il les larves dans les pulls ?', a: 'La chaleur du tambour en vient à bout, si la laine la supporte, ce qui est loin d’être le cas de toutes. Lisez l’étiquette. Autrement, choisissez le pressing, ou le congélateur en sac étanche pendant quinze jours au moins, à −18 °C ou plus froid.' },
    { q: 'Y a-t-il un danger à vivre avec des mites en attendant ?', a: 'Elles ne piquent pas et aucune maladie ne leur est attribuée. La gêne est ailleurs : nourriture perdue, vêtements abîmés, allergies possibles chez les personnes sensibles à la mite des vêtements. Un traitement prévu dans la semaine vaut mieux qu’une attente de plusieurs mois.' },
    { q: 'Traitez-vous aussi les mites dans les villes voisines ?', a: 'Oui, tout autour : [Clichy](/mites/clichy), [Neuilly-sur-Seine](/mites/neuilly-sur-seine), [Courbevoie](/mites/courbevoie) et [Asnières-sur-Seine](/mites/asnieres-sur-seine) en face, ainsi que [Paris 17e](/mites/paris-17) de l’autre côté du périphérique.' },
    { q: 'Faut-il être présent pendant l’intervention ?', a: 'Votre présence aide au début, pour montrer les lieux et décider de ce que l’on garde. Vous pouvez ensuite nous laisser travailler. Si un produit est appliqué, le technicien vous donne le délai avant de réutiliser la pièce, et le note sur le bon.' },
    { q: 'Quelles informations donner au téléphone ?', a: 'L’étage, le côté rue ou cour, la date du premier papillon et ce que vous avez déjà jeté. Le numéro est le **07 68 07 72 19**, l’envoi de photos se fait sur WhatsApp. Ces quatre détails nous font gagner une bonne partie de l’enquête.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Levallois-Perret', 'densité, rues en damier, quartiers, île de la Jatte'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Levallois-Perret (92300) : le résumé de l’enquête',
      points: [
        '**Soie dans un paquet** : le foyer est chez vous. **Adultes à la fenêtre** : il est peut-être ailleurs.',
        '**Ville très dense** : cours, paliers et gaines relient les cuisines entre elles.',
        '**Bocaux partout** : sans endroit où pondre, une mite de passage ne s’installe pas.',
        '**Lainages troués** : la source est dans votre logement, pas chez le voisin.',
        '**120 € TTC** pour commencer, devis gratuit pour plusieurs pièces ou logements ([prix](/tarifs/mites)).',
        '**Constat écrit** pour le bailleur ou le syndic quand l’immeuble est en cause.',
        '**Appel 7j/7**, urgences comprises, avec une garantie d’un an.',
      ],
    },
    barometre: 'Densité, durée d’éclosion, taille des larves : les valeurs affichées ici sont vérifiables, les liens sont en fin de page. Notre article [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) prolonge l’enquête aliment par aliment.',
    interventionNote: 'L’insecte ne ressemble à aucune des deux suspectes ? Comparez-le avec les autres habitants des placards sur [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Les outils du traitement anti-mites dans un petit logement',
      intro: 'Peu de place, des voisins partout, des meubles encastrés : nous privilégions ce qui agit vite et laisse le moins de traces.',
      items: [
        { t: 'L’aspirateur, pièce maîtresse', x: 'Il atteint les trous d’étagère, le rail des tiroirs, l’espace derrière la hotte. Une minute par recoin, puis le sac sort de l’immeuble. C’est la partie de l’élimination qui retire le plus d’insectes.' },
        { t: 'La vapeur sèche, dans les joints', x: 'Très chaude et peu mouillée, elle nettoie les charnières et les bords de meubles où restent des œufs. Dans une kitchenette, tout le mobilier peut être passé en une séance.' },
        { t: 'Le froid, pour les textiles et les petits sachets', x: 'Un compartiment congélateur suffit pour un bonnet ou un paquet de graines. Quatre jours pour les denrées à −18 °C, deux semaines au moins pour la laine : les deux durées ne se confondent pas.' },
        { t: 'L’insecticide, en dernier et au bon endroit', x: 'Placé derrière une plinthe ou dans un passage de tuyau, il vise les larves dispersées. Le plan de travail n’est jamais concerné, et la pièce est aérée avant d’être réutilisée.' },
        { t: 'Le piège, pour trancher un doute', x: 'À Levallois, il sert d’abord à localiser : chez vous, sur le palier, côté cour. Après le traitement, il change de rôle et vérifie que plus rien ne vole.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux immeubles de Levallois',
      items: [
        { t: 'Une réponse à la bonne question', x: 'Nous disons d’où viennent les mites avant de proposer un traitement, même si cela réduit la facture.' },
        { t: 'Le sens de l’immeuble', x: 'Cour, gaine, local commun, logement vacant : nous raisonnons au-delà de votre porte d’entrée.' },
        { t: 'Des visites regroupées', x: 'Deux ou trois appartements du même escalier peuvent être vus à la suite, chacun avec son compte rendu.' },
        { t: 'Un tarif lisible', x: 'La somme est connue avant la visite, et les soirées ou les dimanches ne coûtent pas plus.' },
        { t: 'Une arrivée sans éclat', x: 'Dans une rue étroite où tout se remarque, un véhicule banalisé peut être demandé.' },
        { t: 'Des papiers en ordre', x: 'Technicien Certibiocide, constat, attestation, garantie d’un an : de quoi répondre à un gestionnaire pointilleux.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Levallois : préserver les indices',
      faire: [
        'Laisser les **cocons du plafond** en place jusqu’à la photo.',
        'Noter si les papillons arrivent côté **cour**, côté **rue** ou côté **placard**.',
        'Interroger **deux voisins** : celui du dessous et celui d’en face.',
        'Fermer chaque denrée ouverte dans une **boîte rigide**.',
        'Dégager l’accès au **dos du réfrigérateur** si c’est possible.',
      ],
      eviter: [
        'Accuser l’appartement d’à côté **sans aucun indice**.',
        'Descendre les paquets infestés dans le **local à poubelles** sans les fermer.',
        'Boucher une **grille d’aération** pour arrêter les papillons.',
        'Mélanger lainages et provisions dans le **même placard**.',
        'Pulvériser un produit **au-dessus du plan de travail**.',
      ],
      note: 'Vous vivez en colocation ou en location et vous ne savez pas à qui parler en premier ? Le guide [nuisibles : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) contient l’ordre des démarches.',
    },
    tarifsIntro: 'Un studio levalloisien relève du tarif d’une pièce. Le devis devient utile quand cuisine et chambre sont touchées ensemble, ou quand plusieurs logements d’un même immeuble veulent un traitement coordonné.',
    garantie: {
      titre: 'Notre garantie quand les mites peuvent revenir par la fenêtre',
      paras: [
        'Dans un immeuble serré, il serait malhonnête de promettre que plus aucun papillon n’entrera. Ce que nous garantissons **un an**, c’est que le foyer traité chez vous ne repart pas. Les pièges permettent de distinguer un visiteur d’une vraie reprise.',
        'Larves dans un placard traité, soie dans un paquet récent : appelez, nous revenons examiner et corriger si besoin. Adulte isolé près d’une fenêtre : envoyez-nous la photo, nous vous conseillons à distance et, si l’immeuble est en cause, nous complétons le constat destiné au syndic.',
      ],
    },
    pros: {
      titre: 'Commerces en pied d’immeuble et bureaux de Levallois-Perret : contenir les mites',
      intro: 'Un commerce infesté contamine les étages, et l’inverse est vrai. Nous traitons les deux côtés de la cloison, à des horaires qui ne gênent ni les clients ni les habitants.',
      items: [
        { t: 'Boulangeries, salons de thé, cafés', x: 'Poudre d’amande, farines complètes, sachets entamés : contrôle de chaque contenant et des plinthes du laboratoire. L’hygiène des denrées, règlement (CE) n° 852/2004, impose de surveiller les nuisibles.' },
        { t: 'Supérettes et animaleries', x: 'Le rayon des croquettes et des graines est le premier à vérifier, avant même celui des farines. Nous plaçons des pièges au-dessus des linéaires et dans la réserve.' },
        { t: 'Bureaux et espaces partagés', x: 'Le tiroir à biscuits de chacun est invisible pour l’entretien. Un message au personnel, un vidage le vendredi, puis notre passage le samedi règlent la question.' },
        { t: 'Gestionnaires d’immeubles', x: 'Plan des étages touchés, passage groupé, rapport unique : vous savez quels logements ont été vus et lesquels restent à convaincre.' },
      ],
    },
    prevention: {
      titre: 'Une petite cuisine sans mites à Levallois-Perret : l’organisation qui tient',
      items: [
        { t: 'Une seule rangée par étagère', x: 'Ce que l’on voit, on le mange. La seconde rangée est celle des oublis, donc celle des mites.' },
        { t: 'Des boîtes qui s’emboîtent', x: 'Carrées, transparentes, à joint : elles prennent moins de place que les paquets et bloquent les larves.' },
        { t: 'Une moustiquaire côté cour', x: 'Elle laisse passer l’air du soir et retient les papillons des autres étages.' },
        { t: 'Un déballage annuel de la penderie', x: 'Un samedi, tout sur le lit : on secoue, on lave, on donne. Le fond du placard voit enfin la lumière.' },
        { t: 'Un mot sur le palier', x: 'Prévenir dès les premiers signes donne aux voisins le temps de vérifier. Dans une ville aussi dense, la prévention est collective.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Levallois-Perret (92300) : quand tout un étage est concerné',
      paras: [
        'Des larves dans le lait en poudre du nourrisson, une vitrine de pâtisserie envahie, un palier entier qui voit voler des papillons : ces situations passent en **urgence** dans notre planning, dimanche et soirées compris, sans rien ajouter au prix.',
        'Un seul numéro, le **07 68 07 72 19**. Votre **exterminateur** vous fait faire trois vérifications au téléphone, puis se déplace. Si plusieurs logements sont touchés, créez une conversation WhatsApp commune : le devis n’en sera que plus juste.',
      ],
    },
    mairieNote: 'Pour un placard privé, inutile d’écrire à la **mairie** de Levallois-Perret. Elle peut être sollicitée, par son service d’hygiène, quand un logement insalubre voisin alimente les insectes et que ni le propriétaire ni le syndic ne réagissent malgré vos courriers.',
  },
}

export default fiche
