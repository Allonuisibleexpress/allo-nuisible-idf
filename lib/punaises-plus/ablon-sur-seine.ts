import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94001',
  signes: {
    titre: 'Ablon-sur-Seine : reconnaître les punaises de lit à leurs six empreintes',
    intro: 'Du deux-pièces proche de la gare à la vieille maison du quai, chaque logement ablonais a ses angles morts. Cherchez dans un rayon d’un bras autour de l’oreiller avant d’aller plus loin.',
    items: [
      'Acajou clair, ovale, striée en travers du dos. Sous un **lit mezzanine**, regardez les tubes et les capuchons de plastique aux extrémités : elle y entre tête la première.',
      'Une miniature translucide de l’adulte. Tendez une feuille blanche sous la latte et tapotez : ce qui tombe et se remet à marcher mérite une photo.',
      'Collés debout, serrés, d’un blanc de porcelaine. Dans les chambres d’avant 1970, explorez les fissures du **plâtre** derrière le radiateur et l’ourlet du voilage.',
      'Une pluie de points foncés sur une taie claire, parfois accompagnée d’une petite trace rouge étirée. Le bois verni du lit en garde aussi, visibles à contre-jour.',
      'Elles se regroupent où la peau dépasse : poignets, nuque, chevilles. Un frère piqué dans le lit du bas, un autre indemne en haut, et l’enquête a déjà un point de départ.',
      'Un recoin habité par toutes les générations, du jeune à l’adulte. Il dégage parfois une odeur sucrée et lourde ; ne vaporisez rien, vous le feriez éclater.',
    ],
  },
  chiffres: {
    titre: 'Ablon-sur-Seine : ce que les logements disent du risque de punaises de lit',
    intro: 'On décrit la ville par ses jardins et ses quais. Le recensement ajoute une nuance de taille : deux logements sur trois y sont des appartements, et une bonne part date des décennies d’après-guerre.',
    lignes: [
      { i: 'Appartements', v: '1 767, soit 66,6 %', x: 'La carte postale montre des pavillons, la statistique montre des paliers. Un contrôle se pense donc aussi en hauteur.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '1 007, soit 43,6 %', x: 'La plus grosse génération de la ville : colonnes de chauffage, parquets mosaïque, cloisons de brique creuse.' },
      { i: 'Logements bâtis avant 1919', v: '205, soit 8,9 %', x: 'Une part qui compte dans une si petite ville. Les bois y ont travaillé, et chaque interstice a eu un siècle pour s’ouvrir.' },
      { i: 'Trois-pièces', v: '676, soit 28,3 %', x: 'Le logement type. Deux enfants y partagent une chambre, et l’insecte y trouve deux dormeurs à un mètre d’écart.' },
      { i: 'Couples avec enfants', v: '775, soit 32,4 % des ménages', x: 'Ils étaient 653 en 2012. Des familles s’installent, avec des lits qui passent d’un cadet à l’autre.' },
      { i: 'Familles monoparentales', v: '360, contre 266 en 2012', x: 'Mille personnes vivent dans ces foyers. La préparation doit y tenir compte d’un seul salaire et d’un seul agenda.' },
      { i: 'Emménagés depuis cinq à neuf ans', v: '561 ménages, soit 23,5 %', x: 'Assez longtemps pour avoir reçu des meubles, trop peu pour connaître tous ses voisins.' },
      { i: 'Ménages locataires', v: '943, soit 39,5 %', x: 'Leur part monte depuis 2012. Pour eux, tout commence par un signalement au propriétaire, écrit et daté.' },
      { i: 'Hommes vivant seuls', v: '409, contre 300 en 2012', x: 'Des petits logements où le lit sert aussi de canapé. Les traces y sont proches les unes des autres, donc plus rapides à trouver.' },
    ],
    note: 'Chiffres du recensement de 2023, avec les valeurs de 2012 pour montrer la tendance. Ils renseignent sur la façon d’habiter Ablon ; aucune administration n’y tient le compte des punaises.',
  },
  logements: {
    titre: 'Quai, gare ou rue calme : le traitement des punaises de lit selon votre logement à Ablon-sur-Seine',
    intro: 'Un même traitement appliqué partout serait une facilité. Voici ce qui change d’une adresse à l’autre, et ce que nous attendons de vous avant la visite.',
    lignes: [
      { l: 'Trois-pièces d’après-guerre, chambre partagée', risque: 'Lits superposés, plinthe, tuyau de chauffage', methode: '**Cryogénie** lit par lit, vapeur autour du tuyau', preparer: 'Retirer les étagères accrochées aux montants' },
      { l: 'Maison d’avant 1919 près du quai', risque: 'Lames disjointes, huisseries, alcôve', methode: '**Vapeur sèche** à petite vitesse, froid sur les étoffes', preparer: 'Rouler les tapis et les laisser dans la pièce' },
      { l: 'Petit logement d’homme seul', risque: 'Canapé-lit, tas de linge, bureau accolé', methode: 'Neige carbonique, inspection du mobilier voisin', preparer: 'Mettre le linge du sol en sacs avant toute lessive' },
      { l: 'Appartement en copropriété', risque: 'Colonne montante, faux plafond, chambre mitoyenne', methode: 'Protocole **mixte**, voisins contrôlés le même matin si possible', preparer: 'Avertir le syndic et demander un accès aux gaines' },
      { l: 'Pavillon avec chambre sous les toits', risque: 'Lit mansardé, trappe, valises stockées', methode: 'Froid sur la literie, contrôle de l’étage inférieur', preparer: 'Laisser les valises fermées à leur place' },
      { l: 'Studio aménagé dans une maison', risque: 'Cloison légère, lit unique, tuyaux communs avec l’habitation', methode: 'Traitement au froid du studio, contrôle des pièces attenantes', preparer: 'Prévenir l’occupant et convenir d’une heure commune' },
    ],
    fin: 'La méthode proposée peut évoluer après l’inspection ; le prix, lui, vous est expliqué avant que l’on commence. Les principes de calcul sont détaillés sur notre page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Habiter Ablon-sur-Seine sans punaises de lit : la vie en appartement, en famille et sur la route',
    intro: 'Une chambre pour deux, une assemblée de copropriété, une laverie, un retour de randonnée à vélo. Voilà des sujets que l’on traite rarement ensemble. Ils ont pourtant un insecte en commun.',
    blocs: [
      {
        t: 'Une chambre pour deux frères : faire de la place à la lampe',
        paras: [
          'Dans un trois-pièces, la chambre des enfants est une petite ville. Deux lits, un bureau, une étagère, des guirlandes, des affiches qui se chevauchent. On y trouve de tout, y compris des cachettes idéales : les capuchons des tubes d’une mezzanine, l’échelle vissée, le dos d’un poster collé contre le mur. Allégez d’abord les vingt centimètres qui entourent les matelas.',
          'Inspectez le lit du haut assis en bas, la lampe vers le ciel. Les traces se logent **sous le plan de couchage**, là où l’on ne met jamais la tête. Continuez par les vis. Si seul l’un des enfants est piqué, n’échangez pas les lits « pour voir » : l’expérience coûte une seconde infestation. Regardez plutôt les deux couchages, car l’absence de bouton n’innocente personne ([comprendre les piqûres](/blog/piqures-de-punaises-de-lit)).',
          'Les fratries ont une autre particularité. Les vêtements descendent du grand au petit, le duvet aussi, et le sac de judo fait la navette. Donnez à chacun une caisse à son nom, fermée, pour ce qui touche le lit. Le jour du traitement des punaises de lit, les peluches se trient en deux tas : lavables à 60 °C, ou destinées au congélateur pendant 72 heures au moins. Laissez les enfants choisir l’ordre. Ils acceptent mieux ce qu’ils ont organisé, et un doudou qui part « en voyage au pôle Nord » pour trois jours se supporte presque avec fierté.',
        ],
      },
      {
        t: 'Copropriété : mettre la question à l’ordre du jour sans désigner personne',
        paras: [
          'Avec 1 767 appartements, la commune compte plus de copropriétaires qu’on ne le croit. Le sujet des punaises surgit d’ordinaire trop tard, dans un couloir, entre deux portes. Il gagnerait à être abordé une fois à froid. En assemblée, proposez une règle courte : qui prévenir, sous quel délai, comment accéder aux gaines, que faire d’un matelas à jeter.',
          'Cette règle a un mérite : elle protège celui qui parle. L’habitant qui signale une trace **ne devient pas « l’appartement à problème »**, il applique une décision collective. Le syndic, de son côté, sait qu’il doit proposer un contrôle aux logements voisins. Il lui faut les coordonnées des occupants réels, pas seulement celles des bailleurs, sans quoi la première semaine se perd en appels sans réponse. Une liste à jour vaut toutes les circulaires.',
          'Au moment d’intervenir, chacun fait traiter son lot, et les parties communes atteintes relèvent de la copropriété. Grouper les visites a du sens lorsque deux logements se touchent. Une seule matinée, une seule gaine ouverte, un compte rendu commun. Demandez que l’attestation mentionne chaque appartement séparément. Vous en aurez besoin le jour où l’un des lots sera vendu, et la question du traitement des punaises de lit ne reviendra pas sur la table.',
        ],
      },
      {
        t: 'Sans machine à la maison : la laverie, mode d’emploi',
        paras: [
          'Laver à 60 °C est simple quand le tambour est au bout du couloir. Dans un petit logement, on descend au bas de la rue avec un cabas, et les ennuis commencent là. Un sac de toile ouvert, posé sur un banc, peut semer un insecte devant dix inconnus. L’inverse arrive aussi. Quelques règles de politesse règlent les deux risques.',
          'Fermez le linge chez vous, dans un sac étanche noué. Sur place, videz-le **directement du sac dans la machine**, sans passer par la table de pliage. Jetez aussitôt ce premier sac. Choisissez le programme à 60 °C, puis le séchage le plus chaud que vos textiles supportent. À la sortie, rangez les vêtements encore tièdes dans un second sac, propre, que vous n’avez posé nulle part dans la chambre.',
          'Échelonnez vos tournées. Le lit d’abord, les pyjamas, les serviettes, puis une tenue par personne. Le reste peut attendre au fond d’un sac fermé jusqu’à la visite du technicien. Inutile de vider l’armoire un dimanche entier : ce que l’on a lavé trop tôt et remis près du lit serait à refaire. Pour les lainages et les chaussures, notre page [vêtements et punaises](/blog/traiter-vetements-punaises-de-lit) propose d’autres solutions.',
        ],
      },
      {
        t: 'À vélo le long de l’eau : gîtes, sacoches et retours tardifs',
        paras: [
          'Les cyclistes connaissent l’écluse et les berges. Certains poussent plus loin, une semaine, d’étape en étape. Chaque nuit, un matelas différent. Chaque matin, des sacoches refaites à la hâte. Le vélo n’y est pour rien, les berges non plus. Ce sont les cinq ou six lits du parcours qui font de ce voyage lent une série de rencontres possibles.',
          'La sacoche a un avantage sur la valise : elle peut rester dehors. Accrochez-la au vélo, au garage ou au local, plutôt que dans la chambre d’étape. Gardez avec vous un petit sac de nuit, clair, facile à retourner. Au réveil, **secouez le duvet dehors** et jetez un œil aux coutures avant de le rouler. Deux minutes, pendant que le café passe.',
          'Au retour, il est tard, on est fourbu, et tout finit en tas au pied du lit. C’est exactement ce qu’il faut éviter. Laissez les sacoches au local à vélos jusqu’au lendemain. Lavez, séchez, aspirez les fonds rigides et les rabats. Si des boutons apparaissent dans la semaine, reprenez la liste des étapes. L’hébergeur vous remerciera d’un message précis, avec la date et la chambre, bien plus que d’un avis rageur publié en ligne.',
        ],
      },
      {
        t: 'Immeubles d’après-guerre : le radiateur, le tuyau, la chambre du dessus',
        paras: [
          'Plus de mille résidences principales ont été achevées entre 1946 et 1970. Elles ont un air de famille : murs peints plusieurs fois, colonnes de chauffage apparentes, petits carreaux de parquet collés. Autour de chaque tuyau, le plancher a été percé un peu large. Une collerette dissimule le trou. Dessous passe un courant d’air, et parfois autre chose.',
          'Faites glisser cette collerette vers le haut et regardez. Si vous voyez des taches, laissez-la en place et photographiez. N’injectez ni mousse ni mastic : **boucher avant de traiter enferme la colonie** ou la détourne vers l’étage. La [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) convient à ces passages étroits, avec un produit en fente si le foyer est ancien. Le rebouchage vient ensuite, comme une finition. Prévenez l’occupant du dessus le même jour : la collerette de son plancher est le plafond de la vôtre, et un simple coup de lampe chez lui complète l’enquête.',
          'Le parquet mosaïque, lui, se décolle par endroits. Un carreau qui bouge sous le pied, près du lit, forme une trappe miniature. Repérez-le avec une pastille de couleur. Quant aux couches de papier peint superposées, un bord qui rebique derrière la tête de lit peut suffire. Ne tirez pas dessus. Dites au technicien ce que vous avez vu, il décidera s’il ouvre ou s’il traite en l’état, sans dégrader votre décor.',
        ],
      },
      {
        t: 'Le lit qui change de main au sein de la famille',
        paras: [
          'Un enfant grandit, le lit à barreaux monte chez une cousine, le lit d’une place arrive de chez les grands-parents. Personne n’a l’impression d’acheter d’occasion. C’en est pourtant, avec une affection en plus et une vérification en moins. On n’ose pas éclairer le sommier de sa propre belle-mère. Osez, en riant si besoin.',
          'Demandez simplement **où l’objet a passé la dernière année** : une chambre occupée, un grenier, une cave ? Démontez-le devant la personne, sur un drap clair. Les tasseaux, les encoches des lattes et les patins se vérifient en dix minutes. Gardez la visserie neuve pour le remontage, les vieux trous rebouchés à la pâte à bois. Le matelas, lui, reste où il est : on n’en récupère pas, même de famille.',
          'Si vous découvrez des œufs, ces petits grains blancs collés au bois, la nouvelle concerne deux foyers. Prévenez celui d’où vient le meuble avant de chercher un coupable. Le guide pour [reconnaître les œufs](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer) aide à lever l’incertitude. Un exterminateur pourra traiter le lit sur place, à l’état démonté, et inspecter la chambre qui l’attendait.',
        ],
      },
      {
        t: 'Vivre seul avec un canapé-lit : la pièce qui fait tout',
        paras: [
          'Ablon compte 409 hommes seuls et 364 femmes seules. Dans les logements d’une ou deux pièces, le même meuble sert de siège, de table à repas et de lit. On le replie le matin, encore tiède, avec la couette à l’intérieur. L’insecte n’a plus un mètre à parcourir : son dormeur, sa cachette et l’obscurité tiennent dans un seul coffre.',
          'Prenez l’habitude de laisser le couchage **ouvert pendant une demi-heure** au lever, fenêtre entrebâillée. Vous verrez ce qui s’y promène, et l’humidité s’en ira. Une fois par mois, tirez le meuble de vingt centimètres et regardez la plinthe, puis la toile sombre tendue sous le mécanisme. Une déchirure à cet endroit se recoud ; avec des grains noirs autour, elle se photographie d’abord. Notre article sur les [punaises dans le canapé](/blog/punaises-de-lit-canape) montre où regarder ensuite.',
          'La petite surface a une contrepartie agréable : tout s’inspecte en une seule visite. Pour un studio ou un T1, le traitement des punaises de lit débute à 290 € TTC avec ses deux passages compris. En cas d’urgence, une chambre unique se photographie en une minute et nous permet de répondre vite. Si vous vivez en location, transmettez le devis à votre propriétaire avant d’avancer quoi que ce soit. Et ne vous réfugiez pas chez un ami entre-temps. Vous lui apporteriez peut-être ce que vous fuyez, et vos nuits d’absence brouilleraient les observations dont le technicien a besoin.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Ablon-sur-Seine : six temps forts, du doute au dernier contrôle',
    intro: 'Situation type : un trois-pièces d’après-guerre, une chambre partagée par deux garçons, une plinthe suspecte le long de la colonne de chauffage.',
    etapes: [
      { t: 'Le doute', x: 'Le plus jeune se gratte, l’aîné non. Les parents éclairent sous la mezzanine et photographient trois points noirs près d’une vis.' },
      { t: 'La réponse', x: 'Nous confirmons sur image, posons des questions sur l’étage et la gaine, puis envoyons un devis gratuit et écrit.' },
      { t: 'L’organisation', x: 'Un message part au syndic. Le linge du lit est lavé, les affiches décrochées restent dans la chambre, à plat dans un sac.' },
      { t: 'Le traitement', x: 'Les deux couchages sont ouverts, le froid passe sur les matelas, la vapeur suit la plinthe puis entoure le tuyau.' },
      { t: 'La reprise', x: 'Dix à quinze jours s’écoulent. La seconde visite, déjà comprise, cherche les larves écloses et contrôle la chambre des parents.' },
      { t: 'Le retour au calme', x: 'Les affiches remontent, l’attestation va au syndic. Pendant douze mois, la garantie reste ouverte sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit : bien choisir son intervenant à Ablon-sur-Seine en six contrôles',
    intro: 'Quand on dort mal, on appelle le premier numéro venu. Passez plutôt la société de désinsectisation à ce crible, au téléphone, avant le rendez-vous.',
    criteres: [
      { t: 'Le chiffre ne bouge pas en route', x: 'Un prix annoncé doit être celui de la facture. Le nôtre débute à **290 € TTC** pour un studio ou un T1 et s’établit sur devis pour le reste.' },
      { t: 'Le dimanche coûte comme le mardi', x: 'Posez la question clairement. Nous intervenons sept jours sur sept, soirée comprise, sans majoration.' },
      { t: 'L’œuf est pris en compte', x: 'Il éclôt en 7 à 15 jours. Une entreprise qui ne prévoit pas de revenir l’oublie. Notre second passage est planifié dès le départ.' },
      { t: 'Le technicien connaît le bâti ancien', x: 'Demandez comment il traite un parquet mosaïque ou une collerette de chauffage. La précision de la réponse vaut un diplôme de plus.' },
      { t: 'La certification est à jour', x: 'Le **Certibiocide** conditionne l’emploi des insecticides professionnels. Il porte un nom et une date, lisez les deux.' },
      { t: 'Le suivi existe', x: 'Un an de garantie, une attestation, un numéro qui répond : le 07 68 07 72 19 sert aussi après le traitement.' },
    ],
  },
  faq: [
    { q: 'Peut-on laver son linge infesté dans une laverie automatique ?', a: 'Oui, à condition de le transporter dans un sac étanche fermé et de le vider directement dans le tambour. Lavez à 60 °C, puis séchez à chaud. Jetez le premier sac et rapportez le linge dans un sac propre. Évitez de poser quoi que ce soit sur les bancs ou la table de pliage, par égard pour les clients suivants.' },
    { q: 'Comment traiter un lit mezzanine contre les punaises ?', a: 'On le contrôle tube par tube : capuchons, vis, échelle, dessous du plan de couchage. Le matelas et les textiles passent au froid, les jonctions à la vapeur sèche. Retirez seulement les objets accrochés, sans démonter la structure avant l’inspection. Si deux enfants dorment dans la même pièce, les deux lits sont vérifiés, même lorsqu’un seul est piqué.' },
    { q: 'Le syndic peut-il obliger un voisin à ouvrir sa porte à Ablon-sur-Seine ?', a: 'Le syndic peut lui écrire, expliquer l’enjeu et proposer un rendez-vous, mais il ne peut pas entrer de force chez quelqu’un. Un courrier factuel, avec une date et une durée, obtient de meilleurs résultats qu’une menace. En cas de refus persistant, demandez au syndic ou à l’Agence départementale d’information sur le logement quels recours existent.' },
    { q: 'Les punaises de lit passent-elles par les tuyaux de chauffage ?', a: 'Elles ne circulent pas dans l’eau, mais le long du tuyau, par l’espace laissé dans le plancher. La collerette masque ce passage entre deux étages. Signalez-le au technicien et à votre voisin direct. Traitez avant de reboucher : un mastic posé trop tôt pousserait les insectes vers une autre sortie, parfois du côté de la chambre voisine.' },
    { q: 'Une randonnée à vélo peut-elle ramener des punaises de lit ?', a: 'Le trajet, non ; les nuits d’étape, oui. Gîte, chambre d’hôtes ou dortoir, le risque dépend du lit et du sac posé à côté. Laissez vos sacoches dehors ou au local, contrôlez le matelas en arrivant, lavez les textiles à 60 °C au retour. Une semaine de surveillance des draps complète utilement ces précautions.' },
    { q: 'Existe-t-il une odeur typique des punaises de lit ?', a: 'Une colonie importante peut dégager une odeur sucrée, un peu écœurante. Mais son absence ne rassure pas : une infestation récente ne sent rien. Ne vous fiez donc pas à votre nez. Cherchez des taches, des peaux vides et des insectes autour du lit. En cas de doute durable, un chien détecteur peut être envisagé sur devis.' },
  ],
}
export default plus
