// Chenilles processionnaires à Périgny : refonte des pages chenilles par ville (18/12/2026). Petite commune (2 724 habitants).
// Faits sur la ville : geo.api.gouv.fr (94056 : 2 724 habitants, 2,76 km², 987 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/perigny.txt (Wikipédia : Périgny-sur-Yerres, environ 30 km de Paris, boucle et méandre
// de l’Yerres, Rigaude, plateau de Brie, Essonne au sud et Seine-et-Marne à l’est, cadre champêtre, parc pavillonnaire en
// hausse d’un quart de 2007 à 2017, contrat de mixité sociale, trois fiefs autour de l’église Saint-Leu-et-Saint-Gilles,
// château de Périgny-le-Petit du XVIIe siècle et ses canalisations anciennes, moulin sur l’Yerres, Pont Fêtu et ponceau de la
// chaussée de Varennes, écoles ; texte du dossier : altitudes de 42 à 97 m, lavoir du Moulin rue de la Fontaine, puits de la
// ruelle des Clos, allée du Clos-de-la-Roseraie, route de Varennes-Jarcy ; Insee, dossier complet 2023 : 171 logements en 1968
// et 1 134 en 2023, 76,1 % de maisons, résidences principales à 41,0 % de 1971 à 1990 et 24,5 % de 1991 à 2005, 6,6 % d’avant
// 1919, 76,9 % de propriétaires occupants, 8,3 % de logements sociaux, 93,5 % des ménages avec une voiture), photos de infos.py,
// IGN BD Forêt V2 (0 ha ; Santeny 9,4 ha d’après faits-chenilles.md). Saint-Maurice : 16 km. Aucun parc recensé par OpenStreetMap.
// Voisine confirmée : Mandres-les-Roses (« la commune voisine », dossier de Périgny). Santeny (« à peu de distance ») et
// Villecresnes (ancienne voirie) sont présentées comme communes proches, pas limitrophes.
// Écarté : personnalités et événements liés à des personnes (dont la grange de 1938), menhir non confirmé, noms des écoles
// (noms de personnes, inutiles ici), indices archéologiques hors commune.
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94056', 'Périgny')
const WIKI_PER = wiki('Périgny (Val-de-Marne)', 'méandre de l’Yerres, Rigaude, plateau briard, habitat, trois fiefs, moulin, Pont Fêtu, écoles')
const INSEE_PER: Source = { label: 'Insee, dossier complet de la commune de Périgny (94056) : logements depuis 1968, période d’achèvement, statut d’occupation et équipement des ménages, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94056' }

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un village perché au-dessus d’un méandre de l’Yerres, des pavillons des années 1970 à 2000, des champs du plateau briard jusqu’aux limites de l’Essonne et de la Seine-et-Marne : à Périgny, le moindre pin de jardin se découpe sur le ciel, et les chênes bordent les pentes. Identification de l’espèce, nids ôtés puis détruits, troncs ceinturés : notre réponse s’en tient à la mécanique.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Périgny (94520) : un village champêtre au bord du plateau de Brie',
    paras: [
      'Périgny, que l’on nomme aussi Périgny-sur-Yerres, compte **2 724 habitants** pour **2,76 km²**, soit **987 habitants au km²** (geo.api.gouv.fr). À une trentaine de kilomètres au sud-est de Paris, elle domine une **boucle de l’Yerres**, qui la borde à l’est, s’étend modestement sur le **plateau de Brie** et est drainée par la **Rigaude** (Wikipédia). Son altitude varie de **42 à 97 m**. L’Essonne la touche au sud, la Seine-et-Marne à l’est : c’est l’une des portes du département vers la campagne briarde.',
      'Wikipédia note que la commune a gardé son cadre champêtre. Pour une processionnaire du pin, cela veut dire des arbres isolés sur fond de champs ou de ciel : selon le ministère de l’Agriculture, c’est précisément vers ces silhouettes dégagées que volent les papillons femelles, si bien que les colonies s’accumulent en lisière et sur les sujets solitaires. L’IGN ne recense pas de forêt de pins à Périgny dans sa BD Forêt : les nids se logent dans les pins des jardins, des haies et des abords de maisons. La **processionnaire du chêne** se cantonne, elle, aux chênes des pentes, des propriétés et des chemins.',
      'Partie de **Saint-Maurice**, à 16 kilomètres, notre **société de lutte contre les chenilles processionnaires** examine d’abord l’arbre, puis le nid. Un pin, un cèdre ou un chêne n’imposent ni la même saison ni le même **traitement**, proposé à partir de **89 € TTC** pour un nid que l’on enlève sans matériel ([notre page chenilles processionnaires](/services/chenilles-processionnaires)). Dans les haies et les arbres des jardins pérignaciens, nous retirons aussi les [nids de frelons à Périgny](/destruction-nid-frelon/perigny) et les [nids de guêpes](/destruction-nid-guepes/perigny).',
    ],
  },
  chiffres: [
    { valeur: '171 → 1 134', texte: 'logements à Périgny entre 1968 et 2023 (Insee). Chaque vague de pavillons a amené jardins, haies et arbres d’ornement, parmi lesquels des pins que la processionnaire peut coloniser.', source: INSEE_PER },
    { valeur: '76,1 %', texte: 'des logements sont des maisons (Insee, 2023). Le pin ou le chêne à surveiller pousse en règle générale derrière une clôture privée, sous la responsabilité de son propriétaire.', source: INSEE_PER },
    { valeur: '42 à 97 m', texte: 'd’altitude entre le méandre de l’Yerres et le plateau de Brie. Sur les hauteurs ouvertes, un arbre seul se détache nettement : le profil que recherchent les papillons du pin.', source: WIKI_PER },
    { valeur: '4 à 8 mois', texte: 'la durée de vie des chenilles du pin, en cinq stades, selon le ministère de l’Agriculture. Une colonie née l’été passe tout l’hiver dans son nid avant de descendre.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Périgny : de l’église aux champs du Haut Chemin, cinq endroits à regarder',
    intro: 'Périgny tient en peu de place : un vieux village né de trois petits fiefs, un lavoir sous les pentes, un château entouré de murs, des allées de pavillons récents, puis le plateau cultivé. Aucun grand parc public n’y est recensé ; ce sont les jardins, les haies, les cours et les bords de chemin qui portent les arbres. Voici notre parcours avant de proposer un traitement.',
    zones: [
      {
        nom: 'Le vieux village autour de l’église Saint-Leu-et-Saint-Gilles',
        texte: 'Trois petits fiefs se sont groupés autour de l’**église Saint-Leu-et-Saint-Gilles** : **Périgny-le-Grand**, **Montigny** et **Périgny-le-Petit** (Wikipédia). Le vieux village en garde des murs de pierre, des maisons anciennes et des **puits**, comme celui de la ruelle des Clos ; **6,6 %** des résidences principales datent d’avant 1919 (Insee, 2023). Derrière ces murs, des jardins clos où un grand arbre peut porter un nid invisible depuis la rue. Le clocher ne craint rien, mais un pin ou un chêne voisin de la place mérite un regard chaque hiver et chaque printemps.',
        photo: photoVille('perigny', 'clocher-saint-leu-saint-gilles.jpg', 'Le clocher en ardoise de l’église Saint-Leu-et-Saint-Gilles de Périgny avec son horloge et ses abat-sons', 'Le **clocher de Saint-Leu-et-Saint-Gilles** : autour de la place, les jardins clos du vieux village cachent parfois un pin à nids.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saints_Leu_Gilles_-_P%C3%A9rigny_(FR94)_-_2022-05-22_-_3.jpg'),
      },
      {
        nom: 'Le lavoir du Moulin et les pentes vers l’Yerres',
        texte: 'Sous le village, le terrain descend vers le **méandre de l’Yerres**, où un **moulin** est attesté à l’époque moderne (Wikipédia). Rue de la Fontaine, le **lavoir du Moulin** abrite encore son bassin entre de vieux murs. Plus loin, le ponceau de la **chaussée de Varennes** franchit un ru qui descend vers la rivière ; il semble figurer sur le cadastre de 1810. Pentes boisées, haies, arbres de berge : ici, d’avril à juillet, c’est le chêne qui se surveille, car ses poils dérivent avec l’air sur des dizaines, voire des centaines de mètres (Wikipédia).',
        photo: photoVille('perigny', 'lavoir-du-moulin.jpg', 'Le lavoir du Moulin à Périgny, bassin abrité sous un toit', 'Le **lavoir du Moulin**, sur la pente de l’Yerres : au printemps, on lève les yeux vers les chênes alentour avant de s’attarder.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Moulin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Périgny-le-Petit et son château',
        texte: 'Seul des trois fiefs à apparaître, semble-t-il, dans des documents médiévaux, **Périgny-le-Petit** a conservé un **château du XVIIe siècle** ; des canalisations anciennes sont mentionnées dans son domaine (Wikipédia). Façade couverte de vigne vierge, murs de clôture, grands arbres : c’est une propriété privée, et les arbres qui y poussent relèvent de leurs propriétaires. Pour les maisons voisines, rappelons qu’une femelle du pin peut voler quelques kilomètres pour trouver un arbre (ministère de l’Agriculture) : un grand domaine arboré ne garde pas ses chenilles pour lui.',
        photo: photoVille('perigny', 'derat-chateau-perigny-le-petit.jpg', 'Façade du château de Périgny-le-Petit couverte de vigne vierge, à Périgny', 'Le **château de Périgny-le-Petit** sous sa vigne vierge : un domaine privé, dont les propriétaires gèrent les arbres et leurs éventuels nids.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_du_ch%C3%A2teau_de_P%C3%A9rigny-le-Petit.JPG'),
      },
      {
        nom: 'Les allées de pavillons : le Clos-de-la-Roseraie et ses voisines',
        texte: 'Le parc de logements, principalement **pavillonnaire**, a augmenté d’un quart entre 2007 et 2017 (Wikipédia) ; d’après l’Insee, **41,0 %** des résidences principales datent de 1971 à 1990 et **24,5 %** de 1991 à 2005. Des voies comme l’**allée du Clos-de-la-Roseraie** alignent maisons, clôtures, haies fleuries et pelouses. Un pin planté à la construction, il y a trente ou quarante ans, peut aujourd’hui dépasser le faîtage : ses nids d’hiver exigent alors la perche télescopique. À la fin de l’hiver, ses chenilles visent la terre meuble des plates-bandes.',
        photo: photoVille('perigny', 'derat-allee-du-clos-de-la-roseraie.jpg', 'Allée du Clos-de-la-Roseraie entre maisons récentes et haies fleuries à Périgny', 'L’**allée du Clos-de-la-Roseraie** : derrière les haies fleuries, un pin de jardin devenu grand se contrôle en décembre.', 'Chabe01 (plaque floutée)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Clos_Roseraie_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le plateau : le Haut Chemin et la route de Varennes-Jarcy',
        texte: 'Sur le **plateau de Brie**, le **Haut Chemin** court entre talus herbeux et champs, et la route de Varennes-Jarcy file vers l’Essonne. Le toponyme **Pont Fêtu**, déformation probable du latin pour « vieux pont », était situé en limite de plateau (Wikipédia). Sur ces espaces cultivés, un arbre isolé se détache sur un fond clair, et c’est justement ce type de silhouette qui attire les femelles de la processionnaire du pin en été. Les maisons en bord de plaine qui possèdent un pin le surveillent quand les nids d’hiver sont formés.',
        photo: photoVille('perigny', 'le-haut-chemin.jpg', 'Le Haut Chemin à Périgny, petite route entre talus herbeux et champs du plateau', 'Talus et cultures le long du **Haut Chemin** : sur ce plateau sans obstacle, chaque arbre seul se voit de loin en plein été.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Haut_Chemin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne à Périgny ? Reconnaître les chenilles processionnaires sur quatre photos',
    intro: 'Un conifère de haie n’est pas forcément un hôte : la processionnaire du pin s’en prend aux pins avant tout, aux cèdres en dernier recours. Sa cousine du chêne ne quitte jamais les chênes. Les deux n’ont pas la même saison, ni le même traitement. Pour écarter une autre chenille, consultez notre [aide à l’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Le ruban de chenilles du pin en route vers la terre',
        texte: 'Chaque chenille, couleur brun noirâtre tachée de rougeâtre, mesure jusqu’à 40 mm à ses derniers stades (Wikipédia). Au printemps, en mars-avril, la colonie quitte l’arbre en ruban continu pour gagner un sol chaud et meuble où s’enterrer de quelques centimètres ; la chrysalide peut même y patienter une année de plus si le développement a été long (ministère de l’Agriculture). Le ruban ne se coupe pas, ne se balaie pas, ne se piétine pas.',
        photo: { ...PH_PROCESSION, legende: 'Un **ruban de chenilles du pin** : à Périgny, on peut le voir traverser une allée de pavillon ou un chemin du plateau au début du printemps.' },
      },
      {
        nom: 'La boule de soie suspendue au soleil',
        texte: 'Les œufs, pondus en paquets de **150 à 220**, éclosent 30 à 45 jours plus tard (Wikipédia). Les jeunes chenilles muent cinq fois et tissent leur nid définitif aux premiers froids, sur le côté ensoleillé, ce « radiateur solaire » décrit par le ministère de l’Agriculture. Ce nid, même vide, reste dangereux à manipuler (Wikipédia).',
        photo: { ...PH_NID_PIN, legende: 'Une **boule de soie au bout d’une branche de pin** : dans un jardin de Périgny, elle se repère de loin en hiver, sur le côté sud de l’arbre.' },
      },
      {
        nom: 'Le grouillement des chenilles du chêne sur leur toile',
        texte: 'Couleur gris argenté selon Wikipédia, jaunâtres avec une ligne foncée selon l’ARS Île-de-France, elles atteignent 25 à 35 mm au dernier stade (Wikipédia) et jusqu’à 50 mm d’après l’ARS. Elles ne consomment que des feuilles de chêne et vivent par centaines dans une toile plaquée contre le tronc ou une branche maîtresse. Pondus en juillet, les œufs n’éclosent qu’au printemps suivant.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur toile** : d’avril à juillet, un chêne des pentes de l’Yerres se regarde depuis le sol, jamais de près.' },
      },
      {
        nom: 'La file du chêne qui parcourt le tronc',
        texte: 'Ces files restent sur l’arbre : elles ne s’enfouissent pas (ARS Auvergne-Rhône-Alpes), et la nymphose a lieu dans le nid en juin, le papillon sortant le mois suivant (Wikipédia). Les pullulations peuvent se répéter quatre ou cinq années de suite. Le danger, ce sont les poils portés par l’air autour de l’arbre.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **file de chenilles du chêne sur l’écorce** : au bord d’un chemin de Périgny, ses poils se dispersent bien au-delà du tronc.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Périgny : saisons, écoliers, chemins et jardins potagers',
    paras: [
      'L’agence régionale de santé d’Île-de-France résume la période à risque en une phrase : de janvier à juillet, restons vigilants. Dans le détail, à Périgny : les pins demandent de la prudence de **janvier à mai**, les chênes d’**avril à juillet**. En amont, les papillons du pin volent de **fin juin à mi-août** (ministère de l’Agriculture), et les colonies fabriquent leur nid d’hiver dès **novembre**. Nous calons nos traitements sur ces dates : décembre à février pour décrocher les nids du pin, fin d’hiver pour ceinturer les troncs, avril à juillet pour les chênes, août pour suspendre les pièges.',
      'Périgny scolarise ses plus jeunes dans deux établissements publics, une maternelle et une élémentaire (Wikipédia). Interrogé au Sénat, le ministère de la Santé a indiqué qu’une cour d’école peut justifier une destruction obligatoire des nids si la santé des enfants est manifestement en jeu ; pour une école publique, la démarche revient à la mairie. Aux enfants, on répète que les chenilles velues, leurs nids et leurs cocons ne se ramassent jamais, morts ou vivants, et qu’après un passage sous un arbre suspect on se lave les mains avant de toucher son visage.',
      'Avec **93,5 %** des ménages équipés d’au moins une voiture (Insee, 2023), on se déplace en auto, mais les chemins du plateau et les sentes du village restent parcourus à pied, en particulier avec un chien. Signes d’alerte chez l’animal exposé : forte salivation, gonflement, difficultés à respirer, langue ou yeux atteints (préfecture des Yvelines). Gants pour le manipuler, aucun frottement, et vétérinaire au plus vite ; à défaut, les centres antipoison vétérinaires se joignent de 8 h 30 à minuit, dimanche compris, au 04 78 87 10 40 ; un second numéro existe, le 02 40 68 77 40.',
      'Potagers et vergers font partie des jardins pérignaciens. Lorsqu’un arbre voisin est colonisé, la récolte se lave avec soin et le linge sèche ailleurs : c’est la consigne de l’agence régionale de santé. Les poils persistent : présents du troisième au cinquième stade, ils restent irritants plusieurs années dans les nids, les cocons et les sites d’enfouissement. Un carré de terre où une colonie s’est enterrée ne se retourne pas à mains nues.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Périgny (94520) : le déroulé en quatre étapes',
    etapes: [
      { t: 'Un devis sur photo', x: 'Photographiez de loin l’arbre et ses nids, puis envoyez le cliché par WhatsApp ou appelez le 07 68 07 72 19. Nous identifions l’espèce, comptons les nids, évaluons la hauteur et l’accès par le jardin. Avant tout départ, vous savez ce que vous paierez : **89 € TTC** au plus bas pour un nid à portée, **149 € TTC** pour un nid perché qui réclame la perche télescopique, un **devis** pour la nacelle, les grands arbres ou plusieurs sujets.' },
      { t: 'Le retrait des nids, équipement complet', x: 'Le technicien porte combinaison, gants, masque et lunettes. Il coupe la branche porteuse ou détache le nid, qu’il détruit ensuite de manière sécurisée pour éviter toute dispersion des poils. Saison privilégiée : l’hiver pour le pin, avant que les chenilles ne descendent ; le printemps et l’été pour le chêne.' },
      { t: 'L’écopiège et les phéromones', x: 'Pour un nid de pin trop haut, un **écopiège** est posé autour du tronc : la collerette capte les chenilles à la descente et les guide vers un sac rempli de terre. L’été, des **pièges à phéromones** retiennent les papillons mâles, ce qui limite les pontes.' },
      { t: 'Le suivi et la garantie', x: 'Vous repartez avec un calendrier pour l’année suivante et des conseils sur les **nichoirs à mésanges** et les essences à planter. Notre **traitement** est garanti **1 an**, et une attestation d’intervention est remise à qui la demande, syndic ou bailleur compris.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Périgny (94520) : cinq situations de village',
    cas: [
      { t: 'Un pin au fond d’un jardin qui donne sur les champs', x: 'En décembre, plusieurs nids blancs dans la cime d’un pin planté avec la maison. Les chenilles sont au nid : c’est le moment de l’échenillage. Retrait à la perche, destruction sécurisée, puis écopiège en fin d’hiver pour un éventuel nid hors d’atteinte. Un nid en hauteur : **149 € TTC** ; plusieurs, sur devis.' },
      { t: 'Une file de chenilles sur une allée de pavillons', x: 'En mars, une procession longe une bordure vers un massif. Faites rentrer enfants et chien, ne touchez à rien, prenez une photo de loin. Le traitement vise ensuite l’arbre d’origine, chez vous ou chez un voisin, et l’endroit où la colonie s’est enterrée reste à éviter plusieurs semaines.' },
      { t: 'Des plaques soyeuses sur un chêne en bas de pente', x: 'En juin, sur un chêne d’un terrain qui descend vers l’Yerres, des nids collés au tronc. On les enlève à la belle saison, perche ou nacelle suivant la taille de l’arbre. Si l’arbre surplombe un chemin public, la mairie de Périgny doit être prévenue.' },
      { t: 'Le chien qui a léché une procession', x: 'C’est une **urgence** vétérinaire : gants, pas de frottement, vétérinaire tout de suite. Le traitement de l’arbre, s’il est dans votre jardin, viendra après.' },
      { t: 'Un vieux nid dans un cèdre du vieux village', x: 'Un nid gris et sec dans un cèdre d’une cour ancienne : la processionnaire du pin ne choisit le cèdre qu’en dernier lieu, mais un nid abandonné garde des poils urticants pendant des années. Nous le retirons avec la protection prévue pour un nid habité.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Périgny : préfet, mairie, propriétaire, qui doit faire traiter ?',
    paras: [
      'Pins et chênes ont chacun leur processionnaire, et toutes deux sont classées, par un **décret du 25 avril 2022 (n° 2022-686)**, comme espèces dont l’essor menace la santé humaine ; le régime relève des articles L. 1338-1 à L. 1338-5 du code de la santé publique. Il appartient au **préfet**, dit l’article R. 1338-4, d’arrêter pour son département les mesures de prévention et de lutte ; l’article R. 1338-8 confie au **maire** l’application de ces règles dans sa commune. L’ARS précise que, ces chenilles étant indigènes, le but reste la réduction du risque sanitaire.',
      'À Périgny, **76,9 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023). Pour un arbre de jardin, c’est donc à lui de faire appel à une entreprise spécialisée, comme le recommande l’ARS pour les arbres privés, et de payer le **traitement**. Les arbres des voies communales, de l’école publique et des espaces municipaux relèvent de la commune et de ses agents.',
      'Les logements sociaux représentent **8,3 %** des résidences principales (Insee, 2023) ; la commune a signé avec l’État un contrat de mixité sociale (Wikipédia). Dans ces résidences, les arbres des espaces communs dépendent du bailleur ; en copropriété, du syndic. Dans le Val-de-Marne, **Fresnes** impose depuis son arrêté n° 2026-206 du 30 juin 2026 une surveillance régulière et, en cas d’infestation à risque, un traitement confié à une entreprise spécialisée. Pour Périgny, la mairie vous indiquera ce qui s’applique.',
    ],
  },
  faq: [
    { q: 'Combien faut-il compter à Périgny pour faire retirer un nid de chenilles ?', a: '**Dès 89 € TTC** pour un nid accessible depuis le sol, **149 € TTC** pour un nid en hauteur que l’on décroche à la perche télescopique. Nacelle, grand arbre ou plusieurs sujets : **devis gratuit**, établi sur photo avant de venir ([nos tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Périgny et Périgny-sur-Yerres, est-ce la même commune ?', a: 'Oui, il s’agit de la même commune du Val-de-Marne, code postal 94520. Nous intervenons partout sur son territoire, du vieux village aux pavillons et aux maisons du plateau.' },
    { q: 'Mon pin date de la construction de la maison, dans les années 1980 : est-il plus exposé ?', a: 'Pas en raison de son âge, mais de sa taille et de sa position : un pin devenu grand et isolé se voit de loin, et les papillons visent ces silhouettes. Son retrait des nids demande en général la perche télescopique ; regardez-le en décembre, quand les nids sont formés.' },
    { q: 'Je longe le lavoir du Moulin et la pente de l’Yerres avec mes enfants : que surveiller ?', a: 'D’avril à juillet, les chênes : plaques soyeuses sur le tronc, chenilles en file sur l’écorce. Ne vous arrêtez pas dessous et gardez les enfants sur le chemin. Une file au sol se contourne largement.' },
    { q: 'Les champs du plateau, près du Haut Chemin, favorisent-ils les chenilles ?', a: 'Les champs eux-mêmes non, mais ils font ressortir les arbres isolés. Un pin seul au bord d’un terrain ouvert est le type d’arbre que recherchent les femelles du pin selon le ministère de l’Agriculture. S’il est chez vous, contrôlez sa ramure l’hiver.' },
    { q: 'Les grands arbres du château de Périgny-le-Petit peuvent-ils envoyer des chenilles dans mon jardin ?', a: 'Les papillons circulent : une femelle du pin peut parcourir quelques kilomètres pour trouver un arbre. Le domaine est privé ; un nid visible chez lui se signale à ses propriétaires. Vos propres arbres restent à votre charge.' },
    { q: 'Santeny a des forêts de pins : est-ce un risque pour Périgny ?', a: 'Santeny, à peu de distance, compte environ 9,4 ha de forêts de pins selon l’IGN, la première surface du Val-de-Marne dans le classement IGN. La processionnaire du pin se disperse jusqu’à 5 à 6 km en milieu ouvert (Wikipédia). Les pins de Périgny sont donc à portée.' },
    { q: 'Qui s’occupe d’un nid sur un arbre de la place de l’église ou d’un chemin communal ?', a: 'La commune : les arbres du domaine public sont traités par des agents formés et équipés (ARS Île-de-France). Signalez le nid à la mairie de Périgny, photo à l’appui ; la plateforme nationale de signalement accepte aussi votre déclaration.' },
    { q: 'L’école de mon enfant a un arbre dans sa cour : que faire si j’y vois un nid ?', a: 'Prévenez la direction et la mairie, dont dépend l’école publique. La cour d’école fait partie des lieux où la destruction des nids peut être imposée en cas d’impact sanitaire manifeste.' },
    { q: 'Un vieux puits ou un mur ancien attire-t-il les chenilles ?', a: 'Non : les processionnaires ne s’intéressent qu’aux arbres hôtes, pins, cèdres et chênes. En revanche, les chenilles du pin cherchent pour s’enterrer un sol chaud et meuble, au pied d’un mur exposé au soleil par exemple.' },
    { q: 'Je garde ma voiture sous un pin : les chenilles peuvent-elles la salir ?', a: 'Une file peut traverser une allée de garage au printemps, et les poils se déposent autour de l’arbre. Évitez de toucher la carrosserie à mains nues après le passage d’une procession, rincez-la, et faites retirer les nids de l’arbre en hiver.' },
    { q: 'Mes légumes poussent à côté d’un pin à nids : puis-je les manger ?', a: 'Oui, bien rincés : l’agence régionale de santé l’admet, en demandant aussi d’étendre le linge loin de l’arbre. Au printemps, la cueillette se fait gants aux mains.' },
    { q: 'Que faire si des poils m’ont atteint ?', a: 'Douche en rinçant bien les cheveux, vêtements lavés aussitôt (Santé.fr), au-dessus de 60 °C ; ruban adhésif pour ôter les poils de la peau (ARS Auvergne-Rhône-Alpes). Ne frottez pas vos yeux. Détresse respiratoire ou réaction allergique grave : 15 ou 112 ; autres réactions : médecin ou centre antipoison (01 40 05 48 48).' },
    { q: 'Les chenilles du chêne s’enterrent-elles comme celles du pin ?', a: 'Non : la colonie du chêne passe sa vie sur l’écorce et se métamorphose dans son nid, au mois de juin. On craint donc surtout ses nids et ses soies volantes.' },
    { q: 'Un nid tombé à terre après un coup de vent est-il encore dangereux ?', a: 'Oui. Côté Auvergne-Rhône-Alpes, l’agence sanitaire parle de mois de pouvoir urticant après le départ des chenilles ; côté Île-de-France, d’années pour un nid. Laissez-le où il est, sans pelle ni balai, et confiez-nous son enlèvement.' },
    { q: 'Un écopiège suffit-il sur un pin de jardin ?', a: 'Non, il complète le retrait des nids. Posé en fin d’hiver, il capte les chenilles qui descendent du tronc et les conduit vers un sac de terre, mais les poils restent dans les nids laissés en place.' },
    { q: 'Pourquoi n’utilisez-vous pas de pulvérisation ?', a: 'Le Bacillus thuringiensis, appliqué sur les jeunes chenilles avant les processions, est un produit phytosanitaire ; il ne fait pas partie de nos prestations. Nous travaillons de façon mécanique, sans insecticide : retrait des nids, écopièges, pièges à phéromones, nichoirs.' },
    { q: 'Faut-il couper le pin pour en finir avec les chenilles ?', a: 'En général, non : une défoliation, même totale, ne tue pas l’arbre (ministère de l’Agriculture), et des papillons venus d’ailleurs pourraient pondre sur un autre arbre. Mieux vaut retirer les nids chaque hiver et miser sur la prévention.' },
    { q: 'Intervenez-vous dans les communes voisines de Périgny ?', a: 'Oui : à [Mandres-les-Roses](/chenilles-processionnaires/mandres-les-roses), la commune voisine, et dans les communes proches, [Santeny](/chenilles-processionnaires/santeny), [Villecresnes](/chenilles-processionnaires/villecresnes) et [Marolles-en-Brie](/chenilles-processionnaires/marolles-en-brie).' },
    { q: 'Pouvez-vous venir en urgence à Périgny un soir ou un week-end ?', a: 'Oui, sans jour de fermeture, tard le soir et le samedi ou le dimanche aussi. Un nid qui pend sur le portique des enfants, une file qui se dirige vers une terrasse où mangent des enfants : l’**urgence** est fondée. Envoyez une photo sur WhatsApp ; le prix vous est donné avant que notre exterminateur ne quitte Saint-Maurice.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_PER,
    INSEE_PER,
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
      titre: 'Chenilles processionnaires à Périgny (94520) : sept points à retenir',
      points: [
        '**De janvier à juillet**, vigilance : les pins jusqu’en mai, les chênes à partir d’avril (ARS Île-de-France).',
        '**Un village champêtre** au-dessus de l’Yerres : arbres isolés sur fond de champs, chênes sur les pentes.',
        '**Pas de forêt de pins** recensée par l’IGN : les nids du pin sont dans les jardins.',
        '**Retrait d’un nid accessible dès 89 € TTC**, 149 € TTC en hauteur, devis au-delà ([prix détaillés](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : nids retirés et détruits, colliers, phéromones, nichoirs.',
        '**Arbre de jardin** : son propriétaire ; **arbre public** : la commune.',
        '**Garantie d’un an** sur le traitement, intervention rapide 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Pas un chiffre sans référence : agences sanitaires régionales, Santé.fr, forestiers du ministère de l’Agriculture, Ville de Paris, IGN, Insee et Wikipédia sont listés au bas de la page. Le cycle de l’espèce la plus répandue dans les jardins, de l’œuf au papillon : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'La vidéo de notre intervention à Versailles le montre : une perche télescopique vient à bout des nids d’un pin, puis de ceux de cèdres, sans qu’une nacelle soit nécessaire, ce qui correspond au grand pin d’un pavillon. Le calendrier de prévention, mois par mois : [chenilles processionnaires, traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    methodes: {
      titre: 'Échenillage, écopièges et pièges à phéromones : les solutions contre les chenilles processionnaires à Périgny',
      intro: 'Un pin de jardin sur le plateau, un chêne de pente vers l’Yerres, un cèdre de cour ancienne : la méthode dépend de l’arbre, de la saison et de la hauteur du nid.',
      items: [
        { t: 'L’élimination des nids', x: 'Les nids sont décrochés à la main ou à la perche télescopique, puis détruits de façon sécurisée. Pour le pin, l’échenillage se fait chaque hiver (Ville de Paris) ; pour un nid de chêne plaqué au tronc, voir [le retrait manuel d’un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'Le collier écopiège', x: 'Sanglé au tronc, il recueille la colonie qui descend et la mène dans un sac de terre. Il se pose quand l’hiver s’achève, si la perche ne peut atteindre tous les nids.' },
        { t: 'Les pièges à phéromones', x: 'Suspendus aux branches voisines pendant l’été, ils attirent les mâles : la ponte de l’année suivante s’en trouve réduite.' },
        { t: 'Nichoirs et gîtes', x: 'Les mésanges charbonnières mangent les chenilles âgées (stades L4-L5), les chauves-souris chassent les papillons (Wikipédia) : un appui utile, qui ne suffit pas seul.' },
        { t: 'Hors de nos prestations', x: 'Le Bacillus thuringiensis, produit phytosanitaire : il existe, nous ne le proposons pas.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de lutte contre les chenilles processionnaires à Périgny : six engagements',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Nid accessible dès 89 € TTC, nid en hauteur 149 € TTC, devis offert sur photo pour les autres cas.' },
        { t: 'L’espèce d’abord', x: 'Pin ou chêne : le diagnostic fixe la saison et le geste.' },
        { t: 'Des poils contenus', x: 'Chaque nid est détruit de manière sécurisée, sans dispersion dans le jardin.' },
        { t: 'Une tenue complète', x: 'Combinaison, gants, masque et lunettes pour chaque technicien.' },
        { t: 'L’année suivante préparée', x: 'Calendrier, collier, phéromones et conseils de nichoirs.' },
        { t: 'Le sud-est du 94 couvert', x: 'De Saint-Maurice, nous rejoignons Périgny 7j/7, soirs et week-ends compris.' },
      ],
    },
    attente: {
      titre: 'Nid ou procession repérés à Périgny : les bons réflexes en attendant notre technicien',
      faire: [
        'Faire une photo du nid **de loin**, l’arbre entier dans le cadre.',
        'Garder **enfants et chien** à distance de l’arbre.',
        'Ne pas étendre de **linge** à proximité.',
        'Laver avec soin les **fruits et légumes** du jardin.',
        'Mettre en machine, au-delà de 60 °C, la **tenue** portée sous l’arbre.',
      ],
      eviter: [
        '**Couper, balayer ou tondre** une procession.',
        'Asperger le nid ou le **faire tomber** au bâton.',
        'Toucher nids, cocons ou chenilles, **même morts**.',
        'Se **toucher les yeux** sans s’être lavé les mains.',
        'Laisser le chien **jouer** près du pied de l’arbre.',
      ],
      note: 'Le cycle complet et les risques des deux espèces sont détaillés dans [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Combien coûte un traitement à Périgny ? Cela tient à l’espèce, au compte des nids et à leur hauteur : un nid bas dans un jardin du vieux village et un nid à la cime d’un grand pin de pavillon ne demandent pas le même matériel. Il est annoncé sur photo.',
    garantie: {
      titre: 'Nouveaux nids à Périgny après notre passage ? Ce que couvre la garantie',
      paras: [
        'Revoir un nid ne veut pas dire que le traitement a échoué : la pondeuse a pu venir de quelques kilomètres, et Santeny, à peu de distance, possède des pinèdes. Notre première tâche est de comprendre d’où arrive la colonie.',
        'Douze mois durant, de nouveaux nids sur un arbre que nous avons traité déclenchent notre retour pour constater et agir, aux conditions écrites dans le devis (garantie d’**un an**).',
      ],
    },
    pros: {
      titre: 'Bailleurs, copropriétés, grands domaines : le traitement des chenilles processionnaires à Périgny',
      intro: 'Résidences de logements sociaux, copropriétés, propriétés arborées et terrains d’activité : un calendrier annuel pour ceux qui gèrent plusieurs arbres.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Échenillage des espaces verts des résidences, attestation remise au gestionnaire.' },
        { t: 'Copropriétés', x: 'Inventaire des arbres communs, devis arbre par arbre, attestation pour le syndic.' },
        { t: 'Grandes propriétés', x: 'Arbres de parc suivis d’année en année, perche ou nacelle selon la hauteur.' },
        { t: 'Établissements privés recevant des enfants', x: 'Intervention avant la période à risque, en dehors des heures d’accueil.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des chenilles processionnaires à Périgny : le calendrier du jardinier',
      items: [
        { t: 'Décembre', x: 'Inspecter chaque pin du terrain : les poches de soie de l’hiver sont alors complètes.' },
        { t: 'Fin de l’hiver', x: 'Poser un collier sur les pins aux nids inaccessibles, avant la descente.' },
        { t: 'Août', x: 'Installer les pièges à phéromones contre les papillons mâles.' },
        { t: 'Automne', x: 'Accrocher des nichoirs à mésanges pour le printemps suivant.' },
        { t: 'À chaque plantation', x: 'Près d’une terrasse ou d’un potager, choisir un arbre que les processionnaires n’attaquent pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Périgny (94520) : une intervention rapide, 7j/7',
      paras: [
        'Une procession qui file vers l’école, un nid au-dessus d’une balançoire, un chien qui a léché une chenille : ce sont des **urgences**. Si quelqu’un respire difficilement, composez le 15 ou le 112 ; pour l’animal, allez chez le vétérinaire.',
        'Quant à l’arbre, un appel au **07 68 07 72 19** ou un cliché par WhatsApp permet à notre **société de lutte contre les chenilles processionnaires** de fixer le prix à distance ; notre **exterminateur de chenilles processionnaires** se met ensuite en route, la perche sur le toit du véhicule.',
      ],
    },
    mairieNote: 'À Périgny, un nid sur un arbre de voie communale, de l’école publique ou d’un espace municipal se signale à la **mairie**, chargée d’appliquer la réglementation sur la commune. Une déclaration sur la plateforme de signalement nationale, citée par l’agence régionale de santé, reste possible.',
  },
}
export default fiche
