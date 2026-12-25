// Mites à Champs-sur-Marne (25/12/2026). Angle : la pyramide. Dans la ville aux immeubles pyramidaux, une infestation a une pointe visible (le papillon) et une base cachée (l’aliment ou le lainage, puis les œufs et les larves) : on la démonte par le bas.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/champs-sur-marne.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77083', 'Champs-sur-Marne')
const INSEE = { label: 'Insee, dossier complet, Champs-sur-Marne (77083) : logements par type, taille et époque de construction, statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77083' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un papillon qui volette dans la cuisine, un trou au coude d’un gilet : à Champs-sur-Marne comme ailleurs, vous n’apercevez que la pointe de la pyramide. La base est dans un paquet ou dans un lainage, garnie d’œufs et de larves. Nous nommons l’insecte sur photo, nous trouvons cette base, et nous démontons l’ensemble par le bas.',
  societe: {
    titre: 'Société de désinsectisation à Champs-sur-Marne (77420) : attaquer les mites par la base',
    paras: [
      'Une pyramide dont on gratte le sommet reste debout. Chasser les papillons au torchon produit le même résultat : la pointe disparaît un soir, puis elle repousse. Pour la **mite alimentaire**, la base est une denrée sèche où les larves se nourrissent. Pour la **mite des vêtements**, c’est un tissu d’origine animale, laissé tranquille assez longtemps. Notre **société de désinsectisation** commence par là, et garde le papillon pour ce qu’il est : un renseignement.',
      'Champs réunit **27 451 habitants** (Insee) et des logements très différents. Il y a des studios d’étudiants près du campus, des immeubles étagés aux Pyramides, des pavillons d’avant-guerre vers la rivière. Près de **70 % des logements** sont des appartements. La base de la pyramide n’y occupe pas la même place : un tiroir unique dans un studio, une cave ou un garage dans une maison.',
      'Nous partons de **Saint-Maurice** et prenons l’A4 jusqu’à vous, dimanche compris. Les techniciens sont **Certibiocide** et commencent par écarter les sosies. Une petite bête brune qui détale sur l’évier vous renvoie aux [cafards à Champs-sur-Marne](/cafards/champs-sur-marne) ; des boutons aux chevilles, aux [puces à Champs-sur-Marne](/puces/champs-sur-marne). Ni l’une ni l’autre des deux mites ne pique.',
    ],
  },
  chiffres: [
    { valeur: '52,4 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990, quand la ville nouvelle sortait de terre : des cuisines aménagées, des placards intégrés, et derrière eux des jours que personne n’a revus depuis la pose.', source: INSEE },
    { valeur: '4 555', texte: 'ménages campésiens comptent une seule personne : un paquet peut s’y vider lentement, ce qui laisse à une ponte le temps d’aboutir.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'pour une larve de mite alimentaire en fin de croissance. C’est elle, et non le papillon, qui mange.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle chez la mite des vêtements. Quelques adultes dorés suffisent à élargir la base dans une armoire.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Champs-sur-Marne : où se trouve la base, de la rivière au campus',
    intro: 'Le bois, le RER A et l’autoroute A199 coupent la commune en morceaux bien distincts. À chaque morceau son type de logement, donc un premier endroit à ouvrir. Voici l’ordre que nous suivons dans cinq secteurs.',
    zones: [
      {
        nom: 'Les Pyramides et le Nesles',
        texte: 'Construite de **1973 à 1975**, la résidence des **Pyramides** a donné sa forme et son nom au quartier. Dans un immeuble en gradins, deux cuisines ne se superposent pas toujours : la provenance d’un papillon ne se devine pas d’après l’étage. Nous vérifions donc votre propre base avant de regarder ailleurs, à savoir le placard sec, le bac à croquettes et le meuble du balcon s’il sert de réserve. Tout est sain et le vol continue ? Alors seulement, on interroge les logements voisins.',
        photo: photoVille('champs-sur-marne', 'pyramides.jpg', 'Le rond-point des Pyramides à Champs-sur-Marne', 'Le **rond-point des Pyramides**, à Champs : contre les mites, le papillon n’est que la pointe, la base se cache dans un paquet.', 'Thibault.taillandier', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quartier_des_Pyramides,_Champs-sur-Marne,_France.jpg'),
      },
      {
        nom: 'Les Bords de Marne',
        texte: 'Ce vaste secteur pavillonnaire a été bâti pour l’essentiel **entre les deux guerres**. Une maison de cet âge offre des combles, un sous-sol, parfois une remise. La base textile y est rarement dans la chambre : pensez au tapis roulé sous la pente du toit, au manteau de cuir suspendu près de la chaudière, au nid vide sous une tuile. Côté cuisine, les graines du jardin et les noix gardées en cagette passent en premier.',
        photo: photoVille('champs-sur-marne', 'rue-arbres-tailles.jpg', 'Rue rectiligne bordée de deux alignements d’arbres taillés, entre grilles et haies de jardins, à Champs-sur-Marne', 'Une rue de **pavillons** aux Bords de Marne : combles et sous-sol donnent aux mites une base éloignée de la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pivert_-_Champs-sur-Marne_(FR77)_-_2023-03-30_-_1.jpg'),
      },
      {
        nom: 'La Cité Descartes et ses studios',
        texte: 'Écoles d’ingénieurs, université, résidences étudiantes : dans une pièce unique, le riz et les pulls tiennent à deux mètres l’un de l’autre. Les deux pyramides peuvent donc se dresser dans le même placard, sans que l’une nourrisse l’autre. Un étudiant qui part l’été et laisse un paquet de semoule entamé offre à la mite plusieurs semaines sans dérangement. Avant de fermer la porte en juin, videz l’étagère.',
        photo: photoVille('champs-sur-marne', 'cite-descartes.jpg', 'Les bâtiments universitaires de la Cité Descartes à Champs-sur-Marne', 'La **Cité Descartes** : dans un studio, un seul paquet oublié pendant l’été peut porter toute une infestation de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Descartes_-_Champs-sur-Marne_(FR77)_-_2025-01-15_-_1.jpg'),
      },
      {
        nom: 'Le bois de Grâce et ses résidences',
        texte: 'Ce quartier figure parmi les premiers de la ville nouvelle, vers **1980 à 1985**. Dans une cuisine de cet âge, étagères percées, plinthes amovibles et caissons mal plaqués au mur ne sont pas rares. La larve repue y trouve des abris pour son cocon. Le deuxième étage de la pyramide se loge là, après la denrée : jeter le paquet sans aspirer ces recoins laisse la suite en place.',
        photo: photoVille('champs-sur-marne', 'residence-sentier.jpg', 'Sentier goudronné entre des massifs d’arbustes, devant une résidence blanche sous échafaudages, à Champs-sur-Marne', 'Une **résidence** près du bois : après le paquet infesté, les cocons de mites se cherchent dans les trous et derrière les caissons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Taillis_-_Champs-sur-Marne_(FR77)_-_2023-09-18_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Champs, autour de la mairie et du château',
        texte: 'Mairie, château, maisons anciennes : c’est le noyau d’origine. Dans un logement transmis ou occupé depuis longtemps, les objets de laine se superposent : couvertures, tentures, coussins de plume, chapeaux de feutre. La mite des vêtements s’installe tout en bas de la pile, là où aucune main ne passe. Nous défaisons les piles jusqu’à la dernière couche ; le traitement des plinthes et du parquet vient ensuite.',
        photo: photoVille('champs-sur-marne', 'presbytere.jpg', 'La façade ocre et les lucarnes de l’ancien presbytère de Champs-sur-Marne', 'L’**ancien presbytère**, au Vieux Champs : dans une bâtisse ancienne, les mites occupent le dessous des piles de lainages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancien_Presbyt%C3%A8re_-_Champs-sur-Marne_%28FR77%29_-_2023-03-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Champs-sur-Marne : reconnaître la pointe, retrouver la base',
    intro: 'Quatre images, du sommet vers le socle. Les deux premières conduisent à la cuisine, les deux autres à l’armoire. Votre insecte ne ressemble à aucune ? Une photo sur WhatsApp suffit pour demander notre avis.',
    items: [
      {
        nom: 'Mite alimentaire posée : la pointe, côté cuisine',
        texte: 'L’aile est divisée en deux : **gris clair** près de la tête, **cuivre** sur l’autre moitié. Elle apparaît quand la pièce atteint **20 °C** environ, donc aussi en plein hiver dans un appartement chauffé. Ne la suivez pas du regard au plafond ; baissez les yeux vers les farines, les légumineuses et le cacao.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : sa présence dit qu’une denrée sèche, plus bas, sert de base.' },
      },
      {
        nom: 'Mite alimentaire morte : des pointes tombées',
        texte: 'Quelques cadavres derrière le grille-pain ou sur un rebord de fenêtre ? Le contraste des ailes reste lisible, même terni. Plus leur nombre est élevé, plus l’affaire est ancienne : ces adultes ont eu le temps de pondre. Cherchez alors des grains **agglomérés par de la soie** dans les paquets entamés.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : plusieurs cadavres au même endroit trahissent une infestation déjà installée.' },
      },
      {
        nom: 'Mite des vêtements : une pointe qui se dérobe',
        texte: 'D’un **doré uniforme**, longue de 7 à 10 mm, elle fuit la lumière et s’échappe dans les plis. Bien plus effacée que sa cousine de cuisine, elle ne prend aucune nourriture à l’âge adulte. Si vous en débusquez une en décrochant un manteau, regardez ce qui touchait le bas de l’armoire.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète et dorée, elle se tient au plus près de la laine où elle pond.' },
      },
      {
        nom: 'Lainage rongé : vous touchez la base',
        texte: 'Trous aux bords irréguliers, **plaques ou tubes de soie**, crottes de la même teinte que la maille : ici vivent les larves, blanc crème, longues de 1,3 cm au plus. Commencez par le col, les revers, les coutures. Si vous ne voyez pas un fil de soie mais des peaux velues abandonnées, l’insecte est un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites dans la laine** : c’est ce niveau, celui des larves, que le traitement doit atteindre.' },
      },
    ],
  },
  local: {
    titre: 'Comment la pyramide se construit dans un logement campésien',
    paras: [
      '**Première assise : la nourriture.** Un paquet contaminé avant l’achat, un sac de graines pour oiseaux, une composition d’épis secs. Côté armoire, un châle de laine rangé après usage, avec sa trace de transpiration. À ce stade, aucun signe. Une femelle de mite alimentaire dépose de 100 à 300 œufs, et l’éclosion demande de 2 à 14 jours.',
      '**Deuxième assise : les larves.** Elles mangent à l’intérieur, filent de la soie, grossissent. Dans la farine, la surface prend un aspect feutré ; dans le tiroir à pulls, de minuscules grains colorés tombent sur le bois. La cuisine donne parfois l’alerte avec un petit ver sur le mur : la larve repue a quitté son aliment et monte vers l’angle du plafond pour y tisser son cocon.',
      '**Dernière assise : le papillon.** Il sort du cocon, s’accouple, pond, et une nouvelle pyramide commence à côté de la première. Dans une cuisine chaude, le tour peut tenir en 25 jours. Chez la mite des vêtements, il réclame d’un mois à deux ans, d’où des trous découverts bien après le début. Les larves de cette espèce progressent mieux vers 28 °C ; une armoire adossée à une cloison chaude les avantage donc.',
      'À Champs, plus d’**un ménage sur deux est locataire** (56,6 %, Insee), et les déménagements ajoutent un risque : on peut reprendre un logement où la première assise est déjà posée. Un reste de lentilles sous un tiroir, une moquette de laine jamais aspirée le long des plinthes. Avant d’installer vos affaires, passez l’embout de l’aspirateur dans chaque trou d’étagère, puis dans les angles hauts.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Champs-sur-Marne (77420) : une démolition en quatre temps, du bas vers le haut',
    etapes: [
      { t: 'Nommer l’insecte, fixer le prix', x: 'Une photo nette du papillon, de la larve ou du tissu abîmé nous permet de dire de quelle pyramide il s’agit. Une cuisine seule, ou une penderie seule, revient à **120 € TTC** au minimum. Un logement entier ou une activité professionnelle fait l’objet d’un devis gratuit ([ce que couvre le prix](/tarifs/mites)).' },
      { t: 'Dégager la base', x: 'Avec vous, le technicien sort les paquets, puis le contenu des tiroirs ou de la penderie. Ce qui est infesté part en sac noué, hors du logement. Les textiles à sauver sont mis de côté : lavage à chaud, nettoyage à sec, sèche-linge ou froid, selon leur étiquette.' },
      { t: 'Vider les étages intermédiaires', x: 'Œufs, larves et cocons se cachent dans le bâti. L’**aspiration** passe dans les trous de taquets, les rails et le long des plinthes. La **vapeur sèche** prend le relais sur les surfaces et les tapis qui la supportent. Un **insecticide ciblé** rejoint les fentes quand la situation l’exige ; vos aliments, votre literie et vos vêtements n’en reçoivent jamais.' },
      { t: 'Observer le sommet', x: 'Un **piège à phéromones** capte les mâles qui volent encore. Il ne règle rien à lui seul, mais il montre si la pointe disparaît pour de bon. Vous repartez avec une attestation et une **garantie d’un an** ; si besoin, nous repassons.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Champs-sur-Marne (77420) : cinq pyramides types',
    cas: [
      { t: 'Le studio rouvert en septembre', x: 'Situation type : l’étudiant revient de vacances et trois papillons tournent autour de l’ampoule. Sur l’étagère, un paquet de couscous ouvert depuis juin. Nous contrôlons aussi le tiroir du dessous, le dessus du meuble haut et le caisson de la hotte, car les larves ont pu quitter le paquet pour y tisser leur cocon.' },
      { t: 'L’appartement des Pyramides où les placards sont vides', x: 'Imaginons des provisions déjà jetées et des papillons toujours présents. La base n’est donc plus dans le meuble. On ouvre la réserve de croquettes, la boîte à thé du salon, la couronne de blé accrochée dans l’entrée. Trouver cet oubli change le traitement : une seule pièce au lieu de trois.' },
      { t: 'Le pavillon et son tapis de grenier', x: 'Des trous apparaissent chaque hiver dans les pulls de la famille, pourtant lavés. Le scénario type mène aux combles, où un tapis de laine enroulé alimente les larves. Il descend dans une housse fermée, puis part au froid ou au nettoyage ; le plancher et les plinthes sont aspirés et traités.' },
      { t: 'La chambre louée meublée', x: 'Le propriétaire fournit une couverture de laine et un fauteuil garni de plumes. Entre deux locataires, un papillon doré s’échappe du dossier. Nous examinons le meuble sous toutes ses faces, traitons l’assise à la vapeur sèche si le tissu l’accepte, et remettons l’attestation au bailleur.' },
      { t: 'La cuisine d’une cafétéria', x: 'Un sac de noix entamé, de la soie au fond d’un bac : dans un lieu qui sert des repas, l’enjeu est de retrouver le lot de départ. La réserve est inspectée rayon après rayon, les lots douteux sont isolés, les fentes traitées hors service. Le tarif est établi sur devis.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Champs-sur-Marne : locataire, bailleur ou syndic, qui prend en charge la base ?',
    paras: [
      'Posez la question de l’origine avant celle de la facture. Un paquet que vous avez rapporté, un lainage que vous avez rangé : la source vous appartient, et c’est à vous, occupant, de régler le **traitement**, même en location.',
      'Tout change quand la base vous attendait dans les murs. Un bailleur doit louer un logement que n’infeste aucune espèce nuisible ou parasite : c’est écrit à l’article 6 de la **loi du 6 juillet 1989**, et cela compte parmi les critères du logement décent. Photographiez les placards vides et les traces dès le premier jour, puis envoyez un courrier daté.',
      'Reste la source commune, comme un nid abandonné dans la toiture ou un local partagé encombré de denrées. En copropriété, le **syndic** s’en charge. Dans une location, la désinsectisation des parties communes peut figurer parmi les charges récupérables. Notre page sur les [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque cas de figure.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-mites à Champs-sur-Marne ?', a: 'Il démarre à **120 € TTC** pour une seule pièce, cuisine ou penderie. Un logement complet ou un local professionnel se chiffre sur devis, gratuitement, à partir de vos photos. Les soirs et les week-ends ne coûtent pas plus cher.' },
    { q: 'J’habite aux Pyramides : mes mites peuvent-elles venir du logement d’à côté ?', a: 'C’est possible, puisque la mite alimentaire vole et passe par une porte ou une fenêtre. Ne partez pas de cette idée pour autant. Contrôlez d’abord vos denrées, y compris celles qui ne sont pas dans la cuisine. Si rien n’est infesté chez vous, parlez-en au gardien ou aux voisins de palier.' },
    { q: 'Je rends mon studio de la Cité Descartes : que dois-je contrôler avant de partir ?', a: 'Chaque face des étagères, les perçages des taquets, les charnières, l’angle du mur et du plafond. Emportez ou jetez toutes les denrées ouvertes, puis passez l’aspirateur. Prenez une photo des placards vides : elle vous servira si l’occupant suivant signale des papillons.' },
    { q: 'Ma maison des Bords de Marne a des combles : faut-il les faire inspecter ?', a: 'Oui dès que des lainages sont troués, surtout si vous y gardez un tapis, des couvertures, des vêtements de cuir ou si des oiseaux ont niché sous le toit. L’université du Kentucky cite le nid abandonné parmi les sources de mites des vêtements. Nous montons quand l’accès le permet.' },
    { q: 'Les graines de mon jardin familial peuvent-elles amener des mites chez moi ?', a: 'Des graines sèches, des haricots en grains ou des noix peuvent nourrir la mite alimentaire. Gardez-les dans un récipient étanche plutôt que dans un sac en papier. En cas de doute sur un petit sachet, quatre jours au congélateur à −18 °C éliminent les œufs et les larves.' },
    { q: 'Faut-il jeter une couronne de blé ou un bouquet séché ?', a: 'S’il laisse tomber de la poudre, des fils ou de petits vers, oui, dans un sac bien fermé. Les décorations en épis et en fleurs sèches comptent parmi les sources oubliées. S’il paraît intact, isolez-le dans un sac transparent et observez-le avant de le raccrocher.' },
    { q: 'Un voisin du bois de Grâce me donne un fauteuil ancien : comment l’examiner ?', a: 'Retournez-le au jour, regardez sous l’assise, dans les plis et au dos. De la soie, des crottes colorées ou une garniture qui part en poussière doivent vous arrêter. Dans ce cas, laissez-le dehors ou au garage, enveloppé, et envoyez-nous des photos.' },
    { q: 'Une étudiante peut-elle demander le traitement elle-même, ou doit-elle passer par la résidence ?', a: 'Prévenez toujours le gestionnaire par écrit, car il peut avoir reçu d’autres signalements et choisir de traiter plusieurs logements. S’il s’agit d’un paquet que vous avez acheté, la dépense vous revient en général. Une photo permet déjà d’obtenir un prix.' },
    { q: 'Comment savoir laquelle des deux mites j’ai chez moi ?', a: 'Regardez l’aile et le lieu. Deux couleurs, dans la cuisine : mite alimentaire. Un doré uni, dans l’ombre d’une armoire : mite des vêtements. Notre comparatif des [mites alimentaires et des mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) montre les deux côte à côte.' },
    { q: 'J’écrase tous les papillons et il en revient : pourquoi ?', a: 'Parce que vous enlevez la pointe. Les larves continuent de manger dans un aliment, et chacune peut donner un adulte. Selon l’université du Kentucky, supprimer les papillons ne résout pas le problème : il faut trouver ce qui est infesté et le détruire.' },
    { q: 'De petits vers montent au mur de la cuisine : d’où sortent-ils ?', a: 'D’une denrée sèche où ils ont fini de manger. Blanc sale à rosé, ils cherchent un angle en hauteur pour leur cocon. Repérez la zone d’où ils partent, puis ouvrez tout ce qui se trouve dessous, même les paquets qui semblent fermés.' },
    { q: 'Un aliment qui a contenu des larves est-il dangereux ?', a: 'Aucune maladie connue n’est transmise par ces mites. Un produit plein de soie et de déjections n’a pourtant plus sa place dans l’assiette. Pour toute réaction après un repas, adressez-vous à un médecin ou à un pharmacien.' },
    { q: 'Les mites des vêtements peuvent-elles provoquer une allergie ?', a: 'Des réactions allergiques sont possibles chez certaines personnes. L’insecte ne pique pas. Si la gêne vient plutôt du matelas et de la poussière, lisez notre page sur les [acariens à Champs-sur-Marne](/acariens/champs-sur-marne).' },
    { q: 'Quels vêtements risquent le plus ?', a: 'Ceux qui dorment : manteau d’hiver, écharpe de laine, étole de soie, gants de cuir, doudoune en plumes. Un vêtement porté régulièrement est rarement atteint. Un lainage rangé sans lavage attire davantage, à cause de la transpiration.' },
    { q: 'Mon congélateur peut-il sauver un pull ?', a: 'Oui, si vous êtes patient. Comptez **deux semaines au minimum**, en sac étanche, avec un appareil réglé entre −18 et −20 °C. Quatre jours, la durée citée pour un petit sac de graines, ne conviennent pas à la laine. Le froid soigne le pull, pas l’armoire d’où il sort.' },
    { q: 'Une armoire en cèdre protège-t-elle mes lainages ?', a: 'Rarement, d’après l’université du Kentucky. Mieux vaut un vêtement propre dans une housse close qu’un vêtement porté dans un beau meuble odorant.' },
    { q: 'Puis-je utiliser d’anciennes boules antimites trouvées dans la maison ?', a: 'Non. Le paradichlorobenzène que contenaient d’anciens produits n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. Ne les ouvrez pas et ne les glissez pas entre vos vêtements.' },
    { q: 'Mon studio n’a qu’une pièce : où aller pendant le traitement ?', a: 'Tout dépend de l’outil retenu. Une aspiration suivie de vapeur sèche ne s’organise pas comme l’application d’un insecticide dans des fentes. Le technicien vous indique, avant de commencer, les pièces à libérer et le moment où vous pourrez les réutiliser.' },
    { q: 'Traitez-vous aussi les mites chez mes voisins de Chelles ou de Noisy-le-Grand ?', a: 'Oui. Nos pages décrivent les [mites à Chelles](/mites/chelles), à [Gournay-sur-Marne](/mites/gournay-sur-marne), à [Noisiel](/mites/noisiel) et à [Noisy-le-Grand](/mites/noisy-le-grand). Pour les autres communes, consultez le service [traitement contre les mites](/services/mites).' },
    { q: 'Que faut-il envoyer pour obtenir un devis ?', a: 'Une vue rapprochée de l’insecte ou du dégât, une vue large de la pièce, et trois mots sur le logement : surface, étage, cave ou grenier. Ajoutez la liste de ce qui est parti à la poubelle. Tout s’envoie sur WhatsApp au **07 68 07 72 19**, le même numéro que pour nous appeler.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Champs-sur-Marne', 'quartiers, résidence des Pyramides, bois de Grâce, Bords de Marne, Cité Descartes, RER A'),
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
      titre: 'Se débarrasser des mites à Champs-sur-Marne (77420) : la pyramide en 7 points',
      points: [
        '**La pointe** : le papillon, seul étage que l’on remarque.',
        '**Le milieu** : larves et cocons, dans les paquets, les plis, les trous d’étagères.',
        '**La base** : une denrée sèche en cuisine, un textile animal dans l’armoire.',
        '**L’ordre du traitement** : retirer la base, aspirer, chauffer à la vapeur sèche, cibler les fentes.',
        '**Le budget** : une pièce à partir de 120 € TTC, un devis pour le reste ([tarifs mites](/tarifs/mites)).',
        '**Hors de portée du produit**, toujours : ce qui se mange, ce qui se porte, ce qui garnit le lit.',
        '**En urgence** : une réponse 7j/7, un traitement garanti un an, aucun supplément le week-end.',
      ],
    },
    barometre: 'Chaque mesure citée ici, du nombre d’œufs à la durée de congélation, renvoie à un document public listé plus bas. Deux lectures prolongent cette page : l’origine des [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et la conduite à tenir avec les [mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous ne savez pas à quelle pyramide appartient votre insecte ? Comparez-le aux photos de notre page [identifier un nuisible](/identifier-nuisible) avant de vider tous vos placards.',
    methodes: {
      titre: 'Quelle méthode pour quel étage ? L’élimination des mites, du socle au sommet',
      intro: 'Aucun outil n’atteint les trois niveaux à la fois. Voici ce que chacun fait, et ce qu’il laisse aux autres.',
      items: [
        { t: 'Le tri, contre la base', x: 'On ouvre, on renverse, on tamise du regard. Ce qui est atteint sort du logement ; ce qui est sain va en bocal. Sans cette étape, le reste du traitement ne tient pas.' },
        { t: 'L’aspirateur, contre les étages du milieu', x: 'Il retire ce qui est à portée de buse, cocons et larves compris. Un embout étroit fait la différence dans les perçages, les joints et sous la bordure des tapis.' },
        { t: 'La vapeur sèche, contre ce qui reste accroché', x: 'Sa chaleur agit au contact, sur un caisson, un parquet ou un fauteuil qui la tolère. Elle ne laisse pas de produit, et n’empêche donc pas une nouvelle ponte plus tard.' },
        { t: 'Le froid, pour les tissus fragiles', x: 'Cachemire, soie ou plume supportent mal la chaleur. Un séjour long au grand froid, dans un emballage étanche, traite la pièce sans la frotter ni la mouiller.' },
        { t: 'L’insecticide, pour les fentes hors d’atteinte', x: 'Le technicien le dépose dans les interstices, derrière un caisson fixe ou sous une plinthe. Les pièges à phéromones servent ensuite de témoins.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de choisir notre société de désinsectisation à Champs-sur-Marne',
      items: [
        { t: 'On vous dit d’abord ce que c’est', x: 'Mite de cuisine, mite de penderie, anthrène : trois réponses différentes, une seule photo pour trancher dans les cas nets.' },
        { t: 'Le prix précède la visite', x: 'Un traitement à partir de 120 € TTC, communiqué avant le déplacement, identique un mardi matin et un dimanche soir.' },
        { t: 'Nous descendons jusqu’au socle', x: 'Meubles déplacés, piles défaites, dessous retournés : la recherche ne s’arrête pas à la première trace.' },
        { t: 'La méthode s’explique', x: 'Vous savez ce qui sera aspiré, chauffé, refroidi ou traité, et pourquoi.' },
        { t: 'Pas de publicité devant l’immeuble', x: 'Sur simple demande, le véhicule arrive sans marquage.' },
        { t: 'Une trace écrite', x: 'L’attestation remise après le passage sert au locataire, au bailleur, au syndic ou à l’établissement contrôlé.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Champs-sur-Marne : ne déplacez pas la base',
      faire: [
        'Photographier la **denrée** ou le **tissu** atteint avant d’y toucher.',
        'Fermer dans un **sac noué** ce qui est visiblement infesté.',
        'Vérifier les réserves **hors cuisine** : balcon, cave, entrée, coin du chat.',
        'Séparer les **lainages troués** des autres, chacun dans son sac.',
        'Passer l’**aspirateur** dans les angles, puis sortir le sac.',
      ],
      eviter: [
        'Pulvériser au hasard sur les **étagères à provisions**.',
        'Déménager un **tapis douteux** vers une autre pièce.',
        'Remplir à nouveau un placard qui n’a pas été **contrôlé**.',
        'Conclure que tout va bien après **deux soirs sans papillon**.',
        'Remettre les pulls **percés** au milieu des pulls **sains** pour gagner de la place.',
      ],
      note: 'Des lainages abîmés sans soie et sans papillon évoquent un autre insecte : lisez [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Champs-sur-Marne, ce que vous payez varie avec le nombre de pièces touchées et l’accès à la source : un placard de studio se traite plus simplement qu’une maison avec combles. Vous connaissez le prix avant de confirmer le rendez-vous.',
    garantie: {
      titre: 'Et si une nouvelle pointe apparaît ? Notre garantie à Champs-sur-Marne',
      paras: [
        'Dans les semaines qui suivent, un adulte peut encore sortir d’un cocon formé auparavant. Ce n’est pas une pyramide neuve. Relevez le jour, la pièce et le nombre de papillons, et laissez le piège à sa place.',
        'Des larves, une denrée à nouveau pleine de fils ou un second lainage troué appellent une réaction. Prévenez-nous : la garantie court **pendant un an** et nous revenons chercher le niveau qui a survécu, avec un nouveau passage si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Champs-sur-Marne : campus, restauration, logement étudiant',
      intro: 'Avec ses écoles et son université, la ville loge, nourrit et accueille du monde toute l’année. Nous adaptons l’heure du passage à l’activité, et le prix est établi sur devis.',
      items: [
        { t: 'Restaurants et cafétérias', x: 'Contrôle de la réserve sèche, isolement des lots suspects, traitement des fentes. Le règlement (CE) n° 852/2004 demande aux exploitants de maîtriser les organismes nuisibles.' },
        { t: 'Résidences étudiantes et foyers', x: 'Un signalement mérite une vérification des chambres proches et de la cuisine partagée, avant que chacun ne jette ses provisions de son côté.' },
        { t: 'Hôtellerie et meublés', x: 'Couvertures, moquettes et assises de laine se contrôlent entre deux séjours. L’attestation rejoint le dossier du logement.' },
        { t: 'Commerces de bouche et de textile', x: 'Un arrivage douteux reste à l’écart du rayon tant qu’il n’a pas été ouvert. Nous examinons aussi l’arrière-boutique et les cartons vides.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les mites de rebâtir : cinq habitudes pour un logement de Champs-sur-Marne',
      items: [
        { t: 'Enlever la première assise', x: 'Farine, semoule, fruits secs et chocolat passent en bocal dès leur ouverture. Sans accès à la nourriture, pas de socle.' },
        { t: 'Acheter à votre mesure', x: 'Si vous vivez seul, un petit format terminé en quelques semaines vaut mieux qu’un kilo qui vieillit ouvert.' },
        { t: 'Nettoyer avant de plier', x: 'Un lainage lavé ou nettoyé à sec, bien sec, dans une housse fermée : trois gestes pour un même tiroir.' },
        { t: 'Retourner ce qui ne bouge pas', x: 'Tapis, coussins de plume, bas de pile : deux fois par an, mettez le dessous à la lumière et passez l’aspirateur.' },
        { t: 'Contrôler les graines', x: 'Mangeoire, jardin, croquettes : un bac étanche, vidé et essuyé avant chaque nouveau remplissage.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Champs-sur-Marne (77420) : appelez, nous vous guidons 7j/7',
      paras: [
        'Une réserve de cafétéria envahie, un état des lieux tout proche, des larves dans les céréales des enfants : dites-nous que c’est une **urgence** et ce qui la rend pressante. Nous répondons le soir, le samedi et le dimanche, sans supplément.',
        'Le **07 68 07 72 19** reçoit vos appels comme vos images WhatsApp. Un **exterminateur** de l’équipe vous indique les premiers gestes, annonce le prix du traitement et fixe un rendez-vous à Champs-sur-Marne.',
      ],
    },
    mairieNote: 'La **mairie de Champs-sur-Marne** n’intervient pas dans vos placards. Adressez-vous au **propriétaire** si les mites précèdent votre arrivée, au **syndic** ou au gestionnaire si la source est dans un espace commun. Le service municipal chargé de l’hygiène reste l’interlocuteur en cas de logement insalubre.',
  },
}

export default fiche
