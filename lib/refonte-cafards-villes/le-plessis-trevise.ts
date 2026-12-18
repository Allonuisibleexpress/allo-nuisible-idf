import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

// Le Plessis-Trévise (94420) : faits tirés de infos_caf.py (geo.api.gouv.fr) et de l’article Wikipédia repris dans
// maquettes/outils/derat-blocs/dossiers/le-plessis-trevise.txt. Rédigé le 18/12/2026.
const GEO = geo('94059', 'Le Plessis-Trévise')
const WIKI = wiki('Le Plessis-Trévise', 'lotissement de 1857, Bois Saint-Martin, logement en 2018, transports, Tourelles')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Halle du marché et commerces de l’avenue Ardouin, résidences du centre, allées de pavillons tracées dans l’ancien domaine boisé, maisons en lisière de forêt : au Plessis-Trévise, la blatte ne se cache pas au même endroit d’une rue à l’autre. Nous la reconnaissons, trouvons son refuge, puis réglons le problème là où il prend naissance.',
  societe: {
    titre: 'Société de désinsectisation au Plessis-Trévise (94420) : une forêt devenue ville, et ses cafards',
    paras: [
      'Le Plessis-Trévise réunit **21 112 habitants** sur **4,32 km²** (Insee), sur un plateau situé entre 88 et 111 mètres d’altitude. Au milieu du XIXe siècle, le territoire était **presque entièrement boisé** et comptait à peine une cinquantaine d’habitants permanents. En **1857**, les héritiers de la duchesse de Trévise font découper le domaine en lots : c’est l’acte de naissance des allées de villas, puis des pavillons, qui dessinent encore la ville. Elle n’a pourtant obtenu son statut de commune qu’en **1899**, ce qui en fait la plus jeune du Val-de-Marne, et ne s’est vraiment densifiée qu’à partir des années 1950.',
      'Cette histoire produit un parc de logements plus mélangé qu’on ne l’imagine. D’après Wikipédia, en 2018, **67,7 %** des logements plesséens étaient des **appartements** et **32 %** des **maisons individuelles**. Pour un technicien qui chasse les blattes, ce sont deux enquêtes distinctes : dans un immeuble, le petit cafard brun clair suit les tuyaux d’une cuisine à l’autre ; dans une maison, on cherche plutôt du côté du sous-sol, du vide sanitaire, de la buanderie et des regards, où s’installe volontiers la grosse blatte sombre.',
      'Notre **société de désinsectisation** est installée à **Saint-Maurice** et se rend au Plessis-Trévise toute la semaine, en soirée et le week-end compris, sans majoration. Sur la commune, nous assurons aussi le traitement d’autres indésirables : [rats et souris au Plessis-Trévise](/deratisation/le-plessis-trevise), [punaises de lit au Plessis-Trévise](/punaises-de-lit/le-plessis-trevise), [fourmis au Plessis-Trévise](/fourmis/le-plessis-trevise) et [puces au Plessis-Trévise](/puces/le-plessis-trevise).',
    ],
  },
  chiffres: [
    { valeur: '67,7 %', texte: 'des logements du Plessis-Trévise sont des appartements (2018, d’après Wikipédia). Malgré l’image d’une ville de pavillons, deux foyers sur trois partagent murs, colonnes d’eau et parties communes avec des voisins.', source: WIKI },
    { valeur: '21 112', texte: 'habitants sur 4,32 km² (Insee), soit près de 4 900 au km² : une densité modérée pour le Val-de-Marne, avec beaucoup de jardins, de sous-sols et de garages, autant de recoins à vérifier.', source: GEO },
    { valeur: '18 à 29 mm', texte: 'c’est la longueur d’une blatte orientale arrivée à maturité : sombre, brillante, sans vol possible. Les propriétaires de pavillons la surprennent surtout près des évacuations, au niveau le plus bas de la maison.', source: WIKI_ORIENTALE },
    { valeur: '15 °C', texte: 'en dessous, les jeunes blattes germaniques ne parviennent plus au stade adulte, selon l’université Rutgers. Un garage glacé les freine, une cuisine chauffée les laisse se multiplier tout l’hiver.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards au Plessis-Trévise : nos points de contrôle, du marché aux lisières',
    intro: 'Entre la **halle du marché**, les **résidences du centre**, les **allées pavillonnaires** issues du lotissement de 1857 et les maisons qui touchent les **bois**, la commune offre des abris très différents aux blattes. Voici, secteur par secteur, où notre technicien regarde en premier et pourquoi.',
    zones: [
      {
        nom: 'L’avenue Ardouin, la halle et la place du marché',
        texte: 'Sur l’**avenue Ardouin**, la **place du marché** et sa halle font face à la médiathèque, au cœur de la ville. Les commerces alimentaires d’un tel secteur reçoivent des cartons chaque matin, gardent des denrées en réserve et font tourner des vitrines réfrigérées : chaleur des moteurs, eau des plonges, miettes, tout y est. Notre passage se cale sur vos horaires, rideau baissé, et se termine par un rapport à montrer aux services d’hygiène.',
        photo: photoVille('le-plessis-trevise', 'marche-couvert.jpg', 'La halle du marché couvert en bois rouge et la place pavée avec sa fontaine au Plessis-Trévise', 'La **halle du marché** : réserves, cartons livrés et vitrines réfrigérées sont les premiers endroits que nous inspectons chez les commerçants.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Couvert_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville et ses immeubles',
        texte: 'Les deux tiers des Plesséens vivent en appartement, et une bonne part de ces logements se trouve autour du cœur de ville. Sous un évier d’immeuble, un foyer de petites blattes brunes communique avec les cuisines du dessus et du dessous par les **passages de canalisations** et les **coffrages**. Traiter un seul appartement sans regarder le reste de la cage d’escalier, c’est souvent repousser le problème de quelques semaines : nous signalons au syndic ou au gestionnaire les logements à contrôler.',
        photo: photoVille('le-plessis-trevise', 'centre-ville.jpg', 'Le centre-ville du Plessis-Trévise et ses résidences', 'Les **résidences du centre-ville** : ici, les insectes voyagent d’un étage à l’autre le long des colonnes d’eau.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Le_Plessis-Tr%C3%A9vise_-_Centre_ville.jpg'),
      },
      {
        nom: 'Les allées pavillonnaires de l’ancien domaine',
        texte: 'Avenues bordées de haies, de murets et de grands arbres, comme celle de la **Villa-Trévise** : c’est le visage hérité du lotissement du XIXe siècle. Dans ces maisons, la blatte se loge rarement au salon. Elle préfère la **chaufferie**, la **buanderie** du sous-sol avec son lave-linge, le **vide sanitaire** humide et les regards d’eaux usées. Il lui suffit d’un siphon de sol oublié, dont l’eau s’est évaporée, pour monter : nous le repérons avant de choisir le produit.',
        photo: photoVille('le-plessis-trevise', 'avenue-villa-trevise.jpg', 'Haies, murets, grilles et grand cèdre le long de l’avenue de la Villa-Trévise', 'L’**avenue de la Villa-Trévise** : derrière ces haies, le refuge des blattes se trouve le plus souvent un niveau sous le rez-de-chaussée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Villa_Tr%C3%A9vise_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Les maisons en bordure des bois',
        texte: 'Une partie du **Bois Saint-Martin** se trouve sur la commune, et des rues entières longent encore des massifs forestiers. Les habitants de ces lisières nous envoient souvent la photo d’un insecte brun trouvé sur une terrasse ou près d’une baie vitrée. Bonne nouvelle : la blatte germanique, celle qui infeste les cuisines, ne vit pas dans les bois. Beaucoup de ces visiteurs sont d’autres insectes, sans lien avec les blattes des cuisines ([les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)) ; une identification sur photo évite un traitement inutile.',
        photo: photoVille('le-plessis-trevise', 'foret-plessis-saint-antoine.jpg', 'Une route qui entre dans la forêt du Plessis-Saint-Antoine entre de grands arbres au Plessis-Trévise', 'La **forêt du Plessis-Saint-Antoine** : près des bois, un insecte brun sur la terrasse n’est pas toujours une blatte, envoyez-nous une photo.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_Plessis_Saint_Antoine_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Les Tourelles, les écoles et les équipements',
        texte: 'Le **château des Tourelles**, maison bourgeoise néogothique rachetée par la ville en 1989, accueille expositions et ateliers d’artistes. Avec la médiathèque, le collège Albert-Camus, les cinq écoles élémentaires et les cinq maternelles de la commune, ces lieux recevant du public ont leurs offices, leurs points d’eau et leurs locaux techniques. Une blatte signalée dans un office ou un vestiaire appelle un traitement hors des heures d’accueil, avec un compte rendu pour le gestionnaire.',
        photo: photoVille('le-plessis-trevise', 'chateau-des-tourelles.jpg', 'Le château des Tourelles au Plessis-Trévise', 'Le **château des Tourelles** : dans les lieux recevant du public, offices et locaux techniques se traitent en dehors des heures d’ouverture.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Tourelles_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards au Plessis-Trévise : 4 photos pour identifier l’insecte qui vous dérange',
    intro: 'Le bon traitement dépend d’abord de l’espèce. Dans un appartement du centre, on trouve presque toujours la petite blatte des cuisines ; dans le sous-sol d’un pavillon, c’est plus souvent la grosse blatte sombre des canalisations. Faites la comparaison ci-dessous ; en cas de doute, un cliché pris au téléphone et transmis par WhatsApp nous permet de trancher, gratuitement.',
    items: [
      {
        nom: 'La blatte germanique, l’hôte des cuisines',
        texte: 'Une fois adulte, cette espèce atteint **13 à 16 mm** ; sa couleur tire sur le caramel, et deux traits foncés courent sur le bouclier placé derrière sa tête. Incapable de vivre dehors, elle reste là où il fait tiède et humide : sous le réfrigérateur, contre le moteur du lave-vaisselle, dans les charnières des meubles bas. C’est l’espèce des résidences du centre-ville et des cuisines de commerce, celle qui se traite d’abord au **gel appât** ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** adulte, telle qu’on la voit sortir de sous un évier plesséen.' },
      },
      {
        nom: 'La blatte orientale, grosse et presque noire',
        texte: 'Comptez **18 à 29 mm** pour un adulte, une robe allant du brun chocolat au noir, un aspect verni et une démarche lourde ; elle ne s’envole jamais. Fraîcheur et humidité lui conviennent : réseaux d’**égouts**, **canalisations**, **sous-sols**. Au Plessis-Trévise, où près d’un logement sur trois est une maison, on la surprend la nuit près d’un lave-linge ou d’une chaudière ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : leur taille et leur teinte foncée les trahissent au premier coup d’œil.' },
      },
      {
        nom: 'L’oothèque, ou capsule à œufs',
        texte: 'Brune, rigide, en forme de petit coussin : chez la blatte germanique, elle ne dépasse guère **6 mm** et abrite **une trentaine d’œufs** (18 à 50), qui mettent **environ 30 jours** à se développer. La mère ne s’en sépare qu’au dernier moment, ce qui la met hors d’atteinte des produits. L’espèce orientale procède autrement : elle abandonne sa capsule de **12 à 18 œufs** à proximité de ce qui se mange. Une seule capsule trouvée suffit à prouver que l’insecte se reproduit chez vous ([les oothèques en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'La capsule claire, au bout du corps de cette femelle, contient toute une génération à venir.' },
      },
      {
        nom: 'Les jeunes blattes, souvent prises pour autre chose',
        texte: 'Tout juste éclos, un jeune ne fait qu’**environ 3 mm** : corps **sombre**, **aucune aile**, déplacement très rapide. On le confond facilement avec une fourmi égarée ou une punaise. Repérer côte à côte des minuscules et des intermédiaires signifie que les pontes s’enchaînent depuis un moment : il faut maintenant agir.',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : la preuve que la colonie se renouvelle sur place.' },
      },
    ],
  },
  local: {
    titre: 'Le Plessis-Trévise au quotidien : sous-sols, livraisons, plateau et forêt',
    paras: [
      'Quand un pavillon possède un **sous-sol** (garage, atelier, cellier, buanderie, parfois chaufferie), ce niveau à demi enterré réunit ce qui plaît à la blatte orientale, de l’humidité, de l’obscurité et un accès direct aux canalisations d’évacuation. Un regard mal refermé, un trou autour du tuyau du lave-linge ou un siphon qui n’a pas vu d’eau depuis des semaines suffisent à faire entrer les insectes. Quand un traitement fait dans une maison semble échouer, c’est presque toujours parce que ce niveau a été oublié, rarement à cause de la cuisine elle-même.',
      'Le plateau a ses hivers froids, et la tentation est grande de croire que le gel réglera le problème. Ce n’est vrai qu’en partie : l’université Rutgers indique qu’en dessous de **15 °C**, le développement des jeunes germaniques s’arrête avant l’âge adulte. Un garage non chauffé ralentit donc une colonie, mais une cuisine ou une chaufferie à 20 °C la laisse prospérer de décembre à mars. Les étapes de ce développement sont décrites dans notre article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
      'D’après Wikipédia, **56,8 %** des habitants du Plessis-Trévise sont propriétaires de leur logement. Conséquence directe : dans beaucoup de foyers, c’est l’occupant lui-même qui décide et paie le traitement, sans bailleur pour l’organiser. Nous donnons donc un prix ferme sur photo pour le traitement, et nous expliquons sur place ce que vous pouvez faire seul (boucher un passage de tuyau, remettre de l’eau dans un siphon) pour éviter une seconde intervention.',
      'La ville n’a pas de gare : les bus du réseau local mènent au RER E à **Villiers-sur-Marne - Le Plessis-Trévise** ou à Émerainville - Pontault-Combault, et au RER A à **Noisy-le-Grand - Mont d’Est** ou à Saint-Maur - Champigny. Quand les courses se font en voiture et en grande quantité, elles finissent volontiers stockées au garage ou au sous-sol dans leurs cartons. Or le carton ondulé garde chaleur et humidité, et les blattes y collent volontiers leurs oothèques : videz-les à l’arrivée et ne gardez pas de piles dans les pièces de stockage.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards au Plessis-Trévise (94420) : comment se passe notre visite',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Un cliché suffit : l’insecte, ses déjections ou sa capsule. À partir de là, l’espèce est connue et le montant annoncé par écrit. Un T1 ou un T2 démarre **dès 120 € TTC** ; une maison sur sous-sol ou une boutique fait l’objet d’un devis gratuit ([tous nos prix](/tarifs/cafards)).' },
      { t: 'L’inspection, du sol au plafond', x: 'En appartement, le technicien démonte les caches, regarde derrière l’électroménager, sous l’évier et autour des tuyaux qui traversent les murs. Dans une maison, il descend aussi au **sous-sol** : chaufferie, buanderie, regards, siphons de sol, et la trappe du **vide sanitaire** quand elle est accessible.' },
      { t: 'Le traitement choisi pour votre cas', x: 'Base de tout : le **gel appât** professionnel, déposé par points minuscules sur les itinéraires des insectes. Face à une population nombreuse, notre technicien **Certibiocide** ajoute un **insecticide professionnel** projeté dans les fentes, les coffrages et les recoins de chaufferie, loin du plan de travail. Près des aliments ou des jouets, la **vapeur sèche** prend le relais.' },
      { t: 'Le retour et les papiers', x: 'Une capsule restée intacte libère ses jeunes quelques semaines plus tard ; nous repassons donc, selon ce que prévoit le devis, pour achever le travail. Une **attestation** vous est remise, et les pièces traitées restent couvertes **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards au Plessis-Trévise (94420) : les situations les plus courantes',
    cas: [
      { t: 'La grosse blatte noire dans la buanderie du sous-sol', x: 'Elle sort la nuit, lente, près du lave-linge ou de la chaudière. Ce profil désigne l’**orientale**, montée par les évacuations. Le niveau enterré et les pièces d’eau sont traités, après quoi nous vous montrons par où elle entre : siphon sec, regard, joint de tuyau ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'L’appartement du centre où les voisins en ont aussi', x: 'Vous voyez des petits cafards bruns près de l’évier, et le voisin du dessus aussi. La colonie circule par les passages de canalisations. Le traitement de votre logement s’accompagne du colmatage des trous, ou de leur repérage ; nous rédigeons aussi un constat pour le syndic afin d’obtenir une action sur toute la colonne.' },
      { t: 'La boutique alimentaire de l’avenue Ardouin', x: 'Un insecte filant derrière la vitrine froide, un autre dans la réserve. Rideau baissé, nous posons le gel près des moteurs, ouvrons les cartons livrés et organisons des visites consignées dans un registre, ce que demandent les textes européens sur l’hygiène alimentaire ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le pavillon familial avec enfants et animaux', x: 'Les parents veulent un résultat sans exposer les enfants, le chien ou le chat. Nous privilégions le **gel** placé hors de portée, la **vapeur sèche** près des zones de jeu et de repas, et réservons la pulvérisation aux fissures inaccessibles. Nous vous indiquons combien de temps garder les pièces fermées.' },
      { t: 'La maison qu’on vient d’acheter ou de louer', x: 'Les cafards apparaissent quelques jours après l’emménagement, souvent au sous-sol ou dans une cuisine restée vide longtemps. Locataire, prévenez le propriétaire par écrit avec des photos datées. Propriétaire, programmez le traitement avant d’installer meubles et cartons : c’est plus rapide et le technicien accède à tout.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards au Plessis-Trévise : propriétaire occupant, bailleur ou copropriété, qui règle la facture ?',
    paras: [
      'Plus d’un habitant sur deux possède son logement au Plessis-Trévise : pour ces foyers, pas de débat, la facture revient à l’occupant-propriétaire, et l’attestation remise garde la trace de l’intervention pour une future vente ou location. Côté locataires, l’article 6 de la loi du 6 juillet 1989 oblige le bailleur à fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites** : des insectes constatés à l’état des lieux d’entrée, ou dans les semaines qui suivent, sont donc en principe pour lui.',
      'Dans une résidence du centre-ville, la frontière passe entre parties privatives et **parties communes**. Un logement isolé, infesté par manque d’entretien, se traite en général aux frais de l’occupant. Si les insectes occupent les gaines, le local à déchets ou les caves, ou s’ils gagnent plusieurs logements, l’initiative appartient au **syndic** ou au **bailleur**, qui commande une intervention d’ensemble ; son coût entre ensuite dans les **charges récupérables** (service-public.fr).',
      'Pour un pavillon mis en location, prenez les devants : faire traiter entre deux locataires coûte moins cher et évite un litige. Et si vous êtes locataire, gardez la trace de vos échanges (photos, courriers, dates). Notre article [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) détaille les cas les plus fréquents.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des cafards au Plessis-Trévise ?', a: 'Un T1 ou un T2 se traite **dès 120 € TTC**. Une maison sur sous-sol, un grand logement ou une boutique de l’avenue Ardouin passent par un devis gratuit, établi d’après la surface concernée et la taille de la colonie. Aucun montant ne change une fois sur place ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Une urgence un samedi soir au Plessis-Trévise : pouvez-vous venir ?', a: 'Oui, la semaine comme le week-end, en soirée aussi, et le tarif reste le même. Le plateau plesséen fait partie de nos tournées habituelles depuis Saint-Maurice. Les commerçants peuvent demander un créneau tôt le matin ou après le dernier client.' },
    { q: 'J’habite en lisière du bois : les cafards viennent-ils de la forêt ?', a: 'La blatte germanique, celle des cuisines, ne vit pas en forêt : elle dépend des bâtiments chauffés. Près des bois, on trouve en revanche d’autres insectes bruns qui entrent parfois par une fenêtre et que l’on confond avec des cafards. Envoyez une photo : si ce n’est pas une blatte, nous vous le disons et vous évitez un traitement inutile ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Je vis dans une résidence du centre-ville : pourquoi les cafards réapparaissent-ils ?', a: 'Parce que les cuisines d’un immeuble sont reliées par les passages de canalisations et les coffrages. Si un logement voisin n’est pas traité, les blattes reviennent par ces chemins. Faites traiter le vôtre, bouchez les trous autour des tuyaux et prévenez le syndic, qui peut organiser une intervention sur la colonne entière.' },
    { q: 'Je tiens un commerce alimentaire près de la place du marché : que dit la loi ?', a: 'Le règlement (CE) n° 852/2004 demande à toute entreprise qui manipule des denrées de disposer de procédures contre les nuisibles. Dans les faits, l’inspecteur regarde s’il existe un suivi : visites datées, registre tenu, attestations classées. Nous mettons ce dossier en place sans perturber vos heures de vente.' },
    { q: 'Le vide sanitaire de mon pavillon peut-il abriter des cafards ?', a: 'C’est possible, en particulier pour l’espèce **orientale**, à l’aise dans un espace bas, frais et proche des tuyaux d’évacuation. Si la trappe est accessible, nous l’inspectons et la traitons. Nous regardons aussi les passages de tuyaux entre le vide sanitaire et les pièces d’eau, par où les insectes remontent.' },
    { q: 'Des blattes dans la buanderie du sous-sol, près de la chaudière : que faire ?', a: 'Premier réflexe : verser de l’eau dans chaque siphon de sol et contrôler le couvercle du regard. Ensuite, photographiez l’insecte. Grand et foncé, il s’agit très probablement de l’espèce orientale, que l’on combat au niveau des évacuations et des recoins humides plutôt qu’à l’étage.' },
    { q: 'L’hiver du plateau suffit-il à tuer les cafards de mon garage ?', a: 'Non. D’après l’université Rutgers, sous 15 °C les jeunes blattes germaniques ne deviennent plus adultes : un garage froid les freine, mais elles se replient vers les pièces chauffées de la maison et continuent à s’y reproduire. Le froid ralentit une colonie, il ne la supprime pas.' },
    { q: 'Je suis propriétaire de ma maison : qui paie le traitement ?', a: 'Vous, puisque vous êtes à la fois propriétaire et occupant. C’est le cas d’une majorité de Plesséens (56,8 % de propriétaires selon Wikipédia). L’attestation que nous vous remettons garde une trace de l’intervention, utile si vous louez ou vendez plus tard.' },
    { q: 'Je loue mon pavillon : que dois-je à mon locataire en cas de cafards ?', a: 'La loi du 6 juillet 1989 vous oblige à remettre un logement exempt de nuisibles. Si les blattes étaient là avant l’entrée du locataire ou apparaissent très vite, le traitement vous revient. En cours de bail, tout dépend de l’origine : notre constat aide à trancher.' },
    { q: 'Petit cafard clair dans la cuisine, gros cafard foncé au sous-sol : est-ce le même ?', a: 'Non. Le premier, long de **13 à 16 mm**, marqué de deux traits sombres, est la germanique ; elle se combat au gel, pièce par pièce. Le second, qui atteint **18 à 29 mm** et brille comme du cuir ciré, est l’orientale ; on la traite à partir des siphons, regards et passages de tuyaux.' },
    { q: 'Combien de jours avant de ne plus en croiser ?', a: 'L’université de Californie compte au moins **7 jours** avant qu’un gel appât fasse nettement reculer les effectifs ; prévoyez deux à trois semaines pour un résultat complet. Croiser encore quelques individus juste après le passage est plutôt bon signe : ils viennent se nourrir de l’appât ([pourquoi le gel du commerce échoue souvent](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Une bombe du supermarché en attendant, est-ce une bonne idée ?', a: 'Non. Aérosols et fumigènes chassent les insectes vers les cloisons, le sous-sol ou le logement d’à côté, puis laissent un film qui détourne les blattes du gel posé ensuite. Si c’est déjà fait, signalez-le simplement lors de l’appel ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Une sorte de petit haricot brun dans le cellier : faut-il s’inquiéter ?', a: 'Sans doute une **oothèque**, la capsule où mûrissent les œufs de blatte. Mettez-la dans un sac que vous fermez, photographiez-la avant si possible, et contactez-nous. Elle indique une reproduction en cours chez vous, à stopper avant que la prochaine génération sorte.' },
    { q: 'Les cafards présentent-ils un danger pour ma famille ?', a: 'Ils passent des évacuations aux plans de travail et salissent ce qu’ils touchent. Leurs crottes et les fragments de leurs mues renferment par ailleurs des **allergènes** qui peuvent rendre l’asthme plus sévère, chez l’enfant notamment. Raison suffisante pour agir sans tarder, surtout dans une cuisine.' },
    { q: 'Faut-il sortir de la maison pendant l’intervention ?', a: 'Un traitement au gel ne demande aucun départ. Si une pulvérisation est faite, les pièces concernées restent fermées quelques heures puis sont aérées ; c’est le moment de profiter du jardin, surtout avec un nourrisson, une grossesse en cours ou un animal. Le technicien précise le délai selon le produit.' },
    { q: 'Que préparer avant votre venue ?', a: 'Libérez le meuble sous l’évier, mettez les denrées entamées en boîtes, et rendez accessibles la chaufferie, la buanderie et la trappe du vide sanitaire. Un coup d’aspirateur suffit : ne lessivez pas les plinthes juste avant, et n’employez aucun insecticide dans les jours précédents.' },
    { q: 'Que couvre votre garantie au Plessis-Trévise ?', a: 'Douze mois de couverture sur les pièces traitées : au moindre retour, un technicien revient voir et refait le nécessaire. En échange, quelques règles simples : denrées enfermées, siphons du sous-sol maintenus en eau, aucun aérosol sur l’appât. Appelez dès le premier insecte revu.' },
    { q: 'Intervenez-vous dans les communes voisines du Plessis-Trévise ?', a: 'Oui : notre exterminateur de cafards se rend dans toutes les communes qui touchent la ville : [Villiers-sur-Marne](/cafards/villiers-sur-marne), [Champigny-sur-Marne](/cafards/champigny-sur-marne), [Chennevières-sur-Marne](/cafards/chennevieres-sur-marne), [La Queue-en-Brie](/cafards/la-queue-en-brie) et, côté Seine-et-Marne, [Pontault-Combault](/cafards/pontault-combault). Plus largement, voyez notre page [cafards dans le Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Quelle est la façon la plus rapide d’avoir un devis ?', a: 'Une photo par WhatsApp, ou un appel au **07 68 07 72 19**. Dites-nous aussi si vous êtes en maison ou en appartement, et où vous voyez les insectes : le chiffrage écrit suit, gratuit, et vous restez libre de donner suite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    RUTGERS_1322,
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
      titre: 'Traitement des cafards au Plessis-Trévise (94420) : 7 choses à retenir',
      points: [
        '**Prix annoncé d’avance** : 120 € TTC minimum pour un T1 ou un T2, chiffrage gratuit pour un pavillon ou une boutique ([nos prix](/tarifs/cafards)).',
        '**Deux espèces, deux approches** : la germanique colonise les cuisines d’immeuble, l’orientale préfère vides sanitaires et niveaux enterrés.',
        '**Inspection complète** : électroménager, évier, passages de tuyaux, puis chaufferie, buanderie, regards et siphons de sol.',
        '**Méthodes graduées** : appât en gel pour commencer, insecticide localisé quand la colonie l’exige, vapeur là où rien ne doit être déposé.',
        '**Couverture de douze mois**, avec un document écrit à remettre au syndic, au propriétaire ou à l’inspecteur d’hygiène.',
        '**Près des bois**, un insecte brun n’est pas forcément une blatte : une photo suffit pour trancher.',
        '**Disponibles tous les jours**, y compris tard et le dimanche, sans majoration, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Mesures des insectes, œufs par capsule, délai du gel, seuil de température : nous ne citons ici que des données publiées par des universités, Wikipédia ou des textes de loi. Notre article sur le [développement du cafard, de l’œuf à l’adulte](/blog/cycle-de-vie-cafard) les détaille, de même que la page générale [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Plus bas sur la page, vous trouverez des photos réelles de nos interventions en cuisine. Pour savoir si la capsule que vous avez trouvée est bien une oothèque, voyez [reconnaître les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    methodes: {
      titre: 'Quel traitement contre les cafards au Plessis-Trévise : gel, pulvérisation, vapeur ?',
      intro: 'La cuisine d’un appartement du centre, la buanderie d’un pavillon et la réserve d’une boutique de l’avenue Ardouin demandent chacune un dosage différent. Voici ce que contient la mallette du technicien, et dans quel ordre il s’en sert.',
      items: [
        { t: 'Le gel appât', x: 'Déposé en minuscules gouttes le long des trajets, il est consommé par les blattes, qui retournent mourir dans leur abri et contaminent leurs congénères. Les travaux de l’université de Californie le placent devant les pulvérisations en efficacité : en cuisine, c’est par lui que nous commençons.' },
        { t: 'La pulvérisation ciblée', x: 'Réservée aux colonies importantes et aux recoins où le gel ne suffit pas : fissures, gaines, dessous de plinthes, recoins de chaufferie. Seul un intervenant titulaire du **Certibiocide** manie ce produit rémanent, qu’il garde à l’écart de tout ce qui touche aux repas.' },
        { t: 'La vapeur sèche', x: 'Projetée très chaude, presque sans eau, elle tue adultes et capsules au fond des joints, sous la gazinière ou contre le lave-linge. Aucun produit n’est déposé : une bonne option près des aliments, des jouets ou des gamelles.' },
        { t: 'Le colmatage', x: 'Dans une maison, il compte autant que le produit : trous autour des évacuations, passages vers le vide sanitaire, regards mal ajustés. En immeuble, ce sont les traversées de tuyaux sous l’évier. Chaque ouverture repérée vous est montrée, avec la manière de la condamner.' },
        { t: 'Les erreurs à ne pas commettre', x: 'Bombes, diffuseurs et fumigènes du commerce chassent les blattes vers d’autres pièces, le sous-sol ou les voisins, et les dégoûtent de l’appât posé ensuite. Le plus utile, avant notre venue, est de ne rien vaporiser.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation au Plessis-Trévise',
      items: [
        { t: 'Un devis ferme sur photo', x: 'Aucune surprise à la porte : le montant est fixé par écrit, à partir de 120 € TTC pour les petites surfaces.' },
        { t: 'Une identification sérieuse', x: 'Germanique, orientale ou simple insecte du jardin : nous nommons l’intrus avant de traiter, ce qui évite les produits inutiles.' },
        { t: 'Un exterminateur qui descend au sous-sol', x: 'Dans une maison, le foyer est souvent sous vos pieds : nous inspectons chaufferie, buanderie, regards et vide sanitaire avant tout traitement.' },
        { t: 'Des produits professionnels encadrés', x: 'Nos techniciens détiennent le **Certibiocide** et n’emploient que des spécialités autorisées en France, placées là où ni enfant ni animal ne peut les atteindre.' },
        { t: 'Un document qui sert', x: 'Le rapport remis précise ce qui a été traité et par où entraient les insectes ; syndic, propriétaire ou inspecteur s’en contentent.' },
        { t: 'Une équipe proche', x: 'De Saint-Maurice au plateau plesséen, le trajet est court : revenir vérifier un résultat ne pose aucune difficulté.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée au Plessis-Trévise : ce qu’il faut faire et éviter',
      faire: [
        'Verser un seau d’**eau dans chaque siphon** oublié : sous-sol, buanderie, douche d’appoint.',
        'Ranger **farine, céréales, sucre et croquettes** dans des boîtes hermétiques.',
        'Vider et sortir les **cartons** stockés au garage ou au cellier.',
        'Le soir, sécher l’évier et ranger **toute la vaisselle**.',
        'Garder en **photo** un spécimen, ses traces ou une capsule, pour l’identification.',
      ],
      eviter: [
        'Tout **aérosol** ou **fumigène**, qui éparpille la colonie.',
        'Lessiver les plinthes **juste avant** notre passage.',
        'Déplacer un appareil infesté vers le **garage** ou une autre pièce.',
        'Laisser la **gamelle** du chien ou du chat pleine toute la nuit.',
        'Compter sur le **froid de l’hiver** : la maison reste chauffée.',
      ],
      note: 'Pour comprendre pourquoi une cuisine attire les blattes et comment les en priver : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Au Plessis-Trévise, appartement du centre ou pavillon sur sous-sol ne se chiffrent pas pareil ; l’espèce en cause et l’étendue du problème comptent aussi. Le montant vous est donné à distance, avant toute prise de rendez-vous.',
    garantie: {
      titre: 'Les cafards reviennent au Plessis-Trévise ? Notre garantie d’un an',
      paras: [
        'Avant de retraiter, nous voulons comprendre ce qui a laissé les insectes revenir. Dans les maisons plesséennes, c’est souvent un **siphon redevenu sec** ou un regard mal refermé au sous-sol ; dans les résidences, un **logement voisin** non traité ; ailleurs, des œufs éclos après notre passage ou un produit du commerce pulvérisé sur le gel.',
        'La garantie court sur **un an** : un insecte revu dans une pièce couverte, et nous repassons sans discuter. Quand la source se situe dans les parties communes, notre compte rendu donne au syndic les éléments pour lancer une action sur tout le bâtiment.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et établissements du Plessis-Trévise : un suivi contre les cafards',
      intro: 'Vendre ou cuisiner des denrées impose de prouver qu’on lutte contre les insectes et les rongeurs : c’est l’objet du règlement européen n° 852/2004. Nous construisons ce suivi avec vous : fréquence de traitement, registre, attestations, adaptés à votre rythme.',
      items: [
        { t: 'Commerces de l’avenue Ardouin', x: 'Boulangeries, boucheries, primeurs, traiteurs : réserves, vitrines réfrigérées et cartons de livraison contrôlés, gel dans les zones chaudes, passages hors des horaires d’ouverture.' },
        { t: 'Restaurants et snacks', x: 'Plonge, fourneaux, groupes froids : plan de lutte, registre des passages, attestation remise après chaque visite pour les contrôles sanitaires.' },
        { t: 'Syndics de copropriété', x: 'Campagne organisée cage par cage, avec le local à ordures et les caves, et une fiche de visite pour chaque appartement.' },
        { t: 'Établissements recevant du public', x: 'Offices, cuisines collectives, vestiaires : interventions planifiées en dehors des heures d’accueil, avec un rapport pour le gestionnaire.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des cafards au Plessis-Trévise : 5 habitudes pour qu’ils ne reviennent pas',
      items: [
        { t: 'Les siphons', x: 'Une fois par semaine, un verre d’eau dans chaque évacuation rarement utilisée du sous-sol : la garde d’eau ferme la route aux orientales.' },
        { t: 'Les regards et les tuyaux', x: 'Vérifiez que les regards sont bien fermés et bouchez au mastic les trous autour des évacuations, côté sous-sol comme côté cuisine.' },
        { t: 'La nourriture', x: 'Boîtes fermées, miettes ramassées, gamelles rangées la nuit, poubelle sortie et bien close.' },
        { t: 'Le stockage', x: 'Garage et cellier ne doivent pas devenir des dépôts de cartons : ondulés, ils offrent aux capsules d’œufs un support tiède et protégé.' },
        { t: 'La surveillance', x: 'Deux plaques engluées, l’une contre le frigo, l’autre près du lave-linge, servent de sentinelles : un insecte collé, et vous nous appelez.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards au Plessis-Trévise (94420) : notre société de désinsectisation se déplace rapidement',
      paras: [
        'Des blattes qui circulent en pleine journée malgré un premier traitement maison, une boutique de bouche qui attend un contrôle sanitaire, un nourrisson à la maison : ce sont des situations d’**urgence**, que nous plaçons en tête de planning, tous les jours de la semaine.',
        'Un appel au **07 68 07 72 19**, ou une image envoyée par WhatsApp, et vous avez un montant et une heure de passage. L’**exterminateur** qui se déplace emporte tout le nécessaire (appât, pulvérisateur, générateur de vapeur) afin d’agir dès sa première visite. Pour une **urgence** en commerce, nous privilégions les horaires de fermeture.',
      ],
    },
    mairieNote: 'Des blattes dans la cage d’escalier ou le local à ordures d’une résidence plesséenne ? Le premier interlocuteur est le syndic ou le bailleur, par courrier avec photos. Faute de réaction, quand l’hygiène du bâtiment se dégrade, l’hôtel de ville (un édifice des années 1930, agrandi en 2008) peut être alerté au titre de la salubrité publique.',
  },
}

export default fiche
