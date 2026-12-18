// Chenilles processionnaires à Limeil-Brévannes : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94044 : 27 406 habitants, 6,95 km², 3 945 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/limeil-brevannes.txt (Wikipédia : fusion de Limeil et Brévannes entre 1790 et 1794,
// toponymie, forêt de la Grange 110 ha soit 18 % du territoire, forêt de protection gérée par l’ONF, Arc boisé, châtaigniers,
// chênes et bouleaux, parcs Léon-Bernard, Saint-Martin, de la Mairie, square du Belvédère, coulée verte de 2000 vers
// Boissy-Saint-Léger, Tégéval, hôpital Émile-Roux et château de Brévannes, Câble 1 depuis 2025), photos de infos.py,
// IGN BD Forêt V2 (0 ha de forêt de pins ; Boissy-Saint-Léger 6,6 ha d’après faits-chenilles.md). Saint-Maurice : 8,8 km.
// Limitrophes confirmées par un dossier : Villecresnes (dossier de Villecresnes) et Créteil (dossier de Créteil, sans page
// chenilles). Boissy-Saint-Léger, Sucy-en-Brie et Marolles-en-Brie sont citées comme communes proches, pas limitrophes.
// Écarté : données Insee de logement (absentes du dossier), classement monument historique (sujet ambigu dans l’extrait),
// personnes nommées dans l’histoire du château, entreprises de la commune, « quartier prioritaire ».
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94044', 'Limeil-Brévannes')
const WIKI_LB = wiki('Limeil-Brévannes', 'toponymie, forêt de la Grange, parcs, coulée verte, hôpital Émile-Roux, Câble 1')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Cent dix hectares de forêt de la Grange, une coulée verte sur l’ancienne voie ferrée, des parcs entre le plateau de Limeil et le bas de Brévannes : à Limeil-Brévannes, les deux processionnaires urticantes ont des lisières aux deux bouts de la ville. Diagnostic de l’espèce, nids coupés puis détruits, colliers sur les troncs, le tout sans insecticide ni pulvérisation.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Limeil-Brévannes (94450) : du village de l’orme au ruisseau du castor',
    paras: [
      'Avec **27 406 habitants** répartis sur **6,95 km²**, Limeil-Brévannes affiche une densité de **3 945 habitants au km²** (geo.api.gouv.fr). Deux lieux distincts ont fusionné pour la former, entre 1790 et 1794 : **Limeil**, perché sur le plateau, dont le nom gaulois voudrait dire « village de l’orme », et **Brévannes**, hameau d’une plaine jadis marécageuse, le « ruisseau du castor » (Wikipédia). La chenille processionnaire, elle, s’intéresse à la **forêt de la Grange**, **110 hectares**, soit **18 %** du territoire, et au chapelet de parcs et de chemins plantés qui descend vers Brévannes.',
      'Classée forêt de protection, gérée par l’Office national des forêts, rattachée au massif de l’**Arc boisé**, cette forêt touche des rues de pavillons : c’est une lisière. Or, selon la fiche du ministère de l’Agriculture sur la processionnaire du pin, les femelles volent vers les arbres dont la silhouette tranche sur un fond clair, au bord des massifs ou plantés à l’écart. La BD Forêt de l’IGN ne recense pas de forêt de pins à Limeil-Brévannes : on trouve donc les nids du pin dans les jardins, sur des sujets solitaires, dans les résidences et le long des alignements. Les chênes du bois, mêlés aux châtaigniers et aux bouleaux, peuvent pour leur part héberger la **processionnaire du chêne**.',
      'Basée à **Saint-Maurice**, à 8,8 kilomètres, notre **société de lutte contre les chenilles processionnaires** commence toujours par la même question : quel arbre porte les nids ? Pin, cèdre ou chêne n’ont ni le même calendrier ni le même **traitement**, facturé à partir de **89 € TTC** quand le nid se cueille à hauteur de bras ([tout sur notre service chenilles](/services/chenilles-processionnaires)). Dans les jardins brévannais, nous enlevons aussi les [nids de frelons à Limeil-Brévannes](/destruction-nid-frelon/limeil-brevannes) et les [nids de guêpes](/destruction-nid-guepes/limeil-brevannes) cachés dans les arbres et les haies.',
    ],
  },
  chiffres: [
    { valeur: '110 ha', texte: 'couverts par la forêt de la Grange, 18 % de la superficie communale d’après Wikipédia. Les pavillons de lisière vivent face aux chênes du bois.', source: WIKI_LB },
    { valeur: '182 arbres', texte: 'mis en terre dans le parc urbain de Saint-Martin, dont une trentaine d’essences typiques de l’Île-de-France (Wikipédia). Un jeune arbre dégagé offre au papillon du pin la silhouette qu’il cherche, si l’essence lui plaît.', source: WIKI_LB },
    { valeur: '0 ha', texte: 'de pinède inventorié par la BD Forêt de l’IGN sur la commune, contre environ 6,6 ha à Boissy-Saint-Léger, au bout de la coulée verte. Ici, le pin à nids est un arbre de jardin.', source: IGN_BDFORET },
    { valeur: '200 microns', texte: 'environ, c’est la longueur des poils de la processionnaire du chêne, réunis en touffes (Wikipédia). Le vent les transporte sur des dizaines, voire des centaines de mètres.', source: WIKI_CHENE },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Limeil-Brévannes : de la forêt de la Grange au parc Saint-Martin, cinq lieux à inspecter',
    intro: 'Le parc Léon-Bernard relie le plateau à Brévannes, la coulée verte part vers Boissy-Saint-Léger, le parc de l’hôpital Émile-Roux occupe l’ancien domaine du château. Une processionnaire se moque des noms : il lui faut un pin exposé ou un chêne. Notre tournée, avant tout traitement, passe par ces cinq secteurs.',
    zones: [
      {
        nom: 'La forêt de la Grange et les jardins qui la bordent',
        texte: 'Wikipédia la présente comme une forêt domaniale du massif de l’**Arc boisé**, aussi appelée bois de Granville ; ses 110 hectares associent châtaigniers, chênes et bouleaux. Sous ce couvert, c’est le chêne qui inquiète : d’avril à juillet, nids et files lâchent des poils que le vent disperse. Pour les maisons collées au bois, la règle tient en deux temps : dans la forêt, on signale ; dans son jardin, on fait retirer.',
        photo: photoVille('limeil-brevannes', 'foret-de-la-grange.jpg', 'Allée forestière dans la forêt de la Grange à Limeil-Brévannes', 'Une **allée de la forêt de la Grange** : au printemps, regard levé vers les troncs de chêne avant toute halte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Grand_Wirtemberg_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'La coulée verte de l’ancienne ligne de chemin de fer',
        texte: 'La ville l’a aménagée en 2000 sur l’ancienne ligne de Paris-Bastille à Marles-en-Brie : la **coulée verte**, voie pour piétons et cyclistes dotée d’un parcours sportif, mène à Boissy-Saint-Léger et se raccorde à la **Tégéval**, qui s’arrête à l’orée du bois de Granville (Wikipédia). Chemin de terre à l’ombre, talus arborés des deux côtés : la lisière ne s’interrompt pas. À la fin de l’hiver, une file de chenilles du pin qui coupe le chemin vers un talus meuble se contourne de loin, sans l’enjamber ni la pousser du pied.',
        photo: photoVille('limeil-brevannes', 'coulee-verte-ancienne-ligne.jpg', 'Chemin de terre ombragé de la coulée verte sur l’ancienne voie ferrée à Limeil-Brévannes', 'La **coulée verte** de l’ancienne voie ferrée : deux talus boisés se font face, et la lisière court d’un bout à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Ancienne_Ligne_Ferroviaire_Paris_Bastille_Marles_Brie_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_2.jpg'),
      },
      {
        nom: 'Le parc Léon-Bernard, trait d’union entre le plateau et Brévannes',
        texte: 'Accessible au public depuis le printemps 2008, le **parc Léon-Bernard** s’étend en plein centre et sert d’axe vert entre les deux niveaux de la commune (Wikipédia) ; son nom vient du pavillon bâti pour les enfants malades de l’ancien hospice. Non loin, le **parc de la Mairie** et ses agrès, le **square du Belvédère** et ses jeux. Pour ces espaces communaux, la ville se charge des nids : un parent qui voit une plaque soyeuse sur un tronc prévient la mairie.',
        photo: photoVille('limeil-brevannes', 'parc-leon-bernard.jpg', 'Allées et pelouses du parc Léon-Bernard, au centre de Limeil-Brévannes', 'Les **allées du parc Léon-Bernard** : au-dessus d’une pelouse, une plaque de soie sur un chêne mérite un appel à la mairie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_L%C3%A9on_Bernard_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Brévannes et le parc de l’hôpital Émile-Roux',
        texte: 'Dans le bas de la ville, l’AP-HP gère l’**hôpital Émile-Roux**, spécialisé en gériatrie. Il s’est installé à partir de 1883 dans le domaine du **château de Brévannes**, acheté par l’Assistance publique (Wikipédia). Les arbres de ce parc relèvent de l’établissement, non des voisins. Autour, les pavillons brévannais ont des terrains plus modestes : un seul pin planté au fond de l’un d’eux peut attirer une femelle en été, et sa colonie viendra s’enfouir dans un massif ou un potager à la sortie de l’hiver.',
        photo: photoVille('limeil-brevannes', 'chateau-emile-roux.jpg', 'Façade du château de Brévannes, au centre de l’hôpital Émile-Roux, à Limeil-Brévannes', 'Ce **château**, ancienne demeure du domaine de Brévannes : pour un nid dans le parc, c’est l’établissement qu’il faut prévenir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_%C3%89mile_Roux_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Saint-Martin, la Végétale et les quartiers récents',
        texte: 'Le parc urbain du quartier **Saint-Martin** a gagné des allées éclairées, un belvédère avec vue sur le bois de Vincennes, Paris et la plaine de Créteil, et **182 arbres** (Wikipédia). À côté, le téléphérique **Câble 1** fonctionne depuis 2025, avec sa station **La Végétale Fontaine Saint-Martin**, et les résidences des **Temps Durables** sont sorties de terre. Ici, les arbres plantés entre les immeubles sont ceux de la copropriété ou du bailleur : au syndic ou au gestionnaire de faire procéder à l’échenillage, avant le retour des enfants sur les aires de jeux.',
        photo: photoVille('limeil-brevannes', 'parc-saint-martin.jpg', 'Le parc Saint-Martin à Limeil-Brévannes', 'Le **parc Saint-Martin** et ses plantations récentes : entre janvier et juillet, coup d’œil aux cimes et aux troncs avant la partie de toboggan.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Saint_Martin_-_Limeil-Br%C3%A9vannes_(FR94)_-_2025-12-18_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Limeil-Brévannes : quatre images, deux arbres, deux espèces',
    intro: 'Regardez l’arbre avant la chenille : aiguilles de pin ou de cèdre, c’est la processionnaire du pin ; feuilles de chêne, c’est sa cousine. Saison et traitement diffèrent de l’une à l’autre. Un doute ? Voyez notre [page d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'La file brunâtre qui quitte le pin pour la terre',
        texte: 'Pas plus de **40 mm**, une robe brunâtre semée de taches rougeâtres, un corps hérissé de poils (ARS Île-de-France). Son cinquième stade achevé, la colonie descend du pin à la queue leu leu et s’enfouit à quelques centimètres dans une terre chaude et meuble (ministère de l’Agriculture). On la laisse passer : balai et tondeuse ne font que répandre ses poils.',
        photo: { ...PH_PROCESSION, legende: 'Une **file de chenilles du pin** : à Limeil-Brévannes, on la croise en fin d’hiver sur une allée de jardin, un talus ou le bord de la coulée verte.' },
      },
      {
        nom: 'La poche de soie blanche accrochée en bout de rameau',
        texte: 'Aux premiers froids de novembre, la colonie se retranche dans une poche de soie tissée au bout d’une branche exposée, face au soleil (Wikipédia). Les pondeuses choisissent d’abord les pins noirs, puis le maritime, le sylvestre, le pin d’Alep, et seulement en dernier lieu les cèdres (ministère de l’Agriculture). Désertée, la poche garde son pouvoir urticant plusieurs années (ARS Île-de-France).',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver de la processionnaire du pin** : sur un pin isolé du plateau ou de Brévannes, on le distingue depuis la rue dès que les jours raccourcissent.' },
      },
      {
        nom: 'Les chenilles jaunâtres serrées contre leur nid de chêne',
        texte: 'Jusqu’à **50 mm**, une couleur jaunâtre, un trait sombre le long du dos (ARS). Elles ne mangent que du chêne et s’entassent par centaines dans une nappe de soie plaquée contre le tronc ou les charpentières (Wikipédia). Pondus en juillet, les œufs attendent le printemps suivant pour éclore ; en juin, la transformation en chrysalide se fait sur place, dans le nid.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne regroupées sur leur nid** : à guetter d’avril à juillet sur les chênes de lisière de la forêt de la Grange.' },
      },
      {
        nom: 'La colonne du chêne qui grimpe le long de l’écorce',
        texte: 'Sur le tronc, les colonnes du chêne vont et viennent sans jamais s’enterrer (ARS Auvergne-Rhône-Alpes). La Ville de Paris situe leurs premières processions entre mai et mi-juillet, rarement au sol. Pour tout savoir : [la processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne de chenilles du chêne sur un tronc** : dans un parc de Limeil-Brévannes, ses poils peuvent retomber sur la pelouse d’à côté.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Limeil-Brévannes : saisons, cours d’école, coureurs et animaux',
    paras: [
      'Rapporté à Limeil-Brévannes, le calendrier de l’agence régionale de santé se lit en cinq dates. **Novembre** : les colonies du pin tissent leur abri d’hiver. **Janvier à mai** : prudence sous les pins, les files descendant s’enterrer en mars-avril (Wikipédia). **Avril à juillet** : place aux chênes du bois et des parcs. **Fin juin à mi-août** : vol des papillons du pin, dont chaque ponte compte de 150 à 220 œufs. **Août** : on pose les pièges à phéromones (ARS Auvergne-Rhône-Alpes). Nos traitements suivent ce rythme : nids du pin enlevés l’hiver, colliers avant la descente, nids du chêne à la belle saison.',
      'Une réponse du ministère de la Santé range la **cour d’école** et le **parc municipal** parmi les endroits où détruire les nids peut devenir obligatoire si l’impact sanitaire est manifeste. Ici, les arbres des écoles publiques et des parcs de la commune sont donc l’affaire de la mairie et de ses agents ; une école privée ou une crèche dotée d’un arbre fait venir une entreprise spécialisée. Les soies irritent même sans contact direct, transportées par le vent (Santé.fr).',
      'Coulée verte et forêt de la Grange voient passer coureurs, cyclistes et maîtres avec leur chien. Un chien qui flaire ou lèche une procession risque une atteinte de la langue pouvant finir en nécrose ; salivation abondante, gonflement, respiration gênée doivent alerter (préfecture des Yvelines). On le tient avec des gants, sans frotter, et l’on file chez le vétérinaire ; le centre antipoison vétérinaire répond au 04 78 87 10 40, ou à défaut au 02 40 68 77 40, de 8 h 30 à minuit, tous les jours. De janvier à juillet, laisse courte près des troncs.',
      'D’une année à l’autre, rien n’est stable. Côté pin, la fiche du ministère de l’Agriculture évoque des flambées d’un à trois ans, puis cinq à huit ans plus calmes ; celle du chêne peut pulluler quatre ou cinq années d’affilée (Wikipédia). Fin mai 2026, dans les Yvelines, une prolifération exceptionnelle de processionnaires du chêne a conduit la préfecture à interdire au public une partie de la forêt de Rambouillet jusqu’au 1er juin inclus.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Limeil-Brévannes (94450) : quatre temps, de la photo au suivi',
    etapes: [
      { t: 'Le cliché, puis le chiffrage', x: 'Depuis le sol et de loin, photographiez l’arbre entier et le nid, puis envoyez l’image sur WhatsApp. Nous en déduisons l’espèce, le compte des nids, leur hauteur, l’accès. Le prix vous est donné avant le déplacement : à partir de **89 € TTC** si le nid se retire sans équipement particulier, **149 € TTC** s’il faut sortir la perche télescopique, **sur devis** dès qu’une nacelle, plusieurs arbres ou une copropriété entrent en jeu.' },
      { t: 'Le décrochage en tenue complète', x: 'En combinaison, gants, masque et lunettes, notre technicien sectionne la branche qui porte le nid ou le décroche, puis il le détruit de manière sécurisée, sans laisser les poils s’échapper. Pour le pin, l’hiver est la saison privilégiée, avant la descente ; pour le chêne, le printemps et l’été.' },
      { t: 'Le collier sur le tronc et les phéromones', x: 'Un nid de pin reste hors d’atteinte ? Nous ceinturons le tronc d’un **écopiège**, dont la collerette canalise les chenilles en descente jusqu’à un sac plein de terre. L’été venu, des **pièges à phéromones** capturent les papillons mâles.' },
      { t: 'Le calendrier, la garantie, l’attestation', x: 'Vous gardez un calendrier de l’année à venir et nos recommandations sur les **nichoirs à mésanges** comme sur les arbres à planter. Notre **traitement** est couvert par une garantie d’**1 an** ; syndics et bailleurs qui le souhaitent reçoivent une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Limeil-Brévannes (94450) : cinq situations entre forêt et parcs',
    cas: [
      { t: 'Des nids dans un pin de jardin, côté forêt de la Grange', x: 'Janvier : trois boules blanches dans la cime d’un pin qui dépasse la haie du fond. La colonie hiverne encore dans ses nids, c’est précisément la période visée pour l’échenillage. Perche, destruction sécurisée, puis collier en fin d’hiver si une branche reste trop haute. Comptez **149 € TTC** pour un nid perché, un devis au-delà d’un nid.' },
      { t: 'Une file sur le trottoir d’une rue pavillonnaire du plateau', x: 'Mars : une procession suit un muret en direction d’un massif. Faites rentrer enfants et chiens, ne marchez pas dessus, ne la déviez pas, photographiez-la à distance. Le traitement vise ensuite le pin d’origine, chez vous ou chez un voisin : nous retirons les nids qui restent et équipons le tronc pour l’hiver suivant. Évitez l’endroit où la colonie a disparu sous terre.' },
      { t: 'Des plaques de soie sur un chêne de résidence, à Saint-Martin', x: 'Juin : des nids plaqués sur l’écorce surplombent une allée piétonne. Le locataire écrit au bailleur ou au syndic, cliché daté joint ; le gestionnaire nous confie l’**élimination des nids** et conserve l’attestation remise ensuite. Pour un chêne de grande taille, la nacelle s’impose, sur devis.' },
      { t: 'Le chien rentré de la coulée verte la langue enflée', x: 'L’**urgence** est d’abord vétérinaire : gants, aucun frottement, vétérinaire tout de suite ou centre antipoison vétérinaire. Le traitement de l’arbre passe après : dans votre jardin, nous intervenons ; au bord d’un chemin public, prévenez la mairie.' },
      { t: 'Un vieux nid grisâtre resté dans un cèdre de Brévannes', x: 'Il paraît sec et vide, il ne l’est pas pour la peau : l’ARS Île-de-France rappelle que les nids abandonnés gardent leurs poils irritants pendant des années. Les pondeuses ne se rabattent sur le cèdre qu’en dernier lieu, ce qui n’empêche pas d’y trouver des nids. Nous le retirons avec les précautions d’un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Limeil-Brévannes : préfet, mairie, ONF, propriétaire ou syndic, qui agit ?',
    paras: [
      'Le **décret n° 2022-686 du 25 avril 2022** a ajouté les deux processionnaires, pin et chêne, aux espèces que l’article D. 1338-1 du code de la santé publique juge dangereuses pour la santé quand elles prolifèrent. Dans un département touché, c’est au **préfet** de décider par arrêté des mesures à prendre (article R. 1338-4), et le **maire** veille à leur application sur le territoire communal (article R. 1338-8), avec la possibilité de nommer des référents. L’ARS le souligne : ces chenilles sont indigènes, on limite le risque sanitaire sans viser leur disparition.',
      'Sur la commune, tout dépend du propriétaire de l’arbre. La forêt de la Grange appartient à l’État et l’Office national des forêts la gère : un nid au bord d’une allée se signale, personne ne va le décrocher soi-même. Arbres de voirie, d’écoles publiques et de parcs municipaux : la commune. Parc de l’hôpital Émile-Roux : l’établissement. Arbre privé : l’ARS renvoie vers une entreprise spécialisée, et c’est le propriétaire du pavillon qui commande et paie le **traitement** de son pin ou de son chêne.',
      'En copropriété, les arbres des parties communes sont l’affaire du **syndic** ; dans le patrimoine d’un bailleur social, celle du gestionnaire. **Fresnes** a pris le 30 juin 2026 un arrêté municipal (n° 2026-206) qui impose aux propriétaires, syndics et bailleurs de surveiller leurs arbres et, si l’infestation présente un risque, de commander un traitement adapté à une entreprise spécialisée. Limeil-Brévannes a-t-elle adopté un texte du même ordre ? La mairie vous le dira.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir à Limeil-Brévannes pour faire enlever un nid de processionnaires ?', a: 'Le traitement d’un nid à portée de main part **dès 89 € TTC**. S’il faut la perche télescopique, le tarif passe à **149 € TTC**. Nacelle, arbres multiples ou résidence : **devis gratuit** sur photo ([grille des prix chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon jardin donne sur la forêt de la Grange : faut-il s’attendre à des nids tous les ans ?', a: 'Pas forcément, car les populations montent et retombent d’une année à l’autre. Inspectez vos pins en décembre, vos chênes à partir d’avril : repéré tôt, un nid s’enlève avant les processions.' },
    { q: 'Qui s’occupe des nids dans la forêt de la Grange ?', a: 'La forêt est domaniale et gérée par l’Office national des forêts : ce n’est pas aux riverains d’y décrocher des nids. Si l’un d’eux gêne au bord d’une allée, prévenez la mairie et déclarez-le sur la plateforme nationale que relaie l’ARS Île-de-France.' },
    { q: 'Je cours sur la coulée verte vers Boissy-Saint-Léger : quelles précautions ?', a: 'De janvier à juillet : manches longues, aucun étirement adossé à un tronc soyeux, large détour autour d’une file au sol. En rentrant, douche avec rinçage soigneux des cheveux (Santé.fr) et tenue lavée à plus de 60 °C (ARS Auvergne-Rhône-Alpes).' },
    { q: 'Peut-on pique-niquer sur les pelouses du parc Léon-Bernard au printemps ?', a: 'Oui, en choisissant sa place : ni sous un chêne couvert de plaques soyeuses, ni sous un pin garni de nids. Dans ce parc de la commune, un nid aperçu se déclare en mairie avec une photo.' },
    { q: 'Mon enfant joue au square du Belvédère : que faire si j’y vois des chenilles ?', a: 'Éloignez les enfants sans écraser les chenilles, puis appelez la mairie, responsable des squares. Une chenille poilue ne se ramasse jamais, même inerte.' },
    { q: 'Les arbres du parc de l’hôpital Émile-Roux peuvent-ils envoyer des chenilles dans mon jardin ?', a: 'Les papillons franchissent les clôtures : selon le ministère de l’Agriculture, une femelle du pin parcourt parfois quelques kilomètres avant de choisir son arbre. Un nid visible dans le parc se signale à l’hôpital ; le traitement de vos arbres, lui, vous revient.' },
    { q: 'J’habite une résidence récente des Temps Durables : qui commande l’échenillage ?', a: 'Pour les arbres communs, le syndic ; pour un logement social, le bailleur. Écrivez-lui avec une photo datée : à l’issue de notre passage, il reçoit l’attestation d’intervention.' },
    { q: 'Je prends le Câble 1 à la station La Végétale Fontaine Saint-Martin : faut-il se méfier des arbres alentour ?', a: 'En saison, jetez un œil aux troncs et aux cimes, et n’attendez pas sous un chêne soyeux ou un pin à nids. Un arbre public se signale en mairie.' },
    { q: 'L’IGN ne recense aucune forêt de pins à Limeil-Brévannes : pourquoi ai-je des nids ?', a: 'Parce que la BD Forêt cartographie des forêts, pas les arbres isolés : votre pin de fond de jardin n’y figure pas, et c’est justement le genre de sujet que visent les papillons. D’après Wikipédia, l’espèce gagne le nord depuis les années soixante, jusqu’en Île-de-France.' },
    { q: 'Le plateau de Limeil et le bas de Brévannes sont-ils touchés de la même façon ?', a: 'Aucune donnée publique ne compare les quartiers. Seul l’arbre compte : un pin ensoleillé sur le plateau ou un chêne de jardin à Brévannes peuvent l’un comme l’autre porter des nids, quel que soit le relief.' },
    { q: 'Mon potager du plateau pousse à côté d’un pin chargé de nids : mes légumes sont-ils consommables ?', a: 'L’ARS Île-de-France conseille, près d’un arbre infesté, de laver soigneusement la récolte et de ne pas y faire sécher le linge. Cueillez avec des gants au printemps et faites enlever les nids, source des poils.' },
    { q: 'Les chenilles du chêne descendent-elles dans les jardins comme celles du pin ?', a: 'Non : elles restent sur l’arbre et ne s’enfouissent pas (ARS Auvergne-Rhône-Alpes), la chrysalide se formant dans le nid en juin (Wikipédia).' },
    { q: 'Après un contact, combien de temps durent les démangeaisons ?', a: 'L’ARS Auvergne-Rhône-Alpes parle d’une éruption qui survient entre une et douze heures après et peut persister de 10 à 18 jours. Ôtez les poils au ruban adhésif, douchez-vous, lavez vos habits. Gêne respiratoire ou réaction allergique grave : 15 ou 112 ; sinon, un médecin ou le 01 40 05 48 48, numéro du centre antipoison.' },
    { q: 'Faut-il enlever les nids vides restés dans les arbres ?', a: 'Oui : l’ARS Île-de-France signale que nids désertés, cocons et terre d’enfouissement restent irritants pendant plusieurs années. Un vieux nid se retire avec le même équipement qu’un nid habité.' },
    { q: 'À quel moment poser un écopiège sur un pin de jardin ?', a: 'En fin d’hiver, avant que les chenilles ne descendent, et seulement sur un pin dont un nid échappe à la perche. Le collier les conduit dans un sac de terre ; il s’ajoute au retrait des nids, il ne le remplace pas.' },
    { q: 'Proposez-vous un traitement par pulvérisation ?', a: 'Non. Il existe un produit phytosanitaire à base de Bacillus thuringiensis, épandu sur les jeunes chenilles avant les processions ; il ne figure pas parmi nos prestations. Nos méthodes sont mécaniques.' },
    { q: 'Mésanges et chauves-souris peuvent-elles nous aider ?', a: 'Un peu : d’après la Ville de Paris, une mésange avale jusqu’à 500 chenilles en une journée, et les chauves-souris chassent les papillons (Wikipédia). Mais aucune méthode, rappelle le ministère de l’Agriculture, n’empêche une nouvelle pullulation : l’échenillage reste indispensable.' },
    { q: 'Intervenez-vous dans les communes autour de Limeil-Brévannes ?', a: 'Oui. [Villecresnes](/chenilles-processionnaires/villecresnes), commune limitrophe, a sa page ; Créteil, limitrophe elle aussi, est desservie depuis la même base. La coulée verte mène à [Boissy-Saint-Léger](/chenilles-processionnaires/boissy-saint-leger), et nous travaillons également à [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie) et à [Marolles-en-Brie](/chenilles-processionnaires/marolles-en-brie), communes proches.' },
    { q: 'Pouvez-vous venir en urgence à Limeil-Brévannes un soir ou un dimanche ?', a: 'Oui, tous les jours de la semaine, en soirée comme le dimanche. Une file qui longe le portail d’une école, un nid suspendu au-dessus d’un toboggan, des chenilles sur la terrasse d’une crèche : l’**urgence** ne fait pas de doute. Envoyez la photo sur WhatsApp ou téléphonez au 07 68 07 72 19 ; notre exterminateur annonce son tarif avant de partir.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_LB,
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
      titre: 'Chenilles processionnaires à Limeil-Brévannes (94450) : sept repères pour la saison',
      points: [
        '**Deux périodes à risque** selon l’ARS Île-de-France : janvier à mai sous les pins, avril à juillet sous les chênes.',
        '**110 hectares de forêt de la Grange** et une coulée verte : des lisières au contact des jardins.',
        '**Pas de pinède** dans l’inventaire de l’IGN : les nids du pin se cherchent sur des arbres isolés.',
        '**Prix** : nid accessible dès 89 € TTC, nid perché 149 € TTC, devis pour une nacelle ou une résidence ([tous nos tarifs](/tarifs/chenilles-processionnaires)).',
        '**Des méthodes mécaniques** : décrochage des nids, colliers, phéromones, nichoirs.',
        '**Arbres publics** : mairie ou Office national des forêts ; **arbres privés** : propriétaire, copropriété ou bailleur.',
        '**Un an de garantie** sur le traitement, attestation fournie sur demande, base de Saint-Maurice à 8,8 km.',
      ],
    },
    barometre: 'Les chiffres et les consignes de cette page proviennent tous de sources publiques, citées plus bas : agences régionales de santé d’Île-de-France et d’Auvergne-Rhône-Alpes, Santé.fr, ministère de l’Agriculture, Ville de Paris, IGN, Wikipédia. Une année de colonie, de la ponte jusqu’à la procession, se lit dans [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Un seul chantier chenilles sert de référence : à Versailles, filmé, avec des nids enlevés à la perche télescopique dans un pin puis dans des cèdres, sans nacelle. Pour un nid collé au tronc d’un chêne, voyez comment [décrocher à la main un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Échenillage, écopièges, phéromones : comment nous traitons les chenilles processionnaires à Limeil-Brévannes',
      intro: 'Chêne de lisière, pin de pavillon sur le plateau, cèdre d’un jardin de Brévannes : l’outil et la saison suivent l’arbre et la hauteur du nid.',
      items: [
        { t: 'Le retrait et l’élimination des nids', x: 'Qu’on les atteigne du bras ou de la perche télescopique, les nids finissent détruits sans que leurs poils s’envolent. Pour le pin, Wikipédia recommande d’intervenir après une nuit fraîche ; pour le chêne, la Ville de Paris agit à la fin du printemps ou aux premiers jours de l’été.' },
        { t: 'L’écopiège', x: 'Fixée autour du tronc, une collerette mène les chenilles descendantes jusqu’à un sac garni de terre. Nous la posons à la fin de l’hiver, là où un nid de pin reste hors de portée.' },
        { t: 'Les pièges à phéromones', x: 'Suspendus à proximité des arbres pendant l’été, ils retiennent les papillons mâles ; avec moins d’accouplements, l’hiver suivant compte moins de nids.' },
        { t: 'Nichoirs et gîtes', x: 'Les mésanges s’attaquent aux chenilles âgées, les chauves-souris aux papillons : un renfort pour l’échenillage, pas un remplaçant.' },
        { t: 'Ce que nous écartons', x: 'Le Bacillus thuringiensis, produit phytosanitaire pulvérisé : il existe, nous ne l’utilisons pas. Et nous ne secouons jamais un nid au-dessus d’un jardin.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos arbres de Limeil-Brévannes à notre société de lutte contre les chenilles processionnaires : six raisons',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Le prix tombe avant le déplacement : 89 € TTC minimum pour un nid à hauteur d’homme, 149 € TTC à la perche, devis gratuit sinon.' },
        { t: 'Un diagnostic avant l’outil', x: 'Pin, cèdre ou chêne : l’espèce décide de la saison et du geste.' },
        { t: 'Pas de poils semés au jardin', x: 'Les nids sont détruits de façon sécurisée, jamais agités au-dessus des massifs.' },
        { t: 'Des techniciens protégés', x: 'Combinaison, gants, masque, lunettes : la tenue complète à chaque visite.' },
        { t: 'Une saison d’avance', x: 'Calendrier, colliers, phéromones, nichoirs : la prévention prépare l’hiver suivant.' },
        { t: 'Une base proche', x: 'Saint-Maurice est à 8,8 km : nous rejoignons Limeil-Brévannes rapidement, sept jours sur sept.' },
      ],
    },
    attente: {
      titre: 'Des chenilles repérées à Limeil-Brévannes : que faire en attendant notre passage',
      faire: [
        'Prendre l’arbre et le nid en photo **de loin**, sans s’approcher du tronc.',
        'Tenir **enfants, chiens et chats** à l’écart de l’arbre.',
        'Décrocher le **linge** étendu à proximité.',
        'Rincer avec soin les **légumes et fruits** du jardin.',
        'Laver à plus de 60 °C les **habits** que l’on portait dessous.',
      ],
      eviter: [
        '**Écraser, balayer ou aspirer** une file de chenilles.',
        'Viser le nid avec un **tuyau d’arrosage** ou un bâton.',
        'Toucher, **même morts**, chenilles, nids ou cocons.',
        'Se passer la main sur les **yeux** au retour du jardin.',
        'Laisser le chien **renifler** le pied du tronc.',
      ],
      note: 'Pour prévenir le retour des nids mois après mois : [chenilles processionnaires, traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Trois éléments font le prix d’un traitement à Limeil-Brévannes : l’espèce, le nombre de nids et la hauteur où ils pendent. Le prix est annoncé sur photo.',
    garantie: {
      titre: 'Des nids reviennent à Limeil-Brévannes ? Ce que prévoit notre garantie chenilles',
      paras: [
        'Un nid qui réapparaît dans un arbre déjà passé au traitement n’est pas toujours un échec : la femelle du pin couvre parfois quelques kilomètres avant de pondre, et 110 hectares de forêt s’étendent sur la commune. Nous cherchons d’abord l’origine de la colonie.',
        'Durant **un an**, si des nids réapparaissent dans les arbres traités, nous revenons sur place pour constater et intervenir, selon les conditions du devis.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs, établissements : planifier le traitement des chenilles processionnaires à Limeil-Brévannes',
      intro: 'Pour ceux qui gèrent des arbres à plusieurs, à Saint-Martin, aux Temps Durables ou ailleurs, un calendrier annuel.',
      items: [
        { t: 'Copropriétés', x: 'Liste des arbres atteints, prix pour chacun, retrait des nids dans les espaces communs, attestation remise au syndic.' },
        { t: 'Bailleurs sociaux', x: 'Interventions programmées sur les espaces verts des résidences, attestation adressée au gestionnaire.' },
        { t: 'Établissements de santé et d’accueil', x: 'Passage avant la période à risque, cheminements et jardins en priorité, horaires calés sur l’activité.' },
        { t: 'Entreprises et terrains d’activité', x: 'Parkings arborés et abords de bâtiments : calendrier annuel, colliers et phéromones.' },
      ],
    },
    prevention: {
      titre: 'Que les chenilles processionnaires ne reviennent pas à Limeil-Brévannes : la prévention au fil de l’année',
      items: [
        { t: 'Décembre, l’inventaire', x: 'Nids du pin en place, feuillus dénudés : le comptage devient facile.' },
        { t: 'Février, le collier', x: 'Il arrête les colonies hors d’atteinte avant qu’elles ne descendent.' },
        { t: 'Août, les phéromones', x: 'Chaque mâle piégé réduit les pontes de l’année suivante.' },
        { t: 'L’automne, les nichoirs', x: 'Posés avant le printemps, ils retiennent les mésanges, qui chassent les chenilles âgées.' },
        { t: 'À la plantation, l’essence', x: 'Près d’une terrasse ou d’une aire de jeux, un arbre que les processionnaires ignorent.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Limeil-Brévannes (94450) : intervention rapide, 7j/7',
      paras: [
        'Chenilles en file devant une école, nid suspendu au-dessus d’un bac à sable, chien qui a mordillé une procession : chaque fois, c’est une **urgence**. Pour une personne gênée pour respirer, le 15 ou le 112 d’abord.',
        'Côté arbre, une photo par WhatsApp ou un coup de fil au **07 68 07 72 19** permet à notre **société de lutte contre les chenilles processionnaires** d’établir le prix sans se déplacer. Vient ensuite le départ de notre **exterminateur de chenilles processionnaires**, de Saint-Maurice vers Limeil-Brévannes, perche et colliers chargés.',
      ],
    },
    mairieNote: 'À Limeil-Brévannes, c’est à la **mairie**, garante de la réglementation sur la commune, que l’on signale un nid dans un arbre de voirie, d’école publique ou de parc municipal. Pour la forêt de la Grange, domaniale, une déclaration sur la plateforme nationale relayée par l’ARS Île-de-France complète l’alerte.',
  },
}
export default fiche
