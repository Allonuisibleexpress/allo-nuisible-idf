import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95563',
  signes: {
    titre: 'Les punaises de lit à Saint-Leu-la-Forêt : apprendre à lire les six traces',
    intro: 'Une maison de village, un pavillon d’avant-guerre et un appartement tout récent n’offrent pas les mêmes recoins. Les traces, elles, restent identiques. Prenez votre temps, ouvrez les volets, et avancez du lit vers les murs.',
    items: [
      'L’insecte adulte, brun, ovale, 5 à 7 mm, se laisse surprendre la nuit. Allumez d’un coup vers la couture du matelas : dans les chambres hautes du **vieux bourg**, il file vers la moulure la plus proche.',
      'Les larves passent par cinq stades et changent de peau à chacun. Ces mues, sèches et translucides, se ramassent au pinceau dans la rainure d’un sommier à lattes.',
      'Des œufs d’un millimètre, blancs, posés dans les creux. Une chaise cannée servant de chevet en cache plus facilement qu’une table lisse : retournez-la.',
      'Les taches noires s’alignent le long du passepoil ou autour d’une tête de clou. Sur un papier peint ancien, vérifiez la lisière décollée, à la hauteur de l’oreiller.',
      'Des piqûres groupées sur une zone nue du corps. Elles donnent une date de départ : reportez-la sur un agenda, puis regardez ce qui est entré dans la maison à cette période.',
      'Un foyer installé : tout se superpose en quelques centimètres, derrière une plinthe ou sous un sommier. Laissez la pièce comme elle est et montrez-nous l’endroit en photo.',
    ],
  },
  chiffres: {
    titre: 'Saint-Leu-la-Forêt, une ville de propriétaires : ce que cela change face aux punaises de lit',
    intro: 'Maisons de village, pavillons d’avant-guerre, résidences : le parc a de l’âge et du relief, et les appartements y gagnent du terrain à grands pas. Les tableaux de l’Insee décrivent les deux mouvements à la fois.',
    lignes: [
      { i: 'Propriétaires occupants', v: '4 868, soit 71,4 % des ménages', x: 'Ils tranchent seuls, sans courrier à un bailleur. L’avantage se perd si l’on remet la décision au mois suivant.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,7 ans', x: 'Bien moins que les 18,8 ans des propriétaires : la literie change plus vite de murs dans le parc loué.' },
      { i: 'Bâtis de 1919 à 1945', v: '912, soit 13,5 %', x: 'Le pavillon d’entre-deux-guerres, avec ses parquets cloués et ses cheminées de chambre, est une signature locale.' },
      { i: 'Bâtis avant 1919', v: '586, soit 8,7 %', x: 'Des planchers, des boiseries et des escaliers dont chaque joint demande un coup de lampe.' },
      { i: 'Appartements', v: '3 221, soit 43,6 % des logements', x: 'Contre 2 591 en 2017. Une cage d’escalier relie désormais des foyers qui vivaient chacun dans leur jardin.' },
      { i: 'Logements vacants', v: '519, contre 318 en 2017', x: 'Un bien fermé se contrôle avant relocation : l’insecte adulte supporte plusieurs mois sans dormeur.' },
      { i: 'Personnes vivant seules', v: '2 285, soit 33,2 % des ménages', x: 'Un foyer sur trois. L’avis d’un tiers y manque au moment de juger une tache.' },
      { i: 'Couples sans enfant', v: '1 694, soit 24,6 % des ménages', x: 'Ils ont du temps pour voyager hors saison, donc davantage de retours de valises à organiser.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'Les parents de passage dorment dans la chambre d’amis, qui devient la première pièce à surveiller.' },
    ],
    note: 'Lecture des sources : recensement 2023 de l’Insee, comparé à 2017 lorsque c’est indiqué ; hôtels recensés au 1er janvier 2026. Ces données décrivent l’habitat. Elles n’indiquent ni le nombre d’appels ni celui des logements infestés dans la commune.',
  },
  logements: {
    titre: 'Punaises de lit à Saint-Leu-la-Forêt : quelle intervention pour quel type de maison ?',
    intro: 'La pente dicte le décor : maisons de ville en bas, pavillons sur le coteau, forêt au bout. Voici nos repères pour six situations. Ils servent à préparer la visite, pas à remplacer l’inspection : seule la lampe du technicien dira quelle pièce est réellement touchée.',
    lignes: [
      { l: 'Maison ancienne du centre', risque: 'Parquet cloué, plinthes hautes, trumeau de cheminée', methode: '**Vapeur sèche** dans les joints, froid sur la literie', preparer: 'Décrocher les miroirs posés près du lit' },
      { l: 'Pavillon de l’entre-deux-guerres', risque: 'Escalier de bois, chambre en soupente, armoire à glace', methode: 'Vapeur sur les bois, **neige carbonique** sur les matelas', preparer: 'Ouvrir l’armoire et en sortir le bas, dans la chambre' },
      { l: 'Maison de la Châtaigneraie', risque: 'Chambre d’amis, sous-sol aménagé, convertible', methode: 'Inspection de chaque couchage, traitement limité aux pièces touchées', preparer: 'Lister les visiteurs reçus depuis trois mois' },
      { l: 'Appartement près de la gare', risque: 'Tête de lit, plinthe du palier, gaine', methode: 'Protocole **mixte** et contrôle des mitoyens', preparer: 'Joindre le syndic, demander l’accès aux étages' },
      { l: 'Logement vide avant relocation', risque: 'Placards, prises, fentes de sol', methode: 'Recherche complète, détection canine possible sur devis', preparer: 'Rétablir l’électricité, laisser les pièces vides' },
      { l: 'Studio loué meublé', risque: 'Clic-clac, tringle, étagère au-dessus du lit', methode: '**Cryogénie** du couchage, vapeur au pied des murs', preparer: 'Convenir avec le locataire du tri du linge' },
    ],
    fin: 'Deux passages sont compris dans tous les cas. Le studio et le T1 commencent à **290 € TTC** ; pour une maison, le devis gratuit s’appuie sur vos photos. Tout est expliqué dans nos [tarifs contre les punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'De la sente au grenier : le guide de Saint-Leu-la-Forêt contre les punaises de lit',
    intro: 'Maisons que l’on rénove, dépendances que l’on loue, valises que l’on fait en dehors des vacances scolaires : ce guide part de la vie d’ici.',
    blocs: [
      {
        t: 'Rénover une maison ancienne : traiter avant de poncer',
        paras: [
          'Le parquet mérite un coup de neuf, la chambre du haut doit devenir un bureau, l’artisan est réservé. Puis quelqu’un remarque des points noirs le long d’une plinthe. L’ordre des travaux change alors du tout au tout. Déposer des lames infestées, c’est promener l’insecte dans l’escalier avec les gravats, puis dans l’atelier ou la voiture de celui qui les emporte. Le nettoyage du soir ne rattrape rien : une poussière de plâtre se balaie, une larve se cache.',
          'Stoppez la dépose dans cette pièce et poursuivez ailleurs, porte fermée. Le **traitement des punaises de lit** se fait sur un plancher encore en place : la vapeur sèche entre dans les joints, sans gorger d’eau un bois ancien, tandis que le froid s’occupe des textiles. Comptez deux passages espacés de 10 à 15 jours. Prévenez votre artisan de ce délai, il préférera décaler que découvrir le problème sous sa ponceuse.',
          'Une fois le calme revenu, profitez du chantier pour réduire les cachettes. Un joint repris entre plinthe et mur, un papier peint recollé, une prise bien fixée derrière la tête de lit : ces finitions que l’on néglige rendent la chambre bien plus facile à surveiller. Gardez quelques photos avant et après. Elles vous serviront de référence si un doute revient l’hiver suivant.',
        ],
      },
      {
        t: 'Louer une dépendance ou un deux-pièces : le bailleur averti',
        paras: [
          'Parmi les propriétaires de la commune, certains louent aussi un studio au fond du jardin ou un appartement près de la gare. Ils doivent alors remettre un logement exempt de nuisibles : c’est l’article 6 de la loi du 6 juillet 1989. Mieux vaut le savoir avant de publier l’annonce qu’après la première nuit du locataire. Entre deux occupants, le bien est vide, et l’examen prend deux fois moins de temps.',
          'Faites ce contrôle avant de repeindre, car une couche neuve efface les taches sans supprimer ce qui les a faites. Regardez le sommier du meublé, les fentes du sol, l’intérieur des placards, la tringle à rideaux. Si le doute subsiste dans une pièce sans dormeur, la détection canine peut aider ; elle se demande sur devis. Datez l’inspection et rangez les photos avec l’état des lieux. Un sommier à lattes simple, facile à retourner, rendra les contrôles suivants bien plus rapides qu’un coffre capitonné.',
          'Un locataire vous écrit qu’il est piqué ? Répondez dans la journée, même brièvement, et demandez-lui des images du matelas. Nous établissons le devis à votre nom et convenons avec lui d’un créneau, soir et week-end compris, sans majoration. L’attestation revient aux deux parties. Pour les cas qui se discutent, consultez [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Partir en novembre, en mars, en juin : la routine des voyageurs réguliers',
        paras: [
          'Près d’un ménage saint-loupien sur quatre est un couple sans enfant. Certains partent quatre ou cinq fois par an, et la valise n’a plus le temps de remonter au grenier. Elle reste dans la chambre, ouverte à moitié. C’est là que tout se joue. Un bagage qui voyage régulièrement mérite une place attitrée hors de la pièce où l’on dort, suspendu ou posé sur un support dur.',
          'À l’arrivée dans un hébergement, regardez avant de déballer : un angle de matelas, l’arrière de la tête de lit, le tissu du porte-bagages. Gardez vos vêtements dans la valise fermée plutôt que dans la commode. Au retour, le linge passe à 60 °C, même celui qui n’a pas servi, puisqu’il a partagé le même espace. Un tissu délicat patiente au congélateur, à −20 °C, 72 heures au moins.',
          'Si l’on vous confie un bagage à rapporter pour quelqu’un, appliquez-lui la même règle. Tenez une petite liste des séjours avec les dates et les adresses. Le jour où une piqûre apparaît, vous saurez quel hôtel ou quel gîte prévenir, et nous aurons un point de départ. Le propriétaire du lieu vous remerciera peut-être moins vivement que son prochain client. Pour les réservations entre particuliers, l’article [location de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) donne d’autres repères.',
        ],
      },
      {
        t: 'Le bureau dans la chambre d’amis : une pièce, deux vies',
        paras: [
          'Depuis que l’on travaille aussi à la maison, la chambre d’amis a changé de métier. La journée, un ordinateur et une chaise ; deux week-ends par trimestre, un lit déplié pour la belle-famille. Cette double vie crée une situation trompeuse. On passe huit heures par jour à un mètre du sommier sans jamais le regarder, et l’on conclut que la pièce est saine puisque l’on s’y sent bien.',
          'Or l’insecte sort la nuit, quand quelqu’un dort. Votre présence diurne devant l’écran ne prouve donc rien. Fixez-vous un signal simple : après chaque invité, l’angle du matelas est soulevé avant que l’ordinateur ne reprenne sa place. Vérifiez au passage le pied du fauteuil, la housse du convertible et le sac de voyage que le visiteur a oublié de vider. L’exercice tient dans la durée d’un café, à condition de le faire tout de suite et non « quand il y aura un moment ».',
          'En cas de découverte, gardez vos dossiers dans la pièce. Les documents se feuillettent, l’appareil se dépoussière et s’inspecte autour des grilles, sans liquide ni vapeur. Signalez au technicien le matériel qui ne supporte ni chaleur ni humidité : il choisira le froid ou protégera la zone. Vous pourrez travailler deux jours dans la cuisine, à condition d’y emporter un ordinateur contrôlé et rien d’autre.',
        ],
      },
      {
        t: 'Acheter un lit neuf : pourquoi il faut attendre la seconde visite',
        paras: [
          'Quand on découvre une punaise, l’envie de tout remplacer est immédiate. Commander un matelas le soir même soulage, mais le nouveau couchage arrive dans une chambre encore occupée. Les insectes des plinthes et du sommier s’y installent, et la dépense n’a rien réglé. Traiter d’abord, acheter ensuite : cet ordre protège votre budget autant que votre sommeil.',
          'Attendez donc la fin des deux passages, puis quelques semaines sans nouvelle trace. Il est d’ailleurs possible que l’achat devienne inutile, car matelas et sommier se traitent par le froid. Un modèle très abîmé, déchiré ou vieux de quinze ans peut partir, mais emballé dans la chambre et fermé soigneusement avant de descendre l’escalier. Demandez l’avis du technicien au premier rendez-vous, avant de signer un bon de commande ou de réserver une livraison.',
          'Si vous changez de lit, choisissez une structure lisible : des pieds dégagés, des lattes apparentes, peu de capitonnage. Une housse intégrale, posée sur un matelas sain, transforme chaque lessive en inspection rapide, puisque toute tache s’y voit sur fond clair. Laissez enfin un espace entre la tête de lit et le mur. L’article sur la [housse anti-punaises](/blog/housse-anti-punaises-de-lit) précise ce qu’elle apporte, et ce qu’elle ne remplace pas. Ce que l’on voit bien se surveille bien.',
        ],
      },
      {
        t: 'Laine, lin, velours : trier les textiles d’une maison pleine',
        paras: [
          'Avec 4,6 pièces en moyenne chez ceux qui habitent là depuis dix ans ou plus, les armoires de Saint-Leu ne manquent pas de contenu. Draps brodés, plaids, rideaux doublés, tapis roulés. Oubliez le tri par propriétaire et raisonnez par résistance à la chaleur. Un premier tas supporte 60 °C : coton, linge de lit, serviettes. Il se règle en une journée de machine.',
          'Le deuxième tas craint l’eau chaude. Lainages, petites pièces fragiles, peluches : direction le congélateur, réglé à −20 °C, pendant au moins 72 heures, par petits sacs que le froid traverse mieux qu’un gros ballot. Le troisième tas rassemble ce qui est trop volumineux, comme un tapis ou des doubles rideaux. Il attend l’intervention, déplié autant que possible, dans la pièce d’origine. Le linge brodé d’une grand-mère entre dans l’un de ces trois tas comme le reste : seule son étiquette, ou votre prudence, décide.',
          'N’étendez pas le tri aux pièces où rien n’a été vu, sauf si nous vous le demandons. Des sacs propres, bien fermés, portent une étiquette avec la date du lavage ; les autres restent dans la chambre concernée. En fin de traitement, rouvrez-les progressivement, une étagère à la fois. L’ensemble des consignes de préparation tient dans [cette liste](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
      {
        t: 'Garde d’enfants, aide à domicile, amis de passage : qui prévenir, et comment',
        paras: [
          'Une maison n’est jamais tout à fait fermée. Une nourrice vient trois soirs, une aide passe le mardi, un voisin de la sente dépose les clés. Faut-il leur parler de l’infestation ? Ceux qui dorment chez vous ou manipulent la literie, oui, sans attendre. Ils pourront se protéger et inspecter leur propre lit. Celui qui boit un café debout dans la cuisine peut patienter.',
          'Dites-le comme on annonce une fuite d’eau : un fait, une date de réparation, une consigne. « Un technicien passe vendredi, d’ici là laissez votre manteau dans l’entrée et votre sac sur le plan de travail. » La personne retient ce qu’elle doit faire et ne se sent pas mise en danger. Rappelez que, selon l’Anses, cet insecte ne transmet pas de maladie connue. Si la personne veut vérifier son propre lit, donnez-lui notre page [comment savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
          'Pour l’aide à domicile, simplifiez la tâche le temps du traitement. Elle ne transporte plus de linge d’une chambre à l’autre, ne secoue pas les couettes par la fenêtre et signale ce qu’elle voit. Son regard est précieux : elle remarque la tache qui n’était pas là la semaine d’avant. Après le second passage, dites aux mêmes personnes que les habitudes d’avant peuvent revenir, une pièce à la fois.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Saint-Leu-la-Forêt : comment se déroule un traitement des punaises de lit dans un pavillon ancien',
    intro: 'Exemple type : un couple proche de la retraite, un pavillon de l’entre-deux-guerres, cinq pièces, un parquet d’origine et un retour de voyage qui tourne mal.',
    etapes: [
      { t: 'Dix jours après le retour', x: 'Madame est piquée, Monsieur non. Une photo du passepoil part au 07 68 07 72 19 par WhatsApp. Nous y voyons des déjections caractéristiques. Nous demandons aussi où les valises ont été posées, et lesquelles ont été vidées.' },
      { t: 'L’accord', x: 'Nous proposons un devis écrit pour la chambre et le bureau attenant. Le total est fixé avant le déplacement ; le couple répond le lendemain.' },
      { t: 'L’avant-veille', x: 'Les valises, restées ouvertes, sont inspectées et refermées. Draps et chemises passent à 60 °C. Le parquet est dégagé, les tapis restent roulés dans la pièce. Monsieur, qui n’a aucun bouton, garde lui aussi sa place dans le lit.' },
      { t: 'La vapeur et le froid', x: 'Le technicien examine toute la maison, puis suit les joints du parquet à la vapeur et passe la literie à la neige carbonique.' },
      { t: 'Le retour prévu', x: 'Entre le dixième et le quinzième jour, seconde visite comprise dans le prix. Les larves nées entre-temps sont recherchées au même endroit et dans les chambres voisines.' },
      { t: 'L’an qui suit', x: 'La garantie d’un an commence. Le couple repart en voyage au printemps, avec une nouvelle habitude : la valise se vide désormais dans la salle de bains.' },
    ],
  },
  choisir: {
    titre: 'Comment choisir un professionnel contre les punaises de lit à Saint-Leu-la-Forêt ?',
    intro: 'Un parquet centenaire et une armoire de famille ne se confient pas à n’importe qui. Voici six vérifications à faire avant de fixer la date d’un traitement des punaises de lit.',
    criteres: [
      { t: 'Il s’intéresse à vos matériaux', x: 'Bois ciré, papier peint ancien, velours : la question doit venir de lui. La méthode dépend de ce que le support accepte. Montrez-lui les photos du sol et des murs en même temps que celle du matelas.' },
      { t: 'Il écrit son prix', x: 'Un devis gratuit, daté, avec le détail des pièces. Le nombre de passages y figure en toutes lettres. Aucun complément ne devrait apparaître une fois le matériel déballé.' },
      { t: 'Il connaît la seconde visite', x: 'Demandez-lui pourquoi elle est nécessaire. S’il parle de l’éclosion des œufs en 7 à 15 jours, vous êtes en de bonnes mains.' },
      { t: 'Il possède le Certibiocide', x: 'Indispensable dès qu’un insecticide professionnel est envisagé. Tout exterminateur en règle peut en produire une copie. Demandez-la avec le devis, par message, pour la garder dans le même dossier.' },
      { t: 'Il sait venir sans se faire remarquer', x: 'Dans une petite ville, chacun reconnaît les voitures. Notre société de désinsectisation prévoit un véhicule discret, sur demande. Précisez-le à la réservation, avec l’heure qui vous arrange.' },
      { t: 'Il s’engage après son départ', x: 'Garantie écrite d’un an sur les pièces traitées et attestation datée : ce sont les deux documents que nous vous laissons.' },
    ],
  },
  faq: [
    { q: 'La vapeur sèche abîme-t-elle un parquet ancien ?', a: 'Elle est choisie justement parce qu’elle chauffe les joints sans détremper le bois. Le technicien adapte son passage à l’état du sol et à sa finition. Signalez un parquet fraîchement ciré, des lames qui bougent ou une ancienne fuite. Une photo du sol, jointe à celle du lit, permet d’en parler avant la visite.' },
    { q: 'Peut-on mettre une maison en vente pendant un traitement ?', a: 'Mieux vaut attendre la fin des deux passages pour organiser les visites, quitte à préparer le dossier dans l’intervalle. Vous éviterez que des personnes circulent dans les chambres au mauvais moment. Gardez le devis et l’attestation. Pour toute question sur la vente elle-même, adressez-vous à votre notaire, qui connaît votre dossier.' },
    { q: 'Les punaises de lit aiment-elles les maisons froides de l’hiver ?', a: 'Elles s’y développent plus lentement, sans disparaître pour autant. Leur cycle dure environ un mois entre 21 et 27 °C ; en dessous, il s’étire. Baisser le chauffage ne constitue donc pas un traitement. Il faut un froid bien plus fort, comme celui d’un congélateur à −20 °C ou de la neige carbonique.' },
    { q: 'Un vieux cadre accroché au-dessus du lit est-il à risque ?', a: 'Oui, son dos en carton et ses angles font un abri proche du dormeur. Décrochez-le au-dessus d’un drap clair, éclairez l’arrière et le papier de protection. S’il porte des taches, laissez-le à plat dans la chambre et montrez-le au technicien. Un tableau de valeur doit lui être signalé avant tout traitement.' },
    { q: 'Combien de temps faut-il pour savoir si le traitement a marché ?', a: 'Comptez les 10 à 15 jours qui séparent les deux passages, puis plusieurs semaines d’observation. Des nuits calmes et un drap sans tache sont de bons signes. Vérifiez une fois par semaine les coutures et les lattes. Si un insecte réapparaît dans une pièce traitée, la garantie d’un an vous permet de nous rappeler. Le traitement des punaises de lit reprend alors à partir de cette pièce.' },
    { q: 'Intervenez-vous en urgence avant l’arrivée d’un locataire ?', a: 'Oui, dites-le dès le premier message avec la date d’entrée prévue. Nous travaillons tous les jours, soirs et week-ends inclus, au même tarif. Il faut toutefois respecter l’intervalle entre les deux passages : si la remise des clés est trop proche, prévenez le futur occupant et décalez son emménagement de quelques jours.' },
  ],
}
export default plus
