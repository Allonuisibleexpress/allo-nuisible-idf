// Chenilles processionnaires à Bussy-Saint-Georges : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (77058 : 27 498 habitants, 15,28 km², 1 800 hab/km²), Insee RP 2023 (résidences principales depuis
// 1968, périodes d’achèvement, appartements, ancienneté d’emménagement, moins de 15 ans, hôtels), dossier
// maquettes/outils/derat-blocs/dossiers/bussy-saint-georges.txt (Wikipédia : 28,9 % de forêts et 25,6 % de terres arables en 2018, forêts
// d’Armainvilliers et de Ferrières, étymologie Buscus, ville nouvelle depuis 1985, golf, parcs d’activités, fêtes annuelles, lacs du
// Génitoy, vieux village), photos de la fiche (dont les chênes de la route de Belle-Assise), IGN BD Forêt V2 (0 ha).
// Écartés : entreprises, personnes, gestionnaire de la forêt et du golf (non donnés), essences hors légendes de photos. Aucune commune
// limitrophe avec page chenilles : Champs-sur-Marne est citée comme commune de la même ville nouvelle, en précisant qu’elle ne touche pas Bussy.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77058', 'Bussy-Saint-Georges')
const WIKI_BUSSY = wiki('Bussy-Saint-Georges', 'occupation des sols, forêt, ville nouvelle, fêtes, lieux et monuments')
const INSEE_BUSSY = { label: 'Insee, dossier complet, Bussy-Saint-Georges (77058) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77058' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une ville neuve d’un côté, une forêt ancienne de l’autre, des champs entre les deux : Bussy-Saint-Georges a des bordures partout. On y emménage sans savoir ce que l’arbre du jardin portait l’hiver précédent, et l’on découvre un matin une toile sur un chêne ou une boule blanche dans un pin. Nous vous aidons à identifier la chenille, puis nous enlevons les nids avec l’équipement qui convient.',
  societe: {
    titre: 'Entre forêt de Ferrières et ville nouvelle : notre société de lutte contre les chenilles processionnaires à Bussy-Saint-Georges (77600)',
    paras: [
      'Le nom de Bussy viendrait du latin « Buscus », à cause de la forêt proche et des bosquets qui entouraient le village, explique Wikipédia. La ville a changé d’échelle, pas de voisinage : en 2018, **28,9 %** de la commune était couverte de forêts et 25,6 % de terres arables, pour 21,5 % de zones urbanisées. Les **27 498 habitants** (Insee) disposent ainsi de 15,28 km² où l’on rejoint vite un champ ou un bois.',
      'Cette géographie oriente notre lecture. Pour la processionnaire du pin, la BD Forêt de l’IGN ne recense aucune forêt de pins à Bussy-Saint-Georges : on pense aux pins d’ornement des jardins et des résidences. Pour celle du chêne, le bord du massif de **Ferrières** mérite un œil attentif, puisque des chênes y poussent le long des chemins. Cela ne prouve pas que l’insecte s’y trouve ; cela indique simplement quel tronc regarder.',
      'Allo Nuisible IDF est une **société de lutte contre les chenilles processionnaires** basée à Saint-Maurice (94). Elle intervient à Bussy tous les jours, dans les jardins, les copropriétés, les abords d’hôtels et de bureaux. Un **traitement** comprend le retrait et la destruction des nids, la protection contre les poils urticants et des conseils pour l’année suivante, à partir de **89 € TTC**. Voir [notre service de retrait des chenilles](/services/chenilles-processionnaires).',
    ],
  },
  chiffres: [
    { valeur: '161 → 11 504', texte: 'résidences principales entre 1968 et 2023. La ville s’est construite en une génération, et ses espaces plantés avec elle : l’histoire d’un arbre n’y est pas toujours connue de celui qui vit à côté.', source: INSEE_BUSSY },
    { valeur: '5,6 ans', texte: 'l’ancienneté moyenne d’un locataire dans son logement à Bussy, contre 11,8 ans pour un propriétaire. Un cycle calme de la processionnaire du pin peut durer plus longtemps que cela.', source: INSEE_BUSSY },
    { valeur: '5 à 8 ans', texte: 'la durée des périodes calmes entre deux pics de la processionnaire du pin, selon le ministère de l’Agriculture. Un voisin installé avant vous peut donc se souvenir de nids que vous n’avez jamais vus.', source: DSF_PIN },
    { valeur: '28,9 %', texte: 'de forêts dans la commune en 2018, d’après Wikipédia, sans pinède cartographiée par l’IGN. Ce sont les chênes de lisière qui appellent d’abord l’observation.', source: WIKI_BUSSY },
  ],
  quartiers: {
    titre: 'Bussy-Saint-Georges, bordure après bordure : où guetter les chenilles processionnaires',
    intro: 'Du massif forestier au vieux village, nous avons retenu cinq décors et, pour chacun, une question simple à se poser. Ces lieux ne sont pas signalés comme touchés ; ils aident à savoir quel arbre observer et à qui transmettre l’information.',
    zones: [
      {
        nom: 'La lisière de la forêt de Ferrières',
        texte: 'La route de Belle-Assise, l’allée de la Chasse, la route de la Croix-Blanche : trois chemins forestiers situés sur la commune. Sur le premier, des **chênes** bordent l’herbe. Question à se poser : ce tronc est-il nu, ou tapissé d’une soie grisâtre ? D’avril à juillet, on répond de loin. Pour les pique-niques, choisissez une clairière et non l’ombre d’une grosse branche, et suivez les panneaux s’il y en a.',
        photo: photoVille('bussy-saint-georges', 'foret-ferrieres-belle-assise.jpg', 'La route forestière de Belle-Assise, chemin courbe bordé d’herbe et de chênes, à Bussy-Saint-Georges', 'La **route de Belle-Assise** et ses chênes : au printemps, on regarde les troncs depuis le milieu du chemin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Belle_Assise_-_Bussy-Saint-Georges_%28FR77%29_-_2025-07-25_-_1.jpg'),
      },
      {
        nom: 'Le chemin de la Croix-Blanche, face aux blés',
        texte: 'D’un côté le champ, de l’autre des maisons derrière de hauts murs. Un pin planté dans un de ces jardins se découperait sur le ciel comme sur une page blanche, et c’est justement ce type de **silhouette sur fond clair** qui guide la femelle, selon le ministère de l’Agriculture. Question à se poser : depuis le chemin, quel arbre dépasse le plus nettement ? S’il s’agit d’un pin et qu’il est à vous, notez-le sur la liste de décembre.',
        photo: photoVille('bussy-saint-georges', 'chemin-croix-blanche.jpg', 'Petite route entre un champ de blé et des maisons à hauts murs de clôture, à Bussy-Saint-Georges', 'Le **chemin de la Croix-Blanche** : en bord de champ, un arbre isolé se voit de loin, pour vous comme pour un papillon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Croix_Blanche_-_Bussy-Saint-Georges_(FR77)_-_2025-07-16_-_1.jpg'),
      },
      {
        nom: 'Le parc du Génitoy et ses lacs',
        texte: 'Le nom du **Génitoy** vient des genêts qui y poussaient en abondance. Aujourd’hui, on y longe des lacs artificiels, entre lampadaires et saules, et le feu d’artifice de la fête nationale s’y tire chaque année. Le saule n’intéresse aucune des deux processionnaires. Question à se poser : y a-t-il un chêne ou un pin là où nous installons la couverture ? Si oui, un coup d’œil au tronc et à la cime avant la tombée du jour.',
        photo: photoVille('bussy-saint-georges', 'parc-genitoy-promenade.jpg', 'Une promenade rectiligne bordée de lampadaires et de saules dans le parc du Génitoy', 'La **promenade du Génitoy** et ses saules, qui ne nourrissent pas les processionnaires : l’essence de l’arbre fait toute la différence.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_G%C3%A9nitoy_-_Bussy-Saint-Georges_%28FR77%29_-_2025-08-09_-_2.jpg'),
      },
      {
        nom: 'Les résidences récentes et leurs promenades plantées',
        texte: 'Balcons blancs, dalles claires, arbres au pied des façades : la **promenade de l’Oiseraie** donne une idée de ces ensembles bâtis avec leurs plantations. L’arbre appartient alors à un collectif. Question à se poser : qui décide, le syndic, le bailleur ou la commune ? Le règlement de copropriété ou le gardien peuvent donner la réponse. En attendant, la photo prise d’un balcon vaut mieux que celle prise au pied du tronc.',
        photo: photoVille('bussy-saint-georges', 'promenade-oiseraie.jpg', 'Promenade dallée entre des arbres et une résidence blanche à balcons, à Bussy-Saint-Georges', 'La **promenade de l’Oiseraie** : entre façade et arbres, les balcons offrent le meilleur point de vue sur les cimes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Oiseraie_-_Bussy-Saint-Georges_(FR77)_-_2025-08-01_-_1.jpg'),
      },
      {
        nom: 'Le vieux village, autour de la mairie et de l’église',
        texte: 'La tour, l’église Saint-Georges, le lavoir de la rue du Moulin : le bourg d’avant 1985 conserve ses vieux murs, et peut-être quelques arbres plus âgés que la ville nouvelle. Devant la **mairie**, un hêtre pourpre côtoie un arbre taillé en boule ; le hêtre n’est pas un hôte. Question à se poser : dans mon jardin de village, le grand arbre du fond est-il un chêne ? Une feuille ramassée loin du tronc suffit à le savoir.',
        photo: photoVille('bussy-saint-georges', 'mairie-facade.jpg', 'La façade de la mairie de Bussy-Saint-Georges avec son clocheton, un hêtre pourpre et un arbre taillé en boule', 'La **mairie de Bussy** et son hêtre pourpre : c’est ici que se signale un nid repéré sur un arbre communal.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Bussy_St_Georges_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Les deux chenilles processionnaires vues de Bussy-Saint-Georges : celle du jardin et celle de la forêt',
    intro: 'Un raccourci pratique, avec ses exceptions : faute de pinède à Bussy, le pin se cherche près des habitations, et le chêne d’abord du côté des bois. Voici comment ces deux colonies se présentent, au sol et dans l’arbre.',
    items: [
      {
        nom: 'Celle du jardin, quand elle défile',
        texte: 'Elle sort du pin en fin de saison froide et cherche où s’enterrer. Wikipédia situe cette descente en mars ou avril. Chaque chenille mesure quelques centimètres, mais la file entière attire l’œil sur une terrasse claire. Une fois sous terre, la chrysalide peut patienter un an de plus avant de donner un papillon, précise le ministère de l’Agriculture : une année sans procession ne clôt pas le dossier.',
        photo: { ...PH_PROCESSION, legende: 'Une **file de processionnaires du pin** : sur la terrasse d’une maison de Bussy, on rentre d’abord les enfants et les animaux.' },
      },
      {
        nom: 'Celle du jardin, quand elle hiverne',
        texte: 'Le nid ressemble à une barbe à papa oubliée au bout d’une branche. La colonie s’y tient serrée et profite du soleil d’hiver. Les pins noirs ont la préférence des femelles, devant les pins maritimes et sylvestres ; les cèdres arrivent en dernier. Un pin de copropriété peut porter plusieurs nids à des hauteurs différentes, d’où l’intérêt de les compter avant de demander un prix.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid de processionnaires du pin** : comptez-les depuis un balcon, puis indiquez-nous leur nombre.' },
      },
      {
        nom: 'Celle de la forêt, sur son nid',
        texte: 'Les œufs pondus en juillet n’éclosent qu’au printemps suivant. Le chêne paraît donc intact tout l’hiver, et la toile se remarque après l’arrivée des feuilles. À leur dernier stade, les chenilles sont gris argenté et mesurent de 25 à 35 mm, selon Wikipédia. Elles se rassemblent par centaines sur la même plaque : c’est ce groupement, plus que la bête isolée, qui doit vous arrêter.',
        photo: { ...PH_CHENE_NID, legende: 'Des **processionnaires du chêne** serrées sur leur plaque de soie : un tel tronc, près d’un chemin de Ferrières, se laisse derrière soi.' },
      },
      {
        nom: 'Celle de la forêt, en déplacement',
        texte: 'Rangs serrés, allure lente, elle suit l’écorce. L’espèce du chêne n’a pas besoin du sol pour se transformer, d’après l’ARS d’Auvergne-Rhône-Alpes. Si vous en trouvez une isolée sur un banc, une rafale l’a peut-être décrochée. Ne la chassez pas de la main. L’article [comment s’enlève un nid sur un chêne](/blog/nid-processionnaire-du-chene-retrait-manuel) montre à quoi ressemble un tronc colonisé.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne de chenilles du chêne** : le tronc est leur route, inutile d’y appuyer son vélo ou son sac.' },
      },
    ],
  },
  local: {
    titre: 'Du carnaval au feu d’artifice : l’agenda des chenilles processionnaires à Bussy-Saint-Georges',
    paras: [
      'Les rendez-vous de la ville tombent, par hasard, en pleine saison des chenilles. **Mars**, le carnaval : c’est le mois des processions du pin. **Avril**, la fête de la Saint-Georges : les deux espèces peuvent être actives. **Fin mai**, les Foulées de Bussy, puis la grande brocante de **juin** : la période des chênes. Aucune raison d’annuler une sortie ; il suffit de choisir où l’on s’échauffe, où l’on déballe et où l’on fait asseoir les petits.',
      'La commune compte **5 325 enfants** de moins de 15 ans, soit 19,4 % de sa population d’après l’Insee. À cet âge, on ramasse, on grimpe, on goûte. Une phrase apprise tôt évite des ennuis : « Une chenille qui a des poils, je la regarde et j’appelle un adulte. » Dans les écoles et les crèches, le contrôle des arbres de cour incombe au gestionnaire du site, qui peut le prévoir avant la reprise de janvier.',
      'Le **golf** implanté avec la ville nouvelle, les allées plantées et les bords de lacs attirent aussi des promeneurs avec chien. L’animal explore au ras du sol, là où passent les files. L’ARS Île-de-France évoque des atteintes graves de la langue et des muqueuses chez les chiens, les chats et les chevaux. Salivation soudaine, langue qui gonfle : des gants, pas de frottement, un vétérinaire sans attendre.',
      'Dernière particularité, l’**arrivée récente** d’une partie des habitants. Lors d’un achat ou d’une location, demandez si l’arbre du jardin a déjà eu un nid et quel **traitement** il a reçu. Aucun texte cité sur cette page n’oblige à vous le dire spontanément ; la question, elle, ne coûte rien. Les photos de l’annonce prises en hiver sont parfois instructives : regardez le bout des branches du pin.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Bussy-Saint-Georges (77600) : quatre temps, un seul interlocuteur',
    etapes: [
      { t: 'Vous décrivez', x: 'Depuis quand voyez-vous la toile ? L’arbre est-il à vous ? Quelqu’un a-t-il eu des démangeaisons ? Trois réponses et quelques photos envoyées par WhatsApp permettent de cerner l’espèce et le degré d’**urgence**.' },
      { t: 'Nous chiffrons', x: 'Nid accessible, **89 € TTC** pour commencer. Nid en hauteur, **149 € TTC** avec la perche télescopique. Nacelle, plusieurs arbres, résidence ou parc d’activités : un devis gratuit, qui sépare le retrait des nids et la pose éventuelle de pièges.' },
      { t: 'Nous retirons', x: 'Protégé par sa combinaison, ses gants, son masque et ses lunettes, le technicien ôte chaque nid puis le détruit en évitant la dispersion des poils. Le moment est choisi selon l’arbre : saison froide pour le pin, printemps ou été pour le chêne.' },
      { t: 'Vous savez quoi surveiller', x: 'Avant de partir, nous vous montrons les branches à regarder l’hiver suivant et l’endroit où un écopiège aurait du sens. Le **traitement** est garanti **1 an**. Une attestation est délivrée sur demande au syndic ou au bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Bussy-Saint-Georges (77600) : cinq scénarios pour vous situer',
    cas: [
      { t: 'Le premier hiver dans une maison achetée', x: 'Scénario type : les cartons sont à peine vidés, une masse blanche apparaît dans le pin du fond. Les anciens propriétaires n’en avaient pas parlé. Nid à portée, **89 € TTC**, et une photo de référence pour comparer l’année d’après.' },
      { t: 'Le chêne en limite de champ', x: 'L’arbre se dresse au bout du jardin, la toile entoure sa première fourche. Fin mai, le potager est juste dessous. On ferme l’accès au carré de légumes, le **traitement** du chêne a lieu, puis la récolte se lave avec soin avant de passer à table.' },
      { t: 'Le parking d’un hôtel ou d’un bureau', x: 'Une file sort d’un pin planté entre deux rangées de voitures. Le responsable bloque quelques places et prévient l’accueil. Retrait en dehors des heures d’affluence, puis colliers sur les autres pins si le devis les prévoit.' },
      { t: 'Le massif couvert de toiles qui n’a rien à voir', x: 'Des nappes de fils blancs sur des arbustes, un matin de rosée : des araignées, pas des chenilles. Une photo prise sur un talus de Bussy montre exactement cela. Aucun **exterminateur** n’est nécessaire, et nous vous le dirons.' },
      { t: 'Le pin partagé entre trois maisons', x: 'Dans un petit ensemble de maisons, l’arbre occupe un espace commun et personne ne sait qui doit appeler. Cherchez l’association syndicale ou le syndic qui gère cet espace ; à défaut, les trois foyers peuvent demander un devis unique.' },
    ],
  },
  quiPaie: {
    titre: 'Ville nouvelle, propriétés imbriquées : qui s’occupe des chenilles processionnaires à Bussy-Saint-Georges ?',
    paras: [
      'Dans une ville dessinée d’un seul jet, une pelouse peut sembler publique et appartenir à une copropriété, ou l’inverse. Première démarche : identifier le **propriétaire du sol** où pousse le tronc. Le plan annexé au règlement de copropriété, le gardien ou le cadastre aident à trancher. Pour un arbre communal, la mairie prend la suite, avec des agents formés et équipés comme le prévoit l’ARS Île-de-France.',
      'Pour un arbre privé, l’ARS renvoie vers une entreprise spécialisée. Les appartements forment **72,7 %** des logements de Bussy (Insee, 2023) : le syndic est donc un interlocuteur courant, pour le devis comme pour l’accès. Dans une maison louée, prévenez le bailleur par un message daté, avec photos, et attendez son accord avant de commander un **traitement**. En cas de blocage, l’ADIL ou un conciliateur de justice peut vous aider.',
      'Ce sujet relève aussi de la santé publique. Le décret du 25 avril 2022 a inscrit les processionnaires du pin et du chêne à l’article D. 1338-1. Le préfet fixe par arrêté les mesures de prévention ou de lutte dans les départements où l’espèce est présente, et le maire les fait appliquer sur sa commune. Pour savoir ce qui vaut aujourd’hui à Bussy, interrogez la mairie plutôt qu’un forum.',
    ],
  },
  faq: [
    { q: 'La forêt de Ferrières est-elle infestée par la processionnaire du chêne ?', a: 'Nous n’avons aucune donnée publique qui l’indique, et nous ne l’affirmons donc pas. Des chênes bordent la route de Belle-Assise, ce qui justifie d’observer les troncs d’avril à juillet. Si un panneau ou un arrêté restreint l’accès à une parcelle, suivez-le à la lettre.' },
    { q: 'Je viens d’emménager à Bussy : comment savoir si mon pin a déjà eu des nids ?', a: 'Demandez à l’ancien occupant et aux voisins installés depuis longtemps, puis regardez le bout des branches. Un reste de soie grise peut persister après le départ des chenilles. Ne le détachez pas : même vieux, il garde des poils irritants plusieurs années, d’après l’ARS Île-de-France.' },
    { q: 'Des toiles couvrent les arbustes d’un talus : sont-ce des processionnaires ?', a: 'Probablement pas. Les nids du pin se forment au bout des rameaux de pin et ceux du chêne contre son écorce. Des nappes horizontales sur un massif évoquent plutôt des araignées. Notre page [identifier un nuisible](/identifier-nuisible) et une simple photo lèvent le doute.' },
    { q: 'Combien coûte un traitement contre les chenilles à Bussy-Saint-Georges ?', a: 'Entre un nid accessible à **89 € TTC** et un nid en hauteur à **149 € TTC**, pris à la perche, vous avez les deux cas les plus simples. Les grands arbres et les copropriétés reçoivent un devis gratuit. Le contenu de chaque formule figure dans [les tarifs](/tarifs/chenilles-processionnaires).' },
    { q: 'Les jeunes arbres d’une résidence neuve sont-ils épargnés ?', a: 'Pas forcément : nos sources ne fixent aucun âge minimal. C’est l’espèce et l’exposition qui comptent, un pin isolé en plein soleil étant plus visible pour une femelle. L’avantage d’un jeune sujet est ailleurs : ses nids sont bas, donc plus faciles à retirer.' },
    { q: 'Peut-on participer aux Foulées de Bussy sans craindre les chenilles ?', a: 'Oui. La course a lieu fin mai, pendant la saison des chênes ; le risque concerne surtout ceux qui s’arrêtent près d’un tronc couvert de soie. Échauffez-vous à découvert, ne vous asseyez pas sous un chêne inconnu et changez de tenue après la course.' },
    { q: 'Notre copropriété borde un champ : cela augmente-t-il le risque ?', a: 'Un pin placé en bordure d’espace ouvert correspond au profil que décrit le ministère de l’Agriculture : arbre isolé, lisière, fond clair. Le champ lui-même n’a pas d’effet. S’il n’y a ni pin, ni cèdre, ni chêne sur votre terrain, vous n’avez pas de nid à redouter chez vous.' },
    { q: 'Le golf ou un parc d’activités peut-il vous confier ses arbres ?', a: 'Oui, sur devis, car le nombre d’arbres et leur hauteur changent tout. Nous avons besoin d’un plan ou d’une vue aérienne annotée, puis de photos des sujets suspects. Les dates se calent selon l’espèce et les heures de moindre passage.' },
    { q: 'Que faire avant une brocante si un arbre de la rue porte un nid ?', a: 'Prévenez la mairie sans attendre le jour de l’événement, avec le numéro de rue le plus proche. Elle seule peut décider d’un retrait ou d’un périmètre sur la voie publique. N’installez ni table ni textile sous l’arbre : les poils se fixent dans les tissus.' },
    { q: 'Mon syndic ne connaît pas ces chenilles : que lui envoyer ?', a: 'Une photo de l’arbre, une autre du nid, le numéro du bâtiment et la date. Ajoutez le lien vers la page de l’ARS Île-de-France, qui décrit les risques et recommande une entreprise spécialisée pour les arbres privés. Nous pouvons ensuite lui adresser un devis de traitement.' },
    { q: 'Les saules et les bouleaux de Bussy hébergent-ils des processionnaires ?', a: 'Non pour celle du chêne, qui ne consomme que du chêne, et ils ne figurent pas parmi les hôtes de celle du pin. Une chenille velue trouvée sur un bouleau appartient à une autre espèce. Évitez quand même de la prendre à main nue, le temps de l’identifier.' },
    { q: 'Quelle est la meilleure date pour réserver un traitement du pin ?', a: 'Entre l’apparition des nids d’hiver, en novembre, et le début des descentes, possible dès février. Appelez dès que vous voyez la soie. Après les premières processions, un **traitement** garde son utilité, mais une partie des chenilles a déjà rejoint la terre.' },
    { q: 'Un locataire peut-il commander lui-même l’intervention ?', a: 'Mieux vaut obtenir d’abord l’accord écrit du propriétaire, qui répond de l’arbre et de son avenir. Envoyez-lui nos conditions et vos photos. S’il accepte, le devis peut être fait à son nom. S’il refuse ou ne répond pas, l’ADIL vous indiquera les démarches possibles.' },
    { q: 'Comment laver les vêtements après un passage sous un arbre infesté ?', a: 'À plus de 60 °C, selon l’ARS d’Auvergne-Rhône-Alpes, et séparément du reste. Retirez-les sans les secouer, dans une pièce facile à nettoyer. Pour la peau, un ruban adhésif posé puis retiré emporte une partie des poils, avant une douche qui n’oublie pas les cheveux.' },
    { q: 'Un poil dans l’œil est-il grave ?', a: 'Il peut l’être : l’ARS Île-de-France parle de lésions graves lorsqu’un poil se loge dans l’œil. Ne frottez pas et consultez sans tarder. En cas de doute, le centre antipoison répond au **01 40 05 48 48**. Devant une détresse respiratoire, composez le **15** ou le **112**.' },
    { q: 'Mon enfant a rapporté une chenille dans une boîte : que faire ?', a: 'Laissez la boîte fermée, posez-la dehors hors de portée et lavez-lui les mains. Prenez une photo à travers le plastique pour l’identifier. S’il se gratte, tousse ou se plaint des yeux, demandez un avis médical en précisant l’heure du contact.' },
    { q: 'Les gîtes à chauves-souris servent-ils à quelque chose ?', a: 'Oui, en appoint : Wikipédia les cite parce que ces animaux chassent les papillons de nuit. Avec des nichoirs à mésanges, ils complètent le retrait des nids et les pièges. Dans un jardin sans pin ni chêne, ils n’ont pas d’intérêt contre les processionnaires.' },
    { q: 'Pourquoi ne pulvérisez-vous rien sur les jeunes chenilles ?', a: 'Parce que ce n’est pas une prestation que nous proposons. Le produit existe, à base de Bacillus thuringiensis, et vise les premiers stades. De notre côté, tout repose sur le retrait, l’écopiège et les phéromones. Le résultat se constate à l’œil, arbre par arbre.' },
    { q: 'Vous déplacez-vous aussi dans les communes autour de Bussy ?', a: 'Oui, notamment à Bussy-Saint-Martin, Collégien et Ferrières, qui touchent la commune. Plus à l’ouest, sans frontière commune mais dans la même ville nouvelle, nous avons une page consacrée à [Champs-sur-Marne](/chenilles-processionnaires/champs-sur-marne), ses bois et son campus.' },
    { q: 'Qui joindre si une procession traverse notre terrasse un samedi ?', a: 'Nous, au **07 68 07 72 19**, puisque nous travaillons 7j/7. Mettez tout le monde à l’intérieur, fermez la baie vitrée et photographiez la file à travers la vitre. Ne la noyez pas sous l’eau et ne la poussez pas chez le voisin. Nous vous dirons si c’est une **urgence** ou si un rendez-vous suffit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_BUSSY,
    WIKI_BUSSY,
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
  ],
  blocs: {
    essentiel: {
      titre: 'Bussy-Saint-Georges et les chenilles processionnaires : le point en sept lignes',
      points: [
        '**Côté forêt** : des chênes en bord de chemin, à observer d’avril à juillet.',
        '**Côté jardin** : des pins d’ornement, à contrôler de novembre à mai.',
        '**Côté IGN** : aucune forêt de pins recensée dans la commune.',
        '**Côté prix** : dès 89 € TTC, 149 € TTC à la perche, sinon devis gratuit.',
        '**Côté méthode** : **traitement** sans insecticide, par retrait des nids et piégeage.',
        '**Côté démarches** : propriétaire, syndic ou bailleur pour le privé, mairie pour le public.',
        '**Côté garantie** : 1 an sur l’arbre traité.',
      ],
    },
    barometre: 'Ce que l’on sait de Bussy vient de l’Insee, de l’IGN et de Wikipédia ; ce que l’on sait des chenilles vient surtout des autorités sanitaires et du ministère de l’Agriculture. Entre les deux, il manque un relevé local des nids, et nous préférons le dire. Pour l’espèce la plus proche des habitations : [tout sur la processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'Pour vous faire une idée du matériel, regardez notre intervention filmée à Versailles : la perche télescopique atteint les nids d’un pin, puis de plusieurs cèdres, depuis le sol. Dans un jardin de Bussy, il faut surtout un peu de recul au pied de l’arbre et un accès dégagé.',
    methodes: {
      titre: 'Enlever, intercepter, piéger : les traitements contre les chenilles processionnaires à Bussy-Saint-Georges',
      intro: 'Chaque outil répond à une question différente. Le nid est-il là ? Les chenilles vont-elles descendre ? Les papillons vont-ils revenir ? On les combine selon la réponse.',
      items: [
        { t: 'Enlever ce qui est là', x: 'L’**élimination des nids** reste la base du **traitement**. Le ministère de l’Agriculture recommande de les détruire dès qu’ils sont visibles et avant les processions, sur les arbres accessibles, en se protégeant.' },
        { t: 'Intercepter ce qui descend', x: 'Un écopiège encercle le tronc du pin et récupère les chenilles en route vers le sol. Il convient à un arbre isolé ; quand deux pins se touchent, chacun doit avoir le sien.' },
        { t: 'Piéger ce qui vole', x: 'Les pièges à phéromones capturent les papillons mâles en été. L’ARS d’Auvergne-Rhône-Alpes mentionne une pose en août autour des arbres. Ils complètent l’**échenillage**, sans en dispenser.' },
        { t: 'Aider ce qui mange', x: 'Des nichoirs attirent les mésanges, amatrices de chenilles âgées. Dans un quartier récent où les vieux arbres creux sont rares, un abri fabriqué leur rend service.' },
        { t: 'Laisser ce qui ne gêne pas', x: 'Au fond d’un bois, loin de tout passage, un nid n’appelle pas la même réponse qu’au-dessus d’une balançoire. La décision revient au gestionnaire des lieux.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir une société de lutte contre les chenilles processionnaires à Bussy-Saint-Georges : nos arguments',
      items: [
        { t: 'Nous ne dramatisons pas', x: 'Pas de nid, pas de vente : la photo décide.' },
        { t: 'Nous connaissons les deux espèces', x: 'Jardin ou lisière, pin ou chêne, le geste et la date changent.' },
        { t: 'Nous écrivons les choses', x: 'Prix du **traitement**, arbres concernés et garantie figurent sur le devis.' },
        { t: 'Nous nous protégeons, et vous aussi', x: 'Tenue complète pour le technicien, consignes claires pour les occupants.' },
        { t: 'Nous pensons à l’année suivante', x: 'Pièges, nichoirs et choix des essences font partie de l’échange.' },
        { t: 'Nous venons tous les jours', x: 'Week-ends et soirées compris, au départ de Saint-Maurice.' },
      ],
    },
    attente: {
      titre: 'En attendant le traitement à Bussy-Saint-Georges : dix réflexes pour la maison et le jardin',
      faire: [
        'Tenir la **baie vitrée** fermée du côté de l’arbre.',
        'Bâcher le **bac à sable** et vider la pataugeoire.',
        'Montrer l’arbre aux **enfants** et leur dire pourquoi on l’évite.',
        'Promener le chien **en laisse**, ailleurs que sous les pins.',
        'Prévenir le **jardinier** ou l’entreprise d’espaces verts.',
      ],
      eviter: [
        'Lancer le **robot de tonte** sous l’arbre.',
        'Tirer sur la soie avec un **râteau**.',
        'Vaporiser un **insecticide ménager** vers le nid.',
        'Enterrer soi-même des **chenilles mortes**.',
        'Retourner la **terre** où une file a disparu.',
      ],
      note: 'Les poils restent actifs dans les endroits où les chenilles se sont enfouies, signale l’ARS Île-de-France. Notre calendrier complet se trouve dans [prévenir et traiter les chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Bussy, les situations vont du jeune pin de jardin au grand chêne de lisière. Pour le premier, le traitement débute à 89 € TTC quand le nid est accessible, et coûte 149 € TTC s’il faut la perche. Le second demande parfois une nacelle et passe par un devis gratuit, tout comme les résidences et les parcs d’activités.',
    garantie: {
      titre: 'Une garantie d’un an à Bussy-Saint-Georges, à ranger avec les papiers de la maison',
      paras: [
        'Le retrait est garanti **1 an**, aux conditions du devis. Si vous vendez ou quittez la maison pendant cette période, glissez le document dans le dossier remis à la personne suivante : elle saura quel arbre a reçu un **traitement**, à quelle date et par quel moyen.',
        'Un arbre propre en janvier peut recevoir une ponte en juillet, et aucun **traitement** ne ferme le ciel. C’est pourquoi nous insistons sur le contrôle de décembre : cinq minutes, une photo, et une décision prise avant la descente.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, copropriétés de Bussy-Saint-Georges : anticiper les chenilles processionnaires',
      intro: 'L’Insee recense quatre hôtels et 434 chambres à Bussy, et deux parcs d’activités bordent l’A4. Pour ces sites, un nid mal placé dérange clients et salariés. Nous proposons sur devis un contrôle des arbres et, si besoin, leur **traitement** avant la saison.',
      items: [
        { t: 'Hôtels et restaurants', x: 'Terrasses, entrées et parkings : retrait à une heure creuse, avec consigne pour l’accueil.' },
        { t: 'Parcs d’activités et bureaux', x: 'Repérage des pins et des chênes proches des parkings, puis pose de pièges là où le personnel circule.' },
        { t: 'Syndics et associations syndicales', x: 'Un devis par espace commun, utile quand plusieurs maisons partagent les mêmes arbres.' },
        { t: 'Ehpad et foyers', x: 'Jardins où l’on s’assoit longtemps : les arbres au-dessus des bancs se contrôlent avant le printemps.' },
      ],
    },
    prevention: {
      titre: 'Planter, regarder, noter : prévenir les chenilles processionnaires à Bussy-Saint-Georges',
      items: [
        { t: 'Le carnet de l’arbre', x: 'Essence, date de plantation si elle est connue, nids vus, retraits effectués : une page à transmettre avec les clés.' },
        { t: 'Le tour de décembre', x: 'Quand les feuilles sont tombées, le pin reste vert et la soie ressort. Regardez toutes les faces, surtout au soleil.' },
        { t: 'Le collier de janvier', x: 'Sur un pin déjà touché, l’écopiège se pose avant les premières descentes.' },
        { t: 'L’examen des chênes au printemps', x: 'Un coup d’œil aux fourches à partir d’avril, depuis l’allée, à répéter jusqu’en juillet.' },
        { t: 'La haie variée plutôt que le pin isolé', x: 'Avant de planter un pin seul au milieu d’une pelouse, parlons d’une autre essence pour cet emplacement.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Bussy-Saint-Georges : est-ce pressant ou peut-on prendre date ?',
      paras: [
        'Situations pressantes : une file dans un lieu où jouent des enfants, un nid tombé, un nid au-dessus de l’unique porte d’entrée. Situation qui permet de prendre date : une boule blanche en haut d’un pin en décembre. Et sans délai, mais chez d’autres que nous : le **15** ou le **112** pour une personne qui respire mal, le vétérinaire pour un animal qui salive.',
        'Vous hésitez ? Envoyez la photo, nous vous répondons franchement. Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur de chenilles processionnaires** évalue la situation, annonce le prix et convient avec vous d’un passage à Bussy-Saint-Georges, y compris le week-end.',
      ],
    },
    mairieNote: 'La mairie de Bussy-Saint-Georges reçoit les signalements pour les rues, les parcs et les espaces communaux. Si la pelouse appartient à une copropriété, elle vous le dira et vous orienterez votre demande vers le syndic. Un dispositif national de signalement existe également, rappelle l’ARS Île-de-France.',
  },
}
export default fiche
