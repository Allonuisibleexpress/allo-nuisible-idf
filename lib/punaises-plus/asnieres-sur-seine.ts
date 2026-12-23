import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92004',
  signes: {
    titre: 'Où se montrent les punaises de lit à Asnières-sur-Seine : le tour de la chambre en six images',
    intro: 'Un couteau à beurre, une feuille blanche, une lampe : l’équipement tient dans une main. Glissez la feuille sous le bord du sommier, passez la lame dans la fente et regardez ce qui tombe.',
    items: [
      'La grande sœur de la famille, brun rouille, le corps strié en travers. Dans un appartement de brique des **Grésillons**, dévissez la patère ou l’applique fixée au-dessus du lit : le trou de cheville lui suffit.',
      'Blond pâle, si fines que l’on voit la planche au travers. À Bécon, inspectez la rainure des lits en bois dont les côtés s’emboîtent.',
      'Rangés comme des grains de riz miniatures, fendus une fois vides. Un œuf ouvert signifie qu’une larve circule déjà, un œuf plein qu’elle arrive.',
      'Trois points sur la taie ne disent rien, trente points le long de la même latte racontent une habitude. Comptez-les, puis comparez dans quatre jours.',
      'Sur les jambes en bord de Seine, l’été, pensez d’abord au moustique. Sur les épaules en décembre, sous une couette, le lit devient suspect.',
      'La scène complète, avec adultes, jeunes et peaux mêlés. Elle se trouve en général près de l’oreiller, plus rarement dans l’ourlet du double rideau.',
    ],
  },
  chiffres: {
    titre: 'Asnières-sur-Seine en dix mesures : l’habitat où nous cherchons les punaises de lit',
    intro: 'La ville a gagné plus de quatre mille ménages entre 2017 et 2023. Tout ce monde a apporté des lits. Voici les données de l’Insee que nous gardons en tête avant de sonner.',
    lignes: [
      { i: 'Résidences principales', v: '41 702, contre 37 637 en 2017', x: 'Une croissance rapide : dans un immeuble, le voisin de l’an dernier n’est plus forcément celui d’aujourd’hui.' },
      { i: 'Ménages arrivés depuis 2 à 4 ans', v: '10 899, soit 26,1 %', x: 'Plus d’un foyer sur quatre a emménagé récemment, sans connaître le passé de l’appartement ni celui du palier.' },
      { i: 'Constructions de 1919 à 1945', v: '7 540 résidences principales, soit 18,6 %', x: 'Brique, plafonds simples, petites pièces : le lit touche deux murs et l’armoire un troisième.' },
      { i: 'Constructions d’avant 1919', v: '3 478, soit 8,6 %', x: 'Bois anciens et enduits repris dix fois. Chaque reprise laisse un bord sous lequel une larve se glisse.' },
      { i: 'Trois-pièces', v: '12 431, soit 29,8 %', x: 'Le type de logement le plus courant. Un enfant y change de chambre dès qu’un petit frère arrive, et son lit le suit.' },
      { i: 'Couples avec enfants', v: '11 423 ménages, soit 27,4 %', x: 'Plusieurs dormeurs, plusieurs horaires, une seule soirée pour préparer : nous proposons un ordre réaliste.' },
      { i: 'Habitants de 25 à 39 ans', v: '25 190, soit 26,8 %', x: 'L’âge des premiers achats, des installations à deux et des meubles trouvés en ligne.' },
      { i: 'Propriétaires', v: '17 393 ménages, soit 41,7 %', x: 'Présents depuis 14,4 ans en moyenne. Ils décident seuls de la date, mais doivent encore parler au syndic.' },
      { i: 'Résidences de tourisme et assimilées', v: '5 établissements, 939 places', x: 'Près de quatre fois plus de places que de chambres d’hôtel. On y vit entre deux adresses, bagages au pied du lit.' },
      { i: 'Hôtels', v: '4 établissements, 236 chambres', x: 'Deux 3 étoiles et deux 4 étoiles. Un parc réduit, facile à inspecter chambre par chambre avec un plan.' },
    ],
    note: 'Source : Insee, recensement de la population 2023 et tourisme au 1er janvier 2026. Une forte présence d’appartements ou de voyageurs ne prouve aucune infestation, elle aide à savoir où regarder. La situation nationale est traitée dans le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'De Bécon aux Hauts d’Asnières, à chaque logement son traitement des punaises de lit',
    intro: 'Six portes, six façons de travailler. La dernière colonne liste seulement ce qui nous fait gagner du temps, pas ce qui vous en fait perdre.',
    lignes: [
      { l: 'Appartement en brique des Grésillons', risque: 'Lit coincé dans l’angle, applique murale, armoire haute', methode: '**Cryogénie** sur le lit, insecticide limité aux fentes profondes', preparer: 'Dégager un passage de cinquante centimètres autour du lit' },
      { l: 'Maison de ville à Bécon', risque: 'Escalier étroit, lits en bois massif, chambre mansardée', methode: '**Vapeur sèche** aux assemblages, froid sur les matelas', preparer: 'Ouvrir la mansarde, même si elle ne sert plus' },
      { l: 'Deux-pièces d’un jeune couple près de la gare', risque: 'Deux literies réunies, tête de lit fabriquée maison', methode: 'Froid sur l’ensemble, tête de lit démontée planche à planche', preparer: 'Dire d’où vient chaque meuble et depuis quand' },
      { l: 'T4 rénové des Hauts d’Asnières', risque: 'Lits d’enfants, doublages neufs, placard du couloir', methode: 'Protocole **mixte**, percements contrôlés au passage', preparer: 'Rassembler les doudous dans un sac lavable' },
      { l: 'Studio en résidence, à l’est de la ville', risque: 'Banquette-lit, moquette, rideau épais', methode: 'Neige carbonique et contrôle des studios contigus', preparer: 'Boucler les valises et les laisser dans la salle d’eau' },
      { l: 'Rez-de-chaussée sur demi-sous-sol, côté quais', risque: 'Couchages, plinthes, volets intérieurs', methode: 'Vapeur puis froid ; le vide sous le plancher ne se traite pas par principe', preparer: 'Noter si les boutons apparaissent aussi en journée' },
    ],
    fin: 'Le studio et le T1 se traitent dès 290 € TTC. Au-dessus, deux ou trois photos et le nombre de lits suffisent pour établir un devis gratuit ; notre page [tarifs](/tarifs/punaises-de-lit) en explique les postes.',
  },
  guide: {
    titre: 'S’installer, louer, recevoir à Asnières-sur-Seine : garder son lit à l’abri des punaises',
    intro: 'Une ville où l’on arrive à trente ans, où l’on fait des enfants et où l’on met parfois un appartement en location : le guide suit ce fil.',
    blocs: [
      {
        t: 'Vivre à deux : quel lit garde-t-on ?',
        paras: [
          'Deux studios se vident, un seul appartement se remplit. Il y a donc un matelas de trop, deux canapés, trois tables de chevet. Le choix se fait d’ordinaire au confort ou à la couleur. Ajoutez un critère : **l’histoire de l’objet**. Lequel a été acheté neuf, lequel a connu une colocation, lequel vient d’un ami dont on n’a plus de nouvelles ?',
          'Organisez la rencontre des meubles en terrain vide. Chacun inspecte les affaires de l’autre, et non les siennes : on voit mieux ce que l’on n’a pas l’habitude de regarder. Retournez les sommiers, ouvrez les tiroirs, passez un doigt sous les bords. Le couchage écarté ne va pas chez un copain ni sur le trottoir tant qu’il n’a pas passé cet examen.',
          'Une punaise trouvée au milieu des cartons fait naître un soupçon, celui de l’ancien studio de l’autre. Laissez tomber. L’insecte ne porte pas d’adresse, et l’enquête ne change rien à la méthode. Ce qu’il faut dire au technicien, c’est la liste des meubles arrivés, leur ancienne ville et la date de leur entrée. En échange, vous saurez quels objets traiter en priorité et si l’ancien studio, pas encore rendu, doit figurer sur le même devis. Gardez cette liste : elle servira de point de repère si un doute revient plus tard.',
        ],
      },
      {
        t: 'Trois mois en résidence hôtelière : quand la valise devient une commode',
        paras: [
          'Une mission à Paris, un dégât des eaux, une séparation, un chantier qui traîne : les résidences de la ville accueillent des gens entre deux portes. Au début, on vit dans ses bagages. Au bout de deux semaines, on ne les range plus du tout. La valise reste ouverte au pied du lit, un pull dépasse, et elle devient un refuge idéal, tiède et plissé.',
          'Choisissez votre camp dès le premier soir. Ou bien vous videz tout dans le placard et la valise se referme, debout dans l’entrée. Ou bien vous vivez dedans, mais elle reste sur un support dur, **loin du lit et zippée chaque matin**. L’entre-deux est ce qu’il y a de pire. Un drap clair demandé à la réception, si la housse est foncée, vous aidera à voir le moindre signe.',
          'Vous découvrez quelque chose ? Signalez-le tout de suite et par écrit, avec le numéro du logement. L’établissement doit pouvoir vérifier les studios voisins. Refusez que l’on vous déplace sans avoir traité vos affaires, sinon le problème déménage avec vous. Avant de retourner chez vous, préparez une dernière lessive chaude sur place et un sac propre pour le trajet. Les bons réflexes de départ sont les mêmes que ceux de notre guide [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire). Vous retrouverez alors votre logement sans y rapporter ce que vous avez mis trois mois à surveiller.',
        ],
      },
      {
        t: 'Une chambre de 1934 : faire de la place autour du lit',
        paras: [
          'Les immeubles de brique de la cité-jardin, construits en 1934, ont été dessinés pour loger des familles, pas des lits de cent soixante centimètres. On pousse donc le matelas dans l’angle, l’armoire contre son pied, et l’on range le reste dessous. Le résultat est pratique pour le propriétaire et parfait pour l’insecte, qui passe du mur au tissu sans jamais poser une patte au sol.',
          'Gagnez dix centimètres. C’est peu, mais cela suffit pour couper trois ponts d’un coup : le mur, l’armoire, le rideau. Raccourcissez la couette qui traîne, retirez les boîtes de dessous, glissez une coupelle lisse sous chaque pied. **Un lit isolé se surveille en une minute**, car toute trace se concentre alors sur quatre points.',
          'Pour vérifier l’armoire sans la vider, ouvrez les portes et regardez les charnières, puis la baguette du fond. Si rien n’apparaît, n’y touchez plus. Une pièce serrée supporte mal les grands chambardements : chaque sac déplacé finit sur le canapé du salon, et c’est ainsi que l’on crée un second foyer. Le technicien travaillera autour des meubles lourds ; il préfère un coin encombré mais tranquille à un déménagement improvisé. Vous trouverez les points de contrôle dans [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit). Une fois la chambre libérée de ses hôtes, conservez cet espace autour du lit : il facilite le ménage autant que les contrôles.',
        ],
      },
      {
        t: 'Vous êtes le bailleur : un deux-pièces en location et un locataire qui appelle',
        paras: [
          'Le message arrive un mardi : « Bonjour, je crois qu’il y a des punaises. » Tout se joue dans votre réponse. Demander « depuis quand vivez-vous comme ça ? » ferme la discussion. Demander deux photos et la date du premier bouton l’ouvre. La loi du 6 juillet 1989 vous oblige à louer un logement exempt de nuisibles ; autant consacrer votre énergie à la solution.',
          'Faites établir le devis à votre nom et donnez au locataire les consignes de préparation en main propre. Prévenez votre assureur si vous avez une garantie de protection juridique, et le syndic si l’appartement a des mitoyens. Conservez le tout dans un dossier par logement : **signalement, devis, dates de visite, attestation**. Il servira à la prochaine location comme à la vente.',
          'Entre deux baux, offrez-vous une heure d’inspection à vide. Un logement meublé demande davantage de soin : numérotez les meubles sur l’inventaire, choisissez un sommier à lattes plutôt qu’un caisson tapissé, équipez le matelas d’une housse fermée. Ce sont de petites dépenses, comparées à deux mois de loyer perdus. Si plusieurs de vos lots sont dans le même immeuble, l’organisation prévue pour les [professionnels](/professionnels) peut vous convenir. Vous louez en courte durée ? Les contrôles entre deux voyageurs sont détaillés dans [punaises de lit et location saisonnière](/blog/punaises-de-lit-airbnb-location-courte-duree), avec les réflexes à transmettre à la personne qui fait le ménage.',
        ],
      },
      {
        t: 'Juillet, fenêtre ouverte sur la Seine : moustique, puce ou punaise ?',
        paras: [
          'L’été brouille toutes les pistes. On dort fenêtre ouverte, bras dehors, le chat dort au pied du lit et chacun se gratte. Avant d’accuser le matelas, observez trois choses. L’heure d’abord : un moustique s’entend et pique dès la soirée. L’endroit ensuite : la puce vise surtout le bas des jambes. La régularité enfin : la punaise revient au même dormeur, dans le même lit, même quand il pleut.',
          'Faites une expérience sur trois nuits. Fermez la fenêtre ou posez une moustiquaire, passez l’animal chez un proche si vous le pouvez, gardez un drap uni. Si les boutons s’arrêtent, vous tenez la réponse sans rien avoir dépensé. S’ils continuent, **ouvrez le lit** : à ce stade, une trace doit exister quelque part.',
          'Ce détour évite un traitement des punaises de lit inutile, et il évite aussi l’erreur inverse, qui consiste à attendre septembre en se disant que les moustiques partiront. Nous préférons répondre « ce n’est pas une punaise » en juillet que découvrir une colonie en octobre. Notre comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) montre les trois en photo. Gardez une copie de vos trois nuits d’observation : date, fenêtre ouverte ou fermée, nombre de boutons. Ce relevé tient sur un ticket et répond d’avance à nos premières questions.',
        ],
      },
      {
        t: 'Six enfants, six duvets, un salon : la soirée pyjama sans arrière-pensée',
        paras: [
          'Annuler l’anniversaire serait absurde. Une seule nuit chez vous ou ailleurs ne transforme pas un logement en foyer, et les enfants ont droit à leurs batailles d’oreillers. Il suffit de régler deux détails auxquels personne ne pense : l’endroit où l’on pose les sacs, et ce que deviennent les duvets le lendemain.',
          'Prévoyez une bâche ou un drap dans l’entrée pour les affaires, un par petit groupe, et installez les couchages au milieu du salon plutôt que contre le canapé. Au départ, chacun roule son duvet dans **son propre sac**, sans mélange. De retour chez vous, la housse et le pyjama passent à la machine avant de retrouver l’armoire. Dix minutes, montre en main.',
          'Il arrive qu’un parent apprenne après coup qu’il y avait un problème à la maison. S’il s’agit de vous, écrivez aux autres familles, même si c’est gênant. Un message court, sans détails, avec ce qu’il faut vérifier : le duvet, la peluche, les coutures du sac. Vous éviterez à quelqu’un un mois d’incertitude. Et si l’alerte vient d’une autre famille, remerciez-la avant de vérifier. La prochaine fois, elle osera encore prévenir. Pour les plus jeunes, faites-en un jeu : celui qui trouve l’étiquette du duvet a gagné, et la housse part toute seule dans le tambour. Personne n’a besoin de savoir pourquoi.',
        ],
      },
      {
        t: 'Housse, piège, surmatelas : bien équiper son lit sans vider un magasin',
        paras: [
          'Les rayons regorgent d’accessoires aux noms rassurants. Peu servent réellement. La housse intégrale, fermée par une glissière fine, est le meilleur achat : elle supprime les coutures du matelas comme cachette et rend visibles les taches. Prenez-la blanche, à la bonne épaisseur, et vérifiez le bout de la fermeture, car c’est là que se trouvent les jours.',
          'Les coupelles sous les pieds du lit jouent un rôle de détecteur. Elles n’éliminent rien, mais une punaise prise au fond vous donne une réponse. Le surmatelas, lui, ajoute des plis et des élastiques ; s’il ne passe pas à 60 °C, réfléchissez. Quant aux appareils qui promettent de tout régler pendant votre sommeil, **gardez cette somme pour le devis**.',
          'Un point d’ordre, enfin. Poser une housse sur un matelas déjà infesté enferme une partie du problème et laisse l’autre dans le sommier. Elle se met après le premier passage, sur nos indications, et elle reste en place. Un trou, même minuscule, l’annule : réparez-le au ruban adhésif ou remplacez-la. Le mode d’emploi complet se trouve dans [bien choisir une housse anti-punaises](/blog/housse-anti-punaises-de-lit). Aucun de ces accessoires ne remplace un traitement des punaises de lit ; chacun prend sa valeur avant, pour repérer, ou après, pour vérifier que rien ne revient dans la chambre.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Asnières-sur-Seine : un trois-pièces, six dates sur le frigo',
    intro: 'Prenons un couple avec un enfant de quatre ans, dans un immeuble de brique. Le lit de l’enfant est atteint, celui des parents semble propre. Voici les dates qu’ils pourraient noter.',
    etapes: [
      { t: 'Jeudi : on montre', x: 'Le père envoie une vidéo de vingt secondes : la latte, le mur, puis le reste de la chambre. L’identification se fait à distance.' },
      { t: 'Vendredi : on choisit', x: 'Devis écrit pour trois pièces. Les parents retiennent la solution sans insecticide dans la chambre de l’enfant et acceptent la date.' },
      { t: 'Dimanche : on trie', x: 'Pyjamas et draps à 60 °C, livres d’images au congélateur par petits lots. Les jouets en plastique dur restent dans leur bac.' },
      { t: 'Première visite', x: 'Le technicien inspecte aussi le lit des parents, où il trouve deux œufs. Les deux chambres sont donc traitées, le séjour contrôlé.' },
      { t: 'Deuxième visite', x: 'Elle a lieu dix à quinze jours après, à la même heure. L’enfant a gardé son lit entre-temps, avec un drap uni changé régulièrement.' },
      { t: 'Le même mois, l’année suivante', x: 'Fin de la garantie. La famille a pris l’habitude de soulever le matelas à chaque changement de draps, et l’attestation est rangée avec le bail.' },
    ],
  },
  choisir: {
    titre: 'Asnières-sur-Seine : les six questions à poser à une entreprise avant un traitement de punaises de lit',
    intro: 'Un professionnel à l’aise répond sans détour. Notez les réponses sur une feuille, elles se comparent mieux que des souvenirs.',
    criteres: [
      { t: 'Que voyez-vous sur ma photo ?', x: 'Une réponse précise, insecte et stade compris, montre que l’on a regardé. « On verra sur place » ne vous apprend rien.' },
      { t: 'Combien de fois viendrez-vous ?', x: 'La bonne réponse est au moins deux, à dix ou quinze jours d’écart, et sans second paiement. C’est notre règle.' },
      { t: 'Quel produit, et où ?', x: 'Un exterminateur muni du **Certibiocide** sait nommer ce qu’il emploie et les endroits qu’il évite, comme un lit d’enfant.' },
      { t: 'Que dois-je écrire à mon propriétaire ?', x: 'Une société de désinsectisation rodée fournit un devis détaillé et une photo du foyer, deux pièces faciles à transmettre.' },
      { t: 'Que coûte un dimanche ?', x: 'Chez nous, le même prix qu’un mardi. La réponse doit de toute façon figurer dans le devis, jamais être annoncée sur le palier.' },
      { t: 'Que se passe-t-il dans six mois ?', x: 'Faites préciser la garantie : durée, pièces couvertes, démarche. La nôtre est d’un an et s’active avec une simple photo.' },
    ],
  },
  faq: [
    { q: 'Je m’installe avec mon conjoint : comment vérifier nos deux lits ?', a: 'Examinez-les avant de les réunir. Démontez les sommiers, éclairez les coutures et les trous de vis, puis échangez les rôles pour garder un regard neuf. Si l’un des lits porte des points noirs, laissez-le dans l’ancien logement et envoyez-nous une photo. Il se traite mieux là-bas que dans un appartement plein de cartons.' },
    { q: 'Une housse anti-punaises suffit-elle à se débarrasser de l’infestation ?', a: 'Non. Elle protège ou isole le matelas, mais les insectes logés dans le sommier, la tête de lit ou les plinthes restent actifs. Son utilité est ailleurs : elle facilite la surveillance et retire des cachettes. Installez-la après le premier passage, choisissez un modèle à fermeture fine et ne la retirez pas pendant plusieurs mois.' },
    { q: 'Mon enfant a dormi chez un ami dont le logement est infesté : que faire ?', a: 'Lavez à 60 °C tout ce qu’il a porté et son duvet, si l’étiquette l’autorise. Le sac se vide au-dessus de la baignoire et se contrôle aux coutures. Regardez ensuite son lit une fois par semaine pendant un mois. Inutile de traiter la chambre par précaution tant qu’aucune trace n’apparaît.' },
    { q: 'Combien de temps garder un drap blanc après le traitement des punaises de lit ?', a: 'Jusqu’au second passage au minimum, puis encore quelques semaines. Un tissu uni et clair révèle une tache au premier coup d’œil, là où un motif la dissimule. Prenez-le en photo avant de le laver si vous voyez un point sombre. Au bout de deux mois sans indice, revenez à vos parures habituelles.' },
    { q: 'Un sommier tapissier est-il plus difficile à traiter qu’un sommier à lattes ?', a: 'Oui, car sa toile et son rembourrage cachent l’intérieur. Nous ouvrons la toile du dessous quand c’est nécessaire, avec votre accord, pour atteindre le cadre par le froid. Un sommier à lattes se contrôle à l’œil nu en quelques minutes. Si vous devez racheter un lit, ce détail mérite de peser dans le choix.' },
    { q: 'Puis-je obtenir une intervention en urgence si je reçois des amis ce week-end ?', a: 'Appelez dès maintenant au 07 68 07 72 19 : nous travaillons sept jours sur sept et cherchons le premier créneau libre. Une seule visite ne permet pas de faire dormir des invités sereinement, puisque des œufs peuvent encore éclore. Proposez-leur un hôtel, gardez le dîner et reprenez les nuits d’amis après le second passage.' },
  ],
}
export default plus
