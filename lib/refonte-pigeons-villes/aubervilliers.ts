// Dépigeonnage à Aubervilliers (26/12/2026). Angle : le grand volume et la porte ouverte, de l’entrepôt au porche ; dedans, dehors, entre les deux.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/aubervilliers.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('93001', 'Aubervilliers')
const INSEE: Source = { label: 'Insee, dossier complet, Aubervilliers (93001) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93001' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Comment un pigeon se retrouve-t-il au-dessus des cartons ? Il est entré par la porte, comme tout le monde. Entrepôts, porches, parkings, loggias : Aubervilliers est une ville de grands passages. Nous séparons le dehors du dedans, avec un filet, un grillage ou des pics, et nous remettons les lieux au propre.',
  societe: {
    titre: 'Société de dépigeonnage à Aubervilliers (93300) : tracer la limite entre dehors et dedans',
    paras: [
      'Pour un humain, un rideau métallique levé signifie que la journée commence. Pour un pigeon, c’est une grotte qui vient de s’ouvrir. Entre les deux, il n’y a aucun panneau, aucune frontière. Le travail d’une **société de dépigeonnage** consiste justement à en dessiner une, visible pour l’oiseau et discrète pour vous : à quel niveau doit-il s’arrêter, et que faut-il laisser libre pour les personnes, les chariots ou les véhicules ?',
      'La ville porte la marque de l’industrie. Elle a gardé des entrepôts, des commerces de gros et le **canal Saint-Denis**, autrefois bordé d’importantes activités portuaires. Elle a aussi gagné des résidences neuves, un campus et une place dallée au-dessus du métro. Du hangar à la loggia vitrée, la même question revient : où commence l’espace que l’on veut garder propre ?',
      'Nos techniciens viennent de **Saint-Maurice**, dans le Val-de-Marne, en semaine comme le dimanche, sans supplément. Si des grains ou des emballages éventrés attirent aussi des rongeurs, la page [dératisation à Aubervilliers](/deratisation/aubervilliers) traite ce second front.',
    ],
  },
  chiffres: [
    { valeur: '15 323', texte: 'habitants au km² à Aubervilliers : porches, halls et parkings servent à tout le monde, donc leur propreté aussi.', source: GEO },
    { valeur: '90,3 %', texte: 'des logements de la commune sont des appartements. La protection d’une loggia se pense alors avec celles qui la surplombent.', source: INSEE },
    { valeur: '12 kg', texte: 'le poids de fientes qu’un pigeon peut laisser en un an, selon la Ville de Paris. Sur un sol lisse ou une palette, on imagine vite l’effet.', source: PARIS_PIGEONS },
    { valeur: '16 à 19 jours', texte: 'de couvaison chez le biset. Un nid repéré dans une charpente impose donc d’organiser le travail autour de lui.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Pigeons à Aubervilliers : cinq façons d’entrer sans frapper',
    intro: 'Par le haut, par le côté, sous un porche ou entre deux garde-corps : voici ce qu’un technicien examine selon le secteur, et la barrière qui peut convenir.',
    zones: [
      {
        nom: 'Le centre et la place de la Mairie',
        texte: 'Fronton, lucarnes, **oculi** : la façade de l’hôtel de ville réunit les reliefs que l’on retrouve, en plus simple, sur les immeubles anciens du centre. Une lucarne est à la fois un perchoir et une entrée. Son appui reçoit l’oiseau, son châssis mal fermé le laisse passer. Nous traitons les deux ensemble, sinon le grenier se remplit pendant que la façade reste impeccable.',
        photo: photoVille('aubervilliers', 'hotel-de-ville-facade.jpg', 'La façade de l’hôtel de ville d’Aubervilliers, son fronton à horloge, ses lucarnes et ses oculi sous un ciel bleu', 'L’**hôtel de ville** : lucarnes et ouvertures rondes montrent où un oiseau peut se poser, puis se faufiler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Aubervilliers_2.jpg'),
      },
      {
        nom: 'L’ancienne manufacture et les halles de brique',
        texte: 'Les longs bâtiments de l’**ancienne manufacture des allumettes** et leur haute cheminée résument une architecture faite pour produire : des travées répétées, des toits à deux pentes, des portes hautes. Dans un volume de ce genre, l’oiseau vise la charpente. Un filet tendu à l’horizontale, sous les fermes, lui retire tout l’étage supérieur et laisse le sol aux activités humaines. La surface se mesure sur place.',
        photo: photoVille('aubervilliers', 'manufacture-allumettes.jpg', 'Les longs bâtiments de brique de l’ancienne manufacture des allumettes d’Aubervilliers et sa haute cheminée au fond', 'L’**ancienne manufacture des allumettes** : sous de longs toits, la charpente est l’étage à protéger.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aubervilliers_(93)_Manufacture_des_allumettes_372.jpg'),
      },
      {
        nom: 'L’écluse des Vertus et les bords du canal',
        texte: 'Trois écluses jalonnent le canal dans la commune, dont celle des **Vertus**. Le long de l’eau se succèdent entrepôts, logements récents et passages sous ouvrage. Les ponts et les quais dépendent de leurs gestionnaires, et nous n’y posons rien de notre propre chef. En revanche, un auvent de quai, une façade d’activité ou un balcon tourné vers le canal peuvent être équipés à la demande de leur propriétaire.',
        photo: photoVille('aubervilliers', 'ecluse.jpg', 'L’écluse des Vertus sur le canal Saint-Denis à Aubervilliers', 'L’**écluse des Vertus** : au bord du canal, chaque ouvrage a son gestionnaire et chaque façade son propriétaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cluse_Vertus_Aubervilliers_2.jpg'),
      },
      {
        nom: 'La place du Front-Populaire et la Plaine',
        texte: 'Une vaste **esplanade dallée**, des immeubles neufs, la station de métro et le campus Condorcet tout près. L’architecture récente aime les façades lisses, puis elle les creuse : loggias, retraits d’étage, casquettes au-dessus des halls. Ce sont ces creux qu’il faut inspecter avant la première nichée. Dans une résidence tout juste livrée, un filet coordonné entre voisins évite un patchwork de grillages bricolés.',
        photo: photoVille('aubervilliers', 'front-populaire.jpg', 'La place du Front-Populaire à Aubervilliers, une vaste esplanade dallée, des immeubles neufs et des grues', 'La **place du Front-Populaire** : des façades neuves, où les creux comptent plus que les corniches.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Place_du_Front_Populaire_%C3%A0_Aubervilliers_le_22_septembre_2017_-_1.jpg'),
      },
      {
        nom: 'La cité Villette et les Quatre-Chemins',
        texte: 'La **cité Villette**, dite des Quarante-Cinq, superpose des fenêtres et des balcons sur de grandes hauteurs. À cette échelle, un locataire voit son étage, le gardien voit le pied d’immeuble et personne ne voit l’ensemble. Croiser ces deux regards permet de situer l’appui fautif. La **Maladrerie**, autre grand ensemble de la ville, pose la même question avec un bâti différent : qui signale, qui commande, qui contrôle ?',
        photo: photoVille('aubervilliers', 'quarante-cinq.jpg', 'Les immeubles de la cité des Quarante-Cinq à Aubervilliers, la nuit', 'Les **Quarante-Cinq** à la nuit tombée : les fenêtres éclairées comptent moins, pour l’oiseau, que les appuis sombres.', 'Steven Strehl', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Aubervilliers_hlm_night.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Sous la charpente ou dans la jardinière : qui avez-vous vu à Aubervilliers ?',
    intro: 'Dans un hangar, le doute est mince. Sur un balcon donnant sur un square, il mérite dix secondes d’observation.',
    items: [
      {
        nom: 'Le biset, à l’aise sous un toit',
        texte: 'Ce pigeon gris au cou changeant vient d’une espèce des **parois rocheuses**. Une poutre à l’abri du vent lui rappelle son milieu d’origine, et la présence de gens au sol ne l’impressionne guère. S’il traverse votre local à heures fixes, notez son trajet : il relie en général une ouverture et un appui.',
        photo: { ...PH_BISET, legende: 'Des **bisets** au sol : la nourriture est en bas, le repos se prend plus haut.' },
      },
      {
        nom: 'Le ramier, visiteur des balcons plantés',
        texte: 'Plus lourd, plus rosé, avec du **blanc sur les côtés du cou** quand il est adulte. Vous le croiserez dans un arbre bien avant de le voir sous une charpente. Il s’intéresse néanmoins aux bacs profonds. Dans ce cas, on protège l’ouverture du balcon, car des pointes posées sur la rambarde n’empêcheraient pas l’atterrissage dans la terre.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** au nid : le feuillage reste son premier choix, la jardinière vient en second.' },
      },
      {
        nom: 'Le nid caché au-dessus des têtes',
        texte: 'Dans un local, il se trahit par des tiges tombées au sol, toujours au même endroit. Levez les yeux avec une lampe, sans grimper sur un rayonnage. Si la ponte a commencé, la loi interdit de détruire ou d’enlever le nid : on balise la zone dessous et l’activité continue **à côté**.',
        photo: { ...PH_NID, legende: 'La ponte compte en général **deux œufs**. Ici dans un bac, ailleurs sur une poutre.' },
      },
      {
        nom: 'Les fientes, alerte pour le stock et pour les poumons',
        texte: 'Une goutte sur un emballage se voit. Un amas sur un faux plafond, bien moins, et c’est lui qui se dessèche. Les poussières inhalées peuvent transmettre l’**ornithose**. L’INRS conseille d’humidifier et de limiter les jets haute pression. Un salarié n’a pas à improviser ce nettoyage avec un balai.',
        photo: { ...PH_FIENTES, legende: 'Un **amas sec** : ni balai ni soufflette, sous peine de le faire voler dans tout le local.' },
      },
    ],
  },
  local: {
    titre: 'Une porte ouverte, une charpente, un porche : la mécanique d’une intrusion à Aubervilliers',
    paras: [
      'Suivons l’oiseau un instant. Il aperçoit quelque chose à manger près d’un **quai de chargement**. Il se pose, picore, recule quand un camion arrive. Au lieu de repartir vers le ciel, il s’envole vers le fond, là où il fait sombre et où une poutre l’attend. Il vient de découvrir que l’intérieur est plus calme que l’extérieur. Demain, il se passera du repas et ira droit à la poutre.',
      'Trois réponses existent, et elles ne se valent pas. Le chasser à grands gestes l’oblige à voler plus loin dans le bâtiment. Fermer la porte marche très bien, sauf que l’on doit travailler. Isoler le **haut du volume** laisse vivre le reste : sous le filet, on circule ; au-dessus, il n’y a plus rien à gagner. Il faut encore que l’oiseau soit sorti avant la fermeture, ce qui se vérifie.',
      'L’habitation connaît la version réduite du même scénario. Un **porche** profond, un parking en rez-de-chaussée, une coursive ouverte : on est à l’abri sans être chez quelqu’un. Les luminaires, chemins de câbles et tuyaux y offrent des appuis étroits que des pics ou un filet partiel peuvent condamner. Dans une ville où les appartements dominent, ces espaces intermédiaires passent sous la responsabilité de tous, donc parfois de personne.',
      'Il existe enfin un entre-deux plus sournois : le chantier. Un immeuble en travaux reste ouvert pendant des mois, avec des dalles nues et des baies sans fenêtre. Nous ne disons pas que chaque grue amène ses pigeons. Nous conseillons seulement de **vérifier les gaines, les combles et les loggias** avant de poser les menuiseries, car un nid oublié derrière une cloison coûte bien plus à retrouver.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Aubervilliers (93300) : comment nous reprenons un volume aux oiseaux',
    etapes: [
      { t: 'Relever les ouvertures', x: 'Portes, impostes, lucarnes, grilles : nous listons ce qui s’ouvre et ce qui reste béant, à partir de vos photos ou d’une visite. Un balcon coûte **150 € TTC au minimum, protection posée**. Entrepôt, porche, façade ou toit : un devis gratuit est rédigé selon les dimensions ([voir le détail des prix](/tarifs/pigeons)).' },
      { t: 'Faire sortir avant de fermer', x: 'Aucun oiseau ne doit rester coincé derrière la barrière. On ménage une issue vers la lumière, on observe, on recommence si nécessaire. En présence d’**œufs ou de jeunes**, la zone est laissée tranquille et le reste du chantier s’organise autour.' },
      { t: 'Nettoyer de haut en bas', x: 'Les poutres d’abord, le sol ensuite, toujours à l’humide. Les stocks et les machines doivent être écartés ou couverts par vos soins avant l’arrivée de l’équipe. Une **désinfection** des surfaces souillées termine cette phase.' },
      { t: 'Tendre, fixer, essayer', x: 'Le filet se règle au câble, les pics suivent les appuis, le grillage garnit les ouvertures inutilisées. On manœuvre ensuite portes et rideaux pour vérifier que rien n’accroche. La pose est couverte **un an**, avec retour de notre part si un passage a échappé à la première lecture.' },
    ],
  },
  cas: {
    titre: 'Un entrepôt n’a pas besoin d’un exterminateur : cinq scènes imaginées à Aubervilliers',
    cas: [
      { t: 'Le grossiste et ses cartons', x: 'Scène inventée : une réserve ouverte sur cour, des palettes de textile, trois taches le lundi matin. L’urgence est de déplacer la marchandise. La solution, elle, consiste à tendre un filet sous la charpente et à garder les allées dégagées.' },
      { t: 'Le porche où l’on attend le bus', x: 'Pure hypothèse là aussi : des oiseaux alignés sur un tuyau, juste au-dessus des boîtes aux lettres. Le tuyau ne peut pas disparaître. Des pics adaptés à son diamètre ou un caisson de filet font perdre la place sans toucher au réseau.' },
      { t: 'La loggia d’une résidence récente', x: 'Le locataire du quatrième stocke des cartons depuis l’emménagement, puis découvre un oiseau immobile derrière. S’il n’y a pas de ponte, on vide, on lave et on ferme. S’il y en a une, les cartons restent là encore quelques semaines.' },
      { t: 'Le faux plafond d’un commerce', x: 'Admettons qu’une dalle soit tachée et qu’on entende marcher. On soulève la dalle voisine, avec un masque, pour regarder. Il peut s’agir d’un pigeon entré par une grille, ou de tout autre chose. La suite dépend de ce constat, pas d’une supposition.' },
      { t: 'Le parking ouvert sur deux côtés', x: 'Dernier exemple fictif : des voitures salies toujours aux mêmes places. Un plan des emplacements touchés dessine les poutres concernées. Le gestionnaire protège ces travées plutôt que la totalité du niveau.' },
    ],
  },
  quiPaie: {
    titre: 'Local loué, porche commun, loggia : la répartition des frais à Aubervilliers',
    paras: [
      '**Dans un local professionnel**, tout se lit dans le bail. Il indique qui entretient la toiture, les façades et les équipements. À défaut de clause claire, écrivez au bailleur avant de commander une fixation : un filet sous charpente touche à la structure, et son accord vous évitera un désaccord à la sortie.',
      '**Dans un immeuble géré par un bailleur ou un syndic**, le porche, la façade et le toit ne relèvent pas d’un occupant. Pour obtenir un dépigeonnage des parties communes, signalez l’emplacement par écrit, en décrivant ce que l’on voit au sol et ce que l’on voit au plafond. Pour votre balcon, le nettoyage courant vous incombe si vous êtes locataire, d’après la liste des **réparations locatives** publiée par l’administration.',
      '**Quand quelqu’un jette à manger**, protéger ne suffit plus à calmer le jeu. Le règlement sanitaire départemental, à son article 120, proscrit les dépôts de nourriture propres à attirer les pigeons. Un rappel dans le hall, puis un courrier du gestionnaire, valent mieux qu’une dispute. Les autres cas de partage sont détaillés dans [nuisibles : locataire, bailleur ou syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Un pigeon vole dans mon entrepôt d’Aubervilliers : comment le faire sortir ?', a: 'Arrêtez la poursuite. Ouvrez la porte la plus claire, éteignez à l’intérieur si l’activité le permet et dégagez le passage. Il descendra vers la lumière. Une fois sorti, cherchez pourquoi il était entré, puis fermez ce chemin.' },
    { q: 'Le dépigeonnage d’une charpente oblige-t-il à arrêter le travail ?', a: 'Cela se découpe en travées. Il faut toutefois libérer la zone située dessous, pour la sécurité et pour le nettoyage. Les conditions sont fixées au devis, avec le moyen d’accès retenu, une nacelle au besoin.' },
    { q: 'Des lanières souples à la porte arrêtent-elles les pigeons ?', a: 'Elles gênent le vol direct, mais un oiseau qui marche peut passer dessous et une lanière cassée laisse un trou. C’est un complément pour une porte très utilisée. La charpente reste l’endroit à lui retirer.' },
    { q: 'Quel est le prix d’un dépigeonnage à Aubervilliers ?', a: 'Le premier palier est de **150 € TTC, pose incluse**, pour un rebord ou un balcon. Dès qu’il s’agit d’un hangar, d’un porche, d’un toit ou d’une façade, le montant figure sur un devis gratuit. Repères : [tarifs pigeons](/tarifs/pigeons).' },
    { q: 'Mon balcon donne sur le canal Saint-Denis : est-ce un inconvénient ?', a: 'L’eau n’explique pas à elle seule une installation. Regardez la profondeur du balcon, son encombrement et l’abri qu’il procure. Un rebord exposé au vent intéresse moins qu’un angle couvert, même si la vue est identique.' },
    { q: 'Je travaille près du campus Condorcet et les appuis du bureau sont salis : à qui parler ?', a: 'Au service qui gère le bâtiment. Donnez-lui le numéro de façade, l’étage et une photo prise de l’extérieur. Nous pouvons répondre directement à sa demande de devis, pour les façades comme pour la toiture.' },
    { q: 'Notre résidence est neuve : faut-il déjà penser aux pigeons ?', a: 'C’est le moment le plus simple pour prévoir un dépigeonnage préventif, puisque aucun nid ne complique le calendrier. Observez les loggias pendant une saison. Si un creux attire, le règlement de copropriété peut fixer une couleur et un modèle de filet pour tous.' },
    { q: 'Les pigeons du porche salissent les poussettes : solution rapide ?', a: 'Déplacez d’abord les poussettes, puis demandez au gestionnaire un nettoyage humide. La protection du tuyau ou de la poutre au-dessus viendra fermer la question. Laver chaque semaine sans poser de barrière ne mène nulle part.' },
    { q: 'Que se passe-t-il si vous trouvez un nid dans notre réserve ?', a: 'Vide et abandonné, il part avec le nettoyage. Occupé, il demeure en place : le code de l’environnement interdit d’y porter atteinte volontairement. Nous délimitons alors la zone à éviter et nous programmons la suite après l’envol.' },
    { q: 'Au bout de combien de temps les petits volent-ils ?', a: 'Les premiers essais ont lieu vers 35 à 37 jours. Attendez de constater que le nid est réellement déserté, par exemple sur deux observations espacées, avant de confirmer le rendez-vous de pose.' },
    { q: 'Le filet résiste-t-il au passage d’un chariot élévateur ?', a: 'Il ne doit pas se trouver sur sa trajectoire. La hauteur de pose se décide avec vous, d’après le mât le plus haut et les portes en service. Un accrochage n’entre pas dans l’usure ordinaire : signalez-le sans tarder.' },
    { q: 'Nos salariés peuvent-ils nettoyer eux-mêmes ?', a: 'Pour une salissure fraîche et isolée, oui, à l’eau et avec des gants. Pour un dépôt ancien, il faut une méthode humide, une combinaison et une protection respiratoire. Notre dossier sur les [fientes de pigeon](/blog/fientes-de-pigeon-dangers-nettoyage) précise les étapes.' },
    { q: 'Une personne immunodéprimée travaille dans le local : que faire ?', a: 'Elle ne doit pas participer au nettoyage ni rester dans la zone pendant l’opération. Prévenez-nous à la prise de rendez-vous et parlez-en au médecin du travail, qui connaît son poste et pourra la conseiller.' },
    { q: 'Vos méthodes tuent-elles les oiseaux ?', a: 'Non. Ni poison, ni glu, ni capture, ni stérilisation. Nous fermons un espace, et l’animal en cherche un autre. Un filet bien tendu ne le retient pas prisonnier ; un filet lâche, si, d’où le soin mis au réglage.' },
    { q: 'Un drone, un laser ou une buse feraient-ils mieux ?', a: 'Nous n’utilisons rien de tout cela. Un oiseau dérangé revient dès que la gêne s’arrête, surtout si une poutre sèche l’attend. Notre traitement agit sur le lieu lui-même, de jour comme de nuit, sans dépendre de la surprise.' },
    { q: 'Le propriétaire refuse que je perce la façade : existe-t-il une autre voie ?', a: 'Certains appuis acceptent un collage, et une loggia peut parfois recevoir des attaches placées à l’intérieur de l’embrasure. L’accord reste nécessaire. Présentez-lui le devis : il y verra l’emplacement exact des fixations.' },
    { q: 'Ces petites bêtes grises près de la poutre, qu’est-ce que c’est ?', a: 'Un nid déserté peut abriter des acariens et des insectes. Prélevez-en une avec du ruban adhésif et montrez-la-nous. Dans un logement, si les boutons apparaissent la nuit, pensez aussi aux [punaises de lit à Aubervilliers](/punaises-de-lit/aubervilliers).' },
    { q: 'Est-ce un pigeon ou un rongeur que j’entends au-dessus du plafond ?', a: 'L’horaire renseigne : le pigeon est actif le jour, il marche et roucoule. Un trottinement nocturne fait penser à autre chose. Comparez avec notre guide [quel animal dans le faux plafond](/blog/bruits-faux-plafond-quel-animal).' },
    { q: 'Quelles communes couvrez-vous autour d’Aubervilliers ?', a: '[Saint-Denis](/depigeonnage/saint-denis), La Courneuve et Pantin, ainsi que les arrondissements qui touchent la ville : [Paris 18e](/depigeonnage/paris-18) et [Paris 19e](/depigeonnage/paris-19). La page [dépigeonnage](/services/pigeons) présente nos interventions dans toute la région.' },
    { q: 'De quelles informations avez-vous besoin pour un grand local ?', a: 'La hauteur sous charpente, la longueur approximative, les horaires d’activité et la liste des portes utilisées. Quatre photos prises aux angles nous aident énormément. Envoyez-les au **07 68 07 72 19** par WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Aubervilliers', 'quartiers, canal Saint-Denis, industrie, aménagements'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Aubervilliers (93300) : la règle du dehors et du dedans',
      points: [
        '**Dedans** : on fait sortir l’oiseau, puis on isole la charpente.',
        '**Dehors** : on protège l’appui qui lui sert d’étape avant d’entrer.',
        '**Entre les deux** : porches et parkings demandent une décision du gestionnaire.',
        '**Nid occupé** : la zone est contournée, pas vidée.',
        '**Marchandise** : à écarter avant tout nettoyage, même humide.',
        '**Hangars, toits, façades** : devis gratuit après photos ou visite.',
        '**Balcon ou rebord** : premier prix à 150 € TTC avec la pose, garantie d’un an ([en savoir plus](/tarifs/pigeons)).',
      ],
    },
    barometre: 'La densité est calculée à partir de données publiques, la part d’appartements provient du recensement, et les données sur l’oiseau de la Ville de Paris et de Wikipédia. Pour un exemple à taille domestique, regardez [ce balcon débarrassé de ses fientes](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Dans un hangar, on croise aussi des moineaux et, l’été, des hirondelles. Leur protection s’étend au nid, et aucune barrière ne se pose contre eux. Avant d’appeler, comparez votre photo avec l’outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Quel dispositif anti-pigeons pour un hangar, un porche ou une loggia d’Aubervilliers ?',
      intro: 'Avant tout dépigeonnage, on fixe l’emplacement de la limite ; le matériel vient après. Une fois la ligne tracée, l’équipement découle de la largeur à fermer et de ce qui doit continuer à passer.',
      items: [
        { t: 'Filet horizontal sous charpente', x: 'Il transforme le haut du bâtiment en espace inaccessible. Luminaires et descentes d’eau se repèrent avant le devis, car ils doivent rester accessibles après la pose.' },
        { t: 'Filet vertical de loggia ou de baie', x: 'Il ferme l’ouverture elle-même. Le câble longe le plafond, les côtés et le garde-corps. La main ne passe pas, le pigeon non plus, l’air si.' },
        { t: 'Pics sur tuyaux, poutrelles et appuis', x: 'Utiles quand on ne peut pas tendre de filet. Ils conviennent à une ligne étroite, dans un porche ou au-dessus d’une enseigne, sur un métal propre et sec.' },
        { t: 'Grillage sur les ouvertures sans usage', x: 'Lucarne condamnée, aération haute, imposte cassée : on y fixe des mailles solides, après contrôle de l’intérieur. L’air continue de circuler.' },
        { t: 'Fil tendu sur rambardes de coursive', x: 'Là où des mains se posent chaque jour, il retire l’équilibre à l’oiseau sans blesser personne. Il se place légèrement au-dessus du tube.' },
      ],
    },
    pourquoi: {
      titre: 'Confier son dépigeonnage à une équipe qui pense aussi à vos allées et venues',
      items: [
        { t: 'On garde les portes utiles', x: 'Votre activité dicte le dessin du filet. Une fermeture qui bloque un quai serait retirée au bout d’une semaine, et tout recommencerait.' },
        { t: 'On vérifie qu’il ne reste personne', x: 'Avant de fermer le dernier côté, on regarde et on écoute. Un battement d’aile derrière la barrière, et tout s’arrête.' },
        { t: 'On chiffre par zone', x: 'Charpente, porche, façade : le devis sépare les postes. Vous pouvez commencer par le plus gênant et garder le reste pour plus tard.' },
        { t: 'On parle au bon interlocuteur', x: 'Bailleur, gestionnaire ou exploitant : nous adaptons les explications techniques à celui qui signera.' },
        { t: 'On ne joue pas avec la peur', x: 'Pas de discours alarmiste sur les maladies. Une petite trace se nettoie, un gros dépôt demande un traitement méthodique, et voilà tout.' },
        { t: 'On intervient aussi en hauteur', x: 'Toitures et façades font partie de notre travail, toujours sur devis. L’accès est étudié à ce stade, avec une nacelle si la configuration l’exige.' },
      ],
    },
    attente: {
      titre: 'En attendant le filet à Aubervilliers : limiter les dégâts au sol et sur le stock',
      faire: [
        'Décaler les **palettes** situées sous les poutres occupées.',
        'Noter sur un plan les **places de parking** ou les travées salies.',
        'Fermer les **portes** entre deux passages, quand c’est possible.',
        'Ramasser les **denrées** tombées près du quai ou du porche.',
        'Afficher un mot pour signaler un **nid occupé** à l’équipe.',
      ],
      eviter: [
        'Courir après l’oiseau **sous la charpente**.',
        'Utiliser une **soufflette** ou un balai sur des dépôts secs.',
        'Escalader un **rayonnage** pour atteindre une poutre.',
        'Tendre une **bâche** flottante où des ailes pourraient se prendre.',
        'Refermer un local **sans avoir regardé** en hauteur.',
      ],
      note: 'Le grain et les restes de repas attirent plusieurs visiteurs à la fois : notre article [oiseaux nourris, rats invités](/blog/nourrir-oiseaux-pigeons-attire-rats) explique pourquoi il faut agir sur le sol autant que sur le plafond.',
    },
    tarifsIntro: 'À Aubervilliers, l’écart de prix entre deux dépigeonnages vient du volume et de l’accès. Un balcon garde un tarif d’entrée connu à l’avance, un entrepôt se mesure travée par travée avant d’être chiffré.',
    garantie: {
      titre: 'Garantie d’un an : surveiller un filet là où l’on travaille',
      paras: [
        'Dans un local en activité, le premier ennemi du filet n’est pas l’oiseau, c’est le choc. Un mât, une échelle, un carton trop haut peuvent détendre un angle. Désignez une personne qui lève la tête une fois par mois et qui note ce qu’elle voit. Un jour de la taille d’une main se repère depuis le sol.',
        'Si un pigeon trouve un contournement pendant les **douze mois** qui suivent la pose, nous revenons corriger. Un dommage causé par un engin ou par des travaux sort de ce cadre : envoyez une photo, et la remise en état fera l’objet d’un devis.',
      ],
    },
    pros: {
      titre: 'Grossistes, gestionnaires, studios, bailleurs : quatre besoins, quatre réglages',
      intro: 'Commerces de gros, bureaux, enseignement et logement cohabitent dans la ville. Un pigeon pose à chacun un problème différent : une perte, une image, une plainte ou une glissade.',
      items: [
        { t: 'Négoce et logistique', x: 'Priorité au stock et à la circulation. Le filet se place au-dessus de la zone de levage, et le traitement des dépôts se programme quand les allées sont vides.' },
        { t: 'Studios et bureaux', x: 'Le roucoulement s’entend, la fiente se voit. Appuis de fenêtre, terrasses techniques et prises d’air sont examinés avec le responsable du site.' },
        { t: 'Bailleurs et résidences', x: 'La liste des loggias touchées, tenue par le gardien ou le conseil, oriente la commande. Notre page [copropriétés et syndics](/professionnels/coproprietes) décrit ce fonctionnement.' },
        { t: 'Commerces de bouche', x: 'Rien ne doit tomber près des aliments. Le haut de la réserve, l’auvent de livraison et le local à déchets passent en premier. Consultez aussi l’espace [pour les professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Prévention à Aubervilliers : cinq réglages pour que la porte ouverte reste la vôtre',
      items: [
        { t: 'Réparer les fermetures automatiques', x: 'Une porte censée redescendre seule et qui reste bloquée à mi-hauteur invite l’oiseau. L’entretien du mécanisme fait partie de la lutte.' },
        { t: 'Rendre le quai sans intérêt', x: 'Sacs déchirés, grains et miettes se balaient à la fin de chaque déchargement. Un sol vide raccourcit la visite.' },
        { t: 'Garder un haut de volume dégagé', x: 'Pas de carton oublié sur une passerelle, pas de vieux câble en boule. Une surface encombrée retient les brindilles.' },
        { t: 'Contrôler après des travaux', x: 'Une saignée, un passage de gaine ou une dalle déposée ouvre un chemin. Faites le tour avant le départ de l’artisan.' },
        { t: 'Habiter sa loggia', x: 'Un pliant, une plante fournie, une visite chaque matin : l’espace redevient une pièce. S’il sert de débarras, videz-le au moins au printemps.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Aubervilliers (93300) : ce qui bloque une activité ou un passage',
      paras: [
        'Une ligne de production sous des fientes, un sol de porche devenu patinoire, un oiseau pris dans une ancienne bâche, une évacuation de toit obstruée avant l’orage : dites le mot **urgence** en appelant. Nous vous indiquons d’abord comment sécuriser, ensuite ce que l’équipe peut faire sur place.',
        'Composez le **07 68 07 72 19**, même un jour férié : le tarif est identique. Gardez votre téléphone à portée pour photographier le plafond et le sol, sans vous placer dessous. Un oiseau blessé a besoin d’un centre de soins, pas d’un bricolage.',
      ],
    },
    mairieNote: 'La **mairie d’Aubervilliers** agit sur l’espace public. Pour un porche ou une façade d’immeuble, contactez le **bailleur** ou le **syndic** ; pour un local professionnel, relisez le **bail**. Les berges du canal ont leur propre gestionnaire.',
  },
}

export default fiche
