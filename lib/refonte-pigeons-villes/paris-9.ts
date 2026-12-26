// Dépigeonnage à Paris 9e (26/12/2026). Angle : cours et courettes, garder la lumière du puits en fermant le passage aux oiseaux.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-9.txt et punaises-plus/insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75109', 'Paris 9e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 9e Arrondissement (75109) : époque de construction des logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75109' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Vous ouvrez la fenêtre de la cuisine pour avoir un peu de jour, et ce sont des battements d’ailes qui entrent. Les courettes du 9e donnent de la lumière aux logements et des appuis aux pigeons. Nous enlevons la saleté, nous fermons le puits aux oiseaux, et le ciel reste visible.',
  societe: {
    titre: 'Dépigeonnage à Paris 9e (75009) : regarder la cour avant la rue',
    paras: [
      'De la rue, tout va bien. La façade est propre, le trottoir aussi. Puis on pousse la porte du fond, on lève la tête, et le problème apparaît : des rebords blanchis sur cinq niveaux, une verrière opaque, une odeur qui stagne. Dans le 9e, le dépigeonnage peut se jouer **derrière l’immeuble**, là où ni le passant ni le syndic ne vont chaque semaine.',
      'Une courette ne se traite pas comme un balcon. Elle appartient à tout le monde, elle éclaire des salles de bains et des cuisines, elle contient des tuyaux, des câbles, un vasistas que l’on doit pouvoir ouvrir. Une **société de dépigeonnage** a donc deux mandats en un : arrêter les oiseaux et ne pas voler la lumière. Une maille fine bien tendue y parvient, un grillage opaque ou une bâche, jamais.',
      'Nous partons de **Saint-Maurice** et passons aussi le soir, le samedi ou le dimanche, sans majoration, ce qui aide quand il faut entrer dans plusieurs logements. Le fond d’une cour raconte parfois d’autres histoires : un sac éventré ou des trous au ras du sol mènent à la [dératisation à Paris 9e](/deratisation/paris-9), des insectes le long d’une colonne d’eau aux [cafards à Paris 9e](/cafards/paris-9).',
    ],
  },
  chiffres: [
    { valeur: '2 logements sur 3', texte: 'parmi les résidences principales du 9e datent d’avant 1919 (67,7 %). C’est l’époque des immeubles bâtis autour d’une cour, éclairés par le dedans autant que par la rue.', source: INSEE },
    { valeur: '26 300', texte: 'habitants au km², environ : la place manque, et le moindre puits de jour dessert des cuisines, des salles d’eau et des chambres empilées.', source: GEO },
    { valeur: '23 000', texte: 'bisets dans la capitale entière, selon l’étude de 2016 et 2017 reprise par la Ville. Une cour salie n’exige pas une foule, quelques fidèles suffisent.', source: PARIS_PIGEONS },
    { valeur: '35 à 37 jours', texte: 'environ entre l’éclosion et les premiers vols d’un jeune biset. Un puits où l’on couve ne se ferme pas avant.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Cours, cités et passages du 9e : cinq manières de laisser entrer le jour et les pigeons',
    intro: 'Large ou étroite, vitrée ou à ciel ouvert, plantée ou nue : la forme du vide commande la protection. Tour d’horizon, du bas de l’arrondissement jusqu’aux premières pentes de la butte.',
    zones: [
      {
        nom: 'Le square d’Orléans et la Nouvelle Athènes',
        texte: 'Une fontaine, des arbres, des colonnes : le **square d’Orléans** est une cour devenue jardin. À cette échelle, tendre un filet d’un bord à l’autre n’aurait aucun sens. On protège les éléments un à un : bandeaux au-dessus des colonnes, garde-corps, dernier étage en retrait. Les arbres ajoutent un candidat, le **ramier**, qu’il faut chercher dans le feuillage et non sur la pierre.',
        photo: photoVille('paris-9', 'square-d-orleans.jpg', 'La cour du square d’Orléans, sa fontaine et sa façade claire à colonnes', 'Le **square d’Orléans** : une cour ample et plantée se protège point par point.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Square_d%27Orl%C3%A9ans.jpg'),
      },
      {
        nom: 'La cité Bergère et le Faubourg-Montmartre',
        texte: 'On y entre par un porche voûté, sous un balcon à consoles. Ce passage couvert offre à l’oiseau **un plafond, des corniches et peu de pluie**. Les fientes tombent alors sur le chemin commun, celui des valises et des livraisons. Nous regardons les moulures de la voûte, les luminaires et le balcon qui la surmonte. Quand une cité est privée, le devis s’adresse à son gestionnaire.',
        photo: photoVille('paris-9', 'g-cite-bergere-2.jpg', 'Le porche voûté de la cité Bergère, son balcon à consoles et l’allée intérieure au fond', 'Le porche de la **cité Bergère** : consoles, corniche et voûte, trois appuis au-dessus d’un seul passage.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_9e_Cit%C3%A9_Berg%C3%A8re_422.jpg'),
      },
      {
        nom: 'Le passage Verdeau et les galeries vitrées',
        texte: 'Une galerie couverte vit de sa **verrière**. Que des oiseaux se posent dessus, et la lumière baisse, carreau après carreau. Qu’un panneau s’entrouvre, et ils passent à l’intérieur. Le travail se partage entre la crête, où ils se perchent, et les ouvertures d’aération, qu’un grillage ferme sans les boucher. Le verre lui-même ne doit porter ni un technicien ni une fixation improvisée.',
        photo: photoVille('paris-9', 'g-passage-verdeau.jpg', 'L’entrée du passage Verdeau, ses lanternes, sa grille et sa galerie vitrée au fond', 'Le **passage Verdeau** : au bout de la galerie, la verrière donne toute la clarté du lieu.', 'Guilhem Vellut from Paris, France', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Passage_Verdeau,_Paris_30_July_2016.jpg'),
      },
      {
        nom: 'La rue des Martyrs, ses boutiques et leurs arrière-cours',
        texte: 'Côté rue, des bannes, des étals, des clients. Côté cour, des cageots, un local à déchets et la fenêtre d’un laboratoire. Pour un commerce de bouche, **l’arrière compte plus que la devanture** : c’est là que l’oiseau peut trouver à manger au calme. Fermer les bacs et vider les caisses précède toute pose. Ensuite seulement, on équipe le rebord au-dessus de la porte de service et l’appui voisin.',
        photo: photoVille('paris-9', 'rue-des-martyrs.jpg', 'La rue des Martyrs, ses stores colorés, ses passants et ses façades à garde-corps', 'La **rue des Martyrs** : les étals se voient, les arrière-cours se devinent à peine.', 'A bit iffy', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Martyrs,_Paris.jpg'),
      },
      {
        nom: 'L’Opéra et la Chaussée-d’Antin',
        texte: 'Autour de l’**Opéra Garnier** se rassemblent bureaux, hôtels et grands immeubles de commerce. Un immeuble de cette taille peut cacher une cour profonde, encombrée de gaines et de climatiseurs. Un oiseau y gagne des étagères tièdes, un salarié y perd la vue de son poste de travail. Avant de tendre quoi que ce soit, il faut lister ce qui doit rester accessible : trappes, moteurs, issues de secours, fenêtres de désenfumage.',
        photo: photoVille('paris-9', 'opera-garnier.jpg', 'La façade principale de l’opéra Garnier, ses colonnes et ses groupes dorés', 'L’**opéra Garnier** : derrière une façade d’apparat du quartier peut se cacher une cour technique.', 'Suicasmo', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Principal_facade_of_the_Op%C3%A9ra_Garnier_20150803.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Ce que l’on voit, entend et trouve dans une courette du 9e',
    intro: 'Un puits de jour amplifie les sons et cache les recoins. Croisez vos sens : l’oreille indique l’étage, l’œil confirme l’oiseau, le sol donne la date.',
    items: [
      {
        nom: 'Le biset, roucoulement en écho',
        texte: 'Dans un conduit étroit, un seul couple peut sembler une volière. Le **biset**, gris au cou chatoyant, s’y sent protégé du vent et des rapaces. Il se cale sur un coude de tuyau, un appui de vasistas, une grille d’aération. Pour le situer, regardez à l’opposé de votre fenêtre : on repère mal ce qui se trouve juste au-dessus de soi, alors que le voisin d’en face voit tout.',
        photo: { ...PH_BISET, legende: 'Des **bisets** : deux oiseaux et un peu d’écho font croire à une colonie.' },
      },
      {
        nom: 'Le ramier, seulement si la cour est verte',
        texte: 'Une cour minérale ne l’attire guère. Mais qu’un arbre dépasse le deuxième étage, et ce grand pigeon **au cou marqué de blanc** devient plausible. Il niche dans les branches et, de plus en plus, dans les jardinières. Fermer les appuis ne résoudra rien s’il loge dans le feuillage ; et tant qu’il y élève ses petits, l’élagage du houppier attendra.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier au nid** : dans une cour, cherchez-le d’abord dans l’arbre.' },
      },
      {
        nom: 'Le nid posé sur un tuyau',
        texte: 'Un collier de fixation, trois tiges, et la construction tient. Elle passe inaperçue jusqu’au jour où un plombier la découvre. **Consigne à tous les artisans : on n’y touche pas** si un œuf ou un jeune s’y trouve. Le code de l’environnement interdit toute atteinte volontaire. La colonne d’eau sera réparée autrement ou plus tard, sauf danger, auquel cas on demande conseil avant d’agir.',
        photo: { ...PH_NID, legende: 'Un **nid avec ponte** en jardinière : le même assemblage de tiges peut tenir sur une canalisation.' },
      },
      {
        nom: 'La couche au fond du puits',
        texte: 'Peu de pluie, peu de soleil, pas de passage : les fientes s’y accumulent sans être lavées. Elles bouchent le **siphon de sol**, puis l’eau stagne. En séchant, elles produisent une poussière que l’air ascendant peut porter vers les fenêtres ouvertes. C’est le cas où un balayage part d’une bonne intention et expose tout l’immeuble. Fermez la fenêtre, prévenez le syndic et n’y touchez pas.',
        photo: { ...PH_FIENTES, legende: 'Des **fientes en épaisseur** : au fond d’une courette, ni la pluie ni le vent ne font le ménage.' },
      },
    ],
  },
  local: {
    titre: 'La lumière du puits : pourquoi les cours du 9e plaisent aux pigeons autant qu’aux habitants',
    paras: [
      'Mettez-vous à la place d’un oiseau de falaise. Quatre parois verticales, des ressauts réguliers, un morceau de ciel au-dessus et presque aucun danger au sol. L’architecte du XIXe siècle voulait éclairer des cuisines ; il a dessiné, sans y penser, **une crevasse confortable**. Plus la cour est étroite, plus l’abri est complet, et plus chaque salissure se concentre sur une petite surface.',
      'L’arrondissement a deux reliefs. Au sud, un terrain plat autour de la Chaussée-d’Antin et du Faubourg-Montmartre ; au nord, les rues commencent à grimper vers Montmartre. Dans la pente, **les niveaux se décalent** : le premier étage de l’un regarde le troisième de l’autre, et un toit bas peut servir de terrasse d’envol pour la cour voisine. Un repérage limité à votre immeuble manquerait la moitié de l’explication.',
      'La lumière impose ses propres règles. Chaque lame, chaque maille, chaque support ajouté enlève un peu de clarté aux étages inférieurs, déjà les moins servis. Un filet fin, posé **en haut du puits**, prive moins qu’une succession de protections à chaque fenêtre. Il demande en contrepartie un accord collectif, une trappe pour l’entretien et une surveillance des feuilles qui viendraient s’y déposer.',
      'Et puis il y a la fenêtre d’en face. Dans une courette, chacun est à la fois témoin et voisin. Le locataire du rez-de-chaussée respire ce que laisse tomber le cinquième ; celui du cinquième ne descend jamais voir. Faire circuler **une même photo du sol** dans la cage d’escalier produit plus d’effet qu’une pétition, et permet à tous de demander la même chose au syndic.',
    ],
  },
  intervention: {
    titre: 'Traitement d’une cour envahie par les pigeons à Paris 9e (75009), du sol au ciel',
    etapes: [
      { t: 'Dresser le plan du puits', x: 'Dimensions approximatives, nombre de fenêtres, canalisations, verrière, nids : photos prises d’en bas et du dernier étage. La cour se chiffre **sur devis gratuit**. Si seul votre appui ou votre balcon est touché, le tarif démarre à **150 € TTC**, pose comprise ([combien coûte un dépigeonnage](/tarifs/pigeons)).' },
      { t: 'Prévenir l’immeuble', x: 'Un mot dans l’entrée demande de **fermer les fenêtres sur cour** à l’heure dite et de rentrer le linge. L’accès au fond est neutralisé. Cette étape ne coûte rien et évite que la poussière d’un dépôt ancien n’entre dans une cuisine.' },
      { t: 'Laver de haut en bas', x: 'Les rebords sont imbibés, grattés encore humides, essuyés ; le sol vient en dernier, siphon compris. Tout part en sacs fermés, puis la **désinfection** termine le travail. L’équipe porte gants, combinaison et protection respiratoire.' },
      { t: 'Fermer sans assombrir', x: 'Filet horizontal en tête de puits, pics sur un ressaut isolé, grillage sur une aération : le choix dépend des quatre faces. Nous vérifions que les vasistas s’ouvrent encore. La pose est **garantie un an**, retouche comprise si un oiseau découvre un passage.' },
    ],
  },
  cas: {
    titre: 'Inutile de chercher un exterminateur de pigeons dans le 9e : cinq cours, cinq remèdes',
    cas: [
      { t: 'La salle de bains sans air', x: 'Imaginons une locataire du deuxième qui n’ouvre plus son vasistas : l’appui est un perchoir. Elle demande des pics, nous regardons au-dessus. Le même rebord existe à chaque niveau. Une bande chez elle la soulagerait, le filet en haut du puits soulagerait les six étages. Elle choisit de porter la question au syndic.' },
      { t: 'La verrière du rez-de-chaussée', x: 'Un atelier de création occupe le fond d’une cour couverte de verre. Le plafond a jauni, puis noirci. Situation type : les oiseaux se tiennent sur le chéneau qui longe le toit vitré. On nettoie depuis un accès étudié, on protège le chéneau, et le jour revient sur les tables de travail.' },
      { t: 'La cage d’escalier ouverte', x: 'Un carreau manque à la fenêtre du palier. Des pigeons entrent, se perchent sur la rampe, salissent les marches. Dans ce scénario, le premier geste est de remplacer la vitre après avoir contrôlé qu’aucun nid ne se cache en haut. Le second consiste à laver les marches à l’humide, étage par étage.' },
      { t: 'La cour partagée par deux immeubles', x: 'Un mur mitoyen, deux syndics, un seul couple d’oiseaux. Supposons que le premier équipe son côté : les pigeons traversent. Nous présentons plutôt une pose commune, avec la part de chaque bâtiment indiquée séparément, afin que les deux assemblées votent sur le même plan.' },
      { t: 'Le local à vélos glissant', x: 'Un auvent de tôle, des solives, une rangée de guidons constellés. Les usagers réclament un nettoyage, ils l’obtiennent, et tout recommence. Exemple fictif, remède simple : une fois l’auvent vidé et lavé, on tend une maille sous la charpente pour supprimer les appuis.' },
    ],
  },
  quiPaie: {
    titre: 'Cour commune ou courette privative : qui paie contre les pigeons dans le 9e ?',
    paras: [
      '**Cherchez d’abord à qui est la cour.** Le règlement de copropriété le précise : partie commune, partie commune à jouissance privative, ou lot privé. Un rez-de-chaussée qui profite seul d’une courette n’en possède pas pour autant les murs. Cette lecture prend un quart d’heure et évite de faire signer un devis à la mauvaise personne.',
      '**Partie commune : le syndic commande.** Il inscrit la dépense, la fait voter si nécessaire et la répartit. Pour convaincre des copropriétaires côté rue, qui ne voient jamais le problème, parlez d’évacuations bouchées et de pierre attaquée, deux effets rappelés par la Ville de Paris. La santé des étages bas est un autre argument sérieux.',
      '**Appui de fenêtre ou balcon d’un locataire : l’entretien lui revient**, la fixation se demande au propriétaire. Service-public.fr cite le nettoyage des terrasses et le dégorgement des gouttières dans les réparations locatives. Si du pain tombe d’une fenêtre, l’article 120 du règlement sanitaire vise aussi les cours d’immeuble. D’autres exemples sont réunis dans [qui paie le traitement des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Un filet au-dessus de ma courette du 9e va-t-il assombrir les logements ?', a: 'Très peu, si la maille est fine et correctement tendue. Ce qui coupe la lumière, ce sont les feuilles et les brindilles qui s’y accumulent. Il faut donc prévoir un accès d’entretien dès le devis et retirer ces débris de temps en temps.' },
    { q: 'Qui doit appeler quand les pigeons salissent une cour d’immeuble ?', a: 'N’importe quel occupant peut nous envoyer des photos et obtenir un avis. Pour lancer le chantier dans une partie commune, il faut toutefois la commande du syndic ou du propriétaire de l’immeuble. Transférez-lui notre devis, il aura tous les éléments.' },
    { q: 'Combien coûte un dépigeonnage dans le 9e, pour une cour ?', a: 'Une cour est toujours sur devis, car sa hauteur, son encombrement et son accès changent tout. Un simple rebord ou un balcon part de **150 € TTC**, pose comprise. Les deux cas sont expliqués sur la page [tarifs pigeons](/tarifs/pigeons).' },
    { q: 'Ma fenêtre de cuisine donne sur un puits sale : puis-je l’ouvrir ?', a: 'Évitez pendant un nettoyage ou par temps très sec et venteux si le fond contient un dépôt épais. Le reste du temps, une aération courte est possible. Demandez surtout un lavage à l’humide et une fermeture du puits, seule réponse durable.' },
    { q: 'Vaut-il mieux des pics sur chaque appui ou un seul filet ?', a: 'Comptez les niveaux touchés. Un appui isolé se règle avec quelques pics. À partir de plusieurs étages salis, une fermeture en partie haute devient logique et préserve mieux l’aspect des fenêtres. Nous pouvons chiffrer les deux hypothèses pour que le syndic compare.' },
    { q: 'Comment accéderez-vous au haut de la cour ?', a: 'Tout dépend du bâtiment : palier, fenêtre du dernier étage, toiture accessible. L’accès est étudié au devis, avec une nacelle si besoin et si la configuration le permet. Signalez-nous les portes fermées à clé et les verrières fragiles.' },
    { q: 'Les pigeons entrent dans l’escalier par une fenêtre cassée, que faire ?', a: 'Faites-la condamner proprement, après avoir vérifié les paliers supérieurs et les recoins en hauteur. S’il reste un oiseau à l’intérieur, laissez-lui une issue éclairée. Lavez ensuite les marches avec de l’eau, sans balayer, car les plumes et la poudre s’envolent.' },
    { q: 'Notre galerie vitrée fuit et des oiseaux s’y posent : y a-t-il un lien ?', a: 'C’est possible. Des débris qui bouchent un chéneau retiennent l’eau, laquelle finit par trouver un joint. Nous retirons les fientes et protégeons les perchoirs ; la réparation du vitrage, elle, revient à un couvreur ou à un verrier.' },
    { q: 'Dépigeonnage d’une cour : faut-il l’accord de tous les copropriétaires ?', a: 'La décision suit les règles de votre copropriété, que le syndic connaît. Notre rôle consiste à fournir un document clair, avec l’emplacement des attaches et l’effet attendu sur la lumière. C’est sur ces deux points que porte la discussion.' },
    { q: 'J’entends roucouler dans un conduit : est-ce un nid ?', a: 'Peut-être, ou un simple perchoir à la sortie. Ne lancez rien dans le conduit et n’allumez pas de feu. Notez l’heure des bruits. Si vous percevez plutôt des grattements nocturnes, notre guide [bruits dans le plafond](/blog/bruits-faux-plafond-quel-animal) élargira les pistes.' },
    { q: 'Un arbre de notre cour abrite un gros pigeon au cou blanc : peut-on élaguer ?', a: 'Pas tant qu’un nid est utilisé. Ce ramier et sa ponte sont couverts par l’interdiction de détruire les nids et les œufs. Reportez la coupe, puis faites vérifier l’arbre par l’élagueur. La protection des balcons proches pourra être étudiée ensuite.' },
    { q: 'Des moineaux nichent dans un mur de la cour, votre filet les gênera-t-il ?', a: 'La question est capitale. Le moineau est protégé, nid compris : on ne peut ni boucher son trou ni l’enfermer. Si leur présence est confirmée, nous renonçons à la fermeture générale et cherchons une solution qui leur laisse le passage.' },
    { q: 'Sans dépigeonnage, pourquoi le problème revient-il après chaque lavage de la cour ?', a: 'Parce que l’eau retire la trace, pas l’appui. Un biset peut même reprendre un ancien nid. Il faut associer les deux opérations : propre d’abord, fermé tout de suite après. Un nettoyage seul se justifie avant une visite ou des travaux.' },
    { q: 'Le siphon de la courette est bouché par des plumes : urgence ou non ?', a: 'Oui si l’eau monte vers un logement ou une cave. Dans l’attente, ne videz plus de seau dans la cour. Un plombier débouche, nous nettoyons et supprimons la cause. Prévenez les deux en parallèle plutôt que l’un après l’autre.' },
    { q: 'Quels équipements portez-vous pour nettoyer un puits confiné ?', a: 'Combinaison, gants et masque de protection respiratoire. Le dépôt est humidifié avant d’être touché, et la haute pression est écartée autant que possible. Les précautions valables pour un petit nettoyage à la maison figurent dans [ce guide sur les fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Je tiens un commerce rue des Martyrs : comment protéger l’arrière-cour ?', a: 'Couvrez les bacs, rentrez les cageots, puis faites équiper les appuis au-dessus de la porte. L’ordre compte, car un oiseau bien nourri cherche un autre rebord à deux pas. Nous pouvons passer avant l’arrivée des livraisons.' },
    { q: 'Peut-on tendre un filet soi-même entre deux fenêtres ?', a: 'Nous le déconseillons vivement. Une maille lâche peut piéger un oiseau, et se pencher au-dessus d’un puits expose à une chute. De plus, percer un mur commun sans autorisation vous mettrait en tort vis-à-vis de l’immeuble.' },
    { q: 'La cour est propre mais mon balcon sur rue est occupé, prenez-vous ce type de demande ?', a: 'Oui, un balcon seul suffit. Le déroulement est montré dans [notre exemple de filet de balcon](/blog/depigeonnage-balcon-filet-nettoyage). Nous jetterons quand même un œil à l’arrière, car un perchoir côté cour explique parfois des allées et venues côté rue.' },
    { q: 'Votre société de dépigeonnage va-t-elle dans les arrondissements limitrophes du 9e ?', a: 'Oui : [Paris 1er](/depigeonnage/paris-1), [Paris 2e](/depigeonnage/paris-2), [Paris 8e](/depigeonnage/paris-8), [Paris 10e](/depigeonnage/paris-10), [Paris 17e](/depigeonnage/paris-17) et [Paris 18e](/depigeonnage/paris-18). La page [dépigeonnage](/services/pigeons) regroupe nos méthodes pour toute la région.' },
    { q: 'Quelles photos envoyer pour une courette du 9e ?', a: 'Trois : le fond, la vue vers le ciel et l’appui le plus sale. Ajoutez le nombre d’étages et transmettez l’ensemble par WhatsApp au **07 68 07 72 19**. Un appel fonctionne aussi. Le devis est gratuit, pour un locataire comme pour un syndic.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('9e arrondissement de Paris', 'relief, quartiers, opéra Garnier, squares'),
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
      titre: 'Se débarrasser des pigeons d’une cour à Paris 9e (75009) : le mémo',
      points: [
        '**Levez la tête côté cour**, le mal n’est pas forcément sur rue.',
        '**Un étage touché** : quelques pics. **Toute la colonne** : un filet en haut.',
        '**La clarté se garde** avec une maille fine et propre.',
        '**Trappe et vasistas** : à prévoir avant la pose, pas après.',
        '**Arbre dans la cour** : cherchez un ramier au cou blanc.',
        '**Couvée ou oisillons** : le puits reste ouvert jusqu’à leur départ.',
        '**Cour** : devis gratuit. **Balcon ou rebord** : dès 150 € TTC, garantie d’un an ([tous les prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Âge des immeubles, densité, durée avant l’envol : la provenance de chaque donnée est indiquée au bas de la page. Nous n’avançons aucun nombre d’oiseaux pour le 9e : l’estimation citée porte sur tout Paris.',
    interventionNote: 'Un petit oiseau file dans une fente du mur ? Ce n’est pas un pigeon. Moineaux, martinets et hirondelles sont protégés, et leur passage doit rester libre. Montrez l’image à notre [outil d’identification](/identifier-nuisible) avant de réclamer une fermeture.',
    methodes: {
      titre: 'Traitement anti-pigeons pour cour, courette ou verrière du 9e : comparer sans perdre le jour',
      intro: 'Posez-vous trois questions : combien de rebords, qui doit encore passer, d’où vient la lumière. Les réponses désignent presque seules le matériel.',
      items: [
        { t: 'Le filet horizontal', x: 'Tendu sur câble en partie haute, il condamne le puits entier. Idéal pour une cour étroite dont toutes les faces sont salies. On y ménage une ouverture pour l’entretien des gouttières.' },
        { t: 'Le filet vertical', x: 'Il ferme une loggia, une coursive ou une cage d’escalier à claire-voie. Chaque occupant garde l’usage de son espace et le reste de la cour n’est pas modifié.' },
        { t: 'Les pics sur ressauts', x: 'Un coude de tuyau, une console, un dessus de coffret : des surfaces modestes, dispersées, que l’on équipe une à une quand le nombre d’appuis reste faible.' },
        { t: 'Le fil au-dessus d’un chéneau', x: 'Le long d’une verrière, il empêche l’alignement sans jeter d’ombre sur le vitrage. L’écoulement de l’eau reste libre et contrôlable.' },
        { t: 'Le grillage d’aération', x: 'Bouches, soupiraux hauts, combles ouverts sur cour : l’air passe, l’oiseau non. On vérifie avant qu’aucun animal n’est à l’intérieur.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier un dépigeonnage de cour dans le 9e',
      items: [
        { t: 'La lumière fait partie du cahier des charges', x: 'Nous disons à l’avance ce que la protection enlèvera de jour, et où.' },
        { t: 'Tous les étages comptent', x: 'Le rez-de-chaussée, qui subit le plus, est consulté comme le dernier niveau.' },
        { t: 'Le chantier respecte les fenêtres', x: 'Horaires annoncés, vitrages protégés, sacs évacués sans traverser les appartements quand un autre passage existe.' },
        { t: 'Le devis se lit en assemblée', x: 'Plan simple, matériel, accès, garantie : une page que chacun comprend.' },
        { t: 'Les nichées sont épargnées', x: 'Un puits occupé reste ouvert. Nous fixons la suite avec vous, sans improviser.' },
        { t: 'Des créneaux tardifs', x: 'Le soir et le week-end sont au prix normal, utile lorsqu’il faut plusieurs clés.' },
      ],
    },
    attente: {
      titre: 'Pigeons dans une cour du 9e : que peuvent faire les habitants dès aujourd’hui ?',
      faire: [
        'Fermer les **vasistas** au-dessus d’un dépôt sec.',
        'Décrocher le **linge** suspendu dans le puits.',
        'Couvrir les **bacs** et ramasser ce qui se mange.',
        'Compter les **niveaux salis**, fenêtre par fenêtre.',
        'Afficher un **mot commun** avec le numéro du syndic.',
      ],
      eviter: [
        'Jeter de l’**eau par la fenêtre** pour chasser un oiseau.',
        'Descendre **balayer** le fond sans protection.',
        'Marcher sur une **verrière**, même un instant.',
        'Tendre une **bâche** qui retiendra l’eau et l’obscurité.',
        'Faire tomber un **nid** d’une canalisation à la perche.',
      ],
      note: 'Une question sur un nid en particulier ? Ce que l’on peut faire et ce que la loi interdit sont résumés dans [notre article sur le nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).',
    },
    tarifsIntro: 'Dans le 9e, le prix d’une cour se calcule à partir de son ouverture, de sa hauteur et des obstacles à contourner. Pour un seul rebord accessible depuis chez vous, le premier tarif s’applique.',
    garantie: {
      titre: 'La cour est fermée : ce que couvre la garantie d’un an, ce qu’il reste à surveiller',
      paras: [
        'Un pigeon qui connaissait le puits viendra marcher sur le filet et chercher le bord. S’il passe, c’est qu’une **attache ou une découpe** doit être reprise : nous revenons le faire, durant les douze mois qui suivent la pose. Les habitants du dernier étage sont les mieux placés pour l’observer.',
        'Le second contrôle concerne la clarté. Feuilles, plumes et sacs portés par le vent se déposent sur la maille et **assombrissent la cour** sans que personne ne sache pourquoi. Confiez au gardien ou à l’entreprise de ménage le soin de les retirer par l’ouverture prévue, sans s’appuyer sur le filet, qui n’est pas fait pour porter une personne.',
      ],
    },
    pros: {
      titre: 'Hôtels, théâtres, commerces, syndics du 9e : l’envers du décor aussi doit être propre',
      intro: 'Clients et spectateurs ne voient pas la cour. Le personnel, lui, y passe tous les jours, et la ventilation y prend parfois son air.',
      items: [
        { t: 'Hôtels', x: 'Une chambre sur courette se choisit pour son calme. Un appui propre et un puits silencieux au petit matin protègent cette promesse mieux qu’une remise.' },
        { t: 'Salles de spectacle', x: 'Issues, escaliers extérieurs, quais de décor : nous travaillons en dehors des représentations et laissons libres les sorties de secours.' },
        { t: 'Métiers de bouche', x: 'Fenêtre de laboratoire, extraction, zone de stockage : le nettoyage est programmé quand aucune denrée n’est dehors. Voir les autres activités sur la page [professionnels](/professionnels).' },
        { t: 'Syndics et gardiens', x: 'Un plan de la cour, deux options chiffrées si besoin, une note pour les résidents. Le détail de notre approche se trouve sur la page [copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Une cour claire et sans oiseaux : cinq bonnes manières à partager dans l’immeuble',
      items: [
        { t: 'Un tour de cour au printemps', x: 'Gardien ou volontaire, quelqu’un lève les yeux et photographie les quatre côtés. Comparer avec l’année d’avant suffit à voir une nouveauté.' },
        { t: 'Des tuyaux dégagés', x: 'Une planche oubliée, un ancien câble enroulé, un pot sur une console : retirez ce qui élargit un appui étroit.' },
        { t: 'Des déchets sous couvercle', x: 'Un sac posé à côté du bac nourrit les pigeons le jour et [les rats la nuit](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Des vitres réparées', x: 'Palier, grenier, local technique : un carreau manquant est une porte. Son remplacement coûte moins qu’un étage à désinfecter.' },
        { t: 'Un écoulement qui s’écoule', x: 'Versez un seau d’eau dans le siphon après l’hiver. Si le niveau baisse lentement, des plumes l’obstruent peut-être.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 9e (75009) : les signes qui ne trompent pas dans une cour',
      paras: [
        'De l’eau souillée entre dans une cave, un oiseau se débat dans une vieille maille, une verrière craque sous le poids des débris, des fientes tombent dans une prise d’air de cuisine : voilà une vraie **urgence**. Interdisez l’accès au fond de cour, coupez la ventilation concernée si vous savez le faire, et n’envoyez personne sur le vitrage.',
        'Appelez le **07 68 07 72 19**, quel que soit le jour, soir compris et sans supplément. Dites-nous qui peut ouvrir la porte de la cour : c’est la question qui fait perdre le plus de temps. Pour un pigeon blessé, contactez un centre de sauvegarde de la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie du 9e** n’a pas la main sur les cours privées, même visibles depuis un passage ouvert au public. Le **syndic** gère le puits commun, le **bailleur** votre appui de fenêtre. Les squares et les trottoirs dépendent de la Ville, qui reçoit aussi les signalements de nourrissage.',
  },
}

export default fiche
