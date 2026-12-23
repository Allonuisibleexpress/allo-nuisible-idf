import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92049',
  signes: {
    titre: 'Punaises de lit à Montrouge : les six preuves à chercher dans un petit appartement',
    intro: 'Dans quarante mètres carrés, tout est à moins de trois pas du lit : l’étagère, le bureau, la porte d’entrée. Bonne nouvelle, le tour complet se fait en une demi-heure. Prenez les photos dans l’ordre et cochez.',
    items: [
      'Un insecte sans ailes, au corps ovale et plat quand il est à jeun. Sur une **mezzanine**, examinez les boulons des montants et le dessous des planches qui portent le matelas.',
      'De tailles variées, car elles muent cinq fois. Collez un ruban adhésif le long du rebord du lit pendant une nuit : une larve translucide s’y laisse parfois prendre.',
      'Un éclat de nacre sur du bois sombre. Dans un immeuble **1900**, explorez le revers de la cimaise et la baguette électrique qui descend vers la prise.',
      'Au-dessus de l’oreiller, une affiche peut cacher ce que le mur révèle. Décrochez-la à plat, retournez-la, puis comparez avec la photo ci-dessus.',
      'Une rangée de boutons le lundi, rien le mardi : c’est classique, l’insecte ne mange pas chaque nuit. Un calme de quelques jours n’est donc pas une guérison.',
      'Grains noirs, mues vides, œufs collés et insectes de toutes tailles : le nid est là. Dans un studio, il se trouve rarement à plus d’un bras de l’oreiller.',
    ],
  },
  chiffres: {
    titre: 'Montrouge vue par l’Insee : petits logements, longs baux et punaises de lit',
    intro: 'La ville a perdu des habitants entre 2017 et 2023, mais pas des lits de passage. Voici les données qui éclairent la façon dont on y loge, et ce qu’elles suggèrent quand on inspecte.',
    lignes: [
      { i: 'Ménages d’une personne', v: '11 632, soit 48,8 %', x: 'Près d’un foyer sur deux n’a qu’un dormeur. Pas de second avis au réveil : le drap blanc sert de témoin.' },
      { i: 'Appartements', v: '26 361, soit 96,3 % des logements', x: 'Un câble, un tuyau, une descente d’eau : dans un immeuble, le voisin commence là où finit la plinthe.' },
      { i: 'Une ou deux pièces', v: '3 995 et 6 799 logements', x: 'Le couchage occupe une bonne part de la surface. La visite va vite, à condition que le sol soit libre.' },
      { i: 'Emménagés depuis moins de deux ans', v: '3 196 ménages, soit 13,5 %', x: 'Un meublé change de mains : l’état du sommier doit figurer à l’inventaire, noir sur blanc.' },
      { i: 'Habitants de 25 à 39 ans', v: '12 162, soit 26,3 %', x: 'Bureaux, déplacements, colocations. Dire les choses simplement au travail fait partie du traitement.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '1 265 en 2023, 575 en 2012', x: 'Des appartements ouverts par intermittence : un voisin absent n’est pas un voisin contrôlé.' },
      { i: 'Logements vacants', v: '2 348 en 2023', x: 'Une cloison donne parfois sur une pièce vide. Demandez au syndic depuis quand elle l’est.' },
      { i: 'Bâtis avant 1919', v: '1 430, soit 6,1 %', x: 'Peu répandus, riches en moulures. Le relief des murs y double le temps d’inspection autour du lit.' },
      { i: 'Accueil touristique en 2026', v: '8 hôtels, 996 chambres, une résidence de 512 places', x: 'Une offre considérable pour deux kilomètres carrés : bagages et literies y tournent toute l’année.' },
    ],
    note: 'Insee, recensement 2023 ; hôtels et résidence au 1er janvier 2026. Rien ici ne dénombre des infestations. Les enquêtes de santé publique se trouvent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Studio, chambre sous les toits, trois-pièces : traiter les punaises de lit à Montrouge',
    intro: 'Le même mètre carré peut servir de salon, de bureau et de chambre. C’est l’usage de la pièce, plus que son nom sur le plan, qui oriente la méthode. Six cas types pour vous situer.',
    lignes: [
      { l: 'Studio avec mezzanine près de Barbara', risque: 'Boulons, planches, luminaire, escalier du lit', methode: '**Cryogénie** du matelas, vapeur sur la structure', preparer: 'Descendre les objets, laisser le matelas en haut' },
      { l: 'Deux-pièces au-dessus d’un commerce', risque: 'Colonne technique, plinthes, chambre sur cour', methode: 'Identification de l’insecte, puis froid et vapeur', preparer: 'Capturer un spécimen, le conserver sous adhésif' },
      { l: 'Immeuble 1900 avenue Verdier', risque: 'Cimaises, parquet, cadres accrochés', methode: '**Vapeur sèche** le long des reliefs', preparer: 'Décrocher les cadres, les garder dans la pièce' },
      { l: 'Meublé loué à l’année', risque: 'Literie fournie, canapé, placards', methode: 'Neige carbonique, compte rendu pour le bailleur', preparer: 'Ressortir l’inventaire et ses photos' },
      { l: 'Trois-pièces en logement social au Haut-Mesnil', risque: 'Chambres d’enfants, mur commun', methode: 'Protocole **mixte** si la colonie est étendue', preparer: 'Joindre les voisins par le bailleur' },
      { l: 'Appartement en résidence de tourisme', risque: 'Valises, lit d’appoint, penderie', methode: 'Froid, contrôle de l’étage', preparer: 'Prévenir l’accueil, changer de logement une seule fois' },
    ],
    fin: 'Studio et T1 : le traitement des punaises de lit débute à 290 € TTC, contre-visite comprise. Deux-pièces et plus : devis gratuit, après quelques photos. Tout est détaillé sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Montrouge : le guide des petites surfaces et des murs partagés',
    intro: 'Un lit perché, un restaurant sous le plancher, un trou percé pour la fibre, une bouteille d’alcool à brûler que l’on ferait mieux de reposer : sept situations de ville dense, avec leur mode d’emploi.',
    blocs: [
      {
        t: 'Louer meublé : l’inventaire que personne ne lit jusqu’au bout',
        paras: [
          'Il est agrafé derrière le bail, entre la liste des petites cuillères et celle des ampoules. Une ligne dit « matelas, bon état ». Personne ne l’a soulevé. Le jour de l’entrée, prenez ce document au sérieux et complétez-le devant le propriétaire : dessus et dessous du matelas, coutures, lattes, dos de la tête de lit, coffre du canapé. Une photo par ligne, date visible. Le tiroir sous le lit et le coussin des chaises rembourrées méritent leur ligne aussi.',
          'Vous découvrez un point douteux ? Écrivez-le, sans accuser. « Taches brunes sur la latte trois, à vérifier » suffit. Le bailleur a tout intérêt à lever l’incertitude avant votre première nuit, puisqu’il doit fournir un logement exempt de nuisibles. Ne montez pas vos affaires tant que la question reste ouverte : elles compliqueraient la visite et brouilleraient l’origine. Une journée d’attente, valises fermées dans l’entrée, vaut mieux qu’un an de courriers.',
          'Côté propriétaire, le même papier vous protège. Refaites les photos entre deux occupants et joignez, le cas échéant, l’attestation du dernier traitement. Une housse claire sur le matelas, un sommier à lattes plutôt qu’un caisson tapissé, un lit que l’on tire facilement : ces choix d’équipement réduisent le temps de contrôle à quelques minutes. Ils coûtent moins cher qu’un mois de loyer perdu. Le locataire suivant, lui, appréciera de recevoir des images nettes plutôt qu’une promesse.',
        ],
      },
      {
        t: 'Mezzanine : la chambre est à deux mètres de haut, l’inspection aussi',
        paras: [
          'Gagner une pièce en dormant sous le plafond, l’idée est bonne et la structure bavarde. Poteaux, traverses, boulons traversants, garde-corps : chaque liaison laisse un interstice. Le plafond, si proche, devient un mur de plus à regarder. Grimpez avec une lampe frontale pour garder les mains libres, et commencez par les quatre angles du plateau, matelas soulevé côté pieds. Quelqu’un tient l’échelle, quelqu’un regarde : à deux, c’est l’affaire d’un quart d’heure.',
          'Descendez ensuite barreau après barreau. L’échelle ou l’escalier du lit se néglige toujours, alors que sa fixation supérieure touche presque l’oreiller. Regardez aussi le luminaire à pince et l’étagère bricolée pour poser le téléphone. Sous la plateforme, le bureau ou le canapé reçoit ce qui tombe : un drap blanc étendu là pendant deux nuits joue le rôle de filet. Pliez-le vers l’intérieur avant de l’examiner à la fenêtre.',
          'Pour l’intervention, laissez le matelas en place. Le descendre seul est risqué, et ferait traverser la pièce à ce qu’il contient. Vérifiez que l’échelle tient bon, débarrassez la plateforme des livres et des câbles, signalez-nous la hauteur sous plafond. La [neige carbonique](/services/cryogenie-punaises-de-lit) se projette en hauteur sans mouiller les prises, et la vapeur s’occupe des assemblages de bois ou de métal.',
        ],
      },
      {
        t: 'Vivre au-dessus d’un commerce : êtes-vous sûr qu’il s’agit d’une punaise ?',
        paras: [
          'Un logement situé sur un restaurant ou une boulangerie voit passer d’autres visiteurs. La jeune blatte, brune et petite, est confondue avec la punaise de lit dans la pénombre d’une cuisine. Elle court vite, ses antennes sont longues, elle fuit vers l’évier ou le réfrigérateur. La punaise, elle, avance lentement et vous la croiserez plutôt près du lit que près du grille-pain. Leurs traces diffèrent aussi : grains secs dans un placard pour l’une, points d’encre sur le bois du lit pour l’autre.',
          'Capturez avant de juger. Un verre, une feuille, un morceau d’adhésif, et vous avez de quoi nous interroger sur WhatsApp. Le lieu de la capture compte presque plus que l’insecte : notez la pièce, l’heure, la distance au couchage. Deux espèces peuvent aussi cohabiter dans le même logement. Dans ce cas, chacune demande son traitement, et les produits de l’une n’agissent pas sur l’autre. D’où l’intérêt d’une identification ferme avant le devis.',
          'Le commerce du dessous n’est pas forcément responsable de vos piqûres. Personne ne dort dans une arrière-boutique, sauf exception. Interrogez plutôt les habitants des étages. Si une colonne traverse les niveaux, le syndic peut demander un contrôle des gaines. Pour affiner votre recherche, voyez [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit) pièce par pièce, du sommier au couloir.',
        ],
      },
      {
        t: 'Fibre, interphone, climatisation : ces trous que l’on a oubliés',
        paras: [
          'Chaque équipement a laissé un percement. Celui du câble de télévision en 1990, celui de la box l’an dernier, le passage de l’interphone derrière la porte. Dans un immeuble serré, certains débouchent directement chez le voisin ou dans la gaine du palier. Un trou de huit millimètres suffit largement à un insecte plat. Suivez vos câbles du mur jusqu’à l’appareil et comptez les ouvertures. Deux-pièces ou studio, vous en trouverez davantage que prévu, y compris derrière le meuble du téléviseur.',
          'Classez-les en deux groupes. Les percements loin de tout couchage attendront une journée de bricolage. Ceux qui se trouvent dans la chambre, à la tête du lit ou derrière le canapé où l’on dort, sont prioritaires. Éclairez le pourtour, puis entourez d’un papier blanc collé au ruban : si des points noirs s’y déposent, vous tenez une piste sérieuse, à photographier. Le papier reste en place une semaine, daté au crayon.',
          'Boucher tout de suite est tentant. Attendez d’avoir fait inspecter, sinon vous enfermeriez des insectes dans la cloison. Un traitement des punaises de lit commence par ouvrir, éclairer, traiter ; la finition vient après la deuxième visite. Mastic acrylique, plaque de propreté, passe-câble à brosse : le matériel est simple, et la dépense modeste au regard de la tranquillité obtenue.',
        ],
      },
      {
        t: 'Le mur au-dessus de l’oreiller : cadres, guirlandes, photos de famille',
        paras: [
          'C’est l’endroit le plus personnel de l’appartement et l’un des moins inspectés. Une rangée de cadres, un macramé, une guirlande lumineuse, des cartes postales fixées à la pâte adhésive. Chacun crée une ombre d’un demi-centimètre contre le mur. L’insecte qui descend la nuit vers le dormeur peut s’y arrêter au retour, le ventre plein, à une hauteur que l’aspirateur n’atteint jamais. Plus la chambre est petite, plus ce mur sert d’étagère, et plus il se charge.',
          'Faites une séance de décrochage, un dimanche. Un cadre après l’autre, posé face contre un linge clair, dos éclairé : regardez le carton, les agrafes, les cales en liège. Notez au crayon, sur le mur, l’emplacement des taches s’il y en a. Une toile de valeur ne se nettoie pas au jugé ; laissez-la dans la pièce et montrez-la au technicien avant toute chose.',
          'En cas d’infestation, ce mur reste nu entre les deux passages. Ce n’est pas une punition décorative, c’est un tableau blanc sur lequel toute trace nouvelle se voit. Vous raccrocherez vos souvenirs ensuite, avec de petites cales qui les tiennent à distance du plâtre. Un seul grand cadre, facile à décrocher, se surveille mieux que quinze miniatures. La guirlande, elle, se contrôle pince par pince avant de retrouver son clou.',
        ],
      },
      {
        t: 'Alcool à brûler, sèche-cheveux, essence : ce qu’il ne faut surtout pas tenter',
        paras: [
          'À trois heures du matin, on ferait n’importe quoi. C’est justement l’heure des mauvaises idées. Verser de l’alcool ou un solvant sur un sommier peut mettre le feu à une chambre, puis à un immeuble entier. Le bénéfice est nul : les œufs collés au fond d’une fente n’en reçoivent pas une goutte. Rangez la bouteille, ouvrez la fenêtre, buvez un verre d’eau. Aucune punaise ne mérite un incendie.',
          'Le sèche-cheveux et le décapeur thermique ne valent guère mieux. L’un souffle l’insecte plus loin, l’autre roussit le bois et les tissus. Quant aux insecticides interdits que l’on trouve encore sous le manteau, ils présentent un vrai danger pour les occupants ; lisez notre alerte sur le [Sniper 1000](/blog/insecticide-interdit-sniper-1000-danger). En présence d’un produit de ce type, aérez et signalez-le-nous avant la visite.',
          'Que faire alors, au milieu de la nuit ? Trois gestes utiles : écarter le lit du mur, remonter la couverture pour qu’elle ne touche plus le sol, photographier ce que vous voyez. Mettez l’insecte sous adhésif. Puis dormez, même mal. Le lendemain, un traitement des punaises de lit se prépare la tête froide, avec un devis et une date, sans que vos voisins aient appelé les pompiers.',
        ],
      },
      {
        t: 'Faut-il en parler au bureau ?',
        paras: [
          'Vous arrivez cerné, les bras couverts, et la réunion commence dans dix minutes. Rien ne vous oblige à un communiqué. Ni excuses, ni détails. La punaise ne vit pas sur les gens, et vos collègues ne risquent rien à vous serrer la main. Un mot au responsable peut suffire, surtout s’il vous faut une matinée pour ouvrir au technicien : « J’ai un souci de logement à régler jeudi. » Le reste vous appartient.',
          'Prenez en revanche deux précautions. Votre sac quitte la chambre et passe la nuit dans l’entrée ; votre manteau est accroché dans une pièce où personne ne dort. Si vous travaillez de chez vous, installez-vous à la cuisine plutôt que sur le lit. Notre article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) précise ce qui se passe quand un insecte est réellement vu dans des locaux.',
          'Le sommeil, enfin, mérite votre indulgence. Reportez ce qui demande une attention parfaite, évitez de conduire épuisé, parlez à votre médecin si l’angoisse s’installe. Le jour de l’intervention, une seule personne doit être présente. Nous venons aussi le soir et le samedi, sans majoration, de sorte qu’aucun congé n’est nécessaire pour retrouver des nuits correctes.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un deux-pièces de Montrouge, des punaises de lit : le déroulement type d’un traitement',
    intro: 'Situation type : une locataire seule, un meublé au troisième étage, un lit acheté par le propriétaire et des boutons depuis la fin du mois précédent.',
    etapes: [
      { t: 'Minuit et demi', x: 'Elle attrape un insecte sous un morceau d’adhésif. Pas de bombe, pas de lessive en panique : une photo, puis au lit.' },
      { t: 'Le lendemain matin', x: 'Message sur WhatsApp ou appel au 07 68 07 72 19. Nous confirmons l’espèce et rédigeons un devis gratuit, qu’elle transmet au bailleur.' },
      { t: 'La liste courte', x: 'Draps à 60 °C, cadres décrochés, dessous de lit vidé. Dans un petit logement, deux soirées suffisent.' },
      { t: 'La visite du soir', x: 'Froid sur le matelas et le canapé, vapeur sur les plinthes et le passage des câbles. Elle dort ensuite chez elle.' },
      { t: 'Le deuxième rendez-vous', x: 'Une dizaine de jours plus tard, quinze au plus. Le mur nu, au-dessus du lit, a été surveillé chaque matin.' },
      { t: 'La clôture', x: 'Attestation au bailleur et à la locataire, trous rebouchés, cadres raccrochés. Garantie d’un an sur les deux pièces.' },
    ],
  },
  choisir: {
    titre: 'Montrouge : six garanties à obtenir avant de faire traiter vos punaises de lit',
    intro: 'Un immeuble serré ne laisse pas de place à l’improvisation. Quelle que soit la société de désinsectisation que vous appelez, voici ce que vous devez savoir en raccrochant.',
    criteres: [
      { t: 'L’insecte a été identifié', x: 'Punaise, puce ou blatte : chacune appelle sa méthode. Le traitement des punaises de lit ne règle rien contre les deux autres. Une entreprise qui demande une photo avant de chiffrer travaille dans le bon ordre.' },
      { t: 'Le prix est arrêté', x: 'Le total doit figurer sur un document avant que quiconque sonne. Pour un studio, nous partons de **290 € TTC**.' },
      { t: 'Les accès sont compris', x: 'Mezzanine, escalier étroit, stationnement : décrivez tout au téléphone pour éviter un supplément de dernière minute.' },
      { t: 'La personne est habilitée', x: 'Le Certibiocide de l’exterminateur se présente sur demande. Un refus ou une excuse doit mettre fin à la conversation.' },
      { t: 'Le retour est prévu', x: 'Un traitement des punaises de lit comporte deux passages. Les nôtres sont compris dans le même devis, à 10 ou 15 jours d’intervalle.' },
      { t: 'Le papier final existe', x: 'Attestation datée, garantie d’un an, pièces nommées : c’est ce que réclamera votre bailleur, ou le prochain.' },
    ],
  },
  faq: [
    { q: 'L’alcool à brûler tue-t-il les punaises de lit ?', a: 'Il peut tuer un insecte touché directement, mais il n’atteint pas les œufs cachés et présente un danger d’incendie très sérieux. Ne l’utilisez jamais sur un lit ou un canapé. Écartez plutôt le couchage du mur, capturez un spécimen sous adhésif et demandez un devis gratuit le lendemain matin.' },
    { q: 'Comment inspecter un lit mezzanine dans un studio ?', a: 'Montez avec une lampe frontale et soulevez le matelas angle par angle, sans le descendre. Regardez les boulons, le dessous des planches, la fixation de l’échelle et le plafond au-dessus de la tête. Étendez un drap clair sous la structure pendant deux nuits : ce qui tombe du lit s’y verra.' },
    { q: 'Les punaises de lit passent-elles par les trous des câbles ?', a: 'Oui, un percement qui traverse la cloison peut leur servir de passage entre deux logements. Vérifiez en priorité ceux qui sont proches d’un lit. Ne les rebouchez pas avant l’inspection et la seconde visite. Ensuite, un mastic ou un passe-câble à brosse ferme la voie proprement, sans gêner l’installation.' },
    { q: 'Dois-je déclarer à mon employeur que j’ai des punaises chez moi ?', a: 'Aucune règle générale ne vous y oblige pour un bureau ordinaire. Gardez votre sac et votre manteau hors de la chambre, et prévenez votre responsable si un insecte est vu sur place. Si vous travaillez dans un lieu où l’on dort, hôtel, foyer ou établissement d’accueil, parlez-en sans attendre.' },
    { q: 'Le meublé que je loue avait déjà des punaises : comment le prouver ?', a: 'Rassemblez vos photos d’entrée, l’inventaire, la date des premières piqûres et tout message envoyé au bailleur. Un compte rendu d’inspection complète le dossier. La loi demande de toute façon au propriétaire un logement exempt de nuisibles ; la preuve sert surtout à éviter une discussion sur la facture.' },
    { q: 'Existe-t-il une solution d’urgence en pleine nuit à Montrouge ?', a: 'La nuit, le bon geste consiste à documenter et à protéger le lit, pas à pulvériser. Envoyez votre photo sur WhatsApp au 07 68 07 72 19 : nous revenons vers vous avec une identification, un prix et le premier créneau libre, samedi et dimanche compris. Le tarif ne change pas selon le jour.' },
  ],
}
export default plus
