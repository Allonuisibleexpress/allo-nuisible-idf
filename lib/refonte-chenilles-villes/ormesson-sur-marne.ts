// Chenilles processionnaires à Ormesson-sur-Marne : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/ormesson-sur-marne.txt (Wikipédia :
// limitrophes, Morbras, relief, logement social, toponymie, crèche et halte-garderie, parc départemental du Morbras ; Wikipédia,
// Château d’Ormesson : 1598, 1760, classements 1889 et 1993, domaine de 140 ha dont 66 ha de parc classé et 54 ha de golf,
// pièce d’eau, partie du parc sur Noiseau ; Wikipédia, Morbras ; Wikipédia, Amboile ; Wikipédia, église Notre-Dame-de-l’Assomption ;
// Insee, dossier complet 2023 : 87,6 % de maisons, 63,8 % de résidences principales achevées de 1946 à 1990, 11 % avant 1946,
// appartements de 226 en 2012 à 528 en 2023), photos et parcs donnés par maquettes/outils/refonte-familles/infos.py,
// IGN BD Forêt V2 (0 ha de forêt de pins). Distance de Saint-Maurice : 7,7 km (dossier).
// Limitrophes d’après le dossier : Chennevières-sur-Marne, La Queue-en-Brie, Noiseau, Sucy-en-Brie.
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94055', 'Ormesson-sur-Marne')
const WIKI_ORM = wiki('Ormesson-sur-Marne', 'communes limitrophes, Morbras, relief, logement social, toponymie, petite enfance')
const WIKI_CHATEAU = wiki('Château d’Ormesson', 'construction, classements, domaine de 140 ha, parc classé, golf, pièce d’eau')
const WIKI_MORBRAS = wiki('Morbras', 'limite entre Sucy-en-Brie et Ormesson-sur-Marne, bras de 0,6 km')
const WIKI_AMBOILE = wiki('Amboile', 'ancien nom de la commune, moulin d’Amboile, rue d’Amboile')
const WIKI_EGLISE = wiki('Église Notre-Dame-de-l’Assomption d’Ormesson-sur-Marne', '1764, agrandissement de 1967-1968, dalles funéraires')
const INSEE_ORM: Source = { label: 'Insee, dossier complet de la commune d’Ormesson-sur-Marne (94055) : types de logements et période d’achèvement des résidences principales, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94055' }

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un parc classé de 66 hectares, un golf, le Morbras sur le flanc sud-est et des maisons pour près de neuf logements sur dix : à Ormesson-sur-Marne, les processionnaires du pin et du chêne trouvent un arbre de jardin à chaque coin de rue. Nous déterminons l’espèce, décrochons puis détruisons les nids et équipons les troncs d’écopièges, par des moyens mécaniques.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Ormesson-sur-Marne (94490) : des pavillons autour d’un domaine classé',
    paras: [
      'Ormesson-sur-Marne rassemble **10 977 habitants** sur **3,43 km²**, soit **3 197 habitants au km²** (Insee). Entourée par Chennevières-sur-Marne au nord, La Queue-en-Brie à l’est, Noiseau au sud-est et Sucy-en-Brie au sud-ouest, la commune s’étage de **39,5 à 105,4 mètres** d’altitude. Le **Morbras** longe son flanc sud-est, et le domaine du **château d’Ormesson** s’étend sur **140 hectares**, dont **66 hectares de parc classé** et **54 hectares de golf** (Wikipédia).',
      'Pour une chenille processionnaire, ce paysage se lit arbre par arbre. La BD Forêt de l’IGN ne recense pas de forêt de pins à Ormesson-sur-Marne : la processionnaire du pin s’installe donc sur des sujets isolés, au fond d’un jardin, dans un square, au bord d’un sentier. Le Département de la santé des forêts l’explique : ses papillons s’orientent vers les silhouettes d’arbres découpées sur un fond clair, d’où des colonies groupées sur les **arbres isolés** et les **lisières**. La **processionnaire du chêne**, elle, ne quitte jamais son hôte et tapisse de soie tronc et grosses branches.',
      'Notre **société de lutte contre les chenilles processionnaires** est installée à **Saint-Maurice**, à 7,7 kilomètres. Avant de déplier la perche, nous posons la question qui commande tout le reste : pin ou chêne ? De la réponse découlent la saison, le geste et le coût du **traitement**, qui démarre **dès 89 € TTC** pour un nid à portée ([le service chenilles processionnaires](/services/chenilles-processionnaires)). Dans ces mêmes haies et ces mêmes arbres de jardin, nous retirons aussi les [nids de guêpes à Ormesson-sur-Marne](/destruction-nid-guepes/ormesson-sur-marne) et les [nids de frelons](/destruction-nid-frelon/ormesson-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '66 ha', texte: 'de parc classé dans le domaine du château, qui couvre 140 hectares golf compris (Wikipédia). De grandes pelouses ourlées d’arbres, donc des lisières au soleil, celles que recherchent les papillons du pin.', source: WIKI_CHATEAU },
    { valeur: '0 ha', texte: 'de forêt de pins recensé sur la commune par la BD Forêt de l’IGN. Les nids du pin se forment donc sur des arbres isolés : jardins, squares, alignements, espaces verts des résidences.', source: IGN_BDFORET },
    { valeur: '87,6 %', texte: 'des logements ormessonnais sont des maisons (Insee, 2023). Derrière ces maisons, des parcelles où un pin ou un cèdre isolé peut accueillir une colonie.', source: INSEE_ORM },
    { valeur: 'De janvier à mai', texte: 'la période à risque sous les pins en Île-de-France, selon l’ARS ; sous les chênes, elle court d’avril à juillet. Au printemps, les deux calendriers se superposent.', source: ARS_IDF_DEPLIANT },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Ormesson-sur-Marne : du parc du château aux sentiers pavillonnaires, cinq secteurs à examiner',
    intro: 'Pas de grand ensemble à Ormesson : la commune ne comptait que 1 % de logements sociaux en 2015 (Wikipédia). Les arbres à contrôler se répartissent entre le domaine du château, les berges du Morbras, les abords de l’église et les jardins des quartiers de maisons, reliés par des sentiers. Voici comment nous les parcourons avant un traitement.',
    zones: [
      {
        nom: 'Le domaine du château : parc classé, golf et pièce d’eau',
        texte: 'Construit à partir de 1598, le **château d’Ormesson** est classé monument historique depuis 1889. Son domaine de **140 hectares** réunit **66 hectares de parc classé** et **54 hectares de golf**, et déborde sur Noiseau ; une **pièce d’eau** alimentée par le Morbras entoure le château. Pour les maisons qui le bordent, une remarque : pelouses dégagées et arbres de bordure composent le paysage que vise la femelle du pin en été.',
        photo: photoVille('ormesson-sur-marne', 'parc-du-chateau-2.jpg', 'Pelouses, arbres et fourrés en lisière dans le parc du château d’Ormesson', 'La **lisière du parc du château** : dans les jardins voisins, pins et chênes isolés se contrôlent de décembre à juillet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Ormesson_Marne_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_3.jpg'),
      },
      {
        nom: 'Le Morbras, le moulin d’Amboile et le parc départemental',
        texte: 'Le **Morbras** longe le sud-est de la commune et la sépare de Sucy-en-Brie (Wikipédia). Sur sa rive droite, l’ancien **moulin d’Amboile** est tombé en ruine en 1892. Le **parc départemental du Morbras** accompagne le ruisseau. Sous les arbres des berges, le danger se lève avec le vent : d’après Wikipédia, les poils de la processionnaire du chêne peuvent parcourir plusieurs dizaines à centaines de mètres. Un chêne couvert de plaques de soie au bord de l’eau concerne donc aussi les jardins riverains.',
        photo: photoVille('ormesson-sur-marne', 'morbras.jpg', 'Le ruisseau du Morbras entre des berges boisées à Ormesson-sur-Marne', 'Le **Morbras** entre ses berges boisées : d’avril à juillet, les poils d’un nid de chêne peuvent retomber dans les jardins riverains.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Morbras_vu_depuis_Avenue_Maurice_Schumann_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_2.jpg'),
      },
      {
        nom: 'L’église Notre-Dame-de-l’Assomption, le bâti ancien et les cours d’école',
        texte: 'Commencée en 1764 et agrandie en 1967-1968, l’**église Notre-Dame-de-l’Assomption** rappelle l’ancien bourg d’**Amboile**, devenu Ormesson en 1758, puis Ormesson-sur-Marne en 1927. Le bâti d’avant 1946 ne pèse que **11 %** des résidences principales (Insee) : là où il subsiste, cours, murs de pierre et jardins clos peuvent abriter un grand arbre. Au **groupe scolaire Jules-Ferry** comme dans toute cour d’école, un nid compte double : ses poils restent irritants plusieurs années, même une fois la colonie partie.',
        photo: photoVille('ormesson-sur-marne', 'groupe-scolaire-jules-ferry.jpg', 'Le groupe scolaire Jules-Ferry à Ormesson-sur-Marne, bâtiment d’angle blanc à toit d’ardoise', 'Le **groupe scolaire Jules-Ferry** : dans une école publique, l’arbre qui porte des nids relève de la commune, qui organise le retrait.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Groupe_Scolaire_Jules_Ferry_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Les squares pavillonnaires : haies, conifères et pins de jardin',
        texte: 'Ormesson est d’abord une commune de rues et de squares pavillonnaires, comme le **square du Cèdre**, où haies denses, conifères et arbres fruitiers entourent les maisons. **63,8 %** des résidences principales ont été achevées entre 1946 et 1990 (Insee) : les arbres plantés avec ces maisons ont eu le temps de prendre de la hauteur. Un pin seul au fond d’une parcelle, en plein soleil, sert de repère aux femelles en juillet ; en fin d’hiver, la colonie en descend pour s’enfouir dans une terre chaude et meuble : massif, potager, allée sablée.',
        photo: photoVille('ormesson-sur-marne', 'square-du-cedre.jpg', 'Le square du Cèdre, haies denses, conifères et arbres fruitiers autour des maisons', 'Le **square du Cèdre**, ses haies et ses conifères : pour la processionnaire du pin, le cèdre vient en dernier, loin derrière le pin noir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_C%C3%A8dre_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Sentiers et allées : Gournay, Grimpereaux, Basses-Berges',
        texte: 'Des passages étroits relient les rues : le **sentier de Gournay** entre deux murs de jardins, celui des **Grimpereaux** le long d’un muret et d’une pelouse. Sur ces cheminements, un arbre privé dépasse parfois au-dessus du passage : ses nids se voient d’en bas, mais il appartient au riverain, qui seul peut en commander le traitement. L’**allée des Basses-Berges**, avec ses haies, son gazon et ses conifères, montre le type de jardin où une colonie du pin passe l’hiver sans que la rue la remarque.',
        photo: photoVille('ormesson-sur-marne', 'allee-des-basses-berges.jpg', 'L’allée des Basses-Berges à Ormesson-sur-Marne, bordée de haies, de gazon et de conifères', 'L’**allée des Basses-Berges** et ses conifères : en décembre, un regard vers les cimes suffit pour compter les boules de soie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Basses_Berges_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Ormesson-sur-Marne : aiguilles ou feuilles, deux espèces à distinguer en 4 photos',
    intro: 'À Ormesson, le pin isolé et le chêne de jardin n’hébergent pas la même chenille, ni à la même saison. Premier réflexe : observer l’arbre, puis la forme du nid. Un doute sur l’insecte ? Notre [outil pour identifier un nuisible](/identifier-nuisible) vous oriente.',
    items: [
      {
        nom: 'Une file de chenilles du pin sur une allée de jardin',
        texte: 'Brunes à taches rougeâtres, très velues, elles atteignent **40 mm** au plus (ARS Île-de-France). Leur développement dure de quatre à huit mois et compte cinq stades (Département de la santé des forêts). Au terme de ce développement, la colonie descend du pin en file pour s’enterrer. Ne la touchez sous aucun prétexte.',
        photo: { ...PH_PROCESSION, legende: 'Une **file de chenilles du pin** : à Ormesson, elle coupe plutôt une allée de pavillon ou le trottoir d’un square, entre février et avril.' },
      },
      {
        nom: 'Le ballon de soie d’un pin en hiver',
        texte: 'Issu d’une ponte de l’été précédent, par paquets de 150 à 220 œufs selon Wikipédia, le nid définitif se tisse dès les premiers froids, au bout d’un rameau tourné vers le soleil. Pin noir d’abord, puis maritime, sylvestre et d’Alep, le cèdre en dernier : regardez aussi celui du jardin.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver du pin** : sur un arbre isolé d’Ormesson, il se repère depuis la rue dès décembre, quand les feuillus ont perdu leurs feuilles.' },
      },
      {
        nom: 'Une grappe de chenilles du chêne sur son tissage',
        texte: '**Jusqu’à 50 mm**, jaunâtres, une ligne foncée sur le dos (ARS Île-de-France). Elles vivent exclusivement sur les chênes et s’abritent par **centaines** dans un nid plaqué contre le tronc ou les branches charpentières. Leurs poils, d’environ 200 microns, sont groupés en touffes urticantes.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : sur un chêne de jardin ou de berge à Ormesson, c’est d’avril à juillet qu’il faut examiner l’écorce.' },
      },
      {
        nom: 'L’ascension des chenilles du chêne sur l’écorce',
        texte: 'Entre mai et mi-juillet, les files du chêne circulent sur le tronc et touchent rarement le sol, observe la Ville de Paris ; la nymphose se fait dans le nid, en juin. Le danger vient d’en haut : le vent détache les poils et les emporte. Portrait complet de l’espèce : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne sur un tronc** : au-dessus d’un sentier ormessonnais, ses poils peuvent tomber sur les passants sans qu’aucune chenille ne touche terre.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Ormesson-sur-Marne : saisons, tout-petits, golfeurs et animaux de compagnie',
    paras: [
      'Le calendrier de l’ARS Île-de-France, transposé à Ormesson. **Novembre** : les colonies du pin achèvent leur nid d’hiver. **Janvier à mai** : vigilance sous les pins ; les processions gagnent le sol vers mars-avril. **Avril à juillet** : la saison des chênes. **De la fin juin à la mi-août** : les papillons du pin s’accouplent et déposent leurs œufs. Notre traitement épouse ce rythme : nids du pin décrochés en hiver, écopièges posés avant la descente, nids du chêne retirés au printemps et en été, pièges à phéromones l’été.',
      'La commune compte une **halte-garderie** et une **crèche familiale** (Wikipédia), en plus de ses écoles. Pour les petits, la règle tient en une phrase : on ne ramasse jamais une chenille, un nid ou un cocon, même mort. Après un jeu sous un arbre douteux, mains lavées, yeux jamais frottés.',
      'Golf, sentiers, berges : les chiens se promènent partout à Ormesson. Un chien qui lèche une procession risque une lésion de la langue qui peut évoluer en nécrose ; l’ARS Île-de-France cite aussi les chats et les chevaux. Signes à guetter, selon la préfecture des Yvelines : forte salivation, gonflement, gêne pour respirer. Gants pour tenir l’animal, aucun frottement, puis vétérinaire ou centre antipoison vétérinaire, joignable de 8 h 30 à minuit, tous les jours : 04 78 87 10 40, ou bien 02 40 68 77 40.',
      'D’une année sur l’autre, la pression change : la processionnaire du pin connaît des pics de un à trois ans, suivis de cinq à huit ans plus calmes (Département de la santé des forêts), et celle du chêne peut pulluler quatre ou cinq ans d’affilée (Wikipédia). Fin mai 2026, un arrêté préfectoral a même interdit au public une portion de la forêt de Rambouillet, pour une prolifération exceptionnelle de processionnaires du chêne. Un printemps calme à Ormesson ne garantit rien pour le suivant : la tournée des arbres recommence chaque hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Ormesson-sur-Marne (94490) : la méthode en quatre temps',
    etapes: [
      { t: 'Une image, puis un prix', x: 'Prenez l’arbre en photo depuis le sol, sans vous approcher, et envoyez-la sur WhatsApp. Nous déterminons l’espèce, comptons les nids et évaluons l’accès. Le prix suit, avant tout déplacement : **dès 89 € TTC** si le nid est atteignable, **149 € TTC** quand il faut la perche télescopique, **sur devis** au-delà (nacelle, plusieurs nids, copropriété).' },
      { t: 'Le décrochage des nids, technicien protégé', x: 'Combinaison, gants, masque et lunettes : ainsi équipé, le technicien coupe le rameau ou détache le nid, puis procède à une destruction sécurisée, pour que les poils ne se dispersent pas. Côté pin, l’échenillage se pratique de préférence en hiver, avant la descente ; côté chêne, au printemps et en été.' },
      { t: 'Un collier sur le tronc, des pièges pour l’été', x: 'Si un nid de pin reste inaccessible, un **écopiège** encercle le tronc : les chenilles qui descendent sont guidées vers un sac rempli de terre et n’atteignent pas vos massifs. Aux beaux jours, des **pièges à phéromones** retiennent les papillons mâles.' },
      { t: 'Le calendrier, la garantie, l’attestation', x: 'Nous vous laissons un calendrier pour l’année suivante, avec nos conseils de nichoirs à mésanges et d’essences à planter. Le **traitement** est garanti **un an**, et une attestation d’intervention est remise au syndic ou au bailleur qui en fait la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Ormesson-sur-Marne (94490) : cinq situations de quartier',
    cas: [
      { t: 'Un pin chargé de boules blanches au fond d’un square', x: 'Janvier : des nids soyeux dans la ramure d’un pin, côté soleil. Les chenilles sont encore rassemblées : le moment idéal pour le traitement. Retrait à la perche télescopique, destruction sécurisée, puis écopiège si un nid reste trop haut. Un nid perché revient à **149 € TTC** ; à partir de deux, nous établissons un devis gratuit.' },
      { t: 'Une procession au pied d’un mur de clôture', x: 'Fin février, une file de chenilles longe un mur vers une plate-bande. Ne la balayez pas, éloignez enfants et chiens, photographiez-la de loin. Notre traitement remonte jusqu’au pin d’origine : retrait des nids restants, puis collier posé pour l’hiver suivant.' },
      { t: 'Des plaques soyeuses sur un chêne de résidence', x: 'Dans l’une des résidences récentes de la ville, un chêne des espaces verts porte en juin des nids collés à l’écorce, au-dessus d’un banc. Le résident écrit au syndic, photo datée ; le syndic commande l’**élimination des nids** et reçoit notre attestation. Un très grand arbre se traite à la nacelle, sur devis.' },
      { t: 'Le chien qui revient du bord du Morbras en bavant', x: '**Urgence** vétérinaire d’abord : gants, pas de frottement sur la langue, départ immédiat chez le vétérinaire. Notre rôle commence ensuite, si les chenilles viennent d’un arbre de votre terrain. Si elles se trouvaient sur un terrain public, prévenez la mairie.' },
      { t: 'Un pin voisin qui surplombe le sentier des Grimpereaux', x: 'Les branches d’un pin privé pendent au-dessus du passage, garnies de nids. Prévenez son propriétaire, photo à l’appui : s’il nous appelle, le retrait se fait depuis sa parcelle, à la perche. S’il ne bouge pas, alertez la mairie.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Ormesson-sur-Marne : préfet, mairie, propriétaire, à qui revient le traitement ?',
    paras: [
      'Un texte fixe le cadre : le **décret n° 2022-686 du 25 avril 2022**, qui range les processionnaires du pin et du chêne parmi les espèces menaçant la santé humaine (article D. 1338-1 du code de la santé publique). Sur cette base, chaque **préfet** de département concerné prend un arrêté de lutte (article R. 1338-4), dont le **maire** assure l’application locale (article R. 1338-8). Pour l’ARS, il s’agit de limiter le risque sanitaire, pas d’éradiquer des insectes indigènes.',
      'À Ormesson-sur-Marne, les arbres de voirie, des écoles publiques et des espaces communaux relèvent de la commune, qui s’en charge par ses propres agents (ARS). Le parc départemental du Morbras dépend du Département ; le domaine du château est une propriété privée. Pour un arbre privé, l’ARS renvoie vers une entreprise spécialisée : dans une commune où les maisons dominent, c’est en règle générale le propriétaire du pavillon qui commande et règle le **traitement** de ses arbres.',
      'En copropriété, les arbres des parties communes relèvent du **syndic** ; chez un bailleur, du gestionnaire. Exemple val-de-marnais : par un arrêté du 30 juin 2026 (n° 2026-206), **Fresnes** oblige propriétaires, syndics, bailleurs et occupants à surveiller leurs arbres et, si l’infestation présente un risque, à faire traiter par une entreprise spécialisée. Pour Ormesson, la mairie vous renseignera.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un nid de processionnaires à Ormesson-sur-Marne ?', a: '**Dès 89 € TTC** pour un nid accessible ; **149 € TTC** lorsqu’il faut le décrocher en hauteur, à la perche télescopique. Plusieurs nids, nacelle ou résidence : devis gratuit, établi sur photo avant de venir ([le détail des tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Ma maison longe le parc du château : mes arbres sont-ils plus exposés ?', a: 'Les processionnaires se concentrent sur les lisières et les arbres isolés, et un jardin face à de grandes pelouses réunit les deux. Passez vos pins et vos cèdres en revue en décembre, vos chênes dès avril : un nid vu tôt part avant la descente des chenilles.' },
    { q: 'Qui s’occupe d’un nid dans le domaine du château ou sur le golf ?', a: 'Le domaine est une propriété privée : un nid qui s’y trouve relève de ses gestionnaires, pas de la commune ni des riverains. S’il surplombe un chemin ou une rue, signalez-le à la mairie. Vos propres arbres, même collés au domaine, restent à votre charge, traitement compris.' },
    { q: 'Les berges du Morbras et le parc départemental présentent-ils un risque au printemps ?', a: 'D’avril à juillet, le danger vient des nids de chêne : le vent emporte leurs poils loin du tronc. Ne vous asseyez pas sous un arbre couvert de plaques soyeuses et prévenez le gestionnaire du parc, ici le Département.' },
    { q: 'Il n’y a pas de forêt de pins à Ormesson : d’où viennent les nids de mon jardin ?', a: 'L’IGN n’en recense en effet aucune. Mais la femelle du pin vole parfois quelques kilomètres pour pondre ; en milieu ouvert, d’après Wikipédia, l’espèce essaime jusqu’à 5 à 6 km. Un pin isolé et bien visible lui suffit.' },
    { q: 'Les conifères du square du Cèdre peuvent-ils héberger des processionnaires ?', a: 'Les pins, en priorité ; les cèdres, en dernier recours, derrière les pins noirs, maritimes, sylvestres et d’Alep (Département de la santé des forêts). Notre chantier filmé à Versailles s’est d’ailleurs poursuivi dans des cèdres.' },
    { q: 'Mon enfant est scolarisé au groupe scolaire Jules-Ferry : que faire si un nid apparaît dans la cour ?', a: 'La cour d’une école publique relève de la commune : alertez la direction et la mairie, avec une photo. Selon le ministère de la Santé, la destruction des nids peut y être imposée en cas d’impact sanitaire manifeste. À votre enfant, trois consignes : ne rien ramasser, garder les mains loin des yeux, prévenir un adulte.' },
    { q: 'Notre résidence fait partie des immeubles récents d’Ormesson : qui commande le retrait des nids ?', a: 'Pour les arbres des parties communes, le syndic ; en location sociale, le bailleur. Adressez-lui une photo datée qui situe l’arbre. Notre devis détaille chaque arbre, et l’attestation suit le **traitement**.' },
    { q: 'Je joue au golf du domaine : quelles précautions de janvier à juillet ?', a: 'Ne ramassez pas une balle tombée au pied d’un pin ou d’un chêne garni de nids, et ne vous abritez pas sous ses branches. Les soies agissent même sans contact, portées par le vent (Santé.fr) : manches longues, puis vêtements lavés au-dessus de 60 °C.' },
    { q: 'Ormesson-sur-Marne a-t-elle pris un arrêté sur les chenilles processionnaires ?', a: 'Nos sources n’en mentionnent pas : posez la question à la mairie. Ce qui s’applique partout, c’est le code de la santé publique : le préfet fixe les mesures dans le département, le maire les fait respecter.' },
    { q: 'Ma haie de conifères peut-elle abriter des processionnaires ?', a: 'Ce n’est pas leur premier choix : cèdres et autres conifères arrivent en dernier dans les préférences de ponte, loin derrière les pins noirs (Département de la santé des forêts). Surveillez d’abord vos pins isolés au soleil.' },
    { q: 'Comment savoir si un nid de pin est encore habité ?', a: 'De loin, impossible d’en être sûr, et peu importe : un nid vide reste urticant plusieurs années, selon l’ARS Île-de-France. Ne le secouez pas pour vérifier : son traitement demande la même protection, occupé ou non.' },
    { q: 'À partir de quel stade les chenilles deviennent-elles urticantes ?', a: 'Au troisième stade, environ un mois et demi après l’éclosion pour la processionnaire du pin (Wikipédia). Jusqu’au cinquième stade, les poils s’accumulent aussi dans les nids et les cocons (ARS Île-de-France).' },
    { q: 'Combien de temps durent les démangeaisons dues aux poils ?', a: 'D’après l’ARS Auvergne-Rhône-Alpes, la peau réagit entre une et douze heures après l’exposition, et les symptômes persistent parfois 10 à 18 jours. En cas de gêne respiratoire, c’est le 15 ou le 112 ; sinon, médecin ou centre antipoison, au 01 40 05 48 48.' },
    { q: 'Un ruban adhésif peut-il retirer les poils de la peau ?', a: 'Oui, l’ARS Auvergne-Rhône-Alpes le conseille ; ajoutez une douche, cheveux bien rincés, puis lavez les vêtements au-dessus de 60 °C.' },
    { q: 'Existe-t-il un produit à pulvériser sur les jeunes chenilles ?', a: 'Oui : le Bacillus thuringiensis var. kurstaki, appliqué avant les processions selon l’ARS Auvergne-Rhône-Alpes. C’est un produit phytosanitaire, que nous ne proposons pas. Notre traitement reste mécanique : décrochage des nids, écopièges, phéromones et nichoirs.' },
    { q: 'Les chauves-souris aident-elles contre les processionnaires ?', a: 'Elles chassent les papillons de la processionnaire du pin : Wikipédia range les gîtes à chauves-souris parmi les moyens de lutte. Les mésanges, elles, mangent les chenilles, jusqu’à 500 par jour selon la Ville de Paris. Un appoint, pas un substitut au retrait des nids.' },
    { q: 'Pourquoi des nids certaines années et pas d’autres ?', a: 'Parce que la chrysalide du pin peut rester au repos un an de plus quand le développement a traîné (Département de la santé des forêts), et que les populations avancent par vagues. Une année sans nid ne dispense pas du contrôle de décembre.' },
    { q: 'Intervenez-vous autour d’Ormesson-sur-Marne ?', a: 'Oui, et ses quatre communes limitrophes ont leur page : [Chennevières-sur-Marne](/chenilles-processionnaires/chennevieres-sur-marne), au nord, de l’autre côté de la rue d’Amboile, [La Queue-en-Brie](/chenilles-processionnaires/la-queue-en-brie), à l’est, [Noiseau](/chenilles-processionnaires/noiseau), au sud-est, sur laquelle déborde le parc du château, et [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie), au-delà du Morbras.' },
    { q: 'Un dimanche soir, pouvez-vous venir en urgence à Ormesson-sur-Marne ?', a: 'Oui, 7j/7, soirs et week-ends compris. Une procession qui longe une cour d’école ou un nid au-dessus d’une aire de jeux justifie une **urgence**. Envoyez une photo par WhatsApp ou appelez le 07 68 07 72 19 : le tarif vous est donné avant le départ de notre exterminateur.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_ORM,
    WIKI_CHATEAU,
    WIKI_MORBRAS,
    WIKI_AMBOILE,
    WIKI_EGLISE,
    INSEE_ORM,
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
      titre: 'Chenilles processionnaires à Ormesson-sur-Marne (94490) : sept repères pour une commune de jardins',
      points: [
        '**Sous les pins de janvier à mai, sous les chênes d’avril à juillet** : le calendrier de risque de l’ARS Île-de-France.',
        '**Aucune forêt de pins** recensée par l’IGN : les nids se forment sur les arbres isolés des jardins, des squares et des résidences.',
        '**Domaine du château, berges du Morbras, sentiers** : les endroits où lever les yeux.',
        '**Dès 89 € TTC** le nid accessible, **149 € TTC** à la perche, devis au-delà ([tous les prix](/tarifs/chenilles-processionnaires)).',
        '**Échenillage, écopièges, phéromones, nichoirs** : aucune pulvérisation d’insecticide.',
        '**Voirie et écoles publiques** : la commune. **Domaine du château** : ses propriétaires. **Jardins et résidences** : propriétaire, syndic ou bailleur.',
        '**Garantie d’un an**, attestation pour les gestionnaires, intervention rapide 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Chaque chiffre de cette page a une source publique, listée en bas : agences régionales de santé, Santé.fr, ministère de l’Agriculture, Ville de Paris, IGN, Insee. Le parcours d’une colonie, de la ponte à l’enfouissement, est raconté dans [cycle et dangers des chenilles processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Notre chantier de référence a été filmé à Versailles : des nids décrochés à la perche télescopique dans un pin, puis dans des cèdres, sans nacelle. Le cas des nids plaqués sur un tronc de chêne est traité dans [notre article sur le retrait manuel d’un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Décrochage des nids, colliers, phéromones : comment nous traitons les chenilles processionnaires à Ormesson-sur-Marne',
      intro: 'Pin de square, chêne de berge ou cèdre de jardin : chaque arbre a sa saison et son matériel. Voici nos gestes à Ormesson.',
      items: [
        { t: 'L’échenillage et le retrait des nids', x: 'À la main ou à la perche télescopique, nous coupons le rameau ou décrochons le nid, puis le détruisons de façon sécurisée, sans laisser filer de poils. Pour le pin, l’hiver, au lendemain d’une nuit fraîche si possible (Wikipédia) ; pour le chêne, la fin du printemps ou le début de l’été, période que retient la Ville de Paris.' },
        { t: 'L’écopiège qui ceinture le pin', x: 'Une collerette fixée autour du tronc intercepte les chenilles en descente et les conduit dans un sac garni de terre. Elle s’installe en février, sur les pins dont la perche ne peut atteindre tous les nids.' },
        { t: 'Les pièges à phéromones', x: 'Installés près des pins en été (en août, précise l’ARS Auvergne-Rhône-Alpes), ils capturent les papillons mâles. Moins d’accouplements, moins de pontes, donc moins de nids l’hiver venu.' },
        { t: 'Mésanges et chauves-souris', x: 'Un nichoir à mésanges attire des oiseaux qui mangent les chenilles âgées ; un gîte à chauves-souris, des chasseuses de papillons. Un renfort utile, détaillé dans [notre guide traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).' },
        { t: 'Ce que nous ne faisons pas', x: 'Ni pulvérisation de Bacillus thuringiensis, produit phytosanitaire absent de nos prestations, ni nid secoué ou jeté au sol.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de choisir notre société de lutte contre les chenilles processionnaires à Ormesson-sur-Marne',
      items: [
        { t: 'Un prix connu avant de venir', x: '89 € TTC minimum pour un nid accessible, 149 € TTC pour un nid perché, devis gratuit sur photo pour le reste.' },
        { t: 'Le diagnostic d’espèce', x: 'Pin ou chêne : nous le déterminons d’abord, car la saison et l’outil en dépendent.' },
        { t: 'Des nids détruits, sans dispersion', x: 'Pas de nid secoué ni abandonné au pied de l’arbre : chacun est détruit de façon sécurisée.' },
        { t: 'Des techniciens équipés', x: 'Combinaison, masque, lunettes et gants à chaque échenillage.' },
        { t: 'Un suivi pour l’hiver suivant', x: 'Calendrier, colliers, pièges de l’été et conseils de nichoirs, notés pour vous.' },
        { t: 'Une base à 7,7 km', x: 'Depuis Saint-Maurice, nous rejoignons Ormesson rapidement, le soir et le week-end aussi.' },
      ],
    },
    attente: {
      titre: 'Nid repéré à Ormesson-sur-Marne : que faire en attendant le technicien ?',
      faire: [
        'Photographier le nid **sans s’approcher**, l’arbre entier dans le cadre.',
        'Tenir **enfants et animaux** à l’écart du pied de l’arbre.',
        'Rentrer le **linge** étendu à proximité.',
        'Laver avec soin **fruits et légumes** du jardin.',
        'Passer en machine au-dessus de 60 °C les **vêtements** portés sous l’arbre.',
      ],
      eviter: [
        '**Aspirer, tondre ou pousser** une procession.',
        'Faire tomber un nid à coups de **bâton** ou de jet d’eau.',
        'Ramasser chenilles, nids ou cocons, **même morts**.',
        'Porter les mains à son **visage** après le jardinage.',
        'Laisser le chien **fouiller** au pied du tronc.',
      ],
      note: 'Le cycle complet, du papillon de l’été au nid de l’hiver : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    },
    tarifsIntro: 'À Ormesson-sur-Marne, le coût du traitement tient à l’espèce, au nombre de nids et à leur hauteur : un nid à portée de main dans un square ne mobilise pas le matériel d’un nid au sommet d’un grand arbre. Le prix est annoncé sur photo.',
    garantie: {
      titre: 'Des nids revenus à Ormesson-sur-Marne dans l’année ? Notre garantie s’applique',
      paras: [
        'Un nid neuf dans un arbre traité ne signe pas forcément un échec : une femelle du pin peut voler quelques kilomètres avant de pondre. Nous recherchons d’abord l’origine de la colonie.',
        'Pendant **douze mois**, de nouveaux nids sur un arbre traité nous font revenir : constat puis intervention, aux conditions du devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, établissements privés : planifier le traitement des chenilles processionnaires à Ormesson-sur-Marne',
      intro: 'Le nombre d’appartements a plus que doublé à Ormesson entre 2012 et 2023, de 226 à 528 (Insee). Pour les gestionnaires de ces immeubles, un calendrier annuel.',
      items: [
        { t: 'Syndics de copropriété', x: 'Recensement des pins et des chênes des parties communes, chiffrage arbre par arbre, attestation remise après chaque passage.' },
        { t: 'Bailleurs', x: 'Interventions coordonnées sur les espaces verts, attestation d’intervention adressée au gestionnaire.' },
        { t: 'Crèches privées, écoles privées, centres de loisirs', x: 'Passage avant la saison urticante, hors présence des enfants, cours et jardins traités en priorité.' },
        { t: 'Commerces, cabinets et entreprises', x: 'Parkings et abords plantés suivis sur l’année : échenillage en hiver, colliers et phéromones ensuite.' },
      ],
    },
    prevention: {
      titre: 'Limiter le retour des chenilles processionnaires à Ormesson-sur-Marne : le calendrier de l’année',
      items: [
        { t: 'En décembre, le comptage', x: 'Les nids d’hiver sont formés et se voient de loin : passez en revue vos pins et vos cèdres.' },
        { t: 'En février, les colliers', x: 'Posés avant la descente, ils arrêtent les colonies restées hors d’atteinte.' },
        { t: 'En août, les phéromones', x: 'Les pièges capturent les mâles : moins de femelles fécondées, moins de nids.' },
        { t: 'À l’automne, les nichoirs', x: 'Installés avant la saison de nidification, ils fixent les mésanges près des arbres.' },
        { t: 'À la plantation, le choix de l’essence', x: 'Au bord d’une terrasse ou d’un bac à sable, plantez plutôt une essence délaissée par les processionnaires.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Ormesson-sur-Marne (94490) : intervention rapide, 7j/7, soirs compris',
      paras: [
        'Des chenilles en file contre le grillage d’une école, un nid suspendu au-dessus d’une balançoire, un chien qui a reniflé une procession : voilà des **urgences**. Une personne gênée pour respirer, c’est le 15 ou le 112 ; un animal touché, c’est d’abord le vétérinaire.',
        'Pour l’arbre lui-même, un message WhatsApp avec photo ou un coup de fil au **07 68 07 72 19** lance la démarche. Notre **société de lutte contre les chenilles processionnaires** établit le devis sans se déplacer ; notre **exterminateur de chenilles processionnaires** part ensuite de Saint-Maurice, perche et colliers dans le véhicule, tenue de protection prête.',
      ],
    },
    mairieNote: 'Arbre de rue, d’école publique ou d’espace communal : à Ormesson-sur-Marne, le nid se signale à la **mairie**, qui veille au respect des règles sur la commune. La plateforme nationale relayée par l’ARS Île-de-France accepte aussi les signalements.',
  },
}
export default fiche
