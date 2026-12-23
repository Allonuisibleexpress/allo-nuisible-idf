import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94071',
  signes: {
    titre: 'Punaises de lit à Sucy-en-Brie : six images pour lever le doute, pièce par pièce',
    intro: 'Dans une grande maison, l’indice se trouve rarement là où l’on se gratte le plus. Ces six repères valent pour la chambre principale comme pour celle qui ne sert qu’en août.',
    items: [
      'Vue de dessus, la punaise adulte évoque un minuscule bouclier strié. Dans un pavillon du **Grand Val**, cherchez-la au dos d’un tableau accroché au-dessus du lit.',
      'Une jeune larve paraît translucide, avec un point rouge au milieu si elle vient de se nourrir. Les plis d’un cache-sommier en tissu la dissimulent parfaitement.',
      'Groupés ou isolés, les œufs brillent sous une lampe rasante. Vérifiez la tranche des livres posés sur le chevet et le velours d’une vieille tête de lit.',
      'De petites coulures brunes sur un mur clair, à hauteur d’oreiller. À la **Cité Verte**, regardez aussi autour du tuyau de chauffage qui monte vers l’étage.',
      'Une peau marquée le matin, calme le soir, puis marquée de nouveau. Ce va-et-vient oriente vers un insecte nocturne et mérite une inspection le jour suivant.',
      'Toute la famille d’insectes au même endroit, avec les peaux abandonnées à chaque mue. Le foyer peut tenir dans un espace pas plus large qu’une boîte d’allumettes.',
    ],
  },
  chiffres: {
    titre: 'Sucy-en-Brie face aux punaises de lit : ce que révèle la taille des logements',
    intro: 'Une moitié de maisons, une petite moitié d’appartements. Ajoutez-y une occupation stable et un parc presque sans logement vide, et vous obtenez un terrain très particulier pour l’inspection.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '4 272, soit 37,5 %', x: 'La catégorie la plus répandue. Une visite sérieuse y passe par quatre chambres, un palier, un bureau et un canapé.' },
      { i: 'Maisons', v: '5 918, soit 51,2 %', x: 'Sans voisin derrière la cloison, l’origine se cherche dans la famille : un voyage, un invité, un meuble rentré récemment.' },
      { i: 'Appartements', v: '5 538, soit 47,9 %', x: 'L’autre moitié de la ville raisonne par palier, par colonne et par gestionnaire.' },
      { i: 'Logements vacants', v: '73, contre 448 en 2012', x: 'Un appartement libéré est aussitôt repris. Il reste peu de jours pour l’inspecter à vide, il faut donc les réserver.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '4 215, soit 37,4 %', x: 'La tranche dominante. Doublages, coffrages et sols textiles y créent des recoins peu visibles.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '20,1 ans', x: 'Le temps d’une enfance entière : les chambres des aînés sont restées meublées après leur départ.' },
      { i: 'Couples sans enfant à la maison', v: '2 735 ménages, soit 24,0 %', x: 'Deux personnes, une chambre occupée, et plusieurs autres que personne n’ouvre la semaine.' },
      { i: 'Logements d’une ou deux pièces', v: '558 et 1 382', x: 'Ils n’étaient que 361 et 819 en 2012. Leur progression attire de jeunes locataires aux déménagements plus rapprochés.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 80 chambres', x: 'Il accueille les proches lors des fêtes de famille, avec des bagages qui passent ensuite par la maison.' },
    ],
    note: 'Lecture faite sur le recensement de 2023, comparé à 2012, et sur les hôtels ouverts au 1er janvier 2026. Aucune de ces lignes ne mesure la présence de l’insecte.',
  },
  logements: {
    titre: 'De la tour au pavillon : traiter les punaises de lit à Sucy-en-Brie selon le bâti',
    intro: 'La moitié de la ville habite une maison, l’autre un appartement. Le tableau suit cette ligne de partage et ajoute quelques cas à part.',
    lignes: [
      { l: 'Pavillon familial du Grand Val', risque: 'Chambre d’origine, palier, canapé du soir', methode: '**Cryogénie** sur les lits, vapeur sur l’escalier et les plinthes', preparer: 'Noter l’ordre d’apparition des piqûres' },
      { l: 'Maison des Bruyères, enfants partis', risque: 'Lits anciens, armoires fermées, tapis', methode: 'Contrôle de chaque chambre, traitement des seules pièces touchées', preparer: 'Ouvrir les volets et découvrir les lits' },
      { l: 'Appartement de la Fosse Rouge', risque: 'Chambres, coffrage des tuyaux, mur mitoyen', methode: 'Protocole **mixte** et constat pour le bailleur', preparer: 'Relever le nom du bailleur sur la quittance' },
      { l: 'Appartement d’une tour de la Cité Verte', risque: 'Colonnes montantes, plinthes, literie', methode: 'Froid, vapeur, barrière en fente si besoin', preparer: 'Parler aux voisins du dessus et du dessous' },
      { l: 'Maison ancienne du bourg découpée en lots', risque: 'Escalier de bois, plancher partagé, placards', methode: '**Vapeur sèche** marche par marche', preparer: 'Avertir les autres occupants et le syndic' },
      { l: 'Deux-pièces du centre gare', risque: 'Lit, coffre, canapé convertible', methode: 'Neige carbonique, contrôle des prises', preparer: 'Rassembler les sacs de linge dans la salle de bains' },
    ],
    fin: 'Le nombre de pièces réellement touchées pèse plus lourd que la surface affichée sur l’acte de vente. C’est ce que nous cherchons à établir avec vos photos, avant d’appliquer nos [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Sucy-en-Brie : garder sa maison ou son appartement à l’abri des punaises de lit',
    intro: 'Une chambre fermée depuis dix ans, un duvet de colonie, une bibliothèque de famille, un appartement repris en trois jours. Ces petites histoires domestiques ne figurent dans aucun manuel, et c’est là que tout commence.',
    blocs: [
      {
        t: 'Un logement repris en trois jours : trouver le temps de regarder',
        paras: [
          'Avec 73 logements vacants recensés sur 11 556, Sucy-en-Brie ne laisse guère d’appartements dormir. Le locataire sortant rend les clés le vendredi, le suivant arrive le lundi. Entre les deux, personne n’a intérêt à ralentir. Négociez malgré tout **une demi-heure seul dans les lieux**, sans agent pressé ni déménageur qui klaxonne, et munissez-vous d’une lampe et d’un tournevis.',
          'Ouvrez d’abord la chambre où se trouvait le lit : les marques de pieds sur le sol vous disent où il était. Regardez le mur à cette hauteur, la plinthe, la prise, puis le dessous de l’appui de fenêtre. Continuez par l’emplacement du canapé. Un point noir isolé peut être n’importe quoi. Une rangée de points au même niveau appelle une photo et une ligne sur l’état des lieux.',
          'Si le précédent occupant est encore là, posez-lui la question avec tact. Les gens répondent plus franchement qu’on ne l’imagine quand on leur demande s’ils ont dû « faire traiter ». Une réponse positive ne doit pas faire fuir : demandez la date, l’attestation, les pièces concernées. Vous n’avez rien vu et vous dormez tranquille ? Gardez l’habitude d’un contrôle hebdomadaire pendant le premier mois, le temps qu’un œuf oublié se manifeste.',
        ],
      },
      {
        t: 'La chambre des enfants devenus grands',
        paras: [
          'Dans 2 735 foyers sucyciens, un couple vit sans enfant à la maison. Certains gardent les chambres telles quelles, avec le lit, les affiches, le tapis. Elles ressortent de leur sommeil à Noël ou pendant une séparation. Entre deux visites, la poussière s’installe et le regard se détourne. Si une punaise est arrivée avec un sac d’étudiant, elle a pu rejoindre la pièce d’à côté, où l’on dort chaque nuit.',
          'Réservez une heure au changement de saison. Retirez le drap, dressez le matelas, éclairez les quatre angles et l’envers du sommier. Une chambre inoccupée se **photographie très bien** : conservez l’image du matelas propre avec sa date, vous aurez une référence à comparer. Profitez-en pour alléger. Un lit sur pieds, un sol dégagé, une housse blanche, et le contrôle suivant ne prendra que quelques minutes.',
          'Quand l’enfant revient s’installer après une rupture ou un changement de travail, il rapporte un logement entier : couette, canapé, cartons de vêtements. Entreposez l’ensemble au garage le temps d’un tri, puis faites entrer un objet à la fois. L’hospitalité n’y perd rien. Vous éviterez que la maison familiale hérite de l’infestation d’un studio, et le traitement des punaises de lit restera, s’il est nécessaire, limité à quelques meubles.',
        ],
      },
      {
        t: 'Duvets, colonies, week-ends en forêt : le sac que l’on ne défait jamais',
        paras: [
          'Le bois Notre-Dame n’abrite aucune punaise de lit, un dortoir de vacances peut en abriter une. Le sac de couchage est son passager idéal : épais, rarement lavé, roulé serré, puis rangé sous un lit jusqu’à l’été suivant. On accuse après coup la forêt, le bivouac, la tente. Il faut plutôt demander à l’enfant s’il a dormi sur un matelas partagé.',
          'Dès le retour, déroulez le duvet sur un drap clair, dans la baignoire ou sur le balcon. Examinez la glissière et la capuche, deux zones épaisses où un insecte s’agrippe. Lavez-le à 60 °C si l’étiquette le permet. Sinon, tassez-le dans un sac hermétique et placez-le au congélateur à −20 °C **pendant 72 heures au moins**. Le sac à dos, lui, se vide poche par poche, avec l’embout fin de l’aspirateur dans les coutures.',
          'Pour les encadrants comme pour les parents, un signalement rapide change tout. Une photo envoyée au groupe le lendemain du retour permet à dix familles de vérifier leurs bagages avant de les monter. Dans une [structure qui héberge des jeunes](/blog/cryogenie-punaises-de-lit-foyer-enfants), le traitement par le froid laisse les lits utilisables sans attendre l’évaporation d’un produit.',
        ],
      },
      {
        t: 'Résidences de l’après 1971 : ce que cachent les coffrages',
        paras: [
          'Le recensement attribue 4 215 logements à la période 1971-1990. Les constructeurs aimaient alors les parois légères, les tuyaux dissimulés, les moquettes collées jusqu’au bas des murs. Pour l’occupant, tout semble lisse. Pour une punaise, un panneau de coffrage vissé tous les mètres est une façade avec des entrées. Tapotez : si cela sonne creux près du lit, signalez-le au technicien.',
          'La moquette mérite un geste précis. Soulevez-en un coin derrière une porte et regardez la bande de fixation, ces petites pointes de bois ou de métal qui la tiennent. Peaux vides et grains blancs s’y accumulent à l’abri de l’aspirateur. N’arrachez pas pour autant. Lors d’un traitement des punaises de lit, la vapeur sèche traverse la trame le long du mur, et un sol encore en place empêche la colonie de changer de pièce.',
          'En copropriété, le vrai temps perdu se compte en courriers. Envoyez au syndic un message court avec trois informations : votre lot, le mur concerné, la date du rendez-vous. Demandez-lui de relayer la question aux occupants mitoyens, qui sont parfois des locataires dont vous ignorez le nom. Leur propriétaire, prévenu à temps, peut faire contrôler dans la même semaine et éviter un ping-pong entre deux appartements.',
        ],
      },
      {
        t: 'Bibliothèque, cadres, piano : protéger ce qui ne passe pas en machine',
        paras: [
          'Vingt ans dans la même maison laissent des étagères pleines. À l’idée d’un traitement des punaises de lit, on s’inquiète pour les albums, les partitions, le portrait du grand-père. Rassurez-vous sur un point : l’insecte s’éloigne rarement de son dormeur. Une bibliothèque de salon ne se traite pas par principe. Celle qui se dresse **à la tête du lit**, en revanche, fait partie du périmètre.',
          'Sortez les livres par petites piles, ouvrez-les à plat, soufflez dans le creux du dos. Les ouvrages ordinaires supportent le congélateur, bien emballés, puis un retour lent à température ambiante avant l’ouverture du sac. Pour une reliure de valeur, un tableau ou un instrument, demandez l’avis du technicien. Il préférera une inspection visuelle, quitte à isoler l’objet dans une housse fermée jusqu’au second passage.',
          'Le mobilier de famille suscite les mêmes craintes. Un chevet verni, un lit de noyer, un prie-Dieu capitonné ne réclament ni ponçage ni bain de produit. La neige carbonique se dépose à sec et disparaît sans laisser d’eau. Quant aux remèdes de cuisine que l’on répand au pied des meubles, poudres ou huiles parfumées, ils tachent plus qu’ils ne tuent. Le cas de la [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit) mérite à lui seul une lecture.',
        ],
      },
      {
        t: 'À la Fosse Rouge, le bailleur commande : votre part du travail',
        paras: [
          'Quand un organisme prend l’intervention à sa charge, le locataire croit parfois n’avoir plus rien à faire. C’est l’inverse. Vous êtes le seul à savoir où l’on dort vraiment, depuis quand l’on se gratte et quel meuble est arrivé au printemps. Écrivez-le sur une feuille et collez-la à l’intérieur de la porte d’entrée : le technicien la lira avant de poser sa mallette.',
          'Demandez au gestionnaire trois dates : la visite, le retour, la remise de l’attestation. Si l’appartement voisin doit être ouvert, proposez de prévenir vous-même l’occupant, un visage connu passe mieux qu’une lettre à en-tête. Le jour dit, libérez les abords des lits et gardez votre téléphone allumé. Les animaux attendent dans une pièce indemne.',
          'Un délai qui s’allonge vous inquiète ? Relancez avec **une photo nouvelle** plutôt qu’avec le même message. Une situation qui évolue justifie une urgence, surtout si un nourrisson ou un malade dort dans la chambre. Continuez les lessives, laissez les lits à leur place, refusez les bombes prêtées par un cousin. Le mode d’emploi complet, courrier compris, se trouve dans notre article sur les [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Un mariage, 80 chambres d’hôtel et la maison pleine',
        paras: [
          'Un anniversaire rond, un baptême, et voilà la famille répartie entre l’unique hôtel de la ville, le canapé du salon et la chambre d’amis. Les bagages suivent leurs propriétaires d’une adresse à l’autre. Convenez d’un vestiaire : une pièce sans lit où l’on dépose manteaux et valises. Personne n’y voit une précaution sanitaire, tout le monde y voit une bonne organisation.',
          'Le surlendemain, défaites tous les couchages d’un coup et lavez à 60 °C. Regardez le dessous des matelas d’appoint avant de les dégonfler. Si l’un des invités vous appelle la semaine suivante, notez dans quelle chambre il a dormi, puis inspectez celle-ci en premier. Nos conseils sur les [punaises à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) valent aussi pour lui. Une [détection canine](/blog/detection-canine-punaises-de-lit), possible sur devis, aide à départager plusieurs chambres quand l’œil ne trouve rien.',
          'Et si la punaise vient de l’hôtel ? Signalez-le poliment à la réception, avec le numéro de chambre et une image, sans attendre d’avoir des preuves irréfutables. L’établissement pourra fermer la chambre et regarder les voisines. De votre côté, demandez aux autres invités logés au même étage de contrôler leur valise. Une fête réunit parfois quatre générations et dix adresses : trois messages envoyés le lundi évitent plusieurs traitements des semaines plus tard.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans une maison de Sucy-en-Brie : le fil des six étapes',
    intro: 'Exemple type : un couple de retraités du Grand Val, une fille revenue vivre à la maison avec ses meubles, deux chambres suspectes sur quatre.',
    etapes: [
      { t: 'Un point brun sur la taie', x: 'La fille le montre à ses parents, puis nous l’envoie. Nous demandons si ses meubles ont changé de pièce depuis son arrivée.' },
      { t: 'Une estimation écrite', x: 'Quatre chambres, un canapé, un palier : le devis distingue ce qui sera traité de ce qui sera seulement contrôlé.' },
      { t: 'Une préparation à trois', x: 'Le père vide les chevets, la mère s’occupe du linge à 60 °C, la fille range ses cartons en un seul tas, sans les rouvrir.' },
      { t: 'La journée de traitement', x: 'Chaque pièce est examinée avant le premier geste. Le froid passe sur les literies, la vapeur le long des plinthes et de l’escalier.' },
      { t: 'La visite de rappel', x: 'Entre 10 et 15 jours plus tard, le technicien vérifie que les larves nées depuis ne trouvent plus d’abri, et retraite les points sensibles.' },
      { t: 'Une saison, puis quatre', x: 'Contrôle mensuel des quatre lits, cartons déballés un à un. La garantie court douze mois sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Quel spécialiste des punaises de lit appeler à Sucy-en-Brie ? Vos six vérifications',
    intro: 'Un propriétaire compare des devis, un locataire défend son dossier. Ces critères servent aux deux et s’appliquent à toute société de désinsectisation, à commencer par la nôtre.',
    criteres: [
      { t: 'Le périmètre est décrit', x: 'Le devis d’une grande maison doit nommer les pièces. « Traitement du logement » ne suffit pas à savoir ce qui sera fait.' },
      { t: 'Le premier prix est affiché', x: '**290 € TTC** : c’est notre point de départ pour un studio ou un T1. Tout autre logement fait l’objet d’un devis gratuit, reçu avant la visite.' },
      { t: 'La seconde date existe déjà', x: 'Un exterminateur organisé la fixe d’avance, 10 à 15 jours après la première. Elle est comprise dans notre prix.' },
      { t: 'Le geste respecte le mobilier', x: 'Mobilier ancien, literie récente, tapis de laine : demandez ce qui sera utilisé sur un lit ancien ou un fauteuil. Le froid et la vapeur évitent d’y déposer un produit.' },
      { t: 'La qualification est vérifiable', x: 'Le Certibiocide se demande au moment de la prise de rendez-vous, puis se contrôle sur place, sans gêne.' },
      { t: 'L’après est prévu', x: 'Une garantie écrite d’un an et une attestation à votre nom : de quoi répondre à un syndic, à un acheteur ou à un bailleur.' },
    ],
  },
  faq: [
    { q: 'Faut-il traiter toute une grande maison de Sucy-en-Brie si une seule chambre est touchée ?', a: 'Non. On contrôle toutes les pièces où l’on dort, puis on traite celles qui portent des traces et leurs abords immédiats. C’est l’inspection qui doit couvrir la maison entière. Un traitement des punaises de lit limité à une chambre reste possible lorsqu’il est décidé tôt et que les dormeurs n’ont pas changé de lit entre-temps.' },
    { q: 'Les punaises de lit peuvent-elles abîmer des livres ou des tableaux ?', a: 'Elles ne les mangent pas, puisqu’elles se nourrissent uniquement de sang. Elles peuvent en revanche y laisser des taches sombres, dans la tranche d’un livre ou derrière un cadre proche du lit. Dépoussiérez, photographiez et isolez l’objet dans un sac fermé. Si la reliure ou la toile a de la valeur, attendez l’avis du technicien.' },
    { q: 'Comment désinfecter un sac de couchage après une colonie ?', a: 'Lavez-le à 60 °C si l’étiquette l’autorise, puis séchez-le à fond. Un modèle en duvet ou en synthétique fragile se place dans un sac hermétique au congélateur, à −20 °C, pendant 72 heures au moins. Contrôlez la glissière et la capuche avant de le ranger, et conservez-le dans une caisse fermée plutôt que sous un lit.' },
    { q: 'Une moquette infestée doit-elle être arrachée ?', a: 'Non, pas avant le traitement. L’arracher disperse les insectes dans les autres pièces et sur les personnes qui la transportent. Le technicien passe la vapeur le long des murs, où la colonie se concentre, et vérifie les bandes de fixation. Si vous souhaitiez de toute façon changer de sol, attendez la fin du second passage.' },
    { q: 'Mon enfant adulte revient vivre à la maison : que vérifier en premier ?', a: 'Son matelas, son sommier et son canapé, dans cet ordre, avant qu’ils ne franchissent la porte des chambres. Demandez-lui aussi s’il a eu des piqûres dans son ancien logement. Le linge passe à 60 °C, les cartons restent dans une pièce sans couchage. En cas de doute, une photo de la couture suffit pour un premier avis.' },
    { q: 'Peut-on faire contrôler plusieurs chambres sans lancer un traitement ?', a: 'Oui, commencez par nous adresser une photo de chaque lit, nous vous dirons si quelque chose mérite d’être approfondi. Une détection canine peut ensuite être proposée sur devis. Elle a du sens dans une maison aux chambres peu occupées ou avant une vente. Si aucune trace n’est trouvée, vous évitez une dépense inutile.' },
  ],
}
export default plus
