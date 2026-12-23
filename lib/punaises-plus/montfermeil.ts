import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93047',
  signes: {
    titre: 'Montfermeil : reconnaître une punaise de lit dans une maison ou un appartement',
    intro: 'Une grande maison offre mille endroits où chercher et décourage vite. Limitez-vous d’abord au rectangle du lit et à ses abords immédiats : voici ce que l’on peut y surprendre. Un acarien, lui, ne se voit pas à l’œil nu : voyez [acariens ou punaises](/blog/acariens-ou-punaises-de-lit) si vous hésitez entre les deux.',
    items: [
      'Vue de dessus, une goutte aplatie, étroite vers la tête et large à l’arrière, de 5 à 7 mm. À **Franceville**, dans une chambre au plancher ancien, éclairez la fente qui sépare la dernière lame du mur.',
      'Sorties de l’œuf, elles sont presque de la couleur du drap. Posez une feuille noire sous la latte que vous tapotez : le contraste les trahit aussitôt.',
      'Un millimètre à peine : prenez une loupe ou zoomez avec le téléphone. Regardez le velcro d’une housse, l’envers d’une étiquette, la couture d’un sac de couchage revenu du grenier.',
      'De minuscules cratères sombres sur le bois, une encre diluée sur le tissu. Dans une chambre sous les combles, examinez le côté du matelas qui touche la pente.',
      'Une piqûre ne porte pas de signature. Un aoûtat rapporté du jardin, une puce ou une allergie font aussi bien ; attendez une preuve dans la literie avant de conclure.',
      'Un amas de taches, de peaux et d’insectes au même endroit signe une installation ancienne. Dans un immeuble des **Bosquets**, notez quel logement partage ce mur.',
    ],
  },
  chiffres: {
    titre: 'Montfermeil, ses maisons, ses familles : lire l’Insee avant de chasser la punaise de lit',
    intro: 'Le territoire compte plus de maisons que d’appartements, de grandes surfaces et des habitants qui restent. À l’inverse, les petits logements progressent depuis dix ans. Deux villes en une, deux façons de mener l’enquête.',
    lignes: [
      { i: 'Maisons', v: '5 813, soit 56,3 % des logements', x: 'Plus de la moitié du parc. L’ennemi principal n’est pas le mur du voisin, c’est la chambre que l’on oublie de vérifier.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 975, soit 30,0 %', x: 'Trois foyers sur dix disposent de cette surface. On y change de lit facilement, et l’insecte suit le mouvement.' },
      { i: 'Ménages propriétaires', v: '5 805, soit 58,5 %', x: 'Vous décidez, vous payez, vous choisissez l’entreprise : trois raisons de comparer les devis à tête reposée.' },
      { i: 'Ancienneté moyenne des locataires', v: '9,0 ans', x: 'Contre 19,2 ans chez les propriétaires. Les logements loués changent donc plus vite d’occupants, et de literies.' },
      { i: 'Deux-pièces occupés', v: '1 485, contre 981 en 2012', x: 'De nouveaux petits foyers, des couples qui réunissent leurs affaires, des lits en double à départager.' },
      { i: 'Appartements', v: '4 451, contre 3 543 en 2017', x: 'La hausse est récente. Dans ces résidences, il faut encore apprendre qui habite derrière la cloison.' },
      { i: 'Logements achevés de 2006 à 2020', v: '2 012, soit 20,9 %', x: 'Un cinquième du parc, aux murs droits et aux plinthes jointives. L’insecte s’y concentre sur le mobilier.' },
      { i: 'Moins de 15 ans', v: '6 380 habitants, soit 22,2 %', x: 'Camps, sorties scolaires, nuits chez les copains : le duvet de l’enfant mérite sa place sur la liste de contrôle.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'La commune n’en possède pas. Les couchages temporaires se trouvent donc chez les particuliers, dans les chambres d’amis.' },
    ],
    note: 'Origine des données : Insee, recensement 2023 pour les logements et les habitants, fichier des hôtels arrêté au 1er janvier 2026. Une maison spacieuse n’est ni plus ni moins infestée pour l’Insee, qui ne mesure pas ce sujet. Les travaux qui le font sont cités dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quelle méthode contre les punaises de lit pour votre logement montfermeillois ?',
    intro: 'Le plus long, dans une maison, n’est pas de traiter mais de savoir où traiter. Ce tableau aide à resserrer la recherche avant notre venue.',
    lignes: [
      { l: 'Grande maison de Franceville', risque: 'Chambre principale, chambre d’amis, palier', methode: 'Inspection de tous les lits, **froid** sur les seuls foyers trouvés', preparer: 'Laisser les portes comme d’habitude, sans rien permuter' },
      { l: 'Pavillon des Coudreaux avec combles', risque: 'Pente du toit, coffres de rangement, bureau', methode: '**Vapeur sèche** sous les lambris, neige carbonique sur la literie', preparer: 'Vider le devant des placards bas' },
      { l: 'Appartement rénové des Bosquets', risque: 'Lits d’enfants, canapé, mur mitoyen', methode: 'Protocole **mixte**, avec le gestionnaire de l’immeuble', preparer: 'Prévenir le palier par un mot sans nom' },
      { l: 'Deux-pièces d’un jeune couple', risque: 'Sommier apporté par l’un des deux, dressing', methode: '**Cryogénie** du couchage et des assises', preparer: 'Dire d’où vient chaque meuble rembourré' },
      { l: 'Maison ancienne du centre', risque: 'Alcôve, boiseries, plancher à larges lames', methode: 'Vapeur à avancée lente, second passage au même rythme', preparer: 'Retirer les tapis et les rideaux longs' },
      { l: 'Chambre de garde ou de repos d’un professionnel', risque: 'Lit d’appoint, casiers, fauteuil', methode: 'Froid, sans odeur ni produit résiduel', preparer: 'Afficher la date et bloquer la pièce' },
    ],
    fin: 'Nous adaptons cette base à chaque visite. Un même pavillon peut demander du froid au premier étage et rien du tout au second. Avant de déplacer quoi que ce soit, relisez la [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit) : elle évite les efforts inutiles.',
  },
  guide: {
    titre: 'Maison, tente, métier : le guide montfermeillois pour vivre sans punaises de lit',
    intro: 'Mener l’enquête dans cinq pièces, faire chambre à part, réunir deux mobiliers, ranger les duvets, travailler chez les autres : des scènes de tous les jours, vues du côté de l’insecte.',
    blocs: [
      {
        t: 'Cinq pièces à fouiller : mener l’enquête sans retourner la maison',
        paras: [
          'Une maison de Franceville a parfois quatre chambres, un bureau et un salon profond comme un hall. Par où commencer ? Pas par le grenier. Une punaise s’éloigne rarement de son repas ; elle se tient d’abord dans le lit ou à quelques pas. L’enquête part donc du dormeur, pas du bâtiment.',
          'Procédez par cercles. **Premier cercle : matelas, sommier, tête de lit.** Deuxième cercle : chevets, plinthes, prises, rideaux. Troisième cercle : le reste de la chambre. Si le premier est vide, passez au second ; si le second est vide aussi, changez de chambre sans explorer les placards. Écrivez l’heure et le résultat sur un papier collé à la porte. Vous saurez ainsi, trois jours plus tard, ce qui a déjà été vu.',
          'Des coupelles pièges placées sous les pieds du lit peuvent compléter l’observation. Elles ne guérissent rien, mais une capture tranche le débat. Une [tache noire sur le drap](/blog/taches-noires-draps-punaises-de-lit), photographiée le matin même de sa découverte, apporte un indice du même ordre. Quand le doute dure sans la moindre trace, la détection canine, proposée sur devis, permet de vérifier plusieurs pièces sans tout démonter. Évitez en revanche de vider chaque armoire « pour être sûr ». Vous mélangeriez le linge sain et le linge exposé, et vous nous priveriez des indices restés en place. Le traitement des punaises de lit dans une maison se joue à moitié pendant cette recherche. Notre article [comment savoir si on en a](/blog/comment-savoir-si-on-a-des-punaises-de-lit) détaille ces vérifications.',
        ],
      },
      {
        t: 'Faire chambre à part : l’arrangement qui complique tout',
        paras: [
          'L’un ronfle, l’autre lit tard. Dans une maison spacieuse, la solution est toute trouvée : on s’installe dans la chambre du fond. L’arrangement devient permanent sans que l’on y pense. Le jour où des boutons apparaissent, chacun regarde son propre lit et personne ne compare.',
          'Or les affaires, elles, circulent. Le plaid passe d’une chambre à l’autre, le chat aussi, et l’on se retrouve le dimanche matin dans le même lit avec le journal. **Considérez vos deux chambres comme une seule** au moment du contrôle : mêmes gestes, même jour, même lampe. Si une seule présente des traces, l’autre reste une chambre à surveiller et non une chambre refuge.',
          'Le pire réflexe serait que la personne piquée rejoigne l’autre « le temps que ça passe ». L’insecte affamé part à la recherche d’un hôte et colonise le couloir. Gardez vos habitudes, même celles qui font sourire vos amis. Au téléphone, mentionnez les deux couchages sans détour : nous ne posons cette question que pour établir un devis juste. Traiter une chambre conjugale vide et oublier celle où quelqu’un dort chaque nuit serait un bien mauvais calcul pour tout le monde. Après l’intervention, reprenez vos places respectives et surveillez les deux literies avec la même régularité, un dimanche sur deux. Des draps de couleur différente pour chaque chambre évitent aussi les échanges au moment du repassage.',
        ],
      },
      {
        t: 'Deux foyers s’installent ensemble : quel lit garder ?',
        paras: [
          'Montfermeil comptait 981 deux-pièces occupés en 2012 et 1 485 en 2023. Prenons un couple qui y emménage : deux canapés, deux matelas, trois tables de nuit pour une seule chambre. On choisit au feeling, on stocke le surplus chez les parents, on revend le reste. Le tri est affectif ; il gagnerait à être un peu policier.',
          'Pour chaque pièce rembourrée, demandez son parcours. Achetée neuve ou reprise d’une colocation ? Entreposée où, et combien de temps ? **Gardez le meuble dont l’histoire est connue**, pas forcément le plus beau. Un sommier à lattes nues se surveille mieux qu’un sommier recouvert. À confort égal, la simplicité l’emporte.',
          'Rassemblez ensuite tous les textiles avant de les mélanger dans la même armoire : une tournée à 60 °C pour les draps des deux adresses, et l’on repart de zéro. Si l’un de vous a déjà vécu une infestation, c’est le moment de le dire, sans attendre que l’autre découvre une vieille attestation au fond d’un dossier. L’information n’a rien de honteux. Si l’un des deux logements est encore occupé, faites réaliser le traitement des punaises de lit avant le regroupement, et non après : un seul couchage à voir, au lieu d’un appartement entier rempli de cartons. Elle permet simplement d’inspecter deux fois le même meuble. Enfin, prévenez les parents qui hébergent le canapé de trop : leur garage ne doit pas devenir votre réserve de punaises.',
        ],
      },
      {
        t: 'Tentes, duvets, sacs à dos : le placard des vacances',
        paras: [
          'La forêt est à deux pas, l’arboretum sert de terrain d’aventure, et les enfants rêvent de dormir dehors. Rassurez-vous : une nuit sous les arbres n’expose pas à la punaise de lit, qui vit à l’intérieur, près de dormeurs réguliers. Le risque se situe plutôt dans le dortoir du refuge, le gîte du groupe ou la malle où l’on empile les duvets.',
          'Un sac de couchage cumule les replis, les cordons et les doublures. Au retour, **retournez-le entièrement à la lumière**, fermeture ouverte jusqu’en bas. S’il supporte 60 °C, lavez-le ; sinon, 72 heures au moins dans un congélateur à −20 °C, bien enveloppé, s’il y entre. Pour un groupe, scouts ou club, demandez qui lave le matériel commun et à quelle fréquence : la question surprend, puis elle finit au règlement. Les matelas de mousse et les oreillers de voyage suivent la même route. Une toile de tente s’étend et se secoue dehors, puis se range sèche.',
          'Stockez cet équipement dans des bacs fermés, au garage ou à la cave, plutôt que sous un lit. Collez une étiquette avec le dernier usage : « camp de juillet, lavé ». L’année suivante, celui qui empruntera le duvet saura à quoi s’en tenir. Et si l’enfant rentre d’un séjour avec des boutons, gardez son sac clos dans la salle de bains jusqu’au tri. Quelques minutes suffisent, avant la douche et le récit des veillées, qui sera de toute façon plus long.',
        ],
      },
      {
        t: 'Aide à domicile, infirmière, garde d’enfants : quand on travaille chez les autres',
        paras: [
          'Certains métiers se passent dans la chambre des gens. On y refait un lit, on y pose une veste, on s’assied au bord du matelas pour mettre un bas de contention. Ces professionnels découvrent des punaises avant les familles, et s’inquiètent à juste titre d’en rapporter chez eux.',
          'Quelques gestes limitent l’exposition. Un sac de travail lisse, qui se suspend à une poignée plutôt que de se poser au sol. Une tenue qui se change au retour et part directement à la machine. **Une chaise en bois ou en plastique** pour s’asseoir, jamais le lit ni le fauteuil. Inutile de porter une combinaison : une visite d’une heure n’a rien d’une nuit sur place.',
          'Si vous voyez un insecte, dites-le à la personne avec tact, puis à votre responsable ou à la famille. Notez ce que vous avez observé et où, sans interpréter. Votre signalement peut éviter des mois d’inconfort à quelqu’un qui ne sent plus les piqûres. Et chez vous, un traitement des punaises de lit ne se fait pas « au cas où » : on inspecte le lit une fois par semaine pendant un mois, on lave la tenue à 60 °C, et l’on n’intervient que devant une trace réelle. Employeurs, glissez cette marche à suivre dans le livret d’accueil : un salarié qui sait à qui parler n’attend pas d’être piqué pour le faire.',
        ],
      },
      {
        t: 'Gel, canicule, maison fermée : la météo ne fera pas le travail',
        paras: [
          'Chaque hiver, on entend qu’il suffit d’ouvrir les fenêtres pendant une nuit de gel. Chaque été, que les combles surchauffés vont « cuire » la colonie. L’idée séduit, car elle ne coûte rien. Elle échoue parce que le bois, la laine de verre et la mousse protègent l’insecte bien mieux qu’ils ne nous protègent.',
          'Le froid efficace doit être **intense, durable et complet**. Un congélateur y parvient sur un petit objet, à −20 °C pendant 72 heures au moins. Une chambre ouverte aux quatre vents, jamais : le cœur d’un matelas reste tiède pendant que vos tuyaux gèlent. La neige carbonique, elle, sort à environ −78 °C et s’applique au contact, couture après couture. Rien à voir avec un courant d’air. Notre article sur la [cryogénie](/blog/cryogenie-punaises-de-lit) montre comment ce froid s’emploie sur une literie.',
          'Quant aux longues absences, elles trompent aussi. Couper le chauffage et partir un mois ralentit le développement des larves, sans venir à bout des adultes, capables de jeûner plusieurs mois. À votre retour, tout reprend. Si vous devez vous absenter après avoir vu une trace, ne changez pas la date du traitement pour autant ; organisez l’accès avec un proche. Le calendrier de l’insecte est plus têtu que celui des saisons. Une seule habitude saisonnière mérite d’être conservée : au printemps, quand on change de couette, prendre cinq minutes pour inspecter le sommier nu, puis recommencer à l’automne au moment de ressortir la plus chaude.',
        ],
      },
      {
        t: 'Dans un immeuble rénové : signaler tôt, à la bonne personne',
        paras: [
          'Aux Bosquets, la rénovation urbaine a redessiné les façades et les halls. Un logement refait donne envie de croire que les ennuis appartiennent à l’ancien bâtiment. Mais une punaise ne lit pas les panneaux de chantier : elle entre avec un occupant, un canapé, un ami de passage, exactement comme ailleurs.',
          'Gardez à portée de main trois coordonnées : le gardien ou l’accueil, le service technique du bailleur, le numéro national 0806 706 806. En cas de découverte, **écrivez avant d’appeler**, en joignant une photo, la date et la pièce concernée. L’appel sert ensuite à fixer un rendez-vous, pas à raconter. Le locataire n’a pas à avancer les frais d’un traitement des punaises de lit sans avoir saisi son propriétaire.',
          'Dans l’attente, rendez service à votre palier. Ne laissez aucun meuble dans le local commun, ne vaporisez rien sous la porte, prévenez simplement les deux logements qui touchent votre chambre. Si l’un des occupants parle peu français, une image de l’insecte et une date écrite en gros suffisent. La solidarité d’un étage tient parfois à une feuille bien faite, scotchée à hauteur des yeux. Une fois la visite passée, laissez un second mot pour dire que c’est fait et rappeler la date du retour du technicien. On oublie toujours d’annoncer les bonnes nouvelles ; or c’est elles qui donnent envie au voisin suivant de parler tôt.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Montfermeil : un traitement raconté du premier au dernier jour',
    intro: 'Scénario inventé pour l’exemple : une maison de cinq pièces aux Coudreaux, parents dans deux chambres différentes, une adolescente, un duvet revenu de camp.',
    etapes: [
      { t: 'L’enquête', x: 'La famille inspecte trois lits en une soirée. Des points noirs apparaissent dans la chambre de l’adolescente ; un insecte est photographié sous une latte.' },
      { t: 'Le conseil', x: 'Au 07 68 07 72 19, nous confirmons, puis demandons ce qu’il en est des deux autres lits. Personne ne change de chambre à partir de ce soir-là.' },
      { t: 'L’accord', x: 'Un devis gratuit précise les pièces contrôlées, les pièces traitées et les deux dates. Rien n’est facturé pour une simple question.' },
      { t: 'L’intervention', x: 'Le duvet est isolé, la literie traitée à la neige carbonique, la pente de toit et les plinthes à la vapeur. Les autres chambres sont vérifiées.' },
      { t: 'La vérification', x: 'Dix à quinze jours après, retour du technicien pour viser les larves écloses. Il inspecte aussi les coupelles placées sous les pieds du lit.' },
      { t: 'La tranquillité', x: 'La famille range l’attestation et garde un œil sur les draps. Durant un an, la garantie couvre un retour de l’insecte dans une pièce traitée.' },
    ],
  },
  choisir: {
    titre: 'Entreprise anti-punaises de lit à Montfermeil : ce qu’un bon devis doit contenir',
    intro: 'Un devis se lit comme une recette : si un ingrédient manque, le résultat sera décevant. Prenez un stylo et cochez ces six lignes.',
    criteres: [
      { t: 'La liste des pièces', x: 'Contrôlées d’un côté, traitées de l’autre. Dans une grande maison, cette distinction évite de payer pour des chambres saines.' },
      { t: 'Le prix total', x: 'Pour un studio ou un T1, nous partons de **290 € TTC**. Pour un pavillon, le devis est gratuit et vous parvient avant toute visite.' },
      { t: 'Les deux dates', x: 'Un seul passage laisserait vivre les œufs non éclos. Nos deux passages sont compris, séparés de dix à quinze jours.' },
      { t: 'Les moyens employés', x: 'Froid, vapeur, produit : le document doit nommer la méthode. Une société de désinsectisation sérieuse explique aussi ce qu’elle n’utilisera pas.' },
      { t: 'La qualification', x: 'Le numéro ou la copie du **Certibiocide** figure au dossier sur demande. L’exterminateur qui se présente chez vous doit pouvoir le montrer.' },
      { t: 'La garantie', x: 'Un an sur les pièces traitées, écrit noir sur blanc, avec une attestation à la clé. Sans date ni signature, ce ne sont que des mots.' },
    ],
  },
  faq: [
    { q: 'Mon conjoint et moi dormons dans deux chambres : faut-il traiter les deux ?', a: 'Les deux doivent être inspectées ; seules celles qui présentent des traces sont traitées. Continuez à dormir chacun dans votre lit jusqu’à la visite, car un regroupement déplacerait l’insecte. Signalez-nous les couchages occasionnels, sieste au salon comprise. Le devis distinguera les pièces à contrôler de celles à traiter. Le traitement des punaises de lit n’en sera que plus précis.' },
    { q: 'Peut-on attraper des punaises de lit en camping à Montfermeil ou en forêt ?', a: 'Non, une nuit en plein air n’est pas une situation à risque pour cet insecte, qui vit près des lits, à l’intérieur. Méfiez-vous davantage d’un dortoir, d’un refuge ou d’un duvet prêté. Au retour, retournez les sacs de couchage, lavez-les à 60 °C si possible et rangez-les dans un bac fermé.' },
    { q: 'Une vague de froid suffit-elle à éliminer les punaises d’un grenier ?', a: 'Non. L’isolation, les cartons et la literie amortissent les variations de température, et l’insecte supporte un froid passager. Seul un froid profond et maîtrisé agit : un congélateur à −20 °C pendant 72 heures au moins pour les petits objets, la neige carbonique appliquée au contact pour les matelas et les fentes accessibles.' },
    { q: 'Comment savoir quelle chambre de la maison est touchée en premier ?', a: 'Retracez la chronologie : qui a été piqué d’abord, qui a voyagé, quel meuble est entré récemment. Inspectez ensuite les lits dans cet ordre, à la lampe. La chambre qui réunit insectes, mues et taches est probablement le foyer principal. Une seule tache isolée ailleurs indique plutôt une extension récente ou un passage.' },
    { q: 'Je suis aide à domicile : dois-je refuser d’aller chez une personne infestée ?', a: 'Parlez-en d’abord à votre employeur, qui doit organiser votre protection et prévenir la famille. En attendant, suspendez votre sac, ne vous asseyez pas sur la literie et lavez votre tenue à 60 °C après la visite. Le risque d’une présence courte reste limité, surtout si un traitement est programmé.' },
    { q: 'Quel délai entre une urgence signalée et le second passage ?', a: 'Le second passage a lieu dix à quinze jours après le premier, délai qui permet aux œufs restants d’éclore. La première date se fixe selon vos disponibilités, soirs et week-ends compris, sans majoration. Envoyez une photo dès la découverte : l’identification et le devis peuvent avancer pendant que vous préparez la literie.' },
  ],
}
export default plus
