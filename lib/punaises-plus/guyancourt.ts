import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78297',
  signes: {
    titre: 'Punaises de lit à Guyancourt : la fiche de contrôle en six relevés',
    intro: 'Un bon diagnostic commence par des relevés, pas par une conviction. Faites le tour du lit dans le sens des aiguilles d’une montre, notez ce que vous voyez, photographiez, et gardez vos hypothèses pour la fin.',
    items: [
      'Relevé A, l’adulte : cinq à sept millimètres, dos plat, contour ovale. Dans une résidence des **Saules**, contrôlez le pied de lit le plus proche de la plinthe, puis son symétrique.',
      'Relevé B, les larves : la plus petite mesure 1,5 mm. Une photo prise avec une pièce de monnaie à côté permet de juger la taille sans se tromper.',
      'Relevé C, les œufs : blancs, fixés au support, ils ne roulent pas quand on incline la latte. Une poussière tombe, un œuf reste.',
      'Relevé D, les déjections : des points sombres qui suivent une arête, un ourlet, une fente. Dans une ancienne **ferme** aménagée, vérifiez l’endroit où la poutre entre dans le mur.',
      'Relevé E, la peau : des marques en ligne, en triangle ou isolées. Ce paramètre varie d’une personne à l’autre ; deux dormeurs du même lit peuvent donner deux résultats opposés.',
      'Relevé F, la concentration : plusieurs stades au même point. C’est la donnée la plus fiable de la série. Laissez tout en l’état, le technicien partira de là.',
    ],
  },
  chiffres: {
    titre: 'Données du logement à Guyancourt : ce qu’elles changent face aux punaises de lit',
    intro: 'Une ville presque entièrement bâtie en deux générations, un parc de petits logements qui s’étoffe, et des locataires installés pour longtemps. L’Insee fournit les mesures ; voici comment nous les lisons avant une visite.',
    lignes: [
      { i: 'Logements bâtis de 1991 à 2005', v: '3 964, soit 32,7 %', x: 'Un tiers du parc. Cloisons légères, prises proches du lit : le contrôle se fait aussi à hauteur de main.' },
      { i: 'Logements bâtis avant 1919', v: '149, soit 1,2 %', x: 'Une rareté, héritée du village et de ses fermes. Le même insecte y dispose de poutres et de pierres irrégulières.' },
      { i: 'Logements d’une pièce', v: '1 178, soit 9,5 %', x: 'Ils étaient 735 en 2017. Plus de studios, donc plus de lits qui servent aussi de banquette, de bureau et de table.' },
      { i: 'Locataires d’un logement HLM', v: '5 356 ménages, soit 43,4 %', x: 'Le bailleur connaît les plans, les gaines et les voisins : une information envoyée tôt lui permet d’organiser la visite.' },
      { i: 'Ancienneté moyenne en HLM', v: '12,2 ans', x: 'Assez pour qu’une chambre d’enfant soit devenue celle d’un adulte, parfois avec le même sommier.' },
      { i: 'Familles monoparentales', v: '1 889, soit 15,2 % des ménages', x: 'Des semaines réglées à la minute. La date d’intervention se choisit avec le parent, y compris en soirée.' },
      { i: 'Enfants de moins de 15 ans', v: '6 694, soit 22,5 % des habitants', x: 'Lits superposés, siestes, nuits chez les copains : ce sont les petits qui changent de couchage le plus facilement.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 386 places', x: 'La capacité dépasse largement celle des hôtels. Les séjours professionnels s’y comptent en semaines.' },
      { i: 'Hôtels', v: '2 hôtels, 163 chambres', x: 'Deux adresses trois étoiles : une alerte s’y vérifie d’abord sur l’étage, chambre après chambre.' },
    ],
    note: 'Provenance : Insee, recensement de 2023 pour l’habitat et la population, 1er janvier 2026 pour l’accueil des voyageurs. Ces mesures décrivent un contexte. Seule une inspection dit si votre chambre est touchée.',
  },
  logements: {
    titre: 'Quel protocole contre les punaises de lit selon votre logement à Guyancourt ?',
    intro: 'Une même consigne appliquée à tous les logements donnerait un mauvais résultat dans cinq cas sur six. Voici les réglages que nous faisons d’un quartier à l’autre.',
    lignes: [
      { l: 'Studio proche de l’université', risque: 'Lit d’angle, étagère, sac de cours', methode: '**Neige carbonique** sur le couchage, vapeur en bas des murs', preparer: 'Envoyer une vue des quatre angles de la pièce' },
      { l: 'Appartement en îlot aux Saules', risque: 'Recoins propres à chaque bâtiment, placard d’angle', methode: 'Inspection sur plan, puis protocole **mixte** si besoin', preparer: 'Retrouver le plan annexé au bail' },
      { l: 'Petit immeuble des Garennes nord', risque: 'Chambres superposées d’un étage à l’autre', methode: 'Froid et vapeur, contrôle au-dessus et au-dessous avec le bailleur', preparer: 'Noter le numéro des deux logements concernés' },
      { l: 'Maison jumelée du Pont du Routoir', risque: 'Mur commun, chambre adossée au voisin', methode: '**Vapeur sèche** le long de la cloison partagée', preparer: 'Prévenir la maison attenante' },
      { l: 'Logement dans l’ancienne ferme de Châteauneuf', risque: 'Poutres, niches, pierres apparentes', methode: 'Vapeur lente dans les fissures, froid sur la literie', preparer: 'Dégager le pied des murs épais' },
      { l: 'Appartement neuf de Villaroy', risque: 'Lit à coffre, baguettes, coffret électrique', methode: 'Cryogénie ciblée, contrôle des plinthes', preparer: 'Garder les meubles à leur place, même non fixés' },
    ],
    fin: 'Un studio ou un T1 se traite à partir de 290 € TTC, avec deux passages compris. Pour les autres surfaces, trois photos et le nombre de couchages permettent d’établir un devis gratuit.',
  },
  guide: {
    titre: 'Travailler, étudier, élever ses enfants à Guyancourt : le manuel contre les punaises de lit',
    intro: 'Sept cas d’usage, présentés comme dans un cahier des charges : la situation, le point faible, la correction. Prenez celui qui vous concerne, les autres serviront peut-être à un collègue.',
    blocs: [
      {
        t: 'Au bureau, la rumeur va plus vite que l’insecte',
        paras: [
          'Un collègue se gratte, quelqu’un prononce le mot, et le plateau entier regarde ses fauteuils. Dans une ville de bureaux et de centres techniques, la scène peut arriver à tout le monde. Elle appelle un peu de méthode. La punaise de lit cherche un dormeur ; un poste occupé en journée lui convient mal, même si un manteau ou un sac peut la déposer là.',
          'Si vous découvrez l’insecte chez vous, parlez-en à la personne chargée des locaux, en tête à tête. Donnez les faits : ce que vous avez trouvé, où, et la date du traitement. Puis réduisez les allers-retours. Un sac qui se ferme, gardé loin du lit à la maison, posé sur une surface dure au travail, **suffit à couper le trajet le plus simple**.',
          'Côté employeur, évitez le courriel général écrit dans l’émotion. Faites plutôt inspecter les sièges en tissu, le canapé de la salle de pause et le local de repos, s’il existe. Notez les zones vues, avec une date. Si une trace est confirmée, nous établissons un devis pour les pièces concernées, le soir ou le week-end si l’activité l’impose. Un traitement des punaises de lit dans des locaux se limite à ce qui est atteint, comme dans un logement, et se conclut par une attestation que l’employeur peut montrer à ses équipes. L’article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) développe ces réflexes, et la page [professionnels](/professionnels) présente notre organisation pour les entreprises.',
        ],
      },
      {
        t: 'Un consultant, une résidence, douze semaines : la mission qui s’installe',
        paras: [
          'Avec 386 places, la résidence de tourisme de la commune héberge des séjours qui n’ont rien de touristique. On y suit un projet, une formation, une période d’essai. Le lundi, une valise arrive ; le vendredi, elle repart vers la maison ; le lundi suivant, elle revient. En douze semaines, cela fait vingt-quatre trajets entre deux lits.',
          'Pour ce rythme, le meilleur outil est un doublon. Laissez sur place une trousse, des chaussures, une veste, et ne transportez qu’un sac de linge lavable. Moins d’objets circulent, moins il y a de coutures à vérifier. **La valise vide reste dans l’entrée**, jamais sous le lit ni sur le second couchage, qui sert si facilement de porte-bagages.',
          'Contrôlez la literie le premier jour, puis à chaque changement de draps. Vous avez un avantage sur le client d’une nuit : vous connaissez l’état de départ. Si une marque nouvelle apparaît, photographiez-la et prévenez l’accueil avec votre numéro de logement. N’acceptez pas de partir dans l’unité contiguë sans que son lit ait été regardé. Prévenez aussi votre foyer, pour que le retour du vendredi passe d’abord par la machine à 60 °C. Personne n’est fautif ; vous êtes simplement le lien entre deux chambres, et le mieux placé pour le rompre. L’article sur les [traces noires des draps](/blog/taches-noires-draps-punaises-de-lit) vous dira à quoi ressemble un vrai signal.',
        ],
      },
      {
        t: 'Premier occupant à Villaroy : le neuf ne protège que jusqu’au premier carton',
        paras: [
          'Vous recevez les clés d’un appartement où personne n’a dormi. Les plinthes sont droites, les joints sont blancs, l’odeur de peinture persiste. Pour une fois, vous savez que rien ne vous attendait. Cette certitude vaut de l’or, et elle dure exactement jusqu’à l’arrivée du camion.',
          'Tirez-en parti. Contrôlez les meubles **avant qu’ils ne franchissent la porte**, pas après. Le lit d’abord : têtes de vis, équerres, dessous du sommier. Le canapé ensuite : toile inférieure, fermeture des housses. Si votre ancien logement avait connu un épisode, dites-le-nous avant le déménagement ; nous vérifierons la literie là où elle se trouve encore, plutôt que dans vos murs neufs.',
          'Les semaines suivantes, tout le bâtiment emménage. Des dizaines de literies montent par le même ascenseur, des cartons s’empilent dans le hall. Faites connaissance et proposez une idée simple au futur conseil syndical : une adresse unique pour signaler un insecte. Un immeuble qui prend cette habitude la première année la conserve. Elle ne coûte rien et servira aussi pour une fuite ou un ascenseur en panne. Quant aux meubles gratuits que l’on se propose entre voisins, les surfaces dures se contrôlent, les rembourrages se refusent. La commune compte à peine 149 logements d’avant 1919 ; partout ailleurs, vous n’avez pas l’excuse du vieux parquet, seulement celle d’avoir oublié de regarder.',
        ],
      },
      {
        t: 'Louer sa maison pendant un grand tournoi : la semaine où tout change de mains',
        paras: [
          'Chaque année, un open international de golf amène des visiteurs à Guyancourt. Imaginons que vous louiez votre maison ces jours-là, le temps de partir chez des amis. L’opération est agréable ; elle mélange en une semaine vos draps, leurs bagages et un canapé où vos amis vous reçoivent.',
          'Avant de partir, videz les tables de chevet, posez une housse intégrale sur chaque matelas et photographiez les lits nus. Préparez un porte-bagages ou une banquette en bois près de l’entrée. Une phrase aimable dans le livret suffit : « merci de poser vos valises ici ». **Les voyageurs suivent de bon gré une consigne claire** quand elle est écrite avant qu’ils ne se couchent.',
          'À votre retour, ne défaites pas vos propres sacs tout de suite. Commencez par les chambres louées : draps en machine chaude, housse inspectée à la lampe, comparaison avec les photos. Faites ensuite le même travail sur vos affaires, qui ont passé la semaine ailleurs. Si une tache noire ou un insecte apparaît, bloquez la chambre et envoyez l’image ; ne remettez pas de draps propres par-dessus. Un traitement engagé à ce stade reste limité à un ou deux couchages. L’article sur la [location de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) donne la marche à suivre avec un voyageur.',
        ],
      },
      {
        t: 'La sieste, ce deuxième lit auquel personne ne pense',
        paras: [
          'Un enfant de deux ans dort à trois endroits dans la même journée : son lit, celui de la personne qui le garde, parfois une poussette. Or Guyancourt est une ville de familles, avec plus d’un habitant sur cinq âgé de moins de quinze ans. La sieste fait donc circuler des draps housses, des gigoteuses et des doudous d’une adresse à l’autre, cinq jours par semaine.',
          'Si vous gardez des enfants à votre domicile, attribuez à chacun un couchage identifié et un sac à son prénom. Les lits pliants se rangent propres, debout, hors de votre propre chambre. Une fois par mois, dépliez-les sur le balcon et éclairez les ourlets de toile et les articulations. **Dix minutes pour l’ensemble**, montre en main.',
          'Si vous êtes parent, posez la question du linge plutôt que celle des punaises : « qui lave le drap de sieste, et à quelle température ? » La conversation reste cordiale et vous apprenez ce que vous vouliez savoir. En cas de découverte d’un côté ou de l’autre, prévenez dans la journée, par téléphone. Le lit de sieste et le lit du soir s’inspectent alors tous les deux. Chez un petit, nous privilégions le froid et la vapeur, qui laissent la chambre disponible pour la nuit. Prévenez-nous de l’âge de l’enfant et de l’heure de la sieste au moment du devis : le traitement des punaises de lit se cale alors dans la bonne moitié de la journée. Notre page consacrée aux [punaises de lit et bébé](/blog/punaises-de-lit-bebe) rassure sur ce point.',
        ],
      },
      {
        t: 'Aux Saules, chaque îlot a son architecte, donc ses recoins',
        paras: [
          'Quand un quartier est dessiné par plusieurs mains, les logements ne se superposent pas comme des tiroirs. Ici une chambre en angle, là un placard profond, ailleurs un décrochement que personne ne sait meubler. Les habitants y trouvent du charme. Pour une inspection, cela interdit les raccourcis : ce que l’on a appris dans le bâtiment voisin ne sert pas forcément dans le vôtre.',
          'Aidez-nous avec un document que vous possédez déjà, le plan joint au bail ou à l’acte. Prenez-le en photo et marquez d’une croix chaque lit, d’un rond chaque trace. Ajoutez une flèche vers le nord si vous l’avez, ou mieux, le nom du voisin derrière chaque mur. **Ce plan annoté vaut une première visite.** Il indique tout de suite quelle cloison est partagée et laquelle donne sur l’extérieur.',
          'Les circulations piétonnes, qui séparent les voitures des promeneurs, ont une conséquence amusante : le véhicule d’intervention se gare rarement devant votre porte. Dites-nous par où passer, et si vous souhaitez une arrivée discrète, nous venons sans marquage sur demande. Pensez aussi au code, au badge et à l’étage. Une visite de traitement des punaises de lit commence bien quand le technicien ne fait pas trois fois le tour de l’îlot avec son matériel. Pour relever les indices sans rien oublier, suivez [ce guide de détection](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Le pavillon en binôme : deux familles, un seul mur',
        paras: [
          'Au centre-ville et au Pont du Routoir, des maisons vont par deux, comme des jumelles qui se tournent le dos. Chacune a son portail, son jardin, ses habitudes. À l’étage, pourtant, deux lits peuvent se toucher presque, séparés par une épaisseur de maçonnerie et une plinthe de chaque côté.',
          'Le mur mitoyen n’est pas une passoire, et il ne faut pas imaginer une invasion permanente. Mais si votre foyer se situe contre cette paroi, la chambre d’à côté mérite un contrôle. Sonnez, expliquez, proposez votre lampe. **Un voisin prévenu le mardi regarde son lit le mardi soir** ; un voisin qui l’apprend par la rue se vexe et ne dit plus rien.',
          'Convenez d’un partage des rôles : chacun inspecte la chambre adossée, chacun photographie la plinthe, et vous vous échangez les images. Si les deux maisons sont atteintes, faites établir deux devis et demandez des visites rapprochées. Si une seule l’est, le traitement s’y limite et l’autre garde l’œil ouvert jusqu’au second passage. Ne percez pas, ne scellez rien, n’enduisez aucune fissure tant que le technicien n’a pas terminé : boucher un passage occupé ne vide pas la cachette. Les travaux de finition viendront après, avec une paroi saine des deux côtés. L’urgence n’est pas de fermer le mur, elle est de savoir ce qui se passe de part et d’autre. Un croquis des deux étages, dessiné ensemble sur la table du jardin, y répond mieux que de longues suppositions.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Planning type d’un traitement des punaises de lit à Guyancourt',
    intro: 'Situation type : un jeune couple occupe un deux-pièces à Villaroy depuis trois mois. Un lit à coffre, un canapé acheté d’occasion, et des boutons depuis une semaine.',
    etapes: [
      { t: 'Jalon 1 : la donnée d’entrée', x: 'Le couple vide un tiroir du coffre et photographie une larve à côté d’une pièce de monnaie. Le cliché arrive au 07 68 07 72 19, l’insecte est confirmé.' },
      { t: 'Jalon 2 : le chiffrage', x: 'Deux couchages possibles, lit et canapé. Le devis gratuit précise les pièces, la méthode et les deux dates. Il est signé, ou non, en toute liberté.' },
      { t: 'Jalon 3 : la mise en condition', x: 'Le contenu du coffre passe à 60 °C ou en sacs fermés. Le canapé n’est pas revendu ni descendu : il sera examiné comme le lit.' },
      { t: 'Jalon 4 : la première intervention', x: 'Le mécanisme du coffre et les coutures du canapé sont traités par le froid, les plinthes à la vapeur. Le voisin de chambre est averti.' },
      { t: 'Jalon 5 : la vérification', x: 'Dix à quinze jours après, second passage. Les œufs éclos dans l’intervalle ont donné des larves, qui sont traitées avant de devenir adultes.' },
      { t: 'Jalon 6 : la clôture', x: 'Remise de l’attestation et départ de la garantie d’un an. Pendant le premier mois, un coup de lampe hebdomadaire sur le coffre suffit.' },
    ],
  },
  choisir: {
    titre: 'Guyancourt : le cahier des charges d’une bonne entreprise contre les punaises de lit',
    intro: 'Six exigences, toutes vérifiables avant de signer. Transmettez-les telles quelles à une société de désinsectisation et observez la qualité des réponses.',
    criteres: [
      { t: 'Exigence 1 : des entrées claires', x: 'On vous demande des photos, la surface, le nombre de lits, la date des premiers signes. Une offre construite sans ces éléments repose sur du sable.' },
      { t: 'Exigence 2 : un coût connu d’avance', x: 'Le nôtre part de **290 € TTC** pour un studio ou un T1. Toute surface supérieure donne lieu à un devis écrit, sans frais.' },
      { t: 'Exigence 3 : un test après traitement', x: 'La seconde visite joue ce rôle, dix à quinze jours plus tard. Elle doit être prévue au contrat ; la nôtre l’est, sans supplément.' },
      { t: 'Exigence 4 : un opérateur qualifié', x: 'Pour manier un insecticide professionnel, l’exterminateur doit être titulaire du **Certibiocide**. Demandez le document, notez le nom.' },
      { t: 'Exigence 5 : une solution justifiée', x: 'Froid, vapeur, insecticide ou combinaison des trois : chaque choix doit être relié à un support et à un niveau d’infestation.' },
      { t: 'Exigence 6 : une livraison documentée', x: 'Attestation, garantie d’un an, pièces traitées. Le bailleur, l’employeur ou le prochain locataire pourra vous réclamer ce document.' },
    ],
  },
  faq: [
    { q: 'Un appartement neuf peut-il avoir des punaises de lit ?', a: 'Oui, dès que des meubles et des bagages y entrent. Le bâtiment ne les produit pas, il les reçoit. Inspectez votre literie avant l’emménagement, surtout le sommier et le canapé, puis surveillez les draps pendant les premières semaines. Si une trace apparaît, prévenez le bailleur ou le syndic : vos voisins emménagent en même temps que vous.' },
    { q: 'Dois-je prévenir mon employeur si j’ai des punaises chez moi ?', a: 'Si votre sac ou votre manteau circulent entre la chambre et le bureau, un mot discret à la personne chargée des locaux est une bonne idée. Rien n’impose d’en informer toute l’équipe. Indiquez la date du traitement et les précautions prises. Au travail, posez vos affaires sur une surface dure et évitez les fauteuils en tissu.' },
    { q: 'Les punaises de lit peuvent-elles s’installer dans une poussette ou un lit pliant ?', a: 'Elles peuvent s’y cacher si l’objet reste près d’un lit infesté. Regardez les ourlets, les articulations et le fond du panier. Les parties en tissu amovibles se lavent à 60 °C quand l’étiquette le permet. Le reste s’inspecte à la lampe. En cas de trace, gardez la poussette dans la pièce concernée pour qu’elle soit vue lors de la visite.' },
    { q: 'Comment savoir si l’infestation vient du logement voisin ?', a: 'On ne peut pas toujours l’établir. La position du premier foyer donne un indice : des traces concentrées contre le mur mitoyen invitent à vérifier l’autre côté, des traces dans un canapé récent orientent vers le meuble. La date des premières piqûres aide aussi. L’important est de contrôler les deux logements, pas de désigner un responsable.' },
    { q: 'Faut-il débrancher les appareils électriques avant la visite ?', a: 'Rangez les chargeurs, multiprises et lampes qui se trouvent près du lit, après les avoir regardés à la lampe : leurs boîtiers offrent des recoins. Laissez en place les prises murales et n’y pulvérisez rien. Le technicien vous dira ce qu’il souhaite voir hors tension. Gardez ces petits objets dans la chambre, dans un sac transparent.' },
    { q: 'Peut-on traiter un logement de fonction ou une résidence d’entreprise ?', a: 'Oui. La personne ou la société qui gère le logement demande le devis et autorise l’accès, l’occupant prépare le linge et les bagages. Nous vérifions les unités voisines si l’inspection le justifie, puis remettons une attestation au gestionnaire. Si l’occupant change entre les deux passages, prévenez-nous : le nouveau venu recevra les mêmes consignes.' },
  ],
}
export default plus
