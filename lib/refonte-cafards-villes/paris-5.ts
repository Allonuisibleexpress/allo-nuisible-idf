// Cafards à Paris 5e (75005) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-5.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75105', 'Paris 5e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 5e Arrondissement (75105) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75105' }
const WIKI_P5 = wiki('5e arrondissement de Paris', 'Quartier latin, enseignement supérieur, places, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une plaque électrique, un petit frigo, un lit à un mètre : dans les studios du Quartier latin, les cafards vivent au plus près de vous. Entre la Sorbonne, la rue Mouffetard et Jussieu, nous traitons chambres d’étudiants, appartements anciens et cuisines de restaurant, avec un prix annoncé sur simple photo.',
  societe: {
    titre: 'Société de désinsectisation à Paris 5e (75005) : les cafards face aux petites cuisines du Quartier latin',
    paras: [
      'Prenez une pièce unique et installez-y tout ce qu’il faut pour vivre : voilà le quotidien de **9 130 ménages** du 5e, logés dans une seule pièce, soit **29,1 %** des résidences principales (Insee). La cuisine peut y tenir sur un plan de travail d’un mètre, coincée entre la douche et le bureau. Une blatte n’a que quelques pas à faire pour passer du siphon au paquet de céréales, puis du paquet de céréales au dos du micro-ondes.',
      'L’arrondissement du Panthéon rassemble **55 252 habitants** sur **2,54 km²**. Sa population est jeune : **11 739** personnes y ont entre 15 et 24 ans, plus d’un habitant sur cinq. On arrive pour une licence, on repart après un stage, on récupère les meubles du précédent. Notre **société de désinsectisation** tient compte de ce mouvement : chez vous, le problème est peut-être plus ancien que votre bail, et il faut le démontrer calmement au propriétaire.',
      'Nous intervenons sept jours sur sept depuis **Saint-Maurice**, y compris après les cours, le soir et le week-end, au même tarif. Pour un autre insecte ou un rongeur, consultez nos pages [punaises de lit à Paris 5e](/punaises-de-lit/paris-5), [puces à Paris 5e](/puces/paris-5), [anthrènes à Paris 5e](/anthrenes/paris-5) et [dératisation à Paris 5e](/deratisation/paris-5).',
    ],
  },
  chiffres: [
    { valeur: '59,9 %', texte: 'des ménages du 5e se composent d’une seule personne (18 960 sur 31 660). Quand on vit seul et qu’on rentre tard, on découvre les blattes en allumant la lumière, une fois la colonie déjà installée.', source: INSEE },
    { valeur: '5 639', texte: 'ménages habitaient leur logement depuis moins de deux ans, soit 18,0 %. À chaque emménagement, cartons et appareils d’occasion sont à vérifier avant de rejoindre la cuisine.', source: INSEE },
    { valeur: '15 °C', texte: 'le seuil sous lequel les jeunes blattes germaniques ne deviennent plus adultes, selon l’université Rutgers. Une chambre chauffée reste bien au-dessus : l’hiver ne réglera pas le problème à votre place.', source: RUTGERS_1322 },
    { valeur: '3 mm', texte: 'environ à la naissance : une jeune blatte passe sous une plinthe, dans une prise ou entre deux carreaux. Fermer la porte de la kitchenette ne l’arrête pas.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Paris 5e : ce que nous inspectons, de la Sorbonne au Val-de-Grâce',
    intro: 'Quatre quartiers administratifs composent l’arrondissement : **Sorbonne**, **Saint-Victor**, **Jardin-des-Plantes** et **Val-de-Grâce**. On y passe en quelques rues d’une enfilade de restaurants à un campus, puis à un jardin. À chaque ambiance ses points faibles, et un traitement qui s’y adapte.',
    zones: [
      {
        nom: 'La Sorbonne et la montagne Sainte-Geneviève',
        texte: 'Facultés, lycées et bibliothèques entourent la **place du Panthéon**. Quand un étage a été divisé en studios, nous regardons si un point d’eau a été ajouté et par où passe le tuyau qui l’alimente. Nous vérifions cette traversée, le meuble sous évier, le dessous du frigo de table et l’arrière des multiprises.',
        photo: photoVille('paris-5', 'place-du-pantheon.jpg', 'La place du Panthéon et la façade du Panthéon', 'La **place du Panthéon** : dans un studio du secteur, nous regardons si un point d’eau a été ajouté et si son tuyau laisse un passage aux blattes.', 'Jason Riedy', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Paris_75005_Place_du_Panth%C3%A9on_20160417_(3).jpg'),
      },
      {
        nom: 'Saint-Séverin, Maubert et les quais',
        texte: 'Vers la Seine, le secteur **Saint-Séverin** est l’un des lieux de sortie de l’arrondissement. Quand la place manque en réserve, sacs, boissons et cartons s’empilent. Chez un restaurateur, nous regardons ce qui touche un mur tiède, le bac à graisse et l’accès à la cave s’il y en a une. Le quai tout proche impose aussi un regard aux siphons de sol.',
        photo: photoVille('paris-5', 'saint-severin.jpg', 'Le portail gothique, les arcs-boutants et le clocher de l’église Saint-Séverin, vus en contre-plongée', 'L’église **Saint-Séverin** : chez les restaurateurs du secteur, l’inspection porte sur chaque recoin tiède, même dans une cuisine de poche.', 'Dev Jadiya', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-S%C3%A9verin_July_2026.jpg'),
      },
      {
        nom: 'La rue Mouffetard et la place de la Contrescarpe',
        texte: 'La **rue Mouffetard** descend de la Contrescarpe vers l’église **Saint-Médard**, bordée de primeurs, de fromagers, de boulangers et de bars. Sous les boutiques, des caves anciennes ; au-dessus, des appartements. Une denrée tombée derrière un présentoir nourrit une colonie sans que personne la voie. Chez un commerçant, nous passons quand le rideau est baissé et nous demandons à voir la cave, même si aucun insecte n’y a été signalé.',
        photo: photoVille('paris-5', 'rue-mouffetard.jpg', 'Les étals et les terrasses de la rue Mouffetard', 'La **rue Mouffetard** et ses étals : l’arrière-boutique et la cave se visitent après la fermeture, avec le commerçant.', 'LPLT', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mouffetard.JPG'),
      },
      {
        nom: 'La place Monge, Jussieu et le Jardin des plantes',
        texte: 'Le marché de la **place Monge**, le campus de **Jussieu**, les arènes de Lutèce et le **Jardin des plantes** se succèdent sur quelques rues. Nous demandons toujours l’âge de l’immeuble : à côté du bâti ancien, l’Insee compte dans l’arrondissement **4 011** résidences principales de 1946 à 1970 et **3 510** de 1971 à 1990. Nous vérifions ensuite si les cuisines se superposent et si une même gaine les relie. Un insecte venu d’un massif du jardin peut aussi se poser sur un balcon : l’identification évite un traitement inutile.',
        photo: photoVille('paris-5', 'place-monge-marche.jpg', 'Les armatures métalliques des étals du marché de la place Monge, entre les platanes, avec des feuilles mortes au sol', 'Les armatures du marché de la **place Monge** : une cagette rapportée du marché se secoue et se jette avant d’entrer dans une petite cuisine.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1340270_Paris_V_place_Monge_rwk.jpg'),
      },
      {
        nom: 'Le Val-de-Grâce, rue Saint-Jacques et Port-Royal',
        texte: 'Au sud, autour de l’église du **Val-de-Grâce** et de la rue Saint-Jacques, nous élargissons la recherche aux logements familiaux. Quand on habite au même endroit depuis longtemps, le risque peut venir d’un meuble de cuisine jamais déplacé, d’un lave-vaisselle encastré ou d’une buanderie commune. Nous tirons l’appareil, éclairons le vide derrière et suivons l’évacuation jusqu’à la colonne.',
        photo: photoVille('paris-5', 'val-de-grace.jpg', 'Le portique à colonnes, le fronton triangulaire et les niches à statues de la façade de l’église du Val-de-Grâce', 'L’église du **Val-de-Grâce** : dans un appartement du quartier, si le lave-vaisselle est encastré, le vide derrière lui se vérifie en premier.', 'Zairon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_Val-de-Gr%C3%A2ce_Kirche_Fassade_15.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Studio, cave ou cuisine : reconnaître l’espèce de cafard dans le 5e grâce à 4 photos',
    intro: 'Le Quartier latin est un lieu d’étude, alors observons. Trois critères suffisent : la longueur, la couleur et la pièce où l’insecte se montre. Un doute ? Une image nette envoyée sur WhatsApp vaut mieux qu’une longue description.',
    items: [
      {
        nom: 'Blatte germanique : la colocataire des kitchenettes',
        texte: 'Son corps brun clair mesure de **13 à 16 mm** et porte **deux lignes foncées** à l’arrière de la tête. Elle ne vit qu’en intérieur, surtout la nuit, à portée d’une source d’eau et de chaleur. Dans un studio, elle peut élire domicile dans le bloc moteur du petit réfrigérateur, sous la plaque ou derrière la bouilloire. C’est l’espèce sur laquelle le gel appât donne sa pleine mesure.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : si elle court sous votre micro-ondes, soulevez l’appareil et regardez sa grille.' },
      },
      {
        nom: 'Blatte orientale : celle qui monte de la cave',
        texte: 'Deux fois plus longue ou presque, de **18 à 29 mm**, elle est noire ou brun très sombre, lisse et peu pressée. Incapable de voler, elle occupe les **caves**, les égouts et les conduites. La croiser dans une cour de la montagne Sainte-Geneviève ne veut pas dire que votre cuisine est colonisée. Elle signale plutôt un défaut dans le réseau d’évacuation ou dans le sol du sous-sol.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : un insecte de sous-sol, à montrer au syndic plutôt qu’à poursuivre dans l’escalier.' },
      },
      {
        nom: 'Oothèque : une trentaine d’œufs en une seule capsule',
        texte: 'La capsule de la blatte germanique mesure **environ 6 mm**. Elle abrite de **18 à 50 œufs** et reste accrochée à la mère presque jusqu’à la naissance des petits. Écraser une femelle sans jeter ce qu’elle porte est donc une fausse victoire. Glissez l’ensemble dans un sachet fermé, prenez une photo et notez l’endroit exact : tiroir, charnière, carton de livres.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** et sa capsule d’œufs : à jeter dans un sachet clos, jamais à écraser au sol.' },
      },
      {
        nom: 'Jeunes blattes : le signe d’une colonie qui grandit',
        texte: 'Sombres, sans ailes, longues d’à peine **3 mm** au départ, elles ressemblent à de petites fourmis pressées. Leurs antennes fines et leur corps aplati les trahissent. En observer de tailles variées autour d’une bonde signifie que plusieurs naissances se sont succédé. Plus on traite tôt, moins il y a de refuges à atteindre, un avantage réel dans une pièce de quinze ou vingt mètres carrés.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : leur présence indique que des œufs ont éclos tout près.' },
      },
    ],
  },
  local: {
    titre: 'Une année dans le 5e : quand les cafards profitent de la rentrée, de l’hiver et des départs',
    paras: [
      '**À la rentrée**, les clés changent de main. Un étudiant achète un frigo d’occasion, un autre récupère une étagère laissée sur le palier, un troisième monte six cartons empruntés à un commerçant. Chacun de ces objets peut contenir une capsule d’œufs. Le bon réflexe prend deux minutes : lampe du téléphone, grille arrière, dessous, charnières. Si vous voyez de petites crottes noires semblables à du poivre, laissez l’objet dehors.',
      '**En hiver**, la fenêtre reste fermée et le chauffage tourne. L’université Rutgers situe vers **15 °C** la limite sous laquelle une jeune blatte n’atteint pas l’âge adulte : un studio chauffé reste au-dessus. Les nuits sont longues, la vapeur des pâtes se condense sur le mur, l’évier ne sèche pas. Essuyer ce mur et laisser la bonde au sec réduit l’eau disponible, sans remplacer un traitement si des insectes circulent déjà.',
      '**Au printemps**, le propriétaire fait parfois des travaux avant de relouer. Ouvrir un coffrage ou déposer un évier bouscule les blattes, qui changent d’étage. Si vous rénovez dans un immeuble ancien (l’Insee compte **18 101** résidences principales d’avant 1919, soit **57,8 %** du parc du 5e construit avant 2021), faites contrôler la zone avant la dépose, puis reboucher les traversées de tuyaux tant qu’elles sont visibles.',
      '**En été**, une partie des chambres se vide tandis que les restaurants continuent de travailler. Un sac oublié dans une kitchenette nourrit les insectes pendant des semaines. Avant de quitter votre logement, videz tout, dégivrez, et remettez au suivant une pièce sèche. Si vous sous-louez avec accord écrit ou rendez les clés, une photo datée de la cuisine propre protège aussi votre dépôt en cas de discussion.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 5e (75005) : une visite pensée pour les petites surfaces',
    etapes: [
      { t: 'Un message suffit pour démarrer', x: 'Envoyez l’étage, le nombre de pièces et une photo de l’insecte, entre deux cours si besoin. Le **T1 ou le T2 est traité dès 120 € TTC**, et le devis reste gratuit pour un logement plus vaste, une boutique ou une résidence ([barème cafards](/tarifs/cafards)).' },
      { t: 'L’inspection au ras du sol', x: 'Dans une pièce unique, tout est voisin de tout. Le technicien commence par les appareils tièdes, retourne le micro-ondes, éclaire le vide sous la douche et vérifie la tête de lit si la kitchenette la touche. Il cherche aussi le trou par lequel le tuyau du voisin traverse.' },
      { t: 'Le soin apporté au dosage', x: 'Des points de **gel appât** minuscules, hors de portée des mains et des assiettes, forment la base du travail. Quand la colonie déborde, un technicien **Certibiocide** traite aussi les fentes par pulvérisation ciblée. Les joints et recoins lavables passent à la **vapeur sèche**.' },
      { t: 'Ce que vous gardez après la visite', x: 'Une **attestation** à transmettre au bailleur ou à la résidence, une **garantie d’un an** et la liste des trous à reboucher. Un contrôle ultérieur a lieu selon ce qui est inscrit au devis, une fois les capsules d’œufs arrivées à terme.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 5e (75005) : cinq exemples types, du studio au laboratoire de boulanger',
    cas: [
      { t: 'La chambre d’étudiant meublée', x: 'Imaginons une étudiante arrivée en septembre : au bout d’une semaine, trois insectes bruns autour de la plaque. Le mini-frigo appartient au logement et sa grille arrière est constellée de points noirs. Elle date ses photos, écrit au propriétaire et nous transmet son accord. Nous traitons l’appareil, le meuble et le mur commun en une seule visite.' },
      { t: 'La colocation où chacun a son placard', x: 'Quatre personnes, quatre étagères, une seule poubelle. L’un range tout, l’autre moins. Dans cet exemple, traiter la seule cuisine ne suffit pas, car des gâteaux traînent dans deux chambres. Nous répartissons l’appât selon les trajets réels et laissons une consigne commune : rien d’ouvert hors des boîtes, évier vide le soir.' },
      { t: 'La boulangerie d’une rue commerçante', x: 'Farine fine, four chaud, levée à température douce : le laboratoire réunit de bonnes conditions pour les blattes. L’exemple type commence par un insecte vu près du pétrin à l’aube. Nous venons après la dernière fournée, protégeons les plans, visons les pieds de machines et notons chaque point posé dans le registre.' },
      { t: 'La copropriété des années 1970 près de Jussieu', x: 'Trois cuisines superposées signalent des blattes le même mois. Au lieu de trois rendez-vous isolés, le syndic organise une journée : nous passons du sous-sol au dernier étage, gaine ouverte, et nous indiquons lot par lot ce qui a été fait. Un absent ? Sa cuisine est notée comme non contrôlée, pour qu’elle ne soit pas oubliée.' },
      { t: 'Le grand appartement familial du Val-de-Grâce', x: 'La cuisine a été refaite, les meubles touchent le plafond et plus rien ne bouge. Des jeunes blattes sortent pourtant sous le lave-vaisselle. Dans une telle configuration, nous démontons la plinthe amovible, inspectons le vide avec une lampe et un miroir, puis déposons le gel là où aucun balai ne va.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, étudiant, colocataire : qui paie le traitement des cafards dans le 5e ?',
    paras: [
      'Le 5e est un arrondissement de locataires : ils occupent **18 140** résidences principales, soit **57,9 %** du total (Insee). Pour eux, un texte compte plus que les autres, l’article 6 de la loi du 6 juillet 1989. Il impose au bailleur de remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des cafards trouvés dès les premiers jours doivent donc lui être signalés aussitôt, par un courrier ou un courriel daté.',
      'Plus tard dans le bail, on regarde d’où vient le problème. Un défaut d’entretien du logement peut être reproché à l’occupant. Une colonie logée dans une gaine, une cave ou un local à poubelles relève du gestionnaire de l’immeuble. La désinsectisation des **parties communes** figure parmi les **charges récupérables** (service-public.fr). En résidence étudiante, prévenez l’accueil par écrit avant d’acheter quoi que ce soit.',
      'Ne cessez pas de verser votre loyer et n’engagez pas de dépense au nom du propriétaire en espérant être remboursé : vous vous mettriez en difficulté. Écrivez, gardez une copie, puis consultez l’**ADIL**, dont les conseils sont gratuits. Un **conciliateur de justice** peut ensuite aider à trouver un accord. En colocation, un seul message signé de tous évite les versions contradictoires.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-cafards dans un studio du 5e ?', a: 'Le prix part de **120 € TTC** pour une à deux pièces. Il dépend ensuite de l’ampleur de la colonie et des zones à traiter. Vous recevez un montant écrit après avoir envoyé vos photos, sans déplacement ni engagement. Les autres surfaces sont chiffrées gratuitement ([tarifs du traitement des cafards](/tarifs/cafards)).' },
    { q: 'Je suis étudiant près de la Sorbonne : mon propriétaire doit-il payer la désinsectisation ?', a: 'Oui, en principe, si les blattes étaient déjà là quand vous êtes arrivé : le logement devait vous être remis exempt de nuisibles. Informez-le par écrit, avec des photos datées et la mention des appareils fournis. S’il conteste, l’ADIL peut vous expliquer les règles applicables à votre bail avant toute démarche.' },
    { q: 'Mon mini-frigo est infesté, dois-je le jeter ?', a: 'Pas forcément. Si l’appareil fonctionne, il peut être débranché, vidé, puis traité au niveau du moteur et de la grille. S’il est très encrassé ou hors d’usage, emballez-le avant de le descendre et indiquez qu’il est infesté, afin que personne ne le récupère. Un appareil appartenant au propriétaire ne se jette pas sans son accord.' },
    { q: 'Des cafards peuvent-ils sortir des commerces de la rue Mouffetard et monter chez moi ?', a: 'C’est possible lorsqu’une gaine, un plancher percé ou une évacuation relie la boutique à votre cuisine. La rue en elle-même n’est pas en cause. Repérez l’heure et la pièce, parlez-en au syndic et proposez une visite commune. Nous inspectons alors la cave, l’arrière-boutique et le premier étage le même jour.' },
    { q: 'Faut-il se méfier des achats du marché de la place Monge ?', a: 'Non, pas des fruits et légumes eux-mêmes. Le point à surveiller est l’emballage : une cagette ou un carton qui a séjourné dans une réserve peut transporter une blatte ou une capsule. Videz-le dès le retour, sur le palier ou près de la porte, puis descendez-le au tri sans le garder comme rangement.' },
    { q: 'J’ai trouvé un insecte brun sur mon balcon côté Jardin des plantes : est-ce un cafard ?', a: 'Peut-être pas. Des insectes d’extérieur ont une silhouette voisine et ne s’installent pas dans les cuisines. La blatte germanique, elle, se reconnaît à ses deux bandes sombres et fuit la lumière. Avant de lancer un traitement, comparez avec [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) ou montrez-nous une photo.' },
    { q: 'Mon lit touche presque la kitchenette : est-ce grave de voir un cafard la nuit ?', a: 'C’est désagréable, mais explicable : dans une pièce unique, l’insecte traverse simplement son territoire. Écartez le lit du mur, ne mangez pas dessus et retirez les cartons rangés dessous. Une présence régulière justifie un traitement, y compris derrière la tête de lit. Nous en parlons dans [cafard dans la chambre](/blog/cafard-dans-la-chambre).' },
    { q: 'Puis-je réviser chez moi pendant l’intervention ?', a: 'Si le traitement se limite au gel, vous pouvez rester, à condition de nous laisser l’accès à la cuisine et à la douche. Pour une pulvérisation, il faudra vous installer ailleurs quelques heures, puis aérer. Le technicien confirme la durée selon le produit, ce qui vous laisse le temps de choisir une bibliothèque.' },
    { q: 'Traitez-vous les foyers et les résidences pour étudiants ?', a: 'Oui. Nous établissons un planning avec le gestionnaire : cuisines partagées, buanderie, local à déchets, puis les chambres signalées et leurs voisines. Un message envoyé avant le traitement informe les résidents de ce qu’ils doivent dégager. Les noms des occupants touchés ne sont pas affichés, car cela découragerait les signalements.' },
    { q: 'Un restaurant du quartier Saint-Séverin peut-il être traité sans fermer une journée ?', a: 'Oui pour un travail au gel, réalisé après le service, cuisine propre et matériel refroidi. Une pulvérisation demande un temps d’attente avant la reprise, que nous calons sur votre jour de repos. Dans les deux cas, denrées et ustensiles sont mis à l’abri et le passage est consigné par écrit.' },
    { q: 'Quelle trace garder pour un contrôle d’hygiène dans le 5e ?', a: 'Conservez le devis, le registre des visites, l’emplacement des points de surveillance et nos attestations. Le règlement européen 852/2004 exige des procédures contre les nuisibles dans les locaux où l’on manipule des aliments. Un classeur à jour montre que vous suivez le sujet, même lorsqu’aucun insecte n’est visible.' },
    { q: 'Avez-vous des créneaux d’urgence le soir dans le Quartier latin ?', a: 'Oui, nous répondons tous les jours, week-end compris, sans majorer le tarif. Appelez le **07 68 07 72 19** si la situation est pressante : cuisine de restaurant, enfant asthmatique, insectes en plein jour. Nous vous donnons un créneau réel plutôt qu’une promesse, selon les tournées en cours.' },
    { q: 'Les cafards vont-ils partir si j’arrête de chauffer mon studio ?', a: 'Non. Il faudrait maintenir une température sous 15 °C pour freiner la croissance des jeunes, et cela ne tue pas la colonie. Vous auriez froid et les insectes se regrouperaient autour du moteur du frigo ou du mur du voisin. Mieux vaut supprimer l’eau stagnante et engager un vrai traitement au gel.' },
    { q: 'Que valent le bicarbonate et l’acide borique, conseillés entre étudiants ?', a: 'Leur effet reste partiel et lent, et ils n’atteignent pas les œufs enfermés dans leur capsule. Une poudre répandue sur un plan de travail minuscule finit aussi dans l’assiette. Nous faisons le point, recette par recette, dans [les remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
    { q: 'Combien de cafards une seule femelle peut-elle engendrer ?', a: 'L’université de Californie estime qu’une femelle de blatte germanique peut être à l’origine de **plus de 30 000 descendants** en un an, dans des conditions favorables. Ce chiffre décrit un potentiel, pas le compte de votre cuisine. Il rappelle simplement qu’un problème de trois insectes ne reste pas forcément un problème de trois insectes.' },
    { q: 'J’ai un chat dans un petit appartement : le gel pose-t-il un problème ?', a: 'Dites-le-nous avant la visite. Les points de gel sont déposés dans des charnières, derrière des plinthes ou au dos d’appareils, à des endroits hors de portée de l’animal. La gamelle est retirée pendant l’intervention et remise ensuite sur un sol nettoyé. Le technicien vous montre chaque emplacement avant de partir.' },
    { q: 'Au bout de quinze jours je vois encore des blattes : est-ce un échec ?', a: 'Pas nécessairement. Il faut **sept jours ou plus** pour constater une nette baisse avec un appât (université de Californie), et des jeunes issus de capsules tardives peuvent apparaître ensuite. Comparez le nombre d’insectes sur vos pièges d’une semaine à l’autre. S’il ne diminue pas, contactez-nous : la garantie d’un an est faite pour cela.' },
    { q: 'Comment préparer un logement où il n’y a aucune place ?', a: 'Rassemblez ce qui se trouve sous l’évier dans un sac posé dans la douche ou sur le lit. Laissez vingt centimètres libres autour du frigo si vous le pouvez, sinon nous le déplacerons avec vous. Enfermez la nourriture et gardez les murs tels quels : un nettoyage au désinfectant juste avant peut effacer des indices.' },
    { q: 'Dans quels arrondissements proches du 5e vous déplacez-vous ?', a: 'Chez tous vos voisins : le [6e](/cafards/paris-6) à l’ouest, le [13e](/cafards/paris-13) et le [14e](/cafards/paris-14) au sud, le [4e](/cafards/paris-4) sur l’autre rive. Le reste de la capitale est présenté sur la page [cafards à Paris](/cafards/paris).' },
    { q: 'Comment envoyer une photo utile pour recevoir un devis ?', a: 'Une image de l’insecte vu de dessus, une autre de la cuisine entière et une troisième du point où il disparaît. Ajoutez l’étage et le type d’immeuble. Envoyez le tout sur WhatsApp ou appelez le **07 68 07 72 19**. Vous recevez une réponse chiffrée, gratuite, que vous pouvez transmettre à vos parents ou à votre propriétaire.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P5,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 5e (75005) : la fiche de révision en 7 points',
      points: [
        '**Studio ou T2** : dès 120 € TTC, montant communiqué par écrit avant la visite ([barème](/tarifs/cafards)).',
        '**Première cachette à ouvrir** : le moteur du petit réfrigérateur, puis le dessous de l’évier.',
        '**Vous venez d’emménager** ? Photos datées et message au propriétaire dès la découverte.',
        '**Colocation ou résidence** : tout le monde range, sinon l’appât perd son intérêt.',
        '**Commerces de bouche** : intervention rideau baissé, avec registre et attestation.',
        '**Résultat** : une semaine ou davantage pour une baisse nette au gel, puis un suivi.',
        '**Garantie d’un an**, passages possibles le soir et le week-end au même tarif.',
      ],
    },
    barometre: 'Nous citons nos références comme dans un mémoire : recensement de l’Insee pour les logements, universités et encyclopédies pour la biologie, textes officiels pour le droit. La page [cafards et blattes en Île-de-France](/services/cafards-blattes) complète ces informations, et l’article [petit cafard marron clair](/blog/petit-cafard-marron-clair) approfondit l’espèce des kitchenettes.',
    interventionNote: 'Vous trouverez plus bas des photos prises sur nos chantiers. Pour savoir si la bestiole de trois millimètres croisée sur l’évier est un jeune cafard, ouvrez [bébé cafard, comment le reconnaître](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Cafards dans une petite surface du 5e : cinq techniques passées au crible',
      intro: 'Quand la cuisine, la chambre et le bureau ne font qu’un, chaque produit doit être justifié. Voici ce que nous utilisons, ce que nous limitons et ce que nous laissons au rayon des mauvaises idées.',
      items: [
        { t: 'L’appât en gel, notre point de départ', x: 'Il se dépose par touches de la taille d’une lentille, au bord des refuges. Les blattes le mangent, puis meurent à l’abri des regards. L’université de Californie lui attribue de meilleurs résultats qu’aux pulvérisations. Dans un studio, il a un autre mérite : votre lit et vos livres ne reçoivent rien.' },
        { t: 'La vapeur sèche, pour ce qui se lave', x: 'Joints, bonde, pieds de meubles, rainures de plaque : la chaleur y détruit insectes et capsules au contact. Aucun insecticide n’est alors déposé. Elle ne convient ni aux prises, ni aux livres, ni au papier peint, que nous protégeons avant de commencer.' },
        { t: 'Le pulvérisateur, en appoint', x: 'Réservé aux infestations lourdes, il dépose un insecticide professionnel dans les fentes et derrière les meubles fixes. Le titulaire du **Certibiocide** qui l’emploie vous précise la durée d’absence. Plans de cuisson, literie et vaisselle ne sont jamais visés.' },
        { t: 'Le rebouchage, trop oublié', x: 'Un tuyau de deux centimètres dans un trou de quatre laisse une couronne vide : l’autoroute rêvée vers le studio voisin. Un peu de mastic ou une rosace règle la question. Demandez l’accord du propriétaire si le trou se trouve dans un mur commun.' },
        { t: 'Le fumigène, hors sujet', x: 'Dans une pièce unique, il se dépose partout, sauf au fond des fentes où se tiennent les blattes. Elles se dispersent chez les voisins et boudent ensuite l’appât contaminé. Vous en avez déjà déclenché un ? Dites-le, nous adapterons le calendrier ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de choisir notre société de désinsectisation dans le 5e',
      items: [
        { t: 'Un budget clair', x: 'Le prix du traitement figure sur le devis avant la visite. Un étudiant peut le montrer à son bailleur, une famille le comparer sans pression.' },
        { t: 'L’habitude des petits espaces', x: 'Matériel compact, meubles déplacés un par un, sol protégé : nous travaillons sans transformer votre chambre en chantier.' },
        { t: 'Des explications, pas un cours', x: 'Où ils vivent, pourquoi ils reviennent, que faire ce soir : trois réponses claires avant de repartir.' },
        { t: 'Des techniciens Certibiocide', x: 'Ils choisissent des produits homologués et les placent là où ni un enfant ni un chat ne met la patte.' },
        { t: 'Un document pour chacun', x: 'Attestation nominative pour le locataire, compte rendu par étage pour le syndic, registre pour le commerçant.' },
        { t: 'Des rendez-vous après les cours', x: 'Fin de journée, samedi, dimanche : l’horaire s’adapte à votre semestre, sans supplément.' },
      ],
    },
    attente: {
      titre: 'Votre logement du 5e en attendant le technicien : mode d’emploi',
      faire: [
        'Ranger **pâtes, sucre et biscuits** dans des bocaux ou au réfrigérateur.',
        'Laver la **vaisselle du soir** avant de dormir, puis sécher l’évier.',
        'Glisser un **piège collant** près du frigo et compter les captures.',
        'Prévenir les **colocataires** et les voisins de palier.',
        'Descendre la **poubelle** même à moitié pleine.',
      ],
      eviter: [
        'Brancher un **diffuseur insecticide** pour la nuit.',
        'Offrir ou laisser sur le trottoir un **micro-ondes infesté** sans le signaler.',
        'Partir en week-end avec un **sac alimentaire ouvert** à côté du lit.',
        'Poser votre propre **gel** la veille de la visite.',
        'Lessiver les **traces noires** avant de les avoir photographiées.',
      ],
      note: 'Pour comprendre d’où vient le problème : [les causes des cafards en appartement](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Dans le 5e, une chambre et un cinq-pièces ne demandent évidemment pas le même temps. Le devis tient compte des pièces à traiter, de la densité de la colonie et d’une éventuelle action dans la gaine ou la cave. Il est gratuit et peut être établi au nom du propriétaire.',
    garantie: {
      titre: 'Un cafard réapparaît dans votre studio du 5e : que se passe-t-il ?',
      paras: [
        'Vous nous écrivez, avec une photo et la date. Pendant **douze mois**, les pièces traitées sont couvertes : nous revenons voir, puis nous complétons le traitement. Le premier réflexe du technicien consiste à regarder si l’appât a été consommé, essuyé par mégarde ou recouvert par un autre produit.',
        'Si vos pièges restent vides sauf celui posé contre le mur mitoyen, l’origine est probablement de l’autre côté. Nous le consignons par écrit. Ce document aide à convaincre le voisin, la résidence ou le **syndic** d’ouvrir une porte de plus. Déménagement en vue ? Laissez une copie de l’attestation au prochain occupant.',
      ],
    },
    pros: {
      titre: 'Commerçants, restaurateurs, hôteliers, foyers du 5e : un suivi anti-cafards sur mesure',
      intro: 'De la crémerie de quartier à l’hôtel proche de la gare, l’exigence est la même : repérer l’insecte avant le client. Le règlement européen 852/2004 impose d’ailleurs des procédures de lutte contre les nuisibles à ceux qui manipulent des denrées.',
      items: [
        { t: 'Métiers de bouche', x: 'Fournil, chambre froide, présentoir, cave : nous dressons un plan des points sensibles et le mettons à jour à chaque passage.' },
        { t: 'Restaurants du Quartier latin', x: 'Quand la cuisine est étroite et que les services s’enchaînent : visites tardives, traitement par zones, consignes affichées pour l’équipe ([préparer un plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtels', x: 'L’Insee recense **83 hôtels** et **3 091 chambres** dans l’arrondissement. Nous vérifions l’office, la réserve du petit déjeuner et les chambres équipées d’une bouilloire ou d’un minibar.' },
        { t: 'Foyers et résidences', x: 'Calendrier par étage, cuisines communes d’abord, chambres voisines ensuite, avec un récapitulatif pour la direction.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement dans le 5e : cinq habitudes qui tiennent les cafards à distance',
      items: [
        { t: 'Le soir', x: 'Un coup d’éponge, une bonde sèche, un couvercle sur la poubelle. C’est la nuit que les blattes sortent, c’est donc le soir qu’il faut fermer la cantine.' },
        { t: 'Chaque semaine', x: 'Passez l’aspirateur derrière la plaque et sous le grille-pain, puis jetez le sac. Les miettes invisibles pèsent plus lourd que la vaisselle visible.' },
        { t: 'À chaque achat d’occasion', x: 'Demandez à voir l’arrière de l’appareil avant de payer. Une grille propre et des charnières nettes valent mieux qu’un rabais.' },
        { t: 'À chaque fuite', x: 'Signalez-la sans attendre au bailleur : une goutte régulière sous l’évier fournit toute l’eau dont une colonie a besoin.' },
        { t: 'Au changement de locataire', x: 'Profitez de la pièce vide pour contrôler les plinthes, refermer le tour des tuyaux et installer un piège témoin.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 5e (75005) : notre exterminateur se déplace aussi le week-end',
      paras: [
        'Toutes les situations ne se valent pas. Un insecte isolé peut attendre une photo et un avis ; des blattes sur les assiettes d’un restaurant, dans le lit d’un enfant ou en nombre en plein jour appellent une réponse rapide. Précisez le mot **urgence** dans votre message, nous le lisons en priorité.',
        'Un appel au **07 68 07 72 19** permet de fixer le créneau et le tarif. Le technicien quitte Saint-Maurice avec tout le nécessaire : appâts, appareil à vapeur, pulvérisateur, lampe et miroir. Indiquez le code, l’escalier et l’étage, car dans une cour du Quartier latin, trouver la bonne porte prend parfois plus de temps que le trajet du dernier kilomètre.',
      ],
    },
    mairieNote: 'Le traitement d’une cuisine privée n’est pas une mission de la mairie du 5e. Pour un appartement, voyez d’abord le **bailleur** ; pour une cave, une cour ou une gaine, le **syndic**. Si l’état de l’immeuble menace l’hygiène de ses occupants et que rien ne bouge, les services de la Ville de Paris peuvent être alertés par courrier.',
  },
}

export default fiche
