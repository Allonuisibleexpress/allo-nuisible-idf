// Cafards à Paris 12e (75012) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-12.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75112', 'Paris 12e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 12e Arrondissement (75112) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75112' }
const WIKI_P12 = wiki('12e arrondissement de Paris', 'limites, quartiers, bois de Vincennes, gares')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Du bois de Vincennes à la Bastille, le 12e est notre voisin immédiat : depuis Saint-Maurice, c’est le premier arrondissement de Paris que nous rejoignons. On y habite longtemps, en famille ou seul, dans des immeubles de toutes les époques. Les cafards y prennent donc aussi leurs habitudes, et notre travail consiste à les déloger sans bouleverser les vôtres.',
  societe: {
    titre: 'Société de désinsectisation à Paris 12e (75012) : vos voisins de l’autre côté du bois',
    paras: [
      'Le 12e rassemble **138 024 habitants**. Sa surface trompe : 16,37 km² sur la carte, mais une grande part revient au bois de Vincennes, et la population se concentre à l’ouest de celui-ci. L’arrondissement est limité au sud par la Seine, à l’est par **Saint-Mandé** et **Charenton-le-Pont**. Notre base de **Saint-Maurice** se trouve juste au-delà des arbres.',
      'Cette proximité ne remplace pas la méthode. Une **société de désinsectisation** doit d’abord comprendre le bâtiment, et le 12e en présente de tous les âges : 16 429 résidences principales datent d’avant 1919, 17 084 des années 1946 à 1970, 18 641 des années 1971 à 1990 (Insee). Une **blatte germanique** ne s’y déplace pas de la même façon selon qu’elle rencontre un plancher ancien, une gaine de béton ou une cloison de plaques.',
      'Nous venons sept jours sur sept, au même prix le samedi soir que le mardi matin. Pour un autre animal, l’arrondissement dispose de ses propres pages : [souris à Paris 12e](/souris/paris-12), [fourmis à Paris 12e](/fourmis/paris-12), [punaises de lit à Paris 12e](/punaises-de-lit/paris-12) et [dératisation à Paris 12e](/deratisation/paris-12).',
    ],
  },
  chiffres: [
    { valeur: '45,5 %', texte: 'des ménages du 12e occupent leur logement depuis dix ans ou plus (33 378 sur 73 308). Une cuisine équipée de longue date peut avoir des meubles que l’on n’a jamais déplacés.', source: INSEE },
    { valeur: '15 371', texte: 'résidences principales du 12e sont des HLM loués vides, soit 21,0 % du total. Pour ces locataires, la demande passe par le bailleur avant toute commande.', source: INSEE },
    { valeur: '12 à 18', texte: 'œufs par capsule de blatte orientale, laissée à proximité de la nourriture. Dans une cave, un vieux sac de graines ou de croquettes joue parfaitement ce rôle.', source: WIKI_ORIENTALE },
    { valeur: '3 mm', texte: 'environ à la naissance pour une blatte germanique : un jeune passe sous une plinthe mal jointe. D’où l’attention que nous portons aux finitions.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Du bois de Vincennes à Aligre : où se logent les cafards à Paris 12e',
    intro: 'Suivez notre route, d’est en ouest. Elle traverse **Bel-Air**, **Picpus**, **Bercy** et **Quinze-Vingts**, les quatre quartiers administratifs de l’arrondissement, et chaque halte appelle une vérification différente.',
    zones: [
      {
        nom: 'Bel-Air, entre le bois et la porte de Vincennes',
        texte: 'Près des arbres, un insecte brun sur un rebord de fenêtre n’est pas forcément un cafard de cuisine. La blatte germanique ne vit pas dans les feuilles mortes ; d’autres insectes bruns, si. Nous demandons donc une photo avant toute chose. Dans une maison (l’Insee n’en compte que 470 dans tout le 12e), l’examen porte aussi sur la cave, le seuil et l’évacuation du jardin, surtout si l’insecte est noir.',
        photo: photoVille('paris-12', 'sentier-des-merisiers.jpg', 'Grilles noires, mur enduit, arbuste touffu et maison à colombages au sentier des Merisiers', 'Le **sentier des Merisiers** : près d’un jardin, on identifie l’insecte avant de parler de traitement.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:F2615_Paris_XII_Sentier_des_Merisiers_rwk.jpg'),
      },
      {
        nom: 'Picpus et Reuilly, les immeubles familiaux',
        texte: 'Résidences, écoles, squares : on emménage ici pour rester. Dans une cuisine occupée depuis des années, l’arrière du four et le dessous des meubles bas n’ont parfois jamais revu la lumière. Nous retirons le bandeau du bas, aspirons les résidus et plaçons l’appât sur le chemin des insectes. Une poussette ou un vélo stockés dans la gaine palière se déplacent avant notre arrivée.',
        photo: photoVille('paris-12', 'jardin-de-la-gare-de-reuilly.jpg', 'Les massifs et les bancs du jardin de la Gare-de-Reuilly au pied d’un immeuble', 'Le **jardin de la Gare-de-Reuilly** : dans les cuisines familiales du secteur, nous commençons par ouvrir les plinthes.', 'O.Taris', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_de_la_Gare-de-Reuilly_01.jpg'),
      },
      {
        nom: 'Bercy, des chais aux résidences',
        texte: 'Le **parc de Bercy** a remplacé les anciens entrepôts de vins, et des immeubles récents l’entourent. Moderne ne signifie pas étanche : un faux plafond, un local de tri ou une trappe technique offrent des couloirs tièdes. Avec le gestionnaire, nous suivons les gaines depuis le local poubelles jusqu’aux cuisines, au lieu de traiter chaque porte au hasard.',
        photo: photoVille('paris-12', 'parc-de-bercy.jpg', 'Un bassin et sa passerelle dans le parc de Bercy, devant des immeubles', 'Le **parc de Bercy** et ses immeubles : l’inspection commence au local de tri, puis suit les gaines.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pond_in_the_Parc_de_Bercy.jpg'),
      },
      {
        nom: 'La gare de Lyon et le viaduc des Arts',
        texte: 'Hôtels, restaurants et bureaux se partagent les abords de la gare. Plus loin, les arches du **viaduc des Arts** accueillent commerces et terrasses. Quand un local est tout en profondeur, avec l’eau et le stock au fond, nous partons de l’arrière pour revenir vers la vitrine. Les machines à café et les vitrines réfrigérées sont ouvertes en second.',
        photo: photoVille('paris-12', 'viaduc-des-arts.jpg', 'Les arches en brique du viaduc des Arts et leurs terrasses, avenue Daumesnil', 'Le **viaduc des Arts** : sous une arche, nous inspectons du fond vers la vitrine.', 'David McSpadden', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Viaduc_des_arts,_Paris_23_May_2014.jpg'),
      },
      {
        nom: 'Aligre et le marché Beauvau',
        texte: 'Six jours sur sept, le **marché d’Aligre** réunit une halle couverte et des étals en plein air. Les commerçants rangent, lavent, repartent, et la nuit rend les lieux aux insectes éventuels. Une caisse qui dort dans une réserve et revient sur l’étal suivant est un véhicule parfait. Nous demandons où dorment les caisses avant de demander où l’on a vu les blattes.',
        photo: photoVille('paris-12', 'marche-beauvau.jpg', 'La halle du marché Beauvau, place d’Aligre, dans le 12e arrondissement de Paris', 'Le **marché Beauvau**, place d’Aligre : les caisses réutilisées méritent un contrôle régulier.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1010871_Paris_XII_Place_Aligre_March%C3%A9_Beauvau_reductwk.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Cafard de cuisine, blatte de cave ou insecte du jardin ? Le tri à faire à Paris 12e',
    intro: 'Le voisinage du bois et des jardins complique l’identification dans le 12e : un coléoptère entré par la fenêtre déclenche parfois une belle frayeur. Voici les quatre silhouettes qui justifient un traitement, avec le détail qui ne trompe pas.',
    items: [
      {
        nom: 'La locataire des cuisines',
        texte: 'La **blatte germanique** reste à l’intérieur, près des tuyaux et des moteurs. Elle mesure **13 à 16 mm**, sa teinte tire vers le caramel et deux bandes foncées marquent l’arrière de sa tête. Un insecte de cette allure trouvé sous l’évier n’est pas venu du square. Pour lever un doute, comparez avec [les insectes qui lui ressemblent](/blog/insectes-qui-ressemblent-aux-cafards).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : deux bandes sombres et une vie entière passée à l’intérieur.' },
      },
      {
        nom: 'L’habituée des sous-sols',
        texte: 'La **blatte orientale** préfère le frais et l’humide : caves, égouts, conduites. Noire ou presque, luisante, longue de **18 à 29 mm**, elle progresse au sol et ne prend jamais son envol. Dans une maison ou un rez-de-chaussée du 12e, elle nous conduit au regard d’évacuation et au pied de l’escalier de cave.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : au rez-de-chaussée, elles font penser au regard et à la cave.' },
      },
      {
        nom: 'La réserve d’œufs',
        texte: 'Longue de **6 mm** environ chez l’espèce germanique, l’oothèque renferme une trentaine d’œufs en moyenne et voyage au bout de l’abdomen maternel. Sur une étagère ancienne, vous en trouverez peut-être d’ouvertes et sèches. Gardez-en une dans une boîte : elle aide à estimer si le foyer est récent ou installé.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** portée par la femelle : à photographier plutôt qu’à balayer.' },
      },
      {
        nom: 'Les nouveau-nés',
        texte: 'Sans ailes, foncés, à peine **3 mm** : on les prend pour des miettes jusqu’à ce qu’elles bougent. Ils restent près de l’endroit où ils sont nés. Si vous en voyez au bas d’un meuble en place depuis des années, ne le videz pas en entier ; montrez-nous l’angle précis, nous ferons le reste ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : petites, sombres, et jamais bien loin du nid.' },
      },
    ],
  },
  local: {
    titre: 'Un logement gardé dix ans ou plus : pourquoi les cafards passent inaperçus dans le 12e',
    paras: [
      'Avec **33 378 ménages** présents depuis au moins dix ans, le 12e connaît une vraie stabilité. Elle a un revers domestique : une cuisine que l’on ne vide jamais. Un joint qui a durci, une plinthe décollée, un tuyau remplacé sans rebouchage, et le vide sous les meubles devient un refuge. Ce n’est pas une affaire de propreté, mais d’endroits auxquels plus personne n’accède.',
      'L’âge des occupants compte également. L’arrondissement recense **17 488 personnes** de 65 à 79 ans et 8 225 de 80 ans ou plus. Tirer un four, se pencher sous un évier, grimper sur un escabeau : ces gestes de contrôle deviennent difficiles. Quand nous intervenons chez une personne âgée, nous écartons nous-mêmes les appareils qui peuvent l’être et laissons des consignes écrites, avec une copie pour un proche si elle le souhaite.',
      'Les périodes de construction dessinent ensuite trois terrains. Dans l’ancien, nous explorons planchers et cloisons ; dans l’après-guerre, les colonnes et, s’il en existe un, le vide-ordures ; dans le récent, faux plafonds et trappes. Le même insecte y trouve la même chose, chaleur et eau, par des chemins distincts. L’époque de l’immeuble est donc l’une des premières questions que nous vous posons.',
      'Enfin, le bois. Un insecte brun entré par la fenêtre en été peut faire croire à une infestation venue des arbres. La blatte germanique n’arrive pas par ce chemin. Elle a besoin d’un intérieur chauffé : selon l’université Rutgers, ses jeunes n’atteignent plus l’âge adulte sous **15 °C**. Une blatte trouvée en plein hiver dans votre cuisine a donc grandi au chaud, chez vous, dans l’immeuble ou dans un objet rapporté récemment.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 12e (75012) : comment se passe la visite, du palier à la cave',
    etapes: [
      { t: 'Avant de partir de Saint-Maurice', x: 'Vous nous indiquez l’époque approximative de l’immeuble, l’étage et les pièces touchées, avec une photo. Nous envoyons un devis gratuit : **dès 120 € TTC pour un T1 ou un T2** ([prix détaillés](/tarifs/cafards)). Si un bailleur ou un syndic doit donner son accord, le document peut lui être transmis directement.' },
      { t: 'À votre porte', x: 'Le technicien prend cinq minutes pour vous écouter, puis examine la cuisine de bas en haut. Bandeau de meuble, moteur, siphon, passage de tuyau, étagère haute : chaque indice est montré à l’occupant. Un joint à refaire ou une fuite sont signalés à cette occasion.' },
      { t: 'Au cœur de la cuisine', x: 'Il applique le **gel appât** dans les refuges, traite les charnières à la **vapeur sèche** et vérifie la salle d’eau. Lorsque les blattes sont présentes dans plusieurs pièces, un insecticide professionnel, réservé aux titulaires du **Certibiocide**, complète le dispositif dans les fissures seulement.' },
      { t: 'En repartant par la cave', x: 'Si l’accès est possible, nous jetons un œil au sous-sol et au local de tri avant de quitter l’immeuble. Vous recevez les consignes, l’emplacement des pièges et la date du contrôle éventuel prévu au devis. La **garantie d’un an** figure sur l’attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 12e (75012) : cinq exemples types de part et d’autre de Reuilly',
    cas: [
      { t: 'Exemple type : la cuisine équipée depuis vingt ans', x: 'Un couple voit des blattes autour du four encastré. Les plinthes n’ont jamais été retirées. Dans un tel cas, on peut trouver derrière des mues et des taches anciennes. On aspire, on traite, on rebouche le passage de la gaine, et la cuisine reste en place.' },
      { t: 'Exemple type : les biberons de la nuit', x: 'Imaginons un nourrisson, des biberons à trois heures et des insectes sur le plan de travail. Le gel est posé derrière les plinthes et dans les moteurs, hors de portée. Le stérilisateur et les tétines sont rangés dans un placard fermé pendant la visite.' },
      { t: 'Exemple type : la cage d’escalier d’un ensemble locatif', x: 'Trois foyers d’une même colonne ont écrit au gestionnaire. Celui-ci fixe une date et affiche les horaires. Nous contrôlons les logements superposés, puis la gaine et le local de tri. Les occupants absents reçoivent un second créneau, sinon le dispositif reste incomplet.' },
      { t: 'Exemple type : le stand de fromage sous la halle', x: 'Une blatte sort de la caisse posée sous le comptoir. Le commerçant isole la caisse, nous examinons le groupe froid et la réserve. Le passage a lieu un après-midi, une fois les produits repartis au froid. Des caisses en plastique lavable remplacent le bois et le carton.' },
      { t: 'Exemple type : la péniche habitée sur la Seine', x: 'La cuisine est basse, le moteur du réfrigérateur chauffe un coffre fermé. Une livraison de courses a suffi à introduire l’insecte. Nous inspectons les vaigrages accessibles, posons l’appât dans les coffres et laissons des pièges près de la pompe et de l’évier.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur social, propriétaire privé, syndic : à qui signaler des cafards à Paris 12e ?',
    paras: [
      'Près de deux ménages sur trois louent leur logement dans le 12e : **47 036 sur 73 308, soit 64,2 %** (Insee). Que le bailleur soit public ou privé, la loi du 6 juillet 1989 s’applique de la même manière sur ce point : son article 6 exige un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Le signalement écrit, avec date et photographies, reste la première démarche.',
      'En logement social, adressez-vous d’abord au gardien ou à l’agence, puis doublez par courrier. Un marché d’entretien existe peut-être déjà avec une entreprise désignée ; demandez-le avant de commander quoi que ce soit vous-même. Si rien ne bouge, l’association de locataires, l’**ADIL** ou un **conciliateur de justice** peuvent vous accompagner. Ils conseillent et rapprochent les points de vue, sans imposer de décision.',
      'Les **23 632 ménages propriétaires** occupants règlent le traitement de leur propre appartement. Pour la cave, les gaines ou le local de tri, ils passent par le **syndic**, comme tous les copropriétaires. La désinsectisation des parties communes compte parmi les **charges récupérables** auprès des locataires, indique service-public.fr. Notre [article sur la prise en charge](/blog/nuisibles-location-copropriete-qui-paie) développe ces situations.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-cafards dans un appartement familial du 12e ?', a: 'Le tarif commence à **120 € TTC** pour un T1 ou un T2. À partir de trois pièces, le devis gratuit tient compte des pièces réellement concernées : quatre chambres sans aucun insecte ne se traitent pas comme une grande cuisine infestée. Le détail se trouve sur la page [prix cafards](/tarifs/cafards).' },
    { q: 'J’habite près du bois de Vincennes : les cafards peuvent-ils venir des arbres ?', a: 'Pas la blatte germanique, qui vit uniquement à l’intérieur. Des insectes de jardin peuvent entrer par une fenêtre ouverte, mais ils ne s’installent pas sous un évier. Prenez une photo et notez où l’insecte se trouvait : bord de fenêtre et cuisine ne racontent pas la même histoire.' },
    { q: 'Je suis locataire d’un HLM du 12e : puis-je faire venir une entreprise de mon choix ?', a: 'Rien ne vous empêche de demander un devis, mais voyez d’abord votre bailleur : il a l’obligation de fournir un logement sans nuisibles et dispose peut-être d’un prestataire. Écrivez-lui, conservez la preuve, et attendez sa position avant d’engager une dépense.' },
    { q: 'Mes parents âgés vivent seuls à Picpus et ont des cafards : comment organiser l’intervention ?', a: 'Un proche peut nous appeler, envoyer les photos et valider le devis avec eux. Le jour venu, nous déplaçons ce qui doit l’être et expliquons calmement chaque étape. Signalez tout appareil médical, une difficulté à se déplacer ou une allergie, afin de choisir la technique et l’horaire adaptés.' },
    { q: 'Ma cuisine intégrée est ancienne : faudra-t-il la démonter ?', a: 'Non, pas en règle générale. Le bandeau inférieur se déclipse, un tiroir se retire, un four se désencastre. Cela ouvre déjà l’accès aux principaux refuges. Si un élément est vissé ou collé, nous vous demandons votre accord avant d’y toucher, et cherchons d’abord un autre passage.' },
    { q: 'Les commerçants du marché d’Aligre peuvent-ils être traités sans perdre une matinée de vente ?', a: 'Oui, en général : nous plaçons le rendez-vous après le remballage ou le jour de repos. Le stand doit être vide, le comptoir lavé et le groupe froid accessible. La réserve située ailleurs doit être vue le même jour, sinon les caisses peuvent ramener les insectes dès le lendemain.' },
    { q: 'Mon immeuble de Bercy est récent et j’ai quand même des cafards : comment est-ce possible ?', a: 'Un bâtiment neuf ou récent reste chauffé, alimenté en eau et rempli de cartons à chaque emménagement. Les blattes n’ont pas besoin de vieux murs. Contrôlez l’arrière du lave-vaisselle et la trappe technique, puis informez le gestionnaire si vos voisins constatent la même chose.' },
    { q: 'Faites-vous les péniches habitées amarrées dans le 12e ?', a: 'Oui, nous traitons les péniches qui servent de logement. Indiquez le quai, la longueur de la passerelle et l’emplacement de la cuisine. Tout se passe dans des volumes bas et fermés, où l’aération doit être préparée. Les bateaux de plaisance, en revanche, ne font pas partie de nos prestations.' },
    { q: 'Un Ehpad ou un foyer de l’arrondissement peut-il vous solliciter ?', a: 'Oui. Nous intervenons en Ehpad et en foyer, avec un référent de l’établissement. L’office, la plonge et les chambres sont abordés séparément, selon l’occupation. Le choix se porte d’abord sur l’appât placé hors d’atteinte, et chaque passage donne lieu à un compte rendu.' },
    { q: 'Y a-t-il un lien entre les cafards et le vide-ordures de mon immeuble ?', a: 'Il peut y en avoir un, si votre bâtiment en possède un encore ouvert. Déchets et chaleur y créent un refuge en longueur, relié à plusieurs étages. Nous inspectons la trappe et le local du bas. Le syndic peut ensuite décider d’un nettoyage, d’un traitement ou d’une fermeture.' },
    { q: 'Une famille avec un bébé peut-elle rester pendant la pose du gel ?', a: 'Oui, l’appât est déposé dans des zones que l’enfant n’atteint pas, et nous vous les montrons une par une. En revanche, si une pulvérisation s’impose, la pièce doit être libérée puis aérée selon le délai fourni. Rangez biberons, jouets et tapis d’éveil avant l’arrivée du technicien.' },
    { q: 'Le bicarbonate ou l’acide borique peuvent-ils éviter de faire appel à un professionnel ?', a: 'Rarement, car ces poudres n’atteignent pas l’intérieur des refuges et se dispersent là où l’on cuisine. L’acide borique n’a rien à faire à portée d’un enfant ou d’un animal. Notre article sur [les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate) passe chaque recette en revue.' },
    { q: 'Je pars un mois en vacances : la colonie va-t-elle mourir de faim ?', a: 'N’y comptez pas. Quelques résidus sous un meuble et une goutte au siphon prolongent leur séjour, et les blattes peuvent passer chez un voisin puis revenir. Faites traiter avant de partir : l’appât travaille pendant votre absence, sans la concurrence des repas quotidiens.' },
    { q: 'Comment savoir si des blattes sont là depuis longtemps ?', a: 'Les traces s’accumulent : taches sombres dans les angles, peaux vides, capsules ouvertes, odeur tenace dans un placard. Un foyer récent laisse peu de marques. Notre technicien distingue ces couches et vous le dit, car la durée de présence influence le nombre de visites à prévoir.' },
    { q: 'Que vaut une attestation de traitement auprès du syndic ou du bailleur ?', a: 'Elle établit la date, l’adresse, les pièces visitées et la méthode employée. Elle ne désigne pas le responsable de l’infestation. Jointe à vos courriers, elle montre toutefois que le signalement était fondé et permet de discuter d’un contrôle plus large dans l’escalier.' },
    { q: 'Les cafards abîment-ils les aliments fermés et les vêtements ?', a: 'Un bocal ou une boîte rigide les arrête, un paquet de carton pas toujours. Jetez les produits entamés qu’ils ont pu toucher. Ils ne mangent pas les tissus à la manière des mites ou des anthrènes : des trous dans un lainage indiquent une autre espèce, voyez [anthrènes à Paris 12e](/anthrenes/paris-12).' },
    { q: 'Quelle réponse donnez-vous à une urgence un jour férié dans le 12e ?', a: 'Appelez, nous décrochons sept jours sur sept. Comme nous sommes basés tout près, à Saint-Maurice, le trajet est court ; l’horaire dépend néanmoins du planning du jour. Décrivez l’**urgence** en une phrase, par exemple un commerce qui ouvre ou un nourrisson à la maison, pour nous aider à classer les demandes.' },
    { q: 'Quand boucher les trous autour des tuyaux, avant ou après le traitement ?', a: 'Après. Fermer trop vite repousse les insectes vers une autre pièce et prive l’appât de visiteurs. Attendez que les pièges soient vides lors du contrôle, puis colmatez au mastic ou à la mousse. Nous réalisons les rebouchages simples et vous signalons ceux qui relèvent d’un plombier.' },
    { q: 'Quelles communes et quels arrondissements proches du 12e couvrez-vous ?', a: 'Côté Paris : [Paris 4e](/cafards/paris-4) à l’ouest, [Paris 11e](/cafards/paris-11) et [Paris 20e](/cafards/paris-20) au nord, [Paris 13e](/cafards/paris-13) sur l’autre rive. Côté Val-de-Marne : [Saint-Mandé](/cafards/saint-mande) et [Charenton-le-Pont](/cafards/charenton-le-pont). Vue d’ensemble : [cafards à Paris](/cafards/paris).' },
    { q: 'Comment décrire mon problème quand je ne sais pas envoyer de photo ?', a: 'Téléphonez simplement au **07 68 07 72 19**. Dites la couleur, la taille comparée à un ongle, la pièce et le moment de la journée. Nos questions feront le reste. Si le doute demeure, gardez l’insecte sous un verre retourné : le technicien le regardera en arrivant.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P12,
    wiki('Parc de Bercy', 'jardins à l’emplacement des anciens entrepôts de vins'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Paris 12e (75012) et cafards : sept informations à garder sur le réfrigérateur',
      points: [
        '**Voisinage** : notre base de Saint-Maurice est de l’autre côté du bois de Vincennes.',
        '**Tarif** : dès 120 € TTC en T1 ou T2, devis gratuit pour les logements familiaux ([voir la grille](/tarifs/cafards)).',
        '**Locataire HLM** : signaler au bailleur par écrit avant de commander un traitement.',
        '**Cuisine ancienne** : retirer la plinthe basse, première cachette à vérifier.',
        '**Immeuble récent** : penser au local de tri, au faux plafond et à la trappe technique.',
        '**Insecte vu près d’une fenêtre** : une photo d’abord, il vient peut-être du jardin.',
        '**Suite** : pièges contrôlés, attestation remise, garantie d’un an.',
      ],
    },
    barometre: 'L’ancienneté des occupants, l’âge des habitants et la date des immeubles sont tirés du recensement de l’Insee. Ils nous servent à préparer nos visites. Ils ne disent rien du nombre de cuisines infestées dans le 12e, une donnée qui, à notre connaissance, n’existe pas. Les éléments de biologie proviennent des sources citées à la fin.',
    interventionNote: 'Regardez aussi les clichés de cuisines placés plus bas, pris lors de nos traitements dans la région. Pour les étapes communes à toutes nos visites, rendez-vous sur la page [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Un traitement anti-cafards par époque d’immeuble : la logique appliquée à Paris 12e',
      intro: 'La moitié de la réponse se lit sur la façade. Un plancher de bois, une dalle de béton et une cloison légère ne cachent pas les insectes aux mêmes endroits. Voici comment nous choisissons, puis ce que nous gardons pour tous les bâtiments.',
      items: [
        { t: 'Immeuble d’avant 1919 : gel et exploration des planchers', x: 'Nous longeons les murs, cherchons les lames disjointes et l’ancien conduit, puis déposons l’appât près de ces ouvertures. Le but est d’atteindre l’abri sans décaper ni démonter.' },
        { t: 'Immeuble d’après-guerre : la colonne entière', x: 'Entre cuisines superposées, l’efficacité vient du nombre de portes ouvertes le même jour. Le gel reste l’outil principal, avec des pièges à chaque étage pour situer le foyer.' },
        { t: 'Résidence récente : trappes et faux plafonds', x: 'La vapeur sèche et l’appât se glissent derrière l’électroménager encastré. Nous demandons au gestionnaire l’accès aux locaux techniques, qui expliquent parfois une présence à plusieurs étages.' },
        { t: 'Cave et rez-de-chaussée : la réponse aux blattes noires', x: 'Une application professionnelle au ras du sol, confiée à un porteur du **Certibiocide**, vise les fissures et les regards. Elle s’accompagne d’un tri : les denrées stockées en cave remontent ou partent.' },
        { t: 'Dans tous les cas : aucune bombe avant nous', x: 'Selon l’université de Californie, les appâts font mieux que les pulvérisations sur la blatte germanique. Un aérosol dispersé la veille chasse les insectes et rend le gel moins attirant.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir une société de désinsectisation voisine pour ses cafards à Paris 12e',
      items: [
        { t: 'Une base toute proche', x: 'Saint-Maurice touche le bois de Vincennes : revenir pour un contrôle prévu au devis se fait sans traverser la capitale.' },
        { t: 'Une attention aux personnes fragiles', x: 'Grand âge, nourrisson, asthme : la technique et le moment de la visite sont choisis en fonction des occupants.' },
        { t: 'Un devis transmis à qui de droit', x: 'Bailleur, syndic, tuteur, enfant qui s’occupe d’un parent : le document explique clairement ce qui est proposé.' },
        { t: 'Un regard sur l’ensemble du bâtiment', x: 'Nous ne nous arrêtons pas au seuil si la cave ou le local de tri donnent des indices, avec l’accord du responsable.' },
        { t: 'Des techniciens formés et certifiés', x: 'Le **Certibiocide** atteste d’une formation à l’emploi des produits réservés aux professionnels.' },
        { t: 'Des explications sans jargon', x: 'Pendant le traitement, on vous montre l’insecte, l’abri, le point de gel. Vous saurez ensuite surveiller votre cuisine sans nous.' },
      ],
    },
    attente: {
      titre: 'Préparer une cuisine familiale du 12e avant le passage anti-cafards',
      faire: [
        'Vider le **meuble sous l’évier** et le tiroir le plus proche du four.',
        'Prévoir un **endroit pour les enfants** pendant la visite, chambre ou square.',
        'Chercher la **notice du four encastré**, utile pour le sortir.',
        'Prévenir le **gardien** si la cave ou la gaine doit être ouverte.',
        'Noter depuis **combien de temps** les insectes sont visibles.',
      ],
      eviter: [
        'Vider **tous les placards** de l’appartement sur les lits.',
        'Laisser l’**acide borique** déjà répandu à la portée d’un enfant.',
        'Porter seul un **réfrigérateur lourd**, surtout avec le dos fragile.',
        'Remonter de la cave des **sacs ou cagettes** sans les ouvrir.',
        'Annuler la visite parce que les cafards **ne se montrent plus** depuis deux jours.',
      ],
      note: 'Un insecte foncé et massif plutôt que brun clair ? Lisez [cafard noir dans la maison](/blog/cafard-noir-maison) avant de nous appeler.',
    },
    tarifsIntro: 'L’Insee recense 15 841 logements d’une pièce dans le 12e, mais aussi 5 158 de cinq pièces ou plus. Le nombre de pièces ne suffit pourtant pas à fixer le prix d’un traitement. Nous regardons la zone infestée, l’accès aux gaines et le type d’immeuble. Le devis est gratuit, écrit et adapté à votre situation.',
    garantie: {
      titre: 'Un an de garantie contre les cafards à Paris 12e : ce qu’elle couvre chez vous',
      paras: [
        'Votre attestation porte une date : elle ouvre **douze mois** de suivi pour les pièces traitées. Si une blatte y réapparaît, appelez-nous au lieu de racheter un produit. Le technicien reprend la fiche, contrôle les anciens refuges et relance le traitement lorsque cela se justifie.',
        'Certaines situations sortent de ce cadre : un appartement voisin jamais ouvert, une fuite signalée et non réparée, une cuisine remplacée après la visite. Nous vous aidons alors à identifier le bon interlocuteur. Et si l’insecte se révèle être un visiteur du jardin, la photo suffit à vous rassurer.',
      ],
    },
    pros: {
      titre: 'Marché, hôtels, Ehpad, bureaux : la lutte contre les cafards chez les professionnels de Paris 12e',
      intro: 'L’Insee relève **77 hôtels et 5 640 chambres** dans l’arrondissement. Avec les étals d’Aligre, les restaurants et les cuisines collectives, cela fait bien des lieux soumis aux règles d’hygiène du règlement (CE) 852/2004, qui prévoit des procédures contre les nuisibles.',
      items: [
        { t: 'Étals et commerces alimentaires', x: 'Contrôle du stand et de la réserve, caisses lavables, pièges datés : le suivi se cale sur les jours sans marché.' },
        { t: 'Hôtels de la gare de Lyon et de Bercy', x: 'Buffet, offices d’étage, chambres contiguës. Après chaque traitement, un relevé par secteur aide le responsable technique à repérer une tendance.' },
        { t: 'Ehpad et foyers', x: 'Un référent, un plan des pièces, des appâts hors de portée des résidents. Les horaires respectent les repas et les soins.' },
        { t: 'Restaurants et bureaux', x: 'Cuisine, bar, coin repas des salariés : chaque local a sa fiche, à ranger avec [le plan de lutte contre les nuisibles](/blog/restaurant-plan-lutte-nuisibles).' },
      ],
    },
    prevention: {
      titre: 'Cinq rendez-vous dans l’année pour garder les cafards hors d’un foyer du 12e',
      items: [
        { t: 'En janvier, la plinthe', x: 'Déclipsez le bandeau des meubles bas, aspirez et regardez à la lampe. Dix minutes par an suffisent à éviter des années d’oubli.' },
        { t: 'Au printemps, la cave', x: 'Remontez ou jetez graines, croquettes et conserves abîmées. Les cartons posés au sol passent sur une étagère.' },
        { t: 'Avant l’été, les siphons', x: 'Remplissez ceux qui servent peu, puis demandez à un voisin de faire couler l’eau pendant votre absence.' },
        { t: 'À la rentrée, les joints', x: 'Évier, baignoire, tuyaux : un joint fendu laisse passer l’eau autant que les insectes. Refaites-le avant l’hiver.' },
        { t: 'En décembre, les cadeaux', x: 'Machine à café d’occasion, panier garni, cartons empilés : déballez loin de la cuisine et évacuez les emballages.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 12e (75012) : un appel, et nous partons de Saint-Maurice',
      paras: [
        'Des insectes dans la chambre d’un enfant, un parent âgé dépassé, un étal à ouvrir demain : dites-nous dès les premiers mots ce qui rend votre **urgence** pressante. La distance joue pour vous, puisque nous sommes installés de l’autre côté du bois. Nous vous annonçons l’heure possible dès l’appel, sans promettre ce que le planning interdit.',
        'Joignez-nous au **07 68 07 72 19**, par téléphone ou WhatsApp, les week-ends et les soirs compris. L’**exterminateur** chargé de votre dossier vous rappellera les gestes utiles : fermer les denrées, ne rien pulvériser, laisser les meubles en place. Il s’occupe ensuite du traitement.',
      ],
    },
    mairieNote: 'La mairie du 12e n’assure pas de désinsectisation dans les logements privés. Le premier contact reste votre **bailleur**, public ou privé, ou le **syndic** pour les parties communes. Si un immeuble devient insalubre et que les courriers n’aboutissent pas, elle peut vous orienter vers le service de la Ville chargé de ces dossiers.',
  },
}

export default fiche
