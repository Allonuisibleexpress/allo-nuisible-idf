// Chenilles processionnaires à Versailles : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78646 : 84 095 habitants, 26,15 km², 3 216 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/versailles.txt (extrait Wikipédia : préfecture des Yvelines ; communes limitrophes
// Vaucresson, Marnes-la-Coquette, Ville-d’Avray, Viroflay, Vélizy-Villacoublay, Jouy-en-Josas, Buc, Guyancourt, Saint-Cyr-l’École,
// Bailly, Le Chesnay-Rocquencourt ; cuvette aux sols sableux entourée de hauteurs boisées : plateau de Satory au sud, forêt de
// Meudon et plateau de Vélizy à l’est, forêt de Fausses-Reposes au nord, plaine de Versailles à l’ouest ; butte Montbauron ; ru de
// Marivel couvert, ru de Gally émissaire du Grand Canal ; place d’Armes et trois avenues bordées de platanes ; château, domaine
// administratif distinct de 874 ha qui coupe la commune en deux ; plus de 50 % d’espaces verts ; forêt de Versailles au sud,
// morcelée, frange de Fausses-Reposes à l’est ; huit quartiers (Notre-Dame avec place du Marché-Notre-Dame, rues de la Paroisse,
// Hoche et du Maréchal-Foch, boulevards du Roi et de la Reine, rue de l’Ermitage le long du parc, Montbauron rattaché ; Saint-Louis
// avec cathédrale, potager du roi, pièce d’eau des Suisses, ancien village ; Chantiers ; Montreuil et sa rue commerçante ;
// Porchefontaine, Clagny-Glatigny et Bernard-de-Jussieu-Petits bois-Picardie résidentiels ; Satory, camp militaire et immeubles) ;
// secteur sauvegardé sur Notre-Dame et Saint-Louis ; deux tiers de la commune gérés par des organismes de l’État ; ceinture verte
// cyclable par le domaine forestier ; gares Chantiers, Rive-Gauche, Rive-Droite, Montreuil, Porchefontaine, station T13 ; siège
// de l’université Versailles-Saint-Quentin avec Montigny-le-Bretonneux), OpenStreetMap via infos.py (forêt domaniale, parc et
// jardin de Versailles), photos de infos.py (rue-haies.jpg : villas sous de grands pins), IGN BD Forêt V2 (0 ha de forêt de pins).
// Chantier réel de l’entreprise à Versailles (faits-chenilles.md, section 0) : nids retirés à la perche télescopique dans un pin
// puis dans des cèdres, sans nacelle, en vidéo. Page département chenilles des Yvelines absente. Saint-Maurice : 22,4 km.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78646', 'Versailles')
const WIKI_V = wiki('Versailles', 'relief et cuvette, domaine du château, forêts, huit quartiers, secteur sauvegardé, transports, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pins et cèdres de jardins, grands arbres de parcs, lisières des hauteurs boisées qui ferment la cuvette : à Versailles, les deux chenilles processionnaires se passent le relais de janvier à juillet. C’est dans cette ville que nous avons filmé notre chantier de référence, des nids décrochés à la perche dans un pin puis dans des cèdres, sans nacelle.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Versailles (78000) : une préfecture au fond d’une cuvette boisée',
    paras: [
      'Préfecture des Yvelines, Versailles compte **84 095 habitants** sur **26,15 km²**, soit **3 216 habitants au km²** (Insee). Wikipédia la situe dans une vaste **cuvette** aux sols sableux, cernée de hauteurs couvertes de bois : le **plateau de Satory** au sud, la forêt de Meudon et le plateau de Vélizy à l’est, la **forêt de Fausses-Reposes** au nord. À l’ouest, le **domaine du château** (874 hectares) partage le territoire en deux. Bilan : jardins, parc et forêts dépassent la moitié de la surface communale.',
      'L’IGN, dans sa BD Forêt, ne recense pourtant aucune forêt de pins à Versailles. Cela ne gêne guère la processionnaire du pin, qui se contente d’un sujet planté seul : pin de villa, cèdre de parc, résineux de résidence. Les forestiers du ministère de l’Agriculture ont noté que ses papillons s’orientent vers les arbres dont la silhouette tranche sur le ciel, d’où des nids groupés sur les **arbres isolés** et les **bordures de bois**. Quant à la **processionnaire du chêne**, elle reste fidèle aux chênes et tisse contre leur écorce.',
      'Notre **société de lutte contre les chenilles processionnaires** part de **Saint-Maurice**, à 22 km environ. Versailles a une place à part dans notre activité : c’est ici qu’a été tournée la vidéo de notre intervention type, à la **perche télescopique**, dans un pin puis dans des cèdres, sans nacelle. Pour un nid accessible, le traitement commence **dès 89 € TTC** ([notre service](/services/chenilles-processionnaires)). Frelons et guêpes installés dans les arbres ont aussi leurs pages : [frelons à Versailles](/destruction-nid-frelon/versailles), [guêpes à Versailles](/destruction-nid-guepes/versailles).',
    ],
  },
  chiffres: [
    { valeur: '874 ha', texte: 'pour le domaine du château, selon Wikipédia, soit toute la moitié ouest de la commune. Ses allées et bosquets dépendent de leur gestionnaire, ni des riverains, ni de la mairie.', source: WIKI_V },
    { valeur: '0 ha', texte: 'de pinède cartographiée par l’IGN sur la commune : à Versailles, la chenille du pin s’installe sur des arbres plantés à l’unité, dans les jardins, les parcs, les résidences et les rues.', source: IGN_BDFORET },
    { valeur: 'Deux tiers', texte: 'du territoire sont gérés par des organismes de l’État, d’après Wikipédia (domaine, forêts domaniales, terrains militaires). Sur ces terrains, un nid se signale ; il ne se décroche pas à titre privé.', source: WIKI_V },
    { valeur: '30 à 45 jours', texte: 'séparent la ponte de l’éclosion chez la processionnaire du pin (Wikipédia). Les œufs de l’été donnent des chenilles qui bâtissent leur abri d’hiver aux premiers froids de novembre.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Versailles : de Notre-Dame à Satory, cinq secteurs passés en revue',
    intro: 'Hors du domaine, Wikipédia compte huit quartiers : Notre-Dame, Saint-Louis, les Chantiers, Montreuil, Porchefontaine, Clagny-Glatigny, Bernard-de-Jussieu-Petits bois-Picardie et Satory. Leurs arbres n’ont pas le même maître : rue, cour d’immeuble, jardin de pavillon, terrain militaire. Avant le moindre traitement, on cherche donc à qui appartient l’arbre, puis s’il porte des aiguilles ou des feuilles.',
    zones: [
      {
        nom: 'Notre-Dame, Montbauron et les boulevards du Roi et de la Reine',
        texte: 'Premier quartier de la ville nouvelle, **Notre-Dame** s’organise en damier autour de la place du Marché-Notre-Dame et de ses halles ; les rues de la Paroisse, Hoche et du Maréchal-Foch y concentrent les commerces. Au nord passent le **boulevard du Roi** et le **boulevard de la Reine**, tandis que la rue de l’Ermitage longe le parc du château. Le secteur de **Montbauron**, rattaché à Notre-Dame, grimpe vers la butte du même nom, relief isolé au centre de la ville. Ici, on surveille les arbres des cours intérieures et des alignements : un nid au-dessus d’un trottoir regarde la mairie, un nid dans une cour, le syndic.',
        photo: photoVille('versailles', 'boulevard-reine.jpg', 'Large boulevard bordé de deux rangées d’arbres taillés en rideau et d’immeubles anciens, à Versailles', 'Le **boulevard de la Reine**, au nord du quartier Notre-Dame : les arbres d’alignement relèvent de la ville, ceux des cours voisines des copropriétés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Reine_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
      {
        nom: 'Saint-Louis, le potager du roi et la pièce d’eau des Suisses',
        texte: 'Pendant de Notre-Dame au sud de l’avenue de Paris, **Saint-Louis** s’ordonne autour du carré Saint-Louis et de la cathédrale, sur le site de l’ancien village antérieur au château. Le **potager du roi** et la **pièce d’eau des Suisses** en font partie. Un **secteur sauvegardé** couvre une grande part de ce quartier et de Notre-Dame, ce qui encadre les travaux d’urbanisme. Côté chenilles, les arbres à regarder sont les grands sujets des cours cachées derrière les façades et ceux qui bordent les plans d’eau, livrés au vent.',
        photo: photoVille('versailles', 'suisses.jpg', 'La pièce d’eau des Suisses à Versailles, longue étendue d’eau bordée d’arbres, avec le château en arrière-plan', 'La **pièce d’eau des Suisses**, dans le quartier Saint-Louis : sur une berge aussi dégagée, les poils d’une toile de chêne peuvent filer loin de leur arbre.', 'Thomon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pi%C3%A8ce_d%27eau_des_Suisses_Versailles.jpg'),
      },
      {
        nom: 'Le domaine du château et le Grand Canal',
        texte: 'Le château constitue un domaine administratif distinct qui, au centre du territoire, sépare la ville proprement dite, à l’est, du parc et de la campagne, à l’ouest. Le **Grand Canal**, qui s’écoule dans le ru de Gally, en trace l’axe. Allées, bosquets et alignements y appartiennent au **domaine national**, pas aux habitants : un nid aperçu pendant une balade se signale à son gestionnaire ou à la mairie. Pour le promeneur, les consignes de l’ARS valent ici aussi : pas de pique-nique sous un arbre porteur de toiles, pas de chenille ramassée par curiosité.',
        photo: photoVille('versailles', 'grand-canal.jpg', 'Le Grand Canal du parc du château de Versailles, bras d’eau rectiligne entre pelouses et alignements d’arbres', 'Le **Grand Canal** : ses alignements relèvent du domaine national, où un nid se signale sans s’enlever à titre privé.', 'Krisztina Konczos', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Parc_de_Versailles_Grand_canal_20130420_(01).jpg'),
      },
      {
        nom: 'Porchefontaine, Clagny-Glatigny, Jussieu-Petits Bois-Picardie : les quartiers résidentiels',
        texte: 'Wikipédia qualifie **Porchefontaine**, au sud-est, de quartier surtout résidentiel, comme **Clagny-Glatigny** au nord et **Bernard-de-Jussieu-Petits bois-Picardie** au nord-est, au-dessus de **Montreuil** et de sa rue commerçante. Hors des quartiers créés pour la ville royale, le tissu urbain est plus récent : villas, murets, haies, jardins. C’est là qu’un pin solitaire porte ses poches blanches au-dessus des toits. Au printemps, ses chenilles se laissent glisser jusqu’au sol pour s’enfouir à faible profondeur dans une terre chaude et souple : plate-bande, potager, allée de gravier.',
        photo: photoVille('versailles', 'rue-haies.jpg', 'Rue en courbe bordée de haies, de murets de meulière et de villas sous de grands pins, à Versailles', 'Des **villas sous de grands pins** dans une rue en courbe de Versailles : la carte forestière ignore ces arbres isolés, les papillons du pin non.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Mirabeau_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
      {
        nom: 'Satory et les bois du sud',
        texte: 'Au sud-ouest, **Satory** est surtout occupé par un camp militaire, et son habitat se compose exclusivement d’immeubles. Le plateau, couvert de limons, surplombe la ville, et la **forêt de Versailles**, assez morcelée, tient la partie sud de la commune. Une **ceinture verte**, piste cyclable qui fait le tour de la ville par son domaine forestier, longe ces bois. Pour les familles logées au milieu des arbres, la lisière commence au bas de l’immeuble : terrains militaires et domaniaux dépendent de leurs gestionnaires, espaces communs de la résidence, du bailleur.',
        photo: photoVille('versailles', 'batterie.jpg', 'L’entrée d’un ouvrage enterré de la batterie du Ravin de Bouviers, sous les arbres du plateau de Satory', 'Un ouvrage de la **batterie du Ravin de Bouviers**, sous les arbres du plateau de Satory : en sous-bois, de janvier à juillet, on garde les chemins.', 'Langladure', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Batterie_du_Ravin_de_Bouviers_1.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les chenilles processionnaires à Versailles : pin ou chêne, 4 photos',
    intro: 'Deux espèces, deux familles d’arbres, deux calendriers. À Versailles, entre résineux de jardin et feuillus de parc, l’arbre porteur oriente déjà le diagnostic. En cas de doute, notre [outil d’identification](/identifier-nuisible) aide à trancher, et une photo nous suffit.',
    items: [
      {
        nom: 'Cortège de chenilles du pin sur le sol',
        texte: 'De février à avril, la colonie descend de l’arbre en une seule ligne, chaque chenille collée à celle qui la précède : cette marche donne son nom à l’espèce. La Ville de Paris les mesure entre 2 et 4 cm ; l’ARS Île-de-France les décrit brunâtres, marquées de rouge, couvertes de poils. Le cortège cherche une terre meuble et ensoleillée où disparaître.',
        photo: { ...PH_PROCESSION, legende: 'Un **cortège de chenilles du pin** : au pied d’un pin de villa versaillaise, il se montre à la fin de l’hiver, sur une allée ou une pelouse.' },
      },
      {
        nom: 'Poche soyeuse à la pointe d’un pin',
        texte: 'Bâtie à l’arrivée du froid, la poche d’hiver se loge à l’extrémité d’une branche, tournée vers le soleil ; l’ARS évoque des nids de soie blanche au bout des rameaux. Pins noirs, sylvestres et maritimes en portent, les cèdres parfois, comme ceux de notre chantier versaillais. Vidée au printemps, elle reste urticante plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Une **poche soyeuse à la pointe d’un pin** : c’est ce genre de nid, dans un pin puis dans des cèdres, que nous avons décroché à la perche à Versailles.' },
      },
      {
        nom: 'Grappe de chenilles du chêne sur sa toile',
        texte: 'Jaunâtre, rayée d’une ligne foncée sur le dos, longue de 50 mm au plus selon l’ARS, la chenille du chêne vit en groupe de plusieurs centaines dans une plaque de soie fixée au tronc ou aux branches maîtresses. Wikipédia décrit des touffes de poils microscopiques, d’environ 200 microns. Son unique nourriture : les feuilles de chêne.',
        photo: { ...PH_CHENE_NID, legende: 'Une **grappe de chenilles du chêne sur sa toile** : dans un parc ou une résidence de Versailles, ces plaques se cherchent sur l’écorce d’avril à juillet.' },
      },
      {
        nom: 'Colonne du chêne en marche sur l’écorce',
        texte: 'À Paris, la Ville observe ces colonnes entre mai et la mi-juillet, surtout sur les troncs. Les chenilles du chêne touchent rarement le sol et ne s’y enterrent pas : elles se transforment dans la toile, en juin, et le papillon s’envole le mois suivant. Le danger tient aux poils que le vent arrache et aux toiles restées sur l’arbre.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne du chêne sur l’écorce** : en bordure des bois qui entourent Versailles, une bourrasque porte ces poils au-delà du tronc.' },
      },
    ],
  },
  local: {
    titre: 'Versailles face aux chenilles processionnaires : université, écoles, chiens et promeneurs',
    paras: [
      'L’ARS Île-de-France résume la saison en une formule : « de janvier à juillet, restons vigilants ». Les pins concentrent le risque de janvier à mai, les chênes d’avril à juillet. Le reste de l’année n’est pas vide pour autant : vol et ponte des papillons du pin de fin juin à mi-août, éclosion trente à quarante-cinq jours plus tard, poche d’hiver dès novembre. Notre traitement se cale sur ce cycle : échenillage des pins pendant l’hiver, collier avant la descente de mars, toiles du chêne au printemps et au début de l’été, pièges à phéromones pendant le vol.',
      'Une destruction des nids peut être imposée lorsqu’ils font peser sur la santé un risque manifeste ; le ministère de la Santé cite la cour d’école et le parc municipal. Versailles, siège de l’université Versailles-Saint-Quentin, compte aussi ses cours d’écoles et ses crèches : les établissements publics dépendent de la commune, les structures privées choisissent une entreprise spécialisée. Avec les enfants, la préfecture des Yvelines est claire : jamais de main sur une chenille, une toile ou un cocon, vivants ou morts.',
      'Parc, forêts, ceinture verte : la ville se parcourt à pied et à vélo, et le chien suit. Une procession flairée ou léchée peut abîmer sa langue jusqu’à la nécrose ; chats et chevaux sont aussi exposés, selon l’ARS. Bave abondante, gonflement, souffle difficile : gants pour le manipuler, puis vétérinaire ; deux centres antipoison vétérinaires, listés par l’ARS, répondent aussi chaque jour jusqu’à minuit.',
      'La processionnaire du chêne peut pulluler quatre ou cinq ans de suite, celle du pin par flambées d’un à trois ans entrecoupées de cinq à huit années tranquilles. Exemple récent dans les Yvelines : fin mai 2026, un arrêté préfectoral (n° 2026-044) a interdit au public une partie du massif de Rambouillet jusqu’au 1er juin, les chenilles du chêne y pullulant de façon exceptionnelle. Ce texte visait ce massif, pas Versailles, mais il montre ce que peut donner une forte année et justifie un traitement préventif des arbres privés.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Versailles (78000) : nos 4 étapes, de la photo à la garantie',
    etapes: [
      { t: 'Votre photo, notre diagnostic', x: 'Une image du nid et une de l’arbre complet, prises à bonne distance : espèce, nombre de poches, hauteur et accès se lisent dessus. Le tarif vous parvient avant toute visite : **dès 89 € TTC** pour un nid accessible, **149 € TTC** pour un nid haut que la perche télescopique va chercher, **sur devis** pour une nacelle ou un ensemble d’arbres.' },
      { t: 'La coupe à la perche', x: 'C’est la technique de notre vidéo versaillaise. En combinaison, gants, masque et lunettes, le technicien atteint la poche, la coupe, puis la détruit de façon sécurisée pour que ses poils ne s’envolent pas. On traite le pin de préférence l’hiver, le chêne au printemps et en été.' },
      { t: 'Le piège sur le tronc et les phéromones', x: 'Si une partie des poches d’un pin reste trop haute, un **écopiège** entoure le tronc avant la descente et dirige les chenilles vers un sac de terre. Pendant le vol estival, des **pièges à phéromones** capturent les papillons mâles.' },
      { t: 'Le suivi et la garantie d’un an', x: 'Un planning de la saison prochaine vous reste, avec nos idées de nichoirs et d’essences à planter. Le **traitement** est garanti **1 an** ; syndic ou bailleur reçoivent une attestation à leur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Versailles (78000) : cinq situations que l’on rencontre',
    cas: [
      { t: 'Un pin et des cèdres porteurs de nids', x: 'C’est la configuration de notre chantier filmé à Versailles : poches retirées à la perche, d’abord dans le pin, puis dans les cèdres, sans nacelle. Selon la hauteur, comptez **149 € TTC** pour un nid perché ; plusieurs nids ou plusieurs arbres se chiffrent sur devis.' },
      { t: 'Un cortège sur l’allée d’une villa en mars', x: 'La file cherche à s’enterrer. Gardez enfants et chiens à l’intérieur, ne touchez à rien, photographiez de loin. Le traitement porte sur l’arbre d’origine (poches restantes, collier pour l’année suivante) ; l’endroit où les chenilles se sont enfouies reste à éviter, ses poils y demeurent.' },
      { t: 'Des plaques de soie sur le chêne d’une copropriété en juin', x: 'Au-dessus d’un banc ou d’une aire de jeux, des toiles collées au tronc. Le résident prévient le syndic par écrit, photo jointe ; le syndic passe commande de l’**élimination des nids** et reçoit l’attestation du traitement. Un chêne de grande taille demande une nacelle, chiffrée sur devis.' },
      { t: 'Un nid au-dessus d’un trottoir du centre', x: 'L’arbre pousse sur la voie publique : il relève de la ville, dont les agents sont formés et équipés selon l’ARS. Signalez-le à la mairie avec l’adresse exacte. Sur un arbre public, nous n’intervenons qu’à la demande de son gestionnaire.' },
      { t: 'Le chat revenu du jardin la langue enflée', x: 'C’est une **urgence** vétérinaire : gants, pas de frottement, vétérinaire immédiatement. Une fois l’animal pris en charge, nous cherchons l’arbre d’où viennent les chenilles et retirons les poches s’il est chez vous.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Versailles : domaine, commune, armée ou propriétaire, qui intervient ?',
    paras: [
      'Le cadre est national. Depuis un texte d’avril 2022 (décret n° 2022-686), les deux processionnaires figurent à l’article D. 1338-1 du code de la santé publique, parmi les espèces qui menacent la santé humaine. Le **préfet** fixe ensuite par arrêté les mesures de prévention et de lutte dans son département (article R. 1338-4) ; le **maire** veille à leur respect dans sa commune (article R. 1338-8) et peut désigner des référents. Objectif rappelé par l’ARS : limiter le risque sanitaire, non supprimer des insectes indigènes.',
      'À Versailles, cette répartition prend un relief singulier : deux tiers du territoire sont gérés par des organismes de l’État, entre le domaine du château, les forêts domaniales et le terrain militaire de Satory, selon Wikipédia. Sur ces terrains, le gestionnaire décide. Les arbres des rues, des écoles publiques et des jardins municipaux relèvent de la ville. Pour un arbre privé, l’ARS renvoie vers un professionnel : le propriétaire commande et règle le **traitement**.',
      'En copropriété, ce sont les **syndics** qui gèrent les arbres des espaces communs ; chez un bailleur, le gestionnaire. Certaines communes vont plus loin : à **Fresnes** (Val-de-Marne), un arrêté municipal de l’été 2026 (n° 2026-206) oblige propriétaires, syndics et bailleurs à surveiller leurs arbres, puis à commander un traitement professionnel en cas d’infestation à risque. Cet exemple ne vaut que pour Fresnes ; pour Versailles, la mairie vous dira si un texte local existe.',
    ],
  },
  faq: [
    { q: 'À combien revient le retrait d’un nid de chenilles à Versailles ?', a: 'Un nid à portée de main : **dès 89 € TTC**. Un nid haut, décroché à la perche télescopique comme lors de notre chantier versaillais : **149 € TTC**. Nacelle, arbres multiples, résidence : **sur devis**, gratuit et établi sur photo ([les prix chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'L’IGN ne recense aucune forêt de pins à Versailles, alors pourquoi ai-je des chenilles ?', a: 'La BD Forêt de l’IGN décrit des formations boisées, pas les arbres plantés un à un dans les jardins : un pin de villa ou un cèdre de parc n’y figurent pas. La processionnaire, elle, s’en contente : le ministère de l’Agriculture note qu’elle se concentre sur les arbres isolés.' },
    { q: 'Votre chantier filmé a-t-il eu lieu à Versailles ?', a: 'Oui. Notre vidéo de référence montre le retrait de nids à la perche télescopique, d’abord dans un pin, puis dans des cèdres, sans nacelle. Elle illustre la méthode que nous appliquons dans toute l’Île-de-France.' },
    { q: 'Qui retire les nids dans le parc du château ou en forêt domaniale de Versailles ?', a: 'Le domaine national et la forêt domaniale ont leurs propres gestionnaires ; ni les riverains ni une entreprise privée n’y interviennent sans leur commande. Signalez le nid à la mairie avec le lieu précis ; l’ARS rappelle qu’un dispositif national de signalement existe.' },
    { q: 'J’habite un immeuble de Satory, entouré d’arbres : que faire si je vois un nid ?', a: 'Prévenez le gestionnaire de votre résidence : à Satory, l’habitat est fait d’immeubles et les terrains alentour relèvent pour l’essentiel de l’armée. Joignez une photo datée et l’emplacement de l’arbre. Si les chenilles ont touché un enfant ou un animal, secours ou vétérinaire d’abord.' },
    { q: 'Saint-Louis est en secteur sauvegardé : peut-on retirer un nid d’un arbre de cour ?', a: 'Retirer un nid n’est pas abattre : l’échenillage laisse l’arbre en place. Dans une cour de copropriété, le syndic commande l’intervention. Pour toute coupe d’arbre en secteur sauvegardé, la mairie vous indiquera les démarches.' },
    { q: 'Je fais le tour de Versailles par la ceinture verte à vélo : y a-t-il un risque ?', a: 'Cette piste traverse le domaine forestier : de janvier à mai sous les pins, d’avril à juillet sous les chênes, évitez de faire halte sous un arbre porteur de toiles. Des démangeaisons au retour : douche, cheveux bien rincés, vêtements lavés.' },
    { q: 'Mon pavillon de Porchefontaine a un vieux cèdre : peut-il héberger des chenilles ?', a: 'Oui. Le cèdre arrive en fin de liste des arbres choisis pour pondre, après les pins noirs, maritimes, sylvestres et d’Alep (ministère de l’Agriculture), mais il en fait partie. Notre chantier versaillais s’est d’ailleurs terminé dans des cèdres.' },
    { q: 'La butte Montbauron domine la ville : un pin exposé là-haut attire-t-il davantage les papillons ?', a: 'Le ministère de l’Agriculture explique que les femelles du pin se dirigent vers les silhouettes qui se découpent sur fond clair : un pin isolé sur une hauteur dégagée correspond à ce profil. Raison de plus pour l’examiner en décembre.' },
    { q: 'Locataire dans le quartier Notre-Dame, je vois un nid dans la cour : à qui écrire ?', a: 'Écrivez au syndic ou au bailleur, cliché daté à l’appui. Les arbres des cours communes relèvent de la copropriété ; nous chiffrons l’intervention et remettons une attestation après le **traitement**.' },
    { q: 'Je promène mon chien en forêt de Versailles : que changer au printemps ?', a: 'Laisse et sentiers, comme le conseille la préfecture des Yvelines. Au retour, un coup d’œil à sa langue et à ses babines : gonflement, bave, gêne pour respirer imposent des gants et le vétérinaire sans délai.' },
    { q: 'Contrairement à celles du pin, les chenilles du chêne vont-elles au sol ?', a: 'Rarement. Selon l’ARS Auvergne-Rhône-Alpes, elles ne descendent pas pour s’enterrer : la nymphose se fait dans la toile. À Paris, la Ville relève leurs processions entre mai et la mi-juillet, surtout sur les troncs. Le danger vient des poils emportés par le vent.' },
    { q: 'Combien de temps un nid vide reste-t-il dangereux ?', a: 'L’ARS Île-de-France parle de plusieurs années : les poils gardent leur effet dans les toiles vides, les cocons et la terre où les chenilles se sont enfouies. L’ARS Auvergne-Rhône-Alpes évoque des mois après le départ des chenilles. Une poche desséchée se retire donc avec protection.' },
    { q: 'Combien de poils porte une chenille processionnaire ?', a: 'Des centaines de milliers, d’après l’ARS Auvergne-Rhône-Alpes. Invisibles à l’œil nu, ils apparaissent au troisième stade, un mois et demi après l’éclosion chez l’espèce du pin, et agissent même sans contact, portés par le vent (Santé.fr).' },
    { q: 'L’échenillage se fait-il par n’importe quel temps ?', a: 'Pour le pin, Wikipédia conseille d’intervenir après une nuit fraîche, et l’hiver reste la saison de référence. Pour le chêne, la Ville de Paris détruit les toiles en fin de printemps ou au début de l’été dans les lieux ouverts au public.' },
    { q: 'Les pièges à phéromones suffisent-ils ?', a: 'Non. En retenant les mâles pendant le vol, ils limitent les accouplements et donc les poches de l’hiver. L’ARS Auvergne-Rhône-Alpes conseille de les installer autour des arbres en août. Ils complètent le traitement des nids, sans s’y substituer.' },
    { q: 'Abattre un pin infesté, est-ce une bonne solution ?', a: 'Presque jamais utile : selon le ministère de l’Agriculture, un pin même entièrement dépouillé de ses aiguilles survit, et les papillons peuvent venir de plusieurs kilomètres. Un traitement chaque hiver (poches retirées, tronc équipé) suffit. Pour une nouvelle plantation près d’une aire de jeux, choisissez une autre essence.' },
    { q: 'Quels numéros garder sous la main à Versailles entre janvier et juillet ?', a: 'Le **15** ou le **112** si la respiration se bloque ou si une réaction allergique grave survient, le **114** pour les personnes sourdes, le centre antipoison au **01 40 05 48 48** pour une éruption ou un œil irrité. Pour un animal, votre vétérinaire. Et pour l’arbre, notre ligne : 07 68 07 72 19.' },
    { q: 'Intervenez-vous autour de Versailles ?', a: 'Oui. Les communes limitrophes (Le Chesnay-Rocquencourt, Viroflay, Saint-Cyr-l’École, Buc, Guyancourt, Jouy-en-Josas, Vélizy-Villacoublay, Bailly et, côté Hauts-de-Seine, Vaucresson, Marnes-la-Coquette, Ville-d’Avray) font partie de notre secteur, même sans page chenilles dédiée. Plus loin, voyez nos pages de [Montigny-le-Bretonneux](/chenilles-processionnaires/montigny-le-bretonneux), qui partage avec Versailles le siège de l’université, de [Meudon](/chenilles-processionnaires/meudon), dont la forêt ferme la cuvette à l’est, et de [Saint-Germain-en-Laye](/chenilles-processionnaires/saint-germain-en-laye).' },
    { q: 'Un dimanche soir, pouvez-vous venir en urgence à Versailles ?', a: 'Oui, 7j/7, soirées et week-ends compris. Un cortège devant l’entrée d’une crèche ou une poche au-dessus d’un bac à sable sont des **urgences**. Photo sur WhatsApp ou appel au 07 68 07 72 19 : vous avez le prix avant que l’**exterminateur** ne prenne la route.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_V,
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
      titre: 'Chenilles processionnaires à Versailles (78000) : le résumé en 7 points',
      points: [
        '**Pins de janvier à mai, chênes d’avril à juillet** : la période à risque définie par l’ARS Île-de-France.',
        '**Zéro pinède** recensée par l’IGN, mais des pins et des cèdres isolés dans les jardins et les parcs.',
        '**Nid accessible dès 89 € TTC**, nid haut à la perche **149 € TTC**, devis au-delà ([tarifs](/tarifs/chenilles-processionnaires)).',
        '**Notre chantier de référence** a été filmé à Versailles : perche télescopique, pin puis cèdres, sans nacelle.',
        '**Un traitement mécanique** : poches coupées, colliers sur le fût, leurres à phéromones, nichoirs.',
        '**Domaine, forêts et terrain militaire** : leurs gestionnaires. **Jardins et cours** : propriétaires et syndics.',
        '**Garantie 1 an**, attestation remise, intervention rapide 7j/7.',
      ],
    },
    barometre: 'Tailles, dates, durée de vie des poils : nos chiffres viennent des agences régionales de santé d’Île-de-France et d’Auvergne-Rhône-Alpes, du ministère de l’Agriculture, de la Ville de Paris, de Santé.fr et de l’IGN, cités en bas de page. Le geste de retrait sur un chêne, pas à pas : [retrait manuel d’un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    interventionNote: 'La vidéo de notre chantier versaillais montre chaque geste : perche télescopique, poches d’un pin puis de cèdres, aucune nacelle. Le cycle complet, du papillon au cocon : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    methodes: {
      titre: 'Perche, colliers, phéromones : nos méthodes contre les chenilles processionnaires à Versailles',
      intro: 'La perche télescopique est notre outil de base, celui de la vidéo tournée à Versailles. Autour d’elle, chaque méthode répond à une espèce et à une saison.',
      items: [
        { t: 'L’élimination des nids à la perche', x: 'Sur une poche haute, la perche dispense de nacelle : coupe, décrochage, destruction sécurisée sans dispersion. Une poche basse se retire à la main ; un très grand arbre se traite à la nacelle sur devis. Le pin en hiver, le chêne en fin de printemps.' },
        { t: 'Le collier écopiège', x: 'Serré autour du fût avant la descente, il mène les chenilles vers un sac rempli de terre. C’est la parade pour les poches d’un pin que la perche n’atteint pas.' },
        { t: 'Les pièges à phéromones', x: 'Accrochés près des arbres en été, ils retiennent les papillons mâles : moins de pontes, moins de poches à l’hiver.' },
        { t: 'Les alliés à plumes et à ailes', x: 'Nichoirs à mésanges, qui mangent les chenilles âgées, et gîtes à chauves-souris, qui chassent les papillons : un appoint durable, à installer à l’automne.' },
        { t: 'Ce que nous ne proposons pas', x: 'Pas de Bacillus thuringiensis : ce produit phytosanitaire existe, nous ne l’utilisons dans aucun traitement. Pas de nid abattu au jet d’eau ni laissé au pied de l’arbre.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos arbres versaillais à notre société de lutte contre les chenilles processionnaires : 6 raisons',
      items: [
        { t: 'Une méthode filmée à Versailles', x: 'Notre vidéo de référence a été tournée ici : perche, pin, cèdres, sans nacelle.' },
        { t: 'Le prix sur photo', x: 'Dès 89 € TTC pour un nid accessible, 149 € TTC à la perche, devis gratuit sinon.' },
        { t: 'Pin ou chêne, sans erreur', x: 'L’espèce fixe la saison et le geste : nous l’identifions avant de venir.' },
        { t: 'Aucun poil laissé derrière', x: 'Les poches sont détruites de façon sécurisée, pas secouées au-dessus de la pelouse.' },
        { t: 'Un équipement complet', x: 'Combinaison, gants, masque, lunettes : chaque technicien est protégé.' },
        { t: 'Une présence 7j/7', x: 'Depuis Saint-Maurice, nous rejoignons Versailles rapidement, week-end compris.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Versailles : que faire, que ne pas faire face aux chenilles',
      faire: [
        'Photographier l’arbre et la poche **de loin**, sans s’approcher.',
        'Éloigner **enfants, chiens et chats** du pied de l’arbre.',
        'Ne plus étendre de **linge** à proximité.',
        'Laver **fruits et légumes** cueillis près de l’arbre.',
        'Laver au-delà de 60 °C les **vêtements** exposés.',
      ],
      eviter: [
        '**Balayer ou tondre** là où passe une file.',
        'Asperger la poche au **tuyau d’arrosage**.',
        'Toucher un **cocon** ou une toile, même desséchés.',
        'Porter les mains aux **yeux** après le jardinage.',
        'Laisser l’animal **lécher** une chenille.',
      ],
      note: 'Saison par saison, les gestes de prévention sont réunis dans [notre guide traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Versailles, une poche à hauteur d’homme dans un jardin de Montreuil ne coûte pas le prix d’un nid perché en haut d’un grand pin de villa : hauteur, nombre de nids et espèce font le prix du traitement, annoncé sur photo.',
    garantie: {
      titre: 'Nouveaux nids à Versailles ? Notre garantie chenilles d’un an',
      paras: [
        'Un arbre traité peut être recolonisé : une femelle du pin parcourt jusqu’à quelques kilomètres, et l’espèce se disperse jusqu’à 5 à 6 km en terrain ouvert. Avant de revenir, nous cherchons d’où vient la nouvelle colonie.',
        'Notre garantie court sur **un an** : une nouvelle poche sur un arbre traité, et nous revenons, dans le cadre prévu au devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, établissements : le traitement des chenilles processionnaires dans les résidences de Versailles',
      intro: 'Copropriétés du centre, résidences des quartiers nord, immeubles de Satory : nous organisons les interventions sur l’année avec les gestionnaires.',
      items: [
        { t: 'Syndics', x: 'Inventaire des arbres, devis par arbre, retrait des poches dans les espaces communs, attestation.' },
        { t: 'Bailleurs et gestionnaires', x: 'Passages coordonnés sur plusieurs résidences, compte rendu et attestation par site.' },
        { t: 'Écoles, crèches, établissements privés', x: 'Visite dès l’hiver, avant les beaux jours, quand cours et jardins sont vides.' },
        { t: 'Bureaux et commerces', x: 'Parkings plantés, abords de bureaux près des gares : calendrier annuel, colliers et phéromones.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les chenilles processionnaires à distance à Versailles',
      items: [
        { t: 'Le relevé de décembre', x: 'Feuillus dénudés autour, poches d’hiver bien visibles : le bon moment pour photographier vos pins et cèdres.' },
        { t: 'Le collier de février', x: 'Avant la descente, il intercepte les cortèges des poches hors de portée.' },
        { t: 'Les phéromones d’août', x: 'Au cœur du vol, elles réduisent les accouplements.' },
        { t: 'Les nichoirs d’automne', x: 'Posés avant la saison de nidification, ils fixent les mésanges au jardin.' },
        { t: 'Le choix des plantations', x: 'Près d’une terrasse ou d’une aire de jeux, évitez de planter un pin et préférez une autre essence.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Versailles (78000) : nous intervenons vite, 7j/7',
      paras: [
        'Une file de chenilles contre le portail d’une école, une toile au-dessus du banc d’une résidence, un chien qui bave après le jardin : voilà des **urgences**. Si quelqu’un a été touché, le 15, le 112 ou le vétérinaire passent avant tout.',
        'Pour l’arbre, une photo par WhatsApp ou un appel au **07 68 07 72 19**. Prix annoncé d’emblée, puis notre **exterminateur de chenilles processionnaires** prend la route de Versailles avec la perche de notre chantier filmé et son équipement complet.',
      ],
    },
    mairieNote: 'À Versailles, la **mairie** fait appliquer la réglementation : une poche sur un arbre de rue, d’école publique ou de jardin municipal se signale à ses services. Pour le domaine du château, les forêts domaniales ou Satory, prévenez-la aussi ; l’ARS Île-de-France rappelle qu’un dispositif national de signalement existe.',
  },
}
export default fiche
