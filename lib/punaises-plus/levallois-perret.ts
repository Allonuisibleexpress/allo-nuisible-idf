import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92044',
  signes: {
    titre: 'Reconnaître des punaises de lit dans un petit appartement de Levallois-Perret : six preuves en images',
    intro: 'Quand le lit occupe la moitié de la pièce, l’inspection va vite. Un quart d’heure, une lampe frontale pour garder les deux mains libres, et vous aurez fait le tour. Voici ce que vous devez savoir nommer.',
    items: [
      'Aplati, ovale, sans ailes : il ne vole pas et ne saute pas, il marche. Dans un studio, contrôlez le caisson d’un **lit escamotable**, surtout autour des pistons et des charnières.',
      'Claires comme du thé léger, elles virent au rouge sombre une fois nourries. Cinq stades se succèdent ; en voir de plusieurs tailles signifie que la ponte a déjà commencé.',
      'Des virgules blanches, plus petites qu’une graine de sésame. Près de la rue Danton, dans un appartement ancien, regardez derrière la baguette qui cache le fil de la lampe.',
      'Sur un matelas foncé, elles échappent à l’œil : tamponnez la couture avec un mouchoir mouillé. S’il se teinte de brun rouge, gardez-le pour la photo.',
      'Alignés, groupés ou isolés, ils ne permettent aucune conclusion définitive. Leur retour après chaque nuit dans ce lit, et jamais ailleurs, vaut davantage.',
      'Il tient parfois sur la tranche d’une latte. Autour, tout semble propre, ce qui explique qu’on le manque. Ne vaporisez rien dessus, il éclaterait en dix cachettes.',
    ],
  },
  chiffres: {
    titre: 'Levallois-Perret, petites surfaces et murs partagés : dix données utiles contre les punaises de lit',
    intro: 'Tout est proche ici : le lit de la cuisine, la chambre de celle du voisin, l’immeuble du suivant. L’Insee en donne la mesure, logement par logement.',
    lignes: [
      { i: 'Appartements', v: '36 383, soit 97,9 %', x: 'La maison individuelle est une curiosité locale : 281 recensées. Nous raisonnons donc toujours en volumes accolés.' },
      { i: 'Deux-pièces', v: '10 529, soit 31,5 %', x: 'Près d’un logement sur trois. Le canapé y est à quelques pas du lit, ce qui rend le contrôle des deux indissociable.' },
      { i: 'Studios', v: '5 282, soit 15,8 %', x: 'Ils bénéficient de notre tarif d’entrée. La vraie difficulté n’est pas la surface, c’est l’endroit où poser les sacs.' },
      { i: 'Arrivés depuis moins de deux ans', v: '5 346 ménages, soit 16,0 %', x: 'Près d’un foyer sur six vient d’emménager. Leurs voisins ne connaissent pas encore leur prénom, ni eux le passé des lieux.' },
      { i: 'Locataires', v: '19 876 ménages, soit 59,5 %', x: 'Ils restent 9,6 ans en moyenne. Le bail et l’état des lieux sont les premiers documents à ressortir.' },
      { i: 'Constructions d’avant 1919', v: '4 021 résidences principales, soit 12,1 %', x: 'Un patrimoine de brique et de pierre aux planchers sonores. Le moindre jour sous une plinthe mérite la vapeur.' },
      { i: 'Constructions de 1991 à 2005', v: '7 872, soit 23,7 %', x: 'La ville s’est largement renouvelée à cette période. Les gaines y sont groupées, donc faciles à cibler.' },
      { i: 'Femmes seules', v: '9 499 ménages, soit 28,3 %', x: 'Elles étaient 8 056 en 2012. Nous annonçons le nom du technicien et l’heure de passage à l’avance.' },
      { i: 'Habitants de 25 à 39 ans', v: '17 926, soit 26,3 %', x: 'Achats en ligne, week-ends à l’étranger, sorties : le textile entre et sort sans arrêt de ces logements.' },
      { i: 'Hôtels', v: '13 établissements, 847 chambres', x: 'Trois résidences de tourisme de 316 places s’y ajoutent. Un voyageur averti inspecte son lit avant de poser son sac.' },
    ],
    note: 'Insee, recensement 2023 pour les logements et les habitants, 1er janvier 2026 pour les hôtels. Ces statistiques décrivent la ville et non la présence d’insectes. L’enquête nationale sur les foyers touchés est expliquée dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quel traitement des punaises de lit pour un studio, un étage ou des bureaux à Levallois-Perret ?',
    intro: 'Dans une ville aussi serrée, l’organisation compte presque autant que la technique. À chaque ligne, une consigne pour gagner de la place le jour de la visite.',
    lignes: [
      { l: 'Studio avec lit escamotable', risque: 'Caisson, pistons, sangles du matelas, étagères latérales', methode: '**Cryogénie** dans le meuble ouvert, vapeur sur son pourtour', preparer: 'Vider les niches, laisser le lit déplié la veille' },
      { l: 'Deux-pièces ancien rue Danton ou Président-Wilson', risque: 'Rainures du plancher, baguettes, placard mural', methode: '**Vapeur sèche** au sol, froid sur lit et canapé', preparer: 'Libérer un mur entier plutôt qu’un peu de chaque' },
      { l: 'Appartement récent du Front-de-Seine', risque: 'Lit coffre, tête de lit large, trappe technique', methode: 'Froid seul pour un foyer jeune, contrôle de la trappe', preparer: 'Demander à la gardienne l’accès à la colonne' },
      { l: 'Chambre du dernier étage', risque: 'Lit pliant, cloison légère, plinthe du couloir', methode: 'Vapeur, produit localisé si la cloison est concernée', preparer: 'Descendre les bagages sur un palier convenu avec le syndic, bien fermés' },
      { l: 'Copropriété des années 1970 vers Eiffel', risque: 'Moquette, placards, séparation entre deux chambres', methode: 'Protocole **mixte**, appartements accolés vérifiés', preparer: 'Rassembler les coordonnées des voisins de cloison' },
      { l: 'Bureaux avec espace de repos', risque: 'Canapé d’accueil, fauteuils en tissu, vestiaire partagé', methode: 'Contrôle ciblé, froid sur les assises, passage hors des heures d’ouverture', preparer: 'Désigner une personne qui ouvre et garde les accès' },
    ],
    fin: 'Dès 290 € TTC pour un studio ou un T1, deux passages compris. Deux-pièces et au-delà : devis gratuit après échange de photos. La page [tarifs](/tarifs/punaises-de-lit) indique ce qui fait monter ou descendre le montant.',
  },
  guide: {
    titre: 'Vivre serré à Levallois-Perret : sept situations où l’on peut devancer les punaises de lit',
    intro: 'De la visite d’appartement à l’apéritif entre voisins, la densité crée des contacts. Aucun n’est à fuir ; quelques-uns demandent simplement un peu de méthode.',
    blocs: [
      {
        t: 'Dix candidats, dix minutes : inspecter un appartement pendant la visite',
        paras: [
          'La file descend jusqu’au rez-de-chaussée, l’agent regarde sa montre, vous avez votre dossier sous le bras. Difficile de se mettre à quatre pattes devant la concurrence. Pourtant, trois regards suffisent et passent inaperçus. En entrant dans la chambre, éclairez l’angle derrière la porte avec votre téléphone, comme si vous cherchiez une prise. Longez le mur du lit. **Puis ouvrez le placard et regardez les taquets.**',
          'Si le logement est encore occupé, les indices sont ailleurs : un lit au milieu de la pièce sans raison, des pieds posés dans des coupelles, une bombe insecticide sur l’étagère de la salle de bains. Aucun n’est une preuve, tous autorisent une question. Demandez calmement si un traitement a eu lieu et s’il existe une attestation.',
          'Vous n’aurez peut-être pas de réponse le jour de la visite. Reposez-la par écrit avant de signer, dans le même message que vos questions sur le chauffage. Un bailleur sérieux répond vite. Une attestation récente n’est pas un mauvais signe : elle montre qu’un problème a été pris au sérieux. Le silence, lui, vous invite à faire une seconde visite à vide, lampe en main, avant d’apporter votre lit. Vous y gagnerez peut-être aussi une remise en peinture, demandée au bon moment.',
        ],
      },
      {
        t: 'Le lit qui se range dans le mur',
        paras: [
          'Il gagne six mètres carrés chaque matin, et il a deux défauts pour qui cherche un insecte. Replié, il plonge la literie dans le noir et la tient tiède jusqu’au soir. Déplié, il masque son propre caisson, dont personne ne voit le fond. D’où une erreur classique : on examine le matelas, jamais **l’armoire qui l’avale**.',
          'Rendez-lui visite une fois par trimestre. Sortez le matelas de ses sangles, passez la lampe sur les plaques de fixation, les pistons et la tranche des panneaux. Les trous destinés à régler les étagères forment une colonne de petits tunnels ; un cure-dent entouré de coton dit tout de suite s’ils sont habités. Le bas du caisson se contrôle avec un miroir de poche.',
          'Le jour du traitement, ce meuble demande du temps et de la prudence, car le mécanisme est sous tension. Ne retirez aucune pièce vous-même. Nous travaillons caisson ouvert, au froid dans les cavités et à la vapeur le long des murs. Si vous achetez un modèle d’occasion, faites-vous montrer l’intérieur des côtés en vidéo avant de vous déplacer. Une fois vissé à votre mur, il sera trop tard pour regretter. Le principe du froid est décrit dans [cryogénie et sommier](/blog/cryogenie-punaises-de-lit-sommier).',
        ],
      },
      {
        t: 'Robe à douze euros, manteau en soldes : déballer la seconde main',
        paras: [
          'Trois colis par semaine, des vêtements portés par des inconnus, une boîte ouverte sur la couette : le geste est devenu si banal que l’on n’y pense plus. Le textile d’occasion ne mérite pas la suspicion générale. Une punaise préfère un lit à une robe. Mais un vêtement resté **en tas au pied d’un couchage** a pu en ramasser une, et le sachet la transporte à domicile.',
          'Changez seulement le lieu et l’ordre. Ouvrez le colis au-dessus de la baignoire ou de l’évier, sortez l’article, retournez les poches, les ourlets et le col. Direction la machine à 60 °C, ou le congélateur à −20 °C pendant 72 heures au moins si le tissu est fragile. L’emballage sort de l’appartement dans la foulée. Un manteau épais attend dans une housse fermée que vous ayez le temps de le vérifier.',
          'Les chaussures et les sacs passent sous la lampe, semelle intérieure soulevée. Et si vous vendez à votre tour, appliquez la même exigence : on n’expédie rien depuis un logement en cours de traitement, même « lavé hier ». L’acheteur vous fait confiance. Notre guide [punaises de lit et vêtements](/blog/traiter-vetements-punaises-de-lit) classe les tissus selon ce qu’ils supportent. Le reste du dressing peut rester en place : inutile de vider l’armoire pour une robe douteuse, à condition qu’elle n’y soit jamais entrée. Un crochet derrière la porte de la salle de bains sert de sas.',
        ],
      },
      {
        t: 'Votre voisin de cloison habite un autre immeuble',
        paras: [
          'Dans le damier levalloisien, les façades se suivent sans interruption. Le mur de votre chambre peut donc séparer deux adresses, deux copropriétés, deux syndics qui ne se sont jamais parlé. En cas d’infestation, tout le monde pense au palier ; peu de gens pensent au numéro d’à côté. Un mur plein arrête l’insecte, mais **un conduit ancien ou une reprise de maçonnerie** laisse parfois un passage.',
          'Faites le test du plan. Dessinez votre chambre, puis demandez-vous ce qui se trouve derrière chaque paroi : escalier, cour, voisin de palier, immeuble mitoyen. Si le foyer se situe du côté de l’autre adresse, relevez son numéro et le nom de son syndic, affiché dans le hall. Votre propre syndic lui écrira, avec l’étage et la date.',
          'N’attendez pas que les deux conseils se mettent d’accord pour traiter chez vous. Notre intervention porte sur votre logement et sur les points de passage visibles de votre côté. Nous indiquons ensuite dans le compte rendu la paroi à surveiller. Si de nouvelles traces apparaissent précisément là, le document vous donnera un argument solide. À l’inverse, si le foyer est au milieu de la pièce, vous aurez évité d’inquiéter vingt personnes pour rien. Dans les deux cas, le traitement des punaises de lit de votre chambre n’attend pas la réponse de l’immeuble voisin.',
        ],
      },
      {
        t: 'Garde partagée : deux familles, une nounou, un seul lit parapluie',
        paras: [
          'Une semaine chez Lina, une semaine chez Tom. Le matériel suit : tapis d’éveil, transat, petit matelas, sac de change. Cette organisation, courante dans les villes chères, relie deux logements plus sûrement qu’un escalier. Elle ne pose aucun problème en temps ordinaire. Encore faut-il s’être mis d’accord sur ce que l’on fait **le jour où l’un des deux trouve une trace**.',
          'Ajoutez une ligne à votre convention entre familles : information dans la journée, garde transférée chez l’autre, matériel textile lavé à 60 °C avant de voyager. Une ligne, pas un règlement. Si possible, chaque logement garde son matelas de sieste. Il coûte peu et supprime l’essentiel des allers-retours.',
          'Quand le traitement des punaises de lit est décidé, prévenez l’assistante ou la nounou avec les mêmes mots que l’autre famille, et dites-lui combien de jours l’organisation change. Dans la chambre des petits, le froid et la vapeur sont nos premiers choix, puisqu’ils ne déposent rien sur le lit. Le second passage, dix à quinze jours plus tard, se planifie lui aussi autour de la garde. Pour un tout-petit piqué, consultez [punaises de lit et bébé](/blog/punaises-de-lit-bebe) avant d’appliquer quoi que ce soit sur sa peau. Décidez aussi qui prévient, qui lave et qui garde : trois prénoms sur le frigo évitent la panique du lundi matin.',
        ],
      },
      {
        t: 'Entre les deux passages : continuer à vivre, presque comme d’habitude',
        paras: [
          'Dix à quinze jours séparent les deux visites, et l’on s’imagine en quarantaine. Vous ne l’êtes pas. Allez au bureau, au cinéma, au restaurant. Portez des vêtements sortis d’un sac propre, rangez votre manteau loin du lit, et vos collègues seront très peu exposés. L’insecte ne vit pas sur vous, il vit près de votre oreiller.',
          'À la maison, le dîner reste possible si vos invités s’assoient sur des chaises et gardent leurs affaires dans l’entrée. **Évitez en revanche de faire dormir quelqu’un**, et refusez les invitations à passer la nuit ailleurs. Une relation toute neuve ? Dites-le simplement : un « je fais traiter mon appartement, on se voit chez moi dans deux semaines » passe mieux qu’une excuse bancale.',
          'Côté ménage, contentez-vous du nécessaire. Ne lavez pas à grande eau les plinthes traitées à l’insecticide, suivez la consigne du technicien. Ne déplacez pas le lit, ne changez pas de chambre. Une piqûre isolée peut encore survenir, notez-la sans paniquer. Ce qui doit vous alerter, c’est une augmentation nette au fil des nuits. Dans ce cas, écrivez-nous sans attendre la date prévue : nous vous dirons si elle doit être avancée. Le délai complet, semaine par semaine, est présenté dans [combien de temps pour se débarrasser des punaises de lit](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
      {
        t: 'Sous le lit : ces deux mètres cubes que l’on croit rangés',
        paras: [
          'Valises d’hiver, couettes d’été, dossiers d’impôts, skis d’un ex. Dans un deux-pièces, le dessous du lit sert de cave. Or c’est la meilleure adresse de l’appartement pour une punaise : personne n’y passe, le dormeur est à trente centimètres et tout y est en tissu ou en carton. Le problème n’est pas de ranger là, mais de **ranger là sans jamais ressortir**.',
          'Réduisez à deux contenants, rigides, transparents, à couvercle clipsé. Vous voyez ce qu’ils contiennent, vous les tirez d’une main, vous contrôlez le sol derrière. Exit les cartons, les housses à moitié zippées et le tapis roulé. Les papiers importants gagnent une étagère, la valise passe au-dessus d’une armoire.',
          'Si vous découvrez une infestation avec un dessous de lit plein, ne videz pas tout dans le salon. Ouvrez un sac, transvasez, fermez, étiquetez, et laissez-le dans la chambre. Un exterminateur préfère trouver huit sacs alignés contre le mur que des affaires semées dans trois pièces. Il vous dira lesquels peuvent être rouverts après le premier passage et lesquels attendront le second. Le traitement des punaises de lit d’un petit logement se gagne en grande partie sur cette discipline, bien plus que sur la puissance d’un produit.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Trente mètres carrés, deux passages : l’élimination des punaises de lit dans un studio de Levallois-Perret',
    intro: 'Prenons une locataire de vingt-huit ans, un lit escamotable, un bureau et trop de chaussures. Elle a trouvé une peau vide sur un oreiller. Voici sa quinzaine, puis son année.',
    etapes: [
      { t: 'Le premier échange', x: 'Peau vide, caisson et vue d’ensemble arrivent en photo. Nous confirmons la punaise de lit et rappelons le tarif du studio, dès 290 € TTC.' },
      { t: 'Le courrier au bailleur', x: 'La locataire joint notre devis à son message. Un particulier peut accepter par simple réponse écrite, ce qui fixe la date.' },
      { t: 'Les sacs, sans excès', x: 'Un sac pour le lit, un pour la penderie basse, un pour les chaussures. Les étagères du haut ne bougent pas.' },
      { t: 'Le passage dans le meuble', x: 'Caisson ouvert, foyer repéré près d’un piston. Froid dans les cavités, vapeur au ras du parquet, contrôle de la cloison du voisin.' },
      { t: 'Le passage de vérification', x: 'Dix à quinze jours après, le lit est de nouveau ouvert. Les larves tardives sont traitées et les chaussures regardées une dernière fois.' },
      { t: 'L’après', x: 'Les sacs se vident un par un. L’attestation part au propriétaire et la garantie d’un an commence, avec un simple message à envoyer en cas de doute.' },
    ],
  },
  choisir: {
    titre: 'Levallois-Perret : trouver l’entreprise qui traitera vos punaises de lit sans mettre l’appartement sens dessus dessous',
    intro: 'Dans un petit espace, une mauvaise organisation se paie tout de suite. Ces six indices vous montrent si l’on a compris votre logement.',
    criteres: [
      { t: 'La question du rangement', x: 'Une société de désinsectisation attentive demande combien de place reste libre au sol. Sa liste de préparation en dépend.' },
      { t: 'Le meuble compliqué', x: 'Lit escamotable, mezzanine, canapé-lit : le technicien doit avoir l’outil et le temps. Signalez-le, puis regardez si le devis le mentionne.' },
      { t: 'Le chiffre avant la visite', x: 'Vos photos permettent d’annoncer un prix à distance. S’il change sur place sans raison écrite, vous êtes libre de refuser.' },
      { t: 'La bonne qualification', x: 'Le **Certibiocide** autorise l’usage des produits professionnels. Il se vérifie en lisant un nom et une date, en dix secondes.' },
      { t: 'Le respect du voisinage', x: 'Véhicule discret sur demande, matériel monté sans attroupement, mots choisis dans l’escalier : ces détails comptent dans un immeuble étroit.' },
      { t: 'La suite du contrat', x: 'Deux passages, une garantie d’un an, une attestation. Trois éléments qui doivent figurer sur le même document que le montant.' },
    ],
  },
  faq: [
    { q: 'Comment repérer des punaises de lit pendant une visite d’appartement ?', a: 'Éclairez discrètement les plinthes de la chambre, l’intérieur des placards et le pourtour des prises. Cherchez des points noirs groupés et de petites peaux claires. Demandez ensuite par écrit si le logement a été traité et s’il existe une attestation. Sans réponse, proposez une seconde visite à vide avant la signature du bail.' },
    { q: 'Un colis de vêtements d’occasion peut-il contenir des punaises de lit ?', a: 'Oui, même si ce n’est pas le cas le plus courant. Déballez-le loin du lit, contrôlez ourlets et poches, puis lavez à 60 °C ou congelez à −20 °C pendant 72 heures au moins. Jetez l’emballage aussitôt. Si vous trouvez un insecte, prenez-le en photo, refermez le sachet et prévenez le vendeur.' },
    { q: 'Puis-je recevoir des amis entre les deux passages du traitement ?', a: 'Oui pour un repas, non pour une nuit. Installez-les sur des chaises, gardez leurs manteaux dans l’entrée et fermez la porte de la chambre. Une personne qui s’assoit deux heures court très peu de risques. Attendez la fin du second passage et quelques semaines sans indice avant de prêter de nouveau votre canapé.' },
    { q: 'Mon lit escamotable doit-il être démonté du mur ?', a: 'Pas en règle générale. Le caisson se traite ouvert, une fois le matelas sorti et les niches vidées. Un démontage n’est envisagé que si les traces passent derrière le meuble. Ne touchez pas aux pistons, ils sont sous tension. Envoyez-nous une photo de l’intérieur pour que nous préparions le matériel adapté.' },
    { q: 'Les punaises de lit peuvent-elles venir de l’immeuble mitoyen ?', a: 'C’est possible si un conduit ou une fissure traverse la paroi, mais ce n’est pas la première piste. Commencez par votre lit, vos voyages récents et vos achats. Si le foyer se trouve contre le mur mitoyen, prévenez votre syndic pour qu’il écrive à son homologue. Le technicien notera l’emplacement exact.' },
    { q: 'Une intervention en urgence est-elle possible dans un studio un dimanche ?', a: 'Oui, nous travaillons tous les jours, sans majoration dominicale. Joignez-nous au 07 68 07 72 19 avec une photo et votre étage. En attendant, sortez le linge de lit pour le laver à 60 °C et laissez le reste en place. Dans une pièce unique, chaque objet déplacé peut devenir une nouvelle cachette.' },
  ],
}
export default plus
