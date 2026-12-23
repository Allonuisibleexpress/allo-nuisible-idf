// Fourmis à Palaiseau (91120), refonte du 23/12/2026. Fil de la page : l’absence (studio vidé l’été, pied-à-terre, villa fermée, logement
// vacant, retour de congés) et ce que devient une colonie que personne ne regarde. La page souris de la ville suit la pente et le calendrier.
// Faits sur la ville : geo.api (91477 : 37 471 habitants, 11,66 km²), Insee RP 2023 (20 151 logements, 1 096 résidences secondaires ou
// occasionnelles contre 85 en 2012, 1 495 vacants, 46,9 % de ménages d’une personne, 3 327 logements d’une pièce, 824 places en résidence
// de tourisme, 2 hôtels et 169 chambres) et article Wikipédia du dossier derat-blocs.
// Limitrophe avec page fourmis : Massy. Page /fourmis/essonne absente.
// Écartés : noms des écoles et entreprises du campus, écrivains, date de la ligne 18, technologie de l’écoquartier, HLM de 2013,
// texte alternatif d’origine de hotel-de-ville-parc.jpg (la photo montre la façade), usage actuel de la ferme des Granges.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91477', 'Palaiseau')
const INSEE_PAL = { label: 'Insee, dossier complet, Palaiseau (91477) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91477' }
const WIKI_VILLE = wiki('Palaiseau', 'cinq ensembles urbains, villégiature de Lozère, gares, plateau, lacs, rigoles, sols, climat, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Quinze jours sans personne, un évier sec, des volets tirés. Puis vous rouvrez la porte et une ligne noire relie la fenêtre au placard. À Palaiseau, entre studios du plateau, villas de Lozère et logements occupés par moments, les fourmis profitent moins du vide que de l’absence de témoin. Nous retrouvons leur entrée, puis nous visons la reine.',
  societe: {
    titre: 'Société de désinsectisation à Palaiseau (91120) : les fourmis que l’on découvre en rentrant',
    paras: [
      'Une fourmi ne sait pas que vous êtes en congé. Elle explore, trouve un bocal mal vissé, et d’autres la suivent. D’ordinaire, quelqu’un remarque la file le matin même et range le bocal. Dans un logement vide, rien ne l’interrompt : quand vous revenez, le passage semble installé depuis toujours. La découverte se fait alors d’un coup, valise encore dans l’entrée, et le **traitement** doit rattraper ces semaines sans surveillance.',
      'Palaiseau connaît bien ces portes closes. En 2023, l’Insee y compte **1 096 résidences secondaires ou logements occasionnels**, contre 85 en 2012, auxquels s’ajoutent **1 495 logements vacants**. Et près d’un ménage sur deux se compose d’**une seule personne** : si elle part, plus aucun regard ne se pose sur la cuisine. Ces chiffres parlent de logements, pas d’insectes, mais ils expliquent pourquoi nous demandons toujours depuis quand la pièce n’a pas été occupée.',
      'Notre **société de désinsectisation** se déplace depuis Saint-Maurice, tous les jours, soirs et week-ends compris. Une photo envoyée du palier suffit pour lancer un devis gratuit. Et si la surprise du retour n’est pas une fourmi, d’autres pages vous attendent : [cafards à Palaiseau](/cafards/palaiseau), [puces](/puces/palaiseau), [punaises de lit](/punaises-de-lit/palaiseau) ou [souris](/souris/palaiseau).',
    ],
  },
  chiffres: [
    { valeur: '1 096', texte: 'résidences secondaires ou logements occasionnels en 2023 à Palaiseau, contre 85 onze ans plus tôt. Dans un pied-à-terre, une piste peut rester des semaines sans être vue.', source: INSEE_PAL },
    { valeur: '46,9 %', texte: 'des ménages palaisiens comptent une seule personne. Pendant ses vacances, il faut un proche ou un voisin pour jeter un œil à l’évier et à l’appui de fenêtre.', source: INSEE_PAL },
    { valeur: '28 ans et 8 mois', texte: 'pour la plus vieille reine de fourmi noire suivie en laboratoire, une vingtaine d’années en temps ordinaire. Trois semaines d’absence ne représentent rien à cette échelle.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'suffisent en général pour voir nettement moins de fourmis après la pose d’un appât, selon l’université de Californie. La durée d’un séjour, à condition d’avoir vidé les placards ouverts.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Palaiseau : cinq adresses où les volets restent parfois fermés',
    intro: 'Wikipédia découpe la ville en cinq ensembles : la rue de Paris, le Pileu et les Joncherettes, le Plateau, les Hautes et Basses-Garennes, Lozère. On n’y habite pas de la même façon, et on ne s’y absente pas non plus de la même façon. Voici ce que nous vérifions selon l’endroit, sans prétendre qu’un lieu cité ici est envahi.',
    zones: [
      {
        nom: 'Le vieux centre, autour de la rue de Paris',
        texte: 'Le centre s’étire le long de l’ancienne route de Chartres. Des façades au ras de la rue, des pavés, des volets de bois : dans une maison de ce genre, on commence par le bas du mur et les appuis de fenêtres. Une pièce sur rue que l’on n’ouvre plus mérite la même visite que la cuisine. C’est là qu’une file de fourmis noires peut longer une plinthe pendant tout un été, sans que l’on entende la moindre protestation. Nous posons l’appât sur la file, puis nous faisons reprendre le joint par lequel elle entrait.',
        photo: photoVille('palaiseau', 'rue-pie-voleuse.jpg', 'Rue pavée du vieux Palaiseau en fin de journée, maison à volets bleus dont deux paires sont fermées, lanterne et mur de clôture', 'La **rue de la Pie-Voleuse** et ses volets bleus : dans une maison ancienne, la pièce fermée se visite comme les autres.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_la_Pie_voleuse.jpg'),
      },
      {
        nom: 'Lozère, l’ancienne villégiature',
        texte: 'Avec le chemin de fer, des Parisiens ont bâti villas et petits castels sur les coteaux et dans la vallée. On y venait pour la belle saison. Aujourd’hui encore, une grande maison a ses pièces d’été, sa véranda, sa chambre d’amis. Une fuite de toiture ou une gouttière bouchée y passe inaperçue plus longtemps qu’au-dessus d’une pièce habitée toute l’année. Or un bois qui reste mouillé peut accueillir la fourmi charpentière. À la réouverture, nous conseillons de regarder sous les fenêtres et au pied des poteaux : un petit tas de sciure en dit long.',
        photo: photoVille('palaiseau', 'notre-dame-lozere.jpg', 'Façade en meulière et brique de l’église Notre-Dame de Lozère à Palaiseau, son clocher pointu, et des maisons en contrebas', '**Lozère** et son église de meulière : dans les maisons du coteau, une chambre peu ouverte cache parfois une boiserie humide.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_de_Loz%C3%A8re.jpg'),
      },
      {
        nom: 'Le campus du plateau et son lac',
        texte: 'Sur le plateau de Saclay, le campus borde un grand lac artificiel et vit au rythme de l’année universitaire. Quand les cours s’arrêtent, une chambre peut rester vide plusieurs semaines. Le paquet de biscuits oublié sur l’étagère, lui, ne part pas en stage. Avant de fermer, trois gestes comptent : emporter ou jeter ce qui est ouvert, vider la poubelle, signaler au gestionnaire toute file déjà vue. Si des fourmis minuscules circulent près d’un tuyau tiède, l’alerte concerne aussi les chambres voisines, pas la vôtre seulement.',
        photo: photoVille('palaiseau', 'plateau-lac.jpg', 'Le lac artificiel du plateau à Palaiseau, un îlot planté d’un saule et les longs bâtiments bas du campus sur l’autre rive', 'Le **lac du plateau** face au campus : une chambre quittée pour l’été se vide aussi de ses paquets entamés.', 'David Monniaux', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecole_Polytechnique_France_seen_from_lake_DSC03389.JPG'),
      },
      {
        nom: 'Le chemin des Bœufs, entre mur et haie',
        texte: 'Un trottoir, un mur de clôture, et de l’autre côté une végétation qui déborde sur la chaussée. L’image résume ce qui se passe dans un jardin sans jardinier : en un mois, une branche touche la gouttière et l’herbe gagne le pied du mur. Pour des fourmis, ce sont des accès de plus vers une fenêtre. Au retour, taillez d’abord ce qui frôle la façade. L’université de Californie conseille justement de tenir plantes et paillage à distance des murs. Nous traitons ensuite l’entrée, si une file la franchit encore.',
        photo: photoVille('palaiseau', 'chemin-boeufs.jpg', 'Le chemin des Bœufs à Palaiseau, mur de clôture clair à gauche, haie épaisse et arbres à droite, voitures garées au fond', 'Le **chemin des Bœufs** : quelques semaines sans taille, et une branche peut servir de passerelle vers la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Bœufs_-_Palaiseau_(FR91)_-_2025-04-19_-_1.jpg'),
      },
      {
        nom: 'La ferme des Granges et les bâtiments peu ouverts',
        texte: 'Murs de pierre, soupirail grillagé, volets gris : les bâtiments de ferme du plateau rappellent les 411 hectares d’espaces ruraux que la commune gardait en 2003. Dans une remise, un atelier ou un logement de fonction que l’on ouvre une fois par mois, l’enquête ne ressemble pas à celle d’une cuisine. Pas de miettes, mais des bois, des seuils, des descentes d’eau. Nous cherchons la sciure, la terre fine remontée entre deux pavés et les ailes tombées sous une vitre. Sans dégât ni entrée dans une pièce de vie, il arrive que nous conseillions de ne rien faire.',
        photo: photoVille('palaiseau', 'ferme-granges.jpg', 'Pignon de pierre de la ferme des Granges à Palaiseau, volets fermés, soupirail et descentes de gouttière', 'La **ferme des Granges**, volets clos : sur un bâtiment de pierre peu ouvert, nous regardons d’abord les descentes d’eau et les seuils.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ferme_des_Granges_%C3%A0_Palaiseau_le_24_ao%C3%BBt_2016_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui a occupé votre logement de Palaiseau pendant votre absence ? Quatre fourmis possibles',
    intro: 'Toutes ne réagissent pas de la même manière à une maison vide. L’une dépend du jardin, l’autre du chauffage de l’immeuble, la troisième d’un bois mouillé, la dernière des pavés. Reconnaître la locataire clandestine évite de lui servir le mauvais appât.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'C’est la candidate la plus simple à soupçonner après un retour de vacances, dès qu’il y a une pelouse, un massif ou une cour. L’ouvrière mesure **3 à 5 mm** et sa colonie réunit de **5 000 à 15 000 individus** selon la saison. Elle n’a pas besoin de vous pour vivre : son nid est dehors. Votre cuisine lui sert d’appoint, surtout s’il y reste du sucre, du miel ou un fruit très mûr. Une fois l’appât accepté et l’entrée fermée, la file cesse.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : son nid est dehors, le placard de votre maison palaisienne n’est qu’une étape.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Couper votre radiateur avant de partir ne la dérange guère si le reste du bâtiment est chauffé. Cette fourmi jaune pâle de **1,5 à 2,5 mm** vit toute l’année dans les immeubles chauffés, les hôpitaux ou les résidences. Son nid peut se trouver derrière une cloison qui ne vous appartient pas. Si vous la découvrez en rentrant, prévenez le gestionnaire avant de sortir une bombe : tuer quelques ouvrières ne dit rien de ce qui se passe à côté.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence chauffée de Palaiseau, un studio vide n’est qu’une pièce parmi d’autres.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Voilà celle que l’absence sert le mieux, car une fuite sans témoin mouille le bois jour après jour. Ouvrières de **7 à 15 mm**, reine d’environ **19 mm** : on ne la confond pas longtemps. Elle creuse ses galeries dans un bois humide ou abîmé, et de la sciure au pied d’une boiserie la trahit. Ses vols ont surtout lieu entre mai et juin, parfois jusqu’en août. Traiter sans réparer la fuite reviendrait à lui garder la chambre.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : après des mois de volets clos, de la sciure sous une fenêtre signale un bois mouillé.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite, brun foncé, elle s’installe sous les pelouses, les dalles et les pavés. Quand plus personne ne traverse la cour, ses petits monticules de terre restent en place et surprennent au retour. Ce n’est pas une alerte en soi. Balayez, puis surveillez le seuil. Un **traitement** ne se justifie que si elle passe la porte ou si une dalle se descelle.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : dans une cour palaisienne déserte, ses petits tas de terre se voient mieux, rien de plus.' },
      },
    ],
  },
  local: {
    titre: 'Ce que deviennent les fourmis à Palaiseau quand un logement se vide',
    paras: [
      'Un appartement fermé n’est pas un appartement isolé. Le chauffage du voisin tiédit la cloison, l’eau circule dans la colonne, la pelouse continue de pousser sous le balcon. Tout ce dont une colonie a besoin existe sans vous. Ce qui manque, c’est la main qui essuie, qui range et qui s’étonne. À Palaiseau, où **3 327 résidences principales n’ont qu’une pièce**, ce contrôle ne prend que deux minutes : évier, poubelle, fenêtre, bas de porte.',
      'Le terrain compte aussi. Wikipédia décrit de l’argile au fond de la vallée, du sable et de la meulière sur les hauteurs. Lozère possède un lac qui sert de bassin de retenue, l’Yvette marque la limite est et sud de la commune, des rigoles traversent le plateau. Un voisinage humide ne fabrique pas des fourmis. En revanche, un sous-sol jamais aéré ou une porte de cave gonflée méritent un tour avant et après chaque longue absence.',
      'Le climat local, océanique altéré selon Météo-France, se signale par un printemps peu arrosé et un hiver froid. Dehors, les colonies ralentissent. Dans un immeuble chauffé, la pharaon ne connaît pas cette pause. D’où un repère utile à qui rentre des sports d’hiver : de minuscules points jaunes près du lavabo, en plein février, orientent vers elle, et le traitement se discute alors à l’échelle du bâtiment.',
      'Reste le cas du jardin. Les fourmis y aèrent le sol et recyclent des débris, rappelle l’université du Kentucky, qui conseille de ne les traiter que si elles entrent ou abîment. Une pelouse palaisienne laissée à elle-même tout l’été n’a donc rien à se reprocher. Pour comprendre comment une colonie se fonde et combien de temps elle dure, lisez notre article [fourmis, tout savoir](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Palaiseau (91120) : quatre étapes, même si vous repartez demain',
    etapes: [
      { t: 'Avant de déballer, une photo', x: 'Laissez la valise dans l’entrée et prenez la file en photo telle quelle, puis une fourmi de près, avec une pièce de monnaie. Envoyez le tout sur WhatsApp ou appelez le **07 68 07 72 19**. Dites-nous combien de temps le logement est resté vide et qui possède les clés. Le devis est gratuit : dès **120 € TTC pour un appartement**, sur étude pour une maison, un jardin ou un local ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La lecture d’un lieu resté tranquille', x: 'Une maison fermée garde ses indices : personne n’a balayé la sciure ni essuyé l’appui de fenêtre. Le technicien Certibiocide en profite. Il identifie l’espèce, suit les ouvrières jusqu’à l’endroit où elles disparaissent et regarde ce qui se trouve de l’autre côté : cour, gaine, balcon, boiserie.' },
      { t: 'Le gel, choisi pour la fourmi trouvée', x: 'De petites gouttes d’appât professionnel sont déposées sur le trajet. Les ouvrières les rapportent au nid, et la reine finit par être atteinte. Quand la fourmilière est accessible, dehors ou dans un bois, un **traitement** ciblé s’y ajoute. La baisse est en général visible sous 48 h ; pour une colonie entière, il faut parfois plusieurs semaines.' },
      { t: 'La fermeture et la suite à distance', x: 'Seuil, fenêtre, passage de tuyau ou de câble : l’accès est calfeutré quand il ne sert plus. Un second passage a lieu si besoin. Si vous repartez, désignez la personne qui pourra nous ouvrir et nous envoyer une image de la zone traitée. La garantie est d’un an sur les zones traitées, avec une attestation à transmettre au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Palaiseau (91120) : cinq situations types au moment de rouvrir la porte',
    cas: [
      { t: 'Situation type 1 : le studio retrouvé en septembre', x: 'Une chambre du plateau, fermée depuis la fin des cours. Une file noire part de la fenêtre et finit dans un paquet de céréales. On jette le paquet, on garde la file en photo, on pose l’appât près du point d’entrée. Le gestionnaire est prévenu pour que la chambre d’à côté soit vérifiée.' },
      { t: 'Situation type 2 : le pied-à-terre des jours de travail', x: 'L’appartement est occupé trois nuits par semaine. Les fourmis, elles, sont là tous les jours, surtout sous l’évier. L’occupant croit à des vagues ; il s’agit d’une seule colonie, vue par épisodes. Le traitement porte sur la piste, et nous lui demandons une photo à chaque passage, à la même heure.' },
      { t: 'Situation type 3 : la villa rouverte au printemps', x: 'De la sciure s’étale sous l’appui de fenêtre d’une chambre d’amis. Au-dessus, la gouttière débordait depuis l’automne. Le nid de charpentières est traité dans la boiserie, puis la pièce de bois est à remplacer et l’eau à détourner. L’ordre a son importance : sans réparation, le bois reste attirant.' },
      { t: 'Situation type 4 : l’appartement vide entre deux locataires', x: 'Plus un meuble, plus une miette, mais de minuscules fourmis jaunes circulent autour d’un tuyau. Le logement nu facilite la recherche ; la source peut toutefois se trouver ailleurs dans le bâtiment. L’**exterminateur** pose l’appât et conseille au bailleur d’interroger les voisins de palier avant la remise des clés.' },
      { t: 'Situation type 5 : le commerce fermé pour congés', x: 'Au retour, une colonne traverse la réserve. Les cartons ouverts sont écartés, le gel est placé loin des denrées, et l’entrée est repérée sous le seuil de la cour. L’attestation rejoint le dossier d’hygiène de l’établissement, au titre du règlement (CE) 852/2004.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis trouvées au retour à Palaiseau : bailleur, locataire, gestionnaire, qui règle ?',
    paras: [
      'Être absent ne vous rend pas responsable d’une fissure. La loi du 6 juillet 1989 demande au bailleur de remettre un logement décent, sans infestation d’espèces nuisibles et parasites. Si les fourmis viennent du bâtiment (menuiserie pourrie, gaine ouverte, colonie déjà là à votre arrivée), signalez-le au propriétaire par écrit, daté, photos jointes. Une image prise le jour du retour vaut mieux qu’un souvenir raconté trois semaines après.',
      'À l’inverse, des aliments laissés ouverts tout l’été relèvent de l’entretien courant, et la discussion sera plus difficile pour l’occupant. À Palaiseau, **53,9 % des ménages sont locataires** : la question se pose dans plus d’un foyer sur deux. En cas de désaccord, une agence d’information sur le logement (ADIL) ou un conciliateur de justice peut vous éclairer avant que le ton monte.',
      'Dans un immeuble, le syndic ou le bailleur décide pour les parties communes, et la désinsectisation de ces parties figure parmi les charges que l’on peut répercuter sur les locataires. Si vous êtes propriétaire d’un pied-à-terre, demandez à être prévenu des campagnes de traitement : une porte fermée fait un trou dans le dispositif. Notre article sur [la répartition des frais entre locataire et copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque cas.',
    ],
  },
  faq: [
    { q: 'Je rentre de vacances à Palaiseau et je trouve une file de fourmis : par quoi commencer ?', a: 'Par une photo, avant tout nettoyage. Prenez la fourmi de près et la file en entier, repérez où elle disparaît, puis fermez les aliments dans des boîtes. Vous pouvez ensuite nous envoyer les images. Laver le trajet tout de suite soulage, mais efface le meilleur indice.' },
    { q: 'Faut-il traiter avant mon départ ou à mon retour ?', a: 'Avant, si vous voyez déjà des fourmis. L’appât a besoin de plusieurs jours, et un logement calme, sans aliment accessible, lui convient bien. Appelez assez tôt pour que le technicien puisse suivre la piste avec vous. Si rien n’est visible, un bon rangement suffit.' },
    { q: 'Un logement vide attire-t-il davantage les fourmis ?', a: 'Pas en lui-même. Une pièce sans nourriture offre peu d’intérêt à une ouvrière. Ce qui change, c’est la durée : une petite entrée ou un paquet percé restent disponibles des semaines, et personne ne coupe la file à ses débuts.' },
    { q: 'Ma chambre d’étudiant sur le plateau reste fermée tout l’été : qui doit la surveiller ?', a: 'Demandez-le au gestionnaire de la résidence avant de partir, car les règles d’accès dépendent de votre contrat. Laissez-lui un message écrit si vous avez déjà vu des fourmis, avec la pièce et la date. De votre côté, videz les étagères, le réfrigérateur et la poubelle.' },
    { q: 'J’habite un studio : combien coûte un traitement contre les fourmis à Palaiseau ?', a: 'Le traitement d’un appartement commence à **120 € TTC**, studio compris. Le devis est gratuit et se prépare sur photo. Pour une maison, un jardin ou un local professionnel, le prix dépend des accès et de l’espèce, d’où une étude au cas par cas.' },
    { q: 'J’ai un pied-à-terre à Palaiseau : comment suivre l’effet de l’appât sans y habiter ?', a: 'Confiez une mission simple à un voisin ou à un proche : une photo du même endroit, à la même heure, deux ou trois fois pendant les dix premiers jours. Si le nombre d’ouvrières ne baisse pas, envoyez-nous la série et nous déciderons d’un second passage si besoin.' },
    { q: 'La villa de Lozère que nous ouvrons à Pâques a de la sciure sous une fenêtre : est-ce grave ?', a: 'C’est un signal à prendre au sérieux, pas une catastrophe annoncée. La fourmi charpentière creuse un bois déjà humide ou abîmé. Ne balayez pas tout : photographiez le tas, cherchez une fuite au-dessus, et faites contrôler la boiserie avant de repeindre.' },
    { q: 'Baisser le chauffage pendant mon absence élimine-t-il les fourmis pharaon ?', a: 'Non, il ne faut pas compter dessus. La pharaon vit dans les bâtiments chauffés, et votre immeuble le reste même si votre radiateur est coupé. Elle peut se tenir derrière une cloison tiède ou près d’une colonne d’eau commune.' },
    { q: 'Mon voisin arrose mes plantes : peut-il amener des fourmis sans le vouloir ?', a: 'Il n’y est pour rien, mais un pot posé contre une porte-fenêtre peut abriter une colonie. Avant de partir, soulevez les pots, regardez la soucoupe et écartez-les du seuil. Demandez-lui de vous prévenir s’il voit des ouvrières passer du terreau au carrelage.' },
    { q: 'Le lac de Lozère ou l’Yvette attirent-ils des fourmis dans les maisons proches ?', a: 'Un plan d’eau ne les envoie pas chez vous. Ce qui peut poser problème, c’est l’humidité de la maison elle-même : bas de porte détrempé, cave sans air, bois au contact de la terre. Ces points se contrôlent à Lozère comme ailleurs.' },
    { q: 'Des fourmis du plateau agricole peuvent-elles gagner un immeuble neuf ?', a: 'Une construction récente reste posée sur un sol vivant, avec des pelouses et des dalles autour. Des fourmis de jardin peuvent donc entrer par un seuil ou un passage de câble. L’âge du bâtiment ne tranche rien : seule la piste montre d’où elles viennent.' },
    { q: 'J’ai trouvé des fourmis ailées mortes au bord d’une fenêtre fermée depuis des semaines : que comprendre ?', a: 'Des ailés sont sortis à l’intérieur, ou sont entrés avant la fermeture. Gardez-en deux ou trois dans une boîte et prenez-les en photo. S’il y a aussi des ouvrières ou de la sciure dans la pièce, un nid proche devient plausible. Notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) aide à les distinguer.' },
    { q: 'Puis-je déclencher une bombe insecticide le jour du départ, puisque personne ne respirera le produit ?', a: 'Nous vous le déconseillons. L’université du Kentucky explique que ces diffuseurs automatiques n’atteignent pas les insectes cachés. Vous retrouveriez des surfaces à nettoyer et une colonie toujours en place. Un appât posé sur la piste travaille mieux pendant votre absence.' },
    { q: 'La personne qui garde mon chat doit-elle prendre des précautions avec le gel ?', a: 'Oui, transmettez-lui les consignes laissées par le technicien. Les gouttes sont placées dans des fentes ou des recoins que l’animal n’atteint pas. La gamelle se sert à heure fixe, puis se range : des croquettes en libre service feraient concurrence à l’appât.' },
    { q: 'Je loue mon appartement pour de courts séjours : comment réagir entre deux voyageurs ?', a: 'Regardez l’évier, la poubelle et les fenêtres à chaque ménage, et photographiez la moindre file. Si un **traitement** est lancé, prévenez les arrivants de ne pas essuyer les points de gel. Mieux vaut décaler une arrivée que laisser quelqu’un vider un aérosol dessus.' },
    { q: 'Dois-je être présent le jour de l’intervention à Palaiseau ?', a: 'Quelqu’un doit pouvoir nous ouvrir et montrer où la file a été vue : vous, un proche ou le gestionnaire. Si vous êtes loin, envoyez-nous vos photos avant le rendez-vous et restez joignable par téléphone pour valider ce qui a été trouvé.' },
    { q: 'Les fourmis sont parties seules pendant mon séjour : le problème est-il réglé ?', a: 'Rien ne le garantit. Une file s’interrompt quand la nourriture disparaît ou que le temps change, alors que le nid existe toujours. Repérez l’ancienne entrée, faites un joint propre et surveillez l’endroit au printemps suivant.' },
    { q: 'La garantie d’un an fonctionne-t-elle si je suis en déplacement ?', a: 'Oui, elle porte sur les zones traitées, que vous y dormiez ou non. Il faut seulement nous signaler la reprise dès qu’elle est vue et permettre l’accès au logement. Une photo datée, prise par la personne qui passe chez vous, nous suffit pour réagir.' },
    { q: 'Intervenez-vous aussi dans les communes voisines de Palaiseau ?', a: 'Oui. La page [fourmis à Massy](/fourmis/massy) est consacrée à la ville avec laquelle Palaiseau partage sa gare principale. Igny, Champlan, Villebon-sur-Yvette, Orsay, Saclay et Vauhallan touchent aussi la commune : appelez-nous pour ces adresses. Notre méthode complète est décrite sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Je rentre tard le dimanche : peut-on vous joindre à ce moment-là ?', a: 'Oui, nous répondons sept jours sur sept, en soirée aussi, au **07 68 07 72 19** ou sur WhatsApp. Une chambre d’enfant traversée par une file ou des ailés qui sortent d’une cloison justifient un appel sans attendre le lundi.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_PAL,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des fourmis à Palaiseau (91120) : sept repères entre départ et retour',
      points: [
        '**Au retour, on photographie d’abord**, on nettoie après.',
        '**L’absence ne crée pas la colonie** : elle lui laisse du temps et retire le témoin.',
        '**Un traitement avant un voyage** peut agir au calme, si rien d’autre n’est à manger.',
        '**Sciure sous une fenêtre** : pensez charpentière, donc fuite et bois mouillé.',
        '**Points jaunes près d’un tuyau** : pensez pharaon, donc immeuble entier et gestionnaire.',
        '**Tarif** : dès 120 € TTC en appartement ; maison, jardin et professionnels sur devis gratuit.',
        '**Garantie d’un an** sur les zones traitées, techniciens Certibiocide, 7j/7.',
      ],
    },
    barometre: 'Les nombres de logements cités ici viennent du recensement de 2023 et ne mesurent aucune infestation. Les tailles, les durées de vie et les délais d’appât renvoient à des articles et à des fiches universitaires, listés plus bas. Pour mettre un nom sur votre insecte, comparez-le aux espèces présentées sur la page [fourmis](/fourmis).',
    interventionNote: 'Vous êtes encore loin de chez vous et la personne qui passe a un doute ? Transmettez-lui le lien vers notre [aide à l’identification des nuisibles](/identifier-nuisible), puis envoyez-nous sa photo.',
    methodes: {
      titre: 'Traitement anti-fourmis à Palaiseau : cinq moyens et ce qu’ils valent en votre absence',
      intro: 'Une méthode peut être bonne quand on habite sur place et médiocre quand on ferme la porte. Nous choisissons aussi selon votre agenda.',
      items: [
        { t: 'Le gel appât', x: 'C’est le plus à l’aise dans un logement calme : il n’a besoin ni de vous ni de lumière, seulement d’ouvrières qui passent. L’élimination de la colonie tient à ce transport discret, goutte après goutte, jusqu’à la reine.' },
        { t: 'Le traitement direct du nid', x: 'Il se décide pendant la visite, quand la fourmilière est visible sous un pot, dans un massif ou dans une boiserie. Votre présence, ou celle d’un proche, aide à ouvrir le bon placard et à déplacer un meuble.' },
        { t: 'Le joint et le mastic', x: 'Travail durable, qui protège une maison fermée mieux qu’un produit. Il passe après l’appât : si l’on ferme trop vite, les ouvrières cherchent une autre sortie pendant que vous êtes loin.' },
        { t: 'L’aérosol du placard', x: 'Il tue ce qu’il touche et n’atteint pas le nid, constate l’université de Californie. Pulvérisé la veille d’un départ, il donne l’impression d’un problème réglé et peut gêner la pose de l’appât sur la piste.' },
        { t: 'Le relais humain', x: 'Une clé confiée et deux photos par semaine : aucun produit ne remplace ce regard. Il révèle une file nouvelle, une fuite, un sac de farine percé, bien avant votre retour.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à Palaiseau qui s’organise avec les absents',
      items: [
        { t: 'Un devis sans déplacement', x: 'Vos photos ou celles de votre voisin nous permettent d’estimer le travail avant de fixer une date.' },
        { t: 'Des horaires larges', x: 'Un traitement le soir, le samedi ou le dimanche : utile quand on ne passe chez soi que quelques heures.' },
        { t: 'Une espèce, un appât', x: 'Nous vérifions la fourmi avant de choisir le gel, car deux colonies n’ont pas forcément les mêmes goûts.' },
        { t: 'Des explications écrites', x: 'Une attestation précise l’intervention : pratique pour un propriétaire éloigné ou un gestionnaire de résidence.' },
        { t: 'Des produits en bonnes mains', x: 'Le Certibiocide de nos techniciens encadre l’usage des biocides professionnels, dosés et posés hors d’atteinte.' },
        { t: 'Une arrivée sans enseigne', x: 'Un véhicule banalisé peut être demandé, dans une petite rue du centre comme au pied d’une résidence.' },
      ],
    },
    attente: {
      titre: 'Avant de partir ou en attendant notre visite à Palaiseau : la liste à coller sur la porte',
      faire: [
        'Fermer **céréales, sucre et gâteaux** dans des boîtes rigides.',
        'Vider la **poubelle** et rincer les bouteilles à trier.',
        'Essuyer l’**évier** et réparer le robinet qui goutte.',
        'Écarter les **pots de fleurs** des portes-fenêtres.',
        'Donner notre **numéro** à la personne qui a les clés.',
      ],
      eviter: [
        'Lancer un **fumigène** en claquant la porte.',
        'Laisser une **gamelle pleine** pour toute la semaine.',
        'Boucher l’**entrée** la veille du traitement.',
        'Balayer la **sciure** sans l’avoir photographiée.',
        'Attendre le **prochain séjour** pour prévenir le gestionnaire.',
      ],
      note: 'Si la file a trouvé le plan de travail, les conseils de l’article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) aident à tenir jusqu’au rendez-vous.',
    },
    tarifsIntro: 'Un studio du plateau, un trois-pièces des Garennes et une villa de Lozère ne demandent pas le même temps de recherche. Le devis dépend de l’espèce, des pièces parcourues, de l’accès au nid et de la présence d’un jardin ou d’un balcon. Votre absence ne change pas ces critères, mais dites-nous qui pourra ouvrir.',
    garantie: {
      titre: 'Un an de garantie à Palaiseau, que vous soyez là ou en voyage',
      paras: [
        'Pendant douze mois, si des fourmis reviennent dans une zone que nous avons traitée, vous nous prévenez et nous reprenons le traitement : espèce, entrée, état du joint, nouvel appât si nécessaire. Le plus utile est une alerte rapide. Trois ouvrières vues un mardi par votre voisin valent mieux qu’une colonne découverte à la rentrée.',
        'La garantie s’applique aux zones traitées, pas à l’ensemble de la maison. Une remise jamais ouverte le jour de la visite n’en fait pas partie. C’est pourquoi nous vous demandons de signaler dès le départ les pièces closes, la cave et l’abri, même si vous n’y mettez les pieds que deux fois par an.',
      ],
    },
    pros: {
      titre: 'Résidences, hôtels, bureaux et commerces de Palaiseau : l’anti-fourmis des lieux qui se vident',
      intro: 'Un établissement a lui aussi ses périodes creuses. Elles sont précieuses : on accède à tout, sans gêner personne.',
      items: [
        { t: 'Résidences étudiantes et de tourisme', x: 'L’Insee recense dans la ville trois résidences de tourisme ou hébergements assimilés, soit **824 places de lit**. Entre deux occupants, une chambre vide se contrôle vite : fenêtre, évier, gaine. Notez les numéros signalés, le voisinage immédiat est vérifié en même temps.' },
        { t: 'Hôtels', x: 'La commune en compte deux, pour 169 chambres. Une chambre bloquée quelques jours laisse l’appât travailler ; il suffit d’indiquer au personnel d’étage où ne pas passer l’éponge.' },
        { t: 'Bureaux du plateau', x: 'Un pont de mai, un coin café, un distributeur : le lundi suivant, la file est là. L’inspection part de la tisanerie et des jardinières, en dehors des heures de présence.' },
        { t: 'Restaurants et boutiques', x: 'La semaine de fermeture annuelle se prête bien au traitement de la réserve. Le gel reste à l’écart des denrées et l’attestation documente la maîtrise des nuisibles.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Palaiseau : cinq réflexes pour un logement qui se débrouille seul',
      items: [
        { t: 'Le placard fermé pour de bon', x: 'Un sachet plié n’arrête rien. Boîte à clip, bocal vissé, ou poubelle : tout aliment entamé choisit l’une des trois.' },
        { t: 'L’eau coupée', x: 'Fermer l’arrivée avant une longue absence évite qu’une petite fuite ne détrempe un meuble ou une plinthe pendant des semaines.' },
        { t: 'La façade dégagée', x: 'Un coup de taille juste avant les congés, avec une marge pour la repousse, garde les branches loin des fenêtres.' },
        { t: 'Le tour des ouvertures', x: 'Bas de porte, fenêtres, passages de tuyaux et de câbles : un mastic souple, posé une bonne fois, veille à votre place. L’université du Kentucky recommande ces mêmes points.' },
        { t: 'La visite du retour', x: 'Lumière allumée, valise posée, cinq minutes de tour : évier, appuis, seuils, bois. On voit tout de suite ce que l’on ne verra plus dans trois jours.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Palaiseau (91120) : la mauvaise surprise de l’arrivée',
      paras: [
        'Il est vingt-deux heures, les enfants dorment debout et une colonne grimpe au pied du lit. Installez-les dans une autre pièce, laissez la file en place et envoyez-nous une image. Une nuée d’ailés dans le salon, un local alimentaire à rouvrir le lendemain ou de la sciure tombée d’une poutre sont aussi des **urgences** que nous prenons au sérieux.',
        'Composez le **07 68 07 72 19**, tous les jours, soirée et week-end inclus, ou passez par WhatsApp si vous êtes encore dans le RER. Une **urgence** bien décrite (pièce, taille de la fourmi, durée de l’absence) permet à l’**exterminateur** de partir avec le bon matériel.',
      ],
    },
    mairieNote: 'Une fourmilière au bord d’un trottoir, d’une rigole ou dans un parc de Palaiseau relève de l’espace public : la mairie peut vous orienter. Dans un logement, même inoccupé, il faut s’adresser au propriétaire, au bailleur, au syndic ou au gestionnaire de la résidence.',
  },
}

export default fiche
