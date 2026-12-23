import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94074',
  signes: {
    titre: 'Punaises de lit à Valenton : où poser les yeux, du matelas au canapé du salon',
    intro: 'Oubliez un instant les photos géantes vues sur Internet. En vrai, tout est petit, brun ou blanc, et se cache dans une ombre. Voici ce que chaque indice donne à l’échelle d’une chambre valentonnaise.',
    items: [
      'Un adulte tient sur l’ongle du petit doigt. Dans un immeuble de la **Lutèce**, inspectez le dessous du rebord de fenêtre et l’arrière du radiateur, avant même la gaine.',
      'Presque incolores au premier stade, elles mesurent 1,5 mm. Retournez les coussins d’assise du canapé : elles se tiennent le long de la bande de velcro.',
      'On croirait des miettes de savon collées au fond d’une fente. Au **Coteau**, regardez dans les encoches des lattes d’un vieux lit en pin.',
      'Quatre ou cinq points sombres, serrés comme une constellation, sur le bord du matelas. S’ils se trouvent du côté du mur, tirez le lit et suivez leur direction.',
      'Au réveil, un groupe de boutons sur l’épaule ou le cou, une ligne sur le mollet. Leur forme oriente la recherche, seul l’insecte la conclut.',
      'Le nid visible sous un sommier mélange toutes les générations. À ce stade, évitez de le brosser : vous enverriez les plus vives sous la commode.',
    ],
  },
  chiffres: {
    titre: 'Logement à Valenton et punaises de lit : neuf repères tirés du recensement',
    intro: 'Entre 2012 et 2023, Valenton a changé d’échelle sans devenir une grande ville. Les petits logements s’y sont multipliés, un habitant sur quatre y a moins de quinze ans, et la location domine. Chacun de ces traits a une traduction pratique.',
    lignes: [
      { i: 'Logements d’une pièce', v: '599, contre 101 en 2012', x: 'La hausse la plus spectaculaire de la commune. Dans ces studios, le lit, la cuisine et la penderie partagent le même mur.' },
      { i: 'Personnes vivant seules', v: '2 055 ménages, soit 37,2 %', x: 'Ils étaient 1 062 en 2012. Sans second avis à domicile, une photo envoyée à un professionnel tranche plus vite qu’une semaine d’hésitation.' },
      { i: 'Habitants de moins de 15 ans', v: '3 615, soit 25,1 %', x: 'Un habitant sur quatre. Le protocole doit prévoir le lit du petit, l’heure de la sieste et le sort des doudous.' },
      { i: 'Locataires', v: '3 819 ménages, soit 70,2 %', x: 'Sept foyers sur dix ont un interlocuteur à prévenir avant toute dépense.' },
      { i: 'Logements HLM loués vides', v: '2 801, soit 51,5 %', x: 'Un ménage sur deux vit dans le parc social, où une inspection peut couvrir plusieurs portes à la fois.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '2 756, soit 50,6 %', x: 'La moitié des foyers connaît ses voisins de longue date. L’information y circule mieux qu’une affiche.' },
      { i: 'Appartements', v: '4 291, soit 75,4 %', x: 'Trois logements sur quatre partagent au moins une cloison, un plancher ou un conduit.' },
      { i: 'Maisons', v: '1 107, soit 19,5 %', x: 'Au Coteau et aux Tourelles, elles se contrôlent du salon au dernier étage, mur mitoyen compris s’il y en a un.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '1 247, soit 22,9 %', x: 'Des intérieurs nets, où les seuls abris disponibles sont ceux que l’on apporte avec ses meubles.' },
    ],
    note: 'Toutes ces valeurs décrivent Valenton au recensement de 2023, avec un rappel de 2012 lorsque le changement est marqué. Pour ce que l’on sait de l’insecte à l’échelle du pays, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Valenton, logement par logement : comment nous traitons les punaises de lit',
    intro: 'La même commune réunit des studios récents, des immeubles d’après-guerre et des maisons à étage. Repérez votre cas, puis lisez la dernière colonne : elle vous évitera un déplacement inutile de meubles.',
    lignes: [
      { l: 'Studio récent au nord de la ville', risque: 'Canapé-lit, étagère au-dessus de l’oreiller, sac de sport', methode: '**Cryogénie** sur tout le couchage, contrôle des plinthes', preparer: 'Débarrasser l’étagère, fermer les sacs de linge' },
      { l: 'Quatre-pièces familial à la Lutèce', risque: 'Lits d’enfants, canapé, cloison du voisin', methode: 'Protocole **mixte**, tous les couchages le même jour', preparer: 'Prévenir le bailleur et noter les portes concernées' },
      { l: 'Appartement aux Polognes déjà traité une fois', risque: 'Points oubliés, meuble déplacé, logement contigu', methode: 'Nouvelle inspection complète avant tout geste', preparer: 'Retrouver le compte rendu de la première intervention' },
      { l: 'Pavillon des Tourelles', risque: 'Chambres, sous-sol, mur partagé', methode: '**Vapeur sèche** au bas des murs, froid sur les matelas', preparer: 'Parler au voisin mitoyen avant la visite' },
      { l: 'Colocation meublée', risque: 'Une chambre par occupant, salon commun', methode: 'Contrôle de toutes les chambres, traitement coordonné', preparer: 'Désigner un seul interlocuteur pour le groupe' },
      { l: 'Logement ancien du centre ou du Fonx', risque: 'Planchers, plinthes, portes de placard', methode: 'Vapeur lente, insecticide en fente si nécessaire', preparer: 'Retirer tapis et rideaux de la chambre' },
    ],
    fin: 'Aucune ligne ne vous correspond exactement ? Peu importe, un traitement des punaises de lit se décide sur des faits : trois informations (où l’on dort, depuis quand, ce qui a été essayé) valent mieux qu’une étiquette. Le détail des prix est présenté sur [cette page](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Valenton : le guide pour comprendre d’où elles viennent et les arrêter',
    intro: 'Vêtements de seconde main, canapé central, grandes vacances, traitement qui n’a pas tenu : sept sujets dont on parle peu et qui expliquent pourtant bien des infestations.',
    blocs: [
      {
        t: 'Seul dans son studio : trois cercles autour de l’oreiller',
        paras: [
          'Le nombre de logements d’une pièce est passé de 101 à 599 en onze ans. Y chercher une punaise ne demande ni échelle ni après-midi entier. Tracez trois cercles imaginaires. Le premier, à portée de main de l’oreiller : matelas, sommier, tête de lit, prise. Le deuxième, à un pas : chevet, étagère, rideau, bas du mur. Le troisième, tout le reste, à regarder seulement si les deux autres parlent.',
          'Vivre seul a un avantage que l’on oublie : une seule source de repas, donc une colonie qui reste groupée près de vous. Ne la dérangez pas en allant dormir sur un matelas de sol à l’autre bout de la pièce. Couchez-vous comme d’habitude, dans des draps lavés à 60 °C, et **notez chaque matin** ce que vous voyez. Trois lignes datées valent un long récit au moment de demander un devis.',
          'Le coût inquiète, surtout pour un premier logement. Un traitement des punaises de lit commence chez nous à **290 € TTC** pour un studio ou un T1, retour compris. Avant de l’engager, rappelez-vous que votre propriétaire vous doit un logement exempt de nuisibles et prévenez-le. Le [cycle de vie](/blog/cycle-de-vie-punaise-de-lit) de l’insecte joue contre ceux qui attendent : des œufs pondus ce soir écloront dans une à deux semaines.',
        ],
      },
      {
        t: 'Quatre valises pour deux mois : revenir d’un grand séjour en famille',
        paras: [
          'Certains étés, toute la maisonnée part loin et longtemps. On dort chez une tante, puis chez des cousins, sur des matelas sortis pour l’occasion. Au retour, les valises pèsent plus lourd qu’à l’aller : cadeaux, tissus, couvertures. Personne n’a envie de trier à minuit, après un vol et un trajet. Prévoyez donc **avant de partir** où les bagages passeront leur première nuit : un balcon, une salle de bains, une entrée carrelée.',
          'Le lendemain, une valise à la fois. Le linge va droit dans le tambour, à 60 °C lorsqu’il le supporte. Les cadeaux emballés attendent. Les tissus neufs ne posent guère de question, une couverture offerte par la famille, si : elle a dormi quelque part avant vous. Passez l’aspirateur dans la coque vide, le long des charnières et sous la doublure, puis laissez-la grande ouverte à la lumière.',
          'Gardez en tête la durée du cycle. Une femelle rapportée en août peut pondre sans que personne ne se plaigne ; les premières piqûres remarquées tomberont en septembre, en pleine rentrée, et l’on soupçonnera l’école. Marquez donc sur le calendrier un contrôle des lits deux semaines, puis un mois après votre retour. Si une tache apparaît, vous saurez à quel voyage la relier, et vous pourrez prévenir ceux qui vous ont reçus.',
        ],
      },
      {
        t: 'Cela recommence après un premier traitement : chercher la cause',
        paras: [
          'Peu de situations découragent autant. On a payé ou fait payer, lavé, rangé, et un matin l’épaule gratte à nouveau. Commencez par distinguer deux histoires. Si les marques reviennent dans les trois semaines, des œufs ont sans doute éclos : c’est la raison même du second passage. Si elles réapparaissent après plusieurs mois de calme, un nouvel apport ou un logement voisin devient plus probable.',
          'Refaites le film à l’envers. Un sac a-t-il été rouvert trop tôt ? Le lit d’appoint du salon avait-il été signalé ? Une bombe a-t-elle été vaporisée entre les deux visites ? Un traitement ne se juge pas à la quantité de produit, mais à ce qui a été **laissé de côté**. Rassemblez les papiers de la première intervention : pièces, dates, méthode. Ils éviteront de répéter les mêmes gestes aux mêmes endroits.',
          'Quand nous reprenons un dossier de ce genre, la visite commence par une inspection complète, comme si rien n’avait été fait. Le protocole peut changer : du froid sur un canapé négligé, de la vapeur derrière un coffrage, un contrôle demandé chez le voisin. Et chez nous, une réapparition dans une pièce traitée relève de la garantie pendant un an. Notre article sur les [punaises qui reviennent](/blog/punaises-de-lit-reviennent-apres-traitement) passe en revue les autres scénarios.',
        ],
      },
      {
        t: 'Friperie, colis, vêtements prêtés : la mode de seconde main',
        paras: [
          'Acheter un manteau déjà porté est une bonne idée pour le budget, et le risque reste mesuré. Un vêtement transporte une punaise lorsqu’il a séjourné près d’un lit infesté, posé en tas ou rangé dans une penderie voisine. Le vendeur l’ignore en général. Plutôt que de l’interroger, appliquez la même règle à **tout textile entrant** : il ne rejoint pas l’armoire le premier soir.',
          'Ouvrez le colis dans la baignoire ou au-dessus d’une table claire. Regardez l’ourlet, le revers du col, l’intérieur des poches, la doublure décousue. Jetez l’emballage dehors. Le coton passe à 60 °C, la laine et le cuir ne le supportent pas ; un sac hermétique et 72 heures au moins à −20 °C font alors l’affaire. Un congélateur domestique ordinaire peut suffire, à condition de vérifier son réglage et de ne pas le bourrer.',
          'Les vêtements d’enfants circulent bien plus vite que ceux des adultes, de cousine en voisine, par sacs entiers. Traitez le sac comme une seule pièce : lavez tout ou laissez tout fermé. Les chaussures demandent un simple coup d’œil sous la semelle intérieure. Quant aux produits parfumés promis comme barrière, ils ne protègent pas une armoire. Nous expliquons pourquoi dans l’article sur les [répulsifs](/blog/repulsif-punaises-de-lit).',
        ],
      },
      {
        t: 'Le canapé du séjour, second lit de la maison',
        paras: [
          'Dans un appartement familial, le canapé ne reste jamais vide. Le matin, un enfant malade s’y recroqueville ; l’après-midi, c’est la sieste du père ; le soir, tout le monde devant un film. Certains y passent la nuit entière. Pour une punaise, la différence entre ce meuble et un lit n’existe pas. Un traitement réduit aux chambres laisse alors la moitié du problème au milieu du salon.',
          'Inspectez-le à deux, le dossier basculé vers l’avant. Sous le meuble, une toile noire agrafée ferme la caisse ; éclairez ses bords et les pieds. Continuez par le mécanisme, les accoudoirs, la fente où disparaissent les télécommandes. **Ne découpez pas la toile** : si la colonie s’y abrite, vous l’ouvririez sur le tapis. Une photo des agrafes, prise de près, nous en dira assez.',
          'Le cuir n’est pas une protection, car les coutures et le dessous restent en tissu. À l’inverse, un canapé touché n’est pas condamné. La neige carbonique traite la mousse en surface et les plis, la vapeur atteint les soudures du cadre. Le meuble reste en place, et la famille s’y rassoit après le départ du technicien, sauf consigne contraire. Les endroits à contrôler en premier figurent dans [punaises de lit et canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'En colocation : une règle écrite vaut mieux qu’un soupçon',
        paras: [
          'Trois chambres, trois modes de vie, un seul salon. Dès la première piqûre, on se demande qui. Mauvaise question, impossible à résoudre et ruineuse pour l’ambiance. Remplacez-la par « quand ? » et « où ? ». Chacun inspecte sa chambre le même soir, à la même heure, et poste une photo de son matelas, propre ou non. L’égalité de traitement désamorce la gêne de celui qui trouve quelque chose.',
          'Profitez d’un moment calme pour adopter trois phrases, collées sur le réfrigérateur : tout meuble récupéré est inspecté par deux personnes ; les invités dorment sur un matelas sous housse ; un doute se dit dans les vingt-quatre heures. Désignez un interlocuteur pour le propriétaire et pour le technicien. Une société de désinsectisation perd un temps précieux quand quatre colocataires racontent quatre versions, et vous perdez le vôtre.',
          'Reste la chambre de celui qui s’absente un mois sur deux. Elle semble hors de cause, puisque personne n’y dort. Ouvrez-la quand même, avec son accord. L’insecte affamé quitte une pièce désertée pour la suivante, puis y revient au retour du dormeur. Un traitement des punaises de lit en colocation couvre donc l’inspection de **toutes** les chambres, même si une seule reçoit la neige carbonique. Prévoyez aussi le départ d’un occupant : son matelas ne devrait pas rester « pour le prochain » sans avoir été vérifié.',
        ],
      },
      {
        t: 'Aux Tourelles, un mur en commun avec la maison d’à côté',
        paras: [
          'On range vite les pavillons dans la case « sans voisins ». Lorsque deux maisons se touchent, le mur commun a pourtant ses faiblesses : un ancien passage de câble, une poutre qui traverse, un comble mal séparé. Le transfert d’une colonie par ce chemin n’est pas le scénario le plus courant, mais il explique parfois un retour que rien d’autre ne justifie. Signalez la mitoyenneté dès le devis.',
          'Parlez au voisin comme vous le feriez pour une gouttière. Dites ce que vous avez trouvé, dans quelle pièce, de quel côté. Il regardera la chambre qui jouxte la vôtre et vous répondra sous quelques jours. Si les deux maisons sont touchées, nous établissons deux devis et rapprochons les dates. Si la sienne est saine, le technicien renforcera simplement son travail le long de ce mur, à la vapeur, avant de passer aux chambres suivantes.',
          'Pensez enfin à ce qui circule par-dessus la clôture. On se prête un lit parapluie, une banquette de jardin, une caisse de linge d’enfant. Ces échanges font le charme d’une rue pavillonnaire et n’ont pas à cesser. Un coup de lampe avant de rentrer l’objet suffit, dans un sens comme dans l’autre. Le traitement des punaises de lit d’une maison revient toujours plus cher que trente secondes passées sur le pas de la porte.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Valenton : ce qui se passe entre votre appel et la fin des punaises de lit',
    intro: 'Prenons un exemple type : un homme seul dans un studio, un canapé-lit acheté à un particulier, des boutons depuis dix jours.',
    etapes: [
      { t: 'Il écrit en rentrant du travail', x: 'Deux photos, l’une du mécanisme du canapé, l’autre de son bras. La première nous intéresse davantage : elle montre des taches.' },
      { t: 'Il reçoit un prix et des consignes', x: 'Le tarif du studio, les dates possibles, la liste des choses à faire. Il transfère le tout à son propriétaire dans la soirée.' },
      { t: 'Il prépare sans vider', x: 'Une machine de draps, deux sacs de vêtements, une étagère dégagée. Le canapé reste ouvert, à l’endroit où il se trouve toujours.' },
      { t: 'Nous intervenons une première fois', x: 'Le mécanisme est traité au froid, puis les plinthes et l’étagère. Le technicien lui montre où les insectes s’étaient regroupés.' },
      { t: 'Nous revenons', x: 'De dix à quinze jours après, pour les larves écloses entre-temps. Il a tenu son carnet : deux piqûres la première semaine, aucune ensuite.' },
      { t: 'Il garde un œil dessus', x: 'Une fois par mois, il soulève l’assise. L’attestation est rangée avec le bail, la garantie court pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Faire traiter des punaises de lit à Valenton : les six preuves de sérieux à demander',
    intro: 'Une promesse orale ne vaut rien à minuit, quand l’insecte repasse. Demandez plutôt des preuves, simples et vérifiables.',
    criteres: [
      { t: 'La preuve par la question', x: 'Un exterminateur attentif vous interroge : combien de lits, quels essais déjà faits, quels voisins touchés. Ses questions valent un diagnostic.' },
      { t: 'La preuve par le chiffre', x: 'Tarif de départ affiché, **290 € TTC** pour un studio ou un T1, puis devis gratuit pour le reste. Vous savez avant d’ouvrir la porte.' },
      { t: 'La preuve par l’agenda', x: 'Deux rendez-vous notés dès la commande, à 10 ou 15 jours d’écart. Le week-end et le soir ne majorent pas notre prix.' },
      { t: 'La preuve par le certificat', x: 'Le Certibiocide atteste d’une formation à l’usage des biocides. Il doit pouvoir être présenté par celui qui traite.' },
      { t: 'La preuve par l’explication', x: 'Après la visite, vous devez savoir où se trouvait la colonie et pourquoi telle technique a été choisie dans telle pièce.' },
      { t: 'La preuve par l’engagement', x: 'Garantie d’un an et attestation. Demandez à lire un modèle avant de signer, la lecture prend une minute.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit avec des vêtements d’occasion ?', a: 'Oui, c’est possible si le vêtement a séjourné près d’un lit infesté, mais un lavage à 60 °C règle la question. Pour la laine, le cuir ou les pièces fragiles, comptez 72 heures au moins au congélateur à −20 °C, dans un sac fermé. Ouvrez le colis loin de la chambre et jetez aussitôt l’emballage.' },
    { q: 'Les piqûres reprennent après un traitement à Valenton : est-ce un échec ?', a: 'Pas nécessairement. Des œufs peuvent éclore entre les deux passages, et le second est prévu pour cela. Notez la date, la pièce et le nombre de marques, puis prévenez le technicien. Si le calme durait depuis plusieurs mois, cherchez plutôt un nouvel apport, comme un bagage ou un meuble, et demandez aux voisins s’ils sont concernés.' },
    { q: 'Qui paie le traitement dans une colocation ?', a: 'Le propriétaire doit fournir un logement exempt de nuisibles, en colocation comme dans une location classique. Prévenez-le d’une seule voix, par écrit, avec les photos de chaque chambre. N’avancez pas les frais sans son accord. S’il conteste, le 0806 706 806 vous informera sur vos droits et sur la suite à donner.' },
    { q: 'Un canapé en cuir peut-il abriter des punaises de lit ?', a: 'Oui. La surface lisse les gêne, pas les coutures, les accoudoirs ni la toile tendue sous le meuble. Basculez-le vers l’avant et éclairez les agrafes, puis le mécanisme s’il se déplie. N’appliquez aucun produit sur le cuir. Envoyez-nous une photo : le froid permet de traiter ce type de canapé sans le tacher.' },
    { q: 'Combien de temps surveiller ses lits après un long voyage ?', a: 'Un mois au minimum, avec un contrôle deux semaines après le retour et un autre à la fin du mois. C’est le temps qu’il faut environ à un œuf pour donner un adulte entre 21 et 27 °C. Regardez les coutures et les lattes de chaque lit. Au premier point noir, photographiez et ne changez pas de chambre.' },
    { q: 'Faut-il appeler en urgence dès la première piqûre ?', a: 'Non, prenez d’abord une demi-heure pour inspecter le lit et le canapé. Une piqûre seule peut venir d’un moustique. L’urgence commence quand vous trouvez un insecte ou des taches, surtout avec un bébé ou une personne fragile dans la chambre. Appelez alors sans attendre, ou envoyez une photo : nous répondons aussi le soir et le week-end.' },
  ],
}
export default plus
