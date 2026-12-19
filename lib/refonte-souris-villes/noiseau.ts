import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Noiseau (refonte du 19/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94053 : 4 628 habitants, 4,59 km²,
// 1 009 hab/km²), extrait Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/noiseau.txt et article complet
// maquettes/outils/derat-blocs/wiki/noiseau.txt (plateau briard, 19 km de Paris et 10 km de Créteil, zones habitées entre 100 et
// 113 m, ru de la Fontaine de Villiers en limite de Sucy-en-Brie, rue du Général-de-Gaulle en descente depuis la ferme,
// bordure sud = bois Notre-Dame, desserte par autobus seulement et gare de Sucy - Bonneuil, D136 = avenue Pierre-Mendès-France,
// vieux village rue Léon-Bresset, rues Alexandre-Millard et Général-de-Gaulle vers Ormesson, blé et betterave, distillerie,
// briqueterie, blanchisserie, ferme briarde en activité, église et ancienne mairie reconstruites au XIXe siècle, calvaire et
// monument funéraire du cimetière, lotissements des années 1920 le long du CD 136, 1 169 habitants en 1962 et 2 479 en 1976,
// reprise de la construction dans les années 1960-1975 et depuis 1990, deux écoles publiques, climat Météo-France, communes
// limitrophes : Ormesson-sur-Marne au nord, La Queue-en-Brie à l’est, Sucy-en-Brie au sud et à l’ouest).
// Champs le long de la route de La Queue-en-Brie, Morbras en limite nord : dossier noiseau.txt.
// Écartés : 122 ha de forêt et mares (article « Forêt de Notre-Dame », pas l’article de la commune), seigneurs, maires,
// personnalité, projet de plantation de bulbes, pyramide des âges et revenus (comparaisons), lignes et réseau de bus (opérateur),
// château d’Ormesson (bâtiment principal hors commune), toponymie, « basés à 9,6 km » (ancienne page), double date de
// reconstruction de l’église (1830 ou 1840 selon les passages : écrit « au XIXe siècle »).
// Photos : cinq inédites pour Noiseau (ancienne mairie, rue du Général-de-Gaulle, chemin de la Haute-Borne, chemin du Cimetière,
// allée de la Pépinière) ; aucune n’est utilisée par les pages puces ou chenilles de la ville. Le chemin de la Haute-Borne n’est pas
// situé dans le lotissement du même nom : le texte dit seulement qu’il en porte le nom.
const GEO = geo('94053', 'Noiseau')
const WIKI_VILLE = wiki('Noiseau', 'altitude des zones habitées, limite avec Sucy-en-Brie, lisière boisée au sud, vieux village, lotissements de l’entre-deux-guerres, desserte, climat, écoles, patrimoine, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Murets de pierre du vieux village, pavillons nés au bord de la D136, ferme briarde encore exploitée, champs du plateau et lisière du bois Notre-Dame : à Noiseau, la souris grise a l’embarras du choix pour se loger. Nous repérons son gîte et ses allées, posons pièges et boîtiers verrouillés, puis fermons chaque interstice de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Noiseau (94880) : un village de plateau où la souris passe du champ à la cuisine',
    paras: [
      'Avec **4 628 Noiséens** répartis sur **4,59 km²** (Insee), Noiseau garde l’allure d’un bourg posé sur le **plateau briard**, à 19 km de Paris et 10 km de Créteil d’après Wikipédia. Les maisons occupent la partie haute du territoire, entre 100 et 113 mètres d’altitude, tandis que le terrain plonge vers l’ouest jusqu’au **ru de la Fontaine de Villiers**, frontière avec Sucy-en-Brie. Au sud, la commune s’arrête au **bois Notre-Dame**. Pour une souris domestique, ce décor réunit trois réservoirs (cultures, lisière, jardins) et, à deux pas, le sous-sol ou le garage de chaque pavillon.',
      'Ce petit rongeur se contente d’une fente d’environ **6 mm** pour gagner l’intérieur, et l’université de Californie précise qu’il se passe de boire : l’humidité de ses aliments lui suffit. Il vit en outre à moins de **9 mètres** de son nid, en règle générale. Pour notre **société de dératisation**, toute visite débute ainsi par une enquête : quel est son gîte, quel chemin elle suit, de quoi elle se nourrit. Le traitement vient ensuite, placé là où il servira.',
      'Certifiée **Certibiocide**, l’équipe monte sur le plateau depuis **Saint-Maurice** sept jours sur sept, y compris le soir. Si l’animal aperçu est plus gros, avec une queue épaisse, regardez plutôt la [dératisation à Noiseau](/deratisation/noiseau). Votre animal multiplie les grattages après une promenade ? La page [puces à Noiseau](/puces/noiseau) vous concerne. Et pour de petites bêtes brunes qui filent sous l’évier dès qu’on allume : [cafards à Noiseau](/cafards/noiseau).',
    ],
  },
  chiffres: [
    { valeur: '1 009 hab/km²', texte: 'en moyenne à Noiseau selon l’Insee : une densité de bourg, où chaque maison a sa parcelle, son abri de jardin et ses haies, qui servent de relais à une souris arrivée des champs.', source: GEO },
    { valeur: '2 479', texte: 'habitants en 1976, contre 1 169 en 1962 (Wikipédia) : cette vague de construction a laissé des pavillons d’une cinquantaine d’années, dont les aérations basses et les portes de garage méritent un contrôle.', source: WIKI_VILLE },
    { valeur: '5 à 10', texte: 'portées par an pour une souris à l’abri, avec 5 ou 6 jeunes à chaque fois, chiffre l’université de Californie : entré à l’automne dans un cellier, un couple peut peupler la maison avant le printemps.', source: UC_IPM_SOURIS },
    { valeur: '11 à 30 g', texte: 'pour un adulte (Wikipédia) : un animal assez léger pour se hisser sur une étagère de garage ou courir le long d’un câble jusqu’aux combles.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à Noiseau : vieux village, pente de la ferme, lotissements, cimetière et allées de haies',
    intro: 'Wikipédia ne découpe pas Noiseau en quartiers officiels. L’article décrit en revanche un **vieux village** organisé autour de la rue Léon-Bresset, trois **lotissements de l’entre-deux-guerres** au bord de la D136, une **ferme briarde** toujours exploitée et une bordure sud formée par le **bois Notre-Dame**. Cinq lieux photographiés résument ces paysages et leurs cachettes à souris.',
    zones: [
      {
        nom: 'Le vieux village et l’ancienne mairie',
        texte: 'C’est rue **Léon-Bresset** que s’est formé le vieux village, d’après Wikipédia. L’église y a été rebâtie au XIXe siècle en même temps que l’**ancienne mairie** et une salle de classe, et la mairie-école figure à l’inventaire du patrimoine. Maisons de brique, murs anciens, greniers et caves : dans ce bâti, les joints usés et les seuils déformés ouvrent des passages à la taille d’une souris. Notre traitement y démarre par les pieds de façade, les soupiraux et les trappes de comble.',
        photo: photoVille('noiseau', 'ancienne-mairie.jpg', 'L’ancienne mairie de Noiseau, maison à volets verts au cœur du vieux village', 'L’**ancienne mairie** du vieux village : dans les bâtisses de cet âge, un joint de façade dégradé devient vite l’entrée d’une souris.', 'Bastenbas', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_mairie_de_Noiseau.jpg'),
      },
      {
        nom: 'La rue du Général-de-Gaulle, de la ferme au point bas',
        texte: 'La **rue du Général-de-Gaulle** descend depuis la ferme vers l’ouest, jusqu’au point, bien en contrebas du plateau, où se rejoignent les limites de trois communes : Noiseau, Ormesson-sur-Marne et Sucy-en-Brie (Wikipédia). La **ferme briarde** y est toujours en activité. Là où l’on entrepose grain, fourrage ou matériel, une souris trouve gîte et couvert pour l’hiver : les maisons de cette rue gagnent à surveiller garage et remise.',
        photo: photoVille('noiseau', 'derat-rue-du-general-de-gaulle.jpg', 'La rue du Général-de-Gaulle bordée d’arbres et de haies, à Noiseau', 'La **rue du Général-de-Gaulle**, entre arbres et haies : sur cette pente, garages et remises sont les premières haltes d’une souris en quête d’abri.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_G%C3%A9n%C3%A9ral_Gaulle_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'La Haute-Borne et les lotissements de la départementale',
        texte: 'Vers 1920 naissent au bord de la D136, l’actuelle avenue Pierre-Mendès-France, **La Fontaine de Villiers**, **La Haute Borne** et **Les Jardins de Noiseau**. Leurs premiers acquéreurs, attachés au jardinage, y bâtissaient de modestes pied-à-terre (Wikipédia). Une maison transformée au fil des décennies présente des raccords entre matériaux où un jour peut s’ouvrir. Le **chemin de la Haute-Borne**, qui porte le nom de l’un de ces lotissements, montre ce tissu de murets, de haies et de clôtures où la souris circule à couvert.',
        photo: photoVille('noiseau', 'chemin-de-la-haute-borne.jpg', 'Le chemin de la Haute-Borne à Noiseau, sentier entre un mur crépi, un muret de pierre et des haies', 'Le **chemin de la Haute-Borne**, entre mur crépi, muret de pierre et haies : un couloir abrité que les souris empruntent sans se montrer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Haute_Borne_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le chemin du Cimetière et ses hauts murs de pierre',
        texte: 'Le cimetière de Noiseau abrite un **calvaire** et un monument funéraire inscrits à l’inventaire du patrimoine (Wikipédia). Le chemin qui y mène longe un haut mur de pierre. Dans une maçonnerie de cet âge, chaque joint creusé de 6 mm devient une porte. Quand un jardin s’adosse à un vieux mur, notre traitement inclut la base de la clôture, le tas de bois et l’abri le plus proche.',
        photo: photoVille('noiseau', 'chemin-du-cimetiere.jpg', 'Le chemin du Cimetière à Noiseau, longé par un haut mur de pierre et des arbres', 'Le **chemin du Cimetière** et son long mur de pierre : un joint creusé de 6 mm suffit pour qu’une souris s’y faufile.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Cimeti%C3%A8re_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'L’allée de la Pépinière et les haies du plateau',
        texte: 'Après une pause pendant la guerre, Noiseau se remet à construire entre 1960 et 1975, puis à nouveau depuis les années 1990 (Wikipédia). D’où ces rues de pavillons séparées par de hautes **haies taillées**, comme l’**allée de la Pépinière**, couloirs protégés d’une parcelle à l’autre. La souris s’arrête ensuite au composteur, au sac de graines du cabanon ou à la gamelle oubliée sur la terrasse. Ici, le traitement associe des pièges à l’intérieur et la vérification du garage et du sous-sol.',
        photo: photoVille('noiseau', 'allee-de-la-pepiniere.jpg', 'L’allée de la Pépinière entre deux hautes haies taillées', 'L’**allée de la Pépinière**, entre deux haies hautes et serrées : à leur pied, la souris passe d’un jardin à l’autre sans jamais se découvrir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_P%C3%A9pini%C3%A8re_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Noiseau : l’animal et trois indices à reconnaître en photo',
    intro: 'Sur le plateau, ce sont des bruits qui alertent : la souris s’active surtout au crépuscule et dans les heures qui précèdent l’aube, avec jusqu’à 40 sorties quotidiennes, relève l’université du Nebraska. Voici de quoi l’identifier, elle et ses traces. Un cliché sur WhatsApp lève les doutes.',
    items: [
      {
        nom: 'Mus musculus, la souris grise des maisons',
        texte: 'De **13 à 18 cm** du museau au bout de la queue, celle-ci mesurant à elle seule **7,5 à 10 cm** (université de Californie). Sur la balance : **11 à 30 g** (Wikipédia). Elle bondit à quelque **25 cm** de haut, selon l’université du Nebraska. Dans un garage de Noiseau, on peut la prendre pour un jeune rat : nos repères pour trancher sont dans [rat ou souris, les critères qui ne trompent pas](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Pelage gris, grandes oreilles, longue queue : la **souris domestique** qui traverse le garage d’un pavillon noiséen à la tombée du jour.' },
      },
      {
        nom: 'Des crottes comme des grains de riz sombres',
        texte: 'Une seule souris en laisse entre **50 et 75** chaque jour, de **3 à 6 mm** chacune (université du Nebraska) : sur les étagères du cellier, contre les plinthes, au fond d’un tiroir. N’y passez ni balai ni aspirateur. Santé publique France range la souris parmi les réservoirs de la **leptospirose** ; s’y ajoutent, d’après l’université de Californie, **salmonellose** et **chorioméningite lymphocytaire**. Pour comparer avec des crottes de rat : [notre guide illustré](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** posées près de pièces de monnaie : à chercher sur l’établi du garage ou sur l’étagère des conserves.' },
      },
      {
        nom: 'Un placard visité, un nid de charpie',
        texte: 'Paquets de semences percés dans l’abri de jardin, croquettes éparpillées, miettes de carton au sol, **odeur musquée** à l’ouverture du placard : le garde-manger a reçu une visite. Le nid prend la forme d’une boule de charpie (fibres de papier, de tissu ou d’isolant arrachées) blottie derrière l’électroménager, entre deux plaques de doublage ou sous une pile de cartons au sous-sol. Pour les grattements venus d’un mur : [grattements dans les cloisons, notre article](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_PLACARD, legende: 'Quelques **crottes sur l’étagère basse d’un placard** : à Noiseau, nous remontons ensuite cette piste jusqu’au lave-vaisselle ou au meuble d’évier.' },
      },
      {
        nom: 'Les fentes de façade, portes d’entrée de la souris',
        texte: 'Une ouverture de **6 mm** lui suffit : joint de pierre creusé, porte de garage qui laisse passer le jour, grille de vide sanitaire rouillée, gaine qui traverse un mur, planche disjointe au bas d’une remise. L’université du Nebraska préconise quatre matériaux pour les fermer : le **cuivre en treillis**, l’**inox en fibre**, le **grillage maillé à 6 mm** et le **mortier**. Le tour des faiblesses d’une maison : [les points d’entrée à surveiller](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Blottie dans l’**interstice entre un mur et une pierre**, une souris attend la nuit : sur les murets du vieux village, nous contrôlons ces recoins à la lampe.' },
      },
    ],
  },
  local: {
    titre: 'Souris à Noiseau : champs, lisière, hiver et garages, ce qui les fait entrer',
    paras: [
      'Noiseau est resté longtemps un village agricole, tourné vers le blé et la betterave (Wikipédia). La route vers La Queue-en-Brie traverse encore des cultures, et la ferme briarde fonctionne toujours. Au bord d’un champ ou dans une haie, la souris passe parfois la belle saison dehors. Mais au grand air, elle ne dépasse guère un an, alors que sous un toit elle peut vivre 2 ou 3 ans (Wikipédia) : un garage tiédi par la chaudière ou un cellier encombré change tout pour elle.',
      'Météo-France classe la commune en climat océanique altéré, hiver froid compris (Wikipédia) : une cave tempérée devient alors un refuge recherché. Une fois installée, la souris se multiplie vite. La gestation dure **18 à 21 jours**, chaque portée compte 5 ou 6 jeunes environ, et ces derniers se reproduisent à leur tour dès **5 ou 6 semaines**, précise l’université de Californie. Le couple entré par le soupirail en octobre peut ainsi fonder une petite colonie avant les beaux jours. Plus le traitement commence tôt, moins il reste de nids à débusquer.',
      'Au sud, la commune bute sur le **bois Notre-Dame** (Wikipédia). Les maisons qui donnent sur cette lisière accumulent ce qui plaît à une souris : bûches empilées contre le mur, feuilles mortes poussées par le vent au pied de la façade, abri de jardin que l’on n’ouvre qu’au printemps. Le traitement d’une maison en lisière commence donc dehors, par ces trois points.',
      'Seuls des autobus desservent Noiseau ; la gare RER A de Sucy - Bonneuil se trouve dans la commune voisine (Wikipédia). Dans les pavillons, le **garage** sert donc aussi de réserve : croquettes, cartons, graines pour les oiseaux, exactement ce que cherche une souris. Mettre ces provisions dans des bacs fermés et surélever les cartons compte autant pour le traitement que les pièges eux-mêmes, car chaque sac ouvert retient l’animal sur place.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Noiseau (94880) : diagnostic, pose, rebouchage et contrôle',
    etapes: [
      { t: 'Le premier avis, à distance', x: 'Une photo par WhatsApp ou un coup de fil au **07 68 07 72 19** nous permet d’identifier le rongeur et de chiffrer le traitement sans nous déplacer : **dès 120 € TTC** pour un appartement, prix établi sur devis pour une maison, un local ou une copropriété ([grille de prix](/tarifs/deratisation)).' },
      { t: 'La visite, du sous-sol aux combles', x: 'Lampe en main, le technicien remonte les indices du cellier au garage, du vide sanitaire à la toiture. Toute brèche d’au moins 6 mm est notée, côté jardin compris.' },
      { t: 'La pose des dispositifs', x: 'Pièges mécaniques ou connectés installés **deux par deux**, jamais à plus de **3 mètres** l’un de l’autre sur les trajets repérés (université de Californie), plaques engluées appuyées contre les murs, et **postes d’appâtage** fermés à clé, chargés d’un produit biocide à usage professionnel. Une piste sans raticide existe aussi : le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Fermer, vérifier, garantir', x: 'Une fois les captures terminées, chaque passage est obstrué avec le matériau adapté au support : treillis de cuivre, inox, grillage serré ou mortier. Nous repassons ensuite vérifier le résultat du traitement, avec un second passage si besoin. Une attestation vous est remise, et notre **garantie d’un an** protège toutes les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Noiseau (94880) : cinq cas de figure sur le plateau',
    cas: [
      { t: 'Le pavillon des années 1920 et son extension', x: 'Crottes dans le cellier, grattements derrière le doublage de la pièce ajoutée : la souris est passée par la jonction entre l’ancien mur et le nouveau, ou par la grille du vide sanitaire. Le traitement couvre les deux volumes : pièges glissés dans les parties accessibles du doublage, puis chaque raccord refermé au mortier.' },
      { t: 'La maison en lisière du bois Notre-Dame', x: 'Abri de jardin visité, sac de terreau éventré, puis traces dans la buanderie dès les premiers froids. Pièges dans l’abri et dans la maison, bas de portes et aérations vérifiés, bois de chauffage écarté de la façade. De gros terriers dans la pelouse évoquent plutôt un rat : voir la [dératisation à Noiseau](/deratisation/noiseau).' },
      { t: 'La vieille maison de brique du centre', x: 'Une souris sur une poutre du grenier, des fils rongés près du compteur, avec le risque d’incendie que signale l’université de Californie : nous relevons ces dégâts, posons les pièges dans les combles et rebouchons les joints de pierre ou de brique creusés au pied des murs.' },
      { t: 'Le garage transformé en garde-manger', x: 'Croquettes, graines pour oiseaux, pommes de terre gardées pour l’hiver : de quoi nourrir une famille de souris. Nous y installons des boîtiers sous clé, inaccessibles aux enfants comme au chien ou au chat, puis calfeutrons le bas de la porte basculante, point d’entrée classique de ce type de pièce.' },
      { t: 'L’école, le commerce ou la cuisine professionnelle', x: 'Là où l’on sert des repas ou stocke des denrées, le règlement européen 852/2004 exige des procédures écrites contre les nuisibles. Nous venons hors des heures d’ouverture ou de classe et laissons un plan des dispositifs, un cahier de relevés et un certificat d’intervention.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Noiseau : propriétaire, locataire ou syndic, à qui revient la facture ?',
    paras: [
      'Vous louez une maison ou un appartement à Noiseau ? La loi du 6 juillet 1989 est nette : son article 6 veut que le bailleur fournisse un logement libre de toute infestation par des espèces nuisibles ou des parasites, et service-public.fr range l’absence d’animaux nuisibles parmi les critères du logement décent. Souris repérées dès l’emménagement ou peu après : écrivez au propriétaire, photos datées à l’appui.',
      'Dans une petite copropriété ou un groupe de maisons qui partagent un local, la dératisation des parties communes revient au syndic ; il peut en répercuter le coût sur les locataires au titre des charges récupérables, rappelle service-public.fr. Un traitement limité à un seul logement, pendant que le local commun reste occupé, ne règle rien.',
      'Propriétaire occupant, vous décidez seul pour votre maison. Le document que nous remettons recense les pièces traitées et les ouvertures refermées, utile si vous mettez ensuite le bien en location. Le détail des responsabilités : [qui paie quoi en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour un traitement contre les souris dans une maison de Noiseau ?', a: 'Un appartement démarre à **120 € TTC**. Une maison noiséenne, avec garage, sous-sol ou abri de jardin, se chiffre sur devis gratuit, après photos ou visite : la surface à couvrir et le nombre de passages à reboucher font varier le montant, toujours connu avant notre venue ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une urgence un samedi soir à Noiseau : pouvez-vous venir ?', a: 'Oui, nous intervenons 7j/7, week-end et soirées compris. Souris aperçue près du berceau, câbles rongés derrière le tableau électrique, cantine qui attend un contrôle : décrivez-nous la situation par téléphone ou par WhatsApp, nous fixons un créneau et un prix, et un exterminateur part de Saint-Maurice.' },
    { q: 'Ma maison borde le bois Notre-Dame : aurai-je des souris chaque hiver ?', a: 'Pas forcément : la lisière n’est qu’un réservoir proche. Ce qui compte, c’est que la maison reste close : grilles fines sur les aérations, bas de portes ajustés, bûches et feuilles mortes éloignées des murs. Après notre traitement, ces mesures et le rebouchage limitent nettement les retours.' },
    { q: 'Les champs autour de Noiseau expliquent-ils l’arrivée des souris ?', a: 'En partie : cultures et haies abritent des rongeurs à la belle saison. Mais la souris domestique cherche surtout un abri sec et une nourriture facile, celle d’un garage encombré ou d’un cellier, dont notre traitement ferme l’accès.' },
    { q: 'J’habite une maison ancienne rue Léon-Bresset : par où passe la souris ?', a: 'Dans le vieux village, les entrées classiques sont le soupirail sans grille, la porte de cave qui ferme mal, le joint de pierre creusé au pied de la façade et la canalisation qui traverse le mur. Il suffit de 6 mm. Nous en faisons le relevé de la cave au grenier, puis nous rebouchons chaque point au mortier ou au treillis.' },
    { q: 'Mon pavillon date des lotissements des années 1920 : est-il plus exposé ?', a: 'L’âge compte moins que l’état. Une maison de cette époque, plusieurs fois transformée, cumule raccords entre matériaux, vides sous plancher et aérations anciennes : nous vérifions chacun, surtout à la jonction avec les agrandissements.' },
    { q: 'Des souris dans l’abri de jardin de ma maison à Noiseau : que faire ?', a: 'Graines et semences dans des bidons à couvercle, sacs sur une étagère, grillage fin sur les jours sous la porte et au bas des parois. Oubliez la paille de fer, qui rouille (université de Californie). Si l’abri touche la maison, nous l’intégrons au traitement.' },
    { q: 'J’habite près d’un ru, à Noiseau : attire-t-il les souris ?', a: 'Non. Selon l’université de Californie, la souris domestique tire toute l’eau dont elle a besoin de ce qu’elle mange. Ni le Morbras, qui marque la limite nord de la commune, ni le ru de la Fontaine de Villiers, en limite de Sucy-en-Brie, ne sont en cause. De grosses traces près de l’eau désignent plutôt un rat : voyez la [dératisation à Noiseau](/deratisation/noiseau).' },
    { q: 'Intervenez-vous dans les écoles et les bâtiments communaux de Noiseau ?', a: 'Oui, à la demande du gestionnaire. La commune compte une école maternelle et une école élémentaire publiques (Wikipédia). Nous venons hors temps scolaire, fixons pièges et postes verrouillés hors de portée et remettons un plan des dispositifs avec le compte rendu du traitement.' },
    { q: 'Ma maison est adossée à un vieux mur de pierre, comme celui du chemin du Cimetière : faut-il s’inquiéter ?', a: 'Un mur ancien présente des joints creusés et des pierres descellées où une souris se glisse dès que l’ouverture atteint 6 mm. Le risque tient surtout au contact entre ce mur et votre façade ou votre abri. Nous contrôlons cette jonction, rebouchons au mortier côté maison et posons au besoin des pièges de surveillance.' },
    { q: 'Je garde des légumes et des conserves dans ma cave : comment les protéger ?', a: 'Dans des caisses fermées ou des bacs métalliques, loin du sol et des murs : d’un bond de 25 cm environ (université du Nebraska), la souris atteint une cagette posée par terre. Un piège de surveillance au pied du mur signale toute visite.' },
    { q: 'Une souris prise vivante peut-elle être lâchée à l’orée du bois Notre-Dame ?', a: 'Ce n’est pas une bonne idée. L’université de Californie a observé des souris revenues chez elles après avoir été lâchées jusqu’à 800 mètres plus loin, et le bois touche la commune au sud. La capture vivante ne sert à rien tant que les entrées de la maison restent ouvertes.' },
    { q: 'Crottes de souris ou crottes de rat : comment faire la différence ?', a: 'Entre 3 et 6 mm, sombres, groupées le long des murs ou au fond d’un tiroir : ce sont celles d’une souris, qui en dépose 50 à 75 par jour (université du Nebraska). Un rat en laisse de bien plus grosses. Une photo prise à côté d’une pièce de monnaie lève le doute en un instant.' },
    { q: 'Quelles précautions pour nettoyer derrière des souris ?', a: 'Trente minutes d’aération, des gants, puis humectez les salissures d’eau de Javel à raison d’un volume pour neuf volumes d’eau, attendez 5 minutes, puis ramassez avec du papier absorbant jeté dans un sac fermé. Les centres américains de contrôle des maladies proscrivent balai et aspirateur à sec ([leptospirose : les précautions](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Pourquoi entend-on les souris surtout le soir ?', a: 'Parce que leur activité culmine au crépuscule et avant l’aube ; l’université du Nebraska compte jusqu’à 40 sorties par jour pour un même individu. Les grattements viennent d’un doublage, d’un plafond ou d’un coffrage. Nous repérons la sortie la plus utilisée pour y placer les pièges.' },
    { q: 'Les appareils à ultrasons font-ils fuir les souris ?', a: 'Leur utilité est très limitée, selon l’université de Californie. Mieux vaut consacrer ce budget au rebouchage des entrées et à un piégeage bien placé : c’est ce qui produit un résultat durable ([notre analyse des ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)).' },
    { q: 'Un câble rongé par une souris est-il dangereux ?', a: 'Il peut l’être : l’université de Californie cite le risque d’incendie quand la gaine des fils est attaquée. Dans un grenier, un garage ou derrière un tableau électrique, nous relevons les câbles abîmés pendant l’inspection et vous conseillons de les faire vérifier par un électricien.' },
    { q: 'Combien de temps dure un traitement contre les souris ?', a: 'Cela dépend de l’ancienneté de l’installation et du nombre d’entrées. Les captures commencent vite au piège, alors que l’appât des boîtiers agit en plusieurs jours (université de Californie). Un contrôle final, et un second passage si besoin, closent l’intervention.' },
    { q: 'Intervenez-vous aussi autour de Noiseau ?', a: 'Oui, dans les trois communes qui la bordent : [Sucy-en-Brie](/souris/sucy-en-brie) (sud et ouest), [Ormesson-sur-Marne](/souris/ormesson-sur-marne) (nord) et [La Queue-en-Brie](/souris/la-queue-en-brie) (est), et partout dans le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Votre garantie couvre quoi, et comment obtenir un devis ?', a: 'Pendant **un an**, les lieux traités restent couverts : une souris réapparaît, nous revenons sur place. Pour le devis, gratuit, appelez le **07 68 07 72 19** ou envoyez quelques photos par WhatsApp. Si vous préférez la discrétion, nous venons avec un véhicule banalisé.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Noiseau (94880) : sept repères avant d’appeler',
      points: [
        '**Prix** : à partir de 120 € TTC pour un appartement, devis gratuit pour une maison ou un local ([tarifs](/tarifs/deratisation)).',
        '**Une fente de 6 mm** laisse entrer une souris : nous rebouchons chaque brèche après les captures.',
        '**Le nid est proche** : à moins de 9 mètres, en général, de l’endroit où vous apercevez l’animal.',
        '**Garages, celliers, abris de jardin** : les pièces que nous contrôlons en premier dans un pavillon du plateau.',
        '**Lisière et haies** : bois Notre-Dame et champs alimentent les visites, l’étanchéité de la maison fait la différence.',
        '**Plusieurs outils** : pièges, plaques, boîtiers sous clé, ou multicapture sans raticide.',
        '**Une équipe Certibiocide** disponible 7j/7, soirs et week-ends, avec attestation et garantie d’un an.',
      ],
    },
    barometre: 'Biologie de la souris : universités de Californie et du Nebraska, Santé publique France, Wikipédia. Données de la commune : Insee et article Wikipédia de Noiseau. Méthodes et traitement détaillés : [la souris, notre service](/services/souris).',
    interventionNote: 'Un cas réel raconté étape par étape : [un chantier à Paris 11e, plaque engluée à l’appui](/blog/souris-plaque-engluee-paris-11). Pour installer vous-même un piège de surveillance : [les bons emplacements](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Souris à Noiseau : nos outils de capture et de prévention',
      intro: 'Grenier de maison de brique, garage de pavillon, abri de jardin en lisière : chaque lieu appelle un dispositif différent. Voici les outils de notre élimination des souris sur le plateau.',
      items: [
        { t: 'Pièges mécaniques et pièges connectés', x: 'Installés par paires sur les trajets de la souris, espacés de 3 mètres maximum. Le modèle connecté envoie une alerte à chaque prise, pratique pour un sous-sol ou une remise où l’on descend peu.' },
        { t: 'Plaques engluées', x: 'Couchées contre la base des murs, là où l’animal longe la paroi, et relevées à chaque visite. Elles ne vont que là où ni enfant ni animal domestique ne peut les atteindre.' },
        { t: 'Boîtiers d’appâtage sous clé', x: 'Le produit biocide, réservé aux professionnels, reste enfermé dans un boîtier verrouillé posé par un technicien **Certibiocide**. Son effet se fait sentir après quelques jours ; nous plaçons ces boîtiers dans le garage, la cave ou le grenier.' },
        { t: 'Multicapture sans raticide', x: 'Pour une maison avec potager, poulailler ou animaux de compagnie, le [piège Ekomille](/services/deratisation-ecologique) capture les rongeurs sans aucun appât toxique.' },
        { t: 'Rebouchage durable', x: 'Cuivre, inox, grillage à petites mailles ou mortier, selon le support (université du Nebraska) : sans cette étape, une autre souris reprendrait le même chemin.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Noiseau : ce que notre société de dératisation vous apporte',
      items: [
        { t: 'Un tarif annoncé d’emblée', x: 'Appartement à partir de 120 € TTC, maison ou local chiffrés gratuitement : aucune surprise le jour du traitement.' },
        { t: 'Un dératiseur qui enquête', x: 'Le nid, le trajet, la nourriture : nous les identifions avant de poser le moindre dispositif.' },
        { t: 'Des techniciens certifiés', x: 'Chacun détient le Certibiocide, sans lequel personne ne peut utiliser les produits biocides professionnels.' },
        { t: 'Des entrées refermées', x: 'Chaque ouverture repérée est bouchée après les captures, sans quoi la place reste libre pour d’autres souris.' },
        { t: 'Un compte rendu précis', x: 'Pièces traitées, brèches refermées, emplacement des pièges : un document à remettre à votre propriétaire, à votre syndic ou à l’inspecteur d’hygiène.' },
        { t: 'Une équipe proche, même en urgence', x: 'Nous partons de Saint-Maurice, tous les jours de la semaine, en véhicule banalisé si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Noiseau : à faire, à éviter',
      faire: [
        'Transvaser pâtes, riz, graines et nourriture animale dans des **bocaux ou des boîtes métalliques**.',
        'Garder la **poubelle** fermée et ne laisser aucun sac de déchets au garage.',
        'Prendre en photo **crottes et dégâts**, une pièce de monnaie posée à côté pour l’échelle.',
        'Noter les **lieux et les heures** où vous entendez gratter.',
        'Libérer l’accès au **garage**, au cellier, au vide sanitaire et à la trappe des combles.',
      ],
      eviter: [
        'Ramasser les crottes **à sec**, au balai ou à l’aspirateur.',
        'Colmater les trous **avant la visite** : ce sont eux qui montrent au technicien le parcours de l’animal.',
        'Disperser des **granulés achetés en magasin** dans la maison ou l’abri de jardin.',
        'Oublier la **gamelle** de l’animal sur la terrasse jusqu’au matin.',
        'Compter sur un **appareil à ultrasons** ou sur de la paille de fer.',
      ],
      note: 'Une souris vient de traverser votre cuisine ? Nos conseils pour les premières heures : [la cuisine envahie, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Noiseau, trois éléments fixent le prix : la nature du bien (appartement, pavillon avec sous-sol, local professionnel), le nombre de pièces à équiper et les entrées à boucher. Un appartement démarre à 120 € TTC ; pour le reste, nous établissons un devis gratuit.',
    garantie: {
      titre: 'Souris de retour à Noiseau ? Ce que couvre la garantie',
      paras: [
        'Une souris qui revient a trouvé une faille : grille de vide sanitaire cachée derrière une haie, passage de câble sous un meuble fixe, abri de jardin collé à la façade, ou maison voisine jamais traitée.',
        'Pendant **douze mois**, nous revenons constater, chercher le passage et refaire le traitement des lieux prévus au devis, rapport écrit à l’appui si l’origine est chez un voisin.',
      ],
    },
    pros: {
      titre: 'Exploitations, écoles et commerces de Noiseau : un suivi contre les souris',
      intro: 'Grain souillé, gaines rongées, inspection sanitaire ratée : pour un professionnel, la souris a un coût. La fréquence des visites suit votre activité.',
      items: [
        { t: 'Exploitations et lieux de stockage', x: 'Hangars, réserves de grain ou de fourrage : postes numérotés, relevés à chaque visite, rebouchage des accès.' },
        { t: 'Écoles et équipements communaux', x: 'Interventions hors des heures d’accueil, dispositifs fixés et verrouillés, plan remis au gestionnaire.' },
        { t: 'Commerces alimentaires et restauration', x: 'Cahier de suivi, certificat et visites en dehors du service, comme l’attend le règlement européen sur l’hygiène des denrées.' },
        { t: 'Bailleurs et gestionnaires de biens', x: 'Maisons louées traitées entre deux locataires ou à la demande, avec un compte rendu pour le dossier.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder sa maison de Noiseau fermée aux souris',
      items: [
        { t: 'Les ouvertures', x: 'Faites le tour de la maison deux fois par an : seuils, grilles, passages de tuyaux, joints au pied des murs. Dès qu’une brèche atteint 6 mm, bouchez-la.' },
        { t: 'Le jardin', x: 'Bûches sur support et à distance du mur, feuilles mortes ramassées contre la façade, composteur fermé et éloigné de la maison.' },
        { t: 'Les réserves', x: 'Graines pour oiseaux, croquettes, semences et récoltes dans des bacs hermétiques, jamais à même le sol.' },
        { t: 'L’abri de jardin et le garage', x: 'Des étagères plutôt que des cartons au sol, une porte bien ajustée, un grillage fin sur les aérations.' },
        { t: 'La vigilance', x: 'Un piège de surveillance au garage ou au cellier vous alerte dès la première visite d’une souris.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Noiseau (94880) : un exterminateur joignable toute la semaine',
      paras: [
        'Certaines situations n’attendent pas : une souris près du lit d’un nourrisson, une odeur de plastique brûlé près d’un câble rongé, des crottes trouvées dans la réserve d’une cantine juste avant un contrôle. Ces **urgences** sont traitées en priorité, week-end et soirées inclus.',
        'Téléphonez au **07 68 07 72 19** ou écrivez-nous sur WhatsApp, et nous convenons ensemble d’un horaire et d’un prix. Notre technicien quitte Saint-Maurice avec tout le nécessaire (pièges, boîtiers verrouillés, matériaux de calfeutrage) pour lancer l’élimination dès sa première visite.',
      ],
    },
    mairieNote: 'À Noiseau, si les souris viennent d’une parcelle laissée à l’abandon ou d’un logement voisin insalubre et que le propriétaire ne réagit pas, vous pouvez alerter la mairie, chargée de faire respecter les règles d’hygiène et de salubrité.',
  },
}
export default fiche
