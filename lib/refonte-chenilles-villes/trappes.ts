// Chenilles processionnaires à Trappes : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78190 : 34 689 habitants, 13,69 km², 2 533 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/trappes.txt (extrait Wikipédia : plateau au sud de Versailles ; communes limitrophes
// Bois-d’Arcy (nord-est), Montigny-le-Bretonneux (est), Magny-les-Hameaux (sud-est), Le Mesnil-Saint-Denis et
// Saint-Lambert-des-Bois (sud), Élancourt (ouest), Plaisir (nord) ; étang de Saint-Quentin, base de loisirs et réserve au nord,
// étang partagé avec Montigny ; partie de la forêt domaniale de Port-Royal au sud, dite « bois de Trappes », où le Rhodon prend
// sa source ; ruisseau du Maldroit (Puits à Loup, porte de Pissaloup) ; colline de la Revanche, artificielle, en partie sur la
// commune ; quartiers Centre-ville - Jaurès - Gare (marché forain le dimanche matin, gare en meulière de 1849, Grenier à sel,
// cité des Dents de Scie des années 1930 pour les cheminots), Village - Cité Nouvelle (église Saint-Georges reconstruite de 1701
// à 1703, nef de 1964, ferme du Château), Jean-Macé (centre de météorologie, observatoire fondé en 1896, inscrit aux monuments
// historiques), Les Merisiers (centre commercial, marché les mercredi, vendredi et samedi), Farge-Thorez, Aérostat (ZAC sur
// d’anciens terrains vagues entre Merisiers et Plaine de Neauphle), Plaine de Neauphle, La Boissière (lotissements des années
// 1920, quartier pavillonnaire, chapelle Sainte-Thérèse rue du Bel-Air, 68 % de propriétaires) ; HBM de l’avenue Marceau ;
// logements 2023 : 16,3 % de maisons, 82,1 % d’appartements, 34,1 % des résidences principales occupées par leurs propriétaires,
// 64,9 % par des locataires ; RN 10 détournée en 1953, enfouissement partiel commencé en 2021 ; gare de Trappes, Transilien N
// et U ; dépôt ferroviaire ; nom issu de l’ancien français « trape », piège), OpenStreetMap via infos.py (Parc de la Plaine de
// Neauphle, Parc du cèdre, Parc des Bateleurs, île de loisirs de Saint-Quentin-en-Yvelines, square Léo-Lagrange), IGN BD Forêt V2
// (0 ha), arrêté préfectoral des Yvelines n° 2026-044 (exemple départemental).
// Écartés : hauteur de la colline et « point culminant » (palmarès), rang du marché des Merisiers, rang du lycée, taux de
// pauvreté et quartiers prioritaires, bombardements, nom du fondateur de l’observatoire, nom de la compagnie ferroviaire,
// enseignes et noms d’établissements privés, chiffres et usages tirés du texte de notre page dératisation (13 610 logements,
// distance, itinéraire), emplacement des parcs nommés par OpenStreetMap (non donné). Commune limitrophe avec page chenilles :
// Montigny-le-Bretonneux. Page département des Yvelines absente.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78621', 'Trappes')
const WIKI_TRAPPES = wiki('Trappes', 'quartiers, étang de Saint-Quentin, bois de Trappes, logement, toponymie')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Le nom de Trappes viendrait de l’ancien français « trape », le piège : à propos, puisque c’est un piège posé autour du tronc qui arrête les chenilles du pin quand l’hiver s’achève. Entre l’étang de Saint-Quentin au nord, le bois de Trappes au sud, les jardinets des Dents de Scie et les pelouses des résidences, deux processionnaires se succèdent de janvier à juillet. Nous reconnaissons l’espèce sur photo, décrochons les nids, les détruisons et protégeons les arbres, par un traitement mécanique.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Trappes (78190) : une ville du rail entre étang et forêt',
    paras: [
      'Posée sur un plateau au sud de Versailles, Trappes réunit **34 689 habitants** sur **13,69 km²**, soit **2 533 habitants au km²** (Insee). Wikipédia la décrit bordée par deux grands espaces verts : au nord, l’**étang de Saint-Quentin**, sa base de loisirs et une réserve protégée ; au sud, une partie de la forêt domaniale de Port-Royal, que l’on appelle ici le **bois de Trappes**. Entre les deux, une ville transformée au XXe siècle par le rail, les lotissements puis les grands ensembles.',
      'Pour une processionnaire, cela fait deux longues orées et, entre elles, des arbres plantés : haies, pelouses d’immeubles, abords de la gare. L’IGN, dans sa BD Forêt, ne relève aucune forêt de pins sur la commune : la chenille du pin vit donc sur des résineux isolés, ceux dont la silhouette se détache sur un ciel clair (ministère de l’Agriculture). Celle du chêne reste sur les chênes : bordure du bois, parcs, vieux jardins.',
      'Installée à **Saint-Maurice** (94), notre **société de lutte contre les chenilles processionnaires** dessert Trappes chaque jour de la semaine, samedi et dimanche inclus. Première question posée : quel arbre porte le nid ? De la réponse dépendent le calendrier et la technique du traitement. Le premier prix est de **89 € TTC**, pour un nid qu’on décroche depuis le sol ([le service chenilles](/services/chenilles-processionnaires)). Haies et arbres de jardin abritent aussi d’autres hôtes : nous retirons également les [nids de guêpes à Trappes](/destruction-nid-guepes/trappes) et les [nids de frelons](/destruction-nid-frelon/trappes).',
    ],
  },
  chiffres: [
    { valeur: '0 ha', texte: 'de pinède à Trappes d’après la BD Forêt de l’IGN. Chaque pin y est planté, isolé : celui que repère un papillon en été.', source: IGN_BDFORET },
    { valeur: '16,3 %', texte: 'des logements sont des maisons individuelles, d’après Wikipédia (2023), contre 82,1 % d’appartements. L’arbre touché pousse donc en général sur un terrain collectif, géré par un syndic ou un bailleur.', source: WIKI_TRAPPES },
    { valeur: '150 à 220', texte: 'œufs par paquet chez la processionnaire du pin, d’après Wikipédia. Une ponte suffit à fonder une colonie.', source: WIKI_PIN },
    { valeur: 'Avril à juillet', texte: 'c’est la saison du chêne pour l’ARS Île-de-France, qui prend le relais de celle du pin (janvier à mai). Le long du bois de Trappes, l’une enchaîne sur l’autre.', source: ARS_IDF_DEPLIANT },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Trappes : de l’étang au bois, cinq secteurs à inspecter',
    intro: 'Wikipédia découpe Trappes en quartiers bien distincts : Centre-ville, Jaurès et Gare ; Village et Cité Nouvelle ; Jean-Macé ; les Merisiers ; Farge-Thorez ; l’Aérostat ; la Plaine de Neauphle ; la Boissière ; et l’étang de Saint-Quentin avec sa base de loisirs. OpenStreetMap y ajoute le parc du Cèdre, le parc des Bateleurs ou le square Léo-Lagrange. Voici où regarder avant tout traitement.',
    zones: [
      {
        nom: 'L’étang de Saint-Quentin et l’île de loisirs',
        texte: 'Au nord, l’**étang de Saint-Quentin** se situe en grande partie à Trappes, le reste à Montigny-le-Bretonneux. Une partie du site est classée dans la réserve nationale des étangs et rigoles d’Yveline ; autour, l’île de loisirs aligne pelouses, sentiers sablés, saules et bosquets. Ici, le gestionnaire du site décide pour ses arbres. Votre rôle : repérer, photographier de loin, signaler, et tenir le chien attaché de janvier à juillet sur les chemins bordés d’arbres.',
        photo: photoVille('trappes', 'base-chemin.jpg', 'Un sentier sablé entre un talus herbu et des bosquets de saules sur l’île de loisirs de Saint-Quentin-en-Yvelines à Trappes', 'Un **sentier de l’île de loisirs**, entre talus et bosquets : au printemps, un œil sur le sol et sur les troncs avant de lâcher la laisse.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Base_r%C3%A9gionale_de_loisirs_de_Saint-Quentin-en-Yvelines_%C3%A0_Trappes_le_4_mai_2016_-_20.jpg'),
      },
      {
        nom: 'La cité des Dents de Scie et le quartier de la gare',
        texte: 'Dans le quartier Centre-ville, Jaurès et Gare, la cité des **Dents de Scie** a été bâtie dans les années 1930 pour loger les cheminots ; Wikipédia y rattache aussi la gare en pierre meulière de 1849 et le Grenier à sel. Maisons blanches en décrochés, jardinets, haies épaisses derrière les grillages : sur ces petites parcelles, un seul conifère planté contre un pignon clair se voit de loin. En hiver, levez les yeux vers l’extrémité de ses branches ; au printemps, regardez la terre des massifs.',
        photo: photoVille('trappes', 'dents-haie.jpg', 'Pignon cubique enduit de beige derrière une haie épaisse et un grillage, cité des Dents de Scie à Trappes', 'Une **haie de la cité des Dents de Scie** devant un pignon clair : le contraste que recherche la femelle du pin quand elle choisit un arbre en juillet.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dents_de_Scie_Trappes_10.jpg'),
      },
      {
        nom: 'Le Village, l’église Saint-Georges et la ferme du Château',
        texte: 'Le quartier Village et Cité Nouvelle garde le cœur historique : rues au tracé médiéval, **église Saint-Georges**, reconstruite de 1701 à 1703 puis dotée d’une nouvelle nef en 1964, et non loin la **ferme du Château**. Derrière les murs de pierre, cours et jardins clos cachent des arbres âgés : seul le propriétaire, en décembre, y verra les boules de soie.',
        photo: photoVille('trappes', 'ferme-chateau.jpg', 'Une ancienne ferme du Village à Trappes, son grand pignon de pierre, un porche charretier et un long mur de clôture', 'Une **ancienne ferme du Village**, pignon de pierre et long mur : derrière ces clôtures, les arbres des cours se contrôlent depuis l’intérieur du terrain.', 'Colette PARENT', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Trappes_chateau_226924667_3115972785345748_5933552429325433425_n.jpg'),
      },
      {
        nom: 'Jean-Macé et l’observatoire météorologique',
        texte: 'Le quartier **Jean-Macé** s’organise autour du centre départemental de météorologie : un observatoire fondé en 1896, inscrit à l’inventaire supplémentaire des monuments historiques. Sur ses abords publics ou dans les espaces verts d’un bailleur, le gestionnaire décide ; l’habitant prévient, photo datée à l’appui.',
        photo: photoVille('trappes', 'observatoire.jpg', 'Un pavillon carré à coupole du site météorologique de Trappes, orné d’une frise en damier rouge et blanc', 'Un **pavillon de l’observatoire de Trappes** : dans ce quartier de résidences, l’arbre de la pelouse commune se signale au gestionnaire.', 'gonzalle', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meteo_station_-_panoramio_(1).jpg'),
      },
      {
        nom: 'La colline de la Revanche et ses sentiers',
        texte: 'La **colline de la Revanche** est une butte artificielle dont une partie se trouve sur la commune. En mai et en juin, un chêne dont l’écorce se couvre d’une nappe soyeuse se contourne, et l’on prévient la mairie. Une fois arrachées par le vent, leurs soies peuvent parcourir plusieurs dizaines à centaines de mètres, rappelle Wikipédia.',
        photo: photoVille('trappes', 'vue-revanche.jpg', 'Un sentier de terre entre des arbustes d’automne sur la colline de la Revanche, la plaine de Trappes au loin', 'Un **sentier de la colline de la Revanche** : en promenade, un arbre au tronc tapissé de soie se contourne largement.', 'Colette PARENT', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Revanche_240731859_3135997993343227_1111357549638551526_n.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Trappes : quatre images pour les identifier',
    intro: 'En Île-de-France, deux processionnaires urticantes se partagent les arbres, et leur traitement diffère. Regardez d’abord le feuillage : aiguilles, on pense au pin ; feuilles lobées, au chêne. La forme du nid, la couleur des chenilles et le mois complètent l’enquête. Un doute avec un autre insecte ? Notre page [identifier un nuisible](/identifier-nuisible) aide à trancher.',
    items: [
      {
        nom: 'Des chenilles du pin en marche vers un sol tiède',
        texte: 'Brunâtre, piquée de taches rougeâtres, couverte de poils : l’ARS Île-de-France lui donne **40 mm** au maximum. Au bout de son cinquième stade, la colonie descend en file indienne chercher un sol meuble et chaud, où elle s’enterre de quelques centimètres seulement (ministère de l’Agriculture). Croisée sur un trottoir ou une pelouse, elle poursuit sa route sans vous : pas de pied, pas de balai, pas de souffleur.',
        photo: { ...PH_PROCESSION, legende: 'Une **file de chenilles du pin** en marche : à Trappes, elle peut traverser un jardinet des Dents de Scie ou une allée de résidence à la fin de l’hiver.' },
      },
      {
        nom: 'Une sphère soyeuse au bout d’un rameau exposé',
        texte: 'Quand arrivent les premiers froids, en novembre, les chenilles tissent un abri blanc à l’extrémité d’une branche ensoleillée (ARS). Le ministère de l’Agriculture parle d’un « véritable radiateur solaire », tourné vers la lumière. Pins noirs, sylvestres, maritimes et parfois cèdres peuvent en porter. Une sphère vide n’est pas inerte : ses poils restent irritants plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Une **sphère de soie au bout d’un rameau** : sur un résineux de Trappes, elle se repère depuis le trottoir en décembre, quand la lumière est basse.' },
      },
      {
        nom: 'Des chenilles du chêne amassées sur leur coussin de soie',
        texte: 'Jaunâtre, rayée d’un trait foncé, l’espèce du chêne grandit jusqu’à **50 mm** selon l’ARS et ne se nourrit que de chêne. Wikipédia décrit des plaques denses collées aux grosses branches, peuplées de centaines d’individus, où la nymphose a lieu en juin. Détails : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur coussin de soie** : d’avril à juillet, un chêne de lisière au bord du bois de Trappes mérite un regard sur l’écorce.' },
      },
      {
        nom: 'Une colonne jaunâtre qui remonte un fût de chêne',
        texte: 'Sur le chêne, les files grimpent puis redescendent le fût, sans jamais s’enfouir, note l’ARS d’Auvergne-Rhône-Alpes. La Ville de Paris les voit apparaître de mai à mi-juillet, rarement à terre : ce sont les nids et l’air chargé de soies qui posent problème. Ces soies mesurent environ 200 microns d’après Wikipédia et forment des touffes que le vent emporte.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne en colonne** le long de l’écorce : sur un sentier de la Revanche ou près de l’étang, le vent porte leurs poils loin de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Bois de Trappes, écoles, chiens et chevaux : vivre avec les chenilles processionnaires à Trappes',
    paras: [
      'Les premiers froids de **novembre** voient les colonies du pin achever leur abri. L’ARS Île-de-France fixe ensuite deux fenêtres de vigilance : **janvier-mai** côté pins, **avril-juillet** côté chênes ; c’est entre février et avril que les files du pin touchent terre, précise l’ARS d’Auvergne-Rhône-Alpes. De **fin juin à mi-août**, les papillons du pin cherchent où pondre. Nous calquons nos passages sur ce cycle : boules de soie décrochées l’hiver, colliers installés avant les descentes, toiles du chêne enlevées entre printemps et été, phéromones pendant les vols.',
      'Au sud, le bois de Trappes fait partie de la forêt domaniale de Port-Royal, et Wikipédia y place la source du Rhodon, affluent de l’Yvette. En forêt, la préfecture des Yvelines demande de rester sur les chemins balisés et de ne toucher ni chenille ni nid, même morts. Sur une parcelle privée en bordure de bois, c’est au propriétaire d’agir.',
      'Wikipédia mentionne écoles, crèches, maison de la Petite Enfance et centres de loisirs dans plusieurs quartiers de Trappes. Interrogé par un sénateur, le ministère de la Santé a répondu que la destruction des nids pouvait être exigée là où l’impact sanitaire est manifeste, et il cite en exemple la **cour d’école**. École publique : la commune agit. Structure privée : sa direction mandate une entreprise spécialisée. Aux enfants, une consigne : une chenille poilue ne se ramasse pas.',
      'Côté animaux, l’ARS Île-de-France vise chiens, chats et chevaux : une langue touchée peut se nécroser. Bave en quantité, enflure, souffle gêné, œil ou langue abîmés : la préfecture des Yvelines en fait ses signaux d’alarme. On tient la bête avec des gants, sans frotter, et on file chez le vétérinaire ; à défaut, les numéros antipoison vétérinaires (**04 78 87 10 40**, **02 40 68 77 40**) décrochent chaque soir jusqu’à minuit, dès 8 h 30. Dans le sud des Yvelines, un pic de processionnaires du chêne a d’ailleurs fait fermer, fin mai 2026, un secteur de la forêt de Rambouillet.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Trappes (78190) : quatre temps, de la photo au suivi',
    etapes: [
      { t: 'La photo envoyée de loin', x: 'Restez à distance de l’arbre, cadrez-le en entier, puis zoomez sur le nid : deux images envoyées par WhatsApp nous renseignent sur l’espèce, le compte des nids, leur altitude et le chemin d’accès. Le tarif tombe avant tout trajet : à partir de **89 € TTC** quand le nid s’atteint depuis le sol, **149 € TTC** quand il faut lever la perche télescopique, un devis gratuit dès qu’entrent en jeu une nacelle, une rangée de sujets ou un ensemble résidentiel.' },
      { t: 'Le décrochage protégé', x: 'Ainsi équipé (combinaison, gants, masque, lunettes), le technicien coupe ou détache chaque nid et le neutralise sur place, sans laisser les soies se disperser. Le pin s’échenille plutôt en hiver, pendant que la colonie reste à l’abri ; le chêne, entre printemps et été.' },
      { t: 'Le piège au tronc et les phéromones', x: 'Quand un nid reste hors d’atteinte, un **écopiège** ceinture le tronc avant la descente : la procession y reste captive au lieu de gagner le sol. L’été venu, des **pièges à phéromones** capturent les papillons mâles et réduisent les pontes.' },
      { t: 'Le calendrier et la garantie', x: 'En fin de visite, nous laissons un planning pour l’an prochain, des pistes pour installer des **nichoirs à mésanges** et un avis sur le choix des essences près d’un coin repas. Garantie du **traitement** : **1 an**. Syndic ou bailleur reçoivent, s’ils le souhaitent, une attestation d’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Trappes (78190) : cinq scènes de terrain',
    cas: [
      { t: 'Un conifère couvert de boules blanches à la Boissière', x: 'Janvier, dans un jardin de ce quartier pavillonnaire. Trois nids : deux à portée de perche, un dans la cime. Les deux premiers sont décrochés et détruits ; le dernier sera intercepté par un écopiège posé au pied du tronc avant la descente. Un nid en hauteur seul coûte **149 € TTC** ; pour trois, le devis global est donné sur photo.' },
      { t: 'Une procession qui longe un jardinet des Dents de Scie', x: 'Mars. La procession longe la bordure et cherche une terre meuble. Enfants et chien à l’intérieur, photo prise de la fenêtre, aucun coup de balai. Si l’arbre d’origine est chez vous, notre traitement porte sur lui : nids restants retirés, tronc équipé pour la saison suivante. S’il pousse sur l’espace public, prévenez la mairie.' },
      { t: 'Une nappe soyeuse sur un chêne de résidence à la Plaine de Neauphle', x: 'Juin, au-dessus d’une aire de jeux. Le locataire alerte le bailleur, photo datée jointe ; celui-ci commande l’**élimination des nids** et reçoit ensuite notre attestation. Un chêne trop haut pour la perche impose la nacelle, chiffrée séparément.' },
      { t: 'Un chien revenu des bords de l’étang avec la langue gonflée', x: 'Le vétérinaire d’abord, car c’est une **urgence** : gants pour tenir l’animal, pas de frottement, consultation sans délai. Ensuite, l’arbre : le gestionnaire pour l’île de loisirs, notre exterminateur pour votre jardin.' },
      { t: 'Un vieux nid oublié dans un arbre de cour au Village', x: 'Le nid est sec, la colonie partie depuis longtemps. L’ARS Île-de-France prévient pourtant que les poils gardent leur pouvoir irritant plusieurs années, nids vides compris. Il est décroché avec les mêmes précautions qu’un nid occupé : combinaison, gants, perche.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Trappes : préfet, mairie, bailleur ou propriétaire, qui doit agir ?',
    paras: [
      'Pour le droit, tout bascule au printemps 2022 : signé le 25 avril, le **décret n° 2022-686** inscrit nos deux chenilles parmi les organismes que l’article D. 1338-1 juge dangereux pour l’homme. L’État agit par la voix du **préfet**, qui arrête les mesures dans chaque département concerné (R. 1338-4) ; la commune, par celle du **maire**, garant de leur respect localement (R. 1338-8). But affiché par l’ARS : protéger les Trappistes, pas supprimer une espèce indigène.',
      'Ici, voirie, écoles publiques et jardins municipaux dépendent de la commune ; l’île de loisirs, de son gestionnaire ; le bois de Trappes, forêt domaniale, de l’État. Un arbre privé se confie, selon l’ARS, à une entreprise spécialisée. D’après Wikipédia, **34,1 %** des résidences principales sont occupées par leurs propriétaires et **64,9 %** par des locataires : pour un arbre de résidence, la décision revient en général à un bailleur ou à un syndic.',
      'À la Boissière, où Wikipédia recense 68 % de propriétaires, le pavillon et son arbre sont en général l’affaire de leur occupant, qui commande et paie le **traitement**. En résidence, syndic ou bailleur tranchent pour les espaces communs ; le locataire, lui, alerte par écrit. Un arrêté municipal sur les chenilles existe-t-il à Trappes ? Nous l’ignorons : la mairie saura vous répondre.',
    ],
  },
  faq: [
    { q: 'À Trappes, quel prix pour décrocher un nid de chenilles ?', a: 'Le décrochage d’un nid à hauteur d’homme démarre à **89 € TTC** ; celui d’un nid perché, à la perche télescopique, revient à **149 € TTC**. Nacelle, plusieurs arbres, résidence : devis offert sur photos ([nos prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon pavillon de la Boissière a un grand conifère : faut-il le surveiller ?', a: 'Oui. Un résineux seul et bien éclairé correspond à ce que recherche la femelle du pin en été, selon le ministère de l’Agriculture. Inspectez-le en décembre : les abris d’hiver sont alors tissés et se voient de loin. Décroché tôt, un nid part avec toute sa colonie, avant la moindre descente.' },
    { q: 'Les jardinets de la cité des Dents de Scie sont-ils concernés ?', a: 'Comme tout jardin planté d’un pin ou d’un chêne. Sur ces petites parcelles, la chenille du pin cherche au printemps une terre meuble pour s’enterrer : massif, potager, bande de gravier. Si une file traverse votre jardinet, éloignez enfants et animaux et envoyez-nous une photo.' },
    { q: 'Qui prévenir pour un nid sur les rives de l’étang de Saint-Quentin ?', a: 'L’étang et l’île de loisirs ont leur propre gestionnaire : prévenez-le, ainsi que la mairie, avec une photo et un emplacement précis. Une partie du site est classée en réserve : on n’y intervient pas soi-même. Restez sur les sentiers et gardez votre distance.' },
    { q: 'Je me promène dans le bois de Trappes avec mon chien : quelles précautions ?', a: 'De janvier à juillet, laisse courte et chemins balisés. Empêchez-le de fouiller le pied des troncs ou de suivre une file. Une fois rentré, inspectez sa gueule : bave, langue qui enfle, souffle court, et c’est une **urgence**, gants aux mains, direction le vétérinaire.' },
    { q: 'Le parc du Cèdre porte-t-il bien son nom pour les chenilles ?', a: 'Le nom, relevé sur OpenStreetMap, évoque un cèdre. Or l’ARS range les cèdres parmi les hôtes possibles de la chenille du pin, que le ministère de l’Agriculture classe en dernier choix de ponte. Une boule blanche au bout d’une branche ? Signalez-la à la mairie.' },
    { q: 'Mon logement donne sur la colline de la Revanche : y a-t-il un risque ?', a: 'Tout dépend des arbres présents sur la colline et autour de chez vous. Portés par l’air, les poils du chêne franchissent, selon Wikipédia, plusieurs dizaines à centaines de mètres. Nid sur un arbre public : la mairie. Sur un arbre de résidence : syndic ou bailleur, qui commande le traitement.' },
    { q: 'Un chêne de notre résidence des Merisiers porte des plaques de soie : qui paie ?', a: 'Celui à qui appartiennent les espaces verts : le syndic pour une copropriété, le bailleur pour un logement social. Locataire, adressez au gestionnaire un courrier avec photo datée. De notre côté, chaque arbre touché est chiffré, le **retrait des nids** effectué et une attestation remise.' },
    { q: 'Les arbres près de la gare et du dépôt ferroviaire peuvent-ils porter des nids ?', a: 'Un arbre isolé et bien exposé le peut, quel que soit le lieu. Le long des voies, les terrains appartiennent à l’exploitant ferroviaire : on ne s’y aventure pas. Pour le traitement d’un arbre de votre propriété riveraine, une photo prise de chez vous suffit.' },
    { q: 'Le dimanche matin, au marché du centre-ville, faut-il s’inquiéter ?', a: 'Pas plus qu’ailleurs : un marché forain n’attire pas les chenilles. Un nid sur un arbre de la place se signale à la mairie, qui en décide le traitement.' },
    { q: 'Trappes n’a aucune pinède selon l’IGN : comment est-ce possible ?', a: 'L’inventaire forestier de l’IGN ne retient que des boisements, jamais un arbre seul. À Trappes, les résineux sont plantés à l’unité, dans des cours et des espaces verts de résidence. C’est sur ces sujets isolés, comme sur les lisières, que se concentrent les chenilles du pin, observe le ministère de l’Agriculture.' },
    { q: 'Rester près d’un arbre colonisé sans le toucher expose-t-il ?', a: 'Oui : portées par le vent, les soies agissent même sans contact, explique Santé.fr. Comptez jusqu’à 8 heures pour une réaction de la peau, de 1 à 4 heures pour une conjonctivite.' },
    { q: 'J’ai traversé un jardin sous un pin infesté : que faire de mes habits ?', a: 'On se change, puis lavage immédiat à plus de 60 °C, recommande l’ARS d’Auvergne-Rhône-Alpes ; ensuite douche, cheveux soigneusement rincés (Santé.fr). Pour décoller les poils restés sur la peau, appliquez puis arrachez un morceau de ruban adhésif.' },
    { q: 'L’écopiège autour du tronc remplace-t-il le décrochage des nids ?', a: 'Non, les deux se complètent. Le collier stoppe la colonie du pin quand elle quitte l’arbre, mais un nid resté dans les branches garde ses soies. Sur un sujet accessible, on décroche l’hiver et l’on pose le collier avant les processions.' },
    { q: 'Pulvérisez-vous un produit sur les jeunes chenilles ?', a: 'Non. Contre les chenilles toutes jeunes, il existe bien une pulvérisation de Bacillus thuringiensis, mais ce produit phytosanitaire reste en dehors de notre offre. Notre traitement se fait à la main et à la perche : décrochage, colliers, phéromones, nichoirs.' },
    { q: 'Des nichoirs à mésanges dans un jardin de Trappes, ça sert ?', a: 'En renfort, oui. Selon la Ville de Paris, une seule mésange avale jusqu’à **500 chenilles par jour** ; quant aux chauves-souris, chasseuses de papillons de nuit, Wikipédia compte leurs gîtes parmi les moyens de lutte. Ils complètent le traitement, sans dispenser de retirer les nids.' },
    { q: 'Dégarni par les chenilles, mon pin est-il perdu ?', a: 'Rassurez-vous : le ministère de l’Agriculture précise qu’un pin survit même à une défoliation complète. L’enjeu est la santé de la famille : le traitement consiste à décrocher les nids chaque hiver, pas à abattre.' },
    { q: 'Quels numéros appeler après un contact avec les poils ?', a: 'Souffle court, visage qui gonfle, malaise : **15** ou **112**, et **114** pour les personnes sourdes et malentendantes. Boutons qui démangent ou œil rouge : votre médecin, ou le centre antipoison au **01 40 05 48 48**.' },
    { q: 'Intervenez-vous dans les communes voisines de Trappes ?', a: 'Oui. Parmi les communes limitrophes, [Montigny-le-Bretonneux](/chenilles-processionnaires/montigny-le-bretonneux), à l’est, partage avec Trappes l’étang de Saint-Quentin ; Élancourt à l’ouest, Plaisir au nord, Bois-d’Arcy au nord-est, Magny-les-Hameaux au sud-est, Le Mesnil-Saint-Denis et Saint-Lambert-des-Bois au sud complètent le voisinage. Non loin, voyez aussi notre page [Versailles](/chenilles-processionnaires/versailles), où a été filmé notre chantier.' },
    { q: 'Pouvez-vous venir en urgence à Trappes un dimanche soir ?', a: 'Oui. Nos équipes tournent sept jours sur sept, en soirée comme le week-end. Des chenilles massées devant le portail d’une crèche, une colonie suspendue au-dessus des jeux d’enfants : voilà une **urgence**. Un message WhatsApp ou un appel au 07 68 07 72 19, et vous connaissez le tarif avant que nous prenions la route.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_TRAPPES,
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
      titre: 'Chenilles processionnaires à Trappes (78190) : ce qu’il faut retenir en 7 points',
      points: [
        '**Deux espèces, deux calendriers** : l’ARS Île-de-France place le risque des pins entre janvier et mai, celui des chênes entre avril et juillet.',
        '**Aucune pinède** dans les relevés de l’IGN : la chenille du pin colonise des résineux plantés un à un, cèdres compris.',
        '**Deux orées à surveiller** : l’étang de Saint-Quentin au nord, le bois de Trappes au sud.',
        '**Tarifs annoncés sur photo** : 89 € TTC minimum, 149 € TTC avec la perche, devis gratuit pour le reste ([les tarifs](/tarifs/chenilles-processionnaires)).',
        '**Traitement mécanique** : nids décrochés et détruits, écopièges, pièges à phéromones, nichoirs.',
        '**Arbres publics** : commune, gestionnaire de l’île de loisirs ou État ; **arbres privés** : propriétaire, syndic ou bailleur.',
        '**Garantie 1 an**, attestation pour le gestionnaire, intervention rapide 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Mesures, mois à risque, persistance des poils, numéros à composer : rien ici n’est avancé sans source publique (ARS, ministère de l’Agriculture, Ville de Paris, IGN), listée en fin de page. Pour suivre l’insecte depuis la ponte, lisez notre article sur [le cycle et les dangers des processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Le chantier que nous avons filmé se situe à Versailles, au nord de Trappes : la vidéo suit le décrochage, à la perche télescopique et sans nacelle, de nids installés dans un pin puis dans des cèdres. Pour tout savoir de l’espèce des résineux : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Nids, colliers, phéromones : comment nous traitons les chenilles processionnaires à Trappes',
      intro: 'Le conifère d’un pavillon de la Boissière, le chêne d’une résidence de la Plaine de Neauphle et l’arbre d’une cour du Village n’appellent pas la même réponse : l’espèce, le mois et la hauteur des nids décident de la méthode.',
      items: [
        { t: 'Le retrait et l’élimination des nids', x: 'Gants épais ou perche levée, le technicien sépare les nids des rameaux et les neutralise sans que les soies s’échappent. Côté pin, l’échenillage a lieu en plein hiver, idéalement après une nuit froide ; côté chêne, quand le printemps bascule vers l’été ([décrocher une toile du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'L’écopiège au tronc', x: 'Un anneau fixé autour du fût barre la route aux chenilles qui descendent et les retient captives. Il s’installe quand l’hiver touche à sa fin, sur les pins dont certains nids restent trop hauts.' },
        { t: 'Les pièges à phéromones', x: 'Suspendus l’été près des arbres atteints, ils leurrent et piègent les papillons mâles : les femelles fécondées se raréfient, et les nids de l’hiver suivant aussi.' },
        { t: 'Les nichoirs et les gîtes', x: 'Les mésanges s’attaquent aux chenilles âgées, les chauves-souris aux papillons : précieux appoints, ils accompagnent l’échenillage sans le remplacer.' },
        { t: 'Ce que nous écartons', x: 'Aucune pulvérisation de Bacillus thuringiensis chez nous : ce produit phytosanitaire reste hors de notre offre. Aucun nid décroché ne finit non plus abandonné dans l’herbe.' },
      ],
    },
    pourquoi: {
      titre: 'Trappes : pourquoi confier vos arbres à notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le tarif connu d’avance', x: '89 € TTC au minimum pour un nid bas, 149 € TTC à la perche ; ailleurs, un devis offert sur simple photo.' },
        { t: 'La bonne espèce, du premier coup', x: 'Pin ou chêne : la photo suffit, et la saison d’intervention en découle.' },
        { t: 'Des nids détruits sur place', x: 'Aucun nid jeté ni secoué : les poils ne se dispersent pas dans votre jardin.' },
        { t: 'Des techniciens protégés', x: 'Masque, lunettes, gants et combinaison, sans exception.' },
        { t: 'Une prévention qui vise l’an prochain', x: 'Écopièges, phéromones, nichoirs et calendrier personnalisé.' },
        { t: 'Une équipe disponible', x: 'Depuis Saint-Maurice, nous venons à Trappes tous les jours, week-end compris.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Trappes : les bons gestes face aux chenilles',
      faire: [
        'Photographier l’arbre et le nid **à bonne distance**.',
        'Tenir **enfants, chiens et chats** loin du tronc.',
        'Étendre le **linge** à l’intérieur tant que l’arbre est touché.',
        'Laver **fruits et légumes** du potager voisin.',
        'Laver à plus de 60 °C tout **vêtement** porté près de l’arbre.',
      ],
      eviter: [
        '**Balayer, tondre ou souffler** une procession.',
        'Abattre un nid à coups de **bâton** ou au jet d’eau.',
        'Toucher une chenille ou un nid, **même morts**.',
        'Porter les mains aux **yeux** après un passage sous l’arbre.',
        'Laisser le chien **renifler** la base du tronc.',
      ],
      note: 'Pour agir à chaque saison, suivez [notre guide de prévention et de traitement](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Trois choses fixent le prix d’un traitement à Trappes : l’espèce en cause, le compte des nids et la hauteur où ils pendent. Décrocher un nid bas sur le résineux d’un jardinet n’a rien de commun avec la cime d’un grand arbre de résidence. Le prix vous parvient sur photo, avant tout déplacement.',
    garantie: {
      titre: 'Nids revenus à Trappes ? Ce que prévoit notre garantie chenilles',
      paras: [
        'Voir réapparaître un nid sur un arbre déjà traité ne veut pas dire que le travail a échoué. La femelle du pin franchit au besoin quelques kilomètres pour pondre, et Trappes est encadrée par un étang et un bois. Notre premier réflexe : comprendre d’où arrive la colonie.',
        'Durant **douze mois**, tout nid réapparu sur un arbre traité nous fait revenir : constat d’abord, intervention ensuite, dans les conditions du devis.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, écoles : organiser le traitement des chenilles processionnaires à Trappes',
      intro: 'À Trappes, 82,1 % des logements sont des appartements (Wikipédia, 2023). Pour les gestionnaires de leurs espaces verts, nous établissons un programme sur l’année.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Inventaire des arbres touchés par résidence, interventions groupées, compte rendu et attestation.' },
        { t: 'Syndics de copropriété', x: 'Chiffrage individuel des arbres, décrochage en parties communes, attestation pour l’assemblée générale.' },
        { t: 'Écoles privées, crèches, centres de loisirs', x: 'Intervention en amont de la saison à risque, en dehors des heures d’ouverture, en commençant par les cours.' },
        { t: 'Entreprises et zones d’activités', x: 'Abords de bureaux, parkings plantés : écopièges, phéromones et calendrier annuel.' },
      ],
    },
    prevention: {
      titre: 'Une fois les nids retirés : empêcher les chenilles processionnaires de revenir à Trappes',
      items: [
        { t: 'Le tour du jardin en décembre', x: 'Les nids d’hiver sont formés et les feuillus dégarnis : le bon moment pour compter et photographier.' },
        { t: 'L’écopiège avant février', x: 'Il intercepte les processions des nids restés trop haut.' },
        { t: 'Les phéromones en été', x: 'Pendant les vols, ils capturent les mâles et réduisent les pontes.' },
        { t: 'Les nichoirs à l’automne', x: 'Fixés avant le printemps, ils offrent un logis aux mésanges, qui se nourrissent des chenilles les plus âgées.' },
        { t: 'Un avis avant de planter', x: 'Un projet d’arbre près d’une terrasse ou d’une aire de jeux ? Discutons de l’essence avant la plantation.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Trappes (78190) : intervention rapide, 7j/7',
      paras: [
        'Chenilles en file le long du grillage d’une école, colonie pendue au-dessus d’un toboggan, chat qui a mâchonné une chenille : on parle d’**urgences**. Un adulte ou un enfant respire mal, ou fait une forte réaction allergique ? Le **15** ou le **112** d’abord. Un animal touché ? Son vétérinaire.',
        'Pour l’arbre lui-même, joignez-nous au **07 68 07 72 19** ou par photo WhatsApp. Votre interlocuteur, à la **société de lutte contre les chenilles processionnaires**, chiffre le traitement ; l’**exterminateur de chenilles processionnaires** charge ensuite perche et combinaison et quitte Saint-Maurice.',
      ],
    },
    mairieNote: 'Rue, cour d’une école communale, square ou jardin public : à Trappes, ces arbres dépendent de la commune, et c’est la **mairie**, garante des règles sanitaires sur son territoire, qu’il faut alerter en cas de nid. L’étang et l’île de loisirs ont leur propre gestionnaire, à prévenir aussi. L’ARS Île-de-France mentionne enfin l’existence d’un dispositif de signalement à l’échelle nationale.',
  },
}
export default fiche
