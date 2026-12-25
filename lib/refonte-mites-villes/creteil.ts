// Mites à Créteil : page modèle de la famille « mites » (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/creteil.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94028', 'Créteil')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Petits papillons au-dessus du plan de travail, vers dans la farine, trous dans un pull de laine : à Créteil, on appelle « mites » deux insectes qui n’ont ni la même nourriture ni la même cachette. Nous identifions le vôtre sur photo, nous trouvons le foyer, puis nous traitons la cuisine ou la penderie.',
  societe: {
    titre: 'Société de désinsectisation à Créteil (94000) : deux mites, deux enquêtes',
    paras: [
      'La **mite alimentaire** vit dans la cuisine et se développe dans la farine, les céréales, les fruits secs ou les croquettes. La **mite des vêtements** vit dans la penderie, sous les tapis, et ses larves mangent la laine, la soie, la fourrure et les plumes. Confondre les deux, c’est vider le mauvais placard. Le premier travail de notre **société de désinsectisation** à Créteil est donc de mettre un nom sur l’insecte, avant de parler de traitement.',
      'Dans les deux cas, le papillon que vous voyez voler n’est pas celui qui fait les dégâts : ce sont ses **larves**. L’université du Kentucky le dit sans détour pour la cuisine : tuer les papillons ne règle rien si l’aliment infesté reste en place. Dans une ville de **93 397 habitants** sur **11,42 km²** (Insee), où les immeubles du **Mont-Mesly** voisinent avec les maisons du **Vieux Créteil**, ce foyer se cache tantôt au fond d’un placard, tantôt dans un tapis roulé à la cave.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice**, tout près, 7 jours sur 7, soirs et week-ends compris. Ils connaissent aussi l’insecte qui trompe tout le monde : l’anthrène, dont la larve velue troue les mêmes lainages ([anthrènes à Créteil](/anthrenes/creteil)). Et si les petites bêtes de la cuisine courent au lieu de voler, voyez plutôt notre page [cafards à Créteil](/cafards/creteil).',
    ],
  },
  chiffres: [
    { valeur: '93 397', texte: 'habitants à Créteil sur 11,42 km², soit 8 179 par km² : des cuisines et des penderies séparées par une cloison ou un palier.', source: GEO },
    { valeur: '25 jours', texte: 'peuvent suffire à la mite alimentaire pour boucler son cycle, de l’œuf au papillon, dans une cuisine bien chaude.', source: UKY_612 },
    { valeur: '100 à 300 œufs', texte: 'pondus par une seule femelle de mite alimentaire : un paquet de farine oublié devient vite un élevage.', source: WIKI_EN_PLODIA },
    { valeur: '1 mois à 2 ans', texte: 'c’est la durée du cycle de la mite des vêtements, selon la chaleur et la nourriture : une penderie peut être infestée bien avant le premier trou visible.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Créteil : où nous cherchons le foyer, secteur par secteur',
    intro: 'La ville compte **vingt quartiers**, et la mite se moque de leurs limites. Ce qui change notre enquête, c’est le logement : la taille de la cuisine, l’existence d’une cave ou d’un grenier, l’âge des tapis, la fréquence des déménagements.',
    zones: [
      {
        nom: 'Le Nouveau Créteil, des Choux à la préfecture',
        texte: 'Tours, balcons en pétales des **Choux**, immeubles de la préfecture : ici, l’appartement domine. Le placard à provisions touche le four ou le réfrigérateur, et la chaleur fait gagner du temps à la **mite alimentaire**, dont le papillon n’apparaît que si la température atteint environ **20 °C** (Wikipédia). Chauffage collectif oblige, elle se reproduit donc aussi en janvier. Nous ouvrons chaque paquet, puis nous suivons les murs jusqu’au plafond, là où les larves montent tisser leur cocon.',
        photo: photoVille('creteil', 'choux-de-creteil.jpg', 'Les tours cylindriques des Choux de Créteil au-dessus des arbres', 'Les **Choux de Créteil** : dans une cuisine d’appartement chauffée toute l’année, la mite alimentaire se reproduit aussi en hiver.', 'Paul Fleury', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Choux_de_Cr%C3%A9teil_-_panoramio_(6).jpg'),
      },
      {
        nom: 'Le Mont-Mesly et ses caves',
        texte: 'Bâti à partir de **1955** sur le point culminant de la ville, le **Mont-Mesly** réunit de grandes résidences avec caves. C’est là que finissent les tapis roulés, les couvertures de laine et les manteaux d’hiver. L’université du Kentucky cite justement le **vieux tapis rangé à la cave** parmi les sources d’une infestation de mites des vêtements : obscurité, calme, laine jamais aspirée. Si vos trous reviennent chaque saison dans la penderie, nous demandons toujours à voir ce qui dort en bas.',
        photo: photoVille('creteil', 'rue-juliette-savar.jpg', 'Immeubles, balcons et arbres alignés rue Juliette-Savar au Mont-Mesly à Créteil', 'La **rue Juliette-Savar**, au Mont-Mesly : un tapis de laine oublié dans une cave suffit à nourrir les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Juliette_Savar_-_Cr%C3%A9teil_(FR94)_-_2025-07-28_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Créteil, ses greniers et ses nids',
        texte: 'Autour du **colombier** et de l’**église Saint-Christophe**, les maisons anciennes ont des greniers, des armoires de famille et des toitures où nichent les oiseaux. Or les **plumes** d’un nid abandonné nourrissent les larves de la mite des vêtements, qui descendent ensuite vers les chambres. Dans ce secteur, une recherche qui s’arrête à la porte de la penderie passe à côté de l’essentiel : nous montons sous le toit quand l’accès le permet.',
        photo: photoVille('creteil', 'colombier-vieux-creteil.jpg', 'La tour ronde en pierre du colombier de Créteil, au pied d’un immeuble', 'Le **colombier du Vieux Créteil** : dans les maisons alentour, un nid d’oiseau abandonné sous les tuiles peut nourrir des mites.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Colombier,_Cr%C3%A9teil_-_01.jpg'),
      },
      {
        nom: 'L’île Brise-Pain et les bords de Marne',
        texte: 'Sur l’**île Brise-Pain**, l’**île Sainte-Catherine** et le long de la **Marne**, les maisons ont un garage, un abri, parfois un sous-sol. On y stocke les **graines pour oiseaux** et le sac de **croquettes** du chien, deux aliments que l’université du Kentucky classe parmi les favoris de la mite alimentaire. Les papillons apparaissent dans la cuisine, on trie les placards, et rien ne change : le foyer est dans le garage. Nous commençons par poser la question.',
        photo: photoVille('creteil', 'rue-de-l-ecluse.jpg', 'La rue de l’Écluse bordée de haies et de clôtures sur l’île Brise-Pain à Créteil', 'La **rue de l’Écluse**, sur l’île Brise-Pain : dans une maison, un sac de graines pour oiseaux au garage peut être le foyer des mites de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_%C3%89cluse_-_Cr%C3%A9teil_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Le Front de Lac, l’Échat et les studios étudiants',
        texte: 'Autour du **lac**, de l’**université** et de l’hôpital **Henri-Mondor**, les logements changent d’occupants et les placards se transmettent, avec parfois un reste de semoule derrière une étagère. Une larve de mite alimentaire quitte sa nourriture pour se transformer dans un angle ou une fente : un placard vidé et essuyé peut donc encore libérer des papillons. À l’emménagement, un passage de l’aspirateur dans les trous d’étagère vaut mieux qu’un coup d’éponge.',
        photo: photoVille('creteil', 'lac-de-creteil-roseaux.jpg', 'Le lac de Créteil, ses roseaux au premier plan et des tours à l’horizon', 'Le **lac de Créteil** et les tours voisines : dans un logement repris, les placards peuvent garder des cocons de mites alimentaires.', 'Paul Fleury', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Le_lac_de_Cr%C3%A9teil_-_panoramio_(1).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Créteil : quatre photos pour savoir laquelle vous avez',
    intro: 'Regardez d’abord où vole le papillon, puis la couleur de ses ailes. Cuisine et ailes bicolores : mite alimentaire. Chambre et reflet doré : mite des vêtements. Un doute ? Envoyez-nous votre photo sur WhatsApp, l’identification est gratuite.',
    items: [
      {
        nom: 'La mite alimentaire, ailes claires puis cuivrées',
        texte: 'Son nom exact est **pyrale des fruits secs**. Au repos, ses ailes sont **gris clair à la base** et **cuivrées au bout**. Le papillon ne mange pas vos provisions : il cherche où pondre. Une femelle dépose **100 à 300 œufs**, qui éclosent en **2 à 14 jours**. En voir voler un le soir, près de la lampe de la cuisine, est le signal à prendre au sérieux.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : ses ailes en deux couleurs la distinguent de la mite des vêtements.' },
      },
      {
        nom: 'La même, morte sur une étagère',
        texte: 'On la découvre aussi sans vie, au fond d’un placard ou dans un luminaire. Les couleurs sont ternies, mais la **limite nette entre la base claire et l’extrémité sombre** reste visible. Près d’elle, cherchez les vrais indices : des **fils de soie** dans la farine, des grumeaux collés, une petite chenille **blanc sale à rosée** de 12 à 14 mm qui grimpe vers le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : trouvée dans un placard cristolien, elle justifie d’ouvrir tous les paquets.' },
      },
      {
        nom: 'La mite des vêtements, petite et dorée',
        texte: 'Longue de **7 à 10 mm**, d’un beige doré uni, elle **fuit la lumière** et court dans les plis plutôt que de voler autour des lampes. L’adulte ne se nourrit pas : seules ses larves mangent. Chaque femelle pond **40 à 50 œufs** sur la laine, la soie, la fourrure ou les plumes. Si vous l’apercevez quand vous déplacez un manteau, l’infestation est déjà en place.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un petit papillon doré qui se cache dans l’ombre d’une penderie.' },
      },
      {
        nom: 'Les dégâts dans la laine',
        texte: 'Des trous irréguliers, des zones rasées, de **petites crottes** de la couleur du tissu, des **tubes de soie** : voilà la signature des larves, qui choisissent les cols, les revers et les coutures. La transpiration les attire, d’où les attaques sur un vêtement rangé après avoir été porté. Pas de soie, mais de petites mues velues ? Pensez à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites** sur un tissu en laine : fibres rongées et petites crottes sombres dans la trame.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites reviennent dans un logement cristolien',
    paras: [
      'Elles entrent d’abord avec les **courses**. Un paquet peut être contaminé avant l’achat, et la mite alimentaire apprécie le vrac comme l’emballé : farines grossières, semoule, riz, noix, chocolat, thé, épices. Entre les marchés, les commerces du centre et le centre commercial régional, personne ne peut inspecter chaque sachet. Ce qui dépend de vous, c’est la suite : un **bocal en verre fermé** isole le problème, un paquet pincé avec un élastique le laisse gagner toute l’étagère.',
      'Elles restent ensuite à cause d’un **oubli**. Dans une cuisine, c’est une composition de fleurs séchées, un paquet de lentilles tombé derrière le tiroir, les croquettes d’un chat parti depuis longtemps. Dans une chambre, c’est l’écharpe en laine au fond d’un sac, un chapeau de feutre, le dessous d’un tapis où l’aspirateur ne passe pas. Le tri fait en vitesse un dimanche ne touche pas ces endroits, et trois semaines plus tard les papillons sont de retour.',
      'La **saison** joue moins qu’on ne l’imagine. Dans un appartement chauffé, la mite alimentaire peut se reproduire tout l’hiver, et les larves de la mite des vêtements se développent au mieux vers **28 °C** (Wikipédia), une température que l’on approche près d’un radiateur ou d’une colonne de chauffage. Le changement de garde-robe, en revanche, est le moment des découvertes : c’est en ressortant les pulls à l’automne que l’on voit ce qui s’est passé pendant l’été.',
      'Reste le cas des immeubles. Une mite alimentaire vole, passe par une porte ouverte ou une gaine, et une cuisine très propre peut recevoir les papillons d’une autre. Si vous avez trié et rangé en bocaux et que des papillons arrivent encore, parlez-en sur votre palier : deux cuisines traitées la même semaine valent mieux que la vôtre traitée deux fois.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Créteil (94000) : les quatre temps de notre passage',
    etapes: [
      { t: 'L’identification, avant le prix', x: 'Vous nous envoyez une photo du papillon, de la larve ou du dégât. Nous vous disons s’il s’agit d’une mite alimentaire, d’une mite des vêtements ou d’un autre insecte, et nous annonçons le prix : **dès 120 € TTC**, sur devis si plusieurs pièces ou un local professionnel sont touchés ([prix d’un traitement contre les mites](/tarifs/mites)).' },
      { t: 'La recherche du foyer', x: 'En cuisine : chaque paquet, le dessus et le dessous des étagères, les trous de fixation, les angles du plafond, les réserves au garage ou à la cave. Côté textiles : penderies, dessous de tapis, fauteuils, cartons, grenier. Le technicien ne traite pas tant que la source n’est pas trouvée ou au moins délimitée.' },
      { t: 'Le traitement, adapté à la pièce', x: '**Aspiration** des fentes et des cocons, puis **vapeur sèche** sur les étagères, les plinthes, les tapis et les tissus qui la supportent ; **froid** pour les textiles fragiles ; **insecticide professionnel** en application ciblée dans les fentes et le long des plinthes quand il est utile. Jamais sur vos aliments, jamais sur vos vêtements.' },
      { t: 'La surveillance', x: 'Des **pièges à phéromones** posés après le passage indiquent si des mâles volent encore : ils servent à contrôler, pas à éliminer. Vous recevez les consignes de rangement et une attestation si votre bailleur ou votre syndic la demande. La **garantie 1 an** couvre la suite, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Créteil (94000) : cinq situations types',
    cas: [
      { t: 'Des papillons malgré des placards vidés deux fois', x: 'Tout a été jeté, lavé, rangé en bocaux, et ils reviennent. Dans cette situation type, la source est hors du placard : croquettes, graines pour oiseaux, épis décoratifs, ou cocons logés dans les trous des étagères et l’angle du plafond. Nous élargissons la recherche à tout le logement, puis nous traitons les fentes.' },
      { t: 'Le costume et le manteau troués à l’automne', x: 'Rangés au printemps sans nettoyage, ressortis en octobre avec des trous au col. Nous contrôlons toute la penderie, pas seulement la pièce abîmée, puis le dessous des tapis de la chambre. Les vêtements partent au lavage ou au nettoyage à sec, les murs et les plinthes reçoivent notre traitement.' },
      { t: 'Le tapis de laine sous le canapé', x: 'Les larves évitent les zones où l’on marche et mangent le bord caché sous le meuble. Un tapis de famille ne se jette pas : aspiration des deux faces, vapeur sèche si la teinture la supporte, ou passage au froid. Le technicien vous dit franchement quand une pièce est trop atteinte.' },
      { t: 'Le studio repris près de l’université', x: 'Le nouvel occupant n’a pas encore fait ses courses et des papillons volent déjà. Les cocons du locataire précédent étaient dans les charnières et derrière les étagères. Une photo datée pour le propriétaire, un traitement de la cuisine vide, et l’on range ensuite.' },
      { t: 'La réserve d’un commerce ou d’un restaurant', x: 'Farine, riz, épices : un sac infesté met tout le stock en cause, et le règlement européen sur l’hygiène des denrées impose de maîtriser les nuisibles. Nous inspectons la réserve, isolons les lots suspects avec vous, traitons les fentes sans toucher aux denrées et posons des pièges de suivi.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Créteil : locataire, propriétaire ou syndic, qui règle la facture ?',
    paras: [
      'Pour des mites venues avec vos courses ou installées dans vos lainages, le traitement reste en général **à la charge de l’occupant**. C’est l’usage du logement qui est en cause, et le bailleur n’a pas à intervenir dans vos placards.',
      'La situation change si l’insecte était là **avant vous**. La loi du 6 juillet 1989 (article 6) oblige le propriétaire à remettre un logement exempt d’infestation d’espèces nuisibles et parasites, et un logement décent ne doit pas être envahi par des animaux nuisibles (service-public.fr). Des papillons dès la remise des clés, des cocons sous les étagères d’une cuisine équipée : photographiez, datez, écrivez sans attendre.',
      'En copropriété, un nid d’oiseau dans la toiture ou un local commun où pourrissent des denrées relèvent du **syndic**. La désinsectisation des parties communes compte parmi les charges que le bailleur peut récupérer auprès des locataires. Notre attestation précise l’espèce, les pièces traitées et l’origine probable ([location et copropriété : qui paie contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les mites à Créteil ?', a: 'Il commence à **120 € TTC**, que les mites soient dans la cuisine ou dans la penderie. Si plusieurs pièces, une maison entière ou un commerce sont touchés, nous établissons un devis gratuit ([tarifs mites](/tarifs/mites)).' },
    { q: 'Comment savoir si j’ai des mites alimentaires ou des mites des vêtements ?', a: 'Par le lieu et les ailes. Cuisine, ailes claires puis cuivrées : mite alimentaire. Chambre, papillon doré qui fuit la lumière : mite des vêtements. Notre guide détaille [les 7 différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference), et une photo sur WhatsApp suffit pour trancher.' },
    { q: 'J’habite une tour du Nouveau Créteil : les mites peuvent-elles venir d’un autre appartement ?', a: 'Oui, la mite alimentaire vole et profite d’une porte, d’une fenêtre ou d’une gaine. Avant d’accuser l’étage, vérifiez vos propres réserves, croquettes comprises. Si tout est en bocaux et que les papillons continuent, prévenez les voisins et le gestionnaire.' },
    { q: 'J’ai rangé un tapis dans ma cave du Mont-Mesly : risque-t-il d’être mangé ?', a: 'S’il contient de la laine, oui : l’obscurité et le calme conviennent aux larves. Nettoyez-le avant de le ranger, emballez-le dans une housse hermétique et déroulez-le de temps en temps. Déjà atteint ? Ne le remontez pas dans l’appartement avant de nous l’avoir montré en photo.' },
    { q: 'Ma maison du Vieux Créteil a un nid d’oiseau sous le toit : y a-t-il un lien avec mes pulls troués ?', a: 'C’est possible. Les plumes et les débris d’un nid abandonné nourrissent les larves de la mite des vêtements, et aussi celles de l’anthrène. Nous vérifions les combles pendant l’inspection. Un nid occupé ne se touche pas : on attend le départ des oiseaux.' },
    { q: 'Je nourris les oiseaux de mon jardin sur l’île Brise-Pain : les graines attirent-elles les mites ?', a: 'Elles figurent parmi les aliments préférés de la mite alimentaire, selon l’université du Kentucky. Gardez-les dans un bidon à couvercle étanche, hors de la maison si possible. Quatre jours au congélateur à −18 °C règlent le sort d’un petit sac suspect.' },
    { q: 'Je viens de prendre un studio près de l’Échat et des papillons volent dans la cuisine : que faire ?', a: 'Photographiez-les, prévenez le propriétaire par écrit et n’entreposez rien dans les placards. Des cocons laissés par l’occupant précédent sont l’hypothèse la plus simple. Une cuisine vide se traite plus vite qu’une cuisine pleine.' },
    { q: 'Tenez-vous compte des horaires d’un commerce du centre de Créteil ?', a: 'Oui, nous intervenons tôt, le soir ou le week-end, sans majoration. Pour une réserve alimentaire, nous préparons la visite avec vous : lots à isoler, produits à sortir, points à contrôler.' },
    { q: 'Faut-il jeter toute la nourriture en cas de mites alimentaires ?', a: 'Non, seulement ce qui est infesté et ce qui était mal fermé juste à côté. Farine, céréales, riz, pâtes, fruits secs, chocolat, thé, épices : tout s’ouvre et se regarde à la lumière. Conserves et bocaux bien fermés se gardent. Le reste part dans un sac noué, hors du logement.' },
    { q: 'Avoir mangé des céréales avec des mites, est-ce grave ?', a: 'La mite alimentaire ne pique pas et n’est pas connue pour transmettre de maladie. Un aliment souillé de soie, de mues et de crottes ne se consomme pas pour autant. En cas de symptôme ou d’allergie connue, demandez l’avis d’un médecin ou d’un pharmacien.' },
    { q: 'Les mites piquent-elles ?', a: 'Non, aucune des deux. Si vous avez des boutons au réveil, cherchez ailleurs : [punaises de lit](/punaises-de-lit/creteil) ou [puces](/puces/creteil). Des trous dans un tee-shirt en coton ne sont pas non plus leur œuvre, car leurs larves digèrent des fibres animales.' },
    { q: 'Pourquoi des vers rampent-ils au plafond de ma cuisine ?', a: 'Ce sont des larves de mite alimentaire. Arrivées à maturité, elles quittent la nourriture et montent s’installer dans l’angle du mur et du plafond pour tisser leur cocon. Le foyer est plus bas, dans un paquet : c’est lui qu’il faut trouver.' },
    { q: 'Les pièges à phéromones éliminent-ils les mites ?', a: 'Non. Ils attirent les **mâles** d’une seule espèce et en capturent une partie, pendant que femelles, œufs et larves poursuivent leur cycle. Nous les utilisons pour surveiller et pour vérifier que le traitement a marché.' },
    { q: 'Les boules antimites, le cèdre ou la lavande peuvent-ils suffire ?', a: 'Non. Un placard en cèdre est rarement efficace, d’après l’université du Kentucky, et aucun sachet parfumé ne vient à bout de larves installées. Quant au paradichlorobenzène des anciennes boules, il est interdit comme biocide dans l’Union européenne depuis 2008 : si vous en retrouvez, ne les utilisez pas.' },
    { q: 'Peut-on traiter les mites sans insecticide à Créteil ?', a: 'Oui, dans bien des cas : tri, aspiration, vapeur sèche sur les supports qui la tolèrent, froid pour les textiles délicats. L’insecticide ciblé reste réservé aux fentes et aux plinthes quand l’infestation est étendue. Le technicien vous explique son choix avant de commencer.' },
    { q: 'Combien de temps faut-il congeler un pull pour tuer les larves ?', a: 'Au moins **deux semaines entre −18 et −20 °C** pour des textiles, dans un sac fermé, selon les recommandations d’English Heritage pour ses collections. Un passage de quelques heures ne sert à rien. Laissez ensuite le sac revenir à température ambiante avant de l’ouvrir.' },
    { q: 'Mes vêtements seront-ils traités avec un produit ?', a: 'Non. L’université du Kentucky déconseille de pulvériser un insecticide sur les vêtements et la literie, et nous suivons cette règle. Vos textiles passent au lavage à chaud, au nettoyage à sec, à la vapeur ou au froid, selon l’étiquette ; le produit va dans les fentes.' },
    { q: 'En combien de temps les mites disparaissent-elles après l’intervention ?', a: 'Quelques papillons issus de cocons cachés peuvent encore sortir dans les semaines qui suivent. Ce qui compte, c’est que leur nombre baisse et qu’aucune larve neuve n’apparaisse. Si ce n’est pas le cas, appelez-nous : la garantie d’un an est faite pour cela.' },
    { q: 'Intervenez-vous contre les mites dans les villes voisines de Créteil ?', a: 'Oui : Maisons-Alfort, Alfortville, Saint-Maur-des-Fossés, Bonneuil-sur-Marne, Limeil-Brévannes, Valenton, Choisy-le-Roi, et au-delà dans toute l’Île-de-France. La méthode et la liste des villes sont sur notre page [traitement contre les mites](/services/mites).' },
    { q: 'Que dois-je photographier pour un devis ?', a: 'Le papillon posé, une larve, les fils dans un paquet ou le trou dans le tissu, puis la pièce dans son ensemble. Précisez votre quartier et ce que vous avez déjà jeté ou lavé. WhatsApp ou téléphone, au **07 68 07 72 19** : votre **exterminateur** répond et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Créteil', 'quartiers, Mont-Mesly, Choux, Marne, lac'),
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
      titre: 'Se débarrasser des mites à Créteil (94000) : l’essentiel en 7 points',
      points: [
        '**Deux insectes** : mite alimentaire dans la cuisine, mite des vêtements dans la penderie et les tapis.',
        '**Prix** : dès 120 € TTC, sur devis pour plusieurs pièces ou un professionnel ([tarifs](/tarifs/mites)).',
        '**Le foyer avant tout** : un paquet, un tapis ou un nid oublié relance l’infestation.',
        '**Les larves font les dégâts**, pas les papillons que l’on écrase.',
        '**Méthodes** : aspiration, vapeur sèche, froid, insecticide ciblé dans les fentes, pièges de contrôle.',
        '**Ni vos aliments ni vos vêtements** ne reçoivent de produit.',
        '**Urgence** : 7j/7, sans majoration le soir ni le week-end, garantie 1 an.',
      ],
    },
    barometre: 'Œufs, durée du cycle, taille, température : chaque donnée renvoie à une source publique citée en bas de page. Pour aller plus loin, lisez [d’où viennent les mites alimentaires](/blog/mites-alimentaires-cuisine) et [comment en finir avec les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous hésitez encore sur l’insecte ? Notre outil [identifier un nuisible](/identifier-nuisible) compare en photos la mite, l’anthrène, le charançon et les autres petites bêtes de la maison.',
    methodes: {
      titre: 'Vapeur, froid, insecticide, pièges : quelle élimination des mites pour votre logement ?',
      intro: 'Nous disposons de toutes les méthodes et n’en imposons aucune. Le support décide : une étagère en mélaminé, un tapis ancien et un manteau de fourrure ne se traitent pas de la même façon.',
      items: [
        { t: 'Le tri et l’aspiration', x: 'La base des deux traitements. L’embout fin passe dans les trous d’étagère, les charnières, les plinthes et le bord des tapis pour retirer œufs, larves et cocons. Le sac quitte le logement aussitôt.' },
        { t: 'La vapeur sèche', x: 'Une chaleur vive, peu d’humidité et aucun produit : elle convient aux étagères, aux joints, aux tapis et aux fauteuils qui la supportent. Elle n’a pas d’effet dans la durée, d’où l’importance de traiter tout le foyer.' },
        { t: 'Le froid', x: 'La solution des textiles délicats, laine fine, soie, fourrure, que la chaleur abîmerait. Il demande un emballage étanche et de la patience : on compte en semaines, pas en heures.' },
        { t: 'L’insecticide ciblé', x: 'Réservé au technicien Certibiocide, dans les fentes, derrière les meubles et le long des plinthes, quand les larves sont dispersées. Placards vidés avant, délai de retour respecté après.' },
        { t: 'Les pièges à phéromones', x: 'Un thermomètre plutôt qu’un remède : ils révèlent la présence de mâles et confirment, semaine après semaine, que la population s’éteint.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos mites à notre société de désinsectisation à Créteil',
      items: [
        { t: 'Le bon insecte dès le départ', x: 'Mite de cuisine, mite de penderie ou anthrène : l’identification sur photo évite un traitement à côté de la cible.' },
        { t: 'Un prix connu à l’avance', x: 'Dès 120 € TTC, annoncé après vos photos. Le soir, le dimanche ou un jour férié, il ne bouge pas.' },
        { t: 'Une recherche complète', x: 'Cave, grenier, garage, dessous des tapis : nous allons là où un tri de placard ne va pas.' },
        { t: 'Le choix de la méthode', x: 'Avec ou sans insecticide, expliqué avant de commencer, selon vos textiles, vos enfants et vos animaux.' },
        { t: 'La discrétion', x: 'Véhicule banalisé sur demande : des mites ne disent rien de la propreté d’un foyer, mais cela ne regarde que vous.' },
        { t: 'Un suivi écrit', x: 'Garantie 1 an, consignes de rangement et attestation pour le bailleur, le syndic ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant votre technicien à Créteil : les bons gestes contre les mites',
      faire: [
        'Photographier le **papillon**, la **larve** ou le **trou** avant de nettoyer.',
        'Mettre les paquets suspects dans un **sac noué** et les sortir du logement.',
        'Isoler les lainages atteints dans un **sac fermé**, séparés des autres.',
        'Noter **où** et **à quelle heure** vous voyez les papillons.',
        'Penser aux **oubliés** : croquettes, graines, fleurs séchées, cartons de cave.',
      ],
      eviter: [
        'Vaporiser une **bombe insecticide** dans un placard à provisions.',
        'Répandre de vieilles **boules antimites** retrouvées dans un tiroir.',
        'Secouer un tapis infesté dans la **chambre** ou sur le palier.',
        'Ranger les courses neuves dans un placard **non traité**.',
        'Descendre les vêtements troués à la **cave** en attendant de décider.',
      ],
      note: 'Trous dans la laine mais aucun papillon en vue ? Comparez avec notre article sur [l’anthrène, son origine et son traitement](/blog/anthrenes-origine-traitement) avant de nous écrire.',
    },
    tarifsIntro: 'À Créteil, le prix d’un traitement contre les mites dépend de l’espèce, du nombre de pièces et des objets à protéger. Il vous est donné sur photo ou au téléphone, avant que nous prenions la route.',
    garantie: {
      titre: 'Des mites de retour après le traitement à Créteil ? La garantie, concrètement',
      paras: [
        'Un papillon isolé dans les jours qui suivent n’est pas un échec : il sort d’un cocon formé avant notre venue. Notez la date, gardez le piège en place et ne rouvrez pas les bocaux pour rien.',
        'Si des larves neuves apparaissent ou si les captures repartent à la hausse, appelez-nous. Pendant **un an**, nous revenons chercher ce qui a échappé à la première inspection et nous traitons de nouveau si besoin. La garantie suppose que les denrées restent en boîtes fermées et que les lainages soient nettoyés avant d’être rangés.',
      ],
    },
    pros: {
      titre: 'Professionnels de Créteil : les mites dans une réserve, un hôtel ou une boutique',
      intro: 'Préfecture, université, commerces : la ville compte des métiers où une seule mite coûte cher, en stock ou en réputation. Chaque passage donne lieu à un compte rendu.',
      items: [
        { t: 'Restaurants et boulangeries', x: 'Contrôle des réserves de farine, de riz et d’épices, traitement des fentes, pièges de suivi. Le règlement (CE) n° 852/2004 impose de maîtriser les organismes nuisibles là où l’on prépare des denrées.' },
        { t: 'Épiceries et commerces de vrac', x: 'Le vrac est la porte d’entrée classique : nous vérifions silos, bacs et arrière-boutique, et nous vous aidons à isoler les lots.' },
        { t: 'Hôtels et locations meublées', x: 'Moquettes, tapis, couvertures de laine : inspection des chambres et des lingeries, traitement par vapeur sèche entre deux séjours.' },
        { t: 'Boutiques de vêtements et retouches', x: 'Un lot de laine infesté menace tout le portant. Nous traitons les réserves et les cabines en dehors des heures d’ouverture, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites : cinq habitudes à garder à Créteil',
      items: [
        { t: 'Le bocal, dès le retour des courses', x: 'Verre ou boîte épaisse à joint : le carton et le plastique fin ne retiennent pas les larves.' },
        { t: 'La règle du plus ancien', x: 'Devant ce qui est ouvert, derrière ce qui est neuf. Un paquet que l’on finit n’a pas le temps de devenir un foyer.' },
        { t: 'Laver avant de ranger', x: 'Un pull porté une seule fois attire les larves par ses traces de sueur. On nettoie, on sèche, puis on range en housse fermée.' },
        { t: 'Déplacer les meubles', x: 'Deux ou trois fois par an, l’aspirateur passe sous le canapé, sous le lit et sur l’envers du tapis.' },
        { t: 'Surveiller le toit et la cave', x: 'Un nid vide se retire hors saison de nidification, un carton de laine se remonte ou se vide : moins de réserves oubliées, moins de mites.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Créteil (94000) : une réponse 7j/7',
      paras: [
        'Des larves dans les biscuits des enfants, une réserve de restaurant touchée à la veille d’un service, une robe de mariée menacée : une **urgence** mites existe, et nous la prenons comme telle, soirs, week-ends et jours fériés sans majoration.',
        'Appelez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp. Notre **exterminateur de mites** vous dit quoi isoler tout de suite, vous donne le prix du traitement et cale un passage à Créteil depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'À Créteil, des mites dans un logement privé ne relèvent pas de la **mairie** : le bon interlocuteur est votre **propriétaire** ou votre **syndic**. Le service d’hygiène municipal devient utile si un local laissé à l’abandon ou un logement insalubre entretient des insectes dans tout l’immeuble.',
  },
}

export default fiche
