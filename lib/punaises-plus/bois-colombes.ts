import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92009',
  signes: {
    titre: 'Bois-Colombes : six indices de punaises de lit dans une maison bourgeoise ou un studio neuf',
    intro: 'Corniches, cheminées de marbre, parquets à lames d’un côté ; cloisons droites et volets roulants de l’autre. Les punaises laissent les mêmes traces partout, mais elles ne les déposent pas à la même hauteur.',
    items: [
      'Un ovale roux, mince comme une carte postale tant qu’il n’a pas mangé. Au premier étage d’une villa, elle traverse la descente de lit pendant votre sommeil ; au réveil, cherchez-la sous le cadre.',
      'La plus jeune passerait par le chas d’une aiguille. Sur un marbre de cheminée, elle ressort comme une paille ; sur un parquet blond, il faut attendre qu’elle avance.',
      'Leur support préféré est rugueux : dos de cadre, carton, bois non verni. Dans un **studio des Bruyères**, pensez au dessous du tiroir et au chant brut des étagères.',
      'Elles dessinent parfois un arc autour d’une vis. Un trait net, brun, qui s’élargit au contact d’un coton mouillé, n’a rien à voir avec une moisissure.',
      'Madame en a dix, monsieur aucune : la scène est classique. L’absence de marque chez l’un ne prouve pas qu’il dort dans un lit sain.',
      'Un foyer se devine à son encombrement : une fente de latte bourrée de peaux, de points noirs et d’insectes de toutes tailles. **Dans une chambre à cheminée condamnée, contrôlez le tour du tablier** avant de refermer l’enquête.',
    ],
  },
  chiffres: {
    titre: 'Neuf chiffres pour situer Bois-Colombes entre pavillons, studios et punaises de lit',
    intro: 'Onze ans ont suffi pour que la ville ajoute des petits logements à ses grandes maisons. L’Insee compte moins de pavillons, davantage de studios et bien plus de personnes seules. Un technicien prépare donc deux types de tournée.',
    lignes: [
      { i: 'Résidences de 1919 à 1945', v: '3 382, soit 25,4 %', x: 'Un quart du parc. Bow-windows, planchers de bois, placards d’angle : de belles pièces, aux recoins généreux.' },
      { i: 'Résidences d’avant 1919', v: '1 478, soit 11,1 %', x: 'Elles ont connu la naissance de la commune. Cheminées et doubles cloisons y réclament une lampe fine.' },
      { i: 'Logements d’une seule pièce', v: '1 957, soit 14,5 %', x: 'Contre 1 411 en 2012. Le lit y est à un pas de la porte, donc du sac et du manteau.' },
      { i: 'Maisons', v: '2 625, soit 17,4 %', x: 'Il y en avait 2 967 en 2012. Certaines ont changé de forme et accueillent désormais plusieurs ménages.' },
      { i: 'Hommes vivant seuls', v: '2 639, soit 19,3 % des ménages', x: 'Ils étaient 1 709 en 2012. Un seul dormeur, un seul lit : l’inspection est courte, encore faut-il que quelqu’un pense à la faire.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 820, soit 13,5 %', x: 'La période où l’on découvre ce que le locataire précédent n’a pas signalé.' },
      { i: 'Places en résidence de tourisme', v: '2 résidences, 522 places', x: 'La commune n’a pas d’hôtel : les visiteurs et les salariés en mission s’y installent pour des séjours plus longs.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,5 ans', x: 'Celle des propriétaires atteint 15,8 ans. Le mur mitoyen sépare parfois un habitué et un nouveau venu.' },
      { i: 'Logements vacants', v: '1 160', x: 'Ils étaient 783 en 2012. Un studio inoccupé dans une villa partagée se contrôle en même temps que les autres.' },
    ],
    note: 'Références : Insee, recensement de 2023 et hébergements touristiques au 1er janvier 2026. Ce tableau montre comment on habite la ville ; il ne désigne aucun immeuble et ne compte aucune infestation. Pour l’insecte, commencez par [les cachettes les plus courantes](/blog/ou-se-cachent-les-punaises-de-lit).',
  },
  logements: {
    titre: 'Villa partagée, haussmannien, meublé de mission : le bon traitement des punaises de lit à Bois-Colombes',
    intro: 'Le tableau se lit de gauche à droite : votre logement, l’endroit suspect, notre méthode, votre part de travail.',
    lignes: [
      { l: 'Maison bourgeoise divisée en appartements', risque: 'Ancien escalier, portes condamnées, planchers communs', methode: 'Visite de tous les lots, protocole **mixte** si plusieurs sont touchés', preparer: 'Réunir les occupants pour choisir une date' },
      { l: 'Haussmannien autour de la gare', risque: 'Cheminée, corniche basse, lames de parquet', methode: '**Vapeur sèche** dans les joints, froid sur la literie', preparer: 'Dégager le foyer, retirer le pare-feu décoratif' },
      { l: 'Studio récent aux Bruyères', risque: 'Canapé-lit, meuble bas, cloison derrière le lit', methode: '**Cryogénie** en une séance, puis contrôle', preparer: 'Suspendre les vêtements, dégager la prise' },
      { l: 'Pavillon des Vallées', risque: 'Chambres d’enfants, remise au fond du jardin', methode: 'Traitement des chambres atteintes, examen de la remise', preparer: 'Ne rien transférer entre la maison et la remise' },
      { l: 'Appartement en résidence de tourisme', risque: 'Convertible, valises, placard mural', methode: 'Neige carbonique entre deux occupants', preparer: 'Bloquer le logement, avertir l’entreprise qui loge le salarié' },
      { l: 'Immeuble de la reconstruction', risque: 'Chambres superposées, conduites droites', methode: 'Appartement signalé, puis dessus et dessous', preparer: 'Demander au syndic les coordonnées des deux étages' },
    ],
    fin: 'Le [prix du traitement](/tarifs/punaises-de-lit) dépend des pièces, pas du style de la façade. Pour l’obtenir, une photo et le nombre de dormeurs suffisent ; la réponse est gratuite et ne vous engage pas.',
  },
  guide: {
    titre: 'Bois-Colombes au quotidien : punaises de lit, couples en désaccord, villas partagées et soirées pyjama',
    intro: 'L’insecte mesure quelques millimètres, mais il s’invite dans les conversations. Ce guide parle des gens avant de parler des lits.',
    blocs: [
      {
        t: 'Elle est couverte de boutons, lui n’a rien : qui croire ?',
        paras: [
          'Chaque matin, la même scène. Elle montre son bras, il hausse les épaules. Il dort du bon côté du lit, il n’a jamais été piqué, donc il n’y a rien. Le raisonnement paraît solide. Il a même un certain panache. Il est faux : toutes les peaux ne réagissent pas, et un dormeur peut nourrir une colonie sans le savoir.',
          'Pour sortir du débat, laissez les corps de côté et interrogez le lit. Retirez les draps ensemble, un de chaque côté. Suivez la couture du matelas jusqu’à vous rejoindre au pied. Celui qui doute tient la lampe : rien ne convainc mieux qu’un point noir découvert soi-même. Notez la place de chacun sur le croquis, car le foyer se trouve parfois du côté de celui qui ne sent rien.',
          'Évitez deux mauvaises solutions. Changer de côté du lit ne règle pas la question, cela répartit les repas. Faire chambre à part l’étend à une autre pièce. Restez où vous êtes, prenez la photo, demandez un avis. Et si l’inspection ne donne rien, celui qui avait raison ne triomphe pas : les démangeaisons ont une cause, et un médecin aidera à la trouver. Des pistes de tri figurent dans [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference).',
        ],
      },
      {
        t: 'Une villa, quatre sonnettes : quand la maison est devenue un immeuble',
        paras: [
          'De l’extérieur, on voit une maison bourgeoise, son perron, ses volets. À l’intérieur, quatre ménages se la partagent : un au rez-de-chaussée, deux à l’étage, un sous les combles. Les murs d’origine n’avaient pas été conçus pour séparer des familles, et les planchers encore moins.',
          'Une porte condamnée reste une porte. Derrière le panneau de plâtre, il y a un bâti, un seuil, un jour de quelques millimètres. L’escalier de service, transformé en placard, traverse toujours deux niveaux. Quand un lot est touché, il faut raisonner avec le plan d’avant la division, celui que l’ancien propriétaire garde peut-être dans un tiroir. À défaut, comptez les fenêtres depuis la rue et reportez-les sur une feuille : les pièces d’autrefois réapparaissent vite.',
          'Organisez une rencontre courte, dans le jardin ou l’entrée. Chacun dit s’il a remarqué quelque chose, puis l’on convient d’une matinée où toutes les portes seront ouvertes. Il n’est pas question de traiter partout par principe : le technicien contrôle les quatre logements et n’intervient que là où il trouve des traces. S’il n’y a pas de syndic, désignez une personne qui centralise les messages. Une petite copropriété sans interlocuteur perd plus de temps à se chercher qu’à se soigner. En cas d’**urgence**, un nourrisson ou une personne fragile dans l’un des lots, appelez-nous sans attendre la réunion : le premier créneau libre est proposé, week-end compris.',
        ],
      },
      {
        t: 'La cheminée que l’on n’allume plus',
        paras: [
          'Dans les chambres anciennes, elle sert de console. Un miroir au-dessus, des livres sur la tablette, un tablier de tôle ou une planche peinte devant le foyer. Le lit fait face ou se glisse à côté. Entre le marbre et le plâtre, le temps a ouvert des fissures dignes d’un plan de métro.',
          'Regardez d’abord les jambages, ces montants verticaux, sur toute leur hauteur. Passez la lampe à plat contre le mur, puis sous la tablette, dont le revers est rarement poli. Retirez le tablier s’il s’enlève sans outil ; sinon, laissez-le. Un conduit ouvert laisse descendre de la suie et de l’air froid, pas des punaises, mais son encadrement offre des vides très acceptables.',
          'Le jour de la visite, dégagez la tablette et prévenez le technicien si le conduit est encore utilisé par un voisin ou relié à un poêle. La vapeur suivra les joints du marbre sans qu’il soit besoin de le desceller. Attendez la fin des deux passages pour reboucher à l’enduit fin. Cette finition, qui prend une heure, retire à l’insecte une adresse prestigieuse et vous rend une chambre plus facile à surveiller. Le traitement des punaises de lit autour d’un foyer ancien est illustré dans [vapeur sèche dans un appartement ancien](/blog/vapeur-seche-punaises-de-lit-paris-16).',
        ],
      },
      {
        t: 'Trois semaines de mission dans un meublé : qui prévient qui ?',
        paras: [
          'Deux résidences de tourisme offrent 522 places dans la commune, qui n’a pas d’hôtel. On y loge des salariés venus pour un chantier ou une formation. Le logement est payé par l’entreprise, occupé par l’un, nettoyé par l’autre, géré par un troisième. Quand une punaise apparaît, chacun pense que quelqu’un d’autre a prévenu.',
          'Fixons un ordre. Le salarié photographie et alerte la réception le matin même. La réception ferme l’appartement et propose un autre logement, sans mur commun avec le premier. Le salarié écrit ensuite à son employeur, qui saura expliquer un bagage lavé dans la matinée ou une journée décalée. Trois messages, une demi-heure. Chacun garde une copie, avec l’heure d’envoi, ce qui évitera les versions contradictoires au moment de la facture.',
          'À la fin de la mission, le retour chez soi demande un sas. Les vêtements de travail voyagent dans un sac à part. Les chaussures de sécurité s’inspectent, languette comprise. Le sac d’outils ne monte pas dans la chambre. Avertissez aussi les collègues qui partageaient l’appartement, y compris ceux qui sont repartis avant vous : ils ont droit à la même information, et leur famille aussi. Le sujet est traité du côté de l’entreprise dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Soirée pyjama : sept enfants, sept duvets, un seul tapis',
        paras: [
          'L’anniversaire est prévu depuis un mois. Les sacs de couchage arrivent roulés, les doudous passent de main en main, tout le monde finit en tas devant un film. Faut-il refuser ce plaisir par crainte d’un insecte ? Certainement pas. Il suffit d’un parent un peu organisé. Et d’un couloir où aligner sept paires de baskets.',
          'Dites aux familles : « Duvet propre, un petit sac, pas d’oreiller, nous en avons. » À l’arrivée, les sacs restent dans l’entrée et les enfants gardent sous le bras ce dont ils ont besoin. Le lendemain, chaque duvet retourne dans sa housse, et votre tapis reçoit un coup d’aspirateur. Le sac de l’appareil sort aussitôt à la poubelle extérieure.',
          'Si votre maison est en cours de traitement, reportez. Expliquez-le à votre enfant sans détour, en lui laissant choisir la nouvelle date, après le second passage. Et si un parent vous appelle pour annoncer que son fils avait des punaises chez lui, accueillez la nouvelle avec calme. Lavez ce qui a servi, regardez les coussins, notez la date, surveillez un mois. Celui qui a téléphoné vous a rendu service ; dites-le-lui, il ne s’y attend pas.',
        ],
      },
      {
        t: 'La remise du jardin n’est pas une salle d’attente',
        paras: [
          'Aux Vallées et dans les villas, le pavillon possède un abri, un garage étroit, un ancien atelier. On y pousse ce qui gêne : un matelas soupçonné, un fauteuil douteux, un sommier « à voir plus tard ». Plus tard dure deux ans. Un ami en a besoin, on le lui prête, et la question resurgit chez lui.',
          'Le froid de janvier n’est pas un traitement. Pour qu’il agisse, il faudrait −20 °C pendant 72 heures au moins, au cœur de l’objet, ce qu’aucune remise francilienne ne garantit. La chaleur de juillet n’est pas plus fiable. Décidez donc sur le moment : le meuble est traité dans la maison, ou il part, emballé et annoté.',
          'Un inventaire annuel de la remise aide à y voir clair. Tout ce qui est rembourré et n’a pas servi depuis l’été précédent mérite une décision. Les outils, les pots et les vélos ne concernent pas l’insecte, qui ne vit que près d’un dormeur. Si vous transformez l’abri en chambre d’appoint pour un cousin, appliquez les règles d’une vraie chambre : literie contrôlée, sol dégagé, linge lavé après chaque séjour. Notre article sur le [canapé](/blog/punaises-de-lit-canape) vous aidera à trancher pour les sièges.',
        ],
      },
      {
        t: 'Elles sont parties, l’inquiétude est restée',
        paras: [
          'Le second passage est loin, les draps sont blancs, et vous allumez encore à deux heures du matin. Un grain de poivre sur la table vous fait bondir. Cette vigilance s’est installée pendant l’infestation ; elle met parfois plus de temps à s’en aller que l’insecte lui-même.',
          'Donnez-lui un cadre. Une inspection par semaine, le samedi, dix minutes, pas davantage. Entre deux samedis, on ne soulève rien. Inscrivez le résultat au calendrier, un simple « rien ». Au bout de quelques lignes identiques, l’œil se calme parce qu’il a une preuve, pas une promesse.',
          'Gardez deux ou trois habitudes utiles et abandonnez les autres. La housse claire sur le matelas, le bagage ouvert loin du lit, le meuble d’occasion inspecté : oui. La lessive quotidienne, le parquet lavé à genoux, les visites refusées : non. Rendez la chambre à son usage. Remettez le tapis, raccrochez les cadres, invitez de nouveau.',
          'Et si un vrai signe revient, il ne vous trouvera pas démuni. Vous avez l’attestation, notre numéro, et une garantie d’un an sur les pièces traitées. Une rechute se comprend et se corrige ; les raisons possibles sont passées en revue dans [pourquoi elles reviennent](/blog/punaises-de-lit-reviennent-apres-traitement). Si, au contraire, rien ne se montre mais que le sommeil ne revient pas, parlez-en à votre médecin. La nuit a aussi besoin d’être soignée, une fois l’insecte parti.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Bois-Colombes, une villa et quatre ménages : le traitement type des punaises de lit, date après date',
    intro: 'Imaginons une maison divisée. La locataire des combles est piquée ; au-dessous, un couple hésite. Personne n’occupe le petit studio du rez-de-chaussée.',
    etapes: [
      { t: 'Une photo sous les toits', x: 'La locataire nous écrit. Nous confirmons l’espèce et demandons un schéma de la maison, avec les anciennes portes si elle les connaît.' },
      { t: 'La réunion du perron', x: 'Quinze minutes entre voisins. Chacun prévient son propriétaire, et une matinée commune est choisie pour ouvrir les quatre logements.' },
      { t: 'Un chiffrage par logement', x: 'Chaque devis est gratuit et séparé. Un studio se traite dès 290 € TTC ; les autres dépendent des pièces atteintes.' },
      { t: 'La visite complète', x: 'Les combles et la chambre du couple sont traités. Le studio vide et le dernier appartement sont contrôlés, sans intervention inutile.' },
      { t: 'La visite de rappel', x: 'De dix à quinze jours après, mêmes portes ouvertes. Le technicien cherche des larves dans l’escalier condamné comme dans les lits.' },
      { t: 'Un dossier pour la maison', x: 'Une attestation par logement traité, une garantie d’un an sur les pièces concernées, et un nom à appeler au moindre doute.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit : six façons de tester une entreprise avant de l’appeler à Bois-Colombes',
    intro: 'On juge une entreprise à ses réponses, mais aussi à ses questions. Voici un petit examen, facile à faire passer.',
    criteres: [
      { t: 'Testez son écoute', x: 'Racontez que vous seul êtes piqué. Une bonne société de désinsectisation vous demandera de quel côté du lit vous dormez.' },
      { t: 'Testez sa connaissance du bâti', x: 'Parlez de la cheminée ou de la porte condamnée. L’exterminateur doit savoir ce qu’il cherchera à cet endroit.' },
      { t: 'Testez son prix', x: 'Il doit être annoncé avant la visite, par écrit, avec la liste de ce qu’il comprend. Chez nous, dès **290 € TTC** pour un studio ou un T1.' },
      { t: 'Testez son calendrier', x: 'Demandez la date du second passage. Si la réponse est « on verra », vous avez votre réponse. Le nôtre est compris et programmé.' },
      { t: 'Testez son titre', x: 'Le **Certibiocide** se vérifie sur un document. Exigez-le, même si le traitement prévu se fait au froid ou à la vapeur.' },
      { t: 'Testez l’après', x: 'Que se passe-t-il au troisième mois ? Lisez la garantie : un an chez nous, avec attestation et retour dans une pièce traitée si un insecte y reparaît.' },
    ],
  },
  faq: [
    { q: 'Pourquoi suis-je piqué par des punaises de lit et pas mon conjoint ?', a: 'Il est peut-être piqué sans que sa peau réagisse. L’insecte peut aussi se nourrir surtout du dormeur le plus proche de sa cachette. Inspectez donc tout le lit, y compris du côté de la personne sans bouton. Ne changez ni de place ni de chambre : cela disperserait les insectes et brouillerait les indices utiles au technicien.' },
    { q: 'Une cheminée condamnée peut-elle abriter des punaises de lit ?', a: 'Le conduit, non ; ses abords, oui, si un lit se trouve à proximité. Les fissures entre le marbre et le mur, le revers de la tablette et le pourtour du tablier forment de bonnes cachettes. Éclairez-les sans démonter. La vapeur sèche atteint ces joints, que vous pourrez reboucher une fois le traitement des punaises de lit terminé.' },
    { q: 'Mon enfant a dormi chez un ami qui a des punaises : que faire ?', a: 'Videz son sac dans la baignoire, lavez vêtements et duvet à 60 °C, et placez au congélateur à −20 °C pendant 72 heures au moins ce qui ne va pas en machine. Inspectez son lit une fois par semaine pendant un mois. Inutile de traiter la chambre sans trace. Remerciez la famille qui vous a prévenu.' },
    { q: 'Est-il normal d’avoir encore peur après un traitement des punaises de lit ?', a: 'Oui, et quelques semaines d’inquiétude n’ont rien d’étonnant. Remplacez les vérifications nocturnes par une inspection hebdomadaire de dix minutes, notée sur un calendrier. L’absence répétée de traces rassure mieux qu’un effort de volonté. Si le sommeil reste perturbé, parlez-en à un médecin, comme après toute période éprouvante.' },
    { q: 'Dans une maison divisée en appartements, qui organise le traitement ?', a: 'Chaque occupant prévient son propriétaire, puis une seule personne coordonne les dates : le syndic s’il existe, ou un volontaire. Le technicien contrôle les logements reliés par un plancher, un escalier ou une porte condamnée, et ne traite que ceux qui présentent des traces. Des devis séparés facilitent le partage des frais entre bailleurs.' },
    { q: 'Peut-on stocker un matelas infesté dans un abri de jardin ?', a: 'Non. Une punaise adulte peut y survivre plusieurs mois, et l’hiver francilien n’est pas assez froid pour la détruire au cœur d’un matelas. Laissez-le dans la chambre jusqu’au traitement, qui le concernera aussi. Si vous avez décidé de vous en séparer, emballez-le entièrement, écrivez la raison dessus et sortez-le le jour de la collecte.' },
  ],
}
export default plus
