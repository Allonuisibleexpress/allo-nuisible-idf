// Mites en Seine-Saint-Denis (93) : page département écrite le 25/12/2026. Fil conducteur : l’ancienneté dans le logement (arrivée récente, installation, longue présence).
// Faits : Insee RP 2023 (département et communes), universités et textes publics cités dans lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('93', 'Seine-Saint-Denis')
const COMMUNES = { label: 'Insee, dossiers complets par commune : ancienneté d’emménagement, types de logements, statut d’occupation et hôtels des villes de Seine-Saint-Denis citées ici', url: 'https://www.insee.fr/fr/statistiques/2011101' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Depuis quand vivez-vous là ? En Seine-Saint-Denis, un ménage sur dix a emménagé il y a moins de deux ans, et près d’un sur deux occupe son logement depuis dix ans ou plus. Les mites profitent de l’un comme de l’autre : placard laissé par un inconnu, ou couverture que l’on n’a plus dépliée depuis longtemps. Votre ancienneté nous dit par où commencer.',
  societe: {
    titre: 'Société de désinsectisation en Seine-Saint-Denis (93) : l’histoire du logement mène aux mites',
    paras: [
      'Une infestation a toujours un début, et ce début laisse des traces. Un locataire arrivé au printemps ne possède pas les mêmes réserves qu’une famille installée depuis quinze ans. Le premier hérite parfois des recoins d’une cuisine qu’il n’a pas choisie ; la seconde peut avoir accumulé des boîtes, des tapis et des manteaux. Notre **société de désinsectisation** pose donc deux questions avant les autres : depuis quand habitez-vous ici, et depuis quand voyez-vous des **mites** ?',
      'La Seine-Saint-Denis réunit **1 704 316 habitants** dans **39 communes** (Insee, 2023). Les deux espèces qui nous occupent n’y suivent pas le même calendrier. La **mite alimentaire** se développe dans les denrées sèches et peut passer de l’œuf au papillon en 25 jours. La **mite des vêtements**, dont les larves mangent laine, soie, fourrure, plumes, feutre et cuir, prend entre un mois et deux ans. Une découverte récente peut ainsi cacher une histoire ancienne.',
      'Nos techniciens certifiés **Certibiocide** viennent de Saint-Maurice, dans le [Val-de-Marne](/mites/val-de-marne) voisin, chaque jour de la semaine, soirées comprises. Vous cherchez de l’aide pour un autre insecte ou pour des rongeurs ? Passez par [toutes nos interventions en Seine-Saint-Denis](/zones/seine-saint-denis). Pour les mites, retrouvez ci-dessous votre commune parmi huit secteurs, puis la période qui correspond à votre vie dans le logement.',
    ],
  },
  chiffres: [
    { valeur: '310 812', texte: 'ménages vivent en Seine-Saint-Denis dans le même logement depuis dix ans ou plus, soit 46,1 % : leurs placards ont une mémoire.', source: INSEE },
    { valeur: '71 996', texte: 'ménages ont emménagé depuis moins de deux ans, soit 10,7 % : pour eux, la question porte sur ce qui se trouvait là avant les cartons.', source: INSEE },
    { valeur: '15,2 % et 6,9 %', texte: 'd’arrivées de moins de deux ans : Saint-Ouen-sur-Seine d’un côté, Sevran de l’autre. L’écart mesure des emménagements, en aucun cas des insectes.', source: COMMUNES },
    { valeur: '1 mois à 2 ans', texte: 'pour le cycle d’une mite des vêtements : le trou que vous voyez aujourd’hui peut avoir commencé avant votre dernier hiver.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites en Seine-Saint-Denis : vos 39 communes, entre arrivées récentes et longues installations',
    intro: 'Chaque secteur associe des villes proches et une période de la vie d’un logement. Les parts citées proviennent de l’Insee : elles parlent des habitants, elles ne disent rien d’un risque de mites. Prenez le secteur comme un point de départ, et la page de votre commune comme une carte plus fine.',
    zones: [
      {
        nom: 'Saint-Ouen, Aubervilliers, Pantin, Saint-Denis : les premières semaines',
        texte: 'Les emménagements récents y tiennent une place particulière : **15,2 %** des ménages à [Saint-Ouen-sur-Seine](/mites/saint-ouen-sur-seine), 13,3 % à [Aubervilliers](/mites/aubervilliers), 12,9 % à [Pantin](/mites/pantin) et 11,7 % à [Saint-Denis](/mites/saint-denis). Quand on prend les clés, les meubles de cuisine sont vides et tout est encore visible. C’est le meilleur moment pour regarder les trous de fixation, le dessous des tablettes et le haut des murs. Un cocon découvert avant le premier paquet de pâtes n’a pas été apporté par vous, et une image prise ce jour-là le montrera.',
        photo: photoVille('pantin', 'canal-ourcq-quai.jpg', 'Le canal de l’Ourcq à Pantin, un petit bateau sur l’eau, une passerelle et des immeubles neufs le long des quais', 'Les **quais de l’Ourcq à Pantin** et leurs immeubles neufs : à l’arrivée, inspectez les placards avant d’y poser vos courses.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_@_Pantin_(28957801435).jpg'),
      },
      {
        nom: 'Montreuil, Bagnolet, Les Lilas, Le Pré-Saint-Gervais, Romainville : la première année',
        texte: 'Après les cartons vient l’ameublement. Un fauteuil chiné, un tapis offert, une couverture reprise à un proche : chaque textile a vécu ailleurs. [Bagnolet](/mites/bagnolet), [Montreuil](/mites/montreuil), [Les Lilas](/mites/les-lilas) et [Le Pré-Saint-Gervais](/mites/le-pre-saint-gervais) comptent entre 11,2 et 12,0 % d’arrivants de moins de deux ans ; [Romainville](/mites/romainville) se tient plus bas, à 8,8 %. Demandez-vous ce qui est entré dans la chambre depuis l’état des lieux. Cette courte énumération conduit parfois plus vite à la mite des vêtements que l’examen de toute la garde-robe.',
        photo: photoVille('montreuil', 'castors-clair-logis.jpg', 'Haie persistante taillée devant un petit immeuble à toit de tuiles, balcons à jardinières et grand arbre, lotissement des Castors du Clair-Logis à Montreuil', 'Le **Clair-Logis**, à Montreuil : un meuble rembourré ou un tapis reçu d’un proche se contrôle avant d’entrer dans la chambre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lotissement_Castors_Clair_Logis_Montreuil_Seine_St_Denis_1.jpg'),
      },
      {
        nom: 'Épinay, Villetaneuse, Stains, L’Île-Saint-Denis : quand on a pris ses habitudes',
        texte: 'Au nord-ouest, les nouveaux venus forment 9,5 % des ménages à [Villetaneuse](/mites/villetaneuse), 8,9 % à [Épinay-sur-Seine](/mites/epinay-sur-seine), 8,2 % à [Stains](/mites/stains) et 7,5 % à [L’Île-Saint-Denis](/mites/l-ile-saint-denis). Au bout de quelques années, chaque chose a sa place et l’on peut cesser de la regarder. La boîte de thé du fond, la farine achetée pour une fête, les graines de l’ancienne perruche risquent d’y rester. Contre la mite alimentaire, sortez ce qui n’a pas été ouvert depuis deux mois : c’est là que les fils de soie ont eu le temps de se former.',
        photo: photoVille('epinay-sur-seine', 'briques-saint-leu.jpg', 'Deux pavillons de brique rouge ornés de motifs en brique blanche, balconnets en fer forgé, haie et grille, route de Saint-Leu à Épinay-sur-Seine', 'Des **pavillons de brique à Épinay-sur-Seine** : à force d’habitude, un paquet oublié finit par faire partie du décor.', 'Tournevoile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89pinay_-_Briques_jumelles.jpg'),
      },
      {
        nom: 'Bobigny, La Courneuve, Le Bourget, Dugny : un locataire part, un autre arrive',
        texte: 'La location domine nettement dans ces quatre villes : 76,8 % des ménages à [Dugny](/mites/dugny), 74,2 % à [Bobigny](/mites/bobigny), 72,0 % à [La Courneuve](/mites/la-courneuve), 62,5 % au [Bourget](/mites/le-bourget). Le moment délicat se situe entre deux occupants. Une cuisine vidée peut garder des cocons, une moquette peut garder des larves. Le gestionnaire a tout intérêt à faire contrôler le logement pendant qu’il est libre : aucun meuble à déplacer, aucune denrée à protéger, et un nouvel habitant qui commence sans l’héritage du précédent.',
        photo: photoVille('bobigny', 'allee-des-pensees.jpg', 'Petite rue bordée de pavillons crépis de jaune à toits de tuiles, haies de lierre et palissade vert sombre, allée des Pensées à Bobigny', 'L’**allée des Pensées**, à Bobigny : maison ou appartement, l’entre-deux-locataires est le bon moment pour inspecter les rangements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Pens%C3%A9es_-_Bobigny_(FR93)_-_2021-05-20_-_1.jpg'),
      },
      {
        nom: 'Drancy, Le Blanc-Mesnil, Aulnay-sous-Bois : la maison qui passe d’une génération à l’autre',
        texte: 'Le pavillon occupe ici une part importante du bâti : 39,4 % des logements à [Aulnay-sous-Bois](/mites/aulnay-sous-bois), 35,3 % à [Drancy](/mites/drancy), 34,3 % au [Blanc-Mesnil](/mites/le-blanc-mesnil). Une maison transmise arrive avec ses armoires pleines. Avant de garder, de donner ou de vendre, passez en revue les lainages, les tapis et les édredons de plume. Cherchez les tubes de soie dans les coutures et les grains de la couleur de l’étoffe. Séparez les pièces atteintes dès la première armoire, sinon elles voyagent dans les sacs des frères et sœurs.',
        photo: photoVille('le-blanc-mesnil', 'allee-arc-en-ciel.jpg', 'Deux immeubles jaunes à balcons filants de part et d’autre d’un terre-plein d’herbe sèche planté d’arbres, allée de l’Arc-en-Ciel au Blanc-Mesnil', 'L’**allée de l’Arc-en-Ciel**, au Blanc-Mesnil : des affaires héritées peuvent quitter une maison pour un appartement, avec leurs larves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Arc_Ciel_-_Le_Blanc-Mesnil_(FR93)_-_2022-08-21_-_1.jpg'),
      },
      {
        nom: 'Sevran, Villepinte, Tremblay-en-France, Vaujours : dix ans de provisions et de saisons',
        texte: 'Dans la partie nord-est, on compte 6,9 % d’emménagements récents à [Sevran](/mites/sevran), 8,9 % à [Tremblay-en-France](/mites/tremblay-en-france), 9,0 % à [Villepinte](/mites/villepinte) et 11,2 % à [Vaujours](/mites/vaujours). Si vous changez de garde-robe deux fois par an sans vider le fond du meuble, des couches se forment. Le même raisonnement vaut pour le garage, si l’on y met un sac de croquettes devant l’ancien. Remontez les couches : ce qui se trouve derrière est plus vieux que ce qui se trouve devant, et c’est par l’arrière qu’il faut ouvrir.',
        photo: photoVille('villepinte', 'avenue-du-parc.jpg', 'Des immeubles clairs de cinq étages et des arbres taillés en têtard le long de l’avenue du Parc à Villepinte', 'L’**avenue du Parc**, à Villepinte : dans un logement occupé de longue date, le fond des placards se vérifie en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Parc_-_Villepinte_(FR93)_-_2023-04-08_-_1.jpg'),
      },
      {
        nom: 'De Noisy-le-Sec à Livry-Gargan : on vend, on achète, on déménage dans la même rue',
        texte: 'Les rythmes varient d’une commune à la suivante : 12,8 % d’arrivées récentes aux [Pavillons-sous-Bois](/mites/les-pavillons-sous-bois), 12,5 % au [Raincy](/mites/le-raincy), 12,1 % à [Rosny-sous-Bois](/mites/rosny-sous-bois), 11,0 % à [Livry-Gargan](/mites/livry-gargan), 10,2 % à [Villemomble](/mites/villemomble), puis 9,1 % à [Bondy](/mites/bondy) comme à [Noisy-le-Sec](/mites/noisy-le-sec). Un déménagement court invite à tout embarquer sans tri, puisque le trajet est bref. Prenez pourtant le temps d’ouvrir les denrées et de laver les lainages avant de remplir les cartons : vous éviterez d’installer les mites à la nouvelle adresse.',
        photo: photoVille('livry-gargan', 'allee-joinville.jpg', 'Pavillons à toits de tuiles brunes avec lucarne et cheminée derrière des haies taillées, un muret de pierre, un portail vert et un bouleau, allée de Joinville à Livry-Gargan', 'L’**allée de Joinville**, à Livry-Gargan : avant de changer de maison, on trie la cuisine et les lainages, pas après.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Joinville_-_Livry-Gargan_(FR93)_-_2022-11-12_-_1.jpg'),
      },
      {
        nom: 'De Clichy-sous-Bois à Noisy-le-Grand : les annexes gardent tout',
        texte: 'À l’est, le bâti passe de 22,1 % de maisons à [Clichy-sous-Bois](/mites/clichy-sous-bois) et 23,8 % à [Noisy-le-Grand](/mites/noisy-le-grand) à 43,9 % à [Gagny](/mites/gagny), 56,3 % à [Montfermeil](/mites/montfermeil), 58,9 % à [Gournay-sur-Marne](/mites/gournay-sur-marne) et **66,5 %** à [Coubron](/mites/coubron). [Neuilly-Plaisance](/mites/neuilly-plaisance) en compte 38,1 %, [Neuilly-sur-Marne](/mites/neuilly-sur-marne) 17,7 %. Au fil des ans, une remise ou un grenier peut recevoir ce que l’on n’ose pas jeter. Un nid d’oiseau vide, un tapis roulé ou des graines périmées y composent une source discrète. Commencez l’inventaire par les objets les plus anciens, puis revenez vers ceux que vous utilisez.',
        photo: photoVille('coubron', 'chemin-hirondelles.jpg', 'Un chemin résidentiel de Coubron bordé de haies de laurier et de lierre, des maisons à lucarnes au fond', 'Le **chemin des Hirondelles**, à Coubron : derrière les lucarnes, un grenier peut abriter un tapis ou un nid délaissé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Hirondelles_-_Coubron_(FR93)_-_2022-10-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites du 93 : quatre photos, et ce que chacune raconte du passé',
    intro: 'Un insecte ne porte pas de date. Sa forme, sa cachette et l’ampleur des traces donnent pourtant une idée du chemin parcouru avant votre premier coup de téléphone.',
    items: [
      {
        nom: 'Un adulte aux ailes cuivrées : la suite est déjà prévue',
        texte: 'La mite de cuisine se reconnaît à la base claire de ses ailes et à leur extrémité couleur de cuivre. Quand vous la voyez, un premier cycle s’est déjà déroulé. Une ponte réunit de 100 à 300 œufs et l’éclosion demande de 2 à 14 jours. Plus les insectes se multiplient sous vos yeux, plus l’installation a de l’âge, rappelle l’université du Kentucky.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire adulte** : elle clôt un cycle et en prépare un autre, d’où l’intérêt de retrouver l’aliment.' },
      },
      {
        nom: 'Un adulte desséché : un épisode passé, peut-être',
        texte: 'Trouvé sous un meuble de cuisine que l’on démonte, il peut dater de l’occupant d’avant comme du mois dernier. Seul, il ne prouve pas une activité en cours. Cherchez à côté ce qui bouge ou ce qui est frais : une larve blanc sale à rosée de 12 à 14 mm, un voile dans la semoule, un cocon intact à l’angle du plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : avant de conclure, vérifiez s’il existe des larves vivantes dans les denrées.' },
      },
      {
        nom: 'Un petit papillon doré : le calendrier lent',
        texte: 'Avec ses 7 à 10 mm et sa teinte unie, la mite des vêtements quitte peu l’ombre. L’adulte ne mange rien, la femelle dépose 40 à 50 œufs, et les larves se développent mieux vers 28 °C. Le voir dans une chambre occupée depuis peu amène à examiner le tapis ou le fauteuil rapporté ; dans une chambre ancienne, on ouvre plutôt les housses jamais déplacées.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète et dorée, elle peut accompagner un textile d’un logement à un autre.' },
      },
      {
        nom: 'Un col troué : la date reste à établir',
        texte: 'Une déchirure de fibre ne porte pas de tampon. Des tubes de soie et des crottes assorties au tissu désignent la mite des vêtements ; une larve crème bien vivante montre que l’affaire est en cours. Notez la dernière fois où le vêtement a été porté : cette information borne la période. Aucune soie, des mues, une larve velue ? Lisez plutôt [les étapes de vie de l’anthrène](/blog/cycle-de-vie-anthrene).',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : cherchez une larve vivante pour savoir si les mites mangent encore ou si le trou est ancien.' },
      },
    ],
  },
  local: {
    titre: 'Quatre âges d’un logement en Seine-Saint-Denis, quatre façons d’avoir des mites',
    paras: [
      '**Moins de deux ans : l’héritage.** Ces ménages vivent en moyenne dans 2,5 pièces (Insee). On sait encore ce que l’on a apporté : le regard se porte donc sur ce que le lieu contenait. Une étagère fixée au mur, une moquette, un placard de couloir appartiennent à l’histoire d’avant. Si les papillons apparaissent dans les premiers temps, écrivez la date avant d’écrire la liste des courses.',
      '**De deux à neuf ans : l’accumulation.** Ils sont 291 138, répartis presque également entre deux à quatre ans et cinq à neuf ans. La famille peut s’agrandir, les réserves aussi : un manteau reçu trop grand, une couette de plumes gardée au cas où, de la farine achetée pour un gâteau jamais fait. Rien de tout cela n’est une faute. C’est simplement le moment où l’on cesse de savoir ce que contient chaque meuble.',
      '**Dix ans et plus : l’oubli.** La moyenne monte à 3,5 pièces, et la durée joue en faveur des larves, surtout dans la laine au repos. Un gilet mis chaque semaine court peu de risques ; celui d’une autre décennie en court davantage. Dans ces logements, nous ne demandons pas « qu’avez-vous acheté ? » mais « qu’est-ce que personne n’a touché depuis l’an dernier ? ». La réponse tient parfois en trois objets.',
      '**Le départ : la transmission.** Vider un logement, c’est parfois distribuer ce qu’il contenait. Un tapis peut partir chez une cousine à Bondy, des bocaux chez un voisin, un manteau dans une collecte. Contrôlez avant de donner. Une mite alimentaire et une mite des vêtements ne connaissent pas les baux : elles suivent le paquet ou l’étoffe. Un tri attentif protège donc aussi ceux qui reçoivent.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites en Seine-Saint-Denis (93) : quatre étapes, du récit au contrôle',
    etapes: [
      { t: 'Le récit', x: 'Appelez le **07 68 07 72 19** ou envoyez vos images par WhatsApp. Date d’arrivée, premier signe, travaux, objets récupérés : cinq phrases suffisent. Nous identifions l’espèce et chiffrons. Une pièce, cuisine ou penderie, est traitée **dès 120 € TTC** ; le logement complet passe par un devis gratuit ([prix d’une intervention anti-mites](/tarifs/mites)).' },
      { t: 'La vérification sur place', x: 'Le technicien confronte votre récit aux traces. Il examine les denrées les plus anciennes, les fibres animales, les fentes et la ligne haute des murs. Une explication peut tomber : le tapis soupçonné est sain, le vieux paquet de noix ne l’est pas. Le plan de traitement est fixé à ce moment-là.' },
      { t: 'L’élimination', x: 'Le foyer sort en premier. Viennent ensuite l’aspirateur, puis la vapeur sèche là où la matière l’accepte. Les textiles délicats sont orientés vers le froid. Un insecticide peut compléter, uniquement dans les fissures, derrière les meubles ou contre les plinthes. Vêtements, literie et nourriture n’en reçoivent pas.' },
      { t: 'La vérification dans le temps', x: 'Un piège à phéromones indique si des mâles circulent encore. Il accompagne le traitement sans le remplacer. Nous vous laissons des consignes et une attestation datée, utile avec un bailleur ou un syndic. La **garantie d’un an** démarre, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites en Seine-Saint-Denis (93) : cinq histoires types, de la remise des clés au départ',
    cas: [
      { t: 'Le jour des clés', x: 'Imaginons une locataire à Aubervilliers. Elle ouvre le placard haut : trois cocons et une aile cuivrée. Aucune de ses affaires n’est encore rangée. Elle photographie, écrit au propriétaire et garde ses provisions dans une caisse fermée. Le traitement se fait sur des étagères nues, puis elle range. Quelques jours de patience évitent un tri complet plus tard.' },
      { t: 'Le fauteuil des six premiers mois', x: 'Situation type à Montreuil : un siège garni de laine, rapporté d’un grenier familial, trône près du lit. Des trous se dessinent sur un châle posé dessus. L’examen porte sur les coutures du fauteuil, puis sur les textiles touchant son dossier. Le meuble peut être traité sans vider toutes les commodes.' },
      { t: 'La réserve des fêtes', x: 'Dans une cuisine de Stains, on imagine une étagère consacrée aux grandes tablées : farine, amandes, raisins secs, chocolat. Entre deux occasions, personne n’y touche. Des larves au plafond donnent l’alerte. On trie par date, on élimine les paquets atteints, on traite les rainures, et l’étagère repart avec des contenants à joint.' },
      { t: 'Les armoires d’une maison à vider', x: 'Trois enfants se partagent le contenu d’un pavillon de Gagny. Dans ce scénario, un manteau de fourrure et deux tapis portent des traces. L’exterminateur isole ces pièces, vérifie les meubles qui les entouraient et indique ce qui peut partir. Le partage attend un peu, mais aucune des trois adresses ne reçoit de larves.' },
      { t: 'Le meublé qui change d’occupant', x: 'Un bailleur de Rosny-sous-Bois prépare une nouvelle location. Imaginons un couvre-lit grignoté et une moquette sale sous la commode. Il profite du logement libre pour faire aspirer, passer la vapeur sèche et contrôler la kitchenette. L’attestation rejoint les papiers du bien, et l’état des lieux suivant s’appuie sur une base claire.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location dans le 93 : la date d’arrivée pèse dans la discussion',
    paras: [
      'La Seine-Saint-Denis compte **60,5 %** de ménages locataires, dont une moitié environ en logement HLM loué vide (Insee, 2023). Quand la mite survient longtemps après l’entrée dans les lieux, dans vos courses ou dans vos lainages, vous supportez en général le coût du traitement. Le bailleur n’est pas responsable d’un paquet de semoule acheté la semaine dernière.',
      'À l’entrée, le raisonnement s’inverse. La loi du 6 juillet 1989 (article 6) prévoit la remise d’un logement sans infestation d’espèces nuisibles ou parasites. Service-public.fr mentionne aussi l’absence d’animaux nuisibles parmi les critères du logement décent. Une photo datée du jour des clés, un message envoyé aussitôt et des placards restés vides donnent du poids à votre demande, sans garantir son issue.',
      'Couloirs, locaux communs et combles d’immeuble dépendent du gestionnaire. Leur désinsectisation compte parmi les charges récupérables, ce qui veut dire que le bailleur peut en demander le remboursement aux locataires. Pour préparer un courrier sans accuser personne, parcourez [nuisibles en location : la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie). Notre attestation constate, elle ne désigne pas un coupable.',
    ],
  },
  faq: [
    { q: 'Couvrez-vous toute la Seine-Saint-Denis pour un traitement contre les mites ?', a: 'Oui, les 39 communes, de L’Île-Saint-Denis à Coubron et de Tremblay-en-France à Noisy-le-Grand. Nous intervenons sept jours sur sept. Chaque ville possède sa propre page, avec ses quartiers et ses types de logements ; les huit secteurs ci-dessus y conduisent directement.' },
    { q: 'Je viens d’emménager dans le 93 et je vois des mites : sont-elles arrivées avec moi ?', a: 'Peut-être, peut-être pas. Regardez où elles se trouvent. Un cocon sous une étagère encore vide précède vos affaires ; une larve dans un paquet que vous avez transporté raconte l’inverse. Conservez des images des deux endroits. Le technicien peut vous aider à comparer, sans jurer d’une date exacte.' },
    { q: 'J’habite ici depuis vingt ans sans mites : pourquoi maintenant ?', a: 'Une entrée récente suffit : un achat contaminé, un tapis reçu, un nid abandonné sous le toit. Il se peut aussi que l’infestation ait couvé à bas bruit dans un meuble que l’on n’ouvrait plus. La mite des vêtements peut mettre jusqu’à deux ans à boucler son cycle, ce qui laisse passer deux hivers.' },
    { q: 'Que contrôler avant de signer un bail ou un état des lieux ?', a: 'Ouvrez les meubles de cuisine, éclairez leurs angles et passez le regard au ras du plafond. Dans les chambres, soulevez le bord de la moquette si elle se détache et inspectez le placard du couloir. Signalez par écrit tout cocon, toute larve ou tout papillon. Cinq minutes suffisent quand les pièces sont vides.' },
    { q: 'Les maisons de Montfermeil ont-elles plus de mites que les immeubles de Pantin ?', a: 'Rien ne permet de l’affirmer. Montfermeil compte 56,3 % de maisons, Pantin 94,7 % d’appartements : ces parts décrivent deux façons d’habiter. Un pavillon offre un grenier et un garage, un appartement met la cuisine près des chambres. L’objet infesté reste le vrai point commun.' },
    { q: 'Je rends mon logement : dois-je dire qu’il y a eu des mites ?', a: 'La franchise évite les malentendus. Indiquez la date du traitement et transmettez l’attestation au bailleur s’il la demande. Un logement soigné avant l’état des lieux de sortie vaut mieux qu’une découverte par l’occupant suivant. Si des papillons volent encore, faites intervenir pendant que les placards sont vides.' },
    { q: 'Comment préparer des cartons sans emporter les mites dans la prochaine maison ?', a: 'Séparez trois familles d’objets : denrées sèches, textiles de laine ou de plume, tout le reste. Les paquets ouverts se vérifient un par un. Les lainages se lavent selon leur étiquette, ou passent au nettoyage à sec. Écartez les pièces suspectes dans un sac clos, avec une étiquette, plutôt que de les mêler au linge.' },
    { q: 'Vendez-vous une prestation différente aux locataires HLM et aux propriétaires ?', a: 'Non, l’insecte et la méthode sont les mêmes. Seules les démarches changent : un locataire prévient son organisme si les mites étaient là à l’entrée ou si un local commun est atteint, un propriétaire décide seul pour son appartement. Dans les deux cas, le devis est gratuit et le tarif de base identique.' },
    { q: 'À partir de quel prix traitez-vous des mites en Seine-Saint-Denis ?', a: 'Le tarif débute à 120 € TTC pour une pièce, qu’il s’agisse d’une cuisine à Saint-Denis ou d’une penderie à Coubron. Plusieurs pièces, une maison ou un commerce : nous établissons un devis sans frais. L’intervention du dimanche ou du soir ne coûte pas davantage.' },
    { q: 'Un gestionnaire peut-il faire traiter un logement vide à Bobigny ou à La Courneuve ?', a: 'Oui, et l’absence de meubles simplifie la visite. Les cocons se voient mieux, les plinthes sont dégagées, aucune denrée n’est à écarter. Prévoyez l’accès, l’éclairage et le nom d’une personne joignable. L’attestation pourra accompagner la remise des clés au prochain occupant.' },
    { q: 'Que faire des vêtements hérités avant de les distribuer ?', a: 'Étalez-les sur un drap clair et regardez cols, coutures et revers. Ceux qui portent des larves ou des tubes soyeux passent à part. Lavage à chaud, sèche-linge, nettoyage à sec ou froid : la matière décide. Attendez la fin de cette étape avant de remettre un manteau à quelqu’un d’autre.' },
    { q: 'Combien de temps un paquet infesté peut-il passer inaperçu ?', a: 'Le cycle de la mite alimentaire peut durer seulement 25 jours, ou s’étirer jusqu’à 300 jours selon les conditions. Un aliment relégué au fond peut donc produire des papillons bien après son achat. La date limite imprimée ne vous dira rien là-dessus : seule l’ouverture du paquet renseigne.' },
    { q: 'Les mites alimentaires arrivent-elles au printemps ?', a: 'Pas particulièrement dans un logement chauffé. Le papillon a besoin d’une température d’environ 20 °C, ce qu’une cuisine peut offrir toute l’année. La reproduction continue alors en hiver. Fiez-vous donc aux traces plutôt qu’au calendrier : fils, grumeaux et larves comptent davantage que la saison.' },
    { q: 'Est-ce que chasser les papillons chaque soir finit par suffire ?', a: 'Non. L’université du Kentucky est claire : tuer les adultes laisse le problème entier tant que l’aliment infesté demeure. Les larves se nourrissent, montent, se transforment, et la relève arrive. Consacrez votre soirée à ouvrir les denrées anciennes, puis faites identifier l’insecte.' },
    { q: 'Peut-on garder un tapis de famille mangé par les mites ?', a: 'Cela dépend de l’étendue de l’attaque et de la solidité de la trame. Le technicien regarde les deux faces, puis choisit entre aspiration, vapeur sèche et froid selon la matière. Un trou ne se répare pas avec un traitement, mais l’activité des larves peut être arrêtée avant de confier le tapis à un restaurateur.' },
    { q: 'Que valent les remèdes transmis dans la famille, comme les boules et le cèdre ?', a: 'Ils ne règlent pas une infestation. Le cèdre est rarement efficace, selon l’université du Kentucky. D’anciennes boules contiennent du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008 : si vous en trouvez dans une armoire, ne les réutilisez pas. Conservez le meuble, écartez le produit.' },
    { q: 'Les mites transmettent-elles des maladies ou piquent-elles la nuit ?', a: 'Non pour la piqûre, et aucune maladie connue ne leur est attribuée. Une allergie demeure possible avec la mite des vêtements. Des boutons au réveil appellent une autre recherche, par exemple du côté des [punaises de lit en Seine-Saint-Denis](/punaises-de-lit/seine-saint-denis). Un médecin reste le bon interlocuteur pour la peau.' },
    { q: 'Le traitement oblige-t-il à quitter son logement ?', a: 'Tout dépend de la méthode retenue. L’aspiration et la vapeur sèche n’emploient aucun insecticide. Lorsqu’un produit est appliqué dans les fentes, le technicien vous indique le délai avant de réutiliser la pièce. Signalez dès l’appel la présence d’un bébé, d’une personne malade ou d’un animal.' },
    { q: 'À quel moment peut-on considérer que les mites sont parties ?', a: 'Lorsque les pièges de surveillance restent vides, que les denrées sont nettes et que les lainages ne montrent aucune trace nouvelle. Pour la mite des vêtements, gardez l’œil ouvert plus longtemps, car son cycle peut être lent. Une reprise pendant l’année de garantie se signale par simple appel.' },
    { q: 'Où m’adresser si je quitte la Seine-Saint-Denis pour un autre département ?', a: 'À nous également : toute l’Île-de-France est desservie. Vous trouverez une page pour [Paris](/mites/paris), les [Hauts-de-Seine](/mites/hauts-de-seine), le [Val-d’Oise](/mites/val-d-oise) et la [Seine-et-Marne](/mites/seine-et-marne). Si l’ancien et le nouveau logement sont concernés, parlez-en dans la même demande.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Mites en Seine-Saint-Denis (93) : sept repères selon votre ancienneté dans les lieux',
      points: [
        '**Vous arrivez** : inspectez les meubles vides et datez chaque photo.',
        '**Vous meublez** : contrôlez tapis, fauteuils et couvertures avant de les installer.',
        '**Vous êtes installé** : ouvrez d’abord les paquets les plus anciens.',
        '**Vous êtes là depuis longtemps** : dépliez la laine que personne ne porte.',
        '**Vous partez** : triez avant les cartons, pas dans le nouveau logement.',
        '**Vous voulez un prix** : dès 120 € TTC pour une pièce, devis gratuit pour le reste.',
        '**Vous voulez être suivi** : traitement garanti un an, nouveau passage si besoin.',
      ],
    },
    barometre: 'L’Insee sait depuis combien de temps les ménages occupent leur logement ; personne, dans ces données, ne compte les mites. Un taux élevé d’emménagements récents ne désigne donc pas une ville à éviter. Il rappelle seulement que des placards changent de mains. Pour comprendre l’insecte lui-même, voyez [comment naît une infestation dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Vous souhaitez connaître la méthode dans le détail avant de téléphoner ? Notre [page consacrée au service mites](/services/mites) la présente pour les deux espèces. Si votre insecte marche plus qu’il ne vole, essayez d’abord [notre aide à l’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-mites dans le 93 : cinq méthodes et le moment de chacune',
      intro: 'L’ordre compte autant que l’outil. Appliquer un produit avant d’avoir trouvé la source revient à repeindre un mur humide.',
      items: [
        { t: 'D’abord, le tri par ancienneté', x: 'On sort les denrées de la plus vieille à la plus récente, puis les lainages du moins porté au plus porté. Cette méthode simple fait apparaître la source plus vite qu’un rangement au hasard.' },
        { t: 'Ensuite, l’aspiration', x: 'Elle retire larves, soies et cocons des rainures, des charnières et du pourtour des tapis. Le sac plein part dehors dans la foulée. Un aspirateur rangé avec son contenu garderait ce que l’on vient d’extraire.' },
        { t: 'Puis, la vapeur sèche', x: 'Sa chaleur atteint des replis où un chiffon ne va pas. Le technicien l’emploie sur les supports adaptés, après un essai si la matière l’inquiète. Elle n’introduit aucun insecticide dans la pièce.' },
        { t: 'En parallèle, le froid', x: 'English Heritage préconise au moins deux semaines entre −18 et −20 °C pour un textile sous emballage étanche. Pour un petit sac de graines à −18 °C, l’université du Kentucky parle de quatre jours. Ne confondez pas les deux.' },
        { t: 'En complément, l’insecticide', x: 'Son usage reste local : fissures, arrière des meubles, base des murs. Il est décidé après l’inspection, appliqué par un technicien certifié, et tenu à distance de tout ce que l’on mange ou que l’on porte.' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à une société de désinsectisation en Seine-Saint-Denis : six appuis concrets',
      items: [
        { t: 'Un regard neuf', x: 'On ne voit plus le placard devant lequel on passe chaque matin. Le technicien, lui, le découvre et l’ouvre jusqu’au fond.' },
        { t: 'Un diagnostic avant le produit', x: 'Mite de cuisine, mite de penderie ou anthrène, la décision vient après l’identification, pas avant.' },
        { t: 'Un tarif annoncé', x: 'Le montant est communiqué avant l’intervention, à partir de vos photos ou d’un devis détaillé.' },
        { t: 'Une preuve datée', x: 'L’attestation peut accompagner un état des lieux, un échange avec le syndic ou un contrôle d’hygiène.' },
        { t: 'De la discrétion', x: 'Un véhicule sans marquage est possible sur demande : vos voisins n’ont pas à connaître le motif de la visite.' },
        { t: 'Un suivi sur douze mois', x: 'La garantie traverse les saisons, donc le moment où l’on range les pulls et celui où on les ressort.' },
      ],
    },
    attente: {
      titre: 'Se débarrasser des mites dans le 93 : quoi faire d’ici au rendez-vous ?',
      faire: [
        'Écrire **trois dates** : arrivée dans le logement, premier papillon, dernier objet rapporté.',
        'Ouvrir **les paquets les plus vieux** et fermer hermétiquement ceux qui sont sains.',
        'Garder **une larve ou un adulte** dans une petite boîte, pour l’identification.',
        'Mettre de côté **les textiles troués**, dans une housse que l’on ne rouvre pas au salon.',
        'Demander au propriétaire **ce que contenait la cuisine** avant votre arrivée.',
      ],
      eviter: [
        'Donner **des provisions ou des lainages** sans les avoir examinés.',
        'Repeindre ou reboucher **un angle à cocons** avant l’inspection.',
        'Accuser **l’ancien occupant** sans photo ni date.',
        'Multiplier **les aérosols** autour de la nourriture ou du lit.',
        'Remettre **un tapis atteint** à la cave avec l’idée d’y revenir plus tard.',
      ],
      note: 'Votre penderie est la seule touchée ? Lisez [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention). Vous hésitez entre deux papillons ? Voici [comment distinguer les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    },
    tarifsIntro: 'Que vous ayez reçu vos clés hier ou il y a trente ans, le point de départ est le même en Seine-Saint-Denis : 120 € TTC pour le traitement d’une pièce. L’ancienneté de l’infestation peut agrandir la zone à reprendre. Dans ce cas, un devis gratuit précise les pièces, la méthode et le total.',
    garantie: {
      titre: 'Garantie anti-mites d’un an : une page de plus dans l’histoire du logement',
      paras: [
        'Le traitement ouvre une nouvelle période, et nous restons à vos côtés pendant **un an**. Un papillon attardé peut naître d’un cocon qui nous avait précédés. Notez-le sans vous alarmer. Des captures qui augmentent ou une larve dans une denrée neuve sont en revanche de bonnes raisons de nous appeler.',
        'Nous reprenons alors l’enquête à partir de ce qui a changé : un meuble reçu, une chambre réaménagée, un voisin qui a trouvé la même chose. Un nouveau passage est organisé si besoin. Rangez l’attestation avec les papiers du logement, elle fixera la date de l’intervention pour vous et pour ceux qui viendront après.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bailleurs de Seine-Saint-Denis : dater le stock pour maîtriser les mites',
      intro: 'Dans une activité professionnelle, l’ancienneté porte un nom : la rotation. Ce qui stagne attire les ennuis. Nos [prestations pour les professionnels](/professionnels) s’organisent sur devis, y compris avant l’ouverture ou après la fermeture.',
      items: [
        { t: 'Alimentation, boulangerie, restauration', x: 'Repérez les sacs les plus anciens, isolez les suspects et gardez une trace des lots. Le règlement (CE) n° 852/2004 pose le cadre de l’hygiène des denrées. Notre traitement vise les fentes de la réserve, jamais les produits.' },
        { t: 'Hôtellerie', x: 'Le département dispose de 107 hôtels et 12 634 chambres au 1er janvier 2026 ; Tremblay-en-France en rassemble 2 197 (Insee). Couvertures de réserve et moquettes sous les lits se contrôlent avant la haute saison, chambre par chambre.' },
        { t: 'Vente de textiles et de seconde main', x: 'Chaque arrivage a un passé que l’on ignore. Une zone d’attente, un examen des coutures et une séparation des lainages limitent la propagation aux portants voisins.' },
        { t: 'Organismes bailleurs et agences', x: 'Un contrôle entre deux baux coûte moins de temps qu’un litige après l’installation. Joignez l’attestation à l’état des lieux et indiquez au nouvel occupant ce qui a été fait.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites en Seine-Saint-Denis : cinq rendez-vous dans l’année d’un logement',
      items: [
        { t: 'À l’emménagement', x: 'Aspirez les placards vides et leurs trous de fixation avant de les remplir. Ils ne seront plus jamais aussi accessibles.' },
        { t: 'À la fin de l’hiver', x: 'Lavez les lainages, puis placez-les en housse fermée. La transpiration attire les larves : un pull rangé sans nettoyage leur prépare un repas.' },
        { t: 'Avant l’été', x: 'Videz les fonds de farine, de semoule et de fruits secs. Une cuisine laissée seule plusieurs semaines n’a pas besoin de réserves entamées.' },
        { t: 'À la rentrée', x: 'Passez l’aspirateur sous les meubles lourds et sur l’envers des tapis. Regardez aussi la caisse de graines et le sac de croquettes, surtout s’ils datent du printemps.' },
        { t: 'Avant de donner', x: 'Un vêtement ou un aliment confié à un proche se vérifie comme un achat. Vous coupez la route des mites d’un foyer à l’autre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites en Seine-Saint-Denis (93) : quand la date ne peut pas attendre',
      paras: [
        'Un état des lieux dans quelques jours, un arrivage alimentaire infesté, une tenue de cérémonie attaquée : le calendrier crée l’**urgence** autant que l’insecte. Appelez au **07 68 07 72 19**, tous les jours, soir et week-end compris, sans majoration. Donnez l’échéance en premier, puis la ville et l’espèce si vous la connaissez.',
        'Pendant l’appel, votre exterminateur vous indique ce qui doit être isolé et ce qui peut rester en place. Ne videz pas tout au hasard : vous perdriez les indices sans atteindre les larves. Si l’**urgence** concerne la santé, par exemple une réaction allergique, contactez d’abord un médecin.',
      ],
    },
    mairieNote: 'Une mairie de Seine-Saint-Denis n’a pas vocation à traiter les mites d’un logement occupé. Adressez-vous au bailleur si elles vous attendaient à l’entrée, au syndic si un local commun est touché. Le service d’hygiène de la commune peut être alerté lorsqu’un immeuble dégradé ou un appartement abandonné pose un problème durable aux voisins.',
  },
}

export default fiche
