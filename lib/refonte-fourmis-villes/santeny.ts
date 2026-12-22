// Fourmis à Santeny (94440) : refonte de la page fourmis par ville (22/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94070 : 3 913 habitants, 10,03 km², 390 hab/km²) et extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/santeny.txt (pas d’article complet dans maquettes/outils/derat-blocs/wiki/) : plateau briard,
// forêt de Notre-Dame au nord, Réveillon qui traverse la commune, climat océanique altéré, logement en 2020 (76,9 % de maisons, 22 %
// d’appartements, 75,6 % de propriétaires, 4,6 % de logements vacants), RN 19 et Francilienne à 2 km, mention de 1138, portail de
// Montanglos, commanderie devenue propriété sur rue, vignes disparues à partir de 1875 et culture de la rose, lavoir de 1881, église
// reconstruite en 1880, écoles des 40-Arpents et un collège. Forêt : 2 200 ha (Wikipédia, Forêt de Notre-Dame).
// Rue des Marais (abreuvoir), pompe à incendie, pont sur le Réveillon, mare : descriptions des photos Commons, vues avant rédaction.
// Voisines : Marolles-en-Brie, Villecresnes, La Queue-en-Brie, Mandres-les-Roses (leurs articles Wikipédia citent Santeny) et
// Sucy-en-Brie (dossier de Sucy). Orientations non écrites, faute de source directe dans l’extrait.
// Pas de page département fourmis : aucun lien /fourmis/val-de-marne.
// Photos : abreuvoir et pompe à incendie, inédites ; chemin des Vignes (page chenilles), Réveillon (page puces) et mare de la forêt (page
// souris) déjà utilisées, car 15 des 17 photos de la ville servent sur les autres pages.
// Écartés par prudence : distances et chiffres manquants dans l’extrait (climat, nombre de logements), chevaliers, seigneurs, ministre,
// grand-duc, architecte et écrivain, nom du collège, dates divergentes de la commanderie (1730 ou 1732), numéros de bus, « grand centre
// urbain » (grille Insee trompeuse), ferme des Lyons (absente de l’extrait Wikipédia), usage actuel de la pompe à incendie.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94070', 'Santeny')
const WIKI_SA = wiki('Santeny', 'plateau briard, forêt de Notre-Dame, Réveillon, climat, logement en 2020, RN 19, histoire du village, vignes et roses, lavoir, église, écoles')
const WIKI_FN = wiki('Forêt de Notre-Dame', 'forêt domaniale de 2 200 hectares, mares')

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Dix kilomètres carrés pour moins de quatre mille habitants : à Santeny, il y a plus d’herbe que de carrelage, et bien plus de fourmis dehors que dedans. Tant mieux. Notre travail commence quand cet équilibre se rompt, qu’une colonne s’invite près du pain ou qu’un peu de sciure tombe d’une poutre. Nous reconnaissons l’espèce, nous remontons jusqu’à l’accès, nous traitons la colonie par sa nourriture.',
  societe: {
    titre: 'Société de désinsectisation à Santeny (94440) : soigner la maison, laisser vivre la campagne',
    paras: [
      'Avec **390 habitants au km²**, Santeny respire. La commune s’étale sur **10,03 km²** du plateau briard, pour **3 913 habitants**. La **forêt de Notre-Dame** la borde au nord et le **Réveillon** la traverse, rapporte Wikipédia. Au milieu de cet espace, la maison est un îlot chaud, sec et approvisionné. Une fourmi qui la découvre a trouvé une épicerie ouverte à toute heure ; elle en informe ses sœurs, et la file se forme.',
      'En 2020, **76,9 %** des logements étaient des maisons individuelles, **22 %** des appartements. Le rôle d’une **société de désinsectisation** n’est pas de faire la guerre au jardin : nous le répétons à chaque visite, quitte à surprendre. Nous séparons deux mondes par une ligne de quelques points de gel et de joints neufs. D’un côté, les fourmis qui travaillent le sol ; de l’autre, votre cuisine, votre charpente et vos placards.',
      'La RN 19 nous mène de **Saint-Maurice** au village, en semaine comme le week-end, jusqu’en soirée. Au même endroit, on nous appelle pour les [souris](/souris/santeny) de fin d’automne, les [chenilles processionnaires](/chenilles-processionnaires/santeny) des pins, les [nids de guêpes](/destruction-nid-guepes/santeny) sous les tuiles ou les [punaises de lit](/punaises-de-lit/santeny) revenues dans une valise.',
    ],
  },
  chiffres: [
    { valeur: '390 hab/km²', texte: 'à Santeny : de l’espace, des champs, des bois. La file qui entre chez vous vient d’un nid tout proche de la maison, et rarement de chez un voisin.', source: GEO },
    { valeur: '75,6 %', texte: 'des habitants étaient propriétaires de leur logement en 2020. Refaire un seuil, tailler une glycine, changer une planche : la décision vous appartient, et elle fait la moitié du traitement.', source: WIKI_SA },
    { valeur: '4,6 %', texte: 'de logements vacants la même année. Une maison fermée où une fuite passe inaperçue est le cas type où la charpentière prend ses aises avant le retour des occupants.', source: WIKI_SA },
    { valeur: '28 ans', texte: 'et huit mois : l’âge atteint par une reine de fourmi noire en laboratoire. Une colonie peut ainsi accompagner une famille d’un emménagement jusqu’au départ des enfants.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Santeny : le village lu à travers cinq lieux et cinq matières',
    intro: 'Le bourg apparaît dans un texte dès **1138**. Il a vécu de la terre, des vignes jusqu’au dernier quart du XIXe siècle, puis de la rose. Pavé, meulière, haie, pierre mouillée, sous-bois : chaque matière loge ses fourmis à sa façon, et c’est par elles que nous avons choisi de présenter la commune.',
    zones: [
      {
        nom: 'Le pavé : la rue des Marais et son abreuvoir',
        texte: 'Un ancien **abreuvoir** de pierre, des pavés disjoints où pousse l’herbe, un lierre qui déborde du mur : la **rue des Marais** porte bien son nom et garde un air de cour de ferme. Entre deux pavés posés sans ciment, le sable est tendre, et les fourmis des gazons y creusent sans effort. Devant une maison, ce revêtement a du charme et un défaut : il se prolonge en général jusqu’à la porte. Regarnir les trois derniers rangs, au pied du seuil, vaut mieux que de reprendre toute la cour.',
        photo: photoVille('santeny', 'abreuvoir.jpg', 'Un ancien abreuvoir en pierre sous un mur couvert de lierre, rue des Marais à Santeny', 'L’**abreuvoir de la rue des Marais** : dans un pavage ancien, ce sont les rangs proches de la porte qu’il faut regarnir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Abreuvoir_Rue_Marais_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La meulière et le bois : la pompe à incendie',
        texte: 'Façade de meulière et de brique, trois portes en arc, un large débord de toit porté par des consoles de bois : l’ancien bâtiment de la **pompe à incendie** concentre deux matières qui nous intéressent. La pierre caverneuse abrite la fourmi noire si le mortier s’en va. Les consoles, elles, vivent dehors par tous les temps. Sur une maison bâtie de même, on lève les yeux après un gros orage : une tuile décalée au-dessus d’une pièce de bois, et la charpentière a son invitation.',
        photo: photoVille('santeny', 'pompe-a-incendie.jpg', 'L’ancien bâtiment de la pompe à incendie de Santeny, façade en meulière et brique sous un toit de tuiles', 'L’ancienne **pompe à incendie**, meulière en façade et consoles de bois sous le toit : les deux points à relire sur une maison du même âge.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_Pompe_Incendie_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La haie : le chemin des Vignes',
        texte: 'Les vignes ont disparu à partir de 1875, le nom est resté. Le **chemin des Vignes** dessert aujourd’hui des maisons cachées derrière des haies basses et des massifs bien tenus. Une haie taillée au cordeau n’a rien de mauvais, à condition de s’arrêter avant le mur. Là où l’arbuste s’appuie sur le crépi, les ouvrières passent à l’ombre, à hauteur de fenêtre, et personne ne les remarque avant la cuisine. Une trouée large comme une tondeuse, et vous pouvez de nouveau surveiller votre soubassement.',
        photo: photoVille('santeny', 'chemin-des-vignes.jpg', 'Rue résidentielle de Santeny bordée de haies basses et d’arbustes taillés', 'Le **chemin des Vignes** et ses haies soignées : un passage libre entre l’arbuste et la façade permet de voir arriver la file.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Vignes_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La pierre mouillée : le Réveillon et son pont',
        texte: 'Trois arches basses, une eau calme, des berges maçonnées : le **Réveillon** traverse le village sous un pont de pierre. Au bord d’une rivière, une remise ou un appentis ne sèche jamais tout à fait en hiver. Les planches clouées contre un mur froid condensent, noircissent, puis cèdent sous l’ongle. Avant de parler d’insectes, nous parlons donc de ventilation : deux grilles basses et une cale sous chaque montant. Si des galeries sont déjà creusées, le nid est traité, et la planche remplacée ensuite.',
        photo: photoVille('santeny', 'riviere-reveillon.jpg', 'La rivière du Réveillon sous un pont de pierre à Santeny', 'Le **Réveillon** sous son pont de pierre : près de l’eau, une remise ventilée protège mieux ses planches qu’un insecticide.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_R%C3%A9veillon_pr%C3%A8s_Avenue_G%C3%A9n%C3%A9ral_Leclerc_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le sous-bois : les mares de la forêt de Notre-Dame',
        texte: 'Au nord s’étend un massif de **2 200 hectares** ponctué de mares. Souches, feuilles mortes, troncs couchés : tout ce qui pourrit en forêt est utile, et les fourmis participent à ce recyclage. Les habitants de la lisière nous demandent parfois s’il faut « traiter la limite ». La réponse est non. Une barrière d’insecticide au fond du terrain ne protégerait pas la cuisine. La seule frontière qui fonctionne est celle de vos murs, de vos seuils et de vos gaines.',
        photo: photoVille('santeny', 'foret-de-notre-dame-mare.jpg', 'Une mare dans la forêt de Notre-Dame, qui borde Santeny', 'Une **mare de la forêt de Notre-Dame** : ici, rien à traiter ; la limite utile passe par les murs de la maison.', 'Thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_de_Notre-Dame_-_une_mare_-_001.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À Santeny, quatre fourmis possibles et un seul bon traitement pour chacune',
    intro: 'Ne vous fiez pas au nombre : dix grosses fourmis dans un grenier inquiètent davantage que deux cents petites sur une marche. Ce qui compte, c’est l’identité. La voici, espèce par espèce, avec le lieu où nous les cherchons dans un village comme le vôtre.',
    items: [
      {
        nom: 'La noire des jardins (Lasius niger)',
        texte: 'La plus familière. Longue de **3 à 5 mm**, brune presque noire, elle sort du gazon, d’un muret ou de sous une marche. Une société établie réunit **5 000 à 15 000** ouvrières au gré des saisons, dirigées par une reine qui tient **vingt ans** et davantage. À Santeny, elle a tout l’espace voulu dehors ; elle n’entre que pour le sucre, et le chemin qu’elle a tracé une fois est repris le lendemain.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Santeny, elle vit dans l’herbe et ne vient chez vous que pour les courses.' },
      },
      {
        nom: 'La pharaon (Monomorium pharaonis)',
        texte: 'La plus trompeuse. **1,5 à 2,5 mm**, la teinte d’une paille délavée, elle passe pour un grain de sable. Elle a besoin de chaleur en toute saison et se cantonne aux **bâtiments chauffés** (immeubles, hôpitaux, résidences). Le risque est donc faible dans une maison de village, plus sérieux dans un appartement ou un établissement collectif. Un doute en plein mois de décembre mérite une photo immédiate, et surtout pas de bombe.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : peu probable dans une maison de Santeny, à vérifier dans un logement collectif chauffé.' },
      },
      {
        nom: 'La charpentière (Camponotus ligniperda)',
        texte: 'La plus parlante. Une ouvrière de **7 à 15 mm**, une reine d’environ **19 mm**, et un message toujours identique : un bois a pris l’eau. Grange, colombage, auvent, volet, chevron près d’une cheminée, elle aménage ce qui est **humide ou abîmé** et jette ses copeaux dehors. De **mai à juin**, parfois en août, ses ailés s’envolent. En forêt, elle est à sa place ; sous votre toit, elle vous rend service en montrant la fuite.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une grange ou un auvent de Santeny, suivez-la, elle connaît l’endroit où l’eau s’infiltre.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'La plus discrète. **Brun foncé**, petite, elle s’occupe des **pelouses**, des **pavés** et des **dalles**. Vous ne verrez d’elle qu’un anneau de sable autour d’un trou. Laissez-la faire dans l’allée. À l’intérieur, elle signale un seuil fendu, que l’on traite puis que l’on répare.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : un anneau de sable sur un vieux pavage du village, et rien à corriger tant que la porte est étanche.' },
      },
    ],
  },
  local: {
    titre: 'La vie des fourmis à Santeny, entre vigne disparue, roses et maisons fermées',
    paras: [
      'Après le recul de la vigne, le village s’est tourné vers la **culture de la rose**. Si votre jardin en garde quelques pieds, le rosier amène sa petite ménagerie : des pucerons, et des fourmis qui recherchent leur miellat sucré. Voir une ouvrière monter sur une tige n’a donc rien d’anormal. Elle ne mange pas la fleur. Un rosier grimpant palissé contre la maison mérite seulement d’être décollé des fenêtres.',
      'Le climat est dit **océanique altéré** par Météo-France, avec des pluies modestes au printemps et un hiver froid. Un printemps sec pousse les gens à arroser, et une terrasse arrosée chaque soir garde son lit de sable frais. Dirigez le jet vers le pied des plantes et non vers la dalle : la maison y gagne, la facture d’eau aussi.',
      'Une maison de campagne que l’on ferme l’été, un logement entre deux occupants, une remise où l’on ne va plus : dans ces lieux calmes, une colonie a tout son temps. À la réouverture, faites le tour avant de remplir les placards. Une file sur l’évier sec, des ailes au bord d’une vitre, une poussière claire sous une poutre donnent trois réponses différentes, et nos [explications sur les fourmis volantes](/blog/fourmis-volantes-maison) vous aideront à lire la deuxième.',
      'Le patrimoine du village, du **lavoir** de 1881 au vieux portail de **Montanglos**, rappelle que le bois et la pierre durent des siècles lorsqu’ils sont entretenus. L’université du Kentucky le dit autrement : la charpentière recherche les pièces mouillées ou altérées. Un portail peint, une toiture suivie et un pied de poteau au sec protègent mieux une demeure ancienne qu’un traitement répété chaque printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Santeny (94440) : comment nous séparons le jardin de la maison',
    etapes: [
      { t: 'Reconnaître à distance', x: 'Le village est étendu, autant venir avec le bon matériel. Une image rapprochée, un mot sur le lieu (cuisine, grenier, dépendance) et nous préparons la visite. Vous recevez en retour un ordre de prix : **dès 120 € TTC** s’il s’agit d’un appartement, un devis gratuit pour une maison ou une grange ([voir comment nos prix sont établis](/tarifs/fourmis)).' },
      { t: 'Tracer la frontière', x: 'Sur place, nous dessinons le tour de la maison et marquons chaque passage : seuil, soupirail, gaine de la pompe à chaleur, tuyau du robinet extérieur, bas de volet. La file en utilise un, rarement deux. Les autres seront à surveiller, mais n’ont pas besoin de traitement.' },
      { t: 'Confier l’appât à la file', x: 'Au passage actif, le technicien dépose du **gel appât professionnel**, dont la composition convient à l’espèce présente. Les ouvrières le prennent pour une provision et la distribuent à toute la maisonnée, reine incluse, jusqu’à l’élimination de la colonie. Dans une poutre ou sous une marche, un nid visible est traité en direct ; ce geste demande le **Certibiocide**, que nos techniciens possèdent.' },
      { t: 'Refermer et vérifier', x: 'Une fois le va-et-vient terminé, le passage est condamné. En général, **48 h** suffisent à sentir la différence, et quelques semaines sont parfois nécessaires pour la colonie entière. Nous contrôlons, nous complétons si besoin. Vous gardez une **garantie d’un an** et une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Santeny (94440) : cinq situations types au village',
    cas: [
      { t: 'La grange transformée en pièce à vivre', x: 'Grandes baies, poutres d’origine, sol neuf. Au printemps, de la sciure se dépose sur le canapé. L’ancienne poutre reçoit une goutte à chaque averse, par le raccord d’une fenêtre de toit. Nid traité dans la poutre, couvreur prévenu par vos soins, puis contrôle quand le bois a séché.' },
      { t: 'La cuisine d’été sous l’auvent', x: 'Évier extérieur, poubelle, plancha : les fourmis noires ont élu ce comptoir. Dehors, nous évitons l’insecticide de surface. La poubelle est fermée, le plan est rincé, et un appât en boîtier est fixé là où la file quitte l’herbe.' },
      { t: 'La maison rouverte après des mois', x: 'Une vanne a goutté tout l’hiver derrière le ballon d’eau chaude. Le bas de la cloison est gonflé, et de grosses fourmis en sortent. Il faut d’abord couper l’eau, ensuite ouvrir. Le nid est traité à découvert et la cloison refaite sans précipitation.' },
      { t: 'La véranda aux rosiers', x: 'Un rosier a glissé une branche sous le chéneau, et les ouvrières l’utilisent comme passerelle. Après la taille, la file s’éteint presque seule. Deux points de gel règlent le reste, sans toucher aux fleurs ni aux abeilles qui les visitent.' },
      { t: 'L’appartement et ses fourmis d’hiver', x: 'Dans un petit collectif, un locataire en voit en janvier, le long du radiateur. Trop claires pour des fourmis de jardin. Le traitement au gel débute dans la salle d’eau, le gestionnaire reçoit notre note, et les logements de la même colonne sont examinés dans la foulée.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Santeny : qui prend en charge le traitement d’une maison ou d’un logement loué ?',
    paras: [
      'Les trois quarts des habitants sont chez eux, et la réponse est alors immédiate : le propriétaire paie, et choisit. Nous séparons sur le devis ce qui est nécessaire (l’accès actif, le nid dans un bois) de ce qui peut attendre (une remise, un bout de terrasse). Personne ne vous poussera à traiter un champ.',
      'Pour une location, la loi du 6 juillet 1989 fixe le principe à l’article 6 : le bailleur livre un logement **décent**. Service-public.fr mentionne l’absence de nuisibles et de parasites parmi les conditions. Une maison restée vide, une poutre infiltrée, un seuil cassé relèvent de lui. Une fois installé, le **locataire** entretient, range, taille ce que le bail lui confie, et prévient vite : un défaut signalé tard devient une dispute.',
      'Dans un collectif, ce sont les murs communs qui décident. Colonie dans la gaine, dans le hall ou dans plusieurs logements : au **syndic** ou au **bailleur** d’agir, avec une dépense qui peut rejoindre les charges récupérables pour les parties communes. Notre compte rendu précise le lieu du nid, argument plus solide qu’une longue lettre. Pour aller plus loin : [qui doit payer quand un logement a des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Faites-vous le déplacement jusqu’à Santeny pour de simples fourmis ?', a: 'Oui, tous les jours. Une photo préalable évite un trajet inutile : si vos fourmis n’ont rien à faire dans une maison mais tout à faire dans votre pelouse, nous vous le dirons par message.' },
    { q: 'Quel est le prix pour une maison de Santeny avec dépendance ?', a: 'Il est établi sur devis gratuit, en distinguant la maison de la dépendance. Le repère à connaître est celui de l’appartement, **à partir de 120 € TTC**. La page [prix du traitement contre les fourmis](/tarifs/fourmis) donne les critères retenus.' },
    { q: 'Mon terrain fait des centaines de mètres carrés : allez-vous tout traiter ?', a: 'Non, ce serait inutile. Au jardin, l’université du Kentucky juge les fourmis utiles tant qu’elles n’entrent pas et ne dégradent rien. Nous travaillons sur une bande étroite, au ras de la maison.' },
    { q: 'Il y a des fourmis sur mes rosiers : que cherchent-elles ?', a: 'Le miellat des pucerons, un liquide sucré. Un jet d’eau sur les pucerons les prive de dessert. Tant que le rosier ne touche ni mur ni fenêtre, votre cuisine n’est pas concernée.' },
    { q: 'Une poutre de ma grange laisse tomber de la poussière : fourmis ou autre chose ?', a: 'De la sciure en copeaux, mêlée de débris, avec de grosses fourmis à proximité, oriente vers la charpentière. Une poudre très fine sous de petits trous ronds évoque plutôt un insecte du bois. [Comparez avec notre outil](/identifier-nuisible), puis envoyez une image.' },
    { q: 'Ma maison borde le Réveillon : comment protéger la remise en bois ?', a: 'Décollez-la du sol, aérez-la des deux côtés et gardez un espace entre les planches et le mur. Une pièce de bois qui sèche entre deux pluies n’intéresse pas la charpentière. Contrôlez les angles bas une fois par an, en avril.' },
    { q: 'Les bûches rapportées de la forêt peuvent-elles contenir des fourmis ?', a: 'Oui, surtout si elles sont restées au sol. Secouez-les, fendez-les dehors et laissez-les sécher sur des palettes, loin de la façade. N’en rentrez que la quantité d’une soirée. Une fourmi tombée d’une bûche ne fonde pas de nid dans votre salon.' },
    { q: 'Je rouvre une maison restée vide à Santeny : que contrôler ?', a: 'Dans l’ordre : les arrivées d’eau, les bois bas, les rebords de fenêtres et l’arrière du chauffe-eau. Des ailes tombées au pied d’une vitre signalent un envol passé. Ne nettoyez pas tout de suite, photographiez d’abord.' },
    { q: 'La cour pavée devant chez moi est trouée de petits nids : dois-je la refaire ?', a: 'Pas en entier, et sans traitement de la cour. Regarnissez les joints les plus proches de la porte avec un sable stabilisé, et laissez le reste. Une fourmi des gazons qui ne trouve plus de fente au seuil retourne à ses pavés.' },
    { q: 'Avez-vous un traitement adapté à une maison avec des poules ou des chevaux ?', a: 'Oui : le gel se pose dedans ou dans un boîtier fixé, jamais au sol d’un enclos. Indiquez-nous les animaux présents et l’endroit où sont rangés leurs aliments. Un silo ou un seau fermé fait déjà partir une bonne partie des visiteuses.' },
    { q: 'Puis-je vous appeler pour un appartement loué dans le village ?', a: 'Bien entendu, locataire ou propriétaire. Demandez en même temps au gestionnaire si d’autres logements sont touchés. Avec une fourmi jaune pâle, traiter une seule porte ne sert qu’à gagner du temps.' },
    { q: 'Les écoles des 40-Arpents et le collège peuvent-ils être traités pendant les vacances ?', a: 'C’est même la meilleure période. Les locaux sont calmes, la file n’est pas dérangée et l’appât travaille en paix. La direction reçoit un plan des emplacements avant la rentrée.' },
    { q: 'Une urgence le soir, est-ce possible aussi loin de Paris ?', a: 'Santeny reste dans notre secteur habituel, soirées et week-ends compris. Au **07 68 07 72 19**, décrivez la pièce touchée et les personnes présentes ; nous vous proposons le premier créneau libre.' },
    { q: 'Pourquoi ma bombe a-t-elle fonctionné trois jours seulement ?', a: 'Elle a tué les ouvrières de sortie. Les autres, avec la reine, étaient au nid. L’université de Californie explique que ces pulvérisations n’atteignent pas la colonie. Quand le nid est intact, une nouvelle équipe prend la relève.' },
    { q: 'Quand vais-je constater un résultat ?', a: 'En général en **48 h**. Ensuite, la courbe descend : fort recul entre le cinquième et le dixième jour, selon l’université de Californie, puis extinction progressive sur quelques semaines si le nid est important.' },
    { q: 'Dois-je ranger la maison avant votre venue ?', a: 'Le strict nécessaire : une cuisine sans nourriture ouverte et un accès au bas des murs. Laissez la file circuler. Une maison lessivée le matin même nous prive de notre meilleure piste.' },
    { q: 'Le traitement peut-il nuire à mes abeilles ou à mon potager ?', a: 'Nous n’arrosons ni fleurs, ni légumes, ni pelouse. L’appât est enfermé dans une fente ou un boîtier, à l’endroit où passent les fourmis. Signalez vos ruches lors de l’appel pour que le technicien en tienne compte.' },
    { q: 'Si l’hiver est rude, les fourmis ne vont-elles pas mourir toutes seules ?', a: 'Dehors, elles se mettent au repos et repartent au printemps, reine comprise. Dedans, le chauffage leur épargne même cette pause. Attendre le gel de janvier n’a jamais vidé une fourmilière installée sous une dalle.' },
    { q: 'Quels villages et villes autour de Santeny desservez-vous ?', a: 'Les communes qui la touchent ont chacune leur page : [Marolles-en-Brie](/fourmis/marolles-en-brie), [Villecresnes](/fourmis/villecresnes), [Mandres-les-Roses](/fourmis/mandres-les-roses), [La Queue-en-Brie](/fourmis/la-queue-en-brie) et [Sucy-en-Brie](/fourmis/sucy-en-brie). Pour la méthode en détail, consultez [notre service contre les fourmis](/services/fourmis).' },
    { q: 'Comment obtenir un devis sans attendre une visite ?', a: 'Par WhatsApp, au **07 68 07 72 19** : la fourmi, la file, la façade. Trois photos permettent en général de chiffrer le traitement. Vous recevez le document, vous réfléchissez, et vous nous répondez quand vous le souhaitez.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SA,
    WIKI_FN,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Santeny (94440) : la méthode du village en 7 lignes',
      points: [
        'Un nid **dans l’herbe** ne se traite pas, une file **dans la cuisine** oui.',
        'Le bon indice n’est pas le nombre de fourmis, c’est leur **taille**.',
        'Une **sciure** sous une poutre se signale sans attendre.',
        'Un **aérosol** n’offre qu’un répit, un appât vise la colonie.',
        'Le **passage actif** est traité d’abord, refermé ensuite.',
        'Un appartement se traite **dès 120 € TTC**, une maison sur devis gratuit ([les critères de prix](/tarifs/fourmis)).',
        'La **garantie** dure un an ; la ligne 07 68 07 72 19 répond 7j/7.',
      ],
    },
    barometre: 'Les données sur Santeny viennent du découpage administratif et de Wikipédia, celles sur les fourmis d’articles spécialisés et de fiches universitaires, toutes consultables ci-dessous. Les portraits agrandis des quatre espèces sont sur [la page fourmis](/fourmis).',
    interventionNote: 'Curieux de savoir ce qui change d’une espèce à l’autre ? [Le détail de notre service fourmis](/services/fourmis) l’explique. Et si la bestiole vous laisse perplexe, commencez par [mettre un nom dessus](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-fourmis à Santeny : dedans, au seuil, dehors',
      intro: 'Trois zones, trois règles. Tout le reste en découle, qu’il s’agisse d’une maison du bourg ou d’une ferme isolée.',
      items: [
        { t: 'Dedans : l’appât seul', x: 'Pas de brouillard ni de surface traitée dans les pièces où l’on vit. Le gel, choisi pour l’espèce, se loge dans une fente de plinthe ou au dos d’un meuble bas.' },
        { t: 'Au seuil : l’appât puis le joint', x: 'C’est la zone décisive. L’université du Kentucky recommande de boucher seuils, fenêtres et passages de tuyaux ; nous le faisons dès que la file s’arrête.' },
        { t: 'Dehors : le sécateur et la cale', x: 'On écarte la végétation et le paillage des murs, comme le conseille l’université de Californie, et l’on isole les bois du sol. Aucun produit sur l’herbe.' },
        { t: 'Dans le bois : le nid, directement', x: 'Exception à la règle. Lorsque la charpentière habite une poutre ou un poteau, un technicien **Certibiocide** traite ses galeries, après avoir cherché d’où vient l’eau.' },
        { t: 'Nulle part : le fumigène', x: 'Son nuage n’atteint pas les insectes cachés, d’après l’université du Kentucky. Dans une grange, il se disperse ; dans une cuisine, il salit.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation pour Santeny : ce que vous pouvez en attendre',
      items: [
        { t: 'Du bon sens', x: 'Un village vert abrite des fourmis : nous ne prétendons pas le contraire.' },
        { t: 'De la précision', x: 'Un accès, une espèce, un appât. Le reste du terrain est laissé tranquille.' },
        { t: 'De la clarté', x: 'Le nécessaire et le facultatif figurent sur deux lignes distinctes du devis.' },
        { t: 'De la compétence', x: 'Certibiocide pour les techniciens, produits réservés aux professionnels, petites doses.' },
        { t: 'De la réserve', x: 'Dans un village, tout se remarque : le véhicule peut être banalisé à votre demande.' },
        { t: 'De la constance', x: 'Une garantie d’un an, et le même numéro au bout du fil.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Santeny : observer plutôt qu’agir',
      faire: [
        'Dessiner un **plan rapide** de la maison avec la file.',
        'Fermer l’**arrivée d’eau** en cas de fuite près d’un bois.',
        'Placer **miel, fruits et graines** sous cloche ou en bocal.',
        'Ouvrir la **grange ou la remise** à visiter.',
        'Garder les **ailes ou la sciure** dans une enveloppe.',
      ],
      eviter: [
        'Verser de l’**essence** ou un produit de jardin dans un nid.',
        'Passer le **nettoyeur haute pression** sur les pavés du seuil.',
        'Démonter la **cloison** ou la poutre sans nous.',
        'Suspendre un **insecticide en plaquette** dans la cuisine.',
        'Mastiquer le **passage** alors que la file circule.',
      ],
      note: 'Besoin de reprendre la main sur le plan de travail dès ce soir ? Suivez [nos gestes simples contre les fourmis en cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Une maison de bourg, une grange aménagée et un appartement ne coûtent pas la même chose à traiter. À Santeny, notre devis tient compte de l’espèce, du nombre de passages actifs, de la hauteur des bois à atteindre et des dépendances que vous souhaitez inclure.',
    garantie: {
      titre: 'Un an de garantie anti-fourmis à Santeny : la maison est couverte, la prairie non',
      paras: [
        'Nous garantissons ce que nous avons traité : un accès, une pièce, une poutre, pour une espèce donnée. Si elle revient dans les douze mois, le technicien reprend son plan, cherche ce qui a bougé et complète le traitement. Une tempête, un arbre abattu ou des travaux suffisent parfois à ouvrir un nouveau chemin.',
        'En échange, trois demandes simples. Laissez le gel en place. N’employez pas d’insecticide dans la même pièce. Réparez la fuite ou le bois que nous avons signalés, faute de quoi la charpentière retrouverait son logis tel qu’elle l’a laissé.',
      ],
    },
    pros: {
      titre: 'Écoles, fermes, commerces et bailleurs de Santeny face aux fourmis',
      intro: 'Dans une petite commune, un même local sert parfois à plusieurs usages. Nous demandons donc qui l’occupe, et quand.',
      items: [
        { t: 'Enseignement', x: 'Maternelle, élémentaire ou collège : traitement pendant les congés, consignes affichées pour l’équipe d’entretien.' },
        { t: 'Activités agricoles et équestres', x: 'Logement, bureau et vestiaire seulement, appâts en boîtier fixé, animaux tenus à l’écart.' },
        { t: 'Bailleurs', x: 'Contrôle entre deux locataires, attestation à joindre au dossier d’entrée dans les lieux.' },
        { t: 'Commerces alimentaires', x: 'Passage de notre exterminateur en dehors de l’ouverture, puis compte rendu utile au titre du règlement (CE) 852/2004.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Santeny : cinq gestes de propriétaire averti',
      items: [
        { t: 'Lever les yeux', x: 'Après un coup de vent, une tuile déplacée se voit depuis la rue. Remise en place, elle sauve un chevron.' },
        { t: 'Baisser les yeux', x: 'Au printemps, un anneau de sable contre le seuil annonce la file avant qu’elle n’entre.' },
        { t: 'Arroser juste', x: 'Le pied des plantes, pas la terrasse ni le bas du mur.' },
        { t: 'Aérer', x: 'Remises, granges et vides sanitaires : un courant d’air vaut toutes les poudres.' },
        { t: 'Visiter', x: 'Une pièce fermée se rouvre une fois par mois. Les fuites aiment les maisons où personne ne passe.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Santeny (94440) : quand appeler sans délai',
      paras: [
        'Trois signes doivent vous faire décrocher : une file qui atteint un lit, des ailés qui sortent d’un mur, une boiserie porteuse qui s’effrite. Dans ces trois cas, l’**urgence** est réelle, et votre demande passe avant un traitement de confort, un dimanche comme un mardi.',
        'Composez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp. Un **exterminateur** part de Saint-Maurice avec le gel, le matériel pour le bois et celui pour les joints ; vous n’aurez pas à organiser un second rendez-vous pour commencer.',
      ],
    },
    mairieNote: 'Fourmis dans une école ou un local communal de Santeny : la mairie est la bonne porte. Pour un logement loué, écrivez au bailleur avant elle ; elle peut être alertée ensuite si l’état des lieux menace la santé des occupants.',
  },
}

export default fiche
