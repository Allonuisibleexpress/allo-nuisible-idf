import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93046',
  signes: {
    titre: 'Punaises de lit à Livry-Gargan : lire les six photos comme un carnet de terrain',
    intro: 'Dans une ville de jardins, on accuse vite le dehors : moustique, araignée, puce du chat. Ces six images servent à trancher. Regardez-les une première fois, puis refaites le tour de votre chambre.',
    items: [
      'L’adulte a six pattes, pas d’ailes, un corps rayé en travers et mesure 5 à 7 mm. Il ne vole pas et ne saute pas : ce qui décolle de la table de nuit est autre chose.',
      'De 1,5 à 4,5 mm selon l’âge, elles muent cinq fois. Leurs peaux abandonnées s’accumulent sous la **galette du sommier**, comme de fines écailles blondes.',
      'Pondus un à un, puis regroupés au fil des nuits. En pavillon, regardez la rainure de la tête de lit en bois et l’envers de la table de chevet.',
      'La marque s’enfonce dans le tissu au lieu de rester en surface : c’est du sang digéré. Vérifiez l’ourlet du drap-housse avant de le mettre au lavage.',
      'Une piqûre de jardin arrive le soir, dehors, sur une peau nue. Celles-ci se découvrent le matin, en suite de deux ou trois, là où le pyjama s’arrête.',
      'Un foyer se reconnaît à son mélange : adultes, jeunes, œufs, déchets. Dans une **chambre d’amis**, il peut grossir sans témoin, puis un cousin en visite le réveille.',
    ],
  },
  chiffres: {
    titre: 'Livry-Gargan : dix repères sur les logements avant de chercher des punaises de lit',
    intro: 'La commune change : moins de propriétaires qu’hier, davantage de familles avec enfants, des arrivées régulières. Ces évolutions se lisent dans les tableaux de l’Insee et se retrouvent dans nos questions au téléphone.',
    lignes: [
      { i: 'Maisons', v: '7 569, soit 36,8 % des logements', x: 'Plus d’un logement sur trois. La colonie n’y passe pas par le voisin, elle vient avec quelqu’un ou avec quelque chose.' },
      { i: 'Appartements', v: '12 870, contre 10 822 en 2012', x: 'Le collectif progresse. Dans une résidence neuve, tout le monde emménage à la même saison, meubles compris.' },
      { i: 'Propriétaires', v: '52,5 % des ménages, 60,4 % en 2012', x: 'Un sur deux décide seul de l’intervention et de sa date. Rien n’oblige à attendre un accord.' },
      { i: 'Locataires', v: '8 483 ménages, installés depuis 7,9 ans en moyenne', x: 'Ils bougent davantage que les propriétaires, présents depuis 18,0 ans en moyenne. Chaque déménagement mérite un contrôle.' },
      { i: 'Arrivés depuis 2 à 4 ans', v: '4 282 ménages, soit 22,7 %', x: 'Assez récents pour se souvenir d’où vient chaque meuble : une information précieuse pour remonter à la source.' },
      { i: 'Cinq pièces ou plus', v: '3 861, soit 20,5 %', x: 'Un logement sur cinq offre de grandes surfaces. On y gagne à délimiter la zone atteinte plutôt qu’à tout traiter.' },
      { i: 'Enfants de moins de 15 ans', v: '10 403, soit 22,0 % des habitants', x: 'Soirées pyjama, sorties, cousins : leurs sacs de couchage voyagent plus que ceux des adultes.' },
      { i: 'Couples avec enfants', v: '6 036 ménages', x: 'La recherche se cale sur les horaires de l’école, et les chambres se préparent un soir de semaine.' },
      { i: 'Bâti d’avant 1946', v: '675 logements d’avant 1919, 1 795 de 1919 à 1945', x: 'Boiseries, lambris, planchers à lames étroites : des abris pour l’insecte, un terrain pour la vapeur.' },
      { i: 'Hôtellerie', v: '1 hôtel non classé, 15 chambres', x: 'La ville reçoit surtout chez l’habitant. Le lit d’appoint du salon joue ici le rôle de la chambre d’hôtel.' },
    ],
    note: 'Tous ces chiffres proviennent de l’Insee, recensement de 2023 et parc hôtelier de janvier 2026. Ils parlent d’habitat, jamais d’insectes. Pour l’état des connaissances sur la punaise de lit elle-même, nous tenons à jour un [Baromètre sourcé](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Pavillon, résidence, chambre louée : le bon traitement contre les punaises à Livry-Gargan',
    intro: 'Six cas courants de la commune. Pour chacun, l’endroit à surveiller, la technique que nous sortons du véhicule et le coup de main que vous pouvez donner.',
    lignes: [
      { l: 'Pavillon des coteaux avec combles aménagés', risque: 'Chambres sous pente, trappes, matelas au sol', methode: '**Vapeur sèche** sur les lambris, froid sur les couchages', preparer: 'Libérer les rampants, descendre les objets fragiles du chevet' },
      { l: 'Maison en travaux ou agrandie', risque: 'Pièce où tout le monde campe', methode: 'Traitement de la pièce refuge, puis des chambres vides', preparer: 'Stopper les va-et-vient de matelas pendant le chantier' },
      { l: 'Appartement de résidence récente', risque: 'Lit, canapé d’angle, dressing', methode: '**Cryogénie**, sans humidité sur les panneaux neufs', preparer: 'Signaler au syndic, écarter les meubles de quelques centimètres' },
      { l: 'Logement social de trois pièces', risque: 'Chambres en vis-à-vis, cloisons légères', methode: 'Protocole **mixte** si les voisins sont touchés aussi', preparer: 'Noter les dates, prévenir le bailleur par écrit' },
      { l: 'Chambre louée chez l’habitant', risque: 'Lit d’une place, armoire partagée, couloir', methode: 'Neige carbonique dans la chambre, contrôle de la maison', preparer: 'Garder le linge du locataire dans sa pièce' },
      { l: 'Maison ancienne du vieux Livry', risque: 'Alcôves, portes à panneaux, plinthes hautes', methode: 'Vapeur lente sur chaque joint', preparer: 'Décrocher les cadres, vider les niches' },
    ],
    fin: 'Studio ou T1 : **290 € TTC** pour commencer. Le traitement des punaises de lit d’une maison se chiffre sur devis gratuit, d’après le nombre de couchages et de niveaux. Ce qui pèse dans le calcul est exposé en détail sur la [page des tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Livry-Gargan, ville de maisons : sept habitudes à revoir pour tenir les punaises de lit dehors',
    intro: 'On vit à l’étage, au jardin, au garage ; on agrandit, on prête, on reçoit. Voici ce que chacune de ces habitudes change, et comment garder la main.',
    blocs: [
      {
        t: 'Le lit qu’on ouvre trois fois par an : dompter la chambre d’amis',
        paras: [
          'Noël, un baptême, une fin de semaine de mai. Le reste du temps, la porte est close et le lit sert d’étagère. Une punaise déposée par un visiteur en décembre peut patienter plusieurs mois sans manger, puis profiter du prochain dormeur. Personne ne fait le lien, puisque six mois séparent les deux séjours.',
          'Prenez l’habitude de **défaire complètement ce lit au départ de l’invité**. Draps, taie, protège-matelas : à 60 °C le soir même. Laissez le matelas nu, dressé contre une cloison claire, pendant une journée. Vous verrez les coutures en pleine lumière et aucune literie propre ne masquera un point noir.',
          'Résistez à la tentation d’y ranger le reste : couvertures de camping, sacs, poupées. Un lit encombré ne s’inspecte pas. S’il manque de la place ailleurs, préférez des caisses en plastique à couvercle, posées sur l’armoire. Avant l’arrivée suivante, une minute de lampe sur les lattes et dans les angles suffit. Et si l’invité signale lui-même des boutons, remerciez-le : le traitement des punaises de lit d’une seule chambre d’amis reste une petite affaire, celui d’un étage entier nettement moins. Le comportement de l’insecte à jeun est décrit dans [le cycle de vie](/blog/cycle-de-vie-punaise-de-lit).',
        ],
      },
      {
        t: 'Travaux, extension, plancher refait : quand toute la famille dort dans la même pièce',
        paras: [
          'On pousse les murs, on isole les combles, et pendant deux mois quatre personnes dorment au salon. Les matelas sont par terre, les vêtements dans des sacs ouverts, les ouvriers entrent et sortent. Aucun de ces éléments ne crée une punaise. Mais si l’une d’elles était discrète dans une chambre, le chantier la mélange au reste du mobilier.',
          'Avant le premier coup de masse, contrôlez les lits qui vont bouger. C’est aussi l’instant idéal pour regarder derrière les plinthes déposées et sous les lames soulevées. **Un traitement passe toujours avant la peinture**, jamais après : reboucher une fissure occupée enferme le problème sans le résoudre, et il ressort par le trou voisin.',
          'Dans la pièce refuge, surélevez les matelas, même sur de simples palettes propres, et laissez un passage entre chacun. Datez les cartons. Une fois le chantier livré, réinstallez une chambre à la fois en vérifiant chaque sommier. Tenez aussi une petite liste de ce qui a changé de pièce ; au bout d’un mois de poussière, plus personne ne sait quel matelas venait d’où. Si des piqûres commencent pendant les travaux, prévenez-nous avant que l’artisan n’attaque le sol suivant : nous pouvons caler le premier passage entre deux corps de métier, y compris un samedi, sans facturer de supplément.',
        ],
      },
      {
        t: 'Chat, chien, jardin : innocenter les animaux avant d’accuser le lit',
        paras: [
          'Le chat rentre du jardin, dort sur la couette, et l’on se réveille avec des boutons. Le suspect paraît tout trouvé. Pour le savoir, regardez l’emplacement. Une puce attaque surtout les chevilles, à toute heure, et bondit quand on l’approche. La punaise prend son temps, choisit le bras, l’épaule ou le cou, et ne se déplace qu’en marchant.',
          'Un test facile : passez un peigne fin sur le dos de l’animal, au-dessus d’une feuille humide. Des grains noirs qui rougissent orientent vers la puce. Des points incrustés dans la couture du matelas orientent vers la punaise. **Les deux insectes n’appellent pas le même traitement**, et un collier antiparasitaire n’a aucun effet sur le second.',
          'Le jour de l’intervention, vos compagnons ont besoin d’un endroit calme. Couvrez l’aquarium, installez le chat dans une pièce non concernée avec sa litière, prévenez-nous si un oiseau vit à la maison. Le technicien vous indiquera quand chacun peut retrouver sa place. Lavez aussi le panier à 60 °C : l’insecte s’y tient rarement, mais il se trouve parfois à un pas du lit. Notre comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) complète cet examen.',
        ],
      },
      {
        t: 'Louer une chambre chez soi : deux vies sous le même toit',
        paras: [
          'Un étudiant à l’étage, un apprenti dans l’ancienne chambre du fils : la formule rend service aux deux parties. Elle fait aussi entrer une literie, un sac et des habitudes que l’on ne connaît pas. L’Anses cite d’ailleurs le logement partagé et les meubles d’occasion parmi les facteurs de risque. En parler dès la visite n’a rien d’offensant.',
          'Fixez trois règles claires. Le matelas est fourni par la maison, sous housse intégrale. Le linge de la chambre se lave à part. Et **toute piqûre se signale sans crainte**, avec la promesse que personne ne perdra son logement pour cela. Un occupant qui a peur se tait, et le silence laisse à la colonie le temps de gagner le couloir.',
          'Si une trace apparaît, ne changez pas le locataire de chambre. Inspectez la sienne, puis la pièce située de l’autre côté de la cloison, le canapé commun et la buanderie. Nous préférons voir l’ensemble de la maison lors de la première visite, quitte à ne traiter qu’une partie. Vous recevez alors un document unique où figurent les pièces concernées. Il sert de preuve au propriétaire, et rassure celui qui a payé une caution. À la fin du bail, reprenez la même inspection avant de remettre la chambre en location.',
        ],
      },
      {
        t: 'Acheter une maison ici : quinze minutes de visite bien employées',
        paras: [
          'On vérifie la toiture, la chaudière, l’exposition. Rarement les chambres. Un vendeur n’a pas toujours conscience du problème, surtout si sa peau ne réagit pas. Profitez de la seconde visite pour regarder ce qui restera en place : placards intégrés, lit estrade, tête de lit fixée, moquette. Le mobilier qui part avec lui ne vous concerne plus.',
          'Demandez à éclairer l’intérieur d’une penderie et le bas des murs à l’emplacement du lit. Des points sombres regroupés se remarquent, même après un coup d’éponge. **Posez la question sans détour** : « Avez-vous déjà fait traiter une chambre ? » Une réponse positive n’est pas un mauvais signe si une attestation l’accompagne ; elle montre un propriétaire soigneux.',
          'Entre la signature et l’emménagement, la maison est vide et silencieuse. Voilà le moment de vérifier les plinthes et, si le doute persiste, de demander une détection canine sur devis. Un chien [formé à cette recherche](/blog/detection-canine-punaises-de-lit) explore vite des chambres sans meubles. Si une chambre est atteinte, le traitement des punaises de lit se fait alors dans les meilleures conditions possibles, sans meuble à contourner ni dormeur à déplacer. Prévoyez enfin l’ordre des travaux : contrôle, traitement s’il le faut, puis sols et peinture, et seulement après les lits de la famille.',
        ],
      },
      {
        t: 'Duvets, tentes, soirées pyjama : le circuit du samedi soir',
        paras: [
          'Avec plus de dix mille enfants de moins de quinze ans, la ville connaît bien les anniversaires qui finissent sur des tapis de sol. Un duvet passe la nuit chez un camarade, revient en boule, file sous le lit. S’il a croisé une punaise, il l’emmène au plus près d’un dormeur. Le trajet complet dure moins d’une journée.',
          'Choisissez une étape obligatoire : le fil à linge du garage ou la salle de bains. **Le duvet n’entre pas dans la chambre avant d’avoir été secoué, regardé et lavé.** S’il ne supporte que 30 °C, la page [traiter ses textiles](/blog/traiter-vetements-punaises-de-lit) vous aide à choisir une autre voie, dont le congélateur s’il y entre : −20 °C pendant 72 heures au moins.',
          'Côté accueil, simplifiez. Étendez un drap clair au sol, installez les matelas dessus, puis lavez l’ensemble le lendemain. Un drap clair montre ce qu’un tapis à motifs dissimule. Et si un parent vous apprend, gêné, que son logement est en cours de traitement, proposez plutôt un après-midi qu’une nuit. L’amitié des enfants n’en souffrira pas, et cette franchise vaut mieux que dix lessives. Pour les gestes au retour d’un séjour, voyez [comment les punaises arrivent](/blog/comment-attrape-t-on-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Le garage n’est pas une salle d’attente',
        paras: [
          'En pavillon, le garage absorbe tout ce qui embarrasse. Il fait un très bon sas pour un meuble que l’on vient d’acheter, dans un seul sens : de l’extérieur vers la maison. Dans l’autre sens, c’est une erreur. Y descendre un sommier infesté revient à promener l’insecte dans l’escalier, puis à le laisser au milieu des manteaux d’hiver et des sièges auto.',
          'Gardez deux zones séparées par un vrai vide. À gauche, ce qui arrive et attend d’être inspecté. À droite, ce qui appartient au logement. Un ruban collé au sol suffit. Écrivez la date sur chaque objet en attente ; sans cela, un fauteuil « à regarder demain » finit au salon au bout de trois semaines.',
          'Et si la literie s’y trouve déjà ? N’y touchez plus. Enveloppez-la dans un film, fermez les bords, prévenez-nous : **le garage sera ajouté à l’inspection**. Un congélateur coffre installé là rend service pour les petits objets, à −20 °C et pendant trois jours pleins. Il ne remplace pas une intervention, mais il évite de laver ce qui ne se lave pas. Pour comprendre la technique que nous employons sur les matelas, lisez la page [cryogénie](/services/cryogenie-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Livry-Gargan : à quoi ressemble un traitement des punaises de lit, du doute au dernier contrôle',
    intro: 'Imaginons une maison du quartier de Gargan : trois chambres, un bureau, un chat, et une grand-mère en visite qui se réveille avec des boutons.',
    etapes: [
      { t: 'Le doute', x: 'La famille soulève le matelas du bureau et trouve trois points noirs. Une photo part sur WhatsApp, avec une question simple : est-ce bien cela ?' },
      { t: 'La réponse', x: 'Nous identifions les traces et demandons où la grand-mère dormait avant, puis combien de lits compte la maison. Un devis gratuit suit, sans engagement.' },
      { t: 'La mise en ordre', x: 'Linge à 60 °C, fil électrique relevé, jouets triés. Le chat a déjà sa pièce de repli. Aucun matelas ne descend au garage.' },
      { t: 'Le premier rendez-vous', x: 'Le bureau d’abord, les chambres ensuite. Le technicien applique le froid sur le canapé-lit, la vapeur sur les plinthes, et montre aux parents ce qu’il a trouvé.' },
      { t: 'Le retour programmé', x: 'Dix à quinze jours s’écoulent, le temps que les œufs restants donnent des larves visibles. Ce second passage, compris dans le prix, les élimine.' },
      { t: 'La tranquillité vérifiée', x: 'Un coup d’œil par semaine le premier mois, puis au rythme des draps. La garantie court douze mois sur les pièces traitées, attestation à l’appui.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Livry-Gargan : sur quoi juger une société de désinsectisation ?',
    intro: 'Un propriétaire de pavillon choisit seul, sans syndic ni bailleur pour comparer à sa place. Cette grille l’y aide.',
    criteres: [
      { t: 'Elle demande avant d’annoncer', x: 'Nombre de chambres, date des piqûres, animaux, enfants. Un montant lancé sans une seule question ne repose sur rien.' },
      { t: 'Elle chiffre une zone, pas une peur', x: 'Pour une grande maison, le devis doit nommer les pièces traitées et celles qui seront seulement inspectées. La différence se voit sur le total.' },
      { t: 'Elle compte deux visites', x: 'Nos deux passages sont **compris**, à dix ou quinze jours d’intervalle. Cherchez cette ligne sur tout document que l’on vous tend.' },
      { t: 'Elle sait se passer de produit', x: 'Froid à environ −78 °C ou vapeur sèche règlent bien des cas. Si un insecticide s’impose, un exterminateur titulaire du **Certibiocide** l’applique et vous dit où.' },
      { t: 'Elle respecte vos horaires', x: 'Soirées, samedis, dimanches : nous venons 7j/7, au même tarif. Un parent n’a pas à poser une semaine de congés.' },
      { t: 'Elle laisse des écrits', x: 'Garantie d’un an, attestation d’intervention, conseils de suite. Rangez ces feuilles avec les papiers de la maison ; un futur acheteur les appréciera.' },
    ],
  },
  faq: [
    { q: 'Mon chat peut-il ramener des punaises de lit du jardin ?', a: 'Non, la punaise de lit ne vit pas dehors et ne s’accroche pas durablement au pelage. Un chat rapporte plutôt des puces. Si vous trouvez de petites taches noires sur votre matelas, la source est à l’intérieur : un bagage, un meuble ou une literie prêtée. Peignez l’animal au-dessus d’un papier humide pour écarter la piste des puces.' },
    { q: 'Peut-on faire des travaux dans une chambre infestée ?', a: 'Pas avant le traitement. Déposer un parquet ou décoller un papier peint déplace les insectes vers les pièces voisines, et reboucher une fissure les enferme sans les tuer. Prévenez l’artisan, laissez la pièce fermée et appelez-nous. Une fois le second passage effectué, le chantier peut reprendre, et les fissures bouchées priveront l’insecte de cachettes.' },
    { q: 'Faut-il déclarer des punaises de lit quand on vend sa maison à Livry-Gargan ?', a: 'Jouez la transparence : cacher une infestation connue expose à un litige avec l’acheteur. Le plus simple consiste à traiter avant les visites, puis à remettre l’attestation datée. Pour la portée juridique exacte dans votre cas, interrogez le notaire chargé de la vente. De notre côté, le document précise les pièces traitées et les dates de passage.' },
    { q: 'Un lit pliant rangé depuis des mois peut-il être infesté ?', a: 'Oui, si le dernier dormeur y a laissé une punaise, car un adulte peut jeûner plusieurs mois. Dépliez-le sur un drap clair, éclairez les charnières, les sangles et les coutures. Rien à signaler ? Lavez la housse et rangez-le debout, protégé. Des points noirs ou des peaux vides ? Laissez-le sur place et envoyez une photo.' },
    { q: 'Les punaises de lit traversent-elles le mur d’une maison mitoyenne ?', a: 'C’est possible par une fissure ou un passage de tuyau, mais les objets restent la première cause d’arrivée. Quand deux maisons accolées se plaignent à la même période, comparez l’emplacement des lits de part et d’autre du mur. Un contrôle des deux côtés, à la même date, évite de se renvoyer la responsabilité.' },
    { q: 'Que faire en urgence le soir où l’on découvre une punaise ?', a: 'Capturez-la avec un ruban adhésif transparent, collez-la sur une feuille et prenez une photo. Changez les draps en les enfermant dans un sac, puis recouchez-vous dans la même chambre. Ne vaporisez rien et ne déplacez pas le matelas. Ces trois précautions valent mieux qu’une nuit blanche, et elles facilitent le travail du technicien.' },
  ],
}
export default plus
