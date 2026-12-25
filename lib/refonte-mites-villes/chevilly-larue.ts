// Mites à Chevilly-Larue (25/12/2026). Angle : tenir son placard et sa penderie comme une réserve professionnelle (lots, rotation, mise à l’écart, relevé), dans la ville qui abrite la moitié nord du marché de Rungis.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/chevilly-larue.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94021', 'Chevilly-Larue')
const WIKI_VILLE = wiki('Chevilly-Larue', 'secteurs de la commune, logement, transports')
const WIKI_MIN = wiki('Marché d’intérêt national de Rungis', 'répartition entre Rungis et Chevilly-Larue, horticulture et décoration')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un lot, une date, une place : une réserve bien tenue laisse peu de chances aux mites. Pourquoi ne pas ranger la semoule et les pulls avec la même rigueur ? À Chevilly-Larue, commune qui accueille la moitié nord du marché de Rungis, nous appliquons cette logique au placard familial comme à l’entrepôt : trouver le lot atteint, l’écarter, traiter la place.',
  societe: {
    titre: 'Société de désinsectisation à Chevilly-Larue (94550) : la cuisine, la penderie, la réserve',
    paras: [
      'Deux espèces, deux types de stock. La **mite alimentaire** s’installe dans les denrées sèches : farine, semoule, fruits secs, cacao, croquettes, graines pour oiseaux. La **mite des vêtements** vise le stock textile : laine, soie, fourrure, plumes, feutre, cuir. Ni l’une ni l’autre ne passe d’un registre à l’autre. Notre **société de désinsectisation** identifie donc l’espèce avant toute chose, car elle désigne le rayon à ouvrir.',
      'Chevilly-Larue compte **19 826 habitants** sur **4,22 km²** (Insee) et se lit en trois bandes : **Larue** à l’ouest, le **marché** au centre, **Chevilly** à l’est. On y croise des pavillons, des cités, un ancien village, des entreprises de l’alimentaire. Un même papillon y pose des questions différentes. Chez un particulier, il faut savoir quel paquet jeter. Chez un professionnel, il faut en plus prouver que le lot a été isolé et le local traité.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice**, tous les jours, sans majoration le soir ni le week-end. Ils vérifient aussi que le coupable est bien une mite. Des lainages percés avec des mues velues, sans soie, renvoient à notre page [anthrènes à Chevilly-Larue](/anthrenes/chevilly-larue). Un paquet déchiré et des crottes noires ne sont pas le fait d’un insecte : voyez [souris à Chevilly-Larue](/souris/chevilly-larue).',
    ],
  },
  chiffres: [
    { valeur: '19 826', texte: 'habitants à Chevilly-Larue, répartis sur 4,22 km² de part et d’autre du marché : 4 694 personnes par km².', source: GEO },
    { valeur: '80,1 %', texte: 'des logements de la commune étaient des appartements en 2022 : le placard de cuisine y tient lieu de réserve, à quelques pas du four.', source: WIKI_VILLE },
    { valeur: '50 jours', texte: 'c’est la durée typique du cycle de la mite alimentaire, dans une fourchette qui va de 30 à 300 jours : un paquet oublié deux mois a pu en voir passer un entier.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, au maximum : telle est la longueur de la larve blanc crème qui ronge les lainages. Elle tient sans peine dans l’ourlet d’une manche.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Chevilly-Larue : inspecter chaque secteur comme une réserve',
    intro: 'Un magasinier sait ce qu’il a, où c’est rangé et depuis quand. Nous posons ces trois questions dans chaque logement de la ville. Les réponses changent selon que l’on se trouve dans un pavillon, une cité ou un entrepôt.',
    zones: [
      {
        nom: 'Le marché, au centre de la commune',
        texte: 'La **moitié nord du marché d’intérêt national de Rungis**, le plus grand marché de produits agricoles au monde, se trouve sur le territoire de Chevilly-Larue. Pour une entreprise installée dans ce secteur, la mite alimentaire se raisonne **par lot**. Lequel est arrivé avec des larves ? Lesquels l’ont côtoyé ? Nous inspectons les denrées sèches, les racks et le pied des murs, puis nous traitons les fentes une fois la zone dégagée. Le devis, le compte rendu et l’attestation s’adressent au responsable du site.',
        photo: photoVille('chevilly-larue', 'metro-14-tramway-t7.jpg', 'La station Chevilly-Larue du métro 14, en correspondance avec le tramway T7', 'La station **Chevilly-Larue** du métro 14 et du T7 : dans cette ville de l’alimentaire, une mite se cherche lot par lot.', 'Idris2000', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Chevilly-Larue_M%C3%A9tro_14_Tramway_T7_2024_07.jpg'),
      },
      {
        nom: 'Chevilly, l’ancien village',
        texte: 'Autour de l’**église Sainte-Colombe** et jusqu’à la **RN7**, maisons anciennes, commerces et petits immeubles se partagent des caves et des cours. Le stock textile y demande un inventaire : une malle de couvertures, un manteau hérité, un tapis de laine plié. Rien de tout cela ne porte de date de péremption, et c’est le piège. Quand un lainage n’a pas été déplié depuis des années, nous l’ouvrons en premier, au-dessus d’un drap, pour lire les coutures et les plis.',
        photo: photoVille('chevilly-larue', 'maisons-rue-jaume.jpg', 'Maisons de bourg à volets derrière un mur à piliers de brique, rue Jaume à Chevilly-Larue', 'La **rue Jaume** et ses maisons de bourg : une malle de lainages y forme un stock que les mites des vêtements peuvent entamer sans bruit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_5-7_Rue_Jaume_-_Chevilly-Larue_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'Les Sorbiers, la Saussaie et les résidences',
        texte: 'Ces **cités** des Trente Glorieuses ont été réhabilitées ou reconstruites. En appartement, la réserve se résume à deux ou trois étagères, et le lot atteint côtoie forcément les lots sains. La règle est alors celle de la **quarantaine** : ce qui était ouvert et voisin passe au contrôle, ce qui était en bocal fermé reste. Si les papillons persistent malgré un stock propre, le bailleur doit savoir quels logements et quels locaux communs vérifier.',
        photo: photoVille('chevilly-larue', 'vue-nocturne.jpg', 'Vue nocturne des immeubles de Chevilly-Larue', 'Les **immeubles de Chevilly-Larue** la nuit : c’est à la lumière de la cuisine que l’on remarque les papillons de la mite alimentaire.', 'Valentin Ottone', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Chevilly-Larue_Vue_nocturne.jpg'),
      },
      {
        nom: 'Larue et ses pavillons',
        texte: 'À l’ouest, **Larue** est surtout pavillonnaire. Une maison peut avoir plusieurs dépôts : cuisine, garage, abri, combles. Le sac de graines pour oiseaux ou de croquettes posé hors de la cuisine échappe à tous les inventaires, alors que l’université du Kentucky le classe parmi les aliments appréciés de la mite alimentaire. Nous dressons avec vous la liste des dépôts avant d’ouvrir le premier placard, pour ne pas traiter la cuisine quand le foyer est au garage.',
        photo: photoVille('chevilly-larue', 'maison-rue-des-alouettes.jpg', 'Pavillon blanc aux arcs de brique, marquise et chevrons de bois apparents, rue des Alouettes à Chevilly-Larue', 'Un **pavillon de la rue des Alouettes** : garage, abri et combles comptent parmi les réserves à vérifier contre les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_28_Rue_Alouettes_-_Chevilly-Larue_(FR94)_-_2022-06-03_-_1.jpg'),
      },
      {
        nom: 'Le quartier Bretagne et ses villas',
        texte: 'Les **villas** du quartier Bretagne ont un toit, un jardin, parfois des oiseaux sous les tuiles. Un nid abandonné est un stock lui aussi, composé de plumes et de débris, et les larves de la mite des vêtements savent s’en contenter. Si vos pulls s’abîment alors que la penderie est impeccable, cherchez plus haut. Un nid vide se retire, un nid habité attend. Le traitement concerne ensuite les plinthes et les placards des chambres situées en dessous.',
        photo: photoVille('chevilly-larue', 'parc-petit-le-roy.jpg', 'Les pelouses et les arbres du parc du Petit-le-Roy à Chevilly-Larue', 'Le **parc du Petit-le-Roy** : dans les maisons avec jardin, un nid vide sous la toiture peut servir de réserve aux mites des vêtements.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chevilly-Larue_-_parc_Petit-le-Roy_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Chevilly-Larue : la fiche de contrôle en quatre images',
    intro: 'Un contrôle sérieux commence par une fiche claire. En voici une pour chaque espèce, une pour un indice utile en cuisine et une dernière pour les textiles.',
    items: [
      {
        nom: 'Fiche 1 : mite alimentaire, adulte',
        texte: '**Signe distinctif** : une aile claire à la base, cuivrée au bout. **Lieu** : cuisine, cellier, réserve. **Rôle** : pondre, de 100 à 300 œufs par femelle, à proximité d’un aliment. **Ce qu’elle ne fait pas** : manger vos provisions, puisque seules ses larves s’en chargent. Son nom savant, Plodia interpunctella, désigne le même insecte que la pyrale des fruits secs.',
        photo: { ...PH_PYRALE, legende: 'Fiche 1, la **mite alimentaire** : deux teintes sur l’aile, une présence près des denrées sèches.' },
      },
      {
        nom: 'Fiche 2 : mite alimentaire, spécimen retrouvé mort',
        texte: '**Signe distinctif** : un corps sec, au fond d’une étagère ou sur l’appui d’une fenêtre. **Interprétation** : une génération est sans doute allée au bout de son développement ici. **À faire** : contrôler les paquets de l’étagère, puis ceux du dessous, à la recherche de fils, de grains soudés et de larves **blanc sale à rosée** de 12 à 14 mm.',
        photo: { ...PH_PLODIA, legende: 'Fiche 2, une **mite alimentaire morte** : le signe qu’un lot, tout près, a pu nourrir des larves.' },
      },
      {
        nom: 'Fiche 3 : mite des vêtements, adulte',
        texte: '**Signe distinctif** : une couleur dorée sans motif et une taille modeste, 7 à 10 mm. **Lieu** : penderie, dessous de tapis, carton de lainages. **Comportement** : elle évite la lumière et se faufile dans les plis. **Rôle** : pondre 40 à 50 œufs sur une matière animale. L’adulte, lui, ne mange plus.',
        photo: { ...PH_TINEOLA, legende: 'Fiche 3, la **mite des vêtements** : dorée, petite, elle se tient près du stock de laine.' },
      },
      {
        nom: 'Fiche 4 : lainage atteint',
        texte: '**Signes** : trous sans forme précise, poil ras par plaques, étuis ou voiles de soie, crottes teintées comme l’étoffe. **Zones à contrôler** : col, revers, coutures, partout où subsiste de la transpiration. **Décision** : isoler la pièce, vérifier ses voisines, puis choisir entre lavage à chaud, nettoyage à sec et froid. **À exclure** : l’insecticide sur le tissu.',
        photo: { ...PH_DEGATS, legende: 'Fiche 4, un **textile atteint par les mites** : trous, fibres rasées et crottes dans l’épaisseur de la laine.' },
      },
    ],
  },
  local: {
    titre: 'Placard, penderie, entrepôt : d’où partent les mites à Chevilly-Larue ?',
    paras: [
      '**D’un lot entré avec ses larves.** Un sachet peut être contaminé avant d’arriver chez vous, quel que soit le magasin. Farines grossières, semoule, noix, légumes secs, chocolat, thé, épices : la liste des denrées concernées est longue. Vous n’y pouvez rien au moment de l’achat. En revanche, vous choisissez le contenant dans lequel il passera les semaines suivantes, et c’est cela qui décide si le problème reste enfermé ou gagne l’étagère.',
      '**D’un stock qui ne tourne pas.** Dans une réserve bien gérée, le plus ancien sort en premier. À la maison, le paquet neuf se pose devant, et le plus ancien recule. Au bout d’un moment, il n’existe plus que pour les larves. Côté textile, c’est la même histoire : le manteau porté chaque semaine risque peu, celui que l’on garde sans le mettre devient une réserve de laine immobile.',
      '**D’un article que personne n’a classé.** Le marché voisin propose aussi des fleurs et des accessoires de décoration, ce qui rappelle une évidence : tout ce qui est végétal et sec n’est pas dans le placard. Une gerbe d’épis, une couronne de fleurs séchées, un coussin garni de graines échappent au tri. L’université du Kentucky compte les décorations de ce genre parmi les sources possibles de la mite alimentaire. Ajoutez-les à votre inventaire.',
      '**D’une réserve voisine.** Huit logements sur dix sont des appartements, et un papillon n’a pas besoin de clé. Si votre stock est sain, bocal après bocal, et que de nouveaux adultes se présentent, l’origine est peut-être ailleurs dans l’immeuble. Signalez-le avec des faits : date, photo, liste de ce que vous avez contrôlé. Un bailleur ou un syndic agit plus facilement sur un relevé que sur une plainte.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Chevilly-Larue (94550) : une procédure en quatre points',
    etapes: [
      { t: 'Point 1 : l’identification et le chiffrage', x: 'Nous partons de votre photo et de vos réponses : quelle pièce, depuis quand, quel stock autour. Un particulier paie **dès 120 € TTC pour une pièce**, cuisine ou penderie. Une maison complète, une boutique ou un entrepôt se chiffrent sur devis gratuit ([barème des traitements contre les mites](/tarifs/mites)).' },
      { t: 'Point 2 : le contrôle du stock', x: 'Chaque denrée est ouverte, chaque lainage suspect est déplié. Nous formons trois groupes : **à garder**, **à assainir**, **à éliminer**. Les paquets atteints quittent les lieux dans un sac fermé. Nous cherchons aussi ce qui n’est pas sur l’étagère, du garage aux combles.' },
      { t: 'Point 3 : le traitement de l’emplacement', x: 'La place vide compte autant que le lot retiré. Nous **aspirons** taquets, rails, angles et plinthes. Nous passons la **vapeur sèche** sur les supports adaptés. Si des larves restent hors de portée, un **insecticide** professionnel est déposé au creux des fentes. Les aliments, le linge et les lits n’en reçoivent jamais ; pour un lainage fragile, nous préférons le **froid**.' },
      { t: 'Point 4 : le relevé et l’attestation', x: 'Un **piège à phéromones** par zone, un relevé des prises, une comparaison dans le temps : la surveillance suit la même logique chez vous et chez un professionnel. L’attestation mentionne l’espèce et les zones traitées. Notre **garantie** dure 1 an et prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Chevilly-Larue (94550) : cinq contrôles types',
    cas: [
      { t: 'Le placard où tout paraît propre', x: 'Les paquets sont alignés, aucun fil ne dépasse, et des papillons volent le soir. Situation type : le lot fautif est ailleurs, dans la boîte à thé, le sac de croquettes ou la réserve de pâtisserie. Nous reprenons l’inventaire depuis zéro, meuble par meuble, avant de sortir le moindre appareil.' },
      { t: 'La palette de fruits secs d’un grossiste', x: 'Imaginons une entreprise qui remarque des papillons près d’un lot d’amandes. On isole la palette, on contrôle celles qui l’entouraient, on dégage les murs. Le traitement porte sur le bâtiment, pas sur la marchandise, dont le sort revient à l’exploitant. Un suivi par pièges complète le dossier.' },
      { t: 'Le carton de pulls dans l’abri', x: 'Un carton posé là en attendant, un hiver qui passe, puis un autre. À l’ouverture, la laine est rasée par plaques. Le traitement commence alors dehors, et le carton ne rentre pas dans la maison : on trie sur place, on ensache ce qui mérite d’être sauvé, et l’on vérifie les tapis et lainages restés à l’intérieur.' },
      { t: 'La cuisine d’un appartement partagé', x: 'Trois occupants, trois étagères, trois façons de fermer un sachet. Le lot atteint appartient à une personne, les cocons sont chez tout le monde. Nous proposons un tri commun, le même jour, et un traitement de l’ensemble du meuble. Traiter une étagère sur trois ne rime à rien.' },
      { t: 'La vitrine de lainages d’un commerce', x: 'Un pull présenté longtemps au même endroit, peut finir par intéresser une mite des vêtements. Nous retirons l’article, contrôlons ses voisins, puis traitons le fond de la vitrine et la réserve en dehors des horaires de vente. Le reste du portant peut ainsi être surveillé sans être condamné.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Chevilly-Larue : particulier, bailleur ou exploitant, à qui la facture ?',
    paras: [
      'Pour un **particulier**, tout dépend de la date d’entrée de l’insecte. Venu avec vos achats ou vos lainages pendant l’occupation, il se traite normalement à vos frais. Présent avant vous, il renvoie à l’obligation du bailleur : la loi du 6 juillet 1989, dans son article 6, exige un logement remis sans infestation d’espèces nuisibles ou parasites, et la définition du logement décent va dans le même sens (service-public.fr).',
      'Pour une **résidence**, distinguez le privé du commun. L’étagère de cuisine concerne l’occupant. La cave collective, un local encombré ou la toiture concernent le bailleur ou le syndic, qui peut ensuite récupérer la dépense dans les charges, la désinsectisation des parties communes y étant prévue. Ces règles sont expliquées dans notre article [location, copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
      'Pour une **entreprise**, la question ne se pose guère : l’exploitant répond de l’hygiène de ses locaux et de ses denrées. Le prix du traitement se compare alors à celui d’une marchandise perdue ou d’un lot refusé. Nous établissons un devis au nom de la société et une attestation à verser à vos documents de contrôle.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les mites à Chevilly-Larue ?', a: 'Pour une seule pièce, le tarif débute à **120 € TTC**. Au-delà, maison, réserve ou entrepôt, le devis est gratuit et tient compte des surfaces et du stock à contrôler. Vous trouverez les critères sur la page [tarifs du traitement anti-mites](/tarifs/mites).' },
    { q: 'La proximité du marché de Rungis augmente-t-elle le risque de mites chez moi ?', a: 'Aucune donnée ne nous permet de l’affirmer. Une mite alimentaire arrive dans un logement par un paquet, un sac de graines ou un logement voisin, pas parce qu’un marché existe à côté. Votre meilleur contrôle reste celui de vos propres étagères et de vos contenants.' },
    { q: 'Je travaille dans l’alimentaire : puis-je ramener des mites à la maison ?', a: 'C’est envisageable si vous rapportez un sachet, un carton ou une denrée déjà atteinte. Ouvrez-les avant de les ranger, regardez les plis du carton, et ne gardez pas l’emballage en cuisine. C’est l’objet transporté qui compte, pas la personne qui le porte.' },
    { q: 'Intervenez-vous dans un entrepôt de denrées sèches à Chevilly-Larue ?', a: 'Oui, sur devis. Nous délimitons la zone touchée, nous inspectons les racks et le bas des murs, puis nous traitons les interstices une fois les denrées écartées. Les horaires se fixent avec le responsable, tôt, tard ou le week-end, sans majoration.' },
    { q: 'J’habite aux Sorbiers et mes placards sont pleins : dois-je tout vider avant votre venue ?', a: 'Pas forcément. Photographiez d’abord, puis sortez seulement les paquets ouverts et ceux qui montrent de la soie. Voir le stock en place aide le technicien à comprendre par où l’infestation a commencé. Il vous précise au téléphone ce qui doit être dégagé pour le traitement.' },
    { q: 'Dans un pavillon de Larue, où chercher si la cuisine est saine ?', a: 'Dans les autres dépôts : garage, abri, buanderie, combles. Un sac de croquettes entamé, des graines pour oiseaux, un vieux paquet de farine déplacé pour faire de la place suffisent à entretenir une mite alimentaire. Pour des lainages troués, pensez aux cartons et aux nids vides.' },
    { q: 'Ma villa du quartier Bretagne a des moineaux sous le toit : risque pour mes tapis ?', a: 'Tant que le nid est occupé, laissez-le tranquille. Une fois abandonné, ses plumes peuvent nourrir des larves de mites des vêtements, qui chercheront ensuite d’autres fibres. Faites retirer le nid vide, aspirez la zone et vérifiez les tapis de l’étage le plus proche.' },
    { q: 'Un bouquet d’épis acheté au marché aux fleurs peut-il contenir des mites ?', a: 'Les décorations en épis ou en fleurs séchées font partie des supports où la mite alimentaire peut se développer, selon l’université du Kentucky. Secouez doucement le bouquet au-dessus d’une feuille claire. Des grains percés, des fils ou une petite larve ? Il part dans un sac fermé.' },
    { q: 'Faut-il étiqueter ses bocaux pour éviter les mites ?', a: 'L’étiquette ne les arrête pas, le couvercle à joint, si. Noter la date d’ouverture aide toutefois à finir les produits dans l’ordre et à repérer ceux qui traînent. Un aliment consommé à temps n’a pas l’occasion de devenir un élevage.' },
    { q: 'Comment organiser une quarantaine à la maison ?', a: 'Mettez à part, dans des sacs ou des boîtes étanches, tout ce qui touchait le lot infesté. Regardez ces articles de nouveau quelques semaines plus tard. Ce qui reste net retourne en bocal, ce qui montre un fil s’en va. Ne rangez rien de neuf sur l’étagère avant son traitement.' },
    { q: 'Quelle est la première erreur à éviter en cas de papillons dans la cuisine ?', a: 'Pulvériser une bombe au-dessus des provisions. Vous touchez quelques adultes, vous manquez les larves cachées dans le paquet et vous exposez vos aliments au produit. Cherchez d’abord la denrée atteinte, écartez-la, puis faites traiter les fentes.' },
    { q: 'La mite alimentaire peut-elle passer à travers un emballage ?', a: 'Un carton ou un plastique fin n’offre pas une protection fiable, et un paquet replié n’est pas fermé. Le verre, le métal ou une boîte rigide à joint isolent mieux. Vérifiez aussi le couvercle : une larve de quelques millimètres profite d’un simple jour.' },
    { q: 'Mes pulls sont dans des housses : sont-ils à l’abri des mites des vêtements ?', a: 'Oui si la housse est vraiment close et si le pull était propre et sain en y entrant. Une larve enfermée avec la laine y trouve au contraire le gîte et le couvert. Lavez ou faites nettoyer d’abord, contrôlez les coutures, fermez ensuite.' },
    { q: 'Combien de temps un vêtement doit-il rester au froid ?', a: 'Au moins **deux semaines**, à une température comprise **entre −18 et −20 °C**, dans un sac étanche : ce sont les recommandations suivies par English Heritage pour ses textiles. Un petit sac de graines demande, lui, quatre jours à −18 °C selon l’université du Kentucky.' },
    { q: 'Les pièges à phéromones conviennent-ils à un professionnel ?', a: 'Comme outil de surveillance, oui. Ils attirent les mâles et permettent de savoir dans quelle zone des adultes circulent. Ils n’éliminent ni les œufs ni les larves : une réserve équipée de pièges mais jamais inspectée reste une réserve infestée.' },
    { q: 'Les mites sont-elles visibles toute l’année ?', a: 'La mite alimentaire peut voler en toute saison dès que la pièce atteint une vingtaine de degrés. Celle des vêtements se développe plus vite au chaud, avec un optimum proche de 28 °C pour ses larves. Dans un local non chauffé, le rythme ralentit sans que le problème soit réglé pour cela.' },
    { q: 'Que valent les anciennes boules antimites et les plaquettes de cèdre ?', a: 'Les premières contenaient parfois du paradichlorobenzène, dont l’emploi comme biocide n’est plus autorisé dans l’Union européenne depuis 2008. Les secondes sont rarement efficaces, d’après l’université du Kentucky. Aucune des deux ne remplace la recherche du textile infesté.' },
    { q: 'Y a-t-il un risque de piqûre ou de maladie ?', a: 'Non pour les piqûres, et aucune transmission de maladie n’est connue. Des allergies peuvent se manifester avec la mite des vêtements ; un médecin saura vous répondre. Des marques sur la peau au réveil conduisent plutôt à vérifier la literie : voir [punaises de lit à Chevilly-Larue](/punaises-de-lit/chevilly-larue).' },
    { q: 'Quelles communes proches de Chevilly-Larue couvrez-vous contre les mites ?', a: 'Toutes ses voisines : [Rungis](/mites/rungis), [Thiais](/mites/thiais), [Fresnes](/mites/fresnes), [L’Haÿ-les-Roses](/mites/l-hay-les-roses) et [Vitry-sur-Seine](/mites/vitry-sur-seine). Notre page [désinsectisation des mites](/services/mites) présente le service dans son ensemble.' },
    { q: 'Comment prendre rendez-vous avec un exterminateur à Chevilly-Larue ?', a: 'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp, avec une photo de l’insecte et une autre du rangement concerné. Dites-nous si vous êtes un particulier ou une entreprise. Nous répondons 7j/7 et nous proposons un créneau adapté à vos horaires.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_MIN,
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
      titre: 'Se débarrasser des mites à Chevilly-Larue (94550) : la check-list en 7 lignes',
      points: [
        '**Identifier** : aile grise et cuivrée dans la cuisine, papillon doré dans les lainages.',
        '**Inventorier** : placards, garage, abri, combles, décorations sèches.',
        '**Écarter** : le lot atteint part en sac fermé, ses voisins passent en quarantaine.',
        '**Traiter la place** : aspiration, vapeur sèche, insecticide dans les fentes si nécessaire.',
        '**Épargner** : aucun produit sur une denrée, un vêtement ou un lit.',
        '**Budget** : dès 120 € TTC la pièce, devis gratuit pour le reste ([détail des prix](/tarifs/mites)).',
        '**Urgence et suivi** : 7j/7 sans supplément, pièges de contrôle, garantie 1 an.',
      ],
    },
    barometre: 'Chaque donnée de cette page est rattachée à sa source, comme un lot à son étiquette : la liste figure tout en bas. À lire ensuite : [les mites dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites dans l’armoire](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte trouvé dans votre stock ne ressemble à aucune de ces fiches ? Notre page [identifier un nuisible](/identifier-nuisible) en présente d’autres, photos comprises.',
    methodes: {
      titre: 'Du bocal à l’entrepôt : les méthodes d’élimination des mites à Chevilly-Larue',
      intro: 'L’échelle change, les outils restent identiques. Ce qui varie, c’est l’ordre des opérations et la part que prend chacun d’eux.',
      items: [
        { t: 'Le tri par lots', x: 'Rien ne se traite correctement dans un placard plein. On retire, on ouvre, on classe. Chez un professionnel, la référence du lot est notée ; chez vous, un simple coup d’œil à l’étiquette suffit.' },
        { t: 'L’aspiration des emplacements', x: 'Un trou de taquet peut loger un cocon. L’embout passe partout où un rayonnage touche un mur, puis le contenu de l’aspirateur est sorti des locaux.' },
        { t: 'La chaleur de la vapeur sèche', x: 'Elle traite l’étagère, le joint, l’envers du tapis, sans laisser de produit à proximité des denrées. Un bois verni ou un tissu sensible fait l’objet d’une vérification préalable.' },
        { t: 'Le froid pour les textiles', x: 'Une solution lente et douce pour les fibres : le lainage reste en sac étanche deux semaines ou davantage. Pratique pour une pièce de valeur, elle ne concerne évidemment pas les murs.' },
        { t: 'L’insecticide, en dernier et au plus juste', x: 'Quand l’infestation déborde de son point de départ, un technicien Certibiocide l’applique dans les seuls interstices. Le local est réapprovisionné une fois le délai indiqué écoulé.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Chevilly-Larue : six engagements vérifiables',
      items: [
        { t: 'Une espèce nommée', x: 'Vous savez si vous avez affaire à une mite alimentaire, à une mite des vêtements ou à un anthrène avant de payer quoi que ce soit.' },
        { t: 'Un montant annoncé', x: '120 € TTC en entrée de tarif pour une pièce, un devis écrit pour le reste. L’heure et le jour n’y changent rien.' },
        { t: 'Un stock respecté', x: 'Nous ne condamnons pas un placard entier par facilité : ce qui est sain et bien fermé se garde.' },
        { t: 'Des locaux occupés pris en compte', x: 'Famille, équipe, clients : le passage se cale sur la vie du lieu, et le véhicule peut être banalisé si vous le demandez.' },
        { t: 'Des techniques au choix', x: 'Mécanique, vapeur, froid, produit ciblé : le technicien explique ce qu’il retient et ce qu’il écarte.' },
        { t: 'Un écrit à l’arrivée', x: 'Attestation, consignes de rangement et garantie d’un an : tout ce qu’un bailleur ou un contrôleur peut vous demander.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Chevilly-Larue : préparer le contrôle',
      faire: [
        'Lister **tous les dépôts** : cuisine, garage, abri, combles, cave.',
        'Mettre les paquets ouverts **sous sac étanche**, un par un.',
        'Relever la **marque de lot** d’une denrée suspecte si vous êtes un professionnel.',
        'Ensacher à part les **lainages percés** et leurs voisins immédiats.',
        'Prendre en photo le **rangement complet**, puis l’insecte.',
      ],
      eviter: [
        'Déplacer un sac atteint vers une **réserve saine**.',
        'Faire le plein de provisions **avant** le traitement.',
        'Diffuser un **insecticide du commerce** près des aliments.',
        'Donner un lainage touché sans l’avoir **assaini**.',
        'Compter sur des **boules** ou des sachets parfumés pour protéger la laine.',
      ],
      note: 'Votre inventaire révèle des lainages percés et des peaux velues, sans fil ni étui ? Orientez-vous vers [notre article sur les anthrènes](/blog/anthrenes-origine-traitement) avant de réserver.',
    },
    tarifsIntro: 'À Chevilly-Larue, une cuisine d’appartement et un entrepôt de denrées ne relèvent pas du même calcul. Le premier cas a un prix de départ clair, le second un devis après échange avec le responsable. Les deux sont établis sans frais.',
    garantie: {
      titre: 'Garantie anti-mites à Chevilly-Larue : ce qui est contrôlé pendant un an',
      paras: [
        'Le critère n’est pas le premier papillon venu, qui peut sortir d’un cocon ancien. C’est la tendance. Une plaque relevée à intervalles réguliers doit montrer de moins en moins de mâles, et vos bocaux doivent rester nets.',
        'Si la courbe remonte ou si une larve se présente, vous nous appelez et nous contrôlons à nouveau le stock et les emplacements, avec un passage supplémentaire si besoin. Cette **garantie d’un an** va de pair avec deux habitudes de votre côté : des denrées en contenants étanches, des lainages nettoyés avant leur mise en réserve.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Chevilly-Larue : grossistes, cuisines, commerces',
      intro: 'L’alimentaire occupe une place à part dans la commune. Nous travaillons sur devis, à des heures compatibles avec votre activité, et nous laissons un écrit après chaque passage.',
      items: [
        { t: 'Grossistes et entrepôts', x: 'Isolement du lot, contrôle des palettes voisines, traitement des murs et des racks vidés, pièges de suivi. Le règlement (CE) n° 852/2004 fait de la lutte contre les organismes nuisibles une obligation d’hygiène.' },
        { t: 'Restaurants et cuisines collectives', x: 'Farine, riz, légumes secs, épices : la réserve sèche est vérifiée sac par sac, puis les joints des étagères sont traités avant la remise en service.' },
        { t: 'Fleuristes et décorateurs', x: 'Épis, graines et fleurs séchées peuvent héberger la mite alimentaire. Nous examinons le stock et l’atelier, en gardant à l’écart les compositions fraîches.' },
        { t: 'Boutiques textiles et pressings', x: 'Un lainage déposé par un client peut arriver avec ses larves. Un point de contrôle à la réception et un traitement de la réserve protègent les autres pièces.' },
      ],
    },
    prevention: {
      titre: 'Empêcher le retour des mites à Chevilly-Larue : gérer son stock comme un pro',
      items: [
        { t: 'Contrôle à l’entrée', x: 'Un sachet neuf s’ouvre et se regarde avant de rejoindre l’étagère. Quelques secondes suffisent pour repérer des grains collés ou un fil.' },
        { t: 'Conditionnement étanche', x: 'Verre, métal ou boîte à joint pour la farine, le riz, les noix et les croquettes. Un contenant abîmé se remplace.' },
        { t: 'Rotation', x: 'Le plus ancien devant, le plus récent derrière, y compris pour les graines du jardin et les biscuits du goûter.' },
        { t: 'Mise en réserve des lainages', x: 'Propres, secs, enfermés, avec une vérification à mi-saison. Un vêtement que l’on ne portera plus se donne après lavage, au lieu de dormir au fond.' },
        { t: 'Nettoyage des emplacements vides', x: 'Profitez d’une étagère dégarnie pour aspirer ses trous et ses rebords. C’est le seul moment où ces endroits sont accessibles.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Chevilly-Larue (94550) : isoler le lot, appeler, traiter',
      paras: [
        'Un stock à livrer, un service qui approche, une cuisine familiale envahie : dans ces moments, chaque carton déplacé peut étendre le problème. Laissez le lot suspect où il est, couvrez-le ou fermez-le, puis joignez-nous au **07 68 07 72 19**. Nous répondons aux **urgences** 7 jours sur 7.',
        'Sur la base de vos photos, notre **exterminateur de mites** vous dit ce qui peut circuler et ce qui doit attendre, vous donne un prix ou un devis et organise le traitement à Chevilly-Larue, en soirée ou le week-end si c’est plus simple.',
      ],
    },
    mairieNote: 'À Chevilly-Larue, la **mairie** ne traite pas les mites d’un logement ou d’une entreprise : c’est l’affaire de l’occupant, du **bailleur**, du **syndic** ou de l’exploitant. Un local insalubre qui entretient des insectes au détriment du voisinage peut, lui, être signalé au service d’hygiène.',
  },
}

export default fiche
