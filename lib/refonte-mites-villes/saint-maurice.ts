// Mites à Saint-Maurice (25/12/2026). Angle : une ville en pente, du grenier du plateau à la cave des quais ; textiles d’abord.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-maurice.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94069', 'Saint-Maurice')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un manteau de laine percé au col, une chenille minuscule qui grimpe au mur de la cuisine : à Saint-Maurice, vos voisins désinsectiseurs s’en occupent. Notre base est dans la commune. Envoyez une photo, nous nommons la mite, puis nous cherchons d’où elle part, des combles jusqu’à la cave.',
  societe: {
    titre: 'Mites à Saint-Maurice (94410) : votre société de désinsectisation est dans la commune',
    paras: [
      'Nous n’avons ni pont ni périphérique à franchir : Allo Nuisible IDF est installé à **Saint-Maurice** même. Pour une affaire de mites, cette proximité sert surtout à une chose, prendre le temps. Notre **société de désinsectisation** n’asperge pas un placard au hasard : elle ouvre la trappe du grenier, retourne le tapis, demande ce qu’il y a dans la cave, puis choisit le traitement.',
      'La commune est petite, **1,45 km²** pour **14 506 habitants** (Insee), mais elle a du relief. En haut, le plateau de **Gravelle** touche le bois de Vincennes ; en bas, la ville suit la **Marne** sur plus de 3 km (Wikipédia). Nos recherches suivent la même pente. Sous les toits, nous pensons aux plumes et aux vieilles couvertures, donc à la **mite des vêtements**. Près des cuisines et des réserves, nous pensons farine, riz et croquettes, donc à la **mite alimentaire**.',
      'Ces deux papillons ne sont pas interchangeables : traiter l’un ne change rien à l’autre. Et un troisième larron, l’anthrène, perce les mêmes lainages sans jamais tisser de soie ; nous lui consacrons une page, [anthrènes à Saint-Maurice](/anthrenes/saint-maurice). Vos techniciens **Certibiocide** se déplacent 7j/7, soirée et week-end compris, au même prix.',
    ],
  },
  chiffres: [
    { valeur: '10 019', texte: 'habitants par km² à Saint-Maurice : dans une ville aussi serrée, une cuisine n’est jamais bien loin de celle du voisin.', source: GEO },
    { valeur: '7 à 10 mm', texte: 'la taille d’une mite des vêtements adulte, moins qu’un ongle : on repère ses dégâts bien avant de la voir.', source: WIKI_TINEOLA },
    { valeur: '40 à 50 œufs', texte: 'déposés par une femelle de mite des vêtements : une seule écharpe oubliée peut nourrir toute une génération.', source: UKY_609 },
    { valeur: '12 à 14 mm', texte: 'la longueur d’une larve de mite alimentaire prête à quitter vos paquets pour grimper vers le plafond.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Du plateau à la Marne : où les mites s’installent à Saint-Maurice',
    intro: 'Plateau, Centre, Val d’Osne, Ancienne gendarmerie, Gravelle, Écluse, Panoramis : sept quartiers sur une bande étroite. Nous les avons regroupés selon ce qu’une mite y trouve à manger, en descendant vers l’eau.',
    zones: [
      {
        nom: 'Le Plateau et Gravelle, la mite vient du toit',
        texte: 'Au contact du **bois de Vincennes**, des maisons à lucarnes et de petites résidences. Un oiseau niche sous une tuile, élève sa couvée, s’en va ; restent des plumes et du duvet. L’université du Kentucky range ce **nid abandonné** parmi les points de départ des mites des vêtements. Les larves passent des combles à la chambre du dessous, et l’on accuse l’armoire. Ici, notre visite commence donc par une lampe et un escabeau.',
        photo: photoVille('saint-maurice', 'avenue-de-gravelle.jpg', 'Deux maisons accolées en brique, avec lucarnes et toit d’ardoise, avenue de Gravelle', '**Avenue de Gravelle** : derrière ce type de lucarne, un ancien nid ou une malle de lainages peut entretenir des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Jumel%C3%A9es_118-119_Avenue_Gravelle_-_Saint-Maurice_(FR94)_-_2021-02-16_-_1.jpg'),
      },
      {
        nom: 'Le Val d’Osne et l’Ancienne gendarmerie, armoires de famille',
        texte: 'Maisons et résidences se partagent ces rues. Dans une demeure gardée longtemps, les textiles s’accumulent : couvertures de laine, tapis hérité, manteau que personne ne met plus. Or la mite des vêtements dédaigne ce que l’on porte régulièrement et s’attaque à **ce que l’on ne déplace pas**. Nous demandons d’ouvrir la housse que personne n’a ouverte depuis dix ans : c’est elle qui parle.',
        photo: photoVille('saint-maurice', 'rue-du-val-d-osne.jpg', 'Une maison à l’angle de la rue du Val-d’Osne, son bow-window en bois et ses lucarnes', '**Rue du Val-d’Osne** : dans une maison ancienne, les larves préfèrent les lainages qui dorment à ceux que l’on porte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_53_Rue_Val_Osne_-_Saint-Maurice_(FR94)_-_2021-01-30_-_1.jpg'),
      },
      {
        nom: 'Le Centre et le quai de la République, cuisines d’immeuble',
        texte: 'Entre la rivière et l’**A4**, des immeubles anciens et récents, des cuisines l’une au-dessus de l’autre. La **mite alimentaire** y prospère si un placard reste tiède : au-dessus d’un four, contre un réfrigérateur, près d’une colonne d’eau chaude. Comme le papillon sait voler, la porte palière ne l’arrête pas longtemps. Nous vérifions vos réserves, puis nous vous conseillons d’en toucher un mot aux voisins de palier.',
        photo: photoVille('saint-maurice', 'quai-de-la-republique.jpg', 'Vue du quai de la République à Saint-Maurice', 'Le **quai de la République** : dans les cuisines d’immeuble, la mite alimentaire profite de chaque placard tiède.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_R%C3%A9publique_-_Saint-Maurice_(FR94)_-_2021-01-30_-_1.jpg'),
      },
      {
        nom: 'L’Écluse et le Moulin des Corbeaux, caves et celliers',
        texte: 'Le long du **chemin du Moulin des Corbeaux**, on descend au sous-sol ce qui encombre l’étage : tapis d’hiver, sacs de couchage en plume, provisions achetées en gros. Le même local peut alors héberger **les deux mites à la fois**, chacune dans son coin. Quand un client nous parle de papillons en haut et de trous en bas, nous ne cherchons pas une seule cause, mais deux.',
        photo: photoVille('saint-maurice', 'moulin-des-corbeaux.jpg', 'Un immeuble parmi les arbres au Moulin des Corbeaux', 'Le **Moulin des Corbeaux** : une cave où l’on range à la fois un tapis et du riz peut abriter les deux espèces de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Corbeaux_-_Saint-Maurice_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Le Panoramis et les hôpitaux, neuf ou collectif',
        texte: 'Au **Panoramis**, des immeubles ont remplacé pavillons et bureaux à partir de 2017 (Wikipédia). Un appartement neuf n’a pas de mites ; vos cartons, eux, peuvent en apporter. À l’autre bout du spectre, les grands établissements de soins, dont l’**hôpital Esquirol**, posent la question des cuisines et des lingeries collectives. Deux mondes, un réflexe : contrôler ce qui entre, sac après sac, avant de le ranger.',
        photo: photoVille('saint-maurice', 'chapelle-hopital-esquirol.jpg', 'Façade de la chapelle de l’hôpital Esquirol', 'La **chapelle de l’hôpital Esquirol** : dans un site collectif, réserves de denrées et linge de laine se surveillent séparément.', '74laprune', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chapelle_hopital_St-Maurice.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite avez-vous à Saint-Maurice ? Le test en quatre images',
    intro: 'Éteignez, attendez un peu, puis rallumez. Le papillon qui tourne autour du plafonnier est sans doute alimentaire ; celui qui file se cacher dans un pli est celui des vêtements. Les photos ci-dessous confirment.',
    items: [
      {
        nom: 'Pyrale posée : deux tons sur une même aile',
        texte: 'C’est la **mite alimentaire**. L’avant de l’aile est gris clair, l’arrière tire sur le cuivre, comme trempé dans du thé. Elle se tient sur un mur, une porte de placard, un carrelage. Pour exister sous cette forme, il lui faut environ **20 °C** : un logement chauffé la laisse donc se reproduire en plein hiver. Si vous en voyez une chaque soir, un paquet est habité.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** posée : base grise, extrémité cuivrée, un dessin que la mite des vêtements n’a jamais.' },
      },
      {
        nom: 'Pyrale morte : le témoin du fond de placard',
        texte: 'Une aile, un corps desséché derrière les boîtes : c’est maigre, mais cela suffit à identifier. Poursuivez la fouille autour d’elle. Une farine qui tient en paquet quand on incline le sachet, un voile blanc sous le couvercle, des grains agglomérés trahissent les larves. L’université du Kentucky ajoute une règle simple : **plus on compte d’insectes, plus l’infestation est vieille**.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale sans vie** : gardez-la dans un petit sachet, elle nous sert de preuve pour l’identification.' },
      },
      {
        nom: 'Teigne dorée : celle qui fuit la lampe',
        texte: 'Unie, blonde, brillante, pas plus longue qu’un grain de riz : voici la **mite des vêtements**. Elle ne se nourrit pas une fois adulte et ne cherche qu’un endroit sombre où pondre. On la surprend en décrochant un manteau. Sa larve, blanc crème, peut atteindre environ **1,3 cm** et ronge la laine, le feutre, la soie ou le cuir, à l’abri d’un fourreau.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré dans un pli, puis plus rien, car elle court se remettre à l’ombre.' },
      },
      {
        nom: 'Laine rasée, soie, grains colorés',
        texte: 'Passez le doigt sur le tissu : une mite des vêtements ne fait pas que des trous, elle **tond** aussi la surface. Près de la zone abîmée, on trouve des fourreaux de soie et de petites crottes teintées comme la laine mangée. Col, ourlet, couture : elle commence là où la transpiration est restée. Si vous ne voyez que des peaux velues et aucun fil, l’anthrène est plus probable.',
        photo: { ...PH_DEGATS, legende: '**Laine attaquée** : la surface est rongée par endroits, et les grains sombres sont les déjections des larves.' },
      },
    ],
  },
  local: {
    titre: 'Trois étages, trois sources : comprendre une invasion de mites à Saint-Maurice',
    paras: [
      '**Sous le toit.** Le grenier est l’endroit que l’on visite le moins, et la mite des vêtements aime précisément qu’on la laisse tranquille. Laine de matelas, costume rangé sous plastique percé, plumes d’un nid vide : tout est comestible pour ses larves. Elles se développent au mieux autour de **28 °C** (Wikipédia), une température ordinaire sous une couverture d’ardoises en été. Une maison du plateau peut ainsi nourrir ses mites sans qu’un seul papillon n’ait été vu dans les pièces habitées.',
      '**À l’étage de vie.** La cuisine reçoit chaque semaine des paquets venus d’ailleurs. L’un d’eux peut contenir des œufs invisibles, pondus avant l’achat. Farine complète, muesli, semoule, amandes, cacao, tisanes : la liste des aliments acceptés est longue. Tout se joue ensuite sur l’emballage. Une larve traverse un sachet mince ; elle reste prisonnière d’un pot vissé. Une couronne d’épis de blé accrochée au mur compte aussi comme garde-manger, même si personne n’y pense.',
      '**Au sous-sol.** Près de la Marne, la cave recueille le surplus. Un carton de lainages posé là « pour l’hiver » y reste parfois trois hivers. Entre-temps, une génération de mites des vêtements a pu en remplacer une autre, puisque leur cycle peut aussi bien durer un mois que deux ans. Remonter ce carton d’un coup, c’est offrir un ascenseur aux larves. Ouvrez-le en bas, à la lumière, ou envoyez-nous sa photo.',
      'Ce trajet vertical explique un échec classique : on nettoie très bien **un seul niveau**. La chambre est impeccable, le grenier non ; la cuisine est en bocaux, la réserve de croquettes non. Notre rôle est de relier les étages entre eux et de trouver celui qui réalimente les autres, avant de décider du moindre traitement.',
    ],
  },
  intervention: {
    titre: 'Notre traitement anti-mites à Saint-Maurice (94410), de la photo au contrôle',
    etapes: [
      { t: 'Votre message', x: 'Une image du papillon, du ver ou du tissu abîmé, et votre étage. Nous répondons avec un nom d’insecte et un tarif : **dès 120 € TTC pour une pièce**, cuisine ou penderie, et un devis gratuit si la maison entière est concernée. Le détail figure sur notre page [prix d’un traitement contre les mites](/tarifs/mites).' },
      { t: 'La visite, de haut en bas', x: 'Nous suivons les indices : soie, crottes, cocons, papillons au repos. Combles si une trappe existe, penderies, envers des tapis, placards démontables, puis cave ou cellier. Le but est de désigner **la** source, pas de soupçonner toute la maison.' },
      { t: 'L’élimination', x: 'Ce qui est perdu part en sac fermé. Le reste est aspiré à la buse fine, puis passé à la **vapeur sèche** quand la matière l’accepte. Les lainages précieux relèvent du **froid**. Un **insecticide** réservé aux professionnels peut compléter dans les interstices, loin des denrées, des vêtements et de la literie.' },
      { t: 'La vérification', x: 'Un **piège à phéromones** reste sur place et sert de témoin : s’il se remplit encore, nous le savons vite. Vous gardez un compte rendu, une attestation si un propriétaire l’attend, et une **garantie d’un an** avec retour du technicien si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Maurice (94410) : cinq cas d’école',
    cas: [
      { t: 'Le grenier du plateau qui infeste les chambres', x: 'Situation type : trois pulls percés dans deux chambres différentes, aucune larve dans les penderies. Au-dessus, un nid vide coincé contre une poutre. On retire le nid une fois les oiseaux partis, on aspire les combles, on traite les passages, puis on nettoie les armoires. L’ordre compte autant que la méthode.' },
      { t: 'Le duvet de camping rangé au sous-sol', x: 'Garniture en plume, sac de toile, trois ans sans sortie : imaginons une housse pleine de fourreaux de soie. La pièce est isolée sous plastique étanche, traitée au froid si elle en vaut la peine, et le box est aspiré. Nous regardons aussi les box mitoyens par la grille.' },
      { t: 'La cuisine vidée, nettoyée, et toujours des papillons', x: 'Les larves avaient déjà quitté les paquets. Elles terminent leur métamorphose sous un plan de travail, dans une rainure ou un angle de mur. Tant que ces cocons restent, il en sort des adultes. Le technicien les cherche un par un, à l’aspirateur et à la vapeur.' },
      { t: 'L’emménagement dans un immeuble récent', x: 'Murs neufs, cuisine neuve, et une mite au bout d’un mois. Le plus logique est de regarder du côté du déménagement : un sac de riz, le tapis du salon, le panier du chien. Nous examinons les affaires avant de toucher au logement.' },
      { t: 'La réserve d’une collectivité', x: 'Une cuisine collective ne peut pas simplement jeter et recommencer. Nous établissons avec le responsable la liste des lots à retirer, nous traitons le local hors présence de denrées et nous laissons un relevé écrit du traitement, utile lors d’un contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Saint-Maurice : qui prend le traitement à sa charge ?',
    paras: [
      'Première question à se poser : **depuis quand** ? Si les mites sont arrivées après vous, avec un tapis acheté ou un paquet de céréales, la dépense revient en principe à celui qui habite les lieux, locataire comme propriétaire occupant.',
      'Si elles vous attendaient, c’est l’inverse. L’article 6 de la **loi du 6 juillet 1989** met à la charge du bailleur la remise d’un logement sans infestation d’espèces nuisibles et parasites. Relevez les indices dès l’état des lieux : cocons dans les rails de placard, moquette rongée le long d’une plinthe, papillons morts dans un luminaire. Un courrier daté pèse davantage qu’un appel.',
      'Troisième cas, la source est **commune** : combles de l’immeuble, local à vélos où traîne un vieux tapis, vide-ordures. Le syndic mandate alors l’intervention, dont le coût entre dans les charges récupérables. Pour les situations mixtes, lisez [qui paie quand il y a des nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie). Notre attestation indique où le foyer a été trouvé, ce qui évite de longs échanges.',
    ],
  },
  faq: [
    { q: 'Votre base est à Saint-Maurice : qu’est-ce que cela change pour des mites ?', a: 'Un déplacement très court, donc un rendez-vous plus facile à caler et un retour simple si le piège témoin se remplit. Le prix, lui, suit la même grille que partout : **dès 120 € TTC** pour une pièce, devis gratuit au-delà.' },
    { q: 'Les oiseaux du bois de Vincennes peuvent-ils être à l’origine de mites dans ma maison du plateau ?', a: 'Les oiseaux eux-mêmes, non. Leur **nid**, une fois abandonné sous votre toiture, oui : plumes et débris nourrissent les larves de la mite des vêtements. Tant qu’il est occupé, on n’y touche pas. Vide, il se retire et l’accès se referme.' },
    { q: 'Je stocke mes affaires dans une cave près de l’Écluse : que faut-il remonter en priorité ?', a: 'Tout ce qui a poussé sur un animal : laine, feutre, plume, fourrure, cuir. Le coton propre et le synthétique attirent très peu les larves. Contrôlez chaque pièce avant de la rapporter à l’étage, et isolez dans un sac bien clos celles qui portent des fils de soie.' },
    { q: 'Mon appartement du Panoramis est récent et j’ai déjà des mites alimentaires : est-ce un défaut de construction ?', a: 'Il y a peu de chances. La mite alimentaire arrive dans un paquet ou par une fenêtre ouverte, pas par le béton. Cherchez du côté des provisions emportées lors du déménagement. Si plusieurs logements de la résidence sont touchés, signalez-le au gestionnaire.' },
    { q: 'Traitez-vous les maisons à plusieurs niveaux de l’avenue de Gravelle en une seule visite ?', a: 'Nous inspectons tous les niveaux accessibles le même matin ou le même après-midi, puis nous traitons ceux où des indices existent. Une maison entière se fait **sur devis**, car la surface de tapis et de combles compte plus que le nombre de pièces.' },
    { q: 'Le bruit de l’A4 m’oblige à garder les fenêtres fermées : les mites s’en trouvent-elles mieux ?', a: 'Une pièce tiède, calme et peu aérée leur convient, mais ce n’est pas la cause. Sans laine sale ni denrée ouverte, elles n’ont rien à manger. Aérer quand c’est possible, déplacer les meubles et secouer les housses dehors les dérange davantage.' },
    { q: 'Intervenez-vous dans une cuisine d’établissement de soins ou d’école à Saint-Maurice ?', a: 'Oui, sur devis et aux heures creuses. Les denrées sont retirées avant l’application, les pièges sont repérés sur un plan, et l’équipe reçoit un compte rendu. Voir aussi notre page [professionnels](/professionnels).' },
    { q: 'Le concierge de ma résidence du Val d’Osne a vu des papillons dans le local commun : qui prévenir ?', a: 'Le syndic, par écrit, avec une photo et l’emplacement exact. Un tapis abandonné ou des sacs de graines dans un local partagé peuvent alimenter plusieurs logements. Le traitement d’un seul appartement laisserait la source intacte.' },
    { q: 'Quel est le premier signe d’une mite des vêtements ?', a: 'Rarement le papillon. On remarque plutôt une zone plus fine sur un pull, un petit fourreau accroché au col, un tapis qui se dégarnit sous un meuble. Notre dossier sur les [mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention) montre où regarder.' },
    { q: 'Pourquoi mes pulls portés chaque semaine sont-ils intacts ?', a: 'Parce qu’on les bouge, qu’on les lave et qu’ils voient la lumière. Les larves ont besoin de calme pendant des semaines. Elles s’en prennent donc au costume de cérémonie ou au bonnet de ski, pas au gilet du quotidien.' },
    { q: 'Une mite alimentaire peut-elle trouer mon manteau ?', a: 'Non. Elle vit de denrées sèches, pas de laine. Si vous avez des papillons en cuisine **et** des trous dans la penderie, il y a deux infestations à traiter, ce qui arrive. Le [comparatif des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à ne pas les mélanger.' },
    { q: 'Comment les mites sont-elles entrées dans un paquet jamais ouvert ?', a: 'Soit les œufs s’y trouvaient avant l’achat, soit une jeune larve a percé le film ou suivi une soudure mal fermée. Un emballage neuf n’est donc pas une preuve d’innocence. Regardez les coins et la couture du sachet à contre-jour.' },
    { q: 'Que valent les plaquettes de cèdre et les vieilles boules blanches ?', a: 'Peu de chose sur une infestation. L’université du Kentucky juge le cèdre rarement efficace. Les boules au **paradichlorobenzène** ne sont plus admises comme biocide dans l’Union européenne depuis 2008. Un parfum masque l’odeur du placard, il ne tue pas les larves dans la couture.' },
    { q: 'Le passage au sèche-linge peut-il sauver un pull infesté ?', a: 'La chaleur d’un sèche-linge, un lavage chaud ou un nettoyage à sec tuent œufs et larves, si l’étiquette du vêtement le permet. Cela sauve la pièce, pas l’armoire : le bois, les rails et le tapis voisin demandent leur propre traitement.' },
    { q: 'Le congélateur de la maison convient-il pour un châle en soie ?', a: 'Oui, s’il descend réellement entre **−18 et −20 °C** et si vous êtes patient : deux semaines au minimum, préconise English Heritage. Le châle doit être dans un sachet hermétique, et y rester jusqu’à ce qu’il soit revenu à la température de la pièce.' },
    { q: 'Vais-je retrouver du produit sur mes assiettes ou mes oreillers ?', a: 'Non : la vaisselle et la literie sortent de la zone avant l’application, et l’insecticide va dans les fissures, à l’endroit où les larves se cachent. Le technicien vous indique quand vous pouvez remettre la pièce en service. Il existe aussi des traitements sans insecticide, à la vapeur et au froid.' },
    { q: 'J’ai des plaques sur les bras depuis que j’ai vu des mites : est-ce lié ?', a: 'Elles ne piquent pas. La mite des vêtements peut provoquer des réactions allergiques chez certaines personnes, ce qu’un médecin saura évaluer. Des boutons alignés au réveil orientent plutôt vers les [punaises de lit](/punaises-de-lit/saint-maurice), et des démangeaisons aux chevilles vers les [puces](/puces/saint-maurice).' },
    { q: 'Faut-il quitter l’appartement pendant le traitement contre les mites ?', a: 'Pour l’aspiration et la vapeur, non, il suffit de libérer la pièce. Si un insecticide est appliqué, vous attendez le délai indiqué par le technicien avant d’y revenir, enfants et animaux compris. Prévenez-nous si vous avez un aquarium ou un oiseau.' },
    { q: 'Venez-vous aussi dans les communes autour de Saint-Maurice ?', a: 'Oui, tous les jours : [mites à Charenton-le-Pont](/mites/charenton-le-pont), [mites à Joinville-le-Pont](/mites/joinville-le-pont), [mites à Maisons-Alfort](/mites/maisons-alfort) par la passerelle, et [mites dans Paris 12e](/mites/paris-12) de l’autre côté du bois. Le principe du [service mites](/services/mites) reste identique.' },
    { q: 'Comment prendre rendez-vous à Saint-Maurice ?', a: 'Au **07 68 07 72 19**, par téléphone ou WhatsApp. Une photo, le nom de votre rue, l’étage et la date des premiers indices nous suffisent pour chiffrer. Le devis est gratuit et n’engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Saint-Maurice (Val-de-Marne)', 'quartiers, plateau de Gravelle, Marne, Panoramis, hôpitaux'),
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
      titre: 'Se débarrasser des mites à Saint-Maurice (94410) : 7 choses à retenir',
      points: [
        '**Une équipe sur place** : notre base est à Saint-Maurice, 7j/7.',
        '**Penderie ou cuisine** : l’espèce décide de la suite, une photo suffit à la reconnaître.',
        '**Trois niveaux à contrôler** : combles, pièces de vie, cave.',
        '**Tarif** : dès 120 € TTC la pièce, devis gratuit pour une maison ([voir les prix](/tarifs/mites)).',
        '**Techniques** : tri, aspiration, vapeur sèche, froid, produit professionnel dans les seuls interstices.',
        '**Laine, soie, plumes** : jamais pulvérisées, toujours lavées, chauffées ou congelées.',
        '**Garantie 1 an**, et une réponse en **urgence** le soir comme le dimanche, sans supplément.',
      ],
    },
    barometre: 'Tailles, pontes, températures : nos chiffres viennent d’universités, d’organismes publics ou d’encyclopédies, listés en fin de page. Le guide [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) les reprend avec des photos.',
    interventionNote: 'Le papillon s’est envolé avant la photo ? Comparez de mémoire grâce à l’outil [identifier un nuisible](/identifier-nuisible), puis décrivez-nous l’endroit où vous l’avez vu.',
    methodes: {
      titre: 'Grenier, armoire, cellier : la bonne méthode d’élimination des mites à chaque niveau',
      intro: 'On ne traite pas une charpente comme un cachemire. Voici ce que nous utilisons, et surtout où.',
      items: [
        { t: 'Aspirer, partout et d’abord', x: 'Lames de parquet, lisière de moquette, chevilles d’étagères, dessus de poutres : la buse enlève œufs, fourreaux et poussière nourricière. C’est l’étape la plus longue, et la condition d’un traitement qui tient.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Pour les tapis, les sièges, les rainures de placard. Le tissu ressort à peine humide et ne reçoit aucune substance. Un essai sur un coin caché précède toujours le reste.' },
        { t: 'Refroidir les pièces de valeur', x: 'Étole, plume, fourrure, uniforme ancien : emballage hermétique et séjour prolongé très en dessous de zéro. La fibre n’est ni frottée ni mouillée.' },
        { t: 'Appliquer un insecticide là où rien d’autre n’atteint', x: 'Derrière une plinthe, entre deux planches de combles, sous un caisson de cuisine. La dose est faible, le lieu précis, et l’applicateur certifié **Certibiocide**.' },
        { t: 'Compter avec les phéromones', x: 'La plaque collante attire les mâles d’une espèce donnée. Elle ne vide pas un logement, mais elle dit à quel étage il reste une activité.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons d’appeler des voisins contre les mites à Saint-Maurice',
      items: [
        { t: 'Nous habitons la même ville', x: 'Pas de tournée lointaine à attendre : le véhicule part de la commune, et y revient.' },
        { t: 'Nous montons au grenier', x: 'L’enquête verticale trouve le nid ou la malle qu’un nettoyage de penderie laisse en place.' },
        { t: 'Nous annonçons le tarif d’abord', x: '120 € TTC pour débuter, un devis écrit pour le reste, sans majoration nocturne ou dominicale.' },
        { t: 'Nous respectons vos textiles', x: 'Aucun traitement pulvérisé sur un vêtement, une couverture ou un matelas, même si vous le demandez.' },
        { t: 'Nous distinguons mite et anthrène', x: 'Deux larves, deux comportements : l’une tisse, l’autre mue. L’erreur coûte des mois.' },
        { t: 'Nous restons discrets', x: 'Dans une rue où tout le monde se connaît, un véhicule sans marquage peut être demandé.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Saint-Maurice : que faire, que ne pas faire',
      faire: [
        'Glisser un **papillon** ou une **larve** dans un petit bocal fermé.',
        'Fermer la **porte** de la pièce concernée et celle du grenier.',
        'Dresser la liste des **lainages** rangés depuis plus d’un an.',
        'Dégager l’accès à la **trappe**, à la cave et au dessous des lits.',
        'Mettre à part les denrées **ouvertes**, sans les transvaser tout de suite.',
      ],
      eviter: [
        'Remonter un carton de la **cave** dans une chambre.',
        'Déloger un **nid occupé** sous la toiture.',
        'Diffuser un **aérosol** au milieu des provisions ou des draps.',
        'Donner un vêtement troué **sans l’avoir nettoyé**.',
        'Repeindre ou mastiquer un placard qui contient encore des **cocons**.',
      ],
      note: 'Vous trouvez de petites peaux brunes et velues au lieu de fils de soie ? Lisez d’où vient [l’anthrène et comment on le traite](/blog/anthrenes-origine-traitement) : la visite ne se prépare pas de la même façon.',
    },
    tarifsIntro: 'Une penderie du centre et une maison de trois niveaux à Gravelle ne demandent pas le même travail. À Saint-Maurice, nous chiffrons d’après vos photos, la surface et l’espèce, et vous décidez ensuite.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Saint-Maurice : comment elle joue',
      paras: [
        'Après le passage, tenez un petit relevé : date, pièce, nombre de papillons. Une courbe qui descend est normale, car des adultes nés avant le traitement finissent leur courte vie. Une courbe qui remonte ne l’est pas.',
        'Dans ce second cas, un appel suffit. Pendant douze mois, le technicien reprend l’enquête à l’étage qui pose problème et refait un traitement si besoin. En échange, nous vous demandons de garder les denrées dans des contenants étanches et de ne plus entreposer de laine sale sous le toit ou à la cave.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Saint-Maurice : soins, restauration, commerces',
      intro: 'La commune compte de grands sites hospitaliers, des centres de formation, des écoles et des commerces. À chacun son risque, à chacun son protocole, toujours sur devis.',
      items: [
        { t: 'Cuisines collectives', x: 'Réserves sèches passées au crible, étagères démontées, pièges numérotés. Le règlement européen n° 852/2004 sur l’hygiène des denrées demande des procédures contre les organismes nuisibles : notre relevé en fait partie.' },
        { t: 'Lingeries et résidences médicalisées', x: 'Couvertures de laine, gilets des résidents, fauteuils : traitement par lots, sans pulvérisation sur le linge, en accord avec l’encadrement.' },
        { t: 'Salles et scènes', x: 'Rideaux lourds, feutre, costumes : ces matières dorment entre deux usages, exactement ce que cherche la mite des vêtements. Nous les examinons à la lampe rasante.' },
        { t: 'Alimentation de proximité', x: 'Farines, fruits secs, thé en vrac : contrôle à la réception, rotation des sacs, et traitement du rayonnage après fermeture.' },
      ],
    },
    prevention: {
      titre: 'Garder les mites hors d’une maison mauritienne : cinq gestes durables',
      items: [
        { t: 'Un tour de grenier par an', x: 'À l’automne, quand les nids sont vides : on retire les plumes, on ferme les jours sous les tuiles, on jette ce qui ne servira plus.' },
        { t: 'Des housses qui ferment vraiment', x: 'Une fermeture à glissière intacte et un vêtement propre. Un trou de cintre mal ajusté suffit à une femelle pour entrer.' },
        { t: 'Rien de comestible à la cave', x: 'Croquettes, graines et farine restent à l’étage, en boîte rigide, là où l’on voit tout de suite un papillon.' },
        { t: 'Une quarantaine pour l’occasion', x: 'Tapis chiné ou manteau d’un proche : deux semaines au congélateur ou un nettoyage à sec avant de rejoindre l’armoire.' },
        { t: 'Un placard à la fois', x: 'Chaque mois, videz une étagère, passez l’aspirateur dans les trous de taquets, regardez les dates. En une année, la cuisine entière est faite.' },
      ],
    },
    urgence: {
      titre: 'Mites : urgence à Saint-Maurice (94410), nous sommes à côté',
      paras: [
        'Un tapis de prix qui se dégarnit, des vers dans le lait en poudre, une cuisine collective qui ouvre demain : ces situations ne se remettent pas à la semaine suivante. Notre ligne **urgence** est ouverte tous les jours, y compris un jour férié, sans supplément.',
        'Composez le **07 68 07 72 19**. Un **exterminateur** de la commune vous écoute, vous indique quoi mettre sous sac dans l’immédiat et fixe avec vous l’heure du traitement.',
      ],
    },
    mairieNote: 'La **mairie de Saint-Maurice** n’intervient pas pour des mites dans un appartement ou une maison. Adressez-vous à votre **bailleur** si l’infestation précède votre arrivée, à votre **syndic** si elle part des combles ou des caves. Le service d’hygiène reste le recours pour un logement manifestement insalubre.',
  },
}

export default fiche
