// Mites à Boulogne-Billancourt (25/12/2026). Angle : la ville des blanchisseurs, le linge rangé trop vite, la penderie avant la cuisine.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/boulogne-billancourt.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92012', 'Boulogne-Billancourt')
const WIKI_VILLE = wiki('Boulogne-Billancourt', 'quartiers, blanchisseurs, habitat, Trapèze, parcs')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un cardigan percé au coude, une couverture qui perd ses poils, ou bien des papillons qui tournent autour de la hotte : à Boulogne-Billancourt, les mites attaquent la garde-robe et le garde-manger. Montrez-nous l’insecte ou le trou en photo, nous vous disons lequel des deux problèmes vous avez et comment le régler.',
  societe: {
    titre: 'Société de désinsectisation à Boulogne-Billancourt (92100) : les mites, du dressing au garde-manger',
    paras: [
      'Le vieux Boulogne fut le quartier des **blanchisseurs** : on y lavait le linge et on l’étendait sur la plaine. L’histoire tombe bien, car la première défense contre la **mite des vêtements** tient en un mot, laver. Ses larves recherchent la laine qui a gardé une trace de transpiration, et elles la trouvent dans les lainages rangés « juste portés une fois ». Quand le lavage arrive trop tard, notre **société de désinsectisation** prend le relais à Boulogne-Billancourt.',
      'L’autre mite, celle des provisions, ne s’intéresse pas à vos pulls. Elle pond dans la semoule, les noix, le chocolat ou la nourriture du chat. Dans une commune où **96,6 %** des logements sont des appartements (Wikipédia), la cuisine et la chambre sont parfois à trois pas l’une de l’autre, et l’on accuse vite le même papillon. Or les deux espèces ne partagent rien, ni les goûts, ni les cachettes, ni le **traitement**.',
      'Nous venons de **Saint-Maurice** tous les jours de la semaine, y compris le soir et le dimanche, avec des techniciens titulaires du **Certibiocide**. Ils savent aussi reconnaître un coupable moins connu, l’anthrène, dont les larves poilues s’en prennent aux mêmes tissus : nous lui avons consacré une page, [anthrènes à Boulogne-Billancourt](/anthrenes/boulogne-billancourt).',
    ],
  },
  chiffres: [
    { valeur: '119 019', texte: 'Boulonnais sur 6,15 km², la commune la plus peuplée des Hauts-de-Seine : à chaque changement de saison, ce sont des milliers de penderies que l’on rouvre.', source: GEO },
    { valeur: '96,6 %', texte: 'des logements boulonnais sont des appartements : peu de greniers, mais des caves, des placards profonds et des tapis que l’on ne déplace pas.', source: WIKI_VILLE },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, déposés sur la laine, la soie ou la plume, là où les larves mangeront dès l’éclosion.', source: UKY_609 },
    { valeur: '−18 °C, 4 jours', texte: 'le séjour au congélateur conseillé pour un petit sac de graines suspect. Un pull, lui, en demande bien davantage.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Où vivent les mites à Boulogne-Billancourt : cinq types de logements, cinq recherches',
    intro: 'Six quartiers officiels, mais surtout des bâtiments de toutes les époques : maisons de blanchisseurs, immeubles haussmanniens, petites constructions ouvrières en brique, résidences des années 1930, tours et immeubles neufs. Chacun cache les larves à sa façon.',
    zones: [
      {
        nom: 'Parchamp et Albert-Kahn, le vieux Boulogne',
        texte: 'Autour de l’église **Notre-Dame** et de l’avenue Jean-Baptiste-Clément se trouve le cœur ancien de la ville. Les murs épais y côtoient des planchers à lames disjointes. Entre deux lames s’accumulent poussière, cheveux et fibres de laine, un repas suffisant pour quelques larves de **mite des vêtements** même quand l’armoire est impeccable. Nous passons l’embout fin de l’aspirateur dans ces rainures avant de toucher aux vêtements, puis nous soulevons les tapis par les bords.',
        photo: photoVille('boulogne-billancourt', 'notre-dame.jpg', 'La façade gothique de l’église Notre-Dame de Boulogne', 'L’église **Notre-Dame**, dans le vieux Boulogne : sous un parquet ancien, la poussière de laine entretient les larves de mites.', 'Thomon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Notre-Dame_de_Boulogne_Fa%C3%A7ade.jpg'),
      },
      {
        nom: 'Les Princes et Marmottan, côté bois',
        texte: 'Près du **bois de Boulogne**, hôtels particuliers et villas offrent ce qui manque ailleurs : des combles, des chambres d’amis, des malles. Une pièce ouverte trois fois par an, volets clos, avec un plaid et un fauteuil capitonné, réunit l’ombre et la tranquillité que cherche l’insecte. S’y ajoute parfois un **nid d’oiseau** abandonné sous la toiture, réserve de plumes citée par l’université du Kentucky. Notre **traitement** commence donc par les pièces où personne ne dort.',
        photo: photoVille('boulogne-billancourt', 'boulevard-d-auteuil.jpg', 'Hôtel particulier et grilles boulevard d’Auteuil à Boulogne-Billancourt', 'Le **boulevard d’Auteuil** : dans une grande maison, la chambre fermée est le premier endroit à inspecter contre les mites.', 'Bledard92', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_auteuil_boulogne_billancourt.JPG'),
      },
      {
        nom: 'Centre-Ville et Silly-Gallieni, au-dessus des commerces',
        texte: 'Le long de la **route de la Reine** et du boulevard Jean-Jaurès, on habite au-dessus d’un commerce et l’on fait ses courses à pied. Petits achats répétés, sachets entamés, placard haut que l’on n’atteint qu’avec un tabouret : la **mite alimentaire** aime ces étagères oubliées. Elle affectionne les farines grossières, les fruits secs, les épices. Nous vidons le placard du haut vers le bas, car les cocons sont au plafond et le paquet responsable en dessous.',
        photo: photoVille('boulogne-billancourt', 'route-de-la-reine.jpg', 'La route de la Reine, immeubles et commerces à Boulogne-Billancourt', 'La **route de la Reine** et ses commerces : un sachet entamé, posé trop haut pour être vu, peut infester toute une cuisine.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Boulogne-Billancourt_-_Cours_de_la_Reine_-_2.JPG'),
      },
      {
        nom: 'Le Trapèze et les Rives de Seine',
        texte: 'Les **74 hectares** des anciennes usines ont laissé place à des immeubles récents, des parcs et des cuisines ouvertes sur le séjour. Un logement neuf ne protège pas des mites : elles arrivent dans un carton de déménagement ou un sac de courses. Dans une cuisine ouverte, une larve partie chercher un endroit où se transformer peut finir derrière un cadre du salon ou dans un coffre de volet roulant. Nous élargissons la recherche aux murs du séjour, pas seulement aux meubles hauts.',
        photo: photoVille('boulogne-billancourt', 'parc-de-billancourt.jpg', 'Les pelouses et les plantations du parc de Billancourt', 'Le **parc de Billancourt**, au milieu des immeubles récents : dans une cuisine ouverte, les cocons de mites se cherchent aussi côté salon.', 'Thomon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_Billancourt.jpg'),
      },
      {
        nom: 'République, Point du Jour et les quais',
        texte: 'Grands ensembles, bureaux et immeubles tournés vers le fleuve : ici la **cave** compte autant que l’appartement. La plaine est basse, l’eau peu profonde, et l’on y descend quand même la valise de vêtements d’hiver ou le tapis dont on ne sait que faire. Un carton posé au sol, jamais rouvert, peut nourrir des larves pendant des mois. Avant de remonter quoi que ce soit, nous examinons les affaires sur place et nous séparons ce qui est sain de ce qui ne l’est plus.',
        photo: photoVille('boulogne-billancourt', 'quai-de-stalingrad.jpg', 'Immeubles du quai de Stalingrad au bord de la Seine à Boulogne-Billancourt', 'Le **quai de Stalingrad** : une valise de lainages oubliée à la cave suffit à ramener des mites dans l’appartement.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulogne-Billancourt_(92)_Quai_de_Stalingrad_214.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite avez-vous à Boulogne-Billancourt ? Comparez en quatre images',
    intro: 'Ne jugez pas à la taille, trompeuse, mais à la couleur et au comportement. L’une vole autour des lampes de la cuisine, l’autre s’enfuit dès que l’on allume. Si l’image ne tranche pas, envoyez la vôtre par WhatsApp : nous répondons sans frais.',
    items: [
      {
        nom: 'La mite alimentaire vivante, bicolore',
        texte: 'Deux teintes sur une même aile : du **gris clair** près de la tête, du **cuivre** vers l’arrière. On la voit posée sur un carrelage, un abat-jour, une porte de placard. Le nom savant est **Plodia interpunctella**, le nom français pyrale des fruits secs. Elle ne grignote rien elle-même, mais ses œufs éclosent en **2 à 14 jours** au contact de la nourriture.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et ses ailes en deux teintes : au mur d’une cuisine boulonnaise, elle signale un paquet infesté tout proche.' },
      },
      {
        nom: 'La mite alimentaire retrouvée morte',
        texte: 'Dans une goulotte d’éclairage, sur le dessus d’un meuble, au fond d’un saladier : les adultes meurent là où ils se posent. La **bande claire** reste lisible même quand les écailles sont tombées. Un seul cadavre ne dit pas grand-chose ; cinq ou six au même endroit indiquent une infestation déjà ancienne, puisque leur nombre augmente avec le temps.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale des fruits secs** morte, vue de près : comptez-les, leur nombre renseigne sur l’âge de l’infestation.' },
      },
      {
        nom: 'La mite des vêtements, dorée et fuyante',
        texte: 'Une paillette **blond doré** de 7 à 10 mm qui se faufile dans un pli : c’est tout ce que vous verrez, une seconde ou deux. **Tineola bisselliella** déteste la lumière. L’adulte n’a pas de quoi manger, seules les larves, **blanc crème** et longues d’environ 1,3 cm au plus, percent vos lainages. En trouver une dans l’entrée doit vous mener au placard à manteaux.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, d’un doré uniforme : elle court se cacher quand on ouvre la penderie.' },
      },
      {
        nom: 'Ce qu’elle laisse sur un lainage',
        texte: 'Le trou n’est qu’un des signes. Regardez aussi les **fourreaux de soie** collés à l’étoffe, les poils coupés court par plaques et les grains minuscules teintés comme le tissu : un pull bleu donne des crottes bleues. Commencez par le dessous du col, l’intérieur des poignets et les coutures d’épaule. Des peaux velues sans aucun fil orientent plutôt vers l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **laine attaquée par les larves** : les grains sombres dans la trame sont des crottes de mites, pas de la poussière.' },
      },
    ],
  },
  local: {
    titre: 'Du pull rangé trop vite au paquet oublié : comment les mites s’installent chez les Boulonnais',
    paras: [
      'Tout part d’un geste banal. En avril, on plie les lainages et on les glisse sur l’étagère du haut, sans les laver parce qu’ils semblent propres. Pour une larve, ils ne le sont pas : la **sueur** et les traces de repas les rendent attirants. La penderie reste fermée jusqu’à l’automne, personne ne remue les cintres, et le cycle de l’insecte, qui peut aller **d’un mois à deux ans**, se déroule en silence. À l’inverse, un vêtement que l’on porte chaque semaine est rarement atteint.',
      'Les appartements boulonnais ajoutent une contrainte, la **place**. Faute de grenier, les affaires d’hiver passent sous le lit, au-dessus d’une armoire, dans un box ou une cave. On y met aussi le tapis de la grand-mère, le sac de couchage en plumes, le chapeau de feutre. Chacun de ces objets suffit à entretenir une petite colonie qui fournit ensuite la chambre en papillons. Un **traitement** de la penderie qui ignore ces réserves, c’est éponger le sol sans fermer le robinet.',
      'Côté cuisine, le mécanisme est différent. La mite entre dans un aliment déjà contaminé, puis elle passe au paquet voisin. Les larves mûres abandonnent la nourriture pour **grimper** dans l’angle du mur et du plafond, où elles filent leur cocon. Voilà pourquoi des habitants jettent la farine, nettoient, et voient quand même éclore des adultes deux semaines plus tard : la génération suivante était déjà au-dessus de leur tête.',
      'Un dernier piège guette les immeubles bien chauffés : on compte sur l’hiver pour faire le ménage. Or, la pyrale peut donner des papillons toute l’année dès que la pièce approche **20 °C**. Le froid de la rue n’y change rien, celui du congélateur si. Et la seule solution pour **se débarrasser des mites** reste de trouver ce qu’elles mangent, chez vous, dans vos réserves ou à la cave.',
    ],
  },
  intervention: {
    titre: 'Intervention contre les mites à Boulogne-Billancourt (92100) : comment nous procédons',
    etapes: [
      { t: 'Vous photographiez, nous chiffrons', x: 'Le papillon, le trou ou les fils suffisent. Nous nommons l’insecte et nous fixons le montant avec vous : à partir de **120 € TTC** pour une cuisine ou une penderie, sur devis pour l’appartement entier ou un local d’activité. Tout est expliqué sur la page [prix du traitement anti-mites](/tarifs/mites).' },
      { t: 'Nous remontons la piste', x: 'Le technicien part du dégât et s’en éloigne en cercles : l’étagère, le meuble, la pièce, puis les réserves. Il retourne les tapis, sonde les rainures du parquet, ouvre les boîtes de thé, demande ce qui dort à la cave. Vous savez, avant tout traitement, ce qui se garde et ce qui se jette.' },
      { t: 'Nous traitons support par support', x: 'L’aspirateur retire larves et cocons. La **vapeur sèche** prend le relais sur les tapis, les fauteuils et les étagères qui la tolèrent. Les textiles fragiles vont au **froid**. Un **insecticide** réservé aux professionnels complète, dans les fentes uniquement, loin des denrées, du linge et de la literie.' },
      { t: 'Nous vérifions que tout s’arrête', x: 'Un piège à phéromones reste en place : s’il ne capture plus de mâles, c’est bon signe. Vous gardez une fiche de conseils et, si vous en avez besoin, une attestation pour votre syndic ou votre bailleur. En cas de reprise dans l’année, la **garantie** joue.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Boulogne-Billancourt (92100) : cinq scènes de la vie courante',
    cas: [
      { t: 'La valise d’hiver remontée de la cave', x: 'Imaginons une valise ouverte en novembre sur le lit, et trois petites larves dans la doublure d’un bonnet. Il faut la refermer tout de suite, ne rien poser dans l’armoire et isoler le tout. Nous trions pièce par pièce, puis nous contrôlons la chambre où elle a été ouverte et la cave d’où elle vient.' },
      { t: 'Le parquet ancien qui nourrit les larves', x: 'Situation type d’un immeuble d’avant-guerre : aucun lainage dans la pièce, mais des mites chaque printemps. Les larves vivent des poils et fibres tombés entre les lames et sous les plinthes. Aspiration longue, vapeur le long des murs, insecticide ciblé dans les joints : c’est le sol que l’on soigne, pas l’armoire.' },
      { t: 'La cuisine ouverte sur le séjour', x: 'Les papillons se posent sur l’écran de télévision et l’on croit à un insecte venu du balcon. En suivant les cocons, on arrive au buffet où sont gardés les fruits secs de l’apéritif. Un seul bocal mal vissé explique la scène. Le buffet est vidé, les angles du plafond traités, le piège posé.' },
      { t: 'Le tapis de laine de la chambre d’enfant', x: 'Un bord rongé contre le mur, derrière le coffre à jouets. Les parents veulent éviter tout produit au sol : nous aspirons l’envers, nous passons la vapeur sèche si les couleurs tiennent et nous déplaçons le coffre. L’enfant retrouve sa chambre dès que le tapis est sec.' },
      { t: 'Le placard à manteaux d’un cabinet', x: 'Un vestiaire d’entreprise, des manteaux accrochés toute la journée, une écharpe oubliée depuis deux hivers : elle est devenue le garde-manger des larves. Nous traitons le vestiaire hors des heures de bureau, puis, une fois le traitement terminé, nous proposons une règle simple : vider les objets trouvés à la fin de chaque saison.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location ou en copropriété à Boulogne-Billancourt : à qui revient la dépense ?',
    paras: [
      'Le principe se comprend vite : ce qui vient de vos affaires est pour vous. Une penderie infestée après des années d’occupation, une farine rapportée du magasin, un tapis acheté d’occasion, tout cela est lié à votre usage du logement et le **locataire** prend le traitement en charge.',
      'Ce qui existait avant vous est pour le **propriétaire**. L’article 6 de la loi du 6 juillet 1989 lui impose de louer un logement exempt de nuisibles et de parasites, et service-public.fr rappelle ce critère parmi ceux du logement décent. En cas de découverte à l’entrée dans les lieux, faites-la inscrire sur l’état des lieux ou signalez-la par courrier, clichés à l’appui, sans laisser passer les semaines.',
      'Quant aux **parties communes**, le syndic s’en occupe : couloir de caves où traînent des tapis abandonnés, nid sous la couverture, local à vélos encombré de vieux textiles. Le coût de la désinsectisation de ces espaces figure parmi les charges récupérables. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend les situations une par une.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour des mites à Boulogne-Billancourt ?', a: 'Comptez **120 € TTC** au départ pour une pièce, dressing ou cuisine. Un logement complet, une maison des Princes ou un commerce demandent un devis, toujours gratuit. Le [détail des tarifs](/tarifs/mites) explique ce qui fait varier la somme.' },
    { q: 'Un pull troué suffit-il à prouver la présence de mites ?', a: 'Pas à lui seul : une fermeture éclair ou une ceinture trouent aussi une maille. Cherchez des fils de soie, des grains de la couleur du tissu ou des zones rasées. Deux vêtements percés au même endroit de l’étagère, en revanche, ne laissent guère de doute.' },
    { q: 'Mon parquet du vieux Boulogne a des fentes : les mites peuvent-elles y vivre ?', a: 'Oui, les larves de la mite des vêtements profitent des poils et des fibres tombés entre les lames. L’aspirateur à embout plat est votre meilleur allié au quotidien. Si des papillons dorés réapparaissent malgré tout, nous traitons les joints et le dessous des plinthes.' },
    { q: 'J’ai emménagé dans un immeuble récent du Trapèze et j’ai déjà des mites : est-ce normal ?', a: 'C’est surprenant, mais logique. Un bâtiment neuf n’a pas de mites, vos cartons peuvent en avoir. Reprenez la liste de ce qui a voyagé : provisions sèches, laines, tapis, coussins de plumes. Le foyer se trouve presque à coup sûr dans l’une de ces boîtes.' },
    { q: 'Ma cave près des quais est humide : est-ce que cela attire les mites ?', a: 'L’humidité n’est pas la cause, la laine l’est. Ce qui convient aux larves, c’est l’obscurité et l’absence de dérangement. Gardez en bas les objets qui ne se mangent pas, et remontez tapis, couvertures et vêtements de laine dans des housses bien closes.' },
    { q: 'Le bois de Boulogne tout proche apporte-t-il des mites dans les maisons ?', a: 'Les papillons des arbres ne s’intéressent ni à vos pulls ni à votre riz. Le lien possible est indirect : un nid d’oiseau abandonné sous le toit contient des plumes, que les larves de la mite des vêtements consomment. Faites vérifier les combles si votre maison borde le bois.' },
    { q: 'Mes manteaux sont dans un placard d’entrée boulonnais minuscule : comment les protéger ?', a: 'Espacez-les, brossez-les à l’extérieur et videz le placard une fois par saison. Tout manteau qui passera l’été doit être nettoyé puis mis sous housse zippée. Le désordre au sol, sacs et écharpes, est à surveiller avant même les cintres.' },
    { q: 'Je tiens une boutique de vêtements à Boulogne : que faire d’un lot suspect ?', a: 'Sortez-le de la réserve dans des sacs fermés et bloquez sa mise en rayon. Nous examinons ensuite portants, cabines et moquette, puis nous intervenons en dehors de l’ouverture. Prévenez aussi votre fournisseur, avec des photos datées.' },
    { q: 'Que faire d’un dressing entier quand un seul vêtement est mangé ?', a: 'Tout sortir, oui, mais méthodiquement. Lavage à la température maximale de l’étiquette, pressing pour ce qui ne va pas à l’eau, sèche-linge quand la fibre le permet. Pendant ce temps, aspirez les angles, les rails et le dessus du meuble, puis attendez notre passage avant de tout remettre.' },
    { q: 'Les mites des vêtements mangent-elles la couette et les oreillers ?', a: 'Elles peuvent s’attaquer au duvet et aux plumes, surtout dans une couette de réserve pliée au fond d’un placard. Celle qui sert chaque nuit est moins exposée. Nous ne pulvérisons aucun produit sur la literie : c’est le lavage, le séchage ou le froid qui la traite.' },
    { q: 'Comment les mites sont-elles entrées dans ma farine neuve ?', a: 'Soit le paquet était touché avant l’achat, soit une larve voisine l’a rejoint chez vous. Le carton et le papier ne font pas barrage. Versez désormais vos poudres et vos graines dans du verre à fermeture hermétique dès que vous rentrez.' },
    { q: 'Que puis-je conserver après avoir trouvé des larves dans un placard ?', a: 'Les boîtes de conserve, les bouteilles et les bocaux à joint intact. Pour les autres produits, ouvrez, versez dans une assiette claire et regardez. Fils, grumeaux ou petits vers : dehors. Un sachet sain mais fin mérite quatre jours à −18 °C avant de revenir en rayon.' },
    { q: 'Les larves du plafond vont-elles redescendre dans mes placards ?', a: 'Non, elles sont montées pour se transformer. Mais les papillons qui sortiront de leurs cocons iront pondre plus bas. Retirez-les à l’aspirateur, sans oublier le dessus des meubles hauts, et cherchez le paquet d’où elles viennent.' },
    { q: 'Peut-on tomber malade à cause des mites ?', a: 'Ni l’une ni l’autre ne pique et on ne leur connaît aucune maladie transmise. Les fibres et déchets laissés par la mite des vêtements peuvent en revanche provoquer des **allergies** chez certaines personnes. Un médecin est la bonne personne à consulter si vous toussez ou si la peau vous démange.' },
    { q: 'J’ai des piqûres et des trous dans mes pulls : est-ce la même bête ?', a: 'Non. Deux insectes différents, donc deux recherches. Pour les piqûres nocturnes, regardez du côté du lit avec notre page [punaises de lit à Boulogne-Billancourt](/punaises-de-lit/boulogne-billancourt) ; si elles sont aux chevilles, pensez aux [puces](/puces/boulogne-billancourt).' },
    { q: 'Les blocs de cèdre protègent-ils une penderie ?', a: 'Très peu : l’université du Kentucky juge le cèdre rarement efficace. Et une odeur, même forte, ne tue pas des larves déjà à table. Méfiez-vous aussi des vieilles boules au paradichlorobenzène, substance interdite comme biocide en Europe depuis 2008.' },
    { q: 'Mettre un pull au congélateur, est-ce une bonne idée ?', a: 'Oui, si l’on est patient : deux semaines au minimum, entre −18 et −20 °C, dans un sac étanche. C’est un traitement du pull, pas de la pièce. Remis dans une armoire où vivent encore des larves, il sera de nouveau troué.' },
    { q: 'Faut-il quitter l’appartement pendant le traitement contre les mites ?', a: 'Pour l’aspiration, la vapeur ou le froid, non. Si un insecticide est appliqué dans les fentes, le technicien vous indique la pièce à laisser fermée, la durée et l’aération à prévoir. Prévenez-nous si un bébé, une femme enceinte, un aquarium ou un oiseau vivent au foyer.' },
    { q: 'Desservez-vous aussi les communes autour de Boulogne-Billancourt ?', a: 'Oui, de l’autre côté des ponts comme du périphérique : nous avons des pages pour les [mites à Issy-les-Moulineaux](/mites/issy-les-moulineaux), à [Meudon](/mites/meudon), à [Sèvres](/mites/sevres), à [Saint-Cloud](/mites/saint-cloud) et dans le [16e arrondissement de Paris](/mites/paris-16).' },
    { q: 'Comment prendre rendez-vous avec un technicien ?', a: 'Un message WhatsApp avec vos photos ou un appel au **07 68 07 72 19**. Indiquez l’étage, le nombre de pièces, les matières touchées et vos disponibilités. Nous proposons un créneau en semaine, le soir ou le week-end, au même tarif.' },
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
      titre: 'Mites à Boulogne-Billancourt (92100) : ce qu’il faut retenir avant d’appeler',
      points: [
        '**Laine, soie, plumes** : c’est la mite des vêtements. **Farine, noix, croquettes** : c’est la mite alimentaire.',
        '**Un lainage porté puis rangé** sans lavage attire les larves : c’est là que naissent les trous.',
        '**Cave, dessous de lit, haut d’armoire** : les réserves se contrôlent en même temps que la penderie.',
        '**À partir de 120 € TTC** la pièce, devis gratuit pour le reste ([voir les prix](/tarifs/mites)).',
        '**Quatre moyens de traitement** : aspirer, chauffer à la vapeur, refroidir, traiter les fentes.',
        '**Techniciens Certibiocide**, attestation sur demande, garantie d’un an.',
        '**Urgence** le soir ou le dimanche : même numéro, même tarif.',
      ],
    },
    barometre: 'Les chiffres de cette page viennent de l’Insee, d’universités et d’encyclopédies, tous cités plus bas. Pour approfondir le sujet qui touche les armoires boulonnaises, voyez [origine et traitement des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Papillon trop abîmé pour être reconnu ? L’outil [identifier un nuisible](/identifier-nuisible) vous guide par la forme, la couleur et le lieu de la découverte.',
    methodes: {
      titre: 'Quel traitement anti-mites choisir selon ce qui est touché ?',
      intro: 'Un manteau en cachemire, un parquet et une boîte de semoule n’acceptent pas les mêmes gestes. Voici ce que nous utilisons, et pour quoi.',
      items: [
        { t: 'Pour les sols et les tapis : l’aspiration', x: 'Lente, avec un embout étroit, sur l’endroit et sur l’envers. Elle enlève les œufs, les fourreaux et la poussière dont vivent les larves. Le sac est fermé et jeté dehors dans la foulée.' },
        { t: 'Pour les fauteuils et les étagères : la vapeur sèche', x: 'La chaleur atteint les coutures et les joints sans détremper le tissu. Nous faisons d’abord un essai sur un coin caché. Son action s’arrête quand la surface refroidit, il faut donc passer partout.' },
        { t: 'Pour les pièces délicates : le froid', x: 'Cachemire, soie, fourrure et objets en plumes supportent mieux un long séjour à basse température qu’un lavage chaud. Le sac doit être étanche et ne s’ouvre qu’une fois revenu à température de la pièce.' },
        { t: 'Pour les fentes : l’insecticide professionnel', x: 'Quelques points précis, derrière une plinthe, sous un meuble fixe, dans un joint de parquet. Il ne touche ni vêtement, ni matelas, ni nourriture, et n’est pas utilisé quand les autres moyens suffisent.' },
        { t: 'Pour le suivi : les pièges à phéromones', x: 'Leur odeur attire les mâles d’une espèce précise. On les lit comme un compteur : la courbe des captures doit baisser. Seuls, ils ne mettent pas fin à une infestation.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Boulogne-Billancourt : six raisons de nous appeler',
      items: [
        { t: 'Nous regardons les tissus de près', x: 'Une loupe, une lampe rasante, et l’on distingue un accroc, une attaque de mite ou d’anthrène.' },
        { t: 'Nous annonçons le montant', x: 'Il est fixé d’après vos photos et reste le même un samedi soir ou un lundi matin.' },
        { t: 'Nous pensons aux réserves', x: 'Box, cave, chambre d’amis, dessus d’armoire : la liste est faite avec vous dès le téléphone.' },
        { t: 'Nous respectons vos affaires', x: 'Le traitement de chaque pièce fragile est discuté avec vous. Rien n’est jeté sans votre accord.' },
        { t: 'Nous restons discrets', x: 'Dites-le nous et nous venons avec un véhicule banalisé, sans rien afficher dans la rue.' },
        { t: 'Nous laissons une trace écrite', x: 'Espèce, pièces traitées, conseils : un document utile à un bailleur, à un syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Boulogne-Billancourt : ce qui aide, ce qui complique',
      faire: [
        'Fermer la **porte de la penderie** ou du placard concerné et ne plus y puiser.',
        'Mettre chaque lainage douteux dans **son propre sac**.',
        'Dresser la liste des **réserves** : cave, box, dessous de lit, malles.',
        'Garder un **insecte ou une larve** dans un petit pot transparent.',
        'Dégager les **bords de tapis** et le pied des murs.',
      ],
      eviter: [
        'Déplacer les vêtements atteints dans la **penderie d’une autre chambre**.',
        'Asperger un pull ou un matelas avec un **aérosol**.',
        'Donner un sac de lainages **sans l’avoir contrôlé**.',
        'Passer l’éponge sur les cocons au lieu de les **aspirer**.',
        'Compter sur un **sachet parfumé** pour régler une infestation.',
      ],
      note: 'Aucun papillon, mais des petites chenilles poilues sous le tapis ? Lisez [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement), le remède n’est pas tout à fait le même.',
    },
    tarifsIntro: 'Pour un studio du Point du Jour comme pour une villa proche du bois, le calcul part de la même base : une pièce, un insecte, un prix. Ce sont les pièces ajoutées et les textiles fragiles qui modifient le devis.',
    garantie: {
      titre: 'Et si les mites reviennent à Boulogne-Billancourt ? Un an de garantie',
      paras: [
        'Il faut distinguer deux choses. Un ou deux papillons dans le mois qui suit sortent de cocons déjà formés : c’est attendu. De nouvelles larves dans un pull lavé ou un bocal neuf, non : il reste un foyer quelque part.',
        'Dans ce second cas, un message suffit et nous reprenons la recherche là où elle s’était arrêtée, avec un traitement supplémentaire si besoin. Nous vous demandons une chose en échange : des denrées sous verre, des lainages propres avant l’été, et un signalement rapide plutôt qu’une découverte à la saison suivante.',
      ],
    },
    pros: {
      titre: 'Bureaux, boutiques et restaurants de Boulogne-Billancourt face aux mites',
      intro: 'La ville est l’un des grands pôles d’emploi de l’ouest parisien. Nous travaillons avant l’ouverture ou après la fermeture, avec un rapport à chaque visite ([offre pour les professionnels](/professionnels)).',
      items: [
        { t: 'Sièges et espaces de travail', x: 'Moquettes de laine, fauteuils, vestiaires, coin café avec ses biscuits et ses thés : les deux espèces peuvent cohabiter sur un même plateau.' },
        { t: 'Restaurants et traiteurs', x: 'Le règlement européen n° 852/2004 demande des procédures contre les nuisibles. Nous contrôlons la réserve sèche, les joints et les angles, et nous consignons chaque traitement.' },
        { t: 'Prêt-à-porter et pressing', x: 'Une pièce infestée déposée par un client peut contaminer un portant. Inspection de l’accueil, du stock et des housses, isolement des articles douteux.' },
        { t: 'Studios, scènes et costumes', x: 'Costumes, tentures et accessoires en plumes dorment longtemps entre deux usages. Nous établissons un ordre de priorité, puis traitons par lots.' },
      ],
    },
    prevention: {
      titre: 'Garder des armoires sans mites à Boulogne-Billancourt : la routine des blanchisseurs',
      items: [
        { t: 'Laver avant la belle saison', x: 'Tout ce qui est en laine passe à l’eau ou au pressing avant d’être rangé, même porté une heure.' },
        { t: 'Fermer pour de vrai', x: 'Une housse zippée ou une boîte à joint, pas un carton replié. L’étanchéité fait la différence.' },
        { t: 'Remuer le linge qui dort', x: 'Une fois par trimestre, dépliez les plaids, aérez les couettes de réserve, inversez les piles.' },
        { t: 'Contrôler l’occasion', x: 'Tapis chiné, manteau de seconde main : inspection des coutures et nettoyage avant l’entrée dans la chambre.' },
        { t: 'Acheter moins de sec à la fois', x: 'De petites quantités de farine et de fruits secs, versées dans des bocaux, laissent peu de place à la mite alimentaire.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Boulogne-Billancourt (92100) : qui appeler, que dire',
      paras: [
        'Un costume pour une cérémonie, un arrivage de laine en boutique, des vers dans la boîte à goûter : certaines découvertes ne supportent pas d’attendre. Nous traitons ces **urgences** 7 jours sur 7, week-ends et soirées au tarif habituel.',
        'Composez le **07 68 07 72 19**. En quelques questions, votre **exterminateur** détermine l’espèce, vous dit quel placard fermer et fixe le rendez-vous. L’équipe part de Saint-Maurice avec le matériel adapté à la laine, à la cuisine ou aux deux.',
      ],
    },
    mairieNote: 'La **mairie** de Boulogne-Billancourt n’intervient pas dans une armoire ou un placard privé. Écrivez d’abord à votre **bailleur** ou à votre **syndic**. Si un logement voisin très dégradé alimente les insectes de tout l’immeuble et que personne ne bouge, saisissez alors le service d’hygiène.',
  },
}

export default fiche
