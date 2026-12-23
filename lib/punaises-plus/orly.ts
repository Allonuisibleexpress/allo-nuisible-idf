import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94054',
  signes: {
    titre: 'À quoi ressemble une punaise de lit à Orly : six contrôles, comme avant un embarquement',
    intro: 'Un bon contrôle suit toujours le même ordre et ne saute aucune étape. Lit, cadre, mur, bagage : passez ces six points un par un dans votre appartement orlysien, sans courir d’une pièce à l’autre.',
    items: [
      'Fine comme un ticket quand elle est à jeun, bombée après avoir piqué. Glissez la lampe sous la traverse centrale d’un **lit superposé**, là où deux barres se rejoignent.',
      'Du jaune pâle au brun clair selon leur âge. Sur un matelas posé au sol, elles se tiennent dessous, au bord, contre la plinthe : relevez-le en entier contre le mur.',
      'Pondus par petites séries, jamais au milieu du drap. Ouvrez les fermetures des coussins, examinez l’envers des étiquettes et les nœuds des sangles du sommier.',
      'Un drap foncé les cache. Installez une taie blanche pendant une semaine : dans un logement des **Tilleuls** comme dans un pavillon des Sentiers, elle parlera pour vous.',
      'Chez l’enfant, on les découvre au moment de l’habillage. Regardez aussi son frère ou sa sœur de chambre, même si l’autre ne se plaint de rien.',
      'Taches, coques vides, insectes de toutes tailles : la cachette principale est là. Signalez-la du doigt sur une photo, elle donnera au technicien son point de départ.',
    ],
  },
  chiffres: {
    titre: 'Orly, ville de familles : les nombres à connaître avant de traiter des punaises de lit',
    intro: 'Dans un logement où l’on vit à cinq ou six, il y a plus de lits, plus de linge et moins de pièces de repli. L’Insee confirme ce portrait et le complète avec des centaines de chambres occupées pour une seule nuit.',
    lignes: [
      { i: 'Habitants de moins de 15 ans', v: '5 628, soit 22,8 %', x: 'Des chambres partagées, des doudous, des cartables : la préparation commence à hauteur d’enfant.' },
      { i: 'Familles monoparentales', v: '1 618, soit 16,4 % des ménages', x: 'Un seul adulte pour les lessives, les sacs et les démarches. La liste de préparation doit rester courte.' },
      { i: 'Couples avec enfant(s)', v: '3 056, soit 31,1 % des ménages', x: 'Presque un foyer sur trois. Demandez-vous qui dort où, y compris les nuits de cauchemar.' },
      { i: 'Logements HLM loués vides', v: '4 103, soit 42,0 % des ménages', x: 'Le bailleur connaît les plans du bâtiment, les colonnes et les locataires voisins : son aide change tout.' },
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '547, dans 2 établissements', x: 'Dont un hôtel de 393 chambres. On y dort avant un vol, la valise ouverte à cinq heures du matin.' },
      { i: 'Logements achevés de 2006 à 2020', v: '2 383, soit 24,5 %', x: 'Un quart du parc ou presque. On y trouve des rails, des coffrages et des lits coffres à inspecter.' },
      { i: 'Logements achevés de 1946 à 1970', v: '2 981, soit 30,6 %', x: 'La plus grande part du parc actuel : murs épais, passages de tuyaux, portes palières à surveiller.' },
      { i: 'Trois-pièces', v: '3 218, soit 32,9 %', x: 'Deux chambres pour toute une famille, et un salon qui en devient une troisième dès vingt et une heures.' },
      { i: 'Maisons', v: '2 115, soit 20,4 %', x: 'Des extensions, des combles, un ancien garage converti : cherchez les lits que le plan ne montre pas.' },
    ],
    note: 'Valeurs publiées par l’Insee : recensement 2023, et 1er janvier 2026 pour l’hôtellerie. Elles servent à comprendre comment on habite la ville. Personne ne publie, à l’échelle communale, un décompte des logements infestés ; les études nationales sont résumées dans notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Orly, logement par logement : où chercher les punaises de lit et comment les traiter',
    intro: 'Comptez vos couchages avant de compter vos mètres carrés. Un petit appartement avec six lits demande plus de travail qu’un grand séjour vide. Trouvez la ligne la plus proche, puis notez votre propre total dans la marge.',
    lignes: [
      { l: 'Quatre-pièces familial au grand ensemble', risque: 'Lits superposés, matelas de secours, canapé du salon', methode: '**Froid** sur tous les couchages, puis protocole mixte si besoin', preparer: 'Dresser la liste des dormeurs et de leurs lits' },
      { l: 'Appartement avec enfants dans le salon la nuit', risque: 'Banquette, tapis, couettes empilées le jour', methode: '**Cryogénie** sur l’assise et les textiles épais', preparer: 'Ranger chaque couette dans un sac à son nom' },
      { l: 'Maison ancienne de Grignon ou des Sentiers', risque: 'Doublage de mur, escalier, chambre sous le toit', methode: '**Vapeur sèche** le long des bois, contrôle de l’extension', preparer: 'Rendre accessible la trappe des combles' },
      { l: 'Logement récent du Fer à Cheval', risque: 'Rail de placard, lit coffre, moquette d’entrée', methode: 'Neige carbonique et vapeur, sans démontage lourd', preparer: 'Sortir les valises du dressing et les ouvrir' },
      { l: 'Maison partagée entre deux foyers', risque: 'Buanderie commune, palier, canapé des grands-parents', methode: 'Inspection des deux étages, traitement coordonné', preparer: 'Choisir une seule personne pour donner les accords' },
      { l: 'Chambre d’hôtel de transit', risque: 'Banquette, porte-bagages, rideau occultant', methode: 'Froid, contrôle des chambres mitoyennes', preparer: 'Conserver la chambre fermée, literie en place' },
    ],
    fin: 'Le nombre de lits ne fait pas grimper le prix à lui seul : l’étendue et l’accès comptent aussi. Pour un studio ou un T1, le départ est à 290 € TTC. Au-dessus, un devis gratuit fixe le montant, et la page [tarifs des punaises de lit](/tarifs/punaises-de-lit) explique le calcul.',
  },
  guide: {
    titre: 'Grande famille, longs voyages, lits partagés : le guide d’Orly contre les punaises de lit',
    intro: 'Pas de conseils de catalogue ici. Des chambres où l’on dort à trois, des retours d’été chargés, une école qui commence à huit heures trente : partons de la vie telle qu’elle est.',
    blocs: [
      {
        t: 'Trois enfants, une chambre, des lits superposés : par quoi commencer',
        paras: [
          'La couchette du bas profite rarement de la lumière du plafond. C’est pourtant là que l’examen débute. Allongez-vous à la place de l’enfant, lampe en main, et regardez le dessous du lit supérieur. Vous verrez les lattes, les vis, les étiquettes de montage : tout ce que l’insecte apprécie et que l’on n’aperçoit jamais debout. Passez ensuite à l’échelle et aux barrières, creuses sur certains modèles.',
          'Ne changez pas les enfants de pièce au premier bouton. L’un irait avec les parents, l’autre au salon, et vous auriez trois endroits à traiter au lieu d’un. Gardez chacun dans son lit, éloignez le meuble du mur, remontez les couettes qui touchent le sol. Un drap clair par couchage permet de savoir lequel est visité.',
          'Expliquez la situation avec des mots simples : « Un petit insecte s’est caché dans le lit, un technicien vient le chercher. » Pas de honte, pas de monstre. Les plus grands peuvent aider en mettant leurs peluches dans un sac et en collant une étiquette. Pendant un traitement des punaises de lit, la chambre redevient libre dès que le technicien le confirme. Pour les couchages d’enfants, nous privilégions le froid et la vapeur, sans insecticide sur le matelas, et nous montrons au parent ce qui a été fait lit par lit.',
        ],
      },
      {
        t: 'Un mois au pays, trois valises pleines : réussir le retour',
        paras: [
          'On revient avec des tissus, des couvertures offertes, des vêtements prêtés aux cousins. L’appartement est petit, tout le monde a sommeil, et la plus grosse valise finit ouverte sur le lit des parents. Décidez avant le départ de ce qui se passera au retour : un drap étalé près de la baignoire, deux rouleaux de sacs, la machine vide. À l’arrivée, il n’y aura plus rien à inventer.',
          'Traitez d’abord les vêtements portés et les pyjamas, à 60 °C si la matière l’accepte. Les cadeaux encore emballés attendent leur tour. Les étoffes fragiles se placent au congélateur, en paquets minces, à −20 °C pendant 72 heures au moins. Aspirez l’intérieur des valises, insistez sur les roulettes et la doublure, videz le bac dehors.',
          'Le guide pour [laver, congeler ou isoler ses vêtements](/blog/traiter-vetements-punaises-de-lit) détaille chaque matière. Prévenez aussi la famille qui vous a reçus si vous découvrez l’insecte. Un appel gentil vaut mieux qu’un silence de six mois, et ils sauront où regarder. Chez vous, gardez l’œil ouvert pendant un mois. Des boutons à la rentrée peuvent venir d’un moustique tardif : [ces comparaisons](/blog/piqures-punaise-puce-ou-moustique-difference) évitent de conclure trop vite.',
        ],
      },
      {
        t: 'Dormir près des pistes avant un vol : quand l’hôtel ne dure que cinq heures',
        paras: [
          'Avec 547 chambres recensées, Orly reçoit des voyageurs qui se couchent tard et partent avant le jour. À minuit, personne n’a envie de retourner un matelas. Contentez-vous de l’essentiel : bagages dans la salle de bains, vêtements sur un cintre, un coup de lampe à la tête du lit. Trois gestes, moins de temps qu’il n’en faut pour régler le réveil.',
          'Le matin, vérifiez ce que vous emportez. Le chargeur branché derrière la table, le pyjama en boule, la peluche de la petite : ces oublis obligent à rouvrir la valise sur le lit. Refermez-la avant d’allumer la télévision. Si vous voyez un insecte, photographiez-le et signalez-le au comptoir, même quand la navette attend. Le client du soir vous devra une nuit tranquille.',
          'Vous gérez un établissement ? La rotation rapide joue contre vous, car un voyageur parti à cinq heures n’écrira peut-être jamais. Comptez donc sur vos équipes plutôt que sur les plaintes. Une fiche par chambre, une lampe par chariot, une personne qui décide de fermer. Notre méthode de recherche dans les détails électriques d’un hôtel est montrée dans [ce cas filmé](/blog/punaises-de-lit-introuvables-goulotte-hotel).',
        ],
      },
      {
        t: 'Laver pour six sans y passer la semaine',
        paras: [
          'La consigne « lavez tout à 60 °C » décourage quand la corbeille déborde déjà. Elle est d’ailleurs mal comprise. Tout ne doit pas être lavé avant la première visite. Priorité aux draps, aux pyjamas et aux vêtements rangés contre un lit. Les manteaux de l’entrée, le linge de table et les affaires d’une autre saison attendent leur tour, dans des sacs fermés.',
          'Organisez une chaîne avec deux couleurs de sacs. Le premier reçoit le linge à traiter, le second le linge sorti propre et sec. Ils ne se croisent jamais. Une chambre par jour suffit. Un adulte charge, un adolescent plie, le plus jeune colle les étiquettes. Notez sur le couvercle de la machine quelle pièce est terminée.',
          'Une laverie avec de grands tambours peut absorber le week-end entier en deux heures. Arrivez avec des sacs noués, repartez avec des sacs neufs. Pour les couettes trop épaisses, demandez-nous avant de forcer le programme : la neige carbonique traite aussi des textiles volumineux. Et si l’argent manque pour laver davantage, dites-le franchement. Nous établirons un ordre réaliste, plutôt qu’une liste parfaite que personne ne pourrait suivre.',
        ],
      },
      {
        t: 'Dans le grand ensemble : devenir le relais de son escalier',
        paras: [
          'À la Pierre au Prêtre, aux Hautes Bornes ou à Calmette, une montée réunit des familles qui n’ont ni les mêmes horaires ni parfois la même langue. Un courrier du bailleur, glissé parmi les publicités, passe à la trappe. Un voisin qui sonne et montre la photo de l’insecte se fait comprendre. Ce rôle ne demande aucune compétence, seulement un peu de tact.',
          'Restez dans les limites : vous transmettez une information, vous n’inspectez pas chez les gens. Proposez à chacun d’écrire lui-même au bailleur, ou de signer un message commun. Notez les logements où personne ne répond. Le jour de la visite, ce relevé fait gagner du temps aux techniciens et évite de laisser une porte de côté.',
          'Un appartement peut être traité pendant que son voisin est contrôlé. Nous indiquons alors dans le compte rendu les endroits par lesquels l’insecte passe : tour de tuyau, seuil, boîtier électrique. Après un traitement des punaises de lit, le bailleur sait où faire poser un joint. Il doit par ailleurs un logement exempt de nuisibles à chaque locataire. Cas concrets et modèle de démarche : [les punaises en HLM](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Deux foyers sous un même toit : la maison qui s’est agrandie avec le temps',
        paras: [
          'Des centaines de pavillons orlysiens datent de la première moitié du siècle dernier. On a rehaussé un toit, fermé une véranda, transformé le garage pour un fils et sa compagne. Chaque ajout a créé une jonction, donc une fente. Deux familles y vivent, avec deux cuisines peut-être, mais une seule machine à laver et un couloir où les enfants courent.',
          'Quand l’un des foyers découvre l’insecte, l’autre propose son aide et emporte du linge. Mauvaise idée, bonne intention. Définissez d’abord une frontière : ce qui reste à l’étage touché, ce qui peut circuler, qui utilise la buanderie et à quel moment. Décidez aussi qui garde les enfants le jour de la visite, et dans quelle moitié de la maison. Un simple panier posé sur la première marche sert de poste de douane.',
          'Pour l’inspection, montrez-nous la maison telle qu’elle s’est construite. Le mur de l’ancienne façade, désormais au milieu du salon, garde parfois un vide derrière son habillage. La chambre au-dessus de la véranda communique avec les combles. Nous examinons les deux logements, puis nous chiffrons ensemble ou séparément selon qui paie. Le traitement des punaises de lit suit ensuite ces jonctions, une par une. L’attestation peut être établie au nom de chaque foyer.',
        ],
      },
      {
        t: 'Matelas au sol, lit de fortune : faire mieux avec peu',
        paras: [
          'Un enfant de plus, un proche qui s’attarde, un lit cassé : le matelas descend sur le lino « en attendant ». Contre la plinthe, sans air dessous, il offre à l’insecte un chemin direct et prive la famille de tout contrôle visuel. Le dos y gagne aussi, soit dit en passant. Relevez-le chaque matin, dressez-le côté fenêtre, balayez l’emplacement. Le geste prend une minute et montre aussitôt la moindre trace.',
          'Un cadre métallique simple, avec quatre pieds et peu de vis, représente un vrai progrès. Achetez-le neuf ou vérifiez-le barre par barre avant de le monter. Refusez en revanche le sommier déposé devant l’immeuble, même s’il semble tomber à pic. L’Anses place les meubles d’occasion et la vie en logement partagé parmi les facteurs de risque.',
          'Ne dépensez pas le budget de la semaine en aérosols. L’Anses estime à 866 € par an le coût moyen supporté par un foyer touché, et une part de cette somme part en achats qui ne règlent rien. Un traitement des punaises de lit bien conduit associe repérage, froid ou vapeur, produit ciblé si besoin, et un second passage. Commencez par une photo : l’identification ne coûte rien.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un appartement familial d’Orly : le plan de vol en six étapes',
    intro: 'Situation type : deux parents, quatre enfants, un T4 au troisième étage. Les plus jeunes ont des boutons depuis le retour des vacances et le bailleur vient d’être prévenu.',
    etapes: [
      { t: 'Le signalement', x: 'Deux photos du lit superposé, envoyées au 07 68 07 72 19 par WhatsApp. On nous indique six dormeurs, un canapé et les horaires de l’école.' },
      { t: 'L’accord sur le prix', x: 'Le devis gratuit énumère les pièces. Le bailleur en reçoit une copie, demande un contrôle chez deux voisins et donne son feu vert.' },
      { t: 'Trois jours de lessive', x: 'Une chambre par jour, sacs de deux couleurs, étiquettes collées par les enfants. Les jouets en plastique restent dans leur caisse.' },
      { t: 'La grande visite', x: 'Pendant la classe, nous traitons les couchages l’un après l’autre, puis le canapé. Le parent présent reçoit les consignes pour la nuit.' },
      { t: 'Le contrôle programmé', x: 'Dix à quinze jours ensuite, nouvelle intervention sans supplément. Les draps blancs ont servi de témoins : on sait où regarder.' },
      { t: 'L’atterrissage', x: 'Attestation remise à la famille et au bailleur. Pendant un an, la garantie prend le relais si une pièce traitée montre de nouveau des signes.' },
    ],
  },
  choisir: {
    titre: 'Entreprise anti punaises de lit à Orly : les six garanties à réclamer avant le rendez-vous',
    intro: 'Au téléphone, demandez un nom et prenez des notes. Une société de désinsectisation claire accepte que vous rappeliez le lendemain, après avoir relu ses réponses en famille.',
    criteres: [
      { t: 'Le nombre de lits pris en compte', x: 'Tous les couchages figurent-ils dans le devis, matelas de secours compris ? Un oubli à cette étape se paie plus tard.' },
      { t: 'La somme à payer', x: 'Un studio ou un T1 démarre à **290 € TTC**. Pour une surface familiale, le devis gratuit donne le total, connu avant notre arrivée.' },
      { t: 'Le Certibiocide', x: 'L’exterminateur doit posséder ce certificat pour employer un insecticide professionnel. Lisez-le, il n’y a aucune gêne à le demander.' },
      { t: 'Des consignes compréhensibles', x: 'Une liste courte, avec des priorités. Demandez une explication de vive voix si quelqu’un dans la famille lit mal le français.' },
      { t: 'Une urgence traitée sans surcoût', x: 'Soirs et week-ends restent au même prix. Exposez la situation, un nourrisson ou un départ proche, et nous cherchons un créneau adapté.' },
      { t: 'Une fin de chantier documentée', x: 'Deux passages compris, une attestation datée, une garantie d’un an. Le bailleur réclamera ces papiers : autant les prévoir.' },
    ],
  },
  faq: [
    { q: 'Mes enfants dorment à trois dans la même chambre : faut-il les séparer ?', a: 'Non, gardez-les dans leur chambre jusqu’à la visite. Les répartir dans l’appartement peut déplacer l’insecte vers d’autres couchages. Éloignez les lits des murs, installez des draps clairs et évitez que les couettes touchent le sol. Un seul enfant piqué ne signifie pas que les autres lits sont propres : tous seront contrôlés.' },
    { q: 'Puis-je rapporter des punaises de lit dans des tissus ou des tapis achetés en voyage ?', a: 'C’est possible si ces objets ont été stockés près de couchages infestés. Ouvrez-les sur un drap clair, loin des chambres, et regardez les plis et les coutures. Lavez à 60 °C ce qui le supporte ; sinon, un congélateur à −20 °C pendant 72 heures au moins convient aux petits textiles. Un grand tapis se montre à un professionnel.' },
    { q: 'La sieste à l’école maternelle présente-t-elle un risque ?', a: 'Il reste limité, car les couchettes sont utilisées peu de temps et dans une pièce surveillée. Un transport accidentel par une couverture ou un doudou peut cependant arriver. Si votre enfant est touché, informez discrètement la direction. Envoyez un doudou lavé, dans une pochette, et continuez de chercher l’origine d’abord dans la chambre de la maison.' },
    { q: 'Comment faire si je ne peux pas laver tout mon linge en une fois ?', a: 'Commencez par les draps, les pyjamas et ce qui touche les lits. Fermez le reste dans des sacs, avec la pièce d’origine notée dessus. Vous laverez la suite entre les deux passages, selon nos indications. L’erreur serait de mélanger propre et suspect dans la même corbeille, même pour quelques heures seulement.' },
    { q: 'Une punaise trouvée dans une valise vide veut-elle dire que tout le logement est infesté ?', a: 'Non, il peut s’agir d’un insecte isolé. Capturez-le avec du ruban adhésif, photographiez-le et enfermez la valise dans un grand sac. Contrôlez ensuite les lits situés à proximité, une fois par semaine pendant un mois. Si vous voyez des taches, des œufs ou un second insecte, envoyez-nous les images pour prévoir une inspection.' },
    { q: 'Le bailleur peut-il traiter un appartement sans contrôler ceux d’à côté ?', a: 'Il le peut, mais le résultat risque de ne pas durer si l’insecte circule entre logements. Demandez par écrit que les appartements mitoyens, du dessus et du dessous soient au moins inspectés. Joignez les observations de vos voisins avec leur accord. En cas de désaccord persistant, Info logement indigne répond au 0806 706 806.' },
  ],
}
export default plus
