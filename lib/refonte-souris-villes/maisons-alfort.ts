import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Maisons-Alfort : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/maisons-alfort.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94046', 'Maisons-Alfort')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Pavillons de Charentonneau, logements des Juilliottes bâtis sur d’anciennes champignonnières, immeubles serrés autour de l’École vétérinaire : à Maisons-Alfort, chaque moitié de la ville a ses souris et ses passages. Notre équipe arrive de Saint-Maurice, sur la rive d’en face, et les suit jusqu’au nid avant de fermer leurs entrées.',
  societe: {
    titre: 'Société de dératisation à Maisons-Alfort (94700) : pavillons à l’est, immeubles à l’ouest, souris des deux côtés',
    paras: [
      'Avec **56 799 habitants** (Insee) répartis sur **5,35 km²**, Maisons-Alfort est la sixième ville du Val-de-Marne par la population, d’après Wikipédia. Posée sur la plaine de Créteil, un terrain plat et bas façonné par la Seine et la Marne, elle dessine un triangle bordé par la **Marne** côté nord, par les rails du **RER D** côté ouest et par Créteil côté sud-est. Sa diagonale, l’ancienne **RN 19** (avenue du Général-Leclerc), la sépare en deux moitiés. À l’est, des **quartiers pavillonnaires** et les bords de Marne ; à l’ouest, l’hôtel de ville, le **fort de Charenton**, l’**École vétérinaire**, des grands ensembles et la voie ferrée.',
      'Cette coupure compte pour qui traque des souris. Côté pavillons, l’animal arrive du jardin : garage, vide sanitaire, soupirail, aération. Côté immeubles, il circule à l’intérieur, d’une cave à l’autre et d’un étage à l’autre par les gaines, sans voir le jour. Un même rongeur, long de **13 à 18 cm** queue comprise et capable de se faufiler par **6 mm** (université de Californie), mais deux stratégies de traitement. Notre **société de dératisation** commence donc par situer votre logement dans cette géographie.',
      'Notre base est à **Saint-Maurice**, sur l’autre rive : deux passerelles piétonnes enjambent d’ailleurs la rivière entre les deux communes. Nos techniciens **Certibiocide** viennent tous les jours, soirées et week-ends inclus, y compris pour une urgence. Pour les rats des berges et des égouts, voyez la [dératisation à Maisons-Alfort](/deratisation/maisons-alfort) ; pour les insectes qui piquent les chevilles, [puces à Maisons-Alfort](/puces/maisons-alfort) ; pour les blattes des cuisines, [cafards à Maisons-Alfort](/cafards/maisons-alfort).',
    ],
  },
  chiffres: [
    { valeur: '10 621 hab/km²', texte: 'selon l’Insee : entre grands ensembles, immeubles du centre et pavillons mitoyens, une souris trouve toujours un mur voisin à longer et une cave à rejoindre.', source: GEO },
    { valeur: '3 stations', texte: 'de la ligne 8 sur la commune (École Vétérinaire, Stade, Les Juilliottes), plus deux gares du RER D, d’après Wikipédia : un trafic qui va de pair avec commerces, livraisons et locaux à déchets.', source: wiki('Maisons-Alfort', 'géographie, transports, quartiers, histoire, toponymie') },
    { valeur: '18 à 21 jours', texte: 'de gestation seulement, selon l’université de Californie ; les jeunes peuvent à leur tour se reproduire à 5 ou 6 semaines. Une cave tranquille se peuple en un hiver.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'la hauteur qu’une souris franchit d’un bond (université du Nebraska) : une marche de perron, un plan de travail ou le rebord d’un soupirail ne l’arrêtent pas.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Du Vert-de-Maisons à Charentonneau : les souris de Maisons-Alfort, quartier par quartier',
    intro: 'La ville se répartit entre **Alfort**, **le centre**, **Liberté-Vert-de-Maisons**, **Hector-Berlioz**, **les Juilliottes**, **les Planètes** et **Charentonneau**. Nous les regroupons en cinq secteurs, de l’est pavillonnaire à l’ouest plus dense, avec pour chacun les entrées que choisit la souris.',
    zones: [
      {
        nom: 'La Marne, ses berges et l’île de Charentonneau',
        texte: 'Au nord, la **Marne** sert de frontière à la ville. Dans la rivière, l’**île de Charentonneau** accueille le parc du Moulin Brûlé, et la végétation couvre les berges. Ces rives sont le domaine du surmulot ; la souris domestique, plus casanière, préfère les maisons et les immeubles riverains, où un sous-sol tempéré l’attend. Quand l’hiver serre, elle s’y glisse par une grille de vide sanitaire ou un tuyau mal jointé. Le diagnostic commence donc par l’identification : une photo des crottes, avec une pièce pour l’échelle, permet en général de savoir à qui l’on a affaire.',
        photo: photoVille('maisons-alfort', 'marne-depuis-le-pont.jpg', 'Vue de la Marne et de ses rives arborées depuis le pont de Maisons-Alfort', 'La **Marne** vue du pont : les rives boisées sont plutôt le terrain du rat, mais les sous-sols des maisons riveraines tentent la souris dès les premiers froids.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_vue_depuis_Pont_Maisons_Alfort_-_Maisons-Alfort_(FR94)_-_2020-08-24_-_3.jpg'),
      },
      {
        nom: 'Charentonneau et les Planètes, entre jardins et anciens domaines',
        texte: 'Au nord-est, entre la rivière et Créteil, **Charentonneau** et **les Planètes** sont faits de pavillons avec jardin, construits pour une part sur d’anciens domaines lotis ; il subsiste d’ailleurs des vestiges de l’orangerie du château de Charentonneau. Ici, la souris vit dehors à la belle saison, dans les haies, les tas de feuilles et les abris de jardin, puis entre quand le temps fraîchit. Ses portes : bas de porte de garage, soupirail, grille de vide sanitaire, passage d’un câble ou d’un tuyau d’arrosage. Notre traitement associe pièges au garage et à la cuisine, visite du sous-sol et fermeture des accès au grillage à mailles de 6 mm.',
        photo: photoVille('maisons-alfort', 'orangerie-charentonneau.jpg', 'Les restes de l’orangerie de l’ancien château de Charentonneau, au pied d’un immeuble', 'Les **vestiges de l’orangerie de Charentonneau** : sur ces anciens domaines lotis, jardins et pavillons offrent aux souris un va-et-vient permanent entre dehors et dedans.', 'Thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Charentonneau_-_Vestiges_de_l%27orangeraie.JPG'),
      },
      {
        nom: 'Les Juilliottes et Hector-Berlioz, sur d’anciennes carrières',
        texte: 'Le sous-sol des **Juilliottes** était creusé de **carrières** et de **champignonnières** ; on les a comblées au début des années 1970, puis couvertes de logements, de bureaux et d’un petit centre commercial, desservis par la station de métro du même nom. Avec **Hector-Berlioz**, c’est le Maisons-Alfort des ensembles collectifs : **parkings souterrains**, colonnes techniques, locaux à déchets, caves en enfilade. La souris s’y déplace à couvert, parfois d’un bâtiment à l’autre. Traiter un appartement seul ne règle rien si le parking reste occupé : nous proposons au syndic ou au bailleur un plan qui couvre les sous-sols et les logements touchés.',
        photo: photoVille('maisons-alfort', 'square-dufourmantelle.jpg', 'Allée bordée de résidences en brique rouge, square Maurice-Dufourmantelle à Maisons-Alfort', 'Des **résidences de brique** autour du square Maurice-Dufourmantelle : dans un ensemble collectif, la souris voyage par les sous-sols bien plus que par les pelouses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Maurice_Dufourmantelle_-_Maisons-Alfort_(FR94)_-_2021-03-22_-_1.jpg'),
      },
      {
        nom: 'Le centre, Alfort, l’École vétérinaire et le fort de Charenton',
        texte: 'Dans le centre, l’ancienne grande route filait droit vers l’église Saint-Rémi, sans doute sur une voie romaine selon Wikipédia ; le **Vieux Maisons**, lui, est un ancien quartier industriel. **Alfort** vit autour de l’**École vétérinaire**, d’où partent plusieurs lignes de bus, et du **fort de Charenton**. Commerces, restaurants, immeubles anciens aux caves reliées, cours intérieures : le sous-sol d’une boutique communique sans peine avec celui d’à côté. Pour un commerce de bouche, le traitement se fait hors des heures d’ouverture, avec postes numérotés et registre.',
        photo: photoVille('maisons-alfort', 'fort-de-charenton-talus.jpg', 'Mur en moellons et talus enherbé du fort de Charenton, au-dessus d’une pelouse', 'Le **fort de Charenton** : talus enherbés et vieux murs de moellons, où chaque joint dégradé peut servir de refuge à un petit rongeur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Charenton_Maisons_Alfort_1.jpg'),
      },
      {
        nom: 'Liberté-Vert-de-Maisons, le long du RER D',
        texte: 'Terre de **maraîchers** lotie après la Première Guerre mondiale, ce quartier de l’ouest suit la **voie ferrée** du RER D, avec la gare du **Vert de Maisons** que doit desservir la future ligne 15. Son **parc**, aménagé en 2005 sur une ancienne imprimerie, et les talus ferroviaires forment une coulée verte au contact des jardins. La souris passe du talus au jardin, du jardin au garage. Les travaux d’agrandissement de la gare, engagés en 2016, rappellent qu’un chantier peut déloger des rongeurs : nous vérifions clôtures, abris de jardin et regards avant de poser le dispositif.',
        photo: photoVille('maisons-alfort', 'parc-du-vert-de-maisons.jpg', 'Allée plantée d’arbres et de bouleaux, parc du Vert-de-Maisons', 'Le **parc du Vert-de-Maisons**, créé sur une ancienne imprimerie : avec les talus du RER D, une coulée verte d’où les souris rejoignent les jardins voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Vert_Maisons_-_Maisons-Alfort_(FR94)_-_2021-03-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À quoi ressemble une souris à Maisons-Alfort ? L’animal et ses indices en 4 photos',
    intro: 'Rares sont ceux qui voient la souris en plein jour : elle s’active surtout aux heures sombres (université du Nebraska). Dans un pavillon de Charentonneau comme dans un deux-pièces d’Alfort, ce sont ses indices qui la trahissent. Comparez-les à ces photos ; en cas de doute, une image envoyée par WhatsApp suffit pour l’identifier.',
    items: [
      {
        nom: 'La souris domestique, Mus musculus',
        texte: 'Sa queue fait à peu près la moitié de sa longueur totale : **7,5 à 10 cm** sur **13 à 18 cm** (université de Californie), et elle pèse entre **11 et 30 g** (Wikipédia). Agile, elle franchit **25 cm** d’un bond et peut sortir de son abri jusqu’à une quarantaine de fois par jour (université du Nebraska). Une seule souris laisse donc vite des traces dans toute une cuisine.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : sur un sol de cave ou de garage, à Maisons-Alfort, elle file le long de la paroi plutôt qu’au milieu de la pièce.' },
      },
      {
        nom: 'Les crottes noires de 3 à 6 mm',
        texte: 'Elles s’accumulent vite : **50 à 75** par souris et par jour, selon l’université du Nebraska. On les trouve dans les tiroirs, derrière la poubelle, sur les étagères du garage. Elles ne se manipulent pas à mains nues : pour Santé publique France, la souris est l’un des rongeurs qui hébergent la **leptospirose** ; l’université de Californie mentionne en plus la **chorioméningite lymphocytaire** ([leptospirose : risques et prévention](/blog/leptospirose-ile-de-france-risques-prevention)).',
        photo: { ...PH_CROTTES, legende: '**Crottes de souris** à côté de pièces de 10 et 20 centimes : posez une pièce à côté des vôtres avant de les photographier.' },
      },
      {
        nom: 'Le placard pillé et le nid',
        texte: 'Un paquet de riz troué, des miettes de carton, de l’essuie-tout réduit en charpie, une **odeur musquée** : la souris stocke et niche tout près. Son nid, une pelote de papier, d’isolant ou de tissu effilochés, se loge derrière les tiroirs, sous la baignoire, dans le coffrage d’une chaudière ou dans un carton de garage.',
        photo: { ...PH_PLACARD, legende: 'Au fond d’un placard, des **crottes** au ras de la cloison : dans une cuisine de Maisons-Alfort, nous déposons aussi la plinthe du meuble bas pour regarder dessous.' },
      },
      {
        nom: 'Les fissures et les jours',
        texte: 'La souris force le passage dès **6 mm** d’ouverture (université de Californie) : bas de porte de garage, soupirail, grille d’aération, jour autour d’un tuyau de gaz ou d’évacuation. Pour colmater, l’université du Nebraska conseille treillis de **cuivre**, fibre d’**inox**, **grillage** de maille 6 mm ou **mortier** ; la paille de fer rouille et finit par céder ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans l’interstice** entre une pierre et un mur : autour d’un pavillon des Planètes, le pied de façade est la première chose que nous inspectons.' },
      },
    ],
  },
  local: {
    titre: 'Maisons-Alfort côté souris : paille du roi, carrières comblées et grands axes',
    paras: [
      'Pendant des siècles, les habitants de Maisons ont fourni paille et litières à la grande écurie du roi ; les prés communs partagés avec Créteil portaient même le nom de « Prés des pailles » (Wikipédia). La paille a disparu des rues, mais la souris garde le même goût pour les fibres sèches : papier, carton, isolant, vieux textiles. Dans une cave de Maisons-Alfort, un sac de vêtements oublié ou une pile de journaux joue le rôle de la botte de foin d’autrefois. Les retirer, c’est déjà supprimer un nid possible.',
      'La ville a aussi un sous-sol travaillé. Aux Juilliottes, carrières et champignonnières ont été comblées avant d’être bâties ; ailleurs, immeubles anciens du centre et pavillons ont leurs caves. Sous terre, la température varie peu, ce qui convient à une souris : à l’abri, elle vit deux à trois ans, contre moins d’un an dehors (Wikipédia). Le climat, océanique altéré avec des hivers froids selon Météo-France, la pousse à rentrer dès l’automne. Une fois dedans, rien n’interrompt sa reproduction, jusqu’à **10 portées** dans l’année (université de Californie).',
      'Maisons-Alfort est aussi une ville de passage. L’ancienne **RN 6** suit la voie ferrée, la **RN 19** la traverse, l’**A86** aussi, et le carrefour de la Résistance, à l’entrée nord-ouest, reçoit le flot venu du pont de Charenton. Trois stations de métro, deux gares du RER D et un nœud de bus à l’École vétérinaire : autour, commerces et restaurants reçoivent cartons et livraisons chaque jour. Pour un restaurateur, la règle tient en trois gestes : déballer à la réception, ne rien stocker au sol, sortir les emballages le soir.',
      'Passé l’avenue du Général-Leclerc, côté est, le décor change : rues pavillonnaires, jardins, bords de Marne. C’est le terrain des souris venues du dehors, attirées par un composteur, des graines pour oiseaux ou la gamelle du chien restée sur la terrasse. Le traitement d’un pavillon se décide après une visite complète, du sous-sol aux combles, et se chiffre sur devis. Quand un appartement déborde d’objets entassés, au point que les souris y nichent partout, il faut parfois un [nettoyage Diogène à Maisons-Alfort](/nettoyage-diogene/maisons-alfort) avant tout piégeage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Maisons-Alfort (94700) : notre protocole en quatre étapes',
    etapes: [
      { t: 'Le premier contact', x: 'Par téléphone (**07 68 07 72 19**) ou par WhatsApp, montrez-nous ce que vous voyez : crottes, sachet percé, souris aperçue. Nous confirmons le rongeur et annonçons le prix avant de venir : à partir de **120 € TTC** en appartement, sur devis pour un pavillon, un local commercial ou une copropriété ([grille de tarifs](/tarifs/deratisation)).' },
      { t: 'Le repérage', x: 'Sur place, le technicien suit les indices : crottes, nid, emballages rongés. En immeuble, il descend à la cave et ouvre les trappes de gaines ; en pavillon, il fait le tour du garage, du vide sanitaire et du jardin. Il relève chaque ouverture d’au moins 6 mm pour préparer le rebouchage.' },
      { t: 'La pose', x: 'Pièges mécaniques ou connectés en **binômes**, jamais à plus de **3 mètres** les uns des autres le long des murs (université de Californie), plaques engluées sur les passages, **postes d’appâtage** fermés à clé contenant un biocide professionnel, à l’effet progressif sur plusieurs jours. Pour un foyer qui refuse tout raticide : [le piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Le colmatage et le suivi', x: 'Après les captures, les ouvertures sont colmatées : treillis métallique, inox en fibre, grillage serré ou mortier. Un contrôle suit, complété au besoin par un second passage, ou selon ce que prévoit le devis. Vous gardez une **garantie d’un an** et une attestation utilisable auprès du propriétaire, du syndic ou d’un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Maisons-Alfort (94700) : cinq situations typiques, du pavillon au restaurant',
    cas: [
      { t: 'Le pavillon des Planètes à l’automne', x: 'Les premières fraîcheurs, puis des crottes sur l’étagère du garage et un bruit dans le doublage de la cuisine. La souris est entrée par la grille du vide sanitaire. Traitement : pièges au garage et dans la cuisine, inspection du sous-sol, puis grillage à mailles de 6 mm sur la grille et bas de porte refait.' },
      { t: 'Le parking d’une résidence des Juilliottes', x: 'Des crottes autour des boxes, des cartons rongés : les souris vivent au sous-sol et montent par les gaines. Postes fermés à clé, fixés et numérotés, relevés à chaque visite, puis trappes et fourreaux rebouchés. Si les crottes sont nettement plus grosses, ce sont des rats : voyez la [dératisation à Maisons-Alfort](/deratisation/maisons-alfort).' },
      { t: 'La boulangerie ou le restaurant du centre', x: 'Sacs de farine, cartons de livraison, chaleur des fours : un commerce de bouche attire la souris. Depuis le règlement (CE) 852/2004, chaque exploitant alimentaire doit prouver qu’il lutte contre les nuisibles : nous lui fournissons le dispositif numéroté, le registre des contrôles et l’attestation, en dehors des heures de service.' },
      { t: 'Le studio près de l’École vétérinaire', x: 'Un petit logement, une kitchenette, des provisions dans des sachets ouverts : une souris venue de la cage d’escalier s’y installe vite. Nous traitons, rebouchons le jour sous la porte palière et autour de l’évacuation, et rappelons que le bailleur doit fournir un logement sans nuisibles.' },
      { t: 'Des grattements dans les combles', x: 'Isolant à déchiqueter, chaleur, aucun passage humain : les combles d’une maison sont un refuge parfait. Les fils électriques qui les traversent sont exposés, et l’université de Californie rappelle qu’un fil rongé peut causer un incendie. Pièges au plus près des traces, puis fermeture des accès par les gaines et les murs ([souris dans les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans un logement de Maisons-Alfort : la facture revient à qui ?',
    paras: [
      'L’article 6 de la loi du 6 juillet 1989 fixe la règle en location : le propriétaire doit remettre un logement exempt d’infestation par des nuisibles ou des parasites. Service-public.fr range aussi l’absence d’animaux nuisibles parmi les critères du logement décent. Des souris dès l’emménagement ? Écrivez au bailleur, photos datées à l’appui, et conservez une copie.',
      'En copropriété, caves, parkings, locaux à déchets et gaines relèvent des parties communes : le syndic ou le bailleur commande leur dératisation, et service-public.fr classe cette dépense parmi les charges récupérables. Aux Juilliottes comme dans les ensembles de l’ouest de la ville, traiter un appartement sans le sous-sol revient à repousser le problème.',
      'Propriétaire d’un pavillon à Charentonneau ou aux Planètes, vous gérez seul votre maison et votre jardin. Restaurateur ou commerçant, vous devez tenir à disposition la preuve de vos mesures contre les nuisibles. Notre attestation recense pièces traitées, passages trouvés et matériel posé. Le détail juridique : [nuisibles, qui paie entre locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des souris dans un appartement de Maisons-Alfort ?', a: 'Ici, un appartement se traite à partir de **120 € TTC**, d’Alfort au Vert-de-Maisons. Pavillon avec sous-sol, commerce ou parties communes : devis gratuit, établi sur photo ou après visite, toujours communiqué avant de commencer ([tarifs](/tarifs/deratisation)).' },
    { q: 'Pouvez-vous venir à Maisons-Alfort en urgence, le soir ou le dimanche ?', a: 'Oui. Notre base, à Saint-Maurice, fait face à la ville de l’autre côté de la rivière, et nous travaillons tous les jours, soirées et week-ends compris. Expliquez-nous la situation par téléphone ou WhatsApp : vous recevez un créneau et un prix.' },
    { q: 'Mon pavillon de Charentonneau a des souris chaque automne : pourquoi ?', a: 'Au premier froid, les souris des haies et des jardins cherchent un abri tempéré, et une maison avec garage et vide sanitaire en offre plusieurs. Le remède durable : boucher les ouvertures de plus de 6 mm (grilles, bas de portes, passages de tuyaux), ranger graines et croquettes dans des contenants fermés, et poser un piège de surveillance au garage dès septembre ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Les Juilliottes sont bâties sur d’anciennes carrières : cela favorise-t-il les souris ?', a: 'Ce sont surtout les parkings, caves et gaines des ensembles construits dessus qui comptent : des abris chauds et peu visités. Le traitement doit couvrir tout le sous-sol, à la demande du syndic ou du bailleur, en plus des logements touchés.' },
    { q: 'J’habite près du RER D, au Vert-de-Maisons : le talus de la voie ferrée amène-t-il des souris ?', a: 'Un talus végétalisé abrite des rongeurs, et les jardins qui le bordent sont à leur portée. D’après l’université de Californie, une souris s’écarte peu de son nid, 9 mètres au plus en général : installée contre votre clôture, elle cherchera vite une entrée. Vérifiez l’abri de jardin, le garage et les grilles d’aération.' },
    { q: 'Pavillon en bord de Marne : comment savoir si c’est un rat ou une souris ?', a: 'Les deux sont possibles. Le surmulot affectionne les berges ; la souris préfère l’intérieur des bâtiments. Les crottes tranchent : 3 à 6 mm pour la souris, nettement plus pour le rat. Envoyez-nous une photo avec une pièce à côté, l’identification est gratuite ([crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).' },
    { q: 'Je tiens un restaurant près de la station École Vétérinaire : comment traiter sans fermer ?', a: 'En intervenant avant le service ou après la fermeture. Nous posons des postes numérotés et des pièges hors des zones de préparation, tenons le registre que vos procédures exigent (règlement (CE) 852/2004) et remettons une attestation. Les contrôles suivent le même principe.' },
    { q: 'Mon immeuble du centre a des caves reliées : les souris passent-elles d’un bâtiment à l’autre ?', a: 'C’est possible dès qu’un mur de cave, une gaine ou un réseau commun laisse un jour de 6 mm. Dans ce cas, seul un traitement coordonné entre syndics voisins donne un résultat durable. Notre constat écrit précise d’où viennent les traces, pour faciliter l’échange entre copropriétés.' },
    { q: 'Une souris prise vivante peut-elle être lâchée au parc du Vert-de-Maisons ou sur l’île de Charentonneau ?', a: 'Mieux vaut s’abstenir : l’université de Californie a constaté qu’une souris relâchée jusqu’à 800 mètres environ peut regagner son point de départ, et ces espaces verts sont entourés d’habitations. Un piège vivant n’a de sens qu’accompagné du rebouchage.' },
    { q: 'Je loue mon pavillon en courte durée : comment éviter les souris entre deux séjours ?', a: 'Rangez toute nourriture dans des boîtes fermées, videz poubelles et réfrigérateur au départ des voyageurs, faites vérifier aérations et bas de portes. En cas de traces, un traitement entre deux réservations, avec pièges hors de vue, permet d’agir sans gêner les séjours ([souris dans une location courte durée](/blog/souris-airbnb-saint-maur-des-fosses)).' },
    { q: 'Le fort de Charenton et ses talus attirent-ils les souris dans les rues voisines ?', a: 'Des talus enherbés et de vieux murs offrent des abris aux petits rongeurs. Pour les logements voisins, la défense reste la même : pas d’ouverture de plus de 6 mm en pied de façade, pas de nourriture accessible, des caves rangées. Si des traces apparaissent, le traitement porte sur le logement, et nous indiquons au gestionnaire les passages communs à fermer.' },
    { q: 'Pourquoi les souris se multiplient-elles si vite ?', a: 'La gestation ne dure que 18 à 21 jours, chaque femelle enchaîne jusqu’à 10 portées dans l’année, de 5 ou 6 souriceaux en moyenne, et ses petits sont eux-mêmes féconds à 5 ou 6 semaines (université de Californie). Mieux vaut lancer le traitement dès les premières crottes.' },
    { q: 'Que faire des crottes trouvées dans le tiroir à couverts ?', a: 'Aérez la cuisine pendant 30 minutes, mettez des gants, vaporisez une solution faite d’un volume d’eau de Javel pour neuf volumes d’eau et laissez agir 5 minutes avant d’essuyer avec du papier, jeté ensuite dans un sac fermé. Pas d’aspirateur ni de balayage à sec : ce sont les consignes des centres américains de contrôle des maladies. Lavez ensuite les couverts.' },
    { q: 'J’ai un chat et un bébé : quel dispositif posez-vous ?', a: 'Des postes fermés à clé et fixés, des pièges placés là où ni l’enfant ni l’animal n’accèdent, et des plaques engluées seulement dans les zones hors de portée. Pour éviter tout raticide, le [piège multicapture Ekomille](/services/deratisation-ecologique) capture les rongeurs sans produit.' },
    { q: 'Paille de fer et boîtiers à ultrasons : est-ce que ça marche ?', a: 'Pas vraiment. L’université de Californie juge l’utilité des ultrasons très limitée ([ultrasons anti-rongeurs](/blog/ultrasons-anti-rongeurs-efficaces)), et la paille de fer rouille vite dans une cave humide. Cuivre en treillis, inox en fibre ou mortier tiennent bien mieux.' },
    { q: 'Combien de visites faut-il pour venir à bout des souris ?', a: 'Une première visite pour le diagnostic et la pose, un contrôle, puis, si besoin ou selon ce que prévoit le devis, un second passage. Les pièges capturent dès les premières nuits, les appâts agissent en plusieurs jours (université de Californie).' },
    { q: 'Quelle différence entre votre dératiseur et un produit acheté en grande surface ?', a: 'Nos techniciens sont **Certibiocide** et utilisent des produits réservés aux professionnels, dans des postes verrouillés. Surtout, ils cherchent le nid et les passages, puis rebouchent : sans cette étape, de nouvelles souris prennent la place des premières. Le tout avec garantie d’un an et attestation.' },
    { q: 'Les souris transmettent-elles des maladies ?', a: 'Oui, plusieurs. La leptospirose d’abord : la souris figure parmi ses rongeurs réservoirs selon Santé publique France. L’université de Californie ajoute la salmonellose et la chorioméningite lymphocytaire. D’où l’importance de ne jamais toucher crottes ni nids à mains nues.' },
    { q: 'Intervenez-vous dans les villes qui entourent Maisons-Alfort ?', a: 'Oui, dans les six communes limitrophes : [Créteil](/souris/creteil), [Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), [Joinville-le-Pont](/souris/joinville-le-pont), [Saint-Maurice](/souris/saint-maurice), [Charenton-le-Pont](/souris/charenton-le-pont) et [Alfortville](/souris/alfortville). Pour les autres villes du département : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que prévoit votre garantie à Maisons-Alfort ?', a: 'Pendant **un an**, si les souris reviennent dans les lieux traités, nous revenons chercher le passage resté ouvert et traiter de nouveau. Devis gratuit : **07 68 07 72 19**, ou une photo par WhatsApp ; véhicule banalisé possible pour plus de discrétion.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Maisons-Alfort', 'géographie, transports, quartiers, histoire, toponymie'),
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
      titre: 'Souris à Maisons-Alfort (94700) : sept choses à savoir avant notre venue',
      points: [
        '**À partir de 120 € TTC** pour un appartement ; pavillon, commerce et copropriété sur devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**Est pavillonnaire, ouest plus dense** : la souris entre par le jardin d’un côté, par les sous-sols de l’autre.',
        '**6 mm** suffisent pour qu’une souris passe : nous rebouchons chaque ouverture repérée.',
        '**Crottes de 3 à 6 mm** : c’est une souris ; bien plus grosses, c’est un rat.',
        '**Caves et parkings** des résidences : traitement à demander au syndic ou au bailleur.',
        '**Pièges, plaques engluées, postes verrouillés**, ou piège Ekomille sans raticide.',
        '**Techniciens Certibiocide**, 7j/7, garantie 1 an, attestation fournie.',
      ],
    },
    barometre: 'Mesures, reproduction, crottes, maladies : les données sur la souris citées ici proviennent de deux universités américaines (Californie, Nebraska), de Santé publique France et de Wikipédia ; celles de la ville, de l’Insee. Pour aller plus loin : [notre page dédiée aux souris](/services/souris).',
    interventionNote: 'Comment se déroule une vraie capture ? Lisez [une capture à la plaque engluée, racontée depuis Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si vous venez de découvrir des traces : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    methodes: {
      titre: 'Les outils de notre dératiseur contre les souris à Maisons-Alfort',
      intro: 'Le parking d’un ensemble des Juilliottes, le garage d’un pavillon de Charentonneau et la réserve d’un restaurant d’Alfort n’appellent pas le même matériel. Voici notre palette de traitement pour l’élimination des souris.',
      items: [
        { t: 'Les pièges à ressort ou connectés', x: 'Toujours en paire, sur les trajets, à 3 mètres d’écart au plus. La version connectée signale chaque prise : idéale pour un sous-sol où l’on descend rarement.' },
        { t: 'La plaque engluée', x: 'À plat contre la paroi, sur le chemin habituel de la souris, et vérifiée à chaque visite. Jamais à portée d’un enfant ou d’un animal.' },
        { t: 'Le poste d’appâtage verrouillé', x: 'Un boîtier sous clé, garni par un technicien **Certibiocide** d’un appât biocide professionnel qui agit en plusieurs jours. Pour les parkings et les caves étendues.' },
        { t: 'Le multicapture sans produit', x: 'Le [piège Ekomille](/services/deratisation-ecologique) attrape les rongeurs sans raticide : adapté aux jardins potagers, aux crèches et aux foyers avec animaux.' },
        { t: 'Le colmatage', x: 'La clé du résultat dans le temps : cuivre, inox, grillage de 6 mm ou mortier, selon les matériaux recommandés par l’université du Nebraska.' },
      ],
    },
    pourquoi: {
      titre: 'Maisons-Alfort : six atouts de notre société de dératisation contre les souris',
      items: [
        { t: 'Une base sur l’autre rive', x: 'Saint-Maurice est voisine : contrôles et retours sous garantie s’organisent facilement.' },
        { t: 'Un tarif clair', x: 'Prix annoncé sur photo : à partir de 120 € TTC en appartement, devis gratuit ailleurs.' },
        { t: 'Un traitement qui commence par l’enquête', x: 'Nid, trajets, nourriture : la pose vient après le diagnostic.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, obligatoire pour manipuler les biocides professionnels.' },
        { t: 'Des entrées condamnées', x: 'Le rebouchage empêche une nouvelle colonie de s’installer.' },
        { t: 'Des preuves écrites', x: 'Un document écrit, à produire devant le bailleur, le syndic ou un inspecteur.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Maisons-Alfort : bons réflexes et faux pas',
      faire: [
        'Enfermer céréales, farine, sucre et croquettes dans des **contenants rigides et hermétiques**.',
        'Vider la **poubelle de cuisine** chaque soir.',
        'Photographier **crottes et dégâts**, une pièce posée à côté.',
        'Repérer **les pièces et les heures** où vous entendez la souris.',
        'Rendre accessibles **le garage, la cave** et le dessous des meubles de cuisine.',
      ],
      eviter: [
        'Aspirer ou balayer les crottes **sans protection**.',
        'Colmater **avant** le diagnostic : les trous guident notre recherche.',
        'Semer du **raticide du commerce** dans les placards.',
        'Laisser **croquettes et graines** accessibles la nuit.',
        'Compter sur un **répulsif électronique**.',
      ],
      note: 'Pour comprendre par où la souris est arrivée : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
    },
    tarifsIntro: 'À Maisons-Alfort, trois éléments font le prix : le type de lieu (appartement, maison avec sous-sol, boutique, parties communes), la surface touchée et le nombre d’ouvertures à colmater. Un appartement démarre à 120 € TTC ; les autres cas se chiffrent sur devis gratuit.',
    garantie: {
      titre: 'Souris de retour à Maisons-Alfort : notre garantie d’un an en pratique',
      paras: [
        'Si une souris refait surface, l’explication tient en général à un accès resté ouvert : jour derrière un meuble encastré, gaine partagée, grille de vide sanitaire, cave mitoyenne non traitée.',
        'Pendant **douze mois**, nous revenons constater, localiser l’entrée et reprendre le traitement des lieux prévus au devis. Et quand l’origine est dans les parties communes, notre compte rendu écrit vous sert d’argument auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, écoles et copropriétés de Maisons-Alfort : un plan de lutte contre les souris',
      intro: 'Stock souillé, câblage rongé, inspection défavorable : en milieu professionnel, une souris se paie cher. Nous calons le suivi sur vos horaires.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Dispositif numéroté, registre et attestation conformes au règlement 852/2004, visites hors service.' },
        { t: 'Bureaux et locaux d’activité', x: 'Faux plafonds, goulottes et cuisines d’équipe traités en dehors des heures de travail.' },
        { t: 'Syndics et bailleurs', x: 'Sous-sols, parkings et locaux à déchets couverts ensemble, compte rendu par zone.' },
        { t: 'Établissements d’enseignement', x: 'Interventions pendant les congés ou hors des cours, méthode sans raticide possible.' },
      ],
    },
    prevention: {
      titre: 'Maisons-Alfort : empêcher les souris de revenir après le traitement',
      items: [
        { t: 'Les entrées', x: 'Contrôlez au printemps et à l’automne pieds de façade, grilles et passages de tuyaux ; fermez tout jour de 6 mm ou plus.' },
        { t: 'Le jardin', x: 'Composteur fermé, bois de chauffage loin des murs, fruits tombés ramassés, mangeoires à distance de la maison.' },
        { t: 'La cuisine', x: 'Aliments en contenants rigides, miettes balayées le soir, gamelles rentrées.' },
        { t: 'Le sous-sol', x: 'Étagères plutôt que cartons au sol, textiles en bacs fermés, cave rangée.' },
        { t: 'La veille', x: 'Un piège contre le mur du garage ou de la cave alerte dès la première souris revenue.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Maisons-Alfort (94700) : un exterminateur à deux pas, sur l’autre rive',
      paras: [
        'Une souris qui court dans la chambre d’un bébé, des crottes sur le plan de travail d’un restaurant avant un contrôle, une odeur de câble grillé près d’un tableau électrique : ce sont des **urgences**, prises en priorité, même le soir et le week-end.',
        'Un coup de fil au **07 68 07 72 19**, ou une photo sur WhatsApp, et nous convenons du prix et de l’horaire. Le technicien traverse la Marne avec pièges, postes sécurisés et matériel de colmatage, et commence l’élimination dès la première visite.',
      ],
    },
    mairieNote: 'À Maisons-Alfort, des souris dans un immeuble se signalent en premier lieu au syndic ou au bailleur. Si la source est un logement voisin laissé à l’abandon ou un terrain mal entretenu et que rien n’avance, vous pouvez saisir la mairie, chargée de veiller à l’hygiène et à la salubrité.',
  },
}
export default fiche
