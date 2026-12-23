import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95306',
  signes: {
    titre: 'Herblay-sur-Seine : six signes de punaises de lit à repérer dans une maison',
    intro: 'Une maison laisse le temps de douter : on change de chambre, on accuse l’été, on attend. Coupez court en cherchant ces six signes, à commencer par le lit où l’on se réveille marqué.',
    items: [
      'L’adulte évoque une graine de lin qui marcherait, avec ses 5 à 7 mm et son dos rayé. Dans une maison du **Village**, éclairez la rainure du panneau de lit et le revers des volets intérieurs.',
      'Les jeunes, de 1,5 à 4,5 mm, passent pour des grains de sable tant qu’ils restent immobiles. Soufflez doucement dessus : la chaleur de l’haleine les fait bouger.',
      'Les œufs tiennent sur un support rugueux, un millimètre chacun. Un lambris de **combles**, la toile d’un sommier, la face brute d’une étagère leur vont très bien.',
      'Des points sombres, un peu en relief au toucher. Dans la chambre d’amis, regardez la housse du matelas avant d’y installer quelqu’un, et non le lendemain.',
      'Des marques groupées sur la zone découverte pendant la nuit. Le **coteau** et les jardins ont leurs propres piqueurs : l’indice décisif se trouve toujours dans la literie.',
      'Le foyer rassemble tout, vivants, mues et taches, dans un creux protégé. Un angle de sommier, un pied de lit évidé, le dessous d’une applique. Une seule photo nette vaut un long récit.',
    ],
  },
  chiffres: {
    titre: 'Herblay-sur-Seine : ce que l’Insee nous apprend sur les maisons exposées aux punaises de lit',
    intro: 'De la place, des étages, des propriétaires, et depuis peu des locataires plus présents : le recensement dit bien ce qu’est devenue la commune. Il reste muet sur les insectes. Voici neuf valeurs et la leçon que l’on peut en tirer chez soi.',
    lignes: [
      { i: 'Cinq pièces ou plus', v: '4 536, soit 37,7 %', x: 'Le format le plus courant à Herblay. Plus il y a de chambres, plus il faut décider dans quel ordre les visiter.' },
      { i: 'Maisons', v: '7 166, soit 53,6 % du parc', x: 'Elles pesaient 63,0 % en 2012. Leur nombre augmente encore, leur part recule face aux appartements récents.' },
      { i: 'Appartements', v: '6 024, contre 3 761 en 2012', x: 'La nouveauté locale. Le voisin de palier entre dans une ville où l’on connaissait surtout le voisin de clôture.' },
      { i: 'Construits de 2006 à 2020', v: '3 062, soit 25,8 %', x: 'Un quart des résidences principales. Dans ces murs jeunes, une trace sombre ne passe pas inaperçue.' },
      { i: 'Propriétaires', v: '7 782 ménages, soit 64,7 %', x: 'Ils occupent leur logement depuis 17,1 ans en moyenne. De quoi avoir accumulé trois générations de literie sous le même toit.' },
      { i: 'Durée d’occupation des locataires', v: '7,6 ans en moyenne', x: 'Moins de la moitié de celle des propriétaires. Deux rythmes de vie cohabitent, donc deux façons d’attraper et de découvrir l’insecte.' },
      { i: 'Couples sans enfant à domicile', v: '2 491 ménages, soit 20,7 %', x: 'Des chambres se sont vidées. Elles servent aux week-ends en famille et restent closes le reste du mois.' },
      { i: 'Familles monoparentales', v: '1 746 ménages, contre 1 056 en 2012', x: 'Une maison, un adulte, et tout à préparer. Le découpage par étage rend la tâche supportable.' },
      { i: 'Hôtels', v: '2 établissements, 131 chambres', x: 'Au 1er janvier 2026 : un une étoile de 83 chambres, un deux étoiles de 48. Des séjours brefs, des chambres simples, faciles à inspecter.' },
    ],
    note: 'D’après l’Insee : recensement de 2023, et parc hôtelier au 1er janvier 2026. Aucune valeur ci-dessus ne permet d’estimer un nombre d’infestations à Herblay. Les données publiques sur le sujet sont réunies dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Herblay-sur-Seine : la bonne méthode, de la maison de bourg au T2 neuf',
    intro: 'Le même traitement des punaises de lit ne s’applique pas à un mur de bourg et à une cloison de résidence. Six configurations types, du rez-de-chaussée au rampant.',
    lignes: [
      { l: 'Maison de bourg mitoyenne', risque: 'Mur partagé, alcôve, plancher ancien', methode: '**Vapeur sèche** au pied du mur commun, froid sur les lits', preparer: 'Demander au voisin où se trouve sa chambre' },
      { l: 'Pavillon avec suite parentale sous les toits', risque: 'Rampants, placards bas, fenêtre de toit', methode: 'Vapeur dans les raccords, **neige carbonique** sur la literie', preparer: 'Ouvrir les placards bas et en sortir les valises' },
      { l: 'Maison à vendre, encore meublée', risque: 'Chambres inoccupées, matelas anciens', methode: 'Inspection, puis traitement ciblé si besoin', preparer: 'Différer les visites jusqu’au second passage' },
      { l: 'Résidence récente aux Tartres', risque: 'Lit coffre, dressing ouvert, meubles d’occasion', methode: '**Cryogénie** si le foyer se limite au couchage', preparer: 'Laisser le dressing en place, fermer les housses' },
      { l: 'Maison de coteau sur trois niveaux', risque: 'Chambre basse, palier, canapé du séjour', methode: 'Protocole **mixte**, niveau par niveau', preparer: 'Interdire tout transport de literie entre les étages' },
      { l: 'Chambre louée à un jeune actif', risque: 'Convertible, valise du dimanche soir', methode: 'Froid, contrôle du reste de la maison', preparer: 'Fixer une étagère à bagages près de la porte' },
    ],
    fin: 'Une maison se décrit en une phrase : nombre de niveaux, nombre de lits, chambre où cela a commencé. Envoyez-la avec une photo pour un devis gratuit. Et si vous voulez savoir ce que recouvre la prestation, tout est sur la page [punaises de lit](/services/punaises-de-lit).',
  },
  guide: {
    titre: 'Herblay-sur-Seine, vivre grand sans loger de punaises de lit : le guide',
    intro: 'Des combles au canapé, de la vente de la maison au retour de camping : huit chapitres pour ceux qui ont des étages et des amis.',
    blocs: [
      { t: 'La chambre d’amis : une hospitalité qui se prépare à l’endroit', paras: [
        'Dans une grande maison, la chambre d’amis vit à contretemps. Elle dort onze mois, s’anime trois nuits, puis se rendort avec la lumière éteinte. On change les draps après le départ des invités et l’on referme la porte. Le matelas, lui, n’a été vu par personne depuis son achat.',
        'Inversez l’habitude. Inspectez au départ, pas à l’arrivée. Quand les invités sont partis, retirez les draps en les roulant, soulevez les quatre angles, passez la lampe sur la tête de lit et la table de nuit. Laissez ensuite le matelas nu, dans sa housse claire, jusqu’à la prochaine visite. Une tache apparue pendant ces semaines de repos se verra immédiatement. La page sur les [taches noires](/blog/taches-noires-draps-punaises-de-lit) vous aidera à la lire.',
        'Prévoyez aussi une place pour les valises, car personne n’ose en demander une. Un banc à lattes près de la porte, une étagère basse, un dessus de coffre en bois. L’invité y ouvre son bagage sans se pencher, et votre couvre-lit reste un couvre-lit. Si malgré tout une amie vous signale des boutons à son retour, ne réutilisez pas la chambre avant de l’avoir fait contrôler. **Votre canapé du salon ne doit pas prendre le relais** : vous étendriez le terrain au rez-de-chaussée.',
      ] },
      { t: 'Combles aménagés : la chambre la plus aimée, la moins inspectée', paras: [
        'On y a mis de la laine, du lambris, une moquette moelleuse et un grand lit sous la fenêtre de toit. C’est le refuge des parents. C’est aussi un assemblage de panneaux, de baguettes et de trappes, où deux surfaces planes ne se rejoignent jamais tout à fait. Pour voir ce que l’on cherche sous un matelas, lisez notre article sur le [sommier traité au froid](/blog/cryogenie-punaises-de-lit-sommier).',
        'Pour l’inspecter, allongez-vous par terre. L’idée fait sourire ; elle montre pourtant ce que l’on ne voit jamais debout : le dessous du sommier, la ligne où le rampant touche le sol, la fente du placard bas. Suivez cette ligne avec la lampe. Si vous remarquez des points sombres, comptez les lames depuis la fenêtre et notez leur numéro. Ce repère nous fera gagner du temps.',
        'La laine d’isolation inquiète davantage qu’elle ne devrait. L’insecte cherche la proximité du dormeur et une surface où s’agripper, pas la profondeur d’un isolant. Inutile de démonter le toit, donc. En revanche, les affaires d’hiver stockées dans les placards bas, à trente centimètres de l’oreiller, méritent un tri. Mettez-les en sacs fermés **sans les descendre**. Le jour de la visite, la vapeur passera dans les raccords et le froid sur la literie ; vous retrouverez la chambre le soir, après les consignes du technicien.',
      ] },
      { t: 'Vendre sa maison : montrer un dossier plutôt qu’une façade', paras: [
        'Les photos sont prises, la pelouse est tondue, la première visite est samedi. Et mercredi, en changeant les draps de l’aîné, vous trouvez une punaise. La tentation du silence est compréhensible. Elle vous exposerait à une discussion bien plus pénible six mois plus tard, devant des acheteurs qui auraient tout découvert seuls.',
        'Suspendez les visites deux ou trois semaines, le temps des deux passages. Un acquéreur sérieux attendra, et vous éviterez que des inconnus s’assoient sur les lits. Demandez au technicien de noter les pièces inspectées et celles qui ont été traitées. Joignez l’attestation aux diagnostics, avec la date et la durée de la garantie. Pour savoir ce que vous devez déclarer, parlez-en à votre notaire, il a l’habitude des questions délicates.',
        'Le mobilier pose la seconde question. Que part-il avec vous, que reste-t-il ? Ne vendez aucun lit, ne donnez aucun fauteuil avant la fin de la surveillance. Et dans votre future maison, installez les couchages **un par un**, après un contrôle. Prévenez aussi l’agence, qui saura expliquer le report sans dramatiser. Un vendeur qui a géré le problème proprement raconte une histoire courte. C’est exactement ce qu’un acheteur a envie d’entendre.',
      ] },
      { t: 'Place du Montcel : quand deux maisons partagent un mur et une histoire', paras: [
        'Dans le centre ancien, les maisons s’appuient les unes sur les autres. Le mur commun a connu des portes, des niches et des placards qui communiquaient autrefois. Chacun a refait son côté, avec du plâtre, du bois ou une plaque. Personne ne sait exactement ce que l’autre a laissé derrière.',
        'Au premier doute, sonnez à côté. Dites simplement que vous faites contrôler votre chambre et que vous aimeriez connaître l’emplacement de la leur. Si les deux lits se tournent le dos, proposez une visite conjointe. Dans le cas contraire, rassurez-vous : une colonie jeune ne traverse pas un mur épais sans raison, elle reste près de celui qui la nourrit.',
        'Partager une date ne veut pas dire partager une facture. Chaque propriétaire reçoit son devis, choisit librement et garde son attestation. Ce qui se partage, c’est l’information : la date des premières piqûres, le meuble acheté au printemps, la visite des cousins, le lit d’enfant prêté à Noël. Mettez ces éléments bout à bout autour d’un café, et l’origine apparaît parfois d’elle-même. Un **exterminateur** apprécie ce genre de voisins, car ils lui évitent de chercher à l’aveugle.',
      ] },
      { t: 'Retour de camping : la tente sèche, le duvet attend', paras: [
        'Une toile plantée sous les pins n’attire pas la punaise de lit, qui préfère les chambres. Le mobil-home loué une semaine, le chalet collectif ou le gîte d’étape relèvent d’une autre catégorie : des lits qui servent à tous, avec des matelas que vous n’avez pas choisis. Au retour, la différence n’est plus visible, tout sent le feu de bois.',
        'Déballez au garage ou sur la terrasse. Commencez par ce qui a touché un matelas, finissez par la vaisselle. Suspendez la tente, retournez les duvets, videz les poches des sacs. Un sac de couchage synthétique supporte parfois 60 °C ; un duvet en plume demande une lecture attentive de l’étiquette. Quand la machine est exclue, un congélateur à −20 °C pendant 72 heures au moins prend le relais, si l’appareil est assez vaste.',
        'Les matelas gonflables ont une couture périphérique et un dos floqué ; regardez-les gonflés, c’est bien plus facile. Rangez ensuite le matériel dans une caisse fermée, avec un papier indiquant la date du contrôle. L’été suivant, vous partirez **sans vous demander** ce que vous emportez. Si l’on vous a piqué là-bas, prévenez le loueur, puis surveillez votre lit pendant un mois, le temps qu’un œuf passé inaperçu devienne adulte.',
      ] },
      { t: 'Nouveaux logements aux Tartres : profiter de la page blanche', paras: [
        'Une résidence récente se remplit en quelques semaines. On se croise avec des cartons, on se prête un diable, on échange le numéro du serrurier. Cette effervescence crée des liens, et une circulation d’objets que l’on ne reverra plus à ce rythme. Un matelas laissé dans le hall une nuit a été frôlé par quinze familles.',
        'Fixez-vous une règle : rien de rembourré ne stationne dans les parties communes. Prévenez le gardien ou un voisin si l’ascenseur doit être bloqué quelques minutes. Montez les couchages d’une traite, de la rue à la chambre. Si l’on vous propose un canapé dont un voisin ne veut plus, répondez que vous passerez le voir chez lui. Un meuble inspecté dans sa pièce d’origine livre bien plus d’indices qu’un meuble posé près de l’ascenseur.',
        'Notez également, avec le conseil syndical, le nom de la personne à prévenir en cas de punaise. Un courriel type, écrit au calme, évite la panique d’un soir de découverte. Il contient la date, l’étage, la photo et la phrase « je fais intervenir un professionnel ». **Cela suffit** à organiser le contrôle des logements qui touchent le vôtre, sans que l’immeuble entier s’en trouve perturbé.',
      ] },
      { t: 'Le locataire du dimanche soir : une chambre, un salaire, une valise', paras: [
        'Imaginons un jeune salarié. Il travaille en semaine dans la zone d’activité, rentre chez ses parents le vendredi et revient le dimanche avec son linge repassé. Vous lui louez la chambre du bas. L’arrangement convient à tous et fait entrer chez vous, chaque semaine, un bagage venu d’une autre chambre.',
        'Organisez l’espace au lieu de surveiller la personne. Une étagère près de la porte pour le sac, une panière fermée pour le linge, un sommier à lattes visibles et un matelas sous housse. Convenez d’un contrôle commun à chaque changement de saison ; il dure cinq minutes et se fait portes ouvertes. Ce qui est prévu dès le départ ne vexe jamais.',
        'Si l’un de vous est piqué, parlez-en avant le vendredi. Sinon le linge part chez les parents, qui se trouvent à leur tour concernés. Prévenez-les, reportez le trajet du sac de couchage, faites examiner la chambre et le reste de la maison. En louant, vous avez des obligations de bailleur ; le numéro **0806 706 806** répond aux questions des deux parties. Notre page sur [ce qui attire et transporte l’insecte](/blog/comment-attrape-t-on-des-punaises-de-lit) peut aussi servir de base à la conversation.',
      ] },
      { t: 'Changer de chambre pour mieux dormir : l’erreur des grandes maisons', paras: [
        'Dans un studio, on n’a nulle part où fuir. À Herblay, on a le choix : le bureau, la chambre du grand parti à l’université, le canapé d’angle. Au bout de dix nuits hachées, on prend son oreiller et l’on déménage dans le couloir. C’est ainsi qu’un problème d’une pièce en devient un de trois.',
        'Le traitement des punaises de lit devient alors plus long, sans que l’insecte y soit pour grand-chose. Il suit une piste simple, celle d’un corps qui respire et ne bouge plus. Privé de repas, il explore. L’oreiller que vous avez emporté lui a d’ailleurs peut-être épargné le voyage. Tenez bon dans la chambre d’origine : lit écarté, couette relevée, draps lavés à 60 °C. Un oreiller propre et une lampe à portée de main aident à passer ce cap. Vous dormirez mal encore quelques nuits, mais vous garderez le problème au même endroit.',
        'Vous avez déjà bougé ? Ne vous en voulez pas, dites-le. Dressez la liste des lits occupés depuis le début, avec les dates, même approximatives. Cette chronologie détermine les pièces à inspecter en premier. Le but n’est pas de tout traiter, il est de **ne rien oublier**. Pour estimer la durée totale jusqu’au retour des nuits complètes, lisez [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
      ] },
    ],
  },
  calendrier: {
    titre: 'Herblay-sur-Seine : le traitement des punaises de lit d’une maison, en six dates',
    intro: 'Situation type : une maison de coteau, trois niveaux, un couple et un fils étudiant qui rentre le week-end. Deux chambres semblent touchées.',
    etapes: [
      { t: 'Le constat', x: 'Une photo de la chambre du fils, une autre de celle des parents. L’appel au 07 68 07 72 19 sert à reconstituer qui a dormi où.' },
      { t: 'Le prix', x: 'Un devis gratuit distingue les chambres à traiter et celles à inspecter. Il inclut les deux passages, et le montant est connu avant la visite.' },
      { t: 'L’avant-visite', x: 'Une lessive à 60 °C par niveau, des sacs fermés qui restent dans leur chambre, l’escalier libre. Le fils garde son linge chez lui cette semaine-là.' },
      { t: 'La journée de traitement', x: 'On commence par la chambre la plus touchée, puis on élargit. Froid, vapeur, et insecticide professionnel si l’ancienneté du foyer le demande.' },
      { t: 'La quinzaine', x: 'Pas de changement de lit, pas d’invité, un œil sur les draps clairs. Les larves encore à naître sont attendues, elles sont la raison du retour.' },
      { t: 'La fin', x: 'Second passage 10 à 15 jours après, attestation rangée avec les papiers de la maison, garantie d’un an. La chambre d’amis peut rouvrir après un mois sans trace.' },
    ],
  },
  choisir: {
    titre: 'Herblay-sur-Seine : à quelle entreprise confier sa maison en cas de punaises de lit ?',
    intro: 'Laisser entrer quelqu’un dans toutes ses chambres demande de la confiance. Un traitement des punaises de lit réussi commence par des réponses précises, que toute société de désinsectisation peut fournir.',
    criteres: [
      { t: 'La question des niveaux', x: 'Étages, combles, sous-sol habité : si personne ne vous interroge là-dessus, le chiffrage sera faux avant même la visite.' },
      { t: 'Le tarif et ses limites', x: 'Le nôtre part de **290 € TTC** pour un studio ou un T1. Une maison est chiffrée sur devis, gratuitement, en fonction des chambres.' },
      { t: 'La compétence écrite', x: 'Exigez le **Certibiocide** de celui qui intervient. Il atteste une formation à l’usage des produits biocides professionnels.' },
      { t: 'L’explication avant l’action', x: 'Le technicien doit montrer le foyer et dire pourquoi il choisit le froid ou la vapeur. Vous vivrez dans ces pièces, pas lui.' },
      { t: 'Le retour inscrit au devis', x: 'Dix à quinze jours séparent les deux passages compris. Une seule visite laisserait aux œufs une chance de relancer le cycle.' },
      { t: 'L’après', x: 'Garantie d’un an, attestation, et une équipe joignable sept jours sur sept. En cas d’urgence le week-end, le tarif reste celui de la semaine.' },
    ],
  },
  faq: [
    { q: 'Combien de temps laisser une chambre d’amis inoccupée après des punaises de lit ?', a: 'Attendez le second passage, puis environ un mois sans aucune trace. Une chambre vide donne peu de signes : passez y contrôler le matelas chaque semaine. Avant de recevoir, installez un drap clair et vérifiez la tête de lit. Si un indice revient dans la pièce traitée, la garantie d’un an s’applique.' },
    { q: 'Les punaises de lit descendent-elles des combles vers les chambres ?', a: 'Elles se déplacent vers le dormeur, donc un comble sans lit les intéresse peu. Si quelqu’un y dort ou si un matelas y est stocké, le trajet devient possible dans les deux sens. Inspectez l’escalier, la trappe et les objets qui passent d’un niveau à l’autre avant de soupçonner la toiture.' },
    { q: 'Un acheteur peut-il demander une inspection avant de signer ?', a: 'Oui, il peut la proposer, et le vendeur reste libre de donner accès au logement. Une détection canine, sur devis, ou une inspection des chambres apporte une réponse à une date donnée. Elle ne prédit pas l’avenir : la surveillance des premières semaines après l’emménagement garde toute son utilité.' },
    { q: 'Faut-il traiter la cabane, le garage et la cave d’une maison infestée ?', a: 'En général non, si personne n’y dort et qu’aucune literie n’y a été entreposée. Signalez en revanche tout matelas, coussin ou fauteuil descendu récemment. C’est l’objet que l’on examinera, pas le local. Laissez-le où il se trouve jusqu’à la visite, plutôt que de lui faire retraverser la maison.' },
    { q: 'Les punaises de lit apparaissent-elles surtout en été ?', a: 'La chaleur accélère leur développement et les vacances multiplient les occasions d’en rapporter, mais une maison chauffée leur convient toute l’année. On les découvre donc aussi en décembre, après des visites familiales. Contrôlez la literie à chaque retour de voyage et à chaque départ d’invités, sans attendre le beau temps.' },
    { q: 'Puis-je assister au traitement avec mes enfants ?', a: 'Mieux vaut confier les enfants à l’école ou à un proche pendant la séance, puis les faire rentrer dormir chez eux. Le technicien vous indiquera le moment où chaque pièce redevient accessible, selon la méthode employée. Votre présence, elle, est utile au début, pour montrer les lits et répondre aux questions.' },
  ],
}
export default plus
