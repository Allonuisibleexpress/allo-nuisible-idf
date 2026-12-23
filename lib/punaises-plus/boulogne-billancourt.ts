import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92012',
  signes: {
    titre: 'Punaises de lit à Boulogne-Billancourt : six photos pour ne plus se tromper',
    intro: 'Un appartement boulonnais des années 1930 et un deux-pièces livré l’an dernier ne cachent pas l’insecte aux mêmes endroits. Comparez ces images à ce que vous avez sous les yeux, en commençant par le côté où vous posez la tête.',
    items: [
      'Six pattes, un corps aplati, une couleur d’acajou : à taille réelle, l’adulte tient sur l’ongle du petit doigt. Dans un immeuble ancien de **Parchamp**, éclairez le dos de la plinthe derrière le chevet.',
      'Les jeunes ressemblent à des adultes délavés. Après un repas, un point rouge apparaît au milieu du corps ; c’est lui que l’on repère sur un matelas blanc.',
      'Un œuf mesure 1 mm et reste collé là où il a été pondu. Une tête de lit en tissu, courante dans les meublés, en abrite sous le liseré du bas : décrochez-la avant de conclure.',
      'Un semis de points bruns sur le bois du sommier, comme un feutre qui aurait goutté. Suivez-le : il mène à la fente, rarement l’inverse.',
      'La peau raconte une nuit, pas un coupable. Relevez la date, la pièce et la position du dormeur, puis cherchez une preuve dans la literie.',
      'Insectes de toutes tailles, mues et taches rassemblés dans un angle : vous tenez le foyer. Reposez doucement le matelas et laissez la housse en place.',
    ],
  },
  chiffres: {
    titre: 'Boulogne-Billancourt et les punaises de lit : ce que dix lignes de l’Insee disent des appartements',
    intro: 'Pour préparer une intervention, il faut savoir qui vit là, depuis quand et derrière quels murs. Le recensement répond à ces trois questions, sans rien dire du nombre de logements infestés.',
    lignes: [
      { i: 'Deux-pièces', v: '17 090, soit 28,8 %', x: 'Le format le plus répandu de la ville. Une chambre, un séjour, une cloison mince entre les deux : nous contrôlons toujours les deux côtés.' },
      { i: 'Femmes vivant seules', v: '17 299, soit 29,0 % des ménages', x: 'Elles étaient 15 799 en 2012. Recevoir un inconnu dans sa chambre n’a rien d’anodin : l’heure, le nom et le déroulé sont donnés à l’avance.' },
      { i: 'Emménagements de moins de deux ans', v: '8 524 ménages, soit 14,3 %', x: 'Un foyer sur sept environ vient de poser ses cartons : les vis du lit remonté sont le premier point à éclairer.' },
      { i: 'Résidences secondaires et occasionnelles', v: '4 060, contre 2 431 en 2012', x: 'Le lit y attend des semaines entre deux séjours. Un drap blanc laissé en place parle à votre retour.' },
      { i: 'Logements vacants', v: '4 921', x: 'Le silence du palier ne veut pas dire que l’appartement mitoyen est sain. Demandez au syndic depuis quand il est vide.' },
      { i: 'Constructions de 1919 à 1945', v: '8 331 résidences principales, soit 14,1 %', x: 'Placards maçonnés, parquets collés au mur, encadrements épais : le relief se traite à la vapeur, lentement.' },
      { i: 'Constructions de 2006 à 2020', v: '6 817, soit 11,5 %', x: 'Des surfaces lisses, donc une recherche concentrée sur les meubles et sur les percements des réseaux.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,9 ans', x: 'Presque moitié moins que les propriétaires, installés depuis 17,1 ans : l’historique du logement s’obtient plus vite auprès du bailleur.' },
      { i: 'Hôtels', v: '21 établissements, 1 233 chambres', x: 'Onze sont classés 3 étoiles. Le nombre d’étoiles ne protège pas un sommier : seul le contrôle entre deux clients compte.' },
      { i: 'Résidences de tourisme', v: '4 établissements, 480 places', x: 'On y dort une semaine ou trois mois avec ses propres bagages. Le porte-valises se vérifie au même rythme que les draps.' },
    ],
    note: 'Données communales de l’Insee : recensement de 2023 pour les logements et les ménages, 1er janvier 2026 pour les hôtels et résidences. La part des foyers touchés en France se lit dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Boulogne-Billancourt : six intérieurs, six plans de travail',
    intro: 'La surface compte moins que les matières, les percements et la façon dont on occupe les lieux. Voici comment nous adaptons nos outils.',
    lignes: [
      { l: 'Deux-pièces route de la Reine', risque: 'Cloison entre lit et canapé, bas de porte, prises dos à dos', methode: '**Neige carbonique** sur les assises, vapeur au ras des plinthes', preparer: 'Écarter canapé et lit de vingt centimètres, sans les changer de pièce' },
      { l: 'Chambre de service sous les toits', risque: 'Lit contre la soupente, couloir partagé', methode: 'Vapeur dans les angles, contrôle des portes voisines', preparer: 'Obtenir l’accès aux autres chambres du palier' },
      { l: 'Trois-pièces des années 1930', risque: 'Placards d’origine, joints du parquet, dessous des seuils', methode: '**Vapeur sèche** sur le bois, froid sur les textiles', preparer: 'Vider le bas des placards, pas les étagères hautes' },
      { l: 'Appartement récent au Trapèze', risque: 'Lit coffre, dressing, passage des gaines', methode: 'Cryogénie, puis produit localisé dans les percements si une trace y mène', preparer: 'Ouvrir la trappe technique, sortir les couettes du coffre' },
      { l: 'Maison à jardinet de Silly-Gallieni', risque: 'Chambres d’enfants, palier moquetté, combles', methode: 'Protocole **mixte**, étage après étage', preparer: 'Noter quel enfant a changé de lit et quand' },
      { l: 'Villa aux Princes-Marmottan', risque: 'Fauteuils capitonnés, tapis, lit ancien', methode: 'Froid sur les tissus, essai sur une zone cachée du meuble', preparer: 'Signaler les pièces fragiles et les réparations anciennes' },
    ],
    fin: 'Un studio ou un T1 est traité dès 290 € TTC, deux passages compris ; toute autre surface fait l’objet d’un devis gratuit. Les critères du calcul sont détaillés dans nos [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Du box au dernier étage : sept habitudes boulonnaises à revoir quand on craint les punaises de lit',
    intro: 'Ici, on vit empilés, on stocke en sous-sol et l’on confie parfois ses clés. Ces petits arrangements du quotidien méritent un coup d’œil neuf.',
    blocs: [
      {
        t: 'Le box du sous-sol n’est pas une salle d’attente pour matelas',
        paras: [
          'À Boulogne-Billancourt, le stationnement se fait surtout sous terre, et le box finit par servir de grenier. Quand un matelas devient suspect, l’idée vient vite de l’y descendre. Regardez pourtant le trajet : la chambre, l’entrée, l’ascenseur, le couloir des caves. Un insecte bousculé peut lâcher prise à chaque étape. Et la literie, une fois en bas, reste à portée des poussettes, des tapis et des cartons des voisins.',
          'Le sous-sol n’affame pas la colonie assez vite non plus. Une punaise adulte supporte plusieurs mois sans repas. Le sommier remonté au printemps, parce que « ça doit être fini », ramène alors le problème au point de départ. **Un meuble mis à l’écart n’est pas un meuble traité**, même derrière une porte métallique.',
          'Si la descente a déjà eu lieu, ne remontez rien. Prenez une photo du box, fermez-le et mentionnez-le lors de votre appel : il entrera dans l’inspection. Pensez aussi au coffre de la voiture s’il a servi au transport ; notre article sur [les punaises de lit en voiture](/blog/punaises-de-lit-voiture) indique où regarder, des glissières de siège au tapis de sol. Ce que vous comptez jeter doit être emballé dans la chambre, puis marqué clairement, pour que personne ne le récupère en bas.',
        ],
      },
      {
        t: 'Un intérieur des années 1930 se lit par ses lignes',
        paras: [
          'Dans un appartement d’avant-guerre, l’œil se perd entre les moulures, les portes à panneaux et le parquet. Changez de méthode : ne cherchez pas l’insecte, suivez les lignes. Une punaise suit les bords, là où son corps plat reste en contact avec le bois ou le plâtre. La jonction du mur et du sol, la baguette électrique, l’arête du placard sont ses trottoirs.',
          'Commencez au pied du lit et longez le mur jusqu’à la première porte, lampe rasante. Dites à voix haute ce que vous voyez, ou filmez : la vidéo garde les détails que l’on oublie. Une ligne de parquet plus sombre que les autres peut n’être que de la cire. Passez un coton humide ; la cire résiste, une déjection déteint.',
          'Ne calfeutrez pas dans la foulée. Le mastic enfermerait des œufs et priverait le technicien de ses repères. Il interviendra d’abord à la vapeur sèche, dont la chaleur pénètre les joints sans détremper le bois, puis vous dira **quelles fentes méritent d’être refermées** après le second passage. La méthode est expliquée dans [vapeur sèche et punaises de lit](/blog/vapeur-seche-punaises-de-lit). Dans une chambre à parquet ancien, le traitement des punaises de lit demande donc de la lenteur : comptez davantage de temps au sol que sur le matelas, et prévoyez une pièce dégagée.',
        ],
      },
      {
        t: 'Nounou, aide à domicile, baby-sitter : prévenir ceux qui travaillent chez vous',
        paras: [
          'Une ville de familles et de personnes âgées, c’est aussi une ville où l’on se rend chez les autres pour travailler. La personne qui garde votre fille ou aide votre mère pose son manteau quelque part, s’assoit, borde un lit. Lui taire une infestation la met en porte-à-faux : elle risque d’emporter l’insecte dans une autre famille, puis dans la sienne.',
          'Dites-le en deux phrases, avant sa prochaine venue. « Nous avons trouvé une punaise de lit dans la chambre du fond. Un traitement est prévu tel jour. » Proposez une patère loin des couchages, un sac fermé pour ses affaires, et **aucune sieste sur le canapé** jusqu’au contrôle final. Elle n’a pas à préparer l’appartement à votre place, ni à manipuler un produit.',
          'Écoutez-la aussi. Celle qui change les draps chaque semaine voit le matelas mieux que vous. Une alerte précoce tient parfois à une phrase du genre « il y a des petites taches, je ne sais pas ce que c’est ». Remerciez, regardez, photographiez. Et si l’alerte vient de chez elle, évitez le procès : contrôlez les sièges où elle s’installe et proposez-lui notre numéro. Quand le traitement des punaises de lit est terminé, prévenez-la aussi : elle a le droit de savoir qu’elle peut de nouveau s’asseoir sans arrière-pensée.',
        ],
      },
      {
        t: 'Costumes, manteaux, cachemire : que faire de ce qui ne passe pas à 60 °C ?',
        paras: [
          'Les anciens blanchisseurs de Parchamp auraient eu une réponse simple. La penderie d’aujourd’hui est plus délicate. Séparez-la en trois. Ce qui supporte la machine chaude y va sans discuter. Ce qui est fin mais de petite taille, une écharpe, un pull, part au congélateur à −20 °C, à plat dans un sac, pendant 72 heures au moins. Le reste, doublures, épaulettes, manteaux longs, attend l’avis du technicien.',
          'Avant de confier un vêtement au pressing, dites pourquoi vous l’apportez et transportez-le fermé. C’est une question de politesse, et de bon sens : la tringle du magasin accueille les habits de tout le quartier. Demandez si le programme choisi monte réellement en température. Un simple détachage ne prouve rien.',
          'Dans la penderie, laissez un espace entre les vêtements traités et les autres, ou mieux, deux barres distinctes. Ne remplissez pas de nouveau l’armoire avant qu’elle ait été contrôlée : le fond, les trous des taquets et les roulettes de porte se regardent à vide. Le tri complet, matière par matière, figure dans notre guide pour [traiter les vêtements](/blog/traiter-vetements-punaises-de-lit). Une étiquette par sac, avec la date et la température utilisée, vous évitera de tout relaver par doute deux jours plus tard.',
        ],
      },
      {
        t: 'Changer d’appartement sans quitter le quartier : un petit trajet, un vrai risque',
        paras: [
          'On passe d’un deux-pièces de Billancourt à un trois-pièces près de Jean-Jaurès, à quelques stations. Pas de grand camion, des allers-retours avec la voiture d’un ami, des sacs ouverts, un matelas sur le toit. Ce déménagement par petits bouts a un défaut : pendant une ou deux semaines, les deux logements communiquent.',
          'Fixez une **règle de sens unique**. Ce qui part dans le nouvel appartement n’en revient pas, y compris les couvertures de protection. Emportez le lit en dernier, contrôlez-le démonté, vis comprises, et ne dormez que dans un seul endroit à la fois. Les affaires de cave font l’objet d’une liste séparée, car personne ne les a regardées depuis longtemps ; ouvrez ces cartons un par un, au-dessus d’un drap clair.',
          'Une trace découverte au milieu de l’opération ne condamne pas le projet. Arrêtez les navettes, gardez les cartons fermés et appelez-nous avec les deux adresses. Nous verrons si seul l’ancien logement est concerné, ou s’il faut inscrire les deux au même devis. Mieux vaut décaler la remise des clés de quelques jours que de traiter un appartement déjà meublé. Les meubles voyagent mieux une fois contrôlés. Et si le lit doit changer, relisez d’abord [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas) avant de payer un enlèvement.',
        ],
      },
      {
        t: 'Vivre seule et faire entrer un technicien dans sa chambre',
        paras: [
          'Plus d’un ménage boulonnais sur quatre est une femme seule. Le sujet se dit peu, il mérite pourtant une réponse nette : une intervention touche au lit, aux vêtements, à l’intimité. Vous avez le droit de savoir **qui vient, à quelle heure, combien de temps et dans quelles pièces**. Demandez-le à l’appel ; ces réponses font partie du service.',
          'Rien n’oblige à être seule ce jour-là. Une amie, un frère, la gardienne si vous vous entendez bien : invitez qui vous voulez. Mettez de côté ce que vous ne souhaitez pas montrer, dans une boîte fermée que vous signalerez au technicien. Il n’a pas besoin d’en connaître le contenu, seulement de savoir si elle était près du lit.',
          'Côté voisinage, la visite peut rester discrète : un véhicule sans marquage voyant se demande au moment du rendez-vous. Vous choisissez aussi le créneau, en soirée ou le week-end sans supplément. Avant de fermer la porte, le technicien vous montre ce qu’il a trouvé et ce qu’il a traité. Posez toutes vos questions à ce moment-là. Aucune n’est ridicule, surtout pas celle-ci : « Est-ce que je peux dormir dans mon lit ce soir ? » Après un traitement par le froid ou la vapeur, la réponse est oui, et nous vous la confirmons sur place avant de partir.',
        ],
      },
      {
        t: 'Réussir la photo : trente secondes qui font gagner une semaine',
        paras: [
          'Un traitement des punaises de lit commence par une identification, et celle-ci tient parfois dans une image. Encore faut-il qu’elle soit lisible. Le flash écrase les détails, le zoom numérique les brouille. Placez l’insecte sur une feuille blanche, sous un verre retourné, près d’une fenêtre ou d’une lampe de bureau, et reculez le téléphone jusqu’à ce que la mise au point accroche.',
          'Envoyez trois vues. La première de près, avec une règle ou une pièce à côté. La deuxième montre l’endroit exact de la trouvaille. La troisième recule jusqu’à la porte, pour que nous voyions le lit, les murs et les meubles. **Ajoutez une ligne de texte** : surface, étage, date des premiers signes. Avec cela, nous pouvons chiffrer sans vous faire répéter.',
          'Pas d’insecte ? Photographiez une tache, une peau vide, une couture. Une image douteuse n’est jamais perdue, elle oriente la question suivante. Et si votre visiteur se révèle être un coléoptère des tapis ou une larve de mite, vous l’apprendrez avant de dépenser un euro. Pour vous exercer, comparez avec nos clichés de [punaises de lit de près](/blog/punaise-de-lit-a-quoi-ca-ressemble). Votre photo sera regardée par une personne du métier, qui vous répondra avec des mots simples et, au besoin, une nouvelle question.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Quinze jours et un an : le parcours d’un deux-pièces de Boulogne-Billancourt face aux punaises de lit',
    intro: 'Imaginons un couple au quatrième étage, un canapé convertible, une chambre sur cour. La découverte a lieu un dimanche soir en changeant les draps.',
    etapes: [
      { t: 'Dimanche, 21 heures', x: 'Le couple remet le matelas en place, photographie la couture et nous écrit. Le lit reste où il est ; la nuit se passe dans la chambre.' },
      { t: 'Le devis arrive', x: 'Nous proposons une méthode pour deux pièces, un prix global et deux dates. Rien ne démarre sans un accord écrit.' },
      { t: 'Le tri de l’avant-veille', x: 'Draps et pyjamas à 60 °C, livres du chevet dans un sac transparent, tapis roulé sur place. Une heure suffit si l’on ne touche pas aux placards éloignés.' },
      { t: 'Le premier passage', x: 'Lit et convertible démontés, foyer trouvé derrière la tête de lit. Le froid traite les tissus, la vapeur longe la cloison côté chambre puis côté séjour.' },
      { t: 'La contre-visite', x: 'Dix à quinze jours plus tard, le temps que les derniers œufs éclosent. Nous reprenons les mêmes points et vérifions la chaise qui servait de portemanteau.' },
      { t: 'La vie d’après', x: 'L’attestation rejoint les papiers de l’appartement. Pendant un an, une photo suffit pour rouvrir le dossier si un indice réapparaît dans ces deux pièces.' },
    ],
  },
  choisir: {
    titre: 'À Boulogne-Billancourt, à qui confier un traitement contre les punaises de lit ?',
    intro: 'Entre une urgence le soir et une page de résultats, la décision se prend vite. Gardez ces six vérifications à portée de main : elles tiennent en un appel et valent pour nous comme pour les autres.',
    criteres: [
      { t: 'La question de l’immeuble', x: 'Étage, mitoyens, gardien, travaux récents : une société de désinsectisation qui n’en parle pas raisonne comme si vous viviez en maison.' },
      { t: 'Un total, pas un début', x: 'Le chiffre annoncé doit couvrir le déplacement, les deux visites et l’attestation. Relisez la dernière ligne du devis avant de répondre.' },
      { t: 'Les papiers du technicien', x: 'Le **Certibiocide** concerne la personne qui applique le produit. Demandez-le à l’arrivée, comme vous demanderiez une carte professionnelle.' },
      { t: 'Le sort des meubles', x: 'Un exterminateur attentif explique ce qu’il fera d’un velours, d’un cuir ou d’un placage avant d’y toucher. Il ne commence pas par vous dire de tout jeter.' },
      { t: 'Les heures de retour', x: 'Selon la méthode, on reste chez soi ou l’on s’absente le temps d’aérer. Cette consigne se donne avant le rendez-vous, surtout avec un enfant ou un animal.' },
      { t: 'La porte laissée ouverte', x: 'Qui rappeler, avec quel document, jusqu’à quand ? Notre garantie dure un an ; la réponse figure noir sur blanc.' },
    ],
  },
  faq: [
    { q: 'Peut-on entreposer un matelas infesté dans son parking à Boulogne-Billancourt ?', a: 'Non, laissez-le dans la chambre. Le transport peut semer des insectes dans l’ascenseur et le couloir des caves, et plusieurs mois de stockage ne garantissent pas leur mort. Le froid ou la vapeur permettent de le traiter sur place. S’il est trop abîmé, emballez-le hermétiquement avant de sortir et rendez-le inutilisable.' },
    { q: 'Le pressing suffit-il contre les punaises de lit dans un manteau ?', a: 'Seulement si le traitement choisi chauffe assez et longtemps. Posez la question au comptoir, en expliquant la raison de votre visite. Apportez le vêtement dans un sac fermé et rapportez-le dans une housse propre. Pour une petite pièce, le congélateur à −20 °C pendant 72 heures au moins reste une solution simple.' },
    { q: 'Dois-je prévenir ma femme de ménage si j’ai des punaises de lit ?', a: 'Oui, avant sa prochaine venue. Elle pourra garder ses affaires fermées, loin des lits, et choisir de décaler sa visite. Demandez-lui de ne pas secouer les draps et de ne rien pulvériser. Son regard est précieux : en changeant la literie, elle peut repérer des taches que vous n’aviez pas vues.' },
    { q: 'Les punaises de lit peuvent-elles s’installer dans un lit coffre ?', a: 'Oui, et le coffre leur offre de l’ombre et du calme. Videz-le dans des sacs fermés, puis examinez les vérins, les équerres et le dessous du plateau. Nous traitons la structure ouverte, sans oublier le fond posé au sol. Évitez d’y ranger de nouveau des couettes avant le second passage.' },
    { q: 'Une chambre de service louée relève-t-elle des mêmes règles ?', a: 'Oui. Même petite, elle doit être louée exempte de nuisibles, selon l’article 6 de la loi du 6 juillet 1989. Écrivez au propriétaire avec une photo et la date des premiers signes. Comme le couloir relie plusieurs chambres, demandez que les voisines soient regardées ; pour être conseillé, appelez le 0806 706 806.' },
    { q: 'Combien de temps faut-il pour traiter un deux-pièces à Boulogne-Billancourt ?', a: 'La durée dépend surtout du démontage : un lit simple va vite, un lit coffre et un convertible demandent plus de patience. Nous vous donnons une estimation avec le devis. Comptez dans tous les cas deux visites séparées de dix à quinze jours, car les œufs présents au premier passage doivent avoir éclos.' },
  ],
}
export default plus
