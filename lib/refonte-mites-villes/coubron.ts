// Mites à Coubron (25/12/2026). Angle : la récolte mise de côté. Noix, haricots secs, graines, bouquets séchés, laines d’hiver : dans un village à verger et à vignes, ce que l’on engrange doit être contrôlé, enfermé et revu, faute de quoi les mites s’en chargent.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/coubron.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'
const GEO = geo('93015', 'Coubron')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un filet de noix au cellier, des haricots mis à sécher, un bouquet de lavande et d’épis, les couvertures repliées pour l’été : tout ce que l’on engrange peut nourrir des mites. À Coubron, village de jardins au creux d’un vallon, nous retrouvons la réserve gâtée, nous la retirons et nous traitons autour.',
  societe: {
    titre: 'Société de désinsectisation à Coubron (93470) : quand les mites trouvent vos réserves avant vous',
    paras: [
      'Engranger est un vieux réflexe. Coubron possède un **verger pédagogique**, quelques vignes replantées en 1997 au clos de Bréon et des exploitations agricoles, signale Wikipédia. Si votre jardin donne des noix, des légumes secs ou des fleurs à suspendre, vous connaissez la suite : on sèche, on range, on oublie un peu. Or une provision sèche et tranquille est très exactement ce que recherche la **mite alimentaire**.',
      'Les armoires suivent la même logique, avec un autre calendrier. On y met de côté les laines quand il fait beau, les duvets, les tapis d’hiver. La **mite des vêtements** y dépose ses œufs, et ses larves se nourrissent à l’abri du jour. Dans les deux cas, le dégât tient à un manque de contrôle entre le moment où l’on range et celui où l’on ressort. Notre **société de désinsectisation** intervient quand cet intervalle a été trop long.',
      'Avec **5 175 habitants** sur **4,17 km²**, Coubron est la commune la moins peuplée de Seine-Saint-Denis, et les deux tiers de ses logements sont des maisons. Nos techniciens **Certibiocide** la rejoignent depuis Saint-Maurice, semaine et week-end, au même tarif. Un bruissement sous les tuiles à la belle saison appelle un autre remède : voyez [nids de frelons à Coubron](/destruction-nid-frelon/coubron).',
    ],
  },
  chiffres: [
    { valeur: '5 175', texte: 'habitants à Coubron sur 4,17 km², soit 1 240 par km² : de l’espace autour des maisons, et de la place pour stocker.', source: GEO },
    { valeur: '66,4 %', texte: 'des logements coubronnais sont des maisons individuelles : cellier, abri ou grenier peuvent y garder la récolte et les mites avec.', source: wiki('Coubron', 'habitat et logement') },
    { valeur: '4 jours à −18 °C', texte: 'pour un petit sac de graines avant de le mettre en réserve : le séjour au congélateur conseillé par l’université du Kentucky.', source: UKY_612 },
    { valeur: '30 à 300 jours', texte: 'pour un cycle complet de la mite alimentaire : une noix rangée à l’automne peut libérer un papillon au printemps.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Coubron : du bourg à la lisière, où dorment les réserves ?',
    intro: 'Le bourg ancien et les résidences occupent à peine plus d’un tiers de la commune ; le reste est fait de bois, d’étangs et de prés. Selon le logement, la réserve se trouve dans un cellier, un garage, un placard ou une simple corbeille.',
    zones: [
      {
        nom: 'Le bourg et ses halles',
        texte: 'Des **halles** à charpente de bois marquent le centre du village. Les maisons anciennes des rues voisines peuvent avoir un cellier, un escalier de cave, un grenier. Ce sont de bons endroits pour des bocaux, de mauvais pour des sachets ouverts. Si vous y suspendez des **fleurs séchées** ou des épis, ajoutez-les à la liste des choses à contrôler : ces décorations comptent parmi les aliments de la mite de cuisine.',
        photo: photoVille('coubron', 'halles.jpg', 'Les halles de Coubron, leurs charpentes de bois apparentes, leurs toits de tuiles et leurs piliers sur socles de pierre', 'Les **halles de Coubron** : dans les maisons du bourg, un cellier rempli de sachets ouverts nourrit plus de mites que de convives.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_-_Coubron_(FR93)_-_2022-10-23_-_1.jpg'),
      },
      {
        nom: 'Les pavillons, de la rue du Pressoir au Vieux-Moulin',
        texte: 'Pressoir, moulin : les noms de lieux parlent encore de récoltes. Derrière les haies, un pavillon a parfois un abri où passent l’hiver les **graines de la mangeoire** et la nourriture du chien. Ouvert en octobre, le sac peut fournir des papillons jusqu’à l’été. Nous commençons par soulever son rabat, puis nous suivons le mur jusqu’à la porte de la cuisine.',
        photo: photoVille('coubron', 'rue-pressoir.jpg', 'Rue du Pressoir à Coubron, haie de thuyas taillée, portails blancs ajourés et pavillons à toits de tuiles', 'La **rue du Pressoir** et ses pavillons : dans l’abri du jardin, le sac de graines pour oiseaux est la première réserve à ouvrir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pressoir_-_Coubron_(FR93)_-_2022-10-23_-_1.jpg'),
      },
      {
        nom: 'La résidence des Hautes Bruyères',
        texte: 'Maisons et petits collectifs s’y côtoient, avec des balcons et des garages. Dans un logement plus compact, l’engrangement se fait en hauteur ou sous le lit : une valise de lainages, une housse de couette en plume, un panier de noix en haut du placard. L’inspection est rapide, à condition de sortir ces trois objets. Une **étagère de rangement** au-dessus d’un radiateur mérite un second regard, car les larves de lainages apprécient la chaleur.',
        photo: photoVille('coubron', 'hautes-bruyeres.jpg', 'Allée de la résidence des Hautes Bruyères à Coubron, barrière levante, maisons à toits d’ardoise et à toits plats avec balcons', 'La **résidence des Hautes Bruyères** : une valise de laines rangée au chaud peut occuper des mites pendant toute une saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Hautes_Bruy%C3%A8res_-_Coubron_(FR93)_-_2022-10-23_-_1.jpg'),
      },
      {
        nom: 'La résidence des Coquelicots',
        texte: 'De petits immeubles au milieu des pelouses : ici, la réserve se partage entre la cuisine et la cave. Le papillon alimentaire, lui, ne connaît pas les lots de copropriété. Si vous avez tout mis en bocaux et qu’il en vient toujours, demandez à votre étage si quelqu’un garde un gros sac de riz ou de farine. Traiter deux cuisines voisines dans la même période vaut mieux qu’en traiter une à deux reprises.',
        photo: photoVille('coubron', 'coquelicots.jpg', 'Petits immeubles de quatre étages de la résidence des Coquelicots à Coubron, pelouse arborée et parking fermé par une barrière', 'La **résidence des Coquelicots** : en immeuble, la réserve infestée est parfois celle d’à côté.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Coquelicots_-_Coubron_(FR93)_-_2022-10-23_-_1.jpg'),
      },
      {
        nom: 'La lisière, entre forêt de Bondy et bois de Bernouille',
        texte: 'Depuis l’orée, on voit le village serré au bas de son pré. Une maison de lisière peut accueillir un **nid d’oiseau** dans sa toiture. Quand les occupants sont partis, les plumes restent, et la mite des vêtements en vit. C’est la seule réserve que vous n’avez pas constituée vous-même. Nous la cherchons si des laines se trouent dans une pièce haute alors que l’armoire est bien tenue.',
        photo: photoVille('coubron', 'vue-village.jpg', 'Le village de Coubron vu depuis la lisière du bois, un grand pré en pente et des toits serrés entourés d’arbres', 'Le **village de Coubron** vu de la lisière : sous un toit proche du bois, un nid vide fait office de garde-manger pour les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Village_-_Coubron_(FR93)_-_2024-09-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites de Coubron : qui mange la récolte, qui mange la laine ?',
    intro: 'Deux voleuses, deux greniers. Avant de sacrifier vos noix ou vos couvertures, regardez laquelle vous rend visite.',
    items: [
      {
        nom: 'Celle des noix et des farines',
        texte: 'La **pyrale des fruits secs** porte bien son nom. Ailes au repos, elle montre un devant **gris perle** et un arrière **roux cuivré**. Elle s’intéresse aux noix, aux légumes secs, à la semoule, au cacao, aux graines. Une femelle y laisse jusqu’à **300 œufs**, éclos en deux semaines au plus. Un filet suspendu au cellier ne la retient pas : elle y entre comme chez elle.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : noix, haricots secs et graines font partie de son menu.' },
      },
      {
        nom: 'La même, au fond de la boîte à graines',
        texte: 'En reprenant vos graines ou vos lentilles, vous tombez sur un papillon sec. Ne secouez pas la boîte. Regardez s’il y a des **grains accrochés les uns aux autres**, une poussière fine, une chenille **blanchâtre ou rose pâle**. Une boîte dans cet état ne se trie pas à la main : elle se vide dans un sac noué. Les boîtes voisines, elles, s’ouvrent une à une.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale trouvée morte** dans une réserve : avant de resservir, contrôlez toute la rangée.' },
      },
      {
        nom: 'Celle des laines mises de côté',
        texte: 'Couleur de **blé mûr**, moins de **10 mm**, timide : la **mite des vêtements** ne tourne pas autour des lampes. Elle pond **40 à 50 œufs** sur une couverture, un gilet, un édredon. Ses larves, blanc crème, mettent d’un mois à deux ans pour grandir. Une laine que l’on replie en mai et que l’on déplie en novembre leur laisse tout le temps nécessaire.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée et discrète, elle profite des mois où la laine reste pliée.' },
      },
      {
        nom: 'La récolte perdue : fibres et grains sombres',
        texte: 'Au dépliage, une ligne de **trous** dans le pli, des **fourreaux de soie**, des points de la **couleur de la laine**. La pièce peut encore être soignée si l’étoffe tient. Vérifiez ce qui se trouvait au-dessus et au-dessous dans la pile. Si vous ramassez de petites **mues velues** sans soie, l’anthrène est passé par là, et la recherche se poursuit autrement.',
        photo: { ...PH_DEGATS, legende: 'Une **laine attaquée** pendant son rangement : toute la pile doit être dépliée, pas seulement cette pièce.' },
      },
    ],
  },
  local: {
    titre: 'Engrangé, oublié, mangé : comment une réserve coubronnaise se peuple de mites',
    paras: [
      'Tout se joue au moment de **rentrer** les choses. Une noix, une poignée de haricots ou un sachet acheté au marché peuvent déjà porter des œufs. À l’œil, rien. Placés dans un panier ouvert, ils contaminent leurs voisins. Placés dans un bocal fermé, ils ne gâtent que ce bocal. La différence entre une petite perte et une infestation tient dans ce geste, que l’on soit jardinier ou simple client.',
      'Vient ensuite la **période de garde**. Un cellier tempéré suffit à ralentir les choses, une cuisine chauffée les accélère : il faut environ **20 °C** pour que le papillon voie le jour. Une réserve montée du garage à la cuisine en janvier peut donc s’animer d’un coup. On croit à une invasion soudaine ; les larves pouvaient être là depuis l’automne.',
      'La laine connaît un sort voisin. Ce n’est pas la saison qui la met en danger, mais l’état dans lequel on la range. Une couverture utilisée garde des traces de **transpiration**, et c’est vers elles que vont les larves. Lavée, bien sèche, enfermée dans une housse étanche, la même couverture traverse l’été sans histoire. Il en va ainsi des chapeaux de feutre, des gants de cuir et des duvets.',
      'Reste la **surabondance**. Un village entouré de jardins incite peut-être à garder plus qu’on ne consomme. Si vous retrouvez des provisions dont vous ignorez l’âge, jetez-les sans regret : une réserve sans date est une réserve sans surveillance. Notre traitement tiendra d’autant mieux que ces fonds de placard auront disparu.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Coubron (93470) : trier, soigner, refermer',
    etapes: [
      { t: 'L’état de la réserve, en photos', x: 'Montrez-nous l’insecte, le bocal ou la couverture. Nous disons de quelle mite il s’agit et ce que coûtera l’intervention : **dès 120 € TTC** pour une pièce, sur devis pour une maison et ses annexes ([tarifs des mites](/tarifs/mites)).' },
      { t: 'Le tour des lieux de garde', x: 'Cuisine, cellier, garage, abri, armoires, grenier accessible : le technicien ouvre ce qui a été rangé et regarde depuis combien de temps. Il repère les larves, les cocons, les laines touchées.' },
      { t: 'Le nettoyage et le traitement', x: 'Le gâté s’en va dans un sac clos. Les rayons sont **aspirés** jusque dans leurs trous, puis passés à la **vapeur sèche**. Un **insecticide** peut être appliqué dans une fissure, hors de contact avec la nourriture, l’habillement et le couchage. Les laines fines sont dirigées vers le **froid**.' },
      { t: 'La remise en réserve', x: 'On ne rentre que du sain, dans des contenants étanches. Un **piège à phéromones** surveille les rayons. Vous conservez l’attestation, et la **garantie d’un an** court à partir de ce jour.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Coubron (93470) : cinq réserves types qui tournent mal',
    cas: [
      { t: 'Le filet de noix pendu au cellier', x: 'Imaginons des noix ramassées à l’automne, encore là au printemps. Des coques prises dans la soie, un voile entre deux fruits, des papillons au plafond. Le filet entier est condamné. Le cellier est aspiré, ses fentes reçoivent un traitement, et la prochaine cueillette ira dans une boîte à joint.' },
      { t: 'Les haricots de l’an passé', x: 'Situation type : un bocal ancien, au couvercle posé sans être vissé, voisine avec la récolte nouvelle. Les larves passent de l’un à l’autre. Les deux bocaux sont jetés, l’étagère est vidée, puis le traitement porte sur les taquets et l’angle du mur.' },
      { t: 'Le bouquet de la véranda', x: 'Fleurs séchées, épis et graines forment un joli bouquet et un repas complet. Quand des papillons volent dans une pièce sans nourriture, c’est lui que l’on soupçonne. Il est emballé sur place avant d’être sorti, pour ne pas semer de larves en chemin.' },
      { t: 'Les couvertures du chalet de jardin', x: 'Des plaids de laine passent la mauvaise saison dans un coffre extérieur. Au premier pique-nique, ils sont troués. Nous vérifions que rien n’a été rapporté dans la maison, nous limitons le traitement au coffre et conseillons un lavage avant tout nouveau rangement.' },
      { t: 'La malle de famille', x: 'Vêtements anciens, coiffes de feutre, étole de fourrure : une malle que l’on transmet mais que l’on n’ouvre pas. Dans ce cas d’école, nous examinons chaque pièce, séparons les saines des atteintes et indiquons celles qui valent un nettoyage spécialisé.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Coubron : le traitement, une affaire de propriétaire occupant, sauf exceptions',
    paras: [
      'D’après Wikipédia, **83 %** des ménages coubronnais possèdent leur logement. Pour eux, la question du payeur est vite réglée, et la décision aussi : pas d’accord à demander, pas de délai de réponse. Le bon calcul consiste à agir tant qu’une seule pièce est en cause.',
      'Pour un locataire, deux cas. Ses propres réserves sont infestées : l’intervention lui incombe en principe. Les insectes occupaient déjà les lieux à son arrivée : c’est au propriétaire de faire le nécessaire. La loi du 6 juillet 1989 (article 6) exclut qu’un logement soit loué avec des nuisibles ou des parasites, et service-public.fr range ce point parmi les conditions de décence.',
      'Dans les résidences, une cave collective ou une toiture relève du **syndic**. Le bailleur peut récupérer auprès du locataire le coût d’une désinsectisation des parties communes. Si la source se trouve dans un nid sous le toit, notre attestation le mentionne noir sur blanc. Le guide [qui paie quoi contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les situations.',
    ],
  },
  faq: [
    { q: 'Puis-je garder des noix du jardin sans attirer de mites ?', a: 'Oui, si elles sont enfermées. Un filet ou une cagette restent ouverts à la ponte. Une boîte étanche, vérifiée de temps à autre, protège les fruits et le reste du cellier. Au premier fil de soie, sortez la boîte entière.' },
    { q: 'Quel est le coût d’un traitement contre les mites à Coubron ?', a: 'Il part de **120 € TTC** pour une pièce, qu’il s’agisse d’un cellier, d’une cuisine ou d’une chambre. Une maison avec garage et abri donne lieu à un devis gratuit. Voyez [notre page tarifs](/tarifs/mites).' },
    { q: 'Mes haricots secs ont de petits trous ronds : est-ce une mite ?', a: 'La mite alimentaire laisse surtout de la **soie** et des amas de grains. Un trou net dans une légumineuse, sans fil autour, peut signaler un autre insecte des réserves. Une photo des grains et de la boîte nous permettra de vous répondre.' },
    { q: 'Où ranger les graines pour les oiseaux du jardin ?', a: 'Dans un bidon à couvercle ajusté, de préférence hors de la cuisine. Ces graines sont très appréciées de la mite alimentaire. Un petit sac neuf peut passer quatre jours au congélateur, à −18 °C, avant d’y être versé.' },
    { q: 'Un bouquet de lavande protège-t-il mes armoires ?', a: 'Nous ne vous le garantirons pas. L’université du Kentucky constate déjà que le cèdre est rarement efficace, et un parfum n’atteint pas des larves installées. Un lainage propre dans une housse fermée est une protection bien réelle.' },
    { q: 'Ma maison est en bordure de la forêt de Bondy : ai-je davantage de mites ?', a: 'La forêt n’en fournit pas en elle-même. Elle attire des oiseaux, et un nid vide dans la toiture peut nourrir les larves de la mite des vêtements. C’est ce point que nous contrôlons, surtout si les dégâts se situent à l’étage.' },
    { q: 'Venez-vous dans une petite commune comme Coubron ?', a: 'Oui, au même prix qu’ailleurs et sept jours sur sept. Aucune majoration n’est appliquée le soir ou le week-end. Indiquez-nous simplement les annexes à visiter pour que le technicien prévoie le temps nécessaire.' },
    { q: 'Mon cellier est frais : cela suffit-il contre les mites ?', a: 'La fraîcheur ralentit, elle n’élimine pas. Le papillon a besoin d’environ 20 °C pour apparaître, mais les larves peuvent attendre. Une réserve fraîche doit donc être fermée comme les autres, et regardée avant d’être montée en cuisine.' },
    { q: 'Comment préparer une couverture de laine pour l’été ?', a: 'Lavez-la à chaud ou confiez-la au nettoyage à sec, selon l’étiquette. Laissez-la sécher complètement. Pliez-la dans une housse étanche, sans autre produit. Une inspection à mi-saison vous évitera une mauvaise surprise en novembre.' },
    { q: 'Un duvet ou un édredon peut-il être attaqué ?', a: 'Oui, les plumes font partie du régime de ces larves. Cherchez une couture ouverte, des étuis de soie, des grains sombres. Un duvet atteint se met sous sac fermé en attendant un avis sur la manière de le soigner.' },
    { q: 'Que faire de la récolte voisine d’un bocal infesté ?', a: 'Ouvrez, regardez, triez. Un bocal vissé et net se garde. Un sachet plié, même propre en apparence, passe quatre jours à −18 °C s’il est petit, ou se jette s’il est volumineux et douteux. Nettoyez l’étagère avant de reposer quoi que ce soit.' },
    { q: 'Y a-t-il une saison des mites ?', a: 'Dans un logement chauffé, la mite alimentaire se reproduit tout l’hiver. Celle des vêtements suit son propre rythme, entre un mois et deux ans. Vous les remarquez plutôt quand vous rouvrez une réserve, ce qui donne l’illusion d’une saison.' },
    { q: 'Pourquoi des chenilles sortent-elles du placard ?', a: 'Elles ont terminé leur croissance et quittent la nourriture. Leur but est l’angle du plafond ou une fente, pour y filer un cocon. Celles que vous voyez ne mangent plus ; d’autres mangent encore, dans un contenant à découvrir.' },
    { q: 'Peut-on manger des noix prises dans un lot infesté ?', a: 'On ne connaît pas de maladie transmise par la mite alimentaire, mais un fruit souillé de soie et de déjections n’est pas consommable. Jetez les noix voilées de soie et leurs voisines immédiates. Pour une allergie ou un malaise, demandez un avis médical.' },
    { q: 'Est-ce que cela pique ?', a: 'Pas du tout. Ni la mite du cellier ni celle de la laine n’en est capable. Des réactions allergiques peuvent survenir avec la seconde. En présence de boutons, renseignez-vous sur les [punaises de lit à Coubron](/punaises-de-lit/coubron).' },
    { q: 'La vapeur abîme-t-elle des étagères de cellier ?', a: 'Un bois massif ou un métal la supporte bien. Un panneau gonflé, une colle ancienne ou un papier d’étagère, nettement moins : nous passons alors à l’aspiration et au dépôt d’insecticide dans les fentes, rayon vidé.' },
    { q: 'J’ai trouvé des boules antimites dans une malle : que valent-elles ?', a: 'Elles ne sauveront pas la laine. Si elles contiennent du paradichlorobenzène, sachez que ce biocide est interdit dans l’Union européenne depuis 2008. Aérez la malle dehors, ne les réutilisez pas et faites examiner les étoffes.' },
    { q: 'Un piège au cellier, est-ce utile ?', a: 'Pour surveiller, oui : il capture les mâles et montre si la réserve est active. Pour s’en débarrasser, non, puisque les femelles et les larves lui échappent. Nous en laissons un après le traitement et vous expliquons comment le lire.' },
    { q: 'Quelles villes voisines couvrez-vous pour les mites ?', a: 'Celles qui touchent Coubron : [Vaujours](/mites/vaujours), [Livry-Gargan](/mites/livry-gargan), [Clichy-sous-Bois](/mites/clichy-sous-bois), [Montfermeil](/mites/montfermeil) et [Chelles](/mites/chelles). Pour les autres, voyez la page [service mites](/services/mites).' },
    { q: 'Que vous dire au téléphone ?', a: 'Ce que vous aviez rangé, où, et depuis combien de temps. C’est la meilleure piste. Ajoutez une photo si vous passez par WhatsApp. Numéro direct : **07 68 07 72 19**, avec un devis gratuit à la clé.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Coubron', 'relief, forêt, verger et vignes, bourg, logement'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Coubron (93470) : l’almanach en 7 points',
      points: [
        '**À la cueillette** : trier, sécher, puis enfermer sous couvercle étanche.',
        '**Au rangement des laines** : laver d’abord, housse ensuite.',
        '**En cours de saison** : ouvrir une fois chaque réserve oubliée.',
        '**Au premier papillon** : photographier, isoler, chercher la source.',
        '**Si le foyer s’étend** : un traitement dès 120 € TTC, devis gratuit ([prix](/tarifs/mites)).',
        '**Pendant l’intervention** : aucun insecticide sur les provisions, les habits ou le lit.',
        '**Toute l’année** : réponse 7j/7 en cas d’urgence, garantie de douze mois.',
      ],
    },
    barometre: 'Les durées, températures et tailles proviennent des sources énumérées tout en bas. Deux lectures pour la veillée : [le dossier des réserves de cuisine](/blog/mites-alimentaires-cuisine) et [celui des lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Il existe d’autres amateurs de provisions que la mite. En cas de doute, passez par [l’identification en images](/identifier-nuisible) ou lisez [comment séparer les deux espèces de mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Du cellier à l’armoire : les moyens d’un traitement anti-mites adapté',
      intro: 'Un rayonnage de bois brut, une malle, une couverture : trois supports, trois façons de faire. Le technicien compose avec la liste suivante.',
      items: [
        { t: 'Le tri par contenant', x: 'On ne juge pas une étagère mais chaque boîte. Celles qui ferment sont essuyées et mises à part, les autres sont ouvertes, vérifiées ou éliminées.' },
        { t: 'L’aspiration des rayons', x: 'Bois fendu, trous de clous, angle du mur : l’embout long suit chaque ligne. On termine par le plafond du cellier, où les cocons se logent.' },
        { t: 'La vapeur sèche', x: 'Elle convient à une étagère massive, à un coffre, à un tapis robuste. Elle agit par la chaleur et ne laisse rien derrière elle, ni odeur ni produit.' },
        { t: 'Le froid', x: 'Il s’adresse à l’étole, au bonnet, au petit sac de graines. Pour les textiles, comptez deux semaines ou davantage entre −18 et −20 °C, sous emballage clos.' },
        { t: 'L’insecticide de fissure', x: 'Quand le bâti ancien offre des vides impossibles à aspirer, un technicien certifié y dépose une petite quantité de produit, rayon vide.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier les mites d’une maison coubronnaise',
      items: [
        { t: 'Nous visitons les annexes', x: 'Abri, garage, cellier, grenier : une maison de village ne se résume pas à sa cuisine.' },
        { t: 'Nous sauvons ce qui se sauve', x: 'Un bocal sain ou une laine solide ne finit pas à la poubelle par excès de zèle.' },
        { t: 'Nous disons le prix d’abord', x: 'Un chiffre avant la visite, et rien de plus un dimanche qu’un mardi.' },
        { t: 'Nous passons inaperçus', x: 'Dans un village, un véhicule sans marquage peut être appréciable. Il suffit de nous le demander.' },
        { t: 'Nous sommes certifiés', x: 'Chaque technicien est titulaire du Certibiocide et explique les produits qu’il emploie, s’il en emploie.' },
        { t: 'Nous restons joignables', x: 'Un an de garantie, un numéro unique, une attestation que vous pouvez produire à tout moment.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien : que faire de vos réserves à Coubron',
      faire: [
        'Mettre sous sac les **noix, graines et farines** en vrac.',
        'Décrocher le **bouquet sec** et l’emballer avant de le bouger.',
        'Laisser les **couvertures touchées** pliées, dans une housse close.',
        'Retrouver la **date** à laquelle chaque chose a été rangée.',
        'Dégager le bas des **étagères** du cellier.',
      ],
      eviter: [
        'Faire **sécher** une nouvelle récolte à côté de l’ancienne.',
        'Garder en cuisine des graines infestées destinées à la **mangeoire**.',
        'Descendre une laine trouée dans le **coffre du jardin**.',
        'Envelopper des provisions après un coup de **bombe insecticide**.',
        'Mélanger les **bocaux** contrôlés et ceux qui ne le sont pas.',
      ],
      note: 'Des plumes ou des laines rongées, mais aucune toile ? Faites le rapprochement avec [l’anthrène des maisons](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un traitement à Coubron tient compte des pièces à ouvrir et des annexes à visiter. Un cellier seul ne coûte pas ce que coûte une maison complète, et nous vous le disons à l’avance.',
    garantie: {
      titre: 'D’une saison à l’autre : la garantie d’un an sur les mites',
      paras: [
        'Douze mois couvrent un tour complet de réserves : les laines que l’on range, les fruits que l’on rentre, les graines que l’on rachète. C’est une bonne durée pour vérifier que l’élimination tient. Dans les premiers temps, un papillon retardataire peut encore quitter son cocon sans que cela remette le résultat en cause.',
        'Si des larves gagnent une nouvelle provision ou si une couverture propre se perce, prévenez-nous. Nous rouvrons le dossier, inspectons l’endroit et ajoutons un traitement si besoin. Vous gardez de votre côté deux engagements : des contenants bien fermés et des lainages lavés avant leur repos d’été.',
      ],
    },
    pros: {
      titre: 'Producteurs, commerces et associations de Coubron : protéger un stock sec',
      intro: 'Dans une petite commune, un stock est parfois modeste et entièrement concentré au même endroit. Une infestation y touche donc tout. Nous intervenons sur devis, avec un compte rendu.',
      items: [
        { t: 'Exploitations et vente directe', x: 'Graines, légumes secs, fruits à coque : séparation des lots par récolte, traitement des fentes du local vidé, pièges de contrôle.' },
        { t: 'Restaurants et cantines', x: 'La réserve sèche est vue sac par sac. Le règlement (CE) n° 852/2004 impose une hygiène maîtrisée, notre document en apporte un élément.' },
        { t: 'Associations et comités', x: 'Costumes, tentures, nappages de laine et reste de buvette dans le même local : deux risques, une seule visite.' },
        { t: 'Gîtes et locations', x: 'Plaids, tapis, édredons et placards d’appoint se vérifient au départ des voyageurs. Une pièce atteinte est isolée, et le traitement a lieu avant l’arrivée des suivants.' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes d’engrangement pour éloigner durablement les mites',
      items: [
        { t: 'Dater', x: 'Une étiquette avec le mois et l’année. Ce qui dépasse un an est utilisé ou jeté, pas repoussé au fond.' },
        { t: 'Fractionner', x: 'Quatre petits bocaux plutôt qu’un grand sac. Si l’un est touché, trois sont sauvés.' },
        { t: 'Espacer', x: 'La nourriture des animaux d’un côté, celle de la maison de l’autre, les laines ailleurs encore.' },
        { t: 'Laver avant de plier', x: 'La propreté d’une couverture compte davantage que l’endroit où on la range.' },
        { t: 'Visiter', x: 'À chaque changement de saison, un tour des réserves : cellier, abri, armoire, dessous de toit.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Coubron (93470) : la réserve grouille, que faire ?',
      paras: [
        'Un cellier couvert de toiles, des larves au-dessus de la table, une malle de famille en train de se perdre : ce sont de vraies **urgences**, et elles tombent rarement un mardi matin. Nous y répondons aussi le week-end et les jours fériés, sans facturer davantage.',
        'Téléphonez au **07 68 07 72 19** ou écrivez-nous sur WhatsApp. L’**exterminateur** qui vous répond indique les réserves à fermer tout de suite, annonce le prix et fixe avec vous le rendez-vous à Coubron.',
      ],
    },
    mairieNote: 'La **mairie** de Coubron n’organise pas de traitement dans les maisons. Comme la commune compte surtout des propriétaires occupants, la décision vous appartient. En résidence, le **syndic** se charge des parties communes ; un bâtiment insalubre, lui, se signale aux services municipaux.',
  },
}

export default fiche
