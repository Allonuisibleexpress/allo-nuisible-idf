// Chenilles processionnaires à Rueil-Malmaison : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (92500 : 82 874 habitants, 14,53 km², 5 704 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/rueil-malmaison.txt (extrait Wikipédia : rive gauche de la Seine ; communes limitrophes
// Nanterre, Suresnes, Saint-Cloud, Garches, Vaucresson, La Celle-Saint-Cloud, Bougival, Croissy-sur-Seine, Chatou ; forêt de
// Malmaison ou bois de Saint-Cucufa, vallon des Gallicourts, parc de Bois-Préau ; mont Valérien point culminant, plateau au sud ;
// huit grands quartiers Insee et douze quartiers de la mairie ; cités de la Plaine-Gare, des Mazurières et de la Fouilleuse
// (Clos des Terres Rouges) ; 23,1 % de maisons, 75,9 % d’appartements, 51,8 % de propriétaires, 22,5 % de logements HLM (2014) ;
// Promenade bleue sur l’ancien chemin de halage ; RER A ; hameaux de Fouilleuse, la Jonchère, Buzenval, la Malmaison, Bois-Préau ;
// chapelle Saint-Cucufa dans l’ancien bois Béranger ; Bois-Préau, château au sud, parterres, bassins et théâtre de verdure avant
// 1789 ; site des Closeaux près de la Seine), OpenStreetMap via infos.py (forêt domaniale de la Malmaison, parc de Bois-Préau,
// plaine des Closeaux), IGN BD Forêt V2 (0 ha ; aucune forêt de pins dans le 92, bois de chênes : faits-chenilles.md, section 0),
// photos (étang de Saint-Cucufa, bassin de Bois-Préau, vallon des Gallicourts, plaine des Closeaux, rue des Talus, jardins
// partagés de la rue Paul-Olivier).
// Écartés : « commune la plus étendue des Hauts-de-Seine » et « premier parc […] urbain de France » (palmarès), surface du bois
// sur la commune et altitudes (chiffres absents de l’extrait), distance depuis Saint-Maurice et superficie de Bois-Préau (texte
// de notre page dératisation), crue de 1910, personnages historiques, ancien site industriel nommé d’après une société, projets
// de gare. Communes limitrophes avec page chenilles : Saint-Cloud seulement. Page département des Hauts-de-Seine absente :
// aucun lien. Pas d’arrêté cité.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('92063', 'Rueil-Malmaison')
const WIKI_RUEIL = wiki('Rueil-Malmaison', 'forêt de Malmaison, Gallicourts, Bois-Préau, quartiers, logement, hameaux')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Un étang cerné de grands arbres au fond du bois de Saint-Cucufa, des pavillons qui grimpent vers le mont Valérien, des jardins qui butent contre la forêt de Malmaison : à Rueil-Malmaison, la chenille processionnaire trouve une lisière à chaque extrémité de la ville. Une photo nous suffit pour nommer l’espèce ; viennent ensuite la coupe des nids, leur destruction, puis colliers et pièges, le tout sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Rueil-Malmaison (92500) : de la Seine à la forêt',
    paras: [
      'Avec **82 874 habitants** répartis sur **14,53 km²**, soit **5 704 habitants au km²** (Insee), Rueil-Malmaison s’étire de la **rive gauche de la Seine** jusqu’au **mont Valérien**, son point culminant, et jusqu’au plateau qui ferme la ville au sud. D’après Wikipédia, ses espaces verts se partagent entre la **forêt de Malmaison**, qu’on appelle aussi bois de Saint-Cucufa, le **vallon des Gallicourts** et un réseau de parcs dont celui de **Bois-Préau**.',
      'Ces bordures boisées, voilà ce qui attire la processionnaire du pin. Le ministère de l’Agriculture l’a observé : une femelle prête à pondre file vers l’arbre dont le contour ressort sur un fond clair, et les colonies finissent concentrées à la **lisière des bois** et sur les **arbres solitaires**. Le pin planté seul devant une maison des Coteaux, le cèdre d’une vieille propriété, la rangée d’arbres qui longe un terrain de sport des Closeaux cochent toutes les cases. L’autre espèce, la **processionnaire du chêne**, se nourrit exclusivement sur cet arbre : on la traque le long des chemins forestiers, dans les parcs et derrière les grilles des grandes maisons.',
      'Basée à **Saint-Maurice**, notre **société de lutte contre les chenilles processionnaires** commence chaque dossier rueillois par une photo et une question : aiguilles ou feuilles ? De la réponse découlent la période, l’outil et le coût du traitement, qui démarre à **89 € TTC** pour un nid que l’on atteint sans matériel lourd ([tout sur notre prestation chenilles](/services/chenilles-processionnaires)). Dans une haie ou un arbre fruitier rueillois, d’autres locataires peuvent se cacher : voyez aussi le [nid de guêpes à Rueil-Malmaison](/destruction-nid-guepes/rueil-malmaison) et le [nid de frelons à Rueil-Malmaison](/destruction-nid-frelon/rueil-malmaison).',
    ],
  },
  chiffres: [
    { valeur: '14,53 km²', texte: 'de territoire communal (Insee), de la Seine au plateau du sud. Sur une telle étendue, un pin de jardin, une haie de chênes et un bois domanial peuvent se trouver dans la même rue.', source: GEO },
    { valeur: '0 ha', texte: 'de forêt de pins inventoriée à Rueil-Malmaison par l’IGN (BD Forêt). Le département ne compte que des bois de chênes : un nid du pin, ici, loge forcément dans un arbre planté, chez un particulier ou en résidence, et c’est là que porte notre traitement.', source: IGN_BDFORET },
    { valeur: '23,1 %', texte: 'des logements rueillois sont des maisons, selon Wikipédia (recensement 2014). Chaque pavillon a son jardin, et il suffit d’un conifère bien exposé pour qu’une femelle s’y arrête en juillet.', source: WIKI_RUEIL },
    { valeur: 'Jusqu’à des centaines de mètres', texte: 'c’est le trajet possible, porté par le vent, des poils arrachés aux nids du chêne. Un arbre infesté en bordure du bois de Saint-Cucufa concerne donc aussi le promeneur resté sur le chemin d’à côté.', source: WIKI_CHENE },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Rueil-Malmaison : cinq secteurs, de Saint-Cucufa aux Closeaux',
    intro: 'Les huit grands quartiers de l’Insee et les douze quartiers de la mairie dessinent une ville très variée : bois domanial, parcs de châteaux, vallon boisé, plaine sportive près du fleuve, pentes pavillonnaires. Pour la chenille, le nom du quartier n’a aucune importance ; seuls comptent un arbre baigné de soleil, une lisière, une terre meuble au pied du tronc.',
    zones: [
      {
        nom: 'La forêt de Malmaison, l’étang de Saint-Cucufa et la Jonchère',
        texte: 'Le quartier **Jonchère-Malmaison Saint-Cucufa** touche la **forêt domaniale de la Malmaison**. Son autre nom rappelle une chapelle que des moines bâtirent dans l’ancien bois Béranger, rebaptisé ensuite **bois de Saint-Cucufa**. Sur ses allées et autour de l’**étang**, l’œil se porte sur les chênes d’avril à juillet : toiles collées à l’écorce, colonnes serrées qui escaladent le fût. Les pavillons de bordure, eux, récoltent les poils que les rafales détachent des nids.',
        photo: photoVille('rueil-malmaison', 'etang-saint-cucufa.jpg', 'L’étang de Saint-Cucufa entouré d’arbres à Rueil-Malmaison', 'L’**étang de Saint-Cucufa** et sa ceinture d’arbres : au printemps, on examine les troncs avant de s’asseoir sur la berge.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89tang_Saint_Cucufa_-_Rueil-Malmaison_(FR92)_-_2023-09-07_-_1.jpg'),
      },
      {
        nom: 'Les anciens hameaux de la Malmaison et de Bois-Préau',
        texte: 'Wikipédia range la **Malmaison** et **Bois-Préau** parmi les anciens hameaux de Rueil. Bois-Préau est un château du sud de la ville qui comptait avant 1789 des parterres ornés de statues, des bassins et un théâtre de verdure. Un grand conifère dressé seul au milieu d’une pelouse appelle la processionnaire du pin ; un vieux chêne de propriété, celle du chêne.',
        photo: photoVille('rueil-malmaison', 'parc-bois-preau.jpg', 'Le bassin couvert de feuilles mortes du parc de Bois-Préau en automne', 'Le **bassin du parc de Bois-Préau** sous les feuilles mortes : pendant ce temps, dans les jardins alentour, les jeunes colonies du pin tissent leur abri.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_Parc_de_Bois-Pr%C3%A9au_005.JPG'),
      },
      {
        nom: 'Le vallon des Gallicourts : chemins de terre sous les arbres',
        texte: 'Le **vallon des Gallicourts** compte, d’après Wikipédia, parmi les espaces verts qui structurent la commune. Ses sentiers de terre filent sous un couvert feuillu, bordés de bancs : idéal pour marcher, à condition de ne pas pique-niquer au pied d’un chêne garni de toiles blanches entre avril et juillet. Avec un chien, on contourne la base des troncs, où retombent soies et lambeaux de nids.',
        photo: photoVille('rueil-malmaison', 'parc-naturel-gallicourts.jpg', 'Chemin de terre sous les arbres du vallon des Gallicourts à Rueil-Malmaison, avec un banc en bordure', 'Un **sentier des Gallicourts** : de janvier à juillet, on marche au milieu du chemin, chien tenu court.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Naturel_Gallicourts_-_Rueil-Malmaison_(FR92)_-_2023-09-09_-_1.jpg'),
      },
      {
        nom: 'Les Closeaux, la Plaine-Gare et les bords de Seine',
        texte: 'Entre la gare du RER A et le fleuve se suivent les **Closeaux**, la **Plaine-Gare**, **Belle Rive**, les **Bords-de-Seine** et **Rueil-sur-Seine**. La **plaine des Closeaux** déroule ses allées sablées et ses terrains de sport ; plus loin, la **Promenade bleue** reprend l’ancien chemin de halage. Arbres d’alignement, rangées autour des stades, pelouses de résidences : chacun se découpe nettement sur le ciel. En mars, une colonne du pin peut couper une allée vers une pelouse pour s’y enterrer ; on la laisse faire, et le traitement vise ensuite l’arbre d’où elle vient.',
        photo: photoVille('rueil-malmaison', 'plaine-des-closeaux.jpg', 'Allée sablée sinueuse entre pelouses et arbres dénudés, terrain de football à gauche, plaine des Closeaux à Rueil-Malmaison', 'La **plaine des Closeaux** en hiver : allées sablées et pelouses, exactement le terrain que cherchent les chenilles du pin pour disparaître sous terre.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_Plaine_des_Closeaux_001.JPG'),
      },
      {
        nom: 'Les Coteaux, le Plateau et le mont Valérien : la ville des pavillons',
        texte: 'Sur les pentes qui montent vers le plateau et le **mont Valérien**, les rues de maisons s’enchaînent, murets de moellons et portails ouvrant sur des jardins. Trois quartiers de la mairie, **Coteaux**, **Plateau** et **Mont Valérien**, portent d’ailleurs le nom de ce relief. Le pin isolé au fond d’une parcelle mérite une inspection chaque hiver ; à la fin de la saison froide, ses chenilles descendent chercher une terre tiède, potager, massif ou allée gravillonnée.',
        photo: photoVille('rueil-malmaison', 'rue-des-talus.jpg', 'Trottoir de la rue des Talus à Rueil-Malmaison, murets, portails bordeaux, boîte aux lettres et pavillon de moellons aux cheminées de brique', 'La **rue des Talus**, murets et pavillon de moellons : derrière ces portails, un seul pin bien éclairé peut héberger une colonie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Talus_-_Rueil-Malmaison_(FR92)_-_2023-09-09_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne : identifier les chenilles processionnaires de Rueil-Malmaison en 4 images',
    intro: 'Rueil nourrit sans peine les deux processionnaires urticantes de la région : conifères de jardin pour la première, chênes des bois et des parcs pour la seconde. Commencez par l’arbre, dont dépend tout le traitement, puis confirmez avec notre [outil pour identifier un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'Une colonne de chenilles du pin qui traverse une allée',
        texte: 'Teinte brunâtre semée de taches rougeâtres, corps hérissé de poils, **40 mm** au maximum d’après l’ARS Île-de-France : voilà la chenille du pin. Une fois son cinquième stade bouclé, la colonie quitte l’arbre en cortège et va se cacher à quelques centimètres sous une terre réchauffée ; côté calendrier, l’ARS Auvergne-Rhône-Alpes parle de février à avril. On la regarde passer, sans balai ni tondeuse.',
        photo: { ...PH_PROCESSION, legende: 'Une **colonne de chenilles du pin** : en mars, elle peut longer une allée sablée des Closeaux ou un trottoir des Coteaux.' },
      },
      {
        nom: 'Le cocon de soie blanche perché sur un pin',
        texte: 'Ce refuge d’hiver se tisse aux premiers froids, en **novembre**, sur un rameau orienté plein sud ou presque. La fiche du ministère de l’Agriculture y voit un « véritable radiateur solaire ». L’ARS liste les pins noir, sylvestre et maritime, et à l’occasion les cèdres. Même déserté, ce cocon garde des poils irritants : pas question de l’arracher à mains nues.',
        photo: { ...PH_NID_PIN, legende: 'Un **cocon de soie blanche sur un pin** : dans les jardins de Rueil, il se voit nettement une fois les feuillus voisins dégarnis.' },
      },
      {
        nom: 'Les chenilles du chêne tassées sur leur toile',
        texte: 'Plus grande (**50 mm** au plus), jaunâtre, une ligne sombre sur le dos d’après l’ARS, cette chenille ne mange que des feuilles de chêne. Ses colonies tapissent le tronc et les branches charpentières de toiles épaisses, où s’entassent des **centaines** d’individus. Leurs soies, d’environ 200 microns, se regroupent en petites touffes. Pour aller plus loin : [la processionnaire du chêne en détail](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne tassées sur leur toile** : d’avril à juillet, c’est le signe à guetter sur l’écorce des chênes de Saint-Cucufa et des grandes propriétés.' },
      },
      {
        nom: 'Une file serrée qui grimpe le long d’un chêne',
        texte: 'Ces colonnes montent et redescendent le fût entre mai et mi-juillet, note la Ville de Paris, et ne touchent presque jamais terre : la transformation a lieu dans le nid, sans enfouissement. Le péril vient donc d’en haut, quand une rafale arrache les soies, et des nids parfois accrochés à hauteur de visage sur un arbre de bordure.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **file serrée sur un chêne** : sur un sentier des Gallicourts, ce spectacle commande de s’écarter de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Saisons, écoles et promenades : les chenilles processionnaires au quotidien à Rueil-Malmaison',
    paras: [
      'Rueil vit au rythme fixé par l’ARS Île-de-France. De janvier à mai, l’attention se porte sur les pins, dont les chenilles foulent le sol entre février et avril. D’avril à juillet, le relais passe aux chênes, en forêt comme au jardin. Côté pin, le vol des papillons couvre la fin juin jusqu’à la mi-août ; chaque ponte compte 150 à 220 œufs, qui éclosent cinq à six semaines après. Les abris d’hiver sont terminés en novembre. Notre traitement épouse ce cycle : échenillage du pin en saison froide, colliers juste avant la descente, toiles du chêne retirées entre printemps et été, phéromones pendant le vol.',
      'Une réponse ministérielle au Sénat range la cour de récréation et le jardin public municipal parmi les sites où détruire les nids peut devenir obligatoire face à un impact sanitaire manifeste. Les arbres communaux reviennent aux agents de la ville ; une école privée ou une crèche associative qui possède un arbre fait appel à un professionnel. Aux enfants : une chenille, même morte, ne se touche pas.',
      'Saint-Cucufa, les Gallicourts et la Promenade bleue voient passer bien des chiens. Un museau qui fouille une colonne de chenilles peut ressortir avec une langue lésée, jusqu’à la nécrose ; frotter ne fait qu’empirer les choses. Salive qui coule, langue ou babines qui enflent, souffle court : gants, aucun frottement, et direction le vétérinaire. En cas de doute, les lignes antipoison pour animaux, **04 78 87 10 40** ou **02 40 68 77 40**, décrochent tous les jours entre 8 h 30 et minuit.',
      'Les années se suivent sans se ressembler : la processionnaire du pin connaît des poussées d’un à trois ans, puis cinq à huit ans d’accalmie, tandis que celle du chêne peut abonder quatre ou cinq étés d’affilée. Aucune technique n’empêche une nouvelle vague, prévient le ministère de l’Agriculture. Seule la tournée d’inspection, refaite chaque hiver, permet d’ôter les nids avant le départ des colonnes.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Rueil-Malmaison (92500) : notre méthode en 4 temps',
    etapes: [
      { t: 'Une photo, puis un diagnostic à distance', x: 'Cadrez l’arbre entier depuis le sol, nid compris, et envoyez le cliché sur WhatsApp. À partir de cette image, nous identifions l’espèce, comptons les nids et jugeons l’accès. Le chiffrage tombe avant tout déplacement : **89 € TTC** au minimum pour un nid à hauteur d’homme, **149 € TTC** lorsqu’il faut la perche télescopique, **devis** pour un arbre géant à la nacelle ou une résidence entière.' },
      { t: 'Le retrait des nids, en tenue intégrale', x: 'Combinaison, gants, masque, lunettes : ainsi équipé, le technicien sectionne ou détache chaque nid et le neutralise sur place, sans libérer de poils dans l’air. Pour le pin, l’hiver est la bonne fenêtre, aussi longtemps que la colonie reste au nid ; pour le chêne, le printemps puis l’été.' },
      { t: 'Colliers sur le tronc et pièges à phéromones', x: 'Un nid hors d’atteinte ? Un **écopiège** cerclé autour du tronc intercepte la colonne au moment où elle descend. En juillet et août, des **pièges à phéromones** leurrent les papillons mâles, d’où moins de pontes.' },
      { t: 'Le calendrier de l’année suivante et la garantie', x: 'Nous vous remettons un planning de surveillance, avec nos conseils sur les **nichoirs à mésanges** et les plantations. Ce traitement bénéficie d’une garantie d’**1 an**, et une attestation d’intervention part chez le syndic ou le bailleur s’il la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Rueil-Malmaison (92500) : cinq situations rueilloises',
    cas: [
      { t: 'Trois boules blanches dans le pin d’un pavillon des Coteaux', x: 'Décembre : les nids sont tissés, les chenilles restent dedans. C’est le créneau parfait. Notre exterminateur les coupe à la perche et les élimine, puis cercle le tronc si l’un d’eux échappe à l’outil. Tarif : **149 € TTC** pour ce nid perché, devis dès qu’il y en a plusieurs.' },
      { t: 'Des toiles blanches sur un chêne en limite de forêt', x: 'Votre terrain de la Jonchère jouxte le bois. Si le chêne pousse chez vous, nous traitons ses nids au printemps, tenue complète. S’il se trouve au-delà du grillage, dans la forêt domaniale, l’intervention ne vous incombe pas : envoyez une photo à la mairie.' },
      { t: 'Une procession sur le parking d’une résidence de la Plaine-Gare', x: 'Mars, une file traverse le bitume vers la pelouse. On écarte les enfants, on range le balai, on photographie de loin et on alerte le syndic ou le gestionnaire. Le traitement porte sur l’arbre dont elle descend : nids restants retirés, collier posé pour l’an prochain.' },
      { t: 'Le chien revenu des Gallicourts, la langue enflée', x: 'D’abord le vétérinaire : c’est une **urgence** pour l’animal, à gérer avec des gants et sans frotter. Nous n’entrons en jeu qu’après, si la colonie provenait de votre terrain. Sur un espace public, l’arbre se signale à la mairie.' },
      { t: 'Une toile grise oubliée dans un cèdre près de Bois-Préau', x: 'Elle a l’air inerte et ne l’est pas : abandonné, un nid conserve des années durant ses poils irritants. Le cèdre n’est pour la processionnaire du pin qu’un hôte de secours, mais il lui arrive d’en porter. Nous la décrochons avec les précautions réservées à un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Rueil-Malmaison : État, commune, propriétaire ou syndic, qui intervient ?',
    paras: [
      'Le code de la santé publique classe les deux processionnaires, à son article D. 1338-1, parmi les espèces nuisibles à la santé humaine ; c’est le **décret n° 2022-686 du 25 avril 2022** qui les y a ajoutées. Le partage des rôles suit : là où l’espèce est présente, le **préfet** prend un arrêté fixant prévention et lutte (article R. 1338-4), puis le **maire** en assure l’application localement (article R. 1338-8), avec la faculté de désigner des référents. L’objectif, souligne l’ARS, n’est pas d’exterminer des insectes indigènes mais de réduire le risque pour la santé.',
      'À Rueil, la ville s’occupe de ses arbres de rue comme des arbres d’écoles publiques et de jardins municipaux. La **forêt domaniale de la Malmaison** appartient à l’État : un nid aperçu sur l’un de ses arbres se signale, on n’y touche pas. Chez un particulier, l’ARS conseille de recourir à un professionnel qualifié. D’après Wikipédia, **51,8 %** des résidences principales sont habitées par leur propriétaire ; dans un pavillon, c’est à lui de commander le traitement d’un pin infesté.',
      'En copropriété, les arbres communs regardent le **syndic** ; en logement social (**22,5 %** des résidences principales selon Wikipédia), le bailleur. Et pour savoir si un arrêté local encadre la surveillance des processionnaires à Rueil-Malmaison, il faut poser la question en mairie.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour faire retirer un nid de chenilles processionnaires à Rueil-Malmaison ?', a: 'Le traitement d’un nid bas coûte à partir de **89 € TTC** ; un nid qu’on ne peut atteindre qu’avec la perche télescopique revient à **149 € TTC**. Nacelle, nids multiples ou résidence complète : le montant est établi **sur devis**, gratuit, avant toute venue ([voir la grille complète](/tarifs/chenilles-processionnaires)).' },
    { q: 'Ma maison de la Jonchère est collée à la forêt de Malmaison : dois-je m’inquiéter davantage ?', a: 'Votre jardin forme une lisière, l’endroit que ces chenilles préfèrent. En décembre, une fois les abris d’hiver tissés, passez en revue vos conifères ; dès avril, observez l’écorce de vos chênes.' },
    { q: 'Qui enlève les nids dans le bois de Saint-Cucufa ou au parc de Bois-Préau ?', a: 'Pas vous : la forêt domaniale appartient à l’État et les parcs publics ont leur gestionnaire. Prévenez la mairie de Rueil-Malmaison, photo jointe. L’ARS rappelle en outre l’existence d’un dispositif national pour déclarer ces chenilles.' },
    { q: 'Je fais le tour de l’étang de Saint-Cucufa avec mon chien : quelles précautions prendre ?', a: 'De janvier à juillet, laisse courte, pas de reniflage au pied des arbres, regard au sol où peuvent traîner des débris de nid. Une fois rentré, regardez sa langue et ses babines. Bave, enflure, respiration difficile : gants aux mains, aucun frottement, vétérinaire tout de suite.' },
    { q: 'J’habite une tour des Terres Rouges, à la Fouilleuse : à qui signaler un nid sur un arbre de la cité ?', a: 'Les plantations autour d’un ensemble locatif dépendent du bailleur ou de son gestionnaire. Adressez-lui une photo datée : c’est à lui de commander l’intervention. Une attestation liste ensuite les arbres traités.' },
    { q: 'Je cultive une parcelle aux jardins partagés de la rue Paul-Olivier : que faire si un arbre voisin porte des nids ?', a: 'Le dépliant de l’ARS Île-de-France recommande de bien laver les légumes et les fruits cueillis près d’un arbre touché, et d’éviter d’y étendre du linge. Prévenez les responsables des jardins et le propriétaire de l’arbre, sans approcher du nid.' },
    { q: 'La Promenade bleue et les berges de Seine sont-elles exposées ?', a: 'Autant qu’une autre promenade plantée. D’avril à juillet, la menace vient des nids de chêne, que le vent dépouille de leurs poils. Évitez de vous installer sous un arbre garni de toiles et signalez-le à la mairie s’il borde la voie publique.' },
    { q: 'Mon pin est le seul arbre de mon jardin sur le Plateau : pourquoi a-t-il des nids et pas ceux des voisins ?', a: 'Justement parce qu’il est seul et en pleine lumière. D’après le ministère de l’Agriculture, une femelle en quête d’un arbre choisit celui dont la forme se découpe nettement.' },
    { q: 'Zéro hectare de forêt de pins à Rueil-Malmaison selon l’IGN : d’où viennent les chenilles du pin ?', a: 'Des pins et des cèdres de jardins, de résidences ou d’alignements, que l’inventaire forestier ignore. Pour pondre, une femelle peut franchir quelques kilomètres, et en paysage ouvert l’espèce s’étend jusqu’à 5 ou 6 km de son berceau.' },
    { q: 'Un pin ombrage la cour d’une école publique du Centre-Ville : qui doit agir ?', a: 'La ville, propriétaire de l’arbre. Le ministère de la Santé cite les cours de récréation parmi les espaces où l’on peut imposer la suppression des nids en présence d’un impact sanitaire manifeste. Prévenez l’équipe enseignante et les services municipaux.' },
    { q: 'Existe-t-il un arrêté sur les chenilles processionnaires à Rueil-Malmaison ?', a: 'Nous n’avons trouvé aucune source publiée sur ce point. Selon le code de la santé publique, les mesures se décident en préfecture et s’appliquent sous l’autorité du maire. Pour un éventuel texte rueillois, adressez-vous à la mairie.' },
    { q: 'Un grand cèdre domine notre jardin des Mazurières : peut-il abriter des processionnaires ?', a: 'Oui. Le pin noir a la faveur des femelles, suivi du maritime, du sylvestre puis du pin d’Alep ; cèdres et autres conifères viennent en dernier recours. Le chantier que nous avons filmé à Versailles a aussi concerné des cèdres.' },
    { q: 'Une file de chenilles longe mon garage : je peux l’arroser au jet ?', a: 'Surtout pas. Balayer, tondre ou déplacer une procession libère ses poils, prévient l’ARS Auvergne-Rhône-Alpes, et un jet d’eau produit le même effet. Laissez la colonne avancer, prenez-la en photo de loin, et faites passer en machine, à plus de 60 °C, ce que vous portiez.' },
    { q: 'Un nid abandonné depuis l’an dernier peut-il encore piquer ?', a: 'Hélas oui : l’ARS Île-de-France précise que les soies restent irritantes plusieurs années, qu’elles soient dans un nid vide, un cocon ou le sol d’enfouissement. Un nid sec se manipule avec le même équipement qu’un nid peuplé.' },
    { q: 'Un écopiège autour du tronc peut-il remplacer l’échenillage ?', a: 'Ce sont deux outils complémentaires. L’écopiège arrête la colonne qui descend, tandis que les nids laissés dans la ramure continuent de perdre leurs poils. Sur un pin accessible, nous combinons échenillage hivernal et collier en fin d’hiver.' },
    { q: 'Pourquoi n’utilisez-vous pas de produit pulvérisé contre les jeunes chenilles ?', a: 'Il existe un traitement au Bacillus thuringiensis contre les jeunes chenilles ; produit phytosanitaire, il reste hors de notre offre. Nous travaillons sans insecticide, par des moyens mécaniques : échenillage, écopièges, phéromones, nichoirs.' },
    { q: 'Installer des nichoirs à mésanges dans un jardin rueillois, ça sert ?', a: 'Comme renfort, oui. La Ville de Paris compte jusqu’à **500 chenilles** avalées en une journée par une mésange ; une expérience menée en Belgique espaçait les nichoirs de 30 mètres. La nuit, les chauves-souris chassent les papillons. Ces auxiliaires ne remplacent pas l’échenillage.' },
    { q: 'Quels numéros noter avant une balade en forêt au printemps ?', a: 'Souffle coupé, gorge qui gonfle : **15** ou **112**, et **114** pour les personnes sourdes ou malentendantes. Plaques rouges, œil irrité : médecin, ou centre antipoison au **01 40 05 48 48**. Ensuite, douche complète et vêtements en machine.' },
    { q: 'Et autour de Rueil-Malmaison, intervenez-vous ?', a: 'Oui. Parmi les communes limitrophes, [Saint-Cloud](/chenilles-processionnaires/saint-cloud) a sa propre page chenilles ; nous intervenons aussi à Nanterre, Suresnes, Garches et Vaucresson côté Hauts-de-Seine, et à La Celle-Saint-Cloud, Bougival, Croissy-sur-Seine et Chatou côté Yvelines.' },
    { q: 'Pouvez-vous venir en urgence à Rueil-Malmaison un soir ou un dimanche ?', a: 'Nous travaillons 7j/7, y compris le soir et le dimanche. Une toile au-dessus d’un toboggan, une colonne contre le mur d’une crèche : c’est une **urgence**, et nous la traitons comme telle. Envoyez la photo sur WhatsApp ou composez le 07 68 07 72 19 ; le prix est fixé avant le départ.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_RUEIL,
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
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Rueil-Malmaison (92500) : 7 points à retenir',
      points: [
        '**Le pin, puis le chêne** : attention aux pins jusqu’en mai, aux chênes d’avril à juillet, selon le calendrier de l’ARS.',
        '**Bordures boisées en priorité** : jardins de la Jonchère, abords de Bois-Préau, vallon des Gallicourts.',
        '**Échenillage** : 89 € TTC minimum pour un nid bas, 149 € TTC à la perche, devis sinon ([consulter nos prix](/tarifs/chenilles-processionnaires)).',
        '**Moyens mécaniques** : colliers en fin d’hiver, phéromones en été, nichoirs à mésanges.',
        '**Équipe protégée** de la tête aux pieds, nids neutralisés sans semer de poils.',
        '**Arbres de la forêt domaniale** : affaire de l’État. **Voirie, écoles publiques** : la commune. **Jardins et résidences** : propriétaire ou syndic.',
        '**Traitement garanti 1 an**, attestation fournie au gestionnaire, équipe joignable 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Taille des chenilles, saisons, durée de nuisance des poils, numéros utiles : tout est tiré de l’ARS Île-de-France, du ministère de l’Agriculture, de la Ville de Paris et de l’IGN, dont les références figurent en fin de page. Le cycle complet est raconté dans [chenilles processionnaires : cycle de vie et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'En vidéo, notre chantier versaillais : perche télescopique, un pin puis plusieurs cèdres débarrassés de leurs nids, aucune nacelle. Pour la saison du chêne, lisez aussi [l’échenillage manuel d’un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Chenilles processionnaires à Rueil-Malmaison : échenillage, colliers, phéromones, notre boîte à outils',
      intro: 'Pin solitaire d’un pavillon du Plateau, chêne d’un jardin de la Jonchère, cèdre d’une propriété de Bois-Préau : chaque arbre réclame son propre traitement, dicté par l’espèce, le mois et l’altitude des nids.',
      items: [
        { t: 'Le retrait et l’élimination des nids', x: 'Perche télescopique en main, le technicien tranche ou décroche chaque nid et le neutralise aussitôt, sans dispersion de soies. Pour le pin, l’échenillage a lieu l’hiver, de préférence au matin d’une nuit froide ; pour le chêne, entre mai et début juillet.' },
        { t: 'Le collier autour du tronc', x: 'Cet écopiège cercle le fût et retient la colonne qui cherche à rejoindre le sol. Nous l’installons vers la fin de l’hiver, sur les pins dont un nid échappe à la perche.' },
        { t: 'Les pièges à phéromones', x: 'Accrochés près des arbres pendant l’été, ils leurrent les papillons mâles et les retiennent : les accouplements chutent, et avec eux le nombre de nids de l’hiver suivant.' },
        { t: 'Les nichoirs et les auxiliaires', x: 'Mésanges et chauves-souris travaillent pour vous : les unes picorent les chenilles âgées, les autres chassent les papillons après le coucher du soleil.' },
        { t: 'Ce que nous écartons', x: 'Le Bacillus thuringiensis, produit phytosanitaire, ne fait pas partie de notre traitement. Et aucun nid abandonné au pied de l’arbre après le retrait.' },
      ],
    },
    pourquoi: {
      titre: 'Rueil-Malmaison : six arguments en faveur de notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Un tarif connu avant le départ', x: 'Un nid bas dès 89 € TTC, un nid haut 149 € TTC, et pour tout autre cas un devis gratuit établi sur photo.' },
        { t: 'L’espèce déterminée dès la photo', x: 'Pin et chêne ne se traitent ni à la même période ni avec les mêmes gestes.' },
        { t: 'Des nids neutralisés, pas déplacés', x: 'Nous les détruisons de façon sécurisée, sans laisser de poils dans la pelouse.' },
        { t: 'Un équipement intégral', x: 'Chaque technicien porte combinaison, gants, masque et lunettes.' },
        { t: 'Un suivi d’une saison à la suivante', x: 'Calendrier, colliers, phéromones, nichoirs : on prépare dès maintenant l’hiver prochain.' },
        { t: 'Une équipe réactive', x: 'De Saint-Maurice, nous rejoignons Rueil rapidement, samedi et dimanche compris.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Rueil-Malmaison : les bons gestes face aux chenilles',
      faire: [
        'Photographier l’arbre et le nid **en gardant ses distances**.',
        'Éloigner **enfants et animaux** de la zone sous le houppier.',
        'Décrocher le **linge** étendu près de l’arbre.',
        'Bien rincer **fruits et salades** du jardin.',
        'Mettre en machine chaude (60 °C et plus) les **habits** exposés.',
      ],
      eviter: [
        'Balayer, tondre ou **arroser** une procession.',
        'Frapper le nid avec un **bâton** ou un manche.',
        'Ramasser chenilles, nids ou cocons, **même secs**.',
        'Se toucher les **yeux** sans s’être lavé les mains.',
        'Laisser le chien **fouiller** autour du tronc.',
      ],
      note: 'Le calendrier de prévention complet figure dans [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Rueil-Malmaison, trois éléments fixent le prix du traitement : espèce, quantité de nids et, avant tout, hauteur. Décrocher une toile basse dans un jardin des Coteaux n’a rien à voir avec l’échenillage d’un grand arbre en bordure de forêt. Le montant est donné sur photo.',
    garantie: {
      titre: 'De nouveaux nids à Rueil-Malmaison ? Ce que prévoit notre garantie chenilles',
      paras: [
        'Voir un nid revenir dans un arbre déjà traité n’accuse pas forcément notre travail : la femelle franchit parfois plusieurs kilomètres pour pondre, et Rueil touche une forêt domaniale. Notre premier réflexe : remonter à la source de la colonie.',
        'Pendant les **douze mois** qui suivent, tout nouveau nid dans un arbre traité nous fait revenir, aux conditions précisées dans le devis.',
      ],
    },
    pros: {
      titre: 'Espaces verts collectifs de Rueil-Malmaison : un traitement des chenilles processionnaires pensé pour les gestionnaires',
      intro: 'D’après Wikipédia, **75,9 %** des logements de Rueil sont des appartements. Aux gestionnaires de ces résidences et de leurs pelouses arborées, nous proposons une saison planifiée.',
      items: [
        { t: 'Syndics de copropriété', x: 'Recensement des arbres atteints, chiffrage arbre par arbre, échenillage des parties communes, attestation en fin de chantier.' },
        { t: 'Bailleurs sociaux', x: 'Interventions programmées dans les cités et leurs espaces plantés, attestation adressée au bailleur.' },
        { t: 'Écoles privées, crèches et centres de loisirs', x: 'Intervention avant la saison à risque (janvier pour le pin, avril pour le chêne), établissement fermé, cours et aires de jeux d’abord.' },
        { t: 'Entreprises et sites tertiaires', x: 'Parkings arborés, abords de bureaux : planning sur l’année, colliers et phéromones.' },
      ],
    },
    prevention: {
      titre: 'Rueil-Malmaison : garder les chenilles processionnaires à distance une fois le traitement fait',
      items: [
        { t: 'Le tour du jardin en décembre', x: 'Abris d’hiver bien visibles, chenilles encore dedans : c’est l’heure de compter et de nous contacter.' },
        { t: 'Le collier en fin d’hiver', x: 'Il arrête les colonnes issues des nids que la perche n’a pas pu atteindre.' },
        { t: 'Les phéromones de juin à août', x: 'Pendant le vol des papillons, elles font baisser les accouplements, donc les pontes.' },
        { t: 'Les nichoirs posés à l’automne', x: 'En place avant la nidification, ils accueillent des mésanges friandes de chenilles âgées.' },
        { t: 'Les arbres que l’on plante', x: 'L’ARS rattache l’espèce du pin aux pins, voire aux cèdres, et sa cousine aux seuls chênes : une donnée à garder en tête avant de planter près d’une terrasse.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Rueil-Malmaison (92500) : nous intervenons vite, 7j/7',
      paras: [
        'Des chenilles qui défilent devant le portail d’une école, une toile qui pend au-dessus d’un bac à sable, un chien qui a mis le nez dans une procession : chacune de ces situations est une **urgence**. Personne ou animal touché ? Composez d’abord le 15 ou le 112, ou joignez le vétérinaire.',
        'Côté arbre, envoyez la photo sur WhatsApp ou appelez le **07 68 07 72 19**. Équipé de sa perche et d’une tenue intégrale, notre **exterminateur de chenilles processionnaires** quitte Saint-Maurice, et le tarif du traitement vous est communiqué avant le départ.',
      ],
    },
    mairieNote: 'À Rueil-Malmaison, la **mairie** reçoit les signalements de nids sur les arbres de rue, d’écoles publiques ou de jardins municipaux, puisqu’elle fait respecter la réglementation sur le territoire communal. Même démarche pour un arbre de la forêt domaniale de la Malmaison ; l’ARS Île-de-France mentionne aussi un dispositif de déclaration à l’échelle nationale.',
  },
}
export default fiche
