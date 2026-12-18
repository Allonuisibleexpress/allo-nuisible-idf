import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Saint-Mandé : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/saint-mande.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94067', 'Saint-Mandé')
const WIKI = wiki('Saint-Mandé', 'superficie, logement, chaussée de l’Étang, lac, transports, hôpital Bégin, histoire')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Moins d’un kilomètre carré, des immeubles serrés comme à Paris et, de l’autre côté de la chaussée de l’Étang, le lac et les grands arbres du bois de Vincennes : à Saint-Mandé, la souris passe de la lisière aux caves en quelques bonds. Nous localisons son nid, la piégeons, puis bouchons chaque fente de 6 mm qui lui sert de porte.',
  societe: {
    titre: 'Société de dératisation à Saint-Mandé (94160) : une petite commune très dense, au bord du bois',
    paras: [
      'Saint-Mandé tient sur **0,91 km²** (Insee) : Wikipédia la range au cinquième rang des plus petites communes d’Île-de-France par la superficie. Elle y loge pourtant **21 071 habitants**, soit **23 283 habitants au km²**, une densité parmi les plus fortes d’Europe. Cette exiguïté a une histoire : la commune a perdu le quartier du Bel-Air, annexé par Paris en 1860, puis le bois de Vincennes, rattaché à la capitale en 1929. Reste une ville d’immeubles, à **95,7 % d’appartements** pour **2,8 % de maisons** (Wikipédia, 2022).',
      'Pour une souris, cette configuration a deux conséquences. D’abord, tout se touche : caves, cours, murs mitoyens, colonnes de chauffage. Ensuite, la ville vit collée à un immense espace boisé, celui du **lac de Saint-Mandé** et du bois, d’où les rongeurs peuvent rejoindre les immeubles de lisière. Comme la souris domestique vit dans un rayon d’environ **9 mètres** autour de son nid, d’après l’université de Californie, elle n’a pas besoin d’aller loin : l’abri du bois ou la cave voisine lui suffisent. Notre **société de dératisation** cherche donc d’abord d’où elle vient.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice**, à quelques minutes par le bois, chaque jour de la semaine, le soir et le week-end compris. Pour un rongeur plus gros, voyez la [dératisation à Saint-Mandé](/deratisation/saint-mande) ; pour des piqûres après le passage d’un animal, les [puces à Saint-Mandé](/puces/saint-mande). Et lorsqu’un appartement déborde de papiers et d’objets où les souris s’installent, un [nettoyage Diogène à Saint-Mandé](/nettoyage-diogene/saint-mande) précède parfois la capture.',
    ],
  },
  chiffres: [
    { valeur: '23 283 hab/km²', texte: 'à Saint-Mandé d’après l’Insee : sur moins d’un kilomètre carré, chaque cave touche celle du voisin, et les souris en profitent pour passer d’une adresse à l’autre.', source: GEO },
    { valeur: '95,7 %', texte: 'des logements sont des appartements (Wikipédia, 2022) : la lutte contre les souris se joue ici en copropriété, dans les caves, les cours et les gaines.', source: WIKI },
    { valeur: '9 m', texte: 'à peu près : le rayon au-delà duquel une souris s’aventure rarement autour de son nid, selon l’université de Californie. Celle qui traverse votre salon loge donc à deux pas.', source: UC_IPM_SOURIS },
    { valeur: '3 à 6 mm', texte: 'pour une crotte de souris, d’après l’université du Nebraska ; le rat laisse des crottes nettement plus longues. Une photo avec une pièce de monnaie suffit pour faire la différence.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Saint-Mandé : du lac aux voies privées, cinq secteurs à inspecter',
    intro: 'Saint-Mandé est trop petite pour qu’on parle de grands quartiers, mais son paysage change vite : la rive du **lac** et la lisière, la **chaussée de l’Étang**, le centre autour de l’**avenue du Général-de-Gaulle**, les **villas** privées, et au nord la tranchée du **chemin de fer**. Chaque secteur a ses abris et ses accès.',
    zones: [
      {
        nom: 'Le lac de Saint-Mandé et la lisière du bois',
        texte: 'Le **lac de Saint-Mandé** appartient au bois de Vincennes, donc à Paris, mais il borde directement la commune. Pelouses, sous-bois, restes de pique-nique et pain jeté aux canards : un garde-manger permanent pour les rongeurs. Les souris qui y vivent ont une vie courte dehors (moins d’un an selon Wikipédia, contre deux à trois ans à l’abri) et cherchent la chaleur des caves les plus proches. Nous vérifions les **soupiraux**, les grilles et les bas de portes des immeubles qui font face au bois.',
        photo: photoVille('saint-mande', 'lac-canards.jpg', 'Canards et oies sur le lac de Saint-Mandé, un jour d’hiver', 'Le **lac de Saint-Mandé** en hiver : le pain lancé aux canards nourrit aussi les rongeurs de la lisière, à quelques mètres des premières caves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Saint_Mand%C3%A9_-_Paris_XII_(FR75)_-_2022-02-19_-_3.jpg'),
      },
      {
        nom: 'La chaussée de l’Étang, le long de l’ancien mur',
        texte: 'Après la construction en 1274 d’un mur d’enceinte destiné à agrandir le domaine de chasse royal, le village s’est rebâti le long de cette muraille et de son fossé, la « Chaussiée de l’Estanc » devenue **chaussée de l’Étang**. Elle longe aujourd’hui le bois à hauteur du lac : grands immeubles d’un côté, arbres de l’autre, et quelques bâtiments remarquables comme la **maison de garde** à colombages du n° 44 ou l’immeuble Art déco du 90 bis. Ces façades exposées au bois sont les premières visitées : caves, cours et locaux techniques s’y inspectent en priorité.',
        photo: photoVille('saint-mande', 'maison-de-garde-chaussee-etang.jpg', 'La maison de garde à colombages rouges et toit d’ardoise, 44 chaussée de l’Étang à Saint-Mandé', 'La **maison de garde** de la chaussée de l’Étang : face au bois, un bâti du XIXe siècle où chaque soupirail et chaque joint de pierre se contrôle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Garde_44_chauss%C3%A9e_%C3%89tang_St_Mand%C3%A9_1.jpg'),
      },
      {
        nom: 'Le centre : avenue du Général-de-Gaulle, ligne 1 et commerces',
        texte: 'L’**avenue du Général-de-Gaulle**, ancienne rue de la République, traverse la ville du nord au sud ; l’**avenue de Paris** la coupe d’est en ouest. Autour, les stations **Saint-Mandé** et **Bérault** de la ligne 1, l’**église Notre-Dame**, bâtie entre 1883 et 1885, et les commerces de bouche du centre. Restaurants, boulangeries et épiceries partagent des caves et des cours intérieures : une souris installée dans une réserve peut desservir plusieurs boutiques. Chez les commerçants, nous intervenons hors des heures d’ouverture.',
        photo: photoVille('saint-mande', 'eglise-notre-dame.jpg', 'Le clocher de pierre de l’église Notre-Dame de Saint-Mandé vu d’en bas, entre les arbres', 'L’**église Notre-Dame**, sur l’avenue du Général-de-Gaulle : autour, les réserves des commerces du centre partagent caves et cours où circulent les souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_-_Saint-Mand%C3%A9_(FR94)_-_2026-08-11_-_1.jpg'),
      },
      {
        nom: 'Les villas privées : Tourelle, Carnot et leurs immeubles',
        texte: 'La ville compte des **voies privées** étroites, comme la villa Carnot ou la villa de la Tourelle, ce dernier nom rappelant une tour de défense avancée du château de Vincennes. Dans ces impasses bordées d’immeubles, les entrées se font face à quelques mètres les unes des autres. Une souris qui s’installe dans le local à poubelles d’une villa visite vite toutes les entrées de la voie. Nous proposons alors un traitement commun, organisé avec le syndic ou l’association des riverains.',
        photo: photoVille('saint-mande', 'villa-carnot.jpg', 'La voie privée étroite de la villa Carnot, entre deux rangées d’immeubles à Saint-Mandé', 'La **villa Carnot**, voie privée entre deux rangées d’immeubles : un seul local à poubelles mal fermé et toutes les entrées voisines sont concernées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Carnot_-_Saint-Mand%C3%A9_(FR94)_-_2025-06-23_-_1.jpg'),
      },
      {
        nom: 'Le nord et la tranchée du chemin de fer',
        texte: 'Au XIXe siècle, la ligne de Vincennes a creusé un profond sillon dans la partie nord de la commune ; les trains y circulent toujours en tranchée, entre deux talus plantés. Ronces, herbes hautes et ballast forment un couloir vert ininterrompu au milieu des immeubles : une voie de circulation à l’abri des regards pour les rongeurs. Les copropriétés qui surplombent la tranchée ont intérêt à surveiller leurs grilles de ventilation, leurs caves et le pied de leurs façades.',
        photo: photoVille('saint-mande', 'voie-ferree-avenue-foch.jpg', 'Depuis l’avenue Foch à Saint-Mandé, les rails dans leur tranchée bordée de talus verts', 'Les rails dans leur **tranchée**, depuis l’avenue Foch : deux talus végétalisés qui offrent aux souris un couloir abrité au cœur de la ville.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ligne_Paris_Bastille_Marles_Brie_vue_depuis_Avenue_Foch_-_Saint-Mand%C3%A9_(FR94)_-_2023-12-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Saint-Mandé : l’identifier sur photo, elle et ses indices',
    intro: 'La souris sort surtout à la nuit tombée et peu avant l’aube (université du Nebraska) ; en journée, on ne voit que ce qu’elle laisse derrière elle. Voici l’animal et ses trois indices les plus parlants. Un doute ? Une photo sur WhatsApp et nous vous répondons.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Petite, **11 à 30 g** (Wikipédia), longue de **13 à 18 cm** si l’on compte la queue, qui en représente **7,5 à 10 cm** (université de Californie). Elle bondit à près de **25 cm** (université du Nebraska) et se glisse dans une fente de **6 mm**. Un jeune rat peut prêter à confusion : notre article [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) aide à les départager.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, celle que l’on aperçoit filer sous un radiateur, dans un appartement de la chaussée de l’Étang comme près de l’avenue de Paris.' },
      },
      {
        nom: 'Les crottes et l’urine',
        texte: 'Des grains sombres de quelques millimètres, groupés là où elle passe : sous l’évier, derrière la poubelle, dans le tiroir du bas. Une souris en laisse **50 à 75** chaque jour (université du Nebraska). Santé publique France la compte parmi les rongeurs réservoirs de la **leptospirose** ; l’université de Californie évoque aussi **salmonellose** et **chorioméningite lymphocytaire**. Pas de balai ni d’aspirateur à sec. Pour comparer avec celles du rat : [notre guide des crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Deux pièces de 10 et 20 centimes à côté de **crottes de souris** : faites la même photo chez vous, à Saint-Mandé, et envoyez-la-nous.' },
      },
      {
        nom: 'Le placard visité',
        texte: 'Carton de céréales grignoté sur l’arête, farine répandue, petits morceaux de papier : le placard est devenu une cantine. Ajoutez une **odeur musquée** et l’affaire est entendue. Le nid, fait de papier, d’isolant ou de tissu déchiquetés, n’est pas loin : sous le four, derrière une plinthe, dans le caisson d’un meuble ([souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Au fond d’un placard, des **crottes alignées contre la cloison** : dans une cuisine saint-mandéenne, le nid n’est en général qu’à quelques mètres.' },
      },
      {
        nom: 'Les fentes et les trous',
        texte: 'Un trou de **6 mm**, et la souris passe : jour sous une porte palière, traversée de tuyau mal jointée, gaine de câble, fissure dans la pierre d’un immeuble ancien. Pour l’université du Nebraska, quatre matériaux conviennent : **mortier**, **grillage à mailles de 6 mm**, **fibre d’inox** et **treillis de cuivre**. Les accès habituels sont détaillés dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans l’interstice** entre un mur et une pierre : au pied des immeubles anciens de Saint-Mandé, chaque joint fissuré mérite un coup de lampe.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Mandé côté souris : densité, logements vides, pieds-à-terre et grands sites',
    paras: [
      'Dans une ville aussi compacte, une souris ne s’arrête pas à la porte de votre appartement. Les caves d’immeubles anciens se jouxtent, les cours communiquent, les colonnes de chauffage et d’eau traversent tous les étages. Les rongeurs passent du bois aux sous-sols, puis des sous-sols aux cuisines. C’est pourquoi un traitement efficace, à Saint-Mandé, associe le logement touché et les parties communes de l’immeuble, avec l’accord du syndic.',
      'Le parc de logements compte **9,1 % de logements vacants** et **3,7 % de résidences secondaires**, une part supérieure à celle du Val-de-Marne (Wikipédia, 2022). Un pied-à-terre fermé plusieurs semaines, un appartement vide entre deux locations : la souris y trouve le calme et s’y reproduit vite, car une femelle donne naissance **5 à 10 fois par an**, à des portées d’environ 5 ou 6 petits, après **18 à 21 jours** de gestation ; ses jeunes deviennent adultes à **5 ou 6 semaines** (université de Californie). Au retour, le propriétaire découvre crottes et sachets éventrés. Avant de relouer, un contrôle rapide évite les mauvaises surprises ([souris dans une location courte durée](/blog/souris-airbnb-saint-maur-des-fosses)).',
      'Saint-Mandé abrite aussi de grands sites : l’**hôpital Bégin**, construit entre 1855 et 1858 sur l’avenue de Paris, le siège et la photothèque de l’**IGN**, le siège de **Météo-France**. Cuisines collectives, locaux techniques, archives et espaces verts y demandent une surveillance continue. En 2021, **120 logements sociaux** ont été livrés sur une partie du terrain de l’hôpital : des immeubles neufs, mais dont les gaines et les locaux à poubelles restent des points de passage à surveiller.',
      'Le climat, océanique altéré avec un hiver froid d’après la typologie de Météo-France citée par Wikipédia, pousse la souris vers l’intérieur dès l’automne. Elle n’a pas besoin de boire (université de Californie) : il lui faut seulement un abri tiède et de quoi grignoter. Une chaufferie d’immeuble, un placard de chaudière ou un vide sous une baignoire font l’affaire. Le seul **ruisseau de Gravelle** draine le territoire, mais ce n’est pas l’eau qui attire la souris : ce sont la chaleur et la nourriture.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Saint-Mandé (94160) : notre méthode en 4 étapes',
    etapes: [
      { t: 'Identifier et chiffrer', x: 'Vous nous envoyez sur WhatsApp une photo des traces, ou vous appelez le **07 68 07 72 19**. Une fois l’animal identifié, le prix vous est annoncé sans déplacement : le traitement d’un appartement de Saint-Mandé commence à **120 € TTC** ; une boutique, un local professionnel ou des parties communes se chiffrent sur devis ([prix d’une dératisation](/tarifs/deratisation)).' },
      { t: 'Remonter jusqu’au nid', x: 'À la lampe, le technicien suit les crottes, les traces de frottement et les emballages rongés jusqu’au nid : caisson de cuisine, doublage, faux plafond, cave. Il note toutes les ouvertures de 6 mm et plus, côté logement comme côté parties communes, et vérifie les soupiraux qui regardent le bois.' },
      { t: 'Piéger sur les trajets', x: 'Les pièges, mécaniques ou connectés, vont **par deux** sur les trajets, jamais à plus de **3 m** d’intervalle (université de Californie). S’y ajoutent des plaques engluées contre les murs et, dans les caves, des **postes d’appâtage sécurisés** fermés à clé, avec un biocide réservé aux professionnels. Une solution sans raticide existe aussi : le [piège Ekomille](/services/deratisation-ecologique).' },
      { t: 'Fermer et vérifier', x: 'Les captures terminées, chaque passage noté est bouché : mortier, fibre d’inox, treillis métallique ou grillage fin. Nous repassons contrôler, et un second passage a lieu si besoin ou si le devis le prévoit. L’attestation remise sert auprès du syndic, du bailleur ou de l’inspection ; la **garantie d’un an** couvre le traitement.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Saint-Mandé (94160) : cinq situations typiques',
    cas: [
      { t: 'L’appartement en face du bois', x: 'Une souris dans la cuisine en novembre, des crottes sous l’évier : elle est arrivée par la cave, depuis la lisière, puis a pris les gaines. Nous traitons le logement, signalons au syndic les soupiraux et grilles à fermer côté chaussée de l’Étang, et bouchons les passages autour des tuyaux.' },
      { t: 'Le pied-à-terre retrouvé occupé', x: 'Retour après plusieurs semaines d’absence : sachets éventrés, nid dans un tiroir, odeur forte. Nous capturons, vous expliquons comment désinfecter les zones souillées, cherchons le passage depuis l’appartement voisin ou la colonne, puis le refermons.' },
      { t: 'La réserve d’un commerce du centre', x: 'Pour une boulangerie, une épicerie ou un restaurant, le règlement (CE) 852/2004 exige des procédures de lutte contre les nuisibles. Chaque poste porte un numéro, chaque contrôle est inscrit, et l’attestation est prête pour l’inspecteur : nous passons boutique fermée, et nous signalons les cartons stockés à même le sol.' },
      { t: 'La cave d’une copropriété ancienne', x: 'Caves reliées entre elles, cartons et vieux meubles : le sous-sol fournit le nid, les étages la nourriture. Postes fermés à clé sur tout le sous-sol, grillage fin sur les soupiraux, relevé zone par zone pour le conseil syndical. Pour des crottes de plus d’un centimètre, voyez la [dératisation à Saint-Mandé](/deratisation/saint-mande).' },
      { t: 'La cuisine d’un établissement collectif', x: 'Cuisines, réserves, locaux d’archives et faux plafonds se traitent en dehors des heures d’activité. Les pièges sont placés hors de portée du public, les gaines rongées signalées : l’université de Californie rappelle que des fils électriques rongés par les souris peuvent causer un incendie.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Saint-Mandé : bailleur, syndic ou occupant, qui prend en charge ?',
    paras: [
      'Le bailleur a une obligation légale : remettre un logement débarrassé de toute espèce nuisible ou parasite (loi du 6 juillet 1989, article 6). Le site service-public.fr range d’ailleurs la présence d’animaux nuisibles parmi les manquements à la décence du logement. Vous êtes locataire et les souris étaient là dès l’emménagement ? Écrivez au bailleur, photos datées jointes, pour qu’il commande le traitement.',
      'Dans une ville de copropriétés, la cave, la cour, le local à poubelles et les gaines sont des parties communes. Leur dératisation revient au syndic, et service-public.fr la classe dans les charges que le bailleur peut récupérer. Avec seulement **2,8 % de maisons**, le dossier passe donc en général par lui : avertissez-le en même temps que vos voisins.',
      'Propriétaire d’un pied-à-terre, vous êtes seul responsable de votre logement, y compris pendant vos absences. Commerçant, vous devez pouvoir prouver vos mesures contre les nuisibles. Le document que nous remettons recense les entrées trouvées et ce qui a été traité. Le détail des obligations de chacun : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour faire traiter des souris dans un appartement à Saint-Mandé ?', a: '**Dès 120 € TTC** pour un appartement. Une boutique, un local professionnel ou les caves d’une copropriété font l’objet d’un devis gratuit, après photos ou visite : vous connaissez le prix avant que nous intervenions ([prix d’une dératisation](/tarifs/deratisation)).' },
    { q: 'Mon immeuble est sur la chaussée de l’Étang, face au bois : les souris viennent-elles du lac ?', a: 'Le lac et ses pelouses nourrissent des rongeurs, et les immeubles de la chaussée de l’Étang sont les plus proches. Mais une souris n’a pas besoin de boire (université de Californie) : c’est l’abri et la chaleur de vos caves qui l’attirent. Nous fermons les soupiraux et grilles côté bois, puis nous passons au traitement de l’intérieur. Le bois relève, lui, de la Ville de Paris.' },
    { q: 'Je rentre dans mon pied-à-terre de Saint-Mandé et je trouve des crottes partout : que faire ?', a: 'N’aspirez rien. Aérez, mettez des gants, humidifiez les crottes d’un mélange d’eau de Javel et d’eau à un pour neuf, patientez 5 minutes et ramassez-les avec du papier, comme le conseillent les centres américains de contrôle des maladies. Puis appelez-nous : le traitement consiste à trouver le nid et le passage avant votre prochain départ.' },
    { q: 'J’habite une villa privée : faut-il traiter toute la voie ?', a: 'C’est préférable. Une souris installée dans le local à poubelles commun d’une villa visite toutes les entrées voisines. Le plus efficace est un traitement groupé : nous pouvons chiffrer l’ensemble des parties communes de la voie et remettre un compte rendu à chaque copropriété.' },
    { q: 'Je tiens un commerce de bouche avenue du Général-de-Gaulle : quelles sont mes obligations ?', a: 'Le règlement (CE) 852/2004 demande aux entreprises alimentaires de prouver qu’elles luttent contre les nuisibles, avec une surveillance, des relevés et des documents à montrer. Nous installons un dispositif numéroté, consignons chaque relevé et passons avant l’ouverture ou après la fermeture.' },
    { q: 'Mon immeuble surplombe la tranchée du chemin de fer : est-ce un risque ?', a: 'Les talus plantés de part et d’autre des voies forment un couloir abrité pour les rongeurs. Surveillez les grilles de ventilation, les caves et le pied des façades côté voies ; si des crottes apparaissent dans les parties communes, prévenez le syndic. Nous traitons alors le sous-sol et fermons les accès.' },
    { q: 'J’habite l’un des immeubles livrés en 2021 sur le terrain de l’hôpital Bégin : par où une souris passe-t-elle ?', a: 'Une construction récente a elle aussi ses points faibles : fourreaux de câbles, traversées de gaines, joints de dilatation, portes de parking ou de local à vélos qui ferment mal. Il suffit de 6 mm. Nous parcourons les parties communes et le logement pour repérer ces passages et les reboucher après les captures.' },
    { q: 'Des souris dans un bureau ou un local d’archives : intervenez-vous discrètement ?', a: 'Oui : en début de matinée, en soirée ou le samedi, en véhicule banalisé si vous le souhaitez. Le papier d’archives sert de matériau de nid : nous inspectons rayonnages, faux plafonds et goulottes, posons les pièges hors des passages du personnel et refermons les trous de câbles.' },
    { q: 'Une souris trouvée un dimanche soir dans la chambre de mon bébé : pouvez-vous venir en urgence ?', a: 'Oui, nous travaillons 7 jours sur 7, soirées comprises. Décrivez ce que vous voyez au **07 68 07 72 19** ou sur WhatsApp : nous vous proposons un créneau et un prix. En attendant, gardez la porte fermée et mettez les biberons et le lait en poudre dans des boîtes hermétiques.' },
    { q: 'Puis-je relâcher au bord du lac une souris prise dans un piège vivant ?', a: 'C’est déconseillé : l’université de Californie a constaté qu’une souris lâchée à 800 mètres environ retrouve parfois sa route, et le lac est à quelques pas des immeubles. Le piège vivant ne règle rien si les passages restent ouverts.' },
    { q: 'Comment savoir si ce sont des souris ou des rats dans ma cave ?', a: 'Regardez les crottes : 3 à 6 mm pour la souris (université du Nebraska), bien plus pour le rat. Envoyez-nous une photo avec une pièce à côté, nous identifions l’animal gratuitement ([rat ou souris : les différences](/blog/rat-ou-souris-comment-reconnaitre)).' },
    { q: 'Les souris d’un appartement vide au-dessus peuvent-elles descendre chez moi ?', a: 'Oui, par les colonnes, les coffrages et les planchers. Avec 9,1 % de logements vacants dans la ville (Wikipédia), le cas n’est pas rare. Écrivez au syndic pour qu’il contacte le propriétaire ; chez vous, nous traitons et refermons les passages venant du plafond.' },
    { q: 'Où poser moi-même un piège en attendant votre passage ?', a: 'Contre un mur, jamais au milieu d’une pièce, et de préférence par deux : derrière le réfrigérateur, sous l’évier, le long de la plinthe où se trouvent les crottes. L’université de Californie conseille de ne pas les espacer de plus de 3 mètres ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'La souris peut-elle abîmer l’installation électrique de mon immeuble ?', a: 'Oui : elle ronge les gaines, ce qui peut déclencher un incendie selon l’université de Californie. Dans les caves, les faux plafonds et derrière les tableaux électriques, nous relevons ces dégâts et vous indiquons ceux qu’un électricien doit vérifier.' },
    { q: 'Est-il vrai qu’une souris sort des dizaines de fois par jour ?', a: 'D’après l’université du Nebraska, une souris peut sortir jusqu’à 40 fois par jour, surtout à la tombée de la nuit et avant l’aube. D’où des crottes semées tout au long de son trajet, à raison de 50 à 75 par jour.' },
    { q: 'Une plaque engluée achetée en magasin suffit-elle ?', a: 'Elle peut capturer une souris, mais elle ne trouve ni le nid ni l’entrée. Mal placée, elle reste vide ; à portée d’un enfant ou d’un animal, elle pose problème. Nous l’utilisons contre les murs, sur les trajets, dans un dispositif complet ([piège à glu : notre retour d’expérience](/blog/souris-piege-glu-gite-location)).' },
    { q: 'Combien de temps avant d’être débarrassé des souris ?', a: 'Cela dépend du nombre d’animaux et des passages. Les pièges capturent dès les premières nuits, les appâts des postes agissent en plusieurs jours (université de Californie). Le contrôle vérifie l’arrêt des captures ; le rebouchage empêche les suivantes d’entrer.' },
    { q: 'Les souris transmettent-elles la leptospirose à Saint-Mandé comme ailleurs ?', a: 'Santé publique France classe la souris parmi les rongeurs réservoirs de la leptospirose, partout en France. D’où l’importance de ne pas toucher les crottes à mains nues et de désinfecter correctement ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Travaillez-vous aussi dans les communes limitrophes de Saint-Mandé ?', a: 'Oui : à [Vincennes](/souris/vincennes), dans le [12e arrondissement](/souris/paris-12) et le reste de [Paris](/souris/paris), y compris le 20e, ainsi qu’à Montreuil, en [Seine-Saint-Denis](/souris/seine-saint-denis). Tout le [Val-de-Marne](/souris/val-de-marne) est couvert.' },
    { q: 'Que se passe-t-il si les souris reviennent après votre passage ?', a: 'Pendant un an, nous revenons sans frais constater, chercher l’entrée oubliée et reprendre le traitement des lieux prévus au devis. Le devis lui-même est gratuit, au **07 68 07 72 19** ou sur WhatsApp.' },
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
      titre: 'Souris à Saint-Mandé (94160) : l’essentiel avant de nous appeler',
      points: [
        '**120 € TTC minimum** pour un appartement, devis gratuit pour un commerce, un bureau ou des parties communes ([prix](/tarifs/deratisation)).',
        '**Une ville d’appartements** (95,7 %) : la souris circule par les caves, les cours et les colonnes.',
        '**Les immeubles face au bois** reçoivent les rongeurs de la lisière : soupiraux et grilles d’abord.',
        '**6 mm d’ouverture** suffisent : nous fermons chaque passage une fois les captures terminées.',
        '**Un pied-à-terre ou un logement vide** peut abriter une colonie pendant des semaines.',
        '**Pièges en binôme, plaques, postes verrouillés** ou piège Ekomille sans raticide.',
        '**Disponibles 7j/7**, soirées comprises ; techniciens Certibiocide, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Les données de cette page proviennent toutes de sources publiques : universités de Californie et du Nebraska pour la biologie de la souris, Santé publique France pour la leptospirose, Insee et Wikipédia pour la commune. Nos méthodes générales : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Pour voir comment se passe une vraie capture : [notre chantier souris à Paris 11e, à la plaque engluée](/blog/souris-plaque-engluee-paris-11). Pour bien placer un piège témoin : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Saint-Mandé : nos méthodes de traitement contre les souris',
      intro: 'Une cave face au bois, une réserve de boulangerie, un pied-à-terre fermé : le dispositif change avec le lieu. Voici les outils de traitement de notre dératiseur pour l’élimination des souris.',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Deux à deux, le long des murs, sur les passages. Connectés, ils signalent une prise sans que personne ait à descendre : utiles dans une cave ou un logement inoccupé.' },
        { t: 'Plaques engluées', x: 'À plat contre la paroi, là où la souris longe le mur, contrôlées à chaque visite et réservées aux zones inaccessibles aux enfants et aux animaux.' },
        { t: 'Postes d’appâtage fermés à clé', x: 'Un biocide professionnel enfermé dans un boîtier, posé par un technicien Certibiocide. L’effet prend plusieurs jours ; c’est l’outil des sous-sols et des locaux à poubelles.' },
        { t: 'Multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans produit : intéressant près d’une crèche, d’une école ou dans un foyer avec animaux.' },
        { t: 'Fermeture des passages', x: 'Les ouvertures se ferment avec un matériau que la souris ne ronge pas, comme le recommande l’université du Nebraska : sans cette étape, une autre souris prend la place.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de faire appel à notre société de dératisation à Saint-Mandé',
      items: [
        { t: 'Un tarif clair', x: 'Annoncé sur photo ou au téléphone, avant le déplacement : dès 120 € TTC pour un appartement.' },
        { t: 'Un vrai diagnostic', x: 'Le nid, les trajets, ce qui nourrit l’animal : le traitement en découle.' },
        { t: 'La certification Certibiocide', x: 'Obligatoire pour poser des produits biocides professionnels ; tous nos techniciens la détiennent.' },
        { t: 'Le rebouchage systématique', x: 'Chaque passage noté est fermé après les captures.' },
        { t: 'Des preuves écrites', x: 'Une attestation détaillée, à remettre au syndic, au bailleur ou à l’inspecteur d’hygiène.' },
        { t: 'La proximité, même en urgence', x: 'Notre base de Saint-Maurice est à quelques minutes par le bois ; véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Saint-Mandé : à faire, à éviter',
      faire: [
        'Enfermer le sucre, la farine, les céréales et les croquettes dans des **boîtes hermétiques**.',
        'Vider la **poubelle** de la cuisine chaque soir.',
        'Prendre les **crottes** en photo à côté d’une pièce.',
        'Repérer **les endroits** où vous voyez des traces, pour nous les montrer.',
        'Laisser libre l’accès aux placards bas, au **dessous de l’évier** et à votre cave.',
      ],
      eviter: [
        'Aspirer ou balayer les crottes : on les **humidifie** d’abord.',
        'Boucher les trous **avant** notre visite.',
        'Poser du **poison** du commerce à portée des enfants ou des animaux.',
        'Laisser la **nourriture** de l’animal dans sa gamelle la nuit.',
        'Faire confiance aux **ultrasons** ([ce qu’en disent les études](/blog/ultrasons-anti-rongeurs-efficaces)).',
      ],
      note: 'Une première souris dans la cuisine ? Les bons réflexes : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Saint-Mandé, le prix varie selon le lieu (appartement, pied-à-terre, commerce, bureau, parties communes), l’étendue des traces et les passages à fermer : un appartement se traite dès 120 € TTC, et le reste fait l’objet d’un devis gratuit.',
    garantie: {
      titre: 'Les souris réapparaissent à Saint-Mandé ? La garantie d’un an',
      paras: [
        'Un retour s’explique en général par un passage resté ouvert : soupirail côté bois, gaine commune, cave voisine jamais traitée, logement vide au-dessus.',
        'La garantie court sur **un an** : nouvelle visite, recherche de l’entrée et nouveau traitement des lieux inscrits au devis. Quand la faille est commune à l’immeuble, notre compte rendu appuie votre demande au syndic ou au bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et établissements de Saint-Mandé : un suivi des souris',
      intro: 'Stocks souillés, câbles rongés, archives grignotées, contrôle d’hygiène compromis : pour un professionnel, une souris coûte cher. Nous adaptons la surveillance à chaque activité.',
      items: [
        { t: 'Restaurants, boulangeries, épiceries', x: 'Un suivi documenté, poste par poste, comme l’attend le règlement 852/2004, avec des visites boutique fermée.' },
        { t: 'Bureaux et archives', x: 'Faux plafonds, goulottes et rayonnages inspectés en dehors des heures de travail.' },
        { t: 'Syndics et gestionnaires', x: 'Caves, cours et locaux à poubelles traités ensemble, avec un compte rendu par zone.' },
        { t: 'Établissements collectifs', x: 'Cuisines et réserves sous surveillance, dispositifs hors de portée du public.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre appartement de Saint-Mandé sans souris',
      items: [
        { t: 'Les accès', x: 'Un regard de temps à autre sur le bas des portes, les passages de tuyaux et les grilles : refermez tout jour de 6 mm ou plus.' },
        { t: 'La cuisine', x: 'Rien à grignoter sur le plan de travail le soir, des boîtes fermées dans les placards.' },
        { t: 'Le local à poubelles', x: 'Couvercles fermés ; un bac cassé se signale au syndic sans attendre, il fragilise le traitement de tout l’immeuble.' },
        { t: 'Les absences', x: 'Avant de fermer un pied-à-terre, videz les placards de toute denrée et sortez les poubelles.' },
        { t: 'Le piège témoin', x: 'Un piège laissé derrière le réfrigérateur ou dans la cave révèle aussitôt une nouvelle venue.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Saint-Mandé (94160) : un exterminateur joignable 7 jours sur 7',
      paras: [
        'Une souris près d’un berceau, des crottes dans la réserve d’un restaurant avant une inspection, des câbles rongés dans un local technique : ces **urgences** passent avant le reste, soirs et week-ends compris.',
        'Un coup de fil au **07 68 07 72 19** ou une photo, et vous avez un prix et un créneau. Notre technicien vient de Saint-Maurice, de l’autre côté du bois, avec de quoi piéger, sécuriser et reboucher dès la première visite.',
      ],
    },
    mairieNote: 'Dans un immeuble de Saint-Mandé, c’est le syndic ou le bailleur qu’il faut prévenir en premier. Pour des rongeurs sur la voie publique, la mairie de Saint-Mandé est compétente ; pour le bois de Vincennes et le lac, la Ville de Paris.',
  },
}
export default fiche
