import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75114',
  signes: {
    titre: 'Paris 14e : apprendre à voir les punaises de lit avant qu’elles ne vous réveillent',
    intro: 'La verrière d’un atelier donne une belle lumière, mais ces insectes se montrent quand elle s’éteint. Faites votre ronde le soir, rideaux tirés, une lampe tenue presque à plat contre le tissu.',
    items: [
      'Son corps plat et strié rappelle un ongle de poupée. Dans une chambre de la **Cité internationale**, soulevez la planche qui soutient le matelas, puis regardez dessous.',
      'La mue laisse une dépouille creuse, avec les pattes. Dans une maison proche de **Montsouris**, vous la trouverez sous le tapis de lit de la chambre qui sert le moins.',
      'Un grain de sucre en poudre serait plus irrégulier. Ceux-ci s’alignent dans un pli abrité, au fond d’un tiroir de lit ou sous le galon d’un coussin de banquette.',
      'Sur une toile brute ou un drap de lin, la tache s’étale un peu. Sur le bois verni d’un cadre, elle forme une bosse minuscule que l’on sent au doigt.',
      'Bras, nuque, dos : la peau découverte est servie la première. Notez les dates sur un calendrier mural, l’ordre d’apparition compte plus que l’aspect du bouton.',
      'Un nid tel que celui-ci ne se balaie pas. Le secouer le disperse ; le laisser en place, le photographier et fermer la porte aide vraiment le technicien.',
    ],
  },
  chiffres: {
    titre: 'Le logement dans le 14e, neuf clés de lecture utiles face aux punaises de lit',
    intro: 'Entre la chambre d’un chercheur de passage et l’appartement gardé quarante ans, le 14e fait le grand écart. Les statistiques publiques le montrent bien. Nous avons gardé celles qui modifient une inspection.',
    lignes: [
      { i: 'Chambres d’hôtel', v: '7 048 chambres dans 99 établissements', x: 'Près de la moitié se trouvent en 4 étoiles, avec 3 502 chambres : épaisse moquette, tête de lit capitonnée, doubles rideaux à ouvrir.' },
      { i: 'Âge de 15 à 24 ans', v: '22 772 habitants, soit 16,7 %', x: 'La jeunesse étudiante pèse lourd ici. Ses meubles changent de mains en juin et en septembre.' },
      { i: 'Ancienneté des locataires HLM', v: '19,2 ans en moyenne', x: 'Le canapé a parfois vu grandir les enfants. Il mérite un contrôle aussi soigneux que les lits.' },
      { i: 'Ancienneté des propriétaires', v: '19,1 ans en moyenne', x: 'Même stabilité chez ceux qui possèdent : l’habitude rend aveugle, faites regarder la chambre par quelqu’un d’autre.' },
      { i: 'Logements bâtis de 1919 à 1945', v: '13 987, soit 19,9 %', x: 'Un cinquième du parc date de l’entre-deux-guerres : placards maçonnés, plinthes hautes, trappes de fumisterie.' },
      { i: 'Logements bâtis avant 1919', v: '16 789, soit 23,8 %', x: 'La tranche la plus fournie de l’arrondissement. Le plancher y repose sur un vide que la vapeur atteint par les joints.' },
      { i: 'Trois-pièces', v: '18 645, soit 26,4 %', x: 'Une pièce de plus que le nécessaire devient bureau, puis couchage d’appoint. Pensez à la déclarer lors du devis.' },
      { i: 'Maisons', v: '1 072, soit 1,2 %', x: 'Peu de portes, mais des combles, une cave et un escalier par famille.' },
      { i: 'Résidences secondaires et occasionnels', v: '6 878, contre 5 262 en 2012', x: 'Le lit d’un logement ouvert dix nuits par an se vérifie à l’arrivée, manteau encore sur le dos.' },
    ],
    note: 'Sources : recensement de la population 2023 et enquête hôtelière au 1er janvier 2026, Insee. Il s’agit de murs, d’âges et de durées, non d’un relevé d’insectes. Les études sanitaires disponibles sont rassemblées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Atelier, villa, résidence : adapter le traitement des punaises de lit au logement du 14e',
    intro: 'La hauteur sous verrière, un escalier de meunier, une cloison de résidence : trois obstacles, trois manières de travailler. Cherchez ci-dessous l’adresse qui ressemble à la vôtre.',
    lignes: [
      { l: 'Chambre meublée de la Cité internationale', risque: 'Caisson de lit, étagère murale, valise debout au pied du lit', methode: '**Cryogénie** en une séance, sans mouiller les documents', preparer: 'Prévenir la maison, ranger les papiers dans une chemise' },
      { l: 'Atelier à verrière côté Montparnasse', risque: 'Mezzanine, châssis empilés, divan de pose', methode: '**Vapeur sèche** sur les bois, froid sur le divan', preparer: 'Déplacer les œuvres soi-même, à distance du lit' },
      { l: 'Maison de villa près du square Montsouris', risque: 'Combles aménagés, palier, lit de la chambre d’amis', methode: 'Contrôle de chaque niveau, protocole **mixte** si la colonie est ancienne', preparer: 'Dégager les marches et éclairer les combles' },
      { l: 'Immeuble ouvrier à Pernety', risque: 'Cloison mince, conduit bouché, lit dans l’alcôve', methode: 'Vapeur sur l’alcôve, insecticide précis dans le conduit', preparer: 'Laisser un accès à la cheminée et au mur mitoyen' },
      { l: 'Appartement familial, Petit-Montrouge', risque: 'Moquette posée, lits d’enfants, bureau converti', methode: 'Neige carbonique dans chaque chambre atteinte', preparer: 'Soulever un angle de moquette là où elle se décolle' },
      { l: 'Résidence sociale de Plaisance', risque: 'Fauteuil de télévision, canapé, placard de couloir', methode: 'Deux zones de repos traitées le même matin', preparer: 'Signaler au bailleur le nombre de personnes et leurs âges' },
    ],
    fin: 'Pour une chambre, un studio ou un T1, notre prix débute à 290 € TTC, second passage compris. Le traitement des punaises de lit d’une maison ou d’un atelier se chiffre d’après quelques photos et une surface approximative, sans frais. La page [prix d’un traitement](/tarifs/punaises-de-lit) présente les critères un à un.',
  },
  guide: {
    titre: 'Le 14e à livre ouvert : sept chapitres pour garder les punaises de lit hors de chez soi',
    intro: 'On vient étudier ici un an, on y vieillit pendant vingt, on y peint, on s’y sépare parfois. Chaque chapitre part d’un épisode de vie et finit sur un geste précis.',
    blocs: [
      {
        t: 'Juin à la Cité : la grande braderie des chambres',
        paras: [
          'Une thèse s’achève, un avion attend, et dans le couloir s’alignent une lampe, un tapis, trois coussins, une bouilloire. Les objets passent d’un résident à l’autre sans que l’on sache depuis combien d’années. La bouilloire et la lampe ne posent pas de souci. Le tapis et les coussins, eux, ont dormi près d’un lit.',
          'Si vous **donnez**, faites-le proprement : textiles sortis d’un lavage à 60 °C, sac fermé, date écrite dessus. Si vous recevez, refusez sans gêne ce qui est rembourré et ne se lave pas, même quand le donateur est charmant. Un surmatelas offert est un cadeau empoisonné quand personne ne peut dire d’où il vient. Pour une petite table ou une chaise, retournez l’objet et regardez les vis, l’affaire de deux minutes.',
          'Avant de boucler la valise, inspectez-la vide. Les roulettes, la fermeture éclair, le compartiment intérieur : quelques coups de lampe, puis le linge propre. Votre prochaine chambre se trouve peut-être à dix mille kilomètres et vous n’avez pas envie d’y arriver accompagné. Et si vous laissez un doute derrière vous, dites-le au bureau de la maison avant de rendre les clés. Celui qui prendra votre lit vous en saura gré.',
        ],
      },
      {
        t: 'L’atelier où l’on peint, où l’on reçoit et où l’on dort',
        paras: [
          'Les cours de Montparnasse abritent encore des volumes à verrière où toute la vie tient dans une pièce haute. Le chevalet voisine avec le lit, des châssis s’empilent contre la mezzanine, un vieux divan accueille modèles et amis. Ce désordre fertile a un défaut : on n’y remarque pas un détail qui change.',
          'Commencez par séparer le textile de repos et le textile de travail. Draps de protection, chiffons et rouleaux de toile quittent la zone de couchage, dans un meuble à portes. Le **divan de pose** se contrôle comme un lit, parce que l’on s’y allonge longtemps. Si des visiteurs y passent la nuit, retournez l’assise le lendemain. Un sol de béton peint facilite la surveillance, un tapis persan la complique : roulez-le de temps en temps et regardez son envers, surtout du côté du lit.',
          'Pour les œuvres, prudence. Une peinture fraîche, un papier, une colle animale ne supportent ni la chaleur ni un choc de froid. Les déplacer reste votre affaire, le technicien vous dira seulement jusqu’où dégager. Un châssis se regarde au dos, dans l’angle des clés de tension. La vapeur sèche s’emploie ensuite sur la mezzanine et l’échelle, à bonne distance des toiles.',
        ],
      },
      {
        t: 'La maison de famille à l’Ouest, et le retour du dimanche soir',
        paras: [
          'Montparnasse ouvre sur l’Atlantique. On part le vendredi rejoindre une maison qui a appartenu aux grands-parents, avec ses lits en fer, ses édredons et ses six matelas. Personne n’y vit en hiver. En été, vingt cousins y défilent. Qui surveille la literie ? Tout le monde, donc personne.',
          'Nommez un responsable par saison et confiez-lui une liste brève : matelas nus et relevés contre le mur à la fermeture, couvertures dans des housses étanches, une photo par chambre. À l’ouverture, la même visite en sens inverse, **avant d’installer les enfants**. L’insecte supporte plusieurs mois sans repas, une fermeture d’octobre à Pâques ne garantit donc rien.',
          'Au retour, le sac de week-end reste le maillon à surveiller. Donnez-lui une place près de la porte et lavez son contenu sans le mélanger au linge de la semaine. Nos conseils pour [reconnaître les premiers signes](/blog/comment-savoir-si-on-a-des-punaises-de-lit) valent aussi en bord de mer. Si vous découvrez des traces là-bas, prévenez les cousins par un message commun, puis inspectez votre appartement parisien. Deux maisons touchées exigent deux traitements coordonnés. Le nôtre concerne l’Île-de-France ; sur place, demandez la même rigueur à un professionnel de la région.',
        ],
      },
      {
        t: 'La loge, ce poste d’observation que l’on oublie de consulter',
        paras: [
          'Dans les immeubles de pierre du Petit-Montrouge, une gardienne sait quel locataire vient d’arriver, qui a jeté un sommier mardi et quelle cave ne ferme plus. Elle voit passer les encombrants avant tout le monde. C’est une alliée précieuse, si on lui dit à quoi faire attention et si on ne lui demande pas de juger.',
          'Proposez au conseil syndical une fiche d’une page à garder dans la loge : reconnaître l’insecte, étiqueter une literie abandonnée, transmettre un signalement au syndic. **Pas de liste d’appartements affichée**, seulement une date et une initiale dans un carnet fermé. Notez aussi les matelas déposés au local, avec le jour. Quand deux signalements arrivent de la même colonne, elle le remarquera avant n’importe quel logiciel.',
          'Son propre logement compte aussi. Une loge donne sur le hall, reçoit des colis, garde les clés et parfois un canapé en dépôt. Incluez-la dans l’inspection lorsque l’immeuble est concerné. Enfin, prévenez-la du jour de notre venue : elle ouvrira la gaine, réservera l’ascenseur et évitera que dix voisins ne s’interrogent devant une camionnette. Un véhicule discret est d’ailleurs possible, sur demande.',
        ],
      },
      {
        t: 'Rupture, partage des meubles : qui emporte le lit ?',
        paras: [
          'Deux adultes se séparent, l’un garde l’appartement, l’autre cherche un studio. Dans les listes que l’on se dispute, le lit figure en bonne place, avec le canapé et la commode. Ajoutez une colonne au tableau : « vérifié le ». Personne n’aime ouvrir un sommier dans ces moments-là, et c’est bien pour cela qu’il faut l’écrire.',
          'Une infestation découverte après le départ empoisonne une relation déjà tendue. Chacun soupçonne l’autre, les enfants se grattent dans deux chambres et les messages montent d’un ton. Une inspection commune, faite **avant la répartition des meubles**, vaut constat de départ. Un ami neutre peut tenir la lampe et prendre les photos, si être ensemble dans la chambre est trop difficile.',
          'S’il y a des punaises, oubliez un instant la question de la faute. Deux adresses, un seul calendrier : l’appartement est traité, les meubles emportés sont traités avec lui, puis le studio reçoit un contrôle. Le partage de la dépense dépend du statut de chacun, propriétaire ou locataire, et notre article [qui paie en location ?](/blog/nuisibles-location-copropriete-qui-paie) donne les repères. L’enfant, lui, a besoin d’une chambre calme et de parents qui se tiennent informés.',
        ],
      },
      {
        t: 'Des travaux dans la villa : quand la poussière fait bouger les choses',
        paras: [
          'On refait la salle de bains, on ouvre une cloison, on isole les combles. Pendant trois mois, la famille dort au salon, puis dans le bureau, puis chez des amis. Dans une maison, chaque chantier redistribue les lits. Si une petite colonie vivait dans la chambre d’amis, elle se met en route, elle aussi, derrière ces dormeurs itinérants.',
          'Prévoyez l’inspection avant le premier coup de masse. Les matelas voyagent sous housse, l’un après l’autre, vers une pièce choisie pour toute la durée des travaux. Évitez d’en faire le tour. Interdisez les siestes sur les matelas entreposés, y compris pendant la pause des artisans. **Ce que l’on démonte doit être montré** : une plinthe retirée révèle parfois en cinq secondes ce que l’on cherchait depuis des semaines.',
          'Vous découvrez des traces en plein chantier ? Dites-le aux artisans, sans délai, pour qu’ils n’emportent rien dans leurs caisses. Stoppez les travaux dans la pièce concernée, pas dans toute la maison, et gardez la porte close jusqu’à notre visite. Un mur ouvert offre un accès rare : le traitement des punaises de lit atteint alors des vides qui redeviendront invisibles. L’enduit et la peinture viendront après le second passage, sur des supports contrôlés.',
        ],
      },
      {
        t: 'Vingt ans de fauteuil : quand on dort devant la télévision',
        paras: [
          'Passé un certain âge, la nuit se fractionne. Une heure au lit, deux dans le fauteuil, une sieste après le déjeuner. L’insecte, qui se guide sur un corps au repos, s’installe là où l’on s’assoupit le plus. Dans ce cas, le matelas peut être parfaitement propre et le **repose-pieds** très occupé. Les visiteurs regardent le lit, ne trouvent rien et repartent rassurés.',
          'Quand vous passez voir un parent à Alésia ou à Plaisance, demandez-lui simplement où il a dormi cette semaine. Puis inspectez cet endroit : plis de l’assise, dessous du coussin, fente entre dossier et accoudoir, plaid. Regardez ses manches et le revers de sa robe de chambre. Un point sombre se photographie, un doute se partage, sans dramatiser devant lui.',
          'Pour la suite, inutile d’imposer un grand déménagement intérieur. Un sac pour le linge, un passage dégagé, le nom du médecin et des auxiliaires sur un papier. Notre technicien explique, travaille au froid et à la vapeur, laisse le siège à sa place. Vous pouvez comparer les lésions avec notre page [reconnaître les piqûres](/blog/piqures-de-punaises-de-lit), en gardant à l’esprit qu’une peau âgée réagit parfois à peine.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Paris 14e en six temps : un exemple type',
    intro: 'Voici l’histoire possible d’une chercheuse logée dans une résidence du boulevard Jourdan. Une pièce, un lit d’une personne, deux valises et un article à rendre.',
    etapes: [
      { t: 'La découverte', x: 'Elle voit un insecte sur le drap à deux heures du matin. Elle l’enferme dans un bocal, le photographie et se rendort dans le même lit.' },
      { t: 'L’avertissement', x: 'Au matin, un message part au bureau de la résidence, avec l’image. Nous confirmons l’espèce et transmettons un devis gratuit au gestionnaire.' },
      { t: 'Le rangement', x: 'Vêtements lavés à 60 °C, papiers dans une chemise, valises ouvertes dans la douche. Rien n’est confié aux voisins de couloir.' },
      { t: 'Le premier passage', x: 'Lit, caisson et valises reçoivent la neige carbonique ; la vapeur fait le tour de la pièce. Les deux chambres mitoyennes sont examinées.' },
      { t: 'Le second passage', x: 'Dix à quinze jours plus tard, le technicien reprend le caisson et les fixations murales. Les jeunes larves n’ont pas eu le temps de devenir adultes.' },
      { t: 'Le dossier refermé', x: 'La résidence reçoit l’attestation, la chercheuse une copie pour son prochain logeur. La garantie d’un an s’attache à la chambre.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son entreprise de lutte contre les punaises de lit à Paris 14e',
    intro: 'Un bon professionnel se reconnaît à la façon dont il parle de vos contraintes. Écoutez-le sur ces six sujets, vous saurez vite à qui vous avez affaire.',
    criteres: [
      { t: 'Vos objets fragiles', x: 'Toiles, papiers, instruments : il vous demande ce qu’il ne faut pas toucher, et propose une méthode à sec autour.' },
      { t: 'Votre budget', x: 'Le total est annoncé avant le rendez-vous. Nos traitements démarrent à **290 € TTC** pour une pièce, le reste étant chiffré sur devis gratuit.' },
      { t: 'Ses titres', x: 'Un exterminateur habilité détient le **Certibiocide**. Son entreprise a une adresse, un numéro d’immatriculation et une assurance professionnelle.' },
      { t: 'Le partage des rôles', x: 'Une société de désinsectisation claire écrit noir sur blanc ce que vous préparez et ce dont elle se charge, meuble lourd compris.' },
      { t: 'La deuxième date', x: 'Elle est posée dès la commande, comprise dans le montant, et tient compte de vos départs en voyage.' },
      { t: 'La preuve finale', x: 'Un document nominatif avec les pièces, la méthode et un an de garantie. Il suivra le logement, le bail ou la vente.' },
    ],
  },
  faq: [
    { q: 'Puis-je accepter les meubles d’un résident qui quitte la Cité universitaire ?', a: 'Oui pour le métal, le verre et le bois lisse, après un examen à la lampe. Non pour un matelas, un oreiller ou un fauteuil dont l’histoire est inconnue. Les rideaux et plaids passent en machine à 60 °C avant d’entrer dans votre chambre. Pour le détail, voyez [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit). Un petit textile délicat peut rester 72 heures au congélateur à −20 °C.' },
    { q: 'Comment protéger des toiles et des carnets pendant un traitement ?', a: 'Éloignez-les du couchage avant notre arrivée et regardez leur dos à la lampe. Ils n’ont pas besoin d’être traités s’ils ne présentent aucune trace. Signalez-les au technicien, qui adaptera son trajet et évitera toute vapeur à proximité. Pour une œuvre suspecte, demandez conseil à un restaurateur avant d’employer le froid ou la chaleur.' },
    { q: 'Notre maison de vacances a des punaises : faut-il traiter l’appartement du 14e ?', a: 'Il faut d’abord l’inspecter, pas forcément le traiter. Concentrez-vous sur les sacs revenus de là-bas, puis sur le lit de ceux qui y ont dormi. Si rien n’apparaît après plusieurs semaines sur un drap clair, la surveillance suffit. En présence de taches ou d’insectes, les deux logements doivent être soignés dans la même période.' },
    { q: 'Peut-on trouver des punaises dans un fauteuil et aucune dans le lit ?', a: 'Oui. Elles s’installent près de l’endroit où une personne reste immobile le plus longtemps. Un dormeur de fauteuil peut donc avoir une literie intacte. Examinez le dessous de l’assise, les coutures et la prise de courant voisine. Lors du traitement, mentionnez toutes les zones de sieste pour que rien ne soit oublié.' },
    { q: 'Les Catacombes et les anciennes carrières favorisent-elles les punaises de lit ?', a: 'Non. Cet insecte dépend d’un dormeur et d’un lit, pas d’un sous-sol. Les galeries peuvent concerner d’autres nuisibles, mais elles ne jouent aucun rôle ici. À Paris 14e, regardez plutôt les bagages, les meubles d’occasion et les murs communs avec un logement déjà touché. C’est là que se trouve l’origine d’une infestation.' },
    { q: 'Je pars demain pour un colloque et j’ai des piqûres : que faire en urgence ?', a: 'Partez avec des affaires sorties d’un cycle à 60 °C, dans un sac neuf, et prévenez votre logeur. Laissez la valise suspecte sur place. Une photo du lit au 07 68 07 72 19 nous permet de préparer le devis pendant votre absence. Si quelqu’un peut ouvrir, la première visite se fera avant votre retour.' },
  ],
}
export default plus
