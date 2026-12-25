// Mites à Paris 13e (25/12/2026). Angle : les réserves (gros sacs, épicerie, linge de famille) et la hauteur, tours contre maisons basses.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-13.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75113', 'Paris 13e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un grand sac de riz sous l’évier, une couverture de laine en haut de l’armoire : les mites aiment les réserves auxquelles on ne touche plus. Des tours des Olympiades aux maisons de la Butte-aux-Cailles, nous passons vos provisions et vos lainages en revue, puis nous traitons le foyer, et lui seul.',
  societe: {
    titre: 'Mites à Paris 13e (75013) : une société de désinsectisation qui commence par vos réserves',
    paras: [
      'Une mite n’a pas besoin de saleté, elle a besoin de **temps**. Un sac entamé il y a six mois, un plaid jamais déplié, un paquet de graines acheté pour une recette : ce sont des réserves tranquilles, et c’est là que tout commence. Dans le 13e, où les commerces de bouche de l’**avenue de Choisy** côtoient les tours d’habitation, notre premier réflexe est donc de demander ce que vous gardez, où, et depuis quand.',
      'Nous sommes une **société de désinsectisation** basée à **Saint-Maurice**, de l’autre côté de la Seine. Nos techniciens **Certibiocide** interviennent chaque jour de la semaine, le soir et le week-end sans majoration. Ils apportent de quoi aspirer, chauffer, protéger et surveiller, mais ils arrivent surtout avec une méthode : pas de produit avant d’avoir compris d’où sort l’insecte.',
      'Car le mot « mites » recouvre deux histoires. L’une se passe dans les denrées sèches, avec la **pyrale des fruits secs**. L’autre se passe dans la laine, avec **Tineola**, la mite des vêtements. Elles n’ont en commun que d’être de petits papillons. Et si votre visiteur a six pattes rapides et fuit sous le réfrigérateur, c’est la page [cafards à Paris 13e](/cafards/paris-13) qu’il vous faut.',
    ],
  },
  chiffres: [
    { valeur: '50 jours', texte: 'environ pour un cycle typique de mite alimentaire ; il s’étire de 30 à 300 jours selon la chaleur et la nourriture.', source: WIKI_EN_PLODIA },
    { valeur: '181 271', texte: 'habitants dans le 13e, soit plus de 25 000 au km² : des tours, des dalles, et aussi des ruelles de maisons.', source: GEO },
    { valeur: '4 jours', texte: 'au congélateur, à −18 °C, pour assainir un petit sac de graines ou de farine douteux.', source: UKY_612 },
    { valeur: '28 °C', texte: 'la température où les larves de la mite des vêtements se développent le mieux : un dessus d’armoire près d’un radiateur en approche.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Du haut d’une tour au jardinet : les cachettes des mites dans le 13e',
    intro: 'Le 13e réunit des tours, des maisons basses et des immeubles neufs. Le foyer d’une infestation change d’adresse avec le bâtiment, et notre ordre de visite aussi.',
    zones: [
      {
        nom: 'Les Olympiades et les tours d’Italie 13',
        texte: 'Les tours et la dalle issues de l’**opération Italie 13** superposent des cuisines que relient des gaines communes. Une température stable d’un bout à l’autre de l’année convient à la mite alimentaire, dont le papillon sort dès **20 °C environ**. En hauteur, on ne peut pas compter sur l’hiver pour s’en débarrasser. Notre traitement vise d’abord le logement, puis les gaines si les papillons persistent.',
        photo: photoVille('paris-13', 'dalle-des-olympiades.jpg', 'La dalle des Olympiades à Paris 13e, tours, barre à loggias et bacs plantés sur le parvis', 'La **dalle des Olympiades** : dans une tour chauffée, les mites alimentaires peuvent se reproduire en toute saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dalle_Olympiades_-_Paris_XIII_(FR75)_-_2021-06-30_-_1.jpg'),
      },
      {
        nom: 'L’avenue de Choisy et le quartier asiatique',
        texte: 'Entre l’**avenue de Choisy** et l’**avenue d’Ivry** se concentrent restaurants, épiceries et supermarchés. Riz, farines, légumineuses, thé, épices : tout ce qui est sec peut intéresser la mite alimentaire. Un sac de plusieurs kilos est une bonne affaire s’il est transvasé. Laissé ouvert dans son emballage, il offre à une seule ponte des mois de nourriture.',
        photo: photoVille('paris-13', 'choisy.jpg', 'La pelouse, une allée sablée et les tours du 13e arrondissement vues du parc de Choisy', 'Les tours vues du **parc de Choisy** : dans ces immeubles, un grand sac de riz mal refermé peut suffire à lancer une infestation.', 'Karlunun', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_13_Parc_de_Choisy_300_IMG_20221024_1040.jpg'),
      },
      {
        nom: 'La Butte-aux-Cailles et les maisons basses',
        texte: 'Rues pavées, petits immeubles, maisons à jardinet : la **Butte-aux-Cailles** et ses abords ont des combles, des caves, parfois un appentis. Dans une maison, la mite des vêtements a le choix entre un tapis au grenier, un nid vide sous la gouttière et une malle de linge. Nous visitons du haut vers le bas, sans nous arrêter à la chambre où vous avez vu le premier trou.',
        photo: photoVille('paris-13', 'rue-dieulafoy.jpg', 'Les maisons étroites à toits pointus et les jardinets de la rue Dieulafoy à Paris', 'La **rue Dieulafoy** et ses toits pointus : sous des combles, une malle de lainages peut abriter des mites sans que personne ne le voie.', 'Ordifana75', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_13e_-_rue_Dieulafoy_-_vue_nord.jpg'),
      },
      {
        nom: 'Croulebarbe et les Gobelins, pays de la laine',
        texte: 'Le quartier **Croulebarbe** abrite la **manufacture des Gobelins** et le Mobilier national : difficile de trouver meilleur symbole de ce que la mite des vêtements convoite. Chez vous, l’équivalent est modeste, un kilim, une tenture, un fauteuil au point. Ces pièces fixées au mur ou posées sous un meuble ne bougent pas pendant des années. Nous les retournons avec soin, envers compris.',
        photo: photoVille('paris-13', 'gobelins-1926.jpg', 'Dessin de 1926 d’un pavillon à hautes cheminées de la manufacture des Gobelins à Paris', 'La **manufacture des Gobelins** dessinée en 1926 : la laine des tapisseries est exactement ce que recherchent les larves de mites.', 'Ferdinand Boberg', 'CC0', 'https://commons.wikimedia.org/wiki/File:Le_pavillon_Colbert_aux_Gobelins,_1926,_D.4543.jpg'),
      },
      {
        nom: 'Paris Rive Gauche, autour de la Bibliothèque',
        texte: 'Immeubles récents, bureaux, université, restaurants : au bord de la Seine, on pourrait croire le neuf épargné. Il l’est jusqu’au premier carton de déménagement. Une cuisine équipée livrée hier devient un gîte dès qu’un paquet infesté y entre, et ses caissons ajustés cachent parfaitement les cocons. Nous démontons les tasseaux et regardons derrière les socles.',
        photo: photoVille('paris-13', 'jardins-grands-moulins.jpg', 'Les massifs, la pelouse et les immeubles récents autour des jardins des Grands-Moulins à Paris', 'Les immeubles récents près des **jardins des Grands-Moulins** : le neuf n’arrête pas une mite arrivée dans un carton ou un paquet.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Jardins_Abb%C3%A9-Pierre_-_Grands-Moulins,_Paris_Rive_Gauche,_Paris_2016_001.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites du 13e en images : l’adulte, le cadavre, le dégât',
    intro: 'Quatre clichés, deux insectes. Gardez en tête une règle : le papillon prévient, la larve consomme. C’est donc la larve et son garde-manger que l’on cherche à partir de ces indices.',
    items: [
      {
        nom: 'Pyrale des fruits secs, la mite du riz et de la farine',
        texte: 'Ses ailes repliées ressemblent à une cape bicolore : claire en haut, **cuivre rouge** en bas. La femelle pond **de 100 à 300 œufs** au contact d’un aliment sec, et l’éclosion prend de deux jours à deux semaines. Si vous en comptez plusieurs par soirée, ne cherchez pas un paquet entamé hier, cherchez un sac qui dort depuis des mois.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** au repos, la mite que l’on trouve près des réserves de riz et de farine.' },
      },
      {
        nom: 'Un adulte mort dans un caisson',
        texte: 'Sous une étagère ou dans le globe d’une lampe, un papillon sec conserve ses **deux couleurs**. À ses côtés, un voile sur le riz, un amas de grains soudés ou une larve pâle à reflets roses de plus d’un centimètre complètent le diagnostic. Glissez l’insecte dans un petit sachet : il nous évitera une hypothèse de trop.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : ses ailes bicolores restent lisibles, même quand l’insecte est desséché.' },
      },
      {
        nom: 'Tineola, la mite qui évite les lampes',
        texte: 'D’un doré uni, longue de moins d’un centimètre, elle marche dans les plis et s’envole à peine. On la dérange plus qu’on ne la voit. Sa femelle colle **40 à 50 œufs** sur une fibre animale. L’adulte meurt sans avoir mangé ; le cycle entier, lui, peut s’étaler **jusqu’à deux ans**.',
        photo: { ...PH_TINEOLA, legende: '**Tineola bisselliella**, la mite des vêtements : un reflet doré, une fuite vers le pli le plus sombre.' },
      },
      {
        nom: 'Une laine rongée, vue de près',
        texte: 'La surface semble rasée par endroits, puis le trou s’ouvre. Des grains de la teinte du tissu et des **plaques de soie** accompagnent la larve. Sur un tapis, le dégât part du bord caché ; sur un manteau, du col ou d’une couture. L’absence de soie et la présence de petites enveloppes poilues désignent un autre coupable, l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : la larve y a laissé des zones rasées et des grains sombres.' },
      },
    ],
  },
  local: {
    titre: 'Dans le 13e, la mite profite de ce que l’on garde trop longtemps',
    paras: [
      'Prenons une **famille en appartement**. Pour gagner du temps et de l’argent, on peut acheter le riz par sac, la farine par lot, les croquettes en grand format. L’idée est bonne tant que la réserve tourne. Une mite alimentaire arrivée avec un seul paquet a besoin d’à peine **25 jours**, dans les meilleures conditions, pour donner une nouvelle génération. Le sac du fond, lui, peut attendre trois mois.',
      'Regardons ensuite la **hauteur**. En tour, vos fenêtres reçoivent moins de visiteurs venus d’un jardin, mais la chaleur reste constante et les gaines traversent tous les niveaux. La mite alimentaire n’a donc ni saison morte ni frontière franche. Ce n’est pas une fatalité : un logement dont toutes les denrées sont closes n’a rien à offrir à un papillon de passage.',
      'Dans les **maisons de la Butte** et des rues voisines, l’équation s’inverse. La place ne manque pas, et ce sont les textiles qui peuvent s’accumuler : rideaux d’une autre époque, matelas de laine, manteaux d’enfants. Une malle oubliée n’est pas un coffre-fort, c’est un garde-manger sombre. La larve peut y grandir à l’abri des regards, et l’on découvre l’affaire le jour où l’on veut transmettre un châle.',
      'Dernier point, commun à tous : la **date d’apparition trompe**. Voir un papillon aujourd’hui ne signifie pas que tout a commencé hier. Il a fallu un œuf, une larve, un cocon, et sans doute une première génération passée inaperçue. C’est pourquoi nous vous questionnons sur les six derniers mois : un colis, un retour de voyage, un héritage, un placard rempli puis oublié.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Paris 13e (75013) : quatre étapes, réserve après réserve',
    etapes: [
      { t: 'L’inventaire à distance', x: 'Quelques photos sur WhatsApp : l’insecte, le placard ouvert, le textile abîmé. Nous vous demandons ce que vous stockez en quantité et nous fixons le prix, **à partir de 120 € TTC pour une cuisine ou une penderie**, sur devis au-delà ([tarif d’un traitement contre les mites](/tarifs/mites)).' },
      { t: 'La visite des réserves', x: 'Du plus ancien au plus récent : gros sacs, boîtes entamées, provisions pour animaux, bouquets secs. Puis les laines : malles, tentures, dessous de meubles, hauts d’armoires. Chaque foyer trouvé est isolé aussitôt, avant que l’on ne déplace le reste.' },
      { t: 'L’assainissement', x: 'Le meuble vide est **aspiré** jusque dans ses perçages, puis passé à la **vapeur sèche** si le matériau le permet. Les textiles délicats partent au **froid**. Quand des larves ont gagné les plinthes, un **insecticide** en application localisée complète le travail, denrées, vêtements et couchages restant hors de portée.' },
      { t: 'Le retour des provisions', x: 'Rien ne revient en vrac : bocaux, boîtes à joint, housses fermées. Des **pièges à phéromones** restent en place pour compter les mâles éventuels. Si la courbe ne descend pas, la **garantie 1 an** joue et nous repassons si besoin, attestation remise à la fin.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur de mites dans le 13e : cinq situations types, de la tour à la maison',
    cas: [
      { t: 'Le sac de riz qui bouge', x: 'Situation type : on plonge la mesure dans le sac et l’on remonte des grains collés par des fils. Le sac sort du logement, fermé. Mais les larves mûres l’ont peut-être quitté avant lui : nous contrôlons les murs, le plafond et le meuble voisin avant de déclarer la cuisine saine.' },
      { t: 'La tenture héritée', x: 'Imaginons une grande pièce de laine accrochée au salon depuis l’enfance. Un voile de soie apparaît au revers. La décrocher trop vite disperserait œufs et débris. Nous la protégeons d’abord, aspirons les deux faces, puis choisissons entre froid et nettoyage spécialisé selon la fibre et la teinture.' },
      { t: 'La colocation où chacun a son étagère', x: 'Quatre occupants, quatre garde-manger, un seul foyer. Dans ce scénario, accuser l’étagère d’à côté n’avance à rien : toutes se vident le même jour, chaque paquet est ouvert, et l’on s’accorde sur des boîtes fermées. Sans cette règle commune, le traitement serait à refaire.' },
      { t: 'La boutique d’alimentation au pied d’une tour', x: 'Cas imaginé : des papillons apparaissent près des rayons de céréales. Nous commencerions par les palettes et les retours de clients, puis par le dessous des rayonnages. Les lots atteints seraient écartés et notés, les fentes traitées à la fermeture, et un relevé de pièges servirait de suivi.' },
      { t: 'La maison que l’on vide avant une vente', x: 'Malles, manteaux, tapis roulés, provisions anciennes : une succession réunit parfois les deux mites sous le même toit. On trierait pièce par pièce, en sac fermé, pour ne pas ramener l’insecte chez les héritiers. Le traitement vient ensuite, dans des volumes vides, donc plus simples à atteindre.' },
    ],
  },
  quiPaie: {
    titre: 'Tour, maison, logement social : qui prend en charge les mites dans le 13e ?',
    paras: [
      'Un propriétaire occupant règle le traitement de sa maison ou de son appartement, cela va de soi. Un **locataire** règle en général celui d’un foyer apparu dans ses provisions ou ses vêtements, que le bailleur soit un particulier ou un organisme social.',
      'Le **bailleur** redevient concerné lorsque l’infestation existait à la remise des clés. La loi de 1989, en son article 6, exige un logement libre d’espèces nuisibles et de parasites, et le site service-public.fr en fait un critère de décence. Le mieux est d’inscrire vos constats dans l’état des lieux, ou de les envoyer par écrit dès les premiers jours.',
      'Dans une **grande copropriété**, plusieurs logements touchés sur la même colonne justifient de saisir le gestionnaire. Une désinsectisation de parties communes entre dans les charges récupérables. Nous fournissons un compte rendu par logement, qui aide à décider d’une action groupée. Notre article détaille [qui paie quoi en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’achète le riz par grand sac avenue de Choisy : comment éviter les mites ?', a: 'Répartissez-le dès l’arrivée dans plusieurs contenants à joint. Si l’un est touché, les autres sont protégés. Finissez le premier avant d’ouvrir le suivant, et ne reversez jamais du riz neuf sur un fond ancien.' },
    { q: 'Peut-on sauver un gros sac de riz où l’on a vu des larves ?', a: 'Nous le déconseillons. La règle des **quatre jours à −18 °C** vaut pour un petit sac, que le froid traverse vite. Une grande masse protège son centre. Le meilleur traitement est de fermer le sac, de le sortir et de vérifier ce qui l’entourait.' },
    { q: 'J’habite en étage élevé aux Olympiades : par où les mites sont-elles montées ?', a: 'Très probablement par l’ascenseur, avec vos courses. Un paquet déjà porteur d’œufs est l’explication la plus simple. Les gaines et le palier viennent après, si plusieurs logements de la même colonne signalent des papillons.' },
    { q: 'Combien faut-il payer pour éliminer des mites dans le 13e ?', a: 'Pour une pièce, cuisine ou penderie, comptez **120 € TTC au départ**. Une maison de plusieurs niveaux, un appartement entier ou un commerce se chiffre sur devis gratuit, après vos photos ([nos tarifs](/tarifs/mites)).' },
    { q: 'Ma maison près de la Butte-aux-Cailles a des combles : faut-il les inspecter ?', a: 'Oui, si des lainages y sont rangés ou si des oiseaux y ont niché. Nous montons voir quand l’accès est praticable. Une chambre traitée sous un grenier infesté resterait exposée.' },
    { q: 'J’ai un tapis de laine et une tapisserie : comment les surveiller ?', a: 'Regardez l’envers et les bords, là où la lumière n’arrive jamais. Des fils de soie, des grains colorés ou une zone rasée doivent alerter. Un passage d’aspirateur sur les deux faces, à chaque saison, dérange déjà les larves.' },
    { q: 'Mon logement près de la Bibliothèque est neuf : comment peut-il avoir des mites ?', a: 'Le bâtiment n’y est pour rien. Une denrée, un plaid ou un carton suffit à les introduire. Dans une cuisine équipée récente, les cocons se logent derrière les caissons et dans les perçages prévus pour les étagères.' },
    { q: 'Je suis étudiant à Tolbiac et je pars l’été : que faire de mes provisions ?', a: 'Ne laissez aucun paquet entamé derrière vous. Consommez, donnez ce qui est sain et fermé, et placez le reste en boîte étanche. Un logement chaud et vide pendant deux mois laisse le temps à une génération entière de se former.' },
    { q: 'Notre restaurant du 13e doit-il tenir un suivi contre les mites ?', a: 'Le règlement (CE) n° 852/2004 demande de maîtriser les organismes nuisibles dans les locaux où l’on manipule des denrées. Un relevé de pièges et nos comptes rendus en apportent la preuve. Tout se cale en dehors du service ([espace professionnels](/professionnels)).' },
    { q: 'Quelle différence entre une mite alimentaire et un charançon ?', a: 'La mite est un **papillon** dont la larve tisse de la soie. Le charançon est un petit coléoptère brun qui marche dans le grain et ne vole pas autour des lampes. Une photo du paquet permet de trancher.' },
    { q: 'Les mites aiment-elles aussi le thé et les épices ?', a: 'Oui, la pyrale des fruits secs s’y développe, comme dans le cacao, le café, les légumineuses et les pâtes. Ces petits contenants passent inaperçus dans un tri rapide : ouvrez-les un à un, à la lumière du jour.' },
    { q: 'Mes manteaux sont troués mais je n’ai vu aucun papillon : est-ce possible ?', a: 'C’est même classique avec Tineola, qui fuit la lumière. La larve mange en silence, protégée par son fourreau. Cherchez au col, sous les revers et dans les coutures plutôt que dans l’air de la chambre.' },
    { q: 'Un vêtement synthétique peut-il être mangé par les mites ?', a: 'La larve cherche des matières d’origine animale : laine, soie, fourrure, plumes, feutre, cuir. Un trou dans un polyester s’explique autrement, un accroc ou une brûlure par exemple. Sur un mélange laine et synthétique, la laine reste exposée.' },
    { q: 'Faut-il jeter les pulls touchés par les larves ?', a: 'Pas forcément. Un lavage à chaud, un nettoyage à sec ou un séjour au froid arrête l’attaque, et une petite réparation peut suffire ensuite. Nous vous disons quand une pièce est trop entamée pour valoir l’effort.' },
    { q: 'Peut-on utiliser de vieilles boules à mites retrouvées dans une malle ?', a: 'Non. Les anciennes boules au paradichlorobenzène sont interdites comme biocide dans l’Union européenne depuis 2008. Elles ne règlent pas une infestation et leur vapeur n’a rien à faire dans une chambre. Laissez la malle fermée et parlez-en au technicien.' },
    { q: 'La vapeur sèche abîme-t-elle les meubles de cuisine ?', a: 'Pas sur un support qui la tolère, et nous testons avant. Certains revêtements collés réagissent mal : dans ce cas, l’aspiration et un traitement des fentes prennent sa place. Le choix du traitement vous est expliqué sur place.' },
    { q: 'Combien de semaines surveiller après le traitement ?', a: 'Tenez compte du cycle, une cinquantaine de jours en moyenne pour la mite alimentaire. Laissez donc les pièges au moins deux mois. Pour la mite des vêtements, bien plus lente, gardez un œil sur les lainages pendant toute l’année de garantie.' },
    { q: 'Un tout-petit a mangé des céréales avec des larves : est-ce inquiétant ?', a: 'La mite alimentaire ne transmet pas de maladie connue. Retirez le paquet et observez. Au moindre symptôme, ou si l’enfant est allergique, appelez un médecin ou un pharmacien, seuls compétents pour vous répondre.' },
    { q: 'Quelles communes voisines du 13e couvrez-vous contre les mites ?', a: 'Au-delà du périphérique : [Gentilly](/mites/gentilly), [Le Kremlin-Bicêtre](/mites/le-kremlin-bicetre) et [Ivry-sur-Seine](/mites/ivry-sur-seine). Dans Paris : [le 5e](/mites/paris-5), [le 14e](/mites/paris-14) et, sur l’autre rive, [le 12e](/mites/paris-12). La méthode est la même partout ([service mites](/services/mites)).' },
    { q: 'Quels renseignements donner pour recevoir un devis contre les mites ?', a: 'Tour, maison ou local, nombre de pièces, ce que vous avez vu et ce que vous stockez en quantité. Une photo vaut un long récit. Envoyez le tout par WhatsApp ou appelez le **07 68 07 72 19** : le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('13e arrondissement de Paris', 'quartiers, Italie 13, Olympiades, Gobelins, Paris Rive Gauche, communes limitrophes'),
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
      titre: 'Paris 13e (75013), se débarrasser des mites : la fiche mémo',
      points: [
        '**Le suspect numéro un** : la réserve la plus ancienne, pas le paquet d’hier.',
        '**Grand format** : à répartir en boîtes à joint dès le retour du magasin.',
        '**Textiles immobiles** : tapis, tentures et malles passent avant les habits du quotidien.',
        '**Pas de trêve hivernale** dans un logement chauffé autour de 20 °C.',
        '**Coût** : 120 € TTC au départ pour une pièce, devis gratuit pour le reste ([tout savoir](/tarifs/mites)).',
        '**Traitement mesuré** : aspiration, chaleur, froid, puis produit dans les fentes si nécessaire.',
        '**Suivi** : pièges de contrôle, garantie 1 an, réponse aux urgences 7j/7.',
      ],
    },
    barometre: 'Cycle, ponte, seuils de température : rien n’est estimé à vue de nez, chaque valeur a sa référence plus bas. Pour préparer votre tri, voyez notre guide sur [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine), et pour vos lainages celui sur [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Coléoptère, papillon, larve ? Avant de vider toute la cuisine, passez par notre outil [identifier un nuisible](/identifier-nuisible) : le tri n’est pas le même selon la réponse.',
    methodes: {
      titre: 'Quel traitement contre les mites selon ce que vous stockez ?',
      intro: 'Grain, bois, laine, tapisserie : nous raisonnons par matière à protéger. Voici ce que chaque outil fait bien, et là où il s’arrête.',
      items: [
        { t: 'Les denrées : examen et mise à l’écart', x: 'Aucun produit ne touche un aliment. On garde ce qui est sain, on congèle un petit paquet incertain, on élimine le reste. Cette étape réduit la population d’un coup, bien avant l’appareil le plus puissant.' },
        { t: 'Les meubles : aspiration puis chaleur', x: 'L’aspirateur extrait cocons et débris de soie, la vapeur sèche atteint ce qui reste collé. Dans un caisson, un soin patient apporté aux perçages vaut mieux qu’un grand nettoyage de façade.' },
        { t: 'Les textiles précieux : le froid', x: 'Deux semaines au moins entre −18 et −20 °C, sous emballage étanche : ce protocole vient du monde des musées et des demeures historiques. Il convient à une fourrure, une soie ou une broderie.' },
        { t: 'Les tapis : les deux faces', x: 'Une larve qui se tient sous la trame ne craint pas un aspirateur passé dessus. Nous traitons l’envers, le sol et la plinthe, dans cet ordre, avant de reposer la pièce.' },
        { t: 'Le bâti : le produit, au plus juste', x: 'Quand l’insecte a gagné un joint, une plinthe ou l’arrière d’un meuble scellé, un insecticide réservé aux professionnels est déposé là, et nulle part ailleurs. Les pièges à phéromones disent ensuite si l’on a visé juste.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de nous appeler contre les mites dans le 13e',
      items: [
        { t: 'Nous lisons un placard', x: 'Dates, poussière, paquets oubliés : l’ordre des choses raconte où l’infestation a débuté.' },
        { t: 'Nous respectons vos provisions', x: 'Tout jeter est facile. Séparer le sain du douteux prend plus de temps et vous coûte moins.' },
        { t: 'Nous savons manipuler la laine', x: 'Un tapis ancien se roule, se protège et se traite autrement qu’une étagère. Nous vous prévenons avant chaque geste.' },
        { t: 'Nous travaillons en tour comme en maison', x: 'Gardien, badge, ascenseur ou escalier raide : dites-le au téléphone, nous venons équipés.' },
        { t: 'Nous ne changeons pas de tarif le soir', x: 'Le prix du traitement est celui du devis, dimanche et jours fériés compris.' },
        { t: 'Nous laissons un dossier', x: 'Compte rendu, conseils de stockage, attestation, garantie d’un an, et une voiture sans marquage si vous le souhaitez.' },
      ],
    },
    attente: {
      titre: 'Mites dans le 13e : préparer le passage sans déplacer le problème',
      faire: [
        'Photographier l’**intérieur du sac** ou de la boîte suspecte.',
        'Fermer chaque denrée douteuse dans **son propre sac**, bien noué.',
        'Laisser les **tapis et tentures** en place jusqu’à notre arrivée.',
        'Retrouver la **date d’achat** des plus gros paquets.',
        'Avertir le **gardien** si plusieurs étages parlent de papillons.',
      ],
      eviter: [
        'Mélanger un reste de riz ancien avec un **sac neuf**.',
        'Pulvériser quoi que ce soit sur une **literie** ou un vêtement.',
        'Confier un manteau atteint à un **proche** sans l’avoir lavé.',
        'Ouvrir une malle infestée au milieu du **salon**.',
        'Croire l’affaire close parce qu’**aucun papillon** n’a volé depuis trois jours.',
      ],
      note: 'Vous trouvez des larves velues ou de petites peaux brunes ? Comparez avec notre article consacré à [l’anthrène et à son traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix dépend du volume à inspecter plus que de l’étage. Une cuisine avec dix bocaux et une réserve de restaurant ne demandent pas le même temps : dites-nous ce que vous stockez, nous chiffrons avant de venir.',
    garantie: {
      titre: 'Paris 13e : ce que couvre la garantie d’un an contre les mites',
      paras: [
        'La garantie part du jour du traitement et dure **douze mois**. Elle couvre le retour des mites dans les pièces que nous avons traitées : nouvelle larve, captures qui repartent, trou frais dans un lainage nettoyé. Vous nous écrivez, nous regardons vos photos, puis nous repassons si besoin.',
        'Elle repose sur un accord simple. De notre côté, une recherche sérieuse et un compte rendu clair. Du vôtre, des provisions sous couvercle et des textiles propres avant rangement. Un nouveau sac infesté, rapporté du magasin et laissé ouvert, relancerait une histoire différente : mieux vaut nous le montrer tout de suite.',
      ],
    },
    pros: {
      titre: 'Commerces de bouche, bureaux, hôtels du 13e : le traitement des mites côté pro',
      intro: 'Des épiceries de l’avenue de Choisy aux immeubles de bureaux de la rive de Seine, les besoins varient. Le point commun : agir avant que le client ne voie voler quelque chose.',
      items: [
        { t: 'Supermarchés et grossistes', x: 'Rotation des palettes, retours, casse sous les rayonnages : nous dressons la carte des points sensibles et convenons d’un rythme de contrôle, sur devis.' },
        { t: 'Restaurants et traiteurs', x: 'Riz, farines, épices et fruits secs se vérifient au même moment que les fentes de la réserve. Un compte rendu daté rejoint votre dossier d’hygiène.' },
        { t: 'Résidences et foyers', x: 'Cuisines partagées et casiers individuels demandent une visite coordonnée, annoncée aux occupants, logement par logement.' },
        { t: 'Hôtels, théâtres et cinémas', x: 'Moquettes, sièges et rideaux contiennent parfois de la laine. Nous traitons entre deux occupations, avec une méthode adaptée au textile.' },
      ],
    },
    prevention: {
      titre: 'Mites : cinq règles de stockage pour les logements du 13e',
      items: [
        { t: 'Diviser les grands formats', x: 'Trois boîtes d’un tiers valent mieux qu’un sac plein : une attaque ne perd jamais tout le lot.' },
        { t: 'Faire tourner', x: 'Le nouveau derrière, l’ancien devant. Une réserve qui avance ne laisse pas à une ponte le temps d’aboutir.' },
        { t: 'Vider avant de remplir', x: 'On finit un bocal, on le lave, on le sèche, puis on le remplit. Un fond de vieille farine peut contaminer un kilo neuf.' },
        { t: 'Réveiller les textiles qui dorment', x: 'Déplier, secouer dehors, aspirer, laver si l’étiquette le permet, et refermer dans une housse étanche.' },
        { t: 'Oublier les décorations comestibles', x: 'Épis, graines et bouquets secs font joli, mais ils nourrissent aussi des larves. Placez-les sous surveillance ou passez-vous-en.' },
      ],
    },
    urgence: {
      titre: 'Mites et urgence à Paris 13e (75013) : quand faut-il appeler sans attendre ?',
      paras: [
        'Trois cas justifient une **urgence** : des larves qui se dispersent sur les murs, un stock alimentaire professionnel touché, un textile de valeur en train d’être mangé. Pour le reste, quelques jours ne changent pas le résultat, à condition d’isoler ce qui est atteint.',
        'Notre **exterminateur** répond tous les jours au **07 68 07 72 19**, tôt le matin comme en soirée. Il vous guide au téléphone, vous donne un prix et organise l’élimination des mites, sans supplément le week-end.',
      ],
    },
    mairieNote: 'La **mairie du 13e**, place d’Italie, n’intervient pas pour des mites dans un appartement. Votre premier contact reste le **bailleur**, le **gardien** ou le **syndic**, selon l’origine du foyer. Un local commun encombré ou un logement insalubre peut en revanche être signalé aux services de la Ville.',
  },
}

export default fiche
