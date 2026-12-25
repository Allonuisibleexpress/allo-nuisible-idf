// Mites à Paris 2e (25/12/2026). Angle : les étiquettes ; composition, entretien, ingrédients, date, ce que le vêtement et le paquet disent déjà.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-2.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75102', 'Paris 2e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: '« 80 % laine » sur un col, « fruits à coque » sur un sachet : l’étiquette annonce ce qu’une larve viendra chercher. Du Sentier à la rue Montorgueil, nous partons de ce que vous possédez pour localiser les mites, choisir un traitement que la matière supporte et débarrasser l’étagère ou le portant.',
  societe: {
    titre: 'Société de désinsectisation à Paris 2e (75002) : les mites lisent vos étiquettes avant vous',
    paras: [
      'Retournez un pull, puis un paquet de muesli. Sur le premier, une composition ; sur le second, une liste d’ingrédients. Ces deux lignes de petits caractères valent mieux qu’un long interrogatoire. **Laine, soie, plume, fourrure, cuir** : la mite des vêtements peut s’y intéresser. **Farine, noix, cacao, fruits secs** : c’est le rayon de la mite alimentaire. Un placard rempli de coton et de conserves ne nourrit ni l’une ni l’autre.',
      'Voilà comment travaille notre **société de désinsectisation** dans le 2e : nous dressons d’abord la carte de ce qui est comestible pour une larve, car le papillon, lui, ne mange pas vos affaires. Le reste du logement sort de l’enquête. Cette méthode fait gagner du temps dans l’arrondissement qui abrite le **Sentier**, longtemps quartier du textile, et la **rue Montorgueil**, avec ses primeurs, ses fromagers et ses boulangeries.',
      'Il s’agit du plus petit arrondissement de Paris : 99 hectares pour **19 847 habitants** (Insee). Nos techniciens titulaires du **Certibiocide** s’y rendent depuis Saint-Maurice, y compris le samedi, le dimanche et en soirée, au même tarif. Une bête plate et rapide derrière le réfrigérateur ne figure sur aucune de nos étiquettes ; elle relève de la page [cafards à Paris 2e](/cafards/paris-2).',
    ],
  },
  chiffres: [
    { valeur: '99 hectares', texte: 'la superficie du 2e, la plus faible de Paris. Ateliers, tables et appartements y vivent les uns sur les autres.', source: wiki('2e arrondissement de Paris', 'superficie, passages, Sentier, Bourse') },
    { valeur: '19 847', texte: 'personnes y résident, à raison de 20 015 au km². Une penderie et une réserve de boutique peuvent n’être séparées que par un plancher.', source: GEO },
    { valeur: '40 à 50 œufs', texte: 'pour une femelle de mite des vêtements, déposés sur une matière que les larves sauront manger. L’étiquette du tissu dit laquelle.', source: UKY_609 },
    { valeur: '−18 °C, 4 jours', texte: 'le réglage de congélateur conseillé pour un petit sac de graines. Une consigne aussi simple à retenir qu’un mode d’emploi.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Paris 2e : du Sentier à la Bourse, que dit l’étiquette ?',
    intro: 'Gaillon, Vivienne, Mail, Bonne-Nouvelle : quatre quartiers officiels, tous proches les uns des autres. Nous avons retenu cinq lieux, et pour chacun l’étiquette que nous demandons à voir en premier.',
    zones: [
      {
        nom: 'Le Sentier et la rue d’Aboukir : la composition du rouleau',
        texte: 'Autour de la **place du Caire** et de la rue d’Aboukir, le Sentier a longtemps vécu du textile. Dans un atelier ou un ancien entrepôt transformé en logement, des coupes de tissu peuvent encore dormir sur une étagère. Synthétique ou coton, passez votre chemin. **Laine, soie ou feutre**, déroulez jusqu’au tube : les larves de la mite des vêtements fuient la lumière et cherchent les parties que personne ne regarde.',
        photo: photoVille('paris-2', 'rue-d-aboukir.jpg', 'La rue d’Aboukir sur une photographie ancienne en couleurs', 'La **rue d’Aboukir** autrefois : dans le quartier du textile, une coupe de laine oubliée reste un repas possible pour les mites.', 'Stéphane Passet', 'CC0', 'https://commons.wikimedia.org/wiki/File:La_rue_d%27Aboukir,_vue_depuis_la_place_du_Caire_-_A7469.jpg'),
      },
      {
        nom: 'La rue Montorgueil : la liste des ingrédients',
        texte: 'Piétonne et gourmande, la **rue Montorgueil** aligne boulangeries, primeurs et restaurants. Si vous achetez en vrac, le sachet de papier rentre à la maison sans nom ni date : c’est justement l’étiquette absente qui pose problème. Notez au crayon la **nature du produit et le jour d’achat**, puis versez-le dans un bocal. Le jour où un papillon apparaît, vous saurez quel contenant ouvrir en premier, au lieu de tout mettre à la poubelle.',
        photo: photoVille('paris-2', 'rue-montorgueil.jpg', 'Terrasses et façades anciennes de la rue Montorgueil', 'La **rue Montorgueil** : un sachet de vrac sans étiquette se date et se transvase, sinon la mite alimentaire y passe inaperçue.', 'Jean-Christophe Benoist', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_-_Rue_Montorgueil.JPG'),
      },
      {
        nom: 'Le passage des Panoramas : le bordereau de livraison',
        texte: 'Ouvert en **1799**, ce passage couvert mêle restaurants et boutiques sous une même verrière. Pour un exploitant, l’étiquette utile est celle du **carton livré** : numéro de lot, date, fournisseur. Si une pyrale sort d’un sac de riz ou de farine, cette ligne permet de retrouver les autres sacs arrivés avec lui. Nous la relevons au cours de la visite, pour isoler un lot plutôt qu’une réserve entière.',
        photo: photoVille('paris-2', 'passage-des-panoramas.jpg', 'Vitrines et tables de restaurant sous la verrière du passage des Panoramas', 'Le **passage des Panoramas** : dans une réserve de restaurant, le numéro de lot aide à cerner les mites alimentaires.', 'Nicolas Vigier', 'CC0', 'https://commons.wikimedia.org/wiki/File:Passage_des_Panoramas_01.jpg'),
      },
      {
        nom: 'La galerie Vivienne : le symbole de lavage',
        texte: 'La **galerie Vivienne**, créée en 1823, et les immeubles voisins de la place des Victoires invitent aux belles matières. Sur un châle ou une veste, l’étiquette d’**entretien** compte alors autant que la composition. Elle indique si la pièce accepte un lavage chaud, un pressing ou rien de tout cela. Dans le dernier cas, il reste le froid. Aucune étoffe n’est traitée au hasard, et aucune ne reçoit d’insecticide.',
        photo: photoVille('paris-2', 'galerie-vivienne.jpg', 'Les arcades, la verrière et le sol en mosaïque de la galerie Vivienne', 'La **galerie Vivienne** : pour un châle mité, le symbole d’entretien décide entre lavage, pressing et froid.', 'Benh Lieu Song', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Galerie_Vivienne,_12_March_2015.jpg'),
      },
      {
        nom: 'La Bourse et Gaillon : la fiche technique du sol',
        texte: 'Autour du **palais Brongniart** et vers l’Opéra dominent les bureaux, les banques et les immeubles haussmanniens. Leur étiquette à eux se trouve dans un dossier : la **fiche de la moquette**. Si elle mentionne de la laine, les plinthes et le dessous des armoires méritent un contrôle. Si le revêtement est synthétique, un papillon doré vient d’ailleurs, d’un fauteuil garni, d’un rideau doublé ou du vestiaire.',
        photo: photoVille('paris-2', 'palais-brongniart.jpg', 'La façade à colonnes du palais Brongniart, ancienne Bourse', 'Le **palais Brongniart** : dans un bureau, savoir si la moquette contient de la laine oriente la recherche des mites.', 'Arthur Weidmann', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palais_Brongniart_Facade.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Paris 2e : la fiche d’identité de chaque mite',
    intro: 'Les insectes n’ont pas d’étiquette, alors nous vous en proposons une. Si le vôtre ne correspond pas, prenez-le en photo et demandez-nous : la réponse est gratuite.',
    items: [
      {
        nom: 'Fiche 1 : pyrale des fruits secs, la mite alimentaire',
        texte: '**Signe distinctif** : une aile claire au départ, couleur de cuivre à l’arrivée. **Régime de la larve** : farines, graines, fruits secs, pâtes, cacao, café, thé. **Descendance** : 100 à 300 œufs par femelle. **Condition** : une pièce autour de 20 °C pour que le papillon éclose, autrement dit n’importe quelle cuisine chauffée, en toute saison.',
        photo: { ...PH_PYRALE, legende: '**Fiche 1** : la pyrale des fruits secs, ou mite alimentaire, et ses ailes de deux couleurs.' },
      },
      {
        nom: 'Fiche 1 bis : la même, périmée',
        texte: 'Un exemplaire sec au bord d’une étagère se lit encore très bien. **État** : sèche et ternie. **Repère** : la ligne entre la zone claire et la zone sombre. **Valeur** : elle confirme un passage, pas une date. Regardez donc tout autour la présence d’une larve blanc sale à rosée ou d’un fil dans un paquet, qui sont, eux, d’actualité.',
        photo: { ...PH_PLODIA, legende: '**Fiche 1 bis** : une mite alimentaire morte, trouvée à sec, dont les deux couleurs restent lisibles.' },
      },
      {
        nom: 'Fiche 2 : Tineola, la mite des vêtements',
        texte: '**Taille** : 7 à 10 mm. **Teinte** : un doré uniforme. **Caractère** : fuyant, elle préfère le dessous d’un ourlet à la lumière d’une lampe. **Repas** : aucun pour l’adulte, des fibres animales pour les larves. **Température idéale de ces dernières** : autour de 28 °C. Un placard longé par un tuyau de chauffage lui va donc à merveille.',
        photo: { ...PH_TINEOLA, legende: '**Fiche 2** : la mite des vêtements, d’un doré uni, qui se réfugie sous les ourlets.' },
      },
      {
        nom: 'Fiche 3 : le dégât, à lire comme un code',
        texte: '**Trou net** au col ou le long d’une couture, **soie** en tube ou en plaque, **grains** de même teinte que l’étoffe : le code de la mite est complet. **Trou sans soie, avec des peaux velues** : c’est celui de l’anthrène. **Trou dans un coton** : aucun des deux insectes n’est le suspect principal, car leurs larves recherchent les fibres d’origine animale.',
        photo: { ...PH_DEGATS, legende: '**Fiche 3** : une laine attaquée, avec fibres rongées et petits grains de la couleur du tissu.' },
      },
    ],
  },
  local: {
    titre: 'Textile et bonnes tables : pourquoi le 2e arrondissement connaît les deux mites',
    paras: [
      'Étoffes et cuisines se côtoient ici sur 99 hectares. Le passé textile du **Sentier** n’attire pas les insectes par magie, mais il a laissé des ateliers, des cartons et des immeubles à cours étroites où un reste de lainage peut attendre longtemps. À quelques rues, les métiers de bouche reçoivent des sacs de farine et des fruits secs. Deux activités, deux insectes, un même code postal.',
      'Dans un appartement, l’erreur classique consiste à se fier au **prix** de l’objet. La mite ne connaît que la matière. Une écharpe de laine à quelques sous l’intéresse autant qu’un manteau de créateur, et un reste de semoule autant qu’un cacao d’exception. Pour savoir ce qui est exposé, on ne trie donc pas par valeur mais par composition. L’exercice est vite fait et rend le traitement bien plus précis.',
      'L’étiquette a toutefois ses silences. Une **date** de durabilité lointaine parle de qualité, pas d’insectes : un paquet infesté peut être loin de sa limite. Un vêtement dont on a coupé l’étiquette ne dit plus rien, une doublure ou un rembourrage peut être omis. Quand un doute subsiste, nous examinons l’objet comme s’il était comestible. C’est aussi le cas des chapeaux, des instruments garnis de feutre et des coussins de plumes.',
      'Reste l’immeuble. À plus de **20 000 habitants au km²**, une mite alimentaire n’a pas loin à voler entre deux cuisines, et une réserve en rez-de-chaussée peut se trouver sous une chambre. Si votre propre inventaire ne donne rien, étendez la question à la cave, au palier, au commerce du bas. Deux foyers voisins appellent un traitement concerté, sans quoi le premier repeuple le second.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Paris 2e (75002) : le mode d’emploi en quatre étapes',
    etapes: [
      { t: 'Étape 1 : l’inventaire à distance', x: 'Vous photographiez l’insecte, le dégât et, si possible, les étiquettes des articles touchés. Nous identifions l’espèce et fixons le prix : **120 € TTC au départ, pour une pièce**. Atelier, restaurant ou logement complet reçoivent un devis gratuit ([nos tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Étape 2 : le contrôle sur place', x: 'Le technicien passe en revue ce qui est comestible pour les larves, de l’étagère du haut au carton du bas, et laisse le reste tranquille. Tout article porteur de soie, de grains ou de larves est mis à part. À la fin, le foyer a un nom : tel sac, telle coupe, tel tapis.' },
      { t: 'Étape 3 : l’action, matière par matière', x: 'Bois et stratifié : **aspiration** puis **vapeur sèche**. Laine fine et soie : **froid**, ou pressing si l’étiquette l’indique. Fentes et plinthes : **insecticide** posé avec précision quand il se justifie. Aliments, habits et literie n’en reçoivent jamais.' },
      { t: 'Étape 4 : le contrôle qualité', x: 'Un **piège à phéromones** daté permet de compter les mâles qui restent. Vous gardez une fiche de consignes et, si vous en avez besoin, une attestation. La **garantie** court sur un an, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 2e (75002) : cinq étiquettes, cinq situations types',
    cas: [
      { t: '« Pure laine vierge », coupes d’atelier', x: 'Situation type au Sentier : une créatrice retrouve des coupons percés sur la tranche. Les tissus synthétiques du même rayonnage sont hors de cause. Nous sortons les lainages un par un, emballons les sains, mettons les autres au froid ou au rebut, puis traitons l’étagère vide, ses équerres et le mur derrière.' },
      { t: '« Mélange de graines », sac entamé', x: 'Imaginons une cuisine de la rue Montorgueil où les papillons se succèdent. La farine est saine, les pâtes aussi. Le coupable est un sachet de graines à pain, refermé par une pince. Il quitte l’appartement, les rayonnages sont aspirés, et les cocons cachés sous la planche du dessus partent avec le sac de l’aspirateur.' },
      { t: '« Garnissage plumes », coussins de salon', x: 'Dans ce cas, aucun vêtement n’est touché et l’occupant ne comprend pas. Or les plumes conviennent aux larves. Une housse un peu décousue leur ouvre la porte. Nous contrôlons les coussins, le canapé et le tapis dessous. Les garnissages trop atteints sont jetés, le reste passe par le nettoyage que permet la notice.' },
      { t: '« Lot n°… », réserve d’un restaurant', x: 'Un chef remarque des larves sur un sac de riz, dans un passage couvert. Les sacs du même lot sont regroupés et ouverts, les autres surélevés et examinés. Pendant la fermeture, nous traitons fentes et étagères sans approcher les denrées. La fiche remise mentionne ce qui a été isolé, à joindre au dossier d’hygiène.' },
      { t: '« Nettoyage à sec uniquement », robe du soir', x: 'Supposons une robe en soie marquée d’un trou, rangée dans sa housse depuis une cérémonie. L’eau et la vapeur sont exclues par le symbole cousu dans la doublure. Le pressing traite la robe ; nous, la penderie. Remettre une pièce propre dans un placard non traité reviendrait à la servir une seconde fois.' },
    ],
  },
  quiPaie: {
    titre: 'Facture d’un traitement anti-mites à Paris 2e : à quel nom ?',
    paras: [
      '**Au vôtre**, si les larves se nourrissaient de vos biens : un tapis, un pull, un paquet de céréales. L’entretien courant et l’usage du logement sont en cause, le propriétaire n’a pas à y prendre part. Un traitement limité à une pièce règle le problème pour peu qu’il soit demandé tôt.',
      '**À celui du bailleur**, si l’infestation figurait déjà dans les lieux. La loi du 6 juillet 1989 prévoit, à son article 6, la remise d’un logement décent et exempt d’espèces nuisibles et parasites ; service-public.fr rappelle la même exigence. Une moquette de laine fournie avec l’appartement et déjà rongée, des placards livrés avec leurs cocons : signalez-le par écrit, photos à l’appui, dès que vous vous en apercevez.',
      '**À celui de la copropriété ou d’un commerçant**, si la source se situe dans une cave commune, une gaine ou une réserve en pied d’immeuble. Dans un passage couvert où restaurants et boutiques se touchent, le syndic a intérêt à réunir tout le monde. La part concernant les parties communes peut entrer dans les charges récupérables. Pour préparer vos échanges : [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour des mites à Paris 2e ?', a: 'Le tarif débute à **120 € TTC**, pour une cuisine ou une penderie. Un atelier du Sentier, un restaurant ou plusieurs pièces donnent lieu à un devis gratuit. La valeur de vos vêtements n’entre pas en compte, seules comptent la surface et la quantité à contrôler ([page tarifs](/tarifs/mites)).' },
    { q: 'Quelles matières textiles les mites attaquent-elles vraiment ?', a: 'La laine, la soie, la fourrure, les plumes, le feutre et le cuir. Dès que l’une d’elles figure dans la composition, même en mélange, nous examinons l’article. Le coton, le lin et les fibres synthétiques seuls ne sont pas leur cible.' },
    { q: 'Mon atelier du Sentier stocke des tissus : comment limiter le risque de mites ?', a: 'Classez les rouleaux par composition et regroupez les lainages. Ils se conservent emballés, décollés du sol, et se déroulent de temps à autre. Un carton de chutes de laine oublié vaut un garde-manger. À la moindre larve, isolez le rayonnage et appelez-nous avant de déplacer quoi que ce soit.' },
    { q: 'Mon passage couvert a des restaurants et des boutiques : les mites vont-elles de l’un à l’autre ?', a: 'La mite alimentaire vole et peut franchir une porte ou une gaine. Celle des vêtements se propage plutôt avec un article infesté. Dans les deux cas, prévenir le syndic et les voisins immédiats est utile. Une inspection commune localise le foyer, un traitement isolé risque de le manquer.' },
    { q: 'La date limite d’un paquet dit-elle s’il contient des mites ?', a: 'Non. Un paquet récent peut avoir été contaminé avant l’achat, un vieux paquet bien clos peut rester sain. Fiez-vous à ce que vous voyez : fils, grumeaux, petites larves. La date sert à autre chose, consommer d’abord ce qui est ancien, et cela limite les oublis.' },
    { q: 'Un pull en acrylique et laine mélangés risque-t-il des trous ?', a: 'La part de laine suffit à le rendre intéressant pour une larve, surtout s’il a été porté : la transpiration attire. Lavez-le selon la notice avant de le remiser. Un vêtement que l’on met chaque semaine est rarement atteint, c’est l’oublié du fond qui paie.' },
    { q: 'Que faire d’un vêtement dont l’étiquette a été coupée ?', a: 'Traitez-le comme une pièce fragile. En l’absence de consigne, ni machine à chaud ni vapeur directe ; le froid sous emballage étanche est l’option la plus mesurée, ou l’avis d’un pressing. Montrez-nous l’article en photo : l’aspect du dégât suffit parfois à reconnaître une fibre animale.' },
    { q: 'J’achète en vrac rue Montorgueil : comment étiqueter mes bocaux ?', a: 'Un ruban de papier avec le nom du produit et la date d’achat. Vous saurez lequel finir en premier et lequel suspecter. Le contenant compte plus que l’écriture : **verre ou boîte rigide à joint**, car une larve vient à bout d’un sachet fin.' },
    { q: 'Quels aliments d’épicerie sont concernés par la mite alimentaire ?', a: 'Farines, semoule, riz, pâtes, céréales, légumes secs, fruits secs, noix, chocolat, café, thé, épices, lait en poudre. Les croquettes et les graines pour oiseaux aussi. Les **farines grossières** ont sa préférence. Même une composition d’épis séchés peut servir de repas.' },
    { q: 'Comment reconnaître un paquet contaminé au moment de l’acheter ?', a: 'Regardez à travers la partie transparente : des grains collés ou un voile sur la paroi sont mauvais signe. Le carton opaque, lui, ne dit rien. Ouvrez donc à la maison, au-dessus d’un plan de travail clair, et transvasez dans la foulée. Un article douteux se rapporte ou se jette.' },
    { q: 'Les symboles de lavage permettent-ils de tuer les larves ?', a: 'Si l’étiquette autorise un **lavage à chaud** ou le sèche-linge, oui, c’est une bonne voie. Un cycle froid et court ne donne pas la même assurance. « Nettoyage à sec » convient également. Quand tout est barré, reste le congélateur : deux semaines au moins, entre −18 et −20 °C.' },
    { q: 'La moquette de nos bureaux près de la Bourse contient de la laine : faut-il la changer ?', a: 'Pas forcément. Une zone atteinte sous une armoire se traite par aspiration et vapeur, si la pose le permet, avec une finition en bord de plinthe. Le remplacement se discute quand le support est rongé sur une grande surface. Nous vous donnons un avis après examen, sans vendre de revêtement.' },
    { q: 'Faut-il jeter un manteau troué par les mites ?', a: 'Un trou n’interdit pas de le garder. Débarrassé des larves par pressing ou par le froid, il peut être repris par un retoucheur. En revanche, laisser un manteau atteint au milieu des autres pendant que l’on hésite est la pire des solutions. Mettez-le sous sac dès maintenant.' },
    { q: 'Que valent les mentions « antimites » sur les sachets et les blocs de cèdre ?', a: 'Elles promettent une odeur, pas une élimination. L’université du Kentucky juge le cèdre rarement efficace, et un sachet ne détruit pas des larves en place. Si une vieille boîte indique « paradichlorobenzène », ne l’utilisez pas : l’Union européenne a banni cet usage biocide depuis 2008.' },
    { q: 'Votre insecticide laisse-t-il une trace sur les tissus ?', a: 'Non, puisqu’il n’y va pas. Le technicien l’applique dans les fissures et derrière les meubles, une fois les vêtements retirés. Il vous indique le délai avant de réutiliser la pièce. Peu de produit, posé au bon endroit : c’est tout l’intérêt d’un traitement professionnel.' },
    { q: 'Je trouve des boutons sur ma peau et des mites dans mon placard : est-ce lié ?', a: 'Pas par des piqûres, car aucune de ces mites ne pique. Une réaction allergique à la mite des vêtements reste possible, parlez-en à un médecin. Vérifiez aussi le lit : notre page [punaises de lit à Paris 2e](/punaises-de-lit/paris-2) décrit les traces à rechercher.' },
    { q: 'Peut-on manger ce qui reste d’un paquet infesté, une fois trié ?', a: 'Nous le déconseillons. Soie, mues et crottes ne se retirent pas toutes à la main. Aucune maladie connue n’est transmise par la mite alimentaire, mais l’aliment est souillé. Jetez-le hors du logement, dans un sac noué, et gardez l’emballage en photo pour connaître le lot.' },
    { q: 'Combien de temps s’écoule entre la ponte et le papillon ?', a: 'Pour la mite alimentaire, de **30 à 300 jours**, avec un cycle typique de 50 ; l’université du Kentucky parle même de 25 jours dans de bonnes conditions. Pour la mite des vêtements, d’un mois à deux ans. D’où l’utilité de surveiller bien après le traitement.' },
    { q: 'Quels arrondissements voisins du 2e couvrez-vous pour les mites ?', a: 'Tous les quatre : [mites à Paris 1er](/mites/paris-1), [mites à Paris 3e](/mites/paris-3), [mites à Paris 9e](/mites/paris-9) et [mites à Paris 10e](/mites/paris-10). La liste complète des villes desservies se trouve sur la page [désinsectisation des mites](/services/mites).' },
    { q: 'Comment réserver un passage dans le 2e ?', a: 'Envoyez l’insecte, l’étiquette et la pièce en photo sur WhatsApp, ou téléphonez au **07 68 07 72 19**. Dites si la rue est piétonne et s’il faut un code ou un gardien. Le devis est gratuit et vous choisissez l’horaire, commerces compris.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('2e arrondissement de Paris', 'superficie, passages, Sentier, Bourse'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    REG_852,
    WIKI_PDB,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 2e (75002) : la notice en sept lignes',
      points: [
        '**Contient de la laine, de la soie, des plumes ?** Exposé à la mite des vêtements.',
        '**Contient des graines, de la farine, du cacao ?** Exposé à la mite alimentaire.',
        '**À conserver** dans un bocal fermé ou, pour un lainage, propre et sous housse.',
        '**À ne pas pulvériser** : ni aliments, ni vêtements, ni literie.',
        '**Entretien d’un textile atteint** : lavage chaud, pressing ou froid selon le symbole.',
        '**Prix** : traitement d’une pièce dès 120 € TTC, reste sur devis gratuit ([détail](/tarifs/mites)).',
        '**Service après-vente** : garantie un an, **urgence** prise en charge 7j/7.',
      ],
    },
    barometre: 'Les durées, tailles et températures citées ici sont référencées en fin de page. Pour compléter votre lecture : [mites de penderie, origine et prévention](/blog/mites-vetements-origine-traitement-prevention), ou [ce qui sépare les deux espèces](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Aucune de nos fiches ne colle à votre insecte ? Parcourez [le trombinoscope des nuisibles](/identifier-nuisible) : quelques images suffisent pour écarter les fausses pistes.',
    methodes: {
      titre: 'Élimination des mites à Paris 2e : la bonne méthode selon la matière',
      intro: 'Un traitement réussi respecte le support autant qu’il atteint la larve. Voici nos cinq outils, classés par ce qu’ils savent traiter.',
      items: [
        { t: 'Bois, métal, stratifié', x: '**Aspirer**, voilà la première consigne : glissières, crémaillères, dessous de planches. L’opération retire les cocons sans rien mouiller et prépare tout ce qui suit.' },
        { t: 'Tapis, carrelage, tissus robustes', x: '**Vapeur sèche**, après essai sur une zone cachée. Elle agit par la chaleur, sans produit, au moment où elle passe ; elle ne protège pas pour la suite.' },
        { t: 'Soie, fourrure, feutre', x: '**Froid** prolongé, article emballé, sac refermé avec soin. Aucune fibre n’est frottée ni chauffée. Prévoyez deux semaines sans la pièce concernée.' },
        { t: 'Fissures et arrière des meubles', x: '**Insecticide professionnel**, en application étroite, par un technicien Certibiocide. Il vise les larves dispersées que l’on ne peut atteindre autrement.' },
        { t: 'Air de la pièce', x: '**Piège à phéromones**, réservé à la surveillance. Il renseigne sur la présence de mâles d’une espèce donnée. Le confondre avec un remède fait perdre des semaines.' },
      ],
    },
    pourquoi: {
      titre: 'Mites dans le 2e : ce qui est écrit sur notre propre étiquette',
      items: [
        { t: 'Composition de l’équipe', x: 'Des techniciens certifiés Certibiocide, habitués aux ateliers, aux réserves et aux appartements anciens.' },
        { t: 'Mode d’action', x: 'Trouver ce que mangent les larves, le retirer, puis assainir ce qui l’entourait. Dans cet ordre, jamais l’inverse.' },
        { t: 'Prix affiché', x: 'Pour une pièce, 120 € TTC au départ, confirmé après photos. Les soirées et les dimanches sont facturés comme un mardi.' },
        { t: 'Précautions d’emploi', x: 'Essai préalable sur les matières délicates, produit limité aux fentes, consignes claires pour les enfants et les animaux.' },
        { t: 'Emballage discret', x: 'Une voiture sans marquage est possible si vous nous le demandez, y compris pour une boutique en activité.' },
        { t: 'Durée de validité', x: 'Douze mois de garantie, avec attestation écrite pour qui doit rendre des comptes : bailleur, syndic, service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Mites à Paris 2e, avant le rendez-vous : un tri par étiquettes',
      faire: [
        '**Trier** le linge en deux piles : fibres animales d’un côté, le reste de l’autre.',
        '**Relever** le nom et le lot de chaque paquet où se trouve de la soie.',
        '**Fermer** les sacs de l’une et l’autre pile avec un nœud serré.',
        '**Photographier** l’insecte et la composition du vêtement touché.',
        '**Inscrire** sur vos bocaux la date du dernier contrôle.',
      ],
      eviter: [
        '**Laver** à chaud un lainage que l’étiquette réserve au pressing.',
        '**Parfumer** la penderie pour masquer le problème.',
        '**Vaporiser** un spray insecticide au milieu des denrées.',
        '**Donner** ou revendre un vêtement tant qu’il peut porter des larves.',
        '**Entasser** les cartons suspects dans la cour ou le passage.',
      ],
      note: 'Envie d’avancer côté cuisine ? L’article [mites alimentaires : d’où elles viennent, que faire](/blog/mites-alimentaires-cuisine) vous guide paquet après paquet.',
    },
    tarifsIntro: 'Au 2e arrondissement, le prix varie selon le nombre de pièces et de la quantité d’articles à contrôler, que ce soit un placard d’appartement ou un rayonnage d’atelier. Vos photos suffisent pour une première estimation.',
    garantie: {
      titre: 'Garantie anti-mites à Paris 2e : les conditions, sans petits caractères',
      paras: [
        'Elle dure **un an** et porte sur les pièces traitées. Un papillon qui sort d’un ancien cocon pendant les semaines suivantes n’a rien d’anormal. En revanche, des larves nouvelles, de la soie fraîche ou un piège qui se remplit justifient votre appel : nous revenons contrôler et complétons le traitement si besoin.',
        'Votre part tient en deux lignes. Les denrées sèches restent en contenants fermés ; les lainages sont nettoyés avant d’être remisés. Si un nouvel article entre, tapis, coupe de tissu ou sac de graines, regardez-le avant de le ranger. Une réinfestation venue de l’extérieur se repère d’autant mieux qu’elle est prise au début.',
      ],
    },
    pros: {
      titre: 'Ateliers, restaurants et bureaux de Paris 2e : des mites dans le stock ?',
      intro: 'Tissus d’un côté, denrées de l’autre : l’activité du 2e intéresse les deux espèces. Chaque site reçoit un devis gratuit et un document de passage ([offre aux professionnels](/professionnels)).',
      items: [
        { t: 'Créateurs, ateliers, showrooms', x: 'Contrôle des coupes en fibres animales, des chutes et des prototypes. Isolement par référence, traitement des rayonnages, reprise d’activité indiquée par le technicien.' },
        { t: 'Restaurants et boulangeries', x: 'Repérage du lot fautif, nettoyage des fentes, surveillance par pièges. Le règlement européen (CE) n° 852/2004 fait de la maîtrise des nuisibles une obligation dans les locaux alimentaires.' },
        { t: 'Bureaux et banques', x: 'Moquettes, fauteuils garnis, vestiaires : nous intervenons étage par étage, en dehors des heures de travail, avec un point écrit pour les services généraux.' },
        { t: 'Théâtres et lieux recevant du public', x: 'Costumes, tentures et sièges en matières animales demandent un calendrier adapté aux représentations. Le local est traité, les pièces de scène restent sous la responsabilité de leurs gardiens.' },
      ],
    },
    prevention: {
      titre: 'Cinq étiquettes à coller chez vous après un traitement contre les mites',
      items: [
        { t: '« Ouvert le… »', x: 'Sur chaque paquet entamé. Au bout de quelques mois, la question se pose : le finir, le congeler ou s’en séparer.' },
        { t: '« Lavé avant rangement »', x: 'Sur chaque housse d’hiver ou d’été. Un lainage propre attire moins qu’un lainage qui a gardé une trace de transpiration.' },
        { t: '« À dérouler »', x: 'Sur les tapis, coupes et couvertures remisés. Les voir de près une ou deux fois l’an suffit à rompre la tranquillité dont les larves ont besoin.' },
        { t: '« Graines, à garder fermé »', x: 'Sur la réserve des animaux et des oiseaux, à placer dans un bidon rigide, loin des provisions de la famille.' },
        { t: '« Piège posé le… »', x: 'Sur la capsule de phéromones. Sans date, un piège plein ne veut rien dire ; avec elle, il devient un vrai instrument de suivi.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 2e (75002) : quand la livraison n’attend pas',
      paras: [
        'Une collection part demain, une salle ouvre ce soir, une valise de laine doit être bouclée : le calendrier du quartier ne laisse pas toujours une semaine de réflexion. Signalez-nous l’**urgence** dès le premier message, nous organisons le traitement en conséquence, week-end compris.',
        'Au **07 68 07 72 19** ou sur WhatsApp, l’**exterminateur de mites** vous fait isoler ce qui doit l’être, matière par matière, et vous communique un prix avant de se mettre en route pour le 2e.',
      ],
    },
    mairieNote: 'Le 2e dépend de la **mairie de Paris Centre**, qui n’a pas vocation à traiter les mites d’un appartement. Votre premier contact est le **propriétaire** ou le **syndic**. Dans le cas d’un local à l’abandon ou d’un logement insalubre, un signalement au service d’hygiène devient pertinent.',
  },
}

export default fiche
