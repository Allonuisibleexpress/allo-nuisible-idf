// Chenilles processionnaires à Pontault-Combault : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (77373 : 39 096 habitants, 13,57 km², 2 880 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/pontault-combault.txt (Wikipédia : quatrième commune la plus peuplée de Seine-et-Marne après
// Meaux, Chelles et Melun ; 11 km du bois de Vincennes ; quatre cours d’eau dont le Morbras, affluent de la Marne, et le ru de la
// Longuiolle ; sept ZNIEFF de type 1 (dont Bois Saint-Martin, Boisements et friches du Plessis-Saint-Antoine, Mare aux Fougères, Mare
// des Sablières, Mares de la Garenne, Batterie des Grandes Friches, Parc de la Malnoue et bois de Célie) et une de type 2 (Bois
// Notre-Dame, Grosbois et de la Grange) ; occupation des sols 2018 : 46,6 % de zones urbanisées, 25,4 % de forêts, 14,7 % de zones
// industrielles, commerciales et réseaux, 10,9 % de terres arables, 1,5 % d’espaces verts artificialisés, 0,9 % de prairies ; forêt au
// sud (partie de la forêt de Notre-Dame) et au nord-ouest (un bout du bois Saint-Martin) ; quartiers (bourg de Pontault, Clos Dame
// Gille, Clos du Village, Pavé de Pontault sur la grande route historique de Paris, Combault, Val du Muguet, Bouquet de Pontault, l’Ocil,
// Village Anglais, Bois la Croix, Tourelles, Berchères, Hantes, Pontillault, Aubépine, la Montagne) ; 50,9 % de maisons, 48,6 %
// d’appartements, 60 % de propriétaires (61,8 % en Seine-et-Marne) en 2020 ; gare Émerainville - Pontault-Combault (RER E, 46 min
// jusqu’à Nanterre-La Folie, 15 min jusqu’à Tournan) ; Francilienne depuis le milieu des années 1980, N4 et A4 ; toponymie (Pontelz en
// 1079, petit pont sur le ru de Morbras ; Combault de cumba, « vallée » ; Berchères de bercheria, « bergerie ») ; fusion en 1839 ;
// premiers lotissements en 1904 face à la gare, Val du Muguet vendu à partir de 1910, lotissements « défectueux » viabilisés dans les
// années 1950 ; cité du Pré Saint-Martin (1954, 75 logements), « petit grand ensemble » de la fin des années 1960 avenue du
// Pré-Saint-Martin ; deux grandes zones pavillonnaires ; écoles (onze maternelles, dix élémentaires, collèges Jean-Moulin, Monthéty et
// Condorcet, lycée Camille-Claudel) ; Les Passerelles au sud (2010) ; ZI Pontillault et Le Pré Fusé ; église Saint-Denis, château de
// Combault devenu hôtel de ville, château Candalle devenu école), OpenStreetMap via infos.py (Les Jardins d’Aimé, parc de l’Hôtel de
// Ville), photos de infos.py, IGN BD Forêt V2 (0 ha de forêt de pins). Saint-Maurice : 14,5 km.
// Limitrophes confirmées par un dossier : La Queue-en-Brie (Wikipédia de La Queue-en-Brie), Le Plessis-Trévise (Wikipédia du
// Plessis-Trévise), Noisy-le-Grand (Wikipédia de Noisy, sans page chenilles). Pas de page chenilles Seine-et-Marne (vérifié avec
// infos.py) : aucun lien département.
// Photos : saint-denis-place, hdv-parc, lavoir, rue-pavillons, route-boisee (aucune page refondue de la ville n’existe).
// Écarté : personnes (maire de Combault, propriétaire du château, écrivain, sportifs), association et bailleur nommés, date et lieu de la
// fête franco-portugaise, essences des forêts et des conifères du parc de l’hôtel de ville (non données), emplacement du lac du Coq et de
// la route boisée (non donné), toute mesure préfectorale propre à la Seine-et-Marne (aucune source).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77373', 'Pontault-Combault')
const WIKI_PC = wiki('Pontault-Combault', 'occupation des sols, forêts, cours d’eau, quartiers, lotissements, logement, transports, toponymie, écoles')
const WIKI_LQB = wiki('La Queue-en-Brie', 'communes limitrophes, dont Pontault-Combault')
const WIKI_LPT = wiki('Le Plessis-Trévise', 'communes limitrophes, dont Pontault-Combault')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Un quart du territoire couvert de bois, deux anciens villages réunis en 1839, une mosaïque de pavillons nés des lotissements du XXe siècle et le Morbras qui coule sous un lavoir : à Pontault-Combault, les processionnaires du pin et du chêne ont l’embarras du choix. Sur photo, nous désignons l’espèce ; sur place, nous décrochons et détruisons les nids, puis nous ceinturons les troncs. Pas une goutte d’insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Pontault-Combault (77340) : pavillons, bois et vallée du Morbras',
    paras: [
      'Quatrième ville de Seine-et-Marne par la population, derrière Meaux, Chelles et Melun (Wikipédia), Pontault-Combault abrite **39 096 habitants** sur **13,57 km²**, à raison de **2 880 personnes par kilomètre carré** (geo.api.gouv.fr). Deux villages l’ont formée en 1839 : Pontault, dont le nom évoquait un petit pont jeté sur le ru de **Morbras**, et Combault, issu du gaulois cumba, la « vallée ». Onze kilomètres seulement la séparent du bois de Vincennes.',
      'Wikipédia chiffre les **forêts** à **25,4 %** du sol communal en 2018 : une portion de la **forêt de Notre-Dame** au sud, un fragment du **bois Saint-Martin** au nord-ouest. Pourtant, sur la carte forestière de l’IGN (BD Forêt), la commune ne possède pas un hectare de pinède. Les colonies du pin s’installent donc sur des résineux plantés à l’unité, au fond d’un jardin, dans une résidence, un parc ou le long d’une rue. Ce choix n’a rien d’un hasard : d’après le ministère de l’Agriculture, la femelle se guide sur les silhouettes d’arbres découpées sur fond clair, si bien que les nids se groupent sur les sujets isolés et en bordure de bois. La processionnaire du chêne ne mange, elle, que du chêne.',
      'Avant de quitter **Saint-Maurice** (14,5 km), notre **société de lutte contre les chenilles processionnaires** règle une seule question, photo à l’écran : aiguilles ou feuilles lobées ? Mois d’intervention, outillage et coût du traitement en découlent, avec un premier palier à **89 € TTC** pour un nid que la main atteint ([nos interventions chenilles](/services/chenilles-processionnaires)). Les mêmes arbres et haies pontellois hébergent parfois des [guêpes à Pontault-Combault](/destruction-nid-guepes/pontault-combault) ou des [frelons à Pontault-Combault](/destruction-nid-frelon/pontault-combault), que nous délogeons aussi.',
    ],
  },
  chiffres: [
    { valeur: '25,4 %', texte: 'du sol pontellois était boisé en 2018 d’après Wikipédia, entre la forêt de Notre-Dame au sud et le bois Saint-Martin au nord-ouest : des kilomètres de lisières face aux jardins.', source: WIKI_PC },
    { valeur: '0 ha', texte: 'classé en forêt de pins par l’IGN à Pontault-Combault : la chenille du pin se contente ici de résineux plantés un à un.', source: IGN_BDFORET },
    { valeur: '50,9 %', texte: 'de maisons individuelles dans le parc de logements de 2020 (Wikipédia) : un pin ou un chêne de jardin est l’affaire de son propriétaire.', source: WIKI_PC },
    { valeur: 'Quelques km', texte: 'peuvent séparer l’arbre natal d’une femelle de la processionnaire du pin de celui où elle pondra, selon le ministère de l’Agriculture.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Pontault-Combault : du bourg au Morbras, cinq paysages à inspecter',
    intro: 'Wikipédia énumère une quinzaine de quartiers, du bourg de Pontault aux Berchères, du Val du Muguet au Village Anglais ; OpenStreetMap ajoute le parc de l’Hôtel de Ville et Les Jardins d’Aimé. Une processionnaire ignore ces noms : il lui faut un arbre seul et ensoleillé. Cinq paysages pontellois à parcourir des yeux.',
    zones: [
      {
        nom: 'Le bourg de Pontault, à l’ombre du clocher Saint-Denis',
        texte: 'Le noyau ancien se reconnaît à l’**église Saint-Denis**, dont Wikipédia signale l’énorme cloche baptisée sainte Marie. Autour, des toits serrés, des cours et des jardins clos. Un résineux qui dépasse des toitures, plein sud, se voit de loin pour une femelle du pin en quête d’un site de ponte, l’été ; en hiver, ses boules de soie se repèrent depuis la chaussée. Au printemps, les chenilles qui en descendent fouillent la terre meuble au pied des murs.',
        photo: photoVille('pontault-combault', 'saint-denis-place.jpg', 'Clocher de l’église Saint-Denis émergeant des toits du bourg de Pontault', 'Le **clocher Saint-Denis** domine le bourg : un pin qui dépasse des toits voisins se surveille en décembre, poches comprises.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Denis_-_Pontault-Combault_%28FR77%29_-_2023-09-30_-_3.jpg'),
      },
      {
        nom: 'Combault : le château devenu hôtel de ville et sa pelouse',
        texte: 'Le **château de Combault**, à l’intérieur remanié en 1970, abrite l’hôtel de ville (Wikipédia), et OpenStreetMap recense le **parc de l’Hôtel de Ville**. Sur la photo, des conifères bordent la pelouse. S’il s’y trouve des pins ou des cèdres, ce sont des hôtes possibles : l’ARS Île-de-France nomme pins noirs, sylvestres, maritimes et, plus rarement, cèdres. Sur un arbre communal, le nid se signale en mairie ; ses agents, formés et équipés, s’en chargent.',
        photo: photoVille('pontault-combault', 'hdv-parc.jpg', 'Ancien château de Combault devenu hôtel de ville, au bout d’une pelouse encadrée de conifères', 'Les **conifères du parc de l’hôtel de ville** : un nid sur un arbre communal se signale aux services municipaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Pontault-Combault_%28FR77%29_-_2023-08-10_-_1.jpg'),
      },
      {
        nom: 'Le Morbras et son lavoir, le petit pont qui a nommé la ville',
        texte: 'Affluent de la Marne, le **Morbras** traverse la commune avec le ru de la Longuiolle et deux autres cours d’eau (Wikipédia). Son vieux lavoir couvert rappelle l’étymologie de Pontault, « petit pont » sur ce ru. Ses berges végétalisées dessinent un couloir de promenade. Qu’un chêne riverain porte en mai ou juin une nappe soyeuse contre son tronc, et ses poils peuvent partir au loin : Wikipédia parle de plusieurs dizaines à centaines de mètres portés par l’air.',
        photo: photoVille('pontault-combault', 'lavoir.jpg', 'Lavoir couvert au bord du Morbras, à Pontault-Combault', 'Le **lavoir sur le Morbras** : au printemps, sur les berges boisées, on lève les yeux vers les troncs avant toute halte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Pontellois_-_Pontault-Combault_%28FR77%29_-_2023-09-30_-_1.jpg'),
      },
      {
        nom: 'Les grandes zones pavillonnaires, du Val du Muguet au Village Anglais',
        texte: 'Les premiers lotissements ont été vendus en 1904 face à la gare ; le Val du Muguet a suivi à partir de 1910, puis le Bouquet de Pontault entre les deux guerres. Viabilisés pour l’essentiel dans les années 1950, ces quartiers ont été complétés par deux grandes zones de pavillons (Wikipédia). Portails, haies, jeunes arbres de rue, résineux de fond de jardin : le pin isolé y trouve sa place, et une colonie descendue d’un terrain peut s’enfouir dans le massif d’à côté.',
        photo: photoVille('pontault-combault', 'rue-pavillons.jpg', 'Pavillons à portails de fer forgé et jeunes arbres le long d’une rue de Pontault-Combault', 'Une **rue de pavillons** pontelloise : jardins mitoyens, donc surveillance partagée, d’une haie à l’autre.', 'AirScott', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pontault-Combault_-_02.jpg'),
      },
      {
        nom: 'Les lisières de la forêt de Notre-Dame et du bois Saint-Martin',
        texte: 'Au sud, la commune englobe une partie de la **forêt de Notre-Dame**, incluse dans une ZNIEFF de type 2 qui couvre aussi Grosbois et la Grange ; au nord-ouest, un bout du **bois Saint-Martin**, lui-même classé en ZNIEFF de type 1 (Wikipédia). Le ministère de l’Agriculture l’a constaté : les colonies du pin se massent sur les lisières. Les jardins adossés à ces bois s’inspectent en priorité ; dans le bois lui-même, on signale le nid sans s’en approcher.',
        photo: photoVille('pontault-combault', 'route-boisee.jpg', 'Route étroite bordée de deux lisières boisées, troncs débités sur le bas-côté, à Pontault-Combault', 'Une **route entre deux lisières** pontelloises : les arbres de bordure, en plein soleil, sont ceux que visent les femelles du pin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_D51_-_Pontault-Combault_(FR77)_-_2023-09-30_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Aiguilles ou feuilles lobées : quatre photos pour démasquer les chenilles processionnaires de Pontault-Combault',
    intro: 'Regardez d’abord l’arbre, ensuite l’insecte. Des aiguilles trahissent l’espèce du pin, dont la saison dangereuse court de janvier à mai ; des feuilles lobées, sa cousine du chêne, à surveiller d’avril à juillet selon l’agence régionale de santé. Chacune a son propre traitement. Autre bestiole à identifier ? Utilisez notre [outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Le cortège à ras de terre des chenilles du pin',
        texte: 'Robe brunâtre maculée de rougeâtre, pelage dense, taille plafonnée à **40 mm** d’après l’agence régionale. Quatre à huit mois et cinq mues plus tard, la colonie abandonne l’arbre en ruban serré, gagne un sol chaud et meuble et s’y enterre de quelques centimètres (ministère de l’Agriculture) ; la chrysalide peut y patienter une année supplémentaire. Le cycle de bout en bout : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
        photo: { ...PH_PROCESSION, legende: 'Un **cortège de chenilles du pin** au sol : à Pontault, on peut le croiser en mars sur l’allée d’un pavillon ou en bord de lisière.' },
      },
      {
        nom: 'La boule blanche suspendue aux aiguilles',
        texte: 'Tissée dès que les nuits fraîchissent, en **novembre** (Wikipédia), tournée vers le soleil, elle abrite à l’éclosion quelque 200 jeunes chenilles (ministère de l’Agriculture), perchées au bout d’un rameau ensoleillé. Les soies urticantes poussent au troisième stade, six semaines environ après la naissance (Wikipédia) ; désertée, la boule reste à ne pas toucher.',
        photo: { ...PH_NID_PIN, legende: 'Une **boule de soie au bout des aiguilles** : dans un jardin pontellois, elle se repère le mieux quand les arbres voisins ont perdu leurs feuilles.' },
      },
      {
        nom: 'La masse grouillante du chêne sur son tissu de soie',
        texte: 'Teinte jaunâtre, trait sombre le long du dos, jusqu’à **50 mm** selon l’agence régionale : celle-ci ne se nourrit que de chêne. Des **centaines** d’individus par nid, dit Wikipédia, tapissent le fût ou les charpentières d’une toile épaisse. La nymphose se déroule dans ce nid en juin, et une pullulation peut se prolonger quatre ou cinq saisons.',
        photo: { ...PH_CHENE_NID, legende: 'Une **masse de chenilles du chêne** sur son nid : à Pontault, un chêne de jardin, de résidence ou de bord de Morbras se regarde d’avril à juillet.' },
      },
      {
        nom: 'La traversée du tronc par les chenilles du chêne',
        texte: 'Ces files sillonnent l’écorce de mai à la mi-juillet (Ville de Paris) sans jamais s’enfouir (ARS Auvergne-Rhône-Alpes). Le danger voyage dans l’air, à partir des nids comme des processions. Déposés en juillet, les œufs passent l’hiver sur l’arbre et n’éclosent qu’au printemps (Wikipédia).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **traversée de tronc** par les chenilles du chêne : au bord de la forêt de Notre-Dame, les rafales de juin poussent leurs poils vers les jardins.' },
      },
    ],
  },
  local: {
    titre: 'Pontault-Combault et les chenilles processionnaires : saisons, écoles, forêts, chiens et chevaux',
    paras: [
      'Une année pontelloise, lue à travers le calendrier régional de santé. En **novembre**, les jeunes colonies du pin s’emmitouflent dans leur soie. De **janvier à mai**, on se méfie des pins, et les files touchent terre entre février et avril (agence de santé d’Auvergne-Rhône-Alpes). D’**avril à juillet**, les chênes prennent la suite, surtout en bordure de forêt et le long du Morbras. En plein été, de la **fin juin à la mi-août**, vient le tour des papillons du pin, qui pondent par paquets de 150 à 220 œufs (Wikipédia). Notre traitement colle à cette succession : échenillage hivernal, colliers avant la sortie des files, toiles du chêne retirées aux beaux jours.',
      'Côté écoles, Wikipédia dénombre onze maternelles, dix élémentaires, trois collèges (Jean-Moulin, Monthéty, Condorcet) et le lycée Camille-Claudel ; le château Candalle lui-même héberge une école. Répondant à une question écrite au Sénat, le ministère de la Santé admet que la destruction des nids puisse être imposée dans une cour d’école quand l’effet sur la santé est manifeste. Aux écoliers, une seule phrase à retenir : on ne ramasse aucune chenille. Aux plus grands, l’ARS demande en plus de garder les doigts loin des yeux après une sortie sous les arbres.',
      'Chemins de la forêt de Notre-Dame, berges du Morbras, abords du bois Saint-Martin : les chiens y fouillent l’herbe là où passent les files. L’ARS Île-de-France range chiens, chats et chevaux parmi les animaux en danger, langue et muqueuses pouvant se nécroser. Bave qui coule, langue qui enfle, souffle court : la préfecture des Yvelines décrit ces signaux et veut le chien en laisse près des arbres colonisés. Gants, aucun frottement, vétérinaire ; sinon, deux centres antipoison vétérinaires (8 h 30 à minuit, tous les jours) : **02 40 68 77 40** et **04 78 87 10 40**.',
      'Rien n’est figé d’une année à l’autre. Pour l’espèce du pin, le ministère de l’Agriculture décrit des flambées d’un à trois ans entre deux accalmies de cinq à huit ans, et rappelle qu’aucune méthode ne bloque un retour. L’espèce du chêne, d’après Wikipédia, peut proliférer quatre ou cinq ans à la suite. Les Yvelines en ont fait l’expérience fin mai 2026 : la préfecture a dû interdire au public un pan de la forêt de Rambouillet, envahi par celles du chêne. Avec un quart de son territoire boisé, Pontault gagne à refaire le tour de ses lisières à chaque printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Pontault-Combault (77340) : quatre étapes, de la photo au suivi annuel',
    etapes: [
      { t: 'La photo, l’espèce, le prix', x: 'Deux images envoyées par WhatsApp, prises sans approcher : l’arbre en pied, puis le nid en gros plan. Nous en tirons l’espèce, le compte des nids, leur hauteur et le passage jusqu’au terrain, et vous connaissez aussitôt le tarif : **dès 89 € TTC** si le nid se décroche à la main, **149 € TTC** s’il faut la perche télescopique ; nacelle, copropriété et séries d’arbres passent **sur devis**.' },
      { t: 'Le retrait des nids, en tenue fermée', x: 'Combinaison, gants, masque, lunettes : ainsi équipé, notre technicien sectionne la branche chargée de soie ou décolle la plaque du chêne, puis la détruit de manière sécurisée, sans libérer de poils. L’hiver convient au pin, avant que les files ne quittent l’arbre ; le chêne se traite entre printemps et été.' },
      { t: 'L’écopiège et les phéromones', x: 'Un nid de pin trop haut ? Avant la descente, nous fixons un **écopiège** sur le tronc ; la collerette dirige la file dans un sac de terre. À la belle saison, nos **pièges à phéromones** attirent puis piègent les mâles : les pontes reculent.' },
      { t: 'Le suivi et la garantie', x: 'Vous gardez un calendrier de l’an prochain, nos conseils pour accrocher des **nichoirs à mésanges** et pour choisir les arbres à planter. Le **traitement** est couvert **un an** ; une attestation écrite part chez le syndic ou le bailleur qui la souhaite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Pontault-Combault (77340) : cinq situations pontelloises',
    cas: [
      { t: 'Deux nids au sommet d’un pin de jardin, côté forêt', x: 'Janvier, dans un pavillon voisin de la lisière : deux boules blanches luisent à la cime du pin. Les colonies dorment encore à l’intérieur, c’est la période indiquée pour la perche. Les poches sont détruites sur place sans dispersion, puis un collier complète le traitement avant mars si une branche résiste. Tarif : 149 € TTC le nid perché, devis pour deux.' },
      { t: 'Une procession dans la cour d’une école privée', x: 'Mars : une file traverse la cour vers un massif. Les enfants rentrent, personne ne balaie, la direction photographie de loin et nous appelle. Le traitement vise ensuite l’arbre d’origine : nids encore accrochés retirés, tronc doté d’un écopiège pour l’an prochain, massif fermé aux récréations quelque temps.' },
      { t: 'Un chêne couvert de soie dans une résidence près de la gare', x: 'Juin, à deux pas de la gare Émerainville - Pontault-Combault : un locataire remarque une plaque soyeuse sur le chêne qui ombrage le parking. Il prévient le bailleur par écrit, photo datée ; à lui de nous commander l’**élimination des nids**, puis de classer l’attestation. Pour un chêne géant coincé entre deux bâtiments, la nacelle s’impose, sur devis.' },
      { t: 'Le chien qui revient de la forêt la gueule enflée', x: 'Une **urgence** vétérinaire avant tout : gants, aucun frottement sur la langue, vétérinaire tout de suite. Nous n’intervenons qu’après, sur les arbres de votre terrain. Dans la forêt de Notre-Dame ou le bois Saint-Martin, un nid se signale à la mairie, à distance.' },
      { t: 'Un vieux nid dans un conifère de la zone d’activités', x: 'Sur un parking de la ZI Pontillault ou du Pré Fusé, un gestionnaire repère une poche grise, vide en apparence. Or ses poils piquent encore des années après, avertit l’ARS : nous l’ôtons en tenue complète, puis nous proposons un planning annuel de traitement pour les arbres du site.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Pontault-Combault : mairie, propriétaire, syndic ou bailleur, qui intervient ?',
    paras: [
      'Depuis un décret du **25 avril 2022** (n° 2022-686), pin et chêne processionnaires figurent dans la liste réglementaire des espèces nuisibles à la santé humaine (article D. 1338-1, code de la santé publique). Là où elles sont présentes, il revient au **préfet** de fixer par arrêté prévention et lutte (article R. 1338-4) ; à l’échelle de la commune, le **maire** fait respecter ces règles et peut désigner des référents (article R. 1338-8). Espèces indigènes, rappelle l’ARS Île-de-France : le but est de contenir le risque, non d’éradiquer ces insectes.',
      'À Pontault-Combault, arbres de voirie, cours des écoles publiques et parcs communaux, celui de l’Hôtel de Ville compris, sont l’affaire de la commune et de ses agents formés et équipés. Un arbre privé relève, d’après l’ARS, d’une entreprise spécialisée. Six ménages sur dix (**60 %** en 2020, contre 61,8 % en Seine-et-Marne selon Wikipédia) possèdent leur logement : c’est donc en général le propriétaire du pavillon qui commande puis règle le **traitement** de ses arbres.',
      'Les appartements représentaient **48,6 %** des logements en 2020 : leurs arbres dépendent du **syndic** ou du bailleur, qui décide pour les espaces communs. Dans le Val-de-Marne voisin, Fresnes a franchi un pas de plus par un arrêté municipal (n° 2026-206, 30 juin 2026) : surveillance régulière à la charge des propriétaires, syndics et bailleurs, puis recours à une entreprise spécialisée si l’infestation présente un risque. Ce texte ne s’applique qu’à **Fresnes** ; la mairie de Pontault vous dira ce qu’il en est chez elle.',
    ],
  },
  faq: [
    { q: 'Pontault-Combault : combien pour enlever un nid de chenilles processionnaires ?', a: 'Atteignable sans matériel, le nid coûte **dès 89 € TTC**. Haut perché, décroché à la perche télescopique : **149 € TTC**. Grand arbre à la nacelle, nids multiples, copropriété : **devis** gratuit, transmis avant tout déplacement ([les prix chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon pavillon touche la forêt de Notre-Dame : suis-je plus exposé ?', a: 'Votre jardin forme une lisière, l’endroit où les colonies du pin se regroupent selon le ministère de l’Agriculture. Passez vos pins en revue en décembre, nids d’hiver bien visibles, et vos chênes dès le mois d’avril. Les arbres de la forêt ne relèvent pas de vous : signalez-les en mairie.' },
    { q: 'Le quart de la ville est boisé, mais l’IGN ne compte aucune forêt de pins : comment est-ce possible ?', a: 'Les bois pontellois ne sont pas classés en forêts de pins dans la BD Forêt de l’IGN, mais la processionnaire se contente d’un pin isolé. Jardins, résidences et parcs en fournissent, et une femelle franchit au besoin quelques kilomètres jusqu’à son arbre (ministère de l’Agriculture).' },
    { q: 'J’habite près du bois Saint-Martin, au nord-ouest : que surveiller ?', a: 'Les arbres de bordure et ceux de votre terrain : de janvier à mai, les boules de soie au bout des rameaux de pin ; d’avril à juillet, les plaques collées aux troncs de chêne. Pas de flânerie sous un arbre colonisé, et le chien tenu en laisse.' },
    { q: 'Un nid dans le parc de l’Hôtel de Ville : à qui le signaler ?', a: 'Aux services de la mairie, en précisant quel arbre et en joignant une image. Les arbres communaux sont confiés à des agents équipés, prévoit l’ARS Île-de-France. En attendant, les enfants changent de pelouse.' },
    { q: 'Je me promène le long du Morbras ou en forêt : quelles précautions ?', a: 'D’avril à juillet, levez les yeux vers les troncs : une plaque de soie trahit un nid de chêne, dont les poils voyagent au vent. De janvier à mai, gare aux files au sol sous les pins. Manches longues, pas de pause sous un arbre infesté, douche au retour en cas de doute.' },
    { q: 'Mon enfant est scolarisé à Jacques-Dubus ou à Émile-Pajot : que faire si un pin borde la cour ?', a: 'Informez la direction de l’école puis la mairie, avec une image. Un arbre d’école publique est communal, c’est donc la ville qui décide de son traitement ; la réponse ministérielle au Sénat admet que la destruction des nids y soit imposée.' },
    { q: 'Notre entreprise est installée dans la ZI Pontillault : proposez-vous un contrat ?', a: 'Oui, un traitement planifié sur l’année : inventaire des pins et des chênes du site, retrait des nids en saison, écopièges, pièges à phéromones, attestation à chaque passage. Le devis se monte arbre par arbre, et nous pouvons venir hors des heures d’activité.' },
    { q: 'J’habite une résidence près de la gare du RER E : qui paie le retrait des nids ?', a: 'Le **syndic** si l’immeuble est en copropriété, le bailleur s’il s’agit d’un logement social. Adressez au gestionnaire un courrier accompagné d’une image datée. L’attestation que nous lui remettons ensuite peut être affichée dans le hall.' },
    { q: 'Mon potager se trouve sous un pin infesté : puis-je manger mes légumes ?', a: 'Lavez-les soigneusement : c’est la consigne de l’ARS Île-de-France pour les fruits et légumes cultivés près d’arbres colonisés, avec celle de ne pas étendre le linge dehors. Jardinez ganté, car une terre où une colonie s’est enfouie garde des poils.' },
    { q: 'Mon cheval pâture près d’une lisière : y a-t-il un risque ?', a: 'Oui : les chevaux figurent parmi les animaux touchés selon l’ARS Île-de-France, langue et muqueuses en première ligne. Écartez-le des pins au premier semestre et des chênes entre avril et juillet ; un museau qui gonfle justifie un appel au vétérinaire.' },
    { q: 'Comment se manifeste une réaction aux poils ?', a: 'Éruption, démangeaisons ou urticaire sur la peau, conjonctivite aux yeux, toux et gêne dans les voies respiratoires (ARS Île-de-France). L’agence d’Auvergne-Rhône-Alpes précise que les boutons sortent en une à douze heures et durent parfois 10 à 18 jours. Ruban adhésif, douche, linge à plus de 60 °C.' },
    { q: 'Les poils peuvent-ils m’atteindre sans que je touche une chenille ?', a: 'Oui : portées par le vent, les soies agissent à distance, explique Santé.fr. Pour l’espèce du chêne, Wikipédia évoque des dizaines voire des centaines de mètres. Près d’un arbre colonisé, fenêtres closes et linge à l’abri quand il y a du vent.' },
    { q: 'Puis-je jeter un nid tombé au sol avec les déchets verts ?', a: 'Surtout pas. Nids et cocons, même morts, ne se touchent pas (préfecture des Yvelines) ; leurs poils restent actifs des années (ARS Île-de-France). Écartez enfants et animaux, puis faites-le enlever par un professionnel équipé.' },
    { q: 'Quand installer des pièges à phéromones dans un jardin pontellois ?', a: 'En août, autour des arbres, selon l’agence de santé d’Auvergne-Rhône-Alpes, soit au cœur du vol des papillons du pin, que le ministère de l’Agriculture situe entre fin juin et mi-août. Les mâles s’y font prendre ; les nids déjà tissés, eux, restent à décrocher.' },
    { q: 'Utilisez-vous un produit contre les chenilles ?', a: 'Aucun. Le Bacillus thuringiensis, qui s’applique sur les jeunes chenilles avant qu’elles ne sortent en procession, est un produit phytosanitaire, absent de notre catalogue. Chez nous, le traitement passe par la perche, le collier, le leurre et le nichoir.' },
    { q: 'Mésanges et chauves-souris peuvent-elles limiter les chenilles ?', a: 'Un peu. Jusqu’à 500 chenilles avalées par jour pour une seule mésange, estime la Ville de Paris ; Wikipédia cite une expérience menée en Belgique avec un nichoir tous les 30 mètres. La chauve-souris, elle, chasse les papillons. Ces auxiliaires accompagnent l’échenillage sans le remplacer.' },
    { q: 'Quels numéros composer en Île-de-France après un contact ?', a: 'Détresse respiratoire ou allergie sévère : **15** ou **112** ; **114** pour une personne sourde ou malentendante. Symptômes plus légers : votre médecin, ou le centre antipoison (**01 40 05 48 48**). Côté animaux, vétérinaire d’abord.' },
    { q: 'Intervenez-vous dans les communes voisines de Pontault-Combault ?', a: 'Oui. Côté Val-de-Marne, deux communes limitrophes ont leur page : [La Queue-en-Brie](/chenilles-processionnaires/la-queue-en-brie) et [Le Plessis-Trévise](/chenilles-processionnaires/le-plessis-trevise). Noisy-le-Grand, autre voisine directe, fait aussi partie de notre secteur.' },
    { q: 'Pouvez-vous venir en urgence à Pontault-Combault un soir ou un week-end ?', a: 'Oui, aucun jour n’est fermé chez nous, soirées et week-ends inclus. Nid suspendu au-dessus d’une aire de jeux, file au pied d’une école, animal exposé : votre appel passe en **urgence**. Photo par WhatsApp ou 07 68 07 72 19 ; le montant vous est donné avant que nous partions.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_PC,
    WIKI_LQB,
    WIKI_LPT,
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
      titre: 'Chenilles processionnaires à Pontault-Combault (77340) : ce qu’il faut retenir',
      points: [
        '**Calendrier régional** : prudence côté pins entre janvier et mai, côté chênes entre avril et juillet.',
        '**Un quart de bois** sur la commune, mais zéro forêt de pins pour l’IGN : les nids se logent sur des arbres isolés et en lisière.',
        '**Forêt de Notre-Dame, bois Saint-Martin, Morbras** : les jardins qui les bordent passent en premier.',
        '**Prix** : dès 89 € TTC à hauteur de main, 149 € TTC à la perche, devis pour une nacelle ou une résidence ([tarifs](/tarifs/chenilles-processionnaires)).',
        '**Mécanique avant tout** : nids décrochés, colliers, leurres, nichoirs.',
        '**Arbres communaux** : la mairie. **Arbres privés** : leur propriétaire, le syndic ou le bailleur.',
        '**Couverture d’un an**, justificatif pour les gestionnaires, 14,5 km depuis Saint-Maurice, 7j/7.',
      ],
    },
    barometre: 'Nos sources tiennent en deux familles. Pour la biologie et la santé : Wikipédia, la Ville de Paris, Santé.fr, le ministère de l’Agriculture et deux agences régionales de santé. Pour Pontault-Combault : Wikipédia, OpenStreetMap, IGN, geo.api.gouv.fr. Pour approfondir le cas du chêne : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
    interventionNote: 'Sur la vidéo tournée à Versailles, la perche télescopique suffit : nos techniciens dégarnissent un pin puis plusieurs cèdres sans quitter le sol, nacelle inutile. Pour préparer chaque saison : [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    methodes: {
      titre: 'Chenilles processionnaires à Pontault-Combault : retrait des nids, écopièges et phéromones',
      intro: 'Pin de lisière, chêne du Morbras, conifère de parking : à Pontault, chaque arbre appelle son geste, selon l’espèce, la saison, la hauteur des nids et l’accès.',
      items: [
        { t: 'Le retrait des nids', x: 'Chaque nid, saisi à la main ou au crochet de la perche, est coupé puis détruit de façon sécurisée. Wikipédia recommande d’écheniller les pins l’hiver, au lendemain d’une nuit froide ; dans les lieux ouverts au public, les toiles du chêne s’enlèvent vers la fin du printemps.' },
        { t: 'Le collier écopiège', x: 'Sa collerette fait le tour du fût et canalise vers un sac de terre la file qui descend. Fin février, quand la perche n’atteint pas un nid, c’est lui qui prend le relais.' },
        { t: 'Les pièges à phéromones', x: 'Accrochés l’été à proximité des arbres, ils leurrent les papillons mâles, ce qui réduit le nombre de couples.' },
        { t: 'Nichoirs et gîtes', x: 'Mésanges contre chenilles, chauves-souris contre papillons : un renfort pour les jardins adossés aux bois, jamais un substitut.' },
        { t: 'Hors de notre offre', x: 'Le Bacillus thuringiensis, produit phytosanitaire. Et nous ne laissons jamais un nid retiré traîner au sol.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que les Pontellois trouvent chez notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le tarif sur photo', x: 'À partir de 89 € TTC pour un nid bas, 149 € TTC pour un nid haut, devis offert pour le reste.' },
        { t: 'L’espèce d’abord', x: 'Pin ou chêne : saison et geste suivent.' },
        { t: 'Des poils confinés', x: 'Chaque poche décrochée est détruite sans s’éparpiller.' },
        { t: 'Des intervenants couverts', x: 'Combinaison, gants, masque, lunettes : la panoplie complète.' },
        { t: 'Une vision annuelle', x: 'Planning, colliers, leurres, nichoirs.' },
        { t: 'Depuis Saint-Maurice', x: '14,5 km jusqu’à Pontault, tous les jours.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Pontault-Combault : les bons réflexes face aux chenilles',
      faire: [
        'Prendre l’arbre en photo **sans s’en approcher**.',
        'Tenir **petits et animaux** hors de portée.',
        'Mettre à l’abri le **linge** étendu non loin.',
        'Rincer les **récoltes** du potager voisin.',
        'Passer en machine chaude (60 °C et plus) la **tenue** portée au jardin.',
      ],
      eviter: [
        'Repousser une file au **balai** ou à la tondeuse.',
        'Déloger le nid à coups de **bâton** ou de jet.',
        'Ramasser une chenille ou un cocon, **même sec**.',
        'Porter la main aux **yeux** en rentrant.',
        'Laisser le chien **flairer** autour du tronc.',
      ],
      note: 'Comment un professionnel détache une toile de chêne de son tronc : notre article [nid de processionnaire du chêne, retrait manuel](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    },
    tarifsIntro: 'Quatre critères font le coût d’un traitement à Pontault-Combault : espèce, compte des nids, hauteur et accès. Un pin de lisière au fond d’un grand terrain mobilise d’autres moyens qu’un arbre bas dans une rue de pavillons. Le tarif est donné sur photo.',
    garantie: {
      titre: 'Pontault-Combault : un an de garantie si les nids reviennent',
      paras: [
        'Un nid neuf sur un arbre déjà traité ne trahit pas forcément un travail raté : la femelle arrive parfois de plusieurs kilomètres, et un quart de la commune est boisé. Avant tout, nous retraçons le chemin de la colonie.',
        'Douze mois durant, toute réapparition sur les arbres traités nous ramène chez vous, pour un constat puis une intervention aux conditions écrites du devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, entreprises : le traitement des chenilles processionnaires sur les sites de Pontault-Combault',
      intro: 'Résidences, zones d’activités, établissements privés : à Pontault, une partie des arbres dépend d’un gestionnaire. Avec eux, nous raisonnons sur douze mois.',
      items: [
        { t: 'Syndics de copropriété', x: 'Relevé des arbres concernés, chiffrage individuel, retrait dans les espaces communs, justificatif écrit.' },
        { t: 'Bailleurs sociaux', x: 'Tournées groupées sur les espaces verts des résidences, une preuve par adresse.' },
        { t: 'Écoles privées et crèches', x: 'Une visite en décembre pour les pins, une autre en mars pour les chênes, sans enfants sur place.' },
        { t: 'ZI Pontillault et Pré Fusé', x: 'Parkings et abords arborés : planning annuel, colliers, leurres.' },
      ],
    },
    prevention: {
      titre: 'Pontault-Combault : moins de chenilles processionnaires l’hiver prochain, en cinq rendez-vous',
      items: [
        { t: 'Décembre, la revue des cimes', x: 'Les poches d’hiver ressortent sur le ciel, faciles à compter depuis le jardin.' },
        { t: 'Février, le collier', x: 'Il complète le traitement en arrêtant les files des nids restés trop hauts.' },
        { t: 'Été, le leurre', x: 'Moins de mâles libres, donc moins d’œufs.' },
        { t: 'Automne, le nichoir', x: 'Posé tôt, il sera occupé par les mésanges au printemps.' },
        { t: 'À la plantation, l’emplacement', x: 'Pins, cèdres et chênes à bonne distance des terrasses et des jeux.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Pontault-Combault (77340) : une intervention rapide, 7j/7',
      paras: [
        'File de chenilles le long d’une école, poche de soie au-dessus d’un bac à sable, chien de retour de la forêt la bave aux lèvres : chaque scène appelle une réponse d’**urgence**. Si quelqu’un étouffe ou réagit violemment, le 15 ou le 112 d’abord.',
        'Pour l’arbre, une image sur WhatsApp ou un coup de fil au **07 68 07 72 19** suffit : notre **société de lutte contre les chenilles processionnaires** vous chiffre le traitement dans la foulée ; l’**exterminateur de chenilles processionnaires** quitte alors Saint-Maurice pour Pontault, perche télescopique et combinaison chargées.',
      ],
    },
    mairieNote: 'À Pontault-Combault, sur un arbre de voirie, de parc communal ou d’école publique, les nids se déclarent auprès de la **mairie**, garante des mesures de lutte sur son territoire. L’ARS Île-de-France fait aussi mention d’un dispositif de signalement à l’échelle nationale.',
  },
}
export default fiche
