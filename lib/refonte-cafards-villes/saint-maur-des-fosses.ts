import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94068', 'Saint-Maur-des-Fossés')
const WIKI_SAINT_MAUR = wiki('Saint-Maur-des-Fossés', 'boucle de la Marne, quartiers, logement, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une presqu’île cernée par la Marne, un logement sur trois en maison, des commerces à Adamville et à La Varenne, des immeubles à Saint-Maur-Créteil : à Saint-Maur-des-Fossés, les cafards se logent autant au sous-sol qu’en cuisine. Nous trouvons leur refuge, puis traitons au gel, en pulvérisation ciblée ou à la vapeur.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Maur-des-Fossés (94100) : une presqu’île de maisons et de sous-sols',
    paras: [
      'Saint-Maur-des-Fossés réunit **76 572 habitants** sur **11,26 km²** (Insee) et deux codes postaux : **94100** pour Saint-Maur, **94210** pour La Varenne-Saint-Hilaire. La commune tout entière tient dans le **dernier méandre de la Marne**, peu avant que la rivière ne rejoigne la Seine. Pour les blattes, ce détail géographique compte : des sous-sols à deux pas de l’eau, des évacuations à contrôler une par une, et l’humidité que recherche la **blatte orientale**.',
      'C’est aussi une ville très résidentielle : en 2021, **33,7 % des logements** étaient des maisons individuelles d’après Wikipédia, une part élevée pour la petite couronne, et les logements sociaux n’y pèsent que 9 % (2022). Les cafards peuvent donc y passer par la **cave**, la buanderie ou le garage avant d’atteindre la cuisine. Dans les immeubles, la **blatte germanique** domine. Notre **société de désinsectisation** commence par faire la différence entre les deux.',
      'Notre base de **Saint-Maurice**, commune limitrophe, est à environ 4 km : nous sommes à Saint-Maur comme à La Varenne 7 jours sur 7, en soirée et le week-end, au même prix. Sur la presqu’île, nous traitons aussi d’autres nuisibles : [dératisation à Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [souris à Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), [punaises de lit à Saint-Maur-des-Fossés](/punaises-de-lit/saint-maur-des-fosses) et [fourmis à Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses). Nous assurons également le [nettoyage des logements en situation de Diogène](/nettoyage-diogene/saint-maur-des-fosses).',
    ],
  },
  chiffres: [
    { valeur: '6 800 hab/km²', texte: 'à Saint-Maur (76 572 habitants sur 11,26 km²) : une densité de ville résidentielle, où caves, sous-sols et buanderies pèsent autant que les cuisines dans la lutte contre les blattes.', source: GEO },
    { valeur: '33,7 %', texte: 'des logements saint-mauriens sont des maisons (2021, d’après Wikipédia). En pavillon, la blatte orientale a deux portes d’entrée à surveiller : la cave et les canalisations.', source: WIKI_SAINT_MAUR },
    { valeur: '18 à 29 mm', texte: 'la taille de la blatte orientale, marron foncé à noire, luisante, incapable de voler : le gros cafard des sous-sols humides, qu’on retrouve dans bien des maisons anciennes.', source: WIKI_ORIENTALE },
    { valeur: '3 mm', texte: 'c’est la taille d’une jeune blatte germanique au sortir de l’oothèque : sombre, sans ailes, elle passe facilement inaperçue au début d’une infestation.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Saint-Maur-des-Fossés : nos repères dans les « villages » de la presqu’île',
    intro: 'Saint-Maur se divise en **huit quartiers**, parfois appelés « villages » : le Vieux Saint-Maur, Saint-Maur-Créteil, le Parc, Adamville, Champignol, La Varenne, les Mûriers et La Pie. Des rues anciennes autour de l’abbaye aux maisons de La Varenne, voici ce que nous contrôlons en priorité selon le secteur.',
    zones: [
      {
        nom: 'Le Vieux Saint-Maur, autour de l’abbaye',
        texte: 'Berceau de la ville, ce quartier s’est formé autour de l’abbaye fondée au VIIe siècle et de la **place d’Armes**, sur un éperon dont le relief descend vers la Marne. Les maisons et immeubles anciens y ont des **caves** et des canalisations remaniées au fil des décennies. La blatte orientale s’y glisse par les évacuations et les fissures ; nous traitons la cave et les pièces d’eau, puis cherchons les passages vers les étages.',
        photo: photoVille('saint-maur-des-fosses', 'abbaye-vieux-saint-maur.jpg', 'Les vestiges de l’abbaye de Saint-Maur-des-Fossés', 'Les **vestiges de l’abbaye** : dans le bâti ancien du Vieux Saint-Maur, caves et évacuations attirent la blatte orientale.', 'Melusane', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Abbaye_de_Saint-Maur-des-Foss%C3%A9s.jpg'),
      },
      {
        nom: 'Adamville et le Parc : mairie, commerces et gares',
        texte: 'Autour de la **place d’Adamville-Kennedy**, avec la mairie, le théâtre et le cinéma, puis vers la gare du **Parc de Saint-Maur** et les places des Marronniers et des Tilleuls, les commerces de bouche et les restaurants occupent le pied des immeubles. Fours, vitrines réfrigérées et réserves y attirent la blatte germanique. Nous passons avant l’ouverture ou après la fermeture et remettons une **attestation** à présenter lors d’un contrôle d’hygiène.',
        photo: photoVille('saint-maur-des-fosses', 'adamville-cinema-lido.jpg', 'Le cinéma Le Lido à Adamville, Saint-Maur-des-Fossés', 'Le **cinéma d’Adamville** : dans ce quartier commerçant, restaurants et métiers de bouche gagnent à surveiller leurs réserves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Lido_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_2.jpg'),
      },
      {
        nom: 'Saint-Maur-Créteil, La Pie et les immeubles du sud',
        texte: 'Au sud de la boucle, le quartier **Saint-Maur-Créteil** rassemble davantage d’**immeubles collectifs**, dont le quartier prioritaire « **Rives de la Marne** », autour de la gare RER et du départ du **TVM**. La Pie, avec son stade et sa piscine, longe la rivière par le quai du même nom. Dans les résidences, la blatte germanique change de cuisine en suivant les **colonnes** et les **gaines** : le traitement se coordonne avec le **syndic** ou le bailleur.',
        photo: photoVille('saint-maur-des-fosses', 'marne-passerelle-barrage.jpg', 'La Marne et la passerelle du barrage de Créteil, face à Saint-Maur', 'La **Marne** et la passerelle du barrage, au sud de Saint-Maur : dans les immeubles proches, la blatte germanique se traite colonne par colonne.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_de_cr%C3%A9teil_-_mars_2015_(4).jpg'),
      },
      {
        nom: 'La Varenne-Saint-Hilaire et les Mûriers (94210)',
        texte: 'À l’est de la boucle, **La Varenne** et **les Mûriers** sont des quartiers de grandes maisons avec jardin, autour de la **place du Marché**, de la gare RER La Varenne-Chennevières et de la place des Molènes. Sous-sols aménagés, buanderies, chaufferies, locaux techniques de piscine : quand une pièce est chaude ou humide et que personne n’y passe, les blattes s’y installent sans témoin. Le long de l’ancien quai Saint-Hilaire, devenu promenade des Anglais, les maisons au bord de l’eau sont davantage exposées à la blatte orientale.',
        photo: photoVille('saint-maur-des-fosses', 'promenade-des-anglais.jpg', 'La Marne et un grand arbre au bord de la promenade des Anglais à Saint-Maur-des-Fossés', 'La **promenade des Anglais**, ancien quai Saint-Hilaire : près de la Marne, nous cherchons d’abord la blatte orientale dans les sous-sols de La Varenne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_pr%C3%A8s_Promenade_Anglais_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Champignol et les abords du RER A',
        texte: 'Côté Champigny, **Champignol** s’organise autour de la gare **Saint-Maur-Champigny**, entre maisons, petits immeubles et **talus ferroviaires**, jusqu’au quai qui borde la Marne. Le bâti y est très varié : nous adaptons la recherche, cuisine et salle de bains en appartement, cave et vide sanitaire en maison. Les habitations du quai, au contact de la rivière, demandent un contrôle soigné des évacuations du sous-sol.',
        photo: photoVille('saint-maur-des-fosses', 'quai-de-champignol.jpg', 'La Marne en crue au bord des pelouses du quai de Champignol', 'Le **quai de Champignol** pendant une crue de la Marne : au bord de l’eau, nous vérifions d’abord les évacuations du sous-sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_pr%C3%A8s_Quai_Champignol_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier votre cafard à Saint-Maur-des-Fossés : les 4 photos à comparer',
    intro: 'Dans une ville où une habitation sur trois est une maison, la question se pose plus qu’ailleurs : petite blatte claire de cuisine, ou grosse blatte sombre de cave ? La réponse décide du traitement. Regardez ces photos ou envoyez-nous un cliché : nous identifions l’espèce gratuitement.',
    items: [
      {
        nom: 'Blatte germanique : la plus courante en appartement',
        texte: '**13 à 16 mm**, brun clair, deux **bandes sombres** parallèles juste derrière la tête. Strictement casanière, elle reste près de la chaleur et de l’eau : moteur du réfrigérateur, lave-vaisselle, four, siphon de l’évier. À Saint-Maur, on la trouve dans les immeubles, mais aussi dans les cuisines des maisons, où un carton ou un appareil d’occasion suffit à la faire entrer.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte, brun clair aux deux bandes sombres.' },
      },
      {
        nom: 'Blatte orientale : le cafard sombre des sous-sols',
        texte: '**18 à 29 mm**, marron foncé à noire, d’aspect brillant. Lente, elle ne vole pas et préfère la fraîcheur humide : **caves**, égouts, regards, vides sanitaires. Elle remonte par une évacuation délaissée ou un trou autour d’un tuyau, et dépose son oothèque (12 à 18 œufs) à proximité de la nourriture. Sur la presqu’île, c’est elle que nous cherchons en premier au sous-sol des pavillons.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes sombres et jeunes brun-rouge : le cafard des caves.' },
      },
      {
        nom: 'L’oothèque : une capsule pleine d’œufs',
        texte: 'La femelle de blatte germanique transporte au bout de son abdomen une capsule d’**environ 6 mm** contenant **18 à 50 œufs**, une trentaine en moyenne, presque jusqu’à l’éclosion, qui survient après environ 30 jours. Une capsule brune découverte dans un tiroir ou derrière un meuble prouve que les cafards se reproduisent chez vous, et non qu’ils sont de passage.',
        photo: { ...PH_OOTHEQUE, legende: 'Une **femelle de blatte germanique** et son oothèque, portée jusqu’à l’éclosion.' },
      },
      {
        nom: 'Les jeunes : minuscules, sombres, sans ailes',
        texte: 'À l’éclosion, ils mesurent **environ 3 mm**, sont sombres et n’ont **pas d’ailes**. On les prend pour des fourmis, voire pour des punaises de lit. Des jeunes de tailles différentes trahissent plusieurs générations : une raison de traiter vite. Pour ne pas vous tromper d’insecte, voyez [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
        photo: { ...PH_JEUNES, legende: '**Jeunes blattes germaniques** : 3 mm à la naissance, pas encore d’ailes.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Maur-des-Fossés en pratique : la Marne, les pavillons et les gares du RER A',
    paras: [
      'La presqu’île vit avec la Marne : sept ponts et deux passerelles la traversent ou la bordent, et presque chaque quartier touche un quai ou le chemin de halage. Près de l’eau, les **sous-sols** sont plus humides et les réseaux d’évacuation plus sollicités : c’est le milieu de prédilection de la blatte orientale. Gardez la cave aérée, sans cartons posés à même le sol, et refermez les regards et bouches d’évacuation.',
      'Dans une maison, la cuisine n’est pas toujours le point de départ. Une **buanderie** au sous-sol, une chaufferie, un local de piscine ou une salle d’eau de rez-de-jardin rarement utilisée offrent chaleur, eau et tranquillité. Un **siphon** qui sèche faute d’usage ouvre un passage direct vers le réseau. Faire couler l’eau chaque semaine dans ces évacuations est un geste simple et efficace ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
      'Saint-Maur compte **quatre gares du RER A** (Saint-Maur-Créteil, Le Parc de Saint-Maur, Saint-Maur-Champigny et La Varenne-Chennevières), qui la relient à Paris en un quart d’heure. Les cafards, eux, ne prennent pas le train sur vos vêtements : ils voyagent dans les **cartons**, les meubles d’occasion et l’électroménager. Lors d’un emménagement, d’un achat sur une brocante ou d’une remise en location, un coup d’œil à l’arrière des appareils évite bien des ennuis.',
      'Les commerces de la ville se regroupent autour de quelques places : Adamville, la place du Marché de La Varenne, le Parc, Champignol. Boulangeries, restaurants et épiceries y reçoivent des livraisons très régulières, et les cartons sont le premier moyen d’entrée des blattes dans une boutique. Déballez-les à l’entrée de la réserve, ne les stockez jamais près des fours et sortez-les rapidement.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Saint-Maur-des-Fossés (94100) : nos 4 étapes',
    etapes: [
      { t: 'Un prix sur photo', x: 'Montrez-nous l’insecte, ses crottes ou une capsule d’œufs en photo. Nous identifions l’espèce et chiffrons l’intervention avant de venir, à Saint-Maur comme à La Varenne : **dès 120 € TTC** pour un T1 ou un T2, et sur devis gratuit pour une maison ou un local ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'La visite complète', x: 'En appartement, le technicien passe en revue les moteurs d’électroménager, l’évier, les placards, les coffrages. En maison, il fait le tour du **sous-sol** : cave, buanderie, chaufferie, garage, évacuations. Il note les entrées possibles et les zones où vivent les blattes.' },
      { t: 'Le traitement retenu', x: 'Le **gel appât** professionnel constitue la base, posé en points discrets. Pour une forte infestation, un technicien **Certibiocide** pulvérise un **insecticide professionnel** rémanent dans les fissures et recoins. La **vapeur sèche** complète, sans produit, près des aliments et dans les joints.' },
      { t: 'Contrôle et garantie', x: 'Les œufs protégés par leur capsule éclosent après la visite : un contrôle, selon ce que prévoit le devis, permet d’éliminer cette nouvelle génération. **Garantie 1 an**, attestation pour le propriétaire, le syndic, un locataire ou un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Saint-Maur-des-Fossés (94100) : cinq exemples types',
    cas: [
      { t: 'Le pavillon de La Varenne et son sous-sol', x: 'De gros cafards noirs dans la buanderie ou la chaufferie, parfois jusque dans l’entrée : c’est la **blatte orientale**, montée par une évacuation du sous-sol. Nous traitons le sous-sol et les pièces d’eau, contrôlons chaque siphon et indiquons les passages à reboucher ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'L’appartement d’une résidence à Saint-Maur-Créteil', x: 'De petits cafards bruns dans la cuisine, qui reviennent malgré les produits du commerce. La colonie vit sans doute dans les **gaines** partagées avec les voisins. Traitement en profondeur, repérage des passages et constat écrit, pour que le syndic ou le bailleur organise une action sur la colonne.' },
      { t: 'Le restaurant d’Adamville ou la boulangerie de La Varenne', x: 'Fours, plonge, réserve : chaleur et denrées en permanence. Nous traitons hors service, mettons en place un plan de lutte, un registre et des passages réguliers. Le règlement (CE) 852/2004 exige des exploitants du secteur alimentaire des procédures contre les nuisibles ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'La maison remise en location', x: 'Entre deux locataires, des cafards se montrent dans la cuisine vide. Le propriétaire doit remettre un logement exempt de nuisibles : un traitement avant la remise des clés, attestation à l’appui, protège les deux parties et évite un litige à l’état des lieux.' },
      { t: 'Le cafard solitaire de la salle de bains', x: 'Un seul cafard sombre près de la baignoire, une nuit : il peut venir d’une canalisation. Posez des pièges collants pendant quelques jours ; s’ils en capturent d’autres, ou des jeunes, une colonie est installée. Envoyez-nous une photo et nous vous dirons quoi faire.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Saint-Maur-des-Fossés : propriétaire, locataire ou syndic, qui paie ?',
    paras: [
      'La loi du 6 juillet 1989 (article 6) impose au bailleur de louer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Concrètement, si des blattes sont présentes à l’arrivée du locataire, ou apparaissent dans les toutes premières semaines, le traitement est en principe à la charge du propriétaire. Le locataire le signale par écrit, avec des photos datées.',
      'En cours de bail, une infestation limitée au logement et liée à son entretien relève généralement de l’occupant. Lorsqu’elle concerne plusieurs logements d’un immeuble, ou vient des **parties communes** (caves, gaines, local à poubelles), c’est au **syndic** de copropriété ou au bailleur d’organiser la désinsectisation. Ce coût fait partie des **charges récupérables** (service-public.fr).',
      'En maison individuelle, la situation est plus simple : le propriétaire occupant traite lui-même, et pour une maison louée, la règle de la loi de 1989 s’applique. En copropriété, prévenir le syndic et les voisins permet un traitement coordonné, plus efficace et moins coûteux. Notre attestation détaille les pièces traitées et les passages relevés ([nuisibles en location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les cafards à Saint-Maur-des-Fossés ?', a: 'À partir de **120 € TTC** pour un T1 ou un T2. Pour une maison avec sous-sol, un grand appartement ou un commerce, nous établissons un devis gratuit avant toute intervention, d’après une photo ou un simple appel ([nos prix](/tarifs/cafards)).' },
    { q: 'Intervenez-vous à La Varenne-Saint-Hilaire (94210) ?', a: 'Oui, La Varenne fait partie de Saint-Maur-des-Fossés : même équipe, mêmes prix, même disponibilité 7 jours sur 7, des Mûriers à la place du Marché.' },
    { q: 'Pouvez-vous venir en urgence, le soir ou le week-end ?', a: 'Oui, chaque jour, soirées et week-ends inclus, sans supplément. Notre base de Saint-Maurice touche la presqu’île : environ 4 km nous séparent de Saint-Maur. Pour les commerces, nous intervenons avant l’ouverture ou après la fermeture.' },
    { q: 'J’ai de gros cafards noirs dans le sous-sol de ma maison : que faire ?', a: 'Il s’agit très probablement de la **blatte orientale**, attirée par la fraîcheur humide des caves et des canalisations. Remplissez d’eau les siphons peu utilisés, bouchez les trous autour des tuyaux, ôtez les cartons posés au sol, puis envoyez-nous une photo pour un devis.' },
    { q: 'Ma maison est au bord de la Marne : est-elle plus exposée ?', a: 'Elle peut l’être : si le sous-sol est humide et que des évacuations restent sans eau, la blatte orientale y trouve ce qu’elle cherche. Cela ne signifie pas que votre maison sera infestée : des siphons pleins, des regards fermés et une cave aérée aident à tenir l’insecte à distance.' },
    { q: 'Traitez-vous les commerces d’Adamville, du Parc et de La Varenne ?', a: 'Oui : restaurants, boulangeries, traiteurs, épiceries. Nous venons en dehors des heures d’ouverture, avec plan de lutte, registre des passages et attestation pour vos contrôles d’hygiène.' },
    { q: 'J’habite une copropriété à Saint-Maur-Créteil et mes voisins ont aussi des cafards : que faire ?', a: 'Prévenez le syndic par écrit : quand plusieurs logements sont touchés, les blattes circulent par les gaines et les colonnes, et seul un traitement coordonné vient à bout du problème. Faites traiter votre logement en même temps et rebouchez les traversées de tuyaux.' },
    { q: 'Je loue ma maison : dois-je la faire traiter avant l’arrivée du locataire ?', a: 'Si vous avez repéré des cafards, oui : la loi vous oblige à louer un logement exempt de nuisibles. Un traitement avant la remise des clés, avec attestation, vous protège en cas de contestation et évite au locataire de commencer son bail avec des blattes.' },
    { q: 'Des cafards dans la buanderie ou la chaufferie, mais pas dans la cuisine : est-ce possible ?', a: 'Oui, surtout en maison. Ces pièces chaudes ou humides, où l’on passe peu, conviennent aux deux espèces. Il faut alors traiter le sous-sol en priorité, avant que les blattes ne montent vers la cuisine.' },
    { q: 'Comment distinguer un cafard d’un autre insecte ?', a: 'La blatte germanique est brun clair avec deux bandes sombres derrière la tête ; l’orientale est sombre et luisante. Les jeunes, sombres et sans ailes, ressemblent à des fourmis ou à des punaises. Une photo suffit pour trancher ([petit cafard marron clair : lequel ?](/blog/petit-cafard-marron-clair)).' },
    { q: 'Faut-il partir de chez soi pendant le traitement ?', a: 'Pas si l’on utilise uniquement du gel. Après une pulvérisation, en revanche, quittez les lieux quelques heures et ouvrez grand les fenêtres en rentrant, surtout avec des enfants en bas âge, une grossesse ou des animaux. Le technicien vous précise la durée selon le produit.' },
    { q: 'En combien de temps les cafards disparaissent-ils ?', a: 'Selon l’université de Californie, un gel appât fait nettement reculer la population en **7 jours ou plus**. Il faut deux à trois semaines pour que les jeunes nés après le passage soient éliminés à leur tour.' },
    { q: 'Pourquoi ne pas utiliser de bombe ou de fumigène avant votre visite ?', a: 'Ces produits font fuir les blattes dans les murs et chez les voisins, et dégoûtent les cafards du gel. Le traitement devient plus long et plus difficile. Si vous en avez employé, dites-le au technicien ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards présentent-ils un risque pour la santé ?', a: 'Ils circulent entre canalisations, poubelles et plans de travail et peuvent souiller les aliments. Leurs déjections et débris contiennent des **allergènes** qui peuvent aggraver l’asthme, surtout chez les enfants : une bonne raison de ne pas laisser une infestation s’installer.' },
    { q: 'Proposez-vous un traitement sans insecticide ?', a: 'Oui pour les zones accessibles : la **vapeur sèche** détruit blattes et oothèques dans les joints, les recoins et derrière l’électroménager, sans produit. Si la colonie est logée dans une gaine ou un doublage, nous vous dirons franchement qu’un gel ou une pulvérisation ciblée est nécessaire.' },
    { q: 'Comment préparer la maison avant votre passage ?', a: 'Dégagez le dessous de l’évier, l’arrière du frigo et l’accès au sous-sol, rangez la nourriture dans des boîtes fermées. Passez l’aspirateur sans laver à grande eau, et n’utilisez aucun produit dans les jours qui précèdent.' },
    { q: 'Que couvre votre garantie d’un an ?', a: 'Toute réapparition dans les pièces traitées pendant un an : nous revenons constater et retraiter. Elle suppose d’avoir suivi nos consignes (nourriture rangée, siphons remplis, aucune bombe sur le gel) et de nous prévenir sans tarder.' },
    { q: 'Le gel acheté en magasin n’a pas fonctionné : pourquoi ?', a: 'Mal placé, posé en trop grosses gouttes ou souillé par un insecticide en bombe, il n’est tout simplement pas consommé. Le gel doit se trouver sur le trajet des blattes, près de leur refuge ([pourquoi le gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Intervenez-vous aussi autour de Saint-Maur-des-Fossés ?', a: 'Oui, dans toutes les villes qui entourent la boucle : [Joinville-le-Pont](/cafards/joinville-le-pont), [Saint-Maurice](/cafards/saint-maurice), [Maisons-Alfort](/cafards/maisons-alfort), [Créteil](/cafards/creteil), [Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne), [Sucy-en-Brie](/cafards/sucy-en-brie), [Chennevières-sur-Marne](/cafards/chennevieres-sur-marne) et [Champigny-sur-Marne](/cafards/champigny-sur-marne), ainsi que dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un devis à Saint-Maur ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, avec la photo d’un cafard, de crottes ou d’une oothèque. Nous identifions l’espèce et vous faisons parvenir un prix écrit, gratuit et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SAINT_MAUR,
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
      titre: 'Traitement des cafards à Saint-Maur-des-Fossés (94100) : nos 7 repères',
      points: [
        '**Tarif** : dès 120 € TTC pour un T1 ou un T2, à Saint-Maur comme à La Varenne ; maison ou commerce sur devis gratuit ([prix](/tarifs/cafards)).',
        '**Maison ou appartement** : la blatte orientale au sous-sol, la germanique dans les cuisines.',
        '**Le sous-sol compte** : cave, buanderie, chaufferie et siphons sont contrôlés en maison.',
        '**Méthodes** : gel appât, pulvérisation ciblée si nécessaire, vapeur sèche sans produit.',
        '**Garantie 1 an** et attestation pour le propriétaire, le syndic ou un contrôle d’hygiène.',
        '**Copropriété** : parties communes et gaines relèvent du syndic.',
        '**Disponibles 7j/7**, y compris en urgence le soir et le week-end, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Toutes les données de cette page (taille des blattes, œufs, délai du gel, part de maisons) proviennent de sources publiques listées plus bas. Pour mieux comprendre leur reproduction, lisez [le cycle de vie du cafard](/blog/cycle-de-vie-cafard) ; pour notre méthode complète, voyez [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Les photos de nos interventions en cuisine, plus bas, montrent où se logent les blattes ; pour reconnaître un tout jeune cafard, lisez [bébé cafard : comment le reconnaître](/blog/bebe-cafard-reconnaitre), et pour vérifier une capsule, [les oothèques en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    methodes: {
      titre: 'Gel, pulvérisation ou vapeur : traiter les cafards à Saint-Maur-des-Fossés',
      intro: 'Le sous-sol d’une maison de La Varenne, la cuisine d’une copropriété de Saint-Maur-Créteil et la réserve d’un commerce d’Adamville ne se traitent pas de la même façon. Le technicien vous présente la méthode retenue et ses raisons.',
      items: [
        { t: 'Gel appât', x: 'Posé par petits points sur les chemins des blattes, il est ingéré puis rapporté au refuge, où il contamine d’autres individus. D’après l’université de Californie, les appâts surpassent les pulvérisations ; encore faut-il les placer au bon endroit.' },
        { t: 'Pulvérisation ciblée', x: 'En cas d’infestation marquée, un technicien **Certibiocide** traite fissures, plinthes, gaines et sous-sol avec un insecticide professionnel rémanent, jamais sur les surfaces alimentaires. Le gel prend la suite.' },
        { t: 'Vapeur sèche', x: 'Une vapeur très chaude et peu humide élimine cafards et oothèques dans les joints, les glissières de tiroirs et derrière les appareils, sans produit. Pratique en cuisine comme en buanderie.' },
        { t: 'Fermeture des entrées', x: 'Trous autour des tuyaux, évacuations de cave sans bouchon, coffrages ouverts : nous les signalons et vous expliquons comment les fermer, ou nous les traitons pendant la visite.' },
        { t: 'Les fausses bonnes idées', x: 'Bombes, fumigènes et remèdes maison dispersent les blattes ou n’atteignent pas les œufs. Ils retardent le vrai traitement ([remèdes maison : bicarbonate, acide borique](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de faire appel à notre société de désinsectisation à Saint-Maur',
      items: [
        { t: 'Un devis clair', x: 'À partir de 120 € TTC pour un T1 ou un T2, devis gratuit au-delà, envoyé sur photo avant de venir.' },
        { t: 'L’espèce identifiée', x: 'Orientale au sous-sol ou germanique en cuisine : le traitement dépend de cette réponse.' },
        { t: 'Le tour complet du logement', x: 'En maison, nous ne nous arrêtons pas à la cuisine : cave, buanderie, chaufferie et évacuations sont contrôlées.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du **Certibiocide**, ils appliquent des produits autorisés hors de portée des enfants et des animaux.' },
        { t: 'Des documents utiles', x: 'Attestation et constat pour le syndic, un locataire, un acquéreur ou un contrôle d’hygiène.' },
        { t: 'Des voisins de la presqu’île', x: 'Notre base de Saint-Maurice est limitrophe de Saint-Maur : revenir pour un contrôle est simple.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Saint-Maur : à faire, à éviter',
      faire: [
        'Mettre **pâtes, farine, sucre et croquettes** à l’abri dans des boîtes.',
        'Remplir d’eau les **siphons** du sous-sol et des salles d’eau peu utilisées.',
        'Vider la **poubelle** de cuisine chaque soir.',
        'Dégager l’accès à la **cave** et à la buanderie pour le technicien.',
        'Photographier un **cafard**, des crottes ou une oothèque.',
      ],
      eviter: [
        'Les **bombes** et **fumigènes** du commerce.',
        'Laver à grande eau plinthes et sous-évier **juste avant** la visite.',
        'Laisser des **cartons** humides au sol de la cave.',
        'Déplacer meubles et **appareils** infestés vers une autre pièce.',
        'Attendre que **l’hiver** règle le problème : la maison reste chauffée.',
      ],
      note: 'Des cafards jusque dans les chambres ? Lisez [cafard dans la chambre : pourquoi et que faire](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'À Saint-Maur et à La Varenne, le prix dépend de la surface concernée, de l’espèce, de l’ampleur de l’infestation et du lieu : appartement, maison avec sous-sol ou commerce. Il vous est communiqué avant notre visite.',
    garantie: {
      titre: 'Cafards réapparus à Saint-Maur ? Ce que prévoit notre garantie',
      paras: [
        'Un retour de blattes a une cause, que nous recherchons avant de retraiter. En maison, nous vérifions s’il s’agit d’un **siphon** resté sec ou d’une **cave** non traitée ; en copropriété, d’un logement voisin ou d’une gaine encore infestés ; ailleurs, d’oothèques écloses après le passage ou d’une bombe utilisée sur le gel.',
        'Pendant **un an**, toute réapparition dans les pièces traitées nous fait revenir pour constater et retraiter. Si la source est dans les parties communes, notre constat aide à obtenir du syndic une désinsectisation de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et copropriétés de Saint-Maur : un suivi des cafards',
      intro: 'Le règlement européen sur l’hygiène des denrées alimentaires impose aux professionnels de l’alimentation des procédures de lutte contre les nuisibles. Nous les construisons avec vous, selon votre activité.',
      items: [
        { t: 'Restaurants et cafés', x: 'Cuisine, plonge, réserve : interventions hors service, plan de lutte, registre et attestation.' },
        { t: 'Commerces de bouche', x: 'Boulangeries, traiteurs, primeurs et épiceries des places commerçantes : contrôle des livraisons et des réserves, passages réguliers.' },
        { t: 'Syndics de copropriété', x: 'Traitement des parties communes, caves et gaines, coordonné avec les logements touchés, compte rendu par appartement.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement entre deux locations, attestation remise pour le dossier du logement.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder les cafards hors de chez vous à Saint-Maur',
      items: [
        { t: 'Des sous-sols secs', x: 'Aérez la cave et la buanderie, réparez les fuites, ne laissez ni linge humide ni cartons au sol.' },
        { t: 'Des siphons en eau', x: 'Faites couler l’eau chaque semaine dans les évacuations peu utilisées : un siphon plein bloque le passage depuis le réseau.' },
        { t: 'Une cuisine nette', x: 'Aliments en boîtes, miettes retirées sous les appareils, évier essuyé, gamelles rangées la nuit.' },
        { t: 'Des passages bouchés', x: 'Mastic autour des tuyaux, coffrages refermés, grille sur les évacuations de cave.' },
        { t: 'Une veille discrète', x: 'Un piège collant au sous-sol et un autre sous l’évier : vous saurez tout de suite si quelques cafards reviennent.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Saint-Maur-des-Fossés (94100) : notre exterminateur se déplace 7j/7',
      paras: [
        'Cafards visibles en journée, restaurant à quelques jours d’un contrôle, maison à louer dont l’état des lieux approche, logement avec un bébé ou une personne asthmatique : ces **urgences** sont prioritaires dans notre planning, week-end compris.',
        'Téléphonez au **07 68 07 72 19** ou envoyez une photo par WhatsApp : nous vous donnons le prix et un horaire. Notre **exterminateur de cafards** vient de Saint-Maurice, la commune voisine, avec gel, pulvérisateur et vapeur, pour traiter dès la première visite. Notre **société de désinsectisation** intervient aussi à La Varenne et dans toutes les villes de la boucle.',
      ],
    },
    mairieNote: 'À Saint-Maur, en copropriété, des cafards dans les parties communes se signalent d’abord par écrit au **syndic**, ou au bailleur pour un logement social. Si rien n’est fait et que la salubrité de l’immeuble est en cause, vous pouvez alerter la mairie de Saint-Maur-des-Fossés, qui veille à la salubrité des logements sur son territoire.',
  },
}
export default fiche
