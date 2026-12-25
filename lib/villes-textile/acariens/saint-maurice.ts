import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Pour faire reculer les acariens à Saint-Maurice, il faut agir sur trois leviers à la fois : la literie, les tissus du salon et l’air de la chambre.",
    "Nous employons la vapeur sèche et la cryogénie, deux méthodes sans biocide ; un acaricide complète le travail dans les cas les plus chargés.",
    "Dès 120 € TTC pour une chambre, garantie 1 an, devis gratuit remis avant toute intervention.",
    "Un acarien ne se voit pas et ne pique pas : ce sont ses résidus, inhalés, qui font réagir les personnes sensibles.",
    "Particularité locale : la ville descend du plateau de Gravelle à la Marne, avec des immeubles anciens, des résidences et du neuf, et chaque type de bâti appelle ses propres réglages.",
  ],
  blocs: [
    { t: "h2", x: "Du plateau à la rivière : trois logements de Saint-Maurice, trois terrains différents pour les acariens" },
    { t: "p", x: "Il n’existe pas de quartier « à acariens ». Il existe des chambres qui sèchent bien et d’autres non. À Saint-Maurice, la pente fait varier l’ensoleillement et l’exposition au vent sur quelques centaines de mètres. Plutôt qu’un conseil valable partout, voici trois cas types. Retrouvez le vôtre, il vous dira **par où commencer**." },
    { t: "h3", x: "L’immeuble ancien du Centre, au pied du coteau" },
    { t: "p", x: "Le bras de Gravelle et l’autoroute A4 passent à côté. Le bruit pousse à vivre fenêtres fermées, et les murs épais restent froids tard dans la saison. Le risque se trouve entre le mur et les meubles : une armoire plaquée, un lit d’angle, un matelas posé au sol. Laissez un espace derrière chaque meuble et ouvrez aux heures où le trafic faiblit. Un **double vitrage** ne remplace pas une entrée d’air." },
    { t: "h3", x: "La maison ou la petite résidence du Plateau" },
    { t: "p", x: "En hauteur, l’air est plus vif et la chambre sous le toit chauffe l’été. On y trouve volontiers une pièce d’amis, un bureau garni d’un vieux fauteuil, des couvertures empilées. Ces tissus servent peu mais vieillissent beaucoup. Le tri rapporte ici plus que la machine : ce qui n’a pas servi depuis deux ans peut quitter la pièce. Ce qui reste est **lavé, traité ou mis sous housse**." },
    { t: "h3", x: "L’appartement récent du Panoramis" },
    { t: "p", x: "Au Panoramis, des pavillons et des bureaux ont été démolis à partir de 2017 pour construire des immeubles. Un logement neuf est étanche et bien isolé, donc entièrement dépendant de sa ventilation mécanique. Si quelqu’un scotche une bouche parce qu’elle souffle du froid, l’humidité monte en quelques jours. Vérifiez qu’une feuille de papier **tient plaquée** contre la grille d’extraction : si elle tombe, l’air n’est plus tiré." },

    { t: "h2", x: "Sept indices qui désignent la chambre plutôt que le dehors" },
    { t: "p", x: "On ne « voit » pas une infestation d’acariens, on recoupe des indices. Aucun ne prouve quoi que ce soit seul ; trois ou quatre ensemble justifient d’en parler au médecin et de s’occuper du couchage." },
    { t: "ul", items: [
      "La gêne est maximale au réveil et s’efface une fois dehors.",
      "Elle diminue pendant les vacances, dans un autre lit.",
      "Faire le lit ou secouer un plaid déclenche une série d’éternuements.",
      "Elle dure au cœur de l’hiver, loin de la grande saison des pollens.",
      "Le matelas n’a jamais été protégé et on ne sait plus quand il a été acheté.",
      "La vitre est mouillée le matin.",
      "Du linge sèche régulièrement à moins de deux mètres du lit.",
    ] },
    { t: "p", x: "Des marques rouges sur la peau, en revanche, n’appartiennent pas à cette liste. Elles orientent vers un insecte piqueur, et la page [punaises de lit à Saint-Maurice](/punaises-de-lit/saint-maurice) sera plus utile que celle-ci." },

    { t: "h2", x: "Comment nous traitons, à deux pas de nos bureaux" },
    { t: "p", x: "Notre société de désinsectisation a son siège au 6 bis rue du Val d’Osne. L’avantage pour vous est concret : le technicien peut passer regarder un matelas, prendre une mesure et vous remettre un devis gratuit sans que cela devienne une expédition. Le jour convenu, il protège le sol, repère les prises et vous demande de **ne pas faire le ménage juste avant**, afin de ne pas remettre la poussière en l’air." },
    { t: "table", head: ["Étape", "Ce que fait le technicien", "Ce que vous faites"], rows: [
      ["Avant", "Relève température et humidité dans deux pièces", "Défaire le lit, lancer la lessive à 60 °C"],
      ["Aspiration", "Filtre HEPA sur matelas, sommier et sièges", "Attendre dans une autre pièce si vous êtes allergique"],
      ["Traitement", "Vapeur lente, ou froid sur les tissus fragiles", "Rien, sauf éloigner les animaux"],
      ["Séchage", "Relève le matelas, crée un courant d’air", "Garder les fenêtres ouvertes si le temps le permet"],
      ["Bilan", "Remet le rapport et les réglages conseillés", "Poser les housses, refaire le lit"],
    ] },
    { t: "p", x: "La buse à vapeur avance très lentement. Passer vite rassure l’œil mais ne chauffe que la surface. C’est la différence avec un nettoyeur domestique, qui mouille davantage et pénètre moins. Pour un **matelas à mémoire de forme**, l’étiquette décide : si elle interdit la chaleur, nous passons à la neige carbonique. La liste complète des supports traités est sur [notre page acariens](/services/acariens)." },

    { t: "h2", x: "Faut-il un acaricide ? La réponse dépend de trois questions" },
    { t: "p", x: "Combien de pièces, quels tissus, quelles personnes. Une seule chambre, un matelas récent, un nourrisson : pas de produit. Un logement entier moquetté, inoccupé plusieurs mois, sans personne fragile : un acaricide peut compléter la vapeur. Entre les deux, nous exposons les options et vous choisissez. Le Certibiocide de nos techniciens **les autorise** à utiliser ces produits ; il ne les oblige pas à le faire." },
    { t: "p", x: "Sachez aussi ce que la recherche en dit. L’université du Kentucky note que ces substances tuent bien les acariens, mais que les essais cliniques montrent peu d’amélioration des symptômes si l’on ne fait que cela. Les protéines gênantes restent dans la poussière, **que l’acarien soit mort ou vif**. D’où l’ordre que nous suivons : enlever, enfermer, assécher, et pulvériser en dernier recours." },

    { t: "h2", x: "Vous refaites la chambre ? Les choix qui comptent contre les acariens" },
    { t: "p", x: "Un déménagement ou des travaux sont l’occasion d’agir une fois pour longtemps. L’Assurance maladie donne trois repères : un **sol dur lavable** au lieu de la moquette, un sommier à lattes au lieu d’un sommier recouvert de tissu, des housses hermétiques à fermeture éclair. À cela, nous ajoutons une remarque de terrain : prévoyez la place de l’étendoir ailleurs que dans la chambre. Sans solution de séchage, l’humidité revient quoi que l’on achète." },
    { t: "h3", x: "Ce qui vaut la dépense" },
    { t: "p", x: "La housse intégrale vient en tête, si possible posée sur une literie neuve, pour ne rien enfermer d’ancien. Elle doit laisser passer l’eau au lavage tout en bloquant les particules. Ensuite, un store ou un voilage lavable à la place d’un double rideau. Enfin, une tête de lit en bois ou peinte au mur plutôt que capitonnée. Ces choix sont définitifs, alors qu’un traitement, lui, se répète." },
    { t: "h3", x: "Ce qui peut attendre" },
    { t: "p", x: "Le nettoyage des conduits d’air, souvent proposé, a peu de rapport avec les acariens : selon l’université du Kentucky, l’air y est probablement **trop sec pour eux**. Dégager les grilles visibles suffit. L’oreiller étiqueté « antiallergique » ne dispense pas non plus d’une housse, car le mot indique surtout que le garnissage est synthétique." },

    { t: "h2", x: "Mauvaise nuit en cours : les gestes utiles tout de suite" },
    { t: "p", x: "Prenez l’oreiller, mettez-le dans un sac, sortez-le de la chambre. C’est le tissu le plus proche du nez, et une serviette propre pliée le remplace jusqu’au matin. Ouvrez la fenêtre, éteignez le radiateur, passez une taie propre. Si une crise d’asthme survient ou si la respiration devient difficile, composez le **15** sans attendre. Le matelas peut patienter, pas le souffle." },
    { t: "p", x: "Pour le logement, appelez-nous au 07 68 07 72 19, y compris la nuit et les jours fériés, sans majoration. Une **urgence** acariens est rarement une affaire d’heures. Un anniversaire avec des cousins asthmatiques samedi, un retour de maternité lundi : voilà le genre de date que nous essayons de tenir." },

    { t: "h2", x: "Étudiants, soignants, résidences : le lit de passage" },
    { t: "p", x: "Saint-Maurice forme des infirmiers et des kinésithérapeutes, et compte un centre de formation d’apprentis. Beaucoup dorment dans une chambre meublée, sur un matelas qui a connu plusieurs promotions. Avant de poser votre drap, soulevez le protège-matelas. S’il est jauni ou absent, demandez-en un neuf au propriétaire et passez l’aspirateur sur le matelas le premier jour. Une **housse à fermeture éclair** se transporte ensuite d’un logement à l’autre." },
    { t: "p", x: "Pour les bailleurs, gestionnaires de résidences et établissements recevant du public, nous intervenons sur planning, chambre par chambre, avec un rapport unique à la fin. Les tarifs sont sur devis. Les règles propres aux internats et campus se trouvent dans notre dossier [universités et logements étudiants](/professionnels/universites)." },

    { t: "h2", x: "Quatre saisons pour ne pas repartir de zéro" },
    { t: "table", head: ["Saison", "Risque principal", "Une seule chose à faire"], rows: [
      ["Automne", "On ferme, on chauffe, le linge rentre", "Nettoyer les bouches d’air avant le premier froid"],
      ["Hiver", "Chambre trop chaude, buée", "Descendre vers 17 °C la nuit"],
      ["Printemps", "Couettes rangées sans lavage", "Laver avant de ranger, dans un sac fermé"],
      ["Été", "Nuits moites, matelas collant", "Laisser le lit découvert la journée entière"],
    ] },
    { t: "p", x: "Les symptômes baissent souvent en été, sans doute parce que l’on vit davantage dehors. Beaucoup relâchent alors leurs efforts, au moment où l’air tiède et humide convient le mieux aux acariens. La rentrée paraît ensuite brutale. Faites traiter la literie **fin août ou en septembre** si vous ne devez choisir qu’une date dans l’année." },
    { t: "p", x: "Enfin, ce qui relance le problème tient souvent à un objet : le fauteuil hérité, le tapis berbère acheté en voyage, la couette d’hiver sortie d’un placard humide. Traitez-le avant qu’il n’entre dans la chambre. Un exterminateur honnête vous dira la même chose. Pour aller plus loin, lisez [que faire contre les acariens du matelas](/blog/acariens-matelas) ; vos proches de la commune voisine trouveront leurs réponses sur la page [acariens à Charenton-le-Pont](/acariens/charenton-le-pont)." },
  ],
  faq: [
    { q: "J’habite face à l’A4 et je n’ouvre jamais : comment aérer quand même ?", a: "Choisissez deux créneaux courts, par exemple avant 6 heures et après 22 heures, et ouvrez en grand plutôt que d’entrebâiller toute la journée. Dix minutes renouvellent l’air sans refroidir les murs. Vérifiez en parallèle que la ventilation de la salle de bains tourne. L’Assurance maladie conseille justement d’aérer avant le lever du soleil ou après le coucher, pour les personnes sensibles aux pollens." },
    { q: "Mon appartement du Panoramis est neuf : peut-il déjà y avoir des acariens ?", a: "Oui, dès l’emménagement, car ils arrivent avec vos textiles, pas avec le béton. L’avantage du neuf est le sol lisse et la ventilation d’origine. Le point faible est l’humidité des premiers mois, quand le bâtiment finit de sécher. Aérez davantage la première année, protégez le matelas dès le premier soir et évitez de poser un grand tapis dans la chambre." },
    { q: "Puis-je vous apporter mon matelas au siège, rue du Val d’Osne ?", a: "Nous préférons venir chez vous. Le matelas n’est qu’une partie de l’histoire : le sommier, les rideaux et l’humidité de la pièce comptent tout autant et ne se jugent pas dans un local. Comme nous sommes voisins, le déplacement est court. Appelez ou envoyez des photos par WhatsApp : le devis est gratuit et nous vous disons si le passage est utile." },
    { q: "Mon mari rentre de rééducation avec un lit médicalisé loué : faut-il le traiter ?", a: "Non, ne traitez pas un matériel loué sans l’accord du prestataire, qui a son propre protocole de nettoyage. Occupez-vous de la pièce : enlevez le tapis, lavez les rideaux, retirez les fauteuils en tissu inutiles et aérez avant son arrivée. Nous pouvons traiter les textiles qui restent la veille ou l’avant-veille, afin que tout soit sec pour la première nuit." },
    { q: "Le bois de Vincennes tout proche apporte-t-il des acariens chez moi ?", a: "Pas ceux de la poussière, qui vivent dans les maisons. La forêt abrite d’autres acariens, comme les tiques, qui s’accrochent aux jambes et aux chiens en promenade. Ils ne colonisent pas les matelas. Inspectez-vous après une sortie dans les herbes hautes, et consultez un médecin si une rougeur s’étend autour d’une piqûre. Ce n’est pas une affaire de désinsectisation du logement." },
    { q: "Combien de temps restez-vous pour un deux-pièces ?", a: "Cela dépend surtout du nombre de textiles. Un lit double, un canapé et un tapis demandent plus de temps qu’un lit seul dans une chambre presque vide. Le technicien vous donne une durée en même temps que le devis, une fois les photos reçues. Prévoyez aussi le séchage : mieux vaut un rendez-vous le matin si vous voulez vous coucher dans la chambre le soir." },
    { q: "Peut-on laver une couette en plumes à 60 °C ?", a: "Regardez l’étiquette, puis la taille de votre machine : une couette serrée dans un petit tambour ne se lave ni ne sèche correctement. Une laverie équipée de grandes machines résout la question. Si l’étiquette interdit 60 °C, une housse intégrale autour de la couette bloque les allergènes. Une plume mal séchée garde l’humidité, ce qui est exactement ce que l’on cherche à éviter." },
    { q: "Les huiles essentielles vendues contre les acariens sont-elles une bonne idée ?", a: "Nous ne les conseillons pas. L’Assurance maladie demande aux personnes allergiques d’éviter les produits irritants pour les voies respiratoires et les parfums diffusés dans la maison. Un spray parfumé peut donc gêner davantage qu’il n’aide, et il ne pénètre pas l’épaisseur du matelas. La chaleur, le lavage et la housse agissent sans rien ajouter à l’air que vous respirez." },
    { q: "Je partage un studio en alternance avec un autre apprenti : comment faire ?", a: "Ayez chacun votre oreiller, votre couette et votre jeu de draps, rangés dans un sac fermé quand vous n’êtes pas là. La housse intégrale du matelas reste commune, avec un drap-housse changé à chaque relais. Celui qui part ouvre la fenêtre et laisse le lit nu quelques heures. Ces règles simples valent mieux qu’un nettoyage complet une fois par an." },
    { q: "Que couvre la garantie de 1 an pour les acariens ?", a: "Elle porte sur notre traitement, pas sur la disparition définitive des acariens, qui existent dans tous les logements habités. Si la gêne revient nettement alors que les conseils du rapport sont suivis, rappelez-nous : nous reprenons avec vous la literie, l’humidité et les textiles arrivés depuis. Gardez l’attestation remise le jour du passage, elle indique la date et les zones traitées." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), Vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Santé.fr, Comment limiter la présence d’acariens dans son logement ?", url: "https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Wikipédia, Saint-Maurice (Val-de-Marne)", url: "https://fr.wikipedia.org/wiki/Saint-Maurice_(Val-de-Marne)" },
  ],
}

export default fiche
