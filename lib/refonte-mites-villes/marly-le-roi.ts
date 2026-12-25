// Mites à Marly-le-Roi (25/12/2026). Angle : le fil. Des ateliers de filature s’installèrent un temps dans les communs du château ; chez les mites aussi tout tient à un fil : la soie que tisse la larve, la laine qu’elle mange. On tire dessus jusqu’à la bobine, c’est-à-dire le foyer.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/marly-le-roi.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78372', 'Marly-le-Roi')
const INSEE = { label: 'Insee, comparateur de territoires, Marly-le-Roi (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78372' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un fil blanc entre deux grains de riz, un autre qui pend au revers d’une veste : les larves de mites filent la soie, et c’est ce qui les perd. À Marly-le-Roi, où des ateliers de filature occupèrent autrefois les communs du château, nous attrapons ce fil, nous le remontons jusqu’à la bobine, et nous coupons au bon endroit.',
  societe: {
    titre: 'Société de désinsectisation à Marly-le-Roi (78160) : tirer le fil jusqu’à la bobine',
    paras: [
      'À la fin du XVIIIe siècle, le château abandonné vit s’installer une **filature** dans ses communs. L’affaire ne dura pas. Les fileuses dont nous parlons ici, elles, travaillent encore : ce sont les larves. Celle de la **mite alimentaire** relie les grains d’une toile légère. Celle de la **mite des vêtements** se couvre d’un tube ou d’une plaque de soie. Notre **société de désinsectisation** se fie davantage à ces fils qu’au papillon, qui vole où il veut.',
      'Un fil a deux bouts. L’un se voit : une chenille au plafond, un accroc dans un châle. L’autre se cache dans un sac de noix, sous un tapis, au fond d’une housse. Parmi les **8 338 logements** de Marly-le-Roi, près de **quatre sur cinq** sont des appartements (Insee, 2023) : la pelote peut s’y nicher dans un placard d’entrée comme dans une cave partagée.',
      'L’équipe **Certibiocide** se déplace depuis Saint-Maurice, y compris le soir et en fin de semaine. Deux autres fils sont possibles, avec leur propre page : des fibres rongées et des crottes allongées mènent à la [dératisation à Marly-le-Roi](/deratisation/marly-le-roi), des taches sombres sur un drap aux [punaises de lit à Marly-le-Roi](/punaises-de-lit/marly-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '79,5 %', texte: 'des logements de Marly-le-Roi sont des appartements : penderie, cuisine et cave tiennent dans un périmètre court, facile à suivre de bout en bout.', source: INSEE },
    { valeur: '16 756', texte: 'habitants sur 6,68 km², dont la moitié sud est surtout couverte par la forêt : les quartiers se regroupent au nord.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'pour une larve de mite alimentaire à maturité, blanc sale ou rosée : c’est elle qui tend les fils dans vos paquets.', source: WIKI_PLODIA },
    { valeur: '14 jours', texte: 'au minimum de congélation entre −18 et −20 °C pour un textile infesté : la laine en sort intacte, pas la larve.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Marly-le-Roi : le fil passe par cinq quartiers',
    intro: 'La commune se divise en cinq quartiers, du bourg ancien aux coteaux. Nous n’y cherchons pas les mêmes bobines, et nous n’y trouvons pas les mêmes tissus.',
    zones: [
      {
        nom: 'Le Vieux Marly et le bas du parc',
        texte: 'Hôtels particuliers, maisons serrées, rue en pente : le bourg descend vers l’**abreuvoir** où entraient les chevaux. Dans un intérieur ancien, les textiles d’ameublement comptent autant que les habits : tenture, fauteuil garni, tapis sous une commode. Nous vérifions le revers plutôt que l’endroit, car la larve file du côté du mur. Le **traitement** porte ensuite sur les fentes du parquet et de la plinthe, l’étoffe étant soignée à part.',
        photo: photoVille('marly-le-roi', 'abreuvoir.jpg', 'Le grand bassin de l’abreuvoir de Marly-le-Roi', 'L’**abreuvoir de Marly** : dans les maisons du vieux bourg, le revers d’une tenture en dit plus que l’endroit.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Abreuvoir_de_Marly_001.JPG'),
      },
      {
        nom: 'Les Grandes Terres',
        texte: 'Construit à la fin des années 1950, ce domaine **piétonnier et privé** aligne ses immeubles autour d’un parc. Les appartements s’y superposent, les réserves aussi. Un papillon de cuisine peut changer d’étage par une gaine ou une fenêtre ouverte, mais les toiles restent chez celui qui nourrit les larves. Avant de demander un traitement collectif, comparons les placards : un seul fil suffit pour savoir par quel logement commencer.',
        photo: photoVille('marly-le-roi', 'grandes-terres.jpg', 'Le parc et les immeubles du domaine des Grandes Terres à Marly-le-Roi', 'Les **Grandes Terres** : dans un immeuble, la toile de soie désigne le placard d’où partent les papillons.', 'Sn-wp78', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_des_Grandes_Terres.jpg'),
      },
      {
        nom: 'Le Plateau, les Vergers, les Vauillons et le Bois Martin',
        texte: 'Ici dominent les **maisons individuelles**. Le fil y est plus long : il court de la cuisine au cellier, du cellier au garage, parfois jusqu’à l’abri où attendent noix et graines. Pour les lainages, il monte de la chambre au grenier. Nous déroulons ce trajet avec vous, porte après porte, et nous nous arrêtons là où la soie s’épaissit. C’est là que commence le traitement.',
      },
      {
        nom: 'Montval et les Coteaux',
        texte: 'Le **viaduc** porte la ligne L au-dessus des pentes. Dans les logements de Montval et des Coteaux, si une cave s’enfonce dans le terrain ou si un local semi-enterré sert de lingerie, la mite des vêtements y trouve ses deux conditions : la nuit et le calme. Un sac de vêtements « à donner » qui attend depuis deux hivers constitue une bobine de choix. Videz-le, triez-le, et ne le confiez à personne avant contrôle.',
        photo: photoVille('marly-le-roi', 'viaduc.jpg', 'Les arches du viaduc ferroviaire de Marly-le-Roi dans la verdure', 'Le **viaduc de Marly** : sur les pentes, un sac de lainages oublié en sous-sol peut entretenir des mites pendant des saisons.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Viaduc_ferroviaire_de_Marly-le-Roi_01.jpg'),
      },
      {
        nom: 'Les abords du parc royal et de la forêt',
        texte: 'Les ifs taillés du **parc**, puis la forêt domaniale : les habitations les plus proches ont des toits que les oiseaux connaissent. Un **nid délaissé** mêle plumes, poils et brins ; une larve de mite des vêtements s’en contente fort bien avant d’envoyer ses adultes vers votre étage. Si vous entendiez piailler au printemps et si vos pulls s’abîment en automne, dites-le-nous, le lien se vérifie sous la toiture.',
        photo: photoVille('marly-le-roi', 'parc-royal.jpg', 'Les pelouses et les ifs taillés du parc royal de Marly', 'Le **parc royal** : près des arbres, un nid vide sous les tuiles peut relier vos combles à votre penderie.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Domaine_national_de_Marly_001.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Marly-le-Roi : deux fileuses, quatre images',
    intro: 'Deux insectes, deux manières de filer. L’une emmêle la nourriture, l’autre s’habille de ce qu’elle mange. Comparez avec ce que vous avez sous les yeux.',
    items: [
      {
        nom: 'La fileuse des placards, à l’âge adulte',
        texte: 'La **pyrale des fruits secs** ne file plus une fois papillon. Reconnaissez-la au repos : manteau **cuivré** en bas, étole **gris clair** en haut. Les œufs, de **cent à trois cents** par femelle, sont déposés près d’une denrée sèche. Les petites chenilles qui en sortent filent dans ce qu’elles mangent.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** adulte : elle ne tisse pas, mais sa descendance emmêle farine et céréales.' },
      },
      {
        nom: 'La même, au fond d’un sachet',
        texte: 'Près de ce corps desséché, cherchez un indice plus sûr. Inclinez le sachet : si les grains descendent **en grappe** au lieu de couler, la soie les retient. Suivez-la du regard vers le pli du haut, c’est par là que la larve, **claire ou rosée**, est sortie pour monter vers le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** dans une réserve : vérifiez si les grains voisins tiennent ensemble.' },
      },
      {
        nom: 'La fileuse des lainages, à l’âge adulte',
        texte: 'Une minuscule tache **dorée**, qui trottine dans les plis et déteste la clarté. La femelle laisse **quarante à cinquante œufs** sur une fibre animale. À partir de là, tout se joue sous la soie : la larve blanc crème y reste **d’un mois à deux ans**, à l’abri de votre regard.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : l’adulte ne mange pas, sa larve file un étui et ronge la laine.' },
      },
      {
        nom: 'L’ouvrage défait',
        texte: 'Sur un châle, le dégât ressemble à une maille lâchée, sauf que rien ne s’effiloche proprement. Le bord est irrégulier, un **étui de soie** y reste pris, des **granules** de même teinte tombent quand on tapote. S’il n’y a pas de fil du tout, mais des enveloppes velues, cherchez l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : contrairement à une maille filée, le trou garde de la soie et des crottes.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un fil de mite se rompt, puis repart, dans un logement marlychois',
    paras: [
      'On coupe trop tôt. Un paquet jeté, une étagère essuyée, et le sujet semble clos. Mais la larve repue avait déjà pris le large pour tisser son **cocon** dans une rainure ou un angle du plafond. Le papillon qui en sort trouve la boîte de thé ou les lentilles restées à côté, et une nouvelle trame commence. Le tri est nécessaire, il ne remplace pas un traitement des recoins.',
      'On regarde le mauvais côté. Un tapis se juge d’en haut, un pull de face, un fauteuil par l’assise. Les larves occupent l’inverse : le **dessous**, la couture intérieure, la sangle. L’université du Kentucky signale aussi les cols et les revers, là où la sueur a imprégné la fibre. Dans un logement chauffé, il suffit de laisser un lainage immobile pour offrir du temps à l’insecte.',
      'On ignore ce qui a été légué. **Un ménage marlychois sur deux** a emménagé depuis au moins dix ans (Insee, 2023), et une vie au même endroit remplit les armoires : manteau d’un parent, couverture brodée, coupon de tissu jamais cousu. On n’ose ni s’en servir, ni s’en séparer. Ce sont ces pièces, et non celles du quotidien, qui font d’excellentes bobines.',
      'On accuse la saison. La **mite alimentaire** ne se règle pas sur le calendrier : autour de **20 °C**, elle donne des papillons à Noël comme à Pâques. Quant aux trous découverts à l’automne, ils datent du moment où le vêtement dormait. Le bon jour pour agir est donc celui où vous voyez le premier fil, pas celui des soldes d’hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Marly-le-Roi (78160) : saisir, dérouler, couper, nouer',
    etapes: [
      { t: 'Saisir le bout du fil', x: 'Une image, une phrase, un lieu : à partir de cela, nous nommons l’espèce et nous fixons le prix. Une penderie ou une cuisine commence à **120 € TTC** ; au-delà, vous recevez un devis sans engagement ([combien coûte un traitement](/tarifs/mites)).' },
      { t: 'Dérouler sans casser', x: 'Le technicien examine d’abord, nettoie ensuite. Toiles, fourreaux, cocons et crottes sont suivis dans l’ordre, du plus récent au plus dense. Les étoffes sont sorties une à une, les paquets inclinés à la lumière. Rien n’est pulvérisé à cette étape.' },
      { t: 'Couper au ras de la bobine', x: 'Une fois le foyer isolé, l’**aspirateur** enlève soie et larves, la **vapeur sèche** nettoie sommiers, étagères, tapis résistants. Les pièces délicates partent au froid ou au nettoyage. Un **insecticide** peut compléter dans une fissure. Il n’est jamais appliqué sur l’étoffe, le couchage ou les vivres.' },
      { t: 'Nouer pour que rien ne file', x: 'Bocaux fermés, housses closes, **pièges de surveillance** en place : nous vous montrons quoi regarder et quand. L’attestation est établie à votre demande. La **garantie court sur un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Marly-le-Roi (78160) : cinq pelotes à démêler, à titre d’exemples',
    cas: [
      { t: 'Le châle de famille', x: 'Supposons un cachemire transmis, percé en trois points le long d’un pli. Le pli indique qu’il n’a pas bougé. Nous l’emballons pour le froid, puis nous inspectons le tiroir et ce qu’il contenait encore. Le meuble est aspiré, ses rainures sont traitées, et le châle revient propre dans une housse.' },
      { t: 'Le sac à ouvrage de la tricoteuse', x: 'Des pelotes de laine, des échantillons, un gilet inachevé : pour une larve, c’est un buffet. Dans cette situation type, nous séparons la laine des fibres végétales, qui ne l’intéressent pas, et nous isolons les pelotes atteintes. Celles qui restent sont mises au froid par précaution, puis rangées en boîte.' },
      { t: 'La toile dans la semoule', x: 'Un seul paquet collé, mais des papillons depuis un mois. Imaginons que le filage mène à la boîte voisine de fruits secs, plus ancienne. Les deux partent, les trous des taquets sont aspirés, l’angle du plafond aussi, et une plaquette contrôle la suite.' },
      { t: 'Le fauteuil garni du salon', x: 'L’assise est impeccable, le dessous laisse tomber une poussière claire. Si la garniture contient de la laine ou de la plume, le technicien ouvre la toile de fond pour voir. Vapeur, froid ou avis d’un tapissier : la valeur du siège oriente la décision, qui vous revient.' },
      { t: 'La maison d’hôtes', x: 'Imaginons quelques chambres louées au week-end et des trous dans une couverture de laine. Dans un tel cas, on contrôle la pile entière en lingerie avant les chambres. Les textiles sains sont séparés, le placard est traité vide, puis chaque chambre est vérifiée entre deux départs.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Marly-le-Roi : à qui appartient le fil, à qui revient la dépense ?',
    paras: [
      'Suivez-le, il vous donne la réponse. S’il part de vos provisions ou de votre garde-robe, vous réglez le traitement, que vous soyez propriétaire, comme **67,2 %** des ménages de la ville (Insee, 2023), ou locataire.',
      'S’il part d’une moquette posée avant vous, d’un placard fourni avec le logement ou de cocons découverts le jour de l’entrée, le bailleur est concerné. L’article 6 de la loi du 6 juillet 1989 l’oblige à louer un bien exempt de toute infestation, condition que l’on retrouve parmi les critères du logement décent. Un état des lieux annoté et quelques clichés font foi mieux qu’un souvenir.',
      'S’il traverse les murs, vers des combles communs ou une cave collective, prévenez le **syndic** : c’est à lui de commander l’intervention sur ces espaces, dont le coût peut entrer dans les charges récupérables. Notre attestation décrit le point de départ constaté. Voir aussi [la répartition des frais entre bailleur, locataire et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment distinguer la soie d’une mite d’une toile d’araignée ?', a: 'Par le lieu. Une araignée tend sa toile entre deux surfaces, à l’air libre. Une larve de mite file **dans la matière** : au milieu de la farine, au ras d’une laine, sous un tapis. Si le fil retient des grains ou des crottes, vous avez affaire à une larve.' },
    { q: 'Je tricote : ma réserve de laine est-elle en danger à Marly-le-Roi ?', a: 'Oui, si elle reste exposée. La laine, comme toute fibre animale, nourrit les larves de la mite des vêtements. Rangez vos pelotes par petits lots dans des boîtes à joint, et contrôlez les plus anciennes. Un lot douteux passe au moins **deux semaines** au congélateur, dans un sac étanche.' },
    { q: 'Combien coûte un traitement des mites à Marly-le-Roi ?', a: 'Le prix de départ est de **120 € TTC**, pour la pièce infestée. Un pavillon du Plateau, plusieurs chambres ou un local professionnel se chiffrent sur devis, sans frais. Vous trouverez le détail sur la page [prix contre les mites](/tarifs/mites).' },
    { q: 'Mon appartement des Grandes Terres a des papillons : le domaine doit-il tout traiter ?', a: 'Pas forcément. On commence par vérifier quels logements ont des **toiles**, et non quels logements voient des papillons. Si une seule cuisine est en cause, elle seule est traitée. Le syndic intervient lorsque la source se situe dans une cave, un local ou des combles communs.' },
    { q: 'J’ai hérité d’un manteau de laine : que faire avant de le ranger ?', a: 'Examinez col, poches et doublure près d’une fenêtre. Même sans trou visible, faites-le nettoyer, puis enfermez-le dans une housse intacte. S’il porte des fils ou des granules, gardez-le à l’écart des autres habits et envoyez-nous une photo.' },
    { q: 'Les tentures et rideaux de ma maison ancienne peuvent-ils être mangés ?', a: 'S’ils sont en **laine** ou en **soie**, oui. Les larves apprécient les ourlets lourds et le côté du mur. Le coton et le lin purs ne les nourrissent pas. Passez l’aspirateur le long des plis, décrochez une fois l’an, et regardez la tringle autant que le tissu.' },
    { q: 'Y a-t-il plus de mites près de la forêt de Marly ?', a: 'Rien ne permet de l’affirmer. Les mites de maison vivent des réserves humaines et de fibres animales. La proximité des arbres joue seulement si des oiseaux ont niché contre votre toit et laissé un nid garni de plumes. Dans ce cas, on inspecte les combles.' },
    { q: 'Peut-on recoudre un vêtement troué par les mites tout de suite ?', a: 'Attendez la fin du traitement. Sinon, l’aiguille passera dans une étoffe encore habitée et un autre trou pourra s’ouvrir à côté. Lavage à chaud, nettoyage à sec, sèche-linge ou froid selon l’étiquette, puis reprise. Un simple brossage ne retire pas tous les œufs.' },
    { q: 'La mite alimentaire tisse-t-elle aussi dans le chocolat ?', a: 'Oui, le chocolat et le cacao figurent dans son régime, comme les noix, les fruits secs, la farine, le lait en poudre, le thé ou les épices. Ouvrez les boîtes de fêtes oubliées et les sachets de décoration. Une surface poudreuse avec des fils se jette.' },
    { q: 'Un papillon est sorti de mon placard vide : comment est-ce possible ?', a: 'Un cocon attendait dans un trou de taquet, une charnière ou une fente. La larve s’y était installée **avant** que vous vidiez le meuble. C’est pourquoi nous traitons la structure du placard et pas seulement son contenu. L’éponge humide n’atteint pas ces logements.' },
    { q: 'Faut-il jeter un tapis de laine infesté ?', a: 'Rarement d’emblée. Un traitement par aspiration des deux faces, puis par la vapeur ou le froid, convient quand la structure est saine. Un tapis dont le nœud ou la trame cède sur une grande longueur ne retrouvera pas sa solidité. Nous vous donnons un avis avant toute dépense.' },
    { q: 'Que valent les plaquettes collantes pour mettre fin à une infestation ?', a: 'Elles comptent, elles n’arrêtent pas. Leur **phéromone** attire des mâles d’une espèce précise, laissant les femelles pondre et les larves filer. Placée après notre passage, une plaquette devient utile : elle dit si la population s’éteint.' },
    { q: 'La vapeur risque-t-elle de feutrer ma laine ?', a: 'Sur une laine fine, le risque existe, et nous préférons alors le **froid**. La vapeur sèche convient aux tapis solides, aux sièges et aux supports durs, après un essai discret. Le technicien choisit pièce par pièce, en tenant compte de l’étiquette quand elle est lisible.' },
    { q: 'Les mites attaquent-elles les vêtements synthétiques ?', a: 'Une fibre synthétique pure ne les nourrit pas. Un mélange contenant de la laine peut être entamé, surtout s’il garde des traces de transpiration. Un trou dans un maillot de sport vient en général d’un accroc ou d’une fermeture éclair.' },
    { q: 'Comment se débarrasser des mites sans produit chimique ?', a: 'Un traitement sans insecticide est possible lorsque le foyer est limité et accessible : retrait de la source, aspiration méthodique, vapeur sèche, froid pour les textiles. Si des larves se sont dispersées dans les plinthes, un insecticide ciblé peut devenir nécessaire. Nous en discutons avant de sortir le matériel.' },
    { q: 'Je pars plusieurs mois : comment laisser mon logement marlychois ?', a: 'Videz les denrées entamées, enfermez le reste dans du verre, retournez les tapis, lavez puis emballez les lainages. Une absence offre du calme, et le calme arrange les larves. Au retour, ouvrez d’abord placards et penderies, avant même de défaire les valises.' },
    { q: 'Les anciennes boules blanches sont-elles encore autorisées ?', a: 'Celles à base de **paradichlorobenzène** ne le sont plus comme biocide dans l’Union européenne, depuis 2008. Si vous en découvrez dans une malle, ne les remettez pas en service. Leur odeur n’a jamais remplacé la recherche du foyer.' },
    { q: 'Mon problème est-il une urgence ?', a: 'Une pièce de grande valeur en cours de destruction, une réserve alimentaire professionnelle, des larves en nombre dans une cuisine : oui, et nous venons aussi le week-end. Un trou ancien, sans larve ni papillon, laisse le temps de nous envoyer des photos et de choisir une date.' },
    { q: 'Intervenez-vous autour de Marly-le-Roi pour des mites ?', a: 'Oui, dans les Yvelines et dans toute l’Île-de-France, avec la même méthode et le même prix de départ. La page [service mites](/services/mites) explique notre façon de procéder et liste les villes déjà présentées.' },
    { q: 'Quelle est la meilleure façon de vous montrer un fil presque invisible ?', a: 'Placez un papier sombre derrière, éclairez de côté, approchez le téléphone. Envoyez l’image au **07 68 07 72 19** par WhatsApp ou décrivez-la de vive voix. L’**exterminateur** vous dira s’il s’agit de soie de mite et préparera un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Marly-le-Roi', 'cinq quartiers, filature dans les communs du château, Grandes Terres, abreuvoir, viaduc, forêt'),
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
      titre: 'Se débarrasser des mites à Marly-le-Roi (78160) : sept nœuds à retenir',
      points: [
        '**De la soie dans un aliment** : mite alimentaire, la source est à portée de main.',
        '**De la soie sur une laine** : mite des vêtements, regardez le revers et les coutures.',
        '**De la mue poilue sans soie** : anthrène, autre insecte, autre recherche.',
        '**Dès 120 € TTC** pour une pièce, devis offert pour un ensemble ([tarif détaillé](/tarifs/mites)).',
        '**Étoffes, couchages et vivres** ne sont jamais pulvérisés.',
        '**Le froid** soigne la laine fine, la vapeur nettoie les supports, l’aspirateur ouvre la marche.',
        '**Urgence** : samedi, dimanche et soirées au tarif habituel, garantie d’un an.',
      ],
    },
    barometre: 'Tailles, durées et températures sont reprises d’universités, de l’organisme English Heritage ou d’encyclopédies : la liste ferme la page. Pour suivre un seul fil à la fois, lisez [nos conseils sur les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) ou [ceux sur les mites de cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Pas de fil, pas de papillon, juste un doute ? L’outil [identifier un nuisible](/identifier-nuisible) vous aide à éliminer les fausses pistes, et l’article [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) présente l’autre mangeur de laine.',
    methodes: {
      titre: 'Élimination des mites : quel traitement pour quelle matière ?',
      intro: 'La laine, le bois, la farine et le velours ne réagissent pas de la même manière. Nous partons donc de la matière, puis nous choisissons l’outil.',
      items: [
        { t: 'Bois et mélaminé : aspiration, puis vapeur', x: 'Taquets, chants, charnières : l’embout fin décolle les cocons, la vapeur passe derrière lui. Après ce traitement, le placard peut resservir dès qu’il est sec.' },
        { t: 'Laine épaisse et tapis : les deux faces', x: 'Aspirer l’endroit rassure, aspirer l’envers soigne. La vapeur sèche complète si la teinture résiste au test. La zone cachée sous le meuble compte double.' },
        { t: 'Soie, cachemire, plume : le froid', x: 'Au moins deux semaines entre −18 et −20 °C, dans un emballage sans fuite. La fibre ne subit ni frottement ni produit.' },
        { t: 'Interstices : une dose, un point', x: 'Quand la soie s’enfonce dans une plinthe, le technicien Certibiocide y dépose un insecticide professionnel. La pièce est rendue après le délai annoncé.' },
        { t: 'Air de la pièce : la surveillance', x: 'Une phéromone accrochée au bon endroit capte les mâles survivants. On la lit comme une jauge, sans lui demander davantage.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses mites à une société de désinsectisation à Marly-le-Roi : six bonnes raisons',
      items: [
        { t: 'L’œil du détail', x: 'Un étui de soie mesure peu de chose. Savoir où le chercher évite de vider trois armoires.' },
        { t: 'Le respect des étoffes', x: 'Aucun produit sur un textile, un test avant toute vapeur, et votre accord avant d’écarter une pièce.' },
        { t: 'Un tarif sans surprise', x: 'Le prix vous est donné sur photos, à partir de 120 € TTC, puis confirmé avant la visite. Il reste le même en soirée.' },
        { t: 'Des combles à la cave', x: 'Nous suivons la piste jusque dans les annexes. Une source laissée derrière rend le reste inutile.' },
        { t: 'Un voisinage préservé', x: 'Dans un domaine résidentiel, la discrétion compte : la voiture peut être banalisée si vous le souhaitez.' },
        { t: 'Un suivi noir sur blanc', x: 'Garantie annuelle, conseils de rangement écrits, attestation destinée au bailleur ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Marly-le-Roi : garder le fil, ne pas l’emmêler',
      faire: [
        'Laisser **une toile en place** dans son paquet, sous sac fermé, pour nous la montrer.',
        'Étaler le lainage sur un **drap clair** : larves et crottes y ressortent.',
        'Dresser la liste des **pièces de valeur** à sauver en priorité.',
        'Dégager le **pourtour des tapis** pour l’inspection.',
        'Signaler un **ancien nid** ou un bruit d’oiseau sous le toit.',
      ],
      eviter: [
        'Tirer sur la soie et **froisser l’étoffe** pour nettoyer plus vite.',
        'Mélanger les pelotes **saines** avec celles qui portent des fils.',
        'Asperger une **malle ancienne** d’insecticide ménager.',
        'Remettre au placard un vêtement **simplement aéré**.',
        'Vider l’aspirateur dans la **corbeille de la cuisine**.',
      ],
      note: 'Entre les deux espèces, vous balancez encore ? Notre comparatif [mites alimentaires et mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aligne leurs différences point par point.',
    },
    tarifsIntro: 'Un tiroir, une chambre, un pavillon : la longueur du fil détermine le coût du traitement à Marly-le-Roi. Montrez-nous ce que vous voyez, nous vous disons ce que cela représente avant de nous déplacer.',
    garantie: {
      titre: 'Un nouveau fil après le traitement à Marly-le-Roi ? La garantie prend le relais',
      paras: [
        'La lenteur de la mite des vêtements justifie que l’on regarde loin. Une larve enfouie dans une couture peut mettre des mois à se montrer. Voilà pourquoi notre engagement porte sur **un an** et non sur quelques semaines : un vêtement ressorti la saison suivante reste dans la période couverte.',
        'Si une toile neuve se forme dans un paquet, si un lainage contrôlé présente un trou frais, écrivez-nous. Le technicien repart du dernier point connu, vérifie les pièces voisines et traite de nouveau si besoin. Un ou deux papillons tardifs, sans soie récente, se surveillent simplement.',
      ],
    },
    pros: {
      titre: 'Professionnels de Marly-le-Roi : quand la mite touche une étoffe ou une denrée de travail',
      intro: 'La ville réunit un marché couvert, des lieux de spectacle, un musée et des bureaux. Chaque métier a sa matière fragile, chaque intervention son devis ([contact professionnel](/professionnels)).',
      items: [
        { t: 'Commerçants du marché et de l’alimentation', x: 'Un lot de fruits secs infesté peut gagner l’étal voisin. Nous contrôlons caisses et réserve, dans l’esprit du règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Costumes, décors et associations', x: 'Feutre, plume, velours de laine : un vestiaire de scène mérite un examen avant chaque longue fermeture. Traitement de la pièce, froid pour les pièces délicates.' },
        { t: 'Hôtels et chambres meublées', x: 'Couvertures, tapis de couloir, fauteuils : nous vérifions la lingerie, puis les chambres libres, avec un compte rendu par étage.' },
        { t: 'Tapissiers, brocanteurs, retoucheurs', x: 'Les objets arrivent avec leur passé. Un espace d’attente et un contrôle à l’entrée protègent l’atelier ; nous traitons les locaux à vos heures creuses.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites à Marly-le-Roi : cinq gestes pour ne plus leur laisser de fil',
      items: [
        { t: 'Regarder l’envers à chaque saison', x: 'Tapis, coussins, doublures : retournez, éclairez, aspirez. L’opération prend peu de temps quand elle est régulière.' },
        { t: 'Mettre la laine en boîte, propre', x: 'Un nettoyage, un séchage complet, un contenant étanche. Dans cet ordre, sinon l’on enferme les œufs avec le pull.' },
        { t: 'Secouer les bocaux', x: 'Un grain qui coule rassure, un grain qui s’agglutine se contrôle. Ce test se fait en cuisinant.' },
        { t: 'Utiliser ou transmettre', x: 'Ce qui n’a pas servi depuis des années peut faire un heureux, après contrôle et lavage. Un placard moins plein se surveille mieux.' },
        { t: 'Écarter les bouquets fatigués', x: 'Épis et fleurs séchées peuvent nourrir la mite alimentaire. Remplacez-les, ou gardez-les sous cloche.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Marly-le-Roi (78160) : ne laissez pas l’ouvrage se défaire',
      paras: [
        'Un tapis de collection grignoté, un vestiaire de spectacle à ouvrir demain, une réserve de restaurant couverte de toiles : pour ces **urgences**, la ligne reste ouverte toute la semaine, sans supplément de week-end.',
        'Appelez le **07 68 07 72 19** ou adressez une photo par WhatsApp. Vous saurez quoi isoler et quoi laisser tel quel, puis nous conviendrons d’un passage à Marly-le-Roi avec le matériel adapté à vos étoffes ou à vos placards.',
      ],
    },
    mairieNote: 'À Marly-le-Roi, la **mairie** n’a pas à connaître d’une penderie ou d’une cuisine infestée. Le **bailleur** répond d’un logement livré avec des mites, le **syndic** d’une cave ou d’un grenier commun ; le service d’hygiène s’occupe des situations d’insalubrité.',
  },
}

export default fiche
