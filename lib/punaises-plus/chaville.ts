import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92022',
  signes: {
    titre: 'Punaises de lit à Chaville : ne pas les confondre avec les insectes venus du bois',
    intro: 'Entre deux forêts, on voit passer toutes sortes de petites bêtes. Une seule se cache à la fois dans le sommier et derrière la plinthe. Comparez votre trouvaille aux six photos, une loupe à la main si vous en avez une.',
    items: [
      'La punaise de lit marche vite, à plat, et fuit la lampe. Celle du jardin, large et en forme de bouclier, vole jusqu’au rideau. Si l’insecte a **décollé**, vous pouvez respirer.',
      'La larve ressemble à l’adulte en réduction, en plus clair, avec un point sombre au ventre après son repas. Dans un pavillon à lambris, on la trouve dans la rainure entre deux lames.',
      'Ovales et blanchâtres, ils tiennent dans la tête d’une vis. Inspectez les perçages d’un lit en pin et le revers d’une étiquette cousue.',
      'Pas de relief, pas d’odeur sur une tache isolée, et une auréole si le tissu est mouillé. Le drap-housse les montre au niveau des **quatre élastiques**, là où il se plisse.',
      'Une tique reste accrochée, un moustique bourdonne, une puce vise la cheville. La punaise, elle, est déjà repartie quand vous allumez : il ne reste que la marque.',
      'Un amas brun dans l’angle du cadre, fait de peaux, d’œufs et d’adultes serrés. Refermez doucement : votre photo servira mieux que votre éponge.',
    ],
  },
  chiffres: {
    titre: 'Chaville en mouvement : dix mesures de l’Insee à lire avec les punaises de lit en tête',
    intro: 'En onze ans, la commune a gagné des petits logements, des trentenaires et des personnes seules. Une population plus mobile, dont les affaires circulent davantage : voilà ce que racontent ces tableaux.',
    lignes: [
      { i: 'Deux-pièces', v: '2 464, soit 25,5 %', x: 'On en comptait 1 589 en 2012. C’est le logement du premier couple, meublé avec les affaires de deux appartements précédents.' },
      { i: 'Studios', v: '1 290, soit 13,4 %', x: 'Presque deux fois plus qu’en 2012, année où ils étaient 661. Le lit, le bureau et la valise y partagent la même pièce.' },
      { i: 'Ménages installés depuis deux à quatre ans', v: '2 356, soit 24,4 %', x: 'Un ménage sur quatre a emménagé récemment sans être tout à fait nouveau : le moment où l’on cesse de vérifier.' },
      { i: 'Habitants de 25 à 39 ans', v: '4 723, soit 22,9 %', x: 'L’âge des voyages, des colocations qui se terminent et des vêtements achetés en ligne.' },
      { i: 'Hommes vivant seuls', v: '2 012, soit 20,6 % des ménages', x: 'Ils étaient 1 155 en 2012. Personne pour remarquer la tache dans leur dos ou sur le drap : le miroir et le téléphone aident.' },
      { i: 'Maisons', v: '2 221, soit 21,1 %', x: 'Meulières, pavillons, maisons ouvrières : le grenier et la chambre sous le toit font partie de la visite.' },
      { i: 'Logements achevés de 1919 à 1945', v: '1 521, soit 15,9 %', x: 'Une part bien visible dans les rues en pente. Planchers, lambris et doubles cloisons réclament de la patience.' },
      { i: 'Logements achevés de 2006 à 2020', v: '1 258, soit 13,2 %', x: 'Les murs sont lisses, les meubles serrés. On cherche dans le mobilier avant de chercher dans la construction.' },
      { i: 'Ancienneté moyenne des locataires', v: '9,0 ans', x: 'Les locataires HLM, eux, restent 13,4 ans en moyenne. Plus on reste, plus le tri du placard mérite d’être anticipé.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 hôtel trois étoiles, 128 chambres', x: 'Un seul établissement, mais une rotation quotidienne des bagages sur les mêmes lits.' },
    ],
    note: 'Insee, recensement de 2023 et situation en 2012 ; hébergement au 1er janvier 2026. Un studio ou un ménage récent n’est pas un logement infesté : ces lignes situent les moments où il vaut la peine de vérifier.',
  },
  logements: {
    titre: 'De la meulière au deux-pièces neuf : traiter les punaises de lit selon votre logement à Chaville',
    intro: 'Le bon procédé dépend des matériaux et du nombre de lits. Ce tableau vous donne une idée de la réponse avant même de nous appeler.',
    lignes: [
      { l: 'Deux-pièces d’un jeune couple près d’une gare', risque: 'Lit récent, vieux fauteuil, penderie commune', methode: '**Cryogénie** du couchage et du fauteuil', preparer: 'Séparer le linge lavé et le linge à laver' },
      { l: 'Meulière avec chambre sous les combles', risque: 'Lambris, trappe, matelas des invités', methode: '**Vapeur sèche** dans les rainures, étage après étage', preparer: 'Dégager l’accès au grenier sans rien en descendre' },
      { l: 'Studio meublé d’un étudiant ou d’un stagiaire', risque: 'Mezzanine, échelle, coussins au sol', methode: 'Froid sur le lit, vapeur sur les fixations', preparer: 'Regrouper les vêtements en trois sacs fermés' },
      { l: 'Petit immeuble de l’avenue Roger-Salengro', risque: 'Gaine commune, plancher, porte palière', methode: 'Protocole **mixte** et contrôle des voisins', preparer: 'Prévenir le syndic, noter les étages concernés' },
      { l: 'Maison avec chien ou chat', risque: 'Panier au pied du lit, couvertures, tapis', methode: 'Identification d’abord, puce ou punaise, puis traitement adapté', preparer: 'Laver les couvertures de l’animal, prévoir sa garde si un produit est utilisé' },
      { l: 'Logement prêté ou échangé pendant les congés', risque: 'Lits occupés par des inconnus, placard laissé libre', methode: 'Inspection au retour, traitement des seuls lits touchés', preparer: 'Relever les dates du séjour' },
    ],
    fin: 'Le T1 et le studio se traitent à partir de 290 € TTC, avec deux visites. Pour les autres lignes, le prix varie avec le nombre de couchages ; le [détail est ici](/tarifs/punaises-de-lit) et le devis ne coûte rien.',
  },
  guide: {
    titre: 'Punaises de lit à Chaville : le guide des petites habitudes, du premier appartement au panier du chien',
    intro: 'Mode de seconde main, week-ends chez l’autre, maison prêtée pour l’été : la vie chavilloise d’aujourd’hui fait circuler les tissus. Voici comment en profiter sans rapporter d’insecte.',
    blocs: [
      {
        t: 'Deux appartements qui n’en font plus qu’un',
        paras: [
          'Le deux-pièces représente désormais un quart des logements de Chaville. On y arrive à deux, avec deux canapés, deux lots de draps et un seul camion. La discussion porte sur la couleur du mur ; elle devrait aussi porter sur les lits. Où chacun dormait-il depuis six mois ? Y avait-il un colocataire, un meublé, un voisin qui se plaignait ? Posez-vous ces questions **avant** de choisir le matelas que l’on garde.',
          'Le jour du déménagement, faites deux tas dans le salon vide. À gauche, le dur : tables, étagères, vaisselle. À droite, le tissu : fauteuil, rideaux, couettes, vêtements. Le tas de droite entre dans la chambre en dernier, après un passage en machine ou un examen à la lampe. L’ordre est inhabituel, il prend une heure de plus, et il évite de tout mélanger dès le premier soir.',
          'Si l’un des deux logements quittés avait un problème, traitez la cause avant de partir. Emporter ses affaires en espérant que l’insecte restera sur place ne marche pas. Un traitement des punaises de lit mené dans l’ancien appartement, meubles compris, coûte moins d’efforts qu’une reprise dans le nouveau. Nous établissons le devis sur photos et nous fixons les dates en fonction de la remise des clés.',
        ],
      },
      {
        t: 'Dormir chez l’un, dormir chez l’autre : l’infestation à deux adresses',
        paras: [
          'Trois nuits à Chaville, deux à Paris, le week-end chez ses parents. Quand on vit entre plusieurs lits, une piqûre n’indique plus où se trouve l’insecte. Tenez un petit journal pendant deux semaines : le lieu de la nuit à gauche, les boutons du matin à droite. Certains réagissent tardivement, d’où l’intérêt de noter plusieurs jours de suite plutôt que d’accuser le dernier matelas.',
          'Quand une adresse sort du lot, dites-le à la personne concernée. C’est délicat, surtout au début d’une relation. Choisissez une phrase neutre, « j’ai trouvé quelque chose, regardons nos deux lits », et envoyez la même photo aux deux. Les punaises de lit ne disent rien de la propreté d’un appartement. Elles suivent une respiration, une chaleur, un sac resté au pied du lit.',
          'Tant que le doute dure, **un sac par trajet**, toujours le même, en matière lisse. Il se pose sur une chaise, se vide dans la machine et ne monte pas sur la couette. Laissez une brosse à dents et un pyjama à chaque adresse : moins il y a d’affaires en route, moins l’insecte voyage. Si les deux logements sont touchés, ils doivent être traités à des dates proches.',
        ],
      },
      {
        t: 'Le manteau à douze euros : vêtements de seconde main, mode d’emploi',
        paras: [
          'Acheter d’occasion est devenu une habitude, et une bonne. Un vêtement porté, plié puis expédié présente peu d’attrait pour une punaise, qui préfère rester près d’un lit. Le risque existe surtout quand le colis a dormi dans une chambre infestée. Comme vous ne le saurez pas, adoptez la même règle pour tous : l’ouverture se fait **au-dessus de l’évier ou de la baignoire**, jamais sur le lit.',
          'Regardez les coutures épaisses, le col, l’intérieur des poches, le revers de la doublure. Un coton ou un jean passe à 60 °C. Une laine, une soie, une maille délicate ira au congélateur, réglé à −20 °C, dans un sac fermé, durant soixante-douze heures au moins. Le carton d’expédition part directement au recyclage : il n’a aucune raison de traverser l’appartement.',
          'La même prudence vaut quand vous vendez. Lavez, laissez refroidir, emballez, fermez. Si votre logement est en cours de traitement, suspendez les ventes jusqu’au contrôle final. Personne ne vous en voudra d’avoir attendu, alors qu’un acheteur qui trouve un insecte vivant s’en souviendra. Pour organiser la lessive par matière, notre page sur les [vêtements à traiter](/blog/traiter-vetements-punaises-de-lit) donne les températures.',
        ],
      },
      {
        t: 'Chien au pied du lit, puces ou punaises : démêler l’affaire',
        paras: [
          'Il a couru dans les feuilles de Fausses-Reposes, il dort sur la couverture, et ce matin vous avez des boutons aux jambes. Avant d’accuser la chambre, passez le peigne fin dans son pelage, au-dessus d’un papier blanc humide. Des grains noirs qui rougissent au contact de l’eau font penser à la **puce**. La punaise de lit, elle, ne vit pas sur les animaux et préfère le sommier au poil.',
          'Deuxième indice, le mouvement. La puce saute, et vous la perdez de vue. La punaise rampe et se réfugie dans une fente. Troisième indice, la hauteur : chevilles et mollets d’un côté, bras, cou et dos de l’autre. Rien de tout cela n’est infaillible. Une image nette de l’insecte, collé sur un ruban transparent, règle la question en une minute.',
          'La distinction change le traitement. Contre les puces, l’animal se soigne avec le vétérinaire en même temps que le logement. Contre les punaises, on se concentre sur les couchages, y compris le panier s’il se trouve près du lit, sans appliquer quoi que ce soit sur le chien. Notre comparatif entre [punaise, puce et moustique](/blog/piqures-punaise-puce-ou-moustique-difference) rassemble les photos utiles.',
        ],
      },
      {
        t: 'Sous les combles, la chambre dont on ne parle pas',
        paras: [
          'Dans les maisons bâties entre les deux guerres, le dernier niveau a changé plusieurs fois d’usage. Séchoir, débarras, chambre d’adolescent, pièce d’amis. On y a posé un lambris, un matelas à même le plancher, une malle héritée. Il y fait bon, car la chaleur monte ; c’est aussi ce qui convient à un insecte dont le développement s’accélère entre 21 et 27 °C.',
          'Montez avec une lampe frontale plutôt qu’avec un seau. Suivez la jonction entre la pente et le plancher, puis les rainures du lambris à hauteur d’oreiller. Regardez les lits sans les traîner, car un sommier que l’on tire dans un escalier raide racle les murs. La malle se vérifie par ses ferrures et sa doublure. Si rien n’apparaît, inscrivez la date au crayon derrière la porte : vous saurez quand vous êtes venu.',
          'Le bois brut demande un travail lent. Le technicien suit chaque joint avec la buse de vapeur, puis traite la literie par le froid. Prévoyez que l’escalier soit libre et l’ampoule en état. Un détail compte plus qu’on ne l’imagine : indiquez-nous si le grenier communique avec celui de la maison voisine, ce qui arrive entre maisons accolées. Dans ce cas, un mot au voisin complète la visite.',
        ],
      },
      {
        t: 'Prêter ou échanger sa maison pendant l’été',
        paras: [
          'À quelques kilomètres du château de Versailles, une maison avec jardin peut trouver preneur pour quelques semaines. Vous dormez chez une famille inconnue, elle dort chez vous. L’échange repose sur la confiance ; ajoutez-y deux photos. Avant de partir, prenez le matelas **drap retiré**, sous une bonne lumière, et proposez à l’autre famille d’en faire autant. La demande est banale si elle est réciproque.',
          'Libérez un placard et une penderie, retirez les couvertures de réserve, laissez des draps clairs. Placez un support pour les valises dans chaque chambre, bien en vue. Les gens posent leurs bagages là où c’est commode : si la tablette existe, le couvre-lit reste propre. Indiquez aussi où se trouve la machine, et dites que l’on peut s’en servir dès l’arrivée.',
          'Au retour, ne vous précipitez pas dans votre lit. Défaites la literie de toutes les chambres prêtées, regardez les coutures, lavez à 60 °C, puis rangez vos propres bagages. Un doute deux semaines plus tard peut venir de leur séjour comme du vôtre ; peu importe. Envoyez-nous une photo et la chronologie. Les précautions pour les hébergements payants sont décrites dans [location courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).',
        ],
      },
      {
        t: 'Une petite copropriété, un syndic bénévole et une cage d’escalier',
        paras: [
          'Six ou huit lots, pas de gardien, une réunion par an autour d’une table de cuisine : la petite copropriété a ses avantages. On connaît les prénoms. Elle a aussi un défaut, car celui qui tient les comptes n’a jamais géré ce genre d’affaire. Aidez-le avec un message court : date de découverte, étage, photo, pièces concernées. Évitez le ton d’alarme, qui pousse chacun à acheter une bombe le soir même.',
          'Le syndic bénévole peut ensuite faire trois choses utiles. Demander à chaque occupant de regarder son matelas dans les quarante-huit heures. Vérifier la gaine et les passages de tuyaux dans les parties communes. Recueillir les disponibilités pour que les logements contigus soient vus **le même jour**. Cette coordination ne coûte rien, et elle pèse lourd dans la réussite.',
          'Pour la dépense, chacun fait traiter son lot, et le locataire s’adresse à son propriétaire ([le détail des règles](/blog/nuisibles-location-copropriete-qui-paie)). La loi de 1989 oblige ce dernier à louer un logement exempt de nuisibles. Nous préparons un devis par appartement, avec des attestations séparées, pour éviter les comptes d’apothicaire. Si l’immeuble souhaite aller plus loin, une détection canine de l’ensemble des paliers se chiffre à part.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un exemple à Chaville : six temps pour venir à bout des punaises de lit dans un deux-pièces',
    intro: 'Imaginons un couple de trentenaires, installé depuis trois ans près de la gare Rive-Droite. Lui est piqué, elle non. Le fauteuil a été acheté d’occasion au printemps.',
    etapes: [
      { t: 'Le doute', x: 'Quatre boutons sur l’avant-bras, un samedi. Il soupçonne le bois, elle regarde le sommier et trouve une peau vide près d’une vis.' },
      { t: 'La réponse', x: 'Photo envoyée par WhatsApp. Nous confirmons et demandons des images du fauteuil et de la tête de lit. Le devis écrit arrive, avec les deux passages.' },
      { t: 'La mise en ordre', x: 'Trois machines à 60 °C, deux sacs au congélateur, la penderie triée par matière. Le fauteuil reste dans le salon, sans plaid.' },
      { t: 'Le premier rendez-vous', x: 'Un soir après le travail. Le froid passe sur le matelas, le sommier et le fauteuil, la vapeur suit les plinthes. Le voisin de palier a accepté un contrôle.' },
      { t: 'Le second rendez-vous', x: 'Fixé dès le départ, entre dix et quinze jours après. Le technicien cherche les larves tardives, revoit chaque meuble et rédige l’attestation.' },
      { t: 'La routine', x: 'Une housse claire, un coup d’œil le premier du mois. Les achats d’occasion s’ouvrent désormais au-dessus de la baignoire. La garantie dure un an.' },
    ],
  },
  choisir: {
    titre: 'Faire traiter des punaises de lit à Chaville : les six bonnes questions à poser à l’entreprise',
    intro: 'Une conversation de quelques minutes suffit à juger une société de désinsectisation. Lisez-lui ces questions, notez les réponses, puis comparez-les au devis.',
    criteres: [
      { t: '« Et si ce n’en était pas ? »', x: 'En lisière de forêt, l’erreur d’insecte est possible. L’entreprise doit identifier avant de chiffrer, et renoncer à intervenir si l’animal n’est pas le bon.' },
      { t: '« Que faites-vous du bois ? »', x: 'Un traitement des punaises de lit en maison passe par le lambris, le parquet, l’escalier : attendez une réponse précise sur la **vapeur**, sa pénétration dans les joints et la protection des finitions.' },
      { t: '« Combien de fois venez-vous ? »', x: 'Deux passages chez nous, dans le même prix, à dix ou quinze jours d’intervalle. Le retour n’est pas une option à cocher.' },
      { t: '« Qui tient le pulvérisateur ? »', x: 'Si un insecticide s’impose, l’exterminateur doit posséder le Certibiocide. Demandez aussi combien de temps il faudra s’absenter.' },
      { t: '« Que dois-je faire, moi ? »', x: 'La préparation doit être limitée, écrite et expliquée. Méfiez-vous d’une consigne unique du type « videz tout ».' },
      { t: '« Que se passe-t-il dans six mois ? »', x: 'La réponse doit tenir dans un document : garantie d’**un an**, pièces couvertes, numéro à rappeler. Le nôtre figure sur l’attestation.' },
    ],
  },
  faq: [
    { q: 'Le panier de mon chien peut-il abriter des punaises de lit ?', a: 'Oui, s’il se trouve près d’un lit, car il offre des coutures et du rembourrage. La punaise n’y cherche pas l’animal, elle profite de la cachette. Lavez la housse à 60 °C, inspectez les boudins à la lampe et gardez le panier dans la même pièce jusqu’au traitement des punaises de lit. Aucun produit ne doit être appliqué sur le chien.' },
    { q: 'Combien de temps garder une housse anti-punaises sur le matelas ?', a: 'Laissez-la en place au moins pendant toute la durée de la garantie, soit un an, sans l’ouvrir pour l’aérer. Une punaise enfermée peut jeûner plusieurs mois. Vérifiez la fermeture et l’absence d’accroc à chaque changement de draps. La housse protège et facilite le contrôle, elle ne traite ni le sommier ni la chambre. Voyez [comment la choisir](/blog/housse-anti-punaises-de-lit).' },
    { q: 'Puis-je passer l’aspirateur juste après un traitement des punaises de lit ?', a: 'Suivez la consigne laissée par le technicien, car elle dépend de la méthode employée. Après le froid ou la vapeur, l’aspiration des insectes morts ne pose pas de difficulté. Si un insecticide a été placé dans les fentes, évitez ces zones et ne lavez pas les plinthes jusqu’au second passage, sous peine de retirer ce qui agit encore.' },
    { q: 'Une mezzanine se traite-t-elle comme un lit ordinaire ?', a: 'Presque, avec deux points de plus : les fixations murales et l’échelle. Chaque boulon, chaque barreau creux peut servir d’abri. Ne la démontez pas avant notre visite, vous feriez tomber des insectes dans la pièce. Retirez seulement la literie, mettez les coussins en sacs et assurez-vous que l’on puisse accéder au mur derrière la structure.' },
    { q: 'J’habite près de la forêt : dois-je fermer mes fenêtres la nuit à Chaville ?', a: 'Pas contre la punaise de lit, puisqu’elle ne vient pas du dehors en volant. Une moustiquaire arrêtera les moustiques et les punaises des jardins, qui sont d’autres espèces. Si vous avez des piqûres malgré des fenêtres closes, inspectez le lit. Une visite de contrôle ou une photo vous évitera de traiter le mauvais insecte.' },
    { q: 'Que faire en urgence si je découvre des punaises la veille d’un départ ?', a: 'Ne bouclez pas vos bagages dans la chambre. Lavez à 60 °C ce que vous emportez, rangez-le dans un sac neuf et préparez la valise dans la salle de bains. Envoyez-nous une photo avant de partir, pour fixer une date à votre retour. L’insecte vous attendra : une absence de quelques semaines ne suffit pas à l’affamer.' },
  ],
}
export default plus
