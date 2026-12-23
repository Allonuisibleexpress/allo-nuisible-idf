import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75104',
  signes: {
    titre: 'Sur l’île ou dans le Marais : identifier les punaises de lit à Paris 4e sans se tromper de coupable',
    intro: 'Les vieux immeubles ont leur petit peuple d’insectes, et tous ne piquent pas. Avant d’accuser la punaise, confrontez votre trouvaille à ces six images, de préférence avec une pièce de monnaie posée à côté.',
    items: [
      'Trois traits la trahissent : un corps aplati, pas d’ailes, une démarche tranquille. Sur l’**île Saint-Louis**, on la repère au revers d’une courtepointe ou dans la rainure d’un bois de lit.',
      'Elles ressemblent à des adultes délavés. La petite chenille poilue trouvée dans un tapis de laine, elle, appartient à un tout autre insecte.',
      'Regardez en lumière rasante, la joue presque contre le bois. Sur une couchette de l’**Arsenal**, les pontes se tiennent sous la planche amovible, près des charnières.',
      'Plusieurs points serrés, de la taille d’une mine de stylo, au même endroit. Une tache isolée sur un drap ne raconte rien ; dix, au coin d’une taie, oui.',
      'Au retour d’un séjour scolaire, l’enfant montre ses bras. Attendez quelques nuits : si aucune marque nouvelle n’apparaît, la rencontre a eu lieu là-bas.',
      'On voit ici des générations empilées. Dans un mur du Marais, une telle grappe se tient loin de la lumière : cadre épais, dos d’armoire, contre-marche.',
    ],
  },
  chiffres: {
    titre: 'Ce que l’Insee apprend du 4e, et pourquoi les punaises de lit y trouvent des dormeurs',
    intro: 'Entre l’Hôtel de Ville et la Bastille, trois populations se partagent les lits : ceux qui possèdent, ceux qui louent, ceux qui prêtent. Le recensement les distingue, et chacune a son point faible.',
    lignes: [
      { i: 'Ménages logés gratuitement', v: '1 391, soit 8,8 %', x: 'Une part élevée : appartements de famille, logements liés à un emploi, chambres prêtées. Le bail manque, la question du payeur se règle donc à l’amiable.' },
      { i: 'Résidences secondaires et occasionnelles', v: '4 530, contre 4 994 en 2017', x: 'Leur nombre a reculé, mais il reste cinq fois supérieur à celui de 1968, qui était de 901.' },
      { i: 'Auberges de jeunesse et centres sportifs', v: '3 établissements, 434 places', x: 'Des groupes entiers arrivent le même soir. L’accompagnateur prévoyant regarde un lit sur cinq avant de distribuer les chambres.' },
      { i: 'Hôtels au 1er janvier 2026', v: '40 hôtels, 1 171 chambres', x: 'Dont vingt-deux classés trois étoiles, logés dans des murs anciens où deux chambres partagent la même solive.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 422, soit 5,2 %', x: 'Le fauteuil où l’on s’endort devant la télévision compte autant que le lit. C’est pourtant lui que l’on oublie d’examiner.' },
      { i: 'Familles monoparentales', v: '1 209, contre 947 en 2012', x: 'Des enfants qui ont deux chambres, deux oreillers, et un seul sac pour passer de l’une à l’autre.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '6 687, soit 42,4 %', x: 'Ils ont vu l’immeuble se transformer. Leur souvenir d’un ancien traitement vaut un diagnostic préalable.' },
      { i: 'Logements achevés avant 1919', v: '10 247, soit 65,1 %', x: 'Colombages, escaliers de bois, planchers en pente : aucun angle n’est droit, et la lampe rend plus de services que le mètre.' },
      { i: 'Appartements de cinq pièces ou plus', v: '1 380, soit 8,8 %', x: 'Des pièces en enfilade, reliées par de longs couloirs moquettés. On y suit la trace, on ne traite pas au jugé.' },
    ],
    note: 'Statistiques publiques de l’Insee : recensement 2023, hébergement touristique au 1er janvier 2026. Aucune ligne ne mesure la présence d’insectes dans le 4e. Pour la part des foyers français touchés et son origine exacte, le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) fait le point.',
  },
  logements: {
    titre: 'Six couchages du 4e, six traitements contre les punaises de lit',
    intro: 'Couchette, bois de lit sculpté, lit superposé, canapé d’ami : la méthode part toujours du support sur lequel on dort. Cherchez le vôtre.',
    lignes: [
      { l: 'Appartement traversant de l’île Saint-Louis', risque: 'Bois de lit ouvragé, enfilade de portes, tapis de couloir', methode: '**Vapeur sèche** dans les assemblages, froid sur le matelas', preparer: 'Laisser les portes dans leur position habituelle' },
      { l: 'Atelier ou boutique avec couchage', risque: 'Banquette d’essayage, réserve, lit pliant du fond', methode: '**Neige carbonique** sur les assises, vapeur en réserve', preparer: 'Mettre le stock textile en bacs fermés' },
      { l: 'Meublé de deux pièces vers Saint-Merri', risque: 'Convertible, tête de lit, coussins décoratifs', methode: 'Cryogénie, puis contrôle de la chambre voisine', preparer: 'Garder les messages du voyageur et leurs dates' },
      { l: 'Studio prêté à un proche', risque: 'Matelas ancien, penderie partagée, malles', methode: 'Froid sur le lit, tri des affaires stockées', preparer: 'Décider ensemble qui suit le dossier' },
      { l: 'Appartement d’une personne âgée à Saint-Gervais', risque: 'Fauteuil relax, lit haut, descente de lit', methode: 'Froid et vapeur, sans la faire sortir', preparer: 'Rassembler le linge avec un proche, une pièce à la fois' },
      { l: 'Chambre collective d’auberge', risque: 'Lits à étages, filets de rangement, casiers', methode: 'Protocole **mixte**, dortoir complet à la même heure', preparer: 'Établir la liste des lits, retirer les couvertures' },
    ],
    fin: 'Le traitement des punaises de lit d’une petite surface, studio ou T1, part de 290 € TTC, les deux passages compris. Pour un grand appartement, une boutique ou un dortoir, le devis est gratuit et s’appuie sur vos images. Regardez aussi notre page [prix des traitements](/tarifs/punaises-de-lit) avant de comparer plusieurs offres.',
  },
  guide: {
    titre: 'Prêter, échanger, accompagner, naviguer : le guide anti-punaises de lit des habitants du 4e',
    intro: 'On confie ses clés plus facilement ici qu’ailleurs, à un cousin, à une famille de Lisbonne, à une étudiante contre quelques heures de garde. Le guide s’intéresse à ces nuits que personne ne compte.',
    blocs: [
      {
        t: 'Échanger son appartement pour les vacances, sans échanger ses insectes',
        paras: [
          'Une famille portugaise s’installe chez vous deux semaines, vous occupez sa maison près de la mer. Pas d’argent, pas de bail, seulement de la confiance et deux trousseaux de clés. Ce bel arrangement a un trou : aucun des deux foyers n’a l’habitude d’inspecter un lit, et chacun craindra de vexer l’autre en posant la question.',
          'Posez-la dans le premier message, en commençant par vous. « Voici une photo de notre matelas et de notre sommier, prise ce matin. Pourriez-vous m’envoyer la même ? » **Présentée ainsi, la vérification devient une politesse.** À l’arrivée, vos valises restent dans l’entrée le temps d’un tour des couchages. Au retour, faites ce tour chez vous avant de défaire les bagages.',
          'Que faire si un insecte apparaît après l’échange ? Prévenez l’autre famille le jour où vous le découvrez, avec la photo. Elle cherchera chez elle, et vous saurez vite de quel côté se trouve le foyer. Ne débattez pas du responsable, la réponse exacte est rarement accessible. Faites traiter chacun votre logement, et gardez l’adresse : la maison près de la mer n’y est pour rien.',
        ],
      },
      {
        t: 'Pièces en enfilade : suivre une piste dans un appartement de l’île Saint-Louis',
        paras: [
          'Trois fenêtres sur le quai, deux sur la cour, et entre les deux une suite de pièces qui s’ouvrent l’une sur l’autre. Quand quelqu’un se gratte dans la chambre du fond, on traite la chambre du fond. Deux mois plus tard, le problème ressort dans le petit salon. L’insecte n’est pas revenu : il n’avait jamais quitté le couloir.',
          'Reconstituez les nuits, comme on reconstitue un emploi du temps. Qui a dormi dans le bureau à Noël ? Où s’est réfugié le mari quand il toussait ? **Chaque lit de repli est une étape possible.** Marquez-les d’une croix sur un plan, puis reliez-les : la ligne passe presque sûrement par le tapis du couloir et la portière de velours que plus personne ne remarque.',
          'Lors de la visite, laissez les portes ouvertes ou fermées comme d’habitude, afin que nous retrouvions le trajet réel. Les bois de lit sculptés demandent de la patience : les tenons, les chapeaux de colonne et la traverse cachée derrière le matelas passent à la vapeur. Les tapisseries fragiles sont traitées par le froid. Nous ne déplaçons pas une commode à marqueterie pour regarder un mur que l’on peut éclairer de côté. Prévenez-nous si une pièce est fermée à clé ou réservée à un parent absent : c’est généralement par celle-là que la piste passe, et il vaut mieux l’ouvrir au premier rendez-vous qu’au second.',
        ],
      },
      {
        t: 'Dormir derrière la boutique : quand la réserve devient une chambre',
        paras: [
          'Dans le Marais, une porte au fond du magasin ouvre parfois sur un lit pliant, un évier et une bouilloire. On y fait la sieste entre deux livraisons, un cousin y passe une semaine, un stagiaire y reste un mois. Personne ne parle de chambre, donc personne ne l’inspecte. Or une punaise de lit ne lit pas l’enseigne : un dormeur régulier et un carton entrouvert lui suffisent.',
          'Commencez par ce lit d’appoint, puis élargissez **mètre par mètre** : la banquette d’essayage, le dessous du portant, le fauteuil réservé aux accompagnants. Les vêtements neufs sous housse sont les moins exposés, les retours et les pièces prêtées le sont davantage. Isolez-les dans un bac fermé avant de les remettre en rayon. Inutile de vider la vitrine, elle ne nourrit personne.',
          'Pour un commerce, tout se joue sur l’horaire. Nous intervenons avant l’ouverture ou après la fermeture, par le froid en priorité, qui ne mouille pas le textile et ne laisse pas d’odeur en cabine. Le rideau reste baissé, une seule personne garde les clés. Au retour des clients, rien ne se voit. Et si le lit pliant n’a plus d’usage, profitez-en : la meilleure protection de votre réserve, c’est qu’on n’y dorme plus.',
        ],
      },
      {
        t: 'Trente élèves, un seul car : le professeur qui rentre de voyage',
        paras: [
          'Les établissements du quartier organisent des séjours, et le 4e reçoit lui-même des groupes en auberge. Le professeur qui compte ses élèves au pied du car n’a pas la tête à compter des insectes. Il peut toutefois éviter l’essentiel du désordre avec une réunion de dix minutes, tenue avant le départ et pas après le premier message de parents.',
          'Distribuez trois consignes. Le sac reste au sol, sur le carrelage ou sur une chaise, jamais sur le lit. Le pyjama voyage dans une pochette à part. À l’arrivée dans les chambres, deux élèves volontaires éclairent les coins de matelas, et ils adorent ça. Au retour, **les parents reçoivent la même règle le même soir** : linge à 60 °C, valise vidée dans la salle d’eau.',
          'Si une famille signale des piqûres, informez les autres sans donner de nom. Une phrase neutre suffit : « un cas possible, vérifiez les bagages ». N’exigez pas de traitement préventif chez trente personnes, ce serait inutile et coûteux. Orientez-les vers des indices concrets, comme ceux de notre article [comment savoir si on en a](/blog/comment-savoir-si-on-a-des-punaises-de-lit), et vers une photo en cas de doute.',
        ],
      },
      {
        t: 'Loger une étudiante en échange de quelques heures de garde',
        paras: [
          'La petite chambre au bout du couloir accueille chaque année une nouvelle personne. Pas de loyer, quelques trajets d’école, une soirée par semaine. L’arrangement convient à tous. Il ne dit rien en revanche de ce que l’on fait quand la nouvelle venue se réveille avec des boutons en octobre, ou quand les enfants commencent à se gratter en novembre.',
          'Préparez la chambre avant chaque arrivée comme le ferait un hôtelier scrupuleux : matelas retourné, lattes essuyées, dessous du bureau éclairé, prise de vue datée. **Accomplissez ce tour avec l’étudiante, le jour où elle pose ses affaires.** Vous établissez ensemble le point de départ. Proposez-lui aussi une machine à 60 °C pour tout ce qui sort de ses cartons, sans en faire un interrogatoire.',
          'Si l’insecte se montre, vous payez l’intervention et vous évitez les reproches. Une personne logée à titre gracieux n’osera pas réclamer ; à vous de lever la gêne. Pensez aux histoires lues le soir sur le lit des petits : ce rituel relie deux chambres mieux que n’importe quelle fissure. Les deux couchages seront examinés le même jour. Pour les plus jeunes, notre page sur [les punaises et le bébé](/blog/punaises-de-lit-bebe) précise les méthodes possibles.',
        ],
      },
      {
        t: 'Le fauteuil de nuit : quand on ne dort plus dans son lit',
        paras: [
          'Passé un certain âge, on finit parfois ses nuits assis, une couverture sur les genoux, la radio basse. Le lit est fait, impeccable, inspecté par la famille chaque dimanche. Rien. Pourtant les bras portent des marques. La punaise ne s’intéresse pas au nom du meuble : elle suit la chaleur et le souffle, et les trouve dans le **fauteuil relax du salon**.',
          'Ce siège a tout pour lui plaire. Un mécanisme articulé, une toile agrafée dessous, des accoudoirs profonds, un repose-pieds qui se replie dans le noir. Demandez à votre parent de s’asseoir ailleurs un moment, basculez doucement le dossier et regardez l’envers. Vérifiez ensuite la couverture, le coussin de nuque, la trousse à ouvrage.',
          'N’installez pas la personne dans une autre chambre pour la mettre à l’abri. Elle perdrait ses repères et vous étendriez la recherche. Le fauteuil se traite sur place, par le froid, moteur électrique débranché. Le lit est contrôlé malgré tout. Au moment de commander un nouveau siège, préférez un modèle sur pieds hauts, dont on peut voir le dessous sans se mettre à genoux.',
        ],
      },
      {
        t: 'Petites bêtes des vieux murs : ne traitez pas la mauvaise',
        paras: [
          'Un immeuble de trois siècles héberge quelques locataires à six pattes ou à huit. Une larve velue dans un tapis, un petit coléoptère rond sur le rebord de la fenêtre au printemps, une puce ramenée par le chat, un moustique dans la chambre en octobre. Chacun peut expliquer un trou dans la laine ou un bouton sur la cheville. Aucun ne se combat comme une punaise de lit.',
          'Fiez-vous au lieu avant la forme. La punaise se tient près du lit, laisse des **points noirs sur le tissu** et pique surtout les zones découvertes. La puce saute et vise les chevilles. Les acariens restent invisibles à l’œil nu et ne piquent pas ; ils provoquent des allergies. Notre comparatif [acariens ou punaises](/blog/acariens-ou-punaises-de-lit) vous aide à trancher.',
          'En cas d’hésitation, capturez l’insecte sous un ruban adhésif transparent, collez-le sur du papier blanc et photographiez-le de près. Une image nette vaut mieux que dix descriptions. Nous préférons vous répondre « ce n’en est pas une » que de lancer un traitement des punaises de lit inutile. Si c’en est une, l’échantillon vous aura déjà fait gagner une étape.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement type des punaises de lit dans le 4e : un trois-pièces, une étudiante, deux enfants',
    intro: 'Imaginons une famille du quartier Saint-Gervais. L’étudiante logée au fond du couloir a trouvé un insecte sur son oreiller, puis le cadet s’est plaint de ses bras.',
    etapes: [
      { t: 'Réunir les indices', x: 'Une photo de l’insecte, une de chaque lit, un croquis des chambres. Le tout part en un seul message au 07 68 07 72 19.' },
      { t: 'Fixer le prix et la date', x: 'Le devis indique les pièces concernées et le montant. Il est gratuit et n’engage à rien tant que les parents ne l’ont pas accepté.' },
      { t: 'Préparer sans affoler', x: 'Les enfants choisissent les peluches à laver, les adultes s’occupent des draps à 60 °C. Chacun continue de dormir à sa place.' },
      { t: 'Traiter les deux chambres', x: 'Froid sur les matelas, vapeur sur les lattes et la plinthe du couloir. La chambre des parents est inspectée le même matin.' },
      { t: 'Contrôler après l’éclosion', x: 'De dix à quinze jours séparent les visites. Le technicien reprend les cachettes connues et regarde le lit de repli du bureau.' },
      { t: 'Conserver la garantie', x: 'L’attestation est classée avec les papiers de la maison. Pendant un an, toute trace revue dans une pièce traitée déclenche notre retour.' },
    ],
  },
  choisir: {
    titre: 'Quelle société de désinsectisation appeler à Paris 4e contre les punaises de lit ?',
    intro: 'Le hasard d’une affiche dans le hall n’est pas une méthode. Voici six vérifications à la portée de tous, sans jargon ni connaissance particulière.',
    criteres: [
      { t: 'Le devis nomme les pièces', x: 'Chambre du fond, bureau, couloir : ce qui est écrit sera traité et garanti. Une mention « appartement » sans détail prête à discussion.' },
      { t: 'Le prix de départ est public', x: 'Le nôtre l’est : **290 € TTC** pour un studio ou un T1. Les autres logements reçoivent un chiffrage gratuit, avant le déplacement.' },
      { t: 'Le doute est accepté', x: 'Un exterminateur honnête demande d’abord une preuve. S’il propose de traiter sans indice, remerciez-le et raccrochez.' },
      { t: 'La formation est vérifiable', x: 'Le **Certibiocide** autorise l’emploi professionnel des insecticides. Il porte un nom et une date de validité.' },
      { t: 'La deuxième date est posée', x: 'Repartez du premier rendez-vous avec le second noté sur le calendrier. Il fait partie du forfait, pas des options.' },
      { t: 'La fin est documentée', x: 'Attestation pour un hôte, un propriétaire ou une famille ; garantie d’un an, avec les pièces couvertes. Lisez-la avant de signer.' },
    ],
  },
  faq: [
    { q: 'Faut-il parler des punaises de lit dans un échange d’appartements ?', a: 'Oui, dès les premiers messages, et dans les deux sens. Échangez une photo récente des matelas et des sommiers avant de confirmer les dates. Si vous avez eu un traitement des punaises de lit, indiquez-en la date et proposez l’attestation. Un partenaire sérieux appréciera. Reportez l’échange tant que le second passage n’a pas eu lieu, car un nouveau dormeur compliquerait le suivi.' },
    { q: 'J’ai une boutique dans le Marais : pouvez-vous intervenir hors des heures d’ouverture ?', a: 'Oui, tôt le matin ou après la fermeture, sept jours sur sept et sans majoration. Dites-nous si quelqu’un dort sur place, montrez-nous en photo la banquette, la réserve et les assises. Le froid convient aux textiles, car il ne les mouille pas. Le devis est gratuit et fixé avant la visite, avec deux passages compris.' },
    { q: 'Un fauteuil releveur électrique peut-il être traité contre les punaises ?', a: 'Oui, une fois débranché. Le froid sec s’applique sur la toile, les plis et la structure, à distance du moteur et de la télécommande. Montrez-nous le dessous du siège sur une photo. S’il s’agit d’un équipement loué ou prescrit, gardez le contact du fournisseur : il faudra l’avertir avant toute reprise ou tout échange du matériel.' },
    { q: 'Mon enfant rentre de classe de mer avec des boutons : dois-je traiter la maison ?', a: 'Non, pas sans indice chez vous. Lavez le contenu du sac à 60 °C, isolez la valise et surveillez son lit pendant quelques semaines. Des marques qui cessent dès le retour désignent le lieu du séjour. Si de nouvelles apparaissent, cherchez des points noirs sur ses draps et envoyez-nous une image avant d’acheter quoi que ce soit.' },
    { q: 'Je loge quelqu’un gratuitement : qui doit payer le traitement ?', a: 'En l’absence de bail, il n’existe pas de réponse automatique, et l’accord amiable reste la voie la plus rapide. Celui qui dispose du logement a tout intérêt à avancer la somme, car l’insecte ne s’arrêtera pas à la chambre prêtée. Pour connaître vos droits précis, appelez le 0806 706 806 ou un conseiller juridique avant d’engager un litige.' },
    { q: 'Que répondre à un voyageur qui menace d’un mauvais commentaire ?', a: 'Répondez vite, calmement, et sur les faits. Remerciez-le du signalement, demandez une photo, annoncez l’inspection et sa date. Proposez une solution pour la nuit suivante dans un logement contrôlé ; notre article sur les [locations courtes](/blog/punaises-de-lit-airbnb-location-courte-duree) vous y aidera. Une fois le traitement terminé, indiquez publiquement que l’intervention a eu lieu et qu’une attestation existe. En situation d’urgence, ne niez jamais avant d’avoir regardé.' },
  ],
}
export default plus
