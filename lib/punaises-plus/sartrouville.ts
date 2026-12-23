import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78586',
  signes: {
    titre: 'Punaises de lit à Sartrouville : à quoi ressemblent les traces, du sous-sol aux combles',
    intro: 'Une maison se visite de haut en bas, un appartement du lit vers la porte. Dans les deux cas, cherchez ces six images, et gardez une photo de chacune.',
    items: [
      'Ovale, couleur acajou, visible à l’œil nu avec ses 5 à 7 mm. Dans un pavillon des **Richebourgs**, commencez par le lit de la chambre où l’on a posé la dernière valise.',
      'De 1,5 à 4,5 mm selon l’âge, beiges, vives dès qu’on les éclaire. Elles occupent les trous de vis des lits superposés, plus près du bas que du haut.',
      'Semés comme du sel fin qui ne se balaie pas. Dans une chambre sous pente, regardez la jonction entre le lambris et le premier chevron habillé.',
      'Petites taches rondes, brun sombre, regroupées près d’une cachette. Sur un mur blanc du **Plateau**, elles dessinent la ligne de la plinthe ou le pourtour d’une prise.',
      'Bras, cou, chevilles : tout ce qui dépasse de la couette. Si un seul enfant sur deux est marqué, comparez les lits et non les enfants.',
      'Mues, œufs et adultes tassés dans une même fente. C’est le point à montrer au technicien, pas à nettoyer la veille pour présenter une chambre impeccable.',
    ],
  },
  chiffres: {
    titre: 'Sartrouville, ville de maisons et de longues installations : l’Insee utile contre les punaises de lit',
    intro: 'La moitié des ménages habite ici depuis dix ans au moins. Cette stabilité protège d’un côté et piège de l’autre, comme le montrent ces repères publics, qui parlent de logement et jamais d’infestation.',
    lignes: [
      { i: 'Ménages installés depuis dix ans ou plus', v: '11 327, soit 51,6 %', x: 'Un lit qui n’a pas bougé depuis des années n’a jamais été regardé dessous. Le premier contrôle utile est parfois celui-là.' },
      { i: 'Maisons', v: '8 105, soit 34,7 %', x: 'Plus d’un logement sur trois possède son escalier, son sous-sol ou ses combles : la visite se compte en niveaux.' },
      { i: 'Appartements', v: '15 106, soit 64,7 %', x: 'Ils étaient 12 781 en 2012. Les constructions récentes ajoutent des paliers dans une ville que l’on croit toute pavillonnaire.' },
      { i: 'Logements de quatre pièces', v: '5 580, soit 25,4 %', x: 'Trois chambres en général : assez pour que l’insecte trouve un second dormeur quand le premier change de lit.' },
      { i: 'Construits de 1971 à 1990', v: '8 007, soit 37,3 %', x: 'La tranche la plus fournie du parc. Coffrages de tuyaux et plinthes creuses y tiennent le rôle des vieux parquets.' },
      { i: 'Ancienneté moyenne en logement HLM', v: '17,1 ans', x: 'Dix-sept ans d’armoires et de souvenirs. Mieux vaut préparer une pièce à fond que toutes à moitié.' },
      { i: 'Couples avec enfants', v: '6 562, soit 29,7 % des ménages', x: 'Séjours scolaires, copains qui dorment à la maison, cousins : les lits d’enfants reçoivent aussi des invités.' },
      { i: 'Familles monoparentales', v: '2 455', x: 'Un seul adulte pour vider les placards et laver le linge. Dites-le à l’appel, nous aidons à fixer les priorités.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 12 chambres', x: 'Les visiteurs dorment donc chez l’habitant. La chambre d’amis fait office d’hôtel, sans personne pour l’inspecter.' },
    ],
    note: 'Source : Insee, recensement 2023 pour les logements et les ménages, 1er janvier 2026 pour l’hôtellerie. À lire comme un portrait du bâti. Les ordres de grandeur nationaux sur l’insecte figurent dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Sartrouville, six logements types et le traitement des punaises de lit qui leur va',
    intro: 'Du Vieux-Pays aux Indes, les murs changent, les cachettes aussi. Ces situations types vous aident à décrire la vôtre au téléphone.',
    lignes: [
      { l: 'Pavillon des Dix-Arpents, deux niveaux', risque: 'Chambres de l’étage, nez de marche, placard du palier', methode: '**Neige carbonique** sur les lits, vapeur dans l’escalier', preparer: 'Écrire le nom de chaque dormeur sur la porte des chambres' },
      { l: 'Maison de village du Vieux-Pays', risque: 'Planchers en bois, mur commun avec la maison voisine', methode: '**Vapeur sèche** le long du mitoyen, froid sur la literie', preparer: 'Dégager le mur partagé sur toute sa longueur' },
      { l: 'Appartement familial aux Indes', risque: 'Lits superposés, armoires pleines, gaine de la salle d’eau', methode: 'Protocole **mixte** quand plusieurs chambres sont prises', preparer: 'Signaler au bailleur, trier d’abord ce qui touche les lits' },
      { l: 'Deux-pièces récent, avenue Maurice-Berteaux', risque: 'Tête de lit fixée, coffre sous sommier, canapé d’angle', methode: 'Froid seul si l’alerte est donnée tôt', preparer: 'Vider le coffre et l’ouvrir en grand' },
      { l: 'Chambre d’adolescent dans les combles', risque: 'Lambris, poutre habillée, matelas au sol', methode: 'Vapeur dans les joints, contrôle de l’étage du dessous', preparer: 'Relever le matelas, libérer le bas de la pente' },
      { l: 'Sous-sol aménagé pour les invités', risque: 'Convertible, sacs de couchage, couvertures empilées', methode: 'Traité avec le reste de la maison si une trace apparaît', preparer: 'Noter la date du dernier invité et laisser tout sur place' },
    ],
    fin: 'Seules les pièces concernées entrent dans le devis. Un studio démarre à 290 € TTC ; pour une maison, la fourchette dépend du nombre de couchages et de l’ancienneté du problème, deux points détaillés sur la page [prix punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Maison ou immeuble à Sartrouville : le guide des punaises de lit pour toute la famille',
    intro: 'On entre dans une ville pavillonnaire par la grille du jardin, et l’insecte par la valise, le lit pliant ou le canapé d’une annonce. Tour du propriétaire.',
    blocs: [
      {
        t: 'Retour de vacances : ouvrir les valises avant d’ouvrir les volets',
        paras: [
          'Toute la famille descend de voiture, il est tard, les bagages finissent sur les lits. C’est l’instant à corriger. Dans une maison, vous avez un avantage que n’a pas l’occupant d’un studio : une pièce sans dormeur. Une buanderie, une entrée carrelée ou une salle d’eau deviennent le **sas du retour**. Les valises y restent, fermées, jusqu’au lendemain matin.',
          'Videz-les une par une. Tout ce qui est lavable part à 60 °C, y compris les vêtements jamais portés. Les chaussures se tapent semelle contre semelle au-dessus d’un drap blanc, la trousse de toilette se retourne. Inspectez ensuite la valise elle-même, coutures et logement de la poignée télescopique, avant de la ranger loin des chambres.',
          'Si vous avez été piqué là-bas, ne concluez pas que vous en avez rapporté. Marquez la date sur le calendrier de la cuisine et surveillez les lits pendant un mois environ. Un signe confirmé dans ce délai désigne le voyage, et une seule chambre à traiter. L’article [comment attrape-t-on des punaises de lit](/blog/comment-attrape-t-on-des-punaises-de-lit) passe en revue les autres portes d’entrée.',
        ],
      },
      {
        t: 'De l’appartement au pavillon : ne pas offrir une maison entière à trois insectes',
        paras: [
          'Le parcours est classique : un deux-pièces près de la place des Fusillés, un enfant, puis une maison à la Vaudoire ou à la Croix Blanche. On passe de deux pièces à six, et l’on emporte tout. Si une petite colonie vivait dans l’appartement sans avoir été reconnue, elle gagne des chambres, un escalier, des combles, et du silence pour s’installer.',
          'Le tri d’avant-déménagement est donc aussi un contrôle sanitaire. Le soir où vous démontez le lit, étalez un drap clair dessous, dévissez au-dessus, regardez ce qui tombe. Faites de même avec le canapé, une fois couché sur le dos. Une trace ? **On appelle avant de charger**. Un traitement des punaises de lit dans un deux-pièces à moitié vide coûte moins de fatigue que dans six pièces fraîchement meublées.',
          'Côté maison achetée, demandez au vendeur quelles pièces servaient à dormir, sous-sol et combles compris. Visitez-les lampe en main avant la remise des clés. Une ancienne chambre transformée en bureau garde ses fentes de plinthe, et une punaise adulte y tient plusieurs mois sans repas. Vous saurez au moins où poser les lits en premier, et où attendre un peu. Les premières semaines, laissez chaque pièce remplir un seul rôle : on dort dans les chambres, on déballe au salon, on stocke au garage. Une maison où les usages sont clairs se surveille d’un coup d’œil.',
        ],
      },
      {
        t: 'Aux Indes, à la Marinière, aux Trembleaux : quand l’escalier compte plus que l’appartement',
        paras: [
          'Dans les immeubles du Plateau, qu’ils soient HLM ou en copropriété, une même colonne de salles d’eau dessert plusieurs familles. L’insecte n’a pas besoin d’ascenseur : un passage de tuyau mal rebouché suffit. Notre question n’est donc pas seulement « qui est piqué ? », mais « **qui dort de l’autre côté de ce mur ?** ».',
          'Les locataires HLM de la ville sont dans leurs murs depuis 17,1 ans en moyenne. Ils connaissent leurs voisins, et c’est une chance. Une conversation sur le palier fait gagner plus de temps qu’une affiche. Choisissez le moment, montrez ce que vous avez trouvé, proposez d’envoyer un seul courrier à plusieurs signatures : le bailleur mesure ainsi l’étendue dès la première lettre.',
          'Un propriétaire bailleur ou un syndic peut nous confier la visite des logements voisins le même matin. Chacun reçoit la même fiche de préparation, avec la même date. Cette coordination évite le jeu de cache-cache où le troisième étage est traité en mars, le quatrième en mai, et le troisième de nouveau en juin. Un simple tableau partagé, étage par étage, avec trois cases (vu, traité, revu), suffit à garder le fil entre les occupants, le gardien et le technicien. Le [guide pour le logement social](/blog/punaises-de-lit-hlm-logement-social) reprend la marche à suivre, courrier compris.',
        ],
      },
      {
        t: 'La chambre partagée des enfants : lits superposés, veillées et copains du samedi',
        paras: [
          'Un lit superposé offre à l’insecte des dizaines d’abris en métal ou en pin : tubes creux, embouts de plastique, perçages jamais utilisés. Commencez par le couchage du bas, plus proche du sol et de la plinthe. Retirez les embouts, passez la lampe, regardez les lattes du haut par en dessous, allongé comme l’enfant.',
          'Vient ensuite le copain du samedi, avec son sac de couchage. Personne ne va fouiller les affaires d’un invité de dix ans. Prêtez plutôt une couette de la maison, posez les sacs sur le carrelage de l’entrée, lavez la housse le lendemain. La règle vaut pour tout le monde, donc elle ne vexe personne, et elle marche aussi dans l’autre sens quand votre enfant dort ailleurs.',
          'Si une punaise est trouvée dans cette chambre, gardez les enfants dans leur lit, même si la tentation de les coucher au salon est forte. Expliquez-leur sans noircir : c’est un insecte qui se cache, il ne transmet **pas de maladie connue**, des gens viennent s’en occuper. Le froid traite matelas, barrières et peluches, sans produit dans la pièce. Les marques sur la peau sont décrites dans [piqûres de punaises de lit](/blog/piqures-de-punaises-de-lit).',
        ],
      },
      {
        t: 'Meubler un premier logement avec les annonces du quartier',
        paras: [
          'Les 25 à 39 ans sont 11 468 à Sartrouville, l’âge où l’on équipe un appartement avec un budget serré. Les annonces entre particuliers rendent service, à condition d’aller chercher l’objet avec les bonnes questions. Dans quelle pièce était ce meuble ? Pourquoi le vendez-vous ? Puis-je le retourner ? Un vendeur de bonne foi répond aux trois sans hésiter.',
          'Classez vos envies. Une table, une étagère en métal, un luminaire : faible enjeu. Un bois de lit, un chevet, une commode : examen complet, tiroirs sortis, dos décollé du mur. Un matelas, un sommier garni, un fauteuil à ressorts : **on laisse passer**. L’économie réalisée ne pèse rien face à un logement à traiter, et aucun regard ne traverse une mousse.',
          'Une fois l’objet accepté, ne le montez pas dans la chambre. Il attend un jour dans l’entrée ou sur un balcon, sur un drap clair, et vous l’éclairez de nouveau à la nuit tombée, quand l’insecte bouge. Un point noir au fond d’un tiroir, une peau vide dans un angle ? Prenez la photo, emballez le meuble et demandez-nous ce qu’il vaut mieux en faire. Notre page [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit) montre les points à viser.',
        ],
      },
      {
        t: 'Les pièces qui dorment onze mois sur douze',
        paras: [
          'Presque chaque pavillon a la sienne : la chambre du fils parti, le canapé-lit du sous-sol, la mezzanine des cousins. On y entre pour poser un carton, on en ressort sans allumer. Quand une infestation revient après des mois de calme, c’est vers ces pièces que nous nous tournons d’abord, car l’adulte y supporte un long jeûne.',
          'Donnez-leur un rendez-vous fixe, au changement d’heure par exemple. Deux fois par an, on retire les draps, on soulève le matelas, on regarde les quatre angles et le dos de la tête de lit. Cinq minutes par couchage. Glissez un drap blanc uni sur le lit entre deux visites : le moindre point sombre y saute aux yeux.',
          'Avant l’arrivée d’invités, refaites ce tour ; après leur départ, refaites-le encore. Rangez oreillers et plaids dans une housse à fermeture, loin du sol. Si vous stockez au garage la literie d’un proche, demandez-vous d’où elle vient et combien de temps elle va rester. Un matelas en attente contre un mur est une réserve à la portée de toute la maison, et le froid d’une nuit de janvier n’y change rien.',
        ],
      },
      {
        t: 'Assistante maternelle, grands-parents, baby-sitter : les siestes ailleurs',
        paras: [
          'L’enfant dort à la maison la nuit et chez quelqu’un d’autre le midi. Un lit parapluie passe d’une adresse à l’autre, une turbulette voyage dans un cabas, un doudou connaît trois maisons. Ce petit matériel échappe aux contrôles, parce qu’on le croit trop léger pour abriter quoi que ce soit. Pourtant, les coutures d’un matelas pliant offrent exactement la largeur qu’il faut.',
          'Mettez-vous d’accord sur un échange simple et réciproque. Chacun garde son propre linge de sieste, lavé chaque semaine à 60 °C. Le lit pliant se déplie sur un sol clair et se regarde aux pliures. Et si l’un des foyers découvre un insecte, il prévient l’autre le soir, par un message neutre avec photo. Un mot franc épargne trois semaines de suppositions.',
          'Chez les grands-parents, faites ce contrôle vous-même, sous couvert de changer les draps. Une urgence existe quand un tout-petit est piqué chaque nuit : dites-le dès la première phrase, avec l’âge de l’enfant, et nous choisissons la méthode en conséquence. La chambre du bébé se traite par la [neige carbonique](/services/cryogenie-punaises-de-lit) ou la vapeur sèche, sans insecticide autour du lit.',
        ],
      },
      {
        t: 'Dix ans dans la même chambre : le lit que l’on n’a jamais retourné',
        paras: [
          'Un couple s’installe, choisit la place du lit, pousse l’armoire contre le mur. Dix ans plus tard, rien n’a changé de position, et l’aspirateur s’arrête toujours au même endroit. Plus de la moitié des ménages sartrouvillois sont dans ce cas d’ancienneté. Quand une punaise arrive dans un décor aussi stable, elle dispose d’une adresse sûre.',
          'Bloquez une demi-heure un samedi. À deux, relevez le matelas contre le mur, retournez le sommier, regardez les agrafes de la toile de dessous. Si cette toile est percée, éclairez par l’ouverture. Tirez les chevets, sortez leurs tiroirs, passez la lampe derrière la tête de lit. Terminez par la prise électrique, sans la démonter : un simple regard au ras du cache suffit.',
          'Vous ne trouvez rien ? Vous avez gagné un point de comparaison. Prenez une photo de chaque angle du matelas et gardez-la. Dans six mois, une ombre nouvelle se verra tout de suite. Vous trouvez quelque chose ? **Remettez tout en place** et écrivez-nous. Un lit défait, des planches au couloir et un matelas sur le palier compliquent la visite au lieu de l’avancer.',
          'Le renouvellement du matelas pose enfin une question de calendrier. Changez-le après le traitement, jamais avant : le neuf poserait ses coutures sur un sommier encore occupé, et serait à reprendre à son tour. Dans bien des chambres, l’ancien peut d’ailleurs rester en service une fois traité sur place, sous une housse zippée.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Sartrouville : six dates pour en finir avec les punaises de lit dans une maison',
    intro: 'Situation type : un pavillon de cinq pièces à la Plaine, quatre personnes, des marques chez l’aîné depuis trois semaines.',
    etapes: [
      { t: 'Le relevé', x: 'Avant même d’appeler, notez qui dort où et depuis quand chacun se gratte. Ajoutez deux photos : l’insecte ou la tache, puis la chambre entière.' },
      { t: 'L’échange', x: 'Au 07 68 07 72 19 ou par WhatsApp, nous confirmons l’espèce et listons les niveaux de la maison. Le devis suit, sans frais.' },
      { t: 'La veille', x: 'Le linge de lit sort de la machine à 60 °C et reste en sac. Escalier dégagé, lits tirés de quelques centimètres, combles accessibles.' },
      { t: 'La première visite', x: 'Tous les couchages sont inspectés, du sous-sol au dernier étage. Les pièces atteintes reçoivent le froid et la vapeur, les autres sont notées saines.' },
      { t: 'La deuxième visite', x: 'Dix à quinze jours ont passé, les derniers œufs ont éclos. Le technicien reprend les mêmes chambres, puis rouvre celles jugées douteuses.' },
      { t: 'Un an de recul', x: 'L’attestation en main, vous profitez de la garantie. Le traitement des punaises de lit est derrière vous, et un simple tour mensuel des lits suffit ; au premier doute, une photo rouvre le dossier.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise contre les punaises de lit à Sartrouville : les bonnes questions, dans l’ordre',
    intro: 'Le devis d’un traitement des punaises de lit peut varier, pour une même maison, selon ce qu’on y met. Six questions suffisent pour comparer ce qui est comparable.',
    criteres: [
      { t: '« Quelles pièces sont comptées ? »', x: 'Le document doit nommer les chambres traitées et celles simplement contrôlées. Une ligne unique « maison complète » ne vous apprend rien.' },
      { t: '« Le second passage, c’est en plus ? »', x: 'Chez nous, non : les deux visites forment un seul prix, espacées de dix à quinze jours.' },
      { t: '« Quand saurai-je le montant ? »', x: 'Avant le déplacement. Studio et T1 commencent à **290 € TTC**, tout le reste reçoit un devis gratuit établi sur vos photos et vos réponses.' },
      { t: '« Qui vient, avec quel certificat ? »', x: 'Un technicien titulaire du **Certibiocide**. Toute société de désinsectisation qui emploie un produit professionnel doit pouvoir vous le montrer.' },
      { t: '« Et la chambre du petit ? »', x: 'Un exterminateur habitué aux familles propose le froid ou la vapeur pour un lit d’enfant, puis explique pourquoi.' },
      { t: '« Que me reste-t-il à la fin ? »', x: 'Une attestation datée et une garantie écrite d’un an. Rangez-les avec les papiers de la maison, elles serviront le jour d’une vente.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles venir du jardin ?', a: 'Non. La punaise de lit vit à l’intérieur, près d’un dormeur, et n’a rien à faire dans une haie ou un potager. Si vous en trouvez dans la maison, cherchez plutôt un voyage, un invité ou un meuble récent. Les punaises que l’on croise au jardin appartiennent à d’autres espèces ; une photo nous permet de vous répondre.' },
    { q: 'Faut-il déplacer la voiture ou la contrôler après un trajet avec un meuble infesté ?', a: 'Contrôlez-la, oui : coffre, tapis et coutures des sièges où le meuble a reposé. Passez l’aspirateur, puis jetez le sac fermé. Une voiture n’est pas un lieu où l’on dort, elle retient donc mal l’insecte, mais elle peut en déposer un à la maison. Notre article sur les [punaises de lit en voiture](/blog/punaises-de-lit-voiture) donne les points à regarder.' },
    { q: 'Mon pavillon est mitoyen : dois-je avertir la maison d’à côté ?', a: 'Oui, c’est utile si un lit est placé contre le mur partagé ou si les planchers communiquent. Dites simplement qu’un traitement est prévu et suggérez un coup de lampe sous les matelas. Dans une maison entourée de son jardin, le risque vient plutôt des objets échangés : couvertures, lit d’appoint, fauteuil.' },
    { q: 'Combien de couchages faut-il traiter dans une maison de cinq pièces ?', a: 'Seulement ceux où une trace est trouvée, plus les points de passage voisins. Tous les lits sont en revanche inspectés, même le canapé du sous-sol. C’est pourquoi nous vous demandons qui dort où avant de chiffrer. Prévenir tôt réduit la liste, car les occupants n’ont pas encore changé de chambre pour fuir les piqûres.' },
    { q: 'Peut-on faire des travaux dans les combles pendant le traitement ?', a: 'Mieux vaut attendre la fin des deux passages. Déposer un lambris ou une cloison peut déplacer des insectes vers l’étage inférieur et compliquer le contrôle. Si le chantier est déjà prévu, dites-le lors de l’appel : nous inspectons la pièce avant l’arrivée des artisans, puis nous calons la seconde visite avec vous.' },
    { q: 'Un propriétaire peut-il anticiper avant de louer sa maison à Sartrouville ?', a: 'Oui, et il y a intérêt, puisque le logement doit être remis exempt de nuisibles. Faites le tour des chambres une fois les meubles sortis, puis prenez des photos datées des plinthes et des placards. En cas d’incertitude, une détection canine est possible sur devis. Le futur locataire et vous partez alors du même constat.' },
  ],
}
export default plus
