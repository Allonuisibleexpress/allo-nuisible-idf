// Fourmis à La Queue-en-Brie (94510) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94060 : 12 241 habitants, 9,39 km², 1 304 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/la-queue-en-brie.txt complété par l’article complet (maquettes/outils/derat-blocs/wiki/la-queue-en-brie.txt) :
// Caudaciens, communes qui la délimitent (Ormesson-sur-Marne, Chennevières-sur-Marne, Pontault-Combault, Noiseau, Sucy-en-Brie, Santeny,
// Le Plessis-Trévise, Lésigny), grande partie de la forêt de Notre-Dame (une vingtaine de mares au sud), partie nord détachée en 1899 pour
// former Le Plessis-Trévise, Seine-et-Oise puis Val-de-Marne, Morbras seul cours d’eau (ruisseau affluent de la Marne, 17,3 km), RN 4
// devenue RD 4 au sud, pistes cyclables, bus 432, 437, 446 et 207, altitude 69 à 107 m, climat océanique altéré (1971-2000 : 11,3 °C,
// 677 mm ; station de Neuilly-sur-Marne à 8 km : 12,3 °C sur 1991-2020), quartiers (vieux-village au sud traversé par le Morbras,
// Pierre Lais, Marnières et sa résidence des années 1960, centre-ville depuis 1975, Bordes sur d’anciennes terres agricoles, bois des
// Friches boisé et traversé par le Morbras dès 1975, Ormoies, Val Fleuri, Violettes de 2001 près de la vallée du Morbras, Chemin Vert au
// nord-est avec propriétés et manoirs), toponymie (« queue » d’un pré, d’un étang ou d’un bois allongé), occupation néolithique de la
// vallée du Morbras, tour féodale (plus de 33 m à l’origine, écroulée en 1866, base de 5 m place de la Tour), vieux-village de type
// briard, lavoir d’été sur le Morbras (toiture de 1843, restauré en 1969, eau dure et froide), fontaine et lavoir d’hiver de la Pierre Lais
// (1873, source profonde), domaine des Marmousets (château, glacière pour la viande), domaine de l’Hermitage (pavillon d’angle sur le
// Morbras, glacière dans des caves), château des Mûrets, centre hospitalier Les Murets (depuis 1963, domaine boisé de 17 ha), écoles
// (cinq maternelles, cinq élémentaires, un collège), zones d’activités et centres commerciaux, stade Robert-Barran (2 300 places dont
// 300 en tribune), label ville fleurie (une fleur).
// Voisines : liste de l’extrait (« délimitée par ») ; liens vers les sept communes qui ont une page fourmis, Lésigny sans lien.
// Pas de page département fourmis : aucun lien /fourmis/val-de-marne.
// Photos : vestiges de la tour féodale, vallée du Morbras, forêt de Notre-Dame, château des Marmousets, stade Robert-Barran (aucune n’est
// utilisée sur les pages chenilles ou cafards de La Queue-en-Brie ; fichiers Commons tous différents).
// Écartés par prudence : superlatifs (commune la plus à l’est, une des plus grandes forêts, quartier le plus aisé, plus haut bâtiment,
// richesse moyenne), 68 % de propriétaires (« référence nécessaire »), personnes nommées (seigneurs, rois, ministres, peintre, personnalités,
// noms des écoles et du gymnase), associations (sport, modélisme, groupe nature), « nombreux batraciens et reptiles », dates incertaines
// du château des Marmousets.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94060', 'La Queue-en-Brie')
const WIKI_QB = wiki('La Queue-en-Brie', 'situation et communes voisines, forêt de Notre-Dame, Morbras, transports, relief, climat, quartiers, toponymie, tour féodale, lavoirs, domaines des Marmousets et de l’Hermitage, centre hospitalier, écoles, zones d’activités, stade, ville fleurie')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Le Morbras qui traverse le vieux-village, une grande partie de la forêt de Notre-Dame au sud, des quartiers résidentiels nés sur d’anciennes terres agricoles ou dans des bois : à La Queue-en-Brie, une fourmi arrive rarement par hasard dans une maison. Nous retrouvons la route qu’elle suit, depuis la lisière, la pelouse ou la boiserie humide, puis nous visons la reine avec un gel adapté à son espèce.',
  societe: {
    titre: 'Société de désinsectisation à La Queue-en-Brie (94510) : fourmis de lisière, de ruisseau et de pavillon',
    paras: [
      'La base geo.api.gouv.fr recense **12 241 Caudaciens** sur **9,39 km²** (**1 304 habitants au km²**). Wikipédia décrit une commune bordée par Ormesson-sur-Marne, Chennevières-sur-Marne, Pontault-Combault, Noiseau, Sucy-en-Brie, Santeny, Le Plessis-Trévise et Lésigny, qui englobe une grande partie de la **forêt de Notre-Dame**. Un seul cours d’eau la parcourt, le **Morbras**, ruisseau de 17,3 km qui rejoint la Marne. Le relief s’étage de 69 à 107 m.',
      'Ce cadre explique ce que voit notre **société de désinsectisation** sur place. Les quartiers des Bordes, du bois des Friches, des Ormoies, du Val Fleuri ou du Chemin Vert sont présentés par l’encyclopédie comme résidentiels, parfois boisés. Leurs jardins, dallages et haies hébergent les colonies du sol, qui n’entrent qu’en trouvant une fente. Près du Morbras et sous les grands arbres, un bois de véranda ou de clôture qui reste mouillé peut accueillir la charpentière. Quant à la pharaon, elle ne concerne que les bâtiments chauffés : résidences collectives, établissements de soins.',
      'Partis de **Saint-Maurice**, nos techniciens rejoignent La Queue-en-Brie chaque jour de la semaine, soirées et dimanche inclus. Dans la commune, ils traitent également les [cafards](/cafards/la-queue-en-brie) des cuisines, les [punaises de lit](/punaises-de-lit/la-queue-en-brie), les [acariens](/acariens/la-queue-en-brie) et les [nids de guêpes](/destruction-nid-guepes/la-queue-en-brie) ; une maison envahie de [chenilles processionnaires](/chenilles-processionnaires/la-queue-en-brie) ou de rongeurs relève de pages dédiées, comme notre [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '17,3 km', texte: 'de long pour le Morbras, seul cours d’eau de la commune selon Wikipédia. Ses rives gardent un sol frais : un poteau ou un seuil de bois planté près de l’eau peut s’imbiber et tenter la fourmi charpentière.', source: WIKI_QB },
    { valeur: '1 304 hab/km²', texte: 'à La Queue-en-Brie d’après geo.api.gouv.fr : une densité de quartiers pavillonnaires entourés de bois et de champs, où les fourmis gênantes arrivent en règle générale du jardin plutôt que de l’appartement voisin.', source: GEO },
    { valeur: '1,5 à 2,5 mm', texte: 'seulement : la taille de l’ouvrière pharaon, d’un jaune pâle. Habitante permanente des bâtiments chauffés, elle se cherche dans une résidence ou un établissement de soins, jamais sous une haie.', source: WIKI_PHARAON },
    { valeur: '20 ans', texte: 'à peu près : voilà ce que dure la vie d’une reine Lasius niger, et un élevage de laboratoire l’a vue tenir 28 ans et 8 mois. Décimée en surface, la colonie repeuple ses galeries aussi longtemps que cette pondeuse reste en vie.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à La Queue-en-Brie : du vieux-village à la forêt, cinq secteurs passés en revue',
    intro: 'D’après Wikipédia, la ville s’est développée au fil des siècles en absorbant les écarts proches du vieux-village. Le nom lui-même évoque l’extrémité d’un pré, d’un étang ou d’un bois de forme allongée. Ce mélange de cœur ancien, de ruisseau, de forêt et de lotissements donne cinq terrains bien différents pour les fourmis.',
    zones: [
      {
        nom: 'Le vieux-village et la tour féodale',
        texte: 'Au sud de la commune, le **vieux-village**, de type briard, concentre l’essentiel du patrimoine. Place de la Tour, la base en moellons de l’ancienne tour féodale ne mesure plus que 5 m : l’édifice en dépassait 33 avant de s’écrouler en 1866, rapporte Wikipédia. Vieilles maçonneries, murs de pierre sèche, joints friables : une colonie de fourmis noires peut s’y loger et longer ensuite le pied d’une maison jusqu’à la cuisine. Nous cherchons la fissure qui sert de porte avant de poser le gel, puis nous conseillons de reprendre le joint.',
        photo: photoVille('la-queue-en-brie', 'vestiges-tour-feodale.jpg', 'Base en moellons de l’ancienne tour féodale coiffée de végétation, place de la Tour à La Queue-en-Brie', 'Les **vestiges de la tour féodale**, place de la Tour : dans ces moellons et les murs anciens alentour, les fourmis noires trouvent des fentes où nicher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_M%C3%A9di%C3%A9vale_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_3.jpg'),
      },
      {
        nom: 'La vallée du Morbras',
        texte: 'Les fouilles menées lors de chantiers ont révélé une occupation humaine importante de la **vallée du Morbras** dès le néolithique, avec des terrasses aménagées sur ses bords, indique Wikipédia. Le ruisseau traverse aussi le bois des Friches et longe les Violettes, quartier bâti en 2001. Prairies, bosquets, berges : un milieu où les colonies travaillent la terre sans déranger. Les maisons proches doivent en revanche garder leurs bois au sec, car l’humidité d’un fond de vallée profite à la charpentière dès qu’une boiserie se dégrade.',
        photo: photoVille('la-queue-en-brie', 'vallee-du-morbras.jpg', 'Prairie, champ jaune en fleurs, bosquets et maisonnette de pierre dans la vallée du Morbras à La Queue-en-Brie', 'La **vallée du Morbras**, entre prairie et bosquets : un sol vivant pour les fourmis, et un air plus humide qui invite à surveiller les bois des maisons.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:La_Vall%C3%A9e_du_Morbras_a_La_Queue-en-Brie.jpg'),
      },
      {
        nom: 'La forêt domaniale de Notre-Dame',
        texte: 'Le territoire communal englobe l’essentiel de la portion caudacienne de la **forêt de Notre-Dame** ; au sud, ce massif abrite une vingtaine de mares, selon Wikipédia. Sous-bois, souches, feuilles mortes : la forêt est le domaine des fourmis, et personne ne songe à les y traiter. Le sujet concerne les maisons de lisière. Une piste qui part du bois, traverse la pelouse et grimpe sur la façade se coupe à l’entrée de la maison, avec un gel posé au seuil et des joints refaits, jamais par une pulvérisation au jardin.',
        photo: photoVille('la-queue-en-brie', 'foret-notre-dame.jpg', 'Un chemin en sous-bois dans la forêt domaniale de Notre-Dame à La Queue-en-Brie', 'La **forêt de Notre-Dame** : chez elle en sous-bois, la fourmi ne devient un problème que pour la maison de lisière dont le seuil laisse passer une file.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_Domaniale_Notre_Dame_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Le domaine des Marmousets',
        texte: 'Ancienne « Maisoncelle », le **domaine des Marmousets** conserve son château, au fond d’une pelouse encadrée de grands arbres, et une glacière que l’on utilisait pour conserver la viande, rappelle Wikipédia. Pelouses étendues et vieux arbres forment un terrain idéal pour Lasius niger et Tetramorium ; les bâtiments anciens, eux, posent la question des charpentes et des huisseries exposées. Dans un lieu de ce type, un traitement discret au gel, ciblé sur les seuls points d’entrée, suffit en général.',
        photo: photoVille('la-queue-en-brie', 'chateau-des-marmousets.jpg', 'Le château des Marmousets derrière sa grille, au fond d’une pelouse encadrée de grands arbres', 'Le **château des Marmousets** derrière sa grille : grande pelouse et vieux arbres, un domaine où les fourmis du sol se plaisent loin des cuisines.', 'thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_des_Marmousets_2013-09-26_18-43-23.jpg'),
      },
      {
        nom: 'Le stade Robert-Barran et les équipements sportifs',
        texte: 'Le **stade Robert-Barran** réunit terrain de football, piste d’athlétisme, quatre courts de tennis, terrain de pétanque et parcours santé, pour une capacité de 2 300 personnes dont 300 en tribune, d’après Wikipédia. Pelouses, bordures et allées stabilisées conviennent à la petite fourmi des gazons. Dans les vestiaires et locaux d’un équipement sportif, une file de fourmis vers une poubelle ou un distributeur reçoit un traitement au gel, hors des heures d’ouverture, sans aucune pulvérisation.',
        photo: photoVille('la-queue-en-brie', 'stade-robert-barran.jpg', 'Pelouse, piste et tribune couverte du stade Robert-Barran à La Queue-en-Brie', 'Le **stade Robert-Barran** : sous la pelouse et les bordures, Tetramorium est chez elle ; dans les vestiaires, un gel hors des heures d’ouverture règle une intrusion.', 'Al.pliar', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Stage_Robert_Barrant.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à La Queue-en-Brie : les quatre espèces à reconnaître',
    intro: 'Une colonie de lisière n’a pas les mêmes habitudes qu’une colonie logée dans un bâtiment chauffé, et le gel qui convient à l’une échoue avec l’autre. Mettez un objet de taille connue près de l’insecte, faites une photo nette, et cherchez ci-dessous la description qui lui ressemble.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ouvrière noirâtre de **3 à 5 mm**, elle appartient à une colonie dont l’effectif oscille, d’une saison à l’autre, entre **5 000 et 15 000** individus. Sa reine atteint environ vingt ans, et l’on a observé en laboratoire un record de 28 ans et 8 mois. Elle creuse sous les dalles, entre les racines d’une haie ou dans les murs de pierre, puis organise des colonnes vers les douceurs d’une cuisine. Dans les quartiers pavillonnaires caudaciens, c’est la première espèce à laquelle nous pensons au printemps.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : sous une terrasse du Val Fleuri ou des Bordes comme ailleurs, elle part du jardin pour gagner la cuisine.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Couleur de paille pâle et longue de **1,5 à 2,5 mm**, elle se fond dans un carrelage clair. Pelouses et forêts ne lui disent rien : ses douze mois se passent à l’intérieur de **bâtiments chauffés** (immeubles, hôpitaux, résidences), entre gaines, plinthes et conduites d’eau chaude. Les pulvérisations n’abattent que les ouvrières visibles ; seul un appât qu’elle accepte, ramené jusqu’aux reines, règle durablement le problème.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à La Queue-en-Brie, on la cherche dans une résidence chauffée ou un établissement de soins, pas en lisière de forêt.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Grande et sombre, elle aligne des ouvrières longues de **7 à 15 mm** autour d’une reine proche de **19 mm**. Elle façonne ses galeries dans un bois **humide ou abîmé** : poteau de clôture au bord du ruisseau, terrasse en bois, appui de fenêtre, abri de jardin. L’essaimage des ailés culmine en **mai-juin** et se prolonge parfois jusqu’en août. Retenez cet indice : un petit dépôt de sciure sous une pièce de bois.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : près du Morbras ou en lisière, elle signale un bois mouillé ou abîmé dans la maison.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Pelouses, dalles et pavés : voilà l’habitat de Tetramorium, petite fourmi **brun foncé**. Elle n’a rien à faire dans une maison et ne s’y aventure qu’à la faveur d’une fente au ras du sol, sous une porte-fenêtre ou une baie coulissante.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, la **fourmi des gazons** : sous les pelouses et les allées caudaciennes, on ne la traite qu’au seuil de la maison.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à La Queue-en-Brie selon les saisons : ruisseau, forêt et ville fleurie',
    paras: [
      'Météo-France classe la commune en climat **océanique altéré**, sec au printemps et froid l’hiver, rapporte Wikipédia, qui cite 11,3 °C et 677 mm de pluie en moyenne sur 1971-2000 ; la station de Neuilly-sur-Marne, à 8 km, relève **12,3 °C** sur 1991-2020. Les colonies du dehors hibernent, puis reprennent leurs allées et venues dès les premières douceurs. Une file en cuisine au mois de mars vient en général du jardin ; une file en janvier, dans un logement chauffé, fait penser à une espèce d’intérieur.',
      'La Queue-en-Brie porte le label **ville fleurie** (une fleur). Massifs, jardinières et paillis entretiennent une terre meuble que les fourmis apprécient. L’université de Californie conseille de tenir végétation et paillage à distance des murs : un massif plaqué contre une façade donne aux ouvrières un accès direct aux fenêtres, alors qu’une bande de gravier ou de terre nue les oblige à se montrer.',
      'Au jardin comme en forêt, les fourmis remuent la terre et font disparaître les débris végétaux ; l’université du Kentucky, qui le rappelle, recommande de n’agir que lorsqu’elles entrent dans un bâtiment ou y causent des dégâts. C’est notre ligne de conduite : une fourmilière dans la pelouse d’une maison du Chemin Vert ne justifie aucun produit, une colonne sur un plan de travail justifie un traitement ciblé.',
      'Entre le printemps et la fin de l’été, des essaims de fourmis ailées sortent des pelouses et des dallages : ce sont les reproducteurs qui vont fonder de nouvelles colonies. Au jardin, rien d’alarmant. Dans la maison, des ailés qui jaillissent d’une plinthe indiquent un nid à l’intérieur, dans un mur ou un bois. Notre article [que faire face aux fourmis volantes dans la maison](/blog/fourmis-volantes-maison) aide à réagir sans erreur.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à La Queue-en-Brie (94510) : quatre étapes jusqu’au nid',
    etapes: [
      { t: 'Identifier sur photo', x: 'Une image nette de l’ouvrière envoyée sur WhatsApp, avec un repère de taille, et quelques mots sur l’endroit où elle passe (cuisine, salle de bains, terrasse, abri) : cela suffit en général pour reconnaître l’espèce. Le prix est connu avant notre venue : **dès 120 € TTC** pour un appartement ; pavillon, jardin, commerce ou local de zone d’activités sur devis ([consulter nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Suivre la piste', x: 'Sur place, le technicien remonte la colonne jusqu’à sa porte d’entrée : plinthe, joint de carrelage, gaine électrique, rail de baie, bas de porte. Dans un pavillon, il poursuit dehors, sous la terrasse, le long de la haie ou vers la lisière, et localise la fourmilière lorsqu’elle est accessible.' },
      { t: 'Nourrir le nid de l’appât', x: 'Le **gel appât professionnel**, choisi en fonction de l’espèce, est déposé en gouttelettes sur le passage des ouvrières. Revenues à la fourmilière, elles en régalent couvain et pondeuse : c’est par ce partage qu’on obtient l’élimination de la colonie. Un nid accessible, dans la terre ou dans un bois, reçoit aussi un traitement ciblé. Nos techniciens possèdent le **Certibiocide**.' },
      { t: 'Boucher et suivre', x: 'Les entrées trouvées sont colmatées ou signalées si elles demandent des travaux. Le résultat se voit en général sous **48 h**, même si la colonie entière peut mettre plusieurs semaines à disparaître. Nous revenons vérifier le résultat et organisons un second passage si besoin. Douze mois de garantie accompagnent le traitement, ainsi qu’un document écrit à produire devant un bailleur, un syndic ou un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à La Queue-en-Brie (94510) : cinq situations typiques',
    cas: [
      { t: 'Une maison de lisière et sa file quotidienne', x: 'Chaque après-midi, des fourmis noires arrivent du fond du jardin, côté bois, et entrent par la porte-fenêtre. Le nid est dans la pelouse. Le traitement se concentre sur le seuil, avec un gel posé à l’entrée, et nous recommandons de refaire le joint du bas de porte.' },
      { t: 'Une terrasse en bois près du ruisseau', x: 'Sur une terrasse proche du Morbras, de la sciure apparaît entre deux lames, et de grosses fourmis sombres s’y glissent. Les lames mouillées abritent une colonie de charpentières : traitement des galeries, remplacement des lames atteintes et meilleure ventilation sous la terrasse.' },
      { t: 'Une résidence où plusieurs foyers voient des fourmis claires', x: 'Dans un immeuble chauffé, de minuscules fourmis jaune pâle apparaissent chez plusieurs voisins, autour des éviers et des radiateurs. Profil de la pharaon : traitement au gel uniquement, logement par logement, et rapport destiné au gestionnaire pour organiser une opération d’ensemble.' },
      { t: 'Un local en zone d’activités', x: 'Dans un local d’entreprise, une colonne de fourmis rejoint la salle de pause et la poubelle. Intervention hors des heures d’ouverture, gel placé hors des zones de passage, conseils de stockage et attestation pour l’employeur.' },
      { t: 'Une maison ancienne du vieux-village', x: 'Dans une maison de pierre, des fourmis sortent d’un joint de mur au ras du carrelage. La colonne nous mène à la lézarde ; le gel est posé juste devant, et la liste des joints à refaire vous est remise pour l’après-traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à La Queue-en-Brie : qui doit payer le traitement ?',
    paras: [
      'Le droit du locataire à un logement **décent** découle de la loi du 6 juillet 1989 (article 6), et service-public.fr range l’absence de nuisibles et de parasites au nombre des critères. Une colonie présente dès l’emménagement, ou installée grâce à un défaut du bâtiment (bois pourri, fissure, gaine ouverte), est donc normalement à la charge du **propriétaire**. Informez-le par écrit, photos datées jointes.',
      'Une invasion survenue en cours de bail et limitée à votre logement relève en principe de l’entretien, donc de vous. Si plusieurs logements d’une résidence sont touchés, le **syndic** ou le **bailleur** doit lancer un traitement de l’immeuble, dont la part liée aux parties communes peut figurer dans les charges récupérables.',
      'Propriétaire de votre pavillon, vous payez seul. Un commerce alimentaire, au centre commercial comme en zone d’activités, doit prouver qu’il maîtrise les nuisibles selon le règlement (CE) 852/2004 : notre attestation nomme l’espèce, détaille les zones traitées et les accès bouchés. Bailleur, locataire, syndic : la répartition est détaillée dans notre article [nuisibles en logement loué ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien prévoir pour un traitement anti-fourmis à La Queue-en-Brie ?', a: 'Un appartement revient à **120 € TTC** minimum. Pavillons avec jardin, résidences, commerces et locaux d’activité reçoivent un devis gratuit, établi à partir de vos photos ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Notre maison borde la forêt de Notre-Dame : faut-il traiter le jardin ?', a: 'Non. Les colonies de la lisière et de la pelouse sont utiles au sol. Nous traitons l’endroit par où elles entrent dans la maison, posons le gel au seuil et vous indiquons les joints à refaire.' },
    { q: 'Nous habitons près du Morbras : la charpentière nous menace-t-elle ?', a: 'Seulement si un bois de la maison reste humide : terrasse, clôture, seuil, appui de fenêtre. Gardez ces bois ventilés et en bon état, et appelez-nous si de la sciure apparaît au pied d’une boiserie.' },
    { q: 'Je vis dans une maison en pierre du vieux-village : les fourmis peuvent-elles vivre dans les murs ?', a: 'Oui, un joint friable ou un mur de pierre ancien peut abriter une colonie de fourmis noires. Nous suivons la piste jusqu’à la fissure, traitons à cet endroit et vous indiquons quoi rejointoyer ensuite.' },
    { q: 'Notre quartier pavillonnaire est boisé, comme au bois des Friches : que surveiller ?', a: 'Les seuils, les terrasses et les haies plaquées aux façades. Une maison entourée d’arbres a des colonies du sol tout autour d’elle ; écarter la végétation des murs et calfeutrer les passages de tuyaux suffit à limiter les entrées.' },
    { q: 'J’habite une résidence aux Marnières et je vois de minuscules fourmis jaunes : que faire ?', a: 'Des fourmis jaune pâle dans un immeuble chauffé font penser à la pharaon. Un courrier au gestionnaire de la résidence, une photo pour nous : avec cette espèce, un traitement de plusieurs logements à la fois s’impose en général.' },
    { q: 'Mon commerce est au centre commercial ou en zone d’activités : intervenez-vous avant un contrôle ?', a: 'Oui. Le règlement (CE) 852/2004 impose aux exploitants alimentaires de maîtriser les nuisibles. Nous intervenons après la fermeture, en véhicule banalisé si vous le souhaitez, et remettons une attestation.' },
    { q: 'Les écoles et le collège de La Queue-en-Brie peuvent-ils faire appel à vous ?', a: 'Oui. La commune compte cinq écoles maternelles, cinq élémentaires et un collège. Nous traitons hors présence des élèves, au gel, sans pulvérisation, et laissons un compte rendu à la direction.' },
    { q: 'Un établissement de soins ou une maison de retraite peut-il vous confier un traitement ?', a: 'Oui. Les bâtiments chauffés en permanence sont le terrain de la pharaon. Nous travaillons au gel, sur des créneaux fixés avec l’établissement, et fournissons un rapport détaillé.' },
    { q: 'Des fourmis dans le jardin public ou au stade : la commune doit-elle traiter ?', a: 'Non, aussi longtemps qu’elles vivent à l’air libre, où elles entretiennent le sol d’après l’université du Kentucky. Un traitement ne se justifie que si une colonie entre dans un vestiaire, un local ou une école.' },
    { q: 'Pouvez-vous venir en urgence un soir à La Queue-en-Brie ?', a: 'Oui, nous intervenons sept jours sur sept, soir compris. Les urgences, colonne dans une chambre d’enfant, ailés dans la maison, commerce avant inspection, passent en premier. Le numéro, **07 68 07 72 19**, répond aussi sur WhatsApp, photo à l’appui.' },
    { q: 'Pourquoi mes pièges et ma bombe n’ont-ils rien changé ?', a: 'L’aérosol ne tue que les ouvrières atteintes, pas le nid (université de Californie), et les diffuseurs automatiques ne touchent pas les insectes cachés (université du Kentucky). Pendant ce temps, la pondeuse poursuit ; le produit resté sur la piste gêne ensuite l’action de notre gel.' },
    { q: 'Au bout de combien de jours retrouve-t-on une maison tranquille ?', a: 'Le nombre de fourmis baisse en général dans les **48 h**. Côté université de Californie, on table sur un recul franc entre le cinquième et le dixième jour d’appât, la colonie entière pouvant résister quelques semaines ; notre visite de contrôle tombe dans cet intervalle.' },
    { q: 'Que dois-je éviter après la pose du gel ?', a: 'Nettoyer la piste, pulvériser un insecticide ou déplacer le gel. Rangez en revanche sucre, fruits, confitures et croquettes dans des boîtes fermées, pour que les ouvrières se rabattent sur l’appât.' },
    { q: 'Le gel est-il placé hors de portée d’un enfant ou d’un chien ?', a: 'Oui : en très petites quantités, au fond de fentes, derrière l’électroménager ou dans des stations fermées. Prévenez-nous de la présence d’un enfant ou d’un animal ; nous vous montrons chaque emplacement avant de partir.' },
    { q: 'Comment distinguer une fourmi charpentière d’une fourmi pharaon ?', a: 'Tout les oppose : la charpentière est grande (7 à 15 mm) et sombre, liée au bois humide ; la pharaon est minuscule (1,5 à 2,5 mm) et jaune pâle, liée aux bâtiments chauffés. Comparez sur notre page [espèces de fourmis](/fourmis).' },
    { q: 'Des fourmis ailées sortent d’une plinthe : est-ce un nid dans la maison ?', a: 'Oui, très probablement. Recueillez quelques ailés, photographiez-les et vérifiez avec notre [outil d’identification](/identifier-nuisible) ; envoyez-nous ensuite la photo pour confirmer l’espèce.' },
    { q: 'Et si les fourmis reviennent après votre passage ?', a: 'La garantie joue douze mois : la même espèce revue dans une pièce traitée nous fait revenir compléter le traitement. Seules exigences : aucun insecticide sur l’appât, et un signalement rapide.' },
    { q: 'Vous déplacez-vous aussi autour de La Queue-en-Brie ?', a: 'Bien sûr, dans les huit communes limitrophes : [Ormesson-sur-Marne](/fourmis/ormesson-sur-marne), [Chennevières-sur-Marne](/fourmis/chennevieres-sur-marne), [Noiseau](/fourmis/noiseau), [Sucy-en-Brie](/fourmis/sucy-en-brie), [Santeny](/fourmis/santeny) et [Le Plessis-Trévise](/fourmis/le-plessis-trevise) dans le Val-de-Marne, [Pontault-Combault](/fourmis/pontault-combault) et Lésigny en Seine-et-Marne. Notre méthode complète est sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Comment demander un devis pour des fourmis à La Queue-en-Brie ?', a: 'Le moyen simple : une image de la fourmi et du chemin qu’elle emprunte, transmise par WhatsApp. Le téléphone, **07 68 07 72 19**, marche aussi. L’identification faite, le chiffrage vous arrive par écrit, gratuit et sans obligation d’accepter.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_QB,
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
      titre: 'Se débarrasser des fourmis à La Queue-en-Brie (94510) : 7 points clés',
      points: [
        '**Tarif** : dès 120 € TTC en appartement ; pavillon, jardin, commerce ou local sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Quatre espèces** : fourmi noire des pelouses et des murs, pharaon des bâtiments chauffés, charpentière des bois humides, Tetramorium des dallages.',
        '**Trouver l’entrée** : la piste est remontée avant tout produit.',
        '**Atteindre la reine** : un gel professionnel adapté, que les ouvrières rapportent au nid.',
        '**Pas d’aérosol** avant notre passage : le nid survit et l’appât perd son effet.',
        '**Garantie annuelle**, assortie d’un justificatif pour le propriétaire, la copropriété ou les services d’hygiène.',
        '**7j/7**, soirées comprises, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Les mesures, l’âge des reines et la vitesse d’action des appâts cités ici proviennent tous de travaux universitaires ou d’encyclopédies, référencés tout en bas. Pour voir les espèces côte à côte, rendez-vous sur notre page [fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Fourmi ou autre insecte ? Notre [aide à l’identification](/identifier-nuisible) vous oriente, et la page [traitement des fourmis](/services/fourmis) détaille notre protocole.',
    methodes: {
      titre: 'Appât, nid, joints, abords : notre traitement anti-fourmis à La Queue-en-Brie',
      intro: 'Colonie de lisière, charpentière près du Morbras, pharaon dans une résidence chauffée : chaque cas caudacien reçoit sa méthode.',
      items: [
        { t: 'Un gel adapté à l’espèce', x: 'Les fourmis cherchent tantôt du sucre, tantôt des protéines ou des graisses, selon l’espèce et la saison. Le gel choisi est posé en gouttelettes sur la piste et la colonie le partage jusqu’à la reine.' },
        { t: 'Une fourmilière à portée de main', x: 'Sous une dalle, dans un mur de pierre ou une lame de terrasse, notre technicien **Certibiocide** traite la fourmilière accessible en complément du gel ; pour la charpentière, il vise ses galeries dans le bois.' },
        { t: 'Les accès bouchés', x: 'Selon l’université du Kentucky, une colonne pistée jusqu’à son orifice doit ensuite trouver porte close : seuil, appui de fenêtre, traversée de câble ou de canalisation. Nous passons ces points en revue avec vous.' },
        { t: 'Abords et humidité', x: 'Haies et paillis à distance des murs, bois au sec, gouttières entretenues : dégager les façades figure parmi les conseils de l’université de Californie, et la charpentière dédaigne un bois sain.' },
        { t: 'À éviter absolument', x: 'Pulvériser la piste pendant que le gel agit, ou lancer un fumigène qui n’atteint pas le nid : quelques jours de calme, puis la colonie revient par ailleurs.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à La Queue-en-Brie : nos engagements de société de désinsectisation',
      items: [
        { t: 'Un prix connu d’avance', x: 'Appartement dès 120 € TTC ; devis gratuit et écrit pour un pavillon ou un local.' },
        { t: 'L’identification d’abord', x: 'Pas d’appât efficace sans espèce nommée.' },
        { t: 'La colonie visée', x: 'Notre objectif est l’élimination de la colonie, reine comprise.' },
        { t: 'Des professionnels certifiés', x: 'Techniciens Certibiocide, produits autorisés, doses faibles et hors de portée.' },
        { t: 'Des conseils utiles', x: 'Haies, joints, bois humide : vous comprenez comment la colonie est entrée.' },
        { t: 'Un suivi réel', x: 'Depuis Saint-Maurice, nous revenons contrôler, du vieux-village au Chemin Vert.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à La Queue-en-Brie : bons réflexes et erreurs',
      faire: [
        'Fermer **sucre, miel, gâteaux** et céréales.',
        'Ne pas laisser la **pâtée** de l’animal en libre-service.',
        'Observer où la **file** disparaît dans le mur ou le sol.',
        'Photographier une fourmi près d’un **objet de taille connue**.',
        'Noter toute **sciure** ou toute fourmi ailée.',
      ],
      eviter: [
        'Arroser les fourmis d’**aérosol**.',
        'Faire fumer une **cartouche fumigène**.',
        'Laver le trajet à la **javel** avant notre visite.',
        'Poser des **pièges du commerce** partout.',
        'Boucher l’**entrée** avant notre diagnostic.',
      ],
      note: 'Une colonne sur l’évier ou dans le placard à épicerie ? Lisez [comment se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) d’ici notre arrivée.',
    },
    tarifsIntro: 'Un traitement anti-fourmis à La Queue-en-Brie se chiffre d’après l’espèce rencontrée, l’étendue du logement et ce qu’il faut couvrir dehors (pelouse, terrasse, abri, véranda) ; vos photos nous servent de base pour le devis.',
    garantie: {
      titre: 'Fourmis de retour à La Queue-en-Brie : notre garantie',
      paras: [
        'Un retour s’explique en général par une colonie voisine qui a trouvé une nouvelle entrée, une jeune reine charpentière installée dans un bois humide, ou une pulvérisation trop précoce qui a tué les ouvrières avant qu’elles rapportent le gel.',
        '**Un an** durant, la réapparition de l’espèce traitée dans les mêmes pièces déclenche une nouvelle visite. Lorsque la source se trouve de l’autre côté de la haie ou dans les communs d’une résidence, notre compte rendu donne du poids à votre démarche auprès du voisin, du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences, établissements de La Queue-en-Brie : un plan anti-fourmis professionnel',
      intro: 'Commerces, zones d’activités, résidences, établissements de soins, écoles : chaque intervention se conclut par un rapport écrit.',
      items: [
        { t: 'Commerces et zones d’activités', x: 'Passage après fermeture, gel éloigné des denrées, attestation conforme au règlement (CE) 852/2004.' },
        { t: 'Résidences et bailleurs', x: 'Logements signalés et parties communes traités ensemble, rapport par logement.' },
        { t: 'Établissements de soins et écoles', x: 'Horaires fixés avec la direction, gel posé là où personne ne peut l’atteindre, zéro aérosol.' },
        { t: 'Artisans et bureaux', x: 'Après avoir reconnu l’espèce, notre exterminateur travaille quand vos locaux sont vides, et arrive dans un véhicule neutre si vous le demandez.' },
      ],
    },
    prevention: {
      titre: 'La Queue-en-Brie : empêcher les fourmis de revenir',
      items: [
        { t: 'Calfeutrer', x: 'Seuils, plinthes, joints de murs anciens, passages de tuyaux.' },
        { t: 'Dégager', x: 'Haies, massifs et paillis tenus à distance des façades.' },
        { t: 'Assécher', x: 'Terrasses ventilées, clôtures et seuils en bois entretenus, gouttières réparées.' },
        { t: 'Ranger', x: 'Miettes, fruits et poubelles fermées : rien à glaner.' },
        { t: 'Surveiller', x: 'Au printemps, un tour des seuils, de la terrasse et de l’abri de jardin révèle une nouvelle piste.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à La Queue-en-Brie (94510) : notre société de désinsectisation 7j/7',
      paras: [
        'Boutique alimentaire à la veille d’une inspection, berceau assiégé par une colonne, ailés qui jaillissent d’une plinthe : ces **urgences** prennent le pas sur le reste, y compris les soirs de semaine et le dimanche.',
        'Un message illustré sur WhatsApp, ou le **07 68 07 72 19** : le montant et le créneau vous parviennent dans l’instant. Notre **exterminateur** quitte Saint-Maurice avec le nécessaire pour chacune des quatre fourmis, à bord d’une voiture sans inscription si la discrétion compte pour vous.',
      ],
    },
    mairieNote: 'À La Queue-en-Brie, des fourmis qui viennent des caves ou des parties communes d’une résidence relèvent d’abord du syndic ou du bailleur : écrivez-lui. Sans réponse, et si la salubrité se dégrade, la mairie peut être saisie.',
  },
}

export default fiche
