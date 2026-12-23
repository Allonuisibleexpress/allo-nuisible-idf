import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94002',
  signes: {
    titre: 'Punaises de lit à Alfortville : six traces à comparer avec votre chambre',
    intro: 'Pas besoin de matériel : un rouleau de ruban adhésif transparent et le flash du téléphone suffisent. Collez ce que vous trouvez sur une feuille blanche, écrivez l’endroit à côté, et comparez.',
    items: [
      'Plate, ovale, de 5 à 7 mm. Dans un trois-pièces alfortvillais, regardez d’abord les **vis des pieds de lit**, puis le bourrelet du matelas du côté où l’on pose la tête.',
      'La punaise jeune a la même silhouette, en miniature et presque translucide. Après un repas, un point rouge se voit au milieu de son corps.',
      'Blanc nacré, à peine plus gros qu’un grain de sel. Ils tapissent le dessous d’un **cache-radiateur** ou l’arrière d’une plinthe en plastique, à deux pas de l’oreiller.',
      'Passez le ruban sur la tache : la suie vient avec, la déjection de punaise reste dans la fibre. Le test prend dix secondes et évite bien des frayeurs.',
      'Rouges, en relief, avec une envie de gratter plus forte le matin. Entourez-les au stylo : vous saurez le lendemain si de **nouvelles** sont apparues.',
      'Coques, taches et insectes vivants dans le même recoin. À ce stade, décalez le lit du mur mitoyen, sans le sortir de la pièce, et prévenez votre propriétaire sans attendre, par message daté.',
    ],
  },
  chiffres: {
    titre: 'Alfortville, chiffres en main : baux longs, personnes seules et terrain des punaises de lit',
    intro: 'Derrière chaque ligne, une manière d’habiter, donc une manière d’être prévenu, aidé et traité. Les pourcentages sont ceux de l’Insee ; les commentaires viennent de notre métier.',
    lignes: [
      { i: 'Locataires', v: '14 555, soit 66,4 %', x: 'Deux ménages sur trois ont un propriétaire à avertir. Le premier message, daté, compte autant que le premier traitement.' },
      { i: 'Logements HLM loués vides', v: '8 331, soit 38,0 %', x: 'Un gestionnaire reçoit des demandes de toutes sortes : la vôtre, avec étage, date et photos, sera comprise plus vite qu’une plainte vague.' },
      { i: 'Ancienneté dans ces HLM', v: '15,1 ans en moyenne', x: 'On connaît ses voisins depuis longtemps. C’est un atout pour s’alerter d’une porte à l’autre.' },
      { i: 'Personnes seules', v: '10 310 ménages, contre 7 935 en 2012', x: 'Porter un sommier ou déplacer une armoire se fait à deux : dites-nous si vous serez seul pour préparer, nous adapterons la liste.' },
      { i: 'Hommes seuls', v: '4 807, soit 21,8 % des ménages', x: 'Un logement modeste, un lit, un canapé : la recherche est courte quand l’alerte est donnée tôt.' },
      { i: 'Deux-pièces', v: '6 166, soit 28,1 %', x: 'Le salon y devient chambre dès qu’un proche arrive. Les deux pièces sont donc inspectées ensemble.' },
      { i: 'Autres logements', v: '1 007, contre 517 en 2012', x: 'Chambres, foyers, logements atypiques : le couchage y est imposé, et l’occupant n’en connaît pas le passé.' },
      { i: 'Logements bâtis depuis 1991', v: '3 990 jusqu’en 2005, puis 3 947 jusqu’en 2020', x: 'Une part importante du parc a moins de quarante ans : cloisons en plaques, passages de câbles, plinthes clipsées. Peu de bois ancien, mais des vides techniques à éclairer.' },
      { i: 'Hôtel', v: '1 établissement de 187 chambres', x: 'Un seul hôtel, mais de grande taille. Clients et salariés gagnent à connaître les signes avant d’y poser un sac, où que se trouve l’établissement.' },
    ],
    note: 'Lecture des sources : Insee, recensement de 2023, et 1er janvier 2026 pour l’hôtel. Aucun de ces nombres ne dit combien de logements sont infestés à Alfortville. Pour les études menées à l’échelle du pays, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Alfortvillais, à quoi ressemble votre logement ? Le traitement des punaises de lit qui lui correspond',
    intro: 'De la petite maison de brique au grand immeuble, la technique suit le support : mousse, bois, plâtre ou plastique. Six cas, six réponses.',
    lignes: [
      { l: 'Maison de brique autour d’une cour', risque: 'Mur mitoyen, chambre étroite, remise partagée', methode: '**Vapeur** au ras des murs, froid sur la literie', preparer: 'Avertir le voisin de cour et vider le dessous du lit' },
      { l: 'Trois-pièces HLM au Grand Ensemble', risque: 'Chambres dos à dos avec l’appartement d’à côté', methode: 'Protocole **mixte**, plinthes et gaines comprises', preparer: 'Transmettre au bailleur le numéro de porte et l’étage' },
      { l: 'Deux-pièces récent au confluent', risque: 'Canapé d’angle, tête de lit posée, plinthes clipsées', methode: 'Cryogénie sur les tissus, contrôle derrière les clips', preparer: 'Garder les cartons fermés et hors de la chambre' },
      { l: 'Chambre meublée ou foyer', risque: 'Sommier fourni, casier, rideau partagé', methode: 'Froid et vapeur, même jour que la chambre voisine', preparer: 'Demander l’accord du gestionnaire et étiqueter ses sacs' },
      { l: 'Maison ancienne de l’île Saint-Pierre', risque: 'Planches disjointes, escalier, volets intérieurs', methode: 'Vapeur sèche lente, insecticide dans les fissures profondes', preparer: 'Repousser les meubles de vingt centimètres' },
      { l: 'Pavillon près du Port-à-l’Anglais', risque: 'Canapé-lit, chambre d’enfants, garage', methode: 'Traitement des couchages et vérification du reste', preparer: 'Laisser au garage ce qui s’y trouve déjà, sans rien ajouter' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Une photo de la pièce vue depuis la porte nous renseigne mieux qu’une surface en mètres carrés. Studio ou T1 : dès 290 € TTC, avec deux passages compris ; ailleurs, devis gratuit. Voir aussi [ce que comprend le prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Entre deux fleuves, sept conseils alfortvillais pour garder les punaises de lit dehors',
    intro: 'Des valises de l’été au matelas livré par camion, de la cour commune au budget du mois : ce guide part de situations ordinaires et dit où mettre son énergie, et où ne pas la gaspiller.',
    blocs: [
      {
        t: 'Retour du pays : deux valises de trente kilos et des cadeaux',
        paras: [
          'Un mois dans la maison familiale, des matelas sortis au salon, des cousins qui dorment à quatre par pièce. Puis le retour, avec des valises pleines de tissus, d’épices et de souvenirs. Les bagages ont vécu plusieurs semaines **ouverts, au sol, près des dormeurs**. C’est cette durée qui compte, bien plus que l’avion ou le bus.',
          'Préparez le retour avant le départ. Laissez dans l’entrée deux grands sacs neufs et un rouleau d’adhésif. En rentrant, fatigués ou non, videz les valises dans ces sacs, sur le carrelage. Ce qui se lave part à 60 °C par petites tournées ; ce qui ne se lave pas reste fermé jusqu’à ce que vous l’ayez regardé pièce par pièce, à la lumière du jour.',
          'Les couvertures et les coussins offerts méritent un soin particulier. Dépliez-les au-dessus de la baignoire, suivez la couture avec l’ongle, puis passez-les au chaud. La valise vide, elle, se couche dans la baignoire : poches, doublure, logement des roues. Une fois propre, rangez-la en hauteur. Et si un cousin repart avec vos anciennes valises, vérifiez-les aussi avant de les lui confier. Nos conseils sur les [transports](/blog/punaises-de-lit-transports-en-commun) complètent cette routine.',
        ],
      },
      {
        t: 'Le matelas neuf est livré : ne ruinez pas son arrivée',
        paras: [
          'On met de grands espoirs dans ce rectangle blanc. Pourtant, un matelas neuf posé sur un sommier habité sera occupé dès la première semaine. Le traitement des punaises de lit passe avant la commande : on traite, on contrôle, **puis** on change de literie, si elle en a encore besoin. Acheter d’abord, c’est payer deux fois. Et si le devis arrive à la même période que les soldes, laissez passer la promotion : une bonne affaire infestée en quinze jours n’en est plus une.',
          'Le jour de la livraison, posez deux questions au transporteur. Le camion reprend-il d’anciens matelas pendant la même tournée ? Si oui, sont-ils séparés et emballés ? Refusez un colis dont le plastique est déchiré. Ouvrez-le dans la chambre, pas dans le hall, et inspectez les quatre poignées avant de jeter l’emballage. Un second regard aux coutures, une semaine plus tard, confirmera que tout va bien.',
          'Quant à l’ancien, ne le descendez jamais nu dans l’ascenseur. Enveloppez-le de film dans la pièce, écrivez « punaises » en grand, et respectez le jour de collecte de votre rue. Un matelas récent peut aussi être conservé : le froid traite la mousse en surface et dans les plis. Notre page [housse anti-punaises](/blog/housse-anti-punaises-de-lit) explique comment protéger ensuite celui que vous gardez.',
        ],
      },
      {
        t: 'Trois semaines sans dormir : prendre soin de soi aussi',
        paras: [
          'On parle d’insectes, rarement de fatigue. Se réveiller à trois heures pour inspecter les draps, sursauter au moindre frôlement, éviter d’inviter, laver trois fois le même pull : ces réactions sont courantes et n’ont rien de ridicule. La punaise de lit ne transmet pas de maladie connue, l’Anses le rappelle. Les nuits hachées, elles, pèsent bel et bien.',
          'Donnez une limite à la surveillance, sinon elle prendra toute la place. Une inspection le matin, cinq minutes, puis plus rien jusqu’au lendemain. Notez le résultat sur un papier plutôt que dans votre tête. Gardez **le même lit**, avec des draps clairs, et dites-vous que votre présence rend le traitement plus efficace, car elle maintient la colonie au même endroit. Si vous partagez la chambre, répartissez les rôles : l’un regarde, l’autre note, et l’on change la semaine suivante.',
          'Parlez-en à quelqu’un : un collègue, un voisin, votre médecin si l’angoisse s’installe ou si les boutons s’infectent. Et gardez une échéance en vue. Entre la première et la deuxième visite, il s’écoule dix à quinze jours ; savoir quand cela finit aide à tenir. En cas d’épuisement, dites-le au téléphone, nous en tenons compte pour fixer la date, comme pour toute **urgence**.',
        ],
      },
      {
        t: 'La cour commune : poussettes, remise et corde à linge',
        paras: [
          'Dans les anciennes cités ouvrières, on partage un porche, un robinet, parfois une remise. Ces lieux n’attirent pas les punaises, faute de dormeur. Ils servent en revanche de **salle d’attente** aux objets : un matelas d’enfant devenu trop petit, un pouf mouillé, une poussette repliée avec sa couverture au fond.',
          'Fixez une règle de voisinage en une phrase : rien de rembourré dans la remise. Un vélo, un étendoir en métal, une table en plastique, oui. Un coussin de palette, non. Affichez-la près du compteur d’eau, là où tout le monde passe un jour ou l’autre. Pour les objets que personne ne réclame, laissez une étiquette avec une date, puis appelez le service de collecte. C’est moins gênant que d’accuser quelqu’un, et cela règle aussi le sort des vélos crevés.',
          'Côté linge, sécher dans la cour ne pose pas de souci : les draps mouillés n’intéressent pas l’insecte. Rentrez-les simplement avant la nuit, dans un panier rigide. Et si l’une des maisons doit être traitée, prévenez les autres une semaine avant. Le technicien pourra jeter un œil au mur commun des deux côtés, ce qui vaut mieux qu’une réparation après coup.',
        ],
      },
      {
        t: 'Aider le voisin qui n’ose pas',
        paras: [
          'Vous le croisez dans l’escalier, les bras couverts de marques. Il dit que ce sont les moustiques. Peut-être craint-il d’être jugé, peut-être ne sait-il pas comment écrire au bailleur, peut-être pense-t-il devoir payer. Un voisin qui se tait n’est pas un voisin négligent ; c’est quelqu’un à qui il manque une information, ou un peu de courage pour ouvrir sa porte.',
          'Commencez par la bonne nouvelle : s’il est locataire, la loi met le traitement du côté du propriétaire. Proposez ensuite une aide pratique, prendre la photo, traduire un courrier, téléphoner à deux. Le numéro d’Info logement indigne, 0806 706 806, répond aux questions. Évitez de promettre à sa place et de répandre la nouvelle dans l’immeuble.',
          'Si vous l’aidez à porter ou à ranger, protégez-vous sans théâtre. Une tenue simple, lavée en rentrant, des sacs qui restent chez lui, et **aucun prêt de couverture** dans un sens ni dans l’autre. Vous aurez rendu service à tout l’étage, y compris à vous-même, puisque son mur est aussi le vôtre. Pour le logement social en particulier, notre article [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social) détaille les démarches.',
        ],
      },
      {
        t: 'Où mettre son argent, où le garder',
        paras: [
          'Quand on se gratte, on achète. Bombes, poudres, ultrasons, lampes, housses par trois : le panier monte et la colonie reste. D’après l’Anses, un foyer confronté aux punaises dépense en moyenne 866 euros par an. Une partie de cette somme peut partir dans des essais qui retardent la vraie réponse, sans parler des matelas jetés trop vite et des nuits passées ailleurs.',
          'Trois achats sont utiles et modestes : des sacs qui ferment bien, une **housse intégrale à fermeture** pour le matelas, un drap clair. Le reste dépend du diagnostic. Méfiez-vous surtout des produits puissants vendus sans mode d’emploi en français, dont certains sont interdits ; le [Sniper 1000](/blog/insecticide-interdit-sniper-1000-danger) en est l’exemple le plus connu.',
          'Demandez le devis **avant** de courir les magasins. Il est gratuit, il se fait sur photo, et il vous dira peut-être que votre insecte n’est pas une punaise. Une carcasse de coléoptère des tapis ou un psoque égaré ont déjà fait dépenser bien des billets pour rien. Locataire, envoyez-le au propriétaire avec votre signalement : un montant écrit accélère les décisions. Un traitement des punaises de lit commandé tôt porte sur une pièce ; le même, trois mois plus tard, concerne tout le logement.',
        ],
      },
      {
        t: 'Dormir à l’hôtel ou y travailler : quatre points à regarder',
        paras: [
          'Alfortville possède un hôtel de 187 chambres, et ses habitants en connaissent bien d’autres, comme clients ou comme salariés. Le contrôle est le même des deux côtés du comptoir. Un, le coin du matelas sous la tête. Deux, l’arrière du panneau de lit. Trois, le repose-bagages et ses sangles. Quatre, la **couture du fauteuil**.',
          'Client, faites-le avant d’ouvrir votre sac, puis laissez celui-ci dans la salle de bains. Un point noir ? Descendez à la réception, montrez la photo, demandez une chambre éloignée et non celle d’à côté. Un bon établissement vous en saura gré. Gardez la preuve de votre passage si vous devez faire laver vos affaires.',
          'Salarié de l’entretien, vous voyez des dizaines de lits par semaine. Changez-vous sur place quand c’est possible, gardez la tenue dans un sac noué et ne posez pas votre veste sur les chariots de linge. Signalez ce que vous remarquez : c’est un réflexe professionnel, pas une plainte. Le numéro de chambre et une photo suffisent, votre responsable fera le reste. Notre dossier [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) convient aux deux.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un F3 locatif d’Alfortville, exemple type : qui fait quoi, et quand',
    intro: 'Situation type : une mère et ses deux enfants, quatrième étage, un canapé-lit au salon et une chambre partagée. Trois acteurs interviennent : la locataire, le bailleur et nous.',
    etapes: [
      { t: 'La locataire signale', x: 'Un message daté au bailleur, avec deux photos et le numéro d’appartement. Elle nous envoie les mêmes images pour confirmer l’espèce.' },
      { t: 'Le bailleur décide', x: 'Il reçoit un devis écrit et gratuit. Les voisins de chambre sont prévenus en même temps par un mot sans nom ni étage.' },
      { t: 'La famille prépare', x: 'Machines à 60 °C, sacs fermés, dessous de lit libéré. Les enfants choisissent deux peluches, les autres partent au congélateur par petits lots.' },
      { t: 'Nous traitons', x: 'Le convertible s’ouvre et passe au froid, les plinthes à la vapeur. Dans les fentes du mur mitoyen, l’insecticide forme une barrière discrète, hors de portée des enfants.' },
      { t: 'Nous repassons', x: 'La deuxième date, fixée dès le début, tombe dix à quinze jours après. Les larves écloses sont recherchées à la lampe, dans les mêmes fentes et sur les mêmes coutures qu’au premier rendez-vous.' },
      { t: 'Chacun garde sa copie', x: 'Attestation pour le bailleur, attestation pour la locataire. Si un signe revient dans une pièce traitée pendant l’année, elle nous appelle.' },
    ],
  },
  choisir: {
    titre: 'Alfortville : à quelle entreprise confier ses punaises de lit ? Six questions, posées au téléphone',
    intro: 'Mettez le haut-parleur et prenez des notes. Une société de désinsectisation qui connaît son travail répond à ces six points sans vous faire patienter.',
    criteres: [
      { t: '« Combien, tout compris ? »', x: 'Le prix d’un traitement des punaises de lit se donne clairement, puis s’écrit. Pour un studio ou un T1 : **290 € TTC** chez nous, le samedi comme le mardi.' },
      { t: '« Et si je suis locataire ? »', x: 'L’interlocuteur doit savoir établir un devis au nom du bailleur et expliquer à qui revient la facture.' },
      { t: '« Que mettez-vous sur le lit ? »', x: 'Une réponse claire distingue le couchage, traité au froid ou à la vapeur, et les fentes, où l’insecticide peut avoir sa place.' },
      { t: '« Qui vient, et avec quel certificat ? »', x: 'Le Certibiocide est obligatoire pour les insecticides professionnels. L’exterminateur vous le montre à la porte, sans soupirer. Notez son nom à côté de la date.' },
      { t: '« Quand revenez-vous ? »', x: 'Dix à quinze jours plus tard, et sans payer de nouveau. Une visite unique laisserait éclore les œufs restés à l’abri.' },
      { t: '« Que me restera-t-il ? »', x: 'Une attestation datée, un an de garantie, un numéro direct. Rangez-les avec le bail et photographiez-les : un papier se perd, une image se retrouve.' },
    ],
  },
  faq: [
    { q: 'Faut-il acheter un matelas neuf après des punaises de lit à Alfortville ?', a: 'Seulement si l’ancien est usé ou déchiré. Un matelas en bon état se traite, puis se protège sous une housse intégrale. Si vous le remplacez, attendez la fin du second passage : posé trop tôt, le neuf serait colonisé à son tour. Refusez aussi tout emballage percé le jour de la livraison.' },
    { q: 'Les punaises de lit peuvent-elles vivre dans une cour ou une remise ?', a: 'Elles n’y restent pas par choix, car personne n’y dort. En revanche, un matelas ou un pouf entreposé peut en abriter pendant plusieurs mois et les ramener à l’intérieur. Gardez la remise pour les objets en métal, en plastique ou en bois brut faciles à examiner, et faites enlever tout ce qui est rembourré.' },
    { q: 'Comment calmer l’angoisse des punaises de lit la nuit ?', a: 'Limitez l’inspection à une fois par jour, le matin, et notez ce que vous voyez. Gardez votre lit, mettez des draps clairs, écartez le sommier du mur. Connaître la date de la visite et celle du contrôle aide à retrouver un repère. Si l’insomnie s’installe, votre médecin peut vous accompagner.' },
    { q: 'Que répondre à un bailleur alfortvillais qui m’accuse d’avoir apporté les punaises ?', a: 'Restez sur les faits : la date des premiers signes, les photos, l’état du logement à votre arrivée. L’origine d’une infestation est très difficile à établir, et l’obligation de louer un logement exempt de nuisibles figure dans la loi de 1989. Répondez par écrit et, si l’échange se bloque, appelez le 0806 706 806.' },
    { q: 'Un ultrason ou une prise répulsive fait-il fuir les punaises de lit ?', a: 'Non, ne comptez pas dessus. Un insecte attiré par un dormeur à un mètre ne renonce pas pour un boîtier, et un répulsif, s’il agissait, pousserait surtout la colonie dans la pièce voisine. Gardez ce budget pour une housse et un diagnostic. Notre article sur les [répulsifs](/blog/repulsif-punaises-de-lit) fait le tri.' },
    { q: 'Que faire des cadeaux et tissus rapportés de vacances ?', a: 'Gardez-les dans un sac fermé, puis ouvrez-les un par un au-dessus d’un sol clair. Les textiles lavables passent à 60 °C, les petits objets fragiles au congélateur à −20 °C pendant 72 heures au moins. Observez les coutures et les doublures. Rien d’anormal ? Rangez-les, mais ailleurs que sous le lit pendant les premières semaines.' },
  ],
}
export default plus
