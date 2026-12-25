// Mites à Chatou (25/12/2026). Angle : la girafe. Vue sur un plan, la ville ressemble à une girafe assise : on découpe l’infestation comme l’animal, la tête (le papillon), le cou (le trajet de la larve), le corps (le foyer), les pattes (les appuis, fentes et plinthes).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/chatou.txt et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78146', 'Chatou')
const INSEE = { label: 'Insee, dossier complet, Chatou (78146) : types et périodes de construction des logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78146' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sur un plan, Chatou ressemble à une girafe assise, et l’image nous sert de méthode. Le papillon que vous voyez, c’est la tête, tout en haut. Le corps, lui, est couché ailleurs : dans un paquet, sous un tapis, au fond d’une malle. Nous descendons le long du cou jusqu’à lui, puis nous traitons la cuisine ou la penderie.',
  societe: {
    titre: 'Société de désinsectisation à Chatou (78400) : voir la tête, trouver le corps',
    paras: [
      'Une girafe se remarque de loin par sa tête, alors que tout son poids est plus bas. Une infestation de mites a la même silhouette. L’insecte ailé attire le regard, le reste demeure caché. Notre **société de désinsectisation** à Chatou distingue donc quatre morceaux : la **tête** (l’adulte), le **cou** (le chemin parcouru par la larve), le **corps** (l’aliment ou le lainage dévoré) et les **pattes** (les fentes où tout s’accroche). Tant que le corps est en place, couper la tête ne change rien.',
      'Deux animaux différents portent le même nom de mite. L’un vit de farine, de noix, de chocolat et de croquettes : c’est la **mite alimentaire**. L’autre se nourrit de laine, de soie, de plumes, de fourrure, de feutre ou de cuir : c’est la **mite des vêtements**. Dans une commune de **30 598 habitants** qui possède à la fois des villas de la Belle Époque et des résidences des années 1970, l’un comme l’autre trouve facilement où se coucher.',
      'Nos techniciens titulaires du **Certibiocide** partent de Saint-Maurice et se déplacent tous les jours, dimanche compris, au même tarif. Vous vous grattez au réveil ? Ce n’est pas une affaire de mites, qui ne piquent pas : consultez plutôt [les punaises de lit à Chatou](/punaises-de-lit/chatou). Des emballages rongés avec de petites crottes noires relèvent quant à eux de la [dératisation à Chatou](/deratisation/chatou).',
    ],
  },
  chiffres: [
    { valeur: '35,1 %', texte: 'des résidences principales de Chatou datent de 1971 à 1990 : des immeubles aux placards intégrés, où une larve grimpe sans quitter le meuble.', source: INSEE },
    { valeur: '30 598', texte: 'habitants recensés à Chatou sur 5,07 km² : la commune est entièrement bâtie, des bords de Seine jusqu’au plateau.', source: GEO },
    { valeur: '20 °C', texte: 'environ : la chaleur qu’il faut au papillon de la mite alimentaire pour sortir de son cocon, hiver compris dans un logement chauffé.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements : une ponte modeste, déposée exactement là où les larves auront à manger.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Chatou : la girafe quartier par quartier, du plateau aux berges',
    intro: 'Wikipédia décrit une ville posée dans une boucle de la Seine, plate au sud et plus élevée au nord. Un secteur du plateau s’appelle même le **Cou de la Girafe**. Selon la partie de l’animal que vous habitez, la recherche ne commence pas au même endroit.',
    zones: [
      {
        nom: 'Les Hauts de Chatou, des immeubles entourés d’arbres',
        texte: 'Le quartier des **Hauts de Chatou** réunit des résidences au milieu d’un parc privé. Dans ces appartements, le meuble haut de cuisine sert de cou : la larve de **mite alimentaire**, une fois repue, abandonne son paquet et monte vers l’arête du plafond pour y filer son cocon. On cherche la cause là où elle s’est arrêtée, alors qu’elle a mangé un mètre plus bas. Nous relevons d’abord la position des cocons, ensuite nous redescendons tablette après tablette.',
        photo: photoVille('chatou', 'hauts-de-chatou.jpg', 'Les immeubles du quartier des Hauts de Chatou derrière des arbres et des massifs', 'Les **Hauts de Chatou** : dans une cuisine en étage, les cocons collés au plafond aident à retrouver, plus bas, le paquet infesté.', 'Henridellavalle', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immeubles_du_Quartier_des_Hauts_de_Chatou_(Chatou).jpg'),
      },
      {
        nom: 'La villa Lambert et les demeures Belle Époque',
        texte: 'L’arrivée du chemin de fer a couvert la ville de villas en pierre de taille, en brique ou en style néo-Renaissance. Celles de la **villa Lambert** en font partie. Une grande maison a un très gros corps : combles, lingerie, chambres d’amis, sous-sol. La **mite des vêtements** peut y vivre sur un tapis jamais retourné ou dans les plumes d’un nid abandonné sous le toit. Un trou découvert au premier étage peut avoir sa cause au troisième. Nous demandons donc l’accès à toutes les pièces, même celles qui paraissent saines.',
        photo: photoVille('chatou', 'villa-lambert.jpg', 'Une villa de la voie de la villa Lambert à Chatou derrière sa grille et ses haies', 'Une villa de la **villa Lambert** : sous une haute toiture, un nid vide ou une malle de lainages peut nourrir des mites pendant des mois.', 'Henridellavalle', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villa_de_la_Piece_d%27Eau_(voie_de_la_Villa_Lambert,_Chatou).jpg'),
      },
      {
        nom: 'Les Terres-Blanches et leurs caves',
        texte: 'Au sud, les immeubles des **Terres-Blanches** ont des caves et des parkings. Une cave peut recevoir tout ce qui n’a plus de place en haut : poussette, cartons, tapis roulé, couverture. Si l’un de ces objets contient de la laine, le corps de la bête est au sous-sol pendant que la tête se montre dans la chambre, rapportée avec un sac ou un vêtement. Une seule question suffit à ouvrir la piste : qu’avez-vous remonté dernièrement ?',
        photo: photoVille('chatou', 'terres-blanches.jpg', 'Les immeubles du quartier des Terres-Blanches à Chatou, balcons et toits d’ardoise', 'Les **Terres-Blanches** : un carton remonté de la cave peut amener dans la chambre les larves qui mangeaient en bas.', 'Henridellavalle', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immeubles_du_Quartier_des_Terres-Blanches_(Chatou).jpg'),
      },
      {
        nom: 'L’Est, le nymphée et le bord de Seine',
        texte: 'Le **quartier Est**, le plus ancien, longe le fleuve autour de l’hôtel de ville. Plus loin, le **nymphée** aligne ses colonnes de brique sous une voûte. Dans les maisons proches de l’eau, une dépendance ou un cellier peut servir de réserve : riz, légumineuses, graines pour les oiseaux du jardin. Ces dernières plaisent autant à la mite alimentaire qu’aux mésanges. Quand le foyer est dans une annexe, le cou est très long, et l’on trie en vain une cuisine qui n’y est pour rien.',
        photo: photoVille('chatou', 'nymphee.jpg', 'La voûte et les colonnes de brique et de pierre du nymphée de Chatou', 'Le **nymphée de Chatou** : près du fleuve, un sac de graines gardé dans une dépendance peut expliquer des papillons dans la cuisine.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Nymph%C3%A9e_de_Chatou.jpg'),
      },
      {
        nom: 'La gare, la place et le quartier Ouest',
        texte: 'Autour de la **gare de Chatou - Croissy**, sur le RER A, des immeubles se sont ajoutés aux constructions du dix-neuvième siècle. L’Ouest regarde vers Le Vésinet, qui fut un hameau de Chatou avant 1726. Dans ces logements où l’on emménage et déménage, les pattes comptent plus que le reste : trous de taquets, charnières, dessous de plinthes, où des cocons peuvent attendre d’un occupant à l’autre. Avant de remplir une cuisine reprise, l’aspirateur dans ces interstices est un quart d’heure bien employé.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Chatou : quatre portraits, de la tête aux traces',
    intro: 'Pour savoir quelle bête vous avez, regardez sa robe, puis son terrain. Deux portraits concernent la cuisine, deux concernent les textiles. Si aucun ne ressemble à votre visiteur, une photo envoyée sur WhatsApp nous permet de le nommer sans frais.',
    items: [
      {
        nom: 'La bête de la cuisine : une robe en deux tons',
        texte: 'La **pyrale des fruits secs** replie des ailes dont la base est **gris clair** et l’extrémité **cuivrée**, comme si elle avait trempé dans le cacao. Elle ne grignote pas vos biscuits : elle pond. De **100 à 300 œufs** sortiront des larves qui, elles, ne feront que manger. La voir tourner le soir sous le plafonnier signifie que le cycle est déjà bouclé une fois.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** en pose : deux tons bien séparés sur l’aile, c’est la tête de la girafe côté cuisine.' },
      },
      {
        nom: 'Le même insecte, retrouvé sec au fond d’un meuble',
        texte: 'Un papillon mort dans un placard ou sur un rebord de fenêtre reste une pièce utile. Les couleurs ont pâli, la **frontière entre le clair et le roux** se lit encore. Gardez-le dans une petite boîte, puis regardez au-dessus : la larve, **blanc sale à rosée**, longue de 12 à 14 mm, tisse son cocon dans l’angle où le mur rejoint le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : même abîmée, elle nous suffit pour dire que le foyer est dans une denrée.' },
      },
      {
        nom: 'La bête de la penderie : dorée, discrète, pressée de se cacher',
        texte: 'De **7 à 10 mm**, d’un doré uni sans dessin, la mite des vêtements **évite la lumière**. Écartez deux manteaux et elle file dans un pli. Elle ne se nourrit pas à l’âge adulte. Si vous en voyez une tourner autour d’une lampe de cuisine, ce n’est donc probablement pas elle. Sa présence dans une chambre invite à examiner les lainages que personne ne met.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : unie et dorée, elle préfère l’épaisseur d’une manche à la clarté d’une ampoule.' },
      },
      {
        nom: 'L’empreinte laissée sur un lainage',
        texte: 'Pas besoin de croiser l’insecte. Un tricot rasé par plaques, des trous aux bords irréguliers, des **tubes de soie** et des grains qui ont **la teinte du tissu** accusent les larves. Elles visent les endroits où la peau a transpiré : col, revers, coutures. Une dépouille brune et velue sans aucun fil de soie désigne un autre coupable, l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Les **traces de larves de mites** sur une laine claire : fibres rasées et petits grains sombres au milieu des trous.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une maison ou un appartement de Chatou héberge des mites sans le savoir',
    paras: [
      'Le **corps** se voit rarement, voilà tout le problème. Avec **27,9 %** de maisons et **71,4 %** d’appartements (Insee, 2023), Chatou offre deux sortes de cachettes. En maison, c’est la surface : une pièce close pendant une saison, un grenier, une cave. En immeuble, c’est la profondeur : l’arrière d’une colonne de rangement, l’espace sous un meuble bas. Dans les deux cas, l’animal ne craint qu’une chose, que l’on vide et que l’on regarde.',
      'Le **cou** trompe ensuite sur la distance. Une larve de mite alimentaire bien nourrie se met en marche. Elle peut suivre une cloison, contourner un caisson, s’arrêter dans un luminaire. Celle des vêtements reste davantage près de sa table, sous sa plaque de soie, mais l’adulte se déplace jusqu’au lainage suivant. Autrement dit, l’endroit où vous constatez le problème et celui où il se nourrit sont deux adresses différentes.',
      'Les **pattes** assurent la durée. Un placard vidé, essuyé et rempli de neuf repose toujours sur ses mêmes trous de fixation. Si des cocons y sont logés, des papillons en sortiront plus tard et pondront sur les courses de la semaine. C’est l’explication la plus simple d’un tri sérieux qui échoue. L’université du Kentucky ajoute un repère : plus on voit d’insectes, plus l’affaire est ancienne.',
      'Et la **tête**, enfin, occupe toute l’attention. On écrase, on chasse, on accroche un piège, et l’on croit avancer. Le mâle capturé ne pondait pas, la femelle écrasée avait peut-être déjà pondu. Ces gestes soulagent sans rien régler. Un vrai **traitement anti-mites** commence quand on cesse de regarder en l’air pour ouvrir ce qui se trouve dessous.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Chatou (78400) : de la tête aux pattes en quatre temps',
    etapes: [
      { t: 'La tête : nommer l’insecte', x: 'Vous nous adressez une image nette du papillon, de la larve ou du trou. Nous vous répondons avec un nom et un tarif : **dès 120 € TTC** pour une cuisine ou une penderie, sur devis dès que la maison entière ou un local professionnel est concerné. Le détail figure sur la page [tarifs des mites](/tarifs/mites).' },
      { t: 'Le cou : remonter la piste', x: 'Sur place, le technicien note la position de chaque cocon, de chaque fil et de chaque trou. Cette ligne de points a une direction. Elle conduit à un meuble, à une annexe, à une malle, parfois à la toiture. Nous la suivons avec vous, car vous seul savez ce que contient chaque boîte.' },
      { t: 'Le corps : retirer ce qui nourrit', x: 'La denrée infestée part dans un sac noué. Les lainages rejoignent la machine à température élevée, le pressing ou le congélateur, selon l’étiquette. Tapis et fauteuils reçoivent aspiration puis **vapeur sèche** si leur matière l’accepte. Une fois le corps enlevé, le reste ne tient plus debout.' },
      { t: 'Les pattes : assainir les appuis', x: 'Aspiration des trous, des charnières et des plinthes, vapeur sur les tablettes, puis **insecticide professionnel** dans les seules fentes qui le justifient. Aucun aliment, aucun vêtement, aucune literie n’est traité. Un piège à phéromones reste en observation et la **garantie 1 an** prend le relais.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Chatou (78400) : cinq scènes imaginées',
    cas: [
      { t: 'La cuisine impeccable du plateau', x: 'Imaginons un appartement où tout est rangé en boîtes et où deux papillons volent chaque soir. Le tri est bon, la piste est ailleurs : un diffuseur d’épis séchés sur le buffet, un sachet de thé oublié dans un tiroir à couverts. On retire l’objet, on termine par un traitement des fentes du buffet, puis on surveille.' },
      { t: 'Le manteau de fourrure d’une villa', x: 'Situation type : une fourrure héritée dort dans une housse ouverte, au dernier étage. Des plaques sans poil apparaissent. Le vêtement est isolé, orienté vers le froid ou le nettoyage spécialisé, et nous contrôlons ce qui pendait à côté. Le parquet et les plinthes de la chambre sont aspirés puis traités.' },
      { t: 'Le vélo, la cave et le vieux tapis', x: 'Supposons qu’en cherchant un vélo aux Terres-Blanches, vous déplaciez un tapis et que des miettes blanchâtres s’en échappent. Ce sont peut-être des plaques de soie. Mieux vaut ne pas le secouer : emballez-le sur place, photographiez l’envers et montrez-le-nous avant de le remonter.' },
      { t: 'La colocation près du RER', x: 'Trois occupants, trois étagères et un seul sachet infesté. Chacun pense que cela vient des autres. Dans ce cas de figure, on ouvre les trois réserves le même jour, sans chercher de responsable, et l’on traite le placard commun en une fois.' },
      { t: 'La réserve sèche d’une table au bord de l’eau', x: 'Un établissement de restauration gagnerait à inspecter farines, amandes et chocolat dès le premier papillon. Nous isolons les lots avec l’équipe, assainissons les rayonnages vides et laissons des pièges de contrôle, avec un écrit à présenter en cas de visite d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Chatou : à qui revient la facture, selon l’endroit où se trouve le corps',
    paras: [
      'Si le foyer est dans **vos affaires**, un paquet acheté, un pull, un sac de croquettes, le traitement est en principe pour l’occupant, propriétaire ou locataire. Rien dans le logement lui-même n’est en cause.',
      'S’il était **dans les murs à votre arrivée**, la règle s’inverse. L’article 6 de la loi du 6 juillet 1989 impose au bailleur de remettre un logement exempt d’espèces nuisibles et parasites, et service-public.fr rappelle qu’un logement décent n’en est pas infesté. Des cocons sous les tablettes d’une cuisine que vous n’avez pas encore utilisée constituent un indice sérieux : photographiez-les, datez, puis écrivez à votre propriétaire.',
      'S’il est dans un **espace commun**, local, toiture, couloir de caves, adressez-vous au **syndic**. Les frais de désinsectisation des parties communes font partie des charges récupérables auprès des locataires. Notre attestation indique l’insecte, les zones vues et l’origine probable. Pour aller plus loin : [qui paie contre les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement des mites à Chatou ?', a: 'Le tarif part de **120 € TTC** pour une seule pièce. Une villa à plusieurs niveaux, un appartement traité en entier ou un commerce font l’objet d’un devis gratuit, établi à partir de vos photos ([grille des prix](/tarifs/mites)).' },
    { q: 'J’habite aux Hauts de Chatou et des cocons sont collés au plafond : que faire en premier ?', a: 'Ne les retirez pas avant de les avoir photographiés, car ils indiquent une direction. Ouvrez ensuite les denrées rangées en dessous, y compris dans la pièce voisine. Le paquet qui contient des fils ou des grains agglutinés est le vrai point de départ.' },
    { q: 'Notre villa a des combles aménagés : des mites peuvent-elles y vivre à l’année ?', a: 'Oui, si elles ont une fibre animale à manger et la paix. Une malle, un tapis replié, un nid vide derrière une cloison suffisent. La larve de la mite des vêtements se développe au mieux vers **28 °C**, une température que des combles peuvent atteindre l’été.' },
    { q: 'Ma cave des Terres-Blanches sent le renfermé et abrite un tapis : je le garde ?', a: 'Regardez d’abord son envers. Fourreaux, trous ou grains colorés : laissez-le emballé et envoyez-nous une image. S’il est intact, faites-le nettoyer, glissez-le dans une housse close et préférez un endroit où vous le verrez.' },
    { q: 'Je nourris les oiseaux près de la Seine : où garder les graines ?', a: 'Dans un récipient rigide au couvercle étanche, et non dans leur sac d’origine. Ces mélanges figurent parmi les aliments recherchés par la mite alimentaire. Un petit sachet douteux peut passer **quatre jours à −18 °C** au congélateur avant usage.' },
    { q: 'Un buffet chiné peut-il apporter des mites chez moi à Chatou ?', a: 'C’est possible si le meuble a gardé des cocons dans ses rainures, ou s’il est garni de feutre ou de laine. Ouvrez les tiroirs, retournez-les, aspirez les angles et les coulisses avant de le mettre en service. Pour un fauteuil, inspectez surtout le dessous de l’assise.' },
    { q: 'Je loue près de la gare de Chatou - Croissy et la cuisine était déjà infestée : quel recours ?', a: 'Signalez-le par écrit au bailleur dès la découverte, avec des photos datées. La loi de 1989 l’oblige à délivrer un logement sans infestation. Laissez les placards vides jusqu’à l’intervention : l’inspection sera plus nette et vos courses resteront saines.' },
    { q: 'Faut-il prévenir ma copropriété si j’ai des mites alimentaires ?', a: 'Pas forcément pour un paquet infesté. En revanche, si votre réserve est saine depuis plusieurs semaines et que des adultes arrivent encore, un voisin ou un local commun est peut-être concerné. Un mot simple au gestionnaire évite que chacun trie dans son coin.' },
    { q: 'Quelle différence entre un ver de farine et une larve de mite ?', a: 'Celle de la mite alimentaire laisse derrière elle des **fils de soie** qui agglomèrent la farine ou les flocons, et elle quitte le paquet pour grimper. Si vos petites bêtes n’en laissent pas, la page [identifier un nuisible](/identifier-nuisible) vous aidera à les comparer à d’autres insectes des provisions.' },
    { q: 'Peut-on être malade après avoir mangé un aliment avec des larves ?', a: 'Aucune maladie transmise par la mite alimentaire n’est connue. On jette malgré tout la denrée, car elle contient de la soie et des déjections. Si vous ressentez un trouble ou si vous êtes allergique, parlez-en à un médecin.' },
    { q: 'Un papillon isolé, est-ce déjà une urgence ?', a: 'Non, c’est un avertissement. Contrôlez les denrées et les lainages dans la semaine. L’urgence commence quand des larves sont dans une réserve professionnelle, quand une pièce de valeur est attaquée ou quand les papillons sortent tous les jours.' },
    { q: 'Pourquoi mon piège se remplit-il sans que les mites diminuent ?', a: 'Parce qu’il n’attrape que des **mâles**, attirés par l’odeur d’une femelle. Les pontes se poursuivent dans la denrée. Nous nous en servons comme d’un compteur, après le nettoyage du foyer, pour vérifier que la courbe retombe.' },
    { q: 'Le lave-linge suffit-il pour un pull troué ?', a: 'Un lavage à chaud, un nettoyage à sec ou un passage au sèche-linge détruisent les larves présentes dans la pièce lavée, si l’étiquette l’autorise. L’armoire et le tapis de la chambre doivent être traités en même temps, faute de quoi le pull propre retourne chez les mites.' },
    { q: 'Je ne peux pas laver une étole en soie : quelle solution ?', a: 'Le froid. English Heritage conseille de laisser l’étoffe **deux semaines ou plus** entre −18 et −20 °C, enfermée dans un sac hermétique. Une fois sortie, laissez-la revenir à la température de la pièce sans ouvrir l’emballage.' },
    { q: 'La mite des vêtements s’attaque-t-elle à mes chemises en coton ?', a: 'Elle recherche des matières animales : laine, soie, plumes, feutre, fourrure et cuir. Un trou dans une chemise en coton a donc plus de chances de venir d’un accroc. Vérifiez néanmoins les vêtements de laine rangés à côté.' },
    { q: 'Mon armoire en cèdre ne protège donc rien ?', a: 'Pas grand-chose : l’université du Kentucky juge le cèdre rarement efficace. Laver avant de ranger et fermer hermétiquement comptent bien davantage. Quant aux boules à base de paradichlorobenzène, l’Union européenne ne les admet plus comme biocide depuis 2008.' },
    { q: 'Devons-nous quitter l’appartement pendant le traitement ?', a: 'Cela dépend de la méthode. L’aspiration, la vapeur et le tri se font en votre présence. Si un insecticide est appliqué dans des fentes, le technicien vous indique la pièce à laisser fermée et le moment où vous pouvez y revenir.' },
    { q: 'En combien de temps une penderie peut-elle être envahie ?', a: 'Le développement de la mite des vêtements prend **d’un mois à deux ans** selon la chaleur et la nourriture. Une armoire peut donc se dégrader lentement, hors de votre vue. Sortir et secouer les lainages en extérieur, à chaque changement de saison, permet de s’en rendre compte plus tôt.' },
    { q: 'Traitez-vous aussi les mites autour de Chatou ?', a: 'Oui. De l’autre côté du fleuve, nous intervenons à [Rueil-Malmaison](/mites/rueil-malmaison) et à [Nanterre](/mites/nanterre), et sur la même rive au Vésinet, à Croissy-sur-Seine, à Carrières-sur-Seine et à Montesson. Notre page [traitement contre les mites](/services/mites) présente la méthode complète.' },
    { q: 'Que vous dire au téléphone pour gagner du temps ?', a: 'La pièce où volent les papillons, le type de logement et la liste des endroits que vous n’avez pas encore ouverts. Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur** vous indique par où commencer et chiffre l’intervention.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Chatou', 'plan en forme de girafe, relief, quartiers, villas, transports, communes limitrophes'),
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
      titre: 'Se débarrasser des mites à Chatou (78400) : la bête entière en 7 points',
      points: [
        '**La tête** : le papillon. Il renseigne, il ne mange pas.',
        '**Le cou** : le trajet de la larve, du paquet jusqu’à l’angle du plafond.',
        '**Le corps** : la denrée ou le lainage à retirer, sans quoi tout repart.',
        '**Les pattes** : trous d’étagère, charnières, plinthes, à aspirer puis à assainir.',
        '**Tarif** : dès 120 € TTC la pièce, devis gratuit au-delà ([voir les prix](/tarifs/mites)).',
        '**Protection** : ni nourriture, ni vêtement, ni literie n’est exposé à un insecticide.',
        '**Urgence** : nous répondons 7j/7, soir et week-end au même prix, avec un an de garantie.',
      ],
    },
    barometre: 'Nous n’avançons aucun nombre sans son origine, à retrouver dans la liste des sources. Pour approfondir, deux articles : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, origine et prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre insecte n’a ni les deux tons de la mite de cuisine ni la robe dorée de celle des lainages ? Comparez-le à d’autres silhouettes dans notre [outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites à Chatou : quel outil pour quelle partie de la bête ?',
      intro: 'Aucun traitement ne couvre à lui seul l’animal entier. Celui qui vide une rainure est inutile sur une étole, celui qui sauve l’étole n’atteint pas une charnière. Nous les combinons donc dans un même traitement.',
      items: [
        { t: 'Pour les pattes : l’embout plat de l’aspirateur', x: 'Il entre dans les rainures, longe les plinthes, vide les trous de taquets. Œufs, larves et cocons partent ensemble. Le contenu est emballé et sorti du logement à la fin du passage.' },
        { t: 'Pour le mobilier : la vapeur sèche', x: 'Très chaude et peu mouillante, elle s’emploie sur les tablettes, les joints, les sièges et les tapis résistants. Elle agit pendant l’application seulement, c’est pourquoi nous couvrons toute la surface, sans laisser d’îlot.' },
        { t: 'Pour les étoffes fragiles : le froid', x: 'Un cachemire ou une fourrure ne supporte ni la vapeur ni l’eau chaude. Le congélateur, avec un sac étanche et un délai long, préserve la fibre. Nous vous aidons à répartir les pièces entre froid, lavage et pressing.' },
        { t: 'Pour les fentes profondes : l’insecticide localisé', x: 'Il intervient quand les larves se sont dispersées hors d’atteinte de l’aspirateur. Un technicien certifié le dépose dans l’interstice, placard vide, puis vous précise quand le remplir de nouveau.' },
        { t: 'Pour la tête : le piège, en simple témoin', x: 'Il compte les mâles qui volent encore. Après le traitement, un piège vide semaine après semaine confirme que le corps a bien été enlevé ; un piège qui se garnit relance la recherche.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses mites à une société de désinsectisation à Chatou : six bonnes raisons',
      items: [
        { t: 'Vous savez ce que vous combattez', x: 'Un nom d’insecte confirmé sur image, avant tout traitement et avant toute dépense.' },
        { t: 'Vous connaissez le montant', x: '120 € TTC au minimum pour une pièce ; au-delà, un devis écrit que vous acceptez ou non.' },
        { t: 'Toute la maison est regardée', x: 'Du dernier étage au sous-sol, dépendance comprise si vous nous en ouvrez la porte.' },
        { t: 'Vos matières sont respectées', x: 'Soie, laine fine, cuir et bois ciré reçoivent chacun le traitement qui leur convient.' },
        { t: 'Vos voisins ne sauront rien', x: 'Un véhicule sans inscription peut être demandé au moment de prendre rendez-vous.' },
        { t: 'Le résultat est suivi', x: 'Garantie d’un an et attestation utile auprès d’un bailleur, d’un syndic ou d’un service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Mites à Chatou : que faire avant l’arrivée du technicien ?',
      faire: [
        'Prendre en photo les **cocons du plafond** avant de les décoller.',
        'Ouvrir les denrées **sous** l’endroit où volent les papillons.',
        'Nouer dans un sac le **paquet fautif** et le sortir du logement.',
        'Mettre en housse close les **lainages intacts**, loin des autres.',
        'Dresser la liste des **pièces et annexes** fermées depuis longtemps.',
      ],
      eviter: [
        'Pulvériser un **insecticide du commerce** près de la nourriture.',
        'Remonter de la cave un **textile suspect** pour l’examiner sur le lit.',
        'Se fier à un **piège** pour régler le problème à lui seul.',
        'Passer une **éponge** sur les tablettes en oubliant leurs trous.',
        'Jeter l’unique **spécimen** qui permettrait de reconnaître l’espèce.',
      ],
      note: 'Des peaux velues, mais pas un fil de soie ? Vous avez peut-être affaire à [l’anthrène, l’autre mangeur de laine](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Chatou, un traitement coûte selon la taille de la bête : une pièce, un étage ou une villa complète. Décrivez-nous ce que vous voyez et ce que vous n’avez pas encore ouvert, le prix vous est donné avant le déplacement.',
    garantie: {
      titre: 'Et si une tête réapparaît ? Un an de garantie sur votre traitement à Chatou',
      paras: [
        'Un adulte peut encore éclore après notre passage : son cocon était fermé avant notre arrivée. Tant qu’aucune larve ne le suit, la situation reste sous contrôle. Relevez l’endroit et la date, cela nous aidera si l’épisode se prolonge.',
        'Le signal d’alarme, c’est un nouveau corps : des fils dans une boîte récente, un trou frais, un piège qui se regarnit. Appelez-nous. La garantie court pendant **un an**, et un technicien revient si besoin reprendre la piste là où elle a redémarré.',
      ],
    },
    pros: {
      titre: 'Professionnels de Chatou : tables, boutiques, hébergements face aux mites',
      intro: 'L’île des Impressionnistes, son parc des expositions, les commerces du centre : les lieux qui reçoivent ou qui stockent ont chacun leur point faible. Une page présente notre offre aux [professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Farine, noisettes, chocolat et épices passent à la loupe. Le règlement (CE) n° 852/2004 exige des procédures contre les nuisibles, et notre compte rendu complète votre dossier d’hygiène.' },
        { t: 'Exposants, brocanteurs et antiquaires', x: 'Un tapis, une tenture ou un siège garni qui change de propriétaire peut transporter des larves. Nous contrôlons les pièces textiles et le lieu de stockage, puis orientons chaque objet vers la vapeur ou le froid.' },
        { t: 'Hébergements et résidences', x: 'Couvertures de laine, moquettes et kitchenettes sont vérifiées entre deux séjours. L’intervention se cale sur votre planning, y compris le week-end, sans majoration.' },
        { t: 'Commerces de vêtements et de laine', x: 'Une pelote ou un manteau infesté compromet le rayon entier. Nous mettons à l’écart, traitons la réserve en dehors des horaires d’ouverture et posons des pièges de suivi, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement, cinq réflexes pour garder Chatou sans mites chez vous',
      items: [
        { t: 'Mettre sous verre', x: 'Farine, riz, noix et céréales rejoignent un bocal fermé dès leur arrivée. Une larve ne traverse pas le verre, et une infestation reste prisonnière d’un seul pot.' },
        { t: 'Lever les yeux', x: 'De temps en temps, regardez l’arête du plafond de la cuisine. Un cocon repéré tôt évite de chercher pendant des semaines.' },
        { t: 'Aérer les lainages', x: 'Un manteau que l’on porte régulièrement est rarement atteint. Sortez ceux que vous n’utilisez pas, secouez-les dehors, puis lavez-les avant de les enfermer.' },
        { t: 'Retourner les tapis', x: 'Le danger est sur l’envers et le long des bords cachés par un meuble. L’aspirateur doit y passer aussi.' },
        { t: 'Faire le tour des annexes', x: 'Cave, abri, combles : ce que vous n’y gardez plus ne nourrira personne. Retirez les nids vides en dehors de la période de nidification.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Chatou (78400) : on vous répond sept jours sur sept',
      paras: [
        'Larves tombées du plafond dans un plat, costume de cérémonie attaqué, stock d’amandes compromis : certaines situations n’attendent pas lundi. Dans ces cas d’**urgence**, décrivez la scène, nous vous disons quoi sortir de la pièce et quoi laisser en place.',
        'Le **07 68 07 72 19** fonctionne aussi le soir et le week-end, WhatsApp également. Votre **exterminateur de mites** fixe un rendez-vous, annonce le prix du traitement et rejoint Chatou depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie de Chatou** n’intervient pas dans vos placards. Pour un logement occupé, voyez le **propriétaire** ou le **syndic** ; le service communal d’hygiène se sollicite lorsqu’un immeuble dégradé expose plusieurs foyers.',
  },
}

export default fiche
