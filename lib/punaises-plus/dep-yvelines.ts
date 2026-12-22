import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: 'DEP-78',
  signes: {
    titre: 'Six traces de punaises de lit à savoir lire dans un logement des Yvelines',
    intro: 'Une grande maison se fouille mal au hasard. Choisissez un seul lit, celui où l’on dort le plus, et regardez-le vraiment : draps ôtés, matelas dressé contre le mur, volets ouverts. Ces six images vous serviront de modèle.',
    items: [
      'Brune, ovale, plate comme une lentille écrasée quand elle est à jeun. Dans un lit de pavillon, elle se tient derrière la tête en bois, au ras de la plinthe, plutôt qu’au milieu du drap.',
      'Couleur paille, puis rouge vif après le repas. Les plus jeunes tiennent dans la tête d’une vis : dévissez celles d’un lit superposé, l’empreinte cruciforme en cache parfois une.',
      'Blancs, longs d’un millimètre, fixés par une colle qui résiste au plumeau. Sur un parquet versaillais, éclairez le joint au ras du sol ; dans une chambre de lotissement, soulevez l’agrafe du tissu sous le sommier.',
      'On dirait des piqûres de feutre alignées le long d’une couture. L’envers d’un galon de tenture ou le dos d’un cadre accroché au-dessus du lit en portent aussi.',
      'Bras, nuque, épaules : les zones laissées à l’air par le pyjama. Au bord des étangs et des forêts du 78, le moustique et l’aoûtat brouillent le diagnostic en été ; en janvier, le doute se réduit.',
      'Un amas de peaux vides, d’insectes de plusieurs tailles et de déjections. Photographiez-le de près, puis de loin pour situer le meuble, et refermez la porte de la chambre.',
    ],
  },
  chiffres: {
    titre: 'Logement et punaises de lit dans les Yvelines : dix chiffres à lire autrement',
    intro: 'Aucune statistique officielle ne recense les punaises par département. Celles du logement, en revanche, sont précises. Voici ce qu’elles nous apprennent avant même de sonner à une porte, à l’échelle du 78 puis d’une commune à l’autre.',
    lignes: [
      { i: 'Ancienneté moyenne des propriétaires dans leur logement', v: '18,2 ans', x: 'Presque deux décennies de meubles, de couvertures et de lits d’enfants gardés « au cas où ». Le grenier fait partie de la visite.' },
      { i: 'Ancienneté moyenne des locataires', v: '9,5 ans', x: 'Près de deux fois moins. Un lit loué change donc plus vite de dormeur, et l’état des lieux devient une pièce importante du dossier.' },
      { i: 'Personnes seules', v: '214 181 ménages, soit 34,5 %', x: 'Sans témoin au réveil, on met ses boutons sur le compte d’un nouveau savon. Un proche qui regarde vos draps vaut un premier diagnostic.' },
      { i: 'Familles monoparentales', v: '67 487, soit 10,9 %', x: 'Deux chambres d’enfant dans deux communes, un seul cartable : les deux parents gagnent à contrôler la même semaine.' },
      { i: 'Logements de deux pièces', v: '86 304, soit 13,9 %', x: 'Chambre et séjour se touchent. Quand le convertible sert aux invités, les deux pièces sont inspectées avec la même attention.' },
      { i: 'Constructions d’avant 1919', v: '43 607 résidences principales, soit 7,2 %', x: 'Peu répandues, mais exigeantes : corniches, alcôves, lambris. La vapeur sèche y prend plus de temps que dans un immeuble récent.' },
      { i: 'Constructions de 1946 à 1970', v: '149 185, soit 24,5 %', x: 'L’époque des grands ensembles de la vallée. Les appartements se superposent à l’identique, et leurs chambres aussi.' },
      { i: 'Immeubles ou maisons, selon la commune', v: 'Le Chesnay-Rocquencourt et Conflans, deux profils opposés', x: 'Plus de huit logements sur dix en immeuble au Chesnay, moins d’un sur deux à Conflans : ici on interroge les voisins, là on monte à l’étage.' },
      { i: 'Arrivées récentes, selon la commune', v: 'Vélizy, Maisons-Laffitte et Carrières-sous-Poissy parmi les plus mobiles', x: 'Près d’un ménage sur sept y a emménagé depuis moins de deux ans. Aux Clayes-sous-Bois ou à Limay, c’est environ un sur treize.' },
      { i: 'Hôtels, selon la commune', v: '7 à Montigny, 7 à Plaisir, 6 à Saint-Germain, aucun à Houilles', x: 'Les séjours d’affaires se concentrent dans l’ouest et autour des forêts. Dans les communes sans hôtel, c’est plutôt la valise de l’habitant qui voyage.' },
    ],
    note: 'Comment lire ce tableau : les chiffres du logement proviennent du recensement 2023, ceux des hôtels sont arrêtés au 1er janvier 2026, le tout publié par l’Insee. Ils dessinent des habitudes d’habitation. Ils ne disent rien du nombre de logements infestés, que personne ne mesure localement.',
  },
  logements: {
    titre: 'Punaises de lit dans les Yvelines : à chaque type d’habitat son plan de bataille',
    intro: 'Meulière, dalle, villa, péniche : nous avons retenu six logements que l’on croise d’un bout à l’autre du département. Le vôtre s’en approche sûrement.',
    lignes: [
      { l: 'Meulière sur trois niveaux à Houilles ou Viroflay', risque: 'Escalier de bois, chambres sous combles, lit de bébé conservé au grenier', methode: '**Vapeur** sur les marches et les lambris, froid sur chaque literie atteinte', preparer: 'Dessiner la maison et cocher les chambres occupées' },
      { l: 'Appartement de Parly 2 ou des Grandes Terres', risque: 'Placards intégrés, tête de lit fixée au mur, gaine de la salle de bains', methode: 'Neige carbonique et vapeur, visite des lots contigus', preparer: 'Avertir le gardien et demander les coordonnées du syndic' },
      { l: 'Quatre-pièces au Val Fourré ou à Beauregard', risque: 'Lits superposés, matelas supplémentaires, passages de tuyaux', methode: 'Protocole **mixte**, toutes chambres dans la même visite', preparer: 'Regrouper les jouets en bacs fermés, sans les changer de pièce' },
      { l: 'Studio d’étudiant à Guyancourt', risque: 'Canapé-lit, sac de linge du week-end, chaise de bureau en tissu', methode: '**Cryogénie** sur toute la pièce', preparer: 'Prévenir la résidence, vider le tiroir sous le lit' },
      { l: 'Cabine de péniche à Conflans', risque: 'Vaigrage, coffres sous couchette, rideaux de hublot', methode: 'Froid dans les coffres, vapeur dosée sur le bois verni', preparer: 'Ôter les coussins, assécher les fonds, ouvrir les panneaux' },
      { l: 'Gîte ou longère près de Rambouillet', risque: 'Poutres, matelas de réserve, plaids en laine', methode: 'Vapeur sur la charpente basse, laine isolée puis congelée', preparer: 'Retrouver la liste des derniers séjours' },
    ],
    fin: 'Une hésitation entre deux lignes ? Décrivez la pièce où vous dormez et joignez une photo du dessous du lit. Le prix d’un traitement des punaises de lit se calcule ensuite [selon les pièces concernées](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Habiter les Yvelines et tenir les punaises de lit à distance : sept situations racontées de près',
    intro: 'De la maison trop grande au dortoir de scouts, ces pages partent de la vie réelle du département. Lisez celle qui vous concerne, gardez les autres pour vos proches.',
    blocs: [
      {
        t: 'La maison où l’on change de chambre : dresser la carte des nuits',
        paras: [
          'Dans une maison de cinq pièces, on ne dort pas toujours au même endroit. Un parent finit la nuit dans le lit du petit, l’aîné descend au salon regarder un film, le ronfleur émigre dans le bureau. L’insecte, lui, suit l’itinéraire. Il se nourrit là où quelqu’un respire immobile pendant quelques heures, puis se retire à un mètre ou deux de la source de chaleur.',
          'Avant de nous appeler, prenez une feuille et reconstituez les **quinze dernières nuits**. Qui, où, avec quel oreiller ? Entourez les chambres où les boutons sont apparus en premier. Cette carte, que personne ne pense à faire, raccourcit nettement notre inspection. Elle nous dit par quel palier commencer et quelles pièces écarter.',
          'Ensuite, cessez de tourner. Chacun reprend son lit et le garde jusqu’au second passage. Cela paraît contraire au bon sens, mais une chambre désertée pousse des insectes affamés dans le couloir, et la carte devient illisible. Si un bébé dort dans la pièce atteinte, dites-le-nous : nous plaçons alors son lit en tête de liste, et nous le traitons à la neige carbonique ([le cas des tout-petits](/blog/punaises-de-lit-bebe)). Quant à la chambre vide au bout du couloir, visitez-la aussi, lampe en main, un soir où la maison est calme. Le lit sans dormeur est celui dont on oublie de parler au téléphone.',
        ],
      },
      {
        t: 'Vivre dans une très grande copropriété : le gardien, le plan et la bonne semaine',
        paras: [
          'Parly 2 et ses trente-sept résidences, Élysée 2 et ses mille appartements, les Grandes Terres dans leur parc : l’est des Yvelines compte des copropriétés grandes comme des villages. Une punaise de lit n’y est pas plus chez elle qu’ailleurs. Mais si l’information circule mal, trois copropriétaires peuvent faire venir trois personnes, à trois dates, pour une seule et même colonie.',
          'Le **gardien** change tout. Il sait quel appartement est loué, lequel est vide depuis l’automne, qui vient de refaire sa cuisine et percé une gaine. Prévenez-le tôt, avec des mots simples : un signalement, un numéro d’escalier, une date. Il pourra joindre le voisin du dessus sans ameuter la résidence.',
          'Du côté du syndic, demandez une chose précise plutôt qu’une réunion : l’autorisation de contacter les lots situés autour du vôtre, sur les six faces. Au-dessus, en dessous, à gauche, à droite, en face, derrière. Quand ces portes s’ouvrent la même semaine, le traitement des punaises de lit se fait en une seule campagne au lieu de trois. Nous préparons pour cela une consigne d’une page à glisser sous les portes, sans nom ni étage. Gardez enfin votre attestation : lors d’une vente, l’acheteur prudent pose la question, et vous répondez avec une date plutôt qu’avec un haussement d’épaules.',
        ],
      },
      {
        t: 'Rentrer de l’étranger : le conteneur, le garde-meuble et le premier soir',
        paras: [
          'Saint-Germain-en-Laye et son lycée international, Versailles, Le Chesnay : des familles s’y installent après trois ans passés à l’autre bout du monde. Leurs affaires arrivent avant elles, après elles, ou en deux fois. Entre le départ et la livraison, un matelas a pu séjourner des semaines contre celui d’un inconnu, dans un entrepôt où nul ne regarde les coutures.',
          'Prévoyez la réception comme une douane. Choisissez une pièce au sol dur, garage compris, où tout ce qui est rembourré attend un contrôle : literie, fauteuils, coussins, poussette, siège auto. Le bois et la vaisselle peuvent entrer directement. Coupez les films plastiques **au-dessus d’un drap blanc**, sous une bonne lumière, et repliez-les vers l’intérieur avant de les jeter. Un insecte tombé se verra tout de suite.',
          'Le premier soir, chacun veut dormir. Montez seulement les lits que vous avez examinés, quitte à laisser deux matelas au sol dans la même chambre. Les vêtements voyagent en machine à 60 °C ou patientent en sacs noués. Si une trace apparaît, notez la date de livraison et conservez le bordereau du transporteur : il établira la chronologie. Dans ce scénario, tout est encore groupé, et une urgence se transforme en affaire d’une matinée. Un mois plus tard, une fois les cartons répartis sur trois étages, ce serait une autre histoire.',
        ],
      },
      {
        t: 'Étudier à Saint-Quentin et rentrer le week-end : le trajet du sac de linge',
        paras: [
          'Le vendredi soir, le sac de sport quitte la chambre de Guyancourt et traverse le département. Il contient des draps, deux serviettes, un pull, et parfois davantage. On le pose sur le lit d’adolescent resté intact chez les parents, on descend dîner. Voilà comment deux adresses que tout sépare peuvent partager la même infestation.',
          'La parade ne demande aucune compétence. Le linge sale voyage dans un **sac hydrosoluble ou un sac-poubelle noué**, vidé tout droit dans le tambour. Le sac lui-même reste dans l’entrée, accroché, ouvert. L’ordinateur et les cours ne craignent rien si on les a posés sur un bureau et non sur la couette. Trois minutes le vendredi, trois minutes le dimanche.',
          'Dans la résidence, parlez. Les étudiants échangent leurs notes, leurs coussins, leur matelas d’appoint, et une chambre touchée depuis octobre reste silencieuse jusqu’aux partiels. Signalez au responsable, demandez un contrôle des chambres voisines, écrivez la date. Vous louez un logement : le bailleur doit vous le fournir exempt de nuisibles, meublé ou non. Pour les parents, un conseil : si votre enfant se gratte, ne lui interdisez pas la maison, isolez son sac. Notre article sur [le lavage des vêtements](/blog/traiter-vetements-punaises-de-lit) tient sur l’écran d’un téléphone, envoyez-le-lui.',
        ],
      },
      {
        t: 'Travailler à Vélizy ou à Montigny : la chambre d’hôtel vue par celui qui y dort',
        paras: [
          'Ingénieur en mission, formatrice de passage, monteur sur un chantier : l’hôtel d’affaires accueille des séjours de quelques nuits, du lundi au jeudi. On arrive tard, on jette sa veste sur le fauteuil, on glisse la valise entre le lit et la fenêtre. C’est exactement l’endroit à éviter.',
          'Avant de défaire quoi que ce soit, accordez **deux minutes** à la chambre. Valise dans la salle d’eau. Drap relevé aux deux coins côté mur, lampe du téléphone sur la couture, regard derrière la tête de lit si elle est décollée. Rien ? Installez-vous, en laissant le bagage sur son support et le linge porté dans un sac fermé. Quelque chose ? Photographiez, demandez une chambre qui ne soit ni mitoyenne ni située juste au-dessus, et gardez l’échange par écrit.',
          'Au retour, l’erreur classique consiste à ranger la valise dans le placard de la chambre, prête pour le lundi suivant. Trouvez-lui une place ailleurs, dans l’entrée ou au sous-sol, et aspirez ses plis une fois par mois. Pour l’employeur, un salarié qui signale des piqûres doit être remercié, pas suspecté : un mot au service qui réserve les hôtels protège toute l’équipe. L’hôtelier, de son côté, trouvera dans [notre article dédié](/blog/punaises-de-lit-hotel-que-faire) l’ordre exact des vérifications.',
        ],
      },
      {
        t: 'Hériter d’une chambre à coucher : le lit de famille, l’armoire et les draps brodés',
        paras: [
          'Vider la maison d’un parent à Chatou, à Marly ou à Limay, c’est trier une vie. Dans l’émotion, on emporte le lit en noyer, le fauteuil crapaud, une pile de couvertures en laine. Personne ne pense à les examiner. Pourtant, une personne âgée ne ressentait peut-être plus les piqûres, et la chambre a pu héberger des insectes sans que nul ne s’en aperçoive.',
          'Procédez **dans la maison d’origine**, avant le chargement. Un lit ancien se démonte par ses clavettes et ses longs boulons : inspectez les mortaises, passez un chiffon humide et regardez la couleur qu’il prend. Retournez le fauteuil, décousez cinq centimètres de la toile noire du dessous, éclairez les sangles. Les draps brodés supportent la machine chaude s’ils sont en coton ou en lin ; les couvertures passent en sachets au congélateur, trois jours pleins à −20 °C.',
          'Vous avez trouvé des points noirs ? N’abandonnez pas le meuble pour cela. Un traitement des punaises de lit par le froid, sur place et avant le déménagement, évite d’infester la maison qui le recevra et respecte la patine. Prévenez aussi les frères et sœurs qui ont emporté leur part la semaine d’avant : ils ne vous en voudront pas. Et si la maison doit être vendue, un logement contrôlé, attestation à l’appui, se visite plus sereinement qu’une chambre fermée à clé que l’on évite de commenter.',
        ],
      },
      {
        t: 'Vivre près des forêts : quand la punaise trouvée au mur n’est pas celle du lit',
        paras: [
          'Marly, Saint-Germain, Rambouillet, Fausses-Reposes : peu de jardins yvelinois sont loin d’un sous-bois. À l’automne, des insectes en forme de bouclier entrent par les fenêtres et se posent sur les rideaux. Verts ou bruns, larges, dotés d’ailes, ils bourdonnent et sentent fort quand on les touche. Ce sont des **punaises des bois**. Elles cherchent un abri pour l’hiver, ne piquent pas les dormeurs et n’ont aucun rapport avec votre matelas ([les distinguer](/blog/punaises-des-bois-maison)).',
          'La punaise de lit n’a pas d’ailes utilisables, ne saute pas, fuit la lumière et ne se promène jamais sur une vitre en plein midi. Si vous la voyez le jour, sur un mur, c’est que la colonie est déjà serrée. Une photo prise à côté d’une pièce de monnaie règle la question en un regard, et nous vous répondrons franchement s’il n’y a rien à traiter.',
          'La forêt compte tout de même par un détour : le camp scout, le gîte de randonneurs, le refuge où douze personnes partagent un dortoir. Là, c’est le dormeur précédent qui importe, pas le chêne voisin. Utilisez votre propre drap de sac, suspendez votre sac à dos au lieu de le glisser sous la couchette, et secouez vos affaires dehors, au soleil, avant de reprendre la voiture ([et si elle est déjà dans l’habitacle ?](/blog/punaises-de-lit-voiture)).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans les Yvelines : exemple type d’un traitement, maison de quatre chambres',
    intro: 'Situation type : un couple, deux adolescents, un pavillon mitoyen près de Plaisir. Les premières piqûres sont apparues après un séjour en location. Suivons le déroulé, étape par étape.',
    etapes: [
      { t: 'Un mercredi soir, trois photos', x: 'La mère envoie un drap taché, un gros plan flou et le dessous du sommier. Le troisième cliché suffit. Nous demandons qui dort où, et depuis quand.' },
      { t: 'Le devis arrive par écrit', x: 'Il mentionne quatre chambres à inspecter, la méthode envisagée et les deux dates. La famille compare, pose une question sur le lit superposé, puis donne son accord.' },
      { t: 'La veille', x: 'Quatre lessives chaudes, douze sacs fermés, les lits écartés des murs. Les adolescents ont vidé le dessous de leur bureau, ce qui n’était pas arrivé depuis longtemps.' },
      { t: 'La visite', x: 'Deux chambres sur quatre abritent des insectes. Froid sur les matelas, vapeur le long de l’escalier. Les deux autres pièces sont contrôlées et laissées telles quelles.' },
      { t: 'L’entre-deux', x: 'Pendant dix à quinze jours, on aspire doucement, on note chaque piqûre, on ne change pas de lit. Une larve aperçue n’est pas un échec : le second rendez-vous est prévu pour elle.' },
      { t: 'La clôture, puis l’année qui suit', x: 'Contrôle des quatre chambres, attestation, conseils pour le lit pliant du garage. La famille garde le plan de la maison et la garantie jusqu’à l’année suivante.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit dans les Yvelines : six questions à poser au téléphone',
    intro: 'Le département est vaste, et la distance sert parfois de prétexte au flou. Exigez des réponses nettes, de notre société de désinsectisation comme de n’importe quelle autre.',
    criteres: [
      { t: '« Combien, pour ma commune ? »', x: 'Rambouillet ou Versailles, la réponse doit exister avant le trajet, déplacement compris. Notre point de départ : **290 € TTC** pour un studio ou un T1, puis un devis gratuit.' },
      { t: '« Que comptez-vous comme pièce touchée ? »', x: 'Dans une grande maison, cette définition fait le prix. Demandez qu’elle soit écrite : insecte vivant, œuf, mue ou tache récente.' },
      { t: '« Qui vient, et avec quel certificat ? »', x: 'Un exterminateur qui emploie des biocides professionnels doit détenir le Certibiocide. Notez le nom et demandez à voir le document à l’arrivée.' },
      { t: '« Pouvez-vous éviter l’insecticide ? »', x: 'La bonne réponse n’est ni un oui ni un non immédiat, mais une question sur vos murs, vos occupants et l’ancienneté du problème ([les options](/blog/cryogenie-punaises-de-lit)).' },
      { t: '« Le retour est-il déjà daté ? »', x: 'Deux passages compris, avec deux dates sur le devis. Un second rendez-vous laissé « à voir » finit par manquer au moment où les œufs ont éclos.' },
      { t: '« Que me restera-t-il ensuite ? »', x: 'Un papier signé, une durée de garantie, un numéro qui répond. Chez nous : attestation, un an, et le même interlocuteur du premier message au dernier contrôle.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles passer d’une maison mitoyenne à l’autre ?', a: 'Oui, c’est possible, mais plus rare qu’entre deux appartements. Elles profitent d’une charpente commune, d’un passage de câble ou d’un doublage mal fermé. Si votre chambre est adossée à celle du voisin, parlez-lui et inspectez ce mur en premier. Dans une rangée de pavillons, l’origine reste plus probablement un bagage ou un meuble arrivé chez vous.' },
    { q: 'Peut-on recevoir des amis à la maison pendant le traitement ?', a: 'À dîner, oui, en gardant les manteaux dans l’entrée plutôt que sur un lit. À dormir, mieux vaut patienter jusqu’à la fin du traitement des punaises de lit, second passage compris. Vos invités pourraient repartir avec un insecte dans leur sac, et leur présence dans une chambre vide brouillerait notre suivi. Prévenez aussi la baby-sitter et les grands-parents qui dorment parfois sur place.' },
    { q: 'Un bungalow, un camping-car ou une caravane se traite-t-il aussi ?', a: 'Oui, avec les mêmes outils. Un véhicule de loisirs contient des banquettes, des coffres et une literie serrée, donc des cachettes faciles à atteindre une fois les coussins retirés. Le froid et la vapeur y sont bien adaptés. Envoyez-nous des photos de l’intérieur, indiquez où il stationne dans les Yvelines, et le devis suivra.' },
    { q: 'À partir de quand une infestation est-elle considérée comme importante ?', a: 'Dès que l’on trouve plusieurs stades, larves, adultes et œufs, dans plus d’une pièce. Le nombre de piqûres ne renseigne pas : une seule punaise peut piquer plusieurs fois. Des insectes visibles en journée, sur un mur ou au plafond, indiquent aussi une colonie ancienne. Dans ce cas, nous associons généralement deux méthodes et commençons par la literie.' },
    { q: 'Dois-je signaler d’anciennes punaises de lit à l’acheteur de ma maison ?', a: 'Soyez transparent : dites ce qui s’est passé, quand, et remettez l’attestation de traitement. Un épisode réglé et documenté rassure davantage qu’une découverte après la vente, source de litige. Pour la portée juridique exacte de cette information, interrogez votre notaire. De notre côté, nous pouvons contrôler les chambres avant la remise des clés.' },
    { q: 'Le lave-linge à 40 °C suffit-il si je fais deux cycles ?', a: 'Non. Répéter un lavage tiède n’additionne pas les degrés : des œufs peuvent y résister. Visez **60 °C**, en un seul cycle complet. Pour une laine ou un vêtement délicat, préférez le congélateur, à −20 °C pendant 72 heures au moins, dans un sachet fermé. Rangez ensuite le linge traité hors de la chambre jusqu’au second passage.' },
  ],
}
export default plus
