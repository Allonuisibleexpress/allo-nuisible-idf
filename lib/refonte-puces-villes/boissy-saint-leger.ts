// Puces à Boissy-Saint-Léger : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : infos.py (Insee : 17 325 habitants, 8,92 km², 1 943 hab/km²) ; l’extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/boissy-saint-leger.txt ne porte que sur le château de Grosbois (Renaissance, plan en U,
// fossés autrefois en eau, domaine royal en 1226, centre d’entraînement de chevaux de course, musée du trot, classement de 1948) ;
// pour la commune, article Wikipédia « Boissy-Saint-Léger » (RN 19, 18 km de Notre-Dame, altitude 37 à 102 m, Bucciacus,
// Boissy-la-Montagne, population triplée à partir des années 1960 avec les grands ensembles au nord de la gare RER, Haie Griselle
// 2 480 logements, places des Érables et de la Boulaie, Haie Griselle et Hêtraie plus de 4 000 habitants en 2020, RER A,
// Noctilien, moins de 40 ans 55,9 % contre 53,5 %, 12,5 °C de moyenne 1991-2020 à la station de Limeil-Brévannes, château du
// Piple inscrit en 1975, communes limitrophes). Bains-douches, presbytère du vieux bourg, allée des Pêcheurs : descriptions des photos.
// Limitrophes (article de la commune) : Bonneuil-sur-Marne, Sucy-en-Brie, Limeil-Brévannes, Villecresnes, Marolles-en-Brie.
// Écartés : personnages et films liés à Grosbois, période de la Seconde Guerre mondiale au château, musée « le plus important »
// (palmarès), serres d’orchidées et plate-forme d’un opérateur de transport (sociétés nommées), « près de 5 000 habitants »
// (chiffre discordant avec « plus de 4 000 »), surface du domaine (absente de l’extrait).
// Photos : bains-douches et parc du Piple jamais utilisées ; lac de la Haie Griselle et château de Grosbois (page souris) et
// allée des Pêcheurs (page fourmis) réutilisés une fois chacun, faute d’autre photo inédite pour ces secteurs ;
// grosbois-facade.jpg écartée (même fichier Commons que chateau-de-grosbois.jpg).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94004', 'Boissy-Saint-Léger')
const WIKI = wiki('Boissy-Saint-Léger', 'situation, altitude, toponymie, grands ensembles, Haie Griselle, Hêtraie, transports, pyramide des âges, climat, monuments')
const WIKI_GROSBOIS = wiki('Château de Grosbois', 'architecture, domaine royal, centre d’entraînement, musée du trot, protections')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Immeubles de la Haie Griselle, maisons en pierre, pavillons cachés derrière leurs haies, jardins voisins des domaines de Grosbois et du Piple : à Boissy-Saint-Léger, les puces trouvent plusieurs chemins jusqu’à votre canapé. Notre méthode : identifier celui qu’elles ont pris, puis viser par un traitement ciblé le sol où grandissent leurs larves.',
  societe: {
    titre: 'Société de désinsectisation anti-puces à Boissy-Saint-Léger (94470) : de la Haie Griselle à Grosbois',
    paras: [
      'Le chat se gratte, le chien mordille sa queue, et le soir vos mollets se couvrent de petits boutons : à ce stade, la colonie a eu le temps de s’installer. Elle ne vit pas seulement sur l’animal. Œufs, larves et cocons tapissent le sol, le panier, le canapé ; d’après la littérature consacrée à la puce du chat, ils représentent à eux seuls environ **95 %** d’une infestation domestique. Notre **société de désinsectisation** s’attaque à cette réserve ; le vétérinaire, lui, s’occupe de votre compagnon.',
      'Avec **17 325 habitants** pour **8,92 km²** (Insee), la densité atteint **1 943 personnes par km²**. Boissy-Saint-Léger borde la RN 19, se trouve à 18 kilomètres de Notre-Dame et s’étage entre 37 et 102 mètres d’altitude, selon Wikipédia. Son nom ancien, Bucciacus, désignait le « domaine de Buccius » ; sous la Révolution, la commune s’appela un temps Boissy-la-Montagne. À partir des années 1960, sa population a triplé avec la construction de grands ensembles au nord de la gare RER, tandis que le reste du territoire garde un bourg ancien, des rues de pavillons et deux grands domaines, Grosbois et le Piple.',
      'Partis de **Saint-Maurice**, nos techniciens **Certibiocide** se déplacent du lundi au dimanche, et le soir sur rendez-vous. Si les puces viennent d’une souris ou d’un rat, place ensuite à la [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger) ou le piégeage des [souris à Boissy-Saint-Léger](/souris/boissy-saint-leger). Vous découvrez au lever des boutons alignés sur le buste ? Ils évoquent plutôt les [punaises de lit à Boissy-Saint-Léger](/punaises-de-lit/boissy-saint-leger).',
    ],
  },
  chiffres: [
    { valeur: '2 480 logements', texte: 'à la Haie Griselle selon Wikipédia : à cette échelle, une cave ou un local commun mal fermé peut entretenir des puces dans plusieurs cages d’escalier.', source: WIKI },
    { valeur: '55,9 %', texte: 'de Boisséens sous la barre des 40 ans en 2023, pour 53,5 % à l’échelle du Val-de-Marne (Wikipédia) : une population jeune, avec des enfants qui jouent au sol, à portée de saut.', source: WIKI },
    { valeur: '33 cm', texte: 'de bond horizontal, et 18 cm vers le haut, pour une puce adulte : voilà pourquoi les piqûres se concentrent aux chevilles.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'séparent l’œuf de l’adulte chez la puce du chat, au gré de la température et de l’hygrométrie : sous un toit chauffé de Boissy, la croissance ne marque pas de pause en hiver.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Boissy-Saint-Léger : Haie Griselle, Grosbois, le Piple, vieilles pierres et allées vertes',
    intro: 'Boissy-Saint-Léger juxtapose des immeubles des années 1960, un château Renaissance et son domaine, un second château entouré de son parc, des bâtiments de pierre et des allées bordées d’arbustes. Chacun de ces cadres ouvre aux puces une voie d’accès différente vers votre logement.',
    zones: [
      {
        nom: 'La Haie Griselle et son plan d’eau',
        texte: 'Implantée au nord de la gare RER, la **Haie Griselle** compte 2 480 logements selon Wikipédia, autour de places comme celles des Érables ou de la Boulaie ; avec celle de la Hêtraie, ces cités dépassaient 4 000 habitants en 2020. Des roseaux ceinturent un plan d’eau devant les façades. Ici, la puce entre d’ordinaire avec l’animal d’une famille, mais elle peut aussi profiter d’une cave où un chat errant a pris ses habitudes, ou d’un local à poubelles visité par des rongeurs ; les berges et leurs roseaux servent d’abri à la petite faune. Quand plusieurs logements d’un même escalier signalent des piqûres, nous alertons le bailleur pour remonter jusqu’à la source commune.',
        photo: photoVille('boissy-saint-leger', 'lac-haie-griselle.jpg', 'Roseaux autour du plan d’eau de la Haie Griselle, avec des immeubles derrière, Boissy-Saint-Léger', 'Autour du **lac de la Haie Griselle** : derrière les roseaux, des immeubles où une cave squattée par un chat peut alimenter plusieurs foyers en puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Haie_Griselle_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Grosbois, domaine boisé et château Renaissance',
        texte: 'Bâti en U sur une plate-forme jadis entourée de fossés en eau, le château Renaissance de **Grosbois** est classé monument historique depuis 1948, avec ses communs, sa grille, ses pavillons et son parc. Ses terres, domaine royal dès 1226, servaient à la chasse ; des chevaux de course y sont aujourd’hui entraînés, et un musée y retrace l’histoire du trot. Ce grand espace arboré héberge une faune sauvage que le NPIC compte parmi les porteurs possibles de puces. Pour les jardins proches des lisières, la vigilance porte sur le chien qui part en vadrouille, le chat qui chasse et les annexes laissées ouvertes : garage, appentis, dessous de terrasse.',
        photo: photoVille('boissy-saint-leger', 'chateau-de-grosbois.jpg', 'Façade Renaissance du château de Grosbois (Boissy-Saint-Léger)', 'Devant **Grosbois** : le domaine boisé abrite une faune sauvage capable de transporter des puces jusqu’aux jardins.', 'Thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Boissy-Saint-L%C3%A9ger_-_Ch%C3%A2teau_de_Grosbois_-_003.jpg'),
      },
      {
        nom: 'Le château du Piple et son parc',
        texte: 'Inscrit aux monuments historiques en 1975, d’après Wikipédia, le **château du Piple** s’entoure d’un parc arboré. Un espace vert de ce type ne pose pas de problème en soi : sur un gazon baigné de soleil, les stades juvéniles sèchent vite (NPIC). Le risque se concentre là où l’ombre et l’humidité persistent, sous les massifs, au pied des haies, dans les feuilles mortes. Un chien qui s’y roule ou un chat qui y fait la sieste peut récolter des adultes et les rapporter sur le canapé, où leurs œufs tomberont ensuite.',
        photo: photoVille('boissy-saint-leger', 'parc-du-piple.jpg', 'Arbres et pelouses du parc du château du Piple à Boissy-Saint-Léger', 'Sous les arbres du **Piple** : à l’ombre des massifs, les stades immatures de la puce tiennent mieux qu’au soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Piple_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Pierres et briques d’autrefois',
        texte: 'Boissy garde des bâtiments en pierre apparente et en brique, comme le petit édifice des **bains-douches** coiffé d’un avant-toit débordant, ou le presbytère en pierre du vieux bourg. Dans les maisons anciennes, l’ennemi s’appelle interstice : lames de plancher disjointes, plinthes décollées, marches d’escalier en bois, caves. La larve, qui fuit la lumière, s’y nourrit des débris accumulés, hors de portée de l’aspirateur. Le traitement doit donc atteindre chaque fente, et l’aspiration quotidienne qui suit gagne à se faire avec un embout étroit.',
        photo: photoVille('boissy-saint-leger', 'bains-douches.jpg', 'Petit bâtiment des bains-douches en pierres apparentes et briques avec avant-toit débordant à Boissy-Saint-Léger', 'Le bâtiment des **bains-douches**, en pierre et brique : dans le bâti ancien, planchers et plinthes offrent aux larves des fentes protégées de la lumière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bains_Douches_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Allées piétonnes et passerelles',
        texte: 'Ailleurs, Boissy se parcourt par de petites allées piétonnes, comme l’**allée des Pêcheurs** et sa passerelle en bois entre des arbustes taillés. Les chats du voisinage empruntent ces passages verts pour aller d’un jardin à l’autre et s’y reposent à l’ombre des haies. Les œufs pondus dans leur pelage retombent là où ils s’arrêtent : sous la haie, sur le paillasson, dans le panier. Un jardin pavillonnaire situé près de ce genre d’allée gagne à garder le bas de ses haies dégagé et ses dessous de terrasse fermés.',
        photo: photoVille('boissy-saint-leger', 'allee-des-pecheurs.jpg', 'Passerelle de bois entre arbustes taillés, allée des Pêcheurs, Boissy-Saint-Léger', 'Sur l’**allée des Pêcheurs** : les chats du voisinage longent ces haies en semant des œufs de puces sur leur trajet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_P%C3%AAcheurs_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Boissy-Saint-Léger : les quatre visages de l’insecte',
    intro: 'On ne voit presque jamais la colonie entière, seulement ses signes : un animal qui se gratte, une piqûre, un point noir qui disparaît d’un bond. Voici comment interpréter chacun ; envoyez-nous une photo sur WhatsApp, l’identification ne vous coûte rien.',
    items: [
      {
        nom: 'Puce adulte : l’athlète brun foncé',
        texte: 'Mesurant 1 à 3 mm, sans ailes, brune, elle présente un corps mince vu de face, aplati sur les côtés pour glisser entre les poils (NPIC). Ses pattes arrière la projettent jusqu’à **18 cm** au-dessus du sol, sur **33 cm** de distance. Ce qui saute sous vos yeux ne représente que **5 %** du total : la moitié de la population en est encore au stade de l’œuf.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : chez un Boisséen, elle guette sur le tapis le passage d’une cheville.' },
      },
      {
        nom: 'Larve : discrète et allergique à la lumière',
        texte: 'Petite, blanchâtre, dépourvue de pattes, elle se dérobe au jour et s’enfouit dans les fibres de moquette, la poussière des plinthes, le fond d’un panier. Elle forme environ **35 %** des effectifs. Le passage de l’aspirateur ramasse l’essentiel des œufs, environ neuf sur dix, mais seulement **15 à 27 %** de ces larves sur une moquette : le traitement insecticide du sol fait la différence.',
        photo: { ...PH_LARVE, legende: 'À Boissy-Saint-Léger, la **larve de puce** grandit à l’abri, entre les fibres d’un tapis ou sous un meuble bas.' },
      },
      {
        nom: 'Cocon : un abri camouflé',
        texte: 'Sa croissance achevée, la larve s’enveloppe d’un **cocon** qui se couvre de débris et se confond avec la poussière d’une plinthe. L’université de Californie indique qu’un adulte formé peut y attendre jusqu’à **12 mois** au frais. Peu sensible aux produits, ce stade explique pourquoi des puces réapparaissent dans les deux semaines suivant un passage.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés contre une plinthe : invisibles à l’œil distrait, ils libèrent leurs adultes après coup, chez vous à Boissy comme ailleurs.' },
      },
      {
        nom: 'Piqûres : groupées, au ras du sol',
        texte: 'Trois ou quatre boutons rapprochés, rouges, qui démangent fort, sur les chevilles, les mollets, parfois derrière les genoux : voilà la signature des puces. Les enfants assis par terre peuvent en porter plus haut. Pour ne pas les confondre avec des piqûres de moustique ou de punaise, voyez notre comparatif [puce, punaise, moustique : comparer les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference) ; une réaction qui enfle ou s’infecte relève du médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées : à Boissy-Saint-Léger, les jambes sont visées en premier.' },
      },
    ],
  },
  local: {
    titre: 'Puces à Boissy-Saint-Léger : grands ensembles, domaines boisés et vie de quartier',
    paras: [
      'Le nord de la commune concentre l’habitat collectif. Selon Wikipédia, la population a triplé à partir des années 1960 quand les grands ensembles ont poussé au nord de la gare RER, et la seule Haie Griselle aligne 2 480 logements. Cette densité facilite les échanges entre voisins, y compris ceux dont on se passerait : un chat errant installé en sous-sol, des rongeurs dans un local commun, et des puces qui gagnent les paliers. Dans ces immeubles, un traitement réussi passe par une inspection des parties communes et une information du bailleur, en plus de l’appartement.',
      'À l’opposé, Grosbois et le Piple offrent de vastes espaces arborés. Les puces y circulent avec les animaux qui y vivent ; pour un foyer, le danger tient au chien qui fouine dans les sous-bois ou au chat qui part chasser. Une protection antiparasitaire prescrite par le vétérinaire et appliquée sans trou de calendrier ferme l’essentiel de cette porte d’entrée.',
      'Le climat joue aussi. Wikipédia relève une température moyenne annuelle de 12,5 °C sur la période 1991-2020 à la station de Limeil-Brévannes, à 2 km. Or le cycle de la puce du chat s’étale de 12 à 174 jours selon la chaleur et l’humidité : dehors, il ralentit l’hiver ; dans un appartement chauffé, il garde son rythme toute l’année. Une infestation découverte en janvier n’a donc rien d’étonnant.',
      'Enfin, la commune est jeune : plus de la moitié des habitants n’avaient pas 40 ans en 2023. Des familles, des enfants qui jouent au sol, des animaux adoptés : un terrain favorable pour des insectes qui sautent à hauteur de cheville. Et quand un foyer sans chien ni chat se fait piquer, la piste mène à un rongeur ou à un logement hérité d’un précédent occupant, deux cas détaillés dans [puces sans chien ni chat : les explications](/blog/puces-maison-sans-animal), à lire avant notre visite.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Boissy-Saint-Léger (94470) : comment nous procédons',
    etapes: [
      { t: 'Le premier contact', x: 'Nous commençons par quelques questions : l’animal sort-il ? Depuis quand les piqûres ? Avez-vous emménagé récemment, reçu un meuble ancien, entendu des grattements au plafond ou au sous-sol ? Une image de l’insecte, d’une piqûre ou du panier nous permet de confirmer l’identification. Pour un appartement, le traitement coûte au minimum **120 € TTC** ; pour une maison, nous établissons un devis ([détail des tarifs anti-puces](/tarifs/puces)).' },
      { t: 'Le diagnostic dans le logement', x: 'Le technicien inspecte d’abord le couchage de l’animal, puis les zones où il passe ses journées. Lampe en main, il suit le bas des murs, les jointures du parquet, l’envers des coussins, les tapis. Dans un pavillon, il descend à la cave et ouvre le garage ou l’abri ; dans une maison ancienne, il jette un œil aux combles. Dans un immeuble, à la Haie Griselle ou ailleurs, il vérifie si des voisins sont touchés.' },
      { t: 'L’application', x: 'Un **insecticide de qualité professionnelle**, enrichi d’un **régulateur de croissance**, est pulvérisé sur chaque sol, au pied des murs, sur les tapis et les tissus d’ameublement. Les puces adultes meurent ; œufs et larves ne mènent plus leur métamorphose à terme. Le canapé, le matelas et les coussins reçoivent en plus un passage de **vapeur sèche**. L’animal, lui, reste du ressort du vétérinaire ; nous accordons simplement nos agendas.' },
      { t: 'Le suivi', x: 'Pendant environ deux semaines, de nouvelles puces sortiront des cocons épargnés, comme l’explique l’université de Californie. Aspirez quotidiennement (au pire un jour sur deux) et sortez le sac aussitôt. Des puces encore actives après **4 semaines** ? Nous revenons **si besoin**, dans le cadre de la **garantie 1 an**. Vous gardez un compte rendu écrit, à montrer au propriétaire ou au syndic de l’immeuble.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Boissy-Saint-Léger (94470) : cinq scénarios concrets',
    cas: [
      { t: 'Le studio repris après un chat', x: 'Une étudiante emménage près de la gare du RER A dans un studio resté inoccupé ; dès la première soirée, ses chevilles la démangent. L’occupant précédent avait un chat. Nous traitons l’ensemble du logement et remettons une attestation : c’est au bailleur d’assumer, puisque le studio devait être livré sans parasites.' },
      { t: 'La cave partagée', x: 'Dans un immeuble, plusieurs familles d’un même escalier se plaignent de piqûres. Un chat errant dormait dans la cave commune. Avec le bailleur, nous traitons la cave, les paliers et les logements concernés, puis l’ouverture qui laissait passer le chat est obstruée.' },
      { t: 'Le chien des grands espaces', x: 'Un berger rentre chaque jour de longues balades en lisière des bois ; sa protection n’a pas été renouvelée depuis le printemps. Son panier devient un foyer. Le vétérinaire reprend le soin, nous traitons la maison entière, et un rappel est noté selon la durée d’action du produit prescrit.' },
      { t: 'La maison de pierre et ses souris', x: 'Aucun animal, mais des piqûres dans une maison ancienne. Le technicien découvre des traces de souris à la cave. Nous traitons les pièces touchées et la cave, puis nous orientons le propriétaire vers la [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger) pour couper la source.' },
      { t: 'Le retour de congés', x: 'Une famille rentre de trois semaines de vacances ; à peine les valises posées, tout le monde se gratte. Le chat, gardé ailleurs, avait laissé des cocons avant le départ, et les adultes attendaient le retour des occupants (université du Kentucky). Un traitement complet des sols, suivi d’une aspiration régulière, règle la situation.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Boissy-Saint-Léger : qui finance la désinsectisation ?',
    paras: [
      'Propriétaire occupant, vous réglez vous-même la désinsectisation de votre logement. Locataire, la réponse dépend du moment où les puces sont apparues et de leur origine.',
      'Les puces étaient là avant vous ? En vertu du sixième article de la loi du 6 juillet 1989, il appartient au bailleur de délivrer un logement libre de toute espèce nuisible comme de tout parasite ; le site service-public.fr range cette exigence parmi les critères du logement décent. Prévenez-le par lettre ou par courriel, photos et date d’arrivée à l’appui. Si, en revanche, les puces sont venues plus tard avec votre animal, c’est à vous d’assumer.',
      'Dans les résidences collectives, une source située dans une cave, un parking ou un local commun relève du bailleur ou du syndic, qui fait désinsectiser les parties communes ; le montant rejoint ensuite les charges récupérables sur les locataires. Notre attestation mentionne les espaces traités et la cause relevée. L’article [locataires, propriétaires, syndics : qui règle la note des nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) fait le tour de la question.',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement anti-puces à Boissy-Saint-Léger ?', a: 'Pour un appartement, le budget démarre à **120 € TTC**. Maisons, dépendances et locaux professionnels sont chiffrés au cas par cas, gratuitement, sur photos ou par téléphone ([voir les tarifs](/tarifs/puces)).' },
    { q: 'J’habite la Haie Griselle : intervenez-vous dans les grands ensembles ?', a: 'Oui, appartement par appartement ou à l’échelle d’un escalier. Si plusieurs logements sont touchés, prévenez le bailleur : nous pouvons inspecter et traiter caves, paliers et locaux communs lors du même passage, sur devis.' },
    { q: 'Nous vivons à côté du domaine de Grosbois : notre chat risque-t-il davantage les puces ?', a: 'Un chat qui chasse dans les zones boisées croise une faune sauvage, que le NPIC range parmi les vecteurs possibles de puces. Gardez sa protection à jour toute l’année et lavez son coussin régulièrement à 60 °C.' },
    { q: 'Je promène mon chien dans le parc du Piple : faut-il s’inquiéter ?', a: 'Pas pour les pelouses ensoleillées, où les jeunes puces se dessèchent. Les recoins ombragés et humides peuvent en abriter ; une protection antiparasitaire à jour et une inspection du pelage après la promenade suffisent en règle générale.' },
    { q: 'Notre maison du vieux bourg a des planchers anciens : votre produit les atteint-il ?', a: 'Oui : le technicien dirige la pulvérisation dans les joints entre les lames, le long des plinthes et sur les marches. Ensuite, l’aspiration quotidienne avec un embout étroit achève de vider les fentes.' },
    { q: 'Pouvez-vous venir en urgence le soir, après le retour du RER A ?', a: 'Oui : du lundi au dimanche, avec des créneaux en fin de journée. Indiquez-nous la présence d’un nourrisson, d’une personne âgée ou une date de déménagement : nous adaptons l’horaire.' },
    { q: 'Fraîchement installé près de la gare RER, je me fais piquer : que faire ?', a: 'Prenez en photo vos boutons et, avec un peu de chance, l’insecte, puis informez le propriétaire par écrit. Un appartement inoccupé garde parfois les cocons nés sur l’animal du locataire d’avant ; d’après l’université du Kentucky, leurs adultes patientent jusqu’à l’arrivée de nouveaux habitants. Nous procédons au traitement, puis remettons une attestation.' },
    { q: 'Une souris dans la cave peut-elle expliquer des puces sans animal à la maison ?', a: 'Tout à fait : le NPIC cite les rongeurs parmi les hôtes des puces. Si des crottes apparaissent à la cave ou au garage, nous éliminons les puces puis organisons la lutte contre les [souris à Boissy-Saint-Léger](/souris/boissy-saint-leger).' },
    { q: 'Le chien de la maison dort dans une niche au jardin : que faites-vous ?', a: 'Nous l’incluons dans le traitement, intérieur et pourtour, faute de quoi elle renverrait des puces vers la maison. De votre côté, passez sa couverture en machine et déplacez la niche vers un coin exposé au soleil, défavorable aux larves.' },
    { q: 'Les puces de mon chat peuvent-elles passer sur mon chien ?', a: 'Oui : la puce du chat domine largement sur les deux animaux (plus de 90 % des spécimens). Faites donc soigner tous les animaux du foyer chez le vétérinaire, en même temps que la désinsectisation du logement.' },
    { q: 'Faut-il jeter le panier ou le coussin de l’animal ?', a: 'Rarement. Un lavage en machine à 60 °C, ou un jet de vapeur sèche pour les pièces non lavables, suffit d’ordinaire. On ne jette que ce qui ne peut être ni lavé ni traité.' },
    { q: 'Les puces s’installent-elles dans les lits ?', a: 'Elles s’y retrouvent quand l’animal dort sur le lit : œufs et larves tombent alors dans les plis du couvre-lit. Le linge passe à 60 °C, le matelas reçoit de la vapeur sèche. Sans animal sur le lit, elles restent surtout au sol.' },
    { q: 'Que faire avant votre arrivée ?', a: 'Un grand coup d’aspirateur partout, sac jeté dehors ; lessive à 60 °C pour les textiles de l’animal et les plaids ; sols dégagés ; visite chez le vétérinaire fixée à la même période. Évitez de laver les sols la veille.' },
    { q: 'Combien de temps attendre avant de revenir dans les pièces traitées ?', a: 'Le temps du séchage complet, que le technicien évalue selon le produit et vous précise avant de partir. Faites patienter chat et chien ailleurs, et protégez poissons et oiseaux.' },
    { q: 'Encore des puces dix jours après : pourquoi ?', a: 'Parce que les cocons continuent de s’ouvrir pendant à peu près deux semaines ; selon l’université du Kentucky, en apercevoir encore quelques-unes durant plusieurs semaines reste dans la norme. Passé **4 semaines**, contactez votre **exterminateur** : notre garantie d’un an couvre un retour si besoin.' },
    { q: 'Un shampoing ou un collier antipuces ne suffit-il pas ?', a: 'Ils protègent l’animal, mais environ 95 % de l’infestation se trouve hors de lui, dans le logement. Sans traitement du sol et des textiles, de nouvelles puces remonteront sur lui.' },
    { q: 'Mon enfant risque-t-il un ténia à cause des puces ?', a: 'La contamination par le ténia **Dipylidium caninum** suppose d’avaler une puce : cela concerne avant tout chiens et chats, et un enfant de façon rare. Votre médecin ou le vétérinaire saura vous conseiller.' },
    { q: 'Pourquoi ne pas utiliser un diffuseur fumigène ?', a: 'Parce que l’université du Kentucky le déconseille pour ce parasite : son brouillard ne pénètre pas dans les recoins où vivent les larves, sous les meubles et dans les fentes.' },
    { q: 'Quelles communes autour de Boissy-Saint-Léger desservez-vous ?', a: 'Toutes ses voisines directes : [Sucy-en-Brie](/puces/sucy-en-brie), [Bonneuil-sur-Marne](/puces/bonneuil-sur-marne), [Limeil-Brévannes](/puces/limeil-brevannes), [Villecresnes](/puces/villecresnes) et [Marolles-en-Brie](/puces/marolles-en-brie). Pour les autres communes du département, voyez [la carte du Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Comment vous transmettre ma demande de devis ?', a: 'Une photo de puce prise sur un adhésif blanc, une autre des boutons, la surface et le nombre de pièces : faites-nous parvenir le tout sur WhatsApp, ou téléphonez au **07 68 07 72 19** : chiffrage offert.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_GROSBOIS,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Boissy-Saint-Léger (94470) : se débarrasser des puces en sept points',
      points: [
        '**Coût** : 120 € TTC au départ pour un appartement ; maisons et dépendances sur devis gratuit ([tarifs](/tarifs/puces)).',
        '**Cible prioritaire** : le logement, où se trouvent environ 95 % des puces.',
        '**Sources repérées à Boissy** : animal du foyer, cave commune d’immeuble, faune des domaines boisés, souris, logement vacant.',
        '**Traitement** : insecticide professionnel qui stoppe le développement des larves, vapeur sèche sur les tissus.',
        '**Animal** : pris en charge par le vétérinaire au même moment.',
        '**Après le passage** : aspiration quotidienne deux semaines ; retour si besoin sous garantie d’un an.',
        '**Urgence** : intervention 7j/7, y compris le soir et le dimanche ; véhicule sans marquage sur demande.',
      ],
    },
    barometre: 'Mesures de l’insecte, saut, nombre d’œufs, durée du développement, proportions entre stades : ces données proviennent des sources publiques citées en fin de page. Pour connaître notre protocole complet, rendez-vous sur [notre service puces](/services/puces).',
    interventionNote: 'Le parcours complet, du premier œuf au premier saut, est décrit dans [la vie d’une puce, étape par étape](/blog/cycle-de-vie-puce). Pas certain de l’espèce ? Testez notre outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Boissy-Saint-Léger : l’élimination des puces, outil par outil',
      intro: 'Un seul geste ne suffit pas : chaque stade de la puce réclame sa réponse. Voici la combinaison que nous appliquons.',
      items: [
        { t: 'Pulvérisation à régulateur de croissance', x: 'Réalisée par un technicien Certibiocide sur les sols et les tissus, elle tue les adultes et empêche la relève d’atteindre l’âge adulte.' },
        { t: 'Vapeur sèche', x: 'Elle pénètre canapés, matelas et coussins sans les mouiller.' },
        { t: 'Aspirateur', x: 'Efficace sur les œufs, partiel sur les larves (15 à 27 %) : un complément à utiliser chaque jour.' },
        { t: 'Machine à 60 °C', x: 'Pour plaids, housses, draps et couchage de l’animal, avant le rendez-vous.' },
        { t: 'Fumigène écarté', x: 'L’université du Kentucky le juge inadapté ; nous lui préférons un traitement localisé des cachettes.' },
      ],
    },
    pourquoi: {
      titre: 'Boissy-Saint-Léger : six raisons de faire appel à notre société de désinsectisation pour les puces',
      items: [
        { t: 'Devis clair', x: 'Appartement dès 120 € TTC, maison évaluée gratuitement sur photos, sans surprise à l’arrivée.' },
        { t: 'Enquête sur la source', x: 'Animal, cave, rongeur, domaine boisé, logement vacant : nous cherchons pourquoi les puces sont là.' },
        { t: 'Immeubles et maisons', x: 'De la Haie Griselle aux pavillons et maisons anciennes, la méthode suit le type de bâti.' },
        { t: 'Certification Certibiocide', x: 'Des techniciens formés à l’usage des produits professionnels.' },
        { t: 'Véhicule discret', x: 'Voiture banalisée si vous le souhaitez.' },
        { t: 'Douze mois de garantie', x: 'Retour si besoin pendant un an, attestation fournie pour le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Boissy-Saint-Léger : les gestes à faire avant notre passage',
      faire: [
        'Aspirer sols, tapis et canapé en insistant sous les meubles, puis jeter le **sac** à l’extérieur.',
        'Passer en machine (**60 °C**) plaids, couverture et coussin de l’animal.',
        'Prévoir la visite du **vétérinaire** à la même période.',
        'Libérer les **sols** et le dessous des lits.',
        'Laisser la **cave**, le garage et la niche accessibles.',
      ],
      eviter: [
        'Les **diffuseurs fumigènes** du supermarché.',
        'Une serpillière passée juste **avant** notre arrivée.',
        'Changer de place la **corbeille** de l’animal.',
        'Reporter le **traitement vétérinaire** de l’animal.',
        'Entasser le linge sale dans un **placard**.',
      ],
      note: 'Vous partez bientôt en congés en laissant la maison vide ? Lisez d’abord [puces et logement vide au retour de vacances](/blog/puces-retour-de-vacances-logement-vide), puis envoyez-nous une photo au moindre doute.',
    },
    tarifsIntro: 'Le prix d’une désinsectisation anti-puces à Boissy-Saint-Léger varie selon la surface, les étages, les endroits où dort et circule l’animal, ainsi que les dépendances (cave, garage, niche, abri). Vous le recevez par écrit avant notre venue.',
    garantie: {
      titre: 'Puces revenues après notre traitement à Boissy-Saint-Léger : la garantie d’un an',
      paras: [
        'Durant les deux semaines suivantes, des adultes sortent encore de cocons antérieurs à notre passage ; l’université du Kentucky précise qu’il n’est pas anormal d’en voir quelques-uns sur plusieurs semaines. L’aspiration quotidienne reste votre alliée.',
        'Au-delà de **4 semaines**, nous revenons tout au long de l’année de garantie : nous recherchons la cause (animal non suivi, rongeur, chat errant, cave commune) puis renouvelons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Puces à Boissy-Saint-Léger : traitement sur devis pour bailleurs, syndics et professionnels',
      intro: 'Grands ensembles, petites copropriétés, logements entre deux locations, métiers de l’animal : chaque passage fait l’objet d’un rapport écrit.',
      items: [
        { t: 'Bailleurs sociaux et privés', x: 'Désinsectisation d’un logement qu’un locataire quitte après y avoir vécu avec un animal, avant la relocation.' },
        { t: 'Syndics', x: 'Inspection des caves et locaux, traitement simultané des parties communes et des logements atteints.' },
        { t: 'Toiletteurs et pensions', x: 'Passage programmé quand la boutique est fermée.' },
        { t: 'Agences immobilières', x: 'Traitement d’un bien vacant avant les visites, attestation à remettre au futur occupant.' },
      ],
    },
    prevention: {
      titre: 'Puces à Boissy-Saint-Léger : éviter la récidive',
      items: [
        { t: 'Antiparasitaire en continu', x: 'Sur tous les animaux du foyer, douze mois sur douze.' },
        { t: 'Caves et garages fermés', x: 'Ni chat errant ni rongeur ne doit pouvoir s’y installer.' },
        { t: 'Coins ombragés dégagés', x: 'Feuilles mortes ramassées, bas des haies tondu, niche au soleil.' },
        { t: 'Textiles de l’animal lavés', x: 'Un cycle à 60 °C régulier pour le coussin et la couverture.' },
        { t: 'Vigilance à l’emménagement', x: 'Un logement vide après un occupant avec animal se vérifie avant d’y dormir.' },
      ],
    },
    urgence: {
      titre: 'Boissy-Saint-Léger (94470), puces en urgence : notre société de désinsectisation répond 7j/7',
      paras: [
        'Enfant couvert de boutons, nuits sans sommeil, entrée imminente dans un nouveau logement : ces **urgences** sont prioritaires, soirées et week-ends compris.',
        'Pour réserver un créneau : une photo via WhatsApp, ou un appel au **07 68 07 72 19**. Votre **exterminateur de puces** vient avec tout l’équipement (pulvérisateur, produit, générateur de vapeur) et traite le logement en une seule visite.',
      ],
    },
    mairieNote: 'À Boissy-Saint-Léger, un terrain laissé à l’abandon qui attire chats errants et rongeurs se signale à la **mairie**, responsable de la salubrité. Dans un immeuble, contactez d’abord le **bailleur** ou le **syndic**.',
  },
}

export default fiche
