// Cafards à Viry-Châtillon (91170) : page écrite le 23/12/2026 pour la ville. Fil conducteur : les faux coupables (ce que l’on accuse, ce que l’on vérifie).
// Faits : geo.api.gouv.fr (91687), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/viry-chatillon.txt).
// Écartés par prudence : marché public de lutte contre les nuisibles (bâtiments communaux seulement), entreprise de sport automobile (société), population de la Grande Borne (chiffre absent), crues.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91687', 'Viry-Châtillon')
const INSEE = { label: 'Insee, dossier complet, Viry-Châtillon (91687) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91687' }
const WIKI_VIRY = wiki('Viry-Châtillon', 'cinq quartiers, Orge et Morte Rivière, lac, Port-Aviation, grands ensembles')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'C’est la faute du lac. Des poubelles. Du nouveau voisin. À Viry-Châtillon, chaque cafard a son coupable tout trouvé, et c’est rarement le bon. Avant de traiter, nous comparons les soupçons avec les traces : un étui dans une charnière en dit plus que toutes les rumeurs de la cage d’escalier.',
  societe: {
    titre: 'Société de désinsectisation à Viry-Châtillon (91170) : vérifier les traces avant d’accuser quelqu’un des cafards',
    paras: [
      'Accuser à tort coûte cher. On se fâche avec un voisin, on repeint une cuisine, on change de poubelle, et les insectes restent. Notre **société de désinsectisation** suit une règle simple : pas de responsable désigné sans preuve matérielle. Une déjection, une mue, un étui, une capture dans un piège. Quand ces indices convergent vers un même endroit, nous y concentrons le traitement des cafards. Quand ils manquent, nous le reconnaissons et nous cherchons ailleurs.',
      'Un suspect discret passe pourtant sous les radars : le logement sans occupant. L’Insee en compte **1 676** à Viry-Châtillon en 2023, contre 951 en 2012. Un appartement vide n’est pas un appartement infesté, et ce chiffre ne mesure aucun insecte. Il signifie seulement qu’il existe des cuisines où personne n’allume la lumière. Si la vôtre en touche une, demandez à celui qui la gère d’y laisser entrer un technicien avec deux pièges.',
      'Nous venons de **Saint-Maurice**, sept jours sur sept, en journée comme en soirée, et le tarif ne varie pas. Pour d’autres visiteurs, suivez ces liens : [punaises de lit à Viry-Châtillon](/punaises-de-lit/viry-chatillon), [souris à Viry-Châtillon](/souris/viry-chatillon), [fourmis à Viry-Châtillon](/fourmis/viry-chatillon) et [nid de frelons à Viry-Châtillon](/destruction-nid-frelon/viry-chatillon).',
    ],
  },
  chiffres: [
    { valeur: '1 676', texte: 'logements vacants à Viry-Châtillon, sur un total de 15 053. Vacant ne veut pas dire infesté : c’est une porte de plus à faire ouvrir quand les pièges désignent ce côté du mur.', source: INSEE },
    { valeur: '37,1 %', texte: 'des ménages se composent d’une seule personne (4 897). Sans second témoin, une photo datée devient la meilleure alliée de votre récit.', source: INSEE },
    { valeur: '6 mm', texte: 'environ : la longueur d’un étui à œufs de blatte germanique. La pièce à conviction la plus petite est aussi la plus parlante.', source: WIKI_GERMANIQUE },
    { valeur: '18 à 29 mm', texte: 'pour une blatte orientale adulte. Sa taille impressionne, mais sa présence dans une cave n’accuse pas votre cuisine.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Cinq quartiers de Viry-Châtillon, cinq faux coupables : qui héberge vraiment les cafards ?',
    intro: 'La commune se divise en cinq quartiers, du fleuve au plateau. Dans chacun, une explication revient facilement dans la conversation. Voici ce que l’on peut être tenté d’accuser, puis ce que nous allons regarder à la place.',
    zones: [
      {
        nom: 'Le centre-ville : on accuse la vieille pierre',
        texte: 'Entre le lac et la **Morte Rivière d’Orge**, le centre garde l’église Saint-Denis et un lavoir alimenté par une source. De là à croire que les murs anciens produisent des cafards, il n’y a qu’un pas. Les chiffres calment le jeu : **157 résidences principales** seulement datent d’avant 1919 dans toute la commune. Nous regardons plutôt l’évier, l’arrière des appareils et, dans un immeuble avec commerce, le trajet des tuyaux entre la boutique et les logements.',
        photo: photoVille('viry-chatillon', 'lavoir.jpg', 'Le lavoir de la source Saint-Denis à Viry-Châtillon', 'Le **lavoir de la source Saint-Denis** : l’ancienneté d’un quartier n’est pas une preuve, une trace sous l’évier en est une.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Viry-Chatillon_IMG_5526.jpg'),
      },
      {
        nom: 'Le Plateau : on accuse la taille des immeubles',
        texte: 'Au sud-ouest, le **Plateau** comprend une petite partie de la Grande Borne, dont le reste se trouve à Grigny. Un grand ensemble n’est pas coupable d’être grand. Ce qui compte, c’est le nombre de cuisines réunies par un même passage de tuyaux, et la rapidité des signalements. Nous demandons une chose précise aux habitants : le numéro d’étage et le côté de la cuisine. Avec cinq réponses, un plan se dessine et le bailleur sait où envoyer le technicien.',
        photo: photoVille('viry-chatillon', 'moulin-2023.jpg', 'Le moulin à vent de Viry-Châtillon entouré d’arbustes', 'Le **moulin**, tout en haut de la ville : sur le Plateau, l’étage et le côté de la cuisine renseignent plus que la hauteur du bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Mathurins_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Les Coteaux de l’Orge : on accuse le chantier',
        texte: 'Barres et tours se mêlent aux **Coteaux de l’Orge**, ensemble bâti dans les années 1960 et concerné par des travaux de réhabilitation, selon Wikipédia. Le bruit commence, un cafard sort, le lien paraît évident. Il est parfois réel : un coffrage ouvert dérange une colonie qui s’y trouvait déjà. Le chantier révèle alors, il ne crée pas. Nous comparons la date des travaux avec vos premières observations, puis nous contrôlons les ouvertures restées sans rebouchage.',
        photo: photoVille('viry-chatillon', 'aqueduc-5.jpg', 'Tour de pierre de l’aqueduc de la Vanne au milieu d’une pelouse, avec une rangée d’arbres, à Viry-Châtillon', 'L’**aqueduc de la Vanne** traverse la commune : aux Coteaux de l’Orge, on compare la date des travaux et celle du premier insecte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aqueduc_Vanne_-_Viry-Ch%C3%A2tillon_(FR91)_-_2024-04-20_-_5.jpg'),
      },
      {
        nom: 'Port-Aviation : on accuse le jardin',
        texte: 'Sur l’emplacement de l’aérodrome de 1909, loti entre les deux guerres, s’étend aujourd’hui un vaste quartier **pavillonnaire**. Quand un insecte traverse le salon en juin, on montre la pelouse du doigt. Or la blatte des cuisines ne vient pas de la haie. Nous demandons une photo, car un carabe ou une blatte de plein air se reconnaît vite. S’il s’agit bien d’une espèce domestique, nous examinons les apports récents, puis la buanderie et le garage.',
        photo: photoVille('viry-chatillon', 'allee-lilas.jpg', 'Petite rue en courbe bordée d’une haie de thuyas et de pavillons aux toits de tuiles, à Viry-Châtillon', 'Une **rue pavillonnaire de Viry-Châtillon** : la haie abrite des insectes, mais pas ceux qui vivent dans un lave-vaisselle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Lilas_-_Viry-Ch%C3%A2tillon_(FR91)_-_2024-04-20_-_1.jpg'),
      },
      {
        nom: 'Châtillon : on accuse la Seine',
        texte: 'Tout au nord, l’ancien village de **Châtillon** réunit pavillons, résidences en bord de fleuve et centres commerciaux le long de la nationale 7. L’eau fait une coupable idéale. Rien n’indique pourtant que des blattes de cuisine sortent des berges. Dans une résidence, nous partons du logement signalé et de ses voisins de tuyau. Dans un commerce, nous partons du quai de livraison, où les cartons changent de main plusieurs fois par semaine.',
        photo: photoVille('viry-chatillon', 'seine.jpg', 'La Seine au niveau du port de Viry-Châtillon', 'La **Seine au niveau du port** : pour un commerce de Châtillon, le quai de livraison est une meilleure piste que la berge.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Viry-Chatillon_Seine.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Cafards à Viry-Châtillon : quatre pièces à conviction et ce qu’elles prouvent vraiment',
    intro: 'Une trace se lit avec prudence. Elle peut confirmer une espèce, un lieu, une reproduction, rarement tout à la fois. Pour chaque indice, voici ce que l’on a le droit de conclure et ce qui serait aller trop loin.',
    items: [
      {
        nom: 'L’adulte brun : il désigne une pièce chaude',
        texte: 'Longueur **13 à 16 mm**, livrée fauve, deux bandes sombres derrière la tête. La **blatte germanique** vit à l’intérieur, entre cuisine, salle de bains et appareils électriques. Conclusion permise : un refuge existe probablement à proximité si vous en voyez plusieurs. Conclusion hâtive : elle vient de chez le voisin. Pour le savoir, il faut des pièges des deux côtés du mur.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** prouve une présence à l’intérieur, pas l’identité de celui qui l’a apportée.' },
      },
      {
        nom: 'La grande noire : elle désigne une évacuation',
        texte: 'Brillante, sombre, lente, incapable de voler, la **blatte orientale** habite caves, égouts et canalisations. Conclusion permise : une bonde, un regard ou un sous-sol mérite une inspection. Conclusion hâtive : toute la maison est envahie. Ses étuis, de **12 à 18 œufs**, se cherchent au ras du sol, près de quelque chose à manger, derrière une machine ou un sac.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : un indice qui pointe vers le bas du bâtiment, sans condamner la cuisine.' },
      },
      {
        nom: 'L’étui : il prouve une ponte',
        texte: 'Une petite valise brune, nervurée, longue d’environ **6 mm**. Celui de la germanique peut contenir **jusqu’à 50 œufs**. Conclusion permise : au moins une femelle est passée par là. Conclusion hâtive : les œufs vont éclore cette nuit, car l’étui est peut-être déjà vide. Conservez-le dans une boîte d’allumettes et montrez-le-nous.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** portée par sa mère : la preuve d’une ponte, à photographier avant de la déplacer.' },
      },
      {
        nom: 'La jeune blatte : elle prouve une naissance',
        texte: 'Trois millimètres, un corps foncé, pas d’ailes, des antennes toujours en mouvement. Conclusion permise : une éclosion a eu lieu récemment, et pas à l’autre bout de l’immeuble. Conclusion hâtive : c’est une autre espèce, plus petite. Non, elle grandira. Notre comparatif des [bébés cafards](/blog/bebe-cafard-reconnaitre) aide à éviter cette erreur.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : le témoin d’une éclosion proche, pas une espèce miniature.' },
      },
    ],
  },
  local: {
    titre: 'Quatre idées toutes faites sur les cafards, relues avec les chiffres de Viry-Châtillon',
    paras: [
      '**Première idée : il y en a parce que c’est sale.** Une cuisine impeccable peut en avoir, une cuisine en désordre peut ne pas en avoir. La nourriture accessible aide une colonie à grossir, elle ne la fait pas apparaître. Il lui faut un transport : un meuble, un appareil, un sac, un passage dans le mur. Dire cela à voix haute change l’ambiance d’un immeuble. Les gens signalent plus tôt lorsqu’ils n’ont pas peur d’être jugés.',
      '**Deuxième idée : c’est un problème de vieux bâtiments.** À Viry, **4 693 résidences principales** datent de 1946 à 1970 et **4 375** de 1971 à 1990, soit 36,0 % et 33,5 % du parc construit avant 2021 (Insee). L’avant-1919 pèse 1,2 %. Un logement castelvirois a donc de fortes chances de dater du siècle dernier. L’âge n’est de toute façon qu’un renseignement pratique : il nous dit quelles trappes demander, jamais si l’on trouvera des blattes.',
      '**Troisième idée : les nouveaux arrivants les ont apportés.** **1 217 ménages** occupent leur logement depuis moins de deux ans. Un déménagement peut transporter des insectes, c’est vrai. Il peut aussi réveiller ceux qui attendaient dans une cuisine restée vide. Dans les deux cas, l’accusation n’aide personne. Une inspection de l’appartement et de ses murs communs, dans la semaine qui suit l’arrivée, coûte moins de temps qu’une querelle de palier.',
      '**Quatrième idée : je vis seul, je m’en serais aperçu.** Pas nécessairement. Les blattes sortent la nuit et une seule personne voit une seule pièce à la fois. Avec **4 897 ménages d’une personne**, la situation est courante à Viry. Un piège sous l’évier fait office de colocataire attentif. Relevez-le chaque dimanche : s’il est vide pendant un mois, votre intuition avait raison ; sinon, vous aurez gagné du temps.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Viry-Châtillon (91170) : du soupçon à la preuve, puis de la preuve au gel',
    etapes: [
      { t: 'Recueillir votre version', x: 'Vous racontez, nous écoutons, y compris les hypothèses sur le voisin. Une photo et le nombre de pièces permettent d’annoncer un prix : **dès 120 € TTC pour un T1 ou un T2**. Un pavillon, un grand logement ou un établissement reçoit un devis gratuit ([barème complet](/tarifs/cafards)).' },
      { t: 'Relever les indices', x: 'Lampe, miroir, pièges, tournevis pour la plinthe si vous êtes d’accord. Le technicien classe ce qu’il trouve : sûr, probable, à confirmer. Il vous montre les traces au lieu de les décrire. À ce stade, il peut arriver que le premier suspect soit innocenté.' },
      { t: 'Traiter ce qui est confirmé', x: 'Le **gel appât** se place au bord des refuges avérés. La **vapeur sèche** nettoie joints et rainures infestés. Une pulvérisation d’**insecticide professionnel** s’ajoute dans les vides très occupés, par un technicien **Certibiocide**. Les zones simplement douteuses reçoivent un piège.' },
      { t: 'Rendre les conclusions', x: 'Selon le devis, un contrôle vérifie que les points confirmés sont éteints et que les points douteux le sont restés. Nous indiquons les passages à fermer et nous signons l’attestation. La **garantie d’un an** commence.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Viry-Châtillon (91170) : cinq exemples inventés où le premier suspect n’y était pour rien',
    cas: [
      { t: 'Exemple : le voisin du dessus, innocent', x: 'Des blattes tombent, croit-on, du plafond de la cuisine. Les pièges posés à l’étage restent vides. Le refuge se trouve dans la hotte, dont le conduit garde la graisse et la chaleur. Le traitement concerne un seul appartement et le voisin reçoit des excuses avec un café.' },
      { t: 'Exemple : la poubelle du palier, innocente', x: 'Un locataire descend ses sacs deux fois par jour et voit toujours des insectes. La poubelle est propre. Le micro-ondes, acheté d’occasion, ne l’est pas : des points noirs entourent sa grille. L’appareil part dans un sac fermé, le meuble est traité, les nouveaux pièges restent vides.' },
      { t: 'Exemple : le lac, innocent', x: 'Une famille d’un pavillon attribue ses visiteuses aux bateaux de la base nautique. La photo montre une blatte orientale, la visite révèle une bonde de garage à sec. De l’eau dans le siphon, une grille, un traitement du bas des murs. Le lac n’a jamais été au courant.' },
      { t: 'Exemple : la femme de chambre, innocente', x: 'Dans un hôtel, on reproche un nettoyage insuffisant après la plainte d’un client. Les traces se trouvent derrière un minibar, là où aucun chiffon ne passe. L’appareil est tiré, traité autour, et le contrôle du minibar entre dans la tournée mensuelle. Les équipes n’avaient rien fait de travers.' },
      { t: 'Exemple : l’ancien locataire, à moitié coupable', x: 'Le nouvel occupant découvre des étuis anciens dans un tiroir. Ils sont vides. Les insectes vivants, eux, sortent d’un trou derrière l’évier et rejoignent un logement inoccupé. Le bailleur fait ouvrir la porte, les deux cuisines sont traitées et le trou est fermé.' },
    ],
  },
  quiPaie: {
    titre: 'Payer pour des cafards à Viry-Châtillon : la loi demande des faits, pas des coupables',
    paras: [
      'Le texte de base est l’article 6 de la loi du 6 juillet 1989. Le propriétaire doit louer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Cela vaut pour les **5 985 ménages locataires** de Viry-Châtillon, qu’ils louent à un particulier ou à un organisme HLM. L’occupant, de son côté, entretient les lieux. Si le bailleur pense que l’infestation vient de là, il lui faudra des éléments, et vous aurez intérêt à en avoir aussi.',
      'Un bon dossier contient une chronologie, des photos, les courriers et un constat. Nous rédigeons ce dernier sans chercher à plaire : il dit où sont les traces et par où elles circulent. Vous l’adressez au propriétaire avec une demande écrite et datée. En cas de silence ou de refus, interrogez l’**ADIL**, puis proposez une rencontre devant un **conciliateur de justice**. Cette démarche rapproche les points de vue, elle ne remplace pas un tribunal.',
      'Pour les **6 884 ménages propriétaires**, la question porte plutôt sur la limite du lot. Un insecte dans votre cuisine relève de vous, une gaine ou une cave commune relève du **syndic**. La désinsectisation des parties communes peut ensuite être répercutée aux locataires en tant que charge récupérable, d’après service-public.fr. Les **230 ménages logés gratuitement** auront avantage à se mettre d’accord par écrit avec le propriétaire avant toute commande ([le guide complet](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Le lac de Viry-Châtillon attire-t-il les cafards dans les maisons voisines ?', a: 'Non, aucune donnée ne le montre. La blatte germanique, celle des cuisines, passe sa vie à l’intérieur. Autour de l’eau, on croise des insectes qui lui ressemblent un peu et ne s’installent pas dans les placards. Une photo tranche la question en quelques minutes. Si l’espèce est domestique, nous chercherons dans la maison.' },
    { q: 'Mon voisin de palier a des cafards : vont-ils forcément venir chez moi ?', a: 'Non, pas forcément. Le risque dépend des passages entre les deux logements et de l’ampleur de sa colonie. Posez un piège contre le mur commun et un autre près de l’arrivée d’eau. Encouragez-le à prévenir son bailleur ou à nous appeler : le traitement d’un foyer connu protège mieux tout le monde qu’un barrage à votre porte.' },
    { q: 'L’appartement d’à côté est vide depuis des mois : peut-il être la source ?', a: 'C’est une possibilité à vérifier. Une colonie peut survivre un temps dans un logement inoccupé, puis chercher de quoi manger plus loin. Vous n’avez pas le droit d’y entrer : demandez par écrit au propriétaire, au syndic ou à l’organisme gestionnaire de le faire inspecter. Joignez une photo de vos pièges côté mur commun, elle rend la demande concrète.' },
    { q: 'Quel est le coût d’une désinsectisation de cafards à Viry-Châtillon ?', a: 'Le premier palier est de **120 € TTC**, pour un logement d’une ou deux pièces. Un pavillon de Port-Aviation, un quatre-pièces ou un commerce demande un devis, toujours gratuit. Nous chiffrons le traitement d’après les zones confirmées, pas d’après vos craintes. Les explications sont sur [la page consacrée aux tarifs](/tarifs/cafards).' },
    { q: 'Les travaux des Coteaux de l’Orge ont-ils fait sortir des cafards ?', a: 'Nous ne pouvons pas l’affirmer pour un immeuble sans l’avoir visité. Ouvrir une cloison ou une gaine peut déranger une colonie déjà présente, c’est un mécanisme connu. Signalez au bailleur la date des travaux, celle de votre première blatte et les trous encore visibles. Une photo de chaque ouverture non rebouchée sera utile.' },
    { q: 'J’habite la Grande Borne, côté Viry : à qui m’adresser en premier ?', a: 'À votre bailleur, par son service de signalement, puis par écrit. Précisez bâtiment, étage, pièce et date. Le quartier s’étend sur deux communes, mais c’est votre propriétaire qui doit agir pour le logement, pas la mairie. Nous pouvons vous aider à identifier l’insecte sur photo et intervenir si le bailleur nous confie le traitement.' },
    { q: 'Les cafards d’un pavillon de Port-Aviation viennent-ils des égouts ?', a: 'Seulement dans certains cas. Une blatte orientale peut provenir d’une canalisation ou d’un regard mal fermé. Une blatte germanique, elle, est plus probablement entrée avec un objet. La couleur et la taille orientent donc la recherche dès le premier message. Consultez [cafards, siphons et canalisations](/blog/cafards-salle-de-bain-canalisations) pour contrôler vos évacuations.' },
    { q: 'Je tiens une boutique dans une zone commerciale de la nationale 7 : que contrôler chaque semaine ?', a: 'Trois endroits : le point de livraison, la réserve à cartons et la salle de pause. Ouvrez les colis alimentaires loin des étagères, sortez les emballages rapidement et regardez les pièges à jour fixe. Notez le résultat, même négatif. Si une cellule voisine a un problème, le gestionnaire du site doit en être informé.' },
    { q: 'Un client de mon hôtel dit avoir vu un cafard : comment vérifier sans l’accuser de mentir ?', a: 'Prenez son signalement au sérieux, proposez-lui une autre chambre et demandez s’il a une photo. Bloquez la pièce le temps du contrôle. Nous inspectons minibar, salle d’eau, tête de lit et passage de tuyaux. Viry-Châtillon compte **3 hôtels et 166 chambres** (Insee) : chacun gagne à disposer d’une procédure écrite pour ce moment-là.' },
    { q: 'Les cafards prouvent-ils que mon logement est mal tenu ?', a: 'Non. Leur arrivée dépend d’un transport ou d’un passage, et le ménage n’y peut pas grand-chose. L’accès à la nourriture et à l’eau joue ensuite sur la taille de la colonie. Nettoyer reste donc utile pendant le traitement, pour que l’appât soit consommé, mais personne ne doit avoir honte d’appeler.' },
    { q: 'Peut-on savoir qui a apporté les cafards dans l’immeuble ?', a: 'Rarement avec certitude. On peut situer les refuges les plus actifs et retracer une chronologie probable. On ne peut pas identifier une personne à partir d’un insecte. Nos constats décrivent des lieux et des traces, sans nommer de responsable. Pour régler un différend, ces éléments servent de base à une discussion, éventuellement devant un conciliateur.' },
    { q: 'J’ai trouvé un petit étui brun, mais aucun insecte : est-ce grave ?', a: 'C’est un indice à prendre au sérieux, sans paniquer. Il est peut-être vide et ancien. Regardez s’il est ouvert sur le côté, photographiez-le de près et posez des pièges autour. Notre guide pour [reconnaître une oothèque de cafard](/blog/oeufs-de-cafards-ootheques-reconnaitre) montre la différence avec une graine ou un débris.' },
    { q: 'La lumière allumée toute la nuit fait-elle fuir les cafards ?', a: 'Non, elle les gêne sans les éliminer. Ils restent davantage cachés ou se déplacent vers une zone sombre, et vous perdez la possibilité de les observer. Gardez vos habitudes, éteignez la cuisine, puis revenez une fois avec une lampe. L’endroit où ils se réfugient vous intéresse plus que leur disparition momentanée.' },
    { q: 'Un ultrason ou une prise anti-insectes suffit-il ?', a: 'Nous ne le recommandons pas pour une infestation. Les traitements dont l’efficacité est documentée reposent sur l’appât, complété au besoin par d’autres techniques. Un appareil branché donne surtout l’impression d’agir pendant que la colonie continue. Investissez plutôt dans des pièges collants : ils vous diront si la situation évolue.' },
    { q: 'L’acide borique ou le bicarbonate peuvent-ils régler le problème ?', a: 'Ne misez pas dessus pour une colonie installée. Une poudre mal placée est évitée par les insectes, et elle se disperse là où l’on prépare à manger. Nous avons comparé ces recettes dans [remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate). Si vous en avez déjà mis, dites-nous où avant notre visite.' },
    { q: 'Où place-t-on le gel dans une cuisine avec un enfant qui rampe ?', a: 'Dans des endroits qu’il ne peut pas atteindre : charnières hautes, arrière d’appareils, intérieur de caissons, boîtes d’appât fermées. C’est un biocide, il doit rester hors de portée. Le technicien vous montre chaque point et l’inscrit sur le document remis. Si un meuble doit être déplacé ensuite, prévenez-nous plutôt que d’essuyer.' },
    { q: 'Une personne âgée vit seule et n’ose rien dire : comment l’aider ?', a: 'Proposez un simple contrôle, sans parler d’infestation ni de propreté. Un proche peut poser deux pièges et nous envoyer les photos. Le jour de la visite, sa présence rassure et facilite le déplacement des objets. Nous expliquons chaque geste et laissons une feuille lisible, avec ce qu’il ne faut pas nettoyer et le numéro à appeler.' },
    { q: 'En urgence, puis-je pulvériser une bombe en attendant votre arrivée ?', a: 'Non, mieux vaut vous abstenir. L’aérosol tue quelques insectes visibles, éparpille les autres et peut souiller les endroits où nous mettrons l’appât. Capturez-en un sous un verre, protégez la nourriture et appelez le **07 68 07 72 19**. En cas d’**urgence** dans un commerce ou auprès d’un nourrisson, dites-le dès la première phrase.' },
    { q: 'Vers quelles communes voisines de Viry-Châtillon vous déplacez-vous ?', a: 'De l’autre côté de l’Orge, [Savigny-sur-Orge](/cafards/savigny-sur-orge) a sa page. Un peu plus loin, voyez [Ris-Orangis](/cafards/ris-orangis) et [Sainte-Geneviève-des-Bois](/cafards/sainte-genevieve-des-bois). Pour Juvisy-sur-Orge, Grigny, Draveil ou Morsang-sur-Orge, un appel suffit. Toutes nos pages sont regroupées dans [cafards, département de l’Essonne](/cafards/essonne).' },
    { q: 'Comment vous transmettre mes indices pour un avis gratuit ?', a: 'Envoyez par WhatsApp, au **07 68 07 72 19**, une photo nette par indice : insecte, étui, points noirs, trou dans le mur. Ajoutez une vue d’ensemble de la pièce et la date. Nous répondons avec ce qui est certain, ce qui est seulement probable, et la marche à suivre. Le devis, lui aussi, est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VIRY,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Viry-Châtillon (91170) : l’essentiel sans les légendes',
      points: [
        '**Faux** : les cafards signalent une maison sale. **Exact** : ils arrivent par un objet ou un passage.',
        '**Non démontré** : le lac ou la Seine les envoie. **Exact** : l’espèce des cuisines vit à l’intérieur.',
        '**Faux** : une bombe règle tout. **Exact** : elle disperse, le gel appât fait mieux.',
        '**Faux** : c’est réglé en une nuit. **Exact** : comptez au moins sept jours pour une vraie baisse.',
        '**À retenir pour le prix** : dès 120 € TTC en T1 ou T2, sinon devis gratuit ([page tarifs](/tarifs/cafards)).',
        '**À retenir pour la location** : signalement écrit au bailleur, photos datées, copie conservée.',
        '**À retenir pour la suite** : attestation remise et garantie d’un an.',
      ],
    },
    barometre: 'Méfiez-vous d’une page qui annoncerait un pourcentage de logements infestés à Viry-Châtillon : nous n’avons connaissance d’aucun relevé de ce type. L’Insee compte des logements, des ménages et des chambres d’hôtel. Les universités étudient l’insecte. Nous rapprochons les deux avec précaution, et nous citons chaque source en fin de page.',
    interventionNote: 'Voulez-vous voir du concret, plutôt que des dessins ? Les photos un peu plus bas viennent de nos chantiers. Le détail de nos prestations est présenté sur la page [cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Gel, vapeur, pulvérisation : ce que l’on reproche à chaque traitement anti-cafards, et ce qui est vrai',
      intro: 'Chaque technique a sa réputation, bonne ou mauvaise. Faisons le tri, reproche par reproche, avant de choisir celle qui convient à votre logement castelvirois.',
      items: [
        { t: '« Le gel, ça ne marche pas »', x: 'Il échoue lorsqu’il est mal placé, trop vieux ou recouvert d’aérosol. Bien posé, il donne de meilleurs résultats que les pulvérisations, selon l’université de Californie. Nous détaillons les erreurs classiques dans [gel anti-cafard, pourquoi il échoue](/blog/gel-anti-cafard-ne-marche-pas).' },
        { t: '« La vapeur, c’est du nettoyage »', x: 'C’est plus que cela : la chaleur tue les insectes et les œufs qu’elle atteint. Elle n’a en revanche aucun effet durable. Nous l’utilisons sur un refuge ouvert, jamais comme seule réponse à une colonie dispersée.' },
        { t: '« La pulvérisation, c’est plus radical »', x: 'Elle rend service dans une gaine ou un vide très peuplé. Appliquée partout, elle déplace les blattes et abîme l’attrait de l’appât. Notre technicien la limite aux zones prouvées et indique quand revenir dans la pièce.' },
        { t: '« Les pièges ne servent à rien »', x: 'Ils ne vident pas une colonie, c’est exact. Ils innocentent une pièce ou la désignent, et cela évite un traitement inutile. Un piège sans date perd tout son intérêt : écrivez dessus.' },
        { t: '« Boucher les trous suffit »', x: 'Non, si des insectes vivent déjà de votre côté. Le rebouchage vient après l’élimination. Il freine alors les échanges avec le logement voisin, occupé ou non, et complète le reste du traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Traiter les cafards sans bouc émissaire : six repères sur notre façon de travailler à Viry-Châtillon',
      items: [
        { t: 'Nous parlons de lieux, pas de personnes', x: 'Le compte rendu cite une charnière, une gaine, un étage. Il ne désigne aucun habitant.' },
        { t: 'Nous montrons ce que nous avançons', x: 'Chaque zone traitée a sa photo ou sa capture. Vous pouvez nous demander pourquoi telle pièce est retenue et telle autre non.' },
        { t: 'Nous admettons le doute', x: 'Une piste incertaine reçoit un piège, pas un traitement. Le résultat nous départage quelques jours plus tard.' },
        { t: 'Nous sommes formés et certifiés', x: 'Le **Certibiocide** encadre l’emploi des produits professionnels. Il est obligatoire, et nos techniciens l’ont.' },
        { t: 'Nous restons discrets', x: 'Une blatte n’est pas une honte, mais vous choisissez à qui en parler. Nous ne sonnons pas chez les voisins sans votre accord.' },
        { t: 'Nous gardons le même tarif', x: 'Soir, samedi, dimanche : le prix annoncé ne bouge pas selon le jour choisi.' },
      ],
    },
    attente: {
      titre: 'Avant l’inspection à Viry-Châtillon : protéger les indices laissés par les cafards',
      faire: [
        'Photographier les **points noirs** avant de passer l’éponge ailleurs.',
        'Garder un **insecte ou un étui** dans une petite boîte fermée.',
        'Écrire **vos soupçons** sur un papier : nous les vérifierons un par un.',
        'Laisser les **pièges en place**, même pleins, jusqu’à notre arrivée.',
        'Vérifier qui détient la **clé du sous-sol** ou des gaines.',
      ],
      eviter: [
        'Afficher un **mot accusateur** dans le hall.',
        'Ouvrir la **porte d’un logement vide** sans autorisation.',
        'Remplacer les **meubles de cuisine** avant le diagnostic.',
        'Boucher la **fissure** d’où sortent les insectes.',
        'Répandre de la **poudre** dans les tiroirs à couverts.',
      ],
      note: 'Un suspect vous semble étrange ? Comparez-le avec [les insectes pris à tort pour des cafards](/blog/insectes-qui-ressemblent-aux-cafards) avant d’alerter tout l’immeuble.',
    },
    tarifsIntro: 'Faut-il tout traiter, au cas où ? Nous proposons mieux : payer pour les zones confirmées, surveiller les autres. Le devis gratuit liste les pièces retenues, la méthode, les contrôles prévus. Un appartement du Plateau et un restaurant du centre n’ont aucune raison de recevoir le même chiffre.',
    garantie: {
      titre: 'Un cafard revient à Viry-Châtillon : échec du traitement ou nouvelle arrivée ? Ce que dit la garantie',
      paras: [
        'La première réaction est d’accuser le traitement, et c’est humain. Il arrive que ce soit justifié : un refuge nous a échappé. Dans l’année qui suit, si une blatte se montre dans une pièce traitée, la **garantie** nous fait revenir et chercher ce que nous avons manqué. Nous reprenons les photos du premier passage et comparons point par point.',
        'Il arrive aussi que la colonie soit nouvelle : autre pièce, autre espèce, appareil récent, logement voisin qui se remplit ou se vide. Nous vous expliquons sur quels indices nous nous appuyons. Si la source est extérieure, un constat vous est remis pour le bailleur ou le syndic, avec l’emplacement du passage.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, commerces et bureaux de Viry-Châtillon : face aux cafards, des relevés plutôt que des reproches',
      intro: 'Quand un insecte apparaît au travail, on cherche vite un fautif : l’équipe du soir, le fournisseur, le ménage. Un registre tenu avec soin répond mieux. Le règlement (CE) 852/2004 impose d’ailleurs aux entreprises alimentaires une organisation contre les nuisibles.',
      items: [
        { t: 'Hôtels', x: 'Un schéma par étage, un historique par chambre, un contrôle des appareils qui chauffent. La direction peut prouver ce qui a été fait, et quand.' },
        { t: 'Restaurants', x: 'Livraison, réserve, cuisson, plonge : quatre zones, quatre séries de pièges. On sait ainsi où l’insecte est entré ([bâtir un plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Commerces et locaux du parc d’activités', x: 'Salle de pause, distributeur, zone de réception. Nous passons avant l’ouverture ou après la fermeture, selon votre organisation.' },
        { t: 'Foyers et Ehpad', x: 'Un traitement choisi avec la direction, des chambres suivies au cas par cas, une information claire aux familles pour couper court aux rumeurs.' },
      ],
    },
    prevention: {
      titre: 'Cinq vérifications simples pour ne plus accuser à tort les cafards du voisin',
      items: [
        { t: 'Contrôler ce qui entre', x: 'Un appareil d’occasion s’ouvre et s’éclaire sur le balcon ou dans le garage. Un carton alimentaire se vide près de la porte.' },
        { t: 'Surveiller le mur partagé', x: 'Un piège daté derrière le meuble mitoyen, remplacé à chaque saison. Il parlera avant la rumeur.' },
        { t: 'Entretenir les évacuations', x: 'Bonde de garage, douche peu utilisée, trop-plein d’évier : un peu d’eau, un joint propre, une grille en place.' },
        { t: 'Signaler un logement vide', x: 'Si l’appartement voisin se libère, demandez au gestionnaire qu’il soit inspecté avant d’être reloué. C’est le moment le plus facile.' },
        { t: 'Parler tôt, parler simplement', x: '« J’ai vu un cafard mardi, et vous ? » Cette phrase sans reproche fait gagner des semaines à toute une cage d’escalier.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Viry-Châtillon (91170) : agir d’abord, comprendre ensuite',
      paras: [
        'Certaines situations n’attendent pas la fin de l’enquête : une salle de restaurant pleine, un berceau, un résident fragile, des blattes sur un plan de travail en plein après-midi. Dans ces **urgences**, isolez la nourriture et la personne, laissez les insectes fuir en notant leur direction, puis composez le **07 68 07 72 19**.',
        'L’**exterminateur** sécurise la zone la plus sensible, pose l’appât là où les traces sont certaines et laisse des pièges sur les autres pistes. L’origine sera établie avec les relevés des jours suivants. Personne n’a besoin d’un coupable pour commencer un traitement.',
      ],
    },
    mairieNote: 'Pour un logement privé, ce n’est pas à la mairie de Viry-Châtillon de payer le traitement : la demande part vers le **bailleur**, l’organisme HLM ou le **syndic**. Elle peut en revanche être alertée par écrit lorsqu’un immeuble présente un problème d’hygiène que personne ne prend en charge.',
  },
}

export default fiche
