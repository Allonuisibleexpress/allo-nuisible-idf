// Mites à Sainte-Geneviève-des-Bois (25/12/2026). Angle : l’orangerie. Le parc du château garde une orangerie et une serre, où l’on met à l’abri ce qui craint le froid : ce que l’on rentre, à quelle température on le garde, ce que l’on regarde avant de le ressortir.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sainte-genevieve-des-bois.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91549', 'Sainte-Geneviève-des-Bois')
const INSEE = { label: 'Insee, dossier complet, Sainte-Geneviève-des-Bois (91549) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91549' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une orangerie sert à passer l’hiver au doux. Celle du château de Sainte-Geneviève-des-Bois a été pensée pour les plantes ; votre maison chauffée, elle, convient aussi aux mites. Un sac de graines rentré du jardin, un plaid monté du garage, et l’insecte est au chaud jusqu’au printemps. Nous trouvons ce qui l’a fait entrer, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Sainte-Geneviève-des-Bois (91700) : ce que l’hiver met à l’abri',
    paras: [
      'Dehors, le froid ralentit tout. Dedans, un radiateur suffit à maintenir la belle saison. La **mite alimentaire** ne donne ses papillons qu’aux environs de **20 °C**, la température d’un séjour : elle peut donc se reproduire de novembre à mars dans une cuisine. La **mite des vêtements**, elle, profite de l’ombre d’une armoire et de la laine qui y repose. Quand un client appelle notre **société de désinsectisation**, la première question porte sur ce qui a été rentré, rangé ou monté depuis quelques mois.',
      'La ville s’y prête par son bâti. Pour **35 438 habitants** répartis sur **9,38 km²** (Insee), maisons et appartements s’équilibrent presque : **48,1 %** contre **51,6 %**. Près d’une résidence principale sur trois possède cinq pièces ou davantage. Un garage, un comble, une chambre libre : voilà des abris où l’on dépose une chose fragile, et où personne ne repasse avant longtemps.',
      'Nos techniciens **Certibiocide** arrivent de Saint-Maurice par l’A86, l’A6 et la N104, sans majoration le soir ni le week-end. Tout ce qui se réfugie au chaud n’est pas une mite : des sachets grignotés et de petites crottes noires renvoient aux [souris à Sainte-Geneviève-des-Bois](/souris/sainte-genevieve-des-bois), des insectes plats qui détalent sous l’évier aux [cafards à Sainte-Geneviève-des-Bois](/cafards/sainte-genevieve-des-bois).',
    ],
  },
  chiffres: [
    { valeur: '31,5 %', texte: 'des résidences principales de Sainte-Geneviève-des-Bois ont cinq pièces ou plus. Chaque pièce peu chauffée devient une remise où une laine peut dormir des années.', source: INSEE },
    { valeur: '53,1 %', texte: 'des ménages habitent leur logement depuis dix ans au moins : le grenier a eu le temps de se remplir, et l’inventaire de se perdre.', source: INSEE },
    { valeur: '20 °C', texte: 'environ, le seuil à partir duquel la mite alimentaire donne des papillons. Une cuisine habitée y est en janvier comme en juillet.', source: WIKI_PLODIA },
    { valeur: '2 semaines', texte: 'de congélation au moins, entre −18 et −20 °C, pour un textile atteint : un vrai hiver, que la maison ne fournit pas toute seule.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Sainte-Geneviève-des-Bois : les abris à visiter dans cinq secteurs',
    intro: 'Le territoire dessine un croissant de cinq kilomètres et demi, de la vallée de l’Orge au plateau. Un ancien bourg, deux hameaux d’origine, des résidences, des bois : nous adaptons la visite aux endroits où l’on peut mettre quelque chose de côté.',
    zones: [
      {
        nom: 'Le centre-ville, autour du château',
        texte: 'Un donjon, des douves, un parc avec sa **serre** et son **orangerie** : le centre a gardé des bâtiments faits pour abriter. Dans les logements alentour, la même fonction revient au cellier, à la véranda, au placard d’entrée. Si vous y rentrez à l’automne des graines pour oiseaux, un coussin de laine ou un bouquet d’épis, ouvrez-les avant. Une **larve de mite** voyage très bien au fond d’un sac, et l’hiver ne la dérangera plus.',
        photo: photoVille('sainte-genevieve-des-bois', 'serre-parc.jpg', 'Orangerie en maçonnerie et serre vitrée dans le parc du château, à Sainte-Geneviève-des-Bois', 'La **serre et l’orangerie** du château : comme elles, une pièce chauffée fait passer l’hiver à ce que l’on y rentre, mites comprises.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Serre_Orangerie_Ch%C3%A2teau_-_Sainte-Genevi%C3%A8ve-des-Bois_%28FR91%29_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'Le Perray et la gare du RER C',
        texte: 'Le **Perray** fut un hameau, faillit devenir une commune, et reste le quartier le plus autonome de la ville. Autour de la gare, les pavillons ont chacun leurs dépendances. Le trajet à surveiller est court : du garage à la cuisine, d’un sac de **croquettes** posé près de la voiture au placard à céréales. Tant que l’on traite la cuisine seule, le garage la réapprovisionne en papillons.',
        photo: photoVille('sainte-genevieve-des-bois', 'gare.jpg', 'Une passerelle de métal enjambe les voies à la gare de Sainte-Geneviève-des-Bois', 'La **gare du Perray**, sur la ligne C : dans les pavillons voisins, le garage fait partie de l’enquête autant que la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sainte_Genevi%C3%A8ve_Bois_-_Sainte-Genevi%C3%A8ve-des-Bois_(FR91)_-_2026-08-07_-_2.jpg'),
      },
      {
        nom: 'Saint-Hubert, les Aunettes et les Bois Clairs',
        texte: 'Ici dominent les **immeubles**. Quand le chauffage y est régulier, la mite alimentaire trouve ce qu’une orangerie donne à un citronnier : une chaleur constante, sans coup de froid. Elle circule en outre d’un palier à l’autre par les portes. À **Saint-Hubert** ou aux **Aunettes**, quand deux cuisines voisines voient des papillons, nous conseillons de les faire visiter ensemble, en lien avec le bailleur.',
        photo: photoVille('sainte-genevieve-des-bois', 'saint-hubert.jpg', 'Le quartier Saint-Hubert et ses immeubles, à Sainte-Geneviève-des-Bois', 'Des immeubles de **Saint-Hubert** : la chaleur stable d’un appartement permet aux mites de cuisine de se reproduire en plein hiver.', 'Mehdi OUICI', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:St_Hubert_SGDB8.JPG'),
      },
      {
        nom: 'Le Parc Pierre et la lisière du bois des Trous',
        texte: 'À l’est, la ville touche à **soixante-quinze hectares** de bois communaux. Un petit papillon entré par une fenêtre un soir d’été vient peut-être de là et ne menace ni vos pulls ni votre farine : la photo le dira. En revanche, un **nid d’oiseau vide** sous une tuile est une vraie réserve de plumes pour les larves de la mite des vêtements. Nous vérifions l’un sans négliger l’autre.',
        photo: photoVille('sainte-genevieve-des-bois', 'bois-des-trous.jpg', 'Sol en creux et jeunes arbres dans le bois des Trous, à Sainte-Geneviève-des-Bois', 'Le **bois des Trous** : près des arbres, il faut savoir distinguer une mite d’un papillon de passage, et penser aux nids abandonnés.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Bois_des_Trous_(Essonne)_1.jpg'),
      },
      {
        nom: 'Liers, la Croix-Blanche et les rues de pavillons',
        texte: 'Au sud, l’ancien hameau de **Liers** voisine avec la vaste zone d’activités de la **Croix-Blanche**. D’un côté, des maisons, leurs combles et leurs cabanes. De l’autre, des surfaces commerciales avec des stocks. Même logique dans les deux cas : on examine ce qui entre, on isole ce qui semble douteux, on ne mélange pas l’ancien et le neuf. La différence tient à l’échelle, et au devis.',
        photo: photoVille('sainte-genevieve-des-bois', 'rue-emile-kahn.jpg', 'Pavillons aux toits de tuiles le long d’une rue droite et plantée, à Sainte-Geneviève-des-Bois', 'Une **rue de pavillons** à Sainte-Geneviève-des-Bois : combles, cabane et garage peuvent abriter un lainage oublié.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Émile_Kahn_-_Sainte-Geneviève-des-Bois_(FR91)_-_2026-08-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite passe l’hiver chez vous à Sainte-Geneviève-des-Bois ? Quatre photos',
    intro: 'L’une aime la chaleur et les placards à provisions, l’autre le calme et la laine. Regardez l’aile, le lieu, puis les traces. En cas d’hésitation, une photo sur WhatsApp suffit pour que nous vous répondions.',
    items: [
      {
        nom: 'La mite de cuisine, active toute l’année au chaud',
        texte: 'Ses ailes semblent trempées à moitié dans du **cuivre** : la base reste **gris clair**, le bout est roux. Le papillon ne touche pas à vos aliments, il y dépose ses œufs, de **100 à 300** par femelle. Une fois sorties, les larves se nourrissent de farine, de noix, de chocolat ou de semoule. En février, un vol au-dessus du plan de travail n’a donc rien d’une erreur de calendrier.',
        photo: { ...PH_PYRALE, legende: 'La **mite de cuisine** et son aile à moitié cuivrée : en logement chauffé, on la croise même en février.' },
      },
      {
        nom: 'Le même insecte, tombé au fond d’un placard',
        texte: 'Mort, il perd de son éclat, mais la frontière entre les deux couleurs subsiste. Ne vous contentez pas de le balayer. Autour de lui, ouvrez les boîtes : un voile sur la farine, des grains collés, une chenille **blanc sale à rosée**. Le nombre renseigne sur l’ancienneté, d’après l’université du Kentucky. Pour nous, un seul mort appelle un contrôle, dix appellent un traitement.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire** retrouvée morte : un prétexte pour ouvrir toutes les boîtes du même placard.' },
      },
      {
        nom: 'La mite des lainages, qui préfère l’ombre',
        texte: 'Plus petite, entièrement **dorée**, elle mesure de **7 à 10 mm** et s’esquive devant la lumière. On la remarque quand on déplace un manteau, rarement près d’une lampe. L’adulte ne mange pas : le dommage vient des larves nées de ses **40 à 50 œufs**. Près d’une source de chaleur, vers **28 °C**, elles se développent au mieux.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des lainages** : dorée d’un bout à l’autre, elle court dans les plis au lieu de tourner autour des lampes.' },
      },
      {
        nom: 'Les trous du retour de saison',
        texte: 'La surprise attend au moment de ressortir les affaires. Un pull sain en avril présente à l’automne des **zones rasées**, des perforations au col, des filaments de soie et des grains de la couleur du fil. Les larves ont travaillé pendant que la porte restait fermée. S’il n’y a ni fil ni tube, mais des mues velues, il s’agit plutôt d’anthrènes.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves** dans une étoffe de laine : on les découvre au moment de ressortir les vêtements.' },
      },
    ],
  },
  local: {
    titre: 'Rentrer, garder, ressortir : trois moments où les mites en profitent',
    paras: [
      '**On rentre.** Avec les premiers froids, des objets passent du dehors au dedans : graines de la mangeoire, noix, coussins, couverture du banc, bouquets séchés. Chacun peut transporter un œuf ou une larve. La mite alimentaire a une préférence pour les farines grossières et n’épargne ni les graines pour oiseaux, ni les croquettes ; la mite des vêtements suit la laine et la plume. Deux minutes d’inspection sur le pas de la porte valent mieux qu’un placard entier à vider en décembre.',
      '**On garde.** Un appartement tenu à vingt degrés ne connaît pas de saison morte. Le cycle de la mite alimentaire dure de **30 à 300 jours**, et peut tomber à **25 jours** quand tout lui convient. Les légumes secs en trop grande quantité, le thé reçu en cadeau, le cacao sorti une fois l’an : ce sont les paquets sans mouvement qui posent problème. Un bocal étanche, une étagère dégagée, et le voyageur clandestin reste enfermé où il est entré.',
      '**On ressort.** Vêtements de demi-saison, tapis, couette de plumes : le déballage est le moment des mauvaises nouvelles. L’université du Kentucky observe que les vêtements portés régulièrement sont rarement atteints. Une housse que l’on n’ouvre qu’une fois par an est donc un lieu à risque, et davantage encore si le vêtement a été rangé avec des traces de transpiration.',
      'Entre ces trois moments, il y a la **propriété**. Les propriétaires forment **59,2 %** des ménages de la ville (Insee), et ils décident eux-mêmes des travaux chez eux. Mieux isoler, mieux chauffer est une bonne chose, et cela n’éloigne pas les mites : une maison confortable l’est aussi pour elles. La parade se trouve dans le rangement, puis, quand elles sont là, dans un traitement qui va jusqu’à la source.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Sainte-Geneviève-des-Bois (91700) : de l’inspection à la remise en place',
    etapes: [
      { t: 'La visite d’entrée, par photo', x: 'Une image du papillon ou du dégât, le nom du quartier, la liste de ce que vous avez rentré récemment : cela permet de reconnaître l’espèce et d’annoncer un prix, **à partir de 120 € TTC la pièce**. Au-delà d’une pièce, ou pour un commerce, le devis reste gratuit ([tarif du traitement des mites](/tarifs/mites)).' },
      { t: 'Le tour des abris', x: 'Sur place, le technicien commence par la pièce où l’on voit l’insecte et continue vers les remises : garage, cellier, comble, coffre du banc, malle. Il ouvre, soulève, éclaire. L’objectif est de désigner la source, ou au moins le périmètre où elle se trouve, avant de sortir le moindre appareil.' },
      { t: 'Le soin selon la matière', x: 'Meuble, sol et plinthes reçoivent une **aspiration** puis, si le matériau le tolère, de la **vapeur sèche**. Une laine fine ou une fourrure prend le chemin du **froid**. L’**insecticide professionnel** intervient par touches, dans les fissures où des larves se sont glissées, jamais sur ce que vous mangez, portez ou étendez sur un lit.' },
      { t: 'La remise en place', x: 'On ne rend pas un placard comme on l’a trouvé. Vous savez quoi remettre, dans quel contenant et après quel délai. Un **piège à phéromones** surveille les mâles, l’attestation est remise sur demande, et la **garantie d’un an** prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Sainte-Geneviève-des-Bois (91700) : cinq situations types à la loupe',
    cas: [
      { t: 'Le sac de tournesol rentré du jardin', x: 'Prenons un sac entamé au printemps, laissé sous un abri, puis posé dans la cuisine quand il fait froid. Quelques semaines passent et des papillons volent près de l’évier. Le sac est la source. On l’évacue, on aspire le placard voisin et ses perçages, puis on contrôle les paquets que les larves auraient pu gagner.' },
      { t: 'La couette de plumes de la chambre d’amis', x: 'Une pièce fermée, un lit prêt, un édredon ancien : la situation est idéale pour la mite des vêtements. En soulevant la housse, on trouve des fils et des grains sombres. L’édredon part au froid ou au nettoyage, le sommier et le tour du lit sont aspirés, et le dessous de l’armoire est vérifié.' },
      { t: 'Une cuisine des Bois Clairs touchée en plein hiver', x: 'Imaginons que la neige tienne et que des papillons s’affolent sous la hotte. Le chauffage collectif explique la saison, pas l’origine. Nous passons en revue farine, riz, épices, puis la gamelle du chat. Si rien n’apparaît, la porte du palier devient une piste, et le gardien un interlocuteur.' },
      { t: 'Le manteau ressorti d’une housse', x: 'La fermeture était restée ouverte de quelques centimètres. À l’intérieur, deux manteaux sur trois sont abîmés aux revers. Situation type : tous partent au nettoyage à sec, y compris celui qui paraît intact, pendant que nous traitons les parois, la barre et le bas de la penderie.' },
      { t: 'Un magasin de la Croix-Blanche avec un rayon animalerie', x: 'Dans ce cas imaginé, des croquettes stockées en hauteur et des graines en vrac partagent une réserve. Nous proposons d’ouvrir les palettes entamées, de sortir les lots suspects, de traiter les étagères vides et de poser des pièges de contrôle. Tout se fait avant l’ouverture, sur devis.' },
    ],
  },
  quiPaie: {
    titre: 'À qui revient la facture d’un traitement contre les mites à Sainte-Geneviève-des-Bois ?',
    paras: [
      'Chez un **propriétaire occupant**, la réponse est simple : il commande et il règle. Dans une ville où ils forment près de six ménages sur dix, c’est le cas de figure le plus courant. Reste à vérifier, en copropriété, que la source ne se trouve pas dans un comble ou un local appartenant à tous.',
      'Chez un **locataire**, tout dépend de l’origine. Des mites entrées avec un achat ou développées dans une penderie relèvent en principe de l’entretien par l’occupant. À l’inverse, un logement remis déjà infesté ne respecte pas l’obligation de décence de la loi du 6 juillet 1989 : son article 6 vise l’absence d’espèces nuisibles et de parasites. Signalez-le par écrit dès les premiers jours, avec vos clichés.',
      'Pour les **parties communes**, adressez-vous au syndic ou au bailleur, qui décide de l’intervention ; la désinsectisation de ces espaces peut ensuite figurer dans les charges récupérables. Nous fournissons une attestation utile à chacun. Les situations plus délicates sont traitées dans [notre article sur la location et la copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour traiter des mites à Sainte-Geneviève-des-Bois ?', a: 'Le premier prix est de **120 € TTC**, pour une pièce. S’il faut traiter une maison avec garage et comble, ou un magasin, vos photos servent à établir un devis gratuit. Voir aussi nos [prix pour les mites](/tarifs/mites).' },
    { q: 'Est-il normal de voir des mites en plein hiver ?', a: 'Oui, dans un logement chauffé. Il faut environ 20 °C pour que des papillons sortent des cocons, et une cuisine les atteint toute l’année. Le gel du dehors ne règle donc rien à l’intérieur : seule la recherche du paquet infesté y met fin.' },
    { q: 'Mon pavillon du Perray a un garage non chauffé : les mites y survivent-elles ?', a: 'Le froid ralentit leur développement, il ne garantit pas leur disparition. Un hiver de garage n’a rien à voir avec quatre jours à −18 °C. Un sac de croquettes ou de graines entreposé là reste à examiner avant de rejoindre la cuisine.' },
    { q: 'Je possède une véranda à Sainte-Geneviève-des-Bois : puis-je y garder des coussins de laine ?', a: 'Oui, à condition de les laver, de les sécher et de les glisser dans une housse bien close. Déposés tels quels dans un coffre, ils offrent de la laine, de l’ombre et des traces de transpiration. Contrôlez le coffre deux ou trois fois par an.' },
    { q: 'Les papillons du bois des Trous peuvent-ils infester ma maison ?', a: 'Un papillon de forêt égaré dans le salon n’attaque ni la semoule ni les tricots. Pour lever le doute, photographiez ses ailes au repos. Gris puis cuivre : mite alimentaire. Doré uniforme : mite des vêtements. Tout autre dessin a de bonnes chances d’être un visiteur.' },
    { q: 'J’habite Saint-Hubert : le chauffage collectif favorise-t-il les mites ?', a: 'Il leur évite l’hiver, sans être la cause de leur arrivée. L’insecte entre avec une denrée ou par une porte. Ce chauffage explique en revanche que les générations s’enchaînent en décembre ou en janvier, et qu’attendre le printemps soit une mauvaise idée.' },
    { q: 'La zone de la Croix-Blanche est-elle dans votre secteur d’intervention ?', a: 'Oui, comme toute la commune. Pour un commerce, nous demandons le type de stock, la surface et les heures creuses. Le devis distingue l’inspection, le traitement des rayonnages et la surveillance par pièges.' },
    { q: 'Nous avons hérité d’un tapis à Liers, il est resté au grenier : comment l’examiner ?', a: 'Déroulez-le dehors ou sur un drap clair, l’envers vers vous. Cherchez des plaques de soie, des zones dégarnies en bordure, des crottes de la teinte du motif. Si vous en voyez, roulez-le dans un film ou une housse fermée et envoyez-nous une photo avant de le rentrer.' },
    { q: 'Puis-je congeler mes lainages moi-même ?', a: 'Oui pour une petite pièce : sac étanche, air chassé, puis au moins deux semaines entre −18 et −20 °C. Attendez le retour à température ambiante avant de l’ouvrir. Cela soigne le pull, mais pas l’armoire d’où il vient, qu’il faut traiter en parallèle.' },
    { q: 'Une housse suffit-elle à protéger une veste de laine ?', a: 'Seulement si elle ferme entièrement et si la veste y entre propre. Une housse entrebâillée ou un vêtement déjà porteur d’œufs donne l’effet inverse : l’insecte y est tranquille. Lavage ou nettoyage à sec d’abord, fermeture ensuite.' },
    { q: 'Quels produits secs les mites préfèrent-elles ?', a: 'Les farines grossières arrivent en tête. Suivent les céréales, la semoule, les noix, les fruits secs, le chocolat, le lait en poudre, le cacao, les légumineuses, les pâtes, le thé et les épices. Les croquettes et les graines pour oiseaux complètent la liste.' },
    { q: 'Un sachet neuf, jamais ouvert, peut-il contenir des larves ?', a: 'Oui. Il peut avoir été contaminé avant l’achat, et un emballage fin ne les retient pas toujours. Transvasez dès le retour des courses, en regardant le contenu à la lumière. Une matière grumeleuse, reliée par des fils, se jette dans un sac noué.' },
    { q: 'Faut-il laver les placards au vinaigre ?', a: 'Une étagère propre, c’est bien, mais le nettoyage à lui seul ne déloge pas une larve enfoncée dans un trou de fixation. L’aspiration de ces creux compte davantage que le choix du liquide. Et la source, elle, se trouve dans un aliment.' },
    { q: 'Quelle différence entre une larve de mite et une larve d’anthrène ?', a: 'La première est lisse, blanc crème, et file de la soie. La seconde est velue et abandonne de petites mues. Elles apprécient les mêmes lainages, ce qui explique la confusion. Notre article sur [l’anthrène](/blog/anthrenes-origine-traitement) montre les deux.' },
    { q: 'Les mites sont-elles un risque pour la santé de ma famille ?', a: 'Pas de piqûre, pas de maladie connue. Seule réserve : une personne allergique peut réagir à la présence de mites des vêtements. Écartez les aliments souillés, et consultez un professionnel de santé si un symptôme vous inquiète.' },
    { q: 'Proposez-vous un traitement sans insecticide ?', a: 'Oui, chaque fois que la situation s’y prête : aspiration, vapeur sèche, froid, rangement étanche. L’insecticide ciblé devient utile si des larves se sont réparties derrière les plinthes. Vous connaissez notre choix et ses raisons avant le début.' },
    { q: 'Combien de temps dure le cycle d’une mite des vêtements ?', a: 'D’**un mois à deux ans**, selon la chaleur et la nourriture. Un comble frais peut donc entretenir une infestation très lente, qui passe inaperçue plusieurs saisons. C’est pourquoi nous inspectons aussi les pièces où rien ne vole.' },
    { q: 'Peut-on se contenter de pièges à phéromones ?', a: 'Non. Ils attirent les mâles d’une seule espèce, tandis que les femelles pondent et que les larves mangent. Nous les posons après le traitement, comme un thermomètre : ils mesurent, ils ne guérissent pas.' },
    { q: 'Jusqu’où intervenez-vous autour de Sainte-Geneviève-des-Bois ?', a: 'Dans toute l’Essonne et toute l’Île-de-France, avec les mêmes tarifs et la même garantie. Les villes, les méthodes et les étapes sont réunies sur la page [traitement contre les mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous ?', a: 'Appelez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp, images à l’appui. Dites-nous ce que vous avez rentré, jeté et lavé. Un **exterminateur** vous donne le prix, les gestes à faire en attendant et les créneaux possibles, soir et week-end compris.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Sainte-Geneviève-des-Bois', 'quartiers, Perray, Liers, Croix-Blanche, bois communaux, transports'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Sainte-Geneviève-des-Bois (91700) : le résumé',
      points: [
        '**La chaleur du logement** remplace l’été : la mite alimentaire s’y reproduit douze mois sur douze.',
        '**Tout ce qui entre s’inspecte** : graines, noix, coussins, bouquets, vêtements d’occasion.',
        '**La mite des vêtements** vise ce qui dort : housse mal fermée, tapis roulé, édredon.',
        '**Le prix** part de 120 € TTC pour une pièce ; maison ou magasin sur devis ([tarifs](/tarifs/mites)).',
        '**Le traitement** associe aspiration, vapeur, froid et, dans les fentes seulement, insecticide.',
        '**Vos provisions et vos textiles** restent à l’écart de tout produit.',
        '**En urgence** : une équipe joignable 7j/7, sans majoration, et un an de garantie.',
      ],
    },
    barometre: 'Les températures et les durées données ici sont celles des sources listées en fin de page, avec leurs liens. À lire en complément : [reconnaître les deux mites en 7 différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [protéger ses vêtements des mites](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant de rentrer un objet douteux, un détour par l’outil [identifier un nuisible](/identifier-nuisible) aide à mettre un nom sur la bête aperçue dessus.',
    methodes: {
      titre: 'Chaud, froid, aspiration : les méthodes d’élimination des mites que nous utilisons',
      intro: 'La température joue pour l’insecte tant qu’elle reste douce. Poussée d’un côté ou de l’autre, elle joue contre lui. Voici comment nous nous en servons, et ce qui complète.',
      items: [
        { t: 'Retirer ce qui se voit', x: 'Un tri à la lumière, puis l’aspiration des rayures, des charnières et des bordures. Une partie des œufs et des cocons quitte la pièce avant même que l’on parle de traitement.' },
        { t: 'Monter la température', x: 'La vapeur sèche traverse les fibres d’un tapis et l’interstice d’un meuble. Elle s’utilise sur ce qui supporte la chaleur, au plus près de la surface, sans rien laisser derrière elle.' },
        { t: 'La faire descendre', x: 'Les matières délicates passent au froid, bien emballées. Un congélateur à −18 °C tenu deux semaines convient aux textiles ; un simple balcon en janvier, avec ses redoux, n’offre pas cette constance.' },
        { t: 'Traiter les interstices', x: 'Un insecticide réservé aux professionnels, appliqué dans les fentes par un technicien Certibiocide. Les denrées sont sorties avant et ne reviennent qu’après le délai annoncé.' },
        { t: 'Surveiller', x: 'Une plaque collante à phéromone, un emplacement noté, un relevé de temps en temps. Si les mâles se raréfient, le traitement anti-mites a porté ; s’ils persistent, il reste une source.' },
      ],
    },
    pourquoi: {
      titre: 'Contre les mites à Sainte-Geneviève-des-Bois, ce que notre société de désinsectisation fait autrement',
      items: [
        { t: 'Nous demandons ce qui est entré', x: 'Un achat, un héritage, un sac de graines : cette conversation fait gagner du temps sur la recherche du foyer.' },
        { t: 'Nous visitons les annexes', x: 'Garage, comble, cabane, véranda. Dans une ville à moitié pavillonnaire, s’arrêter à la cuisine reviendrait à ne lire qu’une page sur deux.' },
        { t: 'Nous respectons les matières', x: 'Soie, plume, fourrure, tapis noué : le procédé est choisi selon l’étiquette et l’état, pas selon l’appareil qui se trouve dans le camion.' },
        { t: 'Nous annonçons le montant', x: 'À partir de 120 € TTC, fixé avant la visite d’après vos images. Les soirées et les dimanches ne coûtent pas plus cher.' },
        { t: 'Nous savons rester discrets', x: 'Un véhicule sans marquage peut être demandé. Avoir des mites ne dit rien de la tenue d’une maison, et la rue n’a pas à en débattre.' },
        { t: 'Nous restons joignables', x: 'La garantie court un an. Une question sur un piège, une chenille aperçue, un doute sur une housse : vous avez un interlocuteur.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien : ce qui reste dehors, ce qui reste dedans',
      faire: [
        'Laisser **sur le pas de la porte** tout sac de graines ou tapis suspect, bien fermé.',
        'Regarder les **farines et céréales** à la lampe, contenant par contenant.',
        'Prendre en photo le **papillon posé**, ailes repliées, de près.',
        'Regrouper les **lainages sains** dans une housse étanche.',
        'Relever dans quelle **pièce chauffée** les insectes volent le plus.',
      ],
      eviter: [
        'Couper le **chauffage** en pensant geler les mites : la maison ne descendra jamais assez bas.',
        'Monter au **grenier** les affaires abîmées pour s’en occuper plus tard.',
        'Diffuser un **aérosol** sur la penderie, vêtements compris.',
        'Compter sur le **cèdre**, dont l’effet est rarement au rendez-vous selon l’université du Kentucky.',
        'Remettre en service des **antimites anciens** au paradichlorobenzène, biocide interdit en Europe depuis 2008.',
      ],
      note: 'Vous avez déjà jeté le paquet coupable ? Dites-nous ce qu’il contenait et depuis quand il était ouvert : cela oriente la suite de la recherche.',
    },
    tarifsIntro: 'Pour établir un prix à Sainte-Geneviève-des-Bois, nous regardons l’espèce, le nombre de pièces, la présence d’annexes et les textiles à traiter au froid ou à la vapeur. Vos photos remplacent une visite préalable.',
    garantie: {
      titre: 'Un an de garantie : que se passe-t-il si les mites reviennent à Sainte-Geneviève-des-Bois ?',
      paras: [
        'Vous nous écrivez, nous regardons. Si l’infestation reprend dans l’année, la recherche recommence : pièges, placards, annexes, objets arrivés depuis. Un nouveau traitement suit si besoin, et vous n’avez rien à démontrer pour en bénéficier.',
        'Un hiver complet passé sans vol ni larve est un bon indicateur pour la cuisine. Pour les lainages, la patience est de mise, car un cycle peut s’étirer sur deux ans. La vérification au moment de ressortir les vêtements garde donc tout son intérêt, même après une intervention réussie.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, bailleurs : les mites côté professionnels à Sainte-Geneviève-des-Bois',
      intro: 'Une réserve tempérée et des cartons empilés forment, eux aussi, un bel abri d’hiver. Nous intervenons sur devis, hors présence du public, et chaque passage est consigné par écrit.',
      items: [
        { t: 'Métiers de bouche', x: 'Inspection des farines, du chocolat, des fruits secs, puis traitement des fentes de la réserve. L’hygiène des denrées, encadrée par le règlement (CE) n° 852/2004, impose de ne pas laisser les insectes s’installer.' },
        { t: 'Jardineries et animaleries', x: 'Graines, mélanges pour oiseaux, aliments secs : ces rayons concentrent ce que la mite alimentaire recherche. Nous contrôlons les sacs ouverts et le dessous des palettes.' },
        { t: 'Bailleurs et syndics', x: 'Visite de plusieurs cuisines d’un même immeuble, conseils remis aux occupants, attestation. Nos [prestations pour les professionnels](/professionnels) décrivent le déroulé.' },
        { t: 'Ameublement et textile', x: 'Tapis de laine, coussins garnis de plumes, feutres : un lot atteint se met à l’écart, et la réserve se traite avant d’accueillir le suivant.' },
      ],
    },
    prevention: {
      titre: 'Le calendrier de l’orangerie : cinq rendez-vous pour éviter les mites',
      items: [
        { t: 'Aux premiers froids', x: 'Ouvrir les sacs avant de les rentrer. Un petit paquet de graines peut passer quatre jours au congélateur, à −18 °C, avant de rejoindre son bidon.' },
        { t: 'Au cœur de l’hiver', x: 'Un coup de lampe dans les placards à provisions, surtout ceux qui touchent un radiateur, un four ou un tuyau chaud.' },
        { t: 'Au redoux', x: 'Laver, sécher et fermer. Les lainages partent en housse étanche le jour où ils sortent de la machine, pas trois semaines après.' },
        { t: 'À la belle saison', x: 'Secouer dehors et aspirer l’envers des tapis sains. Vérifier les avant-toits : un nid déserté s’enlève après le départ des oiseaux.' },
        { t: 'À la rentrée', x: 'Finir les fonds de paquet avant d’en ouvrir d’autres, et déballer les vêtements d’hiver un par un, à la lumière du jour.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Sainte-Geneviève-des-Bois (91700) : n’attendez pas le printemps',
      paras: [
        'Dans une maison chauffée, chaque semaine compte. Un biberon préparé avec un lait en poudre suspect, une cérémonie dans trois jours et un costume troué, un rayon d’épicerie à fermer : ces **urgences** ont chacune une première mesure, que nous vous donnons de vive voix.',
        'Le **07 68 07 72 19** répond 7 jours sur 7, week-ends et soirées au tarif habituel. Votre **exterminateur** part de Saint-Maurice avec l’aspirateur, la vapeur et les pièges, et le traitement commence par l’endroit que vous n’aviez pas pensé à montrer.',
      ],
    },
    mairieNote: 'La **mairie** de Sainte-Geneviève-des-Bois n’a pas à traiter les mites d’un logement privé, qu’il soit loué ou non. Bailleur et syndic sont vos premiers contacts. Le recours au service communal d’hygiène se justifie pour un logement insalubre ou un local à l’abandon qui gêne le voisinage.',
  },
}

export default fiche
