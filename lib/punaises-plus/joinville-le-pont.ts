import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94042',
  signes: {
    titre: 'Du Haut ou du Bas, les punaises de lit laissent les mêmes traces : le contrôle à Joinville-le-Pont',
    intro: 'Attendez que la maison soit calme, puis soulevez un seul coin de matelas. Si vous y trouvez l’une de ces six choses, reposez-le doucement et prenez le temps de la photographier.',
    items: [
      'La reconnaître tient en trois mots : plate, ovale, rousse. Elle court mais ne saute pas. Dans un pavillon de **Polangis**, vérifiez les traverses du lit, puis le dos de la table de chevet.',
      'Elles restent près de leur dernier repas. Dépliez le **canapé-lit** jusqu’au bout et regardez la barre centrale : une larve claire y tranche sur le métal sombre.',
      'Une petite capsule blanche, posée avec d’autres comme des grains de sucre. Les trous de cheville d’une armoire remontée après un déménagement leur vont très bien.',
      'Des mouchetures foncées qui ne s’enlèvent pas à la brosse. Sur un drap housse, elles dessinent la limite du corps du dormeur, le long de la couture.',
      'Au réveil, un ou plusieurs points rouges sur ce que le pyjama ne couvrait pas. Les guinguettes et les soirs d’été amènent aussi des moustiques : **cherchez une deuxième preuve**.',
      'Tout y est : adultes, jeunes, œufs, peaux, taches. Ce nid se tient à l’abri de la lumière, sous une latte ou derrière un panneau. N’enlevez rien, couvrez et appelez.',
    ],
  },
  chiffres: {
    titre: 'Joinville-le-Pont : ce que les familles et les logements recensés nous apprennent sur le risque de punaises de lit',
    intro: 'Une ville qui gagne des habitants, des familles qui se recomposent, des locataires fidèles : voilà le portrait que tracent les tableaux publics. Nous en tirons neuf conseils.',
    lignes: [
      { i: 'Familles monoparentales', v: '1 279, contre 760 en 2012', x: 'Des enfants à deux adresses et, un jour, deux mobiliers qui se rejoignent. C’est à ce moment qu’il faut regarder les lits.' },
      { i: 'Logements au total', v: '10 022, contre 8 867 en 2012', x: 'La commune a grandi. Chaque logement neuf reçoit des meubles qui, eux, ont déjà vécu ailleurs.' },
      { i: 'Ancienneté dans le parc HLM', v: '17,3 ans en moyenne', x: 'Une literie de cet âge a perdu ses coutures nettes. L’inspection demande plus de soin, et parfois un remplacement après le traitement.' },
      { i: 'Maisons', v: '2 283, soit 22,8 %', x: 'Garage, cabanon, camping-car dans l’allée : on y dort l’été, on l’oublie l’hiver.' },
      { i: 'Deux-pièces', v: '2 489, soit 26,8 %', x: 'Une chambre, un salon, un convertible pour les amis. Deux couchages à examiner, même quand un seul sert.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '2 995, soit 32,4 %', x: 'La tranche la plus fournie. Sols en dalles collées, plinthes en bois peint, radiateurs sous fenêtre à éclairer par-dessous.' },
      { i: 'Habitants de 15 à 24 ans', v: '2 450, contre 1 960 en 2012', x: 'Une tranche d’âge qui prête, emprunte et dort chez les autres. Un sac de week-end lui suffit.' },
      { i: 'Ménages d’une personne', v: '3 672, soit 39,5 %', x: 'Si vous n’avez personne pour tenir la lampe, posez le téléphone au sol, flash allumé : il éclaire le dessous du lit.' },
      { i: 'Hôtels', v: '2 établissements, 126 chambres', x: 'Une chambre signalée se ferme, et ses deux voisines se contrôlent avant d’accueillir quelqu’un.' },
    ],
    note: 'Ce tableau reprend l’Insee : recensement de 2023 et comparaison avec 2012, hôtels au 1er janvier 2026. Il décrit des modes de vie et des murs, non des cas d’infestation. Vous cherchez les études nationales ? Elles sont résumées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Joinville-le-Pont : du cabanon au troisième étage, le traitement qui convient',
    intro: 'Un traitement des punaises de lit commence par une question simple : où dort-on ? La Marne sépare deux façons d’habiter, mais on trouve des deux côtés des lits qui servent peu. Voici comment nous nous organisons.',
    lignes: [
      { l: 'Appartement du Haut, étage courant', risque: 'Cloison de chambre, convertible, plinthe peinte', methode: '**Cryogénie** du couchage, vapeur au bas des murs', preparer: 'Décoller les meubles et lever les doubles rideaux' },
      { l: 'Pavillon de Polangis ou de Palissy', risque: 'Chambres sur deux niveaux, escalier, cabanon', methode: 'Parcours complet, traitement des pièces confirmées', preparer: 'Indiquer les couchages d’été, même démontés' },
      { l: 'Foyer recomposé, deux mobiliers réunis', risque: 'Lits d’enfants, armoires remontées, cartons', methode: 'Contrôle meuble par meuble, froid sur les literies', preparer: 'Noter de quel logement vient chaque lit' },
      { l: 'Chambre d’amis au rez-de-jardin', risque: 'Lit peu utilisé, literie de vacances, plinthe froide', methode: 'Contrôle complet, froid sur le lit et ses coussins', preparer: 'Sortir du placard les duvets et les sacs' },
      { l: 'Studio à deux pas du RER A', risque: 'Lit unique, sac de sport, valise sous le sommier', methode: 'Froid et vapeur, contrôle du coin penderie', preparer: 'Sortir la valise et l’ouvrir sur le carrelage' },
      { l: 'Logement remis en état après une fuite', risque: 'Plinthes déposées, meubles serrés dans une pièce', methode: 'Protocole **mixte** avant la repose des finitions', preparer: 'Prévenir l’artisan et décaler la peinture' },
    ],
    fin: 'Studio et T1 : à partir de 290 € TTC, avec les deux passages compris. Maison ou appartement familial : devis gratuit, établi sur vos photos et votre description. Tout est annoncé avant la visite, comme l’explique la page [tarifs punaises](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Joinville-le-Pont : le guide des vies en mouvement, au fil de la Marne',
    intro: 'Réunir deux familles, dormir en camping-car, sortir les costumes du spectacle, remettre une chambre en état après une fuite. Rien d’extraordinaire, et pourtant l’insecte profite de ces moments-là. Voici comment garder la main.',
    blocs: [
      {
        t: 'Réunir deux foyers : le jour où les meubles font connaissance',
        paras: [
          'Vous emménagez ensemble. Il y a deux tables, deux canapés, quatre lits d’enfants et une négociation serrée sur le buffet. Personne ne parle de punaises, car le sujet paraît désobligeant. Abordez-le pourtant avec humour et symétrie : « on regarde tes lits, on regarde les miens ». **Le contrôle est réciproque**, donc il ne vise personne.',
          'Procédez avant le camion, dans chaque logement. Matelas debout, sommier retourné, une photo par couchage. Les meubles qui n’iront pas au nouveau domicile sortent du circuit tout de suite, au lieu de voyager pour rien. S’il existe un doute d’un côté, laissez ce lit sur place, faites confirmer l’insecte et traitez-le là où il est.',
          'Une fois installés, donnez à chaque enfant son propre lit, son drap et un rangement à lui. Les échanges de chambre du premier mois sont attendrissants, ils compliquent aussi toute recherche si un bouton apparaît. Refaites un tour complet trente jours après l’emménagement. Vous aurez alors une maison, un seul mobilier, et la certitude d’être partis du bon pied. En cas d’indice, appelez avant de ranger : nous préférons une chambre encore en désordre à une piste effacée.',
        ],
      },
      {
        t: 'La maison roulante : dormir ailleurs avec son propre lit',
        paras: [
          'On croit échapper aux punaises en emportant sa chambre. C’est vrai tant que personne ne monte à bord avec un sac venu d’ailleurs. Une banquette qui devient lit, un coffre dessous, un rideau isolant à pressions : sur six mètres carrés, une caravane compte plus de coutures qu’un salon. Et quand elle dort dans l’allée, **elle reste à dix pas de la maison**.',
          'En fin de saison, videz tout. Coussins dressés, coffres ouverts, matelas de capucine sorti si l’escalier le permet. Le linge remonte à la buanderie dans des sacs noués, passe à 60 °C, puis retourne à bord dans un bac fermé. Rien ne transite par les chambres. Profitez du nettoyage pour regarder les charnières et le dessous des lattes.',
          'Si vous la prêtez ou la louez, demandez un retour coffres vides et refaites ce contrôle. Un hivernage dehors ne réglera pas une infestation : un froid irrégulier, amorti par les mousses, laisse des survivants. Envoyez-nous plutôt des images. Nous vous dirons si l’insecte est bien une punaise, et si votre propre lit doit être contrôlé. Les véhicules plus petits ont leur article : [punaises de lit et voiture](/blog/punaises-de-lit-voiture).',
        ],
      },
      {
        t: 'Après une fuite d’eau : ne pas refermer trop vite',
        paras: [
          'Un plafond qui goutte, un sol qui gondole, et la chambre se retrouve vidée en une heure. On empile les matelas dans le salon, on déplace les armoires, on dort tous ensemble. L’eau ne noie pas les punaises de façon fiable et ne les attire pas non plus. C’est **le remue-ménage** qui les disperse si elles étaient déjà là, à l’abri d’une plinthe.',
          'Avant l’empilement, prenez une photo de l’envers de chaque matelas. Elle vous servira de point de comparaison. Séparez les couchages par un drap propre, et notez dans quelle pièce chacun dort pendant les travaux. Une piqûre au salon dix jours plus tard n’aura pas le même sens si vous savez qui y a apporté son lit.',
          'Le mur ouvert, lui, est une chance. Plinthes déposées, prises pendantes, plancher visible : l’inspection n’a jamais été aussi simple. Appelez-nous à ce stade en cas de trace, pas après la peinture. Un traitement des punaises de lit demande alors moins de démontage, et le peintre referme sur un support contrôlé. Gardez au sec les plinthes déposées, repérées pièce par pièce, car nous regarderons aussi leur envers. Donnez au peintre notre calendrier, avec dix à quinze jours entre les deux visites, afin qu’il ne ferme rien avant la seconde.',
        ],
      },
      {
        t: 'Costumes, décors et étuis : la scène passe par le salon',
        paras: [
          'Une ville qui a tourné des films pendant des décennies garde le goût du spectacle. École de musique, atelier théâtre, fête de l’école : les costumes sortent de leur malle, passent d’un enfant à l’autre, puis attendent un mois sur le canapé. Une malle rangée dans un local vide intéresse peu l’insecte. La même, ouverte **au pied d’un lit**, change de statut.',
          'Prévoyez un passage obligé. Les tenues lavables vont en machine avant la première répétition et après la dernière. Les pièces fragiles, velours, plumes, perruques, se gardent dans une housse transparente, ce qui permet de voir sans ouvrir. Un étui d’instrument se vide sur une table : doublure, compartiment à partitions, sangles. Le rideau de scène improvisé avec un vieux drap mérite, lui aussi, son tour de tambour.',
          'Si vous gérez les costumes d’une association, tenez une fiche d’emprunt : nom, date, retour, remarque. Un parent vous signale des punaises chez lui ? Isolez sa tenue dans un sac et informez ceux qui l’ont eue avant, sans le nommer. Inutile de jeter la garde-robe entière. Le congélateur à −20 °C pendant 72 heures au moins suffit pour de petits lots bien fermés.',
        ],
      },
      {
        t: 'Coussins de jardin, hamac, cabanon : ce qui dort dehors',
        paras: [
          'Aux beaux jours, la vie joinvillaise déborde sur la terrasse. On s’inquiète alors des coussins qui traînent dans l’herbe et des bêtes que l’on y trouve. Rassurez-vous sur un point : la punaise de lit ne vit pas dans les jardins. L’insecte vert ou brun, en forme de bouclier, qui se pose sur le bain de soleil en est un autre, et il ne s’intéresse pas à votre sang.',
          'Le cas change quand quelqu’un passe ses nuits dehors. Un cabanon aménagé pour les cousins, une tente montée tout l’été, un transat matelassé où l’on s’endort chaque après-midi : **un dormeur régulier crée un couchage**. Lavez les housses à la fin août, rangez les mousses au sec, debout, et notez cet endroit dans la liste des lits de la maison.',
          'À l’automne, tout rentre d’un coup et s’entasse dans la première pièce venue, généralement la chambre d’amis. Changez de destination : le garage, une étagère, une bâche. Si vous hésitez sur un spécimen trouvé dans un coussin, photographiez-le de dessus. Une punaise de lit mesure de 5 à 7 mm et n’a pas d’ailes ; celle des jardins est plus grande et s’envole. Voir [les punaises des bois](/blog/punaises-des-bois-maison).',
        ],
      },
      {
        t: 'Changer enfin de lit : après quinze ans, dans le bon ordre',
        paras: [
          'Votre matelas a connu deux déménagements et un chat. Vous voulez le remplacer, et c’est légitime. Avant de commander, posez-vous une question : est-ce l’âge qui vous gêne, ou les réveils à quatre heures avec des démangeaisons ? Dans le second cas, **changer de lit ne changera rien**, car l’insecte loge aussi dans le sommier, la table de nuit et le mur.',
          'Démontez l’ancien lit en entier, au milieu de la chambre. Regardez chaque pièce de bois, chaque trou, chaque équerre. Rien ? Commandez l’esprit tranquille et confiez l’ancien matelas à la filière de collecte ([jeter ou garder son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas)). Une trace ? Le traitement des punaises de lit vient d’abord : stoppez la livraison, remontez le lit et couchez-vous dedans. Ce conseil surprend toujours, mais un lit abandonné pousse la colonie vers la pièce d’à côté.',
          'Pour le nouveau, préférez la simplicité. Un cadre ajouré plutôt qu’un caisson plein, des lattes visibles, des pieds assez hauts pour glisser l’aspirateur, une tête de lit posée et non vissée au mur. Vous gagnerez du temps à chaque contrôle. Entre un lit à tiroirs et un lit sur pieds, le second est aussi celui que l’on déplace sans demander de l’aide au voisin.',
        ],
      },
      {
        t: 'Nuits de garde, nuits de baby-sitting : quand un jeune travaille chez les autres',
        paras: [
          'Votre fille garde les enfants des voisins le samedi et s’assoupit sur leur canapé en attendant le retour des parents. Votre fils dort chez un ami pour réviser. Ces petites nuits passent inaperçues, parce qu’elles n’ont pas de valise. Un manteau, un chargeur, un pull roulé en oreiller : c’est peu, et c’est **suffisant pour un passager**.',
          'Inutile d’en faire une consigne pesante. Proposez un crochet à l’entrée, un sac lavable pour les nuits dehors, et la règle du pyjama au lave-linge en rentrant. Expliquez pourquoi en deux phrases, photo à l’appui, un jour où il n’est pas pressé. Un adolescent qui sait à quoi ressemble une punaise vous préviendra, celui à qui l’on a seulement dit « fais attention » haussera les épaules.',
          'Si la famille gardée découvre une infestation, elle hésitera peut-être à vous le dire. Facilitez-lui la tâche en montrant que vous connaissez le sujet et que vous n’en faites pas une affaire d’honneur. Contrôlez le lit de votre enfant pendant un mois, chaque dimanche. Le doute persiste entre plusieurs insectes piqueurs ? Comparez avec [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Deux familles, une maison à Joinville-le-Pont et des punaises de lit : un exemple type en six étapes',
    intro: 'Situation type : un couple vient de réunir ses affaires dans un pavillon du Bas. Trois semaines après, un des quatre enfants montre ses bras à table.',
    etapes: [
      { t: 'On remonte la piste', x: 'La photo de l’insecte est confirmée. Nous demandons de quel logement vient chaque lit et qui dort où depuis l’installation.' },
      { t: 'On écrit le prix', x: 'Le devis gratuit retient deux chambres à traiter, deux à surveiller et le canapé. Le couple donne son accord par retour de message.' },
      { t: 'On arrête les échanges', x: 'Chacun garde son lit, son drap et son oreiller. Les cartons restants sont fermés et repoussés contre un mur vide.' },
      { t: 'On traite', x: 'Lits d’enfants et canapé passent au froid. Les trous de chevilles des armoires et les plinthes reçoivent la vapeur, une fissure un insecticide.' },
      { t: 'On contrôle', x: 'Dix à quinze jours après, les quatre chambres sont revues. Les deux pièces surveillées n’ont rien montré.' },
      { t: 'On tourne la page', x: 'L’attestation est rangée avec l’acte de propriété, la garantie couvre un an, et l’ancien propriétaire est informé par politesse, avec la date des visites.' },
    ],
  },
  choisir: {
    titre: 'Joinville-le-Pont : quelle entreprise contre les punaises de lit ? Reconnaître un artisan à ses gestes',
    intro: 'Les mots se ressemblent d’un site à l’autre. Les gestes, moins. Voici ce qu’une société de désinsectisation fait concrètement quand elle travaille bien.',
    criteres: [
      { t: 'Elle regarde avant de parler', x: 'Photos demandées, questions posées, puis un avis. Un tarif lancé sans avoir vu l’insecte ne repose sur rien, même s’il est séduisant.' },
      { t: 'Elle écrit ce qu’elle promet', x: 'Un devis daté, un total. Pour un studio ou un T1, notre traitement des punaises de lit part de **290 € TTC**, deux visites comprises, week-end au même tarif.' },
      { t: 'Elle retourne les meubles', x: 'L’exterminateur ouvre le convertible, démonte une tête de lit, s’agenouille. Une inspection debout n’en est pas une.' },
      { t: 'Elle connaît ses produits', x: 'Certibiocide en main, elle explique où l’insecticide est utile, où il ne l’est pas, et combien de temps aérer.' },
      { t: 'Elle tient ses deux rendez-vous', x: 'Le retour, dix à quinze jours après, dure lui aussi le temps qu’il faut. Demandez ce qui y est contrôlé, pièce par pièce.' },
      { t: 'Elle assume la suite', x: 'Un an de garantie écrite, une attestation, un numéro. Si une trace revient dans une pièce traitée, elle revient aussi.' },
    ],
  },
  faq: [
    { q: 'Comment réunir deux mobiliers sans apporter de punaises de lit ?', a: 'Contrôlez les couchages des deux logements avant le chargement, pas après. Matelas debout, sommier retourné, photo de chaque envers. Un lit douteux reste où il est jusqu’à confirmation. Après l’installation, refaites une inspection au bout de trente jours environ : c’est à peu près le temps nécessaire à un œuf pour donner un adulte.' },
    { q: 'Un camping-car peut-il être infesté par des punaises de lit ?', a: 'Oui, dès lors qu’on y dort. Les banquettes transformables, les coffres et les rideaux isolants multiplient les cachettes. Videz-le entièrement en fin de saison, lavez le linge à 60 °C et regardez les mousses. Ne laissez pas de literie à bord l’hiver, et envoyez-nous une photo avant d’utiliser un aérosol dans l’habitacle.' },
    { q: 'Une inondation ou une fuite élimine-t-elle les punaises de lit ?', a: 'Non, il ne faut pas compter dessus. L’eau mouille les surfaces, tandis que les insectes se déplacent vers un point sec, derrière une plinthe ou plus haut dans un meuble. Le déménagement précipité des pièces peut en revanche les répartir. Profitez des murs ouverts pour inspecter, et faites traiter avant de reposer les finitions.' },
    { q: 'Les coussins de jardin attirent-ils les punaises de lit à Joinville ?', a: 'Non. Les insectes que l’on y découvre l’été sont d’autres espèces, qui vivent sur les plantes. Un coussin ne devient intéressant pour une punaise de lit que si quelqu’un y dort régulièrement ou s’il est stocké dans une chambre infestée. Rangez-les au garage plutôt que sous le lit d’amis, housses lavées.' },
    { q: 'Faut-il jeter les costumes d’un spectacle après un cas de punaises ?', a: 'Non, le tri suffit. Lavez à 60 °C ce qui le supporte, placez les petites pièces fragiles au congélateur à −20 °C pendant 72 heures au moins, et gardez le reste en housse transparente. Ouvrez les malles loin des couchages. Prévenez les emprunteurs récents afin qu’ils regardent leur propre lit.' },
    { q: 'Un lit à changer en urgence : dois-je attendre la fin du traitement ?', a: 'Oui, si des punaises sont confirmées. Un matelas neuf livré dans une chambre infestée le serait à son tour. Dormez dans le vôtre jusqu’au second passage, avec des draps lavés à 60 °C. Vous pouvez nous joindre tous les jours au 07 68 07 72 19 pour fixer une date et reprogrammer votre livraison en conséquence.' },
  ],
}
export default plus
