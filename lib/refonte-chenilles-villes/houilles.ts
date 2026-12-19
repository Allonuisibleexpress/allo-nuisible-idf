// Chenilles processionnaires à Houilles : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78800 : 33 983 habitants, 4,48 km², 7 593 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/houilles.txt (extrait Wikipédia : commune presque totalement urbanisée au centre de la
// presqu’île du Pecq, aucun cours d’eau, proximité de la forêt de Saint-Germain-en-Laye ; limitrophe de Sartrouville au nord-ouest,
// de Bezons (Val-d’Oise) à l’est et de Carrières-sur-Seine au sud-ouest ; sol argilo-calcaire au sud, sablonneux au nord, petit
// monticule au nord ; deux tiers de la superficie en pavillons avec jardin, espaces verts limités (squares, jardins familiaux,
// cimetières) ; vieux centre autour de la mairie (ancienne maison bourgeoise), du marché couvert et de l’église, rues de Metz et de
// Strasbourg sur l’ancien chemin de ronde, parc public Charles-de-Gaulle,
// immeubles collectifs au nord du parc, immeubles de quatre à huit étages ; maisons en meulière ; sept
// quartiers (Belles-vues, Blanches, Centre-ville, Main de fer, Pierrats, Réveil-Matin, Tonkin) ; Tonkin au point le plus bas, le
// long du chemin de fer vers Bezons, traces d’habitat mérovingien ; remontées de nappe au Tonkin et aux Pierrats ; gare de
// Houilles - Carrières-sur-Seine (RER A, lignes L et J) ; premiers groupes scolaires à partir de 1910 ; anciennes carrières vers
// Carrières-sur-Seine), OpenStreetMap via infos.py (parc Charles-de-Gaulle, square Saint-Nicolas), IGN BD Forêt V2 (0 ha),
// arrêté préfectoral des Yvelines n° 2026-044 (forêt de Rambouillet, exemple départemental, non attribué à Houilles), photos
// (place de l’Église, parc Charles-de-Gaulle, rue de pavillons à haie, potager, gare).
// Écartés : « l’une des gares les plus fréquentées » (palmarès), ligne E du RER prévue (projet), siècles du bâti (absents de
// l’extrait), année du gentilé, usine des carrières et faits de la Seconde Guerre mondiale, personnes nommées, distances et
// placements tirés du texte de notre page dératisation, nombre d’inondations. Commune limitrophe avec page chenilles :
// Sartrouville. Page département des Yvelines absente : aucun lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78311', 'Houilles')
const WIKI_HOUILLES = wiki('Houilles', 'presqu’île du Pecq, sols, pavillons, centre ancien, quartiers, gare')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Deux tiers de la ville en pavillons avec jardin, de grands arbres au parc Charles-de-Gaulle, la forêt de Saint-Germain-en-Laye dans la boucle de Seine voisine : à Houilles, la chenille processionnaire s’installe au fond des parcelles plutôt qu’en forêt. Une photo nous suffit pour savoir à quelle espèce vous avez affaire ; nous décrochons alors les nids, les détruisons et cerclons les troncs, sans le moindre produit.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Houilles (78800) : une plaine de pavillons au milieu de la boucle',
    paras: [
      'Houilles réunit **33 983 habitants** sur **4,48 km²**, soit **7 593 habitants au km²** selon l’Insee. Wikipédia la décrit presque entièrement urbanisée, posée vers le centre de la **presqu’île du Pecq**, une boucle de la Seine, sans aucune rivière sur son sol. Les **deux tiers** de sa surface sont des maisons avec jardin ; squares, jardins familiaux et cimetières y forment des espaces verts publics restreints. Pour une processionnaire, c’est une mosaïque de jardins privés autour d’un grand parc.',
      'Le papillon de l’espèce du pin, note le ministère de l’Agriculture, se guide sur les contours d’arbres détachés contre un ciel pâle : ses colonies s’amassent donc aux lisières et sur les arbres solitaires. Ici, le sujet solitaire est la règle : pin planté au bout d’une parcelle, cèdre devant une maison de meulière, chêne gardé lors d’un découpage de terrain. L’IGN, de son côté, ne compte aucun boisement de pins sur la commune : chaque nid s’y repère arbre après arbre.',
      'Basée à **Saint-Maurice** (94), notre **société de lutte contre les chenilles processionnaires** vient à Houilles 7j/7. Premier regard : aiguilles ou feuilles ? La réponse règle la date, la technique et le prix du traitement, **89 € TTC** minimum pour un nid à hauteur d’homme ([notre page service](/services/chenilles-processionnaires)). Les mêmes jardins nous voient décrocher des [nids de frelons à Houilles](/destruction-nid-frelon/houilles) ou des [nids de guêpes](/destruction-nid-guepes/houilles) logés dans les branches.',
    ],
  },
  chiffres: [
    { valeur: '2/3', texte: 'du territoire ovillois est fait de pavillons avec jardin, d’après Wikipédia. Derrière chaque clôture peut pousser un pin ou un chêne dont personne ne voit les nids depuis le trottoir.', source: WIKI_HOUILLES },
    { valeur: '0 ha', texte: 'de pinède : c’est ce que donne pour Houilles la BD Forêt de l’IGN. Ici, chaque colonie du pin occupe un arbre planté isolément, dans un jardin, une cour ou une résidence.', source: IGN_BDFORET },
    { valeur: 'Quelques km', texte: 'peuvent séparer l’endroit où une femelle de processionnaire du pin est née de l’arbre où elle pond (ministère de l’Agriculture). Un pin perdu au milieu des toits n’échappe donc pas à ses vols d’été.', source: DSF_PIN },
    { valeur: '8 heures', texte: 'au plus avant que la peau ne réagisse aux poils, et 1 à 4 heures pour qu’un œil s’enflamme, indique Santé.fr. Avec 7 593 habitants au km², un nid près d’un trottoir touche vite plusieurs familles.', source: SANTE_FR },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Houilles : du parc Charles-de-Gaulle au Tonkin, cinq terrains à observer',
    intro: 'Wikipédia découpe Houilles en sept quartiers : Belles-vues, Blanches, Centre-ville, Main de fer, Pierrats, Réveil-Matin et Tonkin. La chenille, elle, ignore ces limites : nous avons regroupé la ville en cinq paysages, du noyau villageois au chemin de fer.',
    zones: [
      {
        nom: 'Le centre-ville : église Saint-Nicolas, mairie et marché couvert',
        texte: 'Le noyau ancien entoure la **mairie**, autrefois maison bourgeoise, le **marché couvert** et l’**église Saint-Nicolas**. Ruelles étroites, maisons de ville à un étage serrées les unes contre les autres, combles, cour intérieure : les rues de Metz et de Strasbourg reprendraient une partie de l’ancien chemin de ronde. Côté rue, peu de grands arbres ; derrière les portails, des cours et des arrière-jardins que nul passant n’aperçoit.',
        photo: photoVille('houilles', 'place-eglise-1.jpg', 'La place de l’Église à Houilles, dallée de gris, plantée de jeunes arbres avec bancs et terrasses', 'La **place de l’Église** et ses jeunes plantations : dans le vieux Houilles, les cours closes réclament davantage d’attention que la place.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_%C3%89glise_-_Houilles_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Le parc Charles-de-Gaulle et les immeubles qui le bordent au nord',
        texte: 'Kiosque, gradins de bois, grands arbres : le **parc Charles-de-Gaulle** aère le centre-ville. Au nord, près du centre-ville, se dressent quelques immeubles collectifs bien en vue. Leur traitement revient à la commune ; à l’usager de prévenir la mairie s’il remarque une plaque soyeuse sur une écorce ou une boule blanche dans un conifère. Sur un banc, le danger est invisible : une brise emporte les soies du chêne loin de leur arbre.',
        photo: photoVille('houilles', 'parc-cdg-1.jpg', 'Le parc Charles-de-Gaulle à Houilles, grande allée claire, gradins de bois et grands arbres', 'La grande allée du **parc Charles-de-Gaulle** : entre janvier et juillet, levez les yeux vers troncs et houppiers avant de poser la couverture.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Charles_Gaulle_-_Houilles_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Pavillons ovillois : haies, meulière et fonds de parcelle',
        texte: 'Maisons d’âges divers, agrandies, rebâties ou partagées par leurs propriétaires au fil du temps : ce décor couvre les deux tiers de la ville. Derrière une haie touffue, un pin ou un cèdre en plein soleil offre la silhouette qui attire la femelle en été. Une inspection en décembre, à la jumelle, depuis une fenêtre d’étage, permet de dénombrer les poches de soie.',
        photo: photoVille('houilles', 'rue-pavillons-haie.jpg', 'Rue étroite bordée d’une haie épaisse et de pavillons, face à un immeuble ancien à balcons, à Houilles', 'Une rue de pavillons et sa **haie touffue** : de l’autre côté, l’arbre du jardin ne se laisse observer que par ceux qui y vivent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Danton_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Potagers et jardins familiaux : là où les chenilles du pin s’enterrent',
        texte: 'Wikipédia cite les jardins familiaux parmi les rares espaces verts de Houilles. Au terme de son cinquième stade, la chenille du pin abandonne l’arbre en colonne pour une terre tiède et facile à creuser, où elle s’enfonce de quelques centimètres. L’encyclopédie précise que le sol ovillois est argilo-calcaire au sud et **sablonneux au nord**, secteur qui porte aussi un petit monticule. Si un arbre voisin est infesté, l’ARS recommande de rincer ce que l’on récolte.',
        photo: photoVille('houilles', 'potager.jpg', 'Un jardin potager à Houilles en fin de saison, avec planches de légumes, clôture de bois et toits de tuiles', 'Un **potager ovillois** à l’automne : quelques mois plus tard, cette terre ameublie pourrait accueillir une colonie en quête d’abri.', 'In Vitae Publicae', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Houilles_jardin_et_potager_2.jpg'),
      },
      {
        nom: 'Le long des voies : la gare, le Tonkin et les Pierrats',
        texte: 'La **gare de Houilles - Carrières-sur-Seine** est desservie par le RER A et les lignes L et J. Le **Tonkin**, partie basse de la commune, suit la voie ferrée en direction de Bezons ; on y a mis au jour des vestiges d’habitat mérovingien. Lui et les **Pierrats** connaissent des remontées de nappe. Au printemps, mieux vaut ne pas patienter sous un chêne garni de nids les jours de vent, et contourner largement une file qui traverse le trottoir.',
        photo: photoVille('houilles', 'gare-2025.jpg', 'Le bâtiment voyageurs de la gare de Houilles - Carrières-sur-Seine, façade crème et encadrements bordeaux', 'La **gare de Houilles - Carrières-sur-Seine** : sur le chemin des quais, chaque arbre de cour ou de résidence se regarde aussi en avril.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Houilles_Carri%C3%A8res_Seine_-_Houilles_%28FR78%29_-_2025-07-14_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre photos pour distinguer la chenille du pin et celle du chêne à Houilles',
    intro: 'Faute de forêt de pins, c’est l’arbre porteur qui trahit l’espèce. Des aiguilles : processionnaire du pin. Des feuilles lobées : processionnaire du chêne. Notre [outil pour identifier un nuisible](/identifier-nuisible) aide à trancher, et l’espèce décide du traitement.',
    items: [
      {
        nom: 'File indienne de chenilles du pin sur le sol',
        texte: 'Pour l’ARS Île-de-France, elle va de quelques millimètres à **40 mm**, avec une robe brunâtre semée de taches rougeâtres et un corps très poilu. La Ville de Paris retient 2 à 4 cm et explique le nom : ces larves se suivent à la queue leu leu. L’ARS Auvergne-Rhône-Alpes situe leur passage au sol de février à avril, le temps de trouver une terre où disparaître. On n’y touche pas.',
        photo: { ...PH_PROCESSION, legende: 'Une **colonne de chenilles du pin** : à Houilles, elle chemine en général sur une allée gravillonnée, au pied d’une haie ou le long d’un muret.' },
      },
      {
        nom: 'Boule de soie d’hiver dans un pin',
        texte: 'Poche blanche tissée à l’extrémité des rameaux, tournée vers le soleil : c’est ainsi que l’ARS décrit le nid du pin. Tissé dès que **novembre** apporte le froid (Wikipédia), il chauffe la colonie comme un « véritable radiateur solaire », selon le ministère de l’Agriculture. Pin noir, pin sylvestre, pin maritime, à l’occasion cèdre : tous peuvent en porter. Désert, il pique encore.',
        photo: { ...PH_NID_PIN, legende: 'Une **poche de soie hivernale** au bout d’un rameau : en plein hiver, à Houilles, elle se distingue bien depuis la fenêtre d’une chambre.' },
      },
      {
        nom: 'Colonie du chêne serrée sur son nid',
        texte: 'Jusqu’à **50 mm**, de teinte jaunâtre et marquée d’une bande sombre le long du dos : voilà la chenille du chêne pour l’ARS. Elle dévore exclusivement le feuillage de cet arbre et file des nids plaqués sur le fût ou les charpentières, peuplés par **centaines** (Wikipédia). Ses soies, minuscules (200 microns environ), forment des touffes irritantes. Portrait complet : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie du chêne sur sa nappe de soie** : chez vous, un chêne de jardin s’examine d’avril à juillet, à hauteur d’écorce.' },
      },
      {
        nom: 'Cortège du chêne le long de l’écorce',
        texte: 'La Ville de Paris place les premiers cortèges entre mai et mi-juillet ; ils descendent rarement jusqu’à terre, car l’insecte se transforme dans son nid dès juin au lieu de s’enfouir. La menace tient aux nids eux-mêmes et au vent, qui arrache les soies pour les poser sur une table de jardin, un bac à sable ou une lessive étendue.',
        photo: { ...PH_CHENE_TRONC, legende: 'Un **cortège du chêne sur un fût** : dans les rues ovilloises, mitoyennes et serrées, une bourrasque dépose les soies dans le jardin d’à côté.' },
      },
    ],
  },
  local: {
    titre: 'Houilles et les chenilles processionnaires au fil de l’année : jardins, écoles, chiens et forêt voisine',
    paras: [
      'L’ARS Île-de-France donne le tempo. En **novembre**, l’abri d’hiver du pin est achevé. De **janvier à mai**, prudence sous les pins (descentes en mars-avril) ; d’**avril à juillet**, sous les chênes. Puis, entre **fin juin et mi-août**, les papillons du pin volent ; chaque ponte compte 150 à 220 œufs. Le traitement suit ce tempo : pins échenillés l’hiver, colliers avant la descente, chênes à la belle saison, phéromones pendant les vols.',
      'Houilles bâtit ses premiers groupes scolaires à partir de 1910 (Wikipédia). L’arbre d’une école publique dépend de la ville ; pour le ministère de la Santé, cours d’école et parcs municipaux font partie des lieux où l’on peut exiger la suppression des nids en cas de menace sanitaire manifeste. Crèche, club ou école privés font appel à une entreprise spécialisée pour leurs arbres. Aux enfants : ne jamais ramasser une chenille, vivante ou morte.',
      'Les Ovillois ont la forêt de Saint-Germain-en-Laye à proximité, rappelle Wikipédia. En sous-bois ou au jardin, le chien qui renifle une colonne risque une blessure de la langue susceptible de nécroser ; chats et chevaux sont aussi concernés (ARS). Bave abondante, enflure, souffle court : la préfecture des Yvelines en fait des signaux d’alarme. Gants, aucun frottement, puis vétérinaire, ou centre antipoison vétérinaire au 04 78 87 10 40 (sinon 02 40 68 77 40), chaque jour entre 8 h 30 et minuit.',
      'Les invasions vont par vagues : pour le pin, un à trois ans de pic puis cinq à huit ans d’accalmie ; pour le chêne, jusqu’à quatre ou cinq saisons de suite. Le 29 mai 2026, un arrêté préfectoral a interdit au public une portion du massif de Rambouillet, jusqu’au 1er juin compris, face à une prolifération exceptionnelle de processionnaires du chêne : Houilles n’était pas visée, mais l’exemple montre ce que peut décider le préfet.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Houilles (78800) : quatre temps, de la photo au calendrier',
    etapes: [
      { t: 'Le cliché envoyé de loin', x: 'Depuis une fenêtre ou le fond du jardin, cadrez l’arbre entier puis le nid, et transmettez les images par WhatsApp. Espèce, nombre de nids, hauteur, accès (portail, allée, mitoyenneté) : nous jugeons tout sur image. Le tarif tombe avant le rendez-vous : nid atteignable sans outillage, **89 € TTC** minimum ; nid qui réclame la perche télescopique, **149 € TTC** ; nacelle, arbres multiples ou résidence, devis.' },
      { t: 'L’élimination des nids', x: 'Sous combinaison, gants, masque et lunettes, notre technicien sectionne ou détache chaque poche de soie et la neutralise de manière sûre, sans laisser s’échapper de poils vers les parcelles voisines. Les nids du pin partent l’hiver, avant que les chenilles ne descendent ; ceux du chêne, d’avril à l’été.' },
      { t: 'Collier et phéromones', x: 'Si une branche reste inaccessible, nous fixons un **écopiège** autour du fût avant la descente : les chenilles y sont arrêtées en chemin. En été, les **pièges à phéromones** capturent les mâles, et les pontes reculent.' },
      { t: 'Le calendrier et la garantie', x: 'Nous vous laissons un planning pour l’hiver suivant et quelques conseils : **nichoir à mésanges**, essence à préférer près d’une terrasse. Chaque traitement est couvert **douze mois** ; une attestation est remise au syndic ou au bailleur qui la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Houilles (78800) : cinq scènes de la vie ovilloise',
    cas: [
      { t: 'Un pin au fond d’un jardin pavillonnaire, coiffé de boules blanches', x: 'Décembre, quelques poches de soie en haut d’un pin que l’on voit depuis la chambre : la colonie dort encore à l’intérieur, le moment est idéal. Décrochage à la perche, destruction, puis collier si un rameau reste hors d’atteinte. Un nid perché revient à **149 € TTC** ; s’il y en a plusieurs, devis.' },
      { t: 'Une procession sur l’allée qui mène au potager', x: 'Mars : une colonne traverse le gravier vers la terre fraîchement bêchée. Rentrez enfants et chien, photographiez à distance. Ces chenilles vont s’enfouir ; notre traitement vise l’arbre d’où elles viennent : nids restants enlevés, tronc équipé pour l’année d’après. Laissez la terre en paix à cet endroit.' },
      { t: 'Un chêne de copropriété tapissé de soie', x: 'Juin : des nids aplatis contre l’écorce, juste au-dessus du local à vélos. Un copropriétaire alerte le syndic, photo datée jointe ; le syndic commande le **retrait des nids** et reçoit notre attestation. Si l’arbre exige une nacelle, son coût figure à part sur le devis.' },
      { t: 'Le chien a léché quelque chose au retour de la forêt', x: 'Langue enflée, salive qui coule : c’est une **urgence** pour le vétérinaire, et rien d’autre ne passe avant. Gants, pas de frottement, consultation sans attendre. Ensuite : chenilles croisées en forêt, on prévient la mairie du lieu ; chenilles du jardin, on nous envoie la photo de l’arbre.' },
      { t: 'Un ancien nid sec dans le cèdre d’une maison de meulière', x: 'Il paraît abandonné, et il l’est sans doute ; ses soies, elles, restent irritantes pendant des années (ARS Île-de-France). Le cèdre est un hôte de second choix pour l’espèce du pin, pas un refuge interdit. Notre exterminateur le décroche avec le même équipement que pour un nid habité, puis le neutralise.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Houilles : qui doit agir, de la préfecture des Yvelines au propriétaire du pavillon ?',
    paras: [
      'Depuis le décret n° 2022-686 du 25 avril 2022, pin et chêne ont chacun leur processionnaire inscrite parmi les espèces nuisibles à la santé humaine (code de la santé publique, D. 1338-1). Là où elles vivent, le **préfet** arrête prévention et lutte (R. 1338-4) ; le **maire** les fait appliquer localement (R. 1338-8) et désigne s’il le veut des référents. Ces insectes sont indigènes, insiste l’ARS : on vise le danger sanitaire, pas leur disparition.',
      'À Houilles, arbres de voirie, d’écoles publiques, de squares et du parc Charles-de-Gaulle relèvent de la ville et de ses agents. Sur un terrain privé, l’ARS oriente vers un professionnel. Les maisons couvrant les deux tiers de la ville, c’est d’ordinaire le propriétaire du pavillon qui demande et finance le traitement de ses arbres, même si ce sont les voisins qui en pâtissent.',
      'Dans une copropriété, le **syndic** décide pour les arbres communs ; dans un logement social, le gestionnaire. Un exemple val-de-marnais : à **Fresnes**, l’arrêté municipal du 30 juin 2026 impose une surveillance régulière aux propriétaires, syndics et bailleurs, puis un traitement par une entreprise spécialisée quand l’infestation devient dangereuse. Chaque ville tranche seule : la mairie de Houilles vous dira ce qu’il en est chez elle.',
    ],
  },
  faq: [
    { q: 'Combien paie-t-on à Houilles pour faire enlever un nid de processionnaires ?', a: 'Un nid atteignable sans outillage : **89 € TTC** au minimum. Un nid qu’on ne touche qu’avec la perche télescopique : **149 € TTC**. Nacelle, arbres multiples ou résidence entière : devis gratuit, envoyé avant tout déplacement ([détail des tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Houilles n’a pas de forêt de pins : pourquoi y trouve-t-on quand même des nids ?', a: 'La processionnaire du pin se passe très bien de forêt : ses papillons choisissent les arbres solitaires qui se découpent sur le ciel, et une femelle peut voler plusieurs kilomètres avant de pondre (ministère de l’Agriculture). Le pin isolé d’un jardin ovillois correspond exactement à ce qu’elle cherche.' },
    { q: 'J’habite près du parc Charles-de-Gaulle : qui retire les nids des arbres du parc ?', a: 'La commune, puisqu’il s’agit d’un jardin public entretenu par ses agents. Prévenez la mairie en précisant l’arbre et en joignant une photo. Seuls les arbres de votre terrain restent à votre charge.' },
    { q: 'Mon potager est dans le nord de Houilles, sur un sol sablonneux : faut-il s’en inquiéter ?', a: 'Une terre légère plaît aux chenilles du pin, qui quittent leur arbre en fin d’hiver pour s’y enfoncer de quelques centimètres ; or le nord de la ville est sablonneux selon Wikipédia. Avec un pin infesté à proximité, inspectez les allées entre février et avril et ne retournez pas le coin où une colonne a disparu.' },
    { q: 'Je vis au Tonkin, près du chemin de fer : les arbres le long des voies sont-ils à surveiller ?', a: 'Oui, comme n’importe quel arbre isolé et ensoleillé. S’il n’est pas à vous, prévenez la mairie ; s’il pousse dans votre jardin ou votre résidence, c’est au propriétaire ou au syndic d’agir.' },
    { q: 'Commerçant près du marché couvert : que faire d’un nid devant ma boutique ?', a: 'Si l’arbre borde la rue, il appartient à la commune : un signalement en mairie suffit. S’il pousse dans votre cour ou sur une terrasse privée, le propriétaire des murs commande l’intervention. Une file collée à la vitrine se photographie à distance, sans balai.' },
    { q: 'Une haie de conifères peut-elle abriter des chenilles processionnaires à Houilles ?', a: 'Le ministère de l’Agriculture classe les arbres choisis pour la ponte : pin noir en tête, puis pin maritime, sylvestre et d’Alep, et enfin, faute de mieux, cèdres et autres conifères. Une haie résineuse n’est donc pas à écarter, même si les pins passent avant ; envoyez-nous une image si vous hésitez.' },
    { q: 'Maison de ville du vieux centre avec cour fermée : comment repérer un nid ?', a: 'Près de la mairie et de l’église, les maisons mitoyennes donnent sur une cour. Observez vos arbres et ceux des cours voisines en décembre, quand les poches blanches du pin se détachent, puis en mai-juin pour les nappes du chêne. Nid chez le voisin ? Parlez-lui : les soies ignorent les clôtures.' },
    { q: 'Balade avec le chien vers la forêt de Saint-Germain-en-Laye : quelles précautions au printemps ?', a: 'Laisse courte, chemins balisés, pas de museau au pied des troncs ni près des colonnes, recommande la préfecture des Yvelines. Au retour, regardez sa gueule ; bave, langue gonflée, souffle court : vétérinaire immédiat.' },
    { q: 'Mon immeuble au nord du parc Charles-de-Gaulle a un chêne couvert de soie : à qui écrire ?', a: 'Au **syndic**, ou au bailleur si vous êtes en logement social, par courrier ou courriel avec photo et date. Un arbre des espaces communs dépend de la copropriété, qui commande le traitement ; nous chiffrons chaque sujet et délivrons ensuite une attestation.' },
    { q: 'Houilles est-elle visée par l’arrêté de la forêt de Rambouillet ?', a: 'Non. L’arrêté préfectoral n° 2026-044 du 29 mai 2026 fermait une partie du massif de Rambouillet et nommait sept communes : Rambouillet, Vieille-Église-en-Yvelines, Sonchamp, Clairefontaine-en-Yvelines, La Celle-les-Bordes, Le Perray-en-Yvelines et Les Bréviaires. Il montre seulement qu’un lieu trop infesté peut être fermé pour un temps.' },
    { q: 'À quoi sert un collier autour du tronc si les nids restent dans l’arbre ?', a: 'Il arrête les chenilles pendant leur descente, ce qui épargne au jardin les processions de printemps. Les poches de soie laissées dans les branches conservent toutefois leurs poils. Quand le pin est accessible, on enlève donc les nids en hiver ; le collier prend le relais pour ceux qu’on ne peut atteindre.' },
    { q: 'Utilisez-vous une bactérie pulvérisée contre les jeunes chenilles ?', a: 'Non. Le Bacillus thuringiensis existe bien, sous forme de produit phytosanitaire appliqué avant les processions (ARS Auvergne-Rhône-Alpes), mais il ne figure pas parmi nos prestations. Nos interventions restent mécaniques : décrochage des nids, colliers, phéromones, nichoirs, aucun insecticide.' },
    { q: 'Combien de chenilles une mésange peut-elle manger ?', a: 'Jusqu’à **500 en une journée**, d’après la Ville de Paris, qui en a équipé le Pré Catelan et Bagatelle. Wikipédia évoque un essai belge où les nichoirs étaient espacés de 30 mètres. Dans un jardin ovillois, c’est un renfort, jamais un remplaçant de l’échenillage.' },
    { q: 'Peut-on laisser sécher le linge dehors près d’un pin infesté ?', a: 'Non : selon l’ARS Île-de-France, on n’étend rien à proximité d’un arbre colonisé, car les poils, trop fins pour être vus, se prennent dans le tissu. Ce qui est resté dehors passe en machine au-delà de 60 °C.' },
    { q: 'Gêne respiratoire, éruption, œil rouge : qui appeler à Houilles ?', a: 'Souffle coupé, gorge qui gonfle : **15** ou **112** (**114** pour les personnes sourdes ou malentendantes). Peau qui brûle, œil irrité : votre médecin, sinon le centre antipoison, joignable au **01 40 05 48 48**. Ensuite douche complète, cheveux compris, et ruban adhésif pour décoller les poils.' },
    { q: 'Une éruption due aux chenilles peut-elle durer longtemps ?', a: 'Les boutons sortent dans un délai d’une à douze heures et la gêne peut tenir 10 à 18 jours, selon l’ARS Auvergne-Rhône-Alpes. Et un nid déserté pique encore des mois plus tard.' },
    { q: 'Abattre l’arbre règle-t-il le problème des processionnaires ?', a: 'C’est rarement justifié : un pin entièrement défeuillé survit (ministère de l’Agriculture), et une autre femelle peut arriver de loin. Un échenillage chaque hiver, plus un collier, règle en général la question. Pour replanter, la Ville de Paris réserve le pin aux endroits où le public passe peu.' },
    { q: 'Intervenez-vous dans les communes qui touchent Houilles ?', a: 'Oui. Houilles partage ses limites avec [Sartrouville](/chenilles-processionnaires/sartrouville) au nord-ouest, Carrières-sur-Seine au sud-ouest et Bezons, commune du Val-d’Oise, à l’est ; nous travaillons dans les trois. Plus loin dans les Yvelines, voyez aussi nos pages [Maisons-Laffitte](/chenilles-processionnaires/maisons-laffitte), [Le Vésinet](/chenilles-processionnaires/le-vesinet) et [Saint-Germain-en-Laye](/chenilles-processionnaires/saint-germain-en-laye).' },
    { q: 'Pouvez-vous venir en urgence à Houilles un dimanche ?', a: 'Oui, dimanche et soirs compris. Poche de soie au-dessus d’un portail d’école, colonne sur le parvis d’un immeuble, chenilles près d’un toboggan : ce sont des cas d’**urgence**. Une image par WhatsApp ou un coup de fil au 07 68 07 72 19, et le tarif vous parvient avant que l’équipe ne quitte Saint-Maurice.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_HOUILLES,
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
      titre: 'Chenilles processionnaires à Houilles (78800) : l’indispensable en 7 repères',
      points: [
        '**Deux calendriers** selon l’ARS : pins à surveiller de janvier à mai, chênes d’avril à juillet.',
        '**Zéro hectare de pinède selon l’IGN** : chaque nid se cherche dans un jardin, une cour ou une résidence.',
        '**Une ville aux deux tiers pavillonnaire** : le propriétaire voit le premier ses arbres et décide du retrait.',
        '**Échenillage** : 89 € TTC minimum, ou 149 € TTC si la perche s’impose ; devis pour le reste ([tous les prix](/tarifs/chenilles-processionnaires)).',
        '**Aucun insecticide** : colliers avant la descente, phéromones en été, nichoirs à mésanges.',
        '**Arbre public** (voirie, école, parc Charles-de-Gaulle) : mairie. **Arbre privé** : propriétaire, syndic ou bailleur.',
        '**Traitement garanti douze mois**, attestation fournie, équipe disponible 7j/7.',
      ],
    },
    barometre: 'Chaque mesure, date ou numéro de secours cité ici provient d’un organisme public (ARS, ministère de l’Agriculture, Santé.fr, Ville de Paris, IGN), avec son lien en fin de page. Les bons gestes de saison sont réunis dans [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Notre chantier de référence, filmé, a eu lieu à Versailles : un pin puis des cèdres débarrassés de leurs nids à la seule perche télescopique, nacelle inutile. Le cycle de l’espèce est retracé dans [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Échenillage et colliers : nos moyens de traitement contre les chenilles processionnaires dans les jardins de Houilles',
      intro: 'Pin caché derrière une haie, chêne de copropriété, cèdre devant une façade en meulière : la méthode change d’un arbre à l’autre, selon l’espèce, la date et la hauteur à atteindre.',
      items: [
        { t: 'L’échenillage, ou retrait des nids', x: 'Les nids sont tranchés ou détachés, à la main ou avec la perche télescopique, puis neutralisés sans dispersion. Le pin se traite l’hiver, idéalement quand la nuit a été froide (Wikipédia) ; le chêne, entre fin de printemps et début d’été. Le geste est décrit pas à pas dans [notre article sur le retrait manuel d’un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'L’écopiège', x: 'Cette collerette enserre le fût du pin et bloque les chenilles qui redescendent, bien avant le sol. Elle se fixe en fin d’hiver, sur tout arbre gardant des nids hors d’atteinte.' },
        { t: 'Les pièges à phéromones', x: 'Suspendus aux branches à la fin de l’été (l’ARS Auvergne-Rhône-Alpes conseille août), ils trompent les mâles ; moins de couples formés, moins de poches de soie l’hiver venu.' },
        { t: 'Les nichoirs et les chauves-souris', x: 'Mésanges et chauves-souris prélèvent, les unes des chenilles âgées, les autres des papillons nocturnes (Wikipédia). Utiles en appoint, elles ne dispensent pas de l’échenillage.' },
        { t: 'Nos refus', x: 'Pas de pulvérisation de Bacillus thuringiensis, produit phytosanitaire absent de notre offre. Nous ne jetons pas non plus un nid dans une poubelle ou un composteur sans l’avoir neutralisé.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi les Ovillois confient leurs arbres à notre société de lutte contre les chenilles processionnaires : 6 raisons',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Nid accessible : 89 € TTC minimum. Perche : 149 € TTC. Le reste : devis offert.' },
        { t: 'L’espèce identifiée avant le départ', x: 'Pin ou chêne, la date d’intervention et le matériel en dépendent : nous le précisons sur photo.' },
        { t: 'Des jardins voisins protégés', x: 'Sur des parcelles aussi rapprochées, aucun poil ne doit passer la haie : chaque nid est neutralisé sur place.' },
        { t: 'Une protection complète', x: 'Du premier au dernier nid, nos équipes restent sous combinaison, masque, lunettes et gants.' },
        { t: 'Un suivi d’une saison à l’autre', x: 'Le traitement ne s’arrête pas au retrait : collier, phéromones, nichoir et planning de l’hiver suivant.' },
        { t: 'Disponibles tous les jours', x: 'Soirées et week-ends inclus.' },
      ],
    },
    attente: {
      titre: 'Nid repéré à Houilles : les gestes à adopter avant notre passage',
      faire: [
        'Prendre la photo **à bonne distance**, arbre et nid dans le cadre.',
        'Éloigner **enfants, chiens et chats** du pied de l’arbre.',
        'Rentrer toute **lessive** étendue à proximité.',
        'Rincer la **récolte** du potager voisin.',
        'Passer en machine chaude (plus de 60 °C) les **habits** exposés.',
      ],
      eviter: [
        'Pousser une colonne de chenilles au **balai** ou à la tondeuse.',
        'Déloger le nid à l’eau ou à coups de **bâton**.',
        'Ramasser chenilles, cocons ou nids, **morts compris**.',
        'Porter les mains aux **yeux** après être passé dessous.',
        'Retourner la terre où une **colonie** s’est enfouie.',
      ],
      note: 'Le cycle complet, mois par mois : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Ce que coûte un traitement à Houilles tient à trois choses : l’espèce, le nombre de nids, leur altitude. Décrocher une poche de soie dans une cour du centre n’exige pas l’équipement nécessaire au sommet d’un grand pin. Nous le fixons sur photo, avant de nous déplacer.',
    garantie: {
      titre: 'Nids revenus dans un jardin de Houilles : notre garantie d’un an',
      paras: [
        'Une poche de soie réapparue dans un arbre traité n’est pas toujours le signe d’un raté : la femelle vole parfois plusieurs kilomètres pour pondre, et le jardin d’à côté peut nourrir sa propre colonie. Avant tout, nous cherchons l’origine du nouveau nid.',
        'Un arbre traité qui se couvre de nouveaux nids dans l’année : nous revenons constater et agir, suivant les termes du devis.',
      ],
    },
    pros: {
      titre: 'Résidences ovilloises : traitement des chenilles processionnaires pour syndics, bailleurs et écoles privées',
      intro: 'Selon Wikipédia, des immeubles de quatre à huit étages ont poussé au milieu des pavillons ovillois, dispersés sur toute la commune. Leurs gestionnaires peuvent nous confier une programmation annuelle.',
      items: [
        { t: 'Syndics de copropriété', x: 'Recensement des arbres colonisés, chiffrage pour chacun, traitement des espaces communs, attestation à présenter au conseil syndical.' },
        { t: 'Bailleurs sociaux', x: 'Interventions groupées sur les pelouses et allées des résidences, compte rendu transmis au gestionnaire.' },
        { t: 'Crèches, écoles privées, clubs', x: 'Visite calée avant janvier, quand les enfants sont absents ; aires de jeux en priorité.' },
        { t: 'Commerces et entreprises', x: 'Cours, parkings plantés, terrasses : calendrier sur douze mois, colliers et phéromones suivant les arbres.' },
      ],
    },
    prevention: {
      titre: 'Après notre traitement à Houilles : freiner le retour des chenilles processionnaires',
      items: [
        { t: 'Le comptage de décembre', x: 'Les abris d’hiver du pin sont formés et se voient bien : comptez-les et transmettez-nous la photo.' },
        { t: 'Le collier de février', x: 'Il barre la route aux colonnes venues des nids que la perche n’a pu atteindre.' },
        { t: 'Les phéromones d’août', x: 'Ils leurrent les papillons mâles et diminuent les pontes à venir.' },
        { t: 'Le nichoir d’automne', x: 'Installé avant le printemps, il fait venir les mésanges, grandes mangeuses de chenilles âgées.' },
        { t: 'Le bon arbre au bon endroit', x: 'Avant de planter un pin à côté d’une aire de jeux, demandez-nous conseil.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Houilles (78800) : intervention 7j/7, soirs compris',
      paras: [
        'Chenilles alignées contre la grille d’une école, poche de soie au-dessus du toboggan d’une résidence, chien qui a flairé une colonne : il s’agit d’**urgences**. Si quelqu’un a été touché, homme ou bête, appelez d’abord les secours (15, 112) ou le vétérinaire.',
        'Côté arbre, envoyez l’image par WhatsApp ou téléphonez au **07 68 07 72 19**. Notre **exterminateur de chenilles processionnaires** arrive à Houilles avec perche et protections ; le coût du traitement vous est annoncé par notre **société de lutte contre les chenilles processionnaires** avant son départ.',
      ],
    },
    mairieNote: 'Un nid repéré sur un arbre de voirie, de square, d’école publique ou du parc Charles-de-Gaulle se signale à la **mairie de Houilles**, qui fait respecter la réglementation sur son territoire. Il existe aussi, rappelle l’ARS, un dispositif national pour déclarer les nids.',
  },
}
export default fiche
