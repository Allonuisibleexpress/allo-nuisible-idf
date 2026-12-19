import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Villeneuve-le-Roi (refonte du 19/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94077) et extrait Wikipédia du
// dossier maquettes/outils/derat-blocs/dossiers/villeneuve-le-roi.txt (Seine à l’est, aéroport d’Orly à l’ouest, coteau, pavillons,
// Haut-Pays, kiosque Art nouveau, routes D136, D5, D266, D249, bas de la ville réaménagé, darses, cité Paul-Bert, menhir, lotissement
// de la Faisanderie de 102 hectares dès 1898, commerces, mairie installée dans un ancien château, promenade de Seine, deux fleurs).
// Écartés : date du kiosque (1907 ou 1910 selon le passage), personnes nommées (seigneurs, rois, élus, propriétaire du château),
// enseignes et adresses des supermarchés, nom de la résidence seniors, superficie du Parc en Seine (absente), chiffres du climat
// (absents), comparaison du bâti avec Orly et Villeneuve-Saint-Georges, ligne de RER (absente de l’extrait).
// Voisines : Orly et Villeneuve-Saint-Georges (« ses voisins », extrait), Ablon-sur-Seine (limitrophe selon l’extrait d’Ablon).
// Photos : la mairie-château est inédite ; ancienne-mairie.jpg écartée (emplacement inconnu). Les quinze autres photos de la ville
// servent déjà aux pages cafards, fourmis et puces : vue aérienne des pavillons (cafards), église du Haut-Pays (fourmis), kiosque
// (cafards) et promenade des Mariniers (puces) sont reprises faute d’autre image pour ces secteurs, avec un texte alternatif réécrit.
const GEO = geo('94077', 'Villeneuve-le-Roi')
const WIKI = wiki('Villeneuve-le-Roi', 'Seine, aéroport, coteau, pavillons, Haut-Pays, kiosque, routes, darses, Faisanderie, commerces, mairie')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillons étagés du plateau d’Orly jusqu’à la Seine, maisons paysannes du Haut-Pays, garages et sous-sols du lotissement de la Faisanderie : à Villeneuve-le-Roi, la souris grise passe du jardin à la cuisine par une fente de 6 mm. Nous repérons son nid, posons pièges et postes fermés à clé, puis colmatons chaque entrée.',
  societe: {
    titre: 'Société de dératisation à Villeneuve-le-Roi (94290) : une commune de maisons entre piste et fleuve',
    paras: [
      'Sur ses **8,44 km²**, Villeneuve-le-Roi loge **21 000 habitants**, d’après le découpage administratif de l’Insee. Wikipédia la fait commencer sur le **plateau de l’aéroport d’Orly**, à l’ouest, puis dévaler à flanc de **coteau** jusqu’à la **Seine**, à l’est. Le pavillon y tient une large place, et le **Haut-Pays** garde des maisons de l’ancien village agricole. Pour une souris, c’est un terrain rêvé : garage, cave ou sous-sol dans chaque maison, haie et abri à outils dans chaque jardin.',
      'Ce petit rongeur s’installe avec trois fois rien. Un trou de **6 mm** autour d’une canalisation lui ouvre la maison, et ce qu’il grignote couvre ses besoins en eau, sans flaque ni robinet (université de Californie). Il bouge peu : son nid se cache d’ordinaire à **moins de 9 mètres** du placard pillé. Notre **société de dératisation** démarre donc chaque traitement par la recherche de ce nid et du trajet de l’animal.',
      'Titulaires du **Certibiocide**, nos techniciens rejoignent Villeneuve-le-Roi depuis **Saint-Maurice** du lundi au dimanche, en soirée comme le week-end, pour chaque traitement. Des rats sur les berges ou dans le compost ? Voyez la [dératisation à Villeneuve-le-Roi](/deratisation/villeneuve-le-roi). Des puces rapportées par le chat ou le chien ? Consultez [puces à Villeneuve-le-Roi](/puces/villeneuve-le-roi). Maison trop encombrée pour être inspectée ? Un [nettoyage Diogène à Villeneuve-le-Roi](/nettoyage-diogene/villeneuve-le-roi) passe d’abord.',
    ],
  },
  chiffres: [
    { valeur: '2 489 hab/km²', texte: 'd’après les chiffres Insee de la commune : une ville de maisons où chaque parcelle fournit aux souris jardin, garage et sous-sol, et où aucune clôture ne leur barre la route.', source: GEO },
    { valeur: '102 ha', texte: 'couverts par le lotissement du parc de la Faisanderie, mis en chantier à partir de 1898 (Wikipédia) : plus d’un siècle de pavillons posés sur caves, sous-sols et vides sanitaires, des recoins tièdes à profusion pour un nid.', source: WIKI },
    { valeur: '6 mm', texte: 'de jour sous une porte de garage ou autour d’une arrivée de gaz : la souris n’a pas besoin de plus pour entrer chez vous, note l’université de Californie.', source: UC_IPM_SOURIS },
    { valeur: '40 sorties', texte: 'quotidiennes au maximum pour une souris en quête de nourriture, de préférence au crépuscule et avant l’aube (université du Nebraska) : un va-et-vient continu entre le jardin et la cuisine.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Villeneuve-le-Roi : du haut du coteau aux darses, cinq secteurs à surveiller',
    intro: 'La commune se lit de haut en bas, comme son coteau : le **plateau** près des pistes, le **Haut-Pays** rural, le **centre** du kiosque, la **mairie** et son parc, puis le **bas de la ville** au bord de la Seine. Cinq secteurs, cinq manières d’héberger une souris.',
    zones: [
      {
        nom: 'Le plateau, les pistes d’Orly et les pavillons le long des voies',
        texte: 'À l’ouest, la **D136** longe les pistes de l’aéroport d’Orly, et des rangées de toits de tuiles bordent les **voies ferrées**. Pour un pavillon de ce secteur, jardin, garage et sous-sol éventuel sont les points à contrôler. La souris grise y arrive par le bas : seuil de garage déformé, grille de ventilation du vide sanitaire, gaine qui traverse le mur. Nous faisons le tour extérieur avant d’entrer, pour noter chaque ouverture de 6 mm et plus.',
        photo: photoVille('villeneuve-le-roi', 'pavillons-voie-ferree-vue-aerienne.jpg', 'Toits de tuiles rouges de maisons individuelles vus du ciel, avec une ligne de chemin de fer, à Villeneuve-le-Roi', 'Les **pavillons alignés le long des voies ferrées** : sous ces toits, garages et sous-sols servent de base arrière aux souris avant la montée vers la cuisine.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_de_Villeneuve_le_Roi_02.jpg'),
      },
      {
        nom: 'Le Haut-Pays, l’ancien village agricole',
        texte: 'Ce quartier conserve des maisons du temps où Villeneuve-le-Roi vivait de la terre, et son **église Saint-Pierre-Saint-Paul** est classée monument historique. Dans ce bâti ancien, murs de pierre, caves et dépendances vieillissent : la maçonnerie se fissure et laisse des joints creux par lesquels une souris se faufile. Ici, le traitement s’achève par un colmatage au mortier, compatible avec ces vieux murs.',
        photo: photoVille('villeneuve-le-roi', 'eglise-saint-pierre-saint-paul.jpg', 'Clocher et façade de pierre de l’église paroissiale du Haut-Pays, à Villeneuve-le-Roi', 'L’**église Saint-Pierre-Saint-Paul**, monument du Haut-Pays : dans ce quartier ancien, les joints de pierre fatigués des maisons laissent passer les souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saints_Pierre_Paul_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_3.jpg'),
      },
      {
        nom: 'Le centre-ville et le kiosque de la place Amédée-Soupault',
        texte: 'Au cœur de la commune, le **kiosque** Art nouveau en béton, ciment et fer forgé servait jadis aux concerts du dimanche, destinés à attirer des acheteurs de terrains. La ville compte aussi supermarchés, boulangeries, restaurants et commerçants indépendants (Wikipédia). Une réserve de boulangerie, avec sa farine et la chaleur des fours, comble une souris. Chez un commerçant de bouche, nous intervenons hors des heures d’accueil de la clientèle.',
        photo: photoVille('villeneuve-le-roi', 'kiosque-place-amedee-soupault.jpg', 'Kiosque à musique aux décors végétaux en fer forgé et béton, sur une place arborée de Villeneuve-le-Roi', 'Le **kiosque Art nouveau**, emblème de la commune : chez les commerçants de la ville, réserves et arrière-boutiques réclament une veille régulière contre les souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Place_Am%C3%A9d%C3%A9e_Soupault_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_4.jpg'),
      },
      {
        nom: 'La mairie-château, son parc et le menhir',
        texte: 'La **mairie** occupe un ancien château, et son parc abrite le **menhir de la Pierre-Fitte**, trace d’une présence humaine dès le Néolithique (Wikipédia). Un bâtiment ancien entouré d’arbres et de pelouses peut offrir à une souris ce qu’elle recherche : combles, locaux de rangement, cartons d’archives, avec un espace vert à deux pas. Dans ce type d’édifice, le dératiseur inspecte les gaines techniques et les passages de câbles autant que les pièces de vie, avant de fixer le traitement.',
        photo: photoVille('villeneuve-le-roi', 'mairie-chateau.jpg', 'La mairie de Villeneuve-le-Roi, installée dans un ancien château', 'La **mairie installée dans un ancien château** : dans les bâtiments anciens bordés de verdure, combles et réserves d’archives offrent aux souris papier et calme.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'En contrebas : darses, promenade de Seine et constructions récentes',
        texte: 'Le long du fleuve, **8 hectares** laissés à l’abandon ont été reconstruits entre 2008 et 2012 : pavillons, copropriétés, crèche et résidence pour seniors. Tout près, les **anciennes darses** des chantiers de Seine sont redevenues sauvages, et une **promenade arborée** suit la berge, en cours de requalification (Wikipédia). L’été, la souris court les herbes hautes des friches ; aux premiers froids, elle gagne parkings et locaux communs des immeubles neufs.',
        photo: photoVille('villeneuve-le-roi', 'promenade-des-mariniers.jpg', 'Portail en arc donnant sur un chemin ombragé qui longe la Seine, à Villeneuve-le-Roi', 'L’**entrée de la promenade des Mariniers**, côté Seine : à l’automne, les souris des talus cherchent refuge dans les immeubles et maisons du bas de la ville.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_Acc%C3%A8s_Promenade_Mariniers_-_Villeneuve-le-Roi_(FR94)_-_2022-06-04_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Villeneuve-le-Roi : la reconnaître, elle et ses indices, en quatre images',
    intro: 'Discrète, la souris grise sort à la nuit tombante et dans les heures sombres qui précèdent le lever du jour, selon l’université du Nebraska. On la découvre donc par ce qu’elle abandonne sur son passage, dans un sous-sol du plateau comme dans une remise du Haut-Pays. Ces quatre images aident à identifier ses indices ; pour un avis rapide, envoyez-nous une photo sur WhatsApp.',
    items: [
      {
        nom: 'La souris grise (Mus musculus)',
        texte: 'Du museau à l’extrémité de la queue, elle atteint **13 à 18 cm** ; la queue en représente à elle seule **7,5 à 10 cm** (université de Californie). Sur la balance : de **11 à 30 g** (Wikipédia). Une fente de 6 mm la laisse passer, et un bond d’**environ 25 cm** de haut ne lui pose aucun problème (université du Nebraska). Un rat juvénile lui ressemble à s’y méprendre : comparez oreilles, tête et pattes avec [notre guide rat ou souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris grise** : celle qui traverse le garage d’un pavillon du plateau ou longe le mur d’une cuisine près de la Seine.' },
      },
      {
        nom: 'Ses crottes, un indice qui ne trompe pas',
        texte: 'Fines, foncées, d’une taille de **3 à 6 mm**, elles s’amassent à vue d’œil : **50 à 75** déposées chaque jour par un seul animal, calcule l’université du Nebraska. Elles parsèment les rayonnages du sous-sol, derrière le lave-linge, au fond de la huche à pain. Ménage prudent : Santé publique France classe ce rongeur parmi les porteurs de **leptospirose**, et l’université de Californie lui associe deux autres infections, la **salmonellose** et la **chorioméningite lymphocytaire** (voir [crottes : rat ou souris ?](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes de souris** comparées à des pièces : à Villeneuve-le-Roi, regardez sur l’établi du garage et sous l’évier.' },
      },
      {
        nom: 'Le placard visité et le nid caché',
        texte: 'Un paquet de riz entamé par le bas, du carton réduit en confettis, des relents **musqués** dès qu’on ouvre la porte : voilà le garde-manger de la souris. Son nid, pelote de papier, de laine de verre ou de tissu mâchés, se cache à l’abri : dans un carton du sous-sol, sous le bac de douche, au fond d’un meuble bas ([une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des déjections le long d’une cloison, au fond d’un meuble : chez les Villeneuvois, le cellier et l’arrière des buffets font partie de notre tournée d’inspection.' },
      },
      {
        nom: 'Les fentes de façade, ses portes d’entrée',
        texte: 'Joint de pierre creusé, grille d’aération sans grillage, gaine électrique mal rebouchée, porte de cave qui ferme mal : tout interstice d’au moins **6 mm** laisse entrer la souris. Pour obturer ces trous, l’université du Nebraska cite quatre matériaux : **cuivre en treillis**, **laine d’inox**, **grillage aux mailles de 6 mm**, **mortier** ([les entrées des souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une souris blottie dans l’interstice d’une façade : sur les vieilles bâtisses villeneuvoises, nous passons chaque joint ouvert à la lampe.' },
      },
    ],
  },
  local: {
    titre: 'Villeneuve-le-Roi vue par une souris : sous-sols, coteau, hiver et commerces',
    paras: [
      'Quand un pavillon villeneuvois a un étage enterré ou un vide sous le plancher (sous-sol aménagé en garage, cave, buanderie, chaufferie), ces pièces restent hors gel, on y entrepose ce qui encombre (cartons, vieux textiles, journaux), et on y passe peu. Si un sac de croquettes ou de graines pour oiseaux y traîne, la souris a tout sous la patte. Retirer cette nourriture fait partie intégrante du traitement, au même titre que les pièges.',
      'Météo-France classe Villeneuve-le-Roi en climat océanique altéré, hivers froids compris, rapporte Wikipédia. Dehors, une souris dépasse rarement un an ; sous un toit, elle tient deux à trois ans (Wikipédia). Dès l’automne, celles des jardins, des friches du bas de la ville et des talus du coteau cherchent un refuge tiède. Une fois dedans, la reproduction ne s’arrête plus : entre **5 et 10 portées** annuelles d’environ cinq ou six souriceaux, une gestation de 18 à 21 jours, et des petits eux-mêmes féconds dès **5 ou 6 semaines** (université de Californie).',
      'Le coteau joue aussi son rôle : entre le plateau et la Seine, les terrains en pente reposent parfois sur des murets de soutènement. Une fissure dans l’un d’eux, un regard descellé ou une marche de perron disjointe deviennent des passages. Sur les parcelles en pente, nous contrôlons surtout le pied des façades côté amont, là où la terre touche le mur.',
      'Côté commerces, Villeneuve-le-Roi aligne supermarchés, boulangeries, restaurants, restauration rapide, garages et négoces de matériaux (Wikipédia). Chaque livraison, chaque carton stocké peut transporter ou nourrir une souris. Les entreprises de l’alimentation doivent organiser une lutte contre les nuisibles (règlement européen 852/2004) ; notre plan de dispositifs numérotés et notre cahier de visites leur en fournissent la preuve.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Villeneuve-le-Roi (94290) : notre méthode en 4 temps',
    etapes: [
      { t: 'Une photo, un prix', x: 'Un cliché des crottes ou des sachets percés via WhatsApp, ou un coup de fil au **07 68 07 72 19**, et nous savons s’il s’agit d’une souris ou d’un rat. Le traitement est chiffré avant tout déplacement : **dès 120 € TTC** en appartement ; pavillon, commerce et copropriété font l’objet d’un devis ([tarifs de dératisation](/tarifs/deratisation)).' },
      { t: 'La traque du nid et des entrées', x: 'Le technicien suit les traces du placard jusqu’au nid : sous-sol, garage, cellier, combles, doublages. Il fait ensuite le tour de la maison pour relever chaque ouverture de 6 mm et plus, du seuil de garage à la grille de vide sanitaire, en passant par les joints des vieux murs.' },
      { t: 'La pose des dispositifs', x: 'Des pièges mécaniques ou connectés vont toujours en duo, espacés de 3 mètres maximum sur le parcours de la souris (université de Californie). S’y ajoutent des plaques engluées collées aux plinthes et des **postes d’appâtage** cadenassés, chargés d’un biocide à usage professionnel. Vous refusez le raticide ? Le [piège multicapture Ekomille](/services/deratisation-ecologique) offre une autre voie.' },
      { t: 'Le colmatage, puis le contrôle', x: 'Quand plus rien ne se prend, les trous sont obturés : grillage serré, laine d’inox, treillis ou mortier selon le support. Nous repassons ensuite vérifier l’absence de nouvelles traces, puis prévoyons un second passage si besoin. Notre **garantie d’un an** couvre ce traitement, et l’attestation remise sert auprès de votre propriétaire, de votre syndic ou d’un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Villeneuve-le-Roi (94290) : cinq cas typiques de la commune',
    cas: [
      { t: 'Le sous-sol garage d’un pavillon du plateau', x: 'Crottes sur l’établi, sac de terreau éventré, isolant arraché sous le plafond : la souris a pris ses quartiers au sous-sol et monte la nuit vers la cuisine par l’escalier intérieur ou la gaine de chauffage. Nous piégeons les deux niveaux, puis nous refermons le bas de la porte de garage et les passages de tuyaux.' },
      { t: 'La maison ancienne du Haut-Pays', x: 'Murs de pierre aux joints creux, cave ancienne, remise attenante : les entrées sont multiples et parfois cachées derrière du lierre. Un tour complet de la maison conditionne la réussite du traitement. Pièges dans la cave et le cellier, colmatage au mortier, grillage fin sur les soupiraux.' },
      { t: 'L’appartement récent du bas de la ville', x: 'Souris aperçue dans la cuisine d’une copropriété construite près de la Seine : elle circule par les gaines communes et les locaux du sous-sol. Le logement reçoit son traitement, les canalisations sont rejointoyées, et vous repartez avec un compte rendu à transmettre au syndic, chargé des sous-sols.' },
      { t: 'La boulangerie ou le restaurant villeneuvois', x: 'Farine répandue sous un sac troué, déjections au pied du pétrin, inspection sanitaire annoncée : nous numérotons les postes, piégeons la réserve, tenons le cahier de suivi et délivrons l’attestation, toujours en dehors du service. Des crottes de plus d’un centimètre trahissent un rat : la [dératisation à Villeneuve-le-Roi](/deratisation/villeneuve-le-roi) prend alors le relais.' },
      { t: 'Le garage automobile ou l’entrepôt de matériaux', x: 'Câbles de véhicules rongés, cartons d’emballage déchiquetés pour faire un nid : dans un local professionnel, la souris abîme du matériel coûteux. Une gaine dénudée par ses dents peut mettre le feu, avertit l’université de Californie. Notre exterminateur installe des pièges connectés, suivis à distance, et ferme les accès du bâtiment.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Villeneuve-le-Roi : propriétaire, locataire ou copropriété, qui prend en charge ?',
    paras: [
      'Locataire d’une maison ou d’un appartement, vous pouvez invoquer la loi du 6 juillet 1989, dont l’article 6 interdit de louer un bien infesté par des nuisibles ou des parasites. Sur service-public.fr, la définition du logement décent exclut aussi la présence d’animaux nuisibles. Les souris occupaient déjà les lieux à votre arrivée ? Adressez un courrier au propriétaire, photos datées en pièce jointe, pour qu’il commande le traitement.',
      'Dans les copropriétés du bas de la ville, sous-sols, parkings, locaux à poubelles et gaines relèvent des espaces communs. C’est au syndic d’en commander la dératisation, et service-public.fr range cette dépense dans les charges récupérables, refacturées au locataire. Un appartement traité isolément, au-dessus d’un sous-sol infesté, sera de nouveau visité : alertez le syndic sans attendre.',
      'Propriétaire occupant d’un pavillon, vous décidez seul et réglez la facture. Commerçant, vous devez prouver vos actions contre les nuisibles en cas de contrôle. Dans les deux cas, notre attestation recense pièces visitées et trous obturés. Les règles complètes sont expliquées ici : [location, copropriété et nuisibles : qui règle la note ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour chasser les souris d’un appartement villeneuvois ?', a: '**Dès 120 € TTC** pour un appartement, montant confirmé avant tout déplacement. Pavillon avec sous-sol, boutique ou parties communes : le devis, gratuit, se fait sur vos photos ou lors d’une visite ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris dans la maison le dimanche soir : pouvez-vous venir en urgence ?', a: 'Oui, notre équipe tourne 7j/7, soirées et fins de semaine incluses. Souris près d’un berceau, câbles mordillés à côté du compteur, commerce à la veille d’un contrôle : téléphonez ou envoyez un cliché, et nous calons l’heure de passage et le prix depuis Saint-Maurice.' },
    { q: 'Mon pavillon près des pistes d’Orly a un sous-sol : les souris s’y installent-elles ?', a: 'C’est l’endroit à inspecter avant tout. Un sous-sol garde une température douce, sert de débarras et reçoit peu de visites. La souris y installe son nid dans un carton ou derrière un meuble, puis monte vers la cuisine par l’escalier ou les gaines. Nous traitons les deux niveaux et refermons les passages entre eux.' },
    { q: 'J’habite une maison ancienne du Haut-Pays : pourquoi les souris réapparaissent-elles à chaque saison froide ?', a: 'Parce que les murs de pierre se fissurent et que les joints se creusent : les entrées se renouvellent avec le temps. Une souris passe par 6 mm. Il faut un tour complet de la maison, cave et remise comprises, suivi d’un colmatage au mortier et d’un grillage fin sur les soupiraux, pour casser ce cycle.' },
    { q: 'Le jardin de mon pavillon descend vers la Seine : les souris viennent-elles du fleuve ?', a: 'Non, la souris grise ne dépend pas de l’eau : elle se contente de l’humidité de sa nourriture (université de Californie). Elle sort plutôt des haies et des tas de bois. Le rongeur des berges est le surmulot ; pour des terriers au fond du jardin, voyez la [dératisation à Villeneuve-le-Roi](/deratisation/villeneuve-le-roi).' },
    { q: 'Les darses redevenues sauvages favorisent-elles les souris dans les maisons proches ?', a: 'Les friches abritent des petits rongeurs l’été ; quand les nuits fraîchissent, les maisons voisines sont visitées d’abord. Bouchez les ouvertures de plus de 6 mm avant l’hiver et rangez graines et croquettes dans des bidons fermés.' },
    { q: 'Je vis dans une copropriété récente du bas de la ville : qui doit traiter le sous-sol ?', a: 'Le syndic. Parkings, caves et locaux techniques sont des parties communes, et leur dératisation entre dans les charges. Signalez le problème par lettre ou courriel, clichés datés joints.' },
    { q: 'Je tiens une boulangerie près du kiosque : que dois-je prévoir contre les souris ?', a: 'Le texte européen 852/2004 exige de tout exploitant alimentaire un dispositif de lutte contre les nuisibles. Concrètement : un plan de pièges et de postes numérotés, un cahier de visites et une attestation à montrer à l’inspecteur. Nos passages ont lieu boutique fermée, tôt le matin ou le soir.' },
    { q: 'Les souris ont rongé les câbles de ma voiture dans le garage : comment réagir ?', a: 'La souris ronge pour user ses dents et garnir son nid. Des gaines électriques entamées peuvent provoquer un incendie (université de Californie). Nous piégeons le garage, regardons le compartiment moteur avec vous et posons un joint au bas de la porte.' },
    { q: 'Mon abri de jardin sert de garde-manger aux souris : comment le protéger ?', a: 'Gardez semences, graines et engrais organiques dans des fûts métalliques, montez les sacs sur des rayonnages et obturez tout jour supérieur à 6 mm avec un grillage serré. Oubliez la paille de fer : avec l’humidité, elle rouille et se délite.' },
    { q: 'Faut-il traiter toute la rue quand plusieurs pavillons voisins ont des souris ?', a: 'Rien ne l’impose, mais cela aide. Une souris reste près de son nid, mais jardins mitoyens et haies continues forment des couloirs. Si vos voisins ont le même souci, une intervention coordonnée évite que les souris passent d’une maison à l’autre.' },
    { q: 'Relâcher une souris capturée vivante dans les friches près de la Seine, est-ce une bonne idée ?', a: 'Non. D’après l’université de Californie, même lâchée à près de 800 mètres, une souris sait retrouver son point de départ, et le bas de la ville est bâti juste à côté. Capturer vivant ne sert donc qu’accompagné d’un colmatage immédiat des entrées, faute de quoi la même souris, ou une autre, reviendra.' },
    { q: 'Quelle différence entre des crottes de souris et des crottes de rat ?', a: 'Leur longueur les départage : celles de la souris ne dépassent pas 6 mm, celles du rat sont bien plus grosses. Une souris en sème des dizaines le long des plinthes (de 50 à 75 par jour, université du Nebraska). Posez une pièce de monnaie à côté, photographiez et transmettez par WhatsApp : nous identifions l’animal avant de proposer un traitement.' },
    { q: 'Des bruits de grattement dans le plafond la nuit : est-ce une souris ?', a: 'C’est possible : nocturne, elle multiplie les sorties, jusqu’à 40 par jour selon l’université du Nebraska. Nous localisons ses sorties pour y poser les pièges, sans casser les cloisons ([souris dans les murs](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Comment nettoyer un sous-sol plein de crottes de souris en se protégeant ?', a: 'Les CDC, centres de prévention des maladies américains, préconisent trente minutes d’aération, des gants, puis une pulvérisation d’eau de Javel (un volume de Javel dans neuf volumes d’eau). On attend cinq minutes avant d’essuyer avec du papier absorbant, jeté ensuite dans un sac noué. Ni balai ni aspirateur ([leptospirose : se protéger](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les boîtiers à ultrasons vendus en magasin suffisent-ils ?', a: 'Non : pour l’université de Californie, leur intérêt reste très limité ([notre analyse des ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). Ils ne trouvent ni le nid ni les entrées, contrairement à un piégeage bien placé suivi d’un colmatage.' },
    { q: 'Combien de jours pour se débarrasser des souris dans une maison villeneuvoise ?', a: 'Les premières captures arrivent en général dans les nuits qui suivent la pose ; un appât de poste, lui, met plusieurs jours à agir (université de Californie). La visite de contrôle confirme ensuite l’arrêt des prises et des consommations, et un second passage est programmé si besoin. Les entrées colmatées, les souris du dehors restent dehors.' },
    { q: 'Mon chat ne suffit-il pas à chasser les souris ?', a: 'Il attrape une souris de temps à autre, sans atteindre le nid caché dans une cloison ni les petits. Avec 5 à 10 portées par an (université de Californie), la colonie se renouvelle plus vite qu’il ne chasse. Nos dispositifs restent, eux, hors de portée du félin.' },
    { q: 'Travaillez-vous aussi autour de Villeneuve-le-Roi ?', a: 'Oui, chez ses voisines [Ablon-sur-Seine](/souris/ablon-sur-seine), [Orly](/souris/orly) et [Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges), et plus largement partout où nous menons la [lutte contre les souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que se passe-t-il si les souris reviennent, et où demander un devis ?', a: 'Notre garantie court **un an** : en cas de retour des souris dans les pièces traitées, un technicien revient constater et reprendre le traitement. Pour le devis, gratuit, une photo sur WhatsApp ou un appel au **07 68 07 72 19** suffisent. Si vous préférez la discrétion vis-à-vis du voisinage, demandez notre véhicule banalisé.' },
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
      titre: 'Souris à Villeneuve-le-Roi (94290) : l’essentiel en 7 points',
      points: [
        'Un appartement villeneuvois se traite **dès 120 € TTC** ; pour un pavillon, une boutique ou des parties communes, le devis est offert ([nos tarifs](/tarifs/deratisation)).',
        '**Le sous-sol d’abord** : garage, cave et buanderie servent de refuge aux souris dans les pavillons villeneuvois.',
        '**6 mm suffisent** : chaque ouverture repérée est colmatée une fois les captures faites.',
        '**Un nid à quelques pas** : 9 mètres, c’est en général le rayon de déplacement d’une souris autour de sa cachette.',
        '**Maisons anciennes du Haut-Pays** : joints de pierre, soupiraux et remises à contrôler un par un.',
        '**Pièges, plaques engluées, postes verrouillés**, ou capture multiple sans raticide.',
        '**Disponibles 7j/7**, techniciens Certibiocide, traitement garanti un an, attestation remise.',
      ],
    },
    barometre: 'Mensurations, portées, crottes, rayon d’action : chaque donnée chiffrée de cette page renvoie à une source publique (deux universités américaines, Santé publique France, Insee, Wikipédia). Toutes nos techniques sont détaillées sur la page [dératisation des souris](/services/souris).',
    interventionNote: 'Un chantier réel raconté étape par étape : [la capture d’une souris sur plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si vous voulez installer un piège de contrôle vous-même : [bien placer un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Notre matériel contre les souris à Villeneuve-le-Roi : pièges, plaques, postes et multicapture',
      intro: 'Un sous-sol de pavillon, une vieille cave du Haut-Pays et une réserve de boulangerie n’appellent pas le même matériel. Voici les dispositifs que nous combinons pour l’élimination des souris.',
      items: [
        { t: 'Pièges à ressort et modèles connectés', x: 'Toujours deux par deux sur les trajets, jamais à plus de 3 mètres l’un de l’autre. Le modèle connecté prévient sur téléphone dès qu’il se déclenche : idéal dans un garage ou un entrepôt où personne ne passe le soir.' },
        { t: 'Plaques engluées', x: 'Posées à plat le long des plinthes, là où la souris rase le mur, et relevées à chaque visite. Jamais à portée des enfants ni des animaux de la maison.' },
        { t: 'Postes d’appâtage verrouillés', x: 'Des boîtes cadenassées, garnies d’un appât biocide professionnel, que seul un technicien **Certibiocide** peut installer. L’effet se fait attendre quelques jours. Indiqués pour les sous-sols et les locaux de copropriété.' },
        { t: 'Piège multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) retient plusieurs rongeurs à la suite sans le moindre produit : une piste pour un potager, une crèche ou une maison avec chiens et chats.' },
        { t: 'Colmatage des entrées', x: 'Ce qui fait tenir le résultat dans la durée : cuivre tressé, laine d’acier inoxydable, grillage de 6 mm ou mortier, choisis en fonction du mur (université du Nebraska).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi faire appel à notre société de dératisation à Villeneuve-le-Roi : six atouts',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Annoncé dès la photo ou l’appel : appartement dès 120 € TTC, devis offert pour les maisons, boutiques et immeubles.' },
        { t: 'Un dératiseur qui inspecte', x: 'Le traitement repose sur le diagnostic : trouver le nid, les entrées et la source de nourriture.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du Certibiocide, sans lequel on ne peut employer les produits biocides professionnels.' },
        { t: 'Des entrées colmatées', x: 'Un trou laissé ouvert, et la colonie suivante emménage : chaque passage trouvé est donc refermé après les captures.' },
        { t: 'Une attestation détaillée', x: 'Un document qui liste pièces traitées et passages obturés, à présenter au propriétaire, au syndic ou aux services d’hygiène.' },
        { t: 'Une équipe proche, aussi en urgence', x: 'Nos véhicules partent de Saint-Maurice chaque jour de la semaine ; sur simple demande, l’un d’eux reste sans logo.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Villeneuve-le-Roi : bons réflexes et fausses bonnes idées',
      faire: [
        'Transvaser pâtes, farine et croquettes dans du **verre ou du métal** bien fermé.',
        'Vider la **poubelle de cuisine** chaque soir et fermer le conteneur du jardin.',
        'Photographier quelques **crottes** à côté d’une pièce, pour l’échelle.',
        'Repérer **où et quand** la souris se fait voir ou entendre.',
        'Libérer l’accès au **sous-sol**, au dessous de l’évier et au placard de la chaudière.',
      ],
      eviter: [
        'Balayer ou aspirer des crottes **sèches**.',
        'Boucher les orifices **trop tôt** : ce sont eux qui nous guident jusqu’au nid.',
        'Semer des **appâts du supermarché** au fond des placards ou du garage.',
        'Remplir la **gamelle** du chat ou du chien pour toute la nuit.',
        'Compter sur un **diffuseur à ultrasons** pour chasser la colonie.',
      ],
      note: 'Vous louez un gîte ou une chambre et une souris s’est montrée ? Lisez [souris et piège à glu en location saisonnière](/blog/souris-piege-glu-gite-location).',
    },
    tarifsIntro: 'À Villeneuve-le-Roi, trois éléments fixent le prix : la nature des lieux (appartement, maison sur sous-sol, boutique, espaces communs), le nombre de pièces visitées par les souris et la quantité de trous à obturer. Comptez dès 120 € TTC en appartement ; ailleurs, devis gratuit.',
    garantie: {
      titre: 'Une souris revient à Villeneuve-le-Roi ? Notre garantie s’applique',
      paras: [
        'Une souris qui réapparaît a d’ordinaire trouvé un passage resté ouvert : joint caché par du lierre, gaine derrière un meuble fixe.',
        'Douze mois durant, nous revenons sur place, traquons l’ouverture oubliée et appliquons un nouveau traitement dans les pièces prévues par le devis. Si la source se situe dans les espaces communs, notre rapport écrit vous sert de pièce face au syndic ou au propriétaire.',
      ],
    },
    pros: {
      titre: 'Commerces, garages et copropriétés villeneuvois : un suivi antisouris sur mesure',
      intro: 'Pour une entreprise, une souris signifie marchandises jetées, câbles à remplacer et parfois un contrôle défavorable. Nous ajustons le suivi et le traitement à chaque activité.',
      items: [
        { t: 'Boulangeries, restaurants et supérettes', x: 'Postes repérés par un numéro, cahier de suivi, attestation, visites boutique fermée : de quoi satisfaire au règlement 852/2004.' },
        { t: 'Garages et négoces de matériaux', x: 'Pièges connectés dans les zones de stockage, contrôle des câblages et fermeture des accès du bâtiment.' },
        { t: 'Syndics de copropriété', x: 'Sous-sols, parkings et locaux à conteneurs couverts lors d’une même intervention, avec un bilan secteur par secteur.' },
        { t: 'Établissements recevant du public', x: 'Crèches, résidences pour seniors, salles : dispositifs sécurisés, horaires adaptés à l’accueil.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder sa maison de Villeneuve-le-Roi sans souris',
      items: [
        { t: 'Les façades', x: 'À chaque changement de saison, passez en revue soupiraux, grilles, joints et pied des murs, et obturez le moindre trou de 6 mm.' },
        { t: 'Les réserves', x: 'Boîtes hermétiques pour les aliments, pas de mangeoire à oiseaux contre la maison, gamelles rangées le soir.' },
        { t: 'Le jardin', x: 'Tas de bois surélevé et éloigné des murs, composteur fermé, herbes coupées au pied des façades.' },
        { t: 'Le sous-sol et le garage', x: 'Cartons remplacés par des bacs en plastique fermés, rien posé à même le sol, porte de garage avec un joint bas en bon état.' },
        { t: 'Le piège sentinelle', x: 'Laissez-en un armé derrière le frigo ou contre un mur du sous-sol : s’il se déclenche, vous saurez qu’une souris est revenue.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Villeneuve-le-Roi (94290) : un exterminateur joignable 7j/7',
      paras: [
        'Souris aperçue près du lit d’un nourrisson, réserve de boulangerie souillée à l’approche d’un contrôle, câbles grignotés derrière le disjoncteur : nous classons ces **urgences** en tête du planning, soirées et week-ends inclus, et lançons le traitement sans délai inutile.',
        'Téléphonez au **07 68 07 72 19** ou transmettez une photo par WhatsApp : tarif et horaire vous sont communiqués rapidement. Notre exterminateur quitte Saint-Maurice avec pièges, postes verrouillés et de quoi colmater les trous : l’élimination débute dès sa première visite.',
      ],
    },
    mairieNote: 'À Villeneuve-le-Roi, les souris d’un immeuble concernent d’abord le syndic ou le propriétaire bailleur. Si un terrain délaissé ou une maison voisine insalubre nourrit le problème sans réaction de son propriétaire, les services municipaux peuvent être saisis au nom de la salubrité.',
  },
}
export default fiche
