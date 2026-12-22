// Fourmis à Noiseau (94880) : refonte de la page fourmis par ville (22/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94053 : 4 628 habitants, 4,59 km², 1 009 hab/km²) ; dossier
// maquettes/outils/derat-blocs/dossiers/noiseau.txt (Insee 2023 : 65,7 % de maisons, 34,1 % d’appartements, 72,1 % des résidences
// principales achevées de 1971 à 2005 ; 122 ha de forêt domaniale sur la commune, plus de 300 mares dans le massif, ru de la Fontaine
// de Villiers né dans le bois et affluent du Morbras) et article complet maquettes/outils/derat-blocs/wiki/noiseau.txt : Noiséens,
// plateau briard, quartiers habités entre 100 et 113 m, ru vers 70 m, toponymie (lieu planté de noyers), blé et betterave,
// distillerie, briqueterie, blanchisserie, ferme briarde en activité, lotissements des années 1920 le long de la D136, population de
// 1962 à 1976, projet de 46 000 bulbes, gymnases et tennis couvert, une maternelle et une élémentaire, bus, RER à Sucy-Bonneuil,
// climat (station de Limeil-Brévannes à 5 km : 12,5 °C et 656,1 mm sur 1991-2020).
// Voisines (infobox de l’article) : Ormesson-sur-Marne au nord, La Queue-en-Brie à l’est, Sucy-en-Brie au sud et à l’ouest.
// Pas de page département fourmis : aucun lien /fourmis/val-de-marne.
// Photos : ferme du château (fichier Commons différent de celui de la page puces), sentier des Grésillons, chemin de la Garenne, chemin
// du Coteau, inédites pour la ville ; chemin Saint-Nicolas déjà utilisé sur la page chenilles (seules quatre photos étaient libres).
// Écartés par prudence : seigneurs, maires, sportif et salle à son nom, année de naissance « exacte » de la commune (1228, contredite
// par la mention de 811), date de reconstruction de l’église (années 1830 ou 1840), altitude maximale (104 ou 113 m selon les
// passages : seule la fourchette des quartiers habités est citée), station de télécommunication, « grand centre urbain ».
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94053', 'Noiseau')
const WIKI_NO = wiki('Noiseau', 'plateau briard, relief, ru de la Fontaine de Villiers, toponymie, passé agricole, lotissements des années 1920, population, projet de plantation de bulbes, équipements, transports, climat, communes limitrophes')
const WIKI_FO = wiki('Forêt de Notre-Dame', 'forêt domaniale, 122 hectares sur Noiseau, mares')
const INSEE_NO: Source = { label: 'Insee, dossier complet de Noiseau (94053) : part des maisons et des appartements, période d’achèvement des résidences principales, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94053' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Des lotissements dessinés dans les années 1920 pour des amateurs de jardinage, une ferme encore en activité, un projet municipal de 46 000 bulbes : à Noiseau, on aime la terre, et les fourmis aussi. Leur place est au potager. Quand la file atteint l’évier, nous cherchons par où elle est entrée et nous confions aux ouvrières elles-mêmes l’appât destiné à leur reine.',
  societe: {
    titre: 'Société de désinsectisation à Noiseau (94880) : un village de jardiniers face aux fourmis',
    paras: [
      'Le nom ancien de Noiseau, Nocetus, désignait un lieu planté de **noyers**. Pendant longtemps, le village a vécu du blé et de la betterave, avec une distillerie et une briqueterie, raconte Wikipédia. Puis sont arrivés les acquéreurs des années 1920, attachés à la campagne, et l’essor des années 1960 et 1970 : 1 169 habitants en 1962, 2 479 en 1976, **4 628** aujourd’hui sur **4,59 km²** (**1 009 au km²**). Le sol, lui, n’a jamais cessé d’être travaillé, et une terre meuble convient aux colonies.',
      'Le logement se partage entre **65,7 %** de maisons et **34,1 %** d’appartements (Insee, 2023). Cette répartition guide notre **société de désinsectisation** : deux fois sur trois, la recherche passe par une terrasse, une cabane, une bordure ; la troisième fois, il faut raisonner en cage d’escalier, en gaine technique et en voisinage. Un même symptôme, trois fourmis près de la bouilloire, peut donc appeler deux traitements très différents.',
      'Nos techniciens viennent de **Saint-Maurice** tous les jours, y compris en fin de journée et le week-end. Ils s’occupent aussi, à Noiseau, des [nids de guêpes](/destruction-nid-guepes/noiseau), des [souris](/souris/noiseau) quand les champs se vident, des [punaises de lit](/punaises-de-lit/noiseau) et des [anthrènes](/anthrenes/noiseau) qui percent les lainages. Un rat sous l’abri ? La page [dératisation à Noiseau](/deratisation/noiseau) répond.',
    ],
  },
  chiffres: [
    { valeur: '46 000 bulbes', texte: 'à planter dans la commune : c’est l’ambition d’un projet municipal cité par Wikipédia. Des massifs partout, donc des fourmis au pied des fleurs, où elles ne réclament aucun traitement.', source: WIKI_NO },
    { valeur: '34,1 %', texte: 'd’appartements à Noiseau en 2023, soit un logement sur trois. En étage, une fourmi vue l’hiver ne vient pas du jardin : il faut penser à une espèce des bâtiments chauffés.', source: INSEE_NO },
    { valeur: '122 hectares', texte: 'de la forêt de Notre-Dame se trouvent sur le territoire noiséen. En lisière, les bois de clôture vieillissent à l’ombre, un avantage pour la charpentière.', source: WIKI_FO },
    { valeur: '15 000', texte: 'individus : l’effectif que peut atteindre une colonie de fourmis noires, qui descend à 5 000 selon la saison. En écraser cinquante ne change rien à l’affaire.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Où nichent les fourmis à Noiseau ? Cinq promenades, de la ferme à la forêt',
    intro: 'Les maisons occupent le haut du plateau, **entre 100 et 113 mètres**, tandis qu’à l’ouest le terrain plonge vers le ru de la Fontaine de Villiers, une trentaine de mètres plus bas. Champs, bois, jardins clos et sentiers se succèdent en peu de distance. À chacun de ces paysages correspond un type de nid.',
    zones: [
      {
        nom: 'La ferme du château et ses murs de moellons',
        texte: 'Longue façade de pierre, volets rouges, porte étroite au ras du trottoir : la **ferme du château** rappelle le Noiseau des laboureurs. Un mur monté à la chaux n’est jamais étanche ; entre deux moellons, la fourmi noire des jardins trouve un logis sec et tiède. Dans une bâtisse de ce type, reboucher au hasard n’avance à rien, car la colonie ressort un peu plus loin. On laisse donc la file ouverte, on l’approvisionne en gel, et l’on ne reprend l’enduit qu’une fois le passage déserté.',
        photo: photoVille('noiseau', 'derat-ferme-du-chateau.jpg', 'Les bâtiments en pierre de la ferme du château, à Noiseau', 'La **ferme du château** : dans un mur de moellons, on traite la file avant de refaire le joint, jamais l’inverse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Ch%C3%A2teau_-_Noiseau_(FR94)_-_2022-04-10_-_2.jpg'),
      },
      {
        nom: 'Le sentier des Grésillons, entre muret et palissade',
        texte: 'Sur le **sentier des Grésillons**, un muret crépi porte une clôture en lames de bois ; en face, un feuillage dense s’appuie contre un portail. Tout est réuni pour une promenade de fourmis : la fissure du crépi pour nicher, la lisse de bois pour circuler, la haie pour gagner la fenêtre. La palissade mérite un regard de plus. Posée directement sur la maçonnerie, une lame inférieure garde l’eau de pluie, noircit et finit par s’attendrir : la charpentière n’en demande pas davantage.',
        photo: photoVille('noiseau', 'sentier-des-gresillons.jpg', 'Le sentier des Grésillons entre murets, clôtures et haies', 'Le **sentier des Grésillons** : le bas d’une clôture en bois, au contact du muret, est la première lame à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Gr%C3%A9sillons_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le chemin de la Garenne et ses bordures herbues',
        texte: 'Au **chemin de la Garenne**, l’herbe pousse dans le joint du trottoir et le bitume se craquelle en mosaïque. Personne n’y prête attention, sauf Tetramorium, qui adore ces fentes. De la bordure au garage, le trajet est court, et l’on y regarde moins que côté jardin. Quand des fourmis brunes arrivent par l’avant de la maison, regardez donc la dalle devant la porte basculante et le caniveau de l’entrée, avant d’accuser le potager.',
        photo: photoVille('noiseau', 'chemin-de-la-garenne-2.jpg', 'Le chemin de la Garenne bordé de murs, de palissades et de grands arbres', 'Le **chemin de la Garenne** : chaque touffe dans un joint signale une fente ouverte à la fourmi des gazons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Garenne_-_Noiseau_(FR94)_-_2022-04-10_-_2.jpg'),
      },
      {
        nom: 'Le chemin du Coteau, dans la pente',
        texte: 'Le plateau s’arrête ici, et la vue s’ouvre. Dans la pente, une maison présente un visage au soleil et un autre enterré : le rez-de-chaussée d’un côté devient sous-sol de l’autre. Les fourmis entrent par le bas, au contact de la terre, et l’on s’étonne de les trouver à l’étage de la cuisine. Sur le **chemin du Coteau**, nous partons du mur enterré : aération, passage du compteur d’eau, porte de cave. L’eau ruisselle dans le même sens, ce qui oblige aussi à vérifier les huisseries basses.',
        photo: photoVille('noiseau', 'chemin-du-coteau.jpg', 'Le chemin du Coteau à Noiseau entre portails, haies et conifères', 'Le **chemin du Coteau** : dans une maison bâtie en pente, la file commence en général au niveau enterré.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Coteau_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le bois Notre-Dame, par le chemin Saint-Nicolas',
        texte: 'Toute la bordure sud appartient à la forêt domaniale, un massif parsemé de plus de trois cents mares. Le **chemin Saint-Nicolas** s’y enfonce entre deux rideaux de feuillage. Au bois, une grosse fourmi sur une souche fait son métier : elle ne justifie ni crainte ni produit. Rapportez-la en revanche avec un stère de bûches, rangez le tout contre la maison sous une bâche, et vous lui offrez du bois humide à portée de charpente. Les bûches se stockent surélevées, ventilées, à distance du mur.',
        photo: photoVille('noiseau', 'chemin-saint-nicolas.jpg', 'Allée de terre claire bordée de feuillus, le chemin Saint-Nicolas en forêt Notre-Dame, à Noiseau', 'Le **chemin Saint-Nicolas** : en forêt, on laisse la charpentière à ses souches ; on évite seulement de la ramener avec les bûches.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Saint_Nicolas_-_Noiseau_(FR94)_-_2022-05-02_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis noires, jaunes ou géantes à Noiseau : le tri en quatre fiches',
    intro: 'Un jardinier distingue le plant de la mauvaise herbe ; le même coup d’œil sert ici. Regardez la grandeur, la teinte et l’endroit où l’insecte se promène, puis choisissez la fiche qui colle. Un cliché net fera le reste.',
    items: [
      {
        nom: 'Lasius niger, la fourmi noire des jardins',
        texte: 'Celle du potager, de la terrasse et du bocal de miel. L’ouvrière, brun-noir, mesure **3 à 5 mm**. Au sein du nid, on compte de **5 000 à 15 000** habitantes et une reine dont la vie se chiffre en **décennies** : vingt ans environ, 28 ans et 8 mois pour la championne de laboratoire. Attendre qu’elle meure n’est donc pas un plan.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : utile entre deux rangs de légumes, indésirable sur le plan de travail d’une cuisine noiséenne.' },
      },
      {
        nom: 'Monomorium pharaonis, la fourmi pharaon',
        texte: 'Couleur de miel clair, **1,5 à 2,5 mm** : il faut se pencher pour la voir. Le potager ne l’intéresse en rien, car elle réside toute l’année dans des **bâtiments chauffés**, immeubles, résidences ou hôpitaux. Noiseau a un tiers d’appartements : elle mérite donc d’être envisagée dès qu’une fourmi minuscule circule en février autour d’un lavabo. L’aérosol est à bannir : le traitement se fait à l’appât, et rien qu’à l’appât.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence de Noiseau, une minuscule fourmi jaune en plein hiver doit alerter tout le palier.' },
      },
      {
        nom: 'Camponotus ligniperda, la fourmi charpentière',
        texte: 'La plus grande des quatre : de **7 à 15 mm** pour les ouvrières, autour de **19 mm** pour une reine. Elle installe ses galeries dans une pièce de bois **mouillée ou altérée** et repousse au-dehors une sciure claire, pareille à celle d’un crayon que l’on taille. Ses vols nuptiaux se concentrent en **mai et juin**, plus rarement en août. Une cabane adossée au bois Notre-Dame lui conviendrait, une charpente saine et sèche non.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : de la sciure sous l’abri de jardin, et c’est l’état du bois qu’il faut examiner en premier.' },
      },
      {
        nom: 'Tetramorium, la fourmi des gazons',
        texte: 'Petite, **brun foncé**, elle peuple les **pelouses**, le dessous des **dalles** et l’intervalle des **pavés**. On la remarque au sable qu’elle remonte entre deux joints. Aucune raison de la combattre à cet endroit. Si elle passe sous la porte, un point de gel et un bourrelet neuf suffisent en général.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sur une allée de lotissement, elle remonte un peu de sable, qu’un coup de balai efface.' },
      },
    ],
  },
  local: {
    titre: 'Jardins, bulbes et moissons : l’année des fourmis à Noiseau',
    paras: [
      'Les premiers lotissements, **la Fontaine de Villiers**, **la Haute Borne** et **les Jardins de Noiseau**, ont été tracés le long de l’actuelle D136. Leurs acheteurs y bâtissaient de modestes pied-à-terre, utilisés comme résidence secondaire. Une construction légère, reprise et agrandie au fil des générations, garde des raccords : une extension accolée à un pignon, une ancienne porte murée, une dalle coulée contre une autre. Ce sont ces coutures qu’une ouvrière explore, et nous avec elle.',
      'Un jardin riche abrite des fourmis, et c’est bon signe. Selon l’université du Kentucky, elles aèrent le sol et recyclent les débris. Vous pouvez donc planter tulipes et narcisses sans les déloger. Une seule précaution, tirée des conseils de l’université de Californie : pas de massif ni de paillage au contact de la façade. Un bulbe se plaît aussi bien un pas plus loin, et la file perd son raccourci.',
      'La station de Limeil-Brévannes, à cinq kilomètres, donne une idée du climat : **12,5 °C** de moyenne et **656,1 mm** de pluie par an sur 1991-2020. Mai y est le mois le plus arrosé, avec 66,7 mm. Dehors, l’activité s’endort puis repart avec la douceur. Dans une résidence chauffée, elle ne connaît pas de pause. Notez simplement le mois de la première apparition : cette date vaut presque un diagnostic.',
      'La **ferme briarde** du village fonctionne toujours. Dans un bâtiment agricole, ce sont les pièces où l’on mange et où l’on se lave qui intéressent les fourmis, bien plus que le hangar. Notre intervention s’y limite aux locaux clos : bureau, vestiaire, réfectoire, logement. Pour les vols d’ailés qui surprennent en fin de printemps, notre article [fourmis volantes : que signifient-elles](/blog/fourmis-volantes-maison) évite bien des frayeurs.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Noiseau (94880) : quatre temps, un seul but, la reine',
    etapes: [
      { t: 'Vous racontez, nous trions', x: 'Depuis quand, à quelle heure, dans quelle pièce, à quel étage ? Ces réponses et un cliché suffisent en général à écarter trois espèces sur quatre. Le prix est donné à ce stade : **dès 120 € TTC** pour un appartement, sur devis gratuit pour une maison avec terrain ([combien coûte un traitement](/tarifs/fourmis)).' },
      { t: 'Nous suivons, sans rien écraser', x: 'La file est notre guide, alors on la laisse marcher. Le technicien note d’où elle surgit, ce qu’elle emporte et la vitesse à laquelle elle repart. Dehors, il soulève un pot, sonde une lame, écarte une bordure. À la fin, il désigne un nid probable et, à coup sûr, une porte d’entrée.' },
      { t: 'Elles emportent leur traitement', x: 'De minuscules dépôts de **gel appât professionnel** sont laissés sur le trajet, avec une recette qui plaît à l’espèce reconnue. Chaque ouvrière repart le jabot plein et partage ; de bouche en bouche, la reine est servie à son tour. Ainsi s’obtient l’élimination de la colonie. Une cavité accessible reçoit en outre un traitement direct, de la main d’un technicien **Certibiocide**.' },
      { t: 'Nous fermons derrière elles', x: 'Le trou est bouché quand il ne sert plus. En général, le changement saute aux yeux sous **48 h** ; un grand nid peut réclamer des semaines avant de s’éteindre. Une visite de contrôle est prévue, une seconde application si besoin. Vous êtes couvert **un an**, avec un document pour votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Noiseau (94880) : cinq appels types, cinq réponses',
    cas: [
      { t: '« Elles sortent de la jardinière du balcon »', x: 'Le terreau d’un bac abrite la colonie, et la porte-fenêtre est à trente centimètres. Nous traitons le bac comme un nid accessible, plaçons un point de gel au rail, et vous proposons de surélever la jardinière sur des cales.' },
      { t: '« Elles arrivent par l’extension »', x: 'Entre la maison d’origine et la pièce ajoutée, le joint a travaillé. La file suit cette ligne du sol au plafond. Un appât posé à la base de la fente, puis un joint souple une fois la circulation arrêtée : le reste du mur n’est pas touché.' },
      { t: '« Il y a de la poudre de bois dans la cabane »', x: 'Au fond du terrain, la cabane repose à même la terre et sa traverse est noire d’humidité. Galeries de charpentière. Le traitement atteint le nid dans la traverse ; vous décidez ensuite de la remplacer, et nous vous expliquons comment isoler la suivante du sol.' },
      { t: '« Tout l’étage en a, sauf le deuxième »', x: 'Dans une résidence, des fourmis pâles longent les tuyaux de trois appartements superposés. L’étage épargné ne l’est qu’en apparence. Nous demandons à visiter la colonne entière, posons les appâts simultanément et rendons un compte rendu commun.' },
      { t: '« C’est juste devant l’école, sur le trottoir »', x: 'Une fourmilière dans un joint de bordure ne menace pas les enfants. Nous le disons franchement et ne traitons pas. Si des ouvrières rejoignent la cantine ou une classe, l’affaire change : gel hors de portée, un soir ou un mercredi.' },
    ],
  },
  quiPaie: {
    titre: 'À Noiseau, qui règle le traitement des fourmis ? Trois situations',
    paras: [
      '**Vous possédez votre maison.** Le traitement est à votre charge, et le terrain aussi. Mieux vaut alors dépenser au bon endroit : un point d’entrée traité et refermé coûte moins d’efforts qu’une pelouse arrosée de produit, laquelle se repeuplera depuis la parcelle voisine.',
      '**Vous louez.** Le propriétaire doit vous remettre un logement **décent** (article 6 de la loi du 6 juillet 1989) ; d’après service-public.fr, cela exclut nuisibles et parasites. S’il existait un nid avant vous, ou si la cause tient au bâtiment, joint ouvert ou bois gâté, c’est à lui de payer. Si l’invasion fait suite à votre façon d’occuper les lieux, la dépense vous revient. Un courrier daté, avec deux photos, fixe les faits.',
      '**Vous vivez en résidence.** Un tiers des logements noiséens est dans ce cas. Dès que les fourmis passent d’un appartement à l’autre, le **syndic** ou le **bailleur** prend la main ; le traitement des couloirs et des gaines peut ensuite être réparti dans les charges. Les textes et les cas limites sont réunis dans [notre guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les fourmis à Noiseau ?', a: 'Pour un appartement, comptez **120 € TTC** au départ. Une maison avec terrasse, cabane ou véranda passe par un devis gratuit, préparé sur photos. Les cas de figure sont résumés dans nos [tarifs anti-fourmis](/tarifs/fourmis).' },
    { q: 'J’ai planté des bulbes et des fourmis les entourent : vont-elles les abîmer ?', a: 'Rien ne l’indique : elles profitent de la terre ameublie. L’université du Kentucky conseille de les laisser au jardin tant qu’elles n’y causent pas de dégâts. Gardez seulement vos massifs à distance de la façade.' },
    { q: 'Mon potager grouille de fourmis : puis-je le faire traiter ?', a: 'Nous préférons ne pas le faire. Un légume n’a rien à gagner à côtoyer un insecticide, et les fourmis du potager travaillent la terre. Notre traitement se cantonne à la maison, à la terrasse et aux boiseries atteintes.' },
    { q: 'Notre pavillon vient d’un lotissement ancien, agrandi plusieurs fois : où chercher l’entrée ?', a: 'Aux raccords. Entre la partie d’origine et l’agrandissement, le mur, le sol et le toit bougent différemment, et une fente apparaît. Suivez la file à la lampe jusqu’à ce trait. Nous commençons par là, tout simplement.' },
    { q: 'Les champs de la route de La Queue-en-Brie amènent-ils des fourmis après la moisson ?', a: 'Pas comme ils peuvent amener des rongeurs. Une colonie vit dans le sol et n’émigre pas parce que le blé est coupé. Si une file apparaît en août, cherchez plutôt un fruit tombé, une gamelle ou une poubelle entrouverte.' },
    { q: 'Notre maison touche presque le bois Notre-Dame : que surveiller au printemps ?', a: 'Le bois mort que vous avez vous-même rapproché : bûches, piquets, vieille balançoire, cabane. La charpentière y élit domicile s’il reste mouillé. Entre mai et juin, ajoutez à la liste tout vol d’insectes ailés au départ d’une boiserie.' },
    { q: 'Les mares et le ru rendent-ils les maisons plus vulnérables ?', a: 'L’eau n’attire pas la fourmi, le bois trempé si. Près du Morbras ou du ru de la Fontaine de Villiers, contrôlez ce qui touche le sol : bas de portail, marche, caillebotis. Une pièce qui sèche en une journée ne pose pas de difficulté.' },
    { q: 'J’habite au deuxième étage d’une résidence noiséenne : comment sont-elles montées ?', a: 'Soit par une plante, un balcon ou un câble, et il s’agit d’une fourmi du dehors ; soit elles n’ont jamais quitté l’immeuble. Taille minuscule et teinte jaune orientent vers la seconde réponse. Le [tableau des espèces](/fourmis) permet de comparer.' },
    { q: 'Peut-on traiter mon appartement sans prévenir les voisins ?', a: 'Oui pour une fourmi noire venue du balcon. Non, ou mal, pour la pharaon : elle habite le bâtiment, et votre logement serait repeuplé par la gaine. Nous vous dirons à quelle situation vous avez affaire avant d’aller plus loin.' },
    { q: 'La ferme ou un local agricole peut-il vous appeler ?', a: 'Bien sûr, pour les bureaux, le vestiaire, la pièce de repas ou le logement. Nous restons à l’écart des grains et des animaux. Une fiche décrit chaque point d’appât, pour que personne ne le déplace en nettoyant.' },
    { q: 'Traitez-vous la maternelle et l’élémentaire de Noiseau ?', a: 'Sur demande de la direction ou de la commune, oui, quand les classes sont vides. Un gymnase, un club-house de tennis ou une salle associative suivent la même règle : horaires creux, gel invisible, pas de vaporisation.' },
    { q: 'Est-ce une urgence si des fourmis envahissent la chambre du bébé ?', a: 'Pour nous, oui. Écartez le lit du mur, secouez les draps, retirez biberons et biscuits, puis appelez le **07 68 07 72 19**, même un soir ou un samedi. N’utilisez aucun insecticide dans la pièce.' },
    { q: 'Écraser ou aspirer les fourmis en attendant, est-ce utile ?', a: 'Cela soulage la vue, rien de plus : les disparues sont remplacées depuis le nid. Et une piste effacée ne peut plus nous conduire à l’entrée. Si vous pouvez patienter un jour, laissez-en marcher quelques-unes et fermez le sucrier.' },
    { q: 'Les fumigènes à déclencher soi-même règlent-ils le problème ?', a: 'L’université du Kentucky a examiné ces diffuseurs : leur brouillard n’atteint pas les insectes réfugiés dans les fentes. Vous désinsectisez surtout l’air et les meubles. Contre une colonie, un point de gel bien placé fait mieux qu’une pièce enfumée.' },
    { q: 'En combien de temps une colonie disparaît-elle ?', a: 'En général, vous voyez la différence sous **48 h**. L’université de Californie parle de 5 à 10 jours pour une chute nette avec un appât, et de plusieurs semaines pour venir à bout de la colonie entière. Une grosse fourmilière ne s’éteint pas en une nuit.' },
    { q: 'Dois-je vider mes placards avant votre arrivée ?', a: 'Non. Libérez seulement le bas de l’évier et la plinthe où passe la file. Les aliments ouverts vont dans des bocaux. Inutile de déménager la vaisselle : le gel ne se pose ni sur les étagères ni près des assiettes.' },
    { q: 'Vos techniciens sont-ils formés aux produits qu’ils utilisent ?', a: 'Oui, tous détiennent le **Certibiocide**, certificat obligatoire pour l’usage professionnel de ces produits. En pratique, cela se traduit par de petites doses, un emplacement réfléchi et des explications claires si vous avez de jeunes enfants ou un chat.' },
    { q: 'Et si la même fourmi réapparaît l’été prochain ?', a: 'Tant que douze mois ne se sont pas écoulés, la garantie fonctionne : un message, et nous venons voir ce qui a changé. Une autre espèce, ou une dépendance non traitée au départ, donne lieu à un nouveau devis.' },
    { q: 'Quelles villes proches de Noiseau couvrez-vous ?', a: 'Celles qui la touchent : [Ormesson-sur-Marne](/fourmis/ormesson-sur-marne) au nord, [La Queue-en-Brie](/fourmis/la-queue-en-brie) à l’est, [Sucy-en-Brie](/fourmis/sucy-en-brie) au sud comme à l’ouest. Partout, notre [prestation anti-fourmis](/services/fourmis) suit les mêmes étapes.' },
    { q: 'Comment vous joindre depuis Noiseau ?', a: 'Au **07 68 07 72 19**, par appel ou sur WhatsApp, chaque jour de la semaine. Une photo de la fourmi vaut mieux qu’une longue description. Le chiffrage arrive par écrit et ne vous engage en rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_NO,
    WIKI_NO,
    WIKI_FO,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Noiseau (94880) : sept réponses courtes pour s’en débarrasser',
      points: [
        '**Au jardin ?** On les laisse, elles entretiennent la terre.',
        '**À la cuisine ?** On suit la file jusqu’à son trou, sans l’effacer.',
        '**Une bombe ?** Non : le nid survit et l’appât est boudé.',
        '**Le bon produit ?** Un gel accordé à l’espèce, que la colonie se partage.',
        '**Combien ?** Dès 120 € TTC en appartement, devis gratuit en maison ([grille des prix](/tarifs/fourmis)).',
        '**Et après ?** Un contrôle, douze mois de garantie, une attestation.',
        '**Quand ?** Tous les jours, soirs et dimanches, au 07 68 07 72 19.',
      ],
    },
    barometre: 'D’où viennent ces nombres ? Du recensement pour les logements, d’articles encyclopédiques pour la commune et les insectes, de deux universités américaines pour les appâts. Tout est lié en fin de page, et [les fiches des fourmis franciliennes](/fourmis) vont plus loin.',
    interventionNote: 'Ce déroulé vaut pour Noiseau ; les cas particuliers et les questions techniques sont traités sur [la page générale du service fourmis](/services/fourmis). Si l’insecte vous semble trop gros, trop clair ou ailé, passez d’abord par [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Du plus doux au plus ciblé : les traitements anti-fourmis employés à Noiseau',
      intro: 'Nous montons les marches une à une. Si la première suffit, nous n’allons pas à la suivante.',
      items: [
        { t: '1. Retirer l’intérêt', x: 'Un fruit entamé, un sirop qui goutte, une gamelle : sans récompense, la file s’amincit. C’est gratuit, et cela prépare le succès de l’appât.' },
        { t: '2. Couper le pont', x: 'Rameau contre le volet, massif contre le crépi, câble qui pend : la végétation et le paillage doivent rester loin des murs, conseille l’université de Californie.' },
        { t: '3. Nourrir la colonie au gel', x: 'Le cœur du travail. L’appât voyage de l’ouvrière à la larve, puis à la pondeuse. Sa recette dépend de l’espèce et change selon la saison.' },
        { t: '4. Ouvrir le nid', x: 'Seulement s’il est à portée : traverse de cabane, bac de terreau, dessous de dalle. L’application est faite dans la cavité par un professionnel **Certibiocide**.' },
        { t: '5. Refermer la maison', x: 'Seuils, fenêtres, tuyaux et câbles : l’université du Kentucky recommande de les calfeutrer. Nous le faisons en dernier, quand plus rien ne circule.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qu’une société de désinsectisation change contre les fourmis à Noiseau',
      items: [
        { t: 'Moins de produit', x: 'Quelques points de gel remplacent un arrosage de terrasse.' },
        { t: 'Moins de hasard', x: 'Une espèce nommée, donc un appât choisi et non deviné.' },
        { t: 'Moins de surprise', x: 'Le devis précède la visite et reste écrit.' },
        { t: 'Moins de voisinage fâché', x: 'En résidence, un seul interlocuteur coordonne les étages.' },
        { t: 'Moins de regards', x: 'Une voiture banalisée se demande au moment du rendez-vous.' },
        { t: 'Moins de récidives', x: 'Un an de garantie et une liste d’ouvertures à surveiller.' },
      ],
    },
    attente: {
      titre: 'D’ici notre passage à Noiseau : les bons gestes du jardinier',
      faire: [
        'Filmer la **file** quelques secondes avec le téléphone.',
        'Rentrer les **pots** qui touchent la porte-fenêtre.',
        'Mettre le **compost de cuisine** dehors chaque soir.',
        'Conserver une fourmi dans un **petit pot fermé**.',
        'Repérer l’**heure** où elles sont les plus actives.',
      ],
      eviter: [
        'Retourner la **fourmilière** à la bêche contre la maison.',
        'Vaporiser une **décoction maison** sur le trajet.',
        'Répandre de la **poudre insecticide** près du potager.',
        'Reboucher la **fissure** le matin même.',
        'Couvrir la **sciure** ou l’aspirer avant de l’avoir photographiée.',
      ],
      note: 'La file passe entre l’évier et la corbeille à pain ? Lisez en attendant [nos conseils pour une cuisine sans fourmis](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Noiseau, un studio et une maison d’angle avec cabane, véranda et terrasse n’ont pas le même devis. Dites-nous le type de logement, l’étage, les annexes et l’espèce supposée : le traitement anti-fourmis est chiffré sur cette base.',
    garantie: {
      titre: 'Notre garantie contre les fourmis à Noiseau, sans petites lignes',
      paras: [
        'Durée : **douze mois**. Objet : l’espèce identifiée, dans les pièces inscrites au compte rendu. Effet : un nouveau passage et un complément de traitement. La garantie ne transforme pas votre pelouse en désert, et ce n’est pas ce que nous vendons.',
        'Pour qu’elle joue, prévenez-nous dès les premières ouvrières au lieu de sortir une bombe. Un produit de grande surface pulvérisé sur le gel l’annule, au sens propre : plus aucune fourmi n’y touche. Si la source est chez le voisin, notre rapport sert de base à la discussion.',
      ],
    },
    pros: {
      titre: 'Exploitation, école, gymnase, résidence : les fourmis chez les professionnels de Noiseau',
      intro: 'Chaque lieu a son heure creuse et son responsable. Il nous faut les deux pour intervenir proprement.',
      items: [
        { t: 'Exploitation agricole', x: 'Locaux de vie et bureaux traités, stocks et bêtes laissés à l’écart, repères posés à côté de chaque appât.' },
        { t: 'Écoles et salles de sport', x: 'Travail en l’absence du public, dépôts inaccessibles, note remise à la mairie ou à la direction.' },
        { t: 'Syndics', x: 'Colonnes d’appartements visitées d’un seul tenant, bilan par logement et par gaine.' },
        { t: 'Commerces alimentaires', x: 'Notre exterminateur passe rideau baissé et remet la preuve d’intervention attendue par le règlement (CE) 852/2004.' },
      ],
    },
    prevention: {
      titre: 'Garder ses fourmis au jardin : la prévention à la noiséenne',
      items: [
        { t: 'Une bande nue', x: 'Gravier ou terre sans plante le long du mur : l’ouvrière y est à découvert, et vous la voyez.' },
        { t: 'Des bois sur cales', x: 'Cabane, pergola, bûches et palissade ne doivent jamais toucher le sol mouillé.' },
        { t: 'Des raccords souples', x: 'Entre maison et extension, un joint élastique suit les mouvements là où le ciment casse.' },
        { t: 'Un compost éloigné', x: 'Au fond du terrain plutôt que sous la fenêtre de la cuisine.' },
        { t: 'Une table propre', x: 'Après le repas dehors, un coup d’éponge vaut mieux qu’un piège.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Noiseau (94880) : ce que nous faisons passer en premier',
      paras: [
        'Un nourrisson, une personne fragile, un essaim qui sort du plancher, un commerce contrôlé le lendemain : ces **urgences** bousculent notre planning. Une fourmilière sous le cerisier attendra. Dites-nous simplement ce que vous voyez, et nous ferons le tri avec vous.',
        'La ligne **07 68 07 72 19** est ouverte sept jours sur sept, soirées incluses. Notre **exterminateur** se met en route depuis Saint-Maurice avec ses appâts et ses joints, prêt à commencer le traitement dès l’espèce confirmée.',
      ],
    },
    mairieNote: 'Pour une file dans un gymnase, une classe ou une salle municipale, prévenez la mairie de Noiseau, qui décidera du traitement. Dans un logement, l’interlocuteur est le propriétaire ou le syndic ; la mairie n’entre en jeu qu’en cas d’insalubrité.',
  },
}

export default fiche
