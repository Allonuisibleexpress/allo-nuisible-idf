import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94052', 'Nogent-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un coteau qui descend vers la Marne, un port de plaisance, des guinguettes, un marché couvert et une ville faite surtout d’appartements : à Nogent-sur-Marne, la blatte germanique s’installe dans les cuisines chauffées tandis que la blatte orientale remonte des caves du bas de la ville. Nous identifions l’espèce, puis nous traitons là où elle vit.',
  societe: {
    titre: 'Société de désinsectisation à Nogent-sur-Marne (94130) : du haut du coteau jusqu’au port',
    paras: [
      'Nogent-sur-Marne réunit **32 455 habitants** sur **2,80 km²** (Insee), soit près de **11 600 habitants au km²**. D’après Wikipédia, la ville est bâtie **au flanc d’un coteau** qui domine une boucle de la **Marne**, avec des rues en pente, le **bois de Vincennes** à l’ouest et la rivière au sud. Ce relief a une conséquence directe sur les cafards : en bas, près de l’eau, les sous-sols sont plus humides et les réseaux d’égout plus proches ; en haut, ce sont surtout des immeubles chauffés, où la blatte germanique trouve tout ce qu’il lui faut.',
      'Le parc de logements penche nettement vers le collectif : **84,6 % d’appartements** contre **14,7 % de maisons individuelles** au dernier détail cité par Wikipédia (2009). Un immeuble nogentais, c’est une suite de cuisines reliées par les mêmes descentes d’eau usée, les mêmes gaines et parfois la même cave. Notre **société de désinsectisation** part de ce constat : avant de poser un produit, on cherche si le foyer est chez vous, chez un voisin ou au sous-sol.',
      'Notre équipe est basée à **Saint-Maurice**, à quelques minutes de Nogent, et intervient 7 jours sur 7, y compris le soir et le week-end. Sur la commune, nous traitons aussi les rats, les punaises de lit, les souris, les puces et les nids de frelons : [dératisation à Nogent-sur-Marne](/deratisation/nogent-sur-marne), [punaises de lit à Nogent-sur-Marne](/punaises-de-lit/nogent-sur-marne), [souris à Nogent-sur-Marne](/souris/nogent-sur-marne), [puces à Nogent-sur-Marne](/puces/nogent-sur-marne) et [frelons à Nogent-sur-Marne](/destruction-nid-frelon/nogent-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '11 600 hab/km²', texte: 'environ, à Nogent-sur-Marne (32 455 habitants sur 2,80 km²) : une ville compacte où les logements partagent murs, colonnes d’eau et caves.', source: GEO },
    { valeur: '84,6 %', texte: 'des logements nogentais étaient des appartements selon le recensement cité par Wikipédia : la blatte germanique, qui ne vit qu’à l’intérieur, y est le premier cafard à rechercher.', source: wiki('Nogent-sur-Marne', 'logement') },
    { valeur: '18 à 29 mm', texte: 'pour la blatte orientale, le gros cafard sombre des caves et des égouts. Dans les rues basses proches de la Marne, c’est à elle que nous pensons devant un gros cafard de rez-de-chaussée.', source: WIKI_ORIENTALE },
    { valeur: '30 œufs', texte: 'environ (de 18 à 50) dans chaque oothèque de blatte germanique, une capsule que la femelle garde accrochée sur elle presque jusqu’à l’éclosion (université de Californie).', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Nogent-sur-Marne : ce que nous vérifions dans chacun des six quartiers',
    intro: 'La commune est divisée en six quartiers depuis 2008 (Wikipédia) : **Beauté Baltard**, **le Bois-Porte de Nogent**, **Nogent Village**, **Plaisance** avec les Maréchaux, **le Port sous la Lune** et **les Viselets**. D’un secteur à l’autre, l’altitude, l’âge des bâtiments et la distance à la rivière changent la façon dont les blattes entrent et se cachent.',
    zones: [
      {
        nom: 'Le Port sous la Lune, les guinguettes et la rivière',
        texte: 'Au sud, le long de la **Marne**, Nogent a gardé ses **guinguettes** et son **port de plaisance**, le deuxième d’Île-de-France après celui de l’Arsenal selon Wikipédia. Ici, l’eau et les réseaux d’assainissement sont tout proches : dans les immeubles et les maisons du bord de l’eau, nous guettons l’arrivée de la **blatte orientale** par les regards, les siphons de cave ou les vides sous plancher. Dans les cuisines des établissements riverains, en revanche, c’est la germanique qui profite de la chaleur des fourneaux et des moteurs.',
        photo: photoVille('nogent-sur-marne', 'port-de-nogent.jpg', 'Nogent-sur-Marne : voiliers et vedettes à quai dans le port, au crépuscule', 'Le **port de Nogent** : près de la rivière, caves humides et réseaux d’égout attirent la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Port_Nogent_-_Nogent-sur-Marne_(FR94)_-_2021-02-13_-_1.jpg'),
      },
      {
        nom: 'Beauté Baltard, le marché et la gare du RER A',
        texte: 'Le quartier porte le nom du **pavillon Baltard** et vit autour de la gare de **Nogent-sur-Marne** (RER A) et du **marché central couvert**, dont Wikipédia indique qu’il doit être reconstruit. Étals alimentaires, commerces de bouche, réserves et cartons de livraison : c’est le terrain idéal de la blatte germanique. Pour un commerçant, nous intervenons en dehors des heures d’ouverture et laissons un compte rendu daté, utile en cas de contrôle.',
        photo: photoVille('nogent-sur-marne', 'pavillon-baltard.jpg', 'Le pavillon Baltard à Nogent-sur-Marne', 'Le **pavillon Baltard** : autour, marché et commerces de bouche, où les cartons de livraison transportent parfois des oothèques.', 'Nogent94130', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Nogent-sur-Marne_Pavillon_Baltard_20110707.jpg'),
      },
      {
        nom: 'Nogent Village, autour de l’église Saint-Saturnin',
        texte: 'Le cœur ancien de la commune garde des maisons de bourg et de petits immeubles à flanc de coteau, avec des **caves voûtées**, des murs épais et des canalisations remaniées plusieurs fois. Les cafards y empruntent les passages que le temps a ouverts : fissure derrière un évier, gaine de chauffage, trappe de cave mal jointe. Nous examinons la cuisine et la salle d’eau, puis descendons au sous-sol, car une infestation qui revient sans cesse au rez-de-chaussée peut partir d’en dessous.',
        photo: photoVille('nogent-sur-marne', 'eglise-saint-saturnin.jpg', 'Le clocher et la façade de l’église Saint-Saturnin à Nogent-sur-Marne', 'L’**église Saint-Saturnin**, dans le vieux Nogent : caves voûtées et vieilles canalisations à contrôler en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Saturnin_-_Nogent-sur-Marne_(FR94)_-_2023-02-27_-_1.jpg'),
      },
      {
        nom: 'L’est de la ville, le viaduc et la gare du RER E',
        texte: 'À l’est, le **viaduc** de la ligne Paris-Mulhouse franchit la vallée : construit dans les années 1850, dynamité en 1944 et doté d’arches en béton armé en 1945 (Wikipédia), il porte aujourd’hui le **RER E** vers la gare de **Nogent - Le Perreux**. C’est aussi de ce côté que l’**A86** passe en tunnel sous la ville. Immeubles le long des axes, rez-de-chaussée commerçants et pavillons se partagent ce secteur : nous y cherchons la germanique dans les cuisines et l’orientale dans les sous-sols.',
        photo: photoVille('nogent-sur-marne', 'viaduc-vers-1900.jpg', 'Carte postale ancienne du viaduc de Nogent-sur-Marne vers 1900', 'Le **viaduc** vers 1900 : sous ses arches, la ville a grandi en immeubles et pavillons, chacun avec ses propres accès pour les blattes.', 'Carte postale ancienne, scan Claude Shoshany', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:NOGENT_-_Vue_panoramique_du_Viaduc.jpg'),
      },
      {
        nom: 'Plaisance, les Maréchaux et les Viselets, sur les hauteurs',
        texte: 'Le point culminant de Nogent se trouve au nord-est, dans le quartier des **Maréchaux**, près du **fort de Nogent** (Wikipédia). Les hauteurs comptent des résidences en copropriété, avec leurs halls, leurs locaux à déchets et leurs colonnes d’eau, mais aussi des pavillons. Dans une résidence, une colonie installée dans une gaine ne se règle pas appartement par appartement : nous traitons votre logement et préparons un constat que le **syndic** peut utiliser pour lancer un traitement de l’immeuble.',
        photo: photoVille('nogent-sur-marne', 'residence-vergers-du-fort.jpg', 'Les balcons arrondis en brique de la résidence des Vergers-du-Fort à Nogent-sur-Marne', 'Les balcons de brique des **Vergers-du-Fort** : en résidence, les blattes passent d’un logement à l’autre par les gaines communes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Vergers_Fort_-_Nogent-sur-Marne_(FR94)_-_2020-08-25_-_5.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Nogent-sur-Marne ? Les 4 photos qui tranchent',
    intro: 'Sur le coteau nogentais, deux blattes se partagent la ville : l’une dans les appartements, l’autre dans les sous-sols du bas de la commune. Les traitements n’ont rien à voir. Regardez ces photos, puis envoyez-nous la vôtre sur WhatsApp pour confirmation.',
    items: [
      {
        nom: 'La blatte germanique, celle des cuisines',
        texte: 'Elle mesure **13 à 16 mm**, elle est brun clair et porte **deux bandes sombres** sur l’avant du corps, juste derrière la tête. Elle ne sort jamais des bâtiments : on la trouve contre les moteurs du frigo, sous l’évier, dans le four ou dans les charnières de placard. À Nogent, c’est la blatte que nous cherchons d’abord en appartement, et le **gel appât** est notre première réponse.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : brun clair, deux bandes foncées, celle des cuisines d’immeubles nogentais.' },
      },
      {
        nom: 'La blatte orientale, celle des caves du bas de la ville',
        texte: 'Plus grosse (**18 à 29 mm**), marron très foncé à noire et brillante, elle se déplace lentement et ne vole pas. Elle vit dans les **caves**, les **égouts** et les canalisations, et remonte par un siphon desséché ou un trou autour d’un tuyau. Les rues proches du port et de la Marne y sont plus exposées que les étages du haut de la ville.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, noire et luisante : un cafard de sous-sol, à surveiller près de la Marne.' },
      },
      {
        nom: 'L’oothèque, la preuve d’une reproduction',
        texte: 'C’est une petite capsule brune, allongée, qui renferme les œufs. Celle de la germanique fait **environ 6 mm** et contient une trentaine d’œufs ; la femelle la transporte au bout de son abdomen presque jusqu’à l’éclosion, après une incubation d’**environ 30 jours**. Celle de l’orientale, avec **12 à 18 œufs**, est déposée près de la nourriture. Une seule oothèque trouvée dans un tiroir suffit à justifier un traitement ([oothèques : comment les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** et son **oothèque** : chaque capsule annonce une nouvelle génération.' },
      },
      {
        nom: 'Les jeunes blattes, petites et sans ailes',
        texte: 'Les jeunes mesurent **environ 3 mm** à la sortie de l’oothèque. Ils sont foncés, sans ailes, et grandissent par mues successives. Au premier coup d’œil, on croit voir des fourmis ou des petits coléoptères. Si vous voyez des individus de tailles différentes, la colonie a déjà plusieurs générations derrière elle ([à quoi ressemble un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes** : quelques millimètres, foncées, sans ailes, à ne pas confondre avec des fourmis.' },
      },
    ],
  },
  local: {
    titre: 'Nogent-sur-Marne au quotidien : coteau, rivière, marché et immeubles chauffés',
    paras: [
      'Le relief compte plus qu’on ne le croit. Sur un coteau, les eaux usées descendent vers la rivière, et les sous-sols du bas de la ville sont plus humides que ceux du haut. La **blatte orientale**, qui recherche l’humidité et la fraîcheur des caves, y trouve son compte : une cave inondée de temps à autre, un regard dont le tampon ferme mal ou un siphon de sol jamais rempli lui ouvrent un chemin vers le rez-de-chaussée. Dans les étages, en revanche, l’air est plus sec et plus chaud, et c’est la germanique qui domine.',
      'Les immeubles chauffés expliquent pourquoi les cafards ne connaissent pas de saison à Nogent. L’université Rutgers observe que le développement de la blatte germanique s’arrête presque sous **15 °C** (détails dans notre [guide du cycle de vie du cafard](/blog/cycle-de-vie-cafard)). Or une cuisine d’appartement ne descend jamais à cette température en hiver, et l’arrière d’un réfrigérateur encore moins. Une colonie découverte en décembre n’a donc aucune raison de disparaître avec le froid : il faut la traiter.',
      'La vie commerçante de Nogent, avec son **marché couvert**, ses commerces de centre-ville et les guinguettes du bord de Marne, multiplie les livraisons. Les blattes ne voyagent pas sur les gens, mais elles se glissent dans les **cartons ondulés**, les cagettes et les palettes, où elles peuvent déposer leurs oothèques. Pour un professionnel comme pour un particulier, ouvrir et jeter les emballages dès réception reste le geste le moins coûteux pour éviter une infestation.',
      'Enfin, Nogent est une ville de passage, desservie par deux lignes de RER (A à Nogent-sur-Marne, E à Nogent - Le Perreux) et proche de la ligne 1 au château de Vincennes. À chaque changement d’occupant, des meubles et de l’électroménager d’occasion peuvent circuler. Avant de brancher un micro-ondes récupéré ou d’installer un meuble de cuisine acheté d’occasion, retournez-le, éclairez les fentes et les grilles du moteur : c’est là que peut voyager une colonie entière ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Nogent-sur-Marne (94130) : comment se déroule notre passage',
    etapes: [
      { t: 'Le devis à distance', x: 'Une photo prise sur WhatsApp (l’insecte, des déjections noires en grains ou une capsule d’œufs) nous suffit pour savoir à quelle blatte vous avez affaire et chiffrer le traitement. Un T1 ou un T2 démarre **à 120 € TTC** ; au-delà, ou pour un commerce, le prix est donné par écrit avant le déplacement ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'L’inspection de la cuisine au sous-sol', x: 'Le technicien éclaire les dessous d’évier, les plinthes, les charnières, l’arrière du four et du réfrigérateur, puis les passages de tuyaux. À Nogent, il remonte aussi la piste vers la **cave** quand le logement est en bas de coteau, et repère les regards ou siphons par lesquels une blatte orientale peut remonter.' },
      { t: 'Le traitement adapté à l’espèce', x: 'Contre la germanique, un **gel appât** professionnel posé en points discrets dans les zones de passage, complété au besoin par une **pulvérisation ciblée** d’insecticide professionnel par un technicien **Certibiocide**. Contre l’orientale, traitement des caves, des pièces d’eau et des entrées de canalisation. La **vapeur sèche** sert là où l’on préfère ne pas mettre de produit, près des aliments notamment.' },
      { t: 'Le suivi et l’attestation', x: 'Les œufs à l’abri dans leur oothèque éclosent après notre passage : un contrôle est donc prévu selon ce que dit le devis, pour compléter si besoin. Vous recevez une **attestation** à transmettre au propriétaire, au syndic ou à un inspecteur d’hygiène, et le traitement est **garanti un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Nogent-sur-Marne (94130) : cinq exemples types',
    cas: [
      { t: 'Le rez-de-chaussée près de la Marne', x: 'De gros cafards noirs, quelques-uns seulement mais chaque semaine, surtout le soir près de la salle d’eau ou des toilettes : c’est le profil de la **blatte orientale** qui remonte des réseaux. Le gel de cuisine ne suffit pas. Nous traitons la cave et les pièces d’eau, vérifions les siphons secs et indiquons les passages à reboucher ([gros cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'L’appartement d’une copropriété sur les hauteurs', x: 'Le traitement du commerce n’a rien changé : les petites blattes brunes reviennent par la gaine derrière l’évier. Dans ce cas, le foyer est peut-être partagé avec un ou plusieurs voisins. Nous traitons votre logement, notons les points d’entrée et vous remettons un document à adresser au **syndic** pour une intervention sur la colonne.' },
      { t: 'Le commerce de bouche près du marché', x: 'Réserve chaude, chambre froide, cartons empilés : la blatte germanique s’y plaît. Le règlement européen sur l’hygiène des denrées impose aux exploitants des procédures contre les nuisibles. Nous proposons des passages réguliers hors des heures d’ouverture, un registre et des attestations ([plan de lutte contre les nuisibles en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'La maison ancienne du vieux Nogent', x: 'Cave voûtée, canalisations anciennes, cuisine au rez-de-chaussée : les deux espèces peuvent cohabiter. Nous traitons au gel dans la cuisine et de façon ciblée au sous-sol, puis nous expliquons comment fermer les accès autour des tuyaux et quels siphons garder en eau ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'La blatte aperçue dans une chambre', x: 'Une blatte dans une chambre, loin de la cuisine, fait craindre une colonie devenue trop grande pour sa cachette d’origine, ou une gaine qui relie les pièces. Nous cherchons la source de chaleur la plus proche (salle d’eau attenante, radiateur, multiprise chargée) et traitons l’ensemble du logement ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Nogent-sur-Marne : le traitement est-il pour le locataire, le propriétaire ou la copropriété ?',
    paras: [
      'Selon l’article 6 de la loi du 6 juillet 1989, le bailleur doit louer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. À Nogent, où un peu plus de la moitié des résidences principales seulement étaient occupées par leur propriétaire (52,7 % en 2009, d’après Wikipédia), la question concernait alors près d’un logement sur deux. Des blattes repérées dès l’emménagement, ou dans les premières semaines, désignent en principe le **propriétaire** comme payeur : signalez-les par écrit avec des photos datées.',
      'Lorsqu’une infestation apparaît plus tard et reste limitée à un logement, le traitement est habituellement à la charge de l’occupant. Si elle s’étend à plusieurs appartements ou aux **parties communes** (caves, local à poubelles, gaines techniques), c’est au **syndic** ou au **bailleur** d’organiser une désinsectisation de l’immeuble. Service-public.fr range cette désinsectisation des parties communes parmi les **charges récupérables** sur les locataires.',
      'Concrètement, dans une copropriété du coteau, un traitement coordonné de toute une colonne est plus cohérent que des interventions isolées qui se succèdent. Notre attestation détaille les pièces traitées, l’espèce identifiée et les accès repérés : elle sert de base pour demander au syndic une action collective ([qui paie en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-cafards à Nogent-sur-Marne ?', a: 'Un T1 ou un T2 se traite **à partir de 120 € TTC**. Pour une maison, un grand appartement, une infestation installée ou un commerce, nous établissons un devis gratuit sur photo ou par téléphone, toujours avant de nous déplacer ([le détail de nos prix](/tarifs/cafards)).' },
    { q: 'J’habite près du port : pourquoi ai-je de gros cafards noirs au rez-de-chaussée ?', a: 'Ce sont très probablement des **blattes orientales**. Elles vivent dans les caves et les réseaux d’égout, plus proches et plus humides en bas du coteau, près de la Marne. Elles remontent par un siphon sec, une bonde de cave ou un trou autour d’une canalisation. Le traitement vise le sous-sol et les pièces d’eau, pas seulement la cuisine.' },
    { q: 'Les guinguettes et restaurants du bord de Marne peuvent-ils faire appel à vous ?', a: 'Oui. Nous intervenons avant le service ou après la fermeture, avec un plan de lutte adapté, un registre des passages et une attestation à présenter lors d’un contrôle. Le règlement (CE) 852/2004 impose aux exploitants du secteur alimentaire des procédures de lutte contre les nuisibles.' },
    { q: 'Je vis en copropriété sur les hauteurs de Nogent et les cafards reviennent : que faire ?', a: 'Dans un immeuble, les blattes se déplacent par les gaines et les colonnes d’eau. Si un voisin reste infesté, le problème revient. Faites traiter votre logement, faites boucher les passages de tuyaux, puis demandez au syndic, avec notre constat, un traitement par colonne ou de tout l’immeuble.' },
    { q: 'Ma maison du vieux Nogent a une cave voûtée : est-ce un risque pour les cafards ?', a: 'Une cave ancienne n’attire pas forcément les blattes, mais ses fissures, ses canalisations remaniées et son humidité leur conviennent. Faites couler de l’eau chaque semaine dans les siphons de sol, fermez les trous autour des tuyaux et ne stockez pas de cartons au sous-sol. Si vous voyez de gros cafards sombres, envoyez une photo.' },
    { q: 'Je tiens un commerce près du marché couvert : à quel rythme faut-il traiter ?', a: 'Cela dépend de l’activité, des denrées stockées et de l’historique. Un commerce alimentaire a intérêt à un suivi régulier plutôt qu’à des interventions d’urgence. Nous fixons ce rythme avec vous après une première visite, et chaque passage est consigné dans un registre.' },
    { q: 'Le bois de Vincennes fait-il venir les cafards dans les immeubles proches ?', a: 'Non, pas les espèces qui posent problème dans les logements. La blatte germanique vit uniquement à l’intérieur des bâtiments, et l’orientale se tient surtout dans les caves et les égouts. Les insectes croisés dans les feuilles mortes du bois sont généralement d’autres espèces, sans lien avec une infestation domestique ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Les travaux autour de la gare du RER A peuvent-ils déplacer des cafards ?', a: 'Les chantiers de démolition ou de rénovation peuvent déranger des colonies installées dans des sous-sols et des réseaux, qui cherchent alors un nouvel abri. Si des blattes apparaissent soudainement dans un immeuble voisin d’un chantier, signalez-le au syndic et faites identifier l’espèce avant d’acheter un produit.' },
    { q: 'Combien de temps faut-il pour se débarrasser des cafards ?', a: 'Avec un gel appât, la baisse se voit nettement après **une semaine ou plus**, selon l’université de Californie. Comptez deux à trois semaines pour juger le résultat. Les jours qui suivent le passage, quelques blattes peuvent encore sortir : elles viennent manger l’appât et meurent ensuite.' },
    { q: 'Dois-je partir de chez moi pendant le traitement ?', a: 'Pas avec un traitement au gel seul. Si une pulvérisation est nécessaire, le technicien vous demande de quitter les pièces traitées quelques heures et d’aérer au retour. La durée exacte dépend du produit : elle vous est indiquée sur place, en tenant compte des enfants, des femmes enceintes et des animaux.' },
    { q: 'Pourquoi éviter les bombes insecticides avant votre venue ?', a: 'Une bombe ou un fumigène fait fuir les blattes vers les murs, les gaines et les logements voisins, et laisse sur les surfaces un dépôt qui rend le gel moins attirant. Résultat : le traitement professionnel prend plus de temps. Si vous en avez utilisé, dites-le-nous au moment du devis ([les limites du fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards présentent-ils un risque pour la santé ?', a: 'Ils passent des poubelles et des canalisations aux plans de travail et peuvent salir les aliments. Leurs déjections et leurs mues contiennent des **allergènes** capables d’aggraver l’asthme, notamment chez l’enfant (Wikipédia). Dans une cuisine, mieux vaut agir dès les premiers signes.' },
    { q: 'Le gel acheté en magasin ne fonctionne pas chez moi : pourquoi ?', a: 'Regardez comment il a été posé : en trop grosses quantités, loin des cachettes ou à côté de surfaces traitées à la bombe, il perd son intérêt. L’échec peut aussi venir du fait que l’insecte n’est pas une germanique. Un technicien place l’appât au plus près des colonies et l’associe à d’autres moyens si nécessaire ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Proposez-vous une méthode sans insecticide ?', a: 'Oui, la **vapeur sèche** : une vapeur très chaude, peu humide, qui tue blattes et oothèques dans les joints, derrière la cuisinière et dans les recoins accessibles. Elle a ses limites face à une colonie logée dans une gaine ou un doublage de mur, et nous vous le disons dès le diagnostic.' },
    { q: 'Comment préparer mon appartement avant votre passage ?', a: 'Videz le dessous de l’évier et les placards bas, rangez les aliments dans des boîtes fermées, dégagez l’accès au réfrigérateur et à la cuisinière, et passez l’aspirateur sans lessiver les plinthes. Ne pulvérisez aucun produit pendant les jours qui précèdent.' },
    { q: 'Que se passe-t-il si les cafards réapparaissent après le traitement ?', a: 'Le traitement est **garanti un an** dans les pièces traitées. Si des blattes reviennent, prévenez-nous : nous revenons constater, chercher l’origine (oothèque éclose, voisin infesté, aliment laissé accessible) et retraiter. La garantie suppose de suivre les consignes remises après l’intervention.' },
    { q: 'L’acide borique ou le bicarbonate peuvent-ils suffire ?', a: 'Sur un début de problème, ils peuvent réduire un peu le nombre d’adultes, mais ils agissent lentement et n’atteignent pas les œufs protégés dans l’oothèque. Face à une colonie installée derrière l’électroménager, ils ne suffisent pas ([remèdes maison : ce qu’il faut en attendre](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Petits insectes bruns dans un sachet de farine : est-ce un cafard ?', a: 'Pas forcément. Les très petits insectes dans les farines, les céréales ou les épices font plutôt penser à des mites ou à des charançons alimentaires. Une blatte germanique adulte mesure 13 à 16 mm, avec deux bandes sombres derrière la tête. Une photo nette nous permet de trancher ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Intervenez-vous dans les communes autour de Nogent-sur-Marne ?', a: 'Oui, notamment dans les communes qui touchent Nogent : [Fontenay-sous-Bois](/cafards/fontenay-sous-bois), [Le Perreux-sur-Marne](/cafards/le-perreux-sur-marne), [Champigny-sur-Marne](/cafards/champigny-sur-marne), [Joinville-le-Pont](/cafards/joinville-le-pont) et le [12e arrondissement de Paris](/cafards/paris-12), par le bois de Vincennes. Nous couvrons aussi l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment vous joindre pour des cafards à Nogent-sur-Marne, même en urgence ?', a: 'Appelez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp. Nous répondons 7 jours sur 7, soirs et week-ends compris au même tarif. Une **urgence** (cuisine professionnelle avant un contrôle, bébé dans le logement, blattes en plein jour) est traitée en priorité.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    wiki('Nogent-sur-Marne', 'coteau, Marne, quartiers, logement, transports, viaduc, port'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Nogent-sur-Marne (94130) : 7 points à retenir',
      points: [
        '**Tarif connu d’avance** : à partir de 120 € TTC pour un T1 ou un T2, devis gratuit pour une maison, un grand logement ou un commerce ([tarifs](/tarifs/cafards)).',
        '**Deux espèces, deux traitements** : la germanique dans les cuisines des immeubles, l’orientale dans les caves du bas de la ville.',
        '**Le relief compte** : plus on descend vers la Marne, plus il faut regarder les sous-sols et les canalisations.',
        '**Gel appât** pour la germanique, **pulvérisation ciblée** sur une forte infestation, **vapeur sèche** sans produit près des aliments.',
        '**Garantie d’un an** et attestation pour le propriétaire, le syndic ou un contrôle d’hygiène.',
        '**Copropriété** : les gaines et les caves relèvent du syndic, qui peut faire traiter tout l’immeuble.',
        '**7 jours sur 7**, soirées et week-ends compris, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Taille des blattes, nombre d’œufs, délai d’action du gel : chaque chiffre de cette page est tiré d’une source publique (universités, Wikipédia, textes officiels). Pour le détail des espèces, voyez notre page [cafards et blattes en Île-de-France](/services/cafards-blattes) et le [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Plus bas sur la page, des photos de cuisines prises après nos traitements. Pour savoir si l’insecte que vous voyez est bien une blatte, comparez avec [ces insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Nos méthodes de traitement des cafards à Nogent-sur-Marne',
      intro: 'Un appartement des hauteurs, une maison à cave voûtée et une cuisine professionnelle près du marché n’appellent pas la même réponse. Le technicien choisit la méthode après l’inspection et vous explique son choix.',
      items: [
        { t: 'Gel appât', x: 'Déposé en points discrets dans les charnières, sous l’évier et derrière l’électroménager, il est consommé puis ramené dans les cachettes, où il touche d’autres blattes. L’université de Californie le juge plus efficace que les pulvérisations contre la germanique.' },
        { t: 'Pulvérisation ciblée', x: 'Réservée aux fortes infestations et aux caves, avec un insecticide professionnel à effet rémanent appliqué par un technicien **Certibiocide** dans les plinthes, les gaines et les fissures, jamais sur les surfaces alimentaires.' },
        { t: 'Vapeur sèche', x: 'Une vapeur très chaude détruit insectes et oothèques dans les joints de carrelage et les recoins, sans produit : utile près des denrées, dans un commerce, ou chez les personnes qui veulent limiter l’insecticide.' },
        { t: 'Colmatage des accès', x: 'Passages de tuyaux sous l’évier, coffrages, trous autour des descentes d’eau, bondes de cave : nous indiquons ce qu’il faut boucher, car un accès ouvert ramène les blattes du voisin ou du sous-sol.' },
        { t: 'Ce que nous déconseillons', x: 'Les fumigènes et bombes du commerce : ils déplacent le problème vers les murs et les voisins et contaminent les appâts. Ils compliquent un traitement professionnel au lieu de le faciliter.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Nogent-sur-Marne',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Devis gratuit sur photo, à partir de 120 € TTC pour un petit logement : vous savez ce que vous payez avant notre arrivée.' },
        { t: 'Une identification sérieuse', x: 'Germanique en étage, orientale au sous-sol : nous vérifions l’espèce, parce que l’endroit à traiter en dépend.' },
        { t: 'Une inspection jusqu’à la cave', x: 'Sur un coteau, le foyer est parfois sous vos pieds : nous ne nous arrêtons pas à la cuisine.' },
        { t: 'Des techniciens certifiés', x: 'Tous titulaires du **Certibiocide**, avec des produits autorisés posés hors de portée des enfants et des animaux.' },
        { t: 'Un document qui sert', x: 'Notre attestation liste l’espèce, les pièces traitées et les accès repérés : utile face au propriétaire, au syndic ou à un inspecteur.' },
        { t: 'Une équipe voisine', x: 'Basés à Saint-Maurice, nous revenons facilement à Nogent pour un contrôle ou un passage de suivi.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Nogent-sur-Marne : ce qu’il faut faire et éviter',
      faire: [
        'Mettre farine, riz, biscuits et croquettes dans des **boîtes hermétiques**.',
        'Laisser l’évier **sec** le soir et ne garder aucune vaisselle sale.',
        'Fermer la **poubelle** et la descendre chaque jour.',
        'Remplir d’eau les **siphons** peu utilisés, surtout en cave ou au rez-de-chaussée.',
        'Photographier un insecte, des **déjections** ou une capsule d’œufs pour le devis.',
      ],
      eviter: [
        'Pulvériser une **bombe** ou lancer un **fumigène** dans les jours qui précèdent.',
        'Lessiver à grande eau les plinthes et le dessous d’évier **la veille** du traitement.',
        'Stocker des **cartons** à la cave ou derrière les meubles de cuisine.',
        'Déplacer un appareil infesté dans une **autre pièce** ou un autre logement.',
        'Croire que l’**hiver** réglera le problème : un appartement chauffé reste favorable aux blattes.',
      ],
      note: 'Pour comprendre d’où viennent les blattes des salles de bains : [cafards dans la salle de bain et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'À Nogent-sur-Marne, le prix d’un traitement anti-cafards varie selon la surface, l’espèce (germanique ou orientale), la présence d’une cave à traiter et l’ampleur de l’infestation. Il vous est communiqué avant tout déplacement.',
    garantie: {
      titre: 'Garantie d’un an sur le traitement des cafards à Nogent-sur-Marne',
      paras: [
        'Une réapparition a toujours une cause, et c’est elle que nous cherchons en premier. À Nogent, nous pensons à une **cave** non traitée en bas de coteau, à un appartement voisin resté infesté dans une copropriété, puis à des oothèques écloses après le passage. Parfois, c’est un appât recouvert par un produit du commerce ou une gamelle laissée la nuit.',
        'Pendant **douze mois**, si des blattes reviennent dans les pièces traitées, nous revenons faire le constat et compléter le traitement. Lorsque la source se trouve hors de chez vous (parties communes, logement mitoyen), notre rapport vous aide à demander au syndic ou au bailleur une intervention plus large.',
      ],
    },
    pros: {
      titre: 'Commerces, guinguettes et copropriétés de Nogent-sur-Marne : un suivi anti-cafards',
      intro: 'Pour un exploitant alimentaire, la lutte contre les nuisibles fait partie des obligations d’hygiène fixées par le règlement européen 852/2004. Nous l’organisons avec vous, au rythme de votre activité.',
      items: [
        { t: 'Restaurants et guinguettes', x: 'Cuisine, plonge, réserves et moteurs de froid : passages hors service, plan de lutte écrit, registre et attestation pour les contrôles.' },
        { t: 'Commerces du centre et du marché', x: 'Contrôle des livraisons et des réserves, gel dans les zones chaudes, suivi adapté aux denrées stockées.' },
        { t: 'Syndics de copropriété', x: 'Traitement d’une colonne ou d’un immeuble, caves et locaux à déchets compris, avec un compte rendu par logement visité.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement entre deux locations, avec une attestation qui prouve que le logement est remis sans nuisibles.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des cafards à Nogent-sur-Marne après notre passage',
      items: [
        { t: 'Garder les siphons en eau', x: 'Une bonde de cave ou un lavabo inutilisé qui sèche devient une porte d’entrée pour la blatte orientale : faites couler l’eau chaque semaine.' },
        { t: 'Couper l’accès à la nourriture', x: 'Boîtes fermées, miettes ramassées sous le grille-pain et le micro-ondes, gamelle de l’animal rangée le soir.' },
        { t: 'Boucher les passages', x: 'Un joint de mastic autour des tuyaux sous l’évier et des descentes d’eau ferme la route des blattes venues d’à côté.' },
        { t: 'Ne pas garder de cartons', x: 'Ils retiennent chaleur et humidité, et les femelles y collent leurs oothèques : sortez-les rapidement.' },
        { t: 'Surveiller avec des pièges', x: 'Un piège collant derrière le réfrigérateur et un autre sous l’évier, comme le conseille l’université du Kentucky, signalent tout de suite un retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Nogent-sur-Marne (94130) : un exterminateur rapidement chez vous',
      paras: [
        'Des blattes qui circulent en plein jour, une cuisine de restaurant à remettre en ordre avant une inspection, un logement où vit un nourrisson ou une personne asthmatique : ces **urgences** passent en priorité dans notre planning, 7 jours sur 7.',
        'Envoyez une photo sur WhatsApp ou composez le **07 68 07 72 19** : vous obtenez un prix et un créneau. Notre **exterminateur de cafards** arrive de Saint-Maurice avec le gel, le pulvérisateur et l’appareil à vapeur, de quoi commencer le traitement dès la première visite.',
      ],
    },
    mairieNote: 'À Nogent-sur-Marne, des cafards dans les caves ou les gaines d’un immeuble se signalent d’abord au **syndic** ou au **bailleur**, par écrit. Si la situation dure et met en cause la salubrité de l’immeuble, la mairie peut être saisie, puisqu’elle veille au respect des règles d’hygiène sur la commune.',
  },
}
export default fiche
