// Mites à L’Île-Saint-Denis (25/12/2026). Angle : la crue et la décrue. Dans une commune qui est une île de la Seine, on lit une infestation comme un niveau d’eau : montée, pic, repli, dépôts laissés derrière, et l’on fixe la réponse selon la cote.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/l-ile-saint-denis.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93039', 'L’Île-Saint-Denis')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sur une île, on sait lire un niveau qui monte. Un papillon par semaine, puis trois, puis des larves au plafond : les mites montent aussi, par paliers. À L’Île-Saint-Denis, nous mesurons où vous en êtes sur photo, nous coupons l’arrivée, puis nous nettoyons ce que l’infestation a déposé.',
  societe: {
    titre: 'Mites à L’Île-Saint-Denis (93450) : une société de désinsectisation qui lit le niveau',
    paras: [
      '**L’Île-Saint-Denis** partage avec Béhuard, sur la Loire, une rareté relevée par Wikipédia : les limites de la commune sont exactement celles d’une île de fleuve. Le mot « cote » y prend tout son sens. Une invasion de mites suit une courbe comparable : une **montée** que l’on néglige, un **pic** qui affole, un **repli** qui trompe, puis des **dépôts** au fond des meubles. Choisir le bon traitement suppose de savoir où l’on se situe.',
      'Deux courants peuvent monter chez vous, séparément. La **mite alimentaire** part de la cuisine, d’un sachet de farine, de noix ou de croquettes. La **mite des vêtements** part d’un tapis, d’un col de laine, d’un coussin de plumes. Notre **société de désinsectisation** détermine lequel des deux coule, car on n’arrête pas l’un avec les moyens de l’autre.',
      'L’île s’étire sur **6,5 km** et ne dépasse pas trois cents mètres de large. Les **8 696 habitants** recensés par l’Insee se partagent un centre ancien, des résidences et un quartier neuf au sud. Des techniciens munis du **Certibiocide** les rejoignent depuis Saint-Maurice, en semaine comme le dimanche. Pour un autre visiteur nocturne, celui qui pique, voyez [punaises de lit à L’Île-Saint-Denis](/punaises-de-lit/l-ile-saint-denis).',
    ],
  },
  chiffres: [
    { valeur: '8 696', texte: 'habitants sur une île de 1,74 km² : quelques rues, et tous les types de logement ou presque.', source: GEO },
    { valeur: '100 à 300 mètres', texte: 'de large pour l’île entière : l’eau n’est jamais loin, la cave et le rez-de-chaussée méritent un regard particulier.', source: wiki('L’Île-Saint-Denis', 'géographie') },
    { valeur: '25 jours', texte: 'au plus court entre deux générations de mites alimentaires : la montée peut être rapide dans une cuisine chaude.', source: UKY_612 },
    { valeur: '2 ans', texte: 'au plus long pour le cycle d’une mite des vêtements : une décrue apparente peut cacher un niveau qui stagne.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Où les mites montent à L’Île-Saint-Denis : du quai du Saule-Fleuri à la pointe sud',
    intro: 'Le nord de l’île est un parc, le centre rassemble les commerces et les maisons, le sud se transforme. Nous parcourons ici l’île secteur par secteur, en indiquant pour chaque secteur le point bas : l’endroit où une infestation s’accumule sans bruit.',
    zones: [
      {
        nom: 'La rue Méchin et la mairie',
        texte: 'La **rue Méchin** traverse l’île d’est en ouest, avec le tramway, la mairie et les principaux commerces. Au-dessus et à côté des boutiques, des logements. **Point bas : la réserve de produits secs**, celle du commerce comme la vôtre. Quand la pyrale s’y établit, le niveau monte sans que la salle ou la cuisine en montre rien. Nous proposons au commerçant un contrôle hors ouverture, et à l’habitant une vérification de tous ses paquets entamés.',
        photo: photoVille('l-ile-saint-denis', 'mairie.jpg', 'La mairie de L’Île-Saint-Denis, façade de pierre, horloge et campanile', 'La **mairie de L’Île-Saint-Denis** : dans le centre, une réserve de produits secs peut laisser monter les mites sans se faire remarquer.', 'Olivier2000', 'CC BY 1.0', 'https://commons.wikimedia.org/wiki/File:Mairie_de_L%27%C3%8Ele-Saint-Denis_93.jpg'),
      },
      {
        nom: 'Les vieilles maisons, avant et après 1910',
        texte: 'La crue de 1910 a dévasté l’île. Le sol a ensuite été relevé, et seules quelques maisons demeurent à **l’ancien niveau**, raconte Wikipédia. Si la vôtre a une cave ou une pièce en contrebas, demandez-vous ce qui y séjourne. **Point bas : le textile mis à l’écart**, tapis roulé, matelas de laine, rideau. Il peut être sec et sain, ou abriter des larves de mites des vêtements. On le déroule avant de le croire.',
        photo: photoVille('l-ile-saint-denis', 'crue-1910.jpg', 'Des maisons basses et leurs clôtures prises par les eaux en 1910, sur une carte ancienne', 'La **crue de 1910** sur une carte postale : une infestation de mites monte plus discrètement, mais laisse elle aussi des dépôts.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Ile_Saint-Denis.Crue_de_1910.Quartier_des_Allumettes_et_du_Saule-Fleuri.jpg'),
      },
      {
        nom: 'Le Bocage et ses terrasses plantées',
        texte: 'La cité du **Bocage** est citée comme exemple d’architecture à terrasses-jardins. Un jardin en étage, cela signifie parfois une mangeoire, un sac de graines, des oiseaux qui nichent dans un recoin. **Point bas : le coffre ou le placard de terrasse.** Les graines nourrissent la mite de cuisine ; les plumes d’un nid déserté, celle des lainages. Un même recoin peut donc alimenter les deux courants à la fois.',
        photo: photoVille('l-ile-saint-denis', 'rue-du-bocage-haie.jpg', 'Un feuillage épais déborde sur le trottoir, devant les immeubles clairs de la rue du Bocage', 'La **rue du Bocage** : sur une terrasse, un sac de graines ou un vieux nid peut être le point de départ des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bocage_%C3%8Ele_St_Denis_3.jpg'),
      },
      {
        nom: 'Le quai du Saule-Fleuri et le bord du parc',
        texte: 'Plus au nord commencent les arbres, puis le **parc départemental**, qui occupe toute la largeur de l’île. Un soir d’été, fenêtre ouverte et lampe allumée, des papillons entrent : ce ne sont pas forcément des mites. **Point bas : le doute.** On traite parfois une cuisine pour un insecte de jardin. Une photo, une aile bien lisible, et nous vous disons si le niveau monte vraiment ou si la visite était passagère.',
        photo: photoVille('l-ile-saint-denis', 'quai-du-saule-fleuri.jpg', 'Un bouleau, un parapet et des péniches au bord de la Seine, quai du Saule-Fleuri', 'Le **quai du Saule-Fleuri** : près de l’eau et des arbres, un papillon entré par la fenêtre n’est pas toujours une mite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Saule_Fleuri_-_L%27%C3%8Ele-Saint-Denis_(FR93)_-_2021-05-20_-_1.jpg'),
      },
      {
        nom: 'Le sud, de l’écoquartier à la pointe',
        texte: 'Une partie du **Village olympique** de 2024 a été bâtie ici, dans un nouveau quartier tourné vers le fleuve. Plus loin viennent des commerces, des résidences et la pointe amont. Dans un logement récent, **le point bas est le dressing** : si vous y rangez d’un coup toute une garde-robe, elle y entre avec ce qu’elle contenait déjà. Un seul lainage habité suffit à lancer une montée, lente, que l’on découvre à la saison suivante.',
        photo: photoVille('l-ile-saint-denis', 'sud-ile.jpg', 'Des immeubles derrière les arbres au sud de l’île, vus du pont de Saint-Ouen', 'Le **sud de L’Île-Saint-Denis** : dans un appartement récent, les mites arrivent avec la garde-robe et se découvrent plus tard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sud_%C3%8Ele_St_Denis_vue_depuis_Pont_St_Ouen_%C3%8Ele_St_Denis_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Deux mites, quatre images : ce qui monte chez vous à L’Île-Saint-Denis',
    intro: 'L’aile dit l’espèce, la quantité dit le niveau. Prenez une photo avant de nettoyer : après un coup d’éponge, il ne reste plus de repère à lire.',
    items: [
      {
        nom: 'Premier repère : un papillon bicolore',
        texte: 'Posé sur la hotte ou le mur, il présente une base **claire** et une fin d’aile **couleur de cuivre**. C’est la mite alimentaire à l’âge adulte. Elle pond **100 à 300 œufs**, éclos en **deux à quatorze jours**. Un individu isolé correspond peut-être au tout début de la montée, à condition d’ouvrir les paquets le soir même.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : aperçue seule, elle marque peut-être le début de la montée.' },
      },
      {
        nom: 'Deuxième repère : les corps et les dépôts',
        texte: 'Des papillons secs sur le rebord d’une fenêtre, des fils entre les grains, des cocons au plafond : le niveau est déjà passé par là, et plus d’une fois. Les larves, **blanc sale tirant sur le rose**, quittent alors la nourriture pour chercher un angle. Notez jusqu’où vous en trouvez, c’est l’étendue à traiter.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : comme une laisse de crue, elle indique jusqu’où l’infestation est montée.' },
      },
      {
        nom: 'Troisième repère : un éclair doré dans l’armoire',
        texte: 'De **7 à 10 mm** seulement, la mite des vêtements traverse un pli et disparaît. Elle évite la lampe, ne mange pas, et se fait donc peu remarquer. Quand elle devient visible, ses **40 à 50 œufs** sont sans doute déjà déposés. On ne mesure pas son niveau au nombre de papillons, mais au nombre de lainages atteints.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et furtive : le niveau se lit sur les lainages, pas sur les papillons.' },
      },
      {
        nom: 'Quatrième repère : la fibre qui manque',
        texte: 'Un trou, une plage usée, des **tubes de soie** et des grains assortis au tissu. Les larves choisissent les endroits marqués par la sueur : encolure, revers, dessous de manche. Comptez les pièces touchées et leur place dans l’armoire. Si vous ne trouvez que des peaux velues, un anthrène est passé par là.',
        photo: { ...PH_DEGATS, legende: 'Des **pertes de fibres** sur un lainage : chaque pièce atteinte aide à estimer l’étendue des mites.' },
      },
    ],
  },
  local: {
    titre: 'Montée, pic, repli, dépôts : la vie d’une infestation de mites dans un logement îlodionysien',
    paras: [
      '**La montée** est silencieuse. Les larves mangent à l’intérieur d’un paquet ou sous un tapis, sans bruit ni odeur. Vous achetez, vous rangez, vous oubliez. C’est la période où tout serait simple : un sachet à jeter, une étagère à aspirer. C’est aussi celle où personne n’appelle, faute de savoir.',
      '**Le pic** surprend. Plusieurs papillons par soirée, une larve sur le mur, un pull percé au moment de le mettre. L’envie est de vaporiser partout. Ce n’est pas un traitement : le brouillard atteint quelques adultes et laisse la source intacte, tout en retombant sur la vaisselle. Un pic se traite à l’origine, par le retrait de l’aliment ou du textile infesté.',
      '**Le repli** est le moment le plus trompeur. Le tri a été fait, on ne voit plus rien. Mais des larves sont déjà parties se transformer dans une fente, et celles de la mite des vêtements peuvent patienter longtemps. Arrêter là, c’est s’exposer à une seconde vague, surtout dans un logement chauffé où il fait **20 °C** tout l’hiver.',
      '**Les dépôts**, enfin, restent quand l’infestation est éteinte : cocons vides, toiles, crottes, miettes. Les aspirer n’est pas qu’une affaire de propreté. Un meuble nettoyé permet de lire le moindre signe nouveau ; un meuble encore marqué fait croire à tort que tout recommence.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à L’Île-Saint-Denis : de l’alerte à la décrue',
    etapes: [
      { t: 'Relever la cote', x: 'Vos photos et trois questions suffisent : quel insecte, combien, depuis quand. Nous en tirons une estimation et un prix. Pour une pièce, il part de **120 € TTC** ; pour une maison, plusieurs pièces ou un commerce, nous préparons un devis gratuit ([nos tarifs mites en détail](/tarifs/mites)).' },
      { t: 'Couper l’arrivée', x: 'Le technicien remonte vers la denrée, le tapis, la doublure ou le nid qui alimente l’ensemble. Il inspecte aussi les pièces voisines et la cave, parce qu’un second apport peut exister. Ce qui est atteint est enfermé avant d’être déplacé.' },
      { t: 'Assécher', x: 'Aspirateur dans les joints et les perçages, **vapeur sèche** sur ce qui résiste à la chaleur, **froid** pour les lainages fins, **insecticide ciblé** dans une fissure lorsque les larves se sont répandues. Assiettes, aliments, vêtements et draps ne reçoivent aucun produit.' },
      { t: 'Surveiller le niveau', x: 'Des pièges à phéromones, qui n’attirent que les mâles, servent d’échelle de lecture. Si les prises s’éteignent, la décrue est acquise. Une **garantie d’un an** couvre la suite, et nous fournissons une attestation si on vous la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à L’Île-Saint-Denis : cinq niveaux, cinq réponses types',
    cas: [
      { t: 'Niveau 1 : un papillon, un paquet', x: 'Une habitante imaginaire voit une pyrale un mardi, ouvre ses placards et trouve le sachet de noix coupable. Rien ailleurs, pas de cocon. Dans ce cas type, un tri soigneux et une surveillance peuvent suffire, et nous le lui dirions franchement au téléphone.' },
      { t: 'Niveau 2 : une étagère entière', x: 'Farine, semoule et chocolat sont tissés de fils. La larve a gagné la tablette du dessus. Nous interviendrions sur le meuble vide, avec aspiration et vapeur, avant de poser un piège témoin. La cuisine reste utilisable, à l’exception du placard concerné.' },
      { t: 'Niveau 3 : la chambre et le tapis', x: 'Trois lainages troués, un tapis de laine qui passe sous le lit. La mite des vêtements s’est établie des deux côtés. Situation type d’un traitement mixte : nettoyage des textiles lavables, froid pour les autres, vapeur sur le tapis s’il la supporte, fentes du parquet aspirées.' },
      { t: 'Niveau 4 : les deux courants ensemble', x: 'Des papillons dans la cuisine et des trous dans l’armoire. Imaginons un logement où un placard de terrasse abrite graines et vieux nid : une seule cause, deux espèces. On vide ce recoin, puis on mène deux traitements séparés, chacun avec sa méthode.' },
      { t: 'Niveau 5 : l’immeuble', x: 'Plusieurs ménages signalent des pyrales en même temps. Traiter un seul appartement ne ferait que déplacer la question. Nous aiderions à comparer les logements et les communs, puis à présenter au gestionnaire un état clair des étages concernés.' },
    ],
  },
  quiPaie: {
    titre: 'L’Île-Saint-Denis : qui paie quand les mites montent dans un logement loué ?',
    paras: [
      'Moins d’un ménage sur trois est propriétaire sur l’île (**31 %** selon l’Insee). Dans une location, la première question porte sur l’origine. Si la source se trouve dans vos provisions, votre tapis ou votre garde-robe, le traitement est pour vous, comme le serait un nettoyage.',
      'Si l’insecte était présent **avant votre bail**, la charge remonte vers le bailleur. L’article 6 de la loi du 6 juillet 1989 réclame un logement décent, sans nuisibles ni parasites, et service-public.fr reprend ce critère. Le premier jour compte double : photographiez les plafonds, l’intérieur des placards et les moquettes avant d’y mettre vos affaires.',
      'Lorsque les insectes proviennent d’une cave commune, d’une gaine ou d’une toiture d’immeuble, le **syndic** ou l’**organisme HLM** prend la main ; cette désinsectisation entre dans les charges récupérables. Un modèle de démarche figure dans [notre article sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment savoir si l’infestation commence ou si elle dure depuis longtemps ?', a: 'Comptez les traces, pas seulement les papillons. Un adulte et aucun fil : c’est peut-être récent. Des cocons, des toiles, plusieurs paquets atteints : elle a déjà fait plus d’un tour. L’université du Kentucky associe le grand nombre d’insectes à une infestation ancienne.' },
    { q: 'À quel prix intervenez-vous contre les mites sur l’île ?', a: 'Le tarif de base est de **120 € TTC**, pour une cuisine ou une chambre. Un devis gratuit s’applique dès que la surface augmente ou que l’activité est professionnelle. Le passage du pont ne coûte rien de plus. Voir [les tarifs anti-mites](/tarifs/mites).' },
    { q: 'L’humidité de la Seine favorise-t-elle les mites ?', a: 'Aucune de nos sources ne présente le fleuve comme une cause. Ce qui compte pour elles, c’est la nourriture, la tranquillité et la température. Une pièce au bord de l’eau, sans laine ni denrée ouverte, n’a rien pour les retenir.' },
    { q: 'Ma cave est au niveau d’autrefois : puis-je y laisser des tapis ?', a: 'Mieux vaut éviter les matières animales. La laine y resterait sans lumière ni mouvement, ce que recherchent les larves. S’il n’y a pas d’autre place, nettoyez, séchez, emballez hermétiquement et contrôlez le paquet de temps à autre.' },
    { q: 'J’ai une terrasse au Bocage avec une mangeoire : que surveiller ?', a: 'Le sac de graines et les recoins où un oiseau aurait niché. Les graines se gardent dans un bidon étanche. Un nid occupé se respecte ; un nid abandonné se retire, car ses plumes peuvent nourrir des larves.' },
    { q: 'Le tri de mes placards a tout réglé en apparence : faut-il quand même un traitement ?', a: 'Pas systématiquement. Si vous avez trouvé un paquet unique et que rien ne reparaît pendant un cycle, tant mieux. Appelez en revanche si une larve grimpe encore, si un second aliment est touché ou si un lainage se troue.' },
    { q: 'Venez-vous quand un pont ou le trafic complique l’accès à l’île ?', a: 'Oui, nous organisons le trajet en fonction des accès ouverts. Précisez votre quai et le côté de l’île lors de l’appel. Notre tarif ne varie pas avec l’itinéraire.' },
    { q: 'Je m’installe dans l’écoquartier : comment ne pas importer de mites ?', a: 'Profitez des cartons ouverts pour contrôler. Aucun paquet entamé ne devrait passer d’un logement à l’autre sans être inspecté. Lavez ou faites nettoyer la laine avant de la suspendre dans un dressing neuf.' },
    { q: 'Combien de temps une larve de mite alimentaire reste-t-elle dans le paquet ?', a: 'Jusqu’à ce qu’elle ait assez mangé. Elle sort alors, longue de **12 à 14 mm**, et se dirige vers le haut des murs. Le cycle entier, œuf compris, dure de 30 à 300 jours d’après les données publiées.' },
    { q: 'Peut-on garder les pâtes et le riz qui étaient à côté du paquet infesté ?', a: 'S’ils étaient dans un bocal ou une boîte étanche, oui. Un sachet ouvert ou simplement plié doit être regardé grain par grain, et jeté au premier fil. Les conserves ne risquent rien.' },
    { q: 'Mon canapé a des coussins de plumes : comment les vérifier ?', a: 'Ouvrez la fermeture, regardez les coutures et les angles intérieurs. Cherchez des étuis, de la poussière colorée, des larves pâles. Une housse extérieure intacte ne prouve rien. En cas de doute, enfermez le coussin dans un sac et envoyez-nous une photo.' },
    { q: 'Quelle température détruit les larves dans les textiles ?', a: 'Du côté du froid, le repère est de **−18 à −20 °C pendant deux semaines ou davantage**. Du côté du chaud, un lavage à chaud ou un sèche-linge fait l’affaire si l’étiquette le tolère. Entre les deux, la vapeur sèche appliquée par nos soins.' },
    { q: 'Un diffuseur de lavande protégera-t-il ma penderie ?', a: 'Rien ne permet de le promettre. Même le bois de cèdre est rarement efficace, dit l’université du Kentucky. L’odeur rassure, tandis que les larves poursuivent leur repas sous un revers.' },
    { q: 'Existe-t-il un risque pour les enfants ou les personnes allergiques ?', a: 'Les deux mites ne piquent pas et ne transmettent pas de maladie connue. La mite des vêtements peut toutefois déclencher des réactions allergiques. Dans une famille sensible, nous privilégions l’aspiration, la vapeur et le froid, et votre médecin reste le meilleur conseil.' },
    { q: 'Pourquoi trouvez-vous des mites dans des fleurs séchées ?', a: 'Parce que les épis, les graines et certaines compositions sèches servent de nourriture à la mite alimentaire. Un bouquet oublié sur une armoire peut entretenir une petite population pendant que l’on fouille la cuisine.' },
    { q: 'Que disent les pièges à phéromones, et que ne disent-ils pas ?', a: 'Ils disent que des mâles de l’espèce visée circulent. Ils ne disent pas où se trouve la source, et ne comptent ni femelles ni larves. Bons instruments de mesure, ils ne remplacent pas un traitement.' },
    { q: 'Trous dans la laine, mais aucun fil : mite ou autre insecte ?', a: 'Probablement un anthrène, surtout si des mues poilues sont visibles. Il attaque les mêmes matières et appelle une recherche un peu différente, décrite dans [notre article sur l’anthrène](/blog/anthrenes-origine-traitement).' },
    { q: 'Puis-je rester chez moi pendant le traitement ?', a: 'Oui, et c’est même utile pour nous montrer les réserves. Si un produit est appliqué dans une fente, on ferme la pièce le temps indiqué. Animaux et jeunes enfants patientent de préférence ailleurs dans le logement.' },
    { q: 'Quelles villes riveraines de l’île desservez-vous contre les mites ?', a: 'Des deux côtés du fleuve : [Saint-Denis](/mites/saint-denis), [Épinay-sur-Seine](/mites/epinay-sur-seine), [Saint-Ouen-sur-Seine](/mites/saint-ouen-sur-seine), [Gennevilliers](/mites/gennevilliers), [Asnières-sur-Seine](/mites/asnieres-sur-seine), [Villeneuve-la-Garenne](/mites/villeneuve-la-garenne) et [Argenteuil](/mites/argenteuil). Le service est décrit [sur cette page](/services/mites).' },
    { q: 'Quelle est la façon la plus rapide de vous joindre ?', a: 'WhatsApp pour les photos, le **07 68 07 72 19** pour la voix. Annoncez votre estimation, un papillon ou plusieurs, une pièce ou deux, et ce que vous avez déjà retiré. Le devis du traitement suit, sans frais.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('L’Île-Saint-Denis', 'île fluviale, crue de 1910, rue Méchin, Bocage, quartier sud, parc'),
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
      titre: 'Se débarrasser des mites à L’Île-Saint-Denis : sept repères sur l’échelle',
      points: [
        '**Un papillon isolé** : ouvrir les denrées sans attendre.',
        '**Une larve au mur** : la source est plus bas, dans un paquet.',
        '**Un lainage troué** : contrôler l’armoire, le tapis et les coussins.',
        '**Plusieurs pièces** : un traitement professionnel s’impose.',
        '**Plus rien à voir** : garder un piège témoin avant de conclure.',
        '**Côté budget** : dès 120 € TTC la pièce ([autres cas sur devis](/tarifs/mites)).',
        '**Côté délais et garantie** : urgence 7j/7 sans supplément, un an de couverture.',
      ],
    },
    barometre: 'Nos repères de temps et de température sont empruntés à des sources publiques. Deux textes les remettent en contexte : [les mites de la cuisine, de l’œuf au papillon](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, comprendre pour prévenir](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant de mesurer un niveau, il faut savoir ce qui monte. Notre page [identifier un nuisible](/identifier-nuisible) propose des photos à comparer, et l’article sur [les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) détaille leurs écarts.',
    methodes: {
      titre: 'Élimination des mites : quelle technique à quel niveau ?',
      intro: 'Le traitement d’un sachet et celui de trois pièces ne mobilisent pas les mêmes moyens. Voici ce que chaque technique apporte, du plus simple au plus engagé.',
      items: [
        { t: 'Le tri suivi d’une aspiration', x: 'À tous les niveaux. C’est la mesure qui retire le plus de larves en une fois, à condition de sortir le sac et les déchets du logement.' },
        { t: 'La vapeur sèche', x: 'Dès qu’une tablette, un joint ou un tapis est touché. Elle agit par la chaleur seule, au contact, et demande un passage lent et complet.' },
        { t: 'Le froid prolongé', x: 'Pour les étoffes précieuses, quel que soit le niveau. L’objet reste dans son enveloppe étanche du début à la fin, puis se réchauffe lentement.' },
        { t: 'L’insecticide en fissure', x: 'Quand les larves ont quitté la source et se sont réparties dans la pièce. L’application est ponctuelle, faite par un technicien certifié, hors de portée des enfants.' },
        { t: 'Le piège de lecture', x: 'Avant pour confirmer, après pour vérifier. Un outil de mesure, que nous n’avons jamais présenté comme un remède.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui traverse le pont : ce que vous y gagnez',
      items: [
        { t: 'Une réponse proportionnée', x: 'Un paquet n’est pas un sinistre. Nous dimensionnons le traitement, et nous vous disons quand il n’est pas nécessaire.' },
        { t: 'Un interlocuteur certifié', x: 'Le Certibiocide encadre l’emploi des produits professionnels, et nous limitons cet emploi au strict utile.' },
        { t: 'Un tarif sans surprise', x: 'Annoncé avant le trajet, identique un soir férié, détaillé si plusieurs pièces sont concernées.' },
        { t: 'Un vrai regard sur les textiles', x: 'Tapis, cols, plumes, feutres : chaque matière est examinée avant que l’on choisisse chaud ou froid.' },
        { t: 'De la discrétion', x: 'L’île est petite. Sur demande, rien sur le véhicule n’indique la raison de notre venue.' },
        { t: 'Un suivi d’un an', x: 'Si le niveau remonte, nous revenons examiner et traiter de nouveau si besoin. L’attestation est fournie sur simple demande.' },
      ],
    },
    attente: {
      titre: 'En attendant l’intervention sur l’île : contenir la montée',
      faire: [
        'Isoler la **source présumée** dans un sac noué.',
        'Marquer l’endroit des **larves aperçues** avec un bout de ruban.',
        'Tenir **fermée** la porte de la pièce atteinte.',
        'Séparer **denrées** et **textiles** si les deux semblent touchés.',
        'Relire la **liste des recoins** : terrasse, cave, dessus d’armoire.',
      ],
      eviter: [
        'Se rassurer après **un seul soir** de calme.',
        'Traiter le plafond en oubliant **le placard**.',
        'Descendre les textiles atteints dans une **cave partagée**.',
        'Acheter dix **pièges** en guise de traitement.',
        'Ouvrir un sac infesté **au-dessus de l’évier**.',
      ],
      note: 'Le doute porte sur une larve couverte de poils ? Il ne s’agit pas d’une mite, et le traitement change. Commencez par [l’article sur les anthrènes](/blog/anthrenes-origine-traitement) avant de jeter un vêtement.',
    },
    tarifsIntro: 'Sur l’île, le prix dépend du niveau atteint : une étagère, une pièce, un logement, un immeuble. Nous l’évaluons à distance et vous l’annonçons. Vous restez libre de vous en tenir au conseil.',
    garantie: {
      titre: 'Après la décrue : la garantie anti-mites d’un an à L’Île-Saint-Denis',
      paras: [
        'Une décrue laisse quelques flaques. Un adulte peut encore sortir d’un cocon enfoui dans une moulure ; il ne trouve plus de nourriture ouverte et ne fonde rien. Consignez-le, sans relancer un grand ménage.',
        'Si de jeunes larves reparaissent, le niveau remonte pour de bon. Vous avez **un an** pour nous le signaler. Nous cherchons d’où vient l’apport, ancien ou nouveau, et nous traitons encore si besoin. Des denrées closes et des lainages propres sont la meilleure digue entre-temps.',
      ],
    },
    pros: {
      titre: 'Commerces, équipements et résidences de l’île : garder les mites sous la cote d’alerte',
      intro: 'Une activité qui stocke de l’alimentaire ou du textile gagne à être surveillée avant le premier incident. Les interventions se font hors présence du public, sur devis ([page professionnels](/professionnels)).',
      items: [
        { t: 'Commerces de la rue Méchin', x: 'Réserves, sacs entamés, invendus : contrôle des étagères, traitement des fentes et pièges de surveillance.' },
        { t: 'Magasins de vêtements', x: 'Un arrivage de laine se vérifie avant d’être mis en rayon. Cabines, réserve et dessous de podium reçoivent un soin adapté à la matière.' },
        { t: 'Salles et équipements sportifs', x: 'Buvette d’un côté, tapis et tentures de l’autre : les deux espèces ont leur coin. Nous inspectons entre deux événements.' },
        { t: 'Restauration scolaire et associative', x: 'Le règlement européen n° 852/2004 demande de maîtriser les nuisibles. Nous contrôlons les stocks secs et remettons une attestation.' },
      ],
    },
    prevention: {
      titre: 'Maintenir le niveau à zéro : cinq digues contre les mites',
      items: [
        { t: 'La digue de verre', x: 'Bocaux et boîtes à joint pour tout ce qui est sec. Un paquet fermé par une pince n’est pas une digue.' },
        { t: 'La digue de propreté', x: 'La laine se range lavée et sèche. C’est la trace de transpiration qui attire, plus que le tricot lui-même.' },
        { t: 'La digue du mouvement', x: 'Un tapis que l’on tourne, un manteau que l’on porte, une étagère que l’on vide : les larves préfèrent ce qui dort.' },
        { t: 'La digue des petits stocks', x: 'Acheter pour quelques semaines plutôt que pour la saison raccourcit le temps offert à un cycle.' },
        { t: 'La digue du regard', x: 'Une minute au plafond, une minute sous le tapis, au printemps et à l’automne. La montée se remarque au premier centimètre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à L’Île-Saint-Denis (93450) : quand la cote est dépassée',
      paras: [
        'Larves dans la boîte de lait en poudre, stock alimentaire menacé, tapis de valeur attaqué : ne laissez pas passer le week-end. L’**urgence** se traite chez nous tous les jours de l’année, sans majoration le soir.',
        'Au bout du fil, **07 68 07 72 19**, un **exterminateur** évalue la situation avec vous, indique le premier geste de confinement et vous communique le prix du traitement avant de prendre la route.',
      ],
    },
    mairieNote: 'La **mairie de L’Île-Saint-Denis** n’envoie pas de technicien pour des mites dans un domicile. Sollicitez votre **bailleur** ou votre **syndic** ; gardez le recours municipal pour un immeuble dégradé, un local abandonné ou un logement qui n’est plus habitable.',
  },
}

export default fiche
