import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95539',
  signes: {
    titre: 'Saint-Brice-sous-Forêt : six traces de punaises de lit à ne pas confondre avec autre chose',
    intro: 'Une miette, une goutte d’encre, un moucheron : la chambre regorge de fausses pistes. Voici les vraies, dans l’ordre où nous les cherchons nous-mêmes en entrant dans un logement saint-bricien.',
    items: [
      'Six pattes, un corps plat et brun, 5 à 7 mm : l’adulte. Dans les résidences des **Vergers**, il se loge au plus près du dormeur, entre la tête de lit et le mur, plutôt qu’au milieu de la pièce.',
      'Les jeunes stades sont clairs, presque transparents avant leur premier repas. Tapotez une latte au-dessus d’une feuille noire : ce qui se déplace lentement mérite une photo agrandie.',
      'Un œuf mesure un millimètre et ressemble à un grain de semoule allongé. Dans une chambre à **boiseries**, éclairez la feuillure des panneaux et l’arrière des poignées de placard.',
      'Le sang digéré laisse des points sombres, qui s’imprègnent dans la toile au lieu de s’en détacher. Une miette s’envole quand on souffle ; une déjection, non.',
      'Des boutons qui démangent, en petits groupes. Ils apparaissent chez certains, jamais chez d’autres. Notez-les, mais cherchez toujours une seconde preuve dans le lit.',
      'Un amas où se côtoient peaux vides, œufs et insectes. On le découvre en décrochant un cadre ou en retournant un tiroir. Remettez l’objet en place et envoyez-nous l’image.',
    ],
  },
  chiffres: {
    titre: 'Les logements de Saint-Brice-sous-Forêt face aux punaises de lit : neuf repères de l’Insee',
    intro: 'Entre 1968 et 2023, la commune est passée de 1 718 à 6 080 logements. Vergers et grands domaines ont laissé place à des résidences, puis à des appartements plus petits. C’est cette seconde évolution qui mérite que l’on s’y arrête.',
    lignes: [
      { i: 'Deux-pièces', v: '999, soit 17,4 % des résidences principales', x: 'Ils étaient 704 en 2012. Un T2 abrite un couple, un jeune parent ou un retraité, avec un seul vrai placard.' },
      { i: 'Appartements', v: '3 503, soit 57,6 % des logements', x: 'La part monte depuis dix ans : 53,6 % en 2012. Les voisins comptent de plus en plus dans un diagnostic.' },
      { i: 'Maisons', v: '2 491, soit 41,0 %', x: 'Du pavillon de lotissement à la demeure de villégiature, avec des volumes sans commune mesure.' },
      { i: 'Bâtis de 1971 à 1990', v: '2 409, soit 42,2 %', x: 'Le temps des Vergers et de leurs voisins. Des plans répétés d’un étage à l’autre, utiles pour chercher vite.' },
      { i: 'Arrivés depuis moins de deux ans', v: '570, soit 10,0 % des ménages', x: 'Un foyer sur dix découvre encore son logement : c’est le moment d’en faire le tour, lampe en main.' },
      { i: 'Moins de 15 ans', v: '3 459, soit 23,0 % des habitants', x: 'Tapis de jeux, tentes d’intérieur, montagnes de peluches : la chambre d’enfant est la plus riche en cachettes.' },
      { i: 'De 65 à 79 ans', v: '1 614, contre 990 en 2012', x: 'Une génération qui reçoit ses petits-enfants et voyage. Deux raisons de garder un œil sur la literie.' },
      { i: 'Ancienneté moyenne en HLM', v: '14,3 ans', x: 'Assez pour que gardien et locataires se connaissent, et qu’un signalement passe par une conversation.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'Les gens de passage dorment chez des proches ou dans une chambre louée, deux couchages à contrôler.' },
    ],
    note: 'Tableaux de l’Insee : recensement 2023, séries depuis 1968, parc hôtelier 2026. Ce sont des informations sur les murs et les âges. Une commune qui compte plus de deux-pièces n’a pas « plus de punaises » pour autant ; elle demande seulement une autre manière d’inspecter.',
  },
  logements: {
    titre: 'Punaises de lit à Saint-Brice-sous-Forêt : quel plan d’action selon votre logement ?',
    intro: 'De la rue de Paris à la Plante aux Flamands, voici ce que nous regardons en premier, et ce que vous pouvez avancer. Chaque ligne suppose une inspection préalable, car deux logements voisins peuvent cacher l’insecte à des endroits très différents.',
    lignes: [
      { l: 'Appartement dans une résidence des Vergers', risque: 'Huisseries, plinthes, chambre au-dessus de la vôtre', methode: 'Protocole **mixte**, contrôle vertical avec le syndic ou le bailleur', preparer: 'Noter l’étage et la position de chaque chambre touchée' },
      { l: 'Logement dans une grande propriété divisée', risque: 'Boiseries, cheminée, cloison ajoutée', methode: '**Vapeur sèche** au fil des panneaux, froid sur les étoffes', preparer: 'Décrocher les tentures dans la pièce, les y laisser' },
      { l: 'Pavillon du Clos du Château', risque: 'Étage, escalier de bois, chambre d’amis', methode: 'Visite complète, traitement des chambres atteintes', preparer: 'Dégager les marches et le palier' },
      { l: 'Maison des Rougemonts', risque: 'Chambres d’enfants, tente de jeu, canapé d’angle', methode: '**Neige carbonique** sur lits et tissus, vapeur au sol', preparer: 'Replier la tente dans la chambre, regrouper les peluches' },
      { l: 'Deux-pièces d’une résidence récente', risque: 'Dressing, lit coffre, valise au-dessus de l’armoire', methode: 'Froid sur la chambre et le séjour, plinthes au cas par cas', preparer: 'Descendre la valise et l’ouvrir sur le carrelage' },
      { l: 'Studio ou chambre louée à des voyageurs', risque: 'Matelas, tête de lit, tringle, poignée de bagage', methode: 'Pièce entière traitée, puis revue au second passage', preparer: 'Fermer les réservations, garder le linge dans la pièce' },
    ],
    fin: 'Un seul tarif est affiché d’avance, celui du studio ou du T1, **à partir de 290 € TTC** pour les deux passages. Tout le reste se chiffre gratuitement après vos photos. Nos [prix pour les punaises de lit](/tarifs/punaises-de-lit) expliquent pourquoi deux logements de même surface peuvent recevoir deux devis différents.',
  },
  guide: {
    titre: 'Saint-Brice-sous-Forêt sans punaises de lit : sept conseils tirés de la vraie vie',
    intro: 'Une naissance, un mariage à l’autre bout du pays, une tente au milieu de la chambre : les occasions d’introduire l’insecte sont rarement spectaculaires. Les parades non plus.',
    blocs: [
      {
        t: 'Une demeure devenue dix appartements : lire entre les cloisons',
        paras: [
          'Au XIXe siècle, Saint-Brice comptait vingt-sept belles propriétés de villégiature, et l’une d’elles, près de la mairie, a été transformée en appartements. Habiter ce genre de bâtiment, c’est vivre dans un morceau de pièce. Une ancienne chambre de maître a pu devenir un salon et une cuisine ; la cloison ajoutée s’arrête parfois sur une moulure ou un parquet qui, lui, continue chez le voisin.',
          'Regardez votre plafond et votre sol avant de regarder votre lit. Une corniche coupée net, une lame de plancher qui file sous la paroi, une cheminée adossée à une autre : voilà des lignes de continuité à signaler. L’insecte n’y voit pas une frontière. Prenez en photo chacun de ces raccords, avec un objet pour indiquer la hauteur. Le technicien examinera ces jonctions et proposera, avec le syndic, le contrôle du logement situé juste derrière.',
          'Côté méthode, les boiseries demandent de la délicatesse. La vapeur sèche suit les joints sans détremper le bois, et le froid s’occupe des tissus. Signalez une peinture ancienne qui s’écaille, un papier peint fragile, un meuble de valeur. Une photo de chaque mur, prise avant la visite, nous aide à prévoir. Le charme des vieilles pièces se conserve, à condition de ne rien y pulvériser au hasard.',
        ],
      },
      {
        t: 'Un bébé dans trois mois, un deux-pièces et un doute',
        paras: [
          'Le berceau est commandé, la commode est donnée par une cousine, et un point noir vient d’apparaître sur le matelas des parents. Respirez. Il reste du temps pour agir proprement, et c’est maintenant qu’il faut le faire. Prévenez-nous de la grossesse dès le premier message : la méthode sera choisie en conséquence, sans insecticide près du futur lit, avec le froid et la vapeur.',
          'Gardez le coin du bébé vide jusqu’au second passage. Le berceau reste dans son emballage, chez un proche ou dans l’entrée. Les bodies prêtés, les couvertures et les tours de lit passent à 60 °C, puis attendent dans une boîte fermée. La commode de la cousine se contrôle tiroir par tiroir, sur le palier. Une nouvelle pièce s’installe bien mieux dans une chambre dont on est sûr.',
          'Après la naissance, le rythme change et l’on oublie de regarder. Accrochez l’inspection à un geste quotidien, par exemple le changement des draps du berceau. Une lampe le long du matelas, un coup d’œil aux pieds, c’est fait. En cas de rougeurs, le médecin examine l’enfant et vous examinez le lit. Nos repères pour les tout-petits se trouvent dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Tipi, cabane et mille peluches : la chambre d’enfant côté tissu',
        paras: [
          'Avec 3 459 habitants de moins de 15 ans, Saint-Brice doit compter un bon lot de tentes de jeu. Rideaux, coussins, guirlande et tapis moelleux composent un petit palais, planté à un mètre du lit. Pour un enfant, c’est la mer ou la jungle. Pour un insecte qui cherche des plis sombres près d’un dormeur, c’est une adresse de choix, et celle que les parents inspectent en dernier.',
          'Videz la cabane une fois par mois sur un drap clair. Les coussins déhoussables passent à 60 °C. Le tapis se retourne, la toile se regarde le long des ourlets et dans les manchons où glissent les tubes. Quant aux peluches, gardez-en trois sur le lit et rangez les autres dans un sac transparent ; chacune peut faire un séjour de 72 heures au moins à −20 °C.',
          'Si la chambre est infestée, ne démontez pas la cabane pour l’abriter dans le salon. Repliez la toile sur place, attachez-la, et laissez le technicien décider. L’enfant peut participer en tenant le registre des peluches parties « au pôle Nord ». Il saura ainsi laquelle revient, et à quelle date. La cabane, remontée un peu plus loin du lit, retrouve ses occupants sans que personne ait eu à la jeter. Pour savoir où l’insecte se glisse dans une pièce, consultez aussi [les cachettes des punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Le sac de quarante-huit heures : mariage, stage, visite éclair',
        paras: [
          'On surveille la grande valise des vacances et l’on oublie le sac du week-end. Il a pourtant passé deux nuits au pied d’un lit inconnu. Au retour, il glisse sous le bureau avec la chemise de cérémonie encore dedans. Trois semaines plus tard, quand les boutons arrivent, personne ne pense à lui. C’est ce petit bagage, vite posé et jamais vidé, qui mérite un traitement de faveur.',
          'Réservez-lui un crochet dans la salle de bains. À peine rentré, videz-le entièrement, y compris la pochette des chaussures et la trousse. Ce qui se lave passe à 60 °C. Le costume ou la robe, trop fragiles, s’inspectent à la lampe le long des ourlets et des doublures, puis patientent dans une housse fermée avant le pressing. Prévenez le professionnel si vous avez trouvé quelque chose. Le sac vide est regardé à son tour, fermetures comprises, avant de retourner au placard.',
          'Sur place, l’endroit où l’on pose le sac compte autant que l’hébergement. Une chaise en bois ou le bord de la baignoire valent mieux que la moquette et le dessus-de-lit. Avant de vous coucher, soulevez un coin du matelas. Si vous voyez des traces, prenez une photo, changez de chambre et inspectez vos affaires avant de reprendre la route, plutôt qu’en arrivant à la maison.',
        ],
      },
      {
        t: 'Louer une chambre à des voyageurs quand la ville n’a pas d’hôtel',
        paras: [
          'Aucun hôtel n’est recensé à Saint-Brice au 1er janvier 2026. Une chambre libre, à côté d’une gare de la ligne H, peut donc intéresser des visiteurs. Louer, même quelques nuits par mois, vous fait entrer dans une autre catégorie de risque : des inconnus, des bagages et un lit qui change d’occupant. L’Anses mentionne la location et les voyages parmi les facteurs favorables à l’insecte.',
          'Équipez la pièce pour qu’elle se contrôle vite. Lit sur pieds, sommier visible, draps blancs unis, porte-bagages en métal, tête de lit décrochable. Entre deux séjours, prenez cinq minutes avec une lampe et cochez une fiche datée. Séparez le linge des voyageurs de celui de la famille, dans un sac puis dans la machine. Votre propre chambre doit rester en dehors du circuit. Gardez enfin un jeu de draps d’avance, pour ne jamais refaire un lit dans l’urgence avec un linge mal contrôlé.',
          'Un client vous signale des piqûres ? Remerciez-le, demandez des photos et suspendez l’annonce. Ne relouez pas tant que la chambre n’a pas été vue. Nous pouvons traiter par le froid, sans résidu sur la literie, et remettre une attestation datée après les deux passages. Le détail des bonnes pratiques est réuni dans notre article [location de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).',
        ],
      },
      {
        t: 'Et si ce n’était pas elle ? Procéder par élimination',
        paras: [
          'Tous les boutons ne viennent pas d’un lit. Avant de vider trois armoires, posez-vous des questions simples. Où êtes-vous piqué, et à quel moment de la journée ? Un animal vit-il à la maison ? Les marques apparaissent-elles aussi au jardin ? Un insecte vu dans la cuisine à midi n’oriente pas vers les mêmes suspects qu’une bête aplatie sous une latte de sommier.',
          'La peau seule ne permet pas de trancher. Des puces, des moustiques ou un problème dermatologique peuvent provoquer des démangeaisons, et c’est au médecin de se prononcer sur les lésions. De votre côté, cherchez du concret : tache noire incrustée, mue, œuf, insecte. Nos comparatifs vous guideront, qu’il s’agisse des [piqûres de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) ou de la [gale](/blog/gale-ou-punaises-de-lit-difference).',
          'Aucun indice après une recherche soigneuse ? Installez un drap clair et recommencez trois jours plus tard, puis une semaine plus tard. Si le doute vous pèse, une détection canine peut être demandée sur devis. Nous préférons vous dire qu’il n’y a rien à traiter plutôt que d’intervenir à l’aveugle. Un **traitement des punaises de lit** ne se justifie que si l’insecte est bien là.',
        ],
      },
      {
        t: 'Froid, vapeur ou insecticide : comprendre le choix fait chez vous',
        paras: [
          'Trois outils, trois tempéraments. La neige carbonique, à environ −78 °C, convient à ce qui craint l’eau et la chaleur : matelas, coussins, rideaux, objets d’enfants. La vapeur sèche pénètre les fentes du bois, les plinthes et les cadres de lit. L’insecticide professionnel, appliqué par un technicien Certibiocide, se réserve aux infestations installées, dans des zones précises et loin des surfaces où l’on dort.',
          'Le protocole mixte combine ces approches quand un logement l’exige. Un appartement des Vergers avec un voisin touché n’appelle pas la même réponse qu’un pavillon où une seule chambre est concernée. Ce qui guide la décision, c’est l’ancienneté du problème, la nature des meubles et les personnes présentes. Posez la question sur place : vous devez pouvoir répéter l’explication à votre conjoint sans hésiter.',
          'Quelle que soit la méthode, les deux passages restent nécessaires, car les œufs ne s’ouvrent pas tous en même temps. Comptez 7 à 15 jours d’incubation. Pour ceux qui veulent éviter tout produit, l’article [traiter sans insecticide](/blog/punaises-de-lit-sans-insecticide) indique ce qui est réaliste. Méfiez-vous simplement des promesses d’une solution unique qui conviendrait à toutes les chambres.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Saint-Brice-sous-Forêt : les six rendez-vous d’un traitement en résidence',
    intro: 'Exemple type : un deux-pièces au premier étage d’une résidence, une locataire enceinte de six mois et son compagnon, de retour d’un mariage en province.',
    etapes: [
      { t: 'Rendez-vous n° 1 : la photo', x: 'Un soir de semaine, une mue sur la couture du matelas. L’image part au 07 68 07 72 19, avec un mot sur la grossesse.' },
      { t: 'Rendez-vous n° 2 : le devis', x: 'Nous proposons un traitement par le froid et la vapeur, chiffré gratuitement. Le document est adressé à la propriétaire, que le couple a prévenue par écrit.' },
      { t: 'Rendez-vous n° 3 : le tri', x: 'Les vêtements de bébé, déjà lavés, restent en boîte. Le reste de la literie passe à 60 °C. Le compagnon s’occupe des sacs et des meubles légers. La liste de préparation, reçue avec le devis, est cochée sur la porte de la chambre.' },
      { t: 'Rendez-vous n° 4 : la visite', x: 'Le technicien inspecte la chambre, le séjour et le fameux sac du week-end, puis traite les zones actives. Il montre au couple les coutures et la plinthe où il a trouvé des traces. L’appartement du dessus est contrôlé avec l’accord de son occupant.' },
      { t: 'Rendez-vous n° 5 : le retour', x: 'Dix à quinze jours plus tard, seconde visite comprise dans le devis. Aucune larve n’est trouvée dans le séjour, la chambre est traitée une nouvelle fois.' },
      { t: 'Rendez-vous n° 6 : le berceau', x: 'Quelques semaines sans trace, et le petit lit prend sa place. La garantie couvre l’année ; l’attestation part chez la propriétaire.' },
    ],
  },
  choisir: {
    titre: 'Entreprise de traitement des punaises de lit à Saint-Brice-sous-Forêt : six questions, six bonnes réponses',
    intro: 'Voici ce que l’on devrait vous répondre au téléphone, presque mot pour mot. Si la conversation s’en éloigne trop, raccrochez et réfléchissez. Un traitement des punaises de lit engage votre chambre pendant plusieurs semaines : une nuit de réflexion ne change rien, un mauvais choix, si.',
    criteres: [
      { t: '« Voici le total, par écrit »', x: 'Le devis est gratuit et connu avant la visite. Il comprend les deux passages, sans ligne ajoutée une fois chez vous.' },
      { t: '« Je vais d’abord regarder »', x: 'Un exterminateur ne sort pas son matériel avant d’avoir inspecté la literie, les plinthes et les sièges de votre logement.' },
      { t: '« Voici mon certificat »', x: 'Le Certibiocide autorise l’usage professionnel de l’insecticide. Le technicien le présente comme on présente une carte de visite.' },
      { t: '« Dites-moi qui vit ici »', x: 'Femme enceinte, nourrisson, personne asthmatique, animal : une société de désinsectisation doit poser la question avant de choisir sa méthode.' },
      { t: '« Je reviendrai à telle date »', x: 'Entre 10 et 15 jours après le premier passage. Le rendez-vous se fixe tout de suite, même s’il faut l’ajuster ensuite.' },
      { t: '« Vous garderez une trace »', x: 'Attestation datée, garantie d’un an sur les pièces traitées. En cas d’urgence plus tard, le dossier de votre logement existe déjà.' },
    ],
  },
  faq: [
    { q: 'Je suis enceinte : puis-je rester chez moi pendant le traitement ?', a: 'Signalez votre grossesse dès la demande de devis : nous privilégions alors le froid et la vapeur, sans insecticide. Le technicien vous indiquera sur place quelles pièces libérer pendant son travail et quand y revenir. Ne portez pas les meubles ni les sacs lourds. Pour toute question médicale, votre médecin ou votre sage-femme reste votre référence.' },
    { q: 'Le costume rapporté d’un mariage doit-il aller au pressing ?', a: 'Oui si son étiquette le demande, après une inspection des doublures et des ourlets à la lampe. Transportez-le dans une housse fermée et prévenez le pressing si vous avez vu un insecte ou une tache. Le sac de voyage, lui, se vide dans la salle de bains et se contrôle à part, poches comprises.' },
    { q: 'Une tente de jeu infestée est-elle bonne à jeter ?', a: 'Pas nécessairement. La toile se lave à 60 °C si l’étiquette l’autorise, ou passe au congélateur, à −20 °C pendant 72 heures au moins, si elle tient dans un sac. Les tubes s’essuient et s’inspectent aux extrémités. Laissez-la dans la chambre jusqu’à l’avis du technicien, sans la remonter dans une autre pièce.' },
    { q: 'Puis-je relouer ma chambre dès le lendemain du premier passage ?', a: 'Non, attendez au moins la fin des deux passages, espacés de 10 à 15 jours, et une période sans nouvelle trace. Des larves peuvent encore éclore entre les visites. Bloquez les réservations, informez le dernier voyageur et gardez l’attestation. Un traitement des punaises de lit interrompu à mi-parcours ne protège personne. Vous éviterez un litige et, surtout, une nouvelle dispersion dans la maison.' },
    { q: 'Les vergers d’autrefois expliquent-ils la présence de punaises à Saint-Brice ?', a: 'Non, la punaise de lit n’a aucun lien avec les arbres fruitiers. Elle vit auprès des dormeurs et voyage avec leurs affaires. D’autres punaises vivent sur les plantes et peuvent entrer dans une maison en se trompant de porte. En cas d’hésitation, comparez la forme et le lieu de découverte, puis envoyez-nous une photo.' },
    { q: 'Mon médecin a écarté les punaises de lit, que faire si je doute encore ?', a: 'Regardez le lit : c’est lui qui apporte la preuve, pas la peau. Inspectez les coutures, les lattes et la tête de lit, puis installez un drap clair pendant une ou deux semaines. Si une trace apparaît, photographiez-la pour nous et pour lui. Sans aucun indice, un traitement n’a pas lieu d’être.' },
  ],
}
export default plus
