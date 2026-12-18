// Chenilles processionnaires au Perreux-sur-Marne : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94058 : 35 260 habitants, 3,96 km², 8 904 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/le-perreux-sur-marne.txt (Wikipédia : lit de la Marne à l’est et au sud, 29,1 % de
// maisons et 70 % d’appartements en 2023, 10,94 % de logements sociaux en 2019, Parc du Perreux (lotissement d’une centaine de
// pavillons sur le domaine de l’ancien château, une aile subsiste, entrée des voitures régulée), gare de Nogent - Le Perreux
// à l’ouest du centre-ville en limite avec Nogent, quartier des Joncs-Marins au nord-est, six maternelles, six primaires, deux
// collèges, un lycée et des écoles privées, label « trois fleurs » en 2026, toponymie Petrosa (sol pierreux)), OpenStreetMap
// via infos.py (île des Loups, parc du Saut du Loup, parc des Cités Unies), photos de infos.py, IGN BD Forêt V2 (0 ha de forêt
// de pins). Saint-Maurice : 5,4 km (dossier).
// Limitrophes confirmées par un dossier : Nogent-sur-Marne (gare « en limite avec Nogent »), Champigny-sur-Marne (Wikipédia de
// Champigny : la Marne marque une délimitation avec Le Perreux), Fontenay-sous-Bois (Wikipédia de Fontenay : Val de Fontenay
// limitrophe du Perreux, pas de page chenilles). Bry-sur-Marne : seulement « reliée par le pont » (Wikipédia de Bry), pas dite
// limitrophe. Neuilly-Plaisance, Villiers-sur-Marne, Joinville-le-Pont : non confirmées, non citées.
// Photos : l’école Jules-Ferry n’apparaît sur aucune autre page de la ville ; les autres photos de la ville sont toutes déjà
// prises par les pages souris, puces, fourmis ou cafards : réutilisation de quatre photos qui n’y figurent qu’une fois.
// Écarté : altitudes et hauteur de la crue de 1910 (absentes de l’extrait), île des Loups « partagée avec Nogent » (dossier de
// Nogent), personnes de l’histoire (seigneurs, architecte, maires), surnom et jugements (« cossu »), emplacement des parcs dans
// un quartier (non donné), essences des arbres du Parc du Perreux, de l’île des Loups et des mails (non données), statut
// (public ou non) du parc des Cités-Unies et du parc du Saut du Loup (non donné : renvoi prudent vers la mairie).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94058', 'Le Perreux-sur-Marne')
const WIKI_LP = wiki('Le Perreux-sur-Marne', 'Marne, logement, Parc du Perreux, écoles, gare, toponymie, fleurissement')
const WIKI_CHAMPIGNY = wiki('Champigny-sur-Marne', 'la Marne, délimitation avec Le Perreux-sur-Marne')
const WIKI_FONTENAY = wiki('Fontenay-sous-Bois', 'Val de Fontenay, limitrophe du Perreux-sur-Marne')
const WIKI_BRY = wiki('Bry-sur-Marne', 'pont sur la Marne vers Le Perreux')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Un îlot boisé planté dans la rivière, un lotissement de pavillons né du domaine d’un château, des mails verts glissés entre les rues : au Perreux-sur-Marne, pins et chênes poussent surtout chez les particuliers, et les deux processionnaires urticantes y trouvent leur compte. Nous identifions l’espèce, enlevons puis détruisons les nids et ceinturons les troncs d’écopièges, sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires au Perreux-sur-Marne (94170) : des jardins privés jusqu’à la rivière',
    paras: [
      'D’après geo.api.gouv.fr, **35 260 Perreuxiens** se partagent **3,96 km²**, ce qui donne **8 904 habitants au km²**. La Marne longe la commune côté est et côté sud ; à l’ouest du centre, la gare de Nogent - Le Perreux se trouve pile à la frontière avec Nogent (Wikipédia). Surtout, **29,1 %** des logements sont des maisons : un pin ou un chêne planté sur un terrain privé regarde celui qui le possède.',
      'Le Département de la santé des forêts explique où chercher : attirée par les silhouettes qui se détachent nettement sur un fond clair, la femelle du pin pond de préférence sur un arbre isolé ou en bordure. Pour Le Perreux-sur-Marne, la BD Forêt de l’IGN n’inventorie aucune forêt de pins ; un conifère solitaire au fond d’une parcelle, sur un mail ou dans une résidence suffit pourtant à accueillir un nid. Quant à l’espèce du chêne, elle se cantonne aux chênes, qu’ils ombragent un jardin ou une pelouse publique.',
      'Partie de **Saint-Maurice**, à 5,4 km, notre **société de lutte contre les chenilles processionnaires** examine d’abord la photo : aiguilles ou feuilles ? De là découlent la période d’intervention, le matériel et le tarif du traitement ; le premier prix, **89 € TTC**, s’applique à un nid atteignable sans perche ([tout sur le service](/services/chenilles-processionnaires)). Les arbres et les haies du Perreux abritent aussi des insectes piqueurs : voyez nos pages [guêpes au Perreux](/destruction-nid-guepes/le-perreux-sur-marne) et [frelons perreuxiens](/destruction-nid-frelon/le-perreux-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '29,1 %', texte: 'de maisons dans le parc de logements perreuxien (Wikipédia). Sur ces terrains, le propriétaire décide seul du retrait des nids et finance le traitement.', source: WIKI_LP },
    { valeur: '0 ha', texte: 'de pinède inscrit pour Le Perreux par l’inventaire BD Forêt de l’IGN : les colonies du pin s’installent sur des sujets plantés un par un, en jardin ou le long d’une allée.', source: IGN_BDFORET },
    { valeur: 'Quelques km', texte: 'suffisent à une femelle du pin pour rejoindre l’arbre où elle pondra, note le ministère de l’Agriculture. Sans pinède autour, un jardin n’est pas pour autant hors d’atteinte.', source: DSF_PIN },
    { valeur: '1 à 4 h', texte: 'avant qu’une conjonctivite se déclare quand un poil touche l’œil ; sur la peau, la réaction survient dans les 8 heures (Santé.fr).', source: SANTE_FR },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires au Perreux-sur-Marne : île, lotissement, parc, mail et école, cinq points de contrôle',
    intro: 'OpenStreetMap nomme trois espaces verts au Perreux : l’île des Loups, le parc du Saut du Loup et le parc des Cités Unies. Cinq étapes pour repérer un nid avant qu’un traitement ne devienne urgent.',
    zones: [
      {
        nom: 'L’île des Loups, un bouquet d’arbres au milieu de l’eau',
        texte: 'Du haut du pont de Nogent, on aperçoit l’**île des Loups**, masse de feuillage serrée entre deux bras de la Marne ; OpenStreetMap la range parmi les espaces verts de la commune. Des arbres découpés sur l’eau et le ciel guident la ponte de la processionnaire du pin. Pour le chêne, le problème voyage par la voie des airs, puisque ses poils couvrent des distances qui se comptent en dizaines ou en centaines de mètres (Wikipédia). Sur le quai, on regarde, on ne s’éternise pas sous le vent.',
        photo: photoVille('le-perreux-sur-marne', 'ile-des-loups-sous-bois.jpg', 'Feuillage épais de l’île des Loups, photographiée depuis le pont de Nogent', 'L’**île des Loups**, vue du pont : ses arbres s’observent de la rive, surtout entre avril et juillet, quand le vent emporte les poils du chêne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Loups_vue_depuis_Pont_Nogent_-_Nogent-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le Parc du Perreux, pavillons sur l’ancien domaine',
        texte: 'Une centaine de pavillons occupent aujourd’hui l’ancien domaine du château, réduit à une seule aile : c’est le **Parc du Perreux**, au centre de la commune, où la circulation automobile est filtrée (Wikipédia). L’impasse des Acacias en fait partie. Aucune source ne dit quelles essences y poussent : un tour des terrains, l’hiver pour les pins, au printemps pour les chênes, le révèle. Chaque terrain relève de son propriétaire.',
        photo: photoVille('le-perreux-sur-marne', 'impasse-des-acacias.jpg', 'Impasse des Acacias (Parc du Perreux) : grille verte, pilier de pierre et arbres', 'Dans le Parc du Perreux, l’**impasse des Acacias** : derrière les grilles, un conifère ou un chêne se contrôle saison après saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Acacias_-_Le_Perreux-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Le parc des Cités-Unies, pelouses et grands sujets',
        texte: 'Pelouses, allées dégagées, arbres de belle taille : le **parc des Cités-Unies** (OpenStreetMap) reçoit promeneurs et familles avant tout traitement éventuel de ses arbres. Sur un espace vert public, l’ARS Île-de-France confie les arbres à des agents communaux formés et équipés. Le promeneur retient deux périodes, pins entre janvier et mai, chênes entre avril et juillet : un regard vers les branches, puis la pause sur l’herbe.',
        photo: photoVille('le-perreux-sur-marne', 'parc-des-cites-unies.jpg', 'Pelouse dégagée et arbres de grande taille au parc des Cités-Unies, au Perreux-sur-Marne', 'Le **parc des Cités-Unies** : au printemps, on inspecte troncs et branches avant de poser une couverture à leur pied.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Cit%C3%A9s_Unies_-_Le_Perreux-sur-Marne_(FR94)_-_2021-02-07_-_1.jpg'),
      },
      {
        nom: 'Le mail Meyer et son conifère solitaire',
        texte: 'Une allée qui serpente, une haie dense, une pelouse et, au milieu, un **grand conifère** : le **mail Meyer** illustre ces coulées vertes perreuxiennes. Un résineux seul, en plein soleil, présente exactement la silhouette qu’un papillon du pin recherche ; encore faut-il savoir lequel. L’ordre de préférence relevé par le ministère de l’Agriculture : pin noir d’abord, pin maritime, pin sylvestre et pin d’Alep ensuite, le cèdre ou un autre conifère faute de mieux. L’hiver, une boule blanche en bout de rameau se distingue depuis l’allée.',
        photo: photoVille('le-perreux-sur-marne', 'mail-meyer.jpg', 'Grand résineux isolé sur une pelouse bordée d’une haie, au mail Meyer du Perreux-sur-Marne', 'Le **mail Meyer** et son grand résineux : en décembre, l’extrémité des branches révèle le moindre nid d’hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Meyer_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_1.jpg'),
      },
      {
        nom: 'Jules-Ferry et les autres cours de récréation',
        texte: 'Six maternelles, six écoles primaires, deux collèges, un lycée publics, plus des établissements privés (Wikipédia). Interrogé par un sénateur, le ministère de la Santé a pris l’exemple de la cour d’école comme lieu où l’on peut imposer la destruction de nids si l’impact sanitaire est manifeste. Établissement public : la collectivité gestionnaire s’en charge. Établissement privé : il mandate une entreprise spécialisée. Et les enfants apprennent qu’une chenille, vivante ou morte, ne se ramasse pas.',
        photo: photoVille('le-perreux-sur-marne', 'groupe-scolaire-jules-ferry.jpg', 'Façade de pierre et porte rouge de l’école maternelle Jules-Ferry, au Perreux-sur-Marne', 'L’**école maternelle Jules-Ferry** : quand une cour est plantée, les nids s’enlèvent avant la saison à risque, en dehors du temps scolaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Groupe_scolaire_Jules_Ferry_Perreux_Marne_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires au Perreux-sur-Marne : brunâtres sous les pins, jaunâtres sous les chênes, quatre photos',
    intro: 'Faute de pinède, la processionnaire du pin vit au Perreux sur des arbres plantés, et celle du chêne sur les chênes des jardins et des espaces verts. Saisons, gestes et traitement ne sont pas les mêmes pour les deux : identifiez d’abord l’arbre, puis servez-vous de notre [outil pour reconnaître un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'La farandole brune des chenilles du pin',
        texte: 'Teinte brunâtre, taches rougeâtres, corps hérissé de poils : l’ARS Île-de-France lui donne une taille de quelques millimètres jusqu’à **40 mm**. Arrivée au bout de son cinquième stade, la colonie descend en file indienne vers une terre meuble et tiède pour s’y enfouir de quelques centimètres (ministère de l’Agriculture). Ni balai ni tondeuse : on la laisse passer, à bonne distance.',
        photo: { ...PH_PROCESSION, legende: 'Une **file de chenilles du pin** : en fin d’hiver, elle peut couper l’allée d’un pavillon ou traverser un mail perreuxien.' },
      },
      {
        nom: 'Le manchon de soie d’un pin en plein hiver',
        texte: 'Avec les premières gelées de **novembre**, la colonie achève un abri de soie orienté plein soleil (Wikipédia), que le ministère de l’Agriculture assimile à un « véritable radiateur solaire ». L’ARS le situe à l’extrémité des branches exposées des pins noirs, sylvestres ou maritimes, et parfois sur un cèdre. Déserté au printemps, il conserve ses poils actifs des années durant.',
        photo: { ...PH_NID_PIN, legende: 'Un **abri hivernal de chenilles du pin** : sur un résineux de jardin perreuxien, il se voit du trottoir dès que les arbres voisins perdent leurs feuilles.' },
      },
      {
        nom: 'L’essaim velu du chêne sur son matelas de soie',
        texte: 'Couleur jaunâtre, trait sombre le long du dos, **50 mm** au plus d’après l’ARS. Exclusivement mangeuse de chêne, elle s’entasse par **centaines** dans une poche de soie collée au tronc ou aux charpentières (Wikipédia), et ses poils d’environ 200 microns se regroupent en touffes urticantes. Son portrait : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Un **essaim du chêne sur sa poche de soie** : entre avril et juillet, le tronc d’un chêne de jardin perreuxien se regarde de près, mais sans y toucher.' },
      },
      {
        nom: 'La cordée jaunâtre qui escalade un chêne',
        texte: 'Ici, la file monte et descend le long de l’écorce entre l’abri et le feuillage ; la Ville de Paris note les premières sorties entre mai et la mi-juillet, et ne les voit guère au sol. Pas d’enfouissement pour cette espèce : la nymphose se déroule dans le nid, en juin, et le papillon vole un mois plus tard (Wikipédia). Ce sont donc les nids et les rafales qui dispersent le danger.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **cordée du chêne en pleine ascension** : au bord de la Marne, une simple brise pousse leurs poils vers les jardins.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires au Perreux-sur-Marne : calendrier, potagers, écoliers et animaux',
    paras: [
      'Mois par mois, d’après l’ARS Île-de-France et les autres sources de cette page. En **novembre**, l’espèce du pin termine son abri. De **janvier à mai**, mieux vaut ne pas flâner sous les pins ; la descente au sol a lieu entre février et avril selon l’ARS Auvergne-Rhône-Alpes. D’**avril à juillet**, la vigilance passe aux chênes. En **juillet**, le papillon du chêne pond des œufs qui n’écloront qu’au printemps (Wikipédia). Nos interventions s’y calquent : pins échenillés l’hiver, colliers posés avant la descente, nids du chêne enlevés entre printemps et été, leurres à phéromones en été.',
      'Potagers et cordes à linge ne manquent pas au Perreux. À proximité d’un arbre infesté, l’ARS recommande de bien rincer les fruits et légumes récoltés et de faire sécher le linge à l’intérieur. Le nom même de la ville viendrait du latin Petrosa, en souvenir d’un sol caillouteux (Wikipédia) ; la chenille, elle, choisit la terre bêchée des massifs, et ce coin de jardin reste urticant plusieurs années, prévient l’ARS Île-de-France.',
      'Chez le chien ou le chat, la langue et les muqueuses peuvent être gravement touchées, jusqu’à la nécrose (ARS). La préfecture des Yvelines liste les signes d’alerte : salive abondante, gonflement, souffle court, langue ou yeux atteints. Gants pour le tenir, puis vétérinaire, ou centre antipoison vétérinaire : le 04 78 87 10 40, sinon le 02 40 68 77 40, de 8 h 30 à minuit, week-end compris. Près d’un arbre à nids, laisse obligatoire.',
      'Côté pin, le ministère de l’Agriculture parle de pullulations d’un à trois ans, suivies de cinq à huit ans plus calmes ; pour le chêne, Wikipédia évoque jusqu’à quatre ou cinq saisons d’affilée. Depuis les années soixante, ajoute l’encyclopédie, l’espèce du pin gagne le nord, et l’Île-de-France est citée en 2010. L’inspection des arbres, elle, se refait chaque hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires au Perreux-sur-Marne (94170) : quatre étapes, de la photo au calendrier',
    etapes: [
      { t: 'Une photo prise depuis le jardin', x: 'Deux clichés suffisent, pris à distance : l’arbre en entier, puis le nid. Envoyés par WhatsApp, ils nous disent de quelle espèce il s’agit, combien de nids sont présents, à quelle hauteur, et par où passer (jardin, cour d’immeuble, allée du Parc du Perreux). Le montant est arrêté avant le départ : **89 € TTC** si le nid s’atteint sans matériel, **149 € TTC** avec la perche télescopique ; nacelle ou arbres d’une copropriété : **sur devis**.' },
      { t: 'Le retrait, en équipement complet', x: 'Combinaison, gants, masque, lunettes : ainsi protégé, le technicien sectionne le rameau porteur ou détache le nid, qui est ensuite détruit de manière sécurisée afin que les poils restent contenus. Pour le pin, l’hiver convient le mieux, avant que la colonie ne quitte l’arbre ; pour le chêne, la belle saison.' },
      { t: 'Collier sur le tronc, leurres en été', x: 'Si la perche ne peut atteindre un nid de pin, un **écopiège** encercle le tronc avant la descente, et sa collerette canalise la colonie jusqu’à un sac de terre. En été, des **pièges à phéromones** capturent les mâles, d’où des pontes en baisse.' },
      { t: 'Calendrier, attestation, garantie', x: 'Vous gardez un planning et des conseils sur les **nichoirs à mésanges** et les arbres à planter. Le **traitement** est couvert pendant **un an**, et le syndic, le bailleur ou l’école reçoivent une attestation s’ils la demandent.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires au Perreux-sur-Marne (94170) : cinq situations perreuxiennes',
    cas: [
      { t: 'Une boule blanche au sommet d’un conifère du Parc', x: 'Janvier, une poche de soie tout en haut d’un résineux de jardin : la colonie est encore rassemblée, c’est la meilleure fenêtre. Perche, retrait, destruction sécurisée ; si un rameau échappe à la perche, un collier ceinture le tronc avant la fin de l’hiver. Comptez **149 € TTC** pour ce nid perché, devis si plusieurs poches.' },
      { t: 'Une file de chenilles dans l’allée du potager, en mars', x: 'La colonie cherche une terre souple pour s’enterrer. Enfants et chien rentrent, la tondeuse reste au garage, on photographie de loin sans balayer. Notre traitement vise ensuite l’arbre d’origine : nids restants enlevés, tronc équipé pour l’an prochain. Là où la file a disparu sous terre, on ne jardine plus sans gants.' },
      { t: 'Un chêne de copropriété tapissé de soie, en juin', x: 'Au-dessus du local à vélos, des plaques collées à l’écorce. Un résident adresse au syndic une photo datée ; le syndic commande l’**élimination des nids** et archive l’attestation reçue. Pour un chêne très élancé, la nacelle se chiffre à part.' },
      { t: 'Le chien qui salive au retour des quais', x: 'Priorité absolue à l’animal, **urgence** vétérinaire : on enfile des gants, on ne frotte rien, on consulte. L’arbre vient après. Dans votre jardin, nous nous en chargeons ; au bord de la voie publique, prévenez la mairie.' },
      { t: 'Un nid grisâtre oublié dans le cèdre d’une villa', x: 'Vide, sans doute ; sans effet, non : ses poils restent irritants plusieurs années. Pour l’espèce du pin, le cèdre vient en dernier choix, mais il compte parmi ses hôtes. Nous l’enlevons aussi protégés que pour un nid habité.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires au Perreux-sur-Marne : préfet, commune, propriétaire, syndic, qui fait retirer les nids ?',
    paras: [
      'Le décret n° 2022-686, pris le 25 avril 2022, a fait entrer les deux processionnaires dans la liste de l’article D. 1338-1 du code de la santé publique : celle des espèces dont la prolifération est jugée nuisible pour la santé humaine. L’article R. 1338-4 laisse au **préfet** le soin d’arrêter les mesures dans chaque département concerné ; l’article R. 1338-8 charge le **maire** d’y veiller dans sa commune. Le but n’est pas de faire disparaître ces chenilles indigènes, précise l’ARS Île-de-France, mais d’abaisser le risque sanitaire.',
      'Au Perreux, rues, parcs municipaux et écoles communales sont l’affaire de la commune, dont les agents sont formés et équipés pour ce travail. Un arbre privé, en revanche, se confie à une entreprise spécialisée, comme le conseille l’ARS : le propriétaire de la maison commande et paie le **traitement**. Avec 10,94 % de logements sociaux en 2019 (Wikipédia), la ville compte aussi des résidences où ce rôle revient au bailleur.',
      'En copropriété, l’arbre d’un espace commun relève du **syndic**. Un exemple dans le département : l’arrêté n° 2026-206 pris par le maire de **Fresnes** le 30 juin 2026 demande aux propriétaires, syndics, bailleurs et occupants de contrôler régulièrement leurs arbres puis, face à une infestation à risque, de recourir à une entreprise spécialisée. Ce texte s’arrête aux limites de Fresnes ; la mairie du Perreux vous dira si une règle locale existe.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour retirer un nid de chenilles processionnaires au Perreux-sur-Marne ?', a: '**89 € TTC** quand le nid s’attrape sans matériel, **149 € TTC** quand la perche télescopique entre en jeu. Nacelle, série de nids, résidence ou espaces verts : **sur devis**, gratuit, transmis avant tout déplacement ([grille des tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon pavillon est dans le Parc du Perreux : qui s’occupe des arbres des allées ?', a: 'Les arbres de votre terrain vous incombent. Pour les allées et les espaces partagés du lotissement, voyez l’organisme qui gère les parties communes, s’il en existe un. Arbre public : la mairie.' },
    { q: 'Depuis le quai, je vois les arbres de l’île des Loups : peuvent-ils porter des nids ?', a: 'Oui, si ce sont des pins, des cèdres ou des chênes, et seul un examen le dira. Une poche blanche ou une plaque soyeuse se signale à la mairie. D’avril à juillet, ne stationnez pas sous le vent d’un chêne garni de nids.' },
    { q: 'Mon potager est à côté d’un pin : faut-il renoncer aux récoltes ?', a: 'Non. Rincez soigneusement fruits et légumes, comme l’ARS Île-de-France le préconise près d’un arbre touché, et gardez des gants pour retourner la terre : là où la colonie s’est enterrée, des poils subsistent plusieurs années. L’idéal reste un retrait des nids en hiver, avant la descente.' },
    { q: 'Ma rue mène à la promenade du quai de Champagne : les arbres des bords de Marne sont-ils un risque ?', a: 'Si c’est un pin, un cèdre ou un chêne, oui. Au printemps et en été, les poils du chêne s’envolent loin de l’arbre, jusqu’à plusieurs centaines de mètres d’après Wikipédia. Arbre public : la mairie. Arbre de votre jardin : nous.' },
    { q: 'Un nid au parc des Cités-Unies ou au parc du Saut du Loup : qui prévenir ?', a: 'La mairie du Perreux-sur-Marne, en joignant une photo et la position exacte de l’arbre : elle gère les espaces verts communaux ou saura vous diriger vers le bon gestionnaire. En attendant, enfants et chiens restent loin du tronc.' },
    { q: 'Mon enfant va à l’école Jules-Ferry ou aux Joncs-Marins : que peut faire l’école face à un nid ?', a: 'Avertir la direction, qui transmet à la collectivité propriétaire des locaux. Le ministère de la Santé a pris l’exemple d’une cour d’école : la destruction des nids peut y être rendue obligatoire si l’impact sanitaire est manifeste. À la maison, répétez la règle : on ne ramasse aucune chenille, vivante ou non.' },
    { q: 'Les mails plantés du Perreux, comme le mail Meyer, sont-ils concernés ?', a: 'Potentiellement : un résineux isolé au milieu d’une pelouse a le profil que vise la femelle du pin, d’après les observations du ministère de l’Agriculture. Seul un examen dira de quelle essence il s’agit ; sur un mail public, signalez-le en mairie.' },
    { q: 'Ma villa ancienne a un grand cèdre : peut-il accueillir des chenilles ?', a: 'Oui. Dans l’ordre de préférence établi par le ministère de l’Agriculture, le cèdre vient après le pin noir, le maritime, le sylvestre et le pin d’Alep. Dernier choix ne veut pas dire jamais : sur notre chantier vidéo de Versailles, le retrait à la perche a continué dans des cèdres.' },
    { q: 'Je loue un appartement au Perreux : que faire pour l’arbre de la résidence ?', a: 'Écrivez au gestionnaire (syndic ou bailleur) avec une photo datée : il lui revient de faire enlever les nids des espaces communs. Après notre passage, il détient une attestation de traitement.' },
    { q: 'Mon chat sort au jardin : quels signes doivent m’inquiéter ?', a: 'Bave soudaine, langue qui enfle, respiration difficile, œil touché : la préfecture des Yvelines retient ces signes. Prenez-le avec des gants, sans frotter, et joignez un vétérinaire ou un centre antipoison vétérinaire : le 02 40 68 77 40, à défaut le 04 78 87 10 40.' },
    { q: 'Les démangeaisons après un contact, ça dure combien de temps ?', a: 'Une à douze heures pour apparaître, dix à dix-huit jours pour disparaître, selon l’ARS Auvergne-Rhône-Alpes. Enlevez les poils au ruban adhésif, douchez-vous cheveux compris et lavez les habits à plus de 60 °C. Si la respiration se bloque ou si l’allergie s’emballe, faites le 15 ou le 112 ; sinon, consultez un médecin ou appelez le 01 40 05 48 48.' },
    { q: 'Les pièges à phéromones attrapent-ils les chenilles ?', a: 'Non, ils retiennent les papillons mâles, l’été (Wikipédia ; l’ARS Auvergne-Rhône-Alpes conseille de les installer en août). Sans mâles, les femelles pondent moins, et l’hiver suivant compte moins de nids. Le piège s’ajoute au retrait des nids et à l’écopiège, il ne s’y substitue pas.' },
    { q: 'Utilisez-vous un insecticide contre les chenilles processionnaires ?', a: 'Non. Il existe bien un produit phytosanitaire, le Bacillus thuringiensis, que l’on épand sur les jeunes chenilles avant les processions ; il ne fait pas partie de nos prestations. Notre traitement est mécanique : nids enlevés, colliers, leurres et nichoirs.' },
    { q: 'Faut-il couper le pin ou le chêne pour être tranquille ?', a: 'Pas forcément : même entièrement défolié, l’arbre survit (ministère de l’Agriculture), et le papillon peut arriver de plusieurs kilomètres. La Ville de Paris réserve désormais les nouveaux pins aux lieux où le public circule peu : une règle utile pour un nouveau sujet près d’une terrasse perreuxienne.' },
    { q: 'Un coup de vent a fait tomber le nid dans le jardin : je le mets à la poubelle ?', a: 'Surtout pas à mains nues ni au balai : d’après l’ARS Île-de-France, un nid vide garde ses poils irritants, et la préfecture des Yvelines interdit de toucher nids et cocons, même morts. Éloignez famille et animaux, puis appelez-nous : nous l’enlevons en tenue complète.' },
    { q: 'Des nichoirs à mésanges, est-ce utile dans un jardin du Perreux ?', a: 'En renfort. La Ville de Paris, qui en a installé au Pré Catelan et à Bagatelle, compte jusqu’à 500 chenilles mangées par jour et par mésange ; la charbonnière s’en prend aux plus grosses (Wikipédia). Aucun de ces auxiliaires ne dispense de l’échenillage.' },
    { q: 'Quels numéros garder sous la main de janvier à juillet ?', a: 'Le **15** ou le **112** pour une détresse respiratoire ou une allergie grave, le **114** si vous êtes sourd ou malentendant, le **01 40 05 48 48** (centre antipoison) pour une éruption ou un œil irrité. Pour un animal, le 04 78 87 10 40, sinon le 02 40 68 77 40, entre 8 h 30 et minuit.' },
    { q: 'Intervenez-vous dans les villes voisines du Perreux-sur-Marne ?', a: 'Oui. Deux communes limitrophes ont leur page : [Nogent-sur-Marne](/chenilles-processionnaires/nogent-sur-marne), la gare commune marquant la limite à l’ouest du centre, et [Champigny-sur-Marne](/chenilles-processionnaires/champigny-sur-marne), dont la Marne nous sépare. Fontenay-sous-Bois, également limitrophe, est desservie depuis Saint-Maurice, tout comme [Bry-sur-Marne](/chenilles-processionnaires/bry-sur-marne), reliée au Perreux par le pont de Bry.' },
    { q: 'Un nid au-dessus d’une aire de jeux un samedi soir : venez-vous en urgence au Perreux ?', a: 'Oui : nous travaillons tous les jours, tard le soir et le week-end inclus. Jeux d’enfants sous un nid, file de chenilles devant une école, chien exposé : nous traitons la demande en **urgence**. Photo par WhatsApp ou appel au 07 68 07 72 19 : vous connaissez le prix avant notre départ de Saint-Maurice.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_LP,
    WIKI_CHAMPIGNY,
    WIKI_FONTENAY,
    WIKI_BRY,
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
      titre: 'Chenilles processionnaires au Perreux-sur-Marne (94170) : sept repères pour les jardins',
      points: [
        '**Deux fenêtres de risque** selon l’ARS : janvier-mai sous les pins, avril-juillet sous les chênes.',
        '**Aucune pinède** dans l’inventaire de l’IGN : les poches du pin se nichent dans les résineux isolés des jardins, mails et résidences.',
        '**Près de trois logements sur dix sont des maisons** : l’arbre d’un terrain privé dépend de son propriétaire.',
        '**Tarifs** : **89 € TTC** le nid accessible, **149 € TTC** avec la perche, devis pour le reste ([détail des prix](/tarifs/chenilles-processionnaires)).',
        '**Un traitement mécanique** : nids enlevés, écopièges, phéromones, nichoirs, zéro insecticide.',
        '**Rues, parcs et écoles communales** : signalement en mairie.',
        '**Un an de garantie**, attestation à la demande, départ de Saint-Maurice (5,4 km) 7j/7.',
      ],
    },
    barometre: 'Les données sur les chenilles viennent de deux agences régionales de santé (Île-de-France, Auvergne-Rhône-Alpes), de Santé.fr, du ministère de l’Agriculture, de la Ville de Paris et de Wikipédia ; celles sur Le Perreux, de Wikipédia, d’OpenStreetMap, de l’IGN et de geo.api.gouv.fr, toutes listées en bas de page. Pour planifier la prévention : [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Notre vidéo de Versailles montre l’équipe décrocher des nids depuis le sol, perche télescopique en main : un pin pour commencer, des cèdres ensuite, et aucune nacelle. Le geste adapté au nid du chêne est décrit dans [retirer à la main un nid plaqué sur le tronc](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Perche, collier, leurres : nos méthodes contre les chenilles processionnaires au Perreux-sur-Marne',
      intro: 'Le résineux d’un mail, le chêne d’une résidence et le cèdre d’une villa ne relèvent pas du même traitement : espèce, période et hauteur des nids dictent le choix.',
      items: [
        { t: 'Enlever puis détruire les nids', x: 'On coupe la poche à la main ou depuis le sol avec la perche, puis on la détruit sans que les poils s’échappent. Les pins s’échenillent l’hiver, de préférence au lendemain d’une nuit froide (Wikipédia) ; pour le chêne, on attend la fin du printemps ou le tout début de l’été.' },
        { t: 'Ceinturer le tronc', x: 'L’écopiège entoure le fût du pin ; sa collerette guide la colonie descendante jusqu’à un sac de terre. On l’installe quand l’hiver s’achève, là où les nids échappent à la perche.' },
        { t: 'Leurrer les papillons', x: 'En été, des diffuseurs de phéromones attirent les mâles et les piègent ; les femelles fécondées se font plus rares, les nids aussi.' },
        { t: 'Inviter les prédateurs', x: 'Nichoirs à mésanges, gîtes à chauves-souris : un coup de pouce, pas un remplaçant de l’échenillage.' },
        { t: 'Ce que nous ne faisons pas', x: 'Aucun épandage de Bacillus thuringiensis, que nous ne proposons pas. Aucun nid jeté tel quel sur une pelouse ou dans un potager.' },
      ],
    },
    pourquoi: {
      titre: 'Le Perreux-sur-Marne : six bonnes raisons d’appeler notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le tarif d’abord', x: 'Dès la photo : 89 € TTC pour un nid bas, 149 € TTC à la perche, devis offert sinon.' },
        { t: 'La bonne espèce', x: 'Aiguilles ou feuilles : la période d’intervention en dépend.' },
        { t: 'Des poils sous contrôle', x: 'Nids détruits de façon sécurisée, jamais secoués au-dessus d’un jardin.' },
        { t: 'Des techniciens équipés', x: 'Combinaison, gants, masque, lunettes : tenue complète à chaque sortie.' },
        { t: 'Un suivi sur l’année', x: 'Planning, écopièges, phéromones et nichoirs préparent l’hiver suivant.' },
        { t: 'Saint-Maurice, à 5,4 km', x: 'Le Perreux est vite rejoint, y compris le soir et le week-end.' },
      ],
    },
    attente: {
      titre: 'Au Perreux-sur-Marne, en attendant notre technicien : les gestes face aux chenilles',
      faire: [
        'Photographier l’arbre **de loin**, nid compris.',
        'Garder **enfants, chiens et chats** hors du jardin concerné.',
        'Décrocher le **linge** de la corde.',
        'Bien rincer **légumes et fruits** cueillis au jardin.',
        'Mettre en machine à plus de 60 °C les **vêtements** de sortie.',
      ],
      eviter: [
        '**Balayer, tondre ou déplacer** une procession.',
        'Faire tomber un nid au **tuyau d’arrosage** ou au râteau.',
        'Ramasser chenilles, nids ou cocons, **même morts**.',
        'Se toucher les **yeux** avant de s’être lavé les mains.',
        'Laisser le chien **gratter** la terre sous l’arbre.',
      ],
      note: 'Du papillon à la chrysalide, tout le cycle est détaillé dans [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Au Perreux-sur-Marne, le coût du traitement dépend de quatre choses : quelle espèce, combien de nids, à quelle hauteur, avec quel accès. Une poche à portée de bras dans un jardin du Parc n’exige pas l’équipement réclamé par la cime d’un grand arbre de résidence. Le montant vous est donné sur photo.',
    garantie: {
      titre: 'Un nid revient au Perreux-sur-Marne ? Notre garantie chenilles d’un an',
      paras: [
        'Un nid dans un arbre déjà traité n’a rien d’anormal : la femelle du pin peut voler plusieurs kilomètres avant de pondre. Nous remontons d’abord à l’origine de la colonie.',
        'Durant les **douze mois** qui suivent notre passage, un nouveau nid sur un arbre traité nous fait revenir : constat sur place, puis intervention dans les conditions écrites au devis.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs, écoles : organiser le traitement des chenilles processionnaires au Perreux-sur-Marne',
      intro: 'Sept logements perreuxiens sur dix sont des appartements (Wikipédia) : leurs arbres ont plusieurs responsables, d’où l’intérêt d’un planning annuel.',
      items: [
        { t: 'Copropriétés', x: 'Recensement des résineux et des chênes communs, prix détaillé arbre par arbre, attestation transmise au conseil syndical.' },
        { t: 'Bailleurs sociaux', x: 'Tournée programmée sur les pelouses et cours des résidences, avec une attestation pour chacune.' },
        { t: 'Lotissements et voies privées', x: 'Allées partagées, comme au Parc du Perreux : un devis groupé pour les arbres communs, sur demande du gestionnaire.' },
        { t: 'Écoles privées et crèches', x: 'Passage avant la période à risque, quand les enfants sont absents, cours et préaux en premier.' },
      ],
    },
    prevention: {
      titre: 'Le Perreux-sur-Marne : garder les chenilles processionnaires à distance après le traitement',
      items: [
        { t: 'Décembre : compter les poches', x: 'Une fois les feuilles tombées, les abris du pin se comptent sans peine depuis le jardin.' },
        { t: 'Février : poser le collier', x: 'Il bloque les colonies des nids que la perche n’atteint pas.' },
        { t: 'Août : les leurres', x: 'Moins de papillons mâles, moins de pontes pour l’hiver d’après.' },
        { t: 'Automne : les nichoirs', x: 'En place avant le printemps, ils ont le temps d’attirer un couple de mésanges.' },
        { t: 'Plantation : réfléchir à l’essence', x: 'Ni pin, ni cèdre, ni chêne à côté d’un potager, d’une terrasse ou d’un toboggan.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires au Perreux-sur-Marne (94170) : une réponse rapide, 7j/7',
      paras: [
        'Une file de chenilles sur le trottoir d’une école, une poche de soie qui surplombe un bac à sable, un chien qui a mordillé une chenille : chacune de ces situations relève de l’**urgence**. Une personne qui respire mal ou fait une forte réaction allergique passe avant tout : 15 ou 112.',
        'Pour l’arbre lui-même, une photo sur WhatsApp ou un coup de fil au **07 68 07 72 19** : notre **société de lutte contre les chenilles processionnaires** établit son tarif à distance ; l’**exterminateur de chenilles processionnaires** charge ensuite perche télescopique et combinaison et prend la direction du Perreux.',
      ],
    },
    mairieNote: 'Arbre d’alignement, de mail public, de parc municipal ou d’école communale au Perreux-sur-Marne : le nid se déclare à la **mairie**, garante des règles de lutte dans la commune. L’ARS Île-de-France signale aussi l’existence d’un dispositif national de signalement.',
  },
}
export default fiche
