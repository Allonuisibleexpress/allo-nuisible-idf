// Mites à Montévrain (25/12/2026). Angle : le changement d’échelle. La commune est passée de 389 logements en 1968 à 7 836 en 2023 ; une infestation grandit elle aussi, du paquet à l’étagère, de l’étagère à la pièce, puis au logement, et le traitement se règle sur sa taille du moment.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montevrain.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77307', 'Montévrain')
const INSEE = { label: 'Insee, dossier complet, Montévrain (77307) : évolution du nombre de logements depuis 1968, types, époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77307' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Montévrain comptait 389 logements en 1968, elle en compte vingt fois plus aujourd’hui. Une ville grandit en décennies, une famille de mites en quelques semaines : d’abord un paquet, puis une étagère, puis la pièce. Dites-nous à quelle taille en est la vôtre, nous réglerons le traitement dessus, ni trop petit ni trop grand.',
  societe: {
    titre: 'Société de désinsectisation à Montévrain (77144) : traiter les mites à la bonne échelle',
    paras: [
      'Au recensement de 1968, le village tenait dans **389 logements**. En 2023, l’Insee en dénombre **7 836**. Peu de communes donnent une idée aussi nette de ce que veut dire « changer d’échelle ». Une infestation de mites suit une courbe comparable, en accéléré : une femelle de mite alimentaire pond de cent à trois cents œufs, et le cycle peut se boucler en vingt-cinq jours dans une cuisine chaude. Ce qui se réglait avec un sac-poubelle demande, plus tard, un vrai traitement.',
      'Notre **société de désinsectisation** commence donc par mesurer. Une étagère touchée ? Une pièce ? Deux pièces et un cellier ? La réponse décide de la méthode, de la durée et du prix. Elle évite deux défauts contraires, sous-estimer un foyer déjà étendu et sortir les grands moyens pour un sachet de noix. Pour les **15 687 habitants** de la commune, c’est aussi le moyen de ne payer que ce qui est utile.',
      'Chaque intervention est confiée à un technicien titulaire du **Certibiocide**, parti de Saint-Maurice par l’A4, un mardi matin comme un dimanche. Si votre photo montre un autre insecte, ou les traces d’un rongeur, nous vous orientons vers la bonne page : [punaises de lit à Montévrain](/punaises-de-lit/montevrain) pour une chambre où l’on se réveille piqué, [dératisation à Montévrain](/deratisation/montevrain) pour des bruits dans un faux plafond.',
    ],
  },
  chiffres: [
    { valeur: '7 836', texte: 'logements en 2023, contre 389 en 1968, à Montévrain. Une population d’insectes, elle, peut changer de taille en une saison.', source: INSEE },
    { valeur: '65,4 %', texte: 'des résidences principales ont été achevées entre 2006 et 2020 : des cuisines récentes, où l’on ne s’attend pas à trouver des larves.', source: INSEE },
    { valeur: '25 jours', texte: 'au minimum, de l’œuf au papillon, pour une mite alimentaire. Trois semaines et demie de retard peuvent suffire à passer d’un paquet à plusieurs.', source: UKY_612 },
    { valeur: '1 mois à 2 ans', texte: 'pour la mite des vêtements : sa croissance est plus lente et plus discrète, ce qui la rend facile à sous-estimer.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Montévrain : de quelle taille est votre problème, quartier par quartier ?',
    intro: 'Vieux village, maisons des années 1990, écoquartier : la commune a grandi par anneaux. Dans chacun, une infestation trouve un espace différent où s’étendre.',
    zones: [
      {
        nom: 'Le vieux village',
        texte: 'Les maisons les plus anciennes forment le premier anneau. Elles sont rares, 75 résidences principales seulement datent d’avant 1919 (Insee), et elles peuvent avoir une cave, des combles, des murs épais. Une infestation y dispose de place sans se faire voir : un tapis roulé en haut, des provisions en bas. Ici, nous mesurons à la verticale, en comptant les niveaux touchés, avant de fixer l’étendue du traitement. Un seul étage atteint, et l’on reste dans le petit format ; deux étages, et la maison entière doit être parcourue, escalier compris.',
      },
      {
        nom: 'La rue des Binaches et les pavillons',
        texte: 'Haies, jardins, garages : la maison individuelle multiplie les réserves. Le sac de croquettes du garage, à l’échelle d’un insecte, est un entrepôt. S’il est atteint depuis l’été, la cuisine n’est que sa banlieue. Dans les pavillons du secteur de la **rue des Binaches**, nous demandons d’abord le poids et l’âge du plus gros sac de la maison, car c’est lui qui donne la mesure.',
        photo: photoVille('montevrain', 'rue-binaches.jpg', 'La rue des Binaches bordée de haies à Montévrain', 'La **rue des Binaches** : dans une maison avec garage, un gros sac de croquettes peut faire changer une infestation de mites d’échelle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Binaches_-_Mont%C3%A9vrain_(FR77)_-_2025-08-03_-_2.jpg'),
      },
      {
        nom: 'L’écoquartier des Roseaux',
        texte: 'Des immeubles récents, reliés par des chemins et des **jardins en terrasses**. Les murs sont lisses, les plinthes ajustées, et la mite alimentaire n’en a cure : il lui faut un paquet, puis un angle de plafond. L’avantage du neuf se trouve ailleurs. Moins de fentes, donc un foyer plus facile à cerner, à condition de réagir tant qu’il tient dans un placard. Au-delà, le traitement s’étend aux caissons voisins et à l’angle du plafond, puis au séjour si la cuisine est ouverte.',
        photo: photoVille('montevrain', 'jardins-terrasses.jpg', 'Un chemin entre les résidences, près des jardins en terrasses de Montévrain', 'Un **chemin de l’écoquartier** : dans un logement récent, un foyer de mites se délimite vite s’il est pris au début.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Jardins_Terrasses_Mont%C3%A9vrain_-_Mont%C3%A9vrain_(FR77)_-_2025-08-09_-_2.jpg'),
      },
      {
        nom: 'Autour de la gare du Val d’Europe',
        texte: 'Depuis la **gare du RER A**, on rejoint Paris ou la gare TGV voisine. L’Insee compte 786 résidences secondaires et logements occasionnels dans la commune en 2023. Quand un meublé reste vide plusieurs semaines, personne ne voit le premier papillon, ni le dixième. L’échelle du problème se découvre d’un coup, au retour. Nous conseillons de ne laisser ni denrée ouverte ni plaid de laine non lavé, et de jeter un œil aux angles du plafond avant de défaire les valises.',
        photo: photoVille('montevrain', 'gare-val-europe.jpg', 'La passerelle vitrée de la gare du Val d’Europe, côté Montévrain', 'La **gare du Val d’Europe** : dans un meublé occupé par périodes, les mites peuvent se multiplier entre deux séjours.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Val_Europe_-_Mont%C3%A9vrain_(FR77)_-_2024-07-20_-_4.jpg'),
      },
      {
        nom: 'L’étang et les résidences voisines',
        texte: 'Bordé de roseaux, l’**étang** occupe un creux entre les quartiers. Il ne produit pas de mites, quoi qu’en disent les soirs d’été où des insectes volent autour des lampes. Avant de vous croire envahi, prenez un spécimen en photo : bien des papillons se ressemblent de loin. Si les ailes n’ont ni la bande cuivrée ni l’éclat doré, l’échelle de votre problème est peut-être zéro.',
        photo: photoVille('montevrain', 'etang.jpg', 'L’étang de Montévrain bordé de roseaux', 'L’**étang de Montévrain** : un papillon entré par la fenêtre un soir d’été n’est pas forcément une mite de la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89tang_Mont%C3%A9vrain_-_Mont%C3%A9vrain_(FR77)_-_2025-08-03_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Montévrain : quatre signes et la taille d’infestation qu’ils laissent supposer',
    intro: 'Un même insecte ne raconte pas la même chose selon qu’on le trouve seul, par dizaines ou accompagné de dégâts. Voici comment nous interprétons ces quatre images.',
    items: [
      {
        nom: 'Un adulte isolé dans la cuisine : petite échelle, peut-être',
        texte: 'Gris clair près du corps, cuivré au bout des ailes, il appartient à l’espèce **pyrale des fruits secs**, la mite alimentaire. Seul, il peut sortir d’un unique paquet acheté récemment. Ouvrez tout de même le reste : une femelle suffit à fonder la génération suivante, et ses œufs éclosent en deux à quatorze jours.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : un seul individu invite à contrôler tous les paquets avant que le problème ne grandisse.' },
      },
      {
        nom: 'Des cadavres dans plusieurs placards : échelle moyenne',
        texte: 'Trouver la même aile bicolore, sèche, dans trois meubles différents signifie que les adultes ont circulé. L’infestation n’est plus celle d’un paquet. Regardez les **toiles** dans les farines, puis les murs : des larves blanchâtres à rosées en route vers le plafond indiquent que des cocons se préparent hors des placards.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : présente dans plusieurs meubles, elle montre que l’infestation a dépassé un seul paquet.' },
      },
      {
        nom: 'Un point doré dans la penderie : échelle inconnue',
        texte: 'Discrète, longue de moins d’un centimètre, la **mite des vêtements** ne se laisse pas compter. Elle fuit le jour et l’adulte ne prend aucun repas. Une seule aperçue peut correspondre à quelques larves ou à plusieurs dizaines. Il faut donc mesurer autrement, par les textiles, un par un, et par le tapis.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : on ne juge pas l’étendue au nombre d’adultes, mais à l’état des lainages.' },
      },
      {
        nom: 'Des trous sur plusieurs pièces : grande échelle',
        texte: 'Un pull percé reste une affaire de tiroir. Un pull, un feutre et une bordure de tapis percés dans deux pièces changent la donne. Relevez la soie, les **crottes assorties au tissu**, les coutures rongées. Des enveloppes velues sans soie élargissent encore l’enquête, puisque l’anthrène vit des mêmes matières.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites sur la laine** : le nombre d’objets et de pièces touchés donne la mesure de l’infestation.' },
      },
    ],
  },
  local: {
    titre: 'Du paquet au logement : les quatre tailles d’une infestation de mites à Montévrain',
    paras: [
      '**Taille un, le paquet.** Des fils dans un sachet de semoule, rien autour. C’est le meilleur moment pour agir : jeter le sachet dans un sac noué, ouvrir les voisins, aspirer la planche. Si l’aliment vient d’être acheté, l’histoire peut s’arrêter là. Le contrôle doit cependant durer, car le cycle ordinaire avoisine cinquante jours. Un œuf tombé dans un joint aujourd’hui ne se fera connaître que dans plusieurs semaines.',
      '**Taille deux, le meuble.** Plusieurs denrées sont atteintes, des larves se promènent sur les charnières. Le sachet d’origine n’est plus seul en cause, et l’on ne sait plus lequel a commencé. À ce stade, l’aspiration des trous et un passage de vapeur évitent que le meuble ne redonne des papillons. Dans la penderie, c’est l’équivalent d’une étagère de lainages où trois pièces sont abîmées. Les vêtements partent au lavage, au nettoyage à sec ou au froid, et le traitement se concentre sur le meuble : fond, coins, dessous de la planche, plinthe située juste derrière.',
      '**Taille trois, la pièce.** Cocons au plafond, papillons dans le salon attenant : la cuisine ouverte des logements récents supprime la porte qui aurait pu ralentir l’insecte. Nous traitons alors les angles, les plinthes, les caissons, et nous examinons ce qui se trouve dans l’entrée ou le cellier. Pour la laine, ajoutez le dessous du lit et le tapis. Un simple tri ne tient plus tête à cette taille.',
      '**Taille quatre, le logement et au-delà.** Deux espèces, trois pièces, un garage. Ou bien un palier où plusieurs portes connaissent le même souci. Près de la moitié des ménages de la commune sont installés depuis moins de cinq ans (47,6 %, Insee, 2023) : on ne connaît pas toujours ses voisins, et l’on hésite à en parler. Un mot dans l’ascenseur aide à coordonner les traitements, au lieu de les répéter chacun de son côté.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Montévrain (77144) : mesurer, délimiter, traiter, mesurer encore',
    etapes: [
      { t: 'Mesurer à distance', x: 'Combien de papillons, dans combien de pièces, depuis quand ? Vos réponses et vos images donnent une première taille. Pour une pièce, le prix commence à **120 € TTC** ; pour un logement entier ou une entreprise, un devis gratuit est rédigé ([voir les prix pour les mites](/tarifs/mites)).' },
      { t: 'Délimiter sur place', x: 'Le technicien cherche la frontière : le dernier objet atteint, le premier objet sain. Il va au-delà de cette ligne d’un meuble ou d’une pièce, pour être sûr. Provisions, textiles, tapis, annexes, tout ce qui peut nourrir une larve est regardé. Vous savez alors où commence le traitement et où il s’arrête.' },
      { t: 'Traiter à l’intérieur de la limite', x: '**Aspiration** complète, **vapeur sèche** sur les supports compatibles, **froid** pour les étoffes fragiles, **insecticide** localisé dans les fentes à partir du moment où l’étendue le justifie. Ce que vous mangez, portez ou étendez sur votre lit reste sans produit.' },
      { t: 'Mesurer de nouveau', x: 'Les **pièges à phéromones** comptent les mâles restants. Si le chiffre baisse, l’infestation rétrécit. Attestation et consignes vous sont laissées, et la **garantie d’un an** prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montévrain (77144) : cinq tailles d’infestation, cinq situations types',
    cas: [
      { t: 'Un sachet, une planche', x: 'Situation type dans une cuisine neuve : le mélange de graines du petit déjeuner contient des fils. Rien ailleurs. Nous pouvons vous conseiller à distance : tri, aspiration, bocaux, surveillance. Si des papillons reviennent, l’échelle a changé, et une visite devient utile.' },
      { t: 'Une cuisine ouverte sur le salon', x: 'Imaginons des cocons derrière les rideaux du séjour. Les larves ont traversé la pièce depuis l’îlot central. La limite est tracée au niveau de l’entrée. Le traitement couvre les caissons, les angles du plafond et la tringle, tandis que les aliments ouverts sont écartés.' },
      { t: 'Un dressing et deux chambres', x: 'Prenons une maison où trois personnes ont des pulls troués. Le point commun est un panier de laine à tricoter, qui passe de pièce en pièce. Le panier va au froid, les chambres sont inspectées une à une, les plinthes des placards traitées. Une seule source, plusieurs scènes.' },
      { t: 'Le meublé rouvert après des semaines', x: 'Supposons un studio inoccupé, des biscuits et du cacao laissés sur une étagère, un plaid de laine sur le fauteuil. Au retour, des papillons volent partout. La cuisine se vide entièrement, le plaid part au lavage ou au froid, puis les fentes du logement reçoivent un traitement complet.' },
      { t: 'La réserve d’un commerce de la zone', x: 'Cas imaginé d’un magasin où une palette d’aliments pour animaux est atteinte. L’échelle est celle du stock. Nous isolons la palette, nous vérifions les rangées voisines, nous établissons un devis pour les pieds de rayonnage et les joints de dalle, et nous plaçons des pièges de suivi.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Montévrain : plus l’infestation est grande, plus il faut savoir qui paie',
    paras: [
      '**À l’échelle d’un placard**, la question ne se pose guère. L’occupant fait le tri et, si nécessaire, commande le traitement. Ses courses, son tapis ou ses pulls en sont l’origine probable, et le propriétaire du logement n’est pas concerné.',
      '**À l’échelle d’un logement que l’on vient de prendre**, le bailleur entre en scène. L’article 6 de la **loi du 6 juillet 1989** l’oblige à délivrer un bien sans espèces nuisibles ni parasites ; l’absence d’animaux nuisibles fait aussi partie du logement décent, d’après Service-public.fr. Un immeuble récent ne change rien à ce principe. Constatez, datez, écrivez.',
      '**À l’échelle de l’immeuble**, c’est au syndic de coordonner. Un local commun encombré ou une gaine en cause justifient une désinsectisation collective, dont la dépense peut rejoindre les charges récupérables. Voyez aussi [notre guide sur le paiement des traitements en location](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment évaluer la taille d’une infestation de mites chez moi ?', a: 'Comptez trois choses : les denrées ou les textiles touchés, les meubles concernés, les pièces où vous voyez des insectes. Un seul de chaque, et le problème est petit. Dès que l’un de ces nombres dépasse deux, un avis professionnel vous fera gagner du temps.' },
    { q: 'Quel prix pour une pièce, et pour toute la maison, à Montévrain ?', a: 'La pièce, cuisine ou penderie, est traitée à partir de **120 € TTC**. Pour une maison entière, le devis dépend du nombre de zones ; il est gratuit et vous parvient avant toute intervention. Une maison dont une seule pièce est atteinte ne se paie pas comme une maison entière.' },
    { q: 'Mon appartement des Roseaux est récent : comment des mites ont-elles pu arriver ?', a: 'Avec vous, sans que vous y soyez pour rien. Un paquet déjà contaminé au magasin, un carton de déménagement, un plaid qui dormait depuis longtemps. L’âge de l’immeuble ne les arrête pas. Pris au premier paquet, le problème reste d’ailleurs plus simple à cerner dans un logement récent, dont les murs ont moins de fentes.' },
    { q: 'Je viens d’emménager à Montévrain, que contrôler dans mes cartons ?', a: 'Ceux qui contiennent de la nourriture sèche et ceux qui contiennent de la laine, de la soie ou des plumes. Ouvrez-les en premier, sur un sol dégagé. Les autres peuvent attendre, ils ne nourrissent aucune larve.' },
    { q: 'Les travaux de l’écoquartier peuvent-ils amener des mites ?', a: 'Rien ne permet de l’affirmer. La poussière et le remue-ménage ne nourrissent pas ces insectes. Cherchez du côté des provisions et des lainages, puis des objets entrés récemment.' },
    { q: 'Mon studio près de la gare reste vide des semaines : que faire avant de partir ?', a: 'Emportez ou jetez les denrées ouvertes, videz la poubelle, lavez les couvertures de laine et rangez-les en housse étanche. Baisser le chauffage ralentit aussi l’insecte, sans l’éliminer.' },
    { q: 'L’étang de Montévrain attire-t-il les mites en été ?', a: 'Les papillons qui viennent aux lampes un soir de juillet ne sont pas forcément des mites, et la mite des vêtements, elle, évite la lumière. Une photo nette des ailes permet de trancher.' },
    { q: 'À partir de quand un tri ne suffit-il plus ?', a: 'Quand les papillons reviennent après un tri complet, ou quand des cocons se trouvent hors du placard. L’infestation a alors quitté les paquets. Il faut traiter les trous, les joints et les angles, pas seulement jeter.' },
    { q: 'Combien de papillons peut donner une seule femelle ?', a: 'Elle pond de cent à trois cents œufs dans le cas de la mite alimentaire. Tous ne deviendront pas adultes, mais cela explique qu’un placard calme puisse se remplir en deux ou trois mois.' },
    { q: 'La mite des vêtements grandit-elle aussi vite ?', a: 'Non. Elle pond quarante à cinquante œufs, et son développement prend d’un mois à deux ans. En contrepartie, elle passe longtemps inaperçue, et les dégâts sont déjà faits quand on la voit.' },
    { q: 'Un paquet contaminé, faut-il jeter tous les autres ?', a: 'Non. Ouvrez-les et regardez le contenu sur une assiette. Gardez ce qui était hermétique et ce qui est propre. Jetez ce qui porte des fils, des grumeaux ou des larves, ainsi que les emballages percés.' },
    { q: 'Ma cuisine est ouverte sur le séjour : dois-je traiter les deux ?', a: 'Nous inspectons toujours les deux, car une larve peut traverser la pièce pour trouver un angle tranquille. Le traitement, lui, ne concerne que les zones où des traces existent.' },
    { q: 'Quelle est la plus grande erreur au début d’une infestation ?', a: 'Écraser les papillons et se croire tiré d’affaire. Les larves restent dans l’aliment. Le mois suivant, il y en a davantage. Cherchez le paquet le jour où vous voyez le premier adulte.' },
    { q: 'Le congélateur peut-il régler une petite infestation ?', a: 'Il aide. Un petit sac de graines passe quatre jours à −18 °C. Pour un lainage, il faut au moins deux semaines, entre −18 et −20 °C, sous emballage étanche. Le congélateur ne traite ni le meuble ni la pièce.' },
    { q: 'Dans un grand foyer, un insecticide est-il obligatoire ?', a: 'Non, pas par principe. Il devient utile quand des larves se dispersent dans des fentes que la vapeur n’atteint pas. Il est alors posé de façon localisée, jamais sur les aliments, les habits ou les lits.' },
    { q: 'Une seule boule antimite par armoire, est-ce raisonnable ?', a: 'Ni une ni dix. Les anciennes boules peuvent contenir du paradichlorobenzène, interdit en tant que biocide dans l’Union européenne depuis 2008. Et l’odeur ne remplace pas le lavage d’un pull ni le nettoyage d’une plinthe.' },
    { q: 'Des mites chez soi, est-ce un problème de santé ?', a: 'Elles ne piquent pas et on ne leur connaît pas de maladie transmise. Une réaction allergique à la mite des vêtements est possible. Un aliment souillé se jette. En cas de symptôme, un médecin reste le bon interlocuteur.' },
    { q: 'Le doudou de mon enfant est troué : faut-il le jeter ?', a: 'Pas tout de suite. Écartez-le, regardez s’il est en laine ou en feutre, puis lavez-le à chaud si c’est permis, ou placez-le au froid. Contrôlez le coffre à jouets et le tapis de la chambre. Aucun insecticide n’est appliqué sur un jouet ou sur la literie, quelle que soit l’étendue du traitement.' },
    { q: 'Votre équipe passe-t-elle également à Lagny et dans les communes proches ?', a: 'Oui. Lagny, qui touche Montévrain, a sa page : [les mites à Lagny-sur-Marne](/mites/lagny-sur-marne). Pour le reste du secteur, voyez [nos traitements contre les mites](/services/mites).' },
    { q: 'Comment obtenir une réponse sans attendre une visite ?', a: 'Envoyez une photo et trois chiffres sur WhatsApp, au **07 68 07 72 19** : nombre de papillons, de meubles, de pièces. Vous recevez une première évaluation et un devis gratuit. L’appel fonctionne aussi bien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Montévrain', 'écoquartier des Roseaux, gare du Val d’Europe, étang, vieux village'),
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
      titre: 'Se débarrasser des mites à Montévrain (77144) : 7 points pour agir avant le changement d’échelle',
      points: [
        '**Un paquet** se jette, **un meuble** se nettoie, **une pièce** se traite.',
        '**Compter** denrées, meubles et pièces : trois nombres disent où vous en êtes.',
        '**Un logement neuf** n’est pas à l’abri, l’insecte arrive avec les achats et les cartons.',
        '**Une absence de plusieurs semaines** laisse le champ libre aux deux espèces.',
        '**Le prix grandit avec la surface touchée** : 120 € TTC pour commencer, puis devis ([voir la grille](/tarifs/mites)).',
        '**Aspirateur, vapeur, froid** d’abord ; insecticide dans les fentes si l’étendue l’exige.',
        '**Garantie d’un an**, urgence prise en compte toute la semaine, sans supplément.',
      ],
    },
    barometre: 'Logements, cycles, pontes, températures : chaque nombre de cette page a une source, listée après les questions. Pour comprendre comment un premier paquet devient un foyer, lisez [les mites alimentaires, de l’achat au placard](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Si vous n’arrivez pas à nommer ce que vous comptez, commencez par [identifier l’insecte](/identifier-nuisible). La différence entre les deux espèces est expliquée dans [mites de cuisine et mites de vêtements : le comparatif](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Quelle élimination des mites selon l’étendue ? Les méthodes à Montévrain',
      intro: 'Une petite infestation se règle avec peu de moyens, une grande en demande plusieurs. Nous montons d’un cran seulement si la taille du foyer l’impose.',
      items: [
        { t: 'Au premier cran, l’aspiration', x: 'Toujours présente, quelle que soit la taille. Elle réduit immédiatement le nombre d’œufs, de larves et de cocons, et montre au passage jusqu’où ils sont allés.' },
        { t: 'Au deuxième, la vapeur sèche', x: 'Étagères, joints, tapis, fauteuils : elle tue ce que l’aspirateur n’a pas décollé. Elle agit sur le moment, sans persistance, et demande une matière capable de supporter la chaleur.' },
        { t: 'Pour les textiles, le froid', x: 'Un seul pull ou vingt lainages, le traitement par le froid suit la même règle : sac étanche, deux semaines ou plus. C’est la place dans le congélateur qui limite l’échelle.' },
        { t: 'Au dernier cran, l’insecticide', x: 'Quand plusieurs pièces sont atteintes ou que des vides restent inaccessibles. Application professionnelle, dans les fentes, après avoir retiré vivres et linge.' },
        { t: 'À tous les crans, le piège de suivi', x: 'Il compte les mâles d’une seule espèce. C’est notre compteur, pas notre arme : la courbe qu’il dessine dit si le traitement a réduit la population.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi consulter notre société de désinsectisation à Montévrain avant que les mites ne se multiplient',
      items: [
        { t: 'Une évaluation honnête', x: 'Si un tri convient, nous vous le disons au téléphone, sans vous vendre un traitement dont vous n’avez pas besoin.' },
        { t: 'Un devis proportionné', x: 'Le prix suit l’étendue constatée. Il est connu avant le passage et identique le samedi.' },
        { t: 'Une limite clairement tracée', x: 'Vous savez quelles pièces sont saines et pourquoi nous ne les traitons pas.' },
        { t: 'Une vie de famille respectée', x: 'Âge des enfants, animaux, allergies : ces informations orientent le choix de la méthode.' },
        { t: 'Une présence discrète', x: 'Le véhicule banalisé se demande au moment du rendez-vous.' },
        { t: 'Un suivi mesurable', x: 'Pièges, attestation, garantie d’un an : vous pouvez constater que le nombre diminue.' },
      ],
    },
    attente: {
      titre: 'En attendant le passage à Montévrain : empêcher les mites de gagner une pièce de plus',
      faire: [
        'Sortir le **paquet atteint** du logement, bien fermé.',
        'Tenir **fermée** la porte de la pièce concernée.',
        'Relever le **nombre de papillons** vus chaque soir.',
        'Isoler les **lainages intacts** des lainages percés.',
        'Vérifier le **cellier et le garage**, même sans papillon.',
      ],
      eviter: [
        'Répartir les denrées suspectes **dans d’autres meubles**.',
        'Partir en congés en **laissant le problème** en l’état.',
        'Déclencher un **fumigène du commerce** dans toute la maison.',
        'Transporter un **panier de laine** de chambre en chambre.',
        'Acheter des provisions **en gros** cette semaine-là.',
      ],
      note: 'Les trous se multiplient, mais aucun papillon ni fil n’apparaît ? L’insecte est peut-être un autre : consultez [anthrènes, comment les reconnaître et les traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Un placard d’appartement et une maison avec garage ne sont pas à la même échelle. À Montévrain, le montant est fixé sur l’étendue réelle, d’après vos photos et vos comptages, avant que nous prenions l’autoroute.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Montévrain : et si la courbe repart ?',
      paras: [
        'Après un bon traitement, le nombre de papillons baisse par paliers. Un ou deux retardataires, sortis de cocons déjà formés, n’inversent pas la tendance.',
        'Si la courbe remonte, ou si une nouvelle pièce est touchée, prévenez-nous. Nous mesurons à nouveau, nous cherchons ce qui nourrit la reprise et nous traitons si besoin. Cette garantie dure **un an** à partir de l’intervention.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces de Montévrain : les mites à l’échelle d’un stock',
      intro: 'La commune accueille un centre commercial, des usines et des bureaux. Entre un tiroir et un rayonnage, l’insecte est le même ; seule la quantité de nourriture change. Le traitement s’organise donc par zones, pour que l’activité continue à côté.',
      items: [
        { t: 'Commerces alimentaires', x: 'Le lot suspect est écarté, ses voisins contrôlés, les fentes du local traitées. Vous gardez une attestation, utile pour l’hygiène des denrées exigée par le règlement (CE) n° 852/2004.' },
        { t: 'Hôtels, résidences et meublés', x: 'Couvertures, tapis, kitchenettes : une chambre atteinte conduit à contrôler les chambres contiguës, puis la lingerie.' },
        { t: 'Bureaux et salles de pause', x: 'Un placard à biscuits partagé grandit vite et n’appartient à personne. Nous le remettons en ordre et traitons ses joints, en dehors des horaires de travail.' },
        { t: 'Boutiques de mode', x: 'Nouveautés et invendus sont inspectés séparément. Devis sur l’ensemble de la réserve ; voir nos services aux [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Rester à petite échelle : cinq habitudes après la disparition des mites',
      items: [
        { t: 'Acheter à sa mesure', x: 'Un paquet fini dans le mois laisse peu de temps à une génération complète.' },
        { t: 'Cloisonner', x: 'Un bocal par denrée. Si l’un est atteint, les autres ne le savent même pas.' },
        { t: 'Regarder tôt', x: 'Un fil dans la farine, un papillon sur le mur : traitez ce premier signe comme une information, pas comme un détail.' },
        { t: 'Laver ce qui a été porté', x: 'Un lainage propre, en housse close, intéresse moins les larves qu’un pull rangé tel quel.' },
        { t: 'Déplacer pour nettoyer', x: 'Le lit, le canapé, le tapis du séjour : ce qui ne bouge jamais finit par abriter quelque chose.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montévrain (77144) : quand l’infestation grandit plus vite que vous',
      paras: [
        'Hier trois papillons, ce soir quinze, et des larves dans la chambre du bébé : cette **urgence**-là se mesure. Nous prenons les appels tous les jours, y compris le soir, le dimanche et les jours fériés, sans changer le prix.',
        'Le **07 68 07 72 19** répond aux appels et aux messages WhatsApp. Décrivez l’étendue, joignez une image : notre **exterminateur** vous dit comment contenir l’infestation, chiffre le traitement et propose une date.',
      ],
    },
    mairieNote: 'À Montévrain, la **mairie** n’est pas compétente pour des mites dans un logement privé. Selon la taille du problème, tournez-vous vers votre **bailleur**, votre **syndic** ou un professionnel. Le service d’hygiène municipal reste utile face à un logement insalubre.',
  },
}

export default fiche
