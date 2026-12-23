import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92047',
  signes: {
    titre: 'Punaises de lit à Marnes-la-Coquette : six clichés pour trancher entre un doute et une certitude',
    intro: 'Une demeure offre mille endroits où chercher, et un seul par lequel commencer : la literie de la personne piquée. Gardez ces images sous les yeux et ne passez à la pièce suivante qu’après avoir terminé celle-ci.',
    items: [
      'Ni ailes déployées ni saut : elle court, tête baissée, vers la fente la plus proche. Dans une chambre de réception, soulevez le **cache-sommier** et regardez l’ourlet, côté intérieur.',
      'Au premier stade, la larve atteint à peine 1,5 mm et n’a presque pas de couleur. Une feuille noire glissée sous l’angle du sommier la rend visible, là où un parquet clair la cacherait.',
      'Ils brillent un peu quand ils viennent d’être pondus, puis se ternissent. Un œuf ouvert garde son petit couvercle : l’éclosion a déjà eu lieu.',
      'Alignées sur un galon, elles passent pour un défaut du tissu. Comparez avec la couture opposée : une usure est symétrique, des **déjections** ne le sont pas.',
      'Un seul bouton ne dit rien. Trois matins de suite avec de nouvelles marques, au retour d’un voyage ou après une visite, justifient d’ouvrir le lit.',
      'Une plaque sombre, granuleuse, dans l’angle d’un cadre ou derrière un capiton. Tout le voisinage immédiat doit rester en place jusqu’à l’avis d’un professionnel.',
    ],
  },
  chiffres: {
    titre: 'Marnes-la-Coquette à l’échelle d’un village : dix repères de logement et ce qu’en feraient des punaises de lit',
    intro: 'Avec 748 logements en tout, chaque nombre se compte presque à la main. L’Insee ne publie pas ici le détail des ménages ; les tableaux disponibles suffisent à dessiner les intérieurs.',
    lignes: [
      { i: 'Maisons', v: '431, soit 57,6 % des logements', x: 'La maison domine. Les insectes n’y viennent pas du palier : ils arrivent par la porte d’entrée, dans quelque chose que l’on porte.' },
      { i: 'Appartements', v: '309, soit 41,4 %', x: 'Ils n’étaient que 198 en 2012. Le village apprend la vie en immeuble, avec ses cloisons partagées et ses gaines.' },
      { i: 'Logements de cinq pièces ou plus', v: '361, soit 54,0 %', x: 'Plus de la moitié des résidences principales. Le devis doit désigner des chambres, pas une surface globale.' },
      { i: 'Taille moyenne chez les ménages présents depuis dix ans ou plus', v: '5,5 pièces', x: 'Soit 2,4 pièces par personne. Une partie de la maison vit au ralenti, et c’est là qu’un lit s’oublie.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '20,0 ans', x: 'Vingt années d’achats, de cadeaux et d’héritages : l’origine d’un meuble finit par se perdre.' },
      { i: 'Logements achevés de 2006 à 2020', v: '112, soit 16,7 %', x: 'Un logement sur six est récent. L’inspection vise alors le mobilier et les prises plus que la maçonnerie.' },
      { i: 'Logements achevés avant 1919', v: '74, soit 11,1 %', x: 'Le vieux bourg et ses marches usées. Peu d’adresses, mais du bois partout, donc une visite plus longue.' },
      { i: 'Locataires d’un logement HLM', v: '108 ménages, soit 16,1 %', x: 'Contre 46 en 2012. Pour eux, un courrier au bailleur, avec photos, déclenche la prise en charge.' },
      { i: 'Ménages logés gratuitement', v: '39, soit 5,9 %', x: 'Un parent, un employé, un proche hébergé : accordez-vous dès aujourd’hui sur la personne qui appellera en cas de souci.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'Celui qui vient de loin dort sous votre toit. La chambre qu’on lui prête mérite un contrôle à son départ.' },
    ],
    note: 'Insee, recensement de 2023 et rappel de 2012, tourisme au 1er janvier 2026. Dans une commune de cette taille, quelques logements suffisent à déplacer un pourcentage. Ces valeurs décrivent l’habitat et non la présence de l’insecte.',
  },
  logements: {
    titre: 'De la place de la Mairie aux propriétés boisées : traiter les punaises de lit à Marnes-la-Coquette',
    intro: 'Six configurations marnoises, avec pour chacune l’endroit à surveiller, le procédé que nous préférons et la seule chose à préparer avant notre arrivée.',
    lignes: [
      { l: 'Grande maison à plusieurs couchages', risque: 'Chambre d’invités, sieste au salon, lit d’enfant', methode: 'Recherche étage par étage, **neige carbonique** sur les lits touchés', preparer: 'Dresser la liste des lits, même inoccupés' },
      { l: 'Maison de bourg à parquet ancien', risque: 'Marches, plinthes bombées, mansarde', methode: '**Vapeur sèche**, puis froid sur la literie', preparer: 'Libérer l’escalier et le tour des lits' },
      { l: 'Appartement dans un petit immeuble récent', risque: 'Tête de lit fixée, prises, cloison du voisin', methode: 'Cryogénie, contrôle du lot mitoyen', preparer: 'Demander le numéro du gestionnaire' },
      { l: 'Logement d’un proche ou d’un employé sur la propriété', risque: 'Meubles de récupération, linge commun', methode: 'Inspection jointe à celle de la maison', preparer: 'Obtenir l’accord et les heures de l’occupant' },
      { l: 'Chambre d’un élève interne', risque: 'Valise du vendredi, couette qui voyage', methode: 'Froid sur le lit et le bagage', preparer: 'Garder la valise dans une pièce sans lit' },
      { l: 'Studio en rez-de-jardin', risque: 'Convertible, placard humide, étagères ouvertes', methode: 'Protocole **mixte** si la présence est ancienne', preparer: 'Sortir les objets posés sous le couchage' },
    ],
    fin: 'Un studio ou un T1 se traite dès 290 € TTC, avec deux visites. Pour une propriété, vous recevez un devis gratuit, chambre par chambre ; le raisonnement figure sur notre page [prix punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Marnes-la-Coquette : le guide d’une petite commune aux grandes maisons',
    intro: 'Un week-end de concours, un enfant interne, un voisin que l’on croise chaque matin : la vie de village a ses propres questions. Voici nos réponses, sans jargon.',
    blocs: [
      {
        t: 'Trois heures du matin : ce que l’on voit en allumant d’un coup',
        paras: [
          'La punaise de lit sort la nuit. Une inspection en plein jour ne montre donc que ce qu’elle laisse, des taches et des mues. Si vous doutez après avoir tout regardé, essayez une veille courte. Posez une lampe puissante et votre téléphone sur le chevet, préparez un verre transparent, réglez un réveil. Quand il sonne, n’agitez pas la couette : **allumez, puis regardez l’oreiller, le drap, le mur**.',
          'Vous disposez de quelques secondes. Un insecte surpris file vers un pli ou une fente. Suivez-le des yeux sans l’écraser, repérez l’endroit où il disparaît, prenez une photo même médiocre. Coincé sous le verre, il deviendra une preuve. L’expérience n’est pas agréable, mais elle évite de soulever quinze matelas dans une grande maison. Une nuit sans rien voir ne clôt pas l’affaire ; recommencez deux ou trois jours plus tard.',
          'Ne transformez pas cette veille en rituel. Deux nuits interrompues suffisent, au-delà on ne dort plus et l’on voit des insectes partout. Envoyez-nous ce que vous avez : une photo floue, un croquis du trajet, la date des boutons. À défaut d’image, la [détection canine](/blog/detection-canine-punaises-de-lit), sur devis, prend le relais dans les logements où les lits sont dispersés.',
        ],
      },
      {
        t: 'Le week-end de concours : trois nuits loin de l’écurie et de son lit',
        paras: [
          'Autour du haras, les cavaliers partent au printemps avec une remorque, deux sacs et une réservation dans l’hôtel le plus proche du terrain. Ils rentrent le dimanche soir, épuisés. Les bottes restent dans la voiture, le sac monte à l’étage. Il a passé trois nuits au pied d’un lit que des dizaines de personnes ont utilisé avant lui.',
          'Séparez les deux univers. La sellerie et les tapis du cheval ne concernent pas la punaise de lit, qui vit près des dormeurs humains. Le sac de vêtements, la trousse et l’oreiller emporté pour la route, si. Videz-les dans la buanderie, **avant la douche**, et lancez la machine à 60 °C. La veste de concours, fragile, se brosse au-dessus d’un drap clair, revers et doublure compris.',
          'Lorsque plusieurs cavaliers partagent une chambre, convenez d’une chose simple : le premier qui a des boutons prévient les autres. Une discussion de groupe existe déjà pour les horaires, elle peut servir à cela. Si l’hôtel est en cause, écrivez-lui avec la date et le numéro de chambre. Nos conseils pour ces nuits de passage se trouvent dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Dans un village, comment se faire aider sans devenir le sujet du marché',
        paras: [
          'Tout le monde se connaît, et c’est agréable jusqu’au jour où une camionnette s’arrête devant votre grille. La crainte du commérage retarde les appels plus sûrement que le prix. Rappelez-vous deux faits. L’insecte ne transmet aucune maladie connue, selon l’Anses. Et il n’a jamais sélectionné ses hôtes sur la tenue de leur maison : il suit un sac, une valise, un meuble.',
          'Sur simple demande, notre technicien vient avec un véhicule discret. Le rendez-vous peut se fixer en semaine, tôt le soir, ou un dimanche, au même tarif. Indiquez au téléphone où se garer et par quel portail entrer. Aucune affiche, aucun mot sur la boîte aux lettres : le devis, les consignes et l’**attestation** circulent entre vous et nous.',
          'La discrétion a cependant une limite. Les personnes qui ont dormi chez vous récemment doivent l’apprendre, ainsi que celles qui travaillent dans la maison. Une phrase suffit : « Nous avons trouvé des punaises de lit, la maison sera traitée, regardez votre matelas. » Dite tôt et calmement, elle préserve l’amitié. Découverte plus tard par un tiers, la même information laisse un goût amer.',
        ],
      },
      {
        t: 'L’enfant interne : une couette qui fait l’aller et le retour',
        paras: [
          'La commune n’a ni collège ni lycée. Les adolescents étudient ailleurs, et certains choisissent l’internat. Du lundi au vendredi, ils dorment dans une chambre partagée ; le week-end, ils retrouvent leur lit avec la valise, le linge et parfois la couette. Peu d’objets voyagent aussi régulièrement entre deux couchages. La prévention tient ici à la répétition d’un même geste.',
          'Offrez-lui deux jeux complets, l’un qui reste à l’internat, l’autre à la maison. Il n’emporte que le linge sale, dans un sac fermé que l’on vide dans la machine sans le poser à terre. La valise attend dans l’entrée ou au garage. **Le vendredi soir, la chambre reste neutre** : pas de bagage ouvert sur le lit, pas de sweat jeté sur l’oreiller.',
          'Apprenez-lui aussi à regarder son lit d’internat, la première semaine puis chaque mois. Un point noir sur une latte, une photo, un message au responsable : il rend service à tout le dortoir. Si l’établissement vous signale un cas, ne le retirez pas dans la panique. Lavez, inspectez, dormez dans votre propre chambre, et appelez-nous si des traces apparaissent. L’article [reconnaître une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble) peut lui être envoyé.',
        ],
      },
      {
        t: 'Un immeuble récent dans un bourg : faire connaissance avec ses voisins de cloison',
        paras: [
          'En onze ans, le nombre d’appartements est passé de 198 à 309. Qui a toujours vécu en maison y découvre la copropriété, ses règles et ses bruits de voisinage. Imaginons un immeuble petit, propre, silencieux. Personne n’imagine un insecte dans des murs aussi neufs. Il y vient pourtant comme ailleurs, avec un meuble, un bagage ou un invité.',
          'Le bâti récent simplifie l’enquête. Les plinthes sont droites, les prises accessibles, les plans identiques d’un étage à l’autre. Regardez la tête de lit fixée au mur mitoyen, puis la goulotte ou la prise située derrière. Si vous trouvez des traces à cet endroit, **le logement contigu doit être prévenu**, car une cloison légère ne constitue pas une frontière pour un corps aussi plat.',
          'Passez par le gestionnaire ou le bailleur, selon votre statut. Un locataire du parc social envoie ses photos et la date de découverte ; un copropriétaire fait traiter son lot et signale le risque aux parties communes. Dans un petit immeuble, la bonne échelle est celle du palier. Nous pouvons contrôler deux ou trois logements dans la même demi-journée, avec un devis et une attestation pour chacun.',
        ],
      },
      {
        t: 'Un employé, un parent, un ami logé sur la propriété',
        paras: [
          'Au recensement, 39 ménages marnois sont logés gratuitement. Derrière ce mot se trouvent un gardien, une grand-mère dans la petite maison, un neveu entre deux emplois. L’arrangement repose sur la parole. En cas de punaises, cette souplesse devient un flou : qui prévient, qui paie, qui prépare ? Chacun attend l’autre par politesse, et la colonie grandit.',
          'Fixez la règle maintenant, tant qu’il ne se passe rien. L’occupant signale dès le premier indice ; le propriétaire commande et règle ; les deux préparent leur logement la même semaine. Dites clairement que le signalement **n’aura aucune conséquence** sur l’hébergement. Un employé qui craint pour son toit se taira, et l’on comprend pourquoi. S’il existe un contrat ou un bail, relisez ce qu’il prévoit.',
          'Le mobilier mérite aussi un inventaire. Ces logements reçoivent ce que la maison principale n’utilise plus : l’ancien lit d’un enfant, un canapé fatigué, des rideaux. Contrôlez chaque pièce avant de la transférer, dans un sens comme dans l’autre. Pour la visite, nous passons d’un logement à l’autre dans la foulée, et l’occupant reçoit ses propres explications, sans avoir à les demander à son hôte.',
        ],
      },
      {
        t: 'Le carnet de la maison, un outil que l’on sous-estime',
        paras: [
          'Les propriétaires marnois restent vingt ans en moyenne dans leurs murs. Une telle durée produit des dizaines d’interventions : chaudière, toiture, ramonage, literie changée. Un simple cahier, rangé avec les notices, garde la trace de tout cela. Ajoutez-y une page consacrée aux lits. Date d’achat du matelas, provenance du sommier, passage d’un antiquaire, séjour d’un visiteur dans la chambre bleue.',
          'Le jour où quelqu’un se gratte, cette page vaut une heure de recherche. Vous saurez que le lit de la mansarde vient d’une vente, que le canapé du bureau a servi de couchage tout le mois de mai. Le technicien s’appuie sur ces informations pour décider de **l’ordre des pièces**. Un traitement des punaises de lit gagne en précision quand l’histoire du mobilier est connue.',
          'Collez-y ensuite notre devis, les deux dates de passage et l’attestation. Si vous vendez, ces feuilles éviteront une question embarrassante. Si vos enfants reprennent la maison, ils sauront ce qui a été fait. Pour compléter la page, notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) réunit les données nationales sur l’insecte, avec leurs sources, et vous aidera à garder une juste mesure du phénomène.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Marnes-la-Coquette : du premier bouton au dernier contrôle, un traitement des punaises de lit en six temps',
    intro: 'Exemple type : une cavalière de seize ans rentre d’un concours, dort deux semaines dans sa chambre, puis montre ses bras à ses parents. La maison compte six couchages.',
    etapes: [
      { t: 'La nuit de vérification', x: 'Réveil à trois heures, lumière d’un coup : un insecte file sous le capiton. La photo est floue, suffisante. Elle nous arrive par WhatsApp au matin.' },
      { t: 'La réponse et le devis', x: 'Nous confirmons, demandons la liste des lits et la date du concours. Le prix est envoyé par écrit ; il porte sur une chambre et le contrôle des cinq autres couchages.' },
      { t: 'Les préparatifs', x: 'Sac, trousse et vêtements du concours lavés ou congelés. La chambre reste occupée, la porte fermée la journée. Les parents préviennent l’amie qui partageait l’hôtel.' },
      { t: 'La première venue', x: 'Véhicule discret, un soir de semaine. Le lit et le capiton sont traités par le froid, le parquet à la vapeur. Une couture du canapé intrigue : elle est traitée aussi.' },
      { t: 'La deuxième venue', x: 'Dix à quinze jours plus tard, recherche des larves tardives, contrôle des six couchages, puis remise de l’attestation datée.' },
      { t: 'La saison suivante', x: 'Le sac de concours s’ouvre désormais dans la buanderie. La garantie d’un an couvre la chambre et le salon ; une photo suffit pour nous alerter.' },
    ],
  },
  choisir: {
    titre: 'Marnes-la-Coquette : six exigences avant de confier sa maison pour un traitement des punaises de lit',
    intro: 'Laisser quelqu’un entrer dans chaque chambre demande de la confiance. Elle se construit avec des réponses précises, pas avec une belle plaquette.',
    criteres: [
      { t: 'La confidentialité', x: 'Demandez comment arrive le technicien et à qui sont adressés les documents. Chez nous, le véhicule discret s’obtient sur simple demande.' },
      { t: 'Une recherche avant un forfait', x: 'Une société de désinsectisation qui propose de traiter dix pièces sans les avoir inspectées vend du volume. Exigez une liste de chambres et une raison pour chacune.' },
      { t: 'Le respect des matières', x: 'Soie, cuir, bois ciré : l’exterminateur doit annoncer ce qu’il emploiera sur chaque surface, **froid**, vapeur ou rien du tout.' },
      { t: 'La qualification', x: 'Un insecticide professionnel ne s’applique qu’avec un Certibiocide. Demandez à le consulter, y compris si l’on vous promet de s’en passer.' },
      { t: 'Un calendrier tenable', x: 'Deux passages, séparés de dix à quinze jours, à des heures qui vous conviennent. Soirs et week-ends sont facturés chez nous comme un jour ordinaire.' },
      { t: 'La suite, noir sur blanc', x: 'Attestation, **garantie d’un an**, pièces couvertes et numéro direct. Rangez l’ensemble avant même de défaire les sacs de linge.' },
    ],
  },
  faq: [
    { q: 'Comment inspecter dix lits sans y passer le week-end ?', a: 'Commencez par ceux qui ont servi ces deux derniers mois, puis par les chambres voisines de la personne piquée. Regardez pour chacun trois points : l’angle du matelas côté mur, la jonction du sommier et l’arrière de la tête de lit. Comptez cinq minutes par couchage. Les lits restés vides et sans trace seront vérifiés par le technicien.' },
    { q: 'La remorque ou le camion à chevaux peuvent-ils abriter des punaises de lit ?', a: 'Seulement s’ils comportent un couchage où quelqu’un dort. La partie réservée aux chevaux ne convient pas à l’insecte, qui recherche l’être humain. Contrôlez la banquette, les coussins et le duvet au retour, puis lavez ce qui supporte 60 °C. Nos interventions portent sur les logements ; pour un véhicule, nous vous conseillons sur photo.' },
    { q: 'Un tapis d’Orient posé sous le lit doit-il être confié à un nettoyeur ?', a: 'Pas avant l’avis du technicien. Le déplacer risque de disperser des insectes dans la maison, puis chez le professionnel qui le reçoit. Laissez-le à plat, regardez les franges et l’envers sur la bande proche du lit. La [neige carbonique](/services/cryogenie-punaises-de-lit) peut le traiter sur place, sans eau. Un nettoyage reste possible ensuite, une fois l’infestation terminée.' },
    { q: 'Peut-on limiter le traitement des punaises de lit à la chambre d’amis ?', a: 'Oui, si l’inspection montre que les autres pièces sont saines. C’est même l’intérêt d’une réaction rapide. Le technicien regarde tout de même les chambres voisines et le canapé, car un visiteur a pu s’y reposer. Le devis distingue alors une pièce traitée et des pièces contrôlées. La seconde visite vérifie que rien n’a bougé.' },
    { q: 'Le ramoneur ou le jardinier doivent-ils être prévenus à Marnes-la-Coquette ?', a: 'Prévenez ceux qui entrent dans les chambres ou y posent leurs affaires. Le jardinier, qui reste dehors, ne court pratiquement aucun danger. Le ramoneur non plus, si la cheminée se trouve au salon. Demandez-leur simplement de laisser vestes et sacs dans l’entrée, et décalez les travaux prévus dans la pièce touchée après le second passage.' },
    { q: 'Une demande en urgence est-elle possible quand nous rentrons de voyage ?', a: 'Oui, sept jours sur sept, et sans majoration le soir ou le week-end. Laissez les valises dans le garage, photographiez ce que vous avez vu et appelez le 07 68 07 72 19. Donnez la date du séjour et les chambres utilisées depuis le retour. Vous connaîtrez le prix avant notre venue, et vous pourrez continuer à dormir dans votre lit.' },
  ],
}
export default plus
