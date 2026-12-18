// Cafards à Fontenay-sous-Bois (94120) : page refondue le 18/12/2026, écrite pour la ville.
// Faits sur la ville : geo.api.gouv.fr (Insee) et Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/fontenay-sous-bois.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94033', 'Fontenay-sous-Bois')
const WIKI_FSB = wiki('Fontenay-sous-Bois', 'sources, carrières, quartiers, logement, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Tours des Larris, bureaux et hôtels du Val de Fontenay, commerces du marché Moreau-David, pavillons des coteaux posés sur d’anciennes carrières : à Fontenay-sous-Bois, le cafard change avec le quartier. Nous identifions la blatte, trouvons son refuge, puis nous la traitons au gel ou en pulvérisation ciblée.',
  societe: {
    titre: 'Société de désinsectisation à Fontenay-sous-Bois (94120) : une colline, deux visages, deux cafards',
    paras: [
      'Fontenay-sous-Bois réunit **53 757 habitants** sur **5,56 km²** (Insee), soit près de **9 700 habitants au km²**. La ville est posée sur la pointe du **plateau de Belleville** : d’un côté, des pentes qui descendent vers le **bois de Vincennes** ; de l’autre, le **Val de Fontenay**, bâti dans les années 1970 et 1980 sur d’anciennes terres agricoles. D’après Wikipédia, **75,7 %** des logements sont des appartements et **23,5 %** des maisons. Cette double nature décide du cafard que l’on rencontre chez vous.',
      'Dans les immeubles, c’est presque toujours la **blatte germanique**, petite et brun clair, qui s’installe autour des cuisines chauffées. Dans les maisons du coteau, dont les caves reposent sur un sol d’**argile**, de **sources** anciennes et parfois d’**anciennes carrières**, on croise davantage la **blatte orientale**, grosse et sombre, venue des canalisations. Notre **société de désinsectisation** ne pose donc jamais un produit au hasard : nous regardons d’abord l’insecte, puis le bâtiment.',
      'Nos techniciens viennent de **Saint-Maurice**, de l’autre côté du bois de Vincennes, et passent à Fontenay toute la semaine, soirs et week-ends compris. Sur la commune, nous intervenons aussi contre les rongeurs, les punaises de lit et les puces : [dératisation à Fontenay-sous-Bois](/deratisation/fontenay-sous-bois), [punaises de lit à Fontenay-sous-Bois](/punaises-de-lit/fontenay-sous-bois), [souris à Fontenay-sous-Bois](/souris/fontenay-sous-bois), [puces à Fontenay-sous-Bois](/puces/fontenay-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '75,7 %', texte: 'des logements fontenaysiens sont des appartements (Wikipédia, données 2021) : des cuisines superposées, des colonnes d’eau partagées, le terrain favori de la blatte germanique.', source: WIKI_FSB },
    { valeur: '10 %', texte: 'du territoire communal repose sur d’anciennes carrières de gypse et de calcaire, exploitées jusqu’en 1928 (Wikipédia). Sous les maisons du coteau, caves et sous-sols restent frais et humides.', source: WIKI_FSB },
    { valeur: '30 jours', texte: 'à peu près : le temps que mettent à éclore les œufs (une trentaine par capsule) d’une blatte germanique. Les jeunes qui naissent après un premier passage expliquent les récidives.', source: WIKI_GERMANIQUE },
    { valeur: '18 à 29 mm', texte: 'pour la blatte orientale, marron foncé à noire et luisante : celle des caves, des égouts et des canalisations, que l’on rencontre surtout dans les maisons anciennes.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Cafards à Fontenay-sous-Bois : ce que nous cherchons, quartier par quartier',
    intro: 'Wikipédia décrit une ville faite de quartiers juxtaposés autour d’une colline : **Fontenay-Bois**, le **Plateau**, le **village**, les **Rigollots**, les **Larris**, le **Val**. Une tour des Larris et un pavillon au bout d’un sentier ne cachent pas leurs blattes aux mêmes endroits. Voici, secteur par secteur, où porte notre recherche.',
    zones: [
      {
        nom: 'Le village, la mairie et le marché Moreau-David',
        texte: 'Le vieux Fontenay s’organise autour de la **mairie**, bâtie à l’emplacement de l’ancien château seigneurial, de l’église et du **marché Moreau-David**. Les commerces de bouche y sont nombreux, et un marché brasse chaque semaine cagettes, cartons et déchets alimentaires. Pour une boulangerie, une épicerie ou un traiteur, nous examinons la **réserve**, les moteurs de vitrines réfrigérées et le local à déchets, et nous traitons en dehors des heures d’ouverture.',
        photo: photoVille('fontenay-sous-bois', 'marche-moreau-david.jpg', 'Le marché Moreau-David à Fontenay-sous-Bois', 'Le **marché Moreau-David** : autour d’un marché, les cartons de livraison sont le premier moyen de transport des blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Moreau_David_Fontenay_Bois_1.jpg'),
      },
      {
        nom: 'Les Larris, la « ville verticale »',
        texte: 'Le grand ensemble des **Larris**, que Wikipédia qualifie de ville verticale, superpose des dizaines de cuisines le long des mêmes **colonnes techniques**. Une colonie de blattes germaniques peut y monter ou descendre d’un étage à l’autre par les passages de tuyaux. Nous traitons votre appartement, nous repérons les ouvertures autour des canalisations et nous remettons un constat écrit : il permet de demander au bailleur une action sur toute la colonne.',
        photo: photoVille('fontenay-sous-bois', 'quartier-des-larris.jpg', 'Le quartier des Larris vu depuis l’avenue Victor-Hugo à Fontenay-sous-Bois', 'Les **Larris** depuis l’avenue Victor-Hugo : en immeuble haut, un traitement isolé tient rarement si la colonne reste infestée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Larris_depuis_Avenue_Victor_Hugo_Fontenay_Bois_4.jpg'),
      },
      {
        nom: 'Fontenay-Bois et la gare du RER A',
        texte: 'À l’ouest, la gare de **Fontenay-sous-Bois**, sur la branche du RER A, dessert un secteur de maisons bourgeoises et de petits immeubles qui descendent vers le **bois de Vincennes**. Ici, le problème vient souvent d’une cuisine refaite où l’électroménager encastré cache un refuge tiède, ou d’une salle de bains de rez-de-jardin dont le siphon de sol a séché. Nous démontons les plinthes de meubles et contrôlons chaque évacuation.',
        photo: photoVille('fontenay-sous-bois', 'gare-fontenay-sous-bois.jpg', 'Les voies et les quais de la gare de Fontenay-sous-Bois', 'La **gare de Fontenay-sous-Bois** (RER A) : dans les maisons voisines, siphons secs et cuisines encastrées sont nos premiers points de contrôle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Fontenay_Bois_-_Fontenay-sous-Bois_(FR94)_-_2023-02-23_-_1.jpg'),
      },
      {
        nom: 'Les pavillons et les sentiers du coteau',
        texte: 'Fontenay a gardé ses **sentiers**, ces passages étroits entre deux murs de jardin, et tout un tissu de **pavillons** avec cave ou sous-sol. Sous une partie de la ville, le sol a été creusé par les carrières de gypse et de calcaire. Caves fraîches, regards, vieux tuyaux en fonte : c’est le domaine de la **blatte orientale**. Nous traitons le sous-sol et les pièces d’eau, et nous indiquons les ouvertures à refermer autour des canalisations.',
        photo: photoVille('fontenay-sous-bois', 'sentier-du-noyer-baril.jpg', 'Le sentier du Noyer-Baril entre deux murs à Fontenay-sous-Bois', 'Le **sentier du Noyer-Baril**, entre deux murs : derrière, des maisons avec cave, où la blatte orientale remonte des canalisations.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Noyer_Baril_-_Fontenay-sous-Bois_(FR94)_-_2025-01-26_-_1.jpg'),
      },
      {
        nom: 'Les Rosettes et les rues des anciens ruisseaux',
        texte: 'Le nom de la ville vient de ses **sources**. Le ruisseau des Rosettes coulait entre la rue Roublot, la rue Gambetta et la rue Jules-Ferry, et la rue du Ruisseau en garde la mémoire. Les sources ont disparu avec l’assainissement, mais la pente et l’argile maintiennent souvent une humidité de sous-sol. Dans les caves et les locaux de rez-de-chaussée de ce secteur, nous vérifions les **regards** et les évacuations avant tout traitement.',
        photo: photoVille('fontenay-sous-bois', 'fontaine-des-rosettes.jpg', 'La fontaine des Rosettes à Fontenay-sous-Bois', 'La **fontaine des Rosettes**, souvenir d’une ville de sources : l’humidité du sous-sol attire la blatte orientale vers les caves.', 'Bruno Barral', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fontaine_des_Rosettes_Fontenay.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Fontenay-sous-Bois ? Les 4 photos pour le reconnaître',
    intro: 'Dans un appartement des Larris, on trouve rarement le même insecte que dans la cave d’un pavillon du coteau. Comparez ce que vous voyez avec ces quatre photos ; en cas de doute, une photo envoyée sur WhatsApp nous suffit pour trancher.',
    items: [
      {
        nom: 'La blatte germanique, petite et brun clair',
        texte: 'Elle mesure **13 à 16 mm**, porte **deux bandes sombres** sur le dessus du thorax et ne sort pas des bâtiments. Elle choisit les recoins tièdes et humides : moteur du réfrigérateur, arrière du four, meuble sous l’évier, coffrage de baignoire. C’est l’espèce de la plupart des appartements fontenaysiens, et celle dont le **gel appât** vient le mieux à bout.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : la plus fréquente dans les immeubles de Fontenay, des Larris au Val.' },
      },
      {
        nom: 'La blatte orientale, le gros cafard sombre',
        texte: 'Bien plus massive (**18 à 29 mm**), d’un brun presque noir et brillant, elle avance sans hâte et reste incapable de voler. Caves, égouts et réseaux d’évacuation sont son territoire ; elle s’invite dans la maison par une bonde asséchée ou l’interstice laissé autour d’une conduite. Sous un pavillon du coteau, c’est souvent elle ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, adulte noir et jeunes brun-rouge : l’espèce des caves et des sous-sols humides.' },
      },
      {
        nom: 'L’oothèque, l’étui à œufs',
        texte: 'Petit étui brun d’**environ 6 mm**, en forme de haricot : la blatte germanique le promène fixé à l’arrière de son corps jusqu’aux derniers jours de l’incubation. On y compte de **18 à 50 œufs**, une trentaine le plus souvent. L’orientale abandonne le sien, plus pauvre (12 à 18 œufs), à proximité d’un garde-manger. En découvrir un dans un placard prouve que les naissances ont lieu chez vous.',
        photo: { ...PH_OOTHEQUE, legende: 'La **capsule d’œufs** accrochée à une femelle de blatte germanique, juste avant l’éclosion.' },
      },
      {
        nom: 'Les jeunes, de quelques millimètres',
        texte: 'À la sortie de l’oothèque, les jeunes mesurent **environ 3 mm**. Ils sont sombres, n’ont pas d’ailes et passent pour des fourmis ou de petits scarabées. Si vous voyez à la fois des tout petits et des moyens, plusieurs générations vivent déjà chez vous ([ces insectes qu’on prend pour des cafards](/blog/insectes-qui-ressemblent-aux-cafards)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : sombres et sans ailes, le signe d’une colonie qui grandit.' },
      },
    ],
  },
  local: {
    titre: 'Fontenay-sous-Bois au quotidien : sous-sol humide, hôtels du Val et immeubles chauffés',
    paras: [
      'Le sous-sol fontenaysien explique beaucoup de choses. D’après Wikipédia, les couches d’**argile imperméable** qui affleurent à flanc de coteau ont fait naître les nombreuses sources qui ont donné son nom à la ville, et le nord-est, vers les **Alouettes**, était un marais. Les sources ont disparu, l’humidité des caves est souvent restée. Or la blatte orientale recherche justement la fraîcheur humide des sous-sols et des réseaux : dans ce cas, le traitement commence par la cave, pas par la cuisine.',
      'Le **Val de Fontenay**, premier pôle tertiaire de l’Est parisien, rassemble bureaux, centre commercial régional et, selon Wikipédia, un nombre élevé d’**hôtels** pour tous les budgets, le quartier servant d’étape entre Paris et Marne-la-Vallée. Restaurants d’entreprise, cuisines d’hôtel, offices de traiteur : ce sont des lieux chauffés en permanence, où les livraisons se succèdent. Un carton de marchandises posé dans une réserve suffit à introduire une femelle porteuse d’oothèque.',
      'Dans les résidences chauffées, la blatte germanique se reproduit toute l’année : son développement ralentit presque jusqu’à l’arrêt sous **15 °C**, une température que n’atteint jamais une cuisine d’immeuble en hiver ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)). Attendre le froid ne sert donc à rien. Au contraire, les quelques semaines d’hésitation laissent le temps à plusieurs oothèques d’éclore.',
      'Fontenay est traversée par le **RER A** (gare de Fontenay-sous-Bois à l’ouest, Val de Fontenay à l’est) et longée par l’**A86**. Beaucoup d’habitants arrivent ou repartent chaque année, avec cartons, meubles et appareils ménagers. Le cafard ne s’accroche pas aux vêtements, en revanche il raffole des cartons et de l’électroménager d’occasion : un micro-ondes récupéré ou un réfrigérateur acheté entre particuliers se contrôle à la lampe, grille du moteur comprise, avant d’entrer dans la cuisine.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Fontenay-sous-Bois (94120) : 4 étapes, du devis au contrôle',
    etapes: [
      { t: 'Le prix sur photo', x: 'Photographiez un cafard, des déjections ou une oothèque et envoyez-les sur WhatsApp. Nous reconnaissons l’espèce et annonçons le tarif avant de nous déplacer : **dès 120 € TTC** pour un T1 ou un T2, sur devis gratuit au-delà ([le détail des prix](/tarifs/cafards)).' },
      { t: 'L’inspection', x: 'Le technicien examine à la lampe les moteurs d’appareils, le meuble sous l’évier, les charnières, les coffrages et les passages de tuyaux. Dans un pavillon du coteau, il descend aussi à la **cave** et contrôle les regards et les siphons ; dans une tour, il cherche les ouvertures vers la colonne.' },
      { t: 'Le traitement adapté', x: 'Gouttes de **gel appât** professionnel dans les zones de passage, puis, quand la colonie est nombreuse, un technicien **Certibiocide** complète par un insecticide professionnel pulvérisé de façon localisée, loin des plans de travail. Près des aliments, joints et recoins passent à la **vapeur sèche**, sans produit.' },
      { t: 'Le suivi', x: 'Les jeunes qui sortent des oothèques après notre passage expliquent la plupart des récidives : un retour de contrôle a lieu selon ce que prévoit le devis. Une **attestation** vous est remise, et les pièces traitées restent couvertes **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Fontenay-sous-Bois (94120) : les situations les plus fréquentes',
    cas: [
      { t: 'La cuisine d’un appartement aux Larris', x: 'Le locataire a déjà vidé deux bombes, et les blattes réapparaissent après une semaine. Elles vivent dans le coffrage de la colonne et passent d’un logement à l’autre. Le gel est posé chez lui, chaque passage de tuyau à reboucher est noté, et un compte rendu écrit lui permet de réclamer au bailleur un traitement de toute la colonne.' },
      { t: 'Le pavillon avec cave sur le coteau', x: 'De gros cafards noirs, lents, aperçus le soir dans la buanderie ou la salle d’eau du sous-sol : c’est la blatte orientale. Le sous-sol, le local de chaudière et la salle d’eau sont traités ; ensuite, nous passons en revue les **siphons** oubliés, qui sèchent et laissent passer les blattes des canalisations ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'L’hôtel ou le restaurant d’entreprise du Val de Fontenay', x: 'Offices, plonges, chambres froides, chariots de service : une cuisine collective reste chaude et humide en continu. Nos passages ont lieu entre deux services, et un **calendrier de visites** est tenu à jour dans un registre, comme l’exige la réglementation européenne sur l’hygiène alimentaire ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le commerce près du marché Moreau-David', x: 'Des blattes dans la réserve d’une épicerie ou sous le comptoir d’une boulangerie, arrivées avec les cartons de livraison. Nous traitons la réserve, les moteurs de vitrines et le local à déchets, et nous apprenons au personnel à contrôler les colis dès leur réception.' },
      { t: 'L’appartement qu’on vient de louer', x: 'Les cafards apparaissent dès la première semaine, avant même d’avoir déballé les cartons. L’infestation était souvent là avant votre arrivée. Photographiez, datez, écrivez au propriétaire : la loi l’oblige à louer un logement exempt de nuisibles, et notre attestation sert de preuve ([qui paie les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Fontenay-sous-Bois : locataire, propriétaire ou bailleur, qui règle la facture ?',
    paras: [
      'Un propriétaire qui loue doit livrer un logement **exempt de toute infestation d’espèces nuisibles et parasites** : c’est l’article 6 de la loi du 6 juillet 1989. Des blattes déjà là le jour de la remise des clés, ou repérées dans la foulée, sont donc à sa charge en principe. Gardez une trace écrite, avec des clichés datés.',
      'Une fois le bail bien entamé, une infestation limitée à votre logement et liée à son usage reste en général à votre charge. Lorsque l’infestation déborde sur plusieurs appartements ou part des **parties communes** (caves, locaux à poubelles, gaines), l’organisation revient au **bailleur** ou au **syndic**. Le coût de cette désinsectisation collective figure parmi les **charges récupérables** que le bailleur peut répercuter sur les locataires (service-public.fr).',
      'À Fontenay, où la loi SRU impose au moins **25 %** de logements sociaux, de nombreux locataires dépendent d’un bailleur pour les traitements d’immeuble. Le plus efficace reste d’alerter ensemble le gestionnaire et les voisins du même escalier : un passage coordonné sur une colonne entière réussit là où des traitements isolés échouent. Notre attestation décrit ce qui a été fait, pièce par pièce, et les accès repérés.',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des cafards à Fontenay-sous-Bois ?', a: 'Un T1 ou un T2 se traite **dès 120 € TTC**. Maison avec cave, grand appartement, boutique ou cuisine professionnelle : nous chiffrons gratuitement sur photo ou au téléphone. Ce prix vous est connu avant notre arrivée ([nos tarifs cafards](/tarifs/cafards)).' },
    { q: 'Pouvez-vous venir en urgence à Fontenay-sous-Bois un soir ou un dimanche ?', a: 'C’est possible tous les jours, dimanche inclus, et le soir aussi : une urgence de fin de semaine se facture comme un mardi matin. Pour un commerce ou un restaurant, nous choisissons un créneau avant l’ouverture ou après la fermeture.' },
    { q: 'J’habite aux Larris : pourquoi les cafards reviennent-ils malgré mes produits ?', a: 'Dans un immeuble haut, les blattes circulent par les coffrages et les passages de canalisations qui relient les cuisines. Tant qu’un logement voisin reste infesté, elles reviennent. La solution passe par trois actions : traiter chez vous, colmater autour des conduites, et obtenir du bailleur une intervention sur toute la colonne.' },
    { q: 'Ma maison du coteau a une cave humide : est-ce pour cela que j’ai de gros cafards noirs ?', a: 'Très probablement. Le sous-sol de Fontenay, fait d’argile et d’anciennes sources, garde souvent des caves fraîches et humides, ce que recherche la **blatte orientale**. Elle remonte des canalisations par un siphon sec ou un joint abîmé. Nous traitons la cave et les pièces d’eau, puis indiquons ce qu’il faut reboucher.' },
    { q: 'Les anciennes carrières sous Fontenay favorisent-elles les cafards ?', a: 'Elles ne créent pas de cafards, mais elles expliquent des caves profondes et des sous-sols parfois humides sur une partie de la ville (10 % du territoire, d’après Wikipédia). La blatte orientale apprécie ces lieux frais. Une cave sèche, rangée et sans cartons au sol est beaucoup moins accueillante.' },
    { q: 'Traitez-vous les hôtels et les restaurants d’entreprise du Val de Fontenay ?', a: 'Oui. Hôtels, restaurants d’entreprise et traiteurs du quartier peuvent compter sur des passages calés en dehors du service, un plan écrit, un registre tenu à jour et un document à montrer aux inspecteurs. Tout exploitant alimentaire y est tenu par le droit européen (règlement 852/2004).' },
    { q: 'Mon commerce est près du marché Moreau-David : comment éviter que les cafards reviennent ?', a: 'En contrôlant chaque livraison avant de la ranger, en ne gardant aucun carton dans la réserve, en fermant le local à déchets et en nettoyant sous les vitrines réfrigérées. Après notre traitement, un suivi régulier permet de repérer très tôt une nouvelle arrivée de blattes.' },
    { q: 'Je loge près de la gare RER de Fontenay-sous-Bois, dans un rez-de-jardin : par où entrent les cafards ?', a: 'Souvent par les **évacuations** : siphon de sol d’une buanderie peu utilisée, douche d’appoint, ou trou autour d’un tuyau qui traverse la dalle. Faites couler de l’eau une fois par semaine dans les siphons oubliés et bouchez les passages de canalisations avec un mastic adapté.' },
    { q: 'Les cafards du bois de Vincennes peuvent-ils entrer chez moi ?', a: 'Le cafard des appartements, la blatte germanique, ne quitte jamais l’abri des murs : elle arrive avec des cartons, des meubles ou depuis un logement voisin, pas depuis le bois. Un insecte sombre trouvé près d’une porte-fenêtre n’est d’ailleurs pas toujours un cafard. Envoyez une photo : nous vous dirons s’il faut traiter.' },
    { q: 'Petit cafard brun clair ou gros cafard noir : le traitement est-il le même ?', a: 'Non. Contre la **blatte germanique**, petite et claire, le gel fait l’essentiel du travail autour de l’évier et des appareils. Contre la **blatte orientale**, grande et sombre, on agit plutôt en bas : cave, regards, salle d’eau, puis on condamne ses passages depuis les canalisations.' },
    { q: 'Dois-je quitter mon logement pendant le traitement des cafards ?', a: 'Si nous n’employons que du gel, vous restez chez vous. Une pulvérisation impose en revanche une absence de quelques heures et une bonne aération au retour ; nous insistons sur ce point dans un foyer avec bébé, grossesse ou animaux. Le délai exact figure sur la fiche que vous laisse le technicien.' },
    { q: 'Au bout de combien de temps les cafards disparaissent-ils ?', a: 'Il faut au moins **une semaine** pour constater une vraie diminution avec un appât (université de Californie), et près de trois pour conclure. Croiser encore quelques blattes les premiers soirs n’a rien d’inquiétant : elles viennent justement se nourrir de l’appât.' },
    { q: 'Pourquoi mon gel acheté en magasin n’a-t-il rien donné ?', a: 'Le plus souvent, il était trop éloigné des cachettes, déposé en gros paquets, ou voisin d’une bombe qui l’a rendu repoussant. Nous alternons plusieurs formulations et les déposons au contact des refuges ([pourquoi le gel anti-cafard échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Un fumigène peut-il remplacer votre intervention ?', a: 'Non. La fumée n’atteint ni l’intérieur des moteurs ni le fond des gaines ; elle chasse les blattes vers les logements mitoyens et laisse un dépôt qui dégoûte ensuite les insectes du gel. Si vous en avez déjà utilisé un, prévenez-nous avant le passage pour que nous adaptions le traitement ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Faut-il s’inquiéter pour la santé de la famille ?', a: 'Une blatte qui sort de la poubelle pour traverser le plan de travail y dépose ce qu’elle transporte. Ses crottes et ses mues renferment par ailleurs des **allergènes** reconnus pour aggraver l’asthme, surtout chez les plus jeunes. Une cuisine ou une chambre d’enfant touchées justifient d’agir vite.' },
    { q: 'Une solution sans insecticide existe-t-elle ?', a: 'La **vapeur sèche** en est une : elle tue insectes et capsules d’œufs dans les joints de faïence, sous la cuisinière et dans tout recoin que la buse peut atteindre. Pour une colonie retranchée dans un coffrage ou une cave encombrée, elle montre ses limites, et nous proposons alors un gel posé avec parcimonie.' },
    { q: 'Comment préparer mon appartement avant votre venue ?', a: 'Débarrassez le placard sous l’évier, mettez vaisselle et denrées à l’abri dans des contenants clos, et rendez accessibles l’arrière du frigo et du four. Ne vaporisez rien dans les jours qui précèdent et laissez les plinthes telles quelles la veille : un nettoyage à grande eau effacerait les traces qui guident le technicien.' },
    { q: 'Que couvre votre garantie après un traitement des cafards ?', a: 'Douze mois de couverture : une blatte revue dans une pièce traitée, et nous repassons pour vérifier puis compléter. En contrepartie, nous vous demandons de respecter nos consignes (denrées enfermées, poubelle close, pas d’aérosol sur le gel) et de nous alerter dès les premiers signes.' },
    { q: 'Intervenez-vous aussi autour de Fontenay-sous-Bois ?', a: 'Oui, dans les communes limitrophes du Val-de-Marne et à Paris : [Vincennes](/cafards/vincennes), [Nogent-sur-Marne](/cafards/nogent-sur-marne), [Le Perreux-sur-Marne](/cafards/le-perreux-sur-marne) et le [12e arrondissement de Paris](/cafards/paris-12), de l’autre côté du bois. Nous couvrons tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment demander un devis pour des cafards à Fontenay-sous-Bois ?', a: 'Le plus rapide : une photo sur WhatsApp (l’insecte, ses crottes ou une capsule d’œufs). Vous préférez parler ? Le **07 68 07 72 19** répond aussi. Dans les deux cas, vous recevez un chiffrage écrit qui ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    WIKI_FSB,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Fontenay-sous-Bois (94120) : 7 points à retenir',
      points: [
        '**Tarif** : 120 € TTC minimum pour un T1 ou un T2 ; maisons, commerces et hôtels sur devis gratuit ([les prix](/tarifs/cafards)).',
        '**Deux espèces, deux méthodes** : blatte germanique dans les immeubles, blatte orientale dans les caves humides du coteau.',
        '**Recherche du refuge** avant tout produit : moteurs d’appareils, évier, coffrages, cave, regards.',
        '**Gel appât** en premier, **pulvérisation ciblée** pour une forte infestation, **vapeur sèche** près des aliments.',
        '**Immeuble des Larris** ou résidence : la colonne et les parties communes relèvent du bailleur ou du syndic.',
        '**Professionnels du Val** : suivi, registre et attestation pour les contrôles d’hygiène.',
        '**7j/7**, soirs et week-ends, garantie 1 an, techniciens Certibiocide venus de Saint-Maurice.',
      ],
    },
    barometre: 'Les mesures et les durées citées ici sortent de publications universitaires, d’encyclopédies ou de textes de loi ; aucune n’est une estimation de notre part. Le dossier complet se trouve sur la page [blattes et cafards en Île-de-France](/services/cafards-blattes), et les capsules d’œufs ont leur propre article : [œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    interventionNote: 'Nos photos de cuisines, prises en chantier, sont réunies un peu plus loin. Pour savoir si ce petit insecte sombre est bien un jeune cafard, comparez avec notre article [bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Gel, pulvérisation, vapeur : comment nous traitons les cafards à Fontenay-sous-Bois',
      intro: 'Le studio d’un immeuble du Val, la cave d’un pavillon du coteau et l’office d’un hôtel n’appellent pas la même méthode. Le technicien vous explique son choix sur place, et pourquoi il combine souvent plusieurs techniques.',
      items: [
        { t: 'Le gel appât', x: 'Quelques gouttes sur les chemins empruntés la nuit suffisent : la blatte s’en nourrit, regagne sa cachette et y contamine ses congénères. Pour la blatte germanique, l’université de Californie place les appâts devant les pulvérisations en efficacité.' },
        { t: 'La pulvérisation localisée', x: 'Pour les colonies bien implantées, le technicien **Certibiocide** traite par pulvérisation localisée les fentes de plinthes, les coffrages, la cave et le dos des meubles avec un insecticide professionnel durable. Aucune surface où l’on pose des aliments n’est visée ; le gel prend le relais.' },
        { t: 'La vapeur sèche', x: 'Très chaude et peu mouillante, elle tue blattes et oothèques dans les joints de carrelage, derrière les plaques de cuisson ou dans les recoins d’une réserve, sans aucun produit. Elle convient bien aux cuisines professionnelles et aux familles qui veulent limiter les insecticides.' },
        { t: 'La fermeture des accès', x: 'Trous autour des tuyaux, coffrages ouverts, siphons secs, regards mal fermés : sans fermeture de ces passages, les blattes du voisin ou des canalisations reviennent. Nous les relevons et vous indiquons comment les traiter.' },
        { t: 'Ce que nous déconseillons', x: 'Bombes, diffuseurs et fumigènes vendus en magasin : ils dispersent la colonie dans les murs et chez les voisins, et les blattes se mettent ensuite à éviter le gel. Le problème se déplace sans se régler.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation pour vos cafards à Fontenay-sous-Bois',
      items: [
        { t: 'Le prix annoncé à l’avance', x: 'Sur photo ou par téléphone, avant tout déplacement : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour le reste.' },
        { t: 'L’espèce identifiée', x: 'Germanique en cuisine, orientale en cave : nous savons laquelle vous avez avant de choisir le traitement.' },
        { t: 'Une vraie recherche', x: 'Lampe, miroir, démontage des caches de meubles : nous allons chercher les colonies dans les moteurs, les coffrages et les sous-sols.' },
        { t: 'Des techniciens certifiés', x: 'Chacun détient le **Certibiocide** et n’utilise que des produits homologués, placés hors d’atteinte des petits et des animaux.' },
        { t: 'Des documents utiles', x: 'Attestation détaillée pour votre bailleur, votre syndic ou un contrôle d’hygiène, avec les pièces traitées et les accès relevés.' },
        { t: 'Une équipe toute proche', x: 'Il nous suffit de traverser le bois de Vincennes depuis Saint-Maurice : un contrôle à Fontenay se cale facilement dans la semaine.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Fontenay-sous-Bois : quoi faire, quoi éviter',
      faire: [
        'Mettre **farine, céréales, biscuits et croquettes** dans des boîtes hermétiques.',
        'Essuyer **évier et plan de travail** le soir, ne laisser aucune vaisselle sale.',
        'Fermer la **poubelle** et la descendre chaque jour.',
        'Sortir les **cartons** stockés dans la cuisine ou à la cave.',
        'Photographier un **cafard**, des **crottes** ou une **oothèque** pour le devis.',
      ],
      eviter: [
        'Vaporiser une **bombe** ou lancer un **fumigène**.',
        'Lessiver les **plinthes** et le dessous de l’évier la veille du traitement.',
        'Changer d’**appareil ménager** de pièce, au risque de déplacer la colonie.',
        'Laisser la **gamelle** de l’animal pleine toute la nuit.',
        'Compter sur l’**hiver** : la cuisine d’un immeuble reste chaude.',
      ],
      note: 'Pour savoir d’où viennent vos blattes : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Fontenay-sous-Bois, le prix tient compte de la surface, de l’espèce (une cave à traiter en plus de la cuisine, par exemple) et de l’importance de la colonie. Nous le fixons avant de venir, sur photo ou par téléphone.',
    garantie: {
      titre: 'Cafards revenus à Fontenay-sous-Bois : comment fonctionne notre garantie',
      paras: [
        'Si des blattes refont surface, nous en cherchons l’origine. Aux Larris ou dans une résidence du Val, la piste habituelle est une **colonne** ou un appartement voisin restés à l’écart ; dans un pavillon du coteau, une **cave** humide ou une bonde asséchée. Une capsule d’œufs éclose après coup, ou un aérosol vaporisé sur le gel, peuvent aussi l’expliquer.',
        'La garantie dure **un an** et couvre chaque pièce traitée : nous revenons voir, puis refaisons ce qu’il faut. Quand la source est chez un voisin ou dans les parties communes, notre rapport devient votre meilleur appui face au **bailleur** ou au **syndic**.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et commerces de Fontenay-sous-Bois : un suivi anti-cafards',
      intro: 'Manipuler des denrées oblige à prévoir une lutte organisée contre les insectes et les rongeurs : le droit européen l’impose. Au Val de Fontenay comme autour du marché, nous construisons ce plan avec chaque établissement.',
      items: [
        { t: 'Hôtels', x: 'Cuisines, salles de petit-déjeuner, offices d’étage et locaux à linge : passages programmés hors des heures de service, registre et attestation.' },
        { t: 'Restaurants d’entreprise', x: 'Plonges, lignes chaudes, chambres froides : traitement en dehors du service et suivi adapté au volume de repas.' },
        { t: 'Commerces de bouche', x: 'Boulangeries, épiceries, traiteurs du centre : contrôle des réserves et des livraisons, gel autour des moteurs de vitrines.' },
        { t: 'Bailleurs et syndics', x: 'Traitement par colonne ou par bâtiment, caves et locaux à déchets compris, avec un compte rendu logement par logement.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder Fontenay-sous-Bois sans cafards chez vous',
      items: [
        { t: 'Sécher', x: 'Réparez la moindre fuite, essuyez l’évier le soir et aérez une cave humide : la blatte a besoin d’eau chaque jour.' },
        { t: 'Ranger', x: 'Denrées sous couvercle, gamelle du chat vidée le soir, grille-pain secoué et plaques de cuisson dégraissées.' },
        { t: 'Fermer', x: 'Rebouchez les trous autour des canalisations, refermez les coffrages et posez un couvercle sur les regards.' },
        { t: 'Faire couler l’eau', x: 'Une fois par semaine dans les siphons peu utilisés (buanderie, douche d’appoint, cave) pour qu’ils ne sèchent pas.' },
        { t: 'Surveiller', x: 'Deux plaques engluées, l’une au fond du placard d’évier, l’autre derrière le frigo, trahissent un retour avant qu’il ne prenne de l’ampleur.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Fontenay-sous-Bois (94120) : notre société de désinsectisation se déplace vite',
      paras: [
        'Des blattes visibles en pleine journée, une cuisine d’hôtel avant une inspection, une chambre de nourrisson envahie : ces **urgences** passent en priorité dans notre planning, 7 jours sur 7.',
        'Une photo par WhatsApp ou un appel au **07 68 07 72 19**, et vous savez combien et quand. L’**exterminateur** de cafards qui se déplace emporte tout son matériel (gels, pulvérisateur, générateur de vapeur) afin de régler le problème dès sa première venue.',
      ],
    },
    mairieNote: 'À Fontenay-sous-Bois, des cafards dans une cave commune, une gaine ou un local à déchets regardent d’abord le **bailleur** ou le **syndic** : écrivez-lui. Sans suite de sa part, et si l’hygiène de l’immeuble en souffre, la mairie peut intervenir au titre de ses pouvoirs en matière de salubrité.',
  },
}

export default fiche
