import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93008',
  signes: {
    titre: 'Punaises de lit à Bobigny : ce que montrent les photos, et où regarder dans un logement balbynien',
    intro: 'Six images, six endroits. Tenez votre téléphone d’une main, soulevez de l’autre : le bon réflexe consiste à comparer ce que vous voyez avec la photo avant de nettoyer quoi que ce soit.',
    items: [
      'Brune, plate, ovale, longue de 5 à 7 mm : à jeun, elle ressemble à une lentille écrasée. Dans une chambre de tour, soulevez d’abord le bord du revêtement de sol, côté tête de lit.',
      'Une jeune larve mesure 1,5 mm et sa couleur se confond avec celle du bois clair. Sur un lit superposé, éclairez le dessous des barreaux de l’échelle : elle s’y tient à l’abri des regards.',
      'Blancs, brillants, longs d’un millimètre, ils restent collés à leur support. Cherchez-les dans les trous de vis du cadre, là où un chiffon passe sans rien ramener.',
      'Elles forment une constellation sur le tissu ou le papier peint. Dans un studio, inspectez le dos du clic-clac et la bande de mur qu’il touche.',
      'Des boutons en ligne ou en petit groupe, sur les zones restées hors du drap. Notez la date du premier : elle nous dira depuis combien de temps chercher.',
      'Peaux vides, œufs et adultes au même endroit : vous avez trouvé leur base. Dans les **maisons de ville**, c’est parfois une latte de plancher, à un pas du lit et non dessous.',
    ],
  },
  chiffres: {
    titre: 'Le logement à Bobigny en dix chiffres, lus du point de vue des punaises de lit',
    intro: 'Aucun de ces nombres ne compte des insectes. Ils racontent qui dort où, dans combien de pièces et depuis combien d’années, c’est-à-dire tout ce qui change la recherche puis le traitement.',
    lignes: [
      { i: 'Logements d’une seule pièce', v: '2 770, contre 1 166 en 2012', x: 'Le studio est devenu un format courant de la ville. On y dort, on y mange et on y range dans les mêmes mètres carrés : l’insecte a tout à portée.' },
      { i: 'Ménages locataires', v: '74,2 %', x: 'Trois foyers sur quatre ont un interlocuteur à prévenir avant de commander quoi que ce soit : leur bailleur.' },
      { i: 'Logements HLM loués vides', v: '10 225, soit 49,0 % des ménages', x: 'Un même gestionnaire pour tout un escalier, c’est un atout : il peut faire ouvrir plusieurs portes le même matin.' },
      { i: 'Ancienneté moyenne en HLM', v: '15,8 ans', x: 'Quinze ans de meubles, de tapis et de placards remplis. L’inspection prend du temps, et la préparation se fait pièce après pièce.' },
      { i: 'Emménagés depuis moins de 2 ans', v: '1 850 ménages, 4 153 personnes', x: 'Voilà ceux qui viennent de déplacer un lit. Leur contrôle utile a lieu dans les premières semaines, tant que les cartons restent groupés.' },
      { i: 'Couples avec enfants', v: '6 795 ménages, 29 775 personnes', x: 'Plusieurs lits par foyer, donc plusieurs cachettes. On inspecte le couchage de chacun, même de celui qui ne se plaint pas.' },
      { i: 'Personnes seules', v: '7 047 ménages, 33,6 %', x: 'Sans second dormeur pour comparer, le doute dure. Une photo du drap chaque matin remplace ce témoin.' },
      { i: 'Immeubles de 1946 à 1990', v: '6 217 puis 6 093 résidences principales', x: 'Dalles de béton, colonnes d’eau, plinthes rapportées : les passages se trouvent autour des tuyaux, pas dans les murs pleins.' },
      { i: 'Construits de 2006 à 2020', v: '3 918, soit 19,4 %', x: 'Le neuf n’a aucun privilège. L’insecte entre par la porte, dans un sac, et se contente d’une vis de sommier.' },
      { i: 'Hôtels au 1er janvier 2026', v: '3 hôtels, 313 chambres', x: 'De grands établissements : la chambre signalée se contrôle avec ses deux voisines d’étage.' },
    ],
    note: 'Données de l’Insee : recensement de 2023 pour les logements et les ménages, janvier 2026 pour les hôtels. Elles servent à préparer une visite, pas à classer les quartiers. Les chiffres nationaux sur l’insecte se trouvent dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Studio, tour, maison de ville : quel traitement des punaises de lit à Bobigny ?',
    intro: 'La méthode suit le bâti. Voici les situations types de la commune et ce que chacune demande, à vous comme à nous.',
    lignes: [
      { l: 'Studio récent, lit et salon confondus', risque: 'Clic-clac, meuble télé, bas de rideaux', methode: '**Cryogénie** sur tout le mobilier de la pièce', preparer: 'Regrouper les vêtements en sacs, laisser le canapé en place' },
      { l: 'Quatre-pièces en étage élevé au Chemin-Vert', risque: 'Chambres, puis fourreaux des tuyaux', methode: 'Protocole **mixte** et contrôle des logements accolés', preparer: 'Dégager l’accès aux arrivées d’eau et aux gaines' },
      { l: 'Appartement familial à l’Abreuvoir', risque: 'Lits superposés, coffres à jouets, matelas d’appoint', methode: 'Neige carbonique sur les lits, vapeur sur les plinthes', preparer: 'Laver les draps à 60 °C, isoler les peluches' },
      { l: 'Maison de ville à plancher de bois', risque: 'Joints de lames, dessous d’escalier, combles aménagés', methode: '**Vapeur sèche** latte par latte', preparer: 'Rouler les tapis, vider le bas des armoires' },
      { l: 'Petite copropriété à La Folie', risque: 'Mur commun entre deux chambres', methode: 'Deux lots traités à la même date si l’un et l’autre sont touchés', preparer: 'Prévenir le syndic, convenir d’un créneau commun' },
      { l: 'Chambre d’hôtel ou de foyer', risque: 'Tête de lit fixe, porte-valise, dessous de bureau', methode: 'Froid sans odeur, contrôle des chambres mitoyennes', preparer: 'Retirer la chambre de la location, garder les draps sur place' },
    ],
    fin: 'Pour un logement d’une pièce, le traitement commence **dès 290 € TTC**. Au-delà, envoyez une photo de chaque chambre et le nombre de lits : le montant vous parvient avant notre venue. Les critères du prix sont expliqués sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Bobigny : sept situations de la vie en tour, en studio et en pavillon',
    intro: 'Ce guide part de la façon dont on habite ici : une clé remise après un relogement, un ascenseur partagé par tout un immeuble, une chambre à trois lits, une machine à laver trop petite.',
    blocs: [
      {
        t: 'Être relogé à Bobigny : ne pas emporter le problème dans le camion',
        paras: [
          'Certaines tours ont laissé la place à des immeubles plus bas, et des familles ont changé d’adresse avec tout leur mobilier. Un relogement a une particularité : la date est connue des semaines à l’avance. **C’est un avantage rare contre les punaises.** Un mois avant le départ, retournez chaque matelas, ouvrez les tiroirs de chevet et regardez sous les pieds des lits. S’il y a une trace, le traitement se fait dans l’ancien logement, jamais dans le nouveau.',
          'Le jour venu, emballez les sommiers un par un et écrivez la pièce d’origine sur chaque carton. Cette étiquette paraît banale. Elle épargne la fouille de quarante cartons si un insecte apparaît : on sait lesquels viennent de la chambre touchée.',
          'À l’arrivée, montez les lits au centre des pièces et attendez deux semaines avant de les pousser contre un mur. Les œufs éclosent en 7 à 15 jours ; ce délai laisse apparaître ce qui aurait voyagé. Profitez aussi des pièces encore nues pour photographier les plinthes. Si une piqûre survient ensuite, vous saurez dire si la trace existait à la remise des clés, ce qui simplifie l’échange avec le bailleur. Les réflexes de rangement utiles avant une intervention sont dans [notre check-list](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
      {
        t: 'Tour sur dalle : ce qui passe d’un étage à l’autre, et ce qui ne passe pas',
        paras: [
          'Le béton arrête la punaise. Les trous que l’on y a percés, non. Autour d’un tuyau de chauffage, il reste parfois un anneau vide de quelques millimètres : c’est assez pour un insecte aussi plat. Mettez-vous à genoux dans la chambre et suivez chaque tuyau jusqu’au sol. Un jour visible, une collerette qui bouge, et vous tenez un passage possible.',
          'L’ascenseur, lui, transporte surtout les objets. Un matelas descendu sans housse frotte contre les parois, attend dans le hall, reste une nuit au local des encombrants. Chaque arrêt est une occasion de perdre quelques œufs. **Un matelas atteint se traite donc là où il se trouve.** S’il faut vraiment le jeter, après avis du technicien, il descend emballé, scotché et marqué.',
          'Reste la question du voisin. Nul besoin de sonner à toutes les portes : les logements qui comptent sont celui du dessus, celui du dessous et ceux qui partagent vos murs de chambre. Donnez cette courte liste au gardien ou au bailleur. Ils décideront avec nous d’un contrôle à la même date. Notre article sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) précise le rôle de chacun.',
        ],
      },
      {
        t: 'Dormir dans son salon : le cas du studio',
        paras: [
          'Dans une pièce unique, tous les meubles deviennent des meubles de chambre. Le canapé sert de lit, la table touche l’accoudoir, le manteau pend à un mètre de l’oreiller. Une punaise n’a donc pas à voyager pour se nourrir, et une colonie peut s’étaler sans que l’on change jamais de pièce.',
          'La bonne nouvelle tient à la surface. Un technicien peut contrôler **chaque objet** d’un studio en une visite, ce qui n’est pas possible dans une maison pleine. Encore faut-il pouvoir circuler. Libérez un couloir d’une largeur de bras autour du couchage, débranchez la multiprise et posez-la sur une chaise ; elle fait partie des cachettes que l’on oublie.',
          'Côté rangement, renoncez au dessous de lit pendant quelques semaines. Une valise à cet endroit fait un abri tapissé, sombre et tiède. Mettez-la debout dans la salle d’eau, fermée. Dernier conseil pour un convertible : ouvrez-le complètement une fois par mois et photographiez le mécanisme. En comparant deux images, un point noir de plus saute aux yeux. Nous avons consacré une page au [canapé et à ses recoins](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'Trois enfants, deux chambres : organiser les lits sans semer l’insecte',
        paras: [
          'Quand un enfant se gratte, la réaction immédiate est de l’installer avec ses frères ou dans le lit des parents. C’est compréhensible, et c’est ainsi qu’une deuxième chambre se trouve concernée. Laissez chacun à sa place. Changez les draps, éloignez le lit du mur, bordez la couverture pour qu’elle ne traîne pas au sol.',
          'Faites ensuite l’inventaire des couchages, y compris ceux qui ne servent qu’à l’occasion : le matelas glissé sous un lit gigogne, le tapis épais où l’on s’endort devant un film, le siège d’appoint du bébé. **Une chambre n’est pas traitée si l’un de ses couchages a été oublié.** Dressez la liste sur une feuille, nous la suivrons ligne par ligne.',
          'Pour les jouets, triez en trois tas. Ce qui se lave part à 60 °C. Les petites peluches et les livres passent au congélateur, à −20 °C pendant 72 heures au moins. Le plastique lisse s’essuie et retourne au coffre. Inutile de vider toute la chambre ni de promettre à un petit que ses affaires vont disparaître. Expliquez-lui plutôt que l’on cherche des insectes minuscules avec une lampe : un enfant s’inquiète davantage du silence des adultes que de l’insecte. Si le plus jeune a moins d’un an, lisez [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Laver sans machine assez grande : la laverie, mode d’emploi',
        paras: [
          'Une couette familiale n’entre pas dans un tambour ordinaire. Direction la laverie, donc, avec une question gênante : comment ne rien laisser derrière soi ? La réponse tient dans le sac. Remplissez-le **dans la chambre**, au pied du lit, et nouez-le avant de franchir la porte. Il ne s’ouvre qu’au-dessus du tambour.',
          'Prenez deux sacs par machine. Le premier, celui de l’aller, part à la poubelle de la laverie, fermé. Le second, propre, reçoit le linge sec. Rapporter des draps lavés à 60 °C dans le sac où ils étaient sales revient à annuler le voyage. Ne posez rien sur les bancs ni sur la table de pliage : pliez chez vous, sur une surface dégagée.',
          'Le linge délicat pose un autre problème, puisqu’il ne supporte pas la température. Le congélateur prend le relais pour les petites pièces. Pour un manteau de laine ou un costume, demandez-nous : la neige carbonique traite l’étoffe sèche, sans eau. Enfin, ne lavez pas toute la penderie par précaution. Un vêtement propre, rangé loin du lit dans un meuble sans trace, peut attendre l’avis du technicien. Le détail par matière figure dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Travailler de nuit, dormir le jour : l’insecte s’adapte',
        paras: [
          'On répète que la punaise sort la nuit. Elle sort surtout quand le dormeur ne bouge plus, dans l’obscurité. Quelqu’un qui rentre au matin et ferme les volets lui offre les mêmes conditions à dix heures. **Des piqûres reçues en journée n’écartent donc rien.** Ce rythme décalé a une autre conséquence : le lit reste chaud plus longtemps si deux personnes l’occupent à tour de rôle.',
          'Adaptez l’inspection à vos horaires. Le meilleur moment se situe une heure après le coucher, quand la chambre est noire. Mettez un réveil, allumez une lampe d’un coup, regardez les bords du matelas et le mur. Deux ou trois essais sur la semaine en apprennent plus que des heures de recherche en pleine lumière.',
          'Pensez aussi au vestiaire. Le sac qui passe huit heures dans un casier, puis la journée sur votre couette, relie deux lieux. Accrochez-le à l’entrée et gardez la tenue de travail à part. Pour la visite, dites-nous simplement quand vous dormez : nous intervenons **sept jours sur sept**, en soirée aussi, sans supplément. Votre repos n’a pas à être sacrifié. Ce que l’on sait des lieux de travail est réuni [dans cet article](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Vous louez un studio à Bobigny : ce que gagne un propriétaire à agir tôt',
        paras: [
          'Un petit logement change de main plus vite qu’un grand. Entre deux baux, vous disposez de quelques jours où tout est accessible : le sommier est nu, le placard vide, la lumière bonne. Servez-vous-en. Photographiez la literie si vous louez meublé, les plinthes dans tous les cas, et joignez ces images à l’état des lieux. **Une photo datée évite des mois de discussion** sur l’origine d’une infestation.',
          'Si votre locataire vous écrit qu’il est piqué, répondez vite, même en deux lignes. La loi du 6 juillet 1989 vous demande un logement exempt de nuisibles, et chaque semaine perdue élargit la zone à traiter. Demandez-lui trois clichés, fixez une date, prévenez-le qu’il peut rester dormir sur place. Une urgence bien gérée se résume à cela : une réponse, un devis, un rendez-vous.',
          'Pensez enfin au mobilier que vous choisirez ensuite. Un sommier à lattes apparentes se contrôle en une minute, un sommier tapissé garde ses secrets. Le traitement des punaises de lit terminé, une housse intégrale sur le matelas rend la moindre trace visible au locataire suivant. Le partage des frais entre bailleur et occupant est détaillé dans [qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Bobigny : les étapes d’un traitement des punaises de lit, semaine après semaine',
    intro: 'Situation type : une famille de cinq personnes, un quatre-pièces au neuvième étage, deux chambres piquées sur trois. Le bailleur a été averti par écrit.',
    etapes: [
      { t: 'Le tri des photos', x: 'Vous envoyez l’insecte, le drap et une vue de chaque lit. Nous écartons les sosies, comme l’anthrène ou la puce, et demandons l’étage et le nombre de couchages.' },
      { t: 'Le chiffrage', x: 'Le devis, gratuit, arrive par écrit. La famille le transmet au bailleur, qui donne son accord ; le rendez-vous est posé dans la foulée.' },
      { t: 'La veille au soir', x: 'Les draps tournent à 60 °C, les tiroirs sous les lits sont vidés dans des sacs, un passage est dégagé vers les tuyaux. Rien ne quitte l’appartement.' },
      { t: 'Première visite', x: 'Les trois chambres sont fouillées, celle qui paraît saine comprise. Le traitement des punaises de lit commence par le froid sur la literie, puis la vapeur au ras du sol, et un insecticide professionnel seulement si l’étendue l’exige.' },
      { t: 'Entre dix et quinze jours après', x: 'Retour du technicien. Les larves nées depuis la première visite n’ont pas eu le temps de pondre : c’est ce qui rend ce passage décisif.' },
      { t: 'Jusqu’au douzième mois', x: 'L’attestation part chez le bailleur, une copie reste à la maison. Au moindre point noir dans une pièce traitée, un message suffit pour faire jouer la garantie.' },
    ],
  },
  choisir: {
    titre: 'Choisir une société de désinsectisation à Bobigny : six vérifications contre les punaises de lit',
    intro: 'Vous signez pour plusieurs semaines, pas pour une heure. Avant d’accepter, passez ces points en revue avec l’entreprise, y compris avec nous.',
    criteres: [
      { t: 'Un document avant une visite', x: 'Le devis décrit les pièces, la technique et le total. S’il ne tient pas en quelques lignes lisibles, demandez qu’on le réécrive.' },
      { t: 'Le retour déjà compté', x: 'Un seul passage laisse les œufs éclore. Vérifiez que **les deux passages** apparaissent dans la même somme, comme sur nos devis.' },
      { t: 'Une carte à montrer', x: 'Le Certibiocide autorise le technicien à employer des produits professionnels. Demandez à le voir à l’arrivée, c’est votre droit et cela prend dix secondes.' },
      { t: 'Une réponse sur les voisins', x: 'En tour, un exterminateur qui ne pose aucune question sur le palier laisse un angle mort. Il doit au moins vouloir savoir qui dort derrière la cloison.' },
      { t: 'Des consignes réalistes', x: 'Laver, ensacher, dégager : oui. Vider un quatre-pièces entier sur le balcon : non. La préparation demandée doit être tenable en une soirée.' },
      { t: 'Un an, noir sur blanc', x: 'Notre garantie couvre douze mois et figure sur le document remis. L’attestation d’intervention vous sert de preuve auprès du bailleur ou du syndic.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles monter jusqu’au dernier étage d’une tour de Bobigny ?', a: 'Oui, la hauteur ne les arrête pas. Elles arrivent dans une valise ou un meuble pris dans l’ascenseur, plus rarement en suivant un tuyau depuis le logement voisin. Un dixième étage se contrôle donc comme un rez-de-chaussée. Commencez par votre lit, puis regardez autour des canalisations de la chambre, et signalez au bailleur les appartements qui partagent vos murs.' },
    { q: 'Où faire laver une grosse couette quand on a des punaises de lit ?', a: 'Dans une laverie équipée de machines de grande capacité, à 60 °C. Transportez-la dans un sac noué depuis la chambre, videz-le directement dans le tambour et jetez-le aussitôt. Utilisez un sac neuf pour le retour. Si l’étiquette interdit cette température, gardez la couette sur le lit : le technicien peut la traiter par le froid pendant sa visite.' },
    { q: 'Peut-on être piqué en dormant l’après-midi ?', a: 'Oui, si la chambre est sombre et que vous ne bougez pas. La punaise préfère la nuit, mais elle suit surtout le sommeil et la respiration de la personne. Les travailleurs de nuit sont donc piqués le matin ou en début d’après-midi. Donnez-nous vos horaires de repos lors de l’appel : la recherche et le rendez-vous en tiennent compte.' },
    { q: 'Faut-il prévenir le gardien de l’immeuble pour des punaises de lit ?', a: 'Oui, c’est utile, même si seul un écrit au bailleur fait foi. Le gardien sait quels logements ont changé d’occupant, où attendent les encombrants et qui détient les clés des gaines. Donnez-lui les faits, sans désigner un voisin. Il pourra faciliter l’accès le jour du contrôle et éviter qu’un matelas suspect reste dans le hall.' },
    { q: 'Quel est le prix pour un studio infesté à Bobigny ?', a: 'Le traitement d’un studio ou d’un T1 commence à 290 € TTC, avec deux passages compris à dix ou quinze jours d’écart. Le tarif est le même un mardi matin ou un dimanche soir. Une photo du couchage et une vue d’ensemble de la pièce, envoyées sur WhatsApp, suffisent pour confirmer le montant avant tout déplacement.' },
    { q: 'Un appartement neuf peut-il avoir des punaises de lit ?', a: 'Oui, dès la première nuit si un meuble ou un bagage en contient. L’insecte ne vient ni du béton ni de l’humidité, il arrive avec les affaires. Dans un immeuble récent, les fissures sont rares et la recherche se concentre sur la literie, les plinthes et le canapé. Pris tôt, un traitement y reste limité à une ou deux pièces.' },
  ],
}
export default plus
