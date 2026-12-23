import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77407',
  signes: {
    titre: 'Punaises de lit à Saint-Fargeau-Ponthierry : six indices, du matelas au papier peint',
    intro: 'Dans une ville qui a fabriqué du papier peint, on sait regarder un mur de près. Faites la même chose avec votre lit : lentement, en lumière rasante, une couture après l’autre.',
    items: [
      'Un petit bouclier brun, bombé quand il vient de se nourrir. Dans une maison de ville de **Ponthierry**, regardez l’entaille où la traverse du lit s’emboîte dans le montant.',
      'Au premier stade, 1,5 mm et presque pas de couleur. Repliez l’étiquette de lavage du matelas : la larve apprécie cette minuscule pochette.',
      'Des œufs isolés ou en petits paquets, collés sur du bois, du carton, du tissu. Vérifiez le dos des cadres suspendus au-dessus de l’oreiller.',
      'Des mouchetures brunes sur l’envers d’un lé qui se décolle. Dans les chambres du vieux **Saint-Fargeau**, ce coin de mur en dit plus que le drap.',
      'Une trace rouge qui gratte, puis deux, puis cinq en une semaine. Leur répétition au retour d’un séjour oriente vers la valise.',
      'Au cœur du nid, l’espace manque : les insectes se superposent, entourés de leurs peaux vides. Refermez le caisson et ne passez surtout pas l’aspirateur dans toute la maison.',
    ],
  },
  chiffres: {
    titre: 'Saint-Fargeau-Ponthierry : les chiffres d’une ville qui s’agrandit, et leur lien avec les punaises de lit',
    intro: 'Longtemps village de bord de Seine et bourg ouvrier, la commune construit, accueille et change d’habitants. Les séries de l’Insee permettent de suivre ce mouvement, lit après lit.',
    lignes: [
      { i: 'Résidences principales', v: '6 666, contre 5 258 en 2012', x: 'En onze ans, la ville a ajouté des centaines de chambres, et avec elles des matelas venus de partout.' },
      { i: 'Bâti de 2006 à 2020', v: '1 870, soit 28,5 %', x: 'Plus d’un quart du parc. Les murs sont récents ; le mobilier qui les remplit a parfois vécu deux ou trois vies.' },
      { i: 'Maisons et appartements', v: '3 735 maisons, 3 492 appartements', x: 'Presque à égalité désormais. Deux enquêtes différentes : l’étage pour les unes, le palier pour les autres.' },
      { i: 'Ancienneté moyenne des locataires', v: '6,7 ans', x: 'Les propriétaires sont là depuis 17,5 ans. Un logement loué voit donc passer davantage de literies.' },
      { i: 'Locataires', v: '2 731, soit 41,0 %', x: 'Ils étaient 1 603 en 2012. Leur premier réflexe utile : une photo et un écrit au bailleur.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 224, soit 33,4 %', x: 'Un tiers du parc offre assez de place pour qu’une chambre reste sans surveillance.' },
      { i: 'Résidences secondaires et occasionnelles', v: '114, contre 522 en 1968', x: 'Les maisons de week-end sont devenues des maisons tout court, avec leur mobilier de vacances.' },
      { i: 'Familles monoparentales', v: '918, soit 13,9 % des ménages', x: 'Leur nombre était de 501 en 2012. Les affaires des enfants y font la navette.' },
      { i: 'Hôtel trois étoiles', v: '1 établissement, 44 chambres', x: 'Des clients d’une nuit, sur la route du sud : la literie se regarde à chaque départ.' },
    ],
    note: 'Chiffres de l’Insee : recensements jusqu’à 2023, hôtellerie au 1er janvier 2026. Ils mesurent des logements et des ménages ; aucun organisme cité ici ne dénombre les punaises ville par ville. Pour l’échelle nationale, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Saint-Fargeau-Ponthierry : du hameau à la résidence, la bonne méthode',
    intro: 'Meulière, brique ouvrière, béton récent : trois matériaux, trois façons de se cacher. Situez-vous dans ce tableau de cas types avant de nous écrire.',
    lignes: [
      { l: 'Maison de ville en meulière', risque: 'Escalier de bois, cheminée, papier peint ancien', methode: '**Vapeur sèche** sur les bois, froid sur les couchages', preparer: 'Laisser les lés décollés tels quels, dégager les plinthes' },
      { l: 'Maison ouvrière accolée', risque: 'Pièces en enfilade, cloison du voisin', methode: 'Contrôle des deux côtés du mur, **cryogénie** de la literie', preparer: 'Demander au voisin s’il a remarqué des piqûres' },
      { l: 'Appartement du Mail ou de l’Orangerie', risque: 'Chambre d’enfant, placard, gaine du palier', methode: 'Froid et vapeur, contrôle du dessus et du dessous', preparer: 'Transmettre au bailleur la photo et le numéro de porte' },
      { l: 'Ancienne maison de week-end', risque: 'Lits d’appoint, couvertures, grenier', methode: 'Inspection complète, traitement des chambres atteintes', preparer: 'Rassembler les couvertures dans la pièce où elles servent' },
      { l: 'Maison de Tilly ou de Jonville', risque: 'Chambre d’amis, bureau avec banquette', methode: 'Recherche de l’objet d’origine, puis traitement ciblé', preparer: 'Lister les séjours et les achats des deux derniers mois' },
      { l: 'Studio en location', risque: 'Lit d’angle, rideau, meuble laissé par le bailleur', methode: 'Neige carbonique, vapeur sur les plinthes', preparer: 'Relire l’inventaire, garder les sacs fermés' },
    ],
    fin: 'Aucune ligne ne convient ? Une phrase suffit : « j’habite une ancienne épicerie », « je dors dans une véranda ». On s’adapte à tout, sauf au silence. Les bases du chiffrage sont exposées sur la page [tarifs pour les punaises](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Guide des punaises de lit à Saint-Fargeau-Ponthierry : murs, routes, berges et maisons qui changent',
    intro: 'Une ancienne nationale, une autoroute, un fleuve, deux gares : on passe sans cesse par ici, et l’on s’y installe de plus en plus. Sept sujets concrets pour que l’insecte, lui, ne s’installe pas.',
    blocs: [
      {
        t: 'Derrière le papier peint : une cachette de dix centimètres carrés',
        paras: [
          'L’usine de Ponthierry imprimait des rouleaux de papier peint ; ses murs abritent aujourd’hui un centre culturel. Dans les chambres de la commune, les lés, eux, sont encore là, posés par une génération, recouverts par la suivante. Un angle qui bâille, une bande qui cloque près de la fenêtre, et voici un abri sec, étroit, tourné vers le lit. L’insecte n’a que faire du motif. Il cherche **un creux qui le touche des deux côtés**.',
          'Allumez une lampe et couchez-la contre la cloison. Les reliefs apparaissent, les bords décollés aussi. Soulevez délicatement, sans tirer. Des points bruns au dos du papier, une peau claire coincée dans la colle : photographiez, puis laissez retomber. Arracher tout le mur dans la soirée ferait courir les occupants vers la plinthe et couvrirait votre parquet de débris impossibles à trier.',
          'Si la chambre est indemne, recollez les bords au fil des week-ends, en commençant par la zone de l’oreiller. Un mur bien plaqué se contrôle d’un coup d’œil. Si elle ne l’est pas, le technicien passe la vapeur dans ces fentes et derrière les baguettes, puis vous dit s’il vaut mieux garder ou déposer le revêtement. La rénovation complète attend la fin du second passage. Vous choisirez le nouveau décor l’esprit libre, avec un mur sain dessous.',
        ],
      },
      {
        t: 'Une maison de week-end devenue maison de tous les jours',
        paras: [
          'En 1968, l’Insee comptait ici 522 résidences secondaires ou occasionnelles. Il en reste 114. Imaginons l’une de ces maisons : les grands-parents y passaient l’été, les enfants s’y sont installés pour de bon. Elle a changé de rôle, pas toujours de mobilier. On y dort encore sur les lits achetés **pour dépanner l’été**, avec des couvertures dont personne ne connaît la provenance.',
          'Passez en revue ce fonds de vacances. Combien de couchages y a-t-il vraiment, en comptant la banquette de la véranda et le lit de camp roulé derrière la porte ? Lesquels servent encore ? Un lit sans dormeur prend de la place et du temps d’inspection. Offrez-vous le luxe d’en supprimer deux ou trois. Avant de les donner, contrôlez-les, car un lit sain fait plaisir et un lit infesté fait des dégâts.',
          'Le textile de ces maisons a son odeur, mélange de lavande et de placard. Lavez-le par petites séries à 60 °C quand les étiquettes le permettent. Vous aurez besoin de trois ou quatre samedis, ce qui est très supportable. Pour les pièces fragiles et de petite taille, le congélateur réglé à −20 °C prend le relais, 72 heures au moins. À la fin, la maison garde son charme et perd ses zones d’ombre. Et quand des amis viendront pour le week-end, vous saurez exactement sur quoi ils dorment.',
        ],
      },
      {
        t: 'D’un locataire au suivant : passer le relais proprement',
        paras: [
          'Un locataire reste ici 6,7 ans en moyenne, et 796 ménages ont emménagé depuis moins de deux ans. Entre deux occupants, il s’écoule parfois quelques jours seulement. Celui qui part a hâte d’en finir, celui qui arrive a hâte de commencer, et l’on visite la cuisine au pas de course. Une information se perd à ce moment-là : comment a-t-on dormi dans cette chambre ?',
          'Instituez **la question du relais**. Si vous partez, dites au bailleur ce que vous avez vu, même un détail, même douteux. Si vous arrivez, demandez-lui s’il a eu un retour. S’il s’agit d’un meublé, retournez le matelas devant témoin et notez-le sur l’état des lieux. Il ne s’agit pas de soupçonner, mais de poser une date. Une trace constatée le premier jour ne prête à aucune discussion ; la même trace, découverte en mars, devient un casse-tête.',
          'Le bailleur gagne du temps à cette franchise. Il peut faire contrôler le logement pendant les jours où il est vide, quand chaque plinthe est accessible et qu’aucun rendez-vous n’est à négocier. S’il faut traiter, l’attestation datée rejoint le dossier et rassure le suivant. Pour un studio ou un T1, notre prix commence à **290 € TTC**, les deux passages compris ; la dépense se compare facilement à un mois de loyer perdu et à une relation abîmée.',
        ],
      },
      {
        t: 'Sur la route du sud : l’étape d’une nuit',
        paras: [
          'L’ancienne nationale 7 traverse Ponthierry et l’autoroute A6 passe au bout de la commune. L’hôtel de 44 chambres reçoit des familles qui repartent à l’aube, des techniciens en mission, des couples qui n’ont vu de la ville qu’un parking. Une nuit, c’est court. C’est assez pour qu’un insecte se glisse dans une doublure, à l’aller ou au retour.',
          'Voyageur, **ne sortez que le nécessaire**. Un petit sac d’étape, préparé la veille, évite d’ouvrir les grandes valises. Il contient un pyjama, une trousse, des vêtements pour le lendemain, et passe la nuit sur le carrelage. Les autres bagages restent fermés dans le coffre. À l’arrivée sur votre lieu de vacances, ce petit sac part en premier à la machine. Le stratagème vaut aussi pour les Ferréopontains qui, partis en sens inverse, dorment en route avant la montagne ou la mer.',
          'Exploitant, vous ne reverrez peut-être jamais le client qui a tout déclenché. Votre défense repose sur le rythme : un point de literie contrôlé à chaque recouche, une fiche par chambre, un signalement sans délai entre l’équipe du matin et la réception. Une chambre douteuse sort du plan de vente, ses voisines sont regardées. Notre intervention par le froid ne laisse pas de résidu sur les tissus, et une attestation datée appuie votre réponse au client. Nos services aux établissements sont décrits sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Duvets, tentes et chemin de halage',
        paras: [
          'Aux beaux jours, le chemin de halage voit passer des cyclistes chargés de sacoches, des pêcheurs, des adolescents qui rêvent de dormir dehors. Entre deux sorties, tout cet équipement retourne dans une chambre, sous un lit ou sur une armoire. Le bivouac en lui-même ne pose guère de souci : la punaise de lit ne vit pas dans l’herbe des berges. **Le rangement, si.**',
          'Un duvet roulé onze mois contre un sommier partage la vie de ce sommier. S’il y a une colonie, il l’accueille ; s’il a servi dans un refuge ou un gîte, il a pu en rapporter une. Déroulez-le à la lumière avant chaque départ, et une seconde fois au retour. Les coutures piquées, la capuche, l’intérieur du sac de compression : trois endroits à regarder, un par un. Le drap de sac, lui, passe à 60 °C à chaque voyage.',
          'Stockez ensuite l’ensemble dans une caisse fermée, loin des couchages, avec une étiquette portant la date du dernier contrôle. Le matelas mousse d’un van aménagé ou d’une caravane appelle la même vigilance. Un propriétaire soigneux peut en inspecter les coussins et les coffres avant la saison. Si l’alerte vient de là, contrôlez votre maison dans la foulée et envoyez-nous une photo : c’est la chambre que nous traiterons.',
        ],
      },
      {
        t: 'Aide à domicile, baby-sitter, artisan : parler juste avec ceux qui passent',
        paras: [
          'Une maison active reçoit des professionnels toute la semaine. Quelqu’un aide un parent à se lever, quelqu’un garde les enfants, quelqu’un répare la chaudière. Le jour où l’on découvre une punaise, le regard se tourne vite vers eux. C’est injuste, et cela n’aide pas. Personne ne peut dire avec certitude qui a apporté un insecte, et **chercher un coupable retarde le traitement**.',
          'Prévenez-les, en revanche. Une aide à domicile se rend chez plusieurs personnes dans la journée ; elle a le droit de savoir. Dites-lui ce qui a été trouvé, dans quelle pièce, et à quelle date le technicien vient. Proposez-lui un crochet dans l’entrée, une chaise en bois pour s’asseoir, un sac à part pour sa blouse. Si elle change la literie, demandez-lui de rouler les draps sur eux-mêmes et de les glisser directement dans un sac.',
          'De leur côté, ces visiteurs réguliers sont vos meilleurs alliés. Ils voient la chambre avec un œil neuf, soulèvent le matelas que vous ne soulevez plus. Une phrase accrochée au tableau de la cuisine suffit : « si vous voyez une tache bizarre sur le lit, dites-le-moi, je ne me fâcherai pas ». Un artisan qui déplace une tête de lit peut faire la même remarque. Celui qui alerte a rendu service, et mérite un café plutôt qu’un interrogatoire.',
        ],
      },
      {
        t: 'Une chambre par palier : dormir dans une maison étroite',
        paras: [
          'Les maisons de ville en meulière montent plus qu’elles ne s’étalent. Une pièce en bas, une chambre au premier, une autre sous le toit, un escalier de bois pour relier le tout. On y vit à la verticale, on y dort à trois hauteurs, et le bruit d’un pas s’entend partout. Pour l’insecte, l’escalier est **une avenue de marches**, avec une ombre sous chaque nez.',
          'Quand quelqu’un se gratte au premier, l’instinct pousse à monter dormir au second. Résistez. Le dormeur attire, et la colonie finirait par occuper deux niveaux au lieu d’un. Vous auriez alors deux lits à préparer, deux chambres à dégager, et une histoire bien plus longue à raconter au technicien. Fermez plutôt la porte, laissez la vie à sa place, et inspectez le palier : dessous de marche, coin de la contremarche, plinthe du couloir. Commencez toujours par le niveau touché, puis allez vers le haut, puis vers le bas.',
          'Profitez de la visite pour montrer au technicien ce que l’on ne voit pas en entrant : le placard sous l’escalier, la trappe du comble, la cloison qui sonne creux. Dans ces volumes serrés, un traitement des punaises de lit demande plus de minutie que d’espace. Vapeur dans les bois, neige carbonique sur la literie, et un insecticide professionnel réservé aux fentes si la colonie est ancienne. Vous pouvez en lire davantage sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) avant notre rendez-vous.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Saint-Fargeau-Ponthierry : les six temps d’un traitement, exemple type',
    intro: 'Situation type : une maison de ville à trois niveaux, un couple, une adolescente sous les toits, des mouchetures découvertes derrière un papier peint.',
    etapes: [
      { t: 'Le mur parle', x: 'En changeant une affiche, l’adolescente voit des points bruns sous le lé. Photo du mur, photo du lit : nous reconnaissons les traces et posons nos questions.' },
      { t: 'Le chiffrage arrive', x: 'Un devis gratuit, écrit, avec un prix pour la chambre du haut et le contrôle des autres niveaux. Le couple choisit une date en soirée, au même tarif.' },
      { t: 'On prépare sans tout bousculer', x: 'La chambre reste habitée, le papier peint reste en place. On lave à 60 °C ce qui touche le lit, et l’on ferme les sacs sur le palier.' },
      { t: 'Première intervention', x: 'Le technicien travaille du haut vers le bas : vapeur derrière les lés et sous les marches, froid sur le matelas et les coussins, inspection des deux autres chambres.' },
      { t: 'Deuxième intervention', x: 'Entre dix et quinze jours après, il revient guetter les larves tardives. Aucun supplément : ce passage était prévu dans le devis.' },
      { t: 'La chambre renaît', x: 'L’attestation en main, l’adolescente choisit enfin sa peinture. Les pièces traitées restent garanties un an, et le mur se surveille d’un regard.' },
    ],
  },
  choisir: {
    titre: 'Six conseils pour choisir une entreprise contre les punaises de lit à Saint-Fargeau-Ponthierry',
    intro: 'On choisit un professionnel comme on choisit un guide de montagne : sur sa façon de préparer la course. Voici ce qu’il faut observer avant de vous encorder.',
    criteres: [
      { t: 'Il regarde avant de promettre', x: 'Une photo, trois questions, puis un avis. Méfiez-vous de votre propre impatience : un bon diagnostic vaut cinq minutes d’attente.' },
      { t: 'Il chiffre avant de rouler', x: 'Vous connaissez le montant avant qu’il ne quitte Saint-Maurice. Dès **290 € TTC** pour un studio ou un T1, sur devis gratuit pour une maison.' },
      { t: 'Il s’adapte au bâti', x: 'Meulière, cloison creuse, résidence neuve : un exterminateur expérimenté ne sort pas le même outil partout, et il vous le dit.' },
      { t: 'Il prévoit de revenir', x: 'Le second passage, dix à quinze jours plus tard, fait partie du travail. Demandez à le voir écrit, avec la mention « compris ».' },
      { t: 'Il montre ses papiers', x: '**Certibiocide** du technicien, devis signé, attestation après travaux. Une société de désinsectisation n’a aucune raison d’hésiter.' },
      { t: 'Il reste joignable', x: 'Une garantie d’un an ne vaut que si quelqu’un décroche. Gardez le 07 68 07 72 19, il servira aussi pour une simple question.' },
    ],
  },
  faq: [
    { q: 'Faut-il arracher le papier peint quand on a des punaises de lit ?', a: 'Non, pas de votre propre initiative. En tirant sur les lés, vous délogez les insectes et perdez les indices. Laissez le mur en l’état, photographiez les bords décollés et signalez-les. Le technicien passe la vapeur dans les fentes et vous conseille ensuite. La dépose, si elle est utile, se fait après la seconde visite.' },
    { q: 'Un sac de couchage peut-il rapporter des punaises d’un refuge ?', a: 'Oui, comme un vêtement ou une valise, s’il a été posé sur une couchette infestée. Au retour, ne le déroulez pas sur votre lit. Examinez les coutures et la capuche, lavez le drap de sac à 60 °C, puis rangez l’ensemble dans une caisse fermée. Surveillez votre couchage pendant environ un mois.' },
    { q: 'Que risque-t-on à dormir une seule nuit dans une chambre d’hôtel ?', a: 'Une nuit suffit pour être piqué ou pour emporter un insecte, mais le contrôle est rapide. Regardez le coin du matelas et l’arrière de la tête de lit avant de vous installer. Gardez les bagages fermés, posés loin du lit. En cas de trace, demandez une autre chambre et gardez la photo.' },
    { q: 'Notre aide à domicile doit-elle arrêter de venir ?', a: 'Non. Prévenez-la simplement, avec la date du traitement et la pièce concernée. Elle garde son manteau et son sac hors de la chambre, s’assoit sur une chaise non rembourrée et manipule les draps sans les secouer. Le jour de la visite, décalez son passage de quelques heures. Son regard sera précieux pendant l’année qui suit.' },
    { q: 'Les punaises de lit montent-elles les escaliers ?', a: 'Oui, elles marchent sur le bois, le plâtre et le tissu, et peuvent passer d’un niveau à l’autre en longeant les marches. Elles suivent les dormeurs, où qu’ils se couchent. Voilà pourquoi il faut garder sa chambre habituelle et inspecter le palier. Un escalier se contrôle par en dessous, avec une lampe.' },
    { q: 'Peut-on traiter une maison pendant des travaux ?', a: 'C’est possible, mais mieux vaut suspendre le chantier dans les pièces concernées. Meubles déplacés, poussière et cloisons ouvertes compliquent la recherche. Indiquez-nous l’avancement et les pièces occupées la nuit. L’ordre le plus simple reste l’inspection, le premier passage, le second, puis la reprise des finitions, enduits et revêtements compris.' },
  ],
}
export default plus
