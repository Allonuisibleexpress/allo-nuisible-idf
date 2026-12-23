import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75106',
  signes: {
    titre: 'Saint-Germain, Odéon, Luxembourg : les traces de punaises de lit à savoir lire dans le 6e',
    intro: 'Un grand appartement rassure par son ordre. Or l’insecte ne craint ni la cire ni les housses repassées. Ouvrez les rideaux, choisissez la chambre la moins utilisée et comparez avec ces six vues.',
    items: [
      'Aplatie comme une pièce usée, elle disparaît dans la feuillure d’un **lit bateau** ou sous la baguette d’un sommier recouvert de coutil.',
      'Plus claires, plus vives, elles quittent rarement les abords du matelas. Une feuille de papier glissée dans la couture en fait sortir une ou deux.',
      'Des perles minuscules, tournées dans le même sens. Le dos d’un **cadre accroché au-dessus du lit** et l’envers d’une étiquette de literie en gardent la trace.',
      'Sur un drap de lin ancien, elles semblent brodées. Cherchez aussi une ombre pointillée le long du papier peint, à l’endroit où le montant touche le mur.',
      'Elles arrivent parfois plusieurs jours après le repas de l’insecte. La date du bouton n’est donc pas toujours celle de la rencontre : remontez votre agenda d’une semaine ou deux.',
      'Le foyer ne ressemble pas à une fourmilière : c’est une tache sombre, serrée, immobile en plein jour. On l’éclaire, on la montre, on ne la brosse pas.',
    ],
  },
  chiffres: {
    titre: 'Neuf données Insee qui dessinent le risque de punaises de lit à Paris 6e',
    intro: 'Grandes surfaces, habitants âgés, étudiants, chambres d’hôtel : rarement un territoire aussi petit réunit des façons d’habiter aussi éloignées. Chacune a son lit oublié.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '3 856, soit 17,3 %', x: 'Une chambre fermée depuis le départ des enfants reste une chambre. Elle entre dans l’inspection comme les autres.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '21,7 ans', x: 'Après deux décennies, certains lits n’ont plus été déplacés. C’est derrière eux qu’il faut regarder d’abord.' },
      { i: 'Habitants de 65 ans ou plus', v: '6 746 de 65 à 79 ans, 3 459 de 80 ans ou plus', x: 'Un habitant sur quatre a dépassé 65 ans. La préparation doit pouvoir se faire à deux, sans porter de charge.' },
      { i: 'Habitants de 15 à 24 ans', v: '7 580, soit 18,8 %', x: 'À l’autre bout de l’escalier, des lits d’une place et des valises qui servent d’armoire.' },
      { i: 'Hôtels au 1er janvier 2026', v: '105 hôtels, 3 743 chambres', x: 'Une centaine d’adresses sur un territoire modeste : des voisins de palier du monde entier, renouvelés chaque nuit.' },
      { i: 'Résidences secondaires et occasionnelles', v: '6 792, contre 1 427 en 1968', x: 'Presque cinq fois plus en cinquante-cinq ans. On y vient quelques semaines, on y laisse des draps toute l’année.' },
      { i: 'Couples sans enfant', v: '5 242, soit 23,6 % des ménages', x: 'Deux dormeurs, deux peaux : quand un seul se plaint, l’autre peut être piqué sans le savoir.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '3 519, soit 15,8 %', x: 'Moins de mouvement que chez les voisins du 5e, mais un renouvellement réel au moment des rentrées et des ventes.' },
      { i: 'Logements achevés avant 1919', v: '14 521, soit 65,3 %', x: 'Placards sous tenture, alcôves, portes dérobées : autant à éclairer, surtout près d’un lit.' },
    ],
    note: 'Références : Insee, recensement de la population 2023 et hébergements touristiques au 1er janvier 2026. Un pourcentage de grands logements ou de résidences secondaires n’équivaut pas à un taux d’infestation. Pour ce dernier sujet, reportez-vous au [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit dans le 6e : le bon traitement, de la chambre d’étudiant à l’appartement du Luxembourg',
    intro: 'Cherchez la ligne la plus proche de votre intérieur. Si deux lignes vous correspondent, dites-le au téléphone : cela arrive dans les appartements partagés entre plusieurs générations.',
    lignes: [
      { l: 'Grand appartement près du Luxembourg', risque: 'Chambres inoccupées, placards sous tenture, lits jumeaux', methode: 'Inspection de toutes les chambres, **froid** sur les lits atteints', preparer: 'Ouvrir chaque pièce la veille, noter qui y a dormi' },
      { l: 'Hôtel de quelques étages à Saint-Germain', risque: 'Cadre au-dessus du lit, tête tapissée, plinthe', methode: '**Neige carbonique** et contrôle au-dessus, au-dessous', preparer: 'Conserver la fiche de séjour, isoler le linge' },
      { l: 'Logement à poutres vers la rue de Seine', risque: 'Alcôve, solives, tissu mural', methode: '**Vapeur sèche** dans le bois, froid sur le tissu tendu', preparer: 'Signaler les restaurations, dégager l’alcôve' },
      { l: 'Studio de rapport, rue de Buci', risque: 'Lit-banquette, paravent, coussins de sol', methode: 'Cryogénie du couchage et des assises', preparer: 'Laver les housses à 60 °C, bloquer les locations' },
      { l: 'Chambre louée chez un particulier', risque: 'Lit d’une place, valise, tapis du couloir', methode: 'Froid sur le lit, inspection des couchages du logeur', preparer: 'Prévenir le logeur le jour de la découverte' },
      { l: 'Appartement en travaux', risque: 'Lattes déposées, saignées, plinthes démontées', methode: 'Protocole **mixte** avant la fermeture des cloisons', preparer: 'Suspendre l’enduit et la peinture, protéger les gravats' },
    ],
    fin: 'Un studio ou un T1 ouvre droit au premier tarif : 290 € TTC pour un traitement des punaises de lit complet, avec ses deux passages compris. Un appartement de réception se chiffre selon les chambres réellement touchées, pas selon son prestige. Précisions sur la page [tarif des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Paris 6e : guide pour grands appartements, petits hôtels et projets d’achat',
    intro: 'Certaines pièces du 6e ne s’ouvrent qu’à Noël. D’autres changent d’occupant tous les matins. Entre les deux, sept situations à regarder de près.',
    blocs: [
      {
        t: 'Les chambres que l’on n’ouvre plus depuis le départ des enfants',
        paras: [
          'Au bout du couloir, la chambre de l’aîné a gardé ses affiches. Celle de la cadette sert de débarras chic : une table à repasser, deux valises, un lit fait. On y entre pour prendre une couverture. Puis un petit-fils y dort le temps d’un concours, un ami d’amis y passe trois nuits, et la porte se referme. Personne ne dira « nous avons eu des invités », car cela paraît lointain.',
          'Faites, deux fois par an, **la visite du propriétaire** au sens propre. Une lampe, un carnet, toutes les portes. Défaites chaque lit jusqu’au matelas, même celui qui semble intact. Regardez le mur derrière la tête, soulevez le tapis de chevet. Un lit inutilisé depuis dix mois n’attire pas l’insecte par lui-même, il peut simplement conserver celui qu’un visiteur a laissé.',
          'Profitez-en pour alléger. Un lit dont personne ne se sert peut être démonté, son matelas donné après contrôle ou évacué. Moins il y a de couchages, plus la surveillance est courte. Si vous découvrez des traces dans une pièce fermée, ne la condamnez pas en espérant affamer la colonie : une punaise adulte tient plusieurs mois sans repas, et le couloir est à deux mètres. Mieux vaut laisser la porte dans sa position habituelle, prévenir la famille et nous indiquer la date de la dernière nuit passée là. Une réponse approximative, « vers la Toussaint », nous aide déjà à savoir combien de générations ont pu se succéder dans ce lit.',
        ],
      },
      {
        t: 'Visiter un appartement à vendre avec l’œil d’un technicien',
        paras: [
          'Vous avez vingt minutes, un agent pressé et un parquet superbe. On regarde la lumière, l’étage, les charges. Personne ne regarde le lit, par pudeur. Vous n’avez pas besoin d’y toucher : observez le mur juste au-dessus, les angles du papier peint, la plinthe à hauteur d’oreiller. Des points sombres groupés se voient à un mètre, sans déplacer un coussin.',
          'Posez ensuite une question simple : « Le logement a-t-il déjà été traité contre des insectes, et quand ? » Demandez une réponse écrite. **Un traitement passé, attesté, n’est pas un défaut** ; une hésitation gênée appelle une seconde visite. Interrogez aussi la gardienne sur les logements voisins, elle en sait davantage qu’un dossier de diagnostics.',
          'Entre la promesse et l’acte, vous pouvez proposer une inspection à frais convenus, ou une [détection canine](/blog/detection-canine-punaises-de-lit) sur devis si l’appartement est vaste. Et si le bien est vendu meublé, exigez que les matelas partent. Hériter d’une commode est un plaisir, hériter d’un sommier de trente ans relève du pari. Le jour des clés, refaites le tour, seul, avant l’arrivée des déménageurs.',
        ],
      },
      {
        t: 'Vingt-trois heures quarante, un client descend à la réception en chaussettes',
        paras: [
          'Le veilleur est seul. Devant lui, un homme montre son poignet et la photo d’un insecte. Dans un petit hôtel, cette scène se joue sans directeur, sans gouvernante, sans consigne. Tout dépend alors d’une feuille rangée dans un tiroir, ou de son absence. Rédigez-la cette semaine, elle tient en six lignes.',
          'Première ligne : croire le client et le remercier. Deuxième : demander la photo et l’heure. Troisième : proposer une autre chambre, **ni mitoyenne ni sur la même colonne**, avec un pyjama ou un peignoir propre. Quatrième : ses affaires restent dans des sacs fermés, étiquetés, jusqu’au matin. Cinquième : la chambre quittée est verrouillée en l’état, fenêtre close, lit défait. Sixième : le nom de la personne à appeler au réveil.',
          'Le lendemain, la direction prend le relais avec des éléments propres, et nous aussi. Un veilleur qui a bien agi évite le pire, c’est-à-dire le client relogé dans la chambre contiguë. Remerciez-le publiquement. Les hôtels qui souhaitent installer un suivi trouveront nos formules sur la page [professionnels](/professionnels), et leurs équipes de nuit méritent d’être associées dès le début.',
        ],
      },
      {
        t: 'Parquet ouvert, cloison tombée : traiter avant, pendant ou après les travaux ?',
        paras: [
          'Rénover un appartement ancien, c’est ouvrir des endroits fermés depuis un siècle. Le menuisier soulève une lame, l’électricien creuse une saignée, et quelqu’un remarque des peaux vides au fond d’une fente. Le chantier s’arrête, tout le monde se regarde. Bonne nouvelle : **jamais l’accès n’a été aussi facile**. Mauvaise nouvelle : jamais il n’a été aussi facile d’en emporter ailleurs.',
          'L’ordre idéal est le suivant. D’abord l’inspection, avant la démolition, tant que les cachettes sont intactes. Ensuite le premier passage, puis les travaux bruyants. Le second passage intervient dix à quinze jours après, avant les enduits. Les finitions viennent en dernier. Prévenez l’architecte de ce calendrier : deux semaines d’avance valent mieux qu’un placard neuf à redéposer.',
          'Pensez aux ouvriers. Vestes posées sur le lit, sacs dans la chambre, matelas utilisé comme table : le chantier crée des contacts que l’on n’imagine pas. Réservez-leur une pièce sans couchage. Les gravats de la zone atteinte se ferment dans des sacs résistants au lieu de rester en tas dans la cour. Un traitement des punaises de lit bien placé dans le planning ne retarde presque rien. Gardez enfin quelques photos des murs ouverts, avec un mètre dans le cadre. Le jour où une question se posera sur une cloison refermée, vous saurez ce qu’il y a derrière sans la percer, et le futur acquéreur aussi.',
        ],
      },
      {
        t: 'Vendredi soir vers la maison de famille, dimanche soir retour : les punaises en week-end',
        paras: [
          'La voiture est chargée le vendredi à dix-huit heures. Les mêmes sacs, le même panier du chien, les mêmes oreillers « parce que ceux de là-bas sont trop mous ». Deux jours plus tard, tout remonte au troisième étage. Quand on partage sa vie entre un appartement et une maison, on possède en réalité un seul logement, coupé en deux par une autoroute.',
          'Cela change la recherche. Si des traces apparaissent du côté de Notre-Dame-des-Champs, inspectez aussi la chambre du premier là-bas, et le coffre de la voiture entre les deux. **Arrêtez surtout les oreillers voyageurs** : laissez-en un jeu dans chaque maison. Les sacs en toile lavables remplacent les valises molles, et passent en machine une fois par mois.',
          'Côté organisation, les deux adresses doivent être traitées à des dates voisines, chacune par une entreprise qui peut s’y rendre. Entre les passages, voyagez léger, avec du linge sorti d’un sac fermé. Et prévenez les cousins qui utilisent la maison en alternance. Le véhicule, lui, pose moins de problèmes qu’on ne le croit ; l’article sur [les punaises en voiture](/blog/punaises-de-lit-voiture) explique quand s’en occuper.',
        ],
      },
      {
        t: 'Louer une chambre chez quelqu’un : deux gênes, une seule solution',
        paras: [
          'Une veuve loue la chambre du fond à un élève de classe préparatoire. Ils partagent la cuisine, se croisent le matin, se vouvoient. Lui découvre une punaise en novembre et n’ose rien dire, de peur de perdre la chambre. Elle a remarqué des marques sur ses chevilles et n’ose rien dire non plus, de peur de le vexer. Trois semaines de politesse, et deux lits au lieu d’un.',
          'Prévoyez la phrase dès l’accueil : « Si l’un de nous voit un insecte, il le dit à l’autre dans la journée. » Montrez la photo d’une punaise, comme on montre le compteur d’eau. **Personne n’a à prouver son innocence.** Le jeune homme a peut-être voyagé, la logeuse a peut-être reçu sa sœur ; l’important est de regarder les deux chambres le même jour.',
          'Pour le paiement, la logique est celle d’un logement loué : le propriétaire fournit une chambre exempte de nuisibles. Le locataire, lui, prépare son linge et laisse l’accès. Choisissez un horaire en dehors des révisions, et profitez du passage pour demander au technicien ce qu’il recommande pour le lit. Vous repartirez avec les mêmes informations tous les deux, ce qui évite les malentendus du dîner.',
        ],
      },
      {
        t: 'La penderie dos à dos avec le lit',
        paras: [
          'Dans les chambres bourgeoises, un placard occupe toute la longueur du mur, et la tête de lit s’appuie contre sa cloison. D’un côté, un dormeur. De l’autre, des manteaux, des housses, des boîtes à chapeaux. Une mince épaisseur de bois les sépare, percée pour le passage d’une applique ou d’un interrupteur. L’insecte voit là une seule et même pièce.',
          'Examinez donc le fond du placard à hauteur de matelas. Écartez les vêtements, cherchez des points noirs autour du trou de l’applique, regardez sous la tablette basse. Les housses en tissu se retournent. **Les cintres en bois fendu et les embauchoirs garnis de feutre** complètent la liste, on y pense rarement. Inutile en revanche de vider les étagères du haut si le bas est net.',
          'Si le placard est concerné, tout ne part pas au pressing. Triez en trois lots : ce qui se lave à 60 °C, ce qui supporte le congélateur à −20 °C pendant 72 heures au moins, ce qui ne supporte rien et reste pour le technicien. Un vison de grand-mère, une robe perlée, un uniforme : isolez-les sous housse fermée et signalez-les, plutôt que de tenter une bombe insecticide.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un cinq-pièces type du Luxembourg face aux punaises de lit : six étapes, de décembre à décembre',
    intro: 'Imaginons un couple de retraités. Leur petite-fille a dormi dans l’ancienne chambre d’enfant à Noël et s’est plainte le troisième matin.',
    etapes: [
      { t: 'La conversation', x: 'Au téléphone, nous retraçons les nuits : qui, où, combien de temps. Deux photos arrivent par WhatsApp et confirment l’insecte.' },
      { t: 'Le chiffrage', x: 'Le devis gratuit distingue la chambre atteinte et les pièces à contrôler. Le couple connaît la somme avant de fixer un horaire.' },
      { t: 'L’aide d’un proche', x: 'Leur fils vient un après-midi : draps à 60 °C, valises fermées, passage dégagé. Aucune armoire lourde n’est déplacée.' },
      { t: 'La visite complète', x: 'Cinq portes ouvertes, trois lits inspectés, un seul foyer trouvé. Froid sur le matelas, vapeur dans le bois de lit et sous la plinthe.' },
      { t: 'La vérification', x: 'Dix à quinze jours s’écoulent. Le technicien recommence au même endroit, puis regarde les deux lits voisins, restés indemnes.' },
      { t: 'Jusqu’au Noël suivant', x: 'La garantie d’un an ramène la famille à la même période. Avant l’arrivée des petits-enfants, un tour de lampe confirme que tout va bien.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un traitement des punaises de lit dans le 6e ? Six preuves à réclamer',
    intro: 'Une plaquette élégante ne tue aucun insecte. Demandez plutôt des éléments que l’on peut lire, vérifier, conserver.',
    criteres: [
      { t: 'Preuve de prix', x: 'Un devis chiffré avant déplacement. Notre premier tarif est de **290 € TTC** pour un studio ou un T1, et les grandes surfaces sont étudiées gratuitement.' },
      { t: 'Preuve de compétence', x: 'Le certificat **Certibiocide** du technicien, à son nom, encore valable. Un exterminateur le présente sans se faire prier.' },
      { t: 'Preuve de tact', x: 'Votre interlocuteur accepte-t-il de se garer discrètement, de prévenir la gardienne, de respecter un horaire de sieste ? Notez ses réponses.' },
      { t: 'Preuve de méthode', x: 'Demandez pourquoi une chambre sera traitée et une autre seulement contrôlée. L’explication doit tenir debout sans vocabulaire savant.' },
      { t: 'Preuve de suivi', x: 'Une société de désinsectisation sérieuse inscrit les deux passages compris sur le devis, avec l’écart prévu entre les dates.' },
      { t: 'Preuve de fin', x: 'L’attestation indique les pièces traitées et la garantie d’un an. Elle servira lors d’une vente, d’une location ou d’une succession.' },
    ],
  },
  faq: [
    { q: 'Peut-on demander une inspection avant d’acheter un appartement ?', a: 'Oui, avec l’accord du vendeur, entre l’offre et la signature de l’acte. L’inspection visuelle suffit pour un petit logement. Dans un grand appartement meublé, la détection canine est possible sur devis. Faites inscrire dans l’échange qui paie la visite et ce qui se passera si des punaises sont trouvées. Votre notaire peut formuler cette clause.' },
    { q: 'Une chambre fermée six mois peut-elle encore contenir des punaises ?', a: 'Oui. Les adultes supportent un long jeûne, et la durée augmente quand la pièce est fraîche. Condamner la porte n’est pas un traitement. Ouvrez, éclairez le lit et les plinthes, puis faites confirmer vos observations. Si vous ne trouvez rien, protégez le matelas par une housse intégrale avant de remettre la chambre en service.' },
    { q: 'Faut-il attendre la fin de mes travaux pour faire traiter ?', a: 'Non, le traitement des punaises de lit gagne à être fait avant que les cloisons ne soient refermées. Les fentes ouvertes donnent un accès direct que l’on n’aura plus ensuite. Prévoyez le premier passage avant les démolitions importantes et le second avant l’enduit. Une peinture ou un vernis appliqués trop tôt masquent les traces et compliquent le contrôle.' },
    { q: 'Le panier du chien doit-il être traité comme un lit ?', a: 'Il doit être inspecté et lavé, surtout s’il se trouve dans votre chambre. La punaise ne vit pas sur l’animal, mais elle peut se cacher dans un coussin proche de votre lit. Passez la housse à 60 °C et examinez les coutures. Si c’est le chien qui se gratte, pensez plutôt aux puces : notre article sur les [différences entre piqûres](/blog/piqures-punaise-puce-ou-moustique-difference) vous aidera.' },
    { q: 'Que risque un tissu mural quand on traite une chambre ancienne ?', a: 'Avec le froid sec, il n’est ni mouillé ni imprégné. Signalez toutefois un tissu fragile, décollé ou restauré : le technicien adaptera sa distance et commencera par les bords. Les insectes se tiennent surtout le long des baguettes et derrière la tête de lit. Évitez les aérosols du commerce, qui tachent et font fuir la colonie sous la toile.' },
    { q: 'Notre veilleur de nuit peut-il appeler en urgence ?', a: 'Oui, il peut envoyer une photo sur WhatsApp au 07 68 07 72 19 dès le signalement. L’image est utile même si l’intervention se cale le lendemain. En attendant, il reloge le client loin de la chambre concernée, ferme celle-ci sans la nettoyer et garde le linge à l’intérieur. Ces trois gestes simplifient tout ce qui suit.' },
  ],
}
export default plus
