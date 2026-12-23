import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Houilles, refonte du 23/12/2026. Angle : les « coutures » du bâti (village, meulière, extensions, terrains divisés).
// Faits : infos.py (Insee 78311), Insee RP 2023 (logements, périodes, statut, ancienneté), dossier derat-blocs/dossiers/houilles.txt
// (Wikipédia : bâti ancien, matériaux, deux tiers pavillonnaires, division de terrains, sept quartiers, nappe, argiles, limitrophes).
// Écartés : fréquentation de la gare et RER E (dates incertaines), usine et base militaire (société nommée), pourcentages d’argiles
// (source d’assureur), 8 catastrophes naturelles, statut des immeubles du parc, emplacement des rues photographiées.
const GEO = geo('78311', 'Houilles')
const WIKI_VILLE = wiki('Houilles', 'bâti ancien et matériaux, tissu pavillonnaire, division de terrains, quartiers, nappe, argiles, communes limitrophes')
const INSEE_HOU = { label: 'Insee, dossier complet, Houilles (78311) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78311' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une cuisine ajoutée côté jardin, des combles aménagés, un terrain coupé en deux : à Houilles, les maisons grandissent par morceaux. Entre l’ancien mur et le nouveau, il reste parfois un joint creux, et une souris n’en demande pas davantage. Nous cherchons ces raccords, nous capturons l’animal sur son chemin, puis nous refermons.',
  societe: {
    titre: 'Société de dératisation à Houilles (78800) : la souris passe par les coutures de la maison',
    paras: [
      'Houilles rassemble **33 983 habitants** sur **4,48 km²** (Insee). Les constructions pavillonnaires avec jardin couvrent **les deux tiers** de la commune, et Wikipédia décrit un bâti qui se renouvelle sans cesse : démolitions suivies de reconstructions, agrandissements, terrains fractionnés. Pour un propriétaire ovillois, c’est une pièce de plus. Pour une souris, c’est une ligne de jonction entre deux époques, avec des tuyaux qui la traversent.',
      'Cette ligne se surveille mal. L’enduit la recouvre dehors, un meuble de cuisine la cache dedans. Or une ouverture d’environ **6 mm** laisse passer une souris domestique (université de Californie). Quand notre **société de dératisation** vient chez vous, la première question porte donc sur l’histoire de la maison : qu’a-t-on ajouté, percé, doublé ou déplacé ? La réponse guide la lampe du technicien, et tout le traitement avec elle.',
      'Le dératiseur est titulaire du **Certibiocide**. Il part de Saint-Maurice, dans le Val-de-Marne, et travaille aussi le soir et le week-end. Si l’animal aperçu est plus gros et sort d’un trou dans la terre, lisez plutôt [dératisation à Houilles](/deratisation/houilles). Les petites bêtes brunes qui filent sous l’évier ont leur page, [cafards à Houilles](/cafards/houilles), tout comme les files d’insectes au bord d’une baie vitrée, [fourmis à Houilles](/fourmis/houilles).',
    ],
  },
  chiffres: [
    { valeur: '6 615 maisons', texte: 'à Houilles, soit 42,1 % des logements (Insee, 2023). Ce chiffre compte des habitations, pas des souris : il explique pourquoi nous préparons ici davantage de matériel de rebouchage que pour un immeuble.', source: INSEE_HOU },
    { valeur: '47,9 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus (Insee, 2023). Un avantage pour l’enquête : l’occupant sait quand la véranda a été montée et par où passe l’ancienne évacuation.', source: INSEE_HOU },
    { valeur: '9 mètres', texte: 'de son nid, au plus, en règle générale : le rayon d’action d’une souris tient dans une maison et son extension (université de Californie).', source: UC_IPM_SOURIS },
    { valeur: '50 à 75', texte: 'crottes déposées par un seul animal en une journée (université du Nebraska). Quelques grains frais chaque matin suffisent à retrouver son trajet.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Houilles : cinq façons de construire, cinq raccords à inspecter',
    intro: 'La ville se divise en sept quartiers : Belles-Vues, Blanches, Centre-ville, Main de fer, Pierrats, Réveil-Matin et Tonkin (Wikipédia). Une souris, elle, ne lit pas les panneaux ; elle lit les murs. Voici donc Houilles selon la façon dont on y a bâti, et l’endroit que nous éclairons dans chaque cas.',
    zones: [
      {
        nom: 'Le village d’origine : le torchis, la pierre et la cour',
        texte: 'Autour de la mairie, du marché couvert et de l’église, Wikipédia décrit des **rues étroites**, des maisons de ville alignées, avec un étage, des combles et une **cour intérieure**. Les plus modestes sont en **torchis** sur structure de bois, les plus cossues en pierre. Les rues **de Metz** et **de Strasbourg** suivent l’ancien chemin de ronde. Dans une maison de ce type, le raccord à vérifier est celui du bois et du remplissage : une poutre qui a séché peut laisser un vide sur toute sa longueur. Nous suivons aussi le bas de la porte donnant sur la cour.',
        photo: photoVille('houilles', 'eglise-hoche-cp.jpg', 'Carte postale ancienne de la rue Hoche à Houilles avec ses maisons alignées et le clocher de Saint-Nicolas au bout', 'La **rue Hoche** sur une carte postale ancienne : dans une rangée de maisons accolées, nous vérifions si les combles sont vraiment séparés de ceux du voisin.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Houilles.Eglise.Rue_Hoche.jpg'),
      },
      {
        nom: 'La rue Gambetta : la maison d’hier, les logements d’aujourd’hui',
        texte: 'Le centre se prolonge par la **rue Gambetta** et l’**avenue Charles-de-Gaulle** jusqu’à la gare, avec une bonne part des commerces de la ville. Lorsqu’une grande maison est partagée en appartements, chaque cuisine et chaque salle d’eau créée réclame ses percements. Nous suivons alors les colonnes d’eau d’un niveau à l’autre et nous retirons les plinthes des meubles bas. Si un commerce occupe le rez-de-chaussée, un traitement organisé avec son exploitant fait gagner du temps à tout le monde.',
        photo: photoVille('houilles', 'maison-gambetta.jpg', 'Le bâtiment du 18 rue Gambetta à Houilles, façade claire à décor de céramique verte et balcon ouvragé', 'Une façade à **céramique verte** de la rue Gambetta : derrière un beau décor ancien, ce sont les percements récents que nous cherchons, pas les défauts d’autrefois.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_18_Rue_Gambetta_-_Houilles_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Au nord du parc Charles-de-Gaulle : la gaine et le local technique',
        texte: 'Des collectifs sont disséminés dans la commune ; les plus visibles se dressent **au nord du parc Charles-de-Gaulle** (Wikipédia). Ici, plus de véranda : le raccord est vertical. Un tuyau traverse la dalle, le trou est un peu plus large que lui, et le même défaut peut se répéter à chaque étage. Dans un immeuble de ce genre, nous demandons au gardien ou au syndic l’accès aux gaines et au sous-sol, car le traitement d’un seul appartement laisserait la colonne ouverte.',
        photo: photoVille('houilles', 'genets-pharaon.jpg', 'Les immeubles des Genêts et du Pharaon à Houilles lors de leur construction', 'Les immeubles des **Genêts et du Pharaon** en construction : la photo rappelle qu’une dalle est percée dès le premier jour pour laisser passer les réseaux.', 'PharaonHouilles', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Des_G%C3%AAnets-Pharaon.jpg'),
      },
      {
        nom: 'Les pavillons de meulière et de brique : la véranda et le garage',
        texte: 'La **meulière** signe les maisons du début du XXe siècle, puis viennent la **brique** et le **béton** après la guerre (Wikipédia). Une pierre pleine de creux, aux joints épais, vieillit autrement qu’un parpaing. Quand on accole un garage ou une cuisine à un mur pareil, les deux ouvrages bougent chacun à leur rythme. Nous passons la main sur toute la hauteur de cette jonction, au jardin d’abord, puis derrière les placards, et nous contrôlons les grilles du vide sanitaire s’il y en a un.',
        photo: photoVille('houilles', 'rue-grilles.jpg', 'Maison jaune à encadrements de brique derrière un portail en fer forgé, dans une rue de pavillons, à Houilles', 'Un pavillon à **encadrements de brique** : autour des baies et au ras du soubassement, une pointe de crayon révèle vite les joints à reprendre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Docteur_Zamenhof_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La parcelle divisée : quand le neuf s’installe contre l’ancien',
        texte: 'Un jardin vendu pour bâtir, un pavillon remplacé par une petite résidence : Houilles se densifie ainsi depuis des décennies. Pendant les travaux, une souris installée dans une remise ou sous un tas de planches perd son abri et peut tenter la maison d’à côté. Si un chantier s’ouvre près de chez vous, faites contrôler avant lui les seuils, les aérations et les arrivées de réseaux. Côté résidence neuve, nous regardons les passages de câbles du parking et le local à vélos.',
        photo: photoVille('houilles', 'rue-arbres.jpg', 'Rue en courbe près d’une maison ancienne en pierre et de résidences récentes à balcons, à Houilles', 'Maison ancienne en pierre et **résidences à balcons** dans une même rue : à chaque génération de bâtiment sa cachette, et son mode de rebouchage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Jules_Vall%C3%A8s_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une souris dans une maison de Houilles : quatre indices, quatre endroits',
    intro: 'La souris domestique est discrète, mais elle signe son passage. Elle sort jusqu’à **40 fois par jour**, avec deux pics, après la tombée de la nuit et avant l’aube (université du Nebraska). Voici où regarder si vous ne l’avez pas croisée.',
    items: [
      {
        nom: 'L’animal : un corps de la taille d’un pouce',
        texte: 'Son poids va de **11 à 30 g** (Wikipédia). Avec la queue, elle mesure **13 à 18 cm**, dont **7,5 à 10 cm** pour la queue seule (université de Californie). Grandes oreilles, museau fin, pelage gris brun. Un animal nettement plus lourd, à la queue épaisse, fait penser au rat : comparez avec [rat ou souris, les différences](/blog/rat-ou-souris-comment-reconnaitre). Ne comptez pas sur la hauteur pour protéger les provisions, elle bondit à environ **25 cm**.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** à découvert : dans une extension carrelée, elle traverse rarement la pièce et préfère suivre le bas du mur.' },
      },
      {
        nom: 'Les crottes : des grains fins le long des plinthes',
        texte: 'De **3 à 6 mm** de long, sombres, elles se concentrent là où l’animal mange et là où il longe un mur. Regardez derrière le réfrigérateur, sur le dessus du chauffe-eau et dans le coffre des volets. La souris fait partie des réservoirs de la **leptospirose** (Santé publique France) ; l’université de Californie cite aussi la **salmonellose**. On ramasse donc toujours humide. Un doute sur la taille ? Voyez [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : posez une pièce à côté des vôtres avant de prendre la photo, l’échelle évite toute confusion.' },
      },
      {
        nom: 'Le placard adossé à l’ancien mur extérieur',
        texte: 'Dans une cuisine agrandie, un placard se retrouve parfois contre ce qui était la façade. Videz-le. Miettes d’emballage, **odeur musquée**, grains noirs dans l’angle du fond : la souris arrive par la jonction. Son nid, une boule de **papier, de tissu ou d’isolant** déchiqueté, peut se trouver de l’autre côté du panneau. Avant d’y mettre la main, lisez [que faire quand la souris est dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** marqué par une souris : l’angle le plus souillé désigne en général le côté par lequel elle entre.' },
      },
      {
        nom: 'La fente entre deux matériaux',
        texte: 'Pierre contre parpaing, bois contre enduit, dalle neuve contre vieux carrelage : ces rencontres s’ouvrent avec le temps. Dès **6 mm**, il faut fermer, avec du **mortier**, un **treillis de cuivre**, de la **fibre d’inox** ou un **grillage** à mailles fines (université du Nebraska). La paille de fer dépanne un moment, puis elle rouille. Pour faire le tour de chez vous avec méthode : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris calée dans une fente** entre une pierre et un mur : une extension mal liée à la maison d’origine peut offrir le même abri.' },
      },
    ],
  },
  local: {
    titre: 'Ce que le sol, l’eau et les travaux changent face aux souris à Houilles',
    paras: [
      'Aucun cours d’eau ne traverse la commune, posée au milieu d’une boucle de la Seine. L’eau vient d’ailleurs : Wikipédia signale un risque de **remontée de nappe**, notamment au **Tonkin** et aux **Pierrats**, avec des caves et des chaussées inondées. Une souris n’a pas besoin de boire, sa nourriture lui suffit (université de Californie). Mais une cave qui a pris l’eau garde des joints lessivés et des cartons ramollis. Une fois les lieux secs, il faut inspecter les murs avant de tout remettre en place.',
      'Le sol compte aussi. Il est argilo-calcaire au sud, sablonneux au nord, et Géorisques classe la commune en risque **modéré** pour le retrait et le gonflement des argiles (d’après Wikipédia). Un terrain qui se rétracte peut fissurer une façade. Toute fissure ne laisse pas entrer une souris, mais celles qui rejoignent un doublage ou un vide de construction méritent un coup d’œil. Une fissure qui s’élargit relève d’abord d’un professionnel du bâtiment ; nous nous chargeons des ouvertures, pas de la structure.',
      'Ce paysage de pavillons ne doit pas faire oublier les appartements : **8 971** en 2023, contre 7 311 en 2012 (Insee). La ville ajoute donc surtout du collectif, tandis que le nombre de maisons bouge peu. Deux clientèles se côtoient, avec des besoins opposés : le propriétaire qui veut que l’on ferme les trous de sa maison, et le locataire d’un trois-pièces qui a besoin que l’immeuble entier soit regardé.',
      'Dernier point, le temps. Le climat local se caractérise par un hiver froid, d’après Météo-France cité par Wikipédia. Dehors, une souris vit moins d’un an ; à l’abri, elle peut atteindre **deux à trois ans** (Wikipédia). Une maison chauffée est pour elle un tout autre avenir. L’automne reste le bon moment pour vérifier les raccords, avant que les fenêtres se ferment et que l’on cesse de descendre au jardin.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Houilles (78800) : du plan de la maison au dernier trou fermé',
    etapes: [
      { t: 'Le récit et les photos', x: 'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp. Joignez une image des crottes et une autre de la façade côté jardin. Dites-nous quels travaux ont été faits. Le devis est gratuit : **dès 120 € TTC** pour un appartement, chiffrage adapté pour une maison ou un commerce ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'La lecture des murs', x: 'Le technicien repère les différentes périodes du bâtiment, puis inspecte les points où elles se touchent. Il ouvre les trappes, soulève les plinthes amovibles, éclaire l’arrière des meubles. Les traces les plus fraîches l’aident à situer le nid, qui se trouve en général à quelques mètres.' },
      { t: 'La capture', x: 'Pièges mécaniques ou connectés installés **par paires**, espacés de **3 mètres** au maximum, plaques engluées à plat contre le mur aux passages étroits, ou postes d’appâtage fermés à clé quand la situation le demande. L’appât agit en plusieurs jours. Une solution [sans raticide](/services/deratisation-ecologique) est possible.' },
      { t: 'La fermeture des raccords', x: 'Une fois l’activité retombée, nous bouchons les passages trouvés avec un matériau qui résiste aux dents. Un contrôle a lieu et un second passage s’ajoute si besoin, selon ce que prévoit le devis. Vous recevez une attestation, et la **garantie d’un an** s’applique.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Houilles (78800) : cinq situations types, pièce par pièce',
    cas: [
      { t: 'La cuisine ouverte sur le jardin', x: 'Situation type : l’extension a dix ans, l’îlot central aussi, et des grains noirs apparaissent sous l’évier. Le traitement commence par les plinthes : nous les démontons, suivons l’évacuation jusqu’à l’ancien mur, piégeons de part et d’autre, puis scellons le tour du tuyau et le joint de dilatation accessible.' },
      { t: 'La chambre sous les combles aménagés', x: 'Des grattements au-dessus du lit, rien au sol. L’isolant posé sous la toiture sert de matière à nid. Nous cherchons la trappe la plus proche, posons les pièges sur le cheminement et regardons d’où l’animal monte : une cloison, une descente de gouttière, un conduit abandonné.' },
      { t: 'La maison mitoyenne du vieux centre', x: 'Un mur partagé, deux occupants, une souris qui ignore la limite. Nous conseillons d’en parler au voisin avant la visite. Si chacun ouvre ses combles et sa cave, le traitement porte sur l’ensemble du parcours et évite de repousser l’animal d’une maison vers l’autre.' },
      { t: 'L’appartement en résidence', x: 'Un seul logement se plaint, mais la gaine technique dessert toute la colonne. Nous traitons les pièces touchées, fermons les percements derrière les meubles et remettons une attestation que l’occupant peut joindre à son courrier au syndic, avec la demande d’un contrôle des gaines.' },
      { t: 'La réserve d’un commerce du centre', x: 'Cartons au sol, porte arrière ouverte pendant la livraison. Le règlement (CE) 852/2004 impose aux exploitants alimentaires des procédures de lutte contre les nuisibles. Nous installons des dispositifs fermés, bouchons les accès et délivrons l’attestation à présenter lors d’un contrôle.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Houilles : qui règle la facture, propriétaire, bailleur ou copropriété ?',
    paras: [
      'Propriétaire occupant, vous décidez et vous payez : c’est le cas de **62,3 %** des ménages de la ville (Insee, 2023). Une maison agrandie récemment appelle une précaution supplémentaire. Si une ouverture vient d’un ouvrage neuf mal fini, conservez vos photos et notre attestation, puis renseignez-vous auprès de l’**ADIL** sur les garanties liées aux travaux.',
      'Locataire, vous êtes en droit de recevoir un logement **exempt de toute infestation** de nuisibles et de parasites : la loi du 6 juillet 1989 le prévoit à son article 6, et Service-public.fr le range parmi les critères de décence. Signalez les traces par un écrit daté, photos à l’appui, sans attendre la fin du mois. En cas de désaccord, l’ADIL ou le conciliateur de justice peuvent vous orienter.',
      'En copropriété, le syndic fait intervenir pour les caves, les gaines et les locaux partagés. La dératisation des parties communes fait partie des **charges récupérables** auprès des locataires (Service-public.fr). Quand la souris circule entre un logement et une gaine, mieux vaut une seule commande coordonnée ; notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) aide à préparer la discussion.',
    ],
  },
  faq: [
    { q: 'Nous venons d’agrandir notre maison à Houilles et une souris est apparue : simple hasard ?', a: 'Pas forcément. Un chantier ouvre des murs, déplace des gravats et laisse des percements en attente. Regardez le tour des tuyaux neufs, la jonction avec l’ancienne façade et l’arrière des meubles posés en dernier. Prenez ces endroits en photo avant de rappeler l’artisan.' },
    { q: 'Une maison en meulière est-elle plus difficile à fermer ?', a: 'Elle demande plus de patience, car la pierre est irrégulière et les joints sont longs. Nous ne reprenons pas toute la façade : nous cherchons les creux qui traversent vraiment, surtout en bas, près des soupiraux et autour des tuyaux. Le mortier convient mieux qu’une mousse, que la souris peut ronger.' },
    { q: 'Le torchis d’une maison du village peut-il abriter un nid ?', a: 'Oui, si une cavité s’est formée entre la structure de bois et son remplissage. Évitez de sonder le mur au tournevis, vous agrandiriez le trou. Notez l’heure et l’endroit des grattements : ces repères permettent de poser les pièges aux sorties sans abîmer une paroi ancienne.' },
    { q: 'Ma cave du Tonkin a pris l’eau : les souris vont-elles monter dans la maison ?', a: 'C’est possible si elles vivaient en bas, puisque l’eau les prive de leur abri. Surveillez la porte de cave et les gaines pendant les jours qui suivent. Lorsque tout est sec, jetez les cartons, faites contrôler les murs et ne remontez aucun textile sans l’avoir contrôlé, puis lavé.' },
    { q: 'On démolit un pavillon à côté de chez moi : que faire avant le premier coup de pelle ?', a: 'Vérifiez vos seuils, vos grilles d’aération et le bas du garage, puis dégagez le pied du mur mitoyen. Posez un piège témoin côté chantier, contre la paroi. S’il reste vide, tant mieux ; s’il prend, vous le saurez tôt et le traitement sera plus léger.' },
    { q: 'Les anciennes carrières entre Houilles et Carrières-sur-Seine attirent-elles les souris ?', a: 'Rien ne permet de l’affirmer. Wikipédia les cite pour le risque de mouvements de terrain, pas pour les rongeurs. Une souris cherche avant tout de la nourriture et une cachette proche. Concentrez-vous sur votre cuisine, votre garage et les trous que l’on voit depuis l’intérieur.' },
    { q: 'Je loue un studio près de la gare de Houilles - Carrières-sur-Seine : par où commencer ?', a: 'Par une photo et un message écrit au bailleur, le tout daté. Ensuite, rangez la nourriture dans des boîtes rigides et regardez autour des tuyaux, sous l’évier et derrière les toilettes. Dans une petite surface, on cerne vite le passage. Le traitement d’un appartement est proposé dès 120 € TTC.' },
    { q: 'Mon potager et mon poulailler nourrissent-ils les souris ?', a: 'Les graines, oui ; les légumes en terre, bien moins. Rentrez la mangeoire le soir, gardez le grain dans un bidon métallique et ne stockez pas les pommes de terre à même le sol du garage. Si des trous de bonne taille s’ouvrent sous l’abri, pensez au rat et lisez la page [dératisation à Houilles](/deratisation/houilles).' },
    { q: 'Le marché couvert est à deux pas : mon immeuble est-il plus exposé ?', a: 'La proximité d’un marché ne prouve rien pour votre immeuble. Ce qui compte, c’est l’état du local à déchets et des portes sur cour. Demandez au syndic que les bacs ferment bien et que le bas des portes soit jointif. Sans nourriture accessible ni entrée, une souris de passage ne s’installe pas.' },
    { q: 'Peut-on traiter une maison pendant que les travaux ne sont pas finis ?', a: 'Oui, et c’est même commode, car les passages sont encore visibles. Nous pouvons piéger les zones hors poussière et vous signaler les trous à fermer avant la pose des meubles et des plinthes. Le rebouchage définitif se cale ensuite avec l’artisan qui termine.' },
    { q: 'Que vaut un répulsif à ultrasons dans un pavillon ?', a: 'Peu de chose : l’université de Californie juge son utilité très limitée. Gardez ce budget pour une barre de seuil et du mortier. Nous détaillons le sujet dans [ultrasons anti-rongeurs, efficaces ou non](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Où placer mes propres pièges en attendant ?', a: 'Contre le mur, sur la ligne de crottes, l’extrémité appâtée tournée vers la plinthe. Deux pièges proches valent mieux qu’un seul au milieu de la pièce. Écartez enfants et animaux. Le guide [où poser un piège à souris](/blog/ou-poser-piege-a-souris) montre les bons emplacements.' },
    { q: 'Combien coûte l’élimination des souris à Houilles ?', a: 'Dès **120 € TTC** pour un appartement. Une maison est chiffrée sur devis gratuit, parce qu’une extension, un vide sanitaire ou des combles changent la durée de la visite et la quantité de rebouchage. Quelques photos suffisent pour une première estimation.' },
    { q: 'Une seule souris vue, faut-il vraiment appeler ?', a: 'Oui, au moins pour un avis sur photo. Une femelle peut avoir **5 à 10 portées** par an, de cinq ou six petits environ, après une gestation de **18 à 21 jours** (université de Californie). Attendre un mois peut changer l’ampleur du traitement. Un avis précoce ne vous engage à rien.' },
    { q: 'J’ai capturé une souris vivante : puis-je la relâcher au parc ?', a: 'Mauvaise idée. Une souris relâchée jusqu’à **800 mètres** environ peut retrouver son point de départ (université de Californie), et elle peut aussi entrer chez quelqu’un d’autre. Surtout, la capture n’a pas supprimé l’ouverture. Appelez-nous pour chercher le passage et vérifier s’il reste d’autres animaux.' },
    { q: 'Comment nettoyer un vide sanitaire ou un grenier souillé ?', a: 'Aérez **30 minutes**, enfilez des gants, mouillez les crottes avec un mélange d’un volume d’eau de Javel pour neuf volumes d’eau et patientez **5 minutes**. Essuyez ensuite avec du papier jetable. Les CDC américains déconseillent de balayer ou d’aspirer à sec. Si l’espace est bas et mal ventilé, laissez-le fermé jusqu’à notre visite.' },
    { q: 'Avez-vous besoin que je quitte la maison pendant le traitement ?', a: 'Non, dans une situation courante. Les pièges se posent hors du passage des habitants et les appâts restent sous clé dans leur poste. Prévenez-nous si un bébé rampe ou si un chat, un chien ou un rongeur de compagnie vit avec vous : les emplacements seront choisis en conséquence.' },
    { q: 'Peut-on vous joindre un dimanche à Houilles ?', a: 'Oui, nous travaillons 7 jours sur 7, soirées comprises. Pour une urgence, par exemple un câble rongé ou une souris dans une chambre d’enfant, téléphonez plutôt que d’écrire. Nous convenons d’un créneau selon les disponibilités du moment, et vous connaissez le prix avant de donner votre accord.' },
    { q: 'Et dans les communes autour de Houilles ?', a: 'Au nord-ouest, nous avons une page dédiée aux [souris à Sartrouville](/souris/sartrouville). Houilles touche aussi Carrières-sur-Seine, que couvre la page [souris dans les Yvelines](/souris/yvelines), et Bezons, déjà dans le Val-d’Oise : voyez [souris dans le Val-d’Oise](/souris/val-d-oise).' },
    { q: 'La garantie tient-elle si je refais des travaux ensuite ?', a: 'Elle dure **un an** sur les zones traitées. Prévenez-nous simplement si un nouveau percement est réalisé pendant cette période, car il peut créer une entrée qui n’existait pas lors du traitement. Nous regarderons ensemble ce que le devis couvre et ce qui relève du nouvel ouvrage.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_HOU, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Houilles (78800) : sept repères avant de décrocher le téléphone',
      points: [
        '**Le point faible local** : la jonction entre la maison d’origine et ce qu’on lui a ajouté.',
        '**Le test** : si un crayon entre dans la fente, elle est à fermer.',
        '**Les deux heures à écouter** : après la tombée de la nuit et avant l’aube.',
        '**Le budget** : dès 120 € TTC en appartement, devis gratuit pour une maison ([voir les prix](/tarifs/deratisation)).',
        '**Les moyens** : pièges, plaques contre les murs, postes sous clé, ou formule sans raticide.',
        '**La fin du traitement** : passages rebouchés avec du mortier, du cuivre ou de l’inox.',
        '**Après** : attestation remise et garantie d’un an.',
      ],
    },
    barometre: 'Tout ce qui concerne la ville vient de l’Insee et de Wikipédia ; ce qui concerne l’animal, des universités de Californie et du Nebraska, des CDC américains et de Santé publique France. Notre méthode générale est présentée sur [la page du service souris](/services/souris).',
    interventionNote: 'Pour voir à quoi ressemble une capture réelle, lisez [notre chantier de Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si le bruit vient d’une paroi plutôt que d’un placard, commencez par [les souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons).',
    methodes: {
      titre: 'Piège, plaque ou poste : que choisir contre les souris à Houilles ?',
      intro: 'Dans une maison faite de plusieurs morceaux, le traitement combine plusieurs outils. Le choix dépend de la poussière, de l’humidité, de la place disponible et des personnes qui vivent là.',
      items: [
        { t: 'Dans l’extension : la plaque engluée', x: 'Sol propre, angles nets, meubles au ras du mur : la plaque se glisse derrière la plinthe de cuisine, contre la paroi, sur le passage repéré.' },
        { t: 'Dans le vieux garage : le piège mécanique', x: 'Il supporte la sciure, le froid et les feuilles mortes. On le place le long du mur, par deux, à l’écart de la zone où l’on marche.' },
        { t: 'Dans les combles : le piège connecté', x: 'Il prévient quand il se déclenche. Utile sous un toit où personne ne monte et où une prise oubliée finirait par sentir.' },
        { t: 'Si l’activité est forte : le poste d’appâtage', x: 'Une boîte verrouillée, un produit biocide destiné aux professionnels, une pose par un technicien Certibiocide. Les effets s’étalent sur plusieurs jours.' },
        { t: 'Si vous refusez tout raticide : l’Ekomille', x: 'Ce [piège multicapture](/services/deratisation-ecologique) prend plusieurs animaux à la suite, sans appât toxique. Il trouve sa place près d’une remise ou d’un poulailler.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier des souris à Houilles : six engagements concrets',
      items: [
        { t: 'Nous regardons le bâtiment, pas seulement l’animal', x: 'Âge des murs, matériaux, ajouts : cette lecture évite de laisser une entrée derrière un beau meuble.' },
        { t: 'Le Certibiocide', x: 'Chaque technicien en est titulaire et sait quand un biocide se justifie, ou non.' },
        { t: 'Le rebouchage, pas seulement les pièges', x: 'Capturer sans fermer ne soulage qu’un temps. Les passages trouvés sont bouchés avant la fin du traitement.' },
        { t: 'Un prix annoncé avant le traitement', x: 'Photos, échange, devis gratuit : vous décidez en connaissance de cause.' },
        { t: 'Un document utile', x: 'L’attestation sert au bailleur, au syndic, ou lors d’un contrôle d’hygiène.' },
        { t: 'De la discrétion', x: 'Dans une rue où tout le monde se connaît, vous pouvez demander un véhicule banalisé.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Houilles : ce qui aide, ce qui complique',
      faire: [
        'Retrouver le **plan de la maison** ou les photos prises pendant les travaux.',
        'Tirer le **réfrigérateur et le four** si vous le pouvez sans forcer.',
        'Mettre pâtes, riz et croquettes dans des **boîtes en verre ou en métal**.',
        'Noter l’**heure et la pièce** de chaque bruit pendant deux nuits.',
        'Libérer l’accès aux **trappes**, au compteur et au vide sanitaire.',
      ],
      eviter: [
        'Tartiner la jonction de **mousse expansive** : la souris la ronge et nous perdons sa trace.',
        'Poser du **raticide en vrac** derrière les meubles ou au jardin.',
        'Passer l’**aspirateur** sur les crottes.',
        'Coller une **nouvelle plinthe** avant l’inspection.',
        'Laisser les **pièges au milieu** de la pièce, loin des murs.',
      ],
      note: 'Rebouchez après les captures, jamais avant : une ouverture fermée trop tôt peut enfermer l’animal dans la cloison ou le pousser à sortir dans une autre pièce.',
    },
    tarifsIntro: 'À Houilles, un appartement se traite dès 120 € TTC. Pour une maison, le devis gratuit tient compte de ce qui a été ajouté au fil des ans : extension, garage accolé, combles aménagés, vide sanitaire. Dites-le dans votre message, l’estimation sera plus juste.',
    garantie: {
      titre: 'Un an de garantie à Houilles, sur les pièces traitées et les trous fermés',
      paras: [
        'Une maison continue de vivre après notre départ : le bois travaille, un joint se rétracte, un voisin ouvre un chantier. Si des souris reviennent dans les pièces traitées pendant l’année, vous nous rappelez. Nous reprenons l’inspection là où elle s’était arrêtée, nous cherchons ce qui s’est rouvert et le traitement repart de là.',
        'Rangez l’attestation avec les papiers de la maison, à côté des factures de travaux. Notez dessus les passages bouchés que le technicien vous a montrés : le jour où un artisan perce un mur, vous saurez lesquels ne pas rouvrir sans protection.',
      ],
    },
    pros: {
      titre: 'Commerces, syndics et bureaux de Houilles : agir avant le premier client surpris',
      intro: 'Une souris dans une réserve ou un hall coûte plus en réputation qu’en marchandise. Nous adaptons le dispositif à l’activité et convenons d’un créneau compatible avec les horaires, y compris le soir ou le week-end.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Inspection de la réserve, de la plonge et de la porte arrière, dispositifs fermés hors des zones de préparation, attestation à classer avec vos documents d’hygiène.' },
        { t: 'Copropriétés et petites résidences', x: 'Gaines, caves, local à vélos et parking vus dans la même visite : nous montrons au syndic les percements à fermer.' },
        { t: 'Bureaux', x: 'Faux plafonds, chemins de câbles et coin café : les miettes d’un tiroir suffisent à retenir une souris. Le traitement se fait hors de la présence des équipes si vous le souhaitez.' },
        { t: 'Propriétaires bailleurs', x: 'Vérification entre deux locations, quand les placards sont vides et les plinthes accessibles, puis attestation à joindre au dossier du logement.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des souris à Houilles : cinq habitudes de propriétaire averti',
      items: [
        { t: 'Relire les jonctions chaque automne', x: 'Une lampe tenue à plat contre le mur fait ressortir le moindre creux entre l’ancien et le neuf.' },
        { t: 'Exiger un percement fini', x: 'Avant de payer un artisan, regardez derrière l’appareil posé : le tour du tuyau doit être fermé au mortier.' },
        { t: 'Garder un pied de mur dégagé', x: 'Bois, sacs de terreau et jouets de plein air se rangent à distance de la façade. On voit alors les trous, et la souris perd son couvert.' },
        { t: 'Trier la cave après chaque épisode humide', x: 'Bacs en plastique fermés plutôt que cartons, étagères écartées du mur, soupiraux protégés par une grille fine.' },
        { t: 'Fermer les restes', x: 'Gamelles rentrées le soir, bac à compost couvert, sac poubelle jamais laissé une nuit dans le garage.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Houilles (78800) : quand il ne faut pas laisser passer la nuit',
      paras: [
        'Un fil électrique mordu est le cas le plus sérieux : l’université de Californie rappelle que ces dégâts peuvent provoquer un incendie. Coupez le circuit au tableau, ne touchez pas au câble et faites venir un électricien. Pour la souris elle-même, appelez-nous : une **urgence** se décrit mieux de vive voix.',
        'Composez le **07 68 07 72 19**, tous les jours, y compris en soirée. Indiquez le type de maison, les ajouts récents et la pièce touchée. L’exterminateur prépare ainsi les pièges et les matériaux adaptés, et vous savez quoi faire d’ici là pour **vous débarrasser des souris** sans aggraver les choses.',
      ],
    },
    mairieNote: 'Un terrain en friche, une maison vide ou un chantier arrêté vous semble abriter des rongeurs à Houilles ? Écrivez au propriétaire si vous le connaissez, puis signalez la situation à la mairie avec des photos. Elle s’occupe de la salubrité publique, tandis que le traitement d’un logement reste une démarche privée.',
  },
}
export default fiche
