import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78158',
  signes: {
    titre: 'Punaises de lit au Chesnay-Rocquencourt : l’inventaire des indices, pièce par pièce',
    intro: 'Quand on rend les clés d’un appartement, on dresse un inventaire. Faites le même pour votre chambre, avec une feuille, un crayon et une lampe. Six lignes suffisent.',
    items: [
      'Ligne un : l’insecte lui-même, ovale, aplati, couleur acajou. À **Parly 2**, tirez le lit et regardez la face arrière de la tête de lit, celle que personne n’a vue depuis la livraison.',
      'Ligne deux : de jeunes punaises translucides, qui foncent en grandissant. Elles restent près de leur naissance ; cherchez-les dans la bordure du matelas, à la hauteur de vos épaules.',
      'Ligne trois : des perles d’un millimètre, d’un blanc de lait. Dans le **vieux bourg**, les joints d’un parquet en chêne et l’arrière d’une cimaise en abritent sans qu’on les remarque.',
      'Ligne quatre : des marques sombres, rondes, groupées comme des notes sur une portée. Sur un papier peint, regardez juste au-dessus de la plinthe, derrière la table de chevet.',
      'Ligne cinq : des boutons au réveil. Inscrivez la date et la partie du corps ; un médecin ou un pharmacien vous dira s’il faut penser à autre chose.',
      'Ligne six : le lieu où tout se rassemble, insectes, mues et taches. Photographiez-le sans le vider. Un aspirateur passé à cet endroit effacerait le meilleur indice de l’enquête.',
    ],
  },
  chiffres: {
    titre: 'Le Chesnay-Rocquencourt vu par l’Insee : dix repères utiles contre les punaises de lit',
    intro: 'Une ville d’appartements, où l’on achète, où l’on reste et où l’on vieillit chez soi. Les données officielles ne parlent pas d’insectes, mais elles expliquent pourquoi une alerte peut passer inaperçue ici.',
    lignes: [
      { i: 'Appartements', v: '14 001, soit 85,3 %', x: 'L’immeuble est la règle. Avant de se demander d’où vient l’insecte, il faut savoir qui habite au-dessus, au-dessous et à côté.' },
      { i: 'Femmes vivant seules', v: '4 100, soit 27,7 % des ménages', x: 'Plus d’un foyer sur quatre. Sans témoin à la maison, le carnet de dates devient un allié précieux.' },
      { i: 'Habitants de 65 à 79 ans', v: '5 447, soit 17,8 %', x: 'Un âge où l’on voyage, où l’on reçoit les petits-enfants et où l’on garde un matelas plus longtemps que prévu.' },
      { i: 'Habitants de 80 ans ou plus', v: '2 607, soit 8,5 %', x: 'Se baisser pour inspecter un sommier n’est plus un geste anodin : l’aide d’un proche compte autant que la lampe.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,7 ans', x: 'Les placards racontent deux décennies. Le désordre n’attire pas l’insecte, mais il allonge la recherche.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,6 ans', x: 'Dix ans de moins que chez les propriétaires. Chaque relocation est une fenêtre de contrôle, pièce vide et lumière allumée.' },
      { i: 'Logements d’une pièce', v: '1 988, soit 13,5 %', x: 'Un chiffre stable depuis 2012. Dans ces studios, le lit et la penderie se touchent : on traite l’ensemble.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '6 568, soit 44,6 %', x: 'Placards coulissants, moquettes d’origine, coffres de volets : ces détails d’époque se passent en revue avec une torche rasante.' },
      { i: 'Résidences secondaires et occasionnelles', v: '557', x: 'Des pieds-à-terre ouverts quelques semaines par an. Une punaise adulte sait attendre plusieurs mois le retour d’un dormeur.' },
      { i: 'Hôtels', v: '4 hôtels, 366 chambres', x: 'Des établissements de trois et quatre étoiles. Le classement mesure le confort, il ne filtre pas les valises.' },
    ],
    note: 'Données : Insee, recensement de 2023, capacités hôtelières au 1er janvier 2026. Il s’agit d’un portrait du logement. Pour des chiffres sur l’insecte lui-même, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit au Chesnay-Rocquencourt : trouvez la clé qui ouvre votre porte',
    intro: 'Six portes, six serrures. Le studio d’investisseur ne se traite pas comme le cinq-pièces d’une grande famille, et la maison du bourg réclame encore autre chose.',
    lignes: [
      { l: 'Studio loué dans une grande résidence', risque: 'Lit d’appoint, placard coulissant, moquette', methode: '**Neige carbonique** sur la literie, vapeur le long des murs', preparer: 'Prévenir le propriétaire, libérer le rail du placard' },
      { l: 'Grand appartement familial de Parly 2', risque: 'Plusieurs chambres, dressing, couloir', methode: 'Chaque chambre atteinte traitée à la même visite, le reste inspecté', preparer: 'Fermer les portes des pièces saines et ne rien y porter' },
      { l: 'Appartement de la résidence du Parc', risque: 'Baies, coffres, tête de lit fixée au mur', methode: 'Froid sur les meubles, **vapeur sèche** dans les fentes', preparer: 'Dévisser les appliques si vous savez le faire, sinon nous attendre' },
      { l: 'Maison de bourg près de Saint-Germain', risque: 'Parquet, escalier en bois, alcôve', methode: 'Vapeur sur les boiseries, froid sur les matelas', preparer: 'Vider le chevet et le bas de l’armoire' },
      { l: 'Logement récent du centre rénové', risque: 'Lit coffre, prises, plinthes creuses', methode: 'Cryogénie, puis protocole **mixte** si la colonie est ancienne', preparer: 'Lever le sommier à vérins avant notre arrivée' },
      { l: 'Pied-à-terre peu occupé', risque: 'Lit fait d’avance, plaid, valise restée sur place', methode: 'Inspection d’abord, traitement si une trace est confirmée', preparer: 'Retirer le couvre-lit et laisser les draps en place' },
    ],
    fin: 'Pour un studio ou un T1, le tarif démarre à 290 € TTC, deux passages compris. Au-dessus, envoyez une vue de chaque lit et le nombre de pièces : le devis est gratuit et rien ne commence sans votre accord.',
  },
  guide: {
    titre: 'Résidences, bourg et pieds-à-terre : le guide chesnaycourtois contre les punaises de lit',
    intro: 'Sept trousseaux, sept histoires de clés : celle du gardien, celle de l’aide à domicile, celle de l’appartement hérité. Chacune dit comment l’insecte entre, et qui peut l’arrêter.',
    blocs: [
      {
        t: 'La clé du voisin : comprendre sa colonne avant d’accuser son palier',
        paras: [
          'Dans une grande copropriété, on connaît le visage de ses voisins de palier et rarement le nom de celui du dessous. C’est pourtant lui qui partage votre gaine. Prenez une feuille et dessinez une croix : votre appartement au centre, les logements contigus sur chaque branche. Cinq cases, cinq chambres à situer par rapport à la vôtre.',
          'Ce croquis évite deux erreurs. La première consiste à soupçonner la porte d’en face parce qu’on y a vu passer un matelas. La seconde, à alerter tout le bâtiment pour un seul lit atteint. **L’inspection part du foyer et s’élargit d’une case à la fois** ; elle s’arrête quand les cases voisines sont propres. Personne n’a besoin de vider sa bibliothèque pour un problème situé trois étages plus haut.',
          'Remettez ce plan au gardien ou au syndic avec la date de découverte et une photo. Dans un ensemble de trente-sept résidences, précisez toujours le nom de la vôtre, le bâtiment et l’escalier : un message incomplet peut faire le tour des boîtes avant d’arriver au bon bureau. Les logements touchés sont ensuite traités sur une même période, chacun avec son devis. Si l’urgence vous semble réelle, parce qu’un enfant ou un malade dort dans la pièce, écrivez-le en première ligne : le tri des messages en sera plus rapide. Notre article [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit) aide à inspecter le côté mitoyen de la chambre, le premier à regarder.',
        ],
      },
      {
        t: 'L’appartement hérité : trier les meubles d’une vie sans emporter l’insecte',
        paras: [
          'Vider le logement d’un parent se fait en famille, un week-end, avec une émotion qui laisse peu de place à la lampe torche. L’un prend le secrétaire, l’autre le fauteuil de lecture, une petite-fille demande le lit de grand-mère. En deux jours, le mobilier d’une seule adresse part vers quatre maisons.',
          'Avant de partager, commencez par la chambre. Ouvrez le lit, retournez le matelas, éclairez le dessous du sommier. Si vous ne trouvez rien, notez-le et passez aux autres pièces. Si vous voyez des taches noires ou des mues, **arrêtez la distribution**, même au prix d’un second déplacement. Remonter un fauteuil déjà chargé dans une voiture prend dix minutes ; traiter quatre logements prend des semaines.',
          'Classez ensuite les objets en trois groupes. Les surfaces dures, tables, vaisselle, cadres, s’essuient et s’inspectent. Le linge de maison se lave à 60 °C chez vous, transporté dans des sacs noués. Les pièces rembourrées restent sur place tant que le doute n’est pas levé. Un logement inoccupé depuis des mois n’est pas forcément sain, puisqu’une punaise adulte supporte un long jeûne. Pour une armoire de famille, ancienne et moulurée, la vapeur sèche atteint les assemblages sans qu’il faille la décaper. Vous garderez le meuble, et l’attestation datée tranquillisera la fratrie. Le traitement des punaises de lit d’une seule chambre, avant le partage, reste la décision la plus économe pour tous. Notre article sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) explique ce qu’elle permet sur le bois.',
        ],
      },
      {
        t: 'Infirmière, aide à domicile, petits-enfants : une porte ouverte six jours sur sept',
        paras: [
          'La commune compte 5 447 habitants de 65 à 79 ans et 2 607 de 80 ans ou plus. Certains reçoivent une infirmière le matin, une aide à midi, un petit-fils le mercredi. Ces visiteurs sont une chance : ils voient le lit régulièrement et peuvent remarquer ce que l’habitant ne distingue plus.',
          'Encore faut-il leur dire quoi regarder. Accrochez une fiche à l’intérieur du placard de l’entrée : trois photos d’indices, votre numéro de téléphone et une consigne, **appeler la famille avant de nettoyer**. L’auxiliaire qui change les draps voit la couture du matelas deux fois par mois. Elle n’a pas à établir un diagnostic, seulement à dire « il y a des points noirs que je n’avais pas vus ».',
          'Si l’alerte se confirme, prévenez les intervenants avec tact et sans attendre. Ils posent leur manteau et leur sac chez plusieurs personnes dans la journée ; une chaise réservée près de l’entrée, loin de la chambre, règle ce point. Pour le traitement, une date calée hors des soins évite de bousculer la semaine. Nous adaptons l’horaire, y compris le soir ou le samedi, sans majoration. Dites-nous aussi si la personne se lève difficilement ou reste alitée une partie du jour, afin que la visite soit organisée autour d’elle. Un traitement des punaises de lit par le froid ou la vapeur permet de retrouver sa chambre le soir, ce qui compte double quand on tient à ses repères. Un proche peut assister à la visite, poser les questions et garder les documents.',
        ],
      },
      {
        t: 'Bailleur d’un studio : le contrôle entre deux trousseaux',
        paras: [
          'Votre studio est loué meublé, à un interne, à une étudiante, à un salarié venu pour un an. Entre deux occupants, vous disposez de quelques jours. Vous repeignez un mur, vous changez la bouilloire. Ajoutez le lit à la liste : c’est le seul meuble où chaque locataire aura passé un tiers de son temps.',
          'Le moment idéal se situe après le départ et avant le ménage. Une fois l’aspirateur passé, les traces les plus parlantes ont disparu. Tirez le lit, ouvrez le convertible, éclairez le rail du placard et photographiez. Conservez ces images avec l’état des lieux ; elles établissent **ce qui était visible ce jour-là**, ni plus ni moins. En cas de doute, une détection canine peut être organisée sur devis avant la remise des clés.',
          'Choisissez aussi un mobilier facile à lire : pieds métalliques, sommier à lattes apparentes, housse intégrale claire. Un canapé-lit bon marché, plein d’agrafes et de tissu tendu, coûte moins cher le premier jour et complique tout ensuite. Enfin, indiquez dans le livret d’accueil comment signaler un insecte, avec votre adresse électronique. Un locataire qui craint d’être accusé se tait ; un locataire à qui l’on a expliqué quoi faire envoie une photo le lendemain. La question des frais est traitée à part, dans [notre page sur la location et la copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Venir veiller un proche hospitalisé : la valise faite en dix minutes',
        paras: [
          'La présence d’un centre hospitalier fait venir des familles de loin. On ferme un sac à la hâte, on dort à l’hôtel, chez une cousine ou sur le canapé d’un ami. Dans ces moments-là, personne ne pense aux punaises de lit, et c’est bien normal. Voici donc le strict minimum, pour ne pas y penser longtemps.',
          'À l’arrivée, posez le sac sur la paillasse de la salle de bains ou sur une chaise dure, jamais sur le lit. Soulevez un angle du drap, côté mur, dix secondes. Accrochez votre manteau à la porte. **Voilà tout.** Si vous logez chez un proche, faites le même geste sans vous cacher ; expliquez que vous agissez de la sorte partout, y compris chez vous.',
          'Au retour, lavez à 60 °C ce qui peut l’être et laissez le bagage hors de la chambre le temps de l’examiner. Une fermeture éclair, un soufflet, la doublure d’une poche : l’inspection dure moins longtemps que le trajet. Et si, quelques jours plus tard, des boutons apparaissent, ne remuez pas toute la maison. La fatigue et l’inquiétude suffisent à expliquer certaines nuits agitées. Attendez une preuve sur le drap, puis envoyez-la. Le guide sur les [taches noires](/blog/taches-noires-draps-punaises-de-lit) vous aidera à trancher.',
        ],
      },
      {
        t: 'Au vieux bourg, les travaux réveillent ce qui dormait',
        paras: [
          'Autour de l’ancien bourg, des immeubles neufs voisinent avec des maisons qui ont connu plusieurs vies. On y ponce un plancher, on abat une cloison, on ouvre une alcôve condamnée. Le chantier met à nu des cavités, et l’on découvre parfois des mues sèches sous une lame de parquet. Faut-il s’alarmer ? Pas tout de suite. Il faut savoir si quelque chose vit encore là.',
          'Suspendez la pièce concernée et photographiez avant de balayer. Une enveloppe vide se conserve longtemps, sans rien dire de la date. Un insecte vivant, un œuf luisant ou une tache fraîche sur un drap changent la réponse. Si le logement est habité pendant les travaux, **surveillez surtout la chambre provisoire**, celle où l’on a poussé deux lits en attendant la fin du plâtre.',
          'L’ordre des opérations a son importance. Traitez avant de reboucher : un enduit posé sur une fente enferme le problème au lieu de le résoudre. La vapeur passe pendant que la plinthe est déposée, les joints se font après le second passage. Prévenez les artisans, ne serait-ce que pour leurs housses et leurs couvertures de protection. Quant aux meubles entreposés pendant le chantier, rangez ceux de la chambre à part et contrôlez-les avant de les remettre en place. Une maison ancienne se restaure lentement, son lit aussi.',
        ],
      },
      {
        t: 'Le pied-à-terre rouvert au printemps : un lit fait depuis l’automne',
        paras: [
          'L’Insee dénombre 557 résidences secondaires et logements occasionnels dans la commune. On y passe pour un spectacle à Versailles, une semaine de réunions, des vacances scolaires. Le reste de l’année, les volets sont clos et les draps attendent, tirés au cordeau.',
          'Ce lit prêt d’avance est une commodité trompeuse. Au départ, défaites-le plutôt : draps emportés ou lavés, matelas nu sous une housse claire, couvre-lit suspendu. Au retour, **un matelas découvert se vérifie d’un coup d’œil**, avant même d’ouvrir la valise. Si quelqu’un d’autre a utilisé l’appartement entre-temps, un neveu ou un collègue, demandez-lui simplement où il a dormi.',
          'La première nuit donne une indication, la première semaine en donne davantage. Notez les marques éventuelles et regardez le drap chaque matin. Si vous repartez bientôt, ne laissez pas le doute sur place : il vous attendrait, et l’insecte avec lui. Nous pouvons convenir de deux dates séparées de dix à quinze jours, avec la personne qui détient votre double de clés. Le traitement des punaises de lit suit alors son cours sans que vous ayez à rester. Pensez enfin à inspecter l’autre adresse, celle où vous vivez à l’année ; les bagages circulent dans les deux sens. Le [cycle de vie de l’insecte](/blog/cycle-de-vie-punaise-de-lit) explique ces délais.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit au Chesnay-Rocquencourt : un exemple type, du premier doute au dernier mois de garantie',
    intro: 'Situation type : une retraitée vit seule dans un trois-pièces de Parly 2. Sa fille habite une autre ville et organise tout par téléphone.',
    etapes: [
      { t: 'La fille regarde à distance', x: 'L’aide à domicile a photographié des points sombres. L’image arrive au 07 68 07 72 19 ; nous confirmons l’insecte et demandons combien de lits sont utilisés.' },
      { t: 'Le devis circule par courriel', x: 'La mère et la fille reçoivent le même document gratuit : montant, méthode, deux dates. Personne n’a besoin de se déplacer pour l’obtenir.' },
      { t: 'La préparation se fait à deux', x: 'Une corbeille de linge à 60 °C, des vêtements en sacs, le chevet vidé. Les meubles lourds ne bougent pas : le technicien s’en occupe.' },
      { t: 'La première visite', x: 'Le lit, le fauteuil de télévision et la chambre d’amis sont inspectés. La neige carbonique traite la literie, la vapeur suit la plinthe du mur mitoyen.' },
      { t: 'Dix à quinze jours plus tard', x: 'Les œufs épargnés ont éclos ; les jeunes larves sont traitées à leur tour. Le voisin contigu, prévenu par le gardien, a fait vérifier sa chambre.' },
      { t: 'Une année couverte', x: 'L’attestation est rangée chez la mère, copiée chez la fille. L’aide à domicile garde la consigne : une trace, un appel.' },
    ],
  },
  choisir: {
    titre: 'À qui confier ses clés contre les punaises de lit au Chesnay-Rocquencourt ? Six vérifications',
    intro: 'Ouvrir sa chambre à un inconnu mérite quelques questions. Un professionnel y répond sans soupirer, que vous soyez propriétaire de longue date ou locataire arrivé hier.',
    criteres: [
      { t: 'Il regarde avant de chiffrer', x: 'Une photo, une vue du lit, deux ou trois questions sur la durée. Un devis bâti sur ces éléments évite les surprises de couloir.' },
      { t: 'Il annonce son point de départ', x: 'Pour nous, **290 € TTC** en studio ou en T1. Pour un appartement plus grand, vous connaissez la somme avant de donner le code de l’immeuble.' },
      { t: 'Il revient sans qu’on le relance', x: 'La seconde visite, dix à quinze jours après la première, doit être datée dès le départ. Elle fait partie de notre prix.' },
      { t: 'Il sait travailler avec un syndic', x: 'Une société de désinsectisation doit pouvoir distinguer les lots, remettre un document par appartement et respecter les règles d’accès de la résidence.' },
      { t: 'Il nomme son produit, s’il en utilise un', x: 'L’insecticide professionnel relève d’un technicien **Certibiocide**. Notre exterminateur vous dit où il l’applique, et propose le froid ou la vapeur quand ils conviennent.' },
      { t: 'Il signe après coup', x: 'Garantie d’un an, attestation, liste des pièces : trois écrits à classer avec les papiers de l’appartement.' },
    ],
  },
  faq: [
    { q: 'Comment inspecter une literie quand on ne peut pas soulever le matelas ?', a: 'Ne forcez pas. Retirez l’angle du drap-housse du côté de la tête et photographiez la couture avec le flash, puis glissez le téléphone sous le cadre pour filmer le sommier. Ces images suffisent pour un premier avis. Un proche ou une aide à domicile peut faire de même en deux minutes. Le jour de la visite, le technicien manipule lui-même la literie.' },
    { q: 'Les meubles d’un parent décédé peuvent-ils contenir des punaises de lit ?', a: 'Oui, si la chambre était touchée, même après plusieurs mois d’inoccupation. Inspectez d’abord le lit et le fauteuil de repos, qui renseignent sur le reste. Tables, vaisselle et livres se contrôlent vite ; les sièges rembourrés demandent plus d’attention. En cas de trace, laissez tout sur place et faites traiter avant le partage entre les héritiers.' },
    { q: 'Le gardien de ma résidence peut-il m’aider ?', a: 'Il peut transmettre l’information au syndic, faciliter l’accès au bâtiment et prévenir les occupants contigus, avec discrétion. Il n’a pas à inspecter votre chambre ni à pulvériser un produit. Donnez-lui un message court : résidence, escalier, étage, date, et le nom de la personne à joindre. Demandez-lui de ne pas afficher votre numéro d’appartement.' },
    { q: 'Que faire si le voisin du dessous refuse de répondre ?', a: 'Faites traiter votre logement sans attendre et signalez ce silence au syndic par écrit. Lui seul peut relancer un copropriétaire absent ou retrouver un bailleur. De votre côté, indiquez-le au technicien : il portera son attention sur les gaines et le bas du mur concerné. La seconde visite permettra de vérifier si l’insecte revient de ce côté.' },
    { q: 'Une moquette ancienne empêche-t-elle le traitement ?', a: 'Non. Elle demande du soin sur les bords, là où elle rejoint la plinthe et passe sous le lit. Dégagez cette bande et n’arrachez rien vous-même : rouler une moquette infestée jusqu’à l’ascenseur disperserait les insectes. Le technicien choisit entre froid et vapeur selon la fibre. Si vous comptiez la changer, faites-le après le second passage.' },
    { q: 'Doit-on prévenir l’infirmière qui vient chaque matin ?', a: 'Oui, simplement et dès que l’insecte est identifié. Elle pourra garder son sac fermé, éviter de le poser sur le lit et organiser sa tournée. Offrez-lui une chaise et une patère à l’écart de la chambre. Les punaises de lit ne transmettent pas de maladie connue, selon l’Anses : les soins n’ont aucune raison de s’interrompre.' },
  ],
}
export default plus
