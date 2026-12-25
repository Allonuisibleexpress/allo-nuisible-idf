// Mites à Chennevières-sur-Marne (25/12/2026). Angle : le chanvre et la laine. Dans la ville qui tient son nom du chanvre, on procède par élimination : ce que les mites laissent de côté, pour arriver plus vite à ce qu’elles mangent.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/chennevieres-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94019', 'Chennevières-sur-Marne')
const WIKI_VILLE = wiki('Chennevières-sur-Marne', 'toponymie, quartiers, logement, relief, îles de la Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Chennevières doit son nom au chanvre, une fibre qui n’est pas au menu des mites. La laine, la plume et la soie, si. Le riz en boîte de métal, non ; la semoule en sachet, oui. À Chennevières-sur-Marne, nous avançons ainsi, par élimination : écarter ce qui ne risque rien, trouver ce qui nourrit les larves, traiter cet endroit et pas un autre.',
  societe: {
    titre: 'Société de désinsectisation à Chennevières-sur-Marne (94430) : éliminer les fausses pistes, puis les mites',
    paras: [
      'Le latin Cannabria, à l’origine du nom de la commune, désignait des lieux humides où prospérait le **chanvre** (Wikipédia). Ce détail d’histoire contient une leçon pratique. Les larves de la **mite des vêtements** mangent la laine, la soie, la fourrure, les plumes, le feutre et le cuir, des matières issues d’animaux. Un sac de chanvre ou un drap de lin n’est pas dans cette liste. Savoir ce que l’insecte ignore raccourcit la recherche et cible le **traitement**.',
      'Même raisonnement dans la cuisine. La **mite alimentaire** se développe dans la farine, les céréales, les fruits secs, le chocolat ou les croquettes, pas dans une conserve ni dans un bocal bien fermé. Notre **société de désinsectisation** commence donc par retirer du problème ce qui n’en fait pas partie. Dans une ville de **18 710 habitants** étendue sur **5,22 km²** (Insee), où une maison peut compter cave, garage, combles et abri, ce tri préalable évite de tout retourner.',
      'Les techniciens, tous **Certibiocide**, rejoignent Chennevières depuis **Saint-Maurice**, 7 jours sur 7, avec un tarif identique le soir et le week-end. S’ils concluent que ce n’est pas une mite, ils vous le disent : une larve velue sans soie correspond à [l’anthrène à Chennevières-sur-Marne](/anthrenes/chennevieres-sur-marne), et des insectes en file sur le plan de travail à nos conseils sur les [fourmis à Chennevières-sur-Marne](/fourmis/chennevieres-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '18 710', texte: 'habitants à Chennevières-sur-Marne sur 5,22 km², soit 3 586 par km² : des logements plus espacés, mais avec davantage de recoins.', source: GEO },
    { valeur: '57,6 %', texte: 'des ménages étaient propriétaires de leur résidence principale en 2014 : pour eux, la décision et la facture se règlent sans bailleur.', source: WIKI_VILLE },
    { valeur: '28 °C', texte: 'est la température la plus favorable aux larves de la mite des vêtements. Une cave fraîche les ralentit, un placard près d’un radiateur les sert.', source: WIKI_TINEOLA },
    { valeur: '4 jours', texte: 'à −18 °C : le séjour au congélateur conseillé pour un petit sac de graines douteux, avant de le remettre en bocal.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Chennevières-sur-Marne : ce que l’on écarte, ce que l’on ouvre',
    intro: 'La commune se divise en **six quartiers**, du bas des coteaux jusqu’au plateau. Pour chacun de ces cinq secteurs, nous disons ce qui nous retient peu de temps et ce qui nous intéresse vraiment.',
    zones: [
      {
        nom: 'Les Bords de Marne, face aux îles',
        texte: 'En contrebas, près de l’**île des Vignerons** et de l’**île d’Amour**, la rivière ferait une coupable commode. **À écarter** : l’eau et la végétation des berges, qui ne nourrissent ni l’une ni l’autre des deux mites. **À ouvrir** : le coffre de plaids en laine, la réserve de graines pour les oiseaux, le placard d’une pièce que l’on n’utilise pas toute l’année. Le papillon qui passe devant la baie vitrée n’est pas forcément le vôtre ; celui qui se pose chaque soir au-dessus du même meuble, si.',
        photo: photoVille('chennevieres-sur-marne', 'rue-du-port.jpg', 'La rue du Port, bordée de haies, près des bords de Marne à Chennevières-sur-Marne', 'La **rue du Port**, près de la Marne : la rivière n’attire pas les mites, un sac de graines ou un plaid de laine peut les nourrir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Port_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Les coteaux et leurs maisons en pente',
        texte: 'Les **coteaux** sont un site classé, et les maisons y suivent la pente. **À écarter** : les pièces vides et les sols de carrelage, sans fibre ni denrée. **À ouvrir** : le niveau bas de la maison, où l’on peut trouver un tapis roulé, et le niveau haut, où un **nid abandonné** sous la toiture offre des plumes aux larves. Entre les deux, la chambre reçoit les papillons sans être à l’origine du problème. Nous inspectons donc les extrémités avant le milieu.',
        photo: photoVille('chennevieres-sur-marne', 'sentier-des-helaines.jpg', 'Le sentier des Hélaines, entre pavillons et haies, sur le coteau de Chennevières-sur-Marne', 'Le **sentier des Hélaines** : dans une maison du coteau, le tapis du bas et le nid vide du haut se contrôlent avant la chambre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_H%C3%A9laines_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_3.jpg'),
      },
      {
        nom: 'Le bourg autour de l’église Saint-Pierre',
        texte: 'Du village ancien subsiste **le bourg**, groupé autour de son église, avec des murets de pierre et des caves. **À écarter** : le linge de maison en lin ou en chanvre, même très vieux, s’il est rangé seul. **À ouvrir** : ce qui l’accompagne. Dans une armoire de famille, les draps voisinent avec une couverture de laine, un édredon de plumes, un châle de soie. C’est là que nous passons du temps, pli après pli, avant de traiter le fond du meuble.',
        photo: photoVille('chennevieres-sur-marne', 'eglise-saint-pierre.jpg', 'L’église Saint-Pierre au cœur du bourg de Chennevières-sur-Marne', 'L’**église Saint-Pierre** et le bourg : dans une vieille armoire, la mite délaisse le lin et cherche la laine ou la plume.', 'Melusane', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Ss_Pierre_et_Paul_de_Chennevi%C3%A8res.jpg'),
      },
      {
        nom: 'Le Bois-l’Abbé, côté appartements',
        texte: 'Ce quartier partagé avec **Champigny** rassemble de grands immeubles. **À écarter** : la propreté de la cuisine, qui n’explique rien, et l’armoire, si les papillons ont l’aile cuivrée. **À ouvrir** : les paquets entamés, le vide derrière le meuble bas, les angles du plafond. Lorsque tout est sain et que le vol continue, c’est l’hypothèse de l’appartement d’à côté qui reste sur la table, et le **bailleur** devient notre interlocuteur commun.',
        photo: photoVille('chennevieres-sur-marne', 'bois-l-abbe-villa-ile-de-france.jpg', 'La villa Île-de-France, immeuble du quartier du Bois-l’Abbé à Chennevières-sur-Marne', 'Le **Bois-l’Abbé** : en immeuble, on élimine ses propres paquets de la liste avant de chercher les mites chez le voisin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_%C3%8Ele_France_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Les Hauts-de-Chennevières et les Bordes',
        texte: 'Sur le **plateau**, les lotissements touchent aux champs et aux espaces verts. **À écarter** : l’idée que les insectes viendraient des cultures voisines pour envahir la maison. **À ouvrir** : le garage et l’abri, avec le sac de croquettes, les graines pour oiseaux, la farine achetée en avance. L’université du Kentucky range croquettes et graines pour oiseaux parmi les aliments que recherche la mite de cuisine. De là, les papillons peuvent gagner la cuisine et faire croire à un problème de placard.',
        photo: photoVille('chennevieres-sur-marne', 'ferme-des-bordes.jpg', 'Grange en pierre au toit de tuiles rouges et pelouse de la ferme des Bordes à Chennevières-sur-Marne', 'La **ferme des Bordes**, sur le plateau : autour, c’est le sac de graines du garage qu’il faut ouvrir, pas les champs qu’il faut accuser.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Bordes_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Chennevières-sur-Marne : ce que chaque insecte mange, ce qu’il laisse',
    intro: 'Quatre images pour deux régimes alimentaires. Repérez la vôtre, lisez son menu, et vous saurez déjà quels placards vous pouvez refermer.',
    items: [
      {
        nom: 'La mite alimentaire : oui aux graines, non à la laine',
        texte: 'Une aile **gris clair** à l’attache et **cuivrée** au bout : c’est la pyrale des fruits secs. Ses larves acceptent la farine, la semoule, les noix, les légumineuses, le cacao, le café, les pâtes, le thé et les épices. Vos pulls ne craignent rien. La femelle dépose **100 à 300 œufs**, et la question devient : sur lequel de ces produits ?',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : si votre papillon lui ressemble, laissez la penderie tranquille et ouvrez les paquets.' },
      },
      {
        nom: 'La même après sa mort : un indice qui réduit la recherche',
        texte: 'Un adulte sec au fond d’un placard affaiblit déjà une hypothèse, celle de l’insecte venu du jardin. Un paquet voisin a pu nourrir sa larve. Regardez à portée de main : grains collés, fil tendu entre deux emballages, petite chenille **blanc sale à rosée**. Ce qui est en verre ou en conserve peut rester sur l’étagère.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans un placard : elle oriente vers les paquets voisins plutôt que vers le jardin.' },
      },
      {
        nom: 'La mite des vêtements : oui à la laine, non au chanvre',
        texte: 'Dorée, longue de **7 à 10 mm**, elle se cache dès qu’une lampe s’allume. L’adulte ne prend aucune nourriture. Ses **40 à 50 œufs** sont pondus sur ce qui conviendra aux larves : lainage, soie, fourrure, plume, feutre, cuir. Un meuble rempli de draps de lin ou de chanvre n’est pas sa destination, sauf si un châle de laine y dort aussi.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : son choix se porte sur les matières animales, pas sur les fibres de plantes.' },
      },
      {
        nom: 'Le trou dans le tissu : mite, usure ou accroc ?',
        texte: 'Avant d’accuser, regardez les bords et l’étiquette. Un trou isolé dans une fibre végétale, sans autre trace, a une autre cause. Un lainage au poil rasé, avec de la **soie** en tubes ou en plaques et des **crottes** de sa propre couleur, porte bien la marque des larves. Les cols, les revers et les coutures parlent les premiers.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites sur de la laine** : la soie et les crottes les distinguent d’un simple accroc.' },
      },
    ],
  },
  local: {
    titre: 'À Chennevières-sur-Marne, quatre explications à écarter et leur remplaçante',
    paras: [
      '**« Elles viennent des bords de Marne. »** L’eau et les berges n’ont rien à leur offrir. Ce qui peut arriver de l’extérieur, c’est un nid : quand des oiseaux ont quitté une toiture, leurs plumes restent, et les larves de la mite des vêtements s’en nourrissent. Remplacez donc « la rivière » par « le toit ». Un regard sous les tuiles répond à la question.',
      '**« Il fait trop froid pour qu’elles vivent. »** Dehors, peut-être. Chez vous, non. Le papillon de la mite alimentaire se montre dès que la pièce atteint environ **20 °C**, ce qui est le cas d’une cuisine chauffée au mois de janvier. Remplacez « l’hiver » par « le thermostat ». Et si une partie de la maison reste fraîche, elle ralentit l’insecte sans l’éliminer : le cycle de la mite des vêtements peut s’étirer jusqu’à deux ans.',
      '**« C’est le linge ancien. »** Oui et non. Un trousseau en lin ou en chanvre ne les attire pas. Un tapis de laine, un édredon, un manteau à col de fourrure, si. Remplacez « ancien » par « animal et immobile ». Les vêtements que l’on porte régulièrement sont rarement atteints, d’après l’université du Kentucky ; ceux qui gardent une trace de transpiration et ne sortent plus sont les plus exposés.',
      '**« C’est arrivé d’un coup. »** L’impression est juste, le calcul ne l’est pas. Une mite alimentaire met de 30 à 300 jours pour accomplir son cycle, et l’université du Kentucky associe un grand nombre d’insectes à une infestation déjà ancienne. Remplacez « d’un coup » par « depuis un paquet que j’ai oublié ». Dans un pavillon où les réserves se répartissent entre cuisine, garage et abri, ce paquet n’est pas toujours celui que l’on croit.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Chennevières-sur-Marne (94430) : réduire la liste, puis agir',
    etapes: [
      { t: 'D’abord, exclure', x: 'Votre photo élimine une espèce sur deux, vos réponses éliminent des pièces entières. À ce stade, nous vous indiquons le prix : **dès 120 € TTC pour une cuisine ou une penderie**. Une maison à voir dans son ensemble ou un local professionnel donne lieu à un devis gratuit ([voir le prix d’une intervention mites](/tarifs/mites)).' },
      { t: 'Ensuite, localiser', x: 'Sur place, le technicien ouvre ce qui figure encore sur la liste. Il compare les indices : soie, crottes, cocons, larves de plusieurs tailles. Le foyer est l’endroit où tous ces signes se rejoignent. Dans une maison, il passe aussi par la cave, le garage et le dessous de la toiture si l’accès est praticable.' },
      { t: 'Puis traiter, à cet endroit', x: 'Retrait des denrées perdues, **aspiration** des larves et des cocons, **vapeur sèche** sur les surfaces compatibles. Le **froid** prend en charge les textiles que la chaleur abîmerait. Un **insecticide ciblé** complète le travail dans les fentes seulement, jamais au contact de la nourriture, d’un vêtement ou de la literie.' },
      { t: 'Enfin, confirmer', x: 'Quelques **pièges à phéromones** servent de témoins : ils captent les mâles restants et disent si la piste retenue était la bonne. La **garantie** vaut **1 an** ; un nouveau passage est organisé si besoin. Une attestation peut être établie pour un bailleur ou un syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Chennevières-sur-Marne (94430) : cinq enquêtes types par élimination',
    cas: [
      { t: 'L’armoire aux draps, presque intacte', x: 'Imaginons une armoire de famille : les draps n’ont rien, un seul châle est en lambeaux. L’élimination est faite par l’insecte lui-même. Nous retirons les pièces de laine et de soie, nous contrôlons les coutures des autres, puis nous aspirons et traitons le bois, ses rainures et le dessus du meuble.' },
      { t: 'Les papillons du garage', x: 'Situation type d’un pavillon du plateau : des adultes volent près de la voiture, d’autres apparaissent plus tard en cuisine. Les placards sont corrects, donc on remonte la piste. Un sac de graines posé contre le mur est rempli de soie. Il part, le mur et l’étagère sont traités, et la cuisine reçoit une vérification.' },
      { t: 'La chambre d’amis rouverte', x: 'Personne n’y dort depuis des mois. Le tapis au pied du lit perd son poil et la couverture est percée. Ici, on peut écarter la cuisine d’emblée. Le travail porte sur la literie en laine, le tapis sur ses deux faces et les plinthes. Les textiles sont ensuite lavés, nettoyés à sec ou passés au froid.' },
      { t: 'Le meuble de cuisine d’un appartement', x: 'Des larves grimpent sur la faïence, et l’occupant a déjà vidé son placard haut. Dans un cas de ce genre, nous regardons ce qui n’a pas été jugé alimentaire : bouquet sec, boîte de thé, croquettes. Une fois le produit trouvé, la hotte, les charnières et l’angle du plafond sont aspirés, puis traités si nécessaire.' },
      { t: 'La réserve d’une petite restauration', x: 'Supposons trois lots de farine, un seul atteint. Écarter les deux autres trop vite serait une erreur : ils sont contrôlés, puis isolés dans des bacs fermés. Le technicien traite les fentes du local hors service et laisse des pièges de suivi, avec une attestation pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Chennevières-sur-Marne : qui paie dans une ville de propriétaires ?',
    paras: [
      'En 2014, 57,6 % des ménages canavérois possédaient leur logement (Wikipédia). Pour un **propriétaire occupant**, la réponse est directe : cuisine, penderie, garage ou combles, le traitement est à sa charge, et il choisit son entreprise comme son calendrier.',
      'Pour un **locataire**, il faut d’abord écarter une hypothèse : l’insecte était-il déjà là ? Si oui, l’article 6 de la loi du 6 juillet 1989 joue en sa faveur, puisque le logement doit être remis exempt de nuisibles et de parasites. Service-public.fr en fait également un critère de décence. Si les mites sont venues par ses courses ou ses lainages, c’est en général à lui de financer l’intervention.',
      'Reste l’immeuble. Au Bois-l’Abbé comme dans une copropriété du centre, les espaces collectifs dépendent du **bailleur** ou du **syndic**, et leur désinsectisation peut entrer dans les charges récupérables. Un courrier accompagné de photos ouvre la discussion. Nous expliquons les cas particuliers dans [qui doit payer le traitement d’un nuisible](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les mites mangent-elles le lin et le chanvre ?', a: 'Ces fibres végétales ne figurent pas dans la liste de leurs aliments, qui réunit laine, soie, fourrure, plumes, feutre et cuir. À Chennevières-sur-Marne, dont le nom évoque le chanvre, un trousseau de draps n’est donc pas la première cible. Contrôlez les lainages rangés à côté.' },
    { q: 'Quel est le tarif d’un traitement anti-mites à Chennevières-sur-Marne ?', a: 'Une cuisine ou une penderie se traite **à partir de 120 € TTC**. Pour un pavillon entier ou un commerce, un devis gratuit précise ce qui est compris. La page [prix des traitements contre les mites](/tarifs/mites) donne les éléments qui font varier le montant.' },
    { q: 'J’habite au bord de la Marne : dois-je traiter le jardin contre les mites ?', a: 'Non. Les deux espèces dont nous parlons vivent dans la maison, l’une dans les denrées, l’autre dans les matières animales. Un traitement du jardin n’aurait pas d’objet. Regardez en revanche les coffres, l’abri, les graines pour oiseaux et les nids abandonnés sous le toit.' },
    { q: 'Ma maison des coteaux a une cave : que faut-il y chercher ?', a: 'Un tapis roulé, une couverture, un carton de vêtements, une réserve de noix ou de farine. Le reste, outils, bouteilles, conserves, ne nourrit pas les mites. Si un lainage de cave est atteint, ensachez-le sur place et contrôlez ensuite ceux de l’étage.' },
    { q: 'Au Bois-l’Abbé, mes placards sont vides et j’ai encore des papillons : que conclure ?', a: 'Deux possibilités. Des larves avaient déjà quitté les paquets et terminent leur transformation dans un angle, une charnière ou une rainure. Ou bien les papillons viennent d’un autre logement. Aspirez les angles, notez les dates et prévenez le bailleur si le vol continue.' },
    { q: 'Les champs du plateau envoient-ils des mites vers les pavillons des Bordes ?', a: 'Nous n’avons aucun élément pour le dire. La mite alimentaire se transporte dans un paquet ou passe d’une pièce à l’autre. Quand un pavillon est touché, commencez par le garage : croquettes, graines et farine en réserve expliquent mieux l’affaire que la plaine.' },
    { q: 'J’ai acheté une couverture à la brocante du centre-ville : que faire avant de l’utiliser ?', a: 'Lisez l’étiquette et regardez les plis. En laine, elle mérite un nettoyage à sec, un lavage chaud si l’étiquette le permet, ou deux semaines au moins entre −18 et −20 °C dans un sac étanche. Gardez-la fermée, loin des autres lainages, tant que ce n’est pas fait.' },
    { q: 'Une pièce fermée une bonne partie de l’année est-elle plus exposée ?', a: 'Oui pour les textiles, car les larves profitent du calme et de l’obscurité. Une couverture de laine au pied d’un lit inutilisé peut être consommée sans que personne le remarque. Rangez-la propre dans une housse close, et passez l’aspirateur sous le lit de temps en temps.' },
    { q: 'Quels aliments puis-je garder sans crainte après une infestation ?', a: 'Les conserves, les produits en bocal de verre à joint et ceux qui étaient déjà en boîte bien fermée. Tout le reste s’ouvre et se vérifie : farine, riz, pâtes, fruits secs, cacao, thé, épices, biscuits. Un paquet neuf mais en carton n’est pas dispensé de contrôle.' },
    { q: 'Comment être sûr que le trou vient d’une mite ?', a: 'Cherchez deux autres signes : de la soie, en fil, tube ou plaque, et des crottes de la couleur du tissu. Sans eux, sur une matière animale, pensez à l’anthrène. Sur une fibre végétale, écartez la mite. Une photo rapprochée nous suffit pour vous donner un avis.' },
    { q: 'Les larves au plafond annoncent-elles des mites des vêtements ?', a: 'Non, plutôt des mites alimentaires. Leur larve, une fois nourrie, quitte la denrée et gagne l’angle supérieur du mur pour y faire son cocon. Celle de la mite des vêtements reste au contact du textile, dans un étui de soie. Vous pouvez donc concentrer vos recherches sur la cuisine.' },
    { q: 'Peut-on régler le problème sans aucun insecticide ?', a: 'C’est possible quand le foyer est limité : retrait de la source, aspiration minutieuse, vapeur sèche, froid pour les lainages. Le technicien garde l’insecticide pour les fentes où des larves restent inaccessibles. Il vous expose les deux options avant de commencer.' },
    { q: 'Pourquoi ne pas simplement poser des pièges ?', a: 'Parce qu’ils capturent des mâles et laissent les femelles, les œufs et les larves. Ils confirment une présence ou une disparition. Pour l’élimination, il faut enlever ce que mangent les larves et traiter l’endroit où elles se cachent.' },
    { q: 'Le parfum du cèdre ou de la lavande écarte-t-il les mites ?', a: 'N’y comptez pas. L’université du Kentucky juge les placards en cèdre rarement efficaces, et une odeur agréable ne gêne pas une larve logée dans une couture. Quant aux boules au paradichlorobenzène, elles sont proscrites comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Les mites sont-elles signe d’une maison mal entretenue ?', a: 'Non, et c’est une piste à écarter d’entrée. Un paquet contaminé avant l’achat entre dans n’importe quelle cuisine, et un lainage rangé une seule fois sans lavage suffit pour la penderie. Ce qui compte est l’objet, pas la réputation de la maison.' },
    { q: 'Mes enfants ont mangé des céréales où j’ai vu un fil : que faire ?', a: 'Jetez le reste du paquet dans un sac fermé. La mite alimentaire n’est pas connue pour transmettre de maladie et ne pique pas. Si un symptôme apparaît ou en cas d’allergie connue, demandez conseil à un médecin ou à un pharmacien, puis contrôlez les autres paquets.' },
    { q: 'Qui est la mite, qui est l’anthrène ?', a: 'La mite devient un papillon, l’anthrène est un autre insecte. Leurs larves trouent les mêmes lainages, mais celle de l’anthrène est velue et abandonne des mues, sans soie. Pour les deux espèces de mites, notre comparatif donne [sept différences faciles à vérifier](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Que se passe-t-il si vous ne trouvez pas le foyer du premier coup ?', a: 'Nous vous disons ce qui a été écarté, ce qui reste possible, et nous posons des pièges pour resserrer la zone. Le technicien n’applique pas un produit au hasard. Après un traitement, la garantie d’un an permet un nouveau passage si besoin.' },
    { q: 'Travaillez-vous dans les villes qui entourent Chennevières-sur-Marne ?', a: 'Oui, dans toutes : [Champigny-sur-Marne](/mites/champigny-sur-marne), [Saint-Maur-des-Fossés](/mites/saint-maur-des-fosses), [Sucy-en-Brie](/mites/sucy-en-brie), [Ormesson-sur-Marne](/mites/ormesson-sur-marne), [La Queue-en-Brie](/mites/la-queue-en-brie) et [Le Plessis-Trévise](/mites/le-plessis-trevise). Le service est décrit sur la page [mites : notre intervention](/services/mites).' },
    { q: 'Comment contacter votre exterminateur pour Chennevières-sur-Marne ?', a: 'Au **07 68 07 72 19**, par appel ou message WhatsApp. Joignez une photo de l’insecte ou du dégât, et dites-nous ce que vous avez déjà éliminé de la liste : pièces saines, paquets jetés, lainages lavés. Le devis est gratuit, tous les jours de la semaine.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Chennevières-sur-Marne (94430) : oui, non, combien',
      points: [
        '**Oui** à la laine, à la soie, à la plume, au cuir : c’est le menu de la mite des vêtements.',
        '**Oui** à la farine, aux noix, au cacao, aux croquettes : c’est celui de la mite alimentaire.',
        '**Non** au chanvre, au lin, aux conserves et aux bocaux bien fermés.',
        '**Non** aux insecticides sur les aliments, les habits et les lits.',
        '**Combien** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([prix détaillés](/tarifs/mites)).',
        '**Comment** : aspiration, vapeur sèche, froid, produit ciblé dans les fentes, pièges témoins.',
        '**Quand** : 7j/7, urgence comprise, sans majoration, avec une garantie de 1 an.',
      ],
    },
    barometre: 'Ce que nous affirmons sur les mites est vérifiable : universités, encyclopédies et textes officiels sont cités en bas de page. Le sujet se prolonge avec [les mites alimentaires et leur origine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements et leur prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Ni mite ni anthrène d’après les photos ? Poursuivez l’élimination avec notre galerie [identifier un nuisible](/identifier-nuisible), qui classe les insectes de la maison par apparence.',
    methodes: {
      titre: 'Élimination des mites à Chennevières-sur-Marne : quelle méthode écarter, laquelle garder ?',
      intro: 'Chaque technique a un domaine où elle excelle et un autre où elle n’apporte rien. Un traitement réussi tient à ce choix, et nous préférons vous l’expliquer avant de commencer.',
      items: [
        { t: 'Aspirer : oui, dans tous les cas', x: 'C’est l’étape qu’aucun traitement ne remplace. Cocons, larves, poussières de laine et miettes disparaissent des rainures. Limite : un œuf collé au fond d’un joint peut résister au passage.' },
        { t: 'Vapeur sèche : oui sur le dur, avec prudence sur le tissu', x: 'Étagères, plinthes, sommiers et tapis robustes la supportent. Un velours de soie ou un vernis ancien, non. Le technicien décide après avoir regardé la matière de près.' },
        { t: 'Froid : oui pour les lainages, non pour les meubles', x: 'Un châle ou un bonnet de feutre se prête à une congélation longue, bien emballé. Le meuble qui l’abritait doit recevoir un autre traitement, sinon la pièce saine retrouve un placard infesté.' },
        { t: 'Insecticide : oui dans une fente, non sur un objet', x: 'Il est réservé à un professionnel certifié et aux endroits où les larves restent hors d’atteinte. Si le foyer a pu être retiré et aspiré en entier, il n’est parfois pas utile.' },
        { t: 'Pièges : oui pour vérifier, non pour éliminer', x: 'Ils attirent les mâles d’une espèce précise. Placés après l’intervention, ils confirment que la bonne source a été supprimée.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler une société de désinsectisation à Chennevières-sur-Marne',
      items: [
        { t: 'Pour ne pas traiter à côté', x: 'Une maison a plusieurs niveaux et dépendances. Nous réduisons les possibilités avant de sortir le matériel.' },
        { t: 'Pour garder ce qui peut l’être', x: 'Bocaux, conserves, linge végétal, lainages sains : ils n’ont pas à finir à la poubelle.' },
        { t: 'Pour connaître le prix avant', x: 'Nous partons de 120 € TTC la pièce, et chaque devis est remis avant la moindre intervention.' },
        { t: 'Pour avoir toutes les techniques', x: 'Un seul interlocuteur réunit aspiration, vapeur, froid et produit professionnel : le traitement s’adapte à la matière.' },
        { t: 'Pour rester discret', x: 'Dans une rue de pavillons, un véhicule sans marquage peut être demandé lors de la prise de rendez-vous.' },
        { t: 'Pour être suivi', x: 'La garantie court sur un an, avec des consignes claires et une attestation si votre situation l’exige.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Chennevières-sur-Marne : resserrer la recherche vous-même',
      faire: [
        'Classer vos textiles en **deux piles** : matières animales, fibres végétales.',
        'Mettre à part tout aliment en **carton** ou en sachet ouvert.',
        'Vérifier **garage et abri** avant de condamner la cuisine.',
        'Fermer les lainages atteints dans un **sac étanche**.',
        'Photographier la **soie**, les crottes ou la larve avec le tissu autour.',
      ],
      eviter: [
        'Accuser le **jardin** et repousser la recherche dans la maison.',
        'Traiter la penderie au **spray** pour des papillons de cuisine.',
        'Jeter le **trousseau en lin** avec les lainages troués.',
        'Retirer un **nid occupé** sous la toiture.',
        'Rouvrir une malle atteinte dans une **pièce saine**.',
      ],
      note: 'Il reste des trous, des mues et toujours aucune soie ? La piste de la mite tombe. Notre page de blog sur [l’anthrène des tapis et des lainages](/blog/anthrenes-origine-traitement) prend le relais.',
    },
    tarifsIntro: 'À Chennevières-sur-Marne, le prix baisse avec le nombre de pièces écartées. Une photo nette et quelques réponses suffisent à savoir si la cuisine, la penderie ou la maison entière doit être traitée.',
    garantie: {
      titre: 'Des mites après le traitement à Chennevières-sur-Marne : vraie rechute ou retardataire ?',
      paras: [
        'Commençons, là encore, par écarter. Un adulte seul, dans les semaines qui suivent, sort en général d’un cocon formé avant notre venue. Une aile différente de celle de départ signale peut-être un autre insecte. Une photo nous permet de vous répondre.',
        'Des larves actives, un fil frais dans un paquet neuf ou un nouveau lainage percé désignent au contraire un foyer. La **garantie 1 an** s’applique alors, et nous revenons si besoin poursuivre le traitement. Elle suppose que les denrées soient conservées en boîtes hermétiques et les textiles rangés après lavage.',
      ],
    },
    pros: {
      titre: 'Professionnels de Chennevières-sur-Marne : les mites dans vos locaux',
      intro: 'Zone d’activités, commerces du centre, accueil du public : nous adaptons l’inspection au métier et intervenons sur devis, aux heures où vos locaux sont libres.',
      items: [
        { t: 'Restauration et boulangerie', x: 'Les denrées sèches ouvertes passent en premier, puis les fentes de la réserve. Le règlement européen (CE) n° 852/2004 impose de tenir les nuisibles hors des zones où l’on manipule des aliments.' },
        { t: 'Magasins et jardineries', x: 'Graines, aliments pour animaux, compositions séchées : trois rayons à contrôler avant de soupçonner le bâtiment. Le stock sain retourne en place après traitement des étagères.' },
        { t: 'Ameublement et tapisserie', x: 'Laine, plume et feutre arrivent avec les sièges à refaire. Nous examinons l’atelier et la zone de dépôt, et nous conseillons un sas de contrôle pour les pièces entrantes.' },
        { t: 'Salles et associations', x: 'Costumes, tapis de sol, rideaux : un placard fermé d’une saison à l’autre mérite une visite avant la reprise des activités.' },
      ],
    },
    prevention: {
      titre: 'Garder les mites à distance à Chennevières-sur-Marne : cinq choix simples',
      items: [
        { t: 'Le verre plutôt que le carton', x: 'Transvasez farine, semoule, riz et noix. Une denrée enfermée sort de la liste des suspects, et vous la voyez sans l’ouvrir.' },
        { t: 'Le propre plutôt que le parfumé', x: 'Une goutte de lavande ne remplace pas un lavage. Un lainage sans trace de transpiration intéresse moins les larves.' },
        { t: 'Le séparé plutôt que l’entassé', x: 'Rangez les matières animales ensemble, en housses closes, et les draps ailleurs. Une future recherche ira plus vite.' },
        { t: 'Le bidon plutôt que le sac', x: 'Au garage, croquettes et graines pour oiseaux se conservent dans un contenant rigide à couvercle, posé à l’écart des provisions.' },
        { t: 'Le contrôle plutôt que l’oubli', x: 'Aux changements de saison, un regard sous les tuiles, un autre dans la cave, un dernier sous le grand tapis. Un nid vide se retire.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Chennevières-sur-Marne (94430) : distinguer ce qui presse',
      paras: [
        'Un sac atteint et fermé peut patienter jusqu’à demain. Une réserve de restaurant touchée, une fourrure en cours de destruction, des larves dans toute une cuisine ne le peuvent pas : ce sont de véritables **urgences**. Notre ligne, le **07 68 07 72 19**, fonctionne tous les jours, dimanche compris.',
        'Décrivez la situation ou envoyez une image par WhatsApp. L’**exterminateur** fait le tri avec vous, annonce le prix, puis programme le traitement à Chennevières-sur-Marne. L’horaire du soir ou du week-end ne change pas la facture.',
      ],
    },
    mairieNote: 'Des mites chez un particulier ne concernent pas la **mairie** de Chennevières-sur-Marne : propriétaire, **bailleur** ou **syndic** sont les bons contacts. Un logement insalubre ou une construction abandonnée qui gêne tout le voisinage justifie, lui, un signalement au service d’hygiène.',
  },
}

export default fiche
