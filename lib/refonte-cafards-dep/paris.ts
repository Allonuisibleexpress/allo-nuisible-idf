// Cafards à Paris (75) : page département écrite le 23/12/2026. Fil conducteur : qui est là pour voir l’insecte (présence, absence, passage).
// Faits : Insee, dossier complet de Paris et des 20 arrondissements (RP 2023, hôtels au 1er janvier 2026), Wikipédia (Paris Centre, limites de la ville).
// Écarté par prudence : tout classement des arrondissements par nombre de cafards (aucun recensement n’existe).
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from './commun'

const INSEE = inseeDep('75', 'Paris')
const INSEE_ARR = { label: 'Insee, dossiers complets des 20 arrondissements de Paris (75101 à 75120) : logements et ménages, RP 2023 ; exemple du 8e', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75108' }
const WIKI_PARIS = wiki('Paris', 'géographie, arrondissements, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Paris, un cafard peut passer des semaines sans témoin. Le voisin du dessus voyage, le studio d’en face est vide, l’hôtel change de clients chaque matin, et vous rentrez tard. Cette page part de là : qui est présent, qui passe, qui manque ? Elle compare les 20 arrondissements, puis vous conduit vers celui où l’insecte a été vu.',
  societe: {
    titre: 'Société de désinsectisation à Paris (75) : face aux cafards, savoir qui vit derrière chaque porte',
    paras: [
      'L’Insee compte **2 103 778 habitants** et **1 402 024 logements** dans la capitale (2023). Mais tous ces logements ne sont pas habités à l’année : **138 426** sont des résidences secondaires ou occasionnelles, **139 075** sont vacants. Entre deux cuisines occupées, il peut donc y en avoir une que personne n’ouvre. Pour une blatte, une porte fermée n’est pas un obstacle ; pour celui qui cherche d’où elle vient, c’en est un.',
      'Notre **société de désinsectisation** commence par dresser cette petite carte humaine : qui habite au-dessus, au-dessous, de l’autre côté du mur de la cuisine, et qui possède la clé des lots inoccupés ? Un gardien, un syndic ou un voisin de longue date répond parfois en deux minutes à une question qu’une lampe mettrait une heure à résoudre. Le **traitement** est ensuite réglé sur les logements réellement concernés, pas sur une impression.',
      'Nous partons de **Saint-Maurice**, commune voisine du bois de Vincennes, et nous travaillons dans tous les arrondissements, sept jours sur sept. Soirée, samedi ou dimanche, le tarif ne bouge pas. Si la bête aperçue pique, ronge ou saute, changez de page : [punaises de lit à Paris](/punaises-de-lit/paris), [souris à Paris](/souris/paris), [puces à Paris](/puces/paris). Et pour l’ensemble de nos services dans la capitale, voyez [tous nos services à Paris](/zones/paris).',
    ],
  },
  chiffres: [
    { valeur: '603 884', texte: 'ménages parisiens se composent d’une seule personne, soit 53,5 % du total. Un seul regard sur la cuisine : un insecte discret a plus de chances de passer inaperçu.', source: INSEE },
    { valeur: '87 546 chambres', texte: 'dans 1 629 hôtels au 1er janvier 2026. Chaque départ, chaque arrivée est une valise posée quelque part, et une occasion de contrôler l’office d’étage.', source: INSEE },
    { valeur: '9 628 contre 3 335', texte: 'résidences secondaires et logements occasionnels : le 7e arrondissement en a près de trois fois plus que le 20e, avec 39 265 logements au total contre 108 876.', source: INSEE_ARR },
    { valeur: '30 000', texte: 'descendants et plus en un an : c’est ce que peut donner une seule femelle de blatte germanique, selon l’université de Californie. Voilà pourquoi l’absence de témoin coûte cher.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Paris : trouvez votre arrondissement parmi sept façons d’habiter la capitale',
    intro: 'Numéroter de 1 à 20 ne dit rien de la vie des immeubles. Nous avons donc rapproché les arrondissements selon leurs occupants : ceux qui restent, ceux qui passent, ceux qui ne viennent que de temps en temps. Repérez votre groupe, puis ouvrez la page de votre arrondissement : elle détaille ses rues, ses immeubles et ses questions.',
    zones: [
      {
        nom: '1er, 6e, 7e et 8e : quand le voisin n’est pas là',
        texte: 'Ici, l’absence se compte. Le 8e réunit **6 331 résidences secondaires** ou occasionnelles pour 27 411 logements, le 1er en a 3 126 pour 13 898. Avant de traiter, nous cherchons donc qui peut ouvrir le lot d’à côté. Le [1er arrondissement](/cafards/paris-1) y ajoute ses cuisines des Halles, le [6e](/cafards/paris-6) ses tables et ses petits hôtels, le [7e](/cafards/paris-7) ses très grands comme ses très petits logements, le [8e](/cafards/paris-8) ses bureaux qui se vident le week-end.',
        photo: photoVille('paris-7', 'champ-de-mars.jpg', 'Les pelouses du Champ-de-Mars et la tour Eiffel', 'Le **Champ-de-Mars**, dans le 7e : l’arrondissement compte 9 628 résidences secondaires ou occasionnelles. La clé du voisin devient une pièce de l’enquête.', 'zianis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vue_de_la_Tour_Eiffel_depuis_le_champ_de_Mars.jpg'),
      },
      {
        nom: '2e, 3e et 4e : vivre seul au milieu de tout le monde',
        texte: 'Trois petits arrondissements réunis avec le 1er sous une même mairie, **Paris Centre**. Dans le 2e, **7 193 ménages** ne comptent qu’une personne, soit 60 % ; dans le 3e, la part est de 59,2 %. Quand on dîne dehors et que la cuisine sert peu, l’insecte se découvre par hasard, une nuit de soif. La page du [2e](/cafards/paris-2) suit les passages et la rue Montorgueil, celle du [3e](/cafards/paris-3) les cours du haut Marais, celle du [4e](/cafards/paris-4) les caves, les quais et l’île Saint-Louis.',
        photo: photoVille('paris-3', 'halle-carreau-du-temple.jpg', 'Verrières cintrées et colonnes de fonte de l’ancien marché couvert du Carreau du Temple, un arbre devant', 'Le **Carreau du Temple**, dans le 3e : dans ces quartiers animés, c’est la cuisine peu utilisée qui garde le plus longtemps son secret.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_Carreau_Temple_-_Paris_III_(FR75)_-_2026-05-30_-_2.jpg'),
      },
      {
        nom: '9e et 10e : les arrondissements qui défont leurs valises',
        texte: 'Avec **183 hôtels et 8 633 chambres**, le 9e est le premier arrondissement de Paris par le nombre d’établissements. Le 10e en aligne 117, à côté de la gare du Nord et de la gare de l’Est. Un insecte peut arriver avec un voyageur, mais il ne s’installe que s’il trouve de la chaleur et des miettes : nous regardons l’office avant la chambre. Lisez [cafards à Paris 9e](/cafards/paris-9) pour les immeubles à lire de bas en haut, [cafards à Paris 10e](/cafards/paris-10) pour les gares, le canal et les cuisines du faubourg.',
        photo: photoVille('paris-9', 'g-cite-bergere-2.jpg', 'Le porche voûté de la cité Bergère sous un balcon en fer forgé, avec l’inscription de son nom', 'La **cité Bergère**, dans le 9e : là où les clients se succèdent, la mémoire de l’immeuble doit être écrite, chambre par chambre.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_9e_Cit%C3%A9_Berg%C3%A8re_422.jpg'),
      },
      {
        nom: '5e et 11e : les studios où l’on ne fait qu’un bail',
        texte: 'Le logement d’une pièce représente **29,1 %** des résidences principales du 5e, le taux le plus haut de la ville, et le 11e en compte **21 081**. Un étudiant ou un jeune salarié peut très bien repartir sans avoir jamais déplacé le réfrigérateur ; le suivant hérite alors de ce qui n’a pas été signalé. La page du [5e](/cafards/paris-5) s’adresse aux studios du Quartier latin et aux tables de la rue Mouffetard, celle du [11e](/cafards/paris-11) aux bars d’Oberkampf et aux anciens ateliers.',
        photo: photoVille('paris-5', 'contrescarpe-fontaine.jpg', 'La fontaine à vasque de la place de la Contrescarpe, ses jets d’eau, ses pavés et une jardinière en osier tressé', 'La **place de la Contrescarpe**, dans le 5e : entre deux locataires, un contrôle de la kitchenette évite de transmettre le problème avec les clés.', 'Florian Pépellin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_et_fontaine_de_la_Contrescarpe_%C3%A0_Paris_(septembre_2023).JPG'),
      },
      {
        nom: '17e et 18e : deux arrondissements où le palier se renouvelle',
        texte: 'Dans le 18e, **16 823 ménages** occupaient leur logement depuis moins de deux ans ; dans le 17e, 14 066. Un palier peut ainsi changer de visages sans que personne ne se transmette l’histoire des tuyaux. Nous conseillons d’y noter les signalements dans un cahier d’immeuble. Le [17e](/cafards/paris-17) mêle grands appartements, marché et résidences récentes ; sa page démonte plusieurs idées reçues. Le [18e](/cafards/paris-18) se parcourt par niveaux, de la butte Montmartre à la Chapelle.',
        photo: photoVille('paris-17', 'avenue-des-ternes.jpg', 'Une avenue plantée d’arbres, bordée d’immeubles en pierre à balcons, dans le quartier des Ternes', 'L’**avenue des Ternes**, dans le 17e : les voisins changent, le tuyau reste. Un cahier de signalements relie les deux.', 'Thomas Sauzedde', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Ternes,_Paris_August_2011.jpg'),
      },
      {
        nom: '13e, 19e et 20e : on se connaît depuis longtemps, tant mieux',
        texte: 'Dans le 20e, **49,2 %** des ménages sont installés depuis dix ans ou plus, et le 19e suit de très près. Les logements sociaux y pèsent aussi davantage : 33,2 % des résidences principales dans le 13e, 32,9 % dans le 19e. C’est un atout, car un voisinage stable sait quand et à quel étage tout a commencé. Le [13e](/cafards/paris-13) cherche à la verticale, dans ses tours ; le [19e](/cafards/paris-19) suit l’eau et les grandes résidences ; le [20e](/cafards/paris-20) explique pourquoi les premiers essais échouent.',
        photo: photoVille('paris-13', 'dalle-des-olympiades.jpg', 'La dalle des Olympiades à Paris 13e, tours, barre à loggias et bacs plantés sur le parvis', 'La **dalle des Olympiades**, dans le 13e : dans une tour, la mémoire des voisins aide à retrouver l’étage de départ.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dalle_Olympiades_-_Paris_XIII_(FR75)_-_2021-06-30_-_1.jpg'),
      },
      {
        nom: '12e, 14e, 15e et 16e : la cuisine de tous les jours',
        texte: 'Quatre arrondissements que nous abordons par le foyer. Dans le 12e, 45,5 % des ménages sont là depuis dix ans ou plus ; le 16e possède **16 935 logements de cinq pièces ou plus**, soit 21 % de ses résidences principales ; le 15e est le plus peuplé de Paris avec 229 713 habitants. Une cuisine qui sert midi et soir donne plus d’occasions de voir l’intrus, mais elle oblige à organiser tout le foyer autour du **traitement**. Voyez le [12e](/cafards/paris-12), voisin de notre base, le [14e](/cafards/paris-14) et ses quatre générations de bâtiments, le [15e](/cafards/paris-15) et ses familles, le [16e](/cafards/paris-16) et ses immeubles d’âges très différents.',
        photo: photoVille('paris-14', 'cour-rue-daguerre.jpg', 'Cour pavée avec garages en bois, portail noir, jardinières sur les toits et pignons en pierre, au 79 rue Daguerre', 'Une **cour de la rue Daguerre**, dans le 14e : les habitudes du foyer (repas, poubelle, eau du chat) guident la pose des appâts.', 'Mbzt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:CF6872_Paris_14e_rue_Daguerre_n79_cour_interieure_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quels cafards croise-t-on à Paris, de la cave au dernier étage ? Quatre portraits',
    intro: 'Le lieu où vous avez vu l’insecte compte presque autant que sa couleur. Une bête sombre au sous-sol et une petite brune au sixième étage ne racontent pas la même histoire. Comparez votre photo à ces quatre portraits avant de choisir une méthode.',
    items: [
      {
        nom: 'Blatte germanique : la locataire des cuisines',
        texte: 'Elle passe sa vie **à l’intérieur**, de préférence près d’un moteur tiède ou d’un tuyau humide. Adulte, elle atteint 13 à 16 mm, avec une robe brun clair barrée de deux traits foncés juste derrière la tête. Au sixième sans ascenseur comme au rez-de-chaussée, la présence de plusieurs individus de tailles différentes signifie qu’elle habite là ([le petit cafard marron clair en détail](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : l’étage n’a aucune importance pour elle, seule compte la cuisine.' },
      },
      {
        nom: 'Blatte orientale : la voyageuse des sous-sols',
        texte: 'Plus longue (**18 à 29 mm**), d’un brun presque noir et brillant, elle avance lentement et ne vole pas. Caves, égouts et canalisations sont ses lieux habituels. Dans une loge, un commerce ou un appartement sur cour, sa présence invite à examiner bondes, regards et portes de cave avant même d’ouvrir un placard ([un cafard noir à la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : croisée en bas d’immeuble, elle concerne le syndic autant que l’occupant.' },
      },
      {
        nom: 'Oothèque : la génération suivante, emballée',
        texte: 'Ce petit étui brun de **6 mm environ** contient une trentaine d’œufs. La femelle germanique le garde accroché à elle presque jusqu’à l’éclosion ; la blatte orientale, elle, dépose le sien près d’une source de nourriture. À Paris, où l’on revend et récupère sans cesse des meubles, c’est lui qu’il faut chercher dans les rainures avant de monter l’objet chez soi ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle portant son **oothèque** : la supprimer, c’est supprimer une trentaine d’insectes à venir.' },
      },
      {
        nom: 'Jeunes blattes : l’aveu d’une adresse',
        texte: 'À la naissance, elles mesurent **3 mm**, sont foncées et n’ont pas d’ailes. Elles s’éloignent peu de l’endroit où elles sont nées. Quand un hôtelier ou un locataire nous dit « elles sont toutes petites », nous savons que la recherche se limitera sans doute à un meuble, un appareil ou un angle de mur ([bébé cafard, comment le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : plus elles sont petites, plus leur point de départ est proche.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un cafard parisien est découvert si tard : absences, passages et silences d’immeuble',
    paras: [
      'Premier facteur, la solitude des cuisines. Quand **53,5 %** des ménages se résument à une personne, un seul emploi du temps décide de tout. Vous partez à huit heures, vous rentrez à vingt et une heures, vous allumez, vous dînez d’un plat réchauffé. La blatte, active la nuit, occupe les heures que vous laissez libres. Un piège collant à deux emplacements, laissé en permanence, observe pendant que vous vivez votre vie.',
      'Deuxième facteur, les logements sans occupant. En 1982, Paris comptait **53 369** résidences secondaires et logements occasionnels ; en 2023, l’Insee en relève **138 426**. Un tel logement n’attire pas les blattes par magie, et il peut rester impeccable. Mais si une colonie s’y trouve, personne ne la signale, et le voisin dont le **traitement** a été bien fait voit réapparaître des insectes sans comprendre. Voilà pourquoi nous demandons toujours s’il existe une porte que nul n’ouvre sur la même colonne d’eau.',
      'Troisième facteur, la rotation. **171 296 ménages** vivaient dans leur logement depuis moins de deux ans au dernier recensement détaillé. Un nouvel arrivant ignore que la voisine avait déjà vu des insectes, que la gaine a été ouverte pour la fibre ou que le précédent locataire vaporisait chaque soir. L’information se perd à chaque état des lieux. Une note glissée dans le dossier de l’immeuble vaut alors plus qu’un long discours.',
      'Dernier facteur, la gêne. On n’ose pas dire à un voisin de palier, encore moins à un propriétaire, que l’on a des cafards. Pourtant, ces insectes n’accusent personne : ils peuvent entrer avec un colis, un appareil d’occasion ou par le pourtour d’un tuyau, dans une cuisine parfaitement tenue. Dire tôt et par écrit, sans désigner de coupable, reste le geste le plus efficace. Notre article sur [les causes et les solutions en appartement](/blog/cafards-appartement-causes-solutions) peut vous aider à trouver les mots.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris (75) : du digicode à l’attestation, le parcours d’une visite',
    etapes: [
      { t: 'Avant de venir : la fiche d’accès', x: 'Arrondissement, code, escalier, étage, nombre de pièces, photo de l’insecte : six informations suffisent pour un premier avis. Pour un studio ou un deux-pièces, le **traitement** commence **dès 120 € TTC** ; pour le reste, le devis est gratuit ([tarifs cafards détaillés](/tarifs/cafards)). Dites-nous aussi si un voisin ou un gardien peut ouvrir la cave.' },
      { t: 'En arrivant : l’enquête de palier', x: 'Le technicien situe votre cuisine par rapport à celles des autres, repère la colonne d’eau et note les lots inoccupés. Puis il passe chez vous, lampe en main, des appareils chauffants vers les points d’eau. Déjections, mues, capsules et insectes sont reportés sur un plan simple.' },
      { t: 'Sur place : des gestes adaptés à la surface', x: 'Le **gel appât** forme la base du **traitement**, déposé en petits points dans les cachettes. La **vapeur sèche** complète sur les joints et les surfaces dures. Une pulvérisation ciblée d’**insecticide professionnel** intervient quand la situation le justifie, appliquée par un technicien **Certibiocide** qui vous précise le temps d’attente.' },
      { t: 'Après la visite : une trace pour les absents', x: 'Vous recevez une **attestation** que vous pouvez transmettre au propriétaire, au syndic ou au voisin qui n’était pas là. Les passages de tuyaux sont colmatés lorsque les insectes ne circulent plus, et les contrôles ont lieu selon le calendrier du devis. La **garantie d’un an** commence.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris (75) : cinq situations types où quelqu’un manque à l’appel',
    cas: [
      { t: 'Situation type : le propriétaire vit à l’étranger', x: 'Un deux-pièces sert quelques semaines par an. La personne qui relève le courrier trouve trois insectes secs près de la plaque. Elle nous envoie des photos, le propriétaire valide le devis à distance, une proche ouvre la porte. Le compte rendu part par message, et des pièges datés restent en place jusqu’au prochain séjour.' },
      { t: 'Situation type : la colocation où chacun croyait l’autre au courant', x: 'Quatre chambres, une cuisine, aucun message dans le groupe. Lors de la visite, chacun raconte avoir vu « un ou deux » insectes, à des dates différentes. Mis bout à bout, ces souvenirs dessinent un mois entier. Un seul placard concentre les traces : il est traité, puis la liste des gestes est aimantée sur le réfrigérateur.' },
      { t: 'Situation type : l’hôtel complet jusqu’à dimanche', x: 'Une cliente signale une petite bête brune près de la bouilloire. La chambre est échangée, l’office d’étage inspecté pendant le ménage du matin. Le **traitement** au gel vise l’arrière du plan de service, là où des mues ont été trouvées, puis les pièges sont relevés étage par étage.' },
      { t: 'Situation type : le voisin du dessus ne répond plus', x: 'Un locataire traité une première fois voit revenir des insectes autour de la même colonne. Le logement supérieur est fermé. Un courrier du syndic obtient l’accès, la source est confirmée par des mues sous l’évier. Les deux cuisines sont traitées le même jour, le tuyau est refermé des deux côtés.' },
      { t: 'Situation type : le restaurant qui change d’équipe', x: 'Le nouveau chef découvre un registre arrêté depuis des mois. Plutôt que de chercher un responsable, on repart d’un plan vierge : numéro des pièges, points chauds, livraisons. Le **traitement** est fait après le service, la première page remplie ensemble, et la relève saura où regarder.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards dans un immeuble parisien : bailleur, syndic, occupant absent, à qui adresser quoi ?',
    paras: [
      'La capitale est d’abord une ville de locataires : **696 126 ménages**, soit 61,9 %, dont 203 350 dans un logement HLM loué vide. Pour eux, un texte sert de point de départ, l’article 6 de la loi du **6 juillet 1989** : le logement remis doit être exempt de toute infestation d’espèces nuisibles et parasites. Le bailleur peut soutenir que la situation vient d’un défaut d’entretien ; la discussion porte alors sur des faits, d’où l’utilité de dates et de photos.',
      'Un courrier bref fonctionne mieux qu’une colère : ce que vous avez vu, où, depuis quand, et ce que vous demandez. Gardez une copie. Si rien ne bouge, l’**ADIL** de Paris vous renseigne gratuitement sur vos droits, et un **conciliateur de justice** peut rapprocher les parties, sans trancher à leur place. Dans un meublé, une colocation ou un logement prêté, relisez le contrat signé avant toute démarche.',
      'Reste le cas si parisien du lot fermé. Un voisin ne peut pas en forcer l’ouverture, et nous non plus. C’est au **syndic** d’écrire au propriétaire, en joignant si possible notre relevé. Pour les couloirs, caves et locaux communs, le même syndic commande l’intervention ; la désinsectisation des parties communes figure parmi les charges récupérables listées par service-public.fr. Plus de détails dans notre guide [location et copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Intervenez-vous contre les cafards dans les 20 arrondissements de Paris ?', a: 'Oui, du 1er au 20e, tous les jours de la semaine. Le technicien vient de Saint-Maurice, à côté du 12e. Chaque arrondissement possède sa propre page, accessible depuis les sept groupes présentés plus haut ; vous y trouverez ce qui le distingue de ses voisins.' },
    { q: 'Le prix du traitement change-t-il d’un arrondissement à l’autre ?', a: 'Non. Que vous habitiez le 7e ou le 19e, le point de départ est de **120 € TTC pour un T1 ou un T2**. Ce qui modifie le devis, c’est la surface, le niveau d’infestation et le nombre de logements ou de locaux à traiter, jamais le prestige de l’adresse ([voir les tarifs](/tarifs/cafards)).' },
    { q: 'Quel arrondissement de Paris a le plus de cafards ?', a: 'Personne ne peut le dire sérieusement : il n’existe pas de recensement public des cafards par arrondissement. Méfiez-vous des palmarès. Les données de l’Insee décrivent les logements et leurs occupants, ce qui aide à organiser une recherche, pas à désigner un quartier.' },
    { q: 'Mon voisin est absent six mois par an : peut-on traiter quand même ?', a: 'Oui, votre logement peut l’être tout de suite. Le **traitement** insiste sur le mur et les tuyaux communs, puis nous laissons des pièges de ce côté. S’ils se remplissent de nouveau, vous aurez un élément concret à remettre au syndic pour demander l’accès au lot fermé.' },
    { q: 'Je déménage du 11e au 15e : comment ne pas emporter mes cafards ?', a: 'Traitez avant le départ, pas après. Videz les cartons de cuisine au dernier moment, secouez les petits appareils au-dessus d’une bassine et inspectez leurs aérations. N’emballez rien dans des cartons récupérés près d’un commerce. À l’arrivée, installez deux pièges avant de ranger la vaisselle.' },
    { q: 'Les cafards parisiens viennent-ils des égouts ?', a: 'Pas forcément, et cela dépend de l’espèce. La blatte orientale vit surtout dans les caves, les égouts et les canalisations. La germanique, elle, vit dans les cuisines et passe de l’une à l’autre par les objets ou les passages techniques. Voilà pourquoi une photo nette précède toujours nos conclusions ([salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
    { q: 'Un dernier étage est-il à l’abri des cafards ?', a: 'Non. Un logement sous les toits possède une arrivée d’eau, un appareil chaud et des provisions : c’est assez. L’altitude vous éloigne surtout des caves, domaine de la blatte orientale ; elle n’arrête pas la germanique. Regardez derrière le petit réfrigérateur et sous le receveur de douche.' },
    { q: 'La Ville de Paris traite-t-elle les cafards dans les appartements ?', a: 'Ne comptez pas dessus pour un logement privé : le bailleur, le propriétaire occupant ou le syndic doit s’en charger selon l’endroit touché. Votre mairie d’arrondissement peut toutefois vous orienter vers le bon service si l’immeuble entier est dégradé et que vos courriers restent sans effet.' },
    { q: 'Combien de temps entre le traitement et la disparition des cafards ?', a: 'Comptez au moins une semaine avant une baisse nette avec le gel, d’après l’université de Californie, et davantage si des œufs doivent encore éclore. Voir quelques insectes ralentis pendant cette période est normal. Une activité inchangée au bout de ce délai mérite en revanche un appel.' },
    { q: 'Je loue mon appartement parisien pour de courtes durées : que faire si un voyageur voit un cafard ?', a: 'Bloquez les arrivées suivantes le temps du contrôle, remerciez le voyageur et demandez-lui l’heure et la pièce. Laissez les traces en place pour la visite. Une attestation datée vous permettra ensuite de répondre avec précision, et deux pièges à relever entre chaque séjour serviront de veille.' },
    { q: 'Faut-il prévenir tout l’immeuble dès le premier cafard ?', a: 'Un mot au syndic ou au gardien suffit au début. Évitez l’affiche qui désigne une porte. Demandez simplement aux voisins de la même colonne s’ils ont remarqué quelque chose dans leur cuisine. Deux réponses positives au même endroit justifient un **traitement** commun.' },
    { q: 'Je suis syndic de plusieurs immeubles à Paris : pouvez-vous suivre tous les dossiers ?', a: 'Oui. Chaque adresse reçoit son plan, son historique et ses attestations, rangés sous la même présentation. Vous comparez facilement deux immeubles, et un gestionnaire qui prend la suite retrouve les faits. Le devis distingue les parties communes des logements privés.' },
    { q: 'Pouvez-vous traiter un restaurant pendant la fermeture, tard le soir ?', a: 'Oui, nous organisons la visite après le dernier service ou avant la reprise, au tarif habituel. Les aliments doivent être rangés ou couverts et les plans de travail dégagés. Nous vous indiquons à quel moment les surfaces peuvent resservir, puis nous complétons votre registre.' },
    { q: 'Un immeuble récent du 17e ou du 13e protège-t-il des cafards ?', a: 'Non, aucun immeuble n’est vacciné. Une construction neuve offre des murs plus réguliers, mais elle reçoit elle aussi des cartons, des meubles et des appareils venus d’ailleurs. Vérifiez la plinthe de cuisine et les traversées de tuyaux à la livraison : c’est le meilleur moment pour les faire refermer.' },
    { q: 'Mon studio ne compte qu’une pièce : dois-je dormir ailleurs ?', a: 'Pas avec un traitement au gel seul : vous pouvez rester. Si une pulvérisation est prévue, le technicien vous donne un délai de retour et une consigne d’aération, à respecter surtout quand le lit touche presque la cuisine. Prévoyez alors une sortie de quelques heures et emmenez vos animaux.' },
    { q: 'Les bombes insecticides vendues en magasin suffisent-elles dans un petit logement ?', a: 'Non. Elles tuent ce qu’elles touchent et font fuir le reste, parfois vers la chambre ou chez le voisin. Elles peuvent aussi souiller le gel que nous posons ensuite. Si vous en avez déjà utilisé une, dites-le sans gêne : cela change notre façon de travailler ([le vrai effet des fumigènes](/blog/fumigene-anti-cafard)).' },
    { q: 'J’ai vu un cafard dans le métro ou au bureau : dois-je m’inquiéter chez moi ?', a: 'Une simple rencontre ne suffit pas à infester un logement. Secouez votre sac, videz les miettes et ne posez pas les affaires de déjeuner sur le lit. Deux pièges dans la cuisine pendant deux semaines vous donneront une réponse plus fiable que l’inquiétude.' },
    { q: 'Le froid de l’hiver élimine-t-il les cafards d’un logement parisien inoccupé ?', a: 'Pas à lui seul. Sous 15 °C, les nymphes de blatte germanique ne deviennent plus adultes, selon l’université Rutgers, mais un freinage n’est pas une élimination, et la chaleur des voisins traverse les murs. À la remise en chauffe, contrôlez l’évier et les appareils.' },
    { q: 'Puis-je obtenir une intervention urgente contre les cafards à Paris un dimanche ?', a: 'Oui, nous travaillons le dimanche et le prix reste le même. Le créneau proposé dépend des visites déjà prévues ; nous vous l’annonçons au téléphone sans vous faire de fausse promesse. Pour une **urgence** dans un commerce ou un foyer avec nourrisson, dites-le dès la première phrase.' },
    { q: 'J’habite juste de l’autre côté du périphérique : quelle page consulter ?', a: 'Celle de votre commune. À l’est et au sud, des pages existent pour [Vincennes](/cafards/vincennes), [Saint-Mandé](/cafards/saint-mande), [Charenton-le-Pont](/cafards/charenton-le-pont), [Ivry-sur-Seine](/cafards/ivry-sur-seine), [Gentilly](/cafards/gentilly) et [Les Lilas](/cafards/les-lilas). Au nord et à l’ouest, partez des pages [Seine-Saint-Denis](/cafards/seine-saint-denis) ou [Hauts-de-Seine](/cafards/hauts-de-seine).' },
    { q: 'Qu’envoyer pour recevoir un devis cafards à Paris sans déplacement inutile ?', a: 'Une image de l’insecte, une vue de la cuisine, l’arrondissement, l’étage et la surface, par WhatsApp au **07 68 07 72 19**. Précisez si un logement voisin est vide. Le devis est gratuit, et rien ne démarre avant votre accord.' },
  ],
  faqComplete: true,
  sources: [
    INSEE,
    INSEE_ARR,
    WIKI_PARIS,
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
      titre: 'Cafards à Paris (75) : sept réponses courtes pour savoir où aller',
      points: [
        '**Votre page** : cherchez votre arrondissement dans les sept groupes, chacun renvoie vers ses pages détaillées.',
        '**Le tarif** : dès 120 € TTC pour un T1 ou un T2, identique du 1er au 20e ([grille complète](/tarifs/cafards)).',
        '**La question à poser** : quel logement voisin est vide, et qui en a la clé ?',
        '**Le bon réflexe** : une photo et un piège, jamais une bombe insecticide.',
        '**Le délai d’effet** : au moins une semaine avec un gel appât.',
        '**Les démarches** : écrit daté au bailleur, copie au syndic si plusieurs étages sont touchés.',
        '**Les preuves** : attestation, plan des points traités et garantie d’un an.',
      ],
    },
    barometre: 'Les nombres de cette page proviennent du recensement de l’Insee. Ils comptent des logements, des ménages et des chambres d’hôtel, pas des insectes : un arrondissement très visité ou rempli de résidences secondaires n’est pas pour autant un arrondissement infesté. Aucun organisme ne publie, à notre connaissance, de carte des cafards parisiens.',
    interventionNote: 'Les photos présentées ici ont été prises pendant nos interventions en Île-de-France, dans de vraies cuisines. Elles montrent ce que l’on trouve lorsqu’un meuble est enfin écarté du mur. Pour comprendre la méthode complète, ouvrez la page [cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Studio, tour, hôtel, lot fermé : quelle méthode anti-cafards pour quel Paris ?',
      intro: 'La même colonie ne se traite pas de la même façon selon que l’on dort à côté, que l’on accueille cent clients ou que l’on n’a pas la clé. Cinq cas parisiens, cinq dosages d’outils.',
      items: [
        { t: 'La pièce unique : le gel, rien que le gel d’abord', x: 'Quand cuisine et couchage partagent douze mètres carrés, l’appât a un grand avantage : il se place en points et n’oblige pas à partir. Les essais cités par l’UC IPM lui donnent de meilleurs résultats qu’aux pulvérisations.' },
        { t: 'Le grand appartement : la carte avant le produit', x: 'Office, cuisine, buanderie, salles d’eau : nous posons des pièges numérotés dans chaque pièce humide. Si deux d’entre eux se remplissent et que les autres restent vides, le **traitement** se concentre là où il sert.' },
        { t: 'La tour ou la grande résidence : la colonne', x: 'On visite les logements superposés, puis leurs voisins immédiats. La pulvérisation ciblée peut s’ajouter dans les gaines et locaux techniques, avec l’accord du gestionnaire et un accès fermé le temps voulu.' },
        { t: 'L’hôtel et le restaurant : la vapeur entre deux services', x: 'Chaleur sur les joints, les roulettes, les soubassements en inox. La surface sèche vite et l’activité reprend. Un appât en boîte, placé hors du plan de travail, prend ensuite le relais.' },
        { t: 'Le logement voisin inaccessible : la barrière', x: 'Faute de clé, on traite votre côté, on colmate autour des tuyaux dès qu’il est calme, on renforce la surveillance du mur commun et l’on documente. Cette solution tient en attendant l’ouverture ; elle ne remplace pas la visite du lot concerné.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses cafards parisiens à une équipe voisine : six engagements vérifiables',
      items: [
        { t: 'Une base aux portes de la ville', x: 'Saint-Maurice jouxte le bois de Vincennes, qui fait déjà partie du 12e. Nous connaissons les contraintes d’accès des immeubles collectifs.' },
        { t: 'Des techniciens certifiés', x: 'Le **Certibiocide** encadre l’usage des biocides professionnels. Vous pouvez demander à le voir.' },
        { t: 'Un diagnostic qui regarde au-delà de votre porte', x: 'Colonne d’eau, lots vides, commerce du rez-de-chaussée : nous notons ce qui entoure votre cuisine, sans accuser.' },
        { t: 'Des échanges à distance quand vous êtes loin', x: 'Photos, devis, compte rendu : tout peut circuler par message si une personne de confiance ouvre la porte.' },
        { t: 'Un même tarif en soirée et le week-end', x: 'Vos horaires de travail ne doivent pas renchérir le **traitement**. Le dimanche coûte ce que coûte le mardi.' },
        { t: 'Une garantie écrite d’un an', x: 'Elle figure sur l’attestation, avec les pièces traitées et la date. Une réapparition signalée relance la recherche.' },
      ],
    },
    attente: {
      titre: 'Cafards : préparer la venue du technicien dans un immeuble parisien',
      faire: [
        'Demander au **gardien ou au syndic** quels logements de la colonne sont vides.',
        'Noter le **code, l’escalier et l’étage** dans le message de confirmation.',
        'Libérer l’accès au **réfrigérateur et à l’évier**, sans tout nettoyer.',
        'Mettre les **croquettes et le pain** dans un contenant qui ferme.',
        'Désigner une **personne présente** si vous ne pouvez pas être là.',
      ],
      eviter: [
        'Coller une **affiche accusatrice** dans l’ascenseur.',
        'Descendre un meuble suspect sur le **trottoir**, où quelqu’un le récupérera.',
        'Mélanger **plusieurs insecticides** dans une petite pièce.',
        'Boucher la **grille d’aération** de la cuisine avec du ruban.',
        'Attendre le **retour du voisin** pour demander un avis.',
      ],
      note: 'Vous avez déjà posé un gel du commerce sans succès ? Notez le nom du produit, la date de pose et l’endroit choisi, puis lisez [pourquoi un gel anti-cafard échoue](/blog/gel-anti-cafard-ne-marche-pas).',
    },
    tarifsIntro: 'Un studio du 5e et un deux-pièces du 20e partent du même prix. Une brasserie, un hôtel de quarante chambres ou une cage d’escalier demandent un devis sur mesure, car il faut compter les accès, les pièces humides et les contrôles. Dans tous les cas, vous connaissez la somme avant le premier geste.',
    garantie: {
      titre: 'Garantie anti-cafards d’un an à Paris : utile aussi quand on s’absente',
      paras: [
        'La garantie couvre les pièces mentionnées sur l’attestation pendant **douze mois**. Un insecte réapparaît ? Photographiez-le, notez la pièce, écrivez-nous. Nous reprenons le plan établi au départ et nous vérifions si le foyer initial a résisté ou si une nouvelle porte d’entrée s’est ouverte.',
        'Vous partez longtemps ? Confiez à quelqu’un la lecture des pièges, une fois par mois. Vous vendez ou vous louez ? Transmettez le document au suivant : il saura ce qui a été fait, où et quand. Dans une ville où les baux se succèdent, un papier bien rangé évite de tout recommencer.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, bureaux, syndics parisiens : un suivi cafards qui survit aux changements d’équipe',
      intro: 'À Paris, le personnel tourne, les gérances changent, les clients se renouvellent. Un suivi utile tient donc sur le papier plutôt que dans la mémoire d’une personne. Pour les métiers de l’alimentation, le règlement (CE) 852/2004 demande d’ailleurs des procédures de lutte contre les nuisibles.',
      items: [
        { t: 'Hôtels : le carnet des étages', x: 'Chaque office possède ses pièges numérotés, chaque chambre signalée sa ligne. La réception, la gouvernante et le technicien lisent le même document.' },
        { t: 'Restaurants, bars, boulangeries : la page du soir', x: 'Fermeture des denrées, joints à surveiller, bac à graisse, arrivages : quatre lignes à cocher avant d’éteindre ([bâtir un plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Bureaux et commerces : la zone café', x: 'Une cuisine d’étage n’appartient à personne, donc personne ne la surveille. Nous fixons un référent, deux pièges et une date de relevé.' },
        { t: 'Syndics, foyers et Ehpad : la vue d’ensemble', x: 'Un tableau par adresse, les accès à obtenir, les logements absents à relancer. Les horaires s’adaptent aux résidents et aux équipes de soins.' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes anti-cafards pour les Parisiens pressés, absents ou voyageurs',
      items: [
        { t: 'Installer un témoin permanent', x: 'Un piège daté sous l’évier, un autre derrière le réfrigérateur. Il voit la nuit, il voit pendant vos vacances, et il ne coûte qu’un coup d’œil.' },
        { t: 'Partir en laissant une cuisine muette', x: 'Poubelle descendue, vaisselle faite, paquets fermés, gamelle rincée. Vingt minutes avant le train, pas la veille.' },
        { t: 'Rentrer sans tout déballer sur le lit', x: 'La valise s’ouvre sur le carrelage, les restes de voyage vont à la poubelle, la trousse est secouée au-dessus de la baignoire.' },
        { t: 'Regarder l’occasion de près', x: 'Micro-ondes, grille-pain, table de cuisine : tiroirs, grilles et charnières se contrôlent à la lampe chez le vendeur.' },
        { t: 'Transmettre l’histoire du logement', x: 'Au départ, laissez une ligne sur les problèmes connus et les travaux de plomberie. Le prochain occupant vous remerciera, votre propriétaire aussi.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris (75) : quand l’insecte tombe le mauvais jour',
      paras: [
        'Un état des lieux demain, des clients dans deux heures, un nourrisson dans la pièce voisine : certaines situations ne souffrent pas l’attente. Commencez par isoler la cuisine, couvrir les aliments et garder un spécimen dans un verre retourné. Surtout, ne vaporisez rien : vous disperseriez les insectes juste avant notre passage.',
        'Appelez le **07 68 07 72 19**, tous les jours. L’**exterminateur** a besoin de quatre réponses : arrondissement, étage, nature du lieu, accès. Vous recevez en retour un créneau réaliste et la liste des premiers gestes. L’**urgence** consiste à rendre la cuisine utilisable ; le **traitement** complet de la colonie suit, sans précipitation.',
      ],
    },
    mairieNote: 'Le 1er, le 2e, le 3e et le 4e partagent la mairie de **Paris Centre** ; les autres arrondissements ont chacun la leur. Pour des cafards dans un logement, ce n’est pourtant pas la première porte à pousser : voyez d’abord le **bailleur** ou le **syndic**. La mairie devient utile quand l’état général de l’immeuble pose question et que les courriers restent sans réponse.',
  },
}

export default fiche
