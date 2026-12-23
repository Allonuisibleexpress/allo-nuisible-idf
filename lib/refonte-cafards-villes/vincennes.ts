// Cafards à Vincennes (94300) : page refondue le 18/12/2026, écrite pour la ville.
// Faits sur la ville : geo.api.gouv.fr (Insee) et Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/vincennes.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94080', 'Vincennes')
const WIKI_VIN = wiki('Vincennes', 'densité, quartiers, logement, métro, RER A et jardins couverts')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Immeubles serrés du centre et de Diderot, commerces de bouche de la rue de Fontenay, résidences au bord du bois et du château : Vincennes est l’une des villes les plus denses de France, et ses cafards passent d’un appartement à l’autre par les murs mitoyens. Nous les traitons logement par logement, et immeuble par immeuble quand il le faut.',
  societe: {
    titre: 'Société de désinsectisation à Vincennes (94300) : 25 000 habitants au km², des cuisines mitoyennes',
    paras: [
      'Vincennes loge **48 193 habitants** sur **1,90 km²** (Insee), soit plus de **25 000 habitants au km²**. Wikipédia la présente comme la deuxième commune la plus densément peuplée de France. Ici, presque personne ne vit en maison : selon les derniers chiffres détaillés repris par Wikipédia, **93,7 %** des logements sont des appartements. Les immeubles se touchent, partagent leurs murs, leurs caves et leurs colonnes, et une cuisine voisine n’est jamais loin.',
      'Pour la **blatte germanique**, ce tissu serré est idéal. Elle ne sort pas des bâtiments, mais elle circule très bien à l’intérieur : le long d’un tuyau qui traverse un plancher, par une gaine électrique, sous une porte palière. Notre **société de désinsectisation** commence donc chaque visite à Vincennes par une enquête : la colonie vit-elle chez vous, ou ressort-elle d’un logement mitoyen ?',
      'Notre base de **Saint-Maurice** se trouve juste de l’autre côté du bois de Vincennes : nous passons par la ville plusieurs fois par semaine, soirs et week-ends inclus. Sur la commune, nous traitons aussi les souris, les punaises de lit et les fourmis : [souris à Vincennes](/souris/vincennes), [punaises de lit à Vincennes](/punaises-de-lit/vincennes), [fourmis à Vincennes](/fourmis/vincennes), [dératisation à Vincennes](/deratisation/vincennes).',
    ],
  },
  chiffres: [
    { valeur: '25 300 hab/km²', texte: 'à Vincennes (48 193 habitants sur 1,90 km²) : des immeubles mitoyens où les blattes passent d’un logement à l’autre sans jamais sortir.', source: GEO },
    { valeur: '93,7 %', texte: 'des logements vincennois sont des appartements, d’après les chiffres repris par Wikipédia : la blatte germanique, espèce d’intérieur, y trouve donc un habitat à sa mesure.', source: WIKI_VIN },
    { valeur: '18 à 50', texte: 'œufs dans une seule oothèque de blatte germanique, une trentaine en moyenne. La femelle la transporte presque jusqu’à l’éclosion, à l’abri des produits.', source: WIKI_GERMANIQUE },
    { valeur: '30 000', texte: 'descendants possibles en un an pour une seule femelle de blatte germanique, d’après l’université de Californie : dans un immeuble mitoyen, quelques semaines d’attente suffisent à toucher tout un escalier.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Vincennes : nos points de contrôle dans les sept quartiers',
    intro: 'D’après Wikipédia, la ville compte sept quartiers : **Saint-Louis**, **Vignerons**, **République**, **Sorano**, **Centre-ville**, **Diderot** et **Domaine du bois**. Partout, on vit en immeuble, mais un appartement au-dessus d’un commerce de la rue de Fontenay et une résidence face au bois n’exposent pas aux mêmes risques. Voici ce que nous regardons dans chaque secteur.',
    zones: [
      {
        nom: 'Le Centre-ville et la rue de Fontenay',
        texte: 'Autour de l’**hôtel de ville**, la rue de Fontenay correspond à l’ancien hameau de la Pissotte, qui s’était développé au pied du château. Commerces au rez-de-chaussée, logements au-dessus : quand une boulangerie, un traiteur ou un restaurant a des blattes, les appartements des étages peuvent finir par en voir passer. Nous traitons le commerce hors des heures d’ouverture et contrôlons les logements reliés par les mêmes colonnes.',
        photo: photoVille('vincennes', 'hotel-de-ville.jpg', 'La façade de l’hôtel de ville de Vincennes', 'L’**hôtel de ville** de Vincennes : dans le centre, les cuisines des commerces et celles des étages sont parfois reliées par les mêmes colonnes.', 'Bretwa', 'CC0', 'https://commons.wikimedia.org/wiki/File:Vincennes_Town_Hall_in_France_-_2026-04-23.jpg'),
      },
      {
        nom: 'Diderot et sa place de marché',
        texte: 'La **place Diderot**, réaménagée dans le cadre du « projet de ville » lancé en 2011, accueille le marché du quartier. Étals de primeurs, de poissonniers ou de bouchers, cagettes et cartons empilés : un marché fait circuler des marchandises toute la matinée, et les blattes savent voyager dans les emballages. Pour les commerces riverains, nous traitons la réserve et le local à déchets, et nous apprenons à vérifier chaque livraison avant de la ranger.',
        photo: photoVille('vincennes', 'place-diderot.jpg', 'La place Diderot et ses structures de marché à Vincennes', 'La **place Diderot** et ses structures de marché : cartons et cagettes sont le premier moyen de transport des blattes vers les réserves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Diderot_-_Vincennes_(FR94)_-_2021-01-22_-_2.jpg'),
      },
      {
        nom: 'Les jardins posés sur le RER A',
        texte: 'Entre 2004 et 2006, les voies du **RER A** ont été couvertes sur trois tronçons, où sont nés les jardins du **Levant**, du **Midi** et du **Couchant**. Les immeubles riverains sont collés à une infrastructure ferroviaire et à ses locaux techniques. Côté cafards, ce qui compte reste à l’intérieur : caves, locaux à poubelles et colonnes des copropriétés voisines, que nous examinons avec le syndic quand plusieurs logements sont touchés.',
        photo: photoVille('vincennes', 'jardin-du-midi-rer.jpg', 'Le jardin du Midi créé sur la couverture des voies du RER A à Vincennes', 'Le **jardin du Midi**, sur la couverture du RER A : dans les immeubles qui le bordent, caves et locaux à déchets se contrôlent avec la copropriété.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Midi_-_Vincennes_(FR94)_-_2022-06-30_-_1.jpg'),
      },
      {
        nom: 'Le Domaine du bois et les abords du château',
        texte: 'Au sud, le quartier du **Domaine du bois** longe le **bois de Vincennes** et le **château**, dont le donjon domine la ville. Quand une résidence a un sous-sol, des caves ou un parking, ces niveaux restent plus frais et plus humides que les étages. C’est là que l’on peut rencontrer la **blatte orientale**, grosse et sombre, remontée des canalisations. Nous inspectons regards, siphons de sol et locaux techniques avant de traiter.',
        photo: photoVille('vincennes', 'donjon-chateau.jpg', 'Le donjon du château de Vincennes', 'Le **donjon du château** : près du bois, les sous-sols humides des résidences peuvent abriter la blatte orientale.', 'Pierre Camateros', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Donjon_du_Ch%C3%A2teau_de_Vincennes.jpg'),
      },
      {
        nom: 'Saint-Louis, Vignerons, République et Sorano',
        texte: 'Ces quartiers résidentiels alignent des **immeubles anciens** de quelques étages, avec cours intérieures et rares maisons. Dans le bâti ancien, les planchers, les coffrages de tuyauterie et les vieilles gaines laissent des passages entre les appartements. Un traitement qui oublie la salle de bains du voisin du dessus échoue vite : nous repérons ces passages et vous indiquons lesquels faire reboucher.',
        photo: photoVille('vincennes', 'square-saint-louis.jpg', 'Le square Saint-Louis entouré d’immeubles de brique à Vincennes', 'Le **square Saint-Louis** et ses immeubles de brique : dans le bâti ancien, les blattes passent par les planchers et les coffrages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Saint_Louis_-_Vincennes_(FR94)_-_2021-01-23_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier le cafard chez vous à Vincennes : 4 photos de comparaison',
    intro: 'Dans un appartement du Centre ou de Diderot, la blatte germanique domine. Dans la cave d’une résidence proche du bois, la blatte orientale n’est pas rare. Comparez votre insecte avec ces photos, ou faites-nous parvenir la vôtre par WhatsApp : l’identification est gratuite.',
    items: [
      {
        nom: 'Blatte germanique : le cafard des appartements vincennois',
        texte: 'Longue de **13 à 16 mm**, brun clair, elle se reconnaît à ses **deux traits sombres** parallèles juste derrière la tête. Elle vit exclusivement à l’intérieur, au chaud et près de l’eau : sous l’évier, derrière la hotte, dans le moteur du lave-vaisselle. Ses allergènes peuvent aggraver l’asthme ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte : l’espèce à chercher en premier dans une cuisine de Vincennes.' },
      },
      {
        nom: 'Blatte orientale : le cafard des sous-sols',
        texte: 'Nettement plus grande (**18 à 29 mm**), presque noire et brillante, elle marche lentement et ne vole pas. On la trouve dans les **caves**, les **locaux techniques** et les canalisations, rarement dans les étages élevés. Si vous la voyez au rez-de-chaussée ou au sous-sol, le traitement se concentre sur les évacuations et les parties basses de l’immeuble.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes sombres et jeunes brun-rouge : elles vivent dans les caves et les réseaux.' },
      },
      {
        nom: 'Oothèque : la capsule qui protège les œufs',
        texte: 'Brune, allongée, longue d’**environ 6 mm** pour la blatte germanique. La femelle la garde fixée à son abdomen pendant presque toute l’incubation, qui dure **une trentaine de jours** : les œufs échappent ainsi à bien des produits. Trouver ces capsules vides derrière un meuble signifie que des naissances ont déjà eu lieu ([œufs de cafards : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle de **blatte germanique** et son **oothèque** : les œufs restent protégés jusqu’à l’éclosion.' },
      },
      {
        nom: 'Jeunes blattes : minuscules et sans ailes',
        texte: 'Les nouveau-nés mesurent **environ 3 mm**, sont foncés et dépourvus d’ailes. Ils restent près de leur refuge et sortent la nuit. En apercevoir plusieurs, de tailles différentes, autour de l’évier indique une colonie qui se reproduit depuis plusieurs semaines : un traitement complet devient nécessaire.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : quelques millimètres, foncées, sans ailes.' },
      },
    ],
  },
  local: {
    titre: 'Vincennes au quotidien : murs mitoyens, copropriétés et commerces de bouche',
    paras: [
      'La densité vincennoise change la manière de traiter. Dans une ville où les immeubles sont collés les uns aux autres, les blattes ne s’arrêtent pas à la porte palière : elles suivent les **descentes d’eau**, les **gaines** et les **vides entre planchers**. Un traitement réussi dans un seul appartement peut être recolonisé depuis le logement mitoyen. Nous le disons franchement au moment du devis, et nous proposons, quand c’est utile, de contrôler les voisins directs.',
      'Selon Wikipédia, près de la moitié des résidences principales (**48,1 %**) sont occupées par leurs propriétaires, et la part de logements sociaux loués vides reste faible. Dans un immeuble en **copropriété**, la règle est claire : quand les blattes sortent des caves, du local à poubelles ou des colonnes, c’est le **syndic** qui doit faire traiter les parties communes, et chaque occupant son logement. Une demande écrite, avec photos, accélère les choses. Pensez aussi à prévenir le conseil syndical : il peut appuyer la demande et inscrire le sujet à l’ordre du jour de la prochaine assemblée si le syndic tarde.',
      'Vincennes est desservie par trois stations de la **ligne 1** (Saint-Mandé, Bérault, Château de Vincennes) et par la gare du **RER A**, et les lignes de bus rejoignent en grande partie le terminus du métro. Ce ne sont pas les trajets qui comptent, mais ce que l’on rapporte : cartons de déménagement, meubles de cuisine et électroménager d’occasion. Avant de monter un appareil récupéré, inspectez sa grille arrière et son moteur à la lampe : c’est la cachette préférée des jeunes blattes ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'La ville vit aussi de ses **commerces de bouche** : Wikipédia mentionne une Fête du pain et de la boucherie chaque mois de juin, et un village de Noël en décembre. Boulangeries, boucheries, traiteurs et restaurants travaillent avec des fours, des chambres froides et des livraisons quotidiennes, qui apportent à la fois chaleur et cartons. Un commerce mal protégé peut alimenter en blattes tout l’immeuble qui le surmonte.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Vincennes (94300) : comment se déroule notre passage',
    etapes: [
      { t: 'Le devis à distance', x: 'Une photo de l’insecte, de ses déjections ou d’une oothèque nous suffit pour identifier l’espèce et vous indiquer le prix, avant tout déplacement. Comptez **dès 120 € TTC** pour un T1 ou un T2 ; au-delà, devis gratuit ([nos tarifs](/tarifs/cafards)).' },
      { t: 'L’enquête dans le logement', x: 'Le technicien inspecte les moteurs d’électroménager, le meuble sous l’évier, la hotte, les coffrages de la salle de bains et les passages de tuyaux. Dans un immeuble ancien de Vincennes, il cherche aussi les ouvertures vers le logement mitoyen et la colonne.' },
      { t: 'Le traitement ciblé', x: 'Gel appât professionnel déposé en points près des refuges. Face à une colonie déjà ancienne, notre technicien **Certibiocide** pulvérise localement un insecticide professionnel au pied des cloisons et dans les coffrages. Les joints de carrelage, eux, passent à la **vapeur sèche**.' },
      { t: 'Le contrôle et l’attestation', x: 'Après l’éclosion des dernières oothèques, nous revenons vérifier et compléter selon ce que prévoit le devis. Vous recevez une **attestation** utile pour le syndic ou le propriétaire, et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Vincennes (94300) : cinq exemples types',
    cas: [
      { t: 'L’appartement au-dessus d’un commerce', x: 'Des blattes dans la cuisine d’un deuxième étage, alors que le logement est impeccable. En cherchant, nous trouvons la colonne qui descend vers la réserve d’un commerce. Nous traitons le logement, et notre constat permet au syndic de demander au commerçant un traitement coordonné.' },
      { t: 'La copropriété ancienne d’un quartier résidentiel', x: 'Trois logements du même escalier se plaignent en même temps. Le foyer est dans un coffrage commun de la salle de bains. Un passage organisé par le syndic sur toute la colonne, parties communes comprises, évite que les blattes passent d’un logement traité à l’autre.' },
      { t: 'Le restaurant ou le traiteur du centre', x: 'Plonge, four, chambre froide, dessous des plans inox : une cuisine professionnelle offre chaleur et eau jour et nuit. Nous intervenons hors service, mettons en place un **suivi régulier** avec registre, et remettons une attestation pour le contrôle d’hygiène ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'La cave d’une résidence près du bois', x: 'De grosses blattes sombres dans la cave ou le parking : la blatte orientale, venue des réseaux. Nous traitons les sous-sols, les locaux techniques et les regards, puis signalons les siphons et les passages de tuyaux à fermer.' },
      { t: 'Le studio loué meublé', x: 'Un nouveau locataire découvre des cafards dès son installation, par exemple dans le frigo top ou le micro-ondes fournis. La loi impose au propriétaire un logement exempt de nuisibles : photos datées, courrier, puis traitement. Notre attestation sert de preuve ([qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Vincennes : qui prend en charge le traitement, occupant, propriétaire ou syndic ?',
    paras: [
      'Un logement mis en location doit être **exempt de toute infestation d’espèces nuisibles et parasites** (loi du 6 juillet 1989, article 6). Des blattes découvertes à l’emménagement, ou très peu après, sont donc en principe à la charge du **propriétaire**. Un courrier rapide, illustré de photos datées, protège vos droits.',
      'En cours de bail, une infestation limitée à votre logement reste en général à votre charge. Mais à Vincennes, les blattes peuvent venir d’ailleurs : caves, local à poubelles, colonnes, logement mitoyen. Les **parties communes** relèvent alors du **syndic**, qui organise la désinsectisation ; ce coût fait partie des **charges récupérables** sur les locataires (service-public.fr).',
      'Propriétaire occupant, vous payez le traitement de votre appartement, mais vous pouvez demander au syndic d’inscrire une désinsectisation de l’immeuble si plusieurs lots sont touchés. Notre attestation précise les pièces traitées et les accès repérés : un document utile pour une assemblée générale ou un conseil syndical.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement anti-cafards à Vincennes ?', a: 'Un T1 ou un T2 démarre à **120 € TTC**. Au-delà (grand appartement, boutique, copropriété entière), le chiffrage se fait gratuitement à partir d’une photo ou d’un appel, et il vous est communiqué avant notre venue ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Êtes-vous disponibles pour une urgence à Vincennes le week-end ?', a: 'Oui : du lundi au dimanche, tard le soir compris, et le tarif ne bouge pas. Saint-Maurice est juste de l’autre côté du bois. Pour un restaurant, nous venons avant le service ou après la fermeture. En cas d’urgence, envoyez d’abord une photo sur WhatsApp : nous vous rappelons avec un prix et un horaire.' },
    { q: 'Mon appartement est propre : pourquoi ai-je des cafards à Vincennes ?', a: 'Parce qu’à Vincennes, les immeubles sont mitoyens et les blattes circulent par les colonnes, les gaines et les vides entre planchers. Elles peuvent venir d’un logement voisin, d’un commerce du rez-de-chaussée ou de la cave. La propreté limite leur nourriture, mais ne ferme pas les passages.' },
    { q: 'J’habite au-dessus d’un restaurant de la rue de Fontenay : que faire ?', a: 'Notez les dates et les pièces où vous voyez les blattes, prévenez le syndic par écrit et demandez que le commerce soit inclus dans le traitement. Nous traitons votre logement et indiquons dans notre attestation les passages repérés vers le bas de l’immeuble.' },
    { q: 'Les commerçants du marché de la place Diderot sont-ils concernés ?', a: 'Tout commerce alimentaire doit avoir des procédures de lutte contre les nuisibles, selon le règlement européen sur l’hygiène des denrées. Pour une boutique proche du marché, nous traitons la réserve et les zones chaudes, et proposons un suivi avec registre et attestation.' },
    { q: 'Je vis au Domaine du bois, près du château : d’où viennent les gros cafards noirs de ma cave ?', a: 'Il s’agit très probablement de **blattes orientales**, qui vivent dans les réseaux et les sous-sols frais. Elles entrent par un regard mal fermé, un siphon de sol sec ou un passage de tuyau. La cave et les locaux techniques sont des parties communes : prévenez le syndic.' },
    { q: 'Le bois de Vincennes amène-t-il des cafards dans les immeubles ?', a: 'Non pour la blatte germanique, qui ne vit que dans les bâtiments : elle arrive par des cartons, des meubles ou des logements voisins. La blatte orientale vient plutôt des égouts et des caves que du bois lui-même. Le bois n’est donc pas la cause habituelle d’une infestation en appartement. En revanche, un insecte sombre trouvé sur un balcon n’est pas toujours une blatte : une photo nous permet de vous le dire.' },
    { q: 'Ma copropriété de Vignerons a plusieurs logements touchés : comment s’organiser ?', a: 'Demandez au syndic un traitement par colonne ou par bâtiment, parties communes comprises, sur la même période. Nous pouvons établir un devis global et remettre un compte rendu logement par logement. Traiter un seul appartement dans un escalier infesté risque de déplacer les blattes au lieu de les éliminer.' },
    { q: 'Je loue un studio meublé à Vincennes et le frigo est plein de cafards : qui paie ?', a: 'Si les blattes étaient là à votre arrivée, c’est en principe au propriétaire de payer : il doit louer un logement exempt de nuisibles (loi du 6 juillet 1989). Prenez des photos datées, écrivez-lui, et gardez notre attestation. L’électroménager fourni est le premier endroit que nous inspectons.' },
    { q: 'Comment distinguer une blatte germanique d’une blatte orientale ?', a: 'La germanique mesure **13 à 16 mm**, est brun clair et porte deux bandes sombres derrière la tête ; elle court vite dans les cuisines. L’orientale atteint **18 à 29 mm**, est presque noire, lente, et ne vole pas ; elle reste dans les parties basses et humides. Une photo suffit pour trancher.' },
    { q: 'Faut-il sortir de chez soi pendant le traitement ?', a: 'Pas pour un traitement au gel. Une pulvérisation, en revanche, suppose de laisser le logement libre quelques heures puis de bien ventiler, ce qui compte d’autant plus avec un nourrisson, une grossesse ou des animaux. Le temps d’attente dépend du produit : le technicien vous le précise avant de partir.' },
    { q: 'En combien de temps le traitement fait-il effet ?', a: 'D’après l’université de Californie, la chute du nombre de blattes devient nette après **une semaine ou davantage** avec un appât. Le verdict se donne au bout de deux ou trois semaines, quand les petits sortis des dernières capsules ont eux aussi mangé le gel.' },
    { q: 'J’ai vu un cafard dans la chambre : la colonie est-elle grande ?', a: 'C’est possible : la blatte germanique quitte la cuisine quand la place manque, ou suit une gaine qui passe derrière la chambre. Cherchez une source d’eau ou de chaleur proche et ne laissez aucune nourriture dans la pièce ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    { q: 'Le bicarbonate ou l’acide borique suffisent-ils contre les cafards ?', a: 'Ils peuvent tuer quelques adultes, lentement, mais n’atteignent pas les œufs protégés dans l’oothèque. Face à une colonie installée dans un coffrage ou un moteur, ils ne suffisent pas ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Pourquoi ne pas utiliser de bombe insecticide avant votre arrivée ?', a: 'La bombe fait fuir les blattes dans les murs et chez les voisins, ce qui est particulièrement gênant dans un immeuble mitoyen. Elle laisse aussi des résidus qui rendent le gel moins attractif. Si vous en avez utilisé, signalez-le au technicien.' },
    { q: 'Les cafards sont-ils un problème de santé ?', a: 'Oui, à deux titres. D’abord l’hygiène : la blatte circule des ordures aux plans de travail. Ensuite l’allergie : ses excréments et ses mues contiennent des **allergènes** susceptibles d’aggraver un asthme, notamment chez l’enfant. Dans un deux-pièces vincennois où cuisine et chambre se touchent, mieux vaut ne pas tarder.' },
    { q: 'Existe-t-il une solution sans produit chimique ?', a: 'Nous disposons d’un appareil à **vapeur sèche**, très chaude et peu mouillante, qui élimine les blattes et leurs capsules d’œufs dans les fentes et sous les meubles bas. Il est précieux à côté des aliments. Une gaine profonde lui échappe en partie : nous y ajoutons alors un peu de gel, explications à l’appui.' },
    { q: 'Que dois-je faire avant votre passage ?', a: 'Libérez le placard sous l’évier, enfermez les denrées, écartez si possible le réfrigérateur et la cuisinière du mur, et ne pulvérisez aucun produit dans l’intervalle. Inutile aussi de récurer les plinthes la veille : les traces laissées par les blattes aident le technicien à trouver leurs refuges.' },
    { q: 'Intervenez-vous dans les communes voisines de Vincennes ?', a: 'Oui, dans toutes les communes limitrophes : [Saint-Mandé](/cafards/saint-mande), [Fontenay-sous-Bois](/cafards/fontenay-sous-bois), et à Paris dans le [12e arrondissement](/cafards/paris-12) et le [20e arrondissement](/cafards/paris-20). Nous couvrons aussi l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment recevoir un devis pour des cafards à Vincennes ?', a: 'Deux possibilités : photographier l’insecte, ses traces ou une capsule d’œufs et nous l’adresser par WhatsApp, ou nous joindre au **07 68 07 72 19**. Vous obtenez une proposition chiffrée par écrit, gratuite, avant que quiconque ne se déplace.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VIN,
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
      titre: 'Traitement des cafards à Vincennes (94300) : ce qu’il faut savoir en 7 points',
      points: [
        '**Prix** : 120 € TTC minimum pour un T1 ou un T2 ; grands appartements, commerces et copropriétés sur devis gratuit ([nos prix](/tarifs/cafards)).',
        '**Ville mitoyenne** : les blattes passent d’un logement à l’autre par les colonnes et les planchers.',
        '**Germanique dans les étages**, **orientale dans les caves** : l’espèce décide du traitement.',
        '**Gel appât** d’abord, **pulvérisation ciblée** si la colonie est forte, **vapeur sèche** sans produit.',
        '**Copropriété** : le syndic fait traiter caves, colonnes et local à poubelles.',
        '**Commerces de bouche** : traitement hors service, registre et attestation.',
        '**7j/7**, garantie 1 an, techniciens Certibiocide basés à Saint-Maurice.',
      ],
    },
    barometre: 'Taille des espèces, nombre d’œufs, délai d’efficacité du gel : chaque chiffre de cette page provient d’une université, d’une encyclopédie ou d’un texte officiel. Pour une vue d’ensemble, lisez notre page [cafards et blattes en Île-de-France](/services/cafards-blattes) et notre article sur les [cafards dans la salle de bains et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    interventionNote: 'Des photos de nos chantiers figurent plus bas. Vous hésitez sur l’insecte ? Comparez avec [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) ou avec notre article [bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Quelle méthode contre les cafards à Vincennes ? Gel, pulvérisation, vapeur',
      intro: 'Le studio d’un immeuble ancien, la cuisine d’un traiteur et la cave d’une résidence du Domaine du bois demandent chacun leur approche. Le technicien choisit la méthode avec vous et vous explique ce qu’il fait.',
      items: [
        { t: 'Le gel appât', x: 'De petits points de gel posés sur les trajets des blattes, qui le mangent et le rapportent dans leurs refuges. Pour la blatte germanique, l’université de Californie juge les appâts plus efficaces que les pulvérisations. Le gel du commerce, s’il est mal placé, échoue ([pourquoi](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'La pulvérisation ciblée', x: 'Quand la colonie est très étendue, un technicien **Certibiocide** applique un insecticide professionnel à action durable dans les interstices des plinthes, les coffrages et au dos des meubles. Les surfaces de préparation des repas ne sont jamais visées, et le gel prend la suite.' },
        { t: 'La vapeur sèche', x: 'Une vapeur à très haute température et peu humide détruit adultes et oothèques dans les joints et les recoins, sans produit. Idéale dans une cuisine professionnelle ou près des aliments.' },
        { t: 'La fermeture des passages', x: 'Dans une ville d’immeubles mitoyens, c’est l’étape décisive : ouvertures autour des tuyaux, coffrages, gaines, plinthes décollées. Nous les relevons une à une et vous indiquons comment les fermer.' },
        { t: 'À ne pas faire', x: 'Les bombes et fumigènes chassent les blattes chez les voisins puis les ramènent, et contaminent le gel. Dans un immeuble serré, ils aggravent la situation de tout l’escalier ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Vincennes : 6 raisons de nous appeler',
      items: [
        { t: 'Prix connu d’avance', x: 'Dès 120 € TTC pour un T1 ou un T2, devis gratuit au-delà, annoncé avant le déplacement.' },
        { t: 'Identification de l’espèce', x: 'Germanique ou orientale : le traitement n’est pas le même, nous le savons avant de venir grâce à votre photo.' },
        { t: 'Recherche des passages', x: 'Dans les immeubles mitoyens, nous trouvons par où arrivent les blattes, et pas seulement où elles se montrent.' },
        { t: 'Techniciens certifiés', x: 'Le **Certibiocide** en poche, ils n’emploient que des produits homologués et les placent là où enfants et animaux n’ont pas accès.' },
        { t: 'Attestation pour le syndic', x: 'Pièces traitées, accès repérés : un document précis pour faire avancer un traitement collectif.' },
        { t: 'Proximité', x: 'Basés à Saint-Maurice, au sud du bois de Vincennes, nos exterminateurs reviennent facilement pour un contrôle, même tard le soir.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Vincennes : les gestes utiles',
      faire: [
        'Ranger **sucre, céréales, pain et croquettes** dans des contenants fermés.',
        'Laisser l’**évier sec** le soir et ne garder aucune vaisselle sale.',
        'Vider la **poubelle** chaque soir et garder le couvercle fermé.',
        'Descendre les **cartons** au local, aplatis et fermés.',
        'Noter les **pièces** et les **heures** où vous voyez les blattes.',
      ],
      eviter: [
        'Pulvériser des **bombes** ou lancer un **fumigène**.',
        'Nettoyer à grande eau les **plinthes** juste avant notre passage.',
        'Déplacer un **micro-ondes** ou un **frigo top** infesté vers une autre pièce.',
        'Laisser des **fruits** ou du **pain** à l’air libre la nuit.',
        'Prévenir les voisins **après** le traitement plutôt qu’avant.',
      ],
      note: 'Pour comprendre leur origine : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Vincennes, le prix dépend du nombre de pièces à traiter, de l’espèce et de l’ampleur de la colonie, et parfois des logements voisins à contrôler. Nous le fixons à distance, avant de nous déplacer.',
    garantie: {
      titre: 'Les cafards reviennent à Vincennes ? Ce que prévoit notre garantie',
      paras: [
        'Un retour de blattes a une explication. Dans une ville d’immeubles mitoyens comme Vincennes, nous regardons d’abord si un **logement voisin** ou une **colonne** n’ont pas été traités ; ailleurs, il peut s’agir d’oothèques écloses après le passage, de nourriture laissée accessible ou d’une bombe pulvérisée sur le gel.',
        'Notre engagement vaut **un an** sur chaque pièce traitée : au moindre retour, un technicien revient vérifier et reprendre le travail. Si la colonie loge en réalité chez un voisin ou dans une colonne commune, son rapport écrit vous donne un argument solide pour obtenir une décision du **syndic**.',
      ],
    },
    pros: {
      titre: 'Boulangeries, restaurants et copropriétés de Vincennes : un suivi contre les cafards',
      intro: 'Les exploitants du secteur alimentaire doivent mettre en place des procédures de lutte contre les nuisibles (règlement européen sur l’hygiène des denrées alimentaires). Nous les accompagnons, avec des passages adaptés à leur activité.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Plonge, fourneaux, chambres froides : traitement hors service, plan de lutte, registre et attestation.' },
        { t: 'Boulangeries et boucheries', x: 'Fournils, laboratoires et réserves : gel autour des sources de chaleur, contrôle des livraisons, suivi régulier.' },
        { t: 'Commerces du marché', x: 'Réserves et locaux à déchets des boutiques riveraines de la place Diderot : contrôle des cartons et des cagettes.' },
        { t: 'Syndics de copropriété', x: 'Traitement par colonne ou par immeuble, caves et locaux à poubelles compris, avec un compte rendu par lot.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des cafards à Vincennes',
      items: [
        { t: 'Couper l’eau', x: 'Réparez les fuites, essuyez l’évier et la douche le soir : privée d’eau, une blatte ne survit que peu de temps.' },
        { t: 'Couper la nourriture', x: 'Aliments en boîtes, gamelles rangées la nuit, miettes ramassées sous le grille-pain et les plaques.' },
        { t: 'Fermer les accès', x: 'Mastic autour des tuyaux, coffrages refermés, plinthes recollées : ce sont les portes d’entrée depuis le logement voisin.' },
        { t: 'Contrôler les arrivées', x: 'Cartons, meubles et appareils d’occasion s’inspectent avant d’entrer dans la cuisine.' },
        { t: 'Surveiller', x: 'Une plaque engluée glissée sous l’évier, une autre au dos du frigo : vous saurez dès les premiers individus si un retour se prépare.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Vincennes (94300) : notre société de désinsectisation arrive rapidement',
      paras: [
        'Des blattes en plein jour dans la cuisine, un restaurant à la veille d’une inspection, un logement avec un nourrisson : ces **urgences** sont traitées en priorité, 7 jours sur 7.',
        'Composez le **07 68 07 72 19**, ou faites-nous suivre une photo par WhatsApp : tarif et horaire vous sont confirmés aussitôt. Depuis Saint-Maurice, notre **exterminateur** de cafards rejoint Vincennes par le bois, équipé pour commencer le traitement dès son arrivée.',
      ],
    },
    mairieNote: 'À Vincennes, ville de copropriétés, des blattes dans les caves, les colonnes ou le local à poubelles relèvent d’abord du **syndic** (ou du **bailleur**), à prévenir par courrier ou par courriel. S’il ne fait rien alors que l’hygiène de l’immeuble se dégrade, il reste possible d’alerter les services municipaux.',
  },
}

export default fiche
