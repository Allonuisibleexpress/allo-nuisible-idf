// Chenilles processionnaires à Saint-Mandé : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94067 : 21 071 habitants, 0,91 km², 23 283 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/saint-mande.txt (Wikipédia : cinquième plus petite commune d’Île-de-France par la
// superficie ; limitrophe de Vincennes, de Montreuil, des 12e et 20e arrondissements et du bois de Vincennes, qui fait partie de
// Paris ; bois rattaché à Paris en 1929 ; 2,8 % de maisons et 95,7 % d’appartements en 2022 ; 862 logements sociaux (8,3 %) en
// 2018 ; 120 logements sociaux livrés en 2021 sur une partie de l’hôpital Bégin ; ruisseau de Gravelle ; chaussée de l’Étang qui
// longe le bois au niveau du lac de Saint-Mandé, née le long d’un mur d’enceinte de 1274 ; la Tourelle, défense avancée du
// château de Vincennes qui a laissé son nom à un quartier ; ligne de Vincennes qui creuse un sillon au nord ; métro 1 (Saint-Mandé,
// Bérault), tramway 3a (Alexandra David-Néel) ; Maison de garde à colombages, 44 chaussée de l’Étang ; lac de Saint-Mandé et Parc
// zoologique de Paris dans le bois ; siège de l’IGN et de Météo-France), OpenStreetMap via infos.py (jardin Alexandra David-Néel),
// photos de infos.py, IGN BD Forêt V2 (0 ha de forêt de pins). Saint-Maurice : 3,1 km (dossier).
// Limitrophes confirmées par le dossier : Vincennes (page chenilles), Montreuil, Paris 12e et 20e (sans page chenilles).
// Photos : rive du lac et esplanade Alexandra-David-Néel inédites sur les pages de la ville ; maison de garde (souris), square
// Pierre-Grach (fourmis) et villa de la Tourelle (cafards) réutilisées une fois, aucune autre photo ne couvrant ces secteurs.
// Écarté : personnes de l’histoire et personnalités, siège d’une société privée, accident ferroviaire et rafle (sans rapport),
// « ville huppée » et surnom (jugements), écoles (absentes de l’extrait), essences des arbres des squares et du bois près du lac
// (non données), emplacement des squares dans un quartier (non donné), cimetières (statut et arbres non donnés).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94067', 'Saint-Mandé')
const WIKI_SM = wiki('Saint-Mandé', 'superficie, communes limitrophes, bois de Vincennes, logement, chaussée de l’Étang, monuments, IGN')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Moins d’un kilomètre carré d’immeubles et, sitôt la chaussée de l’Étang traversée, les grands arbres du bois de Vincennes, l’un des deux bois parisiens où vivent à la fois la processionnaire du pin et celle du chêne. À Saint-Mandé, nous repérons l’espèce sur photo, décrochons et détruisons les nids des cours et des squares privés, puis équipons les troncs d’écopièges et le jardin de leurres à phéromones, le tout sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Saint-Mandé (94160) : une petite ville serrée contre le bois',
    paras: [
      'Avec **21 071 habitants** pour **0,91 km²** (geo.api.gouv.fr), Saint-Mandé atteint **23 283 habitants au km²**. Wikipédia la classe au cinquième rang des plus petites communes franciliennes par la superficie, et pour cause : le bois de Vincennes, qui en dépendait, a été rattaché à Paris en 1929. Il frôle toujours la ville au sud, là où la **chaussée de l’Étang** fait face au **lac de Saint-Mandé**. Résultat : des façades face à de grands arbres qui n’appartiennent pas à la commune.',
      'Ce voisinage compte pour les chenilles. Selon la Ville de Paris, l’espèce du pin habite ce bois, tandis que l’espèce du chêne n’est connue qu’en deux points de la capitale, les bois de Vincennes et de Boulogne. Or l’IGN, qui a son siège à Saint-Mandé, n’inscrit dans sa BD Forêt aucune forêt de pins pour la ville. Côté ville, les nids du pin se cherchent donc sur des sujets isolés, dans une cour, un square, une résidence ou un alignement ; côté bois, la Ville de Paris gère ses arbres.',
      'Depuis **Saint-Maurice**, il suffit de traverser le bois (3,1 km) pour que notre **société de lutte contre les chenilles processionnaires** soit sur place. Une photo nous suffit pour trancher entre pin et chêne, et donc pour fixer la saison et le prix du traitement : **89 € TTC** pour un nid qu’on décroche à hauteur d’homme ([présentation du service](/services/chenilles-processionnaires)). Les arbres des cours saint-mandéennes abritent parfois d’autres hôtes ailés : voyez nos pages [nids de guêpes à Saint-Mandé](/destruction-nid-guepes/saint-mande) et [frelons à Saint-Mandé](/destruction-nid-frelon/saint-mande).',
    ],
  },
  chiffres: [
    { valeur: '95,7 %', texte: 'des logements saint-mandéens sont des appartements (Wikipédia, 2022). L’arbre d’une cour y relève en règle générale d’un collectif : syndic ou bailleur.', source: WIKI_SM },
    { valeur: '0 ha', texte: 'de forêt de pins pour Saint-Mandé dans l’inventaire BD Forêt de l’IGN, organisme public qui y a son siège. Les pins de la ville sont des arbres isolés, invisibles dans cet inventaire.', source: IGN_BDFORET },
    { valeur: '2 bois', texte: 'parisiens hébergent l’espèce du chêne d’après la Ville de Paris : Boulogne, à l’ouest, et Vincennes, qui démarre au bord de la chaussée de l’Étang.', source: PARIS_CHENILLES },
    { valeur: '200 µm', texte: 'environ : la taille des soies urticantes de l’espèce du chêne, groupées en touffes, que l’air emporte à des dizaines ou des centaines de mètres de l’arbre (Wikipédia).', source: WIKI_CHENE },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Saint-Mandé : rive, chaussée, jardin, square et voie privée, cinq repères',
    intro: 'Un seul espace vert recensé par OpenStreetMap (le jardin Alexandra David-Néel), quelques squares, et le bois parisien en lisière : à Saint-Mandé, les arbres se comptent. Cinq lieux où repérer un nid avant tout traitement.',
    zones: [
      {
        nom: 'Le lac de Saint-Mandé, côté bois de Vincennes',
        texte: 'Wikipédia situe le **lac de Saint-Mandé** dans le bois de Vincennes, sur le territoire de Paris, tout comme le Parc zoologique. Ces arbres dépendent de la Ville de Paris. D’après elle, les deux processionnaires y vivent : nids du pin sous surveillance entre janvier et mai, nids du chêne entre avril et juillet. Une poche aperçue au bord de l’eau se signale à la Ville de Paris, sans s’en approcher.',
        photo: photoVille('saint-mande', 'rive-du-lac.jpg', 'Arbres penchés sur la rive du lac de Saint-Mandé, dans le bois de Vincennes', 'La **rive du lac de Saint-Mandé**, dans le bois parisien : ses arbres sont gérés par la Ville de Paris, à qui l’on signale un nid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Saint_Mand%C3%A9_-_Paris_XII_(FR75)_-_2022-02-19_-_7.jpg'),
      },
      {
        nom: 'La chaussée de l’Étang, façades face aux arbres',
        texte: 'Née au pied d’un mur bâti en 1274, quand le domaine royal de Vincennes s’est agrandi, la **chaussée de l’Étang** suit aujourd’hui la lisière du bois au niveau du lac (Wikipédia). Au numéro 44, une **Maison de garde** à colombages, propriété privée, rappelle ce passé. Pour les riverains, la lisière commence au bord du trottoir. Au printemps, les poils d’un nid de chêne arrachés par le vent peuvent franchir la chaussée : on ferme les fenêtres les jours de rafales et l’on ne sèche pas son linge côté bois.',
        photo: photoVille('saint-mande', 'maison-de-garde-chaussee-etang.jpg', 'Maison de garde à colombages rouges coiffée d’ardoise, au bord de la chaussée de l’Étang', 'La **Maison de garde**, chaussée de l’Étang : côté bois, la lisière commence au bord du trottoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Garde_44_chauss%C3%A9e_%C3%89tang_St_Mand%C3%A9_1.jpg'),
      },
      {
        nom: 'Le jardin Alexandra-David-Néel et son esplanade',
        texte: 'Seul espace vert de la commune listé par OpenStreetMap, le **jardin Alexandra-David-Néel** déroule une esplanade ornée d’une mosaïque entre deux rangées d’arbres. Dans un jardin public, l’ARS Île-de-France prévoit que des agents communaux formés et équipés s’occupent des arbres. Parents : un regard vers les branches avant de lâcher les enfants.',
        photo: photoVille('saint-mande', 'esplanade-alexandra-david-neel.jpg', 'Mosaïque au sol entre deux alignements d’arbres sur l’esplanade du jardin Alexandra-David-Néel, à Saint-Mandé', 'L’**esplanade du jardin Alexandra-David-Néel** : entre ses deux rangées d’arbres, un nid sur une branche se signale à la mairie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Alexandra_David_N%C3%A9el_-_Saint-Mand%C3%A9_(FR94)_-_2022-03-03_-_1.jpg'),
      },
      {
        nom: 'Le square Pierre-Grach, bancs et conifères taillés',
        texte: 'Pavés, bancs, **conifères taillés** au pied d’un immeuble de pierre : le **square Pierre-Grach** montre que les résineux ont aussi leur place dans le centre minéral. Le ministère de l’Agriculture décrit la processionnaire du pin pondant en priorité sur le pin noir, ensuite sur le maritime, le sylvestre ou le pin d’Alep, et seulement à défaut sur un cèdre ou un autre résineux. Une boule de soie blanche en bout de branche, au cœur de l’hiver, lève le doute.',
        photo: photoVille('saint-mande', 'square-pierre-grach.jpg', 'Bancs et résineux taillés sur les pavés du square Pierre-Grach, à Saint-Mandé', 'Les **conifères du square Pierre-Grach** : en hiver, une poche blanche en bout de rameau trahit la présence d’une colonie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Pierre_Grach_-_Saint-Mand%C3%A9_(FR94)_-_2025-06-23_-_1.jpg'),
      },
      {
        nom: 'Les voies privées, comme la villa de la Tourelle',
        texte: 'Ancienne défense avancée du château de Vincennes, la Tourelle a laissé son nom à un quartier (Wikipédia). La **villa de la Tourelle** est une voie privée bordée d’immeubles, comme d’autres « villas » saint-mandéennes. Sur une voie privée, l’arbre appartient aux riverains ou à la copropriété, qui commandent l’échenillage. Un nid au-dessus d’une entrée justifie un passage rapide.',
        photo: photoVille('saint-mande', 'villa-de-la-tourelle.jpg', 'Immeubles alignés de part et d’autre de la villa de la Tourelle, voie privée de Saint-Mandé', 'La **villa de la Tourelle**, voie privée : ses arbres relèvent des riverains ou de la copropriété, pas de la mairie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Tourelle_-_Saint-Mand%C3%A9_(FR94)_-_2021-01-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À Saint-Mandé, chenille du pin ou chenille du chêne ? Quatre photos pour les distinguer',
    intro: 'Le bois voisin réunit les deux espèces, la ville n’en accueille que sur ses arbres isolés. Elles ne se croisent jamais sur le même arbre, n’ont pas la même saison et ne demandent pas le même traitement. Autre insecte ? Voyez notre [page d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Un chapelet de chenilles brunes au pied d’un pin',
        texte: 'Brunâtre, constellée de taches rougeâtres, très poilue, elle ne dépasse guère **40 mm** (ARS Île-de-France ; Santé.fr donne la même taille). À Paris, ses processions s’étalent de la fin de l’hiver à fin avril ou aux premiers jours de mai (Ville de Paris). La file veut une terre chaude et souple où disparaître : dans une ville pavée, ce sera une jardinière, une plate-bande de square ou la terre au pied d’un arbre d’alignement.',
        photo: { ...PH_PROCESSION, legende: 'Un **chapelet de chenilles du pin** au sol : à Saint-Mandé, il peut longer un trottoir à la recherche d’une bande de terre meuble.' },
      },
      {
        nom: 'Le globe soyeux qui coiffe une branche de pin',
        texte: 'Le nid d’hiver prend forme aux premiers froids de **novembre** (Wikipédia), au bout d’une branche bien exposée. Une colonie compte en moyenne **200 individus** au sortir de l’œuf (ministère de l’Agriculture) et y hiverne serrée au chaud. L’ARS Île-de-France prévient : même vide, ce nid reste irritant pendant plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Un **globe de soie d’hiver** au bout d’une branche : dans une cour d’immeuble saint-mandéenne, on le repère depuis les fenêtres des étages.' },
      },
      {
        nom: 'La nichée du chêne collée à son écorce',
        texte: 'Jaunâtre, rayée d’une ligne sombre sur le dos, elle mesure jusqu’à **50 mm** (ARS Île-de-France) ; Wikipédia lui donne une teinte gris argenté au dernier stade. Elle ne mange que du chêne et vit par centaines dans une plaque de soie appliquée sur le tronc ou les grosses branches. Le geste de retrait est détaillé dans [retirer à la main un nid du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
        photo: { ...PH_CHENE_NID, legende: 'Une **nichée de chenilles du chêne** sur son nid : dans le bois voisin, la Ville de Paris surveille ces plaques d’avril à juillet.' },
      },
      {
        nom: 'Les chenilles du chêne en procession vers la cime',
        texte: 'Ses files parcourent l’écorce de mai à mi-juillet, selon la Ville de Paris, sans guère toucher terre ; l’ARS Auvergne-Rhône-Alpes précise qu’elles ne s’enterrent jamais. Le risque tient aux nids et au vent : arrachés aux touffes, les poils voyagent loin de l’arbre. Gardez vos distances, même sur le trottoir d’en face.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne en file sur un tronc** : face au bois, les jours de vent, leurs poils peuvent atteindre balcons et terrasses.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Saint-Mandé : saisons, balcons, chiens et promenades au bord du lac',
    paras: [
      'Douze mois à Saint-Mandé, d’après l’ARS Île-de-France et nos autres sources. En **novembre**, l’espèce du pin s’enferme dans son abri de soie. Entre **janvier et mai**, prudence sous les pins. Entre **avril et juillet**, prudence sous les chênes, à commencer par ceux du bois. De la **fin juin à la mi-août**, le papillon du pin vole ; chaque ponte réunit 150 à 220 œufs (Wikipédia). Le traitement se cale sur cette horloge : pins échenillés l’hiver, chênes débarrassés de leurs nids à la belle saison.',
      'Avec 95,7 % d’appartements, la vie se passe aussi aux balcons. Les poils du chêne voyagent avec le vent ; l’ARS Île-de-France conseille de ne pas faire sécher de linge près d’arbres infestés et de laver les vêtements exposés. Face au bois, d’avril à juillet, les jours de vent : linge rentré, fenêtres closes aux heures de rafales. Pour l’espèce du pin, Santé.fr note que les soies portées par le vent agissent même sans contact direct.',
      'Le tour du lac est une promenade de chiens. L’ARS Île-de-France signale chez l’animal des atteintes sévères de la langue et des muqueuses, avec un risque de nécrose, et Wikipédia précise que frotter aggrave les lésions. La préfecture des Yvelines conseille de garder son chien en laisse près des zones infestées. Au moindre doute : gants, vétérinaire, ou l’un des centres antipoison vétérinaires, au 04 78 87 10 40 voire au 02 40 68 77 40, entre 8 h 30 et minuit.',
      'Il y a des années à chenilles. Pour le pin, le ministère de l’Agriculture voit alterner une à trois années de pullulation et cinq à huit années de répit ; pour le chêne, Wikipédia parle de flambées qui peuvent durer quatre ou cinq ans. Dans les Yvelines, à la fin du printemps 2026, l’espèce du chêne a pullulé au point qu’un arrêté préfectoral du 29 mai a fermé au public une partie de la forêt de Rambouillet. Cet arrêté ne concerne pas le bois de Vincennes ; il montre seulement l’ampleur possible d’une flambée.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Saint-Mandé (94160) : quatre étapes, de la fenêtre à la garantie',
    etapes: [
      { t: 'La photo prise de la fenêtre', x: 'En ville dense, un étage offre le meilleur angle : un cliché de l’arbre entier, un second du nid, envoyés par WhatsApp. À partir de là, nous savons de quel insecte il s’agit, combien de poches pendent, à quelle hauteur et par quel accès (cour fermée, voie privée, jardin d’immeuble) passer. Le prix tombe avant notre venue : **89 € TTC** quand la main suffit, **149 € TTC** quand il faut la perche télescopique ; nacelle dans une cour ou arbres multiples : **sur devis**.' },
      { t: 'Le décrochage sous protection', x: 'Masqué, ganté, en combinaison et lunettes, notre technicien sectionne le rameau qui porte la poche du pin ou décolle la plaque du chêne, puis détruit l’ensemble de façon sécurisée, sans dispersion des poils. Pour le pin, on vise l’hiver ; pour le chêne, la période qui va du printemps à l’été.' },
      { t: 'Le tronc ceinturé et les leurres', x: 'Pour un pin dont les nids restent inaccessibles, un **écopiège** est fixé autour du tronc avant la descente : la collerette aiguille la colonie jusqu’à un sac garni de terre. En été, nous pouvons poser des **pièges à phéromones**, qui capturent les papillons mâles.' },
      { t: 'Le suivi et l’attestation', x: 'Un planning pour l’an prochain vous est remis, avec des idées de **nichoirs à mésanges** et la liste des essences à éviter sous les fenêtres. Le **traitement** est garanti **1 an** ; syndic et bailleur obtiennent, sur demande, une attestation du traitement réalisé.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Saint-Mandé (94160) : cinq cas saint-mandéens',
    cas: [
      { t: 'Une poche de soie dans le conifère d’une cour d’immeuble', x: 'Décembre, depuis le troisième étage, un locataire remarque une boule blanche dans le résineux de la cour. Il alerte, photo à l’appui, le syndic, qui commande le traitement. Perche, décrochage, destruction sécurisée ; si un rameau reste hors de portée, un collier ceinture le fût avant que l’hiver ne s’achève. **149 € TTC** pour un nid perché ; plusieurs nids, devis.' },
      { t: 'Une file de chenilles le long d’un trottoir en avril', x: 'Elle cherche une bande de terre meuble pour s’enfouir, peut-être au pied d’un arbre d’alignement. Écartez enfants et chien, laissez le balai, prenez une photo à distance. Si l’arbre d’origine est public, la mairie est prévenue ; s’il est dans une cour privée, notre traitement s’attaque aux nids restants et au tronc.' },
      { t: 'Juin, un chêne de résidence couvert de soie', x: 'Le chêne surplombe l’allée qui mène au local à poubelles. Le gardien photographie le tronc et alerte le syndic, qui nous commande l’**élimination des nids** et conserve l’attestation de traitement. Dans une cour étroite, une nacelle peut être nécessaire, sur devis.' },
      { t: 'Le chien qui revient du tour du lac la langue gonflée', x: 'C’est une **urgence** vétérinaire : gants, aucun frottement, vétérinaire immédiatement. Les chenilles venaient du bois ? Prévenez la Ville de Paris, gestionnaire de ces arbres ; notre rôle se limite aux arbres privés de la commune.' },
      { t: 'Un nid gris oublié au-dessus d’une entrée de voie privée', x: 'Il date de l’hiver précédent et semble vide. Ses poils, eux, restent irritants plusieurs années, rappelle l’ARS Île-de-France. Un seul devis pour les riverains, et le nid est retiré aussi prudemment que s’il était habité.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Saint-Mandé : préfet, mairie, Ville de Paris, syndic, qui s’occupe de quel arbre ?',
    paras: [
      'Au printemps 2022, un décret du 25 avril (n° 2022-686) a ajouté les deux processionnaires à la liste que dresse l’article D. 1338-1 du code de la santé publique, celle des espèces dont la prolifération nuit à la santé. Dans un département où elles sont implantées, le **préfet** définit par arrêté la prévention et la lutte (article R. 1338-4) ; le **maire** veille sur le terrain à ce qu’elles soient appliquées (article R. 1338-8). L’ARS Île-de-France insiste sur l’objectif : maîtriser le risque, sans viser la disparition d’insectes indigènes.',
      'Particularité saint-mandéenne : le grand massif boisé qui touche la ville, le bois de Vincennes, est parisien, et ses arbres sont gérés par la Ville de Paris. Les arbres des rues et des squares publics relèvent en principe de la commune. Restent les arbres privés, à confier à une entreprise spécialisée selon l’ARS. Avec 2,8 % de maisons seulement (Wikipédia), ce sont surtout des arbres de cours et de résidences : le **traitement** y est commandé par le **syndic** ou par le bailleur.',
      'La commune comptait 862 logements sociaux en 2018 (8,3 % des résidences principales, Wikipédia) ; leurs espaces verts dépendent des bailleurs. Exemple de texte local : l’arrêté municipal n° 2026-206 pris à Fresnes le 30 juin 2026 exige des propriétaires, syndics, bailleurs et occupants qu’ils surveillent leurs arbres et, si l’infestation devient dangereuse, qu’ils fassent appel à une entreprise spécialisée. Il ne s’applique qu’à Fresnes : renseignez-vous auprès de la mairie de Saint-Mandé.',
    ],
  },
  faq: [
    { q: 'À Saint-Mandé, quel prix pour faire enlever un nid de chenilles processionnaires ?', a: '**89 € TTC** si le nid est à portée, **149 € TTC** s’il faut le décrocher en hauteur à la perche télescopique. Nacelle dans une cour, plusieurs arbres ou résidence entière : **sur devis**, gratuit et donné avant le déplacement ([tous nos tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'J’habite chaussée de l’Étang, face au bois : suis-je plus exposé ?', a: 'Votre façade regarde l’un des deux bois où Paris a repéré l’espèce du chêne, dont les poils s’envolent loin des troncs, à plusieurs centaines de mètres parfois (Wikipédia). D’avril à juillet, rentrez le linge et fermez les fenêtres les jours de rafales ; les arbres du bois, eux, relèvent de la Ville de Paris.' },
    { q: 'Un nid sur un arbre au bord du lac de Saint-Mandé : à qui le signaler ?', a: 'Lac et rives font partie du bois de Vincennes, propriété parisienne : ces arbres sont gérés par la Ville de Paris. Signalez-lui le nid, photo et emplacement à l’appui. N’essayez pas de le décrocher, et éloignez enfants et chiens du tronc.' },
    { q: 'Je promène mon chien autour du lac : que changer de janvier à juillet ?', a: 'Laisse courte au pied des arbres, aucun reniflage sous les pins entre janvier et mai ni sous les chênes entre avril et juillet, et large détour dès qu’une file traverse l’allée. Rentré à la maison, regardez sa gueule. Salivation, langue gonflée, gêne respiratoire : gants et vétérinaire sans attendre.' },
    { q: 'Un nid au jardin Alexandra-David-Néel : vers qui se tourner ?', a: 'Vers la mairie de Saint-Mandé, qui gère les espaces verts communaux ou vous orientera. Donnez l’emplacement exact de l’arbre et joignez une photo. Sur le domaine public, ce sont des agents formés et équipés qui interviennent, précise l’ARS Île-de-France.' },
    { q: 'Les conifères taillés du square Pierre-Grach peuvent-ils porter des chenilles ?', a: 'Seulement s’ils plaisent à la processionnaire du pin : pins noirs en tête, puis maritimes, sylvestres et d’Alep, et cèdres ou autres conifères en dernier recours (ministère de l’Agriculture). Seule une boule de soie blanche, en hiver, lève le doute ; signalez-la à la mairie.' },
    { q: 'Je vis en appartement : qui fait traiter l’arbre de notre cour ?', a: 'En copropriété, le syndic ; en logement social, le bailleur. Écrivez-lui avec une photo datée prise de votre fenêtre ; il commande l’intervention et reçoit l’attestation de traitement, utile pour informer l’ensemble des résidents.' },
    { q: 'Notre immeuble donne sur une voie privée plantée : qui décide du retrait des nids ?', a: 'Les arbres d’une voie privée appartiennent à ses riverains ou à la copropriété qui la gère, pas à la commune. Un seul devis peut couvrir tous les arbres de la voie.' },
    { q: 'J’ai un balcon au cinquième étage face aux arbres : les poils peuvent-ils arriver jusque-là ?', a: 'Les poils du chêne voyagent loin avec l’air (Wikipédia), et Santé.fr signale, pour l’espèce du pin, des effets possibles sans contact direct. D’avril à juillet, ne laissez pas sécher le linge dehors les jours de vent et passez en machine, à plus de 60 °C, les habits restés dehors.' },
    { q: 'Les talus de la voie ferrée qui traverse le nord de la ville peuvent-ils abriter des nids ?', a: 'Wikipédia décrit le profond sillon creusé au nord de Saint-Mandé par la ligne de Vincennes. S’il pousse des pins, des cèdres ou des chênes sur ses talus, des nids sont possibles. Ces arbres ne sont pas à vous : prévenez la mairie, qui saura joindre le gestionnaire de la ligne.' },
    { q: 'L’IGN est installé à Saint-Mandé : recense-t-il les pins de la ville ?', a: 'Sa BD Forêt recense les formations forestières : elle ne compte aucune forêt de pins sur la commune. Les pins isolés d’une cour ou d’un square n’y apparaissent pas, alors que ce sont précisément ceux que repère la femelle, attirée par les silhouettes isolées (ministère de l’Agriculture).' },
    { q: 'Un nid tombé sur le trottoir après une tempête : je le pousse dans le caniveau ?', a: 'Non. Ni pied ni balai : nids et cocons ne se touchent pas, même morts (préfecture des Yvelines), et leurs poils restent irritants des années (ARS Île-de-France). Voie publique : la mairie. Cour privée : appelez-nous.' },
    { q: 'Que faire de mes vêtements après être passé sous un arbre infesté ?', a: 'Changez-vous en rentrant et lavez-les sans attendre au-dessus de 60 °C ; prenez une douche, cheveux compris (Santé.fr, ARS Auvergne-Rhône-Alpes). Un ruban adhésif retire les poils restés sur la peau.' },
    { q: 'Quels numéros garder près de soi entre janvier et juillet ?', a: '**15** ou **112** en cas de détresse respiratoire ou de réaction allergique grave, **114** si vous êtes sourd ou malentendant ; pour une éruption ou un œil irrité, votre médecin ou le **01 40 05 48 48** (centre antipoison). Animal touché : 02 40 68 77 40, faute de réponse 04 78 87 10 40.' },
    { q: 'Les nids desséchés de l’hiver passé sont-ils encore à craindre ?', a: 'Oui : vide, un nid du pin reste dangereux à manipuler (Wikipédia), ses poils gardant leur effet irritant plusieurs années (ARS Île-de-France). Son retrait demande la même tenue qu’un nid occupé.' },
    { q: 'Proposez-vous un produit à pulvériser sur les arbres ?', a: 'Non. Un traitement au Bacillus thuringiensis existe contre les jeunes chenilles, appliqué avant les processions ; c’est un produit phytosanitaire, absent de nos prestations. Nous travaillons sans insecticide : nids décrochés, écopièges, pièges à phéromones, nichoirs à mésanges.' },
    { q: 'Quel arbre planter dans une cour d’immeuble pour éviter les chenilles ?', a: 'Paris réserve désormais ses plantations de pins aux lieux où le public passe peu (Ville de Paris). Dans une cour où l’on passe chaque jour, évitez donc pins et cèdres, hôtes de la processionnaire du pin, et chênes, seuls hôtes de celle du chêne. D’autres essences conviennent mieux à cet emplacement.' },
    { q: 'Des nichoirs à mésanges sur un balcon ou dans une cour, ça marche ?', a: 'C’est un appoint. Jusqu’à 500 chenilles par jour pour une seule mésange, avance la Ville de Paris, qui a équipé le Pré Catelan et Bagatelle ; en Belgique, un essai a espacé les nichoirs de 30 mètres (Wikipédia). Les mésanges ne remplacent pas le retrait des nids.' },
    { q: 'Et autour de Saint-Mandé, vous déplacez-vous ?', a: 'Oui. Parmi les communes limitrophes, [Vincennes](/chenilles-processionnaires/vincennes) a sa propre page ; Montreuil et les 12e et 20e arrondissements de Paris, limitrophes eux aussi, sont desservis depuis Saint-Maurice. Pour le bois de Vincennes, rattaché à Paris, c’est la Ville de Paris qui gère les arbres.' },
    { q: 'Une urgence chenilles un dimanche à Saint-Mandé : pouvez-vous venir ?', a: 'Oui, tous les jours, soir et week-end compris. Une poche au-dessus de l’entrée d’une crèche, une file sur le trottoir d’une école, un chien qui vient de lécher une chenille : nous traitons ces cas en **urgence**. Envoyez la photo par WhatsApp ou composez le 07 68 07 72 19 ; le tarif est fixé avant que nous traversions le bois.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SM,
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
      titre: 'Chenilles processionnaires à Saint-Mandé (94160) : sept points pour les riverains du bois',
      points: [
        '**Calendrier de l’ARS** : sous les pins, janvier-mai ; sous les chênes, avril-juillet.',
        '**Le bois de Vincennes en lisière** : il appartient à Paris, qui gère ses arbres et y signale les deux espèces.',
        '**En ville, des arbres isolés** : la BD Forêt de l’IGN ignore toute pinède saint-mandéenne.',
        '**Prix** : 89 € TTC le nid bas, 149 € TTC le nid perché, devis pour une cour complexe ([nos tarifs](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : décrochage des nids, écopièges, phéromones, nichoirs.',
        '**95,7 % d’appartements** : pour l’arbre d’une cour, syndic ou bailleur ; pour un square public, la mairie.',
        '**Garantie 1 an**, attestation remise au syndic, départ de Saint-Maurice à 3,1 km.',
      ],
    },
    barometre: 'Sur les chenilles, nos sources sont l’ARS Île-de-France, l’ARS Auvergne-Rhône-Alpes, Santé.fr, le ministère de l’Agriculture, la Ville de Paris et Wikipédia ; sur Saint-Mandé, Wikipédia, OpenStreetMap, l’IGN et geo.api.gouv.fr. Le portrait de l’espèce du pin se lit dans [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'Notre méthode se voit dans une vidéo tournée à Versailles : décrochage à la perche télescopique, dans un pin d’abord, dans des cèdres ensuite, sans aucune nacelle. Le cycle complet de ces insectes est expliqué dans [cycle et dangers des chenilles processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    methodes: {
      titre: 'Décrochage, colliers et pièges : comment nous traitons les chenilles processionnaires à Saint-Mandé',
      intro: 'À Saint-Mandé, nos interventions se déroulent surtout dans des cours fermées, des voies privées ou des jardins d’immeuble : l’accès compte autant que l’espèce et la hauteur.',
      items: [
        { t: 'Décrocher et détruire les nids', x: 'Branche coupée ou plaque détachée, de la main ou depuis le sol avec la perche, et destruction sécurisée pour que les poils ne s’échappent pas dans la cour. Le pin s’échenille l’hiver, idéalement après une nuit bien fraîche (Wikipédia) ; le chêne, en fin de printemps ou en début d’été.' },
        { t: 'Ceinturer le tronc d’un écopiège', x: 'Installé quand l’hiver se termine, le collier intercepte la colonie descendante et la mène dans un sac de terre. Il prend le relais quand un nid est hors d’atteinte.' },
        { t: 'Piéger les papillons mâles', x: 'Des pièges à phéromones posés l’été près de l’arbre retiennent les mâles : moins de femelles fécondées, moins de poches au prochain hiver.' },
        { t: 'Accueillir les prédateurs', x: 'Un nichoir à mésanges dans une cour, un gîte à chauves-souris : des alliés en appoint, jamais à la place de l’échenillage.' },
        { t: 'Ce que nous ne proposons pas', x: 'Aucune pulvérisation de Bacillus thuringiensis, produit phytosanitaire hors de nos prestations. Aucun nid décroché au-dessus d’une cour sans protection contre la dispersion des poils.' },
      ],
    },
    pourquoi: {
      titre: 'Saint-Mandé : six arguments en faveur de notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Un devis sur photo', x: 'Envoyée depuis la fenêtre, elle suffit pour annoncer le prix : 89 € TTC ou 149 € TTC selon la hauteur, devis sinon.' },
        { t: 'L’espèce avant tout', x: 'Pin ou chêne : la bonne saison d’intervention en dépend.' },
        { t: 'Des cours protégées', x: 'Nids détruits de façon sécurisée, sans semer de poils sur les allées.' },
        { t: 'Une tenue complète', x: 'Combinaison, gants, masque, lunettes à chaque passage.' },
        { t: 'Une prévention pensée sur douze mois', x: 'Calendrier, colliers, phéromones et nichoirs pour l’hiver suivant.' },
        { t: 'De l’autre côté du bois', x: 'Saint-Maurice n’est qu’à 3,1 km : nous arrivons rapidement, 7j/7.' },
      ],
    },
    attente: {
      titre: 'Chenilles repérées à Saint-Mandé : ce qu’il faut faire, et éviter, avant notre arrivée',
      faire: [
        'Photographier l’arbre **depuis une fenêtre** ou le trottoir.',
        'Éloigner **enfants et animaux** de la cour ou du square.',
        'Rentrer le **linge** des balcons exposés.',
        'Prévenir le **syndic** ou le gardien de l’immeuble.',
        'Mettre au lavage chaud (plus de 60 °C) les **habits** portés dehors.',
      ],
      eviter: [
        '**Écraser ou balayer** une file de chenilles.',
        'Arroser le nid au **jet** depuis un balcon.',
        'Toucher nids et cocons, **même morts**.',
        'Porter les doigts aux **yeux** sans lavage préalable.',
        'Laisser le chien **truffe au sol** sous l’arbre.',
      ],
      note: 'Pour préparer la saison suivante, voyez [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Saint-Mandé, l’accès pèse lourd dans le prix du traitement, à côté de l’espèce, du nombre de nids et de leur hauteur : un arbre enfermé entre quatre façades réclame plus de manœuvres qu’un arbre de square. Le montant vous est donné sur photo.',
    garantie: {
      titre: 'Saint-Mandé : notre garantie d’un an si les nids de chenilles reviennent',
      paras: [
        'Un nid neuf sur un arbre traité ne trahit pas un travail bâclé : pour pondre, une femelle du pin couvre parfois quelques kilomètres, et le bois de Vincennes commence de l’autre côté de la chaussée. Nous cherchons d’abord l’origine.',
        'Pendant l’année qui suit notre visite, toute réapparition de nids sur les arbres traités entraîne un retour : constat, puis nouvelle intervention selon les termes du devis.',
      ],
    },
    pros: {
      titre: 'Saint-Mandé : syndics, bailleurs et crèches face au traitement des chenilles processionnaires',
      intro: 'À Saint-Mandé, l’arbre d’une cour peut concerner tout un immeuble : un calendrier annuel évite les urgences.',
      items: [
        { t: 'Syndics de copropriété', x: 'Visite des cours et jardins d’immeuble, devis arbre par arbre, attestation pour le conseil syndical.' },
        { t: 'Bailleurs sociaux', x: 'Calendrier commun pour les pelouses et cours de leurs immeubles, attestation adresse par adresse.' },
        { t: 'Voies privées', x: 'Un devis commun pour les arbres de la voie, réparti entre les immeubles riverains.' },
        { t: 'Crèches, écoles privées et établissements de santé', x: 'Visite programmée avant janvier pour les pins, avant avril pour les chênes, quand les enfants ou les patients ne sont pas dehors.' },
      ],
    },
    prevention: {
      titre: 'Saint-Mandé : prévenir le retour des chenilles processionnaires, saison par saison',
      items: [
        { t: 'Regarder les cimes en décembre', x: 'Depuis les étages, les nids d’hiver se voient bien : signalez-les tôt.' },
        { t: 'Poser un collier en fin d’hiver', x: 'Il bloque les chenilles des poches restées trop hautes.' },
        { t: 'Piéger les papillons en été', x: 'Les phéromones réduisent les pontes de l’année suivante.' },
        { t: 'Installer des nichoirs à l’automne', x: 'Une cour calme peut accueillir un couple de mésanges.' },
        { t: 'Choisir les essences', x: 'Pas de pin, de cèdre ni de chêne au-dessus des jeux d’enfants ou d’une entrée d’immeuble.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Saint-Mandé (94160) : une intervention rapide, 7j/7',
      paras: [
        'Une poche de soie au-dessus de l’entrée d’une crèche, une procession qui longe une école, un chien qui a goûté une chenille : ce sont des **urgences**. Une personne essoufflée ou victime d’une forte allergie relève d’abord du 15 ou du 112.',
        'Côté végétal, envoyez un cliché par WhatsApp ou téléphonez au **07 68 07 72 19** : notre **société de lutte contre les chenilles processionnaires** chiffre le traitement à distance, et l’**exterminateur de chenilles processionnaires** traverse le bois depuis Saint-Maurice, perche télescopique et tenue de protection à bord.',
      ],
    },
    mairieNote: 'À Saint-Mandé, un nid sur un arbre de rue, de square public ou du jardin Alexandra-David-Néel se déclare à la **mairie**, garante des règles sur son territoire. Bois de Vincennes et rives du lac : la Ville de Paris, gestionnaire de ces arbres, est votre interlocutrice. Selon l’ARS Île-de-France, il existe en outre un dispositif national de signalement.',
  },
}
export default fiche
