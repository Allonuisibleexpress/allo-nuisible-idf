// Mites à Thiais (94320). Angle : la question des quantités (gros achats, stocks, réserves de jardin), sur trois niveaux de relief.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/thiais.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94073', 'Thiais')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Cinq kilos de riz, trois paquets de farine, un placard de manteaux que l’on ne met plus : les mites prospèrent sur ce que l’on possède en trop. À Thiais, nous cherchons le stock qui les nourrit, nous l’assainissons, et nous vous aidons à ne garder que l’utile.',
  societe: {
    titre: 'Mites à Thiais (94320) : pour notre société de désinsectisation, tout part du stock',
    paras: [
      'Une denrée achetée le lundi et finie le dimanche n’a pas le temps d’élever des mites. Un sac ouvert depuis trois mois, si. La **mite alimentaire** a besoin de quelques semaines pour boucler une génération, la **mite des vêtements** d’un mois au minimum et parfois de deux ans. Dans les deux cas, leur meilleure alliée est la **réserve qui ne tourne pas**. Notre **société de désinsectisation** commence donc par une question inhabituelle : depuis quand est-ce là ?',
      'La ville s’y prête. Thiais compte **32 918 habitants** sur **6,42 km²** (Insee) et participe à l’un des grands pôles commerciaux du département, entre Belle Épine et le marché de Rungis. Faire le plein y est facile. Une maison du coteau ou de Grignon peut ajouter un garage et un cellier, un appartement des Grands Champs une cave d’immeuble : un paquet s’y fait vite oublier.',
      'Titulaires du **Certibiocide**, nos techniciens rejoignent Thiais depuis **Saint-Maurice** tous les jours, week-end compris. Ils règlent aussi les cas voisins : lainage troué par une larve à poils, voyez les [anthrènes à Thiais](/anthrenes/thiais) ; sac de riz percé et crottes au fond du cellier, voyez les [souris à Thiais](/souris/thiais).',
    ],
  },
  chiffres: [
    { valeur: '6,42 km²', texte: 'pour 32 918 Thiaisiens, soit 5 124 habitants au km² : une commune où la maison garde sa place, avec ses rangements en plus.', source: GEO },
    { valeur: '24 %', texte: 'des logements environ sont des maisons, et 72,5 % des appartements. Le stock se cache au garage dans un cas, à la cave dans l’autre.', source: wiki('Thiais', 'habitat, relief, commerces') },
    { valeur: '30 à 300 jours', texte: 'pour un cycle de mite alimentaire. Une denrée oubliée pendant des mois peut avoir nourri plusieurs générations.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au moins au congélateur, entre −18 et −20 °C, pour assainir un textile. On traite donc une petite série, pas une penderie entière.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Plateau, coteau, vallée : où chercher le stock qui nourrit les mites à Thiais',
    intro: 'Le plateau de Longboyau, la pente vers la Seine, la plaine de Grignon : la géographie de Thiais compte trois marches. À chacune correspondent des logements, donc des façons différentes de stocker.',
    zones: [
      {
        nom: 'Belle Épine et la RD7',
        texte: 'Autour du centre commercial et de la **RD7**, le sujet concerne d’abord les professionnels : réserves de restauration, arrière-boutiques, portants serrés. Une livraison peut apporter des dizaines d’unités d’un coup, et un seul lot douteux suffit à semer le trouble. Pour un client, le réflexe utile se joue au retour : inspecter à la lumière ce que l’on a pris en grande quantité, **avant** de le ranger derrière les anciens paquets. C’est à ce moment que l’on isole le mieux une denrée suspecte.',
        photo: photoVille('thiais', 'rd7-belle-epine.jpg', 'La RD 7 à Thiais vue depuis la passerelle de Belle Épine', 'La **RD7 à Belle Épine** : au retour des grandes courses, un contrôle des paquets limite l’entrée des mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_D7_vue_depuis_Passerelle_Belle_%C3%89pine_-_Thiais_(FR94)_-_2021-12-31_-_1.jpg'),
      },
      {
        nom: 'Les Grands Champs',
        texte: 'Sur le plateau, ce grand ensemble fait l’objet d’un projet de réaménagement. Si vous changez d’appartement, les cartons s’accumulent, et leur contenu **voyage avec ses insectes**. Avant de fermer une boîte, regardez les lainages un à un et finissez les produits secs au lieu de les emporter. Dans le nouveau logement, gardez les textiles emballés jusqu’à ce que les placards aient été aspirés. Nous pouvons contrôler l’ancienne adresse, la nouvelle, ou les deux.',
        photo: photoVille('thiais', 'rue-des-grands-champs.jpg', 'Barre d’immeubles et résidences récentes de la rue des Grands-Champs à Thiais', 'La **rue des Grands-Champs** : un déménagement est l’occasion de laisser les mites derrière soi, si l’on trie avant d’emballer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Grands_Champs_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'La place du Marché et le centre',
        texte: 'Épices, fruits secs, légumes secs, thé : l’achat au poids a ses qualités et une exigence, le **contenant**. Un sachet en papier posé dans un tiroir n’arrête pas une larve. Nous recommandons d’acheter peu et de verser sans tarder dans un bocal propre, après un regard sur le produit. Dans les immeubles du centre, nous vérifions en outre le fond des tiroirs, où des grains tombés composent un petit stock dont personne n’a conscience.',
        photo: photoVille('thiais', 'place-du-marche.jpg', 'Façades blanches à pignons et balcons de la place du Marché à Thiais', 'La **place du Marché** : fruits secs et épices achetés au poids passent directement au bocal, sans étape au tiroir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_March%C3%A9_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'La rue de la Saussaie et les pavillons',
        texte: 'Thiais organise depuis 1977 une fête du **jardinier amateur**. Si vous jardinez, votre abri contient peut-être des graines, des épis à sécher ou de quoi nourrir les oiseaux. Pour une mite alimentaire, ces sachets valent une épicerie. Nous vous proposons de les regrouper dans une caisse hermétique, puis de la garder à distance de la cuisine. À l’intérieur de la maison, un second stock nous intéresse : couvertures et manteaux de laine, qui relèvent de l’autre mite.',
        photo: photoVille('thiais', 'rue-de-la-saussaie.jpg', 'Les haies de conifères, les murets à piliers de brique et les pavillons de la rue de la Saussaie à Thiais', 'La **rue de la Saussaie** : dans une maison avec jardin, la caisse à graines se contrôle comme un placard de cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saussaie_-_Thiais_(FR94)_-_2021-03-12_-_1.jpg'),
      },
      {
        nom: 'Grignon et le bas de la ville',
        texte: 'L’ancien hameau agricole, partagé avec Orly, a vu fermer sa dernière ferme dans les années 1980. Si votre maison possède une dépendance, celle-ci peut servir de **deuxième grenier** : tapis roulés, objets en cuir, vestes de laine, plumes d’un nid abandonné. Ce sont des matières que mangent les larves de la mite des vêtements. Nous demandons à y entrer dès qu’une chambre présente des dégâts que la penderie n’explique pas.',
        photo: photoVille('thiais', 'rue-du-pave-de-grignon.jpg', 'Le long mur de pierre et les pavillons de la rue du Pavé-de-Grignon à Thiais', 'La **rue du Pavé-de-Grignon** : une dépendance pleine de vieux textiles peut entretenir les mites de toute une maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pav%C3%A9_Grignon_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Denrées ou garde-robe ? Quatre photos pour désigner le stock touché à Thiais',
    intro: 'L’espèce vous dit quel stock inspecter. Inutile de tout retourner : identifiez d’abord, ouvrez ensuite. En cas d’hésitation, transmettez votre photo, l’avis ne coûte rien.',
    items: [
      {
        nom: 'Aile grise et cuivre : inspectez les produits secs',
        texte: 'La pyrale des fruits secs affiche un **contraste franc** entre l’avant clair et l’arrière couleur de vieux cuivre. Une femelle qui pond **100 à 300 œufs** dans un sac de cinq kilos y installe toute sa descendance. Commencez par les plus gros volumes, puis par les plus anciens. Les petits sachets neufs viennent après.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : elle désigne le stock alimentaire, du riz aux graines du jardin.' },
      },
      {
        nom: 'Une mite morte sous un sac : datez le stock',
        texte: 'Un cadavre isolé ou une dizaine : la quantité renseigne. **Plus les insectes sont abondants, plus l’infestation a de l’âge**, note l’université du Kentucky. Relevez la date inscrite sur le paquet le plus proche. Elle aide à savoir si vous avez affaire à une arrivée récente ou à un foyer installé depuis des mois.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : combien y en a-t-il, et sous quel paquet ? Les deux réponses comptent.' },
      },
      {
        nom: 'Papillon doré uni : inspectez la garde-robe',
        texte: 'Entre **7 et 10 mm**, sans tache ni bande, couleur de blé mûr. La mite des vêtements s’éclipse au premier rai de lumière. Un adulte aperçu dans un placard serré indique qu’il faut **alléger** : sortez les vêtements par petits groupes et observez ceux du fond, que l’on ne touche plus. L’insecte ailé ne mange pas ; ses larves, si.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle profite des penderies trop pleines, où rien ne bouge.' },
      },
      {
        nom: 'Lainage entamé : comptez les pièces atteintes',
        texte: 'Un seul pull touché, ou toute la pile ? La réponse fixe l’ampleur du traitement. Repérez les **galeries de soie**, les grains de la teinte du vêtement et les manques aux coutures, au col et aux revers. Un vêtement intact mais posé contre une pièce rongée doit être assaini avec elle. Sans soie, avec des mues velues, pensez à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage entamé** : la pièce voisine, même sans trou, se traite en même temps.' },
      },
    ],
  },
  local: {
    titre: 'Combien de temps, combien de kilos ? Le calcul des mites à Thiais',
    paras: [
      'Prenons un exemple chiffré. Un cycle typique de mite alimentaire dure environ **50 jours**, et il peut descendre à **25** dans de bonnes conditions. Un sachet consommé en deux semaines sort donc du placard avant que l’insecte n’ait bouclé son développement. Un grand sac entamé à l’automne et terminé au printemps lui laisse, lui, tout l’hiver. Ce n’est pas le magasin qui fait la différence, c’est la **durée de séjour chez vous**.',
      'Le même raisonnement vaut pour la laine. L’université du Kentucky observe que les vêtements **portés régulièrement** sont rarement atteints. Une garde-robe où chaque pièce sert est donc peu exposée ; une réserve de manteaux gardés « au cas où » devient un garde-manger. Trier n’est pas qu’une affaire de place : c’est retirer aux larves une partie de leur nourriture.',
      'Vient ensuite la question des **contenants**. Un grand volume réparti en cinq boîtes hermétiques ne perd qu’une boîte si l’une est contaminée. Le même volume dans un seul sac ouvert se perd en entier. Pour les textiles, la logique est identique : plusieurs housses plutôt qu’une malle, avec une étiquette qui indique le contenu et la date du dernier lavage.',
      'Il y a enfin ce que l’on n’a **pas choisi de stocker** : grains tombés sous un tiroir, paquet glissé derrière un meuble, décoration de fleurs séchées, vieux tapis posé sur un autre. Ces quantités semblent dérisoires, elles peuvent pourtant maintenir un foyer. Après le tri visible, notre technicien consacre une partie de la visite à ces stocks involontaires.',
    ],
  },
  intervention: {
    titre: 'Notre méthode à Thiais (94320) : évaluer le stock, puis engager le traitement anti-mites',
    etapes: [
      { t: 'Estimer', x: 'Une photo de l’insecte, une autre du placard ou de la réserve, et une idée des volumes. Nous vous donnons l’espèce et le prix : la formule de départ est à **120 € TTC pour une pièce**, tandis qu’une maison complète ou un commerce passe par un devis gratuit ([détail des tarifs](/tarifs/mites)).' },
      { t: 'Séparer', x: 'Sur place, le stock est divisé en trois parts : sain, à surveiller, infesté. La première est mise à l’abri, la dernière quitte le logement en sac fermé. Cette séparation évite de jeter par peur des denrées ou des vêtements parfaitement utilisables.' },
      { t: 'Traiter ce qui reste', x: 'Le contenant compte autant que le contenu. Placards, tringles et sols sont **aspirés**, les supports résistants passent à la **vapeur sèche**, les textiles délicats au **froid**. Dans une fente encore active, le technicien peut placer un **insecticide** en faible étendue, à distance de tout aliment, vêtement ou literie.' },
      { t: 'Vérifier dans la durée', x: 'Un **piège à phéromones** renseigne sur les mâles restants. Vous notez les captures, nous les interprétons. L’ensemble est couvert **douze mois** par notre garantie, avec retour si besoin, et vous recevez une attestation sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Thiais (94320) : cinq stocks types passés au crible',
    cas: [
      { t: 'Le sac de riz de dix kilos', x: 'Exemple type : il est posé au sol du cellier, replié sur lui-même, et des fils tapissent l’intérieur. Le tamiser pour en sauver une partie serait une erreur. Nous le faisons partir entier, puis nous contrôlons les paquets situés dans la même pièce et les angles au-dessus.' },
      { t: 'La penderie des grandes occasions', x: 'Costumes, étoles, robe de cérémonie : imaginons des vêtements superbes, donc rarement portés. Une larve y est tranquille. Chaque pièce est sortie et examinée, les plus fragiles sont orientées vers le froid ou le nettoyage à sec, et le meuble est traité à vide.' },
      { t: 'La caisse du jardinier', x: 'Dans cette hypothèse, des papillons apparaissent chaque fois que l’on ouvre l’abri. Les sachets de graines entamés sont le foyer. On garde ceux qui sont intacts dans une boîte étanche ; pour un petit lot douteux, quatre jours à −18 °C sont indiqués. L’abri est ensuite aspiré.' },
      { t: 'Les cartons d’un relogement', x: 'Supposons une famille qui emménage avec vingt cartons et repère un trou sur le premier pull déballé. Nous conseillons de suspendre le rangement, ouvrons les autres cartons de textiles, et traitons les placards vides avant que les vêtements n’y entrent.' },
      { t: 'La réserve d’une cuisine professionnelle', x: 'Situation type : plusieurs références de farine, une seule touchée. Le lot est mis de côté, son numéro relevé, les étagères aspirées. Le traitement des fentes a lieu hors service, et les pièges posés au plus près des livraisons surveillent la suite.' },
    ],
  },
  quiPaie: {
    titre: 'Qui doit payer le traitement des mites à Thiais ? Cherchez à qui appartient le stock',
    paras: [
      'Un repère simple : en général, **la réserve infestée désigne le payeur**. Vos courses, vos vêtements, vos graines relèvent de vous, locataire ou propriétaire occupant. Le bailleur n’a pas à supporter un foyer né d’un achat ou d’un rangement.',
      'Mais si la réserve appartenait au **précédent occupant**, moquette laissée en place, placards non vidés, tapis abandonné dans une dépendance, la responsabilité peut se déplacer. Le logement doit être remis exempt d’infestation, en vertu de l’article 6 de la loi du 6 juillet 1989, et répondre aux critères de décence rappelés par service-public.fr. Photographiez avant de jeter, puis écrivez au propriétaire.',
      'Quand le stock se trouve dans un **espace collectif**, local à encombrants ou cave commune, c’est au gestionnaire de le faire évacuer et traiter. La désinsectisation de ces lieux compte parmi les charges que le bailleur peut récupérer. Notre guide [nuisibles : locataire, bailleur ou copropriété ?](/blog/nuisibles-location-copropriete-qui-paie) indique comment formuler la demande.',
    ],
  },
  faq: [
    { q: 'Acheter en grande quantité à Belle Épine ou ailleurs favorise-t-il les mites ?', a: 'Le lieu d’achat n’y est pour rien, la durée de conservation si. Un gros volume reste ouvert plus longtemps. Répartissez-le en plusieurs boîtes hermétiques dès votre retour, contrôlez chacune du regard, et notez la date. Vous limiterez la perte si l’une d’elles est atteinte.' },
    { q: 'La proximité du marché de Rungis attire-t-elle les mites à Thiais ?', a: 'Aucune de nos sources ne l’établit. Une mite alimentaire se développe dans la denrée où elle est née, puis cherche un angle pour son cocon. Si vous en voyez chez vous, commencez par vos placards. Le voisinage d’une zone alimentaire ne dispense pas de cette vérification.' },
    { q: 'Je suis relogé aux Grands Champs : comment ne pas emporter de mites ?', a: 'Terminez les produits secs entamés avant de partir, lavez les lainages, puis emballez-les dans des sacs étanches. Dans le nouvel appartement, aspirez et inspectez les placards vides. Si un carton vous semble suspect, laissez-le fermé et envoyez-nous une photo.' },
    { q: 'Je garde des graines de potager à Thiais : peuvent-elles être infestées ?', a: 'C’est possible, un stock de graines peut nourrir des larves. Ouvrez les sachets au-dessus d’une feuille blanche et cherchez fils, grumeaux ou mues. Rangez les sains dans une boîte à joint. Pour un sachet suspect, le congélateur à −18 °C pendant quatre jours est la référence.' },
    { q: 'Ma dépendance à Grignon contient de vieux tapis : faut-il la faire traiter ?', a: 'Pas forcément, il faut d’abord la faire examiner. Si les tapis sont en laine et portent des fourreaux de soie, ils peuvent alimenter les mites de la maison. Le plus simple est de réduire le stock, puis de traiter le local si des larves sont encore présentes.' },
    { q: 'Je tiens une boutique dans la zone commerciale : comment protéger une réserve de vêtements ?', a: 'Isolez les retours et les lots anciens, contrôlez les matières animales à la réception, desserrez les portants. Nous pouvons inspecter la réserve avant l’ouverture, poser un suivi par pièges et traiter les plinthes. Le prix dépend de la surface, sur devis.' },
    { q: 'Mon armoire en cèdre suffit-elle à protéger une réserve de lainages ?', a: 'Rarement, selon l’université du Kentucky. Mieux vaut un vêtement propre, une housse fermée et une penderie que l’on ouvre. Si des larves sont déjà là, le bois ne les fera pas partir : il faut vider le meuble, assainir les textiles et traiter les fentes.' },
    { q: 'À partir de quel prix traitez-vous les mites à Thiais ?', a: 'Le traitement d’une pièce **démarre à 120 € TTC**. Une réserve commerciale, un pavillon avec dépendance ou plusieurs chambres font l’objet d’un devis gratuit. Nous ne majorons ni le soir ni le week-end. Plus d’explications sur la page [tarif mites](/tarifs/mites).' },
    { q: 'Peut-on tamiser une farine contenant des mites pour la garder ?', a: 'Non. Un produit envahi de soie, de mues et de crottes se jette, dans un sac bien noué. Retirer les larves visibles ne le rend pas propre. Les paquets fermés du même rayon peuvent être conservés après examen.' },
    { q: 'Combien d’œufs une mite peut-elle pondre ?', a: 'De 100 à 300 pour la mite alimentaire, et 40 à 50 pour la mite des vêtements. Ces chiffres expliquent pourquoi écraser quelques papillons ne change pas la situation : la ponte a pu avoir lieu avant. On agit sur les larves et sur leur nourriture.' },
    { q: 'Vaut-il mieux jeter ou traiter un vêtement mité ?', a: 'Tout dépend de l’étendue des trous et de la valeur que vous lui donnez. Un petit trou près d’une couture se répare après assainissement. Un lainage rongé de partout ne mérite pas deux semaines de congélateur. Le technicien vous donne son avis, vous décidez.' },
    { q: 'Le café, le thé et les épices peuvent-ils contenir des mites alimentaires ?', a: 'Oui, comme le cacao, les pâtes ou les légumes secs. Videz le tiroir à épices, regardez sous les sachets, puis passez en petits pots fermés. Un sachet entamé dont vous ne connaissez plus l’âge est le premier à examiner.' },
    { q: 'Peut-on voir des mites alimentaires en plein hiver ?', a: 'Oui, dans une pièce chauffée. À environ 20 °C, le papillon peut sortir de son cocon quelle que soit la date. En voir voler en janvier doit vous conduire à chercher un foyer à l’intérieur. Vérifiez les réserves constituées à l’automne.' },
    { q: 'Quelle différence entre un traitement et une simple surveillance ?', a: 'La surveillance repose sur des pièges et des contrôles visuels : elle convient à une réserve saine. Le traitement retire le foyer, puis assainit les supports et les fentes. Le devis précise ce qui est prévu, pour que vous sachiez exactement ce que vous achetez.' },
    { q: 'Quels vêtements inspecter en premier contre les mites textiles ?', a: 'Ceux qui contiennent de la laine, de la soie, de la fourrure, des plumes, du feutre ou du cuir, et que vous n’avez pas portés depuis longtemps. Lisez la composition : un article mélangé avec de la laine entre dans la liste. Ajoutez les tapis et les plaids.' },
    { q: 'Pourquoi trouve-t-on des mites dans une décoration de fleurs séchées ?', a: 'Parce que les épis et les fleurs séchées peuvent nourrir la mite alimentaire. Ce stock-là ne ressemble pas à de la nourriture, on peut donc l’ignorer pendant le tri. Secouez l’objet dans un grand sac transparent : fils, poudre ou larves trancheront.' },
    { q: 'L’insecticide laisse-t-il des traces sur les denrées que je remets en place ?', a: 'Il n’est jamais appliqué sur les denrées, ni sur la surface où vous les posez. Tout est sorti avant l’opération, et l’application se limite aux interstices. Le technicien vous précise quand ranger de nouveau. Vos récipients, eux, sont lavés et séchés.' },
    { q: 'Que faire si je découvre des mites juste avant de partir en congé ?', a: 'N’abandonnez pas le stock suspect dans le logement : ensachez-le et sortez-le. Isolez les lainages concernés. Puis appelez-nous, même un dimanche, afin de caler le traitement avant le départ ou à votre retour. Une absence longue laisserait le champ libre à une génération.' },
    { q: 'Quelles communes autour de Thiais desservez-vous pour les mites ?', a: 'Toutes les voisines : [Choisy-le-Roi](/mites/choisy-le-roi), [Vitry-sur-Seine](/mites/vitry-sur-seine), [Orly](/mites/orly), [Rungis](/mites/rungis) et [Chevilly-Larue](/mites/chevilly-larue). Notre page [traitement des mites en Île-de-France](/services/mites) présente le reste du secteur.' },
    { q: 'Que me demanderez-vous au téléphone ?', a: 'La couleur de l’insecte, la pièce, l’ancienneté du problème et l’importance du stock. Indiquez aussi vos rangements annexes. Avec deux photos sur WhatsApp au **07 68 07 72 19**, nous pouvons établir le prix et vous dire ce qu’il ne faut pas encore jeter.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Thiais', 'relief, Grands Champs, Grignon, commerces, fête du jardinier'),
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
      titre: 'En finir avec les mites à Thiais (94320) : 7 chiffres et repères utiles',
      points: [
        '**2 espèces**, 2 stocks : l’alimentaire et le textile.',
        '**25 jours** peuvent suffire à une génération en cuisine : ne gardez rien d’ouvert sans date.',
        '**2 ans**, c’est la limite haute du cycle dans la laine : un calme passager ne prouve rien.',
        '**120 € TTC**, premier prix pour une pièce, sur [devis gratuit](/tarifs/mites) pour les volumes plus grands.',
        '**0 produit** sur les aliments, les vêtements et la literie.',
        '**1 an** de garantie, avec nouveau passage si besoin.',
        '**7 jours sur 7**, une réponse à toute **urgence**, au prix habituel.',
      ],
    },
    barometre: 'Nous préférons des chiffres vérifiables : ceux de cette page proviennent de l’Insee, de travaux universitaires et de fiches publiques référencées ci-dessous. À lire aussi, [les différences entre mite de cuisine et mite textile](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Des grains percés, mais aucun papillon ? Ce n’est peut-être pas une mite. Vérifiez avec [notre page d’identification](/identifier-nuisible) avant de vider toute la réserve.',
    methodes: {
      titre: 'À petit foyer, petits moyens : doser le traitement contre les mites',
      intro: 'Un sachet isolé et une réserve envahie ne justifient pas le même déploiement. Nous partons du plus simple et n’ajoutons une méthode que si l’inspection le demande.',
      items: [
        { t: 'Niveau 1 : retirer et aspirer', x: 'Le stock atteint s’en va, les rainures et les angles sont aspirés avec soin. Œufs, larves et cocons accessibles disparaissent avec le sac. Cette étape reste le préalable à toutes les autres, quelle que soit l’ampleur du foyer.' },
        { t: 'Niveau 2 : assainir à la vapeur sèche', x: 'Étagères vides, tapis, sièges et joints reçoivent une chaleur maîtrisée, sans produit. Il faut que le support tolère le contact. Le technicien écarte les colles fragiles et les fibres sensibles.' },
        { t: 'Niveau 3 : refroidir les textiles choisis', x: 'On sélectionne les quelques pièces qui le méritent et on les emballe hermétiquement. Le congélateur doit tenir **−18 à −20 °C** pendant deux semaines ou davantage. Les autres vêtements suivent la voie du lavage ou du pressing.' },
        { t: 'Niveau 4 : cibler avec un insecticide', x: 'Réservé aux larves dispersées dans une structure, derrière un aménagement ou sous une plinthe. Le produit est professionnel, l’application restreinte et le délai de retour indiqué avant de commencer.' },
        { t: 'Contrôle : mesurer avec les pièges', x: 'La phéromone n’attire que les mâles, elle ne vide donc pas un stock de ses larves. Elle nous aide à savoir si le niveau choisi convient ou s’il faut monter d’un cran.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à Thiais qui évite les dépenses inutiles',
      items: [
        { t: 'Moins de gaspillage', x: 'Nous séparons ce qui est sain de ce qui ne l’est plus. Une boîte de conserve n’a aucune raison de finir à la poubelle.' },
        { t: 'Un traitement à la bonne échelle', x: 'Une pièce, une réserve, une maison : l’étendue est définie après inspection, pas au jugé.' },
        { t: 'Un coût de départ clair', x: '120 € TTC pour une cuisine ou une penderie, soir et week-end compris. Le devis couvre le reste.' },
        { t: 'Un savoir-faire encadré', x: 'Nos techniciens possèdent le Certibiocide et pratiquent aussi bien les méthodes sans produit que l’usage ciblé d’un insecticide.' },
        { t: 'Un justificatif exploitable', x: 'L’attestation se transmet au bailleur, au syndic ou à la personne chargée de l’hygiène dans votre entreprise.' },
        { t: 'Une venue sobre', x: 'Pas de marquage sur le véhicule si vous en faites la demande, y compris devant un commerce.' },
      ],
    },
    attente: {
      titre: 'D’ici notre passage à Thiais : réduire le stock, pas le disperser',
      faire: [
        '**Compter** les paquets ou les vêtements touchés et l’écrire.',
        '**Dater** le plus vieux produit ouvert du placard.',
        '**Sortir** du logement les denrées contenant fils ou larves, en sac noué.',
        '**Regrouper** les textiles suspects dans une seule housse fermée.',
        '**Signaler** cellier, garage, cave ou dépendance au téléphone.',
      ],
      eviter: [
        '**Donner** à un proche un produit ou un lainage douteux.',
        '**Répartir** les affaires infestées entre plusieurs pièces.',
        '**Refaire** le plein de courses avant le traitement.',
        '**Verser** de la farine neuve sur un fond de bocal ancien.',
        '**Ouvrir** un paquet de boules antimites retrouvé sans étiquette.',
      ],
      note: 'Les boules au paradichlorobenzène sont interdites comme biocide dans l’Union européenne depuis 2008. Et si votre larve est velue, consultez plutôt la fiche [anthrènes, origine et traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’une intervention contre les mites à Thiais suit le volume à contrôler : un placard, une pièce, un pavillon avec dépendance ou une réserve professionnelle. Décrivez-nous le stock, nous vous donnons le montant avant de venir.',
    garantie: {
      titre: 'Douze mois de garantie à Thiais : vérifier que le stock reste sain',
      paras: [
        'La période couverte est d’**un an**, soit davantage que plusieurs cycles typiques de mite alimentaire. Elle laisse aussi le temps de surveiller un foyer textile, plus lent à se manifester. Nous vous demandons de garder les denrées sous couvercle et de laver les lainages avant de les stocker.',
        'Un adulte égaré n’appelle pas de retraitement immédiat. Trois signes, en revanche, doivent vous faire décrocher le téléphone : une larve neuve, un paquet récent qui se couvre de fils, des captures qui augmentent. Nous revenons alors si besoin et nous cherchons le stock qui nous aurait échappé.',
      ],
    },
    pros: {
      titre: 'Mites et métiers à Thiais : quand la réserve compte plus que la boutique',
      intro: 'Avec Belle Épine, Thiais Village et les zones voisines, la commune vit aussi de ses commerces. Nous intervenons là où dort la marchandise, en dehors des heures de vente. Les modalités figurent sur la page [entreprises et professionnels](/professionnels).',
      items: [
        { t: 'Grande et petite restauration', x: 'Nous repérons les lots ouverts, inspectons les produits secs et traitons les interstices de la réserve. La maîtrise des nuisibles fait partie des obligations du règlement (CE) n° 852/2004, et l’attestation en garde la trace.' },
        { t: 'Commerces alimentaires', x: 'Vrac, farines, fruits secs, aliments pour animaux : le premier entré doit être le premier sorti. Nous repérons les fonds de rayon qui échappent à cette rotation.' },
        { t: 'Mode, maison et literie', x: 'Laine, feutre, plume et tapis peuvent attendre une saison en réserve. Une inspection avant leur mise en rayon et des pièges adaptés évitent une mauvaise surprise.' },
        { t: 'Établissements de santé et d’accueil', x: 'Cuisine, lingerie, chambres : chaque zone a son stock et son responsable. Le traitement est planifié service par service, avec des consignes écrites.' },
      ],
    },
    prevention: {
      titre: 'Prévention des mites à Thiais : cinq règles pour un stock qui tourne',
      items: [
        { t: 'Écrire la date d’ouverture', x: 'Un trait de feutre sur le bocal suffit. Au bout de quelques semaines, vous savez ce qu’il faut finir ou contrôler.' },
        { t: 'Fractionner les gros volumes', x: 'Plusieurs récipients hermétiques valent mieux qu’un sac géant : l’accident reste limité à une seule boîte.' },
        { t: 'Alléger la penderie', x: 'Gardez les lainages que vous portez. Donnez, propres et sains, ceux qui ne servent plus depuis des années.' },
        { t: 'Entretenir les espaces annexes', x: 'Cellier, garage et dépendance se vident et s’aspirent au moins une fois dans l’année. Un tapis de laine n’y reste pas roulé sans contrôle.' },
        { t: 'Laver ce qui entre en réserve', x: 'Un textile stocké propre et sec, en housse close, attire moins les larves qu’un vêtement marqué par la transpiration.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Thiais (94320) : sauver ce qui peut l’être, dès le premier appel',
      paras: [
        'Un stock professionnel menacé, un déménagement en cours, des provisions entières couvertes de fils : dans l’**urgence**, la première décision est de séparer, pas de pulvériser. Nous vous guidons par téléphone 7 jours sur 7, sans majoration le soir ni le week-end.',
        'Contactez votre **exterminateur de mites** au **07 68 07 72 19**, ou par WhatsApp avec vos images. Il évalue le volume touché, annonce le prix du traitement et organise sa venue à Thiais depuis notre base de Saint-Maurice.',
      ],
    },
    mairieNote: 'À Thiais, la **mairie** ne prend pas en charge les mites d’un logement privé. Tournez-vous vers votre **bailleur**, votre **syndic** ou un technicien certifié. Le service d’hygiène reste compétent pour un logement insalubre ou un amas de déchets qui attirerait des insectes dans le voisinage.',
  },
}

export default fiche
