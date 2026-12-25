// Mites à Montmorency (25/12/2026). Angle : la chair et le noyau. La ville a donné son nom à une petite cerise acidulée : on voit la chair, c’est le noyau qui repousse. Avec les mites, le papillon et le trou sont la chair ; le sac, le tapis ou le nid sont le noyau, et c’est lui qu’il faut retirer.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montmorency.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95428', 'Montmorency')
const INSEE = { label: 'Insee, comparateur de territoires, Montmorency (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95428' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une cerise de Montmorency se mange en une bouchée ; le noyau, lui, peut donner un arbre. Les mites suivent la même logique. Le papillon écrasé et le pull recousu, c’est la chair. Le noyau est ailleurs, dans un sachet d’amandes ou sous un tapis, et tout repart de là. Nous venons le chercher, puis nous traitons autour.',
  societe: {
    titre: 'Société de désinsectisation à Montmorency (95160) : retirer le noyau, pas seulement les mites visibles',
    paras: [
      'Dénoyauter demande un geste précis : il faut atteindre le centre sans écraser le reste. C’est ainsi que notre **société de désinsectisation** aborde une infestation de **mites**. Dans la cuisine, le centre est une denrée sèche où les larves de la mite alimentaire ont grandi. Dans la chambre, c’est une matière animale, laine, soie, plume ou fourrure, que rongent celles de la mite des vêtements. Tout ce qui vole autour n’en est que la conséquence.',
      'À Montmorency, ce centre peut être profond. La commune compte **21 763 habitants** sur **5,20 km²** (Insee), et près d’un quart de ses résidences principales, **23,2 %**, ont été achevées **avant 1946**. Maisons de ville du bourg, villas entourées d’un jardin, petits immeubles : ces logements ont des placards épais, des recoins, parfois un étage que l’on chauffe à peine. On y perd facilement un objet, et une mite l’y trouve.',
      'Nos techniciens **Certibiocide** montent à Montmorency depuis **Saint-Maurice**, par l’A86, en semaine comme le dimanche. Ils interviennent pour les deux espèces au cours d’une seule visite. Vous entendez plutôt gratter sous le toit ? Ce n’est pas une mite : voyez notre page [dératisation à Montmorency](/deratisation/montmorency). Des insectes rayés entrent par une tuile ? Direction [nid de guêpes à Montmorency](/destruction-nid-guepes/montmorency).',
    ],
  },
  chiffres: [
    { valeur: '23,2 %', texte: 'des résidences principales de Montmorency datent d’avant 1946 (Insee, 2023) : placards muraux, planchers et greniers y offrent aux larves des fentes tranquilles.', source: INSEE },
    { valeur: '28,3 %', texte: 'comptent cinq pièces ou plus. Plus la maison est vaste, plus le noyau d’une infestation peut se trouver loin du papillon.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'pour la larve de la mite alimentaire, blanc sale à rosée : c’est elle qui mange, et c’est elle qui marche ensuite vers le plafond.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'pondus par une mite des vêtements sur une seule étoffe : un chapeau de feutre laissé au grenier fait un noyau très convenable.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Montmorency : où se niche le noyau, du bas de la ville à la forêt',
    intro: 'La commune s’étire sur cinq kilomètres et monte en trois paliers, de quarante-deux à cent soixante-seize mètres d’altitude. On n’y habite pas partout de la même manière, et l’objet oublié n’attend pas au même endroit.',
    zones: [
      {
        nom: 'Le bourg et ses anciens remparts',
        texte: 'Le bourg médiéval s’est serré derrière des **remparts** dont il subsiste des pans de pierre. Les **maisons de ville** y sont accolées, avec des pièces superposées et des murs communs. Dans un placard ménagé sous un escalier, un sac de farine peut glisser derrière une planche et n’être retrouvé qu’au prochain chantier. Nous démontons ce qui se démonte et nous éclairons le reste. Si le mur est partagé, un mot au voisin évite de chercher deux fois.',
        photo: photoVille('montmorency', 'remparts.jpg', 'Anciens remparts de pierre de Montmorency, longés par un escalier à rampe de fer', 'Les **anciens remparts** : dans les maisons serrées du bourg, un placard sous l’escalier peut cacher le noyau d’une infestation de mites.', 'Xavier Caré', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Anciens_Remparts_Montmorency.JPG'),
      },
      {
        nom: 'Les villas à colombages et leurs étages',
        texte: 'Autour du centre, des **demeures bourgeoises** ont gardé leur jardin, leurs pignons et leurs lucarnes. Une malle peut y avoir traversé plusieurs générations sans jamais quitter le dernier niveau. Châle, chapeau, édredon de plumes : chacun de ces objets constitue à lui seul un repas pour les larves de la mite des vêtements. Dans une telle maison, nous partons du haut. Un trou découvert au premier étage a pu commencer deux portes plus loin.',
        photo: photoVille('montmorency', 'maison-colombages.jpg', 'Maison à colombages rouges et blancs, pignon pointu et lucarne cintrée, à Montmorency', 'Une **maison à colombages** de Montmorency : derrière une lucarne, une malle de lainages peut nourrir des mites pendant deux ans.', 'Tournevoile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montmorency_-_Maison_rouge.jpg'),
      },
      {
        nom: 'L’ancienne gare et les premiers lotissements',
        texte: 'Un train surnommé le **Refoulons** grimpait jusqu’ici, de 1866 à 1954. Autour de son terminus, puis au **Mont-Griffard** et aux **Berceaux**, on a loti des parcs et bâti des maisons. Le foyer que nous y cherchons, lui, peut tenir dans un seau : graines pour les mésanges, croquettes, farine achetée en gros. Si vous le rangez au garage ou au sous-sol, commencez par soulever son couvercle avant de vider la cuisine.',
        photo: photoVille('montmorency', 'gare-ancienne.jpg', 'Carte postale ancienne de la gare de Montmorency et de son horloge', 'L’**ancienne gare** de Montmorency : dans les maisons bâties alentour, le noyau des mites de cuisine peut être un simple seau de graines.', 'Scanné par Claude_villetaneuse', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:ABEILLE_49_-_MONTMORENCY_-_La_Gare.JPG'),
      },
      {
        nom: 'La Châtaigneraie et les jardins voisins',
        texte: 'Les troncs tordus de la **Châtaigneraie** rappellent que l’on vit ici au contact des arbres. Un nid peut se construire dans l’angle d’un toit ou derrière un volet toujours clos. Quand les oiseaux sont partis, leurs **plumes** restent, et l’université du Kentucky cite ces nids abandonnés parmi les sources de mites des vêtements. Voilà un noyau que l’on ne soupçonne pas, puisqu’il n’est ni dans la penderie ni même, tout à fait, dans la maison.',
        photo: photoVille('montmorency', 'chataigneraie.jpg', 'Vieux châtaigniers tortueux de la Châtaigneraie de Montmorency en hiver', 'La **Châtaigneraie** en hiver : un nid déserté sous un toit proche peut être à l’origine de mites dans une chambre.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:La_Ch%C3%A2taigneraie_Montmorency1.JPG'),
      },
      {
        nom: 'Les Champeaux, des appartements à l’orée du bois',
        texte: 'Tout en haut, le quartier des **Champeaux** a surtout reçu des **logements collectifs** dans les années 1970, avant quelques pavillons. Un appartement n’a ni grenier ni cellier, donc moins de cachettes, mais il réunit la chaleur et les provisions dans une même cuisine. Le noyau se trouve alors à portée de main, sans être visible pour autant : au fond d’un tiroir, sous un plan de travail, dans une couronne d’épis accrochée au mur.',
        photo: photoVille('montmorency', 'foret-fougeres.jpg', 'Fougères dans un sous-bois de la forêt de Montmorency', 'La **forêt de Montmorency**, aux portes des Champeaux : un bouquet d’épis ou de fleurs séchées peut suffire à entretenir des mites alimentaires.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Foret_de_Montmorency_-_Fougeres.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Montmorency : deux fruits différents dans le même panier',
    intro: 'On les confond parce qu’on leur donne le même nom. Elles n’ont pourtant ni la même robe, ni le même garde-manger. Envoyez votre cliché par WhatsApp : nous vous disons lequel des deux insectes vous avez cueilli, gratuitement.',
    items: [
      {
        nom: 'La mite des denrées, à la robe bicolore',
        texte: 'Son avant est **gris clair**, son arrière tire sur le **cuivre**. Posée sur un carreau, la **pyrale des fruits secs** ressemble à un petit éclat de bois. Elle pond de **100 à 300 œufs**, qui s’ouvrent en **2 à 14 jours**. Le papillon ne s’attaque pas à vos réserves ; sa descendance, si. Il annonce qu’un paquet proche a déjà servi ou va servir.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** en gros plan : deux teintes bien séparées, la marque de la pyrale des fruits secs.' },
      },
      {
        nom: 'La même, tombée du placard',
        texte: 'Un insecte desséché dans un bol ou sur une tablette mérite un regard. La **frontière entre les deux couleurs** demeure lisible. Si vous en trouvez plusieurs au même endroit, remontez à la verticale : le dessus du meuble, la corniche, l’angle du plafond. C’est là que les larves repues montent filer leur cocon, assez loin du sac qui les a nourries.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : sa présence sous un meuble haut invite à regarder ce qui se trouve au-dessus.' },
      },
      {
        nom: 'La mite des étoffes, dorée d’un bout à l’autre',
        texte: 'Aucune tache, aucun contraste : la **mite des vêtements** est d’un doré égal et mesure **7 à 10 mm**. Dérangée, elle court se cacher dans un pli au lieu de voler vers la fenêtre. Elle n’avale rien une fois adulte. Ses larves, d’un blanc crème, atteignent environ **1,3 cm** et travaillent dans l’ombre, sans bruit ni odeur.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet doré uni, visible une seconde avant qu’elle ne gagne un pli.' },
      },
      {
        nom: 'La morsure et ce qu’il y a dedans',
        texte: 'Regardez le trou, puis ce qui l’entoure. Des **gaines de soie** collées à la laine, des **grains** assortis à la couleur du tissu, une usure qui suit la couture : les larves sont passées par là, attirées par les traces de transpiration. Quand il n’y a que des peaux hérissées de poils, l’auteur est un anthrène, et le traitement n’est pas le même.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine entamé** : le trou se voit, les larves et leur gaine de soie se cherchent dans les coutures.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des mites repoussent à Montmorency après un grand nettoyage',
    paras: [
      'On nettoie ce que l’on voit, et c’est bien compréhensible. Le placard brille, les pulls sont pliés, les papillons ont disparu. Trois semaines passent, puis l’un d’eux se pose sur la hotte. Le nettoyage n’était pas mauvais : il s’est arrêté avant le noyau. L’université du Kentucky est nette sur ce point, tuer les adultes ne résout rien aussi longtemps que **l’aliment infesté** reste dans la maison.',
      'Le noyau a une particularité, il est **banal**. Personne ne suspecte le sachet de noix acheté pour les fêtes, le thé rapporté de voyage, la boîte de chocolats entamée. Ce sont bel et bien des denrées que la mite alimentaire accepte, comme les légumes secs, les pâtes et les épices. Côté textile, même banalité : le feutre collé sous un pied de meuble, l’écharpe tombée derrière un radiateur, un coussin garni de plumes.',
      'Montmorency ajoute à cela des maisons où l’on peut **oublier une pièce**. Une chambre d’amis fermée neuf mois sur douze, un cabinet de toilette devenu débarras, un palier garni d’armoires : si votre logement en possède, ces lieux passent avant la chambre que vous occupez. Les vêtements portés régulièrement sont rarement touchés, d’après l’université du Kentucky. Cherchez ce qui ne sert pas.',
      'La **chaleur** fait le reste. Autour de vingt degrés, une mite alimentaire se reproduit en décembre comme en juin. Les larves de la mite des vêtements progressent d’autant mieux que l’on s’approche de 28 °C, par exemple contre un conduit ou au-dessus d’un radiateur. En haut de la ville, près de la forêt, il peut geler dehors sans que rien ne ralentisse à l’intérieur.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Montmorency (95160) : quatre gestes pour ôter le noyau',
    etapes: [
      { t: 'Regarder le fruit', x: 'Votre photo nous montre l’insecte, le paquet ou l’étoffe. Nous nommons l’espèce et donnons un prix, **dès 120 € TTC** quand une seule pièce est concernée. Pour une villa de trois niveaux ou un local professionnel, le devis est gratuit ([voir les tarifs mites](/tarifs/mites)).' },
      { t: 'Trouver le centre', x: 'Le technicien part de l’endroit où vous avez vu le plus d’insectes et élargit : étage du dessus, pièce voisine, garage, combles accessibles. Il ouvre, soulève, éclaire. Lorsqu’un objet réunit larves, soie et crottes fraîches, le centre est trouvé. Il peut y en avoir deux.' },
      { t: 'Ôter et nettoyer autour', x: 'L’objet sort de la maison, ou part en soin s’il a de la valeur. L’**aspirateur** passe dans les joints, la **vapeur sèche** sur les bois, tapis et sièges capables de la recevoir, le **froid** s’occupe des soieries et des fourrures. Une touche d’**insecticide** peut s’ajouter dans les fentes. Vos aliments, votre linge et votre lit en sont tenus éloignés.' },
      { t: 'Surveiller la repousse', x: 'Des **pièges à phéromones** attirent les mâles encore présents et nous disent si quelque chose a échappé à la visite. La **garantie d’un an** couvre cette période, avec un nouveau passage si besoin. Le technicien vous laisse aussi des consignes de rangement.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montmorency (95160) : cinq noyaux imaginés, cinq façons de les ôter',
    cas: [
      { t: 'La malle du dernier étage', x: 'Imaginons une villa où des pulls se trouent au premier, malgré une penderie irréprochable. La malle est juste au-dessus : cape de laine, col de fourrure, boîte à chapeau. Le tri se fait sur place, les pièces saines partent en sac étanche, les autres au froid ou à la poubelle. Le plancher et le dessous de la malle reçoivent le traitement, la penderie un contrôle.' },
      { t: 'La boîte à pâtisserie', x: 'Une situation type : clafoutis l’été, cakes l’hiver, et une boîte où s’alignent poudre d’amandes, pépites et fruits secs. Les larves ont tissé d’un sachet à l’autre. Nous jetons le lot, aspirons le fond du placard et ses perçages, puis chauffons les angles à la vapeur : le traitement suit le trajet des larves. Les nouveaux ingrédients iront dans des pots séparés.' },
      { t: 'La maison du bourg et le mur mitoyen', x: 'Supposons deux cuisines dos à dos, dans deux maisons accolées. La vôtre est vide de tout foyer, des papillons arrivent encore. Le technicien rédige ce qu’il a constaté et vous propose d’en parler à côté. Si le voisin ouvre ses placards, la source peut être recherchée des deux côtés du mur, et le traitement cesse d’être à recommencer.' },
      { t: 'Le salon et son tapis d’Orient', x: 'Un beau tapis, un buffet qui n’a pas bougé, une bande râpée le long du mur : voilà un scénario classique. Notre **exterminateur** dégage le meuble, aspire l’endroit et l’envers, vérifie que les couleurs supportent la vapeur sèche. Un tapis précieux peut être orienté vers le froid. La lame de parquet voisine n’est pas oubliée.' },
      { t: 'Le logement vide entre deux occupants', x: 'La commune compte **803 logements vacants** (Insee, 2023). Prenons l’un d’eux, meublé, volets clos : un plaid sur un lit, un reste de semoule en cuisine. À la réouverture, les deux espèces peuvent être là. L’appartement libre permet de tout déplacer et de mener le traitement dans de bonnes conditions, avant l’entrée du prochain locataire.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Montmorency : qui paie, selon l’endroit où se trouvait le noyau ?',
    paras: [
      'La réponse suit l’objet. Si le foyer est **à vous**, sachet d’épicerie, manteau, tapis, l’élimination des mites vous incombe, locataire ou propriétaire. À Montmorency, **58,2 %** des ménages possèdent leur logement : la question se pose alors rarement, sauf au moment d’un achat, lorsque le vendeur laisse des meubles.',
      'Si le foyer est **au logement**, tout change. Un placard fixe déjà habité, une moquette grignotée le jour de l’entrée dans les lieux : le bailleur doit livrer un bien exempt de nuisibles et de parasites, selon l’article 6 de la loi du 6 juillet 1989. Le site service-public.fr range aussi l’absence d’animaux nuisibles parmi les critères de décence. Une lettre, deux photos, une date, et la demande est fondée.',
      'Si le foyer est **à tout le monde**, comme un nid dans la toiture d’un immeuble ou un local commun encombré, contactez le **syndic**. Les frais de désinsectisation des parties communes peuvent être récupérés auprès des locataires. Notre dossier [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie) reprend ces trois cas avec des exemples.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des mites à Montmorency ?', a: 'Le premier prix est de **120 € TTC**, pour une cuisine ou une penderie. Si l’infestation occupe plusieurs niveaux d’une maison, nous chiffrons l’ensemble gratuitement avant de nous déplacer ([tarif du traitement contre les mites](/tarifs/mites)).' },
    { q: 'Les cerises séchées peuvent-elles attirer des mites ?', a: 'Comme tous les **fruits secs**, oui. C’est même la spécialité que rappelle le nom de la pyrale. Un bocal de cerises séchées bien fermé ne pose aucun problème ; un sachet plié au fond d’une corbeille, si. Contrôlez aussi les amandes et les noix rangées à côté, exposées de la même façon.' },
    { q: 'J’ai une villa ancienne sur trois niveaux : inspectez-vous toutes les pièces ?', a: 'Nous inspectons celles qui ont un rapport possible avec le foyer, plus les réserves : grenier, cave, dressing, chambre d’amis. Vous nous guidez en indiquant ce qui reste fermé. La durée du traitement est prise en compte dans le devis, pas découverte en cours de route.' },
    { q: 'Mon appartement est aux Champeaux, au dernier étage : pourquoi y vois-je des mites en plein hiver ?', a: 'Parce que votre cuisine ne connaît pas l’hiver. Autour de **20 °C**, les papillons de la mite alimentaire continuent d’éclore. L’altitude du quartier ou le froid du dehors n’y changent rien. Il y a, quelque part chez vous ou chez un voisin, une denrée sèche qui les nourrit.' },
    { q: 'Un nid d’oiseau est resté sous mon toit, près de la forêt : dois-je l’enlever ?', a: 'S’il est **abandonné**, le retirer supprime une réserve de plumes et de débris. S’il est encore habité, on n’y touche pas et l’on attend. Pendant l’inspection, nous regardons si des larves sont passées du nid à la pièce située dessous.' },
    { q: 'Nous avons acheté une maison meublée à Montmorency : par quoi commencer ?', a: 'Par les textiles et les sièges, avant d’apporter les vôtres. Sortez les tapis, retournez les coussins, videz les armoires en gardant ce qui vous plaît dans des sacs fermés. Une maison encore peu occupée se traite plus simplement que le jour où deux mobiliers s’y mélangent.' },
    { q: 'Mes voisins du bourg partagent un mur avec moi : doivent-ils être prévenus ?', a: 'Oui, si les papillons persistent alors que vos réserves sont contrôlées. Une mite alimentaire vole et peut entrer par une fenêtre ou une fissure. Une conversation franche fait gagner du temps, et rien n’oblige à parler de propreté : n’importe quelle cuisine peut recevoir un paquet infesté.' },
    { q: 'Je garde des robes et des costumes de famille : comment les conserver sans mites ?', a: 'Propres d’abord, car la transpiration attire les larves. Puis secs, puis enfermés dans une housse étanche. Si une pièce vous paraît suspecte, réservez-lui un séjour au congélateur : **deux semaines ou plus**, de −18 à −20 °C, dans un emballage hermétique.' },
    { q: 'Peut-on se garer facilement pour une intervention dans les rues en pente ?', a: 'Nous nous adaptons. Signalez-nous un accès étroit, une sente ou une cour à franchir, afin que le matériel soit réparti en conséquence. Le véhicule peut être banalisé si vous préférez que la visite reste discrète.' },
    { q: 'La maison de ma tante est fermée depuis des mois : les mites peuvent-elles y vivre ?', a: 'Celles des vêtements, oui, si elles y trouvent laine ou plumes : leur cycle peut durer jusqu’à **deux ans**. Celles de la cuisine ont besoin d’une denrée et d’une certaine tiédeur. Avant d’aérer et de secouer les tissus, prenez quelques photos pour nous.' },
    { q: 'Pourquoi trouve-t-on des trous dans un seul pull de la pile ?', a: 'Les larves choisissent. Un pull rangé après avoir été porté les intéresse davantage que son voisin fraîchement lavé, et la laine plus que la fibre synthétique. Contrôlez tout de même la pile entière, surtout les cols et les coutures, où se cachent les gaines de soie.' },
    { q: 'La semoule et le riz peuvent-ils être sauvés en les passant au tamis ?', a: 'Nous le déconseillons. Le tamis retient les larves visibles et la soie, mais laisse filer les œufs et les crottes. Une denrée où l’on a vu des fils se jette dans un sac fermé. Les paquets intacts, eux, se versent dans un récipient étanche après contrôle.' },
    { q: 'Écraser tous les papillons finit-il par épuiser la population ?', a: 'Non. Chaque femelle a pu pondre avant que vous ne la voyiez, et les larves sont à l’abri. C’est le défaut des solutions qui visent les adultes, aérosols compris. Un traitement utile retire la nourriture des larves et s’occupe de leurs abris.' },
    { q: 'Le cuir et la fourrure sont-ils concernés au même titre que la laine ?', a: 'Oui, ainsi que la soie, le feutre et les plumes. Un manteau doublé, une peau posée sur un fauteuil ou une paire de gants anciens peuvent constituer le foyer. Le coton et les fibres synthétiques n’entrent pas dans cette liste de matières animales.' },
    { q: 'Le lavage à chaud suffit-il pour un vêtement attaqué ?', a: 'Pour le vêtement, oui, si l’étiquette l’autorise ; le nettoyage à sec convient aux autres. Pour l’armoire, non. Des œufs et des larves peuvent rester dans les rainures ou dans les pièces voisines. Les deux doivent être traités ensemble, sans quoi le pull propre retourne dans un meuble infesté.' },
    { q: 'Où va l’insecticide quand vous en utilisez ?', a: 'Dans les fentes, derrière les plinthes et sous les meubles, en petite quantité, posé par un technicien Certibiocide. Les denrées, les vêtements et la literie n’en reçoivent jamais. Pour certaines pièces, l’aspiration et la vapeur sèche suffisent, et nous nous en tenons là.' },
    { q: 'Quelle différence avec les anthrènes, dont on me parle aussi ?', a: 'L’anthrène est un coléoptère dont la larve, **velue**, dévore les mêmes lainages. Elle abandonne des mues, sans filer de soie. La mite des vêtements, elle, laisse des gaines et des toiles. L’un et l’autre se traitent, avec une recherche menée différemment.' },
    { q: 'Que se passe-t-il si je vois encore une mite un mois après ?', a: 'Une seule, sans larve ni fil frais, provient probablement d’un cocon formé avant le traitement. Notez le jour et gardez un œil sur le piège. Si d’autres suivent, téléphonez : la garantie d’un an sert précisément à vérifier qu’aucun second noyau ne subsiste.' },
    { q: 'Quelles communes autour de Montmorency desservez-vous pour les mites ?', a: 'Nous avons une page pour [Soisy-sous-Montmorency](/mites/soisy-sous-montmorency), [Deuil-la-Barre](/mites/deuil-la-barre), [Domont](/mites/domont) et [Saint-Brice-sous-Forêt](/mites/saint-brice-sous-foret). Plus loin, le [service mites](/services/mites) couvre toute l’Île-de-France.' },
    { q: 'Quelle photo vous envoyer si je n’ai pas réussi à attraper l’insecte ?', a: 'Celle de ses traces : fils dans un sachet, trou vu de près avec une pièce de monnaie pour l’échelle, cocon dans un angle. Ajoutez une vue large de la pièce. Envoyez le tout par WhatsApp au **07 68 07 72 19**, le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Montmorency (Val-d’Oise)', 'relief, bourg, remparts, lotissements, Champeaux, cerises, Refoulons'),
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
      titre: 'Se débarrasser des mites à Montmorency (95160) : la chair, le noyau, et le reste en 7 points',
      points: [
        '**Ce que vous voyez** : un papillon, un ver, un trou. C’est la chair.',
        '**Ce qu’il faut trouver** : la denrée, l’étoffe ou le nid où grandissent les larves.',
        '**Où, dans une maison ancienne** : malle, placard d’escalier, chambre fermée, dessous de tapis.',
        '**Où, dans un appartement** : tiroir bas, dessus de meuble haut, décoration séchée, penderie du couloir.',
        '**Comment** : retrait, aspiration, vapeur sèche, froid, et insecticide dans les seules fentes.',
        '**Combien** : dès 120 € TTC, devis gratuit pour une maison ([tous les prix](/tarifs/mites)), garantie 1 an.',
        '**Urgence** : joignables tous les jours, jours fériés compris, sans tarif spécial.',
      ],
    },
    barometre: 'Chaque durée et chaque mesure de cette page renvoie à une source publique, citée à la fin. Nos articles vont plus loin sur [l’origine des mites alimentaires](/blog/mites-alimentaires-cuisine) et sur [la protection des lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Ni gris et cuivre, ni doré ? Votre visiteur est peut-être un autre insecte de placard. Comparez-le à ceux de notre [guide d’identification en images](/identifier-nuisible).',
    methodes: {
      titre: 'Quel traitement anti-mites choisir quand le noyau est fragile, lourd ou inaccessible ?',
      intro: 'On n’extrait pas un foyer d’un tapis noué comme on sort un sac de farine. La technique dépend de ce que l’on veut sauver, et de ce que l’on accepte de perdre.',
      items: [
        { t: 'Le foyer se jette', x: 'Farine tissée, écharpe en lambeaux, nid vide : un sac noué, une sortie immédiate, puis un aspirateur dans les moindres joints. C’est le cas le plus simple et celui qui coûte le moins de temps.' },
        { t: 'Le foyer est un meuble', x: 'Fauteuil, banquette, armoire massive : la **vapeur sèche** entre dans les coutures et les assemblages que le suceur n’atteint pas. On essaie d’abord un coin caché, car un vernis ancien ou un velours n’apprécie pas toujours la chaleur.' },
        { t: 'Le foyer est précieux', x: 'Fourrure, soie, chapeau, tapisserie : le **froid** préserve la matière. Il faut un sac sans fuite et de la constance, au minimum quatorze jours. Les objets trop grands demandent une autre solution, que nous étudions avec vous.' },
        { t: 'Le foyer est dans la maçonnerie', x: 'Fissure, dos de lambris, vide sous un plancher : l’**insecticide** ciblé prend ici tout son sens. Le technicien l’injecte à l’endroit utile, sans arroser la pièce, et vous précise quand elle peut être réoccupée.' },
        { t: 'Le foyer est introuvable', x: 'Cela arrive au début. Des **pièges à phéromones** répartis dans plusieurs pièces indiquent celle où les mâles sont les plus présents. Ils n’éliminent pas l’infestation ; ils resserrent la recherche.' },
      ],
    },
    pourquoi: {
      titre: 'Confier vos mites à notre société de désinsectisation à Montmorency : ce qui fait la différence',
      items: [
        { t: 'Un regard entraîné', x: 'Une gaine de soie de la couleur d’un manteau échappe à qui ne l’a jamais vue. Nos techniciens savent où elle se colle.' },
        { t: 'Le respect des maisons anciennes', x: 'Parquets, boiseries, tissus tendus : nous testons avant de chauffer, et nous vous disons quand il vaut mieux s’abstenir.' },
        { t: 'Un seul rendez-vous, deux espèces', x: 'Cuisine et penderie atteintes en même temps ? Les deux enquêtes se mènent lors de la visite, sans être confondues.' },
        { t: 'Une somme annoncée', x: 'Le prix vous est donné sur photos, avant le déplacement. Dimanche soir ou jeudi matin, il est identique.' },
        { t: 'Des réponses en français clair', x: 'Pourquoi cette méthode, pourquoi pas une autre, quoi garder, quoi jeter : vous décidez en connaissance de cause.' },
        { t: 'Douze mois de recul', x: 'La garantie nous engage bien après la visite. Une attestation de traitement est disponible sur demande.' },
      ],
    },
    attente: {
      titre: 'En attendant votre rendez-vous à Montmorency : approcher du noyau sans l’éparpiller',
      faire: [
        'Repérer la pièce où vous voyez **le plus** d’insectes, puis celle d’à côté.',
        'Glisser l’étoffe trouée dans un **sac transparent**, bien fermé.',
        'Vérifier noix, thé, chocolat et **fleurs séchées**, pas seulement la farine.',
        'Ouvrir les volets d’une **chambre fermée** et regarder le tapis à la lampe.',
        'Photographier l’insecte, ses **ailes** surtout, avant de l’écraser.',
      ],
      eviter: [
        'Brosser un manteau atteint dans la **penderie**.',
        'Pulvériser un produit sur les **étagères à provisions**.',
        'Descendre la malle du grenier **à travers les chambres** sans l’avoir emballée.',
        'Déloger un nid où des **oiseaux** entrent encore.',
        'Conclure que tout est fini parce que **rien ne vole** pendant une semaine.',
      ],
      note: 'Si vos trous s’accompagnent de petites dépouilles poilues, lisez notre page sur [les anthrènes, leur origine et leur traitement](/blog/anthrenes-origine-traitement) avant de poursuivre les recherches.',
    },
    tarifsIntro: 'À Montmorency, le tarif varie surtout avec la taille du logement et la nature de ce qu’il faut préserver. Un studio du bas de la ville et une villa à combles ne demandent pas le même travail. Quelques photos nous suffisent pour vous répondre.',
    garantie: {
      titre: 'Et si un second noyau se réveille à Montmorency ? Un an de garantie',
      paras: [
        'Dans une grande maison, deux foyers peuvent coexister, l’un actif, l’autre plus lent. Le premier est retiré, le second se manifeste au bout de quelques mois. Vous n’y êtes pour rien, et c’est la raison d’être d’une garantie longue.',
        'Après le traitement, vous nous signalez toute larve vivante, tout fil récent, toute hausse des captures dans les pièges. Nous revenons durant **l’année entière** qui suit le traitement, nous cherchons ce qui restait et nous traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Montmorency : tables, résidences et boutiques face aux mites',
      intro: 'La ville est résidentielle, avec des commerces de proximité dans son centre et des établissements d’accueil. Pour eux, nous établissons un devis après visite ou sur photos ([intervenir chez les professionnels](/professionnels)).',
      items: [
        { t: 'Restaurants du centre', x: 'Réserve étroite, stock qui tourne, horaires serrés : nous passons entre deux services. Le contrôle porte sur les sacs entamés, les étagères et les angles de plafond. L’attestation complète votre plan d’hygiène, au titre du règlement (CE) n° 852/2004.' },
        { t: 'Boulangeries et chocolateries', x: 'Farine complète, praliné, fruits confits : la pyrale y trouve tout ce qu’elle aime. Les lots douteux sont écartés avec votre accord, puis les fentes du laboratoire sont assainies.' },
        { t: 'Résidences pour personnes âgées', x: 'Chaque résident arrive avec ses lainages et son fauteuil. Nous donnons priorité à la **vapeur sèche** et au **froid** dans les chambres, en lien avec la direction, sans perturber les soins.' },
        { t: 'Antiquaires et tapissiers', x: 'Un siège à regarnir peut arriver habité. Un examen à la réception, un local d’attente et un traitement par le froid ou la vapeur préviennent la contagion au reste de l’atelier.' },
      ],
    },
    prevention: {
      titre: 'Cueillir sans semer : cinq réflexes pour ne plus nourrir les mites à Montmorency',
      items: [
        { t: 'Vider les coupes et les corbeilles', x: 'Noix, amandes et fruits séchés laissés en décoration deviennent un garde-manger. Servez-en peu, rangez le reste sous couvercle.' },
        { t: 'Visiter la chambre d’amis', x: 'Deux fois par an, on retourne le tapis, on aspire dessous, on ouvre la penderie. On repère ainsi un dégât avant qu’il ne s’étende.' },
        { t: 'Mettre une étiquette à la malle', x: 'Contenu, date du dernier contrôle, date du dernier lavage. Une malle sans date est une malle à ouvrir.' },
        { t: 'Renoncer aux épis dans l’entrée', x: 'Couronnes de blé et bouquets séchés peuvent héberger des mites alimentaires. Choisissez un autre décor, ou inspectez-les à chaque saison.' },
        { t: 'Laver avant l’été', x: 'Écharpes, plaids, manteaux : un vêtement propre et sec attire moins. Une housse fermée fait le reste jusqu’à l’automne.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montmorency (95160) : quand le fruit est déjà gâté',
      paras: [
        'Des larves découvertes dans la réserve d’un traiteur à la veille d’une réception, une tapisserie de famille qui tombe en poussière, une chambre d’enfant où volent dix papillons : dans ces situations d’**urgence**, nous répondons le soir et le week-end, au tarif de tous les jours.',
        'Au **07 68 07 72 19**, un **exterminateur de mites** vous indique ce qu’il faut isoler tout de suite, puis vous propose un passage à Montmorency. Une photo jointe sur WhatsApp accélère les choses.',
      ],
    },
    mairieNote: 'La **mairie** de Montmorency n’intervient pas pour des mites chez un particulier. Un locataire écrit à son **propriétaire**, un copropriétaire à son **syndic**. Si un logement voisin, insalubre ou laissé sans entretien, attire des insectes dans tout l’immeuble, le service d’hygiène communal peut être alerté.',
  },
}

export default fiche
