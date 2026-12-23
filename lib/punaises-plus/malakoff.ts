import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92046',
  signes: {
    titre: 'Malakoff : six traces de punaises de lit, entre clic-clac, plancher ouvrier et cour partagée',
    intro: 'À Malakoff, le lit n’est pas toujours un lit : banquette, clic-clac, matelas sur mezzanine. L’enquête commence donc par une question simple, où dort-on vraiment ici ? Elle se poursuit avec ces six repères.',
    items: [
      'Elle court, elle ne saute pas et ne vole pas. Dans un clic-clac, vous la surprendrez au niveau des pivots métalliques ou sous la bande agrafée du dossier.',
      'Pâles, minces, presque invisibles sur un coton écru. Après un repas, un point rouge apparaît au milieu du corps : c’est lui que l’on remarque.',
      'Rangés dans la rainure d’une lame de plancher ou sous un liseré, ils brillent un peu à la lampe rasante. Un ongle les écrase sans les décoller.',
      'Sur le mur blanc d’un ancien atelier, elles forment de petits semis à mi-hauteur, près de la mezzanine. Sur un tissu sombre, passez un coton humide : il brunit.',
      'Deux locataires, un seul marqué ? Ce n’est pas une preuve d’erreur. Certaines peaux restent muettes ; les draps, eux, parlent pour tout le monde.',
      'Un amas dans un angle, avec des mues craquantes et des taches superposées. **Dans une maison de cour, regardez aussitôt l’autre face du même mur**, côté voisin si possible.',
    ],
  },
  chiffres: {
    titre: 'Malakoff, ville de locataires : neuf chiffres qui comptent face aux punaises de lit',
    intro: 'Près de deux ménages sur trois louent leur logement, un sur deux ou presque vit seul, et les deux-pièces tiennent une place à part. Ces trois traits suffisent à dessiner la visite type d’un technicien dans la commune.',
    lignes: [
      { i: 'Ménages locataires', v: '9 715, soit 65,0 %', x: 'Avant de commander quoi que ce soit, on écrit donc au bailleur. Gardez l’accusé de réception avec les photos.' },
      { i: 'Dont logements HLM loués vides', v: '6 177, soit 41,3 %', x: 'La part progresse depuis 2012, où elle était de 39,3 %. Un même organisme peut suivre plusieurs paliers.' },
      { i: 'Deux-pièces', v: '4 395, soit 29,4 %', x: 'Le séjour y sert de seconde chambre. On inspecte la banquette avec le même sérieux que le lit.' },
      { i: 'Personnes seules', v: '7 032, soit 46,6 % des ménages', x: 'Un unique dormeur, donc un foyer groupé autour de lui : pris tôt, le traitement reste concentré.' },
      { i: 'Résidences d’avant 1919', v: '1 004, soit 6,8 %', x: 'Des planchers et des escaliers qui ont plus d’un siècle, avec des joints assez larges pour abriter une ponte.' },
      { i: 'Résidences de 1919 à 1945', v: '3 014, soit 20,4 %', x: 'Un logement sur cinq date de cette période : murs mitoyens, petites pièces, placards sous l’escalier.' },
      { i: 'Maisons', v: '2 294, soit 13,9 %', x: 'Pas de palier, mais une cour, un appentis, un mur que l’on partage avec la famille d’à côté.' },
      { i: 'Hôtels au 1er janvier 2026', v: '6 hôtels, 373 chambres', x: 'Un seul établissement en réunit 233. Les plus petits se partagent le reste, avec des équipes réduites.' },
      { i: 'Résidences de tourisme', v: '2 résidences, 358 places', x: 'On y reste des semaines, on y cuisine, on y range ses vêtements : le contrôle va plus loin que le matelas.' },
    ],
    note: 'Données Insee : recensement de 2023, hébergements au 1er janvier 2026. Elles parlent de baux, de murs et de chambres. Aucune ne mesure les punaises de lit, dont l’ampleur nationale est présentée dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'De la maison de cour au T2 en HLM : adapter le traitement des punaises de lit à Malakoff',
    intro: 'Regardez la colonne du milieu avant celle de la méthode. Savoir où l’insecte se tient vous évite de tout retourner pour rien.',
    lignes: [
      { l: 'Deux-pièces avec clic-clac dans le séjour', risque: 'Pivots, bande agrafée, coffre à couvertures', methode: '**Neige carbonique** dans le mécanisme ouvert, vapeur au sol', preparer: 'Vider le coffre, laisser la banquette dépliée' },
      { l: 'Maison ouvrière mitoyenne', risque: 'Plancher, placard sous l’escalier, mur commun', methode: '**Vapeur sèche** marche après marche, contrôle du mur partagé', preparer: 'Dégager le placard, avertir la maison voisine' },
      { l: 'Ancien atelier habité', risque: 'Poutrelles, rideaux épais, étagères de matériaux', methode: 'Froid sur les textiles, inspection en hauteur', preparer: 'Dégager l’échelle, couvrir outils et pièces fragiles' },
      { l: 'Logement social d’un grand ensemble', risque: 'Chambre, gaine, appartement superposé', methode: 'Protocole **mixte** si plusieurs logements sont concernés', preparer: 'Remettre au bailleur la liste des étages qui se plaignent' },
      { l: 'Studio près de la faculté de droit', risque: 'Lit contre le mur, manuels, penderie ouverte', methode: 'Cryogénie complète, sans humidité sur les livres', preparer: 'Regrouper les cours dans un bac, fermer la penderie' },
      { l: 'Appartement loué à la semaine', risque: 'Canapé-lit, porte-bagages, placard d’entrée', methode: 'Intervention entre deux séjours, contrôle à la suite', preparer: 'Suspendre les réservations jusqu’au second passage' },
    ],
    fin: 'Le devis est gratuit, sur photo ou au 07 68 07 72 19, et le montant est connu avant la visite. Pour comparer les techniques une à une, lisez [avec ou sans insecticide](/blog/punaises-de-lit-sans-insecticide).',
  },
  guide: {
    titre: 'Malakoff sans punaises de lit : guide des petits logements, des cours et des séjours provisoires',
    intro: 'Vivre serré, partager un mur, louer pour trois mois, travailler le tissu chez soi : chaque situation malakoffiote a sa parade, et aucune ne demande de tout jeter.',
    blocs: [
      {
        t: 'La cour commune : table, linge et chaises longues',
        paras: [
          'Une cour rassemble. On y étend une lessive, on y sort une table au printemps, les enfants passent d’une porte à l’autre. Rassurez-vous, le pavé n’est pas un milieu pour la punaise de lit : elle veut un dormeur, de la pénombre et un recoin sec. Un repas entre voisins ne la répand pas. Ni le linge qui sèche au soleil, ni la balançoire, ni le chat qui traverse le muret n’ont à être soupçonnés.',
          'Le mobilier de jardin, lui, demande un peu d’attention quand il rentre. Un matelas de transat remisé l’hiver sous un lit, une banquette d’appentis qui remonte dans la chambre d’amis, un coussin prêté puis rendu : voilà les vrais passages. Rangez ces textiles dans une housse zippée, à l’écart des couchages, et lavez les enveloppes avant la première nuit d’usage.',
          'Quand un foyer de la cour est touché, le plus utile est une conversation au soleil. Qui a une chambre contre ce mur ? Qui a reçu un meuble de qui ? En dix minutes, on sait quelles portes ouvrir au technicien. Deux maisons accolées gagnent à fixer des dates rapprochées, avec chacune son devis, car l’état des lieux n’est jamais le même des deux côtés. Notez aussi les travaux récents : un tuyau commun remplacé laisse parfois un trou que personne n’a rebouché.',
        ],
      },
      {
        t: 'Le clic-clac, ce lit que l’on oublie d’appeler un lit',
        paras: [
          'Avec 4 395 deux-pièces, Malakoff compte des salons où quelqu’un dort chaque nuit. La banquette n’a pas toujours de drap-housse, on la referme au réveil, et tout ce qui s’y trouve reste au chaud jusqu’au soir. Elle cumule donc les avantages pour l’insecte : un dormeur, l’obscurité, du métal ajouré, de la mousse.',
          'Pour l’inspecter, ouvrez-la à plat, puis retirez les housses. Regardez la fente centrale en premier. Continuez par les pivots, la bande de tissu noir agrafée au dos et les patins. Passez une vieille carte rigide sous le galon : ce qui ressort se photographie sur une feuille de papier. Terminez par le coffre, où dorment les couvertures d’appoint : secouez-les au-dessus de la baignoire, pas dans la pièce.',
          'Lourde, encombrante, elle ne descendra pas l’escalier, et elle n’a pas à le faire. La cryogénie agit au contact, à environ −78 °C, dans les replis où une main ne passe pas. Une fois le [traitement par le froid](/services/cryogenie-punaises-de-lit) terminé, prenez l’habitude de laisser la banquette ouverte une heure le matin, volets levés. Vous verrez plus vite une tache, et la literie séchera. D’autres modèles sont passés en revue dans notre article sur le [canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'Trois mois en résidence hôtelière : poser ses valises sans s’étaler',
        paras: [
          'La commune compte deux résidences de tourisme, soit 358 places. On y loge entre deux baux, le temps d’une mission ou d’un chantier dans l’appartement. Au bout d’une semaine, on ne se sent plus de passage : le dressing est rempli, le lit défait, la valise glissée dessous. C’est ce dernier geste qu’il faut éviter.',
          'À l’arrivée, gardez tous les bagages dans la salle d’eau et accordez dix minutes à la chambre. Le matelas se soulève aux quatre coins ; la tête de lit s’éclaire par le côté ; les tiroirs se retirent. Rien à signaler ? Installez-vous, mais gardez les valises fermées, debout, loin du couchage. Une étagère suffit pour les vêtements de la semaine ; le reste attend dans un sac clos, que vous n’ouvrirez qu’en cas de besoin.',
          'Répétez ce contrôle chaque fois que l’on change les draps. Si une tache apparaît, prévenez la réception le matin même, demandez une autre chambre qui ne soit ni accolée ni superposée, et ne déménagez aucun textile sans l’avoir passé à 60 °C. Vous partez bientôt vers votre nouveau logement : c’est le pire moment pour faire semblant de n’avoir rien vu. La conduite à tenir figure dans [punaises à l’hôtel, que faire](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Coudre, peindre, répéter chez soi : l’atelier et la chambre dans la même pièce',
        paras: [
          'Les anciens ateliers de Malakoff ont gardé l’esprit du travail manuel. On y trouve des rouleaux de tissu, des châssis, des housses d’instruments, un vieux fauteuil de pose. Rien de cela n’attire l’insecte par soi-même, mais tout ce qui se plie et se superpose près d’un lit peut le cacher.',
          'Séparez les fonctions, même dans trente mètres carrés. Un rideau ne suffit pas ; laissez plutôt un passage libre, balayé, entre le couchage et les étagères. Rangez les étoffes en bacs fermés, la date notée dessus. Les chutes conservées depuis des années partent à la benne avant le traitement des punaises de lit, car elles compliquent la recherche plus qu’elles ne serviront.',
          'Un modèle, un musicien, une troupe viennent chez vous ? Prévoyez une patère à l’entrée et une chaise en bois. Et si l’on vous confie un costume ancien ou un fauteuil à retapisser, ouvrez l’ouvrage dehors ou au-dessus d’un drap clair, jamais sur le lit. Une garniture se démonte bande par bande ; la moindre mue doit arrêter la main. Glissez-la dans un sachet transparent, prenez la photo, refermez l’ouvrage. Le client préférera un retard à une mauvaise surprise livrée avec son siège.',
        ],
      },
      {
        t: 'Votre propriétaire tarde : construire un dossier qui tient debout',
        paras: [
          'Dans une commune où 65,0 % des ménages sont locataires, le sujet n’est pas anecdotique. La loi du 6 juillet 1989, dans son article 6, impose un logement exempt de nuisibles. Reste à faire bouger les choses, et un dossier ordonné y parvient mieux que la colère.',
          'Ouvrez une chemise. Première page : une chronologie, avec la date de la première trace, celle du premier message, celle de chaque réponse. Deuxième page : trois photos imprimées, légendées. Troisième page : le devis de l’entreprise, qui montre que la solution existe et combien elle coûte. Quatrième page, si vos voisins sont concernés : leurs prénoms, avec leur accord, et l’étage. Le reste est superflu, y compris les captures d’écran de vos lessives.',
          'Envoyez l’ensemble en recommandé, puis appelez le 0806 706 806 pour connaître vos recours si rien ne vient. Continuez à protéger le logement entre-temps : ne jetez pas le lit, ne multipliez pas les sprays, ne cessez pas de payer votre loyer sans conseil juridique. Un traitement des punaises de lit repoussé de deux mois coûte plus cher à tout le monde, et c’est un argument que le bailleur entend. L’attestation finale rejoindra la chemise, que vous garderez jusqu’à votre départ.',
        ],
      },
      {
        t: 'Échanger, sous-louer, prêter son studio : qui dort dans mes draps ?',
        paras: [
          'Un stage à l’étranger, un ami d’ami qui cherche un toit pour dix jours, un étudiant qui reprend la chambre en été. Dans une ville étudiante, les clés circulent. Chaque dormeur apporte son sac, repart avec, et personne ne sait dire ensuite d’où venait l’insecte.',
          'Avant de laisser votre lit, faites cinq photos : matelas découvert, quatre coins, tête de lit, banquette ouverte, bas du mur. Au retour, refaites les mêmes. Cette paire d’images évite les accusations. Elle dit l’état du lit avant, l’état du lit après, et chacun s’en trouve protégé. Demandez que l’invité utilise ses propres draps, et prévoyez une étagère vide pour que son sac ne finisse pas sous le lit.',
          'Vérifiez aussi ce que votre bail autorise : sous-louer sans accord écrit vous mettrait en mauvaise posture le jour où un traitement devient nécessaire. Si vous découvrez une trace en rentrant, prévenez l’occupant précédent. Il a peut-être la même chez lui, et votre message lui fera gagner un temps précieux. Et si c’est vous qui dormez ailleurs cet été, appliquez la même politesse : bagage au sol carrelé, photos à l’arrivée, lit refait au départ.',
        ],
      },
      {
        t: 'Près d’un ménage sur deux vit seul : l’art de ne pas trop en faire',
        paras: [
          'Seul face à une punaise, on passe vite du doute à l’excès. Cinq lessives par jour, le parquet lavé à l’alcool, le matelas sur le trottoir à minuit. L’énergie est là, elle est simplement mal placée. Un insecte logé dans une vis de sommier ne craint ni la serpillière ni l’insomnie. Pire, l’agitation brouille les traces dont le technicien aura besoin pour remonter jusqu’au foyer.',
          'Choisissez trois actions et tenez-vous-y. Un : lavez les draps à 60 °C une fois par semaine. Deux : dégagez le dessous du lit et n’y remettez rien. Trois : envoyez la photo, prenez rendez-vous, puis occupez-vous d’autre chose. L’insecte ne transmet pas de maladie connue, selon l’Anses ; il gâche les nuits, et c’est déjà bien assez.',
          'Parlez-en à quelqu’un. Pas pour obtenir un conseil miracle, mais pour ne pas rester seul avec cette histoire. Une sœur, un collègue, la voisine du dessous qui a connu la même chose il y a deux ans : la gêne fond dès qu’on la partage. Le jour du passage, un proche peut vous tenir compagnie et vous aider à refaire le lit. S’il y a **urgence**, parce que vous ne tenez plus ou qu’un enfant vient dormir chez vous, dites-le en appelant : nous proposons le premier créneau libre, week-end compris. Le soir, dormez dans votre lit : c’est là que l’on constate, nuit après nuit, que les choses rentrent dans l’ordre. Si le sommeil tarde à revenir, un médecin peut vous aider, sans qu’il soit question d’insecte.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement type des punaises de lit à Malakoff, raconté depuis une maison de cour',
    intro: 'Imaginons un couple locataire d’une petite maison ouvrière, chambre à l’étage, clic-clac au rez-de-chaussée pour les amis.',
    etapes: [
      { t: 'La découverte', x: 'Un insecte dans la rainure du plancher. Une pièce posée à côté donne l’échelle sur la photo, qui part sur WhatsApp avant même le café.' },
      { t: 'Deux courriers', x: 'Notre devis gratuit d’un côté, la lettre au propriétaire de l’autre. Les voisins de cour sont mis au courant le même week-end.' },
      { t: 'Les préparatifs', x: 'Le placard sous l’escalier est vidé, le linge lavé, la banquette laissée dépliée. Le bois reste sec : inutile de lessiver les marches.' },
      { t: 'Première séance', x: 'Vapeur dans le plancher et l’escalier, froid sur le lit et le mécanisme du clic-clac. Le mur partagé est examiné sur toute sa longueur.' },
      { t: 'Deuxième séance', x: 'Entre le dixième et le quinzième jour, le technicien reprend le même parcours et cherche les larves apparues depuis.' },
      { t: 'Un an de recul', x: 'L’attestation est transmise au bailleur. Pendant douze mois, un insecte retrouvé dans une pièce traitée ouvre droit à la garantie.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Malakoff : comment choisir l’entreprise qui viendra chez vous',
    intro: 'Vous n’avez pas à devenir spécialiste. Vérifiez ces six points, dans l’ordre où ils se présentent, du premier appel au dernier papier.',
    criteres: [
      { t: 'Au téléphone', x: 'On vous questionne sur vos couchages, y compris le canapé. Une société de désinsectisation qui annonce un prix sans rien demander n’a pas compris votre logement.' },
      { t: 'Sur le devis', x: 'Un montant, des pièces, deux dates. Le nôtre démarre à **290 € TTC** pour un studio ou un T1, et il est gratuit pour toutes les surfaces.' },
      { t: 'À la porte', x: 'Le technicien donne son nom, montre son **Certibiocide** et fait le tour des lieux avant de sortir le moindre appareil.' },
      { t: 'Pendant le travail', x: 'Vous savez ce qui est appliqué et où. Un exterminateur doit pouvoir vous montrer un œuf, une mue, une tache, et vous dire pourquoi il choisit le froid ou la vapeur.' },
      { t: 'Deux semaines après', x: 'Il revient. Ce second rendez-vous est prévu dès le départ et déjà compris dans le prix.' },
      { t: 'Au moment de partir', x: 'Attestation datée, garantie écrite d’un an sur les pièces traitées. Pour un locataire, ces deux feuilles valent de l’or.' },
    ],
  },
  faq: [
    { q: 'Peut-on dormir sur un clic-clac infesté en attendant le technicien ?', a: 'Oui, si c’est votre couchage habituel. Changer de place entraînerait l’insecte ailleurs. Ôtez les coussins inutiles, lavez les draps à 60 °C, éloignez la banquette du mur et ne laissez rien traîner au sol. Une housse intégrale limite les cachettes sur un matelas, mais elle s’adapte mal à une banquette pliante : mieux vaut attendre le traitement des punaises de lit.' },
    { q: 'Mon propriétaire peut-il m’imposer son entreprise ?', a: 'Puisqu’il paie, il choisit en général le prestataire. Vous pouvez demander à voir le devis, le nombre de passages et la certification du technicien, et proposer le vôtre s’il n’a personne. L’important est qu’une seconde visite soit prévue. Refuser l’accès au logement jouerait contre vous, sauf raison sérieuse exposée par écrit.' },
    { q: 'Les punaises de lit passent-elles par une cour ou un jardin ?', a: 'Pratiquement pas. Elles ne vivent pas dehors et n’ont aucune raison de traverser un espace éclairé sans dormeur. Entre deux maisons accolées, le trajet se fait plutôt par le mur commun, un tuyau, un plancher, ou dans un objet prêté. Si votre voisin est touché, inspectez d’abord la chambre qui borde sa maison.' },
    { q: 'Le tissu et la laine que je stocke peuvent-ils être infestés ?', a: 'Seulement s’ils se trouvent près d’un couchage ou viennent d’un logement contaminé. La punaise ne mange pas les fibres, contrairement aux mites et aux anthrènes : elle s’y cache. Un trou dans un pull indique donc un autre insecte. Notre article sur les [cachettes](/blog/ou-se-cachent-les-punaises-de-lit) vous aide à regarder au bon endroit. Lavez ce qui supporte 60 °C, congelez les petites pièces à −20 °C pendant 72 heures au moins, et stockez en bacs fermés.' },
    { q: 'Combien de temps faut-il surveiller après un séjour en résidence hôtelière ?', a: 'Un mois environ. Entre 21 et 27 °C, c’est le temps nécessaire pour qu’un œuf donne un adulte, donc pour qu’un passager discret devienne visible. Regardez vos draps au lever et les coutures du matelas chaque semaine. Lavez dès le retour tout le contenu des bagages à 60 °C, puis aspirez la valise avant de la ranger.' },
    { q: 'Le bruit et l’odeur vont-ils gêner mes voisins de cour ?', a: 'Très peu. La vapeur et la neige carbonique s’entendent, comme tout appareil en marche, mais elles ne laissent pas d’odeur de produit. Vous n’avez pas à annoncer la visite, même si c’est utile quand un mur est partagé. Un véhicule discret est possible si vous le demandez en prenant rendez-vous.' },
  ],
}
export default plus
