import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Mandres-les-Roses (refonte du 22/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94047 : 4 922 habitants,
// 3,37 km², 1 463 hab/km²) et dossier maquettes/outils/derat-blocs/dossiers/mandres-les-roses.txt : Insee, recensement 2023
// (1 936 logements, 76,7 % de maisons, 9,6 % des résidences principales d’avant 1919, 72,6 % de propriétaires occupants, 10,9 % de
// logements sociaux), article Wikipédia de la commune (plateau de Brie, deux tiers rural, 90 m au village, 39 m à l’Yerres, 97 m vers
// Santeny, sens de « mandre », cours et colons, ferme des Tours Grises vers 1145, pigeons de 1789, roses, serres des années 1930,
// fioul de 1974, Rosebrie et Roseval, école, ancienne mairie-école, limitrophes), articles « Gare de Mandres » et « Voie verte la
// Végétale » (1876, 1953, train des roses, 3 km). Ruelle des Ânes et chemin des Roses : descriptions des photos Commons.
// Écartés : personnalités, seigneurs et propriétaires successifs de la ferme, société immobilière de 1962, menhirs, numéros de bus,
// nom du collège (nom de personne), élections, « basés à 14,6 km » (ancienne page), activité actuelle des serres (non chiffrée),
// adresse des sentes (non précisée). Servon, Boussy-Saint-Antoine, Épinay-sous-Sénart, Brunoy : limitrophes sans page souris.
// Photos : ancienne mairie-école inédite dans les familles refondues ; Grand’cour, colombier, chemin des Roses et ruelle des Ânes
// servent aussi sur la page puces (écrite en parallèle le 22/12), avec une autre légende.
const GEO = geo('94047', 'Mandres-les-Roses')
const WIKI_VILLE = wiki('Mandres-les-Roses', 'plateau de Brie, relief, cours, ferme des Tours Grises, roses et serres, Rosebrie et Roseval, écoles, communes limitrophes')
const WIKI_GARE = wiki('Gare de Mandres', 'ouverte en 1876, fermée en 1953, train des roses, voie verte')
const INSEE: Source = { label: 'Insee, dossier complet de Mandres-les-Roses (94047) : logements, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94047' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Cours pavées aux murs mitoyens, granges de la ferme de Monsieur, serres, champs de céréales et jardins fleuris : Mandres-les-Roses réunit tout ce qu’une souris aime, du grain et des cachettes. Nous pistons la petite rongeuse d’un bâtiment à l’autre, nous la piégeons, puis nous murons ses accès.',
  societe: {
    titre: 'Société de dératisation à Mandres-les-Roses (94520) : au pays des cours et des serres, la souris a ses habitudes',
    paras: [
      'Mandres-les-Roses, ce sont **4 922 habitants** sur **3,37 km²** (Insee), au sud-est du Val-de-Marne, et un territoire que Wikipédia dit encore **rural aux deux tiers**. Le village se tient à 90 mètres d’altitude ; la campagne descend vers l’**Yerres**, à 39 mètres, et remonte vers Santeny. Entre la dernière maison et le premier sillon, il n’y a guère de frontière. La souris grise l’a compris depuis longtemps : elle vit du champ, dort dans la grange et finit derrière la cuisinière.',
      'Son passeport tient en un chiffre : **6 mm** d’ouverture, selon l’université de Californie, et la voilà à l’intérieur. Autre trait utile, elle vit dans un mouchoir de poche, à moins de **9 mètres** de son nid en temps ordinaire. Pour une **société de dératisation**, c’est une bonne nouvelle : le foyer se trouve près des dégâts. Encore faut-il regarder des deux côtés du mur, car dans une cour mandrionne, ce mur appartient à deux familles.',
      'Notre base est à **Saint-Maurice**, nos techniciens sont **Certibiocide** et nous nous déplaçons sept jours sur sept. Des galeries larges sous le poulailler annoncent un autre animal, le rat : voyez [dératisation à Mandres-les-Roses](/deratisation/mandres-les-roses). Un chien qui se mord les flancs après la promenade relève de la page [puces à Mandres-les-Roses](/puces/mandres-les-roses), et des insectes plats sous l’évier de [cafards à Mandres-les-Roses](/cafards/mandres-les-roses).',
    ],
  },
  chiffres: [
    { valeur: '76,7 %', texte: 'des 1 936 logements mandrions sont des maisons (Insee, 2023) : trois fois sur quatre, la chasse à la souris passe par une cave, un garage, un grenier ou une cabane au fond du jardin.', source: INSEE },
    { valeur: '9,6 %', texte: 'des résidences principales existaient avant 1919 (Insee, 2023) : pierre, bois et enduits anciens y laissent des jours qu’aucun plan ne mentionne.', source: INSEE },
    { valeur: '3 m', texte: 'd’écart au plus entre deux points de piégeage, recommande l’université de Californie : une grange réclame donc bien davantage de pièges qu’une cuisine.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'en un saut (université du Nebraska) : un sac posé sur une simple palette reste à la portée d’une souris.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Mandres-les-Roses : cours, ferme, école, serres et sentes, le parcours d’une petite rongeuse',
    intro: 'Le mot « mandre » désignait une étable, une bergerie ou une cabane de berger, rappelle Wikipédia. Le nom de la commune parle donc déjà d’abris et de bêtes. Suivons la souris à travers cinq décors mandrions, du plus ancien au plus récent.',
    zones: [
      {
        nom: 'La Grand’cour et les cours du vieux village',
        texte: 'Au Moyen Âge, les colons venus cultiver ces terres humides s’installent dans des **cours** : des travées de maisons, serrées autour d’un espace commun et bordées de jardins (Wikipédia). Le plan a survécu. Une cour, pour la souris, n’est pas une suite de propriétés mais un seul grand logis : murs mitoyens, greniers qui se touchent, regards partagés. Nous conseillons d’y mener un traitement commun, porte après porte, pour que l’animal ne trouve pas refuge chez le voisin.',
        photo: photoVille('mandres-les-roses', 'derat-grand-cour.jpg', 'Allée de la Grand’cour avec regards au sol et vieux mur de pierre à Mandres-les-Roses', 'La **Grand’cour** : façades accolées, regards au sol, vieux mur de pierre. Une souris y change de maison sans jamais traverser la rue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grand_Cour_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La ferme de Monsieur, son colombier et ses granges',
        texte: 'Élevée vers 1145, la **ferme des Tours Grises**, dite de Monsieur, est inscrite aux monuments historiques. En 1789, les villageois demandaient que les pigeons soient enfermés pendant les récoltes (Wikipédia) : le grain attisait déjà les convoitises. Les souris n’ont jamais eu besoin d’ailes pour en profiter. Dans un vaste bâtiment agricole, elles logent en hauteur, dans la charpente ou les doublages, et descendent se servir. Notre traitement équipe donc le sol et les points hauts.',
        photo: photoVille('mandres-les-roses', 'colombier-ferme.jpg', 'Tour ronde du colombier, toit conique de tuiles et lucarne, ferme de Monsieur, Mandres-les-Roses', 'Le **colombier de la ferme de Monsieur** : dans les anciens bâtiments agricoles, nous contrôlons aussi bien la charpente que le pied des portes.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Colombier_de_la_ferme_de_Monsieur_%C3%A0_Mandres-les-Roses.JPG'),
      },
      {
        nom: 'L’ancienne mairie-école et la rue du Maréchal-Leclerc',
        texte: 'La **rue du Maréchal-Leclerc** était la grande rue du village ; un boucher y est installé dès la fin du XVe siècle, rejoint plus tard par d’autres étals (Wikipédia). L’**ancienne mairie-école**, belle façade de pierre à campanile, abrite aujourd’hui la médiathèque. Dans ce centre, un perron creux, un soupirail ou une réserve de boutique suffisent à loger une souris. Papier et cartons d’archives lui servent même de literie. Nous traitons ces lieux aux heures de fermeture, sans rien laisser d’accessible au public.',
        photo: photoVille('mandres-les-roses', 'ancienne-mairie-ecole.jpg', 'Ancienne mairie-école de Mandres-les-Roses devenue médiathèque, façade de pierre et campanile', 'L’**ancienne mairie-école**, devenue médiathèque : façade de pierre, perron, dessous d’escalier, trois endroits où chercher un joint ouvert.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_Mairie_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le chemin des Roses, Rosebrie, Roseval et les serres',
        texte: 'La rose de plein champ arrive dans les années 1860, les premières **serres chauffées** dans les années 1930, puis le choc du fioul de 1974 frappe les rosiéristes. Deux lotissements à vocation horticole, **Rosebrie** et **Roseval**, naissent sur d’anciennes terres de culture (Wikipédia). Une serre, c’est de la tiédeur, des bulbes et des semis : un palace pour rongeurs. Le traitement y commence par le rangement des graines et par le bas des parois, là où la terre s’affaisse.',
        photo: photoVille('mandres-les-roses', 'chemin-des-roses.jpg', 'Le chemin des Roses à Mandres-les-Roses, bordé de haies', 'Le **chemin des Roses**, entre broussailles et clôture de béton : au pied des plaques, le moindre affaissement ouvre un passage vers les jardins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Roses_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Ruelle des Ânes, sentes et voie verte',
        texte: 'Mandres se parcourt aussi à pied, par des passages serrés comme la **ruelle des Ânes**, entre un muret à grilles et une haie. Plus loin, l’ancienne voie ferrée est devenue la **Végétale**, une voie verte qui traverse un milieu boisé sur 3 km jusqu’à la vieille gare (Wikipédia). La souris apprécie ces lignes continues, où elle reste couverte d’un bout à l’autre. Les pavillons riverains gagnent à dégager le pied de leur haie et à grillager les aérations tournées vers la sente.',
        photo: photoVille('mandres-les-roses', 'ruelle-des-anes.jpg', 'Ruelle des Ânes à Mandres-les-Roses, sente entre un muret à grilles et une haute haie', 'La **ruelle des Ânes** : muret d’un côté, feuillage dense de l’autre, une autoroute miniature pour les souris du quartier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruelle_%C3%82nes_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Mandres-les-Roses : reconnaître la bête, ses crottes, son garde-manger et ses portes',
    intro: 'À la campagne, un petit rongeur n’est pas toujours une souris domestique : le mulot aussi entre dans les maisons à l’automne. L’examen des traces permet de trancher et d’adapter le traitement. Prenez-les en photo, envoyez-les sur WhatsApp, puis comparez avec ces quatre images.',
    items: [
      {
        nom: 'La souris domestique, grise et menue',
        texte: 'Son signalement selon l’université de Californie : **13 à 18 cm** au total, dont **7,5 à 10 cm** pour la queue. Wikipédia ajoute un poids de **11 à 30 g**. Elle vit près de nous, dans nos murs et nos réserves, tandis que le rat, bien plus lourd, creuse sous les dalles. Une hésitation ? [Le match rat contre souris en quelques critères](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** surprise au sol : dans une grange mandrionne, elle file vers le mur le plus proche et le suit jusqu’à son trou.' },
      },
      {
        nom: 'Les crottes, carnet de route de l’animal',
        texte: 'Chaque journée en ajoute **50 à 75**, longues de **3 à 6 mm** (université du Nebraska). Bien moins visibles sur la terre battue d’une remise que sur un carrelage, elles se cherchent sur les rebords, les sablières et le dessus des bidons. Prudence en les manipulant : **leptospirose** (Santé publique France), **salmonellose** et **chorioméningite lymphocytaire** (université de Californie) figurent parmi les maladies associées aux souris. À lire : [identifier une crotte de rongeur](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** et deux pièces pour l’échelle : refaites la même photo sur le rebord de votre serre ou de votre cellier.' },
      },
      {
        nom: 'Les réserves pillées, du sac de blé au tiroir',
        texte: 'Un sac de grain des poules percé en bas, des bulbes grignotés, une boîte de thé ouverte par l’angle : la souris goûte à tout, par petites bouchées. Une **odeur musquée** signale une présence installée. Le nid, lui, est tissé de ce qu’elle a sous la patte : ficelle, papier, voile d’hivernage, isolant. Si la cuisine est touchée, voici [les réflexes des premières heures](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes derrière les provisions** : dans une maison de cour, la visiteuse vient parfois du cellier mitoyen, de l’autre côté de la cloison.' },
      },
      {
        nom: 'Les passages, du seuil de grange au tuyau d’évier',
        texte: 'Vieux seuil de pierre creusé par les roues, planche fendue, évent de cave, gaine qui traverse une façade : au-delà de **6 mm**, tout compte. L’université du Nebraska recommande **mortier**, **grillage à mailles de 6 mm**, **fibre d’inox** ou **treillis de cuivre**. Sur une porte de grange, nous préférons doubler le bas des vantaux plutôt que d’empiler des pierres. D’autres exemples : [comment une souris s’introduit chez vous](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris logée entre un mur et une pierre** : dans les cours anciennes, ces niches se découvrent en déplaçant un pot ou une auge.' },
      },
    ],
  },
  local: {
    titre: 'Mandres-les-Roses et ses souris : une affaire de grain, de tiédeur et de voisinage',
    paras: [
      'Le relief raconte une partie de l’histoire. Du plateau, à près de 97 mètres vers Santeny, on descend jusqu’à l’Yerres, à 39 mètres (Wikipédia). En haut, les cultures ; en bas, le coteau et la rivière. Les souris se tiennent surtout du côté des réserves et des toits, les rats du côté de l’eau. Savoir où se trouve votre maison sur cette pente aide à deviner quel rongeur s’invite, et donc quel traitement prévoir.',
      'Le long du chemin d’Yerres-à-Brie, un champ de céréales fait face à des serres. L’été, le premier nourrit les rongeurs ; dès les premières gelées, les secondes leur offrent un toit. La maison arrive en troisième position, mais elle a un avantage : elle est chauffée tout l’hiver. Dehors, une souris atteint rarement son premier anniversaire ; au sec, elle peut fêter le deuxième, voire le troisième (Wikipédia). Le choix est vite fait.',
      'Il y a aussi la mémoire du **train des roses**. De 1897 à la fermeture de la gare, en 1953, les fleurs partaient le soir vers les Halles de Paris (Wikipédia). Au bout des jardins d’aujourd’hui, la remise abrite plutôt des vélos, des pots, des sacs de terreau. Un local que l’on n’ouvre qu’au printemps laisse cinq mois de paix à un couple de souris, de quoi élever plusieurs portées de 5 ou 6 petits.',
      'Dernier facteur, le voisinage. Dans une cour, une cloison sépare parfois deux greniers sans les isoler. L’un traite, l’autre pas : la souris déménage, puis revient. Nous proposons aux habitants d’une même cour de choisir une date unique. Chacun garde son devis, mais les pièges sont posés partout le même jour et le rebouchage se fait d’un seul tenant.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Mandres-les-Roses (94520) : la marche à suivre, de la grange à la cuisine',
    etapes: [
      { t: 'Le premier contact', x: 'Un message WhatsApp avec une image, ou un appel au **07 68 07 72 19**. Nous vous posons quelques questions : y a-t-il une cave, une cour partagée, des animaux ? Le prix suit : **dès 120 € TTC** en appartement, devis gratuit pour une maison, une ferme ou une serre ([consulter les tarifs](/tarifs/deratisation)).' },
      { t: 'La piste', x: 'Le technicien part de l’endroit le plus sale et remonte vers le plus calme, car le nid se cache là où personne ne passe. Greniers, celliers, appentis, dessous d’escalier : tout est éclairé. Les ouvertures suspectes sont repérées à la craie ou en photo.' },
      { t: 'Le piégeage', x: 'Dispositif posé contre les murs : pièges mécaniques ou connectés **par couples**, plaques engluées aux endroits secs, **postes d’appâtage** à serrure avec un biocide professionnel si l’étendue l’exige. Des poules, un âne, un chat ? Le [piège Ekomille sans raticide](/services/deratisation-ecologique) prend alors le relais.' },
      { t: 'La fermeture', x: 'Une fois le calme revenu, chaque passage est repris au mortier, au grillage ou à l’inox. Nous vérifions le résultat du traitement et programmons un second passage si besoin. Attestation remise, **garantie d’un an** sur les pièces et dépendances du devis.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Mandres-les-Roses (94520) : cinq cas types de village',
    cas: [
      { t: 'Trois maisons, une cour, une seule colonie', x: 'La première entend gratter, la deuxième trouve des crottes, la troisième n’a rien remarqué. C’est pourtant chez elle, dans un grenier fermé, que le nid peut se trouver. Un traitement simultané et un plan commun des passages évitent de courir après la souris d’une porte à l’autre.' },
      { t: 'La grange convertie en atelier', x: 'Laine de verre apparente, établi, stock de graines : tout y est. Nous protégeons d’abord les réserves, posons des pièges sur les pannes et au pied des murs, puis doublons le bas des portes. De gros trous dans la terre désignent plutôt un rat : direction [la page dératisation de la commune](/deratisation/mandres-les-roses).' },
      { t: 'La serre d’un professionnel ou d’un amateur', x: 'Semis coupés au ras du terreau, étiquettes déchiquetées : la souris travaille la nuit. Pas de produit entre les cultures ; des pièges sous caisson le long des parois, un sol dégagé, des semences en bidon. Le câble de chauffage est inspecté aussi, car une gaine rongée peut mettre le feu, prévient l’université de Californie.' },
      { t: 'Le pavillon de lotissement', x: 'Chaudière dans le garage, cuisine de l’autre côté de la porte : le trajet est court. Nous fermons autour des tuyaux, ajustons le traitement aux deux pièces et contrôlons les coffres de volets. Un pavillon simple se règle en général plus vite qu’une vieille maison à recoins.' },
      { t: 'La boutique ou la cantine', x: 'Dès qu’il y a denrées alimentaires, il y a obligation de maîtriser les nuisibles, au titre du règlement (CE) 852/2004. Nous dressons un plan des postes, datons chaque relevé et passons quand le rideau est baissé. Le classeur reste sur place, prêt pour l’inspecteur.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Mandres-les-Roses : à qui de payer dans une maison, une cour ou un logement loué ?',
    paras: [
      'Maison dont vous êtes propriétaire : la question est vite réglée, et c’est le cas de **72,6 %** des résidences principales de la commune (Insee, 2023). Dans une cour, chacun paie chez soi, mais rien n’interdit de partager les frais pour le mur, le regard ou l’appentis commun. Nous pouvons établir des devis séparés pour une intervention le même jour.',
      'Logement loué, privé ou social (**10,9 %** des résidences principales relèvent du parc social) : la loi du 6 juillet 1989, dans son article 6, met à la charge du bailleur la remise d’un logement sans espèces nuisibles ni parasites. Un logement avec des souris ne répond pas non plus aux critères de décence publiés par service-public.fr. Une lettre, trois photos, une date : voilà le dossier à constituer.',
      'S’il existe un syndic, il commande la dératisation des locaux communs, et ces frais comptent parmi les charges que l’on peut récupérer sur les locataires (service-public.fr). Les cas particuliers, animaux du voisin ou encombrement compris, sont examinés dans [cet article sur le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte le traitement d’une maison de cour à Mandres-les-Roses ?', a: 'Cela dépend du nombre de niveaux, des dépendances et des murs partagés : le devis est gratuit et se prépare sur photos. À titre de repère, un appartement est traité **dès 120 € TTC**. Si plusieurs voisins s’organisent ensemble, chacun reçoit son propre chiffrage ([les tarifs en détail](/tarifs/deratisation)).' },
    { q: 'Nous partageons une cour avec quatre familles : comment organiser le traitement ?', a: 'Désignez un interlocuteur, listez les greniers et caves accessibles, puis appelez-nous. Nous visitons l’ensemble, situons le foyer et proposons une date commune. Même une maison sans indice peut recevoir un piège témoin.' },
    { q: 'Ma maison jouxte un champ de céréales : quand faut-il se méfier ?', a: 'Dès la fin de la moisson, puis à la première gelée. Avant ces deux dates, fermez les évents avec un grillage fin, ajustez la porte du garage et rentrez les sacs entamés dans des bidons.' },
    { q: 'Des souris dans ma serre : peut-on traiter sans toucher aux cultures ?', a: 'Oui. Aucun appât n’est posé près des plants : nous plaçons des pièges sous caisson au bord des parois, ou un [Ekomille](/services/deratisation-ecologique) à l’entrée. Rangez semis et bulbes en hauteur, sur une table à pieds métalliques, plutôt qu’à ras de terre.' },
    { q: 'J’ai des poules : est-ce leur grain qui attire les souris ?', a: 'C’est l’explication la plus simple. Distribuez la ration du jour, retirez la mangeoire le soir et stockez le reste dans une poubelle métallique. Tant que le grain traîne, le meilleur piège du monde perd la comparaison.' },
    { q: 'Souris ou mulot : la différence change-t-elle quelque chose ?', a: 'Oui, sur l’endroit où agir. La souris domestique s’installe dans la maison et y reste ; le mulot vient des champs, surtout à l’automne. Dans les deux cas, le rebouchage est décisif. Une photo de l’animal ou de ses traces nous permet d’orienter le traitement.' },
    { q: 'Ma maison date d’avant 1919 : par quoi commencer ?', a: 'Par la cave et le grenier, puis par les murs. Une bâtisse de cet âge a connu l’eau courante, l’électricité et le chauffage après sa construction : chaque réseau a percé la pierre. Nous suivons ces tuyaux et ces câbles un à un pour trouver le trou oublié.' },
    { q: 'Urgence un soir de semaine : jusqu’à quelle heure peut-on vous joindre ?', a: 'Nous intervenons en soirée comme le week-end. Appelez, envoyez une image, dites-nous si un enfant dort dans la pièce ou si un fil est à nu. Selon l’urgence, l’exterminateur se met en route depuis Saint-Maurice ou réserve le premier créneau adapté.' },
    { q: 'La Végétale passe derrière mon jardin : les souris l’empruntent-elles ?', a: 'Sans doute, comme n’importe quel talus boisé. Mais une voie verte ne crée pas l’infestation, elle n’en est qu’un couloir. Taillez la végétation qui touche votre clôture, éloignez le composteur et surveillez l’abri avec un piège.' },
    { q: 'La rivière est en bas du coteau : ma maison y est-elle plus exposée ?', a: 'Aux rats, peut-être, qui recherchent l’eau. Pas à la souris, qui peut s’en passer, assure l’université de Californie. Des terriers dans la pente ou des crottes épaisses méritent un coup d’œil à la page [rats à Mandres-les-Roses](/deratisation/mandres-les-roses).' },
    { q: 'Je loue une chambre d’hôtes : comment réagir si un client voit une souris ?', a: 'Changez-le de chambre, gardez la literie et les placards en l’état, puis prévenez-nous. Pose et contrôle se font entre deux séjours. Notre article sur [une location de vacances visitée par une souris](/blog/souris-piege-glu-gite-location) décrit la démarche.' },
    { q: 'Les livres et archives d’un local attirent-ils les souris ?', a: 'Pour le nid, oui : le papier se déchiquette facilement. Remplacez les cartons par des caisses en plastique rigide à couvercle, posez-les sur une étagère et laissez un piège de contrôle au ras du mur.' },
    { q: 'Le chat du voisin suffit-il à tenir les souris à l’écart ?', a: 'Non. Un chat attrape celles qui sortent, pas celles qui nichent dans une cloison ou sous un plancher. Et sa gamelle, si elle reste pleine, les nourrit. Gardez le chat, retirez la gamelle, fermez les trous.' },
    { q: 'Pourquoi entend-on courir au grenier juste avant le lever du jour ?', a: 'C’est l’un des deux moments d’activité forte décrits par l’université du Nebraska, l’autre suivant le coucher du soleil. Notez l’emplacement du bruit : c’est de là que partira notre recherche. Des explications ici : [bruits de souris dans les cloisons](/blog/souris-dans-les-murs-cloisons).' },
    { q: 'Peut-on balayer la remise soi-même après le passage des souris ?', a: 'Oui, mais jamais à sec. Ouvrez une demi-heure, enfilez des gants, mouillez les crottes d’eau de Javel diluée (un volume dans neuf d’eau), patientez cinq minutes, puis essuyez au papier. Ces consignes viennent des centres américains de contrôle des maladies. Sur le risque lui-même : [leptospirose et rongeurs](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Combien de souris se cachent derrière une seule aperçue ?', a: 'Impossible à dire sans visite. Un indice toutefois : une souris laisse 50 à 75 crottes par jour. Si vous en ramassez des poignées chaque matin, elles sont plusieurs. Avec 5 à 10 portées annuelles possibles, mieux vaut ne pas attendre la réponse.' },
    { q: 'Où poser un piège dans une grange sans blesser un animal domestique ?', a: 'Sous une planche inclinée contre le mur, ou dans un caisson percé d’une ouverture trop petite pour un chat. Placez-le sur le trajet, pas au milieu du passage. Nos conseils illustrés : [bien positionner ses pièges](/blog/ou-poser-piege-a-souris).' },
    { q: 'Les plantes odorantes ou les ultrasons protègent-ils un cellier ?', a: 'Ne comptez pas dessus. L’université de Californie juge l’utilité des ultrasons très limitée, et un bouquet de menthe ne bouche aucun trou. Pour en savoir plus : [les appareils anti-rongeurs passés au crible](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Allez-vous aussi dans les villages voisins ?', a: 'Oui. [Santeny](/souris/santeny) au nord-est, [Périgny](/souris/perigny) au sud-est et [Villecresnes](/souris/villecresnes) au nord-ouest touchent Mandres-les-Roses, et nous y travaillons de la même façon. Toutes les autres communes figurent sur la page [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que comprend la garantie, et couvre-t-elle les dépendances ?', a: 'Elle court **un an** et porte sur tout ce qui figure au devis, dépendances comprises si vous les avez fait traiter. Une souris se montre à nouveau ? Le **07 68 07 72 19** suffit pour nous faire revenir. Un véhicule sans inscription est possible, sur demande.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_VILLE, WIKI_GARE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Mandres-les-Roses (94520) : ce qu’il faut savoir en une minute',
      points: [
        '**Le prix** part de 120 € TTC pour un appartement ; maisons, fermes et serres reçoivent un devis gratuit ([voir la page tarifs](/tarifs/deratisation)).',
        '**La taille du trou** : 6 mm. Un crayon qui passe sous la porte, et la souris passe aussi.',
        '**Le nid** se trouve à quelques mètres des dégâts, parfois chez le voisin de cour.',
        '**Le grain** des poules, des oiseaux ou des semis est le premier aimant à retirer.',
        '**Les dépendances** (grange, serre, appentis) sont traitées avec la maison, pas après.',
        '**Le matériel** : pièges, plaques, postes à serrure, ou capture multiple sans raticide.',
        '**La suite** : passages fermés, attestation, garantie d’un an, équipe Certibiocide disponible chaque jour.',
      ],
    },
    barometre: 'Les chiffres sur Mandres-les-Roses sont ceux de l’Insee et de Wikipédia (commune et ancienne gare). Ceux sur la souris viennent d’universités américaines, Californie et Nebraska, et de Santé publique France. En savoir plus sur notre façon de faire : [la page service souris](/services/souris).',
    interventionNote: 'Un appartement parisien n’a rien d’une grange, mais la logique est la même : lisez le récit de [notre intervention à Paris 11e contre des souris](/blog/souris-plaque-engluee-paris-11), photos à l’appui.',
    methodes: {
      titre: 'Souris à Mandres-les-Roses : quel dispositif pour quel bâtiment ?',
      intro: 'Une serre humide abîme une plaque de colle, une grange dilue l’effet d’un piège isolé, une cuisine interdit certains emplacements. Voici comment nous répartissons le matériel.',
      items: [
        { t: 'Cuisine et cellier', x: 'Pièges mécaniques en couple, derrière les plinthes de meubles et l’électroménager, hors de vue et hors de portée.' },
        { t: 'Grenier et comble', x: 'Pièges connectés sur les solives : chaque prise est signalée, inutile de monter à l’échelle tous les deux jours.' },
        { t: 'Cave et remise sèche', x: 'Plaques engluées au bas des murs et coffrets d’appât à serrure, réservés à nos techniciens **Certibiocide**. L’effet de l’appât s’étale sur plusieurs jours.' },
        { t: 'Serre, potager, poulailler', x: 'Capture multiple sans raticide avec l’[Ekomille](/services/deratisation-ecologique), pour garder tout poison loin des plants et des bêtes.' },
        { t: 'Partout, à la fin', x: 'Rebouchage : mortier à la pierre, grillage aux évents, cuivre ou inox autour des tuyaux. Sans lui, aucun traitement ne dure.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Mandres-les-Roses : pourquoi confier l’élimination à notre équipe',
      items: [
        { t: 'Un prix écrit avant le déplacement', x: 'Vous l’avez en main avant de dire oui, dépendances incluses si vous le souhaitez.' },
        { t: 'Un dératiseur qui regarde aussi dehors', x: 'Cour, sente, haie, poulailler : la maison n’est que la fin du trajet.' },
        { t: 'Des solutions pour les animaux', x: 'Matériel fermé ou sans raticide près des poules, des chats et des chiens.' },
        { t: 'Du rebouchage soigné', x: 'Un mur ancien se répare avec un matériau compatible, pas avec un paquet de mousse.' },
        { t: 'Une trace écrite', x: 'L’attestation détaille le traitement réalisé, utile pour un bail, une vente ou un contrôle.' },
        { t: 'Une présence toute la semaine', x: 'Soirées et week-ends compris, avec une urgence toujours examinée en premier.' },
      ],
    },
    attente: {
      titre: 'En attendant notre visite à Mandres-les-Roses : gestes utiles et fausses bonnes idées',
      faire: [
        'Transférer le **grain** et les semences dans des bidons à couvercle.',
        'Ramasser les **fruits tombés** et vider la mangeoire à la tombée du jour.',
        'Demander aux **voisins de cour** s’ils ont remarqué quelque chose.',
        'Mettre une **échelle** à disposition pour le grenier et libérer la trappe.',
        'Conserver un **emballage rongé** dans un sachet : la marque des dents nous renseigne.',
      ],
      eviter: [
        'Secouer ou **balayer** des sacs couverts de crottes.',
        'Répandre du **grain empoisonné** près des poules ou du potager.',
        'Combler un trou avec un **chiffon** : il finira en garniture de nid.',
        'Brûler ou enfumer un **tas de bois** pour faire fuir les rongeurs.',
        'Relâcher une souris **au bout de la sente** en espérant ne plus la revoir.',
      ],
      note: 'Sur ce dernier point, l’université de Californie est claire : une souris déposée à 800 mètres peut encore rentrer. Mieux vaut comprendre [par où elle est entrée](/blog/souris-par-ou-entrent-elles).',
    },
    tarifsIntro: 'À Mandres-les-Roses, trois questions fixent le prix : combien de bâtiments, combien de passages à fermer, cour partagée ou non ? Pour un appartement, le tarif débute à 120 € TTC. Pour le reste, un devis gratuit répond au cas par cas.',
    garantie: {
      titre: 'Souris de retour à Mandres-les-Roses : ce que prévoit notre garantie',
      paras: [
        'Une vieille maison bouge : un enduit se fend après un hiver sec, une planche joue, un évent se descelle. Une nouvelle entrée peut donc apparaître après notre passage, sans que le premier traitement soit en cause.',
        'Voilà pourquoi la garantie dure **un an**. Nous revenons, comparons avec le relevé initial, trouvons la nouveauté et la corrigeons. Si la source est un grenier voisin jamais traité, nous l’écrivons, ce qui facilite la discussion entre propriétaires.',
      ],
    },
    pros: {
      titre: 'Horticulteurs, commerçants, écoles de Mandres-les-Roses : un suivi souris à votre rythme',
      intro: 'Pour un exploitant, une nuit de souris peut ruiner une planche de semis ; pour un commerçant, une étagère entière. Nous ajustons les visites aux saisons et aux horaires.',
      items: [
        { t: 'Serres et exploitations', x: 'Contrôles renforcés de l’automne au printemps, dispositifs sous caisson, réserves de semences protégées.' },
        { t: 'Commerces du village', x: 'Passage à la fermeture, relevé daté, attestation à ranger dans votre dossier d’hygiène.' },
        { t: 'Écoles et collège', x: 'La commune compte trois établissements (Wikipédia) : nous y venons hors présence des élèves, avec du matériel verrouillé.' },
        { t: 'Médiathèques, salles et associations', x: 'Surveillance des locaux d’archives, des estrades et des placards de stockage, avec des pièges discrets.' },
      ],
    },
    prevention: {
      titre: 'Prévention à Mandres-les-Roses : cinq habitudes pour tenir la souris hors des murs',
      items: [
        { t: 'Fermer la grange pour de bon', x: 'Un bas de vantail doublé et un seuil repris valent dix pièges.' },
        { t: 'Compter ses sacs', x: 'Grain, terreau, bulbes, croquettes : chacun dans un contenant dur, étiqueté, posé en hauteur.' },
        { t: 'Ouvrir les remises en hiver', x: 'Une visite par mois dérange les rongeurs et vous fait voir les traces à temps.' },
        { t: 'Dégager les sentes', x: 'Une haie taillée au pied et un mur visible privent la souris de son couvert.' },
        { t: 'Se parler entre voisins', x: 'Une alerte partagée dans la cour, et le traitement commence avant que la colonie ne grossisse.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Mandres-les-Roses (94520) : quand il ne faut pas attendre demain',
      paras: [
        'Un bébé dans la pièce, un tableau électrique aux fils rongés, un repas de groupe à préparer dans une cuisine souillée : voilà de vraies **urgences**. Un grattement au grenier peut attendre le lendemain, une installation électrique abîmée non.',
        'Notre numéro est le **07 68 07 72 19**, WhatsApp fonctionne aussi. L’exterminateur vient de Saint-Maurice avec pièges, coffrets et matériaux de fermeture. Pour se débarrasser des souris sans y revenir tous les hivers, il traite et rebouche dans la même logique.',
      ],
    },
    mairieNote: 'Une friche, un hangar ouvert à tous vents ou un dépôt sauvage nourrit les souris près de chez vous à Mandres-les-Roses ? Parlez-en à la mairie : la salubrité publique entre dans ses missions, et elle peut contacter le propriétaire.',
  },
}
export default fiche
