// Mites au Chesnay-Rocquencourt (25/12/2026). Angle : le foyer d’une ou deux personnes. 43,6 % des ménages comptent une seule personne : des paquets pensés pour quatre, un dressing qui s’étire sur des décennies, un logement parfois fermé, et la plus grande copropriété de France tout autour.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-chesnay-rocquencourt.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78158', 'Le Chesnay-Rocquencourt')
const INSEE = { label: 'Insee, comparateur de territoires, Le Chesnay-Rocquencourt (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78158' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un kilo de farine pour une personne qui fait un gâteau par trimestre, une penderie remplie en trente ans et portée à moitié : au Chesnay-Rocquencourt, plus de quatre ménages sur dix comptent une seule personne. Les mites profitent de ce qui dure trop longtemps. Nous trouvons le paquet ou le lainage qui les nourrit, nous traitons, et nous vous aidons à garder un logement à votre mesure.',
  societe: {
    titre: 'Société de désinsectisation au Chesnay-Rocquencourt (78150) : les mites aiment les réserves trop grandes pour nous',
    paras: [
      'Les emballages sont calculés pour une famille. Quand on vit seul ou à deux, le même paquet de semoule reste ouvert bien plus longtemps, et le même manteau attend son tour derrière dix autres. Rien à voir avec la propreté. Notre **société de désinsectisation** commence donc par une question simple : dans cette cuisine et dans cette penderie, qu’est-ce qui n’a pas servi depuis des mois ?',
      'La réponse conduit à l’un ou à l’autre insecte. La **mite alimentaire** s’installe dans les denrées sèches, farine, noix, thé, chocolat, croquettes. La **mite des vêtements** choisit les fibres animales et le cuir, et ses larves n’apprécient rien davantage qu’un pull rangé après avoir été porté. La commune réunit **30 689 habitants** (Insee) et **85,3 %** d’appartements : la source se trouve en général à quelques pas de votre fauteuil.',
      'Nos techniciens, titulaires du **Certibiocide**, viennent de Saint-Maurice, en semaine comme le dimanche. Ils prennent le temps d’expliquer, à une personne seule comme à un conseil syndical. Pour un autre souci dans la même résidence, consultez [punaises de lit au Chesnay-Rocquencourt](/punaises-de-lit/le-chesnay-rocquencourt) ou [dératisation au Chesnay-Rocquencourt](/deratisation/le-chesnay-rocquencourt).',
    ],
  },
  chiffres: [
    { valeur: '43,6 %', texte: 'des ménages de la commune sont composés d’une seule personne : les denrées s’y finissent lentement, et les mites en profitent.', source: INSEE },
    { valeur: '30 689', texte: 'habitants au Chesnay-Rocquencourt, sur 7,16 km² entre Versailles et la forêt de Marly.', source: GEO },
    { valeur: '25 jours', texte: 'peuvent séparer deux générations de mites alimentaires dans de bonnes conditions, bien moins que la durée de vie d’un paquet de farine.', source: UKY_612 },
    { valeur: '1 mois à 2 ans', texte: 'c’est l’amplitude du cycle de la mite des vêtements : une robe oubliée deux hivers peut abriter plusieurs étapes.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites au Chesnay-Rocquencourt : de Parly 2 à Chèvreloup, cinq façons d’habiter à inspecter',
    intro: 'Deux communes réunies en **2019**, de grandes résidences à l’est, un vieux bourg, un ancien village le long de la route et un immense arboretum. Selon l’adresse, l’inspection se joue dans dix mètres carrés ou sur trois niveaux.',
    zones: [
      {
        nom: 'Parly 2 et ses trente-sept résidences',
        texte: 'Construite pour l’essentiel au début des années 1970, **Parly 2** forme la plus grande copropriété de France, d’après Wikipédia, et loge plus de la moitié des habitants de l’ancienne commune du Chesnay. Du studio au grand appartement, tout s’y trouve. Cuisine fermée, placards muraux, balcon : la recherche est courte quand la source est chez vous. Si vos denrées sont saines, il faut savoir de quelle résidence dépend votre cage d’escalier avant d’écrire, car vos interlocuteurs peuvent varier d’une résidence à l’autre. Nous notons ces éléments sur l’attestation.',
      },
      {
        nom: 'Le vieux Chesnay et le parc du château',
        texte: 'Autour du bourg ancien, des pavillons et des maisons de famille. Les enfants partis, une ou deux chambres peuvent se transformer en garde-meuble : literie en plumes, uniformes, tapis de couloir roulé derrière la porte. La larve de la mite des vêtements n’en demande pas davantage. Nous ouvrons ces pièces en premier, avant même la penderie de tous les jours, puis nous descendons au sous-sol ou montons au grenier si l’accès le permet.',
        photo: photoVille('le-chesnay-rocquencourt', 'parc-aubert.jpg', 'Les pelouses d’un parc public du Chesnay, bordées de grands arbres', 'Un **parc du Chesnay** : dans les maisons proches, une chambre devenue inutile garde parfois une armoire de lainages exposée aux mites.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Le_Chesnay_Parc_du_ch%C3%A2teau_Aubert.JPG'),
      },
      {
        nom: 'Rocquencourt, l’ancien village',
        texte: 'Le long de la route, l’horloge de **1844** rappelle le village d’avant la fusion. Maisons, murs de clôture, jardins : le stock change de nature. On peut y trouver des graines pour les oiseaux, un sac de croquettes, un garage. Une personne seule ne viendra pas à bout d’un sac de quinze kilos avant longtemps. Mieux vaut un petit volume dans un bac étanche qu’une bonne affaire ouverte à tous les visiteurs.',
        photo: photoVille('le-chesnay-rocquencourt', 'horloge-rocquencourt.jpg', 'L’horloge de Rocquencourt au bord de la route', 'L’**horloge de Rocquencourt** date de 1844 : une armoire de famille compte aussi les années, et les mites s’y plaisent.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rocquencout_78_Horloge.JPG'),
      },
      {
        nom: 'Le Domaine et les ensembles des années 1960 et 1970',
        texte: 'De grands ensembles résidentiels couvrent l’est de la commune, et la **résidence du Parc** a été bâtie entre 1964 et 1974 près du triangle autoroutier. Certains logements y servent peut-être de pied-à-terre. Un appartement fermé plusieurs semaines mais chauffé, avec un placard garni, laisse le champ libre à une génération entière de mites. Au retour, les papillons vous accueillent. Avant de partir, videz les paquets entamés et enfermez les lainages : dix minutes contre plusieurs semaines de surprise.',
      },
      {
        nom: 'Chèvreloup et le bois des Fonds-Maréchaux',
        texte: 'Le domaine de **Chèvreloup** s’étend au sud-ouest, des chênes et des châtaigniers couvrent les hauteurs du nord-est, et le nom même du Chesnay vient de la chênaie. On soupçonne facilement ces bois. Les deux mites domestiques n’y trouvent pourtant ni farine ni laine. Le vrai trait d’union, ce sont les oiseaux : un nid abandonné sous une toiture contient des plumes, et les larves passent ensuite à vos couvertures.',
        photo: photoVille('le-chesnay-rocquencourt', 'chevreloup.jpg', 'Panorama de l’arboretum de Chèvreloup', 'L’**arboretum de Chèvreloup** : les arbres n’abritent pas les mites de vos placards, mais un nid d’oiseau sous un toit voisin peut les nourrir.', 'Stefi123', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1030557_Panorama_Arboretum_Ch%C3%A8vreloup.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites au Chesnay-Rocquencourt : quatre images à comparer, tranquillement, avec la vôtre',
    intro: 'Pas besoin d’être deux pour identifier une mite. Une lampe, un téléphone et ces quatre photos suffisent à orienter la recherche.',
    items: [
      {
        nom: 'Au-dessus de la bouilloire',
        texte: 'Vous préparez un thé, un papillon se décolle du mur. Regardez-le se reposer : ailes **pâles à l’attache, cuivrées à la pointe**. C’est la pyrale des fruits secs. Elle ne touche pas à votre assiette, elle cherche un lieu de ponte pour ses **100 à 300 œufs**. Le sachet de noisettes ouvert à Noël fait très bien l’affaire.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** posée : le contraste entre gris clair et cuivre se remarque sans loupe.' },
      },
      {
        nom: 'Au fond d’une boîte à biscuits',
        texte: 'Un papillon sec dans une boîte ne date pas forcément d’hier. Ses deux teintes suffisent à le reconnaître. Pour savoir si l’affaire est ancienne ou en cours, inspectez les contenants voisins : **soie**, grumeaux, petite **chenille blanchâtre** en mouvement. Rien de tout cela ? Notez la date, refermez, vérifiez de nouveau dans deux semaines.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans un placard peu ouvert, elle peut être là depuis longtemps.' },
      },
      {
        nom: 'Entre deux manteaux',
        texte: 'Dorée, unie, plus courte qu’un ongle avec ses **7 à 10 mm**, elle détale au lieu de s’envoler. L’adulte ne prend plus de nourriture. Il laisse **40 à 50 œufs** dans une fibre animale, de préférence une pièce que vous ne portez plus. Celle que l’on aperçoit sort généralement du vêtement que l’on vient de pousser.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle file entre les plis dès que la lumière entre dans l’armoire.' },
      },
      {
        nom: 'Sur le tailleur des grandes occasions',
        texte: 'On ressort l’ensemble pour une cérémonie, et le revers est percé. Trous de contours variables, **soie en plaque**, grains de la teinte du tissu : la larve a mangé au calme, là où la peau avait laissé un peu de sueur. Trouvez-vous plutôt des peaux raides et velues ? L’**anthrène** entre alors en scène, et l’enquête bifurque.',
        photo: { ...PH_DEGATS, legende: 'Les **dégâts de larves** sur de la laine : des pertes de fibres et des grains sombres, loin des taches ordinaires.' },
      },
    ],
  },
  local: {
    titre: 'Vivre seul ou à deux au Chesnay-Rocquencourt : ce que cela change face aux mites',
    paras: [
      '**Le temps des paquets.** Une famille vide un kilo de riz en quelques repas, une personne seule en quelques mois. Or le cycle de la mite alimentaire tourne autour de **50 jours**, parfois moins. Autrement dit, le paquet a le temps d’accueillir une génération avant d’être fini. Acheter plus petit, même un peu plus cher au kilo, protège davantage que le plus beau des placards. La moitié d’un paquet partagée avec une voisine fait aussi l’affaire.',
      '**Le temps des vêtements.** Une garde-robe se constitue sur une vie, elle se porte sur une saison. Les pièces mises régulièrement sont rarement atteintes ; ce sont les autres qui nourrissent les larves. Dans la commune, la moitié des ménages ont emménagé il y a **dix ans ou plus** (Insee, 2023). Le manteau du premier hiver est peut-être encore là, contre le mur du fond, à l’endroit le moins éclairé de l’appartement.',
      '**Le silence du logement.** À plusieurs, quelqu’un finit par remarquer le papillon. Seul, on doute, on attend, on se demande si l’on a bien vu. L’université du Kentucky donne un point de repère : le nombre d’insectes visibles augmente avec l’ancienneté de l’infestation. Un premier papillon mérite donc une photo le soir même. Nous la regardons avec vous, sans vous faire sentir que la question est petite.',
      '**L’effort physique.** Tirer un canapé, monter sur un escabeau, rouler un tapis : ces gestes ne sont pas anodins quand personne ne tient l’autre bout. Ne prenez aucun risque pour aller voir derrière une armoire. Décrivez-nous la pièce au téléphone, dites-nous ce qui est lourd ou haut, et nous préparerons la visite en conséquence.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites au Chesnay-Rocquencourt (78150) : quatre étapes, à votre rythme',
    etapes: [
      { t: 'Un échange simple', x: 'Vous appelez ou vous écrivez sur WhatsApp, photo jointe si possible. Nous donnons le nom de l’insecte et le prix, **dès 120 € TTC** pour une cuisine ou une penderie. Plusieurs pièces, une maison ou un commerce : devis gratuit, sur lequel vous prenez le temps de réfléchir ([nos prix contre les mites](/tarifs/mites)).' },
      { t: 'Une recherche complète', x: 'Le technicien inspecte ce qui dort : fonds de paquets, boîtes décoratives, étagères hautes, côté cuisine ; chambre d’amis, housses, dessous de tapis, valises, côté textile. Il vous montre les indices et vous demande votre avis avant d’écarter un objet auquel vous tenez.' },
      { t: 'Un traitement proportionné', x: 'La source est retirée. Puis viennent l’**aspiration** des cachettes, la **vapeur sèche** sur les surfaces compatibles et le **froid** pour les lainages de valeur. Un **insecticide** peut être placé dans une fente, si les larves s’y sont réfugiées. Vos provisions, vos vêtements et votre lit n’en reçoivent jamais.' },
      { t: 'Un suivi qui rassure', x: 'Un **piège à phéromones** renseigne sur les derniers mâles. Les consignes sont expliquées de vive voix, l’attestation est fournie à la demande, et la **garantie d’un an** inclut un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Chesnay-Rocquencourt (78150) : cinq situations types d’une vie en solo ou à deux',
    cas: [
      { t: 'Le placard d’une seule tasse', x: 'Situation type : une personne seule, une étagère bien tenue, des papillons autour du plafonnier. La source serait un paquet de farine complète acheté pour une recette, poussé derrière les conserves. Un tri attentif, l’aspiration des angles et un traitement des fentes suffiraient à clore l’épisode.' },
      { t: 'Le pied-à-terre retrouvé', x: 'Imaginons un appartement rouvert après plusieurs semaines. Des ailes jonchent l’évier, un sachet de pistaches est couvert de soie. La cuisine serait traitée avant que les courses soient déballées, et le reste du logement contrôlé, chambre comprise.' },
      { t: 'La penderie de toute une vie', x: 'Dans ce scénario, des tailleurs, une étole de fourrure et des gants de cuir partagent une armoire depuis des décennies. Quelques pièces sont atteintes. Rien ne serait jeté sans accord : lavage, nettoyage à sec ou froid selon l’étiquette, puis traitement du meuble vide et retour des vêtements en housses.' },
      { t: 'La chambre des enfants partis', x: 'Supposons une pièce fermée depuis des années : couette en plumes, tapis de laine, peluches. Une odeur de poussière, un point doré qui s’enfuit. La pièce deviendrait la priorité de la visite, et le couloir serait vérifié pour s’assurer que les larves n’ont pas gagné la chambre voisine.' },
      { t: 'Le logement à vider après un départ', x: 'Cas de figure : des héritiers trient un appartement et découvrent des lainages percés. Emporter les cartons chez soi répartirait les larves dans trois foyers. Les textiles seraient contrôlés sur place, ceux que l’on garde isolés et assainis avant le transport, et le logement traité avant sa vente ou sa location.' },
    ],
  },
  quiPaie: {
    titre: 'Copropriété ou location : qui paie un traitement contre les mites au Chesnay-Rocquencourt ?',
    paras: [
      'La commune compte **61,4 %** de ménages propriétaires de leur logement (Insee, 2023). Dans une copropriété, posséder son appartement signifie aussi en prendre soin à l’intérieur : des mites cantonnées à vos placards sont à vos frais. Même règle pour un locataire dont les provisions ou les habits sont à l’origine du problème.',
      'L’inverse vaut pour une infestation antérieure au bail. L’article 6 de la loi du 6 juillet 1989 met à la charge du bailleur la remise d’un logement sans nuisibles ni parasites, principe que l’on retrouve sur service-public.fr à la rubrique du logement décent. Une photo prise le jour de l’entrée, un message écrit la même semaine : vos preuves sont déjà réunies.',
      'Couloirs, gaines, locaux de résidence, toitures : ces lieux relèvent du **syndic**. Le conseil syndical peut lui transmettre les signalements de plusieurs occupants. Quand des parties communes sont désinsectisées, le bailleur est en droit de répercuter la dépense dans les charges de son locataire. Pour les cas particuliers, consultez [notre guide sur la prise en charge des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je vis seul et je cuisine peu : comment puis-je avoir des mites ?', a: 'Justement parce que les denrées restent longtemps. Un fond de semoule, des noix, une boîte de cacao suffisent à une ponte. Regardez les dates, ouvrez ce qui a plus de quelques mois et ne gardez que ce que vous finirez.' },
    { q: 'Quel est le tarif d’un traitement anti-mites au Chesnay-Rocquencourt ?', a: 'Il débute à **120 € TTC** pour une cuisine ou une penderie, au même prix le soir et le week-end. Pour un grand appartement ou une maison, le devis est offert. Retrouvez les critères sur la page [tarifs des traitements contre les mites](/tarifs/mites).' },
    { q: 'À Parly 2, faut-il prévenir le syndic pour des mites dans ma cuisine ?', a: 'Pas si la source est dans vos placards. Prévenez-le quand vos denrées sont saines et que des papillons continuent d’arriver, ou quand vous en voyez sur le palier. Indiquez la résidence, l’escalier et les dates, cela évite un échange de plus.' },
    { q: 'Des travaux ont eu lieu dans la gaine de ma résidence : y a-t-il un rapport ?', a: 'Un passage de tuyau resté ouvert peut servir de couloir à des papillons. Ce n’est pas une origine en soi, il faut une denrée infestée quelque part. Faites refermer le percement et contrôlez vos réserves en parallèle.' },
    { q: 'Je m’absente trois mois par an : que laisser dans l’appartement ?', a: 'Rien d’entamé dans la cuisine, sauf en bocal à joint. Côté chambre, des lainages propres dans des housses fermées et des tapis aspirés sur les deux faces. Si quelqu’un relève votre courrier, demandez-lui d’ouvrir un placard à l’occasion.' },
    { q: 'Je ne peux pas déplacer mes meubles : pouvez-vous venir quand même ?', a: 'Bien sûr. Dites-le lors de l’appel, avec la taille approximative des meubles et ce qui se trouve derrière. Nous adaptons la préparation de la visite. N’essayez pas de tirer une armoire pleine avant notre arrivée.' },
    { q: 'Mes enfants veulent récupérer mes tapis et mes manteaux : quelles précautions ?', a: 'Contrôlez chaque pièce avant qu’elle quitte le logement. Un textile de laine douteux voyage dans un sac étanche et passe deux semaines au froid, ou au nettoyage à sec, avant d’entrer dans une autre maison. Un cadeau ne devrait pas contenir de larves.' },
    { q: 'Les chênes de Chèvreloup ou des Fonds-Maréchaux attirent-ils les mites ?', a: 'Non. Les insectes qui vivent sur les chênes ne sont pas ceux qui mangent votre farine ou votre laine. Un papillon venu du bois et entré par une fenêtre peut vous inquiéter à tort : vérifiez la couleur de ses ailes.' },
    { q: 'Quelle quantité de farine garder quand on vit seul ?', a: 'Celle que vous finirez rapidement, dans un bocal à joint. Si le magasin ne propose que de grands paquets, partagez avec un proche ou répartissez la farine en plusieurs bocaux. Les farines grossières demandent davantage d’attention, car les larves les préfèrent.' },
    { q: 'Un seul papillon doré dans l’armoire, dois-je m’alarmer ?', a: 'Vous devez regarder, sans vous alarmer. Sortez les lainages du fond, examinez cols et ourlets, retournez le tapis le plus proche. Si une trace de soie apparaît, appelez-nous. Sinon, reprenez l’examen après quelques semaines.' },
    { q: 'Peut-on laver un pull de laine pour tuer les larves ?', a: 'Un lavage à chaud y parvient, mais il peut feutrer la laine. L’étiquette décide. Pour une pièce qui ne supporte que l’eau froide, préférez le nettoyage à sec ou une congélation de deux semaines, entre −18 et −20 °C.' },
    { q: 'Que faire des peluches, des chapeaux et des gants ?', a: 'Le feutre, la plume, le cuir et la laine sont tous au menu de la larve. Regardez les coutures, puis enfermez séparément. Un chapeau oublié sur une étagère figure parmi les sources signalées par l’université du Kentucky.' },
    { q: 'La mite alimentaire peut-elle s’attaquer à mes foulards ?', a: 'Non, chacune garde son menu. Si votre cuisine et votre armoire sont touchées toutes les deux, vous avez deux infestations distinctes. Nous les traitons au cours du même passage lorsque l’étendue le permet.' },
    { q: 'Suis-je en danger si une mite se pose sur moi ?', a: 'Non, elle ne pique pas et n’est associée à aucune maladie connue. Une sensibilité allergique est possible avec la mite des vêtements. Si vous toussez ou éternuez en ouvrant l’armoire, parlez-en à un médecin et faites vérifier son contenu.' },
    { q: 'Les pièges collants du commerce peuvent-ils me débarrasser des mites ?', a: 'Non, ils ne prennent que des mâles. Ils ont une vertu : confirmer un doute quand on n’est pas sûr d’avoir bien vu. Pour l’élimination, il faut retirer la source et traiter ses alentours.' },
    { q: 'Une commode en cèdre garde-t-elle mes pulls à l’abri ?', a: 'Pas à elle seule. Les spécialistes du Kentucky constatent que le cèdre est rarement efficace. Un pull lavé, sec, dans un sac fermé, court moins de danger dans une commode ordinaire qu’un pull porté dans une commode parfumée.' },
    { q: 'J’ai une boîte de vieilles boules antimites, que dois-je en faire ?', a: 'N’en remettez pas dans l’armoire. L’Union européenne interdit depuis 2008 l’usage biocide du paradichlorobenzène, que contenaient d’anciennes boules. Refermez la boîte et montrez-la au technicien pendant la visite.' },
    { q: 'Pouvez-vous intervenir sans insecticide ?', a: 'Oui, lorsque les cachettes sont accessibles. Le tri, l’aspiration, la vapeur sèche et le froid forment alors un traitement complet. L’insecticide reste une option pour une fente profonde, et vous êtes libre d’en discuter avant qu’il soit utilisé.' },
    { q: 'Couvrez-vous Versailles et les communes d’à côté ?', a: 'Oui. Trois voisines ont une page dédiée : [Versailles](/mites/versailles), [Vaucresson](/mites/vaucresson) et [La Celle-Saint-Cloud](/mites/la-celle-saint-cloud). Notre page générale sur le [traitement des mites](/services/mites) concerne toute l’Île-de-France.' },
    { q: 'Comment vous contacter si je n’utilise pas WhatsApp ?', a: 'Par téléphone, au **07 68 07 72 19**. Décrivez la couleur du papillon, la pièce et ce que vous avez trouvé, cela suffit pour un premier avis. Un **exterminateur** vous explique la suite, sans jargon, et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Le Chesnay-Rocquencourt', 'Parly 2, 37 résidences, vieux Chesnay, Rocquencourt, Chèvreloup, bois des Fonds-Maréchaux, copropriétés'),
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
      titre: 'Se débarrasser des mites au Chesnay-Rocquencourt (78150) : 7 points pour un petit foyer',
      points: [
        '**Acheter à sa mesure** : un paquet vite fini n’héberge personne.',
        '**Deux insectes** : ailes gris et cuivre pour la cuisine, doré uni pour l’armoire.',
        '**Chercher ce qui dort** : fonds de sachets, chambre fermée, manteau du fond.',
        '**Ne pas forcer** : meubles lourds et escabeau attendent le technicien.',
        '**Traitement** : aspiration, vapeur sèche, froid, insecticide dans une fente si nécessaire.',
        '**Tarif** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([voir](/tarifs/mites)).',
        '**Urgence** : une voix au téléphone 7j/7, et une garantie d’un an.',
      ],
    },
    barometre: 'Chaque durée, chaque taille, chaque température renvoie à une source publique, en bas de page. Si vous aimez lire avant de décider : [bien distinguer les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference), puis [mites des vêtements, comment les prévenir](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous hésitez, et personne à la maison pour confirmer ? Ouvrez [l’identification des nuisibles en photos](/identifier-nuisible), puis envoyez-nous votre cliché : deux regards valent mieux qu’un.',
    methodes: {
      titre: 'Quelles méthodes d’élimination des mites dans un appartement ou une maison du Chesnay-Rocquencourt ?',
      intro: 'Un studio et une demeure de famille partagent les mêmes outils, pas les mêmes dosages. Nous choisissons devant vous, objet par objet.',
      items: [
        { t: 'Aspirer avec précision', x: 'Un petit logement a de petits recoins : charnières, rails, trous de tablettes, plinthes. Une buse fine y récupère les cocons et ce qui les entoure. Le sac plein ne reste pas chez vous.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Pour un plan de travail, un joint, un fauteuil au tissu robuste, un tapis dont les teintes tiennent. Peu d’eau, forte chaleur, aucun résidu. Les zones non touchées ne sont pas protégées, d’où un passage méthodique.' },
        { t: 'Confier au froid', x: 'Une étole, un béret, un gilet brodé : deux semaines en sac étanche sous −18 °C. Dans un congélateur de petite taille, procédez par roulement, en étiquetant chaque sac avec sa date d’entrée.' },
        { t: 'Appliquer un produit, au millimètre', x: 'Réservé au professionnel certifié, dans une fente que l’on ne peut ni ouvrir ni chauffer. Le délai avant de réutiliser la pièce est annoncé, ce qui compte quand le logement n’en a qu’une.' },
        { t: 'Surveiller au piège', x: 'Un petit carton collant, une odeur qui attire les mâles, un chiffre à relever. Il ne met pas fin à une infestation, il dit où l’on en est.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation au Chesnay-Rocquencourt',
      items: [
        { t: 'Une écoute sans condescendance', x: 'Un papillon suffit pour appeler. Vous n’avez pas à prouver que la question est grave.' },
        { t: 'Un prix sans pression', x: '120 € TTC pour une pièce au départ, un devis gratuit pour le reste du traitement, sans décision à prendre au téléphone.' },
        { t: 'Le respect des souvenirs', x: 'Manteau, tapis, chapeau : aucun objet n’est écarté sans votre accord.' },
        { t: 'La connaissance des copropriétés', x: 'Le constat distingue votre logement des parties communes, pour un syndic ou un conseil syndical.' },
        { t: 'Un passage feutré', x: 'Vous pouvez demander un véhicule banalisé, afin que la visite reste votre affaire.' },
        { t: 'Un an de recul', x: 'La garantie laisse le temps de vérifier, saison après saison, que tout est rentré dans l’ordre.' },
      ],
    },
    attente: {
      titre: 'Avant la visite au Chesnay-Rocquencourt : des gestes simples, même quand on est seul',
      faire: [
        '**Poser** sur la table tout paquet entamé, puis l’ouvrir à la lumière.',
        '**Glisser** le vêtement percé dans un sac fermé, sans tout sortir.',
        '**Prendre** deux photos, de près et de loin.',
        '**Écrire** sur une feuille les pièces et les placards que vous n’ouvrez plus.',
        '**Demander** à un proche de descendre le sac de denrées infestées.',
      ],
      eviter: [
        '**Monter** sur une chaise pour atteindre un cocon au plafond.',
        '**Vaporiser** une bombe dans une petite cuisine fermée.',
        '**Envoyer** des lainages non contrôlés à la famille ou à une association.',
        '**Racheter** des provisions avant la fin du traitement.',
        '**Tout jeter** d’un coup, par découragement.',
      ],
      note: 'Aucun fil de soie, et des trous quand même ? Une autre larve aime la laine : découvrez-la dans notre article [anthrènes, d’où viennent-ils et comment les traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Au Chesnay-Rocquencourt, un studio de résidence et une maison de l’ancien village ne demandent pas le même travail. Le prix du traitement dépend des pièces concernées, des textiles à soigner et des accès, et vous l’avez en main avant de vous décider.',
    garantie: {
      titre: 'Un doute après le traitement ? La garantie contre les mites au Chesnay-Rocquencourt',
      paras: [
        'Un papillon, le soir, dix jours après notre passage : inutile de tout recommencer. Il peut venir d’un cocon formé auparavant. Laissez le piège en place, notez la date, et si un doute persiste, envoyez-nous simplement une photo.',
        'Si une larve se montre ou si les papillons se multiplient, nous revenons sur le sujet avec vous pendant **un an**. La recherche porte alors sur les endroits laissés de côté, et un nouveau passage est assuré si besoin. Gardez vos notes et vos photos : elles feront gagner du temps au technicien.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, résidences services : les mites chez les professionnels du Chesnay-Rocquencourt',
      intro: 'Un grand centre commercial, des bureaux, quatre hôtels, des cabinets : l’activité est dense pour une commune de cette taille. Nous intervenons sur devis, hors des heures d’accueil ; détails sur la page [professionnels et nuisibles](/professionnels).',
      items: [
        { t: 'Hôtels', x: '**366 chambres** réparties dans quatre établissements, d’après l’Insee. Plaids de laine, moquettes, fauteuils garnis : nous contrôlons les dessous et traitons à la vapeur sèche entre deux clients.' },
        { t: 'Boutiques de mode et de décoration', x: 'Un arrivage de laine se vérifie en réserve, avant la mise en rayon. Portants, cabines et stocks sont traités après la fermeture, sans produit sur les articles.' },
        { t: 'Restaurants, traiteurs, salons de thé', x: 'Farine, amandes, cacao, thé : quatre stocks à surveiller. Le règlement (CE) n° 852/2004 oblige à maîtriser les nuisibles, et notre attestation documente l’action menée.' },
        { t: 'Résidences pour aînés et services à domicile', x: 'Une chambre meublée d’objets personnels réunit lainages et biscuits. Nous privilégions l’aspiration, la vapeur et le froid, en accord avec l’occupant et l’équipe.' },
      ],
    },
    prevention: {
      titre: 'Une vie à sa mesure, sans mites : cinq habitudes au Chesnay-Rocquencourt',
      items: [
        { t: 'Le petit format', x: 'Moins de réserve, plus de rotation. Ce qui est fini ne s’infeste pas.' },
        { t: 'Le bocal attitré', x: 'Une denrée, un bocal, un joint. On ne reverse jamais du neuf sur du vieux.' },
        { t: 'La tenue du mois', x: 'Sortez une pièce oubliée de l’armoire, regardez-la, portez-la ou lavez-la. Une garde-robe qui circule intéresse peu les larves.' },
        { t: 'La porte entrouverte', x: 'Une chambre peu utilisée se visite, s’éclaire et s’aspire aussi. Le tapis change de sens, la couette change de place.' },
        { t: 'Le départ préparé', x: 'Avant une longue absence, plus rien d’ouvert en cuisine, plus rien de porté dans les housses.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Chesnay-Rocquencourt (78150) : quelqu’un vous répond',
      paras: [
        'Des larves dans le repas d’une personne fragile, un manteau de fourrure en train de se dégarnir, une boutique qui ouvre demain : une **urgence** se reconnaît aussi à l’inquiétude qu’elle provoque. Nous répondons chaque jour, soir et jours fériés compris, sans majoration.',
        'Un appel au **07 68 07 72 19**, ou un message WhatsApp si vous préférez. L’**exterminateur de mites** vous indique calmement ce qui doit être isolé, vous donne le prix, puis organise le traitement au Chesnay-Rocquencourt.',
      ],
    },
    mairieNote: 'La **mairie** du Chesnay-Rocquencourt ne prend pas en charge les mites d’un logement privé. En copropriété, le premier relais pour un traitement collectif est le **conseil syndical** ou le syndic ; en location, c’est le **propriétaire**. Si vous vous inquiétez pour l’état d’un logement voisin, le service d’hygiène de la commune peut être sollicité.',
  },
}

export default fiche
