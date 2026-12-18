import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Champigny-sur-Marne : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/champigny-sur-marne.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
// Voisines confirmées : Nogent-sur-Marne, Le Perreux-sur-Marne et Saint-Maur-des-Fossés (dossier champigny-sur-marne.txt, la Marne
// comme limite), Bry-sur-Marne (dossier bry-sur-marne.txt) et Chennevières-sur-Marne (dossier chennevieres-sur-marne.txt).
const GEO = geo('94017', 'Champigny-sur-Marne')
const WIKI = wiki('Champigny-sur-Marne', 'Marne, quartiers, logement, cités-jardins, zones d’activités, centre-ville, transports, festivités')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'La Marne des deux côtés, un logement sur trois en maison, des cités-jardins de l’entre-deux-guerres, les tours du Bois-l’Abbé, les ateliers du Plateau et un centre-ville en chantier : à Champigny, la souris change de cachette d’un quartier à l’autre. Nous cherchons son nid, posons le bon dispositif et refermons chaque fente de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Champigny-sur-Marne (94500) : une ville entre deux rives, côté souris',
    paras: [
      'Les **78 072 Campinois** se partagent **11,30 km²**, selon l’Insee. Wikipédia décrit une commune **bordée des deux côtés par la Marne** : la rivière la sépare de Nogent-sur-Marne et du Perreux-sur-Marne au nord, de Saint-Maur-des-Fossés au sud. Le parc de logements mêle **30,9 % de maisons individuelles** et **67,8 % d’appartements** (2018), avec **37,0 %** de logements sociaux parmi les résidences principales. Une souris peut donc aussi bien vivre sous l’escalier d’un pavillon que dans la cave d’une tour.',
      'Ce que cherche la souris domestique tient en trois mots : abri, matériaux, nourriture. Une fente d’environ **6 mm** lui ouvre un bâtiment, du papier ou de l’isolant lui fournit un nid, et un placard mal fermé la nourrit ; l’eau contenue dans ses aliments lui évite même de chercher à boire, observe l’université de Californie. Elle s’éloigne peu de son gîte, rarement à plus de **9 mètres**. Notre **société de dératisation** part de ce comportement : situer le nid et les trajets, puis choisir le traitement qui convient au lieu.',
      'Nos techniciens **Certibiocide** rejoignent Champigny depuis notre base de **Saint-Maurice**, chaque jour de l’année, y compris en soirée. Si les traces font penser au rat, terriers, grosses crottes, voyez la [dératisation à Champigny-sur-Marne](/deratisation/champigny-sur-marne). La même équipe assure ici le traitement des [punaises de lit](/punaises-de-lit/champigny-sur-marne) et des [cafards](/cafards/champigny-sur-marne). Un logement saturé d’objets demande parfois un [nettoyage Diogène à Champigny-sur-Marne](/nettoyage-diogene/champigny-sur-marne) avant le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '6 907 hab/km²', texte: 'à Champigny d’après l’Insee : tours, petits collectifs et pavillons se côtoient, et caves, cours ou jardins mitoyens servent de trait d’union à la souris.', source: GEO },
    { valeur: '30,9 %', texte: 'des logements campinois étaient des maisons individuelles en 2018, rapporte Wikipédia : garages, remises et vides sanitaires y jalonnent le chemin entre le jardin et la cuisine.', source: WIKI },
    { valeur: '18 à 21 jours', texte: 'de gestation chez la souris domestique, et des petits capables de se reproduire dès leur cinquième ou sixième semaine, d’après l’université de Californie : quelques semaines d’attente suffisent à multiplier les traces.', source: UC_IPM_SOURIS },
    { valeur: '800 m', texte: 'environ : jusqu’à cette distance, une souris relâchée peut retrouver le chemin de la maison, d’après l’université de Californie. La lâcher au bout de la rue ne règle rien.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Champigny-sur-Marne : des rives au Plateau, cinq secteurs à connaître',
    intro: 'Depuis 1996, la ville est organisée en conseils de quartier ; ils sont **huit en 2026** (Wikipédia). Nous les regroupons en cinq secteurs, parce qu’une souris ne s’y installe ni au même endroit ni de la même manière.',
    zones: [
      {
        nom: 'Au fil de l’eau : Tremblay, Polangis, le Plant',
        texte: 'Champigny a été la première ville de la boucle à aménager des pistes cyclables communales sur les bords de Marne ; la première, isolée de la circulation, relie le **parc du Tremblay** aux guinguettes de Joinville-le-Pont (Wikipédia). En 1945, ces rives étaient encore le domaine des **maraîchers**. Aujourd’hui, entre les pelouses et les arbres des rives, la souris passe la belle saison dehors. À l’automne, elle se rapproche des habitations les plus proches : seuil de garage, grille d’aération, abri de jardin. C’est là que commence notre inspection.',
        photo: photoVille('champigny-sur-marne', 'chemin-de-halage.jpg', 'Deux oies sur la pelouse du chemin de halage au bord de la Marne à Champigny', 'Le **chemin de halage** et ses pelouses au bord de la Marne : un décor de promenade, où la souris trouve à la belle saison un abri qu’elle quitte pour les maisons à l’arrivée du froid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Oies_Noires_Chemin_Contre_Halage_-_Champigny-sur-Marne_(FR94)_-_2021-05-05_-_2.jpg'),
      },
      {
        nom: 'Le Maroc, ses cours et ses garages',
        texte: 'Le nom du **Maroc** viendrait des « marécages » que travaillaient les « maraîchers » (Wikipédia). C’est aussi le quartier qui a lancé, avec le centre Jean-Vilar, le festival **Cour et Jardin** : des habitants y ouvrent leur jardin, leur cour ou leur garage à un spectacle. Ces trois espaces disent bien ce qu’une souris visite ici : le garage encombré d’outils et de cartons, la cour où s’empilent pots et sacs de terreau, le jardin et sa remise. Nous contrôlons les seuils, les portes basculantes et les passages de câbles entre garage et maison.',
        photo: photoVille('champigny-sur-marne', 'maisons-brique-rue-proudhon.jpg', 'Maisons de brique rouge derrière des murets de pierre, rue Proudhon à Champigny-sur-Marne', 'Des **maisons de brique rue Proudhon**, derrière leurs murets de pierre : au pied de ces murs, un joint creusé ou une grille de cave sans treillis suffit à laisser entrer une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Proudhon_-_Champigny-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Centre-ville et Coteaux : Saint-Saturnin et le chantier « Centre vit »',
        texte: 'Classée monument historique en 1913, l’**église Saint-Saturnin** se dresse au centre du vieux Champigny (Wikipédia). Autour de la **place du Marché**, le projet « Centre vit », lancé en 2022, prévoit sur l’**îlot Verdun** des logements, des commerces et un **parking public souterrain**, une halle gourmande et une médiathèque, dont le chantier a été suspendu au printemps 2026. Commerces de bouche, réserves, sous-sols : la souris s’y installe là où l’on stocke et où l’on jette. Les **Coteaux**, eux, rappellent les vignerons de 1945, et le nom même de la ville, qui viendrait de « champagne », une plaine de craie couverte de vignes.',
        photo: photoVille('champigny-sur-marne', 'hotel-de-ville.jpg', 'Façade de l’hôtel de ville de Champigny-sur-Marne vue de la rue', 'L’**hôtel de ville de Champigny** : dans un bâtiment public comme dans un commerce, les archives, les réserves et les locaux techniques peu visités sont les premiers lieux contrôlés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Champigny_Marne_8.jpg'),
      },
      {
        nom: 'Le Bois-l’Abbé et la tour Rodin : la vie en immeuble',
        texte: 'Au centre du **Bois-l’Abbé**, quartier prioritaire partagé avec Chennevières-sur-Marne, s’élève depuis 1968 la **tour Rodin** ; quant au bois dont le quartier porte le nom, il avait presque disparu dès l’Occupation, coupé pour se chauffer (Wikipédia). Dans un immeuble, la souris vit dans les caves, les vide-ordures, les gaines et les locaux à poubelles, puis rejoint les logements par les colonnes. Un traitement efficace se décide avec le bailleur ou le syndic, cave comprise.',
        photo: photoVille('champigny-sur-marne', 'esplanade-alexandre-bizet.jpg', 'Herbe haute et rangée d’arbres sur l’esplanade Alexandre-Bizet à Champigny-sur-Marne', 'L’**esplanade Alexandre-Bizet**, herbe haute et rangée d’arbres : une bande de végétation près des bâtiments sert de refuge aux souris avant qu’elles ne gagnent caves et locaux communs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Esplanade_Alexandre_Bizet_-_Champigny-sur-Marne_(FR94)_-_2021-05-08_-_1.jpg'),
      },
      {
        nom: 'Le Plateau, ses parcs d’activités, et l’ancien hameau de Cœuilly',
        texte: 'Tous les parcs d’activités de la ville se trouvent dans la **zone industrielle du Plateau** : la **ZAC des Nations**, 7,3 hectares en zone franche urbaine, ainsi que les **Grands Godets**, autre parc d’activités, tournés vers l’industrie et la construction (Wikipédia). En 1945, le Plateau était encore une terre de céréales et **Cœuilly**, ancien hameau, n’était que partiellement urbanisé. Entrepôts, quais de chargement et palettes posées au sol d’un côté ; ailleurs dans la ville, des rues de pavillons fleuris : deux manières d’héberger une souris, deux dispositifs différents.',
        photo: photoVille('champigny-sur-marne', 'rue-des-pavillons-fleuris.jpg', 'Une rue de pavillons à Champigny-sur-Marne', 'Une **rue de pavillons** à Champigny : massifs, haies et garages se suivent, et une souris installée chez un voisin peut gagner votre jardin en une nuit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pavillons_Fleuris_-_Champigny-sur-Marne_(FR94)_-_2021-05-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Champigny-sur-Marne : l’animal et trois indices à repérer chez vous',
    intro: 'Une souris se montre peu : son activité culmine entre le soir et l’aube, selon l’université du Nebraska. Ses passages, eux, se lisent sur les plinthes, dans les placards et au pied des murs. Voici à quoi ressemblent l’animal et ses traces ; en cas de doute, une photo sur WhatsApp suffit pour un premier avis.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Une queue fine de **7,5 à 10 cm** sur **13 à 18 cm** de long en tout, d’après l’université de Californie, et un poids compris entre **11 et 30 g** (Wikipédia). Elle saute à environ **25 cm** (université du Nebraska) et passe sous une porte mal ajustée. Un souriceau peut se confondre avec un jeune rat : la taille des pattes et des crottes tranche ([rat ou souris : les repères](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : celle que l’on voit filer derrière la cuisinière, dans une tour du Bois-l’Abbé comme dans un pavillon du Maroc.' },
      },
      {
        nom: 'Les crottes, en traînée le long des murs',
        texte: 'Fines, sombres, **3 à 6 mm**, l’université du Nebraska en compte **50 à 75** par animal et par jour : leur nombre renseigne sur l’ancienneté de l’installation. Ne les touchez pas sans gants. La **leptospirose** a la souris parmi ses rongeurs réservoirs, selon Santé publique France, et l’université de Californie nomme aussi la **salmonellose** et la **chorioméningite lymphocytaire** ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).',
        photo: { ...PH_CROTTES, legende: 'Ces **crottes de souris**, comparées à deux pièces de monnaie : quelques millimètres, à chercher derrière le réfrigérateur ou dans un tiroir de cuisine campinoise.' },
      },
      {
        nom: 'Les réserves entamées et le nid',
        texte: 'Biscuits grignotés, sachet de riz percé, papier essuie-tout réduit en charpie, **odeur musquée** tenace : ce sont les signes d’une souris qui a trouvé de quoi vivre. Le nid, une boule faite de papier, d’isolant ou de tissu effilochés, se cache dans un recoin chaud et sombre : sous un meuble bas, dans un doublage, derrière un chauffe-eau ou au fond d’un garage ([une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: '**Au fond d’un placard**, une traînée de crottes contre la cloison : à Champigny, nous vérifions aussi le coffrage des canalisations qui traverse ce placard.' },
      },
      {
        nom: 'Les interstices par où elle se glisse',
        texte: 'Il suffit d’un jour de **6 mm** : passage de tuyau sous l’évier, gaine électrique, grille de vide sanitaire, porte de garage relevée d’un centimètre, joint de brique ou de meulière dégradé. Pour les fermer durablement, l’université du Nebraska préconise un **treillis de cuivre**, de la **laine d’inox**, un grillage à maille de **6 mm** maximum, ou du **mortier**.',
        photo: { ...PH_FENTE, legende: '**Coincée entre une pierre et le mur**, une souris : sur une maison de brique ou de meulière de Champigny, ces interstices se repèrent à la lampe.' },
      },
    ],
  },
  local: {
    titre: 'Champigny côté souris : cités-jardins, logements vides, routes et ateliers',
    paras: [
      'Entre les deux guerres, la population communale a triplé, et Champigny s’est couverte de **cités-jardins** : des ensembles sociaux où maisons et petits immeubles côtoyaient jardins, commerces, théâtre et écoles (Wikipédia). Cette formule, des logements groupés autour d’espaces verts, convient à la souris : elle trouve dehors des cachettes l’été et dedans, l’hiver, des caves et des celliers où s’abriter. Dans un ensemble de ce type, le traitement d’un logement isolé tient rarement : il faut regarder la cave, la cour et la façade.',
      'Wikipédia relève **5,5 %** de logements vacants en 2018. Or un appartement clos plusieurs mois, chauffé au minimum, sans passage, est un refuge idéal : la souris y fait son nid dans un placard, puis rayonne vers les logements voisins par les gaines. Avant une remise en location ou un emménagement, un tour à la lampe des plinthes et des placards évite de découvrir les crottes une fois les cartons déballés.',
      'La ville est traversée dans sa longueur par l’ancienne **route nationale 4**, devenue départementale, entre Paris et Strasbourg ; elle a un accès à l’**A4** et à l’**A86** au pont de Nogent, et la **Grande Ceinture** n’y porte plus que des marchandises (Wikipédia). Le RER E s’arrête aux **Boullereaux-Champigny**, et la ligne 15 doit desservir **Champigny Centre** en 2027. Ces flux de camions, de livraisons et de voyageurs s’accompagnent de cartons, de palettes et de déchets : pour une entreprise, c’est le premier point à maîtriser.',
      'Enfin, Champigny reste une ville de commerces et de services : en 2024, l’Insee y recensait **6 286 établissements actifs**, dont 27 % dans le commerce, les transports, l’hébergement et la restauration (Wikipédia). Une boulangerie, un restaurant, une épicerie ou un entrepôt doivent pouvoir montrer qu’ils luttent contre les nuisibles. Wikipédia donne à la souris moins d’un an d’espérance de vie en extérieur, deux à trois ans à l’intérieur : une réserve chauffée et bien garnie la garde longtemps si rien n’est fait.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Champigny-sur-Marne (94500) : le déroulé, étape par étape',
    etapes: [
      { t: 'Identifier avant de se déplacer', x: 'Une photo d’une crotte ou d’un emballage rongé par WhatsApp, ou un coup de fil au **07 68 07 72 19** : souris ou rat, nous tranchons à distance. Le prix suit : **dès 120 € TTC** en appartement ; pavillon, local professionnel et copropriété sur devis gratuit ([prix détaillés](/tarifs/deratisation)).' },
      { t: 'Remonter jusqu’au nid', x: 'Le technicien suit les crottes et les traces de grignotage : socles de cuisine, coffrages, doublages, chaufferie, garage. En pavillon, il fait le tour des façades ; en résidence, il visite la cave et le local poubelles ; dans un entrepôt, il inspecte les quais et le pied des racks. Chaque brèche de 6 mm ou plus est repérée.' },
      { t: 'Placer le dispositif', x: 'Pièges mécaniques ou connectés en paires, jamais distants de plus de **3 mètres** sur un même trajet (université de Californie), plaques engluées le long des murs, **postes d’appâtage** fermés à clé garnis d’un biocide professionnel. Là où l’on préfère éviter tout raticide, le [piège multicapture Ekomille](/services/deratisation-ecologique) prend le relais.' },
      { t: 'Fermer, contrôler, garantir', x: 'Après les captures, les accès sont comblés avec un matériau que la souris ne peut ronger : métal ou mortier. Nous repassons contrôler ; un second passage a lieu si besoin ou selon ce que prévoit le devis. Garantie d’**un an** sur le traitement, et attestation écrite pour le bailleur, le syndic ou le service d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Champigny-sur-Marne (94500) : cinq cas campinois',
    cas: [
      { t: 'L’appartement d’une tour du Bois-l’Abbé', x: 'Crottes sous l’évier, sachet de pain entamé : la souris arrive par le coffrage des colonnes ou le jour autour d’un tuyau. Nous traitons le logement, refermons ces passages et rédigeons un constat pour le bailleur, afin que caves et locaux communs soient traités à leur tour.' },
      { t: 'Le pavillon du Maroc et son garage', x: 'Des cartons rongés au garage, puis des traces dans la cuisine attenante. Le passage se trouve sous la porte basculante ou autour d’une gaine entre garage et maison. Pièges des deux côtés de la cloison, bas de porte remplacé, gaines calfeutrées au mortier.' },
      { t: 'L’entrepôt ou l’atelier de la zone du Plateau', x: 'Palettes au sol, emballages carton, coin repas du personnel : la souris s’y installe sans se faire voir. Postes numérotés le long des murs, pièges connectés dans les zones où le personnel passe peu, suivi des relevés et attestation pour vos clients ou votre assureur.' },
      { t: 'La maison de brique ou de meulière aux combles isolés', x: 'Courses la nuit au-dessus des chambres, laine minérale tassée, gaines grignotées. L’université de Californie le rappelle : des fils rongés peuvent déclencher un incendie. Pièges dans les combles, recherche de l’accès par la toiture ou le pignon, puis rebouchage et signalement des câbles abîmés.' },
      { t: 'Le commerce de bouche du centre-ville', x: 'Depuis le règlement (CE) 852/2004, tout exploitant alimentaire doit organiser la maîtrise des nuisibles. Boulangerie, boucherie ou restaurant proche de la place du Marché : traitement par dispositif numéroté, registre des visites tenu à jour, passages calés hors des heures de vente.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Champigny-sur-Marne : qui paie entre bailleur, locataire, syndic et propriétaire ?',
    paras: [
      'En 2018, **44,9 %** des Campinois étaient propriétaires de leur logement (Wikipédia) : les autres louent. Pour les locataires, l’article 6 de la loi du 6 juillet 1989 est clair : le logement remis par le bailleur doit être exempt d’espèces nuisibles et de parasites, et service-public.fr fait de l’absence d’animaux nuisibles un critère de décence. Écrivez au bailleur dès les premières traces, photos datées jointes.',
      'Dans une résidence, caves, vide-ordures, gaines et locaux à déchets sont des parties communes : le bailleur social ou le syndic en commande la dératisation, une dépense récupérable sur les locataires au titre des charges, indique service-public.fr. Prévenez aussi vos voisins de palier : leurs constats appuient le vôtre.',
      'Propriétaire d’un pavillon, vous prenez en charge votre maison et ses annexes ; une entreprise ou une boutique doit, elle, pouvoir justifier de sa lutte contre les nuisibles. Nous remettons une attestation qui détaille les accès trouvés et les zones traitées. Tout le cadre légal : [le partage des frais entre bailleur, locataire et syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour chasser les souris d’un appartement campinois ?', a: 'Pour un appartement, petit ou grand, la base est de **120 € TTC**. Pour un pavillon, un local professionnel ou les parties communes d’une résidence, nous établissons un devis gratuit après photo ou visite, toujours avant de commencer ([tous nos prix](/tarifs/deratisation)).' },
    { q: 'Une souris dans la chambre des enfants un dimanche à Cœuilly : venez-vous en urgence ?', a: 'Oui : notre planning couvre toute la semaine, dimanches et soirées compris. Un appel ou une photo par WhatsApp, et nous calons un horaire et un prix. Chambre d’enfant, fils grignotés derrière un meuble, cuisine professionnelle avant un contrôle : ces cas sont des **urgences** traitées en priorité.' },
    { q: 'Une souris au huitième étage d’une tour du Bois-l’Abbé : comment est-elle montée ?', a: 'Sans prendre l’ascenseur : gaines techniques, colonnes d’eau et coffrages forment un réseau vertical à l’abri des regards. Le dernier mètre se fait par un jour autour d’un tuyau, sous l’évier ou dans le tablier de baignoire. Nous fermons ces accès et signalons au bailleur la colonne concernée, pour que le traitement s’étende à l’immeuble.' },
    { q: 'Mon pavillon du Maroc a une cour et un garage : comment éviter que les souris entrent ?', a: 'Rangez le garage sur étagères plutôt qu’au sol, fermez sacs de graines et de croquettes dans des bidons, posez un bas de porte sur la porte basculante et vérifiez les gaines qui passent du garage à la maison. Dans la cour, évitez les piles de pots et de bâches contre les murs.' },
    { q: 'Ma maison est proche des bords de Marne, côté Tremblay : la rivière y est-elle pour quelque chose ?', a: 'Pas vraiment. La souris domestique tire l’eau dont elle a besoin de sa nourriture (université de Californie) : ce sont les haies, les pelouses et la chaleur des maisons qui la retiennent. Près de l’eau, le rongeur qui creuse des terriers est le surmulot : il relève de la [dératisation à Champigny-sur-Marne](/deratisation/champigny-sur-marne).' },
    { q: 'Je suis locataire dans une ancienne cité-jardin de Champigny : à qui signaler les souris ?', a: 'À votre bailleur, par écrit et avec des photos : c’est à lui de faire traiter le logement et, le cas échéant, les caves et les espaces communs. Dans ces ensembles, caves ou jardins sont parfois partagés : prévenez aussi vos voisins.' },
    { q: 'Notre atelier est dans la zone d’activités du Plateau : comment se protéger des souris ?', a: 'Stockez les palettes et cartons sur racks plutôt qu’au sol, gardez les portes de quai fermées, évacuez les emballages et nettoyez le coin repas chaque jour. Nous posons des postes numérotés en périphérie et des pièges connectés dans les zones peu visitées, avec un registre des relevés.' },
    { q: 'J’habite près de la place du Marché, où le centre-ville est en travaux : que dois-je surveiller ?', a: 'Les mêmes points qu’ailleurs, avec plus d’attention : bas de portes, gaines, soupiraux, jour autour des canalisations. Gardez vos provisions en boîtes fermées et sortez les déchets chaque soir. Au moindre indice, crotte ou grignotage, envoyez-nous une image : nous vous dirons si une intervention s’impose.' },
    { q: 'Commerce alimentaire dans le centre de Champigny : que dit la réglementation sur les souris ?', a: 'Le texte européen 852/2004 demande à toute entreprise du secteur alimentaire de prévenir l’entrée des nuisibles, de surveiller et de garder la preuve des contrôles. Nous mettons en place des postes numérotés, consignons chaque visite et vous remettons une attestation à présenter à l’inspection.' },
    { q: 'Faut-il redouter les souris dans un logement inoccupé depuis des mois ?', a: 'C’est un risque réel : un logement fermé, tiède et silencieux offre à la souris un refuge sans dérangement. Avant d’emménager ou de relouer, regardez le fond des placards, sous l’évier et derrière l’électroménager. Des crottes ? Ne les balayez pas : un traitement s’impose, envoyez-nous une photo.' },
    { q: 'Intervenez-vous dans les écoles, collèges et lycées de la ville ?', a: 'Oui. Champigny compte vingt écoles maternelles, dix-sept écoles élémentaires, sept collèges et quatre lycées (Wikipédia). Le traitement se fait hors temps scolaire, avec des postes fermés à clé ou des pièges sans raticide ; un plan de pose est remis à la direction.' },
    { q: 'Une maison ancienne en brique ou en meulière laisse-t-elle davantage passer les souris ?', a: 'Ce n’est pas le matériau qui compte, mais l’état des joints et des ouvertures : joint creusé, grille de soupirail sans treillis, seuil usé, tuyau qui traverse la façade. Six millimètres lui suffisent. Lampe en main, nous longeons chaque façade, puis refermons au mortier ou au grillage fin.' },
    { q: 'Et si je libère la souris attrapée vivante dans le parc du Tremblay ?', a: 'Elle risque de revenir : l’université de Californie estime qu’une souris lâchée à 800 mètres environ sait retrouver sa route. Or Champigny compte 6 907 habitants au km² (Insee). Si vous utilisez un piège vivant, refermez les entrées de la maison avant toute chose.' },
    { q: 'Crottes de souris ou de rat : à quoi voir la différence ?', a: 'Petites (3 à 6 mm), effilées, semées en ligne le long des murs : c’est la souris, qui en produit 50 à 75 chaque jour selon l’université du Nebraska. Le rat laisse des crottes bien plus volumineuses. Photographiez-les près d’une pièce de monnaie : nous vous répondons gratuitement.' },
    { q: 'J’entends des grattements dans le doublage de ma chambre la nuit : que faire ?', a: 'Ne cassez pas la cloison. La souris sort jusqu’à 40 fois par jour, surtout de nuit (université du Nebraska), et son nid peut se trouver dans l’isolant du doublage. Nous repérons ses sorties, prise électrique, plinthe, passage de tuyau, qui deviennent nos points de piégeage ([souris dans les murs](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Comment nettoyer un placard ou un garage souillé par des souris ?', a: 'Selon les centres américains de contrôle des maladies : aérer une demi-heure, porter des gants, imbiber les crottes d’eau de Javel diluée (un volume pour neuf volumes d’eau), patienter cinq minutes, ramasser au papier et jeter dans un sac fermé. Jamais d’aspirateur ni de balai sur des crottes sèches.' },
    { q: 'Ultrasons et paille de fer : efficaces ou non ?', a: 'Peu efficaces. Pour l’université de Californie, les ultrasons n’ont qu’une utilité très limitée ([ultrasons : notre avis](/blog/ultrasons-anti-rongeurs-efficaces)), et la paille de fer rouille avant de céder ; cuivre, inox ou mortier tiennent. Se débarrasser des souris exige de trouver le nid puis de fermer les accès.' },
    { q: 'Au bout de combien de temps n’y a-t-il plus de souris ?', a: 'Premières prises dès les premières nuits avec les pièges ; quelques jours pour l’appât des postes, précise l’université de Californie. Le contrôle s’assure qu’il n’y a plus ni capture ni consommation, avec un second passage si besoin ; une fois les accès fermés, une autre souris a bien du mal à reprendre la place ([où poser un piège](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Intervenez-vous dans les villes voisines de Champigny ?', a: 'Oui. Toutes les communes qui touchent Champigny sont couvertes : [Nogent-sur-Marne](/souris/nogent-sur-marne), [Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), [Le Perreux-sur-Marne](/souris/le-perreux-sur-marne), [Bry-sur-Marne](/souris/bry-sur-marne) et [Chennevières-sur-Marne](/souris/chennevieres-sur-marne), ainsi que tout le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Devis et garantie : comment cela se passe-t-il ?', a: 'Le devis ne coûte rien : appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp. Après le traitement, **un an de garantie** : si les souris réapparaissent dans les lieux couverts, nous revenons. Nous pouvons venir avec un véhicule banalisé si vous souhaitez rester discret vis-à-vis du voisinage.' },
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
      titre: 'Souris à Champigny-sur-Marne (94500) : le résumé en 7 points',
      points: [
        '**120 € TTC minimum** pour un appartement à Champigny ; devis offert pour un pavillon, une entreprise ou des parties communes ([tarifs](/tarifs/deratisation)).',
        '**Une souris loge près de l’endroit où on la voit** : à moins de 9 mètres en général.',
        '**En tour ou en résidence**, c’est au bailleur ou au syndic de faire traiter caves, vide-ordures et gaines.',
        '**En pavillon**, garage, cour, remise et vide sanitaire sont à contrôler en premier.',
        '**En zone d’activités**, palettes, quais et coin repas concentrent les risques.',
        '**Pièges, plaques, postes sécurisés** ou piège Ekomille sans raticide, puis rebouchage.',
        '**Disponibles 7j/7**, techniciens Certibiocide, garantie d’un an et attestation fournie.',
      ],
    },
    barometre: 'Taille, gestation, nombre de crottes, distance de retour : chaque donnée sur la souris citée ici renvoie à une source publique (universités de Californie et du Nebraska, Santé publique France). Pour la commune, nous citons l’Insee et Wikipédia. Méthodes et conseils : [nos interventions contre les souris](/services/souris).',
    interventionNote: 'Une capture réelle, photo à l’appui : [une souris prise à la plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Pour repérer les entrées chez vous : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
    methodes: {
      titre: 'Tours, pavillons, ateliers : nos méthodes contre les souris à Champigny-sur-Marne',
      intro: 'Le même dispositif ne convient pas à une cave de tour, à un garage de pavillon et à un entrepôt. Voici ce que notre dératiseur emploie, lieu par lieu, pour l’élimination des souris.',
      items: [
        { t: 'Les pièges mécaniques et connectés', x: 'Disposés en paires sur les trajets, à 3 mètres d’intervalle au plus. Les modèles connectés alertent à distance : précieux dans un entrepôt ou une cave rarement visités.' },
        { t: 'Les plaques engluées', x: 'Plaquées contre les murs là où la souris circule, relevées à chaque visite, loin des mains d’enfants et des pattes d’animaux.' },
        { t: 'Les postes d’appâtage verrouillés', x: 'Un technicien **Certibiocide** y dépose un biocide professionnel, puis les ferme à clé. L’appât agit en quelques jours : adapté aux sous-sols de résidence et aux grands locaux.' },
        { t: 'Le multicapture Ekomille', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans aucun raticide : à privilégier dans une école, près d’un potager ou chez des propriétaires d’animaux.' },
        { t: 'Le rebouchage des accès', x: 'Treillis de cuivre, laine d’inox, grillage fin ou mortier : sans cette étape, une nouvelle souris finit par entrer.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de nous appeler pour vos souris à Champigny-sur-Marne',
      items: [
        { t: 'Un prix donné à l’avance', x: 'Annoncé avant notre venue : dès 120 € TTC en appartement ; pour les autres lieux, un devis gratuit.' },
        { t: 'Un diagnostic avant tout', x: 'Nid, trajets, source de nourriture : le traitement en découle.' },
        { t: 'Des techniciens certifiés', x: 'Tous titulaires du Certibiocide, sans lequel aucun biocide professionnel ne peut être utilisé.' },
        { t: 'Des accès refermés', x: 'Après les captures, nous comblons les passages trouvés : c’est ce qui évite le retour.' },
        { t: 'Une attestation complète', x: 'Utile face au bailleur, au syndic, à l’assureur ou au service d’hygiène.' },
        { t: 'Une base toute proche', x: 'Depuis Saint-Maurice, 7j/7, urgences comprises ; voiture banalisée si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Champigny : les bons réflexes et les pièges à éviter',
      faire: [
        'Ranger pain, céréales, pâtes et croquettes dans des **boîtes hermétiques**.',
        'Fermer la **poubelle** et la descendre chaque soir.',
        'Faire une photo nette des **crottes**, une pièce de monnaie posée à côté.',
        'Repérer **où** et **quand** la souris se fait entendre.',
        'Dégager le dessous de l’évier, le **garage** et l’accès à la cave.',
      ],
      eviter: [
        'Passer l’aspirateur sur des crottes **sèches**.',
        'Boucher les trous **avant** notre passage : ils nous montrent le trajet.',
        'Disposer soi-même des **appâts du commerce** dans le logement.',
        'Oublier **pain** et fruits sur le plan de travail le soir.',
        'Croire qu’un appareil à **ultrasons** fera fuir les souris.',
      ],
      note: 'Pour aller plus vite : [souris dans la cuisine, les premiers gestes](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Champigny-sur-Marne, le prix varie selon le lieu (appartement, pavillon, entrepôt, commerce, parties communes), l’étendue des traces et le nombre d’accès à refermer : un appartement démarre à 120 € TTC, et tout autre lieu fait l’objet d’un devis gratuit.',
    garantie: {
      titre: 'Les souris reviennent à Champigny ? Ce que couvre notre garantie',
      paras: [
        'Quand une souris réapparaît, c’est en général qu’un accès est resté ouvert : passage derrière un meuble encastré, gaine commune non traitée, garage du voisin, cave de la résidence.',
        'Pendant **un an**, nous revenons sur les lieux prévus au devis pour constater, trouver l’accès et traiter. Origine dans les parties communes ? Notre rapport écrit appuie votre demande de traitement auprès du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Entreprises, commerces et bailleurs de Champigny : un suivi souris sur mesure',
      intro: 'Pour un professionnel, une souris, ce sont des marchandises perdues, des câbles abîmés et un risque à l’inspection. Le rythme des visites suit votre activité.',
      items: [
        { t: 'Ateliers et entrepôts du Plateau', x: 'Traitement par postes en périphérie, pièges connectés dans les zones de stockage, relevés et attestation.' },
        { t: 'Commerces de bouche et restaurants', x: 'Dispositif numéroté, registre et passages hors service, conformes au règlement 852/2004.' },
        { t: 'Bailleurs et syndics', x: 'Caves, vide-ordures, gaines : traitement par bâtiment et compte rendu détaillé.' },
        { t: 'Écoles et équipements publics', x: 'Interventions hors temps scolaire, pièges sans raticide sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : protéger durablement votre logement campinois',
      items: [
        { t: 'Les ouvertures', x: 'Contrôlez deux fois par an le bas des portes, les grilles d’aération et les passages de tuyaux ; un jour de 6 mm se rebouche sans attendre.' },
        { t: 'Les provisions', x: 'Boîtes fermées, pas de sac de croquettes ouvert au garage, gamelles rentrées le soir.' },
        { t: 'Les déchets', x: 'Sacs noués, bac fermé, local poubelles signalé au gestionnaire s’il déborde.' },
        { t: 'Le garage et la cour', x: 'Étagères plutôt que cartons au sol, bâches et pots éloignés des murs.' },
        { t: 'Un piège de veille', x: 'Posé contre un mur au garage ou derrière le réfrigérateur, il signale tout retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Champigny-sur-Marne (94500) : un exterminateur 7 jours sur 7',
      paras: [
        'Une souris près d’un berceau, une réserve de boulangerie souillée avant une inspection, des câbles rongés derrière une baie informatique : ce sont des **urgences**, prises en charge le soir et le week-end, du Tremblay au Plateau.',
        'Composez le **07 68 07 72 19**, ou faites une photo et envoyez-la par WhatsApp : prix et horaire vous sont communiqués sans attendre. Notre technicien part de Saint-Maurice équipé pour piéger et reboucher : l’élimination débute à sa première visite.',
      ],
    },
    mairieNote: 'À Champigny-sur-Marne, le bailleur ou le syndic reste le premier destinataire d’un signalement de souris en immeuble. Lorsqu’un terrain abandonné ou un logement insalubre voisin entretient le problème sans réaction de son propriétaire, le service municipal chargé de l’hygiène peut être alerté.',
  },
}
export default fiche
