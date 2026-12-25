// Mites à Gagny (25/12/2026). Angle : l’ombre et la lumière. Ce que l’on n’éclaire jamais (dessous de tapis, fond de placard, sous-sol), la lampe de poche comme premier outil, dans une ville où l’on cultivait des champignons au fond des carrières.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/gagny.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93032', 'Gagny')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Allumez une lampe de poche et ouvrez le placard du bas, puis soulevez le coin du tapis : à Gagny, une chasse aux mites se gagne d’abord en éclairant les endroits que personne ne regarde. Envoyez-nous la photo de ce que vous y trouvez. Nous donnons un nom à l’insecte, puis nous traitons la pièce.',
  societe: {
    titre: 'Mites à Gagny (93220) : une société de désinsectisation qui fouille les coins sombres',
    paras: [
      'Une penderie fermée, un sous-sol, l’arrière d’un tiroir : les larves de mites passent leur vie loin du jour. Celle de la **mite des vêtements** ronge la laine, la soie, la plume ou le feutre à l’abri d’un pli. Celle de la **mite alimentaire** grandit au milieu d’un paquet de farine ou de fruits secs, invisible tant que le sachet reste clos. Notre **société de désinsectisation** commence donc à Gagny par une inspection à la lampe, et le traitement ne vient qu’ensuite.',
      'Le bâti de la ville donne de quoi chercher. D’après Wikipédia, **45,7 % des logements** y sont des maisons, soit presque un sur deux. Une maison multiplie les recoins : cellier, garage, dessous d’escalier, combles, chaufferie. Entre la Marne, à **37 mètres** d’altitude, et les hauteurs, à **120 mètres**, bien des terrains sont en pente, et une pente crée des pièces à demi enterrées où la lumière du jour n’entre guère.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice et se déplacent 7 jours sur 7, sans supplément le soir ou le week-end. Votre problème n’a pas d’ailes ? Des traînées de crottes dans le garage font plutôt penser à des rongeurs ([dératisation à Gagny](/deratisation/gagny)), et des boutons au réveil à des [punaises de lit](/punaises-de-lit/gagny).',
    ],
  },
  chiffres: [
    { valeur: '42 313', texte: 'Gabiniens vivent sur 6,96 km², soit 6 075 par km² : une ville de pavillons et d’immeubles, avec leurs caves, leurs greniers et leurs celliers.', source: GEO },
    { valeur: '45,7 %', texte: 'des logements de Gagny étaient des maisons en 2020 : plus de pièces annexes, donc plus d’endroits où une larve passe inaperçue.', source: wiki('Gagny', 'logement : maisons et appartements en 2020') },
    { valeur: '7 à 10 mm', texte: 'c’est la taille d’une mite des vêtements : elle se faufile dans un pli de manteau dès qu’on ouvre la porte de l’armoire.', source: WIKI_TINEOLA },
    { valeur: '12 à 14 mm', texte: 'pour la larve de la mite alimentaire, blanc sale à rosée : assez grande pour être vue à l’œil nu sur un mur clair, si l’on pense à lever la tête.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Du canal de Chelles aux coteaux : les cachettes à mites, quartier après quartier, à Gagny',
    intro: 'Chaque type de logement a son point aveugle. Ici un vide sous l’escalier, là un meuble que l’on ne déplace pas. Voici ce que notre lampe éclaire en premier selon l’endroit où vous habitez.',
    zones: [
      {
        nom: 'La place Foch et le centre',
        texte: 'Autour de l’**église Saint-Germain**, construite en **1839**, et de l’hôtel de ville, maisons de ville et petits immeubles se partagent caves et arrière-cours. Un appartement au-dessus d’un commerce peut recevoir des papillons sans les avoir élevés. Nous vérifions d’abord votre cuisine, puis ce qui communique avec elle : gaine, porte de service, réserve commune. L’angle le plus instructif se trouve au-dessus du réfrigérateur, là où la poussière et l’ombre protègent les cocons.',
        photo: photoVille('gagny', 'hotel-de-ville.jpg', 'L’hôtel de ville de Gagny, façade jaune, pavillons d’angle et toits d’ardoise', 'L’**hôtel de ville de Gagny** : dans les petits immeubles du centre, nous contrôlons la cuisine puis tout ce qui communique avec elle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Gagny_(FR93)_-_2025-04-16_-_1.jpg'),
      },
      {
        nom: 'Maison-Blanche, son château et son lac',
        texte: 'Au XIXe siècle, ce quartier du sud comptait des villas entourées de parcs ; la commune a racheté le **château** en 1987. Dans une demeure de ce type, on peut hériter en même temps d’une armoire profonde, d’un tapis cloué et d’une malle que personne n’a ouverte. Si c’est votre cas, commencez par ce qui n’a pas vu le jour depuis un an. Une mite des vêtements a besoin de laine et de tranquillité, et une malle offre les deux.',
        photo: photoVille('gagny', 'chateau-maison-blanche.jpg', 'Le château de Maison-Blanche à Gagny, façade ocre et toit mansardé', 'Le **château de Maison-Blanche** : dans une demeure ancienne, la malle jamais ouverte passe avant la penderie de tous les jours.', 'Gil-Ray.B', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Maison_Blanche_Gagny_1.jpg'),
      },
      {
        nom: 'Le Chénay, autour de la gare',
        texte: 'Le **RER E** s’arrête à Gagny et au **Chénay-Gagny**. Près des voies, on trouve des immeubles et leurs caves en sous-sol. Un rouleau de moquette en laine ou un carton de couvertures peut y rester des années sans être dérangé. Avant de traiter la chambre, nous demandons donc si vous avez un box ou une cave, et nous y descendons avec vous, lampe en main, quand l’accès est possible.',
        photo: photoVille('gagny', 'chenay.jpg', 'Les quais et la passerelle de la gare du Chénay-Gagny', 'La **gare du Chénay-Gagny** : dans les immeubles proches, la cave est une pièce à inspecter comme les autres.', 'Freddyz', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare-Gagny-Ch%C3%A9nay.JPG'),
      },
      {
        nom: 'Les rues en pente et les anciennes carrières',
        texte: 'En bordure du Raincy, le sous-sol a livré du gypse jusqu’au milieu du XXe siècle, et des **champignons de Paris** ont poussé dans des galeries abandonnées. Le noir complet convient à certains hôtes. À l’échelle d’une maison bâtie à flanc de coteau, le garage ou le cellier du bas joue ce rôle : si vous y laissez des croquettes ou des graines pour oiseaux, une mite alimentaire peut y accomplir tout son cycle pendant que vous surveillez la cuisine, un étage plus haut.',
        photo: photoVille('gagny', 'rue-trois-noyers.jpg', 'La rue des Trois-Noyers à Gagny, en forte pente entre haies et murets, avec vue sur les toits', 'La **rue des Trois-Noyers** : dans une maison bâtie sur la pente, le niveau du bas peut nourrir les mites que l’on voit en haut.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Trois_Noyers_-_Gagny_(FR93)_-_2021-04-12_-_1.jpg'),
      },
      {
        nom: 'Les avenues pavillonnaires et leurs combles',
        texte: 'Avenue des Sapins, un pavillon montre une fenêtre dans son toit de tuiles : une partie des combles est devenue une pièce claire. Reste ce qui court derrière la cloison, bas de pente, trappe, isolant, vieux nid contre un chevron. Les **plumes** d’un nid déserté peuvent nourrir des larves de mite des vêtements. Quand des pulls sont troués dans une chambre mansardée, nous ouvrons aussi cette trappe-là.',
        photo: photoVille('gagny', 'avenue-sapins.jpg', 'Pavillon à toit de tuiles avec fenêtre de toit derrière une haie, avenue des Sapins à Gagny', 'L’**avenue des Sapins** : une chambre sous le toit est claire, le vide derrière sa cloison ne l’est pas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Sapins_-_Gagny_(FR93)_-_2021-04-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Sous la lampe : à quoi ressemblent les deux mites que l’on trouve à Gagny',
    intro: 'Une lumière rasante, tenue de côté, fait ressortir le relief d’un cocon et le brillant d’un fil. Prenez votre photo ainsi, sans flash de face, et comparez-la avec ces quatre images.',
    items: [
      {
        nom: 'Sur le mur de la cuisine, la mite alimentaire',
        texte: 'Posée, elle se voit bien sur un carrelage blanc : la moitié avant des ailes est **gris clair**, l’autre **cuivrée**. Les scientifiques la nomment pyrale des fruits secs. Ce papillon annonce une ponte possible de **100 à 300 œufs**, et l’éclosion prend de **2 à 14 jours**. Remarquez l’endroit où il se tient : un papillon qui revient toujours près du même placard donne une première direction.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** posée : deux teintes d’ailes, bien visibles sur un mur clair.' },
      },
      {
        nom: 'Dans un angle oublié, son cadavre',
        texte: 'En éclairant le dessus d’un meuble haut, on découvre parfois des papillons secs, abîmés, aux couleurs passées. Ils ne disent pas où est le foyer, ils prouvent qu’il existe depuis un certain temps. Plus on en compte, plus l’infestation est ancienne, rappelle l’université du Kentucky. Ne les balayez pas avant d’avoir pris la photo.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : la trace d’une infestation qui ne date pas d’hier.' },
      },
      {
        nom: 'Dans le pli du manteau, la mite des vêtements',
        texte: 'Celle-ci ne se laisse pas admirer. **Dorée**, d’une seule couleur, elle **fuit la lumière** et file se cacher dès que la porte de la penderie s’ouvre. Si le papillon court vers l’ombre au lieu de tournoyer dans la pièce, vous tenez un indice solide. L’adulte n’a pas besoin de manger ; la femelle laisse **40 à 50 œufs** sur une matière animale et ses larves font le reste.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet doré qui disparaît dans un pli à la première lueur.' },
      },
      {
        nom: 'Au revers du tissu, les ravages',
        texte: 'Tenez le lainage devant une fenêtre : les trous et les zones amincies apparaissent par transparence. Retournez ensuite le col et les coutures. Vous y verrez peut-être des **plaques de soie**, des fourreaux pâles et des grains minuscules, **teintés comme l’étoffe**, qui sont les crottes des larves. Des peaux velues sans aucune soie désignent plutôt l’anthrène, un autre insecte friand des mêmes laines.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : regardé à contre-jour, le tissu révèle les zones que les larves ont amincies.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une infestation de mites passe inaperçue dans une maison gabinienne',
    paras: [
      'On voit le papillon, jamais ce qui l’a précédé. Avant lui, il y a eu un œuf, une larve et un cocon, tous à l’écart du regard. Pour la **mite alimentaire**, ce parcours prend une cinquantaine de jours dans un cas typique, et peut s’étirer jusqu’à **300 jours**. Pour la **mite des vêtements**, l’écart va d’un mois à **deux ans**. L’insecte aperçu ce soir appartient donc à une histoire commencée bien plus tôt.',
      'Nos yeux vont à hauteur de visage et les larves n’y sont pas. En cuisine, elles sont dans la matière, puis, une fois nourries, elles grimpent **à la jonction du mur et du plafond** pour se transformer. Dans une chambre, elles se tiennent au ras du sol, sous un lit ou une commode, là où le **bord du tapis** n’est ni piétiné ni aspiré. Éclairer le plafond et le plancher change immédiatement ce que l’on découvre.',
      'Il existe aussi des cachettes bien en vue. Un bouquet de **fleurs séchées**, des épis décoratifs, un chapeau de **feutre** accroché au mur : ces objets sont en pleine lumière et personne ne pense à les examiner. Gagny porte le label « 4 fleurs » depuis 2002, et si l’envie vous prend de faire sécher un bouquet du jardin, secouez-le de temps à autre au-dessus d’une feuille blanche. De la poudre ou une petite chenille, et sa place est dehors.',
      'Enfin, le chauffage efface l’hiver. Le papillon de la mite alimentaire sort dès que la pièce atteint environ **20 °C**, et les larves de la mite des vêtements se portent au mieux autour de **28 °C** (Wikipédia). Une chaufferie, un placard traversé par un tuyau, le dessous d’un radiateur masqué par un rideau : ces endroits réunissent la chaleur et l’ombre. Ils figurent sur notre liste, même dans un logement très bien tenu.',
    ],
  },
  intervention: {
    titre: 'Notre traitement contre les mites à Gagny : éclairer, délimiter, éliminer, vérifier',
    etapes: [
      { t: 'Vous éclairez, nous identifions', x: 'Une photo de l’insecte ou du dégât, une autre de la pièce, et quelques mots sur votre logement : maison ou appartement, cave, garage, combles. Nous nommons l’espèce et nous annonçons le tarif, **dès 120 € TTC pour une pièce**, cuisine ou penderie. Un logement complet fait l’objet d’un devis gratuit ([détail des prix](/tarifs/mites)).' },
      { t: 'Nous délimitons la zone', x: 'Le technicien examine à la lampe l’intérieur des paquets, l’envers des étagères, les charnières, le haut des murs, puis les plinthes, les tapis et les vêtements. Il note ce qui est sain et ce qui ne l’est pas. Cette carte évite de traiter une maison entière pour un seul cellier.' },
      { t: 'Nous éliminons le foyer', x: 'Les aliments infestés sortent du logement, les cocons sont **aspirés**, puis la **vapeur sèche** passe sur les supports qui la tolèrent. Les textiles délicats sont orientés vers le **froid**. Un **insecticide ciblé** complète le travail dans les fentes quand l’étendue le justifie ; il ne touche ni denrées, ni vêtements, ni literie.' },
      { t: 'Nous laissons un témoin', x: 'Un **piège à phéromones** reste en place : s’il se remplit encore, il subsiste des mâles et nous le savons. Vous gardez une attestation, une liste d’endroits à éclairer de temps en temps et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Cinq appels imaginés à notre exterminateur de mites à Gagny (93220)',
    cas: [
      { t: 'La cuisine est nette, le cellier l’est moins', x: 'Imaginons un pavillon sur la pente : placards vidés, bocaux neufs, et des papillons chaque soir. La lampe révèle, au niveau du bas, un sac de croquettes entamé et des fils sous son rabat. Le traitement porterait alors sur le cellier, la cuisine n’étant que l’endroit où les papillons se montrent.' },
      { t: 'Un tapis sain au milieu, rongé au bord', x: 'Situation type d’un salon meublé depuis longtemps : le centre du tapis est intact, la bande cachée sous le buffet est rase. Les larves ont mangé là où personne ne marche. On déplace le meuble, on aspire les deux faces, on passe la vapeur si la teinture l’accepte, et l’on traite la plinthe.' },
      { t: 'Des trous dans les pulls d’une chambre mansardée', x: 'La penderie ne montre rien, pourtant les dégâts continuent. L’hypothèse à vérifier est derrière la cloison : un nid vide, une couverture glissée là lors d’un rangement. Une fois la source retirée et les lainages lavés, le traitement des fentes de la mansarde peut commencer.' },
      { t: 'Un box de cave près du Chénay', x: 'Un locataire remonterait un carton de lainages et découvrirait des étuis de soie sur le dessus. Le bon réflexe serait de refermer le carton dans un sac étanche au lieu de le vider sur le lit. Nous examinerions ensuite le box et la chambre, dans cet ordre.' },
      { t: 'La réserve sans fenêtre d’un commerce', x: 'Farine, noix, biscuits, éclairage faible : une petite réserve de centre-ville cumule tout ce qui retarde la découverte. Nous inspecterions les sacs un par un avec le commerçant, isolerions les lots touchés et traiterions les fentes des rayonnages en dehors de l’ouverture.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire ou propriétaire à Gagny : à qui revient la facture des mites ?',
    paras: [
      'Dans un pavillon que vous possédez, la réponse est courte : le traitement est pour vous. Dans un logement loué, tout dépend de l’origine. Des larves arrivées avec un paquet de semoule ou logées dans vos propres pulls relèvent de **l’entretien courant**, donc en général de l’occupant.',
      'Un appartement déjà infesté le jour de l’état des lieux relève d’une autre règle. L’article 6 de la **loi du 6 juillet 1989** impose au bailleur de fournir un logement sans infestation de nuisibles ou de parasites, et service-public.fr reprend ce critère dans la définition du logement décent. Pensez à éclairer l’intérieur des placards pendant l’état des lieux : un cocon photographié ce jour-là évite une longue discussion.',
      'Quand la source se situe dans un local partagé, cave commune ou grenier d’immeuble, l’affaire passe au **syndic**. Les frais de désinsectisation des parties communes font partie des charges récupérables. Notre attestation indique les pièces visitées et l’espèce trouvée. Le sujet est développé dans [notre article sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Gagny ?', a: 'À partir de **120 € TTC pour une pièce**, qu’il s’agisse de la cuisine ou de la penderie. Pour un pavillon avec cellier et combles, le devis est gratuit et tient compte des pièces réellement touchées ([tarifs contre les mites](/tarifs/mites)).' },
    { q: 'Où regarder en premier avec une lampe de poche ?', a: 'En cuisine : le fond des paquets entamés, les trous d’étagère, les charnières et la ligne du plafond. Dans une chambre : le dessous du lit, le bord caché du tapis, les cols et les poches des manteaux que l’on ne porte plus. Éclairez de côté, la soie brille mieux.' },
    { q: 'Mon cellier est en sous-sol, sans fenêtre : est-ce un problème pour mes provisions ?', a: 'L’obscurité ne crée pas les mites, elle retarde leur découverte. Rangez-y des **bocaux fermés** et des conserves, jamais un sac de farine ou de riz simplement roulé. Passez voir de temps en temps, avec une lampe dirigée vers les angles.' },
    { q: 'J’ai des combles aménagés dans mon pavillon : que faut-il vérifier derrière la cloison ?', a: 'Les bas de pente et la trappe de visite. Un nid abandonné, une couverture de laine ou un tapis roulé peuvent y nourrir des larves. Si l’accès est dangereux, laissez le technicien s’en charger pendant le traitement.' },
    { q: 'Le papillon s’enfuit quand j’allume : est-ce une mite des vêtements ?', a: 'C’est un bon indice, car cette espèce évite la lumière et se glisse dans les plis. Vérifiez aussi la couleur : un doré uni la confirme, des ailes en deux teintes l’écartent. Notre outil [identifier un nuisible](/identifier-nuisible) vous aide à comparer.' },
    { q: 'Faut-il laisser la lumière allumée dans la penderie pour chasser les mites ?', a: 'Non. L’adulte ira dans le pli le plus proche et les larves, cachées dans la fibre, continueront de manger. Aérer et déplacer les vêtements est utile, à condition de laver ce qui a été porté et de traiter les fentes si des larves sont présentes.' },
    { q: 'Je garde des graines pour les oiseaux du jardin dans mon garage de Maison-Blanche : que faire ?', a: 'Transvasez-les dans un récipient rigide au couvercle étanche. L’université du Kentucky les cite parmi les denrées que recherche la mite alimentaire. Un petit sac douteux passe **quatre jours au congélateur, à −18 °C** ; un gros sac infesté se jette.' },
    { q: 'Je rapporte un fauteuil ancien d’une brocante de Gagny : comment l’examiner ?', a: 'Dehors, en plein jour. Retournez-le, regardez la toile du dessous, les plis de l’assise, les clous et le feutre des pieds. Fils de soie, étuis ou petits grains colorés : ne le rentrez pas avant de nous avoir envoyé les photos.' },
    { q: 'Mon immeuble près de la gare a des caves : dois-je prévenir le syndic ?', a: 'Oui si vous voyez des papillons ou des étuis dans le couloir commun ou dans plusieurs box. Si seul votre box est touché, commencez par le vider et le traiter. Une photo prise sur place permet au syndic de juger rapidement.' },
    { q: 'Une maison bien tenue peut-elle avoir des mites ?', a: 'Oui. Elles entrent dans un paquet acheté, un lainage prêté, un tapis hérité. Le ménage limite ce qu’elles trouvent à manger, il n’empêche pas leur arrivée. Personne n’a à en avoir honte, et nous venons en véhicule banalisé si vous le demandez.' },
    { q: 'Peut-on garder un paquet de pâtes rangé à côté d’une farine infestée ?', a: 'S’il est intact, regardez-le à la lumière, essuyez-le et mettez-le à part dans une boîte étanche. S’il était ouvert, ou si vous voyez un fil ou un grumeau, il part avec la farine. Les conserves ne posent pas de question.' },
    { q: 'Que risque-t-on si l’on a avalé un aliment infesté ?', a: 'Aucune maladie connue n’est transmise par ces insectes. L’aliment reste souillé et ne se mange pas pour autant. Un enfant malade ou une allergie déclarée appellent l’avis d’un médecin, pas le nôtre.' },
    { q: 'Quels tissus sont à l’abri de la mite des vêtements ?', a: 'Un tee-shirt en coton propre ne l’intéresse pas : ses larves recherchent la laine, la soie, la fourrure, la plume, le feutre et le cuir. Des trous dans un drap ont donc une autre cause. Méfiez-vous en revanche des mélanges qui contiennent de la laine.' },
    { q: 'Puis-je pulvériser un produit dans ma penderie en attendant ?', a: 'Nous vous le déconseillons. Les insecticides n’ont rien à faire sur des vêtements ou une literie, et un nuage de produit n’atteint pas les larves serrées dans un pli. Mettez les pièces atteintes en sac fermé et gardez-nous la penderie en l’état.' },
    { q: 'Le bois de cèdre protège-t-il une armoire ?', a: 'Rarement, d’après les entomologistes de l’université du Kentucky. Une armoire parfumée peut abriter des larves bien vivantes. Un lainage lavé, rangé dans une housse close, est mieux protégé que par n’importe quelle odeur.' },
    { q: 'Le congélateur sauve-t-il une écharpe en laine ?', a: 'Oui, avec de la patience : **deux semaines au minimum**, entre −18 et −20 °C, dans un sac bien étanche. Laissez-la revenir à la température de la pièce avant d’ouvrir. Le froid traite l’écharpe, pas l’étagère d’où elle vient.' },
    { q: 'Quelle différence entre une mite et un anthrène ?', a: 'La mite laisse de la **soie** ; l’anthrène laisse des **peaux velues**. Tous deux percent les lainages. Notre article sur [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement) explique comment reconnaître ce second insecte.' },
    { q: 'Je vois encore des papillons après le traitement, est-ce normal ?', a: 'Quelques-uns, oui, issus de cocons formés avant notre venue. Leur nombre doit diminuer. S’il remonte, ou si une larve apparaît, prévenez-nous : la garantie d’un an prévoit un nouveau passage si besoin.' },
    { q: 'Traitez-vous aussi les mites autour de Gagny ?', a: 'Oui, dans toutes les communes qui touchent la ville : [Le Raincy](/mites/le-raincy), [Villemomble](/mites/villemomble), [Neuilly-sur-Marne](/mites/neuilly-sur-marne), [Montfermeil](/mites/montfermeil), [Clichy-sous-Bois](/mites/clichy-sous-bois) et [Chelles](/mites/chelles).' },
    { q: 'Comment joindre un exterminateur de mites un dimanche à Gagny ?', a: 'Au **07 68 07 72 19** ou par WhatsApp, avec vos photos. Le dimanche se paie comme un mardi. Dites-nous si vous vivez en maison ou en appartement et si vous avez une cave : cela prépare l’inspection.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Gagny', 'relief, logement, quartiers, carrières, gares'),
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
      titre: 'Mites à Gagny : sept repères avant de vider les placards',
      points: [
        '**L’ombre protège les larves** : éclairez les paquets, le plafond, les plinthes et l’envers des tapis.',
        '**Deux espèces, deux menus** : denrées sèches pour l’une, fibres animales pour l’autre.',
        '**Un papillon qui fuit la lumière** oriente vers la mite des vêtements.',
        '**Cellier, cave, garage, combles** : une maison se contrôle à tous les niveaux.',
        '**Tarif** : dès 120 € TTC pour une pièce, devis gratuit au-delà.',
        '**Traitement** : aspiration, vapeur sèche, froid, insecticide dans les fentes seulement.',
        '**Urgence** : une réponse 7j/7, au même prix le week-end, et un an de garantie.',
      ],
    },
    barometre: 'Tailles, températures, nombre d’œufs : ces données proviennent de publications universitaires et d’encyclopédies listées en fin de page. Pour comprendre le parcours de l’insecte en cuisine, lisez [mites alimentaires : d’où viennent-elles ?](/blog/mites-alimentaires-cuisine), et pour la garde-robe, [l’origine des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre photo est floue ou l’insecte trop abîmé ? Envoyez-la quand même avec une image de l’endroit : le lieu et les dégâts suffisent dans bien des cas à distinguer les deux mites. Les autres se comparent sur notre page [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Quel traitement anti-mites pour un cellier, une armoire ou un grenier de Gagny ?',
      intro: 'Une pièce aveugle en sous-sol et une chambre sous les tuiles n’appellent pas les mêmes outils. Le technicien compose selon le support, l’accès et ce que vous voulez conserver.',
      items: [
        { t: 'Aspirer là où l’on ne voit pas', x: 'Suceur fin, lampe frontale, et l’on remonte chaque fente : rainures d’étagère, dessous de plinthe, clous du tapis. Œufs et cocons partent dans un sac que l’on sort de la maison.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Elle atteint l’épaisseur d’un joint ou d’un tapis sans laisser de résidu. Elle n’agit que sur ce qu’elle touche, d’où l’importance d’avoir bien délimité la zone auparavant.' },
        { t: 'Refroidir les pièces fragiles', x: 'Chapeau de feutre, étole de soie, col de fourrure : ce que la chaleur abîmerait passe au grand froid, emballé, pendant deux semaines au moins.' },
        { t: 'Traiter les interstices', x: 'Quand les larves se sont dispersées, un insecticide professionnel est déposé dans les fissures et derrière les meubles, par un technicien Certibiocide. Il ne se vaporise ni dans l’air ni sur vos affaires.' },
        { t: 'Surveiller par phéromones', x: 'La plaquette attire les seuls mâles : c’est un voyant, qui s’éteint quand la population disparaît. Elle ne remplace aucune des étapes précédentes.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier l’élimination des mites à Gagny',
      items: [
        { t: 'Un regard entraîné', x: 'Nous savons où un cocon se forme et à quoi ressemble un fourreau de soie sur une doublure sombre.' },
        { t: 'Toute la maison, pas une seule pièce', x: 'Du garage aux combles, l’inspection suit la piste même si elle quitte la cuisine.' },
        { t: 'Un tarif lisible', x: 'Le prix vous est donné avant le déplacement. Vous savez ce qu’il couvre et vous décidez.' },
        { t: 'Des textiles respectés', x: 'Aucun produit sur la laine, la soie ou la literie : lavage, vapeur ou froid selon l’étiquette.' },
        { t: 'Des horaires de tous les jours', x: 'Après le travail, le samedi, le dimanche : nous nous adaptons, sans majoration.' },
        { t: 'Une trace écrite', x: 'L’attestation sert à un bailleur, à un syndic ou lors d’un contrôle d’hygiène, et la garantie court un an.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Gagny : éclairer sans tout déplacer',
      faire: [
        'Prendre les photos en **lumière rasante**, sans nettoyer d’abord.',
        'Fermer dans un **sac étanche** chaque paquet où vous voyez un fil.',
        'Repérer les **lainages** qui n’ont pas été portés depuis un an.',
        'Jeter un œil au **garage**, au cellier et à la cave.',
        'Nous signaler les **animaux** et les jeunes enfants du foyer.',
      ],
      eviter: [
        'Transporter un tapis suspect d’une **pièce à l’autre**.',
        'Vaporiser un **insecticide** près des denrées ou du linge.',
        'Remettre des provisions neuves sur une **étagère à cocons**.',
        'Laver à l’éponge sans vérifier les **trous de fixation**.',
        'Croire l’affaire finie parce que les **papillons** ont disparu un soir.',
      ],
      note: 'Vous trouvez des grains sombres et des fils, sans savoir à quelle espèce les attribuer ? Notre comparatif [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) passe les indices en revue.',
    },
    tarifsIntro: 'À Gagny, le tarif varie avec le nombre de pièces atteintes, leur accès et les textiles à ménager. Une cuisine seule n’a pas le même coût qu’un pavillon où il faut suivre la piste du cellier jusqu’au toit.',
    garantie: {
      titre: 'Un an de garantie : que se passe-t-il si une mite réapparaît à Gagny ?',
      paras: [
        'Regardez d’abord ce qui réapparaît. Un papillon seul, peu après le traitement, vient d’un cocon que rien ne distinguait dans la masse. Écrivez la date sur le piège et continuez d’éclairer les endroits de la liste que nous vous avons laissée.',
        'Des larves, de la soie fraîche ou des captures en hausse demandent une nouvelle inspection. Appelez : pendant les **douze mois de garantie**, nous reprenons la recherche et nous retraitons si besoin. En échange, nous vous demandons de garder les denrées en contenants fermés et de ne ranger que des lainages propres.',
      ],
    },
    pros: {
      titre: 'Commerces et établissements de Gagny : une réserve sans fenêtre se surveille aussi',
      intro: 'Les réserves et les vestiaires sont, par nature, des pièces peu éclairées. Nous intervenons sur devis, à l’heure où vos locaux sont vides, et nous vous remettons une [attestation utilisable en contrôle](/professionnels).',
      items: [
        { t: 'Boulangers et restaurateurs', x: 'Rayonnages, bacs à farine, dessous de palettes : nous inspectons, nous isolons les sacs touchés, nous traitons les fentes. Le règlement (CE) n° 852/2004 demande que les nuisibles soient maîtrisés dans les locaux alimentaires.' },
        { t: 'Épiceries et primeurs', x: 'Fruits secs, légumineuses, graines : les denrées préférées de la mite alimentaire. Nous contrôlons le rayon et l’arrière-boutique, puis nous posons des pièges témoins.' },
        { t: 'Salles de spectacle et associations', x: 'Costumes, tentures, feutres de scène : ces textiles dorment entre deux représentations. Un tri, un nettoyage et un rangement en housse fermée précèdent le traitement du local.' },
        { t: 'Résidences pour personnes âgées', x: 'Couvertures, gilets et tapis suivent les résidents. Nous privilégions l’aspiration et la vapeur sèche, chambre par chambre, sans produit sur la literie.' },
      ],
    },
    prevention: {
      titre: 'Se débarrasser des mites à Gagny pour de bon : cinq réflexes à la lampe',
      items: [
        { t: 'Une ronde deux fois l’an', x: 'Une lampe, dix coins à éclairer, du cellier aux combles. Une larve repérée à temps, c’est un paquet à jeter au lieu d’une cuisine à vider.' },
        { t: 'Des bocaux transparents', x: 'Le verre ferme bien et laisse voir : un fil dans la semoule se remarque sans ouvrir le couvercle.' },
        { t: 'Un tapis que l’on retourne', x: 'Aspirez l’envers et la bande sous les meubles. C’est cette partie, et non le milieu, qui intéresse les larves.' },
        { t: 'Des lainages propres, puis enfermés', x: 'La transpiration attire les larves. Lavage ou nettoyage à sec d’abord, housse à fermeture ensuite.' },
        { t: 'Un sous-sol allégé', x: 'Croquettes et graines en bidon étanche, vieux tapis donné ou nettoyé, chapeaux et écharpes remontés : moins il reste de matière dans le noir, moins les mites ont de chances.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Gagny (93220) : appelez avant de tout jeter',
      paras: [
        'Des chenilles au plafond la veille d’un repas de famille, une réserve de commerce compromise, un manteau de valeur entamé : il y a des jours où une mite devient une **urgence**. Fermez ce qui est touché dans un sac, prenez une photo et appelez-nous, la semaine comme le week-end : le traitement s’organise à partir de là.',
        'Au **07 68 07 72 19**, vous parlez à un **exterminateur** qui connaît les deux espèces. Il vous dira quoi garder, quoi isoler et combien coûtera le traitement, avant de prendre la route depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie de Gagny** n’intervient pas pour des mites dans un logement privé. Adressez-vous à votre bailleur ou au syndic si la source se trouve hors de chez vous. Un bâtiment abandonné ou insalubre qui abrite des insectes peut, lui, être signalé au service communal d’hygiène.',
  },
}

export default fiche
