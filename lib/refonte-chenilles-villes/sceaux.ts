// Chenilles processionnaires à Sceaux : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (92330 : 20 884 habitants, 3,60 km², 5 805 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/sceaux.txt (extrait Wikipédia : parc départemental de Sceaux, dont 120 ha sur la commune ;
// Hurepoix ; Coulée verte du Sud parisien ; ancien ru de la Fontaine du Moulin, ou ru des Blagis, limite avec Fontenay-aux-Roses,
// canalisé dans les années 1950 (collecteur des Blagis) ; RD 60 par l’avenue Victor-Hugo, le boulevard Colbert, l’avenue Camberwell
// et la rue Houdan jusqu’à la gare de Robinson ; RD 67 qui contourne le parc ; RER B, gares de Sceaux et de Robinson (terminus),
// gare du Parc de Sceaux sur Antony ; huit îlots Insee (Robinson, Cheneaux Sablons, Vieux Sceaux - Curie, Parc de Sceaux,
// Desgranges - Fontenay, Centre, Blagis, Musiciens - Roosevelt) ; maisons en meulière, immeubles anciens et récents ; 20,5 % de
// maisons, 77 % d’appartements, 48,4 % de propriétaires contre 42,5 % dans les Hauts-de-Seine ; six secteurs « site patrimonial
// remarquable » (centre ancien, tissu pavillonnaire homogène, lotissement du Parc de Sceaux, résidence des Bas-Coudrais, allée
// d’Honneur, grands lycées) ; église Saint-Jean-Baptiste construite en 1476, reconstruite en 1545 après l’incendie de 1530 ;
// pavillon de l’Aurore et orangerie conservés, ménagerie rachetée par une association d’habitants et devenue jardin public ;
// piscine des Blagis), OpenStreetMap via infos.py (Parc de Sceaux, Plaine de la Sibérie,
// Jardin de la Ménagerie), IGN BD Forêt V2 (0 ha ; aucune forêt de pins dans le 92, bois de chênes : faits-chenilles.md, section 0),
// photos (cèdres de la coulée verte, peupliers du Grand Canal, grand arbre de la rue des Imbergères).
// Écartés : surface totale du parc et dates du château (texte de notre page dératisation), personnages historiques, « première rue
// piétonne » et « première mondiale » (palmarès), bailleurs sociaux nommés, maisons d’architectes nommées. Communes voisines
// (Fontenay-aux-Roses, Bourg-la-Reine, Antony, Châtenay-Malabry) sans page chenilles ; page département des Hauts-de-Seine
// absente : aucun lien. Pas d’arrêté cité.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('92071', 'Sceaux')
const WIKI_SCEAUX = wiki('Sceaux', 'parc, coulée verte, ru des Blagis, quartiers, logement, patrimoine')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Des cèdres le long de la coulée verte, un grand parc classique, des villas en meulière derrière leurs grilles, un jardin public né d’une ancienne ménagerie : à Sceaux, chaque arbre isolé peut accueillir des processionnaires. Espèce reconnue sur photo, nids décrochés puis anéantis, colliers et pièges en renfort : notre traitement se passe de tout insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Sceaux (92330) : une petite ville au cœur d’un grand parc',
    paras: [
      'Sur **3,60 km²**, Sceaux loge **20 884 habitants**, soit **5 805 au km²** d’après l’Insee. Pour une commune aussi dense, la part de verdure surprend : Wikipédia rappelle que le **parc départemental de Sceaux** occupe **120 hectares** de son territoire. S’y ajoutent la **Coulée verte du Sud parisien**, qui traverse la ville, le **jardin de la Ménagerie**, la plaine de la Sibérie et une trame de jardins privés derrière les maisons en meulière. Assez de grands arbres pour que les chenilles y trouvent leur compte.',
      'Pas un hectare de forêt de pins à Sceaux dans l’inventaire de l’IGN, ni dans le reste du département, dont les massifs boisés sont classés en bois de chênes. Cela ne protège pas les jardins, au contraire. Selon les forestiers du ministère de l’Agriculture, les femelles du pin visent les arbres dont la silhouette se détache, ce qui place en tête de liste les **arbres plantés seuls** : un cèdre au bord d’une allée, un pin au fond d’une parcelle. Quant à la processionnaire du chêne, elle vit uniquement sur son arbre nourricier et file ses nids à même le tronc.',
      'Basée à **Saint-Maurice**, notre **société de lutte contre les chenilles processionnaires** couvre Sceaux et ses environs. Avant toute chose, nous demandons une photo : un conifère ou un chêne ? De la réponse dépendent la saison du traitement, l’outil et le prix, fixé **dès 89 € TTC** quand le nid se cueille sans grimper ([notre offre chenilles](/services/chenilles-processionnaires)). Les arbres et les haies des jardins scéens hébergent parfois d’autres indésirables : [frelons](/destruction-nid-frelon/sceaux) et [guêpes](/destruction-nid-guepes/sceaux), dont nous détruisons aussi les nids.',
    ],
  },
  chiffres: [
    { valeur: '20 884', texte: 'Scéens vivent sur 3,60 km² (Insee). Une ville serrée, où chaque grand arbre a des fenêtres, une cour ou un trottoir à son pied.', source: GEO },
    { valeur: '120 ha', texte: 'du parc départemental de Sceaux se trouvent sur la commune, selon Wikipédia : allées, bassins, pelouses et bosquets à deux pas des rues résidentielles.', source: WIKI_SCEAUX },
    { valeur: '0 ha', texte: 'de peuplement de pins recensé à Sceaux comme dans tout le département, selon la BD Forêt de l’IGN. Les nids du pin naissent ici sur des sujets plantés un à un, dans les jardins et le long des allées.', source: IGN_BDFORET },
    { valeur: '2 à 4 cm', texte: 'la taille des chenilles que l’on voit avancer en file, indique la Ville de Paris. Sur le gravier d’une allée scéenne, ce cortège est difficile à manquer.', source: PARIS_CHENILLES },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Sceaux : parc, coulée verte, vieux Sceaux, Ménagerie et Robinson, cinq secteurs passés au crible',
    intro: 'L’Insee découpe Sceaux en huit îlots, de Robinson aux Blagis en passant par le Vieux Sceaux et les Musiciens. Vue par une chenille, cette carte n’est qu’un semis d’arbres : où se dresse un conifère dégagé, où pousse un chêne au bord d’un passage ? Voici cinq secteurs où regarder en priorité.',
    zones: [
      {
        nom: 'Le parc de Sceaux et ses grandes perspectives',
        texte: 'Le **parc départemental**, avec ses 120 hectares sur la commune, aligne bassins, canaux, pelouses et rangées d’arbres taillés. Les peupliers du **Grand Canal** ne figurent pas parmi les arbres hôtes que cite l’ARS ; ce sont les chênes et les conifères, partout où il y en a, qui méritent l’examen. Ces arbres ne relèvent pas des promeneurs : un nid repéré se photographie de loin et se signale à la mairie, qui transmet. D’avril à juillet, on évite simplement de pique-niquer sous un tronc couvert de soie.',
        photo: photoVille('sceaux', 'grand-canal.jpg', 'Le Grand Canal du parc de Sceaux bordé de peupliers', 'Le **Grand Canal** et ses peupliers : dans le parc, ce sont les chênes et les conifères qu’il faut regarder pour repérer d’éventuels nids.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Grand_Canal_@_Parc_de_Sceaux_@_Ile-de-France_@_Paris_(28776136496).jpg'),
      },
      {
        nom: 'La Coulée verte du Sud parisien et ses cèdres',
        texte: 'La **Coulée verte** traverse Sceaux ; elle fait partie de la via Turonensis, l’un des chemins de Saint-Jacques-de-Compostelle, et de la véloroute vers le Mont-Saint-Michel. Sur la photo prise vers le sud, des **cèdres** bordent l’allée, entre haies taillées et bancs. Or la processionnaire du pin se rabat sur le cèdre lorsque aucun pin ne s’offre à elle. Marcheurs, cyclistes et enfants passent sous ces branches : de novembre à mai, un nid blanc au bout d’un rameau se signale sans tarder.',
        photo: photoVille('sceaux', 'coulee-verte-vers-le-sud.jpg', 'Une large allée de la coulée verte à Sceaux, bordée de haies taillées, de cèdres et de bancs', 'La **coulée verte**, vers le sud, et ses cèdres : une poche blanche dans leurs branches menacerait cyclistes et marcheurs dès février.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:60_Sceaux_coul%C3%A9e_verte_vue_vers_le_sud.jpg'),
      },
      {
        nom: 'Le vieux Sceaux, la rue Houdan et la rue des Imbergères',
        texte: 'Le **centre ancien** compte parmi les six secteurs classés « site patrimonial remarquable » ; la RD 60 traverse le centre-ville, sous le nom de **rue Houdan** dans sa dernière portion, pour rejoindre Robinson. L’**église Saint-Jean-Baptiste**, construite en 1476, a été presque entièrement rebâtie en 1545 après l’incendie de 1530. Rue des Imbergères, façades de brique, de pierre et de meulière côtoient un grand arbre. Dans ces cœurs d’îlots, un nid perché au-dessus d’une cour ou d’une terrasse de café passe longtemps inaperçu.',
        photo: photoVille('sceaux', 'rue-des-imbergeres.jpg', 'Maisons en brique et pierre, façade de meulière à volets et grand arbre dans la rue des Imbergères à Sceaux', 'La **rue des Imbergères** : derrière les façades du vieux Sceaux, un arbre de cour peut porter des nids que seuls les voisins du dessus remarquent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Imberg%C3%A8res_-_Sceaux_(FR92)_-_2023-08-06_-_1.jpg'),
      },
      {
        nom: 'Le jardin de la Ménagerie, rescapé du domaine',
        texte: 'Quand, après la Révolution, le parc fut changé en terres agricoles, la **ménagerie** y échappa grâce à son rachat par une association d’habitants ; devenue jardin public, elle accueillit pendant des décennies le bal de Sceaux, sous une rotonde de bois. Aujourd’hui, son rond-point et son jet d’eau en font un lieu de promenade. Bancs et arbres d’ombrage : exactement le genre d’endroit ouvert au public pour lequel le ministère de la Santé envisage une destruction obligatoire des nids.',
        photo: photoVille('sceaux', 'jardin-menagerie.jpg', 'Le rond-point et le jet d’eau du jardin de la Ménagerie à Sceaux', 'Le **jardin de la Ménagerie** : dans ce jardin public, un nid au-dessus des bancs se signale à la mairie, sans y toucher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rond_Point_Jardin_M%C3%A9nagerie_-_Sceaux_(FR92)_-_2023-08-06_-_1.jpg'),
      },
      {
        nom: 'Robinson, terminus du RER B',
        texte: 'Au bout de la rue Houdan, la RD 60 atteint la **gare de Robinson**, terminus du RER B, avant de filer vers Châtenay-Malabry. Robinson forme l’un des huit îlots de l’Insee. Talus de la voie, jardins de pavillons, arbres de stationnement : les voyageurs qui attendent sous un arbre au printemps ont intérêt à regarder s’il porte des plaques soyeuses. Un arbre de résidence relève du syndic ; un arbre de rue, de la commune.',
        photo: photoVille('sceaux', 'gare-de-robinson.jpg', 'Le bâtiment de la gare de Robinson à Sceaux, toit d’ardoise, lucarnes et cheminées', 'La **gare de Robinson** : au printemps, un coup d’œil aux arbres du parvis et des talus avant de s’y abriter du soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Robinson_-_Sceaux_(FR92)_-_2023-08-06_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Processionnaire du pin ou du chêne ? Quatre clichés pour savoir laquelle vit à Sceaux',
    intro: 'Deux processionnaires urticantes se partagent l’Île-de-France, chacune sur ses arbres : conifères pour l’une, chênes pour l’autre. Un regard au feuillage permet en principe de trancher. Sinon, notre [outil pour reconnaître un nuisible](/identifier-nuisible) prend le relais.',
    items: [
      {
        nom: 'La cordée brunâtre du pin',
        texte: 'Quelques millimètres à **40 mm**, une robe brune piquetée de rougeâtre, un corps hérissé de poils : telle est la chenille du pin selon le dépliant de l’ARS. Quand l’hiver tire à sa fin et que le cinquième stade est atteint, les chenilles se mettent en cordée et gagnent une terre tiède, assez meuble pour s’y glisser de quelques centimètres. Sur la coulée verte ou un jardin des Musiciens, cette cordée signale un conifère colonisé tout près.',
        photo: { ...PH_PROCESSION, legende: 'Une **cordée de chenilles du pin** sur le sol : à Sceaux, on la croise en fin d’hiver au pied d’un cèdre ou d’un pin de jardin.' },
      },
      {
        nom: 'Le cocon d’hiver piqué en bout de rameau',
        texte: 'Dès les premiers froids de **novembre**, les chenilles du pin tissent une poche blanche, tournée vers le soleil, à l’extrémité d’un rameau. D’après les forestiers, la femelle pond d’abord sur le pin noir, puis le pin maritime, le pin sylvestre, le pin d’Alep, et en dernier lieu sur le cèdre. Les cèdres de la coulée verte entrent donc dans la liste. Vide, le cocon reste à manipuler avec gants et masque.',
        photo: { ...PH_NID_PIN, legende: 'Un **cocon d’hiver en bout de rameau** : à Sceaux, un cèdre ou un pin isolé peut en porter un, visible depuis la rue en décembre.' },
      },
      {
        nom: 'La colonie jaunâtre du chêne sur son nid',
        texte: 'Plus longue, jusqu’à **50 mm**, la chenille du chêne est jaunâtre, avec une ligne sombre le long du dos (ARS Île-de-France). Exclusivement mangeuse de feuilles de chêne, elle construit, contre le tronc ou les branches maîtresses, des plaques soyeuses qui abritent des centaines d’individus. Wikipédia mesure ses soies autour de 200 microns, réunies en touffes.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne agglutinées sur leur plaque de soie** : entre avril et juillet, un chêne scéen s’examine de la base jusqu’aux charpentières.' },
      },
      {
        nom: 'Le défilé du chêne sur l’écorce',
        texte: 'Pas question pour elle de s’enterrer, contrairement à sa cousine des pins : ses défilés restent sur le tronc et la chrysalide se forme dans le nid. La Ville de Paris observe ses premiers défilés de mai à la mi-juillet, et rarement par terre. Le danger vient du vent, qui disperse les soies, et des nids, chargés de poils longtemps après le départ des papillons.',
        photo: { ...PH_CHENE_TRONC, legende: 'Un **défilé de chenilles du chêne sur l’écorce** : près des bancs et des aires de jeux, le vent peut porter ces soies sur des dizaines de mètres.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Sceaux : saisons, lycéens, jardiniers et promeneurs de chiens',
    paras: [
      'Sept mois de vigilance, de janvier à juillet : c’est la consigne régionale de l’ARS, les conifères dominant le début de la période et les chênes la fin. À Sceaux, ce calendrier se lit ainsi. **Novembre** : les cocons d’hiver apparaissent dans les cèdres et les pins isolés. **Février à avril** : les cordées descendent vers les massifs, les pelouses et les allées sablées. **Avril à juillet** : les chênes des jardins et des résidences prennent le relais. **De la fin juin à la mi-août** : les papillons du pin s’envolent et déposent leurs œufs par paquets de 150 à 220. Nous calons chaque traitement sur cette chronologie.',
      'Les **grands lycées** forment l’un des six secteurs protégés de la ville, signe du poids des établissements scolaires dans le paysage scéen. Répondant à un sénateur, le ministère de la Santé a pris deux exemples, la **cour d’école** et le **parc municipal**, pour illustrer les endroits où un impact sanitaire manifeste justifie d’ordonner la destruction. Dans un établissement public, la collectivité agit ; un établissement privé fait appel à une entreprise spécialisée. Consigne aux élèves : on observe, on ne touche jamais, même une chenille morte.',
      'Avec **20,5 %** de maisons individuelles (Wikipédia), Sceaux garde un tissu pavillonnaire où jardins et massifs comptent. À proximité d’un arbre colonisé, le dépliant de l’ARS recommande de rincer la récolte et d’étendre son linge ailleurs. Côté animaux, l’agence cite chiens et chats parmi les victimes possibles, avec des atteintes buccales susceptibles de dégénérer en **nécrose**. Sur les allées du parc comme sur la coulée verte, gardez votre chien près de vous de janvier à juillet.',
      'Les années ne se ressemblent pas. Chez l’espèce du pin, les forestiers voient alterner une à trois années d’abondance et cinq à huit années de répit ; l’espèce du chêne, selon Wikipédia, peut proliférer quatre ou cinq ans de rang. La réponse ministérielle au Sénat prévoit même la fermeture temporaire de lieux fortement infestés. Aucune méthode n’empêche une nouvelle vague : la surveillance des troncs reprend chaque hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Sceaux (92330) : quatre étapes, de la photo au calendrier',
    etapes: [
      { t: 'L’envoi de la photo', x: 'Placez-vous à bonne distance, cadrez l’arbre du pied à la cime, puis envoyez l’image sur WhatsApp. L’image révèle l’espèce, le compte des nids, leur hauteur et l’accès, parfois étroit entre deux maisons mitoyennes. Vous connaissez le prix du traitement avant même notre arrivée : à partir de **89 € TTC** pour une poche à portée, **149 € TTC** quand il faut déployer la perche télescopique ; une nacelle ou une copropriété font l’objet d’un **devis**.' },
      { t: 'Le retrait et la destruction', x: 'Protégé de la tête aux pieds, gants, masque et lunettes compris, notre intervenant sectionne les poches une à une et les anéantit sur place, sans relâcher de soies. Sur les conifères, on opère pendant l’hiver, colonie encore logée ; sur les chênes, entre le printemps et le cœur de l’été.' },
      { t: 'La pose des pièges', x: 'Un pin ou un cèdre aux nids trop hauts reçoit un **écopiège** autour du tronc : il intercepte la cordée à la descente. L’été, le traitement se poursuit avec des **pièges à phéromones** qui captent les papillons mâles et allègent les pontes à venir.' },
      { t: 'Le calendrier et la garantie', x: 'Un calendrier personnalisé vous est remis, avec nos suggestions de **nichoirs à mésanges** et d’essences à planter. Douze mois de garantie accompagnent le **traitement**, et toute copropriété ou tout bailleur obtient, s’il le souhaite, une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Sceaux (92330) : cinq situations types',
    cas: [
      { t: 'Un cèdre de jardin près de la coulée verte', x: 'En décembre, deux poches blanches au bout des branches basses et une plus haute. Les basses s’enlèvent à la main, la haute à la perche, puis tout est détruit sur place. Un collier guette ensuite les chenilles de la poche qui aurait échappé à l’outil. Comptez **149 € TTC** pour un nid perché ; au-delà, un devis.' },
      { t: 'Un chêne dans une cour du vieux Sceaux', x: 'Juin : un voile de soie couvre le fût, au-dessus d’une cour partagée. Le **syndic** commande le traitement ; nous retirons les nids, les détruisons et remettons une attestation. Les autres chênes de la copropriété sont notés pour le passage suivant.' },
      { t: 'Une cordée de chenilles sur une terrasse des Musiciens', x: 'Fin mars, la file cherche une terre meuble. Rentrez enfants et animaux, laissez le balai de côté, photographiez de loin. Ensuite seulement, nous remontons à l’arbre de départ pour en retirer les nids restants et poser un collier avant l’hiver suivant.' },
      { t: 'Un chien qui a reniflé une file dans le parc', x: 'Langue gonflée, bave, gêne respiratoire : le vétérinaire passe avant tout le reste, c’est une **urgence**. Mettez des gants, ne frottez pas, partez consulter. Si la file venait du parc, prévenez la mairie ; si elle venait de votre jardin, notre **exterminateur** traite l’arbre ensuite.' },
      { t: 'Un vieux nid tombé dans un massif', x: 'Desséché par l’hiver, il paraît sans effet ; ses soies restent pourtant irritantes plusieurs années. Pas de râteau, pas de sac poubelle à mains nues : notre technicien le retire et le détruit avec la protection complète.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Sceaux : préfet, mairie, propriétaire ou syndic, qui se charge des nids ?',
    paras: [
      'Depuis le printemps 2022 (décret n° 2022-686, 25 avril), le code de la santé publique range nos deux processionnaires, dans son article D. 1338-1, parmi les espèces nuisibles à la santé de l’homme. Il revient au **préfet** de chaque département concerné d’arrêter la conduite à tenir (article R. 1338-4), au **maire** de la faire observer chez lui (article R. 1338-8). Insectes du pays, insiste l’ARS : l’enjeu est sanitaire, pas d’en finir avec eux.',
      'À Sceaux, alignements, écoles publiques et jardins de la ville relèvent de la municipalité, qui dispose d’agents formés. Le parc départemental a son propre gestionnaire : un nid aperçu depuis une allée se signale à la mairie. Dans un jardin particulier, l’agence régionale de santé préconise un professionnel ; près d’un habitant sur deux étant propriétaire de son logement (**48,4 %**, contre 42,5 % dans le département), c’est en général lui qui commande le **traitement**.',
      'Les immeubles, eux, rassemblent **77 %** des logements : leurs arbres communs dépendent du **syndic** ou du bailleur, à qui le locataire adresse photo et date. Il existe aussi un dispositif national de signalement, mentionné par l’ARS ; quant à un éventuel arrêté municipal sur les chenilles à Sceaux, seule la mairie peut renseigner.',
    ],
  },
  faq: [
    { q: 'Quel prix pour retirer un nid de chenilles processionnaires à Sceaux ?', a: 'Pour une poche à hauteur d’homme, le traitement démarre **dès 89 € TTC** ; dès qu’il faut la perche télescopique, le tarif passe à **149 € TTC**. Une nacelle, plusieurs arbres ou une copropriété se chiffrent **sur devis**, gratuit et transmis avant le déplacement ([voir les tarifs](/tarifs/chenilles-processionnaires)).' },
    { q: 'Les cèdres de la coulée verte peuvent-ils porter des nids ?', a: 'Oui. Les forestiers placent le cèdre en dernier dans l’ordre de préférence de la processionnaire du pin, mais il reste un hôte possible. Une sphère soyeuse et blanche dans les rameaux, de novembre à mai ? Prévenez la mairie et passez votre chemin.' },
    { q: 'Qui s’occupe des nids dans le parc de Sceaux ?', a: 'Pas les riverains, ni nous : le parc départemental a son gestionnaire. Photographiez le nid de loin et transmettez l’information à la mairie de Sceaux. En attendant, évitez de vous installer sous l’arbre concerné.' },
    { q: 'Les peupliers du Grand Canal sont-ils un risque ?', a: 'Rien ne l’indique : l’ARS associe l’une des espèces aux seuls chênes et l’autre aux pins, voire aux cèdres, sans citer le peuplier. Le risque vient d’un chêne ou d’un conifère proche, et des poils portés par le vent.' },
    { q: 'J’habite une maison en meulière avec un grand pin : à quel moment l’inspecter ?', a: 'En décembre, quand les cocons d’hiver sont tissés et que les feuillus voisins sont nus. Un nid repéré à ce stade se retire avant la descente des chenilles, prévue entre février et avril. Envoyez-nous une photo de l’arbre entier.' },
    { q: 'Mon immeuble du centre ancien a un chêne dans la cour : qui paie ?', a: 'L’arbre des parties communes relève du **syndic**, qui commande et règle l’intervention. Locataire ou copropriétaire, écrivez-lui avec une photo et la date. Nous chiffrons chaque arbre touché et fournissons une attestation à la fin.' },
    { q: 'Le secteur protégé du lotissement du Parc de Sceaux empêche-t-il de retirer un nid ?', a: 'Retirer un nid ne revient pas à couper l’arbre : seuls la poche de soie et, au besoin, quelques rameaux sont enlevés. Pour un abattage ou un élagage plus lourd dans un site patrimonial remarquable, renseignez-vous d’abord auprès de la mairie.' },
    { q: 'Je promène mon chien sur la coulée verte : quelles précautions ?', a: 'De janvier à juillet, tenez-le en laisse près des arbres, empêchez-le de flairer le pied des troncs et les files au sol. Bave, langue enflée, souffle court : gants, puis vétérinaire. Deux lignes antipoison vétérinaires sont joignables de 8 h 30 à minuit : 04 78 87 10 40 ou 02 40 68 77 40.' },
    { q: 'J’attends le RER à Robinson sous un arbre : dois-je m’inquiéter ?', a: 'Pas si l’arbre ne porte ni boule blanche ni plaque soyeuse. D’avril à juillet, sous un chêne garni de nids, mieux vaut s’éloigner : Wikipédia indique que les soies du chêne dérivent dans l’air sur des distances de plusieurs dizaines à plusieurs centaines de mètres.' },
    { q: 'Un nid au-dessus de la cour d’un lycée : qui intervient ?', a: 'Lycée public : la collectivité propriétaire des lieux s’en occupe. Lycée privé : la direction mandate une entreprise spécialisée. Dans les deux cas, une cour d’élèves fait partie des lieux où, selon le ministère de la Santé, la destruction peut être rendue obligatoire. Informez l’administration, photo jointe.' },
    { q: 'Mon potager est à deux pas d’un pin colonisé : puis-je manger mes légumes ?', a: 'Oui, après un bon rinçage : c’est la recommandation de l’ARS Île-de-France pour toute récolte proche d’un arbre colonisé, qui déconseille aussi d’y étendre du linge. Les soies, invisibles à l’œil nu, se déposent sur les feuilles.' },
    { q: 'Les poils peuvent-ils agir sans que l’on ait touché de chenille ?', a: 'Oui. Santé.fr précise que les soies de la processionnaire du pin, portées par le vent, peuvent provoquer des effets sans contact direct, et que leur pouvoir urticant peut durer plusieurs années. C’est pourquoi un nid vide se retire avec la même prudence.' },
    { q: 'Combien de poils porte une chenille ?', a: 'L’ARS Auvergne-Rhône-Alpes parle de centaines de milliers de poils par chenille, qui gardent leur pouvoir urticant jusqu’à plusieurs mois après le départ de la colonie. Aucune source officielle ne donne de chiffre plus précis.' },
    { q: 'Le collier suffit-il si le nid est trop haut ?', a: 'Il limite les dégâts sans tout régler : il arrête la cordée du pin quand elle quitte l’arbre, mais n’enlève rien aux poils emmagasinés dans le nid. Sur un sujet abordable, l’échenillage d’hiver s’ajoute au collier ; sur un sujet trop haut, le collier devient la solution qui reste.' },
    { q: 'Pourquoi pas une pulvérisation au printemps ?', a: 'Le Bacillus thuringiensis peut être appliqué sur les jeunes chenilles avant les processions ; ce produit phytosanitaire ne fait pas partie de notre offre. Retrait et élimination des nids, colliers, phéromones, nichoirs : notre traitement s’en tient à ces moyens.' },
    { q: 'Nichoirs à mésanges, gîtes à chauves-souris : utile en ville ?', a: 'Oui, en appoint. La Ville de Paris crédite chaque mésange de 500 chenilles avalées par jour au maximum ; Wikipédia rappelle que les chauves-souris s’attaquent aux papillons. Ces auxiliaires complètent le retrait des nids, ils ne le remplacent pas.' },
    { q: 'Que faire en cas de malaise après un passage sous un arbre infesté ?', a: 'Respiration difficile, gonflement, malaise allergique : **15** ou **112**, et **114** pour les personnes sourdes et malentendantes. Démangeaisons, œil rouge : votre médecin, ou le centre antipoison (**01 40 05 48 48**). Prenez ensuite une douche en insistant sur les cheveux et lavez vos habits à plus de 60 °C.' },
    { q: 'Faut-il abattre un pin qui se recouvre de nids chaque hiver ?', a: 'Rarement utile : les forestiers rappellent qu’un pin dépouillé de toutes ses aiguilles par les chenilles survit. Retrait des nids, colliers et phéromones réduisent le risque. Près d’une aire de jeux, on peut en revanche éviter de replanter pins et cèdres.' },
    { q: 'Intervenez-vous autour de Sceaux ?', a: 'Oui. Nous intervenons à Fontenay-aux-Roses, de l’autre côté de l’ancien ru des Blagis, à Bourg-la-Reine et à Antony, qui touchent Sceaux, ainsi qu’à Châtenay-Malabry, au-delà de Robinson, avec le même principe d’un prix annoncé sur photo.' },
    { q: 'Pouvez-vous venir en urgence à Sceaux un dimanche ?', a: 'Oui, le dimanche comme en semaine, et en soirée. Une poche au-dessus d’un toboggan, une cordée devant le portail d’une école : situations d’**urgence**. Prévenez-nous par WhatsApp avec une photo, ou au 07 68 07 72 19, et le montant tombe avant que nous partions.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SCEAUX,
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
      titre: 'Chenilles processionnaires à Sceaux (92330) : sept repères pour une ville-parc',
      points: [
        '**Deux saisons** selon l’ARS : conifères de janvier à mai, chênes d’avril à juillet.',
        '**Arbres isolés en première ligne** : cèdres de la coulée verte, pins de jardin, chênes de cour.',
        '**Parc départemental** et jardins publics : on signale à la mairie, on ne touche pas.',
        '**Prix** : une poche à portée dès 89 € TTC, une poche perchée 149 € TTC, le reste sur devis ([tarifs chenilles](/tarifs/chenilles-processionnaires)).',
        '**Colliers, phéromones, nichoirs** : un traitement sans insecticide.',
        '**Copropriété** : le syndic. **Maison** : le propriétaire.',
        '**Un an de garantie**, attestation sur demande, techniciens joignables tous les jours.',
      ],
    },
    barometre: 'Longueur des chenilles, saisons, durée de nuisance des soies : nous avons puisé ces données auprès de deux agences régionales de santé, de Santé.fr, du Département de la santé des forêts, de la Ville de Paris et de l’IGN (références sous la FAQ). Pour la prévention au fil des mois, lisez [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Notre vidéo de chantier a été tournée à Versailles : la perche télescopique y vient à bout des nids d’un pin, puis de plusieurs cèdres, sans aucune nacelle, une situation voisine de celle des cèdres scéens. L’espèce des conifères est présentée en détail dans [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Échenillage, collier, phéromones : les armes de notre traitement des chenilles processionnaires à Sceaux',
      intro: 'Un cèdre en bord d’allée, un chêne de cour d’immeuble et un pin de jardin pavillonnaire réclament chacun leur propre réponse. Espèce, saison, hauteur et place disponible guident nos choix.',
      items: [
        { t: 'Le retrait et l’élimination des nids', x: 'À bout de bras ou avec la perche, nous sectionnons chaque poche, puis la détruisons sans relâcher de soies. Les conifères se traitent l’hiver, idéalement au matin d’une nuit froide ; les chênes, de mai à juillet ([le cycle et les dangers](/blog/chenilles-processionnaires-cycle-dangers)).' },
        { t: 'L’écopiège', x: 'Ce volet du traitement concerne les arbres aux nids inaccessibles : placé autour du tronc avant la descente, il retient les chenilles du pin qui les quittent.' },
        { t: 'Les pièges à phéromones', x: 'Suspendus l’été à proximité des conifères, ils piègent les mâles : les femelles pondent moins.' },
        { t: 'Les nichoirs', x: 'Les mésanges consomment des chenilles, les chauves-souris des papillons. Un appui utile, jamais un substitut.' },
        { t: 'Les limites que nous nous fixons', x: 'Pas de Bacillus thuringiensis, produit phytosanitaire absent de notre catalogue. Aucun nid n’est laissé dans un massif ni jeté avec les ordures.' },
      ],
    },
    pourquoi: {
      titre: 'Scéens : pourquoi confier vos arbres à notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Un devis sur photo', x: 'Le tarif avant le déplacement : 89 € TTC au plus bas, 149 € TTC à la perche, devis gratuit ailleurs.' },
        { t: 'Une espèce identifiée', x: 'Pin ou chêne : nous adaptons saison et outil avant de venir.' },
        { t: 'Des nids détruits sans dispersion', x: 'Pas de soies semées dans votre cour ou votre potager.' },
        { t: 'Des techniciens équipés', x: 'Aucun technicien ne s’approche d’un nid sans combinaison, gants, masque et lunettes.' },
        { t: 'Un suivi annuel', x: 'Nous préparons avec vous la saison prochaine : calendrier, colliers, phéromones, nichoirs.' },
        { t: 'Une équipe disponible', x: 'Sept jours sur sept, soirs et week-ends, au départ de Saint-Maurice.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Sceaux : les bons gestes face à un nid',
      faire: [
        'Photographier l’arbre en entier, **sans s’approcher**.',
        'Éloigner **enfants et animaux** du tronc.',
        'Rentrer le **linge** qui sèche à proximité.',
        'Laver les **fruits et légumes** du potager voisin.',
        'Mettre en machine, à 60 °C minimum, les **habits** portés dehors.',
      ],
      eviter: [
        'Passer la **tondeuse ou le balai** sur un cortège.',
        'Déloger une poche à coups de **manche** ou d’arrosage.',
        'Toucher chenilles, nids ou cocons, **même morts**.',
        'Laisser le chien **fouiner** autour du tronc.',
        'Se **frotter les yeux** après être passé dessous.',
      ],
      note: 'Comment se décroche une plaque du chêne ? Réponse dans [notre article sur le retrait manuel](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    },
    tarifsIntro: 'À Sceaux, le coût du traitement varie selon l’espèce, le nombre de poches, leur hauteur et la place pour manœuvrer : une poche cueillie au bord d’une pelouse dégagée n’exige pas l’attirail qu’impose un cèdre serré entre deux maisons mitoyennes. Nous le chiffrons sur photo.',
    garantie: {
      titre: 'Un nid revient à Sceaux ? Notre garantie chenilles d’un an',
      paras: [
        'Une poche neuve sur un arbre déjà traité peut venir d’ailleurs : la femelle du pin peut couvrir quelques kilomètres, et le parc comme la coulée verte regorgent d’arbres. Notre première tâche consiste à savoir d’où arrive la colonie.',
        'Une année durant, la réapparition de nids sur les arbres traités déclenche notre retour : constat sur place, puis intervention selon les termes du devis.',
      ],
    },
    pros: {
      titre: 'Cours d’immeubles et jardins partagés : organiser le traitement des chenilles processionnaires à Sceaux',
      intro: 'Dans une ville où 77 % des logements sont des appartements, les cours et jardins d’immeubles demandent un suivi organisé.',
      items: [
        { t: 'Syndics de copropriété', x: 'Tour complet des arbres communs, chiffrage sujet par sujet, échenillage, attestation pour l’assemblée.' },
        { t: 'Bailleurs', x: 'Interventions coordonnées sur les espaces verts des résidences, attestation remise après chaque passage.' },
        { t: 'Établissements privés', x: 'Écoles, crèches, résidences étudiantes : nous passons avant la saison, lorsque les locaux sont vides.' },
        { t: 'Commerces et terrasses', x: 'Un arbre surplombe la terrasse ou la cour d’un restaurant ? Nous venons avant l’ouverture ou après la fermeture.' },
      ],
    },
    prevention: {
      titre: 'Sceaux : préparer l’année suivante contre les chenilles processionnaires',
      items: [
        { t: 'Un tour des conifères en décembre', x: 'Les cocons du pin se voient bien : photographiez-les et envoyez-les nous.' },
        { t: 'Un collier avant février', x: 'Il doit être posé avant que les cordées ne quittent l’arbre.' },
        { t: 'Des pièges en été', x: 'Les mâles capturés ne fécondent pas : moins d’œufs en juillet et en août.' },
        { t: 'Des nichoirs à l’automne', x: 'Prêts pour les mésanges dès le printemps suivant.' },
        { t: 'Des plantations réfléchies', x: 'À côté des jeux d’enfants ou d’une terrasse, mieux vaut renoncer aux pins, aux cèdres et aux chênes.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Sceaux (92330) : joignables tous les jours',
      paras: [
        'Cordée de chenilles sur le trottoir d’une école, poche suspendue au-dessus d’une terrasse de café, chien qui a mis le museau dans une file : on parle d’**urgence**. Contact avec une personne ou un animal ? Le 15, le 112 ou le vétérinaire passent devant nous.',
        'Pour l’arbre, une photo sur WhatsApp ou un coup de fil au **07 68 07 72 19** suffit : vous connaissez le prix du traitement, puis notre **exterminateur de chenilles processionnaires** se présente, perche télescopique et tenue de protection prêtes.',
      ],
    },
    mairieNote: 'Repéré sur un arbre de voirie, dans une école publique ou un jardin de la ville, un nid se déclare à la **mairie** de Sceaux, garante de la réglementation locale. S’il se trouve dans le parc départemental, elle transmet au gestionnaire du parc.',
  },
}
export default fiche
