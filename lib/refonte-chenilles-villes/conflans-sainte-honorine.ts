// Chenilles processionnaires à Conflans-Sainte-Honorine : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78700 : 36 958 habitants, 9,88 km², 3 742 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/conflans-sainte-honorine.txt (extrait Wikipédia : nord des Yvelines, limite du Val-d’Oise
// et de l’agglomération de Cergy-Pontoise ; confluence de l’Oise et de la Seine à l’extrémité sud-ouest, au lieu-dit le Pointil ; eaux de la Seine plus chaudes, Oise plus boueuse, qui ne se mélangent pas au confluent ; plateau calcaire dominant
// les deux cours d’eau d’une trentaine de mètres, partie basse soumise à des inondations périodiques peu désastreuses ; espace
// urbain sur près des deux tiers, espace rural à peine présent au sud, zones d’activités au nord ; ville développée sur la rive
// droite, urbanisation aussi sur la rive gauche ; hameau de la Fin d’Oise, quartier de Chennevières, place Fouillère ; 52,3 % de
// maisons et 45,9 % d’appartements (2022), logements sociaux 21,21 % (2019) ; gares de Conflans-Sainte-Honorine (ligne J) et de
// Conflans-Fin-d’Oise (RER A, lignes L et J), passerelle entre gare haute et gare basse ; avenue Verte Paris-Londres ; tour
// Montjoie sur la butte (château roman), prieuré bâti sur une hauteur à l’est du castrum ; carrières de calcaire (« banc royal ») et champignonnière fermée ; essor de la
// batellerie à partir de 1855 ; rue de l’Ambassadeur, limite avec Éragny et le Val-d’Oise), OpenStreetMap via infos.py (parc du
// Prieuré, parc du Cèdre, squares de Ramsgate et Maurice-Chaval), IGN BD Forêt V2 (0 ha), arrêté préfectoral des Yvelines
// n° 2026-044 (exemple départemental), photos (confluent vu de Fin-d’Oise, quais et péniches, parc municipal du Prieuré, jardin
// au pied des remparts, façade de meulière et brique).
// Écartés : « principale ville française de la batellerie » (superlatif), musée, orangerie et colombier du parc (non sourcés), personnes nommées (seigneurs, moines, cantatrice),
// faits militaires, port en projet, distances et placements tirés du texte de notre page dératisation (jardins en coteau,
// quartiers du plateau), emplacement du parc du Cèdre (non donné). Communes limitrophes : seule Éragny (Val-d’Oise) est confirmée
// par le dossier, sans page chenilles ; les autres pages citées ne sont pas présentées comme voisines. Page département des
// Yvelines absente : aucun lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78172', 'Conflans-Sainte-Honorine')
const WIKI_CONFLANS = wiki('Conflans-Sainte-Honorine', 'confluent, plateau calcaire, occupation du sol, logement, gares, batellerie')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Deux rivières qui se rejoignent au Pointil, des péniches amarrées sous un vieux bourg perché, le parc du Prieuré et ses grands arbres, puis des rues de maisons avec jardin : à Conflans-Sainte-Honorine, berges et coteaux dessinent des lisières que la processionnaire adore. Votre photo suffit à identifier l’espèce ; le traitement suit : nids décrochés puis détruits, troncs ceinturés, rien de pulvérisé.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Conflans-Sainte-Honorine (78700) : la ville du confluent',
    paras: [
      'Conflans-Sainte-Honorine compte **36 958 habitants** pour **9,88 km²**, soit **3 742 habitants au km²** (Insee). Au nord des Yvelines, contre le Val-d’Oise et l’agglomération de Cergy-Pontoise, elle doit son nom à la rencontre de l’**Oise** et de la **Seine**, à l’extrémité sud-ouest de son territoire, au lieu-dit le Pointil. Wikipédia décrit un **plateau calcaire** qui domine les deux cours d’eau d’une trentaine de mètres ; la ville a grandi sur la rive droite et déborde aussi sur la rive gauche.',
      'Berges, coteau, rebord du plateau : la ville multiplie les rangées d’arbres dégagées. Selon le ministère de l’Agriculture, la femelle de la processionnaire du pin pond de préférence sur un arbre qui ressort contre un fond lumineux ; ses colonies s’accumulent donc aux orées et sur les arbres esseulés. L’IGN, de son côté, ne relève aucun boisement de pins sur la commune : à Conflans, un pin pousse dans un jardin, un parc ou une résidence, et s’inspecte isolément.',
      'Partie de **Saint-Maurice** (94), l’équipe de notre **société de lutte contre les chenilles processionnaires** vient à Conflans chaque jour de la semaine. Conifère ou chêne ? De cette réponse découlent le calendrier, la technique et le tarif du traitement, qui débute à **89 € TTC** pour un nid accessible ([présentation du service](/services/chenilles-processionnaires)). Sur les arbres et les haies conflanais, nos techniciens enlèvent aussi des [nids de frelons](/destruction-nid-frelon/conflans-sainte-honorine) et des [nids de guêpes](/destruction-nid-guepes/conflans-sainte-honorine).',
    ],
  },
  chiffres: [
    { valeur: '52,3 %', texte: 'des logements conflanais sont des maisons individuelles (Wikipédia, 2022). Plus d’un foyer sur deux dispose donc d’un jardin, et des arbres qu’il lui revient d’inspecter.', source: WIKI_CONFLANS },
    { valeur: '0 ha', texte: 'de pinède à Conflans-Sainte-Honorine selon l’inventaire de l’IGN : les colonies de l’espèce du pin s’y installent sur des arbres plantés, seuls ou par petits bouquets.', source: IGN_BDFORET },
    { valeur: '30 m', texte: 'environ : c’est la hauteur dont le plateau calcaire domine la Seine et l’Oise, selon Wikipédia. Les arbres plantés en bordure de ce relief se découpent sur le ciel, profil recherché par les papillons.', source: WIKI_CONFLANS },
    { valeur: 'Des centaines de milliers', texte: 'de poils urticants sur une seule chenille, d’après l’ARS Auvergne-Rhône-Alpes, et un pouvoir irritant qui persiste plusieurs mois après son départ. D’où l’intérêt de retirer aussi les vieux nids.', source: ARS_ARA },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Conflans-Sainte-Honorine : du Pointil au plateau, cinq secteurs examinés',
    intro: 'Basse ville au ras de l’eau, bourg ancien sur la butte, parc du Prieuré, rues pavillonnaires : à Conflans, l’altitude change le paysage d’une rue à l’autre. Voici où la processionnaire peut s’installer, et qui alerter dans chaque cas.',
    zones: [
      {
        nom: 'Fin-d’Oise et le Pointil, à la rencontre des deux rivières',
        texte: 'Le quartier de **Fin-d’Oise** regarde le **Pointil**, lieu du confluent. Wikipédia note une curiosité : la Seine, plus chaude, et l’Oise, plus boueuse, ne se mélangent pas tout de suite. La gare de Conflans-Fin-d’Oise accueille RER A, ligne L et ligne J, gare basse et gare haute étant reliées par une passerelle. Les arbres des berges forment ici une lisière ouverte sur deux plans d’eau : silhouette idéale pour un papillon en quête d’un arbre où pondre, et couloir de vent pour les soies du chêne.',
        photo: photoVille('conflans-sainte-honorine', 'pointil.jpg', 'Le confluent de l’Oise et de la Seine vu depuis Fin-d’Oise, à Conflans-Sainte-Honorine, avec un pont à l’horizon', 'Le **confluent** vu depuis Fin-d’Oise : dégagés sur l’eau, les arbres de berge attirent l’œil des papillons en été.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Conflans_Fin_d%27Oise.jpg'),
      },
      {
        nom: 'Les quais, les péniches et la basse ville',
        texte: 'L’essor de la batellerie commence en **1855**, rappelle Wikipédia, et les péniches amarrées font toujours partie du paysage. La partie basse de la ville connaît des inondations périodiques, peu désastreuses. Pour qui vit sur un bateau ou dans une maison de quai, le risque chenille vient d’en haut : un chêne de berge colonisé au printemps lâche ses soies, que le vent porte jusqu’aux ponts des bateaux et aux terrasses. Le traitement d’un arbre de quai public relève de la commune : un signalement en mairie suffit.',
        photo: photoVille('conflans-sainte-honorine', 'village-quais.jpg', 'Bateaux amarrés le long des quais de Conflans-Sainte-Honorine, avec le bourg et le clocher au loin', 'Les **quais et leurs péniches** : au printemps, ponts de bateaux et terrasses reçoivent les soies d’un chêne de berge colonisé.', 'Stefi123', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1080817_Conflans_Saint_Honorine_village_et_quais.JPG'),
      },
      {
        nom: 'Le parc municipal du Prieuré et sa grande serre',
        texte: 'Le **parc municipal du Prieuré** rappelle par son nom le prieuré médiéval, bâti peu à peu sur une hauteur à l’est de l’ancien castrum. Pelouses, grands arbres et une grande serre composent le décor. Parc municipal oblige, le traitement de ses arbres revient à la commune. Familles et promeneurs y jouent un rôle de vigie : une boule blanche dans un conifère en hiver, une plaque soyeuse sur un tronc au printemps, et l’on prévient la mairie.',
        photo: photoVille('conflans-sainte-honorine', 'parc-prieure.jpg', 'Le parc municipal du Prieuré à Conflans-Sainte-Honorine, grands arbres et pelouses', 'Le **parc municipal du Prieuré** et ses grands arbres : aux promeneurs de lever la tête et d’alerter la mairie au premier nid.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_parc_municipal_du_Prieur%C3%A9.jpg'),
      },
      {
        nom: 'Le vieux bourg, la tour Montjoie et les remparts',
        texte: 'Sur la butte, la **tour Montjoie**, donjon roman, veille sur les toits de tuiles ; l’**église Saint-Maclou** domine les maisons du quai, et les **remparts sud** alignent leurs arcades de pierre. Jardins au pied des murailles, arbres plantés sur les hauteurs : une chenille du pin trouve ici des sujets très exposés au soleil. Le jardin d’un voisin situé au-dessus du vôtre vous concerne aussi : les soies descendent.',
        photo: photoVille('conflans-sainte-honorine', 'jardin-remparts.jpg', 'Le jardin au pied des remparts de Conflans-Sainte-Honorine, avec les toits du bourg et la Seine au loin', 'Le **jardin au pied des remparts** : sur ce rebord ensoleillé, tout arbre isolé surplombe des parcelles où ses soies peuvent descendre.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_jardin_au_pied_des_remparts_4.jpg'),
      },
      {
        nom: 'Maisons avec jardin, Chennevières et zones d’activités',
        texte: 'Avec 52,3 % de maisons individuelles, Conflans reste une ville de jardins. Le quartier de **Chennevières** fut un hameau ; les zones d’activités se regroupent au nord, et l’espace rural subsiste à peine au sud. La rue de l’Ambassadeur trace toujours la limite avec Éragny et le Val-d’Oise. Dans ces quartiers, chaque propriétaire surveille et fait traiter ses propres arbres : pins en hiver, chênes au printemps, et terre meuble du potager en mars, quand les colonies du pin descendent.',
        photo: photoVille('conflans-sainte-honorine', 'facade-balcons.jpg', 'Façade en meulière et brique à balcons de fer forgé et lucarnes à œil-de-bœuf, à Conflans-Sainte-Honorine', 'Une **façade de meulière et de brique** : derrière ce type de maison conflanaise, le jardin réserve parfois un conifère colonisé.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_(78)_Quai_de_la_R%C3%A9publique_389.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne à Conflans-Sainte-Honorine ? Quatre clichés pour identifier les chenilles processionnaires',
    intro: 'Sans pinède sur la commune, l’arbre porteur donne le premier indice : un conifère oriente vers le pin, un chêne vers l’espèce du même nom. La forme du nid et l’allure des chenilles confirment. Notre page [identifier un nuisible](/identifier-nuisible) vous aide à vérifier.',
    items: [
      {
        nom: 'Colonne de chenilles du pin qui traverse un chemin',
        texte: 'Poilue, brune et marquée de rougeâtre, cette chenille ne dépasse pas **40 mm** (ARS Île-de-France). À l’éclosion, une colonie réunit quelque **200 chenilles**, chiffre moyen du ministère de l’Agriculture ; elle descend en file à la fin de l’hiver pour s’enterrer. Ne la dérangez pas : la balayer ou la tondre libère ses poils.',
        photo: { ...PH_PROCESSION, legende: 'Une **colonne de chenilles du pin** : à Conflans, elle peut traverser une allée du parc du Prieuré, un trottoir ou le chemin d’un jardin en pente.' },
      },
      {
        nom: 'Tente de soie du pin tournée vers le soleil',
        texte: 'Le nid d’hiver occupe le bout des branches bien exposées, sur les pins noirs, sylvestres ou maritimes, parfois sur un cèdre (ARS). Il se construit dès les premiers froids, en novembre, d’après Wikipédia. Sa soie blanche se repère de loin en décembre. Même vide, il ne se manipule pas sans protection : ses poils gardent leur effet plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Une **tente de soie hivernale** : sur un pin du coteau, plein sud, elle capte le soleil et se voit depuis la rue en contrebas.' },
      },
      {
        nom: 'Nid du chêne collé à l’écorce et ses occupants',
        texte: 'La chenille du chêne, jaunâtre et barrée d’une ligne foncée, peut mesurer **50 mm** (ARS). Elle ne quitte jamais son arbre et loge, à plusieurs centaines, dans des nids aplatis sur le fût ou les branches maîtresses. La ponte a lieu en juillet ; l’éclosion attend le printemps d’après (Wikipédia). Le portrait complet : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid du chêne et ses occupants** : dans le parc du Prieuré ou un jardin pavillonnaire, ce genre de nappe se cherche d’avril à juillet.' },
      },
      {
        nom: 'Montée des chenilles du chêne le long du tronc',
        texte: 'L’ARS Auvergne-Rhône-Alpes le souligne : à la différence de sa cousine du pin, cette chenille ne gagne pas le sol pour s’y enfouir ; ses files restent sur l’arbre et la nymphose a lieu dans le nid. Le vent fait le reste, en portant les soies à des dizaines ou des centaines de mètres (Wikipédia), jusqu’aux quais et aux terrasses.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **montée de chenilles du chêne** le long de l’écorce : au bord de la Seine ou de l’Oise, leurs soies filent vers les berges et les bateaux.' },
      },
    ],
  },
  local: {
    titre: 'Conflans-Sainte-Honorine et les chenilles processionnaires : saisons, rivières, écoles et animaux',
    paras: [
      'L’ARS Île-de-France découpe l’année en deux fenêtres qui se recouvrent : les pins posent problème de janvier à mai, les chênes d’avril à juillet. Sept mois d’attention, donc. Viennent ensuite les vols de papillons du pin, de **fin juin à mi-août**, avec des femelles capables de pondre à quelques kilomètres de leur arbre natal (ministère de l’Agriculture). Nos interventions s’y calent : échenillage hivernal des pins, colliers avant les descentes de mars-avril, chênes traités à la belle saison, leurres à phéromones pendant les vols.',
      'Les arbres des écoles publiques dépendent de la ville. Interrogé au Sénat, le ministère de la Santé a d’ailleurs pris l’exemple d’une cour d’école ou d’un parc municipal pour illustrer les cas où l’on peut imposer de détruire les nids face à un impact sanitaire manifeste. Les autres espaces verts recensés à Conflans, le **parc du Cèdre** et les **squares de Ramsgate** et **Maurice-Chaval**, se signalent aussi à la mairie. Le nom du parc du Cèdre ne dit rien de la présence de chenilles, mais le cèdre figure parmi les hôtes possibles de l’espèce du pin.',
      'Berges, chemins et quais attirent promeneurs et chiens. D’après l’ARS, la langue d’un chien qui a touché une procession peut aller jusqu’à la nécrose, et chats comme chevaux courent un risque comparable. Chien en laisse près des arbres infestés, conseille la préfecture des Yvelines, qui cite parmi les symptômes une salive abondante, un gonflement, une respiration difficile. On manipule l’animal ganté, on ne frotte pas, on consulte : vétérinaire, ou centre antipoison vétérinaire au 04 78 87 10 40 comme au 02 40 68 77 40, de 8 h 30 jusqu’à minuit, sept jours sur sept.',
      'Les effectifs varient fortement : l’espèce du pin connaît des flambées d’un à trois ans, séparées par cinq à huit ans de répit, et l’espèce du chêne peut proliférer quatre ou cinq printemps de suite. Un observatoire national suit ces fluctuations depuis juin 2021 (ARS Auvergne-Rhône-Alpes), et l’ARS Île-de-France mentionne un dispositif national pour déclarer les nids. À Conflans, on commence toutefois par la mairie.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Conflans-Sainte-Honorine (78700) : quatre phases, du cliché à la garantie',
    etapes: [
      { t: 'L’examen sur photo', x: 'Une vue d’ensemble de l’arbre, un gros plan du nid pris de loin, envoyés par WhatsApp : cela nous permet de nommer l’espèce, de compter les nids et d’apprécier la hauteur et l’accès, pente ou escalier compris. Le tarif tombe dans la foulée : nid accessible, à partir de **89 € TTC** ; nid haut perché, décroché à la perche télescopique, **149 € TTC** ; nacelle, série d’arbres ou copropriété, devis.' },
      { t: 'Le retrait et la destruction', x: 'Sous sa tenue intégrale (combinaison, gants, masque, lunettes), le technicien sépare chaque nid de sa branche et le détruit de manière sécurisée, sans dispersion des poils vers les jardins en contrebas. Pin : en hiver, avant la descente. Chêne : du printemps à l’été.' },
      { t: 'Colliers et leurres', x: 'Si un nid échappe à la perche, un **écopiège** ceinture le fût et barre la route de sa colonie lors de la descente. En plein été, les **pièges à phéromones** retiennent les mâles et réduisent d’autant la ponte suivante.' },
      { t: 'Le suivi', x: 'Un planning de l’hiver prochain vous est remis, avec nos recommandations (**nichoir à mésanges**, essences à éviter près des terrasses). Chaque **traitement** est garanti **douze mois** ; syndic et bailleur peuvent obtenir une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Conflans-Sainte-Honorine (78700) : cinq cas concrets',
    cas: [
      { t: 'Un pin sur le rebord du coteau, chargé de nids', x: 'Décembre : quatre boules blanches au sommet, visibles depuis la rue en contrebas. Les chenilles sont encore au nid, moment idéal. Retrait à la perche et destruction, puis collier si une branche reste inaccessible. Nid en hauteur : **149 € TTC** ; plusieurs : devis.' },
      { t: 'Une colonne qui descend vers un massif de jardin', x: 'Mars : la colonie file vers une plate-bande fraîchement retournée. Éloignez enfants et animaux, ne balayez pas, photographiez de loin. Notre traitement porte sur l’arbre d’où elle vient : derniers nids retirés, tronc équipé avant la saison suivante. Ne touchez pas au sol où elle s’enfouit.' },
      { t: 'Un chêne de berge au-dessus d’une péniche', x: 'Juin : des plaques de soie sur un arbre du quai, juste au-dessus d’un bateau habité. Arbre public : c’est à la mairie d’agir, prévenez-la photo à l’appui. Rentrez le linge et lavez à plus de 60 °C ce qui est resté dehors.' },
      { t: 'Le chien a flairé une procession sur un chemin de berge', x: 'Bave, langue enflée : **urgence** vétérinaire d’abord, gants et aucun frottement. Ensuite seulement, on remonte à l’arbre : public, on alerte la mairie ; privé, on nous en envoie la photo.' },
      { t: 'Un nid ancien dans un conifère du vieux bourg', x: 'Il semble mort depuis longtemps ; ses soies, pourtant, irritent encore des années après (ARS Île-de-France). Notre exterminateur le retire avec la même protection qu’un nid actif et le détruit de façon sécurisée.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Conflans-Sainte-Honorine : préfet, maire, propriétaire, syndic, qui fait quoi ?',
    paras: [
      'Depuis 2022, un décret (n° 2022-686, daté du 25 avril) classe les deux processionnaires comme espèces nuisibles à la santé humaine, à l’article D. 1338-1 du code de la santé publique. Il revient au **préfet**, partout où elles sont installées, d’arrêter les mesures (R. 1338-4) ; au **maire**, de les faire appliquer localement (R. 1338-8), éventuellement avec l’aide de référents. Objectif rappelé par l’ARS : réduire le danger pour la santé, non supprimer des insectes indigènes.',
      'À Conflans, les agents communaux gèrent arbres de voirie, cours d’écoles publiques, squares et parc municipal du Prieuré. Les arbres privés, eux, se confient à un professionnel, comme le recommande l’ARS. Les maisons représentant 52,3 % des logements, une bonne moitié des arbres d’habitation appartiennent à des particuliers, qui commandent et paient le traitement ; en copropriété, la décision revient au **syndic**, en logement social au **bailleur**.',
      'La préfecture des Yvelines a déjà usé de ses pouvoirs : son arrêté n° 2026-044, signé le 29 mai 2026, interdisait l’accès d’un secteur du massif de Rambouillet jusqu’au 1er juin, les processionnaires du chêne y pullulant de façon exceptionnelle. Ce texte ne concerne pas Conflans. Pour savoir si la commune a pris un arrêté propre, renseignez-vous en mairie.',
    ],
  },
  faq: [
    { q: 'À Conflans-Sainte-Honorine, quel tarif pour l’enlèvement d’un nid de processionnaires ?', a: 'Le tarif démarre à **89 € TTC** pour un nid accessible et s’établit à **149 € TTC** quand la perche télescopique devient nécessaire. Nacelle, plusieurs arbres, résidence : devis gratuit, envoyé avant le déplacement ([nos tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Je vis sur une péniche à quai : un arbre de la berge peut-il me gêner ?', a: 'Oui, si c’est un chêne colonisé : d’avril à juillet, ses soies partent avec le vent et retombent sur les ponts et les cordages. Signalez l’arbre à la mairie s’il est public. En attendant, ne faites pas sécher de linge dehors et lavez au-dessus de 60 °C ce qui a été exposé.' },
    { q: 'Un nid dans le parc du Prieuré : à qui s’adresser ?', a: 'À la mairie, le parc étant municipal. Indiquez l’arbre concerné et joignez une photo. Pendant la saison à risque, évitez de vous installer sous un arbre qui porte des nids.' },
    { q: 'Le parc du Cèdre est-il plus exposé que les autres ?', a: 'Pas forcément. Pour le ministère de l’Agriculture, le cèdre n’est choisi par l’espèce du pin qu’en dernier recours, après le pin noir, le pin maritime, le sylvestre puis celui d’Alep. Seul un examen des arbres dira s’il y a des nids ; en cas de doute, signalez-le à la mairie.' },
    { q: 'J’habite Fin-d’Oise, près du confluent : faut-il surveiller les arbres des berges ?', a: 'Oui, comme toute lisière bien dégagée : planté seul au bord de l’eau, un arbre attire les femelles en quête d’un lieu de ponte. Pour un arbre public, prévenez la mairie ; pour celui de votre jardin, faites-le traiter.' },
    { q: 'Ma maison est au pied du coteau, sous les jardins du vieux bourg : suis-je concerné par les nids d’en haut ?', a: 'Oui. Le vent emporte loin les soies du chêne, et les colonies du pin descendent chercher une terre meuble au printemps. Si le nid est chez un voisin situé au-dessus, parlez-lui ; s’il ne fait rien, informez la mairie.' },
    { q: 'Je roule sur l’avenue Verte à vélo : quelles précautions de janvier à juillet ?', a: 'Évitez de vous arrêter sous un arbre garni de nids, ne vous frottez pas les yeux et, au retour, prenez une douche en rinçant bien les cheveux. Si une file de chenilles traverse la piste, contournez-la sans l’écraser : piétinée, elle libère ses poils.' },
    { q: 'Pavillon avec un pin au fond du jardin : quand regarder ?', a: 'Deux fois : en décembre, nids d’hiver terminés et faciles à voir, puis entre février et avril, pendant les descentes. Si vous avez aussi un chêne, inspectez son tronc d’avril à juillet. Un nid repéré tôt permet un traitement avant la descente des chenilles.' },
    { q: 'Les anciennes carrières et champignonnières de Conflans attirent-elles les chenilles ?', a: 'Rien ne l’indique : selon le ministère de l’Agriculture, la chenille du pin s’enterre juste sous la surface d’une terre tiède et légère, pas dans des galeries. Ce sont les arbres et la terre de surface qui comptent.' },
    { q: 'Ma copropriété a un chêne couvert de nids au-dessus du parking : qui décide ?', a: 'Le **syndic**, puisque l’arbre est dans les parties communes. Écrivez-lui avec photo et date ; en logement social, adressez-vous au bailleur. Une fois le **traitement** voté et réalisé, nous transmettons au syndic une attestation.' },
    { q: 'Faut-il craindre le sol du jardin sous un chêne colonisé ?', a: 'Bien moins que sous un pin : l’espèce du chêne reste dans son arbre et se métamorphose dans le nid, en juin (Wikipédia ; ARS Auvergne-Rhône-Alpes). Le danger vient du nid et du vent, pas du sol du jardin.' },
    { q: 'Combien de temps une chrysalide du pin peut-elle rester sous terre ?', a: 'Le ministère de l’Agriculture l’indique : quand le développement a traîné, la chrysalide peut rester au repos une année supplémentaire avant de donner un papillon. Une zone d’enfouissement reste donc à éviter au-delà du printemps.' },
    { q: 'Quels vêtements porter pour passer sous des arbres infestés ?', a: 'Des vêtements longs, recommande l’ARS Île-de-France, et pas de frottement des yeux. Au retour : mains lavées, douche, vêtements changés puis passés en machine à plus de 60 °C.' },
    { q: 'Les légumes d’un potager voisin d’un pin colonisé sont-ils consommables ?', a: 'Oui, une fois lavés : l’ARS Île-de-France le demande pour toute récolte poussée sous des arbres infestés. Évitez aussi de bêcher la zone où une procession s’est enfouie, les poils y persistent.' },
    { q: 'Votre traitement utilise-t-il un produit ?', a: 'Aucun. Le Bacillus thuringiensis, que Wikipédia présente comme une arme contre les jeunes chenilles, reste un produit phytosanitaire hors de notre offre. Nous nous en tenons au mécanique : nids enlevés et détruits, colliers, leurres, nichoirs.' },
    { q: 'Un nichoir à mésanges vaut-il la peine dans un jardin conflanais ?', a: 'Oui, en complément : la mésange charbonnière s’attaque aux chenilles âgées, et la Ville de Paris lui attribue un appétit de 500 chenilles quotidiennes au maximum. Posez le nichoir à l’automne ; il ne remplace pas le retrait des nids.' },
    { q: 'Quels numéros garder sous la main après un contact avec des poils ?', a: 'Respiration difficile, allergie violente : **15** ou **112**, et **114** si vous êtes sourd ou malentendant. Rougeurs, œil qui pique : un médecin, ou le **01 40 05 48 48** du centre antipoison. Retirez les poils de la peau avec un ruban adhésif.' },
    { q: 'Faut-il couper un chêne envahi chaque année ?', a: 'Non. La processionnaire du chêne peut pulluler plusieurs années de suite, puis régresser. Le retrait des nids au printemps, renouvelé si besoin, protège l’entourage tout en gardant l’arbre.' },
    { q: 'Intervenez-vous autour de Conflans-Sainte-Honorine ?', a: 'Oui. La rue de l’Ambassadeur sépare Conflans d’Éragny, commune limitrophe du Val-d’Oise, où nous intervenons aussi. Ailleurs dans les Yvelines, consultez aussi nos pages chenilles de [Poissy](/chenilles-processionnaires/poissy), [Les Mureaux](/chenilles-processionnaires/les-mureaux), [Sartrouville](/chenilles-processionnaires/sartrouville) et [Houilles](/chenilles-processionnaires/houilles).' },
    { q: 'Une intervention en urgence est-elle possible à Conflans le week-end ?', a: 'Oui, samedi, dimanche et soirs compris. File de chenilles devant une école, nid au-dessus d’un quai où jouent des enfants ou d’un bac à sable : voilà une **urgence**. Envoyez-nous l’image par WhatsApp ou composez le 07 68 07 72 19 ; le prix vous est donné avant que nous partions.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_CONFLANS,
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
      titre: 'Chenilles processionnaires à Conflans-Sainte-Honorine (78700) : 7 choses à savoir',
      points: [
        '**Janvier à juillet** : les pins d’abord (janvier-mai), puis les chênes (avril-juillet), selon l’ARS Île-de-France.',
        '**Berges, coteau, rebord du plateau** : les lisières où les processionnaires se concentrent.',
        '**Pas de pinède selon l’IGN** : chaque pin de jardin, de parc ou de résidence se vérifie un par un.',
        '**Échenillage** à partir de 89 € TTC, ou 149 € TTC lorsqu’il faut une perche ; chantiers plus lourds sur devis ([prix détaillés](/tarifs/chenilles-processionnaires)).',
        '**Traitement mécanique** : colliers, phéromones, nichoirs, aucun produit pulvérisé.',
        '**Arbre public** (voirie, parc du Prieuré, écoles) : mairie. **Arbre privé** : propriétaire, syndic ou bailleur.',
        '**Traitement garanti douze mois**, attestation sur demande, équipe mobilisable 7j/7.',
      ],
    },
    barometre: 'Taille, cycle, poils, conduite à tenir : rien ici n’est écrit de mémoire. Chaque donnée renvoie à une ARS, au ministère de l’Agriculture, à Santé.fr ou à la Ville de Paris, et, pour Conflans, à l’Insee, à Wikipédia et à l’IGN. Pour les gestes de saison : [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Le film de notre chantier versaillais suit un technicien qui vide un pin, puis des cèdres, avec une simple perche télescopique : sur un jardin en pente de Conflans, ce matériel léger permet parfois de se passer de nacelle. Pour l’espèce des conifères : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Conflans-Sainte-Honorine : les outils de notre traitement contre les chenilles processionnaires',
      intro: 'Pin perché sur le coteau, chêne au bord de l’eau, conifère de parc : à chacun son outil.',
      items: [
        { t: 'L’échenillage', x: 'Sécateur à la main ou perche télescopique au bout des bras, le technicien prélève chaque nid et le détruit sans semer de poils. Pins l’hiver, chênes entre fin de printemps et début d’été. Pour le détail du geste : [retirer un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'L’écopiège', x: 'Collerette serrée autour du fût d’un pin, il arrête les colonies en pleine descente. On l’installe avant mars quand la perche n’a pas pu tout atteindre.' },
        { t: 'Les leurres à phéromones', x: 'Pendus aux branches en août, période que conseille l’ARS Auvergne-Rhône-Alpes, ils piègent les papillons mâles ; sans fécondation, pas de nouvelle colonie l’hiver venu.' },
        { t: 'Les auxiliaires', x: 'Une mésange prélève des chenilles âgées, une chauve-souris des papillons de nuit (Wikipédia) : de bons voisins à accueillir, sans renoncer à l’échenillage.' },
        { t: 'Ce que nous excluons', x: 'Toute pulvérisation, Bacillus thuringiensis compris. Et tout nid laissé par terre ou jeté entier au compost.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qui distingue notre société de lutte contre les chenilles processionnaires à Conflans : 6 engagements',
      items: [
        { t: 'Un prix clair', x: 'Le montant est fixé sur photo : 89 € TTC au minimum, 149 € TTC si la perche s’impose, sinon devis gratuit.' },
        { t: 'L’espèce identifiée', x: 'Conifère ou chêne, nous tranchons sur image et choisissons la date en conséquence.' },
        { t: 'Des jardins en contrebas préservés', x: 'Sur un coteau, aucun poil ne doit dévaler chez le voisin : destruction sur place.' },
        { t: 'Un équipement complet', x: 'Tenue couvrante, masque, gants et lunettes portés par chaque intervenant.' },
        { t: 'Une prévention suivie', x: 'Le traitement se prolonge par un calendrier, des colliers, des leurres et des nichoirs.' },
        { t: 'Une équipe réactive', x: 'Sept jours sur sept, soirées comprises.' },
      ],
    },
    attente: {
      titre: 'Un nid à Conflans-Sainte-Honorine : les bons réflexes en attendant notre venue',
      faire: [
        'Zoomer sur le nid **sans avancer** vers l’arbre.',
        'Tenir **petits et animaux** loin des branches.',
        'Rentrer **linge** et coussins de terrasse.',
        'Passer sous l’eau la **récolte** du potager.',
        'Enfiler **manches et pantalon longs** pour passer à proximité.',
      ],
      eviter: [
        'Piétiner ou repousser la **colonne** de chenilles.',
        'Tenter de déloger le nid avec un **tuyau** ou une perche maison.',
        'Toucher un **cocon** ou une chenille, vivants ou non.',
        'Porter la main au **visage** après le passage sous l’arbre.',
        'Laisser le chien **approcher** de la file.',
      ],
      note: 'Du papillon d’été à la procession de printemps, tout le cycle est expliqué dans [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Quatre critères fixent le coût d’un traitement à Conflans-Sainte-Honorine : espèce, nombre de nids, hauteur et accès. Un pin sur un terrain en pente demande parfois plus de préparation qu’un arbre de plain-pied. Le tarif est donné sur photo, avant le déplacement.',
    garantie: {
      titre: 'Des nids reviennent à Conflans ? Notre garantie chenilles',
      paras: [
        'Voir réapparaître une poche de soie ne veut pas dire que le premier passage a échoué : les femelles volent sur quelques kilomètres, et berges comme jardins voisins hébergent d’autres colonies. On remonte d’abord à la source.',
        'Douze mois durant, un arbre traité qui se couvre à nouveau de nids nous voit revenir, aux conditions précisées sur le devis.',
      ],
    },
    pros: {
      titre: 'Copropriétés et sites d’activité à Conflans : un traitement des chenilles processionnaires planifié',
      intro: '45,9 % d’appartements, des zones d’activités groupées au nord : une partie des arbres conflanais a un gestionnaire, avec qui nous bâtissons un programme sur l’année.',
      items: [
        { t: 'Syndics de copropriété', x: 'Visite de l’ensemble, chiffrage arbre après arbre, échenillage des parties communes, attestation pour l’assemblée.' },
        { t: 'Bailleurs sociaux', x: 'Tournée regroupée sur plusieurs résidences, bilan écrit pour le gestionnaire.' },
        { t: 'Entreprises et zones d’activités', x: 'Plantations de parkings et d’abords : colliers en fin d’hiver, leurres l’été.' },
        { t: 'Crèches et écoles privées', x: 'Intervention en décembre ou pendant les vacances, cours de récréation d’abord.' },
      ],
    },
    prevention: {
      titre: 'Conflans-Sainte-Honorine : garder les chenilles processionnaires à distance d’une année sur l’autre',
      items: [
        { t: 'Regarder ses pins en décembre', x: 'Chaque abri hivernal est alors visible : un décompte, une photo, et nous planifions.' },
        { t: 'Poser un collier avant mars', x: 'Les colonies des nids inaccessibles restent bloquées sur le tronc.' },
        { t: 'Piéger les papillons l’été', x: 'Chaque mâle capturé diminue les chances de ponte pour l’hiver prochain.' },
        { t: 'Inviter les mésanges', x: 'Accroché à l’automne, le nichoir a le temps d’être repéré par les oiseaux avant le printemps.' },
        { t: 'Choisir l’essence', x: 'À côté d’un bac à sable, mieux vaut un autre arbre qu’un pin : parlons-en avant de planter.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Conflans-Sainte-Honorine (78700) : intervention rapide, 7j/7',
      paras: [
        'Colonne de chenilles le long d’une cour d’école, poche de soie au-dessus d’un quai ou d’un toboggan, chien qui vient d’en flairer : nous parlons d’**urgences**. Une personne ou un animal atteint passe avant l’arbre : 15, 112 ou vétérinaire.',
        'L’arbre ensuite : image par WhatsApp ou coup de téléphone au **07 68 07 72 19**. Notre **exterminateur de chenilles processionnaires** descend à Conflans, perche et équipement dans le véhicule ; le prix du traitement, notre **société de lutte contre les chenilles processionnaires** vous l’aura communiqué au préalable.',
      ],
    },
    mairieNote: 'Arbre de voirie, de square, d’école publique ou du parc du Prieuré : à Conflans-Sainte-Honorine, le nid se déclare en **mairie**, autorité chargée sur place des mesures contre les processionnaires. Une déclaration nationale reste possible, précise l’ARS.',
  },
}
export default fiche
