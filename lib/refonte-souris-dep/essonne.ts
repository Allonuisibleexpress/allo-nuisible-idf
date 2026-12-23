// Souris dans l’Essonne (91) : page département écrite le 23/12/2026. Fil conducteur : l’arrivée. Une souris entre à pied, par les
// tuyaux, dans un carton ou à la faveur de travaux ; chaque ville du département met l’une de ces entrées en avant.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et dix villes), dossier maquettes/outils/derat-blocs/dossiers/essonne.txt
// (Hurepoix, Beauce, Gâtinais, Brie, cours d’eau, limites), secteurs des dix pages souris de villes. L’Insee mesure des logements.
// Écartés par prudence : part de territoire rural (2003), trafic de l’aéroport et des ports, entreprises nommées, temps de trajet.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('91', 'Essonne')
const COMMUNES = { label: 'Insee, dossiers complets des dix villes de l’Essonne comparées ici : types de logements, périodes d’achèvement, emménagements (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_91 = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 194 communes de l’Essonne', url: 'https://geo.api.gouv.fr/departements/91/communes?fields=nom,code,population' }
const WIKI_91 = wiki('Essonne (département)', 'régions agricoles, cours d’eau, relief, transports, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Par la porte du garage, par le trou d’un tuyau, au fond d’un carton ou derrière un artisan qui a oublié de reboucher : voilà les quatre grandes façons, pour une souris, d’arriver chez vous. De Massy aux villages de la Beauce, aucune n’est à exclure. Trouvons la vôtre, car un traitement qui ignore l’entrée est un traitement à refaire.',
  societe: {
    titre: 'Société de dératisation dans l’Essonne (91) : retrouver l’entrée avant de poser le premier piège',
    paras: [
      'Capturer une souris, un piège bien placé sait le faire. Empêcher la suivante de prendre le même chemin, c’est un autre travail, et c’est celui que nous défendons. L’Essonne compte **194 communes**, **1 338 485 habitants** et **600 822 logements** (Insee, 2023), dont 54,3 % d’appartements et 44,4 % de maisons. Deux mondes presque à égalité, donc deux listes d’entrées à vérifier.',
      'Notre **société de dératisation** a sa base à **Saint-Maurice**, dans le Val-de-Marne, département limitrophe au nord. Le dératiseur qui se déplace est titulaire du **Certibiocide**. Il vient en semaine, le soir ou le week-end, avec de quoi piéger et de quoi reboucher. À la fin, il doit pouvoir répondre à une question simple : par où est-elle passée ?',
      'Dix villes du département ont leur page consacrée aux souris ; vous les trouverez plus bas, rangées selon l’entrée qui les caractérise. Si ce que vous avez vu creuse des trous dans la pelouse, lisez [rats dans l’Essonne](/deratisation/essonne). Pour les autres indésirables : [cafards](/cafards/essonne), [punaises de lit](/punaises-de-lit/essonne), [puces](/puces/essonne), ou [tous nos services dans le 91](/zones/essonne).',
    ],
  },
  chiffres: [
    { valeur: '6 mm', texte: 'environ : la hauteur de l’ouverture qui laisse entrer une souris. Un joint de porte usé, une grille tordue ou un trou de câble y suffisent.', source: UC_IPM_SOURIS },
    { valeur: '88,7 % / 50,0 %', texte: 'À Massy, 88,7 % des logements sont des appartements. À Savigny-sur-Orge, 50,0 % sont des maisons. Dans la première, on cherche du côté des tuyaux ; dans la seconde, du côté des portes.', source: COMMUNES },
    { valeur: '17,7 %', texte: 'des ménages de Palaiseau ont emménagé depuis moins de deux ans, contre 10,8 % dans l’ensemble de l’Essonne. Chaque déménagement fait voyager des cartons.', source: COMMUNES },
    { valeur: '180 900', texte: 'résidences principales du département ont cinq pièces ou plus, soit 32,9 %. Avec la surface viennent les annexes, et avec les annexes, les portes.', source: INSEE },
  ],
  quartiers: {
    titre: 'Souris dans l’Essonne : sept secteurs, et l’entrée à vérifier en premier dans chacun',
    intro: 'Une même ville réunit plusieurs types d’entrées, bien sûr. Nous avons retenu pour chaque secteur celle que son bâti met le plus en avant. Commencez par là, puis ouvrez la page de votre commune : elle décrit le traitement quartier par quartier.',
    zones: [
      {
        nom: 'Évry-Courcouronnes et Ris-Orangis : l’entrée par les gaines',
        texte: 'L’ancienne ville nouvelle et sa voisine partagent un paysage d’immeubles. [Évry-Courcouronnes](/souris/evry-courcouronnes) compte 83,2 % d’appartements, et 59,1 % de ses résidences principales datent de 1971 à 1990. À [Ris-Orangis](/souris/ris-orangis), 73,1 % des logements sont des appartements et plus d’une résidence principale sur deux (52,4 %) a été achevée entre 1946 et 1970. Dans ces bâtiments, l’animal profite des percements d’origine et de ceux que l’on a ajoutés pour le câble ou la fibre. Avant tout traitement, on examine donc l’arrière des éviers, les compteurs et les faux plafonds.',
        photo: photoVille('ris-orangis', 'chateau-orangis.jpg', 'Grille ouvragée encadrée de deux piliers maçonnés devant la façade claire du château d’Orangis, à Ris-Orangis', 'La **grille du château d’Orangis** à Ris-Orangis : elle arrête les visiteurs, pas une souris. En appartement, c’est le tour des tuyaux qui fait office de portail.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_Chateau_Orangis.JPG'),
      },
      {
        nom: 'Corbeil-Essonnes : l’entrée par le déménagement',
        texte: 'La rivière Essonne y rejoint la Seine, et les habitants y changent assez vite de logement : 14,2 % des ménages de [Corbeil-Essonnes](/souris/corbeil-essonnes) sont là depuis moins de deux ans, 38,0 % depuis dix ans au moins, contre 48,3 % en moyenne dans le département. Un quart des résidences principales (25,4 %) date de 2006 à 2020. Quand on arrive, deux questions se posent le premier soir : la souris était-elle déjà là, ou est-elle venue avec nos affaires ? L’état du fond des placards, avant de les remplir, apporte une bonne partie de la réponse.',
        photo: photoVille('corbeil-essonnes', 'chemin-bas-vignons.jpg', 'Route longeant une pelouse et un banc face à la Seine et à des péniches, chemin des Bas Vignons à Corbeil-Essonnes', 'Le **chemin des Bas Vignons** à Corbeil-Essonnes, face à la Seine : où que l’on pose ses cartons, on regarde les placards vides avant de les remplir.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_des_Bas_Vignons_(Corbeil-Essonnes).jpg'),
      },
      {
        nom: 'Massy, Palaiseau et la vallée de l’Yvette : l’entrée par les sacs et les colis',
        texte: 'Au nord-ouest, les petits logements et les arrivées récentes dominent le tableau. [Massy](/souris/massy) réunit 22 435 appartements pour 2 423 maisons. [Palaiseau](/souris/palaiseau) détient deux records parmi les dix villes comparées : 18,9 % de résidences principales d’une seule pièce et 17,7 % d’emménagements de moins de deux ans. Valises, colis, meubles récupérés : une souris ou son nid peut faire partie du voyage. Vers **Orsay**, **Bures-sur-Yvette** et **Gif-sur-Yvette**, la vallée est encaissée : pour une maison bâtie dans la pente, le traitement commence aussi par le mur côté talus.',
        photo: photoVille('palaiseau', 'chemin-boeufs.jpg', 'Petite rue bordée d’un mur bas à gauche et d’une épaisse végétation à droite, chemin des Bœufs à Palaiseau', 'Le **chemin des Bœufs** à Palaiseau, entre un mur bas et des feuillages : une souris peut suivre un tel bord à couvert, mais elle peut aussi arriver au fond d’un sac.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Bœufs_-_Palaiseau_(FR91)_-_2025-04-19_-_1.jpg'),
      },
      {
        nom: 'Savigny-sur-Orge et Sainte-Geneviève-des-Bois : l’entrée par le garage',
        texte: 'Voici les deux villes de l’Essonne où la maison pèse le plus lourd parmi les dix : 50,0 % des logements à [Savigny-sur-Orge](/souris/savigny-sur-orge), 48,1 % à [Sainte-Geneviève-des-Bois](/souris/sainte-genevieve-des-bois). On y reste : 51,4 et 53,1 % des ménages y sont installés depuis dix ans ou davantage. Les garages se remplissent, les joints s’usent, une extension vient s’accoler au vieux mur. Le premier geste consiste à s’accroupir devant la porte basculante, de jour, lumière éteinte à l’intérieur : si un rai passe en bas, vous tenez une piste sérieuse.',
        photo: photoVille('savigny-sur-orge', 'allee-voie-verte.jpg', 'Une voie verte en pente à Savigny-sur-Orge, bordée d’une haie dense et d’une prairie d’herbes hautes', 'La **voie verte** de Savigny-sur-Orge et sa haie dense : côté jardin, l’herbe haute permet à une souris d’approcher d’une porte sans se montrer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Verte_-_Savigny-sur-Orge_%28FR91%29_-_2024-04-17_-_1.jpg'),
      },
      {
        nom: 'Athis-Mons et Viry-Châtillon : l’entrée par le niveau le plus bas',
        texte: 'L’Orge rejoint la Seine sur le territoire de ces deux communes. [Athis-Mons](/souris/athis-mons) s’étage entre le fleuve et le plateau, avec 68,4 % d’appartements ; [Viry-Châtillon](/souris/viry-chatillon) en compte 69,4 %, et sept résidences principales sur dix environ y datent de 1946 à 1990. Quand le terrain descend, un sous-sol peut s’ouvrir de plain-pied sur l’arrière : soupirail, porte de cave, grille d’aération. L’eau n’attire pas la souris, qui peut s’en passer. Ce sont ces ouvertures au ras du sol, moins surveillées que la porte de la rue, qui méritent l’examen.',
        photo: photoVille('viry-chatillon', 'aqueduc-3.jpg', 'Le long mur de l’aqueduc de la Vanne et le chemin à son pied à Viry-Châtillon', 'Le long mur de l’**aqueduc de la Vanne** à Viry-Châtillon : au pied d’un vieux mur de pierre, on avance pas à pas, en regardant chaque joint.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aqueduc_Vanne_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2024-04-20_-_3.jpg'),
      },
      {
        nom: 'Vigneux, Draveil et la vallée de l’Yerres : l’entrée par un chantier mal refermé',
        texte: 'Sur la rive droite de la Seine, les époques se superposent. À [Vigneux-sur-Seine](/souris/vigneux-sur-seine), 31,7 % des résidences principales ont été achevées entre 1946 et 1970, 25,8 % entre 2006 et 2020 ; les maisons représentent 42,6 % des logements. Du côté de **Draveil**, **Montgeron**, **Brunoy** ou **Yerres**, la question est la même pour toute maison que l’on rénove, surélève ou isole. Chaque corps de métier perce, puis s’en va. Le trou caché derrière une baignoire neuve ou une pompe à chaleur est une entrée de premier choix : demandez à voir les raccords avant de solder un chantier.',
        photo: photoVille('vigneux-sur-seine', 'chateau-acacias.jpg', 'L’allée bordée d’ifs taillés menant au château des Acacias de Vigneux-sur-Seine', 'L’allée du **château des Acacias** à Vigneux-sur-Seine : ancien ou neuf, un bâtiment se juge à la façon dont on a rebouché autour de ses tuyaux.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_des_Acacias,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Hurepoix, Beauce et Gâtinais : l’entrée par la grange et le champ',
        texte: 'Passé **Arpajon**, le département change de visage. Le **Hurepoix** à l’ouest, les plaines céréalières de la **Beauce** au sud-ouest, le **Gâtinais** au sud-est (Wikipédia) : ici, des villes comme **Étampes** ou **Dourdan** et des villages entourés de terres cultivées. La récolte supprime d’un coup le couvert des petits rongeurs. Dépendance, bûcher, réserve de grain, puis cuisine : l’entrée se fait par étapes. Mulot ou souris ? La photo tranche. Nous intervenons dans ces communes comme dans les grandes villes du nord, avec un devis gratuit pour les maisons et les fermes.',
        photo: photoVille('evry-courcouronnes', 'aqueduc-ancien.jpg', 'Photographie de 1874 des arcades de l’aqueduc de la Vanne au milieu des champs de Courcouronnes', 'Courcouronnes en **1874**, l’aqueduc de la Vanne au milieu des champs : le nord du département a bâti sur ses terres agricoles, le sud les cultive encore.', 'Augustin-Hippolyte Collard', 'CC0', 'https://commons.wikimedia.org/wiki/File:D%C3%A9rivation_de_la_Vanne%2C_commune_de_Courcouronnes._Arcades_de_Lisses_%C3%A0_l%27aval_du_chemin_rural_de_Corbeil_%C3%A0_Arpajon._Juill%2C_PH2670.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris essonnienne : quatre indices qui racontent aussi par où elle est entrée',
    intro: 'Reconnaître l’espèce évite de choisir le mauvais traitement. Mais chaque trace a une seconde utilité : elle pointe vers l’ouverture. Prenez vos photos dans cet ordre, du plus évident au plus discret.',
    items: [
      {
        nom: 'Elle-même, quand elle détale',
        texte: 'Le corps tient dans la paume, la queue mesure à elle seule **7,5 à 10 cm** (université de Californie), les oreilles paraissent grandes pour la tête. Prise de court, elle rejoint le passage qu’elle connaît. Ne la poursuivez pas : regardez où elle disparaît et marquez l’endroit avec un morceau de ruban adhésif. Un animal plus massif, à la queue épaisse, fait penser au rat ([comment les différencier](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** au sol : l’endroit où elle s’éclipse désigne la première ouverture à inspecter.' },
      },
      {
        nom: 'Ses crottes, semées sur la route',
        texte: 'Noires, pointues, longues de **3 à 6 mm**, elles s’accumulent là où l’animal ralentit : seuil franchi, angle de mur, sortie de gaine. Cherchez-les près des portes avant de regarder dans les placards. À raison de 50 à 75 par jour et par souris (université du Nebraska), la piste s’étoffe vite. Des crottes nettement plus grosses changent le diagnostic : comparez-les sur [notre page photo](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à l’échelle : trouvées près d’un seuil, elles parlent d’arrivée ; près d’un paquet, de repas.' },
      },
      {
        nom: 'Le fond du placard, côté mur',
        texte: 'Ôtez les étagères du bas ou glissez-y un téléphone, flash allumé. Dans un meuble de cuisine, le percement prévu pour le siphon ou la prise peut être plus large que nécessaire. Si les crottes forment une traînée depuis cet angle, l’entrée se trouve derrière. Si elles entourent seulement les paquets, la souris vient du sol de la pièce. La suite est expliquée dans [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **placard souillé près de la cloison** : la traînée part du mur, il faut donc démonter le fond ou regarder derrière.' },
      },
      {
        nom: 'Le passage, enfin',
        texte: 'Bords polis, poussière balayée, brins d’isolant coincés : un trou utilisé peut avoir l’air propre. Testez-le avec un crayon. S’il s’enfonce, la souris passe. Ne le comblez pas dans l’heure : tant que des animaux sont à l’intérieur, le fermer revient à les garder. Repérez-le, photographiez-le, et laissez-nous choisir le moment ([toutes les entrées possibles](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris engagée dans une fente** au pied d’un mur : voilà la photo qui nous fait gagner le plus de temps.' },
      },
    ],
  },
  local: {
    titre: 'À pied, par les tuyaux, en carton ou par un chantier : les quatre arrivées d’une souris dans l’Essonne',
    paras: [
      '**À pied.** C’est l’arrivée des maisons : 266 536 dans le département, soit 44,4 % des logements. La souris longe un mur, une haie, un tas de bûches, et se présente à une porte qui ferme mal. Elle s’éloigne en général de moins de neuf mètres de son nid (université de Californie) : si elle entre par le garage, elle vivait sans doute déjà contre la maison. Dégager un mètre de terrain nu au pied de la façade la prive de cette base.',
      '**Par les tuyaux.** C’est l’arrivée des appartements, 326 155 au total. Ici, elle peut venir de l’étage voisin, de la cave ou du local à poubelles, sans passer par la rue. **33,6 %** des résidences principales de l’Essonne ont été construites entre 1971 et 1990 et 24,8 % entre 1946 et 1970 : en quelques décennies de plomberie refaite, un percement a pu être oublié. L’ouverture à boucher se trouve chez vous, l’origine peut-être pas.',
      '**En carton.** On y pense moins, et c’est pourtant facile à vérifier. Un nid peut se loger dans un meuble gardé en box, un sac de graines ou un canapé d’occasion. L’indice : les premières traces apparaissent dans la pièce où l’on a posé l’objet, sans aucun trou aux alentours. Avec 59 492 ménages installés depuis moins de deux ans dans l’Essonne, l’hypothèse mérite d’être posée, puis vérifiée.',
      '**Par un chantier.** Fibre, climatisation, isolation, extension : une réservation reste ouverte derrière un cache et personne ne la voit. Le calendrier trahit cette arrivée. Quand les grattements débutent dans les semaines qui suivent des travaux, dites-le-nous d’emblée. Relisez aussi les photos prises pendant le chantier : on y découvre parfois, en arrière-plan, le trou que l’on cherche.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris dans l’Essonne (91) : l’entrée, la capture, la fermeture, la preuve',
    etapes: [
      { t: 'L’entrée : quatre hypothèses, puis une seule', x: 'Un bon traitement commence par des questions : à l’appel, nous passons en revue les quatre arrivées. Emménagement récent, travaux, garage, voisin touché ? Vos réponses et une photo suffisent pour un premier avis. L’appartement est proposé **dès 120 € TTC** ; maison, commerce et immeuble reçoivent un devis gratuit ([prix d’une dératisation](/tarifs/deratisation)).' },
      { t: 'La capture : sur le chemin, pas à côté', x: 'Le technicien pose pièges mécaniques, pièges connectés ou plaques engluées entre l’entrée supposée et la nourriture. Lorsque la situation l’exige, il installe un appât professionnel dans un **poste fermé à clé**. Une souris contourne un piège posé en pleine pièce, elle suit les murs : tout se joue sur quelques centimètres.' },
      { t: 'La fermeture : un matériau par trou', x: 'Mortier dans la maçonnerie, treillis de cuivre ou fibre d’inox autour d’un tuyau, grillage fin sur une aération, barre de seuil sous une porte. Cette étape vient après les captures, jamais avant. Elle conclut le traitement et réduit le risque de revoir une souris au même endroit.' },
      { t: 'La preuve : contrôle et attestation', x: 'Un contrôle vérifie que les trajets sont déserts, avec un second passage si besoin et selon le devis. L’attestation mentionne ce qui a été fait. Elle vaut pour un bailleur, un syndic ou un inspecteur. La **garantie d’un an** s’applique aux zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris dans l’Essonne (91) : cinq cas types, cinq entrées différentes',
    cas: [
      { t: 'Cas type : le bas de porte du pavillon', x: 'Des sacs de croquettes au garage, un joint durci, une lumière qui filtre. Les pièges posés le long du mur commun avec la buanderie se remplissent les premières nuits. Le joint est remplacé, les croquettes passent en bidon, et la porte intérieure reçoit une barre de seuil.' },
      { t: 'Cas type : le tour du tuyau de gaz', x: 'Dans un immeuble des années 1970, un locataire voit des crottes derrière sa cuisinière. Le percement est deux fois trop large. Le voisin du dessous a remarqué la même chose. Le bailleur est prévenu, les deux logements sont traités, et l’accès est comblé des deux côtés.' },
      { t: 'Cas type : le canapé venu d’un garde-meuble', x: 'Aucun trou, aucune trace dans la cuisine, mais des fibres au sol du salon. La doublure du canapé cache un nid. On équipe la pièce, on sort le meuble une fois les captures faites, et l’on contrôle le reste du logement. Rien à reboucher : l’entrée avait quatre pieds.' },
      { t: 'Cas type : la hotte neuve du restaurant', x: 'L’installateur a élargi la traversée du mur, puis posé un cache. Deux semaines plus tard, la réserve est visitée. On démonte, on pose une grille, on scelle. Le gérant ajoute ce point à sa liste de vérification après tous travaux.' },
      { t: 'Cas type : la ferme et sa maison attenante', x: 'Au sud du département, la grange communique avec la cuisine par une ancienne porte condamnée. Le grain attire, la porte laisse passer. Le dispositif commence côté grange, et la vieille porte, simplement recouverte d’un panneau, est enfin rendue étanche.' },
    ],
  },
  quiPaie: {
    titre: 'Entrée chez vous ou venue d’ailleurs : qui paie la dératisation des souris dans l’Essonne ?',
    paras: [
      'Dans le département, **57,3 %** des ménages possèdent leur logement (Insee, 2023). Pour une maison, le propriétaire décide et règle, porte de garage comprise. Dans un appartement en copropriété, il traite chez lui et signale au **syndic** ce qui touche aux gaines, aux caves ou au local à poubelles. Si des travaux récents ont ouvert le passage, adressez aussi une photo à l’artisan : reboucher ce qu’il a percé se discute avec lui.',
      'Pour les **41,0 %** de locataires, l’article 6 de la loi du 6 juillet 1989 sert de point de départ : le logement remis doit être décent, sans infestation d’espèces nuisibles et parasites. Une souris découverte à l’entrée dans les lieux se signale donc tout de suite, par écrit, avec une photo du placard ou de la plinthe. Si elle apparaît des années plus tard, écrivez également, en précisant la date des premières traces.',
      'Environ un ménage sur cinq (**19,4 %**) loue un logement HLM, et bien plus à Vigneux-sur-Seine (35,0 %) ou à Évry-Courcouronnes (34,7 %). L’organisme peut agir à l’échelle du bâtiment. Service-public.fr classe la dératisation des parties communes parmi les charges récupérables. Un désaccord persiste ? L’**ADIL** informe sans frais et le **conciliateur de justice** aide à trouver un terrain d’entente ([qui paie quoi en location](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Ma commune n’est pas l’une des dix villes de la liste : intervenez-vous quand même ?', a: 'Oui, les 194 communes de l’Essonne sont desservies, de Wissous à Angerville. La liste sert à approfondir quelques villes, pas à limiter les déplacements. Pour situer votre cas, lisez la page de la ville dont le bâti ressemble au vôtre, puis appelez-nous avec le nom de votre commune.' },
    { q: 'Quelle page souris lire si j’habite Juvisy, Grigny ou Morsang-sur-Orge ?', a: 'Pour une maison, prenez [Savigny-sur-Orge](/souris/savigny-sur-orge) ; pour un immeuble des années 1950 à 1980, [Viry-Châtillon](/souris/viry-chatillon) ou [Ris-Orangis](/souris/ris-orangis). Pour une souris, le type de bâtiment compte davantage que la limite communale.' },
    { q: 'Comment savoir si la souris est venue à pied ou dans un carton ?', a: 'Regardez où sont les premières traces. Autour d’un objet récemment apporté, sans trou à proximité : le carton est suspect. Le long d’un mur, avec une traînée vers une porte ou un tuyau : elle est venue par ses propres moyens. Dans le doute, un piège près de l’objet et un autre près de la porte départagent.' },
    { q: 'Je visite un logement à Massy ou à Évry : que vérifier avant de signer ?', a: 'Ouvrez le meuble sous l’évier, regardez derrière les plinthes de cuisine et le placard du compteur. Des grains noirs, un sachet d’appât ou un trou bouché à la mousse méritent une question. Si vous signez, notez vos observations dans l’état des lieux et gardez des photos.' },
    { q: 'La fibre vient d’être installée : quel trou faut-il contrôler ?', a: 'Celui où le câble traverse le mur extérieur et celui où il ressort dans la pièce. Un simple cache en plastique n’arrête rien. Un joint adapté à l’extérieur et un peu de fibre d’inox autour de la gaine ferment le passage. Vérifiez aussi le placard technique du palier, avec l’accord du syndic.' },
    { q: 'Un immeuble neuf près du plateau de Saclay peut-il déjà avoir des souris ?', a: 'Oui, dès la livraison si des ouvertures de chantier n’ont pas été reprises. Une résidence où tout le monde emménage en même temps voit aussi passer des centaines de cartons. Signalez les traces au gestionnaire et photographiez l’endroit : dans le neuf, la documentation des réseaux aide à trouver vite.' },
    { q: 'Combien coûte le traitement si la souris vient de chez le voisin ?', a: 'Votre appartement est traité au même tarif, **dès 120 € TTC**. Le logement voisin fait l’objet d’un devis à part, gratuit, adressé à son occupant ou au bailleur. Quand l’origine est une partie commune, c’est au syndic ou au bailleur que nous détaillons l’opération à prévoir.' },
    { q: 'Traitez-vous une résidence étudiante chambre par chambre ?', a: 'Le gestionnaire choisit le périmètre avec nous. Nous commençons par la chambre signalée, celles qui la touchent et la cuisine partagée, puis nous élargissons si les pièges le montrent. Un message aux occupants, court et daté, évite que chacun déplace ses affaires et transporte le problème.' },
    { q: 'Faut-il s’inquiéter des lacs et des étangs de l’Essonne ?', a: 'Pour la souris, non : elle tire son eau de ce qu’elle mange. De Viry à Draveil en passant par Saclay, la proximité d’un plan d’eau concerne plutôt le rat. Si vous voyez un terrier sur une berge ou des crottes d’un centimètre, voyez [dératisation dans l’Essonne](/deratisation/essonne).' },
    { q: 'Dans la Beauce, une vague de souris après la moisson est-elle inévitable ?', a: 'Non. Les petits rongeurs perdent leur abri au moment de la récolte, mais ils n’entrent que là où une ouverture les laisse passer. Contrôlez seuils, grilles et portes de dépendance à la fin du printemps. Une maison préparée avant l’été a de bien meilleures chances de rester tranquille.' },
    { q: 'Peut-on boucher soi-même et vous appeler seulement si cela échoue ?', a: 'Oui, si vous n’avez aucune trace récente : c’est de la prévention. Si des crottes fraîches apparaissent, piégez d’abord. Un accès fermé trop tôt enferme l’animal, qui rongera ailleurs ou mourra dans un coffrage. Dites-nous ce que vous avez colmaté et avec quoi.' },
    { q: 'La mousse expansive arrête-t-elle une souris ?', a: 'Seule, non : elle se ronge. Elle peut servir de fond, à condition d’être recouverte d’un matériau dur. L’université du Nebraska recommande treillis de cuivre, fibre d’inox, grillage à mailles de 6 mm ou mortier. La paille de fer ordinaire dépanne, mais elle rouille.' },
    { q: 'Combien de petits peut avoir une souris entrée cet automne ?', a: 'Une portée compte cinq ou six jeunes en général, après **18 à 21 jours** de gestation, et une femelle peut en mener cinq à dix par an (université de Californie). C’est pourquoi une seule arrivée négligée en octobre peut occuper toute une cuisine avant la fin de l’hiver.' },
    { q: 'La porte de l’immeuble reste ouverte toute la journée : cela suffit-il à expliquer les souris ?', a: 'Cela aide l’animal à entrer dans le hall, pas dans votre logement. Entre les deux, il lui faut un second passage : bas de porte palière, gaine, faux plafond. Demandez la réparation du ferme-porte, et cherchez chez vous l’ouverture qui manque à l’explication.' },
    { q: 'Vous intervenez aussi pour une péniche habitée sur la Seine ?', a: 'Oui, les péniches habitées font partie des logements que nous traitons. La passerelle, les amarres et les passages de câbles y remplacent la porte de garage. L’espace réduit facilite la pose des pièges, mais il impose de choisir des emplacements fermés si un chat ou un enfant vit à bord.' },
    { q: 'Je gère des locaux à Corbeil, Massy et Étampes : puis-je tout regrouper ?', a: 'Oui. Donnez-nous la liste des adresses, l’activité et les travaux récents de chacune. Un seul message suffit pour l’ensemble, mais chaque site a son devis et son attestation. Un entrepôt et un bureau n’ont pas les mêmes portes, ils n’auront donc pas la même réponse.' },
    { q: 'Le traitement est-il compatible avec un chien, un lapin ou un jeune enfant ?', a: 'Oui, en adaptant le matériel. Les appâts sont enfermés dans des boîtiers verrouillés, les pièges placés derrière un socle ou sous coffret. Vous pouvez aussi demander l’Ekomille, qui capture [sans raticide](/services/deratisation-ecologique). Signalez chaque animal au moment de l’appel, y compris ceux qui vivent dehors.' },
    { q: 'Comment nettoyer l’endroit par où elles passaient ?', a: 'Aérez une demi-heure, enfilez des gants, imbibez les crottes d’eau de Javel diluée à un volume pour neuf d’eau, attendez cinq minutes, puis ramassez avec du papier. Ni balai ni aspirateur (CDC). La souris fait partie des animaux réservoirs de la leptospirose, rappelle Santé publique France.' },
    { q: 'Et si, malgré la visite, on ne trouve pas l’entrée ?', a: 'Cela arrive, par exemple derrière une cuisine encastrée. Les pièges prennent alors le relais de l’œil : on compare les captures d’un mur à l’autre et l’on resserre. Le technicien vous explique ce qui reste incertain au lieu de boucher au hasard, et le traitement s’ajuste au contrôle.' },
    { q: 'Travaillez-vous dans les départements voisins de l’Essonne ?', a: 'Oui : [le Val-de-Marne](/souris/val-de-marne) au nord et au nord-est, [les Hauts-de-Seine](/souris/hauts-de-seine) au nord-ouest, [les Yvelines](/souris/yvelines) à l’ouest et [la Seine-et-Marne](/souris/seine-et-marne) à l’est. Le numéro ne change pas, le prix de départ non plus.' },
    { q: 'Comment prendre rendez-vous pour des souris dans l’Essonne ?', a: 'Par téléphone ou WhatsApp au **07 68 07 72 19**. Envoyez une vue large de la pièce et une vue rapprochée des traces, avec votre commune et l’étage. Ajoutez une phrase sur les travaux ou le déménagement des derniers mois : c’est le détail que l’on oublie, et il oriente toute la recherche.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_91, WIKI_91, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris dans l’Essonne (91) : ce qu’il faut savoir avant de refermer la porte',
      points: [
        '**Quatre arrivées possibles** : à pied, par les tuyaux, dans un carton, par un chantier.',
        '**Une seule mesure à retenir** : 6 mm, le diamètre d’un crayon.',
        '**Un ordre à respecter** : capturer d’abord, reboucher ensuite.',
        '**Un secteur complet** : les 194 communes du 91, tous les jours de la semaine.',
        '**Un prix de départ** : 120 € TTC pour un appartement, devis gratuit pour le reste ([grille](/tarifs/deratisation)).',
        '**Un technicien** : titulaire du Certibiocide, avec pièges et matériaux de rebouchage.',
        '**Une année de garantie** : sur les zones traitées, attestation à l’appui.',
      ],
    },
    barometre: 'Les données de l’Insee nous disent comment on habite l’Essonne : en maison ou en appartement, depuis longtemps ou depuis hier. Aucune ne compte les souris, et nous ne classons pas les villes de la plus à la moins touchée. Ce qui concerne l’animal vient d’universités américaines et d’agences sanitaires, citées plus bas.',
    interventionNote: 'Les images ci-dessous viennent d’interventions réelles de notre équipe en Île-de-France. Pour suivre un cas du début à la fin, lisez [la souris capturée sur plaque à Paris 11e](/blog/souris-plaque-engluee-paris-11). La page [souris : notre service](/services/souris) reprend toute la méthode.',
    methodes: {
      titre: 'À chaque entrée son traitement : quels outils contre les souris dans l’Essonne ?',
      intro: 'On choisit un piège en fonction de l’endroit où la souris passe, pas de la ville où l’on habite. Voici nos réponses, entrée par entrée.',
      items: [
        { t: 'Porte de garage ou de cave : le piège mécanique', x: 'Deux appareils côte à côte, contre le mur, de part et d’autre de l’ouverture. Il accepte la poussière et le froid d’un local non chauffé.' },
        { t: 'Gaine et tour de tuyau : la plaque engluée', x: 'Elle se place à plat au débouché du percement, derrière un socle. C’est aussi un révélateur : si elle reste vierge, on change d’hypothèse.' },
        { t: 'Objet ou meuble suspect : l’isolement', x: 'Le meuble ne traverse pas le logement. On l’entoure de pièges dans la pièce où il se trouve, puis on le vide et on le contrôle.' },
        { t: 'Grange, entrepôt, sous-sol étendu : le poste sécurisé', x: 'Un boîtier verrouillé protège l’appât professionnel, posé par un titulaire du Certibiocide. Il agit en plusieurs jours, sans rien laisser à découvert.' },
        { t: 'Local peu visité : le piège connecté', x: 'Il envoie une alerte lorsqu’il a pris. Utile dans une maison fermée en semaine ou une réserve où personne n’entre avant la livraison suivante.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier une souris dans l’Essonne',
      items: [
        { t: 'Nous répondons à « par où ? »', x: 'Après le traitement, vous savez quelle entrée a servi, ou ce qui reste incertain.' },
        { t: 'Nous rebouchons', x: 'Le rebouchage des passages fait partie de notre méthode. Le devis indique ce qui est prévu, pièce par pièce.' },
        { t: 'Nous savons dire non', x: 'Un trou ancien, sans crotte ni poussière remuée, n’a peut-être besoin que de mortier. Nous le disons.' },
        { t: 'Nous sommes certifiés', x: 'L’emploi des produits biocides professionnels exige le Certibiocide. Nos techniciens l’ont.' },
        { t: 'Nous restons joignables', x: 'Une question le dimanche, une photo tard le soir : le téléphone et WhatsApp fonctionnent sept jours sur sept.' },
        { t: 'Nous passons inaperçus', x: 'Un véhicule banalisé peut être demandé. Dans une petite commune ou devant un commerce, cela compte.' },
      ],
    },
    attente: {
      titre: 'Le technicien arrive bientôt : cinq gestes utiles, cinq erreurs contre les souris',
      faire: [
        'Marquer au **ruban adhésif** l’endroit où la souris a disparu.',
        'Passer une **lampe** sous les portes extérieures, la nuit, pour voir les jours.',
        'Rassembler les **photos des derniers travaux**, même floues.',
        'Isoler les **cartons et meubles** arrivés récemment, sans les vider partout.',
        'Transvaser **riz, farine, graines** dans des récipients rigides.',
      ],
      eviter: [
        'Refermer un trou **encore utilisé**, avec un animal derrière.',
        'Poser un piège **au milieu du carrelage** : elle suit les murs.',
        'Laisser un **raticide en vrac** dans le garage ou l’abri.',
        'Passer l’**aspirateur** sur des crottes sèches.',
        'Donner ou vendre un **meuble souillé** avant de l’avoir contrôlé.',
      ],
      note: 'Vous avez des pièges sous la main ? Deux suffisent pour commencer, contre le mur, près de l’entrée présumée. Les bons emplacements sont montrés dans [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    },
    tarifsIntro: 'Dans l’Essonne, un appartement est pris en charge dès 120 € TTC. Au-delà, le devis gratuit suit le nombre d’entrées à fermer et la taille des annexes : un pavillon avec garage et sous-sol, un commerce avec réserve ou une ferme ne demandent pas le même temps ni le même matériel.',
    garantie: {
      titre: 'Une entrée rouverte, une souris de retour : ce que couvre un an de garantie dans l’Essonne',
      paras: [
        'Pendant douze mois, si une souris réapparaît dans une zone traitée, nous revenons. Le technicien reprend la liste des ouvertures fermées et les teste une à une. Joint arraché, seuil déformé, nouveau percement : une fois la cause trouvée, il reprend le traitement et referme.',
        'Pour que cela fonctionne, conservez l’attestation et prévenez-nous si un chantier a eu lieu entre-temps. Un artisan qui traverse un mur déjà traité crée une entrée neuve. Mieux vaut le savoir avant de chercher une faute dans l’ancien rebouchage.',
      ],
    },
    pros: {
      titre: 'Entreprises, commerces et résidences de l’Essonne : surveiller les portes que tout le monde emprunte',
      intro: 'Dans un site professionnel, l’entrée la plus large est autorisée : c’est le quai, la porte de livraison ou le hall. On ne peut pas la murer, on peut la surveiller. Notre offre pour les [professionnels](/professionnels) part de ce constat.',
      items: [
        { t: 'Restaurants, boulangeries, épiceries', x: 'Le règlement (CE) 852/2004 impose des procédures contre les organismes nuisibles. Commencez par la livraison : carton ouvert, denrée transvasée, emballage évacué le soir même.' },
        { t: 'Hôtels et hébergements', x: 'L’Essonne compte 88 hôtels et 6 586 chambres (Insee, janvier 2026). La bagagerie, la lingerie et la salle du petit déjeuner sont contrôlées avec la chambre signalée ([un cas en location saisonnière](/blog/souris-piege-glu-gite-location)).' },
        { t: 'Bureaux et entrepôts', x: 'Quai, faux plancher, salle de pause : trois entrées, trois types de pièges. Nous passons en dehors des heures d’activité si vous le souhaitez.' },
        { t: 'Syndics, bailleurs, foyers et Ehpad', x: 'Après un remplacement de colonne ou un ravalement, une tournée des percements évite de traiter plus tard logement par logement. L’attestation rejoint le dossier de l’immeuble.' },
      ],
    },
    prevention: {
      titre: 'Fermer l’Essonne aux souris, une maison à la fois : cinq portes à tenir',
      items: [
        { t: 'La porte du bas', x: 'Garage, cave, cellier : un joint se vérifie au crayon et se change avant l’automne. Rien de comestible ne reste au sol derrière elle.' },
        { t: 'La porte des tuyaux', x: 'Chaque fois qu’un plombier ou un électricien intervient, demandez à voir le trou avant et après. Une photo suffit.' },
        { t: 'La porte des cartons', x: 'Ouvrez-les dehors ou dans l’entrée, sortez-les aussitôt du logement et ne stockez pas les vides à la cave.' },
        { t: 'La porte du jardin', x: 'Bûches, compost, mangeoires et herbes hautes se tiennent à distance du mur. Un pied de façade dégagé se surveille d’un coup d’œil.' },
        { t: 'La porte du voisin', x: 'Dans un immeuble ou un rang de maisons, prévenir vaut mieux que cacher. Une souris délogée d’un côté peut tenter l’autre.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris dans l’Essonne (91) : lui couper la route dès ce soir',
      paras: [
        'Un nourrisson dans la pièce, un fil dénudé, une cuisine de restaurant à quelques heures du service : il y a **urgence**. Fermez la porte, roulez une serviette contre le bas, rangez toute nourriture et, si un câble est rongé, coupez le circuit au tableau. La souris n’a plus qu’un seul chemin, celui par lequel elle est venue.',
        'Appelez alors le **07 68 07 72 19**. Précisez d’emblée le mot « **urgence** », la commune et ce que vous avez déjà fermé. L’**exterminateur** vous annonce son créneau, vous dit quoi laisser en place et prépare le traitement adapté à l’entrée que vous lui décrivez, de jour, le soir ou le week-end.',
      ],
    },
    mairieNote: 'Une mairie de l’Essonne agit sur la voie publique et dans ses propres bâtiments. Elle ne pose pas de piège chez les particuliers. En revanche, un terrain à l’abandon ou un immeuble insalubre peut lui être signalé par écrit, avec l’adresse et des photos. Pour votre logement, voyez d’abord le propriétaire, le bailleur ou le syndic.',
  },
}

export default fiche
