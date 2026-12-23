import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77014',
  signes: {
    titre: 'Punaises de lit à Avon : lire les six traces comme on lit un sentier',
    intro: 'Aux portes de la forêt, chacun sait qu’un animal discret se devine à ses empreintes. La punaise de lit obéit à la même règle : vous verrez ses marques avant elle. Encore faut-il regarder au bon endroit.',
    items: [
      'Ovale, brun-roux, 5 à 7 mm, elle fuit la lampe sans jamais sauter ni voler. Dans un appartement des **Fougères**, ouvrez le caisson du lit et suivez l’arête des panneaux.',
      'De 1,5 à 4,5 mm selon l’âge, couleur paille. Elles restent près des adultes : sous le galon du matelas, dans le creux où une latte s’emboîte.',
      'Un millimètre, blanc nacré, posé debout ou couché dans une fente. Dans une maison du **vieux centre**, on soupçonne d’abord le parquet ; commencez pourtant par le dessous du sommier, plus proche du dormeur.',
      'Du sang digéré, séché en petites taches sombres. Sur une taie claire, elles ressemblent à des piqûres de stylo ; sur un mur, à une coulée miniature sous la tête de lit.',
      'Rouges, groupées ou dispersées, elles apparaissent après la nuit. En lisière, une puce, un moustique ou une autre bête peut être en cause : le lit tranchera.',
      'Un coin de sommier, une charnière de canapé, un dos de cadre où tout se mélange. Notez l’endroit, reposez doucement le matelas, prenez votre téléphone.',
    ],
  },
  chiffres: {
    titre: 'Logement et punaises de lit à Avon : dix repères tirés du recensement',
    intro: 'Près d’un ménage avonnais sur deux tient dans une seule personne, et plus de huit cents logements sont vides. Rien, dans ces nombres, ne mesure l’insecte. Ils aident pourtant à prévoir où une infestation passera inaperçue, et combien de temps.',
    lignes: [
      { i: 'Ménages d’une seule personne', v: '3 479, soit 49,7 %', x: 'Quand on dort seul, personne ne confirme ni ne contredit. Le drap clair devient le meilleur témoin.' },
      { i: 'Logements vacants', v: '832, contre 602 en 2012', x: 'Volets clos ne veut pas dire chambre saine : un adulte patiente plusieurs mois sans repas.' },
      { i: 'Appartements', v: '6 205, soit 77,2 %', x: 'Un mur, un plafond, un plancher partagés. L’enquête commence chez vous et se termine parfois sur le palier.' },
      { i: 'Logements achevés de 1946 à 1970', v: '2 654, soit 39,1 %', x: 'La première famille de bâtiments de la ville : gaines d’origine, plinthes en bois, cages d’escalier partagées.' },
      { i: 'Trois-pièces', v: '2 003, soit 28,8 %', x: 'Une chambre pour dormir, une autre pour le bureau et l’invité : la seconde se contrôle toujours.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,4 ans', x: 'Assez pour accumuler, trop pour se souvenir de l’état du lit fourni : gardez une photo de l’arrivée.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '17,3 ans', x: 'Les têtes de lit y sont fixées depuis longtemps ; l’espace derrière elles n’a peut-être jamais été vu.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 124, soit 8,2 %', x: 'Des peaux qui marquent peu et des visites d’aidants : leur regard donne l’alerte avant celui de l’occupant.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 établissements, 92 chambres', x: 'Des nuits courtes, des bagages venus de partout : la chambre se vérifie entre deux clés rendues.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '976, soit 14,0 %', x: 'Le contrôle du premier soir évite de chercher, un an après, d’où l’insecte est venu.' },
    ],
    note: 'Chiffres de l’Insee : recensement de 2023, hôtellerie au 1er janvier 2026. Ils servent ici de carte du terrain, jamais de comptage des punaises. Les données de santé publique, avec leurs sources, sont dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Votre logement avonnais face aux punaises de lit : cachettes, méthode, préparation',
    intro: 'De la Butte Montceau à Valvins, un même traitement ne convient pas à tous les murs. Six profils, et pour chacun l’essentiel en une ligne.',
    lignes: [
      { l: 'Appartement des Fougères ou de Changis', risque: 'Caisson de lit, plinthe en bois, passage de tuyaux', methode: 'Vapeur sur les plinthes, froid sur la literie, voisins contrôlés', preparer: 'Relever l’étage et le côté du mur où l’on trouve des traces' },
      { l: 'Studio d’étudiant, à deux pas de Fontainebleau', risque: 'Clic-clac, sac de cours, chaise à vêtements', methode: '**Cryogénie** sur le couchage et le sac', preparer: 'Vider la chaise, laver son contenu à 60 °C' },
      { l: 'Appartement resté vide entre deux locataires', risque: 'Fissures de la chambre, placard intégré, prises', methode: 'Inspection, puis vapeur dans les fentes si des traces existent', preparer: 'Rétablir le courant et nous confier un moyen d’entrer' },
      { l: 'Maison du vieux centre, planchers d’origine', risque: 'Lames, plinthes moulurées, lit de famille', methode: '**Vapeur sèche** au plancher, neige carbonique sur les matelas', preparer: 'Dégager le tour des lits sans déplacer les gros meubles' },
      { l: 'Maison de Valvins avec chambre louée', risque: 'Tête de lit, banquette, couvre-lit', methode: 'Froid sur les textiles, sans odeur résiduelle', preparer: 'Suspendre les réservations, noter la dernière nuitée' },
      { l: 'Appartement d’une personne âgée', risque: 'Sommier tapissier, fauteuil de repos, descente de lit', methode: 'Froid et vapeur, visite à un rythme tranquille', preparer: 'Prévoir un proche et garder les médicaments hors de la pièce traitée' },
    ],
    fin: 'Vous hésitez entre deux profils ? Racontez-nous simplement où l’on dort et où l’on se gratte. Le devis reste gratuit, et vous pouvez comparer les facteurs de prix sur la page [tarifs du traitement des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Entre forêt et ligne R : le guide d’Avon pour repérer, contenir et traiter les punaises de lit',
    intro: 'Sept chapitres courts, écrits pour des gens qui vivent seuls, louent, randonnent, vieillissent ou reçoivent à Avon. Les situations décrites sont des exemples types.',
    blocs: [
      {
        t: 'Près d’un foyer sur deux n’a qu’un dormeur : devenir son propre témoin',
        paras: [
          'Avon recense 3 479 ménages d’une personne sur 6 993. Vivre seul simplifie la vaisselle et complique le diagnostic. À deux, on compare ses bras ; seul, on invente des explications. Le nouveau savon, la chaleur, un aliment. Des semaines passent ainsi, et une femelle pond de 200 à 500 œufs au cours de sa vie. **Le temps joue contre vous, l’incertitude aussi.**',
          'Fabriquez-vous donc une preuve. Mettez un drap blanc uni, éloignez le lit du mur et dormez du côté où vous ne dormez jamais. Si des points sombres apparaissent près de votre nouvelle place, l’indice est sérieux. Contrôlez aussi l’autre moitié du matelas, celle qui ne sert à rien : elle est tranquille, à l’ombre, et personne ne la regarde. Même remarque pour la seconde taie, celle que l’on ne change que par principe.',
          'Ensuite, parlez-en à quelqu’un. À un voisin, à un collègue, à nous. Une image placée sous d’autres yeux calme l’imagination ou confirme le problème ; dans les deux cas, vous avancez. L’Anses rappelle que l’insecte ne transmet pas de maladie connue ; il dérange le sommeil et l’humeur, ce qui est déjà bien assez. Notre page sur [les taches noires dans les draps](/blog/taches-noires-draps-punaises-de-lit) aide à interpréter vos clichés.',
        ],
      },
      {
        t: 'Randonneurs, grimpeurs, bivouaqueurs : ce que la forêt ne vous fait pas risquer',
        paras: [
          'Une bonne nouvelle pour commencer : le massif de Fontainebleau n’abrite pas de punaises de lit. Elles vivent près de dormeurs réguliers, pas dans la bruyère. L’insecte en bouclier trouvé sur un sac après une balade est une punaise des bois, attirée par les plantes ; elle entre par hasard et votre lit ne l’intéresse pas. L’article sur les [punaises des bois dans la maison](/blog/punaises-des-bois-maison) vous montre la différence.',
          'Le risque réel se situe **au bout du sentier, là où l’on dort à plusieurs**. Refuge, dortoir de gîte, chambre d’étape. Le duvet passe d’une couchette à l’autre, le sac sert d’oreiller, les affaires sèchent en tas commun. À votre retour à Avon, tout cela finit d’ordinaire sur le lit, parce que c’est la seule grande surface disponible.',
          'Changez seulement cette dernière étape. Étalez le matériel dans la salle de bains. Lavez le sac à viande et les vêtements à 60 °C, isolez le duvet en sac fermé s’il ne supporte pas la machine, regardez les sangles et le dos rembourré du sac à dos sous un éclairage rasant. Le matelas de sol, lisse, se vérifie en deux tours ; la tente, montée dehors loin de tout dormeur habituel, vient en dernier. Si vous repérez une trace, une photo prise sur place vous évitera de vider le placard d’équipement pour rien.',
        ],
      },
      {
        t: 'Remettre en location après des mois de silence : l’inspection avant le coup de peinture',
        paras: [
          'Sur 8 040 logements avonnais, 832 sont vacants. Succession en cours, travaux, bailleur éloigné : les raisons ne manquent pas. Quand vient le moment de relouer, on pense chaudière et papier peint. Ajoutez une ligne à la liste. Une punaise adulte peut jeûner plusieurs mois, et la peinture fraîche ne la déloge pas d’une fissure ; elle rend seulement **les anciennes taches invisibles**.',
          'L’ordre logique est donc : inspecter, traiter s’il le faut, peindre ensuite. Un traitement des punaises de lit réalisé dans un logement vide se fait sans lit à écarter ni placard à trier, ce serait dommage de s’en priver. Regardez l’emplacement probable du lit, celui que trahissent des marques au sol ou une prise à hauteur de chevet. Ouvrez les placards intégrés. Examinez le dos des plinthes déjà décollées. Un appartement nu se lit en peu de temps : il n’aura jamais été aussi facile à contrôler. Profitez-en aussi pour regarder le dessous d’un éventuel meuble laissé sur place, car un lit abandonné par l’ancien occupant mérite plus de méfiance qu’un mur.',
          'Si l’inspection laisse un doute, une détection canine peut être organisée sur devis. En cas de traitement, vous recevez une attestation datée que vous joindrez au dossier du futur locataire. Rappelons que la loi du 6 juillet 1989 demande au propriétaire de fournir un logement exempt de nuisibles : mieux vaut y penser avant la remise des clés qu’après la première nuit blanche.',
        ],
      },
      {
        t: 'Immeubles d’après-guerre : mettre les punaises à l’ordre du jour sans dramatiser',
        paras: [
          'Deux résidences principales sur cinq, ou presque, datent ici des années 1946 à 1970. Leurs habitants se croisent dans l’escalier, se connaissent de vue, évitent les sujets gênants. Un copropriétaire qui découvre des punaises se tait donc jusqu’à la prochaine assemblée, puis hésite encore. Or chaque étage gagné par l’insecte ajoute un logement au devis. Un traitement des punaises de lit limité à une chambre reste une petite affaire privée ; étendu à une colonne, il occupe tout l’ordre du jour.',
          'Écrivez au syndic le jour de la découverte, avec trois éléments : **votre porte, la pièce, le mur**. Demandez que les occupants d’au-dessus, d’au-dessous et de la porte d’à côté soient interrogés. Une phrase neutre fonctionne bien : « Une présence de punaises de lit a été signalée dans l’immeuble, merci de regarder vos literies avant vendredi. » Elle informe, elle n’accuse personne.',
          'Gardez une trace de chaque échange, même bref. Si l’affaire traîne, une chronologie de quelques lignes, avec les dates et les étages, aidera le syndic à convaincre les hésitants. Les parties communes jouent un rôle plus modeste qu’on ne le croit. Une cage d’escalier n’a pas de dormeur. Elle devient un problème le jour où quelqu’un y dépose un matelas « à donner ». Demandez son retrait emballé, et rappelez qu’un encombrant infesté ne se laisse pas dans le hall. Pour les bailleurs et les gestionnaires, nous organisons des visites groupées, présentées sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Une vie sur deux communes : l’étudiant d’Avon qui dort parfois en face',
        paras: [
          'Avon et Fontainebleau partagent une gare, des bus et une jeunesse qui passe d’un studio à l’autre. Un soir on révise ici, le lendemain on s’endort là-bas. Quand un premier logement est touché, le second l’est peut-être déjà. **Traiter une seule adresse revient alors à écoper une barque percée** : l’insecte refait le trajet dans l’autre sens, au fond d’un sac de vêtements.',
          'Pas besoin d’un grand interrogatoire. Chacun note les nuits passées ailleurs depuis un mois et contrôle son propre lit, sommier compris. Si deux studios présentent des traces, demandez un passage coordonné. Un studio ou un T1 commence à 290 € TTC, deux passages compris ; annoncez les deux adresses dès le premier message afin que le planning les rapproche.',
          'Pour le budget, regardez d’abord qui doit agir. Si vous êtes locataire, un écrit au propriétaire précède la facture. Le mobilier fourni fait partie des éléments à signaler : clic-clac, matelas, rideaux. Envoyez les clichés sans attendre et gardez une copie datée. Si vous partagez l’appartement, prévenez les autres occupants avant d’écrire : un seul courrier, signé de tous, avance mieux que trois versions différentes. En résidence sociale, l’article sur le [logement social et les punaises](/blog/punaises-de-lit-hlm-logement-social) donne des repères sur les visites groupées.',
        ],
      },
      {
        t: 'Dormir ailleurs, revenir chez soi : les deux minutes qui protègent la chambre',
        paras: [
          'L’Anses range les voyages parmi les facteurs de risque. Quand on vit à Avon, cela commence sur le quai de la ligne R avec une valise à roulettes. Dans la chambre d’hôtel, laissez-la debout dans l’entrée le temps de soulever un coin du drap et d’éclairer la tête de lit. Rien de suspect ? Posez-la sur le porte-bagages, **jamais au pied du matelas**.',
          'Pendant le séjour, rangez le linge porté dans un sac fermé et refermez la valise le soir. Si une trace apparaît la dernière nuit, prévenez la réception, photographiez, demandez une autre chambre qui ne soit pas mitoyenne. Vous n’êtes pas en train de faire un scandale : vous rendez service au voyageur suivant, et peut-être à l’établissement.',
          'De retour, tout s’ouvre sur du carrelage. Ce qui se lave part à 60 °C, y compris les vêtements restés propres au fond. La coque se vérifie le long de la fermeture éclair et sous la doublure. Placez ensuite la valise hors de la chambre, pas sous le lit. Marquez dans votre agenda un contrôle de la literie quinze jours après le retour : c’est le délai d’éclosion le plus long d’un œuf qui aurait fait le voyage. Que faire quand on a déjà été piqué sur place ? La réponse est dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Aides à domicile et aidants : protéger la personne, et la tournée',
        paras: [
          'Avec 1 124 habitants de 80 ans et plus, Avon connaît bien les allées et venues de ceux qui aident : ménage, toilette, repas. Ces professionnels passent d’un logement à l’autre dans la même journée. Ils sont bien placés pour voir le premier signe et **bien placés aussi pour s’inquiéter d’en transporter un**. Une consigne claire rassure tout le monde.',
          'Dans un logement où l’on soupçonne des punaises, le manteau et le sac restent accrochés dans l’entrée ou posés dans la baignoire. On ne s’assoit pas sur le lit. Le linge à laver sort de la chambre dans un sac noué et va directement à la machine, à 60 °C. Ces gestes ne demandent ni combinaison ni produit, et ils aident à poursuivre les visites en attendant le traitement.',
          'La famille, de son côté, choisit un interlocuteur unique. C’est lui qui reçoit le devis, ouvre la porte et transmet l’attestation. Demandez à la personne ce qu’elle souhaite garder près d’elle pendant la visite : une photo encadrée, un transistor, sa canne. Le traitement des punaises de lit se passe mieux quand la chambre ressemble encore à la sienne une fois le technicien parti.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Avon : six étapes pour un trois-pièces de la Butte Montceau',
    intro: 'Situation type : une femme seule, un T3 au deuxième étage, une chambre touchée et un bureau où sa nièce a dormi le mois précédent.',
    etapes: [
      { t: 'Un mardi, la première image', x: 'Trois points noirs et un insecte sous le galon. Elle nous envoie la photo ; nous confirmons l’espèce et demandons si une autre pièce a servi de chambre récemment.' },
      { t: 'L’accord sur le prix', x: 'Le devis mentionne deux pièces, chambre et bureau, et les deux passages. Rien ne démarre tant qu’elle n’a pas répondu oui.' },
      { t: 'Le message aux voisins', x: 'Le syndic prévient les appartements du dessus et du dessous. Un seul coup d’œil dans leur literie, parfois, suffit à écarter l’hypothèse d’un passage par la gaine.' },
      { t: 'La première visite', x: 'Neige carbonique sur le matelas, le sommier et la banquette du bureau ; vapeur le long des plinthes. Le technicien montre le foyer et referme les meubles.' },
      { t: 'L’entre-deux', x: 'Dix à quinze jours pendant lesquels elle dort dans son lit et photographie le drap. Une piqûre isolée reste possible : des larves ont pu éclore. Le second passage est fait pour cela.' },
      { t: 'Le retour à la normale', x: 'Attestation reçue, housse claire sur le matelas, nièce de nouveau invitée. Pendant un an, une trace dans l’une des deux pièces nous ferait revenir.' },
    ],
  },
  choisir: {
    titre: 'Avant de signer un traitement contre les punaises de lit à Avon : six questions qui éclairent',
    intro: 'Une bonne réponse est courte, précise et tient sur un document. Posez ces questions telles quelles à la société de désinsectisation de votre choix.',
    criteres: [
      { t: '« Quel montant, pour quelles pièces ? »', x: 'Chez nous, dès **290 € TTC** pour un studio ou un T1. Au-delà, un devis gratuit énumère les pièces : vous savez où commence et où s’arrête la prestation.' },
      { t: '« Quand revenez-vous ? »', x: 'La réponse attendue : dix à quinze jours après, sans supplément. Ce délai correspond à l’éclosion des œufs, pas à une commodité de planning.' },
      { t: '« Qui vient, avec quelle certification ? »', x: 'Un technicien titulaire du **Certibiocide** peut appliquer un insecticide professionnel, et surtout vous dire quand s’en passer.' },
      { t: '« Pourquoi cette méthode chez moi ? »', x: 'Parquet, bébé, personne fragile, colonie ancienne : l’exterminateur doit partir de vos réponses. La [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) et le froid ont chacun leur terrain.' },
      { t: '« Que dois-je préparer, exactement ? »', x: 'Une consigne écrite, réalisable par une personne seule. Si déplacer un meuble vous est impossible, dites-le avant : cela se prévoit.' },
      { t: '« Que reste-t-il après votre départ ? »', x: 'Une attestation datée, une garantie d’un an sur les pièces traitées, un numéro qui répond. Un bailleur ou un syndic vous les réclamera.' },
    ],
  },
  faq: [
    { q: 'La forêt de Fontainebleau peut-elle amener des punaises de lit dans mon appartement ?', a: 'Non. La punaise de lit vit près des dormeurs, à l’intérieur, et ne colonise ni les arbres ni les fougères. Les insectes verts ou bruns en forme de bouclier qui entrent par la fenêtre sont d’autres espèces. Après une randonnée, le seul matériel à surveiller est celui qui a passé la nuit dans un refuge, un gîte ou un dortoir.' },
    { q: 'Je suis seul à être piqué et je ne trouve rien : faut-il traiter quand même ?', a: 'Pas avant d’avoir un indice. Un traitement sans preuve risque de viser la mauvaise pièce ou le mauvais insecte. Dormez sur un drap blanc, photographiez-le chaque matin et inspectez sommier, tête de lit et canapé. Si le doute dure, une détection canine sur devis peut localiser une activité invisible à l’œil.' },
    { q: 'Mon duvet de randonnée ne passe pas en machine : comment le contrôler ?', a: 'Au retour d’un dortoir, étalez-le sur un drap clair, dans la salle de bains, et suivez chaque couture avec une lampe, sans oublier la capuche et la fermeture. Un congélateur réglé à −20 °C convient s’il y tient : comptez 72 heures au moins. Dans l’intervalle, gardez-le en sac fermé, loin de la chambre et des autres affaires.' },
    { q: 'Peut-on faire inspecter un logement vide à Avon sans se déplacer ?', a: 'Oui, si une personne de confiance ouvre au technicien : gardien, agence, voisin. Il faut du courant pour éclairer et pour la vapeur. Nous vous disons ce qui a été constaté et, en cas de traitement, vous recevez une attestation datée. Prévoyez ce contrôle avant les travaux de peinture, qui effacent les taches laissées par les insectes.' },
    { q: 'Faut-il prévenir l’aide à domicile de la présence de punaises de lit ?', a: 'Oui, avant sa prochaine venue, et son employeur aussi. Elle pourra laisser manteau et sac hors de la chambre, éviter de s’asseoir sur le lit et manipuler le linge en sac noué avant lavage à 60 °C. Donnez-lui la date des deux passages, puis montrez-lui l’attestation : savoir où en est le traitement l’aidera à travailler sereinement.' },
    { q: 'Que faire en urgence si l’on découvre des punaises la veille d’un départ ?', a: 'Reportez les bagages, pas forcément le voyage. Préparez la valise hors de la chambre, avec du linge lavé à 60 °C et sorti directement de la machine. Envoyez-nous une photo avant de partir : nous intervenons 7j/7, sans majoration le soir ni le week-end, et la visite peut être fixée pour votre retour.' },
  ],
}
export default plus
