import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Conflans-Sainte-Honorine, refonte du 23/12/2026. Faits sur la ville : infos.py (Insee 78172), tableaux Insee RP 2023
// (15 970 logements, 8 315 maisons, 7 466 ménages installés depuis 10 ans ou plus, 4 856 résidences de 5 pièces ou plus, périodes
// d’achèvement, statut d’occupation) et dossier derat-blocs (article Wikipédia : confluent, plateau calcaire, inondations de la partie
// basse, carrières, gares, zones d’activités au nord, RD 48, rue de l’Ambassadeur).
// Limitrophe avec page souris : Saint-Germain-en-Laye (îles rattachées à Conflans, article Wikipédia de Saint-Germain). Poissy n’est pas citée.
// Écartés : chiffres amputés de l’article (surface des zones, altitude maximale), distances contradictoires, projet de port, canal, histoire du
// prieuré, présence de caves ou de rongeurs dans un lieu nommé.
const GEO = geo('78172', 'Conflans-Sainte-Honorine')
const WIKI_VILLE = wiki('Conflans-Sainte-Honorine', 'batellerie, confluent, plateau calcaire, inondations, carrières, gares, zones d’activités')
const INSEE_CSH = { label: 'Insee, dossier complet, Conflans-Sainte-Honorine (78172) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78172' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un sac de graines au fond du garage, une étagère que personne n’a déplacée depuis dix ans, un tuyau remplacé sans reboucher autour : à Conflans-Sainte-Honorine, la souris profite surtout de ce que l’on a cessé de regarder. Du quai aux rues du plateau, nous retrouvons son trajet, nous la capturons et nous fermons le trou qui l’a laissée entrer.',
  societe: {
    titre: 'Société de dératisation à Conflans-Sainte-Honorine (78700) : la souris des maisons que l’on garde longtemps',
    paras: [
      'Ici, on s’installe pour durer. L’Insee compte **14 934 ménages** à Conflans en 2023, et **la moitié** occupe le même logement depuis dix ans ou plus. Une adresse que l’on connaît par cœur a un défaut : on n’en voit plus les petites dégradations. Le joint du garage a durci, la grille du vide sanitaire s’est descellée, un artisan a percé un mur pour la fibre. Une souris n’a besoin que de **6 mm** environ pour passer, selon l’université de Californie. Notre travail consiste à refaire le tour de la maison avec un œil neuf.',
      'La commune réunit **36 958 habitants** sur **9,88 km²** (Insee), là où l’Oise rejoint la Seine. Son relief tient en deux étages : une partie basse, le long de l’eau, et un plateau calcaire qui la domine d’une trentaine de mètres (Wikipédia). Entre les deux, des maisons bâties dans la pente. Notre **société de dératisation** ne cherche pas la souris au même endroit selon que l’on habite un rez-de-chaussée de quai, un pavillon du haut ou une péniche. Le traitement change aussi : pièges au garage, plaques dans une cuisine, postes fermés à clé quand une colonie s’est formée.',
      'Le dératiseur qui se déplace est titulaire du **Certibiocide**. Il part de Saint-Maurice, dans le Val-de-Marne, en semaine comme le week-end, et peut venir en soirée. Vous avez vu un animal plus gros, ou un trou de belle taille au pied d’un talus de berge ? Il s’agit peut-être d’un rat, et la bonne page est [dératisation à Conflans-Sainte-Honorine](/deratisation/conflans-sainte-honorine). Des petites bêtes brunes qui courent sous l’évier relèvent, elles, de la page [cafards à Conflans](/cafards/conflans-sainte-honorine).',
    ],
  },
  chiffres: [
    { valeur: '7 466 ménages', texte: 'habitent leur logement conflanais depuis dix ans ou plus, soit 50,0 % (Insee, 2023). Ce chiffre parle d’ancienneté, pas de souris : il rappelle seulement qu’un tour complet des murs s’impose de temps en temps.', source: INSEE_CSH },
    { valeur: '4 856 logements', texte: 'ont cinq pièces ou plus, près d’une résidence principale sur trois (Insee, 2023). Plus il y a de pièces, plus il faut de méthode pour trouver celle où l’animal a son nid.', source: INSEE_CSH },
    { valeur: '9 mètres', texte: 'c’est la distance que la souris dépasse rarement autour de son nid (université de Californie). Dans une grande maison, les crottes les plus denses désignent donc la bonne pièce.', source: UC_IPM_SOURIS },
    { valeur: '50 à 75 crottes', texte: 'par jour pour une seule souris (université du Nebraska). Une étagère nettoyée la veille et de nouveau salie le matin prouve que l’animal est toujours là.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Conflans-Sainte-Honorine : monter de la Seine au plateau, avec cinq arrêts',
    intro: 'La ville s’est développée au bord du fleuve avant de gagner les hauteurs. Nous suivons le même ordre. À chaque niveau, la question reste identique : par où un animal épais comme un crayon peut-il entrer ? La réponse, elle, varie avec la pente et l’âge des murs.',
    zones: [
      {
        nom: 'Le quai des Martyrs-de-la-Résistance et ses façades basses',
        texte: 'Des maisons aux toits de tuiles, une haie, une grille, et le coteau juste derrière : une maison ainsi placée peut recevoir la rue d’un côté et la terre de l’autre. Le mur arrière, s’il est adossé à la pente, est celui que l’on inspecte le moins. Nous y cherchons un joint creusé, une évacuation mal rebouchée, une grille d’aération tordue. La partie basse de la ville connaît aussi des **inondations périodiques**, peu désastreuses d’après Wikipédia. Après une montée des eaux, il faut revoir les seuils et les bas de porte, car un bois gonflé puis séché ne ferme plus comme avant.',
        photo: photoVille('conflans-sainte-honorine', 'maisons-quai.jpg', 'Maisons anciennes aux toits de tuiles derrière une haie et une grille, au pied du coteau, à Conflans-Sainte-Honorine', 'Au pied du coteau, une haie, un muret et une grille : pour contrôler une maison ainsi placée, nous regardons la façade **et** le mur tourné vers la pente.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_(78),_quai_des_Martyrs_de_la_R%C3%A9sistance_2.jpg'),
      },
      {
        nom: 'Les péniches habitées, face au vieux bourg',
        texte: 'Conflans est la principale ville française de la batellerie (Wikipédia), et l’on y vit aussi sur l’eau. Dans une **péniche habitée**, tout est compact : la réserve d’épicerie touche la cloison, l’isolant court derrière les habillages, les câbles passent dans des coffrages. Une souris montée à bord avec un carton ou un sac de croquettes y trouve de quoi faire un nid sans aller loin. Nous démontons ce qui peut l’être, nous plaçons des pièges mécaniques dans les fonds accessibles et nous contrôlons les ouvertures de coque et de pont qui servent au passage des tuyaux et des câbles, sans jamais toucher à ce qui assure l’étanchéité.',
        photo: photoVille('conflans-sainte-honorine', 'centre-historique.jpg', 'Le centre historique de Conflans-Sainte-Honorine vu de la Seine, péniches à quai, maisons étagées, tour Montjoie et clocher', 'Péniches au premier plan, maisons en gradins derrière : deux façons d’habiter Conflans, et deux inspections qui ne se ressemblent pas.', 'Alexandrin', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Centre_historique_de_Conflans-Sainte-Honorine.Yvelines.France.jpg'),
      },
      {
        nom: 'Les murs de soutènement sous les remparts',
        texte: 'Entre le quai et le plateau, la pierre retient la terre. Les **remparts sud** en donnent une bonne image : un grand mur calcaire, des baies murées, des plantes qui poussent dans les joints. Une maison appuyée sur un mur de ce genre peut avoir une pièce à demi enterrée, une buanderie ou un cellier où le doublage cache la maçonnerie. L’espace entre la pierre et la plaque de plâtre sert alors de couloir. Notre technicien écoute, sonde le bas des cloisons et place le matériel aux deux sorties du passage plutôt qu’au milieu de la pièce.',
        photo: photoVille('conflans-sainte-honorine', 'remparts.jpg', 'Les remparts sud de Conflans-Sainte-Honorine, mur de pierre percé d’arcades et couvert de végétation', 'Les **remparts sud** et leurs plantes logées entre les pierres : dans le mur d’une habitation, un joint aussi creusé doit être repris au mortier.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_remparts_sud_1.jpg'),
      },
      {
        nom: 'Fin-d’Oise, autour des deux gares',
        texte: 'La Fin-d’Oise a gardé son nom de hameau et gagné deux gares, une haute et une basse, reliées par une passerelle et des escaliers. Le RER A et les lignes J et L y passent. Dans ce secteur, nous sommes attentifs aux logements qui partagent quelque chose : une gaine, un local à vélos, un mur de garage. Une souris entendue chez l’un peut avoir son nid chez l’autre. Demandez donc aux voisins s’ils ont remarqué des traces : le traitement du passage commun peut alors être organisé en même temps que celui du logement.',
        photo: photoVille('conflans-sainte-honorine', 'fin-d-oise.jpg', 'Le bâtiment de la gare de Conflans-Fin-d’Oise', 'La gare de **Conflans-Fin-d’Oise** : un repère commode pour nous indiquer votre adresse au téléphone et préparer la visite.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Conflans_Gare_Fin_d%27Oise1.jpg'),
      },
      {
        nom: 'Le plateau et ses rues d’habitation, loin du quai',
        texte: 'Une carte postale de **1906** montre l’hôtel de ville bordé de rangées de cultures. Le décor a bien changé : **59 %** des résidences principales de la commune datent des années **1946 à 1990** (Insee, 2023). Pavillons et petits immeubles de cette période approchent ou dépassent la quarantaine. À cet âge, une porte de garage peut avoir pris du jeu, un fourreau électrique s’être déchaussé, une dalle avoir travaillé. Dans une maison du plateau, nous ouvrons d’abord le garage, la buanderie et la trappe du vide sanitaire, avant de monter vers la cuisine.',
        photo: photoVille('conflans-sainte-honorine', 'mairie-1906.jpg', 'Carte postale ancienne de l’hôtel de ville de Conflans-Sainte-Honorine, avec son campanile, entouré de rangées de cultures', 'L’hôtel de ville en **1906**, des cultures à ses côtés : la ville s’est étendue depuis, et chaque maison a apporté son garage, ses tuyaux et ses aérations à surveiller.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine.H%C3%B4tel_de_ville.1906.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une souris à Conflans-Sainte-Honorine : ce que racontent le garage, le cellier et la cuisine',
    intro: 'Vous ne la croiserez peut-être jamais. La souris sort surtout après la tombée de la nuit et juste avant l’aube, d’après l’université du Nebraska. Une ville entourée d’eau fait penser au rat dès le premier bruit : vérifiez avant de conclure, car le traitement, la taille des pièges et les accès à fermer n’ont rien de commun.',
    items: [
      {
        nom: 'L’animal : plus de queue que de corps',
        texte: 'La souris domestique mesure **13 à 18 cm** au total, et sa queue en représente **7,5 à 10** (université de Californie). Côté poids, Wikipédia donne **11 à 30 g**. Un rongeur lourd, au museau épais, avec une queue plus courte que le corps, sort de ce portrait. Si vous l’avez filmé, même mal, envoyez la vidéo. Et pour comparer tranquillement : [rat ou souris, comment les reconnaître](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Vue de dessus, la **souris domestique** paraît tout en longueur : grandes oreilles, corps fin, queue presque nue.' },
      },
      {
        nom: 'Ses crottes : un pointillé le long du mur',
        texte: 'Des grains sombres de **3 à 6 mm**, éparpillés plutôt que groupés, dessinent le trajet habituel (université du Nebraska). Au garage, regardez sous l’étagère du bas et derrière le congélateur. Ne balayez pas : la souris figure parmi les rongeurs **réservoirs de la leptospirose** (Santé publique France). L’université de Californie cite également la salmonellose et la chorioméningite lymphocytaire parmi les maladies liées à cet animal.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : photographiez les vôtres de la même façon, avec un repère de taille, avant de nous écrire.' },
      },
      {
        nom: 'Ses réserves : le fond d’un placard oublié',
        texte: 'Un paquet de riz qui se vide tout seul, une boîte de biscuits percée dans l’angle, une **odeur de musc** : la visiteuse mange sur place ou emporte. Son nid n’est pas loin, fait de fibres déchiquetées, papier, isolant ou tissu. Dans une maison occupée depuis longtemps, il se trouve parfois dans une valise, une boîte de décorations ou un vieux duvet. Pour gérer l’attente côté cuisine, lisez [que faire d’une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **angle de placard** marqué par les passages : la cloison du fond cache peut-être le trou, il faut vider l’étagère pour le voir.' },
      },
      {
        nom: 'Son entrée : un interstice de 6 mm',
        texte: 'Une aération, le tour d’un tuyau, le coin d’une porte basculante : l’entrée n’a rien de spectaculaire. Au-delà de **6 mm**, tout doit être fermé avec un matériau dur. L’université du Nebraska recommande le mortier, le treillis de cuivre, la fibre d’inox ou un grillage à mailles de 6 mm. Méfiez-vous de la paille de fer, qui rouille, surtout dans une partie de la ville où l’air est humide.',
        photo: { ...PH_FENTE, legende: 'Entre une pierre et une façade, une **fente** suffit à une petite souris : le tour de votre maison en compte peut-être deux ou trois comme celle-ci.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris à Conflans-Sainte-Honorine ? Deux rivières, un sol calcaire et des garages pleins',
    paras: [
      'Le nom de la ville vient du latin « confluens », la réunion de deux cours d’eau. On soupçonne donc l’eau dès qu’un rongeur apparaît. Pour la souris, c’est une fausse piste : l’humidité de sa nourriture lui suffit, elle n’a pas besoin de boire (université de Californie). La Seine et l’Oise jouent un rôle indirect, par l’humidité qui abîme les bois et les joints des maisons basses. Celui qui aime vraiment les berges, c’est le rat.',
      'Conflans est aussi une ville de **maisons** : **8 315** en 2023, soit **52,1 %** des logements (Insee). Une maison possède jusqu’à quatre façades, un toit et parfois une cave. Elle se défend moins facilement qu’un appartement au troisième étage. Elle offre en échange un avantage : une seule famille décide, et tous les accès peuvent être contrôlés au cours de la même visite, du vide sanitaire aux combles.',
      'Le sous-sol a longtemps fourni de la pierre. Sous le Second Empire, un banc de calcaire de qualité y était exploité, et une ancienne carrière a servi ensuite de champignonnière, fermée depuis (Wikipédia). Cela ne veut pas dire que des galeries passent sous votre salon. Mais, si votre cave est taillée dans la roche ou bâtie contre elle, la limite entre le mur et le sol mérite un examen à la lampe, car un doublage posé devant une paroi irrégulière laisse des vides.',
      'Dernier facteur, le plus ordinaire : la réserve. Croquettes, graines pour les oiseaux, pommes rangées pour l’hiver, cartons de jouets, tout finit au garage. Une souris dehors vit moins d’un an, contre deux à trois ans à l’abri (Wikipédia). Un garage fourni la fait donc changer de catégorie. C’est pourquoi notre traitement s’accompagne toujours d’un conseil de rangement, simple et précis, pour chaque pièce visitée.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Conflans-Sainte-Honorine (78700) : de la première photo au dernier trou bouché',
    etapes: [
      { t: 'Racontez-nous la maison', x: 'Combien de niveaux, un garage accolé ou non, une cave, des travaux récents : ces détails comptent autant que la photo des crottes. Envoyez le tout par WhatsApp ou appelez le **07 68 07 72 19**. Le traitement d’un appartement commence **dès 120 € TTC** ; une maison, une péniche habitée ou un commerce reçoit un devis gratuit ([voir les tarifs](/tarifs/deratisation)).' },
      { t: 'Nous remontons la piste', x: 'La visite part de la trace la plus fraîche. Notre technicien cherche les crottes, les marques de dents et les passages, puis élargit aux pièces voisines. Dans une grande maison, il élimine les zones propres une à une, ce qui évite de disperser du matériel partout.' },
      { t: 'Nous capturons', x: 'Pièges mécaniques ou connectés, posés par paires et espacés de **3 mètres** au plus ; plaques engluées contre le mur, sur les passages étroits ; appât professionnel enfermé dans un **poste à clé** si le foyer est installé. Vous ne voulez pas de raticide ? Le [piège multicapture Ekomille](/services/deratisation-ecologique) permet de s’en passer.' },
      { t: 'Nous fermons la maison', x: 'Une fois les captures terminées, les ouvertures repérées sont rebouchées, chacune avec le matériau adapté au support. Un contrôle a lieu, puis un second passage selon ce que prévoit le devis. Vous recevez une attestation, et la **garantie d’un an** prend effet.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Conflans-Sainte-Honorine (78700) : cinq situations types et nos réponses',
    cas: [
      { t: 'Situation type : le pavillon habité depuis vingt ans', x: 'Le garage sert de réserve, d’atelier et de débarras. Les crottes sont partout, donc nulle part en particulier. On commence par dégager une bande de cinquante centimètres le long des murs, on pose les pièges, et les prises des premières nuits indiquent le bon côté. Le bas de la porte basculante est remplacé ou garni en dernier.' },
      { t: 'Situation type : la maison adossée au coteau', x: 'Des grattements derrière le doublage de la pièce du bas, rien dans la cuisine. Le vide entre la roche et la cloison sert de passage. Nous travaillons aux extrémités, par une trappe ou une prise déposée, courant coupé, puis nous fermons le tour des canalisations avec du mortier et de la fibre d’inox.' },
      { t: 'Situation type : la péniche habitée', x: 'Une souris signalée dans la cambuse, un paquet de pâtes ouvert. On choisit le piégeage mécanique, sans appât libre à bord, avec un repérage des coffrages et des soutes accessibles. Côté quai, on supprime ce qui attend sur la berge : sacs, cartons, bois.' },
      { t: 'Situation type : l’appartement près d’une gare', x: 'La trace est sous l’évier, autour de la descente d’eau. Les plaques engluées sont glissées derrière la plinthe du meuble, le tour du tuyau est refermé, et l’on prévient le syndic, car la gaine continue chez les voisins. Un traitement limité à un seul logement déplacerait le problème d’un étage.' },
      { t: 'Situation type : le commerce d’alimentation', x: 'Une réserve étroite, des livraisons tôt le matin, une porte arrière qui reste ouverte. Le règlement (CE) 852/2004 demande aux exploitants alimentaires des procédures de lutte contre les nuisibles. Nous plaçons des dispositifs fermés, loin des denrées, et remettons une attestation à conserver pour un contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Conflans-Sainte-Honorine : propriétaire, bailleur ou syndic, qui règle l’intervention ?',
    paras: [
      'Dans **61,1 %** des résidences principales, l’occupant est propriétaire (Insee, 2023) : il décide, il paie, il peut faire reboucher dans la foulée. En maison individuelle, personne d’autre n’intervient. Un propriétaire qui vend a tout intérêt à garder l’attestation et la liste des accès fermés, deux papiers utiles à montrer à l’acheteur.',
      'Pour les **37,3 %** de locataires, la loi du 6 juillet 1989 (article 6) prévoit que le logement soit remis exempt de toute infestation d’espèces nuisibles et parasites. Service-public.fr rattache cette exigence au logement décent. Le réflexe utile : un écrit daté au bailleur, avec photos des crottes et des trous. Si la réponse tarde ou si l’origine est contestée, l’**ADIL** ou un conciliateur de justice peut vous conseiller sans que le ton monte.',
      'En copropriété, la cave, le hall et les gaines dépendent du syndic. La dératisation des parties communes fait partie des charges récupérables auprès des locataires (service-public.fr). Le plus simple est de signaler ensemble : trois courriers décrivant les mêmes traces à trois étages pèsent davantage qu’un appel isolé. Notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) aide à préparer cette demande.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les souris à Conflans-Sainte-Honorine ?', a: 'Le prix démarre **dès 120 € TTC** pour un appartement. Une maison avec garage et cave, une péniche ou un local professionnel est chiffré sur devis, gratuit, d’après vos photos ou une visite. Les éléments qui font varier la somme sont détaillés sur la page [tarifs de dératisation](/tarifs/deratisation).' },
    { q: 'Traitez-vous les péniches habitées amarrées à Conflans ?', a: 'Oui, les péniches habitées font partie des lieux que nous traitons. Dites-nous quand vous êtes à bord, comment on y accède et où se trouvent la cuisine et les soutes. Nous privilégions les pièges et les dispositifs fermés, et nous ne perçons ni ne bouchons rien qui touche à l’étanchéité.' },
    { q: 'Ma maison du quai a eu de l’eau dans la cave : les souris vont-elles arriver ?', a: 'Pas à cause de l’eau elle-même, dont la souris n’a pas besoin pour vivre. En revanche, une porte déformée, un joint lessivé ou une grille déplacée peuvent lui ouvrir un passage. Une fois la cave sèche, contrôlez ces trois points et ne stockez rien à même le sol pendant le nettoyage.' },
    { q: 'J’ai monté toutes mes réserves à l’étage par peur d’une crue : bonne idée ?', a: 'Oui pour l’eau, à condition de fermer les contenants. Des provisions déplacées en sacs ouverts installent la nourriture près des chambres. Choisissez des boîtes en métal ou en verre, évitez les cartons, et redescendez ce qui n’a plus rien à faire là-haut dès que possible.' },
    { q: 'Nous vivons dans la même maison du plateau depuis vingt ans, pourquoi des souris maintenant ?', a: 'Parce qu’une ouverture est apparue ou qu’une nourriture nouvelle l’attire. Cherchez ce qui a changé ces derniers mois : chaudière remplacée, fibre installée, porte de garage déréglée, chien adopté avec ses croquettes. La réponse se trouve en général dans cette liste, et notre visite sert à la confirmer.' },
    { q: 'Les anciennes carrières de Conflans amènent-elles des souris sous les maisons ?', a: 'Rien ne permet de l’affirmer. La ville a bien exploité son calcaire autrefois, mais une souris s’éloigne peu de son nid et choisit la proximité de la nourriture. Regardez plutôt votre cave : fissure au pied du mur, tuyau traversant, soupirail sans grille. Ce sont des accès vérifiables et réparables.' },
    { q: 'Une souris peut-elle vivre dans le compartiment moteur d’une voiture garée au sous-sol ?', a: 'Oui, si la voiture roule peu : la mousse isolante fournit le nid, et les gaines sont à portée de dents. Traitez le garage, éloignez les sacs de graines du véhicule et faites vérifier le faisceau par un garagiste avant de reprendre la route, car des fils rongés peuvent provoquer un incendie.' },
    { q: 'J’entends gratter chez mon voisin de Fin-d’Oise, dois-je agir chez moi ?', a: 'Vérifiez au moins le mur commun : pied de cloison, prises, passage des tuyaux, garage mitoyen. Sans crottes ni emballage percé, un contrôle à la lampe suffit pour l’instant. S’il y a des traces des deux côtés, un traitement commun sera plus efficace que deux visites séparées.' },
    { q: 'Un vieux mur de pierre au fond du jardin est-il un nid à souris ?', a: 'Il peut offrir des cavités, mais un nid dehors ne pose problème que si la maison est ouverte. Inutile de tout rejointoyer. Dégagez un mètre de sol nu contre la façade, éloignez le bois de chauffage et concentrez les réparations sur la maison.' },
    { q: 'Quel budget de temps prévoir pour vider mon garage avant votre venue ?', a: 'Aucun grand déménagement n’est nécessaire. Libérez l’accès aux murs, au moins sur un côté, ainsi que le bas de la porte et le tableau électrique. Laissez en place les cartons déjà rongés et signalez-les : ils nous montrent où l’animal s’arrête. Le tri se fera ensuite, gants aux mains.' },
    { q: 'Les souris rongent-elles l’isolant des combles ?', a: 'Elles le déchirent surtout pour garnir leur nid. Des touffes déplacées, des tunnels dans la laine et des crottes sur le pare-vapeur en sont les signes. Montez avec un masque et des gants, sans remuer l’isolant, prenez une photo, puis refermez la trappe et appelez-nous.' },
    { q: 'Est-il utile de relâcher une souris au bord de la Seine ?', a: 'Non : l’université de Californie signale qu’une souris libérée jusqu’à **800 mètres** environ peut revenir. Et si elle ne revient pas, elle cherchera un autre bâtiment. Un traitement par pièges et un trou bouché règlent la question chez vous.' },
    { q: 'Combien de petits une souris peut-elle avoir en un an ?', a: 'L’université de Californie compte **cinq à dix portées** par an, de cinq ou six petits en moyenne, après une gestation de 18 à 21 jours. Les jeunes sont adultes vers cinq ou six semaines. Une souris aperçue au début de l’automne peut donc avoir une descendance avant la fin de l’hiver.' },
    { q: 'Ma souris saute-t-elle jusqu’au plan de travail ?', a: 'Son saut atteint **25 cm** environ d’après l’université du Nebraska. C’est moins qu’un plan de travail, mais elle passe par l’arrière des meubles, les tuyaux ou un torchon qui pend. Des crottes près du grille-pain indiquent qu’il faut inspecter le mur derrière les éléments bas.' },
    { q: 'Comment nettoyer un garage après des souris ?', a: 'Porte ouverte pendant **30 minutes**, gants enfilés, puis eau de Javel diluée à raison d’un volume pour neuf volumes d’eau. Laissez agir cinq minutes et essuyez avec du papier jetable. Les CDC américains déconseillent le balai et l’aspirateur sur des crottes sèches, qui mettent des poussières dans l’air.' },
    { q: 'Où poser un piège en attendant le technicien ?', a: 'Contre un mur, là où se trouvent les crottes, jamais au milieu du garage. Mettez-en deux côte à côte plutôt qu’un seul, hors de portée d’un enfant ou d’un animal. Notre guide [où poser un piège à souris](/blog/ou-poser-piege-a-souris) montre les emplacements à choisir et ceux à éviter.' },
    { q: 'Que faire si la souris est coincée dans une cloison ?', a: 'N’ouvrez pas le mur au hasard et ne bouchez pas le trou tant qu’elle est vivante dedans. Repérez l’heure et l’endroit du bruit, puis cherchez la sortie la plus proche, près d’une prise ou d’une plinthe. L’article [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons) décrit la suite.' },
    { q: 'Peut-on vous appeler un dimanche à Conflans ?', a: 'Oui, nous travaillons sept jours sur sept, soirées comprises. Expliquez ce qui en fait une urgence : bébé dans la pièce, câble à nu, commerce qui ouvre le lendemain. Nous vous indiquons alors le premier créneau disponible et ce que vous pouvez faire avant notre arrivée.' },
    { q: 'Dans quelles communes autour de Conflans traitez-vous les souris ?', a: 'Nous couvrons tout le département : voyez la page [souris dans les Yvelines](/souris/yvelines) et, juste au sud, celle de [Saint-Germain-en-Laye](/souris/saint-germain-en-laye). Conflans touche aussi le Val-d’Oise, avec Éragny et Herblay-sur-Seine : la page [souris dans le Val-d’Oise](/souris/val-d-oise) leur est destinée.' },
    { q: 'La garantie d’un an vaut-elle si je perce un mur après l’intervention ?', a: 'Elle couvre un retour de souris dans les pièces traitées pendant un an. Prévenez-nous si des travaux ont créé une ouverture : nous reviendrons voir par où l’animal est passé. Mieux vaut demander à l’artisan de sceller son passage au mortier avant de partir, c’est l’affaire de quelques minutes.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_CSH, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Conflans-Sainte-Honorine et les souris : l’indispensable avant de nous appeler',
      points: [
        '**Prix** : dès 120 € TTC l’appartement ; maison, péniche habitée et commerce sur [devis gratuit](/tarifs/deratisation).',
        '**À regarder d’abord** : le garage, la buanderie, puis le mur tourné vers la pente.',
        '**Trou suffisant** : environ 6 mm, la largeur d’un crayon.',
        '**Fausse piste** : la rivière. La souris n’a pas besoin de boire, elle vient pour vos réserves.',
        '**Matériel** : pièges par paires, plaques contre les murs, postes à clé, ou Ekomille sans raticide.',
        '**Après les captures** : rebouchage des accès, contrôle et attestation.',
        '**Garantie** : un an sur les pièces traitées.',
      ],
    },
    barometre: 'Les données de logement citées ici viennent du recensement 2023 de l’Insee : elles décrivent les habitations de Conflans, pas la présence de souris. Les informations sur l’animal sont tirées de publications universitaires et de Santé publique France. Notre méthode complète est présentée sur la page [traitement des souris](/services/souris).',
    interventionNote: 'Pour voir à quoi ressemble une capture réelle, avec photos, ouvrez le récit de notre passage dans un logement parisien : [une souris prise sur une plaque engluée](/blog/souris-plaque-engluee-paris-11). Le bâtiment est différent d’un pavillon conflanais, mais la logique reste la même, contre un mur et sur le trajet.',
    methodes: {
      titre: 'Pièges, plaques ou postes : quel équipement contre les souris à Conflans ?',
      intro: 'Une péniche, une cave humide et une chambre d’enfant n’acceptent pas les mêmes outils. Nous partons du lieu, puis de l’ampleur des traces, et seulement ensuite du matériel.',
      items: [
        { t: 'Le piège mécanique, pour les garages et les soutes', x: 'Il résiste à l’humidité et à la poussière. Deux pièges voisins valent mieux qu’un, car une souris qui évite le premier rencontre le second.' },
        { t: 'Le piège connecté, pour les pièces que l’on n’ouvre pas', x: 'Vide sanitaire, combles, cave éloignée : une alerte signale la prise. On n’ouvre la trappe que lorsqu’il y a une raison de le faire.' },
        { t: 'La plaque engluée, pour les bords de cuisine', x: 'Posée à plat contre la cloison, derrière une plinthe de meuble. Elle reste inaccessible aux enfants et ne va jamais dans une zone mouillée, où la colle perd son effet.' },
        { t: 'Le poste d’appâtage, pour une colonie installée', x: 'Le produit, destiné aux professionnels, est enfermé dans un boîtier verrouillé que seul le technicien ouvre. L’effet demande plusieurs jours.' },
        { t: 'L’Ekomille, pour ceux qui refusent les raticides', x: 'Ce [piège multicapture](/services/deratisation-ecologique) prend plusieurs animaux l’un après l’autre. Il convient aux dépendances et aux familles qui ont des poules, un chien ou un potager.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Conflans-Sainte-Honorine : six raisons de confier la maison à notre société de dératisation',
      items: [
        { t: 'Un regard extérieur', x: 'Après dix ans dans une maison, on ne remarque plus la grille cassée. Nous la cherchons, c’est notre métier.' },
        { t: 'L’habitude des lieux en pente', x: 'Mur enterré, rez-de-jardin, cave à demi creusée : l’inspection s’adapte au terrain, pas à un plan standard.' },
        { t: 'Des produits réservés aux certifiés', x: 'Chaque technicien possède le Certibiocide, exigé pour employer les biocides professionnels.' },
        { t: 'Un prix écrit avant de commencer', x: 'Le devis est gratuit et décrit ce qui sera fait, pièce par pièce.' },
        { t: 'Le trou traité comme la souris', x: 'Capturer sans reboucher revient à laisser la porte ouverte. Les deux font partie de la même intervention.' },
        { t: 'Une arrivée discrète', x: 'Si vous le demandez, nous venons avec un véhicule banalisé, sans inscription.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Conflans : les bons gestes et les mauvais',
      faire: [
        'Verser **croquettes et graines** dans des bidons fermés, dès ce soir.',
        'Noter **l’heure et l’endroit** des bruits sur un papier.',
        'Prendre en photo les **crottes** à côté d’une pièce ou d’un stylo.',
        'Dégager le **pied des murs** du garage sur au moins un côté.',
        'Chercher les **percements récents** : fibre, chaudière, climatisation.',
      ],
      eviter: [
        '**Balayer à sec** les crottes du garage ou des combles.',
        'Boucher le trou **pendant que la souris est à l’intérieur** du mur.',
        'Disperser des **sachets de raticide** derrière les meubles.',
        'Monter les **cartons rongés** du garage dans les chambres.',
        'Compter sur un **appareil à ultrasons** pour vider la maison.',
      ],
      note: 'Sur ce dernier point, l’université de Californie parle d’une utilité très limitée : [les ultrasons contre les rongeurs](/blog/ultrasons-anti-rongeurs-efficaces) reviennent en détail sur ces appareils.',
    },
    tarifsIntro: 'Le traitement d’un appartement commence dès 120 € TTC. À Conflans-Sainte-Honorine, où plus d’un logement sur deux est une maison, le devis dépend surtout du nombre de niveaux, du garage, de la cave et des ouvertures à refermer. Il est gratuit, sur photos ou sur place.',
    garantie: {
      titre: 'Un an de garantie contre le retour des souris à Conflans-Sainte-Honorine',
      paras: [
        'Pendant douze mois, une nouvelle souris dans une pièce traitée nous fait revenir. Nous comparons avec la première visite : un scellement a-t-il cédé, une porte a-t-elle bougé, un nouveau tuyau a-t-il été posé ? Le traitement reprend à partir de cette réponse.',
        'Le jardin, la berge et la rue restent des espaces ouverts où des rongeurs circuleront toujours. La garantie porte donc sur l’intérieur. Conservez le devis et l’attestation ensemble, ils indiquent les pièces concernées et les accès refermés.',
      ],
    },
    pros: {
      titre: 'Professionnels de Conflans-Sainte-Honorine : éviter la souris dans la réserve ou l’atelier',
      intro: 'Les zones d’activités de la commune se concentrent surtout au nord (Wikipédia), tandis que commerces et restaurants se partagent le reste de la ville. Pour eux, une souris coûte des marchandises et une réputation. Nous intervenons sur devis, à des horaires compatibles avec l’activité.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Inspection de la réserve, du local à déchets et de l’arrière des appareils. Dispositifs fermés, placés loin des denrées, et attestation pour l’hygiène.' },
        { t: 'Bureaux et locaux d’activité', x: 'La cuisine partagée et les tiroirs à goûter sont les premiers lieux visités. Nous traitons en dehors de la présence du personnel et refermons les passages de câbles.' },
        { t: 'Copropriétés et syndics', x: 'Caves, parkings, gaines : le traitement des parties communes est coordonné avec celui des logements signalés, sans quoi la souris change simplement d’étage.' },
        { t: 'Hôtels, foyers et Ehpad', x: 'Venue discrète, véhicule banalisé sur demande, matériel verrouillé hors de portée des résidents. L’office et la lingerie sont contrôlés avec les chambres concernées.' },
      ],
    },
    prevention: {
      titre: 'Tenir les souris hors d’une maison conflanaise : cinq habitudes faciles à garder',
      items: [
        { t: 'Le tour de la maison, crayon en main', x: 'Une fois par an, avant l’hiver, essayez de glisser un crayon dans chaque interstice du bas des murs. S’il entre, notez l’endroit et rebouchez.' },
        { t: 'Rien au sol dans le garage', x: 'Des étagères à vingt ou trente centimètres du sol et un peu écartées du mur rendent les crottes visibles tout de suite.' },
        { t: 'Un seul lieu pour les provisions', x: 'Regrouper croquettes, graines et conserves dans une armoire fermée vaut mieux que quatre réserves dispersées.' },
        { t: 'Le bois loin de la façade', x: 'Un tas de bûches appuyé contre la maison offre une cachette et une échelle. Déplacez-le de quelques mètres.' },
        { t: 'Une consigne aux artisans', x: 'Tout passage de tuyau ou de câble doit être scellé le jour des travaux. Demandez-le dès le devis, et vérifiez le résultat avant leur départ.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Conflans-Sainte-Honorine (78700) : quand il ne faut pas attendre lundi',
      paras: [
        'Un câble dénudé dans le garage, une souris dans la chambre d’un nourrisson, un commerce de bouche à la veille de l’ouverture : voilà ce que nous appelons une **urgence**. Coupez le circuit électrique touché, fermez la pièce, glissez un linge sous la porte. Ne tentez pas d’attraper l’animal à la main.',
        'Composez ensuite le **07 68 07 72 19** ou écrivez sur WhatsApp, même le soir ou le dimanche. Précisez si vous êtes sur le quai, dans la pente, sur le plateau ou à bord. Avec deux photos et la liste des pièces touchées, notre exterminateur prépare le matériel et peut engager le traitement dès son arrivée.',
      ],
    },
    mairieNote: 'Un terrain laissé à l’abandon ou un local vide attire des rongeurs près de chez vous, à Conflans-Sainte-Honorine ? Écrivez d’abord au propriétaire, avec photos et date. Si rien ne bouge, signalez la situation à la mairie, qui veille à la salubrité dans la commune. L’intérieur des propriétés privées reste à la charge de leurs occupants ou de leurs bailleurs.',
  },
}
export default fiche
