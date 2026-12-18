import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Alfortville : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/alfortville.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94002', 'Alfortville')
const WIKI = wiki('Alfortville', 'confluent, crues, zone inondable, logement, quartiers prioritaires, transports, histoire, commerces')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Une langue de terre entre Seine et Marne, des caves que l’eau a déjà visitées, des cités ouvrières en brique, de grandes résidences et des entrepôts au sud : à Alfortville, la souris domestique a l’embarras du choix. Nous remontons sa piste jusqu’au nid, la capturons, puis bouchons ses entrées, larges de 6 mm à peine.',
  societe: {
    titre: 'Société de dératisation à Alfortville (94140) : une ville entre deux rivières, des souris à tous les étages',
    paras: [
      'Sur **3,67 km²**, Alfortville loge **45 531 habitants** (Insee), là où la Marne se jette dans la Seine. La plaine est basse, et Wikipédia précise que la totalité de la commune est inondable selon les plans de prévention adoptés dans les années 2010. Dans ce périmètre, l’habitat est surtout collectif : **85,4 % des logements sont des appartements**, et **10,8 %** seulement des maisons individuelles (Wikipédia, 2020).',
      'Pour une souris, cette géographie dessine une ville en couches. En bas, des **caves**, des **parkings souterrains** et des **locaux à déchets** ; au-dessus, des cuisines reliées entre elles par les gaines techniques et les canalisations montantes ; à côté, des cours communes, des jardinets et des ateliers. L’animal n’a besoin que d’un jour de **6 mm** pour passer, et il vit le plus clair de son temps dans un rayon d’environ **9 mètres** autour de son nid (université de Californie). Notre **société de dératisation** commence donc toujours par la même question : où dort la souris que vous avez vue ?',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, tout proche, du lundi au dimanche, en soirée comme le week-end. Des crottes d’un centimètre et plus, des terriers sur un talus du quai : c’est l’affaire de la [dératisation à Alfortville](/deratisation/alfortville). Un chat qui se gratte oriente vers les [puces à Alfortville](/puces/alfortville) ; un logement encombré peut demander un [nettoyage Diogène à Alfortville](/nettoyage-diogene/alfortville) avant la pose des pièges.',
    ],
  },
  chiffres: [
    { valeur: '12 401 hab/km²', texte: 'à Alfortville d’après les données Insee : sur une bande de terre étroite, les immeubles se serrent et partagent caves, murs mitoyens et réseaux, qui deviennent des couloirs pour une souris.', source: GEO },
    { valeur: '85,4 %', texte: 'des logements alfortvillais sont des appartements (Wikipédia, 2020) : l’animal y circule d’un palier à l’autre par l’intérieur des murs, sans avoir à sortir.', source: WIKI },
    { valeur: '6 mm', texte: 'l’ouverture qui suffit à une souris domestique, selon l’université de Californie : le jour autour d’une évacuation d’évier ou sous une porte de cave lui tient lieu d’entrée.', source: UC_IPM_SOURIS },
    { valeur: '800 m', texte: 'environ : la distance d’où une souris relâchée peut retrouver son logis, d’après l’université de Californie. Libérée sur le quai, elle peut regagner son immeuble.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Alfortville : cinq tronçons d’une ville tout en longueur',
    intro: 'Du nord au sud, la commune s’étire de la pointe où la Marne rejoint la Seine jusqu’à l’ouvrage du **Port-à-l’Anglais**. Chaque tronçon a son bâti et ses points faibles face aux souris : quais et bureaux récents au nord, maisons anciennes côté Seine, cités ouvrières en brique, grandes résidences, puis entrepôts et berges au sud.',
    zones: [
      {
        nom: 'La pointe nord et le quartier Marne',
        texte: 'Dans le quartier Marne, Wikipédia signale depuis 2016 l’installation d’entreprises dans un immeuble de bureaux neuf, à quelques minutes de la station **École vétérinaire de Maisons-Alfort** (ligne 8), proche des quartiers nord. Bureaux et résidences récentes ont des **parkings souterrains**, des locaux techniques et des faux plafonds où courent les câbles. Au ras de l’eau, le rongeur attendu est plutôt le surmulot : la taille des crottes permet de trancher avant tout traitement.',
        photo: photoVille('alfortville', 'marne-quai-d-alfortville.jpg', 'La Marne sous un ciel gris, vue depuis le quai d’Alfortville', 'La **Marne** vue du quai d’Alfortville : sur la berge, le rat ; dans les sous-sols des immeubles voisins, plutôt la souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marne_pr%C3%A8s_Quai_Alfortville_Alfortville_1.jpg'),
      },
      {
        nom: 'Côté Seine : l’île Saint-Pierre et les vieilles maisons',
        texte: 'La ville garde la mémoire de ses crues, en 1876 puis en **1910** : cette année-là, l’eau a envahi les rues de l’île Saint-Pierre, comme le montre la carte postale ci-contre. Le long de la Seine, les maisons et petits immeubles anciens ont des **caves** et des **soupiraux** au ras du trottoir. Dans l’entre-deux-guerres, des réfugiés arméniens ont assaini les terres marécageuses du bord de Seine et y ont bâti leurs maisons (Wikipédia). Joints ouverts, tuyaux mal scellés, portes de cave qui ferment mal : chaque défaut de plus de 6 mm est une entrée possible.',
        photo: photoVille('alfortville', 'crue-1910-ile-saint-pierre.jpg', 'Rue de Rome inondée sur l’île Saint-Pierre, à Alfortville, en 1910, sur une carte postale ancienne', 'L’île Saint-Pierre sous l’eau en **1910** : dans ce quartier ancien, les caves se contrôlent une à une, du soupirail au pied des murs.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Alfortville.1910.Ile_Saint-Pierre.Rue_de_Rome.jpg'),
      },
      {
        nom: 'Brique et meulière : la ville ouvrière entre quais et rails',
        texte: 'Entre les quais et la voie ferrée, Alfortville a conservé une part de son passé industriel : maisons ouvrières en brique comme celles de la **villa Saint-Louis**, immeubles bâtis autour d’une **cour commune**, ateliers reconvertis, pavillons de brique jaune posés sur un soubassement de **meulière**. Pour une souris, ces maisons mitoyennes forment une chaîne : un mur partagé, un plancher ou une cave voisine lui permettent de passer d’un foyer à l’autre. Le traitement d’une seule maison ne tient que si les points de contact avec les voisins sont repérés.',
        photo: photoVille('alfortville', 'maison-meuliere-rue-du-parc.jpg', 'Maison de brique jaune sur soubassement de meulière, rue du Parc, Alfortville', 'Brique jaune et **meulière**, rue du Parc : sur ces maisons anciennes, chaque joint effrité du soubassement peut laisser passer une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_12_Rue_Parc_-_Alfortville_(FR94)_-_2021-01-30_-_1.jpg'),
      },
      {
        nom: 'Chantereine, le Grand Ensemble et les résidences à balcons',
        texte: 'Les deux quartiers prioritaires de la ville, **Chantereine** et le **Grand Ensemble**, rassemblent de grands immeubles collectifs (Wikipédia). Le second vit une rénovation de fond : démolition de l’ancien centre commercial début 2022, puis construction d’un nouvel espace commercial et d’environ **150 logements** dans des immeubles de quatre étages. Dans ces résidences comme ailleurs, la souris occupe caves et parkings en sous-sol, locaux poubelles au rez-de-chaussée, gaines dans les étages. Un traitement qui dure couvre tout le bâtiment, en lien avec le **bailleur** ou le **syndic**.',
        photo: photoVille('alfortville', 'balcons-square-vaillant.jpg', 'Immeubles de brique avec balcons et rampe d’accès au parking, square Vaillant, Alfortville', 'Le **square Vaillant** et sa rampe de parking : dans une résidence, le sous-sol est le premier endroit où chercher le nid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Vaillant_-_Alfortville_(FR94)_-_2021-03-23_-_1.jpg'),
      },
      {
        nom: 'Au sud : écluse, berges et entrepôts',
        texte: 'Bâti entre 1861 et 1863, l’ouvrage du **Port-à-l’Anglais** relie Alfortville à Vitry-sur-Seine. Aujourd’hui, l’extrême sud de la commune accueille une vaste zone d’entreprises : centre de tri, transporteurs, entrepôts de stockage en libre-service, négoce de matériaux. Palettes, colis en transit, cartons de déménagement laissés des mois dans un box : la souris y trouve à la fois le gîte et de quoi garnir son nid.',
        photo: photoVille('alfortville', 'ecluse-port-a-l-anglais.jpg', 'L’ouvrage du Port-à-l’Anglais sur la Seine, vu depuis Alfortville', 'L’**écluse du Port-à-l’Anglais** : tout près, berges, entrepôts et boxes de stockage forment un autre terrain pour les rongeurs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_%C3%89cluse_Port_Anglais_Alfortville_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Alfortville : l’identifier en 4 photos, elle et ce qu’elle laisse',
    intro: 'À Alfortville comme ailleurs, la souris se fait discrète : ses sorties, jusqu’à 40 par jour, se concentrent juste après le coucher du soleil et peu avant le lever du jour (université du Nebraska). Ce sont donc ses traces qu’il faut savoir lire, sur une étagère de cave côté Seine ou dans un box de la zone sud. Un cliché des vôtres sur WhatsApp nous permet de confirmer.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'La queue compte pour **7,5 à 10 cm** dans une longueur totale de **13 à 18 cm**, selon l’université de Californie ; le poids va de **11 à 30 g** (Wikipédia). Un bond d’environ **25 cm** lui suffit pour gagner une marche (université du Nebraska), et une porte mal ajustée ne l’arrête pas. Au bord de l’eau, on la confond parfois avec un jeune rat : les critères sont dans [rat ou souris, les différences](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : à Alfortville, elle loge aussi bien dans une maison de brique que dans une tour de logements.' },
      },
      {
        nom: 'Des crottes de quelques millimètres',
        texte: 'Comptez **50 à 75** crottes quotidiennes par animal, de **3 à 6 mm** chacune (université du Nebraska), en traînées le long des murs, au fond du tiroir à couverts, derrière la poubelle de cuisine. Ne les balayez pas à sec : la souris figure parmi les réservoirs de la **leptospirose** recensés par Santé publique France, et l’université de Californie y ajoute la **salmonellose** et la **chorioméningite lymphocytaire**. Pour [comparer crottes de rat et crottes de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre), suivez le guide.',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes** posées près de pièces de 10 et 20 centimes : une photo prise de la même façon dans votre cuisine nous suffit pour un premier diagnostic.' },
      },
      {
        nom: 'Les placards visités et le nid',
        texte: 'Paquet de riz entaillé, carton grignoté, **odeur musquée** à l’ouverture du placard : la souris fait ses provisions chez vous. Elle construit un nid de fibres arrachées au papier, à l’isolant ou au tissu, dans un recoin calme : sous le bac de douche, derrière le lave-vaisselle, dans un carton oublié à la cave.',
        photo: { ...PH_PLACARD, legende: 'Au pied d’une cloison, au fond d’un placard : dans un appartement alfortvillais, nous regardons aussi le coffrage de l’évier et le dessous des meubles bas.' },
      },
      {
        nom: 'Les fentes et les passages',
        texte: 'Dès **6 mm**, une fente devient une porte : jour autour d’un tuyau qui traverse une dalle, gaine électrique, grille de soupirail cassée, seuil de porte de cave usé, joint de brique effrité. Pour un traitement qui dure, l’université du Nebraska cite le **mortier**, le **grillage à mailles de 6 mm**, la **fibre d’inox** ou le **treillis de cuivre**. Le tour complet est fait dans [les points d’entrée d’une souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris glissée entre une pierre et un mur** : sur une maison de brique alfortvillaise, chaque joint abîmé mérite un contrôle à la lampe.' },
      },
    ],
  },
  local: {
    titre: 'Alfortville côté souris : l’eau, le bâti ancien, les chantiers et les commerces',
    paras: [
      'Au milieu du XIXe siècle, le futur territoire d’Alfortville n’était que friches et marais, submergés à la moindre crue (Wikipédia). Ce passé compte encore : quand l’eau envahit une cave, elle détrempe les cartons et l’isolant, et les rongeurs délogés cherchent un abri plus haut, dans les rez-de-chaussée et les premiers étages. Après une crue ou de fortes pluies, un contrôle des sous-sols évite qu’une souris profite du désordre pour s’installer.',
      'Météo-France range Alfortville dans un climat océanique altéré, aux hivers froids (Wikipédia). Dehors, une souris vit moins d’un an, contre deux ou trois quand elle passe l’hiver au chaud (Wikipédia, en anglais). À couvert, la reproduction s’emballe : 18 à 21 jours de gestation, puis chaque femelle peut mettre bas **5 à 10 fois par an**, environ 5 ou 6 petits à chaque fois, eux-mêmes adultes à 5 ou 6 semaines (université de Californie). Quelques souris entrées à la Toussaint peuvent former une petite colonie au printemps.',
      'Alfortville est aussi une ville en chantier. Au Grand Ensemble, le centre commercial a été démoli pour laisser place à des commerces et à des logements neufs ; à la gare du **Vert de Maisons**, la future ligne 15 du Grand Paris Express aura une station à **35 mètres** sous terre (Wikipédia). Terrassements et démolitions dérangent les rongeurs installés dans le sol et les vieux bâtiments, qui se replient vers les immeubles voisins. Pendant les travaux, un syndic a intérêt à faire vérifier grilles de soupirail, seuils et bouches d’aération.',
      'Enfin, la ville vit de ses commerces de proximité : boulangeries, boucheries, poissonnerie, chocolatiers, charcuterie et supérettes du centre-ville (Wikipédia). Sacs de farine et cartons de livraison nourrissent et abritent une souris, qui se passe même de boire : l’eau de ses aliments lui suffit (université de Californie). Le règlement européen 852/2004 exige d’un commerce alimentaire qu’il ait organisé sa lutte contre les nuisibles : plan de pièges numérotés et registre font partie de notre suivi.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Alfortville (94140) : les 4 temps de notre intervention',
    etapes: [
      { t: 'Le premier avis, à distance', x: 'Par téléphone au **07 68 07 72 19** ou sur WhatsApp, montrez-nous les crottes, un emballage rongé ou un trou suspect : nous identifions le rongeur. Prix fixé avant de venir : un appartement se traite **dès 120 € TTC**, et une maison, une boutique, un entrepôt ou des parties communes font l’objet d’un devis gratuit ([le détail des tarifs](/tarifs/deratisation)).' },
      { t: 'L’inspection, de la cave à la cuisine', x: 'Dans un immeuble, le technicien remonte le chemin probable de la souris, de la cave ou du local poubelles vers les gaines et le coffrage de l’évier. En maison, il contrôle soupiraux, murs mitoyens et combles. Chaque ouverture de 6 mm et plus est notée sur un plan.' },
      { t: 'Les captures', x: 'Des pièges mécaniques ou connectés posés deux par deux, jamais à plus de **3 mètres** d’intervalle sur les trajets (université de Californie), des plaques engluées appuyées contre les murs, et, pour les caves comme pour les locaux techniques, des **postes d’appâtage sous clé** garnis d’un biocide destiné aux seuls professionnels. Pour un foyer avec enfants ou animaux, le [piège multicapture Ekomille](/services/deratisation-ecologique) fonctionne sans raticide.' },
      { t: 'Le rebouchage et la visite de suivi', x: 'Les captures terminées, chaque passage noté est bouché au mortier, au grillage à mailles fines, au treillis métallique ou à la fibre d’inox. Nous repassons ensuite vérifier ; un second passage a lieu si besoin, ou si le devis le prévoit. L’attestation remise sert face au bailleur, au syndic ou lors d’un contrôle sanitaire, et la **garantie d’un an** commence.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Alfortville (94140) : cinq situations typiques de la ville',
    cas: [
      { t: 'L’appartement d’une grande résidence', x: 'Crottes derrière le réfrigérateur, grattements dans le coffrage de la colonne : la souris monte du sous-sol par les gaines. Nous traitons le logement, refermons le pourtour des canalisations et remettons un constat au bailleur pour les caves.' },
      { t: 'La maison ancienne côté Seine', x: 'Cave humide encombrée, soupirail sans grille, joints de pierre ou de brique fatigués : la souris entre par le bas et niche dans les cartons. Pièges à la cave et à la cuisine, grillage fin sur le soupirail, mortier dans les joints. Des crottes plus longues qu’un centimètre désignent un rat : la [dératisation à Alfortville](/deratisation/alfortville) prend alors le relais.' },
      { t: 'La maison mitoyenne d’une cité ouvrière', x: 'Les souris reviennent malgré les pièges posés par le propriétaire : elles passent par un mur partagé, un plancher ou la cave du voisin. Nous cherchons ces points de contact, les fermons, et conseillons de traiter les deux maisons à la même période pour ne pas déplacer le problème.' },
      { t: 'Le box ou l’entrepôt de la zone sud', x: 'Cartons de déménagement rongés, palettes souillées, odeur musquée dans un box fermé depuis des mois. Postes verrouillés et numérotés le long des murs, bas de portes doublés d’une brosse, puis conseils de stockage : bacs fermés plutôt que cartons posés au sol.' },
      { t: 'La boulangerie ou le restaurant du centre', x: 'Pour une boutique alimentaire, le règlement européen 852/2004 exige des mesures contre les nuisibles qu’il faut pouvoir montrer. Chaque piège reçoit un numéro, chaque visite une ligne dans le registre, et l’attestation est prête pour l’inspecteur ; nous passons avant l’ouverture ou une fois le rideau baissé.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Alfortville : qui paie le traitement, du bailleur au syndic ?',
    paras: [
      'Wikipédia compte **30,6 %** d’habitants propriétaires de leur logement à Alfortville en 2020. Pour les locataires, l’article 6 de la loi du 6 juillet 1989 oblige le bailleur à livrer un logement sans infestation de nuisibles ni de parasites ; pour service-public.fr, un logement décent est un logement sans animaux nuisibles. Des souris dès l’entrée dans les lieux ? Écrivez au propriétaire, photos datées à l’appui.',
      'En copropriété comme en résidence sociale, caves, parkings, gaines et locaux à poubelles appartiennent aux parties communes : c’est au syndic ou au bailleur de commander leur traitement, dont le coût figure parmi les charges récupérables selon service-public.fr. Traiter votre seul logement pendant que la cave reste peuplée ne protège pas longtemps.',
      'Propriétaire d’une maison, vous décidez et financez seul ; commerçant ou gestionnaire d’entrepôt, il faut pouvoir prouver les mesures prises. C’est le rôle de notre attestation, qui liste les entrées trouvées, les zones traitées et le matériel posé. Pour aller plus loin : [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour chasser les souris d’un appartement alfortvillais ?', a: 'À partir de **120 € TTC** pour un appartement. Pour une maison de brique avec cave, une boutique, un entrepôt ou des parties communes, nous établissons un devis gratuit sur photos ou après visite ; vous connaissez la somme avant le début du traitement ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Venez-vous en urgence le soir ou le dimanche à Alfortville ?', a: 'Oui, sept jours sur sept : en soirée, le samedi comme le dimanche. Appelez ou écrivez-nous sur WhatsApp : vous aurez un horaire et un tarif sans délai.' },
    { q: 'Toute la ville est inondable : les crues font-elles entrer les souris chez moi ?', a: 'Une montée des eaux chasse les rongeurs des caves et des terrains bas vers les rez-de-chaussée et les étages. Après une crue ou de fortes pluies, inspectez cave, box et local poubelles, jetez les cartons détrempés qui pourraient servir de nid, et signalez toute trace au syndic.' },
    { q: 'J’habite une maison de la villa Saint-Louis ou d’une autre cité ouvrière : pourquoi les souris reviennent-elles ?', a: 'Parce que les maisons mitoyennes partagent des murs, parfois des combles ou des caves : la souris passe ainsi d’une maison à la suivante. Pour que le traitement tienne, il faut repérer ces passages et les fermer au mortier ou au treillis métallique. L’idéal est d’agir en même temps que le voisin, pour ne pas simplement déplacer le problème.' },
    { q: 'Chantereine ou Grand Ensemble : à qui signaler des souris dans les caves de mon immeuble ?', a: 'Au bailleur ou au syndic, par écrit et photos à l’appui, car la cave est une partie commune. Videz votre cave des papiers, vêtements et cartons qui pourraient servir de nid. Seul un traitement de tout le sous-sol empêche les souris de remonter par les gaines.' },
    { q: 'Le chantier du Grand Ensemble ou celui de la future gare du Vert de Maisons peut-il amener des souris dans mon immeuble ?', a: 'Démolitions et terrassements dérangent les rongeurs installés dans les vieux bâtiments et dans le sol, qui cherchent un abri tout proche. Faites contrôler soupiraux et seuils pendant les travaux, et prévenez le syndic dès les premières crottes.' },
    { q: 'Ma maison au bord de la Seine a une cave ancienne : comment la protéger des souris ?', a: 'Une porte de cave bien ajustée, un soupirail protégé par un grillage à mailles de 6 mm, des joints refaits au mortier. Évitez la paille de fer : elle rouille (université de Californie), d’autant plus vite dans une cave humide. Treillis de cuivre ou fibre d’inox tiennent mieux.' },
    { q: 'Je loue un box dans un entrepôt de stockage au sud de la ville : que faire contre les souris ?', a: 'Remplacez les cartons posés au sol par des bacs en plastique fermés, ne stockez ni denrées ni graines, et surélevez textiles et matelas. Signalez les traces au gestionnaire du site : un box isolé se traite mal si les couloirs voisins ne le sont pas.' },
    { q: 'Boucherie, boulangerie ou épicerie du centre d’Alfortville : que dois-je prouver contre les souris ?', a: 'Qu’une lutte organisée existe : le règlement (CE) 852/2004 l’exige de toute entreprise du secteur alimentaire. Concrètement, un plan des pièges numérotés, des contrôles datés et une attestation à présenter. Nos visites ont lieu hors des heures d’ouverture.' },
    { q: 'Je travaille dans un bureau près du métro École vétérinaire : des souris dans le faux plafond, est-ce grave ?', a: 'Oui, à cause des câbles : les souris attaquent la gaine des fils, et l’université de Californie y voit un risque d’incendie. Le traitement se fait hors des heures de travail : dalles soulevées, pièges posés au-dessus, goulottes et passages de câbles refermés.' },
    { q: 'Puis-je relâcher sur le quai de Seine une souris capturée vivante ?', a: 'Ce n’est pas une bonne idée : une souris libérée à moins de 800 mètres environ peut retrouver son chemin (université de Californie), et les quais sont bordés d’immeubles. Avec un piège vivant, bouchez les passages juste après la capture.' },
    { q: 'Mon futur appartement est resté vide plusieurs mois : faut-il vérifier la présence de souris avant d’emménager ?', a: 'C’est prudent. Alfortville compte **8,1 % de logements vacants** (Wikipédia, 2020), et un appartement fermé est un refuge calme pour une souris. Regardez placards, dessous d’évier et plinthes : des crottes de 3 à 6 mm signent sa présence. Si vous en trouvez, faites-les noter dans l’état des lieux.' },
    { q: 'Je n’ai aperçu qu’une souris mais je trouve des crottes partout : y en a-t-il plusieurs ?', a: 'Pas forcément : un seul animal produit 50 à 75 crottes par jour (université du Nebraska), donc des traces abondantes ne prouvent pas une colonie. Mais la reproduction est rapide, avec 5 à 10 portées par an selon l’université de Californie. L’inspection tranche, d’après les nids et les premières captures.' },
    { q: 'Des bruits la nuit dans le doublage de ma chambre : la souris vit-elle dans le mur ?', a: 'C’est possible : l’isolant des doublages lui fournit un nid au calme, et elle bouge surtout la nuit (université du Nebraska). Nous repérons ses sorties (pied de cloison, passage de gaine, plinthe décollée) pour y placer les pièges. Plus de détails : [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons).' },
    { q: 'Comment nettoyer une cave pleine de crottes de souris ?', a: 'Ouvrez et laissez l’air circuler une demi-heure, gants aux mains. Mouillez les crottes avec un mélange d’une part d’eau de Javel pour neuf parts d’eau, attendez cinq minutes, ramassez au papier absorbant et fermez le sac avant de le jeter. Balai et aspirateur à sec sont proscrits par les CDC américains. Sur le risque de leptospirose : [notre article](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Après le traitement, où laisser un piège témoin dans mon appartement ?', a: 'Contre un mur, sur un trajet que la souris empruntait : derrière le réfrigérateur, sous l’évier, au pied de la porte de cave. Une capture trahit un retour, à nous signaler pendant la garantie. Nos conseils de placement : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Les granulés achetés en grande surface peuvent-ils suffire ?', a: 'Semés dans les placards, ils restent à la portée des enfants et des animaux. Nos postes d’appâtage sont fermés à clé et posés par un technicien Certibiocide ; surtout, nous cherchons le nid et fermons les passages, ce qu’aucun produit ne fait. Quant aux ultrasons, leur intérêt reste très limité selon l’université de Californie ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)).' },
    { q: 'Combien de visites faut-il pour se débarrasser des souris ?', a: 'Cela varie avec le nombre d’animaux et d’entrées. Un piège peut capturer dès la première nuit ; l’appât d’un poste demande, lui, plusieurs jours (université de Californie). Lors du contrôle, nous vérifions que plus rien n’est pris ni consommé, et nous revenons si besoin. Les trous bouchés, eux, barrent la route aux suivantes.' },
    { q: 'Quelles communes autour d’Alfortville couvrez-vous aussi ?', a: 'Toutes celles qui la bordent : [Charenton-le-Pont](/souris/charenton-le-pont), séparée par la Marne, [Maisons-Alfort](/souris/maisons-alfort) au-delà de la voie ferrée, [Créteil](/souris/creteil) et [Choisy-le-Roi](/souris/choisy-le-roi) au sud, [Ivry-sur-Seine](/souris/ivry-sur-seine) et [Vitry-sur-Seine](/souris/vitry-sur-seine) en face, rive gauche, ainsi que le reste du [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Une souris réapparaît après le traitement : que prévoit la garantie, et comment obtenir un devis ?', a: 'Pendant un an, toute réapparition dans les pièces traitées nous fait revenir : constat, recherche de l’entrée oubliée, nouveau traitement. Pour le devis, gratuit, un appel au **07 68 07 72 19** ou une photo envoyée sur WhatsApp suffit ; un véhicule sans marquage est possible si vous tenez à la discrétion.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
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
      titre: 'Souris à Alfortville (94140) : sept repères avant d’appeler',
      points: [
        '**120 € TTC minimum** pour un appartement ; devis gratuit pour une maison, une boutique, un box ou des parties communes ([tarifs](/tarifs/deratisation)).',
        '**Une commune entièrement inondable** : après une crue, caves et rez-de-chaussée sont à surveiller.',
        '**85,4 % d’appartements** : la souris emprunte gaines, colonnes et sous-sols.',
        '**Maisons mitoyennes** des cités ouvrières : les murs partagés se contrôlent un à un.',
        '**6 mm suffisent** : chaque entrée trouvée est fermée une fois les captures terminées.',
        '**Pièges, plaques, postes fermés à clé**, ou piège Ekomille sans raticide.',
        '**Tous les jours**, y compris le soir et le week-end ; techniciens Certibiocide, attestation remise, un an de garantie.',
      ],
    },
    barometre: 'Chaque donnée chiffrée de cette page renvoie à un organisme public ou universitaire (Californie, Nebraska, Santé publique France, Insee) ou à Wikipédia ; la liste figure en bas de page. Notre méthode générale : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Pour suivre une capture réelle de bout en bout : [notre intervention à la plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Pour un studio meublé loué à la nuitée : [une souris dans une location courte durée](/blog/souris-airbnb-saint-maur-des-fosses).',
    methodes: {
      titre: 'Contre les souris à Alfortville : quel matériel pour quel lieu ?',
      intro: 'Cave inondable, faux plafond ou box de stockage : notre dératiseur adapte le matériel d’élimination des souris au lieu.',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Disposés par deux le long des murs, à 3 mètres d’écart au plus. Les versions connectées préviennent dès qu’une capture a lieu : pratique pour un entrepôt ou un parking peu visité.' },
        { t: 'Plaques engluées', x: 'À plat au pied des parois, sur les passages repérés, hors d’atteinte des enfants et des animaux, et relevées à chaque visite.' },
        { t: 'Postes d’appâtage verrouillés', x: 'Un biocide réservé aux professionnels, enfermé dans un boîtier à clé, installé par un technicien titulaire du **Certibiocide** ; il faut plusieurs jours pour que l’appât fasse effet.' },
        { t: 'Ekomille, la capture sans raticide', x: 'Ce [piège multicapture](/services/deratisation-ecologique) retient plusieurs rongeurs sans produit : une option pour une école, une crèche ou une maison avec chat et chien.' },
        { t: 'Fermer les entrées', x: 'Mortier, treillis de cuivre, fibre d’inox ou grillage à mailles de 6 mm (université du Nebraska), faute de quoi la place libérée attire une nouvelle souris.' },
      ],
    },
    pourquoi: {
      titre: 'Alfortville : ce que notre société de dératisation vous apporte contre les souris',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Un appartement démarre à 120 € TTC, et tout autre lieu reçoit un devis gratuit, établi sur photo ou au téléphone.' },
        { t: 'La recherche du nid avant tout', x: 'Notre dératiseur lit les traces pour localiser le gîte, les trajets et la source de nourriture.' },
        { t: 'Une certification obligatoire', x: 'Le Certibiocide est exigé pour employer les biocides professionnels ; tous nos techniciens le détiennent.' },
        { t: 'Des entrées refermées', x: 'Nous rebouchons ce que nous trouvons : c’est ce qui empêche la souris suivante d’entrer.' },
        { t: 'Un document pour vos démarches', x: 'L’attestation liste entrées, zones traitées et matériel, à montrer au bailleur, au syndic ou à l’inspecteur.' },
        { t: 'Une équipe proche, même en urgence', x: 'Depuis Saint-Maurice, 7 jours sur 7, en véhicule banalisé si vous le souhaitez.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Alfortville : les gestes qui aident, ceux qui nuisent',
      faire: [
        'Mettre à l’abri pâtes, riz, céréales et nourriture animale dans du **verre ou du métal**.',
        'Jeter les **cartons détrempés** de la cave après une période de pluie.',
        'Prendre en photo quelques **crottes**, une pièce de monnaie posée à côté.',
        'Repérer les **pièces et les heures** où la souris se manifeste.',
        'Libérer l’accès au **dessous de l’évier**, aux coffrages et à la cave.',
      ],
      eviter: [
        'Aspirer ou balayer les crottes **à sec**.',
        'Boucher les trous **avant notre venue** : nous en avons besoin pour comprendre le trajet.',
        'Disperser des **appâts achetés en magasin** là où passent enfants et animaux.',
        'Oublier **pain et fruits** sur le plan de travail pendant la nuit.',
        'Relâcher une souris capturée **sur le quai** voisin.',
      ],
      note: 'La souris vient de traverser votre cuisine sous vos yeux ? Lisez [que faire face à une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Le tarif alfortvillais dépend de trois choses : le type de lieu (appartement, maison de brique avec cave, commerce, box ou entrepôt, parties communes), la surface touchée et le nombre d’entrées à boucher. Comptez dès 120 € TTC pour un appartement ; le reste se chiffre sur devis gratuit.',
    garantie: {
      titre: 'Une souris revient à Alfortville après le traitement : la garantie joue un an',
      paras: [
        'Un retour de souris s’explique en général par une entrée restée ouverte : mur mitoyen non traité, gaine commune, soupirail abîmé après une crue, cave voisine laissée en l’état.',
        'Pendant **douze mois**, nous revenons constater, localisons l’entrée et traitons à nouveau les zones du devis. Quand le problème vient des parties communes ou d’un voisin, notre rapport écrit vous sert pour saisir le syndic, le bailleur ou le propriétaire voisin.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux, entrepôts et résidences d’Alfortville : un suivi contre les souris',
      intro: 'Denrées jetées, câbles abîmés, inspection ratée : pour un professionnel, une souris se paie cher. Le rythme des visites suit votre activité.',
      items: [
        { t: 'Commerces de bouche et restaurants', x: 'Postes numérotés, registre des contrôles, attestation pour l’inspection, visites hors service (règlement 852/2004).' },
        { t: 'Bureaux du quartier Marne', x: 'Faux plafonds, goulottes et cuisines d’étage traités en dehors des heures de travail.' },
        { t: 'Entrepôts et boxes de la zone sud', x: 'Postes le long des murs et des quais de chargement, pièges connectés, conseils de stockage.' },
        { t: 'Bailleurs et syndics', x: 'Caves, parkings et locaux poubelles traités ensemble, avec un compte rendu bâtiment par bâtiment.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder son logement d’Alfortville à l’abri des souris',
      items: [
        { t: 'Après chaque crue', x: 'Faites le tour de la cave : cartons mouillés à jeter, soupiraux et grilles à vérifier, fissures nouvelles à reboucher.' },
        { t: 'Les murs mitoyens', x: 'Dans une maison de brique, surveillez les jonctions avec le voisin, au grenier comme à la cave.' },
        { t: 'La cuisine', x: 'Boîtes hermétiques, miettes ramassées le soir, poubelle fermée et sortie chaque jour.' },
        { t: 'La cave et le box', x: 'Rangez sur des étagères, dans des bacs à couvercle, et ne laissez rien à même le sol.' },
        { t: 'Le piège témoin', x: 'Un piège laissé contre un mur, derrière l’électroménager ou à la cave, signale aussitôt une récidive.' },
      ],
    },
    urgence: {
      titre: 'Souris en urgence à Alfortville (94140) : un exterminateur 7 jours sur 7',
      paras: [
        'Crottes dans la réserve d’une boulangerie la veille d’un contrôle, souris aperçue près du lit d’un nourrisson, fils grignotés derrière un tableau électrique : ces **urgences** passent avant le reste, le soir et le week-end compris.',
        'Un appel au **07 68 07 72 19**, ou une photo sur WhatsApp, et vous obtenez prix et horaire dans la foulée. Notre technicien part de Saint-Maurice équipé pour capturer et reboucher, afin que l’élimination commence dès la première visite.',
      ],
    },
    mairieNote: 'Dans un immeuble alfortvillais, le premier interlocuteur reste le syndic ou le bailleur. Rongeurs sur un quai, dans un square ou sur la chaussée : prévenez la mairie d’Alfortville, qui peut aussi intervenir au titre de l’hygiène si un logement voisin laisse la situation se dégrader.',
  },
}
export default fiche
