// Fourmis à Neuilly-sur-Seine (92200) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : l’absence. L’Insee compte 3 647 résidences secondaires et logements occasionnels et 2 836 logements vacants : que se passe-t-il
// quand l’appartement est fermé, qui regarde, qui ouvre, que préparer avant de partir et que faire au retour ?
// Faits sur la ville : geo.api.gouv.fr (92051 : 59 538 habitants, 3,72 km², 16 017 hab/km²) ; Insee RP 2023 (catégories, types, pièces,
// construction, ménages, statut, hôtels) ; Wikipédia (pas de véritable centre, quatre grands quartiers et onze quartiers municipaux, île de
// la Jatte ancien secteur industriel, île du Pont, trottoirs plantés, avenue du Roule végétalisée, ligne 1, climat, communes voisines).
// Écartés par prudence : revenus, débats sur le logement social, personnalités, coût des Allées de Neuilly, histoire du pont, crue de 1910,
// présentée sans détail utile aux fourmis ; numéro et quartier exacts des rues photographiées quand le dossier ne les donne pas.
// Page département fourmis absente : aucun lien. Paris 16e et 17e : pas de page fourmis, citées sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92051', 'Neuilly-sur-Seine')
const WIKI_NEU = wiki('Neuilly-sur-Seine', 'quartiers, île de la Jatte et île du Pont, trottoirs plantés, avenue du Roule, transports, climat, communes voisines')
const INSEE_NEU = { label: 'Insee, dossier complet, Neuilly-sur-Seine (92051) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92051' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Volets baissés, courrier retenu, clés chez la gardienne : à Neuilly-sur-Seine, un logement sur dix est une résidence secondaire ou occasionnelle. Les fourmis, elles, ne prennent pas de vacances. Elles peuvent circuler des semaines dans une cuisine où personne n’entre. Départ, absence, retour : voici quoi vérifier à chaque étape, et comment faire traiter un appartement que l’on n’habite pas tous les jours.',
  societe: {
    titre: 'Société de désinsectisation à Neuilly-sur-Seine (92200) : des fourmis dans un appartement fermé',
    paras: [
      'Neuilly réunit **59 538 habitants** sur **3,72 km²**, entre Paris, le bois de Boulogne, la Seine et Levallois-Perret. L’Insee y dénombre en 2023 **3 647 résidences secondaires et logements occasionnels**, auxquels s’ajoutent 2 836 logements vacants, sur un total de 35 105. Autrement dit, derrière des façades très habitées, des milliers de cuisines restent silencieuses une partie de l’année.',
      'Une file de fourmis se remarque parce que quelqu’un passe l’éponge. Sans témoin, elle s’installe dans ses habitudes, et l’on découvre au retour un trajet bien tracé entre une plinthe et un fond de placard. Une **société de désinsectisation** doit alors reconstituer ce qui s’est produit : par où sont-elles entrées, depuis quand, avec quelle nourriture, et le voisin du dessous les a-t-il vues avant vous ?',
      'Notre équipe est basée à **Saint-Maurice** et se déplace à Neuilly tous les jours, week-ends et soirées compris. Dans les logements peu occupés, deux autres insectes méritent un coup d’œil : les [anthrènes](/anthrenes/neuilly-sur-seine), que l’on découvre sur un lainage ou un tapis, et les [puces](/puces/neuilly-sur-seine). Pour un passage de souris à la cave, la page [dératisation à Neuilly-sur-Seine](/deratisation/neuilly-sur-seine) vous répondra.',
    ],
  },
  chiffres: [
    { valeur: '3 647 logements', texte: 'neuilléens sont des résidences secondaires ou occasionnelles en 2023, contre 2 842 en 2017. Une seule question les rassemble face aux fourmis : qui passe la porte quand le propriétaire est ailleurs ?', source: INSEE_NEU },
    { valeur: '45,5 %', texte: 'des ménages ne comptent qu’une personne. Quand elle part en voyage, il n’y a plus personne pour voir la première ouvrière. Un voisin de confiance vaut alors tous les pièges.', source: INSEE_NEU },
    { valeur: 'Toute l’année', texte: 'c’est la période d’activité de la fourmi pharaon dans un immeuble chauffé. Des vacances d’hiver ne la font donc pas disparaître : si le bâtiment reste tiède, elle aussi continue sa vie.', source: WIKI_PHARAON },
    { valeur: '20 ans environ', texte: 'telle est la longévité d’une reine de fourmi noire des jardins. À cette échelle, une absence de trois semaines ne représente rien, et fermer la porte en espérant qu’elle parte ne mène nulle part.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Neuilly-sur-Seine : cinq endroits où l’absence ne se gère pas de la même façon',
    intro: 'Neuilly n’a pas de véritable centre, mais des quartiers bien distincts, observe Wikipédia : la mairie en compte **onze**, de Bagatelle à la Jatte. D’un secteur à l’autre changent le bâtiment, la verdure et la personne à qui l’on confie ses clés. Ces cinq lieux servent de repères ; nous ne disons d’aucun d’eux qu’il est touché.',
    zones: [
      {
        nom: 'L’allée des Impressionnistes, sur l’île de la Jatte',
        texte: 'Ancien secteur industriel, l’île de la Jatte est devenue un lieu de vie, sillonné ici par une allée de dalles claires. Des arbustes touffus occupent le pied des résidences, juste sous les balcons du premier niveau. Avant une longue absence, regardez si une branche touche votre garde-corps : l’université de Californie conseille de tenir la végétation à l’écart du bâti. Un mot au syndic suffit pour demander une taille avant l’été.',
        photo: photoVille('neuilly-sur-seine', 'allee-des-impressionnistes.jpg', 'Allée piétonne de dalles claires bordée de massifs denses et de résidences à balcons, île de la Jatte à Neuilly-sur-Seine', 'L’**allée des Impressionnistes** : avant de partir, vérifiez que les arbustes ne touchent ni balcon ni rebord.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Impressionnistes_-_Neuilly-sur-Seine_(FR92)_-_2023-07-01_-_1.jpg'),
      },
      {
        nom: 'La villa des Tilleuls, une voie de maisons discrètes',
        texte: 'Un mur blanc parcouru de fines fissures, une grille doublée de tôle noire, une haie qui déborde : cette voie étroite invite au silence. L’Insee ne recense que **863 maisons** dans toute la commune. Pour une maison fermée plusieurs semaines, le contrôle se fait aussi dehors : bas de mur, grille d’aération, porte de service. Une personne de confiance peut en faire le tour en cinq minutes et vous envoyer une image si une file apparaît.',
        photo: photoVille('neuilly-sur-seine', 'villa-des-tilleuls.jpg', 'Voie étroite entre un mur blanc finement fissuré et une grille noire surmontée d’une haie, villa des Tilleuls à Neuilly-sur-Seine', 'La **villa des Tilleuls** : le long d’un mur fissuré, un tour extérieur régulier remplace l’œil de l’occupant.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Tilleuls_-_Neuilly-sur-Seine_(FR92)_-_2023-07-01_-_1.jpg'),
      },
      {
        nom: 'Le square Chézy : pavés, treillage et bacs de tri',
        texte: 'Des pavés en éventail, un mur de pierre sous un treillage vert, des hortensias, et une rangée de conteneurs bien alignés. Cette rangée de bacs rappelle un oubli classique. Le jour du départ, on vide la corbeille de la cuisine, mais on laisse le bac à compost, les fruits mûrs ou la canette au fond du tri. Descendez-les **avant** de verrouiller la porte, et rincez ce qui reste.',
        photo: photoVille('neuilly-sur-seine', 'square-chezy.jpg', 'Ruelle pavée bordée de conteneurs de tri, d’un mur de pierre à treillage vert et d’hortensias, square Chézy à Neuilly-sur-Seine', 'Le **square Chézy** : le dernier geste avant un voyage, c’est la descente des poubelles, pas le tour de clé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Ch%C3%A9zy_-_Neuilly-sur-Seine_(FR92)_-_2023-07-01_-_1.jpg'),
      },
      {
        nom: 'Le boulevard Bineau et ses bandes plantées',
        texte: 'Platanes, haies basses, plates-bandes ceintes d’arceaux : le boulevard Bineau garde sa verdure entre la chaussée et les immeubles. Ces terre-pleins peuvent loger des fourmis sans gêner personne. La vigilance porte sur les logements de plain-pied et les loges : un seuil usé, une porte de cour jamais fermée. Si votre rez-de-chaussée reste inoccupé, demandez au gardien de regarder le bas des fenêtres côté rue lorsqu’il balaie.',
        photo: photoVille('neuilly-sur-seine', 'boulevard-bineau.jpg', 'Le boulevard Bineau à Neuilly-sur-Seine, bordé de platanes, de haies basses et de plates-bandes à arceaux', 'Le **boulevard Bineau** : les fourmis des plates-bandes ne dérangent pas, celles d’un rez-de-chaussée fermé, si.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Bineau_-_Neuilly-sur-Seine_(FR92)_-_2023-04-05_-_1.jpg'),
      },
      {
        nom: 'La rue Parmentier et ses immeubles de pierre',
        texte: 'De hautes façades claires se font face de part et d’autre d’une double rangée d’arbres. À Neuilly, 5 153 résidences principales datent d’avant 1919 et 4 682 de l’entre-deux-guerres. Dans un immeuble ancien, il arrive qu’un même conduit relie plusieurs cuisines. Si l’appartement du milieu est vide, la chaîne des témoins se rompt : le troisième voit des fourmis, le quatrième ne répond pas, le cinquième en voit aussi. C’est là que le syndic devient indispensable.',
        photo: photoVille('neuilly-sur-seine', 'rue-parmentier.jpg', 'La rue Parmentier à Neuilly-sur-Seine, entre deux rangées d’arbres et de hauts immeubles de pierre claire', 'La **rue Parmentier** : dans un immeuble de ce genre, un logement vide laisse un blanc dans l’enquête.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Parmentier_-_Neuilly-sur-Seine_(FR92)_-_2023-04-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Neuilly-sur-Seine : que fait chaque espèce pendant que vous êtes loin ?',
    intro: 'Quatre fourmis, quatre réactions face à un appartement vide. Au retour, l’espèce rencontrée en apprend long sur ce qui s’est passé derrière les volets.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Elle vient, se sert et repart.** Sa colonie, de 5 000 à 15 000 individus selon la saison, vit le plus généralement dans la terre. L’appartement n’est pour elle qu’un garde-manger. Au retour, vous trouvez une file brun-noir reliée à une fenêtre, un balcon ou une cour. Ouvrières de 3 à 5 mm, aucun nid sous le parquet en principe : la solution se trouve au point d’entrée.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pied-à-terre neuilléen, elle cherche surtout ce que l’on a oublié dans un placard.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Elle vit sur place, présents ou non.** Jaune pâle, 1,5 à 2,5 mm, elle passe l’année dans des bâtiments chauffés, immeubles, résidences ou hôpitaux. Elle n’a nul besoin de votre retour pour circuler d’un mur à l’autre. Un logement fermé doit donc être ouvert et inspecté avec ses voisins, sans quoi le traitement de l’étage reste incomplet.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : un appartement neuilléen inoccupé mais tempéré fait partie de son immeuble comme les autres.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Elle profite d’une fuite que personne ne voit.** Une ouvrière de 7 à 15 mm, sombre et robuste, qui creuse le bois humide ou abîmé. Imaginez une croisée mal fermée un soir de pluie, puis deux mois sans aérer : le bas du châssis reste mouillé. De la sciure sur le parquet, au pied de la fenêtre, est le premier indice à photographier.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans un logement neuilléen peu aéré, contrôlez les bas de fenêtre à chaque passage.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Elle reste au sol.** Petite, brun foncé, elle habite sous les pelouses, les pavés et les dalles. En étage, vous ne la verrez guère. Dans une maison ou un rez-de-jardin fermé, elle peut en revanche passer sous une porte-fenêtre dont le joint a séché. Un peu de sable fin au bord de la terrasse, à votre retour, vous dira où regarder.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : une question de terrasse et de rez-de-jardin, rarement d’étage, à Neuilly comme ailleurs.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis et résidence secondaire à Neuilly : avant le départ, pendant l’absence, au retour',
    paras: [
      '**La veille du départ**, consacrez un quart d’heure à la cuisine. Videz le grille-pain au-dessus de l’évier, fermez le miel dans une boîte rigide, débarrassez le réfrigérateur que vous comptez éteindre. Regardez ensuite sous l’évier, là où les tuyaux traversent le mur : l’université du Kentucky recommande de calfeutrer ces passages, comme les seuils et les fenêtres. Une photo du dessous de meuble, prise ce jour-là, servira de référence au retour.',
      '**Pendant l’absence**, organisez un regard plutôt qu’un produit. La personne qui arrose les plantes ou relève le courrier peut jeter un œil à trois endroits : l’évier, le bas des fenêtres, le tour de la baignoire. Donnez-lui une consigne simple : en cas de fourmis, une photo, et aucun coup de bombe. L’université de Californie rappelle que les pulvérisations tuent les ouvrières visibles sans toucher le nid ; un voisin serviable pourrait, avec la meilleure volonté, compliquer la suite.',
      '**Au retour**, ne nettoyez pas tout de suite. Posez les valises, allumez, observez. Où commence la file, où finit-elle, que mangent-elles ? Cinq minutes d’attention avant l’éponge valent une heure d’enquête après. Si l’appartement est resté vide et que des ouvrières pâles se promènent près d’une canalisation, posez la question à l’étage : d’autres ont peut-être vu la même chose sans savoir qui prévenir.',
      '**Et si vous n’êtes pas là pour le traitement ?** C’est possible, à condition de préparer l’accès. L’appât a même un avantage dans un logement calme : personne ne lave la piste, personne ne déplace les points de gel. Il faut seulement quelqu’un pour ouvrir, puis pour vérifier que la file s’éteint. Comptez en général 48 heures pour un premier effet, plusieurs semaines parfois pour toute la colonie. Notre article sur [les fourmis volantes dans la maison](/blog/fourmis-volantes-maison) aide aussi à interpréter les ailes trouvées au bord d’une vitre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Neuilly-sur-Seine (92200) : intervenir avec ou sans l’occupant',
    etapes: [
      { t: 'Convenir de l’accès', x: 'Dites-nous qui ouvrira, qui décide et à qui transmettre les explications : ce ne sont pas toujours les mêmes personnes. Une photo envoyée par WhatsApp, même prise par un tiers, permet d’établir le devis, gratuit. Le traitement d’un appartement commence à **120 € TTC** ; une maison ou un hôtel particulier se chiffre sur devis ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Lire la scène', x: 'Le technicien inspecte les pièces d’eau, les fenêtres, les plinthes et les placards restés fermés. Il identifie l’espèce, suit la piste et cherche le nid. Dans un logement inoccupé, la poussière aide : un trajet y laisse sa marque.' },
      { t: 'Appâter sans encombrer', x: 'Un **gel professionnel** choisi pour l’espèce est posé dans les fentes et sous les éléments fixes, à l’écart des tapis, des parquets cirés et des objets fragiles. Les ouvrières le rapportent à la reine. Un nid accessible est traité directement. L’application revient à un technicien **Certibiocide**.' },
      { t: 'Rendre les clés et les informations', x: 'Vous recevez les emplacements d’appât, les accès colmatés et ceux qui restent à reprendre. Un contrôle est prévu avec la personne sur place, et un second passage si besoin. La garantie est d’**un an** sur les zones traitées ; l’attestation peut être remise au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Neuilly-sur-Seine (92200) : cinq situations types autour d’une porte fermée',
    cas: [
      { t: 'Le pied-à-terre d’une semaine par mois', x: 'Situation type : à chaque séjour, une file noire attend près de l’évier. Entre deux visites, personne ne regarde. L’exterminateur trouve le passage sous une fenêtre de cour, pose l’appât le jour du départ, et la gardienne vérifie la plinthe une semaine plus tard.' },
      { t: 'Le studio entre deux locataires', x: 'Situation type : l’état des lieux de sortie révèle des fourmis pâles dans la salle d’eau. Le propriétaire a une fenêtre idéale, puisque le logement est libre. Il prévient le syndic, fait identifier l’espèce et reporte la visite des candidats si le traitement l’exige.' },
      { t: 'La maison fermée l’été', x: 'Situation type : en rentrant, la famille trouve du sable au bord de la baie et de petites fourmis brunes dans l’entrée. Le joint de la porte-fenêtre s’est rétracté. L’appât est mis au seuil, puis un joint neuf ferme la page.' },
      { t: 'L’appartement d’un parent hospitalisé', x: 'Situation type : les enfants passent une fois par quinzaine et découvrent une colonne dans le placard à biscuits. On trie, on jette, on photographie. Le traitement se cale sur leur prochaine visite, sans qu’ils aient à dormir sur place.' },
      { t: 'La fenêtre restée entrouverte', x: 'Situation type : un hiver de pluie sur un châssis de bois, et de grosses fourmis sombres au printemps. Nous traitons les galeries ; un menuisier remplace ensuite la traverse gorgée d’eau et reprend la fermeture.' },
    ],
  },
  quiPaie: {
    titre: 'Appartement vide, loué ou prêté à Neuilly : qui s’occupe des fourmis, et qui règle ?',
    paras: [
      'Pour un logement loué à titre de résidence principale, l’article 6 de la loi du 6 juillet 1989 oblige le bailleur à remettre un logement décent ; service-public.fr y rattache l’absence de nuisibles. Le locataire qui part en voyage garde de son côté la charge de l’entretien courant. S’il découvre une file à son retour, il la signale par écrit, photos datées à l’appui, sans attendre la prochaine quittance.',
      'Dans une résidence secondaire, la question est plus simple : le propriétaire commande et règle le traitement de son lot. Reste le cas des logements prêtés. L’Insee compte à Neuilly **1 616 ménages logés gratuitement**. Entre parents ou entre un employeur et son salarié, mieux vaut s’accorder par message sur celui qui signale, celui qui ouvre et celui qui paie.',
      'Une gaine, une cour ou un local à vélos relèvent du syndic, et la désinsectisation des parties communes fait partie des charges récupérables. Si un lot fermé empêche de traiter un étage, c’est encore à lui de contacter le propriétaire absent. En cas de blocage, l’ADIL informe et le conciliateur de justice peut être saisi. D’autres exemples figurent dans [nuisibles en location et copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les fourmis dans un appartement de Neuilly-sur-Seine ?', a: 'À partir de **120 € TTC**. Le devis est gratuit et peut être envoyé à un propriétaire absent, sur la base de photos prises par le gardien ou un proche. Maison, commerce, hôtel ou immeuble entier : le prix est établi sur devis.' },
    { q: 'Je pars un mois : que faire pour ne pas retrouver de fourmis ?', a: 'Ne laissez rien à manger ni à boire à découvert. Videz les poubelles, rincez le tri, enfermez le sucre et les croquettes, essuyez l’évier et vérifiez les fenêtres. Écartez aussi les plantes du balcon des ouvertures. Demandez enfin à quelqu’un un bref coup d’œil toutes les deux semaines.' },
    { q: 'Les fourmis vont-elles partir seules si l’appartement reste vide ?', a: 'Pas nécessairement. La fourmi noire peut cesser de venir faute de nourriture, sans que sa colonie disparaisse. La pharaon, elle, vit dans l’immeuble chauffé, que vous soyez là ou non. Fermer la porte n’est donc pas un traitement.' },
    { q: 'La gardienne peut-elle vous ouvrir à ma place ?', a: 'Oui, si elle accepte et si vous nous donnez votre accord. Indiquez-lui la pièce concernée et le nom de la personne à prévenir. Pensez aussi à l’alarme, aux codes et au volet roulant du balcon. Nous vous transmettons ensuite les explications et les emplacements d’appât.' },
    { q: 'Puis-je laisser l’appât en place et repartir en voyage ?', a: 'Oui, un logement au calme lui convient même assez bien. Personne ne nettoie la piste et aucun aérosol ne vient la perturber. Prévoyez seulement une visite de contrôle : quelqu’un doit pouvoir dire si la file a cessé, et prévenir si elle a changé de place.' },
    { q: 'J’ai une résidence secondaire sur l’île de la Jatte : la Seine favorise-t-elle les fourmis ?', a: 'Non, sa proximité ne suffit pas à l’expliquer. Près de l’eau comme ailleurs, ce sont les bois mouillés, les massifs collés au mur et les joints fatigués qui comptent. Vérifiez surtout l’étanchéité des menuiseries et le dessous des caillebotis de terrasse.' },
    { q: 'Mon voisin est absent et je crois que les fourmis viennent de chez lui : que faire ?', a: 'Prévenez le syndic plutôt que de vaporiser sous sa porte. Donnez l’étage, la date et une photo de la file sur le palier. Lui seul peut joindre le propriétaire et organiser l’ouverture du lot. En attendant, nous pouvons déjà traiter votre côté.' },
    { q: 'Mon immeuble de Neuilly date d’avant 1919 : les fourmis y sont-elles plus présentes ?', a: 'L’âge ne suffit pas à le dire. Un vieux bâtiment offre plus de plinthes, de conduits et de boiseries à inspecter, voilà tout. Le chauffage compte pour la pharaon, l’humidité du bois pour la charpentière, la proximité d’une cour ou d’un jardin pour la fourmi noire.' },
    { q: 'Un tapis précieux et un parquet ciré : comment travaillez-vous autour ?', a: 'L’appât se dépose en petits points, dans une fente ou sous un élément fixe, jamais sur une étoffe. Signalez-nous les surfaces fragiles avant la visite et déplacez les objets de valeur. Si ce sont vos lainages qui se trouent, il s’agit d’un autre insecte : voyez les anthrènes.' },
    { q: 'Je loue mon appartement meublé pour de courts séjours : comment réagir entre deux arrivées ?', a: 'Contrôlez le logement à chaque départ, surtout le meuble à petit déjeuner et la poubelle. Si une file est visible, prévenez l’arrivant et décalez la remise des clés le temps du traitement si nécessaire. Laissez aussi une consigne écrite : photographier, ne rien pulvériser.' },
    { q: 'Mes fleurs de balcon seront arrosées par une voisine : peuvent-elles attirer des fourmis ?', a: 'Elles peuvent en loger dans leur terreau. Demandez-lui de regarder sous les coupelles et de vous prévenir si une file rejoint la porte-fenêtre. Avant votre départ, reculez les bacs de quelques centimètres : le trajet sera plus visible, et l’arrosage ne mouillera pas le cadre.' },
    { q: 'Le bois de Boulogne est au bout de la rue : faut-il traiter le jardin ?', a: 'Non, pas pour cette raison. Les fourmis du dehors aèrent le sol et recyclent les débris, note l’université du Kentucky. On n’intervient au jardin que si une colonie entre dans la maison ou abîme un ouvrage. Le bois, lui, n’a pas à être tenu pour responsable.' },
    { q: 'À mon retour, je trouve des ailes au pied d’une fenêtre : est-ce inquiétant ?', a: 'C’est un signe à prendre au sérieux, surtout si la fenêtre était fermée. Gardez quelques insectes entiers dans un petit pot, photographiez l’endroit et cherchez de la sciure alentour. Il peut s’agir de fourmis ailées sorties d’un nid intérieur, ou d’un autre insecte à identifier.' },
    { q: 'Un fumigène déclenché juste avant de partir réglerait-il tout ?', a: 'Non, et l’idée est mauvaise dans un logement où personne ne surveille. L’université du Kentucky explique que ces diffuseurs n’atteignent pas les insectes cachés. Un nid derrière une cloison sera toujours là à votre retour, avec en prime des surfaces à nettoyer.' },
    { q: 'Au bout de combien de temps peut-on considérer que c’est terminé ?', a: 'Quand plus aucune ouvrière n’apparaît lors de plusieurs contrôles espacés. L’effet est en général visible sous **48 h**, et l’université de Californie parle de 5 à 10 jours pour une nette baisse avec un appât. La colonie entière peut demander plusieurs semaines : gardez un témoin sur place.' },
    { q: 'Je suis employée de maison : dois-je continuer à laver la cuisine après le traitement ?', a: 'Oui, sauf les endroits indiqués par le technicien. Lavez les plans de travail et la vaisselle comme d’habitude, mais contournez les points de gel et la piste signalée. Ne passez ni javel ni aérosol dessus. En cas de doute, une photo et une question par message suffisent.' },
    { q: 'Venez-vous en urgence si je rentre un dimanche soir et trouve la cuisine envahie ?', a: 'Appelez le **07 68 07 72 19** : nous sommes joignables sept jours sur sept, en soirée également. Laissez la file en place, fermez la porte de la cuisine et mettez les aliments sains à l’abri. Nous verrons ensemble quel créneau vous proposer.' },
    { q: 'Que se passe-t-il si les fourmis reviennent pendant une autre absence ?', a: 'La garantie joue pendant un an sur les zones traitées, que vous soyez présent ou non. Il faut simplement que quelqu’un voie la file et nous prévienne, avec une photo. Nous convenons alors d’un accès pour contrôler et compléter le traitement.' },
    { q: 'Quelles villes autour de Neuilly couvrez-vous contre les fourmis ?', a: 'Au nord, [Levallois-Perret](/fourmis/levallois-perret) ; sur l’autre rive de la Seine, [Courbevoie](/fourmis/courbevoie) et [Puteaux](/fourmis/puteaux). Nous nous rendons aussi dans les 16e et 17e arrondissements de Paris, qui touchent la commune à l’est et au sud.' },
    { q: 'Comment identifier l’insecte à distance, depuis mon lieu de vacances ?', a: 'Demandez à la personne sur place une photo nette, avec une pièce de monnaie à côté. Comparez-la aux portraits de notre page [fourmis d’Île-de-France](/fourmis), ou répondez aux questions de l’outil [identifier un nuisible](/identifier-nuisible). Transférez-nous ensuite l’image sur WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_NEU,
    WIKI_NEU,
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
      titre: 'Se débarrasser des fourmis à Neuilly-sur-Seine (92200) : 7 repères, du départ au retour',
      points: [
        '**Avant de partir** : cuisine vide, poubelles descendues, fenêtres bien closes.',
        '**Pendant l’absence** : un témoin, trois endroits à regarder, aucun aérosol.',
        '**En rentrant** : observer la file avant de passer l’éponge.',
        '**Au téléphone** : une photo, un étage, le nom de la personne qui ouvrira.',
        '**Sur place** : espèce identifiée, gel choisi pour elle, reine visée.',
        '**Côté prix** : appartement dès 120 € TTC, devis gratuit pour le reste ([voir les tarifs](/tarifs/fourmis)).',
        '**Ensuite** : garantie d’un an sur les zones traitées et attestation remise.',
      ],
    },
    barometre: 'Les nombres de logements cités ici sont ceux du recensement ; ils décrivent l’habitat neuilléen et non la présence de fourmis. Tailles, longévité et délais d’action proviennent de publications universitaires et d’encyclopédies, listées après les questions.',
    interventionNote: 'Vous êtes sur place et la file traverse la cuisine ? Suivez d’abord les conseils de notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser). Le déroulé complet d’une visite est décrit sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Neuilly : cinq moyens adaptés à un logement peu occupé',
      intro: 'Un appartement fermé interdit certaines solutions et en favorise d’autres. Voici comment nous faisons le tri.',
      items: [
        { t: 'L’appât, parce qu’il travaille seul', x: 'Une fois posé, le gel n’a besoin que des ouvrières. Elles l’emportent jusqu’à la reine, étape décisive pour l’élimination de la colonie, sans présence humaine.' },
        { t: 'Le nid, quand on peut l’ouvrir', x: 'Jardinière, dormant de fenêtre, bordure de terrasse : s’il est à portée, il est traité sur place, avec l’accord de celui qui décide des démontages.' },
        { t: 'Le calfeutrage, avant de refermer', x: 'Tuyaux, seuils, câbles : les accès repérés sont colmatés lorsque la piste est éteinte. Un logement étanche se surveille plus facilement de loin.' },
        { t: 'Le regard d’un tiers', x: 'Une photo de la plinthe à dates fixes en dit davantage qu’un souvenir. Gardien, proche ou voisin : choisissez une seule personne et une seule consigne.' },
        { t: 'Aucun nuage d’insecticide', x: 'Ni aérosol ni diffuseur automatique. Le nid leur échappe, et des résidus s’étalent sur des meubles que personne n’essuiera avant des semaines.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Neuilly-sur-Seine : nous confier un logement où vous n’êtes pas',
      items: [
        { t: 'Des échanges à distance', x: 'Photos, devis, explications : tout peut passer par écrit, où que vous soyez.' },
        { t: 'Des horaires larges', x: 'Soirs et week-ends compris, pour s’accorder avec un gardien ou un bref séjour.' },
        { t: 'Un intérieur respecté', x: 'Petits points de gel à couvert, loin des étoffes, des bois cirés et des œuvres.' },
        { t: 'Une arrivée effacée', x: 'Véhicule banalisé si vous le demandez : ni l’immeuble ni la rue n’ont à savoir.' },
        { t: 'Une méthode constante', x: 'Identifier, suivre, appâter, contrôler, refermer, que l’on nous regarde ou non.' },
        { t: 'Un document transmissible', x: 'L’attestation se joint à un dossier de location, de syndic ou d’assemblée générale.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Neuilly : la liste à laisser à celui qui a les clés',
      faire: [
        'Écrire sur un papier la **pièce** et l’endroit exact.',
        'Laisser **la lumière et l’eau** en service.',
        'Dégager l’accès à **l’évier** et aux fenêtres.',
        'Prévenir d’une **alarme**, d’un digicode ou d’un animal.',
        'Photographier la file **le matin et le soir**.',
      ],
      eviter: [
        'Faire venir le **ménage complet** la veille.',
        'Couper le **chauffage** en espérant les chasser.',
        'Coller du **ruban adhésif** sur toutes les fentes.',
        'Laisser une **corbeille de fruits** de bienvenue.',
        'Confier une **bombe insecticide** au voisin.',
      ],
      note: 'Une seule personne doit pouvoir dire oui à un déplacement de meuble ou à un démontage. Donnez-nous son numéro : faute de réponse, la recherche risque de s’arrêter devant un buffet.',
    },
    tarifsIntro: 'Présent ou absent, le mode de calcul est le même : l’espèce, le nombre de pièces, l’accès au nid. Un appartement neuilléen se traite dès 120 € TTC. Pour une maison, un hôtel ou plusieurs lots d’un immeuble, nous établissons un devis gratuit.',
    garantie: {
      titre: 'Fourmis revenues à Neuilly : une garantie d’un an, même quand l’appartement est fermé',
      paras: [
        'La durée court sur douze mois et concerne les zones où nous avons posé l’appât ou traité un nid. Pour en profiter, encore faut-il s’apercevoir d’un retour. Nous conseillons un contrôle au début du printemps, puis un autre avant les grandes vacances, aux mêmes endroits et avec la même lampe.',
        'Si une file se montre, n’essayez rien et envoyez une image. Nous la comparons à l’espèce identifiée la première fois. Dans la même zone, nous revenons et complétons le traitement. Une fuite ou un joint défait se signale aussi, car c’est à l’artisan concerné de les reprendre.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et immeubles de Neuilly : traiter les fourmis pendant les heures creuses',
      intro: 'L’Insee recense à Neuilly **sept hôtels** et 336 chambres. Comme les bureaux ou les restaurants, ils ont un avantage sur les particuliers : leurs moments de vide sont connus à l’avance.',
      items: [
        { t: 'Hôtels', x: 'Une chambre libre entre deux réservations suffit pour inspecter la salle d’eau, le plateau d’accueil et la tête de lit. Les chambres contiguës sont vues dans la foulée.' },
        { t: 'Bureaux', x: 'Le soir ou le week-end, sans personne aux postes : la cuisine partagée, les plantes d’intérieur et les passages de câbles sont examinés au calme.' },
        { t: 'Restaurants et commerces de bouche', x: 'Le jour de fermeture, appât tenu loin des préparations. L’attestation complète le dossier attendu par le règlement (CE) 852/2004.' },
        { t: 'Syndics', x: 'Une liste des lots occupés, loués ou fermés, avec un contact pour chacun, permet de traiter un étage entier sans laisser de blanc.' },
      ],
    },
    prevention: {
      titre: 'Un logement neuilléen fermé et sans fourmis : la routine de celui qui s’absente',
      items: [
        { t: 'Une étagère témoin', x: 'Regroupez les aliments secs dans un seul placard, en boîtes closes. Il n’y aura qu’un endroit à contrôler.' },
        { t: 'Des siphons surveillés', x: 'Faites couler l’eau à chaque passage et regardez sous le meuble : une fuite lente abîme le bois sans bruit.' },
        { t: 'Des fenêtres vérifiées une à une', x: 'Poussez chaque croisée avant de partir. Un battant mal verrouillé laisse entrer la pluie, puis le reste.' },
        { t: 'Un balcon allégé', x: 'Moins de bacs, plus d’espace contre la façade, et des coupelles vides : la terrasse se lit d’un seul regard.' },
        { t: 'Un cahier dans le tiroir', x: 'Date de passage, ce qui a été vu, par qui. Trois lignes suffisent à raconter une année.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Neuilly-sur-Seine (92200) : quand le retour tourne court',
      paras: [
        'Valises dans l’entrée, enfants fatigués et une colonne dans la cuisine : l’**urgence** ne choisit pas son heure. Notre **société de désinsectisation** répond au **07 68 07 72 19** tous les jours, soirées comprises. Une chambre d’hôtel touchée ou des insectes ailés dans une pièce close méritent le même appel.',
        'Pour ce premier soir, fermez la pièce, jetez ce qui a été visité et laissez le reste en l’état. Votre **exterminateur** aura besoin de la piste intacte. Tant qu’elle reste visible, elle montre le chemin, et une nuit de patience vaut mieux qu’un nettoyage à minuit.',
      ],
    },
    mairieNote: 'Un logement fermé qui se dégrade et dont le propriétaire reste introuvable peut être signalé au syndic, puis à la mairie de Neuilly-sur-Seine si l’hygiène de l’immeuble est en cause. Pour une simple file de fourmis, le gardien et le syndic sont les bons interlocuteurs.',
  },
}

export default fiche
