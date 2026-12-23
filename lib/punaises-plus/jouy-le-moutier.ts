import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95323',
  signes: {
    titre: 'Punaises de lit à Jouy-le-Moutier : mener sa propre inspection avec six images',
    intro: 'Vous avez une demi-heure devant vous, une lampe frontale et un rouleau de ruban adhésif clair ? C’est suffisant. Collez ce qui se décroche sur le ruban, photographiez-le, et comparez avec ces six portraits.',
    items: [
      'Un insecte adulte, 5 à 7 mm, dont le ventre rond rappelle une petite pièce de cuir. Dans une maison de la **ville nouvelle**, retournez d’abord le tiroir placé sous le lit.',
      'Presque incolores au début, visibles surtout quand elles viennent de piquer. Un drap-housse foncé les révèle mieux qu’un drap blanc ; promenez la lampe le long de l’élastique.',
      'Minuscules, collés, brillants quand ils sont frais. Aux abords de la **Grande-Rue**, glissez le regard derrière les volets intérieurs et sous l’appui de fenêtre en bois.',
      'Elles tachent la toile comme une goutte de café concentré. Sur des lits superposés, examinez le dessous du couchage du haut : c’est ce que l’enfant d’en bas a au-dessus des yeux.',
      'La réaction varie d’une personne à l’autre, parfois avec plusieurs jours de retard. Une peau intacte n’exclut donc rien ; une peau marquée invite à défaire le lit.',
      'Le foyer se reconnaît à son désordre : des vivants, des mues, des œufs, le tout tassé dans une rainure. Couvrez-le d’un morceau de ruban si vous voulez, mais ne grattez pas.',
    ],
  },
  chiffres: {
    titre: 'Jouy-le-Moutier et les punaises de lit : le portrait d’une ville de familles',
    intro: 'De 383 foyers en 1975 à 4 327 en 1990 : la commune a changé d’échelle en quinze ans. Les pavillons sortis de terre à ce moment-là abritent toujours l’essentiel des habitants, et leurs chambres d’enfants ont parfois déjà servi à deux générations.',
    lignes: [
      { i: 'Bâtis de 1971 à 1990', v: '3 946, soit 63,6 % des résidences principales', x: 'Près de deux logements sur trois sont nés dans les mêmes années. Mêmes plinthes, mêmes placards, mêmes cloisons légères d’une rue à l’autre.' },
      { i: 'Maisons', v: '4 539, soit 67,4 % des logements', x: 'La famille est seule juge du calendrier : pas d’assemblée à attendre pour lancer une inspection.' },
      { i: 'Appartements', v: '2 184, soit 32,4 %', x: 'Ils n’étaient que 1 430 en 2017. Des paliers récents, où l’on ne se connaît pas toujours encore.' },
      { i: 'Couples avec enfants', v: '2 570, soit 40,1 % des ménages', x: 'Copains, cartables, lits à étages : la chambre d’enfant est ici le premier endroit à éclairer.' },
      { i: 'Moins de 15 ans', v: '4 088, soit 22,9 % de la population', x: 'Presque un quart des Jocassiens : les séjours de groupe et les nuits chez un ami y sont monnaie courante.' },
      { i: 'De 15 à 24 ans', v: '2 562, soit 14,4 %', x: 'L’âge des colocations et des premiers meublés, avec un retour régulier chez les parents.' },
      { i: 'Quatre pièces', v: '1 714, soit 26,9 %', x: 'Trois chambres et un séjour en général : une inspection qui tient dans une matinée bien organisée.' },
      { i: 'Ménages d’une personne', v: '1 541, contre 878 en 2012', x: 'Une progression nette. Qui vit seul doit tenir la lampe et l’appareil photo en même temps : une amie est la bienvenue.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'On loge donc ses proches à la maison, entre le canapé et la chambre du dernier.' },
    ],
    note: 'Tous ces nombres proviennent de l’Insee (recensement 2023, séries depuis 1975, hôtellerie 2026). Ils racontent des familles et des murs, non la quantité d’insectes. Pour les ordres de grandeur nationaux, notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) rassemble les sources publiques.',
  },
  logements: {
    titre: 'Où chercher les punaises de lit à Jouy-le-Moutier selon l’endroit où vous dormez ?',
    intro: 'Un pavillon de pionnier, une maison vigneronne et un appartement livré récemment n’ont en commun que le lit. Voici ce qui change autour. Le traitement des punaises de lit reste le même dans son principe, deux passages et une inspection complète ; seul l’outil change de main.',
    lignes: [
      { l: 'Pavillon de la ville nouvelle', risque: 'Chambres d’enfants, lits à tiroirs, placards coulissants', methode: '**Cryogénie** sur la literie, vapeur dans les rails et les plinthes', preparer: 'Vider les tiroirs sous les lits, dans la pièce même' },
      { l: 'Maison vigneronne au bord de l’Oise', risque: 'Solives, plancher, volets intérieurs', methode: '**Vapeur sèche** lente, froid sur matelas et couvertures', preparer: 'Dégager le tour du lit, laisser les tapis dans la chambre' },
      { l: 'Maison de hameau à Écancourt ou Glatigny', risque: 'Chambre mansardée, lambris, malle à linge', methode: 'Inspection pièce par pièce, puis traitement ciblé', preparer: 'Signaler les couchages montés au grenier' },
      { l: 'Appartement dans un immeuble récent', risque: 'Lit coffre, canapé d’angle, bas de porte', methode: 'Protocole **mixte**, avec contrôle des appartements voisins', preparer: 'Écrire au syndic ou au bailleur, photos jointes' },
      { l: 'T2 loué par une personne seule', risque: 'Tête de lit, chaise à vêtements, chargeurs au sol', methode: 'Neige carbonique sur la chambre et l’assise du séjour', preparer: 'Trier la chaise à vêtements en deux sacs, porté et propre' },
      { l: 'Studio ou chambre aménagée', risque: 'Couchage unique, bureau et penderie serrés', methode: 'Pièce entière traitée en une fois, puis revue', preparer: 'Dégager la prise derrière le lit' },
    ],
    fin: 'Le studio et le T1 partent de **290 € TTC**, deux passages compris. Un pavillon se chiffre sur devis, gratuitement, à partir de vos photos et du nombre de chambres suspectes. Les critères sont expliqués ici : [prix d’un traitement des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Guide des familles de Jouy-le-Moutier face aux punaises de lit : école, copains, colonies, déménagements',
    intro: 'Dans une ville où l’enfance occupe toutes les rues, l’insecte circule moins par les tuyaux que par les cartables, les duvets et les armoires données. Sept situations, sept manières de réagir.',
    blocs: [
      {
        t: 'Lits superposés : deux enfants, une structure, trente trous de vis',
        paras: [
          'Dans une chambre partagée, le lit à étages fait gagner de la place aux petits et à l’insecte. Chaque montant est percé, chaque latte repose dans une encoche, et l’échelle relie les deux niveaux. Commencez par le bas. Ôtez le matelas, éclairez l’envers du couchage supérieur, puis les assemblages d’angle. Terminez par la barrière, que des mains d’enfant touchent toute la nuit, et par les autocollants : une image à moitié décollée fait un abri parfait.',
          'Interrogez les occupants séparément. Celui qui dort en haut peut être couvert de boutons quand le second n’a rien, ou l’inverse. Cela ne dit pas lequel des deux lits abrite la colonie, car certaines personnes ne réagissent pas. Inspectez donc les deux avec le même soin, et ne séparez pas les enfants en installant l’un d’eux dans votre chambre : l’insecte pourrait suivre.',
          'Ne démontez pas le lit avant notre passage. Une structure éparpillée dans le couloir devient dix cachettes au lieu d’une. Le technicien la traite debout ou l’ouvre lui-même là où c’est utile, par le froid ou par la vapeur. Après le second passage, ces mêmes trous de vis restent un excellent point de contrôle : une lampe, trente secondes, chaque dimanche soir. Voyez aussi [comment reconnaître les œufs](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer), que l’on confond avec des poussières de matelas.',
        ],
      },
      {
        t: 'Classe verte, colonie, week-end scout : le retour du duvet',
        paras: [
          'Avec 4 088 enfants de moins de 15 ans, les départs en groupe rythment l’année. L’Anses cite les voyages parmi les facteurs de risque, et un dortoir en réunit tous les ingrédients : des lits qui changent d’occupant, des sacs entassés, des affaires échangées. Rien ne justifie de priver un enfant de séjour. Il suffit de préparer son retour aussi bien que son départ.',
          'Glissez dans la valise un grand sac plastique vide, marqué « linge ». L’enfant y met tout ce qu’il a porté, pyjama et serviette compris, et garde à part la tenue du trajet. À la maison, ce sac va directement à la machine, sans escale sur le lit. Lavez à 60 °C ce qui le permet. Le duvet passe à la même température si son étiquette l’accepte ; dans le cas contraire, il séjourne 72 heures au moins dans un congélateur à −20 °C.',
          'La valise, elle, se vide sur un sol dur. Passez une lampe dans les coutures et autour de la poignée. Surveillez ensuite le lit de l’enfant pendant un mois environ, le temps qu’il faut à un œuf pour donner un adulte entre 21 et 27 °C. Si d’autres parents signalent des boutons, échangez vos informations par message : une date et un lieu suffisent, sans désigner personne.',
        ],
      },
      {
        t: 'Le pavillon des pionniers change de mains : acheter, vendre, emménager',
        paras: [
          'Les maisons construites à la naissance de la ville nouvelle passent peu à peu à d’autres familles. L’acheteur visite de jour, meubles en place, et regarde la toiture ou la cuisine. Ajoutez une question à votre liste : la maison a-t-elle reçu un traitement contre des insectes ? Une réponse franche, avec une attestation, vaut mieux qu’un silence gêné. Elle prouve que le sujet a été pris au sérieux. Interrogez aussi sur les meubles laissés sur place : un sommier « offert avec la maison » se regarde comme n’importe quelle occasion.',
          'Le jour des clés, visitez les chambres vides avant l’arrivée du camion. Une pièce nue se lit très bien. Suivez les plinthes avec une lampe rasante, ouvrez les placards coulissants, regardez les rails et le dessous des tablettes. Si un signe vous arrête, il est encore possible de traiter les murs et les sols sans déplacer un seul carton, ce qui simplifie tout.',
          'Et si c’est vous qui partez ? Réglez le problème avant de charger. Un **traitement des punaises de lit** exige deux passages espacés de 10 à 15 jours, à caler entre la signature et la date du déménagement. Emporter une literie douteuse dans la nouvelle maison revient à offrir un second logement à l’insecte. Gardez l’attestation avec les papiers de la vente.',
        ],
      },
      {
        t: 'Nuit chez un copain : ce que l’on dit, ce que l’on ne dit pas',
        paras: [
          'Votre fille est invitée samedi et vous venez de découvrir une punaise. Faut-il annuler ? Pour cette fois, oui, ou plutôt déplacer : l’après-midi au parc du bord de l’Oise remplace très bien la soirée pyjama. Expliquez la raison aux parents en une phrase. Ils préféreront toujours une vérité un peu gênante à une découverte dans leur propre chambre trois semaines plus tard.',
          'La situation inverse existe aussi. Un enfant dort chez vous, et vous apprenez le mardi que sa maison est touchée. Inspectez le couchage qu’il a occupé, lavez les draps à 60 °C et regardez l’endroit où son sac était posé. Remerciez la famille d’avoir parlé : c’est ce geste-là qui évite de traiter la moitié du quartier. Puis fixez-vous une date de fin de surveillance sur le calendrier de la cuisine, pour ne pas vivre avec le soupçon jusqu’à l’été.',
          'Aux enfants, dites les choses simplement. La punaise n’a aucun lien avec le lavage des dents ni avec la vaisselle, elle ne transmet pas de maladie connue d’après l’Anses, et des gens savent la faire partir. Un enfant informé montre plus facilement ses boutons. Celui que l’on a grondé les cache sous un pull, et l’on perd des semaines précieuses.',
        ],
      },
      {
        t: 'Du bac à sable au salon : meubles donnés entre parents',
        paras: [
          'Un lit à barreaux, une table à langer, un pouf de lecture : dans une ville de familles, les objets passent d’un enfant à l’autre à une vitesse étonnante. Cette entraide rend service, à condition de poser une étape entre le coffre de la voiture et la chambre. Le garage convient, sur une bâche claire, pour un quart d’heure d’examen.',
          'Regardez dans cet ordre : les trous, les coutures, le dessous. Un lit de bébé se démonte en quatre panneaux ; passez un coton-tige dans chaque perçage. Un tapis d’éveil se lave à 60 °C si l’étiquette l’autorise. Le pouf, rembourré et fermé, pose un vrai problème, car on ne voit jamais son cœur. Sans certitude sur sa provenance, laissez-le repartir. Les livres cartonnés et les jeux de construction, eux, se contrôlent en les faisant défiler un à un sous la lampe.',
          'Demandez au donneur, sans gêne, si quelqu’un a eu des boutons chez lui récemment. La question surprend rarement de nos jours. Précisez que vous l’aurez posée à n’importe qui. Et si vous donnez vous-même après une infestation, attendez la fin des deux passages, puis quelques semaines de calme. Notre article sur la [façon d’attraper des punaises](/blog/comment-attrape-t-on-des-punaises-de-lit) complète cette liste.',
        ],
      },
      {
        t: 'Immeuble neuf, voisins inconnus : créer le premier contact',
        paras: [
          'La commune est passée de 1 430 à 2 184 appartements entre 2017 et 2023. Dans ces résidences, chacun arrive la même année avec ses meubles, ses habitudes et son lot de cartons. Un bâtiment récent n’a rien d’un rempart : l’insecte ne naît pas dans le béton, il descend du camion. La première année est donc celle où un regard sur le sommier se justifie le plus.',
          'Profitez du groupe de discussion de l’immeuble, s’il existe, pour poser un message neutre. Exemple type : « Une punaise de lit a été trouvée au deuxième étage. Un traitement est prévu. Merci de vérifier vos matelas et de prévenir le syndic si vous voyez des taches. » Une seule information, une seule demande, aucune adresse exacte. Répondez en privé à ceux qui s’inquiètent, et prévenez le groupe quand le second passage est terminé : la bonne nouvelle mérite la même diffusion que la mauvaise.',
          'Pour les locataires, la règle est la même dans le neuf que dans l’ancien : le bailleur doit fournir un logement exempt de nuisibles, selon l’article 6 de la loi du 6 juillet 1989. Une photo datée et un courrier lancent la démarche. En cas de blocage, le numéro public 0806 706 806 renseigne sur la suite. Notre devis peut être établi au nom du propriétaire. La répartition des frais est expliquée dans [qui paie en location](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Bus, RER, amphithéâtre : le sac de l’étudiant qui rentre dîner',
        paras: [
          'La gare la plus proche se trouve de l’autre côté de l’Oise, et les 15 à 24 ans passent une bonne part de leur semaine dehors. Leur sac touche des sièges, des sols de salles de cours, des canapés d’amis. Le trajet lui-même inquiète à tort. Ce qui pèse, ce sont les nuits passées ailleurs, en colocation, chez des amis ou dans une chambre louée.',
          'Trouvez une place fixe à ce sac : un crochet dans l’entrée, jamais le lit. Videz-le complètement une fois par mois, coutures comprises, au-dessus de la baignoire. L’ordinateur et les livres se regardent à la lampe ; la trousse et la housse se lavent si leur matière le permet. Ce n’est pas une corvée supplémentaire, c’est l’occasion de retrouver trois chargeurs. Le soir, avant de dîner, la veste rejoint le même crochet et les chaussures restent au bas de l’escalier.',
          'S’il découvre des traces dans sa chambre d’étudiant, qu’il ne rapporte pas son linge à la maison « pour bien le laver ». Une laverie proche de chez lui convient mieux, à 60 °C, avec un sac neuf pour le retour des vêtements propres. Aidez-le surtout à écrire au bailleur et à prendre les photos. Le reste des gestes utiles figure dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Jouy-le-Moutier : le planning d’une famille de cinq, semaine après semaine',
    intro: 'Situation type : un pavillon de quatre pièces, des lits superposés, un bébé dans la chambre des parents. Le doute apparaît après une classe de découverte.',
    etapes: [
      { t: 'Le lundi du doute', x: 'La mère colle une mue sur du ruban adhésif et l’envoie en photo au 07 68 07 72 19. Nous confirmons qu’il s’agit bien d’une punaise de lit. Elle prévient aussi deux autres parents de la classe, sans citer l’hébergement.' },
      { t: 'Le devis de la semaine', x: 'Il est gratuit et tient compte des deux chambres suspectes. Le prix est connu avant la visite, avec la méthode prévue près du bébé : le froid et la vapeur.' },
      { t: 'La veille', x: 'Deux machines à 60 °C, un sac de peluches au congélateur, un mètre dégagé autour des lits. Les enfants dorment à leur place habituelle. Le bébé aussi : son lit à barreaux n’est pas déplacé dans le salon.' },
      { t: 'Le premier rendez-vous', x: 'Inspection de toute la maison, puis traitement des chambres concernées. Les lits superposés sont vus barre par barre. Le garage est contrôlé pour la valise du séjour.' },
      { t: 'Le second rendez-vous', x: 'Fixé 10 à 15 jours après, il attrape les larves sorties des œufs. La famille montre les endroits où elle a vu, ou cru voir, quelque chose. Aucune piste n’est écartée, pas même celle du plus jeune.' },
      { t: 'La fin du suivi', x: 'Un an de garantie écrite. L’attestation rejoint le dossier de la maison, et le ruban adhésif, le tiroir de la cuisine.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un traitement des punaises de lit à Jouy-le-Moutier ? Six points pour les parents pressés',
    intro: 'Entre deux trajets d’école, on n’a pas le temps de comparer dix sites. Pour un traitement des punaises de lit, ces six points trient très bien à eux seuls.',
    criteres: [
      { t: 'On vous parle des enfants', x: 'Âges, chambres, allergies : ces questions doivent arriver avant le prix. Elles déterminent la méthode et l’ordre des pièces.' },
      { t: 'Le montant est donné à distance', x: 'Des photos et une description suffisent pour un devis écrit. Vous n’avez pas à payer un déplacement pour obtenir un chiffre. Et vous n’avez pas à décider pendant que quelqu’un attend dans votre entrée.' },
      { t: 'Deux visites, un seul accord', x: 'Assurez-vous que vous n’aurez rien à renégocier au milieu du traitement. Notre prix couvre les deux passages. Notez les deux dates sur le calendrier familial le même soir.' },
      { t: 'Le bon outil dans la bonne pièce', x: 'Un exterminateur doit savoir dire pourquoi il choisit le froid dans une chambre et un insecticide dans une autre, ou pourquoi il s’en passe.' },
      { t: 'Un certificat à jour', x: 'Certibiocide pour l’insecticide professionnel. Une société de désinsectisation habituée aux familles vous le présente en arrivant, sans attendre la question.' },
      { t: 'Des horaires de vraie vie', x: 'Un samedi, une fin de journée, un dimanche : nous intervenons 7j/7 sans majoration, avec garantie d’un an et attestation à la clé.' },
    ],
  },
  faq: [
    { q: 'Mon enfant revient de colonie avec des boutons : dois-je tout traiter ?', a: 'Non, pas avant d’avoir trouvé un insecte ou une trace. Isolez le sac, lavez le linge à 60 °C et inspectez son lit chaque semaine pendant un mois. Des boutons peuvent avoir une autre cause, que votre médecin pourra examiner. Si une tache noire ou une mue apparaît, envoyez-nous la photo.' },
    { q: 'Des lits superposés infestés sont-ils récupérables ?', a: 'Oui, dans bien des cas. Le bois et le métal se traitent par la vapeur sèche, les matelas et les textiles par la neige carbonique. Laissez la structure montée et dégagez son pourtour. Le technicien vous dira sur place si une pièce trop abîmée doit être changée, plutôt que l’ensemble.' },
    { q: 'Les murs mitoyens des pavillons de Jouy-le-Moutier laissent-ils passer l’insecte ?', a: 'Le passage est possible quand il existe une ouverture, par exemple autour d’un tuyau ou d’une prise. La cause la plus simple reste pourtant un objet échangé ou une valise. Prévenez le voisin accolé et invitez-le à regarder son lit côté mur : vous saurez vite si le problème concerne un seul logement.' },
    { q: 'Peut-on faire l’intervention pendant les heures d’école ?', a: 'Oui, c’est même pratique quand il y a de jeunes enfants. Un adulte doit être présent pour ouvrir les pièces et répondre aux questions du technicien. Précisez vos horaires dès la demande de devis. Soirs, samedis et dimanches sont également possibles, au même prix, si personne n’est disponible en semaine. Une urgence se signale dès l’appel.' },
    { q: 'La tente rangée au garage peut-elle abriter des punaises ?', a: 'C’est possible si elle a servi près de couchages infestés ou si elle a voisiné avec un matelas touché. Dépliez-la sur un sol clair, contrôlez les coutures, les poches et le sac. En l’absence de trace, refermez-la et étiquetez-la. Un doute sérieux mérite une photo avant les prochaines vacances.' },
    { q: 'Une punaise trouvée en décembre indique-t-elle une infestation d’hiver ?', a: 'Pas particulièrement : dans un logement chauffé, l’insecte reste actif toute l’année. Entre 21 et 27 °C, il lui faut un mois environ pour passer de l’œuf à l’adulte. Une découverte à Noël peut donc remonter à l’automne. Cherchez d’autres traces et repensez aux voyages ou meubles des mois précédents.' },
  ],
}
export default plus
