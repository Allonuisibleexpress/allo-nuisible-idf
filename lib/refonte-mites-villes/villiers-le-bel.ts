// Mites à Villiers-le-Bel (25/12/2026). Angle : la dentelle. Le bourg eut autrefois une importante activité dentellière : un trou voulu, un fil tendu, un motif. On apprend à lire deux ouvrages involontaires, les fils de soie dans la farine et les trous dans la laine, avant de défaire la maille.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villiers-le-bel.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95680', 'Villiers-le-Bel')
const INSEE = { label: 'Insee, comparateur de territoires, Villiers-le-Bel (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95680' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une dentelle est faite de fils et de trous, mais elle est voulue. Les mites en fabriquent deux contrefaçons : des fils de soie dans la semoule, des trous dans la laine. À Villiers-le-Bel, autrefois bourg de dentelle, nous lisons cet ouvrage point par point, puis nous éliminons celles qui le font.',
  societe: {
    titre: 'Société de désinsectisation à Villiers-le-Bel (95400) : le fil et le trou, deux signatures de mites',
    paras: [
      'Au XVIe siècle, le bourg vivait de l’agriculture, du plâtre et d’une importante **activité dentellière**, rapporte Wikipédia. Une dentellière sait qu’un trou régulier est un motif et qu’un trou au hasard est un accident. Notre **société de désinsectisation** regarde votre pull avec le même œil. L’emplacement, le bord, la présence d’un fil autour : tout cela indique si une **mite** est passée par là, et si elle y est encore.',
      'Dans la cuisine, c’est le fil qui parle. Un voile presque invisible relie les grains de riz, colle la farine en paquets, traverse le coin d’une boîte. Il a été tissé par la larve de la **mite alimentaire**, une autre espèce que celle de l’armoire. Fil sans trou d’un côté, trou bordé de fil de l’autre : ces deux cas appellent deux **traitements**, et nous ne les confondons pas.',
      'La ville compte **30 053 habitants** sur **7,31 km²** (Insee), entre un village perché, des rues pavillonnaires et de grands ensembles. Nos techniciens **Certibiocide** la rejoignent depuis **Saint-Maurice**, par l’A86 et l’A1, chaque jour de la semaine et sans surcoût le dimanche. Pour des trous rongés aux dents dans un sac, orientez-vous vers la [dératisation à Villiers-le-Bel](/deratisation/villiers-le-bel) ; pour des boutons alignés sur la peau, vers les [punaises de lit à Villiers-le-Bel](/punaises-de-lit/villiers-le-bel).',
    ],
  },
  chiffres: [
    { valeur: '79,5 %', texte: 'des logements beauvilésois étaient des appartements en 2023 : la penderie et le placard à riz n’y sont séparés que de quelques pas.', source: INSEE },
    { valeur: '30 053', texte: 'habitants à Villiers-le-Bel sur 7,31 km², soit 4 110 par km², du mont Griffart aux champs de la plaine de France.', source: GEO },
    { valeur: '7 à 10 mm', texte: 'la longueur du papillon qui troue les lainages, ou plutôt dont les larves les trouent. Plus petit que l’ongle du pouce.', source: WIKI_TINEOLA },
    { valeur: '50 jours', texte: 'environ pour un cycle typique de mite alimentaire, de 30 à 300 selon les conditions. Le voile de soie a donc le temps de gagner un second paquet.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Villiers-le-Bel : à chaque quartier sa trame',
    intro: 'La trame, ici, c’est la manière dont les logements se touchent et dont les pièces s’enchaînent. Elle dit où pointer la lampe.',
    zones: [
      {
        nom: 'Le Vieux Villiers, une étoffe ancienne',
        texte: 'Sur son promontoire, le **village** a gardé des rues étroites, des façades à persiennes, des caves et des greniers. Une maison de ce type peut contenir plusieurs générations de linge. Un drap de lin ne risque rien, un châle de laine, si. Nous séparons les fibres avant de chercher les insectes : tout ce qui vient d’un animal passe sous la lampe, le reste attend. Un nid vide sous la toiture complète la liste, à cause de ses plumes.',
        photo: photoVille('villiers-le-bel', 'rue-gambetta-2.jpg', 'Rue étroite bordée de façades claires aux volets battants persiennés couleur brique et aux petits garde-corps de ferronnerie, trottoir étroit, rue Gambetta à Villiers-le-Bel', 'La **rue Gambetta**, au Vieux Villiers : dans une maison ancienne, on trie le linge par fibre avant de chercher les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Gambetta_-_Villiers-le-Bel_(FR95)_-_2023-11-19_-_2.jpg'),
      },
      {
        nom: 'Les Carreaux, un quartier retissé',
        texte: 'Construit entre **1956 et 1963**, le quartier des Carreaux a fait l’objet d’une vaste rénovation, avec des démolitions, des reconstructions et de nouvelles rues. Changer d’appartement, c’est emporter ses sacs de riz et ses couvertures. Un logement refait à neuf ne contient en principe aucune mite au départ. Il peut en recevoir une dès le premier carton. Ouvrez les denrées et secouez les lainages **dehors**, avant la montée, plutôt que dans la chambre fraîchement peinte.',
        photo: photoVille('villiers-le-bel', 'vue-aerienne.jpg', 'Vue aérienne de Villiers-le-Bel, immeubles au sud et champs au nord', 'Villiers-le-Bel vue du ciel, immeubles au sud et champs au nord : un logement rénové reste à l’abri des mites si les cartons sont contrôlés.', 'Pymouss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villiers-le-Bel_-_vue_a%C3%A9rienne_20180504.jpg'),
      },
      {
        nom: 'La Cerisaie, le Puits-la-Marlière et Derrière-les-Murs',
        texte: 'Copropriétés de 1958, ensembles des années 1960 et 1970, avec quelques pavillons au milieu : les cuisines y sont superposées. La **mite alimentaire** vole et franchit un palier. Quand trois voisins remarquent des papillons la même quinzaine, on ne sait plus qui a commencé, et peu importe. Chacun ouvre ses paquets, repère un fil ou non, et l’on traite les logements qui en ont. Le gestionnaire peut aider à fixer une date commune.',
        photo: photoVille('villiers-le-bel', 'boulevard-de-gaulle.jpg', 'Boulevard bordé à gauche d’une résidence de brique derrière des arbres aux feuilles orangées, à droite de pavillons aux toits de tuiles et de haies taillées, boulevard Charles-de-Gaulle à Villiers-le-Bel', 'Le **boulevard Charles-de-Gaulle** : résidences d’un côté, pavillons de l’autre, et la même question à poser à chaque paquet de farine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Charles_Gaulle_-_Villiers-le-Bel_(FR95)_-_2023-11-19_-_1.jpg'),
      },
      {
        nom: 'Les Charmettes et les Briques Rouges, le garage en lisière d’ouvrage',
        texte: 'Dans les rues de maisons, la trame s’élargit : une cuisine, un cellier, un garage. Les stocks peuvent y déborder. Un sac de **croquettes** ouvert ou des graines pour les mésanges peuvent se couvrir de soie sans que personne n’y plonge la main avant des semaines. Soulevez la surface avec une cuillère au lieu de regarder d’en haut. Le voile se forme parfois sur le dessus, parfois contre la paroi.',
        photo: photoVille('villiers-le-bel', 'chateau-eau.jpg', 'Le château d’eau blanc du quartier des Charmettes à Villiers-le-Bel, sa cuve sur colonnes et son échelle', 'Le château d’eau des **Charmettes** : dans les maisons du quartier, le sac de graines du garage est à vérifier pour les mites alimentaires.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villiers-le-Bel_-_Ch%C3%A2teau_d%27eau_du_quartier_des_Charmettes_-_1.jpg'),
      },
      {
        nom: 'Le Val Roger, les Burteaux et les Sorbiers, la chambre qui donne au calme',
        texte: 'Haies, ruelles, jardins : ces secteurs résidentiels peuvent offrir des chambres tranquilles, et la **mite des vêtements** aime la tranquillité. Dans une pièce d’amis, un plaid plié au bout d’un lit ou un tapis glissé dessous reste parfois des mois sans être touché. On soulève, on retourne, on passe la main dans les plis. Des fourreaux de la même couleur que la laine se confondent avec elle, d’où l’intérêt d’une lumière posée à ras.',
        photo: photoVille('villiers-le-bel', 'chemin-val-roger.jpg', 'Ruelle bordée d’une haute haie de thuyas à gauche et d’un massif de lierre à droite, pavillon au toit de tuiles au fond, chemin du Val-Roger à Villiers-le-Bel', 'Le **chemin du Val-Roger** : dans une chambre calme et peu utilisée, un plaid plié peut cacher des larves de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Val_Roger_-_Villiers-le-Bel_(FR95)_-_2023-11-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Villiers-le-Bel : reconnaître l’ouvrière à son ouvrage',
    intro: 'On voit rarement la larve au travail. On découvre son ouvrage, et c’est lui qui la trahit. Voici les deux papillons, puis les traces à comparer avec les vôtres.',
    items: [
      {
        nom: 'Celle qui tisse dans le riz',
        texte: 'Le papillon de cuisine se reconnaît à un détail de couture : l’aile paraît faite de **deux tissus**, un gris clair et un brun cuivré. Il ne tisse pas. Sa larve, rosée ou d’un blanc douteux, laisse un fil partout où elle passe. Une ponte compte de **100 à 300 œufs**, de quoi garnir plusieurs paquets.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une aile en deux pièces, claire puis cuivrée.' },
      },
      {
        nom: 'Le papillon tombé dans l’ouvrage',
        texte: 'Il arrive qu’on le trouve collé dans la toile, au milieu des grains. Ne videz pas le bocal tout de suite : une photo prise de près montre à la fois l’insecte et ses **fils**. C’est la meilleure image que vous puissiez nous envoyer, car elle réunit la coupable et la denrée. Précisez aussi depuis quand le paquet est ouvert.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : photographiée avec la soie qui l’entoure, elle suffit à l’identification.' },
      },
      {
        nom: 'Celle qui découpe la laine',
        texte: 'D’un **doré** uniforme, elle se tient dans la profondeur des plis. Une femelle confie **40 à 50 œufs** à une étoffe d’origine animale. La jeune larve se fabrique un tube de soie à même l’étoffe : elle habite donc votre pull avant de le trouer. Selon la chaleur et la nourriture, sa croissance demande quelques semaines ou de longs mois.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : unie et dorée, elle n’approche ni la farine ni la lampe.' },
      },
      {
        nom: 'L’ouvrage : ni motif ni symétrie',
        texte: 'Un accroc a des bords tirés. Une usure se place au coude. La mite, elle, travaille **sans logique apparente** : un trou au col, une bande rasée près d’une couture, puis trois petits percements voisins. Des crottes sombres ou colorées restent dans la maille. Un perçage net, sans aucun fil et avec des peaux velues, désigne plutôt la larve de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **« dentelle » de mites** : trous au hasard, fibres rasées, crottes restées dans la maille.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi l’ouvrage des mites se remarque si tard à Villiers-le-Bel',
    paras: [
      'Parce que le premier fil est **transparent**. Au début, une toile de mite alimentaire ressemble à un reflet au fond du bocal. On croit à de l’humidité, on referme. Il faut incliner le récipient devant une fenêtre et voir si les grains glissent librement. S’ils se tiennent par grappes, quelque chose les relie. Ce contrôle prend une minute par paquet et ne demande aucun matériel.',
      'Parce que le premier trou est **minuscule** et mal placé. La larve commence là où l’on ne regarde pas : sous un revers, à l’intérieur d’un ourlet, derrière une étiquette. Vu de face, le vêtement paraît intact. Retournez-le, tendez l’étoffe devant une lampe : un point lumineux vaut mille suppositions.',
      'Parce qu’une famille peut avoir **du linge et des provisions pour plusieurs**. À Villiers-le-Bel, 26 % des habitants ont moins de quinze ans (Insee, 2023). Grandes quantités de semoule ou de céréales, pulls qui passent d’un enfant au suivant, couvertures gardées pour les nuits de visite : quand les réserves augmentent, un paquet oublié a plus de place où se cacher.',
      'Parce qu’enfin le **chauffage efface les saisons**. Dans une cuisine à 20 °C, la mite alimentaire continue de se reproduire en plein hiver. Attendre le froid pour en être débarrassé revient à attendre qu’une couturière s’arrête faute de lumière dans une pièce éclairée. Le traitement peut donc se programmer à n’importe quel moment de l’année.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Villiers-le-Bel (95400) : défaire la maille dans le bon ordre',
    etapes: [
      { t: 'Lire l’ouvrage', x: 'Une photo du fil, du trou ou de l’insecte, transmise par WhatsApp. Nous disons quelle mite l’a fait et à quel prix nous intervenons : **à partir de 120 € TTC** pour une cuisine ou une penderie, sur devis si le logement entier est concerné ([tarifs du traitement des mites](/tarifs/mites)).' },
      { t: 'Tirer le fil', x: 'Le technicien part de la trace et remonte. Un voile dans le riz mène à la boîte d’à côté, puis à la fente du meuble. Un pull percé mène à la pile, à la tringle, au tapis. La source est le point où l’ouvrage est le plus ancien et le plus dense.' },
      { t: 'Découdre et nettoyer', x: 'Aspirer soies, cocons et larves. Passer la **vapeur sèche** sur les supports solides. Confier au **froid** ce qui ne tolère ni eau ni chaleur. Placer un insecticide dans les seules fentes, si l’étendue le justifie, hors de portée des denrées et du linge.' },
      { t: 'Vérifier la reprise', x: 'Après le traitement, un piège à phéromones reste posé et l’on observe si un nouveau fil apparaît. L’attestation est remise, la **garantie d’un an** débute et, si besoin, nous revenons.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villiers-le-Bel (95400) : cinq ouvrages à déchiffrer',
    cas: [
      { t: 'La toile dans le sac de semoule', x: 'Cas type d’une famille qui achète en grand format. Le haut du sac est net, le fond est pris en bloc. Le sac sort du logement, les paquets voisins sont ouverts, l’étagère et ses trous de fixation sont aspirés, puis le traitement gagne les fentes. Le prochain sac sera réparti en bocaux.' },
      { t: 'Le pull qui passe d’un enfant à l’autre', x: 'Rangé dans un carton « pour dans deux ans », il ressort avec des jours dans le dos. Dans cette situation imaginée, tout le carton est à trier : lavage chaud pour ce qui résiste, congélation pour le reste. La chambre où il attendait est inspectée, plinthes comprises, avant tout traitement.' },
      { t: 'Le châle de famille', x: 'Une pièce ancienne, ajourée par la main d’une aïeule et percée par des larves. Comment distinguer les deux ? Par la symétrie. Nous l’isolons, nous évitons toute chaleur, et le froid s’impose. La réparation du tissu n’est pas notre métier, l’élimination des larves, si.' },
      { t: 'Le fil au plafond de la cuisine', x: 'Supposons un cocon blanchâtre dans l’angle, au-dessus du réfrigérateur, et rien dans les placards. Un paquet terminé la semaine passée a pu en être l’origine. Nous contrôlons les alentours, retirons les cocons et laissons un piège pour confirmer que la suite ne vient pas.' },
      { t: 'L’atelier de couture à domicile', x: 'Coupons de laine, chutes de feutre, pelotes en vrac : un trésor pour une larve. On classe par matière, on élimine ce qui est atteint, on traite la pièce vide et l’on range ensuite dans des boîtes à joint. L’activité reprend après le délai que nous donnons.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Villiers-le-Bel : bailleur, copropriété, occupant, qui solde le compte ?',
    paras: [
      'La ville est surtout habitée par des **locataires** : l’Insee n’y recense que 28,2 % de ménages propriétaires. Pour eux, tout se joue sur un point. La mite est-elle venue avec les courses et les lainages du foyer ? Le traitement est alors à leur charge.',
      'Était-elle là **avant l’emménagement** ? Le bailleur, social ou privé, doit fournir un logement exempt de toute infestation de nuisibles et de parasites (loi du 6 juillet 1989, article 6 ; critères du logement décent sur service-public.fr). Une toile dans un placard réputé vide, un cocon sous une étagère : photographiez-les et écrivez au bailleur la semaine de la remise des clés.',
      'Quand plusieurs appartements d’une cage sont touchés ou que le foyer se situe dans un local partagé, c’est au **gestionnaire** ou au syndic d’organiser l’intervention. Les frais de désinsectisation des parties communes font partie des charges récupérables. Nous détaillons par écrit chaque logement contrôlé. À lire : [nuisibles, qui paie dans un immeuble](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour un traitement anti-mites à Villiers-le-Bel ?', a: 'Pour un placard de cuisine ou une armoire et la pièce qui l’entoure, **120 € TTC** au minimum. Un appartement complet, un pavillon ou un magasin reçoivent un devis sans frais ([barème mites](/tarifs/mites)).' },
    { q: 'J’ai un fil brillant dans un paquet de riz : est-ce forcément une mite ?', a: 'C’est l’hypothèse la plus sérieuse. Inclinez le paquet : si les grains restent collés en grappe et qu’une petite chenille apparaît, le doute n’est plus permis. Fermez, mettez en sac, et vérifiez les denrées rangées à côté.' },
    { q: 'Comment distinguer un trou de mite d’un trou d’usure ?', a: 'L’usure arrive où ça frotte : coude, entrejambe, dessous de bras. La mite préfère un endroit abrité, revers ou couture, et laisse des grains ou des bouts de soie. Retournez le vêtement, l’envers est plus bavard que l’endroit.' },
    { q: 'J’habite les Carreaux, dans un appartement rénové : d’où peuvent venir les mites ?', a: 'De vos achats, d’un textile arrivé avec les cartons ou d’un logement voisin par la voie des airs. Des murs neufs n’y changent rien. Pensez aux derniers sacs entrés avant la première apparition.' },
    { q: 'Dans ma copropriété de la Cerisaie, plusieurs voisins en ont : que faire ensemble ?', a: 'Choisissez une date, demandez à chacun d’ouvrir ses denrées et de signaler ce qu’il trouve. Nous pouvons enchaîner la visite et le traitement de plusieurs logements. Prévenez le syndic : s’il y a un foyer dans un local commun, c’est lui qui décide.' },
    { q: 'Ma maison du Vieux Villiers a un grenier plein de linge : par où commencer ?', a: 'Par la matière. Le coton et le lin d’un côté, la laine, la soie, la fourrure et le feutre de l’autre. Seul le second tas doit être examiné pièce à pièce. Nous pouvons faire ce tri avec vous pendant la visite.' },
    { q: 'Les champs au nord de la ville amènent-ils des mites dans les maisons ?', a: 'Rien ne permet de l’affirmer. Les mites de cuisine arrivent avant tout par les denrées. Cherchez donc dans vos réserves, et du côté des sacs de graines, avant de regarder vers la plaine.' },
    { q: 'Une dentelle ancienne peut-elle être attaquée ?', a: 'Tout dépend de son fil. En lin ou en coton, elle n’est pas leur nourriture. En soie ou en laine, oui. Un ouvrage précieux se conserve propre, à plat, dans une boîte fermée, et se regarde de temps en temps.' },
    { q: 'Est-ce la même mite dans ma cuisine et dans ma chambre ?', a: 'Non. L’une se nourrit de produits secs, l’autre de fibres animales. Si vous avez des traces dans les deux pièces, ce sont deux infestations. Notre article compare [la mite des placards et celle des armoires](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Faut-il jeter un paquet de pâtes si je n’y vois aucun fil ?', a: 'Un paquet fermé, net et sans grumeaux peut être gardé, de préférence transvasé dans un bocal que vous surveillerez deux ou trois semaines. En cas de doute sur un sac entamé posé près du foyer, on s’en sépare.' },
    { q: 'Une larve peut-elle mordre ou piquer un bébé ?', a: 'Non, aucune des deux espèces ne pique, et on ne leur connaît pas de rôle dans une maladie. Changez malgré tout le lait en poudre ou les céréales touchés. Si votre enfant a une réaction, voyez un médecin.' },
    { q: 'Pourquoi un piège se remplit-il sans que le problème disparaisse ?', a: 'Parce qu’il ne reçoit que des mâles. Il suffit qu’une partie d’entre eux échappe à la colle pour que la ponte continue. Un piège plein annonce une activité forte : c’est le moment de chercher le foyer.' },
    { q: 'Le fer à repasser vapeur peut-il remplacer votre appareil ?', a: 'Pas pour un meuble ou une plinthe. La vapeur sèche professionnelle s’introduit dans les joints avec très peu d’eau. Sur un vêtement, fiez-vous d’abord à l’étiquette d’entretien et à un lavage chaud s’il est permis.' },
    { q: 'Un sachet parfumé éloigne-t-il les mites de l’armoire ?', a: 'Il ne retire ni les œufs ni les larves déjà installés. L’université du Kentucky estime que le cèdre est rarement efficace. Quant aux anciennes boules au paradichlorobenzène, l’Union européenne les a interdites comme biocide en 2008.' },
    { q: 'Quelle est la durée du passage au congélateur pour un lainage ?', a: '**Deux semaines au moins**, avec une température comprise entre −18 et −20 °C et un emballage qui ne laisse pas entrer l’humidité. Pour un petit sachet de graines, quatre jours à −18 °C sont la référence.' },
    { q: 'Mes vêtements vont-ils sentir un produit après l’intervention ?', a: 'Ils n’en reçoivent pas. Le linge et la literie sont exclus de toute application. Les fentes traitées se trouvent derrière ou sous les meubles, et vous remettez vos affaires en place quand le technicien vous le dit.' },
    { q: 'Comment ranger des lainages dans un petit appartement ?', a: 'Lavez, séchez, puis utilisez des housses à fermeture intégrale sous le lit ou en haut de l’armoire. Peu de volume, mais aucun interstice. Une étiquette avec la date vous rappellera d’ouvrir et de regarder.' },
    { q: 'Si un nouveau trou apparaît six mois plus tard, suis-je couvert ?', a: 'Oui, la garantie dure un an. Envoyez-nous une image du trou et dites où le vêtement était rangé. Nous vérifions s’il s’agit d’un dégât récent, puis nous revenons si besoin.' },
    { q: 'Venez-vous aussi pour les mites à Sarcelles et à Gonesse ?', a: 'Oui, ces deux villes touchent Villiers-le-Bel et ont leur propre page : [mites à Sarcelles](/mites/sarcelles) et [mites à Gonesse](/mites/gonesse). Ailleurs dans la région, consultez [notre service de traitement des mites](/services/mites).' },
    { q: 'Que se passe-t-il quand je vous appelle ?', a: 'Au **07 68 07 72 19**, un **exterminateur** vous demande si vous voyez un fil, un trou ou un papillon. Vos photos arrivent par WhatsApp, le prix est donné, et vous choisissez un horaire, soir ou week-end compris.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Villiers-le-Bel', 'quartiers, Vieux Villiers, Carreaux, Cerisaie, Puits la Marlière, activité dentellière, plaine de France'),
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
      titre: 'Mites à Villiers-le-Bel (95400) : l’essentiel, maille après maille',
      points: [
        '**Un fil** dans une denrée : mite alimentaire.',
        '**Un trou** dans la laine, avec de la soie autour : mite des vêtements.',
        '**Un trou sans soie**, avec des mues velues : pensez à l’anthrène.',
        '**Se débarrasser des mites**, c’est remonter jusqu’à la trace la plus ancienne.',
        '**Quatre moyens** contre elles : aspiration, vapeur, froid, insecticide dans les fentes.',
        '**Prix** : 120 € TTC et plus, donné sur photo ([voir le détail](/tarifs/mites)).',
        '**Disponibilité** : 7j/7, même tarif en urgence, garantie d’un an.',
      ],
    },
    barometre: 'Nous citons nos références en bas de page pour chaque mesure et chaque durée. Le fil vous intrigue ? Suivez-le dans [notre article sur les mites de la cuisine](/blog/mites-alimentaires-cuisine). C’est le trou ? Lisez [mites des vêtements, de l’origine au traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Ni fil ni trou, mais une petite bête sur le plan de travail ? [L’identification par l’image](/identifier-nuisible) passe en revue les insectes de la maison.',
    methodes: {
      titre: 'Élimination des mites : quel outil pour quel tissu, quel meuble ?',
      intro: 'Une couturière ne prend pas les mêmes ciseaux pour le feutre et pour la soie. Nous choisissons le traitement avec le même soin, et nous vous disons pourquoi.',
      items: [
        { t: 'L’embout d’aspirateur', x: 'Le geste de départ. Il enlève la toile, les cocons, les grains tombés, la poussière de laine dans la rainure. On insiste où le fil était épais, puis on évacue le sac.' },
        { t: 'La vapeur sèche', x: 'Une chaleur qui entre dans les joints avec très peu d’eau. Elle convient à un tapis robuste, à un fond de meuble, à un siège en tissu. Une étoffe trop fragile est orientée vers le froid.' },
        { t: 'Le froid prolongé', x: 'Quatorze jours minimum pour un textile, entre −18 et −20 °C. Aucun frottement, aucune chaleur : c’est la voie des ouvrages fins, du cachemire et des fourrures.' },
        { t: 'Le produit professionnel', x: 'Employé avec parcimonie par un technicien certifié, à l’intérieur des fissures. Les denrées, la vaisselle, le linge et les lits en sont tenus éloignés.' },
        { t: 'Le piège à phéromones', x: 'Une loupe sur ce qui vole encore. Son compte hebdomadaire indique si l’ouvrage est vraiment interrompu. Il n’a jamais arrêté une larve.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui sait lire un trou : nos engagements à Villiers-le-Bel',
      items: [
        { t: 'L’examen des traces', x: 'Fil, fourreau, grain, mue : quatre indices qui désignent l’espèce avant le premier geste de traitement.' },
        { t: 'Un montant sans surprise', x: 'Fixé après vos images, identique en soirée, le samedi et les jours fériés.' },
        { t: 'Le respect de l’étoffe', x: 'On ne passe pas à la vapeur ce qui réclame du froid. Une pièce de famille est traitée comme telle.' },
        { t: 'Le travail en immeuble', x: 'Plusieurs logements peuvent être visités à la file, avec un relevé pour chacun.' },
        { t: 'La réserve', x: 'Nous venons en voiture banalisée si vous le souhaitez. Avoir des mites n’est pas une question de propreté.' },
        { t: 'La preuve du passage', x: 'Une attestation datée pour le bailleur, le syndic ou un service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant à Villiers-le-Bel : ne tirez pas sur n’importe quel fil',
      faire: [
        'Photographier **le fil et le paquet** ensemble.',
        'Examiner l’**envers** des lainages à la lumière d’une fenêtre.',
        'Séparer les **fibres animales** du coton et du synthétique.',
        'Sortir les denrées tissées de soie dans un **sac noué**.',
        'Demander aux **voisins** s’ils voient aussi des papillons.',
      ],
      eviter: [
        'Recoudre un trou **avant d’avoir trouvé** la larve.',
        'Tamiser la farine pour **la garder quand même**.',
        'Vider un aérosol **sur les vêtements**.',
        'Empiler le linge atteint avec le **linge du bébé**.',
        'Nettoyer la toile **sans chercher** ce qu’elle entoure.',
      ],
      note: 'Des peaux velues, pas un fil : ce n’est pas l’ouvrage d’une mite. Notre article sur [l’anthrène](/blog/anthrenes-origine-traitement) montre à quoi ressemble cette larve.',
    },
    tarifsIntro: 'Combien pour défaire l’ouvrage des mites à Villiers-le-Bel ? Une pièce, une matière, un foyer : le tarif reste au plus bas. Plusieurs pièces ou des textiles délicats : le devis en tient compte, et vous l’avez avant notre venue.',
    garantie: {
      titre: 'Un fil réapparaît à Villiers-le-Bel ? La garantie d’un an',
      paras: [
        'Toutes les toiles ne sont pas neuves. Un vieux cocon oublié dans un angle peut tomber plus tard et faire croire à une rechute. Avant de vous alarmer, aspirez l’endroit et revenez voir quelques jours après : rien de nouveau, rien d’actif.',
        'Un fil **frais**, une larve qui bouge, un trou apparu sur un pull contrôlé : là, écrivez-nous. Pendant **douze mois**, notre équipe reprend la recherche où elle s’était arrêtée et traite encore si besoin. Vous gardez l’attestation initiale, elle nous sert de point de comparaison.',
      ],
    },
    pros: {
      titre: 'Commerçants et établissements de Villiers-le-Bel : quand la mite touche au stock',
      intro: 'Un rouleau de tissu ou un sac de farine représente de l’argent et une réputation. Nous venons hors des heures d’accueil et remettons un écrit ([solutions pour les professionnels](/professionnels)).',
      items: [
        { t: 'Retoucherie, mercerie, tissus', x: 'Laine, feutre et soie en rouleaux : on déroule les premiers mètres, on vérifie l’âme de carton, on isole ce qui présente un fourreau. Traitement de la réserve sur devis.' },
        { t: 'Épiceries et marchés', x: 'Sacs de riz, de semoule et de légumes secs, posés les uns contre les autres. Un contrôle par lot évite d’écarter toute la marchandise.' },
        { t: 'Restaurants et fournils', x: 'Un voile dans la farine arrête la production. Nous intervenons sur les fentes et les rayonnages, en accord avec les exigences du règlement (CE) n° 852/2004.' },
        { t: 'Écoles, foyers et associations', x: 'Costumes de spectacle, tapis de jeu, vestiaire solidaire : ces textiles servent par périodes. Inspection pendant les vacances, consignes de rangement écrites.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites à Villiers-le-Bel : cinq points d’arrêt',
      items: [
        { t: 'Un point d’arrêt pour la cuisine', x: 'Le bocal à joint. Si un paquet était porteur, la toile reste derrière le verre et se voit de l’extérieur.' },
        { t: 'Un point d’arrêt pour la laine', x: 'Le lavage avant rangement. Sans trace de sueur, le vêtement perd de son attrait pour les larves.' },
        { t: 'Un regard à l’envers', x: 'Deux fois par an, on retourne tapis et couvertures. C’est là que l’ouvrage commence.' },
        { t: 'Des cartons datés', x: 'Les habits gardés pour le petit dernier sont lavés, emballés hermétiquement et ouverts une fois par saison.' },
        { t: 'Aucune chute oubliée', x: 'Pelote, feutrine, plume, morceau de cuir : dans une boîte close ou à la poubelle.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villiers-le-Bel (95400) : quand la maille file',
      paras: [
        'Une tenue de mariage percée à quelques jours de la cérémonie, des larves dans le stock d’un traiteur, un appartement à rendre propre pour lundi : il ne s’agit plus d’un fil à surveiller. Nous prenons l’**urgence** au téléphone tous les jours, sans relever nos prix le soir ni le week-end.',
        'Composez le **07 68 07 72 19** ou postez vos photos sur WhatsApp. L’**exterminateur** identifie l’ouvrage, vous donne les gestes utiles et organise le traitement depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie** de Villiers-le-Bel ne traite pas les mites des appartements. Selon le cas, contactez votre **bailleur** ou votre **syndic**. Un logement insalubre ou un local délaissé qui infeste ses voisins peut être signalé au service d’hygiène communal.',
  },
}

export default fiche
