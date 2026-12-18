// Chenilles processionnaires à Noiseau : refonte des pages chenilles par ville (18/12/2026). Petite commune (4 628 habitants).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/noiseau.txt (Wikipédia : plateau briard,
// zones habitées entre 100 et 113 m, ru de la Fontaine de Villiers, point bas de l’ouest, D136, lotissements des années 1920,
// vieux village, église reconstruite vers 1840 et cloche de 1842, mairie-école, ferme briarde, château démoli en 1801, calvaire,
// partie du parc du château d’Ormesson, écoles, collège du Parc à Sucy, toponymie ; Wikipédia, Forêt de Notre-Dame : 122 ha à
// Noiseau, plus de trois cents mares, lisières protégées par le schéma directeur de 1994, chênes et bouleaux (ce dernier point lu
// dans le dossier la-queue-en-brie, même article) ; Wikipédia, Morbras : plaine agricole, ruisseau des Nageoires ; Insee, dossier
// complet 2023 : 65,7 % de maisons, 34,1 % d’appartements, 72,1 % de résidences principales achevées de 1971 à 2005), photos
// données par maquettes/outils/refonte-familles/infos.py, IGN BD Forêt V2 (0 ha de forêt de pins). Saint-Maurice : 9,6 km.
// Limitrophes d’après le dossier : Sucy-en-Brie, Ormesson-sur-Marne, La Queue-en-Brie (« les trois communes qui touchent Noiseau »).
// Écarté : la population de 1962 et de 1976 (source non précisée dans le dossier).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94053', 'Noiseau')
const WIKI_NOI = wiki('Noiseau', 'plateau briard, relief, ru de la Fontaine de Villiers, lotissements des années 1920, vieux village, patrimoine, écoles, toponymie')
const WIKI_FND = wiki('Forêt de Notre-Dame', 'forêt domaniale, 122 ha à Noiseau, mares, lisières protégées, chênes et bouleaux')
const WIKI_MORBRAS = wiki('Morbras', 'plaine agricole, ruisseau des Nageoires, ru de la Fontaine de Villiers')
const WIKI_EGLISE = wiki('Église Saint-Jacques-le-Mineur-et-Saint-Philippe de Noiseau', 'édifiée vers 1840 sur les mêmes fondations')
const INSEE_NOI: Source = { label: 'Insee, dossier complet de la commune de Noiseau (94053) : types de logements et période d’achèvement des résidences principales, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94053' }

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Au sud, 122 hectares de bois Notre-Dame ; vers l’est, les champs du plateau briard ; au nord, le Morbras : Noiseau offre aux deux processionnaires ce qu’elles recherchent, des arbres de lisière et des sujets isolés face au ciel. Diagnostic de l’espèce, décrochage et destruction des nids, colliers sur les troncs : notre réponse reste mécanique.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Noiseau (94880) : un village de plateau entre bois et cultures',
    paras: [
      'Noiseau compte **4 628 habitants** sur **4,59 km²**, soit **1 009 habitants au km²** (Insee). La commune occupe un morceau du **plateau briard** : ses quartiers habités se tiennent entre 100 et 113 mètres d’altitude, le **bois Notre-Dame** forme sa bordure sud, des cultures longent la route de La Queue-en-Brie et le **Morbras** marque sa limite nord. Trois communes seulement la touchent : Sucy-en-Brie, Ormesson-sur-Marne et La Queue-en-Brie.',
      'Ce relief fait de Noiseau un territoire de lisières. Le Département de la santé des forêts l’a établi : les papillons de la processionnaire du pin se guident sur les silhouettes d’arbres qui tranchent sur un fond clair, et leurs chenilles s’accumulent au bord des bois et sur les arbres isolés. La BD Forêt de l’IGN ne recense pas de forêt de pins à Noiseau : les nids du pin s’y trouvent dans les jardins, sur des pins seuls, le long des haies. La **processionnaire du chêne**, elle, ne mange que des feuilles de chêne, essence que Wikipédia cite, avec le bouleau, pour la forêt de Notre-Dame.',
      'Notre **société de lutte contre les chenilles processionnaires** part de **Saint-Maurice**, à 9,6 kilomètres. Tout commence par un diagnostic : pin ou chêne, nombre de nids, hauteur. Il fixe la saison et le coût du **traitement**, à partir de **89 € TTC** pour un nid accessible ([notre page de service](/services/chenilles-processionnaires)). Dans les haies et les arbres des jardins noiséens, nous détruisons aussi les [nids de frelons à Noiseau](/destruction-nid-frelon/noiseau) et les [nids de guêpes](/destruction-nid-guepes/noiseau).',
    ],
  },
  chiffres: [
    { valeur: '122 ha', texte: 'de forêt de Notre-Dame sur la commune, selon Wikipédia : toute la bordure sud. Les jardins qui la longent sont aux premières loges pour les deux espèces.', source: WIKI_FND },
    { valeur: '50 m', texte: 'la distance minimale entre les constructions et les lisières du bois, fixée par le schéma directeur régional de 1994 (Wikipédia). Une distance à la portée des poils que le vent arrache aux nids de chêne.', source: WIKI_FND },
    { valeur: '65,7 %', texte: 'des logements de Noiseau sont des maisons (Insee, 2023). Derrière elles, des potagers, des haies et des pins de jardin : les sujets isolés où pond la femelle.', source: INSEE_NOI },
    { valeur: '18 mai', texte: 'la journée des chenilles processionnaires (Wikipédia). En Île-de-France, elle tombe en pleine période à risque, qui court de janvier à mai sous les pins et d’avril à juillet sous les chênes (ARS).', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Noiseau : de la lisière du bois Notre-Dame au ru de la Fontaine de Villiers, cinq secteurs',
    intro: 'Noiseau tient sur son plateau : la forêt au sud, les cultures vers La Queue-en-Brie, les lotissements le long de l’avenue Pierre-Mendès-France, le vieux village sur la route d’Ormesson et, à l’ouest, la descente vers le Morbras. Les chenilles ignorent ces limites ; elles suivent le soleil et leurs arbres. Voici notre parcours avant un traitement.',
    zones: [
      {
        nom: 'La bordure sud : le bois Notre-Dame et le chemin Saint-Nicolas',
        texte: 'Le **bois Notre-Dame** couvre **122 hectares** de la commune ; ce massif domanial compte plus de **trois cents mares**, et le **ruisseau des Nageoires** y prend sa source (Wikipédia). Le schéma directeur régional de 1994 a proscrit toute construction à moins de 50 mètres des lisières : les jardins les plus proches regardent donc la forêt de près. Sous les feuillus du **chemin Saint-Nicolas**, le risque vient du chêne d’avril à juillet. Un nid dans le bois se signale ; un nid dans votre jardin se traite.',
        photo: photoVille('noiseau', 'chemin-saint-nicolas.jpg', 'Allée de terre claire bordée de feuillus, le chemin Saint-Nicolas en forêt Notre-Dame, à Noiseau', 'Le **chemin Saint-Nicolas**, en forêt Notre-Dame : d’avril à juillet, on examine les troncs avant de s’arrêter à l’ombre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Saint_Nicolas_-_Noiseau_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Le plateau agricole et la route de La Queue-en-Brie',
        texte: 'Le blé et la betterave ont longtemps fait vivre Noiseau, et la **route de La Queue-en-Brie** file encore entre les champs ; entre Roissy-en-Brie et Noiseau, le Morbras traverse lui aussi une plaine agricole (Wikipédia). Pour la processionnaire du pin, une parcelle ouverte fait un fond clair parfait : un pin planté seul au bout d’un jardin qui donne sur les cultures se détache sur le ciel, silhouette qui guide les femelles en été. Ces maisons de bord de plaine comptent leurs nids en décembre.',
        photo: photoVille('noiseau', 'derat-route-de-la-queue-en-brie.jpg', 'Champs cultivés le long de la route de La Queue-en-Brie, à Noiseau', 'Les **champs de la route de La Queue-en-Brie** : face à cet espace dégagé, un pin isolé attire les papillons en juillet et en août.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Queue_Brie_-_Noiseau_(FR94)_-_2022-04-10_-_2.jpg'),
      },
      {
        nom: 'Les lotissements des années 1920 le long de l’avenue Pierre-Mendès-France',
        texte: 'La **D136**, l’avenue Pierre-Mendès-France, traverse la commune. Dans les années 1920 sont nés le long de cette route les lotissements de **la Fontaine de Villiers**, de **la Haute Borne** et des **Jardins de Noiseau** ; une partie des acquéreurs, des provinciaux attachés au jardinage, y fit bâtir de modestes pied-à-terre (Wikipédia). Haies, murets et conifères bordent aujourd’hui des rues comme le **chemin de la Fontaine** ou le **chemin du Coteau**. **72,1 %** des résidences principales datent de 1971 à 2005 (Insee) : un pin planté alors peut dépasser la portée du bras, et son traitement demande la perche télescopique.',
        photo: photoVille('noiseau', 'chemin-de-la-fontaine.jpg', 'Le chemin de la Fontaine à Noiseau entre une clôture à brise-vue, des piliers de portail et des résineux', 'Le **chemin de la Fontaine** et ses résineux : derrière les brise-vue, un pin de jardin peut abriter une colonie que la rue ne voit pas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Fontaine_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le vieux village : rue Léon-Bresset, église et ferme du château',
        texte: 'Le **vieux village** s’est organisé le long de la **rue Léon-Bresset**, sur la route d’Ormesson. L’**église Saint-Jacques-le-Mineur-et-Saint-Philippe**, reconstruite vers 1840 sur les fondations de la précédente, garde une cloche datée de 1842 ; non loin se dressent l’ancienne **mairie-école** et les longs bâtiments de pierre de la **ferme du château**, ce dernier démoli en 1801. Dans ces cours anciennes, un grand arbre peut porter un nid hors d’atteinte : son traitement passe par la perche télescopique, ou la nacelle sur devis. Le **chemin du Cimetière**, longé d’un haut mur et d’arbres, se surveille aussi.',
        photo: photoVille('noiseau', 'clocher-eglise.jpg', 'Le clocher blanc de l’église de Noiseau avec son horloge, ses abat-sons et des tilleuls taillés', 'Le **clocher de l’église** et ses tilleuls taillés : les tilleuls n’hébergent pas de processionnaires, mais un pin ou un chêne voisin, si.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saints_Jacques_Mineur_Philippe_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'L’ouest : rue du Général-de-Gaulle, Morbras et ru de la Fontaine de Villiers',
        texte: 'La **rue du Général-de-Gaulle** descend vers le point bas de la commune, à l’ouest, là où se rejoignent Noiseau, Sucy-en-Brie et Ormesson-sur-Marne. C’est le côté de l’eau : le **Morbras** borde la commune au nord, et le **ru de la Fontaine de Villiers**, venu du bois Notre-Dame, coule vers 70 mètres d’altitude et sert de frontière avec Sucy. D’avril à juillet, on y regarde les arbres de berge : les poils d’un nid de chêne voyagent sur des dizaines, voire des centaines de mètres (Wikipédia).',
        photo: photoVille('noiseau', 'ruisseau-morbras.jpg', 'Le ruisseau du Morbras dans un lit de pierre entouré de végétation près de la rue du Général-de-Gaulle à Noiseau', 'Le **Morbras** près de la rue du Général-de-Gaulle : au printemps, le vent porte les poils des nids de chêne au-dessus du ruisseau et des jardins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Morbras_pr%C3%A8s_Rue_G%C3%A9n%C3%A9ral_Gaulle_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Noiseau : pin ou chêne, quatre images pour trancher',
    intro: 'À Noiseau, la processionnaire du chêne peut vivre en forêt comme sur un chêne isolé, celle du pin dans les jardins. Elles n’attaquent pas les mêmes arbres et ne se combattent pas à la même saison. En cas d’hésitation avec un autre insecte, consultez notre [page d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Le cordon de chenilles du pin qui gagne la terre',
        texte: 'Au plus **40 mm**, brunâtres, tachées de rougeâtre et très velues (ARS Île-de-France). Après le cinquième stade, la colonie quitte le pin en file pour un sol chaud et meuble, où elle s’enfouit de quelques centimètres ; selon l’ARS Auvergne-Rhône-Alpes, ces chenilles sont au sol entre février et avril.',
        photo: { ...PH_PROCESSION, legende: 'Un **cordon de chenilles du pin** : à Noiseau, on le croise sur une allée des lotissements ou un chemin du plateau, à la fin de l’hiver.' },
      },
      {
        nom: 'La boule blanche au bout d’un rameau de pin',
        texte: 'Dès les premiers froids, la colonie tisse un nid définitif tourné vers le soleil, ce « véritable radiateur solaire » dont parle le Département de la santé des forêts. L’éclosion avait eu lieu cinq à six semaines après la ponte, l’été précédent (ARS Auvergne-Rhône-Alpes). Pins noirs, maritimes, sylvestres, d’Alep et, en dernier lieu, cèdres peuvent en porter.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver de processionnaire du pin** : sur un pin isolé de Noiseau, il se repère du trottoir dès décembre.' },
      },
      {
        nom: 'Le nid feutré du chêne et ses chenilles velues',
        texte: '**Jusqu’à 50 mm**, jaunâtres, ornées d’une ligne foncée sur le dos (ARS). Elles ne se nourrissent que de chêne et vivent par **centaines** dans un nid de soie plaqué au tronc ou aux branches charpentières. Les œufs, pondus en juillet, n’éclosent qu’au printemps suivant (Wikipédia) : un nid visible en avril a été préparé l’été d’avant.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : en lisière du bois Notre-Dame, le tableau à guetter d’avril à juillet.' },
      },
      {
        nom: 'Un convoi de chenilles du chêne sur un tronc',
        texte: 'Les files du chêne circulent sur l’écorce et ne descendent pas s’enterrer (ARS Auvergne-Rhône-Alpes) : la nymphose a lieu dans le nid, en juin. Ce sont leurs poils portés par l’air qui font le danger, jusque sur les chemins voisins. Pour tout savoir de l’espèce : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne sur un tronc** : sur un chemin forestier de Noiseau, ses poils partent avec le vent avant même qu’on la remarque.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Noiseau : calendrier, écoliers, promeneurs du bois et chiens',
    paras: [
      'Le calendrier régional de l’ARS, lu depuis Noiseau. **Novembre** : les colonies du pin s’installent dans leur nid d’hiver. **De janvier à mai** : prudence sous les pins, avec des descentes au sol en mars-avril. **D’avril à juillet** : place au chêne, dont les files restent sur l’écorce. **De fin juin à mi-août** : les papillons du pin volent ; leurs œufs éclosent cinq à six semaines plus tard. Nos interventions s’y calquent : retrait des nids du pin l’hiver, colliers avant la descente, chêne traité à la belle saison, pièges posés en août.',
      'Noiseau dispose d’une école maternelle et d’une école élémentaire publiques ; les collégiens vont au collège du Parc, à Sucy-en-Brie (Wikipédia). Le ministère de la Santé range la cour d’école parmi les lieux où la destruction des nids peut devenir obligatoire si l’impact sanitaire est manifeste. Sur le trajet, la consigne pour les enfants ne change pas : chenilles, nids et cocons ne se touchent jamais, même morts.',
      'Le bois Notre-Dame se parcourt à pied par ses allées et ses chemins. L’ARS Île-de-France conseille d’éviter de se promener sous les pins de janvier à mai et sous les chênes d’avril à juillet, et de porter des vêtements longs. Pour un chien, une procession léchée peut abîmer la langue jusqu’à la nécrose : laisse courte près des arbres à nids, gants pour le maintenir, puis vétérinaire ou centre antipoison vétérinaire (04 78 87 10 40 ou 02 40 68 77 40, sept jours sur sept, de 8 h 30 à minuit).',
      'Les populations ne sont pas stables : le Département de la santé des forêts décrit chez la processionnaire du pin des pics d’un à trois ans entre des phases calmes de cinq à huit ans, et Wikipédia signale chez celle du chêne des pullulations sur quatre ou cinq ans consécutifs. Dans les Yvelines, la préfecture a interdit au public une partie de la forêt de Rambouillet du 29 mai au 1er juin 2026, face à une prolifération exceptionnelle de processionnaires du chêne. Adossée à un massif forestier, Noiseau renouvelle donc sa vigilance chaque hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Noiseau (94880) : nos quatre étapes',
    etapes: [
      { t: 'La photo, puis le prix', x: 'Depuis le sol, à distance, photographiez l’arbre et le nid, puis transmettez l’image par WhatsApp. Espèce, nombre de nids, hauteur, accès : nous chiffrons avant de partir, **dès 89 € TTC** pour un nid qu’on atteint sans matériel spécial, **149 € TTC** pour un nid décroché à la perche télescopique, **sur devis** pour une nacelle ou plusieurs arbres.' },
      { t: 'L’échenillage en tenue complète', x: 'Notre technicien travaille en combinaison, gants, masque et lunettes. Il sectionne la branche porteuse ou décroche le nid, qu’il détruit ensuite de manière sécurisée, sans dispersion de poils. Le pin se traite plutôt l’hiver, avant la procession ; le chêne, au printemps ou en été.' },
      { t: 'Le collier et les phéromones', x: 'Quand un nid de pin échappe à la perche, un **écopiège** ceinture le tronc et canalise les chenilles descendantes vers un sac de terre. En été, les papillons mâles se font prendre dans des **pièges à phéromones**, et les pontes diminuent.' },
      { t: 'Suivi et garantie', x: 'Nous laissons un calendrier de l’année à venir, des conseils de nichoirs et d’essences. Garantie du **traitement** : **1 an** ; le syndic ou le bailleur qui la réclame reçoit une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Noiseau (94880) : cinq cas entre forêt et plaine',
    cas: [
      { t: 'Des nids dans un pin face aux champs', x: 'En décembre, plusieurs boules blanches dans un pin dont la cime domine les cultures. Les chenilles hivernent au nid : bonne période pour le traitement. Décrochage à la perche et destruction, puis écopiège en février pour le nid resté trop haut. Pour un nid perché, **149 € TTC** ; au-delà, devis gratuit.' },
      { t: 'Une procession sur une allée des lotissements', x: 'En mars, une file traverse l’allée vers le potager. Rentrez enfants et chiens, ne l’écrasez pas, ne la déplacez pas, photographiez-la de loin. Nous retrouvons ensuite le pin d’origine pour retirer les nids restants et poser un écopiège pour l’hiver suivant. Le coin de terre où la colonie s’est enfouie reste à éviter.' },
      { t: 'Un chêne couvert de plaques soyeuses, côté bois', x: 'En juin, un chêne au fond d’une parcelle tournée vers la lisière porte des nids sur son tronc. Ils se retirent au printemps ou en été, à la perche ou à la nacelle selon la hauteur, sur devis pour un grand arbre. Les chênes de la forêt domaniale, eux, ne sont pas de votre ressort : signalez-les à la mairie.' },
      { t: 'Le chien rentré du bois Notre-Dame en bavant', x: '**Urgence** vétérinaire en priorité : gants, aucun frottement, vétérinaire tout de suite ou centre antipoison vétérinaire. Le traitement de l’arbre viendra ensuite, s’il se trouve chez vous.' },
      { t: 'Un pin qui surplombe le parking d’une résidence', x: '**34,1 %** des logements de Noiseau sont des appartements (Insee, 2023). Dans une résidence, un pin des espaces verts porte des nids au-dessus des voitures et du cheminement piéton. Un habitant alerte le syndic, cliché daté à l’appui ; celui-ci nous commande l’**élimination des nids** et classe ensuite notre attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Noiseau : État, commune, propriétaire ou syndic, qui fait traiter ?',
    paras: [
      'Classées en 2022 parmi les espèces dont la prolifération menace la santé humaine (**décret n° 2022-686 du 25 avril 2022**, article D. 1338-1 du code de la santé publique), les processionnaires du pin et du chêne relèvent de deux autorités : le **préfet** arrête les mesures de lutte dans le département (article R. 1338-4), le **maire** veille à leur application sur la commune (article R. 1338-8). L’ARS précise l’esprit du texte : ces insectes sont indigènes, il s’agit de réduire le risque sanitaire, non de les éliminer.',
      'Le bois Notre-Dame appartient à l’État, comme toute forêt domaniale : aucun riverain, ni même la commune, n’a à y décrocher de nids. Les arbres de voirie, de l’école publique et des espaces communaux relèvent de la mairie et de ses agents. Pour les arbres privés, l’ARS renvoie vers une entreprise spécialisée : avec **65,7 %** de maisons (Insee, 2023), c’est en règle générale au propriétaire du jardin de commander et de régler le **traitement**.',
      'Dans les résidences, le **syndic** décide pour les arbres des parties communes, le bailleur pour son patrimoine. Une partie du parc du château d’Ormesson s’étend sur Noiseau : propriété privée, elle relève de ses propriétaires. À **Fresnes**, un arrêté municipal du 30 juin 2026 (n° 2026-206) impose surveillance régulière et recours à une entreprise spécialisée en cas d’infestation à risque ; pour Noiseau, renseignez-vous en mairie.',
    ],
  },
  faq: [
    { q: 'À Noiseau, quel tarif pour décrocher un nid de processionnaires ?', a: 'Comptez **dès 89 € TTC** pour un nid accessible et **149 € TTC** pour un nid en hauteur, retiré à la perche télescopique. Nacelle, nids multiples ou résidence : **devis gratuit** sur photo, avant tout déplacement ([nos tarifs détaillés](/tarifs/chenilles-processionnaires)).' },
    { q: 'Ma maison est proche de la lisière du bois Notre-Dame : dois-je m’attendre à des nids ?', a: 'Pas chaque année, mais le risque existe : les processionnaires recherchent les lisières, et les poils du chêne voyagent loin. Faites le tour de vos pins en décembre et de vos chênes à partir d’avril : un nid vu tôt se retire avant les processions.' },
    { q: 'Qui retire les nids dans le bois Notre-Dame, côté Noiseau ?', a: 'Pas les riverains : c’est une forêt domaniale, qui appartient à l’État. Signalez un nid gênant au bord d’un chemin à la mairie de Noiseau ; la plateforme nationale de signalement, que relaie l’ARS Île-de-France, accepte aussi votre déclaration.' },
    { q: 'Les maisons au bord des champs, route de La Queue-en-Brie, sont-elles concernées ?', a: 'Oui, si elles ont un pin : devant un espace dégagé, un arbre isolé forme la silhouette que visent les papillons du pin en été (Département de la santé des forêts). Inspectez sa ramure l’hiver, quand les nids sont formés.' },
    { q: 'J’habite un lotissement des années 1920, à la Haute Borne : que surveiller ?', a: 'Les pins et les cèdres l’hiver, les chênes au printemps. Dans ces rues de haies et de murets, un nid se cache derrière la clôture : faites le tour par le jardin, et prévenez le voisin si l’arbre est chez lui.' },
    { q: 'La partie du parc du château d’Ormesson située à Noiseau peut-elle envoyer des chenilles chez moi ?', a: 'Les papillons issus d’un grand parc peuvent pondre alentour : une femelle du pin parcourt parfois quelques kilomètres pour trouver un arbre. Le parc est une propriété privée ; un nid visible chez lui se signale à ses gestionnaires, et le traitement de vos propres arbres reste à votre charge.' },
    { q: 'Mon enfant va à l’école de Noiseau : que faire si un nid est dans la cour ?', a: 'L’école publique dépend de la commune. Signalez-le à la direction puis à la mairie, cliché à l’appui. Rappelez à votre enfant de ne rien ramasser, même mort, et de garder ses mains loin des yeux après la récréation.' },
    { q: 'Mon collégien prend le bus pour le collège du Parc à Sucy : des précautions au printemps ?', a: 'Aux arrêts plantés d’arbres, qu’il évite de s’adosser à un tronc couvert de soie ou de toucher une file au sol ; une procession se contourne largement. S’il a été exposé : douche, cheveux rincés, vêtements lavés aussitôt (Santé.fr).' },
    { q: 'Le Morbras et le ru de la Fontaine de Villiers attirent-ils les chenilles ?', a: 'L’eau, non : seuls comptent les arbres hôtes. Un chêne ou un pin de berge peut porter des nids comme tout arbre exposé. Au bord du ruisseau, regardez les troncs d’avril à juillet et ne vous installez pas sous un arbre aux plaques soyeuses.' },
    { q: 'Fidèle à la tradition jardinière des lotissements, je cultive un potager près d’un pin à nids : que faire ?', a: 'L’ARS Île-de-France demande de bien laver fruits et légumes du jardin près d’un arbre infesté et de ne pas y faire sécher de linge. Récoltez avec des gants au printemps, puis faites retirer les nids, source des poils.' },
    { q: 'L’IGN ne recense aucune forêt de pins à Noiseau : la processionnaire du pin peut-elle y vivre ?', a: 'Oui : un pin isolé lui suffit. Wikipédia signale sa progression vers le nord depuis les années soixante, Île-de-France comprise, et une dispersion jusqu’à 5 à 6 km en milieu ouvert. Les pins des jardins sont donc à surveiller.' },
    { q: 'Le nom de Noiseau a-t-il un lien avec les arbres ?', a: 'Oui, d’après Wikipédia : Nocetus, attesté en 811, vient du latin Nucetum, un lieu planté de noyers, et Noiseau signifie « le petit Noisy ». Le noyer n’intéresse pas les processionnaires, qui s’en tiennent aux pins, aux cèdres et aux chênes.' },
    { q: 'Les chenilles du chêne descendent-elles au sol comme celles du pin ?', a: 'Non. Selon l’ARS Auvergne-Rhône-Alpes, elles ne s’enterrent pas : leur nymphose a lieu dans le nid, en juin (Wikipédia). Le risque vient des nids et des poils emportés par le vent.' },
    { q: 'Un nid tombé au sol après un coup de vent est-il dangereux ?', a: 'Oui : les poils restent urticants plusieurs mois après le départ des chenilles selon l’ARS Auvergne-Rhône-Alpes, plusieurs années dans les nids selon l’ARS Île-de-France. Ne le ramassez pas, ne le balayez pas : son traitement se fait avec protection.' },
    { q: 'Pourquoi des démangeaisons alors que je n’ai touché aucune chenille ?', a: 'Parce que les soies, portées par le vent, agissent sans contact direct (Santé.fr). Une réaction cutanée peut apparaître dans les 8 heures, une conjonctivite en 1 à 4 heures. Douche et vêtements lavés ; en cas de gêne respiratoire, le 15 ou le 112, sinon le centre antipoison au 01 40 05 48 48.' },
    { q: 'Les chevaux et les chats sont-ils aussi exposés ?', a: 'Oui : l’ARS Île-de-France cite chiens, chats et chevaux, avec des lésions sévères de la langue et des muqueuses, jusqu’à la nécrose. Ne laissez pas un animal brouter ou renifler au pied d’un arbre à nids, et manipulez-le avec des gants s’il a été exposé.' },
    { q: 'Quand faut-il poser un écopiège sur un pin ?', a: 'Avant la descente des chenilles, donc à la fin de l’hiver, sur les pins dont un nid reste hors de portée. Le collier canalise les chenilles vers un sac rempli de terre ; il complète le traitement des nids sans le remplacer, car les poils restent dans les nids laissés en place.' },
    { q: 'Les oiseaux peuvent-ils régler le problème à notre place ?', a: 'Ils y contribuent : une mésange mange jusqu’à 500 chenilles par jour, d’après la Ville de Paris, et la charbonnière s’attaque aux chenilles âgées, aux stades L4-L5 (Wikipédia). Mais selon le Département de la santé des forêts, aucune méthode n’empêche une nouvelle pullulation.' },
    { q: 'Intervenez-vous dans les communes qui entourent Noiseau ?', a: 'Oui, et ses trois communes limitrophes ont leur page : [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie), de l’autre côté du ru de la Fontaine de Villiers, [Ormesson-sur-Marne](/chenilles-processionnaires/ormesson-sur-marne), au nord-ouest, par le vieux village et la rue du Général-de-Gaulle, et [La Queue-en-Brie](/chenilles-processionnaires/la-queue-en-brie), vers l’est, par la route des champs.' },
    { q: 'Pouvez-vous intervenir en urgence à Noiseau le week-end ?', a: 'Oui, tous les jours, soirées et dimanches compris. Une file de chenilles devant l’école, un nid suspendu au-dessus de la terrasse où goûtent les enfants : l’**urgence** est réelle. Une photo par WhatsApp ou un appel au 07 68 07 72 19, et le tarif vous est communiqué avant que notre exterminateur ne se mette en route.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_NOI,
    WIKI_FND,
    WIKI_MORBRAS,
    WIKI_EGLISE,
    INSEE_NOI,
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
      titre: 'Chenilles processionnaires à Noiseau (94880) : sept points pour les riverains du bois',
      points: [
        '**Deux saisons à risque** d’après l’ARS Île-de-France : janvier-mai pour le pin, avril-juillet pour le chêne.',
        '**122 hectares de bois Notre-Dame** sur la commune ; aucune forêt de pins recensée par l’IGN, des pins isolés dans les jardins.',
        '**Lisières, bords de champs, berges du Morbras** : là où les nids se concentrent.',
        '**Nid accessible dès 89 € TTC**, **149 € TTC** à la perche, devis pour le reste ([prix des interventions](/tarifs/chenilles-processionnaires)).',
        '**Aucun insecticide** : nids décrochés, colliers, phéromones et nichoirs.',
        '**Qui paie ?** L’État pour le bois, la commune pour ses arbres publics, le propriétaire, le syndic ou le bailleur pour le reste.',
        '**Un an de garantie**, chiffrage offert sur photo, intervention rapide tous les jours.',
      ],
    },
    barometre: 'Toutes les données de cette page ont une source publique, citée en bas : ARS Île-de-France et Auvergne-Rhône-Alpes, Santé.fr, Département de la santé des forêts, Ville de Paris, IGN, Insee. Les étapes de la vie d’une colonie et leurs risques : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Un chantier filmé sert de référence : à Versailles, nos techniciens ont décroché à la perche télescopique les nids d’un pin, puis ceux de cèdres, sans recourir à la nacelle. L’espèce du pin, de la ponte à l’enfouissement : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Retrait des nids, écopièges, pièges à phéromones : nos méthodes contre les chenilles processionnaires à Noiseau',
      intro: 'Un pin face aux champs, un chêne en lisière, un grand arbre du vieux village : chacun appelle un traitement différent, avec sa saison et son matériel.',
      items: [
        { t: 'L’élimination des nids', x: 'Décrochés à la main ou à la perche télescopique, les nids sont détruits de façon sécurisée, sans libérer de poils. L’échenillage du pin se fait l’hiver, de préférence après une nuit fraîche (Wikipédia) ; les nids du chêne, en fin de printemps ou début d’été (Ville de Paris).' },
        { t: 'L’écopiège', x: 'Une collerette autour du tronc dirige les chenilles qui descendent vers un sac rempli de terre. Nous la posons en fin d’hiver sur les pins dont un nid reste inaccessible.' },
        { t: 'Les pièges à phéromones', x: 'Accrochés près des pins en août (ARS Auvergne-Rhône-Alpes), ils piègent les papillons mâles et freinent les pontes.' },
        { t: 'Nichoirs et gîtes', x: 'Mésanges pour les chenilles, chauves-souris pour les papillons : un complément au retrait des nids ([traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention)).' },
        { t: 'Hors de nos prestations', x: 'Le Bacillus thuringiensis, produit phytosanitaire appliqué sur les jeunes chenilles : il existe, nous ne le proposons pas.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons d’appeler notre société de lutte contre les chenilles processionnaires à Noiseau',
      items: [
        { t: 'Un prix annoncé d’avance', x: 'À partir de 89 € TTC pour un nid accessible, 149 € TTC pour un nid perché, devis offert sur photo sinon.' },
        { t: 'Une espèce identifiée', x: 'Pin ou chêne : le diagnostic précède le choix de la saison et de l’outil.' },
        { t: 'Des poils qui restent dans le nid', x: 'Chaque nid est détruit de façon sécurisée, jamais secoué au-dessus du jardin.' },
        { t: 'Une équipe protégée', x: 'Combinaison, gants, masque et lunettes à chaque intervention.' },
        { t: 'La saison suivante préparée', x: 'Calendrier, colliers, phéromones et conseils de nichoirs.' },
        { t: 'Une base à 9,6 km', x: 'De Saint-Maurice, nous rejoignons Noiseau rapidement, week-end compris.' },
      ],
    },
    attente: {
      titre: 'Chenilles processionnaires repérées à Noiseau : les bons gestes avant notre passage',
      faire: [
        'Prendre le nid en photo **de loin**, depuis le sol.',
        'Garder **petits et animaux** loin du tronc.',
        'Rentrer le **linge** étendu dans le jardin.',
        'Rincer les **récoltes du potager** voisin.',
        'Laver à plus de 60 °C les **habits** portés sous l’arbre.',
      ],
      eviter: [
        '**Écraser ou déplacer** une file de chenilles.',
        'Viser un nid avec un **jet d’eau** ou une pierre.',
        'Manipuler chenilles, nids ou cocons, **même morts**.',
        'Se toucher les **yeux** après le jardinage.',
        'Laisser le chien **approcher** d’une procession.',
      ],
      note: 'Le retrait d’un nid de chêne plaqué sur un tronc est expliqué dans [notre article sur le retrait manuel d’un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    },
    tarifsIntro: 'À Noiseau, le prix du traitement dépend de l’arbre, du nombre de nids et de leur hauteur. Il est donné sur photo, avant de venir.',
    garantie: {
      titre: 'De nouveaux nids à Noiseau dans l’année ? Notre garantie vous couvre',
      paras: [
        'Un nouveau nid peut venir d’une femelle arrivée d’ailleurs, puisqu’elle parcourt parfois quelques kilomètres : nous en cherchons d’abord l’origine.',
        'Pendant **un an**, si les arbres traités portent à nouveau des nids, nous revenons constater et intervenir, selon les conditions du devis.',
      ],
    },
    pros: {
      titre: 'Résidences, bailleurs, grands terrains : planifier le traitement des chenilles processionnaires à Noiseau',
      intro: 'Un tiers environ des logements noiséens sont des appartements (34,1 %, Insee 2023). Pour leurs gestionnaires et pour les terrains professionnels, un calendrier annuel.',
      items: [
        { t: 'Copropriétés', x: 'Liste des arbres communs à traiter, prix arbre par arbre, attestation à chaque visite.' },
        { t: 'Bailleurs', x: 'Échenillage des espaces verts, attestation d’intervention transmise au gestionnaire.' },
        { t: 'Grandes propriétés et terrains d’activité', x: 'Arbres de cour et haies arborées suivis sur l’année, perche ou nacelle selon la hauteur.' },
        { t: 'Établissements privés recevant des enfants', x: 'Passage avant la saison urticante, hors présence des enfants, cours en priorité.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des chenilles processionnaires à Noiseau : un geste par saison',
      items: [
        { t: 'L’hiver, le recensement', x: 'Nids formés, branches nues des feuillus voisins : le bon moment pour compter.' },
        { t: 'La fin de l’hiver, le collier', x: 'Il arrête les colonies restées hors d’atteinte.' },
        { t: 'L’été, les phéromones', x: 'Moins de mâles, moins d’accouplements.' },
        { t: 'L’automne, les nichoirs', x: 'Posés avant le printemps, ils retiennent les mésanges.' },
        { t: 'À chaque plantation, l’essence', x: 'Près d’une terrasse ou d’un potager, un arbre que les processionnaires délaissent.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Noiseau (94880) : intervention rapide 7j/7',
      paras: [
        'Chenilles en file le long de l’école, nid au-dessus d’un bac à sable, chien revenu du bois la langue enflée : chaque fois, c’est une **urgence**. Si quelqu’un peine à respirer, composez le 15 ou le 112 ; si c’est l’animal, filez chez le vétérinaire.',
        'Côté arbre : une photo envoyée sur WhatsApp ou un appel au **07 68 07 72 19**. Le chiffrage de notre **société de lutte contre les chenilles processionnaires** se fait sur image ; notre **exterminateur de chenilles processionnaires** vient ensuite de Saint-Maurice, perche, colliers et équipement de protection à bord.',
      ],
    },
    mairieNote: 'À Noiseau, un nid sur un arbre de voirie, de l’école publique ou d’un espace communal se signale à la **mairie**. Pour le bois Notre-Dame, forêt de l’État, vous pouvez aussi utiliser la plateforme nationale de signalement relayée par l’ARS Île-de-France.',
  },
}
export default fiche
