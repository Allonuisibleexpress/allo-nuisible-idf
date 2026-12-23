import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

// Limeil-Brévannes (94450) : faits tirés de infos_caf.py (geo.api.gouv.fr) et de l’article Wikipédia repris dans
// maquettes/outils/derat-blocs/dossiers/limeil-brevannes.txt. Rédigé le 18/12/2026.
const GEO = geo('94044', 'Limeil-Brévannes')
const WIKI = wiki('Limeil-Brévannes', 'deux villages, parcs, coulée verte, hôpital Émile-Roux, Câble 1, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Maisons de moellons du vieux Limeil, pavillons de Brévannes, résidences neuves des Temps Durables, immeubles du quartier Saint-Martin : à Limeil-Brévannes, les blattes ne logent pas au même endroit selon que l’on habite en haut ou en bas de la ville. Nous les identifions, débusquons leur refuge, puis traitons.',
  societe: {
    titre: 'Société de désinsectisation à Limeil-Brévannes (94450) : deux villages, deux façons d’attraper des cafards',
    paras: [
      'La commune compte **27 406 habitants** pour **6,95 km²** (Insee), soit un peu moins de **4 000 habitants au km²** : deux fois moins dense que bien des villes de la petite couronne, mais classée « grand centre urbain » par l’Insee selon Wikipédia. Elle est née, entre 1790 et 1794, de la fusion de deux lieux distincts : **Limeil**, bourg perché sur le plateau, et **Brévannes**, hameau de la plaine autrefois marécageuse. Ce relief se retrouve dans le bâti, et donc dans nos interventions.',
      'Sur les hauteurs, des maisons anciennes en moellons, avec caves et canalisations d’époque, attirent la **blatte orientale**, celle qui vit au frais et à l’humide. En bas et dans les quartiers récents, les résidences collectives et les immeubles neufs offrent à la **blatte germanique** ce qu’elle préfère : cuisines chauffées, gaines techniques, électroménager. Une **société de désinsectisation** sérieuse commence par savoir laquelle des deux elle affronte.',
      'Notre équipe est basée à **Saint-Maurice** et se rend à Limeil-Brévannes sept jours sur sept, sans supplément les soirs ni les week-ends. Nous intervenons aussi dans la commune contre d’autres nuisibles : [rats et souris à Limeil-Brévannes](/deratisation/limeil-brevannes), [punaises de lit à Limeil-Brévannes](/punaises-de-lit/limeil-brevannes), [fourmis à Limeil-Brévannes](/fourmis/limeil-brevannes) et [anthrènes à Limeil-Brévannes](/anthrenes/limeil-brevannes).',
    ],
  },
  chiffres: [
    { valeur: '3 945 hab/km²', texte: 'à Limeil-Brévannes (27 406 habitants sur 6,95 km², Insee) : une ville où pavillons et petits collectifs se partagent le terrain, avec chacun ses cachettes à blattes.', source: GEO },
    { valeur: '2 stations', texte: 'du téléphérique Câble 1 desservent la commune, Plage Bleue et La Végétale Fontaine Saint-Martin, d’après Wikipédia. Quartiers en mutation, nouveaux habitants, déménagements : les cartons circulent, et les cafards avec eux.', source: WIKI },
    { valeur: 'Plus de 30 000', texte: 'descendants potentiels en un an pour une unique femelle de blatte germanique placée dans de bonnes conditions, estime l’université de Californie. Une colonie qu’on laisse s’installer explose vite.', source: UC_IPM },
    { valeur: '18 à 29 mm', texte: 'pour la blatte orientale adulte, noire et brillante, qui ne vole pas. C’est le cafard des caves et des canalisations anciennes, celui qu’on croise dans le vieux Limeil.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Cafards à Limeil-Brévannes : du plateau à la plaine, les secteurs que nous connaissons',
    intro: 'Entre le **vieux Limeil** sur la hauteur, **Brévannes** et l’**hôpital Émile-Roux** en contrebas, le quartier **Saint-Martin** desservi par le Câble 1, l’écoquartier des **Temps Durables** et les maisons qui longent l’**ancienne voie ferrée**, Limeil-Brévannes réunit des bâtis très différents. Voici ce que nous examinons dans chacun.',
    zones: [
      {
        nom: 'Le vieux Limeil, sur le plateau',
        texte: 'Le bourg d’origine, celui du « village de l’orme » d’après l’étymologie rapportée par Wikipédia, garde autour de l’**église Saint-Martin** des ruelles et des maisons de pierre et de brique. Nous y contrôlons l’humidité des **caves**, l’état des **évacuations** et les joints entre moellons. Si ces joints ne sont plus étanches, le cafard noir trouve facilement son chemin vers la buanderie ou la salle d’eau du rez-de-chaussée.',
        photo: photoVille('limeil-brevannes', 'ruelle-eglise-tourelle.jpg', 'Tour ronde en briques et moellons dans la ruelle de l’Église, au cœur du vieux Limeil à Limeil-Brévannes', 'La **ruelle de l’Église**, dans le vieux Limeil : maçonneries anciennes et caves fraîches conviennent à la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tourelle_Ruelle_%C3%89glise_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Brévannes et le domaine de l’hôpital Émile-Roux',
        texte: 'En bas de la ville, l’ancien hameau de Brévannes s’étend au nord-est de l’**hôpital Émile-Roux**, établissement spécialisé en gériatrie installé dans le domaine de l’ancien château, classé monument historique depuis 1980. Les rues de pavillons qui l’entourent occupent une plaine jadis marécageuse (le nom viendrait du « ruisseau du castor »). Sous-sols humides et vides sanitaires y sont des points de contrôle prioritaires.',
        photo: photoVille('limeil-brevannes', 'chateau-emile-roux.jpg', 'Le château de Brévannes au cœur de l’hôpital Émile-Roux à Limeil-Brévannes', 'Le **château de Brévannes**, dans l’enceinte de l’hôpital Émile-Roux : alentour, une plaine humide où l’on surveille sous-sols et regards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_%C3%89mile_Roux_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Le quartier Saint-Martin et La Végétale',
        texte: 'Le quartier **Saint-Martin** s’organise autour de son parc urbain, aménagé avec un belvédère et 182 arbres plantés selon Wikipédia, et de la station **La Végétale Fontaine Saint-Martin** du Câble 1. Dans ses immeubles, la blatte germanique suit les colonnes d’eau d’une cuisine à l’autre, et le **local à ordures** commun peut nourrir une colonie. Nous traitons l’appartement et signalons au gestionnaire ce qui relève des parties communes.',
        photo: photoVille('limeil-brevannes', 'quartier-saint-martin.jpg', 'La rue du Docteur-Calmette, quartier Saint-Martin à Limeil-Brévannes', 'La **rue du Docteur-Calmette**, quartier Saint-Martin : en logement collectif, une infestation se règle cuisine par cuisine et cage par cage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Docteur_Calmette_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'L’écoquartier des Temps Durables',
        texte: 'Résidences récentes à balcons, parkings, pelouses plantées : un immeuble neuf n’est pas à l’abri des cafards. Ils peuvent arriver avec les **emménagements**, cachés dans un carton, un meuble démonté ou un lave-vaisselle d’occasion. Les gaines techniques et les **parkings souterrains** leur offrent ensuite des couloirs tièdes. Plus on intervient tôt, alors que la colonie tient encore dans un seul appartement, plus le traitement est court.',
        photo: photoVille('limeil-brevannes', 'temps-durables-vue.jpg', 'Immeubles récents à balcons autour d’un parking et pelouse plantée, quartier des Temps Durables, Limeil-Brévannes', 'Les immeubles des **Temps Durables** : même dans le neuf, des blattes peuvent débarquer avec un carton de déménagement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Temps_Durables_-_Limeil-Br%C3%A9vannes_(FR94)_-_2025-12-18_-_1.jpg'),
      },
      {
        nom: 'Les maisons au fil de la coulée verte',
        texte: 'La **coulée verte** communale, créée en 2000 sur l’ancienne voie ferrée de Paris-Bastille à Marles-en-Brie, relie la ville à Boissy-Saint-Léger et rejoint la Tégéval vers la **forêt de la Grange**. Les pavillons qui la bordent ont jardins, garages et appentis. La forêt n’héberge pas de blattes germaniques, qui ne survivent qu’au chaud ; c’est le garage avec chaudière ou la réserve de croquettes qui les attire, à quelques mètres de la cuisine.',
        photo: photoVille('limeil-brevannes', 'maison-garde-barriere-varlin.jpg', 'Maison au toit de tuiles et cabanon en bois au bord de l’ancienne voie ferrée, rue Eugène-Varlin à Limeil-Brévannes', 'Une maison de **la rue Eugène-Varlin**, au bord de l’ancienne voie ferrée : chez soi, la blatte s’installe près de la chaudière et des réserves, pas au jardin.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_de_passage_%C3%A0_niveau_rue_Eug%C3%A8ne_Varlin.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les cafards de Limeil-Brévannes : 4 images pour ne pas se tromper',
    intro: 'Haut ou bas de la ville, maison ancienne ou résidence neuve : l’espèce change, et le protocole aussi. Mettez votre insecte à côté de ces quatre photos. Si vous hésitez encore, prenez-le en photo (même écrasé) et transmettez-la-nous.',
    items: [
      {
        nom: 'Blatte germanique : la première à chercher en appartement',
        texte: 'Un corps de **13 à 16 mm**, une teinte fauve, et sur le thorax **deux rayures foncées** bien visibles. Elle passe sa vie à l’intérieur, là où il fait chaud et humide : sous l’évier, contre le compresseur du frigo, dans la porte du lave-vaisselle. Dans les résidences de Saint-Martin ou des Temps Durables, c’est donc elle que nous cherchons d’abord. Elle se combat avant tout au **gel appât**.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : teinte fauve, deux rayures foncées, l’insecte typique des cuisines d’immeuble.' },
      },
      {
        nom: 'Blatte orientale : le gros cafard noir du vieux bâti',
        texte: 'Elle atteint **18 à 29 mm**, présente une couleur brun très sombre virant au noir, un aspect verni, et se déplace sans hâte ; incapable de voler, elle marche. Ses lieux de vie : **caves**, **égouts**, canalisations. Dans le vieux Limeil ou les sous-sols de Brévannes, elle remonte par une bonde de sol desséchée ou un tuyau mal jointoyé.',
        photo: { ...PH_ORIENTALE, legende: '**Blattes orientales** : les adultes sont noirs et brillants, les jeunes tirent sur le brun-rouge.' },
      },
      {
        nom: 'L’oothèque, la boîte à œufs',
        texte: 'Une capsule brune qui rappelle un petit haricot. Celle de la germanique mesure **6 mm environ** et abrite une **trentaine d’œufs** (entre 18 et 50) ; la femelle la garde fixée sur elle presque jusqu’à l’éclosion, environ **un mois** plus tard. Celle de l’orientale contient **12 à 18 œufs**, déposés près de la nourriture. Plus de détails dans [notre guide des oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **blatte germanique femelle** avec sa capsule d’œufs encore accrochée au bout de l’abdomen.' },
      },
      {
        nom: 'Les jeunes blattes',
        texte: 'À la sortie de l’oothèque, elles ne dépassent pas **3 mm** : sombres, **dépourvues d’ailes**, elles passent facilement pour des fourmis. Leur présence, surtout mêlée à des adultes, prouve qu’une reproduction est en cours dans le logement. C’est le moment d’appeler, pas d’attendre de voir si ça passe ([le bébé cafard en photos](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques**, sans ailes, de la taille d’une grosse fourmi.' },
      },
    ],
  },
  local: {
    titre: 'Limeil-Brévannes au quotidien : quartiers neufs, téléphérique et maisons de pierre',
    paras: [
      'La ville change vite. Depuis l’arrivée du **Câble 1**, qui relie d’après Wikipédia Villeneuve-Saint-Georges, Limeil-Brévannes et Valenton au métro 8 à Créteil Pointe du Lac, et avec les immeubles des Temps Durables, de nouveaux ménages emménagent. Chaque arrivée apporte son lot de cartons et d’appareils. La blatte germanique est un passager clandestin redoutable : une seule femelle porteuse d’oothèque dans un micro-ondes suffit à démarrer une colonie. Dépliez et sortez les cartons dès qu’ils sont vidés.',
      'À l’opposé, le **vieux Limeil** et une partie de **Brévannes** conservent des maisons anciennes, comme celles de moellons et de briques que l’on voit rue de la Pente. Ces constructions ont été raccordées aux réseaux au fil du temps, avec des **traversées de murs** pas toujours rebouchées et des **siphons** de cave rarement utilisés. Ce sont les deux portes d’entrée de la blatte orientale : un siphon qui s’assèche en été, un trou autour d’un tuyau.',
      'Le froid, lui, ne règle rien. Les travaux de l’université Rutgers montrent que sous **15 °C** les nymphes de blatte germanique n’atteignent plus le stade adulte. Mais une cuisine ou une salle de bains chauffée reste bien au-dessus de ce seuil d’octobre à avril. Une infestation repérée à la Toussaint sera toujours là à Pâques si personne ne s’en occupe ([les étapes du cycle de vie](/blog/cycle-de-vie-cafard)).',
      'Enfin, Limeil-Brévannes est une ville d’équipements : l’**hôpital Émile-Roux**, les écoles, les commerces de proximité du centre et des quartiers. Restauration collective, boulangeries et épiceries manipulent des denrées tous les jours, et le règlement européen sur l’hygiène les oblige à prévoir une lutte contre les nuisibles. Pour les commerces et les cuisines collectives, nous travaillons hors des heures d’ouverture et laissons un registre de chaque passage.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Limeil-Brévannes (94450) : notre méthode en 4 temps',
    etapes: [
      { t: 'Premier contact et chiffrage', x: 'Vous nous décrivez la situation, photo à l’appui : insecte, crottes noires, capsule d’œufs. Nous reconnaissons l’espèce et fixons le prix par écrit avant tout déplacement. Pour un T1 ou un T2, c’est **dès 120 € TTC** ; maison, grand logement ou commerce : devis gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Repérage des refuges', x: 'Le technicien démonte les plinthes de meuble, inspecte au miroir l’arrière du frigo, du four et du lave-linge, les charnières et les coffrages. En maison ancienne du plateau ou de Brévannes, il descend aussi à la cave et contrôle les bondes, les regards et les traversées de murs.' },
      { t: 'Application', x: 'Le **gel appât** professionnel est déposé en points discrets sur les trajets. Si la population est importante, un applicateur titulaire du **Certibiocide** ajoute une **pulvérisation ciblée** : quelques jets d’insecticide professionnel au creux des fissures et au fond des gaines, jamais près de la vaisselle. Restent les joints encrassés et les angles gras, que la **vapeur sèche** assainit sans aucun produit.' },
      { t: 'Contrôle et garantie', x: 'Les œufs à l’abri de leur capsule échappent au premier passage : le contrôle prévu au devis permet de terminer le traitement. Les pièces traitées sont **garanties un an**, et une attestation détaillée vous est remise, valable auprès du propriétaire, du syndic ou d’un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Limeil-Brévannes (94450) : nos interventions types',
    cas: [
      { t: 'La cuisine d’un immeuble du quartier Saint-Martin', x: 'Des blattes chaque soir autour de la plaque de cuisson, de retour deux semaines après un aérosol. Première piste : le coffrage des tuyaux, relié aux autres logements. Gel au bon endroit, passages obturés, et un constat pour que le gestionnaire intervienne sur toute la colonne.' },
      { t: 'L’appartement neuf des Temps Durables', x: 'Quelques semaines après l’emménagement, de petits cafards clairs dans le lave-vaisselle. L’origine probable : un appareil ou un carton venu d’un logement infesté. L’intervention précoce est la plus simple : une seule pièce touchée, une colonie encore réduite, un traitement qui peut se limiter au gel.' },
      { t: 'La cave d’une maison du vieux Limeil', x: 'De gros insectes noirs, lents, au pied de la chaudière ou près d’une bonde. C’est la **blatte orientale**. Nous traitons la cave, la buanderie et les pièces d’eau, remettons les siphons en eau et vous montrons les traversées à reboucher ([cafard noir : d’où vient-il](/blog/cafard-noir-maison)).' },
      { t: 'La cuisine collective ou le commerce', x: 'Cantine, boulangerie, restaurant : la chaleur des fours et l’humidité de la plonge entretiennent les blattes toute l’année. Nous passons quand les fourneaux sont éteints et tenons un dossier (plan, relevés, attestation) prêt pour l’inspecteur.' },
      { t: 'Le salon ou la chambre, loin de la cuisine', x: 'Quand on aperçoit des cafards dans une pièce de vie, la colonie a pu déborder de la cuisine ou suivre une gaine. Nous traitons la source et les pièces atteintes, et cherchons ce qui les attire : multiprise chaude, nourriture d’animal, plante arrosée ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Limeil-Brévannes : propriétaire, locataire ou syndic, qui règle le traitement ?',
    paras: [
      'Depuis la loi n° 89-462 du 6 juillet 1989 (**article 6**), le logement loué doit être **exempt de toute infestation d’espèces nuisibles et parasites** au moment de la remise des clés. Un locataire qui découvre des blattes dans les jours suivant son arrivée peut donc demander au bailleur de prendre en charge le traitement. Écrivez-lui en joignant des photos datées.',
      'La situation change lorsque les cafards apparaissent plus tard et restent cantonnés à un seul logement : la dépense revient alors en principe à l’occupant, si l’usage du logement est en cause. En revanche, si plusieurs appartements sont touchés ou si les blattes viennent des **parties communes** (caves, parkings, local à ordures, gaines), le **syndic** ou le **bailleur** doit organiser une désinsectisation de l’immeuble. Ces frais font partie des **charges récupérables**, d’après service-public.fr.',
      'Pour les propriétaires occupants d’une maison du plateau, de Brévannes ou des abords de la coulée verte, la question ne se pose pas : la facture est pour eux. La bonne nouvelle, c’est qu’une maison individuelle n’a pas de voisins de palier, et qu’une fois la source traitée et les passages obturés, le risque de retour diminue nettement. Dans une résidence, plus les voisins réagissent ensemble, moins la colonie garde de refuges.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour faire traiter des cafards à Limeil-Brévannes ?', a: 'La base est de **120 € TTC** pour un T1 ou un T2. Pour une maison avec cave, un logement plus grand ou un local professionnel, nous établissons un devis gratuit à partir de vos photos ([le détail de nos prix](/tarifs/cafards)).' },
    { q: 'J’habite une maison ancienne du vieux Limeil : pourquoi des cafards noirs à la cave ?', a: 'Sous une maison de moellons, une cave fraîche et humide, avec une évacuation ancienne, réunit tout ce que ces insectes recherchent. C’est le milieu de la **blatte orientale**, qui remonte par un siphon sec ou un trou autour d’un tuyau. Elle n’envahit généralement pas les étages, mais il faut traiter la cave et colmater les passages.' },
    { q: 'Dans le bas de la ville, à Brévannes, l’humidité du sol favorise-t-elle les blattes ?', a: 'Brévannes occupe une plaine autrefois marécageuse, d’après Wikipédia. L’humidité des sous-sols et des vides sanitaires convient à la blatte orientale. Ce n’est pas une fatalité : des siphons toujours en eau, des regards bien fermés et des traversées de murs rebouchées limitent fortement les entrées.' },
    { q: 'Je viens d’emménager aux Temps Durables et je vois des cafards : comment est-ce possible dans du neuf ?', a: 'Les blattes ne naissent pas dans les murs neufs : elles arrivent avec quelqu’un, cachées dans un carton, un meuble ou un appareil d’occasion, parfois chez un voisin. Le bâtiment récent leur offre ensuite gaines et parkings tièdes. Traitez dès les premiers individus, tant que la colonie est petite.' },
    { q: 'Les immeubles du quartier Saint-Martin sont-ils plus exposés ?', a: 'Tout immeuble collectif l’est davantage qu’une maison, parce que les cuisines communiquent par les colonnes d’eau et les gaines. Dans ce cas, traiter un seul logement ne suffit pas toujours : signalez le problème au gestionnaire pour qu’il organise une action sur la cage ou le bâtiment.' },
    { q: 'Le Câble 1 et les nouveaux habitants peuvent-ils amener des cafards ?', a: 'Le téléphérique en lui-même, non. Mais tout quartier qui accueille de nouveaux habitants voit circuler cartons, meubles et électroménager, les moyens de transport préférés de la blatte germanique. Contrôlez les appareils d’occasion avant de les brancher et ne stockez pas de cartons vides.' },
    { q: 'Les maisons au bord de la coulée verte ou près de la forêt de la Grange ont-elles plus de cafards ?', a: 'Non, la forêt n’est pas un réservoir de cafards d’intérieur : la blatte germanique ne vit qu’en bâtiment chauffé. Dans ces maisons, les blattes s’installent plutôt dans un garage avec chaudière, un cellier ou une buanderie. C’est là que nous regardons en premier, avec la cuisine.' },
    { q: 'Traitez-vous les commerces et la restauration de Limeil-Brévannes ?', a: 'Oui : restaurants, boulangeries, épiceries, cuisines collectives. Le règlement (CE) n° 852/2004 impose aux exploitants alimentaires des procédures de lutte contre les nuisibles. Nous proposons un plan de lutte, un registre et des passages hors service ([le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Faites-vous les interventions en urgence à Limeil-Brévannes ?', a: 'Oui, tous les jours de la semaine, le soir et le week-end, au même prix. Nous considérons comme une **urgence** une cuisine professionnelle envahie, un logement avec un nouveau-né ou une personne fragile : ces demandes passent en tête de planning.' },
    { q: 'Comment savoir si j’ai affaire à une blatte germanique ou orientale ?', a: 'Regardez la taille et la couleur : **13 à 16 mm**, fauve avec deux rayures sombres derrière la tête, c’est la germanique ; **18 à 29 mm**, presque noire et luisante, c’est l’orientale. La première vit en cuisine, la seconde à la cave ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Le traitement m’oblige-t-il à quitter la maison ?', a: 'Un traitement au gel se fait en votre présence. Une pulvérisation, elle, impose de sortir quelques heures et d’ouvrir grand en rentrant, consigne à respecter strictement si un tout-petit, une future maman ou un chat vit là. Le technicien vous indique le délai exact selon le produit employé.' },
    { q: 'En combien de temps le gel fait-il effet ?', a: 'L’université de Californie observe une diminution nette du nombre de blattes après **7 jours ou plus**. Pendant ce délai, vous en verrez encore : elles sortent pour consommer l’appât. Comptez deux à trois semaines pour juger le résultat final.' },
    { q: 'Pourquoi déconseillez-vous les bombes et les fumigènes ?', a: 'Leur nuage fait refluer les blattes dans l’épaisseur des murs, voire chez le voisin, sans toucher le nid ; le film qu’ils laissent sur les surfaces dégoûte ensuite les insectes du gel. Si vous en avez utilisé, signalez-le : nous adaptons la pose ([le fumigène est-il efficace ?](/blog/fumigene-anti-cafard)).' },
    { q: 'Les blattes sont-elles mauvaises pour la santé ?', a: 'Elles promènent sur la table et la planche à découper ce qu’elles ont ramassé dans les poubelles ou les canalisations. Leurs crottes et leurs mues, une fois sèches, libèrent des **allergènes** reconnus pour aggraver les crises d’asthme, chez les enfants en particulier.' },
    { q: 'Existe-t-il un traitement sans insecticide ?', a: 'La **vapeur sèche**, très chaude, détruit les blattes et leurs oothèques au contact, sans produit, dans les joints, les coins de placard et autour des appareils. Elle convient aux zones accessibles ; si la colonie s’est réfugiée dans les gaines, il faudra y ajouter du gel.' },
    { q: 'Que dois-je préparer avant votre venue ?', a: 'Trois choses : un meuble d’évier vidé, des denrées mises sous couvercle, un accès dégagé derrière le réfrigérateur et la gazinière. L’aspirateur, oui ; la serpillière détrempée sur les plinthes et les sprays insecticides, non, surtout la veille.' },
    { q: 'Que se passe-t-il si les cafards reviennent ?', a: 'Les pièces traitées sont couvertes **douze mois**. Un signalement suffit pour que nous repassions, vérifiions l’origine et retraitions. Seule condition : avoir appliqué les consignes laissées par le technicien et ne pas laisser traîner l’alerte.' },
    { q: 'Le bicarbonate ou l’acide borique peuvent-ils remplacer un professionnel ?', a: 'Contre une colonie établie, non. Leur effet est lent, partiel, et nul sur les capsules d’œufs. Ils servent au mieux d’indicateur ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Intervenez-vous dans les communes voisines de Limeil-Brévannes ?', a: 'Oui, notamment à [Valenton](/cafards/valenton), [Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne), [Créteil](/cafards/creteil), [Boissy-Saint-Léger](/cafards/boissy-saint-leger) et [Villeneuve-Saint-Georges](/cafards/villeneuve-saint-georges), et dans l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un prix pour des cafards à Limeil-Brévannes ?', a: 'Photo sur WhatsApp ou coup de fil au **07 68 07 72 19**, au choix. Indiquez la pièce, le type de logement (maison, appartement, local) et depuis quand vous voyez des blattes. Le devis est gratuit et n’engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Limeil-Brévannes (94450) : ce qu’il faut savoir en 7 points',
      points: [
        '**Prix** : à partir de 120 € TTC pour un T1 ou un T2 ; maisons, grands logements et commerces sur devis gratuit ([tarifs](/tarifs/cafards)).',
        '**Plateau et plaine** : blatte orientale dans les caves du vieux Limeil et de Brévannes, blatte germanique dans les cuisines des résidences.',
        '**Quartiers neufs** : les cafards arrivent avec les emménagements, mieux vaut agir dès les premiers individus.',
        '**Gel appât** en priorité, **pulvérisation ciblée** pour les fortes infestations, **vapeur sèche** sans produit.',
        '**Garantie d’un an** sur les pièces traitées, attestation pour le bailleur, le syndic ou un contrôle d’hygiène.',
        '**Parties communes touchées** : c’est au bailleur ou au syndic d’organiser le traitement.',
        '**7 jours sur 7**, soirs et week-ends sans majoration, depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Les mesures, les pontes et les délais cités sur cette page sortent de publications universitaires ou de textes de loi. Pour aller plus loin, voyez le dossier [cafards et blattes en Île-de-France](/services/cafards-blattes) et le [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Poisson d’argent, scarabée, punaise ? Avant de conclure aux cafards, comparez avec notre article sur [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Quel traitement des cafards à Limeil-Brévannes : gel, pulvérisation ou vapeur ?',
      intro: 'Une cave du vieux Limeil, une cuisine d’immeuble à Saint-Martin et un appartement neuf aux Temps Durables n’appellent pas la même réponse. Le technicien combine ces cinq leviers selon ce qu’il découvre.',
      items: [
        { t: 'Gel appât professionnel', x: 'De minuscules dépôts placés sur les trajets des blattes. Elles le consomment, retournent au nid et le transmettent aux autres. L’université de Californie le classe devant les pulvérisations en efficacité. Pourquoi les gels de grande surface déçoivent : [gel anti-cafard qui ne marche pas](/blog/gel-anti-cafard-ne-marche-pas).' },
        { t: 'Pulvérisation localisée', x: 'Réservée aux populations importantes et aux caves, elle consiste à déposer un insecticide professionnel durable là où les blattes se terrent (fissures, arrière des plinthes, gaines). Seul un technicien **Certibiocide** la pratique, et le gel prend le relais ensuite.' },
        { t: 'Vapeur sèche', x: 'Une vapeur à très haute température, presque sans eau, qui tue insectes et oothèques au contact. Utile près des aliments, dans les joints de carrelage et sur les moteurs d’appareils.' },
        { t: 'Obturation des passages', x: 'Traversées de murs dans les maisons anciennes, passages de tuyaux sous l’évier en immeuble, fentes derrière l’électroménager : nous signalons chaque ouverture et indiquons comment la boucher.' },
        { t: 'À proscrire', x: 'Aérosols et fumigènes du commerce : ils éparpillent les blattes, compliquent le travail du gel et risquent d’étendre l’infestation aux pièces voisines.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Limeil-Brévannes : 6 engagements',
      items: [
        { t: 'Prix écrit d’avance', x: 'Dès 120 € TTC pour un T1 ou un T2, devis gratuit au-delà, communiqué avant le déplacement.' },
        { t: 'Espèce identifiée', x: 'Germanique ou orientale : la bonne identification évite de traiter la cuisine quand le problème vient de la cave, et inversement.' },
        { t: 'Recherche minutieuse', x: 'Miroir, lampe et démontage : nous allons chercher le nid dans les moteurs et les coffrages, là où les produits vendus en magasin n’arrivent jamais.' },
        { t: 'Produits professionnels autorisés', x: 'Appliqués par des techniciens **Certibiocide**, placés hors de portée des enfants et des animaux.' },
        { t: 'Attestation complète', x: 'Pièces traitées, produits utilisés, passages repérés : un document recevable par un bailleur, un syndic ou un inspecteur d’hygiène.' },
        { t: 'Proximité', x: 'Depuis Saint-Maurice, nous venons à Limeil-Brévannes tous les jours de la semaine et revenons pour le contrôle prévu au devis.' },
      ],
    },
    attente: {
      titre: 'Cafards à Limeil-Brévannes : les bons réflexes en attendant le technicien',
      faire: [
        'Enfermer **céréales, sucre, pâtes et nourriture animale** dans des contenants hermétiques.',
        'Essuyer **évier et plan de travail** chaque soir, ne rien laisser tremper.',
        'Verser de l’eau dans les **bondes de cave** et les douches inutilisées.',
        'Jeter les **cartons de déménagement** au lieu de les garder.',
        'Conserver le **cliché** d’un spécimen ou de ses traces pour le chiffrage.',
      ],
      eviter: [
        'Les **aérosols** et **fumigènes**, qui dispersent la colonie.',
        'Le grand ménage à l’eau des **plinthes** juste avant le traitement.',
        'Déménager un **appareil infesté** vers une autre pièce ou chez un proche.',
        'Écraser une femelle chargée d’une **oothèque** sans jeter la capsule.',
        'Croire que **l’hiver** suffira : la maison est chauffée.',
      ],
      note: 'D’où viennent-ils, et pourquoi chez moi ? Réponses dans [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Limeil-Brévannes, le prix tient compte de la surface, de l’espèce, du nombre de pièces et, pour une maison, de la présence d’une cave. Il vous est communiqué avant l’intervention.',
    garantie: {
      titre: 'Retour des cafards à Limeil-Brévannes : comment fonctionne la garantie',
      paras: [
        'Une réapparition n’arrive jamais par hasard. Dans les résidences de Saint-Martin ou des Temps Durables, elle peut venir d’un **appartement voisin** non traité ; dans les maisons du plateau, d’une **traversée de mur** restée ouverte ou d’une bonde de cave à sec. Il arrive aussi qu’une oothèque éclose tardivement ou qu’un produit du commerce ait été pulvérisé sur le gel.',
        'Pendant **un an**, nous revenons sur les pièces traitées pour constater et retraiter. Quand la cause se trouve hors de chez vous, notre rapport sert d’appui auprès du **syndic** ou du **bailleur** pour obtenir un traitement de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Professionnels de Limeil-Brévannes : un plan de lutte contre les cafards',
      intro: 'Restauration, commerces alimentaires, établissements accueillant du public : le règlement européen sur l’hygiène des denrées impose des procédures de lutte contre les nuisibles. Nous les mettons en place et les documentons.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Sous les pianos, derrière les groupes froids, autour de la plonge : visites programmées entre les services, et un classeur de suivi consultable lors d’un contrôle.' },
        { t: 'Boulangeries et épiceries', x: 'Fournils chauds, réserves, livraisons : gel dans les zones à risque, inspection des arrivages, visites au rythme de l’activité.' },
        { t: 'Cuisines collectives', x: 'Cantines et offices : interventions planifiées en dehors des repas, compte rendu à chaque visite.' },
        { t: 'Syndics et bailleurs', x: 'Traitement par colonne, par cage ou par bâtiment, caves, parkings et locaux à ordures inclus, avec un bilan par logement.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder Limeil-Brévannes sans cafards chez vous',
      items: [
        { t: 'Siphons et bondes', x: 'Dans une maison ancienne, un verre d’eau hebdomadaire dans les bondes de cave et de buanderie maintient la garde d’eau qui bloque les blattes.' },
        { t: 'Traversées de murs', x: 'Rebouchez au mortier ou au mastic les trous autour des tuyaux, en cave comme sous l’évier.' },
        { t: 'Points d’eau', x: 'Réparez les gouttes au robinet et les fuites de siphon ; ne laissez pas d’éponge détrempée sur l’évier.' },
        { t: 'Cartons et appareils', x: 'Aucun carton stocké, et un contrôle soigneux de tout électroménager d’occasion avant de le brancher.' },
        { t: 'Pièges de surveillance', x: 'Glissez des plaques engluées dans le meuble d’évier et au dos du frigo : une blatte prise dessus vaut alerte précoce.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Limeil-Brévannes (94450) : intervention rapide de notre société de désinsectisation',
      paras: [
        'Blattes visibles le jour, cuisine professionnelle à la veille d’une inspection, présence d’un bébé ou d’une personne âgée fragile : ces situations sont traitées comme des **urgences**, en priorité, le soir et le week-end compris.',
        'Le **07 68 07 72 19** répond aux appels comme aux messages WhatsApp : une photo, et vous connaissez le tarif et l’heure de passage. Notre **exterminateur de cafards** monte de Saint-Maurice avec tout son matériel dans le véhicule : le traitement démarre dès qu’il a localisé le nid.',
      ],
    },
    mairieNote: 'À Limeil-Brévannes, des cafards dans les parties communes d’une résidence se signalent d’abord par écrit au **syndic** ou au **bailleur**. Si la situation persiste et met en cause l’hygiène de l’immeuble, la mairie, garante de la salubrité publique sur la commune, peut être alertée.',
  },
}

export default fiche
