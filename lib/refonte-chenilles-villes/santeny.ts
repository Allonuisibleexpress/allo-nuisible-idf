// Chenilles processionnaires à Santeny : refonte des pages chenilles par ville (18/12/2026). Petite commune (3 913 habitants).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/santeny.txt (Wikipédia : Plateau briard,
// forêt de Notre-Dame, Réveillon, logement, patrimoine), photos données par maquettes/outils/refonte-familles/infos.py,
// IGN BD Forêt V2 (9,4 ha de forêts de pins, pin laricio et pin noir, première surface du Val-de-Marne, ligne du CSV
// maquettes/villes-pins-ile-de-france.csv).
// Limitrophes présentées comme telles : Villecresnes (dossier de Villecresnes) et Sucy-en-Brie (dossier de Sucy : limitrophe
// par des chemins du bois Notre-Dame). Les autres voisines sont citées comme communes proches.
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94070', 'Santeny')
const WIKI_SANTENY = wiki('Santeny', 'Plateau briard, forêt de Notre-Dame, Réveillon, logement, patrimoine')
const WIKI_FND = wiki('Forêt de Notre-Dame', 'forêt domaniale de 2 200 ha')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Santeny, c’est la commune du Val-de-Marne qui compte le plus de forêts de pins : environ 9,4 hectares selon l’IGN, en pin laricio et en pin noir, l’essence que la processionnaire préfère pour pondre. Ajoutez la forêt de Notre-Dame au nord, le Réveillon, les vieux murs du village et des jardins partout : ici, la vigilance commence en janvier et finit en juillet. Nous identifions l’espèce, enlevons et détruisons les nids, puis équipons les troncs et préparons l’été suivant, sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Santeny (94440) : la commune aux pins du Val-de-Marne',
    paras: [
      'Avec **3 913 habitants** sur **10,03 km²**, soit **390 habitants au km²** (Insee), Santeny reste un village du **Plateau briard**, à 22 km de Notre-Dame de Paris. Wikipédia la décrit **bordée au nord par la forêt de Notre-Dame** (2 200 hectares appartenant à l’État) et **traversée par le Réveillon**, qui file vers l’Yerres. Champs, bois, jardins et chemins ruraux s’y touchent partout. Or la processionnaire aime les endroits où un arbre se dresse au soleil, au bord d’un espace dégagé.',
      'La BD Forêt de l’IGN recense à Santeny **environ 9,4 ha** de forêts de pins, en **pin laricio** et en **pin noir** : la première surface du département, devant Boissy-Saint-Léger. Le Département de la santé des forêts place justement le pin noir en tête des préférences de ponte. À cela s’ajoutent les pins plantés dans les jardins, que l’inventaire ne compte pas. La **processionnaire du chêne**, de son côté, ne vit que sur les chênes, où elle plaque ses nids contre l’écorce.',
      'Basée à **Saint-Maurice**, à un peu plus de treize kilomètres, notre **société de lutte contre les chenilles processionnaires** connaît bien ce plateau. Notre premier geste est toujours le même : regarder l’arbre. Pin ou chêne, nid accessible ou perché, une seule colonie ou plusieurs : le **traitement** et son coût en découlent, à partir de **89 € TTC** ([tout notre service chenilles](/services/chenilles-processionnaires)). Dans les mêmes jardins, nous enlevons également les [nids de frelons](/destruction-nid-frelon/santeny) et les [guêpiers](/destruction-nid-guepes/santeny).',
    ],
  },
  chiffres: [
    { valeur: 'environ 9,4 ha', texte: 'de forêts de pins à Santeny selon l’IGN, en pin laricio et pin noir : aucune commune du Val-de-Marne n’en compte autant.', source: IGN_BDFORET },
    { valeur: '76,9 %', texte: 'des logements de Santeny sont des maisons individuelles (Wikipédia, 2020). Presque chaque foyer a donc un jardin, et parfois un pin ou un chêne dont il a la charge.', source: WIKI_SANTENY },
    { valeur: '150 à 220 œufs', texte: 'par ponte de processionnaire du pin. Une seule femelle installée dans un pin de jardin suffit à former une colonie entière.', source: WIKI_PIN },
    { valeur: '4 à 8 mois', texte: 'de développement pour les chenilles du pin, en cinq stades, entre l’éclosion de l’été et la descente du printemps.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Santeny : forêt, rivière, fermes et jardins, cinq endroits à inspecter',
    intro: 'Santeny n’a ni grands ensembles ni boulevards : un village ancien, des maisons avec jardin, des chemins de campagne, une rivière et un grand massif forestier. Les processionnaires s’y installent partout où un pin ou un chêne prend le soleil. Voici les cinq paysages que nous regardons en premier.',
    zones: [
      {
        nom: 'La forêt de Notre-Dame, du chemin Noir à la mare aux Renards',
        texte: 'Au nord, la commune s’adosse à la **forêt de Notre-Dame**, une forêt domaniale de 2 200 hectares, propriété de l’État. Ses larges allées, comme le **chemin Noir**, et ses mares, dont la **mare aux Renards**, attirent promeneurs et chiens. Dans le massif, on ne retire pas les nids soi-même : on les signale. Le vrai sujet pour les habitants, ce sont les jardins en lisière, dont les pins font face à la forêt et à la lumière.',
        photo: photoVille('santeny', 'chemin-noir.jpg', 'Une large allée forestière sous les arbres de la forêt de Notre-Dame, à Santeny', 'Le **chemin Noir**, en forêt de Notre-Dame : de janvier à juillet, on y reste sur l’allée et on garde son chien près de soi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Noir_-_Santeny_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Les berges du Réveillon',
        texte: 'Le **Réveillon** traverse Santeny entre talus herbeux et arbustes avant de rejoindre l’Yerres. Pour la processionnaire, seuls comptent les pins et les chênes qui poussent près de l’eau : un chêne isolé sur la berge mérite qu’on lève les yeux entre avril et juillet. Les poils de ses nids voyagent avec le vent, parfois jusqu’aux jardins des maisons riveraines.',
        photo: photoVille('santeny', 'berges-du-reveillon.jpg', 'Le Réveillon à Santeny entre deux talus herbeux bordés d’arbustes en fleurs', 'Les **berges du Réveillon** : au printemps, un chêne de bord de rivière se surveille autant qu’un pin de jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_R%C3%A9veillon_pr%C3%A8s_Avenue_G%C3%A9n%C3%A9ral_Leclerc_-_Santeny_(FR94)_-_2022-05-21_-_2.jpg'),
      },
      {
        nom: 'Le vieux village : ferme des Lyons, lavoir et église Saint-Germain',
        texte: 'Le cœur de Santeny garde son passé agricole : l’ancienne **ferme des Lyons** et son colombier, le **lavoir** communal de 1881, la cour du Lavoir et ses rosiers, l’**église Saint-Germain** reconstruite en 1880, la maison dite **la Commanderie**, dont le nom rappelle la commanderie des Templiers. Entre ces hauts murs, plusieurs cours restent à l’ombre. Un nid de pin se tourne vers le soleil : c’est donc au-dessus des murs, sur les arbres les mieux exposés, qu’il faut chercher.',
        photo: photoVille('santeny', 'ferme-des-lyons-colombier.jpg', 'L’ancienne ferme des Lyons et son colombier à Santeny', 'L’ancienne **ferme des Lyons** et son colombier : dans le vieux village, les nids se cachent sur les arbres qui dépassent des murs, côté soleil.', 'Pline', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Dovecote_of_the_ancien_farm_builiding_des_Lyons_in_Santeny_P1080961.JPG'),
      },
      {
        nom: 'Le parc du château et les grandes propriétés',
        texte: 'Le **château de Santeny**, bâti en 1868, est entouré d’un parc aux allées bordées de grands arbres. D’autres demeures rappellent les anciens fiefs du village, comme le portail du **manoir de Montanglos**. Dans ces parcs, le danger vient de la hauteur : un nid au sommet d’un vieil arbre ne s’atteint qu’à la perche télescopique, ou à la nacelle pour les plus grands sujets.',
        photo: photoVille('santeny', 'parc.jpg', 'Une allée de terre bordée de grands arbres dans le parc du château de Santeny', 'Une allée du **parc du château de Santeny** : sur ces grands arbres, un nid perché demande la perche ou la nacelle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Santeny_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Les rues de maisons et les chemins des champs',
        texte: 'Trois logements sur quatre sont des maisons, le long de rues aux haies basses comme le chemin des Vignes, ou de chemins ruraux comme la voie aux Vaches et l’allée de Villemenon. Le nom du chemin des Vignes évoque les vignes du village, qui disparurent à partir de 1875 malgré la reconversion dans la rose (Wikipédia). Aujourd’hui, l’arbre qui compte est le pin planté au fond du terrain, face aux champs : c’est la silhouette idéale pour une femelle en quête d’un hôte.',
        photo: photoVille('santeny', 'chemin-des-vignes.jpg', 'Rue résidentielle de Santeny bordée de haies basses et d’arbustes taillés', 'Le **chemin des Vignes** : derrière ces haies basses, un pin isolé face aux champs attire les papillons en été.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Vignes_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les chenilles processionnaires à Santeny : pins noirs, pins laricio et chênes en 4 photos',
    intro: 'À Santeny, les boisements de pins sont faits de pin laricio et de pin noir, et des chênes poussent en lisière comme dans les parcs. Les deux processionnaires n’ont ni le même hôte ni le même calendrier : savoir laquelle vous avez sous les yeux change tout. Pour comparer avec d’autres insectes, servez-vous de [notre page d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Une colonne de chenilles du pin en chemin',
        texte: 'Le Département de la santé des forêts décrit la scène : au terme du cinquième stade, la colonie quitte le pin en procession et cherche un sol chaud et meuble, où elle s’enfouit à quelques centimètres, en mars-avril en général. Chaque chenille, brunâtre à taches rougeâtres, atteint **40 mm** au plus (ARS). Dans un village de jardins, la file finit parfois dans un massif ou un potager.',
        photo: { ...PH_PROCESSION, legende: 'Une **file de chenilles du pin** : à Santeny, au sortir de l’hiver, elle peut traverser une allée de jardin ou un chemin de terre.' },
      },
      {
        nom: 'Le nid de soie à la pointe d’un rameau de pin',
        texte: 'Le nid définitif apparaît dès les premiers froids, tourné vers le soleil ; le Département de la santé des forêts y voit un « véritable radiateur solaire ». À l’éclosion, de fin juillet à fin septembre, une colonie compte en moyenne 200 chenilles. Le pin noir est l’hôte préféré, suivi du pin maritime, du pin sylvestre et du pin d’Alep, le cèdre n’étant choisi qu’à défaut.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid de processionnaire du pin** : avec ses 9,4 ha de pins, Santeny en voit apparaître dès novembre, au bout des rameaux exposés.' },
      },
      {
        nom: 'Le nid du chêne et ses occupantes',
        texte: 'Les chenilles du chêne, d’un jaune terne barré d’une bande sombre sur le dos, atteignent **50 mm** selon l’ARS Île-de-France. Des centaines d’entre elles partagent un même nid, tissé à même l’écorce du tronc ou des grosses branches, et ne consomment que des feuilles de chêne. Les œufs pondus en juillet n’éclosent qu’au printemps suivant ([la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin) a un cycle bien différent).',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid de processionnaire du chêne** : sur un chêne de parc ou de lisière à Santeny, il se repère d’avril à juillet.' },
      },
      {
        nom: 'Une file du chêne sur l’écorce',
        texte: 'Sur le chêne, les processions longent le tronc de mai à mi-juillet et descendent rarement au sol, puisque ces chenilles ne s’enterrent pas : la nymphose se fait dans le nid, en juin. Le risque vient alors des poils, que le vent arrache et transporte sur des dizaines de mètres, parfois davantage.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **file de processionnaires sur un tronc de chêne** : en forêt de Notre-Dame comme dans un parc, ses poils partent avec le vent.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Santeny : vivre en lisière de la forêt de Notre-Dame',
    paras: [
      'Dans un village où les trois quarts des logements sont des maisons, chaque famille gère son propre jardin, et donc son propre risque. L’ARS Île-de-France donne la marche à suivre : on ne touche ni les chenilles ni les nids, on évite de passer sous les pins de janvier à mai et sous les chênes d’avril à juillet, on porte des vêtements longs et on ne fait pas sécher de linge près d’un arbre infesté. Les fruits et légumes du potager se lavent avec soin.',
      'Côté calendrier, les papillons du pin volent de fin juin à mi-août ; les œufs éclosent cinq à six semaines après la ponte ; les poils apparaissent au troisième stade, un mois et demi après l’éclosion. Les nids d’hiver se forment en novembre, et les processions descendent entre février et avril. Notre **traitement** s’aligne sur ces dates : retrait des nids du pin en plein hiver, colliers sur les troncs avant la descente, nids du chêne à la belle saison, pièges à phéromones en été.',
      'Les enfants de Santeny vont à l’école maternelle ou élémentaire des **40-Arpents**, puis au collège, par des rues bordées de jardins. La règle à leur apprendre tient en une phrase : on ne ramasse jamais une chenille, même morte, et on prévient un adulte. Après un contact, douche et cheveux rincés, vêtements lavés au-dessus de 60 °C ; si la respiration devient difficile, le 15 ou le 112.',
      'La processionnaire du pin a gagné le nord de la France depuis les années soixante ; Wikipédia mentionne sa présence en Île-de-France en 2010. Ses effectifs suivent des cycles : un à trois ans de forte présence, puis cinq à huit ans plus calmes. Une chrysalide peut même attendre un an de plus dans le sol avant d’éclore. À Santeny, avec la plus grande surface de pins du département, on aurait tort de baisser la garde après un hiver tranquille.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Santeny (94440) : du premier cliché à la garantie',
    etapes: [
      { t: 'Le cliché et le chiffrage', x: 'Prenez l’arbre en photo depuis le sol, à distance, et adressez-la-nous sur WhatsApp. L’image suffit pour reconnaître l’espèce, compter les nids et estimer leur hauteur. Le tarif suit : à partir de **89 € TTC** pour un nid que l’on atteint facilement, **149 € TTC** lorsqu’il faut la perche télescopique pour atteindre le nid, **sur devis** pour un très grand arbre ou plusieurs nids.' },
      { t: 'L’échenillage', x: 'Équipé d’une combinaison, de gants, d’un masque et de lunettes, notre technicien sectionne les rameaux porteurs ou détache les nids, puis assure leur destruction sécurisée, sans dispersion de poils. Le pin se traite de préférence en hiver, quand la colonie est encore groupée dans son nid ; le chêne, au printemps et en été.' },
      { t: 'Le collier et les phéromones', x: 'Sur un pin dont certains nids restent inaccessibles, un **écopiège** ceinture le tronc : la colonne qui descend y est déviée vers un sac de terre. En été, nos **pièges à phéromones** retiennent les mâles avant qu’ils ne fécondent les femelles.' },
      { t: 'Le calendrier et la garantie', x: 'Un planning de surveillance vous est remis pour l’hiver suivant ; il indique où poser des **nichoirs à mésanges** et quelles plantations éviter. Le **traitement** est garanti **un an**, et une attestation d’intervention peut être remise au syndic ou au bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Santeny (94440) : cinq scènes de village',
    cas: [
      { t: 'Un pin noir couvert de nids face aux champs', x: 'En janvier, plusieurs poches blanches au sommet d’un pin planté en limite de terrain, côté champs. La colonie est encore au nid : c’est le moment idéal. Échenillage à la perche télescopique, puis collier sur le tronc si un nid reste hors de portée. Un nid perché revient à **149 € TTC** ; plusieurs nids, sur devis gratuit.' },
      { t: 'Une file de chenilles dans le potager en mars', x: 'Elle cherche une terre meuble où s’enfouir, et le potager lui convient. Laissez-la, ne la retournez pas à la bêche et ne récoltez rien autour sans gants. Notre **traitement** vise l’arbre d’où elle vient : retrait des nids restants et collier pour la saison suivante.' },
      { t: 'Un chêne de bord de rivière près d’une maison', x: 'En juin, des plaques de soie sur un chêne en bordure du Réveillon, à quelques mètres d’une terrasse. Si l’arbre est sur votre terrain, nous retirons les nids accessibles et chiffrons les autres ; s’il est sur un terrain public, la mairie est l’interlocuteur.' },
      { t: 'Le chien revenu de la forêt la langue gonflée', x: 'Priorité au vétérinaire, c’est une **urgence** : gants pour le manipuler, aucun frottement, vétérinaire tout de suite. Si les chenilles venaient de votre jardin, nous intervenons ensuite ; si elles étaient en forêt domaniale, le signalement passe par la mairie et la plateforme nationale.' },
      { t: 'Un grand arbre de propriété ancienne', x: 'Un nid tout en haut d’un arbre de parc, au-dessus d’une allée empruntée l’été. Selon la hauteur, la perche télescopique suffit ou il faut une nacelle : dans ce cas, devis sur photo. L’**élimination des nids** se fait toujours avec la même protection, même quand ils paraissent vides.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Santeny : État, commune ou propriétaire, à chacun ses arbres',
    paras: [
      'Depuis un décret d’avril 2022 (n° 2022-686), le pin et le chêne ont chacun leur processionnaire classée parmi les espèces dont la prolifération nuit à la santé humaine. Le code de la santé publique confie au préfet, dans chaque département où elles sont présentes, la fixation des mesures de lutte (article R. 1338-4), et au maire le soin de les faire respecter localement (article R. 1338-8). L’ARS rappelle qu’il s’agit d’espèces indigènes : on réduit le risque, on ne cherche pas à les faire disparaître.',
      'À Santeny, la forêt de Notre-Dame appartient à l’État ; les arbres des rues, de l’école et des espaces publics sont confiés aux agents formés de la commune. Pour un arbre privé, l’ARS oriente vers une entreprise spécialisée. Et comme **75,6 %** des habitants sont propriétaires de leur logement, contre 44,8 % dans le Val-de-Marne (Wikipédia), c’est en règle générale le propriétaire de la maison qui commande et règle le **traitement**.',
      'Les copropriétés confient la décision à leur **syndic** ; un locataire écrit au bailleur, photo à l’appui. Dans le département, Fresnes a pris en juin 2026 un arrêté qui impose une surveillance régulière des arbres et, en cas d’infestation à risque, l’intervention d’une entreprise spécialisée. Rien de tel n’est indiqué ici pour Santeny : la mairie vous dira si un texte local existe.',
    ],
  },
  faq: [
    { q: 'Quel est le tarif pour faire enlever un nid de processionnaires à Santeny ?', a: 'Comptez à partir de **89 € TTC** quand le nid est à portée, et **149 € TTC** quand il faut le décrocher en hauteur avec la perche télescopique. Au-delà (nacelle, série de nids, grande propriété), nous établissons un **devis gratuit** sur photo, avant de nous déplacer ([voir les prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'Santeny a la plus grande surface de pins du Val-de-Marne : sommes-nous plus exposés ?', a: 'La présence de boisements de pins, surtout en pin noir, offre des hôtes de choix à la processionnaire du pin. Mais le risque se joue arbre par arbre : un pin isolé dans un jardin, bien exposé, attire autant les papillons qu’une lisière. Faites le tour de vos arbres en décembre, quand les nids sont visibles.' },
    { q: 'Où se trouvent les 9,4 ha de pins que l’IGN compte à Santeny ?', a: 'La BD Forêt de l’IGN cartographie les boisements d’une certaine taille ; leur tracé se consulte sur les cartes publiques de l’IGN. Elle les classe en pin laricio et pin noir. Les pins de jardin, plantés seuls ou en haie, n’y apparaissent pas, alors qu’ils peuvent eux aussi porter des nids en hiver.' },
    { q: 'Je marche sur le chemin Noir ou vers la mare aux Renards avec mon chien : que faut-il savoir ?', a: 'Restez sur les allées et gardez le chien en laisse de janvier à juillet, comme le recommande la préfecture des Yvelines pour les forêts touchées. Ne le laissez pas flairer une file de chenilles ni un nid tombé. Salivation, gonflement de la langue ou gêne respiratoire : vétérinaire en urgence.' },
    { q: 'Qui retire les nids dans la forêt de Notre-Dame, côté Santeny ?', a: 'Ce massif appartient à l’État, c’est une forêt domaniale : ni la commune ni les riverains n’y interviennent. Signalez un nid gênant à la mairie de Santeny et sur la plateforme nationale chenille-risque.info. Vos propres arbres, même en bordure de forêt, restent à votre charge.' },
    { q: 'J’habite au bord du Réveillon : les arbres de la berge présentent-ils un risque ?', a: 'Seulement s’il s’agit de pins ou de chênes : aucun autre arbre de berge ne nourrit les processionnaires. Un chêne riverain porteur de nids peut en revanche envoyer ses poils jusqu’aux jardins voisins avec le vent : signalez-le à la mairie s’il est sur un terrain public.' },
    { q: 'Mon jardin clos du vieux village est entouré de hauts murs : les chenilles peuvent-elles s’y installer ?', a: 'Oui, si un pin ou un chêne y pousse. Les nids du pin se placent du côté le plus ensoleillé, en général au-dessus de la ligne des murs. Une cour à l’ombre est moins prisée, mais les chenilles qui descendent d’un arbre voisin peuvent la traverser pour trouver une terre meuble.' },
    { q: 'Mes enfants vont à l’école des 40-Arpents à pied : quelles consignes leur donner ?', a: 'Trois règles : ne jamais toucher une chenille, même morte, ni un nid tombé ; ne pas se frotter les yeux après avoir joué sous un arbre ; prévenir un adulte. Si l’école ou la cour a un arbre infesté, c’est à la commune de le faire traiter : prévenez la direction et la mairie.' },
    { q: 'Je cultive un potager près d’un pin infesté : puis-je manger mes légumes ?', a: 'L’ARS Île-de-France conseille de laver soigneusement les fruits et légumes récoltés près d’un arbre infesté et de ne pas y faire sécher de linge. Portez des gants pour récolter au printemps et faites retirer les nids : c’est le seul moyen de réduire la source des poils.' },
    { q: 'L’histoire de Santeny parle d’un bois « au chêne Gaillard » : ce chêne est-il à surveiller ?', a: 'D’après Wikipédia, les Templiers achetèrent en 1295 du bois « au chêne Gaillard » à Santeny ; rien n’indique que cet arbre existe encore. Le principe reste le même pour tous les chênes du village, célèbres ou non : un coup d’œil à l’écorce entre avril et juillet.' },
    { q: 'Je suis propriétaire de ma maison à Santeny : le traitement de mon pin est-il à ma charge ?', a: 'Oui. L’ARS renvoie les arbres privés vers une entreprise spécialisée, et le propriétaire en assume le coût. À Santeny, trois habitants sur quatre possèdent leur logement. En location, le locataire prévient son propriétaire par écrit.' },
    { q: 'Combien de chenilles vivent dans un seul nid de pin ?', a: 'Les œufs sont pondus en paquets de 150 à 220 (Wikipédia), et la colonie compte en moyenne 200 chenilles à l’éclosion, d’après le ministère de l’Agriculture. Elles restent groupées tout l’hiver dans leur nid, ce qui rend l’échenillage hivernal efficace.' },
    { q: 'Le sol où les chenilles se sont enterrées reste-t-il dangereux ?', a: 'Oui. L’ARS Île-de-France signale des poils dans les sites d’enfouissement, irritants pendant plusieurs années. Et une chrysalide peut rester au repos un an de plus avant d’éclore. Évitez de bêcher ou de semer à cet endroit sans gants ni vêtements longs.' },
    { q: 'Peut-on pulvériser un produit sur le pin plutôt que retirer les nids ?', a: 'Il existe un traitement à base de Bacillus thuringiensis, appliqué sur les jeunes chenilles avant les processions. Ce produit phytosanitaire ne figure pas dans notre offre : nous travaillons de façon mécanique (échenillage, écopièges, pièges à phéromones, nichoirs).' },
    { q: 'Faut-il installer des gîtes à chauves-souris contre les processionnaires ?', a: 'C’est une aide : les chauves-souris chassent les papillons la nuit, et les mésanges mangent les chenilles âgées. Wikipédia cite une expérience belge avec un nichoir à mésanges tous les 30 mètres. Ces alliés réduisent la pression, sans remplacer le retrait des nids.' },
    { q: 'La processionnaire du pin est-elle arrivée récemment en Île-de-France ?', a: 'Elle progresse vers le nord depuis les années soixante, et sa présence en Île-de-France est mentionnée en 2010. En terrain dégagé, elle s’éloigne parfois de 5 à 6 km de l’arbre où elle est née, ce qui explique qu’un pin de jardin éloigné de toute forêt soit touché.' },
    { q: 'Un nid revient l’hiver suivant dans un pin déjà traité : que se passe-t-il ?', a: 'Notre **traitement** est garanti un an : si l’arbre traité porte de nouveaux nids, nous revenons, aux conditions du devis. Une femelle venue d’un autre secteur peut avoir pondu l’été précédent : nous en tenons compte pour placer colliers et pièges.' },
    { q: 'Où déclarer des chenilles processionnaires repérées à Santeny ?', a: 'À la mairie pour les arbres publics. Pour tous les cas, la plateforme nationale chenille-risque.info, relayée par l’ARS Île-de-France ; Santé.fr cite aussi le site de signalement et l’application « Signalement chenilles ».' },
    { q: 'Intervenez-vous dans les communes autour de Santeny ?', a: 'Oui. Les deux communes limitrophes ont leur page : [Villecresnes](/chenilles-processionnaires/villecresnes), à l’ouest, et [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie), reliée à Santeny par les chemins du bois Notre-Dame. Nous travaillons aussi dans les communes proches : [Marolles-en-Brie](/chenilles-processionnaires/marolles-en-brie), [Mandres-les-Roses](/chenilles-processionnaires/mandres-les-roses), [Périgny](/chenilles-processionnaires/perigny) et [Boissy-Saint-Léger](/chenilles-processionnaires/boissy-saint-leger).' },
    { q: 'Pouvez-vous venir en urgence le soir à Santeny ?', a: 'Oui, tous les jours, y compris le soir et le dimanche. Une procession qui longe le chemin de l’école ou un nid surplombant une terrasse où jouent des enfants, c’est une **urgence** : adressez-nous un cliché par WhatsApp ou téléphonez au 07 68 07 72 19, et le tarif vous est donné avant notre départ.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SANTENY,
    WIKI_FND,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
    PREF78_RAMBOUILLET,
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Santeny (94440) : ce qu’il faut retenir en 7 lignes',
      points: [
        '**Première surface de pins du Val-de-Marne** : environ 9,4 ha selon l’IGN, en pin laricio et pin noir.',
        '**Janvier à mai pour le pin, avril à juillet pour le chêne** : la période à risque fixée par l’ARS Île-de-France.',
        '**Jardins face aux champs et lisières de la forêt de Notre-Dame** : les arbres les plus visés.',
        '**Nid accessible à partir de 89 € TTC**, nid perché **149 € TTC**, devis pour le reste ([grille de prix](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : échenillage, écopièges, pièges à phéromones, nichoirs.',
        '**Forêt domaniale** : l’État. **Rues et école** : la commune. **Jardins** : le propriétaire.',
        '**Garantie d’un an**, devis gratuit sur photo, intervention rapide 7j/7.',
      ],
    },
    barometre: 'Toutes les données de cette page (tailles, dates, durée des poils, surfaces de pins) sont tirées de sources publiques : ARS, Santé.fr, Département de la santé des forêts, IGN, Sénat et Ville de Paris. Pour le détail du cycle, lisez notre article [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Nous avons filmé un chantier à Versailles où tous les nids, d’un pin puis de plusieurs cèdres, ont été décrochés depuis le sol à la perche télescopique. Pour comprendre l’insecte qui domine à Santeny : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Nos techniques contre les chenilles processionnaires à Santeny : échenillage, écopièges et phéromones',
      intro: 'Un pin noir en lisière, un chêne de berge, un grand arbre de parc : à Santeny, chaque arbre appelle un geste et une saison. Voici ce que nous mettons en œuvre.',
      items: [
        { t: 'Le retrait des nids', x: 'Décrochés à hauteur d’homme ou au bout de la perche télescopique, les nids sont détruits sans que les poils se dispersent. Pour le pin, l’hiver, de préférence après une nuit fraîche ; pour le chêne, la fin du printemps ([le retrait d’un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'L’écopiège', x: 'Fixée autour du tronc, une collerette bloque les chenilles en descente et les conduit dans un sac garni de terre. Elle se pose en fin d’hiver sur les pins dont les nids restent hors d’atteinte.' },
        { t: 'Les pièges à phéromones', x: 'Accrochés près des pins en été, ils attirent et capturent les papillons mâles, ce qui réduit les pontes de l’année.' },
        { t: 'Les nichoirs et les gîtes', x: 'Mésanges et chauves-souris complètent la lutte : les unes consomment des chenilles, les autres des papillons.' },
        { t: 'Ce que nous écartons', x: 'Le Bacillus thuringiensis, pulvérisé ailleurs sur les jeunes chenilles, reste hors de notre offre ; aucun nid n’est laissé au sol.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de faire appel à notre société de lutte contre les chenilles processionnaires à Santeny',
      items: [
        { t: 'Un prix clair', x: 'Annoncé sur photo, à partir de 89 € TTC, 149 € TTC pour un nid perché.' },
        { t: 'Le bon arbre, la bonne saison', x: 'Pin en hiver, chêne au printemps : nous intervenons au moment utile.' },
        { t: 'Une destruction sûre', x: 'Les nids sont détruits sans dispersion des poils, jamais abandonnés dans le jardin.' },
        { t: 'Des techniciens protégés', x: 'Combinaison, gants, masque et lunettes à chaque intervention.' },
        { t: 'La prévention de l’hiver suivant', x: 'Colliers, phéromones, nichoirs et calendrier de surveillance.' },
        { t: 'Une équipe disponible', x: '7j/7 depuis Saint-Maurice, soirs et week-ends compris.' },
      ],
    },
    attente: {
      titre: 'Chenilles processionnaires à Santeny : que faire avant notre arrivée ?',
      faire: [
        'Photographier le nid et l’arbre **depuis le sol**, à bonne distance.',
        'Tenir **enfants et animaux** éloignés du pied de l’arbre.',
        'Décrocher le **linge** qui sèche à proximité.',
        'Laver **fruits et légumes** récoltés près de l’arbre.',
        'Porter des **vêtements longs** pour passer près de l’arbre, puis les laver à plus de 60 °C.',
      ],
      eviter: [
        'Écraser, **balayer** ou disperser une procession.',
        'Bêcher l’endroit où la colonie s’est **enfouie**.',
        'Brûler ou secouer un nid **soi-même**.',
        'Toucher un **nid vide** ou une chenille morte.',
        'Laisser le chien **renifler** les chenilles ou le pied du tronc.',
      ],
      note: 'Pour planifier la prévention au fil de l’année, lisez [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Trois critères fixent le coût d’un traitement à Santeny : pin ou chêne, combien de nids, à quelle hauteur. Un seul cocon dans un jeune pin revient moins cher qu’une série perchée au sommet d’un vieux pin noir. Le montant vous est communiqué sur photo.',
    garantie: {
      titre: 'Nouveaux nids à Santeny après traitement : notre garantie d’un an',
      paras: [
        'Dans une commune entourée de bois et de champs, un nid neuf l’hiver suivant peut venir d’une femelle arrivée d’ailleurs. Avant de conclure, nous cherchons l’origine de cette nouvelle colonie.',
        'Pendant **un an**, si les arbres que nous avons traités portent de nouveaux nids, nous revenons sur place et intervenons, aux conditions inscrites au devis.',
      ],
    },
    pros: {
      titre: 'Copropriétés, écoles privées, grandes propriétés : le traitement des chenilles processionnaires à Santeny',
      intro: 'À Santeny, 22 % des logements sont des appartements (Wikipédia, 2020). Leurs gestionnaires peuvent nous confier un calendrier annuel.',
      items: [
        { t: 'Syndics de copropriété', x: 'Repérage des arbres des parties communes, devis par arbre, attestation après intervention.' },
        { t: 'Bailleurs', x: 'Traitement des espaces verts des résidences, attestation remise au bailleur.' },
        { t: 'Grandes propriétés et parcs privés', x: 'Inventaire des pins et des chênes, retrait à la perche ou à la nacelle sur devis, colliers et phéromones.' },
        { t: 'Écoles privées, crèches et entreprises', x: 'Passage en amont de la saison urticante, quand les enfants ou les salariés sont absents.' },
      ],
    },
    prevention: {
      titre: 'Limiter le retour des processionnaires à Santeny après notre passage',
      items: [
        { t: 'Un contrôle en début d’hiver', x: 'Les nids blancs apparaissent en novembre : comptez-les avant les fêtes.' },
        { t: 'Des colliers en fin d’hiver', x: 'Ce complément du traitement intercepte les processions des nids restés hors d’atteinte.' },
        { t: 'Des pièges en août', x: 'Les pièges à phéromones posés l’été réduisent les pontes de la fin de saison.' },
        { t: 'Des mésanges au jardin', x: 'Un nichoir installé avant le printemps les attire près des pins, en appui du traitement.' },
        { t: 'Des plantations réfléchies', x: 'Près des terrasses et des potagers, évitez les pins noirs et les chênes.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Santeny (94440) : nous venons vite, 7j/7',
      paras: [
        'Une procession au bord du chemin de l’école, un nid au-dessus d’une balançoire, un chien qui rentre de la forêt la langue gonflée : ce sont des **urgences**. Pour une personne en détresse respiratoire, appelez le 15 ou le 112 ; pour un animal, le vétérinaire.',
        'Pour l’arbre lui-même, envoyez un cliché par WhatsApp ou téléphonez au **07 68 07 72 19**. Le tarif est fixé à distance par notre **société de lutte contre les chenilles processionnaires** ; notre **exterminateur de chenilles processionnaires** prend ensuite la route depuis Saint-Maurice, perche, colliers et tenue de protection à bord.',
      ],
    },
    mairieNote: 'Arbres de voirie, de l’école ou des espaces publics de Santeny : prévenez la **mairie**, garante de la réglementation sur la commune. En forêt de Notre-Dame, qui appartient à l’État, complétez par une déclaration sur chenille-risque.info.',
  },
}
export default fiche
