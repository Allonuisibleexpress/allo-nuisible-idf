// Cafards à Pontault-Combault (77340) : page écrite le 23/12/2026 pour la ville. Fil conducteur : pavillon ou appartement, deux itinéraires de l’insecte.
// Faits : geo.api.gouv.fr (77373), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/pontault-combault.txt).
// Écartés par prudence : cités nommées de l’après-guerre, origine des habitants, nombre de commerçants, clinique, assainissement (source non reprise ici).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77373', 'Pontault-Combault')
const INSEE = { label: 'Insee, dossier complet, Pontault-Combault (77373) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77373' }
const WIKI_PONTAULT = wiki('Pontault-Combault', 'quartiers, lotissements, Morbras, gare')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un cafard ne se déplace pas de la même manière dans un pavillon du Val du Muguet et dans un trois-pièces au quatrième étage. Le premier monte ou descend, le second passe chez le voisin. À Pontault-Combault, où maisons et appartements se partagent la ville presque à parts égales, nous commençons par retracer cet itinéraire. Le produit vient après.',
  societe: {
    titre: 'Société de désinsectisation à Pontault-Combault (77340) : deux habitats, deux façons de chercher les cafards',
    paras: [
      'La balance vient de pencher. En 2017, l’Insee comptait encore **52,1 % de maisons** à Pontault-Combault ; en 2023, ce sont les **appartements** qui passent devant, avec **51,4 %** des 16 425 logements. Pour les 39 096 habitants, cela ne change rien au quotidien. Pour qui cherche des blattes, la différence est entière : le plan d’un pavillon se lit de bas en haut, celui d’un immeuble se lit aussi à travers les murs.',
      'Notre **société de désinsectisation** arrive donc avec une question avant d’ouvrir la mallette : que partagez-vous, et avec qui ? Une évacuation, une gaine, un local à vélos, un mur de garage ? Une maison mitoyenne et un appartement en bout de couloir ne donnent pas la même réponse. Le **traitement** est ensuite dessiné sur ces passages, et non sur la surface du logement.',
      'Nos techniciens roulent depuis **Saint-Maurice** tous les jours, dimanche inclus, et le tarif reste identique après dix-huit heures. Si vos traces ne sont pas celles d’une blatte, dirigez-vous plutôt vers [souris à Pontault-Combault](/souris/pontault-combault), [fourmis à Pontault-Combault](/fourmis/pontault-combault), [punaises de lit à Pontault-Combault](/punaises-de-lit/pontault-combault) ou [rats à Pontault-Combault](/deratisation/pontault-combault).',
    ],
  },
  chiffres: [
    { valeur: '7 905', texte: 'maisons à Pontault-Combault, contre 8 450 appartements. Deux moitiés de ville qui appellent chacune leur ordre de visite.', source: INSEE },
    { valeur: '41,5 %', texte: 'des résidences principales achevées avant 2021 datent de la période 1971-1990, soit 6 313 logements. L’ancienneté ne dit rien des insectes ; elle nous fait demander si la cuisine et les évacuations ont été refaites.', source: INSEE },
    { valeur: '18 à 50', texte: 'œufs par étui chez la blatte germanique. Une femelle arrivée seule, avec son étui, n’est donc pas vraiment seule.', source: UC_IPM },
    { valeur: '18 à 29 mm', texte: 'pour la blatte orientale, sombre et luisante. Elle nous oriente vers le bas du bâtiment, qu’il s’agisse d’une maison ou d’une résidence.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Du Morbras au Bouquet : cinq secteurs de Pontault-Combault et le trajet probable d’un cafard dans chacun',
    intro: 'Pontault et Combault étaient deux villages avant 1839. Une quinzaine de quartiers les entourent aujourd’hui. Pour chaque secteur, voici le trajet que nous vérifions en premier, puis la question que nous vous posons.',
    zones: [
      {
        nom: 'Le bourg de Pontault, le long du Morbras',
        texte: 'Pontault tirerait son nom d’un **petit pont** sur le ru du **Morbras**, et le lavoir couvert est toujours là, au ras de l’eau. Dans une maison de bourg, nous demandons d’abord où partent les eaux de la cuisine : vers la rue, vers une cour, à travers un mur voisin ? Le ru n’est pas en cause, une blatte n’en sort pas pour entrer chez vous. Un raccord ouvert au fond d’un placard, lui, mérite que l’on se mette à genoux.',
        photo: photoVille('pontault-combault', 'lavoir.jpg', 'Le lavoir couvert au bord du Morbras à Pontault-Combault', 'Le **lavoir du Morbras** : l’eau du ru n’amène pas de cafards, l’eau qui fuit sous un évier les retient.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Pontellois_-_Pontault-Combault_%28FR77%29_-_2023-09-30_-_1.jpg'),
      },
      {
        nom: 'La gare et le Val du Muguet, les premiers lotissements',
        texte: 'Les premières parcelles face à la **gare** ont été vendues à partir de 1904, celles du **Val du Muguet** à partir de 1910, rapporte Wikipédia. Ces rues ont donc grandi maison par maison, chacune avec ses ajouts. Une véranda, une buanderie, une chambre gagnée sur le garage : à chaque extension, un tuyau a pu être prolongé. Nous suivons la ligne d’eau d’un bout à l’autre et nous notons les endroits où elle disparaît derrière une cloison.',
        photo: photoVille('pontault-combault', 'gare.jpg', 'Le bâtiment voyageurs de la gare d’Émerainville-Pontault-Combault', 'La **gare du RER E** : autour d’elle, une maison agrandie se visite en suivant ses tuyaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_%C3%89merainville_Pontault_Combault_-_Pontault-Combault_(FR77)_-_2025-04-10_-_1.jpg'),
      },
      {
        nom: 'Le Bouquet et le Pavé, sur l’ancienne route de Paris',
        texte: 'Le **Pavé de Pontault** borde la grande route historique de Paris ; le **Bouquet** s’est formé entre les deux guerres. Quand un logement touche un commerce, l’itinéraire possible est horizontal : d’une réserve à une cuisine, par le pied d’un mur. Nous posons alors deux pièges face à face, un de chaque côté, à la même date. Celui qui se remplit le premier désigne le côté à traiter, sans qu’il soit besoin de se disputer.',
        photo: photoVille('pontault-combault', 'bouquet.jpg', 'Le carrefour du Bouquet de Pontault sur une photographie ancienne', 'Le **Bouquet de Pontault** autrefois : de part et d’autre d’un mur commun, deux pièges datés valent mieux qu’une accusation.', 'Auteur inconnu', 'CC0', 'https://commons.wikimedia.org/wiki/File:Pontault-Combault_-_Bouquet_de_Pontault.jpg'),
      },
      {
        nom: 'Le centre et l’avenue du Pré-Saint-Martin, en immeuble',
        texte: 'Le long de l’avenue du **Pré-Saint-Martin**, un ensemble collectif a été bâti à la fin des années 1960, au centre de la ville. Dans un immeuble, l’insecte change d’étage sans prendre l’escalier : il suit un tuyau. Nous demandons donc le numéro de l’appartement, puis celui du dessus et du dessous. Si la cuisine et la salle de bains se tournent le dos, la cloison qui les sépare passe en tête de liste.',
        photo: photoVille('pontault-combault', 'vue-2024.jpg', 'Vue aérienne de Pontault-Combault en 2024, quartiers pavillonnaires, zones d’activités et bois', 'La ville **vue du ciel** : des toits de maisons, des toits de résidences, et deux méthodes d’inspection.', 'Matgrt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_Pontault-Combault_%282024%29.jpg'),
      },
      {
        nom: 'Village Anglais, Berchères, Tourelles : les rues de pavillons',
        texte: 'D’après Wikipédia, la ville a surtout grandi par de vastes zones pavillonnaires. Dans une rue de maisons, un cafard de cuisine n’arrive guère en marchant depuis la rue ; il est plutôt porté, dans un carton ou un appareil. Nous cherchons donc le point d’arrivée : où pose-t-on les courses, où déballe-t-on les colis, où dort le vieux micro-ondes ? Du garage à l’évier, il n’y a parfois qu’une porte, et le joint du bas de cette porte se contrôle en dix secondes.',
        photo: photoVille('pontault-combault', 'rue-pavillons.jpg', 'Rue résidentielle bordée de pavillons à portails en fer forgé et de jeunes arbres, à Pontault-Combault', 'Une **rue pavillonnaire** : on regarde d’abord l’endroit où l’on dépose les cartons.', 'AirScott', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pontault-Combault_-_02.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous croisé à Pontault-Combault ? L’espèce révèle déjà la moitié du chemin',
    intro: 'La blatte claire voyage avec nos affaires, la noire remonte plutôt des parties basses. Avant de parler produit, nous regardons donc la couleur, la taille et l’âge de l’insecte. Quatre images suffisent pour vous repérer.',
    items: [
      {
        nom: 'Blatte germanique : la passagère clandestine',
        texte: 'Brun clair, **13 à 16 mm**, deux traits foncés juste derrière la tête. Elle vit à l’intérieur des bâtiments, dans la cuisine, la salle de bains, l’électroménager. En pavillon, sa présence nous fait chercher un objet arrivé récemment. En appartement, nous ajoutons une seconde hypothèse : le logement mitoyen. [Tout savoir sur ce petit cafard clair](/blog/petit-cafard-marron-clair).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : elle arrive dans un objet ou par le mur du voisin, jamais du jardin.' },
      },
      {
        nom: 'Blatte orientale : l’habituée du rez-de-chaussée',
        texte: 'Très foncée, brillante, de démarche lente, incapable de voler. Caves, égouts et canalisations forment son territoire. Dans une maison, regardez la bonde du sous-sol et le pied de la chaudière. En résidence, signalez-la au gestionnaire si vous l’avez vue près des caves : une bête isolée dans un couloir commun vaut déjà un message.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : on la cherche en bas, près des évacuations, avant de regarder la cuisine.' },
      },
      {
        nom: 'Oothèque : le bagage de la femelle',
        texte: 'C’est un étui brun de **6 mm** environ. La germanique le garde accroché à l’abdomen presque jusqu’à l’éclosion, au bout de trente jours à peu près. Voilà pourquoi une seule arrivée suffit à fonder une colonie. L’orientale, elle, dépose le sien près de la nourriture. Pour comparer votre trouvaille, consultez [notre guide des oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : l’étui voyage avec elle, d’une pièce ou d’un logement à l’autre.' },
      },
      {
        nom: 'Jeune blatte : la preuve d’une naissance sur place',
        texte: 'Sombre, sans ailes, longue de **3 mm** environ. Elle n’a pas eu le temps de faire un long trajet : là où l’on en compte plusieurs, la cachette est à portée de main. Dans un appartement, ce détail change la suite. Des jeunes chez vous signifient que le foyer est chez vous, même si l’histoire a pu commencer ailleurs.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : elles indiquent un foyer installé, pas un simple passage.' },
      },
    ],
  },
  local: {
    titre: 'Monter, descendre, traverser : comment les cafards circulent dans une maison ou un immeuble de Pontault-Combault',
    paras: [
      '**Dans une maison, la verticale.** Une même colonne d’eau peut desservir la buanderie, la cuisine et la salle de bains de l’étage. L’insecte s’en sert comme d’une rampe. Avec **4 840 résidences principales de cinq pièces ou plus** (31 % du total, Insee), la ville compte de grands logements où un foyer peut rester discret à un niveau pendant que l’on surveille l’autre. Nous plaçons donc un témoin par étage, à l’aplomb du même tuyau.',
      '**Dans un appartement, l’horizontale.** Votre voisin de palier peut avoir sa cuisine derrière la vôtre, et la cloison laisse parfois passer un fourreau, une évacuation ou une gaine de ventilation. L’erreur classique consiste à traiter chaque logement à son tour, à trois semaines d’intervalle. Les insectes se replient d’un côté puis de l’autre. Une seule date, deux portes ouvertes : c’est cette simplicité qui fait gagner du temps.',
      '**Dans les lotissements anciens, les réseaux arrivés plus tard.** Wikipédia raconte que des quartiers de l’entre-deux-guerres ont été vendus sans raccordement à l’eau, à l’égout ni à l’électricité, et qu’une vraie viabilisation a attendu en général les années 1950. Certaines installations ont donc été ajoutées à des maisons déjà habitées. Nous ne savons pas ce qu’il en reste chez vous. Nous vérifions simplement si un ancien passage est demeuré ouvert, puis nous le signalons.',
      '**Entre les deux, le véhicule le plus banal : nous.** Une cafetière prêtée, un sac à dos posé au vestiaire, une caisse de livres récupérée chez un parent. Près d’un ménage sur trois a emménagé depuis moins de cinq ans à Pontault-Combault, exactement **1 718** depuis moins de deux ans et **3 177** depuis deux à quatre ans. Un déménagement déplace aussi ce qui se cache dans un moteur de réfrigérateur ([d’où viennent les cafards d’un appartement](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Pontault-Combault (77340) : remonter la piste, puis la fermer',
    etapes: [
      { t: 'Vous dessinez, même mal', x: 'Un croquis au dos d’une enveloppe : évier, douche, machine, porte du garage, et une croix là où l’insecte est passé. Photographiez-le avec la bête. Nous situons le problème et annonçons un budget, **dès 120 € TTC pour un T1 ou un T2**, sur devis gratuit pour un pavillon ou un immeuble ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Nous parcourons le trajet à l’envers', x: 'De la croix vers la source. Le technicien ouvre les trappes, glisse une lampe sous les meubles, relève les traces noires et cherche les étuis. En maison, il descend toujours au niveau le plus bas. En appartement, il écoute aussi ce que disent les voisins.' },
      { t: 'Nous traitons les haltes et les couloirs', x: 'Le **gel appât** est posé où les blattes s’arrêtent : charnières, moteurs, angles tièdes. La **vapeur sèche** vide un joint ou un socle. Si le foyer déborde, un technicien **Certibiocide** applique un insecticide ciblé le long du passage, jamais au milieu de la pièce.' },
      { t: 'Nous condamnons la route', x: 'Une fois les pièges redevenus vides, chaque ouverture repérée est rebouchée. Le devis précise s’il y a un contrôle et à quelle date. Vous gardez le croquis complété, une attestation et la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Pontault-Combault (77340) : cinq trajets imaginés pour comprendre',
    cas: [
      { t: 'Trajet type 1 : du garage à la cuisine', x: 'Imaginons un pavillon où le vieux réfrigérateur est descendu au garage après l’achat d’un neuf. Quinze jours plus tard, une blatte claire traverse le carrelage de la cuisine. L’appareil relégué serait notre premier arrêt. Appât dans le bloc moteur, joint de porte changé, piège de chaque côté : la cuisine n’aurait besoin que de surveillance.' },
      { t: 'Trajet type 2 : du quatrième au troisième étage', x: 'Une locataire voit des insectes au plafond de sa cuisine, autour du tuyau. Elle prévient le gestionnaire, qui prend contact avec l’étage supérieur. Les deux appartements seraient visités le même matin. Le foyer se révélerait derrière un lave-vaisselle, un étage plus haut, et la manchette du tuyau serait refermée après contrôle.' },
      { t: 'Trajet type 3 : d’une réserve à un salon', x: 'Prenons un logement accolé à une boutique alimentaire. Les pièges posés dos à dos parlent en cinq nuits : onze captures côté réserve, une côté salon. Le commerçant ferait traiter sa plinthe et déplacer ses cartons ; l’habitant recevrait un traitement léger, limité au mur partagé.' },
      { t: 'Trajet type 4 : du sous-sol à la buanderie', x: 'Un couple trouve deux grosses blattes noires au pied du sèche-linge. L’évacuation de sol n’a pas vu d’eau depuis longtemps et le siphon est à sec. On le remplirait, on traiterait le pourtour, on vérifierait la grille. Aucune raison d’appliquer quoi que ce soit dans les chambres.' },
      { t: 'Trajet type 5 : d’un bureau à la maison', x: 'Un salarié rapporte chaque soir sa boîte à repas dans un sac laissé sous son poste. Des jeunes blattes apparaissent dans le tiroir du bureau, puis une chez lui, dans le placard à sacs. Deux lieux, deux interventions distinctes, et une boîte lavée puis fermée avant de quitter la salle de pause.' },
    ],
  },
  quiPaie: {
    titre: 'Maison louée, copropriété, logement social : à qui revient le traitement des cafards à Pontault-Combault ?',
    paras: [
      'Partons du mur. Ce qui se passe **à l’intérieur** de votre logement concerne vous et, si vous louez, votre bailleur. Ce qui se passe **de l’autre côté**, dans la gaine, la cave ou le local à déchets, concerne l’immeuble. La désinsectisation des parties communes figure parmi les charges qu’un bailleur peut récupérer, indique service-public.fr. En copropriété, c’est le **syndic** qui commande.',
      'Pontault-Combault compte **6 470 ménages locataires**, dont 3 024 en logement HLM loué vide (Insee, 2023). Qu’il s’agisse d’un pavillon ou d’un studio, le texte de référence est le même : l’article 6 de la loi du 6 juillet 1989 impose de remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. La cause exacte peut ensuite être discutée, par exemple si l’entretien courant est en question.',
      'Écrivez vite, datez, joignez vos photos et le relevé des pièges. Demandez un traitement, sans désigner de coupable. Si rien ne bouge, l’**ADIL** vous renseigne gratuitement sur votre situation et le **conciliateur de justice** peut aider les deux parties à trouver un accord ; il ne tranche pas à la place d’un juge. Les **8 953 ménages propriétaires** règlent, eux, les travaux de leur propre logement ([qui paie, cas par cas](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'J’ai un pavillon à Pontault-Combault : le jardin peut-il faire entrer des cafards ?', a: 'Pas des blattes germaniques, qui vivent à l’intérieur des bâtiments. Le jardin peut en revanche vous envoyer des insectes bruns qui leur ressemblent. Une blatte orientale est possible au niveau du sous-sol, près d’une évacuation. Photographiez l’animal avant d’acheter un produit : [les insectes que l’on confond avec les cafards](/blog/insectes-qui-ressemblent-aux-cafards).' },
    { q: 'Mon voisin d’immeuble refuse d’ouvrir sa porte : mon traitement sert-il quand même ?', a: 'Oui, il réduit la colonie chez vous et protège vos provisions. Il sera simplement plus long à consolider. Nous refermons le pourtour des tuyaux de votre côté et laissons des pièges au pied de la cloison. Transmettez le relevé au syndic ou au bailleur : lui seul peut organiser un accès aux autres logements.' },
    { q: 'Combien coûte l’intervention pour une maison de cinq pièces ?', a: 'Le prix figure sur un devis gratuit, car tout dépend des niveaux touchés. Le tarif de **120 € TTC** marque le point de départ pour un T1 ou un T2. Dans une maison, un foyer limité au garage ne demande pas le même travail qu’une présence sur trois étages. Envoyez des photos au 07 68 07 72 19.' },
    { q: 'Le Morbras déborde de végétation derrière chez moi : est-ce un nid à cafards ?', a: 'Non, une berge plantée n’est pas un habitat pour la blatte de cuisine. Vous pouvez y croiser d’autres insectes, dont certains entrent le soir par une fenêtre éclairée. Ce qui compte pour les cafards se trouve à l’intérieur : une fuite, un appareil tiède, des miettes sous un meuble bas.' },
    { q: 'Je vis près de la gare d’Émerainville-Pontault-Combault, dois-je me méfier davantage ?', a: 'Rien ne permet de dire que la gare augmente le risque. Un insecte peut voyager dans un bagage, où que l’on habite. Après un séjour douteux, videz le sac dans la douche, secouez-le et lavez la boîte à repas. Si vous voyez une blatte, cherchez ensuite du côté des appareils, pas du quai.' },
    { q: 'Le syndic peut-il traiter seulement les caves de ma résidence ?', a: 'Oui, si les pièges montrent que les insectes n’en sortent pas. C’est plausible avec la blatte orientale. Avec la germanique, il faut aussi interroger les appartements situés au-dessus. Nous proposons au syndic un relevé sur plusieurs points, puis un périmètre écrit, au lieu d’une pulvérisation de principe dans tout le sous-sol.' },
    { q: 'Ma maison est mitoyenne : les cafards passent-ils par le mur commun ?', a: 'Oui, s’il existe une ouverture, par exemple autour d’un tuyau ou en haut d’une cloison de comble. Un mur plein et jointoyé ne se traverse pas. Nous inspectons votre côté et vous donnons les hauteurs à vérifier de l’autre. Un échange courtois avec le voisin vaut mieux qu’une double couche d’insecticide.' },
    { q: 'Nous transformons le garage en studio : quels points fermer avant les travaux ?', a: 'Repérez toutes les arrivées d’eau et les évacuations, y compris celles qui ne serviront plus. Une sortie abandonnée se bouche, elle ne se cache pas derrière une plaque de plâtre. Demandez une trappe de visite près du futur évier. Si des blattes sont présentes, faites-les traiter avant la pose des cloisons.' },
    { q: 'Peut-on traiter un appartement du centre sans prévenir tout l’immeuble ?', a: 'Oui, un traitement dans votre logement ne réclame pas d’affiche dans le hall. Nous venons sans signe particulier. Nous vous conseillons toutefois de prévenir le gestionnaire quand des traces apparaissent près d’une gaine : si un autre étage est touché, il l’apprendra trop tard par votre silence.' },
    { q: 'Un cafard est sorti du faux plafond de la salle de bains : d’où vient-il ?', a: 'Il suit probablement une gaine technique ou un tuyau, mais une photo et un piège valent mieux qu’une supposition. Nous démontons une dalle ou une grille, nous éclairons, puis nous regardons si des déjections s’accumulent. L’article sur [les cafards de salle de bains](/blog/cafards-salle-de-bain-canalisations) détaille les points d’accès.' },
    { q: 'Dans une maison à étage, faut-il traiter toutes les chambres ?', a: 'Non, pas sans indice. Les blattes cherchent chaleur, eau et nourriture, et une chambre en offre peu, sauf goûter oublié ou distributeur d’eau. Nous posons un piège de contrôle dans la pièce qui vous inquiète. S’il reste vide, aucun produit n’y entre ([cafard dans la chambre, que faire](/blog/cafard-dans-la-chambre)).' },
    { q: 'Quelle différence entre un gel du commerce et le vôtre ?', a: 'La différence principale tient à la pose. Un appât placé à trente centimètres du refuge peut rester intact, même s’il est de bonne qualité. Nous cherchons la cachette, dosons en petits points et contrôlons ce qui a été mangé. Si vous avez déjà essayé, lisez [pourquoi un gel anti-cafard échoue](/blog/gel-anti-cafard-ne-marche-pas).' },
    { q: 'Mes enfants jouent par terre : où placez-vous l’appât ?', a: 'Hors de leur portée : à l’arrière d’un tiroir, dans une charnière haute, sous le moteur d’un appareil, ou dans une boîte fermée. Le gel reste un produit biocide et doit être respecté comme tel. Nous vous montrons chaque point et nous l’inscrivons sur le croquis, afin que personne ne nettoie au mauvais endroit.' },
    { q: 'Combien de cafards une seule femelle peut-elle produire ?', a: 'La descendance d’une femelle germanique peut dépasser **30 000 insectes en un an**, selon l’université de Californie. Il s’agit d’un potentiel théorique, pas de ce que vous trouverez sous l’évier. Il explique pourquoi nous préférons vérifier une alerte modeste plutôt que d’attendre qu’elle devienne évidente.' },
    { q: 'Dois-je laver toute la maison juste après votre passage ?', a: 'Non, ce serait même contre-productif sur les points traités. Lavez la vaisselle, le plan de travail et les sols dégagés. Laissez les charnières, les plinthes marquées et les pièges tranquilles jusqu’à la date convenue. Un grand nettoyage humide des mues et des déjections prendra tout son sens à la fin.' },
    { q: 'Les hôtels de Pontault-Combault peuvent-ils traiter une chambre à la fois ?', a: 'Oui quand le signalement est isolé, en contrôlant aussi les chambres situées sur la même colonne d’eau. La ville compte trois hôtels et 266 chambres, selon l’Insee. Nous convenons avec la direction d’une chambre bloquée, d’un office vérifié et d’une fiche d’intervention, sans immobiliser tout l’établissement.' },
    { q: 'Une brasserie du Pavé a un contrôle dans une semaine : que peut-on faire ?', a: 'Inspecter, traiter les foyers, installer des pièges numérotés et produire les documents. En sept jours, un gel commence à montrer son effet, mais personne ne peut promettre une cuisine sans aucun insecte à date fixe. Le registre prouvera au moins que le problème est connu, traité et suivi.' },
    { q: 'Venez-vous en urgence à Pontault-Combault le dimanche ?', a: 'Oui, nous répondons et intervenons sept jours sur sept, au même tarif. Le créneau dépend des visites déjà engagées et vous est donné au téléphone. Parlez d’**urgence** si des blattes courent en plein jour, si une personne asthmatique dort dans le logement ou si une cuisine professionnelle doit ouvrir.' },
    { q: 'Quelles communes voisines desservez-vous pour les cafards ?', a: 'Côté Val-de-Marne, deux voisines directes ont leur page : [La Queue-en-Brie](/cafards/la-queue-en-brie) et [Le Plessis-Trévise](/cafards/le-plessis-trevise). Pour Roissy-en-Brie, Émerainville, Lésigny ou Ozoir-la-Ferrière, également limitrophes, consultez [cafards en Seine-et-Marne](/cafards/seine-et-marne) ou téléphonez directement.' },
    { q: 'Que faire du cafard que je viens d’attraper ?', a: 'Gardez-le. Un bocal fermé, une étiquette avec la pièce et l’heure, et vous disposez du meilleur indice possible. Si vous l’avez écrasé, une photo des morceaux peut encore suffire. Envoyez-la par WhatsApp : nous vous dirons si l’espèce mérite un traitement ou seulement une surveillance.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_PONTAULT,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Pontault-Combault (77340) : sept repères, pavillon et appartement',
      points: [
        '**Vous habitez une maison** : contrôlez le niveau le plus bas, puis suivez la colonne d’eau.',
        '**Vous habitez un immeuble** : notez l’étage et prévenez les logements accolés.',
        '**L’insecte est clair** : cherchez un appareil ou un carton arrivé récemment.',
        '**L’insecte est noir** : cherchez une évacuation, une cave, un siphon vide.',
        '**Le coût** : dès 120 € TTC pour un T1 ou un T2, devis gratuit au-delà ([détail des tarifs](/tarifs/cafards)).',
        '**Le délai** : sept jours ou davantage avant une baisse nette avec le gel.',
        '**La fin** : passages rebouchés, attestation remise, garantie d’un an.',
      ],
    },
    barometre: 'Aucun organisme ne publie le nombre de logements infestés par les cafards à Pontault-Combault. Nous n’avançons donc aucun taux. Les chiffres de cette page décrivent l’habitat, d’après l’Insee, ou la biologie des blattes, d’après l’université de Californie et deux articles encyclopédiques.',
    interventionNote: 'Le trajet d’une blatte laisse des marques : points noirs, mues, étuis vides. Les photos qui suivent, prises lors de nos chantiers franciliens, vous aideront à les reconnaître. Le déroulé complet se trouve sur la page [cafards et blattes, notre service](/services/cafards-blattes).',
    methodes: {
      titre: 'En pavillon ou en immeuble, quelles méthodes anti-cafards employons-nous à Pontault-Combault ?',
      intro: 'Les outils sont identiques, leur ordre ne l’est pas. Pour chacun, nous indiquons ce qu’il apporte dans une maison et ce qu’il apporte dans un appartement.',
      items: [
        { t: 'Les pièges de repérage', x: 'En maison, un par niveau. En appartement, un par mur partagé. Relevés après quelques nuits, ils transforment une impression en carte. Ils ne remplacent pas le traitement, ils évitent de le poser au hasard.' },
        { t: 'Le gel appât', x: 'La base dans les deux cas. L’université de Californie constate de meilleurs résultats avec les appâts qu’avec les pulvérisations. Comme il agit sans nuage ni odeur forte, il permet de traiter deux logements voisins le même jour sans vider la cage d’escalier.' },
        { t: 'La vapeur sèche', x: 'Précieuse sur un joint de carrelage de buanderie ou sous une cuisinière d’appartement. Elle tue au contact, œufs compris, et ne laisse aucune protection derrière elle. Nous la combinons donc avec un appât.' },
        { t: 'L’insecticide en pulvérisation ciblée', x: 'Réservé aux foyers étendus et aux locaux où un appât ne suffit plus : sous-sol, vide derrière un socle, local à déchets. Le produit suit une fissure, la pièce est ensuite fermée puis aérée.' },
        { t: 'Le rebouchage', x: 'En maison, on ferme le bas : bonde, seuil, traversée de dalle. En immeuble, on ferme le côté : tour de tuyau, fourreau, plinthe. C’est la dernière étape, celle qui empêche de refaire le même trajet.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi des habitants de Pontault-Combault choisiraient notre équipe plutôt qu’un aérosol',
      items: [
        { t: 'On vous explique la piste', x: 'Vous voyez les traces de vos yeux, lampe en main. Un traitement que l’on comprend se respecte mieux.' },
        { t: 'On ne facture pas des mètres carrés vides', x: 'Le devis porte sur les pièces concernées et cite celles qui restent sous simple surveillance.' },
        { t: 'On sait parler aux deux côtés du mur', x: 'Voisin, commerçant, gestionnaire : un relevé chiffré apaise la conversation. Nous le rédigeons sans accuser personne.' },
        { t: 'On est certifiés', x: 'Les produits réservés aux professionnels sont appliqués par des titulaires du **Certibiocide**.' },
        { t: 'On vient quand vous êtes là', x: 'Fin de journée, samedi, dimanche : le tarif ne bouge pas, et vous n’avez pas à poser un congé.' },
        { t: 'On garde la mémoire du chantier', x: 'Croquis, points d’appât, passages bouchés. Un an plus tard, personne ne repart de zéro.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Pontault-Combault : protéger les indices, limiter les déplacements de cafards',
      faire: [
        'Poser un **piège collant** près de l’évier et un autre au niveau le plus bas.',
        'Marquer d’un bout de **ruban** l’endroit où l’insecte a disparu.',
        'Remplir d’eau les **siphons** peu utilisés, au sous-sol comme à l’étage.',
        'Dégager l’accès au **compteur**, au garage et au dessous d’évier.',
        'Demander au **voisin** s’il a vu quelque chose, sans insister.',
      ],
      eviter: [
        'Déménager le **réfrigérateur suspect** d’une pièce à l’autre.',
        'Vider une **bombe** dans la gaine : elle repousserait les insectes chez un voisin.',
        'Laisser les **croquettes** en libre-service toute la nuit.',
        'Boucher un **trou habité** avant le traitement.',
        'Prêter un **appareil de cuisine** pendant l’infestation.',
      ],
      note: 'Vous hésitez encore entre plusieurs explications ? Le guide [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions) passe en revue les origines possibles.',
    },
    tarifsIntro: 'Le prix suit le chemin parcouru par les blattes. Un seul foyer dans un deux-pièces, c’est la formule de départ. Une présence sur deux niveaux, un sous-sol encombré ou plusieurs appartements superposés demandent davantage de points et de contrôles. Le devis est gratuit, daté, et vous le lisez avant que nous posions quoi que ce soit.',
    garantie: {
      titre: 'Un an de garantie : ce que cela veut dire dans une maison et dans un immeuble de Pontault-Combault',
      paras: [
        'Pendant **douze mois**, la réapparition de blattes dans la zone traitée nous fait revenir au croquis. En maison, nous regardons si le passage d’origine s’est rouvert. En appartement, nous comparons avec la situation des logements accolés. Selon le constat, nous complétons l’appât ou nous reprenons le traitement du foyer concerné.',
        'Prévenez-nous si vous installez une nouvelle cuisine, si un appartement mitoyen se vide ou si une fuite est réparée. Ces événements ouvrent parfois une route qui n’existait pas. Une photo du chantier, envoyée avant que l’artisan ne referme, vaut mieux qu’une longue recherche six mois après.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et bureaux de Pontault-Combault : couper la route des cafards entre livraison et cuisine',
      intro: 'La zone de Pontillault, le Pavé, le centre : on y stocke, on y sert, on y déjeune. Pour les exploitants alimentaires, le règlement (CE) 852/2004 exige des procédures de lutte contre les nuisibles. Pour les autres, un minimum d’organisation évite déjà bien des ennuis.',
      items: [
        { t: 'Restaurants et boulangeries', x: 'Pièges numérotés du quai de livraison au passe-plat, relevé écrit, traitement hors service. Le dossier s’appuie sur un [plan de lutte contre les nuisibles](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Hôtels', x: 'Local à bagages, office, chambres d’une même colonne. Le personnel d’étage reçoit une consigne simple : photographier, noter l’heure, ne rien pulvériser.' },
        { t: 'Bureaux et entrepôts', x: 'Salle de pause, distributeurs, vestiaires. Nous vérifions les casiers où dorment les repas et le dessous des machines qui chauffent.' },
        { t: 'Ehpad, foyers et résidences', x: 'Cuisine collective et chambres suivent deux calendriers séparés. La méthode est fixée avec la direction, en tenant compte des personnes sensibles.' },
      ],
    },
    prevention: {
      titre: 'Cinq barrières durables contre le retour des cafards dans les logements de Pontault-Combault',
      items: [
        { t: 'La barrière du seuil', x: 'Un joint brosse sous la porte qui relie garage et cuisine. Peu coûteux, posé en une matinée, et utile contre d’autres visiteurs.' },
        { t: 'La barrière d’eau', x: 'Un verre d’eau chaque mois dans les bondes de sol et les lavabos d’appoint. Un siphon plein sépare le réseau de votre pièce.' },
        { t: 'La barrière du carton', x: 'Les colis s’ouvrent près de l’entrée, le contenu est rangé, l’emballage part au recyclage dans la foulée.' },
        { t: 'La barrière du tuyau', x: 'Regardez chaque traversée de mur sous l’évier. Si vous pouvez y glisser un crayon, demandez une réparation.' },
        { t: 'La barrière du dialogue', x: 'En résidence, un tableau d’affichage ou un groupe de messages permet de signaler une blatte sans gêne, avant qu’elle ait changé d’étage.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Pontault-Combault (77340) : quand il faut bloquer la route le soir venu',
      paras: [
        'Des blattes en pleine lumière, une chambre de bébé attenante à la cuisine, un service prévu à midi : dans ces cas, commencez par isoler. Porte fermée, serviette roulée au bas, aliments au réfrigérateur, sac-poubelle dehors. Ne pulvérisez rien. Un foyer dérangé se divise, et vous auriez deux adresses au lieu d’une.',
        'Appelez le **07 68 07 72 19**, y compris le week-end. Dites si vous êtes en maison ou en appartement, à quel niveau, et depuis quand. L’**exterminateur** qui prend la route saura par où commencer. La première visite rend la pièce sensible utilisable ; le traitement de fond et les rebouchages suivent un calendrier écrit.',
      ],
    },
    mairieNote: 'L’hôtel de ville, installé dans le château de Combault, n’assure pas le traitement des cafards chez les particuliers. Adressez-vous au **bailleur** pour un logement loué, au **syndic** pour une gaine ou une cave commune. Si un logement loué se dégrade gravement et que vos courriers restent sans effet, un signalement aux services de la commune est possible.',
  },
}

export default fiche
