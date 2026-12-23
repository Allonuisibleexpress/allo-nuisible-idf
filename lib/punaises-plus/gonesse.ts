import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95277',
  signes: {
    titre: 'Punaises de lit à Gonesse : six images pour ne plus confondre',
    intro: 'Un cafard égaré, une miette de pain, un bouton de moustique : tout ressemble à une punaise quand on cherche une punaise. Ces photos servent à trier, et chaque légende vous envoie vers un coin précis du logement.',
    items: [
      'Sans ailes, brun acajou, elle garde le corps plat à jeun et gonfle après son repas. À la **Fauconnière** comme ailleurs, commencez par les vis du sommier : c’est là que les pattes trouvent prise.',
      'Une jeune punaise traverse 5 stades et laisse une enveloppe vide à chaque changement. Ces mues translucides s’accumulent sous le protège-matelas, du côté où l’on ne passe jamais la main.',
      'Un millimètre de blanc laiteux, fixé par une sorte de colle. Dans un **corps de ferme** transformé en logements, scrutez les fentes des poutres situées au-dessus ou au ras du lit.',
      'Ce sont des déjections de sang digéré. Sur un drap foncé elles disparaissent : retournez la taie, ou posez une feuille blanche sous le pied du lit pendant deux nuits.',
      'Trois ou quatre boutons rapprochés, découverts au lever. Si vous dormez de jour après un poste de nuit, ils apparaîtront l’après-midi : l’horaire ne disculpe pas l’insecte.',
      'Voilà ce que l’on trouve quand personne n’a regardé depuis longtemps. Dans un lit superposé, c’est à la jonction des deux cadres. N’aspirez rien avant d’avoir pris une photo.',
    ],
  },
  chiffres: {
    titre: 'Gonesse et les punaises de lit : dix repères tirés du recensement',
    intro: 'De grands foyers, un gros parc social et des hôtels à deux pas de l’aéroport : le portrait statistique de Gonesse ne ressemble pas à celui de ses voisines. Il aide à comprendre par quelle porte l’insecte se présente.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: '4 hôtels, 325 chambres', x: 'Deux étoiles pour deux d’entre eux, trois pour les autres. Des clients d’une nuit, des bagages du monde entier : la literie s’y contrôle à chaque départ.' },
      { i: 'Couples avec enfant(s)', v: '3 431, soit 33,6 % des ménages', x: 'Un foyer sur trois. Plusieurs lits d’enfants par appartement, donc plusieurs sommiers à ouvrir avant de donner un prix.' },
      { i: 'Familles monoparentales', v: '1 807, contre 1 273 en 2012', x: 'Leur nombre progresse nettement. Un parent seul gagne à faire garder les petits le matin de l’intervention.' },
      { i: 'Logements HLM loués vides', v: '3 775, soit 36,7 %', x: 'Plus d’un ménage sur trois a le même type d’interlocuteur : un bailleur, à prévenir par écrit dès la première trace.' },
      { i: 'Appartements', v: '6 984, contre 6 068 en 2012', x: 'La ville se construit en hauteur. Chaque mur partagé ajoute une question à poser : et chez les voisins ?' },
      { i: 'Maisons', v: '3 637, soit 33,8 % du parc', x: 'Un tiers des adresses. L’étage des chambres y est concerné avant le séjour, sauf si quelqu’un dort sur le canapé.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,3 ans', x: 'Presque deux décennies au même endroit : le lit, l’armoire et la moquette de la chambre ont parfois le même âge.' },
      { i: 'Une seule pièce', v: '831 logements, soit 8,1 %', x: 'Ils étaient 528 en 2012. Dans ces studios, la valise reste ouverte au pied du lit faute de placard.' },
      { i: 'Bâtis de 2006 à 2020', v: '1 622, soit 16,1 %', x: 'Des cloisons nettes et des joints fermés : l’insecte y dispose surtout des meubles pour se cacher.' },
      { i: 'Habitants de 15 à 24 ans', v: '3 767, soit 13,6 %', x: 'L’âge des colocations, des stages et des nuits chez les amis. Le sac à dos mérite une inspection au retour.' },
    ],
    note: 'Origine des valeurs : Insee, recensement de 2023, hôtellerie au 1er janvier 2026. Aucune ne mesure la présence de punaises ; elles disent qui habite où, et comment. Pour les chiffres nationaux de l’infestation, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Gonesse : le bon traitement contre les punaises de lit selon l’endroit où vous dormez',
    intro: 'On ne traite pas une chambre d’hôtel comme un ancien grenier à grain. Voici six cas de figure, avec leur point faible et ce qu’il est utile de faire avant notre arrivée.',
    lignes: [
      { l: 'Quatre-pièces à la Fauconnière, trois enfants', risque: 'Lits superposés, matelas au sol, mur de la cage d’escalier', methode: 'Protocole **mixte**, tous les couchages dans la même séance', preparer: 'Faire une liste des lits et de leurs occupants, garder les matelas dans leur chambre' },
      { l: 'Maison des Marronniers', risque: 'Chambre d’amis, armoire massive, moquette de l’étage', methode: '**Cryogénie** pour la literie et l’armoire, vapeur au sol', preparer: 'Dégager le palier, laisser les vêtements suspendus sur leurs cintres' },
      { l: 'Appartement dans un moulin ou une ferme reconvertis', risque: 'Poutres basses, murs de pierre, plancher irrégulier', methode: '**Vapeur sèche**, à passage lent dans le bois', preparer: 'Décrocher tentures et cadres proches du lit' },
      { l: 'Maison de bourg à Saint-Nicolas', risque: 'Mitoyenneté, escalier étroit, petites chambres en enfilade', methode: 'Vapeur sur les boiseries, froid sur les matelas', preparer: 'Prévenir le voisin dont la chambre touche la vôtre' },
      { l: 'Studio d’un salarié de la zone aéroportuaire', risque: 'Bagage cabine, uniforme sur le dossier, rideaux occultants', methode: 'Neige carbonique sur le lit et les tissus', preparer: 'Laver les tenues à la température de leur étiquette, enfermer le bagage' },
      { l: 'Chambre d’hôtel', risque: 'Tête de lit murale, banquette, socle du sommier', methode: 'Froid sans résidu, inspection des chambres contiguës', preparer: 'Retirer la chambre de la vente, conserver le linge dans un sac fermé sur place' },
    ],
    fin: 'Plusieurs lignes vous concernent ? C’est courant dans une grande famille. Racontez-nous qui dort où, et le devis gratuit suivra. Pour savoir ce qui pèse sur la facture, lisez la page [prix d’un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit : guide gonessien pour ceux qui dorment la nuit, et pour ceux qui dorment le jour',
    intro: 'Entre le bourg ancien, les tours, les pavillons et la zone de Roissy, les journées ne se ressemblent pas. L’insecte, lui, s’adapte à toutes. Huit situations à connaître.',
    blocs: [
      { t: 'Poste de nuit, volets clos : l’insecte s’aligne sur votre sommeil', paras: [
        'On lit partout que la punaise sort la nuit. C’est vrai, parce que l’on dort la nuit. Chez une personne qui rentre à sept heures du matin et tire les rideaux occultants, le repas peut se prendre en plein après-midi. Chaleur du corps, souffle régulier, obscurité : les trois conditions sont réunies, l’horloge importe peu.',
        'Cela complique la surveillance. Quand on se lève à quinze heures, on file sous la douche et l’on ne regarde pas son drap. Prenez l’habitude inverse : **la lumière d’abord**, un coup d’œil sur le tissu, la couette ensuite. Trente secondes. Les rideaux épais demandent aussi un contrôle à part, car ils touchent le mur, frôlent le matelas et ne passent presque jamais en machine. Dépliez l’ourlet du bas et la tête froncée, en haut.',
        'Autre situation courante, le lit partagé à tour de rôle. L’un part travailler quand l’autre se couche, et le matelas ne refroidit guère. L’insecte dispose alors de deux occasions par jour. Si l’un des dormeurs est piqué, signalez-le à l’autre avant la prochaine rotation. Nous intervenons sept jours sur sept, y compris le soir, sans majoration : dites-nous simplement vos heures de repos.',
      ] },
      { t: 'Le bagage cabine ne monte plus sur le lit', paras: [
        'Le métier ou les vacances font passer certains Gonessiens d’un hôtel à l’autre. Le petit bagage à roulettes, toujours prêt, vit au pied du lit entre deux départs. Il a dormi sur des moquettes et des porte-bagages, puis il partage votre chambre. C’est l’objet le plus voyageur de la maison, et celui que l’on nettoie le moins.',
        'Donnez-lui une adresse : l’entrée, le balcon, une étagère du cellier. Au retour, videz-le debout, au-dessus d’un sol lisse. Les vêtements portés et les vêtements restés propres suivent la même route, car **une chemise jamais dépliée a passé la nuit dans la même valise**. Le lavage à 60 °C règle le cas du coton. Pour la laine ou un uniforme, vérifiez l’étiquette et pensez au congélateur, à −20 °C, pendant 72 heures au moins.',
        'Passez ensuite le bagage lui-même en revue. La doublure s’ouvre par une petite fermeture à glissière : peu de gens le savent, et c’est par là que l’on accède à l’armature. Un aspirateur à embout plat, un sac jeté aussitôt, et l’affaire est réglée en cinq minutes. L’article sur les [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) explique quoi vérifier avant même de défaire ses affaires sur place.',
      ] },
      { t: 'Deux, trois, quatre lits d’enfants : par lequel commencer', paras: [
        'À Gonesse, **3 431** ménages sont des couples avec enfants. Dans une chambre à deux ou trois petits lits, la question se pose vite : lequel est touché ? Les parents désignent celui qui se gratte. Or l’enfant qui réagit le plus n’est pas forcément celui qui est le plus piqué.',
        'Dessinez la pièce sur une feuille. Placez les lits, la porte, la fenêtre, le radiateur. Inspectez ensuite chaque couchage dans le même ordre : les deux angles côté tête, le dessous des lattes, les trous de vis, la barrière. Marquez d’une croix ce que vous trouvez. Ce plan sert deux fois : il vous évite de recommencer le même lit et il nous montre dans quel sens la colonie avance.',
        'Pendant l’attente, écartez les lits les uns des autres, même de dix centimètres, et rentrez les draps pour qu’ils ne touchent plus le sol. Ne regroupez pas la fratrie dans le salon. Ne passez pas non plus un matelas de la chambre des grands à celle des petits. Un lit superposé, lui, se traite **monté** pour l’inspection, puis démonté par le technicien si les vis révèlent des traces. Les livres et les jouets en plastique ne quittent pas la pièce.',
      ] },
      { t: 'Loger un proche quelques semaines, sans loger l’insecte', paras: [
        'Un neveu trouve un emploi à Roissy et vous demande un toit le temps de s’installer. Un matelas descend du placard, on l’étend chaque soir, on le glisse derrière le canapé chaque matin. Le logement partagé figure parmi les facteurs de risque relevés par l’Anses, non par manque de soin, mais parce que les affaires de plusieurs vies s’y mélangent.',
        'Accueillez les bagages autant que la personne. Proposez une première machine dès l’arrivée, montrez où poser la valise, attribuez une caisse ou une étagère. Présenté ainsi, le geste passe pour de l’hospitalité. Évitez surtout le matelas glissé contre une plinthe : **surélevez-le sur des lattes**, même rudimentaires, et vérifiez le dessous le dimanche.',
        'Au moment du départ, faites l’inventaire dans l’autre sens. Le matelas se contrôle avant de regagner son placard, les draps partent au lavage, la caisse est vidée. Et si, trois semaines plus tard, votre neveu découvre des boutons dans son nouveau studio, il doit pouvoir vous le dire sans craindre un reproche. Un message franc entre deux adresses vaut mieux que deux infestations soignées chacune dans son coin. Les autres voies d’entrée sont décrites dans [comment attrape-t-on des punaises de lit](/blog/comment-attrape-t-on-des-punaises-de-lit).',
      ] },
      { t: 'Sous les poutres d’une ferme ou d’un moulin transformés', paras: [
        'Gonesse a gardé des murs que d’autres villes ont rasés : corps de ferme à pigeonnier, moulin de la rue Saint-Nicolas, maisons serrées du bourg. On y dort parfois là où l’on stockait le grain. C’est beau, et cela multiplie les fissures. Une poutre séchée depuis deux siècles porte des fentes longues comme le bras, où l’œil ne va pas au-delà du premier centimètre.',
        'Ne bouchez rien dans la précipitation. La pâte à bois et le mastic enferment ce qu’ils recouvrent, et l’insecte ressort plus loin. Il vaut mieux repérer les fentes proches du couchage, y glisser une carte plastifiée, observer ce qui revient. Une trace fraîche s’étale au coton humide ; un vieux trou de vrillette, bien rond et sec, ne concerne pas les punaises.',
        'La vapeur sèche convient au bois ancien parce qu’elle chauffe en surface sans l’inonder. Le technicien avance lentement, fente après fente. Le **traitement des punaises de lit** prend donc plus de temps que dans une chambre aux murs lisses, ce que le devis doit prévoir. Après la seconde visite seulement, vous pourrez reboucher et cirer. Notre article sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) montre l’outil et le rythme de travail.',
      ] },
      { t: 'À la Fauconnière : une rumeur d’escalier, trois faits à réunir', paras: [
        '« Il paraît qu’il y en a au cinquième. » La phrase circule, change d’étage, désigne quelqu’un. Deux semaines plus tard, tout le monde a peur et personne n’a prévenu le bailleur. Pour sortir de là, il faut trois choses seulement : un insecte photographié, une adresse exacte, une date.',
        'Envoyez ces éléments par écrit à votre bailleur et gardez l’accusé. Il doit vous fournir un logement exempt de nuisibles, selon la loi du 6 juillet 1989, article 6. Ne nommez pas de coupable ; décrivez votre propre chambre. Si une voisine se confie à vous, invitez-la à faire la même démarche, car **deux lettres du même escalier** pèsent davantage qu’une pétition sans preuve.',
        'Le jour du contrôle ou du traitement des punaises de lit, la difficulté n’est pas technique. Elle tient aux portes fermées, aux horaires de chacun et aux malentendus de langue. Un enfant du collège, un gardien, une amie du palier peut expliquer ce qui va se passer : on regarde les lits, on ne fouille pas les armoires, on ne juge personne. Le reste de la procédure en habitat social est détaillé dans [notre dossier HLM](/blog/punaises-de-lit-hlm-logement-social).',
      ] },
      { t: 'Marronniers et autres rues de pavillons : la chambre où plus personne ne dort', paras: [
        'Les enfants sont partis, leur chambre est restée. Le lit d’une place porte encore la couette à motifs, le bureau sert à repasser. Une fois l’an, un petit-fils y passe une semaine. Les propriétaires gonessiens occupent leur logement depuis **19,3 ans** en moyenne : ce genre de pièce figée existe dans bien des maisons.',
        'Elle joue un drôle de rôle. Sans dormeur, une punaise adulte peut y patienter plusieurs mois. Puis la chambre se remplit à la Toussaint, et les boutons apparaissent sur un enfant que l’on croit piqué chez lui. Avant chaque visite, retirez la literie, contrôlez le sommier, aérez. Après la visite, refaites-le. Deux passages de lampe encadrent le séjour et règlent la question de l’origine.',
        'Évitez d’en faire un débarras. Les cartons empilés sur le lit masquent tout, et le tapis roulé dessous n’arrange rien. Si vous ne vous servez plus du sommier, donnez-le après contrôle ou faites-le enlever sous housse. Une chambre vide au sol dégagé **se vérifie en cinq minutes**. Une chambre pleine demande un après-midi, que l’on repousse d’un mois sur l’autre.',
      ] },
      { t: 'Pour les hôteliers : la chambre 12 et ses voisines', paras: [
        'Quatre hôtels, 325 chambres, une clientèle qui repart à l’aube : l’exploitant gonessien dispose de peu de temps entre deux occupants. La femme de chambre voit pourtant le lit nu chaque matin. C’est elle qui trouvera la première trace, à condition qu’on lui ait montré une photo et qu’elle sache à qui la signaler.',
        'Fixez une règle qui ne dépend pas de l’humeur du jour. Une trace suspecte bloque la chambre, le linge reste dedans dans un sac noué, le chariot ne poursuit pas sa tournée sans avoir été vérifié. Contrôlez ensuite la chambre de gauche, celle de droite, celle du dessus et celle du dessous. **Ne relogez pas le client dans l’une d’elles**.',
        'La neige carbonique, à environ −78 °C, agit sur la literie sans laisser d’odeur ni de résidu. Après ce traitement des punaises de lit, nous remettons une attestation datée, que vous classez avec les fiches d’entretien. Les établissements qui veulent organiser ces contrôles à l’avance trouveront nos formules sur la page [professionnels](/professionnels).',
      ] },
    ],
  },
  calendrier: {
    titre: 'Se débarrasser des punaises de lit à Gonesse : le film d’une intervention type',
    intro: 'Prenons une maison à étage occupée par un couple, trois enfants et une grand-mère. Deux chambres présentent des traces. Le père travaille de nuit une semaine sur deux.',
    etapes: [
      { t: 'Premier contact', x: 'Trois photos par WhatsApp, un plan griffonné de l’étage, un numéro où rappeler : 07 68 07 72 19. Nous confirmons ce que montrent les images.' },
      { t: 'Chiffrage à distance', x: 'Nombre de chambres, type de lits, présence de la grand-mère : le devis est gratuit et précise le prix avant que nous prenions la route.' },
      { t: 'Choix de la date', x: 'On la cale sur la semaine de jour du père, un samedi si cela arrange l’école. Le week-end ne coûte pas plus cher.' },
      { t: 'La maison le jour dit', x: 'Le linge lavé attend dans des sacs. La grand-mère s’installe dans la cuisine, avec son fauteuil déjà contrôlé. Nous montons, lit par lit, puis les plinthes et les rideaux.' },
      { t: 'La quinzaine suivante', x: 'Chacun retrouve sa chambre. Le plan griffonné reste affiché : on y note la date et le lieu de toute trace, pour gagner du temps au retour du technicien.' },
      { t: 'Clôture et garantie', x: 'Entre 10 et 15 jours après, seconde visite sur les mêmes lits. Vous recevez l’attestation ; la garantie vaut un an.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un problème de punaises de lit à Gonesse ? La liste à garder près du téléphone',
    intro: 'Quand on n’a pas dormi, on signe vite. Prenez cinq minutes : une société de désinsectisation sérieuse répond à ces six points sans se troubler, même en situation d’urgence.',
    criteres: [
      { t: '« Combien, tout compris ? »', x: 'La réponse doit inclure le retour du technicien. Nos deux passages sont compris, et le prix d’un studio ou d’un T1 débute à **290 € TTC**.' },
      { t: '« Qui vient chez moi ? »', x: 'Une personne formée, titulaire du Certibiocide dès qu’un insecticide professionnel est employé. Le document tient sur une page et se montre à la porte.' },
      { t: '« Que faites-vous pour les enfants ? »', x: 'On doit vous proposer le froid ou la vapeur pour les lits, et vous dire quand la chambre redevient utilisable. Une réponse vague ne suffit pas.' },
      { t: '« Et si je travaille la nuit ? »', x: 'Un exterminateur organisé s’adapte à votre rythme. Nous venons tous les jours de la semaine, soirées comprises, au tarif habituel.' },
      { t: '« Quelle garantie, et sur quoi ? »', x: 'Chez nous, un an, écrit. Demandez quelles pièces sont couvertes et ce qu’il faut faire si une trace réapparaît.' },
      { t: '« Les voisins vont-ils le savoir ? »', x: 'Vous pouvez demander un véhicule discret au moment de réserver. Prévenir le voisinage reste votre décision, même si nous la conseillons en immeuble.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit piquent-elles en plein jour si l’on dort ?', a: 'Oui, dès qu’un dormeur est immobile dans une pièce sombre. Les personnes qui travaillent de nuit à Gonesse ou à Roissy peuvent donc être piquées l’après-midi. Examinez le drap au réveil, quelle que soit l’heure, et ne renoncez pas à la piste des punaises parce que vos boutons apparaissent en fin de journée.' },
    { q: 'Comment laver un uniforme qui ne supporte pas 60 °C ?', a: 'Placez-le dans un sac fermé, puis au congélateur à −20 °C pendant 72 heures au moins. Laissez ensuite le sac revenir à température de la pièce avant de l’ouvrir. Entre deux services, suspendez la tenue dans l’entrée ou la salle de bains, jamais sur le dossier d’une chaise collée au lit.' },
    { q: 'Mon fils dort sur un matelas posé par terre : est-ce un problème ?', a: 'C’est une situation défavorable, car le matelas touche le sol et la plinthe sur toute sa longueur. L’insecte y accède sans effort et l’inspection devient pénible. Un simple sommier à lattes change la donne. En attendant, décollez le matelas du mur, relevez-le chaque matin et regardez dessous une fois par semaine.' },
    { q: 'Un hôtel peut-il refuser de me rembourser si je suis piqué ?', a: 'Cela dépend des preuves dont vous disposez. Signalez le problème tout de suite à la réception, photographiez l’insecte et le lit, demandez une trace écrite de votre réclamation. Sans insecte ni image, la discussion devient difficile. De retour chez vous, isolez vos bagages avant de vous occuper du courrier : c’est l’urgence du moment.' },
    { q: 'Les poutres apparentes doivent-elles être vernies après un traitement ?', a: 'Rien ne vous y oblige. Un vernis ou une cire peut fermer de petites fentes, mais il vaut mieux attendre la fin du second passage et quelques semaines sans aucune trace. Appliqué trop tôt, il gêne le contrôle. Occupez-vous d’abord des fissures situées à moins d’un mètre du lit, les seules vraiment exposées.' },
    { q: 'Faut-il traiter la chambre d’un enfant qui ne se plaint de rien ?', a: 'Pas systématiquement, mais il faut l’inspecter. L’absence de boutons ne prouve rien, car certaines peaux ne réagissent pas. Nous ouvrons le lit, regardons les lattes et la plinthe. Si l’endroit est vierge, il reste sous surveillance jusqu’au second passage. Si nous trouvons des œufs ou des mues, la pièce entre dans le traitement des punaises de lit.' },
  ],
}
export default plus
