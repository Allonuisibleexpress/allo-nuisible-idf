import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94059',
  signes: {
    titre: 'Punaises de lit au Plessis-Trévise : ce que l’on voit, et où le voir',
    intro: 'Un appartement livré il y a dix ans et une villa du temps des lotissements n’ont pas les mêmes cachettes. L’insecte, lui, ne change pas : voici ses six signatures dans un intérieur plesséen.',
    items: [
      'Brune, ovale, aplatie comme une lentille sèche. Dans une résidence récente, elle s’abrite sous le **lit coffre**, le long des charnières et du vérin que personne ne regarde.',
      'Pâles et minuscules, elles muent cinq fois avant l’âge adulte. Vous croiserez plus facilement leurs peaux abandonnées, coincées dans l’ourlet d’un tour de lit ou d’un rideau.',
      'Un grain de semoule nacré qui résiste au doigt. Les femelles choisissent une surface rugueuse : carton brut, contreplaqué de fond de tiroir, envers d’un sommier agrafé.',
      'Une ponctuation sombre, en virgules et en points, que l’eau fait couler. Sur la peinture blanche d’un logement neuf, elle se repère à deux mètres.',
      'Des marques en ligne sur la peau laissée à nu par le pyjama. Notez la date et le lit, pas seulement le nombre : c’est la suite des nuits qui parle.',
      'Un angle de sommier où tout se mêle, insectes, mues et déjections. À ce stade, refermez doucement, photographiez, et laissez le lit exactement là où il est.',
    ],
  },
  chiffres: {
    titre: 'Le Plessis-Trévise en neuf chiffres, pour comprendre où passent les punaises de lit',
    intro: 'La réputation pavillonnaire de la ville a vieilli. En onze ans, le recensement raconte une tout autre commune : plus d’étages, plus de baux, plus de foyers où une seule personne tient la maison.',
    lignes: [
      { i: 'Appartements', v: '6 551, soit 71,0 %', x: 'Ils étaient 5 114 en 2012. La question « et chez le voisin ? » se pose désormais à chaque palier du centre.' },
      { i: 'Maisons', v: '2 577, soit 27,9 %', x: 'Leur nombre a reculé depuis 2012, où l’on en comptait 2 863. Celles qui restent sont grandes et se vérifient niveau par niveau.' },
      { i: 'Logements achevés de 2006 à 2020', v: '1 790, soit 20,7 %', x: 'Un cinquième du parc a moins de vingt ans. Des murs lisses facilitent l’inspection, ils n’empêchent aucune valise d’entrer.' },
      { i: 'Ménages locataires', v: '4 273, soit 47,6 %', x: 'Pour eux, le premier courrier part vers le propriétaire, avec des photos et une date, avant toute dépense.' },
      { i: 'Logements HLM loués vides', v: '1 753, contre 1 015 en 2012', x: 'Un parc social qui grandit, avec des gestionnaires capables d’ouvrir plusieurs portes au cours d’une même visite.' },
      { i: 'Emménagés depuis 2 à 4 ans', v: '2 246 ménages, soit 25,0 %', x: 'Un foyer sur quatre a encore des cartons fermés quelque part. Mieux vaut les ouvrir au salon que dans la chambre.' },
      { i: 'Familles monoparentales', v: '1 342, soit 14,9 % des ménages', x: 'Une préparation en solo prend plus de soirées. Prévenez-nous, nous l’étalerons avec vous sur plusieurs jours.' },
      { i: 'Trois-pièces', v: '2 719, soit 30,3 %', x: 'Le format le plus courant : deux chambres séparées par une cloison, que l’insecte longe en une nuit.' },
      { i: 'Enfants de moins de 15 ans', v: '4 382, soit 20,8 % de la population', x: 'Goûters, soirées pyjama, matelas gonflables : la chambre d’enfant est aussi un lieu de passage.' },
    ],
    note: 'Chiffres du recensement de 2023, rapprochés de ceux de 2012 lorsque l’évolution éclaire le propos. Ils photographient des logements et des foyers ; ils ne disent rien du nombre d’appartements infestés.',
  },
  logements: {
    titre: 'Neuf, ancien, loué ou acheté : quel traitement des punaises de lit au Plessis-Trévise ?',
    intro: 'Le bâti commande la technique. Retrouvez votre cas, puis lisez la dernière colonne : elle se règle le soir même, sans outil particulier.',
    lignes: [
      { l: 'Appartement récent avec lit coffre', risque: 'Charnières, fond du coffre, tête de lit collée au mur', methode: '**Cryogénie** sur le lit ouvert, vapeur dans les angles du caisson', preparer: 'Vider le coffre dans des sacs, un sac par usage' },
      { l: 'Trois-pièces HLM occupé par une famille', risque: 'Deux chambres mitoyennes, gaine, placards', methode: 'Protocole **mixte**, constat remis pour le bailleur', preparer: 'Écrire au gestionnaire et garder la preuve d’envoi' },
      { l: 'Villa ancienne aux parquets d’origine', risque: 'Escalier, plinthes hautes, lit de famille', methode: '**Vapeur sèche** au pas, froid sur les textiles épais', preparer: 'Rouler les tapis sur place, sans les descendre' },
      { l: 'Pavillon des années 1970 avec sous-sol', risque: 'Chambres d’étage, couchage du bas, canapé', methode: 'Inspection de tous les niveaux, traitement des pièces marquées', preparer: 'Établir la liste des lits, même ceux d’appoint' },
      { l: 'Studio du centre-ville', risque: 'Lit, penderie et table dans la même pièce', methode: 'Neige carbonique, contrôle des prises et des plinthes', preparer: 'Regrouper le linge propre dans la salle d’eau' },
      { l: 'Logement vide entre deux locataires', risque: 'Fissures, dessous de tablette, placards fixes', methode: 'Contrôle avant remise des clés, vapeur si une trace apparaît', preparer: 'Laisser l’électricité en service pour la visite' },
    ],
    fin: 'Deux cas se superposent chez vous ? Dites-le simplement. Le devis se construit pièce par pièce, et la page [prix d’un traitement](/tarifs/punaises-de-lit) explique ce qui le fait bouger.',
  },
  guide: {
    titre: 'Au Plessis-Trévise, six situations du quotidien et la bonne réponse aux punaises de lit',
    intro: 'Recevoir les clés d’un programme neuf, troquer un pavillon contre un trois-pièces, organiser une soirée pyjama : la vie plesséenne n’a rien d’inquiétant. Elle demande juste de savoir à quel moment ouvrir l’œil.',
    blocs: [
      {
        t: 'Le neuf ne protège pas, mais il aide à voir',
        paras: [
          'Les logements achevés entre 2006 et 2020 sont 1 790 dans la commune. « Mais l’immeuble est neuf ! » : l’exclamation se comprend. L’argument ne tient pas face à un insecte qui ignore l’année de construction. Il lui suffit d’un dormeur et d’une fente. Une plinthe à peine décollée, un bloc-porte mal jointoyé, une tête de lit vissée contre la cloison font l’affaire.',
          'Le neuf offre en revanche deux avantages que les maisons anciennes n’ont pas. Les murs sont clairs, les sols continus, et la moindre tache se détache. Profitez-en : gardez **la tête de lit à trois doigts du mur** et renoncez au papier peint épais derrière l’oreiller. Une inspection complète d’une chambre se fait alors en dix minutes, montre en main.',
          'Pensez également au jour de la livraison. Un immeuble entier s’installe en quelques semaines, les ascenseurs ne désemplissent pas, les cartons attendent sur les paliers. Un canapé stationné devant votre porte a pu séjourner dans un garde-meuble. Laissez passer la vague avant d’entreposer vos propres affaires dans les parties communes, et montez la literie en dernier, directement du camion à la chambre. Une fois les lits en place, photographiez leurs quatre angles : ces images datées seront votre point de comparaison le jour où une tache vous intriguera.',
        ],
      },
      {
        t: 'Quitter le pavillon pour un appartement : trier sans emporter le problème',
        paras: [
          'Les propriétaires étaient 4 959 en 2012, ils sont 4 617 en 2023. Derrière cet écart, on devine des histoires connues : des enfants partis, un escalier devenu pénible, une maison vendue pour un trois-pièces près des commerces. Ce changement de vie est un bon moment pour faire le point, car il oblige à toucher chaque objet que l’on possède.',
          'Commencez par les lits que vous n’emmènerez pas. Ouvrez-les, regardez les tasseaux, les ressorts, les patins. S’ils sont nets, donnez-les. S’ils portent des points noirs, **arrêtez les dons** et appelez-nous avant la date du camion : un traitement des punaises de lit réalisé dans l’ancienne maison coûte moins d’énergie que deux logements à reprendre ensuite, l’un vide, l’autre à peine aménagé.',
          'Le tri des textiles suit la même logique. Les couvertures de l’armoire du haut, les rideaux d’avant, les édredons hérités : ce qui ne servira plus part, ce qui sert passe à 60 °C, ce qui est fragile va au congélateur à −20 °C pendant 72 heures au moins. Vous arriverez avec moitié moins de sacs et une certitude. Dans un appartement où les voisins sont derrière la cloison, cette certitude leur profite aussi.',
        ],
      },
      {
        t: 'Seul adulte à la maison : une préparation qui tient dans une semaine normale',
        paras: [
          'Le nombre de familles monoparentales est passé de 778 à 1 342 en onze ans. Lire une liste de vingt consignes après une journée de travail, avec des devoirs à surveiller et un dîner à faire, décourage n’importe qui. Voici la version réaliste, répartie sur quatre soirs. Lundi, le linge du lit le plus touché. Mardi, celui des autres couchages. Mercredi, les vêtements posés au sol et sur les chaises. Jeudi, le dessous des lits.',
          'Rien d’autre. Les armoires fermées, la cuisine, les étagères du salon n’ont pas à être vidées par principe. Si le traitement des punaises de lit exige davantage dans une pièce, le technicien vous l’indique à partir de vos photos. Pour les enfants, une phrase simple vaut mieux qu’un secret : « il y a de petits insectes dans le lit, quelqu’un vient s’en occuper ». Ils imaginent pire quand on chuchote.',
          'Le jour venu, demandez **un créneau compatible avec l’école** : nous travaillons aussi le soir et le week-end, au même tarif. Une amie peut garder les petits, à condition qu’ils partent avec des vêtements sortis du sèche-linge et sans leur sac habituel. Notre [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit) se coche au fur et à mesure et se colle sur le réfrigérateur.',
        ],
      },
      {
        t: 'Soirée pyjama, anniversaire, nuit chez les copains',
        paras: [
          'Avec 4 382 enfants de moins de quinze ans, les nuits d’invités sont une institution. Un sac de couchage arrive, un doudou repart dans le mauvais sac, un matelas gonflable passe de famille en famille depuis des années. Il ne s’agit pas d’interdire. Il s’agit de décider où chaque chose se pose : les sacs sur le carrelage de l’entrée, les couchages dans une seule pièce, les manteaux sur des patères et non en tas sur un lit.',
          'Le lendemain, étendez les duvets au grand jour et regardez les ourlets. Une minute par duvet suffit. Le matelas prêté se retourne, valve et coutures comprises, avant de retrouver son carton. Si l’un des enfants se gratte dans les jours qui suivent, **prévenez les autres parents sans accuser** : « nous vérifions nos lits, faites de même par prudence ». Ce message, envoyé un mardi, évite trois discussions pénibles un mois plus tard.',
          'Et si votre propre maison est en cours de traitement ? Reportez les nuits d’invités jusqu’au second passage. Les goûters d’après-midi au salon restent possibles dès lors que cette pièce n’est pas concernée. Quand des boutons apparaissent malgré tout, comparez leur aspect avec notre article [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) avant de tirer une conclusion.',
        ],
      },
      {
        t: 'Cave, box et cellier : la réserve que l’on oublie de mentionner',
        paras: [
          'Dans les résidences plesséennes, l’appartement a une annexe : une cave numérotée, un box, un placard sur le palier. On y range le lit à barreaux, le surmatelas, la valise. Demandez-vous ce qui en est remonté depuis deux mois. Une punaise ne s’installe pas durablement dans un local où personne ne dort, mais elle peut y patienter, accrochée à un objet qui a quitté une chambre.',
          'La règle qui nous semble la plus utile tient en une phrase : **ce qui a touché un lit ne descend pas nu**. Un surmatelas se range dans une housse zippée. Un lit d’enfant se démonte, s’essuie barreau par barreau, et ses vis vont dans un bocal transparent. Écrivez la date dessus. Au retour, vous saurez combien de temps l’objet a dormi et d’où il venait.',
          'Si un traitement est prévu, signalez l’existence de la cave dès le devis. Le technicien vous dira s’il faut aller voir. Ne profitez surtout pas de l’occasion pour y stocker « le temps que ça passe » le matelas suspect : dans un couloir commun, il frôle les affaires de dix familles. Il reste dans la chambre, où le froid ou la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) l’atteindra.',
        ],
      },
      {
        t: 'Écrire au bailleur : la lettre qui obtient une date',
        paras: [
          'Près d’un ménage sur deux est locataire au Plessis-Trévise, et 1 753 logements relèvent du parc HLM. Une réclamation vague, « il y a des bêtes », se perd dans une pile. Une lettre utile tient sur dix lignes. Elle donne l’adresse exacte, l’étage, la pièce, la date des premières traces, la taille du foyer. Elle joint deux photos nettes. Elle se termine par une question fermée : « quel jour votre entreprise peut-elle passer ? »',
          'Précisez ce que vous savez de l’immeuble, sans désigner personne : le palier concerné, l’existence d’une gaine derrière la cloison, un appartement resté vide. Ces éléments permettent d’organiser **un contrôle des logements qui touchent le vôtre** au lieu d’un simple passage. L’article 6 de la loi du 6 juillet 1989 fonde votre demande, inutile d’en réciter le texte.',
          'En attendant la réponse, tenez un petit journal : date, lit, trace relevée. Il montre que la situation évolue et justifie l’urgence si un nourrisson ou un malade dort dans la pièce. Conservez aussi le nom de la personne jointe au téléphone. Le jour du traitement des punaises de lit, ces notes serviront au technicien autant qu’elles auront servi au gestionnaire. Notre article sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) propose un déroulé complet.',
        ],
      },
      {
        t: 'Fausse alerte ou vraie colonie : trancher avant de paniquer',
        paras: [
          'Toutes les petites bêtes d’un appartement ne piquent pas. Une larve poilue et rayée le long d’une plinthe appartient plutôt à la famille des [anthrènes](/anthrenes/le-plessis-trevise), qui s’en prennent à la laine et aux tapis. Un insecte rond et tacheté sur le rebord de la fenêtre en est l’adulte. Aucun des deux ne s’intéresse à votre sang, et les traiter comme des punaises de lit serait une dépense perdue.',
          'Pour décider, cherchez trois éléments au même endroit : un insecte brun et plat, des peaux vides, des points sombres. **Deux sur trois justifient un appel**, un seul justifie une surveillance. Installez alors un drap uni, écartez le lit de la cloison et refaites le point chaque matin. Un ruban adhésif transparent permet de capturer ce que vous trouvez, sans l’écraser, et de le photographier sur une feuille blanche.',
          'Le doute persiste au bout de deux semaines ? N’achetez rien, envoyez-nous vos images dans l’ordre des jours. La réponse est parfois « ce n’est pas cela », et elle ne vous coûte rien. Dans un logement où l’on n’arrive pas à localiser le foyer, une [détection canine](/blog/detection-canine-punaises-de-lit) peut être étudiée sur devis. C’est une piste à garder pour un grand pavillon, où chercher à l’œil dans cinq pièces prend vite une journée.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter les punaises de lit au Plessis-Trévise : une histoire en six dates',
    intro: 'Imaginons un trois-pièces au deuxième étage, une mère et ses deux garçons, un lit coffre et des lits superposés. Voici comment la suite s’organise.',
    etapes: [
      { t: 'Dimanche soir, la photo', x: 'Un insecte sous une latte, un cliché flou, puis un second avec le flash. Nous répondons par WhatsApp et demandons quels lits sont voisins.' },
      { t: 'Le chiffrage', x: 'Deux chambres, un canapé, une cave à regarder : le devis gratuit reprend cette liste et indique les deux dates envisagées.' },
      { t: 'Quatre soirées calmes', x: 'Le linge par lots, le coffre vidé en dernier. Les garçons gardent leurs lits, la mère garde le sien, personne ne migre vers le salon.' },
      { t: 'Le traitement', x: 'Lits superposés ouverts, vis passées en revue, coffre traité au froid. La plinthe commune aux deux chambres reçoit la vapeur sur toute sa longueur.' },
      { t: 'La deuxième visite', x: 'Dix à quinze jours après, les œufs restants ont éclos. Le technicien reprend les points notés la première fois et contrôle les vis une à une.' },
      { t: 'L’année qui suit', x: 'L’attestation rejoint le dossier du bail. Un coup d’œil mensuel aux coutures, et la garantie pour filet si une pièce traitée se manifeste.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit au Plessis-Trévise : les six questions à poser avant de signer',
    intro: 'Une société de désinsectisation sérieuse aime les questions précises. Notez les réponses au dos du devis, elles vous serviront de contrat moral.',
    criteres: [
      { t: '« Que comprend ce prix ? »', x: 'Déplacement, deux passages compris, contrôle des pièces voisines : tout doit figurer noir sur blanc. Un studio ou un T1 démarre chez nous à **290 € TTC**.' },
      { t: '« Qui vient chez moi ? »', x: 'Un technicien titulaire du **Certibiocide**, capable de montrer son certificat à la porte. Demandez son nom lors de la prise de rendez-vous.' },
      { t: '« Pourquoi cette méthode ? »', x: 'Un lit coffre récent n’appelle pas les mêmes gestes qu’un parquet ancien. La réponse doit parler de votre logement, pas d’un produit miracle.' },
      { t: '« Que dois-je faire, exactement ? »', x: 'Une préparation floue conduit à vider la maison pour rien. Exigez une liste courte, adaptée aux pièces réellement concernées.' },
      { t: '« Et si elles reviennent ? »', x: 'La garantie doit indiquer sa durée et les pièces couvertes. La nôtre dure un an et se déclenche sur simple message.' },
      { t: '« Quel papier me restera-t-il ? »', x: 'Une attestation datée, à votre nom. L’exterminateur parti, c’est elle qui parle au bailleur, au syndic ou au prochain acquéreur.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit avec un livre emprunté ?', a: 'C’est possible, mais rare : il faudrait que l’ouvrage ait séjourné sur un chevet infesté. Feuilletez-le près d’une fenêtre, regardez le creux du dos et la jaquette. Rangez vos emprunts sur une étagère du salon plutôt que sous l’oreiller. Si vous traitez votre logement, prévenez la bibliothèque avant de rendre un livre qui dormait au bord du lit.' },
    { q: 'Mon appartement du Plessis-Trévise est neuf : comment des punaises ont-elles pu entrer ?', a: 'Avec un objet ou un visiteur, comme partout ailleurs. Un canapé livré d’occasion, un sac de voyage, un carton stocké ou un logement voisin déjà touché suffisent. L’âge de l’immeuble ne joue pas. Le neuf facilite au moins la recherche, car les traces ressortent sur des murs clairs et des plinthes propres.' },
    { q: 'Comment inspecter un lit coffre ?', a: 'Videz-le entièrement, puis relevez le sommier et bloquez-le. Éclairez d’abord les charnières et les vérins, ensuite les agrafes du tissu, enfin les quatre angles du fond. Passez un carton fin entre le caisson et la tête de lit. Terminez par le sol sous le meuble, car le coffre masque la plinthe et retient les peaux vides.' },
    { q: 'Faut-il annuler une nuit chez des amis pendant le traitement ?', a: 'Oui, jusqu’au second passage, pour ne pas emporter un insecte dans un sac. Si vous ne pouvez pas l’éviter, partez avec du linge sorti d’un sèche-linge chaud, dans un sac propre rangé loin de la chambre. Prévenez vos hôtes. Une visite d’une heure, assis dans le salon, pose nettement moins de difficultés.' },
    { q: 'Les punaises de lit montent-elles par l’ascenseur ou la gaine ?', a: 'Les deux existent. Dans la gaine, elles se déplacent seules, d’un logement au suivant, en longeant les tuyaux. Dans l’ascenseur, elles voyagent sur un meuble ou un matelas que l’on transporte. C’est pourquoi il faut contrôler les appartements mitoyens et emballer sous film toute literie avant de la faire circuler dans l’immeuble.' },
    { q: 'Un matelas gonflable peut-il abriter des punaises ?', a: 'Oui, surtout s’il est recouvert de velours. Les coutures, la valve et la pochette de rangement offrent de petits replis. Après chaque usage, laissez-le gonflé une heure, éclairez-le de près puis essuyez-le. Rangez-le dans un bac à couvercle. S’il servait dans une chambre infestée, montrez-le au technicien avant de le replier.' },
  ],
}
export default plus
