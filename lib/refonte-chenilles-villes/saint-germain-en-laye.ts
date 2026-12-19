// Chenilles processionnaires à Saint-Germain-en-Laye : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78551 : 45 931 habitants, 53,09 km², 865 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/saint-germain-en-laye.txt (extrait Wikipédia : commune nouvelle après l’absorption de
// Fourqueux ; plus de 4 800 ha avec la forêt domaniale, la plus vaste des Yvelines, troisième d’Île-de-France après Fontainebleau et
// Paris ; boucle de la Seine couverte en grande partie par la forêt ; site historique sur le rebord d’un plateau calcaire dominant
// la Seine, point culminant à l’emplacement du château ; la Terrasse marque la limite avec Le Pecq ; plateau abaissé vers l’ouest
// en limite de Poissy, colline d’Hennemont en limite de Mareil-Marly et Fourqueux ; ru de Buzot, seul cours d’eau, canalisé et
// enterré, vallon emprunté par la RN 13 (murs antibruit) et franchi en viaduc par la grande ceinture ; étang du Corra (anciennes
// sablières) ; territoire rural à 73 %, presque entièrement forestier ; habitat au sud, noyau historique dense étendu depuis le
// château jusqu’au vallon, urbanisé après la Seconde Guerre mondiale par de grands immeubles collectifs puis des lotissements ;
// zone urbanisée continue avec Le Pecq, Mareil-Marly et Fourqueux ; cités du Grand-Cormier (triangle ferroviaire en forêt), de la
// Garenne (face à Conflans-Sainte-Honorine) et de Fromainville ; zones d’activités surtout de bureaux ; RER A (terminus, passe par
// Le Vésinet), RN 184 et RD 308 croisées à la croix de Noailles, RD 157 vers Le Mesnil-le-Roi et Maisons-Laffitte, Le Mesnil-le-Roi
// limitrophe ; ville célèbre pour ses châteaux, sa terrasse, sa forêt, ses écoles, ses commerces et ses musées), OpenStreetMap via
// infos.py (forêt domaniale, Domaine national, parc forestier du Champ Millet), photos de infos.py, IGN BD Forêt V2 (66,8 ha de
// forêts de pins, essence principale pin sylvestre, 13e commune des Yvelines dans maquettes/villes-pins-ile-de-france.csv).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement. Page département
// chenilles des Yvelines absente : aucun lien département. Saint-Maurice : 26,5 km.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78551', 'Saint-Germain-en-Laye')
const WIKI_SGL = wiki('Saint-Germain-en-Laye', 'forêt domaniale, plateau et Terrasse, ru de Buzot, occupation du territoire, quartiers, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pins sylvestres en lisière de la forêt domaniale, résineux qui dépasse d’un mur du centre ancien, vieux chêne au bord d’une allée : à Saint-Germain-en-Laye, commune la plus vaste des Yvelines, les deux processionnaires ont l’embarras du choix de janvier à juillet. Notre méthode reste mécanique : diagnostic sur photo, nids coupés à la main ou à la perche puis détruits, colliers et pièges posés pour la saison suivante.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Saint-Germain-en-Laye (78100) : une ville posée au bord de sa forêt',
    paras: [
      'Saint-Germain-en-Laye réunit **45 931 habitants** sur **53,09 km²**, soit **865 habitants au km²** (Insee). Ce chiffre bas tient à la **forêt domaniale**, qui couvre la majeure partie de la boucle de la Seine ; Wikipédia classe **73 %** du territoire en espace rural, presque entièrement boisé. Avec sa forêt, la commune dépasse **4 800 hectares** : c’est la plus vaste des Yvelines, la troisième d’Île-de-France après Fontainebleau et Paris. Maisons et immeubles se serrent au sud, entre la lisière et le vallon du ru de Buzot.',
      'Cette géographie pèse lourd face à une processionnaire. Les forestiers du ministère de l’Agriculture l’ont observé : la femelle du pin vole vers les silhouettes d’arbres découpées sur un ciel clair, et ses colonies s’accumulent en **lisière** comme sur les **arbres isolés**. Or toute la ville borde un massif. L’IGN y cartographie en plus **environ 67 ha** de pinèdes, dominées par le **pin sylvestre**, un hôte que l’ARS Île-de-France nomme expressément. Sa cousine du **chêne** ignore les résineux : ses toiles s’agrippent à l’écorce des chênes.',
      'Notre **société de lutte contre les chenilles processionnaires** travaille depuis **Saint-Maurice**, à environ 26 km. Une photo suffit pour savoir si l’arbre est un pin ou un chêne : de là découlent la saison, le geste et le coût du traitement, à partir de **89 € TTC** quand le nid se cueille sans perche ([présentation du service](/services/chenilles-processionnaires)). Pour les arbres et les haies, voyez aussi nos pages [frelons](/destruction-nid-frelon/saint-germain-en-laye) et [guêpes](/destruction-nid-guepes/saint-germain-en-laye).',
    ],
  },
  chiffres: [
    { valeur: '4 800 ha', texte: 'et davantage : la surface de la commune avec sa forêt domaniale, d’après Wikipédia, record des Yvelines.', source: WIKI_SGL },
    { valeur: 'environ 67 ha', texte: 'de pinèdes cartographiées par l’IGN sur la commune, surtout du pin sylvestre : la treizième surface des Yvelines dans notre classement des communes franciliennes.', source: IGN_BDFORET },
    { valeur: '73 %', texte: 'du territoire est rural selon Wikipédia, et cet espace correspond presque entièrement à la forêt.', source: WIKI_SGL },
    { valeur: 'Fin juin à mi-août', texte: 'le vol des papillons du pin, d’après la fiche forestière du ministère de l’Agriculture. Pour pondre, une femelle franchit au besoin plusieurs kilomètres : la forêt ne garde pas ses chenilles pour elle.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Saint-Germain-en-Laye : de la croix de Noailles à Fourqueux, cinq terrains à inspecter',
    intro: 'La ville se lit du nord au sud : la forêt et ses carrefours, le Domaine national et la Terrasse au-dessus de la Seine, le centre ancien autour du château, le vallon du ru de Buzot, puis Fourqueux et la colline d’Hennemont. OpenStreetMap y ajoute le parc forestier du Champ Millet. Avant tout traitement, la question reste la même d’un secteur à l’autre : quel arbre reçoit le soleil, lequel se détache sur le ciel ?',
    zones: [
      {
        nom: 'La forêt domaniale, ses carrefours et les cités du nord',
        texte: 'La forêt occupe la majeure partie de la boucle. La **RN 184** la traverse du nord au sud, la **RD 308** d’est en ouest, et les deux routes se croisent au carrefour de la **croix de Noailles**. Au milieu des bois, la cité du **Grand-Cormier** tient dans un triangle de voies ferrées ; plus au nord, la cité de la **Garenne** fait face à Conflans-Sainte-Honorine, et l’**étang du Corra** remplit une ancienne sablière. Dans les bois de l’État, on alerte ; dans une cour de résidence, on commande le traitement.',
        photo: photoVille('saint-germain-en-laye', 'croix-noailles.jpg', 'La Croix de Noailles, colonne de pierre surmontée d’une croix, dans une clairière de la forêt de Saint-Germain-en-Laye', 'La **croix de Noailles**, au croisement de deux routes forestières : de janvier à juillet, un regard vers les branches ensoleillées et vers les troncs avant la pause.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_-_Croix_de_Noailles.jpg'),
      },
      {
        nom: 'Le Domaine national, le château et la Terrasse',
        texte: 'Le site historique occupe le rebord d’un **plateau calcaire** qui domine la Seine ; son point culminant se trouve à l’emplacement du château. La **Terrasse** matérialise une partie de ce rebord et sert de limite avec **Le Pecq**, en contrebas. Le **Domaine national** aligne allées, pelouses et arbres taillés. Sur une promenade aussi dégagée, une rafale suffit : chez la processionnaire du chêne, Wikipédia décrit des poils emportés à plusieurs dizaines, parfois plusieurs centaines de mètres. Les arbres du domaine n’appartiennent ni aux riverains ni à la ville : leur traitement relève de leur gestionnaire.',
        photo: photoVille('saint-germain-en-laye', 'terrasse.jpg', 'La Terrasse de Saint-Germain-en-Laye, longue allée bordée d’arbres taillés, avec les tours de La Défense à l’horizon', 'La **Terrasse**, au bord du plateau : sur une promenade aussi ouverte, le vent emporte loin les poils urticants d’un nid de chêne.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Grande_terrasse_de_Saint-Germain-en-Laye_001.JPG'),
      },
      {
        nom: 'Le centre ancien et ses jardins clos',
        texte: 'Le **noyau historique**, dense, s’est étendu à partir du château jusqu’au bord du vallon du ru de Buzot. Ici, l’arbre suspect est celui qu’on ne voit pas depuis le trottoir, un pin ou un cèdre de jardin clos qui dépasse d’un toit et capte le soleil. Pins sylvestres, pins noirs et, à l’occasion, cèdres de l’Atlas : telle est la liste d’hôtes publiée par la Ville de Paris.',
        photo: photoVille('saint-germain-en-laye', 'rue-pavee.jpg', 'Rue pavée en pente bordée de bornes, de maisons anciennes à volets et de marronniers, à Saint-Germain-en-Laye', 'Une **rue pavée** bordée de maisons anciennes : derrière ces façades, un jardin clos peut cacher un résineux que seuls les voisins aperçoivent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saint_Nom_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_2.jpg'),
      },
      {
        nom: 'Le vallon du ru de Buzot : immeubles d’après-guerre et lotissements',
        texte: 'Au sud, le **ru de Buzot**, seul cours d’eau de la commune, coule d’ouest en est, en grande partie canalisé et enterré ; la **RN 13** emprunte son vallon derrière des murs antibruit continus. Wikipédia décrit une urbanisation postérieure à la Seconde Guerre mondiale : de grands immeubles collectifs d’abord, des lotissements pavillonnaires ensuite. L’hiver, on lève les yeux vers la pointe des pins ; d’avril à juillet, on scrute l’écorce des chênes.',
        photo: photoVille('saint-germain-en-laye', 'immeubles-avenue.jpg', 'Long immeuble à balcons face à une maison ancienne et à un mur, le long d’une avenue, à Saint-Germain-en-Laye', 'Un **immeuble à balcons** face à une maison ancienne : en copropriété, les arbres des espaces verts communs relèvent du syndic.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Albert_Priolet_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'Fourqueux et la colline d’Hennemont',
        texte: 'Depuis son absorption, l’ancienne commune de **Fourqueux** appartient à la commune nouvelle de Saint-Germain-en-Laye. Au sud-ouest, le plateau remonte nettement vers la **colline d’Hennemont**, en limite de Mareil-Marly. Vers mars-avril, les chenilles du pin abandonnent leur arbre à la queue leu leu et creusent un abri peu profond dans une terre tiède et légère : massif, carré de légumes, allée gravillonnée. Le pied du tronc devient alors le point à surveiller.',
        photo: photoVille('saint-germain-en-laye', 'fourqueux-mairie.jpg', 'La mairie de Fourqueux, bâtiment clair à fronton avec jardinières fleuries', 'La **mairie de Fourqueux**, ancienne commune rattachée à Saint-Germain : un nid sur un arbre public du secteur se signale aux services municipaux.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fourqueux_Mairie.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Chenille du pin ou du chêne ? 4 photos pour trancher à Saint-Germain-en-Laye',
    intro: 'Deux processionnaires urticantes vivent en Île-de-France. Leurs arbres, leurs nids et leurs saisons diffèrent, donc leur traitement aussi. Commencez par l’arbre (aiguilles ou feuilles lobées ?), puis comparez avec les photos ci-dessous ou avec notre [outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'File indienne au pied des pins sylvestres',
        texte: 'Brunâtre, piquetée de rouge, hérissée de poils : la chenille du pin ne dépasse pas **40 mm** (ARS Île-de-France). Arrivée au cinquième stade, toute la colonie quitte l’arbre en cortège pour s’enterrer, et l’ARS Auvergne-Rhône-Alpes situe ces descentes de février à avril. Ni balai, ni tondeuse, ni pelle : déranger le cortège revient à semer ses poils.',
        photo: { ...PH_PROCESSION, legende: 'Un **cortège de chenilles du pin** : sur un chemin sablonneux de la forêt ou en bordure d’un massif saint-germanois, il marque la sortie de l’hiver.' },
      },
      {
        nom: 'Boule de soie en bout de rameau',
        texte: 'Le nid d’hiver apparaît avec les premiers froids, en **novembre** : une poche de soie blanche, tournée vers le soleil, que la fiche du ministère de l’Agriculture assimile à un « véritable radiateur solaire ». L’ARS Île-de-France cite comme supports les pins noirs, sylvestres et maritimes, plus rarement les cèdres. Désertée au printemps, la poche reste irritante pendant des années.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver au bout d’un rameau de pin** : en lisière de la forêt domaniale, ces poches blanches se comptent le mieux par une journée claire de décembre.' },
      },
      {
        nom: 'Colonie du chêne blottie contre l’écorce',
        texte: 'Teinte jaunâtre, trait foncé le long du dos, **50 mm** au maximum d’après l’ARS : voilà la chenille du chêne. Nourrie uniquement de feuilles de chêne, elle s’abrite par centaines dans une toile collée au fût ou aux branches maîtresses. Wikipédia mesure ses poils à **200 microns** environ, réunis en touffes ; la métamorphose se déroule dans la toile même, en juin ([fiche complète du chêne](/blog/chenille-processionnaire-du-chene)).',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne regroupées sur leur toile** : un vieux chêne de la forêt ou d’un parc de Saint-Germain s’examine d’avril à juillet, de la base jusqu’aux charpentières.' },
      },
      {
        nom: 'Rangs serrés sur un tronc de chêne',
        texte: 'Entre mai et la mi-juillet, ces chenilles grimpent et redescendent l’écorce en rangs serrés ; elles touchent rarement le sol, et l’ARS Auvergne-Rhône-Alpes précise qu’elles ne s’y enfouissent jamais. La menace tient au vent, qui arrache les poils aux toiles comme aux colonnes en marche, et aux nids placés bas sur le fût.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne du chêne en pleine montée** : sur une promenade de la Terrasse ou une allée forestière, une bourrasque disperse ces poils loin du tronc.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Germain-en-Laye au fil des saisons : forêt, écoles, chiens et chenilles processionnaires',
    paras: [
      'L’ARS Île-de-France découpe l’année simplement : de **janvier à mai**, prudence au pied des pins ; d’**avril à juillet**, au pied des chênes. À Saint-Germain, où pinèdes et vieux chênes se côtoient en forêt, cela fait sept mois d’attention. Ensuite, le cycle se prépare : vol des papillons du pin de fin juin à mi-août, pontes de 150 à 220 œufs, nid d’hiver dès novembre. Nos interventions collent à ce calendrier : échenillage hivernal des pins, colliers avant la descente, toiles du chêne au printemps et en été, pièges à phéromones durant le vol.',
      'Wikipédia cite les **écoles** parmi ce qui fait la réputation de la ville, et la question revient chaque printemps dans les cours plantées. Lorsqu’un nid menace clairement la santé, sa suppression peut être exigée : le ministère de la Santé prend l’exemple d’une cour d’école ou d’un parc municipal. Côté enfants, la préfecture des Yvelines résume la consigne : on ne touche ni chenille, ni nid, ni cocon, même sans vie.',
      'Pour un chien, une procession est d’abord une odeur à flairer. Un coup de langue peut entraîner des lésions sévères, jusqu’à la nécrose, et le frottement empire le mal. L’arrêté préfectoral de Rambouillet énumère les signes : bave abondante, gonflement, respiration difficile, langue ou yeux atteints. Gants pour toucher l’animal, puis vétérinaire sans attendre. En forêt, la préfecture demande de garder le chien en laisse et de ne pas quitter les chemins balisés.',
      'Les années ne se ressemblent pas. La chenille du pin alterne des flambées de un à trois ans et des accalmies de cinq à huit ans ; celle du chêne peut proliférer quatre ou cinq printemps d’affilée. Dans le même département, le **29 mai 2026**, la préfecture des Yvelines a interdit au public une partie de la **forêt de Rambouillet** jusqu’au 1er juin, à cause d’une pullulation exceptionnelle de processionnaires du chêne. L’arrêté ne vise pas Saint-Germain. Aucune méthode ne garantit une année calme, d’où l’inspection de chaque hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Saint-Germain-en-Laye (78100) : du cliché au suivi, 4 étapes',
    etapes: [
      { t: 'Le cliché et l’estimation', x: 'Deux images prises de loin, l’arbre entier puis le nid, envoyées sur WhatsApp : c’est tout ce qu’il nous faut pour reconnaître l’espèce, compter les nids, jauger la hauteur et l’accès. Le chiffrage précède le déplacement : **dès 89 € TTC** pour une poche atteignable à la main, **149 € TTC** si la perche télescopique s’impose, **sur devis** pour une nacelle, une résidence ou un groupe d’arbres.' },
      { t: 'Le décrochage et la destruction', x: 'Combinaison, gants, masque, lunettes : ainsi protégé, le technicien tranche ou détache les nids un par un et les élimine de manière sécurisée, sans libérer de poils. L’hiver convient au pin, avant que les chenilles ne quittent l’arbre ; le printemps et l’été, au chêne.' },
      { t: 'Les colliers et les phéromones', x: 'Quand la cime d’un pin échappe à la perche, un **écopiège** encercle le fût avant la descente : sa collerette canalise le cortège jusqu’à un sac garni de terre, dont les chenilles ne ressortent pas. En juillet et en août, des leurres à **phéromones** capturent les mâles.' },
      { t: 'Le calendrier et la garantie', x: 'Vous gardez un planning pour l’hiver prochain, avec nos conseils sur les nichoirs à mésanges et le choix des arbres. Ce **traitement** est couvert **1 an** ; le syndic ou le bailleur qui le souhaite reçoit une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Saint-Germain-en-Laye (78100) : cinq cas de figure',
    cas: [
      { t: 'Des poches blanches dans un pin de lisière en janvier', x: 'Le jardin touche la forêt, et la cime du pin porte des nids. Janvier est idéal : la colonie somnole encore dedans. La perche les décroche, la destruction se fait sans dispersion, et un collier ceinture le tronc avant mars si une branche reste hors d’atteinte. Comptez **149 € TTC** pour un nid perché, un devis pour davantage.' },
      { t: 'Une file sur le perron en mars', x: 'Le cortège cherche une terre légère où disparaître. Mettez petits et animaux à l’abri, laissez balai et aspirateur au placard, photographiez de loin. Le traitement porte sur l’arbre d’où il vient : derniers nids enlevés, tronc équipé avant l’an prochain. Évitez ensuite l’endroit où il s’est enfoui, ses poils y demeurent.' },
      { t: 'Un chêne de copropriété garni de plaques soyeuses en juin', x: 'Des toiles collées à l’écorce dominent une pelouse d’immeuble. Le copropriétaire alerte le syndic, cliché daté joint ; le syndic passe commande, nous procédons au **retrait des nids** et lui remettons l’attestation. Un chêne de grande taille demande une nacelle, chiffrée à part.' },
      { t: 'Le chien qui revient de forêt en bavant', x: 'L’animal d’abord : c’est une **urgence** pour le vétérinaire, à joindre sans délai, gants aux mains et sans frotter. Notre traitement vient après, uniquement si les chenilles proviennent de votre terrain ; si elles venaient de la forêt de l’État, la mairie doit être prévenue.' },
      { t: 'Un nid sec oublié dans un cèdre de jardin clos', x: 'Il paraît mort ; pour la peau, il ne l’est pas. D’après l’ARS, une poche vide conserve son pouvoir irritant plusieurs années. Le cèdre est un support de second choix pour la chenille du pin : nous retirons la poche en tenue complète.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Saint-Germain-en-Laye : État, commune, propriétaire ou syndic, à qui revient le retrait ?',
    paras: [
      'Un décret d’avril 2022 (n° 2022-686, daté du 25) a fait entrer les deux processionnaires dans la liste de l’article D. 1338-1 du code de la santé publique, celle des espèces dont la prolifération menace notre santé. Chacun a ensuite son rôle : le **préfet** arrête, département par département, la prévention et la lutte (article R. 1338-4) ; le **maire** les fait respecter chez lui (article R. 1338-8). L’ARS Île-de-France le dit clairement : ces insectes sont indigènes, et l’on cherche à réduire le risque, non à les rayer de la carte.',
      'À Saint-Germain, la carte des responsabilités suit celle du terrain. La forêt domaniale appartient à l’État, le Domaine national dépend de son propre gestionnaire, et la ville répond des arbres de ses rues, de ses écoles publiques et de ses jardins. Sur un terrain privé, l’ARS conseille de faire appel à un professionnel : le propriétaire de la maison commande donc le traitement de son pin ou de son chêne, et le paie.',
      'Dans un immeuble en copropriété, l’arbre des parties communes regarde le **syndic** ; dans une résidence louée, son gestionnaire. Une commune peut durcir ces règles par arrêté, ou s’en abstenir : pour savoir ce qui s’applique ici, interrogez la mairie de Saint-Germain-en-Laye.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour décrocher un nid à Saint-Germain-en-Laye ?', a: 'Une poche à hauteur de bras coûte **dès 89 € TTC** ; une poche perchée, atteinte à la perche télescopique, **149 € TTC**. Au-delà (nacelle, arbres multiples, résidence), nous établissons un **devis** gratuit à partir de vos photos ([grille des tarifs](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon jardin donne sur la forêt domaniale : dois-je m’inquiéter davantage ?', a: 'Votre exposition dépasse celle du cœur de la ville : la fiche forestière du ministère de l’Agriculture montre que les colonies s’accumulent en bordure de bois. Inspectez vos pins dès décembre, vos chênes dès avril.' },
    { q: 'Qui s’occupe des nids dans la forêt de Saint-Germain ou sur le Domaine national ?', a: 'Leurs gestionnaires : l’État pour la forêt domaniale, son gestionnaire propre pour le domaine ; une entreprise privée n’y travaille que sur leur demande. Prévenez la mairie en précisant l’endroit, photo jointe ; l’ARS évoque aussi un dispositif national de signalement.' },
    { q: 'Où se trouvent les 67 hectares de pinèdes recensés par l’IGN ?', a: 'Ils figurent sur les cartes forestières de l’IGN, qui attribuent à la commune **environ 67 ha** de forêts de pins, surtout du pin sylvestre. Un pin seul au fond d’une parcelle du sud de la ville n’y apparaît pas, et pourtant il plaît aux femelles.' },
    { q: 'J’habite la cité du Grand-Cormier, au milieu des bois : que surveiller ?', a: 'En hiver, levez les yeux vers les pins au soleil ; d’avril à juillet, regardez l’écorce des chênes proches des cheminements. Prévenez le bailleur ou le syndic dès la première poche de soie.' },
    { q: 'Une promenade sur la Terrasse au printemps expose-t-elle aux poils ?', a: 'Oui, s’il y a du vent et qu’un arbre porteur de toiles se trouve à proximité : chez la processionnaire du chêne, les poils parcourent des dizaines, voire des centaines de mètres.' },
    { q: 'J’ai un potager à Fourqueux : les chenilles peuvent-elles s’y enterrer ?', a: 'Si un pin pousse à côté, oui : en fin de développement, les chenilles du pin recherchent une terre tiède et légère, ce qu’offre une planche de légumes. L’ARS Île-de-France conseille de bien laver toute récolte cueillie près d’un arbre infesté.' },
    { q: 'Dans le centre ancien, les jardins sont clos : comment repérer un nid chez le voisin ?', a: 'Depuis une fenêtre d’étage, en hiver : les poches blanches se voient au bout des branches. Ensuite, parlez-en au voisin : seul le propriétaire peut faire intervenir une entreprise chez lui.' },
    { q: 'Les arbres d’alignement de la ville sont-ils traités par la mairie ?', a: 'Oui, la voie publique est l’affaire de la commune ; l’ARS précise que ses agents sont formés et équipés pour cela. Pour un nid suspendu au-dessus d’un trottoir ou d’un abribus, écrivez à la mairie de Saint-Germain-en-Laye en donnant l’adresse précise.' },
    { q: 'Je vis dans un immeuble du vallon du ru de Buzot : qui paie pour le chêne de la résidence ?', a: 'La copropriété, par l’intermédiaire du **syndic**, ou le bailleur, puisque l’arbre pousse sur une partie commune. Envoyez-leur une photo datée ; nous établissons un prix arbre par arbre et laissons une attestation une fois le traitement réalisé.' },
    { q: 'Mon chien court en forêt : de janvier à juillet, quelles précautions ?', a: 'Laisse et sentiers balisés, recommande la préfecture des Yvelines. Bave abondante, langue gonflée, souffle court : gants, pas de frottement, vétérinaire tout de suite.' },
    { q: 'Le pin sylvestre fait-il partie des arbres à risque ?', a: 'Oui : l’ARS Île-de-France le cite parmi les hôtes de la processionnaire du pin, avec le pin noir et le pin maritime. Pour pondre, d’après le ministère de l’Agriculture, la femelle choisit d’abord le pin noir, ensuite le maritime, le sylvestre et le pin d’Alep, et ne se rabat sur le cèdre qu’en dernier.' },
    { q: 'Quand une procession traverse la cour, faut-il la balayer ?', a: 'Surtout pas, pas plus qu’au jet ou à la tondeuse : l’ARS Auvergne-Rhône-Alpes explique que bouger la file éparpille ses poils. Laissez-la passer, rentrez les enfants, puis lavez à plus de 60 °C les habits exposés ; un morceau de ruban adhésif décolle les poils restés sur la peau.' },
    { q: 'Un nid tombé au sol après un coup de vent reste-t-il urticant ?', a: 'Oui : l’ARS Île-de-France rappelle que même vide, une poche garde des poils actifs pendant des années. Pas de ramassage à mains nues, pas de dépôt au compost ; confiez-le à quelqu’un d’équipé.' },
    { q: 'Le collier écopiège dispense-t-il du retrait des nids ?', a: 'Non, les deux vont ensemble. Le collier arrête les chenilles en route vers le sol, alors que les poches encore accrochées aux branches restent urticantes. Pour un pin accessible : échenillage l’hiver, collier juste avant la descente.' },
    { q: 'Le Bacillus thuringiensis fait-il partie de vos méthodes ?', a: 'Non. Cette bactérie, vendue comme produit phytosanitaire, sert contre les très jeunes chenilles avant les processions ; elle ne figure pas dans nos prestations. Nous travaillons de façon mécanique : nids enlevés, écopièges, phéromones, nichoirs.' },
    { q: 'Combien de chenilles une mésange peut-elle avaler ?', a: 'La Ville de Paris avance le chiffre de **500 par jour**, et a installé des nichoirs au Pré Catelan comme à Bagatelle. La mésange charbonnière se charge des grosses chenilles, la chauve-souris des papillons. Des renforts, pas un traitement à eux seuls.' },
    { q: 'Après un contact avec des poils, quels numéros composer ?', a: 'Gorge qui gonfle, souffle coupé, malaise : appelez le **15** ou le **112** (le **114** si vous êtes sourd ou malentendant). Pour des plaques sur la peau ou un œil qui pique, voyez un médecin ou joignez le centre antipoison au **01 40 05 48 48**.' },
    { q: 'Intervenez-vous dans les communes autour de Saint-Germain-en-Laye ?', a: 'Oui. Parmi les communes limitrophes, [Poissy](/chenilles-processionnaires/poissy), vers laquelle le plateau s’abaisse à l’ouest, a sa page. Plus loin, nous intervenons aussi à [Maisons-Laffitte](/chenilles-processionnaires/maisons-laffitte), que la RD 157 relie à la ville, à [Conflans-Sainte-Honorine](/chenilles-processionnaires/conflans-sainte-honorine), au bout de la RN 184, et au [Vésinet](/chenilles-processionnaires/le-vesinet), sur la ligne du RER A. Le Pecq, Mareil-Marly et Le Mesnil-le-Roi, voisines directes, appartiennent elles aussi à notre secteur.' },
    { q: 'Pouvez-vous venir en urgence à Saint-Germain-en-Laye un dimanche ?', a: 'Oui, tous les jours, y compris le soir et le dimanche. Un cortège devant une porte d’entrée ou une poche au-dessus d’une cour d’école sont des cas d’**urgence**. Une photo par WhatsApp ou un appel au 07 68 07 72 19, et le tarif est connu avant notre départ de Saint-Maurice.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SGL,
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
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Saint-Germain-en-Laye (78100) : 7 points à retenir',
      points: [
        '**Le pin l’hiver et au printemps, le chêne au printemps et en été** : de janvier à mai pour l’un, d’avril à juillet pour l’autre, selon l’ARS.',
        '**Environ 67 ha de pinèdes** selon l’IGN, et une ville tout entière bordée par la forêt domaniale.',
        '**89 € TTC minimum** pour un nid à portée, **149 € TTC** à la perche, un devis pour le reste ([nos tarifs](/tarifs/chenilles-processionnaires)).',
        '**Aucun insecticide** : échenillage, collier avant la descente, phéromones, nichoirs.',
        '**Techniciens couverts** de la tête aux mains, poches éliminées sans perte de poils.',
        '**Forêt et domaine** : leurs gestionnaires. **Rues et écoles publiques** : la ville. **Jardins** : leurs propriétaires.',
        '**Garantie d’un an** et attestation pour le gestionnaire, intervention 7j/7.',
      ],
    },
    barometre: 'Dates, tailles et durées citées ici proviennent toutes de sources publiques : deux ARS, deux ministères, la Ville de Paris, la préfecture des Yvelines, l’IGN et Wikipédia (liste en bas de page). Pour suivre la chenille stade après stade : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'C’est dans les Yvelines, à Versailles, que nous avons filmé notre intervention de référence : à la perche télescopique, sans nacelle, des nids ôtés d’un pin, puis de cèdres. L’espèce du pin en détail : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Échenillage, colliers, phéromones : comment nous traitons les chenilles processionnaires à Saint-Germain-en-Laye',
      intro: 'Un pin de lisière, un chêne de copropriété et un cèdre de jardin clos ne se traitent ni à la même saison ni avec le même matériel. Voici nos moyens, et ce que nous refusons de faire.',
      items: [
        { t: 'L’échenillage', x: 'Les mains suffisent pour une poche basse ; la perche télescopique prend le relais au-dessus, la nacelle (sur devis) pour les très grands sujets. On échenille le pin pendant l’hiver, idéalement au lendemain d’une nuit froide, le chêne à la charnière du printemps et de l’été. Aucun poil ne doit s’échapper pendant la destruction.' },
        { t: 'L’écopiège', x: 'Fixé autour du fût en fin d’hiver, il intercepte la colonie qui descend et la mène dans un sac de terre. Nous le réservons aux pins dont certains nids restent inaccessibles.' },
        { t: 'Les pièges à phéromones', x: 'Suspendus à proximité des arbres durant l’été, ils leurrent les papillons mâles : des femelles non fécondées, donc des pontes en moins.' },
        { t: 'Les nichoirs et les gîtes', x: 'La mésange s’attaque aux grosses chenilles, la chauve-souris chasse les papillons à la nuit tombée : leurs abris prolongent notre traitement d’une année sur l’autre.' },
        { t: 'Ce que nous écartons', x: 'Le Bacillus thuringiensis existe, mais cette pulvérisation phytosanitaire ne fait pas partie de notre offre. Nous ne laissons jamais une poche coupée traîner au sol.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de choisir notre société de lutte contre les chenilles processionnaires à Saint-Germain-en-Laye',
      items: [
        { t: 'Un tarif connu d’avance', x: 'À partir de 89 € TTC à hauteur de bras, 149 € TTC à la perche, devis gratuit sur image dans les autres cas.' },
        { t: 'L’espèce identifiée', x: 'Selon qu’il s’agit du pin ou du chêne, ni la date ni l’outil ne sont les mêmes : vous le savez avant notre venue.' },
        { t: 'Des nids détruits sur place', x: 'Pas de poils semés dans le jardin : la destruction se fait de façon sécurisée.' },
        { t: 'Des techniciens protégés', x: 'Combinaison intégrale, gants, masque, lunettes : l’équipement ne se discute pas.' },
        { t: 'Un suivi sur plusieurs saisons', x: 'Après l’échenillage, collier, phéromones et nichoirs préparent l’hiver d’après.' },
        { t: 'Une équipe joignable 7j/7', x: 'Partis de Saint-Maurice, nous rejoignons la forêt de Saint-Germain rapidement, week-end compris.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Saint-Germain-en-Laye : les bons gestes face aux chenilles',
      faire: [
        'Cadrer large : l’arbre entier, le nid **vu de loin**.',
        'Garder **enfants et chiens** loin de l’ombre de l’arbre.',
        'Décrocher le **linge** de la corde la plus proche.',
        'Rincer soigneusement la **récolte** du jardin.',
        'Mettre à plus de 60 °C les **vêtements** de jardinage.',
      ],
      eviter: [
        'Repousser la file au **râteau** ou au **souffleur**.',
        'Viser le nid au **tuyau** ou au caillou.',
        'Ramasser une poche ou un cocon, **même desséché**.',
        'Porter les **doigts aux yeux** après être passé dessous.',
        'Laisser le chien **fouiner** au pied du tronc.',
      ],
      note: 'Le calendrier de prévention, mois par mois, est détaillé dans [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Saint-Germain-en-Laye, le prix du traitement dépend d’abord de la hauteur : une poche à hauteur de visage dans un jardin du sud ne réclame pas l’outillage d’un nid niché à la cime d’un pin de lisière. L’espèce et le nombre de nids comptent aussi. Vous recevez le montant sur photo.',
    garantie: {
      titre: 'De nouveaux nids à Saint-Germain-en-Laye ? Ce que couvre notre garantie chenilles',
      paras: [
        'Une poche réapparue sur un arbre déjà échenillé ne signe pas l’échec du traitement : une femelle couvre plusieurs kilomètres pour pondre, et la forêt domaniale commence au bout de la rue. Nous remontons d’abord à l’origine de la colonie.',
        'La garantie dure **un an** : si de nouveaux nids apparaissent sur un arbre traité, nous revenons le constater et reprenons l’intervention dans les conditions du devis.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs, écoles : le traitement des chenilles processionnaires sur les terrains collectifs de Saint-Germain-en-Laye',
      intro: 'Résidences du vallon, cités du nord encerclées par les bois, écoles privées : avec chaque gestionnaire, nous fixons un calendrier annuel.',
      items: [
        { t: 'Copropriétés', x: 'Tour des arbres concernés, chiffrage individuel, échenillage des parties communes, attestation pour l’assemblée.' },
        { t: 'Bailleurs', x: 'Tournées groupées sur les pelouses des cités et des résidences, un justificatif par adresse.' },
        { t: 'Écoles privées, crèches, centres de loisirs', x: 'Nous passons l’hiver, pendant les vacances scolaires, cours et préaux d’abord.' },
        { t: 'Entreprises et bureaux', x: 'Parkings arborés et abords des zones d’activités : calendrier annuel, colliers et pièges à phéromones.' },
      ],
    },
    prevention: {
      titre: 'Après notre traitement : tenir les chenilles processionnaires à l’écart à Saint-Germain-en-Laye',
      items: [
        { t: 'L’inspection de décembre', x: 'Les poches d’hiver se repèrent du sol : comptez-les, prenez une photo, envoyez-la-nous.' },
        { t: 'Le collier de fin d’hiver', x: 'Mis en place avant la descente, il bloque les cortèges issus des poches hors de portée.' },
        { t: 'Les phéromones de l’été', x: 'Elles piègent les mâles pendant le vol et allègent les pontes de juillet et d’août.' },
        { t: 'Les nichoirs d’automne', x: 'Installés avant la saison des nids, ils accueillent les mésanges.' },
        { t: 'Des essences réfléchies', x: 'À côté d’une terrasse ou d’un bac à sable, mieux vaut un autre arbre qu’un pin : la Ville de Paris réserve désormais ses plantations de pins aux lieux peu exposés au public.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Saint-Germain-en-Laye (78100) : intervention rapide 7j/7',
      paras: [
        'Un cortège qui longe le mur d’une école, une toile au-dessus d’un toboggan, un chien qui a mâchonné une chenille : chacune de ces scènes est une **urgence**. Quand une personne ou un animal a été atteint, le 15, le 112 ou le vétérinaire passent en premier.',
        'Ensuite, l’arbre : une image par WhatsApp ou un appel au **07 68 07 72 19**. Vous connaissez la somme avant que l’**exterminateur de chenilles processionnaires** ne prenne la route, perche télescopique et combinaison dans le véhicule.',
      ],
    },
    mairieNote: 'À Saint-Germain-en-Laye, la **mairie** veille au respect de la réglementation : c’est à elle qu’on signale une poche sur un arbre de rue, de jardin public ou d’école communale. Pour la forêt domaniale ou le Domaine national, prévenez-la aussi ; l’ARS évoque par ailleurs un dispositif national de signalement.',
  },
}
export default fiche
