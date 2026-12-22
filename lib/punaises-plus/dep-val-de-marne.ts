import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: 'DEP-94',
  signes: {
    titre: 'Punaises de lit dans le Val-de-Marne : les indices, photo par photo',
    intro: 'Six images valent mieux qu’une longue description. Sous chacune, nous indiquons où regarder dans un logement du département, de la tour d’après-guerre au pavillon de la Brie.',
    items: [
      'Brune, plate, large comme une lentille. Dans un studio de Cachan ou d’Ivry, dépliez entièrement le **clic-clac** : elle aime la charnière, là où le tissu est pincé.',
      'De 1,5 à 4,5 mm selon l’âge, couleur paille puis rouge après le repas. Éclairez la rainure du **cadre de lit** d’un enfant, côté mur.',
      'Un millimètre, blanc nacré, collé au support. Les lames de parquet de **Vincennes** et de Saint-Mandé en cachent sous leur bord ; un ongle ne les décroche pas.',
      'Ce sont des déjections, sombres et rondes. Elles tachent le bois brut des lattes et le papier peint, à hauteur d’oreiller.',
      'Des boutons en ligne ou groupés, sur une peau restée découverte. Deux personnes du même lit peuvent réagir de façon opposée.',
      'Adultes, jeunes et mues réunis au même endroit : le foyer. Dans une maison de **Saint-Maur**, il se tient parfois derrière la tête de lit fixée au mur. Prenez la photo, puis remettez tout en place.',
    ],
  },
  chiffres: {
    titre: 'Logements et punaises de lit : le Val-de-Marne comparé ville à ville',
    intro: 'Le département n’a pas une réalité mais quarante-sept. Voici dix données du recensement, lues avec l’œil d’un technicien qui prépare sa visite. Aucune ne compte les insectes : toutes décrivent les endroits où ils pourraient s’installer.',
    lignes: [
      { i: 'Studios et logements d’une pièce', v: '72 511, soit 11,6 %', x: 'Ivry-sur-Seine arrive en tête, plus d’un logement sur cinq ; Ormesson-sur-Marne ferme la marche. Ici on contrôle une pièce, là une maison entière.' },
      { i: 'Trois-pièces', v: '183 796, soit 29,5 %', x: 'Le logement le plus courant du 94. Deux chambres, un séjour, un couloir : quatre zones à relier avant de choisir la méthode.' },
      { i: 'Maisons', v: '138 188, soit 20,4 %', x: 'Elles dominent à Santeny, Mandres-les-Roses, Périgny ou Noiseau, et disparaissent quasiment à Charenton-le-Pont.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '289 739, soit 46,5 %', x: 'Dix ans de placards pleins et de meubles qui n’ont jamais bougé. L’insecte profite de cette tranquillité.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '69 531, soit 11,2 %', x: 'Ivry-sur-Seine et Vincennes ont les parts les plus fortes, Noiseau la plus faible. Plus on déménage, plus on doit regarder la literie des autres.' },
      { i: 'Ancienneté moyenne d’un propriétaire', v: '17,8 ans', x: 'Contre 10,9 ans pour un locataire. Le propriétaire connaît sa maison par cœur, mais rarement le dessous de son sommier.' },
      { i: 'Logements bâtis avant 1919', v: '30 614, soit 5,0 %', x: 'Peu, comparé à Paris. Quand le bois et le plâtre sont là, en revanche, la vapeur sèche devient l’outil principal.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '166 431, soit 27,2 %', x: 'Doublages en plaques, moquettes collées, coffres de volets : des cavités que l’on sonde à la lampe.' },
      { i: 'Chambres d’hôtel', v: '7 965 dans 90 hôtels', x: 'Rungis en réunit la plus forte part, devant Ivry-sur-Seine et Le Kremlin-Bicêtre. Plusieurs villes de la Brie n’en ont aucune.' },
      { i: 'Habitants de 80 ans ou plus', v: '63 658, soit 4,5 %', x: 'La peau réagit moins avec l’âge. Pour un parent, ce sont les draps qu’il faut interroger, pas les démangeaisons.' },
    ],
    note: 'Source : recensement de la population 2023 et parc hôtelier au 1er janvier 2026, publiés par l’Insee. Le classement des villes porte sur les communes comparées par nos soins. Pour les chiffres nationaux sur l’insecte lui-même, consultez le [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'À chaque logement du Val-de-Marne sa méthode contre les punaises de lit',
    intro: 'Six habitations que l’on croise entre Gentilly et Mandres-les-Roses. Trouvez la plus proche de la vôtre : le tableau indique le point faible, la technique et votre part du travail.',
    lignes: [
      { l: 'Appartement traversant en tour, à Choisy ou à Créteil', risque: 'Passages de tuyaux, coffrage de la gaine, chambre côté palier', methode: 'Combinaison des trois techniques, puis calfeutrage des trous', preparer: 'Obtenir du gardien les noms des étages déjà signalés' },
      { l: 'Deux-pièces ancien à Saint-Mandé', risque: 'Plinthes hautes, parquet, encadrement de porte', methode: '**Vapeur sèche** au ras des lames, **froid** sur le lit', preparer: 'Décrocher les cadres au-dessus de la tête de lit' },
      { l: 'Pavillon d’entre-deux-guerres à Villiers ou à Champigny', risque: 'Fissures des cloisons, lambris, escalier de bois', methode: 'Chaleur dans les fentes, barrière insecticide si la colonie est ancienne', preparer: 'Dégager les murs de chambre sur une largeur de bras' },
      { l: 'Studio meublé à deux pas du métro 7 ou 14', risque: 'Convertible, matelas fourni, tringle à rideaux', methode: 'Neige carbonique sur tout le couchage, dès **290 € TTC**', preparer: 'Prévenir le bailleur, garder l’inventaire du meublé' },
      { l: 'Maison de village à Santeny ou à Périgny', risque: 'Chambre du haut, grenier, lit de secours', methode: 'Inspection de chaque couchage, traitement le même jour', preparer: 'Laisser au grenier ce qui s’y trouve déjà' },
      { l: 'Chambre d’hôtel dans la zone d’Orly', risque: 'Panneau de tête, porte-valises, banquette', methode: 'Froid, puis visite des deux chambres mitoyennes', preparer: 'Suspendre la vente de la chambre, noter le dernier séjour' },
    ],
    fin: 'Votre logement mélange deux lignes ? C’est possible, par exemple dans une maison divisée en appartements. Envoyez deux photos, celle du lit et celle de la pièce, et consultez en attendant les [critères de prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Le carnet pratique du Val-de-Marnais face aux punaises de lit',
    intro: 'Acheter, recevoir, travailler de nuit, veiller sur un parent : la punaise de lit s’invite dans des moments ordinaires. Sept d’entre eux, avec la conduite à tenir.',
    blocs: [
      {
        t: 'La visite d’achat : ce que personne ne pense à demander',
        paras: [
          'On interroge le vendeur sur la toiture, la chaudière, les charges. Rarement sur la literie. Aucun des diagnostics habituels ne parle de cet insecte, et une chambre bien rangée peut le cacher. La question se pose donc à voix haute, sans agressivité : « Avez-vous déjà fait traiter le logement ? » Une réponse franche, accompagnée d’une attestation, est plutôt rassurante : le problème a été vu et suivi.',
          'Pendant la contre-visite, accordez-vous trois regards. La plinthe derrière le lit, d’abord ; l’angle du plafond au-dessus de la tringle, ensuite ; la prise du chevet, enfin. Des points sombres et ronds, groupés, demandent une explication. Un trait de poussière, lui, s’essuie et ne revient pas. Notre article sur les [cachettes des punaises](/blog/ou-se-cachent-les-punaises-de-lit) complète cette liste.',
          'Si vous achetez une maison meublée, à Villecresnes ou à Sucy par exemple, négociez le départ des matelas avant la remise des clés. Vous économisez une benne et un doute. Les armoires en bois plein, elles, peuvent rester : elles se contrôlent tiroir après tiroir. Et si une trace apparaît dans la semaine qui suit la signature, ne montez pas encore votre propre literie. Un **traitement des punaises de lit** mené dans des pièces vides demande moins de temps, et vos meubles restent hors de cause.',
        ],
      },
      {
        t: 'La chambre d’amis, cette pièce que l’on oublie dans un pavillon',
        paras: [
          'Elle sert à Noël, aux grandes vacances, puis la porte se referme. Dans les communes pavillonnaires du 94, c’est l’une des pièces que nous demandons à voir en priorité. Le raisonnement est simple : un invité a pu y déposer une femelle, et personne n’a dormi là depuis pour s’en apercevoir. Privé de repas, un adulte patiente des mois.',
          'Quand la colonie a faim, elle se met en marche. Elle suit le couloir, passe sous la porte, gagne la chambre la plus proche. On cherche alors l’origine dans la literie des parents, alors que tout a commencé trois mètres plus loin. Voilà pourquoi nous posons une question qui surprend : **qui a dormi chez vous depuis l’été ?**',
          'Quelques habitudes évitent ce scénario. Défaites le lit le jour du départ, pas la veille de la visite suivante. Laissez le matelas nu, couvert d’une [housse claire](/blog/housse-anti-punaises-de-lit). Rangez les couvertures dans une boîte fermée plutôt que sur l’étagère du palier. Enfin, dormez-y vous-même une nuit de temps en temps : c’est le contrôle le plus honnête qui soit. Si vous tombez sur un insecte, ne condamnez pas la pièce avec du ruban adhésif ; la fente sous la plinthe, elle, restera ouverte.',
        ],
      },
      {
        t: 'Une tour, quatre-vingts portes : comment s’organiser sans se fâcher',
        paras: [
          'Dans un grand ensemble, le plus difficile n’est pas de tuer l’insecte. C’est d’obtenir que les bonnes portes s’ouvrent la même semaine. Chacun a ses raisons : le travail, la pudeur, la crainte d’être montré du doigt. Un locataire de **Vitry** ou de **Fresnes** qui prend les devants rend service à toute la colonne.',
          'Commencez par le gardien, à défaut par l’amicale des locataires. Donnez-lui une information précise : l’étage, la pièce, la date. Demandez une visite en croix, c’est-à-dire votre appartement, celui du dessus, celui du dessous et les deux voisins de palier. Cette croix suffit dans un premier temps. Élargir à l’immeuble complet avant d’avoir regardé fait perdre de l’argent et de la bonne volonté.',
          'Reste le voisin absent. Une affiche dans l’ascenseur, neutre et datée, fonctionne mieux qu’un mot glissé sous sa porte. Proposez un créneau en soirée ou le samedi, puisque le prix n’en dépend pas. Et si l’appartement est vide, dites-le au bailleur : un logement sans locataire garde ses fissures, ses plinthes et, parfois, ses pensionnaires. L’histoire se termine quand la dernière porte de la croix a été vue deux fois, pas quand les piqûres s’arrêtent chez le premier signalant.',
        ],
      },
      {
        t: 'Relogement, réhabilitation, chantier : profiter du grand remue-ménage',
        paras: [
          'Cités rénovées à Bonneuil et à Alfortville, centre ancien requalifié à Villeneuve-Saint-Georges, immeubles neufs à Ivry et à Valenton : une partie du département fait ses cartons. Un relogement est une chance, à condition de placer le contrôle **avant** le camion. Une fois les meubles montés au nouvel étage, la colonie a gagné une adresse toute neuve.',
          'Voici un ordre qui marche. Dix jours avant, triez : ce qui part, ce qui se donne, ce qui se jette. Un matelas à jeter s’emballe dans la chambre, pas sur le trottoir. La semaine du départ, lavez la literie à 60 °C ([mode d’emploi](/blog/traiter-vetements-punaises-de-lit)) et gardez-la en sacs jusqu’au premier soir. Découvrir un doute au moment de charger, c’est trop tard : il ne reste que de mauvaises solutions.',
          'Demandez aussi au bailleur si l’ancien immeuble a connu des signalements. S’il répond oui, faites inspecter le mobilier au départ plutôt que l’appartement à l’arrivée. Pendant les travaux en site occupé, enfin, méfiez-vous des cloisons ouvertes : quand un ouvrier perce une gaine, il crée un passage entre deux cuisines, et parfois entre deux chambres. Faites reboucher au fur et à mesure, pas à la fin du chantier.',
        ],
      },
      {
        t: 'Travailler à l’aéroport, au marché ou à l’hôpital : rentrer sans passager',
        paras: [
          'Orly se lève tôt, Rungis se couche tard, et les services de garde ne ferment jamais. Ces métiers ont deux points communs : un vestiaire partagé et un sommeil décalé. Le vestiaire n’est pas un nid, puisque personne n’y passe la nuit. Un fauteuil de repos ou un lit de garde, si. Regardez-le comme vous regarderiez un lit d’hôtel, avant d’y poser votre veste.',
          'Le sac de travail mérite une place fixe chez vous. Un crochet dans l’entrée, un bac en plastique dans le cellier, tout convient sauf le pied du lit. La blouse ou la tenue se change avant d’entrer dans la chambre et part au lavage chaud si un collègue a signalé quelque chose. Pour les équipages et les commerciaux qui voyagent, la valise dort debout, fermée, loin de la couette. L’article sur les [punaises de lit au travail](/blog/punaises-de-lit-au-travail) précise ce que l’employeur doit organiser.',
          'Autre détail utile : si vous dormez de neuf heures à quinze heures, vos piqûres apparaîtront l’après-midi. Les médecins comme les proches pensent alors au moustique. Notez l’heure du coucher à côté de celle des boutons. Cette petite table, tenue une semaine, aide davantage qu’une série de photos floues, et elle nous dit à quel moment venir sans vous réveiller.',
        ],
      },
      {
        t: 'Deux maisons, une nounou, des cousins : la famille qui circule',
        paras: [
          'Le Val-de-Marne compte 80 808 familles monoparentales, et bien plus de grands-parents qui prennent le relais le mercredi. Un enfant dort ainsi dans deux ou trois lits par mois. Si un seul de ces lits est atteint, les autres reçoivent la visite à leur tour. La règle tient en une phrase : l’adulte qui trouve prévient les deux autres **avant** de faire le ménage.',
          'Pour les bagages, choisissez un sac qui passe en machine et videz-le près du tambour. Le doudou voyage dans une pochette fermée ; s’il ne supporte pas le lavage, trois jours au congélateur à −20 °C le règlent, à condition d’en avoir un second. Le lit parapluie, lui, se déplie dehors ou dans la baignoire, car ses coutures et ses tubes creux abritent très bien une larve.',
          'Et chez l’assistante maternelle ? Parlez-lui directement, sans passer par les autres parents. Elle accueille plusieurs enfants, son logement est aussi son lieu de travail, et une rumeur lui coûte plus cher qu’une inspection. Nous pouvons visiter son domicile en fin de journée, traiter par le froid les lits de sieste et remettre une attestation. Pour distinguer les boutons, comparez avec notre page [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Aider un parent âgé sans bouleverser sa maison',
        paras: [
          'Il vit à L’Haÿ, à Ormesson ou au Kremlin-Bicêtre, dans le même lit depuis trente ans. Il ne se plaint de rien. C’est l’aide à domicile qui voit les taches en changeant les draps. Première chose : ne pas annoncer la nouvelle comme une catastrophe. Expliquez que l’insecte arrive dans un sac, chez des gens très soigneux, et qu’il se traite sur place.',
          'Ne videz pas la chambre en son absence. Un parent désorienté par des meubles déplacés risque la chute, et les affaires emportées chez vous peuvent transporter la colonie. Préparez plutôt une chaise confortable dans la pièce voisine, ses médicaments à portée de main, un thermos. Nous travaillons autour de ses habitudes : le lit est rendu prêt à dormir le soir même.',
          'Prévenez enfin toutes les personnes qui passent, infirmière, kiné, porteur de repas. Elles poseront leur sac sur une chaise plutôt que sur le lit, et vérifieront le leur. Convenez d’un seul interlocuteur dans la famille, avec un double des clés et le devis. La seconde visite, dix à quinze jours plus tard, se fait alors sans que personne n’ait à tout réexpliquer. Gardez l’attestation avec les papiers médicaux : elle rassurera l’hôpital ou la résidence qui l’accueillerait ensuite.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans le 94 : exemple type d’un T3 à Champigny, du premier doute au dernier contrôle',
    intro: 'Situation type : une mère et deux adolescents, sixième étage, des points noirs vus derrière un lit mezzanine. Voici les étapes qu’ils traverseraient avec nous.',
    etapes: [
      { t: 'Le soir du doute', x: 'La mère photographie la latte, met un insecte sous ruban adhésif et nous écrit. Personne ne change de lit. Le message part aussi au bailleur, avec la même image.' },
      { t: 'Le prix sur la table', x: 'Trois pièces, deux chambres atteintes, un canapé à vérifier : le devis est rédigé gratuitement et ne l’engage à rien. Elle l’accepte, le rendez-vous est posé un samedi.' },
      { t: 'La préparation en famille', x: 'Chacun s’occupe de sa chambre. Vêtements en sacs, machine à 60 °C, câbles débranchés. La mezzanine reste montée : c’est nous qui l’ouvrirons.' },
      { t: 'La première visite', x: 'Le technicien commence par la mezzanine, suit les vis, puis contrôle le lit de la mère et le séjour. Froid sur les couchages, vapeur dans les barreaux, barrière dans la fissure du mur commun.' },
      { t: 'L’entre-deux', x: 'Quelques piqûres peuvent encore survenir : des larves sortent des derniers œufs. On les note, on ne vaporise rien. Le second rendez-vous est déjà fixé, dix à quinze jours après.' },
      { t: 'La suite', x: 'Seconde visite, attestation, et un an de garantie. Le bailleur, prévenu depuis le début, fait vérifier l’appartement du dessous avec notre relevé en main.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son entreprise contre les punaises de lit dans le Val-de-Marne : six preuves à réclamer',
    intro: 'Une société de désinsectisation se juge sur des papiers et sur des réponses, pas sur une promesse. Demandez ces six éléments à chaque professionnel que vous contactez, y compris à nous.',
    criteres: [
      { t: 'Une adresse où écrire', x: 'Siège, téléphone, nom de l’entreprise sur le devis. Nous sommes à **Saint-Maurice**, et vous pouvez vérifier la commune sur nos documents.' },
      { t: 'Un devis qui détaille', x: 'Les pièces, la technique, le nombre de visites, le total. Une ligne unique « traitement » ne permet ni de comparer, ni de contester.' },
      { t: 'Deux passages compris', x: 'Un œuf éclot en 7 à 15 jours : une visite unique laisse la suite au hasard. Chez nous la seconde figure sur le même devis, sans supplément.' },
      { t: 'Le Certibiocide', x: 'Ce certificat autorise l’emploi des produits professionnels. Tout **exterminateur** qui en pulvérise doit le détenir, et le montrer quand on le lui demande.' },
      { t: 'Le droit de poser des questions', x: 'Pourquoi un insecticide dans cette pièce ? Peut-on s’en passer ? Le technicien doit répondre simplement et proposer une autre voie quand elle existe.' },
      { t: 'Une fin écrite', x: 'Garantie, durée, conditions, attestation. La nôtre est d’un an ; le document sert ensuite au bailleur, à l’agence ou au notaire.' },
    ],
  },
  faq: [
    { q: 'Le vendeur d’un appartement doit-il signaler des punaises de lit ?', a: 'Un vendeur honnête en parle, et vous avez tout intérêt à poser la question par écrit avant de signer. Demandez la date du traitement et l’attestation. Si l’on vous répond qu’il n’y a rien, regardez quand même les plinthes et les prises de la chambre pendant la visite. En cas de litige, rapprochez-vous de votre notaire.' },
    { q: 'Quelle est la première pièce à inspecter dans un pavillon du 94 ?', a: 'Celle où l’on a été piqué en premier, puis la chambre d’amis. L’une montre où la colonie se nourrit, l’autre d’où elle peut venir. Continuez avec le canapé du séjour et tout couchage d’appoint, même rangé. Le jardin, le garage et la cuisine viennent en dernier : l’insecte reste près des dormeurs.' },
    { q: 'Peut-on traiter un seul appartement dans une tour de vingt étages ?', a: 'Oui, si les logements qui l’entourent ont été contrôlés et trouvés sains. L’important est de regarder au-dessus, au-dessous et de chaque côté avant de conclure. Quand un voisin est atteint lui aussi, mieux vaut programmer les deux visites la même semaine, sans quoi l’insecte passera d’un logement à l’autre par la gaine.' },
    { q: 'Je travaille de nuit à Rungis : comment se passe le rendez-vous ?', a: 'Nous choisissons une heure où vous êtes réveillé, en fin d’après-midi, en soirée ou le week-end, sans supplément. Précisez votre rythme dès l’appel, car il change la manière de lire les piqûres. Pendant le travail au froid ou à la vapeur, vous restez dans une autre pièce ; votre lit est de nouveau utilisable ensuite.' },
    { q: 'Un lit mezzanine ou superposé se traite-t-il sans être jeté ?', a: 'Oui. Ses perçages, ses barreaux et ses vis sont des cachettes, mais la vapeur sèche et la neige carbonique y pénètrent bien. Laissez-le monté jusqu’à notre visite : démonté trop tôt, il répandrait des insectes dans la pièce. Le technicien ouvre lui-même les assemblages suspects, puis vous dit quelles vis resserrer.' },
    { q: 'Urgence avant un état des lieux dans le Val-de-Marne : que faire ?', a: 'Appelez dès que la date est connue et envoyez une photo du lit. Le calendrier compte, puisque deux visites espacées de dix à quinze jours sont nécessaires. Si le bail se termine avant la seconde, prévenez le bailleur et remettez-lui notre constat : le suivi continue alors avec lui, dans le logement vide.' },
  ],
}

export default plus
