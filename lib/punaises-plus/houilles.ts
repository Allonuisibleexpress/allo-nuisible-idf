import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78311',
  signes: {
    titre: 'Houilles : six indices de punaises de lit que l’on prend pour autre chose',
    intro: 'Une miette, un trait de crayon, un moustique : la première rencontre passe pour une broutille. Voici la bonne lecture de chaque indice, avec l’endroit où il se cache dans une maison ovilloise.',
    items: [
      'On la prend pour un petit coléoptère. Regardez son dos : plat, rayé en travers, sans ailes. Dans un pavillon en **meulière**, elle s’abrite sous la corniche du lambris de chambre.',
      'On croit voir un éclat de vernis. Il marche. À ce stade, elles restent près du dormeur, dans la couture du matelas ou le creux d’un bouton de capitonnage.',
      'On pense à de la poussière de plâtre. Soufflez : elle vole, les œufs restent. Une maison du **village** en garde dans les jointures entre le torchis et le bois.',
      'On accuse un stylo oublié dans les draps. Le stylo trace, l’insecte ponctue : des points, serrés, au bord du matelas ou sur la tête de lit.',
      'On incrimine la lessive. Une irritation due au linge s’étend partout ; ces boutons-ci dessinent un chemin sur le bras ou l’épaule.',
      'On imagine de la moisissure dans l’angle du sommier. Approchez la lampe : si des peaux translucides s’y mêlent, vous avez trouvé le foyer.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Houilles : neuf nombres pour comprendre une ville de pavillons sans hôtel',
    intro: 'Des propriétaires fidèles, des locataires de passage, des maisons qui s’agrandissent. L’Insee photographie ce paysage, il n’a jamais compté une punaise. Nous y lisons des habitudes de couchage.',
    lignes: [
      { i: 'Propriétaires', v: '9 096 ménages, soit 62,3 %', x: 'Chez eux depuis 18,2 ans en moyenne. Le lit a trouvé sa place il y a longtemps, et le mur derrière lui n’a plus vu le jour.' },
      { i: 'Locataires', v: '5 230 ménages, soit 35,8 %', x: 'Neuf ans d’ancienneté moyenne, la moitié de celle des propriétaires : davantage d’états des lieux, donc d’occasions de contrôler.' },
      { i: 'Appartements', v: '8 971, soit 57,1 %', x: 'Ils étaient 7 311 en 2012. La ville reste pavillonnaire au regard, moins dans les boîtes aux lettres.' },
      { i: 'Maisons', v: '6 615, soit 42,1 %', x: 'Une cour, un étage, des combles : la lampe doit monter aussi haut que les dormeurs.' },
      { i: 'Logements de cinq pièces ou plus', v: '4 109, soit 28,1 %', x: 'Bureau, chambre d’appoint, salle de jeux : chaque pièce a servi à dormir au moins une fois.' },
      { i: 'Construits de 1919 à 1945', v: '2 335, soit 16,3 %', x: 'Parquets sur lambourdes, moulures, cheminées bouchées. Le bois ancien se traite à la vapeur sèche, lame après lame.' },
      { i: 'Construits de 1991 à 2005', v: '2 286, soit 16,0 %', x: 'Des cloisons de plâtre et des sols flottants : la fente se cherche sous la barre de seuil.' },
      { i: 'Femmes vivant seules', v: '2 905', x: 'Quand personne ne partage la chambre, un carnet et deux photos valent un témoin.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun établissement', x: 'La famille et les amis dorment donc à la maison. Canapés et lits d’appoint font tout le travail d’accueil.' },
    ],
    note: 'Chiffres Insee du recensement 2023 ; hébergement touristique relevé au 1er janvier 2026. Rien ici ne désigne une rue ou un immeuble infesté. Les données nationales sur l’insecte sont réunies dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du Tonkin aux Belles-Vues : choisir le traitement des punaises de lit selon votre maison de Houilles',
    intro: 'Même insecte, murs différents. Les six profils qui suivent sont des exemples types, à rapprocher de votre plan.',
    lignes: [
      { l: 'Maison de ville alignée, dans le village', risque: 'Mitoyens des deux côtés, poutres, plancher ancien', methode: '**Vapeur sèche** au bas des murs, froid sur la literie', preparer: 'Dire quelles pièces touchent les maisons voisines' },
      { l: 'Pavillon en meulière avec combles', risque: 'Chambres de l’étage, trappe, lambris', methode: 'Inspection du bas vers le haut, pièces atteintes traitées', preparer: 'Dégager l’accès à la trappe et le tour des lits' },
      { l: 'Appartement des années 1980 au nord du parc', risque: 'Cloison mitoyenne, coffre de volet, moquette', methode: 'Protocole **mixte** si la présence est ancienne', preparer: 'Prévenir le syndic, libérer le coffre du volet roulant' },
      { l: 'Deux-pièces près de la gare', risque: 'Canapé de lecture, lit, sac du quotidien', methode: '**Neige carbonique** sur les tissus', preparer: 'Laisser le canapé à sa place et retirer le plaid' },
      { l: 'Extension ou surélévation récente', risque: 'Raccord entre l’ancien et le neuf, porte de liaison', methode: 'Vapeur sur le raccord, contrôle des deux côtés', preparer: 'Montrer l’endroit où se rejoignent les deux bâtis' },
      { l: 'Bureau équipé d’un lit d’appoint', risque: 'Convertible, fauteuil, boîtes d’archives', methode: 'Froid sur le couchage et le siège', preparer: 'Déplacer les papiers seulement après notre visite' },
    ],
    fin: 'Aucune ligne ne vous correspond tout à fait ? Envoyez deux photos et l’année de construction, même approximative. Studio et T1 commencent à 290 € TTC, le reste fait l’objet d’un devis gratuit : voir la page [tarifs du traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Le guide ovillois contre les punaises de lit : huit chapitres pour une maison bien gardée',
    intro: 'Une pièce qui change d’usage, un couple qui n’est pas d’accord, une maison échangée l’été. À Houilles, l’insecte entre par des portes que l’on ne pense pas à surveiller.',
    blocs: [
      {
        t: 'La chambre devenue bureau, le bureau redevenu chambre',
        paras: [
          'Depuis que l’on travaille en partie chez soi, la même pièce exerce deux métiers. Le matin, un écran et des dossiers ; le soir de Noël, une belle-sœur et son oreiller. Le convertible y passe des mois plié, sous une pile de papiers. C’est ainsi que naissent les surprises : un lit que l’on n’appelle plus un lit n’est jamais contrôlé.',
          'Donnez-lui un statut. S’il sert ne serait-ce que deux nuits par an, il entre dans la tournée de lampe, comme le vôtre. Ouvrez-le entièrement, soulevez l’assise, regardez l’endroit où le tissu est agrafé au bois. Le fauteuil de bureau rembourré fait partie du lot, surtout si l’on s’y assoupit après le déjeuner.',
          'Au moment d’accueillir quelqu’un, retirez les boîtes d’archives posées au sol, passez l’aspirateur, puis installez des draps lavés. Après son départ, refaites les mêmes gestes à l’envers. Si vous trouvez une trace, ne déménagez pas l’ordinateur et les dossiers vers la table du salon : ils n’intéressent guère l’insecte, mais les cartons voyagent avec leurs plis. Laissez tout, fermez la porte, écrivez-nous.',
        ],
      },
      {
        t: '« Tu te fais des idées » : quand un seul des deux est piqué',
        paras: [
          'Elle a sept boutons, il n’a rien. Il parle de moustiques, elle change les draps pour la troisième fois de la semaine. Cette scène fait perdre un temps précieux, alors que l’explication est simple : toutes les peaux ne réagissent pas, et le dormeur sans marque peut très bien être piqué lui aussi.',
          'Mettez-vous d’accord sur une preuve plutôt que sur une opinion. Un drap blanc uni, les deux côtés du lit photographiés chaque matin, pendant dix jours. Ajoutez un tour de lampe à deux, l’un éclaire, l’autre regarde. Si rien n’apparaît, on change d’hypothèse ensemble. Si un point noir surgit, la discussion est close et chacun sait quoi faire.',
          'Le sceptique a un rôle utile : c’est lui qui évite le traitement acheté dans l’affolement. L’inquiète a le sien : elle empêche d’attendre l’été. Évitez en revanche de faire chambre à part pour « tester ». Le dormeur qui s’installe au salon risque d’y transporter le problème, et l’expérience ne prouvera rien. Confiez-nous l’arbitrage. Une photo nous suffit pour écarter ou confirmer, et nous disons franchement quand il ne s’agit pas d’une punaise. Pour nourrir le débat avec des faits, lisez [comment savoir si l’on a des punaises de lit](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Maisons serrées du village : une cour, deux mitoyens, trois familles',
        paras: [
          'Autour de l’église Saint-Nicolas et du marché couvert, les maisons se touchent. Un étage, des combles, une petite cour au milieu. Les murs mêlent torchis, bois et pierre, et leur histoire comporte des portes murées, des placards communs, des greniers qui communiquaient. Un bâti de ce genre raconte sa vie dans ses fissures.',
          'Pour un traitement, trois informations comptent. Quel lit touche quel mur ? Quelle poutre traverse la séparation ? Quelle pièce donne sur la cour ? Si vous l’ignorez, regardez l’épaisseur des murs aux fenêtres, ou demandez à la voisine qui habite là depuis trente ans ; elle le sait. La vapeur sèche suit ensuite ces lignes de bois, sans détremper l’enduit, pendant que le froid s’occupe du matelas.',
          'Entre mitoyens, proposez un contrôle croisé un même samedi. Chacun regarde son lit contre le mur commun, puis on se retrouve dans la rue avec le résultat. Personne n’entre chez personne, et la réponse arrive en une heure. Si les deux maisons sont touchées, faites-les traiter dans la même période, avec **deux devis séparés** et une seule date : le mur, lui, n’a qu’une propriété, celle de laisser passer.',
        ],
      },
      {
        t: 'La parcelle partagée : agrandir, surélever, diviser sans oublier la jonction',
        paras: [
          'Houilles construit sur elle-même. On surélève pour une troisième chambre, on ajoute une véranda, on coupe un terrain en deux, on fait de l’étage un logement séparé. Chaque projet crée une ligne où l’ancien rencontre le neuf. Entre une brique de l’après-guerre et une ossature récente, il reste presque un vide, caché par une baguette.',
          'Avant les travaux, contrôlez les chambres concernées. Ouvrir un plafond au-dessus d’un lit infesté disperse ce qu’il abritait ; le faire après un traitement et ses deux passages ne pose plus de question. Donnez les dates à l’architecte ou à l’artisan : dix à quinze jours séparent nos visites, cela se glisse dans un planning.',
          'Après les travaux, faites le tour de la jonction, lampe au ras du mur. Un joint oublié se comble en quelques minutes. Regardez aussi les anciennes portes condamnées, l’arrière des placards adossés et le passage des radiateurs : ce sont les trois raccourcis que les plans ne montrent jamais. Si la maison compte désormais deux foyers, échangez vos numéros et une promesse : le premier qui trouve prévient l’autre. L’exterminateur que vous appelez doit connaître la division, faute de quoi il n’inspectera que la moitié de la maison. Dites-le dès la première phrase, avant même la surface.',
        ],
      },
      {
        t: 'Échanger sa maison l’été : deux familles, deux contrôles',
        paras: [
          'Un pavillon avec jardin à quelques minutes de La Défense s’échange facilement contre une maison au bord de la mer. On prête ses draps, son lit, sa cuisine à des inconnus sympathiques, et l’on dort dans les leurs. Rien d’alarmant, à condition de traiter les deux logements avec la même politesse et la même lampe.',
          'La veille du départ, préparez les couchages comme un hôtelier : literie lavée à 60 °C, matelas nu photographié, sommier regardé. Rangez vos plaids personnels dans une armoire fermée. Laissez un mot qui invite à signaler toute remarque, y compris sur les lits. Une phrase aimable obtient plus de franchise qu’un règlement affiché. Demandez en retour ce que vos hôtes d’été savent de leur propre literie : son âge, qui l’a utilisée en dernier, si un invité s’est plaint.',
          'En arrivant chez les autres, faites vos deux minutes de contrôle avant de défaire les bagages, valises dans la salle d’eau. Au retour, inspectez vos propres lits **avant d’y coucher les enfants**, puis lavez tout, même ce qui paraît propre. Si un doute naît des semaines plus tard, les photos de départ datent la situation. Les bons réflexes de la location de courte durée, décrits dans [cet article](/blog/punaises-de-lit-airbnb-location-courte-duree), valent aussi pour un échange.',
        ],
      },
      {
        t: 'Descendre la chambre au rez-de-chaussée quand l’escalier fatigue',
        paras: [
          'Un genou capricieux, et le séjour accueille soudain un lit. Bien des pavillons se réorganisent ainsi autour d’un parent. On descend le matelas, le chevet, la lampe, la commode. En une matinée, tout ce qui vivait à l’étage traverse la maison, et personne ne pense à regarder sous les objets, parce que l’on regarde les marches.',
          'Faites la visite la veille, dans l’ancienne chambre. Matelas soulevé, chevet vidé, dos de la commode éclairé. Si tout est net, on descend. Si une trace apparaît, le lit reste en haut jusqu’au traitement et l’on installe provisoirement en bas un couchage qui n’a jamais servi. L’étage ne doit pas voyager avec son problème. Expliquez ce délai à votre parent sans l’affoler : on attend quelques jours pour que la nouvelle chambre soit tranquille, voilà tout.',
          'Dans la nouvelle pièce, laissez un passage des deux côtés du lit. C’est confortable pour la personne, pratique pour l’aide qui vient le matin, et précieux pour qui veut contrôler sans tout bouger. L’ancienne chambre, elle, devient une pièce vide : gardez-la dans votre tournée, puisqu’un adulte peut y jeûner plusieurs mois. Une urgence se déclare à voix haute, même si la personne minimise : dites-nous son âge et nous adaptons la méthode.',
        ],
      },
      {
        t: 'Choisir un lit que l’on peut inspecter en trois minutes',
        paras: [
          'On compare les matelas au toucher, jamais à la lampe. Pourtant, un lit bien choisi raccourcit chaque contrôle, année après année. Préférez quatre pieds dégagés à un socle posé au sol, des lattes visibles à une toile agrafée, une tête de lit indépendante à un panneau vissé au mur. Moins il y a de recoins, moins l’insecte est chez lui.',
          'Le coffre de rangement est pratique dans un deux-pièces, moins quand il faut savoir ce qui se passe dedans. Si vous y tenez, n’y mettez que du linge en sacs zippés et ouvrez-le en grand une fois par mois. Évitez les capitonnages à boutons, les franges, les cannages serrés : jolis, mais longs à éclairer. Une housse intégrale claire complète le tout, sans prétendre protéger à elle seule.',
          'Changez de lit au bon moment. Acheter pour échapper à une infestation revient à offrir un logement neuf aux mêmes occupants. Le traitement des punaises de lit vient d’abord, avec ses deux passages ; le nouveau cadre entre ensuite dans une chambre contrôlée. L’ancien peut d’ailleurs rester, un matelas touché n’étant pas toujours perdu : voyez [faut-il le jeter ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas).',
        ],
      },
      {
        t: 'Copropriété des années 1980 : le volet, la gaine et le gardien',
        paras: [
          'Au nord du parc Charles-de-Gaulle, les plus hauts immeubles de la ville datent de la première zone aménagée, dans les années 1980. Leurs murs sont sains, leurs équipements ont vécu : coffres de volets roulants au-dessus des lits, colonnes de salle de bains, moquettes remplacées à moitié. L’insecte y trouve de petites cachettes à portée du dormeur. Le traitement des punaises de lit y demande donc une lampe patiente, davantage que des outils lourds.',
          'Si la vôtre est la seule chambre touchée, inutile d’alarmer six étages. Prévenez le gardien ou le syndic d’un contrôle en cours, et demandez si un signalement existe déjà sur la même colonne. Une simple réponse change notre itinéraire. Les logements mitoyens sont regardés avec l’accord des occupants ; un refus se note, il ne se force pas.',
          'Pensez aussi aux objets communs. Un diable prêté pour déménager, une housse de protection qui passe d’un étage à l’autre, un fauteuil laissé dans le hall « pour qui veut ». Demandez que ces dépôts soient datés ou refusés. Le jour où le problème est réglé, faites suivre l’attestation : elle évite que la rumeur dure plus longtemps que les insectes. Les règles de partage des frais sont dans [location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Faire traiter des punaises de lit à Houilles : ce qui se passe, et quand',
    intro: 'Situation type : un pavillon des Pierrats, un couple, un enfant, une chambre à l’étage touchée et un bureau où dort parfois une tante.',
    etapes: [
      { t: 'Le doute devient une preuve', x: 'Deux photos envoyées par WhatsApp, un appel au 07 68 07 72 19 si vous préférez parler. Nous confirmons, ou nous écartons.' },
      { t: 'Le plan devient un prix', x: 'Vous décrivez les couchages, y compris celui du bureau. Le devis arrive, gratuit et détaillé, avant tout déplacement.' },
      { t: 'La maison se tient prête', x: 'Parures à 60 °C, sacs noués, lits avancés vers le centre. Les objets fragiles du chevet passent trois jours au congélateur.' },
      { t: 'Le traitement', x: 'Contrôle de tous les lits, puis froid sur matelas et sommier, vapeur le long du parquet. Le bureau est inspecté dans la foulée.' },
      { t: 'La relance', x: 'Dix à quinze jours après, le technicien revient chercher ce qui a éclos. Cette visite fait partie du prix accepté au départ.' },
      { t: 'La garantie', x: 'Douze mois par écrit, une attestation, et des conseils pour les lits d’appoint. Votre tante peut revenir après ce contrôle.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Houilles : ce qu’un propriétaire averti demande avant de signer',
    intro: 'Vous compareriez trois devis pour une toiture ; un traitement des punaises de lit mérite la même curiosité. Interrogez chaque société de désinsectisation avec ces six lignes sous les yeux.',
    criteres: [
      { t: 'L’état des lieux avant le devis', x: 'Année de la maison, agrandissements, lits d’appoint : sans ces réponses, un prix au téléphone n’est qu’un chiffre rond.' },
      { t: 'La liste des pièces', x: 'Traitée, contrôlée, non concernée : trois colonnes suffisent. Vous saurez pour quoi vous payez, et pour quoi vous ne payez pas.' },
      { t: 'Le premier prix affiché', x: 'Chez nous, **290 € TTC** pour un studio ou un T1. Une maison reçoit un devis gratuit, communiqué avant la visite.' },
      { t: 'Le savoir-faire sur les vieux bois', x: 'Demandez comment sont traités un parquet et une poutre. La vapeur sèche et le froid évitent de les mouiller.' },
      { t: 'La carte du technicien', x: 'Le **Certibiocide** autorise l’usage des insecticides professionnels. Il se montre sur le pas de la porte, sans que vous ayez à insister.' },
      { t: 'Les deux rendez-vous et l’année qui suit', x: 'Second passage compris, garantie d’un an, attestation datée. Ces trois mentions doivent tenir sur la même page.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles se cacher dans un coffre de volet roulant ?', a: 'Oui, surtout s’il se trouve juste au-dessus du lit et si le caisson ferme mal. Ce n’est pas leur premier choix, elles préfèrent le matelas et le sommier. Éclairez la fente du caisson sans le démonter et signalez-le nous. Le technicien l’ouvrira si des traces le justifient. En copropriété, prévenez le syndic avant toute dépose.' },
    { q: 'Faut-il traiter le bureau si l’on n’y dort presque jamais ?', a: 'Seulement si une trace y est trouvée, mais il faut toujours l’inspecter. Quelques nuits par an suffisent à y laisser un insecte, qui peut ensuite patienter plusieurs mois. Montrez-nous le convertible et le fauteuil. Le devis distingue les pièces contrôlées des pièces traitées, vous ne payez donc pas pour une pièce saine.' },
    { q: 'Un détecteur ou un piège du commerce suffit-il pour surveiller un lit ?', a: 'Il peut aider à repérer un passage, pas à régler une infestation. Un piège vide ne prouve pas l’absence de punaises. Associez-le à un drap clair et à un contrôle des coutures une fois par semaine. Pour une recherche plus poussée, avant une vente ou un achat par exemple, une détection canine est possible sur devis.' },
    { q: 'Les punaises de lit s’attaquent-elles aux chats et aux chiens ?', a: 'Elles cherchent avant tout l’être humain endormi, et l’animal ne porte pas l’insecte dans son pelage comme une puce. Son panier mérite tout de même un regard s’il se trouve dans la chambre. Lavez la housse à 60 °C. Si votre animal se gratte, montrez-le à un vétérinaire : la cause est probablement différente.' },
    { q: 'Peut-on percer ou repeindre un mur juste après le traitement ?', a: 'Attendez le second passage, dix à quinze jours plus tard. Percer trop tôt peut déranger des insectes encore présents, et peindre recouvre les traces que le technicien veut comparer. Une fois l’attestation remise, profitez-en pour reboucher les fissures et recoller les plinthes. Une teinte claire autour du lit rendra toute nouvelle tache visible.' },
    { q: 'Je loue ma maison de Houilles meublée : à quelle fréquence contrôler les lits ?', a: 'À chaque départ de locataire, et avant l’arrivée du suivant. Photographiez matelas, sommier et plinthes, avec la date. Pour un bail long, proposez un contrôle annuel d’un commun accord. Le logement doit être remis exempt de nuisibles, et ces images éviteront un débat. Une housse blanche intégrale facilite l’examen sans abîmer la literie.' },
  ],
}
export default plus
