import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75120',
  signes: {
    titre: 'Punaises de lit à Paris 20e : six images pour ne plus confondre une trace et une simple saleté',
    intro: 'Sur les hauteurs de Belleville comme au bord du cours de Vincennes, le doute a la même tête : un point, un bouton, une bestiole aperçue trop vite. Ces images servent à trancher, cachette par cachette.',
    items: [
      'Regardez les antennes, les six pattes et l’absence d’ailes. Dans une ancienne cour d’ateliers de **Charonne**, elle se loge entre deux briques peintes, à la hauteur du matelas.',
      'Un jeune insecte ne parcourt pas l’appartement. S’il se trouve dans le pli d’une taie, son abri est proche : tournez autour de l’oreiller avant d’ouvrir l’armoire.',
      'Collés côte à côte, d’un blanc de porcelaine. La baguette d’angle, le revers d’un velcro et le bois brut sous un plateau de chevet leur conviennent bien.',
      'Ne grattez pas : photographiez, puis tamponnez avec un mouchoir humide. Une tache qui déteint en brun-rouge le long d’une plinthe de **Saint-Fargeau** mérite un avis.',
      'Les boutons alignés impressionnent, mais un moustique patient fait pareil. Cherchez l’insecte, regardez le drap, demandez aux autres habitants du logement.',
      'Quand ces éléments se superposent, la chambre est occupée depuis plusieurs semaines. Posez votre téléphone, fermez l’armoire et laissez le lit à sa place.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Paris 20e : dix données sur ceux qui y vivent et les murs qui les abritent',
    intro: 'Le 20e est un quartier où l’on reste. Les baux y durent, les retraités aussi, et les studios se remplissent de jeunes actifs. Cette stabilité a des avantages, à condition de regarder parfois derrière l’armoire.',
    lignes: [
      { i: 'Foyers installés depuis dix ans ou plus', v: '47 884, soit 49,2 %', x: 'Un ménage sur deux environ. Le lit n’a peut-être pas été déplacé depuis des années, le contrôle commence par là.' },
      { i: 'Ménages en HLM', v: '30 876, soit 31,7 %', x: 'Ils y vivent depuis 18,4 ans en moyenne. L’historique des traitements se trouve chez le bailleur, réclamez-le.' },
      { i: 'Habitants de 65 à 79 ans', v: '24 254, soit 13,1 %', x: 'L’âge des voyages en groupe et des petits-enfants accueillis : deux occasions d’inspecter la literie.' },
      { i: 'Personnes vivant seules', v: '52 530, soit 53,5 % des ménages', x: 'Un seul dormeur attire l’insecte vers un seul lit. Bien repéré, le foyer reste limité.' },
      { i: 'Logements d’une pièce', v: '21 404, contre 19 744 en 2012', x: 'Des studios loués et reloués, où le propriétaire gagne à prévoir un examen entre deux baux.' },
      { i: 'Trois-pièces', v: '26 440, soit 27,2 %', x: 'La seconde chambre change de rôle au fil des ans : enfant, bureau, lit d’ami. Elle s’inspecte dans tous les cas.' },
      { i: 'Bâtis de 1971 à 1990', v: '29 264 logements, soit 30,1 %', x: 'La période la plus présente. Convecteurs, boîtes électriques et cloisons légères y sont les premiers points à éclairer.' },
      { i: 'Bâtis de 1919 à 1945', v: '18 764 logements, soit 19,3 %', x: 'Murs pleins, menuiseries d’origine, placards sous fenêtre : peu de vides, mais des joints ouverts par le temps.' },
      { i: 'Auberges de jeunesse et centres sportifs', v: '3 établissements, 978 places', x: 'Un accueil important pour la jeunesse en voyage : un sac par casier, jamais sur la couchette.' },
      { i: 'Maisons', v: '1 279, soit 1,2 %', x: 'Elles subsistent du côté de l’ancien village de Charonne, avec un grenier ou une cave à ne pas négliger.' },
    ],
    note: 'Les valeurs proviennent de l’Insee : recensement 2023, sauf l’hébergement, arrêté au 1er janvier 2026. Elles renseignent sur les habitants et les bâtiments, jamais sur la présence d’insectes. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) réunit ce que l’on sait de l’infestation en France.',
  },
  logements: {
    titre: 'Six logements du 20e, six façons de déloger les punaises de lit',
    intro: 'Un atelier transformé, une cité, une maison basse : le relief change, les matériaux aussi. Ce tableau montre ce que nous inspectons en priorité et ce que vous pouvez préparer.',
    lignes: [
      { l: 'Ancien atelier sur cour, Belleville', risque: 'Mur de briques, estrade, verrière habillée de rideaux', methode: '**Vapeur sèche** dans les joints, froid sur l’estrade', preparer: 'Détacher les rideaux et vider le dessous de l’estrade' },
      { l: 'Appartement social à Ménilmontant', risque: 'Chambres d’enfants, convecteur, meuble de famille', methode: 'Protocole **mixte**, voisins contrôlés avec leur accord', preparer: 'Demander au bailleur la date du dernier traitement' },
      { l: 'Maison basse, rue Saint-Blaise', risque: 'Chambre au rez-de-chaussée, grenier, lit ancien', methode: 'Inspection du grenier au seuil, vapeur sur les bois', preparer: 'Descendre les malles seulement devant le technicien' },
      { l: 'Studio de rapport vers le cours de Vincennes', risque: 'Clic-clac laissé au locataire, coin kitchenette, plinthe', methode: '**Cryogénie** entre deux baux, contrôle à vide', preparer: 'Fixer la date avant la remise des clés' },
      { l: 'Logement de retraités près des Amandiers', risque: 'Lits jumeaux, fauteuils, valises sur l’armoire', methode: 'Méthodes à sec, rythme tranquille, meubles portés par nous', preparer: 'Préparer la liste des traitements médicaux utiles' },
      { l: 'Résidence des années 1971 à 1990, Saint-Fargeau', risque: 'Cloison creuse, tête de lit collée, faux plafond de l’entrée', methode: 'Neige carbonique, insecticide fin dans les réservations', preparer: 'Libérer un mètre devant chaque cloison de chambre' },
    ],
    fin: 'Le traitement des punaises de lit démarre à 290 € TTC pour un studio ou un T1, les deux passages compris. Pour le reste, le devis gratuit tient compte des pièces, des couchages et de l’ancienneté du problème. Notre page [prix des punaises de lit](/tarifs/punaises-de-lit) en donne le détail.',
  },
  guide: {
    titre: 'De Belleville à Charonne, sept scènes ordinaires et ce qu’elles apprennent sur les punaises de lit',
    intro: 'Un vide-grenier, un chat à nourrir, un car de retraités, un studio à relouer. Le 20e se raconte par ses habitudes, et chacune cache un bon réflexe.',
    blocs: [
      {
        t: 'Vide-grenier de printemps : vendre, donner, réparer avec discernement',
        paras: [
          'Les tréteaux s’alignent, les enfants vendent leurs jouets, un réparateur redonne vie à une lampe. Le réemploi a du bon, et l’arrondissement en a le goût. Il suffit d’y ajouter une distinction simple : ce qui vient d’une chambre et ce qui vient d’ailleurs. La cocotte en fonte ne pose aucun problème, la tête de lit capitonnée en pose un sérieux.',
          'Côté vendeur, contrôlez avant de charger la voiture, pas sur le trottoir. Un lit de bébé se présente démonté, visserie dans un sachet, barreaux propres. Un doudou se vend lavé. Si vous avez eu des punaises dans l’année, **gardez les textiles chez vous**, même traités, et contentez-vous de vendre la vaisselle. Personne ne vous en voudra de cette retenue.',
          'Côté acheteur, emportez une petite lampe et posez une question directe : « Où était ce meuble chez vous ? » La réponse vient facilement, l’hésitation aussi. Un jeu de société s’ouvre et se feuillette, un sac se retourne, un cadre se regarde au dos. À la maison, l’achat passe par la cuisine avant la chambre. L’article sur [les causes d’infestation](/blog/comment-attrape-t-on-des-punaises-de-lit) replace ce risque parmi les autres.',
        ],
      },
      {
        t: 'Les clés sous le pot de fleurs : prêter son appartement en août',
        paras: [
          'Vous partez trois semaines, une amie garde le chat et dort sur place. Tout le monde y gagne. Pensez seulement à définir où elle posera ses affaires, quel lit elle utilisera et ce qu’elle doit faire si quelque chose l’intrigue. Une feuille sur le réfrigérateur suffit, entre la dose de croquettes et le code de la porte.',
          'Préparez **un seul couchage**, avec un drap uni, et fermez les autres chambres. Le jour de votre départ, prenez en photo le matelas nu. À votre retour, faites la même image. Sans soupçon ni discours, vous saurez si la situation a changé. L’amie peut en faire de même chez elle : le voyage de l’insecte fonctionne dans les deux directions.',
          'Le chat, lui, n’est pas en cause, la punaise de lit cherche l’homme. Son panier garni, en revanche, touche le sol, la couette et le canapé ; il mérite un lavage à la rentrée. Si la gardienne vous écrit qu’elle est piquée, ne lui demandez pas de vaporiser un produit. Priez-la de photographier le lit et de nous appeler avec votre accord. Vous réglerez la suite à distance, devis compris.',
        ],
      },
      {
        t: 'Retraités en vadrouille : huit jours en car, cinq hôtels différents',
        paras: [
          'Le club de l’arrondissement propose les lacs italiens, les châteaux, un marché de Noël. On change de chambre chaque soir, on défait à moitié la valise, on s’endort vite. Ce rythme multiplie les literies et diminue l’attention. Un petit protocole, partagé avec les voisins de siège, transforme la vérification en jeu d’équipe.',
          'À l’arrivée, l’un tient la lampe, l’autre soulève l’angle du drap. Le matelas, le panneau, le porte-bagages : trois regards et l’on descend dîner. La valise dort **fermée, sur un support dur**. Dans la soute, une housse lavable la sépare des autres. Ceux dont la vue baisse demanderont de l’aide sans complexe ; personne ne distingue bien un point noir sur une moquette sombre.',
          'De retour rue de Belleville ou place Gambetta, ne remontez pas la valise sur l’armoire de la chambre. Ouvrez-la dans la salle de bains, lavez à 60 °C ce qui peut l’être, laissez les chaussures dans l’entrée. Si un membre du groupe trouve des punaises, qu’il prévienne l’organisateur : les vingt autres vérifieront leurs bagages. Le détail se trouve dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire). La même prudence s’applique à la cure et à la semaine chez les enfants.',
        ],
      },
      {
        t: 'Propriétaire d’un studio : l’heure creuse entre deux locataires',
        paras: [
          'Vous louez vingt mètres carrés à Charonne. Le locataire part à la fin du mois, la suivante arrive trois jours plus tard. Entre les deux, il y a la peinture, la serrure, l’annonce. Ajoutez l’inspection du couchage, surtout si le studio est meublé. Vous devez un logement exempt de nuisibles, et un traitement des punaises de lit en cours de bail est toujours plus compliqué à organiser.',
          'Ouvrez le clic-clac à fond et inspectez le tissu sous l’assise. Regardez les taches de l’ancien emplacement du lit, les prises, l’envers des rideaux. Interrogez le partant avec tact : « Avez-vous été gêné par des insectes ? » **Joignez deux photos du matelas à l’état des lieux**, datées et signées. Elles protègent les deux parties. Si un matelas est trop vieux, changez-le au lieu d’ajouter un surmatelas.',
          'En cas de découverte, dites-le franchement à la future locataire et proposez une nouvelle date. Un studio vide se traite très bien, mais le contrôle après éclosion reste nécessaire dix à quinze jours plus tard. Louer dans l’intervalle serait un mauvais calcul. Conservez ensuite l’attestation avec le bail. L’agence qui gère votre bien peut nous confier la visite, clés remises à l’heure convenue, compte rendu envoyé à vous deux.',
        ],
      },
      {
        t: 'Dix minutes dans une chambre bâtie entre 1971 et 1990',
        paras: [
          'Trois logements sur dix datent, dans le 20e, de ces deux décennies. La chambre type se reconnaît : cloison qui sonne creux, convecteur sous la fenêtre, placard à portes coulissantes, prise au ras du sol. Apprenez à la parcourir dans l’ordre, de gauche à droite en entrant, au lieu de sauter d’un indice à l’autre.',
          'Première étape, le lit et ce qui le touche. Deuxième, la prise derrière la table de nuit : on observe son pourtour, **sans jamais rien introduire dedans**. Troisième, le bas de la porte coulissante, où le rail retient poussières et peaux vides. Quatrième, le convecteur éteint et froid, à examiner par le côté. Terminez par l’angle du plafond au-dessus de l’oreiller, que l’on oublie toujours.',
          'Notez ce que vous voyez sur un croquis de la taille d’une carte postale. Une croix près de la cloison mitoyenne et rien ailleurs ? L’appartement voisin doit être informé. Des croix réparties autour du lit ? Le foyer vous appartient, et il sera plus simple à circonscrire. Ce dessin, envoyé avec vos photos, nous aide à prévoir le matériel et à calibrer le devis. Il servira aussi de point de comparaison lors du second passage.',
        ],
      },
      {
        t: 'Des boutons, un rendez-vous médical, et une semaine perdue',
        paras: [
          'On consulte pour une urticaire, on change de lessive, on supprime les fraises. Le médecin regarde la peau, il ne voit pas le sommier. À lui seul, un bouton ne porte pas de signature. Venez donc avec des éléments : dates d’apparition, zones du corps, photo du drap, situation des autres personnes du foyer. Une consultation préparée va deux fois plus vite.',
          'Certains signes orientent ailleurs. Des sillons entre les doigts et des démangeaisons chez tous les proches font penser à la gale, qui se soigne et se signale aux proches. Des piqûres groupées aux chevilles évoquent la puce. **Seul un avis médical tranche** pour la peau, seule une inspection tranche pour le lit. Les deux démarches se mènent en parallèle, sans attendre le résultat de l’une pour commencer l’autre.',
          'Consultez rapidement si une lésion gonfle, chauffe ou suinte, si la fièvre apparaît, ou si la personne est très jeune ou affaiblie. Pour le reste, ne grattez pas, lavez doucement, et tournez votre énergie vers la chambre. Notre comparaison [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference) pose les différences à plat. Un traitement des punaises de lit n’a de sens qu’une fois l’insecte identifié, jamais sur la foi d’une rougeur.',
        ],
      },
      {
        t: 'L’enfant est parti, sa chambre est restée : une pièce qui se réveille deux fois par an',
        paras: [
          'Le bureau est rangé, les posters jaunissent, la couette garde sa forme. Dans un trois-pièces, la chambre du grand devient un sanctuaire, puis un dépôt, puis un lit d’ami. On y pose la valise du dernier voyage et le manteau trop petit. Pendant des mois, personne n’y dort, donc personne ne s’y fait piquer, donc personne ne s’y méfie.',
          'Offrez-lui un statut clair. Si elle sert encore, faites le lit la veille d’une visite, pas six mois avant, et contrôlez les coutures en étendant le drap. Si elle ne sert plus, retirez la literie et gardez le matelas debout, sous une [housse zippée](/blog/housse-anti-punaises-de-lit). **Les valises quittent cette pièce**, car ce sont elles qui l’alimentent. Une étagère du couloir ou une cave sèche feront l’affaire.',
          'À Noël, le grand revient avec un sac de linge et une compagne. Accueillez-les avec un couchage vérifié et une corbeille pour la lessive, sans interrogatoire. Si des piqûres apparaissent dans cette chambre alors que la vôtre est calme, pensez d’abord aux bagages. Si les deux se plaignent, l’appartement doit être inspecté en entier. Dans un cas comme dans l’autre, laissez tout en place jusqu’à notre visite.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 20e : la chronologie d’un traitement chez un couple de retraités',
    intro: 'Nous suivons un cas imaginé mais ordinaire : un trois-pièces à Saint-Fargeau, des lits jumeaux, un voyage en car trois semaines plus tôt et des taches sous un matelas.',
    etapes: [
      { t: 'Avant tout, une image', x: 'Leur petite-fille prend la photo et l’envoie. Nous identifions l’insecte et demandons si d’autres lits ont servi depuis le voyage.' },
      { t: 'Puis un prix', x: 'Le devis gratuit arrive par écrit : deux couchages, un fauteuil, deux visites. Le couple prend le temps de le lire et de poser ses questions.' },
      { t: 'Une préparation allégée', x: 'Le linge de lit et les robes de chambre partent à 60 °C. Les armoires restent pleines, personne ne porte rien de lourd.' },
      { t: 'La première intervention', x: 'Nous déplaçons les lits, traitons sommiers et fauteuil au froid, puis suivons les plinthes à la vapeur. La valise n’est pas oubliée.' },
      { t: 'Le retour programmé', x: 'Dix à quinze jours passent. Le technicien revoit les mêmes points avec le croquis du premier jour et traite les éclosions récentes.' },
      { t: 'La tranquillité', x: 'Une attestation, une garantie d’un an, un drap clair. Le club est prévenu, le prochain voyage aussi : il aura sa housse de valise.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise appeler pour des punaises de lit à Paris 20e ? Vos six garde-fous',
    intro: 'Le bon choix se joue avant la signature. Lisez le devis à voix haute, à deux si possible, et arrêtez-vous sur chacun de ces points.',
    criteres: [
      { t: 'Le document a une date et un auteur', x: 'Nom de l’entreprise, adresse, durée de validité, description du logement. Un prix annoncé de vive voix ne vaut pas engagement.' },
      { t: 'Le total est lisible', x: 'Une somme TTC, sans ligne « à voir sur place ». Pour un studio ou un T1, la nôtre part de **290 € TTC** ; ailleurs, le devis est gratuit.' },
      { t: 'Le métier est reconnu', x: 'Toute société de désinsectisation qui applique un insecticide doit disposer de techniciens **Certibiocide**. Le certificat se demande et se montre.' },
      { t: 'La méthode suit le logement', x: 'Brique, bois, cloison creuse : l’exterminateur doit expliquer pourquoi il choisit la vapeur ici et le froid là.' },
      { t: 'La seconde visite est acquise', x: 'Comprise dans la somme, programmée dès la première. C’est elle qui vise les larves sorties après notre premier passage.' },
      { t: 'La garantie se comprend', x: 'Un an, des pièces nommées, une attestation. Demandez un exemple concret : que se passe-t-il si je vois une punaise dans trois mois ?' },
    ],
  },
  faq: [
    { q: 'Puis-je vendre des meubles en vide-grenier après un traitement ?', a: 'Attendez que le traitement des punaises de lit soit achevé, second passage compris, et plusieurs semaines sans trace. Vendez alors le bois, le métal et la vaisselle, après un examen à la lampe. Évitez les matelas, les coussins et les sièges rembourrés pendant l’année qui suit. Informer l’acheteur est la solution la plus correcte, et une attestation récente le rassurera.' },
    { q: 'Qui doit payer si mon studio loué à Paris 20e est infesté ?', a: 'Le propriétaire doit fournir au locataire un logement exempt de nuisibles, selon l’article 6 de la loi du 6 juillet 1989. Il organise donc le traitement. Le locataire prévient rapidement, prépare les lieux et laisse l’accès. En cas de désaccord sur l’origine, les photos de l’état des lieux et le 0806 706 806 sont utiles.' },
    { q: 'Mon médecin parle de gale : comment être sûr que ce ne sont pas des punaises ?', a: 'Suivez son avis pour la peau et inspectez le lit en même temps. La gale est causée par un parasite qui vit dans la peau ; la punaise se cache dans la literie et laisse des taches noires. Si vous trouvez un insecte visible, photographiez-le. L’un n’exclut pas l’autre, et chaque problème a son propre traitement.' },
    { q: 'La garde du chat peut-elle amener des punaises de lit chez moi ?', a: 'Le chat ne les transporte pas comme des puces. Le risque vient du sac et des vêtements de la personne qui séjourne chez vous, ou de son linge de lit. Proposez-lui un couchage contrôlé et une place pour ses affaires dans l’entrée. À votre retour, regardez le matelas avant de refaire le lit.' },
    { q: 'Faut-il traiter une chambre où personne ne dort ?', a: 'Elle doit être inspectée, puis traitée si des traces y sont trouvées ou si elle touche une pièce atteinte. Un insecte peut y rester plusieurs mois sans repas et rejoindre un dormeur plus tard. Signalez les valises, les vêtements et les matelas qui y sont stockés. Fermer la porte ne constitue pas une protection.' },
    { q: 'Locataire dans le 20e, puis-je appeler en urgence sans l’accord du propriétaire ?', a: 'Vous pouvez nous appeler pour identifier l’insecte et obtenir un devis gratuit, à tout moment de la semaine. Avant d’engager la dépense, prévenez le propriétaire par écrit et laissez-lui la possibilité d’organiser l’intervention. En présence d’un nourrisson ou d’une personne fragile, précisez-le dans le message afin d’obtenir une réponse rapide.' },
  ],
}
export default plus
