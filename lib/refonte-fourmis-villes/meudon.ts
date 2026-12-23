// Fourmis à Meudon (92190, Meudon-la-Forêt 92360) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : le bois. Ville à moitié forestière : distinguer la fourmi charpentière des autres, surveiller les boiseries de la maison.
// Faits sur la ville : geo.api.gouv.fr (92048) ; Insee RP 2023 ; extrait Wikipédia du dossier derat-blocs/dossiers/meudon.txt
// (moitié du territoire en forêt domaniale, quartiers, coteaux, étangs, ru d’Arthelon enterré, Meudon-la-Forêt bâtie de 1959 à la fin
// des années 1960, immeubles de dix étages, gares, tramways T2 et T6, communes limitrophes).
// Écartés : personnalités, étymologie, 52,5 % de logements 1946-1970 (2018, remplacé par l’Insee 2023). Page département absente : non liée.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92048', 'Meudon')
const WIKI_ME = wiki('Meudon', 'forêt domaniale sur la moitié du territoire, coteaux et plateau, étangs et sources, ru d’Arthelon enterré, quartiers, construction de Meudon-la-Forêt, gares et tramways, communes limitrophes')
const INSEE_ME = { label: 'Insee, dossier complet, Meudon (92048) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92048' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'La moitié de Meudon est une forêt, et l’autre moitié a des volets, des parquets, des pergolas et des abris de jardin. Devant une grosse fourmi noire, la même question revient donc : va-t-elle s’en prendre à la maison ? Réponse courte : seul un bois mouillé ou abîmé l’intéresse. Réponse complète ci-dessous, avec les indices à chercher, les autres espèces possibles et le traitement qui vise la reine.',
  societe: {
    titre: 'Société de désinsectisation à Meudon (92190) : la forêt dehors, le bois de la maison dedans',
    paras: [
      'Peu de villes proches de Paris ressemblent à celle-ci : d’après Wikipédia, une forêt domaniale recouvre **la moitié du territoire**. Les **46 334 habitants** recensés par la base geo.api.gouv.fr se partagent le reste des **9,94 km²**, entre les bords de Seine, les pentes de Bellevue, le centre et le plateau de Meudon-la-Forêt. Croiser une fourmi en promenade n’a donc rien d’étonnant ici. La voir sortir d’une plinthe, avec un petit tas de sciure au-dessous, raconte une tout autre histoire.',
      'C’est cette différence que notre **société de désinsectisation** vient établir. La fourmi charpentière ne s’attaque pas à une maison saine : selon l’université du Kentucky, elle creuse un bois humide ou dégradé. Son passage est donc un avertissement sur l’état d’un volet, d’un poteau ou d’une pièce de charpente. Les trois autres espèces que nous rencontrons n’ont que faire de vos boiseries, et se traitent autrement. Confondre les unes et les autres conduit à s’inquiéter pour rien, ou à ne pas s’inquiéter assez.',
      'Nos techniciens viennent de **Saint-Maurice**, chaque jour de la semaine, y compris le soir et le week-end, à Meudon (92190) comme à Meudon-la-Forêt (92360). Dans une ville boisée, d’autres visiteurs méritent leur propre page : les [chenilles processionnaires](/chenilles-processionnaires/meudon) près des pins, les [frelons](/destruction-nid-frelon/meudon), les [guêpes](/destruction-nid-guepes/meudon), ou les [rongeurs](/deratisation/meudon) en lisière. Pour la chambre à coucher, voyez [punaises de lit à Meudon](/punaises-de-lit/meudon).',
    ],
  },
  chiffres: [
    { valeur: '49,4 %', texte: 'des résidences principales de Meudon bâties avant 2021 l’ont été entre 1946 et 1970, soit 10 070 logements. C’est l’époque de Meudon-la-Forêt et de ses immeubles de dix étages : à de telles adresses, la fourmi du bois n’est pas la première suspecte.', source: INSEE_ME },
    { valeur: '1 489 logements', texte: 'habités à l’année datent d’avant 1919. Dans un bâti de cet âge, planchers, linteaux et volets ont connu plus d’une fuite, et chacun mérite d’être sondé si de grosses fourmis circulent.', source: INSEE_ME },
    { valeur: '19 mm environ', texte: 'c’est la taille d’une reine de fourmi charpentière. Ses ouvrières vont de 7 à 15 mm, et l’essaimage a lieu surtout entre mai et juin, parfois jusqu’en août.', source: WIKI_CAMPONOTUS },
    { valeur: '3 à 5 mm', texte: 'l’ouvrière de la fourmi noire des jardins tient sur la gomme d’un crayon. C’est elle, bien plus que la charpentière, qui marche vers le pot de confiture.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Meudon : de la Seine au plateau, quel bois surveiller dans chaque quartier ?',
    intro: 'Centre-Ville, Bellevue, Val-Fleury, Bas-Meudon et Meudon-la-Forêt : chaque quartier a son relief, son époque et ses matériaux. Nous avons classé les cinq arrêts qui suivent selon une seule question, celle du bois que l’on y trouve, chez soi ou à deux pas.',
    zones: [
      {
        nom: 'La lisière : quand le jardin finit dans la forêt',
        texte: 'Sous les arbres, une fourmi est à sa place. Souches et branches mortes font partie de la vie du sous-bois, et personne n’a à les nettoyer pour protéger sa maison. Notre travail commence à la clôture. Un poteau planté en terre, une traverse qui retient un massif, une cabane d’enfants posée sur l’herbe : ces pièces-là prennent l’eau, puis se ramollissent. Si vous habitez en bordure, faites-en le tour deux fois par an. Un bois ferme sous la pointe du tournevis peut rester ; un bois qui cède se remplace.',
        photo: photoVille('meudon', 'route-des-bois-plantes.jpg', 'Une large route forestière en terre entre de hauts arbres, barrée de poteaux en bois, dans la forêt de Meudon', 'En **forêt de Meudon**, les fourmis vivent leur vie : seul compte pour nous le bois de votre clôture et de votre maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Bois_Plant%C3%A9s_-_Meudon_(FR92)_-_2023-08-20_-_1.jpg'),
      },
      {
        nom: 'Meudon-la-Forêt : des arbres partout, une charpente nulle part',
        texte: 'Le nom prête à confusion. Bâti sur le plateau à partir de **1959** et achevé à la fin des années 1960, le quartier aligne des immeubles d’environ dix étages, conçus sur un modèle très homogène, rapporte Wikipédia. Une grosse fourmi trouvée au salon y est peut-être montée d’une jardinière ou d’un parterre. Une minuscule fourmi pâle dans la salle de bains, en revanche, oriente vers la pharaon, qui vit dans les bâtiments chauffés. Dans ce second cas, le gestionnaire de l’immeuble doit être prévenu avant toute dépense isolée.',
        photo: photoVille('meudon', 'residence-du-lac.jpg', 'Un plan d’eau, un massif de fleurs et de grands arbres devant de hauts immeubles de la résidence du Lac à Meudon-la-Forêt', 'La **résidence du Lac**, à Meudon-la-Forêt : au milieu des arbres, une fourmi vue en étage n’est pas pour autant une charpentière.', 'Jmdigne', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Meudon_La_For%C3%AAt_,_Meudon,_R%C3%A9sidence_du_Lac,_France.jpg'),
      },
      {
        nom: 'Bellevue, à mi-pente',
        texte: 'Le quartier s’accroche au coteau, entre le fleuve et la forêt. Dans un terrain incliné, l’eau de pluie descend vers le mur situé côté pente : si une porte de cave, un escalier ou une terrasse en bois se trouve sur son chemin, la pièce reste mouillée bien après l’averse. C’est ce que nous cherchons autour d’une maison en pente. À l’intérieur, un parquet qui sonne creux près d’une ancienne fuite, ou une fenêtre dont l’appui s’effrite, demandent la même vérification.',
        photo: photoVille('meudon', 'notre-dame-assomption.jpg', 'L’église Notre-Dame-de-l’Assomption dans le quartier de Bellevue à Meudon', 'Autour de **Notre-Dame-de-l’Assomption**, à Bellevue : sur un coteau, suivez l’eau de pluie, elle désigne la boiserie à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Assomption_-_Meudon_(FR92)_-_2023-08-26_-_1.jpg'),
      },
      {
        nom: 'Val-Fleury et le centre, autour de la rue de la République',
        texte: 'Le centre est très urbanisé, avec des immeubles en copropriété et des commerces de bouche. Au Val-Fleury, la gare du RER C dessert un vallon où passe, enterré, l’ancien ru d’Arthelon. Dans un immeuble ancien, le bois se cache : solives sous le carrelage, coffrage de tuyau, plancher d’une salle d’eau refaite plusieurs fois. Dans une boutique, le suspect est plus banal, car une réserve ouverte attire d’abord la fourmi noire des jardins. Nous commençons par la mesurer avant de parler de travaux.',
        photo: photoVille('meudon', 'gare-val-fleury.jpg', 'Le bâtiment de la gare de Meudon - Val Fleury sur la ligne C du RER', 'La **gare de Meudon - Val Fleury** : dans les immeubles du vallon, une ancienne fuite sous un plancher suffit à justifier un sondage.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Meudon_-_Val_Fleury_05.jpg'),
      },
      {
        nom: 'Le Bas-Meudon, aujourd’hui Meudon-sur-Seine',
        texte: 'Face à l’île Seguin et à l’île Saint-Germain, les premières pentes de la ville descendent jusqu’au fleuve, le long du tramway T2. Ici, l’examen dépend de l’ouvrage plus que de l’adresse. Une porte de garage dont le bas trempe à chaque pluie, une terrasse sur lambourdes, un ponton de péniche habitée : ces ouvrages passent une partie de l’année mouillés. De grosses fourmis à leur contact justifient un examen attentif. Une file de petites fourmis noires le long du trottoir, elle, demande surtout un joint de seuil en bon état.',
        photo: photoVille('meudon', 'bas-meudon-tramway.jpg', 'L’ancienne gare du Bas-Meudon devenue station du tramway T2', 'L’**ancienne gare du Bas-Meudon**, devenue station du T2 : plus près de l’eau, on regarde le bas des portes et le dessous des terrasses.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_du_Bas-Meudon_-_20130821_165724.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mange-t-elle le bois ? Quatre fourmis à départager à Meudon',
    intro: 'Précision utile : la charpentière ne se nourrit pas de vos poutres, elle y creuse son logement, d’où la sciure qu’elle rejette. Les trois autres n’y touchent pas. Voici comment les ranger, de la visiteuse du sucrier à l’habitante des dalles.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Boiseries intactes, sucre visité : c’est le profil de cette ouvrière longue de **3 à 5 mm**. Sa colonie rassemble **5 000 à 15 000** fourmis, chiffre qui varie avec la saison, et niche hors de vue, dans la terre, sous une pierre ou une dalle. La reine peut vivre une vingtaine d’années, et le record en laboratoire dépasse 28 ans. À Meudon comme ailleurs en ville, elle est notre première hypothèse quand une ligne sombre traverse le carrelage au printemps.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : petite, brune et gourmande, elle ne creuse ni poutre ni parquet.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Si petite (**1,5 à 2,5 mm**) qu’on la prend pour une poussière jaune qui bouge. Le froid de la forêt ne lui convient pas : elle réside en permanence dans des **immeubles chauffés**, des hôpitaux ou des résidences, près des tuyaux et derrière les plinthes. La trouver sur un meuble en bois ne signifie rien pour le meuble. Dans les grands immeubles du plateau, une apparition en plein hiver doit alerter, et la recherche doit alors s’étendre aux logements voisins.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à Meudon-la-Forêt, elle cherche la chaleur d’un immeuble et ignore les arbres d’en face.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La voilà, celle qui inquiète. Son ouvrière atteint **7 à 15 mm** et sa reine avoisine **19 mm**, de quoi la repérer sans loupe. Elle taille ses galeries dans un bois **humide ou abîmé**, rejette de la sciure au pied de l’ouvrage et s’envole en essaim surtout entre mai et juin. Sa découverte mène donc à deux chantiers : éteindre la colonie, ce qui est notre rôle, et supprimer l’eau ou remplacer la pièce, ce qui revient au propriétaire et à son artisan.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : une visiteuse isolée ne prouve rien, de la sciure fraîche sous une boiserie change tout.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Une allée pavée, une pelouse rase, une terrasse en dalles : ce sont les terrains de cette petite fourmi brun foncé. Son nid est dans le sol, votre plancher ne risque rien. Elle peut toutefois s’inviter par une porte-fenêtre mal jointe. On traite alors l’entrée, on reprend le joint, et on laisse la pelouse tranquille.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : au bord d’une allée meudonnaise, elle vit sous le pavé, pas dans le bois.' },
      },
    ],
  },
  local: {
    titre: 'Une fourmi dans le bois à Meudon : quatre questions avant de s’alarmer',
    paras: [
      '**Vient-elle de la forêt ?** Peut-être, et ce n’est pas le sujet. Une grosse fourmi entrée par une fenêtre ouverte, ramenée sur un sac ou sur un panier de bûches, ne fait pas une colonie. Ce qui compte est la répétition : plusieurs individus, au même endroit, plusieurs jours de suite. Notez la date et la pièce. Trois lignes sur un carnet valent mieux qu’une impression.',
      '**Y a-t-il de la sciure ?** L’université du Kentucky décrit ces débris fins, rejetés au pied des boiseries, comme un indice sérieux. Balayez, puis revenez regarder le lendemain. Si le petit tas s’est reformé, une galerie est probablement active. Ne le jetez pas sans l’avoir photographié : c’est la pièce la plus utile du dossier, avec le portrait de la fourmi.',
      '**D’où vient l’eau ?** Une galerie de charpentière suppose un bois humide ou abîmé. Meudon compte des étangs et des sources, mais regardez d’abord au plus près : gouttière bouchée par les feuilles, joint de douche usé, bas de porte qui touche la terre, appui de fenêtre fendu. Tant que l’eau arrive, le bois reste accueillant, et le meilleur traitement ne fera que la moitié du travail. Séchez la cause en même temps que nous traitons la colonie.',
      '**Et si le bois est sec ?** Alors il faut chercher ailleurs, ou reconnaître une autre espèce. Une poutre ferme, sans trace d’eau ni sciure, n’est pas une cible habituelle. Méfiez-vous aussi des ailées : la charpentière essaime surtout en mai et juin, et des insectes ailés surgis d’une boiserie à l’intérieur appellent un diagnostic. Notre outil [identifier un nuisible](/identifier-nuisible) aide à écarter les autres insectes du bois avant de nous écrire.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Meudon (92190) : sonder, nommer, traiter, assécher',
    etapes: [
      { t: 'Sonder à distance', x: 'Tout commence par une photo envoyée sur WhatsApp : la fourmi posée près d’une règle, puis la boiserie ou le carrelage où elle passe. Dites-nous si vous avez vu de la sciure, une auréole ou une ancienne fuite. Notre devis ne coûte rien. Le traitement d’un appartement se paie **à partir de 120 € TTC** ; celui d’une maison ou d’un commerce se calcule selon le cas ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Nommer l’espèce', x: 'Une fois chez vous, le technicien confirme l’identification, puis remonte la piste jusqu’à son point de départ. Il teste les bois douteux à la pointe, écoute un parquet, regarde sous un appui de fenêtre. Pour une fourmi des jardins, il cherche plutôt un seuil, une fente de dallage ou un passage de câble. L’outil change avec le suspect.' },
      { t: 'Traiter la colonie', x: 'La base reste un **gel appât de qualité professionnelle**, choisi pour l’espèce : les ouvrières en font la distribution dans le nid, reine comprise. Si le nid est accessible, dans une boiserie ou sous une dalle, nous y ajoutons un traitement ciblé des galeries. L’équipe possède le **Certibiocide**, le certificat exigé pour ces produits.' },
      { t: 'Assécher et refermer', x: 'Les accès sont colmatés, et nous vous montrons la pièce de bois à réparer ainsi que l’origine probable de l’eau. On constate en général une amélioration en **48 h** ; une colonie complète peut résister plusieurs semaines. Nous contrôlons et repassons si besoin. Garantie : **un an** sur les zones traitées, avec attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Meudon (92190) : cinq situations types, bois atteint ou bois sain ?',
    cas: [
      { t: 'La pergola qui poudre (bois atteint)', x: 'Au pied d’un poteau de pergola, une sciure claire revient chaque matin. Le bas du poteau trempe dans la terre et de grandes fourmis y entrent. Verdict : galeries de charpentière. Nous traitons l’intérieur du bois, puis conseillons de changer la pièce et de la poser sur un pied métallique, au sec.' },
      { t: 'La grosse fourmi du dimanche (bois sain)', x: 'Au retour d’une promenade à l’étang, une fourmi d’un bon centimètre traverse l’entrée. Aucune autre les jours suivants, aucune sciure, un parquet ferme. Verdict : une visiteuse. Pas de traitement, donc pas de facture. Une photo gardée sous la main permettra de comparer si l’épisode se reproduit.' },
      { t: 'Le parquet qui sonne creux (bois atteint)', x: 'Dans un appartement ancien, quelques lames bougent devant la salle d’eau, où une fuite a été réparée l’an passé. De grosses fourmis sortent d’un joint. Verdict : bois fragilisé, colonie possible dessous. Le traitement passe par les fentes ; le remplacement des lames revient au menuisier, une fois l’activité éteinte.' },
      { t: 'La file sur la poutre (bois sain)', x: 'Une ligne de petites fourmis noires longe une poutre apparente pour gagner la cuisine. L’occupant craint pour la charpente. Verdict : fourmi des jardins, qui se sert de la poutre comme d’un trottoir. Le gel va au point d’entrée, près de la fenêtre, et la poutre ne reçoit aucun produit.' },
      { t: 'Le dixième étage du plateau (rien à voir avec le bois)', x: 'Des fourmis jaunâtres à peine visibles gravitent autour d’un meuble de salle de bains. Verdict : le meuble n’y est pour rien, le profil est celui de la pharaon. Un gel qu’elle accepte est posé près des tuyaux, et le bailleur ou le syndic est averti par écrit pour vérifier les logements proches.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans une boiserie à Meudon : qui paie l’insecte, qui paie le menuisier ?',
    paras: [
      'Deux dépenses se cachent derrière une fourmi charpentière : le traitement, et la réparation du bois. Meudon compte **51,7 % de propriétaires occupants** parmi ses ménages en 2023, d’après l’Insee : ceux-là règlent les deux, sauf si la pièce touchée appartient à la copropriété. Une poutre porteuse, un volet collectif ou la charpente de l’immeuble relèvent en principe des parties communes. Relisez le règlement de copropriété, puis écrivez au syndic.',
      'En location, le propriétaire doit un logement décent au titre de l’article 6 de la loi du 6 juillet 1989. Un plancher pourri par une fuite ancienne ne vient pas d’un défaut de ménage : signalez-le par écrit, avec photos et date. Pour une simple file attirée par des provisions ouvertes, la réponse peut être différente, et l’entretien courant peut revenir à l’occupant.',
      'En cas de désaccord, deux portes restent ouvertes : l’ADIL pour un conseil gratuit, le conciliateur de justice pour un accord. Lorsque le traitement porte sur des parties communes, son coût peut être récupéré dans les charges. Pour comparer votre situation à d’autres, lisez [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Une grosse fourmi noire dans mon salon à Meudon : ma charpente est-elle en danger ?', a: 'Pas forcément : une seule fourmi ne prouve rien. Cherchez de la sciure, un bois mou ou plusieurs passages au même endroit. Si vous trouvez l’un de ces signes, envoyez-nous une photo ; sinon, notez la date et surveillez la pièce pendant quelques jours.' },
    { q: 'J’habite en bordure de forêt : dois-je faire traiter mon jardin chaque année ?', a: 'Non, un traitement annuel n’aurait pas de sens. L’université du Kentucky conseille d’agir seulement si les fourmis entrent ou causent des dégâts. Consacrez plutôt ce temps à vérifier la clôture, la cabane et la terrasse, qui sont les vrais points faibles d’une maison en lisière.' },
    { q: 'Puis-je stocker mon bois de chauffage contre la maison ?', a: 'Mieux vaut l’éviter. Une pile collée au mur garde l’humidité et cache ce qui se passe derrière. Rangez-la à l’écart, sur un support qui la décolle du sol, couverte par le dessus et ouverte sur les côtés. Ne rentrez que les bûches de la soirée.' },
    { q: 'À Meudon-la-Forêt, au milieu des arbres, quelle fourmi trouve-t-on en appartement ?', a: 'Cela dépend de l’étage et de la saison. Près du sol, la fourmi noire des jardins est la plus probable. Plus haut, et surtout en hiver, une minuscule fourmi jaune pâle fait penser à la pharaon. La photo tranche mieux que le nom du quartier.' },
    { q: 'L’humidité du Val-Fleury, où passe un ancien ru, attire-t-elle les charpentières ?', a: 'Le ru enterré n’est pas en cause à lui seul. Ce qui les attire est une pièce de bois mouillée ou abîmée. Dans une cave du vallon, regardez donc les portes, les étagères posées contre un mur humide et les bas d’escalier avant d’accuser le sous-sol.' },
    { q: 'Ma maison de Bellevue a une terrasse en bois sur pente : quel point vérifier ?', a: 'Le dessous, côté haut du terrain. C’est là que l’eau arrive et que l’air circule le moins. Passez une lampe entre les lames, cherchez des lambourdes noircies et de la poussière de bois. Une photo prise au ras du sol nous suffit pour un premier avis.' },
    { q: 'Intervenez-vous sur une péniche habitée amarrée au Bas-Meudon ?', a: 'Oui, les péniches habitées font partie des logements que nous traitons. Le bois et l’eau s’y côtoient en permanence, ce qui rend l’examen des boiseries essentiel. Précisez l’accès au quai et envoyez des photos de la zone touchée pour préparer le devis.' },
    { q: 'Des vers à bois, des termites ou des fourmis : comment ne pas se tromper ?', a: 'Attrapez l’insecte, c’est la seule façon sûre. Une fourmi se reconnaît à sa taille très fine, entre deux parties du corps bien distinctes. Si vous n’avez que des trous ou de la poussière, photographiez-les avec une pièce de monnaie : nous vous dirons si le sujet nous concerne.' },
    { q: 'Faut-il démonter le parquet pour traiter une colonie ?', a: 'Pas systématiquement. Le gel peut être posé dans les joints, et un traitement ciblé passe parfois par une fente existante. La dépose se décide si le bois est trop abîmé pour rester en place, et c’est alors le travail d’un menuisier, après l’extinction de la colonie.' },
    { q: 'Un bois traité contre les insectes met-il ma pergola à l’abri ?', a: 'Il aide, sans remplacer un montage au sec. Un poteau dont le pied baigne dans la terre finit par se dégrader. Surélevez-le, protégez les coupes, gardez la végétation à distance et contrôlez-le au printemps : ces gestes comptent davantage que le pot de lasure.' },
    { q: 'Combien coûte un traitement contre les fourmis à Meudon ?', a: 'Le prix de départ est de **120 € TTC** en appartement. Pour une maison de coteau, une pergola ou un commerce, nous établissons un devis gratuit à partir de vos images. La réparation du bois n’est pas comprise, elle relève d’un autre métier ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'En combien de temps une colonie logée dans le bois disparaît-elle ?', a: 'Comptez en semaines plutôt qu’en jours pour la colonie entière. L’activité baisse en général sous 48 h, et l’université de Californie parle d’une nette diminution en 5 à 10 jours avec un appât. La sciure qui ne se reforme plus est un bon signe à surveiller.' },
    { q: 'Puis-je injecter un insecticide du commerce dans le trou ?', a: 'Nous vous le déconseillons. Le produit tue les ouvrières qu’il touche, celles-là mêmes qui auraient transporté l’appât, et laisse le nid en place. Il gêne aussi le diagnostic. Laissez le trou visible, balayez la sciure après l’avoir photographiée, et attendez notre avis.' },
    { q: 'Le gel tache-t-il un meuble ou un parquet ancien ?', a: 'Il est déposé en gouttes minuscules, dans des joints ou des recoins, et non en pleine surface. Signalez-nous un bois ciré, peint ou de valeur : le technicien choisira un autre support à proximité, comme une plinthe ou le dessous d’un seuil.' },
    { q: 'Des ailées sont sorties d’un encadrement de porte en juin : que faire ?', a: 'Gardez-en quelques-unes et prenez une photo. Juin correspond à la période d’essaimage de la charpentière, et une sortie depuis une boiserie intérieure justifie un examen. L’article [fourmis volantes à la maison](/blog/fourmis-volantes-maison) explique la conduite à tenir le soir même.' },
    { q: 'Une fois la colonie éteinte, le bois redevient-il solide ?', a: 'Non, une galerie ne se rebouche pas seule. Le traitement arrête l’activité, il ne rend pas sa matière à la poutre. Pour une pièce qui porte une charge, demandez l’avis d’un charpentier. Pour un volet ou une plinthe, un remplacement partiel peut suffire.' },
    { q: 'Que comprend la garantie d’un an à Meudon ?', a: 'Un nouveau passage si la même espèce réapparaît dans les zones que nous avons traitées. Elle ne porte pas sur la pièce de bois elle-même. Si l’eau continue de couler dessus, le risque reste entier, c’est pourquoi nous insistons sur la fuite au même titre que sur la fourmi.' },
    { q: 'Quelles villes voisines de Meudon desservez-vous ?', a: 'Les communes qui touchent Meudon, sur les deux rives : [Issy-les-Moulineaux](/fourmis/issy-les-moulineaux), [Clamart](/fourmis/clamart) et [Boulogne-Billancourt](/fourmis/boulogne-billancourt), qui ont leur page, ainsi que Sèvres, Chaville et Vélizy-Villacoublay.' },
    { q: 'Pouvez-vous venir le soir à Meudon-sur-Seine ou à Meudon-la-Forêt ?', a: 'Oui, le planning couvre les soirées, le samedi et le dimanche dans tous les quartiers. Appelez le **07 68 07 72 19** en indiquant le code postal, 92190 ou 92360, et l’accès au bâtiment. Nous vous proposons ensuite un créneau.' },
    { q: 'Un hôtel ou un bureau de Meudon peut-il demander un simple avis ?', a: 'Oui, l’échange sur photo ne vous engage à rien. Terrasse, bardage, mobilier de jardin ou salle de réunion : décrivez l’endroit, joignez une image, et nous vous disons si un traitement est utile. L’attestation est remise après une intervention.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_ME,
    WIKI_ME,
    WIKI_CAMPONOTUS,
    KENTUCKY_603,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Meudon (92190) : 7 réflexes pour protéger la maison et son bois',
      points: [
        '**Mesurez** : sous 5 mm, vos boiseries ne sont pas visées ; au-delà de 7 mm, pensez à la charpentière.',
        '**Balayez, puis revenez voir** : une sciure qui se reforme signale une galerie active.',
        '**Cherchez l’eau** : gouttière, fuite, terre contre un poteau. Sans bois mouillé ou abîmé, pas de charpentière installée.',
        '**Laissez la forêt en paix** : une fourmi dans les bois ou au fond du jardin n’appelle aucun produit.',
        '**Pas de bombe dans la galerie** : elle gêne l’appât qui, lui, peut atteindre la reine.',
        '**Deux métiers** : nous éteignons la colonie, le menuisier remplace la pièce.',
        '**120 € TTC** pour commencer en appartement, devis offert ailleurs, garantie d’un an sur les zones traitées ([tarifs](/tarifs/fourmis)).',
      ],
    },
    barometre: 'Ce que nous disons du bois et de la sciure vient de l’université du Kentucky, ce que nous disons des appâts vient de l’université de Californie, et les mesures d’insectes viennent de Wikipédia. L’Insee, lui, date les logements : il ne dit rien de l’état de leurs charpentes. La liste complète est donnée en bas de page.',
    interventionNote: 'Cette page insiste sur le bois parce que Meudon s’y prête. Pour la méthode générale et les autres insectes de la famille, consultez [notre service contre les fourmis](/services/fourmis) et le guide des [espèces de fourmis en Île-de-France](/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Meudon : que fait-on à une boiserie, que fait-on à une cuisine ?',
      intro: 'Le même technicien, deux façons de travailler. Tout dépend de l’endroit où vit la colonie.',
      items: [
        { t: 'Dans le bois : la galerie', x: 'Quand l’accès le permet, un traitement ciblé est appliqué dans la cavité, en complément de l’appât. On évite d’ouvrir une boiserie saine pour vérifier une simple hypothèse.' },
        { t: 'Dans la cuisine : la piste', x: 'La file est suivie jusqu’au trou, et le gel est posé tout près. L’éponge et l’aérosol attendent : les ouvrières doivent circuler pour ravitailler la reine.' },
        { t: 'Sous la dalle : le nid au sol', x: 'Si une dalle ou un pavé se soulève sans dommage, nous agissons au contact du nid. Le reste de la pelouse n’est pas traité.' },
        { t: 'Autour des tuyaux : la chaleur', x: 'Face à la pharaon, l’appât est réparti près des canalisations tièdes et des plinthes. Le raisonnement se fait à l’échelle de l’immeuble, avec son gestionnaire.' },
        { t: 'Après : le joint et la gouttière', x: 'L’université du Kentucky recommande de calfeutrer les passages repérés. Dans une ville pentue et arborée, vider la gouttière de ses feuilles protège tout aussi bien la maison.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Meudon : six raisons de demander un avis avant de démonter quoi que ce soit',
      items: [
        { t: 'Un diagnostic qui peut rassurer', x: 'Si la fourmi n’est que de passage, nous le disons, et l’affaire s’arrête à une photo.' },
        { t: 'Le bois sondé sans l’abîmer', x: 'Une lampe, une pointe, une oreille : le contrôle se fait d’abord en surface.' },
        { t: 'Une cible précise', x: 'La reine, et non les quelques ouvrières qui traversent le salon.' },
        { t: 'Des produits maîtrisés', x: 'Ils sont appliqués par des titulaires du Certibiocide, en petites quantités et hors de portée.' },
        { t: 'Un prix connu', x: 'Le devis arrive avant le technicien, il est gratuit et ne vous oblige à rien.' },
        { t: 'Un conseil sur la suite', x: 'Vous repartez avec le nom de la pièce à réparer et l’origine probable de l’humidité.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Meudon : ce qui aide à lire le bois, ce qui brouille l’enquête',
      faire: [
        'Recueillir un peu de **sciure** dans une enveloppe datée.',
        'Prendre en photo la **boiserie entière**, puis le détail.',
        'Retrouver la date de la dernière **fuite** ou infiltration.',
        'Fermer **biscuits, fruits et gamelles** pour que l’appât reste attirant.',
        'Repérer où se trouve la **trappe des combles** ou de la cave.',
      ],
      eviter: [
        'Arracher une **plinthe** ou une lame pour voir dessous.',
        'Injecter une **bombe** ou de l’essence dans un trou.',
        'Repeindre ou **mastiquer** une pièce attaquée avant le diagnostic.',
        'Allumer un **fumigène** dans les combles.',
        'Transporter le **bois infesté** d’une pièce à l’autre.',
      ],
      note: 'Pour mieux comprendre la vie d’une colonie en attendant, notre dossier [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) répond aux questions que l’on se pose devant une première galerie.',
    },
    tarifsIntro: 'À Meudon, un nid sous une dalle, une galerie dans un poteau et une file dans un studio n’exigent ni le même temps ni le même matériel. Le devis précise l’espèce supposée, les pièces à traiter et ce qui reste à la charge d’un menuisier ou d’un couvreur.',
    garantie: {
      titre: 'Garantie d’un an à Meudon : la colonie, oui ; la poutre, non',
      paras: [
        'Pendant un an, les zones traitées restent sous garantie. Une même espèce qui y réapparaît nous fait revenir. Gardez l’attestation et, si possible, une photo de la boiserie prise le jour du traitement : comparer deux images permet de savoir vite si la sciure est ancienne ou nouvelle.',
        'La réparation, elle, ne dépend pas de nous. Un poteau laissé dans la terre ou une gouttière percée au-dessus d’un linteau garderont le bois mouillé, et une autre reine pourrait un jour s’y installer. Nous vous indiquons donc noir sur blanc la pièce concernée, pour que l’artisan de votre choix sache où regarder.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, bureaux et foyers de Meudon : terrasses, bardages et cuisines',
      intro: 'L’Insee dénombre six hôtels et 654 chambres à Meudon. Entre une terrasse en bois et une salle de petit déjeuner, un établissement peut recevoir deux espèces différentes la même semaine.',
      items: [
        { t: 'Hôtels et leurs extérieurs', x: 'Lames de terrasse, jardinières et mobilier de plein air sont inspectés avec les chambres concernées. Un passage discret, en véhicule banalisé, se demande au moment du devis.' },
        { t: 'Boulangeries, traiteurs, restaurants', x: 'La réglementation européenne sur l’hygiène des aliments (CE 852/2004) demande de maîtriser les nuisibles. Gel tenu loin des préparations, attestation pour votre dossier.' },
        { t: 'Foyers et Ehpad', x: 'Bâtiments chauffés en continu, chambres proches les unes des autres : une petite fourmi pâle doit y être identifiée sans attendre. Les horaires se décident avec la direction.' },
        { t: 'Copropriétés du plateau et du centre', x: 'Un seul devis peut réunir les appartements touchés, les gaines et le rez-de-chaussée. Le syndic reçoit une attestation à joindre à son dossier.' },
      ],
    },
    prevention: {
      titre: 'Éviter les fourmis à Meudon : cinq gestes pour un bois qui reste sec',
      items: [
        { t: 'Vider les gouttières', x: 'Sous de grands arbres, les feuilles les bouchent chaque automne. L’eau déborde alors sur les volets et les rives de toit.' },
        { t: 'Décoller du sol', x: 'Poteaux, marches et bacs en bois durent mieux sur un pied métallique ou sur des plots. La terre ne doit jamais les toucher.' },
        { t: 'Aérer cave et vide sanitaire', x: 'Gardez les grilles dégagées. Un air qui circule sèche un plancher bien mieux qu’un produit appliqué en surface.' },
        { t: 'Reprendre les joints', x: 'Autour d’une douche ou d’un évier, un joint fatigué arrose la structure en silence. Changez-le avant que le plancher ne noircisse.' },
        { t: 'Tailler près des murs', x: 'L’université de Californie conseille d’écarter la végétation de la façade. Le bois des fenêtres y gagne de l’air, les fourmis y perdent un raccourci.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Meudon (92190) : les trois signes qui justifient un appel rapide',
      paras: [
        'Des ailées qui jaillissent d’une boiserie intérieure, une sciure qui réapparaît chaque jour sous une pièce porteuse, une file installée dans la chambre d’un bébé ou dans une cuisine professionnelle : voilà les cas que nous rangeons parmi les **urgences**. Une grosse fourmi solitaire sur la terrasse peut attendre une photo du lendemain.',
        'Pour joindre un **exterminateur**, composez le **07 68 07 72 19** ou passez par WhatsApp, tous les jours, soirées et week-ends compris. Dites d’abord s’il s’agit d’une **urgence** dans une boiserie ou dans une cuisine : le matériel préparé ne sera pas le même. Le prix vous est donné avant le déplacement.',
      ],
    },
    mairieNote: 'La forêt de Meudon est domaniale et les parcs relèvent de leurs gestionnaires : on n’y traite pas une fourmilière à la demande d’un riverain. Un arbre qui menace votre toiture ou une branche tombée se signale à la ville ou au gestionnaire du terrain. Dans la maison, en revanche, la décision appartient au propriétaire.',
  },
}

export default fiche
