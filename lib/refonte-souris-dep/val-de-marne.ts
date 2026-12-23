// Souris dans le Val-de-Marne (94) : page département écrite le 23/12/2026. Fil conducteur : la provenance, ce qui borde le logement (bois, rivière, quai de livraison, champ).
// Faits : Insee RP 2023 (département et communes), geo.api.gouv.fr (47 communes), Wikipédia (Val-de-Marne), pages souris des villes déjà vérifiées,
// arrêté de Fresnes visant l’article 119 du règlement sanitaire départemental. Les 47 communes ont leur page souris : chacune est liée ici.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('94', 'Val-de-Marne')
const INSEE_MAROLLES = { label: 'Insee, dossier complet, Marolles-en-Brie (94048) : période d’achèvement des résidences principales, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94048' }
const INSEE_MANDE = { label: 'Insee, dossier complet, Saint-Mandé (94067) : période d’achèvement des résidences principales, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94067' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements des autres villes du Val-de-Marne citées ici, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 47 communes du Val-de-Marne', url: 'https://geo.api.gouv.fr/departements/94/communes?fields=nom,code,population' }
const WIKI_94 = wiki('Val-de-Marne', 'plaine alluviale, confluence de la Seine et de la Marne, Bièvre, Réveillon, Morbras, plateau de la Brie, départements limitrophes')
const RSD_94 = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un bois, deux grandes rivières, un marché de gros, des champs : dans le Val-de-Marne, la souris n’arrive pas partout par la même porte. Avant de compter les pièges, nous cherchons sa provenance. Cette page répartit les 47 communes selon ce qui les borde, puis vous conduit à la vôtre.',
  societe: {
    titre: 'Société de dératisation dans le Val-de-Marne (94) : chercher d’où vient la souris avant de la piéger',
    paras: [
      'L’Insee recense **1 426 929 habitants** dans les **47 communes** du département. Wikipédia décrit une plaine alluviale où la Marne rejoint la Seine, traversée aussi par la Bièvre, le Réveillon et le Morbras, avec quelques terres agricoles au sud-est, vers la Brie. On passe donc, en quelques communes, d’une cour d’immeuble à un champ. La souris domestique sait vivre dans les deux décors, et c’est ce qui rend la question de sa provenance si utile.',
      'Notre **société de dératisation** est installée à [Saint-Maurice](/souris/saint-maurice), entre la Marne et le bois de Vincennes. De là, nos techniciens se rendent dans tout le 94, sept jours sur sept. Leur première question porte rarement sur la bête elle-même. Que voyez-vous de l’autre côté du mur : une haie, un parking, une réserve de magasin, une cave commune ? La réponse décide de l’endroit où commence le **traitement**.',
      'Le reste tient à une ouverture. D’après l’université de Californie, **6 mm** environ suffisent. Notre travail consiste à trouver ce passage, à capturer les occupantes, puis à le condamner. Pour un animal plus gros, avec un terrier en berge ou dans la pelouse, consultez la page [dératisation dans le Val-de-Marne](/deratisation/val-de-marne). Pour les autres visiteurs, voyez [tous nos services dans le département](/zones/val-de-marne).',
    ],
  },
  chiffres: [
    { valeur: '138 188', texte: 'maisons dans le Val-de-Marne, un logement sur cinq, et près de treize fois le total parisien. Chacune a son propre pied de mur à surveiller sur plusieurs côtés.', source: INSEE },
    { valeur: '69,1 %', texte: 'des résidences principales de Marolles-en-Brie datent de 1971 à 1990. Quand les maisons ont le même âge, leurs joints et leurs grilles vieillissent ensemble.', source: INSEE_MAROLLES },
    { valeur: '21,4 %', texte: 'des résidences principales de Saint-Mandé sont antérieures à 1919, contre 5,0 % dans l’ensemble du département. La cave y compte davantage que le jardin.', source: INSEE_MANDE },
    { valeur: '5 à 10 portées', texte: 'par an et par femelle, de cinq ou six petits chacune (université de Californie). Une entrée oubliée à l’automne peut avoir des suites tout l’hiver.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris dans le Val-de-Marne : huit lisières pour situer votre commune',
    intro: 'Nous avons rassemblé les villes d’après leur voisinage extérieur : un bois, une rive, un quai de livraison, un champ. Certaines communes auraient leur place dans deux groupes, et c’est normal. Ouvrez la page de la vôtre : elle descend jusqu’aux quartiers, ce que celle-ci ne fait pas.',
    zones: [
      {
        nom: 'Lisière du bois de Vincennes : les arbres d’un côté, les caves de l’autre',
        texte: 'Sept villes regardent le bois. [Saint-Mandé](/souris/saint-mande) longe son lac, [Vincennes](/souris/vincennes) ses douves, [Charenton-le-Pont](/souris/charenton-le-pont) et [Saint-Maurice](/souris/saint-maurice) son versant sud. [Fontenay-sous-Bois](/souris/fontenay-sous-bois) descend vers lui par ses villas, [Nogent-sur-Marne](/souris/nogent-sur-marne) et [Joinville-le-Pont](/souris/joinville-le-pont) tiennent à la fois du bois et de la rivière. Dehors, une souris vit moins d’un an ; à l’abri, deux à trois ans (Wikipédia). Les soupiraux et les bas de porte tournés vers les arbres sont donc notre point de départ.',
        photo: photoVille('vincennes', 'douves-du-chateau.jpg', 'Les douves engazonnées et les murs du château de Vincennes', 'Les **douves du château de Vincennes** : de l’herbe, un mur, puis la ville. Sur une façade proche du bois, on vérifie chaque grille au ras du sol.', 'Thierry de Villepin', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:94_Ch%C3%A2teau_de_Vincennes_-_douves.jpg'),
      },
      {
        nom: 'Boucles de la Marne : jardins, îles et sous-sols',
        texte: 'La rivière dessine des jardins autant que des quais. [Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses) occupe un méandre et compte **12 859 maisons**. [Champigny-sur-Marne](/souris/champigny-sur-marne), [Le Perreux-sur-Marne](/souris/le-perreux-sur-marne) et [Bry-sur-Marne](/souris/bry-sur-marne) alternent villas, pavillons et immeubles. [Maisons-Alfort](/souris/maisons-alfort) et [Créteil](/souris/creteil) ont leurs îles, [Bonneuil-sur-Marne](/souris/bonneuil-sur-marne) un port et ses entrepôts. L’eau n’est pas l’appât : la souris se contente de celle que contient sa nourriture. Ce sont les cabanons, les haies et les réserves de graines qui la rapprochent du sous-sol.',
        photo: photoVille('saint-maur-des-fosses', 'maison-avenue-des-erables.jpg', 'Une maison en pierre à toit mansardé et un pignon couvert de tuiles avenue des Érables à Saint-Maur-des-Fossés', 'Une **maison de l’avenue des Érables**, à Saint-Maur-des-Fossés : pierre, toiture mansardée, sous-sol possible. Chaque niveau a ses propres accès.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_15_Avenue_%C3%89rables_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Rives de la Seine : quais, voies ferrées et vieux garages',
        texte: 'En remontant le fleuve, on trouve [Ivry-sur-Seine](/souris/ivry-sur-seine), [Alfortville](/souris/alfortville), [Vitry-sur-Seine](/souris/vitry-sur-seine), [Choisy-le-Roi](/souris/choisy-le-roi), [Villeneuve-le-Roi](/souris/villeneuve-le-roi), [Ablon-sur-Seine](/souris/ablon-sur-seine) et [Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges) ; un peu à l’écart, [Valenton](/souris/valenton) et ses 51,5 % de ménages en HLM. Les talus et les emprises de transport offrent un couvert, les ateliers et les garages un premier abri. Villeneuve-le-Roi est la seule du groupe où les maisons l’emportent (**53,6 %**). Ailleurs, nous regardons d’abord comment la cave communique avec la rue.',
        photo: photoVille('vitry-sur-seine', 'allee-jardin-port-a-l-anglais.jpg', 'Allée en terre bordée de massifs et de rosiers menant à un garage en bois entre deux pavillons du Port-à-l’Anglais à Vitry-sur-Seine', 'Une allée du **Port-à-l’Anglais**, à Vitry-sur-Seine : le garage en bois, au bout du jardin, est une étape toute trouvée avant la maison.', 'ArbennGallica', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_et_maison_au_Port-%C3%A0-l%27Anglais_(Vitry-sur-Seine).jpg'),
      },
      {
        nom: 'Vallée de la Bièvre et plateau de Villejuif : pentes, studios et réserves',
        texte: '[Gentilly](/souris/gentilly), [Arcueil](/souris/arcueil), [Cachan](/souris/cachan), [L’Haÿ-les-Roses](/souris/l-hay-les-roses) et [Fresnes](/souris/fresnes) suivent la Bièvre, couverte ici, rouverte là. [Le Kremlin-Bicêtre](/souris/le-kremlin-bicetre) et [Villejuif](/souris/villejuif) occupent les hauteurs. Une construction dans la pente peut avoir un rez-de-chaussée côté rue et une cave éclairée côté vallée : deux pieds de mur, donc deux inspections. À Gentilly, **76,0 %** des ménages sont locataires ; à L’Haÿ, un peu moins de la moitié (49,1 %). La personne à prévenir n’est pas la même, et la page de votre ville en tient compte.',
        photo: photoVille('arcueil', 'bievre-parc-du-coteau.jpg', 'Le ruisseau de la Bièvre entre des berges plantées au parc du Coteau à Arcueil', 'La **Bièvre au parc du Coteau**, à Arcueil : une berge plantée abrite des rongeurs aux beaux jours, une cave mal grillagée peut prendre le relais en hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Bi%C3%A8vre_Parc_Coteau_Bi%C3%A8vre_-_Arcueil_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'Rungis, Orly et leurs quais : la souris livrée avec la palette',
        texte: 'Autour du marché d’intérêt national et de l’aéroport, la provenance peut être un emballage. [Rungis](/souris/rungis) et [Chevilly-Larue](/souris/chevilly-larue) se partagent le marché ; [Thiais](/souris/thiais) et [Orly](/souris/orly) accueillent commerces, entrepôts et bureaux. Une souris entrée avec une palette n’a franchi aucun mur : boucher la façade ne suffirait pas. Nous examinons les zones de déballage, les dessous de rayonnage et les portes de quai. Les habitants de ces quatre communes ont d’autres questions, entre pavillons, résidences et jardins, et leurs pages leur répondent.',
        photo: photoVille('rungis', 'centre-horticole.jpg', 'Allée entre deux longues serres vitrées, pelouses et arbres au centre horticole de Rungis', 'Les **serres du centre horticole de Rungis** : partout où l’on stocke, plante ou emballe, les bas de porte se contrôlent à chaque visite.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Centre_de_production_horticole_de_la_ville_de_Paris_(1).jpg'),
      },
      {
        nom: 'Autour du bois Saint-Martin et du coteau : haies serrées, garages ouverts',
        texte: '[Villiers-sur-Marne](/souris/villiers-sur-marne) et [Le Plessis-Trévise](/souris/le-plessis-trevise) touchent au bois Saint-Martin. [Chennevières-sur-Marne](/souris/chennevieres-sur-marne) descend son coteau vers la rivière, et [Ormesson-sur-Marne](/souris/ormesson-sur-marne) aligne ses pavillons le long de sentiers : **87,6 %** de maisons, le taux le plus élevé du département. Une haie continue relie parfois une dizaine de jardins sans interruption. Dans ce décor, le traitement gagne à inclure la porte de garage, l’abri et la réserve de bois, trois endroits où la souris s’installe avant d’essayer la cuisine.',
        photo: photoVille('le-plessis-trevise', 'avenue-villa-trevise.jpg', 'Haies, murets, grilles et grand cèdre le long de l’avenue de la Villa-Trévise', 'L’**avenue de la Villa-Trévise**, au Plessis-Trévise : haies, murets et grilles se suivent. Pour une souris, c’est un trajet à couvert.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Villa_Tr%C3%A9vise_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Forêts de Notre-Dame et de la Grange : l’automne en ligne de mire',
        texte: '[Sucy-en-Brie](/souris/sucy-en-brie), [Noiseau](/souris/noiseau), [La Queue-en-Brie](/souris/la-queue-en-brie) et [Boissy-Saint-Léger](/souris/boissy-saint-leger) vivent près des massifs boisés du sud-est ; [Limeil-Brévannes](/souris/limeil-brevannes) borde celui de la Grange. Les logements y sont très variés : 51,2 % de maisons à Sucy, 65,7 % à Noiseau, mais 75,7 % d’appartements à Boissy. En lisière, un petit rongeur n’est pas forcément une souris domestique, et une photo évite une erreur. Le bon moment pour vérifier grilles et vides sanitaires se situe avant les premières nuits froides, pas après.',
        photo: photoVille('sucy-en-brie', 'chemin-du-parc-aux-boeufs.jpg', 'Le chemin du Parc-aux-Bœufs sous les arbres en lisière de forêt à Sucy-en-Brie', 'Le **chemin du Parc-aux-Bœufs**, à Sucy-en-Brie : quand la forêt commence au bout de l’allée, la maison s’inspecte d’abord par l’extérieur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Parc_B%C5%93ufs_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_2.jpg'),
      },
      {
        nom: 'Villages de la Brie : le grain, la grange et le cellier',
        texte: 'Au sud-est, [Mandres-les-Roses](/souris/mandres-les-roses), [Périgny](/souris/perigny), [Santeny](/souris/santeny), [Villecresnes](/souris/villecresnes) et [Marolles-en-Brie](/souris/marolles-en-brie) gardent un pied à la campagne. Les maisons y représentent de **65,0 %** (Villecresnes) à **87,5 %** (Marolles) des logements. Cultures, serres, dépendances et celliers offrent à la souris de quoi manger presque sans se déplacer. Après une moisson, elle perd son couvert en une journée. Les pages de ces cinq communes détaillent les vieux murs, les sentes et les lotissements à examiner.',
        photo: photoVille('villecresnes', 'colza.jpg', 'Un champ de colza en fleurs bordé d’un bosquet près de Villecresnes', 'Un **champ de colza** près de Villecresnes : la culture protège les petits rongeurs, la récolte les pousse vers les premiers bâtiments.', 'Romain.D.C', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Champs_de_colza_-_panoramio_(1).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris, mulot ou jeune rat ? Quatre vérifications entre la Bièvre et la Brie',
    intro: 'Plus on s’approche des bois et des champs, plus l’identification compte. Un mulot de passage au garage, un jeune rat près d’une berge et une souris domestique dans un placard ne conduisent pas au même traitement. Voici ce qu’il faut regarder, et ce qu’il faut nous envoyer.',
    items: [
      {
        nom: 'La silhouette, si vous avez pu la voir',
        texte: 'Une souris domestique tient dans la paume : **11 à 30 g** (Wikipédia), **13 à 18 cm** du museau au bout de la queue (université de Californie). Son pelage est assez uniforme. Des yeux saillants et un ventre clair orientent plutôt vers un mulot. Un corps lourd et une tête épaisse évoquent un jeune rat ([les différences en images](/blog/rat-ou-souris-comment-reconnaitre)). N’essayez pas de l’attraper à la main pour vérifier.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : robe grise, queue fine. Dans un garage du 94, c’est la première hypothèse, pas la seule.' },
      },
      {
        nom: 'Les crottes, à mesurer avec une pièce',
        texte: 'Entre **3 et 6 mm** pour la souris, plus d’un centimètre pour le rat adulte. L’université du Nebraska estime la production à **50 à 75 crottes par jour** : quelques unités isolées trahissent une visite, une traînée continue signale un trajet régulier. Regardez le rebord du soubassement, le dessus de la chaudière, l’étagère du cellier. Notre article sur les [crottes de rat et de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre) vous aide à trancher.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes** à côté de deux pièces : placez la vôtre dans le cadre, la photo devient mesurable.' },
      },
      {
        nom: 'Les provisions entamées, dedans et dehors',
        texte: 'Dans la cuisine, c’est un sachet percé au bas du placard. Au jardin, un sac de graines troué ou un bulbe rongé dans l’abri. Comparez les deux : si seul le dehors est touché, il est encore temps de fermer la maison. Une **odeur musquée** dans un meuble indique en revanche une présence installée. Pour la marche à suivre, lisez [une souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard** : à ce stade, la souris n’est plus au jardin, elle a trouvé son entrée.' },
      },
      {
        nom: 'Le passage, au pied d’un mur ou d’un seuil',
        texte: 'Accroupissez-vous. Vu à hauteur de souris, un pavillon montre ses défauts : joint creusé, grille cassée, angle de porte basculante, fourreau de câble. En immeuble, le soupirail et la porte du local à vélos jouent le même rôle. Toute ouverture de **6 mm ou plus** se referme avec du mortier, un treillis de cuivre, de la fibre d’inox ou un grillage fin (université du Nebraska). Le tour complet est décrit dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris cachée entre une pierre et une façade** : dans une rue de pavillons, ce genre d’abri se trouve à un mètre de la porte.' },
      },
    ],
  },
  local: {
    titre: 'Du dehors au dedans : l’année d’une souris dans le Val-de-Marne',
    paras: [
      '**Au printemps**, la végétation redonne de quoi manger et se cacher. Les traces peuvent diminuer à l’intérieur, ce qui laisse croire à un départ. Ce n’est pas toujours le cas : dans un immeuble chauffé, avec un local à poubelles et des celliers, rien n’oblige une souris à sortir. C’est la saison où nous conseillons de reboucher, car on travaille au sec, les jardins sont accessibles et les pièges restés vides après le traitement confirment que l’on n’enferme aucune souris.',
      '**En été**, la question se déplace vers les annexes. Poulailler, compost, barbecue, mangeoire et nourriture du chat composent un menu en plein air. Le département compte **138 188 maisons**, et chacune peut avoir un garage, un abri ou une terrasse à contrôler. Une souris y vit sans gêner personne, puis profite d’une porte ouverte tard le soir. Mettre les graines dans un bidon et nettoyer sous la gamelle aide davantage pour la suite qu’un piège posé au hasard dans l’herbe.',
      '**En automne**, le couvert disparaît. Les feuilles tombent, les parcelles sont récoltées, les nuits se refroidissent. C’est à ce moment qu’une fente ignorée depuis des années prend de l’importance. La souris s’écarte peu de son nid, en général moins de **9 mètres** (université de Californie). Celle qui s’installe contre votre façade a donc votre maison dans son territoire. Un tour du bâtiment avant les vacances de la Toussaint tombe au bon moment.',
      '**En hiver**, le bruit remplace les traces : grattements derrière un doublage, course dans les combles, isolant tiré en boule. L’animal peut quitter son nid jusqu’à **40 fois par jour**, d’après l’université du Nebraska, avec une activité plus forte après la tombée de la nuit et avant l’aube. C’est la période où le piégeage donne les indications les plus nettes, puisque les allées et venues se concentrent autour de la chaleur et de la cuisine.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris dans le Val-de-Marne (94) : de la cuisine à la lisière, en quatre étapes',
    etapes: [
      { t: 'Décrire les deux côtés du mur', x: 'Une photo des traces, une autre de ce qui se trouve dehors : cela suffit à lancer l’échange sur WhatsApp ou au **07 68 07 72 19**. En appartement, le traitement débute à **120 € TTC**. Pour un pavillon, une réserve ou une copropriété, nous établissons un devis gratuit ([voir les tarifs](/tarifs/deratisation)).' },
      { t: 'Remonter la piste', x: 'Le technicien part de la dernière crotte et recule : cuisine, cloison, sous-sol, façade, jardin ou couloir. À chaque étape, il écarte une hypothèse. Il note les ouvertures, même celles qui paraissent abandonnées, et vérifie si une dépendance ou une cave commune nourrit la piste.' },
      { t: 'Poser les bons dispositifs aux bons points', x: 'Pièges mécaniques ou connectés, par deux et contre les parois, avec **3 mètres** au plus entre deux points ; plaques dans les coins secs ; appât professionnel enfermé dans un poste à clé si la situation l’exige. Pour s’en passer, il existe un [piège multicapture sans raticide](/services/deratisation-ecologique).' },
      { t: 'Couper la route', x: 'Les ouvertures retenues sont comblées une fois les prises terminées. Un contrôle vérifie que rien ne passe plus ; une nouvelle visite est organisée si besoin. Vous gardez l’attestation, la liste des points fermés et une **garantie d’un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris dans le Val-de-Marne (94) : cinq cas types, un par provenance',
    cas: [
      { t: 'Cas type : elle vient du bois', x: 'Un rez-de-chaussée fait face aux arbres. Les crottes s’arrêtent sous une fenêtre, près d’une grille d’aération fendue. Un seul point d’entrée, deux paires de pièges, une grille neuve à mailles fines. Le reste du logement est contrôlé, sans être équipé inutilement.' },
      { t: 'Cas type : elle vient de l’abri de jardin', x: 'Le sac de graines est vide avant le printemps, et la famille trouve des crottes dans le garage. On traite l’abri et le garage ensemble, on range les réserves dans des bidons, puis on refait le bas de la porte basculante. La cuisine n’a jamais été atteinte.' },
      { t: 'Cas type : elle vient de la palette', x: 'Dans une réserve, un salarié découvre un carton rongé au milieu du stock, loin des murs. Le lot est isolé et déballé hors du bâtiment. Les pièges placés près du quai répondent à la seule question utile : arrivée ponctuelle ou présence déjà installée ?' },
      { t: 'Cas type : elle vient de la cave commune', x: 'Les occupants de trois appartements d’une même cage d’escalier signalent des traces à quelques jours d’intervalle. Leur point commun est en bas, dans un box rempli de tissus. Le gestionnaire fait ouvrir le sous-sol, le traitement y commence, et les logements sont équipés le temps de fermer les gaines.' },
      { t: 'Cas type : elle est arrivée avec un meuble', x: 'Aucune ouverture en façade, aucune trace au sous-sol. Le nid se trouve dans un canapé récupéré la semaine précédente. L’élimination se limite à une pièce. Ce scénario rappelle qu’une souris peut aussi être portée jusqu’au troisième étage.' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans le 94 : qui commande le traitement, qui le règle, qui bouche le trou ?',
    paras: [
      'Pour **272 028 ménages** propriétaires de leur résidence principale (43,7 %, Insee 2023), la chaîne est courte : celui qui décide est aussi celui qui paie et qui fait reboucher. Les écarts restent grands d’une ville à l’autre, de 81,8 % de propriétaires à Ormesson-sur-Marne à 21,8 % à Gentilly. En maison individuelle, demandez que la capture et la fermeture des accès figurent sur le même devis : séparer les deux allonge l’affaire.',
      'Les locataires sont **335 959**. La loi du 6 juillet 1989, à son article 6, leur donne droit à un logement décent, sans infestation d’espèces nuisibles ; service-public.fr reprend ce critère. Prévenez le bailleur par écrit, avec des photos et une date, avant d’engager des frais. S’il discute l’origine, notre constat décrit le passage trouvé, son emplacement et son état. Une grille cassée en façade ne se confond pas avec un paquet laissé ouvert.',
      'Un troisième acteur intervient quand la souris loge dans la cave, le hall ou le local à poubelles : le **syndic** ou l’organisme bailleur. L’article 119 du règlement sanitaire départemental associe propriétaires et occupants à la lutte contre les rongeurs. Le coût en parties communes figure parmi les charges récupérables (service-public.fr). En cas de blocage, l’**ADIL** du département informe sans frais, et un **conciliateur de justice** peut être sollicité. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend ces situations.',
    ],
  },
  faq: [
    { q: 'Où trouver les conseils contre les souris propres à ma commune du Val-de-Marne ?', a: 'Dans la section des huit lisières, plus haut : les 47 communes y figurent, chacune avec un lien. Votre page décrit les quartiers, les types de logements et les questions locales. Celle que vous lisez sert à comparer les situations et à comprendre notre façon de travailler dans tout le département.' },
    { q: 'La proximité de la Marne ou de la Seine attire-t-elle les souris ?', a: 'L’eau, non : la souris domestique peut se contenter de l’humidité de ses aliments, d’après l’université de Californie. La berge plantée, les cabanons et les restes de repas l’intéressent davantage. Le rat, lui, apprécie les milieux humides. Près d’un quai, faites donc identifier les crottes avant tout traitement.' },
    { q: 'Ma maison touche une forêt : dois-je traiter le jardin ?', a: 'Non, traiter un jardin entier n’a pas de sens, puisque de nouveaux rongeurs peuvent y revenir de la forêt. Concentrez l’effort sur une bande dégagée au pied des murs, sur l’abri et sur les ouvertures de la maison. C’est la frontière du bâtiment que l’on protège, pas le paysage.' },
    { q: 'Comment savoir si j’ai affaire à un mulot plutôt qu’à une souris ?', a: 'Regardez la couleur du ventre et la taille des yeux. Un ventre clair et des yeux saillants orientent vers le mulot, sans suffire à trancher. Il se rencontre surtout près des champs et des bois. Une photo, même floue, prise au garage ou dans l’abri nous permet généralement de vous répondre.' },
    { q: 'Votre base se trouve à Saint-Maurice : venez-vous plus vite dans les villes proches ?', a: 'Pas automatiquement. L’heure de passage dépend des visites déjà prévues et de la gravité de la situation, pas seulement de la distance. Nous vous donnons un créneau réaliste au téléphone, que vous habitiez Joinville-le-Pont ou La Queue-en-Brie, et nous vous disons quoi protéger en attendant.' },
    { q: 'Traite-t-on une maison de Santeny comme un appartement de Vincennes ?', a: 'Non. À [Santeny](/souris/santeny), la visite commence par les façades, le garage et le vide sanitaire. À [Vincennes](/souris/vincennes), elle commence par la cave, la cour et les gaines. Le traitement peut employer les mêmes pièges, mais leur nombre, leur emplacement et les travaux de fermeture changent.' },
    { q: 'Quel budget prévoir pour un pavillon du 94 envahi par les souris ?', a: 'Seul un devis peut le dire, car deux pavillons de même surface n’ont pas les mêmes annexes. Le tarif de 120 € TTC annoncé comme point de départ concerne les appartements. Indiquez-nous le nombre de niveaux, la présence d’un garage, d’un vide sanitaire et de combles : l’estimation est gratuite.' },
    { q: 'Je travaille dans un entrepôt : puis-je rapporter une souris chez moi ?', a: 'C’est possible si vous emportez un carton, une cagette ou un sac resté au sol. Ouvrez-les dehors et secouez-les avant de les rentrer. Évitez aussi de garder des emballages dans le coffre. Une souris arrivée ainsi est isolée au départ, ce qui rend la capture plus simple si vous réagissez vite.' },
    { q: 'Vivre sur une péniche en bord de Marne ou de Seine protège-t-il des souris ?', a: 'Non. Une amarre, une passerelle ou une livraison de provisions peut leur ouvrir le passage. Nous intervenons sur les péniches habitées : cales, cloisons, coffres et cuisine sont inspectés, avec une préférence pour les pièges. Dites-nous comment on accède au bateau et s’il reste occupé toute l’année.' },
    { q: 'Mes poules et leur grain attirent des rongeurs : comment faire ?', a: 'Retirez la mangeoire le soir et conservez le grain dans un bidon métallique fermé. Surélevez le stock, balayez les restes et surveillez les bords du poulailler. Aucun produit ne doit être répandu à portée des volailles. Nous étudions avec vous un piégeage extérieur en boîtier, ou un appareil sans raticide.' },
    { q: 'Les maisons d’un même lotissement doivent-elles être vérifiées ensemble ?', a: 'Oui, cela vaut la peine de comparer. Des pavillons construits la même année présentent parfois le même défaut : une grille identique, un fourreau mal scellé, un seuil trop haut. Si nous trouvons l’accès chez vous, vos voisins savent où regarder. Chacun reste libre de demander ou non un traitement.' },
    { q: 'Comment savoir si mon pavillon possède un vide sanitaire ?', a: 'Cherchez de petites grilles au bas des murs extérieurs ou une trappe dans le garage, le placard d’entrée ou la buanderie. Les plans de la maison le mentionnent aussi. Sa hauteur ne permet pas toujours d’y entrer ; dans ce cas, le traitement se fait depuis la trappe, avec des pièges et des grilles neuves.' },
    { q: 'Après une cave inondée, faut-il craindre l’arrivée de souris ?', a: 'Pas à cause de l’eau elle-même. Le risque vient ensuite : porte restée ouverte pour sécher, cartons empilés au rez-de-chaussée, grilles descellées. Triez, aérez, refermez, puis vérifiez les ouvertures au crayon. Si des trous apparaissent dans la terre ou la berge, pensez plutôt au rat.' },
    { q: 'Nous avons des bâtiments dans plusieurs villes du 94 : comment organiser la dératisation ?', a: 'Avec un plan par bâtiment et un seul contact. Un dépôt à Bonneuil, une résidence à Créteil et un bureau à Fontenay n’ont pas les mêmes points sensibles, mais leurs relevés peuvent suivre la même trame. Envoyez-nous la liste des adresses, les surfaces et les contraintes d’accès pour un devis groupé.' },
    { q: 'Pourquoi les souris semblent-elles disparaître au printemps ?', a: 'Une partie peut profiter de la nourriture disponible dehors, et les bruits diminuent. D’autres restent. Gardez deux pièges témoins et regardez s’il apparaît des crottes neuves après un nettoyage humide. Si rien ne bouge pendant plusieurs semaines, c’est le moment idéal pour reboucher.' },
    { q: 'Peut-on poser du raticide dans une haie ou près d’un compost ?', a: 'Non, pas en vrac. Un chien, un chat ou un animal sauvage peut y accéder. Les appâts réservés aux professionnels sont placés dans des postes fermés à clé, par une personne certifiée, et seulement quand c’est justifié. Au jardin, réduire la nourriture disponible et protéger l’abri donnent un meilleur résultat.' },
    { q: 'Quels signes montrent que la souris est passée du garage à la maison ?', a: 'Des crottes au bas de la porte de communication, puis le long de la plinthe de la pièce voisine. Saupoudrez un peu de farine sur une feuille posée au sol le soir : des empreintes le matin confirment le passage. Retirez la feuille ensuite, et installez un boudin sous la porte.' },
    { q: 'Une résidence neuve du Val-de-Marne peut-elle déjà avoir des souris ?', a: 'Oui. Le chantier a pu en attirer, et une souris peut arriver dans un carton de déménagement. **85 127** résidences principales du département ont été achevées entre 2006 et 2020 (Insee). Vérifiez les fourreaux, le local à poubelles et le parking, puis signalez les défauts au syndic avec des photos.' },
    { q: 'Que faire des crottes trouvées dans un abri ou un cellier ?', a: 'Laissez la porte ouverte une demi-heure et portez des gants. Pulvérisez de l’eau de Javel diluée au dixième, attendez cinq minutes, ramassez avec du papier et fermez le sac. Cette méthode est celle des centres américains de contrôle des maladies, qui excluent le balayage à sec. Lavez-vous les mains après avoir ôté les gants.' },
    { q: 'La garantie tient-elle si ma maison est entourée de champs ou de bois ?', a: 'Oui, pour les pièces et les accès que nous avons traités, et pendant un an. Elle ne promet pas un jardin sans rongeurs, ce que personne ne peut assurer. Si des traces reviennent à l’intérieur, nous vérifions les fermetures réalisées et recherchons une nouvelle entrée.' },
    { q: 'Intervenez-vous contre les souris dans les départements voisins du 94 ?', a: 'Oui, avec le même numéro. Cinq départements entourent le nôtre : [Paris](/souris/paris) au nord-ouest, la [Seine-Saint-Denis](/souris/seine-saint-denis) au nord-est, la [Seine-et-Marne](/souris/seine-et-marne) à l’est, l’[Essonne](/souris/essonne) au sud et les [Hauts-de-Seine](/souris/hauts-de-seine) à l’ouest.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_MAROLLES, INSEE_MANDE, COMMUNES, GEO_DEP, WIKI_94, RSD_94, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris dans le Val-de-Marne (94) : sept points à garder en tête',
      points: [
        '**La question de départ** : que trouve-t-on de l’autre côté du mur où sont les crottes ?',
        '**Le secteur** : 47 communes, 47 pages, une équipe basée à Saint-Maurice.',
        '**Le tarif** : à partir de 120 € TTC en appartement ; maison et locaux professionnels sur devis gratuit.',
        '**En maison** : garage, abri et vide sanitaire avant la cuisine.',
        '**En immeuble** : cave, local à poubelles et gaines avant les étages.',
        '**Le bon calendrier** : fermer au printemps, vérifier à la fin de l’été, piéger dès la première trace.',
        '**La suite** : contrôle, attestation et garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Maisons, appartements, époques de construction : ces nombres viennent de l’Insee et décrivent des logements. Ils n’indiquent ni la quantité de jardins, ni celle des souris. Quand une ville est citée pour un pourcentage élevé, c’est pour expliquer où commence notre visite, jamais pour la désigner comme infestée.',
    interventionNote: 'Un exemple du département, raconté de bout en bout : [des souris dans une location de courte durée à Saint-Maur-des-Fossés](/blog/souris-airbnb-saint-maur-des-fosses). Pour l’ensemble de nos méthodes, consultez la page [traitement des souris](/services/souris).',
    methodes: {
      titre: 'Quel dispositif anti-souris selon la provenance : jardin, cave, quai ou cloison ?',
      intro: 'Le même piège n’a pas la même utilité devant une porte de garage et derrière une baignoire. Voici comment nous choisissons, en réglant le traitement sur l’endroit d’où vient la souris.',
      items: [
        { t: 'Depuis l’extérieur : barrer le pied du mur', x: 'Grillage à mailles de 6 mm sur les aérations, bas de porte remplacé, mortier dans les joints. Les pièges se placent juste derrière chaque accès, côté intérieur, pour intercepter ce qui serait déjà entré.' },
        { t: 'Depuis une cave : équiper le trajet commun', x: 'Postes verrouillés et numérotés dans les couloirs, avec l’accord du gestionnaire. L’appât biocide professionnel met plusieurs jours à agir ; il est manipulé par un technicien Certibiocide et relevé lors du contrôle.' },
        { t: 'Depuis un stock : surveiller sans immobiliser', x: 'Pièges connectés près des portes de quai et sous les rayonnages. L’alerte évite de déplacer tout un lot pour vérifier un seul appareil, et date la capture.' },
        { t: 'Depuis une cloison : attendre à la sortie', x: 'Plaques engluées à plat ou pièges mécaniques aux points où le bruit s’arrête : prise, plinthe, coffrage. On ne perce pas le mur tant que les prises suffisent à vider le passage.' },
        { t: 'Dans un lieu sensible : se passer de raticide', x: 'Enfants, animaux, basse-cour : le piège multicapture Ekomille ou des boîtiers mécaniques prennent le relais. Leur emplacement est montré à l’occupant, qui sait quoi ne pas déplacer.' },
      ],
    },
    pourquoi: {
      titre: 'Faire traiter ses souris par une société du département : ce que vous y gagnez',
      items: [
        { t: 'Une connaissance des deux mondes', x: 'Le 94 mêle immeubles et maisons. Nous préparons la visite selon le vôtre, sans appliquer un forfait identique partout.' },
        { t: 'Une recherche avant une pose', x: 'La provenance est écrite dans le compte rendu. Si nous avons un doute, nous le disons aussi.' },
        { t: 'Des techniciens titulaires du Certibiocide', x: 'Ce certificat encadre l’emploi des produits professionnels. Il peut vous être présenté sur place.' },
        { t: 'Des conseils qui concernent votre terrain', x: 'Bois, compost, graines, haie : nous signalons ce qui rapproche la souris de la maison, avec des mesures faciles à appliquer.' },
        { t: 'Un devis qui sépare capture et fermeture', x: 'Vous voyez ce que coûte chaque partie et vous savez quels passages seront rebouchés.' },
        { t: 'Une arrivée sans enseigne si vous préférez', x: 'Un véhicule banalisé peut être envoyé dans une petite rue comme devant un commerce.' },
      ],
    },
    attente: {
      titre: 'Souris repérée dans le 94 : préparer la visite, dedans et dehors',
      faire: [
        'Faire **le tour du bâtiment** avec une lampe et un crayon de papier.',
        'Photographier **la façade, le garage et l’abri**, en plus des crottes.',
        'Mettre **graines et croquettes** dans des contenants métalliques.',
        'Libérer un passage de **50 cm** le long des murs du sous-sol.',
        'Chercher la **trappe des combles** et celle du vide sanitaire.',
      ],
      eviter: [
        'Empiler le **bois de chauffage** contre la maison.',
        'Boucher les **grilles d’aération** avec du plastique ou du ruban.',
        'Verser de l’**ammoniaque** ou un autre produit dans les cloisons.',
        'Jeter une **souris morte** au compost.',
        'Laisser la **porte du garage** entrouverte pour qu’elle ressorte.',
      ],
      note: 'Vous pensez acheter un appareil à ultrasons pour patienter ? Lisez d’abord [ce que l’on sait de leur efficacité](/blog/ultrasons-anti-rongeurs-efficaces).',
    },
    tarifsIntro: 'Le prix de départ, 120 € TTC, concerne le traitement d’un appartement. Un cinquième des logements du Val-de-Marne sont des maisons : pour elles, le devis gratuit additionne les niveaux, les annexes et les ouvertures à fermer. Il est établi sur photos quand elles suffisent, sinon après une visite.',
    garantie: {
      titre: 'Un an de garantie, et une frontière à entretenir autour du logement',
      paras: [
        'La garantie couvre pendant **un an** les zones traitées et décrites dans l’attestation. Des crottes neuves apparaissent ? Prenez-les en photo sans les nettoyer et appelez-nous. Nous comparons leur emplacement au plan d’origine : même passage, accès nouveau ou objet apporté de l’extérieur. Le traitement repart de ce constat.',
        'De votre côté, gardez le pied des murs dégagé et contrôlez les réparations après un gel ou des travaux. Un mortier fissuré, une grille déplacée par une tondeuse ou un nouveau câble peuvent recréer une entrée. Une inspection de dix minutes à chaque saison protège mieux que n’importe quel appareil branché en permanence.',
      ],
    },
    pros: {
      titre: 'Entrepôts, commerces, résidences du Val-de-Marne : organiser la surveillance des souris',
      intro: 'Du port de Bonneuil aux boutiques de Vincennes, les livraisons, les déchets et les horaires dessinent la carte des risques. Nous la dressons avec vous, puis nous réglons le suivi. Présentation complète : [nos services aux professionnels](/professionnels).',
      items: [
        { t: 'Alimentation, restauration et négoce', x: 'Le règlement (CE) 852/2004 prévoit des procédures contre les nuisibles. Nous fournissons plan, relevés et attestation, et contrôlons la réception des marchandises autant que la cuisine.' },
        { t: 'Entrepôts et zones d’activités', x: 'Les portes de quai s’ouvrent toute la journée. Un cordon de postes numérotés à l’extérieur, des pièges à l’intérieur et une zone de déballage dégagée limitent les surprises.' },
        { t: 'Syndics et organismes bailleurs', x: 'Le département compte 163 072 ménages en HLM (Insee, 2023). Sous-sols, vide-ordures et locaux communs sont relevés par bâtiment, avec les travaux à prévoir et les portes restées fermées.' },
        { t: 'Foyers, Ehpad, hôtels et bureaux', x: 'Cuisine, lingerie, réserve et faux plafonds : chaque lieu reçoit des dispositifs hors de portée du public. La direction choisit l’heure de passage et reçoit un document simple.' },
      ],
    },
    prevention: {
      titre: 'Cinq réflexes pour qu’une souris du 94 reste de l’autre côté du mur',
      items: [
        { t: 'Garder une bande nue', x: 'Trente centimètres sans feuilles, sans lierre et sans objets au pied de la façade. La souris aime longer un mur à couvert ; privée d’abri, elle s’attarde moins.' },
        { t: 'Éloigner ce qui nourrit', x: 'Mangeoire, compost, gamelle, sacs de déchets : placez-les à l’opposé de la porte du garage et fermez les couvercles chaque soir.' },
        { t: 'Refaire les bas de porte', x: 'Un joint de caoutchouc se fend et se ronge. Une barre métallique ajustée tient plus longtemps, surtout sur une porte basculante.' },
        { t: 'Ranger la cave en hauteur', x: 'Des étagères, des bacs fermés et un sol visible. Les crottes se repèrent alors en quelques secondes, et le nid n’a plus de matière première.' },
        { t: 'Sceller chaque nouveau percement', x: 'Climatisation, borne de recharge, fibre : demandez à l’artisan un rebouchage au mortier avant son départ, des deux côtés du mur.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris dans le Val-de-Marne (94) : qui appeler, que dire, que protéger ?',
      paras: [
        'Fils à nu dans un garage, souris dans la chambre d’un tout-petit, réserve alimentaire souillée avant l’ouverture : ce sont de vraies situations d’**urgence**. L’université de Californie cite l’incendie parmi les conséquences des câbles rongés, et Santé publique France range la souris parmi les réservoirs de la leptospirose. Coupez l’alimentation électrique concernée, fermez la pièce et portez des gants pour toute manipulation.',
        'Le **07 68 07 72 19** est joignable tous les jours, soirée et week-end inclus. Commencez par la commune, puis le type de logement et ce qui l’entoure. Notre exterminateur saura s’il doit prévoir des grilles, des postes ou des pièges supplémentaires. Une **urgence** se règle en deux temps : mettre la pièce à l’abri, puis remonter jusqu’à l’entrée.',
      ],
    },
    mairieNote: 'Dans le Val-de-Marne, la mairie s’occupe des bâtiments communaux et de l’espace public. Un terrain abandonné ou un local à déchets mal tenu qui attire des rongeurs peut lui être signalé, après un courrier daté au propriétaire. À l’intérieur d’un logement, le traitement revient au propriétaire, au bailleur ou au syndic selon l’endroit.',
  },
}

export default fiche
