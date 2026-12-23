import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94018', 'Charenton-le-Pont')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Presque uniquement des appartements, une ville coupée par les voies ferrées et l’A4, un confluent, un sous-sol creusé d’anciennes carrières : à Charenton-le-Pont, les cafards passent d’un logement à l’autre par les gaines des copropriétés. Notre base de Saint-Maurice est juste à côté ; nous trouvons le foyer, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Charenton-le-Pont (94220) : une petite ville très dense, de la Seine au bois',
    paras: [
      'Avec **28 830 habitants** sur **1,85 km²** (Insee), Charenton-le-Pont dépasse **15 500 habitants au km²**. Wikipédia la classe parmi les plus petites communes du Val-de-Marne, entièrement urbanisée, avec l’une des densités les plus élevées de la petite couronne. Sur un territoire aussi resserré, les immeubles se touchent, partagent des murs mitoyens et parfois des sous-sols : quand une colonie de blattes s’installe quelque part, elle a vite des voisins à visiter.',
      'Le chiffre qui résume la ville pour un désinsectiseur : en 2021, **97,8 % des logements** charentonnais étaient des appartements, et seulement **1,7 %** des maisons individuelles (Wikipédia). Le cafard que l’on rencontre ici est donc d’abord la **blatte germanique**, celle qui vit dans les cuisines chauffées et suit les canalisations d’un étage à l’autre. Notre **société de désinsectisation** commence chaque visite en cherchant d’où viennent les insectes : de votre logement, d’une gaine commune ou de la cave.',
      'Nous sommes installés à **Saint-Maurice**, la commune qui borde Charenton à l’est : nos techniciens y passent très régulièrement, 7 jours sur 7, soirs et week-ends compris. Sur la commune, nous traitons également les rats, les punaises de lit, les souris, les acariens et les situations d’accumulation : [dératisation à Charenton-le-Pont](/deratisation/charenton-le-pont), [punaises de lit à Charenton-le-Pont](/punaises-de-lit/charenton-le-pont), [souris à Charenton-le-Pont](/souris/charenton-le-pont), [acariens à Charenton-le-Pont](/acariens/charenton-le-pont) et [nettoyage Diogène à Charenton-le-Pont](/nettoyage-diogene/charenton-le-pont).',
    ],
  },
  chiffres: [
    { valeur: '15 500 hab/km²', texte: 'et plus à Charenton-le-Pont (28 830 habitants sur 1,85 km²) : des immeubles serrés, des murs mitoyens et des colonnes d’eau partagées par des dizaines de cuisines.', source: GEO },
    { valeur: '97,8 %', texte: 'des logements de Charenton étaient des appartements en 2021, d’après Wikipédia. Autrement dit, presque chaque cafard de la ville vit dans un immeuble.', source: wiki('Charenton-le-Pont', 'habitat et logement') },
    { valeur: '6 mm', texte: 'environ : la longueur de l’oothèque de la blatte germanique, la capsule qui protège une trentaine d’œufs. Trouvée dans un placard, elle prouve que la colonie se reproduit sur place.', source: WIKI_GERMANIQUE },
    { valeur: '1 semaine', texte: 'au minimum avant de voir nettement moins de blattes avec un gel appât, selon l’université de Californie. Un traitement réussi se juge sur plusieurs semaines.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Charenton-le-Pont : les cinq secteurs que nous visitons le plus',
    intro: 'La municipalité découpe la ville en cinq quartiers : **Valmy**, **Bercy**, **Centre**, **Pasteur** et **Pont** (Wikipédia). Entre la lisière du bois de Vincennes au nord et le confluent de la Seine et de la Marne au sud, chacun a ses immeubles, ses caves et ses points faibles face aux blattes.',
    zones: [
      {
        nom: 'Le Pont, l’île Martinet et les bords de Marne',
        texte: 'Le quartier du **Pont** doit son nom au pont de Charenton, qui franchit la Marne et porte la route nationale 6. C’est l’un des plus anciens noyaux habités : le **Bourg du Pont** était, d’après Wikipédia, un lieu d’auberges et de débits de boisson. Les immeubles anciens y côtoient l’eau, séparés d’elle par l’autoroute. Près des rivières, nous regardons de près les **caves**, les regards et les canalisations, par où la **blatte orientale** peut remonter jusqu’aux rez-de-chaussée.',
        photo: photoVille('charenton-le-pont', 'ile-martinet.jpg', 'Le quai de l’île Martinet avec une péniche amarrée sur la Marne et un talus arboré à Charenton-le-Pont', 'L’**île Martinet**, sur la Marne : au bord de l’eau, les sous-sols humides conviennent à la blatte orientale.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Martinet_en_2021_vue_vers_l%27amont.jpg'),
      },
      {
        nom: 'Bercy, ses tours et son centre commercial',
        texte: 'À l’ouest, le quartier **Bercy** regroupe immeubles de grande hauteur, parkings, commerces et le centre commercial **Bercy 2**, dont Wikipédia signale un projet de restructuration lié à la ZAC parisienne de Bercy-Charenton. Dans une tour, les cuisines sont alignées sur les mêmes colonnes ; dans une galerie marchande, restauration rapide et réserves concentrent chaleur et denrées. Les deux situations demandent un traitement coordonné, logement par logement ou boutique par boutique.',
        photo: photoVille('charenton-le-pont', 'quai-de-bercy.jpg', 'Le quai de Bercy à Charenton-le-Pont, avec les tours en arrière-plan', 'Le **quai de Bercy** et ses tours : dans un immeuble haut, les blattes circulent le long des colonnes d’eau.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_de_Bercy_%C3%A0_Charenton.jpg'),
      },
      {
        nom: 'Le Centre, la mairie et l’ancien bourg des Carrières',
        texte: 'Charenton a conservé, selon Wikipédia, un centre architecturalement cohérent autour de sa **mairie** et de son église. Le nom même de la ville viendrait d’un radical signifiant « pierre », en lien avec l’extraction de la pierre de liais au **bourg des Carrières**. Immeubles anciens, caves profondes, commerces en pied d’immeuble : les blattes germaniques y occupent les cuisines, et les sous-sols anciens offrent des passages entre bâtiments que nous recherchons avant de traiter.',
        photo: photoVille('charenton-le-pont', 'hotel-de-ville.jpg', 'L’hôtel de ville de Charenton-le-Pont, en brique et pierre', 'L’**hôtel de ville** : autour, le centre ancien, ses commerces et ses caves reliées par d’anciens passages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Charenton-le-Pont_(FR94)_-_2020-10-14_-_1.jpg'),
      },
      {
        nom: 'Conflans, au-dessus du confluent',
        texte: 'La Seine et la Marne se rejoignent sur la commune, au lieu-dit **Conflans-l’Archevêque**, dont le village dominait autrefois le confluent (Wikipédia). Le secteur garde un parc en pente et des résidences tournées vers l’eau. Ici, l’enjeu est double : les cuisines des étages, où la germanique se plaît, et les locaux en sous-sol, plus frais et plus humides, qu’il faut inspecter quand on voit de gros cafards sombres au rez-de-chaussée.',
        photo: photoVille('charenton-le-pont', 'parc-de-conflans.jpg', 'Les escaliers et les massifs arborés du parc de Conflans à Charenton-le-Pont', 'Le **parc de Conflans**, au-dessus du confluent : les résidences voisines ont des sous-sols à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Conflans_-_Charenton-le-Pont_(FR94)_-_2021-01-03_-_1.jpg'),
      },
      {
        nom: 'Valmy, Pasteur et la ligne 8 jusqu’au bois',
        texte: 'Au nord, l’**avenue de Gravelle** longe le bois de Vincennes en traversant les quartiers de Valmy et du Centre ; Wikipédia y décrit des hôtels particuliers et des immeubles de styles très variés. Plus bas, la **ligne 8** dessert la ville aux stations **Liberté** et **Charenton - Écoles**. Grands appartements anciens comme studios récents ont le même point faible : une cuisine reliée aux voisins par les descentes d’eau. C’est là que nous concentrons l’inspection.',
        photo: photoVille('charenton-le-pont', 'metro-charenton-ecoles.jpg', 'La salle des billets de la station Charenton-Écoles, sur la ligne 8', 'La station **Charenton - Écoles** : les immeubles desservis par la ligne 8 sont faits presque uniquement d’appartements.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Station_m%C3%A9tro_Charenton-Ecoles_-_20130606_180223.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier votre cafard à Charenton-le-Pont : 4 photos de comparaison',
    intro: 'Dans une ville d’appartements comme Charenton, la blatte germanique est l’espèce à laquelle nous pensons d’abord. Mais près de la Seine et de la Marne, la blatte orientale existe aussi, et elle ne se traite pas au même endroit. Comparez, puis envoyez-nous une photo.',
    items: [
      {
        nom: 'Blatte germanique : la petite brune des cuisines',
        texte: 'Adulte, elle mesure **13 à 16 mm**. Sa couleur brun clair et ses **deux bandes noires** sur le dos, juste derrière la tête, la distinguent. Elle reste à l’intérieur, collée aux sources de chaleur et d’humidité : moteur du réfrigérateur, lave-vaisselle, dessous d’évier, joints de la salle de bains. Dans les copropriétés charentonnaises, c’est elle que nous cherchons en premier.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : brun clair, deux bandes sombres, l’habitante des cuisines d’immeuble.' },
      },
      {
        nom: 'Blatte orientale : la grosse noire des sous-sols',
        texte: 'Elle atteint **18 à 29 mm**, elle est marron foncé à noire, luisante, lente, et ne vole pas. Elle occupe les **caves**, les égouts et les canalisations, et pénètre dans les logements par le bas. Nous la cherchons surtout dans les rez-de-chaussée et les sous-sols proches des quais.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : grosse, sombre et brillante, un cafard de cave plus qu’un cafard d’étage.' },
      },
      {
        nom: 'L’oothèque : une capsule pleine d’œufs',
        texte: 'Brune, en forme de petit haricot, elle mesure **environ 6 mm** chez la germanique et renferme une trentaine d’œufs (de 18 à 50). La femelle la garde accrochée au bout de son abdomen presque jusqu’à l’éclosion, environ **30 jours** plus tard. L’orientale, elle, dépose la sienne, qui contient **12 à 18 œufs**, près d’une source de nourriture ([œufs de cafards : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** et son **oothèque** : la génération suivante est déjà en route.' },
      },
      {
        nom: 'Les jeunes : minuscules et sans ailes',
        texte: 'À la naissance, les jeunes blattes mesurent **environ 3 mm**, sont foncées et n’ont pas d’ailes. Elles grandissent en muant plusieurs fois. Quand on aperçoit à la fois des petites, des moyennes et des adultes, c’est qu’une colonie s’est installée depuis un moment ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques** : foncées, sans ailes, longues de quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui favorise les cafards à Charenton-le-Pont : copropriétés, sous-sols et grands axes',
    paras: [
      'Charenton est une ville de copropriétés. Avec près de **98 % d’appartements**, presque chaque logement partage avec d’autres une descente d’eaux usées, une gaine de ventilation, un local à déchets et une cave. La blatte germanique profite de ces continuités : elle longe les tuyaux, traverse les cloisons par les passages de canalisations et se retrouve trois étages plus haut. C’est pourquoi un traitement isolé, sans regard sur les logements voisins, a de fortes chances d’échouer dans un immeuble charentonnais.',
      'Le sous-sol de la ville est particulier. La toponymie rappelle l’extraction de la pierre de liais au bourg des Carrières, l’un des trois noyaux anciens de la ville. Les blattes ne vivent pas dans les carrières, mais les **caves anciennes**, les murs épais et les réseaux remaniés de ces quartiers offrent des fissures et des passages entre bâtiments. Quand une infestation remonte toujours du même angle de cuisine, il faut chercher en dessous.',
      'La ville est traversée par la **tranchée ferroviaire** venue de la gare de Lyon depuis 1848, qui la coupe en deux parties reliées par des ponts et des passerelles, et longée par l’**autoroute A4**, large de dix voies, qui la sépare de la Seine et de la Marne (Wikipédia). Ces grands ouvrages n’amènent pas de cafards dans les cuisines, mais ils créent des façades exposées, des locaux techniques et des parkings où les déchets s’accumulent parfois : des points à inclure dans un traitement de résidence.',
      'Enfin, la chaleur des logements joue en faveur de l’insecte. L’université Rutgers indique que la blatte germanique ne se développe presque plus sous **15 °C** ; une cuisine chauffée n’en approche pas, même en hiver. Ajoutez des **livraisons** quotidiennes, des cartons stockés faute de place et des déménagements : les conditions sont réunies pour qu’une poignée de blattes devienne une colonie. Notre [guide du cycle de vie du cafard](/blog/cycle-de-vie-cafard) explique à quelle vitesse cela se produit.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Charenton-le-Pont (94220) : 4 étapes, de la photo à la garantie',
    etapes: [
      { t: 'Le chiffrage sur photo', x: 'Vous nous envoyez sur WhatsApp une photo de l’insecte, de ses déjections ou d’une capsule d’œufs. Nous identifions l’espèce et vous donnons un prix écrit avant de nous déplacer : un T1 ou un T2 est traité **à partir de 120 € TTC**, le reste est sur devis gratuit ([nos tarifs](/tarifs/cafards)).' },
      { t: 'Le repérage des colonies', x: 'Le technicien inspecte les zones chaudes et humides : arrière du réfrigérateur et du lave-vaisselle, dessous d’évier, joints, plinthes, coffrages de tuyaux. Dans une copropriété charentonnaise, il note aussi les passages vers les logements voisins et, si nécessaire, descend vérifier la cave.' },
      { t: 'Le traitement', x: 'Un **gel appât** professionnel est posé en petites touches sur les trajets des blattes, qui l’emportent dans leurs refuges. Sur une infestation forte, un technicien **Certibiocide** complète par une **pulvérisation ciblée** d’insecticide professionnel dans les fissures et les gaines. La **vapeur sèche** traite sans produit les recoins proches des aliments.' },
      { t: 'Le contrôle', x: 'Les œufs protégés par l’oothèque éclosent après le passage : nous revenons vérifier et compléter selon ce que prévoit le devis. Une **attestation** est remise pour le propriétaire, le syndic ou un contrôle d’hygiène, et le traitement est **garanti un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Charenton-le-Pont (94220) : cinq demandes types',
    cas: [
      { t: 'Le studio près de la ligne 8', x: 'Une kitchenette, un réfrigérateur sous le plan de travail, un micro-ondes qui ne bouge jamais : les blattes s’installent dans la chaleur des moteurs. Un traitement au gel bien placé, l’appareil nettoyé et les miettes supprimées suffisent en général à régler un petit logement en une visite.' },
      { t: 'L’immeuble où tout le monde en a', x: 'Plusieurs voisins se plaignent, chacun traite de son côté, rien ne change. Dans ce cas, la colonie occupe probablement les gaines communes. Nous traitons votre appartement, notons les points d’entrée et rédigeons un constat que le syndic peut utiliser pour organiser une désinsectisation de toute la colonne.' },
      { t: 'La boutique alimentaire en rez-de-chaussée', x: 'Réserve sans fenêtre, vitrine réfrigérée, cartons de livraison : un commerce de bouche attire la germanique. Le règlement (CE) 852/2004 impose des procédures de lutte contre les nuisibles. Nous intervenons hors des heures d’ouverture, avec un registre et des attestations ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le gros cafard sombre dans la salle de bains', x: 'Au rez-de-chaussée, près des quais, un insecte noir et lent qui sort d’une bonde est en général une **blatte orientale**. Nous traitons les pièces d’eau et la cave, contrôlons les siphons et indiquons les trous à reboucher autour des canalisations ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'L’appartement que l’on vient de louer', x: 'Des blattes visibles dès la première semaine : elles étaient sans doute là avant vous. Photographiez-les, datez vos photos et écrivez au bailleur, tenu de louer un logement sans nuisibles. Notre attestation de passage complète votre dossier ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Charenton-le-Pont : qui règle le traitement, du locataire au syndic ?',
    paras: [
      'La règle de base est posée par l’article 6 de la loi du 6 juillet 1989 : le bailleur remet au locataire un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si des cafards sont présents à l’arrivée, ou apparaissent dans les tout premiers temps du bail, c’est donc en principe au **propriétaire** de financer le traitement. La preuve compte : photos datées, courrier ou courriel, attestation d’un professionnel.',
      'En cours de location, une infestation limitée à un seul logement et liée à son occupation reste généralement à la charge du locataire. Lorsque les blattes touchent plusieurs appartements, les **gaines**, les **caves** ou le **local à déchets**, la décision revient au **syndic** de copropriété ou au bailleur. Service-public.fr classe la désinsectisation des parties communes parmi les **charges récupérables**, ce qui permet au bailleur d’en répercuter le coût.',
      'À Charenton, où presque tout le monde vit en immeuble, la bonne démarche est collective : prévenir le conseil syndical ou le gestionnaire, recenser les logements touchés, puis faire traiter la colonne entière d’un coup. C’est plus efficace et, au total, moins coûteux qu’une suite de traitements isolés qui laissent toujours une cuisine infestée au milieu des autres.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour des cafards à Charenton-le-Pont ?', a: 'Comptez **à partir de 120 € TTC** pour un T1 ou un T2. Pour un logement plus grand, une forte infestation, une cave à traiter ou un local professionnel, nous établissons un devis gratuit sur photo ou par téléphone avant tout déplacement ([prix d’un traitement anti-cafards](/tarifs/cafards)).' },
    { q: 'Pourquoi les cafards circulent-ils si facilement dans les copropriétés de Charenton ?', a: 'Parce que la ville est presque entièrement faite d’appartements (97,8 % en 2021 selon Wikipédia) et très dense. Les cuisines sont reliées par les descentes d’eau et les gaines, chauffées toute l’année : la blatte germanique y passe sans peine d’un logement à l’autre.' },
    { q: 'J’habite une tour du quartier Bercy : faut-il traiter tout l’immeuble ?', a: 'Pas forcément tout l’immeuble, mais la colonne de cuisines concernée mérite au moins un contrôle. Si vos voisins du dessus ou du dessous ont aussi des blattes, un traitement isolé de votre appartement risque de ne pas tenir. Faites traiter votre logement et transmettez notre constat au syndic pour une action groupée.' },
    { q: 'Intervenez-vous dans les commerces et restaurants autour de Bercy 2 et du centre ?', a: 'Oui, avant l’ouverture ou après la fermeture. Nous établissons un plan de lutte, tenons un registre des passages et remettons une attestation à présenter lors d’un contrôle d’hygiène, comme le prévoit le règlement européen sur l’hygiène des denrées alimentaires.' },
    { q: 'Mon immeuble ancien du centre a des caves profondes : les cafards viennent-ils de là ?', a: 'C’est possible, surtout si vous êtes au rez-de-chaussée ou au premier étage et que vous voyez de gros cafards sombres. Les caves anciennes, avec leurs fissures et leurs vieilles canalisations, conviennent à la blatte orientale. Nous vérifions le sous-sol quand l’origine semble venir d’en bas.' },
    { q: 'Le passé de carrières de Charenton favorise-t-il les blattes ?', a: 'D’anciennes carrières ne sont pas un habitat de blattes domestiques, qui ont besoin de chaleur, d’eau et de nourriture. Ce sont plutôt les caves, les murs épais et les réseaux anciens des quartiers concernés qui offrent des passages entre bâtiments. C’est là que nous cherchons.' },
    { q: 'J’habite près de la Marne ou de la Seine : y a-t-il plus de cafards ?', a: 'Pas plus de blattes germaniques, qui vivent dans les cuisines quel que soit le quartier. En revanche, les sous-sols proches des quais sont davantage exposés à la **blatte orientale**, qui suit les égouts et les canalisations. Gardez les siphons de cave en eau et signalez au syndic tout regard mal fermé.' },
    { q: 'Je vis en studio près de Liberté ou de Charenton - Écoles : est-ce compliqué à traiter ?', a: 'Non, un petit logement se traite en une visite et vous n’avez pas à partir longtemps. Dégagez l’accès à l’évier, au réfrigérateur et aux plaques avant notre arrivée. Si les blattes étaient là à votre emménagement, prévenez le propriétaire, qui doit en principe payer.' },
    { q: 'Au bout de combien de temps les cafards disparaissent-ils ?', a: 'Avec un gel, la baisse devient nette après **une semaine ou plus** (université de Californie), et l’on juge le résultat sur deux à trois semaines. Voir encore quelques blattes juste après le passage est normal : attirées par l’appât, elles sortent avant de mourir.' },
    { q: 'Faut-il sortir du logement pendant l’intervention ?', a: 'Avec le gel, non : il est posé en petites quantités, hors de portée. Après une pulvérisation, on vous demande de quitter les pièces traitées quelques heures, puis d’aérer. Le technicien précise la durée selon le produit et la présence d’enfants, d’une femme enceinte ou d’animaux.' },
    { q: 'Pourquoi ne pas utiliser un fumigène en attendant votre passage ?', a: 'Le fumigène disperse les blattes dans les murs et chez les voisins sans atteindre les œufs, et il laisse un dépôt qui rend le gel moins appétant. En copropriété, il aggrave même le problème des logements voisins. Si vous l’avez déjà utilisé, signalez-le au devis ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Les blattes sont-elles mauvaises pour la santé ?', a: 'Elles circulent entre déchets, canalisations et plans de travail, et peuvent contaminer les aliments. Selon Wikipédia, les allergènes de la blatte germanique peuvent aggraver l’asthme. Dans un logement avec de jeunes enfants ou une personne asthmatique, il vaut mieux ne pas laisser durer une infestation.' },
    { q: 'Comment savoir si c’est bien un cafard et pas un autre insecte ?', a: 'Une blatte germanique adulte mesure 13 à 16 mm, brun clair avec deux bandes sombres derrière la tête ; elle court vite et fuit la lumière. Les poissons d’argent, les coléoptères ou certaines punaises s’y confondent parfois. Envoyez une photo nette, nous identifions gratuitement ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Avez-vous une solution sans insecticide ?', a: 'Oui, la **vapeur sèche**, qui tue blattes et œufs par la chaleur dans les joints et les recoins accessibles. Elle convient bien près des aliments. Contre une colonie logée dans une gaine ou un doublage, elle ne suffit pas seule : nous vous le disons honnêtement au diagnostic.' },
    { q: 'Que faire avant l’arrivée du technicien ?', a: 'Vider le placard sous l’évier, ranger la vaisselle et les aliments dans des contenants fermés, dégager l’arrière des appareils si possible, passer l’aspirateur sans laver les plinthes à grande eau. Et ne rien pulvériser dans les jours précédents.' },
    { q: 'Et si les blattes reviennent quelques mois plus tard ?', a: 'Le traitement est **garanti un an** sur les pièces traitées. Nous revenons constater, chercher la cause (logement voisin, oothèque éclose, nourriture accessible) et retraiter. Si la source est dans les parties communes, notre rapport aide à obtenir une intervention du syndic.' },
    { q: 'Le gel vendu en grande surface ne marche pas : est-ce normal ?', a: 'Cela n’a rien d’étonnant. Mal placé, posé en trop grosse quantité ou à côté d’une surface traitée à la bombe, il est ignoré par les blattes. Dans un immeuble, il ne traite pas non plus les colonies voisines. Le professionnel combine l’appât avec la recherche du foyer et, si besoin, d’autres méthodes ([gel anti-cafard qui ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Traitez-vous les appartements entre deux locations ?', a: 'Oui, et c’est le meilleur moment : logement vide, accès facile aux placards et à l’électroménager. Pour un propriétaire, l’attestation remise après le traitement montre que le bien a été loué exempt de nuisibles, comme le demande la loi de 1989.' },
    { q: 'Intervenez-vous aussi autour de Charenton-le-Pont ?', a: 'Oui, dans toutes les communes limitrophes : [Saint-Maurice](/cafards/saint-maurice), où se trouve notre base, [Maisons-Alfort](/cafards/maisons-alfort), [Alfortville](/cafards/alfortville), [Ivry-sur-Seine](/cafards/ivry-sur-seine) et le [12e arrondissement de Paris](/cafards/paris-12). Plus largement, nous couvrons tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir une intervention à Charenton, y compris en urgence ?', a: 'Composez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp. Nous travaillons 7 jours sur 7, soirs et week-ends au même tarif. Les **urgences** (restaurant avant un contrôle, nourrisson dans le logement, blattes visibles en plein jour) passent en priorité.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    wiki('Charenton-le-Pont', 'quartiers, logement, carrières, transports, confluent'),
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
      titre: 'Traitement des cafards à Charenton-le-Pont (94220) : ce qu’il faut savoir en 7 points',
      points: [
        '**Prix annoncé avant de venir** : à partir de 120 € TTC pour un T1 ou un T2, devis gratuit pour un logement plus grand ou un commerce ([tarifs](/tarifs/cafards)).',
        '**Une ville d’immeubles** : la blatte germanique, qui suit les gaines d’un logement à l’autre, représente l’essentiel des cas.',
        '**Près des quais**, les caves et les rez-de-chaussée peuvent abriter la blatte orientale.',
        '**Gel appât** en premier, **pulvérisation ciblée** pour une forte infestation, **vapeur sèche** sans produit près des aliments.',
        '**Garantie un an**, attestation pour le bailleur, le syndic ou une inspection d’hygiène.',
        '**En copropriété**, gaines, caves et local à déchets relèvent du syndic : mieux vaut lui demander un traitement par colonne.',
        '**Base à Saint-Maurice**, commune voisine : 7 jours sur 7, soirs et week-ends compris.',
      ],
    },
    barometre: 'Taille des espèces, nombre d’œufs, délai d’action du gel : tous les chiffres cités ici viennent de sources publiques (universités, Wikipédia, textes officiels). Pour aller plus loin, consultez notre page [cafards et blattes](/services/cafards-blattes) et notre article sur [les cafards en appartement](/blog/cafards-appartement-causes-solutions).',
    interventionNote: 'Des photos de cuisines prises après nos traitements figurent plus bas. Pour reconnaître un jeune, une oothèque ou un adulte, lisez aussi [le petit cafard marron clair](/blog/petit-cafard-marron-clair).',
    methodes: {
      titre: 'Gel, pulvérisation, vapeur : nos traitements des cafards à Charenton-le-Pont',
      intro: 'Une kitchenette près du métro, une cuisine de tour à Bercy et une boutique alimentaire du centre ne demandent pas la même stratégie. Après l’inspection, le technicien vous propose la méthode la plus adaptée et vous dit pourquoi.',
      items: [
        { t: 'Le gel appât', x: 'De petites gouttes posées sur les trajets des blattes, dans les charnières et derrière les appareils. Les insectes le consomment et meurent dans leurs refuges, en exposant leurs congénères. L’université de Californie lui reconnaît de meilleurs résultats que les pulvérisations.' },
        { t: 'La pulvérisation localisée', x: 'Utilisée quand la colonie est importante ou logée dans une gaine : un insecticide professionnel à effet rémanent, appliqué par un technicien **Certibiocide** dans les fissures et les plinthes, jamais sur les plans de travail.' },
        { t: 'La vapeur sèche', x: 'Une vapeur à très haute température, peu humide, qui détruit adultes et oothèques dans les joints et les recoins, sans produit. Adaptée aux cuisines professionnelles et aux foyers qui veulent limiter l’insecticide.' },
        { t: 'La fermeture des passages', x: 'Coffrages, trous autour des tuyaux, interstices derrière les meubles de cuisine : en copropriété, ce sont les portes d’entrée des blattes venues d’à côté. Nous vous indiquons lesquels reboucher.' },
        { t: 'À proscrire', x: 'Bombes et fumigènes : ils repoussent les blattes chez les voisins, ne touchent pas les œufs et rendent le gel moins attractif ([pourquoi le fumigène déçoit](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de faire appel à notre société de désinsectisation à Charenton',
      items: [
        { t: 'Un prix clair', x: 'Devis gratuit sur photo, à partir de 120 € TTC pour un T1 ou un T2 : aucune surprise sur place.' },
        { t: 'Un diagnostic avant le produit', x: 'Nous identifions l’espèce et cherchons le foyer, chez vous ou dans les parties communes.' },
        { t: 'L’habitude des copropriétés', x: 'Gaines, colonnes, caves partagées : nous savons où regarder dans un immeuble dense.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du **Certibiocide**, ils utilisent des produits autorisés, placés hors de portée des enfants et des animaux.' },
        { t: 'Une attestation détaillée', x: 'Espèce, pièces traitées, accès repérés : de quoi convaincre un bailleur ou un syndic.' },
        { t: 'La commune d’à côté', x: 'Depuis Saint-Maurice, Charenton est à deux pas : contrôle et retour sous garantie sans délai excessif.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Charenton-le-Pont : les bons réflexes',
      faire: [
        'Ranger sucre, céréales, pâtes et aliments pour animaux dans des **boîtes qui ferment**.',
        'Essuyer l’évier et les plaques **chaque soir**.',
        'Sortir les **ordures** tous les jours, sac bien fermé.',
        'Prévenir vos **voisins** de palier et le syndic si vous êtes en copropriété.',
        'Prendre une **photo** d’un cafard, de déjections ou d’une oothèque.',
      ],
      eviter: [
        'Utiliser **bombes** ou **fumigènes** : ils poussent les blattes vers les logements voisins.',
        'Laver à grande eau les plinthes et le dessous d’évier **juste avant** notre passage.',
        'Garder des **cartons** de livraison ou de déménagement dans la cuisine.',
        'Transporter un appareil infesté **ailleurs**, dans une cave ou chez quelqu’un.',
        'Compter sur le **froid** : un immeuble chauffé garde les blattes actives tout l’hiver.',
      ],
      note: 'Si des blattes apparaissent loin de la cuisine : [cafard dans la chambre, que faire ?](/blog/cafard-dans-la-chambre)',
    },
    tarifsIntro: 'À Charenton-le-Pont, le prix d’un traitement contre les cafards dépend de la surface, du nombre de pièces touchées, de l’espèce et de la nécessité de traiter une cave. Il est fixé sur photo ou par téléphone, avant tout déplacement.',
    garantie: {
      titre: 'Retour des cafards à Charenton-le-Pont : notre garantie d’un an',
      paras: [
        'Si des blattes réapparaissent, nous commençons par en comprendre la raison. Dans une ville aussi dense que Charenton, nous contrôlons d’abord le **logement mitoyen** et la **gaine commune** ; viennent ensuite des oothèques écloses après le passage, un sac de croquettes ouvert ou un appât recouvert d’un produit du commerce.',
        'Pendant **un an**, toute réapparition dans les pièces traitées nous fait revenir pour constater et retraiter. Quand l’origine se situe hors de votre logement, notre compte rendu vous permet de demander au syndic ou au bailleur un traitement de la colonne ou de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et syndics de Charenton-le-Pont : un plan contre les cafards',
      intro: 'Le règlement européen 852/2004 oblige les exploitants du secteur alimentaire à disposer de procédures de lutte contre les nuisibles. Nous les mettons en place avec vous, sans perturber votre activité.',
      items: [
        { t: 'Restauration', x: 'Plonge, fourneaux, chambre froide, réserves : passages hors service, plan écrit, registre et attestation pour les contrôles.' },
        { t: 'Commerces alimentaires', x: 'Boulangeries, épiceries, traiteurs : surveillance des livraisons, gel dans les zones chaudes, fréquence adaptée.' },
        { t: 'Syndics et gestionnaires', x: 'Traitement par colonne ou par bâtiment, caves et locaux à déchets compris, compte rendu par appartement.' },
        { t: 'Bureaux et locaux d’activité', x: 'Cuisines d’équipe, distributeurs, salles de pause : traitement en dehors des horaires de travail.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les cafards loin de votre logement à Charenton',
      items: [
        { t: 'Sécher les points d’eau', x: 'Réparez la moindre fuite sous l’évier et essuyez les surfaces le soir : les blattes ne supportent pas longtemps le manque d’eau.' },
        { t: 'Fermer la nourriture', x: 'Contenants hermétiques, gamelle rangée la nuit, miettes ramassées sous le grille-pain et derrière les plaques.' },
        { t: 'Calfeutrer', x: 'Un mastic autour des tuyaux et des coffrages coupe la route des blattes venues de l’appartement voisin.' },
        { t: 'Limiter les cartons', x: 'Ils gardent chaleur et humidité, et les oothèques s’y collent : videz-les et sortez-les vite.' },
        { t: 'Aspirer et surveiller', x: 'Un passage d’aspirateur dans les recoins et des pièges collants près des appareils, comme le recommande l’université du Kentucky, permettent de repérer tôt un retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Charenton-le-Pont (94220) : un exterminateur à deux pas',
      paras: [
        'Une cuisine de restaurant qui doit passer une inspection, des blattes qui sortent en pleine journée, un logement où dort un bébé : ces **urgences** sont prises en priorité, tous les jours de la semaine.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19** suffit pour connaître le prix et obtenir un créneau. Notre **exterminateur de cafards** part de Saint-Maurice, juste à côté, avec le gel, le pulvérisateur et l’appareil à vapeur pour commencer le traitement dès la première visite.',
      ],
    },
    mairieNote: 'À Charenton-le-Pont, une infestation qui touche les parties communes d’un immeuble se signale en priorité au **syndic** ou au **bailleur**, par écrit. Si rien ne bouge et que la salubrité est en cause, la mairie peut être saisie, au titre de sa mission de police de l’hygiène sur la commune.',
  },
}
export default fiche
