import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75101',
  signes: {
    titre: 'Paris 1er : à quoi ressemblent les punaises de lit derrière une boiserie ou un rideau épais',
    intro: 'Dans un intérieur chargé de moulures, de passementerie et de tapis, l’œil se perd vite. Ces six photos servent de filtre : comparez, notez l’emplacement, puis reposez l’objet exactement où il était.',
    items: [
      'Plate avant de manger, bombée après, elle a la forme d’une lentille brune à six pattes. Dans une chambre proche du **Palais-Royal**, éclairez l’envers du lambris à hauteur d’oreiller.',
      'Entre deux mues, elles restent couleur paille. Le galon cousu d’un fauteuil leur suffit : écartez-le avec le bord d’une feuille de papier.',
      'Un millimètre, blanc nacré, collé au support. Les poutres des vieux logements voisins de **Saint-Eustache** ont des gerces où une ponte entière disparaît.',
      'La tache a bu le tissu, comme une goutte d’encre sur un buvard. Regardez les plis bas du rideau et la sangle du tapissier, sous l’assise.',
      'Des boutons au réveil signalent qu’il faut chercher, rien de plus. Après trois nuits à l’hôtel, ils peuvent même venir de l’adresse précédente.',
      'Insectes de tailles différentes, peaux vides, points noirs : tout le monde est là. Refermez la tête de lit, sortez de la pièce avec un minimum d’affaires et appelez.',
    ],
  },
  chiffres: {
    titre: 'Qui dort dans le 1er ? Neuf chiffres pour comprendre le risque de punaises de lit',
    intro: 'Le Louvre remplit les rues, pas les immeubles. Le recensement montre un arrondissement où des volets restent clos une partie de l’année, à côté de chambres occupées chaque soir par quelqu’un de nouveau.',
    lignes: [
      { i: 'Résidences secondaires et logements occasionnels', v: '3 126 en 2023, contre 523 en 1968', x: 'Près de six fois plus en un demi-siècle : des lits prêts, faits, et que personne ne regarde pendant des semaines.' },
      { i: 'Résidences principales', v: '9 076 en 2023, contre 15 586 en 1968', x: 'Les voisins permanents se raréfient. Quand un étage compte un seul habitant à l’année, c’est lui qui donne l’alerte.' },
      { i: 'Hôtels au 1er janvier 2026', v: '76 hôtels, 4 104 chambres', x: 'À l’échelle d’un si petit territoire, l’hôtellerie pèse lourd : un circuit de linge bien pensé protège tout un étage.' },
      { i: 'Dont hôtels cinq étoiles', v: '17 hôtels, 1 484 chambres', x: 'Capitons, tentures et boiseries multiplient les plis à contrôler. Le luxe ajoute des cachettes, il n’en retire pas.' },
      { i: 'Logements achevés avant 1919', v: '6 621, soit 73,1 %', x: 'Presque trois logements sur quatre ont plus d’un siècle, avec des planchers sur lambourdes et des murs repris maintes fois.' },
      { i: 'Ménages d’une personne', v: '5 524, soit 60,1 %', x: 'Un seul dormeur, donc un seul corps piqué et aucun point de comparaison au petit déjeuner.' },
      { i: 'Ménages logés gratuitement', v: '561, soit 6,2 %', x: 'Logement de fonction, chambre prêtée, appartement familial : avant de traiter, il faut savoir qui signe le devis.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '3 654, soit 40,3 %', x: 'Des appartements remplis par une vie entière. Le tri du linge y prend davantage de temps que le traitement lui-même.' },
      { i: 'Résidences de tourisme', v: '4 établissements, 857 places', x: 'Kitchenette, canapé convertible, séjours longs : ces appartements se contrôlent comme un studio, pas comme une chambre d’hôtel.' },
    ],
    note: 'Source : Insee, recensement 2023 pour les logements et les ménages, parc touristique au 1er janvier 2026. Ces chiffres parlent de murs et d’occupants, jamais de cas de punaises. Les données de santé et de fréquence sont réunies dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traiter les punaises de lit dans le 1er arrondissement : six intérieurs, six façons de faire',
    intro: 'Une suite tendue de soie et une chambre de service ne partagent qu’une chose : le dormeur. Trouvez votre cas et préparez la visite en conséquence.',
    lignes: [
      { l: 'Pied-à-terre fermé une partie de l’année', risque: 'Lits d’amis, matelas roulé, penderie sous housse', methode: 'Inspection pièce par pièce, puis **froid** sur chaque couchage', preparer: 'Confier les clés et la liste des derniers occupants' },
      { l: 'Chambre d’un hôtel de la rue de Rivoli', risque: 'Capiton, passepoil, dessous du banc de bout de lit', methode: '**Neige carbonique**, contrôle des chambres mitoyennes', preparer: 'Laisser le linge dans la chambre, en sac fermé' },
      { l: 'Vieux logement près de Saint-Eustache', risque: 'Poutres gercées, solives, parquet disjoint', methode: '**Vapeur sèche** au plus près du bois, froid sur la literie', preparer: 'Décrocher cadres et étagères au-dessus du lit' },
      { l: 'Studio des Halles loué à l’année', risque: 'Banquette, coffre de rangement, plinthe chauffante', methode: 'Cryogénie sur le couchage et les textiles', preparer: 'Vider le coffre, garder un passage autour du lit' },
      { l: 'Chambre de service sous les combles', risque: 'Sommier contre la soupente, porte vers le couloir', methode: 'Protocole **mixte** si la cloison est percée', preparer: 'Prévenir les occupants des portes voisines' },
      { l: 'Appartement de famille à liquider', risque: 'Plusieurs chambres, fauteuils, lits anciens', methode: 'Traitement complet avant tout déménagement de meubles', preparer: 'Ne rien donner ni vendre avant le constat' },
    ],
    fin: 'Pour un studio, une chambre ou un T1, le traitement des punaises de lit démarre à 290 € TTC avec ses deux passages compris. Une suite, un étage ou un grand appartement demandent un devis gratuit : envoyez trois photos et le nombre de couchages. Les critères de calcul sont détaillés dans [nos tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit au cœur de Paris : le guide de ceux qui habitent, gardent ou prêtent un logement du 1er',
    intro: 'Le 1er a une particularité : celui qui possède l’appartement, celui qui y dort et celui qui en détient les clés sont parfois trois personnes différentes. Le guide part de là.',
    blocs: [
      {
        t: 'Gérer un pied-à-terre à distance, clés chez quelqu’un d’autre',
        paras: [
          'Vous vivez à Bordeaux ou à Genève, l’appartement donne sur les Tuileries, et une personne de confiance ouvre les fenêtres deux fois par mois. Elle arrose, relève le courrier, constate une fuite. Demandez-lui d’ajouter un geste : soulever la couette, regarder les quatre angles du matelas et vous envoyer **une photo du drap-housse**, toujours prise du même endroit. Une différence entre deux images saute aux yeux ; un « tout va bien » au téléphone n’apprend rien.',
          'Tenez aussi un petit registre des nuits. Un neveu en mars, des amis en mai, un artisan qui a fait la sieste pendant les travaux : le jour où un insecte apparaît, cette liste réduit l’enquête à quelques noms. Personne n’est accusé, on cherche seulement une date. Elle permet d’estimer si la colonie a eu le temps de pondre une seule fois ou plusieurs.',
          'Si le doute se confirme, inutile de sauter dans un train. Le devis se signe à distance, la gardienne ou un proche nous ouvre, et la personne sur place peut photographier pour vous les endroits traités. Prévoyez seulement deux créneaux, à dix ou quinze jours d’écart. **Entre les deux, personne ne doit dormir ailleurs dans l’appartement** : une chambre d’amis utilisée par politesse suffit à déplacer le problème.',
        ],
      },
      {
        t: 'Seul à l’étage : ce que changent les volets clos',
        paras: [
          'Sur certains paliers de la rue Saint-Honoré, une sonnette répond et trois restent muettes. Pour l’habitant permanent, le calme a un revers. Une punaise installée dans un meublé occupé quelques jours finit par manquer de repas dès que les valises repartent. Elle attend, elle peut attendre des mois, mais elle peut aussi suivre un tuyau de chauffage jusqu’au seul dormeur de l’étage.',
          'Vous n’avez pas la main sur la porte d’en face. Vous pouvez en revanche surveiller la vôtre. Placez votre lit contre un mur de façade plutôt que contre la cloison partagée, gardez dix centimètres libres, et faites reboucher les tours de tuyaux un jour où le plombier passe. Ce ne sont pas des remparts : ce sont **des chemins en moins**, et un point noir isolé s’y repère vite.',
          'Un indice le long du mur commun ? Écrivez au syndic, qui connaît l’adresse du propriétaire absent. Restez factuel : la date, la photo, la pièce, l’orientation du mur. Demandez que l’appartement soit ouvert le jour de votre intervention, pour que le technicien puisse comparer les deux côtés. Sans réponse, faites tout de même traiter chez vous, et signalez dans le constat que le logement voisin n’a pas pu être vu.',
        ],
      },
      {
        t: 'Le chariot, la lingerie, le fauteuil du couloir : la vie secrète d’un étage d’hôtel',
        paras: [
          'Un client signale une piqûre en rendant sa clé. Tout le monde regarde le lit. Or, entre dix heures et midi, une chambre communique avec les autres par des objets qui roulent : le chariot de ménage, le bac à linge, l’aspirateur, le lit d’appoint que l’on pousse de porte en porte. Le premier réflexe consiste donc à **immobiliser ce qui est entré dans la pièce ce matin-là**.',
          'Demandez aux équipes de fermer le sac de draps dans la chambre même, pas dans le couloir. Le contenu de l’aspirateur part dehors, dans un sac noué. Le lit d’appoint rejoint la liste des couchages à examiner ; c’est lui que l’on oublie, parce qu’il n’appartient à aucun numéro. Notez aussi le banc, la housse à vêtements et le panier où le client a posé son plaid.',
          'Enfin, écoutez les femmes et les valets de chambre. Ils voient cent matelas quand la direction en voit un. Une carte plastifiée avec l’insecte à taille réelle et le nom de la personne à prévenir, accrochée au chariot, fait gagner des jours. Celui qui signale doit être remercié, jamais interrogé. Nos visites de suivi pour établissements sont décrites sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Poutres, lambourdes, cloisons de plâtre : lire un appartement d’avant 1919',
        paras: [
          'Aux abords des Halles, certains logements ont été agrandis, coupés, recousus au fil des siècles. Une cloison s’arrête sous un faux plafond, une ancienne porte dort derrière le papier peint, le parquet repose sur du vide. L’insecte adulte est plat ; l’épaisseur d’une carte lui suffit pour entrer. On cherche alors moins des punaises que **des ouvertures tièdes, sombres et proches d’un oreiller**.',
          'Commencez par le lit et tracez un cercle d’un mètre et demi. À l’intérieur, tout se regarde : la gerce de la poutre, la tête du clou, le joint entre la plinthe et le plâtre, la rosace de l’interrupteur. Au-delà, on vérifie sans démonter. Cette discipline évite de ruiner une boiserie pour un insecte qui vit dans le sommier.',
          'La vapeur sèche trouve ici sa meilleure place, car elle pénètre la fente et tue par la chaleur ; notre page sur la [vapeur contre les punaises](/blog/vapeur-seche-punaises-de-lit) en explique l’usage. Prévenez-nous si le bois a été ciré, doré ou repeint récemment. Un support qui craint la chaleur change le choix de la méthode : le froid prend alors le relais. Une photo en gros plan, jointe à votre message, permet d’en parler avant la visite plutôt que devant le mur.',
        ],
      },
      {
        t: 'Logé par son employeur, sous le toit de son lieu de travail',
        paras: [
          'Gardien d’immeuble, employée de maison, salarié d’un établissement : dans le 1er, on peut habiter là où l’on travaille. Quand les piqûres commencent, la crainte de parler est double. On redoute de passer pour quelqu’un de négligent, puis de perdre à la fois la chambre et la place. Disons-le nettement : l’hygiène n’est pas en cause, et se taire coûte plus cher à tout le monde.',
          'Écrivez un message court, daté, avec une photo. Indiquez depuis quand, dans quelle pièce, et si vous passez chaque jour dans d’autres appartements ou d’autres chambres. Ce dernier point est capital. **Vos chaussures ne transportent presque rien ; votre sac et votre blouse, s’ils dorment sur le lit, un peu plus.** Accrochez-les dans la salle d’eau en attendant.',
          'Côté employeur, la bonne réponse tient en trois verbes : croire, faire inspecter, payer sans discuter. Une chambre de service se traite vite et dès 290 € TTC ; ignorée, elle peut gagner le couloir, puis les étages nobles. Notre dossier sur [les punaises au travail](/blog/punaises-de-lit-au-travail) précise les démarches quand le logement et l’emploi se confondent.',
        ],
      },
      {
        t: 'Vider l’appartement d’un parent : traiter d’abord, partager ensuite',
        paras: [
          'Quarante ans dans le même appartement du Palais-Royal, un lit que personne n’a déplacé, des héritiers qui n’ont que deux week-ends. Chacun veut repartir avec quelque chose : la bergère, le couvre-lit, les livres de chevet. S’il y a des punaises, la succession les distribue équitablement entre toutes les branches de la famille.',
          'La règle est simple à énoncer, moins à tenir : **rien ne sort avant l’inspection**. Le premier samedi, contentez-vous d’ouvrir, de photographier les couchages et de regarder sous les assises. La personne âgée n’a peut-être rien dit, ou rien senti : la peau réagit différemment d’un individu à l’autre. L’absence de plainte n’est donc pas une preuve.',
          'Si l’insecte est là, faites traiter les meubles en place, dans l’ordre des chambres. Les textiles passent à 60 °C, les petits objets fragiles au congélateur à −20 °C pendant 72 heures au moins. Le second passage effectué, le partage peut commencer, avec l’attestation dans la pochette du notaire. Pour le lit lui-même, notre article [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) évite un sacrifice inutile.',
        ],
      },
      {
        t: 'Un tapis, une tenture, un lit de repos achetés en vente publique',
        paras: [
          'Le quartier donne envie de belles choses, et une vente se termine vite : adjugé, réglé, livré le lendemain. Le lot a pu quitter une chambre la semaine précédente. Un bronze ne pose aucune question. Un tapis enroulé, un lit de repos garni de crin, une paire de rideaux doublés en posent plusieurs.',
          'Demandez que la livraison se fasse dans une pièce sans couchage, entrée carrelée ou cuisine. Déroulez le tapis à l’envers et suivez la bordure avec une lampe. Pour une tenture, examinez la doublure et l’ourlet plombé. Pour un siège, soulevez la toile noire agrafée sous le cadre, le jaconas : c’est là que l’on trouve les peaux vides. Comptez vingt minutes par pièce textile. C’est le temps qu’il faut à un amateur soigneux pour voir ce qu’un acheteur pressé découvrira un mois plus tard. Photographiez aussi l’étiquette du lot, elle permettra de remonter au vendeur.',
          'Au moindre doute, enfermez l’objet dans un film plastique scotché et envoyez-nous l’image. Un **traitement des punaises de lit par le froid** agit sur la matière sans l’humidifier, ce qui convient aux étoffes anciennes. N’appliquez aucune bombe : elle fait fuir l’insecte au cœur du garnissage et laisse une auréole sur la soie.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 1er : exemple type d’un deux-pièces dont la propriétaire vit ailleurs',
    intro: 'Imaginons un deux-pièces au troisième étage, prêté à une amie pour une semaine. Au quatrième matin, elle photographie un insecte sur la taie. La propriétaire est à cinq cents kilomètres.',
    etapes: [
      { t: 'Trois personnes, un seul fil', x: 'L’amie transmet l’image à la propriétaire, qui nous l’envoie au 07 68 07 72 19 par WhatsApp. Une seule personne décide, les autres sont tenues informées.' },
      { t: 'Le prix accepté à distance', x: 'Nous demandons le nombre de lits et la nature des murs. Le devis du traitement des punaises de lit est gratuit, écrit, et la somme connue avant que la porte ne s’ouvre.' },
      { t: 'Ce que fait l’occupante', x: 'Elle reste dans la même chambre, lave ses vêtements à 60 °C et referme sa valise dans un sac étanche, posé dans la baignoire.' },
      { t: 'La visite, gardienne présente', x: 'Le lit et la tête de lit reçoivent le froid, la plinthe et le lambris la vapeur. La gardienne photographie les foyers pour la propriétaire.' },
      { t: 'Le retour, sous quinzaine', x: 'De dix à quinze jours après, les œufs oubliés ont donné des larves. Elles sont traitées à leur tour, et le lit d’appoint est revu.' },
      { t: 'Un an de surveillance légère', x: 'L’attestation rejoint le dossier de l’appartement. Une photo du drap à chaque visite de la gardienne suffit ; la garantie couvre les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Comment choisir son entreprise contre les punaises de lit dans le 1er arrondissement',
    intro: 'Une adresse prestigieuse ne doit ni gonfler la facture ni raccourcir les explications. Voici ce que nous conseillons de vérifier, documents en main.',
    criteres: [
      { t: 'Le tarif ne dépend pas de l’étage noble', x: 'Faites écrire le montant avant la visite. Studio, chambre et T1 commencent à **290 € TTC** ; ailleurs, le devis détaille les pièces et rien d’autre.' },
      { t: 'La discrétion se demande', x: 'Véhicule sans inscription voyante, horaire de passage, entrée de service : dites vos contraintes au téléphone et faites-les noter.' },
      { t: 'Le respect des matières', x: 'Interrogez la société de désinsectisation sur la soie, la dorure, le bois ciré. Une réponse précise vaut mieux qu’un « pas de souci ».' },
      { t: 'Le diplôme, à la demande', x: 'L’exterminateur qui utilise un insecticide professionnel doit pouvoir présenter son **Certibiocide**. La question n’a rien de vexant.' },
      { t: 'Deux visites sur une seule ligne', x: 'Le retour fait partie du travail. Vérifiez que le devis annonce les deux passages compris, avec leur intervalle.' },
      { t: 'Une trace pour les absents', x: 'Propriétaire à l’étranger, direction d’hôtel, notaire : l’attestation et la garantie d’un an doivent être lisibles par quelqu’un qui n’était pas là.' },
    ],
  },
  faq: [
    { q: 'Ma gardienne peut-elle vous ouvrir si je vis à l’étranger ?', a: 'Oui, il suffit de nous donner son nom, son numéro et votre accord écrit sur le devis. Elle n’a pas besoin de rester pendant toute l’intervention. Demandez-lui quelques photos des endroits traités ; l’attestation, elle, vous revient à la fin. Pensez à lui laisser aussi la clé des placards et des chambres fermées : une pièce non visitée fragilise tout le reste.' },
    { q: 'Des punaises peuvent-elles venir d’un appartement où personne n’habite ?', a: 'Oui. Un adulte peut jeûner plusieurs mois, puis chercher un dormeur en longeant une plinthe ou un tuyau. Si vos traces se concentrent sur un seul mur, demandez au syndic ce qui se trouve derrière. L’idéal est de faire ouvrir le logement voisin le jour où nous venons chez vous, afin de comparer les deux faces.' },
    { q: 'Un baldaquin ou des rideaux de lit compliquent-ils le traitement ?', a: 'Ils ajoutent du tissu, des fronces et une structure à inspecter, donc un peu de temps. Signalez-le à l’appel et joignez une photo de l’ensemble. Le ciel de lit se traite au froid sans être décroché quand il est fragile. Les voilages lavables partent en machine à 60 °C, dans un sac fermé jusqu’au tambour.' },
    { q: 'Faut-il prévenir le notaire avant de vendre un bien infesté ?', a: 'Oui, mieux vaut traiter puis remettre l’attestation avec les documents de vente. Un acheteur qui découvre des punaises de lit après la signature aura des questions légitimes. Prévoyez le traitement des punaises de lit avant les visites : un logement vide ou meublé se contrôle plus sereinement quand personne ne défile dans les chambres. Le notaire vous conseillera sur la formulation à retenir.' },
    { q: 'Mes amis arrivent ce soir et je viens de trouver une punaise : que faire ?', a: 'Annulez la nuit chez vous, sans hésiter : c’est l’urgence la plus simple à régler. Leurs sacs repartiraient peut-être avec un passager. Ne les installez pas sur le canapé, qui deviendrait un second couchage à traiter. Photographiez l’insecte, appelez le 07 68 07 72 19 et gardez votre propre lit en attendant la visite.' },
    { q: 'La climatisation ou un appartement froid suffisent-ils à les tuer ?', a: 'Non. Un logement peu chauffé ralentit leur développement, sans plus. Entre 21 et 27 °C, il faut environ un mois pour passer de l’œuf à l’adulte ; quand il fait plus frais, ce cycle s’allonge et les insectes patientent. Couper le chauffage d’un pied-à-terre en hiver n’est donc pas un traitement. Il faut un froid extrême appliqué au contact.' },
  ],
}
export default plus
