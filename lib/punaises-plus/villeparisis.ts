import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77514',
  signes: {
    titre: 'Reconnaître une infestation de punaises de lit à Villeparisis grâce à six photos',
    intro: 'Avant de vider une armoire, vérifiez que vous cherchez le bon insecte. Comparez, notez, photographiez : trois verbes, une seule soirée, et vous saurez s’il faut nous écrire.',
    items: [
      'Une tête petite, un corps rond et plat, des reflets cuivrés : de 5 à 7 mm. Dans une maison du **Bois Fleuri**, passez un doigt ganté derrière la table de chevet et sous le rebord du sommier.',
      'De la miette de pain au grain de sésame, elles grandissent à chaque mue. Le lit à tiroir d’une chambre d’enfant leur plaît : sortez le tiroir entier et retournez-le.',
      'Regardez les coins agrafés, là où le tissu du sommier rejoint le bois. Un œuf mesure un millimètre et reste fixé à sa place, même quand on tapote.',
      'Un semis de taches sombres au dos d’un cadre ou sur le bord d’un drap. Dans un immeuble de **Normandie-Niémen**, contrôlez aussi le tour du radiateur le plus proche du lit.',
      'Elles arrivent par vagues, puis semblent disparaître. Un calendrier mural et un stylo rouge vous diront si le rythme suit vos nuits à la maison.',
      'On le découvre parfois par hasard, en déplaçant une commode : insectes, peaux sèches et œufs dans le même recoin. Remettez le meuble à sa place et laissez-nous la suite.',
    ],
  },
  chiffres: {
    titre: 'Le logement villeparisien en neuf chiffres, lus avec l’œil d’un spécialiste des punaises de lit',
    intro: 'Des rues de pavillons, des cités, des immeubles neufs dans le Vieux Pays : ce mélange se retrouve dans les tableaux de l’Insee. Chaque donnée ci-dessous nous sert à poser une bonne question.',
    lignes: [
      { i: 'Appartements', v: '6 367, soit 54,5 %', x: 'Nous demandons l’étage, puis le nombre de portes sur le palier.' },
      { i: 'Maisons', v: '4 963, soit 42,5 %', x: 'Nous demandons combien de personnes y dorment, et si une partie est louée ou prêtée.' },
      { i: 'Logements de deux pièces', v: '1 972, soit 18,3 %', x: 'Ils étaient 1 554 en 2012. Une chambre et un séjour : l’une peut contaminer l’autre dès que l’on y déplace le couchage.' },
      { i: 'Logements d’une pièce', v: '1 173, soit 10,9 %', x: 'Leur nombre était de 756 en 2012. Tout y est à portée de lit, y compris le sac de travail.' },
      { i: 'Construction entre 1971 et 1990', v: '3 765, soit 35,5 %', x: 'Le plus gros bloc du parc. Les doublages de cette époque sonnent creux : on y regarde les prises et les angles.' },
      { i: 'Construction entre 2006 et 2020', v: '1 906, soit 18,0 %', x: 'Des logements récents où le premier meuble installé compte plus que l’état des murs.' },
      { i: 'Familles monoparentales', v: '1 440, soit 13,3 % des ménages', x: 'Elles étaient 981 en 2012. Un créneau en soirée ou le samedi change tout quand on est seul à gérer.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '17,8 ans', x: 'Assez pour avoir trois générations de literie dans la même maison, du lit conjugal au sommier du sous-sol.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '125', x: 'Un pied-à-terre peu occupé se contrôle à chaque retour : l’insecte adulte résiste plusieurs mois sans repas.' },
    ],
    note: 'Données Insee issues du recensement de 2023. Elles décrivent les murs et les ménages, pas la présence de l’insecte. Les estimations publiées sur le sujet en France sont regroupées dans notre [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Villeparisis : comment nous traitons les punaises de lit selon votre type de logement',
    intro: 'Du pavillon familial au petit logement du RER B, six cas types. Lisez la ligne la plus proche de la vôtre, puis adaptez.',
    lignes: [
      { l: 'Pavillon habité par deux générations', risque: 'Deux chambres principales, sous-sol aménagé', methode: 'Visite de tous les couchages, **vapeur** sur les plinthes', preparer: 'Dire qui dort à quel niveau, et depuis quand' },
      { l: 'Appartement de la place du Marché', risque: 'Chambre contre cage d’escalier, balcon encombré', methode: 'Protocole **mixte**, fissures et passages de tuyaux compris', preparer: 'Débarrasser la literie stockée sur le balcon' },
      { l: 'Logement neuf du Vieux Pays', risque: 'Meubles récupérés, canapé d’angle', methode: '**Cryogénie** sur le mobilier rembourré', preparer: 'Mettre à part tout meuble arrivé depuis deux mois' },
      { l: 'Studio à côté de la gare', risque: 'Clic-clac, uniforme sur cintre, valise cabine', methode: 'Froid sur l’assise et la valise, contrôle de la penderie', preparer: 'Garder l’uniforme propre dans une housse fermée' },
      { l: 'Maison ancienne près de Saint-Martin', risque: 'Poutre au-dessus du lit, escalier en bois', methode: 'Vapeur sèche dans les fentes, sans démontage', preparer: 'Enlever la descente de lit, libérer les marches' },
      { l: 'Chambre louée chez l’habitant', risque: 'Lit d’appoint, armoire partagée', methode: 'Traitement de la chambre, inspection du reste', preparer: 'Prévenir l’occupant, noter les dates de séjour' },
    ],
    fin: 'Un même toit peut réunir deux lignes du tableau. Dans ce cas, le devis distingue les espaces et chacun sait ce qui le concerne. Pour vous faire une idée des étapes communes, lisez [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
  },
  guide: {
    titre: 'Punaises de lit à Villeparisis : guide des maisons pleines et des horaires décalés',
    intro: 'Le canal d’un côté, l’aéroport à deux pas, et des vies qui ne commencent pas toutes à huit heures. Le guide part de ces rythmes-là.',
    blocs: [
      {
        t: 'Plusieurs ménages sous un même toit',
        paras: [
          'Au rez-de-chaussée, les parents ; à l’étage, la fille, son compagnon et un bébé ; au sous-sol, un neveu qui cherche un logement. Un pavillon villeparisien peut abriter trois vies distinctes derrière une seule sonnette. Pour l’insecte, il n’y a qu’une maison, reliée par **un escalier et une machine à laver**.',
          'La machine, justement, sert de carrefour. Le panier de linge monte, descend, attend sur un lit. Attribuez une couleur de sac à chacun et gardez les sacs noués jusqu’au lancement. Le linge de lit de la zone touchée passe à 60 °C, seul, puis remonte dans un sac propre. Rien ne traîne sur le palier, rien ne se trie sur une couette. Cette discipline paraît militaire le premier jour ; au bout d’une semaine, plus personne n’y pense.',
          'Ensuite, organisez une vraie réunion, cinq minutes, debout dans la cuisine. Qui a des boutons ? Depuis quand ? Qui a changé de lit, reçu un meuble, dormi ailleurs ? L’habitude veut que chacun protège les autres en se taisant, et l’on perd un mois. Les réponses mises bout à bout dessinent un trajet, d’un étage à l’autre. Le jour de la visite, nous parcourons tous les niveaux, avec les occupants ou avec leur accord. Un seul étage oublié, même celui du neveu qui « n’a rien », et la colonie garde son abri.',
        ],
      },
      {
        t: 'Partir à trois heures du matin, rentrer à midi',
        paras: [
          'L’aéroport de Roissy est tout proche, et avec lui des métiers qui se lèvent quand les autres se couchent. On s’habille dans le noir, on dort par morceaux, on croise son conjoint sur le pas de la porte. Personne ne voit le lit à la lumière du jour. C’est **le premier obstacle** : l’infestation avance pendant que tout le monde est épuisé.',
          'Choisissez un jour de repos et ouvrez grand les volets de la chambre. Dix minutes, draps enlevés, lampe malgré le soleil. Notez aussi vos piqûres avec l’heure de votre sommeil, plutôt que la date seule ; un travailleur de nuit qui écrit « mardi » laisse planer un doute sur la nuit dont il parle. Si votre conjoint dort dans le même lit à d’autres heures, tenez deux colonnes : la comparaison apprend parfois de quel côté du sommier chercher.',
          'Pour le rendez-vous, donnez-nous votre vrai planning, pas celui que vous croyez acceptable. Nous intervenons tôt, tard, le dimanche et les jours fériés, sans que le tarif bouge. Une visite calée au retour d’une vacation, ou pendant qu’un proche garde les enfants, vaut mieux qu’un créneau annulé deux fois. Et si vous craignez de transporter l’insecte dans votre casier, lisez nos conseils sur les [punaises au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Le canapé d’angle « à venir chercher »',
        paras: [
          'L’annonce est tentante : presque neuf, donné, à prendre ce soir. On emprunte la camionnette du beau-frère, on descend trois étages, on cale le canapé contre la roue de secours. À aucun moment on ne l’a retourné. C’est **sur le lieu de départ** que l’inspection sert à quelque chose, car une fois dans votre séjour, il est déjà chez vous.',
          'Demandez à le voir chez le vendeur, pas en bas de l’immeuble. Soulevez les assises, suivez les coutures, passez la lampe dans l’angle où les deux modules se rejoignent. Glissez une main sous la toile du dessous : si elle est percée ou recousue, renoncez. Demandez enfin à quoi il servait : un convertible déplié chaque nuit n’a pas la même histoire qu’une banquette de salle à manger.',
          'Le véhicule compte dans l’histoire. Étalez une vieille housse avant de charger, puis lavez-la à 60 °C. Si vous avez un doute après coup, n’essayez pas de sauver la mise en déménageant le canapé au garage. Isolez-le là où il se trouve, éloignez les coussins des lits et montrez-nous des photos. Quand un meuble vient d’arriver, l’affaire peut se limiter à lui, et le devis avec. L’article [reconnaître les œufs](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer) vous aidera à lire les coutures.',
        ],
      },
      {
        t: 'Vieux Pays : arriver dans un quartier qui se refait',
        paras: [
          'Depuis **2005**, le quartier République-Vilvaudé change de peau. Des immeubles récents s’élèvent à côté de maisons anciennes restées dans leur jus. Les nouveaux occupants viennent de partout, chacun avec un camion et une histoire de literie. En quelques mois, une résidence entière se meuble, et c’est à ce moment qu’elle est la plus exposée.',
          'Si vous faites partie des premiers, servez-vous de la page blanche. Placez les lits à une main du mur, laissez l’espace dessous libre, évitez les caisses de rangement en tissu. Faites entrer le mobilier dans l’ordre : le métal et le verre d’abord, le bois ensuite, le rembourré en dernier, après inspection. Vous gagnerez une chambre lisible, où la moindre tache se remarque en refaisant le lit.',
          'Faites aussi connaissance. Une résidence où l’on se parle détecte un problème en une semaine ; une résidence où l’on s’évite le découvre au bout d’une année. Une boucle de messages entre voisins sert à signaler une fuite d’eau, un colis, et un jour peut-être une punaise. Fixez une seule règle : des faits, une photo, aucun nom. Le bailleur ou le syndic prend la suite et nous transmet les logements à contrôler.',
        ],
      },
      {
        t: 'Aide à domicile, garde d’enfants : quand un professionnel passe chez vous',
        paras: [
          'Un parent âgé reçoit une aide trois fois par semaine. Un tout-petit fait la sieste chez une assistante maternelle. Ces personnes vont d’un logement à l’autre et prennent soin de vous ou des vôtres. Leur cacher la présence de punaises serait injuste, et contre-productif : elles sont les mieux placées pour **remarquer une trace** pendant qu’elles refont un lit.',
          'Prévenez-les avant leur prochaine venue. Offrez une chaise ou une patère dans l’entrée pour le manteau et le sac, loin de la chambre. Précisez la date de la première visite et celle de la seconde. Demandez aussi à l’assistante maternelle si elle préfère que le doudou et la turbulette viennent dans un sac fermé, ou restent chez elle jusqu’à la fin. L’insecte ne transmet pas de maladie connue, selon l’Anses ; dites-le aussi, cela aide à poursuivre l’accompagnement dans le calme.',
          'Chez une personne qui se déplace peu, la préparation se partage. Un proche lance les lessives, l’aide signale ce qu’elle a vu, nous nous chargeons d’écarter le lit. Indiquez-nous au téléphone les objets indispensables à portée de main, comme une canne, une lampe ou un téléphone, pour que rien ne change de place sans prévenir. Pour distinguer les démangeaisons d’une autre cause, la page [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference) donne des repères, sans remplacer l’avis du médecin.',
        ],
      },
      {
        t: 'Entre la maison et la résidence secondaire',
        paras: [
          'On quitte Villeparisis le vendredi, on rejoint la maison des grands-parents, on revient le dimanche avec un sac de linge et des confitures. Deux adresses, un seul coffre de voiture. Si l’une des deux est touchée, l’autre le sera par **le trajet du linge et des oreillers**, bien avant que l’on comprenne.',
          'La maison de vacances a un défaut : elle reste close pendant des semaines, et l’on croit que le vide assainit. Une punaise adulte patiente plusieurs mois sans se nourrir. À l’ouverture, au printemps, contrôlez donc les lits avant de les faire. Relevez les matelas, regardez les dessous, aérez, et seulement après, sortez les draps de l’armoire.',
          'Équipez chaque maison plutôt que de tout transporter. Un jeu d’oreillers, deux pyjamas, une trousse de toilette : ce qui ne voyage pas ne transporte rien. Les confitures, elles, peuvent circuler sans crainte. Si une infestation est confirmée à Villeparisis, reportez le week-end ou partez avec du linge sorti de la machine, dans un sac neuf. Et si les deux logements présentent des traces, parlez-nous des deux. Nous vous dirons par lequel commencer, même si le second ne se trouve pas dans notre secteur.',
        ],
      },
      {
        t: 'Y a-t-il une saison des punaises de lit ?',
        paras: [
          'On nous pose la question à chaque rentrée, avec l’espoir d’une réponse simple. L’insecte vit dans nos chambres, chauffées l’hiver, parfois étouffantes l’été ; il n’a donc pas de trêve. La chaleur joue seulement sur **sa vitesse**. Entre 21 et 27 °C, un mois environ sépare l’œuf de l’adulte. Une chambre sous les toits, en juillet, réunit ces conditions sans que personne ait touché au thermostat.',
          'Ce qui change au fil de l’année, c’est nous. En été, on part, on loge des amis, on dort fenêtres ouvertes et bras nus, on accuse les moustiques du canal. À l’automne, les moustiques s’en vont et les piqûres restent : voilà pourquoi l’on comprend parfois en octobre ce qui a commencé en août. L’hiver, les manteaux s’empilent sur un lit pendant les fêtes, et un autre trajet s’ouvre.',
          'Retenez deux rendez-vous plutôt qu’une saison. Une inspection des lits à la fin des vacances d’été, une autre après les réunions de famille de décembre. Dix minutes par chambre, à la lumière du jour. Baisser le chauffage, dormir dans le froid ou aérer toute la journée ne débarrasse pas d’une colonie ; cela ne fait que vous enrhumer. Seul un traitement des punaises de lit, suivi de sa contre-visite, y met fin.',
        ],
      },
      {
        t: 'Dans les cités : le bon signalement, au bon moment',
        paras: [
          'À Normandie-Niémen, au Corsr ou place du Marché, les appartements partagent des colonnes et des habitudes. On sait que le voisin du quatrième rentre tard, que la famille d’en face part tout l’été. Ces renseignements ordinaires deviennent utiles quand il faut fixer **une date où les portes seront ouvertes**.',
          'Un signalement efficace tient en cinq lignes. L’adresse et le numéro du logement. La pièce touchée. La date du premier indice. Ce que l’on a déjà fait, y compris les produits utilisés, sans crainte d’être jugé. Un numéro de téléphone où l’on décroche. Ajoutez deux photos, et le bailleur dispose de tout ce qu’il lui faut pour organiser un traitement des punaises de lit. Gardez une copie du message, avec sa date.',
          'Que faire si le voisin refuse d’ouvrir ? N’insistez pas sur le palier. Signalez-le au gestionnaire, qui a l’habitude de ces situations, et poursuivez le traitement chez vous. Nous renforçons alors l’attention portée au mur commun, à ses plinthes et à ses prises, puis nous vérifions ce point lors du second passage. Une porte fermée complique la tâche, elle ne la rend pas impossible. Et rien n’empêche de rouvrir la conversation plus tard : un voisin réticent en mars peut appeler lui-même en avril, quand les premières piqûres arrivent.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Villeparisis, du premier message au dernier contrôle',
    intro: 'Exemple type : un pavillon du Boisparisis, une salariée de nuit, son mari, deux enfants, une chambre parentale touchée et un canapé suspect.',
    etapes: [
      { t: 'Le message de six heures', x: 'Elle rentre, trouve une bête, l’envoie sur WhatsApp. Nous regardons la photo, confirmons l’espèce et demandons un plan rapide de l’étage.' },
      { t: 'Le devis dans la foulée', x: 'Écrit, gratuit, établi sur la chambre parentale et le canapé, avec un contrôle des chambres d’enfants. La date est choisie selon son planning.' },
      { t: 'Deux soirées de préparation', x: 'Linge à 60 °C, sacs noués, peluches au congélateur, tour de lit dégagé. Le canapé reste au salon, coussins posés dessus.' },
      { t: 'L’intervention', x: 'Tête de lit, sommier, plinthes, puis canapé : chaque point reçoit la technique adaptée. Les chambres saines sont éclairées et contrôlées, sans être traitées.' },
      { t: 'La reprise', x: 'Dix à quinze jours plus tard, nous revenons au même endroit. Le mari a noté deux piqûres la première semaine, aucune ensuite : cette information oriente la visite.' },
      { t: 'La suite', x: 'Une attestation, un an de garantie, et une consigne : à la première tache douteuse sur un drap clair, on photographie avant de laver.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise appeler contre les punaises de lit à Villeparisis ? Six points de contrôle',
    intro: 'Le sommeil manque, la patience aussi. Gardez cette liste sous les yeux pendant l’appel et cochez au fur et à mesure.',
    criteres: [
      { t: 'On vous écoute jusqu’au bout', x: 'Qui dort où, quels horaires, quels meubles récents : ces détails doivent intéresser votre interlocuteur avant qu’il parle d’argent.' },
      { t: 'On vous donne un prix lisible', x: 'Notre base est de **290 € TTC** pour un studio ou un T1. Un pavillon reçoit un devis gratuit, communiqué avant tout déplacement.' },
      { t: 'On programme deux dates', x: 'La seconde intervient après l’éclosion des œufs. Vérifiez qu’elle est comprise et qu’elle tombe un jour où vous serez présent.' },
      { t: 'On vous présente un certificat', x: 'Notre exterminateur possède le **Certibiocide**. C’est la base pour appliquer un insecticide professionnel dans une chambre.' },
      { t: 'On vous explique quoi préparer', x: 'Une société de désinsectisation organisée transmet la liste avec le rendez-vous, pas la veille à minuit.' },
      { t: 'On vous laisse une trace', x: 'Attestation datée, garantie d’un an, coordonnées directes. Rangez le tout avec votre bail ou votre titre de propriété.' },
    ],
  },
  faq: [
    { q: 'Je dors le jour : les punaises de lit me piqueront-elles quand même ?', a: 'C’est possible. L’insecte est plutôt nocturne, mais une chambre aux volets clos lui offre l’obscurité, et votre immobilité fait le reste. Notez vos piqûres en indiquant l’heure de vos siestes et de vos nuits. Pour l’inspection, profitez d’un jour de repos et de la pleine lumière, en commençant par la tête du lit.' },
    { q: 'Faut-il laver son uniforme de travail à part ?', a: 'Oui, jusqu’à la fin du traitement des punaises de lit. Rangez-le dans une housse ou un sac fermé dès qu’il est propre, et sortez-le au dernier moment. S’il supporte 60 °C, un cycle à cette température convient. Sinon, demandez conseil lors du devis. Évitez surtout de le poser sur le lit ou sur le dossier du canapé.' },
    { q: 'Mon voisin a des punaises et je n’ai rien vu : dois-je faire traiter ?', a: 'Non, faites d’abord inspecter. Un logement mitoyen mérite un contrôle, pas un traitement automatique. Regardez votre literie, le mur commun et les plinthes, puis surveillez un drap clair. Si une trace apparaît, prévenez votre bailleur ou votre syndic et envoyez-nous la photo. Agir au premier indice limite l’intervention à une pièce.' },
    { q: 'Les punaises peuvent-elles venir d’un chantier voisin ?', a: 'Un chantier en lui-même ne les attire pas, puisqu’elles vivent auprès des dormeurs. Le risque vient plutôt des meubles sortis d’un logement que l’on vide et récupérés sur le trottoir. Laissez-les où ils sont. Si votre immeuble touche un bâtiment évacué, signalez-le au syndic et contrôlez le mur mitoyen.' },
    { q: 'Peut-on faire venir quelqu’un un jour férié à Villeparisis ?', a: 'Oui, sept jours sur sept et jours fériés, sans supplément, sur rendez-vous. Décrivez l’urgence dès le premier message : un nouveau-né, un proche fragile, un départ imminent. Une photo du lit et de l’insecte accélère l’échange. Si personne ne peut nous ouvrir, un voisin de confiance ou un membre de la famille peut s’en charger.' },
    { q: 'Que mettre dans la voiture après avoir transporté un meuble suspect ?', a: 'Rien, avant de l’avoir vidée et examinée. Sortez les couvertures et passez-les à 60 °C, aspirez les plis des sièges et du coffre, puis éclairez les rails. Personne ne dort dans l’habitacle, ce qui limite l’installation durable. Notre article sur les [punaises de lit en voiture](/blog/punaises-de-lit-voiture) détaille les points à regarder.' },
  ],
}
export default plus
