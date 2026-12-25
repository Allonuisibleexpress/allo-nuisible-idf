// Mites à Gentilly (25/12/2026). Angle : la photo. Quelles images prendre, ce que chacune prouve ou non, du cadre large au gros plan, dans la ville de la Maison de la photographie.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/gentilly.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94037', 'Gentilly')
const WIKI_VILLE = wiki('Gentilly (Val-de-Marne)', 'quartiers, logement, Bièvre, tanneries, Maison de la photographie')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une aile nette, un fil dans la semoule, une couture vue de près : trois images de téléphone en disent davantage qu’un long récit. À Gentilly, ville qui possède sa Maison de la photographie, votre dossier « mites » s’ouvre par des photos. Nous les lisons, nous vous donnons un prix, puis nous venons chercher ce que l’objectif ne montre pas.',
  societe: {
    titre: 'Société de désinsectisation à Gentilly (94250) : votre photo, notre lecture',
    paras: [
      'Le mot « mites » recouvre deux insectes, et une bonne image les sépare. Des ailes en deux couleurs, prises près de l’évier : c’est la **mite alimentaire**, dont les larves vivent dans la farine, les graines ou le chocolat. Un petit corps doré au bas d’un manteau : c’est la **mite des vêtements**, dont les larves consomment laine, soie, fourrure, plumes, feutre et cuir. Notre **société de désinsectisation** se sert de vos clichés pour partir dans la bonne pièce, avec le bon matériel.',
      'La photo a pourtant une limite : elle montre un instant et un endroit. Gentilly réunit **19 963 habitants** sur **1,18 km²** (Insee), et **90,6 %** de ses logements étaient des appartements en 2020 (Wikipédia). Dans un immeuble, l’insecte que vous cadrez au-dessus de la hotte peut avoir grandi dans votre placard comme de l’autre côté du palier. C’est l’inspection sur place qui tranche, et elle précède toujours le **traitement**.',
      'Nos techniciens, titulaires du **Certibiocide**, sont basés à **Saint-Maurice** et répondent 7j/7, soir et week-end au tarif habituel. Il arrive que l’image envoyée raconte une autre histoire : une larve velue et des mues sans soie mènent à la page [anthrènes à Gentilly](/anthrenes/gentilly), une silhouette plate et brune qui court à la page [cafards à Gentilly](/cafards/gentilly).',
    ],
  },
  chiffres: [
    { valeur: '19 963', texte: 'habitants à Gentilly pour 1,18 km², une densité de 16 906 personnes par km² : cuisines et penderies s’y touchent d’un logement à l’autre.', source: GEO },
    { valeur: '90,6 %', texte: 'des logements étaient des appartements en 2020, contre 8,3 % de maisons : les recherches se font surtout en étage.', source: WIKI_VILLE },
    { valeur: '7 à 10 mm', texte: 'voilà toute la longueur d’une mite des vêtements : une image floue ou prise de trop loin ne permet pas de la reconnaître.', source: WIKI_TINEOLA },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte et l’éclosion chez la mite alimentaire : le paquet propre photographié lundi peut porter des larves plus tard.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Gentilly : ce qu’il faut photographier selon votre quartier',
    intro: 'Grands ensembles, centre commerçant, rues de pavillons : la commune est petite mais ses logements ne se ressemblent pas. Pour chaque secteur, voici le cadrage qui nous aide le plus à préparer la visite.',
    zones: [
      {
        nom: 'Le Chaperon-Vert, de l’autre côté de l’A6a',
        texte: 'Ce grand ensemble de **1 500 logements**, à cheval sur Gentilly et Arcueil, est séparé du reste de la ville par l’autoroute. En appartement, commencez par un **plan large** de la cuisine : on doit y voir les placards, la hotte et la ligne du plafond. C’est vers cette ligne que montent les larves de **mite alimentaire** une fois nourries, pour y tisser leur cocon. Un point blanchâtre dans un angle, invisible depuis l’évier, saute aux yeux quand on agrandit l’image.',
        photo: photoVille('gentilly', 'a6a-passerelle-chaperon-vert.jpg', 'L’autoroute A6a vue depuis la passerelle du Chaperon-Vert à Gentilly', 'L’**A6a** depuis la passerelle du Chaperon-Vert : dans ces logements, la photo la plus parlante est celle des angles du plafond.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Autoroute_A6a_vue_depuis_Passerelle_Chaperon_Vert_-_Gentilly_(FR94)_-_2021-11-06_-_2.jpg'),
      },
      {
        nom: 'Les cités Gabriel-Péri et Reine-Blanche',
        texte: 'Le long de l’**A6b**, ces résidences partagent caves et locaux communs. Une photo de votre cave nous sert autant que celle du salon : un tapis roulé, une valise de lainages, un carton posé au sol se repèrent d’un coup d’œil. L’université du Kentucky cite le vieux tapis rangé en sous-sol parmi les origines possibles des **mites des vêtements**. Photographiez avant de déplacer quoi que ce soit, puis demandez-nous s’il vaut mieux l’ouvrir sur place ou le laisser fermé.',
        photo: photoVille('gentilly', 'cite-gabriel-peri.jpg', 'Tour d’habitation claire et grand arbre, cité Gabriel-Péri à Gentilly', 'La **cité Gabriel-Péri** : une image de la cave complète utilement celle de la penderie quand des lainages sont troués.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lotissement_162_Rue_Gabriel_P%C3%A9ri_-_Gentilly_(FR94)_-_2026-10-04_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville et les anciens bains-douches',
        texte: 'Les **bains-douches** des années 1920 abritent depuis 2019 un lieu consacré à l’image et au son. Tout autour, commerces et restaurants partagent des caves et des locaux avec les étages. Pour une réserve alimentaire, trois vues suffisent : l’ensemble des rayonnages, le bas des murs, l’étiquette du lot suspect. Nous savons alors s’il faut prévoir une étagère ou la pièce entière, et nous fixons le passage hors des heures d’ouverture.',
        photo: photoVille('gentilly', 'anciens-bains-douches.jpg', 'Façade claire à bandeaux de brique des anciens bains-douches de Gentilly', 'Les **anciens bains-douches**, voués à l’image : dans les commerces voisins, trois photos de la réserve suffisent à préparer un traitement contre les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Anciens_Bains_Douches_-_Gentilly_(FR94)_-_2021-03-09_-_1.jpg'),
      },
      {
        nom: 'La cité Frileuse, son marché et la gare du RER B',
        texte: 'Près du centre, la **cité Frileuse** et ses quatre tours ont leur marché, et la gare du **RER B** n’est pas loin. Riz, semoule, noix ou épices achetés au poids arrivent chez vous sans l’emballage d’origine, donc sans date. Si un sachet vous paraît douteux, videz-le dans une assiette blanche avant de le photographier : les grains collés, la soie et la larve **blanc sale à rosée** ressortent sur ce fond, alors qu’ils se confondent dans le plastique.',
        photo: photoVille('gentilly', 'gare-rer-b-gentilly.jpg', 'La gare de Gentilly sur la ligne B du RER', 'La **gare de Gentilly** : des provisions rapportées en sachet se vérifient sur fond clair, là où une larve de mite se voit le mieux.', 'ArséniureDeGallium', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:RER_B-Gentilly1.jpg'),
      },
      {
        nom: 'Le Plateau et le Val-de-Bièvre, côté pavillons',
        texte: 'Ce sont les deux quartiers **pavillonnaires** de la ville. Une maison demande un petit reportage : la penderie, l’envers du tapis, les combles, l’abri ou le garage s’il y en a. Cherchez en particulier un **nid d’oiseau vide** sous la toiture, dont les plumes nourrissent des larves de mites des vêtements, et un sac de graines ou de croquettes entamé, qui convient aux mites alimentaires. Une image par endroit suffit, à condition de noter laquelle correspond à quoi.',
        photo: photoVille('gentilly', 'maisons-rue-champs-elysees.jpg', 'Deux maisons de brique rose aux toits de tuiles, rue des Champs-Élysées à Gentilly', 'Deux **maisons de brique** à Gentilly : dans un pavillon, la série de photos va de la penderie jusque sous les tuiles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_4-6_Rue_Champs_%C3%89lys%C3%A9es_-_Gentilly_(FR94)_-_2026-10-04_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Gentilly : quatre clichés de référence',
    intro: 'Tenez votre photo à côté des nôtres. Trois critères comptent : la couleur des ailes, la taille, le lieu de la prise de vue. Quand deux sur trois concordent, l’identification est déjà bien avancée.',
    items: [
      {
        nom: 'Premier cliché : l’aile bicolore de la mite alimentaire',
        texte: 'Le détail à saisir est la frontière entre la base **gris clair** et l’extrémité **cuivrée** de l’aile. Une vue de dessus, insecte immobile sur un mur, la restitue bien. Ce papillon est l’adulte de la **pyrale des fruits secs**. Il ne s’attaque pas à vos provisions, mais une femelle peut laisser **100 à 300 œufs** là où ses larves trouveront à manger.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vue de dessus : le cadrage idéal pour distinguer ses deux couleurs.' },
      },
      {
        nom: 'Deuxième cliché : un spécimen mort, tout aussi lisible',
        texte: 'Inutile d’attendre qu’un papillon se pose : un individu trouvé au fond d’un placard se photographie sans difficulté. Posez-le sur une feuille blanche. Même poussiéreux, il garde le contraste de ses ailes. Joignez une vue de l’étagère où il se trouvait, car l’emplacement oriente la recherche vers les paquets du dessus ou du dessous.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** en gros plan : elle s’identifie aussi bien qu’un insecte vivant.' },
      },
      {
        nom: 'Troisième cliché : la mite des vêtements, difficile à cadrer',
        texte: 'Elle se dérobe dès que la lampe s’allume, et votre photo sera peut-être floue. Ce n’est pas grave si l’on y devine un corps **doré uni**, sans bande sombre, et si le fond est un lainage, un tapis ou le bois d’une armoire. L’adulte ne mange pas. Prenez aussi le textile le plus proche, puisque ses larves peuvent s’y trouver.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un petit papillon doré, sans motif, qui laisse peu de temps au photographe.' },
      },
      {
        nom: 'Quatrième cliché : le tissu, avec sa trame et ses traces',
        texte: 'Un trou photographié seul ne prouve rien. Approchez-vous jusqu’à voir les fibres, et cherchez autour les **crottes** teintées comme l’étoffe, les **tubes de soie** et les zones amincies. Les cols, les revers et les coutures donnent les images les plus nettes. C’est l’ensemble de ces indices, et non le trou, qui accuse la mite.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : le gros plan révèle les crottes et les fibres coupées autour du trou.' },
      },
    ],
  },
  local: {
    titre: 'Mites à Gentilly : ce qu’une image révèle, ce qu’elle laisse dans l’ombre',
    paras: [
      '**Elle révèle l’espèce.** C’est son grand mérite. Avec une identification juste, vous cessez de vider la penderie pour des papillons de cuisine, ou l’inverse. Elle révèle aussi l’ancienneté : une étagère couverte de soie, plusieurs adultes morts, des larves de tailles différentes sur un même cliché indiquent une infestation qui dure. L’université du Kentucky relie d’ailleurs le nombre d’insectes visibles à l’âge du problème.',
      '**Elle ne révèle pas le foyer.** Le papillon s’est déplacé avant de se poser, la larve aussi. Arrivée au bout de son repas, celle de la mite alimentaire s’éloigne du paquet pour se transformer en hauteur. Vous photographiez donc le point d’arrivée, rarement le point de départ. Dans une ville où neuf logements sur dix sont des appartements, ce point de départ peut même se situer chez un voisin, ce qu’aucun téléphone ne vous dira.',
      '**Elle garde la mémoire des lieux.** Gentilly a connu les blanchisseries et les tanneries, installées au bord de la Bièvre. Il en reste une leçon utile : le cuir et la laine sont des matières animales, et les larves de la mite des vêtements s’en nourrissent. Une veste de cuir au fond d’un placard, une couverture ancienne, un tapis tissé méritent chacun leur photo, même en l’absence de trou visible. Reprise quelques semaines plus tard, la même image dira si quelque chose a bougé.',
      '**Elle devient une preuve.** En 2020, 22,3 % des habitants étaient propriétaires de leur logement (Wikipédia) : la location domine. Pour un locataire, un cliché daté à la remise des clés, un autre à la première apparition, un troisième avant le traitement forment un dossier clair. Il facilite l’échange avec le bailleur et évite de discuter de mémoire. Conservez les fichiers d’origine, qui portent la date de la prise de vue.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Gentilly (94250) : du premier envoi à la dernière image',
    etapes: [
      { t: 'Vos trois photos', x: 'L’insecte de près, l’endroit où il se tenait, la pièce entière. Avec cela, nous identifions l’espèce et nous vous donnons un tarif : **dès 120 € TTC** la pièce, devis gratuit pour l’ensemble d’un logement ou une activité professionnelle ([combien coûte un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Le constat sur place', x: 'Le technicien part de vos images et va au-delà. Côté cuisine : paquets, taquets, dos des meubles, plafond. Côté chambre : doublures, ourlets, dessous de tapis, cartons. Il photographie au besoin ce que vous ne pouviez pas atteindre, et vous montre le foyer avant d’agir.' },
      { t: 'L’élimination du foyer', x: 'Les denrées perdues sont ensachées et sorties. Vient ensuite l’**aspiration** des cocons et des larves, puis la **vapeur sèche** sur ce qui la tolère. Un textile précieux part au **froid**. L’**insecticide**, quand il est justifié, reste dans les fentes et n’approche ni la nourriture, ni la penderie garnie, ni les lits.' },
      { t: 'Le suivi, images comparées', x: 'Un **piège à phéromones** capture les mâles et permet de comparer une semaine à l’autre. Une photo du piège nous suffit pour en discuter avec vous. La **garantie d’un an** s’applique, un nouveau passage étant prévu si besoin, et l’attestation est fournie au bailleur ou au syndic sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Gentilly (94250) : cinq photos types, cinq réponses',
    cas: [
      { t: 'La photo floue d’un papillon au plafond', x: 'On distingue à peine une tache allongée. Dans ce cas type, nous demandons une seconde vue, plus proche, et surtout une image de ce qu’il y a sous le papillon. Un placard à provisions à la verticale, une lampe allumée la veille au soir : l’hypothèse alimentaire devient solide avant même que l’aile soit nette.' },
      { t: 'Le paquet de flocons couvert d’un voile', x: 'L’image se passe de commentaire : la soie relie les grains et une larve se détache au bord. Le paquet est condamné. Reste à savoir jusqu’où la contamination est allée. Nous demandons alors la photo de toute l’étagère, puis nous venons ouvrir ce qui la borde et traiter les rainures.' },
      { t: 'Le trou au milieu d’un tee-shirt', x: 'Imaginons un trou net dans un tee-shirt, sans soie ni crotte. L’étiquette indique une fibre végétale, absente du menu des mites. Nous le disons simplement : rien ne justifie ici un traitement anti-mites. Une image de la penderie et des lainages voisins permet de lever le dernier doute.' },
      { t: 'Le tapis dont un coin a disparu', x: 'Une bordure mangée sous une commode, une surface intacte partout ailleurs : ce contraste désigne la mite des vêtements ou l’anthrène. La présence de soie fait pencher vers la première. Le tapis est aspiré recto verso, puis nous choisissons la vapeur ou le froid selon sa fabrication.' },
      { t: 'Le dossier d’un locataire', x: 'Supposons un studio où des cocons garnissent les angles des placards dès l’état des lieux. Le locataire dispose de vues datées, il écrit au propriétaire, et notre attestation complète l’ensemble. La discussion porte alors sur des faits, et la cuisine se traite avant d’accueillir ses premières provisions.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Gentilly : la photo datée départage locataire et bailleur',
    paras: [
      'Tout part de la chronologie. Des mites apparues bien après l’emménagement, dans vos réserves ou vos lainages, se rattachent à la vie courante du logement : le traitement est en principe payé par **l’occupant**.',
      'Des mites déjà présentes à l’arrivée engagent le **propriétaire**. L’article 6 de la loi du 6 juillet 1989 lui impose de délivrer un logement sans infestation de nuisibles ou de parasites, et service-public.fr inclut ce critère dans la définition du logement décent. D’où l’intérêt de photographier l’intérieur des placards à la remise des clés, même quand tout semble propre.',
      'Dans les résidences, le **bailleur** ou le **syndic** gère ce qui est commun : caves, locaux techniques, toitures. Leur désinsectisation peut être répercutée dans les charges des locataires. Nous remettons une attestation qui décrit l’espèce et les zones traitées. Pour préparer votre courrier, lisez [nuisibles : locataire, propriétaire ou copropriété ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quelles photos envoyer pour un devis contre les mites à Gentilly ?', a: 'Trois : l’insecte ou le dégât en gros plan, l’emplacement exact, la pièce vue depuis la porte. Précisez si vous êtes en appartement ou en maison et ce que vous avez déjà jeté. L’envoi se fait sur WhatsApp au **07 68 07 72 19**, et le devis est gratuit.' },
    { q: 'Ma photo est floue : pouvez-vous quand même identifier la mite ?', a: 'Parfois. Le lieu, l’heure et la couleur générale donnent une première direction. Pour confirmer, cherchez un adulte mort au fond d’un placard ou dans un luminaire : il ne bouge pas et montre bien ses ailes. À défaut, l’identification se termine sur place.' },
    { q: 'Au Chaperon-Vert, je vois des points blancs dans l’angle du plafond : est-ce des mites ?', a: 'C’est possible. Les larves de mite alimentaire tissent leur cocon à la jonction du mur et du plafond. Photographiez l’angle avec le zoom, puis cherchez en dessous le paquet d’où elles viennent. Ne vous contentez pas d’essuyer : l’aliment infesté en produira d’autres.' },
    { q: 'Je fais mes courses au marché de la cité Frileuse : comment vérifier des produits en vrac ?', a: 'Versez-les en couche fine dans un plat clair. Grains agglomérés, fil brillant, petite chenille pâle : dans ces trois cas, le produit ne se garde pas. Si tout est net, transvasez-le sans attendre dans un bocal fermé. Le vrac n’est pas plus suspect qu’un paquet, il est seulement moins protégé.' },
    { q: 'J’habite une maison du Plateau : faut-il photographier les combles ?', a: 'Oui, si vous y accédez sans difficulté. Une vue d’ensemble et une autre des angles sous la toiture nous montrent un éventuel nid abandonné. Ses plumes peuvent expliquer des lainages troués deux niveaux plus bas. Laissez en place un nid occupé et signalez-le-nous.' },
    { q: 'Le voisin du dessus a des mites alimentaires, à la cité Gabriel-Péri : suis-je concerné ?', a: 'Vous pouvez le devenir, car le papillon vole et passe d’un logement à l’autre. Enfermez vos provisions dans des boîtes étanches, surveillez les angles du plafond et prévenez le gardien ou le bailleur. Un traitement mené dans les deux cuisines à la même période a plus d’effet que deux interventions éloignées.' },
    { q: 'Je loue un studio près de la gare RER de Gentilly : que garder comme preuve ?', a: 'Les images d’origine, avec leur date, prises avant tout nettoyage : cocons, papillons, intérieur des placards. Ajoutez votre courrier au propriétaire et sa réponse. Si l’infestation existait à l’entrée dans les lieux, ces éléments pèsent dans la discussion sur la facture.' },
    { q: 'Un restaurant du centre de Gentilly peut-il vous envoyer la photo d’un sac suspect ?', a: 'Oui, et c’est le plus rapide. Montrez le sac, son étiquette et l’étagère entière. Écartez le lot en attendant notre avis. Nous établissons un devis, puis nous intervenons en dehors du service, avec une attestation à présenter lors d’un contrôle d’hygiène.' },
    { q: 'Une veste de cuir peut-elle être attaquée par les mites ?', a: 'Le cuir figure parmi les matières que les larves de la mite des vêtements consomment, avec la laine, la soie, la fourrure, la plume et le feutre. Regardez la doublure, le dessous du col et les coutures. Une veste portée régulièrement risque peu, une veste oubliée davantage.' },
    { q: 'Combien coûte l’élimination des mites dans un appartement de Gentilly ?', a: 'Une pièce, cuisine ou penderie, se traite **dès 120 € TTC**. Si les deux sont atteintes ou si le logement entier doit être vu, nous chiffrons sur devis, sans frais. Tous les éléments du calcul sont sur la page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'Pourquoi le papillon photographié n’est-il pas celui qui abîme mes affaires ?', a: 'Parce que les dégâts se produisent avant. C’est la larve qui mange, pendant des semaines ou des mois ; l’adulte n’a plus qu’à se reproduire. Le supprimer évite une ponte, sans atteindre les larves déjà à l’œuvre. C’est pour cette raison que nous cherchons la source.' },
    { q: 'Comment différencier sur photo une larve de mite et une larve d’anthrène ?', a: 'La larve de mite est pâle et accompagnée de soie. Celle de l’anthrène est couverte de poils et laisse des mues vides, sans aucun fil. Les deux trouent les mêmes lainages. Notre article sur [les différences entre mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) complète la comparaison.' },
    { q: 'Un piège collant photographié chaque semaine remplace-t-il un traitement ?', a: 'Non. Il ne capture que des mâles, si bien que la ponte continue ailleurs. C’est en revanche un excellent point de comparaison après notre passage : moins de prises d’une image à l’autre, puis plus aucune, voilà ce que l’on veut constater.' },
    { q: 'Les mites reviennent-elles si je tue tous les papillons visibles ?', a: 'Oui, tant qu’un aliment ou un lainage infesté reste en place. L’université du Kentucky insiste sur ce point pour la cuisine : la solution consiste à trouver et détruire la denrée atteinte. Le coup de torchon sur le mur ne change rien à ce qui se passe dans le paquet.' },
    { q: 'À quelle température les mites alimentaires se reproduisent-elles ?', a: 'Le papillon n’apparaît que si l’air atteint environ **20 °C**. Une cuisine chauffée remplit cette condition en toute saison, ce qui explique des vols en plein hiver. Dans les meilleures conditions, un cycle peut se boucler en 25 jours.' },
    { q: 'Peut-on congeler un aliment et un pull de la même manière ?', a: 'Non, les durées diffèrent. Un petit sac de graines reste **4 jours à −18 °C**. Un textile demande **au moins deux semaines entre −18 et −20 °C**, dans un sac étanche. Dans les deux cas, cela protège l’objet, pas le placard, qui doit être traité à part.' },
    { q: 'Le traitement laisse-t-il des traces sur les meubles ou les tissus ?', a: 'L’aspiration n’en laisse pas, et la vapeur sèche est réservée aux supports qui la supportent. L’insecticide se dépose dans les fentes, hors de vue, jamais sur un vêtement ni sur la literie. Si un doute existe sur une matière, le technicien vous en parle avant d’y toucher.' },
    { q: 'Le bois de cèdre protège-t-il une armoire à Gentilly ?', a: 'Rarement, d’après l’université du Kentucky. Une armoire parfumée n’arrête pas des larves déjà logées dans un col. Mieux vaut des lainages propres et une housse close. Quant aux boules anciennes au paradichlorobenzène, leur usage comme biocide est proscrit dans l’Union européenne depuis 2008.' },
    { q: 'Vous déplacez-vous dans les communes voisines de Gentilly ?', a: 'Oui : [Arcueil](/mites/arcueil), [Le Kremlin-Bicêtre](/mites/le-kremlin-bicetre) et [Montrouge](/mites/montrouge), mais aussi, côté Paris, le [13e](/mites/paris-13) et le [14e arrondissement](/mites/paris-14). La page [services contre les mites](/services/mites) décrit notre façon de travailler partout en Île-de-France.' },
    { q: 'Les mites sont-elles un problème pour la santé ?', a: 'Ni la mite alimentaire ni celle des vêtements ne pique, et on ne leur connaît pas de maladie transmise. Une réaction allergique peut survenir avec la mite des vêtements. Des boutons ? Photographiez-les pour votre médecin, et consultez nos pages [punaises de lit](/punaises-de-lit/gentilly) et [puces](/puces/gentilly).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Gentilly (94250) : l’album en 7 vues',
      points: [
        '**Vue 1, l’insecte** : ailes grises et cuivrées en cuisine, corps doré dans la penderie.',
        '**Vue 2, la larve** : c’est elle qui mange, l’adulte ne fait que pondre.',
        '**Vue 3, le foyer** : un paquet, un tapis, un nid vide, à trouver avant tout traitement.',
        '**Vue 4, le prix** : dès 120 € TTC la pièce, le reste sur devis ([grille des tarifs](/tarifs/mites)).',
        '**Vue 5, la méthode** : aspirer, chauffer à la vapeur, refroidir, traiter les seules fentes.',
        '**Vue 6, l’urgence** : une réponse 7j/7, au même prix le soir et le dimanche.',
        '**Vue 7, la suite** : pièges de contrôle, attestation et garantie 1 an.',
      ],
    },
    barometre: 'Nous n’avançons aucun chiffre sans dire d’où il vient : la liste des sources se trouve en fin de page. Pour approfondir, consultez [notre dossier sur les mites de cuisine](/blog/mites-alimentaires-cuisine) ou [celui consacré aux mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Pas encore de photo exploitable ? Parcourez d’abord les images de notre outil [identifier un nuisible](/identifier-nuisible) : reconnaître l’insecte aide à savoir quoi cadrer.',
    methodes: {
      titre: 'Quel traitement anti-mites à Gentilly selon ce que montre l’image ?',
      intro: 'Une même photo peut conduire à deux réponses différentes selon la matière et l’étendue du problème. Voici le raisonnement du technicien, méthode par méthode.',
      items: [
        { t: 'L’image montre des cocons : aspirer', x: 'Fixés dans un angle ou une rainure, ils se retirent mécaniquement. Le geste paraît simple, mais il doit couvrir toute la ligne du plafond et l’arrière des meubles, pas seulement la zone photographiée.' },
        { t: 'L’image montre une étagère ou un tapis : vapeur sèche', x: 'La chaleur atteint les larves restées dans les joints ou les fibres. Elle n’apporte aucun produit chimique et n’a pas d’effet prolongé, ce qui oblige à travailler lentement et partout.' },
        { t: 'L’image montre une pièce délicate : froid', x: 'Soie, cachemire, feutre : on emballe hermétiquement et on laisse au moins deux semaines au congélateur, sans frotter ni mouiller. L’étiquette et l’état du tissu guident la décision.' },
        { t: 'L’image montre des larves un peu partout : insecticide', x: 'Quand elles se sont dispersées derrière les meubles, notre technicien Certibiocide applique un produit professionnel au fond des interstices. Les denrées et le linge ont été sortis avant.' },
        { t: 'L’image ne montre plus rien : piège', x: 'C’est le moment du contrôle. Une plaque à phéromones, posée au bon endroit, confirme que les mâles se raréfient. Elle surveille, sans remplacer aucune des étapes précédentes.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à Gentilly qui regarde avant de vendre',
      items: [
        { t: 'Une réponse sur image', x: 'Vous savez quel insecte vous avez, et si une intervention se justifie, avant tout déplacement.' },
        { t: 'Un tarif dit à l’avance', x: 'Il commence à 120 € TTC pour une pièce et ne grimpe pas parce que vous appelez un samedi soir.' },
        { t: 'Un regard complet', x: 'La visite va là où un téléphone n’entre pas : dos de meuble, dessous de plinthe, combles, cave.' },
        { t: 'Un choix de techniques', x: 'Mécaniques, thermiques ou chimiques, elles sont discutées selon vos matières et les personnes du foyer.' },
        { t: 'Un passage sans enseigne', x: 'Si vous le souhaitez, le véhicule est banalisé. Vos voisins n’ont pas à connaître le motif de la visite.' },
        { t: 'Un dossier utilisable', x: 'Attestation, conseils écrits, garantie 1 an : de quoi répondre à un bailleur, un syndic ou un contrôleur.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Gentilly : bien photographier, bien isoler',
      faire: [
        'Prendre l’insecte **de dessus**, posé, avec une règle ou une pièce à côté.',
        'Photographier le placard **avant** de le vider.',
        'Verser l’aliment douteux dans une **assiette blanche**, puis l’ensacher.',
        'Glisser chaque lainage touché dans un **sac fermé** à part.',
        'Conserver un **spécimen mort** dans une petite boîte.',
      ],
      eviter: [
        'Nettoyer à fond puis chercher l’insecte **après coup**.',
        'Vider une **bombe** dans la cuisine en espérant régler l’affaire.',
        'Jeter un vêtement de valeur sur la foi d’une **image floue**.',
        'Remettre en service de vieilles **boules antimites** trouvées dans une malle.',
        'Ranger le tapis atteint **chez un proche** ou à la cave.',
      ],
      note: 'Une larve poilue sur votre image, et aucun fil ? Ce n’est sans doute pas une mite. Voyez notre article sur [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Gentilly, vos photos servent de base au chiffrage : espèce, nombre de pièces, tapis ou lainages à protéger. Vous recevez le montant avant la visite, et vous restez libre de votre décision.',
    garantie: {
      titre: 'Un papillon sur une nouvelle photo après le traitement ? La garantie à Gentilly',
      paras: [
        'Envoyez-la-nous. S’il s’agit d’un adulte isolé, sorti d’un cocon plus ancien que notre passage, l’image du piège et celle de l’étagère suffisent en général à vous rassurer. Notez simplement la date et gardez le dispositif de surveillance.',
        'Si l’on y voit une larve, un fil récent ou un trou nouveau, nous reprenons la recherche : la **garantie** court pendant **1 an**, avec un nouveau passage si besoin. De votre côté, les provisions restent en bocaux et les lainages passent par un lavage avant d’être remisés.',
      ],
    },
    pros: {
      titre: 'Professionnels de Gentilly : documenter et traiter les mites',
      intro: 'Pour une entreprise, l’image compte double : elle accélère notre réponse et garde la trace de ce qui a été fait. Toutes les interventions professionnelles sont chiffrées sur devis.',
      items: [
        { t: 'Cuisines et boulangeries', x: 'Photographiez le lot, son étiquette et sa place. Le règlement (CE) n° 852/2004 vous demande de tenir les nuisibles à l’écart des denrées, et notre attestation rejoint votre dossier.' },
        { t: 'Commerces de proximité', x: 'Sachets, vrac, graines pour animaux : nous examinons les rayons et l’arrière-boutique, puis nous traitons les joints des meubles à la fermeture.' },
        { t: 'Bureaux', x: 'Moquette, sièges garnis, coin repas : quelques vues de l’étage nous permettent de savoir si le problème vient des textiles ou des provisions du personnel.' },
        { t: 'Bailleurs et gestionnaires', x: 'Pour une série de logements, un relevé en images, porte par porte, aide à choisir l’ordre des traitements et à repérer la cuisine de départ.' },
      ],
    },
    prevention: {
      titre: 'Après les mites : cinq réflexes à garder à Gentilly',
      items: [
        { t: 'Le contrôle à la lumière', x: 'Une fois de temps en temps, passez la lampe de votre téléphone dans les angles du placard et sous les étagères. Ce que l’on voit tôt se règle sur une seule étagère.' },
        { t: 'Le contenant transparent', x: 'Dans un bocal en verre bien fermé, un fil ou une larve se remarque sans même l’ouvrir. Le paquet opaque, lui, garde son secret.' },
        { t: 'La photo de la penderie', x: 'Prise au moment de ranger l’hiver, elle rappelle ce qui se trouve au fond et que l’on ne sort plus. Ce sont ces pièces qu’il faut vérifier d’abord.' },
        { t: 'Le lavage avant la housse', x: 'Un col marqué par la transpiration attire les larves. Machine à la température admise ou nettoyage à sec, puis rangement hermétique.' },
        { t: 'Le meuble déplacé', x: 'Canapé, commode, lit : on les écarte pour aspirer le tapis sur toute sa surface, y compris le bord que personne ne photographie jamais.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Gentilly (94250) : photographiez, envoyez, on vous répond',
      paras: [
        'Une réserve contaminée la veille d’un service, des larves dans la boîte de céréales, un costume troué à quelques jours d’une cérémonie : dans l’**urgence**, une image vaut mieux qu’une description. Envoyez-la sur WhatsApp, puis appelez le **07 68 07 72 19**.',
        'Un **exterminateur** examine le cliché, vous dit quoi mettre à l’écart et vous indique le tarif. Le passage à Gentilly s’organise ensuite, tous les jours de la semaine, sans supplément pour une soirée ou un dimanche.',
      ],
    },
    mairieNote: 'Des mites dans votre logement ne sont pas du ressort de la **mairie** de Gentilly. Écrivez au **propriétaire** ou au **syndic**, photos jointes. Le service d’hygiène peut être saisi si un logement insalubre ou un local délaissé entretient des insectes qui gagnent les voisins.',
  },
}

export default fiche
