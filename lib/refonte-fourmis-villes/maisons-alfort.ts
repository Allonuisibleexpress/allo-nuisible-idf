// Fourmis à Maisons-Alfort : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/maisons-alfort.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94046', 'Maisons-Alfort')
const WIKI_VILLE = wiki('Maisons-Alfort', 'plaine de Créteil, Marne, limites et communes voisines, RN19, quartiers, transports, histoire agricole, climat, logement social')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Dans un pavillon de Charentonneau, une colonne noire quitte le potager pour rejoindre le carrelage de la cuisine ; dans un immeuble chauffé des années 1970, de toutes petites fourmis blondes réapparaissent chaque hiver ; près de la Marne, le pied d’une pergola laisse tomber une poudre de sciure. Maisons-Alfort réunit ces trois scénarios sur une même plaine : notre premier travail consiste à dire lequel est le vôtre.',
  societe: {
    titre: 'Société de désinsectisation à Maisons-Alfort (94700) : des fourmis entre la Marne, les pavillons et les résidences',
    paras: [
      'Maisons-Alfort réunit **56 799 Maisonnais** sur **5,35 km²**, soit **10 621 habitants au km²** selon l’Insee. Son territoire forme un triangle sur la **plaine de Créteil**, basse et sans relief, entre deux rivières : au nord la **Marne**, à l’ouest les rails du RER D, au-delà desquels Alfortville s’est détachée de la commune en 1885, et Créteil au sud-est. L’ancienne **RN19** (avenue du Général-Leclerc) partage la ville : pavillons et berges côté est ; côté ouest, mairie, cimetière, fort de Charenton, École vétérinaire et grands ensembles.',
      'Cette ligne de partage se retrouve dans nos appels. Côté est, la fourmi arrive en général du jardin, de la terrasse ou de la plate-bande, et la colonie vit dehors. Côté ouest, dans un immeuble chauffé, une fourmi minuscule qui s’obstine en décembre peut vivre dans les cloisons, mais elle peut aussi grimper d’un balcon fleuri. Notre **société de désinsectisation** ne devine pas, elle vérifie : espèce, point d’entrée, emplacement probable du nid. Le choix de l’appât et l’étendue du traitement en découlent.',
      'Notre base de **Saint-Maurice** touche Maisons-Alfort : il suffit de franchir la Marne, et nos techniciens sont sur place en semaine, en soirée ou le week-end. Autres nuisibles traités ici : [punaises de lit](/punaises-de-lit/maisons-alfort), [puces](/puces/maisons-alfort), [souris](/souris/maisons-alfort), [cafards](/cafards/maisons-alfort), [anthrènes](/anthrenes/maisons-alfort), [frelons](/destruction-nid-frelon/maisons-alfort) et, contre les rats, la [dératisation à Maisons-Alfort](/deratisation/maisons-alfort).',
    ],
  },
  chiffres: [
    { valeur: '10 621 hab/km²', texte: 'à Maisons-Alfort, d’après l’Insee : pavillons mitoyens et immeubles serrés, où une même colonie peut ravitailler deux maisons voisines ou plusieurs appartements d’une cage d’escalier.', source: GEO },
    { valeur: '19 mm', texte: 'environ, la longueur d’une reine de fourmi charpentière, qui s’envole surtout en mai et juin. Ses ouvrières, de 7 à 15 mm, creusent le bois mouillé : pergolas et abris des jardins proches de la Marne sont à surveiller.', source: WIKI_CAMPONOTUS },
    { valeur: '5 à 10 jours', texte: 'suffisent en général, selon l’université de Californie, pour qu’un appât fasse nettement reculer les fourmis. Faire disparaître toute la colonie peut réclamer plusieurs semaines : c’est la reine qu’il faut atteindre.', source: UC_IPM_FOURMIS },
    { valeur: '1,5 à 2,5 mm', texte: 'pour l’ouvrière blonde de la fourmi pharaon, espèce qui passe toute sa vie sous un toit chauffé. Une piste qui ne faiblit pas en plein hiver dans un immeuble des années 1970 doit la faire envisager.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Maisons-Alfort : de l’île de Charentonneau au Vert-de-Maisons, cinq terrains',
    intro: 'Alfort, le centre, Liberté-Vert-de-Maisons, Hector-Berlioz, les Juilliottes, les Planètes et Charentonneau : la ville compte sept quartiers. De part et d’autre de l’ancienne RN19, les fourmis ne trouvent ni les mêmes sols ni les mêmes bâtiments. Cinq secteurs, cinq manières de mener le traitement.',
    zones: [
      {
        nom: 'L’île de Charentonneau et les berges de la Marne',
        texte: 'Au nord-est, l’**île de Charentonneau** et son **parc du Moulin Brûlé** prolongent les berges boisées de la Marne. Pelouses, terre fraîche, arbres : les colonies de Lasius y prospèrent sans inconvénient. Le souci commence dans les jardins riverains, quand une clôture, un abri ou une pergola en bois garde l’humidité du fleuve à sa base. La charpentière creuse ce bois ramolli ; la fourmi noire, elle, suit la haie jusqu’à la baie vitrée.',
        photo: photoVille('maisons-alfort', 'moulin-brule-ile-charentonneau.jpg', 'Pelouses et arbres du parc du Moulin Brûlé, sur l’île de Charentonneau, à Maisons-Alfort', 'Entre les bras de la Marne, le **Moulin Brûlé** : tout bois de jardin qui reste mouillé près de l’eau devient une cible pour la charpentière.', 'thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons-Alfort_France_Le_parc_du_Moulin_Br%C3%BBl%C3%A9_sur_l%27Ile_de_Charentonneau.jpg'),
      },
      {
        nom: 'Charentonneau, les Planètes et les rues de pavillons mitoyens',
        texte: 'À l’est de la RN19, **Charentonneau** et **les Planètes** sont des quartiers de maisons à jardin, nés en partie du lotissement d’anciens domaines. Maisons accolées, terrasses dallées, vérandas, vides sanitaires : une colonie installée sous une dalle commune ou au pied d’un mur mitoyen ravitaille parfois les deux cuisines. Traiter un seul côté de la clôture ne règle alors rien ; mieux vaut prévenir le voisin et poser l’appât des deux côtés.',
        photo: photoVille('maisons-alfort', 'pavillons-avenue-gambetta.jpg', 'Maisons accolées à toits de tuiles et volets roulants, avenue Gambetta, Maisons-Alfort', 'Avenue Gambetta, des **maisons accolées** : sous un mur commun, un seul nid peut nourrir deux foyers.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_48_Avenue_Gambetta_-_Maisons-Alfort_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Alfort, l’École vétérinaire et le carrefour des bus',
        texte: 'Autour de l’**École vétérinaire** et de la station de la **ligne 8** qui porte son nom, Alfort concentre commerces, restaurants, immeubles anciens et un nœud de lignes de bus, dont plusieurs ont ici leur terminus. Dans une boulangerie, une supérette ou une cuisine de restaurant, la fourmi noire entre par la cour ou le soupirail, attirée par le sucre. Les grands bâtiments chauffés en continu, eux, sont le cadre où l’on sait reconnaître la pharaon.',
        photo: photoVille('maisons-alfort', 'ecole-veterinaire.jpg', 'Cour pavée et façade du bâtiment Blin, à l’École vétérinaire d’Alfort', 'La **cour de l’École vétérinaire d’Alfort** : alentour, commerces et restaurants demandent un traitement anti-fourmis discret, mené hors des heures de service.', 'Thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecole_v%C3%A9t%C3%A9rinaire_de_Maisons-Alfort_b%C3%A2timent_Blin.JPG'),
      },
      {
        nom: 'Le centre, la mairie et le Vieux Maisons',
        texte: 'Le centre s’organise autour de l’**hôtel de ville** de style Louis XIII et de l’**église Saint-Rémi**, vers laquelle filait autrefois la route principale, sans doute une ancienne voie romaine. Le **Vieux Maisons**, ancien quartier industriel, garde des immeubles anciens, des caves et des cours intérieures. Une marche de cave qui pourrit ou un dormant de fenêtre fendu sur cour : la charpentière n’en demande pas plus. Dans les cours pavées, ce sont plutôt les fourmis des gazons qui remontent par les joints.',
        photo: photoVille('maisons-alfort', 'hotel-de-ville.jpg', 'Façade de la mairie de Maisons-Alfort, de style Louis XIII', 'La **mairie**, de style Louis XIII : autour, maisons et immeubles anciens dont nous visitons d’abord les caves et les boiseries.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Maisons-Alfort_(FR94)_-_2021-03-05_-_2.jpg'),
      },
      {
        nom: 'Liberté-Vert-de-Maisons : tours, caillebotis et anciens maraîchers',
        texte: 'À l’ouest, le long du **RER D**, le quartier **Liberté-Vert-de-Maisons** occupe d’anciennes terres maraîchères loties après la Première Guerre mondiale ; un parc y a été aménagé en 2005 à la place d’une ancienne imprimerie, et la gare du Vert de Maisons doit accueillir la ligne 15. Au parc Liberté, un chemin de caillebotis en bois serpente entre les pelouses, avec des tours à l’horizon. Sous des planches posées au sol, Tetramorium et Lasius trouvent abri ; dans les tours chauffées, la question de la pharaon se pose en hiver.',
        photo: photoVille('maisons-alfort', 'parc-liberte-allee.jpg', 'Caillebotis de bois entre deux pelouses du parc Liberté, tours en arrière-plan, Maisons-Alfort', 'Le **caillebotis du parc Liberté** et les tours au fond : sous les planches posées au sol, les fourmis des gazons trouvent un abri, exactement comme sous une terrasse en bois de jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Libert%C3%A9_-_Maisons-Alfort_(FR94)_-_2021-02-25_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Maisons-Alfort : identifier l’espèce, première étape du traitement',
    intro: 'Une fourmi des pavillons de Charentonneau et une fourmi des immeubles de l’ouest n’ont parfois rien en commun, sinon le nom. Avant d’acheter un produit, comparez la vôtre à ces quatre portraits, une pièce de monnaie posée à côté : taille et couleur orientent déjà le diagnostic, que nous confirmons ensuite sur photo.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Brun sombre, l’ouvrière fait **3 à 5 mm**. Son nid, creusé dans la terre d’une pelouse, d’une plate-bande, d’un potager ou sous une dalle, réunit **5 000 à 15 000 fourmis** suivant la période de l’année. La reine a une longévité étonnante : environ **20 ans** dans la nature, **28 ans et 8 mois** au record de laboratoire. C’est la fourmi des colonnes qui entrent dans les cuisines de plain-pied, au printemps et en été.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, hôte des potagers et des terrasses des pavillons de Charentonneau et des Planètes.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Une ouvrière blonde, presque translucide, de **1,5 à 2,5 mm**. On ne la trouve pas au jardin : ses colonies restent douze mois sur douze dans des **bâtiments chauffés** (immeubles, résidences, hôpitaux) et nichent dans les cloisons, derrière les plinthes et près des points d’eau. Un insecticide en bombe tue quelques ouvrières sans détruire la colonie ; il faut un gel adapté, posé dans tous les logements touchés.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon**, à envisager dans les résidences chauffées de l’ouest de la ville quand une piste persiste en hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Un gabarit hors norme : **7 à 15 mm** pour l’ouvrière, près de **19 mm** pour la reine. Le bois ne la nourrit pas ; elle y aménage des galeries, et uniquement dans un bois **humide ou déjà abîmé**. Ses ailés prennent leur envol de **mai à juin** pour l’essentiel, quelques-uns jusqu’en août. Indice clé : une poudre de copeaux fins sous un poteau, une marche ou un linteau.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : près de la Marne ou dans une cave du Vieux Maisons, elle trahit un bois qui ne sèche pas.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Discrète, **brun foncé**, elle habite sous les **pavés**, les **dalles** et les gazons. De petits cônes de sable entre les joints marquent ses sorties. Elle s’abrite aussi sous les planches et les terrasses posées au sol, et n’entre dans la maison que si un seuil disjoint lui ouvre le passage.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons**, sous les dalles des cours du centre comme sous les caillebotis et terrasses en bois.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Maisons-Alfort : une plaine basse, d’anciens potagers et des carrières comblées',
    paras: [
      'Plate et basse, la plaine de Créteil a été modelée par les deux rivières qui encadrent la ville. Ses terres se creusent facilement, et les fourmis de plein air en profitent sous chaque pelouse et chaque dallage. Ce n’est pas une raison pour sortir les produits : selon l’université du Kentucky, ces colonies ameublissent la terre et décomposent la matière végétale ; on ne les combat que lorsqu’elles pénètrent dans un bâtiment ou l’abîment.',
      'La terre maisonnaise a longtemps été cultivée. Une charte de 1295 mentionne des vignes, des prés étaient partagés avec Créteil pour faire paître le bétail, et le **Vert-de-Maisons** fut un quartier de maraîchers avant d’être loti. Les potagers d’aujourd’hui en sont les héritiers, et les fourmis y ont leur utilité. La difficulté naît quand la terre touche la maison : paillage collé à la façade, jardinière contre le seuil, haie appuyée aux volets. Dégager ces abords, comme le préconise l’université de Californie, est un geste gratuit qui prolonge l’effet du traitement anti-fourmis.',
      'Le sous-sol des **Juilliottes**, creusé autrefois de carrières puis de **champignonnières**, a été remblayé au début des années 1970 ; logements, bureaux et commerces y ont poussé. Ces immeubles chauffés tout l’hiver sont le type de bâtiment où une piste peut durer douze mois. Le climat **océanique altéré** décrit par Météo-France, aux hivers froids, endort pourtant les colonies du dehors : une fourmi active en janvier dans un logement a donc toutes les chances de vivre dans le bâtiment, pas dans le square.',
      'D’avril à août, chaque colonie mûre libère ses **ailés** : de futures reines et des mâles, lancés à la recherche d’un nouveau site. Sur un balcon des bords de Marne, ils peuvent venir des berges. S’ils émergent matin après matin du même coffre de volet ou du même placard, le nid est dans la maison, dans un bois ou un doublage. Pour trier les cas avant d’appeler : [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Maisons-Alfort (94700) : du diagnostic au contrôle, notre méthode',
    etapes: [
      { t: 'Un diagnostic à distance', x: 'Une photo de l’insecte à côté d’une pièce, une autre de son passage : ces deux images orientent déjà le diagnostic entre Lasius, pharaon, charpentière et Tetramorium. Le prix suit dans la foulée : **dès 120 € TTC** en appartement, devis gratuit pour un pavillon avec jardin, un commerce ou une copropriété ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La visite et la recherche du nid', x: 'Sur place, le technicien observe la colonne et la suit jusqu’à sa porte d’entrée : seuil, rail de baie vitrée, traversée de tuyau, joint de carrelage, prise. Au jardin, il retourne pots et pavés, inspecte la base des murs mitoyens, les vérandas, les bois de pergola ; en immeuble, il regarde gaines et colonnes montantes.' },
      { t: 'L’appât qui travaille pour nous', x: 'Nous plaçons un **gel appât professionnel**, retenu pour l’espèce identifiée, en points discrets le long du trajet. Rapporté par les fourrageuses, il est distribué aux larves comme à la reine : c’est le principe même de l’élimination de la colonie. Un nid à portée de main reçoit en complément un traitement direct. Intervenants titulaires du **Certibiocide**.' },
      { t: 'Fermeture, suivi, garantie', x: 'Les accès trouvés sont rebouchés quand c’est simple, sinon signalés avec la marche à suivre. En général, la différence est nette sous **48 h** ; pour une colonie installée de longue date, l’effet complet peut demander plusieurs semaines, et nous repassons si besoin. **Garantie 1 an**, attestation fournie sur demande pour votre bailleur, votre copropriété ou l’inspection.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Maisons-Alfort (94700) : cinq cas, cinq réponses',
    cas: [
      { t: 'Une colonne qui part du potager vers la cuisine', x: 'Dans un pavillon de Charentonneau, les fourmis noires sortent d’une plate-bande, longent la terrasse et passent sous la porte. Gel sur le trajet et devant le seuil, jardinière écartée du mur, joint signalé : le potager reste intact, la cuisine retrouve le calme.' },
      { t: 'Des fourmis blondes chaque hiver dans une résidence', x: 'Dans une résidence des années 1970, des fourmis de deux millimètres longent l’évier et le carrelage de la salle d’eau, et le palier en signale d’autres. Nous pensons à la pharaon : gel sans pulvérisation, puis rapport destiné au syndic ou au bailleur pour traiter les logements voisins en même temps.' },
      { t: 'Une supérette près de la station École Vétérinaire', x: 'Une piste traverse la réserve vers les cartons de confiseries. Passage avant l’ouverture, appât à distance des produits, joint de soupirail refait, attestation pour les contrôles d’hygiène : le rayon ouvre normalement.' },
      { t: 'Une pergola qui perd sa sciure au bord de la Marne', x: 'Sous un poteau, une poudre claire s’accumule et de grosses ouvrières noires font la navette : la charpentière a creusé un bois mouillé. Traitement de la galerie, puis conseils précis : remplacer la pièce, décoller le bois du sol, couper l’arrivée d’eau.' },
      { t: 'Deux maisons mitoyennes, une seule colonie', x: 'Le voisin traite, vous voyez les fourmis arriver chez vous la semaine suivante. Le nid est sous le mur commun. Avec votre accord et celui du voisin, nous posons l’appât des deux côtés le même jour ; sinon la colonie se déplace d’une maison à l’autre.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Maisons-Alfort : à qui revient la facture du traitement ?',
    paras: [
      'Tout part de la loi du 6 juillet 1989, dont l’article 6 exige un logement loué **décent** : pour service-public.fr, cela implique qu’aucun animal nuisible ni parasite n’y vive. Une colonie déjà installée à votre arrivée, ou entrée par un défaut du bâti (boiserie pourrie, seuil disjoint, fissure), relève en principe du **bailleur**. Écrivez-lui en joignant photos et dates.',
      'Wikipédia indique que Maisons-Alfort reste sous le seuil légal de logements sociaux imposé par la loi SRU. Bailleur social ou particulier, la logique ne change pas : dès que plusieurs logements sont concernés, ou que la colonie émerge d’un hall, d’une cave ou d’une gaine, l’intervention se décide à l’échelle de l’immeuble, par le **syndic** ou le bailleur ; la dépense liée aux parties communes peut alors entrer dans les charges récupérables. Une piste née pendant le bail et cantonnée à votre cuisine reste, en principe, l’affaire du locataire.',
      'Le propriétaire d’un pavillon paie lui-même ; un commerce alimentaire, lui, doit prouver qu’il tient les nuisibles en échec (règlement (CE) 852/2004). Sur notre attestation : espèce, pièces traitées, accès relevés, de quoi appuyer votre courrier ([le guide du payeur en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour un traitement anti-fourmis à Maisons-Alfort ?', a: 'Pour un appartement, c’est **dès 120 € TTC**. Un pavillon avec jardin, une copropriété, une supérette ou un restaurant font l’objet d’un devis gratuit, calculé sur vos photos sans que nous ayons à venir ([grille des tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Ma maison est mitoyenne et mon voisin a aussi des fourmis : faut-il traiter les deux ?', a: 'C’est préférable. Une colonie logée sous un mur commun ou une dalle partagée ravitaille les deux cuisines ; en traiter une seule la pousse vers l’autre. Avec l’accord de chacun, nous posons l’appât des deux côtés le même jour, et chaque foyer reçoit son attestation.' },
    { q: 'J’ai une pergola en bois dans mon jardin près de l’île de Charentonneau : risque-t-elle la fourmi charpentière ?', a: 'Le risque existe si le pied du bois reste humide ou commence à pourrir. Surveillez les petits tas de sciure au sol et les grosses fourmis sombres qui montent le long des poteaux. Un bois sain et sec ne l’intéresse pas : surélever les pieds et assurer l’écoulement de l’eau fait partie de la solution.' },
    { q: 'Je vis aux Juilliottes et de petites fourmis jaunes reviennent chaque hiver : pourquoi ?', a: 'Parce qu’elles ne viennent sans doute pas du dehors. La pharaon vit toute l’année dans les immeubles chauffés et circule par les gaines et les cloisons. Prévenez le syndic ou le bailleur par écrit : le traitement doit concerner tous les logements où elle se montre, en même temps.' },
    { q: 'Mon potager du Vert-de-Maisons est plein de fourmis : dois-je m’en débarrasser ?', a: 'Pas nécessairement. L’université du Kentucky rappelle leur rôle au potager : elles ameublissent la terre et font disparaître les débris. Nous agissons seulement si elles gagnent la maison, un abri ou le dessous d’un plancher de bois. Éloignez simplement paillage et bacs du mur de la maison.' },
    { q: 'Je tiens un commerce de bouche près de la station École Vétérinaire : comment se passe l’intervention ?', a: 'Le créneau est le vôtre : tôt le matin ou après le rideau baissé. Le gel est placé loin des denrées et des plans de travail, les entrées (soupirail, passage de câble, seuil) sont fermées ou signalées, et une attestation vous est remise pour vos contrôles d’hygiène.' },
    { q: 'Des fourmis sortent d’une cave dans un immeuble ancien du centre : que faut-il vérifier ?', a: 'Les bois de la cave : marches, étagères, portes, solives. Si l’un d’eux est humide et qu’un peu de sciure s’accumule dessous, la charpentière est probable. Prévenez le syndic, car la cave est une partie commune, et envoyez-nous une photo des fourmis et du bois.' },
    { q: 'Intervenez-vous dans les écoles, crèches et équipements de Maisons-Alfort ?', a: 'Oui, sur devis, en dehors des heures d’accueil. Là où des enfants passent leurs journées, le gel est posé en quantités minimes, dans des fentes ou des boîtiers fermés, et le gestionnaire reçoit un rapport daté.' },
    { q: 'Ma terrasse en caillebotis est envahie par en dessous : que faire ?', a: 'Des lames posées à même le sol forment un toit sec et tiède que Tetramorium et Lasius apprécient. Tant qu’elles restent sous la terrasse, ce n’est qu’une gêne. Si elles passent dans la maison ou si le bois commence à se creuser, nous traitons sous les lames et devant le seuil.' },
    { q: 'Au printemps, des fourmis ailées couvrent mon balcon face à la Marne : faut-il appeler ?', a: 'Pas forcément : la belle saison est celle des essaimages, et les ailés peuvent venir des berges ou des jardins voisins. En revanche, des ailés qui sortent de vos murs, toujours au même point, signalent un nid intérieur : là, il faut intervenir.' },
    { q: 'Êtes-vous loin de Maisons-Alfort ? En combien de temps pouvez-vous venir ?', a: 'Saint-Maurice, où se trouve notre base, est limitrophe : un pont sur la Marne et nous y sommes. Pas de jour de fermeture, soirs et week-ends inclus ; une urgence (berceau, cuisine professionnelle avant un contrôle) passe en priorité.' },
    { q: 'J’ai déjà vidé deux bombes insecticides : pourquoi les fourmis reviennent-elles ?', a: 'L’université de Californie l’explique : une pulvérisation tue les ouvrières qu’elle touche, mais n’atteint pas le nid. Pendant ce temps, la reine continue de pondre et de nouvelles ouvrières reprennent la piste. Pire, le produit déposé détourne les fourmis de l’appât que nous posons ensuite.' },
    { q: 'Quand les fourmis disparaîtront-elles de ma maison ?', a: 'Le recul se constate en général sous **48 h**. Les chercheurs de l’université de Californie parlent d’une chute nette en 5 à 10 jours avec un appât, et de plusieurs semaines pour qu’une colonie entière s’éteigne. Ne vous inquiétez pas de voir des ouvrières sur le gel : elles font exactement ce qu’on attend d’elles.' },
    { q: 'Mon chien ou mes enfants risquent-ils de toucher le gel ?', a: 'Quelques gouttes de gel seulement, glissées dans des recoins inaccessibles ou des boîtiers fermés. Prévenez-nous de la présence d’un animal ou de jeunes enfants dès la prise de rendez-vous : le technicien en tient compte et vous indique chaque emplacement.' },
    { q: 'Comment reconnaître une fourmi charpentière ?', a: 'Par sa taille : 7 à 15 mm, deux à trois fois la fourmi noire des jardins. Elle est sombre et massive, et son passage laisse de la sciure fine près du bois qu’elle creuse. Notre page [espèces de fourmis](/fourmis) les montre côte à côte.' },
    { q: 'Je ne sais pas si ce sont des fourmis ou des cafards : comment faire ?', a: 'Une fourmi a une taille de guêpe, très fine, et des antennes coudées ; elle circule en file. Un jeune cafard est plat, plus large, et fuit la lumière. Si c’est un cafard, consultez notre page [cafards à Maisons-Alfort](/cafards/maisons-alfort), le traitement est différent.' },
    { q: 'Les fourmis peuvent-elles revenir après votre passage ?', a: 'Une nouvelle colonie peut arriver du jardin ou d’un logement voisin. C’est pourquoi notre **garantie d’un an** prévoit un retour si la même espèce réapparaît dans les zones traitées. Pour qu’elle joue, ne pulvérisez rien sur l’appât et appelez-nous dès les premières fourmis.' },
    { q: 'Que faire si la colonie vient de l’appartement du dessous ?', a: 'Prévenez votre voisin et le syndic par écrit. Une colonie qui circule entre deux logements se traite dans les deux, sinon elle se réinstalle. Nous pouvons intervenir chez chacun le même jour, avec un document séparé par logement.' },
    { q: 'Couvrez-vous les communes limitrophes de Maisons-Alfort ?', a: 'Oui, les six : [Charenton-le-Pont](/fourmis/charenton-le-pont), [Saint-Maurice](/fourmis/saint-maurice) et [Joinville-le-Pont](/fourmis/joinville-le-pont) de l’autre côté de la Marne, [Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses), [Créteil](/fourmis/creteil) au sud-est et [Alfortville](/fourmis/alfortville) au-delà de la voie ferrée.' },
    { q: 'Comment recevoir un prix pour des fourmis à Maisons-Alfort ?', a: 'Deux photos sur WhatsApp (la fourmi, puis son passage) ou un coup de fil au **07 68 07 72 19**. Vous recevez un diagnostic, la méthode proposée et un prix écrit. Ce devis est gratuit et sans obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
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
      titre: 'Se débarrasser des fourmis à Maisons-Alfort (94700) : 7 repères',
      points: [
        '**Coût** : appartement dès 120 € TTC ; tout autre lieu, devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Est ou ouest de la RN19** : fourmi de jardin côté pavillons, fourmi d’intérieur possible dans les immeubles chauffés.',
        '**Maisons mitoyennes** : une colonie sous un mur commun se traite des deux côtés.',
        '**Quatre espèces** possibles : Lasius, pharaon, Camponotus, Tetramorium.',
        '**Gel appât** rapporté à la reine ; aucune bombe avant notre visite.',
        '**Bois humide** près de la Marne ou en cave : la sciure signale la charpentière.',
        '**Garantie 1 an**, attestation, base à Saint-Maurice, commune limitrophe.',
      ],
    },
    barometre: 'Ce que nous écrivons sur les fourmis s’appuie sur des universités américaines et des encyclopédies ; sur la ville, sur l’Insee et Wikipédia. Toutes ces références sont listées plus bas. La vie d’une colonie, de la reine fondatrice aux ailés, est racontée dans [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous hésitez sur l’insecte ? Notre [outil d’identification](/identifier-nuisible) vous guide en quelques clics, et notre page [traitement des fourmis](/services/fourmis) détaille chaque étape.',
    methodes: {
      titre: 'Appâts, nids, abords et voisins : notre approche contre les fourmis à Maisons-Alfort',
      intro: 'Une colonie sous la terrasse d’un pavillon des Planètes, une pharaon dans un immeuble chauffé, une charpentière dans une pergola de Charentonneau : à chaque nid son point d’attaque.',
      items: [
        { t: 'Un gel choisi selon la colonie', x: 'Certaines espèces recherchent le sucré, d’autres les protéines, et leurs goûts changent avec la saison. Nous adaptons le gel, puis le déposons en petites touches sur la piste, là où les ouvrières passent à coup sûr.' },
        { t: 'Le nid traité quand on le trouve', x: 'Dalle soulevée, pied de mur mitoyen, poteau de pergola creusé : dès qu’il met la main sur le nid, le technicien **Certibiocide** l’attaque sur place, ce qui accélère le résultat.' },
        { t: 'Les accès fermés', x: 'Suivre la piste puis calfeutrer seuils, bas de fenêtres et traversées de tuyaux ou de câbles : c’est la recommandation de l’université du Kentucky, que nous appliquons à chaque visite.' },
        { t: 'Le traitement à plusieurs', x: 'Maisons accolées, appartements superposés : quand la colonie circule entre deux foyers, nous proposons d’intervenir chez chacun le même jour, avec un document par logement.' },
        { t: 'Ni fumigène, ni pulvérisation sur la piste', x: 'Selon l’université du Kentucky, les diffuseurs à déclenchement automatique n’atteignent pas les insectes cachés. Nous n’en utilisons pas et laissons le gel agir sans le contrarier.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Maisons-Alfort : ce que notre société de désinsectisation vous apporte',
      items: [
        { t: 'La proximité', x: 'Saint-Maurice est voisine : nous sommes à Maisons-Alfort en quelques minutes, et revenons contrôler sans difficulté.' },
        { t: 'Un devis clair', x: 'Dès 120 € TTC en appartement, devis écrit et gratuit pour tout autre lieu, sur simple photo.' },
        { t: 'Le bon diagnostic', x: 'Une espèce identifiée, c’est un appât efficace : nous ne traitons pas une pharaon comme une fourmi de jardin.' },
        { t: 'La colonie visée', x: 'Notre but est d’atteindre la reine, pas de nettoyer le carrelage pour quelques jours.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide en poche, ils dosent au plus juste des produits réservés aux professionnels.' },
        { t: 'Des conseils sur le bâti', x: 'Bois humide, joints, abords du jardin : vous saurez par où la colonie est arrivée et comment lui fermer la porte.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Maisons-Alfort : ce qui aide et ce qui gêne',
      faire: [
        'Fermer **sucre, miel, gâteaux** et céréales dans des boîtes hermétiques.',
        'Ne pas laisser les **croquettes** dans la gamelle toute la journée.',
        'Observer d’où vient la **colonne** et à quel moment elle est la plus dense.',
        'Garder deux ou trois fourmis dans un **bocal**, ou en faire une photo nette.',
        'Prévenir le **voisin** mitoyen ou le syndic si vous soupçonnez une colonie partagée.',
      ],
      eviter: [
        'Asperger la piste d’**insecticide** en bombe.',
        'Allumer un **fumigène** dans une pièce.',
        'Effacer le parcours à la **Javel** le matin du rendez-vous.',
        'Poser des **boîtes-appâts** du commerce dans toutes les pièces.',
        'Boucher le trou d’entrée avant que nous l’ayons repéré.',
      ],
      note: 'Une invasion autour de l’évier ? Voir [les fourmis dans la cuisine : nos conseils](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Maisons-Alfort, nous chiffrons d’après l’espèce, la taille du logement ou du local et la présence éventuelle d’un jardin ou d’une terrasse. Le montant vous est communiqué sur photo, avant toute visite.',
    garantie: {
      titre: 'Retour des fourmis à Maisons-Alfort : comment joue notre garantie',
      paras: [
        'Quand des fourmis reviennent, la cause se trouve en général à côté : une maison mitoyenne non traitée, une colonie voisine qui a trouvé un nouveau seuil, une pergola restée humide, ou un insecticide pulvérisé sur l’appât, qui a empêché les ouvrières de l’emporter.',
        'Pendant **un an**, si la même espèce réapparaît là où nous sommes intervenus, nous revenons faire le point et compléter le traitement. Une colonie venue des parties communes ou d’un logement voisin ? Notre rapport vous permet de demander une action de leur côté.',
      ],
    },
    pros: {
      titre: 'Syndics, commerces et établissements de Maisons-Alfort : un plan contre les fourmis',
      intro: 'Copropriétés du centre et des Juilliottes, commerces d’Alfort, écoles et équipements publics : chaque site a ses horaires et ses contraintes, et chaque passage fait l’objet d’un compte rendu.',
      items: [
        { t: 'Syndics de copropriété', x: 'Visite des logements signalés, puis des caves, halls et gaines ; un rapport par appartement, indispensable face à la pharaon.' },
        { t: 'Commerces de bouche et restaurants', x: 'Alfort, centre, abords des stations de la ligne 8 : intervention en dehors du service, appâts éloignés des aliments, justificatif pour le règlement (CE) 852/2004.' },
        { t: 'Écoles, crèches, équipements', x: 'Interventions hors présence des enfants, gel en boîtiers fermés, compte rendu pour le gestionnaire.' },
        { t: 'Bureaux et locaux d’activité', x: 'Salles de pause et coins repas : traitement ciblé, conseils de rangement, passage aux horaires qui vous conviennent, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : tenir les fourmis à l’écart à Maisons-Alfort',
      items: [
        { t: 'Les seuils', x: 'Refaites les joints des seuils et des rails de baie vitrée, premiers passages empruntés depuis la terrasse.' },
        { t: 'Le jardin', x: 'Laissez au pied des murs une lisière de gravier, sans paillage ni bac appuyé contre la façade.' },
        { t: 'Les bois', x: 'Pergolas, abris, terrasses : surélevez les pieds, évacuez l’eau, remplacez le bois qui reste humide.' },
        { t: 'La cuisine', x: 'Miettes balayées, sucre fermé, fruits rangés au frais, poubelle sortie chaque soir.' },
        { t: 'Le voisinage', x: 'Entre maisons mitoyennes ou en copropriété, signalez toute nouvelle piste : un traitement commun dure plus longtemps.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Maisons-Alfort (94700) : un exterminateur à quelques minutes',
      paras: [
        'Fourmis dans la chambre d’un nourrisson, réserve d’un traiteur colonisée la veille d’une inspection, ailés qui s’échappent d’une boiserie : ces **urgences** passent devant, en soirée comme le dimanche.',
        'Une photo sur WhatsApp, ou le **07 68 07 72 19**, et l’on vous propose un prix et un horaire. L’**exterminateur** arrive de Saint-Maurice, juste au-delà de la Marne, avec des appâts adaptés aux quatre espèces rencontrées en ville.',
      ],
    },
    mairieNote: 'À Maisons-Alfort, une colonie dans les parties communes d’un immeuble relève du syndic ou du bailleur : écrivez-leur d’abord. Pour un nid dans un parc, un square ou une école de la ville, adressez-vous aux services municipaux.',
  },
}

export default fiche
