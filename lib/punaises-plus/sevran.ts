import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93071',
  signes: {
    titre: 'Sevran : reconnaître les punaises de lit dans une maison pleine de monde',
    intro: 'Plus il y a de dormeurs, plus il y a de lits à regarder. Répartissez-vous les pièces, donnez une lampe à chacun et retrouvez-vous dans la cuisine avec vos photos.',
    items: [
      'Son ventre porte des rayures à peine visibles et ses antennes bougent quand on souffle dessus. Aux **Beaudottes**, commencez par la banquette du salon si quelqu’un y passe la nuit.',
      'Jaunâtres et vives, elles se réfugient sous la moindre étiquette. Dans un lit gigogne, tirez le tiroir du bas jusqu’au bout et regardez ses roulettes.',
      'On les trouve par petits groupes, jamais au milieu d’une surface lisse. Dans un pavillon des **Trèfles**, soulevez le bord du lino posé sur l’ancien plancher de la chambre.',
      'Un semis noir au bas d’un rideau ou derrière une photo encadrée. À **Rougemont**, examinez aussi la baguette en plastique qui descend jusqu’à la prise du téléviseur.',
      'Deux enfants d’une même chambre, un seul marqué : cela arrive. Regardez le lit des deux, puis celui du parent qui vient consoler le plus petit la nuit.',
      'Le point de départ des sorties nocturnes. Dans une maison des **Sablons**, il se cache parfois dans le canapé convertible du bureau, ouvert pour un cousin et refermé trop vite.',
    ],
  },
  chiffres: {
    titre: 'Ce que Sevran a de particulier : dix chiffres pour comprendre où chercher les punaises de lit',
    intro: 'Aucun hôtel, des familles plus grandes, des maisons à étage et de plus en plus de studios. Le recensement dresse le portrait d’une ville où tout se partage, y compris les chambres. Il ne dit pas combien de lits sont touchés ; il dit comment ils sont occupés.',
    lignes: [
      { i: 'Couples avec enfants', v: '6 591, soit 36,6 % des ménages', x: 'Le profil le plus répandu ici. La visite commence par une question simple : combien de personnes ont dormi là hier ?' },
      { i: 'Enfants de moins de 15 ans', v: '12 260, soit 23,3 % des habitants', x: 'Près d’un Sevranais sur quatre. Les couchages superposés et les tiroirs-lits se comptent avec les autres.' },
      { i: 'Pièces par personne, arrivés récents', v: '1,0', x: 'Une pièce par tête chez les ménages installés depuis moins de deux ans. Le salon sert aussi la nuit, il figure sur le devis.' },
      { i: 'Logements achevés de 1971 à 1990', v: '8 181, soit 45,7 %', x: 'Presque la moitié du parc date de ces vingt ans. Plinthes collées et cloisons creuses : on y suit les bords.' },
      { i: 'Maisons', v: '6 324, soit 33,3 %', x: 'Leur nombre varie peu : 6 240 en 2012. Ce sont les habitants qui changent d’étage, et l’insecte avec eux.' },
      { i: 'Logements d’une pièce', v: '1 585, contre 573 en 2012', x: 'La plus forte évolution du tableau. Une chambre indépendante a sa porte, mais partage un mur et des tuyaux.' },
      { i: 'Ménages en place depuis dix ans ou plus', v: '9 673, soit 53,8 %', x: 'Plus d’un sur deux. Les matelas ont l’âge du bail, leurs coutures ont eu le temps de s’ouvrir.' },
      { i: 'Familles monoparentales', v: '3 291, soit 18,3 % des ménages', x: 'Un seul adulte pour préparer. Dites-le-nous : l’ordre des tâches se discute, et le lourd nous revient.' },
      { i: 'Habitants de 65 à 79 ans', v: '5 306, contre 3 704 en 2012', x: 'Grands-parents hébergeurs, mercredis compris. Leur canapé reçoit des petits-enfants venus de plusieurs adresses.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'Pas de literie professionnelle sur la commune : la famille de passage dort dans les maisons, sur ce que l’on déplie.' },
    ],
    note: 'Données Insee, recensement 2023, et parc hôtelier au 1er janvier 2026. Pour des chiffres sur les ménages français confrontés à l’insecte, rendez-vous dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Sevran : votre type de logement, notre façon d’intervenir',
    intro: 'Tour, copropriété du canal, pavillon ou chambre indépendante : avant un **traitement des punaises de lit**, la bonne question n’est pas la surface, c’est le nombre d’endroits où l’on s’endort.',
    lignes: [
      { l: 'Quatre-pièces familial à Rougemont ou Montceleux', risque: 'Lits à étages, salon converti la nuit', methode: 'Protocole **mixte** dans toutes les pièces à coucher, voisins vérifiés', preparer: 'Mettre une couleur de sac par chambre' },
      { l: 'Salon avec banquettes sur trois côtés', risque: 'Dessous des assises, dossiers, coffres', methode: '**Froid** coussin par coussin, vapeur sur la structure', preparer: 'Vider les coffres sans déplacer les matelas' },
      { l: 'Pavillon ancien aux Trèfles ou à Freinville', risque: 'Planchers couverts, escalier, grenier aménagé', methode: '**Vapeur sèche**, du grenier jusqu’à l’entrée', preparer: 'Repérer les endroits où le lino se soulève' },
      { l: 'Maison des Sablons, début des années 1980', risque: 'Bureau d’appoint, cloisons creuses, placards coulissants', methode: 'Cryogénie des couchages, contrôle des rails', preparer: 'Déposer les vêtements du bas du placard en sacs' },
      { l: 'Studio aménagé dans une maison', risque: 'Porte condamnée, plomberie commune, lit unique', methode: 'Studio et maison inspectés ensemble', preparer: 'Prévenir l’autre occupant du même toit' },
      { l: 'Copropriété près du canal, quartier Perrin', risque: 'Palier, gaine, canapé d’angle', methode: 'Lots contigus coordonnés par le syndic', preparer: 'Transmettre le contact du gestionnaire' },
    ],
    fin: 'Le studio et le T1 commencent à **290 € TTC**. Pour une maison ou un quatre-pièces, comptez les lits, prenez une photo de chacun et demandez un devis gratuit ; la page [tarifs punaises](/tarifs/punaises-de-lit) explique la méthode de calcul.',
  },
  guide: {
    titre: 'Une grande famille, un petit insecte : le guide sevranais contre les punaises de lit',
    intro: 'Tout ce qui fait la chaleur d’une maison, les cousins, les fêtes, les couvertures partagées, peut aussi transporter une punaise. Voici comment garder la chaleur et refuser l’insecte.',
    blocs: [
      {
        t: 'Le salon à banquettes : trente coussins, un seul endroit à surveiller',
        paras: [
          'Dans certaines maisons, le salon longe les murs. On y boit le thé, on y regarde le match, on y dort à six quand la famille débarque. Ces banquettes sont confortables et profondes, avec des matelas épais posés sur un coffre en bois. Pour l’insecte, tout y est : un dormeur, une couture, une planche. **La ligne à surveiller, c’est la jonction entre l’assise et le dossier**, sur toute la longueur.',
          'Une fois par mois, soulevez une section, puis la suivante. Regardez le dessous du matelas, le bord du bois, les agrafes du tissu. Un coin éclairé à chaque publicité, et le tour est fait avant la fin du film. Les housses se lavent à 60 °C si le tissu le permet ; un brocart ou un velours demandera plutôt [le froid](/services/cryogenie-punaises-de-lit), et un avis avant tout essai.',
          'Les coffres servent de réserve à couvertures. Glissez-les dans de grands sacs fermés, avec le nom de l’usage : invités, hiver, pique-nique. Si une trace apparaît, laissez les banquettes à leur place. Le technicien travaille par tronçons, ce qui permet de garder la moitié du salon utilisable. Vous n’aurez pas à remplacer un ensemble qui vaut plus qu’un canapé : dans bien des cas, il se traite.',
        ],
      },
      {
        t: 'Deux mois d’été loin de Sevran : fermer la maison, rouvrir les valises',
        paras: [
          'Juillet arrive, les valises descendent de l’armoire, une famille entière traverse la France ou la Méditerranée. À la maison, l’absence n’a pas l’effet que l’on espère. Une punaise adulte peut attendre plusieurs mois. Si vous aviez un doute en juin, il sera intact en septembre. **Traitez avant de partir** ou, si le temps manque, prévenez-nous pour caler un rendez-vous à votre retour.',
          'Sur place, les bagages s’empilent chez une grand-mère, dans une chambre où dorment aussi les cousins venus d’Espagne ou de Lyon. Choisissez un coin dégagé, posez les valises sur une table ou sur du carrelage, gardez-les fermées. Les cadeaux textiles, couvertures, coussins brodés, tapis, voyagent dans leur propre sac, noué dès l’achat.',
          'Le retour demande une vraie soirée. Tout le monde a sommeil, mais les valises ne montent pas. Alignez-les dans l’entrée ou le garage, sortez seulement les brosses à dents et les pyjamas de rechange laissés à la maison. Le lendemain, une valise à la fois, linge direct au lavage à 60 °C ([les bons cycles](/blog/traiter-vetements-punaises-de-lit)), coque inspectée, roulettes brossées. Six valises, trois jours : ce n’est pas une course. Une dernière lampe dans les poches latérales, et elles regagnent l’armoire.',
        ],
      },
      {
        t: 'Montceleux, Pont-Blanc, Rougemont : l’étage où tout le monde se connaît',
        paras: [
          'Les enfants entrent sans frapper, un plat passe d’une porte à l’autre, une poussette dort sur le palier. Cette vie commune est une force, à condition de ne pas s’en méfier le jour où un insecte apparaît. Ne fermez pas votre porte. Fermez **les sacs, les couvertures prêtées et les coussins**, et expliquez pourquoi.',
          'Choisissez une personne par étage pour parler au bailleur ; notre dossier sur les [punaises en HLM](/blog/punaises-de-lit-hlm-logement-social) l’aidera. Elle rassemble les photos, note les appartements et rappelle si rien ne bouge. Les voisins qui ne lisent pas facilement un courrier auront ainsi un visage à qui s’adresser. Quand la visite est fixée, faites passer trois informations, pas dix : le jour, l’heure, le tour de lit à dégager.',
          'Entre enfants, mettez les jeux de cabane en pause pendant quinze jours. Une tente faite de draps réunit en un après-midi la literie de trois familles. Proposez plutôt un ballon et le parc. À la fin des deux passages, reprenez vos habitudes. Et si une famille craint d’être jugée, racontez-lui ceci : l’insecte vit dans les hôtels de luxe comme dans les internats, et il ne regarde pas le nom sur la boîte aux lettres. Une cage qui se parle guérit plus vite.',
        ],
      },
      {
        t: 'Le studio dans le pavillon : indépendant sur le papier, relié par les tuyaux',
        paras: [
          'Sevran comptait 573 logements d’une pièce en 2012 et 1 585 en 2023. Une partie d’entre eux peut se trouver chez un particulier, dans un garage aménagé ou une aile de maison. L’occupant y a son entrée et sa kitchenette. Il partage néanmoins une cloison, une arrivée d’eau, parfois une porte condamnée derrière l’armoire. **Un toit, deux foyers, une seule inspection.**',
          'Côté propriétaire, prévoyez cette situation dès la mise en location. Fermez la porte inutilisée avec un vrai joint, bouchez le tour des canalisations, choisissez un lit simple sur pieds métalliques. Remettez un état des lieux avec photos de la literie. En cas de signalement, votre rôle est d’organiser la visite des deux parties, sans demander à votre locataire de payer pour savoir.',
          'Côté locataire, écrivez tôt, même si vous vous entendez bien et que vous partagez le jardin. Un message daté protège la relation mieux qu’une remarque lancée au portail. Nous voyons ensuite les deux logements le même matin, avec un compte rendu pour chacun. Si l’insecte ne se trouve que d’un côté, seul ce côté est traité, et l’autre repart avec des conseils de surveillance. C’est plus juste, et c’est plus efficace.',
        ],
      },
      {
        t: 'Chez papi et mamie : le goûter, la sieste et le lit de tout le monde',
        paras: [
          'Les 65 à 79 ans sont 5 306 à Sevran, bien plus qu’il y a dix ans. Certains gardent quatre petits-enfants le mercredi, venus de trois foyers. L’un fait la sieste dans le grand lit, l’autre sur le fauteuil, le troisième sous une couverture tricotée. Un inventaire s’impose, joyeux si possible : **à chaque enfant son plaid, à chaque plaid son crochet**. Les petits adorent, et vous savez qui a dormi dans quoi.',
          'Les cartables et les blousons restent dans l’entrée. Prévoyez un banc bas, sans coussin, et un panier par famille. Les doudous repartent le soir avec leur propriétaire ; celui qu’on oublie passe au congélateur avant de rejoindre les autres, ce qui fait toujours rire.',
          'Si l’une des familles découvre des punaises, continuez à recevoir les enfants, en changeant deux choses. Ils arrivent dans une tenue sortie du sèche-linge, et la sieste a lieu dans un lit unique, facile à inspecter. Demandez aussi à un adulte plus jeune de regarder le vôtre. Un grand-parent peut ne rien ressentir et héberger l’insecte depuis des semaines. Pour savoir lire les bras des plus petits, notre article sur les [punaises et les bébés](/blog/punaises-de-lit-bebe) donne des repères calmes.',
        ],
      },
      {
        t: 'Freinville, les Trèfles : réparer soi-même sans enfermer le problème',
        paras: [
          'Une maison ancienne occupe les week-ends. On ponce, on recouvre, on ajoute une couche de lino par-dessus la précédente. Ces réparations successives cachent des épaisseurs où l’insecte se glisse avec facilité. Avant d’ouvrir un pot d’enduit, faites donc le tour de la chambre à la lampe. **Une fissure se regarde avant de se boucher.** Si elle est ponctuée de noir, posez la spatule et prenez une photo.',
          'Certains gestes sont utiles dès maintenant. Resserrer un sommier qui grince, remplacer une plinthe fendue, enlever un papier de fond de tiroir. D’autres attendront le second passage : coller une moquette, coffrer un tuyau, poser un lambris. Dans une pièce traitée, un matériau neuf ferme la porte trop tôt et rend le contrôle impossible.',
          'Quand nous venons, montrez-nous le chantier. Dites-nous où l’ancien parquet subsiste, quelles couches le couvrent, quelle cloison est creuse. Le technicien choisit alors la bonne buse et décide s’il faut soulever un bord. Une fois l’affaire réglée, donnez-vous un programme de fermeture : joints acryliques, baguettes vissées plutôt que collées, prises bien serrées. Votre maison y gagnera en confort, et la prochaine inspection se fera en deux fois moins de temps.',
        ],
      },
      {
        t: 'Vingt ans, un premier salaire, toujours chez les parents',
        paras: [
          'Il part à six heures par le RER B, rentre tard, dort dans la chambre de son enfance avec un petit frère. Il a aussi une vie ailleurs : une copine à Paris, un stage à Lille, un week-end chez des amis. Le reste de la famille ne le sait pas toujours, et c’est normal. Quand des piqûres apparaissent, l’enquête demande un peu de tact. Posez la question en général : « **qui a dormi hors de la maison ce mois-ci ?** » Personne n’a à dire chez qui.',
          'Donnez-lui un rôle d’adulte. C’est lui qui peut porter les sacs, filmer derrière l’armoire, répondre au téléphone quand les parents travaillent. Il connaît aussi l’application de messagerie mieux que quiconque et enverra une image nette au premier essai.',
          'S’il prépare son départ, l’occasion est belle. Un jeune qui quitte une maison saine arrive dans un studio sain. Contrôlez son matelas, laissez le vieux fauteuil sur place, offrez-lui une housse intégrale plutôt qu’une bougie. Et prévenez-le : dans la chambre d’internat ou la colocation qui l’attend, il faudra regarder le lit dès le premier soir. Le traitement des punaises de lit coûte toujours moins cher quand on a pris cette habitude avant d’en avoir besoin.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Une maison sevranaise face aux punaises de lit : journal type en six pages',
    intro: 'Exemple imaginé : un pavillon, deux parents, quatre enfants, une grand-mère au rez-de-chaussée. Le traitement des punaises de lit commence au retour des vacances, avec une photo.',
    etapes: [
      { t: 'Page 1 : l’alerte', x: 'La cadette montre son épaule. Le père inspecte le lit gigogne, filme une larve sous la roulette et envoie la vidéo avant le petit déjeuner.' },
      { t: 'Page 2 : le compte des lits', x: 'Sept dormeurs, neuf couchages. Le devis gratuit liste chacun d’eux, avec la chambre de la grand-mère et le convertible du bureau.' },
      { t: 'Page 3 : la grande lessive', x: 'Une chambre par soir, des sacs de couleurs différentes, un tableau sur le réfrigérateur. Rien ne descend au garage.' },
      { t: 'Page 4 : la première visite', x: 'Tous les lits sont inspectés, trois sont traités. Neige carbonique pour les matelas, vapeur sous la barre de seuil et le long du lino.' },
      { t: 'Page 5 : la deuxième', x: 'Au bout de dix à quinze jours, le technicien reprend la liste des neuf couchages. Il s’arrête plus longtemps sur les tiroirs.' },
      { t: 'Page 6 : la garantie', x: 'Un an, écrite sur l’attestation. La famille garde une règle : aucune valise ne monte à l’étage sans avoir été vidée en bas.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise choisir pour des punaises de lit à Sevran ? Six vérifications en famille',
    intro: 'Choisir un traitement des punaises de lit à plusieurs, c’est oublier moins de questions. Lisez cette liste à voix haute et confiez un point à chacun.',
    criteres: [
      { t: 'Compte-t-elle les couchages ?', x: 'Demander seulement la surface ne suffit pas. Une société de désinsectisation attentive veut savoir combien de lits, de banquettes et de matelas sont utilisés.' },
      { t: 'Explique-t-elle simplement ?', x: 'Un grand-parent et un adolescent doivent comprendre la même consigne. Faites-la répéter si un mot vous échappe.' },
      { t: 'Annonce-t-elle son prix ?', x: 'Avant de prendre la route, et par écrit. De notre côté, dès **290 € TTC** pour un studio ou un T1, devis gratuit pour le reste.' },
      { t: 'Revient-elle ?', x: 'Les **deux passages** sont compris chez nous. Le second n’est pas une politesse, il vise les larves écloses depuis le premier.' },
      { t: 'Est-elle en règle ?', x: 'Le Certibiocide de l’exterminateur, l’assurance de la société, une adresse vérifiable. Trois documents, deux minutes.' },
      { t: 'Laisse-t-elle une trace ?', x: 'Attestation, consignes de surveillance, garantie d’un an. Accrochez le tout au tableau de la cuisine jusqu’à la fin du premier mois.' },
    ],
  },
  faq: [
    { q: 'Comment traiter un salon à banquettes infesté de punaises de lit ?', a: 'Laissez les matelas et les coussins en place, puis faites inspecter chaque section. Le froid traite les assises et les dossiers, la vapeur sèche s’occupe du bois et des coffres. Videz seulement les coffres, en mettant les couvertures dans des sacs fermés. Les housses lavables passent à 60 °C. Un tissu délicat est testé au préalable.' },
    { q: 'Nous sommes sept à la maison : faut-il traiter tous les lits ?', a: 'Tous doivent être inspectés, mais seuls les couchages et les pièces atteints sont traités. Indiquez les habitudes de chacun, y compris les siestes et les nuits passées dans un autre lit. Ces détails orientent la recherche. Le devis reprend le nombre de couchages, ce qui évite les surprises le jour de la visite.' },
    { q: 'Faut-il annuler une fête de famille à cause des punaises de lit ?', a: 'Non, pas forcément. Une réunion en journée, dans une pièce sans couchage ou au jardin, présente peu de risque. Évitez en revanche d’héberger des invités avant la fin des deux passages. Placez les manteaux sur un portant, loin des chambres, et ne prêtez ni couverture ni coussin. Prévenez simplement les proches qui comptaient dormir sur place.' },
    { q: 'Peut-on poser un nouveau sol sur une chambre qui a eu des punaises ?', a: 'Attendez la fin du second passage et quelques semaines sans aucune trace. Recouvrir trop tôt enfermerait d’éventuels œufs et rendrait le contrôle impossible. Profitez du délai pour choisir des plinthes vissées, faciles à déposer. Si l’ancien lino se soulève, signalez-le au technicien : ses bords seront inspectés et traités en priorité.' },
    { q: 'Mon petit frère dort dans ma chambre : pourquoi n’est-il pas piqué ?', a: 'Il l’est peut-être sans que sa peau réagisse. Son lit peut aussi être plus éloigné du foyer. Inspectez les deux couchages avec le même soin et cherchez des taches, des peaux ou des insectes. Ne déplacez pas l’un de vous dans une autre pièce : l’insecte vous suivrait et la recherche deviendrait plus longue.' },
    { q: 'Une société peut-elle intervenir en urgence le soir à Sevran ?', a: 'Oui, nous travaillons sept jours sur sept, en soirée et le week-end, sans supplément. Envoyez une photo et le nombre de couchages : le premier créneau disponible vous est proposé avec un devis. Dans l’intervalle, lavez les draps à 60 °C, écartez les lits des murs et n’utilisez aucun aérosol du commerce.' },
  ],
}
export default plus
