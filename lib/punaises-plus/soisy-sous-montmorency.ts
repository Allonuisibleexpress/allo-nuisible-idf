import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95598',
  signes: {
    titre: 'À quoi ressemblent les punaises de lit ? Six repères pour les logements de Soisy',
    intro: 'Un seul indice peut tromper, deux indices voisins trompent rarement. Regardez les images dans l’ordre, puis comparez avec votre chambre, en commençant par le côté du lit le plus sombre.',
    items: [
      'Brun acajou, le corps aplati comme une graine, de 5 à 7 mm de long. Elle s’insère derrière une moulure du **centre ancien** aussi aisément que sous l’étiquette d’un sommier neuf.',
      'Claires, presque de la couleur du drap, elles foncent un peu à chaque repas. Servez-vous du mode loupe du téléphone sur l’ourlet du protège-matelas.',
      'Ils adhèrent au support, par groupes, dans un creux. Chez un particulier du **coteau**, on pense à la chambre sous les combles : regardez la jonction entre la soupente et le plancher.',
      'Des déjections séchées, d’un noir tirant sur le brun. On les suit parfois comme une piste, du cadre de lit à la fissure la plus proche dans le plâtre.',
      'Rouges, irritantes, disposées en ligne ou en bouquet. Deux personnes du même lit peuvent réagir de façon opposée ; ne vous fiez pas à celui qui n’a rien.',
      'Un angle sale, peuplé, où tout se mélange : insectes, œufs, mues. C’est le cœur de l’installation. Prenez la photo, reposez le matelas doucement, puis appelez.',
    ],
  },
  chiffres: {
    titre: 'Soisy-sous-Montmorency en chiffres : ce qu’un habitat stable change face aux punaises de lit',
    intro: 'Pas d’hôtel, peu de studios, des propriétaires installés de longue date : sur le papier, tout semble calme. Le détail des tableaux de l’Insee montre pourtant où la vigilance se relâche.',
    lignes: [
      { i: 'Ancienneté moyenne des propriétaires', v: '18,7 ans', x: 'Une chambre meublée depuis presque deux décennies ne se regarde plus. C’est là que des traces passent inaperçues.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '4 157, soit 55,9 %', x: 'Ils disposent de 4,3 pièces en moyenne : assez de place pour garder ce qui ne sert plus.' },
      { i: 'Arrivés depuis moins de deux ans', v: '599, soit 8,1 %', x: 'Peu de camions chaque année. L’insecte arrive donc aussi par les séjours, les invités et les objets chinés.' },
      { i: 'Maisons', v: '3 304, soit 40,8 % des logements', x: 'Deux ou trois niveaux à parcourir, et des chambres d’enfants reconverties en débarras.' },
      { i: 'Cinq pièces ou plus', v: '2 332, soit 31,3 %', x: 'Cinq portes à ouvrir, parfois davantage : le nombre de pièces touchées, et non la surface, fait le devis.' },
      { i: 'Construits de 1946 à 1970', v: '2 617, soit 35,4 %', x: 'La période la plus représentée. Radiateurs, plinthes et passages de tuyaux y méritent chacun leur coup de lampe.' },
      { i: 'Construits avant 1946', v: '306 avant 1919, 790 de 1919 à 1945', x: 'Pavillons de l’entre-deux-guerres et maisons de bourg, riches en bois, donc en interstices.' },
      { i: 'Femmes vivant seules', v: '1 519, contre 895 hommes seuls', x: 'Sans second dormeur pour comparer les boutons, une photo remplace l’avis du conjoint.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'Les visiteurs couchent chez l’habitant : canapé-lit et matelas d’appoint tiennent lieu de chambres.' },
    ],
    note: 'Chiffres publiés par l’Insee : recensement de 2023, hôtellerie au 1er janvier 2026. Ils dressent le portrait d’une ville et de ses toits. Aucun ne mesure la présence de l’insecte, que seule une inspection peut établir, adresse par adresse.',
  },
  logements: {
    titre: 'Punaises de lit à Soisy-sous-Montmorency : du T1 à la maison du coteau, qui fait quoi ?',
    intro: 'Chaque ligne décrit un décor propre à la commune, les cachettes à y soupçonner et la part de travail qui vous revient avant notre venue. Le traitement des punaises de lit commence toujours par une inspection, qui peut déplacer votre cas d’une ligne à l’autre.',
    lignes: [
      { l: 'Appartement près de l’hippodrome', risque: 'Tête de lit, bas de porte palière, conduits', methode: 'Protocole **mixte**, visite des logements mitoyens avec l’accord du syndic', preparer: 'Relever les noms des voisins joignables en journée' },
      { l: 'Maison des coteaux, trois niveaux', risque: 'Chambres mansardées, palier, lit des invités', methode: '**Neige carbonique** sur les couchages, vapeur dans les angles', preparer: 'Ouvrir toutes les pièces, même celles qui ne servent plus' },
      { l: 'Maison de bourg près de l’église', risque: 'Parquet, plinthe haute, armoire de famille', methode: '**Vapeur sèche** lame après lame, sans détremper le bois', preparer: 'Sortir les vêtements de l’armoire, dans des sacs, sans quitter la pièce' },
      { l: 'Collectif récent au bord du Val-Ombreux', risque: 'Lit coffre, prises, placard encastré', methode: '**Cryogénie** sur la literie, finition ciblée dans les fentes', preparer: 'Vider le coffre, laisser les portes de placard ouvertes' },
      { l: 'T2 loué à un jeune couple', risque: 'Canapé d’occasion, sommier à ressorts', methode: 'Froid sur les assises, recherche au pied des murs', preparer: 'Avertir le propriétaire avec des photos datées' },
      { l: 'Studio ou T1', risque: 'Banquette-lit, rideau, vêtements suspendus près de l’oreiller', methode: 'Toute la pièce traitée au cours de la même visite', preparer: 'Laver la literie à 60 °C et dégager le tour du lit' },
    ],
    fin: 'Pour un studio ou un T1, comptez **dès 290 € TTC**, deux passages compris. Au-delà, quelques photos permettent d’établir un devis sans déplacement. Les explications complètes sont sur la page [tarifs du traitement des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Habiter Soisy-sous-Montmorency et tenir les punaises de lit à distance : le guide',
    intro: 'Une ville sans hôtel reçoit autrement : dans le salon, chez les grands-parents, sous les toits. Ce guide suit les gens et les objets qui franchissent votre porte.',
    blocs: [
      {
        t: 'Le salon qui devient chambre : accueillir sans hôtel à proximité',
        paras: [
          'Aucun hôtel n’est recensé dans la commune. Quand un ami vient pour une course à l’**hippodrome** ou qu’un oncle reste après un repas de fête, on déplie le canapé. Ce geste généreux mérite un petit protocole. Avant l’arrivée, regardez vous-même l’état du convertible : un matelas mince, des sangles, un mécanisme plein de recoins. Vous saurez ainsi ce qui était là avant votre invité, et vous lui épargnerez une mauvaise nuit si le doute vient de chez vous.',
          'Offrez-lui un endroit où poser sa valise, une desserte ou un coin d’entrée carrelé, plutôt que l’accoudoir. Des draps unis et clairs rendent la suite plus simple. Au départ, ne repliez pas le canapé dans la minute. Retirez la literie, lavez-la à 60 °C, passez la lampe dans l’articulation, puis refermez. Cinq minutes, une fois, et le salon redevient un salon. Pour un matelas gonflable, même réflexe : dépliez-le sur un sol clair avant de le remettre dans son sac.',
          'Si vous trouvez une trace après coup, appelez l’invité sans tarder et sans l’accuser : il a pu repartir avec l’insecte dans sa valise, ou l’avoir apporté sans le savoir. L’information protège les deux foyers, et elle évite que la visite suivante ne remette tout en jeu. L’article [punaises de lit dans le canapé](/blog/punaises-de-lit-canape) montre où regarder quand le mécanisme cache la moitié de l’assise, et comment un canapé peut être conservé après traitement.',
        ],
      },
      {
        t: 'Dix-huit ans dans la même chambre : l’inspection de printemps',
        paras: [
          'Une maison où l’on vit depuis longtemps accumule des certitudes. On sait que le parquet craque, que le volet coince, que « chez nous, il n’y a jamais eu de bêtes ». Or l’insecte ne tient aucun compte de l’ancienneté. Il arrive un jour, dans un sac, et profite précisément des meubles que l’on ne tire plus, comme la commode calée entre deux murs.',
          'Choisissez une date facile à retenir, celle où vous rangez la grosse couette par exemple. Ce matin-là, déshabillez le lit entièrement, dressez le matelas contre le mur et regardez le sommier de face. Passez ensuite aux têtes de lit, aux tables de nuit, au dos des cadres accrochés à portée d’oreiller. L’opération prend une petite heure pour deux chambres. Profitez-en pour laisser quelques centimètres entre le lit et le mur : la prochaine inspection se fera sans pousser de meuble, et vous aurez moins de raisons de la repousser.',
          'Rien trouvé ? Notez-le quelque part avec la date, vous aurez un point de comparaison. Un point noir douteux ? Photographiez-le, frottez-le avec un coton humide, puis reprenez une photo. Nos images de [taches noires sur les draps](/blog/taches-noires-draps-punaises-de-lit) vous serviront de comparaison. Ce rendez-vous annuel ne remplace pas la surveillance après un voyage. Il évite que des mois s’écoulent entre le premier insecte et le premier appel, dans une pièce où l’on dort sans plus rien voir.',
        ],
      },
      {
        t: 'Sous les combles du coteau : la chambre la plus difficile à lire',
        paras: [
          'Vers la forêt, les maisons gagnent une ou deux chambres sous le toit. Les murs y penchent, le lit s’encastre sous la pente, un placard bas court le long de la sablière. La lumière du jour n’atteint pas le fond. Pour une punaise, c’est une succession d’abris à moins d’un mètre du dormeur ; pour vous, c’est la pièce où l’on se cogne la tête en changeant les draps.',
          'Rendez cette chambre lisible. Laissez une main d’espace entre le lit et la pente, remplacez le tapis de laine par un sol nu, sortez les cartons du placard bas. Une ampoule plus forte change déjà l’inspection du soir. Dans le plâtre, les fissures près de la tête de lit doivent être regardées une par une, puis montrées au technicien si elles sont soulignées de sombre.',
          'En cas d’infestation, nous adaptons l’outil au support. La vapeur sèche convient aux assemblages de bois et aux rainures. La neige carbonique, projetée à environ −78 °C, agit sur le matelas et les tissus sans y laisser de résidu. Le fonctionnement de la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) est détaillé à part, pour les curieux. La pente du toit n’empêche pas l’intervention ; prévenez simplement si l’accès se fait par une échelle ou un escalier très étroit. Ce détail compte pour le matériel, et une photo de la montée nous renseigne en une seconde.',
        ],
      },
      {
        t: 'De 15 à 24 ans : premier appartement, premiers meubles, mêmes lessives',
        paras: [
          'La commune compte 2 261 habitants de 15 à 24 ans. Une partie d’entre eux partira vivre ailleurs avec le matelas de la maison et trois étagères données. Ce départ mérite le même soin qu’une rentrée scolaire. Vérifiez ce que vous donnez, puis visitez le futur logement avec une lampe. Le lit fourni dans un meublé a connu d’autres dormeurs ; ses lattes et ses vis racontent son passé. Si quelque chose vous arrête, prenez l’image avant de défaire le premier carton et envoyez-la au loueur.',
          'Le mouvement inverse compte tout autant. Le linge du dimanche, rapporté chez les parents, passe par l’entrée, la chaise de la cuisine, parfois le lit. Convenez d’un seul point de chute, au pied de la machine. Les vêtements supportant 60 °C y passent d’abord. Le sac lui-même se lave ou patiente au congélateur, plié, 72 heures au moins à −20 °C.',
          'Le jour où votre enfant vous annonce qu’il a « des boutons bizarres », demandez une photo du lit, pas seulement du bras. Une [piqûre se confond aisément](/blog/piqures-punaise-puce-ou-moustique-difference) avec une autre, une tache sur une couture bien moins. S’il est locataire, il avertit son propriétaire, qui doit lui fournir un logement exempt de nuisibles. De votre côté, inspectez la chambre où il a dormi en dernier.',
        ],
      },
      {
        t: 'Immeubles des Trente Glorieuses : l’enquête se mène à plusieurs',
        paras: [
          'Plus d’un tiers des résidences principales de Soisy datent des années 1946 à 1970. Dans ces immeubles, les appartements se superposent à l’identique : chambre sur chambre, cuisine sur cuisine. Quand un foyer est repéré chez vous, le premier logement à examiner n’est donc pas celui de la voisine la plus bavarde, mais celui dont la chambre jouxte la vôtre, au-dessus, au-dessous ou derrière la cloison.',
          'Faites circuler une question fermée, à laquelle on répond par oui ou par non : « Avez-vous vu des points noirs sur un matelas ce mois-ci ? » Les réponses vagues disparaissent. Confiez le résultat au syndic, qui a la vue d’ensemble et décide pour les parties communes. Dans le parc social, le gardien ou le bailleur prend ce relais et fixe la matinée des visites. Plus la liste des appartements est précise, plus le **traitement des punaises de lit** reste limité à quelques portes au lieu de s’étirer sur tout l’escalier.',
          'Rappelez un point qui apaise les échanges : selon l’Anses, 11 % des ménages français ont connu ce problème entre 2017 et 2022. Il est donc probable qu’un voisin ait déjà un proche passé par là, et qu’il sache quoi vous répondre. La page consacrée aux [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) reprend les démarches quand l’affaire concerne plusieurs portes.',
        ],
      },
      {
        t: 'Brocante, héritage, trottoir : ce que l’on rentre et ce que l’on laisse',
        paras: [
          'Un guéridon, une pile d’assiettes, une lampe : aucun souci, ces objets se contrôlent en un regard. Le danger grandit avec le rembourrage. Classez vos trouvailles en trois familles. Le dur, lisse et démontable entre après un coup de lampe. Le bois ancien, plein de chevilles et de fentes, attend une inspection minutieuse. Le mou, matelas, pouf ou fauteuil crapaud, reste dehors sauf certitude.',
          'L’héritage brouille ce bon sens, car on ne marchande pas avec les souvenirs. Le lit de la grand-mère a peut-être dormi dix ans dans une maison fermée. L’insecte n’y survit pas indéfiniment, mais plusieurs mois lui sont possibles sans repas. Demandez quand la chambre a servi pour la dernière fois, puis démontez les montants avant de charger la voiture. Les vis rejoignent un petit sac, le sommier voyage à part, et le tout s’arrête d’abord au garage pour être regardé.',
          'Si le meuble vaut le coup et que le doute persiste, faites-le examiner avant qu’il ne touche une chambre. Nous pouvons vous dire sur photo si une tache évoque une punaise ou de l’humidité. Le froid et la vapeur traitent un grand nombre de matières. Le trottoir, lui, garde sa règle simple : un matelas abandonné n’a pas d’histoire connue, donc pas de place chez vous.',
        ],
      },
      {
        t: 'Tenir jusqu’au second passage quand les nerfs lâchent',
        paras: [
          'On parle peu du sommeil. Après plusieurs nuits à guetter la moindre démangeaison, chacun devient irritable, et l’on enchaîne les gestes inutiles : tout relaver, changer de pièce, vider un spray à minuit. Choisissez plutôt deux vérifications par jour, une le matin sur le drap, une le soir le long du matelas. Le reste du temps, laissez la lampe dans le tiroir.',
          'Gardez en tête le rythme de l’insecte, il explique l’attente. Les œufs mettent 7 à 15 jours à éclore, et c’est pour atteindre ces nouvelles larves que nous revenons après 10 à 15 jours. Une piqûre isolée entre les deux visites est donc décevante, pas alarmante. Écrivez-la dans un carnet avec la pièce et l’heure du réveil ; elle orientera la suite. En revanche, des insectes vus chaque soir au même endroit méritent un message sans attendre la date prévue.',
          'Prévenez aussi l’entourage de confiance. Un collègue ou une amie au courant vous évite d’inventer des excuses, et personne ne risque de maladie connue, d’après l’Anses. Si l’anxiété ou les lésions vous gênent, parlez-en à votre médecin. Pour savoir ce qui est normal semaine après semaine, lisez [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit : un traitement à Soisy-sous-Montmorency, vu depuis le canapé-lit du salon',
    intro: 'Situation type : un couple de retraités, un appartement de trois pièces, un convertible déplié pour les vacances de Noël. Les traces sont apparues là, puis dans la chambre.',
    etapes: [
      { t: 'La découverte', x: 'En repliant le lit, le mari voit une bête sombre courir sur la sangle. Il la photographie, laisse le mécanisme ouvert et compose le 07 68 07 72 19.' },
      { t: 'L’échange', x: 'Nous confirmons l’insecte, demandons qui a dormi où et depuis quand. Le devis part ensuite par écrit, pour deux pièces, avec les deux passages compris.' },
      { t: 'La mise en ordre', x: 'Les coussins restent dans le salon. Seuls les draps voyagent, dans un sac, vers une machine à 60 °C. Une fille du couple vient aider pour les placards bas. Elle repart sans rien emporter, et suspend son manteau dans l’entrée pendant toute l’après-midi.' },
      { t: 'La visite', x: 'Le technicien déplie, démonte ce qui peut l’être et traite les deux pièces. Il termine par les plinthes du couloir, chemin probable entre salon et chambre, et désigne au couple les trois endroits à surveiller.' },
      { t: 'La reprise', x: 'Dix à quinze jours plus tard, nouvelle inspection complète et nouveau traitement des zones utiles. Le mécanisme du convertible est rouvert et suivi sangle après sangle. Le couple remet alors ses notes de la quinzaine.' },
      { t: 'La tranquillité retrouvée', x: 'L’attestation est rangée, la garantie court pendant un an. Aux vacances suivantes, le convertible est inspecté avant et après les petits-enfants.' },
    ],
  },
  choisir: {
    titre: 'Entreprise punaises de lit à Soisy-sous-Montmorency : six vérifications avant de donner votre accord',
    intro: 'L’urgence pousse à dire oui au premier numéro venu. Accordez-vous dix minutes : ces points se contrôlent sans connaissance technique. Notez les réponses sur une feuille, avec le nom de la personne et l’heure de l’appel.',
    criteres: [
      { t: 'L’identification précède la vente', x: 'On doit d’abord vous demander une photo ou une description. Proposer un traitement des punaises de lit sans savoir quel insecte vit chez vous n’a pas de sens.' },
      { t: 'Le prix ne dépend pas du jour', x: 'Demandez le tarif d’un samedi soir. Le nôtre est le même qu’un mardi matin, soirs et week-ends compris.' },
      { t: 'La certification se montre', x: 'Pour appliquer un insecticide professionnel, il faut le Certibiocide. Un exterminateur qui le détient n’hésite pas à le sortir de son dossier.' },
      { t: 'Le devis nomme les pièces', x: '« Appartement » ne suffit pas. Salon, chambre, couloir : chaque zone à traiter doit apparaître, avec la méthode retenue. Vous pourrez ainsi comparer deux offres sur la même base.' },
      { t: 'Le retour est écrit', x: 'Une société de désinsectisation sérieuse programme la seconde visite d’emblée. Vérifiez qu’elle ne fera l’objet d’aucune facture à part. Demandez aussi ce qui sera revu ce jour-là : les foyers trouvés, mais également les pièces restées calmes.' },
      { t: 'La fin de chantier laisse une trace', x: 'Attestation datée et garantie d’un an chez nous : deux papiers à garder avec les documents de la maison.' },
    ],
  },
  faq: [
    { q: 'Un canapé-lit utilisé deux fois par an peut-il être infesté ?', a: 'Oui, car une punaise adulte supporte plusieurs mois sans repas. Elle peut attendre dans les sangles ou le mécanisme, ou gagner la chambre voisine. Inspectez le convertible avant chaque séjour d’un proche et juste après. Une tache sombre sur la toile ou une mue dans l’articulation suffit pour nous envoyer une photo.' },
    { q: 'Les chevaux de l’hippodrome peuvent-ils transporter des punaises de lit ?', a: 'Rien ne justifie de les soupçonner : la punaise de lit s’installe près des personnes qui dorment, pas dans une écurie ni sur un animal. Elle voyage surtout dans les bagages et les meubles. Si vous êtes piqué après une journée aux courses, cherchez plutôt du côté de votre literie ou d’un séjour récent.' },
    { q: 'Faut-il démonter une bibliothèque installée derrière le lit ?', a: 'Pas avant l’avis du technicien. Retirez seulement les livres placés à hauteur d’oreiller, feuilletez-les dans la chambre et mettez-les en sac fermé. Éclairez ensuite les trous de taquets et l’arrière des tablettes. Démonter le meuble trop tôt pourrait disperser des insectes vers une autre pièce de l’appartement.' },
    { q: 'Mes petits-enfants viennent dimanche : dois-je annuler ?', a: 'Pour un déjeuner, non : la punaise de lit pique surtout la nuit, près d’un couchage. Évitez en revanche la sieste et la nuit sur place jusqu’à la fin des deux passages. Suspendez les manteaux dans l’entrée, loin des chambres, et gardez les sacs fermés. Prévenez simplement leurs parents.' },
    { q: 'Peut-on traiter seulement le salon à Soisy-sous-Montmorency ?', a: 'Oui, si l’inspection montre que les autres pièces sont saines. Nous examinons néanmoins la chambre et le passage entre les deux, car un dormeur suffit à attirer l’insecte. Le devis mentionne les zones traitées. Si une trace apparaît ailleurs avant le second passage, signalez-la pour que le plan soit ajusté.' },
    { q: 'Comment savoir si une vieille tache est encore active ?', a: 'Nettoyez-la, photographiez l’endroit propre et revenez chaque matin pendant deux semaines. Une marque nouvelle indique une activité récente ; une surface restée nette est plutôt rassurante. Complétez en inspectant les coutures et les lattes. Au moindre doute, une détection canine est possible sur devis, avant de décider d’un traitement.' },
  ],
}
export default plus
