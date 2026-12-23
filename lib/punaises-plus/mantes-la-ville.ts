import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78362',
  signes: {
    titre: 'Punaises de lit à Mantes-la-Ville : six signes à chercher en famille, un dimanche matin',
    intro: 'Distribuez les rôles. Un enfant tient la lampe, un autre compte, un adulte photographie. En vingt minutes, trois lits sont vus, et chacun sait désormais ce que l’on cherche.',
    items: [
      'Un insecte sans ailes, brun, plat comme une graine de courge miniature. Dans un appartement des **Merisiers**, regardez sous le tiroir du lit gigogne, l’endroit que l’on ouvre le moins.',
      'Des petites, presque sans couleur. Elles courent se cacher dès que la lumière les touche ; laissez donc la lampe éteinte pendant que vous soulevez le drap, puis allumez.',
      'Des grains blancs, alignés dans la rainure d’une latte. À la différence des miettes de goûter, ils ne se balaient pas : il faut gratter pour les décoller.',
      'Des points noirs sur le bois, le tissu ou le mur. Dans une chambre à deux lits, comparez les deux côtés : celui qui en porte le plus est le premier à traiter.',
      'Des boutons sur un enfant et rien sur son frère. Cela arrive. Les deux ont pu être piqués, un seul réagit. Inspectez les deux couchages, quoi que dise la peau.',
      'Un petit amas d’insectes, de peaux et de taches. L’enquête familiale s’arrête là : on félicite les enquêteurs, on repose le matelas doucement et on envoie l’image.',
    ],
  },
  chiffres: {
    titre: 'Mantes-la-Ville, une ville de chambres d’enfants : les chiffres à lire avant de chercher des punaises de lit',
    intro: 'Ici, aucun hôtel n’est recensé. Ceux qui viennent dorment donc chez ceux qui habitent. Cette donnée, à elle seule, dit combien le lit d’appoint compte dans une surveillance mantevilloise.',
    lignes: [
      { i: 'Hôtels et résidences de tourisme', v: '0', x: 'Le cousin de passage prend le canapé, pas une chambre réservée. La vérification après le départ revient à la famille.' },
      { i: 'Enfants de moins de 15 ans', v: '5 344, soit 23,9 % des habitants', x: 'Près d’un habitant sur quatre. Des lits qui grandissent avec eux et passent de l’aîné au plus jeune.' },
      { i: 'Couples avec enfants', v: '2 816, soit 32,5 % des ménages', x: 'Trois, quatre ou cinq dormeurs sous un même toit. On inspecte tous les lits avant de décider lesquels traiter.' },
      { i: 'Familles monoparentales', v: '1 265, soit 14,6 % des ménages', x: 'Elles étaient 956 en 2012. La préparation doit rester légère : du linge, des sacs, un accès aux lits.' },
      { i: 'Maisons', v: '3 873, soit 41,7 %', x: 'Une part élevée. L’insecte y voyage de chambre en chambre, sans passer par le voisin.' },
      { i: 'Logements de quatre pièces', v: '2 283, soit 26,2 %', x: 'Le format familial type, avec trois chambres serrées autour d’un même couloir.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 586, soit 29,7 %', x: 'De l’espace, mais aussi des pièces refuge où l’on installe un matelas de secours. Ces couchages comptent.' },
      { i: 'Ancienneté moyenne en HLM', v: '12,8 ans', x: 'Les voisins se connaissent depuis l’école des enfants. Un mot dans l’escalier vaut un courrier.' },
      { i: 'Logements d’une pièce', v: '455, soit 5,2 %', x: 'Trois fois plus qu’en 2012, où l’on en comptait 145. Une petite part, mais une évolution rapide.' },
    ],
    note: 'Valeurs publiées par l’Insee : recensement de 2023, hébergement touristique au 1er janvier 2026. Elles racontent comment on habite Mantes-la-Ville, et rien sur le nombre de lits infestés.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Mantes-la-Ville : du T4 des Plaisances au pavillon de la vallée',
    intro: 'Dans une famille, le problème n’est jamais un lit, c’est l’ensemble des lits. Ce tableau montre comment nous adaptons la visite au nombre de dormeurs et à la forme du logement.',
    lignes: [
      { l: 'T4 des Plaisances ou des Brouets', risque: 'Trois chambres, couloir, canapé du soir', methode: 'Protocole **mixte** si plusieurs chambres sont atteintes', preparer: 'Accrocher une feuille à chaque porte : nombre de dormeurs' },
      { l: 'Appartement des Orgemonts ou des Bâtes', risque: 'Petites chambres, lit contre la fenêtre, plinthes peintes', methode: '**Vapeur sèche** en bas des murs, froid sur la literie', preparer: 'Dégager un passage autour d’un seul lit à la fois' },
      { l: 'Pavillon du Domaine de la Vallée', risque: 'Étage des enfants, sous-sol aménagé', methode: 'Traitement des lits touchés, contrôle du sous-sol', preparer: 'Ne pas descendre les matelas de l’étage' },
      { l: 'Maison des Castors ou de Maupomet', risque: 'Chambre ajoutée, cloison bois, grenier', methode: 'Vapeur sur le bois, **neige carbonique** sur les couchages', preparer: 'Signaler les pièces transformées en chambre' },
      { l: 'Studio à Mantes-Station', risque: 'Lit unique, table, étagère', methode: 'Cryogénie du lit et des textiles', preparer: 'Ne pas passer l’aspirateur, ouvrir seulement les placards' },
      { l: 'Chambre partagée par trois enfants', risque: 'Superposé, lit d’appoint, bac à peluches', methode: 'Les trois couchages traités à la suite, sans insecticide près du plus petit', preparer: 'Fermer le bac à peluches et l’identifier' },
    ],
    fin: 'Le studio et le T1 commencent à 290 € TTC. Pour un logement familial, le devis gratuit se construit chambre par chambre. Le détail des critères figure sur la page [prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Familles de Mantes-la-Ville : le guide pour garder ses lits à l’abri des punaises',
    intro: 'Autrefois, on vivait ici de la vigne et du maraîchage. Aujourd’hui, elle loge des tribus. Sept situations de maison pleine, et la façon de garder l’œil sur chaque oreiller.',
    blocs: [
      {
        t: 'Trois enfants, une chambre : le lit que l’on oublie, c’est celui que l’on tire',
        paras: [
          'Dans une chambre partagée, chaque lit a sa réputation. Celui du haut appartient au grand, celui du bas au deuxième, et le troisième se tire le soir de dessous un autre. On change les draps des deux premiers. Le troisième, bas, sans tête de lit, glisse le long de la plinthe et ramasse la poussière. C’est un excellent point d’observation, à condition de le retourner.',
          'Dressez une carte de la chambre avec les enfants. Donnez une couleur à chacun, dessinez les lits, marquez l’endroit où pose la tête. Puis organisez un tour d’inspection aux prochaines vacances : lampe, pinceau, photo. **Un lit par enfant et par jour**, la corvée devient un jeu. Notez ce que vous voyez dans la bonne couleur.',
          'Si une trace apparaît sur un seul lit, ne séparez pas la fratrie. L’enfant envoyé chez sa sœur ou sur le canapé crée un quatrième couchage à surveiller. Laissez chacun à sa place, changez les draps à 60 °C, éloignez les couettes du sol. Le jour de la visite, les trois lits passent sous la lampe, même celui qui paraît intact. Le soir, tout le monde redort dans la même chambre, dans le même ordre. Cette continuité compte autant pour le moral que pour le résultat. Un traitement des punaises de lit bien mené ne bouscule ni l’école ni le coucher. Notre article sur la [cryogénie en présence d’enfants](/blog/cryogenie-punaises-de-lit-foyer-enfants) montre comment se passe une telle visite.',
        ],
      },
      {
        t: 'Vêtements de cousins, bourse aux habits, colis : habiller sans importer',
        paras: [
          'Les enfants grandissent plus vite que les budgets. Un manteau passe de l’aînée à la cousine, un carton de bodies arrive d’une collègue, une poussette pleine de pyjamas se vend pour presque rien. Voilà une économie intelligente. Elle demande une seule étape de plus, au moment où le carton passe la porte.',
          'Ouvrez-le dans la cuisine ou la salle de bains, jamais sur un lit. Séparez trois tas : ce qui se lave à 60 °C, ce qui se lave moins chaud, ce qui ne se lave pas. Le premier tas va directement en machine. Pour les deux autres, **retournez chaque pièce à l’envers** et suivez les coutures avec le doigt, surtout les capuches, les doublures et les plis des ceintures.',
          'Une peluche ou un bonnet qui supporte le froid peut attendre dans un congélateur à −20 °C, au moins 72 heures, dans un sac bien fermé. Jetez le carton d’emballage le jour de son arrivée : ses cannelures offrent des cachettes et il finirait sous un lit, plein de jouets. Quand vous donnez à votre tour, glissez un mot : « tout a été lavé à 60 °C ». L’habitude se transmet avec les vêtements. Et si vous découvrez une trace après une distribution, prévenez la personne suivante de la chaîne, par une photo et sans détour. Pour les matières difficiles, voyez [comment traiter les vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Le grand voyage de l’été : six semaines, sept valises, trois maisons',
        paras: [
          'On part voir la famille, parfois loin, parfois tous ensemble. On dort chez une tante, puis chez un frère, puis chez les grands-parents. Les valises s’ouvrent sur des lits différents et se remplissent de cadeaux, de tissus, d’une couverture tissée que l’on promène comme un trésor. Au retour, sept bagages encombrent le couloir et tout le monde tombe de sommeil.',
          'Préparez ce retour avant de partir. Laissez sur la table un paquet de grands sacs, un marqueur et des draps propres. En rentrant, chacun prend un pyjama resté à la maison et va dormir. **Les valises, elles, restent dans l’entrée**, ou dans la baignoire si la place manque. Le lendemain, on les vide une à une, le linge vers la machine, les objets vers la table.',
          'Examinez la couverture et les coussins rapportés en pleine lumière, franges et ourlets compris. S’ils ne se lavent pas à chaud, gardez-les dans un sac fermé et posez-nous la question. Brossez les valises vides, regardez les roulettes et la doublure, rangez-les au garage ou en haut d’un placard. Puis marquez une date sur le calendrier, quatre semaines plus tard : nouvelle inspection des lits. Si quelqu’un de la famille vous écrit qu’il a trouvé des punaises là-bas, le savoir n’est pas une catastrophe. C’est une avance que vous prenez sur elles. Dites-le aussi aux cousins qui repartent dans une autre ville, afin que chacun regarde ses propres bagages.',
        ],
      },
      {
        t: 'Quand le salon devient une chambre chaque soir',
        paras: [
          'Dans un logement plein, le canapé ne se déplie pas pour les invités mais pour les habitants. Les parents laissent la chambre aux enfants et s’installent à côté, soir après soir, depuis des années. Ce lit de tous les jours en a l’usage, sans jamais en recevoir l’entretien, parce qu’on le regarde toujours comme un meuble de salon.',
          'Changez de regard. Un convertible utilisé chaque nuit mérite **le même contrôle qu’un matelas**, et même un peu plus, puisqu’il cumule un mécanisme, des coussins, des agrafes et une toile de fond. Une fois par mois, ouvrez-le sans les draps. Éclairez la charnière, le pli du matelas mince, le dessous des accoudoirs. Rangez la literie du matin dans un coffre à part, plutôt que pliée à l’intérieur, où elle fait un nid douillet.',
          'Si vous découvrez une trace, dites clairement au téléphone que des adultes dorment là. Le mot « canapé » fait penser à un meuble secondaire ; le devis serait incomplet. Nous le traitons sur place, ouvert, par le froid pour le tissu et dans le mécanisme. Ne le remplacez pas dans la précipitation : un neuf installé dans une pièce non traitée risquerait d’être colonisé à son tour. Après le second passage, vous déciderez au calme. Le traitement des punaises de lit d’un convertible prend place dans le devis au même titre qu’une chambre, puisque c’en est une. L’article sur les [punaises dans un canapé](/blog/punaises-de-lit-canape) vous montre où glisser la lampe.',
        ],
      },
      {
        t: 'Un grand-parent vient vivre avec vous : son lit a une histoire aussi',
        paras: [
          'Une chute, un veuvage, une maison devenue trop grande, et la famille se resserre. On libère la plus petite chambre, on apporte le lit que la grand-mère n’a pas quitté depuis des décennies, son édredon, son fauteuil. Ces objets la rassurent. Il faut simplement que quelqu’un les examine avant le grand jour.',
          'Faites-le chez elle, avec elle si elle le souhaite, sans en faire une affaire d’hygiène. Expliquez que vous vérifiez la solidité du sommier, ce qui est vrai aussi. Regardez les coutures, le bois du cadre, le revers du dessus-de-lit. **Si une trace apparaît, le déménagement attend**, et l’on traite sur place. Une semaine de retard se supporte mieux qu’une maison entière à reprendre.',
          'Une fois installée, votre parente gardera ses habitudes. Elle ne dira peut-être pas qu’elle se gratte, de peur de déranger. Prenez le temps de changer ses draps vous-même et d’y jeter un regard. Un infirmier ou une aide à domicile peut faire de même, si vous lui montrez une photo de ce qu’il faut chercher. Si une intervention devient nécessaire, nous l’organisons autour de ses horaires, et la chambre traitée au froid ou à la vapeur redevient utilisable le soir. Gardez à portée son verre, ses lunettes et sa lampe : ce sont ces détails qui font qu’une journée particulière reste supportable. Prévoyez aussi un fauteuil et une compagnie dans la pièce voisine pendant la visite.',
        ],
      },
      {
        t: 'Dans l’escalier des Merisiers, une photo vaut mieux qu’une affiche',
        paras: [
          'Une cage d’escalier rassemble des gens qui n’ont ni le même âge, ni les mêmes horaires, ni la même langue maternelle. Imaginons une affiche qui dit « infestation parasitaire » et « protocole ». Une dame hoche la tête sans oser avouer qu’elle n’a pas compris. Le lendemain, elle descend son matelas, pensant bien faire.',
          'Fabriquez votre propre message, avec des images. Trois photos côte à côte : l’insecte, les points noirs, le lit écarté du mur. Sous chacune, un verbe. « Chercher. Photographier. Prévenir. » Ajoutez une quatrième image barrée, celle du matelas dans l’escalier. **Un enfant de dix ans doit pouvoir l’expliquer à sa grand-mère.** S’il le fait dans une autre langue, tant mieux, l’information aura gagné un étage de plus.',
          'Transmettez cette page au gardien ou au bailleur, qui décidera de l’afficher. Puis prenez cinq minutes pour sonner chez les voisins de votre colonne et montrer la photo sur votre téléphone. Le jour de la visite, un habitant que tout le monde connaît peut accompagner le technicien jusqu’aux portes ; les réticences tombent d’un coup. Personne ne doit se sentir montré du doigt. L’Anses évalue à 11 % la part des ménages français touchés entre 2017 et 2022, ce qui fait du monde, dans toutes les langues. Voir aussi notre page sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Avant de dépenser : les achats inutiles d’une semaine d’inquiétude',
        paras: [
          'Première nuit de doute, premier panier rempli en ligne. Une bombe, une poudre, un appareil à ultrasons, quatre housses de mauvaise taille, un spray aux huiles essentielles. Le total surprend, la chambre sent fort, et les insectes se promènent un peu plus loin. Dans une famille où chaque dépense compte, cette semaine-là coûte cher pour rien.',
          'Posez la carte bancaire et rassemblez ce que vous avez déjà : une lampe, un rouleau adhésif, un drap blanc, une machine à laver, des sacs solides. **Ces cinq objets suffisent pour confirmer, laver et patienter.** Prenez une photo, envoyez-la. L’identification ne coûte rien, et il arrive que l’insecte n’ait aucun rapport avec une punaise de lit. Vous aurez alors évité un traitement des punaises de lit sans objet.',
          'Si le diagnostic se confirme et que vous êtes locataire, prévenez votre bailleur par écrit avant d’engager des frais. L’article 6 de la loi du 6 juillet 1989 lui demande de fournir un logement exempt de nuisibles, et le 0806 706 806 renseigne les locataires et les propriétaires. Si vous êtes propriétaire, demandez un devis écrit, comparez, prenez une nuit de réflexion. L’urgence consiste à prévenir vite, non à signer vite. Quant aux recettes, nos articles sur les [répulsifs](/blog/repulsif-punaises-de-lit) et sur la [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit) expliquent ce que l’on peut en attendre, avant de sortir le porte-monnaie.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Mantes-la-Ville : la semaine type d’une famille, puis l’année qui suit',
    intro: 'Situation type : cinq personnes dans un T4 des Brouets. Deux garçons partagent une chambre, leur sœur a la sienne, et une tante vient de passer trois semaines sur le canapé.',
    etapes: [
      { t: 'Mercredi, le conseil de famille', x: 'Le cadet montre ses bras, l’aîné trouve deux points noirs. La mère envoie la photo au 07 68 07 72 19 et prévient le bailleur dans la foulée.' },
      { t: 'Jeudi, le devis', x: 'Il est gratuit et liste les couchages : trois lits d’enfants, celui des parents, le canapé. Le bailleur le reçoit et donne son accord.' },
      { t: 'La veille, chacun son sac', x: 'Un sac par personne pour les vêtements propres, une machine à 60 °C pour les draps. La tante est avertie et vérifie sa valise chez elle.' },
      { t: 'La première visite', x: 'Le canapé est le plus atteint, la chambre des garçons commence à l’être. Froid sur les couchages, vapeur dans le couloir. La sœur garde sa chambre, inspectée et saine.' },
      { t: 'Deux semaines sous observation', x: 'Les garçons tiennent le carnet. Entre le dixième et le quinzième jour, le technicien revient et traite les larves nées des derniers œufs.' },
      { t: 'Le reste de l’année', x: 'Attestation remise à la famille et au bailleur, garantie d’un an sur les pièces traitées. À la prochaine visite de la tante, sa valise s’ouvrira dans la salle de bains.' },
    ],
  },
  choisir: {
    titre: 'Mantes-la-Ville : à quelle entreprise confier les lits de toute une famille contre les punaises ?',
    intro: 'Quand cinq personnes attendent de retrouver le sommeil, on n’a pas envie de se tromper. Voici six demandes très concrètes, à formuler à chaque société de désinsectisation contactée.',
    criteres: [
      { t: '« Comptez les lits avec moi »', x: 'Le bon chiffrage part des couchages, canapé et matelas d’appoint compris. Une entreprise qui ne pose pas la question oubliera quelqu’un.' },
      { t: '« Dites-moi le total maintenant »', x: 'Avant la visite, par écrit. Chez nous, **290 € TTC** au départ pour un studio ou un T1, et un devis gratuit pour un logement familial.' },
      { t: '« Que ferez-vous près du petit ? »', x: 'Froid et vapeur permettent de travailler sans produit autour d’un jeune enfant. L’exterminateur doit vous l’expliquer avant de commencer.' },
      { t: '« Quand revenez-vous ? »', x: 'Dix à quinze jours après, et sans facture supplémentaire : nos deux passages sont compris. Notez la date sur le frigo.' },
      { t: '« Qui êtes-vous ? »', x: 'Un nom et un **Certibiocide** pour la personne qui appliquerait un insecticide professionnel. Rien d’indiscret à le demander.' },
      { t: '« Que me restera-t-il ? »', x: 'Une attestation datée et une garantie d’un an, avec la liste des chambres. Ce sont vos preuves auprès du bailleur.' },
    ],
  },
  faq: [
    { q: 'Mes enfants partagent la même chambre : un seul est piqué, est-ce normal ?', a: 'Oui, cela arrive. Toutes les peaux ne réagissent pas de la même façon, et l’insecte peut aussi se trouver plus près d’un des lits. L’absence de boutons chez l’un ne prouve donc pas que son lit est sain. Inspectez tous les couchages de la chambre, y compris le lit gigogne, et laissez chacun dormir à sa place habituelle en attendant.' },
    { q: 'Peut-on accepter des vêtements d’enfant déjà portés ?', a: 'Oui, avec un lavage à 60 °C dès l’arrivée pour tout ce qui le supporte. Ouvrez les sacs loin des lits, contrôlez les coutures des manteaux et des doublures, puis débarrassez-vous des cartons. Les petites pièces délicates peuvent passer au moins 72 heures dans un congélateur à −20 °C. Le risque vient d’un linge resté près d’un lit infesté, pas de l’usure.' },
    { q: 'Une tante a dormi chez nous et trouve des punaises chez elle : que faire ?', a: 'Remerciez-la de l’avoir dit et inspectez le soir même le couchage qu’elle a utilisé : coutures, charnière, lattes, plinthe voisine. Lavez la literie à 60 °C. Si vous ne voyez rien, recommencez une fois par semaine pendant un mois environ. Si une trace apparaît, envoyez une photo. Inutile de traiter tout le logement par simple précaution.' },
    { q: 'Comment prévenir un voisin qui parle peu français ?', a: 'Montrez-lui une photo de l’insecte et une autre des taches noires, puis désignez le lit. Trois gestes suffisent : chercher, photographier, prévenir. Un enfant ou un autre voisin peut traduire la date de la visite. Demandez au bailleur d’utiliser lui aussi des images. L’essentiel est que la personne sache qu’elle ne doit pas descendre son matelas.' },
    { q: 'Les appareils à ultrasons éloignent-ils les punaises de lit ?', a: 'Ne comptez pas dessus pour régler une infestation. Un appareil branché dans une prise n’atteint ni les œufs collés dans une fente ni les insectes au repos. Gardez votre argent pour ce qui sert : draps clairs, sacs fermés, lavage chaud, puis un traitement au contact, par le froid, la vapeur ou un insecticide professionnel. Deux passages restent nécessaires.' },
    { q: 'Faut-il prévenir la crèche ou l’assistante maternelle ?', a: 'Oui, si le doudou, la gigoteuse ou le sac de l’enfant font l’aller-retour. Dites simplement qu’un traitement est prévu, donnez la date et proposez un sac propre, lavé à 60 °C, réservé à la garde. La personne pourra regarder le lit de sieste. Votre enfant n’a pas de raison d’être écarté : la punaise de lit ne transmet pas de maladie connue.' },
  ],
}
export default plus
