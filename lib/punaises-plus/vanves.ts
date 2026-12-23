import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92075',
  signes: {
    titre: 'Vanves : lire les traces de punaises de lit, du fauteuil de repos à l’armoire-lit',
    intro: 'Dans une ville où l’on trouve à la fois des studios à lit escamotable et des appartements habités par des retraités, l’indice décisif n’est pas toujours sous l’oreiller. Voici où orienter la lampe.',
    items: [
      'Un disque brun de quelques millimètres, plat au réveil, bombé après le repas. Dans un **lit escamotable**, il se cache derrière le panneau, là où la main ne va jamais.',
      'Une larve sortie de l’œuf mesure 1,5 mm. Avec une bonne loupe et un fond noir, une chaussette par exemple, elle devient enfin visible.',
      'Posés comme de petits flacons couchés, avec un bord plus net à une extrémité. Cherchez-les dans la toile d’un sommier des années 1970, le long des clous.',
      'Des éclaboussures brunes, sèches, qui suivent un pli. Sur un **fauteuil de repos**, écartez le coussin et regardez la jonction entre l’assise et l’accoudoir.',
      'Chez une personne âgée, elles peuvent être discrètes ou absentes. Mieux vaut examiner le drap, puis la chemise de nuit, avant d’interroger la peau.',
      'Le foyer se reconnaît à son désordre : vivants, morts, coquilles et taches au même endroit. Au **Plateau**, vérifiez aussitôt la gaine et la cloison qui touche l’appartement voisin.',
    ],
  },
  chiffres: {
    titre: 'Le logement à Vanves en dix chiffres, et ce qu’ils changent face aux punaises de lit',
    intro: 'La commune est petite, mais elle accueille du monde : hôtels, résidences de tourisme et un centre d’hébergement de grande taille. À côté, une population de résidents installés depuis des décennies. Deux Vanves, deux manières de se protéger.',
    lignes: [
      { i: 'Places en auberge ou centre sportif', v: '1 établissement, 689 places', x: 'Des groupes arrivent et repartent ensemble. Le sac de chacun mérite une vérification au retour, même après une seule nuit.' },
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '3 hôtels, 561 chambres', x: 'L’un d’eux en compte 388. À cette échelle, une alerte se gère par étage et par colonne, pas chambre par chambre.' },
      { i: 'Places en résidence de tourisme', v: '2 résidences, 409 places', x: 'Kitchenette, canapé-lit, placards : le séjour dure, et l’inspection s’étend au-delà du matelas.' },
      { i: 'Appartements', v: '14 596, soit 92,4 %', x: 'Rares sont les Vanvéens sans voisin direct. Le mur de la chambre appartient à deux familles.' },
      { i: 'Résidences de 1971 à 1990', v: '4 990, soit 36,9 %', x: 'Plus d’un tiers du parc. Cache-tuyaux, coffrages et revêtements muraux y créent des vides difficiles à voir.' },
      { i: 'Studios et pièces uniques', v: '2 357, soit 17,0 %', x: 'Ils étaient 2 015 en 2012. Le lit s’y replie dans un meuble, ce qui double le nombre de charnières à contrôler.' },
      { i: 'Résidences secondaires et occasionnelles', v: '841', x: 'Des lits vides une partie de l’année. Une punaise adulte jeûne plusieurs mois : l’absence de l’occupant ne la chasse pas.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,5 ans', x: 'On garde ses meubles, et le sommier aussi. Une literie ancienne se vérifie agrafe après agrafe.' },
      { i: 'Femmes vivant seules', v: '3 737, soit 27,0 % des ménages', x: 'Un ménage sur quatre, et plus encore. Aide au déplacement des meubles et explications claires font partie du service attendu.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 633, soit 5,7 %', x: 'Un proche ou un aidant est alors le premier à pouvoir repérer une tache sur le linge.' },
    ],
    note: 'Origine des valeurs : Insee, recensement de 2023 ; capacités d’hébergement au 1er janvier 2026. Un hôtel ou un studio cité ici n’est pas un lieu infesté : ces chiffres décrivent des occasions de contact, rien de plus. Voir aussi [d’où viennent les punaises](/blog/comment-attrape-t-on-des-punaises-de-lit).',
  },
  logements: {
    titre: 'Punaises de lit à Vanves : le traitement qui correspond à chaque type d’occupation',
    intro: 'Ici, la surface importe moins que l’usage. Un lit qui sert tous les soirs, un lit rangé au mur et un lit de passage n’abritent pas l’insecte de la même façon.',
    lignes: [
      { l: 'Studio à lit escamotable', risque: 'Caisson, charnières, sangles, fond de placard', methode: '**Neige carbonique** panneau ouvert, vapeur dans les fentes du caisson', preparer: 'Vider les étagères attenantes, laisser le lit abaissé' },
      { l: 'Appartement d’un couple de retraités', risque: 'Lit, fauteuil de repos, descente de lit', methode: 'Froid et **vapeur sèche**, sans insecticide près du couchage', preparer: 'Désigner un proche pour le linge et les sacs' },
      { l: 'Quatre-pièces du Plateau', risque: 'Coffrages, gaines, chambres superposées', methode: 'Protocole **mixte** selon l’étendue, contrôle des lots contigus', preparer: 'Transmettre au gestionnaire les coordonnées des voisins' },
      { l: 'Pied-à-terre des Hauts-de-Vanves', risque: 'Canapé-lit, valise laissée sur place, literie dormante', methode: 'Inspection complète, traitement avant le prochain séjour', preparer: 'Prévoir quelqu’un sur place pour les deux dates' },
      { l: 'Logement ancien autour de Saint-Rémy', risque: 'Lambris, seuils, parquet à lames', methode: '**Vapeur** lente dans le bois, froid sur la literie', preparer: 'Rouler les tapis sur eux-mêmes, sans les sortir' },
      { l: 'Chambre d’hébergement collectif', risque: 'Lits superposés, casiers, bagagerie', methode: 'Cryogénie par chambre, vérification du dortoir voisin', preparer: 'Fermer la chambre, noter les groupes reçus' },
    ],
    fin: 'Aucune ligne ne correspond ? Une photo large de la pièce, une autre du lit, et nous vous donnons un avis gratuit. Pour les hébergeurs de courte durée, voyez aussi [punaises et locations de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).',
  },
  guide: {
    titre: 'Punaises de lit à Vanves : guide pour lits qui se replient, chambres qui accueillent et parents qui vieillissent',
    intro: 'Sept chapitres courts, chacun parti d’une scène que l’on peut vivre entre le Plateau et le vieux bourg.',
    blocs: [
      {
        t: 'Après une nuit en dortoir : le retour du groupe',
        paras: [
          'Club, chorale, classe, association : on part à vingt, on dort à six par chambre, on rentre fatigué. Vanves possède elle-même un hébergement collectif de 689 places, et ses habitants dorment à leur tour dans ceux des autres villes. Dans un dortoir, les sacs se touchent, les duvets se mélangent, et les lits superposés offrent des dizaines de jonctions métalliques.',
          'Le responsable du groupe a un rôle simple. Avant le départ, il rappelle trois consignes : sac fermé la nuit, vêtements suspendus et non jetés sur le lit, duvet secoué dehors le dernier matin. Après le retour, il envoie un message à tous une semaine plus tard, pour savoir si quelqu’un a des boutons. Une réponse positive permet à chacun de vérifier sans attendre. Le nom de la chambre et le numéro du lit aident aussi l’hébergeur, à qui l’on écrit sans accuser.',
          'Chez vous, traitez le sac comme un vêtement sale. Il s’ouvre dans la baignoire, il se vide, il se retourne. Le duvet va en machine si l’étiquette l’autorise, sinon au congélateur, à −20 °C, pendant 72 heures au moins. Ne le remettez pas dans sa housse avant. Et si vous dormez à deux au retour, prévenez l’autre : quatre yeux voient mieux qu’une paire ensommeillée.',
        ],
      },
      {
        t: 'Le fauteuil où l’on fait la sieste : la seconde chambre de l’après-midi',
        paras: [
          'À partir d’un certain âge, on dort par morceaux. Une heure devant la télévision, une autre après le déjeuner, les jambes relevées. Un fauteuil de relaxation, avec son moteur, ses soufflets et ses doubles coutures, devient un lit à part entière, que personne ne pense à inspecter.',
          'Débranchez-le, basculez-le en position allongée et éclairez les côtés de l’assise. La main doit passer entre le coussin et l’accoudoir, puis suivre la fermeture du dossier. Retirez le plaid et l’appuie-tête, qui partent en machine. Sous le siège, un simple coup de lampe suffit : on cherche des points noirs sur la toile ou sur le bois du cadre. N’oubliez pas la télécommande et sa pochette cousue sur le côté, qui touche l’avant-bras pendant des heures.',
          'Si la trace est là, ne déplacez pas le fauteuil dans une autre pièce. Il se traite sur place par le [froid](/services/cryogenie-punaises-de-lit), qui n’apporte pas d’eau dans le mécanisme. La personne retrouve son siège à la fin de la visite. Prévoyez-lui tout de même une chaise confortable pour la matinée, et expliquez-lui ce qui se passe avant l’arrivée du technicien : un appareil qui souffle dans le salon surprend moins quand on l’attend. Un exemple d’approche est donné dans [une personne âgée à Ivry-sur-Seine](/blog/punaises-de-lit-ivry-sur-seine-personne-agee).',
        ],
      },
      {
        t: 'Lit escamotable : ce qu’il y a derrière le panneau',
        paras: [
          'Dix-sept pour cent des logements occupés n’ont qu’une pièce à Vanves. Pour y vivre, on relève le lit le matin et on retrouve son salon. Le matelas passe la journée debout, dans un caisson fermé, contre un mur que l’on ne voit plus depuis la pose du meuble.',
          'Abaissez le lit et entrez dans l’armoire, au sens propre. Regardez le fond du caisson, les coins supérieurs, les logements des vérins, les sangles qui retiennent la couette. Celles-ci ont des plis cousus très serrés. Déboîtez les tablettes voisines, passez un chiffon blanc sur leur tranche arrière. Une trace brune qui s’étale à l’eau mérite une photo. Certains modèles intègrent un petit canapé au pied du panneau : il se contrôle à son tour, assise relevée.',
          'Ce meuble a un avantage : il est clos. Si le foyer y est cantonné, le traitement des punaises de lit gagne en précision. Il a aussi un défaut, l’humidité de la nuit reste prisonnière avec le matelas. Attendez une demi-heure avant de le relever. Et n’accrochez pas votre manteau à la poignée du panneau, un geste que tout le monde fait dans un studio et qui relie, chaque soir, la rue à votre oreiller. Notre article sur les [cachettes de l’insecte](/blog/ou-se-cachent-les-punaises-de-lit) prolonge cette inspection.',
        ],
      },
      {
        t: 'Vingt manteaux sur la couette : les soirs de fête',
        paras: [
          'Il n’y a pas de vestiaire, alors on ouvre la chambre. En dix minutes, le lit disparaît sous les parkas, les sacs et les écharpes. La scène est banale et, en général, sans conséquence. Mais si l’un de ces manteaux a passé la nuit sur un lit infesté, il vient de rencontrer le vôtre.',
          'Une tringle à roulettes, une corde tendue dans le couloir, des chaises alignées : n’importe quoi vaut mieux que la literie. À défaut, étendez un grand drap sur la couette, puis repliez-le par les coins quand le dernier invité est parti, et mettez-le directement à la machine.',
          'La règle joue aussi en sens inverse. Quand vous êtes reçu, gardez votre manteau sur le dossier de votre chaise. Si vous avez des punaises chez vous et que vous sortez malgré tout, portez des affaires sorties du lave-linge et prévenez votre hôte, sans drame. Cette attention fait partie des bonnes manières, au même titre que de téléphoner quand on a la grippe. Au retour, votre veste reste dans l’entrée, sur une patère, et votre sac ne visite pas la chambre. Les enfants oublient, eux ; un crochet à leur hauteur, près de la porte, règle la question mieux qu’un rappel.',
        ],
      },
      {
        t: 'L’appartement occupé dix jours par mois : rouvrir une porte sans être surpris',
        paras: [
          'On recense 841 résidences secondaires et logements occasionnels à Vanves. Un grand-parent peut y venir garder ses petits-enfants, un salarié y dormir trois nuits par semaine, une famille le conserver pour l’année suivante. Entre deux séjours, rien ne bouge. En apparence.',
          'À l’arrivée, inversez vos habitudes. Avant de poser la valise, avant d’ouvrir le réfrigérateur, passez par la chambre, lampe allumée. Drap-housse retiré, regard dans les coutures, main sous la tête de lit. Une punaise à jeun depuis des semaines peut sortir dès le premier soir : autant la chercher avant qu’elle ne vous trouve.',
          'Au départ, retirez le linge de lit plutôt que de le laisser en place. Un matelas nu, sous une housse claire, se contrôle en un instant la fois suivante. Notez la date sur un papier dans le tiroir de l’entrée. Videz aussi le panier de linge sale : un pyjama oublié trois semaines ne rend service à personne. Si un **traitement des punaises de lit** devient nécessaire, réfléchissez à la présence sur place : il faut ouvrir la porte deux fois, à dix ou quinze jours d’écart, et une voisine de confiance rend ce service mieux qu’une boîte à clés oubliée.',
        ],
      },
      {
        t: 'Un immeuble de 1975 : coffrages, revêtements muraux et trappe de visite',
        paras: [
          'Plus d’un tiers des résidences principales de la ville date des années 1971 à 1990. À cette époque, on aimait cacher. Tuyaux derrière un coffrage de contreplaqué, murs tendus de toile ou de liège, trappe de visite peinte dans la même couleur que le reste. Un appartement net à l’œil, plein de vides à la lampe.',
          'Dressez la liste de ces cachettes avant la visite. Où se trouve la trappe ? Qui a la clé de la gaine palière ? Le revêtement se décolle-t-il près du lit ? Un locataire de longue date sait ces choses mieux que le gardien. S’il est parti, le plan remis à l’achat ou le dossier de l’ancienne rénovation donne de bons indices. Le technicien suivra votre liste dans l’ordre des distances, du plus proche du dormeur au plus éloigné.',
          'N’arrachez rien vous-même. Une toile murale soulevée d’un seul coup libère ce qu’elle abrite sur toute la hauteur de la cloison. Contentez-vous de marquer au crayon les endroits où le bord bâille. Après le second passage, et seulement après, vous déciderez avec votre bailleur ou votre artisan s’il faut déposer, recoller ou remplacer. L’occasion est bonne pour préférer une peinture claire autour du lit : tout s’y voit. Une **urgence** dans un tel immeuble, un nourrisson piqué ou un étage entier qui s’inquiète, se signale par téléphone : nous cherchons alors le premier rendez-vous disponible, soir et week-end compris.',
        ],
      },
      {
        t: 'Partager la surveillance d’un parent avec ses frères et sœurs',
        paras: [
          'L’un habite à côté, l’autre passe un dimanche sur deux, le troisième appelle tous les soirs. Quand un parent âgé se gratte, chacun a sa théorie. Pour ne pas tourner en rond, répartissez les tâches : une personne regarde le lit, une autre gère le linge, la troisième parle avec nous et garde les papiers.',
          'Demandez l’avis du premier intéressé. Il est chez lui. On peut soulever un matelas sans le vexer, à condition d’expliquer pourquoi et de remettre ses affaires où elles étaient. Rappelez-lui que l’insecte ne dit rien de la tenue de la maison, et qu’aucune maladie connue ne lui est attribuée, selon l’Anses.',
          'Après le passage du technicien, continuez la ronde pendant quelques semaines. Une photo du drap chaque dimanche, envoyée au groupe familial, suffit. Elle évite les coups de fil anxieux et donne à tous la même information. Celui qui habite le plus loin n’est plus réduit à imaginer le pire, et le parent n’a pas à répéter trois fois la même histoire. Si l’un de vous a dormi sur place entre-temps, qu’il regarde aussi son propre lit : la solidarité voyage, les bagages également.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Vanves : les étapes d’un traitement type des punaises de lit chez une dame de quatre-vingts ans',
    intro: 'Exemple type : un trois-pièces des années 1970, une habitante seule, un lit double et un fauteuil de repos. Ses deux enfants organisent tout à distance.',
    etapes: [
      { t: 'Le dimanche du doute', x: 'Sa fille remarque des points noirs sur la taie. Elle prend deux photos et nous les envoie depuis le salon.' },
      { t: 'La décision à trois', x: 'Le devis gratuit arrive par écrit. Mère, fille et fils le lisent ensemble au téléphone, posent leurs questions, puis donnent leur accord.' },
      { t: 'Le linge, sans précipitation', x: 'Le fils vient la veille au soir. Draps, plaid et robe de chambre passent à 60 °C. Les meubles ne bougent pas : nous nous en chargeons.' },
      { t: 'Matinée du premier passage', x: 'Le technicien se présente, visite les pièces, puis traite le lit et le fauteuil au froid. La vapeur suit les plinthes.' },
      { t: 'Le second passage', x: 'Dix à quinze jours après, à une heure choisie avec la famille. Le technicien cherche les larves sorties des derniers œufs et reprend chaque point.' },
      { t: 'Les mois tranquilles', x: 'L’attestation part chez la fille, qui garde les dossiers. La garantie court un an sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'À Vanves, qui appeler contre les punaises de lit ? Six points à passer en revue',
    intro: 'Ces critères valent pour vous, pour un parent ou pour un logement que vous n’occupez pas. Lisez-les à voix haute à la personne qui décroche.',
    criteres: [
      { t: 'La clarté du premier échange', x: 'On vous répond avec des mots simples, on vous laisse finir vos phrases. Une société de désinsectisation patiente au téléphone le sera aussi dans la chambre.' },
      { t: 'Un tarif connu d’avance', x: 'Studio ou T1 **à partir de 290 € TTC**, deux passages compris. Pour le reste, un devis gratuit, envoyé avant toute visite.' },
      { t: 'Le respect du logement', x: 'Les meubles retrouvent leur place, le matelas aussi. L’exterminateur prévient avant d’ouvrir une trappe ou de décoller une baguette.' },
      { t: 'Une solution sans produit', x: 'Un traitement des punaises de lit n’exige pas toujours un insecticide. Demandez si le froid et la vapeur peuvent suffire dans votre cas, et ce qui conduirait à en ajouter un ([comparatif](/blog/punaises-de-lit-sans-insecticide)).' },
      { t: 'Une qualification vérifiable', x: 'Le **Certibiocide** du technicien se montre. Si l’on vous répond « plus tard », notez-le et poursuivez vos appels.' },
      { t: 'Des papiers lisibles', x: 'Garantie d’un an, attestation, dates des deux visites : tout doit tenir sur des feuilles que votre famille comprendra dans six mois.' },
    ],
  },
  faq: [
    { q: 'Un fauteuil électrique peut-il être traité contre les punaises de lit ?', a: 'Oui, sur place et débranché. La neige carbonique agit sans apporter d’eau, ce qui convient aux moteurs et aux commandes. Le technicien fait basculer l’assise, ouvre les côtés, puis suit les coutures et la toile du dessous. Retirez seulement le plaid et les coussins, à laver à 60 °C. Le siège reste utilisable à la fin de la séance.' },
    { q: 'Comment inspecter un lit escamotable sans le démonter ?', a: 'Abaissez-le complètement et éclairez le caisson vide. Contrôlez les charnières, les sangles, le fond du meuble et la tranche des tablettes voisines. Un chiffon blanc légèrement humide révèle les taches brunes. Ne dévissez pas le panneau vous-même, car les ressorts ou les vérins sont sous tension. Si un doute persiste, photographiez et laissez le technicien ouvrir.' },
    { q: 'Combien de temps attendre avant d’inviter quelqu’un à dormir ?', a: 'Attendez le second passage, puis quelques semaines sans nouvelle trace. Un œuf éclot en 7 à 15 jours, et la visite de contrôle vise précisément ces naissances. Recevoir pour un repas reste possible avant, chambre fermée. Si un invité doit absolument rester, prévenez-le et faites-lui garder son sac fermé dans la salle de bains.' },
    { q: 'Les aides à domicile peuvent-elles continuer à venir pendant le traitement ?', a: 'Oui, en étant informées. Elles accrochent leur manteau dans l’entrée, évitent de s’asseoir sur le lit et mettent le linge directement en machine à 60 °C. Prévenez leur service avec les dates des deux passages. Leur regard est utile : elles changent les draps et verront une tache avant tout le monde.' },
    { q: 'Une auberge ou un centre d’hébergement doit-il fermer entièrement ?', a: 'Non, pas pour une chambre touchée. On bloque la pièce concernée, on inspecte celles qui la touchent sur le même niveau, au-dessus et au-dessous, puis on traite ce qui doit l’être. Le registre des groupes aide à dater l’arrivée de l’insecte. L’attestation remise après le traitement des punaises de lit permet de répondre aux organisateurs inquiets.' },
    { q: 'Le papier peint ou la toile murale peut-il cacher des punaises de lit ?', a: 'Oui, dès que le bord se décolle. L’insecte profite du vide mince entre le revêtement et le mur, surtout derrière la tête de lit. N’arrachez pas la bande : marquez l’endroit et signalez-le. La vapeur ou un produit appliqué dans la fente par un professionnel atteint les insectes sans les disperser dans la chambre.' },
  ],
}
export default plus
