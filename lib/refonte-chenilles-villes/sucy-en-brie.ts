// Chenilles processionnaires à Sucy-en-Brie : page modèle de la refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/sucy-en-brie.txt (Wikipédia),
// IGN BD Forêt V2 (2,3 ha de forêts de pins, pin laricio et pin noir, ligne du CSV maquettes/villes-pins-ile-de-france.csv).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94071', 'Sucy-en-Brie')
const WIKI_SUCY = wiki('Sucy-en-Brie', 'relief, parcs, quartiers, logement')
const WIKI_FND = wiki('Forêt de Notre-Dame', 'forêt domaniale, 2 200 ha')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Des boules de soie blanche au bout des pins en hiver, une file de chenilles sur une allée sablée en mars, des plaques soyeuses sur le tronc d’un chêne en juin : à Sucy-en-Brie, ville adossée au bois Notre-Dame, deux processionnaires se relaient de janvier à juillet. Nous identifions l’espèce, retirons et détruisons les nids, puis posons écopièges et pièges à phéromones, sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Sucy-en-Brie (94370) : une ville adossée à la forêt',
    paras: [
      'Sucy-en-Brie compte **27 764 habitants** sur **10,39 km²**, soit **2 672 habitants au km²** (Insee). La ville est posée à la rupture du **plateau de Brie** : le **bois Notre-Dame** couvre toute la partie est du plateau, un **coteau** domine à l’ouest la vallée de la **Marne**, et la vallée du **Morbras** entaille le nord. D’après Wikipédia, **35 % du territoire** est fait d’espaces verts. Pour une chenille processionnaire, ce relief se résume en un mot : des lisières, partout où les rues touchent la forêt, les parcs et les berges.',
      'Selon le Département de la santé des forêts, les papillons de la processionnaire du pin se dirigent vers les silhouettes d’arbres qui se détachent sur un fond clair : les chenilles se concentrent donc sur les **lisières** et les **arbres isolés**. Le quartier des **Bruyères** est bâti dans le bois même, et un pin planté seul au fond d’un jardin offre exactement la silhouette que cherche une femelle. La **processionnaire du chêne**, elle, ne vit que sur les chênes et colle ses nids au tronc : elle se cherche le long des allées, des parcs et des résidences.',
      'Notre **société de lutte contre les chenilles processionnaires** part de **Saint-Maurice**, à environ neuf kilomètres. Chaque visite commence par une question : pin ou chêne ? La réponse fixe la saison, le geste et le prix du traitement, **dès 89 € TTC** pour un nid accessible ([notre service chenilles](/services/chenilles-processionnaires)). Dans les mêmes jardins, nous détruisons aussi les [nids de guêpes](/destruction-nid-guepes/sucy-en-brie) et les [nids de frelons](/destruction-nid-frelon/sucy-en-brie) accrochés aux arbres et aux haies.',
    ],
  },
  chiffres: [
    { valeur: '306 ha', texte: 'du bois Notre-Dame se trouvent dans Sucy, d’après Wikipédia : toute la partie est du plateau. Sa lisière avec les jardins des Bruyères est l’endroit que préfèrent les processionnaires.', source: WIKI_SUCY },
    { valeur: 'environ 2,3 ha', texte: 'de forêts de pins recensées sur la commune par l’IGN, surtout du pin laricio et du pin noir : la cinquième surface du Val-de-Marne. Or le pin noir est l’arbre préféré de la processionnaire pour pondre.', source: IGN_BDFORET },
    { valeur: 'Janvier à juillet', texte: 'la saison à risque en Île-de-France selon l’ARS : de janvier à mai sous les pins, d’avril à juillet sous les chênes. Avec les deux arbres, sept mois de vigilance.', source: ARS_IDF_DEPLIANT },
    { valeur: '5 à 6 km', texte: 'la distance de dispersion de la processionnaire du pin depuis son lieu de naissance, en terrain ouvert. Un pin de jardin éloigné du bois n’est donc pas hors d’atteinte.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Sucy-en-Brie : du bois Notre-Dame au Morbras, cinq secteurs à surveiller',
    intro: 'Entre la forêt et la Marne, une liaison verte enchaîne le parc de la Garennière, la coulée verte, le parc départemental du Morbras, l’espace vert de la Fosse Rouge, le lac du Grand-Val et les berges. Pour une processionnaire, ces noms importent moins que l’exposition d’un arbre : un pin au soleil, un chêne en bord de chemin. Voici ce qu’il faut regarder avant tout traitement.',
    zones: [
      {
        nom: 'Les Bruyères et les allées du bois Notre-Dame',
        texte: 'Le quartier pavillonnaire des **Bruyères** est bâti dans la **forêt de Notre-Dame**, un massif domanial d’environ **2 200 hectares** réparti sur neuf communes, classé en ZNIEFF de type 2. Ses allées accueillent marcheurs, cyclistes et cavaliers. Ici, chaque fond de jardin est une lisière : on y guette les nids blancs au bout des branches de pin exposées au soleil et les plaques du chêne collées à l’écorce. Dans la forêt, on signale ; dans son jardin, on fait intervenir.',
        photo: photoVille('sucy-en-brie', 'allee-dauphine.jpg', 'L’allée Dauphine, chemin rectiligne entre deux lisières boisées de la forêt de Notre-Dame à Sucy-en-Brie', 'L’**allée Dauphine**, entre deux lisières du bois Notre-Dame : au printemps, un regard au sol et sur les troncs avant de détacher le chien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Dauphine_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Le centre ancien : jardins clos et parcs de châteaux',
        texte: 'Autour de l’**église Saint-Martin**, déjà mentionnée dans une charte de 811, le bourg garde ses vieilles rues ; la rue des Remparts rappelle l’enceinte autorisée en 1544. Les parcs **Montaleau**, **Halévy** et **Chaumoncel** sont d’anciens parcs de châteaux ; celui du **Petit-Val** reste fermé au public. Un pin ou un cèdre isolé, en plein soleil, qui dépasse d’un mur clair : c’est le profil que vise la femelle l’été.',
        photo: photoVille('sucy-en-brie', 'rue-des-remparts.jpg', 'Un mur de moellons, une haie et des maisons à toits de tuiles rue des Remparts à Sucy-en-Brie', 'La **rue des Remparts** : derrière les murs du centre ancien, un grand arbre de jardin clos peut porter des nids que seuls les passants remarquent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Remparts_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'La vallée du Morbras : parc départemental, Fosse Rouge et Grand-Val',
        texte: 'Le **Morbras** marque la limite avec Ormesson-sur-Marne puis traverse le bas de la ville jusqu’à la Marne. Le long de sa vallée se suivent le parc de la **Garennière**, le **parc départemental du Morbras**, l’espace vert de la **Fosse Rouge**, dont les 812 appartements bordent la rive, et le **lac du Grand-Val**, entouré de pavillons. Sur ces promenades, le danger tombe d’en haut : les poils de la processionnaire du chêne voyagent avec le vent sur des dizaines, voire des centaines de mètres.',
        photo: photoVille('sucy-en-brie', 'parc-du-morbras.jpg', 'Le Morbras sous les arbres du parc départemental à Sucy-en-Brie', 'Le **Morbras** dans le parc départemental : sur les chemins des berges, les poils d’un nid de chêne peuvent retomber loin de l’arbre.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Morbras,_Sucy-en-Brie_-_Morbras_River.jpg'),
      },
      {
        nom: 'Les quartiers pavillonnaires : haies, potagers et pins de jardin',
        texte: 'À Sucy, **51,5 %** des logements sont des maisons (Wikipédia). Au Grand-Val, sur le coteau ou aux Berges, l’arbre à surveiller est le pin isolé au fond d’un jardin. Seul et au soleil, il attire les femelles l’été ; à la fin de l’hiver, ses chenilles descendent chercher un **sol chaud et meuble** où s’enfouir : massif, potager, bordure de gravier. L’allée des Vignes rappelle qu’en 1412 la vigne couvrait 45 % des terres ; aujourd’hui, c’est au pied des pins qu’il faut regarder.',
        photo: photoVille('sucy-en-brie', 'allee-des-vignes.jpg', 'Des haies taillées et un pavillon au toit gris dans l’allée des Vignes à Sucy-en-Brie', 'L’**allée des Vignes** : haies et pavillons. Au printemps, les chenilles du pin cherchent la terre meuble des massifs pour s’y enterrer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Vignes_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Les résidences arborées : Parc-de-la-Chênaie, Cité Verte, Monrois et Noyers',
        texte: 'Construits dans les années 1960 et 1970 à la place des champs, les ensembles de la **Cité Verte**, des **Monrois**, des **Noyers** ou de la Procession ont hérité de grands espaces plantés. En résidence, l’arbre appartient à la copropriété ou au bailleur : c’est au **syndic** ou au gestionnaire de commander le traitement. Le nom du **Parc-de-la-Chênaie** évoque des chênes ; seul un examen des troncs dira si la processionnaire s’y est installée. Aires de jeux et bancs passent en premier.',
        photo: photoVille('sucy-en-brie', 'residence-du-parc-de-la-chenaie.jpg', 'Une allée entre des immeubles de brique et des arbres à la résidence du Parc-de-la-Chênaie à Sucy-en-Brie', 'La **résidence du Parc-de-la-Chênaie** : les arbres des parties communes relèvent du syndic, qui décide du retrait des nids.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Parc_Ch%C3%AAnaie_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne ? 4 photos pour reconnaître les chenilles processionnaires à Sucy-en-Brie',
    intro: 'Les deux processionnaires urticantes d’Île-de-France n’ont ni les mêmes arbres, ni les mêmes saisons, ni le même traitement. Regardez d’abord l’arbre : aiguilles ou feuilles ? Puis comparez avec notre [outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'La procession de la chenille du pin',
        texte: '**Jusqu’à 40 mm**, brunâtre avec des taches rougeâtres, le corps très velu (ARS Île-de-France). Au terme de son cinquième stade, la colonie quitte le nid en file indienne pour s’enterrer ; ces chenilles se montrent au sol entre février et avril. Ne balayez pas, ne tondez pas, ne poussez pas la file : chaque geste libère des poils.',
        photo: { ...PH_PROCESSION, legende: 'Une **procession de chenilles du pin** : à Sucy, on peut la croiser en fin d’hiver sur une allée de jardin ou au bord d’un sentier du bois.' },
      },
      {
        nom: 'Le nid d’hiver au bout d’une branche de pin',
        texte: 'Dès les premiers froids de **novembre**, la colonie tisse une boule de soie blanche au bout d’une branche bien exposée, que le Département de la santé des forêts compare à un « véritable radiateur solaire ». Pins noirs, sylvestres, maritimes, parfois cèdres peuvent en porter. Vide, le nid reste urticant plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver de processionnaire du pin** : dans un jardin sucycien, ces boules blanches se comptent le mieux en décembre.' },
      },
      {
        nom: 'Les chenilles du chêne sur leur nid',
        texte: '**Jusqu’à 50 mm**, jaunâtres avec une ligne foncée sur le dos (ARS). Elles se nourrissent uniquement de chêne et s’abritent dans des plaques de soie collées au tronc ou aux branches charpentières, par **centaines**. Leurs poils d’environ 200 microns forment des touffes ; la nymphose a lieu dans le nid en juin ([la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene)).',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : d’avril à juillet, un chêne de parc ou de résidence à Sucy mérite un coup d’œil sur son écorce.' },
      },
      {
        nom: 'La procession du chêne sur le tronc',
        texte: 'Les files du chêne montent et descendent le long de l’écorce, de mai à mi-juillet, et touchent rarement le sol : ces chenilles ne s’enterrent pas. Le risque vient du **vent**, qui arrache les poils aux nids et aux files, et des nids eux-mêmes, parfois à hauteur d’enfant.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne sur un tronc** : le long du Morbras ou dans le bois Notre-Dame, le vent porte ces poils bien au-delà de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Vivre avec les chenilles processionnaires à Sucy-en-Brie : saisons, écoles, chiens et chevaux',
    paras: [
      'Voici le calendrier de l’ARS Île-de-France, appliqué à Sucy. **Novembre** : les colonies du pin achèvent leur nid. **Janvier à mai** : période à risque sous les pins, processions au sol de février à avril. **Avril à juillet** : place aux chênes. **Fin juin à mi-août** : vol des papillons du pin, qui pondent par paquets de 150 à 220 œufs. Notre traitement suit ce rythme : nids du pin en hiver, écopièges avant la descente, nids du chêne au printemps et en été, phéromones l’été.',
      'Le ministère de la Santé cite la **cour d’école** et le **parc municipal** parmi les lieux où la destruction des nids peut être imposée en cas d’impact sanitaire manifeste. Sur le domaine public, les agents communaux s’en chargent ; une crèche privée qui a un arbre dans sa cour fait appel à une entreprise spécialisée. Aux enfants, une consigne : on ne touche jamais une chenille, même morte. Les aires de jeux du **Parc de Sucy** (44 hectares), en bordure du bois, appellent la même vigilance.',
      'Le bois Notre-Dame se parcourt à pied, à vélo et à cheval. Un chien qui lèche une procession risque une atteinte de la langue pouvant aller jusqu’à la nécrose ; chats et chevaux sont exposés aussi. Signes d’alerte : salivation importante, gonflement, gêne respiratoire. Gants, pas de frottement, vétérinaire ; les centres antipoison vétérinaires répondent au **04 78 87 10 40** ou au **02 40 68 77 40**, tous les jours de 8 h 30 à minuit. De janvier à juillet, gardez votre chien en laisse.',
      'Certaines années sont pires que d’autres : la processionnaire du pin connaît des pics de un à trois ans, séparés de périodes calmes de cinq à huit ans, et celle du chêne peut pulluler quatre ou cinq années de suite. Fin mai 2026, une prolifération exceptionnelle de processionnaires du chêne a conduit la préfecture des Yvelines à fermer une partie de la forêt de Rambouillet. Aucune méthode n’empêche une nouvelle pullulation : la surveillance recommence chaque hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Sucy-en-Brie (94370) : 4 étapes, du diagnostic au suivi',
    etapes: [
      { t: 'La photo et le diagnostic', x: 'Photographiez le nid de loin et envoyez l’image sur WhatsApp. Nous identifions l’espèce, comptons les nids, jugeons hauteur et accès. Prix connu avant le déplacement : **dès 89 € TTC** pour un nid accessible, **149 € TTC** pour un nid en hauteur retiré à la perche télescopique, **sur devis** pour un grand arbre à la nacelle ou une résidence.' },
      { t: 'Le retrait et la destruction des nids', x: 'Le technicien, en combinaison, gants, masque et lunettes, coupe ou décroche chaque nid et le détruit de façon sécurisée, pour que les poils ne se dispersent pas. Pour le pin, l’échenillage se fait de préférence en hiver ; pour le chêne, au printemps et en été.' },
      { t: 'Les écopièges et les pièges à phéromones', x: 'Sur un pin aux nids hors d’atteinte, un **écopiège** autour du tronc capte les chenilles qui descendent et les guide vers un sac de terre. L’été, des **pièges à phéromones** capturent les papillons mâles.' },
      { t: 'Les conseils et la garantie', x: 'Vous recevez un calendrier pour l’année suivante et nos conseils sur les **nichoirs à mésanges** et les essences à planter. Le **traitement** est garanti **1 an** ; une attestation est remise au syndic ou au bailleur qui la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Sucy-en-Brie (94370) : cinq situations typiques',
    cas: [
      { t: 'Des boules blanches dans le pin d’un jardin des Bruyères', x: 'En janvier, des nids soyeux en haut de votre pin, côté forêt : c’est le bon moment, les chenilles sont encore au nid. Retrait à la perche et destruction, puis écopiège avant la fin de l’hiver si un nid reste hors de portée. **149 € TTC** pour un nid en hauteur, devis s’il y en a plusieurs.' },
      { t: 'Une file de chenilles sur la terrasse en mars', x: 'Elle cherche une terre où s’enfouir. Rentrez enfants et animaux, ne balayez pas, n’aspirez pas, photographiez-la de loin. Notre traitement vise l’arbre d’origine : retrait des nids restants et tronc équipé pour la saison suivante. L’endroit où elle s’est enterrée reste à éviter.' },
      { t: 'Des plaques de soie sur un chêne de résidence en juin', x: 'Au-dessus d’un bac à sable, des nids collés à l’écorce. Le locataire écrit au syndic, photo à l’appui ; le syndic commande l’**élimination des nids** et reçoit notre attestation. Un très grand chêne se traite à la nacelle, sur devis.' },
      { t: 'Le chien revenu du bois avec la langue gonflée', x: 'C’est une **urgence** vétérinaire avant tout : gants, aucun frottement, vétérinaire tout de suite. Notre rôle vient ensuite, si les chenilles sont dans votre jardin. Si elles étaient dans la forêt domaniale, signalez-le à la mairie.' },
      { t: 'Un vieux nid vide dans un cèdre du centre ancien', x: 'Il paraît inerte et ne l’est pas : un nid abandonné garde des poils irritants plusieurs années. Le cèdre est un hôte de dernier recours pour la processionnaire du pin. Nous le retirons avec la même protection qu’un nid occupé, perche et sac compris.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Sucy-en-Brie : préfet, maire, propriétaire ou syndic, qui doit agir ?',
    paras: [
      'Depuis le **décret n° 2022-686 du 25 avril 2022**, les processionnaires du pin et du chêne figurent sur la liste des espèces dont la prolifération est nuisible à la santé humaine (article D. 1338-1 du code de la santé publique). Selon l’article R. 1338-4, dans un département où l’espèce est présente, le **préfet** fixe par arrêté les mesures de lutte ; le **maire** fait appliquer ces règles sur sa commune (article R. 1338-8). Le but, rappelle l’ARS, est de réduire le risque sanitaire, pas de faire disparaître ces insectes indigènes.',
      'À Sucy-en-Brie, les arbres des rues, des écoles publiques et des parcs municipaux relèvent de la commune ; le bois Notre-Dame est une forêt domaniale, propriété de l’État ; le parc du Morbras est départemental. Pour un arbre privé, l’ARS renvoie vers une entreprise spécialisée. Près de deux habitants sur trois sont propriétaires de leur logement (65,7 %, contre 45 % dans le Val-de-Marne) : c’est en général le propriétaire du pavillon qui commande et règle le **traitement** de son arbre.',
      'En copropriété, les arbres des espaces communs dépendent du **syndic** ; chez un bailleur social, du gestionnaire. À **Fresnes**, l’arrêté municipal n° 2026-206 du 30 juin 2026 impose aux propriétaires, syndics et bailleurs une surveillance régulière, puis un traitement par une entreprise spécialisée en cas d’infestation à risque. Pour savoir si Sucy a pris un texte comparable, posez la question à la mairie.',
    ],
  },
  faq: [
    { q: 'Combien coûte l’enlèvement d’un nid de chenilles processionnaires à Sucy-en-Brie ?', a: '**Dès 89 € TTC** pour un nid accessible, **149 € TTC** pour un nid en hauteur retiré à la perche télescopique. Une nacelle, plusieurs nids ou une résidence entière se chiffrent **sur devis**, gratuit et donné avant de venir ([nos prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon pavillon des Bruyères touche le bois Notre-Dame : suis-je plus exposé ?', a: 'En principe, oui : les processionnaires se concentrent sur les lisières, et votre jardin en est une. Faites le tour de vos pins en décembre, quand les nids d’hiver sont formés, puis de vos chênes à partir d’avril. Un nid repéré tôt se retire avant la descente des chenilles.' },
    { q: 'Qui retire les nids dans le bois Notre-Dame, le Parc de Sucy ou le parc du Morbras ?', a: 'Ces arbres ne vous appartiennent pas : le bois relève de l’État, le parc du Morbras du Département, les parcs municipaux de la commune. Signalez le nid à la mairie de Sucy-en-Brie ; vous pouvez aussi le déclarer sur la plateforme nationale que relaie l’ARS Île-de-France.' },
    { q: 'Je promène mon chien dans les allées du bois Notre-Dame : que changer de janvier à juillet ?', a: 'Gardez-le en laisse sur les allées, loin des files de chenilles et du pied des arbres où des nids sont tombés. Au retour, regardez sa gueule et sa langue. Au moindre signe (bave, langue gonflée, gêne pour respirer), gants et vétérinaire sans attendre.' },
    { q: 'Le quartier de la Procession, à Sucy, a-t-il un lien avec les chenilles ?', a: 'Rien ne l’indique : c’est le nom de l’un des grands ensembles de la ville, comme la Cité Verte, la Fosse Rouge ou les Noyers. Ses espaces plantés se surveillent comme ailleurs : pins en hiver, chênes au printemps.' },
    { q: 'Un chêne de notre résidence près de la Cité Verte porte des plaques de soie : qui paie ?', a: 'Les arbres des espaces communs relèvent du **syndic** ou du bailleur, qui commande et règle l’intervention. Locataire, écrivez au gestionnaire avec photo et date. Nous chiffrons tous les arbres touchés et remettons une attestation après le **traitement**.' },
    { q: 'Les promenades du Morbras et du lac du Grand-Val sont-elles concernées ?', a: 'Comme toute promenade arborée. Au printemps et en été, le danger vient des nids de chêne, dont les poils partent avec le vent. Ne vous installez pas sous un arbre qui porte des plaques de soie et prévenez le gestionnaire du parc.' },
    { q: 'Il y a un pin dans la cour de l’école de mon enfant : que peut faire la mairie ?', a: 'Dans une école publique, l’arbre relève de la commune, qui le fait traiter. Le ministère de la Santé cite la cour d’école comme un lieu où la destruction des nids peut être imposée en cas d’impact sanitaire manifeste. Prévenez la direction et la mairie, photo à l’appui.' },
    { q: 'Je monte à cheval dans le bois Notre-Dame : mon cheval risque-t-il quelque chose ?', a: 'Oui : l’ARS Île-de-France cite les chevaux parmi les animaux exposés, avec des atteintes de la langue et des muqueuses. De janvier à juillet, évitez de le laisser brouter sous un arbre porteur de nids, et appelez le vétérinaire au moindre gonflement.' },
    { q: 'J’ai un vieux cèdre dans un jardin du centre ancien : peut-il porter des chenilles ?', a: 'Oui. La processionnaire du pin préfère les pins noirs, puis maritimes, sylvestres et d’Alep, mais pond aussi sur les cèdres en dernier recours. Notre chantier filmé à Versailles s’est poursuivi dans des cèdres.' },
    { q: 'Où sont les forêts de pins que l’IGN recense à Sucy-en-Brie ?', a: 'La BD Forêt de l’IGN compte **environ 2,3 ha** de forêts de pins sur la commune, surtout du pin laricio et du pin noir ; leur tracé est consultable sur les cartes de l’IGN. Le pin isolé d’un jardin n’y figure pas, alors qu’il attire les femelles.' },
    { q: 'Une procession traverse ma terrasse : je l’aspire ou je la balaie ?', a: 'Ni l’un ni l’autre : l’ARS Auvergne-Rhône-Alpes déconseille de balayer, de tondre ou de déplacer une procession, car cela disperse les poils. Laissez la file finir sa route et photographiez-la de loin. Si vous vous êtes approché, lavez vos vêtements au-dessus de 60 °C.' },
    { q: 'Les nids vides de l’hiver dernier sont-ils encore dangereux ?', a: 'Oui. Selon l’ARS Île-de-France, les poils restent irritants plusieurs années, dans les nids vides, les cocons et la terre où les chenilles se sont enfouies. Un nid sec se retire avec la même protection.' },
    { q: 'Un écopiège suffit-il, sans retirer les nids ?', a: 'Il complète, il ne remplace pas. Le collier capte les chenilles qui descendent du tronc ; mais les nids restés dans l’arbre gardent leurs poils. Sur un pin accessible, on combine retrait des nids en hiver et écopiège avant la descente.' },
    { q: 'Pourquoi ne proposez-vous pas de pulvérisation contre les chenilles ?', a: 'Un traitement à base de Bacillus thuringiensis existe contre les jeunes chenilles : c’est un produit phytosanitaire, que nous ne proposons pas. Nos méthodes sont mécaniques (retrait des nids, écopièges, phéromones, nichoirs), sans insecticide.' },
    { q: 'Des nichoirs à mésanges dans mon jardin, est-ce vraiment utile ?', a: 'En appoint, oui. La Ville de Paris indique qu’une mésange peut manger jusqu’à **500 chenilles par jour** ; dans une expérience belge, un nichoir était posé tous les 30 mètres. Les chauves-souris chassent les papillons. Ces alliés ne dispensent pas du retrait des nids.' },
    { q: 'Quels numéros appeler en Île-de-France après un contact avec des poils ?', a: 'Le **15** ou le **112** en cas de gêne respiratoire ou de réaction allergique grave, le **114** pour les personnes sourdes et malentendantes. Pour une éruption ou une conjonctivite, médecin ou centre antipoison au **01 40 05 48 48**. Puis douche, cheveux rincés, vêtements lavés.' },
    { q: 'Faut-il abattre le pin pour se débarrasser des chenilles ?', a: 'En général, non : même défolié, un pin ne meurt pas des chenilles, et la processionnaire vient parfois de plusieurs kilomètres. À Paris, la Ville ne plante plus de pins qu’aux endroits où le public est peu exposé.' },
    { q: 'Intervenez-vous dans les communes voisines de Sucy-en-Brie ?', a: 'Oui, notamment dans les communes limitrophes : [Saint-Maur-des-Fossés](/chenilles-processionnaires/saint-maur-des-fosses), de l’autre côté de la Marne, [Ormesson-sur-Marne](/chenilles-processionnaires/ormesson-sur-marne), au-delà du Morbras, [Noiseau](/chenilles-processionnaires/noiseau), [Chennevières-sur-Marne](/chenilles-processionnaires/chennevieres-sur-marne), [Boissy-Saint-Léger](/chenilles-processionnaires/boissy-saint-leger), ainsi que [La Queue-en-Brie](/chenilles-processionnaires/la-queue-en-brie) et [Santeny](/chenilles-processionnaires/santeny), reliées à Sucy par les chemins du bois Notre-Dame.' },
    { q: 'Intervenez-vous en urgence à Sucy-en-Brie, le soir ou le week-end ?', a: 'Oui, 7j/7, soirs et week-ends compris. Une file de chenilles contre le mur d’une école ou un nid au-dessus d’une aire de jeux justifient une **urgence**. Envoyez-nous la photo sur WhatsApp ou téléphonez au 07 68 07 72 19 : le prix est annoncé avant le déplacement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SUCY,
    WIKI_FND,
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
      titre: 'Chenilles processionnaires à Sucy-en-Brie (94370) : l’essentiel en 7 points',
      points: [
        '**Deux espèces, deux saisons** : la processionnaire du pin de janvier à mai, celle du chêne d’avril à juillet (ARS Île-de-France).',
        '**Les lisières en première ligne** : les Bruyères, les jardins adossés au bois Notre-Dame et aux parcs, les arbres isolés.',
        '**Retrait des nids** : **dès 89 € TTC** pour un nid accessible, **149 € TTC** en hauteur à la perche, sur devis au-delà ([les tarifs](/tarifs/chenilles-processionnaires)).',
        '**Écopièges** avant la descente, **pièges à phéromones** l’été, nichoirs : une lutte sans insecticide.',
        '**Techniciens protégés** et nids détruits sans dispersion des poils.',
        '**Arbres publics** : commune, État ou Département. **Arbres privés** : propriétaire ou syndic.',
        '**Garantie 1 an**, attestation pour le syndic, intervention rapide 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Tailles, calendrier, durée de vie des poils : chaque chiffre de cette page vient de l’ARS Île-de-France, du ministère de l’Agriculture, de la Ville de Paris ou de l’IGN, cités en bas de page. Le cycle complet est détaillé dans notre article [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Notre chantier de référence a été filmé à Versailles : retrait de nids à la perche télescopique dans un pin, puis dans des cèdres, sans nacelle. Le cycle de l’espèce : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Échenillage, écopièges, phéromones : nos méthodes contre les chenilles processionnaires à Sucy-en-Brie',
      intro: 'Un pin des Bruyères, un chêne de résidence au-dessus d’une aire de jeux et un cèdre du centre ancien n’appellent pas le même traitement : tout dépend de l’espèce, de la saison et de la hauteur des nids.',
      items: [
        { t: 'Le retrait et l’élimination des nids', x: 'Coupés ou décrochés à la perche télescopique, les nids sont ensachés puis détruits sans laisser filer les poils. Pour le pin, l’échenillage se pratique en hiver, idéalement après une nuit fraîche ; pour le chêne, en fin de printemps ([retrait manuel d’un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'L’écopiège autour du tronc', x: 'Une collerette ceinture le pin et dirige les chenilles qui descendent vers un sac rempli de terre. Elle se pose à la fin de l’hiver, sur les arbres dont les nids restent hors de portée.' },
        { t: 'Les pièges à phéromones', x: 'Posés près des arbres en été, ils capturent les papillons mâles. Moins d’accouplements, donc moins de nids l’hiver suivant.' },
        { t: 'Les nichoirs et les alliés du jardin', x: 'Nichoirs à mésanges, gîtes à chauves-souris : les unes mangent les chenilles, les autres les papillons. Un appoint, pas un remplaçant de l’échenillage.' },
        { t: 'Ce que nous ne faisons pas', x: 'Pas de pulvérisation de Bacillus thuringiensis : ce produit phytosanitaire existe, mais ne fait pas partie de nos prestations. Et jamais un nid jeté au sol sans être ensaché.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos arbres à notre société de lutte contre les chenilles processionnaires à Sucy-en-Brie',
      items: [
        { t: 'Le prix avant de venir', x: 'Dès 89 € TTC pour un nid accessible, 149 € TTC en hauteur, devis gratuit sur photo pour les autres cas.' },
        { t: 'La bonne espèce', x: 'Pin ou chêne : la saison et le geste changent, et nous le disons avant de sortir la perche.' },
        { t: 'Des nids détruits, pas déplacés', x: 'Ensachés puis détruits de façon sécurisée, sans poils semés dans votre jardin.' },
        { t: 'Un équipement complet', x: 'Combinaison, gants, masque et lunettes : nos techniciens travaillent protégés.' },
        { t: 'Un suivi d’une année sur l’autre', x: 'Calendrier, écopièges, phéromones, nichoirs : la prévention vise l’hiver suivant.' },
        { t: 'Une équipe proche', x: 'Basés à Saint-Maurice, nous rejoignons Sucy rapidement, week-end compris.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Sucy-en-Brie : les bons réflexes face aux chenilles',
      faire: [
        'Photographier le nid **de loin**, avec l’arbre entier dans le cadre.',
        'Garder **enfants et animaux** loin de l’arbre.',
        'Rentrer le **linge** qui sèche près de l’arbre touché.',
        'Laver **fruits et légumes** du potager.',
        'Laver au-dessus de 60 °C les **vêtements** portés près de l’arbre.',
      ],
      eviter: [
        '**Balayer, tondre ou aspirer** une procession.',
        'Déloger un nid au **jet d’eau** ou au bâton.',
        'Toucher chenilles, nids ou cocons, **même morts**.',
        'Se **frotter les yeux** après être passé sous l’arbre.',
        'Laisser le chien **flairer** le pied du tronc.',
      ],
      note: 'Pour les gestes de prévention au fil des saisons, lisez [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Sucy-en-Brie, le prix du traitement dépend de l’espèce, du nombre de nids et surtout de leur hauteur : un nid à portée de main au Grand-Val ne demande pas le matériel d’un nid à la cime d’un grand pin en lisière. Il est annoncé sur photo.',
    garantie: {
      titre: 'Nids revenus à Sucy-en-Brie ? Ce que couvre notre garantie chenilles',
      paras: [
        'Un nouveau nid dans un arbre déjà traité n’est pas forcément un échec : une femelle peut parcourir quelques kilomètres pour trouver un arbre, et la commune touche un massif de 2 200 hectares. Nous regardons d’abord d’où vient la colonie.',
        'Pendant **un an**, si les arbres traités portent de nouveau des nids, nous revenons constater et intervenir, selon les conditions prévues au devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, écoles : le traitement des chenilles processionnaires dans les espaces verts de Sucy-en-Brie',
      intro: 'À Sucy, 48,1 % des logements sont des appartements. Pour leurs gestionnaires, nous planifions sur l’année.',
      items: [
        { t: 'Syndics de copropriété', x: 'Inventaire des arbres touchés, devis arbre par arbre, retrait des nids en parties communes et attestation.' },
        { t: 'Bailleurs sociaux', x: 'Interventions coordonnées sur les espaces verts des ensembles, attestation d’intervention remise au bailleur.' },
        { t: 'Écoles privées, crèches et centres de loisirs', x: 'Passage avant la période à risque, en dehors des heures d’accueil, priorité aux cours.' },
        { t: 'Entreprises et terrains privés', x: 'Parkings arborés, zones d’activités de la Plaine : calendrier annuel, écopièges et phéromones.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : limiter le retour des chenilles processionnaires à Sucy-en-Brie',
      items: [
        { t: 'Le tour des arbres en décembre', x: 'Les nids d’hiver sont formés et bien visibles : c’est le moment de les compter et de nous appeler.' },
        { t: 'L’écopiège avant la descente', x: 'Posé à la fin de l’hiver, il intercepte les files des nids restés hors d’atteinte.' },
        { t: 'Les phéromones en été', x: 'Contre les papillons mâles, pour réduire les pontes de l’année suivante.' },
        { t: 'Les nichoirs à l’automne', x: 'Posés avant la nidification, ils accueillent les mésanges, mangeuses de chenilles âgées.' },
        { t: 'Le choix des essences', x: 'Près d’une terrasse ou d’une aire de jeux, préférez un arbre que la processionnaire n’attaque pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Sucy-en-Brie (94370) : une intervention rapide, 7j/7',
      paras: [
        'Une procession qui longe le mur d’une école, un nid au-dessus du bac à sable d’une résidence, un chien qui vient de flairer une file : ce sont des **urgences**. Si une personne ou un animal a été touché, appelez d’abord le 15, le 112 ou le vétérinaire.',
        'Pour l’arbre, envoyez une photo sur WhatsApp ou composez le **07 68 07 72 19**. Notre **exterminateur de chenilles processionnaires** part de Saint-Maurice avec la perche télescopique et la tenue de protection, et notre **société de lutte contre les chenilles processionnaires** vous annonce le prix du traitement avant le départ.',
      ],
    },
    mairieNote: 'À Sucy-en-Brie, un nid sur un arbre de rue, d’école publique ou de parc municipal se signale à la **mairie**, chargée de faire appliquer la réglementation sur la commune. Pour le bois Notre-Dame ou le parc du Morbras, déclarez aussi le nid sur la plateforme nationale relayée par l’ARS.',
  },
}
export default fiche
