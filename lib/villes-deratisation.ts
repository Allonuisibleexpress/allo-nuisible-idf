// Pages « Dératisation à [ville] » (/deratisation/[ville]) : 5 villes cibles.
// Cocon sémantique : pilier /services/deratisation (rats et souris), guides du blog rongeurs.
// GEO : bloc « En bref » factuel + FAQ balisée. E-E-A-T : auteur, certification, date, sources vérifiées.
// Règles CLAUDE.md : pas de chiffre inventé, pas de tiret long, pas de « naturel » ni « sans danger ».

export const MAJ_DERATISATION = '2026-11-12'

export const SOURCES_DERATISATION = [
  { label: 'Santé publique France, leptospirose', url: 'https://www.santepubliquefrance.fr/maladies-et-traumatismes/maladies-transmissibles-de-l-animal-a-l-homme/leptospirose' },
  { label: 'Règlement (UE) n° 528/2012 sur les produits biocides (EUR-Lex)', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32012R0528' },
]

// Guides du blog reliés au cocon dératisation
export const GUIDES_RONGEURS: Record<string, string> = {
  'rat-dans-les-toilettes': 'Rat dans les toilettes : comment il remonte',
  'souris-par-ou-entrent-elles': 'Souris : par où entrent-elles ?',
  'rongeur-moteur-voiture-cables': 'Câbles de voiture rongés : rat, souris ou fouine ?',
  'lerot-grenier-combles': 'Lérot dans le grenier : bruits la nuit',
  'rats-dans-les-combles': 'Rats dans les combles : signes et traitement',
  'rat-dans-les-murs-cloisons': 'Rat dans les murs ou les cloisons',
  'rat-vide-sanitaire': 'Rat dans le vide sanitaire',
  'restaurant-plan-lutte-nuisibles': 'Plan de lutte nuisibles en restaurant',
  'deratisation-sans-mort-aux-rats': 'Dératisation sans mort-aux-rats : méthodes alternatives',
  'rat-mode-de-vie': 'Le rat : mode de vie et comportement',
  'reproduction-des-rats': 'Reproduction des rats',
  'nourrir-oiseaux-pigeons-attire-rats': 'Nourrir les oiseaux attire les rats',
  'rat-compost': 'Rats dans le compost',
  'trou-dans-le-jardin': 'Trou dans le jardin : rat, campagnol ou taupe ?',
  'guide-des-rongeurs': 'Le guide des rongeurs : tout savoir sur 15 animaux',
  'rat-ou-souris-comment-reconnaitre': 'Rat ou souris : comment reconnaître le rongeur',
}

export type VilleDeratisation = {
  slug: string
  nom: string
  a: string // « à Saint-Maur-des-Fossés », « au Vésinet »
  code: string
  departement: string
  zoneHref: string
  title: string
  description: string
  contexte: string[]
  lieux: string[] // où chercher les rongeurs dans cette ville
  proches: string[]
  guides: (keyof typeof GUIDES_RONGEURS)[]
  faq: { q: string; a: string }[]
}

const FAQ_COMMUNE = (a: string) => [
  { q: `Combien coûte une dératisation ${a} ?`, a: 'À partir de 120 € TTC pour un appartement. Le prix dépend ensuite du type de lieu (maison, appartement, commerce, copropriété), de l\'infestation et du nombre de passages. Le devis est gratuit et vous le connaissez avant toute intervention.' },
  { q: 'Faut-il quitter le logement pendant la dératisation ?', a: 'Non, dans la plupart des cas. Les postes d\'appâtage sont verrouillés et inaccessibles aux enfants et aux animaux, et les pièges mécaniques ou connectés ne diffusent aucun produit.' },
]

import { BASES_PETITES_94 } from './derat-94-petites'

export const VILLES_DERATISATION: VilleDeratisation[] = [
  {
    slug: 'saint-maur-des-fosses',
    nom: 'Saint-Maur-des-Fossés',
    a: 'à Saint-Maur-des-Fossés',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/saint-maur-des-fosses',
    title: 'Dératisation à Saint-Maur-des-Fossés (94), intervention 7j/7',
    description: 'Rats à Saint-Maur-des-Fossés : postes sécurisés, pièges connectés, colmatage. Techniciens Certibiocide, jour même possible.',
    contexte: [
      'Saint-Maur-des-Fossés est bordée par la Marne et majoritairement pavillonnaire, de La Varenne à Adamville en passant par Le Parc et Champignol. Les surmulots vivent le long des berges et dans les réseaux, puis remontent vers les jardins, les sous-sols et les garages.',
      'Dans une maison, une infestation commence souvent par un détail : une grille d\'aération abîmée, un regard mal fermé, un compost ouvert. C\'est ce point d\'entrée que nous cherchons en premier.',
    ],
    lieux: ['Sous-sols et caves', 'Garages et abris de jardin', 'Composts et poulaillers', 'Vides sanitaires et regards'],
    proches: ['Créteil', 'Joinville-le-Pont', 'Champigny-sur-Marne', 'Bonneuil-sur-Marne', 'Chennevières-sur-Marne'],
    guides: ['rat-dans-les-toilettes', 'rongeur-moteur-voiture-cables', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Pourquoi y a-t-il des rats près des bords de Marne ?', a: 'Les berges offrent de l\'eau, des abris et de la nourriture. Les surmulots s\'y installent et circulent par les réseaux d\'eaux usées vers les maisons voisines, surtout après de fortes pluies ou des travaux.' },
      ...FAQ_COMMUNE('à Saint-Maur-des-Fossés'),
    ],
  },
  {
    slug: 'le-vesinet',
    nom: 'Le Vésinet',
    a: 'au Vésinet',
    code: '78',
    departement: 'Yvelines',
    zoneHref: '/zones/yvelines',
    title: 'Dératisation au Vésinet (78), intervention 7j/7',
    description: 'Rats et souris au Vésinet : postes sécurisés, pièges mécaniques et connectés, colmatage des accès. Techniciens Certibiocide, devis gratuit.',
    contexte: [
      'Le Vésinet est une ville-parc, avec ses lacs, ses rivières et ses grandes propriétés arborées. Ce cadre attire aussi les rongeurs : berges, massifs denses, dépendances et abris de jardin leur offrent des cachettes toute l\'année.',
      'Dans les grandes maisons, les rats et les souris passent par les sous-sols, les combles et les passages de canalisations. Un traitement efficace couvre la maison et le jardin, pas seulement la pièce où l\'on a vu l\'animal.',
    ],
    lieux: ['Berges des lacs et rivières', 'Dépendances et abris de jardin', 'Sous-sols et chaufferies', 'Combles et faux plafonds'],
    proches: ['Chatou', 'Croissy-sur-Seine', 'Le Pecq', 'Montesson'],
    guides: ['souris-par-ou-entrent-elles', 'lerot-grenier-combles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Les plans d\'eau du Vésinet attirent-ils les rats ?', a: 'Les berges sont des zones favorables aux surmulots, qui y trouvent eau et abris. Les propriétés proches doivent surveiller les signes de passage : terriers au pied des haies, traces le long des murs, déjections près des abris de jardin.' },
      ...FAQ_COMMUNE('au Vésinet'),
    ],
  },
  {
    slug: 'maisons-laffitte',
    nom: 'Maisons-Laffitte',
    a: 'à Maisons-Laffitte',
    code: '78',
    departement: 'Yvelines',
    zoneHref: '/zones/yvelines',
    title: 'Dératisation à Maisons-Laffitte (78), intervention 7j/7',
    description: 'Rats et souris à Maisons-Laffitte : maisons, écuries, commerces. Postes sécurisés, pièges connectés, colmatage. Certibiocide, devis gratuit.',
    contexte: [
      'Entre la Seine, le parc et ses écuries de chevaux de course, Maisons-Laffitte réunit tout ce que recherchent les rongeurs : de l\'eau, des abris et de la nourriture, en particulier le grain et le fourrage stockés dans les écuries.',
      'Pour les écuries et les professionnels, nous mettons en place un suivi régulier, avec des pièges connectés qui signalent chaque capture. Pour les maisons, nous traitons et bouchons les accès.',
    ],
    lieux: ['Écuries, sellerie et stockage du fourrage', 'Sous-sols et caves', 'Abris et dépendances', 'Bords de Seine et jardins'],
    proches: ['Sartrouville', 'Le Mesnil-le-Roi', 'Saint-Germain-en-Laye'],
    guides: ['souris-par-ou-entrent-elles', 'restaurant-plan-lutte-nuisibles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Comment protéger une écurie des rats et des souris ?', a: 'En stockant le grain dans des contenants fermés, en limitant les restes de nourriture et en installant un dispositif suivi dans le temps : postes d\'appâtage sécurisés hors de portée des chevaux, ou pièges connectés qui signalent les captures.' },
      ...FAQ_COMMUNE('à Maisons-Laffitte'),
    ],
  },
  {
    slug: 'gif-sur-yvette',
    nom: 'Gif-sur-Yvette',
    a: 'à Gif-sur-Yvette',
    code: '91',
    departement: 'Essonne',
    zoneHref: '/zones/essonne',
    title: 'Dératisation à Gif-sur-Yvette (91), intervention 7j/7',
    description: 'Rats et souris à Gif-sur-Yvette : maisons, résidences, bâtiments pros. Postes sécurisés, pièges connectés, colmatage. Certibiocide.',
    contexte: [
      'Gif-sur-Yvette s\'étend de la vallée de l\'Yvette jusqu\'au plateau de Saclay, avec beaucoup de maisons entourées de jardins et de bois. À l\'automne, souris et rats cherchent un abri au chaud et entrent par le moindre passage.',
      'Résidences, maisons et bâtiments professionnels n\'appellent pas le même dispositif : nous adaptons le choix entre postes d\'appâtage sécurisés et pièges mécaniques ou connectés.',
    ],
    lieux: ['Passages de tuyaux et gaines', 'Garages et sous-sols', 'Combles et isolation', 'Abris de jardin et tas de bois'],
    proches: ['Bures-sur-Yvette', 'Orsay', 'Saint-Rémy-lès-Chevreuse', 'Saclay'],
    guides: ['souris-par-ou-entrent-elles', 'lerot-grenier-combles', 'rat-dans-les-toilettes'],
    faq: [
      { q: 'Pourquoi les souris entrent-elles dans les maisons à l\'automne ?', a: 'Quand les températures baissent, elles cherchent un abri chaud et de la nourriture. Une souris passe par un trou de la taille d\'un crayon : les passages de tuyaux et les bas de portes de garage sont les entrées les plus fréquentes.' },
      ...FAQ_COMMUNE('à Gif-sur-Yvette'),
    ],
  },
  {
    slug: 'fontainebleau',
    nom: 'Fontainebleau',
    a: 'à Fontainebleau',
    code: '77',
    departement: 'Seine-et-Marne',
    zoneHref: '/zones/seine-et-marne',
    title: 'Dératisation à Fontainebleau (77), intervention 7j/7',
    description: 'Rats et souris à Fontainebleau : maisons anciennes, commerces, copropriétés. Postes sécurisés, pièges connectés. Certibiocide, devis gratuit.',
    contexte: [
      'Entourée par sa forêt, Fontainebleau compte de nombreuses maisons anciennes avec caves voûtées, murs de pierre et jardins. Ces bâtiments offrent beaucoup de passages aux rongeurs : joints dégradés, soupiraux, anciennes canalisations.',
      'En centre-ville, restaurants et commerces doivent aussi pouvoir justifier d\'un plan de lutte contre les nuisibles. Nous fournissons les attestations et proposons un suivi régulier.',
    ],
    lieux: ['Caves voûtées et soupiraux', 'Murs de pierre et joints', 'Cours et locaux poubelles', 'Arrière-cuisines de commerces'],
    proches: ['Avon', 'Bois-le-Roi', 'Samois-sur-Seine'],
    guides: ['restaurant-plan-lutte-nuisibles', 'souris-par-ou-entrent-elles', 'rat-dans-les-toilettes'],
    faq: [
      { q: 'Les caves anciennes favorisent-elles les rats ?', a: 'Oui. Les joints dégradés, les soupiraux sans grille et les anciennes canalisations créent des accès faciles. Le colmatage de ces passages est indispensable, quelle que soit la méthode de traitement choisie.' },
      ...FAQ_COMMUNE('à Fontainebleau'),
    ],
  },

  // ── Lot 2 : Val-de-Marne ──
  {
    slug: 'le-perreux-sur-marne',
    nom: 'Le Perreux-sur-Marne',
    a: 'au Perreux-sur-Marne',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/le-perreux-sur-marne',
    title: 'Dératisation au Perreux-sur-Marne (94), intervention 7j/7',
    description: 'Rats au Perreux-sur-Marne : maisons, jardins, bords de Marne. Postes sécurisés, pièges connectés, colmatage. Certibiocide.',
    contexte: [
      'Le Perreux-sur-Marne est une commune résidentielle en bord de Marne, où dominent les maisons avec jardin. Les surmulots vivent le long des berges et dans les réseaux d\'eaux usées, puis cherchent un abri dans les sous-sols, les garages et les cabanons.',
      'Dans une maison, un seul passage suffit : grille d\'aération descellée, porte de garage mal ajustée, regard ouvert. Nous commençons toujours par trouver cet accès avant de choisir le dispositif.',
    ],
    lieux: ['Sous-sols et garages', 'Cabanons et abris de jardin', 'Composts et massifs denses', 'Regards et grilles d\'aération'],
    proches: ['Nogent-sur-Marne', 'Bry-sur-Marne', 'Champigny-sur-Marne', 'Fontenay-sous-Bois'],
    guides: ['rat-dans-les-toilettes', 'souris-par-ou-entrent-elles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Les rats des bords de Marne peuvent-ils entrer dans une maison ?', a: 'Oui. Ils circulent par les berges et les réseaux d\'eaux usées, puis entrent par les sous-sols, les garages ou les canalisations. Un clapet anti-retour et le colmatage des accès limitent fortement ce risque.' },
      ...FAQ_COMMUNE('au Perreux-sur-Marne'),
    ],
  },
  {
    slug: 'nogent-sur-marne',
    nom: 'Nogent-sur-Marne',
    a: 'à Nogent-sur-Marne',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/nogent-sur-marne',
    title: 'Dératisation à Nogent-sur-Marne (94), intervention 7j/7',
    description: 'Rats à Nogent-sur-Marne : maisons, copropriétés, commerces. Postes sécurisés, pièges connectés, colmatage. Certibiocide, devis gratuit.',
    contexte: [
      'Entre le Bois de Vincennes et la Marne, Nogent-sur-Marne mêle maisons, résidences et commerces. Les rongeurs profitent de ces deux milieux : espaces verts d\'un côté, caves, locaux poubelles et réseaux de l\'autre.',
      'En copropriété, traiter un seul logement ne suffit pas : caves, parkings et parties communes doivent être inclus. Nous travaillons avec les syndics et fournissons un rapport après chaque passage.',
    ],
    lieux: ['Caves et parkings de résidence', 'Locaux poubelles', 'Jardins proches du Bois de Vincennes', 'Arrière-boutiques et réserves'],
    proches: ['Le Perreux-sur-Marne', 'Fontenay-sous-Bois', 'Joinville-le-Pont', 'Vincennes'],
    guides: ['rat-dans-les-toilettes', 'rongeur-moteur-voiture-cables', 'restaurant-plan-lutte-nuisibles'],
    faq: [
      { q: 'Qui paie la dératisation dans une copropriété ?', a: 'Les parties communes (caves, parkings, locaux poubelles, réseaux) relèvent du syndicat des copropriétaires, via le syndic. Si les rongeurs viennent d\'un lot privé, c\'est au propriétaire concerné de faire traiter.' },
      ...FAQ_COMMUNE('à Nogent-sur-Marne'),
    ],
  },
  {
    slug: 'bry-sur-marne',
    nom: 'Bry-sur-Marne',
    a: 'à Bry-sur-Marne',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/bry-sur-marne',
    title: 'Dératisation à Bry-sur-Marne (94), intervention 7j/7',
    description: 'Rats à Bry-sur-Marne : maisons, jardins, sous-sols. Postes sécurisés, pièges mécaniques et connectés, colmatage. Certibiocide.',
    contexte: [
      'Bry-sur-Marne est une petite commune résidentielle en bord de Marne, avec beaucoup de maisons et de jardins. Les rongeurs y trouvent eau, abris et nourriture, en particulier près des berges et des potagers.',
      'Près des jardins, des potagers et des animaux domestiques, vous avez le choix entre postes d\'appâtage verrouillés et pièges mécaniques ou connectés, toujours avec le colmatage des accès.',
    ],
    lieux: ['Potagers et composts', 'Sous-sols et vides sanitaires', 'Abris de jardin et tas de bois', 'Bords de Marne et jardins en pente'],
    proches: ['Le Perreux-sur-Marne', 'Champigny-sur-Marne', 'Villiers-sur-Marne', 'Nogent-sur-Marne'],
    guides: ['souris-par-ou-entrent-elles', 'lerot-grenier-combles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Peut-on dératiser près d\'un potager ou avec des animaux ?', a: 'Oui. Les postes d\'appâtage sont verrouillés et inaccessibles aux enfants et aux animaux. Si vous préférez éviter tout raticide près du potager, nous posons des pièges mécaniques ou connectés.' },
      ...FAQ_COMMUNE('à Bry-sur-Marne'),
    ],
  },
  {
    slug: 'sucy-en-brie',
    nom: 'Sucy-en-Brie',
    a: 'à Sucy-en-Brie',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/sucy-en-brie',
    title: 'Dératisation à Sucy-en-Brie (94), intervention 7j/7',
    description: 'Rats à Sucy-en-Brie : maisons, résidences, commerces. Postes sécurisés, pièges mécaniques et connectés, colmatage. Certibiocide.',
    contexte: [
      'Sucy-en-Brie associe un centre ancien, de nombreux quartiers pavillonnaires et des bois à proximité. À l\'arrivée du froid, rats et souris quittent les espaces verts pour les garages, les sous-sols et les combles.',
      'Les maisons anciennes du centre ont souvent des caves et des murs de pierre qui offrent des passages. Les pavillons plus récents, eux, laissent entrer les rongeurs par les gaines et les passages de tuyaux.',
    ],
    lieux: ['Caves et murs anciens', 'Garages et sous-sols', 'Combles et isolation', 'Passages de tuyaux et gaines'],
    proches: ['Boissy-Saint-Léger', 'Bonneuil-sur-Marne', 'Ormesson-sur-Marne', 'Noiseau', 'Chennevières-sur-Marne'],
    guides: ['souris-par-ou-entrent-elles', 'lerot-grenier-combles', 'rat-dans-les-toilettes'],
    faq: [
      { q: 'Rat ou souris : comment faire la différence ?', a: 'Les déjections de rat sont plus grosses et allongées, celles de souris petites et pointues. Les rats laissent aussi des traces grasses le long des murs et creusent parfois des terriers au jardin. Le technicien identifie l\'espèce avant de traiter.' },
      ...FAQ_COMMUNE('à Sucy-en-Brie'),
    ],
  },
  {
    slug: 'santeny',
    nom: 'Santeny',
    a: 'à Santeny',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/santeny',
    title: 'Dératisation à Santeny (94), intervention 7j/7',
    description: 'Rats à Santeny : maisons, dépendances, granges. Postes sécurisés, pièges mécaniques et connectés, colmatage. Certibiocide, devis gratuit.',
    contexte: [
      'Santeny est un village du plateau briard, entouré de champs et de bois, avec de grandes maisons, des dépendances et parfois des chevaux. Après les moissons et à l\'arrivée du froid, les rongeurs des champs se rapprochent des habitations.',
      'Granges, écuries et abris de stockage demandent un suivi dans le temps : les pièges connectés signalent chaque capture, et les postes d\'appâtage sécurisés restent hors de portée des animaux.',
    ],
    lieux: ['Granges et dépendances', 'Écuries et stockage du grain', 'Garages et sous-sols', 'Haies et lisières des champs'],
    proches: ['Villecresnes', 'Marolles-en-Brie', 'Mandres-les-Roses', 'Périgny'],
    guides: ['souris-par-ou-entrent-elles', 'lerot-grenier-combles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Pourquoi les rongeurs arrivent-ils après les moissons ?', a: 'Quand les champs sont fauchés, les rongeurs perdent abri et nourriture et se rapprochent des maisons, des granges et des dépendances. C\'est le bon moment pour vérifier les accès et installer un dispositif.' },
      ...FAQ_COMMUNE('à Santeny'),
    ],
  },
  // ── Lot 3 : Val-de-Marne, les communes les plus peuplées + Saint-Maurice (siège) ──
  {
    slug: 'vitry-sur-seine',
    nom: 'Vitry-sur-Seine',
    a: 'à Vitry-sur-Seine',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/vitry-sur-seine',
    title: 'Dératisation à Vitry-sur-Seine (94), intervention 7j/7',
    description: 'Rats à Vitry-sur-Seine : caves, locaux poubelles, entrepôts, pavillons. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Vitry-sur-Seine mêle grands ensembles, quartiers pavillonnaires et zones d\'activités le long de la Seine, comme les Ardoines. Ces trois milieux n\'attirent pas les rongeurs de la même façon : caves et vide-ordures dans les résidences, jardins et sous-sols dans les pavillons, quais et entrepôts côté fleuve.',
      'Dans les grandes résidences, les rats circulent d\'une cage d\'escalier à l\'autre par les caves et les gaines. Un traitement utile couvre tout le bâtiment, avec un suivi des postes, et pas seulement l\'appartement qui a donné l\'alerte.',
    ],
    lieux: ['Caves et couloirs de caves', 'Locaux vide-ordures et poubelles', 'Entrepôts et quais de la zone des Ardoines', 'Sous-sols et jardins des pavillons'],
    proches: ['Ivry-sur-Seine', 'Villejuif', 'Choisy-le-Roi', 'Thiais', 'Alfortville'],
    guides: ['rat-dans-les-toilettes', 'rat-vide-sanitaire', 'restaurant-plan-lutte-nuisibles'],
    faq: [
      { q: 'Un vide-ordures peut-il attirer les rats dans un immeuble ?', a: 'Oui. Une trappe qui ferme mal ou un local mal nettoyé offre nourriture et abri. Les rats remontent alors par la colonne et les gaines. Le traitement porte sur le local, la colonne et les caves, avec le nettoyage et la réparation de la trappe.' },
      ...FAQ_COMMUNE('à Vitry-sur-Seine'),
    ],
  },
  {
    slug: 'creteil',
    nom: 'Créteil',
    a: 'à Créteil',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/creteil',
    title: 'Dératisation à Créteil (94), intervention le jour même',
    description: 'Rats à Créteil : résidences, pavillons, commerces, bords de Marne. Postes sécurisés, pièges connectés, colmatage. Certibiocide.',
    contexte: [
      'Préfecture du Val-de-Marne, Créteil réunit des quartiers très différents : le vieux Créteil et ses maisons en bord de Marne, les résidences du Mont-Mesly ou des Bleuets, les abords du lac et le grand pôle commercial du centre. Partout où l\'eau et les déchets se rencontrent, les surmulots trouvent de quoi s\'installer.',
      'Autour des commerces et de la restauration, la question n\'est pas seulement de supprimer les rongeurs mais de pouvoir le prouver : nous posons des dispositifs suivis et remettons un rapport après chaque passage.',
    ],
    lieux: ['Abords du lac et bras de la Marne', 'Caves et parkings de résidences', 'Réserves et locaux déchets des commerces', 'Jardins et sous-sols du vieux Créteil'],
    proches: ['Maisons-Alfort', 'Saint-Maur-des-Fossés', 'Bonneuil-sur-Marne', 'Alfortville', 'Choisy-le-Roi'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-toilettes', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Y a-t-il plus de rats près du lac de Créteil ?', a: 'Les abords des plans d\'eau sont favorables aux surmulots : eau, berges et restes de nourriture laissés par les promeneurs. Les immeubles et maisons proches doivent surtout surveiller les caves, les locaux poubelles et les regards.' },
      ...FAQ_COMMUNE('à Créteil'),
    ],
  },
  {
    slug: 'champigny-sur-marne',
    nom: 'Champigny-sur-Marne',
    a: 'à Champigny-sur-Marne',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/champigny-sur-marne',
    title: 'Dératisation à Champigny-sur-Marne (94), 7j/7',
    description: 'Rats et souris à Champigny-sur-Marne : pavillons, jardins, résidences. Postes sécurisés, pièges mécaniques et connectés, colmatage.',
    contexte: [
      'Champigny-sur-Marne s\'étire des bords de Marne jusqu\'au plateau, avec une large part de pavillons et de jardins, et de grandes résidences comme au Bois-l\'Abbé. Dans les jardins, les rats creusent des terriers au pied des haies, sous les abris et près des composts.',
      'Un terrier au jardin n\'est souvent que la partie visible : les rats cherchent ensuite à entrer dans le sous-sol ou le garage. Nous traitons le terrier et vérifions en même temps les accès à la maison.',
    ],
    lieux: ['Terriers au pied des haies et des murets', 'Composts et poulaillers', 'Garages et sous-sols', 'Caves de résidences'],
    proches: ['Saint-Maur-des-Fossés', 'Le Perreux-sur-Marne', 'Bry-sur-Marne', 'Villiers-sur-Marne', 'Chennevières-sur-Marne'],
    guides: ['rat-vide-sanitaire', 'souris-par-ou-entrent-elles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Comment reconnaître un terrier de rat dans le jardin ?', a: 'Un trou d\'environ 6 à 8 cm de diamètre, aux bords lisses, souvent au pied d\'une haie, d\'un mur ou sous une dalle, avec de la terre fraîche devant et parfois un chemin tassé dans l\'herbe. Un trou rebouché qui réapparaît le lendemain confirme une activité.' },
      ...FAQ_COMMUNE('à Champigny-sur-Marne'),
    ],
  },
  {
    slug: 'ivry-sur-seine',
    nom: 'Ivry-sur-Seine',
    a: 'à Ivry-sur-Seine',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/ivry-sur-seine',
    title: 'Dératisation à Ivry-sur-Seine (94), intervention 7j/7',
    description: 'Rats à Ivry-sur-Seine : immeubles, chantiers, commerces, bords de Seine. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Aux portes de Paris, Ivry-sur-Seine se transforme vite : anciennes emprises industrielles reconverties, nouveaux immeubles, grands chantiers comme Ivry-Confluences. Les travaux de terrassement et de réseaux dérangent les colonies de rats, qui se déplacent vers les bâtiments voisins.',
      'Dans les immeubles anciens du centre, ce sont plutôt les caves, les cours et les canalisations en fonte qui laissent passer les rongeurs. Nous identifions d\'abord le chemin emprunté avant de choisir le dispositif.',
    ],
    lieux: ['Immeubles proches des chantiers', 'Caves et cours d\'immeubles anciens', 'Locaux poubelles', 'Quais et bords de Seine'],
    proches: ['Vitry-sur-Seine', 'Le Kremlin-Bicêtre', 'Villejuif', 'Charenton-le-Pont', 'Alfortville'],
    guides: ['rat-dans-les-murs-cloisons', 'rat-dans-les-toilettes', 'restaurant-plan-lutte-nuisibles'],
    faq: [
      { q: 'Pourquoi voit-on plus de rats près d\'un chantier ?', a: 'Les terrassements et les travaux sur les réseaux détruisent les terriers et les galeries. Les rats se déplacent alors vers les bâtiments voisins à la recherche d\'un nouvel abri. Il vaut mieux protéger les caves et les locaux poubelles dès le début des travaux.' },
      ...FAQ_COMMUNE('à Ivry-sur-Seine'),
    ],
  },
  {
    slug: 'maisons-alfort',
    nom: 'Maisons-Alfort',
    a: 'à Maisons-Alfort',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/maisons-alfort',
    title: 'Dératisation à Maisons-Alfort (94), intervention 7j/7',
    description: 'Rats à Maisons-Alfort : maisons, copropriétés, commerces, bords de Marne. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Maisons-Alfort est bordée par la Marne et proche de sa confluence avec la Seine. Les quartiers pavillonnaires comme Charentonneau ou Alfort côtoient des copropriétés et des rues commerçantes. Lors des fortes pluies et des crues, les rats quittent les réseaux et les berges et remontent vers les sous-sols.',
      'Les caves inondables et les regards mal fermés sont des points d\'entrée fréquents. Un clapet anti-retour sur les évacuations et le colmatage des passages complètent le traitement.',
    ],
    lieux: ['Sous-sols et caves inondables', 'Regards et évacuations', 'Jardins de Charentonneau et d\'Alfort', 'Commerces et réserves'],
    proches: ['Alfortville', 'Créteil', 'Charenton-le-Pont', 'Saint-Maurice', 'Saint-Maur-des-Fossés'],
    guides: ['rat-dans-les-toilettes', 'rat-vide-sanitaire', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Les crues de la Marne font-elles venir les rats ?', a: 'Quand le niveau monte, les rats quittent les berges et les réseaux inondés pour des zones sèches : sous-sols, garages, caves. C\'est souvent après un épisode de pluie ou de crue qu\'apparaissent les premiers signes dans les maisons.' },
      ...FAQ_COMMUNE('à Maisons-Alfort'),
    ],
  },
  {
    slug: 'fontenay-sous-bois',
    nom: 'Fontenay-sous-Bois',
    a: 'à Fontenay-sous-Bois',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/fontenay-sous-bois',
    title: 'Dératisation à Fontenay-sous-Bois (94), 7j/7',
    description: 'Rats à Fontenay-sous-Bois : maisons, résidences, bureaux du Val de Fontenay. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Fontenay-sous-Bois touche le Bois de Vincennes et s\'étage entre ville haute et ville basse, avec des pavillons, des résidences et le quartier d\'affaires du Val de Fontenay. Le bois est un réservoir de rongeurs qui se rapprochent des habitations à l\'automne.',
      'Pour les bureaux et les entreprises, nous proposons des pièges connectés qui signalent chaque capture : le suivi se fait sans gêner l\'activité et chaque passage donne lieu à un rapport.',
    ],
    lieux: ['Jardins en lisière du Bois de Vincennes', 'Caves et parkings de résidences', 'Bureaux, cuisines d\'entreprise et locaux techniques', 'Sous-sols des pavillons'],
    proches: ['Vincennes', 'Nogent-sur-Marne', 'Le Perreux-sur-Marne', 'Saint-Mandé'],
    guides: ['souris-par-ou-entrent-elles', 'rat-dans-les-murs-cloisons', 'restaurant-plan-lutte-nuisibles'],
    faq: [
      { q: 'Une entreprise doit-elle faire dératiser ses locaux ?', a: 'Les établissements qui manipulent des denrées alimentaires doivent maîtriser les nuisibles dans le cadre de leur plan de maîtrise sanitaire. Pour des bureaux, ce n\'est pas une obligation générale, mais l\'employeur doit assurer des locaux salubres : en cas de rongeurs, une intervention s\'impose.' },
      ...FAQ_COMMUNE('à Fontenay-sous-Bois'),
    ],
  },
  {
    slug: 'villejuif',
    nom: 'Villejuif',
    a: 'à Villejuif',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/villejuif',
    title: 'Dératisation à Villejuif (94), intervention le jour même',
    description: 'Rats et souris à Villejuif : immeubles, pavillons, abords des chantiers du métro. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Sur son plateau, Villejuif a connu de grands chantiers, notamment autour de la gare Villejuif-Institut Gustave-Roussy du Grand Paris Express. Ces travaux souterrains ont déplacé des rongeurs vers les immeubles et les pavillons des alentours.',
      'Les pavillons du plateau laissent souvent entrer les souris par les passages de tuyaux et les portes de garage. Dans les immeubles, ce sont les caves et les locaux poubelles qu\'il faut traiter en priorité.',
    ],
    lieux: ['Abords des chantiers et nouvelles constructions', 'Caves et locaux poubelles', 'Garages et passages de tuyaux des pavillons', 'Commerces de bouche'],
    proches: ['Le Kremlin-Bicêtre', 'Vitry-sur-Seine', 'Cachan', 'L\'Haÿ-les-Roses', 'Chevilly-Larue'],
    guides: ['souris-par-ou-entrent-elles', 'rat-dans-les-murs-cloisons', 'rat-dans-les-toilettes'],
    faq: [
      { q: 'J\'entends grignoter dans les murs : rat ou souris ?', a: 'Des grattements légers et rapides, la nuit, font plutôt penser à des souris. Des bruits plus lourds, des déjections de plus d\'un centimètre et des traces grasses le long des plinthes orientent vers un rat. Le technicien confirme sur place avant de traiter.' },
      ...FAQ_COMMUNE('à Villejuif'),
    ],
  },
  {
    slug: 'vincennes',
    nom: 'Vincennes',
    a: 'à Vincennes',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/vincennes',
    title: 'Dératisation à Vincennes (94), intervention le jour même',
    description: 'Rats à Vincennes : immeubles anciens, cours, restaurants, caves. Postes sécurisés, pièges connectés, colmatage. Certibiocide.',
    contexte: [
      'Vincennes est une ville dense d\'immeubles anciens, de cours intérieures et de commerces, accolée au Bois de Vincennes. Les rats du bois et des réseaux trouvent dans les caves voûtées, les cours et les locaux poubelles des abris faciles d\'accès.',
      'Dans un immeuble ancien, les passages sont nombreux : soupiraux, joints de caves dégradés, anciennes descentes en fonte. Nous traitons les parties communes en lien avec le syndic et bouchons les accès identifiés.',
    ],
    lieux: ['Caves voûtées et soupiraux', 'Cours intérieures et locaux poubelles', 'Cuisines et réserves de restaurants', 'Rez-de-chaussée sur cour'],
    proches: ['Saint-Mandé', 'Fontenay-sous-Bois', 'Montreuil', 'Nogent-sur-Marne'],
    guides: ['rat-dans-les-toilettes', 'restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Des rats dans la cour de l\'immeuble : qui doit agir ?', a: 'La cour, les caves et le local poubelles sont des parties communes : c\'est au syndic de faire intervenir un professionnel. Signalez-lui le problème par écrit. Si les rats entrent aussi chez vous, nous pouvons traiter votre logement en même temps.' },
      ...FAQ_COMMUNE('à Vincennes'),
    ],
  },
  {
    slug: 'alfortville',
    nom: 'Alfortville',
    a: 'à Alfortville',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/alfortville',
    title: 'Dératisation à Alfortville (94), intervention 7j/7',
    description: 'Rats à Alfortville : immeubles, pavillons, quais de Seine et de Marne. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Alfortville occupe la pointe entre la Seine et la Marne, à leur confluence. Avec de l\'eau sur deux côtés, les quais et les réseaux d\'eaux usées hébergent des surmulots qui remontent vers les immeubles et les pavillons des rues proches.',
      'Les rez-de-chaussée et les sous-sols proches des quais sont les plus exposés. Nous combinons postes d\'appâtage sécurisés dans les parties communes et colmatage des passages autour des canalisations.',
    ],
    lieux: ['Quais de Seine et de Marne', 'Sous-sols et rez-de-chaussée proches des berges', 'Locaux poubelles de résidences', 'Jardins et garages des pavillons'],
    proches: ['Maisons-Alfort', 'Vitry-sur-Seine', 'Créteil', 'Ivry-sur-Seine', 'Charenton-le-Pont'],
    guides: ['rat-dans-les-toilettes', 'rat-vide-sanitaire', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Un rat peut-il vraiment remonter par les toilettes ?', a: 'Oui, c\'est rare mais possible : le surmulot nage et remonte les canalisations. Les logements bas proches des réseaux sont les plus concernés. Un clapet anti-retour sur l\'évacuation et le traitement des réseaux de l\'immeuble règlent le problème.' },
      ...FAQ_COMMUNE('à Alfortville'),
    ],
  },
  {
    slug: 'choisy-le-roi',
    nom: 'Choisy-le-Roi',
    a: 'à Choisy-le-Roi',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/choisy-le-roi',
    title: 'Dératisation à Choisy-le-Roi (94), intervention 7j/7',
    description: 'Rats et souris à Choisy-le-Roi : résidences, pavillons, commerces, bords de Seine. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Traversée par la Seine, Choisy-le-Roi associe un centre-ville commerçant autour de la gare, des résidences et des quartiers pavillonnaires. Les berges et les réseaux sont les principales sources de surmulots, qui gagnent ensuite les caves et les locaux à déchets.',
      'Pour les commerces du centre, un suivi régulier avec pièges connectés évite les mauvaises surprises lors d\'un contrôle. Pour les particuliers, un ou deux passages suffisent le plus souvent, avec le colmatage des accès.',
    ],
    lieux: ['Bords de Seine et jardins proches', 'Caves et parkings de résidences', 'Commerces autour de la gare', 'Locaux à déchets'],
    proches: ['Thiais', 'Vitry-sur-Seine', 'Orly', 'Créteil', 'Villeneuve-le-Roi'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-toilettes', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Combien de passages faut-il pour une dératisation ?', a: 'Pour un logement, on compte en général un passage de traitement et un passage de contrôle quelques semaines plus tard. Une copropriété ou un commerce demande souvent un suivi régulier dans le temps. Le nombre de passages est indiqué dans le devis.' },
      ...FAQ_COMMUNE('à Choisy-le-Roi'),
    ],
  },
  {
    slug: 'le-kremlin-bicetre',
    nom: 'Le Kremlin-Bicêtre',
    a: 'au Kremlin-Bicêtre',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/le-kremlin-bicetre',
    title: 'Dératisation au Kremlin-Bicêtre (94), 7j/7',
    description: 'Rats et souris au Kremlin-Bicêtre : immeubles, restaurants, commerces de l\'avenue de Fontainebleau. Postes sécurisés, pièges connectés.',
    contexte: [
      'Collé à la porte d\'Italie, Le Kremlin-Bicêtre est l\'une des communes les plus denses du département, avec beaucoup d\'immeubles, de commerces et de restaurants, notamment le long de l\'avenue de Fontainebleau. Les rongeurs y vivent surtout dans les réseaux, les caves et les locaux à déchets.',
      'Dans une rue commerçante, un seul établissement mal protégé suffit à entretenir une population pour tout l\'îlot. Nous travaillons avec les commerçants et les syndics pour traiter les points sensibles en même temps.',
    ],
    lieux: ['Cuisines et réserves de restaurants', 'Caves et sous-sols d\'immeubles', 'Locaux à déchets et cours', 'Parkings souterrains'],
    proches: ['Villejuif', 'Ivry-sur-Seine', 'Gentilly', 'Arcueil'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Que risque un restaurant en cas de rongeurs ?', a: 'Lors d\'un contrôle sanitaire, des traces de rongeurs peuvent entraîner une mise en demeure, voire une fermeture administrative. Un plan de lutte avec passages réguliers et rapports écrits permet de montrer que le risque est maîtrisé.' },
      ...FAQ_COMMUNE('au Kremlin-Bicêtre'),
    ],
  },
  {
    slug: 'charenton-le-pont',
    nom: 'Charenton-le-Pont',
    a: 'à Charenton-le-Pont',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/charenton-le-pont',
    title: 'Dératisation à Charenton-le-Pont (94), 7j/7',
    description: 'Rats à Charenton-le-Pont : copropriétés, caves, commerces, bords de Seine. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Entre le Bois de Vincennes, la Seine et la Marne, Charenton-le-Pont est une ville d\'immeubles et de copropriétés, avec le quartier de Bercy à l\'ouest. Les caves, les parkings et les locaux poubelles sont les endroits où l\'on trouve le plus souvent des rongeurs.',
      'Nous sommes voisins : notre siège est à Saint-Maurice, juste à côté. Nous intervenons rapidement dans les copropriétés et remettons au syndic un rapport détaillé après chaque passage.',
    ],
    lieux: ['Caves et parkings de copropriétés', 'Locaux poubelles', 'Quais et bords de Seine', 'Commerces et réserves'],
    proches: ['Saint-Maurice', 'Maisons-Alfort', 'Ivry-sur-Seine', 'Saint-Mandé', 'Alfortville'],
    guides: ['rat-dans-les-toilettes', 'rongeur-moteur-voiture-cables', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Faut-il traiter tout le parking si un seul box a des rats ?', a: 'Oui, en général. Les rats circulent dans tout le parking et passent d\'un box à l\'autre. Le traitement se fait dans les parties communes, à la demande du syndic, et le propriétaire du box concerné doit retirer ce qui peut servir de nourriture ou de nid.' },
      ...FAQ_COMMUNE('à Charenton-le-Pont'),
    ],
  },
  {
    slug: 'saint-maurice',
    nom: 'Saint-Maurice',
    a: 'à Saint-Maurice',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/saint-maurice',
    title: 'Dératisation à Saint-Maurice (94), intervention 7j/7',
    description: 'Rats à Saint-Maurice, où se trouve notre siège : maisons, copropriétés, bords de Marne. Postes sécurisés, pièges connectés.',
    contexte: [
      'Saint-Maurice est notre commune : le siège d\'Allo Nuisible IDF est rue du Val d\'Osne. Coincée entre le Bois de Vincennes et la Marne, la ville est exposée des deux côtés : rongeurs du bois en lisière, surmulots des berges et des réseaux côté rivière.',
      'Les maisons de Gravelle et les copropriétés en pente vers la Marne ont souvent des sous-sols et des caves où les rats s\'installent en hiver. Nous les connaissons bien et pouvons venir très vite.',
    ],
    lieux: ['Sous-sols et caves en pente vers la Marne', 'Jardins en lisière du Bois de Vincennes', 'Parkings de copropriétés', 'Regards et évacuations'],
    proches: ['Charenton-le-Pont', 'Maisons-Alfort', 'Joinville-le-Pont', 'Saint-Maur-des-Fossés'],
    guides: ['rat-vide-sanitaire', 'souris-par-ou-entrent-elles', 'rat-dans-les-toilettes'],
    faq: [
      { q: 'Où se trouve Allo Nuisible IDF ?', a: 'Notre siège est au 6 bis rue du Val d\'Osne, à Saint-Maurice. Nos techniciens se déplacent à domicile : il n\'y a pas d\'accueil du public, appelez le 07 68 07 72 19 pour fixer une intervention.' },
      ...FAQ_COMMUNE('à Saint-Maurice'),
    ],
  },
  {
    slug: 'thiais',
    nom: 'Thiais',
    a: 'à Thiais',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/thiais',
    title: 'Dératisation à Thiais (94), intervention le jour même',
    description: 'Rats et souris à Thiais : pavillons, commerces, entrepôts et zones d\'activités. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Thiais associe des quartiers pavillonnaires et de grandes zones commerciales et logistiques, avec le centre commercial Belle Épine et la proximité du marché de Rungis. Les zones de stockage et de déchets alimentaires attirent les rongeurs, qui se dispersent ensuite vers les habitations.',
      'Pour les commerces et les entrepôts, nous installons un réseau de postes numérotés avec un plan et un suivi daté. Pour les pavillons, nous traitons et bouchons les accès au garage et au sous-sol.',
    ],
    lieux: ['Entrepôts et quais de chargement', 'Locaux déchets des commerces', 'Garages et sous-sols des pavillons', 'Haies et abris de jardin'],
    proches: ['Choisy-le-Roi', 'Orly', 'Rungis', 'Chevilly-Larue', 'Vitry-sur-Seine'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rongeur-moteur-voiture-cables', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Comment se passe une dératisation dans un entrepôt ?', a: 'Nous posons des postes d\'appâtage sécurisés et numérotés le long des murs et autour du bâtiment, reportés sur un plan. Chaque passage est consigné : consommation des appâts, captures, actions correctives. Ces documents servent lors des audits et des contrôles.' },
      ...FAQ_COMMUNE('à Thiais'),
    ],
  },
  {
    slug: 'cachan',
    nom: 'Cachan',
    a: 'à Cachan',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/cachan',
    title: 'Dératisation à Cachan (94), intervention le jour même',
    description: 'Rats et souris à Cachan : pavillons, résidences, vallée de la Bièvre. Postes sécurisés, pièges mécaniques et connectés. Certibiocide.',
    contexte: [
      'Cachan est construite sur les pentes de la vallée de la Bièvre, une rivière aujourd\'hui en grande partie couverte, et traversée par l\'aqueduc de la Vanne. Les pavillons et leurs jardins dominent, avec des résidences étudiantes et des immeubles autour du centre.',
      'Sur les terrains en pente, les sous-sols et les caves sont souvent humides et proches des réseaux : c\'est là que les rats s\'installent en premier. Les souris, elles, entrent par les passages de tuyaux et les bas de portes.',
    ],
    lieux: ['Sous-sols et caves humides', 'Jardins en pente et abris', 'Résidences et locaux poubelles', 'Passages de tuyaux et gaines'],
    proches: ['Arcueil', 'L\'Haÿ-les-Roses', 'Villejuif', 'Bagneux', 'Bourg-la-Reine'],
    guides: ['souris-par-ou-entrent-elles', 'rat-vide-sanitaire', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Les souris reviennent chaque hiver : que faire ?', a: 'Si elles reviennent, c\'est qu\'un accès est resté ouvert. Après le traitement, nous repérons et bouchons les passages (laine d\'acier, mastic, grilles fines). C\'est cette étape qui évite le retour l\'hiver suivant.' },
      ...FAQ_COMMUNE('à Cachan'),
    ],
  },
  // ── Lot 4 : les 17 communes moyennes restantes du Val-de-Marne ──
  {
    slug: 'villeneuve-saint-georges',
    nom: 'Villeneuve-Saint-Georges',
    a: 'à Villeneuve-Saint-Georges',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/villeneuve-saint-georges',
    title: 'Dératisation à Villeneuve-Saint-Georges (94), 7j/7',
    description: 'Rats et souris à Villeneuve-Saint-Georges : maisons, immeubles, bords de Seine et de l\'Yerres. Postes sécurisés, pièges connectés.',
    contexte: [
      'Villeneuve-Saint-Georges est située au confluent de la Seine et de l\'Yerres, avec un centre ancien, des quartiers pavillonnaires sur les coteaux et de grandes emprises ferroviaires. Les berges et les réseaux offrent aux surmulots de l\'eau et des abris toute l\'année.',
      'Lors des crues de l\'Yerres ou de la Seine, les rats quittent les zones inondées et remontent vers les caves et les sous-sols. Après un épisode de montée des eaux, il faut vérifier les regards, les soupiraux et les évacuations.',
    ],
    lieux: ['Caves et sous-sols des quartiers bas', 'Berges de l\'Yerres et de la Seine', 'Caves et murs du centre ancien', 'Jardins des coteaux et abris'],
    proches: ['Valenton', 'Villeneuve-le-Roi', 'Limeil-Brévannes', 'Crosne', 'Choisy-le-Roi'],
    guides: ['rat-vide-sanitaire', 'rat-dans-les-toilettes', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Que faire après une inondation de cave si l\'on voit des rats ?', a: 'Ne touchez pas les déjections ni l\'eau stagnante à mains nues : les rats peuvent transmettre la leptospirose. Faites sécher et nettoyer la cave, puis faites traiter et boucher les passages (soupiraux, regards, canalisations) pour que les rats ne s\'y réinstallent pas.' },
      ...FAQ_COMMUNE('à Villeneuve-Saint-Georges'),
    ],
  },
  {
    slug: 'l-hay-les-roses',
    nom: 'L\'Haÿ-les-Roses',
    a: 'à L\'Haÿ-les-Roses',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/l-hay-les-roses',
    title: 'Dératisation à L\'Haÿ-les-Roses (94), 7j/7',
    description: 'Rats et souris à L\'Haÿ-les-Roses : pavillons, jardins, résidences. Postes sécurisés, pièges mécaniques et connectés, colmatage.',
    contexte: [
      'Connue pour sa roseraie, L\'Haÿ-les-Roses est une ville largement pavillonnaire, avec beaucoup de jardins, et des résidences autour de Lallier et du centre. Les souris y entrent surtout à l\'automne, les rats circulent dans les jardins et les réseaux.',
      'Dans un pavillon, le garage, le sous-sol et les passages de tuyaux sont les accès les plus fréquents. Nous traitons et bouchons ces passages en une seule intervention.',
    ],
    lieux: ['Garages et sous-sols des pavillons', 'Jardins, composts et abris', 'Caves et locaux poubelles des résidences', 'Passages de tuyaux et gaines'],
    proches: ['Chevilly-Larue', 'Fresnes', 'Villejuif', 'Cachan', 'Thiais'],
    guides: ['souris-par-ou-entrent-elles', 'rongeur-moteur-voiture-cables', 'rats-dans-les-combles'],
    faq: [
      { q: 'Un compost attire-t-il les rats ?', a: 'Oui, s\'il reçoit des restes de viande, de poisson, de produits laitiers ou de pain, ou s\'il est ouvert au sol. Un composteur fermé, posé sur un grillage fin, et uniquement des déchets végétaux limitent fortement le risque.' },
      ...FAQ_COMMUNE('à L\'Haÿ-les-Roses'),
    ],
  },
  {
    slug: 'villiers-sur-marne',
    nom: 'Villiers-sur-Marne',
    a: 'à Villiers-sur-Marne',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/villiers-sur-marne',
    title: 'Dératisation à Villiers-sur-Marne (94), 7j/7',
    description: 'Rats et souris à Villiers-sur-Marne : pavillons, résidences, abords des chantiers. Postes sécurisés, pièges connectés, colmatage.',
    contexte: [
      'Villiers-sur-Marne associe de nombreux pavillons, des quartiers de résidences et des espaces boisés en limite de commune. Les grands chantiers de transport autour de la future gare Bry-Villiers-Champigny ont remué les sols et déplacé une partie des rongeurs.',
      'Quand des rats apparaissent soudainement dans un quartier calme, la cause est souvent extérieure : chantier, démolition, réseau ouvert. Nous traitons votre maison et vous aidons à fermer les accès pour qu\'elle ne serve pas de refuge.',
    ],
    lieux: ['Pavillons proches des chantiers', 'Garages et sous-sols', 'Jardins en lisière des bois', 'Caves de résidences'],
    proches: ['Champigny-sur-Marne', 'Bry-sur-Marne', 'Le Plessis-Trévise', 'Chennevières-sur-Marne'],
    guides: ['rat-dans-les-murs-cloisons', 'souris-par-ou-entrent-elles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Des rats sont apparus depuis le début d\'un chantier voisin : est-ce lié ?', a: 'C\'est fréquent. Les terrassements détruisent les terriers et les galeries, et les rats cherchent un nouvel abri à proximité. Bouchez les accès de votre maison et signalez le problème au maître d\'ouvrage du chantier, qui doit aussi gérer les nuisibles.' },
      ...FAQ_COMMUNE('à Villiers-sur-Marne'),
    ],
  },
  {
    slug: 'fresnes',
    nom: 'Fresnes',
    a: 'à Fresnes',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/fresnes',
    title: 'Dératisation à Fresnes (94), intervention le jour même',
    description: 'Rats et souris à Fresnes : pavillons, résidences, commerces. Postes sécurisés, pièges mécaniques et connectés, colmatage. Certibiocide.',
    contexte: [
      'Fresnes est une ville résidentielle du sud du département, entre quartiers pavillonnaires, grandes résidences et axes autoroutiers. Les talus et les espaces verts en bord de voies abritent des rongeurs qui gagnent ensuite les jardins et les sous-sols.',
      'En résidence, les rats s\'installent dans les locaux poubelles et les caves, puis circulent par les gaines techniques. Le traitement couvre les parties communes, en lien avec le bailleur ou le syndic.',
    ],
    lieux: ['Locaux poubelles et caves de résidences', 'Jardins en bordure des voies', 'Garages et sous-sols', 'Gaines techniques'],
    proches: ['L\'Haÿ-les-Roses', 'Chevilly-Larue', 'Rungis', 'Antony', 'Wissous'],
    guides: ['rat-dans-les-toilettes', 'souris-par-ou-entrent-elles', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Locataire en résidence : qui contacter en cas de rats ?', a: 'Prévenez d\'abord votre bailleur ou le gardien par écrit : les parties communes sont à leur charge, et le logement doit être exempt de nuisibles. Si les rats sont dans votre logement, le bailleur doit organiser le traitement, sauf si l\'infestation vient d\'un défaut d\'entretien de votre part.' },
      ...FAQ_COMMUNE('à Fresnes'),
    ],
  },
  {
    slug: 'limeil-brevannes',
    nom: 'Limeil-Brévannes',
    a: 'à Limeil-Brévannes',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/limeil-brevannes',
    title: 'Dératisation à Limeil-Brévannes (94), 7j/7',
    description: 'Rats et souris à Limeil-Brévannes : maisons, nouveaux quartiers, jardins. Postes sécurisés, pièges mécaniques et connectés. Certibiocide.',
    contexte: [
      'Limeil-Brévannes s\'est beaucoup construite ces dernières années, avec de nouveaux quartiers à côté des pavillons plus anciens et d\'espaces encore agricoles ou naturels. Les rongeurs des champs et des friches se rapprochent des habitations à l\'automne.',
      'Dans les constructions récentes, les souris passent par les gaines électriques, les passages de tuyaux et les vides techniques mal rebouchés. Dans les maisons plus anciennes, ce sont plutôt les sous-sols et les garages.',
    ],
    lieux: ['Gaines et vides techniques des constructions récentes', 'Garages et sous-sols', 'Jardins en limite des champs', 'Abris et tas de bois'],
    proches: ['Valenton', 'Boissy-Saint-Léger', 'Villeneuve-Saint-Georges', 'Sucy-en-Brie', 'Créteil'],
    guides: ['souris-par-ou-entrent-elles', 'rat-dans-les-murs-cloisons', 'lerot-grenier-combles'],
    faq: [
      { q: 'Une maison neuve peut-elle avoir des souris ?', a: 'Oui. Les gaines, les passages de câbles et de tuyaux et les jonctions de cloisons sont parfois mal rebouchés à la construction. Une souris passe par un trou de la taille d\'un crayon. Si la maison est sous garantie, signalez les défauts d\'étanchéité au constructeur.' },
      ...FAQ_COMMUNE('à Limeil-Brévannes'),
    ],
  },
  {
    slug: 'orly',
    nom: 'Orly',
    a: 'à Orly',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/orly',
    title: 'Dératisation à Orly (94), intervention le jour même',
    description: 'Rats et souris à Orly : résidences, pavillons, commerces, bords de Seine. Postes sécurisés, pièges connectés, colmatage. Certibiocide.',
    contexte: [
      'Orly s\'étend des bords de Seine jusqu\'au plateau, à côté de l\'aéroport. La ville réunit grandes résidences, quartiers pavillonnaires et activités liées à l\'aéroport et au marché de Rungis voisin. Les zones de stockage et de déchets attirent les rongeurs.',
      'Dans les grandes résidences, le traitement est efficace s\'il est mené à l\'échelle du bâtiment : caves, vide-ordures, locaux poubelles et logements signalés en même temps.',
    ],
    lieux: ['Caves et vide-ordures des résidences', 'Bords de Seine', 'Entrepôts et locaux d\'activité', 'Jardins des pavillons'],
    proches: ['Choisy-le-Roi', 'Thiais', 'Villeneuve-le-Roi', 'Rungis', 'Paray-Vieille-Poste'],
    guides: ['rat-dans-les-toilettes', 'restaurant-plan-lutte-nuisibles', 'rat-vide-sanitaire'],
    faq: [
      { q: 'Pourquoi traiter tout l\'immeuble et pas seulement mon appartement ?', a: 'Les rats et les souris circulent entre les logements par les caves, les gaines et les colonnes. Traiter un seul appartement les déplace chez le voisin, et ils reviennent. Un traitement coordonné avec le bailleur règle le problème durablement.' },
      ...FAQ_COMMUNE('à Orly'),
    ],
  },
  {
    slug: 'arcueil',
    nom: 'Arcueil',
    a: 'à Arcueil',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/arcueil',
    title: 'Dératisation à Arcueil (94), intervention le jour même',
    description: 'Rats et souris à Arcueil : immeubles, pavillons, vallée de la Bièvre. Postes sécurisés, pièges mécaniques et connectés. Certibiocide.',
    contexte: [
      'Arcueil est installée dans la vallée de la Bièvre, une rivière aujourd\'hui couverte, et traversée par l\'aqueduc. Ville dense aux portes de Paris, elle mêle immeubles, petites maisons sur les pentes et activités. Les réseaux souterrains et les caves humides sont les lieux préférés des surmulots.',
      'Sur les terrains en pente, l\'eau s\'accumule en bas des parcelles et dans les sous-sols : c\'est là que les rats s\'installent. Le traitement s\'accompagne du colmatage des soupiraux et des regards.',
    ],
    lieux: ['Caves et sous-sols humides', 'Regards et réseaux', 'Cours et locaux poubelles', 'Jardins en pente'],
    proches: ['Cachan', 'Gentilly', 'Le Kremlin-Bicêtre', 'Villejuif', 'Bagneux'],
    guides: ['rat-vide-sanitaire', 'rat-dans-les-toilettes', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Comment savoir si les rats viennent des égouts ?', a: 'Des traces humides et grasses près des regards, des déjections au pied des canalisations, ou un rat qui apparaît dans les toilettes ou une évacuation sont des signes typiques. Un clapet anti-retour et le colmatage autour des canalisations bloquent cette voie.' },
      ...FAQ_COMMUNE('à Arcueil'),
    ],
  },
  {
    slug: 'saint-mande',
    nom: 'Saint-Mandé',
    a: 'à Saint-Mandé',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/saint-mande',
    title: 'Dératisation à Saint-Mandé (94), intervention le jour même',
    description: 'Rats à Saint-Mandé : immeubles anciens, caves, commerces, abords du Bois de Vincennes. Postes sécurisés, pièges connectés.',
    contexte: [
      'Petite ville très dense collée à Paris, Saint-Mandé est bordée par le Bois de Vincennes et le lac de Saint-Mandé. Ses immeubles anciens, avec caves et cours, côtoient de nombreux commerces de bouche. Le bois et les réseaux fournissent un flux régulier de rongeurs.',
      'Dans ces immeubles, le problème se règle à l\'échelle de la copropriété : caves, cours et locaux poubelles. Nous intervenons à la demande du syndic et remettons un rapport après chaque passage.',
    ],
    lieux: ['Caves d\'immeubles anciens', 'Cours et locaux poubelles', 'Commerces de bouche et réserves', 'Rez-de-chaussée côté Bois'],
    proches: ['Vincennes', 'Saint-Maurice', 'Charenton-le-Pont', 'Fontenay-sous-Bois'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons', 'rat-dans-les-toilettes'],
    faq: [
      { q: 'Le Bois de Vincennes amène-t-il des rats dans les immeubles voisins ?', a: 'Le bois abrite des rongeurs, mais ce sont surtout les déchets et les caves mal fermées qui les attirent dans les immeubles. Des poubelles fermées, des soupiraux grillagés et des caves rangées réduisent fortement les entrées.' },
      ...FAQ_COMMUNE('à Saint-Mandé'),
    ],
  },
  {
    slug: 'villeneuve-le-roi',
    nom: 'Villeneuve-le-Roi',
    a: 'à Villeneuve-le-Roi',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/villeneuve-le-roi',
    title: 'Dératisation à Villeneuve-le-Roi (94), 7j/7',
    description: 'Rats et souris à Villeneuve-le-Roi : pavillons, jardins, bords de Seine. Postes sécurisés, pièges mécaniques et connectés. Certibiocide.',
    contexte: [
      'Villeneuve-le-Roi est une commune très pavillonnaire, entre la Seine et le plateau proche de l\'aéroport d\'Orly. Les jardins, les sous-sols et la proximité du fleuve offrent aux rats et aux souris de nombreux abris.',
      'Les quartiers proches de la Seine sont exposés lors des crues : les rongeurs remontent alors vers les maisons. Sur le plateau, ce sont plutôt les souris qui entrent à l\'automne par les garages et les passages de tuyaux.',
    ],
    lieux: ['Sous-sols des maisons proches de la Seine', 'Garages et passages de tuyaux', 'Jardins, composts et abris', 'Regards et évacuations'],
    proches: ['Orly', 'Ablon-sur-Seine', 'Villeneuve-Saint-Georges', 'Choisy-le-Roi'],
    guides: ['souris-par-ou-entrent-elles', 'rat-vide-sanitaire', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Rats dans le garage : faut-il craindre pour la voiture ?', a: 'Oui, les rongeurs aiment la chaleur du moteur et peuvent ronger les câbles et les durites. Ne laissez pas de nourriture (croquettes, graines) dans le garage, bouchez le bas de la porte et faites traiter si vous voyez des traces.' },
      ...FAQ_COMMUNE('à Villeneuve-le-Roi'),
    ],
  },
  {
    slug: 'joinville-le-pont',
    nom: 'Joinville-le-Pont',
    a: 'à Joinville-le-Pont',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/joinville-le-pont',
    title: 'Dératisation à Joinville-le-Pont (94), 7j/7',
    description: 'Rats à Joinville-le-Pont : bords de Marne, maisons, copropriétés, restaurants. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Joinville-le-Pont est traversée par la Marne, avec ses îles, ses quais et ses établissements en bord de rivière, et touche le Bois de Vincennes. Entre l\'eau, le bois et les restaurants, les surmulots y trouvent tout ce qu\'il leur faut.',
      'Les maisons et les copropriétés proches des quais doivent surveiller les sous-sols et les locaux poubelles. Pour les restaurants en bord de Marne, un suivi régulier avec pièges connectés évite les mauvaises surprises.',
    ],
    lieux: ['Quais et bords de Marne', 'Restaurants et terrasses en bord de rivière', 'Sous-sols et caves', 'Locaux poubelles'],
    proches: ['Saint-Maurice', 'Saint-Maur-des-Fossés', 'Champigny-sur-Marne', 'Nogent-sur-Marne'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-toilettes', 'rat-vide-sanitaire'],
    faq: [
      { q: 'Les rats nagent-ils vraiment ?', a: 'Oui, le surmulot est un bon nageur. Il vit souvent le long des berges et circule dans les réseaux d\'eaux usées, ce qui explique sa présence près de la Marne et dans les sous-sols des maisons proches.' },
      ...FAQ_COMMUNE('à Joinville-le-Pont'),
    ],
  },
  {
    slug: 'le-plessis-trevise',
    nom: 'Le Plessis-Trévise',
    a: 'au Plessis-Trévise',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/le-plessis-trevise',
    title: 'Dératisation au Plessis-Trévise (94), 7j/7',
    description: 'Rats et souris au Plessis-Trévise : pavillons, grands jardins, lisières boisées. Postes sécurisés, pièges mécaniques et connectés.',
    contexte: [
      'Le Plessis-Trévise est une ville verte et résidentielle, faite surtout de pavillons avec de grands jardins arborés, à proximité de bois. Ce cadre plaît aussi aux rongeurs, en particulier à l\'automne quand ils cherchent un abri chaud.',
      'Dans les grandes maisons, les rats et les souris utilisent les combles, les sous-sols et les abris de jardin. Un traitement efficace couvre la maison et ses dépendances, avec le colmatage des accès.',
    ],
    lieux: ['Combles et isolation', 'Sous-sols et garages', 'Abris de jardin et tas de bois', 'Haies et lisières boisées'],
    proches: ['Villiers-sur-Marne', 'Chennevières-sur-Marne', 'La Queue-en-Brie', 'Pontault-Combault'],
    guides: ['lerot-grenier-combles', 'rats-dans-les-combles', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Bruits la nuit dans les combles : rat, souris ou lérot ?', a: 'Les souris font des bruits légers et rapides, les rats des bruits plus lourds. Près des bois, des courses bruyantes en automne peuvent venir d\'un lérot, un petit rongeur protégé par d\'autres règles. Le technicien identifie l\'animal avant de choisir la méthode.' },
      ...FAQ_COMMUNE('au Plessis-Trévise'),
    ],
  },
  {
    slug: 'chevilly-larue',
    nom: 'Chevilly-Larue',
    a: 'à Chevilly-Larue',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/chevilly-larue',
    title: 'Dératisation à Chevilly-Larue (94), 7j/7',
    description: 'Rats et souris à Chevilly-Larue : pavillons, résidences, entrepôts et activités. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Chevilly-Larue jouxte le marché international de Rungis, dont une partie est sur son territoire, et accueille de nombreuses activités logistiques. Les flux de denrées et de déchets attirent les rongeurs, qui se dispersent ensuite vers les quartiers d\'habitation.',
      'Côté habitations, le centre ancien, les pavillons et les résidences proches de l\'A86 reçoivent surtout des souris à l\'automne et des rats le long des talus. Un rongeur repéré dans une cuisine vient rarement de loin : il a trouvé une entrée, souvent derrière l\'électroménager ou sous l\'évier.',
    ],
    lieux: ['Cuisines : derrière le four et le réfrigérateur', 'Talus et abords de l\'A86', 'Ateliers et petites entreprises', 'Caves de résidences'],
    proches: ['Rungis', 'L\'Haÿ-les-Roses', 'Thiais', 'Villejuif', 'Fresnes'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rongeur-moteur-voiture-cables', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Une entreprise alimentaire doit-elle avoir un plan de lutte contre les rongeurs ?', a: 'Oui. Les exploitants du secteur alimentaire doivent maîtriser les nuisibles dans le cadre de leur plan de maîtrise sanitaire. Un plan de lutte écrit, avec postes numérotés et comptes rendus de passage, permet de le démontrer lors d\'un contrôle.' },
      ...FAQ_COMMUNE('à Chevilly-Larue'),
    ],
  },
  {
    slug: 'chennevieres-sur-marne',
    nom: 'Chennevières-sur-Marne',
    a: 'à Chennevières-sur-Marne',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/chennevieres-sur-marne',
    title: 'Dératisation à Chennevières-sur-Marne (94), 7j/7',
    description: 'Rats et souris à Chennevières-sur-Marne : pavillons, jardins en coteau, résidences. Postes sécurisés, pièges mécaniques et connectés.',
    contexte: [
      'Chennevières-sur-Marne domine la Marne depuis son coteau, avec des pavillons et des jardins en pente, et des résidences sur le plateau. En bas du coteau, les sous-sols et les jardins proches de la rivière sont les plus exposés aux surmulots.',
      'Les murs de soutènement, les escaliers de jardin et les abris adossés à la pente offrent beaucoup de cachettes. Nous repérons les terriers et les passages avant de choisir le dispositif.',
    ],
    lieux: ['Murs de soutènement et talus', 'Sous-sols des maisons en pente', 'Abris et tas de bois', 'Caves de résidences'],
    proches: ['Champigny-sur-Marne', 'Ormesson-sur-Marne', 'Sucy-en-Brie', 'Saint-Maur-des-Fossés', 'Le Plessis-Trévise'],
    guides: ['rat-vide-sanitaire', 'souris-par-ou-entrent-elles', 'lerot-grenier-combles'],
    faq: [
      { q: 'Peut-on boucher soi-même un terrier de rat ?', a: 'Reboucher un terrier actif sans traitement ne sert à rien : les rats en creusent un autre à côté, parfois vers la maison. Il faut d\'abord traiter, vérifier qu\'il n\'y a plus d\'activité, puis combler le terrier et protéger les accès au bâtiment.' },
      ...FAQ_COMMUNE('à Chennevières-sur-Marne'),
    ],
  },
  {
    slug: 'gentilly',
    nom: 'Gentilly',
    a: 'à Gentilly',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/gentilly',
    title: 'Dératisation à Gentilly (94), intervention le jour même',
    description: 'Rats et souris à Gentilly : immeubles, commerces, caves, vallée de la Bièvre. Postes sécurisés, pièges connectés, colmatage. Certibiocide.',
    contexte: [
      'Gentilly est une petite ville dense collée au périphérique parisien, dans la vallée de la Bièvre. Immeubles, résidences, bureaux et commerces s\'y côtoient. Les réseaux souterrains, les parkings et les locaux poubelles sont les principaux lieux de vie des rats.',
      'Près des grands axes, les rongeurs circulent le long des talus et des réseaux techniques. Nous traitons les points sensibles du bâtiment et bouchons les passages vers les logements.',
    ],
    lieux: ['Parkings souterrains', 'Locaux poubelles et caves', 'Réseaux et regards', 'Commerces et réserves'],
    proches: ['Arcueil', 'Le Kremlin-Bicêtre', 'Villejuif', 'Cachan'],
    guides: ['rongeur-moteur-voiture-cables', 'rat-dans-les-toilettes', 'restaurant-plan-lutte-nuisibles'],
    faq: [
      { q: 'Des rats dans le parking souterrain : est-ce grave ?', a: 'Oui, ils peuvent abîmer les câbles des voitures et remonter vers les logements par les gaines et les escaliers. Le traitement se fait dans tout le parking, à la demande du syndic ou du bailleur, avec des postes sécurisés et un suivi.' },
      ...FAQ_COMMUNE('à Gentilly'),
    ],
  },
  {
    slug: 'bonneuil-sur-marne',
    nom: 'Bonneuil-sur-Marne',
    a: 'à Bonneuil-sur-Marne',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/bonneuil-sur-marne',
    title: 'Dératisation à Bonneuil-sur-Marne (94), 7j/7',
    description: 'Rats et souris à Bonneuil-sur-Marne : port, entrepôts, zones d\'activités, logements. Postes sécurisés, pièges connectés. Certibiocide.',
    contexte: [
      'Bonneuil-sur-Marne accueille un grand port fluvial et de vastes zones d\'activités, à côté de quartiers d\'habitation. Quais, entrepôts, stockages et bord de Marne forment un milieu très favorable aux surmulots.',
      'Pour les entreprises du port et des zones d\'activités, nous mettons en place un réseau de postes autour des bâtiments, avec un plan et un rapport à chaque passage. Pour les logements, nous traitons et colmatons les accès.',
    ],
    lieux: ['Quais et entrepôts du port', 'Zones de stockage et déchets', 'Bords de Marne', 'Caves et locaux poubelles des résidences'],
    proches: ['Créteil', 'Saint-Maur-des-Fossés', 'Sucy-en-Brie', 'Limeil-Brévannes'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Comment protéger un entrepôt des rongeurs ?', a: 'En combinant trois choses : des postes d\'appâtage sécurisés autour et à l\'intérieur du bâtiment, des portes et quais qui ferment bien (brosses, joints), et des stocks surélevés et éloignés des murs. Un suivi régulier permet de réagir dès les premières traces.' },
      ...FAQ_COMMUNE('à Bonneuil-sur-Marne'),
    ],
  },
  {
    slug: 'boissy-saint-leger',
    nom: 'Boissy-Saint-Léger',
    a: 'à Boissy-Saint-Léger',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/boissy-saint-leger',
    title: 'Dératisation à Boissy-Saint-Léger (94), 7j/7',
    description: 'Rats et souris à Boissy-Saint-Léger : maisons, résidences, lisières de forêt. Postes sécurisés, pièges mécaniques et connectés.',
    contexte: [
      'Boissy-Saint-Léger est entourée d\'espaces boisés, dont la forêt Notre-Dame et le domaine de Grosbois. Pavillons et résidences en lisière voient arriver souris, rats et parfois lérots quand le froid s\'installe.',
      'Les maisons proches des bois doivent surveiller les combles, les sous-sols et les abris de jardin. Nous adaptons la méthode : pièges mécaniques ou connectés si vous avez des animaux, postes d\'appâtage verrouillés sinon.',
    ],
    lieux: ['Combles et greniers', 'Sous-sols et garages', 'Jardins en lisière de forêt', 'Caves et locaux poubelles des résidences'],
    proches: ['Sucy-en-Brie', 'Limeil-Brévannes', 'Villecresnes', 'Marolles-en-Brie', 'Valenton'],
    guides: ['lerot-grenier-combles', 'souris-par-ou-entrent-elles', 'rats-dans-les-combles'],
    faq: [
      { q: 'J\'ai un chien et un chat : la dératisation est-elle possible ?', a: 'Oui. Les postes d\'appâtage sont verrouillés et inaccessibles aux animaux, et vous pouvez aussi choisir des pièges mécaniques ou connectés, sans raticide. Signalez vos animaux au technicien pour qu\'il place les dispositifs en conséquence.' },
      ...FAQ_COMMUNE('à Boissy-Saint-Léger'),
    ],
  },
  {
    slug: 'valenton',
    nom: 'Valenton',
    a: 'à Valenton',
    code: '94',
    departement: 'Val-de-Marne',
    zoneHref: '/zones/val-de-marne/valenton',
    title: 'Dératisation à Valenton (94), intervention le jour même',
    description: 'Rats et souris à Valenton : pavillons, résidences, zones d\'activités. Postes sécurisés, pièges mécaniques et connectés. Certibiocide.',
    contexte: [
      'Valenton associe des quartiers pavillonnaires, des résidences, de grandes zones d\'activités et une importante station de traitement des eaux usées. Les réseaux d\'assainissement et les espaces ouverts sont favorables aux surmulots.',
      'Les maisons proches des zones d\'activités ou des espaces en friche voient parfois arriver des rats d\'un coup. Nous traitons, puis fermons les accès au sous-sol, au garage et autour des canalisations.',
    ],
    lieux: ['Sous-sols et garages', 'Jardins proches des friches', 'Locaux poubelles des résidences', 'Regards et canalisations'],
    proches: ['Villeneuve-Saint-Georges', 'Limeil-Brévannes', 'Créteil', 'Bonneuil-sur-Marne', 'Choisy-le-Roi'],
    guides: ['rat-dans-les-toilettes', 'rat-vide-sanitaire', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Comment empêcher un rat de remonter par les canalisations ?', a: 'Le plus efficace est un clapet anti-retour sur l\'évacuation principale, posé par un plombier. Il laisse sortir les eaux usées mais bloque le passage des rats. Il se combine avec le traitement des réseaux et le colmatage autour des tuyaux.' },
      ...FAQ_COMMUNE('à Valenton'),
    ],
  },
  // ── Lot 5 : Paris (arrondissements les plus proches du siège) et Hauts-de-Seine (villes les plus peuplées), 01/11/2026 ──
  {
    slug: 'paris-12',
    nom: 'Paris 12e',
    a: 'à Paris 12e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 12e (75), intervention 7j/7',
    description: 'Rats à Paris 12e : Bercy, gare de Lyon, Daumesnil, caves et cours d\'immeubles. Postes verrouillés, colmatage, garantie 1 an. Devis gratuit.',
    contexte: [
      'Le 12e arrondissement touche le Bois de Vincennes et réunit des quartiers très différents : la gare de Lyon, Bercy et ses anciens entrepôts, le marché d\'Aligre, la Coulée verte. Entre espaces verts, réseaux, commerces de bouche et immeubles anciens, les surmulots trouvent tout ce qu\'il leur faut.',
      'C\'est l\'arrondissement voisin de notre siège à Saint-Maurice : nous y intervenons très vite, en appartement comme en copropriété ou en commerce.',
    ],
    lieux: ['Caves d\'immeubles haussmanniens', 'Cours et locaux poubelles', 'Commerces de bouche et marchés', 'Abords du Bois de Vincennes'],
    proches: ['Paris 11e', 'Paris 20e', 'Paris 13e', 'Charenton-le-Pont', 'Saint-Mandé'],
    guides: ['rat-dans-les-toilettes', 'restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Un marché alimentaire attire-t-il les rats dans les immeubles voisins ?', a: 'Oui, les déchets alimentaires d\'un marché sont une source de nourriture régulière. Les immeubles proches doivent surtout protéger leurs caves et locaux poubelles : portes qui ferment, soupiraux grillagés, poubelles fermées.' },
      ...FAQ_COMMUNE('à Paris 12e'),
    ],
  },
  {
    slug: 'paris-13',
    nom: 'Paris 13e',
    a: 'à Paris 13e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 13e (75), intervention 7j/7',
    description: 'Dératisation à Paris 13e : grands ensembles sur dalle, parkings, locaux à déchets, commerces. Postes verrouillés, suivi. Devis gratuit.',
    contexte: [
      'Le 13e mêle les grandes tours des Olympiades, le nouveau quartier Paris Rive Gauche au bord de la Seine, les petites maisons de la Butte-aux-Cailles et de nombreux restaurants. Dalles, parkings souterrains et locaux techniques forment un réseau où les rats circulent à l\'abri.',
      'Dans les grands ensembles sur dalle, un rongeur repéré à un étage vient souvent des parkings ou des locaux à déchets du niveau inférieur : c\'est là que nous commençons.',
    ],
    lieux: ['Parkings souterrains et dalles', 'Locaux à déchets des tours', 'Cuisines et réserves de restaurants', 'Quais de Seine'],
    proches: ['Paris 12e', 'Paris 5e', 'Paris 14e', 'Ivry-sur-Seine', 'Le Kremlin-Bicêtre'],
    guides: ['rongeur-moteur-voiture-cables', 'restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Des rats dans le parking d\'une tour : par où commencer ?', a: 'Par les niveaux bas : parkings, locaux à déchets, gaines techniques. Le traitement se fait avec le syndic ou le bailleur, avec des postes sécurisés répartis sur les niveaux et un suivi, puis la fermeture des passages vers les étages.' },
      ...FAQ_COMMUNE('à Paris 13e'),
    ],
  },
  {
    slug: 'paris-20',
    nom: 'Paris 20e',
    a: 'à Paris 20e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 20e (75), intervention 7j/7',
    description: 'Rats à Paris 20e : Belleville, Ménilmontant, Charonne, caves anciennes et cours. Traitement des parties communes avec le syndic. Devis gratuit.',
    contexte: [
      'Le 20e, de Belleville à Ménilmontant en passant par Charonne, compte beaucoup d\'immeubles anciens, de petites cours, le parc de Belleville et le cimetière du Père-Lachaise. Les espaces verts et les caves anciennes offrent de nombreux abris aux rongeurs.',
      'Dans les vieux immeubles, les caves communiquent souvent entre elles et avec les réseaux : traiter un seul logement ne suffit pas, il faut agir sur les parties communes avec le syndic.',
    ],
    lieux: ['Caves anciennes et communicantes', 'Petites cours et jardinets', 'Locaux poubelles', 'Abords des parcs'],
    proches: ['Paris 11e', 'Paris 19e', 'Paris 12e', 'Montreuil', 'Bagnolet'],
    guides: ['rat-dans-les-murs-cloisons', 'rat-dans-les-toilettes', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Des rats dans un square ou sur la voie publique : qui contacter ?', a: 'Sur l\'espace public, c\'est la Ville de Paris qui intervient : signalez-le, par exemple avec l\'application DansMaRue. Dans votre immeuble ou votre commerce, c\'est au syndic ou à l\'exploitant de faire traiter.' },
      ...FAQ_COMMUNE('à Paris 20e'),
    ],
  },
  {
    slug: 'paris-11',
    nom: 'Paris 11e',
    a: 'à Paris 11e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 11e (75), intervention 7j/7',
    description: 'Rats et souris à Paris 11e : bars, restaurants, cours et locaux poubelles partagés. Traitement avec commerçants et syndics. Devis gratuit.',
    contexte: [
      'Le 11e est l\'un des arrondissements les plus denses de Paris, avec des bars et des restaurants très nombreux, des passages et des cours d\'artisans autour du faubourg Saint-Antoine. Les locaux à déchets des commerces et des immeubles y sont les premiers lieux de vie des rats.',
      'Dans ces rues, un rat repéré dans une cour vient souvent d\'un local poubelles commun ou d\'une arrière-cuisine voisine : le traitement est efficace quand commerçants et syndics agissent ensemble.',
    ],
    lieux: ['Locaux poubelles d\'immeubles', 'Arrière-cuisines de bars et restaurants', 'Passages et cours d\'artisans', 'Caves et sous-sols'],
    proches: ['Paris 12e', 'Paris 20e', 'Paris 3e', 'Paris 4e', 'Paris 10e'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-toilettes', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Des rats dans le local poubelles de mon immeuble : que faire ?', a: 'Prévenez le syndic par écrit : le local est une partie commune. En attendant, gardez les bacs fermés et la porte du local close. Nous traitons le local et les caves, et nous indiquons les réparations utiles (porte, siphons, soupiraux).' },
      ...FAQ_COMMUNE('à Paris 11e'),
    ],
  },
  {
    slug: 'paris-5',
    nom: 'Paris 5e',
    a: 'à Paris 5e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 5e (75), intervention 7j/7',
    description: 'Rats à Paris 5e : Quartier latin, caves communicantes, restaurants, abords du Jardin des Plantes. Postes verrouillés, colmatage. Devis gratuit.',
    contexte: [
      'Au cœur du Quartier latin, le 5e réunit immeubles anciens, rues commerçantes comme la rue Mouffetard, le Jardin des Plantes et les quais de Seine. Les caves voûtées et les vieux réseaux de ces immeubles offrent beaucoup de passages aux rongeurs.',
      'Dans les immeubles anciens, les caves communiquent parfois entre elles. Un rat installé chez le voisin peut passer chez vous par un mur de cave dégradé ou une ancienne canalisation.',
    ],
    lieux: ['Caves voûtées et communicantes', 'Commerces de la rue Mouffetard et alentours', 'Cours intérieures', 'Quais de Seine'],
    proches: ['Paris 6e', 'Paris 13e', 'Paris 4e', 'Paris 14e'],
    guides: ['rat-dans-les-murs-cloisons', 'restaurant-plan-lutte-nuisibles', 'rat-dans-les-toilettes'],
    faq: [
      { q: 'Les rats peuvent-ils passer d\'un immeuble à l\'autre par les caves ?', a: 'Oui, dans les immeubles anciens, les caves sont parfois reliées ou séparées par des murs dégradés. C\'est pourquoi nous inspectons toute la cave et colmatons les passages, et pourquoi il est utile de prévenir les immeubles voisins.' },
      ...FAQ_COMMUNE('à Paris 5e'),
    ],
  },
  {
    slug: 'paris-4',
    nom: 'Paris 4e',
    a: 'à Paris 4e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 4e (75), intervention 7j/7',
    description: 'Dératisation à Paris 4e : Marais, île Saint-Louis, quais, bâti ancien. Colmatage sans abîmer les murs, postes verrouillés. Devis gratuit.',
    contexte: [
      'Le 4e, avec le Marais, l\'île Saint-Louis et une partie de l\'île de la Cité, compte parmi les immeubles les plus anciens de Paris, souvent avec caves voûtées, cours pavées et vieilles canalisations. La Seine et les réseaux tout proches alimentent la population de surmulots.',
      'Dans ce bâti ancien et parfois protégé, le colmatage se fait avec des matériaux adaptés (mortier, grilles métalliques discrètes) pour fermer les accès sans abîmer les murs.',
    ],
    lieux: ['Caves voûtées', 'Cours pavées et soupiraux', 'Restaurants et commerces du Marais', 'Quais et bords de Seine'],
    proches: ['Paris 3e', 'Paris 5e', 'Paris 11e', 'Paris 12e', 'Paris 1er'],
    guides: ['rat-dans-les-murs-cloisons', 'rat-dans-les-toilettes', 'restaurant-plan-lutte-nuisibles'],
    faq: [
      { q: 'Dans un immeuble ancien, peut-on boucher les accès sans abîmer le bâti ?', a: 'Oui. Nous utilisons du mortier, de la laine d\'acier et des grilles métalliques fines, posés de façon discrète. Pour un immeuble protégé, le syndic vérifie si des travaux en façade demandent une autorisation.' },
      ...FAQ_COMMUNE('à Paris 4e'),
    ],
  },
  {
    slug: 'paris-3',
    nom: 'Paris 3e',
    a: 'à Paris 3e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 3e (75), intervention 7j/7',
    description: 'Rats et souris à Paris 3e : Marais, boutiques, restaurants, caves anciennes. Pièges en réserve hors de la vue, postes verrouillés. Devis gratuit.',
    contexte: [
      'Le 3e, le Haut-Marais, est fait de rues étroites, de cours pavées, de boutiques, de galeries et d\'ateliers, autour du marché des Enfants-Rouges. Réserves de commerces et caves anciennes y sont les points sensibles.',
      'Pour une boutique ou un restaurant, l\'enjeu est de traiter sans abîmer le stock ni gêner la clientèle : pièges et postes sont placés en réserve, hors de la vue, avec un suivi régulier.',
    ],
    lieux: ['Réserves de boutiques et galeries', 'Cuisines de restaurants', 'Cours pavées et caves', 'Locaux à déchets'],
    proches: ['Paris 4e', 'Paris 11e', 'Paris 10e', 'Paris 2e'],
    guides: ['restaurant-plan-lutte-nuisibles', 'souris-par-ou-entrent-elles', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Commerce : comment protéger ma réserve des rongeurs ?', a: 'Stockez la marchandise sur des étagères, à distance des murs, fermez les cartons, et faites boucher les passages autour des tuyaux et sous les portes. Un suivi avec pièges connectés permet de savoir tout de suite si un rongeur entre.' },
      ...FAQ_COMMUNE('à Paris 3e'),
    ],
  },
  {
    slug: 'paris-14',
    nom: 'Paris 14e',
    a: 'à Paris 14e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 14e (75), intervention 7j/7',
    description: 'Rats et souris à Paris 14e : maisons de ville, villas, soupiraux et sous-sols. Postes verrouillés, colmatage des accès. Devis gratuit.',
    contexte: [
      'Le 14e, de Montparnasse au parc Montsouris, associe immeubles, villas et petites maisons, la Cité universitaire et de nombreux commerces. Les jardins des villas et les abords des parcs voient passer rats et souris.',
      'Dans les maisons de ville et les villas, les rongeurs entrent par les soupiraux, les sous-sols et les passages de tuyaux. Le traitement va de pair avec le colmatage de ces accès.',
    ],
    lieux: ['Villas et maisons de ville', 'Soupiraux et sous-sols', 'Abords du parc Montsouris', 'Commerces et réserves'],
    proches: ['Paris 13e', 'Paris 6e', 'Paris 15e', 'Montrouge', 'Malakoff'],
    guides: ['souris-par-ou-entrent-elles', 'rat-dans-les-murs-cloisons', 'rat-vide-sanitaire'],
    faq: [
      { q: 'Faut-il prévenir les voisins quand on fait dératiser ?', a: 'C\'est conseillé. Les rongeurs circulent d\'un logement ou d\'une maison à l\'autre : si les voisins ne traitent pas, ils peuvent revenir. En copropriété, le syndic peut organiser un traitement coordonné.' },
      ...FAQ_COMMUNE('à Paris 14e'),
    ],
  },
  {
    slug: 'paris-6',
    nom: 'Paris 6e',
    a: 'à Paris 6e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 6e (75), intervention 7j/7',
    description: 'Souris et rats à Paris 6e : librairies, galeries, restaurants de Saint-Germain. Pièges discrets qui protègent le stock, colmatage. Devis gratuit.',
    contexte: [
      'Le 6e, de Saint-Germain-des-Prés au jardin du Luxembourg, réunit immeubles anciens, restaurants, librairies, galeries et boutiques. Ces commerces, avec leurs réserves et caves, sont les plus exposés aux souris et aux rats.',
      'Dans une librairie ou une boutique, nous privilégions des dispositifs discrets et sans risque pour la marchandise : pièges mécaniques ou connectés en réserve, et colmatage des passages.',
    ],
    lieux: ['Réserves de librairies et boutiques', 'Caves d\'immeubles anciens', 'Cuisines de restaurants', 'Cours intérieures'],
    proches: ['Paris 5e', 'Paris 7e', 'Paris 14e', 'Paris 15e'],
    guides: ['souris-par-ou-entrent-elles', 'restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Rongeurs dans une boutique : comment traiter sans abîmer le stock ?', a: 'Avec des pièges mécaniques ou connectés placés en réserve, le long des murs, sans produit au contact de la marchandise. Les passages sont ensuite bouchés. Un compte rendu est remis pour vos assurances ou contrôles.' },
      ...FAQ_COMMUNE('à Paris 6e'),
    ],
  },
  {
    slug: 'paris-10',
    nom: 'Paris 10e',
    a: 'à Paris 10e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 10e (75), intervention 7j/7',
    description: 'Rats à Paris 10e : canal Saint-Martin, gares du Nord et de l\'Est, caves et cours. Postes verrouillés, colmatage, garantie 1 an. Devis gratuit.',
    contexte: [
      'Le 10e est traversé par le canal Saint-Martin et accueille la gare du Nord et la gare de l\'Est, avec de très nombreux restaurants et commerces. L\'eau du canal, les réseaux et les déchets alimentaires sont favorables aux surmulots.',
      'Les immeubles proches du canal et des gares doivent surtout surveiller les caves, les cours et les locaux à déchets, d\'où les rats remontent vers les logements.',
    ],
    lieux: ['Bords du canal Saint-Martin', 'Caves et cours d\'immeubles', 'Restaurants et commerces', 'Locaux à déchets'],
    proches: ['Paris 11e', 'Paris 3e', 'Paris 19e', 'Paris 9e', 'Paris 18e'],
    guides: ['rat-dans-les-toilettes', 'restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Les rats du canal Saint-Martin remontent-ils dans les immeubles ?', a: 'Ils peuvent circuler entre les berges, les réseaux et les caves voisines. Les immeubles proches doivent garder les soupiraux grillagés, les portes de cave fermées et les poubelles closes, et faire traiter dès les premiers signes.' },
      ...FAQ_COMMUNE('à Paris 10e'),
    ],
  },
  {
    slug: 'boulogne-billancourt',
    nom: 'Boulogne-Billancourt',
    a: 'à Boulogne-Billancourt',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Boulogne-Billancourt (92), intervention 7j/7',
    description: 'Dératisation à Boulogne-Billancourt : parkings souterrains de résidences, locaux à déchets. Postes verrouillés, colmatage, garantie 1 an. Devis gratuit.',
    contexte: [
      'Boulogne-Billancourt, entre la Seine et le Bois de Boulogne, est la plus grande ville des Hauts-de-Seine. Les anciens terrains industriels ont laissé place à de nouveaux quartiers, avec beaucoup de parkings souterrains et de locaux techniques.',
      'Même dans une résidence récente, les rats peuvent s\'installer dans les parkings, les locaux à déchets et les gaines. Nous traitons ces parties communes avec le syndic et fermons les passages vers les logements.',
      'Pour un restaurant ou un commerce de bouche, nous mettons en place un plan de lutte avec un plan des postes, des passages réguliers et un compte rendu daté à chaque visite : ce sont les documents que demandent les services d\'hygiène lors d\'un contrôle.',
    ],
    lieux: ['Parkings souterrains de résidences', 'Locaux à déchets', 'Bords de Seine', 'Jardins proches du Bois de Boulogne'],
    proches: ['Issy-les-Moulineaux', 'Saint-Cloud', 'Sèvres', 'Paris 16e'],
    guides: ['rongeur-moteur-voiture-cables', 'rat-dans-les-murs-cloisons', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Une résidence neuve peut-elle avoir des rats ?', a: 'Oui. Les rats n\'ont pas besoin d\'un bâtiment ancien : un parking, un local à déchets mal fermé ou une gaine non rebouchée leur suffit. Le traitement se fait dans les parties communes, avec le syndic.' },
      ...FAQ_COMMUNE('à Boulogne-Billancourt'),
    ],
  },
  {
    slug: 'nanterre',
    nom: 'Nanterre',
    a: 'à Nanterre',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Nanterre (92), intervention 7j/7',
    description: 'Dératisation à Nanterre : sous-sols et garages des pavillons. Postes sécurisés, pièges, suivi jusqu\'au résultat. Devis gratuit.',
    contexte: [
      'Préfecture des Hauts-de-Seine, Nanterre réunit des quartiers pavillonnaires, de grands ensembles, l\'université, le parc André-Malraux et des bords de Seine. Les grands chantiers de la ville ont aussi déplacé une partie des rongeurs.',
      'Selon le quartier, le problème change : jardins et sous-sols dans les pavillons, caves et locaux poubelles dans les résidences, réserves dans les commerces. Le dispositif est adapté à chaque cas.',
    ],
    lieux: ['Sous-sols et garages des pavillons', 'Caves et locaux poubelles de résidences', 'Abords des parcs', 'Commerces et réserves'],
    proches: ['Rueil-Malmaison', 'Colombes', 'Puteaux', 'Suresnes'],
    guides: ['souris-par-ou-entrent-elles', 'rat-dans-les-toilettes', 'rat-vide-sanitaire'],
    faq: [
      { q: 'Combien de temps faut-il pour se débarrasser des rats ?', a: 'Cela dépend de l\'importance de la colonie et des accès à fermer. Les rats se méfient des objets nouveaux : le traitement met parfois quelques jours à démarrer. Un suivi est prévu jusqu\'à ce qu\'il n\'y ait plus d\'activité.' },
      ...FAQ_COMMUNE('à Nanterre'),
    ],
  },
  {
    slug: 'asnieres-sur-seine',
    nom: 'Asnières-sur-Seine',
    a: 'à Asnières-sur-Seine',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Asnières-sur-Seine (92), intervention 7j/7',
    description: 'Dératisation à Asnières-sur-Seine : bords de Seine, caves et sous-sols, jardins des pavillons. Techniciens Certibiocide, colmatage des accès. Devis gratuit.',
    contexte: [
      'Asnières-sur-Seine s\'étend le long de la Seine, avec des immeubles, des résidences et des quartiers pavillonnaires. Les berges et les réseaux d\'eaux usées hébergent des surmulots qui gagnent les caves et les jardins.',
      'Les maisons et immeubles proches du fleuve sont les plus exposés, surtout après de fortes pluies, quand les rats quittent les réseaux saturés.',
      'Dans un pavillon, la visite commence par l\'extérieur : regards d\'eaux pluviales, soupiraux, grilles de ventilation du vide sanitaire. Un seul passage ouvert suffit à expliquer des bruits sous le plancher, et c\'est lui que nous fermons en priorité après le traitement.',
    ],
    lieux: ['Bords de Seine', 'Caves et sous-sols', 'Jardins des pavillons', 'Regards et évacuations'],
    proches: ['Gennevilliers', 'Colombes', 'Clichy', 'Bois-Colombes', 'Courbevoie'],
    guides: ['rat-dans-les-toilettes', 'rat-vide-sanitaire', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Pourquoi voit-on plus de rats après un orage ?', a: 'Les fortes pluies saturent les réseaux d\'eaux usées, et les rats en sortent pour chercher un endroit sec : caves, sous-sols, jardins. Un clapet anti-retour et des regards bien fermés limitent leur remontée.' },
      ...FAQ_COMMUNE('à Asnières-sur-Seine'),
    ],
  },
  {
    slug: 'colombes',
    nom: 'Colombes',
    a: 'à Colombes',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Colombes (92), intervention 7j/7',
    description: 'Dératisation à Colombes : composts et potagers, poulaillers et abris de jardin, garages et sous-sols. Intervention 7j/7, postes verrouillés, garantie 1 an.',
    contexte: [
      'Colombes est une ville en grande partie pavillonnaire, avec beaucoup de jardins, de potagers et de jardins familiaux. Composts, poulaillers et abris de jardin y attirent régulièrement les rats.',
      'Au jardin, supprimer la nourriture accessible (graines au sol, compost ouvert) est aussi important que le traitement lui-même. Nous vous conseillons sur place.',
    ],
    lieux: ['Composts et potagers', 'Poulaillers et abris de jardin', 'Garages et sous-sols', 'Haies et terriers'],
    proches: ['Asnières-sur-Seine', 'Bois-Colombes', 'La Garenne-Colombes', 'Nanterre', 'Gennevilliers'],
    guides: ['souris-par-ou-entrent-elles', 'rongeur-moteur-voiture-cables', 'rat-vide-sanitaire'],
    faq: [
      { q: 'Un poulailler attire-t-il les rats ?', a: 'Oui : le grain répandu et les mangeoires accessibles sont une nourriture facile. Ramassez le grain chaque soir, utilisez une mangeoire fermée et grillagez le bas du poulailler. Nous traitons ensuite sans risque pour les poules.' },
      ...FAQ_COMMUNE('à Colombes'),
    ],
  },
  {
    slug: 'courbevoie',
    nom: 'Courbevoie',
    a: 'à Courbevoie',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Courbevoie (92), intervention 7j/7',
    description: 'Dératisation à Courbevoie : faux planchers et faux plafonds de bureaux. Postes verrouillés, colmatage, garantie 1 an. Devis gratuit.',
    contexte: [
      'Courbevoie accueille une grande partie du quartier d\'affaires de La Défense, avec ses tours, ses parkings et ses restaurants d\'entreprise, et des quartiers résidentiels au bord de la Seine.',
      'Dans les bureaux, souris et rats passent par les faux planchers, les faux plafonds et les gaines. Nous intervenons en dehors des heures d\'activité, avec des pièges connectés qui évitent de gêner les équipes.',
      'En immeuble de bureaux, les souris se déplacent dans les faux plafonds et les faux planchers, le long des câbles. Nous intervenons en dehors des heures de travail, avec des pièges et des postes placés hors de vue des salariés, et un suivi par contrat si besoin.',
    ],
    lieux: ['Faux planchers et faux plafonds de bureaux', 'Restaurants d\'entreprise', 'Parkings souterrains', 'Bords de Seine'],
    proches: ['Puteaux', 'La Garenne-Colombes', 'Neuilly-sur-Seine', 'Asnières-sur-Seine'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Des souris dans nos bureaux : comment traiter sans gêner l\'activité ?', a: 'Nous intervenons le soir ou le week-end, avec des pièges connectés placés dans les faux planchers et les locaux techniques. Ils signalent chaque capture, sans passage quotidien. Un rapport est remis au gestionnaire.' },
      ...FAQ_COMMUNE('à Courbevoie'),
    ],
  },
  {
    slug: 'rueil-malmaison',
    nom: 'Rueil-Malmaison',
    a: 'à Rueil-Malmaison',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Rueil-Malmaison (92), intervention 7j/7',
    description: 'Dératisation à Rueil-Malmaison : garages et sous-sols, combles et isolation. Postes sécurisés, pièges, suivi jusqu\'au résultat. Devis gratuit.',
    contexte: [
      'Rueil-Malmaison associe de grands quartiers pavillonnaires, des bords de Seine et la forêt de la Malmaison sur les hauteurs. Rats et souris des espaces boisés se rapprochent des maisons quand le froid arrive.',
      'Dans les maisons en lisière, le sous-sol, le garage et les combles sont les premières cibles. Nous traitons et bouchons ces accès avant l\'hiver.',
    ],
    lieux: ['Garages et sous-sols', 'Combles et isolation', 'Jardins en lisière de forêt', 'Bords de Seine'],
    proches: ['Nanterre', 'Suresnes', 'Bougival', 'Garches', 'Chatou'],
    guides: ['souris-par-ou-entrent-elles', 'lerot-grenier-combles', 'rats-dans-les-combles'],
    faq: [
      { q: 'Pourquoi y a-t-il plus de souris à l\'automne près de la forêt ?', a: 'Quand les températures baissent, souris et mulots quittent les bois et les champs pour un abri chaud. Les maisons en lisière sont les premières concernées : c\'est le bon moment pour vérifier et boucher les accès.' },
      ...FAQ_COMMUNE('à Rueil-Malmaison'),
    ],
  },
  {
    slug: 'levallois-perret',
    nom: 'Levallois-Perret',
    a: 'à Levallois-Perret',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Levallois-Perret (92), intervention 7j/7',
    description: 'Dératisation à Levallois-Perret : gaines techniques et vides entre étages. Techniciens Certibiocide, colmatage des accès. Devis gratuit.',
    contexte: [
      'Levallois-Perret, l\'une des villes les plus denses de France, est faite d\'immeubles récents et anciens, de commerces et de parkings, avec l\'île de la Jatte sur la Seine. Les rongeurs y vivent surtout dans les réseaux, les parkings et les gaines.',
      'Dans les immeubles récents, ils circulent par les gaines techniques et les vides entre étages. Nous repérons ces passages et les fermons après le traitement.',
      'Dans les immeubles récents, les rongeurs empruntent les gaines techniques d\'un étage à l\'autre. Nous traitons au point d\'arrivée, dans le logement, puis remontons la gaine jusqu\'au local technique ou au parking pour placer les postes là où ils circulent vraiment.',
    ],
    lieux: ['Gaines techniques et vides entre étages', 'Parkings souterrains', 'Commerces et réserves', 'Bords de Seine'],
    proches: ['Clichy', 'Neuilly-sur-Seine', 'Paris 17e', 'Courbevoie'],
    guides: ['rat-dans-les-murs-cloisons', 'rongeur-moteur-voiture-cables', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Des souris d\'un appartement à l\'autre : par où passent-elles ?', a: 'Par les gaines techniques, les passages de tuyaux et les vides derrière les doublages. Nous bouchons ces passages dans votre logement et, si besoin, conseillons au syndic un traitement des parties communes.' },
      ...FAQ_COMMUNE('à Levallois-Perret'),
    ],
  },
  {
    slug: 'issy-les-moulineaux',
    nom: 'Issy-les-Moulineaux',
    a: 'à Issy-les-Moulineaux',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Issy-les-Moulineaux (92), intervention 7j/7',
    description: 'Dératisation à Issy-les-Moulineaux : locaux techniques de bureaux, restaurants et cafétérias. Intervention 7j/7, postes verrouillés, garantie 1 an.',
    contexte: [
      'Issy-les-Moulineaux mêle bords de Seine, grands sièges d\'entreprises, nouveaux quartiers comme celui du fort et coteaux résidentiels. Bureaux, restaurants et résidences ont chacun leurs points sensibles.',
      'Pour les entreprises, un contrat de suivi avec visites régulières et rapports permet de garder des locaux sans rongeurs et de le prouver en cas de contrôle ou d\'audit.',
    ],
    lieux: ['Locaux techniques de bureaux', 'Restaurants et cafétérias', 'Parkings de résidences', 'Jardins des coteaux'],
    proches: ['Boulogne-Billancourt', 'Vanves', 'Meudon', 'Clamart', 'Paris 15e'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rongeur-moteur-voiture-cables', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Proposez-vous des contrats annuels pour les entreprises ?', a: 'Oui : visites programmées, postes ou pièges numérotés sur plan, rapport après chaque passage et intervention en cas d\'alerte. Le rythme est adapté à l\'activité, du bureau au restaurant d\'entreprise.' },
      ...FAQ_COMMUNE('à Issy-les-Moulineaux'),
    ],
  },
  {
    slug: 'clichy',
    nom: 'Clichy',
    a: 'à Clichy',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Clichy (92), intervention 7j/7',
    description: 'Dératisation à Clichy : rez-de-chaussée commerciaux, caves d\'immeubles, locaux à déchets. Postes verrouillés, colmatage, garantie 1 an. Devis gratuit.',
    contexte: [
      'Clichy, très dense et commerçante, s\'étend le long de la Seine aux portes de Paris. Immeubles anciens, commerces de bouche et réseaux en font un terrain favorable aux surmulots.',
      'Les rez-de-chaussée commerciaux et les caves d\'immeubles sont les premiers touchés. Un traitement coordonné entre commerçants et syndic évite que les rats ne passent d\'un local à l\'autre.',
    ],
    lieux: ['Rez-de-chaussée commerciaux', 'Caves d\'immeubles', 'Locaux à déchets', 'Bords de Seine'],
    proches: ['Levallois-Perret', 'Asnières-sur-Seine', 'Saint-Ouen-sur-Seine', 'Paris 17e'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-toilettes', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Le rat vient du commerce d\'en bas : qui doit agir ?', a: 'Le commerçant doit traiter son local, et le syndic les parties communes (caves, cours, locaux poubelles). Le plus efficace est un traitement coordonné. Signalez le problème par écrit au syndic et au commerçant.' },
      ...FAQ_COMMUNE('à Clichy'),
    ],
  },
  {
    slug: 'antony',
    nom: 'Antony',
    a: 'à Antony',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Antony (92), intervention 7j/7',
    description: 'Dératisation à Antony : abris de jardin et tas de bois, garages et sous-sols. Postes sécurisés, pièges, suivi jusqu\'au résultat. Devis gratuit.',
    contexte: [
      'Antony, au sud du département, est une ville verte, très pavillonnaire, proche du parc de Sceaux. Jardins, abris, tas de bois et garages offrent de nombreux abris aux rongeurs.',
      'Dans les maisons, les rats s\'installent volontiers dans les abris de jardin et les garages avant d\'entrer dans le sous-sol. Nous traitons le jardin et la maison, et fermons les accès.',
    ],
    lieux: ['Abris de jardin et tas de bois', 'Garages et sous-sols', 'Composts et potagers', 'Résidences et locaux poubelles'],
    proches: ['Sceaux', 'Châtenay-Malabry', 'Bourg-la-Reine', 'Fresnes', 'Massy'],
    guides: ['souris-par-ou-entrent-elles', 'rongeur-moteur-voiture-cables', 'rat-vide-sanitaire'],
    faq: [
      { q: 'Un abri de jardin peut-il servir de nid aux rats ?', a: 'Oui, surtout s\'il est encombré, rarement ouvert et posé à même le sol. Rangez-le, stockez graines et croquettes dans des boîtes fermées et grillagez le dessous. Nous traitons ensuite les terriers proches.' },
      ...FAQ_COMMUNE('à Antony'),
    ],
  },
  {
    slug: 'neuilly-sur-seine',
    nom: 'Neuilly-sur-Seine',
    a: 'à Neuilly-sur-Seine',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Neuilly-sur-Seine (92), intervention 7j/7',
    description: 'Dératisation à Neuilly-sur-Seine : caves des immeubles haussmanniens. Techniciens Certibiocide, colmatage des accès. Devis gratuit.',
    contexte: [
      'Neuilly-sur-Seine, entre la Seine et le Bois de Boulogne, est faite d\'immeubles haussmanniens, de résidences et d\'hôtels particuliers avec jardin. Les rats y trouvent des caves anciennes, des cours intérieures et, côté bois et berges, des espaces verts où creuser leurs terriers.',
      'Dans les immeubles de standing, la discrétion compte : nous intervenons dans les caves et les parties communes en accord avec le syndic ou le gardien, avec des postes verrouillés et un suivi jusqu\'à disparition des traces.',
    ],
    lieux: ['Caves des immeubles haussmanniens', 'Jardins des hôtels particuliers', 'Berges de l\'île de la Jatte', 'Abords du Bois de Boulogne'],
    proches: ['Levallois-Perret', 'Courbevoie', 'Puteaux', 'Paris 16e'],
    guides: ['rat-dans-les-murs-cloisons', 'rats-dans-les-combles', 'deratisation-sans-mort-aux-rats'],
    faq: [
      { q: 'Des rats dans un immeuble haussmannien, d\'où viennent-ils ?', a: 'Le plus souvent des caves et des réseaux d\'égout, par des regards ou des maçonneries anciennes mal jointes. Ils remontent ensuite par les vides et les gaines. Le traitement porte sur les caves et les parties communes, avec le colmatage des passages.' },
      ...FAQ_COMMUNE('à Neuilly-sur-Seine'),
    ],
  },
  {
    slug: 'clamart',
    nom: 'Clamart',
    a: 'à Clamart',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Clamart (92), intervention 7j/7',
    description: 'Dératisation à Clamart : pavillons en lisière de forêt, composts et abris de jardin. Intervention 7j/7, postes verrouillés, garantie 1 an.',
    contexte: [
      'Clamart s\'étend de la plaine, plus urbaine, jusqu\'au Haut-Clamart en lisière de la forêt domaniale de Meudon. Les nombreux pavillons avec jardin, au contact du bois, voient arriver rats et souris dès que le froid s\'installe.',
      'Autour des maisons, nous posons les postes d\'appâtage sécurisés le long des passages repérés, loin des enfants et des animaux, et nous fermons les accès au sous-sol, au garage et aux combles.',
    ],
    lieux: ['Pavillons en lisière de forêt', 'Composts et abris de jardin', 'Sous-sols et garages', 'Résidences de la plaine de Clamart'],
    proches: ['Meudon', 'Issy-les-Moulineaux', 'Châtillon', 'Le Plessis-Robinson'],
    guides: ['trou-dans-le-jardin', 'rat-compost', 'lerot-grenier-combles'],
    faq: [
      { q: 'Habiter près de la forêt attire-t-il les rongeurs ?', a: 'Oui. Rats, souris et parfois lérots vivent en lisière de bois et se rapprochent des maisons à l\'automne. Garder le jardin dégagé, fermer le compost et boucher les ouvertures du sous-sol limite fortement les entrées.' },
      ...FAQ_COMMUNE('à Clamart'),
    ],
  },
  {
    slug: 'gennevilliers',
    nom: 'Gennevilliers',
    a: 'à Gennevilliers',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Gennevilliers (92), intervention 7j/7',
    description: 'Dératisation à Gennevilliers : entrepôts et quais du port. Postes verrouillés, colmatage, garantie 1 an. Devis gratuit.',
    contexte: [
      'Gennevilliers abrite le port de Gennevilliers, l\'un des principaux ports fluviaux d\'Île-de-France, avec ses entrepôts et ses zones d\'activité, mais aussi de grands ensembles, des pavillons et les bords de Seine. Marchandises, quais et réseaux d\'eaux pluviales offrent aux rats nourriture et passages.',
      'Pour les entrepôts et entreprises, nous mettons en place des postes sécurisés et des pièges connectés avec suivi des captures et attestation. Dans les résidences, nous traitons caves, locaux poubelles et vide-ordures avec le bailleur.',
    ],
    lieux: ['Entrepôts et quais du port', 'Locaux poubelles des grands ensembles', 'Bords de Seine', 'Commerces alimentaires'],
    proches: ['Villeneuve-la-Garenne', 'Asnières-sur-Seine', 'Colombes', 'Clichy'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-mode-de-vie', 'reproduction-des-rats'],
    faq: [
      { q: 'Une entreprise doit-elle avoir un plan de lutte contre les rongeurs ?', a: 'Dès qu\'il y a des denrées ou un établissement recevant du public, c\'est fortement recommandé, et souvent exigé par les clients ou les contrôles sanitaires. Un plan de lutte comprend des postes numérotés, des passages réguliers et un registre de suivi.' },
      ...FAQ_COMMUNE('à Gennevilliers'),
    ],
  },
  {
    slug: 'suresnes',
    nom: 'Suresnes',
    a: 'à Suresnes',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Suresnes (92), intervention 7j/7',
    description: 'Dératisation à Suresnes : bords de Seine, coteaux et talus du Mont-Valérien. Postes sécurisés, pièges, suivi jusqu\'au résultat. Devis gratuit.',
    contexte: [
      'Suresnes descend des pentes du Mont-Valérien jusqu\'aux bords de Seine. On y trouve la cité-jardin, des pavillons sur les coteaux, des immeubles plus récents près du fleuve et des commerces dans le centre. Les rats circulent des berges vers les caves, et des jardins vers les maisons.',
      'Sur les coteaux, les murets et talus abritent souvent des terriers. Nous traitons les zones de passage et fermons les accès aux sous-sols, avec des postes d\'appâtage verrouillés.',
    ],
    lieux: ['Bords de Seine', 'Coteaux et talus du Mont-Valérien', 'Caves de la cité-jardin', 'Commerces du centre-ville'],
    proches: ['Puteaux', 'Rueil-Malmaison', 'Saint-Cloud', 'Nanterre'],
    guides: ['trou-dans-le-jardin', 'rat-vide-sanitaire', 'rat-dans-les-toilettes'],
    faq: [
      { q: 'Un trou au pied d\'un muret, est-ce un terrier de rat ?', a: 'Souvent, si l\'entrée fait 6 à 9 cm, avec de la terre tassée et des passages bien marqués autour. Les campagnols et les taupes laissent d\'autres traces. Le technicien confirme avant de traiter.' },
      ...FAQ_COMMUNE('à Suresnes'),
    ],
  },
  {
    slug: 'meudon',
    nom: 'Meudon',
    a: 'à Meudon',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Meudon (92), intervention 7j/7',
    description: 'Dératisation à Meudon : maisons des coteaux, lisière de la forêt de Meudon. Techniciens Certibiocide, colmatage des accès. Devis gratuit.',
    contexte: [
      'Meudon s\'étend des bords de Seine, au Bas-Meudon, jusqu\'à Meudon-la-Forêt, en passant par les coteaux, l\'Observatoire et une grande partie de la forêt de Meudon. Entre maisons avec jardin, résidences et bois, rats et souris trouvent abri toute l\'année.',
      'Dans les maisons des coteaux, les rongeurs entrent par les soupiraux, les vides sanitaires et les garages. Nous localisons les passages, posons des postes sécurisés et refermons les ouvertures.',
    ],
    lieux: ['Maisons des coteaux', 'Lisière de la forêt de Meudon', 'Résidences de Meudon-la-Forêt', 'Bords de Seine du Bas-Meudon'],
    proches: ['Clamart', 'Issy-les-Moulineaux', 'Sèvres', 'Vélizy-Villacoublay'],
    guides: ['rat-vide-sanitaire', 'lerot-grenier-combles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Des bruits dans les combles la nuit : rat ou lérot ?', a: 'Près des bois, le lérot est fréquent : il niche dans les combles et fait beaucoup de bruit au printemps et en été. Le rat laisse des crottes plus grosses et des traces grasses. L\'identification change le traitement, le technicien la fait avant d\'intervenir.' },
      ...FAQ_COMMUNE('à Meudon'),
    ],
  },
  {
    slug: 'montrouge',
    nom: 'Montrouge',
    a: 'à Montrouge',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Montrouge (92), intervention 7j/7',
    description: 'Dératisation à Montrouge : caves et cours d\'immeubles, locaux poubelles. Intervention 7j/7, postes verrouillés, garantie 1 an.',
    contexte: [
      'Limitrophe du 14e arrondissement, Montrouge est l\'une des villes les plus denses de France : immeubles anciens, petites cours, nombreux commerces et restaurants. Les rats circulent par les caves, les égouts et les cours, et s\'installent près des locaux poubelles.',
      'En copropriété, nous traitons les caves et parties communes avec le syndic. Pour les restaurants et commerces, postes sécurisés et suivi régulier avec attestation d\'intervention.',
      'Dans les petits commerces, une souris dans la réserve se règle souvent avec des pièges mécaniques placés le long des murs, sans produit au contact des marchandises, et en bouchant le passage derrière les comptoirs et les meubles réfrigérés.',
    ],
    lieux: ['Caves et cours d\'immeubles', 'Locaux poubelles', 'Restaurants et commerces de bouche', 'Rez-de-chaussée sur rue'],
    proches: ['Malakoff', 'Châtillon', 'Bagneux', 'Paris 14e'],
    guides: ['rat-dans-les-toilettes', 'restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Un rat peut-il vraiment remonter dans les toilettes ?', a: 'Oui, depuis les égouts, par les canalisations, même dans un immeuble. C\'est rare mais possible, surtout au rez-de-chaussée et dans les étages bas. Un clapet anti-retour est la protection la plus durable.' },
      ...FAQ_COMMUNE('à Montrouge'),
    ],
  },
  {
    slug: 'bagneux',
    nom: 'Bagneux',
    a: 'à Bagneux',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Bagneux (92), intervention 7j/7',
    description: 'Dératisation à Bagneux : caves des grands ensembles, abords des chantiers. Postes verrouillés, colmatage, garantie 1 an. Devis gratuit.',
    contexte: [
      'Bagneux mêle grands ensembles, quartiers pavillonnaires et nouveaux quartiers construits autour du métro 4. Les grands chantiers déplacent souvent les rongeurs, qui cherchent alors refuge dans les caves et les jardins voisins.',
      'Nous intervenons pour les particuliers, les bailleurs et les syndics : postes d\'appâtage sécurisés dans les caves et locaux poubelles, pièges selon le lieu, et colmatage des passages vers les logements.',
      'Dans les grands ensembles, une dératisation efficace se coordonne avec le bailleur : traitement des caves, des locaux à déchets et des vides sanitaires de toute la résidence, et pas seulement du logement qui a signalé le problème.',
    ],
    lieux: ['Caves des grands ensembles', 'Abords des chantiers', 'Jardins pavillonnaires', 'Locaux poubelles des résidences'],
    proches: ['Montrouge', 'Châtillon', 'Fontenay-aux-Roses', 'Cachan'],
    guides: ['reproduction-des-rats', 'rat-vide-sanitaire', 'souris-par-ou-entrent-elles'],
    faq: [
      { q: 'Pourquoi voit-on plus de rats près des chantiers ?', a: 'Les travaux détruisent les terriers et coupent les réseaux où vivent les rats, qui se déplacent alors vers les bâtiments voisins. Après un grand chantier, il est utile de vérifier caves, vides sanitaires et regards.' },
      ...FAQ_COMMUNE('à Bagneux'),
    ],
  },
  // 27/11/2026 (demande de l'utilisateur) : page dédiée au quartier d'affaires de La Défense (Puteaux, Courbevoie, Nanterre,
  // La Garenne-Colombes) ; pas de code postal unique, donc pas de code dans le titre. Contenu : lib/refonte-deratisation.ts.
  {
    slug: 'la-defense',
    nom: 'La Défense',
    a: 'à La Défense',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à La Défense (92), bureaux, restaurants, parkings',
    description: 'Dératisation à La Défense : parkings sous la dalle, restaurants, bureaux et résidences. Postes sécurisés, pièges, attestation. Devis gratuit.',
    contexte: [
      'La Défense s\'étend sur Puteaux, Courbevoie, Nanterre et La Garenne-Colombes : tours de bureaux, restaurants, centre commercial, logements et parkings sous la dalle.',
    ],
    lieux: ['Parkings et livraisons sous la dalle', 'Restaurants et commerces', 'Locaux techniques', 'Caves des résidences'],
    proches: ['Puteaux', 'Courbevoie', 'Nanterre', 'La Garenne-Colombes'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rongeur-moteur-voiture-cables', 'rat-mode-de-vie'],
    faq: [],
  },
  {
    slug: 'puteaux',
    nom: 'Puteaux',
    a: 'à Puteaux',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Puteaux (92), intervention 7j/7',
    description: 'Dératisation à Puteaux : parkings et locaux techniques, restaurants et commerces. Postes sécurisés, pièges, suivi jusqu\'au résultat. Devis gratuit.',
    contexte: [
      'Puteaux réunit une partie du quartier d\'affaires de La Défense, des immeubles d\'habitation denses, l\'île de Puteaux et les bords de Seine. Restaurants d\'entreprise, commerces, parkings et locaux techniques offrent aux rongeurs nourriture et cachettes.',
      'Pour les bureaux, restaurants et parkings, nous posons des postes sécurisés et des pièges connectés avec suivi des captures, en dehors des heures d\'ouverture si besoin. En résidence, traitement des caves et locaux poubelles avec le syndic.',
      'En copropriété, le traitement est commandé par le syndic : nous établissons le devis pour les parties communes, prévenons les résidents par affichage, puis contrôlons les postes jusqu\'à ce qu\'il n\'y ait plus aucune consommation.',
    ],
    lieux: ['Parkings et locaux techniques', 'Restaurants et commerces', 'Berges et île de Puteaux', 'Caves des résidences'],
    proches: ['Courbevoie', 'Suresnes', 'Neuilly-sur-Seine', 'Nanterre'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rongeur-moteur-voiture-cables', 'rat-mode-de-vie'],
    faq: [
      { q: 'Des câbles de voiture rongés dans un parking : que faire ?', a: 'Prévenez le syndic ou le gestionnaire du parking : les rats et les souris s\'y installent volontiers. Le traitement porte sur tout le parking, avec des postes sécurisés et le repérage des accès depuis les réseaux.' },
      ...FAQ_COMMUNE('à Puteaux'),
    ],
  },
  {
    slug: 'chatillon',
    nom: 'Châtillon',
    a: 'à Châtillon',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Châtillon (92), intervention 7j/7',
    description: 'Dératisation à Châtillon : pavillons avec jardin, caves des résidences, commerces du centre. Techniciens Certibiocide, colmatage des accès. Devis gratuit.',
    contexte: [
      'Châtillon, sur les hauteurs au sud de Paris, alterne quartiers pavillonnaires, résidences et centre commerçant, avec le terminus du métro 13. Dans les maisons, les rongeurs arrivent par les jardins et les sous-sols ; dans les immeubles, par les caves.',
      'Nous adaptons le traitement au lieu : postes d\'appâtage sécurisés, la méthode la plus courante, pièges mécaniques ou connectés, et toujours le colmatage des ouvertures.',
    ],
    lieux: ['Pavillons avec jardin', 'Caves des résidences', 'Commerces du centre', 'Abords des espaces verts'],
    proches: ['Montrouge', 'Bagneux', 'Clamart', 'Malakoff'],
    guides: ['souris-par-ou-entrent-elles', 'rat-compost', 'rats-dans-les-combles'],
    faq: [
      { q: 'Combien de temps dure une dératisation ?', a: 'Le premier passage met en place le traitement, puis des visites de contrôle suivent jusqu\'à ce qu\'il n\'y ait plus de consommation ni de nouvelle trace. Selon l\'infestation, cela prend quelques semaines.' },
      ...FAQ_COMMUNE('à Châtillon'),
    ],
  },
  {
    slug: 'chatenay-malabry',
    nom: 'Châtenay-Malabry',
    a: 'à Châtenay-Malabry',
    code: '92',
    departement: 'Hauts-de-Seine',
    zoneHref: '/zones/hauts-de-seine',
    title: 'Dératisation à Châtenay-Malabry (92), intervention 7j/7',
    description: 'Dératisation à Châtenay-Malabry : jardins proches des bois, cité-jardin de la Butte-Rouge. Intervention 7j/7, postes verrouillés, garantie 1 an.',
    contexte: [
      'Châtenay-Malabry est très verte : la Vallée-aux-Loups, la proximité du parc de Sceaux et de la forêt de Verrières, la cité-jardin de la Butte-Rouge et de nombreux pavillons. Ces espaces attirent rats, souris et lérots, qui se rapprochent des habitations à l\'automne.',
      'Nous traitons les jardins, sous-sols et parties communes des résidences avec des postes sécurisés et verrouillés. En méthode alternative, sans raticide, le piège Ekomille peut être installé sur le passage le plus emprunté.',
    ],
    lieux: ['Jardins proches des bois', 'Cité-jardin de la Butte-Rouge', 'Composts et abris de jardin', 'Sous-sols des pavillons'],
    proches: ['Sceaux', 'Le Plessis-Robinson', 'Antony', 'Fontenay-aux-Roses'],
    guides: ['deratisation-sans-mort-aux-rats', 'trou-dans-le-jardin', 'lerot-grenier-combles'],
    faq: [
      { q: 'Peut-on dératiser sans mort-aux-rats ?', a: 'Oui, avec des pièges mécaniques ou le piège multicapture Ekomille, en méthode alternative. La méthode la plus courante reste les postes d\'appâtage sécurisés avec raticide, plus efficaces sur une population installée. Le technicien vous conseille selon la situation.' },
      ...FAQ_COMMUNE('à Châtenay-Malabry'),
    ],
  },
  {
    slug: 'paris-1',
    nom: 'Paris 1er',
    a: 'à Paris 1er',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 1er (75), intervention 7j/7',
    description: 'Rats et souris à Paris 1er : restaurants des Halles, hôtels, réserves de boutiques. Postes verrouillés, pièges discrets, colmatage. Devis gratuit.',
    contexte: [
      'Le 1er, des Halles au Palais-Royal en passant par le Louvre et les Tuileries, concentre restaurants, hôtels, boutiques et grands jardins. Les rats circulent entre les jardins, les quais et les réseaux souterrains, puis entrent dans les cuisines et les réserves par les gaines et les sous-sols.',
      'Pour un restaurant ou un hôtel, nous intervenons en dehors du service, avec des postes verrouillés en zone technique et des pièges en cuisine. Un compte rendu est remis après chaque passage pour votre registre d\'hygiène.',
    ],
    lieux: ['Cuisines et réserves de restaurants', 'Sous-sols des hôtels', 'Locaux poubelles des immeubles', 'Abords des jardins et des quais'],
    proches: ['Paris 2e', 'Paris 4e', 'Paris 8e', 'Paris 9e', 'Paris 6e'],
    guides: ['restaurant-plan-lutte-nuisibles', 'rat-dans-les-murs-cloisons', 'rat-mode-de-vie'],
    faq: [
      { q: 'Rats dans un restaurant : que risque-t-on lors d\'un contrôle ?', a: 'Les services d\'hygiène peuvent constater la présence de rongeurs ou de leurs traces et exiger des mesures, jusqu\'à une fermeture administrative dans les cas graves. Un plan de lutte suivi par un professionnel, avec des comptes rendus datés, permet de montrer que le problème est traité.' },
      ...FAQ_COMMUNE('à Paris 1er'),
    ],
  },
  {
    slug: 'paris-2',
    nom: 'Paris 2e',
    a: 'à Paris 2e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 2e (75), intervention 7j/7',
    description: 'Souris et rats à Paris 2e : ateliers du Sentier, bureaux, passages couverts, rue Montorgueil. Pièges discrets, postes sécurisés. Devis gratuit.',
    contexte: [
      'Le 2e, du Sentier à la Bourse en passant par la rue Montorgueil et les passages couverts, mêle ateliers, stocks de tissus et de vêtements, bureaux et restaurants. Les souris s\'installent dans les faux plafonds, les gaines techniques et les réserves où les cartons s\'accumulent.',
      'Dans un atelier ou un bureau, la priorité est de protéger le stock et le matériel : pièges mécaniques ou connectés le long des murs, sans produit au contact de la marchandise, puis fermeture des passages autour des gaines et des plinthes.',
    ],
    lieux: ['Stocks de tissus et de cartons', 'Faux plafonds et gaines techniques', 'Cuisines de la rue Montorgueil', 'Boutiques des passages couverts'],
    proches: ['Paris 1er', 'Paris 3e', 'Paris 9e', 'Paris 10e'],
    guides: ['souris-par-ou-entrent-elles', 'rat-dans-les-murs-cloisons', 'restaurant-plan-lutte-nuisibles'],
    faq: [
      { q: 'Souris dans un bureau ou un atelier : faut-il fermer pendant le traitement ?', a: 'Non. Les pièges et les postes sont posés hors des zones de passage, souvent en fin de journée, et ne demandent pas de quitter les lieux. Le technicien repère aussi les câbles rongés à signaler à votre électricien.' },
      ...FAQ_COMMUNE('à Paris 2e'),
    ],
  },
  {
    slug: 'paris-7',
    nom: 'Paris 7e',
    a: 'à Paris 7e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 7e (75), intervention 7j/7',
    description: 'Rats à Paris 7e : caves d\'immeubles, jardins privés, quais, abords du Champ-de-Mars. Postes verrouillés, intervention discrète. Devis gratuit.',
    contexte: [
      'Le 7e, du Champ-de-Mars aux Invalides et du Gros-Caillou à Saint-Thomas-d\'Aquin, compte de grands immeubles, des hôtels particuliers avec jardin, des ministères et les berges de la Seine. Les rats des jardins et des quais trouvent refuge dans les caves et les cours intérieures.',
      'Dans un immeuble de standing ou un hôtel particulier, nous travaillons avec le gardien ou le syndic : postes verrouillés dans les caves et les cours, recherche des passages vers les réseaux, puis visites de contrôle jusqu\'à disparition des traces.',
    ],
    lieux: ['Caves des grands immeubles', 'Jardins des hôtels particuliers', 'Cours intérieures et locaux poubelles', 'Commerces de bouche de la rue Cler'],
    proches: ['Paris 6e', 'Paris 15e', 'Paris 8e', 'Paris 16e'],
    guides: ['rat-dans-les-murs-cloisons', 'rat-dans-les-toilettes', 'nourrir-oiseaux-pigeons-attire-rats'],
    faq: [
      { q: 'Le jardin de notre immeuble a des terriers : comment les traiter ?', a: 'Les terriers au pied des murs ou sous les massifs sont typiques du surmulot. Nous posons des postes sécurisés à proximité, puis rebouchons les terriers une fois l\'activité arrêtée. Supprimer les sources de nourriture (graines pour oiseaux, sacs mal fermés) évite leur retour.' },
      ...FAQ_COMMUNE('à Paris 7e'),
    ],
  },
  {
    slug: 'paris-8',
    nom: 'Paris 8e',
    a: 'à Paris 8e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 8e (75), intervention 7j/7',
    description: 'Dératisation à Paris 8e : bureaux, sièges sociaux, hôtels et restaurants des Champs-Élysées. Contrat de suivi, attestation. Devis gratuit.',
    contexte: [
      'Le 8e, des Champs-Élysées au parc Monceau en passant par la Madeleine et Saint-Lazare, est surtout un quartier de bureaux, de sièges sociaux, d\'hôtels et de restaurants. Les souris profitent des faux plafonds et des cuisines d\'entreprise, les rats des parkings souterrains et des locaux à déchets.',
      'Pour les entreprises et les hôtels, nous proposons un contrat de suivi avec des passages réguliers, un plan des postes et une attestation à chaque visite. Les interventions se font hors des heures d\'ouverture pour ne pas gêner l\'activité.',
    ],
    lieux: ['Faux plafonds de bureaux', 'Cuisines d\'entreprise et de restaurants', 'Parkings souterrains', 'Locaux à déchets des hôtels'],
    proches: ['Paris 17e', 'Paris 16e', 'Paris 9e', 'Paris 1er'],
    guides: ['restaurant-plan-lutte-nuisibles', 'souris-par-ou-entrent-elles', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Proposez-vous un contrat d\'entretien pour des bureaux ?', a: 'Oui. Le contrat prévoit des visites régulières, le contrôle et le réapprovisionnement des postes, un rapport après chaque passage et une intervention rapide en cas de nouvelle trace. C\'est ce que demandent souvent les gestionnaires d\'immeubles et les assureurs.' },
      ...FAQ_COMMUNE('à Paris 8e'),
    ],
  },
  {
    slug: 'paris-9',
    nom: 'Paris 9e',
    a: 'à Paris 9e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 9e (75), intervention 7j/7',
    description: 'Souris et rats à Paris 9e : immeubles haussmanniens, grands magasins, restaurants, Pigalle. Pièges, postes sécurisés, colmatage. Devis gratuit.',
    contexte: [
      'Le 9e, de l\'Opéra et des grands magasins jusqu\'à la rue des Martyrs et Pigalle, associe immeubles haussmanniens, commerces, théâtres et restaurants. Dans ces immeubles, les souris passent d\'un appartement à l\'autre par les gaines, les colonnes d\'eau et les anciens conduits de cheminée.',
      'Traiter un seul appartement suffit rarement : nous cherchons le point d\'entrée, posons des pièges ou des postes dans le logement et, si besoin, dans les caves et les parties communes avec l\'accord du syndic.',
    ],
    lieux: ['Gaines et colonnes d\'eau', 'Anciens conduits de cheminée', 'Caves des immeubles haussmanniens', 'Réserves de commerces et de théâtres'],
    proches: ['Paris 2e', 'Paris 8e', 'Paris 10e', 'Paris 18e', 'Paris 17e'],
    guides: ['souris-par-ou-entrent-elles', 'rat-dans-les-murs-cloisons', 'rats-dans-les-combles'],
    faq: [
      { q: 'Pourquoi des souris reviennent-elles chaque hiver dans mon appartement ?', a: 'Avec le froid, les souris cherchent la chaleur des logements et passent par les gaines et les colonnes communes. Tant que ces passages restent ouverts, elles reviennent. Le colmatage autour des tuyaux et sous les éviers est aussi important que les pièges.' },
      ...FAQ_COMMUNE('à Paris 9e'),
    ],
  },
  {
    slug: 'paris-15',
    nom: 'Paris 15e',
    a: 'à Paris 15e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 15e (75), intervention 7j/7',
    description: 'Dératisation à Paris 15e : appartements, résidences, caves, marchés, Beaugrenelle, Vaugirard. Postes verrouillés, colmatage. Devis gratuit.',
    contexte: [
      'Le 15e, de Vaugirard à Grenelle et de Javel à la porte de Versailles, est l\'arrondissement le plus peuplé de Paris, surtout résidentiel : grandes résidences, tours du Front de Seine, marchés et parcs comme André-Citroën ou Georges-Brassens. Les rongeurs passent des espaces verts et des berges vers les caves et les locaux poubelles.',
      'En résidence, une dératisation efficace se fait à l\'échelle de l\'immeuble : postes dans les caves, les parkings et les locaux à déchets, conseils au gardien sur le stockage des poubelles, et suivi jusqu\'à disparition des traces.',
    ],
    lieux: ['Caves et parkings de résidences', 'Locaux poubelles', 'Abords des marchés couverts et de plein air', 'Appartements en rez-de-chaussée'],
    proches: ['Paris 7e', 'Paris 14e', 'Paris 16e', 'Issy-les-Moulineaux', 'Vanves'],
    guides: ['rat-dans-les-toilettes', 'souris-par-ou-entrent-elles', 'rat-mode-de-vie'],
    faq: [
      { q: 'Des rats dans le local poubelles : qui doit payer la dératisation ?', a: 'Les parties communes relèvent de la copropriété ou du bailleur : c\'est au syndic de faire traiter. Si les rongeurs sont aussi dans votre logement, signalez-le au syndic pour que le traitement couvre l\'immeuble entier, sinon ils reviennent.' },
      ...FAQ_COMMUNE('à Paris 15e'),
    ],
  },
  {
    slug: 'paris-16',
    nom: 'Paris 16e',
    a: 'à Paris 16e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 16e (75), intervention 7j/7',
    description: 'Rats et souris à Paris 16e : maisons avec jardin, villas, caves, abords du bois de Boulogne. Postes verrouillés, Ekomille. Devis gratuit.',
    contexte: [
      'Le 16e, de Passy à Auteuil et du Trocadéro à la porte Dauphine, compte des immeubles anciens mais aussi des villas, des maisons avec jardin et le bois de Boulogne tout proche. Rats et souris vivent dans les espaces verts et se rapprochent des sous-sols, des garages et des cuisines à l\'automne.',
      'Dans une maison avec jardin, nous traitons l\'extérieur et l\'intérieur : postes sécurisés et verrouillés le long des murs, contrôle des soupiraux et des grilles. En méthode alternative, sans raticide, le piège Ekomille peut être installé sur le passage le plus emprunté.',
    ],
    lieux: ['Jardins et villas d\'Auteuil', 'Sous-sols et garages', 'Abords du bois de Boulogne', 'Caves d\'immeubles anciens à Passy'],
    proches: ['Paris 17e', 'Paris 8e', 'Paris 15e', 'Boulogne-Billancourt', 'Neuilly-sur-Seine'],
    guides: ['deratisation-sans-mort-aux-rats', 'trou-dans-le-jardin', 'rongeur-moteur-voiture-cables'],
    faq: [
      { q: 'Le piège Ekomille convient-il à une maison avec jardin ?', a: 'Il peut l\'être, en méthode alternative, sur un passage de rats repéré près d\'un mur ou d\'une entrée de sous-sol. Pour une population déjà installée, la méthode la plus courante reste les postes d\'appâtage sécurisés avec raticide. Le technicien vous conseille sur place.' },
      ...FAQ_COMMUNE('à Paris 16e'),
    ],
  },
  {
    slug: 'paris-17',
    nom: 'Paris 17e',
    a: 'à Paris 17e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 17e (75), intervention 7j/7',
    description: 'Souris et rats à Paris 17e : Batignolles, Ternes, rue de Lévis, résidences neuves et anciennes. Pièges, postes sécurisés. Devis gratuit.',
    contexte: [
      'Le 17e, des Ternes aux Batignolles et des Épinettes à la plaine Monceau, réunit immeubles haussmanniens, quartiers récents autour du parc Clichy-Batignolles et rues commerçantes comme la rue de Lévis. Les souris s\'installent dans les cuisines et les gaines, les rats dans les caves, les parkings et les abords des parcs.',
      'Les immeubles récents ne sont pas épargnés : les rongeurs passent par les gaines techniques et les parkings. Nous traitons le logement et, avec le syndic, les parties communes, puis fermons les passages trouvés.',
    ],
    lieux: ['Gaines techniques des immeubles récents', 'Parkings souterrains', 'Commerces de bouche de la rue de Lévis', 'Caves des immeubles anciens'],
    proches: ['Paris 8e', 'Paris 18e', 'Paris 16e', 'Clichy', 'Levallois-Perret'],
    guides: ['souris-par-ou-entrent-elles', 'rongeur-moteur-voiture-cables', 'rat-dans-les-murs-cloisons'],
    faq: [
      { q: 'Des souris dans un immeuble neuf, est-ce normal ?', a: 'Oui, cela arrive. Les gaines, les passages de câbles et les parkings mal fermés laissent passer les souris dès les premières années. Le traitement est le même qu\'ailleurs, avec un soin particulier pour le colmatage des réservations techniques.' },
      ...FAQ_COMMUNE('à Paris 17e'),
    ],
  },
  {
    slug: 'paris-18',
    nom: 'Paris 18e',
    a: 'à Paris 18e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 18e (75), intervention 7j/7',
    description: 'Dératisation à Paris 18e : Montmartre, Barbès, Goutte d\'Or, La Chapelle. Caves, cours, commerces, marchés. Postes verrouillés. Devis gratuit.',
    contexte: [
      'Le 18e, de la butte Montmartre à Barbès, la Goutte d\'Or et La Chapelle, mêle immeubles anciens, cours intérieures, marchés, commerces alimentaires et restaurants. Les rats profitent des caves communicantes, des locaux à déchets et des abords des marchés.',
      'Dans les vieux immeubles de la butte et de la Goutte d\'Or, le traitement doit couvrir les caves et la cour avec le syndic, sinon les rongeurs passent chez le voisin et reviennent. Nous posons des postes verrouillés, bouchons les passages et revenons contrôler.',
    ],
    lieux: ['Caves communicantes', 'Cours intérieures', 'Abords des marchés', 'Réserves des commerces alimentaires'],
    proches: ['Paris 17e', 'Paris 19e', 'Paris 9e', 'Saint-Ouen-sur-Seine', 'Saint-Denis'],
    guides: ['rat-dans-les-murs-cloisons', 'rat-dans-les-toilettes', 'reproduction-des-rats'],
    faq: [
      { q: 'Des rats dans la cour de l\'immeuble : peut-on traiter sans le syndic ?', a: 'La cour et les caves sont des parties communes : c\'est au syndic de commander le traitement. Vous pouvez faire traiter votre logement de votre côté, mais pour un résultat durable, il faut agir sur tout l\'immeuble. Nous pouvons fournir un devis à transmettre au syndic.' },
      ...FAQ_COMMUNE('à Paris 18e'),
    ],
  },
  {
    slug: 'paris-19',
    nom: 'Paris 19e',
    a: 'à Paris 19e',
    code: '75',
    departement: 'Paris',
    zoneHref: '/zones/paris',
    title: 'Dératisation à Paris 19e (75), intervention 7j/7',
    description: 'Rats à Paris 19e : bassin de la Villette, canal de l\'Ourcq, Buttes-Chaumont, résidences. Postes verrouillés, colmatage, suivi. Devis gratuit.',
    contexte: [
      'Le 19e, du bassin de la Villette aux Buttes-Chaumont et de Belleville à la porte de Pantin, est traversé par le canal de l\'Ourcq et compte de grands parcs et de nombreuses résidences. Les surmulots vivent le long de l\'eau et dans les espaces verts, puis gagnent les caves, les parkings et les locaux poubelles.',
      'En résidence, nous traitons à l\'échelle de l\'immeuble avec le bailleur ou le syndic : postes verrouillés en sous-sol et autour des bâtiments, recherche des terriers dans les espaces verts, conseils sur la gestion des déchets.',
    ],
    lieux: ['Abords du canal et du bassin', 'Caves et parkings de résidences', 'Locaux poubelles', 'Espaces verts au pied des immeubles'],
    proches: ['Paris 10e', 'Paris 18e', 'Paris 20e', 'Pantin', 'Aubervilliers'],
    guides: ['rat-mode-de-vie', 'reproduction-des-rats', 'nourrir-oiseaux-pigeons-attire-rats'],
    faq: [
      { q: 'Pourquoi y a-t-il plus de rats près du canal ?', a: 'Le canal et ses berges offrent de l\'eau, des abris dans les maçonneries et de la nourriture laissée par les passants. Les surmulots s\'y installent puis rejoignent les immeubles voisins par les réseaux et les espaces verts. Le traitement vise les bâtiments, la voie publique relevant de la Ville de Paris.' },
      ...FAQ_COMMUNE('à Paris 19e'),
    ],
  },
  // ── Essonne, Seine-et-Marne, Yvelines : 10 plus grandes villes de chaque département (10/11/2026) ──
  {
      "slug": "versailles",
      "nom": "Versailles",
      "a": "à Versailles",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Versailles (78), intervention 7j/7",
      "description": "Rats et souris à Versailles : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Versailles, c'est le château et son parc, mais aussi des quartiers anciens comme Notre-Dame et Saint-Louis, avec leurs immeubles en pierre, leurs caves voûtées et leurs cours intérieures. Le marché Notre-Dame et les nombreux commerces de bouche attirent les rongeurs dans le centre.",
          "Dans les maisons de Porchefontaine, Montreuil ou Clagny, les rats et les souris passent souvent par les jardins, les sous-sols et les passages de canalisations. Nous adaptons le dispositif à chaque bâtiment, de la cave d'immeuble au pavillon."
      ],
      "lieux": [
          "Caves voûtées des immeubles anciens",
          "Cours intérieures et locaux poubelles",
          "Réserves des commerces de bouche",
          "Sous-sols et jardins des pavillons"
      ],
      "proches": [
          "Le Chesnay-Rocquencourt",
          "Viroflay",
          "Saint-Cyr-l’École",
          "Buc"
      ],
      "guides": [
          "rat-dans-les-murs-cloisons",
          "restaurant-plan-lutte-nuisibles",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les caves anciennes de Versailles attirent-elles les rats ?", "a": "Oui. Les caves voûtées en pierre ont souvent des fissures et des passages de canalisations anciens, par lesquels les rongeurs circulent d'un immeuble à l'autre. Une dératisation coordonnée par le syndic, avec colmatage, est la plus efficace."},
        ...FAQ_COMMUNE("à Versailles"),
      ]
    },
  {
      "slug": "sartrouville",
      "nom": "Sartrouville",
      "a": "à Sartrouville",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Sartrouville (78), intervention 7j/7",
      "description": "Rats et souris à Sartrouville : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Sartrouville, dans une boucle de la Seine, mêle grands ensembles, quartiers pavillonnaires et berges. Les rats bruns vivent le long du fleuve et dans les jardins, et gagnent les sous-sols et les garages à l'arrivée du froid.",
          "Dans les résidences, les locaux poubelles et les parkings souterrains sont les premiers points à traiter. Dans les pavillons, nous inspectons les abris de jardin, les composts et les vides sanitaires."
      ],
      "lieux": [
          "Berges de la Seine et jardins",
          "Locaux poubelles des résidences",
          "Parkings souterrains",
          "Vides sanitaires des pavillons"
      ],
      "proches": [
          "Houilles",
          "Montesson",
          "Maisons-Laffitte",
          "Cormeilles-en-Parisis"
      ],
      "guides": [
          "rat-compost",
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les crues de la Seine font-elles sortir les rats à Sartrouville ?", "a": "Oui, quand le fleuve monte, les rats quittent leurs terriers des berges et cherchent refuge dans les caves et les jardins proches. C'est souvent après ces épisodes que l'on nous appelle."},
        ...FAQ_COMMUNE("à Sartrouville"),
      ]
    },
  {
      "slug": "saint-germain-en-laye",
      "nom": "Saint-Germain-en-Laye",
      "a": "à Saint-Germain-en-Laye",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Saint-Germain-en-Laye (78), intervention 7j/7",
      "description": "Rats et souris à Saint-Germain-en-Laye : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Germain-en-Laye, avec son château, sa terrasse et sa forêt, compte un centre ancien dense en commerces et en restaurants, et de grandes maisons entourées de jardins. La forêt toute proche abrite aussi des rongeurs qui s'approchent des habitations à l'automne.",
          "Dans le centre, les réserves des commerces et les caves d'immeubles sont les zones sensibles. Dans les quartiers résidentiels, ce sont les sous-sols, les garages et les dépendances."
      ],
      "lieux": [
          "Réserves des commerces du centre",
          "Caves d’immeubles anciens",
          "Sous-sols et garages",
          "Dépendances en lisière de forêt"
      ],
      "proches": [
          "Le Pecq",
          "Chambourcy",
          "Mareil-Marly",
          "Poissy"
      ],
      "guides": [
          "restaurant-plan-lutte-nuisibles",
          "rongeur-moteur-voiture-cables",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "La forêt de Saint-Germain amène-t-elle des rongeurs dans les maisons ?", "a": "Les maisons en lisière de forêt voient plus souvent des souris, des mulots et parfois des lérots entrer à l'automne. Boucher les accès des sous-sols et des combles est la meilleure prévention."},
        ...FAQ_COMMUNE("à Saint-Germain-en-Laye"),
      ]
    },
  {
      "slug": "mantes-la-jolie",
      "nom": "Mantes-la-Jolie",
      "a": "à Mantes-la-Jolie",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Mantes-la-Jolie (78), intervention 7j/7",
      "description": "Rats et souris à Mantes-la-Jolie : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Mantes-la-Jolie, au bord de la Seine, réunit un centre ancien autour de la collégiale et de grands quartiers d'habitat collectif comme le Val Fourré. Les rats y trouvent nourriture et abri dans les locaux poubelles, les caves et les espaces verts.",
          "Nous intervenons pour les particuliers, les commerces et les bailleurs. Dans les grands ensembles, la dératisation des parties communes est souvent la première étape avant de traiter les logements."
      ],
      "lieux": [
          "Locaux poubelles et vide-ordures",
          "Caves des grands ensembles",
          "Berges de la Seine",
          "Réserves des commerces du centre"
      ],
      "proches": [
          "Mantes-la-Ville",
          "Buchelay",
          "Limay",
          "Magnanville"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "reproduction-des-rats",
          "deratisation-sans-mort-aux-rats"
      ],
      "faq": [
        {"q": "Qui doit dératiser les caves d'une résidence à Mantes-la-Jolie ?", "a": "Les caves et locaux poubelles sont des parties communes : c'est au bailleur ou au syndic d'organiser la dératisation. Chaque logement touché est ensuite traité si besoin."},
        ...FAQ_COMMUNE("à Mantes-la-Jolie"),
      ]
    },
  {
      "slug": "poissy",
      "nom": "Poissy",
      "a": "à Poissy",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Poissy (78), intervention 7j/7",
      "description": "Rats et souris à Poissy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Poissy s'étend le long de la Seine, entre son centre historique autour de la collégiale, ses quartiers résidentiels et ses grandes zones d'activités. Les berges et les jardins sont des lieux de vie pour les rats bruns.",
          "Dans les pavillons proches de la Seine, les rats entrent souvent par les sous-sols et les garages. Pour les entreprises et commerces, nous proposons un suivi régulier avec registre."
      ],
      "lieux": [
          "Berges de la Seine",
          "Sous-sols et garages des pavillons",
          "Zones d’activités et entrepôts",
          "Caves du centre historique"
      ],
      "proches": [
          "Saint-Germain-en-Laye",
          "Carrières-sous-Poissy",
          "Villennes-sur-Seine",
          "Orgeval"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "restaurant-plan-lutte-nuisibles",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Les entrepôts de Poissy peuvent-ils avoir un contrat de dératisation ?", "a": "Oui. Nous mettons en place des postes numérotés, des passages programmés et un rapport à chaque visite, utile lors des audits et des contrôles."},
        ...FAQ_COMMUNE("à Poissy"),
      ]
    },
  {
      "slug": "conflans-sainte-honorine",
      "nom": "Conflans-Sainte-Honorine",
      "a": "à Conflans-Sainte-Honorine",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Conflans-Sainte-Honorine (78), intervention 7j/7",
      "description": "Rats et souris à Conflans-Sainte-Honorine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Conflans-Sainte-Honorine, capitale de la batellerie, est installée au confluent de la Seine et de l'Oise. Les quais, les péniches et les jardins des bords de l'eau sont des lieux où les rats trouvent eau et abri.",
          "Les maisons du coteau et du centre ancien ont souvent des caves et des sous-sols par lesquels les rongeurs s'introduisent. Nous repérons les passages avant de poser le dispositif."
      ],
      "lieux": [
          "Quais et berges de la Seine et de l’Oise",
          "Caves du centre ancien",
          "Jardins en coteau",
          "Garages et sous-sols"
      ],
      "proches": [
          "Andrésy",
          "Maurecourt",
          "Herblay-sur-Seine",
          "Achères"
      ],
      "guides": [
          "rat-compost",
          "rat-dans-les-murs-cloisons",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Habiter près des quais à Conflans augmente-t-il le risque de rats ?", "a": "Les berges sont un milieu naturellement favorable au rat brun. Les maisons proches doivent surveiller les signes de passage et fermer soigneusement les accès aux caves."},
        ...FAQ_COMMUNE("à Conflans-Sainte-Honorine"),
      ]
    },
  {
      "slug": "trappes",
      "nom": "Trappes",
      "a": "à Trappes",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Trappes (78), intervention 7j/7",
      "description": "Rats et souris à Trappes : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Trappes, au cœur de Saint-Quentin-en-Yvelines, compte de nombreux logements collectifs, des zones d'activités et de grandes emprises ferroviaires. Les rongeurs circulent entre les voies, les locaux techniques et les espaces verts.",
          "Dans les résidences, nous traitons en priorité les locaux poubelles, les caves et les parkings, en lien avec les bailleurs. Les commerces et entreprises peuvent bénéficier d'un suivi régulier."
      ],
      "lieux": [
          "Locaux poubelles et parkings",
          "Caves des résidences",
          "Abords des voies ferrées",
          "Zones d’activités"
      ],
      "proches": [
          "Élancourt",
          "Montigny-le-Bretonneux",
          "Plaisir",
          "La Verrière"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "reproduction-des-rats",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les voies ferrées de Trappes favorisent-elles les rats ?", "a": "Les talus et emprises ferroviaires offrent des abris tranquilles aux rongeurs, qui se déplacent ensuite vers les logements et les commerces voisins. Fermer les accès des bâtiments proches est essentiel."},
        ...FAQ_COMMUNE("à Trappes"),
      ]
    },
  {
      "slug": "les-mureaux",
      "nom": "Les Mureaux",
      "a": "aux Mureaux",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation aux Mureaux (78), intervention 7j/7",
      "description": "Rats et souris aux Mureaux : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Les Mureaux, sur la rive gauche de la Seine, mêlent quartiers d'habitat collectif, pavillons et grandes zones industrielles. Les berges et les espaces verts abritent des rats bruns qui gagnent les bâtiments voisins.",
          "Nous intervenons pour les familles, les bailleurs et les entreprises : postes sécurisés, recherche des accès et colmatage, avec un suivi adapté à chaque lieu."
      ],
      "lieux": [
          "Berges de la Seine",
          "Locaux poubelles des résidences",
          "Zones industrielles",
          "Jardins des pavillons"
      ],
      "proches": [
          "Meulan-en-Yvelines",
          "Ecquevilly",
          "Verneuil-sur-Seine",
          "Bouafle"
      ],
      "guides": [
          "rat-compost",
          "rat-vide-sanitaire",
          "deratisation-sans-mort-aux-rats"
      ],
      "faq": [
        {"q": "Comment savoir si les rats viennent des berges aux Mureaux ?", "a": "Les terriers au pied des haies, les coulées dans l'herbe vers la maison et les crottes près des abris de jardin sont des indices. Le technicien identifie le chemin et traite à la source."},
        ...FAQ_COMMUNE("aux Mureaux"),
      ]
    },
  {
      "slug": "houilles",
      "nom": "Houilles",
      "a": "à Houilles",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Houilles (78), intervention 7j/7",
      "description": "Rats et souris à Houilles : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Houilles est une ville surtout pavillonnaire, avec de nombreux jardins et des rues résidentielles proches de la gare. Les rats et les souris y entrent souvent par les vides sanitaires, les garages et les passages de tuyaux.",
          "Dans le centre, les commerces et les petits immeubles ont des caves et des réserves à surveiller. Nous traitons et colmatons les accès pour que les rongeurs ne reviennent pas."
      ],
      "lieux": [
          "Vides sanitaires des pavillons",
          "Garages et abris de jardin",
          "Caves des petits immeubles",
          "Réserves des commerces"
      ],
      "proches": [
          "Sartrouville",
          "Carrières-sur-Seine",
          "Bezons",
          "Chatou"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Pourquoi les souris entrent-elles dans les pavillons de Houilles en hiver ?", "a": "Elles cherchent la chaleur et la nourriture des maisons. Elles passent par des fentes de quelques millimètres : bas de portes, aérations, passages de tuyaux."},
        ...FAQ_COMMUNE("à Houilles"),
      ]
    },
  {
      "slug": "montigny-le-bretonneux",
      "nom": "Montigny-le-Bretonneux",
      "a": "à Montigny-le-Bretonneux",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Montigny-le-Bretonneux (78), intervention 7j/7",
      "description": "Rats et souris à Montigny-le-Bretonneux : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Montigny-le-Bretonneux, cœur de Saint-Quentin-en-Yvelines, compte des quartiers résidentiels récents, des immeubles de bureaux, un grand centre commercial et des espaces verts autour des bassins. Les rongeurs profitent des espaces verts et des locaux techniques.",
          "Les résidences avec parkings souterrains et locaux poubelles sont les points d'entrée les plus fréquents. Pour les bureaux et commerces, nous proposons un suivi avec rapport."
      ],
      "lieux": [
          "Parkings souterrains",
          "Locaux poubelles",
          "Espaces verts et bassins",
          "Réserves des commerces"
      ],
      "proches": [
          "Guyancourt",
          "Voisins-le-Bretonneux",
          "Trappes",
          "Élancourt"
      ],
      "guides": [
          "restaurant-plan-lutte-nuisibles",
          "souris-par-ou-entrent-elles",
          "rat-dans-les-toilettes"
      ],
      "faq": [
        {"q": "Un immeuble récent peut-il avoir des rats à Montigny ?", "a": "Oui : les rongeurs passent par les parkings, les locaux techniques et les gaines, même dans un bâtiment neuf. Le colmatage des passages autour des réseaux est déterminant."},
        ...FAQ_COMMUNE("à Montigny-le-Bretonneux"),
      ]
    },
  {
      "slug": "evry-courcouronnes",
      "nom": "Évry-Courcouronnes",
      "a": "à Évry-Courcouronnes",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Évry-Courcouronnes (91), intervention 7j/7",
      "description": "Rats et souris à Évry-Courcouronnes : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Évry-Courcouronnes, préfecture de l'Essonne, réunit des quartiers de grands ensembles, des pavillons, une université et de nombreux commerces autour de l'Agora. Les rongeurs s'installent dans les locaux poubelles, les parkings et les espaces verts.",
          "Le long de la Seine et dans les parcs, les rats bruns trouvent eau et abri. Dans les résidences, nous traitons en priorité les parties communes, en lien avec les bailleurs et les syndics."
      ],
      "lieux": [
          "Locaux poubelles et parkings",
          "Espaces verts et bords de Seine",
          "Caves des résidences",
          "Réserves des commerces"
      ],
      "proches": [
          "Ris-Orangis",
          "Corbeil-Essonnes",
          "Lisses",
          "Bondoufle"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "reproduction-des-rats",
          "restaurant-plan-lutte-nuisibles"
      ],
      "faq": [
        {"q": "Qui contacter pour des rats dans une résidence à Évry-Courcouronnes ?", "a": "Prévenez votre bailleur ou votre syndic : la dératisation des caves, parkings et locaux poubelles relève des parties communes. Nous intervenons ensuite dans les logements touchés."},
        ...FAQ_COMMUNE("à Évry-Courcouronnes"),
      ]
    },
  {
      "slug": "corbeil-essonnes",
      "nom": "Corbeil-Essonnes",
      "a": "à Corbeil-Essonnes",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Corbeil-Essonnes (91), intervention 7j/7",
      "description": "Rats et souris à Corbeil-Essonnes : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Corbeil-Essonnes est née au confluent de la Seine et de l'Essonne. Les quais, les anciens bâtiments industriels comme les Grands Moulins et le centre ancien offrent aux rats des berges et des caves où s'abriter.",
          "Dans les quartiers pavillonnaires, les rongeurs passent par les jardins et les sous-sols. Nous repérons les accès, posons des postes sécurisés et colmatons."
      ],
      "lieux": [
          "Quais de la Seine et de l’Essonne",
          "Caves du centre ancien",
          "Jardins et sous-sols",
          "Locaux poubelles des résidences"
      ],
      "proches": [
          "Évry-Courcouronnes",
          "Saint-Germain-lès-Corbeil",
          "Villabé",
          "Le Coudray-Montceaux"
      ],
      "guides": [
          "rat-dans-les-murs-cloisons",
          "rat-compost",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Les rivières de Corbeil-Essonnes attirent-elles les rats ?", "a": "Oui, la Seine et l'Essonne offrent eau et terriers aux rats bruns. Les maisons proches des berges doivent surveiller leurs sous-sols et fermer les passages."},
        ...FAQ_COMMUNE("à Corbeil-Essonnes"),
      ]
    },
  {
      "slug": "massy",
      "nom": "Massy",
      "a": "à Massy",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Massy (91), intervention 7j/7",
      "description": "Rats et souris à Massy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Massy, grand pôle de gares avec le TGV et le RER, compte des quartiers d'affaires récents comme Atlantis, des grands ensembles et des zones pavillonnaires. Les rongeurs circulent entre les chantiers, les parkings et les locaux techniques.",
          "Dans les pavillons, les souris et les rats entrent par les vides sanitaires et les garages. Pour les immeubles et bureaux, nous traitons les parties communes avec un suivi régulier."
      ],
      "lieux": [
          "Parkings et locaux techniques",
          "Chantiers et terrains en travaux",
          "Vides sanitaires des pavillons",
          "Locaux poubelles"
      ],
      "proches": [
          "Palaiseau",
          "Antony",
          "Wissous",
          "Chilly-Mazarin"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Les chantiers de Massy font-ils fuir les rats vers les maisons ?", "a": "Les travaux dérangent les colonies installées dans le sol et les réseaux, qui cherchent de nouveaux abris dans les bâtiments voisins. Une intervention rapide évite qu'elles s'installent."},
        ...FAQ_COMMUNE("à Massy"),
      ]
    },
  {
      "slug": "savigny-sur-orge",
      "nom": "Savigny-sur-Orge",
      "a": "à Savigny-sur-Orge",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Savigny-sur-Orge (91), intervention 7j/7",
      "description": "Rats et souris à Savigny-sur-Orge : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Savigny-sur-Orge, dans la vallée de l'Orge, est une ville largement pavillonnaire, avec de nombreux jardins et des berges boisées. Les rats bruns vivent le long de la rivière et s'approchent des maisons, surtout à l'automne.",
          "Nous inspectons les jardins, les abris, les composts et les sous-sols, puis nous traitons et fermons les accès pour une protection durable."
      ],
      "lieux": [
          "Berges de l’Orge",
          "Jardins et composts",
          "Sous-sols et garages",
          "Abris de jardin"
      ],
      "proches": [
          "Viry-Châtillon",
          "Morsang-sur-Orge",
          "Juvisy-sur-Orge",
          "Épinay-sur-Orge"
      ],
      "guides": [
          "rat-compost",
          "trou-dans-le-jardin",
          "nourrir-oiseaux-pigeons-attire-rats"
      ],
      "faq": [
        {"q": "Un compost attire-t-il les rats à Savigny-sur-Orge ?", "a": "Un compost ouvert ou mal entretenu est une source de nourriture et de chaleur. Un composteur fermé, sans restes de viande ni de pain, limite fortement le risque."},
        ...FAQ_COMMUNE("à Savigny-sur-Orge"),
      ]
    },
  {
      "slug": "palaiseau",
      "nom": "Palaiseau",
      "a": "à Palaiseau",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Palaiseau (91), intervention 7j/7",
      "description": "Rats et souris à Palaiseau : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Palaiseau s'étend du centre ancien, avec ses maisons en pierre, jusqu'au plateau de Saclay et ses grands établissements d'enseignement et de recherche. Les quartiers pavillonnaires et boisés sont exposés aux rongeurs des jardins et des bois.",
          "Dans les maisons anciennes, les caves et les murs en pierre offrent de nombreux passages. Nous les repérons avant de poser un dispositif adapté."
      ],
      "lieux": [
          "Caves des maisons anciennes",
          "Jardins et lisières de bois",
          "Sous-sols et garages",
          "Résidences étudiantes et locaux techniques"
      ],
      "proches": [
          "Massy",
          "Orsay",
          "Igny",
          "Villebon-sur-Yvette"
      ],
      "guides": [
          "rat-dans-les-murs-cloisons",
          "lerot-grenier-combles",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les maisons en pierre de Palaiseau sont-elles plus exposées aux rongeurs ?", "a": "Les murs anciens ont souvent des joints abîmés et des cavités par lesquels souris et rats circulent. Le colmatage au mortier ou à la laine d'acier est alors indispensable."},
        ...FAQ_COMMUNE("à Palaiseau"),
      ]
    },
  {
      "slug": "athis-mons",
      "nom": "Athis-Mons",
      "a": "à Athis-Mons",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Athis-Mons (91), intervention 7j/7",
      "description": "Rats et souris à Athis-Mons : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Athis-Mons, entre la Seine et le plateau d'Orly, compte des quartiers pavillonnaires en coteau, des résidences et des zones d'activités proches de l'aéroport. Les rongeurs passent des espaces verts et des berges aux habitations.",
          "Dans les pavillons, nous traitons les jardins, les sous-sols et les garages. Pour les entreprises de la zone aéroportuaire, nous proposons un suivi régulier."
      ],
      "lieux": [
          "Coteaux et jardins",
          "Berges de la Seine",
          "Zones d’activités",
          "Sous-sols des pavillons"
      ],
      "proches": [
          "Paray-Vieille-Poste",
          "Juvisy-sur-Orge",
          "Morangis",
          "Ablon-sur-Seine"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "restaurant-plan-lutte-nuisibles"
      ],
      "faq": [
        {"q": "Faut-il traiter le jardin contre les rats à Athis-Mons ?", "a": "Si des terriers sont actifs, oui : des postes sécurisés au jardin, hors de portée des animaux, réduisent la population avant qu'elle n'entre dans la maison."},
        ...FAQ_COMMUNE("à Athis-Mons"),
      ]
    },
  {
      "slug": "sainte-genevieve-des-bois",
      "nom": "Sainte-Geneviève-des-Bois",
      "a": "à Sainte-Geneviève-des-Bois",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Sainte-Geneviève-des-Bois (91), intervention 7j/7",
      "description": "Rats et souris à Sainte-Geneviève-des-Bois : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Sainte-Geneviève-des-Bois est une ville verte et largement pavillonnaire, entourée de bois et de parcs. Les souris et les rats des espaces verts gagnent les maisons à l'arrivée du froid.",
          "Nous inspectons les sous-sols, les garages, les combles et les abris de jardin, et nous adaptons le dispositif à la présence d'enfants et d'animaux."
      ],
      "lieux": [
          "Lisières de bois et parcs",
          "Sous-sols et garages",
          "Combles et isolation",
          "Abris de jardin"
      ],
      "proches": [
          "Saint-Michel-sur-Orge",
          "Fleury-Mérogis",
          "Morsang-sur-Orge",
          "Villemoisson-sur-Orge"
      ],
      "guides": [
          "lerot-grenier-combles",
          "souris-par-ou-entrent-elles",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Des bruits dans les combles à Sainte-Geneviève-des-Bois : rats, souris ou lérot ?", "a": "Les trois sont possibles près des bois. Les crottes, l'heure des bruits et les dégâts permettent au technicien d'identifier l'animal et de choisir la bonne méthode."},
        ...FAQ_COMMUNE("à Sainte-Geneviève-des-Bois"),
      ]
    },
  {
      "slug": "vigneux-sur-seine",
      "nom": "Vigneux-sur-Seine",
      "a": "à Vigneux-sur-Seine",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Vigneux-sur-Seine (91), intervention 7j/7",
      "description": "Rats et souris à Vigneux-sur-Seine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Vigneux-sur-Seine, entre la Seine, ses lacs et la forêt de Sénart, compte des quartiers d'habitat collectif et des zones pavillonnaires. L'eau et les espaces boisés offrent aux rongeurs de nombreux abris.",
          "Dans les résidences, les caves et locaux poubelles sont traités avec les bailleurs. Dans les maisons, nous inspectons les jardins et les sous-sols."
      ],
      "lieux": [
          "Bords de Seine et des lacs",
          "Caves et locaux poubelles",
          "Lisière de la forêt de Sénart",
          "Jardins et sous-sols"
      ],
      "proches": [
          "Draveil",
          "Montgeron",
          "Athis-Mons",
          "Juvisy-sur-Orge"
      ],
      "guides": [
          "rat-compost",
          "rat-dans-les-toilettes",
          "reproduction-des-rats"
      ],
      "faq": [
        {"q": "Les lacs de Vigneux attirent-ils les rats ?", "a": "Les plans d'eau et leurs berges sont des milieux favorables au rat brun. Les habitations proches doivent fermer les accès aux caves et éviter de laisser de la nourriture dehors."},
        ...FAQ_COMMUNE("à Vigneux-sur-Seine"),
      ]
    },
  {
      "slug": "ris-orangis",
      "nom": "Ris-Orangis",
      "a": "à Ris-Orangis",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Ris-Orangis (91), intervention 7j/7",
      "description": "Rats et souris à Ris-Orangis : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Ris-Orangis, au bord de la Seine, mêle grands ensembles, quartiers pavillonnaires et parcs. Les rats bruns des berges et des espaces verts trouvent refuge dans les caves et les locaux poubelles.",
          "Nous intervenons pour les particuliers et les bailleurs : traitement des parties communes, puis des logements, et colmatage des accès."
      ],
      "lieux": [
          "Berges de la Seine",
          "Caves et locaux poubelles",
          "Parcs et espaces verts",
          "Sous-sols des pavillons"
      ],
      "proches": [
          "Évry-Courcouronnes",
          "Grigny",
          "Draveil",
          "Bondoufle"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "rat-vide-sanitaire",
          "deratisation-sans-mort-aux-rats"
      ],
      "faq": [
        {"q": "Peut-on dératiser sans raticide à Ris-Orangis ?", "a": "Oui, en méthode alternative, avec le piège multicapture Ekomille posé sur le passage des rongeurs. La méthode la plus courante reste les postes d'appâtage sécurisés."},
        ...FAQ_COMMUNE("à Ris-Orangis"),
      ]
    },
  {
      "slug": "viry-chatillon",
      "nom": "Viry-Châtillon",
      "a": "à Viry-Châtillon",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Viry-Châtillon (91), intervention 7j/7",
      "description": "Rats et souris à Viry-Châtillon : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Viry-Châtillon, entre la Seine, l'Orge et ses étangs, compte des quartiers pavillonnaires, des résidences et des espaces verts. L'eau omniprésente favorise la présence de rats bruns.",
          "Dans les pavillons proches des berges, nous traitons les jardins et les sous-sols. Dans les résidences, nous intervenons sur les caves et locaux poubelles."
      ],
      "lieux": [
          "Berges de la Seine et de l’Orge",
          "Bords des étangs",
          "Caves des résidences",
          "Jardins et sous-sols"
      ],
      "proches": [
          "Grigny",
          "Savigny-sur-Orge",
          "Juvisy-sur-Orge",
          "Morsang-sur-Orge"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-compost",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Des trous dans le jardin à Viry-Châtillon : rat ou taupe ?", "a": "Un trou net de quelques centimètres avec une coulée vers une haie ou un abri est souvent celui d'un rat. Une taupe laisse plutôt des monticules de terre. Le technicien fait la différence sur place."},
        ...FAQ_COMMUNE("à Viry-Châtillon"),
      ]
    },
  {
      "slug": "meaux",
      "nom": "Meaux",
      "a": "à Meaux",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Meaux (77), intervention 7j/7",
      "description": "Rats et souris à Meaux : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Meaux, au bord de la Marne, réunit un centre historique autour de la cathédrale et de la cité épiscopale, des quartiers d'habitat collectif comme Beauval et Pierre-Collinet, et des zones pavillonnaires. Les berges et les caves anciennes attirent les rongeurs.",
          "Dans le centre, les commerces et restaurants demandent un suivi régulier. Dans les résidences, nous traitons les parties communes avec les bailleurs."
      ],
      "lieux": [
          "Berges de la Marne",
          "Caves du centre historique",
          "Locaux poubelles des résidences",
          "Réserves des commerces"
      ],
      "proches": [
          "Trilport",
          "Nanteuil-lès-Meaux",
          "Chauconin-Neufmontiers",
          "Mareuil-lès-Meaux"
      ],
      "guides": [
          "restaurant-plan-lutte-nuisibles",
          "rat-dans-les-murs-cloisons",
          "reproduction-des-rats"
      ],
      "faq": [
        {"q": "Intervenez-vous jusqu'à Meaux ?", "a": "Oui, nous intervenons en Seine-et-Marne, notamment à Meaux. Le délai dépend du planning du jour : appelez le 07 68 07 72 19 pour connaître la disponibilité."},
        ...FAQ_COMMUNE("à Meaux"),
      ]
    },
  {
      "slug": "chelles",
      "nom": "Chelles",
      "a": "à Chelles",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Chelles (77), intervention 7j/7",
      "description": "Rats et souris à Chelles : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Chelles, entre la Marne et la montagne de Chelles, est une grande ville pavillonnaire avec des quartiers de résidences. Les rats bruns des berges et des jardins s'approchent des maisons, surtout à l'automne.",
          "Nous inspectons les sous-sols, les garages et les jardins, puis nous posons un dispositif sécurisé et colmatons les accès."
      ],
      "lieux": [
          "Berges de la Marne",
          "Jardins et composts",
          "Sous-sols et garages",
          "Locaux poubelles des résidences"
      ],
      "proches": [
          "Vaires-sur-Marne",
          "Gagny",
          "Montfermeil",
          "Brou-sur-Chantereine"
      ],
      "guides": [
          "rat-compost",
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les rats de la Marne remontent-ils jusqu'aux maisons de Chelles ?", "a": "Oui, surtout quand l'eau monte ou quand le froid arrive. Les maisons proches des berges doivent surveiller leurs sous-sols et fermer les passages."},
        ...FAQ_COMMUNE("à Chelles"),
      ]
    },
  {
      "slug": "melun",
      "nom": "Melun",
      "a": "à Melun",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Melun (77), intervention 7j/7",
      "description": "Rats et souris à Melun : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Melun, préfecture de la Seine-et-Marne, s'est construite autour de l'île Saint-Étienne, sur la Seine. Le centre ancien, ses caves et ses commerces, ainsi que les berges, sont des zones où les rats s'installent.",
          "Dans les quartiers résidentiels, nous traitons les sous-sols, les jardins et les locaux poubelles, avec un colmatage adapté à chaque bâtiment."
      ],
      "lieux": [
          "Quais de la Seine",
          "Caves du centre ancien",
          "Réserves des commerces",
          "Locaux poubelles"
      ],
      "proches": [
          "Dammarie-les-Lys",
          "Le Mée-sur-Seine",
          "Vaux-le-Pénil",
          "Rubelles"
      ],
      "guides": [
          "rat-dans-les-murs-cloisons",
          "restaurant-plan-lutte-nuisibles",
          "rat-dans-les-toilettes"
      ],
      "faq": [
        {"q": "Les commerces du centre de Melun ont-ils des obligations contre les rats ?", "a": "Les établissements alimentaires doivent maîtriser les nuisibles. Nous mettons en place un plan de lutte avec postes numérotés et rapport à chaque passage."},
        ...FAQ_COMMUNE("à Melun"),
      ]
    },
  {
      "slug": "pontault-combault",
      "nom": "Pontault-Combault",
      "a": "à Pontault-Combault",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Pontault-Combault (77), intervention 7j/7",
      "description": "Rats et souris à Pontault-Combault : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Pontault-Combault est une ville surtout pavillonnaire, avec de nombreux jardins, des zones commerciales et des espaces boisés. Les souris et les rats y entrent par les garages, les vides sanitaires et les passages de tuyaux.",
          "Dans les zones commerciales, nous proposons un suivi régulier. Chez les particuliers, nous traitons et colmatons pour une protection durable."
      ],
      "lieux": [
          "Vides sanitaires",
          "Garages et abris de jardin",
          "Zones commerciales",
          "Lisières boisées"
      ],
      "proches": [
          "Roissy-en-Brie",
          "Émerainville",
          "Ozoir-la-Ferrière",
          "Le Plessis-Trévise"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "rongeur-moteur-voiture-cables",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Des câbles de voiture rongés à Pontault-Combault : est-ce un rat ?", "a": "Rats, souris et fouines peuvent ronger les câbles d'un moteur. Les traces et le lieu de stationnement aident à identifier l'animal ; pour les rongeurs, nous traitons le garage et ses abords."},
        ...FAQ_COMMUNE("à Pontault-Combault"),
      ]
    },
  {
      "slug": "savigny-le-temple",
      "nom": "Savigny-le-Temple",
      "a": "à Savigny-le-Temple",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Savigny-le-Temple (77), intervention 7j/7",
      "description": "Rats et souris à Savigny-le-Temple : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Savigny-le-Temple, ville de Sénart, compte des quartiers récents, des pavillons et des espaces boisés. Les rongeurs des bois et des champs voisins s'approchent des habitations à l'automne.",
          "Nous traitons les maisons, les résidences et les locaux d'activités, en repérant d'abord les accès : garages, aérations, passages de réseaux."
      ],
      "lieux": [
          "Lisières boisées",
          "Garages et sous-sols",
          "Locaux poubelles",
          "Aérations et passages de réseaux"
      ],
      "proches": [
          "Cesson",
          "Nandy",
          "Vert-Saint-Denis",
          "Saint-Pierre-du-Perray"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "lerot-grenier-combles",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Pourquoi plus de souris à Savigny-le-Temple à l'automne ?", "a": "Les champs et les bois voisins se vident après les récoltes et avec le froid : les souris cherchent un abri chauffé. C'est le moment de vérifier les bas de portes et les aérations."},
        ...FAQ_COMMUNE("à Savigny-le-Temple"),
      ]
    },
  {
      "slug": "bussy-saint-georges",
      "nom": "Bussy-Saint-Georges",
      "a": "à Bussy-Saint-Georges",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Bussy-Saint-Georges (77), intervention 7j/7",
      "description": "Rats et souris à Bussy-Saint-Georges : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Bussy-Saint-Georges, ville de Marne-la-Vallée, compte de nombreux quartiers récents, des résidences avec parkings souterrains et des espaces verts. Même dans le neuf, les rongeurs passent par les locaux techniques et les réseaux.",
          "Nous intervenons pour les particuliers, les copropriétés et les commerces, avec un traitement des parties communes et un colmatage des passages."
      ],
      "lieux": [
          "Parkings souterrains",
          "Locaux techniques et poubelles",
          "Espaces verts",
          "Garages des maisons"
      ],
      "proches": [
          "Bussy-Saint-Martin",
          "Collégien",
          "Montévrain",
          "Jossigny"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "souris-par-ou-entrent-elles",
          "restaurant-plan-lutte-nuisibles"
      ],
      "faq": [
        {"q": "Un logement neuf à Bussy-Saint-Georges peut-il avoir des rongeurs ?", "a": "Oui. Les rongeurs utilisent les gaines, les parkings et les passages de réseaux, même dans les bâtiments récents. Le colmatage autour des tuyaux est souvent la clé."},
        ...FAQ_COMMUNE("à Bussy-Saint-Georges"),
      ]
    },
  {
      "slug": "champs-sur-marne",
      "nom": "Champs-sur-Marne",
      "a": "à Champs-sur-Marne",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Champs-sur-Marne (77), intervention 7j/7",
      "description": "Rats et souris à Champs-sur-Marne : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Champs-sur-Marne, avec son château, son parc et la cité Descartes, mêle pavillons, résidences étudiantes et bords de Marne. Les rongeurs des berges et du parc s'approchent des bâtiments.",
          "Nous traitons les maisons, les résidences et les locaux, avec une attention particulière aux caves, aux parkings et aux jardins."
      ],
      "lieux": [
          "Bords de Marne",
          "Résidences et parkings",
          "Jardins des pavillons",
          "Locaux techniques"
      ],
      "proches": [
          "Noisiel",
          "Torcy",
          "Noisy-le-Grand",
          "Émerainville"
      ],
      "guides": [
          "rat-compost",
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Intervenez-vous dans les résidences étudiantes de Champs-sur-Marne ?", "a": "Oui, pour les gestionnaires comme pour les étudiants. Le traitement des parties communes et des cuisines partagées est souvent prioritaire."},
        ...FAQ_COMMUNE("à Champs-sur-Marne"),
      ]
    },
  {
      "slug": "villeparisis",
      "nom": "Villeparisis",
      "a": "à Villeparisis",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Villeparisis (77), intervention 7j/7",
      "description": "Rats et souris à Villeparisis : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Villeparisis, traversée par le canal de l'Ourcq, est une ville pavillonnaire avec de nombreux jardins. Les berges du canal sont un milieu favorable aux rats bruns, qui gagnent les maisons voisines.",
          "Nous inspectons les jardins, les composts, les sous-sols et les garages, puis nous traitons et fermons les accès."
      ],
      "lieux": [
          "Berges du canal de l’Ourcq",
          "Jardins et composts",
          "Sous-sols et garages",
          "Abris de jardin"
      ],
      "proches": [
          "Mitry-Mory",
          "Claye-Souilly",
          "Vaujours",
          "Courtry"
      ],
      "guides": [
          "rat-compost",
          "trou-dans-le-jardin",
          "nourrir-oiseaux-pigeons-attire-rats"
      ],
      "faq": [
        {"q": "Le canal de l'Ourcq attire-t-il les rats à Villeparisis ?", "a": "Oui, ses berges offrent eau et terriers. Les maisons proches doivent éviter de laisser de la nourriture dehors et surveiller les abris de jardin."},
        ...FAQ_COMMUNE("à Villeparisis"),
      ]
    },
  {
      "slug": "dammarie-les-lys",
      "nom": "Dammarie-lès-Lys",
      "a": "à Dammarie-lès-Lys",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Dammarie-lès-Lys (77), intervention 7j/7",
      "description": "Rats et souris à Dammarie-lès-Lys : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Dammarie-lès-Lys, sur les bords de Seine face à Melun, compte des quartiers d'habitat collectif, des pavillons et des zones d'activités. Les berges et les espaces verts abritent des rats bruns.",
          "Dans les résidences, nous traitons les caves et les locaux poubelles avec les bailleurs ; dans les maisons, les jardins et les sous-sols."
      ],
      "lieux": [
          "Berges de la Seine",
          "Caves et locaux poubelles",
          "Zones d’activités",
          "Jardins des pavillons"
      ],
      "proches": [
          "Melun",
          "Le Mée-sur-Seine",
          "Boissise-le-Roi",
          "Chartrettes"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "reproduction-des-rats",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Des rats dans les caves à Dammarie-lès-Lys : qui doit agir ?", "a": "Les caves sont des parties communes : c'est au bailleur ou au syndic d'organiser la dératisation. Nous intervenons rapidement sur demande."},
        ...FAQ_COMMUNE("à Dammarie-lès-Lys"),
      ]
    },
  {
      "slug": "combs-la-ville",
      "nom": "Combs-la-Ville",
      "a": "à Combs-la-Ville",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Combs-la-Ville (77), intervention 7j/7",
      "description": "Rats et souris à Combs-la-Ville : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Combs-la-Ville, dans la vallée de l'Yerres, est une ville largement pavillonnaire avec des berges boisées et des parcs. Les rats et les souris des bords de rivière s'approchent des maisons.",
          "Nous inspectons les jardins, les sous-sols et les garages, et posons un dispositif adapté à la présence d'enfants et d'animaux."
      ],
      "lieux": [
          "Berges de l’Yerres",
          "Jardins et parcs",
          "Sous-sols et garages",
          "Abris de jardin"
      ],
      "proches": [
          "Moissy-Cramayel",
          "Quincy-sous-Sénart",
          "Brie-Comte-Robert",
          "Lieusaint"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-compost",
          "deratisation-sans-mort-aux-rats"
      ],
      "faq": [
        {"q": "Avec un chien, peut-on dératiser le jardin à Combs-la-Ville ?", "a": "Oui. Les postes sont verrouillés et inaccessibles aux animaux ; en alternative, nous pouvons utiliser le piège Ekomille, sans raticide."},
        ...FAQ_COMMUNE("à Combs-la-Ville"),
      ]
    },
  // ── Villes où seul un concurrent avait une page (93, 92, 94, 91, 95, 78), 12/11/2026 ──
  {
      "slug": "montreuil",
      "nom": "Montreuil",
      "a": "à Montreuil",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Montreuil (93), rats et souris",
      "description": "Rats et souris à Montreuil : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Montreuil, aux portes de Paris, est l'une des plus grandes villes de Seine-Saint-Denis. Le Bas-Montreuil mêle immeubles anciens, anciens ateliers et cours intérieures ; le Haut-Montreuil, plus vert, compte de nombreux pavillons, des cités et les anciens murs à pêches. Les rongeurs trouvent partout de quoi s'abriter.",
          "Dans les immeubles, nous traitons les caves et les locaux poubelles en lien avec le syndic ou le bailleur. Dans les pavillons, nous inspectons les jardins, les composts, les sous-sols et les garages, puis nous bouchons les accès."
      ],
      "lieux": [
          "Caves et cours du Bas-Montreuil",
          "Jardins et murs à pêches du Haut-Montreuil",
          "Locaux poubelles des résidences",
          "Réserves des commerces et marchés"
      ],
      "proches": [
          "Bagnolet",
          "Vincennes",
          "Fontenay-sous-Bois",
          "Romainville"
      ],
      "guides": [
          "rat-compost",
          "rat-dans-les-murs-cloisons",
          "restaurant-plan-lutte-nuisibles"
      ],
      "faq": [
        {"q": "Les murs à pêches et les jardins du Haut-Montreuil attirent-ils les rats ?", "a": "Les jardins, composts et vergers offrent nourriture et abri aux rongeurs. Les maisons voisines doivent fermer leurs composts, ranger la nourriture des animaux et boucher les accès aux sous-sols."},
        ...FAQ_COMMUNE("à Montreuil"),
      ]
    },
  {
      "slug": "pantin",
      "nom": "Pantin",
      "a": "à Pantin",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Pantin (93), rats et souris",
      "description": "Rats et souris à Pantin : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Pantin, entre Paris et Bobigny, est traversée par le canal de l'Ourcq. Anciens sites industriels transformés en bureaux et en logements, immeubles de faubourg, résidences et pavillons : la ville a beaucoup changé, mais l'eau du canal et les réseaux restent des couloirs pour les rats.",
          "Nous traitons les caves, les parkings et les locaux poubelles des résidences, ainsi que les commerces et restaurants, avec un rapport après chaque passage."
      ],
      "lieux": [
          "Berges du canal de l’Ourcq",
          "Caves et parkings des résidences",
          "Locaux poubelles",
          "Réserves des commerces"
      ],
      "proches": [
          "Le Pré-Saint-Gervais",
          "Bobigny",
          "Aubervilliers",
          "Les Lilas"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "rat-vide-sanitaire",
          "restaurant-plan-lutte-nuisibles"
      ],
      "faq": [
        {"q": "Le canal de l'Ourcq amène-t-il des rats à Pantin ?", "a": "Les berges du canal sont un milieu favorable aux surmulots. Les immeubles proches doivent surveiller leurs caves et parkings, et fermer les accès par les réseaux."},
        ...FAQ_COMMUNE("à Pantin"),
      ]
    },
  {
      "slug": "bagnolet",
      "nom": "Bagnolet",
      "a": "à Bagnolet",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Bagnolet (93), rats et souris",
      "description": "Rats et souris à Bagnolet : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Bagnolet, à la porte de Paris, réunit des quartiers d'habitat collectif, des immeubles plus anciens et de nombreux pavillons sur ses hauteurs. Les grands axes, les centres commerciaux et les résidences offrent aux rongeurs nourriture et abri.",
          "Nous commençons toujours par les parties communes dans les résidences, puis les logements touchés. Dans les maisons, nous contrôlons jardins, sous-sols et garages."
      ],
      "lieux": [
          "Locaux poubelles et vide-ordures",
          "Caves des résidences",
          "Jardins des pavillons",
          "Abords des centres commerciaux"
      ],
      "proches": [
          "Montreuil",
          "Les Lilas",
          "Romainville",
          "Paris 20e"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "rat-dans-les-murs-cloisons",
          "reproduction-des-rats"
      ],
      "faq": [
        {"q": "Qui doit dératiser une résidence à Bagnolet ?", "a": "Les caves et les locaux poubelles sont des parties communes : c'est au bailleur ou au syndic d'organiser la dératisation. Les logements sont traités ensuite si besoin."},
        ...FAQ_COMMUNE("à Bagnolet"),
      ]
    },
  {
      "slug": "les-lilas",
      "nom": "Les Lilas",
      "a": "aux Lilas",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation aux Lilas (93), rats et souris",
      "description": "Rats et souris aux Lilas : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Les Lilas est une petite ville dense, collée au 19e et au 20e arrondissement, avec des immeubles, des résidences et de nombreuses maisons de ville. Les caves, les cours et les jardins sont les endroits où l'on trouve des rongeurs.",
          "Dans une ville aussi resserrée, les rongeurs passent facilement d'un bâtiment à l'autre : nous cherchons toujours le point d'entrée avant de traiter."
      ],
      "lieux": [
          "Caves des immeubles",
          "Cours intérieures",
          "Jardins des maisons de ville",
          "Réserves des commerces"
      ],
      "proches": [
          "Bagnolet",
          "Romainville",
          "Le Pré-Saint-Gervais",
          "Paris 20e"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "rats-dans-les-combles",
          "rat-dans-les-murs-cloisons"
      ],
      "faq": [
        {"q": "Des souris dans une maison de ville aux Lilas : par où entrent-elles ?", "a": "Le plus souvent par les sous-sols, les soupiraux, les passages de tuyaux et les bas de portes. Nous traitons et bouchons ces accès."},
        ...FAQ_COMMUNE("aux Lilas"),
      ]
    },
  {
      "slug": "bobigny",
      "nom": "Bobigny",
      "a": "à Bobigny",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Bobigny (93), rats et souris",
      "description": "Rats et souris à Bobigny : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Bobigny, préfecture de la Seine-Saint-Denis, est une ville de grands ensembles, d'équipements publics et de quartiers pavillonnaires, traversée par le canal de l'Ourcq. Les rongeurs y trouvent abri dans les caves, les locaux poubelles et le long du canal.",
          "Nous intervenons pour les particuliers, les bailleurs, les commerces et les établissements, avec un rapport à chaque passage."
      ],
      "lieux": [
          "Berges du canal de l’Ourcq",
          "Caves et locaux poubelles des cités",
          "Jardins des pavillons",
          "Abords des marchés et commerces"
      ],
      "proches": [
          "Pantin",
          "Drancy",
          "Noisy-le-Sec",
          "Romainville"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "reproduction-des-rats",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Les grands ensembles de Bobigny ont-ils plus de rats ?", "a": "Les locaux poubelles et vide-ordures des grandes résidences concentrent la nourriture, ce qui attire les rats. Une dératisation régulière des parties communes, organisée par le bailleur, est la base de la prévention."},
        ...FAQ_COMMUNE("à Bobigny"),
      ]
    },
  {
      "slug": "aulnay-sous-bois",
      "nom": "Aulnay-sous-Bois",
      "a": "à Aulnay-sous-Bois",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Aulnay-sous-Bois (93), rats et souris",
      "description": "Rats et souris à Aulnay-sous-Bois : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Aulnay-sous-Bois est une grande ville de Seine-Saint-Denis, avec au sud de nombreux quartiers pavillonnaires et au nord de grands ensembles. Les jardins, les parcs et les résidences offrent aux rats et aux souris de nombreux abris.",
          "Dans les maisons, nous inspectons les jardins, les sous-sols et les garages. Dans les résidences, nous traitons les parties communes avec le bailleur."
      ],
      "lieux": [
          "Jardins et abris des pavillons",
          "Sous-sols et garages",
          "Locaux poubelles des résidences",
          "Abords des parcs"
      ],
      "proches": [
          "Sevran",
          "Villepinte",
          "Le Blanc-Mesnil",
          "Bondy"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-compost",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Des rats dans mon jardin à Aulnay-sous-Bois : que faire ?", "a": "Retirez la nourriture accessible (compost ouvert, graines, croquettes), repérez les terriers au pied des murs et faites poser des postes sécurisés. Nous bouchons ensuite les accès vers la maison."},
        ...FAQ_COMMUNE("à Aulnay-sous-Bois"),
      ]
    },
  {
      "slug": "livry-gargan",
      "nom": "Livry-Gargan",
      "a": "à Livry-Gargan",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Livry-Gargan (93), rats et souris",
      "description": "Rats et souris à Livry-Gargan : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Livry-Gargan est une ville très pavillonnaire de l'est de la Seine-Saint-Denis, avec de grands jardins et des espaces boisés à proximité. Les rats et les souris y vivent surtout dans les jardins, les sous-sols et les garages.",
          "Nous adaptons le dispositif à chaque maison, avec des postes verrouillés ou un piège sans raticide pour les familles avec enfants et animaux."
      ],
      "lieux": [
          "Jardins et composts",
          "Sous-sols et garages",
          "Abris de jardin et tas de bois",
          "Bords du lac et des parcs"
      ],
      "proches": [
          "Sevran",
          "Clichy-sous-Bois",
          "Les Pavillons-sous-Bois",
          "Vaujours"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rat-compost"
      ],
      "faq": [
        {"q": "Peut-on dératiser un jardin à Livry-Gargan sans raticide ?", "a": "Oui, avec le piège Ekomille ou des pièges mécaniques. Nous choisissons la méthode avec vous selon la présence d'enfants et d'animaux."},
        ...FAQ_COMMUNE("à Livry-Gargan"),
      ]
    },
  {
      "slug": "epinay-sur-seine",
      "nom": "Épinay-sur-Seine",
      "a": "à Épinay-sur-Seine",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Épinay-sur-Seine (93), rats et souris",
      "description": "Rats et souris à Épinay-sur-Seine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Épinay-sur-Seine s'étend le long de la Seine, avec des quartiers d'habitat collectif comme Orgemont, un centre-ville rénové et des pavillons. Les berges et les résidences sont les lieux où les rats sont le plus présents.",
          "Nous traitons les caves, les parkings et les locaux poubelles des résidences avec les bailleurs, et les maisons proches des berges."
      ],
      "lieux": [
          "Berges de la Seine",
          "Caves et parkings des résidences",
          "Locaux poubelles",
          "Jardins des pavillons"
      ],
      "proches": [
          "Saint-Denis",
          "Villetaneuse",
          "Deuil-la-Barre",
          "Enghien-les-Bains"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "rat-vide-sanitaire",
          "reproduction-des-rats"
      ],
      "faq": [
        {"q": "Les crues de la Seine font-elles sortir les rats à Épinay ?", "a": "Oui, quand le fleuve monte, les rats quittent leurs terriers des berges et cherchent refuge dans les caves et les jardins proches. C'est souvent après ces épisodes que l'on nous appelle."},
        ...FAQ_COMMUNE("à Épinay-sur-Seine"),
      ]
    },
  {
      "slug": "malakoff",
      "nom": "Malakoff",
      "a": "à Malakoff",
      "code": "92",
      "departement": "Hauts-de-Seine",
      "zoneHref": "/zones/hauts-de-seine",
      "title": "Dératisation à Malakoff (92), rats et souris",
      "description": "Rats et souris à Malakoff : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Malakoff, collée au 14e arrondissement, est une petite ville dense, faite d'immeubles, d'anciens ateliers et de maisons avec jardin. Les caves, les cours et les jardins sont les lieux où l'on trouve des rongeurs.",
          "Nous traitons les parties communes avec le syndic, et les maisons en inspectant le jardin, le sous-sol et les accès."
      ],
      "lieux": [
          "Caves des immeubles",
          "Cours et anciens ateliers",
          "Jardins des maisons",
          "Réserves des commerces"
      ],
      "proches": [
          "Vanves",
          "Montrouge",
          "Châtillon",
          "Clamart"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "rat-dans-les-murs-cloisons",
          "rat-compost"
      ],
      "faq": [
        {"q": "Des rats dans la cour de mon immeuble à Malakoff : qui doit agir ?", "a": "La cour et les caves sont des parties communes : c'est au syndic d'organiser la dératisation. Nous intervenons à sa demande avec un rapport."},
        ...FAQ_COMMUNE("à Malakoff"),
      ]
    },
  {
      "slug": "vanves",
      "nom": "Vanves",
      "a": "à Vanves",
      "code": "92",
      "departement": "Hauts-de-Seine",
      "zoneHref": "/zones/hauts-de-seine",
      "title": "Dératisation à Vanves (92), rats et souris",
      "description": "Rats et souris à Vanves : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Vanves, entre Paris 15e, Issy-les-Moulineaux et Malakoff, est une petite ville dense, avec des immeubles, des résidences et des maisons sur les hauteurs. Les caves et les jardins sont les principaux points de passage des rongeurs.",
          "Nous commençons par repérer les accès, puis nous traitons et bouchons les passages trouvés."
      ],
      "lieux": [
          "Caves des immeubles",
          "Locaux poubelles",
          "Jardins des maisons",
          "Abords des parcs"
      ],
      "proches": [
          "Issy-les-Moulineaux",
          "Malakoff",
          "Clamart",
          "Paris 15e"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "rats-dans-les-combles",
          "rat-dans-les-toilettes"
      ],
      "faq": [
        {"q": "Des souris dans mon appartement à Vanves : faut-il traiter tout l'immeuble ?", "a": "Souvent oui : les souris circulent par les gaines et les caves. Nous traitons votre logement et conseillons au syndic de traiter les parties communes pour éviter le retour."},
        ...FAQ_COMMUNE("à Vanves"),
      ]
    },
  {
      "slug": "sceaux",
      "nom": "Sceaux",
      "a": "à Sceaux",
      "code": "92",
      "departement": "Hauts-de-Seine",
      "zoneHref": "/zones/hauts-de-seine",
      "title": "Dératisation à Sceaux (92), rats et souris",
      "description": "Rats et souris à Sceaux : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Sceaux est une ville résidentielle du sud des Hauts-de-Seine, connue pour son grand parc et son château. Les maisons avec jardin, les résidences et le centre commerçant sont les lieux où l'on rencontre des rongeurs.",
          "Les maisons proches du parc voient surtout des souris et des mulots à l'automne ; dans le centre, ce sont les commerces et les caves qui demandent un suivi."
      ],
      "lieux": [
          "Jardins des maisons",
          "Sous-sols et garages",
          "Commerces de la rue Houdan",
          "Abords du parc"
      ],
      "proches": [
          "Antony",
          "Bourg-la-Reine",
          "Fontenay-aux-Roses",
          "Châtenay-Malabry"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Le parc de Sceaux amène-t-il des rongeurs dans les maisons ?", "a": "Les maisons en bordure du parc voient plus souvent des souris, des mulots et parfois des lérots entrer à l'automne. Boucher les accès des sous-sols et des combles est la meilleure prévention."},
        ...FAQ_COMMUNE("à Sceaux"),
      ]
    },
  {
      "slug": "bourg-la-reine",
      "nom": "Bourg-la-Reine",
      "a": "à Bourg-la-Reine",
      "code": "92",
      "departement": "Hauts-de-Seine",
      "zoneHref": "/zones/hauts-de-seine",
      "title": "Dératisation à Bourg-la-Reine (92), rats et souris",
      "description": "Rats et souris à Bourg-la-Reine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Bourg-la-Reine, entre Sceaux, Antony et Cachan, est une ville résidentielle traversée par la RN 20, avec des immeubles le long des grands axes et de nombreuses maisons avec jardin. Les rongeurs fréquentent les jardins comme les caves.",
          "Nous inspectons les jardins, les sous-sols et les parties communes, puis nous posons un dispositif adapté et bouchons les accès."
      ],
      "lieux": [
          "Jardins et composts",
          "Sous-sols des maisons",
          "Caves des immeubles",
          "Commerces le long de la RN 20"
      ],
      "proches": [
          "Sceaux",
          "Antony",
          "Cachan",
          "L'Haÿ-les-Roses"
      ],
      "guides": [
          "rat-compost",
          "souris-par-ou-entrent-elles",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Un rat dans le jardin à Bourg-la-Reine : faut-il s'inquiéter ?", "a": "Un rat aperçu signale souvent un terrier à proximité. Retirez la nourriture accessible et faites poser des postes sécurisés avant qu'il n'entre dans la maison."},
        ...FAQ_COMMUNE("à Bourg-la-Reine"),
      ]
    },
  {
      "slug": "fontenay-aux-roses",
      "nom": "Fontenay-aux-Roses",
      "a": "à Fontenay-aux-Roses",
      "code": "92",
      "departement": "Hauts-de-Seine",
      "zoneHref": "/zones/hauts-de-seine",
      "title": "Dératisation à Fontenay-aux-Roses (92), rats et souris",
      "description": "Rats et souris à Fontenay-aux-Roses : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Fontenay-aux-Roses est une ville résidentielle des Hauts-de-Seine, sur un plateau, avec des résidences, des immeubles et de nombreuses maisons avec jardin. La Coulée verte et les parcs y offrent abri aux rongeurs.",
          "Nous traitons les maisons, les résidences et les commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des maisons",
          "Bords de la Coulée verte",
          "Caves des résidences",
          "Commerces du centre"
      ],
      "proches": [
          "Sceaux",
          "Châtillon",
          "Clamart",
          "Bagneux"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-compost",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "La Coulée verte attire-t-elle les rats à Fontenay-aux-Roses ?", "a": "Les espaces verts linéaires comme la Coulée verte servent de couloir aux rongeurs. Les maisons et résidences voisines doivent surveiller leurs jardins et leurs sous-sols."},
        ...FAQ_COMMUNE("à Fontenay-aux-Roses"),
      ]
    },
  {
      "slug": "la-garenne-colombes",
      "nom": "La Garenne-Colombes",
      "a": "à La Garenne-Colombes",
      "code": "92",
      "departement": "Hauts-de-Seine",
      "zoneHref": "/zones/hauts-de-seine",
      "title": "Dératisation à La Garenne-Colombes (92), rats et souris",
      "description": "Rats et souris à La Garenne-Colombes : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "La Garenne-Colombes, toute proche de La Défense, est une ville résidentielle avec beaucoup de pavillons, des immeubles et un centre commerçant. Les jardins, les caves et les commerces sont les lieux où l'on trouve des rongeurs.",
          "Nous inspectons jardins, sous-sols et parties communes, puis nous posons un dispositif adapté et bouchons les accès."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Sous-sols et garages",
          "Caves des immeubles",
          "Commerces du centre"
      ],
      "proches": [
          "Colombes",
          "Bois-Colombes",
          "Courbevoie",
          "Nanterre"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "rongeur-moteur-voiture-cables",
          "rat-compost"
      ],
      "faq": [
        {"q": "Des câbles de voiture rongés à La Garenne-Colombes : est-ce un rat ?", "a": "Souvent un rat ou une souris, parfois une fouine. Une photo des dégâts et des traces nous permet de vous répondre et de proposer le bon traitement."},
        ...FAQ_COMMUNE("à La Garenne-Colombes"),
      ]
    },
  {
      "slug": "ablon-sur-seine",
      "nom": "Ablon-sur-Seine",
      "a": "à Ablon-sur-Seine",
      "code": "94",
      "departement": "Val-de-Marne",
      "zoneHref": "/zones/val-de-marne",
      "title": "Dératisation à Ablon-sur-Seine (94), rats et souris",
      "description": "Rats et souris à Ablon-sur-Seine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Ablon-sur-Seine est une petite commune du Val-de-Marne au bord de la Seine, faite surtout de maisons avec jardin. Les berges du fleuve et les jardins sont les lieux où vivent les rats.",
          "Nous inspectons les jardins, les sous-sols et les garages, et posons un dispositif adapté à la présence d'enfants et d'animaux."
      ],
      "lieux": [
          "Berges de la Seine",
          "Jardins et composts",
          "Sous-sols et garages",
          "Abris de jardin"
      ],
      "proches": [
          "Villeneuve-le-Roi",
          "Athis-Mons",
          "Vigneux-sur-Seine",
          "Orly"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-compost",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Les crues de la Seine amènent-elles des rats à Ablon ?", "a": "Oui, quand le fleuve monte, les rats des berges cherchent refuge dans les jardins, les sous-sols et les garages proches. Nous intervenons rapidement après ces épisodes."},
        ...FAQ_COMMUNE("à Ablon-sur-Seine"),
      ]
    },
  {
      "slug": "rungis",
      "nom": "Rungis",
      "a": "à Rungis",
      "code": "94",
      "departement": "Val-de-Marne",
      "zoneHref": "/zones/val-de-marne",
      "title": "Dératisation à Rungis (94), rats et souris",
      "description": "Rats et souris à Rungis : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Rungis est connue pour son marché international, le plus grand marché de produits frais au monde, et pour ses zones d'activités. La commune elle-même compte aussi des quartiers résidentiels avec maisons et jardins.",
          "Pour les entreprises alimentaires et les entrepôts, nous mettons en place des plans de lutte avec postes numérotés et registre. Pour les particuliers, nous traitons maisons et jardins."
      ],
      "lieux": [
          "Entrepôts et quais de chargement",
          "Zones d’activités",
          "Jardins des maisons",
          "Locaux poubelles"
      ],
      "proches": [
          "Chevilly-Larue",
          "Thiais",
          "Wissous",
          "Fresnes"
      ],
      "guides": [
          "restaurant-plan-lutte-nuisibles",
          "rat-dans-les-murs-cloisons",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Faites-vous des contrats de dératisation pour les entreprises de Rungis ?", "a": "Oui. Nous posons des postes numérotés, assurons des passages programmés et remettons un rapport à chaque visite, utile pour les audits et contrôles sanitaires."},
        ...FAQ_COMMUNE("à Rungis"),
      ]
    },
  {
      "slug": "paray-vieille-poste",
      "nom": "Paray-Vieille-Poste",
      "a": "à Paray-Vieille-Poste",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Paray-Vieille-Poste (91), rats et souris",
      "description": "Rats et souris à Paray-Vieille-Poste : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Paray-Vieille-Poste, au nord de l'Essonne, touche l'aéroport d'Orly. La commune est surtout faite de pavillons avec jardin, à côté de grandes zones d'activités.",
          "Nous traitons les maisons, les jardins et les entreprises, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Sous-sols et garages",
          "Zones d’activités",
          "Abris de jardin"
      ],
      "proches": [
          "Athis-Mons",
          "Orly",
          "Wissous",
          "Morangis"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-compost",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Des souris dans le garage à Paray-Vieille-Poste : que faire ?", "a": "Rangez les aliments et graines dans des bacs fermés et faites traiter le garage. Nous posons des postes sécurisés et bouchons les accès depuis le jardin."},
        ...FAQ_COMMUNE("à Paray-Vieille-Poste"),
      ]
    },
  {
      "slug": "wissous",
      "nom": "Wissous",
      "a": "à Wissous",
      "code": "91",
      "departement": "Essonne",
      "zoneHref": "/zones/essonne",
      "title": "Dératisation à Wissous (91), rats et souris",
      "description": "Rats et souris à Wissous : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Wissous, au nord de l'Essonne, garde un centre de village avec des maisons anciennes, entouré de quartiers pavillonnaires, de champs et de zones d'activités. Les rongeurs viennent des champs et des jardins.",
          "Nous traitons maisons, jardins et entreprises, et bouchons les accès vers les habitations."
      ],
      "lieux": [
          "Maisons anciennes du centre",
          "Jardins et potagers",
          "Bordures des champs",
          "Zones d’activités"
      ],
      "proches": [
          "Antony",
          "Massy",
          "Chilly-Mazarin",
          "Paray-Vieille-Poste"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "Les champs autour de Wissous amènent-ils des souris ?", "a": "Oui, après les récoltes et à l'arrivée du froid, souris et mulots quittent les champs et s'approchent des maisons. Boucher les accès des sous-sols et des combles est la meilleure prévention."},
        ...FAQ_COMMUNE("à Wissous"),
      ]
    },
  {
      "slug": "bezons",
      "nom": "Bezons",
      "a": "à Bezons",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Bezons (95), rats et souris",
      "description": "Rats et souris à Bezons : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Bezons, dans le Val-d'Oise, est installée au bord de la Seine, face à Colombes et Nanterre. Résidences, immeubles et pavillons se partagent la ville, et les berges sont un lieu de vie pour les rats.",
          "Nous traitons les parties communes avec les bailleurs et syndics, et les maisons proches des berges."
      ],
      "lieux": [
          "Berges de la Seine",
          "Caves et locaux poubelles",
          "Jardins des pavillons",
          "Commerces du centre"
      ],
      "proches": [
          "Argenteuil",
          "Houilles",
          "Colombes",
          "Carrières-sur-Seine"
      ],
      "guides": [
          "rat-dans-les-toilettes",
          "rat-compost",
          "reproduction-des-rats"
      ],
      "faq": [
        {"q": "Les rats de la Seine entrent-ils dans les maisons à Bezons ?", "a": "Les maisons proches des berges sont plus exposées, surtout après les crues. Il faut surveiller les sous-sols et les jardins et boucher les accès."},
        ...FAQ_COMMUNE("à Bezons"),
      ]
    },
  {
      "slug": "goussainville",
      "nom": "Goussainville",
      "a": "à Goussainville",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Goussainville (95), rats et souris",
      "description": "Rats et souris à Goussainville : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Goussainville, dans l'est du Val-d'Oise, est proche de l'aéroport de Roissy-Charles-de-Gaulle. La ville compte de nombreux pavillons, des résidences et, au nord, le Vieux-Pays. Les champs voisins et les jardins abritent des rongeurs.",
          "Nous intervenons pour les particuliers, les bailleurs et les entreprises, avec des postes sécurisés et un colmatage des accès."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Maisons anciennes du Vieux-Pays",
          "Caves et locaux poubelles",
          "Bordures des champs"
      ],
      "proches": [
          "Louvres",
          "Roissy-en-France",
          "Gonesse",
          "Le Thillay"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rat-compost"
      ],
      "faq": [
        {"q": "Les champs autour de Goussainville amènent-ils des rongeurs ?", "a": "Oui, souris et mulots quittent les champs après les récoltes et à l'automne pour s'approcher des maisons. Il faut boucher les accès des sous-sols et des combles."},
        ...FAQ_COMMUNE("à Goussainville"),
      ]
    },
  {
      "slug": "pontoise",
      "nom": "Pontoise",
      "a": "à Pontoise",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Pontoise (95), rats et souris",
      "description": "Rats et souris à Pontoise : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Pontoise, ville historique au bord de l'Oise, a un centre ancien perché, avec des maisons et immeubles en pierre, des caves profondes et des ruelles. Les berges de l'Oise et les jardins abritent aussi des rats.",
          "Dans le centre ancien, le repérage des accès par les caves est l'étape essentielle. Dans les maisons, nous traitons jardins et sous-sols."
      ],
      "lieux": [
          "Caves du centre ancien",
          "Berges de l’Oise",
          "Jardins des maisons",
          "Commerces et restaurants"
      ],
      "proches": [
          "Cergy",
          "Saint-Ouen-l’Aumône",
          "Osny",
          "Éragny"
      ],
      "guides": [
          "rat-dans-les-murs-cloisons",
          "rat-vide-sanitaire",
          "restaurant-plan-lutte-nuisibles"
      ],
      "faq": [
        {"q": "Les caves anciennes de Pontoise attirent-elles les rats ?", "a": "Oui. Les caves en pierre ont souvent des fissures et des passages anciens par lesquels les rongeurs circulent d'un bâtiment à l'autre. Une dératisation avec colmatage est la plus efficace."},
        ...FAQ_COMMUNE("à Pontoise"),
      ]
    },
  {
      "slug": "elancourt",
      "nom": "Élancourt",
      "a": "à Élancourt",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Élancourt (78), rats et souris",
      "description": "Rats et souris à Élancourt : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Élancourt, dans l'agglomération de Saint-Quentin-en-Yvelines, réunit un vieux village, des quartiers pavillonnaires, des résidences et de grands espaces verts, dont la colline d'Élancourt. Les rongeurs y vivent dans les jardins et les espaces boisés.",
          "Nous traitons maisons, résidences et entreprises, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Abords des espaces verts et bois",
          "Caves et locaux poubelles des résidences",
          "Zones d’activités"
      ],
      "proches": [
          "Maurepas",
          "Trappes",
          "Plaisir",
          "La Verrière"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rat-compost"
      ],
      "faq": [
        {"q": "Les espaces verts d'Élancourt amènent-ils des souris dans les maisons ?", "a": "Les maisons proches des bois et de la colline voient arriver souris et mulots à l'automne. Boucher les accès des sous-sols et des combles est la meilleure prévention."},
        ...FAQ_COMMUNE("à Élancourt"),
      ]
    },
  {
      "slug": "plaisir",
      "nom": "Plaisir",
      "a": "à Plaisir",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Plaisir (78), rats et souris",
      "description": "Rats et souris à Plaisir : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Plaisir, entre Saint-Quentin-en-Yvelines et la plaine de Versailles, réunit un vieux village, de grands lotissements de pavillons, le quartier du Valibout et une moitié de territoire encore boisée ou agricole. Les rongeurs y vivent dans les jardins, les lisières et les locaux à poubelles.",
          "Nous traitons maisons, résidences, commerces et zones d’activités, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des lotissements",
          "Lisières des bois et champs",
          "Caves et locaux à poubelles du Valibout",
          "Zones commerciales"
      ],
      "proches": [
          "Les Clayes-sous-Bois",
          "Élancourt",
          "Trappes",
          "Bois-d’Arcy"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-compost",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Pourquoi des rongeurs dans les lotissements de Plaisir ?", "a": "Jardins, abris, composteurs et proximité des champs : rats et souris trouvent abri et nourriture. Ranger, fermer les bacs et boucher les aérations limite leur installation."},
        ...FAQ_COMMUNE("à Plaisir"),
      ]
    },
  {
      "slug": "le-chesnay-rocquencourt",
      "nom": "Le Chesnay-Rocquencourt",
      "a": "au Chesnay-Rocquencourt",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation au Chesnay-Rocquencourt (78), rats et souris",
      "description": "Rats et souris au Chesnay-Rocquencourt : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Le Chesnay-Rocquencourt, commune nouvelle née en 2019, réunit les 37 résidences de Parly 2, le vieux Chesnay et ses pavillons, Rocquencourt et le domaine de Chèvreloup en lisière de la forêt de Marly. Rats et souris y vivent dans les sous-sols des résidences comme dans les jardins.",
          "Nous traitons copropriétés, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Parkings et locaux à déchets de Parly 2",
          "Jardins du vieux Chesnay",
          "Lisière de la forêt de Marly",
          "Commerces du centre commercial"
      ],
      "proches": [
          "Versailles",
          "La Celle-Saint-Cloud",
          "Viroflay",
          "Marly-le-Roi"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "restaurant-plan-lutte-nuisibles",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "Qui paie la dératisation à Parly 2 ?", "a": "Les parkings, caves et locaux à déchets sont des parties communes : c’est au syndic de la résidence d’organiser le traitement."},
        ...FAQ_COMMUNE("au Chesnay-Rocquencourt"),
      ]
    },
  {
      "slug": "chatou",
      "nom": "Chatou",
      "a": "à Chatou",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Chatou (78), rats et souris",
      "description": "Rats et souris à Chatou : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Chatou, dans une boucle de la Seine face à Rueil-Malmaison, mêle villas Belle Époque, immeubles des années 1970 sur les hauteurs et berges de l’île des Impressionnistes. Le surmulot y suit le fleuve, la souris les immeubles.",
          "Nous traitons maisons, copropriétés et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges et île des Impressionnistes",
          "Jardins des villas",
          "Caves des immeubles des Hauts de Chatou",
          "Commerces du centre"
      ],
      "proches": [
          "Croissy-sur-Seine",
          "Le Vésinet",
          "Houilles",
          "Montesson"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La Seine amène-t-elle des rats à Chatou ?", "a": "Le surmulot vit près de l’eau et circule par les réseaux : les caves et jardins proches des berges sont les plus exposés après une crue."},
        ...FAQ_COMMUNE("à Chatou"),
      ]
    },
  {
      "slug": "guyancourt",
      "nom": "Guyancourt",
      "a": "à Guyancourt",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Guyancourt (78), rats et souris",
      "description": "Rats et souris à Guyancourt : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Guyancourt, ville nouvelle de Saint-Quentin-en-Yvelines, garde 43 % d’espace rural entre les bois de la Bièvre, les étangs de la Minière et les terres agricoles. Rongeurs des champs et rats des réseaux y côtoient résidences, pavillons et bureaux.",
          "Nous traitons logements, résidences et entreprises, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisières des bois et champs",
          "Caves et parkings des résidences",
          "Fermes et bâtiments anciens",
          "Bureaux et zones d’activités"
      ],
      "proches": [
          "Montigny-le-Bretonneux",
          "Versailles",
          "Voisins-le-Bretonneux",
          "Trappes"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Pourquoi des souris dans les maisons de Guyancourt à l’automne ?", "a": "Les champs et les bois voisins abritent mulots et souris qui cherchent un abri chaud quand il fait froid : boucher les bas de porte et les passages de câbles est la meilleure prévention."},
        ...FAQ_COMMUNE("à Guyancourt"),
      ]
    },
  {
      "slug": "rambouillet",
      "nom": "Rambouillet",
      "a": "à Rambouillet",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Rambouillet (78), rats et souris",
      "description": "Rats et souris à Rambouillet : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Rambouillet, sous-préfecture du sud des Yvelines, forme une clairière dans sa forêt : château et parc, Bergerie nationale, centre ancien, petits collectifs au nord et grandes zones pavillonnaires à l’est. Rats, souris, mulots et lérots y vivent entre forêt, jardins et bâtiments agricoles.",
          "Nous traitons maisons, résidences, commerces et bâtiments d’élevage, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Maisons en lisière de forêt",
          "Jardins des quartiers pavillonnaires",
          "Caves du centre ancien",
          "Bâtiments agricoles et d’élevage"
      ],
      "proches": [
          "Le Perray-en-Yvelines",
          "Gazeran",
          "Saint-Arnoult-en-Yvelines",
          "Maurepas"
      ],
      "guides": [
          "lerot-grenier-combles",
          "rat-compost",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La forêt de Rambouillet amène-t-elle des rongeurs ?", "a": "Mulots, souris et lérots vivent en lisière et cherchent un abri dans les combles et garages à l’automne : fermer les accès avant l’hiver évite leur installation."},
        ...FAQ_COMMUNE("à Rambouillet"),
      ]
    },
  {
      "slug": "velizy-villacoublay",
      "nom": "Vélizy-Villacoublay",
      "a": "à Vélizy-Villacoublay",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Vélizy-Villacoublay (78), rats et souris",
      "description": "Rats et souris à Vélizy-Villacoublay : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Vélizy-Villacoublay, sur le plateau au-dessus de Chaville et Meudon, réunit résidences collectives, un grand pôle de bureaux et de commerces, la base aérienne et la forêt domaniale de Meudon sur plus d’un tiers de la commune. Rats et souris y vivent dans les sous-sols comme en lisière.",
          "Nous traitons copropriétés, entreprises, commerces et maisons, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Parkings et caves des résidences",
          "Bureaux et centres commerciaux",
          "Lisière de la forêt de Meudon",
          "Pavillons de Vélizy-Bas"
      ],
      "proches": [
          "Viroflay",
          "Chaville",
          "Meudon",
          "Versailles"
      ],
      "guides": [
          "restaurant-plan-lutte-nuisibles",
          "lerot-grenier-combles",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "La forêt de Meudon amène-t-elle des rongeurs à Vélizy ?", "a": "Les maisons et résidences de lisière voient arriver souris et mulots à l’automne : boucher les accès des sous-sols et des combles avant l’hiver."},
        ...FAQ_COMMUNE("à Vélizy-Villacoublay"),
      ]
    },
  {
      "slug": "mantes-la-ville",
      "nom": "Mantes-la-Ville",
      "a": "à Mantes-la-Ville",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Mantes-la-Ville (78), rats et souris",
      "description": "Rats et souris à Mantes-la-Ville : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Mantes-la-Ville, au confluent de la Seine et de la Vaucouleurs, s’est construite en quelques décennies sur d’anciennes terres agricoles : cités des années 1950, quartiers des années 1960, Village et Domaine de la Vallée ensuite. Rats et souris y suivent la rivière, les réseaux et les sous-sols.",
          "Nous traitons immeubles, pavillons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Bords de la Vaucouleurs",
          "Caves des quartiers collectifs",
          "Jardins des lotissements",
          "Abords de la gare de Mantes-Station"
      ],
      "proches": [
          "Mantes-la-Jolie",
          "Limay",
          "Buchelay",
          "Magnanville"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La Vaucouleurs amène-t-elle des rats ?", "a": "Le surmulot vit près de l’eau et circule par les réseaux : les caves et jardins proches de la rivière sont plus exposés, surtout après de fortes pluies."},
        ...FAQ_COMMUNE("à Mantes-la-Ville"),
      ]
    },
  {
      "slug": "acheres",
      "nom": "Achères",
      "a": "à Achères",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Achères (78), rats et souris",
      "description": "Rats et souris à Achères : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Achères, entre la forêt de Saint-Germain et la confluence de la Seine et de l’Oise, reste rurale à 56 % : grandes cultures au nord, vieux village, grands ensembles, quartiers pavillonnaires et zone d’activités au sud. Rongeurs des champs et rats des réseaux s’y croisent.",
          "Nous traitons logements, résidences et entreprises, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisières des champs et de la forêt",
          "Caves des grands ensembles",
          "Jardins des pavillons",
          "Zone d’activités"
      ],
      "proches": [
          "Poissy",
          "Conflans-Sainte-Honorine",
          "Saint-Germain-en-Laye",
          "Maisons-Laffitte"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-compost",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Les champs d’Achères amènent-ils des souris dans les maisons ?", "a": "À l’automne, mulots et souris des champs cherchent un abri : garages, sous-sols et combles sont les premiers visités. Boucher les accès est la meilleure prévention."},
        ...FAQ_COMMUNE("à Achères"),
      ]
    },
  {
      "slug": "saint-cyr-l-ecole",
      "nom": "Saint-Cyr-l’École",
      "a": "à Saint-Cyr-l’École",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Saint-Cyr-l’École (78), rats et souris",
      "description": "Rats et souris à Saint-Cyr-l’École : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Cyr-l’École, entre la plaine de Versailles et le plateau, s’organise autour de sa gare, de son lycée militaire et de quartiers résidentiels où les locataires sont majoritaires. Rats et souris y passent des champs et du ru de Gally aux sous-sols des immeubles.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et parkings des résidences",
          "Jardins des maisons",
          "Bordure de la plaine de Versailles",
          "Abords de la gare"
      ],
      "proches": [
          "Versailles",
          "Bois-d’Arcy",
          "Fontenay-le-Fleury",
          "Guyancourt"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "trou-dans-le-jardin",
          "rat-ou-souris-comment-reconnaitre"
      ],
      "faq": [
        {"q": "La plaine de Versailles amène-t-elle des rongeurs à Saint-Cyr ?", "a": "Les champs abritent mulots et souris qui cherchent un abri à l’automne : les maisons et immeubles du nord de la ville sont à fermer avant l’hiver."},
        ...FAQ_COMMUNE("à Saint-Cyr-l’École"),
      ]
    },
  {
      "slug": "carrieres-sous-poissy",
      "nom": "Carrières-sous-Poissy",
      "a": "à Carrières-sous-Poissy",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Carrières-sous-Poissy (78), rats et souris",
      "description": "Rats et souris à Carrières-sous-Poissy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Carrières-sous-Poissy s’étire sur trois kilomètres dans une boucle de la Seine, face à Poissy : quartiers d’habitat au nord et au centre, étangs, berges et parc du Peuple de l’herbe au sud, île de la Dérivation habitée. Le surmulot y est chez lui.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de Seine et étangs",
          "Maisons de l’île de la Dérivation",
          "Caves des résidences",
          "Jardins des pavillons"
      ],
      "proches": [
          "Poissy",
          "Triel-sur-Seine",
          "Chanteloup-les-Vignes",
          "Andrésy"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "rat-compost"
      ],
      "faq": [
        {"q": "Les étangs et la Seine amènent-ils des rats ?", "a": "Le surmulot vit près de l’eau : les maisons des bords de Seine et de l’île de la Dérivation sont les plus exposées, surtout après une crue."},
        ...FAQ_COMMUNE("à Carrières-sous-Poissy"),
      ]
    },
  {
      "slug": "maurepas",
      "nom": "Maurepas",
      "a": "à Maurepas",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Maurepas (78), rats et souris",
      "description": "Rats et souris à Maurepas : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Maurepas, petit village agricole devenu ville à partir de la fin des années 1960, aligne pavillons mitoyens reliés par des sentes, petits immeubles, le quartier des Friches et des lotissements jusqu’au hameau de la Villeneuve, entre bois et champs. Rats et souris y vivent dans les jardins et les sous-sols.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons mitoyens",
          "Caves et locaux à poubelles des Friches",
          "Lisières des bois et champs",
          "Centre commercial et piétonnier"
      ],
      "proches": [
          "Élancourt",
          "Coignières",
          "Le Mesnil-Saint-Denis",
          "Plaisir"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rat-compost"
      ],
      "faq": [
        {"q": "Dans des maisons mitoyennes, faut-il traiter le voisin ?", "a": "Les rongeurs passent d’un vide sanitaire ou d’un jardin à l’autre : prévenir le voisin et traiter en même temps évite les retours."},
        ...FAQ_COMMUNE("à Maurepas"),
      ]
    },
  {
      "slug": "la-celle-saint-cloud",
      "nom": "La Celle-Saint-Cloud",
      "a": "à La Celle-Saint-Cloud",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à La Celle-Saint-Cloud (78), rats et souris",
      "description": "Rats et souris à La Celle-Saint-Cloud : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "La Celle-Saint-Cloud, sur les versants du vallon de la Drionne, réunit grands ensembles comme Élysée 2, le domaine Saint-François-d’Assise, le vieux bourg et, tout autour, les forêts de Fausses-Reposes et de Marly. Rats et souris y vivent dans les sous-sols des résidences et en lisière.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Parkings et caves des grandes résidences",
          "Lisières des forêts",
          "Jardins du vieux bourg",
          "Commerces de quartier"
      ],
      "proches": [
          "Bougival",
          "Le Chesnay-Rocquencourt",
          "Vaucresson",
          "Louveciennes"
      ],
      "guides": [
          "lerot-grenier-combles",
          "rat-vide-sanitaire",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Qui paie la dératisation à Élysée 2 ?", "a": "Les parkings, caves et locaux à déchets sont des parties communes : c’est au syndic de la résidence d’organiser le traitement."},
        ...FAQ_COMMUNE("à La Celle-Saint-Cloud"),
      ]
    },
  {
      "slug": "limay",
      "nom": "Limay",
      "a": "à Limay",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Limay (78), rats et souris",
      "description": "Rats et souris à Limay : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Limay, sur la rive droite de la Seine face à Mantes-la-Jolie, forme un amphithéâtre adossé au plateau du Vexin : maisons et appartements presque à égalité, vieux pont, île au milieu du fleuve. Le surmulot y suit les berges, la souris les maisons.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de Seine et île de Limay",
          "Jardins des maisons du coteau",
          "Caves des résidences",
          "Abords de la gare"
      ],
      "proches": [
          "Mantes-la-Jolie",
          "Mantes-la-Ville",
          "Guitrancourt",
          "Porcheville"
      ],
      "guides": [
          "rat-mode-de-vie",
          "trou-dans-le-jardin",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "La Seine amène-t-elle des rats à Limay ?", "a": "Le surmulot vit près de l’eau et circule par les réseaux : les maisons et caves proches des berges sont plus exposées après une crue."},
        ...FAQ_COMMUNE("à Limay"),
      ]
    },
  {
      "slug": "viroflay",
      "nom": "Viroflay",
      "a": "à Viroflay",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Viroflay (78), rats et souris",
      "description": "Rats et souris à Viroflay : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Viroflay, le long de l’ancienne route de Paris à Versailles, est une commune dense bordée par les forêts de Meudon, de Fausses-Reposes et de Versailles, avec trois gares et un grand viaduc ferroviaire. Rats et souris y vivent dans les caves des immeubles, les jardins et les lisières.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves des immeubles du centre",
          "Talus et voies ferrées",
          "Lisières des forêts",
          "Jardins des pavillons"
      ],
      "proches": [
          "Versailles",
          "Vélizy-Villacoublay",
          "Chaville",
          "Le Chesnay-Rocquencourt"
      ],
      "guides": [
          "lerot-grenier-combles",
          "rat-dans-les-murs-cloisons",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Les forêts autour de Viroflay amènent-elles des rongeurs ?", "a": "Les maisons de lisière voient arriver souris, mulots et lérots à l’automne : boucher combles, garages et sous-sols avant l’hiver."},
        ...FAQ_COMMUNE("à Viroflay"),
      ]
    },
  {
      "slug": "les-clayes-sous-bois",
      "nom": "Les Clayes-sous-Bois",
      "a": "aux Clayes-sous-Bois",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation aux Clayes-sous-Bois (78), rats et souris",
      "description": "Rats et souris aux Clayes-sous-Bois : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Les Clayes-sous-Bois, petit village rural devenu ville pavillonnaire après l’arrivée du train, gardent un vieux village rue Henri-Prou, les communs de l’ancien château, le parc de Diane et, au sud, une partie de la forêt de Bois-d’Arcy. Rats et souris y vivent dans les jardins et sous les maisons.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Vieux village et caves",
          "Lisière de la forêt de Bois-d’Arcy",
          "Abords de la gare"
      ],
      "proches": [
          "Plaisir",
          "Bois-d’Arcy",
          "Villepreux",
          "Fontenay-le-Fleury"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "rat-compost"
      ],
      "faq": [
        {"q": "Pourquoi des rongeurs dans les pavillons des Clayes ?", "a": "Jardins, abris, composteurs, vides sanitaires et forêt voisine : abri et nourriture réunis. Ranger, fermer et boucher les aérations limite leur installation."},
        ...FAQ_COMMUNE("aux Clayes-sous-Bois"),
      ]
    },
  {
      "slug": "marly-le-roi",
      "nom": "Marly-le-Roi",
      "a": "à Marly-le-Roi",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Marly-le-Roi (78), rats et souris",
      "description": "Rats et souris à Marly-le-Roi : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Marly-le-Roi réunit le Vieux Marly et ses hôtels particuliers, les quartiers de maisons du Plateau et des Vergers, le domaine piétonnier des Grandes Terres, Montval et les Coteaux, au bord du parc royal et de la forêt de Marly. Rats, souris et lérots y vivent entre jardins et lisières.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des maisons individuelles",
          "Lisières de la forêt et du parc royal",
          "Caves du Vieux Marly",
          "Résidences des Grandes Terres"
      ],
      "proches": [
          "Le Pecq",
          "Louveciennes",
          "Saint-Germain-en-Laye",
          "La Celle-Saint-Cloud"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "La forêt de Marly amène-t-elle des rongeurs ?", "a": "Les maisons de lisière voient arriver souris, mulots et lérots à l’automne : fermer combles et garages avant l’hiver."},
        ...FAQ_COMMUNE("à Marly-le-Roi"),
      ]
    },
  {
      "slug": "bois-d-arcy",
      "nom": "Bois-d’Arcy",
      "a": "à Bois-d’Arcy",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Bois-d’Arcy (78), rats et souris",
      "description": "Rats et souris à Bois-d’Arcy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Bois-d’Arcy, sur un plateau qui domine la plaine de Versailles, entre la forêt domaniale au sud et les champs au nord, compte deux logements sur trois en appartement. Rats et souris y passent des lisières et des champs aux caves et aux jardins.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et parkings des résidences",
          "Lisière de la forêt domaniale",
          "Jardins des maisons",
          "Bordure des champs"
      ],
      "proches": [
          "Saint-Cyr-l’École",
          "Les Clayes-sous-Bois",
          "Fontenay-le-Fleury",
          "Montigny-le-Bretonneux"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Pourquoi des souris dans les maisons à l’automne ?", "a": "La forêt et les champs voisins abritent mulots et souris qui cherchent un abri chaud : boucher les accès avant l’hiver est la meilleure prévention."},
        ...FAQ_COMMUNE("à Bois-d’Arcy"),
      ]
    },
  {
      "slug": "verneuil-sur-seine",
      "nom": "Verneuil-sur-Seine",
      "a": "à Verneuil-sur-Seine",
      "code": "78",
      "departement": "Yvelines",
      "zoneHref": "/zones/yvelines",
      "title": "Dératisation à Verneuil-sur-Seine (78), rats et souris",
      "description": "Rats et souris à Verneuil-sur-Seine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Verneuil-sur-Seine, sur la rive gauche de la Seine, se compose surtout de maisons individuelles récentes et de quelques collectifs ; le reste du territoire se partage entre cultures, forêt régionale et plans d’eau issus d’anciennes sablières. Le surmulot y suit l’eau, la souris les maisons.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Bords des étangs et de la Seine",
          "Lisière de la forêt régionale",
          "Caves des résidences"
      ],
      "proches": [
          "Vernouillet",
          "Les Mureaux",
          "Triel-sur-Seine",
          "Carrières-sous-Poissy"
      ],
      "guides": [
          "rat-mode-de-vie",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "Les étangs de Verneuil amènent-ils des rats ?", "a": "Le surmulot vit près de l’eau et circule par les réseaux : les maisons proches des étangs et du fleuve sont à surveiller."},
        ...FAQ_COMMUNE("à Verneuil-sur-Seine"),
      ]
    },
  {
      "slug": "roissy-en-brie",
      "nom": "Roissy-en-Brie",
      "a": "à Roissy-en-Brie",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Roissy-en-Brie (77), rats et souris",
      "description": "Rats et souris à Roissy-en-Brie : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Roissy-en-Brie, clairière bâtie entre les forêts domaniales de Notre-Dame et d’Armainvilliers, compte un peu plus de maisons que d’appartements, autour du bourg ancien et de la gare du RER E. Rats, souris et mulots y passent des lisières aux jardins et aux sous-sols.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Lisières des forêts de Notre-Dame et d’Armainvilliers",
          "Parkings et caves des résidences",
          "Abords de la gare"
      ],
      "proches": [
          "Pontault-Combault",
          "Ozoir-la-Ferrière",
          "Émerainville",
          "Pontcarré"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Les forêts autour de Roissy amènent-elles des rongeurs ?", "a": "Les maisons de lisière voient arriver souris, mulots et lérots à l’automne : boucher combles, garages et sous-sols avant l’hiver."},
        ...FAQ_COMMUNE("à Roissy-en-Brie"),
      ]
    },
  {
      "slug": "torcy",
      "nom": "Torcy",
      "a": "à Torcy",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Torcy (77), rats et souris",
      "description": "Rats et souris à Torcy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Torcy, chef-lieu d’arrondissement de Marne-la-Vallée, réunit le Vieux Torcy, les immeubles de l’Arche-Guédon et la ville nouvelle autour de la gare du RER A, au bord des étangs et de la Marne. Le surmulot y suit l’eau et les réseaux, la souris les immeubles.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et parkings des résidences",
          "Bords des étangs et de la Marne",
          "Commerces de la ville nouvelle",
          "Jardins du Vieux Torcy"
      ],
      "proches": [
          "Lognes",
          "Noisiel",
          "Vaires-sur-Marne",
          "Champs-sur-Marne"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Les étangs de Torcy attirent-ils les rats ?", "a": "Le surmulot vit près de l’eau ; le pain jeté aux oiseaux le nourrit. Les résidences proches des étangs ferment leurs locaux à déchets."},
        ...FAQ_COMMUNE("à Torcy"),
      ]
    },
  {
      "slug": "montereau-fault-yonne",
      "nom": "Montereau-Fault-Yonne",
      "a": "à Montereau-Fault-Yonne",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Montereau-Fault-Yonne (77), rats et souris",
      "description": "Rats et souris à Montereau-Fault-Yonne : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Montereau-Fault-Yonne, au confluent de la Seine et de l’Yonne, se partage entre la ville basse, autour de la gare et du centre, et la ville haute, avec la cité de Surville. Trois logements sur quatre sont des appartements ; le surmulot suit les deux rivières.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Seine et de l’Yonne",
          "Caves et sous-sols des immeubles de Surville",
          "Commerces du centre",
          "Jardins de la ville haute"
      ],
      "proches": [
          "Varennes-sur-Seine",
          "Marolles-sur-Seine",
          "Saint-Germain-Laval",
          "Cannes-Écluse"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Le confluent amène-t-il des rats à Montereau ?", "a": "Le surmulot vit près de l’eau et circule par les égouts : les caves de la ville basse sont les premières exposées, surtout après une crue."},
        ...FAQ_COMMUNE("à Montereau-Fault-Yonne"),
      ]
    },
  {
      "slug": "lagny-sur-marne",
      "nom": "Lagny-sur-Marne",
      "a": "à Lagny-sur-Marne",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Lagny-sur-Marne (77), rats et souris",
      "description": "Rats et souris à Lagny-sur-Marne : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Lagny-sur-Marne, sur la rive gauche de la Marne face à Thorigny, garde un centre médiéval de rues étroites et de maisons hautes autour de l’abbatiale, avec des quartiers résidentiels sur les coteaux. Le surmulot vit sur les quais, la souris dans les immeubles anciens.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves du centre médiéval",
          "Quais de la Marne",
          "Commerces et marché",
          "Jardins des coteaux"
      ],
      "proches": [
          "Thorigny-sur-Marne",
          "Pomponne",
          "Saint-Thibault-des-Vignes",
          "Montévrain"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "rat-compost"
      ],
      "faq": [
        {"q": "La Marne amène-t-elle des rats à Lagny ?", "a": "Le surmulot vit sur les berges et circule par les égouts : les caves des quais et du centre sont à surveiller après une crue."},
        ...FAQ_COMMUNE("à Lagny-sur-Marne"),
      ]
    },
  {
      "slug": "ozoir-la-ferriere",
      "nom": "Ozoir-la-Ferrière",
      "a": "à Ozoir-la-Ferrière",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Ozoir-la-Ferrière (77), rats et souris",
      "description": "Rats et souris à Ozoir-la-Ferrière : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Ozoir-la-Ferrière, entre la RN 4 et la forêt d’Armainvilliers, est une ville de maisons : deux logements sur trois, autour du Vieux Village, de la gare, de Belle-Croix ou de la Brèche-aux-Loups. Rats, souris et lérots y passent de la forêt aux jardins.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Lisière de la forêt d’Armainvilliers",
          "Vieux Village et caves",
          "Abords de la gare"
      ],
      "proches": [
          "Roissy-en-Brie",
          "Pontault-Combault",
          "Lésigny",
          "Gretz-Armainvilliers"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "La forêt d’Armainvilliers amène-t-elle des lérots ?", "a": "Les maisons de lisière peuvent en accueillir dans les combles à l’automne : identification, puis fermeture des accès sous toiture."},
        ...FAQ_COMMUNE("à Ozoir-la-Ferrière"),
      ]
    },
  {
      "slug": "mitry-mory",
      "nom": "Mitry-Mory",
      "a": "à Mitry-Mory",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Mitry-Mory (77), rats et souris",
      "description": "Rats et souris à Mitry-Mory : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Mitry-Mory, près de 30 km² au nord-ouest du département, se partage entre le Bourg, Mory et les Acacias autour de la gare du RER B, et Mitry-le-Neuf, séparé par la plaine agricole. Souris et mulots y passent des champs aux maisons, le rat des réseaux aux jardins.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Bordure de la plaine agricole",
          "Abords de la gare de Mitry-Claye",
          "Caves des résidences"
      ],
      "proches": [
          "Villeparisis",
          "Claye-Souilly",
          "Tremblay-en-France",
          "Compans"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Pourquoi des souris à Mitry-Mory après les moissons ?", "a": "La plaine agricole se vide après les récoltes : souris et mulots cherchent un abri chaud dans les maisons voisines."},
        ...FAQ_COMMUNE("à Mitry-Mory"),
      ]
    },
  {
      "slug": "le-mee-sur-seine",
      "nom": "Le Mée-sur-Seine",
      "a": "au Mée-sur-Seine",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation au Mée-sur-Seine (77), rats et souris",
      "description": "Rats et souris au Mée-sur-Seine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Le Mée-sur-Seine, accolé à Melun, s’étend des coteaux de la Seine au plateau de Brie : Vieux Mée, Croix-Blanche, Courtilleraies, Plein-Ciel. Près d’une résidence principale sur deux est un logement social ; rats et souris y vivent dans les sous-sols et le long du fleuve.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et parkings des grands ensembles",
          "Coteaux et bords de Seine",
          "Jardins du Vieux Mée",
          "Abords de la gare"
      ],
      "proches": [
          "Melun",
          "Dammarie-les-Lys",
          "Boissise-la-Bertrand",
          "Vert-Saint-Denis"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Locataire au Mée, qui doit traiter les rats ?", "a": "Le bailleur : il doit louer un logement exempt de nuisibles et traiter caves, parkings et locaux à déchets."},
        ...FAQ_COMMUNE("au Mée-sur-Seine"),
      ]
    },
  {
      "slug": "brie-comte-robert",
      "nom": "Brie-Comte-Robert",
      "a": "à Brie-Comte-Robert",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Brie-Comte-Robert (77), rats et souris",
      "description": "Rats et souris à Brie-Comte-Robert : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Brie-Comte-Robert garde un centre médiéval autour du château, de l’Hôtel-Dieu et de l’église Saint-Étienne, entouré de quartiers récents : le parc de logements y a fortement augmenté depuis 2011. Rats et souris y trouvent caves anciennes, jardins et chantiers.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves du centre historique",
          "Commerces de la place du Marché",
          "Jardins des quartiers résidentiels",
          "Chantiers et lotissements récents"
      ],
      "proches": [
          "Combs-la-Ville",
          "Chevry-Cossigny",
          "Grisy-Suisnes",
          "Servon"
      ],
      "guides": [
          "rat-dans-les-murs-cloisons",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "Les chantiers de Brie font-ils sortir les rats ?", "a": "Les terrassements et travaux sur les réseaux délogent les rongeurs : les maisons voisines bouchent leurs accès et signalent toute présence."},
        ...FAQ_COMMUNE("à Brie-Comte-Robert"),
      ]
    },
  {
      "slug": "moissy-cramayel",
      "nom": "Moissy-Cramayel",
      "a": "à Moissy-Cramayel",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Moissy-Cramayel (77), rats et souris",
      "description": "Rats et souris à Moissy-Cramayel : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Moissy-Cramayel, intégrée à la ville nouvelle de Sénart, a gardé son bourg ancien et compte autant de maisons que d’appartements, entre plaine agricole, quartiers récents et zones d’activités. Rats et souris y passent des champs et des réseaux aux jardins et aux sous-sols.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Caves et parkings des résidences",
          "Bordure de la plaine",
          "Abords de la gare de Lieusaint-Moissy"
      ],
      "proches": [
          "Lieusaint",
          "Savigny-le-Temple",
          "Combs-la-Ville",
          "Réau"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Pourquoi des souris dans les maisons de Moissy à l’automne ?", "a": "La plaine agricole voisine abrite souris et mulots qui cherchent un abri chaud : boucher seuils, aérations et passages de câbles."},
        ...FAQ_COMMUNE("à Moissy-Cramayel"),
      ]
    },
  {
      "slug": "coulommiers",
      "nom": "Coulommiers",
      "a": "à Coulommiers",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Coulommiers (77), rats et souris",
      "description": "Rats et souris à Coulommiers : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Coulommiers, au cœur de la Brie laitière, est traversée par le Grand Morin et ses bras ; anciens hameaux comme Pontmoulin, le Theil ou Vaux font aujourd’hui partie de la ville. Le surmulot suit la rivière, la souris les maisons anciennes.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges du Grand Morin",
          "Caves du centre ancien",
          "Jardins des quartiers de maisons",
          "Commerces et marché"
      ],
      "proches": [
          "Mouroux",
          "Boissy-le-Châtel",
          "Aulnoy",
          "Chailly-en-Brie"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Le Grand Morin amène-t-il des rats à Coulommiers ?", "a": "Le surmulot vit près de l’eau et circule par les égouts : les caves proches de la rivière sont les plus exposées, surtout après une crue."},
        ...FAQ_COMMUNE("à Coulommiers"),
      ]
    },
  {
      "slug": "noisiel",
      "nom": "Noisiel",
      "a": "à Noisiel",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Noisiel (77), rats et souris",
      "description": "Rats et souris à Noisiel : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Noisiel, sur la rive gauche de la Marne, réunit l’ancien village et la cité ouvrière de brique au bord de la rivière, et la ville nouvelle sur le plateau : Luzard, Ferme-du-Buisson, Bois-de-la-Grange, Deux-Parcs. Le surmulot suit la Marne, la souris les immeubles.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Marne",
          "Caves et parkings des résidences du plateau",
          "Jardins de la cité ouvrière",
          "Lisière du parc et des bois"
      ],
      "proches": [
          "Torcy",
          "Champs-sur-Marne",
          "Lognes",
          "Émerainville"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "La Marne amène-t-elle des rats à Noisiel ?", "a": "Le surmulot vit sur les berges et circule par les égouts : les maisons du bord de rivière surveillent caves et regards, surtout après une crue."},
        ...FAQ_COMMUNE("à Noisiel"),
      ]
    },
  {
      "slug": "saint-fargeau-ponthierry",
      "nom": "Saint-Fargeau-Ponthierry",
      "a": "à Saint-Fargeau-Ponthierry",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Saint-Fargeau-Ponthierry (77), rats et souris",
      "description": "Rats et souris à Saint-Fargeau-Ponthierry : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Fargeau-Ponthierry, commune double au bord de la Seine, réunit le village de Saint-Fargeau, le bourg industriel de Ponthierry et les hameaux d’Auxonnettes, de Moulignon, de Tilly et de Jonville. Plus d’un logement sur deux est une maison : jardins, berges et champs.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des maisons de ville",
          "Berges de la Seine",
          "Hameaux et bordure des champs",
          "Abords de la gare de Ponthierry-Pringy"
      ],
      "proches": [
          "Pringy",
          "Boissise-le-Roi",
          "Nandy",
          "Seine-Port"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-mode-de-vie",
          "rat-compost"
      ],
      "faq": [
        {"q": "La Seine amène-t-elle des rats à Ponthierry ?", "a": "Le surmulot vit sur les berges et remonte par les réseaux : les maisons proches du fleuve surveillent caves et regards."},
        ...FAQ_COMMUNE("à Saint-Fargeau-Ponthierry"),
      ]
    },
  {
      "slug": "montevrain",
      "nom": "Montévrain",
      "a": "à Montévrain",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Montévrain (77), rats et souris",
      "description": "Rats et souris à Montévrain : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Montévrain, aux portes du Val d’Europe, a gagné près de 2 500 logements avec l’écoquartier des Roseaux, autour du vieux village et de son étang. Deux logements sur trois sont des appartements : parkings neufs, jardins partagés et berges.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Parkings et locaux à déchets des résidences neuves",
          "Bords de l’étang",
          "Jardins du vieux village",
          "Chantiers de l’écoquartier"
      ],
      "proches": [
          "Lagny-sur-Marne",
          "Chessy",
          "Serris",
          "Chanteloup-en-Brie"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-compost",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Les chantiers de l’écoquartier font-ils sortir les rats ?", "a": "Les terrassements délogent les rongeurs des champs et des réseaux : les résidences voisines ferment leurs locaux à déchets et leurs accès."},
        ...FAQ_COMMUNE("à Montévrain"),
      ]
    },
  {
      "slug": "lognes",
      "nom": "Lognes",
      "a": "à Lognes",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Lognes (77), rats et souris",
      "description": "Rats et souris à Lognes : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Lognes, ville nouvelle du Val Maubuée, compte plus de trois logements sur quatre en appartement, autour de cinq étangs artificiels et de la forêt qui entre en ville. Le surmulot vit au bord de l’eau, la souris dans les immeubles.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et parkings des résidences",
          "Bords des étangs",
          "Lisière de la forêt du Val Maubuée",
          "Jardins du village"
      ],
      "proches": [
          "Torcy",
          "Noisiel",
          "Émerainville",
          "Croissy-Beaubourg"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Les étangs de Lognes attirent-ils les rats ?", "a": "Le surmulot vit près de l’eau ; le pain jeté aux canards le nourrit. Les résidences proches ferment leurs locaux à déchets."},
        ...FAQ_COMMUNE("à Lognes"),
      ]
    },
  {
      "slug": "lieusaint",
      "nom": "Lieusaint",
      "a": "à Lieusaint",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Lieusaint (77), rats et souris",
      "description": "Rats et souris à Lieusaint : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Lieusaint, commune de la ville nouvelle de Sénart, mêle le vieux bourg autour de l’église Saint-Quintien, des quartiers récents et le pôle de Carré Sénart avec ses canaux, entre plaine agricole et autoroute. Rats et souris y passent des champs et de l’eau aux sous-sols.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Bords des canaux de Carré Sénart",
          "Parkings des résidences et commerces",
          "Bordure de la plaine"
      ],
      "proches": [
          "Moissy-Cramayel",
          "Savigny-le-Temple",
          "Combs-la-Ville",
          "Tigery"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "rongeur-moteur-voiture-cables"
      ],
      "faq": [
        {"q": "Les canaux de Carré Sénart attirent-ils les rats ?", "a": "Le surmulot vit près de l’eau : les immeubles et commerces voisins ferment leurs locaux à déchets et ne laissent rien au sol."},
        ...FAQ_COMMUNE("à Lieusaint"),
      ]
    },
  {
      "slug": "vaires-sur-marne",
      "nom": "Vaires-sur-Marne",
      "a": "à Vaires-sur-Marne",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Vaires-sur-Marne (77), rats et souris",
      "description": "Rats et souris à Vaires-sur-Marne : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Vaires-sur-Marne, entre la Marne et la départementale 934, partage ses logements entre pavillons et immeubles, du centre-ville au parc de l’Aulnay, avec le canal de Chelles, l’île de loisirs et le site ferroviaire. Le surmulot suit l’eau et les voies, la souris les maisons.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Marne et du canal de Chelles",
          "Caves et parkings des immeubles",
          "Jardins des pavillons",
          "Talus ferroviaires"
      ],
      "proches": [
          "Chelles",
          "Torcy",
          "Noisiel",
          "Brou-sur-Chantereine"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La Marne amène-t-elle des rats à Vaires ?", "a": "Le surmulot vit sur les berges et circule par les égouts : caves et regards des maisons proches de l’eau sont à surveiller après une crue."},
        ...FAQ_COMMUNE("à Vaires-sur-Marne"),
      ]
    },
  {
      "slug": "avon",
      "nom": "Avon",
      "a": "à Avon",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Avon (77), rats et souris",
      "description": "Rats et souris à Avon : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Avon, qui forme une seule agglomération avec Fontainebleau, loge trois habitants sur quatre en appartement, entre la forêt et la Seine : vieux centre autour de l’église Saint-Pierre, quartiers d’immeubles, Valvins au bord du fleuve. Rats et souris y passent des bois et des berges aux sous-sols.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et parkings des immeubles",
          "Lisière de la forêt de Fontainebleau",
          "Berges de la Seine à Valvins",
          "Jardins du vieux centre"
      ],
      "proches": [
          "Fontainebleau",
          "Samoreau",
          "Thomery",
          "Samois-sur-Seine"
      ],
      "guides": [
          "lerot-grenier-combles",
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons"
      ],
      "faq": [
        {"q": "La forêt amène-t-elle des rongeurs à Avon ?", "a": "Les maisons et résidences de lisière accueillent souris, mulots et lérots à l’automne : boucher combles et garages avant l’hiver."},
        ...FAQ_COMMUNE("à Avon"),
      ]
    },
  {
      "slug": "claye-souilly",
      "nom": "Claye-Souilly",
      "a": "à Claye-Souilly",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Claye-Souilly (77), rats et souris",
      "description": "Rats et souris à Claye-Souilly : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Claye-Souilly, traversée par la RN 3, le canal de l’Ourcq et la Beuvronne, est une ville de maisons : Claye, Souilly, Mauperthuis, Voisins, Bois-Fleuri. Bois et champs occupent les deux tiers du territoire ; rats et souris y passent des berges et des champs aux jardins.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons",
          "Berges du canal de l’Ourcq et de la Beuvronne",
          "Bordure des bois et des champs",
          "Commerces de la zone commerciale"
      ],
      "proches": [
          "Mitry-Mory",
          "Villeparisis",
          "Annet-sur-Marne",
          "Villevaudé"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "rat-compost"
      ],
      "faq": [
        {"q": "Le canal de l’Ourcq amène-t-il des rats ?", "a": "Le surmulot vit sur les berges : les maisons proches du canal et de la Beuvronne surveillent caves, regards et composts."},
        ...FAQ_COMMUNE("à Claye-Souilly"),
      ]
    },
  {
      "slug": "nemours",
      "nom": "Nemours",
      "a": "à Nemours",
      "code": "77",
      "departement": "Seine-et-Marne",
      "zoneHref": "/zones/seine-et-marne",
      "title": "Dératisation à Nemours (77), rats et souris",
      "description": "Rats et souris à Nemours : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Nemours, ville-centre de la vallée du Loing, mêle le centre historique autour du château et de l’église, les quais du Loing et du canal, et le grand ensemble du Mont Saint-Martin. Le surmulot suit la rivière, la souris les immeubles et les maisons anciennes.",
          "Nous traitons maisons, résidences et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges du Loing et du canal",
          "Caves du centre historique",
          "Sous-sols du Mont Saint-Martin",
          "Lisière des bois et des platières"
      ],
      "proches": [
          "Saint-Pierre-lès-Nemours",
          "Bagneaux-sur-Loing",
          "Darvault",
          "Poligny"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "Le Loing amène-t-il des rats à Nemours ?", "a": "Le surmulot vit sur les berges et circule par les égouts : les caves du centre, proches de la rivière, sont les plus exposées après une crue."},
        ...FAQ_COMMUNE("à Nemours"),
      ]
    },
  {
      "slug": "saint-denis",
      "nom": "Saint-Denis",
      "a": "à Saint-Denis",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Saint-Denis (93), rats et souris",
      "description": "Rats et souris à Saint-Denis : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Denis, réunie avec Pierrefitte-sur-Seine depuis 2025, est la commune la plus peuplée du département : centre historique autour de la basilique, grand marché, canal Saint-Denis et Plaine rebâtie autour du Stade de France. Le surmulot suit le canal et les réseaux, la souris les immeubles anciens.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Halle du marché et commerces de bouche",
          "Berges du canal Saint-Denis",
          "Caves des immeubles anciens du centre",
          "Sous-sols des grands ensembles"
      ],
      "proches": [
          "Aubervilliers",
          "Épinay-sur-Seine",
          "Saint-Ouen-sur-Seine",
          "La Courneuve"
      ],
      "guides": [
          "restaurant-plan-lutte-nuisibles",
          "rat-mode-de-vie",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Le marché de Saint-Denis attire-t-il les rats ?", "a": "Les déchets alimentaires laissés après le marché les nourrissent : les immeubles voisins gardent leurs locaux à poubelles fermés et leurs caves bien bouchées."},
        ...FAQ_COMMUNE("à Saint-Denis"),
      ]
    },
  {
      "slug": "aubervilliers",
      "nom": "Aubervilliers",
      "a": "à Aubervilliers",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Aubervilliers (93), rats et souris",
      "description": "Rats et souris à Aubervilliers : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Aubervilliers, dans la Plaine Saint-Denis, est l’une des villes les plus denses du département : centre ancien autour de Notre-Dame-des-Vertus, cités des Quatre-Chemins et de la Maladrerie, canal Saint-Denis et nouveaux quartiers du campus Condorcet. Le rat suit le canal et les égouts, la souris les immeubles anciens.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges du canal Saint-Denis",
          "Caves des immeubles anciens du centre",
          "Sous-sols des grands ensembles",
          "Entrepôts et commerces de gros"
      ],
      "proches": [
          "Saint-Denis",
          "Pantin",
          "La Courneuve",
          "Paris 19e"
      ],
      "guides": [
          "rat-dans-les-murs-cloisons",
          "restaurant-plan-lutte-nuisibles",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Le canal Saint-Denis amène-t-il des rats à Aubervilliers ?", "a": "Le surmulot vit près de l’eau et circule par les égouts : les immeubles et entrepôts riverains du canal surveillent caves, regards et quais."},
        ...FAQ_COMMUNE("à Aubervilliers"),
      ]
    },
  {
      "slug": "noisy-le-grand",
      "nom": "Noisy-le-Grand",
      "a": "à Noisy-le-Grand",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Noisy-le-Grand (93), rats et souris",
      "description": "Rats et souris à Noisy-le-Grand : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Noisy-le-Grand, sur la rive gauche de la Marne, mêle un centre ancien pavillonnaire, les quartiers de la ville nouvelle autour du Mont d’Est et du Pavé-Neuf, et au sud le bois Saint-Martin. Le surmulot suit la Marne et les réseaux, la souris et le mulot passent des bois et des jardins aux maisons.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Marne",
          "Jardins des quartiers pavillonnaires",
          "Parkings et dalle du Mont d’Est",
          "Lisière du bois Saint-Martin"
      ],
      "proches": [
          "Bry-sur-Marne",
          "Champigny-sur-Marne",
          "Villiers-sur-Marne",
          "Gournay-sur-Marne"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "trou-dans-le-jardin",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "La Marne amène-t-elle des rats à Noisy-le-Grand ?", "a": "Le surmulot vit sur les berges et circule par les égouts : maisons et résidences proches de la rivière surveillent caves, regards et composts."},
        ...FAQ_COMMUNE("à Noisy-le-Grand"),
      ]
    },
  {
      "slug": "drancy",
      "nom": "Drancy",
      "a": "à Drancy",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Drancy (93), rats et souris",
      "description": "Rats et souris à Drancy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Drancy partage ses logements entre immeubles et maisons, pavillons en meulière et premières cités-jardins des années 1920, du Vieux Drancy aux quartiers de l’Économie et du Village Parisien. La Molette, ruisseau busé, coule désormais sous la ville ; le rat suit les réseaux, la souris les maisons.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins et vides sanitaires des pavillons",
          "Caves et parkings des immeubles",
          "Abords du parc de Ladoucette",
          "Talus de la voie ferrée"
      ],
      "proches": [
          "Bobigny",
          "Le Blanc-Mesnil",
          "Le Bourget",
          "La Courneuve"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "Pourquoi des rats sous les pavillons de Drancy ?", "a": "Vides sanitaires, abris de jardin et composts leur offrent abri et nourriture : le traitement des galeries va avec la pose de grilles sur les soupiraux."},
        ...FAQ_COMMUNE("à Drancy"),
      ]
    },
  {
      "slug": "le-blanc-mesnil",
      "nom": "Le Blanc-Mesnil",
      "a": "au Blanc-Mesnil",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation au Blanc-Mesnil (93), rats et souris",
      "description": "Rats et souris au Blanc-Mesnil : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Le Blanc-Mesnil, entre le Stade de France et Roissy, loge près de quatre habitants sur dix en maison : Vieux Pays autour de son étang, grands ensembles du nord, pavillons du centre et du sud, ancien secteur industriel de la Molette. Le rat suit les vallées de la Morée et de la Molette, la souris les maisons.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des quartiers pavillonnaires",
          "Caves des grands ensembles du nord",
          "Secteur de la Molette",
          "Talus de la voie ferrée"
      ],
      "proches": [
          "Drancy",
          "Aulnay-sous-Bois",
          "Le Bourget",
          "Dugny"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les pavillons du Blanc-Mesnil sont-ils exposés aux rats ?", "a": "Jardins, composts et vides sanitaires attirent rats et souris : bacs fermés, grilles sur les soupiraux et traitement des terriers."},
        ...FAQ_COMMUNE("au Blanc-Mesnil"),
      ]
    },
  {
      "slug": "saint-ouen-sur-seine",
      "nom": "Saint-Ouen-sur-Seine",
      "a": "à Saint-Ouen-sur-Seine",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Saint-Ouen-sur-Seine (93), rats et souris",
      "description": "Rats et souris à Saint-Ouen-sur-Seine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Ouen-sur-Seine, entre la Seine et le périphérique, est une ville d’immeubles : Vieux Saint-Ouen près du château, marché aux puces autour de la rue des Rosiers, écoquartier des Docks bâti sur d’anciennes friches. Le surmulot suit le fleuve et les réseaux, la souris les immeubles anciens.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Seine",
          "Allées et réserves des Puces",
          "Caves des immeubles anciens",
          "Parkings de l’écoquartier des Docks"
      ],
      "proches": [
          "Saint-Denis",
          "Clichy",
          "Paris 17e",
          "Paris 18e"
      ],
      "guides": [
          "restaurant-plan-lutte-nuisibles",
          "rat-dans-les-murs-cloisons",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les Puces de Saint-Ouen attirent-elles les rats ?", "a": "Les déchets et les réserves des stands les nourrissent et les abritent : les immeubles voisins ferment leurs locaux à poubelles et leurs caves."},
        ...FAQ_COMMUNE("à Saint-Ouen-sur-Seine"),
      ]
    },
  {
      "slug": "sevran",
      "nom": "Sevran",
      "a": "à Sevran",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Sevran (93), rats et souris",
      "description": "Rats et souris à Sevran : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Sevran, bâtie sur les rives de la Morée aujourd’hui canalisée, loge un habitant sur trois en maison : centre autour de Saint-Martin, Beaudottes et Rougemont, Freinville, quartier Perrin au bord du canal de l’Ourcq, parc forestier de la Poudrerie. Le rat suit le canal et les réseaux, la souris les jardins.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges du canal de l’Ourcq",
          "Jardins des quartiers pavillonnaires",
          "Lisière du parc de la Poudrerie",
          "Sous-sols des grands ensembles"
      ],
      "proches": [
          "Aulnay-sous-Bois",
          "Livry-Gargan",
          "Villepinte",
          "Tremblay-en-France"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "Le parc de la Poudrerie amène-t-il des rongeurs ?", "a": "À l’automne, mulots et souris cherchent un abri dans les maisons de lisière : fermer garages, combles et passages de tuyaux avant l’hiver."},
        ...FAQ_COMMUNE("à Sevran"),
      ]
    },
  {
      "slug": "bondy",
      "nom": "Bondy",
      "a": "à Bondy",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Bondy (93), rats et souris",
      "description": "Rats et souris à Bondy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Bondy est coupée d’est en ouest par le canal de l’Ourcq et l’ancienne nationale 3 : au nord, les grands ensembles ; au sud, les lotissements de brique et de meulière, la gare et le centre-bourg. Le surmulot suit le canal, la souris les pavillons et les caves.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges du canal de l’Ourcq",
          "Sous-sols des grands ensembles du nord",
          "Jardins des pavillons du sud",
          "Talus de la voie ferrée"
      ],
      "proches": [
          "Bobigny",
          "Drancy",
          "Rosny-sous-Bois",
          "Les Pavillons-sous-Bois"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "rat-mode-de-vie",
          "rat-compost"
      ],
      "faq": [
        {"q": "Le canal de l’Ourcq amène-t-il des rats à Bondy ?", "a": "Le surmulot vit près de l’eau et circule par les réseaux : les immeubles et maisons proches du canal surveillent caves, regards et locaux à poubelles."},
        ...FAQ_COMMUNE("à Bondy"),
      ]
    },
  {
      "slug": "rosny-sous-bois",
      "nom": "Rosny-sous-Bois",
      "a": "à Rosny-sous-Bois",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Rosny-sous-Bois (93), rats et souris",
      "description": "Rats et souris à Rosny-sous-Bois : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Rosny-sous-Bois occupe un creux entre les plateaux d’Avron et de Romainville : centre ancien autour de Sainte-Geneviève, grands ensembles des Marnaudes et de Bois-Perrier, pavillons sur les pentes. Rats et souris passent des jardins et des talus aux sous-sols.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons des pentes",
          "Caves et parkings des grands ensembles",
          "Abords des gares du RER E",
          "Lisière du plateau d’Avron"
      ],
      "proches": [
          "Montreuil",
          "Fontenay-sous-Bois",
          "Bondy",
          "Villemomble"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-dans-les-murs-cloisons",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les pavillons des pentes de Rosny sont-ils exposés ?", "a": "Jardins, talus et vides sanitaires attirent rats et souris : bacs fermés, grilles sur les soupiraux et traitement des terriers."},
        ...FAQ_COMMUNE("à Rosny-sous-Bois"),
      ]
    },
  {
      "slug": "la-courneuve",
      "nom": "La Courneuve",
      "a": "à La Courneuve",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à La Courneuve (93), rats et souris",
      "description": "Rats et souris à La Courneuve : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "La Courneuve, ancien village de maraîchers aux portes nord de Paris, est découpée par l’A1, l’A86 et les voies ferrées : centre-ville, Quatre-Routes, cité des 4000, Six-Routes, quartier de la Gare, et au nord le parc Georges-Valbon. Le rat suit les talus et les réseaux, la souris les immeubles.",
          "Nous traitons immeubles, maisons et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Sous-sols des grands ensembles",
          "Talus des voies ferrées et des autoroutes",
          "Commerces des Quatre-Routes",
          "Lisière du parc Georges-Valbon"
      ],
      "proches": [
          "Saint-Denis",
          "Aubervilliers",
          "Drancy",
          "Le Bourget"
      ],
      "guides": [
          "rat-mode-de-vie",
          "restaurant-plan-lutte-nuisibles",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Le parc Georges-Valbon amène-t-il des rats ?", "a": "Les étangs et les pique-niques attirent les rongeurs en lisière : les immeubles voisins gardent leurs caves et locaux à poubelles fermés."},
        ...FAQ_COMMUNE("à La Courneuve"),
      ]
    },
  {
      "slug": "noisy-le-sec",
      "nom": "Noisy-le-Sec",
      "a": "à Noisy-le-Sec",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Noisy-le-Sec (93), rats et souris",
      "description": "Rats et souris à Noisy-le-Sec : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Noisy-le-Sec descend du plateau de Romainville jusqu’au canal de l’Ourcq, coupée par les voies de la ligne de l’Est : centre-gare et mairie, cité expérimentale de Merlan, Londeau, Boissière, Haut-Goulet sur d’anciennes carrières. Le surmulot suit le canal et les talus, la souris les maisons.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges du canal de l’Ourcq",
          "Talus des voies ferrées",
          "Jardins des pentes du plateau",
          "Caves des immeubles du centre"
      ],
      "proches": [
          "Bobigny",
          "Bondy",
          "Romainville",
          "Rosny-sous-Bois"
      ],
      "guides": [
          "rat-mode-de-vie",
          "trou-dans-le-jardin",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les voies ferrées amènent-elles des rats à Noisy-le-Sec ?", "a": "Les talus servent de couloirs aux rongeurs : immeubles et maisons riverains gardent soupiraux, caves et locaux à poubelles fermés."},
        ...FAQ_COMMUNE("à Noisy-le-Sec"),
      ]
    },
  {
      "slug": "gagny",
      "nom": "Gagny",
      "a": "à Gagny",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Gagny (93), rats et souris",
      "description": "Rats et souris à Gagny : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Gagny est une ville de maisons sur coteaux : près d’un logement sur deux est un pavillon, des hauteurs traversées par l’aqueduc de la Dhuis jusqu’au canal de Chelles et à la Marne. Centre autour de la place Foch, Maison-Blanche, le Chénay : rats et souris vivent au jardin et sous les maisons.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins et vides sanitaires des pavillons",
          "Abords des gares du RER E",
          "Bords du canal de Chelles",
          "Caves des immeubles du centre"
      ],
      "proches": [
          "Villemomble",
          "Montfermeil",
          "Neuilly-sur-Marne",
          "Chelles"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "Pourquoi des rats dans les jardins de Gagny ?", "a": "Composts, tas de bois et vides sanitaires leur offrent abri et nourriture : bacs fermés, grilles sur les soupiraux et traitement des terriers."},
        ...FAQ_COMMUNE("à Gagny"),
      ]
    },
  {
      "slug": "villepinte",
      "nom": "Villepinte",
      "a": "à Villepinte",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Villepinte (93), rats et souris",
      "description": "Rats et souris à Villepinte : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Villepinte, ancienne commune agricole de la plaine de France, mêle Vieux Pays, lotissements du Vert-Galant, quartiers d’immeubles et, au nord, le parc d’activités Paris-Nord 2, le parc des expositions et le parc du Sausset. Le rat suit les vallons et les zones d’activité, la souris les pavillons.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pavillons du Vert-Galant",
          "Entrepôts et parc d’activités Paris-Nord 2",
          "Lisière du parc du Sausset et du bois de la Tussion",
          "Sous-sols des quartiers d’immeubles"
      ],
      "proches": [
          "Tremblay-en-France",
          "Sevran",
          "Aulnay-sous-Bois",
          "Le Blanc-Mesnil"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "restaurant-plan-lutte-nuisibles",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "Les zones d’activité de Villepinte attirent-elles les rats ?", "a": "Entrepôts, quais de chargement et restauration leur offrent nourriture et abri : plan de postes suivi et bas de portes fermés."},
        ...FAQ_COMMUNE("à Villepinte"),
      ]
    },
  {
      "slug": "stains",
      "nom": "Stains",
      "a": "à Stains",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Stains (93), rats et souris",
      "description": "Rats et souris à Stains : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Stains, où près d’une résidence principale sur deux est un logement social, mêle Stains-Village, la cité-jardin bâtie de 1921 à 1933, le Clos Saint-Lazare, Allende et le Moulin-Neuf. Les rongeurs circulent par les sous-sols des ensembles et les jardins des pavillons.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Sous-sols des grands ensembles",
          "Jardins de la cité-jardin",
          "Caves de Stains-Village",
          "Locaux à poubelles des résidences"
      ],
      "proches": [
          "Saint-Denis",
          "La Courneuve",
          "Pierrefitte-sur-Seine",
          "Garges-lès-Gonesse"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-compost",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Je suis locataire HLM à Stains : qui paie la dératisation ?", "a": "Le bailleur, tenu de fournir un logement exempt de nuisibles : prévenez-le par écrit, photos à l’appui."},
        ...FAQ_COMMUNE("à Stains"),
      ]
    },
  {
      "slug": "neuilly-sur-marne",
      "nom": "Neuilly-sur-Marne",
      "a": "à Neuilly-sur-Marne",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Neuilly-sur-Marne (93), rats et souris",
      "description": "Rats et souris à Neuilly-sur-Marne : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Neuilly-sur-Marne, bordée au sud par la Marne et le canal de Chelles, remonte au nord vers le plateau d’Avron : bourg ancien autour de Saint-Baudile, l’Avenir, les Fauvettes, parc de la Haute-Île. Le surmulot suit la rivière, la souris les maisons et les immeubles.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Marne et du canal de Chelles",
          "Bourg ancien inondable",
          "Caves et parkings des immeubles",
          "Jardins des pavillons"
      ],
      "proches": [
          "Noisy-le-Grand",
          "Gagny",
          "Neuilly-Plaisance",
          "Chelles"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Les crues de la Marne font-elles remonter les rats ?", "a": "Quand le niveau monte, le surmulot quitte berges et égouts : clapets anti-retour et regards en bon état protègent les maisons du bourg."},
        ...FAQ_COMMUNE("à Neuilly-sur-Marne"),
      ]
    },
  {
      "slug": "tremblay-en-france",
      "nom": "Tremblay-en-France",
      "a": "à Tremblay-en-France",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Tremblay-en-France (93), rats et souris",
      "description": "Rats et souris à Tremblay-en-France : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Tremblay-en-France s’étend de la plate-forme de Roissy au canal de l’Ourcq : Vieux-Pays entouré de champs, centre-ville, lotissements pavillonnaires du Vert-Galant et des Cottages, zone d’activités. Un logement sur deux est une maison ; le mulot passe des champs aux jardins, le rat suit le canal.",
          "Nous traitons maisons, immeubles et locaux professionnels, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des quartiers pavillonnaires",
          "Fermes et granges du Vieux-Pays",
          "Entrepôts de la zone d’activités",
          "Berges du canal de l’Ourcq"
      ],
      "proches": [
          "Villepinte",
          "Sevran",
          "Vaujours",
          "Villeparisis"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Les champs de Tremblay amènent-ils des rongeurs dans les maisons ?", "a": "À la moisson et à l’automne, mulots et souris quittent les cultures pour les maisons voisines : fermer garages, combles et passages de tuyaux."},
        ...FAQ_COMMUNE("à Tremblay-en-France"),
      ]
    },
  {
      "slug": "romainville",
      "nom": "Romainville",
      "a": "à Romainville",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Romainville (93), rats et souris",
      "description": "Rats et souris à Romainville : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Romainville occupe l’extrémité de la colline de Belleville, au sous-sol de gypse longtemps exploité : centre autour de Saint-Germain-l’Auxerrois, Carnot, Bas-Pays, Grands-Champs et île de loisirs de la Corniche des forts. Rats et souris passent des talus et des jardins en pente aux caves.",
          "Nous traitons maisons, immeubles et locaux professionnels, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Talus boisés de la Corniche des forts",
          "Jardins en pente des pavillons",
          "Caves des immeubles du centre",
          "Locaux à poubelles des résidences"
      ],
      "proches": [
          "Les Lilas",
          "Bagnolet",
          "Noisy-le-Sec",
          "Pantin"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-dans-les-murs-cloisons",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les talus de la Corniche des forts amènent-ils des rats ?", "a": "Les boisements abritent des terriers : les maisons et immeubles voisins gardent soupiraux, caves et composts fermés."},
        ...FAQ_COMMUNE("à Romainville"),
      ]
    },
  {
      "slug": "villemomble",
      "nom": "Villemomble",
      "a": "à Villemomble",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Villemomble (93), rats et souris",
      "description": "Rats et souris à Villemomble : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Villemomble couvre le flanc nord du plateau d’Avron, où d’anciennes carrières ont laissé place au parc de la Garenne : un ménage sur deux est propriétaire, en pavillon ou en copropriété, du centre et de l’Orangerie aux Coquetiers et aux Marnaudes. Rats et souris vivent au jardin et sous les maisons.",
          "Nous traitons maisons, immeubles et locaux professionnels, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins et vides sanitaires des pavillons",
          "Talus du plateau d’Avron",
          "Caves des immeubles du centre",
          "Abords des voies du tram-train"
      ],
      "proches": [
          "Rosny-sous-Bois",
          "Bondy",
          "Gagny",
          "Le Raincy"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "Pourquoi des rats dans les pavillons de Villemomble ?", "a": "Jardins, composts et vides sanitaires leur offrent abri et nourriture : bacs fermés, grilles sur les soupiraux et traitement des terriers."},
        ...FAQ_COMMUNE("à Villemomble"),
      ]
    },
  {
      "slug": "clichy-sous-bois",
      "nom": "Clichy-sous-Bois",
      "a": "à Clichy-sous-Bois",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Clichy-sous-Bois (93), rats et souris",
      "description": "Rats et souris à Clichy-sous-Bois : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Clichy-sous-Bois, bâtie sur une colline de gypse, compte plus d’un quart de son territoire en bois : forêt régionale de Bondy, Fosse-Maussoin, bois de Bernouille. Grandes copropriétés et résidences du Bas-Clichy au Haut-Clichy, pavillons du Chêne-Pointu : les rongeurs passent des lisières aux sous-sols.",
          "Nous traitons maisons, immeubles et locaux professionnels, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Sous-sols des grandes copropriétés",
          "Lisière de la forêt de Bondy",
          "Jardins des pavillons",
          "Locaux à poubelles des résidences"
      ],
      "proches": [
          "Livry-Gargan",
          "Montfermeil",
          "Coubron",
          "Le Raincy"
      ],
      "guides": [
          "lerot-grenier-combles",
          "rat-mode-de-vie",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "La forêt de Bondy amène-t-elle des rongeurs ?", "a": "À l’automne, mulots et souris gagnent les immeubles et maisons de lisière : passages de tuyaux, bas de portes et soupiraux à fermer."},
        ...FAQ_COMMUNE("à Clichy-sous-Bois"),
      ]
    },
  {
      "slug": "montfermeil",
      "nom": "Montfermeil",
      "a": "à Montfermeil",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Montfermeil (93), rats et souris",
      "description": "Rats et souris à Montfermeil : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Montfermeil, sur le flanc sud du plateau de la forêt de Bondy, est une ville de maisons : six logements sur dix sont des pavillons, du centre-ville à Franceville et aux Coudreaux, avec les Bosquets près de la forêt. Le mulot et la souris passent des bois et des jardins aux maisons.",
          "Nous traitons maisons, immeubles et locaux professionnels, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins et vides sanitaires des pavillons",
          "Lisière de la forêt de Bondy",
          "Sous-sols des Bosquets",
          "Commerces du centre-ville"
      ],
      "proches": [
          "Clichy-sous-Bois",
          "Gagny",
          "Chelles",
          "Coubron"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Pourquoi des souris dans les pavillons de Montfermeil à l’automne ?", "a": "Quand le froid arrive, souris et mulots quittent les bois et les jardins pour les maisons : fermer garages, combles et passages de tuyaux."},
        ...FAQ_COMMUNE("à Montfermeil"),
      ]
    },
  {
      "slug": "les-pavillons-sous-bois",
      "nom": "Les Pavillons-sous-Bois",
      "a": "aux Pavillons-sous-Bois",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation aux Pavillons-sous-Bois (93), rats et souris",
      "description": "Rats et souris aux Pavillons-sous-Bois : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Les Pavillons-sous-Bois, créée en 1905, sont coupés en deux par le canal de l’Ourcq et la RN 3 : au nord, la zone d’activités de la Poudrette et son port ; au sud, maisons de brique et petits immeubles, de la Basoche aux Coquetiers. Le surmulot suit le canal, la souris les maisons.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges du canal de l’Ourcq",
          "Entrepôts de la Poudrette",
          "Jardins des maisons de brique",
          "Caves des petits immeubles"
      ],
      "proches": [
          "Bondy",
          "Livry-Gargan",
          "Aulnay-sous-Bois",
          "Le Raincy"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Le canal de l’Ourcq amène-t-il des rats aux Pavillons-sous-Bois ?", "a": "Le surmulot vit sur les berges et circule par les réseaux : maisons et entrepôts riverains surveillent caves, regards et bas de portes."},
        ...FAQ_COMMUNE("aux Pavillons-sous-Bois"),
      ]
    },
  {
      "slug": "neuilly-plaisance",
      "nom": "Neuilly-Plaisance",
      "a": "à Neuilly-Plaisance",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Neuilly-Plaisance (93), rats et souris",
      "description": "Rats et souris à Neuilly-Plaisance : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Neuilly-Plaisance s’étage du plateau d’Avron jusqu’à la Marne, sur l’ancien parc du château d’Avron : centre autour de Saint-Henri, pavillons du plateau, Renouillères, Maltournée, parc des Coteaux d’Avron sur d’anciennes carrières. Le surmulot suit la rivière, la souris les jardins en pente.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Marne",
          "Jardins en pente des pavillons",
          "Lisière du parc des Coteaux d’Avron",
          "Caves des immeubles du centre"
      ],
      "proches": [
          "Neuilly-sur-Marne",
          "Rosny-sous-Bois",
          "Villemomble",
          "Noisy-le-Grand"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "Les Coteaux d’Avron amènent-ils des rongeurs ?", "a": "Prairies et talus abritent des terriers : les maisons voisines ferment soupiraux, garages et composts, surtout à l’automne."},
        ...FAQ_COMMUNE("à Neuilly-Plaisance"),
      ]
    },
  {
      "slug": "le-pre-saint-gervais",
      "nom": "Le Pré-Saint-Gervais",
      "a": "au Pré-Saint-Gervais",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation au Pré-Saint-Gervais (93), rats et souris",
      "description": "Rats et souris au Pré-Saint-Gervais : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Le Pré-Saint-Gervais, plus petite commune du département, est aussi l’une des plus denses : immeubles anciens, villas du Belvédère, maisons et ateliers imbriqués sur la colline de Belleville, au sous-sol de gypse. Rats et souris circulent par les caves et les cours partagées.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves des immeubles anciens",
          "Cours et ateliers imbriqués",
          "Commerces de la Grande-Rue",
          "Jardinets des villas du Belvédère"
      ],
      "proches": [
          "Les Lilas",
          "Pantin",
          "Romainville",
          "Paris 19e"
      ],
      "guides": [
          "rat-dans-les-murs-cloisons",
          "restaurant-plan-lutte-nuisibles",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Pourquoi les rongeurs passent-ils d’un immeuble à l’autre au Pré-Saint-Gervais ?", "a": "Dans une ville aussi serrée, caves et cours communiquent : il faut traiter et reboucher tout le sous-sol concerné, pas une seule cave."},
        ...FAQ_COMMUNE("au Pré-Saint-Gervais"),
      ]
    },
  {
      "slug": "le-bourget",
      "nom": "Le Bourget",
      "a": "au Bourget",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation au Bourget (93), rats et souris",
      "description": "Rats et souris au Bourget : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Le Bourget est partagé par l’ancienne nationale 2 : le Haut-Bourget à l’ouest, avec la mairie et l’aéroport, la Molette à l’est, avec la gare et un quartier neuf. Le sol, autrefois marécageux, était traversé par la Molette, aujourd’hui busée : le rat suit les réseaux, la souris les immeubles.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et parkings des immeubles",
          "Quartier neuf de la Molette",
          "Talus de la voie ferrée",
          "Hôtels et restauration près de l’aéroport"
      ],
      "proches": [
          "Drancy",
          "La Courneuve",
          "Le Blanc-Mesnil",
          "Dugny"
      ],
      "guides": [
          "rat-mode-de-vie",
          "restaurant-plan-lutte-nuisibles",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "La Molette busée amène-t-elle des rats au Bourget ?", "a": "Le surmulot circule dans les réseaux souterrains : les immeubles gardent regards, siphons et caves en bon état."},
        ...FAQ_COMMUNE("au Bourget"),
      ]
    },
  {
      "slug": "le-raincy",
      "nom": "Le Raincy",
      "a": "au Raincy",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation au Raincy (93), rats et souris",
      "description": "Rats et souris au Raincy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Le Raincy, créé en 1869 dans l’ancien parc d’un château, n’a aucune « rue » : allées, avenues et villas suivent le tracé du parc, du centre jusqu’au Plateau. Plus de la moitié des ménages sont propriétaires, en maison ou en copropriété ; rats et souris vivent au jardin et sous les maisons.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des maisons du Plateau",
          "Vides sanitaires des villas anciennes",
          "Caves des résidences du centre",
          "Abords de la gare du RER E"
      ],
      "proches": [
          "Villemomble",
          "Livry-Gargan",
          "Clichy-sous-Bois",
          "Gagny"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "Pourquoi des rats dans les jardins du Raincy ?", "a": "Grands jardins, composts et vides sanitaires leur offrent abri et nourriture : bacs fermés, grilles sur les soupiraux et traitement des terriers."},
        ...FAQ_COMMUNE("au Raincy"),
      ]
    },
  {
      "slug": "villetaneuse",
      "nom": "Villetaneuse",
      "a": "à Villetaneuse",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Villetaneuse (93), rats et souris",
      "description": "Rats et souris à Villetaneuse : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Villetaneuse, au pied de la Butte Pinson creusée autrefois par les carrières de gypse, mêle campus universitaire, résidences du centre rénové, cités et maisons de l’ancien bourg. Rats et souris passent des talus boisés et des voies aux sous-sols.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière du parc de la Butte Pinson",
          "Sous-sols des résidences et des cités",
          "Talus des voies ferrées",
          "Jardins de l’ancien bourg"
      ],
      "proches": [
          "Épinay-sur-Seine",
          "Saint-Denis",
          "Pierrefitte-sur-Seine",
          "Stains"
      ],
      "guides": [
          "rat-mode-de-vie",
          "trou-dans-le-jardin",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "La Butte Pinson amène-t-elle des rongeurs ?", "a": "Talus et bosquets abritent des terriers : les immeubles et maisons voisins gardent soupiraux, caves et composts fermés."},
        ...FAQ_COMMUNE("à Villetaneuse"),
      ]
    },
  {
      "slug": "dugny",
      "nom": "Dugny",
      "a": "à Dugny",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Dugny (93), rats et souris",
      "description": "Rats et souris à Dugny : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Dugny est partagée par l’aéroport du Bourget, qui couvre la moitié de son territoire : centre le long de la RD 114, Pont-Yblon, cité-jardin de l’Eguillez et nouveau quartier de l’ancien village des médias, au bord de l’aire des Vents où coule encore le Croult. Le rat suit l’eau et les réseaux.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Sous-sols des immeubles",
          "Lisière de l’aire des Vents et du Croult",
          "Hangars et locaux techniques",
          "Parkings du nouveau quartier"
      ],
      "proches": [
          "Le Bourget",
          "La Courneuve",
          "Le Blanc-Mesnil",
          "Stains"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Le Croult amène-t-il des rats à Dugny ?", "a": "Le surmulot vit au bord de l’eau et circule par les réseaux : immeubles et résidences voisins gardent caves et locaux à poubelles fermés."},
        ...FAQ_COMMUNE("à Dugny"),
      ]
    },
  {
      "slug": "l-ile-saint-denis",
      "nom": "L’Île-Saint-Denis",
      "a": "à L’Île-Saint-Denis",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à L’Île-Saint-Denis (93), rats et souris",
      "description": "Rats et souris à L’Île-Saint-Denis : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "L’Île-Saint-Denis, commune qui coïncide exactement avec une île de la Seine, s’étire sur 6,5 km : rue Méchin et centre ancien, parc départemental au nord, quartiers d’immeubles et Île-des-Vannes au sud. Entourée d’eau, elle voit le surmulot remonter des berges vers les caves.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Seine",
          "Caves du centre ancien",
          "Sous-sols des résidences",
          "Parc départemental"
      ],
      "proches": [
          "Saint-Denis",
          "Épinay-sur-Seine",
          "Saint-Ouen-sur-Seine",
          "Villeneuve-la-Garenne"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "nourrir-oiseaux-pigeons-attire-rats"
      ],
      "faq": [
        {"q": "La Seine amène-t-elle des rats à L’Île-Saint-Denis ?", "a": "Le surmulot vit sur les berges et circule par les réseaux : sur une île, toutes les adresses sont proches de l’eau, et les caves doivent rester bien fermées."},
        ...FAQ_COMMUNE("à L’Île-Saint-Denis"),
      ]
    },
  {
      "slug": "vaujours",
      "nom": "Vaujours",
      "a": "à Vaujours",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Vaujours (93), rats et souris",
      "description": "Rats et souris à Vaujours : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Vaujours s’étage sur un coteau au-dessus de la plaine de France, traversée par le canal de l’Ourcq et l’ex-nationale 3 : centre et Poudrerie, Vert-Galant, Fénelon, Marlières. Près de quatre logements sur dix sont des maisons ; rats et souris passent des bois et du canal aux jardins.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins et vides sanitaires des pavillons",
          "Berges du canal de l’Ourcq",
          "Lisière de la Poudrerie et des bois",
          "Granges et dépendances anciennes"
      ],
      "proches": [
          "Livry-Gargan",
          "Sevran",
          "Tremblay-en-France",
          "Coubron"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "Le canal de l’Ourcq amène-t-il des rats à Vaujours ?", "a": "Le surmulot vit sur les berges : maisons et résidences proches du canal surveillent caves, regards et composts."},
        ...FAQ_COMMUNE("à Vaujours"),
      ]
    },
  {
      "slug": "gournay-sur-marne",
      "nom": "Gournay-sur-Marne",
      "a": "à Gournay-sur-Marne",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Gournay-sur-Marne (93), rats et souris",
      "description": "Rats et souris à Gournay-sur-Marne : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Gournay-sur-Marne, la commune la plus à l’est du département, est posée sur la plaine de la Marne, entre la rivière, le canal de Chelles et le bras Saint-Arnoult. Plus de deux ménages sur trois sont propriétaires, en maison ou en petit collectif ; le surmulot suit l’eau, la souris les jardins.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Marne et du canal de Chelles",
          "Jardins des quartiers pavillonnaires",
          "Parc du château et bras Saint-Arnoult",
          "Maisons anciennes du centre"
      ],
      "proches": [
          "Noisy-le-Grand",
          "Neuilly-sur-Marne",
          "Chelles",
          "Champs-sur-Marne"
      ],
      "guides": [
          "rat-vide-sanitaire",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "Les crues de la Marne font-elles remonter les rats à Gournay ?", "a": "Quand l’eau monte, le surmulot quitte berges et égouts : clapets anti-retour et regards en bon état protègent les maisons."},
        ...FAQ_COMMUNE("à Gournay-sur-Marne"),
      ]
    },
  {
      "slug": "coubron",
      "nom": "Coubron",
      "a": "à Coubron",
      "code": "93",
      "departement": "Seine-Saint-Denis",
      "zoneHref": "/zones/seine-saint-denis",
      "title": "Dératisation à Coubron (93), rats et souris",
      "description": "Rats et souris à Coubron : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Coubron, village au fond d’un vallon, est entouré par la forêt régionale de Bondy, dont l’essentiel du massif est sur la commune, avec ses étangs. Plus de huit ménages sur dix sont propriétaires de leur maison : mulots, souris et lérots passent de la forêt aux jardins et aux combles.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière de la forêt de Bondy",
          "Jardins et combles des maisons",
          "Bords de l’étang du Moulin",
          "Bourg ancien"
      ],
      "proches": [
          "Vaujours",
          "Livry-Gargan",
          "Clichy-sous-Bois",
          "Montfermeil"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "rat-compost"
      ],
      "faq": [
        {"q": "La forêt de Bondy amène-t-elle des rongeurs à Coubron ?", "a": "À l’automne, mulots, souris et lérots quittent les bois pour les maisons de lisière : fermer garages, combles et passages de tuyaux."},
        ...FAQ_COMMUNE("à Coubron"),
      ]
    },
  {
      "slug": "argenteuil",
      "nom": "Argenteuil",
      "a": "à Argenteuil",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Argenteuil (95), rats et souris",
      "description": "Rats et souris à Argenteuil : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Argenteuil, la ville la plus peuplée du Val-d’Oise, longe la Seine sur cinq kilomètres : centre ancien, grand ensemble du Val d’Argent, butte d’Orgemont, pavillons du Val Notre-Dame et des Coteaux. Le surmulot remonte des berges et des réseaux vers les caves.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Seine",
          "Caves et vide-ordures du Val d’Argent",
          "Jardins des pavillons",
          "Commerces du centre"
      ],
      "proches": [
          "Bezons",
          "Sannois",
          "Épinay-sur-Seine",
          "Gennevilliers"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-toilettes",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La Seine amène-t-elle des rats à Argenteuil ?", "a": "Le surmulot vit sur les berges et circule par les égouts : immeubles et maisons proches du fleuve gardent caves, regards et soupiraux fermés."},
        ...FAQ_COMMUNE("à Argenteuil"),
      ]
    },
  {
      "slug": "cergy",
      "nom": "Cergy",
      "a": "à Cergy",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Cergy (95), rats et souris",
      "description": "Rats et souris à Cergy : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Cergy, préfecture du Val-d’Oise, s’étend dans une boucle de l’Oise : Cergy-Village et ses fermes de pierre, Grand Centre sur dalles, Saint-Christophe, Cergy-le-Haut, Port-Cergy et l’île de loisirs. Le rat suit la rivière, les étangs et les parkings souterrains.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de l’Oise et étangs",
          "Parkings et locaux des dalles du Grand Centre",
          "Caves de Cergy-Village",
          "Résidences étudiantes"
      ],
      "proches": [
          "Pontoise",
          "Osny",
          "Vauréal",
          "Éragny-sur-Oise"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-vide-sanitaire",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Les étangs de Cergy attirent-ils les rats ?", "a": "Le surmulot vit au bord de l’eau : les résidences proches des étangs et de Port-Cergy gardent caves, locaux à poubelles et regards fermés."},
        ...FAQ_COMMUNE("à Cergy"),
      ]
    },
  {
      "slug": "sarcelles",
      "nom": "Sarcelles",
      "a": "à Sarcelles",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Sarcelles (95), rats et souris",
      "description": "Rats et souris à Sarcelles : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Sarcelles réunit le village au bord du Petit Rosne et le grand ensemble de Lochères, plus de douze mille logements bâtis de 1955 à 1976, ainsi que les pavillons des Chardonnerettes. Vide-ordures, caves et berges du ru : le rat suit les réseaux.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et vide-ordures de Lochères",
          "Berges du Petit Rosne",
          "Jardins des Chardonnerettes",
          "Maisons du village"
      ],
      "proches": [
          "Garges-lès-Gonesse",
          "Villiers-le-Bel",
          "Saint-Brice-sous-Forêt",
          "Stains"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Le Petit Rosne amène-t-il des rats à Sarcelles ?", "a": "Le surmulot longe les berges et circule par les réseaux : les maisons du village proches du ru gardent caves et composts fermés."},
        ...FAQ_COMMUNE("à Sarcelles"),
      ]
    },
  {
      "slug": "garges-les-gonesse",
      "nom": "Garges-lès-Gonesse",
      "a": "à Garges-lès-Gonesse",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Garges-lès-Gonesse (95), rats et souris",
      "description": "Rats et souris à Garges-lès-Gonesse : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Garges-lès-Gonesse, très dense, mêle le grand ensemble de la Dame Blanche, la Muette, le Vieux-Pays et les lotissements de 1910 de la Lutèce, de la Croix Buard et de Carnot, traversés par le Croult. Le rat passe des berges et des réseaux aux sous-sols.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Sous-sols de la Dame Blanche",
          "Berges du Croult",
          "Jardins des lotissements anciens",
          "Parc du Fort"
      ],
      "proches": [
          "Sarcelles",
          "Gonesse",
          "Stains",
          "Bonneuil-en-France"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-toilettes",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Le Croult attire-t-il les rats à Garges ?", "a": "Le surmulot vit au bord de l’eau et dans les réseaux : les immeubles et pavillons proches du Croult surveillent caves et regards."},
        ...FAQ_COMMUNE("à Garges-lès-Gonesse"),
      ]
    },
  {
      "slug": "franconville",
      "nom": "Franconville",
      "a": "à Franconville",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Franconville (95), rats et souris",
      "description": "Rats et souris à Franconville : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Franconville, au fond de la vallée de Montmorency, s’est urbanisée à partir de 1962 : résidences, centre ancien autour de Sainte-Madeleine, parc du château Cadet-de-Vaux et, au sud, les bois des Rinvals et de Saint-Marc. Souris et mulots passent des bois aux jardins.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et parkings des résidences",
          "Lisière des bois des Rinvals",
          "Jardins des maisons anciennes",
          "Abords de la gare"
      ],
      "proches": [
          "Ermont",
          "Sannois",
          "Montigny-lès-Cormeilles",
          "Taverny"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "rat-mode-de-vie",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Les bois des Rinvals amènent-ils des rongeurs à Franconville ?", "a": "À l’automne, mulots et souris quittent les bois pour les maisons de lisière : fermer garages, soupiraux et passages de tuyaux."},
        ...FAQ_COMMUNE("à Franconville"),
      ]
    },
  {
      "slug": "herblay-sur-seine",
      "nom": "Herblay-sur-Seine",
      "a": "à Herblay-sur-Seine",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Herblay-sur-Seine (95), rats et souris",
      "description": "Rats et souris à Herblay-sur-Seine : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Herblay-sur-Seine s’étage du bord de la Seine au plateau : Village autour de l’église Saint-Martin, Quais de Seine, Val de Seine, Chênes, Fontaines et Bayonnes. Deux ménages sur trois sont propriétaires ; le surmulot remonte des berges, la souris gagne les jardins.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de la Seine",
          "Jardins et vides sanitaires des pavillons",
          "Caves du Village",
          "Abords de la gare"
      ],
      "proches": [
          "Conflans-Sainte-Honorine",
          "Montigny-lès-Cormeilles",
          "Pierrelaye",
          "La Frette-sur-Seine"
      ],
      "guides": [
          "rat-mode-de-vie",
          "trou-dans-le-jardin",
          "rat-vide-sanitaire"
      ],
      "faq": [
        {"q": "La Seine amène-t-elle des rats à Herblay ?", "a": "Le surmulot vit sur les berges : les maisons des quais et du coteau surveillent caves, regards et composts."},
        ...FAQ_COMMUNE("à Herblay-sur-Seine"),
      ]
    },
  {
      "slug": "villiers-le-bel",
      "nom": "Villiers-le-Bel",
      "a": "à Villiers-le-Bel",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Villiers-le-Bel (95), rats et souris",
      "description": "Rats et souris à Villiers-le-Bel : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Villiers-le-Bel, ancien village du Pays de France, réunit le Vieux Villiers autour de Saint-Didier, des lotissements des années 1920 et des grands ensembles comme les Carreaux, au contact des champs du nord. Le rat suit les sous-sols, mulots et souris les jardins.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Caves et vide-ordures des Carreaux",
          "Jardins des lotissements",
          "Maisons du Vieux Villiers",
          "Lisière des champs"
      ],
      "proches": [
          "Sarcelles",
          "Garges-lès-Gonesse",
          "Arnouville",
          "Écouen"
      ],
      "guides": [
          "rat-mode-de-vie",
          "souris-par-ou-entrent-elles",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Les champs du nord amènent-ils des rongeurs à Villiers-le-Bel ?", "a": "Après les moissons, mulots et souris cherchent un abri : les maisons de lisière ferment garages, soupiraux et passages de tuyaux."},
        ...FAQ_COMMUNE("à Villiers-le-Bel"),
      ]
    },
  {
      "slug": "ermont",
      "nom": "Ermont",
      "a": "à Ermont",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Ermont (95), rats et souris",
      "description": "Rats et souris à Ermont : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Ermont, ville dense de la vallée de Montmorency, a grandi autour de ses quatre gares : centre et église Saint-Flaive, Ermont-Eaubonne, Cernay, Gros Noyer, Foirail. Sept logements sur dix sont des appartements ; le rat suit les talus ferroviaires et les sous-sols.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Talus des voies ferrées",
          "Caves et parkings des résidences",
          "Jardins des maisons anciennes",
          "Commerces du centre"
      ],
      "proches": [
          "Eaubonne",
          "Franconville",
          "Sannois",
          "Saint-Gratien"
      ],
      "guides": [
          "rat-mode-de-vie",
          "souris-par-ou-entrent-elles",
          "rat-dans-les-murs-cloisons"
      ],
      "faq": [
        {"q": "Les voies ferrées amènent-elles des rats à Ermont ?", "a": "Talus et emprises ferroviaires servent de couloirs : les résidences riveraines protègent caves, parkings et locaux à poubelles."},
        ...FAQ_COMMUNE("à Ermont"),
      ]
    },
  {
      "slug": "gonesse",
      "nom": "Gonesse",
      "a": "à Gonesse",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Gonesse (95), rats et souris",
      "description": "Rats et souris à Gonesse : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Gonesse s’étend sur plus de vingt kilomètres carrés de part et d’autre du Croult, entre centre ancien, Saint-Nicolas, fermes à colombier, quartiers d’immeubles et terres agricoles de la Plaine de France. Le surmulot suit la rivière, le mulot les champs.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges du Croult",
          "Granges et fermes anciennes",
          "Caves des immeubles",
          "Lisière des champs"
      ],
      "proches": [
          "Garges-lès-Gonesse",
          "Goussainville",
          "Villiers-le-Bel",
          "Aulnay-sous-Bois"
      ],
      "guides": [
          "rat-mode-de-vie",
          "trou-dans-le-jardin",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "Le Croult amène-t-il des rats à Gonesse ?", "a": "Le surmulot vit sur ses berges et dans les ouvrages : les maisons du centre ancien et de Saint-Nicolas surveillent caves et regards."},
        ...FAQ_COMMUNE("à Gonesse"),
      ]
    },
  {
      "slug": "taverny",
      "nom": "Taverny",
      "a": "à Taverny",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Taverny (95), rats et souris",
      "description": "Rats et souris à Taverny : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Taverny s’étend de la vallée, urbanisée, jusqu’à la forêt de Montmorency qui couvre la moitié nord de la commune : centre ancien autour de Notre-Dame, Vaucelles, quartiers résidentiels et demeures de lisière. Mulots, souris et lérots descendent des bois.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière de la forêt de Montmorency",
          "Combles et garages des maisons",
          "Caves du centre ancien",
          "Résidences de la vallée"
      ],
      "proches": [
          "Saint-Leu-la-Forêt",
          "Bessancourt",
          "Beauchamp",
          "Franconville"
      ],
      "guides": [
          "lerot-grenier-combles",
          "souris-par-ou-entrent-elles",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La forêt de Montmorency amène-t-elle des rongeurs à Taverny ?", "a": "À l’automne, mulots, souris et lérots quittent les bois pour les maisons de lisière : fermer garages, combles et passages de tuyaux."},
        ...FAQ_COMMUNE("à Taverny"),
      ]
    },
  {
      "slug": "cormeilles-en-parisis",
      "nom": "Cormeilles-en-Parisis",
      "a": "à Cormeilles-en-Parisis",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Cormeilles-en-Parisis (95), rats et souris",
      "description": "Rats et souris à Cormeilles-en-Parisis : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Cormeilles-en-Parisis descend de la butte, longtemps creusée de carrières de gypse, jusqu’aux bords de Seine : centre ancien autour de Saint-Martin, villas, pavillons des Bois-Rochefort. Une maison sur deux : jardins, combles et vides sanitaires attirent souris et rats.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Talus de la butte et anciennes carrières",
          "Jardins en terrasses du centre",
          "Vides sanitaires des pavillons",
          "Bords de Seine"
      ],
      "proches": [
          "Argenteuil",
          "Sartrouville",
          "Sannois",
          "Montigny-lès-Cormeilles"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "La butte de Cormeilles amène-t-elle des rongeurs ?", "a": "Bois et talus abritent mulots et lérots : les maisons de la pente ferment combles, garages et soupiraux à l’automne."},
        ...FAQ_COMMUNE("à Cormeilles-en-Parisis"),
      ]
    },
  {
      "slug": "sannois",
      "nom": "Sannois",
      "a": "à Sannois",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Sannois (95), rats et souris",
      "description": "Rats et souris à Sannois : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Sannois s’adosse aux buttes de Cormeilles et d’Orgemont : centre autour de Saints-Pierre-et-Paul, rues pavillonnaires du mont Trouillet et de son moulin, résidences du boulevard Charles-de-Gaulle. Un logement sur trois est une maison ; la souris descend des buttes, le rat suit les réseaux.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des pentes du mont Trouillet",
          "Caves et parkings des résidences",
          "Maisons anciennes du centre",
          "Abords de la gare"
      ],
      "proches": [
          "Argenteuil",
          "Ermont",
          "Franconville",
          "Cormeilles-en-Parisis"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "trou-dans-le-jardin",
          "rat-mode-de-vie"
      ],
      "faq": [
        {"q": "Les buttes amènent-elles des rongeurs à Sannois ?", "a": "Bois et talus abritent mulots et souris : les maisons de la pente ferment garages, soupiraux et passages de tuyaux à l’automne."},
        ...FAQ_COMMUNE("à Sannois"),
      ]
    },
  {
      "slug": "eaubonne",
      "nom": "Eaubonne",
      "a": "à Eaubonne",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Eaubonne (95), rats et souris",
      "description": "Rats et souris à Eaubonne : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Eaubonne, entre Ermont et Montmorency, s’est urbanisée au XXe siècle en lotissant ses grands domaines : Mont-d’Eaubonne, Cerisaie, quartier de la gare, parcs du Val-Joli et des Cèdres. Deux ménages sur trois sont propriétaires ; la souris s’installe dans les maisons, le rat suit le ru et les réseaux.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des anciens domaines lotis",
          "Caves des copropriétés",
          "Parcs et grands arbres",
          "Abords de la gare"
      ],
      "proches": [
          "Ermont",
          "Montmorency",
          "Soisy-sous-Montmorency",
          "Saint-Gratien"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "trou-dans-le-jardin",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "Les parcs d’Eaubonne attirent-ils les rongeurs ?", "a": "Grands arbres et massifs abritent mulots et lérots : les maisons voisines ferment combles, garages et soupiraux à l’automne."},
        ...FAQ_COMMUNE("à Eaubonne"),
      ]
    },
  {
      "slug": "saint-ouen-l-aumone",
      "nom": "Saint-Ouen-l’Aumône",
      "a": "à Saint-Ouen-l’Aumône",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Saint-Ouen-l’Aumône (95), rats et souris",
      "description": "Rats et souris à Saint-Ouen-l’Aumône : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Ouen-l’Aumône, sur la rive gauche de l’Oise face à Pontoise, réunit le centre au débouché du pont, la Prairie, le quartier de l’Église, Maubuisson et son abbaye, Chennevières et les Épluches, avec de vastes zones d’activité. Le surmulot suit la rivière et le ru de Liesse.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de l’Oise",
          "Abords du ru de Liesse",
          "Entrepôts des zones d’activité",
          "Caves des immeubles du centre"
      ],
      "proches": [
          "Pontoise",
          "Éragny-sur-Oise",
          "Cergy",
          "Méry-sur-Oise"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-toilettes",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "L’Oise amène-t-elle des rats à Saint-Ouen-l’Aumône ?", "a": "Le surmulot vit sur les berges et remonte par les réseaux après les crues : les immeubles du centre surveillent caves et regards."},
        ...FAQ_COMMUNE("à Saint-Ouen-l’Aumône"),
      ]
    },
  {
      "slug": "deuil-la-barre",
      "nom": "Deuil-la-Barre",
      "a": "à Deuil-la-Barre",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Deuil-la-Barre (95), rats et souris",
      "description": "Rats et souris à Deuil-la-Barre : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Deuil-la-Barre, ville résidentielle au pied du coteau, garde vergers et bois entre le vieux bourg de la rue Haute, La Barre, le domaine disparu de la Chevrette et ses deux gares. Six ménages sur dix sont propriétaires ; souris et lérots descendent du coteau.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins et vergers du coteau",
          "Maisons accolées du vieux bourg",
          "Caves des petits collectifs",
          "Talus ferroviaires"
      ],
      "proches": [
          "Montmorency",
          "Épinay-sur-Seine",
          "Montmagny",
          "Saint-Gratien"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "lerot-grenier-combles",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "Le coteau boisé amène-t-il des rongeurs à Deuil-la-Barre ?", "a": "À l’automne, mulots, souris et lérots quittent bois et vergers : les maisons de la pente ferment combles, garages et soupiraux."},
        ...FAQ_COMMUNE("à Deuil-la-Barre"),
      ]
    },
  {
      "slug": "montigny-les-cormeilles",
      "nom": "Montigny-lès-Cormeilles",
      "a": "à Montigny-lès-Cormeilles",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Montigny-lès-Cormeilles (95), rats et souris",
      "description": "Rats et souris à Montigny-lès-Cormeilles : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Montigny-lès-Cormeilles s’étage sur les buttes du Parisis, de 61 à 188 mètres : vieux village, Hameau du Parisis, Arcades, Hauts de Bruyères, lotissements et copropriétés, avec deux gares. Près d’un logement sur deux est une maison ; mulots et souris descendent des bois.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière des bois des buttes",
          "Jardins des lotissements",
          "Parkings des copropriétés",
          "Talus ferroviaires"
      ],
      "proches": [
          "Cormeilles-en-Parisis",
          "Franconville",
          "Herblay-sur-Seine",
          "Beauchamp"
      ],
      "guides": [
          "souris-par-ou-entrent-elles",
          "trou-dans-le-jardin",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "Les buttes du Parisis amènent-elles des rongeurs ?", "a": "Bois et talus abritent mulots et lérots : les maisons de la pente ferment garages, combles et passages de tuyaux à l’automne."},
        ...FAQ_COMMUNE("à Montigny-lès-Cormeilles"),
      ]
    },
  {
      "slug": "montmorency",
      "nom": "Montmorency",
      "a": "à Montmorency",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Montmorency (95), rats et souris",
      "description": "Rats et souris à Montmorency : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Montmorency, perchée sur un escarpement au sud de sa forêt, réunit la vieille ville autour de la collégiale, le Mont-Griffard, les Berceaux, le quartier de l’ancienne gare et neuf parcs publics. Murs de propriété, jardins et lisière : lérots, souris et mulots s’invitent à l’automne.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière de la forêt de Montmorency",
          "Combles et caves de la vieille ville",
          "Jardins derrière les murs de propriété",
          "Parcs et châtaigneraie"
      ],
      "proches": [
          "Eaubonne",
          "Deuil-la-Barre",
          "Soisy-sous-Montmorency",
          "Domont"
      ],
      "guides": [
          "lerot-grenier-combles",
          "souris-par-ou-entrent-elles",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La forêt de Montmorency amène-t-elle des rongeurs ?", "a": "À l’automne, lérots, mulots et souris quittent les bois : les maisons de lisière ferment combles, garages et soupiraux."},
        ...FAQ_COMMUNE("à Montmorency"),
      ]
    },
  {
      "slug": "saint-gratien",
      "nom": "Saint-Gratien",
      "a": "à Saint-Gratien",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Saint-Gratien (95), rats et souris",
      "description": "Rats et souris à Saint-Gratien : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Gratien, petite commune très dense, réunit les tours du forum au centre, le grand ensemble des Raguenets au sud des voies et, au nord, des pavillons autour d’un petit lac prolongeant celui d’Enghien. Le rat suit le lac et les sous-sols, la souris les maisons.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Bords du lac",
          "Caves et vide-ordures des tours",
          "Jardins des pavillons du nord",
          "Talus ferroviaires"
      ],
      "proches": [
          "Eaubonne",
          "Sannois",
          "Ermont",
          "Épinay-sur-Seine"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "Le lac amène-t-il des rats à Saint-Gratien ?", "a": "Le surmulot vit au bord de l’eau : les pavillons et immeubles proches du lac gardent caves, regards et composts fermés."},
        ...FAQ_COMMUNE("à Saint-Gratien"),
      ]
    },
  {
      "slug": "eragny-sur-oise",
      "nom": "Éragny-sur-Oise",
      "a": "à Éragny-sur-Oise",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Éragny-sur-Oise (95), rats et souris",
      "description": "Rats et souris à Éragny-sur-Oise : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Éragny-sur-Oise relie un vieux village de fermes au pied du coteau, au bord de l’Oise, à un plateau couvert de quartiers depuis les années 1970 : la Challe, les Dix Arpents, la Butte, le Grillon, les Rayes. Le surmulot suit la rivière, mulots et souris les bois du plateau.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de l’Oise",
          "Caves et granges du Village",
          "Lisière des bois du plateau",
          "Parkings des résidences"
      ],
      "proches": [
          "Saint-Ouen-l’Aumône",
          "Cergy",
          "Pontoise",
          "Conflans-Sainte-Honorine"
      ],
      "guides": [
          "rat-mode-de-vie",
          "trou-dans-le-jardin",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "L’Oise amène-t-elle des rats à Éragny-sur-Oise ?", "a": "Le surmulot vit sur les berges et remonte par les réseaux après les crues : les maisons du Village surveillent caves et regards."},
        ...FAQ_COMMUNE("à Éragny-sur-Oise"),
      ]
    },
  {
      "slug": "soisy-sous-montmorency",
      "nom": "Soisy-sous-Montmorency",
      "a": "à Soisy-sous-Montmorency",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Soisy-sous-Montmorency (95), rats et souris",
      "description": "Rats et souris à Soisy-sous-Montmorency : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Soisy-sous-Montmorency s’étire du lac d’Enghien à la lisière de la forêt : immeubles près de la gare et de l’hippodrome, rues anciennes autour de l’église Saint-Germain, pavillons sur les coteaux, parc du Val-Ombreux. Lérots et mulots descendent des bois, le rat suit les ruisseaux.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière de la forêt de Montmorency",
          "Abords de l’hippodrome",
          "Caves des immeubles",
          "Combles des maisons des coteaux"
      ],
      "proches": [
          "Montmorency",
          "Eaubonne",
          "Saint-Gratien",
          "Andilly"
      ],
      "guides": [
          "lerot-grenier-combles",
          "souris-par-ou-entrent-elles",
          "rat-mode-de-vie"
      ],
      "faq": [
        {"q": "L’hippodrome attire-t-il les rats à Soisy ?", "a": "Écuries, fourrage et grain attirent les rongeurs : les immeubles qui bordent l’hippodrome gardent caves et locaux à poubelles fermés."},
        ...FAQ_COMMUNE("à Soisy-sous-Montmorency"),
      ]
    },
  {
      "slug": "osny",
      "nom": "Osny",
      "a": "à Osny",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Osny (95), rats et souris",
      "description": "Rats et souris à Osny : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Osny, plus vaste commune de l’agglomération de Cergy-Pontoise, garde au nord champs, bois et hameau d’Immarmont, et au sud le vieux village, la gare et les quartiers de la Ravinière, du Vauvarois et du Val de Viosne. Six logements sur dix sont des maisons ; mulots et rats suivent champs et rivière.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière des champs et des bois",
          "Berges de la Viosne",
          "Granges et fermes anciennes",
          "Jardins des lotissements"
      ],
      "proches": [
          "Pontoise",
          "Cergy",
          "Boissy-l’Aillerie",
          "Ennery"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "lerot-grenier-combles",
          "rat-mode-de-vie"
      ],
      "faq": [
        {"q": "Les champs d’Osny amènent-ils des rongeurs ?", "a": "Après les moissons, mulots et souris cherchent un abri : les maisons de lisière ferment garages, soupiraux et passages de tuyaux."},
        ...FAQ_COMMUNE("à Osny"),
      ]
    },
  {
      "slug": "jouy-le-moutier",
      "nom": "Jouy-le-Moutier",
      "a": "à Jouy-le-Moutier",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Jouy-le-Moutier (95), rats et souris",
      "description": "Rats et souris à Jouy-le-Moutier : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Jouy-le-Moutier, sur la rive droite de l’Oise au pied de l’Hautil, réunit un vieux village, quatre hameaux (Vincourt, Glatigny, Jouy-la-Fontaine, Écancourt) et les pavillons de la ville nouvelle. Sept logements sur dix sont des maisons ; le rat suit la rivière, lérots et mulots les bois.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de l’Oise",
          "Jardins clos de murs des hameaux",
          "Lisière des bois de l’Hautil",
          "Vides sanitaires des pavillons"
      ],
      "proches": [
          "Vauréal",
          "Neuville-sur-Oise",
          "Maurecourt",
          "Conflans-Sainte-Honorine"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "lerot-grenier-combles"
      ],
      "faq": [
        {"q": "L’Oise amène-t-elle des rats à Jouy-le-Moutier ?", "a": "Le surmulot vit sur les berges et remonte par les réseaux après les crues : les maisons du bas du village surveillent caves et regards."},
        ...FAQ_COMMUNE("à Jouy-le-Moutier"),
      ]
    },
  {
      "slug": "saint-leu-la-foret",
      "nom": "Saint-Leu-la-Forêt",
      "a": "à Saint-Leu-la-Forêt",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Saint-Leu-la-Forêt (95), rats et souris",
      "description": "Rats et souris à Saint-Leu-la-Forêt : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Leu-la-Forêt monte de la plaine jusqu’à la forêt de Montmorency, qui couvre 146 de ses 526 hectares : centre ancien autour de l’église Saint-Leu-Saint-Gilles et de la gare, sentes entre les jardins, pavillons vers la Châtaigneraie. Lérots et mulots descendent des bois.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière de la forêt de Montmorency",
          "Sentes et jardins",
          "Combles des maisons anciennes",
          "Abords de la gare"
      ],
      "proches": [
          "Taverny",
          "Ermont",
          "Saint-Prix",
          "Le Plessis-Bouchard"
      ],
      "guides": [
          "lerot-grenier-combles",
          "souris-par-ou-entrent-elles",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La forêt amène-t-elle des rongeurs à Saint-Leu-la-Forêt ?", "a": "À l’automne, lérots, mulots et souris quittent les bois : les maisons des hauteurs ferment combles, garages et soupiraux."},
        ...FAQ_COMMUNE("à Saint-Leu-la-Forêt"),
      ]
    },
  {
      "slug": "vaureal",
      "nom": "Vauréal",
      "a": "à Vauréal",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Vauréal (95), rats et souris",
      "description": "Rats et souris à Vauréal : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Vauréal relie un Village de maisons de pierre au bord de l’Oise à neuf quartiers bâtis sur le plateau depuis les années 1980, séparés par des coteaux boisés. Deux logements sur trois sont des maisons ; le rat suit la rivière, mulots et souris les bois.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Berges de l’Oise",
          "Coteaux boisés",
          "Jardins et vides sanitaires du plateau",
          "Caves du Village"
      ],
      "proches": [
          "Cergy",
          "Jouy-le-Moutier",
          "Courdimanche",
          "Neuville-sur-Oise"
      ],
      "guides": [
          "trou-dans-le-jardin",
          "rat-vide-sanitaire",
          "rat-mode-de-vie"
      ],
      "faq": [
        {"q": "Les coteaux boisés amènent-ils des rongeurs à Vauréal ?", "a": "À l’automne, mulots et souris quittent les bois : les maisons voisines ferment garages, soupiraux et passages de tuyaux."},
        ...FAQ_COMMUNE("à Vauréal"),
      ]
    },
  {
      "slug": "domont",
      "nom": "Domont",
      "a": "à Domont",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Domont (95), rats et souris",
      "description": "Rats et souris à Domont : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Domont descend du fort et de la forêt de Montmorency vers la gare et la plaine de France : vieux village autour de l’église du XIIe siècle, petits immeubles des années 1960 et 1970, « nouveaux villages » et lotissements, étangs et parcs. Lérots et mulots descendent des bois.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Lisière de la forêt de Montmorency",
          "Abords des étangs et rus",
          "Caves des immeubles",
          "Jardins des lotissements"
      ],
      "proches": [
          "Montmorency",
          "Saint-Brice-sous-Forêt",
          "Piscop",
          "Ézanville"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "La forêt de Montmorency amène-t-elle des rongeurs à Domont ?", "a": "À l’automne, lérots, mulots et souris quittent les bois pour le Haut Domont : fermer combles, garages et soupiraux."},
        ...FAQ_COMMUNE("à Domont"),
      ]
    },
  {
      "slug": "montmagny",
      "nom": "Montmagny",
      "a": "à Montmagny",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Montmagny (95), rats et souris",
      "description": "Rats et souris à Montmagny : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Montmagny, au pied de la Butte-Pinson creusée autrefois par les carrières de gypse, réunit le vieux village de la rue Carnot, des pavillons, des lotissements et les grands ensembles des Lévriers, des Pintars et des Carrières. Le rat suit les rus et les sous-sols.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Talus de la Butte-Pinson",
          "Caves des grands ensembles",
          "Abords des rus canalisés",
          "Jardins des pavillons"
      ],
      "proches": [
          "Deuil-la-Barre",
          "Sarcelles",
          "Épinay-sur-Seine",
          "Villetaneuse"
      ],
      "guides": [
          "rat-mode-de-vie",
          "rat-dans-les-murs-cloisons",
          "trou-dans-le-jardin"
      ],
      "faq": [
        {"q": "La Butte-Pinson amène-t-elle des rongeurs à Montmagny ?", "a": "Talus et bosquets abritent des terriers : immeubles et maisons voisins gardent soupiraux, caves et composts fermés."},
        ...FAQ_COMMUNE("à Montmagny"),
      ]
    },
  {
      "slug": "saint-brice-sous-foret",
      "nom": "Saint-Brice-sous-Forêt",
      "a": "à Saint-Brice-sous-Forêt",
      "code": "95",
      "departement": "Val-d'Oise",
      "zoneHref": "/zones/val-d-oise",
      "title": "Dératisation à Saint-Brice-sous-Forêt (95), rats et souris",
      "description": "Rats et souris à Saint-Brice-sous-Forêt : postes sécurisés, pièges, recherche et colmatage des accès. Techniciens Certibiocide, devis gratuit, garantie 1 an.",
      "contexte": [
          "Saint-Brice-sous-Forêt, entre la plaine de France et la forêt de Montmorency, garde un centre ancien de demeures de villégiature, des lotissements nés des grands domaines après 1918 et les résidences des Vergers. Mulots et lérots descendent des bois, le rat suit les réseaux.",
          "Nous traitons maisons, immeubles et commerces, avec des postes sécurisés ou un piège sans raticide."
      ],
      "lieux": [
          "Jardins des demeures anciennes",
          "Caves des résidences des Vergers",
          "Lisière de la forêt",
          "Pavillons du Clos du Château"
      ],
      "proches": [
          "Sarcelles",
          "Montmorency",
          "Groslay",
          "Piscop"
      ],
      "guides": [
          "lerot-grenier-combles",
          "trou-dans-le-jardin",
          "souris-par-ou-entrent-elles"
      ],
      "faq": [
        {"q": "La forêt amène-t-elle des rongeurs à Saint-Brice-sous-Forêt ?", "a": "À l’automne, lérots, mulots et souris quittent les bois : les maisons de lisière ferment combles, garages et soupiraux."},
        ...FAQ_COMMUNE("à Saint-Brice-sous-Forêt"),
      ]
    }
  ,...BASES_PETITES_94.map((b) => ({ ...b, faq: [...b.faq, ...FAQ_COMMUNE(b.a)] })),
]

export function getVilleDeratisation(slug: string) {
  return VILLES_DERATISATION.find((v) => v.slug === slug)
}
