import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Villiers-sur-Marne (refonte du 18/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/villiers-sur-marne.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94079', 'Villiers-sur-Marne')
const WIKI = wiki('Villiers-sur-Marne', 'marne bleue et fissures, ru de la Lande, occupation des sols, quartiers, logement, RER E, parcs')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un sol de marne bleue qui fissure les murs, des résidences des années 1960 et 1970, des pavillons des lotissements des années 1930, la lisière du bois Saint-Martin : à Villiers-sur-Marne, la souris trouve une fente à chaque façade et un abri à chaque étage. Nous la suivons jusqu’à son nid, la capturons, puis colmatons ses accès.',
  societe: {
    titre: 'Société de dératisation à Villiers-sur-Marne (94350) : un sol qui travaille, des murs qui s’ouvrent aux souris',
    paras: [
      'Villiers-sur-Marne compte **33 162 habitants** pour **4,32 km²**, soit **7 682 habitants au km²** (Insee). Contrairement à ce que suggère son nom, la Marne n’y coule pas : elle passe à moins de 800 mètres à l’ouest, à Bry. Le nom renvoie au sous-sol, fait notamment de **marne bleue**, une glaise que l’eau souterraine imbibe puis que la sécheresse rétracte ; Wikipédia note que les constructions en subissent les mouvements et que des **fissures** plus ou moins larges y apparaissent régulièrement.',
      'Or une souris domestique se glisse par une ouverture d’à peu près **6 mm** (université de Californie). Une lézarde au pied d’un mur, un enduit décollé autour d’une canalisation, un seuil qui s’est affaissé : à Villiers, le terrain fabrique lui-même des entrées. Le rongeur reste ensuite à moins de **9 mètres** de son nid. Notre **société de dératisation** cherche donc la fissure et le gîte avant tout traitement, puis referme ce que le sol a ouvert.',
      'Basés à **Saint-Maurice**, nos techniciens **Certibiocide** se déplacent à Villiers 7j/7, soirs et week-ends compris. L’ancien ru de la Lande, devenu égout souterrain sous la voie ferrée, intéresse surtout le rat : pour lui, consultez la [dératisation à Villiers-sur-Marne](/deratisation/villiers-sur-marne). Un appartement où les objets s’entassent jusqu’au plafond se prépare avec un [nettoyage Diogène à Villiers-sur-Marne](/nettoyage-diogene/villiers-sur-marne), et des démangeaisons venues du tapis relèvent plutôt des [puces à Villiers-sur-Marne](/puces/villiers-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '85,87 %', texte: 'du territoire de Villiers était occupé par des espaces construits en 2017, contre 1,58 % de terres agricoles, de forêts et d’espaces de nature (Wikipédia) : la souris y vit de bâtiment en bâtiment, rarement en plein champ.', source: WIKI },
    { valeur: '32,1 %', texte: 'des logements villiérains étaient des maisons individuelles en 2020 (Wikipédia) : près d’un foyer sur trois a une façade, un soubassement et parfois un vide sanitaire à surveiller.', source: WIKI },
    { valeur: '6 mm', texte: 'd’ouverture laissent passer une souris, rappelle l’université de Californie : sur un sol de marne qui fissure les maçonneries, cette mesure prend tout son sens.', source: UC_IPM_SOURIS },
    { valeur: '2 à 3 ans', texte: 'de vie pour une souris installée à l’abri d’un bâtiment, contre moins d’un an au-dehors (Wikipédia) : une maison chauffée prolonge sa vie et multiplie ses portées.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à Villiers-sur-Marne : résidences, centre, lotissements, lisière et équipements, cinq terrains différents',
    intro: 'Wikipédia recense une douzaine de quartiers, des **Hautes-Noues** au **Bois de Gaumont**, des **Boutareines** aux **Fontaines Giroux**. Ils racontent trois âges de la ville : le village et son centre, les lotissements des années 1930, puis les quartiers neufs de la ville nouvelle de **Marne-la-Vallée** dans les années 1960 et 1970. Pour la souris, nous en tirons cinq terrains, chacun avec ses cachettes et ses voies d’accès.',
    zones: [
      {
        nom: 'Les résidences collectives des années 1960 et 1970',
        texte: 'Les **Portes de Villiers**, les **Hautes-Noues**, les **Boutareines** et les **Luats** sont nés avec la ville nouvelle, sur d’anciens espaces vides ou agricoles. Quartier prioritaire depuis 2015, les Hautes-Noues rassemblaient en 2020 près d’un quart de la population (Wikipédia). Dans ces immeubles, la souris vit au sous-sol, dans les caves et les locaux à déchets, puis monte par les gaines et les colonnes. Le traitement d’un seul appartement règle rarement le problème : il faut agir aussi sur les parties communes, avec le bailleur ou le syndic, et fermer les passages autour des canalisations.',
        photo: photoVille('villiers-sur-marne', 'square-robert-lesage.jpg', 'Le square Robert-Lesage entre des résidences à Villiers-sur-Marne', 'Le **square Robert-Lesage**, entre des résidences : sous les immeubles, caves et locaux techniques donnent aux souris un abri hors du froid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Robert_Lesage_-_Villiers-sur-Marne_(FR94)_-_2023-03-17_-_1.jpg'),
      },
      {
        nom: 'Le centre et les maisons anciennes',
        texte: 'Le **Centre** réunit l’église Saint-Jacques-Saint-Christophe, la mairie, la bibliothèque, le bureau de poste et le cinéma Le Casino (Wikipédia) ; la mairie actuelle date de **1873**, élevée à la place d’un pavillon de chasse. Villiers garde aussi des maisons de moellons, comme celle qui accueille le **musée Émile-Jean**, fondé en 1973 par la société historique locale. Murs de pierre aux joints usés, caves, greniers sous charpente : sur un sol qui bouge, ces bâtisses offrent à la souris des interstices à chaque niveau. Dans les commerces du centre, nous travaillons avant l’ouverture ou après la fermeture.',
        photo: photoVille('villiers-sur-marne', 'musee-emile-jean.jpg', 'La maison au belvédère du musée Émile-Jean, murs de moellons et cyprès, à Villiers-sur-Marne', 'La maison du **musée Émile-Jean** et ses murs de moellons : dans une bâtisse de pierre, chaque joint creusé peut devenir un passage pour une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_%C3%89mile_Jean_-_Villiers-sur-Marne_(FR94)_-_2022-03-13_-_1.jpg'),
      },
      {
        nom: 'Le Bois de Gaumont et les lotissements des années 1930',
        texte: 'Dans les années 1930, des lotissements, notamment au **Bois de Gaumont**, transforment le village en petite ville de banlieue (Wikipédia). Un pavillon de cette époque a près d’un siècle. Vide sanitaire ventilé par des grilles, garage accolé, cave, extensions ajoutées au fil des décennies : sur la marne, chacun de ces raccords a pu bouger et s’ouvrir. La souris s’installe dans le garage ou sous le plancher, puis gagne la cuisine par le passage d’un tuyau. Nous examinons tout le soubassement, côté rue comme côté jardin, avant de poser les pièges.',
        photo: photoVille('villiers-sur-marne', 'chapelle-sacre-coeur-gaumont.jpg', 'La chapelle du Sacré-Cœur de Gaumont, son auvent de tuiles et sa pelouse à Villiers-sur-Marne', 'La **chapelle du Sacré-Cœur de Gaumont** : alentour, les pavillons des années 1930 ont garages, caves et vides sanitaires que la souris visite à l’automne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chapelle_Sacr%C3%A9_C%C5%93ur_-_Villiers-sur-Marne_(FR94)_-_2022-03-14_-_1.jpg'),
      },
      {
        nom: 'La lisière du bois Saint-Martin et du parc du Bois-Saint-Denis',
        texte: 'Au sud-est, le **bois Saint-Martin** se partage avec Noisy-le-Grand, Le Plessis-Trévise, Émerainville et Pontault-Combault ; la commune compte aussi le parc du **Bois-Saint-Denis**, le parc Cézanne ou le parc Gervaise (Wikipédia). Pour une souris, la lisière d’un bois offre graines, feuilles mortes et abris, mais l’hiver y est froid. Dès les premiers froids, les maisons proches deviennent le refuge le plus commode : abri de jardin, tas de bois, garage, puis cellier. Nous contrôlons d’abord les dépendances et les ouvertures basses de la façade qui regarde le bois.',
        photo: photoVille('villiers-sur-marne', 'bois-saint-martin-chemin.jpg', 'Un chemin sous les grands arbres dénudés du bois Saint-Martin', 'Un **chemin du bois Saint-Martin** en hiver : quand le froid s’installe sous les arbres, les souris des lisières cherchent la chaleur des maisons voisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bois_Saint_Martin_-_Noisy-le-Grand_(FR93)_-_2022-01-24_-_5.jpg'),
      },
      {
        nom: 'Écoles, collèges et pôle sportif',
        texte: 'Villiers compte huit écoles maternelles, sept élémentaires, dont le groupe **Léon-Dauer**, et deux collèges publics, **Pierre-et-Marie-Curie** et **les Prunais** ; un quartier entier, près des Richardets de Noisy-le-Grand, réunit gymnases, piscine et stades (Wikipédia). Cantines, offices, vestiaires, réserves de matériel, buvettes : ces lieux réunissent nourriture et cachettes, et restent vides la nuit, au moment où la souris sort. Dans un établissement recevant des enfants, nos postes sont verrouillés, hors de portée, reportés sur un plan, et les passages se font hors des heures d’accueil.',
        photo: photoVille('villiers-sur-marne', 'ecole-leon-dauer.jpg', 'La façade de meulière et de brique du groupe scolaire Léon-Dauer et ses arbres taillés', 'Le **groupe scolaire Léon-Dauer**, en meulière et brique : dans une école, chaque dispositif contre les souris reste verrouillé et hors de portée des élèves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_L%C3%A9on_Dauer_-_Villiers-sur-Marne_(FR94)_-_2022-03-13_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'La souris à Villiers-sur-Marne : quatre images pour l’identifier, elle et ses traces',
    intro: 'Dans une maison de Villiers, le premier indice est rarement l’animal : plutôt un paquet de riz percé, une traînée de petites crottes derrière la poubelle ou un bruit léger dans le doublage, le soir. La souris sort surtout juste après le crépuscule et un peu avant l’aube (université du Nebraska). Ces quatre photos aident à faire le tri ; la vôtre, par WhatsApp, nous permet de trancher.',
    items: [
      {
        nom: 'Mus musculus, la souris des maisons',
        texte: 'De la truffe au bout de la queue, elle mesure **13 à 18 cm**, dont **7,5 à 10 cm** de queue (université de Californie), et pèse **11 à 30 g** (Wikipédia). Elle franchit d’un saut une hauteur d’environ **25 cm** (université du Nebraska). Un jeune rat venu des égouts a une tête plus forte et des pattes plus épaisses ; au moindre doute, voyez [comment distinguer rat et souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : à Villiers, on la surprend le long d’une plinthe ou au fond d’un garage, rarement au milieu d’une pièce éclairée.' },
      },
      {
        nom: 'Des crottes de quelques millimètres',
        texte: 'Fines, sombres, longues de **3 à 6 mm** : une souris en dépose **50 à 75** chaque jour d’après l’université du Nebraska, derrière le réfrigérateur, dans le tiroir à couverts ou au pied d’un sac de croquettes. Pas de balai à sec : Santé publique France classe la souris parmi les rongeurs réservoirs de la **leptospirose**, et l’université de Californie cite **salmonellose** et **chorioméningite lymphocytaire** parmi les maladies associées. Pour lever le doute : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Crottes de **souris** et pièces de monnaie pour l’échelle : une image de ce type suffit pour chiffrer votre traitement à Villiers-sur-Marne.' },
      },
      {
        nom: 'Le placard visité et le nid caché',
        texte: 'Emballages grignotés sur un coin, miettes de carton, papier réduit en confettis, **odeur musquée** au fond d’un meuble : la souris a trouvé une réserve. Son nid, boule de fibres de papier, de tissu ou d’isolant, se loge dans le socle d’un meuble de cuisine, derrière un lave-vaisselle, dans un doublage fissuré ou un carton de cave. S’il se trouve derrière une cloison : [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_PLACARD, legende: 'Des crottes dans un **placard**, contre la cloison : dans une cuisine villiéraine, nous regardons aussi le socle des meubles et le coffrage des tuyaux.' },
      },
      {
        nom: 'Fissures et passages de 6 mm',
        texte: 'Lézarde de façade, joint décollé au pied d’un mur, passage de câble mal rebouché, grille de vide sanitaire déformée, seuil de garage affaissé : sur la marne, ces défauts sont plus que de l’usure, ce sont des portes. Pour les fermer, l’université du Nebraska conseille le **mortier**, le **treillis de cuivre**, la **fibre d’inox** ou un **grillage à maille de 6 mm**. Les entrées classiques : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans un interstice** entre pierre et mur : à Villiers, chaque fissure de soubassement mérite d’être bouchée.' },
      },
    ],
  },
  local: {
    titre: 'Villiers-sur-Marne vue par une souris : sol mouvant, hiver, ville nouvelle et grands axes',
    paras: [
      'Le sol est la première particularité de Villiers. La marne bleue gonfle quand l’eau souterraine la gorge, puis se rétracte après une sécheresse (Wikipédia). Au fil des saisons, les maisons et certains immeubles bougent : fissures en escalier sur une façade, enduits qui se détachent, dalles de garage qui se décollent du mur. Chaque mouvement peut rouvrir un passage qu’on croyait fermé. C’est pourquoi, ici, un traitement contre les souris se termine toujours par une vérification minutieuse des maçonneries, et pourquoi nous conseillons de refaire ce contrôle chaque automne.',
      'Le climat joue aussi son rôle : Météo-France range la commune sous un climat océanique altéré, à l’hiver froid (Wikipédia). Dehors, une souris vit en général moins d’un an ; à l’abri, deux à trois (Wikipédia). Une fois installée dans un logement chauffé, la femelle enchaîne **5 à 10 portées par an**, d’environ cinq ou six petits, après **18 à 21 jours** de gestation, et ses jeunes deviennent adultes vers **5 ou 6 semaines** (université de Californie). Agir dès les premières crottes de l’automne évite que deux ou trois souris deviennent une colonie au printemps.',
      'Villiers est l’une des portes de la ville nouvelle de Marne-la-Vallée, et cela se voit dans son économie : centre commercial des **Armoiries**, grandes enseignes des **Boutareines** vers Champigny, espace commercial des **Portes de Villiers**, l’**A4** au nord et à l’ouest (Wikipédia). Réserves, quais de livraison, palettes, emballages, locaux à déchets : un rongeur qui suit les marchandises y trouve abri après abri. Pour un professionnel, réceptionner les colis loin des stocks et vider les cartons chaque soir limite les cachettes.',
      'Enfin, la commune vit au rythme de ses transports : la gare **Villiers-sur-Marne - Le Plessis-Trévise** du RER E, place Pierre-Semard, une dizaine de lignes de bus, et le chantier de la future station **Villiers - Champigny - Bry** de la ligne 15, à l’ouest de la commune (Wikipédia). Autour des gares, commerces de passage, restauration rapide et immeubles se partagent caves et locaux techniques. La souris y circule par les gaines, d’un bâtiment à l’autre, ce qui justifie un traitement coordonné entre voisins.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Villiers-sur-Marne (94350) : notre méthode, de l’appel au colmatage',
    etapes: [
      { t: 'L’identification à distance', x: 'Une crotte photographiée à côté d’une pièce, un emballage rongé, une vidéo de l’animal : par WhatsApp ou au **07 68 07 72 19**, nous confirmons souris ou rat et vous donnons le prix du traitement. Un appartement démarre **dès 120 € TTC** ; une maison, un commerce, une école ou une copropriété sont chiffrés sur devis gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'Le relevé des fissures et du nid', x: 'Le technicien commence par l’extérieur : soubassement, grilles de vide sanitaire, seuils, passages de réseaux, fissures dues à la marne. Puis il entre : socles des meubles, coffrages, plinthes, cellier, garage, cave ou local technique. Chaque ouverture de 6 mm et plus est notée, avec l’endroit où le nid a été trouvé.' },
      { t: 'La pose du dispositif', x: 'Sur chaque passage, une paire de pièges mécaniques ou connectés, avec au plus 3 mètres entre deux paires (université de Californie) ; des plaques engluées contre les plinthes ; des **postes d’appâtage sécurisés** fermés à clé, chargés d’un biocide destiné aux professionnels et qui agit en plusieurs jours. Près d’un potager ou dans une école, le [piège multicapture Ekomille](/services/deratisation-ecologique) offre une voie sans raticide.' },
      { t: 'Colmater et contrôler', x: 'Une fois les captures faites, nous refermons chaque fissure et chaque passage au mortier, au treillis métallique ou au grillage fin. Une visite de contrôle suit, et un second passage si besoin ou selon ce que prévoit le devis. **Garantie un an**, attestation pour le propriétaire, le syndic, le bailleur ou le contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Villiers-sur-Marne (94350) : cinq cas que nous rencontrons ici',
    cas: [
      { t: 'La maison lézardée par la marne', x: 'Une fissure au pied de la façade, une autre autour du tuyau d’évacuation : la souris entre au garage, puis gagne la cuisine. Le traitement capture les occupants, puis nous rebouchons les fissures au mortier, posons une maille fine sur les grilles et notons les zones à surveiller après le prochain été sec.' },
      { t: 'L’appartement d’une résidence des années 1970', x: 'Crottes sous l’évier, sachet de pâtes percé : la souris monte de la cave en suivant les canalisations. Traitement du logement, jours autour des tuyaux refermés, puis compte rendu au bailleur ou au syndic pour que caves et locaux à déchets soient traités à leur tour.' },
      { t: 'Le pavillon des années 1930 au Bois de Gaumont', x: 'Grattements sous le plancher, odeur musquée dans le cellier : le vide sanitaire sert de couloir. Inspection de la cave aux combles, traitement du vide sanitaire et de la cuisine, grilles de ventilation doublées, bas de porte posé sur le garage.' },
      { t: 'La réserve d’un commerce vers les Boutareines', x: 'Cartons éventrés, crottes près des palettes, câbles entaillés. Le règlement (CE) 852/2004 oblige les exploitants alimentaires à se doter de procédures contre les nuisibles : postes numérotés, plan, registre, attestation pour l’inspection, et visites calées hors des heures de vente.' },
      { t: 'La maison voisine du bois', x: 'À l’automne, une souris quitte la lisière pour l’abri de jardin, puis la maison. Nous dégageons les sacs posés au sol, menons le traitement dans l’abri et le garage, et fermons les ouvertures basses de la façade. Si de gros terriers apparaissent dans la pelouse, il s’agit sans doute de rats : voyez la [dératisation à Villiers-sur-Marne](/deratisation/villiers-sur-marne).' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Villiers-sur-Marne : bailleur, locataire, syndic, qui prend en charge le traitement ?',
    paras: [
      'Villiers mêle propriétaires et locataires : en 2020, **50,9 %** des habitants possédaient leur logement (Wikipédia), et la ville respectait l’obligation de compter au moins 25 % de logements sociaux parmi ses résidences principales. En pavillon, le propriétaire occupant décide et règle. En location, le texte de référence est l’article 6 de la loi du 6 juillet 1989 : le bailleur remet un logement libre de toute infestation d’espèces nuisibles, et service-public.fr fait de l’absence d’animaux nuisibles l’un des critères de décence.',
      'Dans un immeuble, caves, locaux à déchets, parkings et gaines sont des parties communes. Leur traitement relève du bailleur social ou du syndic, et service-public.fr range la dératisation de ces espaces parmi les charges récupérables. Un courrier commun signé par plusieurs locataires de la même cage d’escalier, photos à l’appui, accélère en général la décision.',
      'Commerces, écoles et établissements doivent pouvoir montrer ce qu’ils font contre les nuisibles ; notre attestation précise les zones traitées, les fissures colmatées et les dates. Pour le détail des règles : [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour éliminer les souris à Villiers-sur-Marne ?', a: 'Un appartement, du studio près de la gare au grand logement en résidence, se traite **dès 120 € TTC**. Pavillon, commerce, école ou parties communes : devis gratuit sur photo ou après visite, connu avant le premier piège ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Pouvez-vous intervenir en urgence un samedi soir à Villiers ?', a: 'Oui, 7j/7, en soirée comme le week-end. Souris près d’un berceau, crottes dans la réserve d’un restaurant, câble rongé derrière le tableau électrique : expliquez la situation au téléphone ou sur WhatsApp, et nous convenons d’un créneau.' },
    { q: 'Ma maison est fissurée à cause de la marne : les souris passent-elles par là ?', a: 'C’est possible dès que la fente atteint environ 6 mm (université de Californie). Le sol de Villiers, qui gonfle et se rétracte, fissure régulièrement les constructions (Wikipédia). Nous repérons les lézardes utilisées par les souris, puis les comblons au mortier ou au treillis métallique.' },
    { q: 'La Marne ne traverse pas Villiers : d’où viennent alors les souris ?', a: 'Des bâtiments eux-mêmes, des jardins et des lisières. La souris domestique n’a pas besoin de point d’eau, sa nourriture lui suffit (université de Californie). L’ancien ru de la Lande, aujourd’hui égout souterrain, concerne plutôt le rat ; pour lui : [dératisation à Villiers-sur-Marne](/deratisation/villiers-sur-marne).' },
    { q: 'J’habite aux Hautes-Noues et les souris reviennent sans cesse : pourquoi ?', a: 'Parce qu’elles vivent probablement dans les caves ou chez un voisin et remontent par les colonnes. Rangement et pièges chez vous ne suffisent pas. Signalez-le par écrit au bailleur, si possible avec d’autres locataires : un traitement des parties communes suivi du colmatage règle le problème pour tout l’immeuble.' },
    { q: 'Notre pavillon du Bois de Gaumont a un vide sanitaire : faut-il le traiter ?', a: 'Si vous entendez gratter sous le plancher, oui. Le vide sanitaire relie le jardin à la maison par ses grilles d’aération. Nous y posons des pièges, doublons les grilles d’une maille de 6 mm et vérifions les passages de canalisations vers la cuisine.' },
    { q: 'Ma maison est en bordure du bois Saint-Martin : comment éviter les souris en hiver ?', a: 'Rentrez graines et croquettes dans des bidons fermés, éloignez le tas de bois de la façade, dégagez le pied des murs et bouchez les ouvertures basses. Contrôlez l’abri de jardin chaque automne : c’est la première étape de la souris avant la maison.' },
    { q: 'Je tiens un commerce dans la zone des Boutareines : quelles obligations face aux souris ?', a: 'Si vous manipulez des denrées, le règlement (CE) 852/2004 vous impose des procédures de lutte contre les nuisibles, à justifier lors d’un contrôle. Notre traitement repose sur des postes et pièges numérotés ; nous tenons le registre et fournissons l’attestation, en passant hors des heures d’ouverture.' },
    { q: 'Le chantier de la ligne 15 fait-il venir des souris chez moi ?', a: 'Nous ne pouvons pas l’affirmer pour une maison donnée. Ce qui compte, c’est l’état de votre bâtiment : une façade sans fissure, des grilles intactes et des seuils jointifs ne laissent pas entrer de rongeur, chantier ou pas. En cas de crottes, envoyez-nous une photo.' },
    { q: 'Des souris à la cantine ou au gymnase : comment intervenez-vous dans un équipement de la ville ?', a: 'À la demande de la collectivité ou du gestionnaire. Traitement par postes verrouillés hors de portée des enfants, plan de localisation, pièges dans les offices et les réserves, visites hors des heures d’accueil et registre de chaque passage.' },
    { q: 'Puis-je relâcher une souris vivante au parc du Bois-Saint-Denis ?', a: 'Ce n’est pas une bonne idée : l’université de Californie a constaté qu’une souris relâchée jusqu’à 800 mètres environ peut revenir, et le parc est entouré de logements. Si vous capturez vivant, bouchez les entrées tout de suite.' },
    { q: 'Je loue un appartement à Villiers : qui paie l’intervention ?', a: 'Le bailleur, en principe, puisque la loi du 6 juillet 1989 lui impose un logement exempt de nuisibles. Si les souris viennent des caves, c’est au bailleur ou au syndic de traiter les parties communes. Écrivez-lui en joignant des photos datées.' },
    { q: 'À quoi ressemblent des crottes de souris ?', a: 'À de petits bâtonnets sombres de 3 à 6 mm, regroupés le long des murs, dans les tiroirs ou derrière les appareils. Celles d’un rat sont bien plus grosses. Une photo avec une pièce de monnaie nous suffit pour vous répondre.' },
    { q: 'J’entends gratter dans le mur la nuit : est-ce une souris ?', a: 'Vraisemblablement. Elle se déplace surtout au crépuscule et avant l’aube, et peut sortir jusqu’à 40 fois par jour (université du Nebraska). Son nid peut se trouver dans l’isolant d’un doublage ; nous cherchons ses sorties pour y placer les pièges ([souris dans les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Comment désinfecter après le passage des souris ?', a: 'Aérez une demi-heure, portez des gants, pulvérisez de l’eau de Javel diluée (un volume pour neuf d’eau), patientez cinq minutes, essuyez au papier et jetez-le dans un sac fermé, conseillent les centres américains de contrôle des maladies. Balai et aspirateur à sec sont à proscrire ([prévenir la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris peut-elle abîmer l’installation électrique ?', a: 'Oui : elle ronge les gaines, et l’université de Californie rappelle que des fils rongés peuvent provoquer un incendie. Nous relevons les câbles attaqués pendant l’inspection et vous indiquons ceux qu’un électricien doit contrôler.' },
    { q: 'Les répulsifs à ultrasons marchent-ils contre les souris ?', a: 'Très peu, selon l’université de Californie ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)). La paille de fer, autre remède populaire, rouille et cède. Seul un vrai traitement (capture, recherche du nid, colmatage durable) donne un résultat.' },
    { q: 'Combien de visites faut-il pour se débarrasser des souris ?', a: 'Au moins deux : la pose du dispositif de traitement, puis un contrôle. Les pièges capturent dès les premières nuits, les appâts agissent en plusieurs jours (université de Californie). Un second passage est prévu si besoin ou selon le devis, et le colmatage empêche les suivantes d’entrer.' },
    { q: 'Doit-on sortir de chez soi pendant le traitement ?', a: 'Non. Les postes sont fermés à clé et les pièges placés hors de portée ; nous vous indiquons où ils se trouvent pour que personne ne les déplace. Signalez simplement la présence d’enfants ou d’animaux dès l’appel.' },
    { q: 'Intervenez-vous dans les communes voisines de Villiers-sur-Marne ?', a: 'Oui, notamment dans les communes limitrophes : [Bry-sur-Marne](/souris/bry-sur-marne) à l’ouest, [Champigny-sur-Marne](/souris/champigny-sur-marne), [Le Plessis-Trévise](/souris/le-plessis-trevise), et Noisy-le-Grand, en [Seine-Saint-Denis](/souris/seine-saint-denis). Pour tout le département : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Villiers-sur-Marne (94350) : sept repères pour agir vite',
      points: [
        '**Appartement dès 120 € TTC** ; pavillon, commerce, école ou immeuble sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**Le sol de marne fissure les murs** : chaque lézarde de 6 mm et plus est une entrée possible.',
        '**Le nid est proche** : moins de 9 mètres autour de l’endroit où la souris se montre.',
        '**En résidence**, caves, gaines et locaux à déchets se traitent avec le bailleur ou le syndic.',
        '**En pavillon**, vide sanitaire, garage, abri de jardin et soubassement passent à l’inspection.',
        '**Pièges, glu, boîtiers verrouillés** ou multicapture sans raticide, selon le lieu et les occupants.',
        '**Techniciens Certibiocide**, 7j/7, garantie d’un an et attestation remise après le traitement.',
      ],
    },
    barometre: 'Dimensions, poids, rythme de reproduction, crottes, rayon d’action : ces données viennent des universités de Californie et du Nebraska, de Santé publique France, de l’Insee et de Wikipédia. Pour aller plus loin : [notre page sur la souris](/services/souris).',
    interventionNote: 'Pour voir un chantier réel, lisez [notre capture à la plaque engluée dans le 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Et pour une location de courte durée, [une souris dans un logement loué à la nuitée](/blog/souris-airbnb-saint-maur-des-fosses).',
    methodes: {
      titre: 'Capture, glu, appâts sécurisés, colmatage : nos solutions contre les souris à Villiers-sur-Marne',
      intro: 'Une maison fissurée, une résidence à sous-sol, une réserve de commerce ou une cantine demandent chacune leur dispositif. Voici comment notre dératiseur organise l’élimination des souris.',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Posés par deux sur les trajets. Les versions connectées préviennent dès qu’une souris est prise, utile pour une cave, un local technique ou une réserve fermée le week-end.' },
        { t: 'Plaques engluées', x: 'Couchées contre les murs, là où la souris longe la paroi, et relevées à chaque visite. Jamais à portée d’un enfant ou d’un animal.' },
        { t: 'Postes d’appâtage fermés à clé', x: 'Garnis par un technicien **Certibiocide** d’un produit biocide professionnel qui agit en plusieurs jours. Ils conviennent aux sous-sols, aux caves et aux grands locaux.' },
        { t: 'Multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans produit : pour une école, un jardin potager ou une maison avec chat et chien.' },
        { t: 'Colmatage des fissures', x: 'Mortier, treillis métallique, fibre d’inox ou grillage à maille de 6 mm (université du Nebraska) : sur la marne, c’est l’étape qui fait tenir le résultat.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi faire appel à notre société de dératisation à Villiers-sur-Marne : six engagements',
      items: [
        { t: 'Le prix connu au départ', x: 'Par photo ou téléphone : dès 120 € TTC pour un appartement, devis gratuit pour le reste.' },
        { t: 'Un dératiseur attentif au bâti', x: 'Fissures, seuils, grilles, passages de réseaux : le diagnostic tient compte du sol de Villiers.' },
        { t: 'Une certification obligatoire', x: 'Nos techniciens détiennent le Certibiocide, requis pour utiliser des biocides professionnels.' },
        { t: 'Des accès refermés', x: 'Après les captures, chaque fissure et chaque passage repérés sont colmatés.' },
        { t: 'Un document pour vos démarches', x: 'Attestation détaillée pour le bailleur, le syndic, l’école ou l’inspection d’hygiène.' },
        { t: 'Une réponse rapide en urgence', x: 'Depuis Saint-Maurice, tous les jours, avec un véhicule banalisé si vous le souhaitez.' },
      ],
    },
    attente: {
      titre: 'Souris à Villiers-sur-Marne : ce qu’il faut faire, et ne pas faire, avant notre arrivée',
      faire: [
        'Ranger pâtes, riz, céréales et croquettes dans des **contenants hermétiques en verre ou en métal**.',
        'Vider la **poubelle** chaque soir et garder le couvercle fermé.',
        'Prendre en photo les **crottes** et les **fissures** suspectes du soubassement.',
        'Noter les **pièces et les horaires** où vous entendez ou voyez la souris.',
        'Libérer l’accès au **garage**, au vide sanitaire, au cellier et à la cave.',
      ],
      eviter: [
        'Passer l’**aspirateur ou le balai** sur les crottes, même sèches et peu visibles.',
        'Boucher les fissures **avant notre passage** : elles nous montrent le chemin.',
        'Disperser des **raticides du commerce** dans les placards.',
        'Laisser **graines et croquettes** dans des sacs ouverts au garage.',
        'Compter sur un **répulsif électronique** pour régler la question.',
      ],
      note: 'Une souris vient de traverser la cuisine ? Les bons réflexes : [que faire avec une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Villiers-sur-Marne, le prix tient compte du lieu (appartement, pavillon, commerce, établissement, parties communes), des pièces concernées et du nombre de fissures et de passages à colmater. Appartement dès 120 € TTC, devis gratuit pour tout le reste.',
    garantie: {
      titre: 'Souris de retour à Villiers-sur-Marne ? Notre garantie d’un an',
      paras: [
        'Sur un sol de marne, une nouvelle fissure peut s’ouvrir après un été sec ; ailleurs, une cave voisine non traitée ou une gaine commune peuvent suffire à faire revenir une souris.',
        'Pendant **un an**, nous revenons constater, trouver l’accès en cause et traiter à nouveau les lieux couverts par le devis. Si l’origine se situe dans les parties communes, notre rapport écrit soutient votre demande.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles et résidences de Villiers-sur-Marne : un suivi contre les souris',
      intro: 'Marchandises souillées, câbles coupés, contrôle d’hygiène défavorable : pour un professionnel ou un gestionnaire, une souris coûte cher. Nous calons le suivi sur l’activité.',
      items: [
        { t: 'Grandes surfaces et commerces', x: 'Réserves, quais et locaux à déchets surveillés par postes numérotés, avec registre et attestation (règlement 852/2004).' },
        { t: 'Restauration et métiers de bouche', x: 'Visites avant le service ou après la fermeture, dispositif hors de la vue des clients.' },
        { t: 'Bailleurs et syndics', x: 'Caves, gaines et locaux à déchets traités en une fois, compte rendu par cage d’escalier.' },
        { t: 'Écoles et équipements sportifs', x: 'Postes verrouillés, plan de localisation, interventions hors des heures d’accueil.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : protéger durablement votre logement de Villiers-sur-Marne des souris',
      items: [
        { t: 'Les fissures', x: 'Après chaque été sec, faites le tour de la façade : une lézarde nouvelle de 6 mm ou plus doit être rebouchée.' },
        { t: 'Les grilles et les seuils', x: 'Grilles de vide sanitaire intactes, bas de porte sur le garage, passages de câbles jointés.' },
        { t: 'Les réserves', x: 'Croquettes, graines et denrées dans des bidons ou des boîtes fermés, jamais au sol.' },
        { t: 'Le jardin', x: 'Tas de bois éloigné des murs, composteur fermé, abri de jardin rangé et contrôlé.' },
        { t: 'Le piège sentinelle', x: 'Un piège laissé au garage ou derrière le réfrigérateur révèle tout de suite un retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Villiers-sur-Marne (94350) : un exterminateur joignable 7j/7',
      paras: [
        'Une souris dans la chambre d’un nourrisson, une réserve souillée à la veille d’un contrôle, un câble entaillé près du compteur : ces **urgences** sont traitées en priorité, soirées et week-ends compris.',
        'Téléphonez au **07 68 07 72 19** ou envoyez une photo par WhatsApp : prix et créneau vous sont donnés rapidement. Le technicien part de Saint-Maurice avec pièges, boîtiers sécurisés et matériel de colmatage pour engager l’élimination dès la première visite.',
      ],
    },
    mairieNote: 'À Villiers-sur-Marne, les souris d’un immeuble se signalent d’abord au bailleur ou au syndic. Si un terrain à l’abandon ou un logement insalubre voisin entretient le problème malgré vos démarches, vous pouvez saisir la mairie pour une question d’hygiène et de salubrité.',
  },
}
export default fiche
