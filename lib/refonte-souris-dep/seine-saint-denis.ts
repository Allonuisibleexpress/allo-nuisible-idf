// Souris en Seine-Saint-Denis (93) : page département écrite le 23/12/2026.
// Fil conducteur : le garde-manger. Avant de demander par où la souris entre, on cherche ce qu’elle mange et où c’est rangé.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 39 communes), dossiers seine-saint-denis.txt, saint-denis.txt et tremblay-en-france.txt.
// L’Insee mesure des logements et des ménages, jamais des souris ni la tenue d’une cuisine.
// Écartés : temps de trajet, lien entre canaux, chantiers ou marchés et souris (aucune source), noms d’entreprises.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('93', 'Seine-Saint-Denis')
const COMMUNES = { label: 'Insee, dossiers complets des 39 communes de la Seine-Saint-Denis : logements, ménages (RP 2023) et hôtels au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const INSEE_TREMBLAY = { label: 'Insee, dossier complet, Tremblay-en-France (93073) : hôtels et chambres au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93073' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 39 communes de la Seine-Saint-Denis', url: 'https://geo.api.gouv.fr/departements/93/communes?fields=nom,code,population' }
const WIKI_93 = wiki('Seine-Saint-Denis', 'canaux de l’Ourcq, Saint-Denis et de Chelles, Seine, Marne')
const WIKI_SD = wiki('Saint-Denis (Seine-Saint-Denis)', 'halle et marché')
const WIKI_TREMBLAY = wiki('Tremblay-en-France', 'emprise de l’aéroport de Paris-Charles-de-Gaulle')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un sac de croquettes au garage à Livry-Gargan, une étagère de pâtes à Pantin, une réserve d’épicerie à Montreuil : pour une souris, la Seine-Saint-Denis se lit comme un buffet. Avant de chercher par où elle entre, nous cherchons ce qu’elle vient manger. Voici, pour les 39 communes, les garde-manger à surveiller et la façon de les fermer.',
  societe: {
    titre: 'Société de dératisation en Seine-Saint-Denis (93) : remonter de la miette jusqu’à la souris',
    paras: [
      'Une souris ne choisit pas une ville, ni un quartier, ni une famille. Elle choisit une nourriture facile, avec un abri tout près. Une cuisine impeccable contient aussi du riz, de la farine et du pain ; il suffit d’un paquet souple posé contre une cloison percée. Notre **société de dératisation** commence donc par une question sans jugement : dans votre logement, qu’est-ce qui se mange et qui n’est pas enfermé ?',
      'La réponse change nettement d’un bout à l’autre du département. Celui-ci réunit **1 704 316 habitants**, **551 376 appartements** et **160 836 maisons** (Insee, 2023). Ici un studio où tout tient dans un placard, là un pavillon avec cellier, garage et cabanon. Le technicien, titulaire du **Certibiocide**, vient de Saint-Maurice (94) et peut passer en semaine, le soir ou le week-end.',
      'Si ce sont des rats qui ouvrent les sacs-poubelle ou creusent sous l’abri, le traitement est différent : lisez [dératisation en Seine-Saint-Denis](/deratisation/seine-saint-denis). Si vous trouvez des insectes dans le même placard, voyez les [cafards dans le 93](/cafards/seine-saint-denis). Les autres nuisibles sont réunis sur la page [Seine-Saint-Denis](/zones/seine-saint-denis).',
    ],
  },
  chiffres: [
    { valeur: '22,1 %', texte: 'des logements du département sont des maisons. Dans une maison, les réserves se dispersent : cuisine, cellier, garage, abri. Chacune mérite un coup de lampe.', source: INSEE },
    { valeur: '18,8 % / 44,4 %', texte: 'la part de personnes vivant seules à Clichy-sous-Bois, puis à Montreuil. D’un côté de grandes courses à stocker, de l’autre un placard que l’on ouvre moins.', source: COMMUNES },
    { valeur: '2 197 chambres', texte: 'd’hôtel à Tremblay-en-France, plus que dans toute autre ville du 93. Cuisines, offices et réserves y demandent un suivi régulier plutôt qu’une réaction au coup par coup.', source: INSEE_TREMBLAY },
    { valeur: '40 sorties', texte: 'possibles en une seule journée depuis le nid (université du Nebraska). Une souris passe et repasse : un paquet ouvert ne reste pas longtemps ignoré.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris en Seine-Saint-Denis : huit garde-manger pour situer vos 39 communes',
    intro: 'Un même animal, mais pas les mêmes provisions. Nous avons rapproché les villes d’après leurs logements et leurs activités, afin de vous indiquer la réserve à ouvrir en premier. Ce classement ne dit pas où il y a des souris : il dit où regarder si vous en avez une.',
    zones: [
      {
        nom: 'Le placard unique : Pantin, Saint-Ouen-sur-Seine, Aubervilliers, Le Pré-Saint-Gervais, Le Bourget',
        texte: 'Les petites surfaces y pèsent lourd. Les logements d’une pièce forment **18,6 %** des résidences principales à Aubervilliers, 17,0 % au Bourget, 15,9 % au Pré-Saint-Gervais, 14,3 % à Saint-Ouen, 13,5 % à Pantin. Toute la nourriture tient alors dans un meuble, parfois à un pas du lit. C’est un avantage : quelques boîtes rigides suffisent à couper les vivres. Le technicien vide ce meuble avec vous, regarde son dos, puis traite la cloison qui le porte. Pour les rongeurs du canal, voyez les [rats à Pantin](/deratisation/pantin).',
        photo: photoVille('pantin', 'briques.jpg', 'Une façade de brique et de céramique rue Jacquart à Pantin', 'Une **façade de brique à Pantin** : dans un petit logement, le placard et le passage de la souris peuvent se trouver sur le même mur.', 'Parisette', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Briques7.JPG'),
      },
      {
        nom: 'La réserve sous l’appartement : Montreuil, Bagnolet, Les Lilas, Romainville, Saint-Denis',
        texte: 'Un commerce au rez-de-chaussée, des habitants au-dessus : deux garde-manger pour un seul bâtiment. Aux [Lilas](/souris/les-lilas), notre page détaille ces planchers et ces murs partagés. Saint-Denis possède une halle qui accueille trois matinées par semaine le plus grand marché d’Île-de-France, d’après Wikipédia. À Bagnolet, six hôtels totalisent **1 630 chambres**. À Romainville, **29,8 %** des résidences principales datent de 2006 à 2020. Dans tous ces cas, nous comparons la réserve et la cuisine du dessus avant de choisir où piéger.',
        photo: photoVille('les-lilas', 'fabrique-boutons.jpg', 'L’ancienne fabrique de boutons à verrière aux Lilas', 'L’**ancienne fabrique de boutons** des Lilas : quand un bâtiment change d’usage, ses anciens passages de câbles et de tuyaux sont à vérifier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fabrique_Boutons_Lilas_-_Les_Lilas_(FR93)_-_2021-05-03_-_1.jpg'),
      },
      {
        nom: 'La cuisine et la cage d’escalier : Dugny, Villetaneuse, L’Île-Saint-Denis, Stains, Bobigny',
        texte: 'Le logement social y accueille un ménage sur deux, un peu moins ou bien davantage : **64,1 %** à Dugny, 51,8 % à Villetaneuse, 51,4 % à L’Île-Saint-Denis, 50,3 % à Stains, 49,0 % à Bobigny. La souris ne connaît pas les baux, mais elle peut profiter d’une cuisine le soir et d’un local à déchets la nuit. Traiter l’un sans regarder l’autre revient à fermer une table sur deux. Un signalement écrit au gestionnaire permet d’ouvrir gaine, cellier et local commun le jour de la visite.',
        photo: photoVille('stains', 'avenue-solon.jpg', 'Carte postale ancienne : l’avenue Solon à Stains, des immeubles à bow-windows, un lampadaire central et des automobiles anciennes', 'L’**avenue Solon à Stains** sur une carte ancienne : dans un immeuble qui a vécu, chaque époque a laissé ses percements.', 'Scan Claude Shoshany', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:STAINS_Avenue_Solon.JPG'),
      },
      {
        nom: 'Les courses pour plusieurs : Clichy-sous-Bois, Sevran, La Courneuve, Le Blanc-Mesnil, Aulnay-sous-Bois',
        texte: 'Dans ces cinq villes, moins de trois ménages sur dix comptent une seule personne : **18,8 %** à Clichy-sous-Bois, 25,6 % à Sevran, 27,4 % à La Courneuve, 28,3 % au Blanc-Mesnil, 29,7 % à Aulnay, contre 35,4 % dans l’ensemble du département. Qui cuisine pour cinq achète des sacs, pas des sachets. Riz, semoule et farine en grand format se gardent dans un bidon à couvercle, jamais au sol du balcon ou du couloir. C’est le premier geste que nous vérifions.',
        photo: photoVille('le-blanc-mesnil', 'allee-arc-en-ciel.jpg', 'Deux immeubles jaunes à balcons filants de part et d’autre d’un terre-plein d’herbe sèche planté d’arbres, allée de l’Arc-en-Ciel au Blanc-Mesnil', 'L’**allée de l’Arc-en-Ciel** au Blanc-Mesnil : sur un balcon filant, un sac de provisions peut être accessible depuis l’extérieur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Arc_Ciel_-_Le_Blanc-Mesnil_(FR93)_-_2022-08-21_-_1.jpg'),
      },
      {
        nom: 'Le garage aux croquettes : Drancy, Livry-Gargan, Gagny, Villemomble, Les Pavillons-sous-Bois, Neuilly-Plaisance, Le Raincy',
        texte: 'Drancy compte **10 963 maisons**, Gagny 7 720, Livry-Gargan 7 569. Elles forment 43,9 % des logements à Gagny, 38,1 % à Neuilly-Plaisance, 37,9 % aux Pavillons-sous-Bois, 36,3 % à Villemomble et 27,9 % au Raincy. Le garage y sert de second placard : nourriture du chien, pommes de terre, graines, conserves. Or sa porte ferme rarement au millimètre. Nous plaçons donc les premiers pièges entre le garage et la cuisine, sur le trajet que la souris fait à couvert.',
        photo: photoVille('livry-gargan', 'allee-joinville.jpg', 'Pavillons à toits de tuiles brunes avec lucarne et cheminée derrière des haies taillées, un muret de pierre, un portail vert et un bouleau, allée de Joinville à Livry-Gargan', 'L’**allée de Joinville** à Livry-Gargan : derrière la haie, le garage et ses réserves passent avant la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Joinville_-_Livry-Gargan_(FR93)_-_2022-11-12_-_1.jpg'),
      },
      {
        nom: 'Le cabanon et le potager : Coubron, Gournay-sur-Marne, Montfermeil, Vaujours',
        texte: 'À Coubron, deux logements sur trois sont des maisons (**66,5 %**) ; à Gournay-sur-Marne, 58,9 % ; à Montfermeil, 56,3 % ; à Vaujours, 37,9 %. Les provisions sortent du bâtiment : semences, grains pour les poules, fruits tombés, mangeoire d’hiver. Dehors, une souris vit moins d’un an ; sous abri, deux à trois ans, indique Wikipédia. Autrement dit, la remise tiède vaut mieux que la haie. Nous inspectons d’abord les annexes, puis nous vérifions que rien ne les relie à la maison.',
        photo: photoVille('gournay-sur-marne', 'allee-sequoias.jpg', 'Garages à portes basculantes, portique de poutres en bois et portail vert devant des maisons à lucarnes, allée des Séquoias à Gournay-sur-Marne', 'L’**allée des Séquoias** à Gournay-sur-Marne : sous une porte basculante, un joint usé laisse vite les 6 mm nécessaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_S%C3%A9quoias_-_Gournay-sur-Marne_(FR93)_-_2021-10-04_-_1.jpg'),
      },
      {
        nom: 'Le petit déjeuner de l’hôtel : Tremblay-en-France et Villepinte',
        texte: 'Une part de l’aéroport de Paris-Charles-de-Gaulle se trouve sur le territoire de Tremblay-en-France (Wikipédia), qui compte **neuf hôtels et 2 197 chambres**. Villepinte en ajoute huit, pour 696 chambres. Buffet, office, stock de viennoiseries, repas livrés : les denrées circulent à toute heure. Mais ces communes sont aussi habitées, avec 50,4 % de maisons à Tremblay et 42,3 % à Villepinte. Pour l’hôtelier, un plan de surveillance ; pour la famille, un traitement de la cuisine et du garage.',
        photo: photoVille('tremblay-en-france', 'avenue-chenes.jpg', 'Avenue des Chênes à Tremblay-en-France : trottoir rouge, treillis vert sur muret et photinia aux pousses écarlates devant une maison à lucarnes', 'L’**avenue des Chênes** à Tremblay-en-France : à côté des hôtels, des maisons dont le cellier compte tout autant.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Ch%C3%AAnes_-_Tremblay-en-France_(FR93)_-_2023-04-07_-_1.jpg'),
      },
      {
        nom: 'Le local à déchets : Épinay-sur-Seine, Bondy, Noisy-le-Sec, Rosny-sous-Bois, Neuilly-sur-Marne, Noisy-le-Grand',
        texte: 'De 71,2 % d’appartements à Bondy à 83,0 % à Épinay-sur-Seine, ces six villes mêlent grandes résidences et rues de pavillons. À Noisy-le-Grand, **41,4 %** des résidences principales ont été achevées de 1971 à 1990 ; à Neuilly-sur-Marne, 39,9 %. Dans un ensemble de cette époque, sous-sol, parking et local à bacs communiquent parfois. Un bac fermé, un sol lavé et une porte qui claque retirent une source de nourriture à tout l’immeuble. Le traitement des étages en devient plus simple.',
        photo: photoVille('rosny-sous-bois', 'boissiere-toits.jpg', 'Toits de tuiles, lucarnes et cheminées de pavillons entourés d’arbres dans le secteur de la Boissière à Rosny-sous-Bois', 'Les **toits de la Boissière** à Rosny-sous-Bois : la ville a aussi ses pavillons, où l’on inspecte combles et cellier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Boissi%C3%A8re_-_Rosny-sous-Bois_(FR93)_-_2026-05-24_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui a ouvert le paquet ? Reconnaître une souris à table, partout dans le 93',
    intro: 'Un trou dans un sachet peut avoir plusieurs auteurs : une souris, un rat, un insecte, ou simplement une déchirure. Avant tout traitement, comparez ce que vous trouvez avec ces quatre images.',
    items: [
      {
        nom: 'La convive : une petite souris grise',
        texte: 'Museau pointu, oreilles larges, corps menu : la souris domestique ne dépasse pas **18 cm**, queue comprise (université de Californie). Elle saute à environ **25 cm** (université du Nebraska), donc une étagère basse ou un tabouret ne protège rien. Un animal nettement plus gros devant la gamelle ? Il s’agit peut-être d’un rat, et le [guide des rongeurs](/blog/guide-des-rongeurs) vous aidera à trancher.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** sur le béton : au sous-sol comme au garage, elle cherche d’abord ce qui se grignote.' },
      },
      {
        nom: 'L’addition : des crottes près de la nourriture',
        texte: 'Des grains sombres de **3 à 6 mm**, déposés au rythme de **50 à 75 par jour** par animal, d’après l’université du Nebraska. S’ils entourent le grille-pain, la gamelle ou le sac de riz, vous connaissez déjà le menu. Des crottes d’un centimètre et plus orientent vers le rat. Voici [comment les départager](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à l’échelle d’une pièce : leur position autour d’un aliment en dit plus que leur nombre.' },
      },
      {
        nom: 'La table : un fond de placard visité',
        texte: 'Coin de carton rongé, miettes poussées vers l’arrière, odeur de musc : la souris s’attable là où personne ne regarde. Sortez les paquets un par un au-dessus d’un plateau. Jetez ceux qui sont entamés ou souillés, gardez une photo, puis enfermez le reste. Le meuble vide montre enfin le trou par lequel elle arrive.',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** marqué de crottes : on retire les denrées avant de poser le moindre piège.' },
      },
      {
        nom: 'La porte de service : une fente de quelques millimètres',
        texte: 'Une souris se glisse dans une ouverture d’environ **6 mm**. Entre une dalle et un mur, au passage d’un tuyau, au bas d’une porte de garage, c’est vite trouvé. Boucher avant de capturer peut l’enfermer chez vous ; capturer sans boucher laisse la place à la suivante. L’ordre compte : nourriture, pièges, puis [fermeture des entrées](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris au bord d’une fente** : ce passage discret mène parfois tout droit au cellier.' },
      },
    ],
  },
  local: {
    titre: 'Repas, réserves, déménagements : ce que la vie quotidienne du 93 change face aux souris',
    paras: [
      'La Seine-Saint-Denis est un département de familles. Les moins de 15 ans y sont **364 507**, soit 21,4 % des habitants (Insee, 2023). Goûter dans la chambre, compote dans le cartable, gâteau sous le canapé : rien d’anormal, mais une souris n’en demande pas davantage. Plutôt que d’interdire, choisissez une seule pièce où l’on mange et une boîte où finissent les paquets entamés. Le balayage du soir devient alors très court.',
      'On construit aussi à un rythme soutenu. Le nombre de logements est passé de **671 680 en 2017 à 728 182 en 2023**. Un appartement livré la veille n’a pas de souris par nature, mais il a des tuyaux, des gaines et parfois un joint oublié. Avant de poser les meubles de cuisine, éclairez les percements du mur. Reboucher un trou visible prend quelques minutes, démonter une cuisine équipée demande une journée.',
      'Le mouvement des ménages crée un autre moment délicat. **71 996** se sont installés depuis moins de deux ans. Un logement vidé laisse derrière lui des miettes sous les plinthes et un appareil abandonné. Un logement que l’on remplit reçoit des cartons venus d’une cave. Entre les deux, une heure suffit pour inspecter l’évier, le four et les placards bas. Les **43 944 logements vacants** méritent le même examen, à l’initiative de leur propriétaire.',
      'Reste l’eau, qui inquiète près des canaux de l’Ourcq, Saint-Denis et de Chelles. La souris domestique s’en passe : ses aliments lui en fournissent assez, selon l’université de Californie. Une rive ne suffit donc pas à l’expliquer, un sac de graines si. Le rat, en revanche, aime les berges. Cette différence oriente le traitement dès le premier appel : intérieur et placards pour l’une, abords et réseaux pour l’autre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris en Seine-Saint-Denis (93) : couper les vivres, capturer, fermer',
    etapes: [
      { t: 'Le menu par téléphone', x: 'Dites-nous ce qui a été grignoté, dans quelle pièce et depuis quand. Une photo par WhatsApp au **07 68 07 72 19** aide à confirmer l’espèce. Le traitement d’un appartement est proposé **dès 120 € TTC** ; pavillon, commerce et immeuble font l’objet d’un devis gratuit ([voir les tarifs](/tarifs/deratisation)).' },
      { t: 'L’inventaire des réserves', x: 'Sur place, le technicien fait le tour de tout ce qui se mange : cuisine, cellier, garage, gamelles, local à déchets si l’accès est possible. Il suit ensuite les crottes de la nourriture vers le nid, que la souris installe en général à moins de 9 mètres.' },
      { t: 'La capture quand la table est vide', x: 'Un piège intéresse davantage une souris qui n’a plus de buffet. Nous posons pièges mécaniques ou connectés et plaques engluées sur ses trajets. Un appât raticide, s’il est nécessaire, reste dans un poste verrouillé. L’[Ekomille](/services/deratisation-ecologique) offre une voie sans raticide.' },
      { t: 'La fermeture de la cuisine', x: 'Après les dernières prises, tuyaux, plinthes et seuils sont rebouchés avec des matériaux durs. Un second passage est organisé si besoin. Vous recevez une attestation et la **garantie d’un an** commence sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris en Seine-Saint-Denis (93) : cinq cas types, cinq garde-manger',
    cas: [
      { t: 'Cas type : le bidon de riz qui n’en était pas un', x: 'Une famille d’Aulnay range un sac de dix kilos dans un coffre en tissu. Des crottes apparaissent derrière le canapé, à l’autre bout du séjour : la souris mange d’un côté et s’abrite de l’autre. On passe au bidon rigide, on piège derrière le coffre et le canapé, puis on referme le tour du radiateur.' },
      { t: 'Cas type : la gamelle de minuit', x: 'Dans un pavillon de Drancy, le chien mange le soir et laisse la moitié. Des crottes longent le mur entre buanderie et cuisine. La gamelle est relevée après le repas, le sac de croquettes enfermé. Privée de souper, la souris devient plus attentive aux pièges.' },
      { t: 'Cas type : l’épicerie et le premier étage', x: 'L’habitante entend gratter au-dessus de la réserve d’un commerce. Le gérant, lui, a jeté deux cartons percés. Un contrôle des deux côtés montre le même passage de tuyau. Chacun reçoit son devis, les pièges sont posés le même jour, l’ouverture est scellée une fois les prises terminées.' },
      { t: 'Cas type : la chambre d’un foyer', x: 'Un résident cuisine dans sa chambre, faute d’horaires compatibles avec le réfectoire. Des traces apparaissent sous le lit. La direction fournit une boîte fermée à chaque occupant et fait vérifier les chambres mitoyennes. Le traitement reste ciblé, sans déménager tout l’étage.' },
      { t: 'Cas type : la remise de Coubron', x: 'Graines, bulbes et vieux coussins voisinent sous une bâche. Au premier froid, une souris est vue dans la véranda. On vide la remise, on traite les deux endroits, on refait le seuil de la véranda. Les semences passent l’hiver dans une boîte métallique.' },
    ],
  },
  quiPaie: {
    titre: 'Souris en logement social, en location ou en pavillon : qui règle le traitement dans le 93 ?',
    paras: [
      'Six ménages sur dix sont locataires en Seine-Saint-Denis : **407 483**, soit 60,5 %. La loi du 6 juillet 1989, dans son article 6, demande au bailleur de remettre un logement sans espèces nuisibles ni parasites. Avertissez-le dès les premières crottes, par lettre ou par message daté. S’il invoque des provisions mal rangées, vos photos de placards fermés et de trous autour des tuyaux nourriront une discussion plus équilibrée.',
      'Le logement social concerne **209 032 ménages**, près d’un sur trois, avec un écart très large entre Dugny (64,1 %) et Coubron (5,8 %). Le gardien ou l’agence recueille les signalements ; demandez un numéro de dossier. Pour les caves, gaines et locaux à déchets, le gestionnaire commande la dératisation. Service-public.fr range cette dépense, pour les parties communes, parmi les charges récupérables sur les locataires.',
      'Les propriétaires occupants, **37,5 %** des ménages, décident et paient pour leur logement. En copropriété, ils ont intérêt à prévenir le syndic si la nourriture se trouve dans une partie commune. En cas de blocage, l’**ADIL** du département informe gratuitement, et un **conciliateur de justice** peut réunir les deux parties. Notre article sur [le partage des frais](/blog/nuisibles-location-copropriete-qui-paie) résume les situations courantes.',
    ],
  },
  faq: [
    { q: 'Dans quelles villes de Seine-Saint-Denis traitez-vous les souris ?', a: 'Dans les **39 communes** : de Saint-Ouen à Gournay-sur-Marne, d’Épinay-sur-Seine à Coubron. Nous intervenons chez les particuliers, dans les copropriétés, les commerces, les hôtels, les bureaux et les foyers. Le numéro reste le même quelle que soit la ville : 07 68 07 72 19.' },
    { q: 'Ma cuisine est propre : pourquoi ai-je une souris ?', a: 'Parce que propre ne veut pas dire vide. Un paquet de farine, une corbeille de pain ou la gamelle du chat lui suffisent, et la propreté du sol n’y change rien. Il faut aussi un passage ouvert. Votre ménage n’est pas en cause : cherchez le trou et l’aliment accessible.' },
    { q: 'Quels aliments faut-il enfermer en premier ?', a: 'Tout ce qui est sec et ouvert : céréales, farine, riz, biscuits, fruits secs, puis les croquettes et les graines d’oiseaux. Le verre et le métal sont les plus sûrs. Les conserves peuvent rester en place. Commencez par l’étagère la plus basse et le placard le plus proche de l’évier.' },
    { q: 'Comment stocker de grandes quantités sans attirer les rongeurs ?', a: 'Un bidon alimentaire rigide avec un couvercle qui se visse, posé sur un support dégagé du mur. Notez la date d’achat et finissez un sac avant d’en ouvrir un autre. Évitez le balcon et la cave : on y va moins, donc on y découvre les dégâts trop tard.' },
    { q: 'Faut-il jeter un paquet grignoté sur un seul coin ?', a: 'Oui, même si le reste paraît intact : la souris a pu y laisser urine et crottes. Emballez-le dans un sac fermé avant de le mettre à la poubelle. Essuyez les bocaux voisins avec un produit désinfectant, puis lavez-vous les mains. Photographiez le trou avant, il aide à identifier l’animal.' },
    { q: 'Le prix est-il le même pour un studio à Aubervilliers et un pavillon à Gagny ?', a: 'Non, car le travail diffère. Pour un appartement, le traitement est proposé **dès 120 € TTC**. Une maison demande de vérifier garage, cellier, combles et abords : son prix figure sur un devis gratuit. La commune, elle, ne modifie pas le tarif.' },
    { q: 'Après combien de temps pouvez-vous passer dans le 93 ?', a: 'Le créneau est donné à l’appel, selon le planning et votre disponibilité. Nous travaillons aussi le soir et le week-end. Pour ne pas perdre de temps, indiquez le code d’entrée, l’étage et les locaux à ouvrir ; prévenez le gardien si une cave ou une gaine est concernée.' },
    { q: 'Mon immeuble est neuf, à Saint-Ouen ou à Romainville : une souris est-elle possible ?', a: 'Oui. La souris regarde les ouvertures, pas l’année du permis. Contrôlez les arrivées sous l’évier, le tableau électrique et les plinthes. Si l’immeuble vient d’être livré, signalez aussi le défaut de rebouchage au vendeur ou au gestionnaire, avec une photo de chaque percement.' },
    { q: 'Une souris près du canal de l’Ourcq, est-ce plutôt un rat ?', a: 'Dehors, au bord de l’eau, le rat est l’hypothèse la plus probable. Dans un placard de cuisine, avec des crottes de 3 à 6 mm, c’est la souris. En cas de doute, envoyez les deux photos : l’animal ou ses traces, et l’endroit où vous les avez trouvées.' },
    { q: 'Nous avons des poules à Montfermeil : comment nourrir sans inviter les souris ?', a: 'Distribuez la ration du jour, retirez les restes le soir et gardez le grain dans un contenant métallique. Surélevez l’abri et taillez l’herbe autour. Dites-nous que vous avez des animaux : le dispositif sera choisi hors de leur portée, avec une option sans raticide.' },
    { q: 'Le composteur du jardin peut-il nourrir des souris ?', a: 'Oui, surtout s’il reçoit pain, pâtes ou restes cuits. Limitez-vous aux épluchures et aux déchets du jardin, brassez le tas et posez un grillage à mailles de 6 mm sous le bac. Éloignez-le de la maison. S’il abrite un gros terrier, lisez plutôt [rat et compost](/blog/rat-compost).' },
    { q: 'Un marché s’installe près de chez moi : dois-je craindre les souris ?', a: 'Un marché n’apporte pas forcément de souris, et une souris s’éloigne peu de son nid. Fermez simplement votre porte de hall, sortez les sacs au bon horaire et surveillez le local à bacs. Le commerçant, de son côté, doit protéger son lieu de stockage entre deux marchés.' },
    { q: 'Je dirige un entrepôt près de Roissy : que contrôler à la réception des palettes ?', a: 'Les films percés, les crottes sur le bois, les cartons du bas et les produits alimentaires isolés. Mettez à part le lot suspect avant de le ranger. Nous plaçons ensuite des pièges aux quais, le long des murs et près de la salle de pause, avec un relevé par point.' },
    { q: 'Comment un bailleur peut-il traiter plusieurs résidences du 93 à la fois ?', a: 'À partir des signalements, résidence par résidence : étage, date, local à déchets concerné ou non. Nous chiffrons chaque site séparément, puis nous regroupons les visites lorsque les accès sont prêts. Une affiche dans le hall explique aux habitants ce qui est posé et ce qu’ils peuvent enfermer.' },
    { q: 'Des poussettes et des goûters dans le local à vélos : est-ce un problème ?', a: 'Les miettes d’une poussette suffisent à nourrir une souris de passage. Secouez-la dehors et ne laissez pas de sac de nourriture accroché au guidon. Demandez au gestionnaire un nettoyage du sol et un bas de porte en bon état. Un piège de contrôle dira si le local est visité.' },
    { q: 'Peut-on traiter un logement avec un bébé et un chat ?', a: 'Oui, en choisissant des emplacements inaccessibles : derrière un socle fixé, sous un meuble fermé, dans un poste à clé. Aucune plaque collante ne reste à découvert. Signalez l’âge de l’enfant et les habitudes de l’animal. Une solution uniquement mécanique est possible dans bien des logements.' },
    { q: 'Combien de jours faut-il pour l’élimination des souris ?', a: 'Un piège peut prendre dès la première nuit, un appât met plusieurs jours. Tout dépend du nombre d’animaux et des repas encore disponibles : une cuisine bien fermée accélère les choses. On considère l’affaire réglée quand un sol nettoyé reste sans crottes et que les pièges ne prennent plus.' },
    { q: 'Les appareils à ultrasons protègent-ils un garde-manger ?', a: 'N’y comptez pas. L’université de Californie juge leur utilité très limitée. Une souris qui a trouvé du riz n’a guère de raison d’y renoncer pour un bruit. Une boîte étanche rend un bien meilleur service ([notre article sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)).' },
    { q: 'Comment désinfecter une étagère où des souris ont mangé ?', a: 'Ouvrez les fenêtres trente minutes et enfilez des gants. Mouillez les crottes avec un volume de Javel pour neuf volumes d’eau, patientez cinq minutes, puis essuyez avec du papier jetable. N’utilisez ni balai ni aspirateur, recommandent les CDC américains. La souris figure parmi les réservoirs de la leptospirose (Santé publique France).' },
    { q: 'Fournissez-vous un justificatif pour un contrôle d’hygiène ?', a: 'Oui, une attestation d’intervention, avec la date, l’adresse et la méthode. Elle complète vos procédures internes, que le règlement (CE) 852/2004 demande aux exploitants alimentaires. Gardez-la avec le plan des pièges et les relevés, à portée de main dans l’établissement.' },
    { q: 'Traitez-vous aussi les villes voisines, hors de la Seine-Saint-Denis ?', a: 'Oui : [Paris](/souris/paris) au sud-ouest, les [Hauts-de-Seine](/souris/hauts-de-seine) à l’ouest, le [Val-d’Oise](/souris/val-d-oise) au nord, la [Seine-et-Marne](/souris/seine-et-marne) à l’est et le [Val-de-Marne](/souris/val-de-marne) au sud. Pour un même propriétaire, plusieurs adresses peuvent être signalées en un seul appel.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, INSEE_TREMBLAY, GEO_DEP, WIKI_93, WIKI_SD, WIKI_TREMBLAY, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris en Seine-Saint-Denis (93) : sept choses à retenir près du garde-manger',
      points: [
        '**Chercher le repas** : le paquet ouvert indique où commencer.',
        '**Enfermer** : verre, métal ou bidon rigide, surtout pour les grands sacs.',
        '**Reconnaître** : crottes de 3 à 6 mm pour la souris, plus longues pour le rat.',
        '**Traiter** : pièges, plaques ou postes verrouillés, puis rebouchage des passages.',
        '**Budget** : dès 120 € TTC pour un appartement, devis gratuit ailleurs ([tarifs dératisation](/tarifs/deratisation)).',
        '**Prévenir** : bailleur ou syndic si le local à déchets, la cave ou la gaine est touché.',
        '**Garder** : l’attestation, avec une garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Les données sur les logements, les ménages et les hôtels proviennent de l’Insee. Elles décrivent comment on habite le 93, pas la présence de souris ni la façon dont chacun tient sa cuisine. Les faits sur l’animal viennent des universités de Californie et du Nebraska. Notre méthode complète est sur la page [traitement des souris](/services/souris).',
    interventionNote: 'Curieux de savoir ce qu’un piège bien placé peut prendre ? Voyez [trois rongeurs capturés sur des plaques](/blog/trois-rongeurs-captures-plaques-glu), ou le récit d’une [souris dans un appartement de Paris 11e](/blog/souris-plaque-engluee-paris-11).',
    methodes: {
      titre: 'Quel traitement pour quel garde-manger, d’un studio d’Aubervilliers à une remise de Vaujours ?',
      intro: 'Le lieu où la souris mange décide du matériel. Une cuisine utilisée trois fois par jour et une cabane ouverte le dimanche ne s’équipent pas de la même façon.',
      items: [
        { t: 'Placard de cuisine : la plaque discrète', x: 'Glissée à plat derrière le socle ou contre le dos du meuble, une fois les denrées retirées. Elle ne prend pas de place et montre clairement par quel côté l’animal circule.' },
        { t: 'Garage et cellier : le piège mécanique', x: 'Par paires, contre le mur, avec 3 mètres d’écart au plus. Il supporte le froid et la poussière. Nous l’installons entre la réserve et la porte de la maison, là où la souris doit passer.' },
        { t: 'Hôtel, réserve de commerce : le piège connecté', x: 'Une alerte signale la prise, sans ouvrir vingt boîtiers chaque matin. L’équipe garde ses horaires, et le relevé des prises s’ajoute au dossier d’hygiène.' },
        { t: 'Local à déchets, sous-sol : le poste verrouillé', x: 'Il contient un appât réservé aux professionnels, hors de portée des habitants. Le technicien Certibiocide le fixe, le numérote et contrôle la consommation. L’effet se mesure en jours, pas en heures.' },
        { t: 'Poulailler, potager, famille prudente : l’Ekomille', x: 'Un [piège multicapture sans raticide](/services/deratisation-ecologique), placé près du trajet des rongeurs. Il convient quand on ne veut aucun appât toxique autour des animaux ou des légumes.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre équipe contre les souris en Seine-Saint-Denis ?',
      items: [
        { t: 'Aucun reproche', x: 'Nous parlons de paquets, de trous et de trajets. Une souris n’est pas un jugement sur votre façon de vivre.' },
        { t: 'Un ordre logique', x: 'Fermer les réserves d’abord, capturer ensuite, reboucher enfin. Chaque étape prépare la suivante.' },
        { t: 'Des conseils qui coûtent peu', x: 'Un bidon, un bocal, un bas de porte : nous indiquons ce qui sert vraiment avant de vendre un appareil.' },
        { t: 'Un dératiseur certifié', x: 'Le Certibiocide est exigé pour employer les produits professionnels. Nos techniciens en sont titulaires.' },
        { t: 'Un devis lisible', x: 'Il précise les pièces, les pièges, les passages à fermer et le prix, avant toute intervention.' },
        { t: 'De la discrétion', x: 'Pour un commerce, un hôtel ou une petite rue, un véhicule banalisé peut être demandé.' },
      ],
    },
    attente: {
      titre: 'Souris dans la cuisine ce soir en Seine-Saint-Denis : protéger les provisions avant la visite',
      faire: [
        'Transférer **riz, farine et céréales** dans des bocaux ou des bidons.',
        'Relever la **gamelle** et fermer le sac de croquettes.',
        'Sortir la **poubelle** avant la nuit et essuyer le plan de travail.',
        'Mettre de côté un **emballage rongé** dans un sachet, pour nous le montrer.',
        'Repérer ce qui se mange dans la **cave ou le garage**.',
      ],
      eviter: [
        'Laisser une **assiette d’appât** en évidence : enfants et animaux peuvent y toucher.',
        'Donner les denrées entamées à **un voisin** ou aux oiseaux.',
        'Ranger les provisions dans la **chambre** : la souris peut suivre.',
        'Passer l’**aspirateur** sur les crottes.',
        'Condamner la **grille de ventilation** de la cuisine.',
      ],
      note: 'Vous voulez poser un piège vous-même en attendant ? Notre article sur [l’emplacement d’un piège à souris](/blog/ou-poser-piege-a-souris) vous évitera les erreurs classiques.',
    },
    tarifsIntro: 'Le traitement d’un appartement est proposé dès 120 € TTC en Seine-Saint-Denis. Pour les maisons, qui représentent plus d’un logement sur cinq, le devis tient compte des réserves à inspecter : cellier, garage, remise. Pour un hôtel ou un commerce, il inclut le nombre de points à surveiller. Il est gratuit dans tous les cas.',
    garantie: {
      titre: 'Un an de garantie souris dans le 93 : les placards d’abord, puis les fermetures',
      paras: [
        'Une nouvelle crotte dans une zone traitée, au cours des douze mois ? Écrivez-nous avec une photo. Le technicien reprend la première attestation, vérifie les passages rebouchés et cherche ce qui a pu changer : une plinthe déposée, un nouvel appareil, un sac oublié au garage. Le traitement reprend sur cette base.',
        'Vos habitudes restent la meilleure alliée de cette garantie. Des provisions enfermées et un sol dégagé permettent de voir une trace dès le premier jour. En immeuble, transmettez une copie de l’attestation au gestionnaire : il saura quels locaux communs restent à surveiller.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, foyers et bailleurs du 93 : tenir les souris loin des stocks',
      intro: 'Là où l’on vend, sert ou entrepose de la nourriture, la surveillance ne s’arrête jamais tout à fait. Le rythme des contrôles se fixe avec vous. Pour les autres secteurs, consultez notre [page professionnels](/professionnels).',
      items: [
        { t: 'Épiceries, boulangeries, restaurants', x: 'Réserve, fournil, arrière du comptoir : un plan numéroté, des denrées décollées du sol et des murs, des relevés datés. Ces pièces répondent aux procédures attendues par le règlement (CE) 852/2004.' },
        { t: 'Hôtels', x: 'Le département recense **107 hôtels et 12 634 chambres**. Nous partons de la salle du petit déjeuner et de l’office, puis nous contrôlons les étages selon les signalements. L’équipe sait à qui transmettre une observation.' },
        { t: 'Entrepôts et bureaux', x: 'Quai de réception, distributeur, salle de pause : trois lieux où l’on mange plus qu’on ne le croit. Un cordon de pièges sépare ces points des stocks de marchandises.' },
        { t: 'Foyers, Ehpad et résidences', x: 'Offices d’étage, chariots de repas, boîtes de gâteaux en chambre. La direction choisit les heures de passage, les dispositifs restent inaccessibles aux résidents.' },
      ],
    },
    prevention: {
      titre: 'Un garde-manger sans souris : cinq rendez-vous simples pour les foyers du 93',
      items: [
        { t: 'Le soir', x: 'Miettes ramassées, gamelle levée, pain dans une boîte. Cinq minutes suffisent, et la nuit devient moins intéressante pour l’animal.' },
        { t: 'Au retour des courses', x: 'Ouvrez les gros cartons sur la table, pas dans le placard. Un emballage percé se repère tout de suite et peut être isolé.' },
        { t: 'Une fois par mois', x: 'Videz une étagère basse, regardez le fond, passez une éponge. Une trace fraîche ressort sur une surface nette.' },
        { t: 'Avant l’hiver', x: 'Triez garage et cabanon. Les graines restantes vont dans le métal, les vieux coussins à la déchetterie, le bas de porte est réglé.' },
        { t: 'Lors d’un emménagement', x: 'Contrôlez les percements derrière la cuisine avant de brancher les appareils. C’est le seul moment où tout est accessible.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris en Seine-Saint-Denis (93) : quand la nourriture, un enfant ou un commerce est en jeu',
      paras: [
        'Une souris dans la réserve d’un restaurant, près des biberons ou derrière un fil mordillé : c’est une **urgence**, dites-le dès les premiers mots. Écartez l’enfant, retirez du service les aliments ouverts, coupez l’électricité du circuit abîmé. Des câbles rongés peuvent déclencher un incendie, prévient l’université de Californie.',
        'Joignez-nous au **07 68 07 72 19**, y compris un dimanche. En cas d’**urgence**, trois informations font gagner du temps : ce qui a été mangé, la pièce, la présence d’animaux ou d’enfants. L’**exterminateur** prépare le matériel adapté et vous annonce un prix de traitement avant de se déplacer. Pour se débarrasser des souris, la précipitation aide moins que l’ordre.',
      ],
    },
    mairieNote: 'En Seine-Saint-Denis, la mairie agit sur l’espace public et dans ses propres bâtiments. Elle ne vient pas poser de pièges dans une cuisine privée. Pour des dépôts d’ordures qui nourrissent des rongeurs sur la voie publique, faites un signalement écrit avec l’adresse et une photo. Pour votre logement, contactez le bailleur, le syndic ou une entreprise.',
  },
}
export default fiche
