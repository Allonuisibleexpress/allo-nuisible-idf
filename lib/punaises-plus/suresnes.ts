import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92073',
  signes: {
    titre: 'Suresnes : apprendre à voir les punaises de lit, du plancher à la poutre',
    intro: 'Une ville en pente, des plafonds bas ou hauts, des lits sous les solives : à Suresnes, il faut parfois lever la tête. Chaque légende associe une photo à un endroit que l’on néglige.',
    items: [
      'Six pattes, un corps large et des bandes à peine marquées sur le dos. Au **Village anglais**, inspectez l’extrémité des poutres apparentes, à l’endroit où le bois entre dans le mur.',
      'Une larve de premier stade mesure 1,5 mm : l’épaisseur d’une pièce. Sur un lit à barreaux, suivez du doigt la rainure du fond réglable, puis regardez votre ongle.',
      'Pondus à l’abri, ils tiennent au bois comme une goutte de colle sèche. Les étiquettes cousues d’un matelas de bébé en dissimulent plusieurs dans un seul pli.',
      'Une ligne de points sombres à la jonction du mur et du plafond n’est pas forcément de l’humidité. Dans la **cité-jardin**, comparez les deux côtés de la cloison.',
      'Le bras de l’enfant venu finir sa nuit chez vous et le vôtre portent les mêmes boutons ? Contrôlez votre lit autant que le sien.',
      'Des œufs éclos, des mues et des insectes repus au même point : c’est la base d’où partent les autres. Une photo large, puis une de près, et l’on n’y touche plus.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit et habitat à Suresnes : neuf repères tirés du recensement',
    intro: 'Locataires en nombre, logements de deux ou trois pièces, bâti de toutes les décennies. Lisez ces données comme une carte du terrain ; la présence de l’insecte, elle, ne se constate que dans une chambre.',
    lignes: [
      { i: 'Locataires', v: '13 652 ménages, soit 61,6 %', x: 'Avant de payer quoi que ce soit, prévenez le propriétaire : la loi lui demande un logement exempt de nuisibles.' },
      { i: 'Logements de deux pièces', v: '5 942, soit 26,8 %', x: 'Ils étaient 5 087 en 2012. Un couple, un lit, parfois un berceau à un mètre : la chambre se traite d’un bloc.' },
      { i: 'Logements HLM loués vides', v: '7 670, soit 34,6 %', x: 'Un tiers des foyers peut recevoir la visite d’un technicien parce qu’un voisin a signalé des piqûres.' },
      { i: 'Appartements', v: '21 803, soit 88,1 %', x: 'Regardez où passent les tuyaux de chauffage : c’est le trajet le plus direct entre deux logements.' },
      { i: 'Construits entre 1919 et 1945', v: '3 653 logements, soit 16,8 %', x: 'Briques, planchers et menuiseries d’époque : la vapeur y rend de grands services, joint après joint.' },
      { i: 'Emménagements depuis moins de deux ans', v: '2 746 ménages, soit 12,4 %', x: 'Le lit et la commode du bébé viennent parfois d’un autre foyer. Vérifiez-les avant de peindre la chambre.' },
      { i: 'Habitants de 25 à 39 ans', v: '11 536, soit 23,6 %', x: 'L’âge des premiers enfants et des objets prêtés entre amis. Une lampe frontale trouve sa place dans la valise de maternité.' },
      { i: 'Logements vacants', v: '1 941 en 2023, 1 272 en 2017', x: 'Un appartement libre se contrôle avant la remise des clés, tant que les murs sont nus.' },
      { i: 'Hôtels et résidence de tourisme en 2026', v: '7 hôtels, 573 chambres, une résidence de 258 places', x: 'Près d’un quartier d’affaires, la literie change de client plusieurs fois par semaine.' },
    ],
    note: 'Chiffres Insee : population et logement en 2023, hébergements au 1er janvier 2026. Pour les enquêtes nationales sur l’insecte, ouvrez le [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Des quais au mont Valérien : traiter les punaises de lit selon le logement suresnois',
    intro: 'L’altitude ne change rien à l’insecte, mais le bâti change tout au traitement. Ces six situations types couvrent les cas que l’on rencontre du fleuve au plateau.',
    lignes: [
      { l: 'Maison du Village anglais', risque: 'Poutres, solives, combles, murs partagés', methode: '**Vapeur sèche** dans les fentes, froid sur les literies', preparer: 'Dégager sous les poutres, prévenir les voisins mitoyens' },
      { l: 'Appartement en brique de la cité-jardin', risque: 'Plinthes d’origine, chambre contre la cage', methode: 'Vapeur et neige carbonique, contrôle des logements liés', preparer: 'Répondre au courrier du bailleur, donner ses horaires' },
      { l: 'Tour du Mont-Valérien', risque: 'Colonnes, coffres techniques, lit près d’un mur commun', methode: 'Protocole **mixte** si plusieurs étages sont touchés', preparer: 'Laisser libre l’accès aux trappes' },
      { l: 'Pavillon du quartier Liberté', risque: 'Chambre parentale, nursery, chambre d’amis', methode: 'Lit après lit, sans produit près du bébé', preparer: 'Lister le matériel reçu ou prêté' },
      { l: 'Résidence récente à Écluse-Belvédère', risque: 'Lit coffre, tête de lit, canapé', methode: '**Cryogénie** du couchage et de ses abords', preparer: 'Vider le coffre, garder les meubles sur place' },
      { l: 'Studio en résidence pour seniors', risque: 'Fauteuil relax, lit, chevet encombré', methode: 'Froid et vapeur, à l’heure choisie par le résident', preparer: 'Avertir l’accueil, préparer un sac de rechange' },
    ],
    fin: 'Le studio et le T1 sont facturés dès 290 € TTC, les deux visites étant comprises. Pour une maison ou un appartement plus grand, le traitement des punaises de lit fait l’objet d’un devis gratuit ; [ce qui compose le prix](/tarifs/punaises-de-lit) est expliqué à part.',
  },
  guide: {
    titre: 'Vivre à Suresnes sans punaises de lit : guide pour scènes de famille et vieilles poutres',
    intro: 'Le lit où toute la famille se retrouve, la poussette prêtée par une collègue, la location de février, le voisin qui vous contamine d’inquiétude : sept moments à traverser sans s’affoler.',
    blocs: [
      {
        t: 'Dormir sous une poutre : lire le bois avant de lire l’insecte',
        paras: [
          'Une vieille pièce de charpente travaille. Elle sèche, se fend dans le sens du fil, s’écarte un peu du plâtre. Ces lignes sombres au-dessus du lit font le charme des maisons de 1923 et inquiètent dès que l’on parle de punaises. La question utile n’est pas « y a-t-il des fentes ? », car il y en a toujours, mais « laquelle est à portée d’un dormeur ? ». Une poutre au-dessus de l’escalier peut attendre ; celle qui surplombe les oreillers passe en premier.',
          'Montez sur un marchepied, une lampe à la main, l’autre appuyée au mur. Regardez la tranche inférieure de la poutre, puis les deux mètres de chaque côté de l’oreiller. Des points noirs alignés au bord d’une fente comptent ; une poussière beige au sol raconte plutôt un insecte du bois, sans rapport avec vos piqûres. Une photo de chaque cas suffit à les départager. Notez aussi l’endroit où la poutre rejoint le mur, car le plâtre y laisse un vide que l’on ne voit que de côté.',
          'N’essayez ni la bougie, ni le vernis, ni le mastic étalé dans l’urgence. La [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) pénètre dans la fente sans la noyer, puis le bois refroidit en quelques instants. Si vous souhaitez reboucher pour l’esthétique, attendez la fin de la surveillance. En patientant, déplacez simplement le lit de trente centimètres, dans la même chambre. Vous gagnerez aussi la place de poser l’escabeau.',
        ],
      },
      {
        t: 'Dimanche, huit heures : tout le monde dans le lit des parents',
        paras: [
          'Le petit arrive avec son lapin, l’aînée avec un livre, le chat suit. Ce rendez-vous-là fait partie de la vie de famille, et il explique bien des passages d’une chambre à l’autre. Une punaise ne vit pas sur le corps, mais un doudou, une couverture ou une robe de chambre qui font l’aller-retour peuvent en transporter une. Le lit des parents devient alors la gare de correspondance. Personne n’y pense, car ce lit-là est toujours fait au carré.',
          'Inutile d’interdire la tradition. Changez-en les accessoires : une couverture réservée à ce lit, un doudou qui reste dans la chambre de l’enfant, les livres posés sur le chevet et non sous l’oreiller. Si une chambre est suspecte, suspendez les visites matinales deux ou trois semaines et déplacez la réunion à la cuisine, autour des tartines. Les enfants retiendront le petit-déjeuner, pas la raison du changement.',
          'Quand nous inspectons une maison, nous demandons toujours qui va dans quel lit, et quand. La réponse guide la lampe. Un traitement des punaises de lit qui oublie le lit commun laisse un relais entre deux pièces saines. Soyez donc précis, même pour la sieste du mercredi ou le film du samedi soir : cela n’a rien d’indiscret, c’est un itinéraire.',
        ],
      },
      {
        t: 'Berceau, poussette, table à langer : la grande tournée du matériel prêté',
        paras: [
          'Entre jeunes parents, tout circule. Un couffin sert à quatre bébés, un tapis d’éveil fait le tour du bureau, une gigoteuse passe de cousine en cousine. Ce partage est une bonne idée, à condition d’ouvrir l’œil au moment du relais. Le prêteur de bonne foi ignore parfois ce que son grenier a hébergé. Ce qui touche le sommeil mérite l’examen le plus complet : berceau, matelas, tour de lit, nacelle.',
          'Travaillez sur une table, en plein jour. Déhoussez tout ce qui se déhousse, retournez les plastiques, éclairez les vis et le fond réglable. Les textiles passent à **60 °C** quand l’étiquette le permet. Un matelas dont la mousse s’effrite ou dont la housse ne s’ouvre pas sera remplacé, sans regret ni reproche. La baignoire en plastique et le stérilisateur, eux, ne posent pas de question. Un sachet pour les vis, une photo avant démontage, et le remontage se fera sans pièce en trop.',
          'La même politesse vaut dans l’autre sens. Vous découvrez des punaises après avoir prêté un berceau ? Téléphonez le jour où vous l’apprenez. L’autre famille aura le temps de regarder, et probablement rien à faire de plus. Pour les tout-petits, évitez absolument les aérosols dans la chambre ; notre article [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit) explique pourquoi ils ratent les œufs.',
        ],
      },
      {
        t: 'Février à la montagne : six couchages dans une location de trente mètres carrés',
        paras: [
          'Coin montagne, lits superposés dans l’entrée, banquette au salon, couettes fournies par l’agence. On arrive de nuit, on répartit les places, on s’endort. Accordez-vous dix minutes avant d’ouvrir les sacs. Laissez-les dans la salle d’eau et faites le tour des lits, un adulte par pièce : dessous de matelas, angle du mur, lattes, étagère au-dessus de la tête. Les enfants attendent avec un jeu de cartes sur le carrelage ; ils trouvent même cela amusant.',
          'Un doute sérieux se signale à l’agence le soir même, avec des photos, avant d’avoir dormi. Vous aurez ainsi une chance de changer d’appartement. Tout va bien ? Gardez malgré tout les habits portés dans un grand sac fermé et les combinaisons sur des cintres, loin des lits. Les skis et les bâtons, métal et plastique lisses, ne présentent guère d’intérêt pour l’insecte. Le bonnet oublié sur la banquette, un peu plus.',
          'Au retour, la montée des sacs vers les plateaux de Suresnes attendra une étape de plus. Triez dans la voiture ou sur le pas de la porte : lavable à chaud, sèche-linge, à inspecter. Notre page sur [les locations de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) donne la conduite à tenir si des boutons sortent une semaine plus tard, ce qui n’a rien d’inhabituel.',
        ],
      },
      {
        t: 'Vous n’avez rien, et pourtant le technicien veut entrer chez vous',
        paras: [
          'Un courrier annonce une visite dans tout l’escalier. Vous n’avez pas un bouton, votre appartement est impeccable, et l’on vous demande de dégager vos lits. L’agacement est compréhensible. Cette inspection vous protège pourtant plus qu’elle ne vous dérange : elle dure peu, ne déclenche aucun produit si rien n’est trouvé, et donne une réponse claire à une question que vous finiriez par vous poser. Voyez-la comme un relevé de compteur : dix minutes, un résultat, un trait sur la liste.',
          'Préparez le strict nécessaire. Le dessous du lit libre, le chevet léger, les plinthes de la chambre accessibles. Signalez les murs qui touchent l’appartement concerné, sans demander lequel s’il ne vous est pas indiqué. Vous pouvez assister à tout, poser des questions, demander que l’on vous montre les endroits examinés. Le résultat vous est donné sur place, avant que l’on passe à la porte suivante.',
          'Trois semaines plus tard, refaites vous-même le tour, puis encore un mois après. Un voisin en cours de traitement n’est pas un danger, c’est un voisin qui s’en occupe. Dans un ensemble ancien, l’absence de réaction coûte bien plus cher à l’escalier entier. Et si l’on trouve quelque chose chez vous, vous l’aurez su tôt, avec un seul lit à traiter.',
        ],
      },
      {
        t: 'Résidence services, résidence autonomie : garder la main sur sa porte',
        paras: [
          'Avoir son logement à soi tout en déjeunant au restaurant du rez-de-chaussée : c’est le principe, et il vaut aussi pour les nuisibles. L’occupant reste chez lui. On ne fouille pas sa chambre dans son dos, on lui explique, on lui propose un horaire. S’il entend mal ou se fatigue vite, une note en gros caractères et un rendez-vous le matin arrangent bien des choses. Un proche peut assister à la visite, s’il est invité par la personne concernée et non imposé.',
          'Les objets apportés de l’ancienne maison méritent une vérification avant l’installation : fauteuil préféré, lit d’appoint pour les petits-enfants, coussins au crochet. Faites-la la semaine d’avant, tranquillement, plutôt que dans le hall le jour J. Une fois installé, le fauteuil du soir compte autant que le lit, car on y somnole plusieurs heures. C’est là que l’on trouve parfois les premières taches. Retournez le coussin d’assise une fois par mois, à date fixe, et regardez dans les coutures.',
          'La famille, elle, évite deux maladresses : tout jeter sans demander, et tout raconter à la salle à manger. L’Anses ne connaît pas de maladie transmise par cette piqûre ; il n’y a donc pas lieu d’isoler quelqu’un. Nous prévenons la direction avec l’accord du résident, traitons le studio [par le froid](/services/cryogenie-punaises-de-lit) et la vapeur, puis remettons un document qui répond aux questions des voisins de couloir.',
        ],
      },
      {
        t: 'Le lendemain du passage : ce que l’on voit, et ce que cela veut dire',
        paras: [
          'Vous vous réveillez, vous soulevez le drap, il y a un insecte. Mort, sec, sur le dos ? Il est tombé d’une fissure traitée. Vivant mais lent ? Notez l’endroit et prenez une photo. Une petite larve pâle au bout de dix jours ? Elle sort d’un œuf que rien n’avait atteint, et la seconde visite est prévue pour elle. Aucun de ces cas ne signifie à lui seul que tout a échoué. Écrivez simplement la date et la pièce sur le compte rendu.',
          'Les boutons, de leur côté, ont leur propre horloge. Certains apparaissent plusieurs jours après la piqûre et peuvent donc raconter une nuit d’avant le traitement. Ne comptez pas les marques, comptez les traces fraîches sur un drap blanc. Changez-le le jour de l’intervention, puis chaque semaine, et regardez-le à la lumière de la fenêtre avant de le mettre au lavage.',
          'Pendant cet intervalle, ne lavez pas les plinthes à grande eau si un produit a été posé, n’ajoutez aucune bombe et ne réorganisez pas la chambre. Appelez-nous en revanche si les traces augmentent nettement. Un traitement des punaises de lit se juge après les deux passages, sur plusieurs semaines calmes, et non sur un matin où l’on a peur de regarder.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Suresnes : les étapes, racontées pour une maison mitoyenne type',
    intro: 'Situation type : un couple, un bébé de six mois, une maison à deux niveaux avec poutres. Les traces viennent d’un berceau d’appoint prêté l’été précédent.',
    etapes: [
      { t: 'Le doute', x: 'Trois points noirs sur le bois du berceau. Les parents photographient, laissent l’objet dans la chambre et nous écrivent sur WhatsApp.' },
      { t: 'Les questions', x: 'Âge de l’enfant, nombre de niveaux, matière des plafonds. Le prix est annoncé avant toute visite, par un devis gratuit.' },
      { t: 'La mise au propre', x: 'Gigoteuses, draps, peluches lavés à 60 °C ou placés 72 heures à −20 °C. La poutre au-dessus du lit est dégagée.' },
      { t: 'Le jour des poutres', x: 'Vapeur dans les fentes proches, neige carbonique sur les literies. La seconde chambre et le canapé sont inspectés eux aussi.' },
      { t: 'La deuxième venue', x: 'Dix à quinze jours ont passé. Le technicien revoit chaque assemblage et vérifie que les éclosions ont bien été stoppées.' },
      { t: 'La vie normale', x: 'Le berceau est rendu avec une explication franche. L’attestation reste au dossier et la garantie d’un an prend la suite.' },
    ],
  },
  choisir: {
    titre: 'Comment choisir son entreprise contre les punaises de lit à Suresnes',
    intro: 'Six points à vérifier avant de dire oui, valables pour n’importe quelle société de désinsectisation. Un bon interlocuteur les aborde de lui-même.',
    criteres: [
      { t: 'La présence d’un enfant change la réponse', x: 'Parlez du bébé : la méthode proposée doit s’adapter, avec le froid et la vapeur en priorité. Pas de réponse claire, pas de rendez-vous.' },
      { t: 'Le bois ancien est pris au sérieux', x: 'Demandez comment une poutre fendue sera traitée. « On pulvérise partout » n’est pas une explication. Un traitement des punaises de lit dans du bois ancien se fait lentement, fente après fente.' },
      { t: 'Le total est connu d’avance', x: 'Un montant écrit, avant la route : dès **290 € TTC** pour un studio ou un T1, sur devis pour le reste.' },
      { t: 'La deuxième visite a une date', x: 'Elle se cale dès le premier jour, dans l’intervalle de 10 à 15 jours. Chez nous, deux passages compris signifie bien une seule facture.' },
      { t: 'L’exterminateur est identifiable', x: 'Nom, entreprise, **Certibiocide** : ces informations se demandent au téléphone et se vérifient à la porte.' },
      { t: 'L’après est prévu', x: 'Garantie d’un an, attestation, numéro qui répond : renseignez-vous sur ce qui se passe au troisième mois, pas seulement au premier jour.' },
    ],
  },
  faq: [
    { q: 'Un berceau prêté peut-il contenir des punaises de lit ?', a: 'Oui, comme tout meuble où l’on dort. Contrôlez les vis, le fond réglable et les coutures du matelas avant la première sieste. Lavez les textiles à 60 °C et remplacez un matelas abîmé. Si vous voyez des points noirs ou un insecte, laissez le berceau où il est et envoyez-nous une photo.' },
    { q: 'Je n’ai pas de piqûres : suis-je obligé d’accepter une inspection ?', a: 'Mieux vaut l’accepter, car certaines personnes ne réagissent pas aux piqûres. La visite est courte et n’entraîne aucun traitement si rien n’est trouvé. Elle confirme que la colonie n’a pas franchi la cloison. Demandez la date par écrit et proposez un autre horaire si celui du bailleur ne vous convient pas.' },
    { q: 'Voir une punaise vivante après le premier passage, est-ce normal ?', a: 'C’est possible dans les jours qui suivent, notamment des larves sorties d’œufs non atteints. La seconde visite, dix à quinze jours plus tard, sert précisément à les éliminer. Photographiez l’insecte, notez l’endroit et n’ajoutez aucun produit. Si leur nombre augmente, appelez-nous sans attendre la date prévue.' },
    { q: 'Les punaises de lit peuvent-elles tomber du plafond ?', a: 'On en trouve parfois dans une fente de poutre ou un angle de plafond, au-dessus d’un lit, quand la colonie est importante. Elles redescendent surtout par le mur. Écartez le lit de la paroi, éclairez les bois apparents et signalez les points noirs. La vapeur sèche traite ces hauteurs sans inonder le bois.' },
    { q: 'Mon enfant dort parfois avec moi : faut-il traiter sa chambre aussi ?', a: 'Il faut l’inspecter, puis traiter seulement si elle présente des traces. Doudous et couvertures qui passent d’un lit à l’autre suffisent à créer un lien. En attendant la visite, gardez chacun dans son lit et laissez les objets de couchage dans une seule chambre. Le devis distingue les pièces touchées des autres.' },
    { q: 'Puis-je demander une intervention en urgence avec un nourrisson ?', a: 'Oui, signalez son âge dès l’appel au 07 68 07 72 19 : nous proposons le premier créneau libre, week-end compris, sans majoration. N’utilisez aucun fumigène en attendant. Placez le berceau loin du mur, avec un drap clair changé tous les deux jours, et gardez la tétée du soir loin du lit suspect.' },
  ],
}
export default plus
