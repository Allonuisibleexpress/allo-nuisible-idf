// Chenilles processionnaires à Mandres-les-Roses : refonte des pages chenilles par ville (18/12/2026). Petite commune (4 922 habitants).
// Faits sur la ville : geo.api.gouv.fr (94047 : 4 922 habitants, 3,37 km², 1 463 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/mandres-les-roses.txt (Wikipédia : plateau de Brie, territoire aux deux tiers rural,
// altitudes 90 m au centre, 39 m à l’Yerres, 97 m à la limite de Santeny, toponymie, ermites du coteau de l’Yerres et de la
// plaine des Vinots, cours, ferme des Tours Grises vers 1145, roses en plein champ dans les années 1860, serres des années 1930,
// fioul en 1974, décret de 1958, lotissements Rosebrie et Roseval, écoles, mûrier du parc des Charmilles planté en 1606, parc
// Beauséjour ; Wikipédia, Gare de Mandres : 1876-1953, train des roses ; Wikipédia, Voie verte la Végétale : 3 km en milieu
// boisé ; Insee, dossier complet 2023 : 76,7 % de maisons sur 1 936 logements, 9,6 % de résidences principales d’avant 1919,
// 72,6 % de propriétaires occupants, 10,9 % de logements sociaux), photos de infos.py, IGN BD Forêt V2 (0 ha ; Santeny 9,4 ha
// d’après faits-chenilles.md). Saint-Maurice : 14,6 km.
// Limitrophes confirmées : Villecresnes (dossier de Villecresnes), Santeny (« en limite avec Santeny », dossier de Mandres).
// Périgny : « commune voisine » (dossier de Périgny), présentée comme voisine. Marolles-en-Brie et Boissy-Saint-Léger : proches.
// Écarté : personnalités (dont celles liées au mûrier, à la demeure du parc Beauséjour, à l’hôpital auxiliaire de 1914-1918),
// lignes et réseaux de bus nommés, rachat de la ferme en 1962 (société nommée), congrès de 1958.
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94047', 'Mandres-les-Roses')
const WIKI_MDR = wiki('Mandres-les-Roses', 'relief du plateau briard, cours anciennes, roses, serres, lotissements, écoles, mûrier des Charmilles')
const WIKI_GARE = wiki('Gare de Mandres', 'gare ouverte de 1876 à 1953, surnom de train des roses')
const WIKI_VEG = wiki('Voie verte la Végétale', '3 km de voie verte en milieu boisé jusqu’à l’ancienne gare de Mandres')
const INSEE_MDR: Source = { label: 'Insee, dossier complet de la commune de Mandres-les-Roses (94047) : logements, période d’achèvement et statut d’occupation, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94047' }

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Des serres, des champs, des cours anciennes, une voie verte sous les arbres et un coteau qui plonge vers l’Yerres : Mandres-les-Roses garde deux tiers de territoire rural, et chaque pin planté seul au bout d’un terrain s’y voit de loin. Pin ou chêne, nous identifions la processionnaire, enlevons ses nids et posons des colliers, en restant sur des gestes mécaniques, jamais chimiques.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Mandres-les-Roses (94520) : roses, serres et pins isolés sur le plateau briard',
    paras: [
      'Mandres-les-Roses compte **4 922 habitants** sur **3,37 km²**, soit **1 463 habitants au km²** (geo.api.gouv.fr). Posée sur le **plateau de Brie**, à environ 25 km au sud-est de Paris, la commune est d’après Wikipédia **encore aux deux tiers rurale** : le centre du village se tient vers **90 m**, le terrain descend jusqu’à **39 m** près de l’**Yerres** et culmine à **97 m** côté Santeny. Elle fait la transition entre la banlieue de Brunoy, d’Yerres et de Boissy-Saint-Léger et les plaines agricoles de Seine-et-Marne.',
      'Ce paysage ouvert compte pour la processionnaire du pin. Le ministère de l’Agriculture explique que ses papillons s’orientent vers les arbres dont le contour ressort sur un fond lumineux, si bien que les colonies se concentrent sur les arbres isolés et les lisières. Un pin seul au fond d’un jardin qui regarde les cultures en offre l’exemple. Côté inventaire, la BD Forêt de l’IGN ne compte aucune forêt de pins sur la commune : les nids se trouvent sur des sujets plantés dans les jardins, les cours et le long des haies. Quant à la **processionnaire du chêne**, son unique hôte est le chêne, qu’il pousse en parc, en lisière ou au bord d’un chemin.',
      'Notre **société de lutte contre les chenilles processionnaires** vient de **Saint-Maurice**, à 14,6 kilomètres. Sur place, le premier geste est un diagnostic : quelle essence, combien de nids, à quelle hauteur ? La réponse fixe la saison et le prix du **traitement**, qui débute à **89 € TTC** quand le nid se décroche sans matériel ([présentation du service](/services/chenilles-processionnaires)). Dans les mêmes jardins mandrions, nous détruisons aussi les [nids de frelons à Mandres-les-Roses](/destruction-nid-frelon/mandres-les-roses) et les [nids de guêpes](/destruction-nid-guepes/mandres-les-roses) logés dans les haies et les arbres fruitiers.',
    ],
  },
  chiffres: [
    { valeur: '76,7 %', texte: 'des 1 936 logements de la commune sont des maisons (Insee, 2023). Derrière presque chaque façade, un jardin où un pin ou un chêne peut accueillir des nids.', source: INSEE_MDR },
    { valeur: '39 à 97 m', texte: 'les altitudes extrêmes de la commune, du bord de l’Yerres à la limite de Santeny (Wikipédia). Sur le plateau dégagé, un arbre isolé se découpe nettement sur le ciel.', source: WIKI_MDR },
    { valeur: '3 km', texte: 'de voie verte en milieu boisé sur l’ancienne voie ferrée, jusqu’à l’ancienne gare de Mandres (Wikipédia). Un couloir de lisière que partagent promeneurs, cyclistes et chiens.', source: WIKI_VEG },
    { valeur: '9,4 ha', texte: 'de forêts de pins à Santeny, commune limitrophe, première surface du Val-de-Marne dans la BD Forêt de l’IGN, qui n’en recense aucune à Mandres. Les papillons du pin ne s’arrêtent pas à la limite communale.', source: IGN_BDFORET },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Mandres-les-Roses : des cours du vieux village au coteau de l’Yerres, cinq secteurs',
    intro: 'Le vieux Mandres s’est bâti en cours, entouré de fermes, de serres et de champs ; les lotissements Rosebrie et Roseval sont nés sur d’anciennes terres de culture ; l’ancienne voie ferrée est devenue la Végétale ; le coteau descend vers l’Yerres. Voici comment nous parcourons ces secteurs avant de chiffrer un traitement.',
    zones: [
      {
        nom: 'Les cours du vieux village',
        texte: 'Au Moyen Âge, la conquête des terres humides a fait venir des colons installés dans des **cours** : des travées de maisons regroupées autour d’un espace commun, bordées de jardins cultivés (Wikipédia). Près de l’église, la cour des Thibault rappelle les ermites du village. Ces cours restent la marque de Mandres. Un arbre qui y pousse appartient parfois à plusieurs voisins à la fois : si un nid apparaît, mieux vaut s’entendre entre riverains avant notre passage, puisque la même intervention profite à toute la cour.',
        photo: photoVille('mandres-les-roses', 'cour-ormois.jpg', 'Ruelle pavée de la cour de l’Ormois, bordée de maisons anciennes, à Mandres-les-Roses', 'Pavés et maisons anciennes de la **cour de l’Ormois** : dans ces passages partagés, un arbre à nids se règle entre voisins, en une seule intervention.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Ormois_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'L’église Saint-Thibault, les Charmilles et leur mûrier',
        texte: 'Le patrimoine cité par Wikipédia réunit l’**église Saint-Thibault**, le pavillon de l’ancien manoir du Paradis, aux **Charmilles**, et un **mûrier planté en 1606** dans le parc des Charmilles ; l’école élémentaire du même nom se trouve dans la commune. Le mûrier ne nourrit aucune processionnaire, pas plus que les tilleuls ou les arbres fruitiers. Ce qui se surveille autour de l’église et des écoles, ce sont les pins et les chênes : un nid au-dessus d’une cour ou d’un chemin d’écoliers relève de la commune pour les espaces publics.',
        photo: photoVille('mandres-les-roses', 'murier-et-eglise.jpg', 'Le mûrier quadricentenaire et l’église Saint-Thibault de Mandres-les-Roses', 'Le **mûrier des Charmilles** devant l’église Saint-Thibault : un arbre que les processionnaires délaissent, contrairement aux pins et aux chênes voisins.', 'FreeCorp', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:M%C3%BBrier_quadricentenaire_et_%C3%A9glise_Saint-Thibault_de_Mandres-les-Roses.jpg'),
      },
      {
        nom: 'Rosebrie, Roseval et les rues de pavillons',
        texte: 'Sur d’anciennes terres de culture ont été créés deux lotissements à vocation horticole et maraîchère, **Rosebrie** et **Roseval** (Wikipédia). Avec **76,7 %** de maisons (Insee, 2023), la commune vit au rythme des jardins : pelouses, haies, potagers, quelques résineux. Un pin planté là il y a des décennies a pu dépasser le toit ; s’il porte des boules blanches en hiver, la perche télescopique devient nécessaire. À la fin de l’hiver, ses chenilles chercheront une terre meuble : bordure, massif, carré de légumes.',
        photo: photoVille('mandres-les-roses', 'allee-des-cerisiers.jpg', 'Une allée de Mandres-les-Roses entre pavillons et jardins', 'Une **allée de pavillons** : au printemps, les chenilles du pin descendues d’un arbre de jardin cherchent la terre meuble des massifs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Cerisiers_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Les serres et les champs du chemin d’Yerres-à-Brie',
        texte: 'Dans les années 1860, des descendants de vignerons adoptent la rose en plein champ ; les premières serres vitrées et chauffées arrivent dans les années 1930, avant que la hausse du fioul, en 1974, ne frappe les rosiéristes (Wikipédia). Le long du **chemin d’Yerres-à-Brie**, un champ de céréales fait encore face à des serres. Pour la processionnaire du pin, ce décor ouvert sert de fond clair : un pin planté seul au bout d’une propriété qui donne sur les cultures se voit de loin, et c’est vers ce type de silhouette que volent les femelles en été.',
        photo: photoVille('mandres-les-roses', 'derat-chemin-d-yerres-a-brie.jpg', 'À Mandres-les-Roses, un chemin de terre sépare un champ de céréales des serres', 'Céréales d’un côté, serres de l’autre, sur le **chemin d’Yerres-à-Brie** : sur ce fond dégagé, un pin isolé attire les papillons de juillet et d’août.', 'Chabe01 (tags et promeneurs floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Yerres_Brie_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La Végétale et le coteau de l’Yerres',
        texte: 'Ouverte en 1876 et fermée en 1953, la **gare de Mandres** voyait partir le « train des roses » vers les Halles de Paris ; l’ancienne voie est devenue la **Végétale**, voie verte de 3 km en milieu boisé jusqu’à l’ancienne gare (Wikipédia). Plus bas, le **coteau de l’Yerres** et la **plaine des Vinots**, déjà mis en valeur par les ermites au Moyen Âge, descendent vers la rivière ; le parc des Vinots y figure parmi les espaces verts. Sous-bois, talus, haies : des lisières où le chêne se surveille d’avril à juillet et où une file du pin peut traverser le chemin en mars.',
        photo: photoVille('mandres-les-roses', 'derat-tegeval.jpg', 'Allée stabilisée de la Végétale entre sous-bois et hautes herbes à Mandres-les-Roses', 'La **Végétale** sur l’ancienne voie ferrée : entre sous-bois et hautes herbes, une lisière continue à parcourir les yeux ouverts au printemps.', 'VVVCFFrance (promeneurs floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:T%C3%A9g%C3%A9val_%C3%A0_Mandres-les-Roses.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Mandres-les-Roses : distinguer le pin du chêne en quatre photos',
    intro: 'Les rosiers, les mûriers et les arbres fruitiers de Mandres n’hébergent pas de processionnaires. Les deux espèces urticantes de la région ne s’en prennent qu’aux pins (et parfois aux cèdres) pour l’une, aux chênes pour l’autre, avec des saisons décalées. Au moindre doute, notre [outil d’identification](/identifier-nuisible) compare les insectes.',
    items: [
      {
        nom: 'Le défilé de la chenille du pin vers un sol meuble',
        texte: 'Brunâtre, tachée de rouge, couverte de poils, elle mesure au plus **40 mm** (ARS Île-de-France). On la voit à terre de février à avril, d’après l’agence régionale de santé d’Auvergne-Rhône-Alpes : la colonie descend du pin en file pour s’enfouir dans un sol chaud. Ni balai, ni tondeuse, ni pelle : chaque contact libère des poils.',
        photo: { ...PH_PROCESSION, legende: 'Un **défilé de chenilles du pin** au sol : à Mandres, on le rencontre à la sortie de l’hiver dans une cour, une allée de pavillon ou sur la Végétale.' },
      },
      {
        nom: 'Le cocon d’hiver en pointe de branche de pin',
        texte: 'La colonie construit son nid définitif dès les premiers froids, tourné vers le soleil, au bout des branches les mieux exposées (ARS Île-de-France). Pins noirs, maritimes, sylvestres en portent ; les cèdres, rarement et en dernier recours. Les chenilles y passent l’hiver après un développement qui dure de quatre à huit mois en cinq stades (ministère de l’Agriculture).',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver au bout d’une branche de pin** : dans un jardin de Rosebrie ou de Roseval, il se compte facilement en décembre.' },
      },
      {
        nom: 'La colonie du chêne blottie dans sa nappe de soie',
        texte: 'Jaunâtres, marquées d’une bande sombre sur le dos, longues de **50 mm** au plus (ARS). Ces chenilles se nourrissent uniquement de feuilles de chêne et se regroupent par centaines dans une toile collée au tronc ou aux grosses branches. Wikipédia mesure leurs poils à 200 microns environ, assemblés en touffes.',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie du chêne sur son nid** : d’avril à juillet, un chêne de parc ou de coteau à Mandres se regarde de près, depuis le sol.' },
      },
      {
        nom: 'Le cortège du chêne sur l’écorce',
        texte: 'Contrairement à leurs cousines du pin, les chenilles du chêne ne s’enterrent pas (ARS Auvergne-Rhône-Alpes) : elles circulent sur le tronc puis se transforment dans le nid. Le risque vient des poils que l’air emporte sur plusieurs dizaines à centaines de mètres (Wikipédia). Le cycle complet de la processionnaire du pin, pour comparer : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
        photo: { ...PH_CHENE_TRONC, legende: 'Un **cortège du chêne sur un tronc** : au bord d’un sentier du coteau de l’Yerres, ses poils s’envolent au-dessus des haies.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Mandres-les-Roses : l’année d’un village horticole, des écoles aux chemins',
    paras: [
      'Les jardiniers mandrions vivent au rythme des saisons ; la processionnaire aussi. **Novembre** : nid d’hiver dans les pins. **De janvier à mai** : vigilance sous les pins selon l’ARS Île-de-France, avec la descente au sol au printemps. **D’avril à juillet** : les chênes prennent le relais. **De fin juin à mi-août** : vol des papillons du pin ; pour trouver un arbre, une femelle couvre parfois quelques kilomètres (ministère de l’Agriculture). Nos traitements s’alignent : échenillage hivernal des pins, colliers posés avant la descente, retrait des nids de chêne entre printemps et été, pièges à phéromones en août.',
      'La commune compte trois établissements scolaires : l’école maternelle de la Ferme-de-Monsieur, l’école élémentaire Les Charmilles et le collège Simone-Veil (Wikipédia). Au Sénat, le ministère de la Santé a répondu qu’un nid gênant une cour d’école pouvait devoir être détruit si l’impact sur la santé est manifeste. Aux élèves, une consigne à répéter : une chenille velue, un nid ou un cocon ne se touchent jamais, même morts, et l’on évite de se frotter les yeux après la récréation.',
      'Chemins agricoles, sentiers entre les haies, Végétale : Mandres se parcourt à pied, à vélo, et parfois en tenant un chien en laisse. Un chien qui renifle ou lèche une file de chenilles peut souffrir d’une atteinte de la langue allant jusqu’à la nécrose (ARS Île-de-France). Il faut le maintenir avec des gants, ne pas frotter, puis joindre un vétérinaire ; deux centres antipoison vétérinaires répondent de 8 h 30 à minuit, 7 jours sur 7, au 04 78 87 10 40 et au 02 40 68 77 40.',
      'Près d’un arbre infesté, l’ARS Île-de-France recommande de laver soigneusement fruits et légumes du jardin et de ne pas faire sécher le linge dehors. Pour une commune de potagers et de vergers, le conseil compte. Les poils restent urticants pendant des années dans les nids vides et les sites d’enfouissement : la terre où une colonie s’est enterrée au fond d’un potager ne se bêche pas à mains nues au printemps suivant.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Mandres-les-Roses (94520) : notre méthode en quatre étapes',
    etapes: [
      { t: 'Une image de l’arbre, un prix', x: 'Prenez l’arbre et le nid en photo sans vous approcher, et transmettez-la par WhatsApp. Essence, nombre de nids, hauteur, accès depuis la rue ou par le jardin : tout se juge sur l’image. Vous connaissez le tarif avant notre arrivée : **89 € TTC** au minimum si le nid se cueille sans matériel, **149 € TTC** s’il faut la perche télescopique, **sur devis** pour un grand arbre, une nacelle ou plusieurs arbres.' },
      { t: 'L’échenillage, technicien protégé', x: 'Sous sa combinaison, ganté, masqué, lunettes sur le nez, notre technicien coupe ou décroche chaque nid et le neutralise de manière sécurisée, poils confinés. Les nids du pin s’enlèvent plutôt l’hiver, quand la colonie y dort encore ; ceux du chêne, entre le printemps et l’été.' },
      { t: 'Ceinture du tronc et pièges estivaux', x: 'Si un nid de pin échappe à la perche, un **écopiège** est fixé autour du tronc : il intercepte les chenilles qui descendent et les mène dans un sac de terre. En été, les **pièges à phéromones** retiennent les papillons mâles et réduisent les pontes.' },
      { t: 'Conseils et garantie d’un an', x: 'Nous laissons un calendrier pour la saison suivante, des conseils sur les **nichoirs à mésanges** et sur les essences à planter près d’une terrasse. Notre **traitement** bénéficie d’une garantie d’**1 an** ; syndic ou bailleur peuvent obtenir une attestation d’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Mandres-les-Roses (94520) : cinq cas de village',
    cas: [
      { t: 'Un pin de jardin face aux serres', x: 'Décembre : des boules de soie blanche dans un pin dont la cime domine les cultures voisines. La colonie est au nid, c’est la saison du retrait des nids. Décrochage à la perche, destruction sécurisée, et collier posé en février pour la branche trop haute. Un nid haut se facture **149 € TTC**, plusieurs nids sur devis.' },
      { t: 'Une file dans une cour partagée', x: 'Mars : une procession traverse les pavés de la cour vers une plate-bande. Rentrez enfants et animaux, ne marchez pas dessus, prenez une photo de loin, prévenez les voisins de la cour. Notre traitement porte ensuite sur l’arbre d’où elle vient, et le coin de terre où elle s’est enfouie reste à éviter.' },
      { t: 'Un chêne couvert de soie au bord du coteau', x: 'Juin : sur le chêne d’un terrain en pente vers l’Yerres, des plaques de soie collées au tronc. Selon la hauteur, le traitement se fait à la perche ou à la nacelle, sur devis pour un grand arbre. Si l’arbre borde un chemin public, la mairie doit être informée.' },
      { t: 'Le chien revenu de la Végétale en bavant', x: 'C’est une **urgence** vétérinaire avant d’être une affaire de jardin : gants, pas de frottement, vétérinaire ou centre antipoison vétérinaire sans tarder. Le traitement de l’arbre viendra ensuite, si les chenilles venaient de chez vous.' },
      { t: 'Une colonie dans un pin de résidence', x: '**10,9 %** des résidences principales sont des logements sociaux (Insee, 2023). Dans une résidence, un pin des espaces communs porte des nids au-dessus du parking. Le locataire prévient le bailleur ou le syndic par écrit, photo datée ; celui-ci commande l’**élimination des nids** et reçoit notre attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Mandres-les-Roses : qui fait traiter les arbres, de l’État au propriétaire ?',
    paras: [
      'Un décret du 25 avril 2022 (**n° 2022-686**) a inscrit les deux processionnaires, celle du pin et celle du chêne, sur la liste de l’article D. 1338-1 du code de la santé publique, qui regroupe les espèces dont la prolifération nuit à la santé. Il revient au **préfet** de prendre par arrêté les mesures adaptées à son département (article R. 1338-4) et au **maire** de les faire appliquer localement (article R. 1338-8). L’ARS le rappelle : indigènes, ces chenilles ne sont pas à exterminer, il s’agit de réduire le risque sanitaire.',
      'À Mandres-les-Roses, **72,6 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023) : pour un pin ou un chêne de jardin, c’est lui qui fait appel à une entreprise spécialisée, comme l’indique l’ARS pour les arbres privés, et qui règle le **traitement**. Rues, écoles publiques et espaces verts communaux : là, c’est la commune qui agit, avec des agents formés et équipés.',
      'Dans une cour partagée ou une copropriété, les arbres communs dépendent des copropriétaires ou du **syndic** ; dans un logement social, du bailleur. Un exemple voisin existe : par son arrêté municipal du 30 juin 2026 (n° 2026-206), **Fresnes** oblige à surveiller les arbres et, si l’infestation présente un risque, à commander un traitement à une entreprise spécialisée. La mairie de Mandres-les-Roses vous dira si la commune a pris des mesures propres.',
    ],
  },
  faq: [
    { q: 'À Mandres-les-Roses, combien coûte le retrait d’un nid de processionnaires ?', a: 'Un nid que l’on atteint sans matériel se retire **dès 89 € TTC**, un nid en hauteur décroché à la perche télescopique **149 € TTC**. Grand arbre, nacelle ou plusieurs nids dans une propriété : **devis gratuit** sur photo ([détail des prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'Les rosiers et les serres de Mandres attirent-ils les chenilles processionnaires ?', a: 'Non : l’une des deux espèces s’en tient aux pins, parfois aux cèdres, celle du chêne sur les chênes. Les roses n’y sont pour rien. En revanche, le paysage ouvert des serres et des champs fait ressortir les pins isolés, que les papillons repèrent.' },
    { q: 'Le mûrier des Charmilles peut-il porter des nids ?', a: 'Non, le mûrier ne fait pas partie des arbres hôtes. Les pins et les chênes du quartier, eux, méritent un regard en hiver et au printemps. Pour un arbre public, le signalement se fait en mairie.' },
    { q: 'J’habite une cour du vieux village : qui paie si l’arbre est commun ?', a: 'Les propriétaires de la cour, ou le syndic s’il en existe un, se partagent la décision et la dépense. Un seul traitement pour toute la cour revient moins cher que plusieurs visites ; nous chiffrons sur photo et remettons une attestation.' },
    { q: 'Je me promène sur la Végétale avec mon chien : quelles précautions au printemps ?', a: 'Laisse courte, pas de pause au pied d’un tronc couvert de soie, détour autour d’une file au sol. Au retour, inspectez la gueule et la langue ; au moindre gonflement ou à la moindre salivation inhabituelle, gants et vétérinaire.' },
    { q: 'Mon terrain est au bord des champs du plateau : suis-je plus exposé ?', a: 'Un pin isolé devant un espace dégagé est le type d’arbre que visent les papillons du pin, d’après le ministère de l’Agriculture. Si vous en avez un, faites le tour de sa ramure en décembre, quand les nids sont formés.' },
    { q: 'Les pins de Santeny, juste à côté, peuvent-ils envoyer des chenilles chez moi ?', a: 'Santeny compte environ 9,4 ha de forêts de pins selon l’IGN, et une femelle du pin parcourt parfois quelques kilomètres. En terrain ouvert, l’espèce se disperse jusqu’à 5 à 6 km (Wikipédia). Un pin de jardin à Mandres n’est donc pas hors de portée.' },
    { q: 'Mon enfant va à l’école des Charmilles ou de la Ferme-de-Monsieur : que faire s’il y a un nid ?', a: 'Les écoles publiques relèvent de la commune. Signalez-le à la direction et en mairie, avec une photo. Expliquez à votre enfant qu’il ne faut jamais toucher une chenille ni un nid, même au sol, et de se laver les mains en rentrant.' },
    { q: 'Les sentiers du coteau de l’Yerres et des Vinots sont-ils concernés ?', a: 'Comme tout chemin bordé d’arbres : d’avril à juillet, ce sont les chênes qu’il faut regarder, car leurs poils voyagent avec le vent. Restez sur les sentiers, évitez de vous arrêter sous un arbre à plaques soyeuses.' },
    { q: 'Mes légumes poussent près d’un pin infesté : sont-ils encore mangeables ?', a: 'Oui, en la lavant soigneusement, comme le recommande l’ARS Île-de-France, qui conseille aussi de ne pas étendre de linge près de l’arbre. Jardinez avec des gants au printemps et faites retirer les nids.' },
    { q: 'Pourquoi l’IGN ne recense-t-il aucune forêt de pins à Mandres ?', a: 'Parce que la BD Forêt cartographie les massifs forestiers ; les pins isolés des jardins et des cours n’y figurent pas. Or ce sont justement eux que choisissent les femelles. L’absence de pinède ne protège donc pas la commune.' },
    { q: 'Une procession passe sur ma terrasse : je la balaie ?', a: 'Surtout pas : selon l’ARS Auvergne-Rhône-Alpes, balai, tondeuse ou pelle dispersent les poils. Laissez la colonne poursuivre son chemin et photographiez-la. Après vous en être approché, lavez vos habits à plus de 60 °C.' },
    { q: 'Combien de temps après un contact les symptômes apparaissent-ils ?', a: 'Selon Santé.fr, une réaction de la peau peut survenir dans les 8 heures et une conjonctivite en 1 à 4 heures ; les soies agissent même sans contact direct. En cas de gêne respiratoire, appelez le 15 ou le 112 (114 pour les personnes sourdes et malentendantes) ; sinon, consultez un médecin ou le centre antipoison au 01 40 05 48 48.' },
    { q: 'Les nids de l’an dernier, vides, sont-ils encore dangereux ?', a: 'Oui. L’ARS Île-de-France précise que les poils restent irritants plusieurs années, y compris dans les nids vides et les cocons. Nous les retirons avec la même protection que les nids occupés.' },
    { q: 'Quand faut-il poser un collier sur un pin ?', a: 'À la fin de l’hiver, avant la descente, sur un pin dont certains nids sont hors de portée. Le collier détourne la descente vers un sac de terre et s’ajoute à l’échenillage, sans s’y substituer.' },
    { q: 'Utilisez-vous un produit contre les chenilles ?', a: 'Non. Contre les jeunes chenilles, certains emploient le Bacillus thuringiensis, un produit phytosanitaire : nous ne le proposons pas. Nous retirons les nids, posons écopièges, pièges à phéromones et nichoirs, une lutte mécanique sans insecticide.' },
    { q: 'Des nichoirs à mésanges ont-ils un intérêt dans un jardin de Mandres ?', a: 'En complément. La Ville de Paris estime qu’une mésange avale jusqu’à 500 chenilles quotidiennement, et Wikipédia relate une expérience belge avec un nichoir tous les 30 mètres. Le ministère de l’Agriculture prévient toutefois qu’aucune méthode n’empêche une nouvelle pullulation.' },
    { q: 'Y a-t-il des années à chenilles et des années calmes ?', a: 'Oui. Le ministère de l’Agriculture décrit pour le pin des pics de 1 à 3 ans entre des périodes calmes de 5 à 8 ans ; pour le chêne, les pullulations peuvent durer 4 ou 5 ans (Wikipédia). Le tour des arbres reste donc annuel.' },
    { q: 'Intervenez-vous dans les communes autour de Mandres-les-Roses ?', a: 'Oui. Les communes limitrophes ont leur page : [Villecresnes](/chenilles-processionnaires/villecresnes) et [Santeny](/chenilles-processionnaires/santeny), à la limite de laquelle Mandres atteint son point haut. Nous intervenons aussi à [Périgny](/chenilles-processionnaires/perigny), commune voisine, ainsi qu’à [Marolles-en-Brie](/chenilles-processionnaires/marolles-en-brie) et [Boissy-Saint-Léger](/chenilles-processionnaires/boissy-saint-leger).' },
    { q: 'Pouvez-vous intervenir en urgence à Mandres-les-Roses le week-end ?', a: 'Oui, 7j/7, en soirée et le week-end. Un nid accroché au-dessus d’un préau, une file qui longe une terrasse où jouent des enfants : l’**urgence** se justifie. Envoyez la photo par WhatsApp ou appelez le 07 68 07 72 19, et le prix vous est indiqué avant le départ de notre exterminateur.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MDR,
    WIKI_GARE,
    WIKI_VEG,
    INSEE_MDR,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
    PREF78_RAMBOUILLET,
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Mandres-les-Roses (94520) : l’essentiel en sept points',
      points: [
        '**Pins de janvier à mai, chênes d’avril à juillet** : le calendrier à risque de l’ARS Île-de-France.',
        '**Un territoire aux deux tiers rural** : sur ce fond dégagé, les pins isolés attirent les papillons.',
        '**Aucune forêt de pins** recensée par l’IGN à Mandres, mais 9,4 ha à Santeny, commune limitrophe.',
        '**Nid accessible dès 89 € TTC**, nid perché **149 € TTC**, au-delà sur devis ([tarifs chenilles](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : retrait des nids, écopièges, phéromones, nichoirs.',
        '**Arbre public** : la commune ; **arbre privé** : le propriétaire, les copropriétaires de la cour ou le bailleur.',
        '**Garantie 1 an**, attestation sur demande, départ de Saint-Maurice à 14,6 km.',
      ],
    },
    barometre: 'Sources publiques uniquement, listées au bas de cette page : agences régionales de santé (Île-de-France, Auvergne-Rhône-Alpes), Santé.fr, ministère de l’Agriculture, Ville de Paris, IGN, Insee, Wikipédia. Le cycle des deux espèces est raconté dans [notre article sur le cycle et les dangers des processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Un seul chantier chenilles est montré en vidéo, à Versailles : la perche télescopique a suffi pour débarrasser un pin puis des cèdres de leurs nids, sans recours à la nacelle. Un pin au fond d’un jardin mandrion relève de la même technique.',
    methodes: {
      titre: 'Échenillage, colliers, pièges à phéromones : nos moyens contre les chenilles processionnaires à Mandres-les-Roses',
      intro: 'Pin isolé face aux champs, chêne de coteau, grand arbre d’une cour ancienne : chaque cas a sa saison et son outil.',
      items: [
        { t: 'Le retrait des nids', x: 'Cueilli à bout de bras ou à la perche, chaque nid est enlevé puis détruit de façon sécurisée, sans dispersion de poils. Le pin se traite l’hiver, idéalement après une nuit fraîche (Wikipédia) ; le chêne à la charnière du printemps et de l’été, comme le fait la Ville de Paris.' },
        { t: 'Le collier écopiège', x: 'Bouclé autour du tronc, il dévie les colonies en descente dans un sac de terre. Nous le posons en fin d’hiver sur les pins aux nids hors d’atteinte.' },
        { t: 'Les pièges à phéromones', x: 'Accrochés en août à proximité des pins, comme le conseille l’ARS Auvergne-Rhône-Alpes, ils piègent les papillons mâles et freinent la ponte suivante.' },
        { t: 'Les nichoirs et les gîtes', x: 'Mésanges et chauves-souris complètent l’échenillage ; elles ne le remplacent pas ([traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention)).' },
        { t: 'Ce que nous ne proposons pas', x: 'Le Bacillus thuringiensis, produit phytosanitaire : une méthode qui existe, hors de nos prestations.' },
      ],
    },
    pourquoi: {
      titre: 'Mandres-les-Roses : six atouts de notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le tarif sur image', x: 'Nid à portée de main dès 89 € TTC, nid haut 149 € TTC, et devis sans frais au-delà.' },
        { t: 'Le bon diagnostic', x: 'Pin ou chêne : de l’espèce dépendent la saison et le geste.' },
        { t: 'Des poils maîtrisés', x: 'Chaque nid est détruit de façon sécurisée, jamais jeté au sol.' },
        { t: 'Une équipe équipée', x: 'Combinaison, gants, masque et lunettes à chaque intervention.' },
        { t: 'Un suivi pour l’année suivante', x: 'Calendrier, colliers, phéromones et conseils de nichoirs.' },
        { t: 'Une base dans le Val-de-Marne', x: 'De Saint-Maurice, nous montons sur le plateau briard sept jours sur sept.' },
      ],
    },
    attente: {
      titre: 'Chenilles processionnaires à Mandres-les-Roses : les gestes à adopter avant notre venue',
      faire: [
        'Photographier le nid **depuis le sol**, à distance.',
        'Éloigner **enfants et animaux** de l’arbre et de la file.',
        'Rentrer le **linge** qui sèche au jardin.',
        'Laver **la récolte** du potager voisin.',
        'Laver bien chaud, au-delà de 60 °C, les **vêtements** exposés.',
      ],
      eviter: [
        '**Balayer, tondre ou déplacer** une procession.',
        'Arroser le nid au **jet** ou le frapper avec un bâton.',
        'Prendre en main chenilles, nids ou cocons, **même inertes**.',
        'Porter les doigts aux **yeux** en rentrant du jardin.',
        'Laisser le chien **approcher** d’une file.',
      ],
      note: 'Le décrochage d’un nid plaqué sur un tronc de chêne est expliqué pas à pas dans [comment retirer à la main un nid du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    },
    tarifsIntro: 'Essence, nombre et hauteur des nids : ces trois critères font le prix du traitement à Mandres-les-Roses, transmis sur photo avant toute visite.',
    garantie: {
      titre: 'Des nids réapparaissent à Mandres-les-Roses ? Notre garantie chenilles',
      paras: [
        'Un nouveau nid après un traitement ne signifie pas forcément un échec : les papillons du pin viennent parfois de quelques kilomètres, et Santeny, limitrophe, compte des forêts de pins. Nous recherchons d’abord la provenance.',
        'Pendant **douze mois**, des nids revenus sur les arbres traités nous font revenir pour constater et intervenir, selon les termes du devis.',
      ],
    },
    pros: {
      titre: 'Exploitations, cours partagées, bailleurs : le traitement des chenilles processionnaires sur les terrains de Mandres-les-Roses',
      intro: 'Serres et exploitations, cours communes, résidences et établissements : un calendrier annuel pour ceux qui gèrent plusieurs arbres.',
      items: [
        { t: 'Exploitations horticoles et agricoles', x: 'Haies et arbres de bordure suivis sur l’année, perche ou nacelle selon la hauteur.' },
        { t: 'Cours et copropriétés', x: 'Un devis unique pour les arbres communs, attestation remise à chaque passage.' },
        { t: 'Bailleurs', x: 'Échenillage des espaces verts des résidences, attestation transmise au gestionnaire.' },
        { t: 'Établissements privés accueillant du public', x: 'Passage avant la période à risque, hors présence du public.' },
      ],
    },
    prevention: {
      titre: 'Limiter le retour des chenilles processionnaires à Mandres-les-Roses, saison après saison',
      items: [
        { t: 'En décembre, compter', x: 'Les nids du pin sont formés et visibles : c’est le moment de faire le tour des arbres.' },
        { t: 'En février, ceinturer', x: 'Un collier sur les pins aux nids inaccessibles avant la descente.' },
        { t: 'En août, piéger', x: 'Des pièges à phéromones contre les papillons mâles.' },
        { t: 'À l’automne, accueillir', x: 'Des nichoirs pour les mésanges, posés avant le printemps.' },
        { t: 'Au moment de planter, choisir', x: 'Près d’une terrasse ou d’un potager, préférez une essence ignorée des deux processionnaires.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Mandres-les-Roses (94520) : intervention rapide 7j/7',
      paras: [
        'Une file de chenilles devant l’entrée d’une école, un nid au-dessus de la table du jardin, un chien qui a flairé une procession : chaque fois, c’est une **urgence**. Si une personne a du mal à respirer, faites le 15 ou le 112 ; un animal touché part chez le vétérinaire.',
        'Côté arbre, il suffit d’un cliché sur WhatsApp, ou d’un appel au **07 68 07 72 19**, pour obtenir le prix de notre **société de lutte contre les chenilles processionnaires**. Ensuite, notre **exterminateur de chenilles processionnaires** prend la route depuis Saint-Maurice, perche télescopique et colliers dans le véhicule, protection complète sur le dos.',
      ],
    },
    mairieNote: 'Arbre de voirie, d’école publique ou d’espace vert communal : à Mandres-les-Roses, le nid se déclare en **mairie**, chargée de veiller à la réglementation. Une déclaration en ligne reste possible sur la plateforme nationale que mentionne l’agence régionale de santé.',
  },
}
export default fiche
