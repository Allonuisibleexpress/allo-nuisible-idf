import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94038',
  signes: {
    titre: 'Punaises de lit à L’Haÿ-les-Roses : six traces à identifier dans une chambre haÿssienne',
    intro: 'Un lit qui n’a pas quitté son mur depuis dix ans cache mieux ses occupants qu’un matelas posé hier. Tirez-le, éclairez de côté, puis comparez avec ces six images.',
    items: [
      'Brune, plate, longue de 5 à 7 mm, elle gonfle et rougit après son repas. Dans un pavillon proche de la **Roseraie**, vérifiez le cadre du lit d’amis autant que celui des parents.',
      'De 1,5 à 4,5 mm, couleur paille, avec un point rouge au milieu du ventre quand elles viennent de piquer. Suivez le passepoil du matelas d’enfant, du bout de l’ongle.',
      'Un millimètre à peine, blanc nacré, collé au support. Le bois brut des lattes et l’arrière d’une armoire jamais déplacée sont les premiers endroits où pointer la lampe.',
      'Ce sont des déjections de sang digéré. Dans un immeuble du **Jardin Parisien**, regardez l’angle entre la plinthe et la cloison, juste derrière l’oreiller.',
      'Des boutons au réveil, parfois en ligne, sur la peau restée à découvert. Un dormeur en porte vingt quand son voisin de lit n’en a aucun : comptez les nuits, pas les boutons.',
      'Adultes, mues et œufs mêlés dans un même recoin : la colonie est chez elle. Fermez la porte de la pièce, laissez tout en place et prenez deux photos nettes.',
    ],
  },
  chiffres: {
    titre: 'Une ville où l’on reste : ce que l’Insee dit du logement face aux punaises de lit à L’Haÿ-les-Roses',
    intro: 'Dans certaines communes, les punaises profitent des départs et des arrivées. Ici, le recensement montre plutôt des foyers installés de longue date. Cela change la recherche : moins de cartons à surveiller, davantage de placards, de greniers et de lits d’appoint à ouvrir.',
    lignes: [
      { i: 'Ménages présents depuis dix ans ou plus', v: '6 919, soit 53,3 %', x: 'Plus d’un foyer sur deux. Les meubles ont leurs habitudes, les punaises aussi : on commence par ce qui n’a pas bougé.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '20,1 ans', x: 'Deux décennies de souvenirs au sous-sol : ce qui y dort doit être trié avant de remonter dans une chambre.' },
      { i: 'Ancienneté moyenne des locataires HLM', v: '15,7 ans', x: 'Le voisin de palier est un visage connu. C’est un atout : on peut lui parler le soir de la découverte.' },
      { i: 'Installés depuis moins de deux ans', v: '1 106 ménages, soit 8,5 %', x: 'Peu de mouvements, mais chacun compte : le nouvel arrivant inspecte, l’ancien voisin signale.' },
      { i: 'Maisons', v: '3 549, soit 25,2 %', x: 'Une sur quatre environ. Deux niveaux, un sous-sol, un palier : l’inspection suit l’escalier.' },
      { i: 'Appartements', v: '10 242, soit 72,7 %', x: 'Le contrôle d’un appartement touché s’étend aux logements du dessus, du dessous et des côtés.' },
      { i: 'Résidences principales de 1946 à 1970', v: '5 135, soit 39,9 %', x: 'Après un demi-siècle de travaux successifs, un trou de tuyau rebouché à moitié n’a rien de rare : éclairez-les un par un.' },
      { i: 'Familles monoparentales', v: '1 979, soit 15,3 % des ménages', x: 'Elles étaient 1 477 en 2012. Quand l’enfant a deux chambres, les deux se contrôlent.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'Les invités dorment donc chez leurs hôtes : le canapé du salon joue le rôle de la chambre d’hôtel.' },
    ],
    note: 'Source : Insee, recensement 2023 pour les logements et les ménages, 1er janvier 2026 pour les hôtels. Ces nombres parlent d’habitat, ils ne comptent aucune infestation. Les données sur l’insecte lui-même sont rassemblées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à L’Haÿ-les-Roses : votre logement, votre traitement',
    intro: 'Entre une tour et un pavillon jumelé, l’insecte garde les mêmes besoins : un dormeur, une fente, de l’obscurité. Ce sont les fentes qui changent. Voici six cas types.',
    lignes: [
      { l: 'Pavillon habité depuis vingt ans', risque: 'Lit d’amis, armoires de famille, sous-sol aménagé', methode: '**Vapeur sèche** sur les bois, froid sur les matelas', preparer: 'Lister tous les couchages, même ceux qui ne servent plus' },
      { l: 'T4 familial aux Blondeaux', risque: 'Lits superposés, coffres à jouets, tapis', methode: '**Cryogénie** dans les chambres d’enfants', preparer: 'Mettre les peluches au congélateur à −20 °C, 72 h au moins' },
      { l: 'Appartement social à Lallier-Bicêtre', risque: 'Plinthes, passages de tuyaux, porte palière', methode: 'Protocole **mixte** et contrôle des voisins', preparer: 'Écrire au bailleur, garder une copie du message' },
      { l: 'Deux-pièces près de la ligne 14', risque: 'Lit coffre, valise de cabine, tête de lit', methode: 'Neige carbonique sur le couchage, vapeur autour', preparer: 'Vider le coffre du lit dans des sacs fermés' },
      { l: 'Maison ancienne du Centre', risque: 'Parquet, lambris, escalier en bois', methode: 'Vapeur lente dans les joints, insecticide ciblé si besoin', preparer: 'Dégager le pied des murs sur cinquante centimètres environ' },
      { l: 'Logement attribué lors d’un relogement', risque: 'Meubles transportés, placards laissés par l’occupant précédent', methode: 'Contrôle à vide, puis traitement du mobilier suspect', preparer: 'Demander à visiter seul, lampe en main, avant le camion' },
    ],
    fin: 'Un logement à cheval sur deux lignes n’a rien d’étonnant : beau-père au rez-de-chaussée, studio loué au sous-sol, par exemple. Racontez-nous la distribution des pièces, nous établissons un seul devis pour l’ensemble. La grille est expliquée sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Se protéger des punaises de lit à L’Haÿ-les-Roses quand on habite ici depuis longtemps',
    intro: 'Sept situations tirées de la vie d’une commune de familles installées, où l’insecte entre moins par le déménagement que par le visiteur, le grenier ou le cartable.',
    blocs: [
      {
        t: 'Vingt ans dans la même maison : commencez par la pièce où personne ne dort',
        paras: [
          'Un propriétaire haÿssien occupe son logement depuis 20,1 ans en moyenne. En deux décennies, une chambre d’enfant devient bureau, puis débarras, puis chambre d’amis trois soirs par an. C’est là que l’on trouve un sommier hérité, deux matelas empilés, une malle de draps. Si une punaise arrive dans les bagages d’un cousin, elle y reste au calme jusqu’à la visite suivante.',
          'Faites un inventaire simple, étage par étage. Combien de surfaces accueillent un dormeur au moins une fois dans l’année ? Comptez le clic-clac, le lit de camp, le fauteuil du grand-père. Affichez le total dans un placard, il surprend toujours. Cette liste a une valeur : le jour où un doute survient, elle évite d’oublier le seul meuble qui relancerait l’affaire. Elle nous sert aussi à chiffrer juste un traitement des punaises de lit, sans découvrir une pièce sur place.',
          'Ne videz pas tout pour autant. Un grenier plein n’attire pas les punaises : elles cherchent un corps endormi, et un carton de vaisselle ne les intéresse pas. Trier un samedi entier les objets qui n’ont jamais approché un lit fatigue pour rien. Gardez votre énergie pour les textiles et les cadres en bois. L’article [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit) montre l’ordre à suivre autour d’un couchage.',
        ],
      },
      {
        t: 'Pas d’hôtel dans la commune : votre salon tient l’accueil',
        paras: [
          'L’Insee ne recense aucun hôtel à L’Haÿ-les-Roses au 1er janvier 2026. Une communion, un anniversaire, un match à Paris : la famille venue de loin dort donc sur place. Rien de plus agréable, à condition de préparer le départ aussi bien que l’arrivée. L’hôte aussi peut transmettre une punaise à son invité, et le visiteur rentrerait alors avec elle sans que personne ne l’ait voulu.',
          'Réservez un endroit aux bagages, loin du lit : carrelage de l’entrée, baignoire vide, chaise métallique. Proposez un portant plutôt qu’une armoire. Dites-le avec le sourire, comme on indique où poser ses chaussures. Une housse blanche sur le matelas d’appoint rend le contrôle immédiat au moment de replier le lit.',
          'Le lendemain du départ, trois gestes suffisent. Les draps partent à 60 °C, le canapé s’ouvre en grand sous une lampe, et l’on note les dates du séjour au dos du calendrier. Des taches apparaissent un mois plus tard ? Vous saurez quelle nuit regarder, et qui prévenir en premier. Pour un convertible, le démontage pas à pas figure dans [punaises de lit dans un canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'Sorbiers, Vallée-aux-Renards, Jardin Parisien : une cage d’escalier qui se connaît',
        paras: [
          'Dans le parc social, l’ancienneté moyenne atteint 15,7 ans. On sait qui garde les enfants de qui, qui possède une perceuse, qui a le double des clés. Ce lien vaut de l’or contre un insecte qui passe sous les portes. Encore faut-il l’utiliser dans le bon sens : **on partage l’information, pas les meubles ni les couvertures**.',
          'Au premier doute, frappez chez les quatre voisins les plus proches : même palier, dessus, dessous. Posez une question ouverte, par exemple « avez-vous des boutons au réveil en ce moment ? ». Relevez les réponses avec la date, puis adressez le tout à votre bailleur. Un gestionnaire qui reçoit un message clair, avec les étages concernés, organise plus vite une visite qu’après cinq appels séparés.',
          'Attention au dépannage entre amis. Garder l’enfant du troisième pendant le traitement part d’un bon sentiment ; accueillir son matelas ferait descendre le problème d’un étage. Prêtez plutôt une table, un repas, une machine à laver, avec le linge apporté dans un sac noué puis vidé d’un seul geste dans le tambour. Une urgence, un nourrisson ou une personne malade dans la montée ? Dites-le dans le message, l’ordre des visites peut en tenir compte. Nos conseils pour le [logement social](/blog/punaises-de-lit-hlm-logement-social) complètent cette marche à suivre.',
        ],
      },
      {
        t: 'Vendre ou acheter un pavillon haÿssien : une visite qui se fait aussi à genoux',
        paras: [
          'On regarde la toiture, la chaudière, l’orientation du jardin. Le bas des murs, rarement. Pourtant une maison vendue meublée, ou vidée à la hâte après une succession, mérite dix minutes d’attention dans chaque chambre. Une punaise adulte supporte plusieurs mois sans repas : la maison fermée depuis l’été n’est pas forcément déserte à Noël.',
          'Côté acheteur, visitez les chambres avec une lampe rasante et demandez depuis quand personne n’y dort. Des taches sombres groupées au ras d’une plinthe, des pellicules translucides dans une rainure de parquet : photographiez, puis posez la question par écrit. Mieux vaut un contrôle avant de poncer, peindre et livrer un lit neuf. Les travaux peuvent reboucher une fente, et enfermer aussi ce qui s’y trouve.',
          'Côté vendeur, l’attestation d’un traitement passé rassure plus qu’un long discours. Un traitement des punaises de lit mené à son terme n’enlève rien à la valeur d’une maison. Dites la vérité et montrez les dates. Si la maison est vide, prévenez-nous : nous adaptons la recherche, car des insectes à jeun se tiennent dans les murs autant que dans les lits. La [détection canine](/blog/detection-canine-punaises-de-lit), possible sur devis, peut compléter l’examen quand il ne reste ni drap ni matelas à lire.',
        ],
      },
      {
        t: 'Chauffage régulier, hiver doux dans les murs : pourquoi attendre janvier ne règle rien',
        paras: [
          'La commune partage avec Chevilly-Larue et Villejuif un vaste réseau de chaleur géothermique. Que votre immeuble y soit relié ou non, un appartement chauffé garde en toute saison une température confortable pour vous comme pour l’insecte. Entre 21 et 27 °C, il faut environ un mois pour qu’un œuf donne un adulte. Il n’y a pas de trêve d’hiver derrière une tête de lit. Si des piqûres commencent en plein mois de janvier, le moustique sort d’ailleurs de la liste des suspects, et le lit passe en tête.',
          'Baisser le radiateur ralentit leur développement sans les tuer. Ouvrir les fenêtres une nuit de gel refroidit l’air, pas le cœur d’un matelas ni l’intérieur d’une cloison. Pousser le chauffage à fond n’a pas plus d’effet : la chaleur utile doit atteindre l’insecte lui-même, au fond de sa cachette, pendant assez longtemps.',
          'C’est tout l’intérêt d’un appareil tenu à la main. La vapeur sèche suit une couture centimètre par centimètre ; la neige carbonique, à environ −78 °C, frappe l’assemblage d’un cadre de lit. Le geste est lent, précis, et il ne dépend pas de la météo. Un traitement des punaises de lit commencé en décembre obéit donc aux mêmes règles qu’en juin, second passage compris.',
        ],
      },
      {
        t: 'Un enfant, deux adresses : mettre les parents d’accord avant les valises',
        paras: [
          'Le nombre de familles monoparentales est passé de 1 477 en 2012 à 1 979 en 2023. Pour ces foyers, une semaine sur deux ou un week-end sur deux, un sac fait la navette. Ce sac n’est pas coupable d’avance. Il devient un problème si l’un des parents se tait, par peur du jugement, et que l’autre découvre l’insecte seul deux mois plus tard.',
          'Envoyez un message factuel : la date, la photo, le rendez-vous pris. Proposez ensuite une règle valable des deux côtés. L’enfant arrive, se change dans la salle de bains, et ses habits filent au lavage. Un pyjama l’attend dans chaque maison. Les livres de classe restent dans l’entrée ; un congélateur accueille le doudou en tissu à −20 °C pendant 72 heures au moins, s’il supporte le froid.',
          'Si les deux logements présentent des traces, essayez de rapprocher les interventions. Un foyer traité et l’autre laissé de côté, c’est une porte entrouverte. Nous pouvons établir deux devis distincts, à deux noms, sans mêler les comptes de chacun. Pour distinguer une piqûre de punaise d’un simple moustique attrapé au parc, gardez sous la main [ce comparatif](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Parents âgés aux Blondeaux ou au Petit Robinson : regarder le lit sans vexer',
        paras: [
          'La ville compte 1 834 habitants de 80 ans ou plus. À cet âge, la peau réagit parfois peu, un traitement médical brouille les signes, et l’on hésite à déranger ses enfants pour des boutons. Le fils ou la fille qui passe le dimanche voit mieux. Proposez de changer les draps ensemble : le contrôle se fait au passage, sans interrogatoire.',
          'Soulevez les deux angles du côté de la tête, puis retournez l’oreiller. Regardez le fauteuil de sieste, car il compte autant que le lit quand on y passe l’après-midi. Une aide à domicile intervient ? Prévenez-la simplement, pour qu’elle pose son manteau dans l’entrée et signale ce qu’elle remarque.',
          'Si le doute se confirme, demandez-nous un déroulé adapté. Le mobilier lourd reste à notre charge pendant la visite, le chemin vers les toilettes est laissé libre, et l’on évite de déplacer les repères de la chambre. Un exemple d’intervention chez une personne âgée est raconté dans [cet article](/blog/punaises-de-lit-ivry-sur-seine-personne-agee). Quand un insecticide s’impose, le technicien indique l’heure de retour dans la pièce et la laisse par écrit.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit dans un pavillon de L’Haÿ-les-Roses : les six temps',
    intro: 'Situation type : une maison à étage, trois chambres, des grands-parents reçus aux vacances et des traces repérées sur le lit d’amis. Suivons les étapes, dans l’ordre.',
    etapes: [
      { t: 'Le soir de la découverte', x: 'On ferme la chambre d’amis sans rien en sortir. Deux clichés partent sur WhatsApp, avec le nombre de chambres et la date du dernier invité.' },
      { t: 'Le chiffrage', x: 'Une maison se traite sur devis, gratuit et écrit. Le montant est connu avant notre venue, étage par étage si vous le souhaitez.' },
      { t: 'La veille', x: 'Linge des trois chambres lavé à 60 °C, sacs noués, accès au sous-sol dégagé. Aucun lit ne change de pièce.' },
      { t: 'Le premier passage', x: 'Nous partons du lit d’amis et remontons vers les chambres occupées. Chaque foyer trouvé est montré, photographié, puis traité au froid ou à la vapeur.' },
      { t: 'L’intervalle', x: 'Dix à quinze jours, le temps que les œufs restés à l’abri donnent des larves. Vous dormez normalement et relevez les éventuelles taches sur le drap.' },
      { t: 'Le retour, puis l’année', x: 'Le second passage vérifie toute la maison. L’attestation vous est remise, et la garantie court pendant un an, vacances familiales comprises.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à L’Haÿ-les-Roses : six vérifications avant de dire oui',
    intro: 'Vous confiez vos chambres à quelqu’un. Demandez des preuves, pas des promesses : elles tiennent sur une feuille et une société de désinsectisation organisée les a déjà prêtes.',
    criteres: [
      { t: 'Un montant écrit', x: 'Le devis indique les pièces, les visites et le total. À partir de **290 € TTC** pour un studio ou un T1 ; un pavillon se chiffre sur devis.' },
      { t: 'Des questions sur la maison', x: 'Combien de couchages, quel sous-sol, qui a dormi où ? Un professionnel qui ne demande rien ne peut pas prévoir le bon matériel.' },
      { t: 'La carte du technicien', x: 'Le **Certibiocide** est nominatif. Il autorise l’emploi des insecticides professionnels : lisez le nom et la date.' },
      { t: 'Une solution pour les enfants', x: 'Demandez comment seront traités le berceau et le lit superposé. Froid et vapeur évitent de poser un produit là où l’on dort.' },
      { t: 'Le second rendez-vous déjà fixé', x: 'Sa date se note dès la première visite. Un exterminateur qui connaît la durée d’éclosion ne laisse pas ce point en suspens.' },
      { t: 'Ce qui reste après', x: 'Une attestation datée et une garantie écrite d’un an. Rangez-les avec les papiers de la maison, elles serviront en cas de vente ou de location.' },
    ],
  },
  faq: [
    { q: 'Un matelas stocké dix ans au grenier peut-il contenir des punaises de lit ?', a: 'Peu probable s’il n’a vu personne pendant tout ce temps : une punaise adulte jeûne plusieurs mois, pas une décennie. Le risque vient plutôt d’un usage récent, d’un prêt ou d’un rangement après une visite. Inspectez les coutures en pleine lumière avant de le redescendre, et lavez à 60 °C les draps rangés avec lui.' },
    { q: 'Peut-on laisser ses enfants chez leurs grands-parents pendant le traitement ?', a: 'Oui, à condition de ne pas transporter l’insecte avec eux. Lavez leurs vêtements à 60 °C, changez-les juste avant de partir et laissez sur place oreillers et couvertures. Les grands-parents gardent un œil sur le lit prêté pendant un mois. Avec la vapeur ou le froid seuls, ce départ est un confort, pas une obligation.' },
    { q: 'Un jardin ou des rosiers peuvent-ils abriter des punaises de lit à L’Haÿ-les-Roses ?', a: 'Non, la punaise de lit vit à l’intérieur, tout près des dormeurs. Celles que l’on croise sur les plantes sont d’autres espèces, qui entrent parfois se réchauffer en automne et ne piquent pas pour se nourrir. En cas d’hésitation, notre article sur les [punaises des bois](/blog/punaises-des-bois-maison) permet de les distinguer.' },
    { q: 'Faut-il poncer le parquet pour s’en débarrasser ?', a: 'Non, le ponçage n’est pas un traitement et il disperse poussières et insectes. Faites d’abord traiter les joints à la vapeur ou avec un produit professionnel posé dans les fentes. Une fois le second passage terminé et la surveillance concluante, reboucher les rainures devient utile : cela supprime des cachettes pour l’avenir.' },
    { q: 'Qui peut m’aider si mon logement cumule punaises et humidité ?', a: 'Appelez Info logement indigne au 0806 706 806, qui oriente locataires et occupants. Écrivez aussi à votre propriétaire, avec des photos datées, car il doit fournir un logement exempt de nuisibles. Les deux problèmes se traitent séparément : assécher un mur ne fait pas partir les punaises, qui dépendent du dormeur et non de l’eau.' },
    { q: 'Comment protéger le lit d’amis entre deux visites ?', a: 'Couvrez matelas et sommier d’une housse intégrale à fermeture, de couleur claire. Elle supprime les coutures accessibles et rend visible la moindre tache. Rangez la literie propre dans un sac fermé, éloignez le lit du mur et contrôlez-le après chaque séjour. Notre article sur la [housse anti-punaises](/blog/housse-anti-punaises-de-lit) aide à choisir le bon modèle.' },
  ],
}
export default plus
