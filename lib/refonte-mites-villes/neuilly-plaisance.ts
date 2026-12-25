// Mites à Neuilly-Plaisance (25/12/2026). Angle : le hors-champ. Dans la ville du cinéma La Fauvette, le papillon n’est qu’un figurant ; l’action (la larve, le foyer) se joue hors de l’écran, et l’on tourne la caméra.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/neuilly-plaisance.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93049', 'Neuilly-Plaisance')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un papillon traverse la cuisine : c’est un figurant. Le personnage principal, une larve, mange hors-champ, dans un paquet ou sous un tapis. À Neuilly-Plaisance, nous tournons la caméra vers ce que vous ne voyez pas, nous identifions la mite sur photo, puis nous traitons le vrai décor du film.',
  societe: {
    titre: 'Société de désinsectisation à Neuilly-Plaisance (93360) : les mites se jouent hors-champ',
    paras: [
      'Neuilly-Plaisance a son cinéma, **La Fauvette**, avec sa façade de meulière et son horloge. Empruntons-lui une idée : au cinéma, le hors-champ désigne ce qui se passe sans être montré. Une infestation de mites fonctionne ainsi. À l’écran, un papillon. Hors de l’écran, des larves dans un sachet de noix, ou dans la doublure d’un manteau. Notre **société de désinsectisation** travaille presque uniquement de ce côté-là.',
      'Il y a en réalité deux films, et ils n’ont pas le même décor. La **mite alimentaire** se joue en cuisine, avec des céréales, du chocolat ou des croquettes. La **mite des vêtements** se joue dans l’armoire et sous les tapis, avec de la laine, de la soie, des plumes, du cuir. Vider le garde-manger quand le pull est troué revient à se tromper de salle.',
      'La ville offre des décors variés : d’après Wikipédia, **38,1 %** de ses logements sont des maisons et **60 %** des appartements, étagés entre le plateau d’Avron et la Marne. Nos techniciens **Certibiocide** partent de **Saint-Maurice**, tous les jours de la semaine, y compris le soir et le dimanche. Si vos nuits sont troublées par des piqûres, l’acteur est un autre insecte : lisez [punaises de lit à Neuilly-Plaisance](/punaises-de-lit/neuilly-plaisance).',
    ],
  },
  chiffres: [
    { valeur: '21 941', texte: 'habitants à Neuilly-Plaisance sur 3,41 km² : des pavillons à combles et des appartements où les placards se suivent.', source: GEO },
    { valeur: '38,1 %', texte: 'des logements de la commune sont des maisons : des garages, des greniers et des abris à filmer avant la cuisine.', source: wiki('Neuilly-Plaisance', 'habitat et logement') },
    { valeur: '12 à 14 mm', texte: 'pour la larve de la mite alimentaire, blanc sale à rosée : la vedette que l’on aperçoit seulement quand elle grimpe au mur.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements : une seule invitée, et toute une distribution de larves dans l’armoire.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Neuilly-Plaisance : cinq décors, cinq endroits où tourner la caméra',
    intro: 'Un cinéaste repère ses lieux avant de tourner, un technicien aussi. Du sommet du plateau, à **117 mètres**, jusqu’au bord de l’eau, à **37 mètres**, le logement change, et avec lui la cachette probable. Voici ce que chaque secteur nous amène à regarder en premier.',
    zones: [
      {
        nom: 'Le centre, autour de l’avenue Victor-Hugo',
        texte: 'Maisons de ville, petits immeubles et commerces se partagent le centre, avec des caves et des arrière-cours. Dans ce décor serré, le papillon peut appartenir à votre cuisine, à celle du voisin ou à la réserve du rez-de-chaussée. Nous commençons par un plan serré sur vos propres paquets, joints et rabats compris. S’ils sont nets, nous élargissons : cave, gaine, palier. La réserve d’un restaurant se visite avec son exploitant, en dehors du service.',
        photo: photoVille('neuilly-plaisance', 'fauvette.jpg', 'Le cinéma La Fauvette, dans le centre de Neuilly-Plaisance, et sa façade de meulière', 'Le cinéma **La Fauvette** : comme à l’écran, le papillon que l’on voit ne raconte que la moitié de l’histoire, la larve est hors-champ.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Fauvette_-_Neuilly-Plaisance_(FR93)_-_2023-03-16_-_1.jpg'),
      },
      {
        nom: 'Le plateau d’Avron et ses pavillons',
        texte: 'Le plateau aligne des maisons, donc des combles. Un **nid d’oiseau abandonné** sous les tuiles nourrit les larves de la mite des vêtements, d’après l’université du Kentucky ; elles peuvent ensuite gagner une chambre mansardée. Personne ne pense à lever les yeux quand un pull est troué. Sur le plateau, notre inspection inclut donc le dessous du toit chaque fois qu’une trappe le permet, avant de conclure que la penderie est seule en cause.',
        photo: photoVille('neuilly-plaisance', 'chateau-eau.jpg', 'La coupe de béton du château d’eau qui domine le plateau d’Avron', 'Le **château d’eau du plateau d’Avron** : dans les maisons d’alentour, un vieux nid sous la toiture peut alimenter des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Eau_Plateau_Avron_Neuilly_Plaisance_1.jpg'),
      },
      {
        nom: 'Les Renouillères, le grand ensemble des années 1960',
        texte: 'Aussi appelée cité des Cahouettes, la **cité des Renouillères** est le seul grand ensemble HLM de la commune, selon Wikipédia. Dans un immeuble de ce type, les logements se superposent, et deux cuisines peuvent se renvoyer des papillons. Nous traitons l’appartement qui nous appelle, puis nous indiquons au locataire ce qui mérite d’être signalé au bailleur : une cave encombrée, un local commun, un palier où d’autres habitants voient les mêmes insectes.',
        photo: photoVille('neuilly-plaisance', 'chemin-cahouettes.jpg', 'Un muret de brique et des photinias rouges le long du chemin des Cahouettes', 'Le **chemin des Cahouettes** : en maison comme en immeuble, un paquet ouvert à l’étage d’en dessous peut envoyer des papillons chez vous.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Cahouettes_-_Neuilly-Plaisance_(FR93)_-_2021-03-29_-_1.jpg'),
      },
      {
        nom: 'La voie Lamarque et les coteaux',
        texte: 'Cette coulée verte piétonne suit d’anciens rails, posés du temps où l’on exploitait le **gypse** entre les carrières et la Marne. Les propriétés en pente qui l’entourent ont des jardins, parfois un abri ou un sous-sol enterré d’un seul côté. Un sac de **graines pour oiseaux** ou de croquettes rangé là, à moitié plein, est une scène à ne pas couper au montage : c’est l’un des foyers possibles de la mite alimentaire, même si les papillons finissent au salon.',
        photo: photoVille('neuilly-plaisance', 'voie-lamarque.jpg', 'Un ancien rail affleure entre les pavés de la voie Lamarque, entre deux haies', 'La **voie Lamarque** et son rail oublié : un sac de graines laissé dans un abri de jardin s’oublie tout aussi bien, et les mites s’y installent.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Lamarque_@_Neuilly-Plaisance_01.jpg'),
      },
      {
        nom: 'La gare du RER A, la Maltournée et la Marne',
        texte: 'En bas de la ville, le viaduc du RER, l’ancien dépôt de tramway de la **Maltournée** et les berges composent un secteur mêlé. Si vous venez d’y emménager, pensez aux objets qui ont voyagé avec vous : tapis de seconde main, plaid de laine, cartons de cuisine jamais rouverts. Une larve voyage très bien dans un carton. Nous vous demandons ce qui est arrivé en dernier dans le logement, et c’est par là que démarre la visite.',
        photo: photoVille('neuilly-plaisance', 'gare.jpg', 'La gare de Neuilly-Plaisance sous le viaduc du RER A', 'La **gare du RER A** : après un emménagement, les cartons et les tapis qui arrivent peuvent apporter des larves de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_RER_Neuilly_Plaisance_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelles mites à Neuilly-Plaisance ? Portrait des acteurs, dans l’ordre d’apparition',
    intro: 'Deux espèces, quatre images. Regardez l’aile, puis le décor où l’insecte a été surpris. Si le doute persiste, une photo envoyée sur WhatsApp suffit pour que nous donnions un nom à votre visiteur, sans frais.',
    items: [
      {
        nom: 'Le figurant : le papillon de cuisine',
        texte: 'On ne voit que lui, et il ne fait presque rien. La **pyrale des fruits secs** adulte porte un costume en deux tons, **gris clair** à la base et **cuivre** à l’extrémité des ailes. Son unique rôle est de se reproduire : la femelle laisse **100 à 300 œufs** près d’une denrée. L’écraser soulage, mais l’histoire continue sans lui.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** au repos : un costume bicolore, gris puis cuivre, que l’on repère sur un mur de cuisine.' },
      },
      {
        nom: 'La silhouette retrouvée au fond du placard',
        texte: 'Sec, parfois sans une aile, ce papillon mort raconte une scène déjà jouée. Le contraste entre les deux moitiés de l’aile se lit encore. Autour de lui, cherchez les accessoires laissés par les larves : une **toile de soie** sur la semoule, des grains agglomérés, un cocon dans l’angle d’une étagère. Plus il y en a, plus l’infestation est ancienne.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** vue de près : le contraste de l’aile reste lisible et oriente vers les denrées du placard.' },
      },
      {
        nom: 'L’acteur qui fuit les projecteurs',
        texte: 'La **mite des vêtements** déteste la lumière. Dorée, longue de **7 à 10 mm**, elle file dans un pli dès que l’on allume, ce qui explique qu’on la remarque si tard. L’adulte ne mange rien. Vous l’avez vue courir sur un manteau, sans jamais la croiser autour d’une lampe ? Ce comportement vaut presque une signature.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : elle quitte la scène dès que l’armoire s’ouvre.' },
      },
      {
        nom: 'La scène de crime, sur la laine',
        texte: 'Surface rasée, trou au bord flou, **étuis de soie** et grains minuscules teintés comme l’étoffe : les larves sont passées par là. Elles préfèrent un col, un revers ou une couture marqués par la transpiration. Les vêtements que vous mettez régulièrement leur échappent en général. Une peau velue abandonnée, sans aucune soie, désigne plutôt l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine attaquée** : les grains sombres sont les crottes des larves, preuve d’une scène jouée sans témoin.' },
      },
    ],
  },
  local: {
    titre: 'D’où viennent les mites dans une maison ou un appartement nocéen',
    paras: [
      'Premier scénario : **le paquet déjà habité**. La mite alimentaire entre dans un sachet avant l’achat ou chez vous, sans laisser de trace visible à l’extérieur. Farines grossières, fruits secs, cacao, lait en poudre, thé, épices, tout lui convient. L’œuf éclot en **2 à 14 jours**. Le générique défile alors que vous croyez encore le placard vide, et le papillon arrive des semaines plus tard, quand plus personne ne se rappelle le paquet du début.',
      'Deuxième scénario : **le vêtement mis de côté**. Un manteau porté puis rangé sans lavage garde des traces de sueur, que les larves de mites recherchent. Une écharpe glissée derrière une commode, un chapeau de feutre, un tapis roulé à la cave jouent le même rôle. Dans une ville où plus d’un logement sur trois est une maison, les endroits où l’on peut oublier un lainage sont plus divers que dans un studio : grenier, sous-sol, garage, buanderie.',
      'Troisième scénario : **le changement de plan**. Une fois rassasiée, la larve de la cuisine quitte sa nourriture et monte tisser son cocon entre mur et plafond. Bien plus bas, le paquet d’origine reste en place. C’est la confusion classique : on nettoie le plafond, là où l’action se termine, et l’on néglige l’étagère où elle a commencé.',
      'Et la météo ? Elle compte peu à l’intérieur. Dès qu’une pièce approche **20 °C**, les papillons de cuisine peuvent sortir en plein hiver. Les larves de penderie se développent au mieux vers **28 °C**. Un logement chauffé tourne donc toute l’année, sans relâche au programme : attendre le printemps, ou l’été, pour agir ne fait que prolonger la séance.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Neuilly-Plaisance (93360) : le déroulé, plan par plan',
    etapes: [
      { t: 'Le repérage à distance', x: 'Vous envoyez vos images : l’insecte, le paquet, le trou, puis la pièce entière. Nous donnons le nom de l’espèce et le prix, **dès 120 € TTC pour une pièce**. Une maison complète, de la cave au grenier, ou un local de travail fait l’objet d’un devis gratuit, selon la [grille des tarifs mites](/tarifs/mites).' },
      { t: 'Le plan large', x: 'Sur place, le technicien fait d’abord le tour du logement avec vous. Où avez-vous vu le premier papillon ? Qu’est-ce qui dort au garage, au sous-sol, sous le lit ? Ce tour évite de s’enfermer dans la seule pièce où l’insecte a été aperçu.' },
      { t: 'Le gros plan', x: 'Une fois le foyer cerné, chaque matière reçoit son soin. **Aspirateur** dans les rainures et sur les cocons, **vapeur sèche** pour une étagère, une plinthe ou un tapis solide, **froid** pour la soie et la fourrure, **insecticide ciblé** au creux des fentes si la situation l’exige. Denrées, linge et literie restent en dehors.' },
      { t: 'La séquence de contrôle', x: 'Des **pièges à phéromones** restent en observation : ils n’attrapent que des mâles, mais ils disent si l’espèce vole encore. Vous gardez une fiche de consignes, une attestation à la demande et une **garantie d’un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Neuilly-Plaisance : cinq scénarios imaginés, et leur dénouement',
    cas: [
      { t: 'La cuisine nettoyée trois fois', x: 'Imaginons une famille du plateau qui lessive ses placards chaque samedi. Les papillons continuent. Le foyer peut se trouver à deux pièces de là, dans le sac de croquettes du cellier. Le dénouement tient en deux gestes : retirer ce sac, puis confier au technicien le traitement du cellier et des fissures de la cuisine où des larves se sont transformées.' },
      { t: 'Le tapis hérité, posé au salon', x: 'Il est beau, il est en laine, et l’un de ses bords passe sous une bibliothèque. Dans ce cas type, les larves occupent justement cette bande que personne ne déplace. Nous le retournons, nous l’aspirons des deux côtés, puis nous choisissons entre vapeur et froid d’après la fibre et la solidité des couleurs.' },
      { t: 'Le pull mangé, l’armoire intacte', x: 'Supposons une chambre sous les combles : un seul pull troué, rien d’autre. Avant de traiter l’armoire, nous regarderions au-dessus. Un ancien nid derrière la volige expliquerait la présence de larves, et le retirer hors période de nidification changerait la suite de l’histoire.' },
      { t: 'L’appartement où les papillons arrivent par la porte', x: 'Un locataire garde tout en bocaux et voit quand même deux ou trois pyrales par semaine. Cas type d’immeuble : la source est ailleurs. Nous vérifions d’abord chez lui, nous posons un piège de contrôle, puis nous lui remettons de quoi alerter le bailleur avec des éléments précis.' },
      { t: 'La réserve d’un restaurant du centre', x: 'Riz, farine, épices, chocolat : si un carton est touché, le reste devient suspect. Nous proposerions une inspection avant ou après le service, la mise à l’écart des lots douteux avec le responsable, puis un traitement des étagères vides et des angles, sans rien appliquer sur les denrées.' },
    ],
  },
  quiPaie: {
    titre: 'Neuilly-Plaisance : à qui revient la note du traitement contre les mites ?',
    paras: [
      'Dans une **maison**, la réponse est rapide : l’occupant propriétaire décide et règle. En **location**, une infestation née de vos courses ou de votre garde-robe reste généralement à votre charge, puisqu’elle vient de l’usage du logement et non du bâtiment.',
      'Le scénario s’inverse si les mites vous attendaient à l’arrivée. L’article 6 de la **loi du 6 juillet 1989** impose au bailleur de remettre un logement exempt de nuisibles et de parasites, et la définition officielle du logement décent va dans le même sens. Des cocons dans une cuisine encore vide se photographient le jour de l’emménagement et se signalent par écrit.',
      'Enfin, quand le foyer se trouve dans une **partie commune**, une cave collective ou une toiture partagée, l’interlocuteur est le syndic ou l’organisme HLM. La désinsectisation de ces espaces fait partie des charges récupérables sur les locataires. Notre attestation indique l’espèce et les pièces traitées ; pour préparer votre courrier, voyez [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Neuilly-Plaisance ?', a: 'Comptez **à partir de 120 € TTC** pour une pièce, cuisine ou penderie. Un pavillon entier, une cave ajoutée ou un commerce se chiffrent sur devis, gratuitement, à partir de vos photos. Tout est expliqué sur la page [prix des traitements anti-mites](/tarifs/mites).' },
    { q: 'Pourquoi ne vois-je jamais les larves, seulement les papillons ?', a: 'Parce qu’elles vivent dans leur nourriture. Celles de la cuisine restent dans le paquet jusqu’à maturité, celles de l’armoire se tiennent sous des plaques ou dans des tubes de soie. Le papillon est la seule étape qui se montre, et c’est aussi la dernière.' },
    { q: 'J’habite un pavillon du plateau d’Avron : faut-il inspecter les combles pour un pull troué ?', a: 'Oui, si la penderie ne livre aucune explication. Un nid vide contient des plumes et des débris dont se nourrissent les larves de la mite des vêtements. Nous vérifions quand l’accès existe. Un nid encore occupé, lui, reste en place jusqu’au départ de la couvée.' },
    { q: 'Mon abri de jardin près de la voie Lamarque contient des graines : est-ce risqué ?', a: 'Les graines pour oiseaux comptent parmi les denrées que la mite alimentaire affectionne. Transvasez-les dans un contenant rigide à couvercle étanche. Pour un petit sac douteux, l’université du Kentucky indique **quatre jours à −18 °C** au congélateur. Un grand sac déjà tissé de soie part à la poubelle.' },
    { q: 'Locataire aux Renouillères, qui dois-je prévenir en premier ?', a: 'Commencez par vérifier vos denrées, puis écrivez à votre bailleur si les papillons viennent d’un palier, d’une cave ou d’un autre appartement. Joignez vos photos et les dates. Nous pouvons traiter chez vous et fournir une attestation pour appuyer cette demande.' },
    { q: 'Des papillons bruns du parc des Coteaux d’Avron peuvent-ils être des mites ?', a: 'Un papillon entré par la fenêtre un soir d’été n’est pas forcément une mite. Regardez l’aile : deux zones nettes, claire puis cuivrée, signalent la pyrale. Un reflet doré uniforme, dans une chambre, évoque la mite des vêtements. Entre les deux, photographiez et comparez avec notre outil [identifier un nuisible](/identifier-nuisible).' },
    { q: 'Ma maison est en pente, avec un sous-sol : par où commencez-vous la visite ?', a: 'Par l’endroit où l’insecte a été vu, puis par les réserves qui en sont proches, même un niveau plus bas. Un sous-sol réunit parfois croquettes, tapis et cartons de vêtements, c’est-à-dire de quoi nourrir les deux espèces.' },
    { q: 'Travaillez-vous avec les restaurants et commerces de l’avenue Victor-Hugo ?', a: 'Oui. Nous intervenons avant l’ouverture, après la fermeture ou le week-end, sans supplément. Les denrées sont mises à l’abri avant toute application, et une attestation peut être remise en vue d’un contrôle d’hygiène.' },
    { q: 'Je viens d’emménager près de la gare et une mite vole déjà : que faire en premier ?', a: 'Gardez vos provisions dans leurs sacs de courses, fermés, et ne remplissez pas les placards. Prenez l’insecte en photo, puis écrivez au propriétaire. Avant tout traitement, une cuisine encore vide se contrôle entièrement : charnières, trous de tablettes, dessus des meubles hauts.' },
    { q: 'Une mite alimentaire peut-elle abîmer mes vêtements ?', a: 'Non. Sa larve se nourrit de produits secs, jamais de laine. Si vous constatez à la fois des papillons en cuisine et des trous dans un pull, il y a probablement deux espèces, donc deux foyers. Notre article sur [ce qui sépare les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à faire le partage.' },
    { q: 'Les bouquets secs et les épis décoratifs attirent-ils les mites ?', a: 'Oui, ils peuvent nourrir des mites alimentaires. C’est un décor que l’on n’inspecte jamais, posé en évidence sur un meuble. Examinez-les de près : des fils de soie ou une petite chenille suffisent à les condamner.' },
    { q: 'Comment laver un lainage attaqué, avant ou après le traitement ?', a: 'Suivez l’étiquette. Un lavage à chaud, un nettoyage à sec ou un passage au sèche-linge détruit les larves quand la fibre l’accepte. Pour une pièce fragile, le froid prend le relais : un sac hermétique, **au moins deux semaines entre −18 et −20 °C**.' },
    { q: 'Le bois de cèdre dans l’armoire est-il utile ?', a: 'L’université du Kentucky juge les placards en cèdre rarement efficaces. Une bonne odeur ne déloge pas des larves abritées sous leur soie. Mieux vaut un vêtement propre dans une housse close, et un traitement professionnel si l’armoire est déjà touchée.' },
    { q: 'J’ai retrouvé de vieilles boules antimites au grenier, puis-je les réutiliser ?', a: 'Non. Les anciennes boules peuvent contenir du paradichlorobenzène, une substance interdite comme biocide dans l’Union européenne depuis 2008. Laissez-les fermées, loin des chambres et des aliments : notre traitement s’en passe très bien.' },
    { q: 'Y a-t-il un danger pour la santé à vivre avec des mites ?', a: 'Elles ne piquent pas et aucune maladie transmise ne leur est connue. Des réactions allergiques restent possibles avec la mite des vêtements. Quant à la farine tissée de soie, on la jette, par simple hygiène. Pour un symptôme précis, consultez un professionnel de santé.' },
    { q: 'Un piège collant acheté en magasin remplace-t-il un traitement ?', a: 'Il n’en a pas le pouvoir. Il attire seulement les mâles d’une espèce ; les femelles déjà fécondées continuent de pondre et les larves de manger. Entre nos mains, le piège sert de témoin avant et après le traitement, jamais de solution.' },
    { q: 'Combien de temps dure le cycle, de l’œuf au papillon ?', a: 'Pour la mite alimentaire, de **30 à 300 jours**, avec une valeur typique d’environ **50 jours**, et parfois 25 dans de bonnes conditions. Pour la mite des vêtements, d’un mois à deux ans. D’où l’intérêt de surveiller longtemps après l’élimination des derniers adultes.' },
    { q: 'Dois-je quitter la maison pendant l’intervention ?', a: 'Pas pour l’aspiration, la vapeur ou le tri. Si un insecticide est appliqué dans des fentes, le technicien vous précise les pièces à laisser fermées et le délai à respecter avant d’y revenir. Signalez dès l’appel un enfant en bas âge, une allergie ou un animal.' },
    { q: 'Traitez-vous les mites dans les communes qui touchent Neuilly-Plaisance ?', a: 'Oui, notamment à [Neuilly-sur-Marne](/mites/neuilly-sur-marne), [Rosny-sous-Bois](/mites/rosny-sous-bois), [Villemomble](/mites/villemomble), [Noisy-le-Grand](/mites/noisy-le-grand), [Fontenay-sous-Bois](/mites/fontenay-sous-bois), [Le Perreux-sur-Marne](/mites/le-perreux-sur-marne) et [Bry-sur-Marne](/mites/bry-sur-marne). La méthode complète figure sur la page [service mites](/services/mites).' },
    { q: 'Quelles images envoyer pour un devis précis ?', a: 'Trois types de plans : l’insecte de près, l’endroit où il se trouvait, puis la pièce en entier. Ajoutez une phrase sur ce que vous gardez à la cave ou au garage. Par WhatsApp ou au **07 68 07 72 19**, le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Neuilly-Plaisance', 'relief, plateau d’Avron, cité des Renouillères, voie Lamarque, logement'),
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
      titre: 'Se débarrasser des mites à Neuilly-Plaisance (93360) : le résumé en 7 plans',
      points: [
        '**À l’écran** : un papillon. **Hors-champ** : les larves, seules responsables des dégâts.',
        '**Cuisine ou armoire** : deux espèces différentes, jamais les mêmes cachettes.',
        '**En maison** : combles, garage et abri comptent autant que le placard.',
        '**En appartement** : vos réserves d’abord, le palier ensuite.',
        '**Tarif** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([détails](/tarifs/mites)).',
        '**Ce que nous ne traitons jamais au produit** : aliments, vêtements, literie.',
        '**En urgence** : tous les jours, soirées et week-ends au même prix, garantie d’un an.',
      ],
    },
    barometre: 'Tailles, durées, températures : les données sur les insectes viennent d’universités et d’encyclopédies citées plus bas. Deux lectures complètent cette page : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine au traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte volant ou rampant sans nom ? Passez par [notre identification en images](/identifier-nuisible) : elle met côte à côte les papillons, les coléoptères et les larves que l’on croise dans un logement.',
    methodes: {
      titre: 'Élimination des mites à Neuilly-Plaisance : à chaque scène sa technique',
      intro: 'Une rainure de tablette, un tapis à longues mèches et un étui de soie sur un col de fourrure n’appellent pas le même geste. Un bon traitement combine les techniques, et nous écartons celles qui n’apporteraient rien.',
      items: [
        { t: 'Trier, puis aspirer', x: 'Rien ne commence avant le tri. Ensuite, le suceur fin passe dans les perçages, sous les tablettes, le long des plinthes et au plafond. Le contenu de l’aspirateur sort de la maison juste après.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Sans produit et avec peu d’eau, elle atteint les larves logées dans une moulure, un joint ou la trame d’un tapis robuste. Elle agit au moment où elle passe, pas après : la surface doit être couverte en entier.' },
        { t: 'Refroidir les pièces délicates', x: 'Soie, fourrure, broderie, plume : le froid respecte ce que la chaleur déformerait. Ce traitement demande un emballage hermétique et du temps : deux semaines au moins.' },
        { t: 'Traiter les fentes à l’insecticide', x: 'Un professionnel certifié l’applique au point exact où les larves se réfugient, derrière une plinthe ou dans une jointure. Ce traitement est une option, pas un réflexe, et il exclut toute surface en contact avec la nourriture.' },
        { t: 'Laisser un témoin', x: 'Le piège à phéromones filme la suite, en quelque sorte. Des captures qui diminuent confirment le résultat ; des captures qui reprennent nous disent de rouvrir l’enquête.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation pour Neuilly-Plaisance : six raisons de nous confier vos mites',
      items: [
        { t: 'Nous cherchons ce qui ne se voit pas', x: 'Le foyer n’est pas toujours là où vole l’insecte. L’enquête porte sur tout le logement, dépendances comprises.' },
        { t: 'Nous connaissons les deux espèces', x: 'La cuisine et la penderie demandent des gestes différents, et l’anthrène un troisième. Nous tranchons avant de venir, sur vos images.' },
        { t: 'Vous savez combien avant', x: 'Le tarif est annoncé à distance. Il reste identique un soir de semaine, un dimanche ou un jour férié.' },
        { t: 'Vous choisissez avec nous', x: 'Présence d’un bébé, d’un aquarium, d’un tapis fragile : nous expliquons les options et leurs limites, vous décidez.' },
        { t: 'Vos voisins n’en sauront rien', x: 'Sur simple demande, le véhicule arrive sans marquage. Avoir des mites n’a rien de honteux, mais la discrétion se respecte.' },
        { t: 'La suite est prévue', x: 'Un an de garantie, des consignes claires et un document écrit pour le propriétaire, le syndic ou l’administration.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Neuilly-Plaisance : à faire, à ne pas faire',
      faire: [
        'Garder une **image nette** de l’insecte, posé si possible.',
        'Fermer dans un **sac étanche** chaque denrée suspecte, puis la sortir.',
        'Mettre à part le **lainage troué**, dans une poche bien close.',
        'Dresser la **liste des réserves** hors cuisine : garage, abri, sous-sol.',
        'Libérer l’accès à la **trappe des combles** si la maison en possède une.',
      ],
      eviter: [
        'Pulvériser un **aérosol** sur les étagères où l’on range à manger.',
        'Repeindre ou reboucher un angle **avant** d’en avoir retiré les cocons.',
        'Transporter le tapis rongé d’une **pièce à l’autre**.',
        'Mélanger lainages sains et lainages **suspects** dans la même valise.',
        'Conclure que tout va bien après **deux jours sans papillon**.',
      ],
      note: 'Aucun fil de soie, seulement de petites peaux velues sur un lainage ? Notre article consacré à [l’anthrène](/blog/anthrenes-origine-traitement) décrit cet autre amateur de laine, qui demande une recherche différente.',
    },
    tarifsIntro: 'Une cuisine d’appartement près de la gare et une maison à trois niveaux sur le plateau ne demandent pas le même travail. Le prix suit l’espèce, le nombre de pièces et la quantité de textiles à examiner ; vous le connaissez avant de fixer la date.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Neuilly-Plaisance : et s’il y avait une suite ?',
      paras: [
        'Un cocon tissé avant notre passage peut encore livrer un papillon quelques semaines plus tard. Cet épisode-là est attendu. Relevez simplement la date et la pièce, et laissez le piège à sa place.',
        'Une vraie suite se reconnaît à d’autres signes : nouvelles larves, soie fraîche dans un paquet récent, trou apparu sur un vêtement propre. Prévenez-nous dans les **douze mois** ; nous reprenons les recherches et retraitons si besoin. D’ici là, des bocaux fermés et des lainages lavés avant rangement restent vos meilleurs alliés.',
      ],
    },
    pros: {
      titre: 'Professionnels nocéens : les mites en réserve, en salle ou en vitrine',
      intro: 'Le règlement européen **(CE) n° 852/2004** demande à ceux qui manipulent des denrées de maîtriser les organismes nuisibles. Pour les autres métiers, l’enjeu est le stock ou l’image. Chaque site est chiffré sur devis.',
      items: [
        { t: 'Cuisines et salles de restaurant', x: 'Contrôle des sacs entamés, des étagères et des angles, traitement une fois les denrées sorties, pièges de suivi placés à l’écart des plans de travail.' },
        { t: 'Boulangeries et épiceries', x: 'Farine, graines et fruits secs réunis au même endroit : nous examinons les palettes, les dessous de rayonnage et les invendus conservés trop longtemps.' },
        { t: 'Salles de spectacle et associations', x: 'Costumes de laine, rideaux lourds, sièges garnis, moquettes : ces matières se contrôlent avant une saison, avec une technique choisie tissu par tissu.' },
        { t: 'Pressings, retoucheries, friperies', x: 'Un seul vêtement déposé avec des larves menace ses voisins de portant. Nous traitons les plinthes et la réserve, et nous vous aidons à organiser une mise à l’écart à l’arrivée.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les mites hors du cadre',
      items: [
        { t: 'Transvaser dès le retour des courses', x: 'Un récipient rigide et hermétique protège ce qui est sain et retient ce qui ne l’est pas. Notez la date dessus.' },
        { t: 'Passer en revue le garage', x: 'Croquettes, graines, vieux plaids : ces réserves méritent le même contrôle que le placard, au moins à chaque changement de saison.' },
        { t: 'Ranger propre, ranger clos', x: 'Un lainage lavé et parfaitement sec, dans une housse fermée, n’offre ni repas ni entrée aux larves de mites.' },
        { t: 'Aspirer là où l’on ne marche pas', x: 'Lisière du tapis, dessous du sommier, arrière du canapé : ce sont les coins calmes que les larves choisissent.' },
        { t: 'Faire bouger la garde-robe', x: 'Un vêtement porté régulièrement est rarement attaqué. Sortez et aérez ceux qui attendent une occasion.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Neuilly-Plaisance : quand il ne faut pas attendre la prochaine séance',
      paras: [
        'Des chenilles dans la boîte de lait du nourrisson, un costume attendu pour une cérémonie, une cuisine professionnelle qui ouvre demain : ces situations relèvent de l’**urgence**. Nous répondons tous les jours, fériés compris, et le tarif ne grimpe ni le soir ni le week-end.',
        'Composez le **07 68 07 72 19** ou envoyez vos images. L’**exterminateur** vous indique ce qu’il faut isoler sur-le-champ, annonce un prix, puis part de Saint-Maurice pour rejoindre Neuilly-Plaisance.',
      ],
    },
    mairieNote: 'La **mairie de Neuilly-Plaisance** n’intervient pas dans vos placards : un logement privé dépend de son occupant, du **bailleur** ou du **syndic**. Vous pouvez en revanche lui signaler un bâtiment abandonné ou un logement indigne d’où sortiraient des insectes.',
  },
}

export default fiche
