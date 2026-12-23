import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: 'DEP-92',
  signes: {
    titre: 'Punaises de lit dans les Hauts-de-Seine : six images pour ne plus douter',
    intro: 'Coupez la lumière du plafond et gardez une seule lampe, tenue presque à plat contre le tissu. L’éclairage rasant fait ressortir ce que le jour efface. Voici ce qu’il faut chercher, et l’endroit où cela se trouve dans un logement du 92.',
    items: [
      'L’adulte, brun-rouge, mesure 5 à 7 mm. Dans une chambre de tour, soulevez le bas du rideau et regardez l’angle entre la moquette et la baie vitrée, juste à la hauteur du lit.',
      'Les jeunes, de 1,5 à 4,5 mm, ont la teinte du thé clair. Sur un drap écru, ils se confondent avec le tissage : posez une feuille blanche sous la couture du matelas et tapotez.',
      'Un œuf ne roule pas, il colle. Dans un immeuble ancien de **Montrouge** ou de **Clichy**, passez la lampe au dos des plinthes hautes et sous le rebord d’une cheminée décorative.',
      'Ces petits points sombres sont du sang digéré. Dans un lit coffre, ouvrez le caisson et suivez la charnière : c’est un endroit que personne ne nettoie, donc une page restée lisible.',
      'Trois ou quatre boutons rapprochés, parfois en ligne, sur une peau découverte pendant la nuit. Ils orientent la recherche vers un lit, un canapé, un fauteuil de lecture. Ils ne remplacent pas une preuve.',
      'Ici, plusieurs générations vivent côte à côte. Dans une cité-jardin, contrôlez aussi le mur de la cage d’escalier. Laissez l’amas intact, il servira de point de départ au technicien.',
    ],
  },
  chiffres: {
    titre: 'Le logement altoséquanais en dix chiffres, face aux punaises de lit',
    intro: 'Qui vient d’arriver, qui reste vingt ans, qui dort à l’hôtel ? Le recensement répond, et ses réponses changent notre façon de mener une visite. Il compte des logements et des habitants, jamais des insectes.',
    lignes: [
      { i: 'Ménages installés depuis moins de deux ans', v: '94 637, soit 12,5 %', x: 'Un ménage sur huit a déballé sa literie récemment. La question « d’où vient ce matelas ? » arrive tôt dans notre conversation.' },
      { i: 'Le grand écart des emménagements', v: 'Levallois-Perret en tête, Villeneuve-la-Garenne en queue', x: 'Près d’un ménage sur six est arrivé il y a moins de deux ans dans la première, moins d’un sur vingt dans la seconde. L’une surveille les entrées, l’autre peut compter sur la mémoire des voisins.' },
      { i: 'Logements achevés de 2006 à 2020', v: '87 289, soit 11,8 %', x: 'Cloisons légères, placards posés contre le mur, baguettes de sol : un appartement récent offre moins de fentes, mais il en offre.' },
      { i: 'Grands logements, cinq pièces ou plus', v: '113 091, soit 15,0 %', x: 'Cela fait des portes à ouvrir, une par une. Notre devis distingue les pièces habitées la nuit de celles où personne ne s’allonge.' },
      { i: 'Le grand écart des studios', v: 'Clichy et Neuilly en haut, Villeneuve-la-Garenne en bas', x: 'Près d’un logement sur cinq n’a qu’une pièce à Clichy, un sur six environ à Neuilly, un sur dix-huit environ à Villeneuve. La chambre d’étudiant et l’ancienne chambre de service pèsent dans ces totaux.' },
      { i: 'Couples avec enfants', v: '194 571, soit 25,7 % des ménages', x: 'Un quart des foyers cumule cartables, doudous et soirées pyjama. Le lit d’enfant mérite le même contrôle que celui des parents.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '16,6 ans', x: 'On garde le lit d’appoint, le canapé descendu au bureau, la malle de vacances. L’inventaire des couchages réserve des surprises.' },
      { i: 'Résidences de tourisme et assimilées', v: '50 établissements, 13 862 lits', x: 'On y séjourne parfois des semaines, avec cuisine et placards. C’est un logement à part entière, et l’occupant a le temps d’y défaire ses valises.' },
      { i: 'Auberges de jeunesse et centres sportifs', v: '2 établissements, 1 054 lits', x: 'Des couchettes superposées et des sacs au sol : un groupe qui rentre d’un dortoir gagne à vider ses affaires dehors ou dans une baignoire.' },
      { i: 'Le grand écart des hôtels', v: 'Courbevoie, Nanterre et Issy d’un côté ; Garches, Bagneux et Bois-Colombes de l’autre', x: 'Les premières cumulent des milliers de chambres, les secondes n’ont aucun hôtel. L’insecte y arrive tout de même, dans le sac de celui qui a dormi ailleurs.' },
    ],
    note: 'Source des données : Insee, recensement 2023 pour les habitants et les logements, capacité hôtelière au 1er janvier 2026. Une ville où l’on déménage davantage n’est pas une ville plus infestée : ces chiffres suggèrent où regarder, ils ne disent pas ce que l’on trouvera.',
  },
  logements: {
    titre: 'Votre logement des Hauts-de-Seine et le traitement des punaises de lit qui lui convient',
    intro: 'Entre un trentième étage et une meulière de Chaville, la même méthode appliquée partout serait une erreur. Six logements types, avec pour chacun le point faible, l’outil et la préparation utile.',
    lignes: [
      { l: 'Appartement en tour, vers La Défense', risque: 'Caisson du lit escamotable, bas de rideau, bord de moquette', methode: '**Froid** sur textiles et mécanismes, contrôle des logements superposés', preparer: 'Réserver l’ascenseur de service, prévenir l’accueil' },
      { l: 'Grand appartement ancien à Neuilly ou Boulogne', risque: 'Tête de lit tapissée, alcôve, lit d’appoint du bureau', methode: 'Neige carbonique sur les étoffes, **vapeur** dans les moulures', preparer: 'Décrocher les cadres proches des lits, dégager les plinthes' },
      { l: 'Trois-pièces en cité-jardin, Suresnes ou Butte-Rouge', risque: 'Chambre d’enfants commune, palier étroit, porte d’entrée', methode: 'Protocole **mixte**, puis examen de la cage', preparer: 'Récupérer ce qui a été prêté aux voisins, et le dire' },
      { l: 'Barre d’après-guerre, Meudon-la-Forêt ou Colombes', risque: 'Gaines alignées, matelas de réserve derrière une armoire', methode: 'Vapeur le long des plinthes, insecticide dans les fissures si besoin', preparer: 'Noter les étages concernés sur une feuille' },
      { l: 'Chambre meublée, Nanterre, Antony ou Sceaux', risque: 'Sommier déjà ancien, tiroir sous le lit, chaise tapissée', methode: '**Cryogénie** de la chambre entière', preparer: 'Prévenir le gestionnaire, sortir les cours et l’ordinateur' },
      { l: 'Villa ou meulière, Garches, Vaucresson ou Chaville', risque: 'Chambres sous le toit, escalier de bois, malles', methode: 'Inspection par étage, traitement des seules pièces atteintes', preparer: 'Ouvrir le grenier, rassembler les valises au même endroit' },
    ],
    fin: 'Deux lignes vous ressemblent ? Prenez la plus contraignante pour vous préparer, puis envoyez une vue d’ensemble de la chambre. Le devis tient compte de ce que montre l’image et de [ce qui fait le prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit dans les Hauts-de-Seine : sept situations d’ici, et comment s’en sortir',
    intro: 'Pas de liste de corvées, mais des moments précis où une bonne décision évite des semaines d’ennui. Les scènes sont imaginées ; les conseils, eux, sont ceux que nous donnons au téléphone.',
    blocs: [
      {
        t: 'Au trentième étage : ce que la hauteur change, et ce qu’elle ne change pas',
        paras: [
          'On se figure la punaise au ras du trottoir. Elle prend pourtant l’ascenseur, au fond d’un sac, et se moque de l’altitude. Ce que change la tour, c’est l’organisation. Une même colonne peut réunir des propriétaires, des locataires meublés, un cabinet, un logement vide. Personne ne se croise, chacun a son interphone, et une infestation peut toucher trois niveaux sans que nul n’ait prononcé le mot.',
          'Commencez par le **gestionnaire**, qui sait quels appartements se superposent. Demandez-lui de contacter le logement du dessus, celui du dessous et vos voisins de cloison, avec une phrase neutre et une date. Dans une tour, on obtient plus facilement six portes ouvertes un même matin que six réponses à une enquête.',
          'Pensez ensuite à la logistique. Un ascenseur de service se réserve, un parking a une hauteur limite, un accueil demande un nom. Regroupez ces informations dans un seul message : le matériel de cryogénie arrivera sans attendre dans le hall. Dernier point, le lit escamotable, si commode dans un studio en hauteur. Son caisson garde la chaleur du dormeur et ses vérins ménagent de petites loges. Ouvrez-le entièrement avant de le photographier, matelas sanglé, et montrez-nous le fond.',
        ],
      },
      {
        t: 'Une semaine ici, un week-end là-bas : le pied-à-terre et la maison',
        paras: [
          'Du lundi au jeudi, un deux-pièces à Courbevoie ou à Puteaux ; le vendredi, un train vers la famille. Ce rythme convient à la punaise, qui dispose de deux adresses pour le prix d’un bagage. Les boutons apparaissent le dimanche soir et l’on accuse la maison. Le vrai foyer se trouve peut-être dans le studio de la semaine, ou l’inverse.',
          'Pour y voir clair, tenez un **carnet à deux colonnes** pendant quinze jours : nuit ici, nuit là-bas, piqûre ou non. La réaction de la peau pouvant tarder, notez aussi les boutons qui grossissent le surlendemain. Puis inspectez les deux lits, à commencer par celui que vous occupez le moins, puisque c’est celui dont vous vous méfiez le moins.',
          'Tant que le doute demeure, gardez deux garde-robes de nuit, une par adresse. Rien de ce qui a touché l’un des lits ne voyage vers l’autre. L’ordinateur, le dossier et le téléphone passent sans difficulté s’ils n’ont pas dormi avec vous. Le jour du traitement des punaises de lit, prévenez-nous que le logement restera vide plusieurs nuits. Entre les deux passages, une présence régulière aide : elle attire hors de leur trou les larves écloses. Si vous louez ce pied-à-terre, le propriétaire doit être informé, même quand vous n’y dormez que douze nuits par mois.',
        ],
      },
      {
        t: 'Travailler depuis son lit : quand le bureau s’invite dans la chambre',
        paras: [
          'Dans un T2 d’Issy ou de Boulogne, le bureau est parfois un coin de couette. On y passe la matinée adossé à l’oreiller, on y déjeune, on y fait une sieste avant la réunion suivante. Pour un insecte qui se guide au souffle et à la chaleur, l’horaire des repas s’allonge. Et l’on se met à trouver des taches sur le plaid du canapé, où l’on s’était installé pour changer.',
          'La première mesure est de **rendre au lit sa seule fonction**, au moins jusqu’à la fin du traitement. Une table, même minuscule, réduit le nombre d’endroits à inspecter. Rangez les câbles et la multiprise qui longent le sommier : une goulotte, un boîtier, une prise mal fermée font d’excellents abris. Débranchez-les avant la visite pour que nous puissions les ouvrir.',
          'Vient la question gênante : faut-il en parler au travail ? Si votre sac ne quitte pas l’appartement, rien ne presse. Si vous retournez au siège deux jours par semaine, accrochez-le à une patère, à la maison comme là-bas, et vérifiez sa doublure. Vous n’avez pas à raconter vos nuits à toute l’équipe. Un mot au service compétent suffit si un canapé partagé ou une salle de repos vous paraît suspect. Nous pouvons établir un devis pour ces espaces et passer quand les bureaux sont vides, sans perturber une journée de travail.',
        ],
      },
      {
        t: 'En cité-jardin, tout se prête : la perceuse, la poussette et le matelas d’appoint',
        paras: [
          'Suresnes, les Grésillons, la Butte-Rouge, Le Plessis-Robinson, Clamart : les Hauts-de-Seine ont gardé leurs cités-jardins. Les immeubles y sont bas, les cours plantées, et l’on se rend service d’un escalier à l’autre. Ce sont d’heureux voisinages. Ils expliquent aussi pourquoi un matelas gonflable peut visiter quatre familles entre Noël et Pâques.',
          'Il ne s’agit pas de renoncer à prêter. Il s’agit de savoir ce qui se prête sans arrière-pensée. Une perceuse, une échelle, un moule à gâteau : aucun souci. Une poussette, un lit parapluie, un siège rembourré : on ôte les housses, on les lave à 60 °C et l’on regarde les plis de la toile, **au départ et au retour**. Un matelas ou une couette, mieux vaut s’abstenir ([comment on les attrape](/blog/comment-attrape-t-on-des-punaises-de-lit)).',
          'Si vous découvrez des punaises de lit, faites le chemin à rebours. Qu’avez-vous reçu depuis deux mois ? Qu’avez-vous donné ? Appelez ces trois ou quatre personnes avant même d’afficher un mot dans l’escalier. On pardonne facilement un appel, moins facilement un silence. Le bailleur, prévenu avec cette petite liste, peut cibler les logements à contrôler au lieu de frapper à toutes les portes. Quant au local à poussettes, il se vérifie à la lampe : ce n’est pas un lieu où l’insecte s’installe, mais une étape possible.',
        ],
      },
      {
        t: 'Six semaines en résidence hôtelière : ni touriste, ni locataire',
        paras: [
          'Une mission à La Défense, un chantier, un divorce, un logement en travaux : on pose ses affaires dans un appartement-hôtel, et l’on s’y habitue. Les chemises vont dans la penderie, la valise vide glisse sous le lit, une plante arrive sur la table. Au bout de dix jours, vous connaissez la chambre mieux que l’équipe de ménage.',
          'Profitez-en. Le premier soir, inspectez comme un voyageur : draps relevés, tête de lit, dessous du canapé. Ensuite, **une minute par semaine** suffit, le jour où le linge est changé. Laissez la valise debout dans la salle d’eau ou près de la porte, fermeture tirée. Si vous repérez quelque chose, écrivez à la réception avec une image, et demandez un appartement situé sur une autre colonne plutôt que la porte d’à côté.',
          'Au moment de partir, ne videz pas tout dans l’urgence. Triez sur le carrelage : ce qui se lave part en sac fermé vers une machine chaude, ce qui ne se lave pas est regardé pièce par pièce. Pour l’exploitant, le séjour long a un avantage : l’occupant voit et signale. Encore faut-il l’écouter sans le soupçonner. Nous intervenons dans ces résidences comme dans un hôtel, en visitant aussi les logements mitoyens, et l’attestation permet de rouvrir l’appartement avec un document clair. Les [gestes propres à la location courte](/blog/punaises-de-lit-airbnb-location-courte-duree) valent également ici.',
        ],
      },
      {
        t: 'Préparer un concours à Sceaux ou à Nanterre sans y laisser son sommeil',
        paras: [
          'Une chambre louée près du lycée, neuf mois de travail, des nuits courtes. L’étudiant qui découvre des punaises en janvier a une mauvaise idée toute prête : ne rien dire pour ne pas perdre de temps. Au printemps, il dort trois heures, lampe allumée, et la chambre voisine est touchée à son tour. Le silence coûte plus de révisions qu’un rendez-vous.',
          'Un traitement des punaises de lit se cale dans un emploi du temps. Pour une chambre meublée, la **neige carbonique** a un atout : elle ne laisse pas de dépôt sur les classeurs et n’oblige pas à évacuer les lieux toute la journée. Choisissez une matinée de cours. La veille, faites tourner une machine à 60 °C et rassemblez les livres ouverts près du lit dans une caisse, sans les emporter ailleurs. Le second passage se fixe aussitôt, loin d’une épreuve blanche.',
          'Aux parents, qui apprennent parfois la nouvelle par hasard : évitez la phrase « tu n’as qu’à faire le ménage ». Elle est injuste, puisque la propreté n’y est pour rien, et elle referme la conversation. Aidez plutôt à écrire au propriétaire, avec les photos et la date d’entrée dans les lieux. Et si les nuits restent difficiles après la fin du traitement, c’est courant : la vigilance met du temps à retomber. En parler à un médecin ou à l’infirmière du lycée n’a rien d’excessif.',
        ],
      },
      {
        t: 'Un bébé pour bientôt : aménager la chambre dans un appartement qui n’en a pas',
        paras: [
          'À Montrouge, à Vanves ou à Levallois, l’arrivée d’un enfant se joue en mètres carrés. On pousse le bureau, on cède un placard, on accepte le berceau d’une cousine et la commode à langer d’une annonce. En trois semaines, davantage d’objets d’occasion entrent dans la maison qu’en trois ans. C’est le moment d’organiser un petit sas.',
          'Désignez un endroit au sol lisse, l’entrée ou la salle de bains, où chaque objet attend d’être examiné. Un berceau en bois se démonte ; on inspecte les trous de vis, le dessous des lattes et la jonction du fond. Les tours de lit, les peluches et les gigoteuses passent en machine. Le **matelas, lui, s’achète neuf** : c’est la seule dépense de cette liste qui ne se discute pas. Un fauteuil d’allaitement donné se retourne et se regarde agrafe par agrafe, ou se refuse poliment.',
          'Et si vous trouvez des traces à quelques semaines du terme ? Appelez sans attendre, en précisant la date prévue. Nous construisons un traitement des punaises de lit fondé sur le froid et la vapeur, et nous plaçons les deux passages avant la naissance quand le calendrier le permet. Vous n’aurez pas à porter de meuble : les techniciens s’en chargent. Gardez les vêtements de naissance dans des sacs fermés jusqu’au contrôle final. Notre article sur les [punaises de lit et les tout-petits](/blog/punaises-de-lit-bebe) complète ces conseils.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter des punaises de lit dans une tour des Hauts-de-Seine : exemple type en six temps',
    intro: 'Imaginons un couple dans un T2 au quatorzième étage, à Courbevoie. Elle voyage pour son travail, lui se gratte. L’exemple est fictif, l’enchaînement est celui que nous suivons.',
    etapes: [
      { t: 'Un doute partagé', x: 'Lui montre ses avant-bras, elle retourne le matelas. Un point noir s’étale sous un coton humide. Deux photos partent vers le 07 68 07 72 19, avec l’étage et la surface.' },
      { t: 'Les réponses, puis le prix', x: 'Nous demandons l’âge du lit, les derniers déplacements, la présence d’un animal. Le devis arrive, gratuit et détaillé, avec les deux passages. Le couple l’accepte ou prend le temps d’y penser.' },
      { t: 'La semaine de préparation', x: 'La gardienne est prévenue, l’ascenseur retenu. Les draps passent à 60 °C. La valise de la dernière mission, elle, est mise de côté : ses coutures seront examinées.' },
      { t: 'Le premier passage', x: 'Le sommier livre son secret, derrière une étiquette. Froid sur le lit et le canapé, vapeur le long de la moquette. Le chat a passé la matinée dans la cuisine.' },
      { t: 'Le retour du technicien', x: 'Dix à quinze jours ont passé. Il reprend sa fiche, vérifie chaque point noté et traite les larves apparues depuis. Le voisin du dessous, contrôlé lui aussi, n’avait rien.' },
      { t: 'Une année tranquille', x: 'L’attestation rejoint le dossier du bail. La valise a désormais sa place dans l’entrée. En cas de nouvelle trace dans le T2, la garantie d’un an s’applique.' },
    ],
  },
  choisir: {
    titre: 'À quelle entreprise confier ses punaises de lit dans les Hauts-de-Seine ? Six vérifications',
    intro: 'Prenez un papier et cochez. Une société de désinsectisation sérieuse passe ce contrôle en un seul appel, sans s’agacer des questions.',
    criteres: [
      { t: 'Elle s’intéresse à votre immeuble', x: 'Étage, gaines, voisins, gardien : si personne ne vous interroge là-dessus, il manque la moitié du diagnostic dans un département d’appartements.' },
      { t: 'Elle chiffre avant de sonner', x: 'Un total écrit, taxes comprises. Notre repère est public : **290 € TTC** en studio ou T1, et un devis gratuit pour tout le reste.' },
      { t: 'Elle parle des œufs', x: 'Un exterminateur qui promet d’en finir en une visite oublie l’éclosion. Vérifiez que le second passage est compris et daté ([le cycle de l’insecte](/blog/cycle-de-vie-punaise-de-lit)).' },
      { t: 'Elle montre ses certificats', x: 'Le **Certibiocide** encadre l’emploi des produits professionnels. Demandez-le à la personne qui se présente chez vous, pas seulement au standard.' },
      { t: 'Elle sait dire non', x: 'Non, ce n’est pas une punaise. Non, cette pièce n’a pas besoin d’être traitée. Ces refus vous font économiser et montrent que l’inspection a servi.' },
      { t: 'Elle laisse une trace écrite', x: 'Attestation, durée de garantie, pièces couvertes. Avec ces trois éléments, vous pouvez répondre à un bailleur, à un acheteur ou à une résidence. Chez nous, la garantie dure un an.' },
    ],
  },
  faq: [
    { q: 'Une punaise de lit peut-elle entrer par la fenêtre d’un étage élevé ?', a: 'Non, la punaise de lit ne vole pas. Si un insecte plat et ailé se pose sur votre vitre à l’automne, il s’agit sans doute d’une [punaise des bois](/blog/punaises-des-bois-maison) ou d’une espèce de jardin, qui ne pique pas les dormeurs. La punaise de lit arrive par un bagage, un meuble, un vêtement ou un logement voisin, quelle que soit la hauteur de l’immeuble.' },
    { q: 'Peut-on avoir des punaises de lit après un séjour à l’hôpital ?', a: 'C’est possible après toute nuit passée hors de chez soi, sans que l’établissement soit en cause pour autant : le sac a aussi connu une ambulance, une voiture, un vestiaire. Au retour, lavez le linge porté à 60 °C, examinez la trousse et les chaussons, puis rangez le sac loin du lit. Contrôlez les draps durant quelques semaines.' },
    { q: 'La moquette d’un appartement en tour doit-elle être arrachée ?', a: 'Non, pas pour cette raison. Les punaises se tiennent surtout sur le pourtour, sous la barre de seuil et contre la plinthe. La vapeur sèche et le froid traitent cette bande sans déposer le revêtement. Arracher une moquette avant l’inspection disperse les insectes et fait perdre des indices précieux. Attendez la visite, puis décidez selon son état.' },
    { q: 'Quand prévoir le traitement si je pars en mission deux semaines ?', a: 'Idéalement, faites réaliser le premier passage avant le départ et le second à votre retour, dans l’intervalle de 10 à 15 jours. Partir sans rien faire laisserait la colonie en place et vous exposerait à en emporter. Voyagez avec des vêtements sortis du lave-linge et une valise examinée. Un proche peut aussi nous ouvrir la porte.' },
    { q: 'Combien de temps après le traitement peut-on racheter un canapé ou un lit ?', a: 'Attendez le second passage et quelques semaines sans aucun signe. Un meuble neuf livré trop tôt peut être colonisé par une larve oubliée, et vous n’auriez rien gagné. Dans bien des cas, l’achat est d’ailleurs inutile, puisque le lit traité reste utilisable. Si vous changez malgré tout, choisissez un cadre simple, facile à démonter et à inspecter.' },
    { q: 'Que faire en urgence si des invités dorment chez moi ce soir ?', a: 'Dites-leur la vérité et proposez-leur une autre solution pour la nuit. S’ils ont déjà posé leurs sacs, mettez ceux-ci dans la salle de bains et conseillez un lavage à 60 °C au retour. Envoyez-nous ensuite une photo : l’identification peut lever le doute. Ne traitez rien vous-même dans la précipitation, une [bombe insecticide](/blog/fumigene-punaises-de-lit) disperserait les insectes.' },
  ],
}
export default plus
