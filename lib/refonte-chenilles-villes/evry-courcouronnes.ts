// Chenilles processionnaires à Évry-Courcouronnes : refonte des pages chenilles par ville (22/12/2026).
// Faits sur la ville : geo.api.gouv.fr (91000 : 66 919 habitants, 13,09 km², 5 110 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/evry-courcouronnes.txt (extrait Wikipédia : commune nouvelle issue de la fusion d’Évry et de
// Courcouronnes, préfecture de l’Essonne ; A6 du nord-ouest au sud-est sur plus de trois kilomètres, RN 7 à l’est, RD 446 à
// l’ouest, échangeurs de la Francilienne ; trois gares du RER D : Évry-Val-de-Seine à l’est, qui dessert le quartier pavillonnaire
// et ancien d’Évry-Village, Évry-Courcouronnes - Centre (centre-ville, université, préfecture), Bras de Fer - Genopole - Hôpital au
// sud (quartier du Bras-de-Fer) ; gares de Grand Bourg et d’Orangis - Bois de l’Épine sur Ris-Orangis, aux limites nord, pour les
// quartiers de Grand-Bourg, des Champs-Élysées, du Parc aux Biches et du Canal, futur écoquartier des Horizons ; tramway T12
// depuis décembre 2023, trois stations, dont Bois Briard (ferme du Bois Briard, parc du lac) ; Pyramides, immeubles au plan
// pyramidal faits de modules sur poteaux et dalles ; projet de rénovation du centre-ville engagé en 2020, sur une vingtaine
// d’années, avec destruction partielle de la dalle ; cathédrale de la Résurrection Saint-Corbinien, église Saint-Pierre-et-Saint-Paul
// avenue du Château, église Notre-Dame d’Espérance au rond-point du Parc-aux-Lièvres ; université d’Évry-Val-d’Essonne et écoles
// d’ingénieurs ; académie de Versailles), dossiers voisins ris-orangis.txt (rue de l’Écorne-Bœuf, route de Mennecy et ru de
// l’Écoute-s’il-Pleut à la limite avec Évry et Courcouronnes) et corbeil-essonnes.txt (pont de la RN 104, limite avec Évry au
// nord de Corbeil ; port fluvial d’Évry en partie sur Corbeil), OpenStreetMap via infos.py (parc des Coquibus, parc Henri-Fabre,
// parc des Loges, « La pinède », parc du Rondeau), IGN BD Forêt V2 (0 ha), photos (bords de Seine, pavillon du parc de Grand-Bourg,
// cathédrale, lac de Courcouronnes, parc des Coquibus).
// Écartés : rang démographique, qualificatifs de Wikipédia sur les Pyramides (« emblématique », classement des quartiers
// prioritaires), sièges d’entreprises et nom du centre commercial, personnalités, date exacte de la fusion (absente de l’extrait),
// tous les chiffres de notre page dératisation (12,70 km², ménages, logements, propriétaires, 1 274 habitants en 1946, quatorze
// quartiers de 1969 à 2001, Parc-aux-Lièvres habité dès 1972), emplacement des parcs nommés par OpenStreetMap (non donné), essences
// des arbres de la cathédrale (non données). Aucune donnée de logement dans l’extrait Wikipédia. Communes limitrophes avec page
// chenilles : Ris-Orangis, Corbeil-Essonnes. Page département de l’Essonne absente. Aucun arrêté essonnien cité (aucune source).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91228', 'Évry-Courcouronnes')
const WIKI_EVRY = wiki('Évry-Courcouronnes', 'gares, tramway, quartiers, centre-ville, lieux de culte')

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Une cathédrale de brique couronnée d’arbres, un lac bordé de saules, des allées de parc, un vieux village tourné vers la Seine et des pavillons qui touchent Ris-Orangis : à Évry-Courcouronnes, préfecture de l’Essonne, les processionnaires du pin et du chêne trouvent des hôtes jusque dans la ville nouvelle. Nous nommons l’espèce d’après vos photos, décrochons et neutralisons les nids, puis équipons les troncs : un traitement mécanique, saison par saison.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Évry-Courcouronnes (91000) : du fleuve à la ville nouvelle',
    paras: [
      'Née de la fusion d’Évry et de Courcouronnes, la commune nouvelle compte **66 919 habitants** pour **13,09 km²**, ce qui donne **5 110 habitants au km²** (Insee). Wikipédia la présente comme la préfecture de l’Essonne, traversée du nord-ouest au sud-est par l’autoroute A6 sur plus de trois kilomètres, longée à l’est par la RN 7 et à l’ouest par la RD 446. Trois gares du RER D jalonnent son territoire, et le tramway T12 la relie à Massy depuis décembre 2023.',
      'Cette ville dense garde pourtant ses arbres : parc des bords de Seine, lac de Courcouronnes, parcs des Coquibus, des Loges, Henri-Fabre ou du Rondeau, que relève OpenStreetMap, sans compter les haies des pavillons d’Évry-Village et de Grand-Bourg. Côté résineux, la BD Forêt de l’IGN n’enregistre aucune pinède sur la commune. Un espace vert y porte pourtant le nom de « La pinède » sur OpenStreetMap, un nom qui évoque des pins. Les femelles du pin, d’après les forestiers, élisent les sujets dégagés et isolés ; l’espèce du chêne reste fidèle à son arbre.',
      'Nos équipes partent de **Saint-Maurice** (94) : vers la préfecture de l’Essonne, notre **société de lutte contre les chenilles processionnaires** fait la route tous les jours, dimanche inclus. Résineux ou feuillu ? Cette seule question règle le mois, la technique et le coût du traitement, qui débute à **89 € TTC** quand le nid s’attrape du sol ([le service chenilles](/services/chenilles-processionnaires)). Branches et haies hébergent d’autres locataires : nous enlevons aussi les [nids de frelons à Évry-Courcouronnes](/destruction-nid-frelon/evry-courcouronnes) et les [nids de guêpes](/destruction-nid-guepes/evry-courcouronnes).',
    ],
  },
  chiffres: [
    { valeur: '5 110 hab/km²', texte: 'à Évry-Courcouronnes (Insee). Quand les immeubles se serrent, chaque arbre de pelouse ou d’esplanade a des voisins proches, et un nid au-dessus d’un passage concerne vite des dizaines de personnes.', source: GEO },
    { valeur: '0 ha', texte: 'de forêt de pins pour la BD Forêt de l’IGN. Les résineux de la commune sont des arbres d’ornement, plantés dans les parcs, les résidences et les jardins : des sujets dégagés, du goût de la femelle du pin.', source: IGN_BDFORET },
    { valeur: '3 gares', texte: 'du RER D sur la commune, d’après Wikipédia : Évry-Val-de-Seine, Évry-Courcouronnes - Centre et Bras de Fer. Autour de chacune, alignements et espaces plantés à garder à l’œil au printemps.', source: WIKI_EVRY },
    { valeur: '4 à 8 mois', texte: 'de vie larvaire pour la processionnaire du pin, en cinq stades, selon le ministère de l’Agriculture : de l’éclosion en fin d’été jusqu’à la descente au sol, au printemps suivant.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Évry-Courcouronnes : Seine, lac, parcs et pavillons, cinq secteurs à suivre',
    intro: 'Wikipédia cite, au fil de ses pages, Évry-Village, le centre-ville, les Pyramides, le Parc-aux-Lièvres, le Bras-de-Fer, le Canal, Grand-Bourg, les Champs-Élysées et le Parc aux Biches. Plutôt que de les passer tous en revue, nous avons retenu cinq décors bien différents, chacun avec ses arbres, ses usages et la personne à qui revient le traitement.',
    zones: [
      {
        nom: 'Évry-Village et le parc des bords de Seine',
        texte: 'À l’est, la gare d’Évry-Val-de-Seine dessert ce que Wikipédia nomme le quartier pavillonnaire et ancien d’**Évry-Village**, avec l’**église Saint-Pierre-et-Saint-Paul**, avenue du Château. En contrebas, le **parc des bords de Seine** étale pelouses et grands arbres le long du fleuve. Les jardins des vieilles maisons relèvent de leurs occupants ; les arbres du parc, de la collectivité. Promeneur, votre rôle se limite à repérer et à prévenir.',
        photo: photoVille('evry-courcouronnes', 'bords-seine.jpg', 'Le parc des bords de Seine à Évry-Courcouronnes, pelouses et arbres au bord du fleuve', 'Le **parc des bords de Seine** : sur ces pelouses ouvertes, un arbre colonisé se repère de loin, et ses soies voyagent avec le vent du fleuve.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EvryParcBordSeine.JPG'),
      },
      {
        nom: 'Grand-Bourg et les pavillons de la limite nord',
        texte: 'Au nord, la gare de Grand Bourg, implantée sur Ris-Orangis, dessert les quartiers de **Grand-Bourg**, des Champs-Élysées et du Parc aux Biches. Le dossier de Ris-Orangis situe la limite avec Évry le long de la rue de l’Écorne-Bœuf, de la route de Mennecy et du ru de l’Écoute-s’il-Pleut. À l’entrée du parc de Grand-Bourg se dresse un pavillon de brique et de pierre. Jardins, haies, vieux arbres de parc : ici, l’inspection de décembre se fait depuis sa propre clôture.',
        photo: photoVille('evry-courcouronnes', 'pavillon-grand-bourg.jpg', 'Le pavillon de brique et de pierre à l’entrée du parc de Grand-Bourg', 'Le **pavillon d’entrée du parc de Grand-Bourg** : sous les grands arbres d’un ancien domaine, les troncs de chêne se contrôlent d’avril à juillet.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_%C3%A0_l%27entr%C3%A9e_du_parc_de_Grand_Bourg.jpg'),
      },
      {
        nom: 'Le centre-ville, la cathédrale et son clos',
        texte: 'Autour de la gare d’Évry-Courcouronnes - Centre se regroupent l’université d’Évry-Val-d’Essonne, la préfecture et la **cathédrale de la Résurrection Saint-Corbinien**, au Clos de la Cathédrale ; sa tour cylindrique porte des arbres plantés à son sommet. Wikipédia rappelle le chantier de rénovation lancé en 2020 pour une vingtaine d’années, qui prévoit d’abattre en partie la dalle. Sur l’espace public, le traitement d’un arbre relève de la commune ou de l’intercommunalité ; un étudiant ou un usager signale, sans approcher.',
        photo: photoVille('evry-courcouronnes', 'cathedrale.jpg', 'La cathédrale de brique d’Évry-Courcouronnes et les arbres plantés au sommet de sa tour cylindrique', 'La **cathédrale** et la couronne d’arbres de sa tour : en plein centre, un arbre isolé et bien exposé reste une cible possible pour un papillon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_R%C3%A9surrection_Saint_Corbinien_-_%C3%89vry-Courcouronnes_%28FR91%29_-_2026-08-15_-_1.jpg'),
      },
      {
        nom: 'Le lac de Courcouronnes et le Bois Briard',
        texte: 'Wikipédia place, non loin du centre-ville, la station de tramway **Bois Briard**, qui ouvre l’accès à la ferme du Bois Briard et au **parc du lac**. Roseaux, saules et pelouses entourent le plan d’eau. L’ARS rappelle sur quels arbres vivent ces chenilles : pins et parfois cèdres pour l’une, chênes pour l’autre. Là où l’on pique-nique, regardez donc si un résineux ou un chêne se dresse près de la nappe.',
        photo: photoVille('evry-courcouronnes', 'lac-courcouronnes.jpg', 'Lac de Courcouronnes bordé de roseaux, de saules et de pelouses sous un ciel voilé, à Évry-Courcouronnes', 'Le **lac de Courcouronnes** et ses pelouses : avant d’étendre la nappe de pique-nique, un coup d’œil aux troncs voisins et au sol.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Courcouronnes_Parc-Lac.JPG'),
      },
      {
        nom: 'Le parc des Coquibus et les espaces verts de la ville nouvelle',
        texte: 'Le **parc des Coquibus** ouvre sur une longue allée plantée, photographiée ici en décembre, arbres dépouillés. OpenStreetMap recense aussi le parc des Loges, le parc Henri-Fabre, le parc du Rondeau et un espace vert baptisé « La pinède ». Leur emplacement exact importe moins que leurs arbres : un pin en plein soleil, un chêne au bord d’un chemin. L’hiver, quand les feuillus sont nus, les boules blanches des résineux se voient le mieux.',
        photo: photoVille('evry-courcouronnes', 'coquibus.jpg', 'Une allée bordée de platanes sans feuilles à l’entrée du parc des Coquibus en décembre', 'L’**entrée du parc des Coquibus** en décembre : le mois où l’on compte les nids d’hiver, quand rien ne les masque.', 'Samulus.i.n', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_de_l%27all%C3%A9e_Alexandre_Dumas_en_D%C3%A9cembre%2C_Parc_du_Coquibus%2C_%C3%89vry-Courcouronnes.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne ? Reconnaître les chenilles processionnaires à Évry-Courcouronnes en 4 photos',
    intro: 'Les deux espèces urticantes de la région ne vivent ni sur les mêmes arbres, ni aux mêmes mois, et leur traitement change en conséquence. Observez d’abord le feuillage de l’arbre, puis l’emplacement du nid : au bout des branches, ou contre l’écorce ? Notre outil [identifier un nuisible](/identifier-nuisible) vous aide à lever les doutes.',
    items: [
      {
        nom: 'Le convoi brunâtre des chenilles du pin sur le sol',
        texte: 'Velue, brunâtre, ponctuée de rougeâtre, la chenille du pin ne dépasse pas **40 mm**, indique l’ARS Île-de-France. Ses processions s’observent au sol de février à avril, d’après l’ARS d’Auvergne-Rhône-Alpes, quand la colonie cherche une terre où se nymphoser. Sur une pelouse de résidence, laissez le convoi poursuivre : la tondeuse et le balai ne font que disperser ses poils.',
        photo: { ...PH_PROCESSION, legende: 'Un **convoi de chenilles du pin** au sol : sur une pelouse de résidence ou au bord d’une allée de parc, on le contourne sans y toucher.' },
      },
      {
        nom: 'Le dôme de soie blanche sur une pointe de pin',
        texte: 'Au début de l’hiver, la colonie s’enferme dans un dôme de soie à l’extrémité d’un rameau bien éclairé, explique l’ARS. Avant d’en arriver là, les jeunes chenilles ont éclos par colonies de 200 en moyenne, entre fin juillet et fin septembre (ministère de l’Agriculture). Pins noirs, maritimes, sylvestres, cèdres à l’occasion : l’ARS donne cette liste d’hôtes. Desséché et vide, le dôme garde ses poils plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Un **dôme de soie au bout d’un rameau** : à Évry-Courcouronnes, sur un résineux de parc ou de jardin, il se distingue depuis l’allée en hiver.' },
      },
      {
        nom: 'Une colonie velue du chêne sur sa couche de soie',
        texte: 'Jaunâtres et barrées d’une ligne sombre, ces chenilles atteignent **50 mm** (ARS) et ne mangent que des feuilles de chêne. Leurs abris, des plaques de soie serrées contre les branches charpentières, réunissent des centaines d’individus, selon Wikipédia, qui précise que les œufs pondus en juillet n’éclosent qu’au printemps suivant. À lire : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie du chêne sur sa couche de soie** : d’avril à juillet, les vieux chênes d’un parc d’Évry-Courcouronnes se regardent tronc par tronc.' },
      },
      {
        nom: 'L’escalade des chenilles du chêne le long d’un tronc',
        texte: 'Ces files parcourent l’écorce dans les deux sens et ne vont pas se cacher sous terre, signale l’ARS d’Auvergne-Rhône-Alpes. Pour la Ville de Paris, elles sont rares au sol : ce sont les nids et le vent qui exposent les passants. Wikipédia ajoute que leurs poils, d’environ 200 microns, peuvent être emportés sur plusieurs dizaines à centaines de mètres.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne à l’assaut d’un fût** : près d’une aire de jeux ou d’un banc, le vent de mai peut rabattre leurs poils sur les promeneurs.' },
      },
    ],
  },
  local: {
    titre: 'Campus, écoles, berges et chiens : vivre avec les chenilles processionnaires à Évry-Courcouronnes',
    paras: [
      'Pour l’ARS Île-de-France, le danger commence en janvier et retombe en juillet : les mois de janvier à mai concernent les pins, ceux d’avril à juillet les chênes. Le cycle du pin se boucle l’été suivant : vols de papillons de fin juin à mi-août, éclosion cinq à six semaines après la ponte (ARS d’Auvergne-Rhône-Alpes), nid d’hiver aux premiers froids. Nos interventions s’alignent sur ce calendrier : échenillage des pins l’hiver, colliers posés avant la descente, retrait des toiles du chêne au printemps et en été, leurres à phéromones pendant les vols.',
      'L’université d’Évry-Val-d’Essonne et plusieurs écoles d’ingénieurs attirent chaque jour étudiants et personnels ; les écoles, collèges et lycées de la commune dépendent de l’académie de Versailles. Questionné au Sénat, le ministère de la Santé a évoqué la cour d’école comme exemple de lieu où l’on peut exiger que les nids disparaissent, si l’impact sanitaire est manifeste. Une école publique s’adresse à la commune ; un établissement privé, à une entreprise spécialisée. Les enfants, eux, retiennent la règle d’or : les chenilles poilues ne se touchent pas.',
      'Berges de Seine, chemin de halage, abords du lac : on y promène son chien. Une langue de chien qui touche une chenille peut se nécroser, avertit l’ARS Île-de-France, qui mentionne aussi chats et chevaux. Bave, enflure, souffle court : gants, pas de frottement, vétérinaire. Conseil possible par téléphone, chaque jour dès 8 h 30 et jusqu’à minuit, auprès des antipoison vétérinaires (02 40 68 77 40, 04 78 87 10 40).',
      'Les pullulations vont et viennent. Côté pin, les forestiers de l’État notent des poussées de un à trois ans, puis cinq à huit ans de calme ; côté chêne, Wikipédia évoque quatre ou cinq années d’affilée. Et aucune technique, reconnaît le même service, ne met à l’abri d’une nouvelle vague. D’où l’intérêt d’un tour des arbres chaque hiver, même après une année tranquille.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Évry-Courcouronnes (91000) : notre méthode en 4 temps',
    etapes: [
      { t: 'Deux photos, un prix', x: 'Un plan large de l’arbre, un gros plan du nid, pris hors de son aplomb, puis envoi par WhatsApp : ces images révèlent l’espèce, la quantité de nids, leur altitude, la manière d’y accéder. Le coût est fixé avant le trajet : **89 € TTC** minimum pour un nid à portée de bras, **149 € TTC** si la perche télescopique entre en scène, devis offert dès qu’il faut une nacelle, plusieurs sujets ou une copropriété entière.' },
      { t: 'L’échenillage en tenue complète', x: 'Le technicien enfile combinaison, gants, masque et lunettes, puis coupe ou décroche chaque nid avant de le neutraliser de manière sécurisée, sans semer de soies. Calendrier : hiver pour le pin, avant que la colonie ne descende ; printemps et été pour le chêne.' },
      { t: 'Colliers et phéromones', x: 'Un nid trop haut pour la perche ? Un **écopiège** s’installe autour du tronc avant la descente et retient la procession. En été, des **pièges à phéromones** captent les papillons mâles, pour freiner les pontes de l’année suivante.' },
      { t: 'Suivi et garantie', x: 'Nous vous laissons un calendrier pour l’an prochain, des conseils de pose de **nichoirs à mésanges** et un avis sur les plantations. Le **traitement** est garanti **1 an**. Pour un syndic ou un bailleur, une attestation d’intervention est fournie à la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Évry-Courcouronnes (91000) : cinq situations vécues dans la commune',
    cas: [
      { t: 'Des nids blancs dans le résineux d’un jardin d’Évry-Village', x: 'Janvier. Deux boules de soie à hauteur de perche, une troisième tout en haut. Les deux premières sont décrochées et neutralisées ; la troisième sera interceptée par un collier posé au pied du tronc avant la fin de l’hiver. Un seul nid en hauteur revient à **149 € TTC** ; pour trois, un devis global est envoyé sur photo.' },
      { t: 'Une procession sur la pelouse d’une résidence du Parc-aux-Lièvres', x: 'Mars. La file traverse l’herbe vers un massif. Rentrez enfants et animaux, photographiez de loin, ne tondez pas. Le syndic ou le bailleur fait ensuite traiter l’arbre d’où elle vient : nids restants retirés et tronc équipé pour la saison suivante.' },
      { t: 'Une toile soyeuse sur un chêne de copropriété à Grand-Bourg', x: 'Mai, au-dessus d’un chemin d’accès. Photo à l’appui, un résident alerte le syndic ; ce dernier décide l’**élimination des nids**, et notre attestation rejoint le dossier de l’immeuble. Chêne trop grand pour la perche : nacelle, chiffrée à part.' },
      { t: 'Un chien qui bave après une promenade au bord de la Seine', x: 'Avant tout, une **urgence** vétérinaire : gants, aucun frottement, consultation immédiate. Le nid d’un arbre public se signale ensuite à la mairie ; celui de votre jardin, c’est à notre exterminateur de le retirer.' },
      { t: 'Un vieux nid oublié près d’une école privée', x: 'La colonie est partie, le nid paraît sec. Erreur à ne pas commettre : selon l’ARS Île-de-France, ses soies piquent encore des années après. Passage hors temps scolaire, tenue complète comme pour un nid peuplé, attestation pour la direction.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Évry-Courcouronnes : qui est responsable, qui paie le traitement ?',
    paras: [
      'Un texte national encadre le sujet : le **décret n° 2022-686** (25 avril 2022), qui a rangé pin et chêne processionnaires sur la liste sanitaire de l’article D. 1338-1. Concrètement, deux étages : le **préfet**, qui arrête par département les mesures à prendre (R. 1338-4), et le **maire**, qui veille sur place à leur exécution (R. 1338-8). Ces chenilles étant indigènes, l’ARS parle de réduire l’exposition humaine, nullement de les éliminer.',
      'Dans une préfecture de département, l’espace public ne manque pas : rues, places, abords de la gare, parcs. Ses arbres relèvent de la commune ou de l’intercommunalité, qui peuvent nommer des référents, rappelle l’ARS. Les arbres privés, eux, se confient à une entreprise spécialisée : jardin d’un pavillon d’Évry-Village, espaces verts d’une résidence des Pyramides ou du Canal, cour d’un établissement privé.',
      'En copropriété, le **syndic** commande le traitement des arbres communs ; chez un bailleur, c’est le gestionnaire. Le locataire signale par écrit, photo datée jointe. Exemple val-de-marnais : par son arrêté n° 2026-206, **Fresnes** charge depuis l’été 2026 (texte du 30 juin) chaque propriétaire, syndic ou bailleur de garder l’œil sur ses arbres, et de recourir à des professionnels dès qu’une colonie devient menaçante. Évry-Courcouronnes dispose-t-elle d’un texte semblable ? La mairie vous le dira.',
    ],
  },
  faq: [
    { q: 'Combien facturez-vous un nid de chenilles à Évry-Courcouronnes ?', a: 'Comptez **89 € TTC** au minimum pour un nid accessible depuis le sol ; il faut **149 € TTC** quand on doit lever la perche télescopique. Au-delà, devis offert ([grille des prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon pavillon d’Évry-Village a un vieux pin : à quel moment le vérifier ?', a: 'En décembre et en janvier. Les nids d’hiver sont tissés, la lumière est basse, les feuillus voisins sont nus : les boules blanches se voient depuis le jardin. Envoyez-nous une photo avant février, pour que l’échenillage précède la descente.' },
    { q: 'Qui s’occupe d’un nid dans le parc des bords de Seine ?', a: 'Ce parc est un espace public : le nid se signale à la mairie, avec une photo et un repère précis (allée, banc, entrée). N’essayez pas de le décrocher, et éloignez enfants et chiens de l’arbre.' },
    { q: 'Les arbres plantés au sommet de la cathédrale peuvent-ils porter des nids ?', a: 'Nous ne connaissons pas leurs essences. Selon l’ARS, la processionnaire du pin vit sur des pins et parfois des cèdres, celle du chêne sur les chênes. Si un nid y apparaissait, l’affaire relèverait du propriétaire de l’édifice, pas d’un passant.' },
    { q: 'Je suis étudiant à l’université d’Évry : que faire si je vois des chenilles sur le campus ?', a: 'Gardez vos distances, ne prenez pas la file en photo de trop près et prévenez le service de l’établissement chargé des espaces extérieurs. Si vous avez touché une chenille, lavez-vous les mains, ne vous frottez pas les yeux et changez de vêtements.' },
    { q: 'Le parc du lac et le Bois Briard sont-ils à risque au printemps ?', a: 'Comme tout espace vert planté de chênes ou de résineux. L’ARS situe la chenille du pin sur les pins et parfois les cèdres, celle du chêne sur les chênes : repérez ces arbres aux abords et ne vous installez pas sous un tronc tapissé de soie.' },
    { q: 'Une résidence des Pyramides a des chenilles sur un arbre de sa dalle : qui intervient ?', a: 'Le gestionnaire de la résidence, syndic ou bailleur, qui commande le **retrait des nids** et reçoit une attestation. Le locataire prévient par écrit, photo datée à l’appui. Si l’arbre est sur l’espace public, c’est la mairie.' },
    { q: 'J’habite près de la rue de l’Écorne-Bœuf : mon arbre dépend-il d’Évry ou de Ris-Orangis ?', a: 'La limite communale suit cette rue, la route de Mennecy et le ru de l’Écoute-s’il-Pleut. Pour un arbre public, adressez-vous à la mairie de la commune où il pousse ; pour un arbre privé, c’est à son propriétaire de commander le traitement, quelle que soit la commune.' },
    { q: 'Les arbres des quais du RER à Évry-Courcouronnes - Centre peuvent-ils être touchés ?', a: 'Un arbre isolé, bien exposé, peut l’être partout. Les emprises ferroviaires ont leur propre exploitant : on n’y entre pas. Signalez le nid au personnel de la gare ou à la mairie, sans vous approcher.' },
    { q: 'Le parc des Coquibus est-il surveillé contre les processionnaires ?', a: 'Nous ne disposons pas du programme de la commune. Ce que vous pouvez faire : signaler en mairie tout nid aperçu sur un arbre du parc, de préférence en hiver pour le pin et à partir d’avril pour le chêne, avec une photo et un emplacement.' },
    { q: 'La BD Forêt de l’IGN ne compte aucune pinède ici : les chenilles du pin sont-elles absentes ?', a: 'Non. L’inventaire de l’IGN ignore les arbres isolés, et ce sont justement eux, avec les lisières, que privilégient les femelles du pin selon le ministère de l’Agriculture. Un seul pin de jardin suffit à héberger une colonie.' },
    { q: 'Les chenilles du chêne descendent-elles au sol comme celles du pin ?', a: 'Non. D’après l’ARS d’Auvergne-Rhône-Alpes, elles ne s’enfouissent pas : elles circulent sur le tronc et se transforment dans le nid, en juin selon Wikipédia. Le risque vient des nids et des poils emportés par le vent, plus que d’une procession au sol.' },
    { q: 'Mon enfant a joué sous un pin infesté : que faire en rentrant ?', a: 'Douche, cheveux bien rincés (Santé.fr), linge à plus de 60 °C (ARS d’Auvergne-Rhône-Alpes), bande adhésive sur la peau pour ôter les poils. S’il respire mal : **15** ou **112**. Simples rougeurs : médecin, ou antipoison au **01 40 05 48 48**.' },
    { q: 'Combien de temps après le contact les symptômes apparaissent-ils ?', a: 'Santé.fr indique une réaction cutanée dans les 8 heures et une conjonctivite en 1 à 4 heures ; l’ARS d’Auvergne-Rhône-Alpes parle d’une éruption en une à douze heures, qui peut durer de 10 à 18 jours. En cas d’ingestion : salivation, vomissements, douleurs abdominales.' },
    { q: 'Pourquoi ne pas simplement brûler ou arroser le nid ?', a: 'Le feu et le jet d’eau projettent les poils, et un nid même vide reste dangereux à manipuler (Wikipédia). L’échenillage se fait en tenue de protection, nid décroché entier et neutralisé : c’est tout l’objet de notre traitement.' },
    { q: 'Le Bacillus thuringiensis fait-il partie de vos méthodes ?', a: 'Non. On le pulvérise sur les toutes jeunes larves avant qu’elles processionnent ; c’est un produit phytosanitaire, et il n’entre pas dans notre offre. Nous misons sur le décrochage, les colliers, les leurres à phéromones et les nichoirs.' },
    { q: 'À quoi servent les pièges à phéromones posés en été ?', a: 'Ils attirent les papillons mâles et les retiennent : moins d’accouplements, donc moins de pontes, puis moins de nids l’hiver suivant. L’ARS d’Auvergne-Rhône-Alpes conseille de les installer autour des arbres en août. Ils ne remplacent pas le retrait des nids existants.' },
    { q: 'Faut-il couper un pin qui revient chaque année avec des nids ?', a: 'Pas forcément : la défoliation ne tue pas l’arbre (ministère de l’Agriculture), et une femelle peut venir de quelques kilomètres. Un suivi sur plusieurs hivers, avec écopièges et nichoirs, donne de meilleurs résultats qu’un abattage précipité. Parlons-en sur photo.' },
    { q: 'Intervenez-vous dans les communes voisines d’Évry-Courcouronnes ?', a: 'Oui. [Ris-Orangis](/chenilles-processionnaires/ris-orangis) touche la commune au nord, le long de la rue de l’Écorne-Bœuf et du ru de l’Écoute-s’il-Pleut ; [Corbeil-Essonnes](/chenilles-processionnaires/corbeil-essonnes) la borde au sud, la limite passant par le pont de la RN 104. Nous intervenons dans les deux.' },
    { q: 'Venez-vous en urgence à Évry-Courcouronnes un jour férié ?', a: 'Oui : fériés, dimanches et soirées ne changent rien à notre planning. Une colonne qui barre l’allée d’une école, une colonie pendue au-dessus des jeux d’une résidence relèvent de l’**urgence**. Un cliché par WhatsApp, ou le 07 68 07 72 19 au téléphone, et le coût vous est connu avant que le véhicule parte.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_EVRY,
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
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Évry-Courcouronnes (91000) : les 7 repères à connaître',
      points: [
        '**Pin et chêne** se relaient : risque de janvier à mai sous les résineux, d’avril à juillet sous les chênes (ARS Île-de-France).',
        '**Aucune pinède** selon l’IGN : les nids du pin se forment sur des arbres d’ornement isolés.',
        '**Lieux à regarder** : bords de Seine, lac de Courcouronnes, parcs des Coquibus et de Grand-Bourg, jardins d’Évry-Village.',
        '**Tarifs** : 89 € TTC au minimum, 149 € TTC avec la perche, devis gratuit au-delà ([voir les prix](/tarifs/chenilles-processionnaires)).',
        '**Méthodes mécaniques** : échenillage, écopièges, phéromones, nichoirs à mésanges.',
        '**Arbre public** : mairie ou intercommunalité ; **arbre privé** : propriétaire, syndic ou bailleur.',
        '**Garantie d’un an**, attestation pour les gestionnaires, intervention 7j/7.',
      ],
    },
    barometre: 'Mensurations des chenilles, calendrier, persistance des soies, délais d’apparition des symptômes : ces données sont tirées de sources publiques (ARS, Santé.fr, ministère de l’Agriculture, Ville de Paris, IGN) que vous retrouvez sous la FAQ. Pour comprendre l’insecte de bout en bout : [cycle et dangers des chenilles processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'À Versailles, nous avons filmé une intervention type : sans nacelle, la perche télescopique a suffi pour décrocher des nids d’un pin, puis de plusieurs cèdres. Pour vous préparer à la saison du pin : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Échenillage, colliers, leurres : nos méthodes contre les chenilles processionnaires à Évry-Courcouronnes',
      intro: 'Le résineux d’un jardin d’Évry-Village, le chêne d’une copropriété de Grand-Bourg et l’arbre d’une cour d’école privée ne se traitent pas au même mois ni avec le même matériel : l’espèce et la hauteur commandent.',
      items: [
        { t: 'Le retrait et l’élimination des nids', x: 'Chaque nid est séparé de sa branche à la main gantée ou à la perche, puis neutralisé sans dispersion de soies. Pin : en hiver, au matin d’une nuit glaciale de préférence. Chêne : à la charnière printemps-été, calendrier qu’adopte aussi la Ville de Paris dans ses espaces ouverts. Voir aussi [le retrait manuel d’un nid du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'Les écopièges', x: 'Fixés autour du tronc à la fin de l’hiver, ils barrent la route aux chenilles du pin qui descendent et les gardent captives. Solution de choix quand une partie des nids reste hors de portée.' },
        { t: 'Les leurres à phéromones', x: 'Installés l’été, ils capturent les papillons mâles. Les femelles fécondées se font plus rares, les nids aussi.' },
        { t: 'Les nichoirs et les gîtes', x: 'Mésanges et chauves-souris travaillent pour vous : les premières consomment les chenilles âgées, les secondes chassent les papillons. Un appui durable, jamais un substitut à l’échenillage.' },
        { t: 'Ce que nous ne proposons pas', x: 'Aucune pulvérisation de Bacillus thuringiensis, produit phytosanitaire étranger à notre offre, et aucun nid laissé à terre après le décrochage.' },
      ],
    },
    pourquoi: {
      titre: 'Évry-Courcouronnes : ce que vous apporte notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Un tarif clair', x: '89 € TTC au minimum, 149 € TTC à la perche, devis gratuit sur photo pour le reste.' },
        { t: 'Un diagnostic sur image', x: 'Résineux ou feuillu, nombre de nids, accès : tout se décide avant le déplacement.' },
        { t: 'Des nids neutralisés', x: 'Décrochés entiers et détruits de façon sécurisée, sans soies laissées sur place.' },
        { t: 'Une équipe protégée', x: 'Combinaison, gants, masque et lunettes sur chaque chantier.' },
        { t: 'Une saison préparée', x: 'Colliers, phéromones, nichoirs et calendrier pour l’an prochain.' },
        { t: 'Une présence 7j/7', x: 'Au départ de Saint-Maurice, nous rejoignons Évry-Courcouronnes chaque jour, soirées et week-ends compris.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Évry-Courcouronnes : que faire face aux chenilles ?',
      faire: [
        'Prendre l’arbre en photo **de loin**, puis le nid en gros plan.',
        'Éloigner **enfants et animaux** de la zone.',
        'Rentrer le **linge** qui sèche près de l’arbre.',
        'Laver les **légumes et fruits** cueillis à proximité.',
        'Mettre à laver, au-delà de 60 °C, les **habits** portés sous l’arbre.',
      ],
      eviter: [
        'Passer la **tondeuse** ou le balai sur une procession.',
        'Asperger le nid au **jet d’eau** ou y mettre le feu.',
        'Ramasser chenilles, cocons ou nids, **même morts**.',
        'Porter les mains à son **visage** après une promenade.',
        'Laisser le chien **fouiller** au pied du tronc.',
      ],
      note: 'Nos conseils saison par saison sont réunis dans [notre article prévention et traitement des processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Évry-Courcouronnes, le coût d’une intervention dépend de l’espèce, du nombre de nids et de la hauteur à atteindre : un nid bas dans le résineux d’un jardin d’Évry-Village n’exige pas le matériel d’une colonie logée en haut d’un grand chêne de parc. Le prix du traitement vous est annoncé sur photo.',
    garantie: {
      titre: 'Garantie chenilles à Évry-Courcouronnes : un an de suivi après le traitement',
      paras: [
        'Un nid qui réapparaît ne signifie pas toujours que le travail a été mal fait : une femelle du pin peut parcourir quelques kilomètres, et la commune est entourée de parcs, de berges et de jardins. Nous commençons par chercher l’origine de la colonie.',
        'Pendant **12 mois**, si un arbre traité porte de nouveaux nids, nous revenons faire le constat puis intervenir, selon les conditions du devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, établissements : planifier le traitement des chenilles processionnaires à Évry-Courcouronnes',
      intro: 'Avec 5 110 habitants au km², Évry-Courcouronnes vit en immeubles, campus et équipements publics. Pour leurs gestionnaires, nous préparons un programme annuel.',
      items: [
        { t: 'Syndics de copropriété', x: 'Recensement des arbres touchés, chiffrage individuel, décrochage en parties communes, attestation pour l’assemblée.' },
        { t: 'Bailleurs sociaux', x: 'Passages groupés sur les résidences, compte rendu et attestation remis au gestionnaire.' },
        { t: 'Écoles privées, crèches, établissements d’enseignement', x: 'Intervention avant la saison à risque, hors des horaires d’accueil, cours et cheminements d’abord.' },
        { t: 'Entreprises et bureaux', x: 'Abords plantés, parkings, espaces d’accueil : écopièges, phéromones et calendrier annuel.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des chenilles processionnaires à Évry-Courcouronnes',
      items: [
        { t: 'Inspecter en décembre', x: 'Les nids d’hiver sont formés, les feuillus nus : c’est le moment de compter.' },
        { t: 'Poser le collier avant février', x: 'Il retient les chenilles des nids restés trop hauts.' },
        { t: 'Piéger les papillons en août', x: 'Les phéromones capturent les mâles au moment des vols.' },
        { t: 'Accueillir les mésanges', x: 'Des nichoirs posés à l’automne seront occupés au printemps.' },
        { t: 'Réfléchir aux plantations', x: 'Près d’une terrasse ou d’une aire de jeux, demandez conseil avant de choisir l’arbre.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Évry-Courcouronnes (91000) : nous venons vite, 7j/7',
      paras: [
        'Une file collée au portail d’une maternelle, une toile au-dessus d’un tourniquet, un chien qui a léché des chenilles : on est dans l’**urgence**. Un proche suffoque ou gonfle ? Priorité au **15** ou au **112** ; le **114** sert aux personnes sourdes et malentendantes.',
        'Puis vient l’arbre. Au **07 68 07 72 19** ou sur WhatsApp, notre **société de lutte contre les chenilles processionnaires** évalue le chantier et chiffre le traitement ; une fois d’accord, l’**exterminateur de chenilles processionnaires** se met en route, combinaison et perche dans le coffre.',
      ],
    },
    mairieNote: 'Place, rue, parc, cour d’école communale : à Évry-Courcouronnes, l’arbre colonisé de l’espace public se déclare à la **mairie**, garante sur place des règles sanitaires. Selon l’ARS Île-de-France, un outil de signalement national complète ce circuit.',
  },
}
export default fiche
