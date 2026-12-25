// Mites à La Courneuve (25/12/2026). Angle : le carrefour. Quatre-Routes, Six-Routes : à chaque embranchement une question, deux directions, et l’on arrive au bon foyer puis au bon traitement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/la-courneuve.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93027', 'La Courneuve')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Cuisine ou chambre ? Soie ou pas de soie ? Un paquet ou plusieurs ? À La Courneuve, ville des Quatre-Routes et des Six-Routes, nous abordons les mites comme un carrefour : une question à chaque embranchement, une direction à prendre, et au bout le foyer à supprimer.',
  societe: {
    titre: 'Votre société de désinsectisation à La Courneuve (93120) : contre les mites, prendre la bonne route',
    paras: [
      'Le premier embranchement est le plus important. À gauche, la **mite alimentaire** : elle mène au riz, aux farines, aux fruits secs, aux croquettes. À droite, la **mite des vêtements** : elle mène à la laine, aux plumes, à la fourrure, aux tapis. Se tromper à cet endroit, c’est vider une cuisine alors que le problème est sous le lit. Notre **société de désinsectisation** vous aide à choisir dès l’appel, photo à l’appui.',
      'La Courneuve compte **47 167 habitants** sur **7,52 km²** (Insee). Les autoroutes et les voies ferrées y découpent des quartiers qui ne se ressemblent guère : pavillons et façades Art déco vers les **Quatre-Routes**, grands ensembles autour des **Six-Routes**, immeubles récents du côté de la **gare**. Un ménage sur quatre environ possède son logement, **25,9 %** en 2023 d’après l’Insee. Une deuxième question se pose donc vite : faut-il prévenir un bailleur ?',
      'Depuis **Saint-Maurice**, nos techniciens **Certibiocide** se déplacent sept jours sur sept, au même tarif le soir et le week-end. Et si votre insecte ne suit aucune des deux routes ? Des traces sur le matelas mènent à la page [punaises de lit à La Courneuve](/punaises-de-lit/la-courneuve), des crottes sous l’évier à la page [dératisation à La Courneuve](/deratisation/la-courneuve).',
    ],
  },
  chiffres: [
    { valeur: '47 167', texte: 'habitants à La Courneuve, soit 6 275 par km² : des immeubles où deux cuisines peuvent partager une gaine, et des pavillons qui ont chacun leurs réserves.', source: GEO },
    { valeur: '50 jours', texte: 'c’est la durée typique d’un cycle de mite alimentaire ; il peut aller de 30 à 300 jours selon les conditions.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ, la température à laquelle les larves de la mite des vêtements se portent le mieux.', source: WIKI_TINEOLA },
    { valeur: '4 jours à −18 °C', texte: 'au congélateur pour assainir un petit sac de graines, selon l’université du Kentucky.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à La Courneuve : cinq carrefours, cinq questions à se poser',
    intro: 'Le logement change la question à poser en premier. Voici celle que nous posons dans chaque partie de la ville, et la direction vers laquelle elle nous envoie.',
    zones: [
      {
        nom: 'Les Quatre-Routes : acheté en vrac ou en paquet ?',
        texte: 'Le quartier a son **marché**, les mardis, vendredis et dimanches matin d’après Wikipédia, et une longue tradition commerçante. Vrac ou paquet, la mite alimentaire ne fait pas la différence : une denrée sèche peut être porteuse dans les deux cas. La vraie bifurcation se situe **au retour chez vous**. Versé dans un bocal à joint, l’achat reste isolé. Laissé dans son sachet, il met tout le placard en jeu. Dans les pavillons anciens du secteur, posez la même question pour la réserve du sous-sol.',
        photo: photoVille('la-courneuve', 'quatre-routes-ancien.jpg', 'Carte postale ancienne : une large avenue des Quatre-Routes à La Courneuve, des immeubles et des arbres d’alignement', 'Les **Quatre-Routes** sur une carte postale ancienne : au retour du marché, le bocal fermé évite qu’un sachet infesté gagne le placard.', 'Archives municipales de La Courneuve', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:La_Courneuve_Quatre_Routes_-_AM_La_Courneuve_8Fi275.jpg'),
      },
      {
        nom: 'Le centre-ville : la pièce du papillon ou la pièce d’à côté ?',
        texte: 'Dans un appartement du **centre**, il suffit que la porte entre cuisine et séjour reste ouverte : un papillon aperçu près du canapé a pu naître dans un placard à céréales. Comment choisir ? Par la couleur des ailes, et par l’heure : la mite des vêtements fuit la lumière, l’autre se montre dans la cuisine éclairée. Nous examinons les deux pièces, mais nous commençons par celle que les indices désignent, pas par celle où l’insecte a fini sa course.',
        photo: photoVille('la-courneuve', 'centre.jpg', 'Vue des immeubles du centre-ville de La Courneuve', 'Le **centre-ville de La Courneuve** : en appartement, le papillon se montre dans une pièce et vient parfois d’une autre.', 'Hegor', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Centre_Ville_LC.jpg'),
      },
      {
        nom: 'Les Six-Routes et les 4000 : chez moi ou dans l’immeuble ?',
        texte: 'La **cité des 4000** est née à partir de 1956, de part et d’autre du carrefour des **Six-Routes**. Dans un grand ensemble, la question du voisin arrive vite, trop vite parfois. Prenez d’abord la route la plus courte : vos propres denrées, croquettes et décorations en épis comprises. Si tout est sain et que les papillons continuent, l’autre direction s’ouvre, celle du gardien et du bailleur. Une visite de deux logements superposés devient alors plus utile qu’un second passage dans le vôtre.',
        photo: photoVille('la-courneuve', 'six-routes-ancien.jpg', 'Carte postale ancienne : la rue de Saint-Denis à La Courneuve, une rangée d’arbres et un trottoir de terre', 'Vers les **Six-Routes**, autrefois : en immeuble, on contrôle ses propres placards avant de chercher la mite chez le voisin.', 'Archives municipales de La Courneuve', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:La_Courneuve_Six_Routes_-_AM_La_Courneuve_8Fi139.jpg'),
      },
      {
        nom: 'Autour de Saint-Lucien : par le haut ou par le bas ?',
        texte: 'Près de la place **Saint-Lucien**, quelques maisons de meulière et de tuiles rappellent le village d’avant l’industrie. Dans une maison, un lainage troué laisse deux pistes. Par le haut : les combles, où un **nid abandonné** fournit des plumes aux larves. Par le bas : la cave, où un **vieux tapis** leur offre des années de tranquillité. Nous vérifions les deux extrémités avant de traiter la chambre qui se trouve entre elles.',
        photo: photoVille('la-courneuve', 'maison-rue-convention.jpg', 'Maison de meulière à pignon en escalier, persiennes blanches, lucarnes et toit de tuiles rouges, à l’angle de la place Saint-Lucien à La Courneuve', 'Une **maison de meulière** près de Saint-Lucien : combles ou cave, la source des mites peut se trouver aux deux bouts.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_11_Rue_Convention_-_La_Courneuve_(FR93)_-_2024-06-18_-_1.jpg'),
      },
      {
        nom: 'Le quartier de la gare : logement neuf ou affaires anciennes ?',
        texte: 'Une grande **fonderie** occupait le bord des rails jusqu’en 1996 ; le quartier se transforme et reçoit des résidences neuves. Des mites dans un immeuble récent surprennent. L’explication est à chercher d’abord dans les cartons : un sac de semoule entamé, un tapis de famille, un manteau rangé sans lavage font le voyage avec leurs larves. Neuf ou ancien, ce n’est donc pas l’immeuble qu’il faut interroger en premier, c’est le déménagement.',
        photo: photoVille('la-courneuve', 'babcock.jpg', 'Carte postale ancienne de la fonderie de La Courneuve au bord des voies ferrées', 'L’**ancienne fonderie** au bord des voies : dans les résidences récentes du quartier, les mites peuvent arriver avec les cartons.', 'Scan Claude Shoshany', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Fonderie_de_la_Courneuve_-_Usine_Babcock_et_Wilcox.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Premier embranchement : quelle mite avez-vous à La Courneuve ?',
    intro: 'Quatre images, quatre questions fermées. Répondez par oui ou par non, et vous saurez de quel côté chercher avant même de nous appeler.',
    items: [
      {
        nom: 'L’aile a-t-elle deux couleurs ? Oui : cuisine',
        texte: 'Base **gris clair**, extrémité **cuivrée** : vous êtes sur la route des provisions. Cette mite, la pyrale des fruits secs, cherche un aliment sec pour y laisser **100 à 300 œufs**. Prenez les paquets dans l’ordre, du plus vieux au plus récent. Celui qui contient des fils ou des larves est votre point d’arrivée.',
        photo: { ...PH_PYRALE, legende: 'Deux couleurs sur l’aile, donc **direction les provisions** : voici la mite alimentaire.' },
      },
      {
        nom: 'Est-il mort depuis longtemps ? Cherchez du vivant',
        texte: 'Un papillon desséché ne dit pas si le foyer est actif. Pour le savoir, inspectez les coins hauts de la cuisine : une larve **claire ou rosée**, d’un peu plus d’**un centimètre**, un cocon frais, des filaments dans un sachet. Trouvé ? Le foyer vit encore. Rien du tout, même après avoir ouvert chaque boîte ? Restez vigilant quelques semaines et gardez l’insecte pour nous le montrer.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** pose une question : reste-t-il des larves dans le placard ?' },
      },
      {
        nom: 'Est-il doré et fuyant ? Oui : penderie',
        texte: 'Aucun motif, une taille de **7 à 10 mm**, un reflet d’**or pâle** et une nette préférence pour l’obscurité. Ici la route passe par les lainages, les édredons de plumes, les chapeaux de feutre et l’envers des tapis. La femelle y dépose **40 à 50 œufs**, puis meurt sans s’être nourrie. Vous ne trouverez rien dans le garde-manger.',
        photo: { ...PH_TINEOLA, legende: 'Dorée et sans motif : la **mite des vêtements** vous envoie vers les lainages et les tapis.' },
      },
      {
        nom: 'Y a-t-il de la soie près du trou ? Oui : c’est elle',
        texte: 'La soie tranche entre deux insectes que l’on confond. Un **tube** ou une **plaque soyeuse**, des crottes teintées comme l’étoffe : larve de mite. Des peaux velues, aucun fil : **anthrène**. Les deux mangent les mêmes lainages, et les nommer correctement évite de se tromper de cible.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : les petites crottes et la soie orientent vers la mite plutôt que vers l’anthrène.' },
      },
    ],
  },
  local: {
    titre: 'Les quatre fausses routes que l’on prend contre les mites à La Courneuve',
    paras: [
      '**Fausse route n° 1 : suivre le papillon.** Il est visible, il agace, on le poursuit. Or il ne mange plus et sa mort ne change rien pour les larves restées dans l’aliment. L’université du Kentucky le résume bien : c’est la denrée atteinte qu’il faut trouver et détruire. Chaque heure passée à chasser l’adulte est une heure de moins pour ouvrir les paquets.',
      '**Fausse route n° 2 : tout jeter.** À l’opposé, vider entièrement la cuisine coûte cher et ne garantit rien, car des larves ont pu quitter la nourriture pour un angle de mur. Une conserve, un bocal étanche, un paquet scellé et net se gardent. Les denrées sèches mal closes, posées contre un sachet infesté, s’éliminent avec lui. Entre les deux, le doute se tranche à la lumière, paquet par paquet.',
      '**Fausse route n° 3 : attendre l’hiver.** Un appartement chauffé reste au-dessus du seuil d’environ **20 °C** qui permet au papillon de la cuisine d’apparaître. Côté lainages, la chaleur accélère également les larves. Le froid n’est utile qu’à l’intérieur d’un congélateur, sur des textiles emballés, et pendant deux bonnes semaines.',
      '**Fausse route n° 4 : croire à une question de propreté.** La mite ne choisit pas les cuisines mal tenues. Elle suit la nourriture et le calme. Une penderie impeccable, où un manteau de laine dort depuis trois ans, lui convient mieux qu’une armoire en désordre dont on se sert chaque matin.',
    ],
  },
  intervention: {
    titre: 'Le traitement anti-mites à La Courneuve (93120), d’un embranchement à l’autre',
    etapes: [
      { t: 'Question 1 : quelle espèce ?', x: 'Vous nous adressez une photo par WhatsApp, ou vous décrivez l’insecte au téléphone. La réponse fixe l’itinéraire et le tarif : **120 € TTC** pour commencer, quand une seule pièce est touchée. Une surface plus grande ou un local d’activité donne lieu à un devis gratuit ([les prix en détail](/tarifs/mites)).' },
      { t: 'Question 2 : où est la source ?', x: 'Le technicien ouvre, soulève, déplace. Placards, dessus de meuble, plinthes, tapis, valises, cave quand il y en a une. S’il trouve deux foyers, il les note séparément, car une penderie et une cuisine ne se traitent pas avec le même enchaînement.' },
      { t: 'Question 3 : quelle méthode pour cette matière ?', x: 'Surface lisse : **aspiration** puis **vapeur sèche**. Lainage délicat : **froid** ou nettoyage à sec. Fente profonde, larves dispersées : **insecticide ciblé**, posé hors de portée des aliments, du linge et du couchage. Vous savez ce qui sera employé avant que le travail commence.' },
      { t: 'Question 4 : est-ce terminé ?', x: 'Des **pièges à phéromones** restent sur place. S’ils ne prennent plus rien et qu’aucune larve n’apparaît, la route est finie. Sinon, nous revenons si besoin : la **garantie d’un an** est prévue pour cela. Une attestation vous est remise pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur de mites à La Courneuve : cinq situations types au carrefour',
    cas: [
      { t: 'Placard propre ou plafond habité ?', x: 'Situation type : un placard vidé, lavé, réorganisé, et des papillons de nouveau. Les larves étaient déjà parties se transformer dans l’angle du plafond. Le nettoyage visait juste, mais il lui manquait un mètre cinquante. Le traitement porte cette fois sur les hauteurs et les jonctions, et nous vérifions que l’aliment d’origine a bien quitté le logement.' },
      { t: 'Pull neuf ou pull rangé ?', x: 'Imaginons deux lainages, l’un porté toutes les semaines, l’autre plié depuis des années. C’est le second qui se troue, et c’est lui qui héberge les larves. Nous contrôlons les pièces dormantes d’abord. Les vêtements sauvés passent à chaud, à sec ou au froid ; l’armoire reçoit une aspiration, puis le traitement de ses fentes.' },
      { t: 'Un appartement ou toute la colonne ?', x: 'Trois foyers de la même cage signaleraient des papillons la même semaine. Traiter un seul logement ferait gagner peu de temps. Dans ce cas type, nous proposons au bailleur une visite des cuisines superposées, puis une intervention coordonnée là où un foyer est confirmé.' },
      { t: 'Cave ou grenier ?', x: 'Dans une maison ancienne, des trous reviennent chaque automne dans les mêmes couvertures. Le grenier est vide, la cave abrite un tapis roulé. La source identifiée, on décide de son sort : traitement au froid, vapeur sèche, ou évacuation si les fibres sont trop rongées.' },
      { t: 'Vendre ou retirer du rayon ?', x: 'Un commerçant découvre des larves dans un sac de fruits secs. La réponse est claire : le lot quitte le rayon. Nous examinons ensuite les produits voisins et la réserve, traitons les interstices du mobilier et laissons des pièges pour surveiller les livraisons à venir.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à La Courneuve : à quel carrefour le bailleur doit-il payer ?',
    paras: [
      'Avec **25,9 %** de ménages propriétaires, la ville est surtout habitée par des locataires. Une seule question départage les cas : **les mites étaient-elles là avant vous ?** Si oui, le bailleur est concerné. La loi du 6 juillet 1989, à son article 6, lui demande de délivrer un logement sans espèces nuisibles ni parasites, et service-public.fr range ce point parmi les critères de décence.',
      'Si non, si l’infestation vient d’un achat, d’un tapis donné ou d’un lainage rangé sale, l’occupant prend le traitement à sa charge. Entre les deux, le doute existe. Un courrier rapide, des images du premier jour et un avis de technicien sur l’âge des dégâts aident à le lever sans conflit.',
      'Reste une troisième voie, celle des **parties communes**. Un local encombré, un nid dans la toiture d’un immeuble : la demande s’adresse au syndic ou à l’organisme gestionnaire, et la dépense peut entrer dans les charges récupérables. Pour chaque situation, voyez [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Par quoi commencer quand on découvre des mites à La Courneuve ?', a: 'Par l’espèce. Papillon bicolore dans la cuisine : ouvrez les denrées. Papillon doré dans la chambre : inspectez les lainages. Photographiez avant de nettoyer, puis mettez à part ce qui est atteint.' },
    { q: 'Combien demandez-vous pour traiter des mites ?', a: '**120 € TTC** au départ, pour une cuisine ou une penderie. Le devis est gratuit pour un logement complet ou un professionnel, et vous l’avez en main avant toute intervention ([tarifs](/tarifs/mites)).' },
    { q: 'J’achète mes légumes secs au marché des Quatre-Routes : dois-je arrêter ?', a: 'Aucune raison. Un paquet scellé peut lui aussi contenir des œufs. Faites simplement passer vos achats dans des bocaux à joint dès le retour à la maison, et consommez les plus anciens d’abord.' },
    { q: 'Je loge aux 4000 et mon voisin a des mites : vais-je en avoir ?', a: 'Ce n’est pas une fatalité. Un papillon peut entrer, mais il lui faut un aliment accessible pour pondre utilement. Des denrées closes le laissent sans solution. Encouragez votre voisin à faire traiter, et prévenez le bailleur si plusieurs logements sont touchés.' },
    { q: 'Ma maison date des lotissements Art déco des Quatre-Routes : quels endroits vérifier ?', a: 'Le parquet le long des murs, le dessous des tapis, les placards encastrés, les combles et la cave. Une maison ancienne garde des recoins que l’aspirateur n’atteint pas. Commencez par la pièce où dorment les textiles que vous n’utilisez plus.' },
    { q: 'Je viens d’emménager dans le neuf près de la gare et j’ai déjà des mites : comment est-ce possible ?', a: 'Elles ont pu voyager dans vos cartons. Vérifiez les denrées entamées et les tapis transportés. Si vous n’aviez rien apporté de sec ni de laine, signalez-le au bailleur avec des photos datées.' },
    { q: 'Y a-t-il plus de mites près du parc Georges-Valbon ?', a: 'Rien ne le démontre. Les larves vivent dans vos réserves et vos lainages, pas sur les pelouses. Un nid d’oiseau abandonné sous une toiture peut en revanche entretenir des mites des vêtements, près du parc comme ailleurs.' },
    { q: 'Vous déplacez-vous le dimanche dans une boutique du centre ?', a: 'Oui, sans supplément. Pour un commerce, un créneau en dehors de l’ouverture est préférable : nous pouvons alors déplacer les bacs, inspecter la réserve et traiter les fentes sans gêner la clientèle.' },
    { q: 'Faut-il désinfecter les placards à la javel contre les mites ?', a: 'Ce n’est pas ce qui les élimine. L’essentiel est de retirer l’aliment infesté, d’aspirer les trous d’étagère et les angles, puis de n’y ranger que des contenants hermétiques. Le technicien complète à la vapeur sèche si nécessaire.' },
    { q: 'Riz, semoule, thé ou café : lesquels sont à risque ?', a: 'Tous peuvent être touchés, ainsi que les pâtes, le chocolat, le cacao, les noix, les légumineuses, les épices et le lait en poudre. Les farines grossières figurent parmi les préférées. Ne négligez pas la nourriture des animaux.' },
    { q: 'Les larves vont-elles attaquer mes rideaux ou mes draps ?', a: 'La mite des vêtements digère des fibres animales : laine, soie, plumes, fourrure, feutre, cuir. Un drap de coton ne l’intéresse pas. Un rideau de soie, un plaid de laine ou un couvre-lit garni de plumes méritent, eux, un contrôle.' },
    { q: 'Comment trancher entre mite des vêtements et anthrène ?', a: 'Cherchez la soie. Sa présence désigne la mite, son absence associée à de petites mues poilues désigne l’anthrène. Envoyez-nous un gros plan des deux côtés du tissu, l’envers en dit parfois davantage que l’endroit.' },
    { q: 'Congélateur ou lave-linge pour un lainage atteint ?', a: 'L’étiquette décide. Lavage à chaud possible : c’est le plus rapide. Sinon, sac étanche et congélateur entre −18 et −20 °C pendant deux semaines ou davantage. Un manteau doublé ou structuré ira plutôt au nettoyage à sec.' },
    { q: 'Un placard en cèdre protège-t-il mes manteaux ?', a: 'L’université du Kentucky juge son effet rarement probant. Le propre et le fermé restent plus sûrs. Évitez aussi les anciennes boules au paradichlorobenzène, un biocide que l’Union européenne interdit depuis 2008.' },
    { q: 'Les mites transmettent-elles des maladies ou piquent-elles ?', a: 'Ni l’un ni l’autre, d’après ce que l’on sait. La mite des vêtements peut provoquer des allergies chez certaines personnes. Pour des boutons au réveil, changez de route et cherchez un autre insecte.' },
    { q: 'Vos pièges remplacent-ils le traitement ?', a: 'Non, ils le suivent. Ils n’attirent que les mâles et servent à répondre à une question : reste-t-il un foyer ? Posés seuls, ils donnent l’impression d’agir pendant que les larves mangent.' },
    { q: 'Peut-on dormir dans la chambre le soir du traitement ?', a: 'Après une aspiration et une vapeur sèche, oui, une fois les surfaces sèches. Après une application d’insecticide, le technicien fixe le délai à respecter. La literie n’est jamais pulvérisée.' },
    { q: 'À partir de quand dire que les mites ont disparu ?', a: 'Quand un cycle entier est passé sans larve, sans fil et sans trou nouveau. Pour la cuisine, comptez une cinquantaine de jours en moyenne. Pour les lainages, la patience est de mise, leur cycle pouvant durer bien plus longtemps.' },
    { q: 'Vos techniciens vont-ils aussi dans les villes qui bordent La Courneuve ?', a: 'Oui, elles sont huit : [Aubervilliers](/mites/aubervilliers), [Bobigny](/mites/bobigny), [Drancy](/mites/drancy), [Dugny](/mites/dugny), [Le Bourget](/mites/le-bourget), [Pantin](/mites/pantin), [Saint-Denis](/mites/saint-denis) et [Stains](/mites/stains). Toute la région est couverte par notre [service de traitement des mites](/services/mites).' },
    { q: 'Comment joindre un technicien et que lui dire ?', a: 'Au **07 68 07 72 19**, de vive voix ou par WhatsApp. Indiquez la pièce, l’insecte ou le dégât, le type de logement et ce que vous avez déjà essayé. L’**exterminateur** vous oriente et prépare un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    { label: 'Insee, comparateur de territoires, La Courneuve (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-93027' },
    wiki('La Courneuve', 'Quatre-Routes, Six-Routes, cité des 4000, marché, gare'),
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
      titre: 'Se débarrasser des mites à La Courneuve : si ceci, alors cela',
      points: [
        '**Si le papillon a deux couleurs**, ouvrez les denrées sèches, croquettes comprises.',
        '**S’il est doré**, videz la penderie et retournez les tapis.',
        '**Si des larves grimpent au mur**, le paquet coupable est tout près.',
        '**Si vous n’avez trouvé ni soie ni larve**, pensez à l’anthrène.',
        '**Si vous êtes locataire et tout juste installé**, écrivez au bailleur.',
        '**Si une seule pièce est touchée**, le traitement débute à 120 € TTC ([tarifs](/tarifs/mites)).',
        '**Si c’est une urgence**, nous répondons 7j/7, sans majoration, avec un an de garantie.',
      ],
    },
    barometre: 'Chaque chiffre de cette page renvoie à sa source, universitaire ou publique, en bas de page. Deux lectures prolongent les deux routes : [reconnaître et traiter les mites de la cuisine](/blog/mites-alimentaires-cuisine), [comprendre et prévenir les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Pas de bon traitement sans bon diagnostic. Vous restez bloqué au premier carrefour ? L’outil [identifier un nuisible](/identifier-nuisible) vous guide par l’image, et [notre comparatif des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) reprend chaque critère.',
    methodes: {
      titre: 'Quelle méthode d’élimination des mites choisir ? La matière répond',
      intro: 'Nous ne partons pas d’un produit, mais d’un support. Bois peint, laine tissée, carrelage, denrée : à chaque matière son issue.',
      items: [
        { t: 'C’est un aliment : on l’écarte', x: 'Aucun procédé ne rend mangeable une farine tissée de soie. Elle sort du logement, bien fermée. Un petit sac de graines encore sain se passe au congélateur par précaution.' },
        { t: 'C’est une fente : on l’aspire', x: 'Trous de taquets, rainures, joints de plinthe : un embout étroit récupère larves et cocons, sans rien laisser derrière lui qu’une surface nette, prête pour la suite.' },
        { t: 'C’est un meuble ou un tapis : vapeur sèche', x: 'Si le revêtement l’accepte, une chaleur appliquée lentement agit jusque dans l’épaisseur. L’effet s’arrête dès qu’on repose l’appareil, il faut donc couvrir chaque zone.' },
        { t: 'C’est un vêtement fragile : froid', x: 'Étole de soie, pull fin, col de fourrure : on emballe, on congèle, on patiente. La solution demande du temps et épargne la fibre.' },
        { t: 'C’est hors d’atteinte : insecticide ciblé', x: 'Derrière un meuble fixé, au fond d’une plinthe creuse, une application limitée prend le relais. Ce traitement est réservé à un technicien Certibiocide, puis contrôlé par des pièges.' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à notre société de désinsectisation à La Courneuve : six bonnes raisons',
      items: [
        { t: 'Une question à la fois', x: 'Pas de traitement général « au cas où » : nous suivons les indices jusqu’à la source.' },
        { t: 'Un montant avant la visite', x: 'Vos photos permettent de chiffrer. Le tarif est le même à vingt heures ou le samedi.' },
        { t: 'Une lecture de l’immeuble', x: 'Gaines, colonnes, logements superposés : nous disons franchement si votre cas dépasse vos murs.' },
        { t: 'Un choix expliqué', x: 'Aspiration, vapeur, froid ou insecticide : vous savez pourquoi telle méthode, et ce qu’elle demande de vous.' },
        { t: 'Une présence sobre', x: 'Sur demande, le véhicule ne porte aucune inscription. Votre cage d’escalier n’en saura rien.' },
        { t: 'Un document utile', x: 'Espèce, pièces visitées, traitement appliqué : l’attestation parle au bailleur comme au syndic.' },
      ],
    },
    attente: {
      titre: 'Avant l’intervention à La Courneuve : par où passer, où ne pas aller',
      faire: [
        'Garder un **insecte témoin** dans un pot fermé.',
        'Ouvrir les **denrées sèches** une à une, à la lumière.',
        'Fermer le **sac poubelle** et le descendre sans attendre.',
        'Regarder l’**envers des tapis** et le fond des tiroirs.',
        'Demander aux **voisins immédiats** s’ils voient des papillons.',
      ],
      eviter: [
        'Traiter soi-même **toutes les pièces** à l’aérosol.',
        'Accuser le **voisin** avant d’avoir contrôlé ses placards.',
        'Remettre un **pull sauvé** dans l’armoire non nettoyée.',
        'Déposer un **tapis infesté** dans la cave commune.',
        'Laisser les **croquettes** dans leur sac ouvert.',
      ],
      note: 'Votre trou n’a ni soie ni crottes colorées ? Faites un détour par [notre article sur l’anthrène](/blog/anthrenes-origine-traitement) : l’insecte est différent, la marche à suivre aussi.',
    },
    tarifsIntro: 'À La Courneuve, trois réponses fixent le prix : quelle mite, combien de pièces, quelles matières. Le traitement d’une cuisine d’appartement reste au tarif de départ ; un pavillon avec cave et combles, ou une réserve de commerce, passe par un devis.',
    garantie: {
      titre: 'Retour en arrière après le traitement ? Un an de garantie à La Courneuve',
      paras: [
        'Voir un papillon dix jours plus tard ne veut pas dire que l’on s’est trompé de route. Un cocon caché peut éclore après coup. Posez-vous deux questions : est-il seul, et y a-t-il des larves ? Deux réponses rassurantes, et la surveillance suffit.',
        'Dans le cas contraire, un message avec photo et nous reprenons le dossier. La **garantie d’un an** couvre un nouveau passage si besoin, à condition que les réserves soient restées closes et les lainages rangés propres. Le second traitement repart des emplacements relevés à la première visite.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, bailleurs de La Courneuve : quelle route face aux mites ?',
      intro: 'Marché, commerces des Quatre-Routes, équipements publics : les professionnels ont un stock, une clientèle et des obligations. L’intervention se fait sur devis, à l’horaire convenu.',
      items: [
        { t: 'Vous vendez des denrées sèches', x: 'Contrôle des bacs, des sacs entamés et de l’arrière-boutique. Les lots atteints sont identifiés avec vous, les fentes traitées, les pièges relevés ensuite.' },
        { t: 'Vous cuisinez pour des clients', x: 'Le règlement (CE) n° 852/2004 encadre l’hygiène des denrées. Une réserve inspectée, une attestation classée : vous êtes prêt en cas de contrôle.' },
        { t: 'Vous vendez ou réparez du textile', x: 'Laine, soie, cuir, feutre : un article douteux s’isole avant de rejoindre le portant. Froid ou vapeur sèche pour l’article, traitement ciblé pour le local.' },
        { t: 'Vous gérez des logements', x: 'Visite d’un appartement isolé ou d’une colonne entière, compte rendu par logement, passage dans les parties communes si un foyer s’y trouve ([offre pour les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Ne plus recroiser de mites à La Courneuve : cinq sens interdits à leur imposer',
      items: [
        { t: 'Interdire l’accès aux paquets', x: 'Joint caoutchouc, couvercle vissé, paroi rigide : le contenant décide de tout.' },
        { t: 'Interdire le stationnement', x: 'Un aliment sec qui n’a pas bougé depuis des mois se vérifie ou se jette. Même règle pour le pull qu’on ne porte plus.' },
        { t: 'Interdire le linge sale au placard', x: 'La transpiration attire les larves de la mite des vêtements. On lave, on sèche, puis on range sous housse.' },
        { t: 'Interdire les angles morts', x: 'Sous le canapé, derrière la commode, au-dessus des meubles hauts : l’aspirateur y passe à chaque changement de saison.' },
        { t: 'Interdire l’entrée sans contrôle', x: 'Tapis donné, manteau d’occasion, sac de graines : on inspecte d’abord, on installe ensuite.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à La Courneuve (93120) : un seul numéro à prendre',
      paras: [
        'Des larves dans le placard d’un tout-petit, une tenue de cérémonie trouée, un rayon entier à retirer de la vente : l’**urgence** ne se discute pas. Nous prenons ces appels tous les jours, y compris le soir et les jours fériés, au tarif habituel.',
        'Le numéro est le **07 68 07 72 19**, le même pour WhatsApp. Décrivez ce que vous voyez : un **exterminateur** vous donne les premières consignes, chiffre l’intervention et fixe avec vous le jour du passage à La Courneuve.',
      ],
    },
    mairieNote: 'Inutile de passer par la **mairie** de La Courneuve pour des mites dans votre logement : adressez-vous au **propriétaire**, au **bailleur social** ou au **syndic**. Le service d’hygiène de la commune entre en jeu si un logement insalubre ou un local délaissé fait courir un problème à tout l’immeuble.',
  },
}

export default fiche
