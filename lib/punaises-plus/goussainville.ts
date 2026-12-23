import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95280',
  signes: {
    titre: 'Punaises de lit à Goussainville : six preuves à chercher dans un pavillon',
    intro: 'Une maison offre plus de recoins qu’un appartement, mais l’insecte n’en profite guère : il campe près de celui qui dort. Suivez les photos, chambre après chambre, en commençant par la personne la plus piquée.',
    items: [
      'Brun acajou, 5 à 7 mm, aussi mince qu’un confetti lorsqu’elle est à jeun. Dans un pavillon des **Noues**, passez la lampe sous la tringle à rideaux et derrière la tête de lit en bois plein.',
      'Entre 1,5 et 4,5 mm, translucides, avec un point rouge au centre après le repas. La couture d’un tour de lit ou d’un matelas d’enfant les retient comme un filet.',
      'Groupés par petites plaques, un millimètre chacun. Regardez la face cachée des lattes, le velours d’une chaise de chambre, l’intérieur d’un cache-sommier froncé.',
      'Des virgules et des points presque noirs. Sur le lambris d’une **chambre sous les combles**, elles suivent la rainure entre deux lames et dessinent une ligne.',
      'Elles démangent, sans signer leur auteur. Deux personnes d’un même lit réagissent différemment : l’une compte ses boutons, l’autre dort sans rien savoir.',
      'Un amas d’insectes et de peaux dans un angle fermé. Près de la **gare**, dans un logement loué meublé, retournez aussi le tiroir du chevet avant d’appeler.',
    ],
  },
  chiffres: {
    titre: 'Goussainville et les punaises de lit : ce que révèlent dix chiffres sur les maisons de la ville',
    intro: 'Ici, la maison domine, elle est grande et l’on y reste. L’Insee dessine une commune bien différente de ses voisines d’immeubles. Aucun de ces chiffres ne dénombre des punaises ; tous aident à prévoir la bonne visite.',
    lignes: [
      { i: 'Maisons', v: '6 615, soit 57,9 % du parc', x: 'Pas de palier à surveiller, mais des combles, un garage et des chambres réparties. La fouille se fait en montant, un niveau à la fois.' },
      { i: 'Cinq pièces ou plus', v: '3 149, soit 30,3 %', x: 'Près d’une résidence principale sur trois. Le nombre de lits compte plus que celui des pièces : comptez-les avant de demander un prix.' },
      { i: 'Couples avec enfants', v: '4 339 ménages, soit 41,9 %', x: 'Ils réunissent 19 944 personnes. Un enfant qui rejoint le lit des parents à trois heures du matin relie deux chambres.' },
      { i: 'Durée d’occupation des propriétaires', v: '20,5 ans en moyenne', x: 'La maison a changé de papier peint, pas toujours de sommier. Un lit de vingt ans a des coutures relâchées, donc hospitalières.' },
      { i: 'Emménagés depuis moins de deux ans', v: '632 ménages, soit 6,1 %', x: 'Très peu d’arrivées. Cherchez plutôt du côté d’un voyage, d’un invité ou d’un achat entre particuliers.' },
      { i: 'Construits de 1946 à 1970', v: '3 416, soit 33,1 %', x: 'Le gros des logements goussainvillois. Volets, coffres et plinthes de cette époque ont pu être repeints sans jamais être déposés.' },
      { i: 'Appartements', v: '4 393, soit 38,4 %', x: 'La part des immeubles grandit doucement. Pour eux, la règle du voisin contrôlé garde toute sa valeur.' },
      { i: 'Hôtels', v: '4 établissements, 248 chambres', x: 'Au 1er janvier 2026, deux affichent deux étoiles et deux en affichent trois. Des nuits courtes, des valises lourdes, des départs avant l’aube.' },
      { i: 'Moins de 15 ans', v: '7 177 habitants, soit 22,9 %', x: 'Doudous, cabanes de coussins et lits à étage : l’inspection du dimanche a tout pour devenir un jeu de lampe torche.' },
      { i: 'Personnes seules', v: '2 745 ménages, soit 26,5 %', x: 'Dans une maison familiale devenue trop vaste, on ne surveille plus que la pièce où l’on dort. C’est la bonne, à condition d’ouvrir parfois les autres.' },
    ],
    note: 'Insee, recensement de 2023, complété par le parc hôtelier de janvier 2026. Ces séries décrivent des toits et des familles. Pour les travaux portant sur l’insecte et son coût, voyez le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Maison, extension ou studio : quel traitement des punaises de lit à Goussainville ?',
    intro: 'La maison d’origine et la pièce ajoutée n’ont pas vieilli de la même façon. Ce tableau distingue ce qui a été construit, ce qui a été agrandi et ce qui se loue.',
    lignes: [
      { l: 'Pavillon de lotissement agrandi', risque: 'Jonction entre ancien mur et extension, chambre du garage', methode: '**Vapeur sèche** dans les raccords, froid sur tous les lits', preparer: 'Dessiner un plan rapide avec la date des ajouts' },
      { l: 'Combles aménagés en dortoir', risque: 'Lambris, matelas au sol, trappes des rampants', methode: 'Vapeur lame après lame, **neige carbonique** sur la literie', preparer: 'Ouvrir les trappes sans y rentrer de sacs' },
      { l: 'Studio indépendant au fond du jardin', risque: 'Convertible, meubles récupérés, longues absences', methode: 'Froid, puis contrôle de la maison principale', preparer: 'Dire qui y a dormi, et à quelles dates' },
      { l: 'Appartement près des gares', risque: 'Lit contre cloison, placard d’entrée', methode: 'Traitement de la chambre, voisins vus avec le bailleur', preparer: 'Prévenir par écrit et noter les étages' },
      { l: 'Chambre d’hôtel de passage', risque: 'Tête de lit fixe, banc à bagages, rideau occultant', methode: '**Cryogénie** chambre bloquée, contrôle des voisines', preparer: 'Laisser la literie sur place, sans la mélanger au linge propre' },
      { l: 'Grande maison à trois générations', risque: 'Quatre à six couchages, fauteuils, lits d’appoint', methode: 'Protocole **mixte**, toutes les chambres examinées', preparer: 'Coller un numéro sur chaque lit' },
    ],
    fin: 'Vous avez une véranda, une mezzanine, un sous-sol où dort un neveu ? Ajoutez-le à votre message : ce sont ces pièces oubliées qui font revenir le problème. Le devis est gratuit et le prix connu avant notre arrivée ; ce qui le compose est détaillé dans nos [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre en pavillon à Goussainville sans punaises de lit : le guide pièce par pièce',
    intro: 'Du garage devenu chambre au vestiaire d’aéroport, huit chemins possibles et la manière de les couper.',
    blocs: [
      { t: 'La chambre du garage : là où l’ancienne maison rencontre la nouvelle', paras: [
        'Au fil du siècle, les pavillons nés du lotissement de 1923 ont grandi par petits bouts. On a monté deux murs, posé un plafond de plaques, percé une porte dans l’ancien pignon. À cet endroit précis, deux constructions se touchent sans jamais se souder : il reste un joint, masqué par une baguette.',
        'Si le lit de l’aîné est contre cette baguette, commencez là. Passez une feuille de papier dans la fente ; si elle entre, un insecte plat entre aussi. Éclairez ensuite la marche qui rattrape la différence de niveau. Les anciennes portes de garage condamnées méritent un regard, car leur isolation est parfois tenue par quelques tasseaux derrière lesquels rien n’est fermé.',
        'Cette chambre a un autre défaut : on l’équipe avec ce que la maison ne veut plus. Le vieux matelas, la commode de la cave, le tapis du salon. Le premier traitement consiste à lui donner un vrai lit, écarté du mur. Si l’infestation est avérée, le traitement des punaises de lit suit la même logique : la vapeur sèche longe le raccord sur toute sa longueur. Ne le rebouchez qu’**après le second passage**, avec un mastic souple qui accepte les mouvements des deux bâtiments.',
      ] },
      { t: 'Travailler sur la plateforme de Roissy : ce qui entre par la porte de service', paras: [
        'Bagagiste, agent d’entretien, personnel de cabine, hôtesse d’accueil : l’aéroport voisin fait vivre une partie de la ville. Toucher des valises toute la journée n’équivaut pas à dormir près d’elles. L’insecte n’a ni le temps ni l’envie de changer d’hôte sur un tapis roulant. Il existe malgré tout deux moments à soigner.',
        'Le premier est la pause, quand la veste sert d’oreiller dans une salle de repos. Le second est l’escale, pour ceux qui dorment à l’hôtel plusieurs nuits par mois. Dans les deux cas, l’affaire se règle à la maison. Le vêtement de travail se retire dans l’entrée ou la buanderie et rejoint une panière fermée. La valise de cabine a son étagère au garage et **ne connaît pas la chambre**.',
        'Dormir le jour change aussi la façon de détecter. Une punaise profite du sommeil, pas de l’horloge ; quelqu’un qui rentre à sept heures peut se faire piquer à dix heures, volets clos. Regardez vos draps au lever, quel que soit le moment, et ne concluez pas qu’il s’agit d’un moustique parce qu’il fait grand jour. Notre dossier sur les [punaises de lit au travail](/blog/punaises-de-lit-au-travail) précise ce que l’on peut demander à un employeur.',
      ] },
      { t: 'La nuit d’avant le vol : quatre hôtels, un réveil à quatre heures', paras: [
        'On arrive tard, on repart tôt, on ne défait presque rien. C’est l’argument que l’on se donne pour ne pas inspecter. Pourtant, la valise passe cette courte nuit ouverte, à côté du lit, avant de voyager jusqu’à votre destination et peut-être chez ceux qui vous accueillent.',
        'Gardez-la fermée, dressée sur le carrelage de la salle d’eau. Sortez à l’avance une pochette avec le nécessaire du lendemain. Un regard sur les deux angles hauts du matelas, un autre sur le banc à bagages, dont les sangles sont le vrai point faible, et vous pouvez régler votre alarme. Total : moins d’une minute.',
        'Pour l’exploitant, la clientèle de transit pose un problème de mémoire. Le client piqué s’en aperçoit à l’autre bout du monde et n’écrit pas toujours. Ne comptez donc pas sur les plaintes : organisez votre propre contrôle, chambre par chambre, selon un roulement affiché à l’office. En cas de trace, bloquez la chambre et faites voir les deux mitoyennes. Le froid permet de traiter la literie sans odeur persistante, et l’attestation complète votre registre. La page [professionnels](/professionnels) décrit cet accompagnement.',
      ] },
      { t: 'Le lit des parents à trois heures du matin : quand les enfants migrent', paras: [
        'Un cauchemar, un verre d’eau, et voilà le petit installé entre vous deux avec son lapin en peluche. Le matin, le lapin repart dans l’autre sens. Dans une maison de cinq pièces, ces allers-retours nocturnes sont la seule circulation régulière entre les chambres, et personne ne pense à la raconter.',
        'Racontez-la. Lors d’une infestation, elle explique pourquoi deux chambres éloignées sont touchées alors que celle du milieu reste saine. Pendant la durée du traitement, choisissez un seul sens : c’est le parent qui se déplace et s’assied au bord du lit de l’enfant, sans couverture ni oreiller. Le lapin, lui, reste à résidence, après un séjour de 72 heures au moins à −20 °C.',
        'Ne transformez pas la situation en secret. Un enfant de six ans comprend très bien que de petits insectes se cachent dans les coutures et que des gens viennent s’en occuper. Il supporte moins bien les messes basses. Donnez-lui une mission, tenir la lampe ou compter les lattes. Pour les plus jeunes, notre page sur les [punaises de lit et les bébés](/blog/punaises-de-lit-bebe) répond aux questions sur la peau et la chambre.',
      ] },
      { t: 'Trois générations, un seul escalier : décider qui coordonne', paras: [
        'Les grands-parents au rez-de-chaussée, le couple à l’étage, les cousins sous les toits le temps d’une formation. La maison est pleine, vivante, et chacun a ses habitudes de lessive. Le jour où l’on découvre une punaise, tout le monde agit en même temps, avec de bonnes intentions et trois méthodes contradictoires.',
        'Nommez une personne, une seule, pour parler au technicien et tenir la liste. Cette liste a trois colonnes : le lit, le dormeur, la date des premières marques. Elle permet de voir d’un coup d’œil si le problème monte ou descend. Interdisez pendant deux semaines les échanges de couettes et les siestes sur le lit des autres.',
        'La machine à laver devient le goulot. Donnez un jour à chaque étage plutôt qu’une journée de folie à tous, et refermez le sac propre dans la buanderie même. Le grand-père qui refuse de quitter son fauteuil n’a pas à le faire : on contrôle le siège pendant qu’il prend son café à la cuisine. Une **grande famille** n’est pas plus difficile à traiter qu’une petite. Prévoyez simplement un repas froid et un salon dégagé le jour de la visite, pour que chacun ait où se poser. Elle demande seulement que quelqu’un tienne le crayon.',
      ] },
      { t: 'Le studio du jardin et la chambre louée : qui dort chez vous ?', paras: [
        'Un étudiant, un collègue en mission, une nièce qui cherche un appartement : la petite dépendance rend service et paie une partie des charges. Entre deux occupants, elle reste fermée, volets baissés, parfois tout un hiver. Le nouveau venu ouvre la porte et la première nuit devient un test.',
        'Prenez les devants. Au départ de chaque occupant, relevez le matelas et laissez-le debout pendant l’état des lieux ; vérifiez le mécanisme du convertible en le dépliant jusqu’au bout. Une literie fournie doit rester simple : sommier à lattes visibles, housse claire et lavable, pas de tour de lit. La dépense est modeste et chaque contrôle dure cinq minutes. Glissez dans le livret d’accueil une ligne sur la conduite à tenir en cas de doute, avec votre numéro : on vous préviendra plus tôt.',
        'Si vous louez, vous êtes bailleur, avec les obligations qui vont avec : le logement remis doit être exempt de nuisibles, comme le veut la loi du 6 juillet 1989. En cas de doute, faites inspecter **le studio et la maison**. Les allées et venues avec un panier de linge ou un ordinateur créent un pont entre les deux, même à travers une pelouse. Demandez que le devis distingue les deux, pour savoir ce que coûte chacun.',
      ] },
      { t: 'Match à l’extérieur, stage de trois jours : le sac de sport au retour', paras: [
        'Un gymnase ne loge personne, un vestiaire non plus. Le tournoi avec deux nuits en centre d’hébergement, c’est autre chose : lits superposés, sacs entassés, vingt maillots mélangés. L’enfant rentre ravi, sale et endormi. Son sac traverse la maison et finit à plat sous son lit, fermeture ouverte.',
        'Arrêtez le sac dans le garage. Le contenu passe du sac au tambour, y compris la serviette oubliée dans la poche latérale. Les protège-tibias et les chaussures restent au sec, à l’écart ; le sac vide se retourne et s’inspecte aux coutures du fond, sous la plaque rigide qui lui donne sa forme.',
        'Si l’entraîneur signale un cas dans le groupe, remerciez-le et surveillez le lit pendant un mois. Ne vous précipitez pas sur une bombe **préventive** : on ne traite pas un insecte absent. Un drap clair, un contrôle hebdomadaire et une photo au premier doute protègent mieux. Vous pouvez aussi équiper le matelas d’une housse intégrale, dont l’intérêt et les limites sont expliqués dans notre article sur la [housse anti-punaises](/blog/housse-anti-punaises-de-lit).',
      ] },
      { t: 'Le sous-sol, l’abri, le bûcher : ce que l’on accuse à tort', paras: [
        'Quand on habite une maison, on soupçonne le dehors. Les champs, le tas de bois, l’abri humide où dort le chat. La punaise de lit ne vient pas de là. Elle n’a pas de terrier, ne niche pas dans la terre et ne remonte pas d’une cave à vin. Il lui faut un dormeur, à portée de marche, nuit après nuit.',
        'Inutile donc de traiter la pelouse ou de vider la remise. En revanche, ne faites pas de ces lieux une solution de repli. Le matelas suspect rangé derrière la tondeuse, les coussins de canapé posés sur l’établi, c’est l’insecte que l’on met en réserve. Un adulte peut jeûner plusieurs mois, le temps que vous oubliiez pourquoi ces coussins étaient là.',
        'La règle est donc simple à retenir : **rien ne quitte la chambre avant la visite**. Ni vers le garage, ni vers la déchetterie. Le technicien juge ce qui se garde, et la réponse surprend les pessimistes. Si un objet doit vraiment partir, il voyage emballé, scellé, avec une inscription claire sur le sac. Vous évitez à un passant de rapporter chez lui ce que vous venez de chasser. Et le chat ? Son coussin, s’il est posé sur un lit, se lave à 60 °C comme le reste.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Un pavillon goussainvillois, deux passages : le traitement des punaises de lit pas à pas',
    intro: 'Situation type : cinq pièces sur deux niveaux, un couple, deux enfants, une grand-mère au rez-de-chaussée. Les traces se trouvent à l’étage.',
    etapes: [
      { t: 'On compte les lits', x: 'Quatre lits, un convertible. Ce décompte part avec les photos au 07 68 07 72 19 ; il vaut mieux qu’une surface en mètres carrés.' },
      { t: 'On chiffre', x: 'Devis gratuit, chambres de l’étage traitées, rez-de-chaussée contrôlé. Le prix est fixé avant que quiconque ne prenne la route.' },
      { t: 'On prépare sans déménager', x: 'Le linge de lit passe à 60 °C, étage par étage. Rien ne descend au garage. L’escalier reste dégagé pour le matériel.' },
      { t: 'On traite de haut en bas', x: 'Literie au froid, lambris et plinthes à la vapeur. Un insecticide appliqué par un technicien Certibiocide complète si la colonie s’est installée dans les murs.' },
      { t: 'On vit normalement', x: 'Chacun dans son lit, sans produit supplémentaire. Le vendredi, tour des draps avec la lampe, enfants compris s’ils le souhaitent.' },
      { t: 'On vérifie, puis on oublie', x: 'Le second passage a lieu 10 à 15 jours plus tard. Attestation en main, vous gardez un an de garantie et une chambre où l’on rit de nouveau.' },
    ],
  },
  choisir: {
    titre: 'Goussainville : quelle entreprise pour traiter une maison infestée de punaises de lit ?',
    intro: 'Une maison coûte plus à traiter qu’un studio, et l’erreur aussi. Le traitement des punaises de lit engage toute la famille. Demandez ces six éléments à la société de désinsectisation que vous avez au téléphone.',
    criteres: [
      { t: 'Un chiffrage au lit près', x: 'Le professionnel doit connaître le nombre de chambres et de couchages. Un prix au mètre carré de façade n’a aucun sens pour une punaise.' },
      { t: 'Une somme de départ claire', x: 'La nôtre : **290 € TTC** pour un studio ou un T1, deux passages compris. Une maison reçoit un devis écrit, sans frais.' },
      { t: 'Une visite de toute la maison', x: 'Même si une seule chambre est touchée, les autres doivent être regardées. Traiter peu est possible, inspecter peu ne l’est pas.' },
      { t: 'Une technique par matériau', x: 'Lambris, mousse, métal : la réponse change. Un exterminateur doit pouvoir dire où il emploiera le froid, la vapeur ou un produit.' },
      { t: 'Un certificat et un nom', x: 'Le **Certibiocide** se rattache à une personne. Demandez-le avant la première pulvérisation, pas après.' },
      { t: 'Un engagement dans le temps', x: 'Garantie d’un an et attestation. En cas d’urgence, une ligne joignable sept jours sur sept, au même tarif le dimanche soir que le mardi matin.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles venir du jardin ou des champs ?', a: 'Non, la punaise de lit vit à l’intérieur, près de ceux qui dorment. Les insectes que l’on trouve sur les plantes ou les façades appartiennent à d’autres espèces. Cherchez plutôt une valise, un meuble d’occasion ou un invité récent. Traiter la pelouse n’aurait aucun effet sur votre chambre.' },
    { q: 'Faut-il traiter toute la maison si une seule chambre a des punaises de lit ?', a: 'Pas forcément : toutes les chambres sont inspectées, mais seules celles où l’on trouve l’insecte sont traitées. Cette distinction compte pour le budget. Elle suppose de nous dire où dort chaque personne, y compris les nuits exceptionnelles sur le canapé, afin qu’aucun couchage ne passe à travers.' },
    { q: 'Un matelas posé au sol attire-t-il davantage les punaises de lit ?', a: 'Il ne les attire pas plus, il leur facilite l’accès. Sans pieds ni sommier, l’insecte passe directement de la plinthe à la couette. Relevez le matelas dans la journée, éloignez-le du mur, contrôlez son dessous chaque semaine. Un simple cadre à lattes améliore déjà la surveillance et l’aération.' },
    { q: 'Je pars travailler à l’étranger deux mois : la maison vide se débarrassera-t-elle seule des punaises ?', a: 'Non, deux mois sans dormeur ne suffisent pas : un adulte peut patienter plusieurs mois. À votre retour, la première nuit relancerait le cycle. Programmez les deux passages avant votre départ, ou confiez les clés à un proche qui ouvrira au technicien et recevra l’attestation pour vous.' },
    { q: 'Les punaises de lit résistent-elles au chauffage poussé à fond ?', a: 'Oui, un chauffage domestique ne les élimine pas. Entre 21 et 27 °C, elles se développent même au mieux. La chaleur ne devient utile que concentrée, dans un lave-linge à 60 °C ou au contact de la vapeur sèche. Monter le thermostat augmente la facture et accélère l’éclosion des œufs.' },
    { q: 'Peut-on garder une couette en plume après une infestation ?', a: 'Oui, si elle supporte un lavage à 60 °C ou un passage au congélateur à −20 °C pendant 72 heures au moins. Pliez-la lâchement dans son sac pour que le froid la traverse. À défaut, laissez-la sur le lit le jour de la visite : la neige carbonique traite aussi les textiles.' },
  ],
}
export default plus
