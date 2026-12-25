// Mites à Rungis (25/12/2026). Angle : le frais et le sec. La ville du plus grand marché de produits frais a des mites comme les autres, parce qu’elles vivent du sec (farine, noix, cacao) et du linge qui dort (laine, plume, fourrure). Fil rouge : ce qui circule contre ce qui attend.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/rungis.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94065', 'Rungis')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Rungis nourrit toute une région en produits frais. Les mites, elles, n’en veulent pas : il leur faut du sec, du stocké, de l’oublié. Farine, amandes, cacao pour l’une ; laine, plume, fourrure pour l’autre. Dans le village comme dans une réserve professionnelle, nous cherchons donc ce qui ne tourne plus, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Rungis (94150) : contre les mites, regarder du côté du sec',
    paras: [
      'On pourrait croire qu’une ville connue pour son **marché d’intérêt national** est un paradis pour les insectes des denrées. La réalité est plus nuancée. Relisez la liste des aliments de la **mite alimentaire** : farine, semoule, fruits secs, chocolat, légumineuses, thé, épices, croquettes. Rien qui flétrisse, rien qui coule, rien qui se garde au frais. Son royaume est le placard, pas le cageot. Notre **société de désinsectisation** commence là.',
      'La **mite des vêtements** obéit à une règle voisine. Le chandail qui passe de vos épaules à la machine à laver est rarement atteint. Celui qui attend dans une housse entrouverte, avec un peu de sueur au col, l’est bien davantage. Dans les deux cas, l’insecte profite de ce qui **ne circule pas**. C’est vrai pour un foyer parmi les **5 611 habitants** de la commune (Insee), et pour un entrepôt.',
      'Nos techniciens **Certibiocide** sont basés à **Saint-Maurice** et se déplacent tous les jours, y compris tôt le matin et en soirée. Ils vérifient l’espèce avant d’ouvrir la mallette : une bestiole qui fuit vers l’évier quand on allume renvoie à nos [cafards à Rungis](/cafards/rungis), une larve velue sur un tapis à nos [anthrènes à Rungis](/anthrenes/rungis).',
    ],
  },
  chiffres: [
    { valeur: '5 611', texte: 'habitants sur 4,20 km² : un village par la taille, un géant par les denrées qui y transitent.', source: GEO },
    { valeur: '57,9 %', texte: 'des logements rungissois étaient des appartements en 2018, et 41,7 % des maisons : la mite se plaît dans les deux, mais on ne l’y cherche pas de la même façon.', source: wiki('Rungis', 'logement, marché, Colline Cacao, plaine de Montjean') },
    { valeur: '30 à 300 jours', texte: 'pour un cycle complet de mite alimentaire : plus une denrée sèche attend, plus elle a le temps d’en voir passer.', source: WIKI_EN_PLODIA },
    { valeur: '4 jours', texte: 'au congélateur, à −18 °C, pour assainir un petit sac de graines : le froid est redoutable, même pour un insecte du sec.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Rungis : du village à la plaine de Montjean, cinq lieux où le sec s’accumule',
    intro: 'Le centre ancien, le marché, la butte au nom gourmand, les maisons accolées, le quartier neuf : cinq décors, et pour chacun une réserve différente à ouvrir.',
    zones: [
      {
        nom: 'Le village, autour de la place Louis-XIII',
        texte: 'Mentionné dès **1124**, Rungis a gardé un vrai centre. Des maisons avec cave y côtoient des commerces. Une cave paraît fraîche, donc sûre. Elle est pourtant citée par l’université du Kentucky pour une raison précise : le **vieux tapis** que l’on y descend. La laine y dort à l’abri du jour, et la mite des vêtements n’en demande pas plus. Nous inspectons aussi l’arrière-boutique, où un sachet de grignotage oublié peut suffire.',
        photo: photoVille('rungis', 'place-louis-xiii-village.jpg', 'La place Louis-XIII, au centre du village de Rungis', 'La **place Louis-XIII** : sous les maisons du village, une cave peut abriter un tapis de laine et ses mites.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Place_Louis_XIII_Rungis.jpg'),
      },
      {
        nom: 'Le marché d’intérêt national et la logistique',
        texte: 'Partagé avec Chevilly-Larue, le **MIN** est réputé le plus grand marché de produits frais du monde. Le frais part vite. Le reste, épicerie sèche, fruits à coque, aliments pour animaux, peut patienter sur une palette. Pour un grossiste ou un transporteur, une toile dans un sac de graines met en doute les lots d’à côté. Nous contrôlons les rayonnages, les angles hauts et les résidus sous les palettes, aux heures creuses que vous nous indiquez.',
        photo: photoVille('rungis', 'marche-interet-national.jpg', 'Étalage de fruits et légumes au marché d’intérêt national de Rungis', 'Un étalage du **marché** : la mite alimentaire délaisse ces cagettes pour les denrées sèches gardées en réserve.', 'Nick Saltmarsh', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Wholesale_display_Rungis.jpg'),
      },
      {
        nom: 'La Colline Cacao, une butte au nom révélateur',
        texte: 'Ce parc occupe une ancienne carrière d’argile. Son nom viendrait de **coques de cacao** déposées là dans les années 1930, résidus d’une fabrication de médicaments (Wikipédia). Le clin d’œil est trop beau : **cacao et chocolat** figurent au menu de la mite alimentaire. Dans les logements voisins, pensez au fond de poudre chocolatée, aux moules de Noël, aux tablettes de réserve. Un emballage d’aluminium replié n’est pas une fermeture.',
        photo: photoVille('rungis', 'colline-cacao-allee.jpg', 'Pelouses vallonnées, chemin clair et arbres dans le parc de la Colline Cacao à Rungis', 'La **Colline Cacao** : chez vous, une boîte de chocolat en poudre mal fermée peut nourrir des mites.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_la_Colline_cacao_(4),_Rungis.jpg'),
      },
      {
        nom: 'La rue Pirouette et les maisons accolées',
        texte: 'Les pavillons se sont multipliés dans les années **1990**, après les immeubles des décennies 1960 et 1970. Deux maisons mitoyennes partagent un mur, pas forcément la même manière de ranger. Côté garage, on trouvera peut-être des **croquettes** en gros sac ; côté chambre, une couette de plumes en attente d’hiver. Nous passons des unes aux autres sans supposer qu’elles sont liées : deux réserves, deux espèces possibles.',
        photo: photoVille('rungis', 'maisons-pirouette.jpg', 'Maisons mitoyennes à toits de tuiles, volets battants et haies, à Rungis', 'La **rue Pirouette** : dans une maison mitoyenne, la recherche des mites va du garage à la chambre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_17-19_Rue_Pirouette_-_Rungis_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'La plaine de Montjean et son quartier neuf',
        texte: 'Des terres longtemps cultivées, un quartier annoncé en 2016 : ici, on emménage dans du neuf. Les murs n’ont pas de passé, les cartons, si. Une mite arrive alors avec la **farine de l’ancien appartement**, le manteau jamais déballé, le tapis roulé depuis le déménagement. Ouvrir les cartons d’alimentation et de laine en premier, dès l’arrivée, évite d’offrir à des larves un logement tout confort.',
        photo: photoVille('rungis', 'plaine-de-montjean.jpg', 'La rigole gallo-romaine dans la plaine de Montjean, avec le nouveau quartier à l’arrière-plan', 'La **plaine de Montjean** : dans un logement neuf, les mites viennent avec les cartons que l’on tarde à ouvrir.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rigole_gallo-romaine_dans_la_plaine_de_Montjean_(3),_Rungis.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite du sec ou mite du linge : quatre photos pour trancher à Rungis',
    intro: 'Deux insectes portent le même nom courant. L’un visite l’épicerie, l’autre la garde-robe. Regardez la photo, puis l’endroit où vous avez fait votre découverte : les deux doivent concorder.',
    items: [
      {
        nom: 'Celle de l’épicerie',
        texte: 'La **pyrale des fruits secs** mérite son nom : amandes, raisins, noix, elle y prospère, sans négliger farines et céréales. Son aile change de couleur en route, **claire à l’attache, cuivrée ensuite**. L’adulte ne mord pas dans vos provisions, il y dépose sa ponte, entre **100 et 300 œufs**. Les larves font le reste, à l’intérieur du paquet, avant que rien ne se voie de l’extérieur.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, ou pyrale des fruits secs : ses larves vivent dans les denrées sèches.' },
      },
      {
        nom: 'Son passage dans une réserve',
        texte: 'Un papillon mort dans un carton, une farine qui se tient en **grumeaux**, un voile tendu en travers d’un sac : voilà ce que l’on observe au moment d’un inventaire. Une larve mature, **rosée ou blanchâtre**, atteint 12 à 14 mm et grimpe au mur pour se transformer. La trouver en hauteur veut dire que la denrée touchée est plus bas.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans un placard ou un entrepôt, elle appelle un contrôle de tous les lots secs.' },
      },
      {
        nom: 'Celle de la garde-robe',
        texte: 'Un papillon minuscule, **7 à 10 mm**, d’un **jaune doré** régulier, qui disparaît sous un ourlet dès que vous écartez les cintres. **Tineola bisselliella** déteste la lumière et ne se nourrit plus une fois adulte. Ses **40 à 50 œufs** donneront des larves friandes de laine, de soie, de cuir, de feutre, de fourrure ou de plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : petite, dorée, elle quitte la lumière pour l’ombre des cintres.' },
      },
      {
        nom: 'Son passage dans la laine',
        texte: 'Des plages râpées, des trous sans forme, un **fourreau de soie** au creux d’une couture, des grains de la nuance du tissu : les larves ont mangé là. Les vêtements remisés avec des traces de transpiration sont les premiers servis. Une étoffe trouée sans soie, mais jonchée de petites peaux à poils, désigne l’anthrène, cousin de table mais pas de famille.',
        photo: { ...PH_DEGATS, legende: 'Une **laine attaquée** : trous irréguliers et petites crottes, signes d’un textile resté trop longtemps immobile.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui attend nourrit les mites : comment une infestation s’installe chez les Rungissois',
    paras: [
      'Un légume oublié se signale tout seul, il flétrit, il sent, il coule. Un paquet de semoule oublié, lui, reste muet. Sa date peut être bonne, son aspect correct, et des larves y vivent déjà. C’est ce silence du sec qui rend la mite alimentaire si tenace. Un aliment infesté peut l’être **dès l’achat** ; le ménage n’y est pour rien, la durée de stockage y est pour quelque chose.',
      'La chaleur du logement efface les saisons. Le papillon apparaît dès que l’air approche **20 °C** : dans une cuisine chauffée, janvier vaut juin. En parallèle, les larves de la mite des vêtements se plaisent vers **28 °C**, température que peut atteindre un placard voisin d’un radiateur. Voilà pourquoi une penderie étroite et tiède est plus exposée qu’une grande armoire où l’on se sert tous les jours.',
      'À Rungis, les deux mondes se touchent. Une personne peut travailler au milieu des denrées et rentrer chez elle avec un sac de noix ou de riz acheté en quantité. Si c’est votre cas, un geste compte plus que les autres : **diviser**. Plusieurs bocaux fermés limitent la perte à l’un d’eux. Un seul grand sac ouvert offre tout son contenu à la première ponte.',
      'Reste l’immeuble. Dans une résidence, une cuisine soignée peut recevoir les papillons d’une réserve voisine, par la porte ou une gaine. Le bon réflexe est de vérifier chez soi, puis d’en parler, sans accuser. L’université du Kentucky rappelle que l’abondance d’insectes traduit l’**ancienneté** du foyer : le logement où l’on en voit le plus est donc un bon point de départ.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Rungis (94150) : remettre en mouvement, puis assainir',
    etapes: [
      { t: 'Qualifier : sec ou linge ?', x: 'Une photo et deux phrases nous permettent de savoir quelle mite chercher et dans quelle partie du logement. Vous recevez alors un prix : **120 € TTC** au départ pour une pièce, devis gratuit pour un ensemble plus vaste ou un site professionnel (voir le [prix d’un traitement anti-mites](/tarifs/mites)).' },
      { t: 'Faire sortir ce qui dormait', x: 'Le technicien vide avec vous le placard ou la penderie, ouvre les lots, déroule le tapis, monte sur l’escabeau. Les denrées atteintes sont emballées et évacuées, les textiles classés selon leur fragilité. C’est parmi ce que personne n’avait touché depuis des mois que nous cherchons le foyer en premier.' },
      { t: 'Assainir le contenant', x: 'Étagères, rails, plinthes et tapis reçoivent une **aspiration** puis une **vapeur sèche** adaptée au support. Les lainages délicats sont confiés au **froid**. Dans les fentes où des larves se sont réfugiées, un **insecticide ciblé** complète, sans contact avec la nourriture, les vêtements ni les lits.' },
      { t: 'Surveiller la reprise', x: 'Des **pièges à phéromones** indiquent si des mâles volent encore. Chez un professionnel, leurs relevés s’ajoutent au dossier d’hygiène avec notre attestation. Le traitement est assorti d’une **garantie 1 an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Rungis (94150) : cinq scénarios, du placard familial à la palette',
    cas: [
      { t: 'Le chocolat des fêtes retrouvé au printemps', x: 'Imaginons une boîte de pralinés rangée tout en haut, puis des papillons près du plafonnier. L’emballage paraît intact, l’intérieur est tapissé de fils. La boîte part, les voisines s’ouvrent une à une, et nous traitons les fixations du meuble haut, où les cocons ont pu s’accrocher.' },
      { t: 'Le sac de dix kilos acheté pour l’année', x: 'Situation type : riz ou lentilles en grande quantité, à demi consommés, stockés dans l’entrée. Les larves ont circulé du sac aux plinthes. On évacue ce qui est atteint, on assainit la zone, et l’on repart sur des contenants plus petits et fermés.' },
      { t: 'La couette et le plaid du canapé-lit', x: 'Utilisés deux nuits par an, ils passent le reste du temps dans un coffre. Dans ce scénario, les plumes et la laine ont servi de pouponnière. Lavage à chaud si l’étiquette l’admet, froid dans le cas contraire, vapeur sèche et aspiration pour le coffre.' },
      { t: 'La chambre d’hôtel et sa moquette', x: 'Prenons une chambre de la zone hôtelière, avec un lé de moquette en laine éclairci derrière la tête de lit. Le foyer est là, hors de portée du ménage quotidien. Nous intervenons entre deux occupations, puis nous contrôlons la chambre mitoyenne et la lingerie.' },
      { t: 'Le lot suspect dans une réserve professionnelle', x: 'Un sac de fruits à coque présente des toiles à l’ouverture. Il est isolé, ses voisins de palette sont vérifiés, les abords aspirés et traités, denrées retirées au préalable. Des pièges numérotés suivent la zone et l’exploitant garde la trace écrite de l’opération.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Rungis : occupant, bailleur, exploitant, qui prend le traitement en charge ?',
    paras: [
      'Un placard à provisions et une garde-robe appartiennent à celui qui s’en sert. Quand les mites y sont entrées avec vos achats ou vos affaires, la dépense est donc la vôtre, que vous soyez locataire ou propriétaire. En 2018, **65,3 %** des ménages rungissois possédaient leur logement (Wikipédia).',
      'Le bailleur entre en scène si l’infestation précède le bail. L’article 6 de la loi du 6 juillet 1989 lui demande de délivrer un logement exempt d’espèces nuisibles, et service-public.fr mentionne l’absence d’animaux nuisibles parmi les critères de décence. Pour les parties communes d’une résidence, c’est le **syndic** ou le bailleur qui commande, la dépense pouvant être récupérée dans les charges.',
      'Dans un entrepôt, un restaurant ou un hôtel, c’est l’**exploitant** qui doit agir, au titre de l’hygiène des denrées dès lors que l’on manipule des aliments. Notre attestation mentionne l’espèce, les zones et la date. Pour les logements, les situations intermédiaires sont passées en revue dans [cet article sur les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement contre les mites à Rungis ?', a: 'Pour un particulier, **dès 120 € TTC** la pièce traitée, cuisine ou penderie. Pour une réserve, un hôtel ou une maison entière, nous établissons un devis gratuit après avoir vu des photos ou les lieux. Consultez aussi nos [prix mites](/tarifs/mites).' },
    { q: 'Je travaille au marché de Rungis : puis-je ramener des mites à la maison ?', a: 'Avec des légumes ou du poisson, ce n’est pas le menu de la mite alimentaire. Avec des noix, des graines, du riz ou des épices, c’est possible, comme après n’importe quel achat. Examinez le sac et transvasez son contenu dans des récipients étanches.' },
    { q: 'Les fruits frais posés sur mon plan de travail attirent-ils les mites ?', a: 'Les sources que nous suivons ne citent que des denrées sèches. De petits insectes autour d’une corbeille de fruits mûrs sont donc probablement autre chose. Une photo nous permet de vous répondre, et l’outil [identifier un nuisible](/identifier-nuisible) aussi.' },
    { q: 'Une réserve proche du MIN doit-elle surveiller les mites toute l’année ?', a: 'Si elle abrite des produits secs, oui. À une vingtaine de degrés, des papillons peuvent apparaître en toute saison. Des pièges à phéromones, relevés à intervalles réguliers, signalent les mâles avant que les toiles ne soient visibles dans les sacs.' },
    { q: 'J’emménage à Montjean dans un logement neuf : comment éviter d’y amener des mites ?', a: 'Finissez ou contrôlez les denrées ouvertes avant le départ. Lavez ou faites nettoyer les lainages avant de les emballer. À l’arrivée, videz d’abord les cartons de cuisine et de penderie. Quant au tapis, examinez-en l’envers avant de le dérouler dans une chambre.' },
    { q: 'Ma cave du village est fraîche : un tapis y est-il à l’abri des mites ?', a: 'Moins que vous ne le pensez. La fraîcheur ralentit les insectes, elle ne les supprime pas, et l’obscurité leur convient. Un vieux tapis entreposé à la cave fait partie des sources citées par l’université du Kentucky. Nettoyé et emballé hermétiquement, il court moins de dangers.' },
    { q: 'Le cacao en poudre peut-il vraiment contenir des larves ?', a: 'Oui, tout comme les tablettes et les pralinés. Le cacao et le chocolat appartiennent au régime de la pyrale des fruits secs. Cherchez des fils contre les parois de la boîte. Si vous en voyez, jetez le contenu dans un sac fermé et lavez la boîte à part.' },
    { q: 'Traitez-vous les hôtels et les bureaux de la zone d’activités ?', a: 'Oui, à des horaires compatibles avec votre exploitation. Dans un hôtel, l’attention se porte sur les moquettes, les couvertures et la lingerie. Dans des bureaux, sur la kitchenette et le distributeur de grignotages. Chaque intervention donne lieu à une attestation.' },
    { q: 'Que faire des aliments secs non touchés ?', a: 'Les garder, dans des bocaux ou des boîtes à joint. Ouvrez toutefois chaque sachet et regardez-le à la lumière. Conserves et bocaux scellés ne posent pas de problème. Pour une petite quantité douteuse, la congélation pendant quatre jours à −18 °C est une solution.' },
    { q: 'Pourquoi des chenilles sur le mur alors que mes paquets paraissent propres ?', a: 'Elles ont quitté l’un d’eux pour se transformer, et montent tisser leur cocon en haut du mur. Vérifiez les réserves auxquelles vous ne pensez pas : thé, épices, croquettes, déco en épis. Notre article sur les [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) en dresse la liste.' },
    { q: 'La mite des vêtements s’attaque-t-elle à la nourriture ?', a: 'Non. Elle se développe sur des matières animales, laine, soie, plume, fourrure, cuir ou feutre. La confusion vient du mot « mite », employé pour les deux. Le guide [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les compare point par point.' },
    { q: 'Porter ses vêtements protège-t-il vraiment des mites ?', a: 'Oui, dans une large mesure : les habits qui servent régulièrement sont rarement attaqués. Ils bougent, prennent la lumière et passent au lavage. Ceux que vous remisez doivent partir propres, dans une housse bien fermée.' },
    { q: 'Doit-on craindre des piqûres ou une maladie ?', a: 'Les mites ne piquent pas, et aucune maladie connue ne leur est imputée. Des personnes allergiques peuvent en revanche réagir à la mite des vêtements. Si quelqu’un chez vous présente des symptômes, demandez conseil à un médecin.' },
    { q: 'Le froid d’un congélateur suffit-il pour une laine infestée ?', a: 'Oui pour la pièce elle-même, si vous respectez les conditions : sac étanche, entre −18 et −20 °C, au moins **deux semaines**. L’armoire, la moquette et les autres lainages doivent être examinés en même temps, sans quoi le vêtement sain retourne au milieu des larves.' },
    { q: 'Que pensez-vous des boules antimites et du bois de cèdre ?', a: 'Rien de bon pour une infestation déclarée. Le cèdre n’est que rarement efficace selon l’université du Kentucky. Le paradichlorobenzène de certaines boules anciennes est interdit comme biocide dans l’Union européenne depuis 2008. Misez plutôt sur le tri, le lavage et le traitement du meuble.' },
    { q: 'Un traitement sans insecticide est-il possible ?', a: 'Dans une cuisine ou une penderie peu touchée, c’est notre premier choix : tri, aspiration, vapeur sèche, froid. L’insecticide n’intervient que dans des fentes, si les larves s’y sont dispersées. Il ne touche ni les denrées, ni les textiles, ni la literie.' },
    { q: 'Au bout de combien de temps peut-on remplir les placards ?', a: 'Après une vapeur sèche, dès que les surfaces sont sèches et refroidies. Après un insecticide ciblé, à l’échéance donnée par le technicien. Profitez de l’intervalle pour préparer des contenants fermés : remettre des sachets ouverts dans un meuble propre serait dommage.' },
    { q: 'Que se passe-t-il si je revois un papillon ?', a: 'Un seul, dans les semaines qui suivent, peut sortir d’un cocon ancien. Regardez si les pièges se remplissent ou si de nouveaux fils apparaissent. Dans ce cas, la garantie d’un an nous amène à rechercher ce qui reste et à traiter de nouveau si besoin.' },
    { q: 'Quelles communes autour de Rungis couvrez-vous pour les mites ?', a: 'Nos techniciens interviennent pour les [mites à Chevilly-Larue](/mites/chevilly-larue), les [mites à Thiais](/mites/thiais) et les [mites à Fresnes](/mites/fresnes), entre autres. L’ensemble de la démarche figure sur la page [traitement des mites en Île-de-France](/services/mites).' },
    { q: 'Comment obtenir la visite d’un exterminateur en dehors des heures de bureau ?', a: 'Téléphonez au **07 68 07 72 19** ou laissez un message WhatsApp avec une photo. Nous travaillons 7 jours sur 7, sans majoration le soir ni le week-end. Dites-nous si vous préférez un véhicule banalisé, c’est possible sur demande.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Rungis', 'logement, marché, Colline Cacao, plaine de Montjean'),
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
      titre: 'Se débarrasser des mites à Rungis (94150) : 7 idées simples, du sec au linge',
      points: [
        '**Le frais n’est pas en cause** : cherchez du côté des denrées sèches et entamées.',
        '**Le linge qui dort** intéresse la mite des vêtements, pas celui que vous portez.',
        '**Écraser les papillons** ne change rien tant que la source reste en place.',
        '**Un traitement complet** associe tri, aspiration, vapeur sèche, froid et, au besoin, insecticide dans les fentes.',
        '**Un prix lisible** : traitement dès 120 € TTC pour une pièce, devis gratuit pour un site professionnel ([barème](/tarifs/mites)).',
        '**Des horaires souples** : 7j/7, **urgence** acceptée le soir et le week-end sans surcoût.',
        '**Un an de garantie** et une attestation pour vos dossiers.',
      ],
    },
    barometre: 'Chaque chiffre de cette page est rattaché à une source ouverte, mentionnée plus bas. Si vos soucis concernent la garde-robe, poursuivez avec notre dossier sur [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Dans une réserve, plusieurs insectes se ressemblent quand ils sont morts et secs. Notre page [identifier un nuisible](/identifier-nuisible) aide à faire un premier tri en images.',
    methodes: {
      titre: 'Quel traitement pour l’élimination des mites à Rungis : placard, tapis ou rayonnage ?',
      intro: 'Une cuisine de famille se traite en silence un samedi, une réserve pendant une pause d’activité. Les techniques sont identiques, l’organisation du traitement change.',
      items: [
        { t: 'Trier et évacuer', x: 'Séparer le sain, le douteux et l’atteint, puis sortir ce dernier dans un emballage clos. Dans un stock, le lot est identifié et isolé avant toute autre opération.' },
        { t: 'Aspirer', x: 'Poudre de farine, soie, larves, débris : l’aspiration prive les survivantes de nourriture. Elle vise les pieds de rayonnage, les rainures et les revers de tapis.' },
        { t: 'Passer la vapeur sèche', x: 'Pas de résidu, peu d’eau : un atout près des denrées, une fois celles-ci retirées. Efficace au contact, elle n’a pas d’effet une fois la surface refroidie.' },
        { t: 'Confier au froid', x: 'La réponse aux belles laines, aux fourrures et aux plumes, entre −18 et −20 °C, pendant deux semaines ou plus. Le sac étanche est obligatoire.' },
        { t: 'Cibler, puis piéger', x: 'L’insecticide va dans les interstices, appliqué par un technicien Certibiocide. Les pièges à phéromones, eux, mesurent : ils ne retiennent que des mâles et n’ont pas vocation à nettoyer un local.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Rungis : ce que particuliers et professionnels y trouvent',
      items: [
        { t: 'Deux métiers en un', x: 'La même équipe sait traiter une penderie de chambre et une réserve d’épicerie, avec les précautions propres à chacune.' },
        { t: 'Des créneaux qui suivent les vôtres', x: 'Aube, soirée, dimanche : une ville où l’on travaille tôt a besoin de techniciens qui s’adaptent, au même prix.' },
        { t: 'La source avant le produit', x: 'Nous cherchons le lot, le carton ou le lainage en cause. L’insecticide n’est qu’un complément, limité aux fentes.' },
        { t: 'Un devis sans surprise', x: 'Photos, échange, montant : vous décidez en connaissance de cause, à partir de 120 € TTC pour une pièce.' },
        { t: 'Des documents exploitables', x: 'Attestation avec espèce, zones et date, utile à un bailleur, un syndic ou lors d’un contrôle d’hygiène.' },
        { t: 'Une suite prévue', x: 'Pièges de contrôle, conseils de stockage et garantie d’un an, au cas où un cocon aurait échappé à tout le monde.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Rungis : bloquer le lot, préserver les indices',
      faire: [
        'Isoler la **denrée suspecte** dans un sac fermé, étiquette visible.',
        'Prendre en photo la **toile**, la **larve** ou le **trou**.',
        'Passer en revue ce qui n’a pas bougé **depuis des mois**.',
        'Enfermer séparément **plumes et lainages** douteux.',
        'Prévenir le **responsable de la réserve**, si le problème est au travail.',
      ],
      eviter: [
        'Offrir ou revendre un aliment **sans l’avoir ouvert**.',
        'Traiter un local alimentaire à l’**aérosol** en présence de denrées.',
        'Accuser les **produits frais** et négliger le placard à épices.',
        'Entasser les textiles atteints dans la **buanderie**.',
        'Commander un nouveau stock **avant le traitement**.',
      ],
      note: 'Si la laine est trouée mais qu’aucune soie n’apparaît, une autre larve est sans doute à l’œuvre : [tout savoir sur l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Rungis, le prix d’un traitement contre les mites n’est pas le même pour un placard de cuisine et pour une réserve de plusieurs travées. Dans les deux cas, il est annoncé à l’avance, sur photos ou après visite.',
    garantie: {
      titre: 'Mites à Rungis : une garantie d’un an pour les stocks de famille comme pour les textiles',
      paras: [
        'Un traitement réussi se juge à ce qui ne revient pas. Quelques adultes tardifs peuvent encore éclore, venus de cocons formés avant notre passage. Laissez les pièges en place, notez les dates, et continuez à fermer vos contenants.',
        'Une toile neuve dans un bocal, une larve au plafond, un lainage de nouveau grignoté : appelez sans attendre. Pendant **douze mois**, nous revenons examiner la zone et traiter de nouveau si besoin. Cette garantie va de pair avec des denrées sous joint et des lainages propres au moment du rangement.',
      ],
    },
    pros: {
      titre: 'Professionnels à Rungis : protéger le stock sec, la lingerie et le vestiaire des mites',
      intro: 'Marché, logistique, centre commercial Belle Épine, hôtels, restaurants d’entreprise : la commune concentre des métiers qui ne peuvent pas se permettre un lot infesté. Nous intervenons sur devis, avec attestation.',
      items: [
        { t: 'Grossistes et logisticiens', x: 'Inspection des denrées sèches par travée, isolement des lots, traitement des rayonnages vides, pièges numérotés. Le tout planifié entre deux mouvements de marchandises.' },
        { t: 'Restauration d’entreprise', x: 'Réserve sèche, chariots, étagères hautes : le règlement (CE) n° 852/2004 impose des procédures de maîtrise des nuisibles, que notre passage documente.' },
        { t: 'Hôtels', x: 'Moquettes, couvertures, rideaux de laine, stock d’oreillers : nous contrôlons les chambres peu louées et la lingerie, puis traitons entre deux séjours.' },
        { t: 'Boutiques et services', x: 'Prêt-à-porter, animalerie, épicerie : à chaque réserve sa mite. Nous venons avant l’ouverture. Les autres prestations sont détaillées dans l’espace [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Faire tourner ses réserves : la prévention des mites à Rungis après l’élimination',
      items: [
        { t: 'Premier entré, premier sorti', x: 'La règle des magasiniers fonctionne à la maison : le paquet ancien devant, le neuf derrière.' },
        { t: 'Fractionner les gros achats', x: 'Quatre bocaux de riz plutôt qu’un sac ouvert. Si l’un est touché, les trois autres sont sauvés.' },
        { t: 'Donner une date de retour au linge', x: 'Chaque lainage remisé est nettoyé, enfermé, puis ressorti à une date notée. Ce qui ne ressort jamais mérite une nouvelle vie, ailleurs.' },
        { t: 'Aspirer sous ce qui ne bouge pas', x: 'Canapé, coffre, buffet, rayonnage : l’embout plat passe dessous à chaque grand ménage, tapis retourné compris.' },
        { t: 'Garder l’œil sur les faux inertes', x: 'Fleurs sèches, épis décoratifs, graines de la mangeoire : ils ont l’air de décor ou de matériel, ce sont aussi des repas.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Rungis (94150) : quand un stock ou un départ ne peut pas attendre',
      paras: [
        'Une livraison bloquée, une chambre à relouer, un placard de cantine envahi, ou simplement un salon où les papillons tournent au moment du dîner : une **urgence** se mesure à ce qu’elle vous coûte. Nous répondons tous les jours, sans majoration de soirée ni de dimanche.',
        'Le **07 68 07 72 19** vous met en relation avec l’équipe, et WhatsApp reçoit vos photos. Vous saurez quoi isoler, quoi laisser en place et combien prévoir. Le technicien quitte Saint-Maurice avec de quoi traiter le placard comme la penderie.',
      ],
    },
    mairieNote: 'La **mairie de Rungis** n’assure pas l’élimination des mites dans un logement ou une entreprise. L’occupant, le **bailleur**, le **syndic** ou l’**exploitant** doit faire appel à un professionnel. Un local abandonné dont les insectes gagnent les voisins peut, lui, être signalé au service d’hygiène.',
  },
}

export default fiche
