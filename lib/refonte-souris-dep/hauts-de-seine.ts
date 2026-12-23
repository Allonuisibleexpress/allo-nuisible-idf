// Souris dans les Hauts-de-Seine (92) : page département écrite le 23/12/2026.
// Fil conducteur : une souris reste en général à moins de 9 mètres de son nid (UC IPM). Que contient ce cercle, de Levallois à Marnes-la-Coquette ?
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 36 communes), dossiers hauts-de-seine.txt et la-defense.txt (géographie, dalle).
// Un cercle de 9 mètres de rayon couvre environ 254 m² (calcul). L’Insee mesure des logements, jamais des souris.
// Écartés : temps de trajet, nombre de salariés de La Défense, liens entre carrières, chantiers ou Seine et souris (aucune source).
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('92', 'Hauts-de-Seine')
const COMMUNES = { label: 'Insee, dossiers complets des 36 communes des Hauts-de-Seine : logements, ménages (RP 2023) et hôtels au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 36 communes des Hauts-de-Seine', url: 'https://geo.api.gouv.fr/departements/92/communes?fields=nom,code,population' }
const WIKI_92 = wiki('Hauts-de-Seine', 'relief, boucles de la Seine, communes riveraines, départements limitrophes')
const WIKI_GEN = wiki('Gennevilliers', 'port de Gennevilliers')
const WIKI_DEFENSE = wiki('La Défense', 'communes, dalle piétonne, surface de bureaux')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Neuf mètres : c’est à peu près tout ce qu’une souris s’éloigne de son nid. À Levallois-Perret, ce petit cercle traverse des cloisons et des planchers. À Marnes-la-Coquette, il peut tenir dans une maison et son garage. Pour chacune des 36 communes des Hauts-de-Seine, voyons ce qu’il contient, car c’est là que se joue le traitement.',
  societe: {
    titre: 'Société de dératisation dans les Hauts-de-Seine (92) : chercher la souris dans un rayon de neuf mètres',
    paras: [
      'L’université de Californie donne un repère précieux : la souris domestique vit en général à **moins de 9 mètres** de son nid. Tracez ce cercle autour d’une crotte trouvée sous l’évier. Il couvre environ 250 m², bien plus qu’un deux-pièces. Dans un département où **88,1 %** des logements sont des appartements (Insee, 2023), le nid peut donc se trouver chez vous, sous vos pieds ou derrière un mur qui ne vous appartient pas.',
      'Notre **société de dératisation** part de ce cercle pour organiser la visite. Nous dessinons ce qu’il touche : pièces, gaine, palier, cave, commerce, jardin. Puis nous réduisons la zone, indice après indice, avant de décider d’un traitement. Les techniciens sont titulaires du **Certibiocide**, viennent de Saint-Maurice (94) et travaillent sept jours sur sept, soirées et week-ends compris, pour les **1 654 712 habitants** du 92.',
      'Un corps plus lourd, des trous dans la terre, des crottes d’un centimètre ou plus : ce n’est plus le même animal ni le même rayon d’action. Passez alors à la page [dératisation dans les Hauts-de-Seine](/deratisation/hauts-de-seine), qui traite des rats. Pour des insectes, voyez les [cafards](/cafards/hauts-de-seine), les [punaises de lit](/punaises-de-lit/hauts-de-seine) ou [tous nos services dans le 92](/zones/hauts-de-seine).',
    ],
  },
  chiffres: [
    { valeur: '97,9 % / 41,4 %', texte: 'la part d’appartements à Levallois-Perret, puis à Marnes-la-Coquette. Ce sont les deux extrêmes du département, et deux façons opposées de chercher un nid de souris.', source: COMMUNES },
    { valeur: '57 829', texte: 'logements vacants dans les Hauts-de-Seine. Derrière une porte que personne n’ouvre, des crottes peuvent passer inaperçues : nous demandons donc toujours s’il y en a un dans l’immeuble.', source: INSEE },
    { valeur: '36,8 %', texte: 'des résidences principales du 92 n’ont qu’une ou deux pièces. Dans si peu d’espace, le cercle de neuf mètres sort forcément du logement.', source: INSEE },
    { valeur: '9 m', texte: 'environ, la distance que la souris domestique dépasse rarement autour de son nid, d’après l’université de Californie. C’est le fil de toute cette page.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris dans les Hauts-de-Seine : ce que contient le cercle de neuf mètres dans vos 36 communes',
    intro: 'Nous n’avons pas découpé le département du nord au sud, mais selon ce qui entoure un nid possible : d’autres logements, des bureaux, une vieille cave, un talus, un garage. Deux villes éloignées peuvent ainsi se ressembler. Repérez la vôtre, elle vous dira par où commencer.',
    zones: [
      {
        nom: 'Presque uniquement des appartements : Levallois-Perret, Clichy, Boulogne-Billancourt, Montrouge, Puteaux, Courbevoie, Neuilly-sur-Seine',
        texte: 'Sept communes dépassent **95 % d’appartements**, et ce sont les seules du 92. À Clichy, 52,4 % des résidences principales ont une ou deux pièces ; à Neuilly, 22,8 % en ont cinq ou plus. Dans un studio, le nid peut se cacher de l’autre côté d’une cloison ; dans un grand appartement, il peut tenir dans la seule cuisine. Le technicien regarde donc d’abord les percements : arrivée d’eau, chauffage, coffrage de gaine, seuil de service. Pour les rats de [Boulogne-Billancourt](/deratisation/boulogne-billancourt) ou de [Levallois-Perret](/deratisation/levallois-perret), une page à part existe.',
        photo: photoVille('boulogne-billancourt', 'allee-des-blanchisseuses.jpg', 'Cour avec escalier hélicoïdal métallique et résidence à balcons, allée des Blanchisseuses à Boulogne-Billancourt', 'L’**allée des Blanchisseuses** à Boulogne-Billancourt : autour d’une cour d’immeuble, neuf mètres peuvent réunir plusieurs foyers.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Blanchisseuses_-_Boulogne-Billancourt_(FR92)_-_2023-09-01_-_1.jpg'),
      },
      {
        nom: 'Le bureau et le logement dans la même ville : Nanterre et Issy-les-Moulineaux',
        texte: 'Nanterre porte une partie de La Défense, que se partagent aussi Puteaux, Courbevoie et La Garenne-Colombes. Elle compte **13 hôtels et 1 436 chambres** ; Issy, **14 hôtels et 1 285 chambres**. Sur un plateau de travail, le cercle passe par le faux plancher, la tisanerie et le local d’imprimantes. Ici, un tiroir à biscuits vaut une réserve. Côté habitat, les deux villes diffèrent : 44,9 % des ménages nanterriens louent un HLM, contre 22,0 % à Issy. Le responsable à prévenir n’est donc pas le même. Les tours ont leur page : [rongeurs à La Défense](/deratisation/la-defense).',
        photo: photoVille('issy-les-moulineaux', 'fort-talus-plante.jpg', 'Immeubles blancs à caissons dorés, talus planté, ganivelles et chemin de l’écoquartier du Fort à Issy-les-Moulineaux', 'L’**écoquartier du Fort**, à Issy : une construction récente se vérifie comme une autre, au pied des façades et autour des réseaux.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Fort_d%27Issy-les-Moulineaux_(35115268275).jpg'),
      },
      {
        nom: 'Les murs de l’entre-deux-guerres : Bois-Colombes, La Garenne-Colombes, Colombes, Asnières-sur-Seine et Malakoff',
        texte: 'Quatre voisines du nord et une ville du sud partagent la même époque. De 1919 à 1945 ont été achevées **25,4 %** des résidences principales de Bois-Colombes, 21,4 % à La Garenne, 21,1 % à Colombes, 20,4 % à Malakoff et 18,6 % à Asnières. Un bâtiment de cet âge a connu plusieurs plomberies et plusieurs chauffages. Chaque remplacement peut avoir laissé un trou derrière lui, sous un parquet ou au fond d’une cave. Avant de poser un piège, nous cherchons les conduits abandonnés : ils raccourcissent le chemin entre deux étages.',
        photo: photoVille('la-garenne-colombes', 'allee-du-puits-fleuri.jpg', 'Placette pavée de brique en chevrons avec un grand bac octogonal fleuri, réverbères verts et façades d’immeubles, allée du Puits-Fleuri à La Garenne-Colombes', 'L’**allée du Puits-Fleuri** à La Garenne-Colombes : derrière une placette soignée, ce sont les anciens passages de tuyaux que nous cherchons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Puits_Fleuri_-_La_Garenne-Colombes_(FR92)_-_2024-04-01_-_1.jpg'),
      },
      {
        nom: 'Un gestionnaire pour tout l’escalier : Villeneuve-la-Garenne, Gennevilliers et Bagneux',
        texte: 'Dans ces trois villes, plus d’un ménage sur deux loue un HLM : **55,8 %** à Villeneuve-la-Garenne, 52,4 % à Gennevilliers, 51,9 % à Bagneux. Le cercle franchit plusieurs portes, mais une seule adresse peut les faire ouvrir : celle du bailleur. À Villeneuve, 58,6 % des ménages sont là depuis dix ans ou plus, une mémoire utile pour savoir quand les grattements ont commencé. Gennevilliers accueille en outre le premier port d’Île-de-France (Wikipédia) : dans un entrepôt, on surveille d’abord les quais de livraison et les palettes.',
        photo: photoVille('gennevilliers', 'avenue-chandon.jpg', 'L’avenue Chandon, ses maisons et immeubles à Gennevilliers', 'L’**avenue Chandon** à Gennevilliers : maisons et immeubles se font face, avec des interlocuteurs différents pour décider du traitement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Chandon_-_Gennevilliers_(FR92)_-_2024-04-06_-_1.jpg'),
      },
      {
        nom: 'Le cercle dans la pente : Suresnes, Saint-Cloud, Sèvres, Meudon, Chaville et Ville-d’Avray',
        texte: 'Une falaise s’étend de Sèvres à Asnières, avec le mont Valérien pour point visible (Wikipédia). Quand le terrain monte, un même étage peut être une cave côté rue et un rez-de-jardin côté cour. Le trou d’entrée se trouve alors là où l’on ne va jamais, derrière un mur de soutènement ou sous un escalier extérieur. Les bâtiments sont pourtant plus récents qu’on ne l’imagine : à Meudon, **49,4 %** des résidences principales sont de 1946 à 1970 ; à Ville-d’Avray, 49,9 %. Il faut donc examiner autant les gaines d’immeuble que les vieux moellons.',
        photo: photoVille('saint-cloud', 'belvedere-maison-bourgeoise.jpg', 'Une tour belvédère au toit d’ardoise retroussé et frise rouge sur une maison de Saint-Cloud, au-dessus d’arbres sans feuilles', 'Un **belvédère à Saint-Cloud** : dans une maison haute, on inspecte la base et les combles avant de conclure.', 'Jfda', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Belv%C3%A9d%C3%A8re_sur_une_maison_bourgeoise.jpg'),
      },
      {
        nom: 'Gaines techniques et parkings : Vanves, Châtillon, Le Plessis-Robinson et Châtenay-Malabry',
        texte: 'Ces quatre villes du sud ont bâti tard une part notable de leur parc. **36,9 %** des résidences principales de Vanves datent de 1971 à 1990, 28,2 % de celles de Châtillon de 1991 à 2005, 26,5 % au Plessis-Robinson pour la même période. À Châtenay-Malabry, 19,7 % sont nées entre 2006 et 2020. Dans une résidence de cette génération, les réseaux descendent ensemble jusqu’au sous-sol. Le point sensible n’est pas la pierre, c’est la réservation laissée ouverte autour d’un faisceau de câbles ou d’une évacuation.',
        photo: photoVille('vanves', 'allee-des-carrieres.jpg', 'Allée pavée, jeunes arbres et jardinières de brique au pied de grands immeubles à balcons, allée des Carrières à Vanves', 'L’**allée des Carrières** à Vanves : au pied de grands immeubles, l’enquête descend vers les locaux techniques.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Carri%C3%A8res_-_Vanves_(FR92)_-_2023-08-03_-_1.jpg'),
      },
      {
        nom: 'La maison à côté de la résidence : Antony, Clamart, Sceaux, Bourg-la-Reine et Fontenay-aux-Roses',
        texte: 'Antony possède **9 063 maisons** ; seule Colombes, avec 9 312, en compte davantage dans le département. Clamart en a 7 191. À Sceaux, 20,2 % des logements sont des maisons, à Bourg-la-Reine 18,6 %, à Fontenay-aux-Roses 14,9 %. Les deux formes d’habitat se touchent parfois, et le cercle peut relier un cabanon à un local à vélos. Notre question à l’appel : le logement a-t-il un accès direct à la terre ? Si oui, le traitement débute par une recherche dehors. Pour des terriers, lisez la page des [rats à Antony](/deratisation/antony).',
        photo: photoVille('clamart', 'avenue-du-petit-clamart.jpg', 'L’avenue du Petit-Clamart bordée d’arbres et de pavillons', 'L’**avenue du Petit-Clamart** : devant un pavillon, le premier contrôle porte sur le bas des portes et les grilles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Petit_Clamart_-_Clamart_(FR92)_-_2023-08-12_-_1.jpg'),
      },
      {
        nom: 'Un cercle qui déborde au jardin : Marnes-la-Coquette, Vaucresson, Garches et Rueil-Malmaison',
        texte: 'Marnes-la-Coquette est la seule commune du 92 où les maisons dominent : **57,6 %**, soit 431 maisons pour 1 752 habitants. Vaucresson en a 30,5 %, Garches 22,5 %, Rueil-Malmaison 20,8 %, ce qui représente tout de même **8 415 maisons**. Le cercle englobe alors une terrasse, un tas de bois, un garage et deux niveaux habités. À Vaucresson, 39,4 % des résidences principales ont cinq pièces ou plus. Tout est à la même famille, mais il y a bien des placards à ouvrir. On cherche la pièce la moins visitée.',
        photo: photoVille('garches', 'allee-des-vergers.jpg', 'L’allée des Vergers à Garches, passage étroit entre des palissades de bois sombre et un grillage couvert de lierre', 'L’**allée des Vergers** à Garches : un pied de clôture couvert de lierre abrite la souris jusqu’au mur de la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Vergers_-_Garches_(FR92)_-_2023-09-02_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris des Hauts-de-Seine : quatre indices pour resserrer le cercle avant notre venue',
    intro: 'Voir l’animal ne dit pas où il dort. Ses traces, si. Chaque indice ci-dessous permet de rayer une partie du plan : gardez-le en place, photographiez-le avec un objet à côté pour l’échelle, puis notez la pièce.',
    items: [
      {
        nom: 'L’animal lui-même : petit, vif, avec une longue queue',
        texte: 'Une souris domestique mesure **13 à 18 cm** de la pointe du nez au bout de la queue, dont plus de la moitié pour cette dernière (université de Californie). Elle pèse de **11 à 30 g**, selon Wikipédia. Regardez surtout par où elle fuit : elle rejoint un passage qu’elle connaît. Un doute avec un jeune rat ? Comparez les [deux silhouettes](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** à découvert : la direction de sa fuite renseigne mieux que sa taille.' },
      },
      {
        nom: 'Les crottes : le meilleur traceur de trajet',
        texte: 'De **3 à 6 mm**, au rythme de **50 à 75 par jour** et par animal (université du Nebraska). Quelques grains isolés signalent un passage ; un dépôt serré, un endroit où la souris s’attarde. Reportez les deux sur un croquis de l’appartement. Le centre du cercle se rapproche déjà. En cas d’hésitation, voici [les crottes de rat et de souris côte à côte](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de deux pièces de monnaie : ajoutez toujours un objet connu sur la photo.' },
      },
      {
        nom: 'Le fond du meuble : la preuve qu’elle passe par le mur',
        texte: 'Tirez les casseroles et éclairez l’arrière du meuble bas. Des crottes contre la cloison, et non devant la porte, indiquent une arrivée par le dos, donc par un tuyau ou une découpe. C’est un indice de voisinage. Une **odeur musquée** et des fibres de papier déchiqueté suggèrent au contraire que le nid est tout proche.',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au pied d’une cloison** : dans un appartement du 92, elles invitent à examiner aussi l’autre face du mur.' },
      },
      {
        nom: 'La fente : la limite réelle du cercle',
        texte: 'Neuf mètres à vol d’oiseau ne servent à rien si tout est fermé. Une ouverture de **6 mm** suffit cependant à passer. Longez les murs avec un crayon : chaque trou où il s’enfonce est à marquer d’un ruban adhésif. Le technicien gagnera du temps, et vous saurez quels murs communiquent ([la liste des entrées possibles](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans une fente** : une ouverture étroite relie deux espaces que l’on croyait séparés.' },
      },
    ],
  },
  local: {
    titre: 'Densité, bureaux, logements fermés : ce qui complique la recherche des souris dans le 92',
    paras: [
      'Environ **9 400 habitants au km²** vivent dans les Hauts-de-Seine, sur près de 176 km². Cela ne rend pas les souris plus présentes par principe. Cela signifie que leur petit domaine recoupe plus facilement celui de plusieurs personnes. À Vaucresson, une famille peut inspecter seule tout le secteur suspect. À Clichy, un traitement demande parfois l’accord d’un voisin, d’un commerçant et du syndic pour couvrir la même surface.',
      'Le quartier de La Défense montre une autre difficulté. Il repose sur une **dalle piétonne de 31 hectares** et réunit environ trois millions de mètres carrés de bureaux (Wikipédia). Dans un immeuble de ce genre, on ne cherche pas « dans la tour » : on part du poste de travail où des miettes disparaissent, puis on examine l’étage par zones. Une souris n’a aucune raison de parcourir trente niveaux si elle mange et dort au même endroit.',
      'Ensuite viennent les portes closes. Le département recense **57 829 logements vacants** et **33 970** résidences secondaires ou occasionnelles, contre 28 141 en 2017. Un pied-à-terre fermé garde ses pâtes, son linge et ses couvertures. S’il se trouve à l’intérieur du cercle, il reste un point aveugle. Le gardien ou le syndic peut joindre l’occupant ; nous adaptons les pièges en attendant.',
      'Dernier élément, la vie en solo. **42,2 %** des ménages altoséquanais comptent une seule personne, et jusqu’à 48,8 % à Montrouge. Un logement vide toute la journée laisse la souris tranquille, et les traces se découvrent tard. Un coup de lampe sous l’évier le dimanche soir suffit à prendre de l’avance. Une femelle peut avoir de 5 à 10 portées par an, d’après l’université de Californie : quelques semaines comptent.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris dans les Hauts-de-Seine (92) : du plan au dernier trou rebouché',
    etapes: [
      { t: 'Le croquis et le devis', x: 'Photo d’un indice, étage, surface, pièces concernées, présence d’une cave ou d’un jardin : envoyez le tout au **07 68 07 72 19**, par WhatsApp ou de vive voix. Un appartement est traité **dès 120 € TTC**. Maison, immeuble et bureaux reçoivent un devis gratuit ([les tarifs](/tarifs/deratisation)).' },
      { t: 'L’enquête sur place', x: 'Le technicien repère le dépôt de crottes le plus dense, puis inspecte tout ce que le cercle recouvre et qui lui est ouvert : plinthes, gaines, dessous de meubles, cave, abords. Il vous montre les murs suspects et indique, si besoin, quel voisin ou quel gestionnaire avertir.' },
      { t: 'La capture sur les trajets', x: 'Pièges mécaniques ou connectés par paires, **à 3 mètres d’écart au plus**, et plaques engluées contre les murs. Lorsque la situation demande un raticide professionnel, il est placé dans un poste fermé à clé. L’élimination peut aussi se faire [sans raticide, avec l’Ekomille](/services/deratisation-ecologique).' },
      { t: 'La fermeture du périmètre', x: 'Quand les prises cessent, nous obturons les passages repérés : mortier, grillage fin, fibre d’inox ou treillis de cuivre. Un second passage a lieu selon ce que prévoit le devis. L’attestation est remise et la **garantie d’un an** court sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris dans les Hauts-de-Seine (92) : cinq situations types, cinq cercles différents',
    cas: [
      { t: 'Situation type : le deux-pièces de Clichy ou de Levallois', x: 'Des crottes derrière le four, rien ailleurs. Le cercle couvre l’appartement, le palier et une partie de l’étage du dessous. Pièges chez l’occupant, contrôle de la gaine, message au syndic. Si la gaine est propre, le nid est à chercher dans la cuisine, socles démontés.' },
      { t: 'Situation type : le plateau de bureaux', x: 'Des emballages grignotés dans deux caissons, à dix pas de la machine à café. Nous traitons la zone des caissons et la tisanerie, le soir. Les réserves personnelles passent en boîtes rigides. Le reste de l’étage reçoit seulement des pièges de surveillance.' },
      { t: 'Situation type : le grand appartement familial', x: 'À Neuilly, un bruit revient dans le couloir des chambres. La cuisine est loin et sans trace. Un placard d’entrée contient des graines pour perruche, oubliées. Le nid peut être à deux mètres de là, dans le doublage : inutile d’équiper toute la surface.' },
      { t: 'Situation type : la résidence avec parking', x: 'Au Plessis ou à Châtillon, des traces apparaissent au rez-de-chaussée, le long de la colonne des réseaux. Le traitement se fait à deux niveaux, local technique et logement, puis la réservation autour des câbles est refermée avec l’accord du gestionnaire.' },
      { t: 'Situation type : la maison de Vaucresson', x: 'La souris est vue dans la cuisine, mais les crottes les plus serrées sont au garage, derrière des sacs de graines. Le centre du cercle était dehors ou presque. On traite le garage et la cuisine, on ajuste le seuil et on déplace les sacs.' },
    ],
  },
  quiPaie: {
    titre: 'Le nid est de l’autre côté du mur : qui paie le traitement des souris dans le 92 ?',
    paras: [
      'La question se règle par lieu. Chez un propriétaire occupant, soit **43,0 %** des ménages du département, il finance le traitement de son logement. Chez un locataire (**54,4 %**), l’article 6 de la loi du 6 juillet 1989 prévoit que le bailleur remet un logement exempt de toute infestation de nuisibles, et service-public.fr le rappelle parmi les critères de décence. Prévenez-le par un écrit daté, photos à l’appui.',
      'Si le nid se trouve dans une cave commune, une gaine ou un local à poubelles, c’est au **syndic** ou au bailleur de commander l’intervention. La dératisation des parties communes compte parmi les charges que le propriétaire peut récupérer auprès du locataire, selon service-public.fr. Nous établissons deux devis distincts lorsque le privé et le commun sont touchés : chacun voit ce qui le concerne.',
      'Et si le nid est chez le voisin ? Personne ne peut entrer chez lui sans son accord. Un courrier au gestionnaire, avec le compte rendu de votre propre traitement, reste la meilleure base de discussion. En cas de désaccord, l’**ADIL** renseigne gratuitement sur les droits de chacun et le **conciliateur de justice** aide à trouver un arrangement ([notre guide du partage des frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Traitez-vous les souris dans toutes les communes des Hauts-de-Seine ?', a: 'Oui, dans les **36 communes**, de Villeneuve-la-Garenne au nord jusqu’à Antony au sud. Appartement, maison, copropriété, bureau, hôtel ou commerce : indiquez la ville et le type de bâtiment à l’appel, car la préparation de la visite n’est pas la même.' },
    { q: 'Le prix change-t-il entre Neuilly-sur-Seine et Bagneux ?', a: 'Non, l’adresse n’entre pas dans le calcul. Le traitement d’un appartement est proposé **dès 120 € TTC** partout dans le 92. Ce qui fait varier un devis, c’est la surface atteinte, le nombre de niveaux et les passages à fermer. Il est gratuit et précède toujours l’intervention.' },
    { q: 'Comment tracer moi-même le cercle de neuf mètres ?', a: 'Prenez le plan de votre logement et marquez l’endroit où les crottes sont les plus serrées. Reportez neuf mètres à l’échelle, dans toutes les directions, y compris au-dessus et au-dessous. Listez ce que vous trouvez : gaine, cave, commerce, voisin. Cette liste nous fait gagner une partie de l’enquête.' },
    { q: 'Quelle ville du 92 a le plus de souris ?', a: 'Aucun recensement public ne le dit, et nous nous méfions des classements. L’Insee compte les logements, pas les rongeurs. Une ville très dense demande davantage de coordination entre voisins, une ville de maisons davantage de vérifications dehors. Ni l’une ni l’autre n’est condamnée à en avoir.' },
    { q: 'Je gère des immeubles à Asnières, Colombes et Nanterre : peut-on tout regrouper ?', a: 'Oui : un seul appel, puis un devis par adresse. Chaque bâtiment garde son plan de pièges et sa propre attestation, ce qui évite les confusions en assemblée générale. Transmettez-nous pour chacun l’étage signalé, l’accès aux caves et les coordonnées du gardien.' },
    { q: 'Une souris vue au bureau à La Défense peut-elle me suivre jusqu’à la maison ?', a: 'Un tel voyage dans un sac fermé est peu probable, mais un carton d’archives ou un sac laissé ouvert au sol mérite un coup d’œil. Si des crottes apparaissent chez vous, cherchez d’abord une entrée dans votre propre bâtiment : c’est l’explication la plus simple.' },
    { q: 'Dans une tour, une souris monte-t-elle vraiment dans les étages ?', a: 'Oui, elle grimpe et profite des gaines techniques, des faux plafonds ou d’un monte-charge. L’étage élevé ne protège donc pas. En revanche, une fois nourrie, elle s’éloigne peu : nous concentrons les pièges près des indices au lieu d’en répartir partout.' },
    { q: 'Sous quel délai pouvez-vous venir dans les Hauts-de-Seine ?', a: 'Nous vous donnons le premier créneau disponible au moment de l’appel, soir et week-end compris. Il dépend des visites déjà prévues et de l’accès à votre immeuble. Précisez un digicode, une loge fermée ou un badge de parking : ces détails évitent un rendez-vous perdu.' },
    { q: 'La Seine attire-t-elle les souris dans les villes riveraines ?', a: 'Pas particulièrement. Le fleuve borde 17 des 36 communes, mais la souris domestique tire son eau de ses aliments et vit près des réserves de nourriture. Un rongeur aperçu sur une berge a plus de chances d’être un rat : voyez [nos conseils pour les distinguer](/blog/rat-ou-souris-comment-reconnaitre).' },
    { q: 'J’habite au-dessus d’anciennes carrières, à Châtillon ou à Clamart : est-ce un facteur ?', a: 'Rien ne permet de l’affirmer. Une galerie profonde n’offre ni miettes ni graines, et la souris s’installe près de ce qu’elle mange. Inspectez plutôt votre cave, ses évacuations et le pied des murs. Si vous voyez un vide inconnu dans le sol, signalez-le à la mairie, pas à un dératiseur.' },
    { q: 'L’appartement voisin est vide depuis des mois : que demander au syndic ?', a: 'Demandez-lui de contacter le propriétaire pour organiser une ouverture, même brève. Une lampe sous l’évier et dans les placards suffit à savoir s’il y a des crottes. Nous pouvons grouper cette vérification avec le passage chez vous, si l’accès est autorisé par écrit.' },
    { q: 'Comment laisser un pied-à-terre du 92 fermé pendant deux mois ?', a: 'Aucune denrée en sachet, poubelle vidée, sèche-linge débranché et écarté du mur, linge en caisse fermée. Bouchez les trous sous l’évier avant de partir. Un piège connecté peut signaler une prise à distance ; prévoyez quelqu’un qui possède les clés pour le relever.' },
    { q: 'Mon studio fait 18 m² : où mettre des pièges sans marcher dessus ?', a: 'Sous le meuble d’évier, derrière le réfrigérateur et le long du mur de la gaine, là où le pied ne passe pas. Deux emplacements bien choisis valent mieux que dix au milieu de la pièce. Notre article [où poser un piège à souris](/blog/ou-poser-piege-a-souris) montre l’orientation à respecter.' },
    { q: 'Faut-il traiter tout un immeuble de cinquante logements pour une seule souris ?', a: 'Pas d’emblée. On traite le logement touché, on vérifie ceux qui l’entourent et la gaine, puis on décide. Si les pièges voisins restent vides, l’affaire s’arrête là. S’ils prennent, le gestionnaire dispose d’un motif concret pour élargir.' },
    { q: 'Que doit préparer un gardien d’immeuble avant votre visite ?', a: 'Les clés de la cave, du local à déchets et des gaines, la liste des signalements avec date et étage, et l’adresse des logements inoccupés. S’il a vu des trous frais ou des emballages rongés, une photo suffit. Il n’a rien à nettoyer avant notre passage.' },
    { q: 'Dans une maison de Rueil ou de Garches, la voiture au garage risque-t-elle quelque chose ?', a: 'Oui, un véhicule qui roule peu peut accueillir un nid, et des gaines électriques peuvent être rongées. Ouvrez le capot de temps en temps et retirez toute nourriture de l’habitacle. Notre article sur les [rongeurs dans un moteur](/blog/rongeur-moteur-voiture-cables) détaille les signes.' },
    { q: 'Est-il possible d’éviter tout raticide dans un logement du 92 ?', a: 'Oui, dans bien des cas : pièges mécaniques, plaques et rebouchage forment déjà un traitement complet. L’Ekomille, piège multicapture sans raticide, complète le dispositif dans un local ou une maison. Dites-nous dès le départ si vous avez un chat, un chien ou un jeune enfant.' },
    { q: 'En combien de temps peut-on se débarrasser des souris ?', a: 'Les premières prises peuvent survenir la nuit suivante. La fin se juge autrement : plus de crottes fraîches, plus de bruit, pièges intacts. Un appât met plusieurs jours à agir, et un nid derrière une cloison commune demande plus de patience qu’une souris seule dans une cuisine.' },
    { q: 'Comment nettoyer un placard souillé sans soulever de poussière ?', a: 'Aérez une demi-heure, mettez des gants, imbibez les crottes d’eau de Javel diluée (un volume pour neuf d’eau) et attendez cinq minutes avant d’essuyer. Ni balai ni aspirateur, rappellent les centres américains de contrôle des maladies. La souris compte parmi les rongeurs réservoirs de la [leptospirose](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Quel document fournissez-vous pour un propriétaire ou une assurance ?', a: 'Une attestation datée, avec l’adresse, les zones traitées et la méthode employée. Elle prouve que vous avez agi et aide un bailleur à compléter son dossier. Votre assureur reste seul juge de ce qu’il rembourse : posez-lui la question avant de compter dessus.' },
    { q: 'Mon adresse touche un autre département : dois-je appeler quelqu’un d’autre ?', a: 'Non, le numéro est le même. Seules neuf communes du 92 ne sont pas en bordure du département, d’après Wikipédia. Nous travaillons aussi à [Paris](/souris/paris), en [Seine-Saint-Denis](/souris/seine-saint-denis), dans le [Val-d’Oise](/souris/val-d-oise), les [Yvelines](/souris/yvelines), l’[Essonne](/souris/essonne) et le [Val-de-Marne](/souris/val-de-marne).' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_DEP, WIKI_92, WIKI_DEFENSE, WIKI_GEN, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris dans les Hauts-de-Seine (92) : sept réponses avant d’appeler',
      points: [
        '**Le rayon** : moins de 9 mètres autour du nid, en général.',
        '**Le trou** : 6 mm environ suffisent pour passer.',
        '**Le lieu** : 36 communes desservies, sept jours sur sept.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour le reste ([tarifs](/tarifs/deratisation)).',
        '**L’immeuble** : prévenir le syndic ou le bailleur dès qu’une gaine ou une cave est en cause.',
        '**La méthode** : repérer, capturer, puis fermer les passages, avec ou sans raticide.',
        '**La preuve** : une attestation, et un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Les chiffres de logements viennent de l’Insee, ceux du quartier d’affaires de Wikipédia, ceux qui décrivent la souris d’universités et d’organismes publics. Aucun ne mesure une infestation. Les comparaisons entre villes servent à expliquer une recherche, et notre [service souris](/services/souris) reste le même partout.',
    interventionNote: 'Pour voir la méthode sur un cas réel, lisez [la capture d’une souris dans un logement de Paris 11e](/blog/souris-plaque-engluee-paris-11). Vous entendez gratter sans rien voir ? Commencez par [les souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons).',
    methodes: {
      titre: 'Où placer quel piège à souris, du studio de Courbevoie à la villa de Marnes ?',
      intro: 'Le centre du cercle, ses bords et ses sorties n’appellent pas le même outil. Voici comment nous répartissons le matériel une fois les indices relevés.',
      items: [
        { t: 'Au plus près du nid : le piège mécanique', x: 'Il se pose par deux, tout contre le mur, là où les crottes sont les plus serrées. Il agit vite, se relève facilement et laisse une preuve claire de la prise.' },
        { t: 'Sur le trajet étroit : la plaque engluée', x: 'Derrière un réfrigérateur ou sous un socle, elle occupe un couloir où aucun boîtier n’entre. Le technicien la choisit pour des endroits propres, secs et hors d’atteinte des animaux.' },
        { t: 'Derrière une porte fermée : le piège connecté', x: 'Local informatique, logement de passage, réserve peu visitée : une alerte prévient de la capture. On se déplace pour une raison précise, pas pour vérifier un boîtier vide.' },
        { t: 'Dans les locaux communs : le poste à clé', x: 'Il protège l’appât professionnel des enfants et des animaux. Seul un technicien Certibiocide l’approvisionne. Son action demande plusieurs jours, ce qui s’explique aux habitants par une affichette.' },
        { t: 'Autour de la maison : l’Ekomille', x: 'Ce piège multicapture fonctionne sans raticide. Près d’un abri ou d’un garage, il intercepte les rongeurs avant la porte de la cuisine ([la méthode en détail](/services/deratisation-ecologique)).' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses souris à un dératiseur dans le 92 : six différences concrètes',
      items: [
        { t: 'Une zone de recherche définie', x: 'Nous partons d’un indice et d’un rayon, pas d’un traitement étendu par principe à tout l’immeuble.' },
        { t: 'Un regard sur les deux faces du mur', x: 'Quand la cloison est en cause, nous disons quel lot ou quel local contrôler.' },
        { t: 'Des horaires adaptés au travail', x: 'Un bureau ou un restaurant peut être traité après la fermeture, un logement en soirée.' },
        { t: 'Une venue sans enseigne', x: 'Le véhicule banalisé est possible, sur demande, pour une résidence comme pour un hôtel.' },
        { t: 'Des matériaux qui tiennent', x: 'La souris ronge la mousse. Nous préférons l’inox, le cuivre, le mortier et le grillage fin.' },
        { t: 'Un chiffre avant le geste', x: 'Le devis gratuit détaille les zones, les pièges et les fermetures. Rien ne commence sans votre accord.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien : préparer votre logement des Hauts-de-Seine',
      faire: [
        'Dessiner un **plan rapide** et y reporter chaque trace.',
        'Mettre **céréales, biscuits et croquettes** dans des boîtes en métal ou en verre.',
        'Libérer l’accès à la **trappe de gaine** et au dessous de l’évier.',
        'Demander au gardien la **clé de la cave** et du local technique.',
        'Garder une **photo datée** des crottes et des emballages rongés.',
      ],
      eviter: [
        'Déplacer les **meubles bas** dans une autre pièce avant l’inspection.',
        'Boucher un trou avec du **papier ou de la mousse** alors que l’animal est dedans.',
        'Verser un **appât en vrac** derrière la plinthe.',
        'Balayer à sec le **fond des placards**.',
        'Relâcher la souris **au square** : elle peut revenir de 800 mètres environ.',
      ],
      note: 'La souris est dans la cuisine en ce moment ? Fermez la porte, glissez un linge roulé dessous et lisez [les bons gestes en cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Un studio de Courbevoie et une maison de Rueil n’ont pas le même nombre de murs à vérifier. Pour le premier, le traitement est proposé dès 120 € TTC. Pour la seconde, comme pour une copropriété ou un étage de bureaux, le devis gratuit suit la surface réelle de recherche, les pièges nécessaires et les trous à fermer.',
    garantie: {
      titre: 'Garantie d’un an contre les souris : ce qu’elle couvre dans le 92',
      paras: [
        'Si des souris réapparaissent dans les zones traitées pendant l’année, prévenez-nous avec une photo et le nom de la pièce. Nous revenons comparer l’endroit au plan de la première visite. Une fermeture a-t-elle lâché ? Un nouveau percement a-t-il été fait pour la fibre ou la climatisation ? La réponse guide la reprise du traitement.',
        'La garantie porte sur les pièces et les passages inscrits au devis. Si une cave voisine ou une gaine est restée fermée pendant la visite, nous vous le disons clairement : le gestionnaire sait ainsi ce qu’il reste à faire ouvrir et vérifier.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels, commerces et copropriétés du 92 : une surveillance des souris zone par zone',
      intro: 'Un site professionnel se découpe en petits cercles : une cuisine, une réserve, un étage. Chacun reçoit ses pièges et son relevé. Découvrez aussi [notre offre pour les professionnels](/professionnels).',
      items: [
        { t: 'Bureaux et espaces partagés', x: 'Tisanerie, salle de pause, caissons, local d’entretien : c’est là que l’on trouve à manger. Une consigne simple aux équipes (rien d’ouvert dans les tiroirs) fait la moitié du travail.' },
        { t: 'Hôtels et résidences', x: 'Le département compte **192 hôtels et 17 532 chambres**. Quand une chambre est signalée, nous contrôlons les pièces qui la touchent, l’office d’étage et la bagagerie, avec un véhicule discret si vous le souhaitez.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Le règlement (CE) 852/2004 demande aux exploitants des procédures contre les nuisibles. Un plan numéroté, des relevés datés et l’attestation les documentent. La réserve et l’arrière du bar méritent un contrôle régulier.' },
        { t: 'Syndics, bailleurs et foyers', x: 'Relevé par cage et par étage, clés rassemblées à l’avance, information affichée dans le hall. L’extension à d’autres logements se décide sur des prises, pas sur des rumeurs.' },
      ],
    },
    prevention: {
      titre: 'Rétrécir le cercle : cinq habitudes pour vivre sans souris dans les Hauts-de-Seine',
      items: [
        { t: 'Passer le test du crayon', x: 'Une fois par an, sous l’évier, derrière les toilettes, au bas de la porte d’entrée. S’il entre, une souris a sa chance : rebouchez.' },
        { t: 'Vider les tiroirs du bureau', x: 'Barres de céréales et gâteaux dans une boîte rigide, au travail comme à la maison. Moins il y a de repas, moins le séjour est long.' },
        { t: 'Suivre l’artisan', x: 'Après la pose d’une fibre, d’une chaudière ou d’une climatisation, demandez que le tour du tuyau soit scellé avant son départ.' },
        { t: 'Ouvrir la cave deux fois par an', x: 'Cartons surélevés, textiles en caisses fermées, sol visible le long des murs. Une crotte se voit sur un sol dégagé.' },
        { t: 'Parler au voisin de mur', x: 'Une phrase suffit : « Avez-vous entendu gratter ? » Deux logements prévenus surveillent mieux le même mur.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris dans les Hauts-de-Seine (92) : isoler la pièce, puis téléphoner',
      paras: [
        'Une souris près d’un berceau, un câble dénudé, un restaurant à quelques heures du service : ces **urgences** se signalent d’emblée. Fermez la pièce, mettez la nourriture à l’abri et coupez le circuit électrique si un fil est entamé. L’université de Californie rappelle que des câbles rongés peuvent provoquer un incendie.',
        'Appelez ensuite le **07 68 07 72 19** ou écrivez par WhatsApp, sept jours sur sept. Donnez la ville, l’étage et la distance entre les traces et la cuisine. L’**exterminateur** vous annonce le prochain créneau, le prix du traitement et ce qu’il faut laisser en place. Dans l’**urgence** aussi, le diagnostic passe avant le raticide.',
      ],
    },
    mairieNote: 'Dans les Hauts-de-Seine, la commune agit sur l’espace public et dans ses propres bâtiments. Pour un logement, adressez-vous au propriétaire ; pour une cave ou un hall, au syndic ou au bailleur. Si un immeuble entier se dégrade ou si un local abandonné attire les rongeurs, un signalement écrit à la mairie, avec photos et adresse exacte, est la bonne démarche.',
  },
}
export default fiche
