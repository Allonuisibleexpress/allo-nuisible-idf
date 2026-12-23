import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77131',
  signes: {
    titre: 'Punaises de lit à Coulommiers : les six empreintes que l’insecte laisse derrière lui',
    intro: 'Dans une maison de vallée comme dans un petit appartement du centre, l’insecte se cache le jour et signe la nuit. Ces six signatures se lisent à la lampe, le matin, avant de refaire le lit.',
    items: [
      'Plate avant le repas, gonflée et rouge sombre après : la même punaise change d’allure en une nuit. Au-dessus des quais du **Grand Morin**, contrôlez la fente entre deux lames du plancher.',
      'La jeune larve a la taille d’une graine de pavot, puis grossit à chaque mue. Regardez les boutons capitonnés d’un matelas ancien : chacun forme un petit puits.',
      'Un œuf mesure 1 mm et tient mieux qu’une étiquette. Dans une armoire de campagne, on en trouve sous la corniche ou derrière le fronton démontable.',
      'Des points brun-noir rangés le long d’une moulure, comme une ponctuation oubliée. Ils marquent le retour de l’insecte vers sa cachette.',
      'Plusieurs marques rapprochées, au réveil, là où le drap avait glissé. Une étudiante en stage de nuit les découvrira en fin d’après-midi, le sens reste identique.',
      'Le gros de la colonie occupe un seul repli, près du dormeur. Dans une maison du **Theil**, soulevez l’angle du sommier côté cheminée avant de chercher plus loin.',
    ],
  },
  chiffres: {
    titre: 'Coulommiers à la loupe : dix repères sur le logement pour situer le risque de punaises de lit',
    intro: 'La ville gagne des habitants, loue plus qu’elle ne possède et garde un vrai centre ancien. Ce mélange de nouveaux venus et de vieux planchers se lit dans les tableaux de l’Insee.',
    lignes: [
      { i: 'Population en 2023', v: '16 374 habitants', x: 'Ils étaient 14 838 en 2017. Des arrivées, donc des camions, des sommiers et des cartons venus de loin.' },
      { i: 'Ménages locataires', v: '4 206, soit 57,0 %', x: 'Le bailleur entre dans l’histoire dès le premier jour, qu’il possède un appartement ou cent.' },
      { i: 'dont logements HLM loués vides', v: '1 891, soit 25,6 %', x: 'Les autres locataires ont parfois pour bailleur un simple particulier, qui gère lui-même et apprécie un devis lisible.' },
      { i: 'Appartements', v: '5 248, soit 64,3 %', x: 'Résidences du plateau ou étages au-dessus d’une vitrine : on regarde chez soi, puis autour.' },
      { i: 'Bâti d’avant 1946', v: '554 logements d’avant 1919, 794 de 1919 à 1945', x: 'Boiseries, planchers et cloisons rapportées : la vapeur y a plus de travail qu’ailleurs.' },
      { i: 'Deux-pièces', v: '1 323, soit 17,9 %', x: 'Ils étaient 948 en 2012. Un salon qui sert de seconde chambre double le nombre de couchages à vérifier.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '897, soit 12,2 %', x: 'Le passé du logement leur est inconnu. Un contrôle le jour des clés comble ce trou de mémoire.' },
      { i: 'Personnes vivant seules', v: '3 056, soit 41,6 % des ménages', x: 'Dont 1 704 femmes. Aucun conjoint pour tenir la lampe : la photo envoyée à un professionnel fait office de deuxième regard.' },
      { i: 'Habitants de 65 ans et plus', v: '2 289 de 65 à 79 ans, 1 038 de 80 ans ou plus', x: 'Pour eux, la préparation doit rester légère. Nous en parlons avant de fixer la date.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 21 chambres', x: 'Une petite capacité : quelques lits seulement à surveiller entre deux arrivées.' },
    ],
    note: 'Sources : recensement 2023 et hébergement touristique 2026, Insee. Ni l’ancienneté d’un mur ni le statut d’un occupant ne provoquent une infestation ; ils changent la façon de la chercher. Notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) complète avec les données de santé publique.',
  },
  logements: {
    titre: 'Punaises de lit à Coulommiers : le traitement qui convient à une maison briarde, à un studio, à un étage du centre',
    intro: 'La ville basse, la ville haute et les anciens hameaux n’ont ni les mêmes murs ni les mêmes escaliers. Ce tableau vous aide à préparer la conversation avec nous.',
    lignes: [
      { l: 'Appartement sur les rives du Grand Morin', risque: 'Plancher traversant, corniche, alcôve', methode: '**Vapeur sèche** dans les lames, contrôle du dessus et du dessous', preparer: 'Prévenir les occupants des deux étages voisins' },
      { l: 'Maison de bourg divisée en logements', risque: 'Cloisons rapportées, ancien passage muré, escalier commun', methode: 'Visite de l’ensemble, protocole **mixte** si la colonie a pris ses aises', preparer: 'Retrouver le plan d’origine, s’il existe' },
      { l: 'Studio d’étudiant près du campus', risque: 'Lit d’occasion, bureau, tenue de stage', methode: '**Cryogénie** du couchage, vapeur au bas des murs', preparer: 'Mettre les tenues propres dans une housse fermée' },
      { l: 'Maison du Theil ou de Vaux', risque: 'Chambres mansardées, meubles anciens', methode: 'Contrôle par étage, froid sur les textiles', preparer: 'Laisser les armoires en place, vider leur partie basse' },
      { l: 'Appartement en résidence', risque: 'Cadre de lit, plinthe longue, voisin de cloison', methode: 'Froid, vapeur et vérification du palier', preparer: 'Envoyer le devis au bailleur avec les photos' },
      { l: 'Chambre d’hôtes de la vallée', risque: 'Lit à ciel, boutis, fauteuil crapaud', methode: 'Neige carbonique, sans résidu sur les étoffes', preparer: 'Retirer la chambre des réservations' },
    ],
    fin: 'Votre maison a été ferme, atelier, puis habitation ? Racontez-nous ses vies, chacune a laissé des recoins. Le détail de notre tarification est présenté sur la page [prix punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre à Coulommiers à l’abri des punaises de lit : guide pour nouveaux venus, étudiants et bailleurs',
    intro: 'On arrive de Paris avec ses meubles, on étudie entre deux gardes, on loue l’étage du dessus, on joue à l’extérieur le samedi. Chacune de ces vies columériennes a son point faible, et sa parade.',
    blocs: [
      {
        t: 'Quitter Paris pour la Brie sans emporter son ancien immeuble',
        paras: [
          'La commune est passée de 14 838 habitants en 2017 à 16 374 en 2023. Imaginons l’un de ces nouveaux foyers : il cherchait un jardin, une chambre en plus, un peu de silence. Son camion remonte la vallée du Grand Morin, chargé de meubles qui ont connu la cage d’escalier d’un grand immeuble. Un voisin s’y plaignait peut-être de piqûres, sans que personne ose en parler.',
          'Avant de résilier le bail, prenez donc une température plus utile que celle du marché immobilier : **demandez autour de vous**. Le gardien, la voisine du palier, le groupe de l’immeuble. S’il y a eu des signalements, faites contrôler vos lits sur place, puis traitez avant le départ si l’on trouve quelque chose. Déménager un problème vers une maison à étage, c’est lui offrir cinq pièces au lieu de deux.',
          'Le jour venu, chargez la literie en dernier et déchargez-la en premier. Elle traverse la maison sans s’arrêter, entre dans une chambre vide, attend l’inspection du cadre. Les cartons étiquetés « chambre » restent au rez-de-chaussée la première nuit. Cette discipline semble excessive au bout d’une journée de sangles et d’escaliers ; elle vous évite de fouiller tout un étage trois semaines plus tard. Les premières nuits, gardez des draps blancs. Dans une maison neuve pour vous, chaque bruit intrigue déjà bien assez.',
        ],
      },
      {
        t: 'Infirmiers en formation, sportifs, lycéens : la vie de campus',
        paras: [
          'Coulommiers forme des infirmiers, accueille une antenne universitaire consacrée au sport et réunit ses lycées sur un campus. Autour, des petits logements se louent à l’année ou le temps d’un stage. L’emploi du temps y est chaotique : une garde le mardi, un partiel le jeudi, une nuit chez des parents à l’autre bout du département le samedi. Le sac de l’étudiant est **son deuxième domicile**.',
          'Séparez les mondes. Une housse pour la tenue de stage, un sac pour les cours, un autre pour le week-end, et aucun des trois sur le lit. Le linge porté ailleurs rejoint la machine à 60 °C sans escale sur une chaise. Quand un camarade cède son matelas en fin d’année, regardez-le de jour, sorti de sa housse, et refusez sans rougir s’il subsiste un doute : un sommier donné peut coûter plus cher qu’un sommier acheté.',
          'Si des boutons apparaissent en pleine période de stage, ne vous taisez pas par crainte d’être mal vu. L’insecte n’est pas une affaire d’hygiène et ne transmet pas de maladie connue, d’après l’Anses. Prévenez le propriétaire, prenez une photo, appelez-nous. Le studio se traite dès **290 € TTC**, les deux passages compris, et le rendez-vous peut se glisser un soir ou un dimanche, entre deux gardes, sans que le prix change.',
        ],
      },
      {
        t: 'Une maison de bourg, quatre boîtes aux lettres',
        paras: [
          'Derrière plus d’une façade du centre, une ancienne maison de famille est devenue un petit immeuble. On a posé une cloison dans le salon, muré une porte, fait passer l’eau par un placard. De la rue, rien ne se voit. Pour qui cherche une punaise, ces transformations comptent plus que l’adresse : **un passage condamné reste un passage** pour un insecte de quelques millimètres.',
          'Essayez de lire votre logement à l’envers. Où se trouvait l’escalier d’origine ? Pourquoi cette plinthe s’arrête-t-elle net ? Que cache la trappe au fond du dressing ? Le propriétaire a peut-être des photos de chantier, un croquis, un souvenir. Ces indices nous dirigent vers le logement qui touche réellement le vôtre, parfois celui auquel on ne pense pas, à l’étage opposé ou derrière la cuisine.',
          'Quand quatre foyers partagent si peu de murs, l’entente vaut toutes les technologies. Désignez un porte-parole, faites passer la même information à tous, choisissez une date où les quatre logements ouvrent. Le propriétaire de l’ensemble reçoit alors un devis clair, avec une ligne par appartement. Nous traitons ceux qui sont atteints, nous contrôlons les autres, et l’escalier commun est examiné marche après marche. Une maison découpée redevient, le temps d’une journée, une seule et même maison.',
        ],
      },
      {
        t: 'Louer un ou deux appartements : le bailleur qui fait tout lui-même',
        paras: [
          'À Coulommiers, 4 206 ménages louent leur logement, dont 1 891 un logement HLM. Parmi les autres, certains ont affaire à un particulier, qui répare la chasse d’eau le dimanche et connaît ses locataires par leur prénom. Le jour où l’un d’eux parle de punaises, il n’a ni service technique ni procédure. Il a un téléphone, et la responsabilité de fournir un logement exempt de nuisibles.',
          'Commencez par remercier et par écrire. Une réponse le jour de l’alerte, même brève, installe la confiance : « j’ai bien reçu vos photos, je m’en occupe ». Transmettez-nous les images ; nous confirmons l’insecte à distance et vous adressons **un devis gratuit** pour le logement concerné. Demandez à votre locataire ce qu’il a déjà tenté. Une bombe vidée la veille change la façon dont nous abordons la visite, et il n’osera pas vous le dire de lui-même.',
          'Conservez ensuite trois documents dans le dossier du bien : le devis signé, l’attestation datée, la date du second passage. Ils serviront au prochain état des lieux. Si vous possédez l’appartement voisin, proposez à son occupant un contrôle le même jour. Quant à la literie d’un meublé, inutile de la remplacer d’office, le froid la traite très bien. Pour la répartition des rôles, nous avons rédigé un article sur la question [qui paie, bailleur ou locataire](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Terminus : ceux qui dorment à Paris deux soirs par semaine',
        paras: [
          'La ligne P s’arrête ici, et le trajet jusqu’à la capitale prend une bonne part de la journée. Certains ont trouvé un arrangement : une chambre chez un cousin, le canapé d’un collègue, un petit hôtel les soirs de réunion tardive. Ces **lits secondaires** passent sous tous les radars. On ne les cite pas quand on nous appelle, parce qu’on y pense comme à une salle d’attente.',
          'Ajoutez-les à votre liste. Depuis quand dormez-vous là-bas ? Votre hôte se gratte-t-il ? Le canapé a-t-il été acheté ou récupéré ? Emportez votre propre taie d’oreiller, claire, et regardez-la en repartant. Le train du matin est un bon moment pour inspecter les coutures d’un sac, à la lumière de la vitre. L’insecte ne s’installe pas dans la rame ; il profite de votre bagage pour descendre avec vous.',
          'De retour en vallée, le sac de semaine se vide sur le carrelage. Ce qu’il contient de textile tourne à 60 °C, la trousse de toilette retourne dans la salle d’eau, le sac lui-même pend à un clou du cellier. Si vous découvrez des traces à Coulommiers, prévenez la personne qui vous héberge, et réciproquement : traiter une seule extrémité de la ligne laisserait l’autre vous renvoyer le problème au prochain aller. Notre dossier sur les [transports en commun](/blog/punaises-de-lit-transports-en-commun) aborde la partie du trajet.',
        ],
      },
      {
        t: 'Armoires de ferme, malles et édredons : inspecter un héritage briard',
        paras: [
          'La campagne autour de Coulommiers a légué des meubles solides : armoires à corniche, lits de coin, coffres ferrés, bonnetières. Ils passent d’une grange à un salon, d’une succession à une salle des ventes. Leur bois ne craint pas grand-chose. Leurs assemblages, en revanche, comptent des dizaines de joints ouverts par le temps, et un meuble de chambre a longtemps vécu à portée d’un dormeur.',
          'Travaillez **de haut en bas**. Démontez la corniche si elle est posée, passez un pinceau dans la rainure, regardez derrière le fronton. Sortez les étagères, éclairez leurs chants. Terminez par les pieds, creux ou garnis de feutre. Une peau vide, légère et translucide, suffit à stopper l’opération. Un simple trou rond dans le bois signale autre chose : prenez une photo, nous vous dirons si cela ressemble ou non à notre affaire.',
          'Les textiles demandent davantage de fermeté. Un édredon de plumes, un matelas de laine, un dessus-de-lit au crochet ont dormi des décennies contre quelqu’un. Lavez ce qui supporte 60 °C. Pour les petites pièces fragiles, le congélateur à −20 °C, 72 heures au moins, dans un sac étanche. Le reste mérite un avis avant d’entrer dans une chambre. Quant à la malle de vêtements d’enfance, ouvrez-la dans la grange, à la lumière, avec un café : c’est aussi un joli moment.',
        ],
      },
      {
        t: 'Matchs à l’extérieur, stages et tournois : le minibus du dimanche soir',
        paras: [
          'Basket, natation, rugby, athlétisme : la ville aime le sport et possède son parc dédié. Un tournoi lointain, c’est une nuit à trois par chambre, douze sacs dans un couloir, des maillots humides étendus sur les lits. Au retour, tout le monde dort dans le minibus et chacun récupère le sac le plus proche. Le lundi, une entraîneuse reçoit un message inquiet : « ma fille a des boutons ».',
          'Un club bien organisé **anticipe en trois lignes** dans la feuille de route. Les sacs dorment dans la salle de bains ou sur le porte-bagages, jamais sur les matelas. Un adulte regarde un coin de literie par chambre à l’arrivée. Au retour, chaque famille vide le sac directement dans la machine. Rien de plus, et surtout pas de fumigation du véhicule, qui n’entre d’ailleurs pas dans nos prestations.',
          'Si un joueur est effectivement touché, on prévient l’ensemble du groupe sans nommer qui que ce soit. Les sacs communs, chasubles et tapis de sol se contrôlent, puis se lavent quand le tissu le permet. L’enfant continue l’entraînement. À la maison, on regarde son lit une fois par semaine pendant un mois, le temps qu’un œuf éventuel se développe. Pour les parents qui hésitent entre plusieurs insectes, l’article sur [les piqûres de punaises](/blog/piqures-de-punaises-de-lit) donne des repères simples, sans jouer au médecin.',
        ],
      },
      {
        t: 'Au-delà de soixante-cinq ans : préparer sans déménager sa vie',
        paras: [
          'Une maison habitée depuis longtemps ne se vide pas en deux jours. Les armoires contiennent trente ans de linge, le dessous du lit abrite les photos, et le dos refuse de porter. À lire certaines listes de préparation, on se croirait à la veille d’un déménagement. Rassurez-vous : l’intervention s’adapte à la personne, à condition que nous sachions **ce qu’elle peut faire et ce qu’elle ne peut pas**.',
          'Au téléphone, annoncez la couleur. « Je peux laver deux parures, je ne peux pas déplacer la commode. » Nous établissons alors une liste courte : les draps en place, le plaid du fauteuil, un passage dégagé autour du lit. Le technicien bouge les meubles nécessaires et les remet. Un voisin, un petit-fils, une amie peut s’occuper des lessives. Il n’est pas utile de trier les souvenirs, ils ne sont concernés que s’ils touchent la zone de couchage.',
          'Le jour de la visite, gardez votre fauteuil et vos habitudes dans une autre pièce. Posez vos questions, faites répéter, demandez que les consignes soient écrites en gros caractères. Le second rendez-vous est noté sur le calendrier de la cuisine avant notre départ. Et si, d’ici là, une inquiétude vous réveille, appelez : une phrase rassurante épargne une nuit blanche. En cas d’**urgence**, par exemple une hospitalisation prévue ou des piqûres insupportables, dites-le sans détour.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Coulommiers : comment se déroule un traitement des punaises de lit, sur un exemple concret',
    intro: 'Prenons le cas type d’un petit propriétaire : une maison de bourg divisée en trois logements, une locataire piquée au premier, un étudiant au-dessus, un retraité en dessous.',
    etapes: [
      { t: 'L’alerte remonte', x: 'La locataire écrit au propriétaire, qui nous transfère ses photos. L’insecte est confirmé à distance, et les deux autres occupants sont prévenus le soir même.' },
      { t: 'Le devis se lit en trois lignes', x: 'Une par logement : à traiter, à contrôler, à contrôler. Il est gratuit, et rien ne démarre sans la signature du propriétaire.' },
      { t: 'Chacun fait sa part', x: 'Elle lave, il range son matériel de cours, le voisin du bas dégage le tour de son lit avec l’aide de sa fille.' },
      { t: 'La maison ouvre ses portes', x: 'Le technicien visite les trois étages, trouve le foyer dans le cadre d’un lit, traite au froid et à la vapeur, et surveille les planchers qui séparent les logements.' },
      { t: 'La vérification', x: 'Un second passage a lieu dix à quinze jours après. Il porte sur la chambre traitée et sur les points relevés chez les voisins.' },
      { t: 'Le dossier se ferme', x: 'Attestation au propriétaire, copie à la locataire. La garantie d’un an court sur les pièces traitées, et le plan de la maison est annoté pour la suite.' },
    ],
  },
  choisir: {
    titre: 'Quel professionnel appeler contre les punaises de lit à Coulommiers ? Le test des six réponses',
    intro: 'Loin de la petite couronne, on craint les frais cachés et les rendez-vous flous. Ce test se passe au téléphone et se corrige tout seul.',
    criteres: [
      { t: 'Le kilométrage', x: 'Bonne réponse : « le prix est celui du devis ». C’est notre règle, à Coulommiers comme ailleurs en Seine-et-Marne, y compris le week-end.' },
      { t: 'Le tarif de départ', x: 'Bonne réponse : un montant net. Pour un studio ou un T1, nous partons de **290 € TTC**, et tout le reste se chiffre avant la visite.' },
      { t: 'Les murs anciens', x: 'Bonne réponse : la vapeur sèche dans les bois, le froid sur les tissus, un insecticide réservé aux fentes d’une vieille colonie.' },
      { t: 'La contre-visite', x: 'Bonne réponse : « elle est déjà dans votre prix ». Nos deux passages sont compris, espacés de dix à quinze jours.' },
      { t: 'La compétence', x: 'Bonne réponse : un exterminateur titulaire du **Certibiocide**, qui accepte de le montrer et prend le temps de répondre.' },
      { t: 'La preuve finale', x: 'Bonne réponse : « vous recevrez une attestation datée ». Une société de désinsectisation y ajoute une garantie écrite ; la nôtre dure un an.' },
    ],
  },
  faq: [
    { q: 'Faut-il traiter ses meubles avant de quitter Paris pour Coulommiers ?', a: 'Oui, si l’on a trouvé une trace dans l’ancien logement. Le traitement se fait alors sur place, avant le chargement, et le second passage est planifié en conséquence. Sans aucun indice, un contrôle à la lampe des lits, du canapé et des tables de chevet suffit. Lavez le linge à 60 °C et voyagez avec des sacs fermés.' },
    { q: 'Une armoire ancienne peut-elle cacher des punaises de lit ?', a: 'Oui, surtout si elle se trouvait dans une chambre. Vérifiez la corniche, les joints, l’arrière et les pieds avec une lampe. Des peaux vides ou des points noirs doivent vous arrêter. Un meuble de grange, éloigné de tout dormeur depuis des années, présente moins de risque, mais l’examen reste utile et ne prend que quelques minutes.' },
    { q: 'Une blouse ou une tenue de stage peut-elle transporter l’insecte ?', a: 'C’est possible, comme pour tout vêtement posé longtemps près d’un lit infesté. Transportez la tenue dans une housse, lavez-la à 60 °C si le tissu le permet, et ne la déposez pas sur votre couchage. Si vous dormez dans une chambre de garde ou chez un ami, contrôlez votre sac avant de le rentrer chez vous.' },
    { q: 'Peut-on louer un logement où il y a eu des punaises ?', a: 'Oui, une fois le traitement terminé et contrôlé. Le propriétaire doit fournir un logement exempt de nuisibles. Attendez donc la seconde visite, dix à quinze jours après la première, et remettez l’attestation au nouvel occupant. Il saura quelles pièces ont été traitées et pendant combien de temps elles sont garanties.' },
    { q: 'Le bois brûlé dans une cheminée attire-t-il ou chasse-t-il les punaises ?', a: 'Ni l’un ni l’autre. La punaise de lit repère un dormeur, pas un foyer allumé, et la fumée ne la déloge pas. Le tas de bûches abrite d’autres insectes, qui ne vivent pas dans les matelas. Regardez en revanche le manteau de la cheminée et ses boiseries si votre lit est placé tout contre.' },
    { q: 'Combien de logements faut-il inspecter dans une petite maison divisée ?', a: 'Tous, si possible. Avec trois ou quatre appartements, le contrôle complet reste raisonnable et évite de deviner par où l’insecte est passé. Seuls les logements atteints sont ensuite traités. Le propriétaire de l’ensemble peut nous transmettre les coordonnées des occupants ; chacun choisit son créneau, y compris le soir ou le samedi, sans majoration.' },
  ],
}
export default plus
