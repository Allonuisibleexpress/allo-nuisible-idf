// Fourmis à Vanves (92170) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : « faut-il s’inquiéter ? », une échelle de vigilance en quatre couleurs (vert, jaune, orange, rouge), dans une ville très dense.
// Faits sur la ville : geo.api.gouv.fr (92075 : 28 622 habitants, 1,55 km², 18 406 hab/km²) ; Insee RP 2023 (types, pièces, construction,
// statut, ménages, hôtels) ; Wikipédia (trois quartiers, territoire totalement urbanisé, pas de gare au centre, église Saint-Rémy,
// parc Frédéric-Pic inauguré en 1939, beurre de la Renaissance, climat océanique dégradé).
// Photos ouvertes et vérifiées : maison de pierre entre les immeubles, avenue de la Paix, villa Franco-Russe, square de l’Insurrection,
// allée des Carrières. Le quartier exact de ces lieux n’est pas affirmé.
// Écartés par prudence : superficie de 1,56 km² (autre arrondi), valeurs de climat manquantes, sièges d’entreprises, personnes, lycée
// et écoles nommés, fouilles antiques (sans rapport). Page département fourmis absente : aucun lien. Paris 15e : cité sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92075', 'Vanves')
const WIKI_VAN = wiki('Vanves', 'trois quartiers, territoire urbanisé, transports en limite de commune, parc Frédéric-Pic, climat, communes voisines')
const INSEE_VAN = { label: 'Insee, dossier complet, Vanves (92075) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92075' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Trois fourmis sur le carrelage, est-ce grave ? Et une file derrière le frigo, dans une ville où l’on compte plus de 18 000 habitants au kilomètre carré ? À Vanves, nous répondons comme un bulletin de vigilance : vert, on laisse ; jaune, on surveille ; orange, on fait traiter ; rouge, on appelle sans attendre. Voici comment trouver votre couleur.',
  societe: {
    titre: 'Société de désinsectisation à Vanves (92170) : d’abord mesurer si vos fourmis méritent un traitement',
    paras: [
      'Vanves loge **28 622 habitants** sur **1,55 km²**, soit **18 406 habitants par km²** (geo.api.gouv.fr). Son territoire est entièrement urbanisé, note Wikipédia. Dans une ville aussi serrée, une fourmi au bord de l’évier fait vite travailler l’imagination : vient-elle d’en dessous, d’à côté, tout l’immeuble en a-t-il ? C’est possible. Mais elle est peut-être entrée par la fenêtre et n’a prévenu personne. La première question n’est donc pas « quel produit ? », mais « à quel point est-ce sérieux ? ».',
      'Une **société de désinsectisation** gagne à répondre franchement. Nous avons rangé les situations dans quatre couleurs. Le **vert** : des fourmis dehors, qui ne gênent rien. Le **jaune** : quelques visiteuses, un placard à revoir, deux jours d’observation. L’**orange** : une file installée, une espèce à identifier, un traitement à programmer. Le **rouge** : une situation où chaque jour perdu complique la suite. Toute la page suit ce code, et votre appel aussi, si vous le voulez.',
      'Notre base se trouve à **Saint-Maurice** et l’équipe se déplace sept jours sur sept, soirées incluses. Une autre bête vous préoccupe ? Nos pages vanvéennes traitent des [punaises de lit](/punaises-de-lit/vanves), des [rats et souris](/deratisation/vanves), des [nids de guêpes](/destruction-nid-guepes/vanves) et des [nids de frelons](/destruction-nid-frelon/vanves). Pour ces deux derniers, l’échelle démarre plus haut : on garde ses distances et on téléphone.',
    ],
  },
  chiffres: [
    { valeur: '14 596 appartements', texte: 'à Vanves en 2023, contre 1 063 maisons. Avec 92,4 % de logements collectifs, la question « suis-je le seul ? » compte presque autant que « combien sont-elles ? » pour fixer le niveau de vigilance.', source: INSEE_VAN },
    { valeur: '6 361 ménages', texte: 'vanvéens se composent d’une seule personne, soit 45,9 % du total. Quand on vit seul, on n’a personne avec qui comparer ses impressions : une grille simple évite de minimiser comme de s’affoler.', source: INSEE_VAN },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière de fourmi pharaon. C’est la plus petite des quatre espèces présentées ici, et celle qui fait grimper le plus vite l’échelle : la taille de l’insecte ne dit rien de la taille du problème.', source: WIKI_PHARAON },
    { valeur: '5 000 à 15 000', texte: 'individus peuplent une colonie de fourmis noires des jardins selon la saison. Les vingt que vous voyez ne sont donc qu’un échantillon, ce qui justifie de regarder d’où elles sortent avant de les balayer.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Vanves : cinq décors et la couleur que nous leur donnerions',
    intro: 'Le Plateau, bâti de grands immeubles ; le Centre Saint-Rémy, noyau du village ; les Hauts-de-Vanves, plus calmes et moins denses : Wikipédia partage la commune en trois. Nous avons préféré partir de cinq images, sans prétendre que des fourmis y aient été vues. L’exercice consiste à se demander, devant chacune, ce qui ferait passer du vert au jaune, puis du jaune à l’orange.',
    zones: [
      {
        nom: 'Une maison de pierre encerclée d’immeubles',
        texte: 'La photo est en noir et blanc, et le contraste saute aux yeux : un pavillon de pierre coiffé de combles, un mur de clôture, une pelouse en contrebas, puis des façades hautes comme des falaises. Dans la maison, une file qui monte du jardin relève du **jaune** : on cherche le passage et on range. La même file, observée dans l’une des tours voisines, mérite l’**orange**, car on ne sait pas encore ce que voient les autres étages. L’insecte est identique ; c’est l’entourage qui change la note.',
        photo: photoVille('vanves', 'maison-pierre-plateau.jpg', 'Une petite maison ancienne en pierre entre de grands immeubles à Vanves, photographie en noir et blanc', 'Une **maison de pierre** au milieu des tours : même fourmi, mais deux niveaux de vigilance selon le bâtiment où elle entre.', 'Lamiot', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Old_small_house_isolated_by_tall_buildings_Vanves_Ancienne_petite_maison_en_pierre_isol%C3%A9e_par_de_grands_immeubles_2016_F_Lamiot_03.JPG'),
      },
      {
        nom: 'L’avenue de la Paix et ses portes de garage',
        texte: 'Des arbres d’alignement, une maison claire posée au-dessus de deux garages, un immeuble de brique en face : l’avenue porte bien son nom. Le garage est un endroit trompeur. On y croise des fourmis en allant chercher le vélo, on hausse les épaules, et l’on a raison tant qu’elles restent au ras de la rampe. **Vert**, donc. La couleur vire au **jaune** si un sac de graines ou de croquettes y est ouvert, puis à l’**orange** si la file prend la porte qui mène au logement.',
        photo: photoVille('vanves', 'avenue-de-la-paix.jpg', 'L’avenue de la Paix à Vanves, bordée d’arbres, avec des garages au pied d’une maison et un immeuble de brique', 'L’**avenue de la Paix** : une fourmi devant un garage n’inquiète pas ; une file vers la porte de la maison, si.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Paix_-_Vanves_(FR92)_-_2023-08-03_-_1.jpg'),
      },
      {
        nom: 'La villa Franco-Russe, entre deux murs',
        texte: 'Il faut presque se mettre de profil pour y croiser quelqu’un : un passage en légère montée, un caniveau au milieu, deux hauts murs de moellons coiffés de verdure et un portail rouge. Quelques herbes poussent à la jointure du sol. Un décor pareil peut abriter bien des insectes sans que personne ait à s’en soucier : **vert** franc. Le propriétaire riverain garde simplement un œil sur les deux points où l’extérieur touche à l’intérieur, le bas du portail et le pied de sa façade.',
        photo: photoVille('vanves', 'villa-franco-russe.jpg', 'Passage étroit entre deux hauts murs de moellons surmontés de verdure, avec un portail rouge, villa Franco-Russe à Vanves', 'La **villa Franco-Russe** : dans un vieux mur, une fourmi est chez elle. On ne s’en mêle que si elle vient chez vous.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Franco_Russe_-_Vanves_(FR92)_-_2023-08-03_-_1.jpg'),
      },
      {
        nom: 'Le square de l’Insurrection, côté goûter',
        texte: 'Des jets d’eau au ras du sol, trois bancs, de grands arbres et des massifs neufs derrière leur grillage bas : l’endroit appelle le goûter. Une fourmi sur la couverture ou dans le sac à dos n’a rien d’alarmant. On secoue, on rentre, on n’y pense plus. Rapporter une ouvrière égarée ne veut pas dire rapporter une fourmilière, car c’est la reine qui pond. **Vert**, y compris pour les parents qui retrouvent une passagère au fond de la boîte à biscuits.',
        photo: photoVille('vanves', 'square-insurrection-fontaine.jpg', 'Fontaine à jets au ras du sol, bancs de bois et grands arbres du square de l’Insurrection à Vanves', 'Le **square de l’Insurrection** : une ouvrière ramenée dans un sac de goûter ne fonde pas une colonie à la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Insurrection_Vanves_2.jpg'),
      },
      {
        nom: 'L’allée des Carrières, devant un hall d’immeuble',
        texte: 'Une bande de pavés tirée au cordeau, des jardinières de brique, des arbustes taillés, et tout au bout le hall d’un grand immeuble à balcons. Des fourmis entre les pavés : **vert**. Une colonne qui franchit le seuil du hall : **jaune**, un mot au gardien ou au syndic suffit pour commencer. De minuscules fourmis pâles signalées à deux étages différents : **orange** sans hésiter, car il faudra regarder le bâtiment comme un tout et non porte par porte.',
        photo: photoVille('vanves', 'allee-des-carrieres.jpg', 'Allée pavée, jeunes arbres et jardinières de brique au pied de grands immeubles à balcons, allée des Carrières à Vanves', 'L’**allée des Carrières** : du pavé au hall, la vigilance monte d’un cran à chaque seuil franchi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Carri%C3%A8res_-_Vanves_(FR92)_-_2023-08-03_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis, quatre couleurs : laquelle doit vous inquiéter à Vanves ?',
    intro: 'Toutes les fourmis ne pèsent pas le même poids dans la balance. Voici la couleur de départ de chacune, celle que nous lui donnons avant même de connaître votre logement. Le lieu, la durée et le voisinage la font ensuite monter ou descendre.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Départ en jaune.** Brun-noir, de 3 à 5 mm, elle niche dehors et vient se servir dedans. Une incursion isolée se règle en rangeant. Elle passe à l’orange si la file se reforme jour après jour, car derrière se tient une colonie entière dont la reine peut vivre une vingtaine d’années : attendre qu’elle disparaisse d’elle-même n’est pas un plan.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Vanves, une visite se surveille, une habitude se traite.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Départ en orange.** Un petit trait jaune pâle de 1,5 à 2,5 mm, que l’on prend d’abord pour une poussière qui bouge. Elle habite toute l’année les bâtiments chauffés : immeubles, résidences, hôpitaux. Dans une commune où plus de neuf logements sur dix sont des appartements, on la prend au sérieux dès la première photo. Repérée chez deux voisins, elle justifie une action à l’échelle de l’immeuble.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : la plus discrète des quatre, et celle pour laquelle un immeuble vanvéen ne doit pas attendre.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Départ en orange, rouge si le bois porte quelque chose.** Impossible de la confondre avec une miette : 7 à 15 mm pour l’ouvrière, environ 19 mm pour la reine. Elle creuse le bois humide ou abîmé et laisse de la sciure au pied des boiseries. L’inquiétude ne porte pas tant sur la fourmi que sur ce qu’elle révèle : une fuite, une infiltration, une pièce de bois qui a perdu sa santé.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : si elle apparaît dans un logement vanvéen, cherchez l’eau autant que l’insecte.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Départ en vert.** Petite et brun foncé, elle vit sous les pelouses, les dalles et les pavés. C’est la fourmi des bordures de trottoir et des allées de résidence. Elle n’appelle aucune réaction dehors. Un rez-de-chaussée dont le seuil est disjoint peut la voir entrer : on passe alors au jaune, le temps d’identifier le passage.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : entre deux pavés de Vanves, vigilance verte et tranquillité pour tout le monde.' },
      },
    ],
  },
  local: {
    titre: 'Faut-il s’inquiéter des fourmis à Vanves ? Les cinq critères qui font monter la vigilance',
    paras: [
      '**Le lieu, d’abord.** Une fourmi sur un appui de fenêtre explore. Une fourmi dans un tiroir de cuisine se nourrit. Une fourmi sous un lavabo, loin de toute nourriture, intrigue davantage. À nombre égal, ces trois scènes ne valent pas la même couleur. Notez aussi si l’endroit est chauffé : l’espèce qui vit au chaud toute l’année n’a pas besoin du printemps pour se montrer, et une activité en plein hiver fait gagner un cran.',
      '**La durée, ensuite.** Un passage unique ne prouve rien. Donnez-vous deux jours, après avoir mis la nourriture sous couvercle et essuyé les surfaces. Rien ? Retour au vert. Une file au même endroit, trois jours de suite, dit au contraire que le trajet est adopté. L’université du Kentucky conseille de remonter la piste jusqu’à l’entrée ; c’est le moment de le faire, une lampe à la main et l’aérosol au placard.',
      '**Le voisinage et le bois.** Dans une ville de grands immeubles, demander au palier si quelqu’un d’autre a des fourmis prend une minute et change parfois tout. Deux réponses positives font monter d’un niveau. Le bois est l’autre accélérateur : de la sciure fine, un seuil qui s’enfonce, un cadre de fenêtre gonflé par la pluie placent d’emblée le dossier dans l’orange, même avec trois insectes au compteur.',
      '**Les occupants, enfin.** Un nourrisson, une personne qui ne peut pas se déplacer seule, une cuisine professionnelle : la même file y pèse plus lourd, parce que la gêne y est plus grande et les solutions improvisées moins acceptables. L’erreur inverse existe aussi. Vaporiser tout un logement pour quatre ouvrières perdues n’a pas de sens. Selon l’université de Californie, les pulvérisations tuent les fourmis visibles sans atteindre le nid : un grand ménage pour un petit effet. Notre article sur [la vie d’une colonie](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) aide à remettre les choses à leur juste taille.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Vanves (92170) : ce que nous faisons quand la vigilance passe à l’orange',
    etapes: [
      { t: 'Confirmer la couleur', x: 'Une photo sur WhatsApp ou un appel au 07 68 07 72 19, et nous reprenons avec vous les cinq critères. Il arrive que la conversation s’arrête là, sur un conseil de rangement. Sinon, vous recevez un devis gratuit : dès **120 € TTC** l’appartement, sur devis pour une maison, un jardin ou un local ([tarifs du traitement des fourmis](/tarifs/fourmis)).' },
      { t: 'Chercher la source', x: 'Chez vous, le technicien vérifie l’espèce, puis suit la file dans les deux sens : vers ce qui l’attire et vers l’endroit d’où elle sort. En appartement, il s’intéresse aux gaines, aux plinthes et au pourtour des tuyaux. Au rez-de-chaussée ou en maison, il ajoute le seuil, la terrasse et le pied des murs.' },
      { t: 'Atteindre la reine', x: 'Un **gel appât professionnel**, choisi pour la fourmi en cause, est déposé en points minuscules près de la file. Les ouvrières l’emportent au nid et le partagent, jusqu’à la reine. Si la fourmilière est accessible, dehors ou dans une boiserie, elle est traitée directement. Le technicien est titulaire du **Certibiocide**.' },
      { t: 'Faire redescendre l’échelle', x: 'Un résultat se voit en général sous **48 h**, tandis que l’extinction de toute la colonie peut demander plusieurs semaines. Un contrôle, puis un second passage si besoin, permettent de revenir au vert. Les entrées repérées sont colmatées, une attestation vous est remise et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Vanves (92170) : cinq situations types, notées du vert au rouge',
    cas: [
      { t: 'Vert : une procession au pied d’un arbre de résidence', x: 'Situation type : une habitante remarque une longue file entre un tronc et une jardinière, à dix mètres de l’entrée. Personne n’en a vu dans les étages. Notre conseil : rien, sinon un regard au seuil du hall de temps à autre.' },
      { t: 'Jaune : le pot de miel mal refermé', x: 'Situation type : au retour du travail, une vingtaine de fourmis noires autour d’un pot de miel. On jette, on nettoie l’étagère, on ferme les bocaux. Si la file ne revient pas dans les deux jours, l’affaire est classée sans traitement.' },
      { t: 'Orange : la salle de bains du septième', x: 'Situation type : au septième étage, de très petites fourmis pâles longent le joint de la baignoire en février. Aucune miette, aucune fenêtre ouverte. L’exterminateur pose un gel adapté et demande que les appartements proches soient interrogés, puis visités si l’un d’eux répond oui.' },
      { t: 'Orange : la véranda qui poudre', x: 'Situation type : dans une maison, une fine sciure réapparaît chaque semaine au bas d’un poteau de véranda. Le bois sonne creux par endroits. Traitement des galeries, recherche de la fuite, puis remplacement de la pièce par un menuisier.' },
      { t: 'Rouge : des ailés par dizaines dans une chambre', x: 'Situation type : un soir de juin, des fourmis ailées sortent d’une plinthe dans la chambre d’un tout-petit. On déplace l’enfant pour la nuit, on ferme la porte, on aspire les insectes visibles et l’on appelle. L’endroit exact de la sortie sera la première chose à montrer au technicien.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans un logement loué à Vanves : à quel niveau prévenir le propriétaire, et qui paie ?',
    paras: [
      'Un ménage vanvéen sur deux est locataire : **6 995 ménages** en 2023 d’après l’Insee, dont 2 571 dans un logement HLM loué vide. Au niveau jaune, inutile d’alerter tout le monde, un placard rangé suffit. Dès l’orange, écrivez au bailleur ou à l’agence, avec une photo et la date du premier constat. Vous fixez ainsi le point de départ, ce qui sera précieux si la situation s’étire.',
      'L’article 6 de la loi du 6 juillet 1989 impose de louer un logement décent, et service-public.fr rappelle que cette décence suppose l’absence de nuisibles. Une infestation déjà là à l’entrée dans les lieux, ou due à un défaut du bâti, a donc de bonnes raisons d’être prise en charge par le propriétaire. Une file attirée par un sac de sucre éventré renvoie plutôt à l’entretien courant de l’occupant. Entre les deux, l’**ADIL** conseille gratuitement et un conciliateur de justice peut rapprocher les points de vue.',
      'Quand l’origine se trouve dans une gaine, un hall ou un local commun, c’est au syndic ou au bailleur d’organiser l’intervention ; la désinsectisation des parties communes figure parmi les charges récupérables. Joignez à votre courrier les réponses des voisins, si vous en avez : deux témoignages pèsent davantage qu’un long récit. Les différents scénarios sont détaillés dans notre article [nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quelques fourmis dans ma cuisine à Vanves : dois-je déjà appeler ?', a: 'Pas encore, si elles sont noires, peu actives et proches d’une fenêtre. Rangez, essuyez, observez deux jours. Appelez si la file revient au même endroit, si les insectes sont jaune pâle, ou si vous remarquez de la sciure ou des ailes.' },
    { q: 'Combien coûte un traitement quand la situation est sérieuse ?', a: 'Le tarif débute à **120 € TTC** pour un appartement. Il ne dépend pas de votre inquiétude, mais de l’espèce, des pièces concernées et de ce qu’il faut traiter à l’extérieur. Pour une maison, un jardin ou un commerce, nous établissons un devis gratuit sur photos.' },
    { q: 'J’habite une tour du Plateau : mon étage me protège-t-il ?', a: 'Non, pas de toutes les espèces. La fourmi noire, qui niche dehors, a moins de raisons de monter si haut, mais la fourmi pharaon vit à l’intérieur des bâtiments chauffés et se moque de l’étage. Si vous en voyez de minuscules et claires, prévenez le gestionnaire et envoyez-nous une photo.' },
    { q: 'Ma maison est coincée entre deux immeubles : d’où peuvent-elles venir ?', a: 'Du terrain, en premier lieu : pelouse, muret, dalle ou pied de haie. Regardez si la file entre par le bas des murs ou par une paroi mitoyenne. Dans le second cas, un échange avec les occupants d’à côté évitera de chercher le nid du mauvais côté.' },
    { q: 'Près du parc Frédéric-Pic, faut-il redouter davantage de fourmis chez soi ?', a: 'Rien ne permet de l’affirmer. Dans un parc, les fourmis aèrent le sol et recyclent les débris, et elles y ont tout ce qu’il leur faut. Ce qui les fait entrer se trouve chez vous : un accès ouvert et de la nourriture à portée.' },
    { q: 'Mon immeuble du Centre Saint-Rémy est ancien : la vigilance doit-elle être plus élevée ?', a: 'Un peu, pour une raison précise : le bois. Fenêtres, planchers et escaliers anciens ont pu prendre l’eau au fil des ans, et la charpentière creuse les bois humides ou abîmés. Un coup d’œil au pied des boiseries, à la recherche de sciure, permet de se faire une première idée.' },
    { q: 'Je vis seul et je n’ai personne à qui demander : comment juger ?', a: 'Avec une photo et deux dates. Prenez la file de près, notez le jour, recommencez quarante-huit heures plus tard. Si l’image est la même ou pire, envoyez les deux sur WhatsApp : nous vous donnons la couleur et la marche à suivre, sans engagement.' },
    { q: 'J’ai un jardin dans les Hauts-de-Vanves : faut-il le faire traiter ?', a: 'Non, pas en entier : le traitement vise les colonies qui entrent dans la maison ou s’attaquent à un bois. Un jardin mérite votre attention quand un massif, un paillis ou une plante grimpante touche la façade et sert de passerelle. L’université de Californie recommande d’éloigner végétation et paillage des murs, ce qui se fait en une matinée.' },
    { q: 'Des fourmis dans le local à vélos ou le parking : à qui le dire ?', a: 'Au gardien, au syndic ou au bailleur, par un message court avec photo. Tant qu’elles ne gagnent ni les cages d’escalier ni les logements, la situation reste jaune. S’il s’y trouve des sacs de graines ou de croquettes, commencez par les faire enlever.' },
    { q: 'Une fourmi peut-elle abîmer mon logement ?', a: 'Parmi les quatre espèces décrites ici, c’est la charpentière qui creuse le bois, et elle choisit des pièces humides ou déjà abîmées. Les autres viennent chercher de la nourriture, un abri ou de la chaleur. De la sciure au pied d’une boiserie est le signe à ne pas négliger.' },
    { q: 'Plus il y a de fourmis, plus c’est grave ?', a: 'Pas nécessairement. Cinquante fourmis noires autour d’une part de gâteau disparaissent parfois avec le gâteau. Cinq fourmis pharaon près d’un tuyau, en plein hiver, demandent plus d’attention. L’espèce, l’endroit et la durée comptent davantage que le nombre.' },
    { q: 'Si je ne fais rien, que se passe-t-il ?', a: 'Au niveau vert, rien du tout. Au niveau orange, la colonie continue de se nourrir et de se renouveler tant que sa reine pond, et l’on finit par vivre avec une file dans la cuisine. Pour la charpentière, laisser faire revient à laisser creuser.' },
    { q: 'Une bombe insecticide peut-elle remplacer un traitement ?', a: 'Non, elle fait seulement baisser le nombre de fourmis visibles. Le nid reste en place, comme le souligne l’université de Californie, et le produit laissé sur la piste gêne ensuite l’appât. Vous croyez être revenu au vert alors que rien n’a changé derrière la plinthe.' },
    { q: 'Et les fumigènes, dans un petit appartement ?', a: 'Mauvaise idée également. L’université du Kentucky explique que ces diffuseurs n’atteignent pas les insectes cachés. Dans un logement où tout est proche, vous devrez en plus protéger la vaisselle, les jouets et les aliments pour un résultat décevant.' },
    { q: 'J’ai un bébé et un chat : le traitement est-il compatible ?', a: 'Oui, à condition de nous le signaler dès l’appel. Le gel se place en très petites quantités dans des fentes ou des recoins hors de portée, et le technicien vous montre où. Gardez les croquettes dans une boîte fermée et n’essuyez pas les points déposés.' },
    { q: 'Des fourmis avec des ailes dans mon salon : rouge ou orange ?', a: 'Rouge si elles sortent d’un mur, d’une plinthe ou d’un plancher ; jaune si une seule est entrée par la fenêtre ouverte. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) explique comment faire la différence avant de téléphoner.' },
    { q: 'Après le traitement, quand puis-je considérer que l’alerte est levée ?', a: 'Lorsque plus aucune ouvrière ne circule sur l’ancienne piste depuis plusieurs semaines. L’université de Californie observe nettement moins de fourmis en cinq à dix jours avec un appât, mais la colonie entière met plus longtemps à s’éteindre. Un calme de trois jours n’est qu’un bon début.' },
    { q: 'Répondez-vous aux urgences fourmis à Vanves le dimanche ?', a: 'Oui, le **07 68 07 72 19** fonctionne sept jours sur sept, soirées comprises. Donnez la pièce, l’heure de la découverte et le détail qui vous alarme, et nous convenons d’un créneau avec vous. Une photo jointe fait gagner un échange.' },
    { q: 'Quelles villes autour de Vanves couvrez-vous ?', a: 'Toutes celles qui la touchent. À l’ouest, [Issy-les-Moulineaux](/fourmis/issy-les-moulineaux) ; à l’est, [Malakoff](/fourmis/malakoff) ; au sud-ouest, [Clamart](/fourmis/clamart). Au nord, nous passons aussi le périphérique pour le 15e arrondissement de Paris.' },
    { q: 'Comment savoir quelle espèce j’ai sous les yeux ?', a: 'Commencez par la couleur et la longueur : jaune pâle et minuscule, brun-noir de taille moyenne, ou très grande et sombre. Notre galerie des [espèces de fourmis](/fourmis) montre chaque portrait en grand. En cas de doute sur l’insecte lui-même, l’outil [identifier un nuisible](/identifier-nuisible) vous guide.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_VAN,
    WIKI_VAN,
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
      titre: 'Se débarrasser des fourmis à Vanves (92170) : le bulletin de vigilance en 7 lignes',
      points: [
        '**Vert** : elles sont dehors, sous un pavé ou une pelouse. On les laisse.',
        '**Jaune** : quelques ouvrières dedans. On range, on essuie, on attend deux jours.',
        '**Orange** : une file qui dure, des fourmis jaune pâle ou de la sciure. On fait traiter.',
        '**Rouge** : des ailés sortis d’un mur, une cuisine professionnelle, un bois qui cède. On appelle.',
        '**À toutes les couleurs** : pas de bombe, elle épargne le nid et gêne l’appât.',
        '**Prix** : dès 120 € TTC l’appartement, devis gratuit pour le reste ([voir les tarifs](/tarifs/fourmis)).',
        '**Après le traitement** : contrôle, second passage si besoin et garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Une échelle de vigilance ne vaut que par ses mesures. Les nôtres sont publiques : recensement de l’Insee pour les logements de Vanves, encyclopédie et universités pour la biologie des fourmis. Les quatre couleurs, elles, sont un repère de notre équipe, pas une norme officielle.',
    interventionNote: 'Vous êtes au niveau jaune et souhaitez agir seul ? Suivez les conseils de l’article [des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser). Pour l’orange et le rouge, notre page [traitement des fourmis](/services/fourmis) décrit la méthode complète.',
    methodes: {
      titre: 'Traitement anti-fourmis à Vanves : une réponse proportionnée à chaque niveau',
      intro: 'Employer les grands moyens pour trois ouvrières serait absurde ; se contenter d’une éponge devant une colonie installée le serait aussi. Voici ce qui correspond à quoi.',
      items: [
        { t: 'Au jaune : priver et regarder', x: 'Bocaux fermés, poubelle vidée, plan de travail sec. Sans rien à rapporter, les visiteuses d’un jour perdent leur motif. Vous n’avez aucun produit à acheter à ce stade.' },
        { t: 'À l’orange : l’appât sur mesure', x: 'Le gel est choisi d’après l’espèce et posé au bord de la file. Son intérêt est de voyager : ce sont les ouvrières qui le livrent à la reine, ce qui conduit à l’élimination de la colonie.' },
        { t: 'À l’orange aussi : le nid, s’il se montre', x: 'Sous une dalle de terrasse, dans une pièce de bois, la fourmilière peut être traitée sur place. Dans une gaine d’immeuble, on n’ouvre pas les murs : l’appât fait le trajet.' },
        { t: 'Au rouge : contenir, puis traiter', x: 'Isoler la pièce, protéger la nourriture, repérer la sortie des insectes. Le traitement suit la même logique, avec une attention particulière aux personnes présentes et au bois touché.' },
        { t: 'Au retour du vert : refermer', x: 'Seuils, fenêtres, passages de tuyaux et de câbles sont calfeutrés, comme le préconise l’université du Kentucky. Ce geste arrive en dernier, quand plus rien ne circule.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Vanves : une société de désinsectisation qui sait aussi vous dire « ce n’est rien »',
      items: [
        { t: 'Un diagnostic avant un traitement', x: 'Votre photo est regardée pour ce qu’elle montre. Si elle montre du vert, nous le disons.' },
        { t: 'Un prix d’appel lisible', x: 'Dès 120 € TTC l’appartement ; les autres cas reçoivent un devis gratuit.' },
        { t: 'Des techniciens Certibiocide', x: 'Ce certificat est nécessaire pour employer des produits professionnels.' },
        { t: 'Un horaire large', x: 'Soirs et week-ends compris : une découverte de vingt heures n’attend pas le lundi pour avoir une réponse.' },
        { t: 'Une venue discrète', x: 'Sur demande, le véhicule est banalisé. Au pied d’un grand immeuble, certains y tiennent.' },
        { t: 'Une attestation', x: 'Datée, elle sert de preuve au bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Vigilance orange à Vanves : que faire d’ici l’arrivée du technicien ?',
      faire: [
        'Écrire **la date et l’heure** de chaque apparition.',
        'Interroger **deux voisins**, l’un au-dessus, l’autre au-dessous.',
        'Mettre **au frais ou sous couvercle** tout ce qui est sucré.',
        'Laisser **la file visible** dans un coin, sans la balayer.',
        'Regarder **le pied des boiseries** pour y chercher de la sciure.',
      ],
      eviter: [
        'Vaporiser **« en attendant »** : c’est la fausse bonne idée classique.',
        'Changer **toute la cuisine de place** et perdre la piste.',
        'Arracher **un joint ou une plinthe** par curiosité.',
        'Afficher **un message alarmant** dans le hall sans avoir identifié l’espèce.',
        'Jeter l’unique **spécimen** que vous aviez réussi à attraper.',
      ],
      note: 'Si la couleur change pendant l’attente, dans un sens ou dans l’autre, dites-le-nous. Une vigilance qui redescend toute seule est une bonne nouvelle, et nous préférons annuler une visite plutôt que de poser un appât dans un appartement sans fourmis.',
    },
    tarifsIntro: 'À Vanves, où dominent les appartements, le tarif de départ de 120 € TTC sert de repère. Il évolue avec l’espèce, le nombre de pièces à traiter et la présence d’une terrasse ou d’une boiserie touchée. Le devis est gratuit et se fait sur photo.',
    garantie: {
      titre: 'Un an de garantie à Vanves : et si la vigilance remonte ?',
      paras: [
        'Pendant **un an**, les zones traitées sont couvertes. Si une file s’y reforme, vous nous envoyez une photo et nous revenons : l’espèce est de nouveau vérifiée, l’appât remplacé si nécessaire, l’accès réexaminé. Vous n’avez pas à refaire tout le chemin du vert au rouge pour être entendu.',
        'Deux gestes aident la garantie à jouer son rôle. Ne pulvérisez rien sur les points de gel, et ne tardez pas : trois ouvrières photographiées le premier jour sont plus instructives qu’une cuisine envahie au bout d’un mois. Une fourmi vue ailleurs, sur un balcon non traité par exemple, sera étudiée à part, avec la même échelle et, s’il le faut, un autre traitement.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, bureaux et résidences de Vanves : fixer son propre seuil d’alerte',
      intro: 'Trois hôtels et **561 chambres** d’après l’Insee, des bureaux, des tables, des halls partagés : un professionnel ne peut pas s’offrir le luxe du jaune prolongé. Son échelle démarre plus tôt.',
      items: [
        { t: 'Restaurants et alimentation', x: 'Ici, une seule file fait passer à l’orange. Le règlement (CE) 852/2004 demande de maîtriser les nuisibles : l’appât se pose loin des préparations, en dehors du service, et l’attestation rejoint vos documents.' },
        { t: 'Hôtels', x: 'Un client qui photographie une fourmi dans sa salle de bains ne connaît pas nos couleurs. Bloquez la chambre, faites vérifier celles qui la touchent, puis remettez-la en vente après le contrôle.' },
        { t: 'Bureaux', x: 'Le coin café concentre les tentations. Une consigne simple, « on signale, on ne vaporise pas », évite qu’un collègue bien intentionné ne brouille la piste.' },
        { t: 'Syndics et bailleurs', x: 'Une plainte isolée se note ; deux plaintes dans la même cage d’escalier déclenchent une visite. Cette règle, annoncée aux habitants, vaut mieux qu’une réaction au coup par coup.' },
      ],
    },
    prevention: {
      titre: 'Rester au vert : cinq habitudes contre les fourmis à Vanves',
      items: [
        { t: 'Un point bas propre', x: 'Sous l’évier, derrière la poubelle, au pied du réfrigérateur : là tombent les miettes que l’on oublie.' },
        { t: 'Un tour des bois après la pluie', x: 'Fenêtres, seuils, montants de véranda. Un bois sec et peint ne figure pas au menu de la charpentière.' },
        { t: 'Une façade dégagée', x: 'Au rez-de-chaussée et en maison, laissez de l’air entre les plantes et le mur.' },
        { t: 'Un joint qui tient', x: 'Autour des tuyaux et sous les portes, un calfeutrage en bon état vaut mieux qu’un produit répandu chaque printemps.' },
        { t: 'Un mot sur le palier', x: 'Demander des nouvelles aux voisins une fois par an permet de savoir si le problème circule avant qu’il ne frappe à la porte.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Vanves (92170) : les signes d’une vraie vigilance rouge',
      paras: [
        'Quatre scènes justifient de téléphoner tout de suite : des insectes ailés qui sortent de la structure du logement, une file jusque dans un lit d’enfant, une cuisine professionnelle touchée, un bois porteur qui s’effrite. Le numéro est le **07 68 07 72 19**, sept jours sur sept. Dites simplement « rouge » et décrivez : votre **exterminateur** saura par quoi commencer.',
        'Tout le reste supporte une nuit de réflexion, et c’est plutôt rassurant. Une file de fourmis noires découverte à minuit sera encore là demain, avec de meilleures conditions pour la photographier. L’**urgence** se juge aux conséquences, pas au frisson.',
      ],
    },
    mairieNote: 'La mairie de Vanves n’a pas à intervenir pour des fourmis dans un appartement : adressez-vous d’abord au bailleur, à l’agence ou au syndic. Si le logement se dégrade par ailleurs, avec de l’humidité ou des boiseries qui pourrissent, et que personne ne répond, elle peut en revanche vous indiquer le bon service.',
  },
}

export default fiche
