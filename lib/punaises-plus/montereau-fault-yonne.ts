import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77305',
  signes: {
    titre: 'Punaises de lit à Montereau-Fault-Yonne : l’enquête en six indices, du drap à la plinthe',
    intro: 'Pas besoin de matériel savant. Un couteau à beurre pour écarter les coutures, une lampe frontale, un quart d’heure de calme : voici ce qu’un Monterelais peut repérer seul, et l’endroit où l’insecte aime se tenir.',
    items: [
      'Brun acajou, sans ailes, l’adulte s’immobilise quand la lumière le touche. Dans une tour de **Surville**, inspectez la jonction entre le lit et le mur de la chambre voisine.',
      'De 1,5 à 4,5 mm selon l’âge, la larve ressemble à une miette qui marche. Les barreaux d’un lit superposé, creux à leur extrémité, lui servent de tunnel.',
      'Collés un à un, les œufs résistent au plumeau. Dans la **ville basse**, on les découvre sous la baguette d’un parquet ou au revers d’un cadre accroché bas.',
      'Une ligne de points bruns le long du galon : l’insecte a digéré là. Passez aussi la main derrière les rideaux, à l’endroit où l’ourlet frôle le matelas.',
      'Elles démangent chez l’un, ne se voient pas chez l’autre. Dans une chambre à trois enfants, celui qui ne se plaint pas dort peut-être sur le nid.',
      'Au creux d’un sommier, tout se mélange : dépouilles translucides, œufs, insectes de chaque taille. Refermez, ne secouez rien, et prenez le téléphone.',
    ],
  },
  chiffres: {
    titre: 'Montereau-Fault-Yonne : ce que les données du logement apprennent sur les punaises de lit',
    intro: 'Près de trois ménages sur quatre louent, les familles sont grandes, la ville a regagné des habitants : trois traits qui comptent quand on cherche un insecte capable de vivre dans une couture. Les chiffres suivants viennent tous de l’Insee.',
    lignes: [
      { i: 'Ménages locataires', v: '5 951, soit 71,7 %', x: 'Dans ces logements, le premier message va au propriétaire, avant même le premier sac de linge.' },
      { i: 'Ancienneté moyenne des locataires', v: '9,7 ans', x: 'Les propriétaires, eux, sont là depuis 17,3 ans. On déménage davantage quand on loue, et chaque trajet emporte des matelas.' },
      { i: 'Ménages installés depuis deux à quatre ans', v: '2 226, soit 26,8 %', x: 'Plus d’un quart des foyers a donc pris ses clés récemment et connaît encore mal l’histoire de l’appartement.' },
      { i: 'Couples avec enfant(s)', v: '2 724, soit 32,5 %', x: 'Ils étaient 1 921 en 2012. Une famille qui grandit rapproche les lits, et l’insecte profite de la distance réduite.' },
      { i: 'Habitants de moins de 15 ans', v: '5 410, soit 24,3 %', x: 'Un Monterelais sur quatre, ou presque : cartables, doudous et pyjamas circulent toute la semaine.' },
      { i: 'Logements de trois pièces', v: '2 626, soit 31,6 %', x: 'Le format le plus courant de la ville. Deux chambres, un couloir court : le contrôle couvre forcément l’ensemble.' },
      { i: 'Studios', v: '270, soit 3,3 %', x: 'On en comptait 515 en 2012. Ici, une infestation concerne rarement une seule pièce.' },
      { i: 'Construction entre 1946 et 1970', v: '2 587, soit 31,3 %', x: 'Plinthes d’origine, passages de tuyaux élargis par les travaux successifs : des recoins à éclairer un par un.' },
      { i: 'Bâti d’avant 1946', v: '445 logements d’avant 1919, 883 de 1919 à 1945', x: 'Les planchers de cette époque ont travaillé ; leurs fentes accueillent plus facilement une ponte.' },
      { i: 'Logements vacants', v: '508 en 2023, contre 881 en 2012', x: 'Des appartements longtemps fermés ont retrouvé un occupant. Une visite soignée avant l’arrivée des meubles reste prudente.' },
    ],
    note: 'Lire ce tableau : le recensement de 2023 décrit les logements et leurs habitants, il ne recense aucune infestation. Ce que l’on sait de l’insecte à l’échelle du pays figure dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Montereau-Fault-Yonne : à chaque adresse son traitement',
    intro: 'Entre le plateau et le confluent, le bâti change du tout au tout, et la recherche avec lui. Six cas types, avec le point faible de chacun et la façon de préparer la visite.',
    lignes: [
      { l: 'Trois-pièces en étage à Surville', risque: 'Chambre d’enfants, cloison mitoyenne, colonne de tuyaux', methode: 'Froid sur les lits, **vapeur** sur les plinthes, contrôle des voisins', preparer: 'Avertir le bailleur, relever les étages où l’on se gratte' },
      { l: 'Grand logement familial', risque: 'Lits rapprochés, matelas d’appoint glissé sous un autre', methode: 'Protocole **mixte** chambre par chambre', preparer: 'Compter les matelas, laver le linge par lits et non par couleurs' },
      { l: 'Immeuble ancien près de la collégiale', risque: 'Planchers disjoints, papier peint décollé, moulures', methode: '**Vapeur sèche** dans les bois, neige carbonique sur la literie', preparer: 'Dégager les angles, ne pas arracher le papier peint' },
      { l: 'Deux-pièces proche de la gare', risque: 'Tête de lit, canapé, sac de déplacement', methode: '**Cryogénie** des couchages et des assises', preparer: 'Vider le sac de voyage, le garder hors de la chambre' },
      { l: 'Maison de lotissement en ville haute', risque: 'Chambre parentale, puis chambre donnant sur le palier', methode: 'Inspection complète, traitement des pièces atteintes', preparer: 'Laisser chaque objet dans sa pièce d’origine' },
      { l: 'Appartement libre entre deux locataires', risque: 'Fissures, prises, meubles laissés par l’occupant', methode: 'Contrôle à la lampe, **détection canine** possible sur devis', preparer: 'Rétablir l’électricité, ne pas repeindre avant la visite' },
    ],
    fin: 'Ces cas se croisent : un logement peut être à la fois ancien, familial et loué. Le devis en tient compte. Les critères qui font bouger un prix sont détaillés sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Se protéger des punaises de lit à Montereau-Fault-Yonne : le guide du locataire et de la famille',
    intro: 'Louer, partager une chambre, récupérer un lit, travailler loin de chez soi : ces gestes ordinaires ouvrent parfois une porte. Voici comment la refermer sans se compliquer la vie.',
    blocs: [
      {
        t: 'Visiter un appartement à louer avec les bons yeux',
        paras: [
          'On regarde la cuisine, on teste la douche, on mesure le salon. Personne ne s’accroupit dans la chambre. C’est pourtant là que se joue la tranquillité des mois suivants, dans une ville où **5 951 ménages sont locataires**. Demandez trois minutes de plus à la personne qui vous fait visiter et posez un genou à terre.',
          'Suivez la plinthe du regard, du coin de la fenêtre jusqu’à la porte. De petites coulures sombres, comme si l’on avait touché le mur avec un stylo qui fuit, justifient une question. Regardez l’emplacement du lit précédent : il se devine à la peinture plus claire. Autour de ce rectangle, contrôlez les prises, les trous de cheville, le bas du radiateur. Une bande d’adhésif posée sur une fissure mérite aussi une explication.',
          'Posez la question sans détour : y a-t-il eu un traitement contre les punaises, et reste-t-il une attestation ? Une réponse positive n’a rien d’inquiétant, au contraire. Un logement traité, contrôlé et documenté vaut mieux qu’un silence gêné. Notez la réponse au dos de votre dossier. Puis, le jour des clés, refaites le même tour avant que le camion ne s’ouvre, car les lieux ont pu rester fermés plusieurs semaines entre-temps.',
        ],
      },
      {
        t: 'Trois enfants dans une chambre : organiser les lits et les nuits',
        paras: [
          'À Montereau, un quart des habitants environ n’a pas quinze ans. Les chambres se partagent, les lits se superposent, un matelas supplémentaire sort du placard quand un cousin reste dormir. Pour une punaise, trois dormeurs à un mètre les uns des autres forment un garde-manger sans déplacement.',
          'Vous n’allez pas pousser les murs, mais vous pouvez **décoller les lits**. Une largeur de main entre le cadre et la cloison, des couvertures qui ne pendent pas, aucun jouet en tissu entassé au pied du lit : ces détails réduisent les passages et rendent les traces visibles. Donnez à chacun une taie d’une couleur claire et différente. Le matin où l’une porte des points bruns, vous savez tout de suite quel lit ouvrir.',
          'Quand le doute s’installe, résistez à l’idée de faire dormir l’enfant piqué avec vous. La colonie changerait de chambre dans la foulée. Une chambre touchée se traite en une fois ; deux chambres demandent plus de préparation, plus de linge, plus de fatigue. Gardez plutôt l’ordre habituel, lavez la literie à 60 °C, et regardez les vis du lit superposé avec une lampe, une par une. Pour un tout-petit, notre article [punaises de lit et bébé](/blog/punaises-de-lit-bebe) répond aux questions que l’on se pose à trois heures du matin. Dites-nous l’âge des enfants à l’appel : la chambre d’un nourrisson se traite par le froid et la vapeur.',
        ],
      },
      {
        t: 'Surville : faire de la cage d’escalier une alliée',
        paras: [
          'Dans une tour, chacun entend l’ascenseur du voisin mais ignore ses soucis. Or l’insecte, lui, connaît les étages. Il se faufile le long d’un tuyau, ressort derrière une plinthe, s’installe chez quelqu’un qui n’a rien demandé. Tant que chaque locataire traite son problème dans son coin, la colonne garde toujours un appartement d’avance.',
          'La parade commence par une personne. Une habitante connue de tous, un délégué de locataires, le gardien : quelqu’un qui recueille les **signalements sans les commenter**. Une simple grille suffit, avec l’étage, la pièce, la date du premier bouton. Au bout de quelques jours, les réponses dessinent une verticale ou un palier. Ce document part au bailleur avec les photos, et la demande devient collective.',
          'Le jour de la visite, prévoyez les empêchements. Celui qui travaille laisse un double à un proche, la voisine du septième garde le chien du sixième, les adolescents savent qu’ils ne doivent pas emporter leur couette chez un copain. Notre technicien visite les logements concernés à la suite, avec le même matériel et la même exigence. Puis il revient dix à quinze jours plus tard aux mêmes portes. À la fin, chaque foyer reçoit sa propre attestation, et la grille peut enfin quitter le tableau. Gardez tout de même la liste des contacts : si une trace réapparaît trois mois plus tard, l’alerte fera le tour des étages en une soirée.',
        ],
      },
      {
        t: 'Ville basse : vivre dans des murs qui ont une mémoire',
        paras: [
          'Autour de la collégiale et du musée de la faïence, les immeubles ont été repris, divisés, recloisonnés. Sous un revêtement récent se cache parfois un plancher plus vieux que la dernière guerre. Les 445 logements d’avant 1919 recensés par l’Insee racontent cette ville-là. L’insecte n’aime pas l’ancien pour son charme : il y trouve simplement **plus de fentes qu’ailleurs**.',
          'Commencez par les travaux modestes, ceux d’un samedi matin. Refixer une plinthe qui bâille, combler un trou de cheville, recoller un lé de papier peint à hauteur d’oreiller. Faites-le dans une chambre indemne. Si vous avez déjà vu une punaise, rangez l’enduit et attendez la visite : une fente ouverte se traite, une fente masquée se devine à peine. Vous reboucherez plus tard, une fois le second passage fait et la chambre redevenue calme.',
          'Pensez aussi à ce qui touche le plafond. Dans les pièces hautes, une mezzanine ou un lit surélevé met le dormeur près des corniches et des poutres. Regardez-les avec un escabeau et une lampe rasante. Lors de l’intervention, la vapeur s’insinue dans ces reliefs, presque sans eau, et la literie est prise en charge par le froid. L’article consacré aux [cachettes de l’insecte](/blog/ou-se-cachent-les-punaises-de-lit) aide à n’oublier aucun recoin avant de nous écrire.',
        ],
      },
      {
        t: 'Chantiers, port, trains de l’aube : quand le travail fait dormir ailleurs',
        paras: [
          'Zone industrielle, port fluvial, autoroute A5, gare reliée à Paris : Montereau est une ville d’où l’on part travailler. Certains reviennent chaque soir, d’autres passent la semaine dans un hôtel, un foyer, un logement partagé entre collègues. Les voyages et le logement partagé figurent parmi les facteurs de risque cités par l’Anses. Le sac du vendredi mérite donc un accueil particulier.',
          'Préparez-le dès le dimanche. Un cabas en toile lavable plutôt qu’une valise à roulettes doublée de mousse ; deux poches fermées, l’une pour le propre, l’autre pour le porté. Sur place, tout reste sur une chaise en métal ou accroché à une patère. Au retour, le linge glisse directement dans la machine et le cabas suit au cycle suivant, à **60 °C** si l’étiquette l’autorise.',
          'Les chaussures de sécurité et la veste épaisse posent la vraie question, car on ne les lave pas. Examinez l’intérieur, les coutures, la doublure, puis laissez-les dans l’entrée. Si votre hébergement de semaine est touché, dites-le à votre responsable et à celui qui le gère. Sinon, le même insecte recommencera le même trajet la semaine suivante. Et chez vous, ne traitez pas à l’aveugle : une photo du drap au bout de quelques nuits vaut mieux qu’une bombe achetée sur l’autoroute.',
        ],
      },
      {
        t: 'Équiper une chambre à petit budget sans acheter un problème',
        paras: [
          'Quand il faut trois lits d’un coup, l’occasion est une solution raisonnable. Elle devient risquée lorsqu’on achète de nuit, sur un parking, un sommier déjà filmé que le vendeur refuse d’ouvrir. Fixez vos règles avant de répondre à une annonce : on voit l’objet monté, dans sa pièce, à la lumière.',
          'Classez ensuite selon la matière. Le **métal et le bois lisse** se contrôlent vraiment : une armoire vidée, un bureau, un cadre à lattes. Le tissu agrafé, la mousse, le capitonnage ne se contrôlent qu’en surface. Pour ceux-là, préférez le neuf, même modeste, et mettez l’économie sur les meubles durs. Avec le vendeur, une question en apparence anodine en dit long : dans quelle chambre ce lit se trouvait-il, et qui y dormait ?',
          'De retour, ne montez pas le meuble directement. Sur le palier ou au garage, retirez les tiroirs, éclairez les rainures, passez un chiffon blanc humide sur chaque assemblage. Un chiffon qui ressort marqué de brun met fin à l’affaire. Un chiffon propre, en revanche, ne donne pas de certitude : gardez le meuble à l’œil pendant les premières semaines. Pour distinguer une trace ancienne d’une trace fraîche, consultez notre page sur les [taches noires des draps](/blog/taches-noires-draps-punaises-de-lit).',
        ],
      },
      {
        t: 'Un parent de quatre-vingts ans, plusieurs visiteurs par semaine',
        paras: [
          'La ville compte 1 229 habitants de 80 ans ou plus. Autour d’eux gravitent des enfants, une aide à domicile, une voisine qui apporte le pain. Chacun s’assoit dix minutes sur le même fauteuil. Une punaise peut entrer par n’importe lequel de ces passages, et repartir de la même façon.',
          'Attribuez à chaque visiteur **une place et un crochet**. Le manteau se suspend dans l’entrée, le sac se pose sur une chaise de cuisine, jamais sur l’édredon. Convenez que la personne qui change les draps regarde aussi les coins du matelas, et qu’elle prévient quelqu’un de précis si elle voit une trace. Un cahier posé près du téléphone fait très bien le lien entre des gens qui ne se croisent pas.',
          'Si le problème est confirmé, prévenez tout le cercle le même après-midi. Les visites continuent, avec quelques précautions, car l’isolement serait pire que l’insecte. Au moment du rendez-vous, un proche présent rassure et nous indique les habitudes : le côté du lit, la sieste au salon, le plaid préféré. Ces détails orientent la recherche. En cas de situation pénible, dites au téléphone qu’il s’agit d’une **urgence** ; nous chercherons le premier créneau possible, soir ou week-end compris.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De l’appel à la garantie : un exemple de traitement des punaises de lit à Montereau-Fault-Yonne',
    intro: 'Imaginons un T4 loué au cinquième étage, deux adultes et quatre enfants, des piqûres dans deux chambres depuis trois semaines.',
    etapes: [
      { t: 'Mercredi, le doute', x: 'La mère photographie une bestiole sous le matelas du haut. Au 07 68 07 72 19, nous l’identifions et demandons le nombre de lits, l’étage et la date des premières démangeaisons.' },
      { t: 'Le courrier et le devis', x: 'Le bailleur reçoit les photos et le devis gratuit. Le document sépare les pièces à traiter de celles à contrôler, pour qu’il décide en connaissance de cause.' },
      { t: 'La maison s’organise', x: 'Une chambre après l’autre, les draps partent en machine. Le linge propre dort dans des sacs noués, rangés au salon. Personne ne change de lit, même pour une nuit.' },
      { t: 'Le technicien arrive', x: 'Il démonte ce qui se démonte, éclaire, puis traite : froid sur les matelas, vapeur sur les cadres et les plinthes. Un insecticide professionnel complète si la colonie est déjà ancienne.' },
      { t: 'Le second rendez-vous', x: 'Fixé dès le départ, dix à quinze jours après. Il cible les larves nouvellement écloses, avec le même parcours et le même devis.' },
      { t: 'Le reste de l’année', x: 'Les parents gardent les draps clairs et l’attestation. En cas de nouvel indice dans une chambre traitée, la garantie d’un an nous fait revenir sans frais.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise contre les punaises de lit à Montereau-Fault-Yonne : la grille en six cases',
    intro: 'La distance ne doit rien changer au sérieux. Recopiez ces six cases sur une feuille et remplissez-les pendant l’appel ; une case vide se rappelle.',
    criteres: [
      { t: 'Case 1 : le déplacement', x: 'Demandez si la route est comptée à part. Chez nous, le montant annoncé est celui du devis, à Surville comme au bord de l’Yonne, sans majoration le soir ou le dimanche.' },
      { t: 'Case 2 : le prix d’appel', x: 'Un studio ou un T1 se traite dès **290 € TTC**. Au-delà, il faut un chiffre écrit pour votre logement précis, pas une moyenne lancée au téléphone.' },
      { t: 'Case 3 : les deux visites', x: 'Une société de désinsectisation doit pouvoir expliquer pourquoi elle revient. La réponse tient en un mot : les œufs, que l’on attend au tournant.' },
      { t: 'Case 4 : les qualifications', x: 'Le technicien qui applique un insecticide professionnel possède un **Certibiocide**. Le nom sur le certificat est celui de la personne devant vous.' },
      { t: 'Case 5 : la préparation', x: 'Un exterminateur organisé vous remet des consignes claires avant de venir. Si l’on vous demande de vider tout l’appartement sur le palier, faites préciser.' },
      { t: 'Case 6 : l’après', x: 'Un an de garantie, une attestation datée, un numéro qui répond. Rangez les trois ensemble, dans la chemise du bail.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles vivre dans une péniche ou un bateau à Montereau ?', a: 'Oui, si quelqu’un y dort régulièrement : une couchette offre la même chaleur et les mêmes replis qu’un lit. Une péniche habitée se traite comme un logement, au froid et à la vapeur. En attendant, contrôlez vous-même les coutures des matelas, les panneaux derrière les couchettes et les sacs, puis lavez les textiles à 60 °C avant de rentrer à la maison.' },
    { q: 'Combien de punaises faut-il pour lancer une infestation ?', a: 'Une seule femelle déjà fécondée peut suffire. Elle pond de 200 à 500 œufs au cours de sa vie, et ceux-ci éclosent en 7 à 15 jours. Voilà pourquoi un insecte isolé trouvé sur un drap mérite une vraie inspection, même si personne n’a encore de bouton. Gardez-le sous un morceau d’adhésif pour l’identification.' },
    { q: 'Peut-on traiter une seule chambre dans un logement de quatre pièces ?', a: 'Oui, si l’inspection montre que les autres pièces sont indemnes. Le technicien vérifie tous les couchages, y compris le canapé, avant de décider. Traiter partout par réflexe n’a pas d’intérêt ; oublier une pièce touchée relancerait le problème. Dites-lui qui a dormi où pendant le dernier mois, siestes comprises.' },
    { q: 'Mon ancien logement avait des punaises : dois-je prévenir mon nouveau bailleur ?', a: 'La franchise vous rendra service. Faites traiter l’ancien logement avant le départ, gardez l’attestation, puis expliquez ce qui a été fait. Vos affaires arrivent lavées à 60 °C ou contrôlées, dans des sacs fermés. Si une trace apparaît malgré tout, chacun sait par où commencer et personne ne perd de temps à chercher un responsable.' },
    { q: 'Les punaises de lit sautent-elles d’un lit à l’autre ?', a: 'Non, elles ne sautent pas et ne volent pas. Elles marchent, la nuit, en suivant un drap qui pend, un mur, un barreau. Un petit insecte qui bondit évoque plutôt une puce. Écarter les lits et relever les couvertures complique donc leur trajet, sans remplacer un traitement lorsque la colonie est installée.' },
    { q: 'Que faire de mes sacs de vêtements entre les deux passages ?', a: 'Laissez-les fermés et prenez seulement ce qu’il vous faut pour quelques jours. Ce qui a été lavé à 60 °C est propre ; il ne doit pas retourner dans un placard douteux avant la seconde visite. Écrivez le contenu sur chaque sac, cela évite de tout rouvrir chaque matin pour une paire de chaussettes.' },
  ],
}
export default plus
