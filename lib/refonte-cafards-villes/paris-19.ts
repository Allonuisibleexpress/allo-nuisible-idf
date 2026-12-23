// Cafards à Paris 19e (75019) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-19.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75119', 'Paris 19e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 19e Arrondissement (75119) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75119' }
const WIKI_P19 = wiki('19e arrondissement de Paris', 'quartiers, bassin de la Villette, canaux, équipements')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le 19e est l’arrondissement des canaux et des grandes résidences. Pour des cafards, cela se résume à deux questions : où boivent-ils, et combien de portes faut-il ouvrir pour les atteindre ? Des tours de la place des Fêtes aux maisons de la Mouzaïa, en passant par les péniches du bassin, nous cherchons la fuite, le logement oublié et le bon interlocuteur avant de poser la première goutte de gel.',
  societe: {
    titre: 'Société de désinsectisation à Paris 19e (75019) : traiter des cafards à l’échelle d’une résidence',
    paras: [
      'Un arrondissement de **178 691 habitants**, étendu sur **6,78 km²**, ne se traite pas avec une seule recette. Une maison du quartier d’Amérique se règle avec un propriétaire et une clé. Une tour de l’avenue de Flandre demande un bailleur, un gardien, un calendrier et des locataires prévenus. La **blatte germanique**, elle, se moque de l’organigramme : elle suit les tuyaux.',
      'Notre travail repose donc sur l’organisation aussi bien que sur le produit. En arrivant, nous demandons combien de logements partagent la même colonne d’eau, lesquels ont déjà été traités et lesquels n’ont jamais répondu. C’est dans cette dernière liste que se trouve parfois l’explication. Une **société de désinsectisation** utile ne se contente pas de passer : elle laisse une trace claire de ce qui a été vu, porte par porte.',
      'Notre base est à **Saint-Maurice**, dans le Val-de-Marne, et nous venons dans le 19e sept jours sur sept, au même tarif le soir et le week-end. Si l’insecte ne ressemble pas à une blatte, ces pages vous aideront : [punaises de lit à Paris 19e](/punaises-de-lit/paris-19), [puces à Paris 19e](/puces/paris-19) ou [rats et souris à Paris 19e](/deratisation/paris-19).',
    ],
  },
  chiffres: [
    { valeur: '28 743', texte: 'résidences principales du 19e sont des logements HLM loués vides, soit 32,9 % du total. Quand un tel immeuble est touché, la solution passe par le bailleur, pas par un locataire isolé.', source: INSEE },
    { valeur: '32,6 %', texte: 'des résidences principales de l’arrondissement ont été achevées entre 1971 et 1990 (28 229 logements). C’est la période la plus représentée dans le 19e, devant les années 1946 à 1970 (20 003).', source: INSEE },
    { valeur: '7 jours', texte: 'au moins sont nécessaires avant d’observer une baisse nette avec un gel appât. Dans une résidence, prévenir les occupants de ce délai évite bien des bombes achetées par impatience.', source: UC_IPM },
    { valeur: '12 à 18 œufs', texte: 'dans l’oothèque d’une blatte orientale, que la femelle dépose près d’une source de nourriture. Dans un local à déchets, un nettoyage sous les bacs compte donc double.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Quais, tours, dalle et villas : nos points d’inspection contre les cafards à Paris 19e',
    intro: 'Le 19e réunit quatre quartiers administratifs : **la Villette**, **Pont-de-Flandre**, **Amérique** et **Combat**. Voici cinq lieux qui obligent à changer de méthode en traversant l’arrondissement.',
    zones: [
      {
        nom: 'Le bassin de la Villette : les bars du quai, les salles d’eau des étages',
        texte: 'Achevé en **1809**, le bassin est aujourd’hui longé de cinémas, de bars et d’immeubles. Dans un établissement du quai, nous commençons par la plonge et le bac à graisse, puis nous regardons où sèchent les serpillières. Dans les étages, l’humidité intéressante n’est pas celle du bassin : c’est celle du siphon qui goutte ou du joint de baignoire qui bâille.',
        photo: photoVille('paris-19', 'bassin-de-la-villette.jpg', 'Les quais pavés et les immeubles qui bordent le bassin de la Villette', 'Le **bassin de la Villette** : l’eau qui nourrit une colonie coule sous l’évier, pas sous les fenêtres.', 'HJ Mitchell', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_de_la_Villette,_Paris_01.jpg'),
      },
      {
        nom: 'L’avenue de Flandre et ses tours',
        texte: 'Les **Orgues de Flandre** dominent l’avenue. Pour un immeuble de cette taille, une visite logement par logement au hasard des plaintes donne peu de résultats. Nous raisonnons par colonne : la cuisine signalée, celle du dessus, celle du dessous, et les deux qui la touchent de côté. Cinq portes ouvertes le même jour en apprennent plus que cinq visites étalées sur l’hiver.',
        photo: photoVille('paris-19', 'orgues-de-flandre.jpg', 'Les tours des Orgues de Flandre vues depuis les hauteurs des Buttes-Chaumont', 'Les **Orgues de Flandre** : pour une tour, nous raisonnons par colonne de cuisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Orgues_Flandre_vus_depuis_Belv%C3%A9d%C3%A8re_Buttes_Chaumont_Paris_2.jpg'),
      },
      {
        nom: 'La place des Fêtes : la dalle, le marché, les sous-sols',
        texte: 'Des tours, une dalle, un marché et des parkings : la **place des Fêtes** superpose les usages. Un insecte noir dans un sous-sol et un insecte brun au dixième étage n’ont sans doute rien à voir. Nous traitons donc les deux signalements séparément, avec des pièges numérotés, avant d’annoncer quoi que ce soit au conseil syndical ou au bailleur.',
        photo: photoVille('paris-19', 'place-des-fetes.jpg', 'Les tours d’habitation de la place des Fêtes', 'La **place des Fêtes** : le sous-sol et les étages se contrôlent comme deux dossiers distincts.', 'DXR', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_des_F%C3%AAtes,_Paris_19e_20140427_1.jpg'),
      },
      {
        nom: 'La Mouzaïa : une maison, un jardin, un seul décideur',
        texte: 'Entre ses grilles et ses jardins, la villa du Progrès paraît loin des tours. L’Insee compte **1 339 maisons** dans le 19e, sur plus de cent mille logements. Leur avantage est simple : pas de colonne partagée avec vingt voisins. Leur point faible aussi : appentis, abri à poubelles, porte de jardin laissée ouverte l’été. Nous distinguons d’abord la vraie blatte de l’insecte de jardin entré par erreur.',
        photo: photoVille('paris-19', 'villa-du-progres.jpg', 'La ruelle pavée de la villa du Progrès, ses grilles, ses maisons et ses jardins, dans le quartier de la Mouzaïa', 'La **villa du Progrès** : dans une maison, l’inspection inclut le seuil et l’abri à poubelles.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1200540_Paris_XIX_villa_du_Progr%C3%A8s_rwk.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq : quand l’adresse flotte',
        texte: 'Terminé en **1837**, le canal accueille des bateaux amarrés, dont certains servent de scène, de café ou de logement. À bord, tout est compact : le coin cuisine touche la couchette et chaque coffre cache un tuyau. Nous y privilégions le gel et la vapeur, avec un repérage des fonds et des cloisons. Pensez à nous indiquer le quai et la façon de monter à bord.',
        photo: photoVille('paris-19', 'canal-de-l-ourcq.jpg', 'Le canal de l’Ourcq bordé d’arbres, de bateaux amarrés et d’immeubles', 'Le **canal de l’Ourcq** : sur une péniche habitée, chaque coffre est une cachette à ouvrir.', 'Heidi Meudt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_Paris_July_2026_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Blatte de cuisine ou blatte de local technique ? L’identifier avant d’alerter la résidence du 19e',
    intro: 'Un message au gardien pèse davantage quand il nomme le bon insecte. « Il y a des bêtes » ne déclenche pas la même chose que « trois blattes germaniques sous l’évier du quatrième ». Quatre images pour écrire la seconde phrase.',
    items: [
      {
        nom: 'La germanique : l’habituée des cuisines',
        texte: 'Brun clair, **13 à 16 mm**, deux bandes sombres juste après la tête. Elle vit à l’intérieur, là où il fait tiède et où l’eau n’est pas loin : dessous d’évier, moteur de réfrigérateur, salle de bains. Dans une tour, c’est elle que l’on croise en étage. Si vous hésitez avec une autre espèce, notre article sur le [petit cafard marron clair](/blog/petit-cafard-marron-clair) détaille les ressemblances.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : en étage, c’est la première suspecte.' },
      },
      {
        nom: 'L’orientale : celle des niveaux bas',
        texte: 'Presque noire, luisante, longue de **18 à 29 mm**, elle marche sans se presser et ne vole pas. Caves, canalisations, égouts : elle se tient dans les parties fraîches et humides. Quand elle apparaît au rez-de-chaussée d’une résidence, le traitement de votre logement ne suffit pas. Le local d’où elle monte doit être ouvert, donc géré avec le syndic ou le bailleur.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : son signalement concerne le sous-sol autant que votre logement.' },
      },
      {
        nom: 'L’oothèque : le colis que la femelle garde sur elle',
        texte: 'Cet étui brun d’environ **6 mm** contient une trentaine d’œufs chez la germanique. La femelle le transporte jusqu’à l’approche de l’éclosion, puis le dépose près de l’abri. Un étui vide retrouvé au fond d’un placard raconte une naissance passée ; un étui plein annonce la suite. Gardez-le dans un sachet fermé, nous le regarderons ([reconnaître les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : un seul étui peut relancer toute une cuisine.' },
      },
      {
        nom: 'Les jeunes : la preuve que la colonie est sur place',
        texte: 'Trois millimètres, sombres, dépourvus d’ailes : les nymphes s’éloignent peu du lieu où elles sont nées. Un adulte isolé a pu voyager dans un sac. Cinq petits autour d’un tuyau désignent un refuge tout proche. C’est l’indice que nous attendons pour décider quelles portes voisines méritent une visite.',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : leur présence situe le refuge à quelques pas.' },
      },
    ],
  },
  local: {
    titre: 'De l’eau, des colonnes, une porte close : pourquoi les cafards s’accrochent dans un immeuble du 19e',
    paras: [
      '**L’eau, d’abord.** On surveille les miettes et on oublie la soucoupe sous la plante, le bac du réfrigérateur, la machine à laver dont le raccord suinte. Une blatte qui trouve à boire sous l’évier n’a aucune raison de déménager. Lors d’une visite, nous passons la main sous chaque joint avant de sortir la lampe. Réparer une goutte ne tue pas une colonie, mais cela l’oblige à sortir plus loin, donc à croiser l’appât.',
      '**La colonne, ensuite.** Dans un immeuble collectif, les cuisines et les salles d’eau s’alignent, et les tuyaux traversent les planchers. Si le tour du tuyau n’a pas été rebouché, l’étage au-dessus n’est plus une frontière. Un locataire peut suivre toutes les consignes et revoir des insectes, simplement parce que l’appartement voisin continue d’en produire. Nous n’y voyons ni négligence ni fatalité : il manque une porte dans le programme.',
      '**La porte close.** Le 19e comptait **9 655 logements vacants** au recensement de 2023. Un logement vide n’est pas forcément infesté, loin de là. Mais personne n’y pose de piège, personne n’y remarque rien, et un siphon asséché ouvre un passage. Quand les captures désignent un appartement inoccupé, nous l’écrivons noir sur blanc dans le compte rendu, afin que le bailleur ou le syndic organise l’accès.',
      '**Le temps, enfin.** Un locataire HLM du 19e occupe son logement depuis **18,4 ans** en moyenne. Au fil des années, on s’habitue à un meuble que l’on ne bouge plus, à une plinthe décollée, à deux insectes chaque été. Cette patience complique le diagnostic : l’infestation « nouvelle » a parfois une histoire. Racontez-la-nous, même si elle commence par un autre traitement qui n’a pas marché.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 19e (75019) : une carte, des clés, du gel, puis un comptage',
    etapes: [
      { t: 'La carte : qui a vu quoi, et où', x: 'Pour un appartement, une photo et l’étage suffisent. Pour une résidence, nous dressons la liste des signalements par bâtiment et par colonne. Le devis est gratuit ; un **T1 ou un T2 se traite dès 120 € TTC**, un immeuble se chiffre après cette lecture ([détail des tarifs](/tarifs/cafards)).' },
      { t: 'Les clés : obtenir les bons accès', x: 'Un traitement réussi commence par une date affichée assez tôt. Nous proposons au gardien ou au syndic un texte court pour les halls : jour, créneau, ce qu’il faut dégager sous l’évier. Les absents peuvent confier leurs clés à une personne de confiance.' },
      { t: 'Le gel : au plus près de l’eau', x: 'Le technicien place le **gel appât** autour des arrivées d’eau, des charnières et des moteurs. La **vapeur sèche** nettoie les joints encombrés, avant le gel et jamais dessus. Une pulvérisation professionnelle ciblée complète le dispositif dans un local technique ou une pièce très atteinte.' },
      { t: 'Le comptage : prouver la baisse', x: 'Chaque piège porte un numéro et une date. Au contrôle prévu par le devis, le traitement est jugé sur des chiffres : nous comparons les relevés, reprenons les points encore actifs et colmatons les passages libérés. L’attestation remise décrit les locaux visités ; la **garantie d’un an** suit.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 19e (75019) : cinq situations types, de la péniche à la tour',
    cas: [
      { t: 'Situation type : la péniche habitée au bord de l’Ourcq', x: 'Imaginons un coin cuisine de trois mètres, un évier contre la coque et des blattes qui sortent d’un coffre à provisions. Nous vidons le coffre, passons les charnières à la vapeur et glissons le gel derrière l’habillage. Le propriétaire surveille ensuite deux pièges, l’un à l’avant, l’autre près du moteur du réfrigérateur.' },
      { t: 'Situation type : trois appartements traités, et toujours des blattes au sixième', x: 'Dans une tour, trois locataires ont agi chacun de leur côté, à un mois d’intervalle. Les relevés montrent que les captures remontent du cinquième, où personne n’a rien demandé. Une visite groupée de la colonne, un traitement le même jour, et la conversation change de ton dans l’ascenseur.' },
      { t: 'Situation type : le bar du quai qui lave tard', x: 'Les verres sortent chauds, l’eau stagne sous la machine et la grille de sol n’est jamais soulevée. Nous intervenons à la fermeture, machine froide. La grille est nettoyée, l’appât posé hors des zones de contact alimentaire, et le relevé rejoint le classeur d’hygiène.' },
      { t: 'Situation type : la maison de la Mouzaïa et l’insecte du seuil', x: 'Une famille trouve un insecte brun près de la porte du jardin, trois soirs de suite. La photo montre une espèce d’extérieur, attirée par la lumière. Aucun traitement n’est nécessaire : un bas de porte et une ampoule éteinte suffisent. Nous le disons, et le déplacement n’a pas lieu.' },
      { t: 'Situation type : le foyer avec cuisine commune', x: 'Une vingtaine de résidents, quatre plaques, des casiers individuels. La colonie loge derrière le réfrigérateur collectif et visite les casiers la nuit. Nous fixons avec le gestionnaire une heure de fermeture de la cuisine, traitons les appareils un par un, puis remettons une affiche de consignes en phrases courtes.' },
    ],
  },
  quiPaie: {
    titre: 'HLM, bail privé, copropriété, péniche : qui s’occupe des cafards à Paris 19e ?',
    paras: [
      'Dans le 19e, **70,0 % des ménages sont locataires** (Insee). Pour eux, la règle de départ est écrite dans la loi du 6 juillet 1989, article 6 : le logement doit être remis **exempt de toute infestation d’espèces nuisibles et parasites**. Elle vaut pour un bailleur social comme pour un particulier. Prévenez-le par un courrier ou un message daté, avec l’étage, la pièce et vos images, puis conservez la réponse.',
      'Dans un ensemble social, un contrat d’entretien peut déjà prévoir des passages. Demandez au gardien la date du prochain et la liste des logements visités ; signalez aussi si votre porte n’a pas été ouverte la dernière fois. La désinsectisation des **parties communes** figure parmi les charges récupérables (service-public.fr). Pour comprendre une ligne de votre décompte, l’**ADIL** vous reçoit ou vous répond gratuitement.',
      'En copropriété, le **syndic** décide pour la gaine, le local à déchets et le sous-sol ; chaque copropriétaire décide chez lui. Sur un bateau-logement que vous possédez, vous êtes seul maître à bord, y compris pour le devis. Si un désaccord s’installe, un **conciliateur de justice** peut aider à trouver un accord, sans rendre de jugement. Vous trouverez d’autres cas dans notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les cafards à Paris 19e ?', a: 'Un studio ou un deux-pièces se traite **dès 120 € TTC**. Pour un logement plus grand, une péniche, un restaurant ou une cage d’escalier, le devis gratuit s’établit sur photos ou après visite. Il indique les passages prévus : comparez toujours ce point entre deux propositions, pas seulement le total ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Mon bailleur HLM fait déjà passer une entreprise : pourquoi ai-je encore des cafards ?', a: 'Plusieurs raisons sont possibles : un voisin absent ce jour-là, un gel recouvert par un produit ménager, un tour de tuyau resté ouvert. Demandez quels logements ont été visités et à quelle date. Notez ensuite vos observations pendant deux semaines. Ce relevé permet au bailleur de reprendre la bonne colonne plutôt que de repasser partout.' },
    { q: 'Traitez-vous les cafards sur une péniche habitée du bassin ou du canal ?', a: 'Oui, les péniches habitées font partie de nos interventions. Envoyez des photos du coin cuisine, des coffres et de l’accès à bord. Nous privilégions le gel en très petites quantités et la vapeur sèche sur les charnières. Le devis tient compte de la taille du bateau et de la durée d’inspection des cloisons.' },
    { q: 'Le bassin et les canaux amènent-ils des blattes dans les immeubles du 19e ?', a: 'Nous n’avons aucune donnée qui le montre. La blatte germanique vit dans les bâtiments chauffés ; l’orientale occupe caves et canalisations. Un appartement qui donne sur l’eau n’est donc pas condamné. Ce qui compte se trouve à l’intérieur : siphon sec, raccord qui goutte, passage de tuyau ouvert.' },
    { q: 'J’habite au quinzième étage d’une tour : comment des cafards sont-ils arrivés si haut ?', a: 'Pas forcément en grimpant depuis la cave. Un carton de courses, un appareil acheté d’occasion ou un meuble récupéré peut les déposer directement chez vous. Ils peuvent aussi venir du palier voisin par une gaine. Les pièges posés de chaque côté du tuyau nous disent laquelle de ces pistes est la bonne.' },
    { q: 'Je suis le seul de ma colonne à me plaindre : faut-il visiter les autres appartements ?', a: 'Pas systématiquement. Si vos pièges ne prennent rien contre la gaine et que le foyer est derrière votre four, votre logement suffit. Si les captures se concentrent autour des tuyaux, nous recommandons de contrôler les cuisines qui touchent la vôtre. Le constat précède la demande, ce qui aide à convaincre.' },
    { q: 'Le vide-ordures de mon immeuble peut-il abriter des cafards ?', a: 'Oui, si le conduit est encore en service et mal nettoyé : il offre des restes, de l’obscurité et une liaison entre étages. Tenez la trappe propre et fermée, et n’y jetez rien qui coule. Son nettoyage et son traitement relèvent des parties communes, donc du syndic ou du bailleur.' },
    { q: 'Je vis dans une maison de la Mouzaïa : dois-je craindre les cafards venus du jardin ?', a: 'Pas au premier insecte aperçu : plusieurs espèces de jardin ressemblent à une petite blatte et ne s’installent pas dans une cuisine. Prenez une photo de dos, bien nette, avant de vaporiser quoi que ce soit. Une observation répétée près d’un évier ou d’un local humide, en revanche, mérite une inspection ([insectes confondus avec les cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Mon restaurant près de la Villette travaille midi et soir : quand intervenir ?', a: 'Après le service du soir ou avant l’arrivée des livraisons, selon la taille de la cuisine. Les appareils doivent être froids et les denrées couvertes. Prévenez la personne qui ferme : c’est elle qui sait où l’eau s’accumule et quel meuble n’a pas bougé depuis des mois.' },
    { q: 'Le marché de la place des Fêtes peut-il expliquer des cafards chez moi ?', a: 'Une blatte peut voyager dans un cageot, mais rien ne permet d’accuser un marché. Adoptez un geste simple : transvasez les légumes dans vos propres sacs et descendez les cagettes tout de suite. Si vous voyez plusieurs jeunes dans la cuisine, cherchez plutôt un refuge installé depuis quelques semaines.' },
    { q: 'Une réunion de locataires peut-elle faire avancer un traitement collectif ?', a: 'Oui, à condition d’arriver avec des faits. Une feuille avec l’étage, la date et la photo de chacun convainc mieux qu’un débat. L’amicale ou le conseil syndical peut ensuite demander un passage groupé. Évitez d’afficher des noms : l’objectif est d’obtenir des portes ouvertes, pas de désigner un coupable.' },
    { q: 'Dois-je être présent pendant l’intervention dans mon logement du 19e ?', a: 'Une personne majeure doit pouvoir ouvrir et recevoir les consignes. Un voisin ou un membre de la famille convient, si vous nous avez prévenus. Pour une pose de gel, vous pouvez rester dans une autre pièce. Une pulvérisation impose de sortir, puis d’aérer selon la durée indiquée par le technicien.' },
    { q: 'Puis-je laver ma cuisine après la pose du gel ?', a: 'Oui, les plans de travail et le sol se nettoient comme d’habitude, en contournant les points d’appât. Ne passez pas l’éponge dans les charnières ni derrière l’évier. Les sprays ménagers très parfumés sont à éviter autour du gel, car l’insecte pourrait s’en détourner et le traitement perdrait son intérêt.' },
    { q: 'Pourquoi trouve-t-on des blattes mortes plusieurs jours après la visite ?', a: 'Parce que l’appât agit après avoir été mangé, puis touche d’autres insectes dans le refuge. Ramassez-les avec du papier et jetez-les dans un sac fermé. Leur nombre diminue au fil des jours. Selon l’université de Californie, une baisse nette demande sept jours ou davantage.' },
    { q: 'Le gel convient-il dans un logement où vivent un bébé et un chat ?', a: 'Oui, à condition de bien le placer : dans des fentes, derrière des caches ou en hauteur, hors de portée des mains et des pattes. Dites-nous où l’enfant joue et où l’animal mange. Certains emplacements seront alors remplacés par une boîte fermée ou par la vapeur. Les consignes vous sont laissées par écrit.' },
    { q: 'Une fumigation vendue en magasin peut-elle vider un appartement de ses cafards ?', a: 'Non, n’y comptez pas : elle atteint mal les fentes et pousse les survivants vers d’autres cachettes, parfois chez le voisin. Elle peut aussi souiller les surfaces où nous poserons ensuite le gel. Si vous en avez déjà utilisé une, dites-le sans gêne : nous adaptons les emplacements ([ce que vaut un fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards transmettent-ils des maladies ou aggravent-ils l’asthme ?', a: 'Pour l’asthme, oui : leurs allergènes peuvent l’aggraver. Ils circulent aussi entre les déchets et les aliments, ce qui suffit à justifier une réaction. En cas de gêne respiratoire, parlez-en à votre médecin : notre rôle s’arrête à l’élimination des insectes et aux conseils de nettoyage après le traitement.' },
    { q: 'Que faire en urgence si des cafards sortent en plein jour dans ma cuisine ?', a: 'Filmez, fermez les aliments et n’utilisez aucun insecticide. Une présence diurne peut signaler un refuge très occupé ou dérangé par des travaux. Appelez-nous ensuite : nous vous donnons un premier avis au téléphone et un créneau selon les disponibilités, y compris le dimanche.' },
    { q: 'Couvrez-vous aussi les arrondissements et communes qui touchent le 19e ?', a: 'Oui. À l’ouest, nous traitons les cafards à [Paris 10e](/cafards/paris-10) et à [Paris 18e](/cafards/paris-18) ; au sud, à [Paris 20e](/cafards/paris-20) ; de l’autre côté du périphérique, aux [Lilas](/cafards/les-lilas). Pour le reste de la capitale, consultez la page [cafards à Paris](/cafards/paris).' },
    { q: 'Quels renseignements préparer avant de vous appeler pour une résidence entière ?', a: 'Le nombre de bâtiments, d’étages et de logements par palier, la date du dernier passage et les locaux communs accessibles. Ajoutez deux ou trois photos prises chez les habitants concernés. Avec cela, au **07 68 07 72 19** ou par WhatsApp, nous pouvons proposer un ordre de visite cohérent.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P19,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Paris 19e (75019) : ce que les habitants d’une résidence doivent savoir, en sept points',
      points: [
        '**Signaler** : une photo, un étage, une date, envoyés au bailleur ou au syndic par écrit.',
        '**Tarif** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour tout le reste ([voir les tarifs](/tarifs/cafards)).',
        '**Eau** : un siphon qui goutte entretient une colonie, réparez-le sans attendre.',
        '**Colonne** : dessus, dessous et côtés se contrôlent avant de traiter tout un bâtiment.',
        '**Péniche** : nous montons à bord, avec le gel et la vapeur plutôt qu’une pulvérisation large.',
        '**Délai** : une semaine au moins avant une nette amélioration, puis un comptage.',
        '**Trace** : attestation des locaux visités et garantie d’un an.',
      ],
    },
    barometre: 'Les chiffres du logement cités plus haut décrivent le 19e tel que l’Insee l’a recensé. Ils disent qui habite où, dans quel type de bâtiment, depuis combien d’années. Aucun ne mesure une infestation, et nous n’en déduisons rien sur un immeuble précis : pour cela, il faut des pièges et une visite.',
    interventionNote: 'Voici des images de nos passages en Île-de-France. Regardez surtout les endroits photographiés : tours de tuyaux, dessous d’appareils, coins de placard. Ce sont ceux que nous ouvrirons aussi chez vous. Le service est présenté en entier sur la page [cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Appartement, local commun, bateau : le traitement anti-cafards qui convient à chaque lieu du 19e',
      intro: 'Une méthode efficace dans une cuisine de quatre mètres carrés peut être un mauvais choix dans une chaufferie. Nous partons du lieu, puis nous choisissons l’outil.',
      items: [
        { t: 'Dans la cuisine d’un appartement', x: 'Le **gel appât** passe en premier. L’université de Californie le juge plus performant que les pulvérisations. Il se dépose par points minuscules, sans vider toute la pièce ni déplacer la famille.' },
        { t: 'Dans un appareil encrassé', x: 'La **vapeur sèche** décolle les graisses et atteint les insectes tapis dans les joints. Elle sert surtout sur les portes de four, les charnières et les pieds de meubles, avant toute pose d’appât.' },
        { t: 'Dans un local à déchets ou une chaufferie', x: 'Un **insecticide professionnel**, appliqué en bande étroite au bas des murs, a ici sa place, surtout face à la blatte orientale. Seul un technicien **Certibiocide** l’utilise, porte fermée et affichage posé.' },
        { t: 'Sur un bateau', x: 'L’espace réduit impose de la retenue. Appât protégé, vapeur localisée, pièges numérotés : la combinaison se surveille facilement et laisse la cabine utilisable après les consignes d’usage.' },
        { t: 'Autour des tuyaux, partout', x: 'Le **colmatage** intervient quand les captures ont chuté. Collerette, mastic ou mousse selon l’ouverture, en gardant accessibles les vannes et les compteurs.' },
      ],
    },
    pourquoi: {
      titre: 'Face aux cafards du 19e, ce que notre société de désinsectisation sait organiser',
      items: [
        { t: 'Un ordre de passage', x: 'Nous proposons quelles portes ouvrir d’abord, au lieu de facturer une visite générale par principe.' },
        { t: 'Des affiches prêtes à poser', x: 'Le gardien reçoit un texte simple, avec la date et les trois gestes attendus des habitants.' },
        { t: 'Un compte rendu exploitable', x: 'Logements visités, portes restées fermées, pièges positifs : le bailleur sait où reprendre.' },
        { t: 'Le traitement d’un seul logement aussi', x: 'Vous n’avez pas besoin d’attendre l’accord de toute la tour pour faire examiner votre cuisine.' },
        { t: 'Une réponse honnête sur les faux cafards', x: 'Si votre photo montre un insecte de jardin, nous vous le disons et nous ne nous déplaçons pas.' },
        { t: 'La même équipe à terre et à bord', x: 'Tour, maison, commerce ou péniche : un technicien certifié adapte son matériel à l’espace disponible.' },
      ],
    },
    attente: {
      titre: 'Un passage anti-cafards est affiché dans votre hall du 19e : comment vous y préparer',
      faire: [
        'Vider le **placard sous l’évier** et poser les produits dans un bac.',
        'Resserrer ou signaler tout **raccord qui goutte**.',
        'Laisser un **accès libre** derrière le réfrigérateur et la machine à laver.',
        'Confier la **clé** à une personne sûre si vous êtes absent.',
        'Noter l’**heure et la pièce** de chaque observation.',
      ],
      eviter: [
        'Refuser le passage parce que vous **n’avez rien vu**.',
        'Laver les placards à la **javel** juste après la pose du gel.',
        'Jeter un **meuble habité** dans le local commun sans l’emballer.',
        'Laisser de l’**eau stagner** dans l’évier toute la nuit.',
        'Allumer un **fumigène** la veille pour « aider ».',
      ],
      note: 'Votre voisin s’inquiète pour sa salle de bains ? Transmettez-lui notre article sur les [cafards dans la salle de bain et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'Un appartement se chiffre vite, une résidence demande un plan. Dans les deux cas, le devis est gratuit et vous savez avant de signer combien de passages sont prévus, quels locaux sont inclus et ce qui se passe si une porte reste fermée. Le soir et le week-end ne changent rien au tarif.',
    garantie: {
      titre: 'Garantie d’un an dans un immeuble du 19e : que se passe-t-il si les cafards reviennent ?',
      paras: [
        'Commencez par relire la date de la dernière visite. Pendant les premières semaines, quelques nymphes nées d’un étui caché peuvent encore sortir. Si les observations continuent après le contrôle, prévenez-nous avec une photo et l’emplacement du piège. La **garantie d’un an** couvre la reprise du traitement dans les locaux que nous avons traités.',
        'Quand les captures montrent une arrivée par la gaine, reprendre votre cuisine ne servirait qu’à gagner quelques semaines. Nous transmettons alors un relevé que vous pouvez joindre à votre courrier au bailleur ou au syndic. Il précise les appartements à vérifier et explique pourquoi, sans citer d’occupant.',
      ],
    },
    pros: {
      titre: 'Restaurants des quais, hôtels, foyers, Ehpad et bailleurs du 19e : la lutte contre les cafards au quotidien',
      intro: 'L’Insee recense **25 hôtels et 2 463 chambres** dans l’arrondissement. Le règlement (CE) 852/2004 demande par ailleurs aux exploitants du secteur alimentaire des procédures contre les nuisibles. Le bon rythme de suivi dépend du lieu.',
      items: [
        { t: 'Bars et restaurants du bassin', x: 'Plonge, siphons de sol, arrière-bar, poubelles de tri : nous numérotons les pièges et datons les relevés. L’article sur le [plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) explique comment les classer.' },
        { t: 'Hôtels et résidences de tourisme', x: 'Kitchenettes, office d’étage, local à bagages. Une chambre signalée se bloque, puis se contrôle avec ses voisines avant d’être remise en vente.' },
        { t: 'Foyers et Ehpad', x: 'Les horaires suivent les repas et les soins. Nous convenons d’un référent, et les produits sont choisis selon la présence des résidents.' },
        { t: 'Bailleurs et syndics', x: 'Plan des colonnes, planning d’accès, liste des absents, attestation par bâtiment : le dossier permet de décider du passage suivant.' },
      ],
    },
    prevention: {
      titre: 'Garder une cuisine du 19e trop sèche pour les cafards : cinq gestes',
      items: [
        { t: 'Le coup de chiffon du soir', x: 'Évier, égouttoir, plan de travail : essuyés avant la nuit, ils n’offrent plus d’abreuvoir. Trente secondes suffisent.' },
        { t: 'Le bac oublié du réfrigérateur', x: 'Certains modèles recueillent l’eau de dégivrage dans un bac tiède, à l’arrière. Videz-le et regardez ce qui s’y promène.' },
        { t: 'L’eau dans les siphons peu utilisés', x: 'Douche d’appoint, lave-mains, buanderie : faites couler un filet d’eau de temps à autre pour que le siphon ne s’assèche pas.' },
        { t: 'Les objets trouvés dans le local', x: 'Un micro-ondes laissé près des bacs peut être habité. Inspectez-le dehors, vis et grilles comprises, ou laissez-le sur place.' },
        { t: 'Le message au gardien', x: 'Une ampoule grillée dans le local à déchets ou une grille descellée se signale. Un sous-sol entretenu protège aussi les étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 19e (75019) : un appel pour un logement, un quai ou toute une cage d’escalier',
      paras: [
        'Il existe plusieurs sortes d’**urgence** : un nourrisson qui rentre à la maison, un contrôle d’hygiène annoncé, des insectes aperçus dans la cuisine collective d’un foyer. Dites-nous laquelle est la vôtre dès le début de l’appel. Nous pouvons déjà vous indiquer quel appareil isoler et quel produit reposer sur l’étagère.',
        'Notre **exterminateur** se déplace chaque jour de la semaine, dimanche inclus, dans la limite des créneaux libres. Téléphonez au **07 68 07 72 19** ou envoyez vos images sur WhatsApp, avec le numéro du bâtiment, l’étage et le code. Pour une péniche, ajoutez le nom du quai.',
      ],
    },
    mairieNote: 'La mairie du 19e, place Roger-Madec, ne traite pas les cafards des logements. Votre premier contact reste le **bailleur**, privé ou social, et le **syndic** pour les communs. Si un immeuble se dégrade et que les courriers restent sans effet, la mairie peut vous orienter vers le service compétent de la Ville.',
  },
}

export default fiche
