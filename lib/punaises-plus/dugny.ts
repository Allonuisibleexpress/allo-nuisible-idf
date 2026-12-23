import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93030',
  signes: {
    titre: 'Punaises de lit à Dugny : les indices à lire dans un appartement ancien ou tout juste livré',
    intro: 'Dans une chambre neuve, la moindre tache saute aux yeux ; dans un appartement habité depuis vingt ans, il faut savoir où regarder. Ces six descriptions fonctionnent dans les deux cas.',
    items: [
      'Son corps aplati lui permet de tenir dans une fente que l’on jurerait trop mince. Dans un immeuble neuf, cherchez-la entre la plinthe et le revêtement de sol, là où le joint manque.',
      'Leur corps translucide laisse voir le dernier repas, un point rouge au centre. Sur un lit d’enfant à barreaux pleins, éclairez les vis dissimulées sous les pastilles.',
      'Chacun mesure un millimètre et tient par une sorte de vernis. Dans l’**Eguillez**, les vieilles plinthes peintes plusieurs fois présentent des écailles qui les cachent parfaitement.',
      'Un trait de points sombres le long d’une latte, comme une ligne de code barrée. Sur un canapé d’angle, contrôlez la fixation métallique qui relie les deux morceaux.',
      'Visage, cou, mains : tout ce qui dépasse de la couette. Si les marques s’arrêtent lors d’un séjour ailleurs et reprennent au retour, le lit de la maison devient le premier suspect.',
      'Le jour où vous voyez tout à la fois, insectes, enveloppes vides, œufs et taches, prenez une photo large. Elle aide à mesurer l’étendue mieux qu’un gros plan.',
    ],
  },
  chiffres: {
    titre: 'Dugny en chiffres : ce que l’Insee apprend à qui redoute les punaises de lit',
    intro: 'Peu de maisons, de longs baux, des logements de fonction et un quartier qui se remplit : la commune a une composition singulière en Seine-Saint-Denis. Chaque donnée ci-dessous renvoie à un geste.',
    lignes: [
      { i: 'Appartements', v: '4 236, soit 91,1 % des logements', x: 'Ils étaient 3 811 en 2017. La ville grandit en hauteur, avec des voisins au-dessus, au-dessous et sur les côtés.' },
      { i: 'Ménages logés gratuitement', v: '434, soit 9,9 %', x: 'Une proportion rare, à rapprocher des logements de fonction. Le mobilier et les occupants y changent au gré des affectations.' },
      { i: 'Ancienneté de ces ménages', v: '5,1 ans en moyenne', x: 'Contre 16,4 ans chez les locataires HLM : la remise des clés revient plus vite, l’inspection aussi.' },
      { i: 'Locataires HLM', v: '2 810 ménages, soit 64,1 %', x: 'Près de deux foyers sur trois. L’action groupée passe par le bailleur, qui peut ouvrir plusieurs portes la même semaine.' },
      { i: 'Appartements et maisons de trois pièces', v: '1 628, soit 37,1 % des résidences principales', x: 'Le logement type de la ville : deux chambres, un séjour, un couloir. L’inspection suit toujours ce trajet.' },
      { i: 'Couples avec enfants', v: '1 432, soit 32,5 % des ménages', x: 'Des lits qui changent de taille tous les cinq ans, donc des achats, des dons et des livraisons.' },
      { i: 'Habitants de moins de 15 ans', v: '2 883, soit 24,6 %', x: 'Un quart de la population, ou presque. Les nuits chez les copains font partie de la surveillance.' },
      { i: 'Logements achevés de 1946 à 1970', v: '1 407, soit 32,9 %', x: 'La période de la reconstruction. Des appartements superposés, identiques, où la même gaine dessert la même chambre.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 122 chambres', x: 'Classé quatre étoiles. Le confort n’empêche pas une valise d’arriver occupée.' },
    ],
    note: 'Source unique : l’Insee, recensement de la population 2023 et capacité hôtelière au 1er janvier 2026. Ces tableaux ignorent tout de la punaise de lit, et nous ne leur faisons pas dire le contraire. Les ordres de grandeur nationaux se trouvent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Logement neuf, de fonction ou familial : traiter les punaises de lit à Dugny',
    intro: 'Six situations dugnysiennes, de l’immeuble de brique au quartier hérité des Jeux. La troisième colonne indique notre choix habituel, à confirmer sur place.',
    lignes: [
      { l: 'Appartement livré il y a quelques mois', risque: 'Literie apportée, canapé, joints de plinthe', methode: '**Cryogénie** ciblée sur les meubles, vapeur au bas des cloisons', preparer: 'Garder les bons de livraison des meubles récents' },
      { l: 'Trois-pièces de la reconstruction', risque: 'Deux chambres voisines, placard du couloir', methode: 'Protocole **mixte**, contrôle au-dessus et au-dessous', preparer: 'Repérer sur quel mur passe la gaine' },
      { l: 'Logement de l’Eguillez', risque: 'Plinthes écaillées, parquet, encadrements', methode: '**Vapeur sèche** lente, froid pour les matelas', preparer: 'Ne pas gratter la peinture avant la visite' },
      { l: 'Logement de fonction meublé ou non', risque: 'Lit laissé, armoire métallique, cantine', methode: 'Froid sur la literie, attestation pour le service gestionnaire', preparer: 'Dater l’entrée et la sortie des occupants successifs' },
      { l: 'Chambre d’adolescent', risque: 'Lit bas, vêtements au sol, fauteuil de jeu', methode: 'Neige carbonique, puis inspection des autres chambres', preparer: 'Remplir trois sacs avec lui : à laver, propre, à regarder' },
      { l: 'Chambre d’hôtel ou location pendant le salon', risque: 'Banquette, panneau capitonné, dressing ouvert', methode: 'Traitement par le froid, chambres mitoyennes contrôlées', preparer: 'Suspendre la réservation suivante' },
    ],
    fin: 'Il manque votre cas ? Un message avec la surface, l’étage et une photo du lit nous permet d’adapter. Et si l’on vous a conseillé de sortir la literie pour en finir, prenez deux minutes pour lire [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) avant de descendre.',
  },
  guide: {
    titre: 'Dugny sans punaises de lit : sept situations, de la livraison des clés à la soirée pyjama',
    intro: 'La commune accueille des arrivants, des militaires en mutation, des familles installées depuis longtemps et des voyageurs. Voici ce que chacun peut faire, à son échelle.',
    blocs: [
      {
        t: 'Un immeuble qui sent encore la peinture n’est pas protégé pour autant',
        paras: [
          'Au quartier de l’ancien village des médias, on entre dans des murs blancs, des angles nets, des sols sans rayure. Aucune fissure, aucun passé. On se dit que la punaise de lit appartient aux vieux immeubles, et l’on baisse la garde au moment précis où toute une cage d’escalier emménage en même temps. Chacun apporte sa literie, son histoire et son canapé.',
          'Dans un logement neuf, l’insecte se contente de peu. La charnière d’un sommier, le rail d’un rideau, le vide derrière une plinthe pas encore jointée. Profitez de l’état des lieux de livraison pour signaler ces fentes : **un joint manquant est un petit défaut de finition et un vrai refuge**. Demandez sa reprise en même temps que celle de la porte qui frotte.',
          'Côté organisation, montez les lits avant tout le reste et inspectez-les nus, sans drap. Gardez les cartons ouverts dans le séjour, jamais empilés contre un matelas. Pendant le premier mois, un tour de lampe hebdomadaire suffit ; il correspond à peu près au temps qu’il faut à un œuf pour devenir adulte dans une chambre tempérée, comme l’explique notre page sur le [cycle de vie](/blog/cycle-de-vie-punaise-de-lit). Et si vous découvrez quelque chose, parlez-en à vos nouveaux voisins sans attendre la fête de l’immeuble. Ils sont dans la même situation que vous, avec les mêmes murs et les mêmes doutes, et un traitement des punaises de lit réalisé tôt, dans des pièces encore peu meublées, reste léger.',
        ],
      },
      {
        t: 'Le camion livre un matelas et repart avec l’ancien : les dix minutes à surveiller',
        paras: [
          'L’enfant passe du lit à barreaux au lit de quatre-vingt-dix, les parents s’offrent enfin un vrai sommier. Le jour de la livraison, deux personnes montent, déballent, proposent de reprendre l’ancien couchage. Tout va très vite, et c’est normal. Mais une camionnette qui récupère des matelas usagés transporte aussi ce qu’ils contiennent.',
          'Vérifiez que votre commande arrive **sous un emballage intact, fermé sur les six faces**. Une déchirure au passage de l’ascenseur ne pose pas de problème ; un plastique ouvert depuis le dépôt, si. Dans ce cas, inspectez les coutures avant de signer et notez la réserve sur le bon. Déballez ensuite dans la pièce de destination, et pas sur le palier où patiente l’ancien matelas.',
          'Pour celui qui part, posez-vous une question simple : pourquoi le remplacez-vous ? S’il est seulement creusé, il peut descendre dans une housse. S’il vous a valu des piqûres, arrêtez tout. Un lit neuf installé dans une chambre infestée le sera à son tour, et vous aurez payé deux fois. Faites confirmer l’insecte par photo, laissez le vieux matelas en place, traitez la chambre, puis décidez. Le froid permet de conserver un couchage encore en bon état. Le livreur, lui, peut revenir plus tard ; un simple appel au magasin suffit pour déplacer la date.',
        ],
      },
      {
        t: 'Logement de fonction : arriver avec sa cantine, repartir avec ses seuls effets',
        paras: [
          'Une affectation, un appartement attribué, un départ quelques années après. À Dugny, 434 ménages sont logés gratuitement, une part élevée pour une commune de cette taille. Le logement change de mains sans agence ni visite, et l’on y retrouve parfois un lit, une table, une armoire de service. Leur dernier utilisateur est déjà loin.',
          'Le jour de l’entrée, traitez ces meubles comme des inconnus polis. Retournez le matelas s’il est resté, éclairez l’intérieur de l’armoire, secouez l’étagère. **Faites inscrire l’état de la literie sur le procès-verbal de remise des clés.** Si la cantine ou les sacs ont voyagé d’un hébergement collectif à l’autre, videz-les entièrement dans l’entrée, sur un sol dur, avant de rejoindre la chambre.',
          'Au départ, refaites le même exercice dans l’autre sens. Vous ne souhaitez ni emporter de passager, ni laisser au suivant une mauvaise surprise. En cas de trace, le service qui gère le logement doit être informé par écrit ; il pourra commander l’intervention et conserver l’attestation. Nos techniciens s’adaptent aux contraintes d’accès et aux horaires décalés, y compris le dimanche. Pour des chambres collectives, on avance une pièce après l’autre afin que chacun garde un endroit où dormir. Un véhicule sans marquage particulier est possible, il suffit de le préciser en fixant la date.',
        ],
      },
      {
        t: 'Douze ans, une soirée pyjama, sept sacs de couchage',
        paras: [
          'Le salon est libéré, la pizza commandée, les duvets s’alignent comme des sardines. Pour les enfants, c’est la nuit de l’année. Pour un insecte coincé dans une couture, ce serait un changement d’adresse tout trouvé. Pas question d’annuler les anniversaires dans une ville où un habitant sur quatre a moins de quinze ans ; il suffit de penser à l’avant et à l’après.',
          'Quand vous recevez, réservez un coin du séjour aux affaires et un autre aux couchages. Les sacs restent fermés entre les deux. **Au matin, chaque duvet repart dans sa propre housse**, sans passer par la pile commune. Aspirez, lavez les plaids prêtés, regardez les coussins du canapé. Dix minutes, pendant que les derniers terminent leur bol.',
          'Quand votre enfant est invité, glissez dans son sac un drap clair, plus facile à laver à 60 °C qu’une couette épaisse. Au retour, le duvet va à la machine si son étiquette l’accepte, sinon il s’aère suspendu, loin des lits, après un examen des fermetures. Il se peut qu’un parent vous appelle un jour, embarrassé, pour annoncer qu’il a trouvé des punaises. Remerciez-le vraiment. Son appel vaut toutes les précautions du monde, et c’est ainsi que l’on arrête une chaîne avant qu’elle ne traverse la classe. Prévenez à votre tour, brièvement, sans citer de nom.',
        ],
      },
      {
        t: '« Interdit d’entrer » : inspecter la chambre d’un adolescent sans déclencher la guerre',
        paras: [
          'Dugny compte 1 799 habitants de 15 à 24 ans. Certains partagent encore l’appartement familial, avec une porte qui se ferme et un panneau dessus. Derrière, un lit bas, des vêtements en strates, un fauteuil devant un écran, une assiette. Si une punaise s’y installe, les parents seront informés les derniers.',
          'Ne fouillez pas en son absence. Expliquez plutôt ce que vous cherchez et pourquoi cela concerne toute la famille, puis confiez-lui la lampe. Il démonte la latte, vous tenez le sac. **Proposez un marché clair : vingt minutes de contrôle, aucune remarque sur le désordre.** Un adolescent qui sait identifier une tache noire surveillera sa chambre mieux que vous, et il préviendra s’il n’a pas peur de se faire reprocher ses chaussettes.',
          'Regardez en priorité ce qui touche le corps longtemps : le matelas, l’oreiller, le fauteuil où il passe ses soirées, la veste posée sur le dossier. Les écrans et consoles ne sont pas des nids en soi, mais une peluche d’enfance oubliée sous le lit peut l’être. S’il se plaint de boutons, ne sautez pas sur l’acné ou le savon. Une photo du drap, trois matins de suite, tranchera ; l’article sur les [taches noires](/blog/taches-noires-draps-punaises-de-lit) aide à les reconnaître. Et pendant le traitement des punaises de lit, il garde sa chambre, au grand soulagement de sa petite sœur, qui n’a aucune envie de l’accueillir dans la sienne. Le rituel terminé, laissez-lui l’attestation à afficher : elle fera un excellent panneau.',
        ],
      },
      {
        t: 'Quatre étoiles ou canapé prêté : dormir près des pistes pendant le salon',
        paras: [
          'Un hôtel de 122 chambres, des appartements proposés pour quelques nuits, des cousins qui connaissent un exposant : les années impaires, les lits dugnysiens accueillent du monde en juin. On imagine à tort la punaise dans les établissements modestes. Elle ne lit pas les classements. Un voyageur aisé possède une valise comme les autres, et cette valise a dormi quelque part la veille.',
          'Si vous êtes client, faites votre contrôle quel que soit le prix de la nuit : tête de lit, banquette, porte-bagages. Si vous prêtez votre logement, **photographiez la literie avant la remise des clés et refaites la même image au retour**. Laissez une housse claire et un petit mot invitant à signaler toute trace. Ce message ne fait pas fuir ; il montre que vous vous occupez de l’endroit.',
          'Pour le professionnel, la rapidité fait la différence. Une chambre signalée le lundi se bloque le lundi, avec son linge à l’intérieur. Les voisines de gauche, de droite, du dessus et du dessous sont contrôlées dans la foulée. La cryogénie permet de travailler sans odeur, et chaque pièce traitée reçoit son document daté. Notre équipe assure aussi des soirées et des week-ends, sans supplément, ce qui évite de bouleverser un planning déjà tendu. L’article sur [l’insecte invisible d’une chambre d’hôtel](/blog/punaises-de-lit-introuvables-goulotte-hotel) montre jusqu’où il faut parfois chercher.',
        ],
      },
      {
        t: 'Même plan à chaque étage : utiliser l’architecture de la reconstruction',
        paras: [
          'Dans les immeubles bâtis entre 1946 et 1970, l’appartement du premier ressemble à celui du quatrième. Même chambre au même endroit, même gaine derrière le même placard. Cette répétition est monotone pour l’œil et précieuse pour l’enquête : si l’insecte s’est installé contre un mur chez vous, on sait exactement quel point regarder chez le voisin.',
          'Dessinez un seul plan et photocopiez-le autant qu’il y a d’étages. Chacun y marque son lit, son canapé et l’emplacement des taches éventuelles. Superposées à la fenêtre, les feuilles révèlent en quelques secondes un alignement vertical ou, au contraire, des cas sans lien entre eux. **Le gestionnaire comprend une image plus vite qu’une série de réclamations.** Il peut alors décider d’un contrôle limité à la colonne concernée.',
          'Cette méthode a une limite, et il faut la connaître : les habitants, eux, n’ont pas les mêmes meubles. Le lit placé au fond de la pièce chez l’un se trouve sous la fenêtre chez l’autre. Le technicien confronte donc le plan au terrain, commence par les couchages, puis suit les tuyaux. Prévenez-le des travaux récents, d’une cloison abattue, d’un placard supprimé. Le traitement des punaises de lit porte ensuite sur les logements atteints, tandis que les autres repartent avec une réponse claire. Pour les immeubles entiers, voyez [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social). Deux semaines environ après, on recommence dans les premiers, et le dossier du bâtiment peut se refermer.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'À Dugny, un traitement des punaises de lit du premier doute à la dernière signature',
    intro: 'Imaginons un trois-pièces neuf, un couple avec une petite fille, installés depuis deux mois. Un canapé d’angle est arrivé d’un particulier ; les piqûres ont suivi.',
    etapes: [
      { t: 'Le soupçon', x: 'La fixation centrale du canapé porte une rangée de points noirs. Une photo, un message au 07 68 07 72 19, et la nature de l’insecte est confirmée.' },
      { t: 'La proposition', x: 'Nous détaillons par écrit le canapé, les deux chambres et le contrôle des logements qui touchent le séjour. Le devis est gratuit, le prix connu avant la visite.' },
      { t: 'Le rangement utile', x: 'Le couple lave les plaids, ferme les cartons encore pleins et cesse de s’asseoir sur le canapé avec du linge propre. Personne ne change de lit.' },
      { t: 'L’intervention', x: 'Le canapé est ouvert en deux et traité par le froid, structure comprise. La vapeur passe au bas des cloisons. Les matelas des chambres sont examinés face par face.' },
      { t: 'Le contrôle', x: 'À la seconde visite, dix à quinze jours plus tard, on rouvre la fixation, on cherche les dernières larves, on vérifie de nouveau les lits.' },
      { t: 'La tranquillité', x: 'La petite fille peut ressortir ses peluches. L’attestation est rangée avec les papiers de l’appartement et la garantie dure un an.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Dugny : bien choisir la société qui entre chez vous',
    intro: 'Ces six points ne demandent ni diplôme ni expérience. Notez les réponses au fur et à mesure de l’appel, puis relisez-les une heure après.',
    criteres: [
      { t: 'L’écoute, d’abord', x: 'Un exterminateur qui propose un produit avant d’avoir demandé où vous dormez va trop vite. La première minute doit servir à comprendre votre logement.' },
      { t: 'La facture sans surprise', x: 'Nos tarifs commencent à **290 € TTC** pour un studio ou un T1. Un trois-pièces donne lieu à un devis gratuit, et la somme est connue avant notre venue.' },
      { t: 'Le rythme du vivant', x: 'Un délai de dix à quinze jours sépare nos deux passages compris. Demandez à la société de désinsectisation d’expliquer cet écart : la réponse est dans l’œuf.' },
      { t: 'L’habilitation', x: 'Pour employer un insecticide professionnel, il faut un **Certibiocide**. Vérifiez qu’il est au nom du technicien et encore valable.' },
      { t: 'Le respect du neuf comme de l’ancien', x: 'Sol récent, plinthe repeinte, boiserie fragile : l’entreprise doit dire comment elle les protège et accepter vos questions.' },
      { t: 'Les traces écrites', x: 'Une garantie d’un an, une attestation avec les dates, des consignes simples. Le bailleur et le futur occupant vous en remercieront.' },
    ],
  },
  faq: [
    { q: 'Peut-il y avoir des punaises de lit dans un appartement neuf jamais habité ?', a: 'Avant l’arrivée des premiers meubles, c’est très improbable, puisque l’insecte a besoin de dormeurs. Tout change avec l’emménagement : literie, canapé d’occasion, cartons entreposés. Inspectez les lits montés à nu, faites reprendre les joints manquants et surveillez les coutures du matelas pendant le premier mois. Un logement récent se traite comme un autre.' },
    { q: 'Le livreur doit-il emporter mon ancien matelas s’il est infesté ?', a: 'Non, ne le confiez pas à un transporteur dans cet état : il pourrait contaminer d’autres couchages. Laissez-le dans la chambre et faites d’abord confirmer l’insecte. Le traitement par le froid évite bien des remplacements. Si vous décidez malgré tout de vous en séparer, il doit être enfermé dans une housse étanche avant de quitter la pièce.' },
    { q: 'Qui faut-il prévenir quand on habite un logement de fonction ?', a: 'Le service qui vous l’attribue, par écrit, avec des photos et la date de découverte. C’est lui qui organise les visites et conserve l’attestation. Précisez quels meubles se trouvaient sur place à votre arrivée. Nous pouvons préparer un devis à son nom, puis intervenir selon les règles d’accès du site.' },
    { q: 'Un sac de couchage peut-il transporter des punaises de lit ?', a: 'Oui, s’il a passé la nuit près d’un couchage infesté. Examinez la fermeture, les coutures et la housse de transport au retour. Lavez-le à 60 °C lorsque l’étiquette l’autorise. Pour un modèle fragile, un séjour de 72 heures au moins dans un congélateur à −20 °C convient, à condition qu’il y tienne sans être tassé.' },
    { q: 'Un hôtel quatre étoiles peut-il avoir des punaises de lit ?', a: 'Oui, car l’insecte arrive avec les bagages, sans rapport avec le niveau de confort ni avec la propreté. Regardez la tête de lit, la banquette et le porte-valises dès l’entrée dans la chambre. En cas de trace, prévenez la réception, demandez une pièce non mitoyenne et gardez vos affaires à l’écart des tissus.' },
    { q: 'Que faire si les punaises reviennent chez mon voisin après mon traitement ?', a: 'Signalez-le tout de suite au gestionnaire et à nous-mêmes. Votre logement peut être contrôlé de nouveau, et celui du voisin doit l’être en urgence avant que l’insecte ne franchisse la cloison. La garantie d’un an couvre les pièces traitées chez vous. Conservez votre attestation, elle prouve la date des deux passages.' },
  ],
}
export default plus
