// Mites à Saint-Germain-en-Laye (25/12/2026). Angle : la fouille. Dans la ville du musée d’Archéologie nationale, on aborde l’infestation comme un chantier de fouilles : sondage, couches, datation, tamis, inventaire, puis remise en état.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-germain-en-laye.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78551', 'Saint-Germain-en-Laye')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un chantier de fouilles se lit du haut vers le bas, une couche après l’autre. Dans la ville du musée d’Archéologie nationale, nous abordons vos mites ainsi : un sondage, des couches, une datation, puis la découverte du foyer. À Saint-Germain-en-Laye, le traitement arrive quand le terrain a parlé.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Germain-en-Laye (78100) : fouiller avant de traiter les mites',
    paras: [
      'Un papillon qui vole n’est que de la poussière en surface. Dessous, il y a une couche de cocons, une couche de larves, et tout au fond ce qu’elles mangent. S’arrêter à la surface n’apporte qu’une accalmie. Notre **société de désinsectisation** creuse, dans le bon sens et au bon endroit, jusqu’à la couche nourricière : un paquet de semoule, un tapis, une étole de fourrure, un nid sous les tuiles.',
      'Deux terrains se présentent. En **cuisine**, la **pyrale des fruits secs**, ou mite alimentaire, laisse des fils dans les denrées. En **chambre**, la **mite des vêtements** laisse des fourreaux et des fibres coupées. Avec **45 931 habitants** pour **53,09 km²** (Insee), dont une grande part de forêt domaniale, Saint-Germain-en-Laye réunit un noyau ancien serré, des immeubles d’après-guerre, des lotissements et le village de **Fourqueux**. La profondeur du terrain varie d’une adresse à l’autre.',
      'Nos techniciens **Certibiocide** viennent de Saint-Maurice tous les jours de la semaine, sans surcoût pour une soirée ou un dimanche. Si la fouille met au jour une file d’insectes sans ailes le long de la plinthe, elle relève plutôt de la page [fourmis à Saint-Germain-en-Laye](/fourmis/saint-germain-en-laye). Une présence de crottes dans la réserve nous oriente vers les [souris à Saint-Germain-en-Laye](/souris/saint-germain-en-laye).',
    ],
  },
  chiffres: [
    { valeur: '45 931', texte: 'habitants dans une commune de 53,09 km² : 865 au km² en moyenne, car la forêt occupe la plus grande partie du terrain.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire. Un sachet sain lundi peut ne plus l’être la semaine suivante.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille de la mite des vêtements adulte, petite trouvaille dorée qui s’enfuit dès que l’on éclaire.', source: WIKI_TINEOLA },
    { valeur: '−18 °C, 4 jours', texte: 'le séjour au congélateur conseillé pour assainir un petit sac de graines.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Saint-Germain-en-Laye : cinq terrains de fouille, du centre ancien à Fourqueux',
    intro: 'D’après Wikipédia, l’habitat occupe presque tout l’espace entre la forêt et la limite sud de la commune : un noyau dense autour du château, puis une urbanisation plus récente vers le vallon du ru de Buzot. Chaque terrain a sa stratigraphie.',
    zones: [
      {
        nom: 'Le centre ancien et la place du Marché-Neuf',
        texte: 'Un marché s’y tient sur une grande place depuis la fin du XVIIIe siècle, et les commerces de bouche entourent les immeubles à caves. Dans un appartement ancien, les couches peuvent s’accumuler au sens strict : papier d’étagère posé sur un autre papier, fond de placard doublé, planche ajoutée. Une larve de mite alimentaire se glisse entre deux de ces épaisseurs pour filer son cocon. Nous les soulevons toutes, jusqu’au support d’origine.',
        photo: photoVille('saint-germain-en-laye', 'marche-neuf.jpg', 'Les immeubles à volets bleus et lucarnes de la place du Marché-Neuf à Saint-Germain-en-Laye', 'La **place du Marché-Neuf** : dans un placard ancien, chaque papier d’étagère superposé peut cacher une couche de cocons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_March%C3%A9_Neuf_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'Autour du château et de la Terrasse',
        texte: 'Près du château et de la **Terrasse**, maisons de ville et immeubles anciens peuvent conserver des tapis, des tentures et des garde-robes transmises. C’est un terrain à textiles. La couche récente, celle des vêtements portés chaque semaine, est rarement touchée. La couche intermédiaire, les habits de cérémonie, l’est davantage. La plus ancienne, au fond de l’armoire ou de la malle, est celle que nous ouvrons en premier.',
        photo: photoVille('saint-germain-en-laye', 'maisons-bourgeoises.jpg', 'Façades mitoyennes à toits mansardés, persiennes blanches et portes cintrées, à Saint-Germain-en-Laye', 'Des **façades mansardées** de Saint-Germain-en-Laye : au fond d’une armoire de famille, la couche la plus ancienne est la première à examiner.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_(78)_Cit%C3%A9_M%C3%A9dicis_763.jpg'),
      },
      {
        nom: 'La gare, Sous-préfecture-Pontel et le vallon du Buzot',
        texte: 'Terminus ouest d’une branche du **RER A**, la gare voisine avec des résidences et des bureaux ; plus au sud, le vallon du **ru de Buzot** s’est couvert de grands immeubles collectifs après la guerre. Le terrain y est peu profond mais répété à chaque palier : même cuisine, même placard, même gaine. Si votre fouille ne livre rien et que les papillons persistent, la suite du chantier peut se trouver de l’autre côté de la cloison.',
        photo: photoVille('saint-germain-en-laye', 'immeubles-avenue.jpg', 'Long immeuble à balcons face à une maison ancienne et à un mur, le long d’une avenue, à Saint-Germain-en-Laye', 'Un **long immeuble à balcons** saint-germanois : quand la cuisine est saine et que des papillons arrivent encore, la recherche se poursuit chez les voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Albert_Priolet_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'Les maisons de lisière, côté forêt',
        texte: 'Avec la forêt domaniale pour voisine, une maison peut accueillir des oiseaux sous ses tuiles, un tas de noisettes au garage et des sacs de graines dans l’abri. Ces dépôts forment autant une réserve qu’un piège pour le propriétaire, car ils se trouvent hors du chantier principal. Un nid quitté par ses occupants fournit des **plumes** aux larves de la mite des vêtements ; un sac de tournesol nourrit celles de la mite alimentaire.',
        photo: photoVille('saint-germain-en-laye', 'villas-blanches.jpg', 'Rangée de villas blanches à toits d’ardoise et volets bleus derrière des grilles, à Saint-Germain-en-Laye', 'Des **villas à toits d’ardoise** : un ancien nid sous la couverture peut alimenter des mites qui descendent ensuite vers les chambres.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_(78)_Avenue_le_Notre_757.jpg'),
      },
      {
        nom: 'Fourqueux, l’ancien village',
        texte: 'Réuni à Saint-Germain-en-Laye en 2019, **Fourqueux** garde des maisons anciennes, des jardins et des murs de pierre. Une dépendance y sert facilement de musée personnel si l’on n’y prend pas garde : tapis roulé, manteau de chasse, chapeaux, vieux fauteuil. Nous procédons à un inventaire court, une ligne par objet, avec trois issues possibles, conserver, soigner ou se séparer. Le reste du traitement en découle.',
        photo: photoVille('saint-germain-en-laye', 'fourqueux-mairie.jpg', 'La mairie de Fourqueux, bâtiment clair à fronton avec jardinières fleuries', 'La **mairie de Fourqueux** : dans une dépendance de village, l’inventaire des lainages oubliés vient avant tout traitement contre les mites.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fourqueux_Mairie.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Saint-Germain-en-Laye : quatre pièces à conviction sorties de terre',
    intro: 'Devant une trouvaille, l’archéologue la décrit avant de l’interpréter. Faites de même : forme, couleur, longueur, lieu exact. Ces quatre fiches vous diront ensuite de quoi il s’agit.',
    items: [
      {
        nom: 'Fiche 1 : papillon bicolore, zone cuisine',
        texte: 'Longueur modeste, repos à plat contre un mur, ailes **claires près du corps puis cuivrées** jusqu’à la pointe. Identification : **mite alimentaire**. Interprétation : un aliment sec, dans la pièce ou à côté, abrite ses larves. La datation est délicate, puisqu’un cycle peut prendre trente jours comme trois cents, mais une cuisine chauffée raccourcit toujours l’attente.',
        photo: { ...PH_PYRALE, legende: 'Fiche 1, la **mite alimentaire** : ses ailes en deux tons suffisent à la classer sans hésitation.' },
      },
      {
        nom: 'Fiche 2 : le même, trouvé dans une couche ancienne',
        texte: 'Un corps sec derrière un tiroir prouve une occupation passée. Est-elle terminée ? Seul le contexte le dit. Si des **larves de 12 à 14 mm**, blanchâtres ou rosées, bougent encore dans un sachet, le site est actif. Si tout est vide et que les cocons sont percés, le foyer a pu changer de meuble.',
        photo: { ...PH_PLODIA, legende: 'Fiche 2, une **mite alimentaire morte** : la trouvaille atteste un passage, le contexte dira s’il dure encore.' },
      },
      {
        nom: 'Fiche 3 : papillon doré, zone textile',
        texte: 'Un petit insecte d’un **doré uni**, vu en soulevant un manteau, déjà parti quand on se penche. Identification : **mite des vêtements**. Il n’a pas abîmé le manteau, les adultes ne se nourrissent pas. Il indique cependant une ponte probable, quarante à cinquante œufs, dans les fibres animales les plus proches.',
        photo: { ...PH_TINEOLA, legende: 'Fiche 3, la **mite des vêtements** : une trouvaille brillante et fugace, aperçue le temps de déplacer un cintre.' },
      },
      {
        nom: 'Fiche 4 : textile altéré',
        texte: 'Usure par plaques, perforations aux contours flous, voile de soie, grains de la même **couleur que l’étoffe** : ces éléments, réunis au même endroit, signent des larves de mites. Un col, un revers, une couture sont les lieux de découverte les plus courants. En l’absence de soie et en présence de mues hérissées de poils, reclassez la pièce sous le nom d’**anthrène**.',
        photo: { ...PH_DEGATS, legende: 'Fiche 4, un **lainage altéré** : l’usure, la soie et les grains sombres se lisent ensemble, jamais séparément.' },
      },
    ],
  },
  local: {
    titre: 'La stratigraphie des mites : ce que cachent les logements saint-germanois',
    paras: [
      '**Couche de surface : l’adulte.** C’est la seule que l’on voit sans rien déplacer, et la moins instructive. L’université du Kentucky le rappelle pour les garde-manger : éliminer les papillons n’apporte pas de solution tant que l’aliment contaminé demeure. Un soir de chasse à la pantoufle peut soulager, il ne modifie pas ce qui se passe en dessous.',
      '**Couche moyenne : les cocons.** Elle est décalée par rapport au foyer, ce qui trompe les fouilleurs pressés. Une larve de cuisine rassasiée quitte son repas et gagne un point haut, la jonction du mur et du plafond de préférence. On découvre donc des fuseaux blancs au-dessus d’un meuble parfaitement propre. Pour la penderie, les étuis de soie restent sur l’étoffe ou à son contact, ce qui rend la lecture plus directe.',
      '**Couche profonde : la nourriture.** Farine complète, noix, légumes secs, chocolat, thé, croquettes d’un côté ; laine, soie, fourrure, plumes, feutre et cuir de l’autre. Elle se trouve là où l’on n’a pas regardé, rarement là où l’on a déjà nettoyé deux fois. Un bouquet d’épis sur une cheminée, un chapeau dans son carton, un édredon dans une chambre fermée composent des gisements très convenables.',
      '**Le sol vierge, enfin.** Les archéologues appellent ainsi le niveau où il n’y a plus rien à trouver. Nous cherchons le même : une fente vide, une étagère nue, un tapis propre sur ses deux faces. Tant que ce niveau n’est pas atteint, l’élimination n’est pas acquise. Il se confirme avec le temps, par des pièges de surveillance qui restent sans capture et par des bocaux qui restent sans fil.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Saint-Germain-en-Laye (78100) : les phases du chantier',
    etapes: [
      { t: 'Phase 1, la prospection', x: 'On ne creuse pas au hasard. Votre photo et le plan des lieux désignent la zone à ouvrir, et vous recevez un tarif : à compter de **120 € TTC** pour une pièce, sur devis pour une maison, plusieurs pièces ou une activité professionnelle ([prix du traitement des mites](/tarifs/mites)).' },
      { t: 'Phase 2, l’ouverture', x: 'Le technicien dégage la zone, de haut en bas : corniche, étagères, contenus, plinthes. Il ouvre les boîtes, déroule les tapis, sort les malles, et signale chaque trouvaille. La couche nourricière est isolée dès qu’elle apparaît.' },
      { t: 'Phase 3, l’assainissement', x: 'Les fentes sont vidées à l’**aspirateur**, les supports résistants passés à la **vapeur sèche**, les tissus précieux orientés vers le **froid**. Si des larves restent hors d’atteinte, un **insecticide professionnel** est déposé dans l’interstice, loin des aliments, des habits et des lits.' },
      { t: 'Phase 4, le rebouchage et la veille', x: 'Joints à refaire, denrées à mettre sous verre, lainages à laver : vous avez la liste. Des **pièges à phéromones** montent la garde. La garantie dure **un an** et prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Germain-en-Laye (78100) : cinq fouilles imaginaires',
    cas: [
      { t: 'Le placard aux trois papiers peints', x: 'Imaginons un placard du centre ancien où trois revêtements se superposent. Le tri des denrées a été fait, les papillons reviennent. Les cocons se trouveraient entre le premier et le deuxième papier. Le traitement consisterait à tout décoller, aspirer, passer la vapeur, puis laisser la planche nue.' },
      { t: 'L’armoire d’une chambre d’amis', x: 'Situation type : une pièce chauffée où l’on dort trois fois l’an, une armoire de lainages, un couvre-pieds en plumes. Rien n’est porté, tout est disponible pour les larves. Nous examinerions la literie, le bas de l’armoire et le tapis, puis chaque textile rejoindrait un lot, lavage, froid ou nettoyage à sec.' },
      { t: 'Une collection de chapeaux', x: 'Le feutre est une laine pressée, donc un repas. Dans cette hypothèse, un seul carton est atteint et vingt autres voisinent avec lui. Aucun ne sortirait de la pièce avant contrôle. Les cartons eux-mêmes, où des étuis peuvent se fixer, seraient remplacés par des boîtes fermées.' },
      { t: 'Le café du bureau', x: 'Supposons un plateau de bureaux proche du RER, avec des larves dans un paquet de fruits secs partagé. La trouvaille est banale, le terrain vaste. Il faudrait ouvrir tous les caissons, vider la réserve de la salle de pause et programmer le traitement un samedi.' },
      { t: 'Une dépendance à Fourqueux', x: 'Un propriétaire voudrait transformer une dépendance en chambre et découvre, sous une bâche, tapis et fauteuil habités de larves. Cas de figure classique : on ne transporte rien vers la maison, on assainit sur place, on aspire les murs et le sol, et les travaux commencent ensuite sur un terrain propre.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location ou en copropriété à Saint-Germain-en-Laye : dater pour savoir qui paie',
    paras: [
      'En archéologie comme en matière de bail, **la date fait tout**. Des mites arrivées avec vos provisions ou dans vos lainages, longtemps après l’emménagement, appartiennent à votre période d’occupation : le traitement est normalement à votre charge.',
      'Une couche **antérieure à votre arrivée** engage le propriétaire. L’article 6 de la loi du 6 juillet 1989 exige un logement sans infestation de nuisibles ni de parasites, et service-public.fr reprend cette absence parmi les conditions d’un logement décent. Cocons déjà vides dans une cuisine équipée, mues sous une moquette : gardez les pièces, photographiez-les en place et prévenez par écrit.',
      'Si le gisement est collectif, toiture, cave commune, local de service, le chantier relève du **syndic**. La désinsectisation des parties communes entre dans les charges récupérables sur les locataires. Nous remettons une attestation qui décrit les lieux et l’espèce ([les règles entre locataire, propriétaire et copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Saint-Germain-en-Laye ?', a: 'Il débute à **120 € TTC** pour une cuisine ou une penderie. Une maison de Fourqueux avec dépendance, un commerce ou plusieurs pièces à ouvrir appellent un devis, que nous établissons gratuitement. Retrouvez le détail sur la page [prix des traitements anti-mites](/tarifs/mites).' },
    { q: 'Combien de temps a duré l’infestation avant que je la remarque ?', a: 'Difficile à dire au jour près, possible à encadrer. Quelques papillons de cuisine peuvent correspondre à un cycle de moins d’un mois. Des tapis rongés sur une grande surface indiquent plutôt une présence longue, car une génération de mites des vêtements demande parfois deux ans.' },
    { q: 'Les placards de mon appartement près du château sont doublés de papier : faut-il l’enlever ?', a: 'Oui, si des larves ont été vues dans la cuisine. Un cocon tient dans l’épaisseur d’un pli. Décollez doucement, aspirez au fur et à mesure et laissez le bois à découvert. S’il reste des fentes, nous les traitons.' },
    { q: 'Je possède des tapis anciens près de la Terrasse : la vapeur risque-t-elle de les abîmer ?', a: 'Elle peut faire dégorger une teinture fragile, d’où un essai préalable sur un angle caché. Lorsque le résultat déplaît, nous passons au froid ou à l’aspiration des deux faces. Le choix se fait devant la pièce, avec vous.' },
    { q: 'Ma maison touche la forêt : les mites viennent-elles des arbres ?', a: 'Pas de raison de le croire pour ces deux espèces : l’une suit les denrées sèches, l’autre les fibres animales. Ce qui peut jouer, c’est un nid abandonné sous le toit ou une réserve de noix. Commencez par ces deux points avant d’accuser les bois.' },
    { q: 'Un logement de Fourqueux avec cave et grenier : par où débuter ?', a: 'Par les deux extrémités, puisque ce sont les pièces les moins visitées. Cherchez de la laine, des plumes et des sacs de graines. Si elles sont vides et propres, la fouille se resserre sur les chambres et la cuisine.' },
    { q: 'J’habite un immeuble du vallon du Buzot : dois-je prévenir mes voisins ?', a: 'Prévenez-les si vos propres réserves sont saines et que des papillons continuent d’apparaître. Un mot factuel suffit : date, photo, pièce concernée. L’information profite à tout le palier et permet de grouper les visites.' },
    { q: 'Vos techniciens se déplacent-ils jusqu’aux cités isolées en forêt ?', a: 'Oui, toute la commune est desservie, y compris les secteurs du Grand-Cormier, de la Garenne et de Fromainville. Donnez-nous un point de repère et le nombre de pièces à contrôler. Le tarif vous est annoncé avant le déplacement.' },
    { q: 'Nous voulons vendre une maison meublée : faut-il traiter les mites avant les visites ?', a: 'C’est préférable. Un tapis habité ou des papillons dans une cuisine font mauvaise impression, et les meubles vendus avec le bien partent avec leurs insectes. Un traitement suivi d’une attestation donne une réponse claire aux acheteurs.' },
    { q: 'Où regarder si je ne trouve aucun aliment infesté ?', a: 'Regardez ce qui n’est pas rangé avec la nourriture : croquettes, graines pour oiseaux, guirlande d’épis, fleurs séchées, sachet de thé au fond d’un sac. Contrôlez aussi le dessous des tiroirs et la grille d’un meuble encastré.' },
    { q: 'Faut-il laver les étagères à l’eau de Javel ?', a: 'Un lavage laisse les fentes intactes. Aspirez d’abord les trous, les joints et les charnières, car c’est là que se logent œufs et cocons, puis essuyez avec votre produit ménager habituel. La vapeur sèche du technicien va plus loin.' },
    { q: 'Un paquet infesté peut-il être congelé et consommé ensuite ?', a: 'Le froid arrête les insectes, il n’efface ni soie ni crottes. Une denrée souillée se jette. Gardez le congélateur pour un petit sac de graines douteux mais propre : −18 °C pendant quatre jours, selon l’université du Kentucky.' },
    { q: 'Les larves de mites mangent-elles le coton et le lin ?', a: 'Elles recherchent les fibres animales. Un drap de coton propre ne les intéresse pas ; un tissu mélangé de laine, si. Des trous uniquement dans du coton suggèrent une autre cause.' },
    { q: 'La lumière suffit-elle à faire fuir la mite des vêtements ?', a: 'L’adulte évite la clarté, mais les larves restent dans l’épaisseur du tissu. Ouvrir l’armoire et remuer les vêtements aide à les découvrir, pas à les éliminer. Il faut encore nettoyer les pièces atteintes et traiter les fentes du meuble.' },
    { q: 'Les mites transportent-elles des maladies ?', a: 'Aucune n’est connue, et ni l’une ni l’autre ne pique. Des réactions allergiques restent possibles avec la mite des vêtements. Si vous avez des plaques au réveil, faites vérifier la literie : la page [punaises de lit](/punaises-de-lit/saint-germain-en-laye) décrit les signes.' },
    { q: 'À quoi sert un piège à phéromones s’il n’élimine pas les mites ?', a: 'À vérifier. Il attire les mâles et compte les survivants. Après un traitement, une plaque vide confirme le résultat ; une plaque qui se garnit indique qu’une couche n’a pas été atteinte. C’est un instrument de relevé, pas un remède.' },
    { q: 'J’ai trouvé de vieilles boules antimites dans une malle : puis-je les laisser ?', a: 'Non. Les anciennes boules pouvaient contenir du paradichlorobenzène, dont l’usage biocide est interdit dans l’Union européenne depuis 2008. Sortez-les de la malle, aérez, puis faites nettoyer les textiles.' },
    { q: 'Quand saurai-je que la fouille est terminée ?', a: 'Quand plus aucune larve n’apparaît et que les pièges cessent de prendre. Un adulte tardif, sorti d’un cocon ancien, ne remet pas tout en question. Une reprise nette, elle, se signale : la garantie couvre l’année qui suit.' },
    { q: 'Dans quelles communes proches traitez-vous aussi les mites ?', a: 'À [Poissy](/mites/poissy), à [Achères](/mites/acheres) et à [Maisons-Laffitte](/mites/maisons-laffitte), toutes trois limitrophes, et dans le reste de l’Île-de-France. Le déroulé d’une visite est présenté sur la page du [service mites](/services/mites).' },
    { q: 'Comment préparer un devis avant de vous appeler ?', a: 'Décrivez la trouvaille comme sur une fiche : lieu, date, taille, couleur, matière touchée. Joignez une image nette et une vue de la pièce. Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur** vous répond, et cet avis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Saint-Germain-en-Laye', 'musée d’Archéologie nationale, centre ancien, Terrasse, forêt, ru de Buzot, Fourqueux'),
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
      titre: 'Se débarrasser des mites à Saint-Germain-en-Laye (78100) : le carnet de fouille en 7 points',
      points: [
        '**Surface** : le papillon signale, il ne dévore rien.',
        '**Niveau intermédiaire** : cocons au plafond pour la cuisine, étuis de soie sur l’étoffe pour la penderie.',
        '**Fond** : un aliment, un textile ou un nid à retirer avant tout traitement.',
        '**Budget** : 120 € TTC pour commencer, devis pour les chantiers plus étendus ([détail des tarifs](/tarifs/mites)).',
        '**Outils** : aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Datation** : une photo prise sur place vaut preuve pour un bailleur.',
        '**Urgence** : une réponse tous les jours, même tarif le soir, garantie d’un an.',
      ],
    },
    barometre: 'Une fouille sans source ne vaut rien : les nôtres sont publiques et figurent en fin de page. Pour approfondir, lisez comment [distinguer les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference), puis l’article consacré aux [mites de la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Une trouvaille que vous ne savez pas classer ? L’outil [identifier un nuisible](/identifier-nuisible) vous aide à lui donner un nom avant de nous joindre.',
    methodes: {
      titre: 'Truelle ou pinceau ? Le traitement anti-mites adapté à chaque couche',
      intro: 'On ne dégage pas une mosaïque à la pelle. Un support robuste accepte un traitement franc, une étoffe ancienne exige de la retenue. Nous disposons de toutes les techniques et dosons selon ce qui apparaît.',
      items: [
        { t: 'L’aspirateur, pour le déblai', x: 'Il retire les couches libres : soie, larves, cocons, miettes. Les moulures et les trous de taquets sont suivis au suceur fin, et le contenu ne reste pas dans la maison.' },
        { t: 'La vapeur sèche, pour les surfaces dures', x: 'Bois, carrelage, joints, tapis solides : la chaleur atteint l’insecte dans l’épaisseur. Comme elle ne protège pas pour la suite, elle s’emploie sur toute la zone, sans laisser d’îlot.' },
        { t: 'Le froid, pour les pièces fragiles', x: 'Une fourrure, une soie brodée, un feutre se traitent sans contact. L’emballage est étanche, la durée d’au moins deux semaines entre −18 et −20 °C, d’après English Heritage, qui protège ainsi ses collections.' },
        { t: 'L’insecticide, pour les fissures', x: 'Quelques fentes, le dos d’une plinthe, un joint ouvert : le technicien Certibiocide y intervient avec mesure. Aucune denrée, aucun habit, aucun matelas ne se trouve sur le trajet.' },
        { t: 'La phéromone, pour le relevé', x: 'Les captures sont notées au fil des passages. Elles racontent si le site s’éteint, stagne ou se réveille, sans prétendre le vider.' },
      ],
    },
    pourquoi: {
      titre: 'Mites : six raisons de confier la fouille à notre société de désinsectisation à Saint-Germain-en-Laye',
      items: [
        { t: 'Une méthode qui descend', x: 'Du plafond à la plinthe, de l’objet récent à l’objet ancien, rien n’est laissé entre deux couches.' },
        { t: 'Un budget avant l’ouverture', x: 'Le montant est donné sur photo, à partir de 120 € TTC, et ne grimpe pas le dimanche.' },
        { t: 'Une main légère', x: 'Textiles anciens et tapis de famille sont examinés avant toute action, et jamais pulvérisés.' },
        { t: 'Des lieux variés', x: 'Appartement du centre, maison de lisière, bureau, dépendance : la recherche s’adapte à la surface.' },
        { t: 'Une présence effacée', x: 'Notre véhicule peut rester sans inscription si vous nous le demandez.' },
        { t: 'Un procès-verbal', x: 'L’attestation nomme l’espèce et les pièces traitées ; la garantie s’étend sur un an.' },
      ],
    },
    attente: {
      titre: 'Mites à Saint-Germain-en-Laye, avant la visite : protéger le terrain sans le brouiller',
      faire: [
        'Photographier les traces **en place**, sans rien déplacer.',
        'Conserver une larve ou un papillon dans un **flacon fermé**.',
        'Écrire sur chaque sac **d’où vient** ce qu’il contient.',
        'Écarter les denrées filées dans un **sac noué**, puis les évacuer.',
        'Libérer les abords de l’**armoire** et du **placard** à ouvrir.',
      ],
      eviter: [
        'Tout nettoyer la veille : les **indices** disparaissent, le foyer reste.',
        'Utiliser une **bombe** sur des étagères, des habits ou un lit.',
        'Mélanger lainages **sains et atteints** dans la même malle.',
        'Tirer un tapis suspect à travers **toute la maison**.',
        'Compter sur une planche de **cèdre** pour finir le travail.',
      ],
      note: 'Vous avez trouvé des mues poilues et pas un fil de soie ? L’article sur [les anthrènes, leur origine et leur traitement](/blog/anthrenes-origine-traitement) décrit ce cas voisin.',
    },
    tarifsIntro: 'À Saint-Germain-en-Laye, le tarif suit la surface à ouvrir : une cuisine du centre se chiffre vite, une maison avec dépendance demande un devis. Dans tous les cas, le montant vous est communiqué avant le premier coup de pinceau.',
    garantie: {
      titre: 'Chantier rouvert ? La garantie contre le retour des mites, en pratique',
      paras: [
        'Nous attendons du terrain qu’il se calme peu à peu, pas d’un coup. Une éclosion tardive ne signifie pas que la source a été manquée. Deux signes, en revanche, justifient de rouvrir : une larve vivante dans une denrée neuve, ou un dégât frais sur un lainage sain au moment du traitement.',
        'Vous disposez d’**une année** pour nous le signaler. Nous comparons alors les lieux aux notes de la première visite et reprenons la zone en cause, avec un nouveau passage si besoin. La condition tient en deux gestes : fermer les denrées dans des récipients étanches, ranger des lainages propres.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, écoles et lieux de culture de Saint-Germain-en-Laye face aux mites',
      intro: 'Commerces, écoles et musées font la réputation de la ville. Chaque établissement reçoit un devis, un créneau hors présence du public et une trace écrite. Cadre général : [nos interventions pour les professionnels](/professionnels).',
      items: [
        { t: 'Lieux d’exposition et réserves', x: 'Tapisserie, costume, plumes, animaux empaillés : ces matières sont recherchées par les larves. Nous privilégions l’inspection, l’isolement et des méthodes sans contact avec l’objet.' },
        { t: 'Métiers de bouche', x: 'Boulanger, chocolatier, épicier : la réserve sèche se fouille par lots. Le règlement (CE) n° 852/2004 impose des procédures contre les organismes nuisibles, et notre attestation complète votre dossier.' },
        { t: 'Hôtels et résidences', x: 'Moquettes, couvertures et rideaux sont contrôlés chambre par chambre. Les pièces suspectes passent à la vapeur sèche avant la remise en location.' },
        { t: 'Établissements scolaires et internats', x: 'Goûters dans les casiers, manteaux au vestiaire : deux sources, deux recherches. Les vacances sont un bon moment pour tout ouvrir.' },
      ],
    },
    prevention: {
      titre: 'Après la fouille : cinq façons d’empêcher les mites de former une nouvelle couche',
      items: [
        { t: 'Une étagère nue', x: 'Pas de papier ni de film au fond des placards : une surface visible se contrôle d’un regard.' },
        { t: 'Une date sur le bocal', x: 'Vous saurez lequel finir d’abord. Un vieux fond de farine est un début de gisement.' },
        { t: 'Une malle vide de poussière', x: 'Ce qui y entre est lavé, sec et emballé. La sueur et les poils n’ont rien à y faire.' },
        { t: 'Une ouverture par saison', x: 'Chambre d’amis, dépendance, grenier : quelques minutes de lumière et un coup d’aspirateur sous les tapis.' },
        { t: 'Un toit surveillé', x: 'Une fois les oiseaux partis pour de bon, le nid est retiré, et l’accès fermé.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Germain-en-Laye (78100) : le sauvetage passe avant la fouille',
      paras: [
        'Un chantier programmé prend son temps, une fouille de sauvetage non. Exposition à monter, fourrure de prix attaquée, réserve de chocolatier contaminée : dites-nous qu’il y a **urgence**. Nous sommes joignables chaque jour, jours fériés compris, sans majoration.',
        'Faites le **07 68 07 72 19** ou transmettez une image par WhatsApp. Notre **exterminateur de mites** vous indique ce qu’il faut mettre à l’abri, fixe un créneau et vous annonce le prix du traitement.',
      ],
    },
    mairieNote: 'À Saint-Germain-en-Laye comme à Fourqueux, la **mairie** n’intervient pas contre les mites d’un domicile. Le premier interlocuteur est le **bailleur**, ou le **syndic** pour les parties communes ; le service d’hygiène de la ville s’occupe des situations d’insalubrité.',
  },
}

export default fiche
