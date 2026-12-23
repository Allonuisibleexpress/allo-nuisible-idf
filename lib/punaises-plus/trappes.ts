import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78621',
  signes: {
    titre: 'Trappes : reconnaître la présence de punaises de lit avant qu’elles ne changent de chambre',
    intro: 'Cinq minutes, une lampe, un morceau de ruban adhésif transparent pour garder ce que vous trouvez. Voici quoi ramasser, et où le chercher dans un logement trappiste.',
    items: [
      'Collez-la sur le ruban adhésif : elle est ronde, brune, large de quelques millimètres. Dans un appartement des **Merisiers**, regardez au creux des barreaux du lit du bas.',
      'Un grain de riz transparent qui avance. Au fond d’un tiroir de lit gigogne, entre deux jouets oubliés, elles passent pour des miettes.',
      'Un millimètre, blanc cassé, en ligne ou en tas. Dans une maison des **Dents de Scie**, examinez le mur mitoyen à la jonction de la plinthe.',
      'On croit à un feutre d’enfant. Passez un coton humide : l’encre s’étale en brun rouille. Notez l’endroit avant d’effacer.',
      'Les plus jeunes se grattent sans savoir dire pourquoi. Regardez les bras et la nuque au réveil, trois matins de suite, et prenez une photo.',
      'Peaux vides, points noirs, insectes serrés sous un repli de tissu. Ne tentez ni bombe ni lessive avant de nous avoir montré l’image.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Trappes : ce que les chiffres du logement disent d’une ville jeune',
    intro: 'La ville a gagné plus de deux mille cinq cents logements occupés entre 2012 et 2023. Fratries, jeunes acheteurs, célibataires : chaque profil a ses points faibles, et l’Insee les éclaire sans parler d’insectes.',
    lignes: [
      { i: 'Habitants de moins de 15 ans', v: '8 619, soit 24,8 %', x: 'Un Trappiste sur quatre. Colonies, activités, nuits chez les copains : les enfants sont les premiers voyageurs de la maison.' },
      { i: 'Appartements', v: '11 175, soit 82,1 %', x: 'Ils étaient 8 591 en 2012. Le palier est devenu l’unité de travail, bien avant la rue.' },
      { i: 'Logements HLM loués vides', v: '6 084, soit 47,5 %', x: 'Près d’un logement occupé sur deux. Un accord avec le bailleur ouvre plusieurs portes d’un coup.' },
      { i: 'Propriétaires', v: '4 372, soit 34,1 %', x: 'Contre 2 807 en 2012. Des locataires d’hier achètent sur place, et déplacent leurs meubles de quelques rues.' },
      { i: 'Construits de 2006 à 2020', v: '2 871, soit 22,8 %', x: 'Près d’un quart du parc a une vingtaine d’années au plus. Peu de fentes dans les murs, donc une recherche centrée sur le lit.' },
      { i: 'Hommes vivant seuls', v: '2 384', x: 'Leur nombre était de 1 209 en 2012. Un matelas au sol, une valise, un doute : c’est assez pour nous écrire.' },
      { i: 'Logements d’une pièce', v: '1 026, soit 8,0 %', x: 'Presque deux fois plus qu’en 2012, où l’on en comptait 540. Tout y est proche du lit, même la cuisine.' },
      { i: 'Ménages présents depuis cinq à neuf ans', v: '3 179, soit 24,8 %', x: 'Le mobilier de l’arrivée commence à être remplacé : l’heure des bonnes affaires, et des mauvaises surprises.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 117 chambres', x: 'Deux étoiles l’un et l’autre. Des séjours de travail courts, des valises qui repartent vite.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 24 lits', x: 'On y reste assez pour ranger ses affaires au placard : au départ, le placard se vérifie aussi.' },
    ],
    note: 'Données du recensement 2023 et de l’hébergement au 1er janvier 2026, publiées par l’Insee. Elles ne comptent aucun logement infesté. Les estimations de l’Anses pour la France sont à lire dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Des cités cheminotes aux résidences neuves : traiter les punaises de lit selon l’habitat de Trappes',
    intro: 'Une ville, plusieurs époques, et un traitement des punaises de lit qui change d’outil à chaque adresse. Les cas ci-dessous sont des situations types.',
    lignes: [
      { l: 'Quatre-pièces aux Merisiers', risque: 'Lits rapprochés, dessous de couchette, cloison des voisins', methode: 'Protocole **mixte**, toutes les chambres à la suite', preparer: 'Nommer un responsable par chambre, même jeune' },
      { l: 'Maison mitoyenne des Dents de Scie', risque: 'Mur partagé, escalier étroit, placard sous les marches', methode: '**Vapeur sèche** au pied des murs, froid sur la literie', preparer: 'Demander au voisin où se trouve son lit' },
      { l: 'Trois-pièces en accession récente', risque: 'Sommier coffre, tête de lit capitonnée', methode: '**Cryogénie** seule si la découverte est rapide', preparer: 'Vider le coffre dans la chambre, pas dans le salon' },
      { l: 'Studio d’un actif installé depuis peu', risque: 'Matelas au sol, valise, tringle à vêtements', methode: 'Neige carbonique sur tout le périmètre du couchage', preparer: 'Relever le matelas, suspendre les vêtements lavés' },
      { l: 'Logement dans un ancien corps de ferme', risque: 'Poutres, enduits fissurés, plancher d’origine', methode: 'Vapeur dans les fentes du bois, contrôle à la lampe', preparer: 'Indiquer les poutres situées au-dessus d’un lit' },
      { l: 'Pavillon de la Boissière', risque: 'Chambres des enfants, salle de jeux, canapé d’angle', methode: 'Inspection complète, pièces touchées seulement', preparer: 'Réunir les tapis de jeu et les coussins au même endroit' },
    ],
    fin: 'Le prix suit la même logique que ce tableau : un studio ou un T1 à partir de 290 € TTC, une surface plus grande sur devis. Les questions qui servent à chiffrer sont expliquées dans nos [tarifs contre les punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Trappes, une ville qui bouge : guide anti-punaises de lit pour les familles, les clubs et les nouveaux venus',
    intro: 'Ici, on part en tournoi, on change d’immeuble sans changer de quartier, on accueille, on s’installe. Ce guide suit ces mouvements un par un.',
    blocs: [
      {
        t: 'Tournoi, colonie, stage : le sac collectif au retour du car',
        paras: [
          'Trois nuits dans un centre, vingt sacs dans une soute, des serviettes échangées au vestiaire. Quand un enfant rentre d’un séjour de groupe, son bagage a dormi avec tous les autres. Ce n’est pas une raison de le priver de tournoi. C’est une raison de préparer le retour **avant** le départ, quand on a encore la tête froide.',
          'Glissez deux grands sacs-poubelle dans la valise. Au moment de repartir, l’enfant y met tout son linge, porté ou non, et ferme par un nœud. À la maison, ces sacs vont directement à la machine, 60 °C, sans être ouverts dans le couloir. Le sac de sport vide passe sur le balcon ou dans la douche, poches retournées, et n’entre pas dans la chambre ce soir-là.',
          'Une fois le linge lavé, regardez l’enfant autant que ses affaires : bras, cou, bas du dos. Notez ce que vous voyez avec la date, puis surveillez son lit une fois par semaine pendant un mois. Notre article sur les [piqûres et leur aspect](/blog/piqures-de-punaises-de-lit) aide à ne pas confondre avec un moustique.',
          'Si vous encadrez un club ou une association, une phrase dans le message de fin de séjour aide tout le monde : « lavez le linge en arrivant et dites-nous si un enfant a des boutons ». Dix familles prévenues en même temps valent mieux que dix familles qui s’interrogent chacune de leur côté. Et si un cas apparaît, personne n’a de coupable à chercher : le dortoir est l’explication la plus simple.',
        ],
      },
      {
        t: 'Acheter à deux rues de chez soi : un petit trajet, un vrai déménagement',
        paras: [
          'En onze ans, le nombre de propriétaires trappistes est passé de 2 807 à 4 372. Des résidences en accession ont pris la place de certaines barres, et l’on quitte un appartement loué pour un appartement à soi, avec vue sur l’ancien. Puisque le trajet dure cinq minutes, on emballe moins, on porte à bras, on fait dix allers-retours, le coffre ouvert.',
          'C’est là que les contrôles sautent. Prenez une journée entière pour les couchages, séparée du reste. Démontez les lits en plein jour, brossez les assemblages au-dessus d’un drap, regardez l’envers des lattes. Les matelas voyagent sous housse, même pour trois cents mètres. Les vêtements passent de l’armoire au sac, du sac à la nouvelle armoire, sans halte sur le sol du hall.',
          'Une trace apparaît dans l’ancien logement ? Informez votre bailleur, à qui revient le traitement tant que vous êtes locataire, et retardez au moins la literie. Les clés du neuf peuvent attendre une semaine ; une colonie, elle, ne rend jamais les siennes. Gardez en tête qu’un traitement des punaises de lit comprend **deux passages**, espacés de dix à quinze jours, quand vous fixez la date avec les amis qui portent les cartons.',
        ],
      },
      {
        t: 'Seul dans un premier logement après des mois d’hébergement',
        paras: [
          'Chez un cousin d’abord, dans une chambre d’hôtel ensuite, puis enfin un studio à son nom. Ce parcours est celui de bien des nouveaux arrivants, et le nombre d’hommes seuls a presque doublé dans la ville depuis 2012. Chaque étape laisse quelque chose dans la valise : un chargeur, une couverture prêtée, parfois un insecte.',
          'Le soir où vous recevez vos clés, faites les choses dans cet ordre. La valise reste dans la douche. Vous lavez ce que vous portez et ce que vous avez, même si cela tient dans une seule machine. Vous regardez les plinthes du studio vide avec la lampe du téléphone. Ensuite seulement, vous installez le matelas, de préférence neuf, **jamais ramassé dehors**.',
          'Sans meubles, une chambre se surveille d’un regard. Profitez de cette simplicité pendant un mois : drap clair, matelas relevé le matin, vêtements suspendus. Si une marque apparaît, ne dépensez rien en produits. Envoyez-nous une photo, prévenez votre propriétaire, demandez conseil au 0806 706 806 si la réponse tarde. Notre article [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble) lève le premier doute en une minute.',
        ],
      },
      {
        t: 'Dents de Scie et Cité nouvelle : des maisons en file, une affaire de voisins',
        paras: [
          'Les cheminots des années 1930 se connaissaient tous. Leurs maisons ont gardé cette proximité : un mur à gauche, un mur à droite, et derrière, le lit de quelqu’un. Une punaise ne franchit pas une cloison pleine, mais elle profite d’une fissure, d’un trou de tuyau, d’un plancher qui se prolonge.',
          'Le premier réflexe tient en un dessin. Prenez une feuille, tracez les deux ou trois maisons concernées, placez les lits par un rectangle. Vous verrez aussitôt lesquels se tournent le dos. **Ce sont eux qu’il faut contrôler ensemble**, même si un seul dormeur se plaint. Les pièces côté jardin ou côté rue peuvent attendre. Glissez ce dessin dans votre premier message : il nous évite dix questions et nous permet d’annoncer un prix plus vite, sans attendre d’être sur place.',
          'Entre voisins, partagez aussi les bonnes adresses de meubles, mais pas les meubles eux-mêmes tant que le doute existe. Un lit de bébé qui passe par-dessus la clôture voyage plus vite que n’importe quel insecte. Une fois le traitement fait, montrez l’attestation si on vous la demande : elle calme les discussions et rappelle la date à partir de laquelle on recommence à surveiller. Pour savoir où regarder côté mur, voyez [les cachettes habituelles](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Immeuble en rénovation : quand les cloisons s’ouvrent',
        paras: [
          'Ravalement, isolation, nouvelles gaines, digicode : les grands ensembles trappistes ont déjà connu la rénovation urbaine. Pour les habitants, un chantier, ce sont des portes ouvertes, des meubles poussés au milieu et des ouvriers qui vont d’un appartement à l’autre. Pour une colonie cachée derrière un coffrage, c’est un dérangement qui la fait bouger.',
          'Signalez un doute **avant** le percement, pas après. Un mot au chargé de chantier ou au gardien suffit : appartement, pièce, date. Le bailleur peut alors faire contrôler les chambres situées sur la même colonne pendant que tout est accessible. Une gaine ouverte se regarde en une minute ; refermée, elle demande une trappe. Si l’on vous reloge provisoirement pendant les travaux, traitez cette chambre d’emprunt comme une chambre d’hôtel : contrôle du lit en arrivant, bagage à part, lessive à 60 °C au retour.',
          'Chez vous, gardez les lits à l’écart des murs pendant les travaux et protégez-les d’un film, retiré chaque soir. Ne prêtez pas votre literie pour caler une porte ou protéger un sol, même une heure. À la fin du chantier, faites le tour des nouvelles plinthes. Un jour laissé derrière un tuyau se signale dans la liste des finitions, au même titre qu’une peinture ratée : le boucher ferme un passage à tous les insectes, pas seulement à celui-ci.',
        ],
      },
      {
        t: 'Le matelas neuf livré à l’étage : l’ancien ne doit pas croiser le nouveau',
        paras: [
          'On a économisé, on a choisi, la livraison est prévue samedi. Le soir venu, le vieux matelas attend dans le couloir contre le neuf encore sous plastique. Voilà deux objets qu’il fallait tenir éloignés. Si l’ancien a été remplacé parce qu’il était taché, déformé ou qu’on y dormait mal, regardez-le d’abord : ces taches sont peut-être la vraie cause.',
          'Des points noirs groupés près des coutures ? Suspendez la livraison, ou gardez le neuf fermé dans une autre pièce. Un matelas propre posé sur un sommier infesté sera colonisé à son tour. Le sommier, la tête de lit et les plinthes passent donc avant l’achat. Il arrive même que l’ancien matelas puisse être conservé, une fois traité par le froid sur ses deux faces.',
          'Rien de suspect ? Descendez l’ancien emballé, le jour du ramassage, et passez l’aspirateur sur le cadre avant d’y poser le nouveau. Attendez pour enfiler une housse intégrale que le lit soit parfaitement sec et propre. Et refusez toute « reprise puis revente » entre particuliers : un matelas a une seule vie de famille. La question du remplacement est traitée dans [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas).',
        ],
      },
      {
        t: 'Jouets partagés, crèche, médiathèque : ce qui mérite vraiment un contrôle',
        paras: [
          'Dans une ville où un habitant sur quatre a moins de 15 ans, les affaires d’enfants circulent. Des livres empruntés, un déguisement de la halte-jeux, une peluche de la classe qui passe le week-end dans chaque famille à tour de rôle. Les parents demandent parfois s’il faut tout refuser. Non : il suffit de savoir ce qui a passé la nuit près d’un dormeur.',
          'La peluche de la classe, justement, dort avec l’enfant. Elle a droit à un passage de trois jours au congélateur, à −20 °C, ou à une machine à 60 °C si l’étiquette le permet, puis elle repart dans un sac propre avec un mot gentil. Un album de la médiathèque posé sur l’étagère du salon ne présente pas le même enjeu. Le tapis d’éveil, lui, se déplie et s’éclaire.',
          'Côté accueil, les professionnels de la petite enfance apprécient les parents qui préviennent simplement. Dites ce que vous avez vu et ce que vous avez prévu. Aucun enfant n’est à écarter, puisque la punaise de lit ne transmet pas de maladie connue. L’urgence, s’il y en a une, se situe à la maison : un tout-petit piqué chaque nuit mérite un appel dans la soirée, week-end compris, pour un traitement au froid ou à la vapeur, sans insecticide près de son lit.',
        ],
      },
      {
        t: 'Remplacer les meubles de l’arrivée sans importer ceux des autres',
        paras: [
          'Cinq, six, huit ans dans le même appartement : la première armoire s’affaisse, le canapé d’angle a vécu. Un quart des ménages trappistes en est là. L’envie de tout changer d’un coup est forte, et les annonces gratuites tentent. Étalez plutôt les remplacements. Un meuble par mois laisse le temps d’observer chacun, et de savoir lequel a apporté un problème si une trace survient.',
          'Donnez une note de prudence à chaque objet selon ce qu’il cache. Zéro pour une table en verre. Un pour une étagère. Deux pour une commode, qui se vide et se retourne. Trois pour un cadre de lit, à démonter complètement. Quatre pour tout ce qui est rembourré : celui-là, **on l’achète neuf** ou l’on s’en passe encore un peu.',
          'Quand l’ancien meuble part, videz-le chez vous et regardez son emplacement à la lampe. Un rectangle de mur resté caché huit ans raconte ce qui s’y est passé. S’il est net, photographiez-le ; vous aurez une référence. S’il ne l’est pas, laissez le mur dégagé et demandez-nous un avis avant l’arrivée du remplaçant. Le traitement des punaises de lit passe toujours avant la décoration.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un appartement de Trappes débarrassé des punaises de lit : le programme en six temps',
    intro: 'Imaginons un quatre-pièces en étage, deux parents, trois enfants, un lit gigogne touché, et un bailleur qui attend un devis.',
    etapes: [
      { t: 'Trouver, coller, photographier', x: 'L’insecte sur son ruban adhésif, une vue du lit, un message WhatsApp. Le diagnostic à distance ne vous coûte rien.' },
      { t: 'Obtenir le devis', x: 'Il est gratuit, écrit, et détaille les chambres. Le bailleur le reçoit de votre main avec les photos datées.' },
      { t: 'Répartir les tâches', x: 'Un parent lave à 60 °C, l’autre ferme les sacs, les enfants choisissent les peluches à congeler. Le lit gigogne reste ouvert.' },
      { t: 'Laisser travailler', x: 'Le technicien inspecte tous les couchages, traite la literie au froid, les fentes à la vapeur ou au produit selon l’ancienneté.' },
      { t: 'Tenir dix à quinze jours', x: 'Chacun dans son lit, draps clairs, aucune bombe. Le second passage, compris, vise les larves écloses entre-temps.' },
      { t: 'Clore le dossier', x: 'Attestation pour la famille et pour le bailleur, garantie d’un an, ruban adhésif rangé dans le tiroir au cas où.' },
    ],
  },
  choisir: {
    titre: 'Quelle société appeler pour des punaises de lit à Trappes ? Le test en six points',
    intro: 'Pour confier un traitement des punaises de lit, vous n’avez pas à devenir expert. Écoutez les réponses, et méfiez-vous seulement du flou.',
    criteres: [
      { t: 'Elle parle votre langage', x: 'Une société de désinsectisation doit savoir expliquer le froid, la vapeur et le produit à un enfant de douze ans.' },
      { t: 'Elle chiffre avant de rouler', x: 'Studio et T1 dès **290 € TTC**, autres logements sur devis gratuit : vous connaissez la somme sans que personne ne se soit déplacé.' },
      { t: 'Elle compte deux visites', x: 'La seconde suit la première de dix à quinze jours et ne donne lieu à aucune facture séparée. Demandez-le explicitement.' },
      { t: 'Elle envoie un technicien certifié', x: 'Le **Certibiocide** est exigé pour les insecticides professionnels. Un exterminateur sans certificat ne devrait pas ouvrir son bidon.' },
      { t: 'Elle regarde au-delà du lit signalé', x: 'Couchettes, canapé, mur du voisin : l’inspection doit couvrir tous les endroits où quelqu’un dort.' },
      { t: 'Elle écrit ce qu’elle garantit', x: 'Un an chez nous, avec attestation. Un bailleur, un syndic ou un futur acheteur peuvent lire le document sans vous appeler.' },
    ],
  },
  faq: [
    { q: 'Une punaise de lit peut-elle rester vivante dans un sac fermé ?', a: 'Oui, plusieurs mois pour un adulte, car fermer un sac isole mais ne tue pas. Lavez donc le contenu à 60 °C ou placez-le trois jours à −20 °C avant de le ranger. Étiquetez les sacs avec la date et la chambre. Un sac oublié sous un lit, rouvert six mois plus tard, peut relancer le problème.' },
    { q: 'Peut-on voir les punaises de lit en allumant la lumière en pleine nuit ?', a: 'C’est possible, car elles sortent la nuit, mais elles fuient vite vers leur cachette. Allumez d’un coup, regardez l’oreiller, la couture du matelas et le mur. Ne rien voir ne prouve pas leur absence. Les taches noires et les peaux vides, visibles en plein jour, donnent une réponse plus fiable et plus reposante.' },
    { q: 'Mon enfant a été piqué en colonie : dois-je faire traiter l’appartement ?', a: 'Pas sur la seule base des piqûres. Lavez son linge à 60 °C, contrôlez son sac, puis surveillez son lit pendant un mois environ. Aucune trace dans ce délai : l’affaire est restée au centre de vacances. Un point noir ou un insecte : envoyez-nous une photo, le traitement pourra se limiter à une seule chambre.' },
    { q: 'Les punaises de lit aiment-elles les lits en métal ?', a: 'Moins que le bois, sans les éviter. Le métal lisse offre peu de prises, mais les tubes creux, les embouts et les soudures leur suffisent. Contrôlez aussi les lattes et leurs supports en plastique. Le plus important reste le matelas posé dessus. Un lit en métal simple se surveille vite, c’est son vrai avantage.' },
    { q: 'Puis-je partir en vacances entre les deux passages ?', a: 'Mieux vaut rester chez vous si vous le pouvez. Un lit vide ne règle rien : un adulte peut jeûner plusieurs mois, et personne n’est là pour repérer une trace nouvelle. Si le voyage est prévu de longue date, prévenez-nous : nous calons la seconde visite avec vous. Lavez à 60 °C ce que vous emportez et utilisez un bagage resté hors de la chambre.' },
    { q: 'Faut-il prévenir le club de sport de son enfant ?', a: 'Oui si un déplacement avec nuitée a eu lieu récemment, car d’autres familles gagneront à vérifier leurs sacs. Un message court au responsable suffit, sans nom ni détail. Pour un entraînement ordinaire, sans dormeur ni literie, le risque est faible. Gardez malgré tout les affaires suspendues au vestiaire plutôt qu’en tas sur le sol.' },
  ],
}
export default plus
