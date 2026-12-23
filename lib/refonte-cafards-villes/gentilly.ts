import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94037', 'Gentilly')
const WIKI_VILLE = wiki('Gentilly', 'Bièvre couverte, quartiers, logement, histoire, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Moins de 1,2 km², près de 17 000 habitants au km², une Bièvre passée sous la chaussée et des cités serrées entre le périphérique et les deux branches de l’A6 : à Gentilly, les blattes vont d’un logement à l’autre sans jamais sortir des murs. Nous identifions l’espèce, nous remontons jusqu’au nid, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Gentilly (94250) : 1,18 km² d’immeubles collés à Paris',
    paras: [
      'Avec **19 963 habitants** sur **1,18 km²** (Insee), Gentilly dépasse les **16 900 habitants au km²**. La commune est bordée au nord par le **boulevard périphérique**, à l’est par l’**A6B** et, en partie, à l’ouest par l’**A6A**. D’après Wikipédia, **90,6 %** de ses logements étaient des appartements en 2020. Pour un cafard, une ville aussi compacte est une aubaine : des cuisines superposées, des murs mitoyens, des réseaux d’eau et de chauffage partagés, presque aucun vide entre deux bâtiments.',
      'Le bâti actuel garde la trace de son histoire. Avec l’industrialisation, blanchisseries et tanneries se sont installées le long de la Bièvre, jusque vers 1930 pour les premières et 1970 pour les secondes ; jusqu’à la Seconde Guerre mondiale, rapporte Wikipédia, les trois quarts des habitants vivaient dans des logements insalubres. Les années 1950 ont apporté des logements sociaux modernes et une **densification verticale** de presque toute la ville. Ce sont ces immeubles d’après-guerre, avec leurs **colonnes techniques** et leurs **locaux à déchets**, que notre **société de désinsectisation** inspecte de la cave au dernier étage quand plusieurs logements sont touchés.',
      'Notre équipe part de **Saint-Maurice** et rejoint Gentilly tous les jours, y compris tard le soir, le samedi et le dimanche, sans majoration. Pour les autres nuisibles de la commune, voyez nos pages : [dératisation à Gentilly](/deratisation/gentilly), [punaises de lit à Gentilly](/punaises-de-lit/gentilly), [souris à Gentilly](/souris/gentilly), [puces à Gentilly](/puces/gentilly).',
    ],
  },
  chiffres: [
    { valeur: '16 900 hab/km²', texte: 'environ à Gentilly (19 963 habitants sur 1,18 km²) : une densité parisienne, où une colonie de blattes n’a qu’une cloison ou une gaine à franchir pour changer de cuisine.', source: GEO },
    { valeur: '22,3 %', texte: 'seulement des habitants étaient propriétaires de leur logement en 2020, contre 44,8 % dans le Val-de-Marne, d’après Wikipédia. Une ville de locataires : savoir qui paie compte autant que le traitement lui-même.', source: WIKI_VILLE },
    { valeur: '6 mm', texte: 'environ : c’est la taille de la capsule d’œufs de la blatte germanique, qui en contient une trentaine. Tant que la femelle la transporte, ces œufs échappent aux insecticides.', source: UC_IPM },
    { valeur: '15 °C', texte: 'en dessous de cette température, la nymphe de blatte germanique ne termine plus sa croissance, d’après l’université Rutgers. Dans une cuisine chauffée de Gentilly, on reste au-dessus tout l’hiver.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Gentilly : nos repères, de la Bièvre couverte aux cités des autoroutes',
    intro: 'Wikipédia découpe Gentilly en huit secteurs : le **Chaperon-Vert**, la cité **Gabriel-Péri**, le quartier **Victor-Hugo**, la cité **Frileuse**, la cité **Reine-Blanche**, le **centre-ville**, le **Plateau** et le **Val-de-Bièvre**. Ils tiennent dans un mouchoir de poche, mais chacun pose aux blattes, et donc à nos techniciens, des questions différentes.',
    zones: [
      {
        nom: 'Le centre ancien et le tracé couvert de la Bièvre',
        texte: 'La Bièvre traverse toujours Gentilly, mais sous terre : son cours est couvert sur l’ensemble de la commune, et l’**allée René-Cassin** suit en surface son ancien lit jusqu’à la rue de la République. Autour de l’église **Saint-Saturnin** et de l’avenue **Raspail**, le bâti est plus ancien, avec des **caves**, des sous-sols humides et des canalisations de plusieurs époques. La **blatte orientale** s’y plaît : un siphon qui a séché ou un joint de tuyau fissuré lui suffit pour sortir des conduites. Nous commençons donc par la cave, puis par la salle d’eau et la cuisine du bas.',
        photo: photoVille('gentilly', 'allee-rene-cassin-bievre.jpg', 'L’allée René-Cassin sur le cours de la Bièvre à Gentilly', 'L’**allée René-Cassin**, posée sur le lit de la Bièvre : sous les rues du centre, l’humidité des réseaux convient à la blatte orientale.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gentilly_all%C3%A9e_Ren%C3%A9_Cassin_2.jpg'),
      },
      {
        nom: 'Le Chaperon-Vert, de l’autre côté de l’A6A',
        texte: 'Le **Chaperon-Vert** est un grand ensemble à cheval sur Gentilly et Arcueil, séparé du reste de la ville par l’autoroute **A6A**. Dans un ensemble de cette taille, une infestation ne s’arrête ni à la limite communale ni à la cage d’escalier : les blattes suivent les **descentes d’eaux usées** et les **gaines de ventilation** d’un appartement à l’autre. Nous traitons le logement qui nous appelle, nous notons les passages visibles, et le locataire repart avec un écrit à adresser au **bailleur**, seul à pouvoir faire traiter tout le bâtiment.',
        photo: photoVille('gentilly', 'a6a-passerelle-chaperon-vert.jpg', 'L’autoroute A6a vue depuis la passerelle du Chaperon-Vert à Gentilly', 'L’**A6A** vue de la passerelle du Chaperon-Vert : de chaque côté, des immeubles où une colonie de blattes passe d’un logement à l’autre par les réseaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Autoroute_A6a_vue_depuis_Passerelle_Chaperon_Vert_-_Gentilly_(FR94)_-_2021-11-06_-_2.jpg'),
      },
      {
        nom: 'Gabriel-Péri et Reine-Blanche, le long de l’A6B',
        texte: 'Au sud-est, la cité **Gabriel-Péri** (le « 162 ») borde l’**A6B** ; à l’est, la cité **Reine-Blanche** longe la même autoroute, couverte entre 2010 et 2012. Ces résidences ont des **locaux à poubelles** communs et des caves où chacun entrepose ce qui ne tient plus chez soi. Des cartons entassés au sous-sol gardent l’humidité et servent d’abri. La rénovation urbaine de Reine-Blanche est à l’étude d’après Wikipédia : en attendant, le traitement des parties communes se demande au gestionnaire, par écrit et photos à l’appui.',
        photo: photoVille('gentilly', 'cite-gabriel-peri.jpg', 'Tour d’habitation claire et grand arbre au feuillage rougissant, cité Gabriel-Péri à Gentilly', 'Une tour de la **cité Gabriel-Péri** : à cette hauteur, local à déchets et colonnes d’eau se traitent en même temps que les logements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lotissement_162_Rue_Gabriel_P%C3%A9ri_-_Gentilly_(FR94)_-_2026-10-04_-_1.jpg'),
      },
      {
        nom: 'Frileuse, la gare du RER B et les commerces du centre',
        texte: 'La cité **Frileuse**, dite des « 4-Tours », est toute proche du centre-ville et accueille un **marché**, lui aussi visé par un projet de rénovation. Avec la gare **Gentilly** du **RER B** et les boutiques autour de la mairie, c’est le secteur où arrivent le plus de marchandises : cagettes, colis, sacs de denrées. Or une blatte germanique voyage très bien dans un carton. Pour une boulangerie, une épicerie ou un snack, nous passons **avant l’ouverture ou après la fermeture**, et nous laissons une **attestation** pour le registre d’hygiène.',
        photo: photoVille('gentilly', 'gare-rer-b-gentilly.jpg', 'La gare de Gentilly sur la ligne B du RER', 'La **gare de Gentilly**, sur la ligne B du RER : tout autour, des commerces livrés chaque jour, par où arrivent parfois les cafards.', 'ArséniureDeGallium', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:RER_B-Gentilly1.jpg'),
      },
      {
        nom: 'Le Plateau et le Val-de-Bièvre, les deux secteurs de maisons',
        texte: 'Deux quartiers seulement échappent aux immeubles : le **Plateau**, appelé aussi plateau **Mazagran**, à la limite de Montrouge, et le **Val-de-Bièvre**. Les maisons ne représentaient que **8,3 %** des logements de la ville en 2020. On y trouve des pavillons avec **sous-sol**, **chaufferie** ou **buanderie**, des pièces où un siphon de sol peu utilisé finit par sécher. Ici, nous inspectons d’abord le bas de la maison : c’est le domaine de la blatte orientale, tandis que la germanique a pu être apportée par un carton ou un appareil d’occasion.',
        photo: photoVille('gentilly', 'maisons-rue-champs-elysees.jpg', 'Deux maisons de brique rose aux toits de tuiles, lucarnes et souches de cheminée, rue des Champs-Élysées à Gentilly', 'Des **maisons de brique**, rue des Champs-Élysées : dans un pavillon, sous-sol et buanderie passent avant la cuisine lors de l’inspection.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_4-6_Rue_Champs_%C3%89lys%C3%A9es_-_Gentilly_(FR94)_-_2026-10-04_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards à Gentilly : quatre photos pour identifier l’insecte que vous avez vu',
    intro: 'Petite blatte claire derrière la cafetière d’un appartement du Chaperon-Vert, grosse blatte noire au pied d’une chaudière sur le Plateau : ce sont deux insectes, et deux traitements. Comparez avec ces images, ou photographiez le vôtre et envoyez-le-nous sur WhatsApp.',
    items: [
      {
        nom: 'La blatte germanique, celle des cuisines d’immeuble',
        texte: 'Adulte, elle mesure **13 à 16 mm**. Sa couleur va du beige au brun clair, avec **deux bandes sombres** parallèles sur le pronotum, la plaque qui couvre l’avant du corps. Jamais dehors : elle a besoin d’un bâtiment, où elle cherche la chaleur d’un moteur, l’eau d’un évier et les restes d’un repas. Dans une commune composée à 90 % d’appartements comme Gentilly, c’est elle que nous cherchons d’abord dans les cuisines et les salles de bains.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : brun clair, deux bandes sombres sur le thorax, l’espèce des appartements gentilléens.' },
      },
      {
        nom: 'La blatte orientale, celle des caves et des réseaux',
        texte: 'Plus grande, **18 à 29 mm**, d’un brun très foncé à noir, avec une carapace brillante. Lente, incapable de voler, elle recherche la fraîcheur et l’humidité des caves, des égouts et des conduites. À Gentilly, où la Bièvre et les collecteurs passent sous les rues, elle peut surgir d’une bonde de douche ou d’un regard de cour. Ses oothèques, de **12 à 18 œufs**, sont abandonnées non loin de ce qu’elle mange.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, adultes noirs et jeunes plus rouges : l’espèce des sous-sols et des pièces d’eau du rez-de-chaussée.' },
      },
      {
        nom: 'L’oothèque, l’étui qui protège les œufs',
        texte: 'Brun, rigide, en forme de petit haricot : chez la blatte germanique, il mesure **environ 6 mm** et abrite une trentaine d’œufs. L’incubation dure **environ 30 jours**, et la femelle le transporte presque jusqu’au bout. Retrouvé vide au fond d’un tiroir, il prouve qu’une génération est déjà sortie ([les œufs de cafards en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'La capsule d’œufs, ou **oothèque**, que la **blatte germanique** promène au bout de son abdomen.' },
      },
      {
        nom: 'Les nymphes, des cafards en miniature',
        texte: 'Une jeune blatte germanique sort de l’œuf à **3 mm environ**, noire ou presque, et **sans ailes**. Rien d’étonnant à ce qu’on la prenne pour une fourmi ou un petit coléoptère. Si vous voyez à la fois des minuscules, des moyennes et des adultes, plusieurs générations vivent déjà chez vous ([petit cafard marron clair : lequel est-ce ?](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : quelques millimètres, sombres, sans ailes.' },
      },
    ],
  },
  local: {
    titre: 'Gentilly au quotidien : réseaux enterrés, immeubles chauffés et logements loués',
    paras: [
      'Une rivière couverte ne disparaît pas, elle devient un réseau. À Gentilly, la Bièvre a été recouverte par étapes : son bras artificiel, la « Bièvre vive », et la partie aval avant 1900, le reste au début des années 1950, d’après Wikipédia. Les immeubles du fond de vallée sont donc posés au-dessus de **collecteurs** et de **canalisations**. Pour la blatte orientale, qui recherche ces milieux humides, c’est une voie d’accès vers les caves, les colonnes d’évacuation et les rez-de-chaussée.',
      'En hauteur, le problème vient plutôt de la blatte germanique. Elle supporte mal le froid : sous **15 °C**, ses jeunes ne parviennent plus au stade adulte (université Rutgers). Mais une cuisine de logement collectif reste au-dessus de ce seuil pendant toute la saison de chauffe. Une colonie installée à Gentilly ne marque donc aucune pause en hiver, et ouvrir grand les fenêtres en janvier pour la faire partir ne sert à rien ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'À Gentilly, les propriétaires occupants sont l’exception : **22,3 %** seulement des habitants étaient propriétaires de leur logement en 2020. Chaque changement d’occupant est un moment à risque, dans les deux sens. Le nouvel arrivant peut apporter des blattes dans un meuble ou un appareil ; il peut aussi en trouver, laissées par le précédent. Avant de signer l’état des lieux, ouvrez les placards bas, regardez sous l’évier et derrière la plaque de cuisson : de petits points noirs, comme du marc de café, sont des **déjections** de blatte.',
      'Gentilly est enfin un carrefour : RER B, station **Hôpital Bicêtre** de la ligne 14 en limite du Kremlin-Bicêtre, cinq lignes de bus RATP, accès par la porte d’Italie et la porte de Gentilly. Les cafards ne s’accrochent pas aux voyageurs, mais ils circulent dans les **colis**, les **sacs de courses** posés au sol et les **meubles** d’occasion. Le bon réflexe tient en trois gestes : déballer sur le palier, jeter le carton aussitôt, inspecter le dessous d’un appareil avant de le brancher.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Gentilly (94250) : le déroulé de notre visite',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Commencez par une photo prise au téléphone : un insecte, quelques crottes, une capsule brune. Nous savons alors s’il s’agit d’une blatte **germanique** ou **orientale**, combien de pièces sont touchées, et nous annonçons le prix (**120 € TTC** au minimum pour un T1 ou un T2, devis pour les autres cas, voir les [tarifs cafards](/tarifs/cafards)).' },

      { t: 'L’inspection pièce par pièce', x: 'Le technicien commence par les zones chaudes et humides : arrière du réfrigérateur, socle du lave-linge, dessous de l’évier, tablier de la baignoire, charnières des meubles hauts. Dans les immeubles de Gentilly, il ouvre aussi la **trappe de gaine** quand elle est accessible, pour savoir si la colonie vit chez vous ou dans le réseau commun.' },
      { t: 'Le traitement adapté', x: 'En première intention, un **gel appât** professionnel, déposé en points minuscules sur le trajet des blattes. Sur une infestation dense, un technicien **Certibiocide** complète par une **pulvérisation ciblée** d’insecticide professionnel dans les fentes et les plinthes, jamais sur les surfaces alimentaires. Près des aliments, ou si vous ne voulez aucun dépôt, la **vapeur sèche** prend le relais.' },
      { t: 'Le suivi et l’attestation', x: 'Les œufs abrités dans leur oothèque éclosent après le passage : c’est pour eux que nous prévoyons un contrôle, selon les modalités inscrites au devis. Le traitement est **garanti un an**. Vous recevez une attestation détaillée, utile auprès du propriétaire, du gestionnaire de la résidence ou lors d’un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Gentilly (94250) : cinq situations types',
    cas: [
      { t: 'La cuisine d’une cité près de l’autoroute', x: 'Le locataire a déjà vidé deux bombes, et les blattes sont toujours là, jusque dans le placard sous l’évier. L’insecticide du commerce a pu les repousser dans le coffrage. Nous posons le gel là où elles vivent vraiment, nous montrons les jours à boucher autour des tuyaux et nous rédigeons un constat pour le bailleur ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
      { t: 'Le snack ou la boulangerie du centre', x: 'Une cuisine professionnelle tourne toute la journée : four, chambre froide, plonge, réserve. Les blattes y trouvent tout ce qu’il leur faut. Nous venons rideau baissé et proposons un **suivi périodique** avec registre, comme l’attend le règlement européen sur l’hygiène des denrées ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le gros cafard noir dans la buanderie d’un pavillon', x: 'Sur le Plateau ou dans le Val-de-Bièvre, un insecte sombre de plus de 2 cm qui surgit près d’une bonde a le profil d’une **blatte orientale** montée des réseaux. Nous traitons le sous-sol, les pièces d’eau et les passages de canalisations, et nous vous conseillons de remettre de l’eau régulièrement dans les siphons inutilisés ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'Le logement loué depuis une semaine', x: 'Des blattes visibles dès les premières nuits ? Il y a de fortes chances qu’elles aient été là avant vous. Photographiez, datez, écrivez au propriétaire : il doit fournir un logement sans nuisibles, et notre attestation de passage appuie votre demande ([qui paie le traitement ?](/blog/nuisibles-location-copropriete-qui-paie)).' },
      { t: 'Des cafards dans une chambre d’enfant', x: 'Croiser une blatte à l’autre bout de l’appartement amène à deux questions : la colonie déborde-t-elle de la cuisine, ou une gaine passe-t-elle derrière le mur de la chambre ? Nous cherchons la source d’eau et de chaleur la plus proche, nous traitons au gel hors de portée des enfants et nous indiquons combien de temps aérer si une pulvérisation s’impose ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Gentilly : locataire, propriétaire ou bailleur social, qui règle la facture ?',
    paras: [
      'À Gentilly, on loue bien plus qu’on ne possède. Le texte de référence est donc la loi du 6 juillet 1989 : son article 6 impose au bailleur de fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes constatées à l’entrée dans les lieux, ou dans les toutes premières semaines, sont en principe à la charge du **propriétaire**.',
      'Pendant le bail, la question devient : d’où partent les blattes ? Si elles n’occupent que votre cuisine et que l’entretien du logement est en cause, la facture vous revient en général. Si elles partent d’un **local à poubelles**, d’une **cave commune** ou d’une **colonne** qui dessert tout l’immeuble, l’action revient au **bailleur** ou au **syndic**. Les frais de désinsectisation des parties communes figurent parmi les **charges récupérables** sur les locataires (service-public.fr) : vous en payez une part, mais l’organisation ne repose pas sur vous.',
      'Dans les grandes cités de la commune, un seul logement traité au milieu d’une cage d’escalier infestée retrouve vite des blattes. La démarche qui fonctionne : écrire au gestionnaire avec photos, demander à deux ou trois voisins d’en faire autant, et joindre notre attestation, qui précise les pièces traitées et les passages relevés. Un dossier collectif obtient plus facilement un traitement de l’immeuble entier ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des cafards à Gentilly ?', a: 'Comptez **120 € TTC** au minimum pour un T1 ou un T2. Au-delà (plusieurs pièces, maison, local commercial, infestation importante), le prix se fixe sur photo ou au téléphone, gratuitement, et vous le connaissez avant notre venue ([grille de prix](/tarifs/cafards)).' },
    { q: 'Pouvez-vous venir en urgence à Gentilly un soir ou un dimanche ?', a: 'Oui, la semaine comme le dimanche, tard le soir compris, et le tarif ne change pas. Notre base de Saint-Maurice dessert Gentilly comme le reste du Val-de-Marne. Pour un commerce, le passage se cale avant l’ouverture ou après la fermeture.' },
    { q: 'J’habite au Chaperon-Vert : dois-je m’adresser à Arcueil ou à Gentilly ?', a: 'Ni à l’une ni à l’autre en premier lieu : votre interlocuteur est le **gestionnaire de la résidence**. Le Chaperon-Vert est partagé entre les deux communes, mais le traitement des parties communes relève du bailleur, quel que soit le côté de la limite. Écrivez-lui avec photos et dates, et gardez une copie.' },
    { q: 'La Bièvre coule sous Gentilly : amène-t-elle des cafards ?', a: 'Indirectement, et pour une seule espèce : la **blatte orientale** se plaît dans les réseaux humides, collecteurs et canalisations, et peut remonter dans les caves et les pièces d’eau. La blatte germanique, celle des cuisines, n’a pas besoin de la rivière : elle passe d’un logement à l’autre par les gaines.' },
    { q: 'Je vis dans une tour de Gabriel-Péri ou de Reine-Blanche : pourquoi les blattes reviennent-elles ?', a: 'Parce qu’elles ne viennent pas forcément de chez vous. Une colonie installée dans la colonne d’eau ou la gaine de ventilation ressort chez plusieurs voisins. Il faut traiter votre logement, boucher les passages autour des tuyaux et obtenir du bailleur un traitement des parties communes et des appartements voisins.' },
    { q: 'Traitez-vous les commerces alimentaires du centre et du secteur de Frileuse ?', a: 'Oui : boulangeries, épiceries, snacks, restaurants. Nos passages se font boutique fermée ; vous gardez un plan de lutte, un cahier des visites et une attestation signée. Pour tout commerce de bouche, des procédures contre les nuisibles sont une obligation posée par le règlement (CE) 852/2004.' },
    { q: 'Ma maison est sur le Plateau : par où les cafards entrent-ils ?', a: 'Cherchez d’abord en bas : siphon de sol d’un sous-sol, bonde d’une douche peu utilisée, trou autour d’une canalisation, soupirail mal fermé. C’est la porte d’entrée habituelle de la blatte orientale. Versez un peu d’eau chaque semaine dans les siphons inutilisés et faites colmater les passages de tuyaux.' },
    { q: 'Je viens d’emménager près de la gare du RER B et il y a des cafards : que faire ?', a: 'Prenez dès maintenant des photos datées et écrivez au propriétaire ou à l’agence. Si l’infestation était là avant votre arrivée, le traitement lui revient. En attendant, évitez les bombes : elles dispersent les blattes et compliquent l’intervention professionnelle.' },
    { q: 'Les cafards des immeubles de Gentilly disparaissent-ils en hiver ?', a: 'Non. La blatte germanique cesse de se développer sous 15 °C environ (université Rutgers), mais les logements chauffés restent bien au-dessus. La colonie continue de se reproduire tout l’hiver : mieux vaut traiter dès les premiers signes que d’attendre le printemps.' },
    { q: 'Combien de temps faut-il pour voir l’effet du gel ?', a: 'Une semaine au minimum avant une baisse nette, d’après l’université de Californie, puis quelques semaines pour que les jeunes sortis des oothèques soient touchés à leur tour. Les premiers jours, vous en verrez peut-être davantage : elles sortent pour manger l’appât.' },
    { q: 'Dois-je quitter mon appartement pendant votre intervention ?', a: 'Pas avec le gel seul : il est déposé en gouttes dans des recoins inaccessibles. Après une pulvérisation, il faut en revanche s’absenter un moment puis ouvrir les fenêtres en rentrant, surtout avec un bébé, une grossesse en cours ou des animaux. Le technicien précise le délai selon le produit employé.' },
    { q: 'Pourquoi déconseillez-vous les fumigènes vendus en magasin ?', a: 'Ils ne pénètrent pas dans les oothèques et poussent les blattes à fuir dans les cloisons, parfois chez le voisin. Ils laissent aussi des résidus qui rendent le gel moins appétent. Si vous en avez déjà utilisé un, dites-le-nous : nous adapterons le traitement ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards présentent-ils un risque pour la santé ?', a: 'Une blatte passe sans transition du sac poubelle ou du siphon à la planche à découper. Ses crottes et ses peaux de mue libèrent des **allergènes**, connus pour aggraver l’asthme, notamment celui des enfants. Dans un petit logement où l’on cuisine et dort presque dans la même pièce, c’est une raison d’agir vite.' },
    { q: 'Existe-t-il un traitement sans insecticide ?', a: 'Oui, en partie : la **vapeur sèche** détruit insectes et oothèques dans les rainures, les joints et l’arrière des appareils, sans laisser de produit. Elle ne remonte pas dans les gaines : face à une colonie installée dans le réseau d’un immeuble, nous vous dirons si un gel ou une pulvérisation reste nécessaire.' },
    { q: 'Comment préparer mon logement avant le passage du technicien ?', a: 'Videz le meuble sous l’évier, mettez les denrées à l’abri dans des contenants qui ferment, et dégagez un accès derrière le réfrigérateur et la cuisinière. Évitez de laver les plinthes à grande eau la veille, et ne pulvérisez rien dans les jours qui précèdent : le gel serait boudé.' },
    { q: 'Que couvre votre garantie d’un an ?', a: 'Les pièces traitées. Une blatte revue dans les douze mois, et nous repassons : constat, recherche de l’origine, nouveau traitement. La garantie suppose que les conseils remis soient suivis (aliments fermés, aucun aérosol sur le gel) et que vous nous préveniez rapidement.' },
    { q: 'Bicarbonate, acide borique : est-ce suffisant contre une colonie ?', a: 'Ils peuvent venir à bout de quelques adultes, à force de patience, mais laissent intacts les œufs enfermés dans leur capsule. Contre une colonie logée dans une gaine d’immeuble, ils font surtout perdre des semaines ([ce que valent les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Un insecte ressemble à un cafard mais je n’en suis pas sûr : comment savoir ?', a: 'Plusieurs insectes s’en rapprochent : grillons, certains coléoptères, punaises. Envoyez-nous une photo nette, prise de dessus si possible : l’identification est gratuite ([les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Intervenez-vous aussi dans les communes qui entourent Gentilly ?', a: 'Oui, notamment chez ses voisines directes : [Arcueil](/cafards/arcueil), [Le Kremlin-Bicêtre](/cafards/le-kremlin-bicetre), et dans Paris les [13e](/cafards/paris-13) et [14e arrondissements](/cafards/paris-14). Plus largement, nous couvrons tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Des cafards chez moi à Gentilly : comment obtenir un prix ?', a: 'Par téléphone au **07 68 07 72 19**, ou par WhatsApp avec une photo de l’insecte, des déjections ou d’une oothèque. À partir de cette image, nous reconnaissons l’espèce, jugeons de l’ampleur de l’infestation et vous répondons par un chiffrage écrit, gratuit et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    RUTGERS_1322,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Gentilly (94250) : sept points à retenir',
      points: [
        '**Tarif** : à partir de 120 € TTC pour un T1 ou un T2 ; chiffrage gratuit pour un pavillon, un appartement plus grand ou une boutique ([nos tarifs](/tarifs/cafards)).',
        '**Deux espèces** : en étage, la petite germanique ; en sous-sol, au-dessus des réseaux de la Bièvre couverte, la grosse orientale.',
        '**L’inspection d’abord** : appareils de cuisine, évier, coffrages, gaines, caves et locaux à déchets.',
        '**Méthodes** : le gel avant tout, un insecticide pulvérisé dans les fentes si la colonie est grosse, la vapeur sèche près des aliments.',
        '**Un an de garantie**, et un document écrit à remettre au bailleur, au syndic ou à l’inspecteur d’hygiène.',
        '**Ville de locataires** : dans les cités, les parties communes relèvent du bailleur, pas de vous.',
        '**7 jours sur 7**, urgence comprise, soirs et week-ends au même prix, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Les tailles, le nombre d’œufs, le seuil de 15 °C et le délai d’efficacité du gel cités ici proviennent tous de sources publiques, listées au bas de la page. Pour le détail des espèces et des méthodes, voyez notre page [cafards et blattes](/services/cafards-blattes) et l’article sur les [œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    interventionNote: 'Plus bas, des photos de nos interventions en cuisine. Pour distinguer une nymphe d’une fourmi, lisez [bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre) ; si l’insecte est gros, noir et trouvé en bas de la maison, voyez [cafard noir : que faire ?](/blog/cafard-noir-maison).',
    methodes: {
      titre: 'Cafards à Gentilly : gel, pulvérisation, vapeur ou colmatage ?',
      intro: 'Une kitchenette de studio près du RER, une cuisine de tour à Reine-Blanche et le sous-sol d’un pavillon du Plateau ne se traitent pas avec les mêmes outils. Sur place, le technicien justifie chaque choix.',
      items: [
        { t: 'Le gel appât', x: 'Des gouttes de la taille d’une tête d’épingle, déposées dans les charnières, sous l’évier, près des moteurs. Les blattes le mangent, retournent dans leur abri et y meurent ; les autres se contaminent à leur contact. D’après l’université de Californie, cette méthode donne de meilleurs résultats qu’un insecticide pulvérisé.' },
        { t: 'L’insecticide en pulvérisation ciblée', x: 'Réservé aux infestations fortes ou aux gaines difficiles d’accès. Un technicien **Certibiocide** applique un produit professionnel rémanent dans les fentes, les plinthes et les coffrages, à l’écart des plans de travail et des jouets.' },
        { t: 'La vapeur sèche', x: 'Très chaude et très peu humide, elle détruit adultes, jeunes et oothèques dans les joints de carrelage, les rails de tiroir et l’arrière de la cuisinière. Aucun produit n’est déposé : pratique près des denrées.' },
        { t: 'Le colmatage', x: 'Dans les immeubles d’après-guerre de Gentilly, nous contrôlons un à un les passages de tuyaux sous l’évier et derrière les toilettes. S’ils sont mal rebouchés, nous les signalons, ou nous les fermons pendant la visite, pour couper la route aux blattes du voisin.' },
        { t: 'À proscrire', x: 'Aérosols et diffuseurs de fumée : ils dispersent la colonie, la font migrer dans les cloisons et salissent le gel. Le problème change de pièce, il ne disparaît pas.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Gentilly : six arguments',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Sur simple photo, un montant écrit : 120 € TTC minimum pour un T1 ou un T2, chiffrage offert pour les surfaces plus grandes.' },
        { t: 'L’identification de l’espèce', x: 'Blatte des cuisines ou blatte des sous-sols : la réponse décide du produit et des endroits traités.' },
        { t: 'Une recherche sérieuse du nid', x: 'Lampe, miroir, dépose des plinthes de cuisine si besoin : la colonie est rarement là où on la voit.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du **Certibiocide**, avec des produits autorisés en France, posés là où ni les enfants ni les animaux n’ont accès.' },
        { t: 'Un document qui sert', x: 'L’attestation liste pièces traitées, passages repérés et produits utilisés : elle appuie une demande au bailleur ou au syndic.' },
        { t: 'Une équipe proche', x: 'Depuis Saint-Maurice, nous revenons facilement pour un contrôle ou une réapparition, du Chaperon-Vert au Val-de-Bièvre.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Gentilly : les bons réflexes et les erreurs',
      faire: [
        'Transvaser **farine, riz, biscuits et croquettes** dans des bocaux qui ferment bien.',
        'Laisser l’évier **sec** et la vaisselle propre le soir.',
        'Descendre les **ordures** chaque jour, dans un sac bien fermé.',
        'Se débarrasser des **cartons** et des sacs en papier qui traînent sous les meubles.',
        'Photographier les **insectes**, les **crottes** ou une **oothèque** pour le devis.',
      ],
      eviter: [
        'Les **aérosols** et **fumigènes**, qui éparpillent la colonie.',
        'Un grand **lessivage** des plinthes et du dessous d’évier la veille du passage.',
        'Jeter une **oothèque** dans la poubelle de la cuisine sans fermer le sac.',
        'Emporter un **appareil** infesté chez un proche ou dans une autre pièce.',
        'Compter sur **l’hiver** : les logements chauffés restent au-dessus de 15 °C.',
      ],
      note: 'Vous vous demandez par où les blattes entrent chez vous ? Lisez [blattes, tuyaux et salle de bains](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'À Gentilly, quatre éléments font varier la somme : combien de pièces sont touchées, quelle espèce, quelle densité de blattes, et s’il s’agit d’un appartement, d’un pavillon ou d’un commerce. Vous la connaissez avant que nous venions.',
    garantie: {
      titre: 'Des cafards reviennent à Gentilly ? Ce que prévoit notre garantie',
      paras: [
        'Avant de retraiter, nous voulons comprendre pourquoi les blattes sont revenues. Dans les cités de Gentilly, nous regardons si un **appartement voisin** n’a jamais été traité ou si une **colonne** commune est touchée ; dans les maisons du Plateau, si un **siphon** est resté sec. Il arrive aussi que des oothèques aient éclos après la visite, ou qu’une bombe ait été vidée sur les gouttes de gel.',
        'La garantie court sur **douze mois** : si des blattes se montrent de nouveau dans une pièce traitée, un technicien repasse. Si l’origine se trouve hors de chez vous, notre constat écrit précise le point d’entrée : c’est l’élément qui permet d’obtenir du gestionnaire de la résidence une intervention sur l’immeuble.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et bailleurs de Gentilly : un suivi contre les cafards',
      intro: 'Autour de la mairie, de la gare et des cités, l’activité alimentaire est dense. Pour ces professionnels, le règlement européen sur l’hygiène des denrées impose des procédures de lutte contre les nuisibles.',
      items: [
        { t: 'Restauration rapide et restaurants', x: 'Fourneaux, friteuses, plonge, chambre froide : nous venons quand la salle est fermée et tenons à jour le dossier que réclame l’inspecteur.' },
        { t: 'Boulangeries, épiceries, primeurs', x: 'Réserves, fournils et arrivées de marchandises sous surveillance, gel près des sources de chaleur, rythme de visites adapté au volume d’activité.' },
        { t: 'Bailleurs et gestionnaires', x: 'Traitement par bâtiment ou par colonne dans les cités, caves et locaux à déchets inclus, compte rendu logement par logement.' },
        { t: 'Écoles, crèches et équipements', x: 'Cuisines et offices de restauration collective : interventions programmées pendant les vacances ou en l’absence des enfants.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement de Gentilly sans cafards',
      items: [
        { t: 'Supprimer l’humidité', x: 'Un robinet qui goutte sous l’évier abreuve une colonie entière. Faites-le réparer, essuyez les surfaces le soir et remplissez les siphons des pièces peu utilisées.' },
        { t: 'Ne rien laisser à manger', x: 'Paquets entamés transvasés dans des bocaux, croquettes du chat remises au placard le soir, grille-pain vidé de ses miettes une fois par semaine.' },
        { t: 'Boucher les jours', x: 'Un mastic autour des tuyaux, une plaque sur un coffrage ouvert : ces petits travaux ferment le chemin aux blattes des logements voisins.' },
        { t: 'Limiter le papier', x: 'Cartons et piles de journaux retiennent chaleur et humidité ; les oothèques s’y collent facilement.' },
        { t: 'Surveiller', x: 'Deux pièges collants, l’un derrière le frigo, l’autre sous l’évier, signalent la moindre réapparition avant qu’elle ne redevienne une colonie.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Gentilly (94250) : un exterminateur rapidement chez vous',
      paras: [
        'Cafards visibles à midi sur le plan de travail, snack qui attend l’inspection sanitaire, nourrisson ou enfant asthmatique à la maison : nous traitons ces **urgences** en premier, tous les jours de la semaine.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19** et vous connaissez le tarif et l’heure de passage. Notre **exterminateur de cafards** part de Saint-Maurice avec gel, pulvérisateur et appareil à vapeur, pour un premier traitement complet dès la visite.',
      ],
    },
    mairieNote: 'À Gentilly, une infestation dans les parties communes se signale d’abord au gestionnaire : le bailleur dans les cités, le syndic en copropriété. Sans réaction de sa part, et si l’hygiène de tout le bâtiment se dégrade, il reste possible d’alerter la mairie, compétente pour la salubrité sur son territoire.',
  },
}
export default fiche
