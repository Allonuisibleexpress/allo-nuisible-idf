// Mites au Blanc-Mesnil (25/12/2026). Angle : la couleur. Aile cuivrée ou dorée, larve blanche ou rosée, crottes de la teinte du tissu : dans la ville qui porte une couleur dans son nom, on lit les teintes avant de traiter.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-blanc-mesnil.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93007', 'Le Blanc-Mesnil')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une aile cuivrée près de la hotte, un éclat doré au fond de l’armoire, un ver rosé dans la semoule : au Blanc-Mesnil, la couleur de l’insecte dit déjà quelle mite vous avez. Envoyez-nous la photo, nous lisons les teintes, nous cherchons le foyer et nous traitons la bonne pièce.',
  societe: {
    titre: 'Société de désinsectisation au Blanc-Mesnil (93150) : les mites se reconnaissent à la couleur',
    paras: [
      'Cuivre ou or : tout part de là. Un papillon aux ailes **grises puis cuivrées** sort de vos provisions, c’est la **mite alimentaire**. Un papillon entièrement **doré** sort de vos lainages, c’est la **mite des vêtements**. Les deux insectes ne partagent ni la nourriture ni la cachette, et le traitement de l’un ne fait rien à l’autre. Notre **société de désinsectisation** commence donc par regarder la teinte, sur votre photo, avant de parler de méthode ou de prix.',
      'La ville se prête à l’exercice. Le Blanc-Mesnil réunit **62 376 habitants** sur **8,08 km²** (Insee), et plus d’un tiers d’entre eux vivent en maison, **36,84 %** selon Wikipédia, les autres en appartement. Un pavillon du centre offre à la mite un garage, des combles, parfois un sous-sol ; un logement des **Tilleuls** lui offre une cuisine et une penderie séparées par une cloison. L’insecte garde la même couleur, le foyer change d’adresse.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et se déplacent 7 jours sur 7, le soir et le week-end au même tarif. Ils savent aussi reconnaître ce qui n’est pas une mite. Si votre problème est un insecte qui pique la nuit, consultez [punaises de lit au Blanc-Mesnil](/punaises-de-lit/le-blanc-mesnil) ; si vos paquets sont rongés et entourés de crottes noires, voyez [dératisation au Blanc-Mesnil](/deratisation/le-blanc-mesnil).',
    ],
  },
  chiffres: [
    { valeur: '62 376', texte: 'habitants au Blanc-Mesnil, à raison de 7 722 par km² : maisons et résidences se touchent, et une fenêtre ouverte laisse passer un papillon.', source: GEO },
    { valeur: '36,84 %', texte: 'des Blanc-Mesnilois vivent en maison, d’après Wikipédia : un garage, un abri et des combles à inspecter en plus de la cuisine.', source: wiki('Le Blanc-Mesnil', 'logement') },
    { valeur: '12 à 14 mm', texte: 'c’est la taille de la larve de mite alimentaire, dont la robe va du blanc sale au rosé : assez pour la voir ramper sur un mur clair.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle chez la mite des vêtements, déposés sur la laine, la soie, la fourrure ou les plumes, loin de la lumière.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Où chercher les mites au Blanc-Mesnil : le tour de la ville en cinq teintes',
    intro: 'Bleu sur une carte postale, coloré sous une arche, blanc au sommet de la mairie, couleur bois dans une cité unique en France : chaque secteur a sa palette, et surtout son type de logement. C’est lui qui oriente nos recherches.',
    zones: [
      {
        nom: 'Le Vieux Pays, bleu de carte postale',
        texte: 'Ici se tenait le hameau d’origine, avec son manoir, ses fermes et son moulin à eau. Dans une maison ancienne, nous regardons d’abord vers le haut : un **nid d’oiseau abandonné** sous la toiture contient des plumes, dont les larves de la **mite des vêtements** se nourrissent très bien. Elles passent ensuite des combles à la chambre. Si vos pulls sont troués et que la penderie semble nette, demandez-vous ce qui se trouve au-dessus du plafond.',
        photo: photoVille('le-blanc-mesnil', 'chateau-bleu.jpg', 'Carte postale de 1913 : le château Bleu au Vieux Pays du Blanc-Mesnil, une grande maison à balustrade et un attelage', 'Le **château Bleu du Vieux Pays**, en 1913 : sous une toiture ancienne, un nid vide peut nourrir des mites pendant des mois.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Le_Blanc-Mesnil.Ch%C3%A2teau_bleu_et_vieux_pays.1913.jpg'),
      },
      {
        nom: 'Les Tilleuls et le nord, la palette des résidences',
        texte: 'Les grands ensembles de la ville sont apparus entre **1957 et 1974**, et le quartier des **Tilleuls** est aujourd’hui promis à un renouvellement. Dans un appartement, la distance entre le paquet de riz et le manteau se compte en pas : une même visite permet de contrôler les deux. Un déménagement est aussi un moment à risque pour l’immeuble voisin, car cartons, tapis et réserves changent de main avec leurs occupants. Nous conseillons de tout ouvrir **avant** de charger le camion.',
        photo: photoVille('le-blanc-mesnil', 'germain-dorel.jpg', 'Vue sous une arche de la résidence Germain-Dorel au Blanc-Mesnil, une allée et des immeubles colorés en perspective', 'Les façades colorées de la **résidence Germain-Dorel** : en appartement, cuisine et penderie se contrôlent dans la même visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Germain_Dorel_-_Le_Blanc-Mesnil_(FR93)_-_2022-08-21_-_3.jpg'),
      },
      {
        nom: 'Le centre et ses pavillons, autour du blanc de la mairie',
        texte: 'Le centre est surtout fait de quartiers pavillonnaires. Une maison multiplie les réserves possibles : le sac de **croquettes** au garage, les **graines pour oiseaux** dans l’abri, le surplus de pâtes au sous-sol. Trois aliments que la mite alimentaire apprécie, et trois endroits que l’on oublie quand on vide les placards de la cuisine. Lorsque des papillons cuivrés reviennent après un grand nettoyage, c’est vers ces pièces que le technicien se dirige.',
        photo: photoVille('le-blanc-mesnil', 'hotel-de-ville.jpg', 'L’hôtel de ville du Blanc-Mesnil, sa façade blanche à hublots, son escalier et sa haute flèche de béton', 'L’**hôtel de ville**, blanc comme le nom de la commune : dans les pavillons du centre, le foyer peut être au garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Blanc_Mesnil_1.jpg'),
      },
      {
        nom: 'La gare et la Molette, entre rails et réserves',
        texte: 'La ligne de chemin de fer et la zone industrielle de la **Molette** datent de la même année, **1858**. Cette zone se tourne désormais vers le commerce, la logistique et le stockage, en attendant de nouveaux logements. Un local où dorment des denrées sèches ou des textiles mérite la même lecture qu’un placard : qu’est-ce qui n’a pas bougé, depuis quand, et de quelle couleur est la poussière au pied des cartons ? Nous inspectons ces locaux sur devis, en dehors des heures d’activité si vous le souhaitez.',
        photo: photoVille('le-blanc-mesnil', 'gare.jpg', 'Les voies du RER B à la gare du Blanc-Mesnil', 'Les voies du **RER B au Blanc-Mesnil** : près de la Molette, une réserve de denrées ou de textiles se surveille comme un placard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Blanc_Mesnil_-_Le_Blanc-Mesnil_(FR93)_-_2022-08-20_-_1.jpg'),
      },
      {
        nom: 'La cité en bois, ton sur ton',
        texte: 'Bâtie de **1985 à 1992**, elle est, selon Wikipédia, le plus grand ensemble de logements collectifs en bois de France. Une précision qui rassure : aucune des deux mites ne mange le bois. En revanche, un joint entre deux planches, une étagère ajustée ou une plinthe offrent à une larve l’abri dont elle a besoin pour tisser son cocon. Sur une surface claire et veinée, ce cocon se confond avec le fond : nous passons la lampe au ras du support, puis l’aspirateur.',
        photo: photoVille('le-blanc-mesnil', 'maquette-bois.jpg', 'Maquette d’une cité de logements en bois du Blanc-Mesnil', 'La **cité en bois** vue en maquette : la mite ne ronge pas la charpente, mais son cocon peut se loger dans un joint.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Model_Cit%C3%A9_Pierre-Semard_Le_Blanc-Mesnil_@_Cit%C3%A9_de_l%27architecture_et_du_patrimoine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cuivre, or, rosé, crème : le nuancier des mites en quatre images',
    intro: 'Comparez votre insecte à ces quatre photos sous une lumière franche. Une lampe jaune trompe l’œil : à la lumière du jour, la différence entre une aile bicolore et une aile unie saute aux yeux.',
    items: [
      {
        nom: 'Deux couleurs sur l’aile : la mite alimentaire',
        texte: 'La **pyrale des fruits secs** porte un dessin que l’on ne confond plus une fois qu’on l’a vu : la moitié proche de la tête est **gris clair**, l’autre moitié **cuivrée**. Elle vole dans la cuisine, se pose sur un carrelage, un plafond ou une porte de placard. La femelle laisse de **100 à 300 œufs** derrière elle, et il ne faut que **2 à 14 jours** pour qu’ils éclosent.',
        photo: { ...PH_PYRALE, legende: 'Gris d’un côté, cuivre de l’autre : cette **aile en deux tons** signe la mite de la cuisine.' },
      },
      {
        nom: 'La couleur qui passe : un papillon mort',
        texte: 'Sur le rebord d’une étagère, l’insecte desséché perd son éclat. Le cuivre devient brun, le gris vire au beige. Fiez-vous alors à la **frontière** entre les deux zones, qui reste visible longtemps après la mort. Regardez ensuite dans les paquets les plus proches : des **fils de soie** pâles qui collent la farine ou la semoule en grumeaux confirment le diagnostic.',
        photo: { ...PH_PLODIA, legende: 'Ternie mais lisible : même morte, la **mite alimentaire** garde une limite nette entre ses deux teintes.' },
      },
      {
        nom: 'Une seule couleur, le doré : la mite des vêtements',
        texte: 'Pas de motif, pas de bande : un beige **doré** du haut en bas, et **7 à 10 mm** seulement. Cette mite **fuit la lumière**. On ne la voit guère tourner autour d’une ampoule ; on l’aperçoit quand un cintre bouge, le temps qu’elle regagne un pli. L’adulte ne mange pas. Sa présence veut dire que des larves, elles, se nourrissent quelque part dans vos fibres animales.',
        photo: { ...PH_TINEOLA, legende: 'Un **or uni**, sans dessin : la mite des vêtements se glisse dans l’ombre dès qu’on ouvre l’armoire.' },
      },
      {
        nom: 'La teinte volée au tissu : les dégâts',
        texte: 'Voici l’indice le plus parlant. Les crottes des larves prennent **la couleur de la laine qu’elles ont mangée** : grains rouges sous un pull rouge, grains bleu nuit sous un manteau bleu nuit. On les prend pour de la poussière de tissu. Ajoutez un trou au bord irrégulier, un **tube ou une plaque de soie**, et le doute n’est plus permis. Des mues velues, sans soie, désigneraient plutôt l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une laine rongée et ses **petits grains sombres** : les crottes de larves reprennent la teinte des fibres avalées.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites passent inaperçues dans un logement blanc-mesnilois',
    paras: [
      'Parce qu’elles se fondent dans le décor. Une larve **blanc sale** dans un paquet de farine blanche, un cocon clair dans l’angle d’un plafond peint en blanc, une larve **blanc crème** sur un tapis écru : l’œil glisse dessus. C’est la même histoire dans une penderie sombre, où des crottes noires au pied d’un manteau noir passent pour de la poussière. La première règle est donc simple : regardez sous un bon éclairage, et méfiez-vous du blanc sur blanc.',
      'Parce que le papillon arrive **tard**. Quand le premier spécimen cuivré traverse la cuisine, des larves ont déjà mangé, quitté leur paquet et grimpé vers le plafond pour se transformer. L’université du Kentucky en tire une conclusion utile : plus on voit d’insectes, plus l’infestation est ancienne. Écraser ce qui vole soulage un instant, mais l’aliment atteint continue de produire. Il faut le trouver et l’éliminer.',
      'Parce que l’**hiver** ne les arrête pas. Il suffit d’environ **20 °C** pour que le papillon de la mite alimentaire se forme (Wikipédia), ce qu’offre tout logement chauffé. Côté penderie, une larve de mite des vêtements peut mettre d’un mois à deux ans pour achever son cycle : le trou découvert en décembre a pu commencer un printemps plus tôt. La date de la découverte n’est pas celle de l’arrivée.',
      'Parce que l’**avant** compte plus que l’on ne croit. La commune prévoit de nouveaux quartiers, autour de la Molette comme de la gare. Si vous quittez une maison pour un appartement neuf, le logement n’apportera pas de mites, vos cartons le pourraient : tapis roulé, chapeau de feutre, sachet de lentilles entamé. Inspecter une pièce vide avant d’emménager est utile ; inspecter ses propres affaires l’est encore davantage.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites au Blanc-Mesnil (93150) : de la photo au contrôle',
    etapes: [
      { t: 'Lire votre photo', x: 'Insecte entier, larve, dégât : une image nette, prise en plein jour, nous permet de nommer l’espèce. Le prix suit, **dès 120 € TTC** pour une cuisine ou une penderie. Pour un logement complet, un pavillon ou un local professionnel, nous établissons un devis gratuit ([grille des tarifs mites](/tarifs/mites)).' },
      { t: 'Remonter jusqu’à la source', x: 'Le technicien cherche les teintes qui jurent : un fil pâle dans une épice, un grain rouge au pied d’un cintre, un cocon crème derrière une étagère. Il ouvre les paquets, soulève les tapis, demande à voir le garage et les combles. Tant que la source reste inconnue, il ne se contente pas de traiter la pièce où le papillon a été vu.' },
      { t: 'Le traitement : vider, aspirer, cibler', x: 'Les denrées atteintes partent dans un sac fermé. Viennent l’**aspiration** des angles et des trous d’étagère, la **vapeur sèche** sur ce qui la supporte, le **froid** pour les textiles fragiles. Un **insecticide** peut compléter le travail, uniquement dans les fentes et derrière les plinthes. Il ne touche ni la nourriture, ni les vêtements, ni la literie.' },
      { t: 'Contrôler après le passage', x: 'Un **piège à phéromones** posé en fin d’intervention sert de témoin : des mâles capturés plusieurs semaines plus tard disent qu’il reste un foyer. Vous gardez une liste de consignes, une attestation pour votre bailleur si vous êtes locataire, et une **garantie d’un an** avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Blanc-Mesnil : cinq situations types, cinq couleurs',
    cas: [
      { t: 'Le cuivre au plafond d’un pavillon', x: 'Situation type : trois papillons bicolores au plafond de la cuisine, des placards irréprochables. Dans une maison, l’enquête se poursuit au garage. Un sac de croquettes roulé sur lui-même peut suffire à tout expliquer. Nous l’isolons, nous aspirons les cocons de la cuisine, puis nous traitons les fentes des deux pièces.' },
      { t: 'Les grains rouges sous le pull rouge', x: 'Imaginons une armoire où l’on retrouve, sous une pile, une poudre de la couleur du tricot. Les larves sont là, ou n’étaient pas loin. Nous contrôlons toute la pile, coutures et cols compris, puis les tiroirs voisins. Les pièces lavables passent au lavage à chaud, les autres au nettoyage à sec ou au froid.' },
      { t: 'Le tapis écru du salon', x: 'Au milieu, rien. Au bord, sous le buffet, une bande rase et des plaques de soie presque invisibles sur la laine claire. Ce cas type se règle en retournant le tapis : aspiration de l’envers, vapeur sèche si les teintures la tolèrent, traitement de la plinthe derrière le meuble.' },
      { t: 'Le chapelet de cocons blancs dans un appartement repris', x: 'Un locataire s’installerait dans un logement repeint et verrait des papillons dès la première semaine. Des cocons clairs, pris sous une étagère, auraient échappé à la remise en état. Des photos datées pour le bailleur d’abord, le traitement de la cuisine encore vide ensuite.' },
      { t: 'La réserve d’un commerce de bouche', x: 'Un fil de soie dans un sac de farine et tout le rayon devient suspect. Avant tout traitement, il faut savoir jusqu’où cela va. Nous passons les lots en revue avec le responsable, mettons à l’écart ce qui est atteint, traitons les fentes du local et laissons des pièges de suivi. L’attestation trouve sa place dans le dossier d’hygiène de l’établissement.' },
    ],
  },
  quiPaie: {
    titre: 'Qui règle le traitement des mites au Blanc-Mesnil ? Trois cas à distinguer',
    paras: [
      '**Les mites sont arrivées pendant votre occupation.** Un paquet acheté infesté, un lainage rangé sans lavage, un tapis donné par un proche : l’origine tient à l’usage du logement, et le traitement reste en principe à votre charge, que vous soyez propriétaire ou locataire.',
      '**Les mites vous attendaient.** Le bailleur doit remettre un logement décent, sans infestation d’espèces nuisibles et parasites : c’est l’article 6 de la loi du 6 juillet 1989, rappelé par service-public.fr. Vous découvrez des cocons en posant vos premières courses ? Écrivez sans tarder, joignez des images datées et conservez une copie. Notre constat peut mentionner l’ancienneté probable des traces.',
      '**La source est dans l’immeuble.** Nid sous un toit collectif, local commun encombré de denrées ou de vieux tapis : c’est au syndic ou au bailleur d’agir. La désinsectisation des parties communes fait partie des charges récupérables auprès des locataires. Notre article sur [la répartition des frais entre bailleur, locataire et copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque situation.',
    ],
  },
  faq: [
    { q: 'De quelle couleur est une mite alimentaire ?', a: 'Grise et cuivrée. La partie de l’aile proche de la tête est gris clair, l’extrémité tire vers le cuivre. C’est le seul des deux papillons à porter deux teintes aussi nettes. Sa larve, elle, va du blanc sale au rosé.' },
    { q: 'Mon papillon est entièrement doré : est-ce une mite des vêtements ?', a: 'Très probablement, surtout s’il mesure moins d’un centimètre et se sauve vers l’ombre. Vérifiez où vous l’avez vu : une chambre, un dressing, un salon avec tapis de laine vont dans ce sens. Une photo sur WhatsApp nous permet de vous répondre.' },
    { q: 'Quel est le prix d’un traitement contre les mites au Blanc-Mesnil ?', a: 'À partir de **120 € TTC** pour une pièce, cuisine ou penderie. Une maison entière, deux foyers éloignés ou une réserve commerciale se chiffrent sur devis, sans frais ([voir les tarifs](/tarifs/mites)).' },
    { q: 'J’habite un pavillon du centre : pourquoi vouloir visiter mon garage ?', a: 'Parce que la cuisine n’est pas toujours le point de départ. Croquettes, graines pour oiseaux et réserves de pâtes peuvent abriter les larves de la mite alimentaire. Les papillons rejoignent ensuite les pièces habitées, et l’on risque de traiter la mauvaise pièce.' },
    { q: 'Je vis aux Tilleuls et je vais déménager : comment ne pas emporter de mites ?', a: 'Ouvrez chaque paquet avant de l’emballer et jetez ce qui est suspect. Lavez les lainages, aspirez ce qui ne se lave pas, regardez l’envers des tapis. Un textile déjà troué voyage dans un sac étanche et ne rejoint pas les autres à l’arrivée.' },
    { q: 'Les mites attaquent-elles les logements de la cité en bois ?', a: 'Pas le bâtiment. Les larves mangent des fibres animales ou des denrées sèches, jamais une charpente. Les joints et les plinthes peuvent en revanche servir d’abri aux cocons, d’où l’intérêt d’une aspiration minutieuse.' },
    { q: 'Ma maison du Vieux Pays a des moineaux sous les tuiles : dois-je m’inquiéter pour mes pulls ?', a: 'Un nid occupé se laisse en paix. Une fois abandonné, il devient une réserve de plumes et de débris dont se nourrit la mite des vêtements. Faites contrôler les combles si des trous apparaissent dans vos lainages sans explication dans la penderie.' },
    { q: 'Pouvez-vous intervenir dans une réserve de la zone de la Molette ?', a: 'Oui, sur devis. Nous inspectons les denrées sèches ou les textiles stockés, traitons les fentes et les bas de mur, puis plaçons des pièges de contrôle. L’horaire se choisit avec vous, soir et week-end compris, sans supplément.' },
    { q: 'Comment repérer une larve blanche dans de la farine blanche ?', a: 'Cherchez ce qui l’accompagne : des fils, des grumeaux qui tiennent ensemble, une fine toile contre la paroi du paquet. Regardez aussi les plis du sachet. En cas de doute, ne le remettez pas sur l’étagère : fermez-le dans un sac et sortez-le du logement.' },
    { q: 'Pourquoi trouve-t-on une poudre de la couleur de mon manteau ?', a: 'Ce sont sans doute des crottes de larves. Elles gardent la teinte des fibres digérées, ce qui les fait passer pour de la peluche. Photographiez-les avant de brosser : c’est un excellent indice pour identifier la mite des vêtements.' },
    { q: 'Les mites préfèrent-elles les vêtements clairs ou foncés ?', a: 'La matière compte, non la teinte. Laine, soie, fourrure, plumes, feutre et cuir les nourrissent. La transpiration les attire aussi : un col ou un dessous de bras porté puis rangé sans lavage est une cible de choix, quelle que soit sa couleur.' },
    { q: 'Je vois des vers clairs sur mon mur blanc : d’où viennent-ils ?', a: 'D’un aliment, situé plus bas. Une fois nourrie, la larve de mite alimentaire quitte son paquet et grimpe jusqu’à la jonction du mur et du plafond pour s’y transformer. Retirez-les à l’aspirateur, puis cherchez le paquet : c’est lui le foyer.' },
    { q: 'Un piège collant acheté en magasin peut-il régler le problème ?', a: 'Il attrape des mâles, rien de plus. Les femelles déjà fécondées pondent, les larves mangent. Nous employons ces pièges comme témoins, après avoir supprimé la source, pour vérifier que l’élimination est réelle.' },
    { q: 'Que penser des boules blanches retrouvées dans une vieille malle ?', a: 'Ne les remettez pas en service. Le paradichlorobenzène, présent dans d’anciennes boules antimites, est interdit comme biocide dans l’Union européenne depuis 2008. Le bois de cèdre, lui, se montre rarement efficace selon l’université du Kentucky.' },
    { q: 'Les mites sont-elles dangereuses pour ma famille ?', a: 'Elles ne piquent pas et aucune maladie transmise n’est connue. Des réactions allergiques restent possibles avec la mite des vêtements. Un aliment contenant des larves ou de la soie va à la poubelle. Pour une question de santé, adressez-vous à un médecin.' },
    { q: 'Comment traiter un pull en cachemire sans l’abîmer ni le décolorer ?', a: 'Par le froid : **deux semaines au minimum, entre −18 et −20 °C**, dans un sac étanche. C’est la durée recommandée par English Heritage pour ses collections textiles. Le nettoyage à sec convient aussi, si l’étiquette l’autorise. Aucun insecticide sur le vêtement.' },
    { q: 'Votre insecticide peut-il tacher mes meubles ou mes rideaux ?', a: 'Le technicien ne l’applique ni sur les textiles ni sur les façades : il vise les fentes, l’arrière des meubles et le long des plinthes. Si la vapeur sèche et l’aspiration suffisent, il s’en passe. Vous êtes informé du choix avant le début du travail.' },
    { q: 'Au bout de combien de temps saurai-je que c’est terminé ?', a: 'Attendez de laisser passer un cycle. Chez la mite alimentaire, il dure couramment une cinquantaine de jours, parfois 25 seulement au chaud. Des papillons isolés au début, puis plus rien, ni larve ni fil neuf : c’est le résultat attendu. Sinon, la garantie prend le relais.' },
    { q: 'Traitez-vous aussi les mites dans les communes qui touchent Le Blanc-Mesnil ?', a: 'Oui, avec la même méthode et la même garantie : [Aulnay-sous-Bois](/mites/aulnay-sous-bois), [Bondy](/mites/bondy), [Drancy](/mites/drancy), [Dugny](/mites/dugny), [Gonesse](/mites/gonesse) et [Le Bourget](/mites/le-bourget). La présentation générale est sur la page [traitement des mites en Île-de-France](/services/mites).' },
    { q: 'Quelles photos envoyer pour obtenir un devis ?', a: 'Une vue rapprochée de l’insecte à la lumière du jour, une autre du dégât ou du paquet, une dernière de la pièce. Indiquez si vous êtes en maison ou en appartement. Au **07 68 07 72 19**, par appel ou sur WhatsApp, un **exterminateur** examine vos images et chiffre l’intervention sans frais.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Le Blanc-Mesnil', 'Vieux Pays, Tilleuls, Molette, cité en bois, logement'),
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
      titre: 'Se débarrasser des mites au Blanc-Mesnil : sept repères à retenir',
      points: [
        '**Aile bicolore** : mite alimentaire, cherchez dans les denrées sèches, garage compris.',
        '**Aile dorée** : mite des vêtements, cherchez dans la laine, les plumes et sous les tapis.',
        '**Larve claire** sur le mur : le paquet infesté est plus bas, dans la même pièce ou à côté.',
        '**Grains de la teinte du tissu** : les larves mangent encore ou mangeaient il y a peu.',
        '**Tarif** : dès 120 € TTC la pièce, devis gratuit pour le reste ([détail](/tarifs/mites)).',
        '**Produit** : dans les fentes seulement, jamais sur ce que l’on mange, porte ou étend sur un lit.',
        '**Urgence** : réponse 7j/7, même tarif le dimanche, garantie d’un an.',
      ],
    },
    barometre: 'Tailles, pontes, températures : nos chiffres viennent d’universités, d’organismes publics et d’encyclopédies, listés en bas de page. Pour approfondir, deux guides : [les mites dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites dans la penderie, origine et traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'La couleur ne vous a pas convaincu ? Passez par notre outil [reconnaître un nuisible en photos](/identifier-nuisible), ou lisez [ce qui sépare les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Cinq moyens d’élimination des mites, et ce que chacun change',
      intro: 'Aucun procédé ne convient à tout. Un tapis teint, un plan de travail blanc et un sac de riz appellent trois réponses différentes, et le technicien combine celles qui respectent la matière.',
      items: [
        { t: 'Trier à la lumière', x: 'Chaque paquet s’ouvre près d’une fenêtre ou sous une lampe. On garde ce qui est net et hermétique, on sort le reste du logement dans un sac noué. C’est le geste qui prive la mite alimentaire de sa table.' },
        { t: 'Aspirer les angles', x: 'Plafond, charnières, trous de taquets, bord des tapis : l’embout plat retire larves, cocons et soie sans rien mouiller. Le contenu de l’aspirateur est ensuite évacué hors du logement.' },
        { t: 'Passer la vapeur sèche', x: 'La chaleur agit au contact, en laissant peu d’humidité. Avant un tapis ou un fauteuil, le technicien vérifie que la teinture tient. Ce procédé n’a pas d’effet durable : il doit couvrir tout le foyer.' },
        { t: 'Confier les textiles au froid', x: 'Pour la soie, la fourrure ou un lainage que l’on n’ose pas laver, le froid tue sans frotter ni déteindre. Il réclame un emballage étanche et des semaines de patience.' },
        { t: 'Cibler avec un insecticide', x: 'Quand les larves se sont dispersées, une application précise dans les fentes prolonge l’action du nettoyage. Elle est réservée à un technicien Certibiocide, qui vous indique quand réinvestir la pièce.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que vous gagnez à appeler notre société de désinsectisation au Blanc-Mesnil',
      items: [
        { t: 'Un nom sur l’insecte', x: 'Une photo, une réponse : pas de traitement de cuisine pour un problème de tapis.' },
        { t: 'Un tarif annoncé', x: 'Le prix vous est donné avant le déplacement. Il ne varie ni le soir ni le week-end.' },
        { t: 'Des recherches jusqu’au garage', x: 'Dans une ville où plus d’un tiers des habitants vit en maison, s’arrêter à la cuisine serait une erreur.' },
        { t: 'Du respect pour les matières', x: 'Laine teinte, bois clair, soie : la méthode se plie au support, pas l’inverse.' },
        { t: 'Un passage discret', x: 'Véhicule banalisé si vous le demandez. Avoir des mites n’est pas un signe de saleté.' },
        { t: 'Une trace écrite', x: 'Attestation pour le bailleur ou le syndic, consignes de rangement et garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite au Blanc-Mesnil : ce qui aide, ce qui complique',
      faire: [
        'Photographier l’insecte **en plein jour**, sur un fond uni.',
        'Mettre un spécimen de côté dans un **petit bocal fermé**.',
        'Isoler le **lainage troué** dans un sac étanche.',
        'Sortir du logement les **paquets filandreux**, bien noués.',
        'Dresser la liste des **réserves** : garage, abri, cave, combles.',
      ],
      eviter: [
        'Repeindre ou lessiver le plafond **avant** d’avoir trouvé le paquet.',
        'Vaporiser un aérosol **au-dessus des aliments**.',
        'Brosser un manteau atteint **dans la chambre**.',
        'Remplir de courses neuves un placard **encore suspect**.',
        'Descendre au garage le tapis que l’on **ne sait pas traiter**.',
      ],
      note: 'Des trous, des mues brunes et velues, mais pas de soie ? Il s’agit peut-être d’une autre larve : notre article sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement) vous aidera à trancher.',
    },
    tarifsIntro: 'Au Blanc-Mesnil, un traitement de mites se chiffre selon trois éléments : l’espèce, le nombre de pièces touchées et les matières à préserver. Une cuisine d’appartement et un pavillon avec garage et combles ne demandent pas le même temps.',
    garantie: {
      titre: 'Et si une aile cuivrée réapparaît ? Notre garantie au Blanc-Mesnil',
      paras: [
        'Dans les premières semaines, un papillon peut encore sortir d’un cocon passé inaperçu. Ce n’est pas une rechute. Relevez le jour, laissez le piège témoin à sa place et gardez vos denrées closes.',
        'Des larves fraîches, une nouvelle poudre colorée au pied d’un cintre, des captures qui augmentent : là, il faut nous prévenir. La garantie court **douze mois** et prévoit un nouveau passage si besoin. Elle repose sur une condition de bon sens, à savoir que les consignes de rangement remises par le technicien aient été suivies.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces du Blanc-Mesnil face aux mites',
      intro: 'Avec ses cinq zones d’activités recensées par Wikipédia, la ville compte des locaux où l’on stocke, prépare ou expose. Nous y travaillons sur devis, avec un compte rendu après chaque visite.',
      items: [
        { t: 'Restauration et boulangerie', x: 'La farine est le premier suspect, l’épice oubliée le second. Nous contrôlons les réserves et traitons le local, en accord avec le règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Stockage et logistique', x: 'Palettes de denrées sèches, cartons de textiles : inspection par zones, mise à l’écart des lots atteints, pièges à phéromones pour suivre l’évolution.' },
        { t: 'Spectacle et ateliers', x: 'Costumes de laine, feutre, plumes, cuir : un vestiaire de théâtre ou un atelier d’art réunit tout ce que la mite des vêtements recherche. Froid et vapeur sèche en priorité.' },
        { t: 'Bailleurs et syndics', x: 'Un logement libéré, une cave commune, un toit occupé par des nids : nous intervenons à votre demande et fournissons l’attestation pour votre dossier ([nos services aux professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Après le traitement, garder une maison sans mites : cinq réflexes pour les Blanc-Mesnilois',
      items: [
        { t: 'Voir à travers', x: 'Un bocal transparent à joint retient les larves et montre tout de suite un fil ou un grumeau. Un paquet opaque fait l’inverse.' },
        { t: 'Ne rien laisser au fond', x: 'Le sachet entamé passe devant. La farine grossière, celle que les mites préfèrent, s’achète en petite quantité.' },
        { t: 'Ranger propre', x: 'Lavage à chaud, nettoyage à sec ou sèche-linge avant la mise au repos d’un lainage, puis housse bien fermée.' },
        { t: 'Déranger l’ombre', x: 'Faire bouger les cintres, porter ce que l’on possède, aspirer sous les meubles : la mite des vêtements aime ce que l’on oublie.' },
        { t: 'Faire le point au garage', x: 'Croquettes et graines dans un contenant étanche, tapis lavé avant d’être roulé, vieux chapeaux triés.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Blanc-Mesnil (93150) : nous répondons tous les jours',
      paras: [
        'Des larves dans le lait en poudre, un costume attaqué à quelques jours d’une cérémonie, un sac de farine douteux avant l’ouverture : ces situations d’**urgence** se traitent par téléphone d’abord, pour isoler ce qui doit l’être, puis sur place.',
        'Composez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp, y compris le week-end. Un **exterminateur** vous indique les gestes immédiats, vous annonce le tarif du traitement et organise sa venue au Blanc-Mesnil depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie** du Blanc-Mesnil n’intervient pas pour des mites dans une cuisine ou une armoire privée. Locataire, tournez-vous vers votre **bailleur** ; copropriétaire, vers votre **syndic** si la source est commune. Les services municipaux d’hygiène sont à contacter lorsqu’un logement insalubre menace tout un immeuble.',
  },
}

export default fiche
