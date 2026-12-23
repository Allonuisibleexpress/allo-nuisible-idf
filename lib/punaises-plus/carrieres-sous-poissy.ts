import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78123',
  signes: {
    titre: 'Carrières-sous-Poissy : six marques de punaises de lit, du berceau au canapé',
    intro: 'Sur la Seine, l’éclusier lit le niveau de l’eau à des repères gravés dans la pierre. Votre chambre a aussi ses repères. En voici six, avec l’endroit où les trouver chez les Carriérois.',
    items: [
      'Brune, aplatie comme une lentille, longue de 5 à 7 mm. Dans un **lit d’enfant à barreaux**, inspectez la plaque de réglage du sommier : peu de parents la dévissent, l’insecte s’y sait tranquille.',
      'De la même forme, mais blondes et translucides tant qu’elles n’ont pas mangé. Frottez doucement la couture du matelas avec une feuille de papier : la plus petite mesure 1,5 mm.',
      'Un semis blanc, collé dans un angle. Retournez les **tiroirs de rangement** glissés sous le lit et regardez leurs rails, surtout dans les studios où l’on y garde les couvertures.',
      'De l’encre séchée, en gouttelettes. Dans une maison du bourg, on la repère sur la baguette de bois qui court derrière le lit ; dans un appartement neuf, sur la peinture blanche.',
      'Des boutons apparus chez un seul membre de la famille n’excluent rien : les peaux ne réagissent pas toutes. Regardez aussi le lit de celui qui ne se plaint pas.',
      'Une poche où tout se mélange, peaux vides, grains noirs, insectes de plusieurs tailles. Elle indique une présence ancienne. Refermez la housse et ne déménagez pas le lit dans la pièce voisine.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Carrières-sous-Poissy : ce que révèlent les courbes du logement',
    intro: 'La ville a changé de taille en une décennie, et cela se lit dans le recensement. L’Insee mesure ici des ménages, des pièces et des années de construction, pas des insectes ; ces relevés aident simplement à deviner où un sommier vient d’arriver.',
    lignes: [
      { i: 'Ménages', v: '8 344', x: 'On en comptait 5 796 en 2012. En clair, une partie de la ville a fait ses cartons au cours des dernières années.' },
      { i: 'Résidences principales bâties de 2006 à 2020', v: '3 197, soit 40,2 %', x: 'La plus forte part du parc. Dans ces murs réguliers, le mobilier devient la première piste à suivre.' },
      { i: 'Moins de 15 ans', v: '5 173, soit 24,8 % des habitants', x: 'Un habitant sur quatre environ dort dans un lit d’enfant ou d’adolescent, avec peluches, barrières et tiroirs.' },
      { i: 'Habitants de 25 à 39 ans', v: '5 880, soit 28,2 %', x: 'L’âge du premier bébé, du premier achat et des meubles qui passent d’un ami à l’autre.' },
      { i: 'Logements d’une pièce', v: '889, soit 10,7 %', x: 'Ils étaient 347 en 2012. Un studio se traite d’un seul tenant, de la penderie jusqu’au coin repas.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,7 ans', x: 'Contre 12,8 ans chez les propriétaires. Entre deux baux, le logement vide se laisse examiner en un instant.' },
      { i: 'Couples avec enfants', v: '2 787, soit 33,4 % des ménages', x: 'Un ménage sur trois. Les chambres communiquent par les jeux, les histoires du soir et les réveils de trois heures du matin.' },
      { i: 'Maisons', v: '2 131, soit 23,7 %', x: 'Du bourg ancien aux lotissements, elles ont un garage ou un cellier où l’on entrepose le lit du précédent bébé.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 276 places', x: 'Des salariés y restent parfois plusieurs semaines. Le contrôle du couchage se fait à l’arrivée, valise encore fermée.' },
    ],
    note: 'Valeurs du recensement 2023 et, pour les hébergements, du 1er janvier 2026. Une ville jeune et familiale ne compte pas forcément plus de punaises qu’une autre : elle déplace simplement davantage de literie. Les données propres à l’insecte sont dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du bourg aux Étangs : le traitement des punaises de lit adapté à chaque adresse de Carrières-sous-Poissy',
    intro: 'La même colonie ne se cache pas pareil derrière un mur de moellons et dans une chambre livrée il y a cinq ans. Six cas, à lire comme une notice : où, comment, et votre part du travail.',
    lignes: [
      { l: 'Quatre-pièces neuf avec deux jeunes enfants', risque: 'Lit à barreaux, lit évolutif, matelas des parents', methode: '**Cryogénie** sur tous les couchages, vapeur en pied de mur', preparer: 'Rassembler les peluches dans un seul sac fermé' },
      { l: 'Studio mis en location', risque: 'Canapé-lit, kitchenette accolée, placard d’entrée', methode: 'Pièce entière traitée par le froid, vapeur sur les plinthes', preparer: 'Convenir d’une date avec l’occupant, vider le coffre du canapé' },
      { l: 'Maison de bourg en cours de rénovation', risque: 'Plancher ouvert, lit posé au milieu des outils', methode: '**Vapeur sèche** dans les lames, froid sur le matelas', preparer: 'Suspendre le chantier de la chambre jusqu’à notre visite' },
      { l: 'Appartement des Fleurs, étage intermédiaire', risque: 'Colonnes techniques, chambres superposées', methode: 'Protocole **mixte** selon l’étendue, lots contigus contrôlés', preparer: 'Donner au bailleur le nom des pièces touchées' },
      { l: 'Pavillon où l’on garde des enfants', risque: 'Lits pliants, tapis de sieste, canapé familial', methode: 'Froid sur les couchages, sans produit déposé sur les textiles', preparer: 'Isoler les draps par enfant, laver à 60 °C' },
      { l: 'Maison sur l’île de la Dérivation', risque: 'Chambre haute, meubles stockés à l’étage', methode: 'Inspection des pièces de nuit, puis du mobilier entreposé', preparer: 'Dégager l’accès aux meubles sans les descendre' },
    ],
    fin: 'Pour un studio ou un T1, notre tarif commence à 290 € TTC. Un logement plus vaste reçoit un devis gratuit après échange de photos. Vous trouverez les critères pris en compte dans la page [tarifs des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Carrières-sous-Poissy : le guide des familles, écluse comprise',
    intro: 'Dans une ville où l’on s’installe avec des enfants, l’insecte voyage en compagnie des petits lits, des coffres de voiture et des bonnes affaires du quartier. Sept façons de le retenir en amont.',
    blocs: [
      {
        t: 'Faire de l’entrée une écluse : rien ne passe sans avoir attendu',
        paras: [
          'Une écluse ne laisse jamais les deux portes ouvertes en même temps. Le bateau entre, attend, puis repart. Appliquez ce principe à ce qui arrive chez vous : la valise, le fauteuil d’une tante, le sac de vêtements donné par une collègue. Entre le dehors et la chambre, il faut **une étape, éclairée et facile à nettoyer**.',
          'Un mètre carré de carrelage suffit. Étendez-y un drap blanc, posez l’objet, ouvrez-le. Les textiles rejoignent la machine à 60 °C sans traverser le salon. Le petit objet qui craint l’eau passe au congélateur, à −20 °C et pendant 72 heures au minimum, si votre appareil descend jusque-là. Ce qui ne peut subir ni l’un ni l’autre se regarde sous une lumière franche, creux par creux.',
          'Toute la famille doit connaître la règle, y compris l’adolescent qui rentre avec un sac de sport et la grand-mère chargée de couvertures. Expliquez-la une fois, sans dramatiser, et accrochez une patère à la bonne hauteur. L’Anses cite les voyages et les meubles d’occasion parmi les facteurs de risque : ce sont précisément les deux choses qui franchissent une porte d’entrée. Votre écluse ne ferme rien, elle ralentit, et cela change tout.',
        ],
      },
      {
        t: 'Le lit du grand devient celui du petit : bien réussir la passation',
        paras: [
          'Dans une fratrie, un lit a plusieurs vies. Il sert à l’aînée, descend au cellier, remonte pour le troisième, puis part chez un cousin. Chaque étape ajoute des trous de vis, des rayures et une barrière rapportée. Or les punaises de lit aiment les assemblages : entre deux pièces de bois, elles trouvent l’obscurité et la proximité du dormeur. Un vieux modèle rafistolé leur en offre plus qu’un cadre simple, sans tiroir ni tissu.',
          'Avant de remonter un lit stocké, étalez toutes les pièces au sol, sous une fenêtre. Passez une brosse souple dans les encoches, puis regardez ce qui tombe sur le drap. Contrôlez les sachets de vis, les plots en plastique, le dessous des lattes. **Le matelas compte davantage que le cadre** : s’il a passé deux ans contre un mur, ouvrez sa housse et suivez la couture de bout en bout.',
          'Faites ce travail de jour, avec du temps, et non le soir où le bébé change de chambre. Si vous trouvez une peau vide ou une ponctuation sombre, arrêtez le montage et rassemblez les pièces dans un seul endroit. Un traitement des punaises de lit réalisé avant l’installation évite de déranger le sommeil de toute la maison. Nos conseils pour les plus jeunes sont réunis dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Pas de gare, donc un coffre : ce que la voiture transporte vraiment',
        paras: [
          'Carrières n’a pas de station de train, et la voiture prend le relais. On y charge les courses, la poussette, le fauteuil trouvé sur une annonce, le matelas d’un frère qui déménage. Quelques trajets plus tard, le coffre a vu passer davantage de tissus qu’un placard. Faut-il craindre un habitacle infesté ? L’insecte cherche surtout un lieu où quelqu’un dort chaque nuit, ce que la voiture n’offre pas. Un passager isolé peut tomber d’un sommier et rester là quelque temps ; une colonie, elle, a besoin de repas réguliers.',
          'Le vrai sujet est le transport. Emballez la literie **avant** qu’elle touche la moquette du coffre, dans une housse fermée sur toute sa longueur. Retirez les sièges enfants si un meuble douteux voyage à côté. À l’arrivée, déchargez vers votre coin d’attente et passez l’aspirateur dans le coffre, sous le tapis et dans le logement des ceintures.',
          'Vous partagez la route avec des collègues ? Gardez les sacs à leurs pieds, chacun le sien. Et si un doute subsiste, contrôlez le véhicule vous-même, à la lampe, sans vaporiser d’aérosol dans un espace aussi réduit. L’article [punaises de lit et voiture](/blog/punaises-de-lit-voiture) détaille les points à vérifier. Notre travail, lui, se fait dans le logement, là où la colonie se nourrit.',
        ],
      },
      {
        t: 'Propriétaire d’un studio : le bon réflexe entre deux locataires',
        paras: [
          'Le nombre de petits logements a fortement grimpé à Carrières : 889 résidences principales d’une seule pièce en 2023. Derrière chacune, il peut y avoir un particulier qui loue, gère lui-même et découvre un matin un message accompagné d’une photo floue. La loi du 6 juillet 1989 lui demande de fournir un logement exempt de nuisibles. Reste à s’y prendre dans le bon ordre.',
          'Le jour de la restitution des clés, ajoutez cinq minutes à votre visite. Ouvrez le canapé, éclairez l’envers du sommier, retirez le tiroir du bas, observez les plinthes derrière le lit. Prenez une photo datée de chaque point. Le locataire suivant fera la même chose, et **vous aurez tous deux la même référence**. Si le studio est meublé, préférez un lit à lattes visibles à un coffre tapissé, plus difficile à examiner.',
          'Un signalement arrive en cours de bail ? Répondez le jour où vous le lisez, même pour dire que vous cherchez une date. Demandez une photo nette de l’insecte et des coutures, puis faites intervenir un professionnel. Un devis, le relevé des deux passages, une attestation : ces trois documents règlent la question entre vous, sans procès d’intention. La page [professionnels](/professionnels) présente aussi nos formules pour les gestionnaires de plusieurs lots.',
        ],
      },
      {
        t: 'Garder les enfants des autres : siestes, lits pliants et confiance',
        paras: [
          'Une maison qui accueille des petits à la journée voit défiler des doudous, des turbulettes et des lits parapluie. Le matin, tout arrive ; le soir, tout repart. Ce va-et-vient n’a rien d’inquiétant en soi, et une bonne organisation limite les échanges de textiles entre familles.',
          'Attribuez à chaque enfant un drap et une gigoteuse, rangés dans un casier à son nom. Repliez les lits de voyage après avoir passé la main sous le matelas fin, côté velcro. Suspendez les manteaux séparément plutôt que sur une même chaise. **Ces habitudes se prennent en une semaine** et rassurent les parents, car elles se voient dès la porte. Le canapé du salon mérite le même soin : c’est là que l’on s’assoupit, petits et grands, après le déjeuner.',
          'Que faire si une famille annonce avoir trouvé des punaises chez elle ? Remerciez-la d’abord, puis demandez que le doudou et la couverture soient lavés à 60 °C. Regardez vos couchages le soir même. Si vous découvrez une trace, prévenez tous les parents de la même manière, avec les mêmes mots, et donnez la date de votre intervention. La neige carbonique convient à ces pièces de vie : elle agit par le froid et ne laisse aucun produit sur le tissu. Une [housse intégrale](/blog/housse-anti-punaises-de-lit) complète la protection du matelas.',
        ],
      },
      {
        t: 'Une annonce, trois photos, un rendez-vous sur le parking',
        paras: [
          'Un quartier neuf, ce sont des dizaines d’intérieurs à meubler et des applications où les voisins s’échangent tables, commodes et lits. L’objet est à deux rues, le prix raisonnable, on l’emporte avant le dîner. C’est là que la précipitation joue contre vous : personne n’examine un sommier dans la pénombre d’un parking souterrain.',
          'Lisez l’annonce comme un enquêteur. La photo montre-t-elle l’envers du meuble ? La raison de la vente est-elle indiquée ? Le vendeur répond-il à une question simple, par exemple « dans quelle pièce se trouvait-il » ? Demandez **un gros plan des coutures ou des assemblages**. Un propriétaire de bonne foi l’envoie en deux minutes, et vous évitez parfois un trajet pour rien. Méfiez-vous aussi des lots : trois meubles d’une même chambre, cédés le même soir, méritent une question de plus.',
          'Sur place, donnez-vous le droit de renoncer. Le bois plein et le métal se vérifient avec une lampe ; un canapé garni, un matelas, une tête de lit rembourrée ne livrent pas leurs secrets. Laissez ces trois-là. Pour le reste, votre coin d’attente servira de dernier contrôle. Si vous vendez à votre tour, joignez une image du dessous du meuble : vous inspirerez confiance et vous participerez à une bonne habitude de voisinage. Notre article sur le [canapé](/blog/punaises-de-lit-canape) montre où regarder.',
        ],
      },
      {
        t: 'Vivre dans les travaux d’une maison du bourg',
        paras: [
          'Autour de l’église Saint-Joseph, des maisons anciennes reprennent vie pièce après pièce. Pendant des mois, la famille campe : matelas au sol dans le futur salon, vêtements en cartons, plancher à nu. Cet entre-deux complique la surveillance. Un lit posé à même les lames touche le sol sur tout son pourtour, et les sacs empilés autour lui font un rempart.',
          'Surélevez les couchages, même avec un sommier de fortune, et gardez une bande vide tout autour. Regroupez les cartons le long du mur opposé. Avant de poser un parquet neuf ou une plinthe, **prenez dix minutes pour éclairer ce que vous allez recouvrir** : une fois la baguette clouée, la fissure disparaît de votre vue, pas de la maison.',
          'Si l’artisan découvre des insectes derrière un ancien lambris, demandez-lui d’arrêter ce mur et de tout laisser en place. Envoyez-nous une photo : une punaise de lit se distingue d’autres espèces que l’on croise dans le vieux bois. La vapeur sèche pénètre dans les joints ouverts, et le moment est bien choisi, puisque rien ne les cache encore. Intercaler un traitement des punaises de lit entre deux étapes de travaux coûte moins d’efforts que de redéposer un sol fini. Vous reprendrez ensuite le chantier après le second passage, avec une chambre contrôlée et une attestation datée à classer avec les factures des travaux.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Carrières-sous-Poissy, situation type : les six temps d’un traitement des punaises de lit en famille',
    intro: 'Prenons un T4 livré récemment, habité par deux parents et trois enfants. Le lit évolutif de la cadette, acheté d’occasion, porte des traces suspectes.',
    etapes: [
      { t: 'Le soir de la découverte', x: 'La mère photographie la barrière du lit et nous l’envoie par WhatsApp. Au 07 68 07 72 19, nous confirmons l’espèce et demandons depuis quand le lit est monté.' },
      { t: 'Le chiffrage', x: 'Trois chambres, un canapé, un devis gratuit. Le prix écrit comprend les deux visites ; la famille choisit un samedi, sans supplément.' },
      { t: 'La veille', x: 'Les parents lavent les draps à 60 °C, rangent les peluches en sac et libèrent le tour des lits. Les enfants gardent chacun leur chambre.' },
      { t: 'Le premier passage', x: 'Le foyer se trouve dans les assemblages du lit de la cadette. Le froid traite les matelas et les textiles, la vapeur suit les plinthes. Les deux autres chambres sont inspectées.' },
      { t: 'Le second passage', x: 'Il est fixé entre le dixième et le quinzième jour. Les œufs épargnés ont éclos ; les larves sont éliminées avant de devenir adultes.' },
      { t: 'La vie normale', x: 'L’attestation arrive, la garantie d’un an commence. Un drap uni reste sur le lit concerné pendant quatre semaines, le temps de vérifier que rien ne revient.' },
    ],
  },
  choisir: {
    titre: 'Six questions à poser avant de confier vos punaises de lit à une entreprise à Carrières-sous-Poissy',
    intro: 'Avec des enfants dans la maison, on veut aller vite, et l’urgence fait oublier les questions simples. Gardez pourtant cette liste près du téléphone : chaque réponse tient en une phrase.',
    criteres: [
      { t: 'Que ferez-vous dans la chambre des enfants ?', x: 'La réponse doit nommer une technique. Nous donnons la priorité au froid et à la vapeur sur les petits lits, et nous expliquons tout emploi d’un autre moyen.' },
      { t: 'Combien vais-je payer, et quand le saurai-je ?', x: 'Avant le rendez-vous, par écrit. Notre premier tarif est de **290 € TTC**, pour un studio ou un T1 ; un logement familial fait l’objet d’un devis gratuit.' },
      { t: 'Reviendrez-vous ?', x: 'Une société de désinsectisation doit prévoir l’éclosion des œufs. Nos deux passages compris sont espacés de dix à quinze jours.' },
      { t: 'Qui tiendra l’appareil ?', x: 'Demandez si le technicien possède le **Certibiocide**, indispensable pour appliquer un insecticide professionnel. Il doit pouvoir le présenter sur place.' },
      { t: 'Que dois-je préparer, exactement ?', x: 'Une bonne liste est courte et adaptée à votre logement. Si l’on vous demande de vider toute la maison sans avoir vu une photo, faites préciser.' },
      { t: 'Que me laisserez-vous ?', x: 'Une attestation avec la date et les pièces traitées, plus une garantie écrite d’un an. Un exterminateur consciencieux n’attend pas que vous les réclamiez.' },
    ],
  },
  faq: [
    { q: 'Un lit d’enfant d’occasion peut-il être débarrassé de ses punaises ?', a: 'Oui, un cadre en bois ou en métal se traite, car toutes ses pièces sont accessibles une fois démontées. Le matelas demande plus de prudence : s’il vient d’une chambre infestée, mieux vaut ne pas l’accepter. Si le lit est déjà monté chez vous, laissez-le en place et montrez-le-nous. Les vis, les barreaux et la plaque de sommier seront inspectés un à un.' },
    { q: 'Les punaises de lit peuvent-elles rester dans le coffre d’une voiture ?', a: 'Un insecte tombé d’un matelas peut s’y trouver quelque temps, mais il a besoin d’un dormeur pour se nourrir. Aspirez le coffre, soulevez le tapis, éclairez les coutures des sièges. Lavez ensuite les plaids et les housses amovibles à 60 °C. Le meilleur moyen reste d’emballer la literie avant le trajet et d’inspecter le logement où elle a séjourné.' },
    { q: 'Peut-on continuer à accueillir des enfants à la maison pendant le traitement ?', a: 'Oui dans bien des cas, à condition d’en parler aux parents et au technicien. Avec le froid ou la vapeur, la pièce se retrouve rapidement. Si un insecticide est appliqué dans une fissure, il faut attendre et aérer selon la consigne donnée. Prévoyez l’intervention un soir ou un samedi, et gardez les draps de chaque enfant séparés jusqu’au second passage.' },
    { q: 'Mon locataire signale des punaises : que dois-je lui répondre en premier ?', a: 'Dites-lui que vous avez bien reçu son message et que vous organisez une intervention. Demandez une photo, le nombre de pièces et l’ancienneté des premières marques. En tant que bailleur, vous devez fournir un logement exempt de nuisibles. Évitez de chercher un responsable dans ce premier échange : le délai compte bien davantage, surtout si d’autres appartements sont mitoyens.' },
    { q: 'Peut-on poser un parquet neuf sur un sol où il y a eu des punaises ?', a: 'Attendez la fin du second passage. Recouvrir les lames avant l’intervention priverait le technicien d’un accès utile. Une fois le contrôle terminé et l’attestation remise, le chantier peut reprendre. Avant la pose, photographiez les joints et le pied des murs : si un doute revenait plus tard, vous sauriez ce qui se trouve sous le nouveau revêtement.' },
    { q: 'Mon mari n’a aucun bouton, moi si : dormons-nous vraiment dans un lit infesté ?', a: 'C’est possible, car deux personnes piquées ne réagissent pas forcément pareil. L’absence de marques chez l’un ne dit rien sur le matelas. Cherchez plutôt des points noirs, des mues et des insectes le long des coutures, des deux côtés du lit. Si vous ne trouvez rien et que les boutons persistent, demandez aussi l’avis d’un médecin.' },
  ],
}
export default plus
