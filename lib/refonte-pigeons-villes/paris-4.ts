// Dépigeonnage à Paris 4e (26/12/2026). Angle : quais, ponts et îles, l’oiseau qui dort près de l’eau.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-4.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75104', 'Paris 4e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, 4e arrondissement de Paris (75104), logements, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75104' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Au bord de la Seine, une façade n’a pas de vis-à-vis : du vent, de la vue, et des rebords que personne ne surveille. Pour un pigeon, c’est une falaise avec l’eau au pied. Nous cherchons où il passe la nuit, nous rendons la place intenable sans lui faire de mal, et votre fenêtre retrouve le fleuve.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 4e (75004) : savoir où l’oiseau passe la nuit',
    paras: [
      'Un pigeon que l’on voit à midi sur un parapet ne pose aucun problème. Celui qui rentre au crépuscule sur votre corniche, toujours au même endroit, en pose un. La nuit est longue, il ne bouge guère, et les fientes s’accumulent dessous. Voilà pourquoi notre **société de dépigeonnage** vous demande une observation toute simple avant le devis : regardez votre façade à la tombée du jour, et dites-nous qui reste.',
      'Le 4e s’étend du **Marais** aux deux îles, de l’Hôtel de Ville au port de l’Arsenal. Il compte 27 332 habitants sur 1,60 km², avec de l’eau sur tout son flanc sud. Une façade de quai reçoit la pluie de côté et le vent de face. La protection qui tient bien dans une cour fermée peut y battre, siffler ou se détendre. Le choix du traitement dépend donc de l’exposition autant que de l’oiseau.',
      'Depuis **Saint-Maurice**, nous rejoignons le centre de Paris tous les jours, dimanche compris, sans tarif spécial. Les berges et les caves abritent d’autres locataires, dont parle notre page [dératisation à Paris 4e](/deratisation/paris-4). Et si, derrière un volet au soleil, la boule de papier gris bourdonne, il s’agit d’un [nid de guêpes à Paris 4e](/destruction-nid-guepes/paris-4), pas d’un pigeon.',
    ],
  },
  chiffres: [
    { valeur: '4 530', texte: 'résidences secondaires et logements occasionnels dans le 4e, sur 23 077 logements. Près d’un sur cinq : des fenêtres qui restent fermées entre deux séjours.', source: INSEE },
    { valeur: '1,60 km²', texte: 'pour un arrondissement qui réunit une rive, une île entière et une partie d’une autre. L’eau n’est jamais très loin d’une façade.', source: GEO },
    { valeur: '35 à 37 jours', texte: 'c’est l’âge auquel un jeune biset commence à voler. Avant cela, aucun filet ne se pose devant son nid.', source: WIKI_BISET },
    { valeur: '23 000', texte: 'bisets dans Paris, selon une estimation issue d’une étude de 2016 et 2017. Votre façade n’a affaire qu’à quelques-uns d’entre eux.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Des îles au Marais : où un pigeon peut dormir à Paris 4e',
    intro: 'Nous longeons le fleuve, puis nous remontons vers les arcades. À chaque arrêt, un type d’abri et la manière de le fermer.',
    zones: [
      {
        nom: 'L’île Saint-Louis',
        texte: 'Des immeubles du **XVIIe siècle**, des quais tout autour, des cours étroites. Une façade peut donner sur le fleuve quand l’autre regarde un puits d’ombre. L’oiseau profite alors du soleil sur la première et du calme de la seconde. Nous examinons donc les deux faces du bâtiment. Une protection posée côté Seine seulement risque de déplacer le dortoir vers la chambre sur cour.',
        photo: photoVille('paris-4', 'ile-saint-louis.jpg', 'Les immeubles du quai d’Orléans sur l’île Saint-Louis', 'L’**île Saint-Louis**, quai d’Orléans : hautes façades, bandeaux de pierre et large horizon.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_4e_%C3%8Ele_Saint-Louis_Quai_d%27Orl%C3%A9ans_867.jpg'),
      },
      {
        nom: 'Le pont Marie et les quais',
        texte: 'Une arche de pierre protège de la pluie, un parapet sert de reposoir, les arbres du quai font écran au vent. Le **pont** lui-même relève de la collectivité et nous n’y touchons pas. En revanche, l’immeuble qui lui fait face peut prendre la suite : appuis de fenêtre, consoles de balcon, dessus de volets. C’est là que notre dépigeonnage s’applique, avec des fixations en **inox** qui supportent l’humidité.',
        photo: photoVille('paris-4', 'pont-marie.jpg', 'Les arches de pierre du pont Marie au-dessus de la Seine et les arbres du quai', 'Le **pont Marie** : l’arche évoque la grotte, les immeubles du quai évoquent la falaise.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Pont_Marie_(Paris).jpg'),
      },
      {
        nom: 'L’Arsenal et son port',
        texte: 'Le **port de l’Arsenal** relie le canal Saint-Martin à la Seine. Bateaux de plaisance, jardin en terrasse et immeubles riverains s’y regardent. Les balcons profonds, avec une plante et une table pliée, y sont tentants dès que la saison des apéritifs se termine. Un filet au ras du garde-corps conserve la vue sur les mâts. Sur une terrasse exposée, nous resserrons les points d’attache pour qu’il ne gonfle pas.',
        photo: photoVille('paris-4', 'port-de-l-arsenal.jpg', 'Les bateaux du port de l’Arsenal et la colonne de Juillet au fond', 'Le **port de l’Arsenal** : un filet bien tendu ne cache ni les bateaux ni le ciel.', 'Myrabella', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_port_Arsenal.jpg'),
      },
      {
        nom: 'La place des Vosges',
        texte: 'Brique, pierre, balcons de fer et longues **arcades** : la place forme un carré presque fermé, avec un square au centre. Les arbres peuvent accueillir les uns, les galeries abriter les autres. Sous une voûte, le perchoir est une lanterne, une corniche intérieure, un câble. Tout ajout y serait visible, donc discuté. Nous conseillons d’aborder le sujet avec le syndic avant le printemps, quand rien ne presse encore.',
        photo: photoVille('paris-4', 'arcades-place-des-vosges.jpg', 'Les arcades de brique et de pierre, les balcons et la grille du square de la place des Vosges à Paris 4e', 'La **place des Vosges** : des arcades d’un côté, des arbres de l’autre, deux abris pour deux pigeons différents.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Vosges_-_Paris_IV_(FR75)_-_2024-08-19_-_3.jpg'),
      },
      {
        nom: 'Le village Saint-Paul',
        texte: 'Des cours pavées qui s’enchaînent, des boutiques sous des arcs de pierre, des plantes en pots : à quelques pas du fleuve, le **village Saint-Paul** tourne le dos au bruit. Un rebord de fenêtre au-dessus d’une devanture peut y récolter des fientes qu’il faut laver chaque matin. Avant de protéger, il faut savoir si l’oiseau **dort** à cet endroit ou s’il n’y fait qu’une halte. Dans le second cas, retirer ce qui l’attire peut suffire.',
        photo: photoVille('paris-4', 'village-saint-paul.jpg', 'Une cour pavée du Village Saint-Paul, ses arcades de pierre, ses boutiques et ses plantes en pots', 'Le **village Saint-Paul** : une cour à l’abri du vent, à deux pas des quais.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1270246_Paris_IV_Village_Saint-Paul_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pigeon de pierre, pigeon de platane : qui loge près des quais du 4e ?',
    intro: 'Entre le fleuve et les jardins, deux espèces se partagent l’espace. L’une cherche un mur, l’autre une branche, et cela change tout.',
    items: [
      {
        nom: 'Celui des murs : le biset',
        texte: 'Observez-le au soir. Il arrive, fait deux pas, se tasse contre la paroi et ne repart plus. Gris bleuté, le cou **vert et violet**, il descend d’un oiseau des falaises, et une façade de quai lui convient à merveille. Il est attaché à son coin au point d’y revenir pondre plusieurs fois. Seul un obstacle permanent l’amène à changer d’adresse.',
        photo: { ...PH_BISET, legende: 'Le **biset** en journée : ce n’est pas ici qu’il dérange, c’est là où il dormira.' },
      },
      {
        nom: 'Celui des arbres : le ramier',
        texte: 'Les quais plantés et les squares sont pour lui. Vous le reconnaîtrez à sa taille, à son poitrail **teinté de rose** et aux marques blanches de son cou. Au quatrième étage, un balcon à hauteur de feuillage se trouve sur son chemin. Une jardinière garnie peut l’intéresser. Un filet l’en écarte, tandis que des pics sur l’appui ne changeraient rien à son projet.',
        photo: { ...PH_RAMIER, legende: 'Un couple de **ramiers** élève ses jeunes dans un arbre, ou dans un bac qui y ressemble.' },
      },
      {
        nom: 'Ce qu’ils bâtissent : un nid de peu',
        texte: 'Des tiges sèches, une plume, un bout de ficelle ramassé sur la berge, et le tour est joué. En général, **deux œufs** suivent. Le parent qui couve tient bon même quand on ouvre la fenêtre. N’insistez pas : la loi protège ce nid, et un dérangement répété peut laisser des oisillons sans soins. Tirez le rideau et comptez les semaines.',
        photo: { ...PH_NID, legende: 'Un **nid sommaire** suffit au pigeon : à surveiller depuis l’intérieur, vitre fermée.' },
      },
      {
        nom: 'Ce qu’ils laissent : la trace du dortoir',
        texte: 'Des gouttes éparses signalent un passage. Un **tas en cône**, juste sous un rebord, trahit une place de nuit. L’humidité du fleuve peut le garder mou quelque temps, puis le soleil le sèche et le vent emporte la poussière. C’est elle qui expose à l’ornithose. Fermez la fenêtre voisine, et laissez l’eau faire le premier travail.',
        photo: { ...PH_FIENTES, legende: 'Un **tas de fientes** concentré : le signe d’un oiseau qui dort toujours au même point.' },
      },
    ],
  },
  local: {
    titre: 'Vivre face à la Seine sans loger les pigeons du 4e',
    paras: [
      'L’eau ne crée pas le problème à elle seule. Elle ajoute un avantage à ceux que l’oiseau trouve déjà : de quoi boire, une vue dégagée, un soleil qui tape sur la pierre. Le facteur décisif reste **le rebord disponible**. Deux immeubles voisins, sur le même quai, peuvent connaître des sorts opposés parce que l’un a gardé ses consoles nues et que l’autre y a tendu un fil.',
      'Le vent, lui, trie les endroits. Un appui balayé de face n’est pas un bon lit. L’angle d’une loggia, l’arrière d’une cheminée, le dessous d’un balcon le sont. Pour repérer ces places calmes, inutile de grimper : une poussière qui ne s’envole pas, des feuilles qui restent en tas, et vous tenez **l’endroit où l’oiseau dormira**. C’est aussi celui que nous protégerons en premier.',
      'Ce même vent met tout dépigeonnage à l’épreuve. Une maille trop lâche claque toute la nuit, et le voisin vous le dira. Un câble mal ancré vibre. Près du fleuve, nous privilégions des **attaches rapprochées** et une tension régulière, avec de l’inox partout où l’eau peut stagner. Le résultat est plus silencieux et demande moins de reprises, ce qui compte dans un immeuble où l’on dort fenêtre ouverte.',
      'Il reste la question des absences. Un appartement avec vue peut se louer à la semaine, se prêter, se garder pour les beaux jours. Entre deux occupants, le balcon n’appartient plus à personne. Une personne qui passe **aérer et regarder dehors** vaut toutes les affiches. À défaut, un filet installé avant la fermeture du logement évite de rentrer au printemps chez quelqu’un d’autre.',
    ],
  },
  intervention: {
    titre: 'Le dépigeonnage d’une façade de quai ou d’une cour à Paris 4e (75004)',
    etapes: [
      { t: 'Le soir : observer', x: 'Relevez la place où l’oiseau se tient quand la lumière baisse, et photographiez-la le lendemain. Avec cela, nous chiffrons un balcon ou un rebord, dont le prix commence à **150 € TTC**, pose comprise. Le reste, façade ou arcade, est étudié sur devis gratuit ([tarif pigeons en détail](/tarifs/pigeons)).' },
      { t: 'Le matin : préparer', x: 'Le passage au-dessous est libéré, surtout quand le trottoir du quai est étroit. Nous contrôlons l’**absence de nid occupé** et l’état du support, car rien ne colle sur une pierre humide.' },
      { t: 'Dans la foulée : laver', x: 'Eau, temps de pause, raclette, sacs étanches. L’opérateur travaille masqué et ganté. Rien ne part dans le caniveau ni dans le fleuve. La zone est ensuite **désinfectée**, puis séchée au chiffon.' },
      { t: 'Avant la nuit : fermer', x: 'La protection doit être complète quand l’oiseau rentre. S’il trouve encore vingt centimètres, il s’y glissera. Un tour d’horizon depuis le quai clôt le chantier, et notre **garantie d’un an** prend le relais.' },
    ],
  },
  cas: {
    titre: 'Ni exterminateur, ni épouvantail : cinq histoires imaginées près de la Seine',
    cas: [
      { t: 'La location de l’île', x: 'Imaginons des voyageurs qui ouvrent les volets sur la Seine et reculent devant l’odeur. Entre deux séjours, l’appui a servi de dortoir. Le propriétaire bloque deux jours au calendrier : lavage, désinfection, puis câble sur l’appui. Les suivants ne verront que le fleuve.' },
      { t: 'Le balcon qui claque', x: 'Cas type d’une maille achetée puis nouée à la hâte : au premier coup de vent, elle bat, un coin s’ouvre, l’oiseau entre et ne sait plus sortir. On le libère, on dépose l’ensemble et l’on repart d’un câble périphérique, tendu comme il faut.' },
      { t: 'La galerie sous les arcades', x: 'Supposons une lanterne au-dessus d’une porte de galerie d’art. Les visiteurs entrent courbés. On intervient avant l’ouverture, avec une petite couronne de pics sur le chapeau de la lanterne. Le syndic a validé la photo la veille.' },
      { t: 'Le café du quai', x: 'Dans cette situation inventée, l’auvent déborde sur le trottoir et porte trois places de nuit. Les clients choisissent leur table en regardant en l’air. Une bande continue sur le bord et une seconde sur le coffre : le dortoir se vide, la terrasse se remplit.' },
      { t: 'Le comble au-dessus des quais', x: 'Un œil-de-bœuf sans vitre, un vent coulis, deux jeunes derrière une malle. L’occupant du dessous voudrait fermer ce soir. On l’en dissuade, on fixe une date après l’envol, puis vient le grillage, accompagné d’un nettoyage du plancher.' },
    ],
  },
  quiPaie: {
    titre: 'Quai, arcade, balcon : à qui revient la facture d’un dépigeonnage dans le 4e ?',
    paras: [
      '**Ce qui est public** ne vous concerne pas. Un pont, un parapet, un arbre de quai dépendent de la collectivité, et vous n’avez ni à les nettoyer ni à les équiper. Si la salissure vient de là, signalez-la. Vos frais ne commencent qu’au nu de votre façade, et encore, selon votre statut.',
      '**Ce qui est à vous, ou loué par vous.** Garder une terrasse propre et empêcher qu’une évacuation se bouche entre dans l’entretien du locataire. Pour une pose, c’est au bailleur d’autoriser, et il est utile de discuter du partage : la protection reste à l’appartement. Un propriétaire qui loue à la semaine a tout intérêt à prendre les devants.',
      '**Ce qui est à l’immeuble.** Corniche, arcade, toiture et cour passent par le syndic. Quant aux distributions de pain sur le quai, l’article 120 du règlement sanitaire les interdit, avec une amende annoncée de 135 €. Le reste des règles, du bail aux charges, tient dans notre article [qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Pourquoi les pigeons dorment-ils sur les façades des quais à Paris 4e ?', a: 'Une haute façade de pierre rappelle la falaise d’où vient le biset. S’il y trouve un rebord abrité du vent, il s’y installe pour la nuit. La Seine ajoute de l’eau et de l’espace, mais c’est le rebord qui compte.' },
    { q: 'J’habite l’île Saint-Louis : quelle protection résiste au vent du fleuve ?', a: 'Un câble en inox ou des pics bien fixés craignent peu les rafales. Si le traitement passe par un filet, tout tient à la tension et au nombre d’attaches. Une maille lâche fait du bruit et s’abîme. Dites-nous si votre façade est orientée vers l’eau.' },
    { q: 'Combien paie-t-on un dépigeonnage dans le 4e arrondissement ?', a: 'Le tarif d’entrée est fixé à **150 € TTC** pour un balcon ou un rebord, installation comprise. Une arcade, une grande corniche ou un toit se chiffrent après examen, gratuitement. Rien n’est ajouté le week-end ([consulter les tarifs](/tarifs/pigeons)).' },
    { q: 'Des pigeons logent sous un pont : pouvez-vous intervenir ?', a: 'Non, un pont appartient au domaine public et sa gestion revient à la collectivité. Nous travaillons sur les immeubles, à la demande de ceux qui les possèdent ou les occupent. Votre façade peut être protégée même si le pont ne l’est pas.' },
    { q: 'Peut-on protéger une arcade de la place des Vosges ?', a: 'Sur le plan technique, oui, avec des moyens très discrets. Il faut l’accord de la copropriété et, selon le statut du bâtiment, une autorisation. Préparez la demande avant qu’un couple ne s’installe, vous aurez le temps d’attendre la réponse.' },
    { q: 'Je loue mon appartement du 4e à des voyageurs : comment éviter les plaintes ?', a: 'Contrôlez l’appui et le balcon à chaque départ, comme vous vérifiez le linge. Une salissure enlevée le jour où elle apparaît ne revient pas toujours ; un dortoir installé, si. Une protection fixe vous évite cette surveillance entre deux clients.' },
    { q: 'Un filet gâchera-t-il ma vue sur la Seine ?', a: 'Assis à table, vous regardez à travers sans y penser, à la manière d’une moustiquaire. La maille se remarque davantage de près ou à contre-jour. Si la vue passe avant tout, un câble sur le garde-corps est une piste, quand le balcon est peu profond.' },
    { q: 'Mon balcon donne sur le port de l’Arsenal : que faut-il surveiller ?', a: 'Le dessous des meubles pliés, les bacs et l’angle opposé au vent. Après l’été, videz ce qui ne sert plus. Une terrasse rangée où rien ne fait écran intéresse peu les couples à la recherche d’un nid.' },
    { q: 'L’humidité de la Seine abîme-t-elle les pics ?', a: 'L’inox la supporte bien. Les points faibles sont plutôt la colle posée sur une pierre mouillée et les débris qui s’accumulent entre les tiges. D’où l’importance d’un support sec le jour de la pose, et d’un coup d’œil après l’hiver.' },
    { q: 'Comment savoir si l’oiseau niche ou dort seulement ?', a: 'Regardez à deux heures différentes. Un dormeur arrive le soir et repart au matin. Un nicheur reste en pleine journée, apporte des tiges, se relaie avec son partenaire. Dans le premier cas, on peut protéger tout de suite ; dans le second, il faut vérifier la présence d’œufs.' },
    { q: 'Que dois-je faire d’un œuf de pigeon trouvé sur l’appui ?', a: 'Le laisser. La loi ne permet ni de l’enlever, ni de le casser volontairement. Fermez la fenêtre et attendez de voir si un adulte revient. Notre article [nid et œufs de pigeon au balcon](/blog/nid-de-pigeon-balcon-enlever) donne la marche à suivre selon le cas.' },
    { q: 'Le roucoulement me réveille à l’aube : est-ce un motif d’intervention ?', a: 'Oui, tout à fait. Le bruit signale une place occupée tout près, parfois derrière un volet ou sur un climatiseur. Localisez-le à l’oreille, puis de visu. Un dépigeonnage limité à ce point règle à la fois le son et la salissure.' },
    { q: 'Respirer les fientes séchées par le soleil est-il dangereux ?', a: 'C’est la situation à éviter. La poussière peut contenir la bactérie de l’ornithose, qui touche les poumons. Gardez la fenêtre close, tenez à distance les personnes fragiles et ne balayez pas. Le [guide de nettoyage des fientes](/blog/fientes-de-pigeon-dangers-nettoyage) décrit la méthode humide.' },
    { q: 'Puis-je rincer mon balcon au jet vers la rue ?', a: 'Non. Vous enverriez les fientes sur les passants, les voisins et la façade. Mouillez à l’éponge ou au pulvérisateur, recueillez le tout, puis essuyez. Un jet puissant est aussi déconseillé parce qu’il met les particules en suspension.' },
    { q: 'La graisse ou le gel sur un rebord éloignent-ils les pigeons ?', a: 'Ils salissent le plumage, piègent les petits oiseaux et retiennent la poussière. Nous les refusons. Sur une pierre ancienne, ils laissent en plus une auréole. Un obstacle propre et visible de l’oiseau donne un meilleur résultat.' },
    { q: 'Tous les occupants de l’immeuble doivent-ils participer ?', a: 'Pas forcément pour un appui isolé. Pour une ligne de balcons qui se suivent, mieux vaut s’entendre, sinon le dormeur monte d’un étage. Un seul passage pour plusieurs voisins limite aussi les allées et venues dans l’escalier.' },
    { q: 'Quelle est la meilleure période pour protéger une façade du 4e ?', a: 'Le dépigeonnage se programme quand aucun nid n’est occupé, et avant une longue absence. Le biset peut enchaîner jusqu’à sept ou huit couvées dans l’année, il n’existe donc pas de saison entièrement calme. Le bon moment est celui où l’on constate que la place est vide.' },
    { q: 'La Ville nettoie-t-elle les quais et les immeubles qui les bordent ?', a: 'Elle entretient l’espace public, pas les façades privées. Pour un trottoir ou une berge salis, faites un signalement. Pour un immeuble, adressez-vous à son syndic ; la mairie de Paris Centre ne commande pas les travaux à sa place.' },
    { q: 'Intervenez-vous de l’autre côté de la Seine et autour du 4e ?', a: 'Oui : [Paris 5e](/depigeonnage/paris-5) sur la rive gauche, [Paris 12e](/depigeonnage/paris-12) après la Bastille, et les 1er, 3e et 11e arrondissements. L’offre complète se trouve sur la page [lutte contre les pigeons](/services/pigeons).' },
    { q: 'Comment vous joindre pour un pigeon installé dans le 4e ?', a: 'Au **07 68 07 72 19**, par téléphone ou WhatsApp, avec une photo du rebord et une du bâtiment. Indiquez l’étage et le côté, quai, rue ou cour. Vous recevez une réponse sur la faisabilité, puis un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('4e arrondissement de Paris', 'quartiers, îles, Marais, Paris Centre'),
    wiki('Port de l’Arsenal', 'liaison entre le canal Saint-Martin et la Seine'),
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
      titre: 'Se débarrasser des pigeons à Paris 4e (75004) : le résumé',
      points: [
        '**Le soir** révèle la place de nuit, la seule qui compte vraiment.',
        '**Un tas concentré** indique un dortoir, des gouttes éparses un passage.',
        '**Face au vent**, on rapproche les attaches et l’on tend davantage.',
        '**Pont et parapet** : domaine public, aucune démarche à votre charge.',
        '**Œuf ou poussin** : fenêtre fermée, date notée, pose reportée.',
        '**Logement de passage** : on protège avant de fermer les volets.',
        '**Tarif : dès 150 € TTC** le balcon ou le rebord, posé et garanti un an ([prix complets](/tarifs/pigeons)).',
      ],
    },
    barometre: 'L’Insee recense les logements, la Ville de Paris estime la population de bisets, et l’envol des jeunes est documenté : voyez les références finales. Pour vous projeter, parcourez [le récit d’un balcon rendu à ses occupants](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Au ras de l’eau et sous les corniches, on peut croiser l’hirondelle ou le martinet. Leur nid est intouchable, vide ou non. Un doute sur la silhouette ? Notre [aide à l’identification](/identifier-nuisible) sert aussi à cela.',
    methodes: {
      titre: 'Traitement anti-pigeons près de la Seine : ce qui tient, et où',
      intro: 'Exposition, profondeur, passage : trois critères pour choisir. Le plus solide sur le papier n’est pas toujours le mieux placé.',
      items: [
        { t: 'Le filet des loggias et des terrasses', x: 'Le meilleur choix pour un espace profond où l’oiseau peut nicher. Côté fleuve, le câble de tour reçoit des ancrages plus serrés. La maille se nettoie au jet doux, une fois par an.' },
        { t: 'Les pics des appuis et des auvents', x: 'Sans prise au vent, ils supportent bien les façades exposées. Le support est lavé, séché, dégraissé. Une consigne utile : retirer les feuilles mortes en fin d’automne.' },
        { t: 'Le fil des garde-corps', x: 'Il convient aux balustrades de fer et aux bandeaux de pierre que l’on veut laisser visibles. Bien réglé, il ne vibre pas. Il vise l’oiseau qui se pose, moins celui qui cherche à nicher au fond.' },
        { t: 'La grille des œils-de-bœuf', x: 'Les ouvertures rondes ou basses des combles reçoivent un cadre garni d’une maille rigide. On attend la sortie de tous les occupants, puis on ferme en une fois.' },
        { t: 'L’assainissement des dortoirs', x: 'Un tas ancien se traite par couches, en remouillant à chaque passage. Les sacs sont fermés sur place. Désinfecter clôt l’opération, et prépare le support à recevoir une fixation.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage dans le 4e : six bonnes raisons de nous appeler',
      items: [
        { t: 'Nous cherchons le lit, pas la chaise', x: 'Un oiseau de passage ne justifie pas une façade entière de pics. Nous visons la place où il revient chaque soir.' },
        { t: 'Nous tenons compte du vent', x: 'Orientation, étage, courant d’air du quai : ces détails entrent dans le choix des attaches.' },
        { t: 'Nous nous adaptons aux séjours', x: 'Entre deux locations, un samedi matin ou un dimanche, le créneau se cale sur vos arrivées.' },
        { t: 'Nous restons à notre place', x: 'Pas d’action sur un pont ou un arbre public. Nous vous disons à qui écrire quand le problème vient de là.' },
        { t: 'Nous ménageons l’animal', x: 'Un pigeon pris dans un vieux filet est dégagé, un nid habité est laissé en paix. Aucune méthode ne blesse.' },
        { t: 'Nous écrivons tout', x: 'Longueur protégée, matériel, accès, nettoyage : le devis gratuit fait foi, et il sert de repère pour la garantie.' },
      ],
    },
    attente: {
      titre: 'Un pigeon dort chez vous, dans le 4e : les gestes d’ici à la pose',
      faire: [
        'Regarder la façade **au crépuscule** et noter la place exacte.',
        'Fermer les **volets et fenêtres** les plus proches du dortoir.',
        'Replier et rentrer **parasol, coussins et mobilier**.',
        'Mouiller un dépôt récent, le ramasser et **se laver les mains**.',
        'Prévenir les **prochains occupants** si vous louez le logement.',
      ],
      eviter: [
        'Nouer une maille **lâche** qui flottera au premier coup de vent.',
        'Rincer les fientes **vers le quai** ou chez le voisin.',
        'Réveiller l’oiseau la nuit : il s’affole et **peut se blesser**.',
        'Toucher à un **nid d’hirondelle**, même abandonné en apparence.',
        'Partir plusieurs semaines en laissant un **bac de terre nue**.',
      ],
      note: 'Si le bruit continue au cœur de la nuit, ce n’est sans doute pas un pigeon, qui dort alors. Les suspects sont présentés dans [bruits au plafond : quel animal ?](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Dans le 4e, l’exposition pèse sur le prix autant que les mètres : une façade de quai demande plus d’attaches et un accès organisé au-dessus d’un trottoir passant. Une petite cour du Marais, à l’inverse, peut se traiter depuis une fenêtre.',
    garantie: {
      titre: 'La garantie d’un an à l’épreuve du vent et des saisons',
      paras: [
        'Le bon test, c’est la première tempête. Le lendemain, passez la main sur le câble et regardez les quatre coins. Une attache a bougé ? Un pan bat ? Écrivez-nous, photo à l’appui : tant que la pose a **moins d’un an**, nous revenons la remettre en ordre.',
        'Le second test, c’est le soir. Si un oiseau dort de nouveau dans la zone protégée, il a trouvé un passage et nous devons le connaître. S’il s’est décalé sur un rebord que nous n’avions pas équipé, nous regardons ensemble s’il faut prolonger la protection.',
      ],
    },
    pros: {
      titre: 'Cafés, galeries, hôtels, copropriétés du 4e : la nuit prépare la journée',
      intro: 'La salissure que vos clients découvrent à dix heures s’est formée pendant la nuit. C’est donc le dortoir qu’il faut traiter, pas la trace du matin.',
      items: [
        { t: 'Cafés et glaciers', x: 'Auvents, bannes, enseignes : l’équipement se pose avant l’arrivée des clients. Une corbeille fermée et des tables essuyées évitent de donner l’adresse.' },
        { t: 'Hôtels et meublés', x: 'Une chambre qui reste vide quelques semaines laisse un appui sans surveillance. On contrôle ces fenêtres en priorité, au moment des rotations.' },
        { t: 'Galeries et antiquaires', x: 'Sous une voûte ou dans une cour pavée, la protection reste au-dessus de la ligne du regard. Aucun outil bruyant pendant les visites.' },
        { t: 'Copropriétés du Marais et des îles', x: 'Un relevé par façade, rue et cour séparées, permet de voter par étapes. Les activités prises en charge figurent sur la page [entreprises et collectivités](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Cinq gestes pour garder un balcon libre au bord de l’eau',
      items: [
        { t: 'La ronde du soir', x: 'Une fois par semaine, regardez dehors à la nuit tombante. Un oiseau immobile à cette heure cherche à s’établir.' },
        { t: 'Le balcon d’hiver', x: 'Table rentrée, bacs vidés, coussins au sec. Un espace nu et venté ne fait pas un bon lit.' },
        { t: 'Le volet entretenu', x: 'Un battant bloqué à demi crée une cachette de la taille d’un nid. Réparez la crémone, vous fermerez l’hôtel.' },
        { t: 'Le pique-nique remballé', x: 'Sur le quai comme au balcon, emportez vos restes. Ils profitent aux oiseaux le jour, aux rongeurs la nuit : c’est le sujet de [graines pour oiseaux et rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'La clé confiée', x: 'Un voisin qui ouvre la fenêtre tous les quinze jours protège mieux qu’un faux hibou. Offrez-lui un café à votre retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 4e (75004) : les cas à ne pas laisser passer la nuit',
      paras: [
        'Un oiseau pendu à une maille arrachée, un auvent qui ploie sous les débris mouillés, une gouttière qui se déverse dans une chambre, un escalier de quai couvert de fientes et de pluie : ici, l’**urgence** est réelle. Éloignez les passants, éclairez la zone, téléphonez et prononcez le mot urgence. Un dormeur solitaire sur un appui, lui, peut attendre que le devis soit prêt.',
        'Le **07 68 07 72 19** fonctionne aussi le soir, quand on découvre l’occupant. Ni la nuit tombée, ni le dimanche ne modifient le tarif. Pour un pigeon qui ne vole plus, éloignez les chats et demandez conseil à un centre de sauvegarde de la faune.',
      ],
    },
    mairieNote: 'Berges, ponts et arbres dépendent de la collectivité ; signalez-y une salissure ou un nourrissage. Façades, arcades privées et cours dépendent du **syndic** ou du **bailleur**. La mairie de **Paris Centre**, qui réunit les quatre premiers arrondissements, peut vous aider à trouver le bon service.',
  },
}

export default fiche
