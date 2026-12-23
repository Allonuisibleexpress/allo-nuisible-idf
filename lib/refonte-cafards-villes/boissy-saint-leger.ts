// Cafards à Boissy-Saint-Léger (94470), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94004), dossier maquettes/outils/derat-blocs/dossiers/boissy-saint-leger.txt (extraits Wikipédia,
// château de Grosbois) et descriptions des photos Wikimedia de la ville.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94004', 'Boissy-Saint-Léger')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Immeubles de la Haie Griselle, vieux bourg autour de l’église Saint-Léger, pavillons en bordure du domaine de Grosbois : à Boissy-Saint-Léger, chaque type d’habitat a ses blattes et ses cachettes. Nous partons de votre type de logement pour trouver leur refuge, et c’est là que porte le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Boissy-Saint-Léger (94470) : trois visages de ville, trois façons de chercher',
    paras: [
      'Boissy-Saint-Léger réunit **17 325 habitants** sur **8,92 km²** (Insee), soit un peu moins de **2 000 habitants au km²**. La commune abrite le **domaine de Grosbois**, organisé autour d’un château de la Renaissance protégé au titre des monuments historiques. Le reste se partage entre un **bourg ancien**, des **quartiers de pavillons** et la cité de la **Haie Griselle**, dont les immeubles bordent un plan d’eau.',
      'Ces trois tissus n’abritent pas les blattes de la même façon. En logement collectif, la **blatte germanique** chemine le long des conduites entre appartements ; dans une maison, elle arrive plutôt dans un carton ou un appareil d’occasion ; dans une vieille bâtisse du bourg, c’est la **blatte orientale** qui remonte de la cave. Le métier de notre **société de désinsectisation** consiste d’abord à lire le lieu avant de choisir le produit.',
      'Notre équipe rejoint Boissy depuis **Saint-Maurice**, tous les jours, en semaine comme le dimanche, tard le soir s’il le faut. Nous y traitons aussi d’autres nuisibles : [souris à Boissy-Saint-Léger](/souris/boissy-saint-leger), [punaises de lit à Boissy-Saint-Léger](/punaises-de-lit/boissy-saint-leger), [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger), [fourmis à Boissy-Saint-Léger](/fourmis/boissy-saint-leger) et [chenilles processionnaires à Boissy-Saint-Léger](/chenilles-processionnaires/boissy-saint-leger).',
    ],
  },
  chiffres: [
    { valeur: '1 940 hab/km²', texte: 'environ à Boissy-Saint-Léger (17 325 habitants sur 8,92 km²) : une commune où les logements collectifs côtoient le vaste domaine de Grosbois et des rues de maisons.', source: GEO },
    { valeur: '6 mm', texte: 'environ : voilà ce que mesure l’étui d’œufs de la blatte germanique, garni d’une trentaine d’œufs. Trouvé au fond d’un tiroir, il signe une colonie qui se multiplie chez vous.', source: UC_IPM },
    { valeur: '30 000', texte: 'jeunes peuvent naître en douze mois de la lignée d’une unique femelle germanique, calcule l’université de Californie : d’où l’intérêt d’agir dès les premiers insectes repérés.', source: UC_IPM },
    { valeur: '7 jours', texte: 'c’est le délai minimal, selon l’université de Californie, pour constater une vraie baisse après la pose d’un gel. D’ici là, en croiser n’a rien d’inquiétant : elles viennent se nourrir de l’appât.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Boissy-Saint-Léger : nos repères, de la Haie Griselle à Grosbois',
    intro: 'Les immeubles de la **Haie Griselle**, les abords de la **gare**, les vieilles maisons du **bourg**, les rues **pavillonnaires** et les lisières du **domaine de Grosbois** : chaque secteur a ses points faibles face aux blattes. Voici où porte notre regard dans chacun.',
    zones: [
      {
        nom: 'La Haie Griselle et ses immeubles',
        texte: 'Autour de la **place des Érables** et du lac, la cité de la Haie Griselle aligne des immeubles collectifs. C’est le terrain classique de la blatte germanique : des cuisines superposées, raccordées aux **colonnes d’eau** et **gaines** communes. Si un logement de la cage d’escalier reste infesté, ses voisins risquent fort de l’être à leur tour. Nous traitons l’appartement, repérons les passages et vous aidons à alerter le gestionnaire pour une action par bâtiment.',
        photo: photoVille('boissy-saint-leger', 'haie-griselle-place-des-erables.jpg', 'Place des Érables, cité de la Haie Griselle à Boissy-Saint-Léger', 'La **place des Érables**, à la Haie Griselle : ici, une cage d’escalier entière peut partager la même colonie de blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_%C3%89rables_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'La gare du RER A et son parvis',
        texte: 'Une gare attire du passage, et le passage attire des commerces de bouche. Dans une cuisine de snack, l’activité dure toute la journée, avec des friteuses, une plonge et des cartons livrés chaque matin : la chaleur et l’eau y sont permanentes. Pour ces professionnels, nous programmons des visites **hors des heures d’ouverture**, consignées dans un registre que l’on peut montrer lors d’une inspection.',
        photo: photoVille('boissy-saint-leger', 'parvis-gare-rer-a.jpg', 'Le parvis de la gare de Boissy-Saint-Léger', 'Le **parvis de la gare** : snacks et commerces alentour gagnent à être visités régulièrement.', 'Bmazerolles', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Boissy-St-Leger_-_parvis.jpg'),
      },
      {
        nom: 'Le vieux bourg et l’église Saint-Léger',
        texte: 'L’**église Saint-Léger**, le presbytère, la **ferme de Boissy**, le lavoir du boulevard Léon-Révillon ou les anciens bains-douches témoignent du Boissy d’autrefois. Dans ces bâtisses anciennes, les **caves** et les vieilles canalisations offrent l’humidité et l’obscurité que recherche la blatte orientale. Nous inspectons le sous-sol avant les étages, et contrôlons chaque évacuation peu utilisée.',
        photo: photoVille('boissy-saint-leger', 'eglise-saint-leger.jpg', 'L’église Saint-Léger de Boissy-Saint-Léger', 'L’**église Saint-Léger** : dans les maisons anciennes du bourg, la cave peut servir de repaire au gros cafard sombre.', 'FGarg', 'CC0', 'https://commons.wikimedia.org/wiki/File:IMG_4607_(Eglise_Boissy).JPG'),
      },
      {
        nom: 'Les rues pavillonnaires',
        texte: 'Rue Stéphanie, allée des Vignes et dans bien d’autres rues, Boissy aligne ses **maisons individuelles**. Ici, pas de gaine commune : quand des blattes apparaissent, elles ont été apportées (carton de déménagement, meuble, appareil récupéré) ou elles sont remontées par une évacuation. Le diagnostic se fait donc pièce par pièce, du garage à la cuisine, en passant par la buanderie et la chaufferie.',
        photo: photoVille('boissy-saint-leger', 'rue-stephanie-pavillons.jpg', 'Une rue de pavillons à Boissy-Saint-Léger', 'Une **rue de pavillons** : sans gaine partagée avec le voisin, on cherche d’abord le carton ou l’appareil qui a pu apporter les cafards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_St%C3%A9phanie_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Les lisières du domaine de Grosbois',
        texte: 'Le **domaine de Grosbois** abrite, d’après Wikipédia, un centre d’entraînement pour chevaux de course et un **musée du trot**. Pour les maisons qui le bordent, une question se pose : les cafards viennent-ils des bois ? Pas la blatte germanique, qui ne survit qu’à l’intérieur des bâtiments chauffés. Des coléoptères et d’autres insectes de lisière ou de jardin leur ressemblent pourtant : une photo nous permet de lever le doute avant tout traitement.',
        photo: photoVille('boissy-saint-leger', 'hippodrome-grosbois.jpg', 'Les pistes d’entraînement du domaine de Grosbois à Boissy-Saint-Léger', 'Les **pistes de Grosbois** : en lisière du domaine, bien des insectes pris pour des cafards n’en sont pas.', 'Tupungato', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:013_Hippodrome_de_Grosbois_and_Domaine_de_Grosbois_-_racecourse_in_Boissy-Saint-L%C3%A9ger,_France.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les cafards à Boissy-Saint-Léger : les 4 images à comparer',
    intro: 'Un appartement de la Haie Griselle et une cave du vieux bourg n’hébergent pas les mêmes blattes, et ne se traitent pas pareil. Trois indices orientent le diagnostic : la taille, la teinte et la pièce où l’insecte se montre. Sinon, une photo, même floue, nous éclaire.',
    items: [
      {
        nom: 'La blatte germanique, petite et blonde',
        texte: 'Petite (**13 à 16 mm**), beige à brun clair, avec **deux rayures foncées** bien nettes sur le thorax. Exclusivement d’intérieur, elle recherche la tiédeur et l’humidité : bloc moteur du frigo, meuble sous évier, gonds des placards, four à micro-ondes. On la rencontre surtout dans les appartements de Boissy, et dans les cuisines des commerces.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : la petite blatte claire à deux rayures, reine des cuisines d’appartement.' },
      },
      {
        nom: 'La blatte orientale, celle des caves anciennes',
        texte: 'Grande (**18 à 29 mm**), très sombre, presque noire, au reflet brillant. Elle est lente et **incapable de voler**. Elle vit dans les **caves**, les **égouts** et les **canalisations**, et entre dans la maison par une bonde de sol desséchée ou autour d’un tuyau. Dans les bâtisses du vieux bourg et les sous-sols de pavillons, c’est elle qu’on voit filer le long d’un mur, la nuit.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, grandes et sombres : elles se plaisent dans la fraîcheur des caves.' },
      },
      {
        nom: 'L’oothèque, la capsule d’œufs',
        texte: 'Petit étui brun et strié. Chez la germanique, ses **6 mm** environ abritent de 18 à 50 œufs, **une trentaine** en général ; la mère le garde sur elle jusqu’à peu avant l’éclosion, après un mois d’incubation environ. L’orientale dépose le sien (12 à 18 œufs) non loin d’une source de nourriture. Pour le reconnaître : [œufs de cafards et oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** encore accrochée à sa mère, une blatte germanique.' },
      },
      {
        nom: 'Les jeunes blattes, prises pour d’autres insectes',
        texte: 'Les nouveau-nés font **3 mm environ**, sont **brun foncé** et **sans ailes**. Ils grossissent par mues successives, si bien qu’on voit cohabiter des individus de toutes tailles. Ce mélange de générations est le meilleur indice d’une infestation installée, qui ne partira pas sans traitement ([les bébés cafards en photos](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques** de quelques millimètres : plusieurs tailles, plusieurs générations.' },
      },
    ],
  },
  local: {
    titre: 'Boissy-Saint-Léger au quotidien : immeubles chauffés, maisons à cave et emballages',
    paras: [
      'Dans les **immeubles collectifs**, le chauffage maintient les cuisines bien au-dessus de **15 °C** tout l’hiver. Or c’est sous ce seuil que les jeunes blattes germaniques cessent de devenir adultes, selon l’université Rutgers. Résultat : en appartement, la colonie se reproduit douze mois sur douze. Inutile d’attendre que le froid fasse le travail ; il ne pénètre pas jusqu’au moteur d’un réfrigérateur.',
      'Une **maison ancienne** avec cave pose un autre problème : un sous-sol frais et humide, des évacuations parfois très anciennes. La blatte orientale y trouve son milieu, et monte la nuit jusqu’au rez-de-chaussée. Garder les siphons en eau, refermer les regards et ne pas entasser de bois ou de cartons au sous-sol limite nettement ses incursions ([blattes, salle d’eau et tuyauterie](/blog/cafards-salle-de-bain-canalisations)).',
      'Dans une ville de maisons et de résidences, les blattes germaniques voyagent surtout **avec les affaires** : sacs de courses posés au sol, cartons de déménagement, colis, meubles et appareils d’occasion. Avant de brancher un micro-ondes ou un réfrigérateur acheté entre particuliers, inspectez-le à la lampe, grille du moteur comprise. Les cartons vides, eux, se jettent tout de suite.',
      'La **gare** et ses commerces drainent du passage toute la journée, et les boutiques sont réapprovisionnées sans cesse. Les cafards ne se fixent pas sur les voyageurs ; ils arrivent dans la marchandise. Pour un commerce de bouche, déballer en dehors de la zone de préparation et contrôler les palettes à réception évite bien des traitements.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Boissy-Saint-Léger (94470) : le déroulé de notre visite',
    etapes: [
      { t: 'Le chiffrage à distance', x: 'À partir d’une image (insecte, déjections en petits points noirs, étui d’œufs), nous nommons l’espèce et fixons le montant sans nous déplacer : **dès 120 € TTC** pour un T1 ou un T2, devis offert pour plus grand ([prix détaillés](/tarifs/cafards)).' },
      { t: 'L’inspection ciblée', x: 'En appartement, le technicien commence par la cuisine et la salle de bains : électroménager, évier, plinthes, coffrages, colonnes. En maison, il descend aussi au garage, à la cave et à la chaufferie. Dans un commerce, il passe en revue réserve, plonge et dessous des équipements chauds.' },
      { t: 'Le traitement adapté', x: 'Le gel professionnel est déposé dans les interstices et sur les trajets des insectes, qui l’emportent jusqu’à leur refuge. Face à une infestation étendue, le technicien **Certibiocide** ajoute un insecticide professionnel appliqué point par point. La **vapeur sèche**, sans produit, sert pour les joints et les surfaces proches des aliments.' },
      { t: 'Le contrôle et la garantie', x: 'Une nouvelle génération peut sortir des oothèques après notre passage. Un retour de contrôle, si le devis le prévoit, permet de la traiter avant qu’elle ne se reproduise. Une **garantie de douze mois** accompagne l’intervention, avec un document écrit à remettre à votre bailleur, à votre syndic ou aux services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Boissy-Saint-Léger (94470) : cinq situations types',
    cas: [
      { t: 'L’appartement de la Haie Griselle où ils reviennent toujours', x: 'Le locataire a déjà tout essayé ; les blattes réapparaissent en quelques semaines. Nous regardons alors du côté de la **cage d’escalier** : d’autres logements reliés par les mêmes conduites sont peut-être touchés. Nous traitons son appartement, notons les entrées (fourreau de tuyau, coffrage, plinthe décollée) et rédigeons un constat pour le gestionnaire.' },
      { t: 'La maison du bourg et son cafard noir', x: 'Un insecte noir, long de plus de deux centimètres, qui traverse la cuisine à pas lents : la **blatte orientale**. Elle n’a rien à voir avec un défaut de ménage ; elle vient du sous-sol. Nous traitons la cave, contrôlons les évacuations et désignons les passages à reboucher ([le gros cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Le snack près de la gare', x: 'Friteuse, plonge, réserve de boissons : de la chaleur et de l’eau en continu. Les passages se font rideau baissé ; chacun est consigné, et le plan de lutte reste à disposition des inspecteurs. Le règlement européen de 2004 sur l’hygiène alimentaire impose ces procédures à tout exploitant ([plan de lutte pour un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le pavillon après un déménagement', x: 'Quelques blattes claires dans la cuisine, quelques semaines après l’arrivée des cartons ou d’un réfrigérateur d’occasion. Si la colonie est encore jeune, un gel bien placé, l’inspection des appareils et le tri des emballages ont de bonnes chances de la stopper.' },
      { t: 'L’insecte venu du jardin', x: 'Près de Grosbois ou au fond d’un jardin arboré, il arrive qu’on nous envoie la photo d’un insecte qui n’est pas une blatte : coléoptère, punaise de jardin, grillon. Nous vous le disons tout de suite, sans traitement inutile ([ces insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Boissy-Saint-Léger : à qui revient le coût du traitement ?',
    paras: [
      'Tout part, pour un locataire, d’un texte : la loi de 1989, dont l’article 6 exige que le bailleur fournisse un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes relevées lors de l’état des lieux, ou peu après l’emménagement, sont donc en principe à sa charge. Signalez-les par écrit, photos datées à l’appui.',
      'Dans un immeuble comme ceux de la Haie Griselle, la question peut dépasser un seul appartement. Quand plusieurs logements ou les **parties communes** (colonnes, local à déchets, caves) sont concernés, il appartient au **bailleur** ou au **syndic** de faire traiter tout le bâtiment. La dépense liée aux parties communes peut ensuite être refacturée aux locataires au titre des **charges récupérables** (service-public.fr).',
      'En revanche, une infestation apparue en cours de bail et limitée à votre logement reste, en principe, à la charge de l’occupant. Pour un propriétaire de pavillon, la question ne se pose pas. Dans tous les cas, notre attestation détaille les pièces traitées et l’espèce, ce qui évite les discussions ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-cafards à Boissy-Saint-Léger ?', a: 'Comptez **120 € TTC** minimum pour un T1 ou un T2. Maison, boutique ou colonie importante : le devis, gratuit, se fait sur photo ou au téléphone, et vous l’avez en main avant notre arrivée ([nos prix cafards](/tarifs/cafards)).' },
    { q: 'J’habite à la Haie Griselle : pourquoi mes voisins et moi avons tous des cafards ?', a: 'Parce que les appartements d’un même immeuble partagent des **colonnes d’eau** et des **gaines** par lesquelles les blattes circulent. Une seule cuisine infestée suffit à alimenter toute une cage d’escalier. Le traitement de votre logement doit s’accompagner d’un signalement au gestionnaire pour que les voisins soient traités aussi.' },
    { q: 'Le gestionnaire de mon immeuble doit-il intervenir contre les cafards ?', a: 'Oui, dès que l’infestation touche plusieurs logements ou les parties communes. Adressez-lui un courrier ou un courriel daté, illustré, en citant les appartements voisins touchés. Le traitement des parties communes est à sa charge, puis répercuté dans les charges récupérables.' },
    { q: 'Ma maison du vieux bourg a une cave : est-ce l’origine des cafards ?', a: 'Très probablement, s’il s’agit d’un **gros cafard sombre et lent**. La blatte orientale vit dans les caves humides et les canalisations, et remonte la nuit. Nous inspectons le sous-sol, les regards et les évacuations, et traitons la cave avant les pièces de vie.' },
    { q: 'J’habite en lisière de Grosbois : les bois de Grosbois amènent-ils des cafards ?', a: 'Non pour la blatte germanique, la plus répandue : elle ne vit pas à l’extérieur et a besoin d’un bâtiment chauffé. En revanche, certains insectes des bois et des jardins lui ressemblent. Envoyez-nous une photo : nous vous dirons gratuitement s’il s’agit vraiment d’une blatte.' },
    { q: 'Traitez-vous les commerces et snacks autour de la gare ?', a: 'Oui. Nous venons avant l’ouverture ou après la fermeture ; chaque visite figure au registre, et l’attestation vous suit en cas d’inspection. Le rythme des passages est fixé selon l’activité : plus une cuisine tourne, plus le suivi doit être serré.' },
    { q: 'Je viens d’emménager dans un pavillon et je vois des cafards : que faire ?', a: 'Prenez des photos datées. Si vous êtes locataire, prévenez le propriétaire par écrit : un logement doit être livré sans nuisibles. Si vous êtes propriétaire, contrôlez les appareils et cartons arrivés avec vous, puis faites traiter rapidement, tant que la colonie est petite.' },
    { q: 'Les anciennes maisons du bourg sont-elles plus exposées ?', a: 'À la blatte orientale, oui : caves fraîches, canalisations anciennes, jours autour des tuyaux. À la blatte germanique, pas davantage qu’un appartement : elle suit surtout la tiédeur, l’humidité et les restes alimentaires d’une cuisine.' },
    { q: 'Proposez-vous un traitement en urgence à Boissy-Saint-Léger ?', a: 'Oui, sept jours sur sept, tard le soir et le week-end compris, sans hausse de prix. Un restaurant qui attend la visite des services sanitaires ou un logement avec un nourrisson relèvent de l’**urgence** : nous leur réservons les premiers créneaux disponibles.' },
    { q: 'Combien de passages faut-il pour se débarrasser des cafards ?', a: 'Un premier traitement fait chuter la population ; un contrôle, quand le devis le prévoit, rattrape les jeunes sortis des oothèques. Une petite colonie se règle vite ; une infestation ancienne dans un immeuble peut demander plusieurs visites coordonnées.' },
    { q: 'Doit-on sortir de chez soi pendant l’intervention ?', a: 'Pas pour un gel appât : il est déposé en gouttes discrètes, à l’abri des mains. Si le technicien pulvérise, il vous fera patienter hors des pièces concernées quelques heures, fenêtres ouvertes au retour. Signalez-nous la présence d’enfants en bas âge, d’une grossesse ou d’animaux.' },
    { q: 'Pourquoi vois-je encore des cafards juste après le traitement ?', a: 'C’est attendu. Le gel agit en quelques jours : les blattes sortent, le consomment, puis meurent à l’abri. Il faut au moins une semaine, d’après l’université de Californie, pour un recul franc. Évitez de les écraser sur les zones de gel et de nettoyer ces endroits.' },
    { q: 'Un fumigène peut-il me dépanner en attendant ?', a: 'Non, il vous desservirait. Sa fumée chasse les insectes dans les cloisons ou chez les voisins, et ses dépôts dégoûtent les blattes du gel posé ensuite. Notre intervention en devient plus longue ([fumigène anti-cafard : nos explications](/blog/fumigene-anti-cafard)).' },
    { q: 'Le gel du supermarché ne marche pas : pourquoi ?', a: 'Regardez d’abord comment il a été posé : en gros cordons loin des cachettes, ou à proximité d’un spray dont l’odeur le rend repoussant, il perd son intérêt. La concentration et la formulation comptent aussi. Un technicien place de petits points là où passent réellement les blattes ([pourquoi le gel anti-cafard échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Les cafards présentent-ils un danger pour les enfants ?', a: 'Venus des tuyaux, ils se promènent ensuite sur la vaisselle et les aliments. Leurs crottes et leurs mues portent des **allergènes**, susceptibles d’aggraver un asthme. Dans un foyer avec de jeunes enfants, mieux vaut agir dès les premiers signes.' },
    { q: 'Avez-vous une méthode sans insecticide ?', a: 'Oui : la **vapeur sèche**, sans substance chimique, élimine insectes et étuis d’œufs logés dans les joints, à l’arrière de la gazinière ou autour de l’évier. Elle donne de bons résultats sur une infestation accessible ; pour une colonie retranchée derrière un coffrage, il faut y ajouter un gel, et nous vous le disons.' },
    { q: 'Que couvre votre garantie ?', a: 'Pendant **un an**, toute réapparition dans les pièces couvertes nous fait revenir pour vérifier et traiter de nouveau. La garantie suppose de respecter les consignes données : aliments enfermés, poubelle fermée, aucun spray sur les zones de gel. Une attestation vous est remise le jour du passage.' },
    { q: 'Comment préparer mon logement avant le traitement ?', a: 'Videz le meuble sous l’évier, rangez la vaisselle, dégagez l’accès au réfrigérateur et au four. Passez l’aspirateur, mais ne lessivez pas les plinthes juste avant. Mettez les aliments en boîtes fermées et laissez de côté tout insecticide les jours d’avant ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).' },
    { q: 'Intervenez-vous dans les villes autour de Boissy-Saint-Léger ?', a: 'Oui, notamment à [Sucy-en-Brie](/cafards/sucy-en-brie), [Limeil-Brévannes](/cafards/limeil-brevannes) et [Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne), toutes proches, ainsi que partout dans le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment recevoir un prix pour Boissy-Saint-Léger ?', a: 'Une image de l’insecte ou de ses traces envoyée sur WhatsApp, ou un coup de fil au **07 68 07 72 19**, suffit. Indiquez si vous vivez en immeuble, en maison ou s’il s’agit d’un commerce. Le devis est gratuit, écrit et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Boissy-Saint-Léger', 'gare, Haie Griselle, quartiers'),
    wiki('Château de Grosbois', 'château Renaissance, centre d’entraînement, musée du trot'),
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
      titre: 'Traitement des cafards à Boissy-Saint-Léger (94470) : 7 repères',
      points: [
        '**Coût** : 120 € TTC au plus bas pour un T1 ou un T2 ; maison ou commerce sur devis offert ([tarifs](/tarifs/cafards)).',
        '**Immeuble** : à la Haie Griselle comme ailleurs, les blattes circulent par les colonnes ; le gestionnaire doit être prévenu.',
        '**Maison ancienne** : la cave et les évacuations sont la porte d’entrée de la blatte orientale.',
        '**Trois outils** : le gel d’abord, l’insecticide localisé si nécessaire, la vapeur pour se passer de produit.',
        '**Photo d’abord** : plusieurs insectes de jardin ressemblent aux cafards.',
        '**Garantie d’un an**, attestation pour bailleur, syndic ou contrôle sanitaire.',
        '**Tous les jours**, y compris soir et week-end, au même prix.',
      ],
    },
    barometre: 'Tailles, nombre d’œufs, durée d’action du gel, seuil de 15 °C : chaque chiffre de cette page vient d’une université ou d’un texte officiel. Le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) et notre page générale [cafards et blattes](/services/cafards-blattes) les expliquent en détail.',
    interventionNote: 'Les photos de nos chantiers se trouvent plus bas. Si vous voyez de petits cafards clairs, lisez [le petit cafard marron clair](/blog/petit-cafard-marron-clair) ; s’ils sortent dans une chambre, [un cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    methodes: {
      titre: 'Quelle méthode contre les cafards à Boissy-Saint-Léger ?',
      intro: 'Une cuisine d’immeuble, une cave de maison ancienne et un snack ne réclament pas la même réponse. Sur place, le choix se fait avec vous : espèce, importance de la colonie, présence d’enfants ou d’animaux.',
      items: [
        { t: 'Le gel appât', x: 'Déposé en minuscules points dans les fissures, les charnières et sous les appareils. Consommé, il agit lentement : l’insecte rentre au nid avant de succomber, et le reste du groupe s’empoisonne à son contact. L’université de Californie classe l’appât devant le spray en efficacité.' },
        { t: 'La pulvérisation ciblée', x: 'Pour une colonie importante ou une cave occupée par la blatte orientale : insecticide professionnel à effet durable, appliqué par un technicien **Certibiocide** dans les fentes, les gaines et le bas des murs, à l’écart des plans de travail.' },
        { t: 'La vapeur sèche', x: 'Vapeur à très haute température et faible humidité : elle tue insectes et œufs dans les joints, les rainures et derrière la cuisinière, sans produit. Adaptée aux cuisines de familles avec jeunes enfants.' },
        { t: 'Le colmatage', x: 'Fourreaux de tuyaux, plinthes décollées, coffrages ouverts : ce sont les chemins des blattes entre logements. Le technicien vous les montre ; à vous de les obstruer, ou à nous si le devis l’inclut.' },
        { t: 'À éviter', x: 'Aérosols et fumigènes du commerce : ils font fuir les blattes plus loin sans détruire les oothèques, et gênent le gel posé ensuite.' },
      ],
    },
    pourquoi: {
      titre: 'Six atouts de notre société de désinsectisation à Boissy-Saint-Léger',
      items: [
        { t: 'Un tarif clair', x: 'Un T1 ou un T2 dès 120 € TTC ; au-delà, chiffrage offert d’après photo.' },
        { t: 'Une lecture du lieu', x: 'Immeuble, maison ancienne ou commerce : nous adaptons l’inspection au bâtiment.' },
        { t: 'L’espèce identifiée', x: 'Germanique ou orientale, chaque blatte a ses cachettes et sa méthode.' },
        { t: 'Des produits encadrés', x: 'Nos intervenants détiennent le Certibiocide et n’emploient que des produits homologués, disposés loin des petites mains et des museaux.' },
        { t: 'Une attestation', x: 'Elle précise pièces traitées, espèce et points d’entrée : utile auprès d’un bailleur.' },
        { t: 'Un exterminateur proche', x: 'Depuis Saint-Maurice, nous revenons sans difficulté pour un contrôle à Boissy.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Boissy-Saint-Léger : les bons réflexes',
      faire: [
        'Enfermer **pâtes, riz, sucre et croquettes** dans des boîtes hermétiques.',
        'Essuyer l’**évier** et ne rien laisser traîner la nuit.',
        'Descendre la **poubelle** chaque soir, bien fermée.',
        'Remettre de l’eau dans les **siphons** des pièces peu utilisées.',
        'Photographier un **cafard** ou une capsule pour le devis.',
      ],
      eviter: [
        'Les **sprays** et **fumigènes**, qui dispersent les blattes.',
        'Lessiver les **plinthes** à grande eau juste avant notre venue.',
        'Laisser une **oothèque** écrasée sur place au lieu de la jeter.',
        'Transporter un **appareil infesté** chez un proche ou au sous-sol.',
        'Penser que l’**hiver** suffira : un logement chauffé leur convient toute l’année.',
      ],
      note: 'Les remèdes maison ont leurs limites : [acide borique, bicarbonate et autres astuces](/blog/cafards-remedes-maison-acide-borique-bicarbonate).',
    },
    tarifsIntro: 'À Boissy-Saint-Léger, trois critères fixent le montant : appartement, maison à cave ou commerce ; blatte germanique ou orientale ; colonie naissante ou installée. Vous le connaissez avant toute visite.',
    garantie: {
      titre: 'Retour des cafards à Boissy-Saint-Léger : comment joue la garantie',
      paras: [
        'Quand des blattes reviennent, nous commençons par chercher l’origine. En immeuble, le coupable est fréquemment un **appartement mitoyen** resté infesté ; en maison, une cave non traitée, un **siphon sec** ou un appareil rapporté après coup ; partout, des aliments restés accessibles ou un spray pulvérisé sur le gel.',
        'Sur **douze mois**, chaque retour des insectes dans les pièces garanties vaut nouvelle intervention. Lorsque le foyer est ailleurs dans le bâtiment, le rapport du technicien appuie votre demande auprès du gestionnaire pour un traitement de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et immeubles de Boissy-Saint-Léger : le suivi contre les cafards',
      intro: 'Snacks, boulangeries, épiceries ou cuisines collectives : un règlement européen de 2004 impose à toute entreprise alimentaire des procédures écrites contre les nuisibles.',
      items: [
        { t: 'Restauration rapide et restaurants', x: 'Friteuses, plonge, réserves : visites rideau baissé et registre à jour.' },
        { t: 'Commerces de bouche', x: 'Réception des marchandises surveillée, appâts près des sources de chaleur, passages planifiés.' },
        { t: 'Bailleurs et syndics', x: 'Intervention par cage d’escalier ou par bâtiment, parties communes comprises, compte rendu logement par logement.' },
        { t: 'Établissements et cuisines collectives', x: 'Offices et cuisines de collectivités : interventions planifiées pour couvrir toutes les zones en même temps.' },
      ],
    },
    prevention: {
      titre: 'Garder les cafards à distance à Boissy-Saint-Léger après le traitement',
      items: [
        { t: 'Couper l’eau', x: 'Réparez la moindre fuite, essuyez évier et douche le soir : la blatte supporte mal la sécheresse.' },
        { t: 'Ranger la nourriture', x: 'Bocaux et boîtes étanches, écuelle du chien ou du chat rangée le soir, grille-pain secoué.' },
        { t: 'Fermer les passages', x: 'Mastic autour des tuyaux, plinthes recollées, coffrages refermés, surtout en immeuble.' },
        { t: 'Ne pas stocker de cartons', x: 'Le carton ondulé offre aux blattes un abri tiède où coller leurs œufs.' },
        { t: 'Surveiller', x: 'Une plaque engluée sous l’évier, une autre près du frigo : le moindre retour se voit vite.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Boissy-Saint-Léger (94470) : une intervention rapide',
      paras: [
        'Des blattes qui se promènent à midi, une salle de restaurant qui attend les inspecteurs, logement avec un nouveau-né : ces **urgences** passent en priorité, 7 jours sur 7, sans majoration le soir ni le week-end.',
        'Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**, et le tarif comme le rendez-vous sont fixés. Notre **exterminateur de cafards** quitte Saint-Maurice avec tout son matériel (appâts, pulvérisateur, vapeur) : le traitement commence dès sa première visite.',
      ],
    },
    mairieNote: 'À Boissy-Saint-Léger, le premier interlocuteur pour des blattes dans les couloirs, caves ou locaux d’un immeuble reste le **bailleur** ou le **syndic**, prévenu par écrit. Si la situation perdure et que l’hygiène du bâtiment est en cause, la mairie, compétente en matière de salubrité sur la commune, peut être alertée.',
  },
}

export default fiche
