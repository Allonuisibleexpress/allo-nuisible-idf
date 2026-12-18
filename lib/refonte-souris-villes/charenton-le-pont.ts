import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Charenton-le-Pont : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/charenton-le-pont.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94018', 'Charenton-le-Pont')
const WIKI_CHARENTON = wiki('Charenton-le-Pont', 'logement, quartiers, transports, carrières, histoire')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'À Charenton-le-Pont, 97,8 % des logements sont des appartements, d’après Wikipédia. La souris domestique y voyage donc à la verticale, de la cave au dernier étage, par les gaines et les colonnes. Notre équipe, installée à Saint-Maurice, la commune voisine, remonte ce réseau jusqu’au nid, piège, puis referme chaque passage.',
  societe: {
    titre: 'Société de dératisation à Charenton-le-Pont (94220) : une ville d’appartements, des souris à tous les étages',
    paras: [
      'Charenton-le-Pont tient sur **1,85 km²**, l’une des plus petites surfaces du Val-de-Marne, et y loge **28 830 habitants** (Insee). Cela donne plus de **15 500 habitants au km²** et une commune entièrement urbanisée, calée entre le **bois de Vincennes** au nord et la confluence de la **Seine** et de la **Marne** au sud. La tranchée du chemin de fer, ouverte en 1848, la coupe en deux ; l’**A4**, large de dix voies depuis le début des années 1970, la sépare des deux cours d’eau (Wikipédia).',
      'Pour une souris, ce tissu serré est une aubaine. En 2021, **97,8 %** des logements étaient des appartements, et **1,7 %** seulement des maisons. Les immeubles partagent caves, parkings, locaux à déchets, colonnes d’eau et gaines électriques : un réseau continu où l’animal, qui passe par un trou de **6 mm** (université de Californie), circule sans jamais sortir. Une souris aperçue au quatrième étage peut très bien nicher dans une cloison du troisième. Notre **société de dératisation** raisonne donc à l’échelle de l’immeuble, pas seulement du logement.',
      'Nous sommes installés à **Saint-Maurice**, juste à l’est : nos techniciens **Certibiocide** passent à Charenton chaque jour, en soirée et le week-end aussi, urgence comprise. Rats des quais et des égouts : [dératisation à Charenton-le-Pont](/deratisation/charenton-le-pont). Petits insectes sautant sur le chien ou le canapé : [puces à Charenton-le-Pont](/puces/charenton-le-pont). Blattes dans la cuisine : [cafards à Charenton-le-Pont](/cafards/charenton-le-pont).',
    ],
  },
  chiffres: [
    { valeur: '15 585 hab/km²', texte: 'd’après l’Insee : des immeubles serrés les uns contre les autres, qui partagent sous-sols et colonnes techniques de la cave au toit.', source: GEO },
    { valeur: '97,8 %', texte: 'des logements recensés en 2021 étaient des appartements, selon Wikipédia : la souris s’y déplace surtout à l’intérieur des bâtiments, d’étage en étage.', source: WIKI_CHARENTON },
    { valeur: '7,8 %', texte: 'de logements vacants en 2021 (Wikipédia) : un appartement inoccupé, sans bruit ni ménage, laisse à une souris tout le loisir de s’installer, puis de visiter les voisins.', source: WIKI_CHARENTON },
    { valeur: '6 mm', texte: 'suffisent pour qu’une souris se glisse dans un logement (université de Californie) : un interstice autour d’une canalisation, dans une gaine palière, lui ouvre la voie.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Charenton-le-Pont : du bois de Vincennes à la confluence, cinq secteurs à surveiller',
    intro: 'Officiellement, Charenton compte cinq quartiers : **Pont**, **Pasteur**, **Valmy**, **Centre** et **Bercy** (Wikipédia). Pour parler des souris, nous suivons plutôt le terrain : les quais de la Marne, le vieux centre posé sur ses carrières, Bercy et ses grands axes, la lisière du bois, et Conflans au-dessus de la confluence.',
    zones: [
      {
        nom: 'Le Pont et les quais de la Marne',
        texte: 'Au sud, le **Pont** tient son nom de l’ouvrage qui franchit la Marne, l’un des plus anciens passages vers Paris : le bourg du Pont vivait déjà de ses auberges et de ses débits de boisson il y a plusieurs siècles (Wikipédia). Aujourd’hui, des immeubles bordent le quai, séparés de l’eau par l’autoroute. Les berges restent l’affaire du rat ; la souris, elle, s’installe dans les sous-sols, les locaux à ordures et les réserves des rez-de-chaussée, puis monte par les colonnes. Notre premier geste : vérifier la taille des crottes, pour ne pas traiter une souris comme un rat, ni l’inverse.',
        photo: photoVille('charenton-le-pont', 'marne-passerelle.jpg', 'La Marne, un pont et les immeubles du quai, vus de la passerelle qui relie Alfortville à Charenton', 'Les **immeubles du quai**, vus de la passerelle d’Alfortville : entre l’eau et les logements, caves et réserves de rez-de-chaussée sont le premier refuge des souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marne_vue_depuis_Passerelle_Alfortville_Charenton_Pont_6.jpg'),
      },
      {
        nom: 'Le Centre et l’ancien bourg des Carrières',
        texte: 'Le nom de Charenton viendrait d’un radical ancien signifiant « pierre », en souvenir de la pierre de liais extraite au **bourg des Carrières** (Wikipédia). Le sous-sol garde la mémoire de ces vides : des travaux de comblement ont encore eu lieu en 2021 sous le square Jules-Noël. Groupé autour de l’hôtel de ville et de l’église, le centre a conservé un ensemble d’immeubles anciens cohérent, avec caves profondes et vieux murs. La souris y profite des joints dégradés, des passages de canalisations et des planchers anciens. Dans ce bâti, le traitement se termine par un rebouchage adapté à la maçonnerie, mortier ou inox en fibre.',
        photo: photoVille('charenton-le-pont', 'comblement-carrieres.jpg', 'Panneau annonçant le comblement des anciennes carrières sous le square Jules-Noël', 'Le **comblement des carrières** sous le square Jules-Noël : un rappel que le centre de Charenton repose sur un sous-sol creusé, aux caves anciennes et profondes.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Travaux_de_comblement_de_carri%C3%A8res_sous_l%27ancien_S%C3%A9jour_du_Roi.jpg'),
      },
      {
        nom: 'Bercy, l’A4 et le centre commercial',
        texte: 'Côté ouest, **Bercy** s’est développé autour du centre commercial **Bercy 2** et de l’**autoroute A4**, sur d’anciennes zones d’entrepôts ; une ancienne gare de marchandises y sert aujourd’hui de voies de garage et de centre d’entretien des TGV. Immeubles de grande hauteur, parkings souterrains, restaurants : la souris dispose ici de vastes volumes techniques que personne ne visite. Pour une copropriété ou un commerce, nous posons des postes numérotés dans les parkings et les réserves, tenons un registre et remettons une attestation. Le quartier doit encore évoluer avec la restructuration prévue du centre commercial.',
        photo: photoVille('charenton-le-pont', 'autoroute-a4.jpg', 'Les voies de l’autoroute A4 traversant Charenton-le-Pont', 'L’**A4** à Charenton : dix voies entre la ville et les rivières, bordées de talus et d’ouvrages où les rongeurs trouvent refuge.', 'FrancoisFC', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Charenton_A4.jpg'),
      },
      {
        nom: 'Valmy et l’avenue de Gravelle, face au bois',
        texte: 'Tout au nord, la lisière du **bois de Vincennes** est suivie par l’**avenue de Gravelle**, qui passe par **Valmy** et le **Centre**. Wikipédia y relève une rare variété d’architectures, de l’art déco au néo-Renaissance flamande, entre hôtels particuliers et immeubles. Depuis le bois, de petits rongeurs viennent rôder près des locaux à poubelles et des soupiraux. Les rares maisons de la ville ont jardin, cave ou dépendance : la souris y entre par le bas, comme dans n’importe quel pavillon. Le traitement couvre alors le pourtour du bâtiment, les sous-sols et les accès de service, que nous fermons au grillage fin.',
        photo: photoVille('charenton-le-pont', 'rue-du-parc.jpg', 'Maison ancienne à persiennes et lucarne, derrière son mur de clôture, rue du Parc', 'Une **maison ancienne de la rue du Parc**, derrière son mur : dans une ville faite à 97,8 % d’appartements, ces maisons rares se protègent comme des pavillons, par le soupirail et le seuil.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Parc_5_rue_Labouret.jpg'),
      },
      {
        nom: 'Conflans, au-dessus de la confluence',
        texte: '**Conflans**, l’ancien village qui dominait la rencontre de la Seine et de la Marne, ne comptait que 87 habitants en 1830 (Wikipédia). Le **parc de Conflans**, avec ses escaliers et ses massifs arborés, en garde le nom. Pentes plantées, murets et massifs touffus abritent de petits rongeurs à quelques pas des résidences. Ici, ce sont les rez-de-chaussée et les caves qui reçoivent les visites : nous y combinons pièges de surveillance et rebouchage des grilles et des passages de câbles.',
        photo: photoVille('charenton-le-pont', 'allee-parc-de-conflans.jpg', 'Allée en pente bordée d’arbustes dans le parc de Conflans, à Charenton-le-Pont', 'Une **allée du parc de Conflans** : arbustes et pentes plantées offrent des abris aux petits rongeurs, à quelques mètres des rez-de-chaussée voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Conflans_-_Charenton-le-Pont_(FR94)_-_2021-01-03_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître la souris domestique à Charenton-le-Pont : 4 photos, 4 indices',
    intro: 'Dans un appartement, on entend la souris avant de la voir : c’est la nuit, en début et en fin de nuit surtout, qu’elle s’active (université du Nebraska). Grattements dans une cloison, sachet éventré, petites crottes noires : voici de quoi confirmer le diagnostic avant de demander un traitement.',
    items: [
      {
        nom: 'Une souris grise de 11 à 30 grammes',
        texte: 'Légère (**11 à 30 g**, Wikipédia) et longue de **13 à 18 cm**, queue de **7,5 à 10 cm** comprise (université de Californie), elle se faufile partout et saute à **25 cm** environ (université du Nebraska). Rien d’étonnant à la retrouver sur un plan de travail ou derrière un meuble haut. Rat ou souris ? Les différences sont détaillées ici : [rat ou souris, comment les reconnaître](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, hôte indésirable des cuisines charentonnaises, du quartier du Pont à l’avenue de Gravelle.' },
      },
      {
        nom: 'Ses crottes, un repère fiable',
        texte: 'Noires, fines, de **3 à 6 mm** : une souris en sème **50 à 75 par jour** d’après l’université du Nebraska, le long des plinthes, derrière l’évier, dans le tiroir à couverts. Jamais à mains nues : Santé publique France l’inclut dans la liste des rongeurs qui peuvent porter la **leptospirose**, et l’université de Californie évoque aussi la **salmonellose** ([distinguer les crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Deux pièces de monnaie à côté de **crottes de souris**, pour l’échelle : la photo qui nous permet de confirmer l’espèce sans nous déplacer.' },
      },
      {
        nom: 'Le placard grignoté',
        texte: 'Sachets de pâtes percés, emballages rongés aux angles, confettis de papier et cette **odeur musquée** caractéristique : la souris a trouvé un garde-manger. Le nid n’est pas loin, fait de fibres de papier, d’isolant ou de tissu, dans un doublage, un coffrage de salle de bains ou derrière le four ([souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au pied d’une cloison**, au fond d’un placard : dans un appartement de Charenton, la cloison mitoyenne peut cacher le nid.' },
      },
      {
        nom: 'L’interstice, porte d’entrée',
        texte: 'Toute ouverture de **6 mm** ou plus laisse passer une souris (université de Californie) : fourreau électrique dans une gaine palière, jour sous une porte de cave, trappe de visite mal ajustée, joint fissuré au pied d’un mur ancien. Pour colmater durablement, l’université du Nebraska cite quatre matériaux : un treillis en **cuivre**, de la fibre **inox**, du grillage maillé à **6 mm**, du **mortier** ([les points d’entrée des souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Lovée dans une fente de maçonnerie, une **souris** se met à couvert : dans le vieux centre de Charenton, les murs anciens offrent ce genre de cachette.' },
      },
    ],
  },
  local: {
    titre: 'Charenton-le-Pont et ses souris : ville verticale, sous-sol creusé, grands axes',
    paras: [
      'À Charenton, la question n’est pas « par où la souris entre-t-elle dans la maison ? », mais « par où circule-t-elle dans l’immeuble ? ». La ville vit au-dessus de caves, de parkings et de colonnes techniques communes. Une souris installée au sous-sol monte par la gaine des colonnes d’eau, ressort sous un évier, redescend. En règle générale, elle reste à 9 mètres de son nid au plus, selon l’université de Californie : celle qui visite votre cuisine loge donc dans votre cloison, chez le voisin ou dans la gaine palière. C’est pourquoi nous inspectons les parties communes en même temps que le logement.',
      'En 2021, 7,8 % des logements de la commune étaient vacants (Wikipédia). Un appartement fermé depuis des mois, sans occupant pour remarquer les crottes, peut abriter une petite colonie avant que les voisins ne s’en aperçoivent. Le climat de la commune, océanique altéré aux hivers froids selon Météo-France, pousse les souris vers ces abris tempérés. Et elles se multiplient vite : une gestation de 18 à 21 jours, jusqu’à **10 portées** dans l’année, des petits capables de se reproduire au bout de 5 ou 6 semaines, d’après l’université de Californie. Signaler au syndic un logement vide d’où partent des traces, c’est gagner du temps pour tout l’immeuble.',
      'De grandes infrastructures découpent la ville : la tranchée des voies ferrées issues de la gare de Lyon, enjambée par des ponts et des passerelles, l’A4 le long des rivières, le boulevard périphérique au nord. Talus, murs de soutènement et ouvrages de béton offrent aux rongeurs des refuges au cœur même de la ville. Côté transports, la ligne 8 (stations Liberté et Charenton-Écoles), le tramway T3a tout proche, à la porte de Charenton, et les bus amènent un passage continu, avec ce qui l’accompagne : commerces, restaurants, livraisons, cartons.',
      'Le commerce est une vieille histoire ici : le bourg du Pont accueillait auberges et débits de boisson, et le Séjour du Roi, en aval, disposait d’écuries pour 50 chevaux (Wikipédia). Les restaurants et commerces de bouche d’aujourd’hui, du centre ancien à Bercy 2, restent les lieux où une souris trouve le plus à manger. Le règlement (CE) 852/2004 oblige leurs exploitants à organiser la lutte contre les nuisibles ; concrètement, cela donne un dispositif numéroté, un registre et une attestation, avec des visites hors service.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Charenton-le-Pont (94220) : quatre étapes, du logement aux parties communes',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Envoyez sur WhatsApp une photo des crottes ou des dégâts, ou composez le **07 68 07 72 19** : après confirmation de l’espèce, vous recevez un prix avant tout déplacement. Comptez **dès 120 € TTC** en appartement ; commerce, maison ou parties communes se chiffrent sur devis ([nos prix](/tarifs/deratisation)).' },
      { t: 'L’inspection de l’immeuble', x: 'Dans le logement, le technicien examine le dessous de l’évier, les coffrages, les plinthes, l’arrière de l’électroménager et les faux plafonds. Avec l’accord du syndic ou du gardien, il descend aussi à la cave, au parking ou au local à poubelles pour comprendre d’où vient la souris. Chaque jour de 6 mm ou plus est consigné.' },
      { t: 'Les pièges et les postes', x: 'Le technicien installe des pièges mécaniques ou connectés **par deux**, avec **3 mètres** d’écart au maximum le long des murs (université de Californie), des plaques engluées là où la souris passe et des **postes d’appâtage** cadenassés avec un produit biocide réservé aux professionnels, dont l’action s’étale sur plusieurs jours. Sans raticide : [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Le bouchage et le contrôle', x: 'Les captures faites, nous fermons les passages : treillis métallique, fibre d’inox, grillage fin, mortier. Viennent ensuite le contrôle, puis un second passage selon ce que prévoit le devis. Votre attestation servira auprès du syndic, du bailleur ou d’un inspecteur ; la **garantie d’un an** s’applique aux lieux traités.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Charenton-le-Pont (94220) : cinq cas tirés de la vie en immeuble',
    cas: [
      { t: 'La cuisine du quatrième étage', x: 'Des crottes dans le tiroir à couverts, un sachet de riz percé : la souris ne vient pas de dehors mais de la gaine où passent les colonnes d’eau. Nous traitons la cuisine, refermons le pourtour des tuyaux sous l’évier et derrière le lave-vaisselle, et conseillons de prévenir le syndic pour faire contrôler la gaine sur toute sa hauteur.' },
      { t: 'Le parking d’une résidence de Bercy', x: 'Boxes encombrés, câbles qui montent vers les étages : postes verrouillés, numérotés et contrôlés visite après visite, puis rebouchage des fourreaux et des trappes. Si les crottes sont nettement plus grosses que celles d’une souris, c’est un rat : direction la [dératisation à Charenton-le-Pont](/deratisation/charenton-le-pont).' },
      { t: 'Le restaurant du centre ancien', x: 'Réserve en sous-sol, cave mitoyenne de la boutique voisine, cartons de livraison : la souris passe d’un commerce à l’autre. Dispositif numéroté, registre des contrôles et attestation pour l’inspection, interventions en dehors du service ; nous fermons aussi le passage entre les deux caves quand il existe.' },
      { t: 'L’appartement vide d’à côté', x: 'Les crottes apparaissent chez vous, mais le logement voisin est inoccupé depuis des mois. Nous traitons votre appartement, refermons les passages communs et rédigeons un constat à adresser au syndic ou au propriétaire du logement vacant : sans accès à ce logement, le problème risque de revenir.' },
      { t: 'La maison ancienne près du bois', x: 'Une des rares maisons de Charenton : garage, cave, jardin, et le bois de Vincennes pas loin. La souris entre par le soupirail ou le bas de la porte du garage. Traitement complet : inspection du sous-sol jusqu’au grenier, pièges au garage puis dans la cuisine, aérations protégées par un grillage fin, seuils de portes refaits.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Charenton-le-Pont : en copropriété, qui doit payer le traitement ?',
    paras: [
      'À Charenton, l’écrasante part des habitants vit en immeuble : la question du paiement se pose donc entre locataire, propriétaire et copropriété. En location, la loi du 6 juillet 1989, dans son article 6, exige du bailleur un logement dépourvu de nuisibles et de parasites, et service-public.fr fait de l’absence d’animaux nuisibles une condition de la décence du logement. Locataire, signalez les souris par écrit, photos datées jointes.',
      'Les sous-sols, parkings, locaux à poubelles et gaines appartiennent aux parties communes ; c’est au syndic ou au bailleur d’en commander la dératisation, une dépense rangée parmi les charges récupérables (service-public.fr). Dans une ville d’immeubles mitoyens, un voisin qui traite seul ne règle pas tout : prévenez le gestionnaire, il peut organiser un traitement de toute la colonne ou de tout le sous-sol.',
      'Commerçant ou restaurateur, vous devez pouvoir montrer ce que vous faites contre les nuisibles ; propriétaire d’une des rares maisons de la ville, vous décidez pour vous-même. Notre attestation précise les pièces visitées, les accès repérés et le matériel installé. Pour tout comprendre : [location, copropriété : qui règle la facture des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour un traitement contre les souris dans un appartement de Charenton-le-Pont ?', a: 'Pour un appartement, comptez à partir de **120 € TTC**, studio près de Charenton-Écoles comme grand logement de l’avenue de Gravelle. Commerce, maison ou parties communes : devis gratuit sur photo ou après visite, connu avant toute intervention ([tarifs dératisation](/tarifs/deratisation)).' },
    { q: 'Êtes-vous loin de Charenton-le-Pont ?', a: 'Non, nous sommes voisins : Saint-Maurice, où se trouve notre base, touche Charenton à l’est. Nos techniciens travaillent sept jours sur sept, tard le soir compris, et les visites de contrôle s’organisent facilement.' },
    { q: 'Une souris au dernier étage d’un immeuble du centre : d’où peut-elle venir ?', a: 'Du bas de l’immeuble, en général par l’intérieur : gaines techniques, colonnes d’eau, coffrages et cages d’escalier relient les sous-sols aux étages. Elle ressort par l’espace resté libre autour d’un tuyau. Nous refermons ces points chez vous et signalons au syndic la gaine concernée.' },
    { q: 'Les anciennes carrières sous le centre favorisent-elles les souris ?', a: 'Indirectement : elles rappellent que le centre repose sur un sous-sol ancien, avec des caves profondes et des murs aux joints fatigués. Ce sont ces caves, encombrées et peu visitées, qui servent d’abri. Rangez-les, signalez-les au syndic et faites reboucher les jours de plus de 6 mm.' },
    { q: 'Nous habitons près de Bercy 2 : le centre commercial attire-t-il les souris dans les immeubles voisins ?', a: 'Un grand pôle de commerces et de restaurants produit des déchets alimentaires et des cartons en quantité, et les parkings souterrains communiquent avec les bâtiments. Le risque existe si les locaux à déchets de votre résidence ferment mal. Faites vérifier portes, trappes et fourreaux du sous-sol ; nous traitons les parkings avec des postes fermés à clé.' },
    { q: 'Un logement vacant de mon immeuble semble abriter des souris : que faire ?', a: 'Prévenez le syndic par écrit, en décrivant ce que vous constatez (crottes sur le palier, bruits, odeur). Seul le propriétaire ou le gestionnaire peut donner accès au logement. En attendant, le traitement de votre appartement et le rebouchage des passages communs vous isolent.' },
    { q: 'Mon immeuble longe l’A4 : les talus de l’autoroute amènent-ils des rongeurs ?', a: 'Les talus et les ouvrages abritent des rongeurs, et un immeuble riverain doit surveiller ses soupiraux, ses portes de parking et ses locaux à poubelles. La souris cherche avant tout un accès au bâtiment : c’est là que portent le traitement et le rebouchage.' },
    { q: 'Une maison avec jardin près du bois de Vincennes : quelles précautions prendre ?', a: 'En lisière, les jardins reçoivent la visite des rongeurs du bois. Fermez les aérations et le bas des portes de garage, rangez graines et croquettes, éloignez le bois de chauffage de la façade. Un piège témoin au garage signale aussitôt une visite ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Je gère un restaurant dans le quartier du Pont : comment rester en règle ?', a: 'Le règlement (CE) 852/2004 vous impose des procédures contre les nuisibles, preuves à l’appui. Nous installons un dispositif numéroté dans la cuisine, la réserve et la salle, tenons le registre, remettons l’attestation et passons en dehors du service.' },
    { q: 'Puis-je relâcher une souris prise vivante au parc de Conflans ?', a: 'C’est déconseillé : l’université de Californie note qu’une souris lâchée à quelque 800 mètres de son point de capture peut le retrouver, et le parc est entouré d’immeubles. Si vous optez pour un piège vivant, faites aussi reboucher le passage qu’elle utilisait.' },
    { q: 'La tranchée du chemin de fer qui coupe la ville joue-t-elle un rôle ?', a: 'Ses talus et ses murs de soutènement offrent des abris à de petits rongeurs, au milieu des immeubles. Pour les résidences riveraines, la parade est la même qu’ailleurs : aucun jour supérieur à 6 mm au pied des façades, des locaux à déchets fermés, des caves rangées.' },
    { q: 'Rat ou souris : comment trancher sans attendre ?', a: 'Regardez les crottes. Celles de la souris mesurent 3 à 6 mm et s’accumulent vite (50 à 75 par jour, université du Nebraska) ; celles du rat sont bien plus grosses. Prenez-en une photo avec une pièce de monnaie et envoyez-la sur WhatsApp : nous identifions le rongeur gratuitement.' },
    { q: 'Comment nettoyer la cuisine après le passage des souris ?', a: 'Les centres américains de contrôle des maladies recommandent d’ouvrir les fenêtres 30 minutes, de porter des gants, puis d’imbiber crottes et souillures d’eau de Javel diluée à raison d’un volume pour neuf volumes d’eau. Après 5 minutes, essuyez avec du papier, à jeter dans un sac fermé. Pas de balai ni d’aspirateur ([leptospirose : se protéger](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris dans la chambre d’un nourrisson : intervenez-vous en urgence ?', a: 'Oui, et en priorité, y compris le soir et le week-end. Appelez-nous ou envoyez une photo : nous proposons un créneau. En attendant, gardez la porte fermée et ne ramassez pas les crottes sans gants.' },
    { q: 'Les souris rongent-elles les câbles électriques ?', a: 'Oui, et l’université de Californie rappelle que des fils rongés peuvent provoquer un incendie. En immeuble, gaines palières et faux plafonds sont les plus exposés. Notre inspection note les câbles endommagés et vous indique ceux qu’un électricien doit contrôler.' },
    { q: 'Un boîtier à ultrasons vaut-il l’achat ?', a: 'Rarement : l’université de Californie estime son utilité très limitée ([ultrasons : notre analyse](/blog/ultrasons-anti-rongeurs-efficaces)). Mieux vaut investir dans le rebouchage des passages, au cuivre, à l’inox ou au mortier.' },
    { q: 'Combien de temps dure le traitement contre les souris ?', a: 'Premières captures en quelques nuits avec les pièges ; plusieurs jours pour les appâts, d’après l’université de Californie. Le contrôle confirme l’arrêt des captures et des consommations, puis un second passage a lieu si besoin. Le rebouchage, lui, empêche de nouvelles souris d’entrer.' },
    { q: 'Faut-il prévenir les voisins avant votre intervention ?', a: 'Ce n’est pas obligatoire, mais utile en immeuble : si la souris circule par les gaines, un voisin non traité garde le problème. Un mot au syndic permet de coordonner. Nous venons avec un véhicule banalisé si vous préférez la discrétion.' },
    { q: 'Intervenez-vous dans les communes voisines de Charenton-le-Pont ?', a: 'Bien sûr, dans toutes les communes qui la bordent : [Saint-Maurice](/souris/saint-maurice), [Maisons-Alfort](/souris/maisons-alfort), [Alfortville](/souris/alfortville), [Ivry-sur-Seine](/souris/ivry-sur-seine) et, côté Paris, le [12e arrondissement](/souris/paris-12). Et pour le reste du département : [nos pages souris du Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que se passe-t-il si les souris reviennent à Charenton ?', a: 'Notre **garantie d’un an** joue sur les lieux traités : retour sur place, recherche de l’accès resté ouvert, nouveau traitement. Pour un devis gratuit : **07 68 07 72 19**, ou une photo sur WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_CHARENTON,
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
      titre: 'Souris à Charenton-le-Pont (94220) : l’essentiel en sept lignes',
      points: [
        '**Dès 120 € TTC** pour un appartement ; commerce, maison et parties communes sur devis gratuit ([prix](/tarifs/deratisation)).',
        '**Ville d’appartements** : la souris circule par les gaines et les colonnes, de la cave aux étages.',
        '**Un trou de 6 mm** lui suffit : nous refermons chaque passage trouvé.',
        '**Son nid est tout près** : chez vous, chez le voisin ou dans la gaine palière.',
        '**Caves, parkings, locaux à poubelles** : traitement à demander au syndic.',
        '**Restaurants et commerces** : dispositif numéroté, registre et attestation.',
        '**Certibiocide, 7j/7**, garantie d’un an, véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Taille, poids, crottes, reproduction : nos chiffres sur la souris viennent de sources publiques (Santé publique France, Wikipédia, universités du Nebraska et de Californie) ; ceux de Charenton, de l’Insee et de Wikipédia. Le détail de nos méthodes : [traitement des souris en Île-de-France](/services/souris).',
    interventionNote: 'Un cas réel, photos à l’appui : [une souris capturée à la plaque engluée dans le 11e](/blog/souris-plaque-engluee-paris-11). Des bruits dans le doublage ? Lisez [souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons).',
    methodes: {
      titre: 'Nos moyens contre les souris à Charenton-le-Pont, de la cuisine au parking',
      intro: 'Une gaine palière, un parking de Bercy et la réserve d’un restaurant du centre ont chacun leur outil. Voici ce que notre dératiseur emploie pour l’élimination des souris dans une ville d’immeubles.',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'Toujours par deux, au ras des murs, jamais à plus de 3 mètres d’écart. Le modèle connecté prévient d’une capture sans qu’il faille descendre au parking ou à la cave.' },
        { t: 'Plaques engluées', x: 'Plaquées contre la plinthe sur le trajet de la souris, vérifiées à chaque visite, réservées aux recoins inaccessibles aux enfants et aux animaux.' },
        { t: 'Postes d’appâtage cadenassés', x: 'Un technicien **Certibiocide** y dépose un appât biocide à usage professionnel, actif en plusieurs jours. Pour les sous-sols et les parkings de copropriété.' },
        { t: 'Multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans produit : une option pour une crèche, un jardin ou un foyer avec chat.' },
        { t: 'Rebouchage', x: 'L’étape qui fait durer le résultat, avec les quatre matériaux recommandés par l’université du Nebraska, du treillis de cuivre au mortier.' },
      ],
    },
    pourquoi: {
      titre: 'Charenton-le-Pont : ce que change une société de dératisation installée à côté',
      items: [
        { t: 'La proximité', x: 'Notre base de Saint-Maurice touche Charenton : contrôles et retours sous garantie sans délai d’organisation.' },
        { t: 'Le prix d’avance', x: 'Le tarif sur photo, avant de venir : à partir de 120 € TTC pour un appartement.' },
        { t: 'L’enquête dans l’immeuble', x: 'Un dératiseur qui regarde aussi les gaines, la cave et le parking, pas seulement la cuisine.' },
        { t: 'La certification', x: 'Techniciens Certibiocide, seuls habilités aux biocides professionnels.' },
        { t: 'Le rebouchage', x: 'Chaque passage trouvé est refermé, pour que d’autres souris ne prennent pas la relève.' },
        { t: 'Les justificatifs', x: 'Une attestation utile face au syndic, au propriétaire ou au contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant notre dératiseur à Charenton-le-Pont',
      faire: [
        'Mettre les aliments secs dans des **boîtes fermées en verre ou en métal**.',
        'Sortir les **déchets** chaque soir, jusqu’au local de l’immeuble.',
        'Photographier les **crottes** avec une pièce à côté.',
        'Noter **les bruits et leur horaire**, pièce par pièce.',
        'Prévenir le **gardien ou le syndic** pour l’accès à la cave et au parking.',
      ],
      eviter: [
        'Balayer ou aspirer les crottes **à sec**.',
        'Reboucher les trous **avant** le diagnostic.',
        'Disperser des **appâts achetés en magasin** dans les placards.',
        'Laisser **nourriture d’animal** et miettes accessibles la nuit.',
        'S’en remettre à un **appareil à ultrasons**.',
      ],
      note: 'Première souris aperçue ? Les gestes utiles sont dans [souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Le prix d’un traitement à Charenton-le-Pont varie selon le lieu (appartement, maison, commerce, parties communes), le nombre de pièces touchées et les passages à refermer : à partir de 120 € TTC pour un appartement ; devis gratuit dans les autres cas.',
    garantie: {
      titre: 'Si les souris reviennent à Charenton-le-Pont : la garantie d’un an',
      paras: [
        'Une souris qui revient a trouvé une faille : gaine commune mal fermée, logement voisin vacant, cave jamais traitée, interstice derrière un élément de cuisine fixé au mur.',
        'Douze mois durant, un retour dans les lieux couverts par le devis nous fait revenir : constat, recherche de l’accès, nouveau traitement. Lorsque la source est dans les parties communes, notre compte rendu vous sert à obtenir que le syndic intervienne.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, bureaux et copropriétés de Charenton-le-Pont : surveiller les souris toute l’année',
      intro: 'Marchandises jetées, câbles rongés, contrôle d’hygiène qui tourne mal : une souris coûte cher à un professionnel. Notre suivi s’adapte à vos horaires.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Registre, attestation et postes numérotés conformes au règlement 852/2004, visites hors service.' },
        { t: 'Centre commercial et boutiques', x: 'Réserves, gaines et locaux à déchets surveillés selon un plan de pose.' },
        { t: 'Bureaux', x: 'Interventions le soir ou le week-end dans les faux plafonds et les goulottes.' },
        { t: 'Syndics et bailleurs', x: 'Sous-sols, parkings et colonnes couverts d’un seul tenant, compte rendu zone par zone.' },
      ],
    },
    prevention: {
      titre: 'Charenton-le-Pont : tenir les souris à distance après notre passage',
      items: [
        { t: 'Les gaines', x: 'Signalez au syndic toute trappe ou tout fourreau ouvert ; chez vous, gardez fermés les jours autour des tuyaux.' },
        { t: 'Les provisions', x: 'Contenants hermétiques, gamelles rangées le soir, aucun sac de croquettes au sol.' },
        { t: 'Les poubelles', x: 'Sacs noués, descendus chaque jour ; local à déchets fermé et propre.' },
        { t: 'La cave', x: 'Moins de cartons, des bacs fermés, rien de posé à même le sol.' },
        { t: 'Le piège témoin', x: 'Un piège contre le mur derrière le réfrigérateur révèle une nouvelle visite dès la première nuit.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Charenton-le-Pont (94220) : un exterminateur depuis la commune voisine',
      paras: [
        'Souris dans une chambre de bébé, crottes dans la cuisine d’un restaurant avant une inspection, câbles rongés dans une gaine palière : ces **urgences** passent avant le reste, soirs et week-ends compris.',
        'Il suffit d’un appel au **07 68 07 72 19** ou d’une photo envoyée sur WhatsApp pour fixer prix et horaire. Parti de Saint-Maurice, le technicien apporte pièges, postes sécurisés et de quoi reboucher : l’élimination démarre dès son arrivée.',
      ],
    },
    mairieNote: 'Dans les immeubles de Charenton-le-Pont, le syndic ou le bailleur est le premier à prévenir. Quand un appartement inoccupé ou un local délaissé alimente le problème et que son propriétaire ne réagit pas, la mairie peut être saisie pour une question d’hygiène et de salubrité.',
  },
}
export default fiche
