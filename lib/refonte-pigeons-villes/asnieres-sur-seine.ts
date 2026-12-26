// Dépigeonnage à Asnières-sur-Seine (26/12/2026). Angle : le support décide, brique, joint, béton ou métal, de la cour de brique rouge aux quais.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/asnieres-sur-seine.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('92004', 'Asnières-sur-Seine')
const INSEE = { label: 'Insee, dossier complet, Asnières-sur-Seine (92004), RP 2023 : période d’achèvement et types de logement', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92004' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Posez la main sur votre façade. Brique rouge, enduit lisse, béton, ferronnerie ? La réponse compte plus que le nombre de pigeons. À Asnières-sur-Seine, notre dépigeonnage part du mur : ce qu’il supporte, ce qui le tache, l’endroit où une attache tiendra. L’oiseau change de perchoir, la brique garde sa couleur.',
  societe: {
    titre: 'Société de dépigeonnage à Asnières-sur-Seine (92600) : parler brique avant de parler pigeon',
    paras: [
      'Une protection vaut ce que vaut son ancrage. Vous pouvez choisir le plus beau filet du monde : si la cheville tourne dans un joint friable, il pendra au premier orage. C’est par là que tout dépigeonnage devrait débuter, et c’est par là que notre **société de dépigeonnage** démarre à Asnières-sur-Seine, une ville où alternent maisons de ville, pavillons et immeubles d’époques très éloignées. On touche, on sonde, on regarde comment l’eau coule. Ensuite, on parle d’oiseaux.',
      'La brique mérite cette attention. En **1934**, une cité-jardin aux immeubles de brique rouge séparés par des espaces verts a vu le jour sur d’anciens champs. D’autres façades de la ville marient brique, enduit et bois. Sur ce fond coloré, une coulure blanche se repère de loin, et un trou mal placé aussi. Le bon geste consiste à viser le **joint**, qui se rebouche, plutôt que la brique, qui ne se remplace pas si facilement.',
      'L’équipe quitte **Saint-Maurice** et peut vous rendre visite un soir ou un dimanche au tarif d’un jour ordinaire. Elle s’occupe d’un appui de fenêtre comme d’une cour, d’une façade ou d’une toiture ; ces derniers travaux passent par un devis. Si un vieux nid laisse échapper de petites bêtes sauteuses ou piqueuses, notre page [puces à Asnières-sur-Seine](/puces/asnieres-sur-seine) aide à ne pas les confondre.',
    ],
  },
  chiffres: [
    { valeur: '7 540', texte: 'résidences principales d’Asnières datent de 1919 à 1945, soit près d’une sur cinq : l’âge des cités de brique et des cours ouvertes.', source: INSEE },
    { valeur: '91,9 %', texte: 'des logements étaient des appartements en 2023. Une façade s’y partage, et la décision de la percer également.', source: INSEE },
    { valeur: '19 485', texte: 'habitants au km² environ. Les murs se font face, et un perchoir fermé d’un côté de la cour se retrouve parfois de l’autre.', source: GEO },
    { valeur: '35 à 37 jours', texte: 'séparent l’éclosion des premiers vols chez le biset. Le temps de faire réparer un joint avant d’y fixer quoi que ce soit.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Brique, fonte, verre, enduit : les supports à pigeons d’Asnières-sur-Seine',
    intro: 'Cinq lieux, cinq matières. La question posée à chaque fois est double : où l’oiseau se tient-il, et dans quoi peut-on accrocher une barrière ?',
    zones: [
      {
        nom: 'Le square Paul-Bert et les cours de brique',
        texte: 'Une cour en U, de hautes travées rouges et blanches, une forêt de petits garde-corps. Vue du milieu, c’est un **amphithéâtre** : un pigeon peut passer d’un appui au suivant sans quitter l’abri. La maçonnerie alterne brique et parties claires, donc deux duretés et deux porosités. Nous privilégions une fixation sur le métal des garde-corps lorsque leur état le permet, et le joint quand il faut entrer dans le mur.',
        photo: photoVille('asnieres-sur-seine', 'square-paul-bert.jpg', 'La cour sablée et les immeubles de brique rouge du square Paul-Bert à Asnières-sur-Seine', 'Le **square Paul-Bert** : autour d’une cour fermée sur trois côtés, les appuis de fenêtre se répètent à chaque étage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Paul_Bert_-_Asni%C3%A8res-sur-Seine_(FR92)_-_2024-04-01_-_1.jpg'),
      },
      {
        nom: 'La cité-jardin des Grésillons et le nord de la ville',
        texte: 'Des immeubles rouges, des balcons, des pelouses et de grands arbres entre les bâtiments. Le décor réunit deux tables d’hôte : le **ramier** dans les branches, le biset sur la maçonnerie. Dans un ensemble cohérent comme celui-ci, une protection vert vif ou un grillage brillant jurerait. Un filet sombre, posé en retrait de la rambarde, respecte le rythme des façades. L’accord du bailleur ou de la copropriété vient avant les mesures.',
        photo: photoVille('asnieres-sur-seine', 'cite-gresillons-allee.jpg', 'Allée intérieure de la cité-jardin des Grésillons, immeubles de brique et pelouses', 'La **cité-jardin des Grésillons** : la verdure d’un côté, la brique de l’autre, et des balcons entre les deux.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_jardins_des_Gr%C3%A9sillons_int%C3%A9rieur.jpg'),
      },
      {
        nom: 'L’ancienne gare des Carbonnets',
        texte: 'Fonte, verre, briques décorées : cette halle désaffectée, photographiée ici en 2010, illustre ce qu’un bâtiment à l’abandon peut offrir à des oiseaux. Une vitre cassée devient une porte, une **poutrelle** devient un lit. Le principe vaut pour un entrepôt, un garage ou un atelier privé fermé depuis longtemps. Avant d’y stocker de nouveau du matériel, on inspecte, on nettoie, on bouche les jours, dans cet ordre.',
        photo: photoVille('asnieres-sur-seine', 'gare-lisch.jpg', 'La structure métallique et vitrée de l’ancienne gare des Carbonnets à Asnières-sur-Seine', 'L’**ancienne gare des Carbonnets** en 2010 : quand un vitrage est ouvert, une charpente métallique devient un abri.', 'Nicolas Vigier', 'CC0', 'https://commons.wikimedia.org/wiki/File:Gare_des_Carbonnets,_ancienne_gare_du_Champ_de_Mars,_en_Mai_2010_01.jpg'),
      },
      {
        nom: 'La rue de Nanterre et les maisons à tourelle',
        texte: 'Pignon orné de bois, bandeaux de brique, tourelle coiffée d’ardoise, souches de cheminées : une maison de ce genre multiplie les **petites saillies**. Aucune n’est grande, mais certaines peuvent rester à l’abri de la pluie. La protection se fait au détail, corniche par corniche, avec des longueurs courtes. Sur le bois, on évite la colle qui arrache la peinture ; sur l’ardoise, personne ne perce.',
        photo: photoVille('asnieres-sur-seine', 'maison-rue-de-nanterre.jpg', 'Maison de brique et d’enduit à pignon orné de bois, tourelle coiffée d’ardoise et cheminées de brique, rue de Nanterre à Asnières-sur-Seine', 'Une maison de la **rue de Nanterre** : pignon, tourelle et bandeaux de brique, chaque saillie se traite séparément.', 'Rc1959', 'CC0', 'https://commons.wikimedia.org/wiki/File:Maison_rue_de_Nanterre,_Asni%C3%A8res-sur-Seine..jpg'),
      },
      {
        nom: 'Le boulevard Voltaire et le quartier des Philosophes',
        texte: 'Résidences enduites de clair, balcons métalliques en retrait, commerces au rez-de-chaussée, quelques façades de brique plus anciennes : l’axe est en transformation. Sur un **enduit récent**, la difficulté s’inverse. Le mur paraît sain, mais il peut cacher un isolant qui n’offre aucune prise. Une cheville trop courte n’y tient pas. On cherche alors la structure derrière, ou l’on se raccroche au garde-corps.',
        photo: photoVille('asnieres-sur-seine', 'boulevard-voltaire.jpg', 'Immeubles et commerces le long du boulevard Voltaire à Asnières-sur-Seine', 'Le **boulevard Voltaire** : balcons en retrait et enduits clairs, où l’ancrage demande un vrai repérage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Voltaire_-_Asni%C3%A8res-sur-Seine_(FR92)_-_2024-04-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Sur la brique ou dans l’arbre : quel pigeon avez-vous à Asnières-sur-Seine ?',
    intro: 'Le support choisi par l’oiseau en dit déjà long. Le cou, le nid et la tache au mur confirment.',
    items: [
      {
        nom: 'Le biset préfère le dur',
        texte: 'Pierre, brique, poutrelle : il aime ce qui ne bouge pas. Son ancêtre sauvage niche dans les rochers, et il en a gardé le réflexe. Reconnaissez-le à son **plumage gris-bleu** et aux reflets violets de sa gorge. Quand il a élevé une nichée quelque part, il peut reprendre le même nid. Fermer l’appui est la seule réponse qui tienne dans la durée.',
        photo: { ...PH_BISET, legende: 'Des **pigeons bisets** : gris, trapus, à l’aise sur tout ce qui ressemble à un rocher.' },
      },
      {
        nom: 'Le ramier préfère le souple',
        texte: 'Une branche de platane, le lierre d’un mur, le feuillage d’une jardinière. Il dépasse le biset en taille et montre, une fois adulte, une **barre blanche au cou**. Des allées plantées comme celles d’une cité-jardin peuvent lui plaire. S’il se contente de l’arbre, votre façade n’a besoin de rien ; protégez plutôt la table ou la terrasse située dessous.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** et ses jeunes : dans un arbre, sa présence ne demande aucune pose.' },
      },
      {
        nom: 'Le nid se cale dans un creux',
        texte: 'Derrière un pot, entre deux conduits, sur le dessus plat d’un pilier de brique. Quelques tiges retenues par un rebord, puis deux œufs. Dès cet instant, le code de l’environnement interdit d’y porter la main. Repérez simplement la **nature du support** à cet endroit : la barrière sera préparée pendant la couvaison et posée une fois les jeunes partis.',
        photo: { ...PH_NID, legende: 'Un **nid garni** au creux d’un bac : on note le support, on ne touche pas au contenu.' },
      },
      {
        nom: 'La tache s’incruste dans les pores',
        texte: 'Une brique poreuse absorbe ce qu’un carrelage laisse en surface. Plus la fiente reste, plus la marque s’installe, d’autant que son **acidité** s’attaque aussi à la pierre, rappelle la Ville de Paris. Frotter à sec fait entrer la saleté et sortir la poussière. L’eau, le temps et une brosse souple font mieux, avec un masque dès que la couche est épaisse.',
        photo: { ...PH_FIENTES, legende: 'Une **accumulation sur un rebord** : sous la croûte, le matériau travaille en silence.' },
      },
    ],
  },
  local: {
    titre: 'Ce que votre mur d’Asnières-sur-Seine dit au poseur, et ce qu’il dit au pigeon',
    paras: [
      'Prenons un mur de brique. Pour l’oiseau, seule compte la partie qui dépasse : appui, bandeau, chapeau de pilier. Pour nous, l’intérêt se trouve entre les briques. Un joint sain accepte une petite fixation, et le jour où vous la retirez, un peu de mortier efface la trace. Un joint qui s’effrite sous l’ongle annonce autre chose : **la réparation d’abord**, par un maçon, puis la protection.',
      'Continuons avec le béton des résidences d’après-guerre. Il porte bien, mais il se fissure parfois autour des garde-corps. Une chute d’eau chargée de fientes, qui stagne toujours au même point, n’arrange rien. Nous évitons d’ajouter un trou à côté d’un éclat existant et nous signalons ce que nous voyons, sans nous substituer à un diagnostic de structure : ce n’est **pas notre métier**, et nous préférons le dire.',
      'Le métal, enfin. Rambardes ouvragées, marquises, poutrelles d’atelier : on peut y serrer un collier sans rien percer. C’est la solution la plus douce, à condition que la peinture tienne et que la rouille n’ait pas creusé la pièce. Une fixation serrée sur un barreau malade finit en deux morceaux. Le **nettoyage préalable** sert aussi à cela, révéler l’état réel sous la saleté.',
      'Et l’humidité, dans une ville où les anciens bras de la Seine ont été remblayés ? Elle concerne surtout les pieds de mur et les demi-sous-sols, loin des perchoirs. En hauteur, c’est la pluie qui décide. Une face exposée se lave un peu toute seule, une face abritée garde tout. Ne vous fiez donc pas à la propreté du côté rue : **allez voir le côté cour**, celui que la pluie n’atteint pas.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Asnières-sur-Seine (92600) : du sondage du mur à la dernière attache',
    etapes: [
      { t: 'Reconnaître la matière', x: 'Envoyez une photo rapprochée du mur, en plus de celle des oiseaux. Brique, enduit, béton ou métal : cette information oriente déjà le devis. Il commence à **150 € TTC** pour un balcon ou un rebord, pose comprise ; une cour, une façade ou un toit sont chiffrés à part, gratuitement ([page tarifs pigeons](/tarifs/pigeons)).' },
      { t: 'Libérer la surface', x: 'Les fientes sont imbibées, soulevées, mises en sacs. Sur la brique, on procède de bas en haut puis on rince légèrement, pour éviter les auréoles. Un **essai sur quelques briques** précède le reste. Vient ensuite la désinfection, par un technicien équipé d’un masque et de gants.' },
      { t: 'Tester l’ancrage', x: 'Une attache est mise en place et sollicitée à la main avant les autres. Si elle bouge, nous changeons d’endroit ou de technique : collier sur métal, collage, vis dans le joint. C’est une minute investie pour éviter un **filet arraché** en février.' },
      { t: 'Tendre et fermer', x: 'Le câble prend sa place, la maille suit, les angles sont contrôlés au doigt. Pour un appui, les pics vont jusqu’au ras du tableau de fenêtre. La pose est **garantie un an** et réajustée si un oiseau trouve où se glisser.' },
    ],
  },
  cas: {
    titre: 'Oubliez l’exterminateur, regardez le mur : cinq cas d’école à Asnières-sur-Seine',
    cas: [
      { t: 'La cour rouge et blanche', x: 'Cas d’école : trois côtés d’immeuble, une vingtaine d’appuis salis et un syndic qui craint pour les briques. Nous proposerions un relevé des appuis réellement occupés, une fixation dans les joints et des pics courts, sans toucher aux autres fenêtres. Si les oiseaux dorment partout, un filet au-dessus de la cour devient l’autre option à chiffrer.' },
      { t: 'L’atelier resté fermé', x: 'Imaginons un local d’artisan racheté après des années d’inoccupation. Deux carreaux manquent, le sol est gris de fientes. L’acheteur ne balaie rien. On vérifie les poutres, on retire le dépôt à l’humide, on grillage les jours, et le vitrier remplace les carreaux ensuite.' },
      { t: 'Le balcon de résidence isolée par l’extérieur', x: 'Situation inventée : un occupant a vissé un crochet dans l’isolant, il est ressorti avec le filet. Nous reprendrions l’accroche sur la rambarde, en haut et en bas, avec un câble qui ne tire pas sur la façade. Le trou laissé dans l’enduit est à signaler au syndic, car l’eau aime y entrer.' },
      { t: 'La tourelle et la souche', x: 'Une maison ancienne, un perchoir unique : le bandeau sous la petite toiture conique. Dans cette hypothèse, un traitement de tout le toit serait absurde. Une longueur courbe de pics suffit, posée avec un accès défini au devis. Le propriétaire profite du passage pour faire examiner les autres rebords du toit.' },
      { t: 'La marquise du commerçant', x: 'Supposons un petit commerce près d’une gare, une marquise en fer et verre, des clients qui longent le mur pour éviter les taches. Des colliers sur les traverses portent un fil tendu, le verre reste lavable, rien n’est percé. Le seuil se nettoie en dernier.' },
    ],
  },
  quiPaie: {
    titre: 'Un mur commun, un balcon privé : la facture du dépigeonnage à Asnières-sur-Seine',
    paras: [
      '**Le mur ne vous appartient pas**, même s’il borde votre balcon. En copropriété, la façade est une partie commune : percer sans autorisation peut vous obliger à remettre en état. Demandez l’accord avant l’achat du matériel. Pour convaincre, un argument simple : la fixation se fait dans un joint ou sur le métal, et le devis le précise.',
      '**Le dépôt sur votre sol, lui, vous revient** s’il s’agit d’entretien courant. La liste des réparations locatives mentionne le nettoyage régulier des terrasses et des auvents. Un bailleur ne peut donc pas refaire votre ménage, mais il a tout intérêt à financer une barrière qui protège sa maçonnerie. Proposez-lui un partage, il sera peut-être moins réticent que vous ne le pensez.',
      '**Le toit, la cour et les pignons** entrent dans le budget de l’immeuble, avec l’appui du syndic. Pour un nourrissage organisé au pied des arbres, rappelez l’article 120 du règlement sanitaire départemental, qui interdit les dépôts attirant les pigeons. Notre dossier [nuisibles : la part du locataire, celle du propriétaire](/blog/nuisibles-location-copropriete-qui-paie) complète ces repères.',
    ],
  },
  faq: [
    { q: 'Comment enlever une tache de fiente sur une brique rouge ?', a: 'Humidifiez largement, laissez agir, puis passez une brosse souple sans appuyer. Évitez les produits acides, qui peuvent attaquer les joints, et la brosse métallique. Si la trace persiste, il s’agit peut-être d’une marque dans la matière. Essayez toujours sur une brique discrète.' },
    { q: 'Peut-on coller des pics sur de la brique ?', a: 'Oui, sur une surface propre, sèche et non friable. Une brique qui poudre ne retient aucune colle. Dans ce cas, une petite vis dans le joint est préférable. Nous décidons après le nettoyage, quand on voit enfin le support.' },
    { q: 'Quel prix pour protéger un balcon à Asnières-sur-Seine ?', a: 'Notre tarif débute à **150 € TTC**, pose comprise, pour un balcon ou un rebord. Un support abîmé, une grande hauteur ou une cour entière changent la donne et donnent lieu à un devis gratuit. Vous pouvez comparer sur [la fiche des prix](/tarifs/pigeons).' },
    { q: 'Ma cour de brique est protégée par le règlement de copropriété : que demander ?', a: 'Renseignez-vous sur les percements, les couleurs et la visibilité depuis la rue. Transmettez ensuite au syndic notre devis, qui indique le type d’ancrage. Une solution serrée sur les garde-corps, sans trou, peut obtenir un accord plus facilement.' },
    { q: 'Les arbres de la cité-jardin attirent-ils les pigeons sur nos balcons ?', a: 'Ils peuvent convenir au ramier, qui niche dans les branches et parfois dans un bac. Le biset, lui, cherche surtout un rebord sec. Identifiez l’espèce avant d’accuser les arbres : tailler ne changerait rien à un problème de façade.' },
    { q: 'Le mur sonne creux sous l’enduit : peut-on y accrocher un filet ?', a: 'Un son creux peut signaler un isolant ou un enduit décollé. Nous cherchons alors une autre prise, sur la rambarde ou dans la structure. Fixer dans la couche creuse reviendrait à accrocher le filet à du papier.' },
    { q: 'Des oiseaux entrent dans mon garage, que vérifier avant de fermer ?', a: 'Qu’il ne reste ni adulte, ni œufs, ni jeunes à l’intérieur, et que l’espèce ne soit pas protégée. Observez l’ouverture au lever du jour et en fin d’après-midi. Ensuite, un grillage ferme le passage tout en laissant l’air circuler.' },
    { q: 'Quand un nid abandonné peut-il quitter mon appui de fenêtre ?', a: 'Une fois sûr qu’il est vide, celui d’un pigeon des villes peut être retiré. Mouillez-le, portez gants et masque, mettez-le dans un sac fermé. En cas d’œufs, tout s’arrête : lisez [ce qu’il faut faire d’un nid](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'La pluie finit-elle par nettoyer la façade ?', a: 'Elle rince les parties exposées et salit celles du dessous. Sous un balcon ou dans une cour étroite, elle n’arrive pas. Compter sur elle revient à laisser le dépôt vieillir à l’endroit même où il est le plus épais.' },
    { q: 'Un dépigeonnage peut-il endommager mes murs ?', a: 'Nous réduisons ce risque en testant le nettoyage et l’ancrage avant de généraliser. Si le support est trop fatigué, nous le disons et nous reportons. Un maçon ou un façadier doit parfois passer en premier, et c’est à lui de se prononcer sur l’état du mur.' },
    { q: 'Les Asniérois près de la gare ont-ils plus de pigeons que les autres ?', a: 'Aucun comptage ne nous permet de l’affirmer. Une marquise, une terrasse de café ou un pont offrent des appuis et des miettes ; cela ne dit rien de votre immeuble. Fiez-vous aux traces sous vos fenêtres, pas à la réputation d’un secteur.' },
    { q: 'Quel danger représente un sac de vieilles fientes oublié à la cave ?', a: 'S’il est percé, il peut libérer des poussières irritantes ou porteuses de l’ornithose. Ne l’ouvrez pas et ne le videz pas. Humidifiez l’extérieur, placez-le dans un second sac et fermez. Les bons réflexes figurent dans [fientes : risques et méthode](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Existe-t-il un traitement anti-pigeons qui ne demande aucun trou ?', a: 'Dans plusieurs situations, oui : collier sur une rambarde, collage sur un appui sain, câble pris entre deux éléments métalliques. Tout dépend de ce que votre balcon propose. Une photo de la rambarde, entière, nous aide à répondre.' },
    { q: 'Les pigeons reviendront-ils si je retire la protection dans deux ans ?', a: 'Possible. La barrière ne dégoûte pas l’oiseau, elle lui ferme une porte. Une fois celle-ci rouverte, un autre couple peut s’y intéresser. Si vous devez l’enlever, gardez le balcon vivant, sans recoin ni bac vide.' },
    { q: 'Pourquoi refusez-vous d’éliminer les oiseaux ?', a: 'Parce que ce n’est pas notre approche et que cela ne corrige pas l’appui qui les attire. Un rebord disponible sera repris. En fermant l’accès, nous réglons la cause, et aucun animal ne souffre.' },
    { q: 'Mon voisin du dessous reçoit des morceaux de joint et des plumes : qui est responsable ?', a: 'Les plumes désignent peut-être un nid, les morceaux de joint un mur à examiner. Ce second point concerne la copropriété et ne doit pas attendre. Prévenez le syndic avec des photos datées, puis traitons la partie pigeons.' },
    { q: 'Un nid près d’une fenêtre peut-il attirer des insectes chez moi ?', a: 'Un vieux nid contient des plumes et des débris qui conviennent à certaines larves. Retirez-le dans les règles une fois vide, puis aspirez l’intérieur du logement seulement. Pour une ligne de petites bêtes au sol, voyez plutôt [fourmis à Asnières-sur-Seine](/fourmis/asnieres-sur-seine).' },
    { q: 'Intervenez-vous à Bois-Colombes, Clichy ou Gennevilliers ?', a: 'Oui, ainsi qu’à [Colombes](/depigeonnage/colombes), [Courbevoie](/depigeonnage/courbevoie), L’Île-Saint-Denis, [Levallois-Perret](/depigeonnage/levallois-perret) et Saint-Ouen-sur-Seine, qui touchent toutes Asnières. Pour connaître notre façon de travailler partout dans la région, ouvrez [le service dépigeonnage](/services/pigeons).' },
    { q: 'Puis-je acheter un filet et vous demander seulement de l’installer ?', a: 'Nous préférons fournir l’ensemble, car le câble, les attaches et la maille doivent aller ensemble. La garantie d’un an porte sur notre pose complète. Montrez-nous malgré tout ce que vous avez : la discussion est gratuite.' },
    { q: 'Que photographier pour recevoir un devis à Asnières ?', a: 'Le perchoir, le mur de près et l’immeuble en entier. Posez un objet courant dans le cadre pour donner l’échelle. Adressez le tout sur WhatsApp au **07 68 07 72 19**, avec l’étage et le côté, rue ou cour.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Asnières-sur-Seine', 'habitat, cité-jardin de 1934, quartiers, anciens bras de Seine'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Asnières-sur-Seine (92600) : le mur en sept points',
      points: [
        '**La brique** se nettoie à l’eau et à la brosse souple.',
        '**Le joint** reçoit la vis, la brique reste entière.',
        '**Le métal** permet de serrer sans percer.',
        '**L’enduit isolé** cache du vide : on cherche la structure.',
        '**Le côté cour** se contrôle avant le côté rue.',
        '**Un nid occupé** gèle tout, quel que soit le support.',
        '**À partir de 150 € TTC**, pose comprise, un balcon ou un rebord est protégé et la pose garantie un an ([tarifs complets](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Âge des immeubles et part d’appartements : Insee. Histoire de la cité-jardin et des anciens bras du fleuve : encyclopédie en ligne. Acidité des fientes : Ville de Paris. Chaque lien se trouve après la foire aux questions. Pour observer une fixation terminée, voyez [un balcon équipé d’un filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Certains trous de mur sont déjà habités par plus petit que le pigeon. Moineaux, martinets et hirondelles bénéficient d’une protection qui s’étend à leur nid : nous laissons alors l’ouverture telle quelle. En cas d’hésitation, [comparez avec nos fiches](/identifier-nuisible).',
    methodes: {
      titre: 'Un traitement anti-pigeons par matériau : brique, béton, métal, tuile',
      intro: 'La même barrière ne se fixe pas de la même façon partout. Voici ce que nous associons, à Asnières-sur-Seine, à chaque type de support.',
      items: [
        { t: 'Sur la brique : pics courts et vis en joint', x: 'Les appuis de fenêtre des façades anciennes sont étroits. Des éléments en inox coupés à la longueur les couvrent sans dépasser. L’alignement suit le rang de briques, repère idéal pour l’œil.' },
        { t: 'Sur le béton : filet et câble', x: 'Les loggias des résidences forment un cadre solide. On y tend un câble sur quatre côtés, puis une maille ajustée. Les points d’ancrage évitent les zones fissurées et les arêtes.' },
        { t: 'Sur le métal : fil et colliers', x: 'Une rambarde, une marquise, une poutrelle reçoivent un fil tendu. Rien n’est percé, et le serrage reste mesuré pour ménager la peinture. Ce montage reste léger et facile à surveiller.' },
        { t: 'Sous la tuile : grillage', x: 'Une ouverture de combles se ferme par un grillage découpé sur place, après contrôle de l’intérieur. Nos équipes interviennent en toiture ; l’accès est prévu sur le devis.' },
        { t: 'Sur tout support : nettoyage humide', x: 'Aucun matériau ne justifie de gratter à sec. L’eau ramollit, la spatule soulève, le sac emporte. La désinfection termine le travail avant la moindre fixation.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage à Asnières-sur-Seine : ce qui distingue une pose qui dure',
      items: [
        { t: 'Un ancrage essayé', x: 'La première attache sert de test. Les suivantes profitent de ce qu’elle nous a appris.' },
        { t: 'Une matière respectée', x: 'Pas d’acide sur les joints, pas de jet violent sur la brique, pas de colle sur un bois peint.' },
        { t: 'Une parole franche', x: 'Un mur malade ne reçoit rien tant qu’il n’est pas réparé, même si cela retarde notre travail.' },
        { t: 'Toutes les hauteurs', x: 'Rebord, cour, façade, toiture : une seule équipe, des devis distincts, une nacelle si l’accès le demande.' },
        { t: 'Un oiseau libre', x: 'Il n’est ni pris, ni blessé, ni empoisonné. Il trouve porte close et va voir plus loin.' },
        { t: 'Des horaires souples', x: 'Vous rentrez tard ou vous préférez le dimanche ? Le prix n’en tient pas compte.' },
      ],
    },
    attente: {
      titre: 'En attendant la pose à Asnières-sur-Seine : ménager le mur et le balcon',
      faire: [
        'Mouiller une **trace récente** avant qu’elle ne pénètre.',
        'Passer le doigt sur un **joint** pour voir s’il s’effrite.',
        'Retirer les **pots empilés** contre la façade.',
        'Regarder aussi la **façade arrière** et la cour.',
        'Demander au syndic les **règles de percement**.',
      ],
      eviter: [
        'Employer un **acide** pour raviver la brique.',
        'Planter un **clou** au milieu d’un joint ancien.',
        'Ficeler un **grillage de poulailler** à la rambarde.',
        'Reboucher un trou où **quelque chose bouge**.',
        'Brosser à sec **au-dessus d’une fenêtre ouverte**.',
      ],
      note: 'Si le bruit vient de l’intérieur du plafond ou d’une cloison, ce n’est pas forcément une affaire de plumes : [apprenez à reconnaître l’animal à l’oreille](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'À Asnières-sur-Seine, l’état du support influence le devis : un appui sain se traite vite, une brique qui poudre ou un balcon isolé par l’extérieur demandent un montage étudié. La longueur et l’accès s’y ajoutent.',
    garantie: {
      titre: 'Attaches, câble, maille : ce que surveille la garantie d’un an à Asnières-sur-Seine',
      paras: [
        'Un support vieillit à son rythme. Le bois gonfle, le métal se dilate, un joint perd un grain après l’hiver. Pendant un an, si l’une de ces évolutions **relâche notre pose** et qu’un oiseau en profite, nous reprenons le réglage. Il suffit d’une photo prise de près, avec le point qui a bougé bien visible.',
        'Faites votre propre contrôle au retour des beaux jours et avant les grands froids. Passez la main sur le câble, regardez chaque angle, vérifiez l’extrémité des rangées de pics. Une attache qui tourne sous les doigts **se signale tout de suite** : attendre qu’elle cède reviendrait à en remplacer trois.',
      ],
    },
    pros: {
      titre: 'Copropriétés de brique, commerces, ateliers, écoles : le dépigeonnage professionnel à Asnières',
      intro: 'Un professionnel doit protéger des personnes, un bâtiment et une réputation. Nous commençons par le point qui salit le plus et nous avançons par ordre d’importance.',
      items: [
        { t: 'Conseils syndicaux', x: 'Relevé des appuis touchés, type d’ancrage envisagé, chiffrage par façade. De quoi voter sans craindre pour la maçonnerie. Informations pratiques dans [l’espace copropriétés](/professionnels/coproprietes).' },
        { t: 'Commerces proches des gares', x: 'Marquise, enseigne, store : montage sans percement quand c’est faisable, en dehors des heures d’affluence, avec un nettoyage du seuil pour finir.' },
        { t: 'Ateliers et entrepôts', x: 'Charpentes métalliques, lanterneaux, portes restées ouvertes. On ferme les jours et l’on protège les poutrelles situées au-dessus des postes de travail.' },
        { t: 'Établissements recevant des enfants', x: 'Préaux et auvents nettoyés à l’humide en l’absence du public, puis perchoirs supprimés au-dessus des entrées et des jeux.' },
      ],
    },
    prevention: {
      titre: 'Entretenir sa façade pour décourager les pigeons à Asnières-sur-Seine',
      items: [
        { t: 'Faire suivre les joints', x: 'Une maçonnerie saine n’offre pas de cavité. Profitez d’un ravalement pour demander la reprise des trous et des pièces descellées.' },
        { t: 'Garder les appuis nus', x: 'Un pot vide sur un rebord de brique fait un pare-vent idéal. Rentrez-le, ou remplissez-le de plantes serrées.' },
        { t: 'Ne pas nourrir dans la cour', x: 'Une poignée de pain jetée sous les arbres profite à tout le monde, [rats compris](/blog/nourrir-oiseaux-pigeons-attire-rats). Un mot affiché par le gardien rappelle la règle.' },
        { t: 'Réparer un carreau sans traîner', x: 'Cave, garage, grenier : une vitre manquante vaut une porte. Un panneau provisoire bien fixé fait déjà barrage, après vérification de l’intérieur.' },
        { t: 'Regarder après les travaux', x: 'Un ouvrier déplace une grille, oublie un cache. Refaites le tour du balcon et de la toiture visible dès la fin du chantier.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Asnières-sur-Seine (92600) : quand la façade devient un danger',
      paras: [
        'Un filet qui pend au-dessus d’un passage, une rangée de pics descellée, une évacuation bouchée qui détrempe un mur de brique : ces trois situations justifient un appel d’**urgence**. Écartez les passants et photographiez depuis le bas. Pour un fragment de maçonnerie qui menace de tomber, prévenez d’abord le syndic et, si nécessaire, les secours.',
        'Vous nous trouvez au **07 68 07 72 19** du lundi au dimanche, y compris en soirée, sans surcoût. Signalez l’**urgence** dès les premiers mots. Nous distinguons la mise au propre, la réparation du support et la pose, qui ne se font pas toujours en même temps. Un oiseau à l’aile abîmée se confie à un centre spécialisé dans la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie d’Asnières-sur-Seine** répond pour ses rues, ses squares et ses bâtiments. Une cour ou une façade privée dépend du **syndic** ou du **bailleur**, un balcon de son **propriétaire**. Le service d’urbanisme peut vous renseigner si votre immeuble se trouve près du château.',
  },
}

export default fiche
