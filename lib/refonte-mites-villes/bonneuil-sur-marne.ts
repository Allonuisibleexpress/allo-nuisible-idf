// Mites à Bonneuil-sur-Marne (25/12/2026). Angle : tenir ses placards comme un entrepôt (réception, emplacement, rotation, quarantaine, inventaire), dans la ville du port.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bonneuil-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94011', 'Bonneuil-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un entrepôt bien tenu sait ce qui entre, où c’est rangé et ce qui doit sortir en premier. Un placard, rarement. À Bonneuil-sur-Marne, la ville du port, nous appliquons cette rigueur aux mites : retrouver le lot atteint, l’isoler, traiter l’emplacement, puis remettre en rayon ce qui est sain.',
  societe: {
    titre: 'Société de désinsectisation à Bonneuil-sur-Marne (94380) : vos placards sont un petit entrepôt',
    paras: [
      'Bonneuil-sur-Marne vit à côté de la **deuxième plateforme multimodale d’Île-de-France** : deux darses, des voies ferrées, des marchandises qui arrivent, attendent et repartent. À une autre échelle, une cuisine fonctionne pareil. Un paquet de semoule est livré, stocké, entamé, oublié derrière un autre. C’est à l’étape de l’oubli que la **mite alimentaire** prend place, et c’est par là que notre **société de désinsectisation** commence son enquête.',
      'La penderie est le second entrepôt du logement, avec des séjours bien plus longs. Un manteau de laine peut y rester immobile de longs mois, un bonnet de feutre y passer des années. La **mite des vêtements** ne s’intéresse qu’à ce stock dormant : les pièces portées régulièrement sont rarement atteintes (université du Kentucky). Deux insectes, deux réserves, deux traitements : nous ne mélangeons pas les dossiers.',
      'La commune réunit **18 270 habitants** sur **5,49 km²** (Insee) et les appartements y formaient **79,5 % des logements** en 2018 (Wikipédia). Nos techniciens **Certibiocide** partent de **Saint-Maurice** et se déplacent 7 jours sur 7. Si les bêtes de votre cuisine filent sous le réfrigérateur au lieu de s’envoler, lisez plutôt [cafards à Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne) ; si vos lainages sont troués sans la moindre trace de soie, voyez [anthrènes à Bonneuil-sur-Marne](/anthrenes/bonneuil-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '79,5 %', texte: 'des logements de Bonneuil-sur-Marne étaient des appartements en 2018 : le stock de nourriture y tient dans quelques placards, rarement dans un cellier.', source: wiki('Bonneuil-sur-Marne', 'logement, quartiers') },
    { valeur: '18 270', texte: 'habitants sur 5,49 km², soit 3 328 par km² : une ville compacte, où l’on vit au-dessus, au-dessous et à côté des réserves des autres.', source: GEO },
    { valeur: '50 jours', texte: 'c’est la durée typique d’un cycle de mite alimentaire, avec des écarts de 30 à 300 jours : un paquet oublié un trimestre a eu le temps de produire une génération.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, déposés sur la matière même que les larves vont manger.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Bonneuil-sur-Marne : cinq secteurs, cinq façons de stocker',
    intro: 'Le **Vieux-Bonneuil**, **République**, la **place des Libertés**, les cités **Verdun-Saint-Exupéry** et **Fabien**, plus la zone du **port** : la place disponible n’est pas la même partout. Or la place décide de l’endroit où l’on pose ce qui ne sert pas, donc de l’endroit où nous cherchons.',
    zones: [
      {
        nom: 'Le port, ses darses et ses bâtiments d’activité',
        texte: 'Entre la ville et la Marne, le port aligne des quais, des voies et des **entrepôts**. Si votre société y garde des denrées sèches, des aliments pour animaux ou des textiles en laine, une mite n’est pas un détail : un carton atteint peut en côtoyer cent autres. Nous délimitons d’abord la zone (allée, travée, palette), nous séparons ce qui est suspect de ce qui ne l’est pas, puis nous traitons les fentes du bâtiment et posons des **pièges à phéromones** pour lire la suite. Le tout **sur devis**, à l’horaire qui gêne le moins l’exploitation.',
        photo: photoVille('bonneuil-sur-marne', 'darse-nord.jpg', 'Le bassin de la darse nord du port de Bonneuil-sur-Marne et ses quais', 'La **darse nord** : dans un bâtiment de stockage, un seul lot de denrées infesté impose de contrôler ses voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Darse_Nord_Port_Bonneuil_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
      {
        nom: 'La cité Fabien, l’appartement en hauteur',
        texte: 'Dans une **tour**, tout ce que l’on possède tient à l’étage. La réserve de riz peut se trouver au-dessus du réfrigérateur, la valise de lainages au-dessus de l’armoire : deux perchoirs que l’on n’examine jamais depuis le sol. La larve de mite alimentaire, elle, monte d’instinct vers l’angle du mur et du plafond pour filer son cocon. Le technicien travaille donc à l’escabeau : dessus des meubles hauts, coffrages, joints du plafond, avant même d’ouvrir les tiroirs.',
        photo: photoVille('bonneuil-sur-marne', 'cite-fabien-rue-jacques-brel.jpg', 'Les tours de la cité Fabien au bout de la rue Jacques-Brel à Bonneuil-sur-Marne', 'Les tours de la **cité Fabien** : en appartement, le dessus des meubles hauts est le premier endroit à inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Jacques_Brel_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
      {
        nom: 'Verdun-Saint-Exupéry, la cité jaune et ses caves',
        texte: 'La « **cité jaune** » ajoute au logement une pièce que l’on visite peu : la **cave**. Un tapis de laine peut y descendre « pour quelque temps » et ne jamais en remonter. Les larves de la mite des vêtements apprécient justement l’ombre, le calme et la laine que personne ne secoue. Avant de conclure que la penderie est seule en cause, nous vous demandons la liste de ce qui se trouve en bas ; si une source y est découverte, elle se traite avec l’appartement, lors du même passage.',
        photo: photoVille('bonneuil-sur-marne', 'cite-jaune-rue-maconnes.jpg', 'Immeubles de la cité jaune, rue Maçonnes, à Bonneuil-sur-Marne', 'La **rue Maçonnes**, dans la cité jaune : un tapis de laine descendu à la cave reste un stock à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Ma%C3%A7onnes_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
      {
        nom: 'Le Vieux-Bonneuil, autour du château du Rancy',
        texte: 'Près du **château du Rancy** et de sa ferme en pierre, le vieux bourg garde des maisons à cave et à soupirail, avec ce que cela suppose de recoins. Sous une toiture ancienne, un **nid d’oiseau** déserté apporte des plumes, dont les larves de la mite des vêtements se nourrissent. Quand des lainages sont percés dans une chambre du haut et que la penderie paraît saine, nous levons les yeux : trappe, combles, dessous de tuiles, dans la limite des accès possibles.',
        photo: photoVille('bonneuil-sur-marne', 'ferme-rancy.jpg', 'Les bâtiments de pierre de la ferme du Rancy à Bonneuil-sur-Marne', 'La **ferme du Rancy**, dans le vieux bourg : sous un toit ancien, un nid abandonné peut nourrir des mites.', 'Julien PAISLEY', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_du_Rancy.jpg'),
      },
      {
        nom: 'République, place des Libertés et les rues de pavillons',
        texte: 'Ici se côtoient des immeubles et des **maisons** avec jardin, donc un garage ou un abri. Ces annexes peuvent servir de second magasin : graines pour les oiseaux, croquettes achetées en grand sac, coussins de plumes de la terrasse. Le papillon, lui, se fait voir sous la lampe de la cuisine, à l’autre bout de la maison. Trier les étagères sans ouvrir le garage revient à contrôler la vitrine en oubliant la réserve. Nous commençons par vos sacs ouverts, où qu’ils soient.',
        photo: photoVille('bonneuil-sur-marne', 'maisons-rue-anatole-france.jpg', 'Maisons à pignons et toits de tuiles rue Anatole-France à Bonneuil-sur-Marne', 'La **rue Anatole-France** : dans une maison, le garage est une réserve à inspecter au même titre que la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_16-18-20_Rue_Anatole_France_-_Bonneuil-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites de Bonneuil-sur-Marne : quatre fiches produit',
    intro: 'Un magasinier lit l’étiquette avant de déplacer un colis. Faites de même : couleur des ailes, lieu de la découverte, matière attaquée. Trois informations suffisent dans bien des cas, et une photo envoyée sur WhatsApp règle les autres.',
    items: [
      {
        nom: 'Réserve sèche : la mite alimentaire vivante',
        texte: 'Les spécialistes l’appellent **pyrale des fruits secs**. Regardez l’aile fermée : une moitié **gris clair** du côté de la tête, une moitié **cuivrée** vers l’arrière, comme deux tissus cousus ensemble. Ce papillon désigne un produit sec, à trouver dans le logement ou chez un voisin. S’il s’agit d’une femelle, elle peut laisser **100 à 300 œufs** dans vos réserves.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vivante : deux teintes sur une même aile, le repère le plus sûr.' },
      },
      {
        nom: 'Lot périmé : la mite alimentaire morte',
        texte: 'Un petit corps sec au fond d’un tiroir dit deux choses : l’insecte est sans doute né ici, et cela ne date pas forcément d’hier. Cherchez autour une chenille **blanchâtre ou rosée** de 12 à 14 mm, des grains agglutinés par un voile de soie, un emballage piqué. Plus vous comptez d’insectes, plus l’infestation est ancienne, note l’université du Kentucky. Ne balayez pas avant d’avoir pris la photo.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire** desséchée : même morte, elle désigne l’étagère où il faut chercher.' },
      },
      {
        nom: 'Réserve textile : la mite des vêtements',
        texte: 'Elle est petite, **7 à 10 mm**, uniformément **dorée**, et détale vers l’ombre dès que l’on écarte les cintres. Vous ne la verrez guère tourner autour d’un plafonnier. L’adulte n’avale rien : il assure la ponte, puis disparaît. La larve, **blanc crème**, qui peut atteindre environ 1,3 cm, fait seule les trous, dans la laine, la soie, la fourrure, le feutre, les plumes ou le cuir.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : un cintre écarté la fait fuir vers le fond du placard.' },
      },
      {
        nom: 'Marchandise abîmée : le tissu mangé',
        texte: 'Le constat se fait à la lumière, vêtement retourné. Trous aux bords irréguliers, surface comme tondue, grains de la couleur de la fibre, fourreaux ou plaques de **soie** : la mite des vêtements est passée. Visez les **cols, les revers et les coutures**, imprégnés de transpiration. De petites peaux velues et aucune soie orientent au contraire vers l’anthrène, un autre mangeur de laine.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : fibres manquantes et grains sombres, à photographier avant tout lavage.' },
      },
    ],
  },
  local: {
    titre: 'Du sac de courses au placard : les quatre failles qu’une mite exploite à Bonneuil',
    paras: [
      '**La réception.** Personne n’ouvre ses paquets en rentrant du magasin. Une farine, un mélange de noix ou une boîte de croquettes peut pourtant contenir des œufs avant l’achat, invisibles à travers le carton. Un coup d’œil aux angles de l’emballage, un transvasement immédiat dans un **bocal à joint**, et le paquet douteux ne contamine plus que lui-même. C’est le contrôle d’entrée, le moins coûteux de tous.',
      '**L’emplacement.** Une denrée sèche rangée contre le four ou au-dessus d’un radiateur reçoit de la chaleur en continu. Or la mite alimentaire ne devient papillon qu’à partir d’environ **20 °C** (Wikipédia), et dans une cuisine chauffée elle se multiplie en plein hiver. Les larves de la mite des vêtements, elles, se plaisent autour de **28 °C**. Déplacer la farine d’une étagère ne tue rien, mais cela évite d’offrir une couveuse.',
      '**La rotation.** Dans un petit appartement, le neuf se pose devant et l’ancien recule. Au bout de quelques mois, le fond du placard devient une archive : fin de semoule, épices d’un plat unique, tisane d’une autre époque. La penderie connaît le même tassement, avec l’écharpe tombée derrière les chaussures ou le chapeau que l’on n’ose pas donner. Ces **stocks morts** sont ceux qui hébergent les larves.',
      '**Le voisinage.** Dans un immeuble, chaque ménage tient sa réserve et ignore celle d’à côté. Une mite alimentaire passe par une fenêtre, une porte palière, une gaine. Si vos denrées sont closes, contrôlées, et que des papillons continuent d’arriver, le lot fautif peut être derrière la cloison. Il devient alors utile d’en parler au gardien ou au **bailleur** : deux logements examinés ensemble coûtent moins d’efforts que deux traitements décalés.',
    ],
  },
  intervention: {
    titre: 'Notre traitement contre les mites à Bonneuil-sur-Marne (94380), de l’inventaire à la remise en rayon',
    etapes: [
      { t: 'La fiche d’entrée', x: 'Un cliché de l’insecte ou du dégât, votre quartier, le nombre de pièces, ce que vous avez déjà jeté. Avec cela, nous nommons l’espèce et chiffrons : **dès 120 € TTC** pour une cuisine ou une penderie, sur devis gratuit au-delà ([ce que comprend le tarif mites](/tarifs/mites)).' },
      { t: 'L’inventaire contradictoire', x: 'Le technicien ouvre avec vous chaque emplacement : placards, dessus de meubles, tiroirs, cave ou garage pour les denrées ; cintres, housses, dessous de tapis, fauteuils pour les textiles. Chaque article reçoit une destination : garder, laver, mettre au froid, jeter.' },
      { t: 'La mise en état des lieux', x: 'Les fentes, charnières et trous de fixation sont **aspirés** pour enlever cocons et œufs. Vient ensuite la **vapeur sèche** sur les surfaces qui l’acceptent. Si les larves sont dispersées, un **insecticide professionnel** est appliqué dans les fissures et derrière les plinthes, à l’écart de la nourriture, du linge et de la literie.' },
      { t: 'La remise en service', x: 'Une fois le délai respecté, les denrées saines reviennent en bocaux et les lainages propres en housses closes. Un ou plusieurs **pièges à phéromones** servent de témoins. Nous laissons une attestation à qui en a besoin et la **garantie 1 an** prend effet.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bonneuil-sur-Marne (94380) : cinq dossiers imaginés pour comprendre',
    cas: [
      { t: 'Le lot de promotion', x: 'Imaginons plusieurs paquets de farine achetés ensemble, l’un entamé, les autres empilés. Des fils apparaissent dans le premier. Tout le lot devient suspect, même fermé : le papier ne protège pas. Nous ouvrons, comparons, écartons ce qui doit l’être, puis nous traitons le caisson et ses charnières.' },
      { t: 'La tour où deux paliers se plaignent', x: 'Situation type : deux voisins de la même colonne voient voler des mites alimentaires. Chacun soupçonne l’autre. Une inspection des deux cuisines, avec un piège témoin dans chacune, montre où les captures se concentrent. Le foyer reçoit le traitement, l’autre logement reste sous surveillance.' },
      { t: 'Le tapis remonté de la cave', x: 'Une pièce de laine est déroulée au salon après un long séjour en bas. Quelques jours plus tard, un papillon doré file sous le canapé. Dans ce scénario, nous isolons le tapis, aspirons ses deux faces, décidons entre vapeur sèche et froid selon la fibre, puis contrôlons les plinthes de la pièce.' },
      { t: 'La commande de textiles stockée au travail', x: 'Supposons une petite entreprise qui garde des vêtements professionnels en laine ou des chapeaux de feutre. Un carton du bas présente des trous. Nous mettons la pile à l’écart, vérifions les cartons voisins et traitons le local, sans pulvériser la marchandise. Un compte rendu accompagne le devis.' },
      { t: 'Le grand sac de croquettes au garage', x: 'La cuisine est irréprochable et les papillons persistent. Dans cette situation imaginée, le chien mange à la maison mais son stock dort au garage, roulé, jamais scellé. Le sac part, le sol et les étagères sont aspirés, l’angle du plafond traité. La suite tient dans un bidon à couvercle étanche.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur social, entreprise du port : à qui revient le traitement des mites ?',
    paras: [
      'En 2015, Bonneuil avait le plus fort taux de **logements sociaux** du Val-de-Marne, **76,9 %** (Wikipédia). La question du bailleur s’y pose donc vite. Pour une mite née dans vos propres provisions ou dans vos propres lainages, la réponse est simple : l’intervention revient en principe à l’**occupant**, comme l’entretien courant du logement.',
      'Si les insectes étaient présents **à l’entrée dans les lieux**, le raisonnement s’inverse. L’article 6 de la loi du 6 juillet 1989 impose au bailleur de délivrer un logement décent, exempt de toute infestation d’espèces nuisibles. Signalez les cocons ou les papillons par écrit, photos à l’appui, sans attendre d’avoir rempli les placards : une cuisine encore vide est votre meilleure preuve.',
      'Reste l’immeuble. Un local commun où des denrées ou des tapis pourrissent relève du **bailleur** ou du **syndic**, et la désinsectisation des parties communes figure parmi les charges récupérables. Pour un local d’activité, c’est l’exploitant qui commande et qui règle, sauf clause contraire de son bail. Le détail par situation est dans notre article [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-mites à Bonneuil-sur-Marne ?', a: 'Comptez à partir de **120 € TTC** pour une pièce, cuisine ou penderie. Un logement complet, un commerce ou un entrepôt se chiffre sur devis gratuit, d’après vos photos. Les éléments pris en compte sont expliqués sur la page [tarifs des mites](/tarifs/mites).' },
    { q: 'Mon entrepôt du port stocke des denrées sèches et des papillons y volent : par où commencer ?', a: 'Figez la zone : on ne déplace plus les palettes proches tant qu’elles ne sont pas contrôlées. Notez les références touchées et appelez-nous. Nous délimitons le foyer, écartons les lots atteints avec votre équipe et traitons les fentes du local, sans toucher aux marchandises saines.' },
    { q: 'Je loue dans la cité Fabien : dois-je prévenir le bailleur avant de vous appeler ?', a: 'Pour un placard infesté par vos achats, ce n’est pas une obligation. Prévenez-le en revanche si les mites étaient là à votre arrivée, si plusieurs logements sont concernés ou si un local commun est en cause. Un message écrit et daté suffit pour ouvrir le dossier.' },
    { q: 'Ma cave de la cité jaune contient des cartons de vêtements : faut-il tout remonter ?', a: 'Pas en vrac. Ouvrez un carton sur place, cherchez des trous, des fourreaux de soie ou des grains colorés, et photographiez. Ce qui paraît sain monte dans un sac fermé, puis passe au lavage. Ce qui est atteint attend notre avis dans son emballage clos.' },
    { q: 'Une maison du Vieux-Bonneuil est-elle plus exposée aux mites des vêtements ?', a: 'Elle offre simplement davantage d’endroits calmes : cave, combles, toiture où un oiseau a pu nicher. L’insecte ne s’y maintient que s’il trouve de la laine, des plumes ou de la fourrure. Une inspection qui comprend ces annexes répond à la question mieux que l’âge des murs.' },
    { q: 'J’habite un pavillon près de République et je nourris les oiseaux : que faire des graines ?', a: 'Gardez-les dans un récipient étanche, jamais dans le sac d’origine. Elles comptent parmi les aliments attaqués par la mite alimentaire. Un petit sachet douteux se met au congélateur, à −18 °C, pendant quatre jours. Un grand sac déjà tissé de fils se jette, fermé, à l’extérieur.' },
    { q: 'Peut-on traiter mon commerce de Bonneuil en dehors des heures d’ouverture ?', a: 'Oui. Tôt, le soir ou le week-end, au même tarif. Dites-nous ce qui est vendu, ce qui est stocké et à quelle heure la réserve se libère : la préparation compte autant que le traitement lui-même.' },
    { q: 'Comment appliquer la règle « premier entré, premier sorti » dans un petit placard ?', a: 'Écrivez la date d’ouverture sur le bocal et placez l’ancien devant. Le jour des courses, on avance tout d’un cran. Cette rotation évite les fonds de paquets qui traînent, ceux où une génération de larves a le temps de grandir sans témoin.' },
    { q: 'Un paquet encore scellé peut-il contenir des mites alimentaires ?', a: 'Oui, si la contamination a eu lieu avant l’achat. Examinez les soudures et les angles, puis la surface du produit : voile, grumeaux, petites chenilles. En cas de doute, ne le rangez pas avec le reste. Notre article [d’où viennent les mites alimentaires](/blog/mites-alimentaires-cuisine) détaille les produits en cause.' },
    { q: 'Combien de temps un foyer de mites alimentaires peut-il passer inaperçu ?', a: 'Un cycle dure typiquement 50 jours, parfois 25 dans de bonnes conditions, parfois bien davantage. La larve reste dans le produit et ne se montre qu’au moment de monter au mur. Le premier papillon aperçu signale donc une histoire déjà entamée.' },
    { q: 'Pourquoi trouve-t-on des larves au plafond et non dans la farine ?', a: 'Parce qu’elles ont fini de manger. Repues, elles quittent le paquet et grimpent chercher un angle où tisser leur cocon. Les ôter à l’éponge ne supprime que les plus visibles. Le paquet qui les a nourries reste à trouver, plus bas, parfois dans une autre pièce.' },
    { q: 'Mites alimentaires et mites des vêtements peuvent-elles cohabiter chez moi ?', a: 'Oui, mais par coïncidence : l’une ne donne pas l’autre et elles n’ont aucun aliment en commun. Il faut alors mener deux recherches et deux traitements. Le guide des [différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à ne pas les confondre.' },
    { q: 'Les housses de rangement protègent-elles un manteau en laine ?', a: 'Oui si elles ferment vraiment et si le manteau est **propre**. Enfermer une pièce déjà porteuse d’œufs met les larves à l’abri avec leur repas. On lave ou l’on fait nettoyer, on contrôle les coutures, puis on ferme.' },
    { q: 'Le coton et le polyester de mon armoire risquent-ils quelque chose ?', a: 'Les larves recherchent des matières animales : laine, soie, plumes, fourrure, feutre, cuir. Si seuls des tee-shirts sont percés, l’explication est ailleurs. Un tissu mélangé contenant de la laine, lui, mérite le même contrôle qu’un pull.' },
    { q: 'Des boules antimites ont été laissées dans le logement : puis-je m’en servir ?', a: 'Non. Les anciennes boules pouvaient contenir du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Laissez-les de côté et signalez-les au technicien. Elles ne remplaceraient de toute façon ni le tri ni le traitement.' },
    { q: 'Puis-je congeler un pull atteint au lieu de le jeter ?', a: 'C’est une bonne piste si la pièce est propre et sèche : un sac étanche, **deux semaines au minimum**, entre −18 et −20 °C. Un congélateur moins froid ou une durée écourtée laissent un doute. Pour un tapis ou une pièce volumineuse, demandez-nous conseil avant.' },
    { q: 'Les mites sont-elles un danger pour les enfants ou les animaux ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre une maladie. La mite des vêtements peut toutefois provoquer des réactions allergiques chez certaines personnes : votre médecin est alors l’interlocuteur. Si quelqu’un se fait piquer la nuit, regardez plutôt du côté des [punaises de lit](/punaises-de-lit/bonneuil-sur-marne).' },
    { q: 'Que comprend la garantie d’un an ?', a: 'Si l’infestation repart après notre passage, nous reprenons l’inspection et traitons encore si besoin. En échange, les consignes de rangement doivent être suivies : denrées en récipients fermés, lainages propres, sacs douteux sortis du logement.' },
    { q: 'Traitez-vous aussi les mites dans les communes limitrophes de Bonneuil-sur-Marne ?', a: 'Oui : [Créteil](/mites/creteil), [Saint-Maur-des-Fossés](/mites/saint-maur-des-fosses), [Sucy-en-Brie](/mites/sucy-en-brie), [Boissy-Saint-Léger](/mites/boissy-saint-leger) et [Limeil-Brévannes](/mites/limeil-brevannes). Pour le reste de l’Île-de-France, passez par la page du [service mites](/services/mites).' },
    { q: 'Quelles informations donner au téléphone pour gagner du temps ?', a: 'La pièce, la matière ou l’aliment touché, la date du premier papillon et ce qui a déjà été trié. Ajoutez une photo nette sur WhatsApp. Au **07 68 07 72 19**, un **exterminateur** vous répond avec une identification et un prix, sans frais de devis.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Bonneuil-sur-Marne', 'Marne, port, quartiers, logement'),
    wiki('Port de Bonneuil-sur-Marne', 'deuxième plateforme multimodale d’Île-de-France'),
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
      titre: 'Mites à Bonneuil-sur-Marne (94380) : le bon de commande en 7 lignes',
      points: [
        '**Objet** : mites alimentaires ou mites des vêtements, identifiées sur photo.',
        '**Prix** : une pièce dès 120 € TTC, le reste sur devis gratuit ([grille mites](/tarifs/mites)).',
        '**Cible** : le lot atteint, puis les fentes autour de lui.',
        '**Moyens** : tri, aspiration, vapeur sèche, froid, insecticide localisé, pièges témoins.',
        '**Exclus de tout produit** : nourriture, vêtements, literie.',
        '**Horaires** : 7j/7, soirs et week-ends au même prix, **urgence** comprise.',
        '**Suivi** : garantie 1 an et attestation pour le bailleur, le syndic ou l’exploitant.',
      ],
    },
    barometre: 'Aucun chiffre de cette page n’est une estimation maison : population, œufs, cycle et températures viennent de sources publiques listées en bas. Le détail pour les textiles se trouve dans [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le colis n’a pas d’étiquette ? Autrement dit, l’insecte ne ressemble à aucune de nos quatre photos ? Passez par l’outil [identifier un nuisible](/identifier-nuisible), qui met côte à côte les petites bêtes des réserves et des textiles.',
    methodes: {
      titre: 'Élimination des mites : cinq outils, et le poste où chacun travaille',
      intro: 'Dans un hangar, on ne lève pas une palette avec un diable. Pour les mites, c’est la même logique : chaque outil a sa charge, et le traitement tient à leur bonne combinaison.',
      items: [
        { t: 'Le tri, au poste de contrôle', x: 'Il sépare le sain du suspect. Sans lui, les autres outils nettoient autour d’un foyer intact. Nous le menons avec vous, emballage par emballage.' },
        { t: 'L’aspirateur, dans les fentes', x: 'Embout étroit, rainures, charnières, dessous de plinthe, lisière du tapis : il emporte la soie, les cocons et une partie des œufs. Le contenu est mis en sac clos.' },
        { t: 'La vapeur sèche, sur les surfaces', x: 'Elle agit par la chaleur, sans produit, sur les étagères, les tapis et les sièges capables de la recevoir. Une fibre fragile ou une colle sensible nous fait choisir autre chose.' },
        { t: 'Le froid, pour les pièces délicates', x: 'Écharpe en soie, gilet de laine, col de fourrure : un sac étanche et au moins deux semaines entre −18 et −20 °C, conformément aux recommandations d’English Heritage.' },
        { t: 'L’insecticide, en dernier ressort et au bon endroit', x: 'Un technicien Certibiocide le dépose dans les fissures, jamais sur une planche où reposera du pain. Les pièges à phéromones, eux, n’éteignent pas l’infestation : ils comptent les mâles et renseignent.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Bonneuil-sur-Marne : six engagements vérifiables',
      items: [
        { t: 'On cherche avant de traiter', x: 'Un produit répandu dans une pièce dont le foyer est ailleurs ne change rien. L’inspection vient en premier, à chaque fois.' },
        { t: 'Le prix arrive avant le technicien', x: 'Vos photos suffisent à établir le devis d’une pièce. Le dimanche coûte autant que le mardi.' },
        { t: 'Particuliers et entreprises', x: 'Un studio de la place des Libertés et un bâtiment du port n’appellent ni la même durée ni la même organisation : le devis le dit clairement.' },
        { t: 'Des techniciens certifiés', x: 'Le **Certibiocide** encadre l’usage des insecticides professionnels. Il ne dispense pas de réfléchir : si la vapeur suffit, nous en restons là.' },
        { t: 'Une arrivée discrète', x: 'Sur demande, le véhicule ne porte aucune inscription. Les voisins n’ont pas à connaître le contenu de vos placards.' },
        { t: 'Des papiers en ordre', x: 'Attestation avec l’espèce et les pièces traitées, utile au bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Bonneuil-sur-Marne : mettre le stock en quarantaine',
      faire: [
        'Regrouper les denrées **ouvertes** sur la table, sans les mélanger.',
        'Fermer les paquets suspects dans un **sac étanche**, un par un.',
        'Garder à part un **échantillon** ou une photo de l’insecte.',
        'Lister les réserves **hors cuisine** : cave, garage, loggia, voiture.',
        'Laisser les vêtements atteints **pliés dans un sac**, coutures visibles.',
      ],
      eviter: [
        'Faire voyager un sac infesté d’un **placard à l’autre**.',
        'Pulvériser une **bombe** au-dessus de la vaisselle ou du pain.',
        'Laver les étagères **avant** d’avoir photographié les traces.',
        'Donner ou revendre un **tapis douteux** sans l’avoir fait contrôler.',
        'Compter sur un **piège du commerce** pour éteindre le foyer.',
      ],
      note: 'Des larves poilues plutôt que lisses ? Ce ne sont pas des mites. Notre article sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement) vous aidera à le confirmer.',
    },
    tarifsIntro: 'Le tarif d’un traitement anti-mites à Bonneuil-sur-Marne tient compte de l’insecte, du nombre de pièces et du volume à contrôler. Une penderie isolée et une réserve d’entreprise ne demandent pas le même temps : vous recevez le chiffre avant de vous engager.',
    garantie: {
      titre: 'Un an de garantie : que se passe-t-il si une mite réapparaît à Bonneuil ?',
      paras: [
        'Tout dépend de ce que l’on observe. Un papillon seul, peu après le passage, sort sans doute d’un cocon tissé avant le traitement. Inscrivez la date et le lieu, vérifiez le piège, et attendez de voir si la série s’arrête. Une baisse régulière est le signe recherché.',
        'Des larves fraîches, de nouveaux fils dans une denrée ouverte depuis peu, un trou qui n’existait pas : là, nous revenons examiner les emplacements, compléter la recherche et reprendre le traitement si besoin, dans la limite de l’année garantie. Un nouvel achat contaminé peut aussi relancer l’histoire, d’où l’importance du contrôle à l’arrivée des courses.',
      ],
    },
    pros: {
      titre: 'Entreprises de Bonneuil-sur-Marne : protéger un stock contre les mites',
      intro: 'Port, commerces, restauration collective, gestion d’immeubles : le point commun est la marchandise que l’on garde. Nous intervenons sur devis, avec un compte rendu à classer dans vos documents d’hygiène. Présentation complète sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Entrepôts et logistique', x: 'Repérage par allée, isolement des palettes atteintes, traitement des fentes du bâtiment, pièges témoins placés sur un plan que votre équipe peut relire.' },
        { t: 'Métiers de bouche', x: 'Fournils, cuisines, réserves : farine, riz et épices se contrôlent un sac après l’autre. Le règlement (CE) n° 852/2004 attend des exploitants qu’ils maîtrisent les organismes nuisibles.' },
        { t: 'Bailleurs et syndics', x: 'Caves, locaux communs, logement vide entre deux locataires : une cuisine vacante se traite facilement, avant la remise des clés, avec attestation.' },
        { t: 'Textile et équipement', x: 'Vêtements de laine, feutres, articles en cuir ou garnis de plumes : nous traitons le local et ses rayonnages, et indiquons quels articles laver, faire nettoyer ou passer au froid.' },
      ],
    },
    prevention: {
      titre: 'Se débarrasser des mites pour de bon : la gestion de stock en cinq règles',
      items: [
        { t: 'Contrôler à l’entrée', x: 'Un regard sur les angles du paquet, puis un transvasement en bocal. La farine grossière, les noix et les croquettes passent en priorité.' },
        { t: 'Étiqueter', x: 'Une date sur chaque récipient. Ce qui n’a pas été touché depuis des mois se mange cette semaine ou s’en va.' },
        { t: 'Ne rien stocker sale', x: 'La sueur retenue par un col attire la mite des vêtements. Le lavage ou le nettoyage à sec précède toujours la mise en housse.' },
        { t: 'Vider les emplacements morts', x: 'Dessus d’armoire, fond de cave, dessous de lit : ce qui n’a pas bougé se déplace, s’aspire et se regarde à la lumière.' },
        { t: 'Refuser les retours douteux', x: 'Tapis donné, fauteuil récupéré, carton d’une autre maison : on inspecte sur le palier avant de faire entrer.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bonneuil-sur-Marne (94380) : quand le stock n’attend pas',
      paras: [
        'Une réserve de cantine atteinte, une palette à expédier, des larves dans les céréales du petit-déjeuner, un costume de laine à porter ce week-end : voilà des motifs d’**urgence** recevables. Notre ligne répond tous les jours, et le tarif du soir ou du dimanche reste celui de la semaine.',
        'Au **07 68 07 72 19**, ou par photo sur WhatsApp, l’**exterminateur** vous indique d’abord ce qu’il faut immobiliser et ce qui peut continuer à servir. Le devis suit, puis le rendez-vous à Bonneuil-sur-Marne.',
      ],
    },
    mairieNote: 'Pour des mites dans un appartement ou une maison, la **mairie de Bonneuil-sur-Marne** n’envoie pas de technicien : l’affaire se règle entre l’occupant, le **bailleur** ou le **syndic**. Son service d’hygiène peut être alerté si un logement insalubre ou un dépôt abandonné alimente des insectes chez plusieurs voisins.',
  },
}

export default fiche
