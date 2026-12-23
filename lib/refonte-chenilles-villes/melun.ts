// Chenilles processionnaires à Melun : refonte des pages chenilles par ville (23/12/2026).
// Angle de la page : une ville d’appartements et de locataires ; l’arbre que l’on voit de sa fenêtre sans en être propriétaire (pelouses de
// résidence, quais, squares, jardins publics), savoir à qui il appartient et quelles essences sont concernées ou non.
// Faits sur la ville : geo.api.gouv.fr (77288, 45 995 habitants, 8,00 km²), dossier maquettes/outils/derat-blocs/dossiers/melun.txt (extrait
// Wikipédia : méandre de la Seine, Almont, île Saint-Étienne, jardin botanique, Montaigu, Schuman, ZUP de l’Almont, Saint-Aspais, Saint-Liesne,
// Saint-Barthélemy, Saint-Ambroise, gare, cité administrative), Insee RP 2023, OpenStreetMap (parcs), IGN BD Forêt V2 (0 ha), photos Commons.
// Écartés : centre de détention, crues, prix et noms de personnes (architectes, donateurs), rang démographique, parc Faucigny-Lucinge
// (rattachement communal non précisé dans le dossier), essences du parc aux Conifères et du jardin botanique (inconnues), distances absentes.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77288', 'Melun')
const WIKI_MELUN = wiki('Melun', 'localisation, Seine et Almont, quartiers, île Saint-Étienne, Montaigu, monuments')
const INSEE_MELUN: Source = { label: 'Insee, dossier complet, Melun (77288) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77288' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Vous l’avez remarqué depuis le balcon : une boule blanche dans le pin de la pelouse, ou un drôle de feutrage sur un chêne du quai. À Melun, ville d’appartements, l’arbre suspect appartient rarement à celui qui le découvre. Nous vous aidons à reconnaître les chenilles processionnaires, à trouver le bon interlocuteur, et nous retirons les nids pour le syndic, le bailleur ou le propriétaire qui nous mandate.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Melun (77000) : l’arbre de tous, la décision d’un seul',
    paras: [
      'Préfecture de Seine-et-Marne, Melun tient dans un méandre de la Seine, entre Brie et Gâtinais. Elle réunit **45 995 habitants** sur **8 km²** à peine (Insee). La ville grimpe des quais jusqu’au plateau nord, où les ensembles de Montaigu et de l’Almont ont été bâtis avec leurs pelouses. En 2023, l’Insee y dénombre **18 446 appartements** pour 3 105 maisons. Dans un tel décor, un arbre a des centaines de voisins et un unique gestionnaire.',
      'La BD Forêt de l’IGN ne recense pas de forêt de pins à Melun. Restent des sujets d’ornement, plantés ici ou là. La processionnaire du pin s’en contente : le ministère de l’Agriculture note qu’elle se concentre sur les arbres isolés et les lisières. Celle du chêne exige un chêne, et rien d’autre. Première étape de tout **traitement** : nommer l’arbre. Un marronnier, un platane ou un peuplier n’hébergent ni l’une ni l’autre.',
      'Notre **société de lutte contre les chenilles processionnaires** part de Saint-Maurice (94) et travaille tous les jours de la semaine. Copropriété, bailleur, foyer, commerce, bureau ou particulier : le devis est gratuit, avec un premier tarif à **89 € TTC** quand le nid est accessible ([présentation du service](/services/chenilles-processionnaires)). Vous entendez un bourdonnement dans le même arbre ? Ce n’est plus notre chenille, mais peut-être un [nid de guêpes à Melun](/destruction-nid-guepes/melun).',
    ],
  },
  chiffres: [
    { valeur: '84,4 %', texte: 'des logements melunais sont des appartements. Cette part ne dit rien des arbres ; elle explique pourquoi un nid se règle ici par un courrier au gestionnaire plutôt que par une échelle.', source: INSEE_MELUN },
    { valeur: '3 182', texte: 'ménages vivent dans leur logement depuis moins de deux ans, soit 16,1 %. Ces nouveaux venus ignorent si le pin d’en face a déjà porté des nids : posez la question au gardien ou au syndic.', source: INSEE_MELUN },
    { valeur: '8 heures', texte: 'c’est le temps que peut prendre la peau pour réagir après une exposition aux poils. Le lien avec l’arbre du matin n’est donc pas évident le soir.', source: SANTE_FR },
    { valeur: '5 stades', texte: 'jalonnent la vie de la chenille du pin. Les poils urticants apparaissent au troisième : retirer un nid tôt limite la quantité de soies laissée derrière lui.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Melun, de l’île Saint-Étienne au plateau nord : à qui est cet arbre ?',
    intro: 'Un même regard ne suffit pas pour toute la ville. Sur l’île, l’arbre est au bord d’une promenade ; à Montaigu, sous des centaines de fenêtres ; à Saint-Liesne, derrière un portail. Nous avons retenu cinq secteurs, chacun avec sa façon de repérer un nid et sa porte où frapper.',
    zones: [
      {
        nom: 'L’île Saint-Étienne et son jardin botanique',
        texte: 'Entre deux bras de Seine, l’île porte la collégiale Notre-Dame, le prieuré Saint-Sauveur et, à sa **pointe ouest**, un **jardin botanique** qui a traversé les bombardements de 1944 et la tempête de 1999. Un jardin de collection se visite avec les yeux : les étiquettes, quand il y en a, aident à distinguer un cèdre d’un pin. Soie blanche en bout de branche ? Prenez une photo depuis l’allée, reculez, prévenez la ville.',
        photo: photoVille('melun', 'pointe-ile-saint-etienne.jpg', 'La promenade pavée de la pointe ouest de l’île Saint-Étienne à Melun, au bord de la Seine', 'La **pointe ouest de l’île Saint-Étienne** : une promenade ouverte au vent, d’où l’on observe les houppiers sans passer dessous.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:OUEST_ILE_ST_ETIENNE_A_MELUN_2005.jpg'),
      },
      {
        nom: 'Le quai Maréchal-Joffre et ses marronniers',
        texte: 'Voici un bon exercice. Sur ce quai, une photographie montre une longue rangée de **marronniers** aux feuilles rousses. Des feuilles brunies en plein été font croire à une attaque de processionnaires ; c’est une fausse piste, car aucune des deux espèces ne vit sur le marronnier. Cherchez plutôt le conifère isolé ou le chêne voisin. Cette vérification de trente secondes évite un signalement inutile et une journée d’inquiétude.',
        photo: photoVille('melun', 'allee-marronniers.jpg', 'Trottoir sous une rangée de marronniers aux feuilles rousses, entre une clôture verte et une pelouse, près de la Seine à Melun', 'Des **marronniers roussis** au bord de la Seine : l’arbre semble malade, mais la processionnaire n’y est pour rien.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quai_Marechal_Joffre..jpg'),
      },
      {
        nom: 'Montaigu, l’Almont et Schuman, les pelouses du plateau',
        texte: 'Montaigu est né d’un projet de 1957 ; la ZUP de l’**Almont** a suivi entre 1962 et 1976. Au nord-ouest, le quartier **Schuman**, ancien Marché-Marais, touche Le Mée-sur-Seine. Barres, tours, parkings, écoles et gazons : l’étage devient ici un poste d’observation. Du sixième, on voit la tête d’un pin mieux que le technicien depuis l’allée. Notez votre étage, la façade et l’heure de la photo : ces détails guident le bailleur jusqu’au bon arbre.',
        photo: photoVille('melun', 'plateau-barres.jpg', 'Deux longs immeubles d’habitation à loggias et balcons au-dessus d’une pelouse, sur le plateau nord de Melun', 'Les **immeubles du plateau nord** : chaque loggia offre une vue plongeante sur les cimes, précieuse en décembre pour repérer un nid.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Avenue_pompidou_melun_2006.jpg'),
      },
      {
        nom: 'Saint-Liesne, les jardins qui descendent vers l’Almont',
        texte: 'Quartier surtout résidentiel, à la limite de Vaux-le-Pénil, **Saint-Liesne** occupe la côte au pied de laquelle coule l’**Almont**, jusqu’à la Seine. Un terrain en pente change la donne : le nid paraît bas vu du haut du jardin, hors d’atteinte vu du bas. Indiquez-nous le côté le plus plat et la largeur du passage. La perche se manie depuis un sol stable, jamais en équilibre au-dessus d’une berge.',
        photo: photoVille('melun', 'almont-passerelle.jpg', 'Une passerelle de bois au-dessus de l’Almont à Melun, entre deux berges gazonnées', 'Une **passerelle sur l’Almont**, sous les arbres : au printemps, on traverse, puis on fait la pause plus loin, à découvert.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Almontmelun2.jpg'),
      },
      {
        nom: 'Saint-Barthélemy et la préfecture, les jardins d’institution',
        texte: 'La préfecture et l’hôtel du Département occupent l’ancienne **abbaye Saint-Père**, dont une partie des jardins subsiste. De l’autre côté du centre, l’hôtel de ville de **Saint-Aspais** a aussi les siens. Dans ces lieux, le visiteur ne choisit pas l’entreprise : il prévient l’accueil. Pour des bureaux privés, en revanche, l’employeur ou le propriétaire peut nous demander un devis, avec une date où la cour sera vide.',
        photo: photoVille('melun', 'prefecture.jpg', 'L’hôtel de la préfecture de Seine-et-Marne, ancienne abbaye Saint-Père, à Melun', 'La **préfecture**, dans l’ancienne abbaye Saint-Père : c’est aussi le préfet qui peut fixer par arrêté les mesures contre les processionnaires.', 'Maxime Folschette', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_pr%C3%A9fecture_Seine-et-Marne_abbaye_Saint-P%C3%A8re_Melun.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Deux chenilles processionnaires, quatre images : le tri à faire depuis une fenêtre de Melun',
    intro: 'Pas besoin de s’approcher pour distinguer le pin du chêne : le zoom d’un téléphone suffit. Regardez la forme de la soie, sa place dans l’arbre et la date. Une chenille isolée sur un balcon ou un rosier appelle un autre diagnostic, que propose [notre outil pour identifier un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'La file au sol : le pin se vide',
        texte: 'Entre la fin de l’hiver et le printemps, la colonie abandonne son arbre et marche en convoi. Chaque individu mesure de 2 à 4 cm d’après la Ville de Paris. À Melun, la scène peut se dérouler sur une allée de résidence ou un parking bordé de pelouse. Le convoi cherche un sol où s’enfouir de quelques centimètres. On barre le passage aux poussettes, et l’on appelle le gestionnaire plutôt que de prendre un balai.',
        photo: { ...PH_PROCESSION, legende: 'Un **convoi de chenilles du pin** : au pied d’un immeuble melunais, prévenez la loge et déviez le passage des enfants.' },
      },
      {
        nom: 'La boule en bout de branche : une adresse d’hiver',
        texte: 'De l’extérieur, on dirait du coton tassé. À l’intérieur, la colonie passe les mois froids, à l’affût des rayons du soleil. Les pins noirs ont la préférence de la femelle ; viennent ensuite le maritime, le sylvestre et, en dernier recours, le cèdre (ministère de l’Agriculture). Repérée en décembre depuis un étage, la boule laisse le temps de réunir un devis avant la descente des chenilles.',
        photo: { ...PH_NID_PIN, legende: 'Une **boule de soie** au bout d’un rameau : depuis une loggia de Melun, un zoom suffit, inutile de descendre sous l’arbre.' },
      },
      {
        nom: 'Le tapis sur l’écorce : la vie en groupe du chêne',
        texte: 'Sur un chêne, rien ne pend. Le nid épouse le tronc ou le dessous d’une grosse branche, et les chenilles s’y serrent par centaines. L’ARS Île-de-France leur donne une teinte jaunâtre et une bande sombre sur le dos. De loin, c’est le changement de texture qui alerte : l’écorce paraît recouverte d’un voile. Pour comparer les stades, voyez [la processionnaire du chêne en détail](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid tapissé contre l’écorce** : sur un chêne de parc, contournez le tronc à distance et relevez l’emplacement exact.' },
      },
      {
        nom: 'La colonne sur le tronc : un arbre actif',
        texte: 'Ces rangs serrés signalent une colonie en pleine activité, entre avril et juillet. Les chenilles restent sur l’arbre, puis se transforment dans leur nid ; le papillon sort le mois suivant et pond en juillet. La période est délicate pour qui déjeune dehors : les poils voyagent avec l’air. Une terrasse de café ou un banc sous le vent d’un chêne touché doit être déplacé avant même l’arrivée du technicien.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne de chenilles du chêne** : dans un square, on écarte les bancs mobiles et l’on prévient la commune.' },
      },
    ],
  },
  local: {
    titre: 'Balcons, squares et berges : cohabiter avec les arbres sans subir les chenilles processionnaires à Melun',
    paras: [
      'OpenStreetMap recense plusieurs espaces verts melunais : parc de la Mairie, parc de Breuil, jardin du Palais, parc de Crema, et un **Parc aux Conifères** dont le nom fait tendre l’oreille. Un nom n’est pas un diagnostic. Il ne dit ni quelles essences y poussent aujourd’hui, ni si un nid s’y trouve. Il rappelle seulement un bon réflexe : devant un arbre à aiguilles, lever les yeux entre novembre et mai.',
      'Vivre en étage protège du contact avec une procession, pas du vent. Santé.fr précise que des effets sont possibles **sans toucher les chenilles**, parce que l’air transporte leurs soies. Un chêne colonisé à hauteur de balcon ? Rentrez le linge et les coussins, gardez les fenêtres de cette façade fermées pendant les heures venteuses et passez un chiffon humide sur la table, avec des gants. Puis écrivez au gestionnaire.',
      'Les enfants forment une part importante de la population : **10 478 Melunais** ont moins de 15 ans, 22,8 % des habitants. Une aire de jeux de résidence se vérifie comme un portique : avant la saison. Le gardien ou un membre du conseil syndical peut faire ce tour en janvier pour les pins et début avril pour les chênes. Une photo par arbre, rangée avec la date, suffit à comparer d’une année à l’autre.',
      'Côté berges, pensez au chien. Une truffe posée sur un nid tombé, et la langue peut être atteinte gravement ; l’ARS Île-de-France parle d’un risque de **nécrose**. Les signes sont une salivation abondante, un gonflement, une respiration difficile. Pas de rinçage vigoureux ni de frottement : des gants, une cage ou une couverture, et la route du vétérinaire. En cas de doute, un centre antipoison vétérinaire répond au 02 40 68 77 40 ou au 04 78 87 10 40.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Melun (77000) : du signalement au retrait, étape par étape',
    etapes: [
      { t: 'Le dossier photo', x: 'Une vue de l’arbre, une vue du nid, une adresse avec le numéro du bâtiment. S’il y a un digicode, un parking fermé ou une pente, mentionnez-le. Nous répondons par un prix : **89 € TTC** pour un nid accessible, **149 € TTC** pour un nid en hauteur traité à la perche, et un devis pour une nacelle, une copropriété ou un groupe d’arbres.' },
      { t: 'L’accord du bon décideur', x: 'Le locataire alerte, le propriétaire de l’arbre signe. Syndic, bailleur ou directeur d’établissement valide le devis et prévient les occupants. Nous pouvons échanger directement avec lui à partir de vos images.' },
      { t: 'Le traitement en tenue complète', x: 'Le technicien porte combinaison, gants, masque et lunettes. Il isole le pied de l’arbre, détache les nids et assure leur destruction sans secouer la soie. Un écopiège complète l’opération si des chenilles du pin restent en cime.' },
      { t: 'L’attestation et la suite', x: 'Le gestionnaire reçoit une attestation d’intervention. Nous lui indiquons les périodes de contrôle, l’intérêt de pièges à phéromones en été et les endroits propices à des nichoirs. La garantie court **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Melun (77000) : cinq cas types, de la tour au jardin',
    cas: [
      { t: 'Un nid découvert depuis le septième étage', x: 'Cas type : la locataire zoome, reconnaît un cocon dans un pin de la pelouse et envoie l’image au bailleur. Le devis de traitement se prépare sur photo. L’arbre dépasse la portée de la perche ? Nous chiffrons une nacelle, ou des colliers pour bloquer la descente.' },
      { t: 'Une copropriété partagée sur la dépense', x: 'Un seul nid, mais deux pins voisins. Le conseil syndical hésite entre une intervention ponctuelle et un programme. Nous séparons les lignes du devis : retrait maintenant, écopièges avant la descente, phéromones l’été. L’assemblée choisit le traitement en connaissance de cause.' },
      { t: 'Une terrasse de restaurant sous un chêne', x: 'Mai, un voile de soie au-dessus des tables. Le restaurateur ferme cette partie de la terrasse et rentre les coussins. L’**élimination des nids** se fait en dehors du service ; les plateaux et les chaises sont ensuite lavés avant la réouverture.' },
      { t: 'Un foyer avec une cour plantée', x: 'Des bancs entourent un chêne, du linge sèche à côté. Le responsable balise l’arbre, affiche une consigne simple et nous transmet les photos. Le traitement est calé sur une plage où la cour peut rester fermée.' },
      { t: 'Une maison de Saint-Liesne, jardin en pente', x: 'Deux nids dans un même cèdre, vus de la rue. Le propriétaire reste au bas du terrain, le technicien s’installe sur la partie plane. Premier nid à la perche, second accessible depuis le haut : le devis tient compte des deux.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, syndic, bailleur, commune : à Melun, qui paie pour les chenilles processionnaires ?',
    paras: [
      'Suivez la racine. Un arbre appartient en principe à celui qui possède le sol où il pousse, et c’est ce propriétaire qui commande le traitement. Or Melun compte **13 519 ménages locataires**, 68,5 % du total, contre 5 470 propriétaires occupants (Insee, 2023). La personne qui voit le nid n’est donc que rarement celle qui signe. Son rôle reste décisif : sans photo ni adresse précise, le gestionnaire ne sait rien.',
      'En copropriété, les pelouses communes passent par le syndic. Dans le parc social, où logent **6 364 ménages** melunais, adressez-vous au bailleur ou à son gardien. Préférez un message daté à une remarque dans l’escalier. En cas de silence, relancez par écrit, puis prenez conseil auprès de l’ADIL ou d’un conciliateur de justice. Évitez d’engager vous-même une entreprise sur un arbre qui n’est pas le vôtre.',
      'Le cadre public tient en trois niveaux. L’État a inscrit les deux chenilles sur la liste des espèces nuisibles à la santé humaine en 2022 (décret n° 2022-686). Le **préfet** peut prescrire des mesures dans le département. Le **maire** fait respecter les règles sur sa commune et s’occupe des arbres municipaux. L’ARS Île-de-France rappelle le but : réduire le risque pour la population, sans chercher à faire disparaître deux espèces indigènes.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les chenilles processionnaires à Melun ?', a: 'Le retrait d’un nid accessible démarre à **89 € TTC**. En hauteur, avec la perche télescopique, il est de **149 € TTC**. Pour une copropriété, une nacelle ou plusieurs arbres, nous préparons un devis gratuit. La page [prix des chenilles processionnaires](/tarifs/chenilles-processionnaires) explique ce qui fait varier le montant.' },
    { q: 'Je suis locataire à Montaigu et je vois un nid dans un pin : à qui écrire ?', a: 'À votre bailleur, ou à son gardien, car la pelouse n’est pas à vous. Joignez une photo, le nom du bâtiment et l’étage d’où elle a été prise. Demandez un accusé de réception. Vous n’avez pas à commander l’intervention sur un arbre qui appartient au bailleur.' },
    { q: 'Les marronniers des quais de Seine portent-ils des processionnaires ?', a: 'Non. La processionnaire du pin vit sur les pins, parfois sur les cèdres ; celle du chêne ne mange que du chêne. Un marronnier aux feuilles brunes a un autre problème. Signalez-le à la ville si vous le jugez fragile, mais pas comme un arbre à chenilles urticantes.' },
    { q: 'Le Parc aux Conifères de Melun est-il infesté ?', a: 'Nous n’avons aucune information en ce sens, et son nom ne prouve rien. OpenStreetMap le recense simplement comme espace vert. Le bon réflexe vaut pour tous les parcs : regarder les branches à aiguilles entre novembre et mai et signaler une boule de soie à la mairie.' },
    { q: 'Les poils peuvent-ils entrer dans un appartement ?', a: 'Oui, c’est possible quand un arbre touché se trouve près des fenêtres et que le vent souffle. Fermez de ce côté, ne séchez rien au balcon et essuyez les surfaces avec un linge humide et des gants. Si vos yeux ou vos bronches réagissent, consultez.' },
    { q: 'Peut-on pique-niquer sur l’île Saint-Étienne au printemps ?', a: 'Oui, en choisissant sa place. Installez-vous à découvert plutôt que sous un pin ou un chêne, après avoir regardé les branches et les troncs. Si vous voyez de la soie ou une file au sol, éloignez-vous et avertissez la mairie.' },
    { q: 'Je viens d’emménager : comment savoir si l’arbre du jardin a déjà eu des nids ?', a: 'Demandez à l’ancien occupant, au syndic ou au voisin, puis regardez les branches en hiver. Un vieux nid gris, déchiré, peut rester accroché après le départ des chenilles. Il garde des poils irritants : ne l’enlevez pas à la main.' },
    { q: 'Un syndic doit-il attendre l’assemblée générale pour agir ?', a: 'Tout dépend du contrat, du règlement et du danger constaté. Envoyez-lui rapidement les photos afin qu’il apprécie la situation. Pour l’hiver suivant, l’assemblée peut étudier un programme de traitement : contrôle des arbres, retrait des nids, colliers et pièges d’été.' },
    { q: 'Mon commerce du centre a un pin en bac : est-ce un risque ?', a: 'Un pin reste un hôte possible, même en bac, mais l’absence de cocon est rassurante. Contrôlez-le en décembre. Un nid à portée de bras tente toujours quelqu’un : mettez le bac à l’écart du public et envoyez-nous une photo au lieu de couper la branche.' },
    { q: 'Que faire si une file traverse le parking de la résidence ?', a: 'Dégagez un périmètre, prévenez le gardien et empêchez les voitures comme les vélos d’y rouler : l’écrasement libère des poils. Personne ne balaie. Une photo du trajet aide à retrouver le pin d’origine, car c’est là que le traitement doit commencer.' },
    { q: 'Les chenilles du chêne tombent-elles sur les passants ?', a: 'Elles restent en général sur leur arbre, et la Ville de Paris les dit rares au sol. Le risque vient surtout des poils portés par l’air et des nids. Sous un chêne colonisé, il ne faut donc pas s’arrêter, même si aucune chenille n’est visible sur l’allée.' },
    { q: 'Quelle période choisir pour contrôler les arbres d’une copropriété ?', a: 'Janvier pour les pins et cèdres, quand les boules de soie se voient bien ; avril pour les chênes, au début de la période à risque donnée par l’ARS Île-de-France. Ajoutez un regard après un coup de vent, qui peut faire tomber un nid.' },
    { q: 'Un nid est tombé devant l’entrée de l’immeuble : peut-on le mettre à la poubelle ?', a: 'Non, ne le touchez pas, même avec un sac. Il contient des poils actifs, chenilles présentes ou non. Fermez ce passage si une autre issue existe, tenez les animaux à distance et demandez un traitement en **urgence** au gestionnaire.' },
    { q: 'Le balcon donne sur un chêne : quand rentrer le linge ?', a: 'Dès qu’un nid est repéré, et pendant toute la période à risque des chênes, d’avril à juillet. Le dépliant de l’ARS Île-de-France déconseille de faire sécher le linge près d’arbres infestés. Un étendoir à l’intérieur règle la question.' },
    { q: 'Combien de temps durent les démangeaisons ?', a: 'Selon l’ARS d’Auvergne-Rhône-Alpes, l’éruption apparaît en une à douze heures et les symptômes peuvent durer de 10 à 18 jours. Rincez-vous sous la douche, cheveux compris, et changez de vêtements. Un médecin ou un pharmacien vous dira quoi appliquer ; pour un œil douloureux, consultez sans attendre.' },
    { q: 'Une copropriété peut-elle installer des nichoirs contre les chenilles ?', a: 'Oui, les mésanges mangent les chenilles âgées. Wikipédia rapporte un essai belge avec un nichoir tous les trente mètres. L’assemblée ou le syndic autorise la pose dans les espaces communs. Ce soutien ne dispense pas du retrait des nids présents.' },
    { q: 'Traitez-vous les arbres avec un insecticide ?', a: 'Non, nous n’en pulvérisons pas. Des produits à base de Bacillus thuringiensis existent contre les jeunes chenilles, mais ils ne font pas partie de nos prestations. Nous retirons les nids, posons des écopièges et installons des pièges à phéromones.' },
    { q: 'Faut-il abattre le pin de la pelouse commune ?', a: 'Ce n’est pas la première solution. Une attaque de chenilles ne tue pas l’arbre, même défolié, d’après le ministère de l’Agriculture. Commencez par l’échenillage et les colliers. Une décision d’abattage relève de la copropriété et d’un spécialiste, pour des raisons propres à l’arbre.' },
    { q: 'Intervenez-vous autour de Melun, au Mée ou à Vaux-le-Pénil ?', a: 'Oui, dans les deux communes, qui touchent Melun au nord-ouest et du côté de Saint-Liesne. Au sud-ouest, voyez les [chenilles processionnaires à Dammarie-les-Lys](/chenilles-processionnaires/dammarie-les-lys), voisine immédiate. En remontant le RER D, consultez la page de [Savigny-le-Temple](/chenilles-processionnaires/savigny-le-temple).' },
    { q: 'Un exterminateur peut-il venir le samedi pour une résidence melunaise ?', a: 'Oui, nous travaillons 7j/7, soirs et week-ends compris. Il nous faut l’accord du propriétaire de l’arbre ou de son gestionnaire et un accès au pied du tronc. Appelez le 07 68 07 72 19 : nous fixons ensemble le créneau et le prix avant de partir.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MELUN, WIKI_MELUN, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, DSF_PIN, ARS_ARA, WIKI_PIN, WIKI_CHENE, PARIS_CHENILLES, SENAT_DECRET],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Melun (77000) : l’essentiel quand on vit en immeuble',
      points: [
        '**Regarder l’essence** : pin, cèdre et chêne sont concernés ; marronnier, platane et peuplier ne le sont pas.',
        '**Utiliser l’étage** : un balcon permet de voir les cimes sans s’exposer au pied de l’arbre.',
        '**Écrire au bon endroit** : bailleur, syndic, commune ou propriétaire, selon le terrain.',
        '**Saison à risque** : janvier à mai sous les pins, avril à juillet sous les chênes (ARS).',
        '**Budget** : à partir de 89 € TTC, 149 € TTC à la perche, devis gratuit pour une résidence ([voir les tarifs](/tarifs/chenilles-processionnaires)).',
        '**Traitement mécanique** : échenillage, écopièges, phéromones, sans pulvérisation.',
        '**Preuve écrite** : attestation pour le gestionnaire et garantie d’un an.',
      ],
    },
    barometre: 'Combien d’arbres melunais portent un nid ? Nous n’avons trouvé aucun chiffre publié, et nous n’en inventerons pas. Les pourcentages de cette page décrivent les logements et les habitants (Insee) ; les délais de réaction et les consignes proviennent d’organismes de santé. Le mode de vie des deux insectes est raconté dans [cycle et dangers des chenilles processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Un gestionnaire veut voir avant de signer ? Montrez-lui notre vidéo tournée à Versailles : des nids retirés d’un pin et de cèdres à l’aide d’une perche télescopique, les pieds au sol, sans nacelle.',
    methodes: {
      titre: 'Du pin de pelouse au chêne de jardin : les traitements contre les chenilles processionnaires à Melun',
      intro: 'En résidence, une bonne méthode doit aussi tenir compte des passages, des fenêtres et du calendrier de l’assemblée. Voici ce que chaque solution apporte, et ce qu’elle ne fait pas.',
      items: [
        { t: 'Le retrait des nids', x: 'C’est la réponse à une colonie installée. Il supprime d’un coup les chenilles et leur abri. Il ne protège pas l’arbre d’une nouvelle ponte l’été suivant, d’où un contrôle annuel.' },
        { t: 'Le collier écopiège', x: 'Discret autour du tronc, il capture les chenilles du pin à la descente. Dans une pelouse très passante, il se place hors de portée des mains. Il n’enlève pas la soie restée en cime.' },
        { t: 'Le piège à phéromones', x: 'Il vise les papillons mâles entre juin et août. Une résidence peut l’ajouter après un hiver avec nids. Son effet se juge à la saison suivante, pas le lendemain.' },
        { t: 'Le décollage des nids du chêne', x: 'La plaque adhère au bois : il faut la détacher sans la déchirer. La démarche est expliquée dans [retirer un nid de processionnaires du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'Les alliés à plumes et à ailes', x: 'Les mésanges s’attaquent aux chenilles, les chauves-souris aux papillons. Nichoirs et gîtes demandent peu d’entretien et trouvent leur place loin des entrées.' },
      ],
    },
    pourquoi: {
      titre: 'Gestionnaires et habitants de Melun : pourquoi choisir notre équipe contre les chenilles',
      items: [
        { t: 'Un interlocuteur pour tous', x: 'Le locataire envoie la photo, le syndic reçoit le devis, chacun parle du même arbre.' },
        { t: 'Un devis découpé', x: 'Retrait, colliers et pièges d’été apparaissent séparément : on retient ce qui est utile.' },
        { t: 'Des fausses alertes écartées', x: 'Si la photo montre un marronnier ou une simple toile, nous vous le disons.' },
        { t: 'Un équipement complet', x: 'Combinaison, gants, masque et lunettes : les poils ne se voient pas, la tenue si.' },
        { t: 'Des horaires compatibles', x: 'Soir, samedi ou dimanche : la cour ou le parking peut être plus facile à neutraliser.' },
        { t: 'Une trace pour le dossier', x: 'L’attestation d’intervention rejoint le carnet de l’immeuble ou le registre de l’établissement.' },
      ],
    },
    attente: {
      titre: 'Un nid près de votre immeuble melunais : que faire avant le traitement ?',
      faire: [
        'Afficher une **note dans le hall** avec l’emplacement de l’arbre.',
        'Prévenir le **gardien** et les parents du bâtiment.',
        'Faire un **détour** avec la poussette et le vélo.',
        'Garder le chien en **laisse courte** sur la pelouse.',
        'Laver ses **mains** après être passé près de l’arbre.',
      ],
      eviter: [
        'Lancer un **ballon** ou un bâton vers le nid.',
        'Couper la **branche** depuis un balcon.',
        'Ramasser une chenille pour la **montrer**.',
        'Secouer un vêtement exposé **par la fenêtre**.',
        'Attendre que le nid **tombe tout seul**.',
      ],
      note: 'Un conseil de saison à partager sur le panneau du hall : notre page [prévenir et traiter les processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Le tarif melunais suit la situation de l’arbre. Un pin bas dans un jardin de Saint-Liesne coûte moins à traiter qu’un sujet haut entre deux barres, où il faut réserver des places et faire venir une nacelle. Le nombre de nids compte aussi. Vos photos permettent de trancher avant tout déplacement.',
    garantie: {
      titre: 'Garantie d’un an à Melun : pour quel arbre, dans quelles conditions ?',
      paras: [
        'Elle s’attache aux arbres inscrits sur le devis. Conservez-en la photo : dans une résidence, « le pin du fond » change de sens selon la personne qui parle. Un nid apparu pendant l’année sur un arbre traité nous est signalé, et nous revenons l’examiner dans le cadre prévu.',
        'Un pin voisin, resté sans traitement, n’entre pas dans cette garantie. Il peut cependant recevoir une ponte, puisque les femelles volent sur quelques kilomètres. Mieux vaut donc présenter tous les résineux de la parcelle dès la première demande.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, commerces, bureaux : le traitement des chenilles processionnaires à Melun côté professionnels',
      intro: 'Ville de services et d’administrations, Melun accueille chaque jour du public dans des cours, des jardins et sur des terrasses. Pour un responsable de site, le sujet se prépare à froid, avant l’arrivée des chenilles au sol.',
      items: [
        { t: 'Copropriétés', x: 'Liste des pins, cèdres et chênes, photos d’hiver, options chiffrées : le conseil syndical dispose d’un dossier clair.' },
        { t: 'Bailleurs sociaux', x: 'Regroupement de plusieurs résidences sur une même tournée, attestation par adresse.' },
        { t: 'Hôtels, restaurants et commerces', x: 'Terrasses et entrées traitées en dehors des heures d’accueil, après un accord sur la zone à fermer.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Cour fermée le temps du retrait, consignes simples pour les occupants et contrôle conseillé l’hiver suivant.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des chenilles processionnaires dans une résidence de Melun',
      items: [
        { t: 'Un plan des arbres', x: 'Numérotez pins, cèdres et chênes sur un plan de masse. Le signalement suivant prendra une minute.' },
        { t: 'Un guetteur par bâtiment', x: 'Aux derniers étages, une personne volontaire photographie les cimes en décembre et transmet au conseil syndical.' },
        { t: 'Un budget anticipé', x: 'Inscrire l’échenillage à l’ordre du jour de l’automne évite de chercher un accord au moment des processions.' },
        { t: 'Un avis avant l’élagage', x: 'L’équipe qui taille doit savoir qu’un nid, même vide, se trouve dans le houppier.' },
        { t: 'Une essence bien choisie', x: 'Près des jeux ou des bancs, remplacer un pin manquant par un arbre non hôte retire un motif d’inquiétude.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Melun (77000) : réagir vite, dans le bon ordre',
      paras: [
        'Un résident respire mal ou gonfle du visage ? Composez le **15** ou le **112**, ou le **114** par message pour une personne sourde ou malentendante. Pour une réaction sans détresse, le centre antipoison répond au 01 40 05 48 48. L’œil peut s’enflammer entre une et quatre heures après l’exposition : ne le frottez pas.',
        'Une fois chacun à l’abri, occupez-vous du lieu. Barrez l’allée, prévenez le gestionnaire et joignez-nous au **07 68 07 72 19** ou sur WhatsApp. Une entrée d’immeuble bloquée ou une cour d’école privée relèvent de l’**urgence** : nous proposons rapidement une intervention, 7j/7, au prix convenu avec le décideur.',
      ],
    },
    mairieNote: 'Un nid dans une rue, un square ou un parc municipal de Melun se signale en mairie, avec le nom de l’allée et une photo. La préfecture n’est pas le guichet de votre arbre : son rôle est de fixer, si nécessaire, les règles applicables au département.',
  },
}
export default fiche
