import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Les acariens de la poussière vivent dans le matelas, l’oreiller et le canapé : à Créteil, c’est par la chambre qu’il faut commencer, quel que soit l’étage.",
    "Notre technicien aspire avec un filtre HEPA, puis passe la vapeur sèche ou la cryogénie, deux méthodes qui ne laissent aucun produit sur la literie.",
    "Le prix : dès 120 € TTC pour une chambre, avec un devis gratuit établi avant toute intervention.",
    "Nos traitements sont garantis 1 an, et une attestation vous est remise après le passage.",
    "Dans une ville de tours, de résidences et de meublés étudiants, l’aération de la chambre et l’histoire du matelas comptent autant que le traitement lui-même.",
  ],
  blocs: [
    { t: "h2", x: "Studio, tour ou maison : trois logements cristoliens, trois terrains pour les acariens" },
    { t: "p", x: "Un acarien ne choisit pas un quartier, il choisit un **tissu tiède et humide**. Ce qui change d’une adresse à l’autre, c’est la façon dont l’air circule et l’âge des textiles. Créteil réunit sur une même commune des tours rondes, des barres des années 1950, des résidences étudiantes et de vieilles maisons près de la Marne. Voici ce que le technicien regarde dans chacun de ces cas." },
    { t: "h3", x: "Le meublé étudiant : un matelas dont personne ne connaît l’âge" },
    { t: "p", x: "L’université accueille plus de 25 000 étudiants et, d’après Wikipédia, un quart des appartements du grand chou central, près du boulevard Pablo-Picasso, a été attribué à des étudiants. Dans un meublé, le matelas passe d’un locataire à l’autre et garde les poussières de chacun. Une seule pièce sert souvent à dormir, cuisiner et faire sécher le linge : la vapeur des casseroles finit dans la couette. Le lit est donc la **première et parfois la seule surface à traiter**." },
    { t: "h3", x: "L’appartement familial du Mont-Mesly et des grandes résidences" },
    { t: "p", x: "Le grand ensemble du Mont-Mesly a été conçu avec 148 immeubles et 6 400 logements, à partir de 1956. Dans un appartement de cette génération, deux points sont à contrôler : les **bouches d’extraction** de la cuisine et de la salle de bains, et les entrées d’air au-dessus des fenêtres, parfois collées par un ruban adhésif pour couper le froid. Quand l’air n’entre plus, la vapeur produite par quatre ou cinq personnes reste dans les chambres, et les textiles l’absorbent." },
    { t: "h3", x: "La maison du vieux village ou des Bords de Marne" },
    { t: "p", x: "Ici, on inspecte de bas en haut. Une chambre posée au-dessus d’une cave voûtée, un mur qui sonne humide derrière la tête de lit, un tapis qui n’a pas bougé depuis dix ans : ces détails orientent le travail. Le matelas appuyé contre un mur froid mérite un contrôle de sa face cachée, car la condensation s’y dépose sans que l’on s’en aperçoive." },

    { t: "h2", x: "Comment soupçonner des acariens quand on ne peut pas les voir ?" },
    { t: "p", x: "Un adulte mesure environ un demi-millimètre selon l’université du Kentucky : vous ne le trouverez pas en soulevant le drap. On raisonne donc par indices. Le plus parlant est le **moment** où la gêne apparaît : au lever, en secouant la couette, ou dès que l’on s’allonge sur le canapé. Le deuxième est la durée, car la gêne ne suit pas une saison précise." },
    { t: "p", x: "Attention à ne pas confondre. Des boutons sur les bras ou les jambes ne viennent pas de l’acarien de la poussière, qui ne pique pas. Si vous voyez des traces noires sur les lattes ou les coutures, lisez plutôt notre page sur les [punaises de lit à Créteil](/punaises-de-lit/creteil). Et si le nez coule tous les matins, parlez-en à votre médecin : lui seul peut dire s’il s’agit d’une allergie, tests à l’appui." },

    { t: "h2", x: "Notre intervention à Créteil : du lit au canapé, dans cet ordre" },
    { t: "p", x: "Le technicien commence toujours par vous écouter : qui dort où, à quelles heures, depuis quand la literie est là. Pour une personne qui travaille la nuit, au CHU Henri-Mondor ou ailleurs, le créneau se cale sur son sommeil. Le déroulé est ensuite le même, avec des réglages propres à chaque matière." },
    { t: "ol", items: [
      "**Le relevé d’humidité** : un hygromètre posé loin de la fenêtre donne le point de départ de la chambre.",
      "**L’aspiration lente du matelas**, dessus, dessous et sur les côtés, avec une attention particulière au galon et aux poignées.",
      "**La vapeur sèche**, buse au contact, par bandes régulières. Le tissu tiédit en profondeur sans être trempé.",
      "**Le sommier et la tête de lit** : un sommier recouvert de tissu se traite avec le matelas, un sommier à lattes s’essuie.",
      "**Le convertible du séjour**, très courant en studio, ouvert et traité comme un vrai lit.",
      "**Les conseils écrits**, puis l’attestation avec la date, la méthode et les surfaces concernées.",
    ] },
    { t: "p", x: "Le détail de chaque appareil et de ses limites figure sur notre page consacrée au [traitement des acariens](/services/acariens). Pour préparer la venue, il suffit de retirer les draps, de dégager le tour du lit et de prévoir une prise accessible." },

    { t: "h2", x: "Vapeur, froid ou acaricide : que choisir pour votre literie ?" },
    { t: "p", x: "Pour une chambre, la réponse est presque toujours **sans produit**. La pulvérisation reste une solution de second rang, quand plusieurs pièces très chargées en textiles sont concernées et que l’occupant peut s’absenter le temps indiqué." },
    { t: "table", head: ["Situation", "Méthode proposée", "Pourquoi"], rows: [
      ["Matelas de meublé étudiant", "Aspiration HEPA et vapeur sèche", "Agit dans l’épaisseur, lit refait une fois sec"],
      ["Clic-clac ou convertible", "Vapeur sèche, mécanisme déplié", "Les plis retiennent la poussière"],
      ["Tissu délicat, coussin en velours", "Cryogénie", "Froid sec, aucune auréole d’eau"],
      ["Plusieurs pièces avec moquette", "Vapeur, puis acaricide si nécessaire", "Grande surface textile à couvrir"],
      ["Housse, drap, plaid lavables", "Machine à 60 °C", "Aucun besoin de technicien"],
    ] },
    { t: "p", x: "Un dernier mot sur la promesse : un traitement fait **baisser la population**, il ne soigne personne et ne vide pas un logement de tous ses acariens. Méfiez-vous de toute société de désinsectisation qui affirme le contraire." },

    { t: "h2", x: "Votre chambre en cinq contrôles, avant même de nous appeler" },
    { t: "p", x: "Cette petite inspection prend un quart d’heure et rend le devis plus précis. Notez les réponses ou photographiez-les." },
    { t: "ul", items: [
      "**L’étiquette du matelas** : composition, consigne de lavage de la housse, année si elle est lisible.",
      "**L’envers du matelas** : auréoles, toile humide au toucher ou points sombres au contact du sommier.",
      "**Le mur derrière le lit** : froid, taché, ou séparé d’une salle d’eau par une simple cloison.",
      "**Le sol** : moquette collée, tapis, parquet ou revêtement plastique, avec la dernière date de nettoyage en profondeur.",
      "**Les textiles qui dorment** : couette d’hiver sous le lit, valise en tissu, coussins empilés dans un angle.",
    ] },
    { t: "p", x: "Si l’envers du matelas présente une moisissure étendue, le traitement contre les acariens n’est pas la bonne dépense : mieux vaut le remplacer, trouver d’où vient l’eau, puis protéger le nouveau dès sa livraison. À l’inverse, un matelas ancien mais sec et ferme n’a aucune raison de partir à la déchetterie. Le technicien vous le dira franchement, même si cela réduit la prestation." },
    { t: "p", x: "Dernier point à regarder dans une tour : la **hauteur**. Aux étages élevés, le vent peut décourager d’ouvrir longtemps. Deux ouvertures brèves, avec une cale pour empêcher la porte de claquer, valent mieux qu’une fenêtre qui reste fermée par crainte du bruit ou du froid. Au rez-de-chaussée, c’est souvent la sécurité qui retient : aérez quand vous êtes présent, au réveil et avant le dîner." },

    { t: "h2", x: "Urgence ce soir : que faire avant de se coucher ?" },
    { t: "p", x: "Quelqu’un tousse ou se mouche sans arrêt dès qu’il est au lit ? Changez la taie et les draps pour du linge propre, retirez le dessus-de-lit et les coussins, ouvrez la fenêtre en grand dix minutes, puis fermez la porte de la chambre au chat et au chien. Si la personne a le choix, elle dort une nuit dans une pièce sans moquette. En cas de sifflement, d’oppression ou de difficulté à respirer, l’acarien n’est plus le sujet : **appelez le 15**." },
    { t: "p", x: "Pour le traitement, notre équipe répond en 5 minutes, à toute heure, sans majoration de nuit ni de week-end. Une photo du lit et du canapé suffit à chiffrer la plupart des demandes." },

    { t: "h2", x: "Résidences, hébergements, salles de repos : les acariens chez les professionnels de Créteil" },
    { t: "p", x: "Une résidence étudiante, un hôtel ou un foyer gèrent des dizaines de matelas identiques. L’erreur est de traiter seulement la chambre qui a fait l’objet d’une plainte. Nous proposons un **inventaire par chambre** (date d’achat du matelas, présence d’une housse, type de sommier), puis un passage groupé entre deux périodes d’occupation. Dans une crèche ou une école, le coin sieste et le coin lecture passent en priorité, sans produit, hors présence des enfants. Le prix est sur devis, et le rapport d’intervention indique les zones traitées." },

    { t: "h2", x: "Une année de chambre saine, de la rentrée à l’été" },
    { t: "ul", items: [
      "**Septembre** : emménagement. Aspirez et faites traiter le matelas avant la première nuit, puis enfermez-le dans une housse intégrale, fermée sur ses six faces.",
      "**Novembre** : le chauffage repart et les fenêtres se ferment. Relevez l’hygromètre matin et soir pendant une semaine ; ameli.fr situe la bonne zone entre 40 et 60 %.",
      "**Février** : dépoussiérez les bouches de ventilation et testez leur aspiration avec une feuille de papier.",
      "**Mai** : lavez couette et oreillers à 60 °C si l’étiquette l’autorise, avant de ranger les couvertures.",
      "**Juillet** : logement fermé pour l’été ? Laissez le lit nu et ouvert, sans plastique posé sur le matelas.",
    ] },
    { t: "p", x: "Ce qui fait revenir le problème tient en trois habitudes : la lessive étendue au pied du lit, la housse retirée parce qu’elle fait du bruit, et la literie d’occasion installée sans aspiration. Notre article sur le [bon taux d’humidité contre les acariens](/blog/acariens-humidite-maison) explique comment corriger la première. Vous habitez de l’autre côté de la limite communale ? La page [acariens à Maisons-Alfort](/acariens/maisons-alfort) décrit un bâti différent. Et pour de petits trous dans vos pulls, voyez les [anthrènes à Créteil](/anthrenes/creteil)." },
  ],
  faq: [
    { q: "Mon studio près de l’université n’a qu’une fenêtre : comment aérer sans courant d’air ?", a: "Ouvrez-la en grand, porte de la salle de bains ouverte, dix minutes le matin et dix minutes le soir. Une ouverture franche et courte renouvelle l’air plus vite qu’un battant laissé en position inclinée toute la journée, et elle refroidit moins les murs. Coupez le chauffage pendant ce temps. Laissez aussi le lit défait jusqu’à votre retour des cours : la couette repliée au pied, le matelas sèche." },
    { q: "Je quitte ma chambre meublée en juin : dois-je faire traiter le matelas avant l’état des lieux ?", a: "Rien ne vous y oblige pour de simples acariens, présents dans toute literie utilisée. Un matelas propre et aspiré suffit en général. Le traitement intéresse plutôt le bailleur, qui peut le programmer entre deux locataires et garder l’attestation dans son dossier. Si vous aviez signalé une humidité anormale pendant le bail, joignez vos courriers et vos photos à l’état des lieux." },
    { q: "Je dors le jour, volets fermés : ma chambre est-elle plus exposée ?", a: "Elle peut l’être, car on oublie facilement de l’aérer à votre réveil, en fin d’après-midi. Le plus simple est de décaler les gestes : ouvrez dès que vous vous levez, laissez le lit ouvert pendant votre service et ne refaites la literie qu’au retour. Pour notre passage, indiquez vos horaires au téléphone : le technicien peut venir en soirée ou le week-end, au même tarif." },
    { q: "Les balcons arrondis des Choux posent-ils un problème d’humidité dans la chambre ?", a: "Nous ne pouvons pas l’affirmer sans visiter le logement. Dans tout appartement dont un mur touche un balcon en béton, le technicien contrôle l’angle bas de la pièce : c’est là qu’une paroi froide peut condenser. S’il y trouve des traces sombres, il conseille d’éloigner le lit de quelques centimètres et de prévenir le bailleur par écrit. Le traitement de la literie vient ensuite." },
    { q: "Le matelas d’un convertible se traite-t-il comme un vrai matelas ?", a: "Oui, avec deux précautions. Le mécanisme doit être entièrement déplié, sinon les pliures gardent leur poussière. Il faut aussi laisser sécher le couchage ouvert avant de le refermer, faute de quoi l’humidité reste enfermée. Comme ce matelas est mince et sert chaque nuit dans un studio, une housse intégrale est utile, à condition de choisir un modèle assez souple pour le pliage." },
    { q: "Peut-on traiter plusieurs chambres d’une même résidence dans la journée ?", a: "Oui, si les accès sont organisés. Nous demandons au gestionnaire une liste des chambres, les tailles de lits et un créneau par étage. Les occupants retirent leurs draps la veille. Chaque chambre reçoit sa ligne dans le rapport, avec la méthode employée. Le tarif professionnel est établi sur devis, selon le nombre de lits et de canapés, et il est connu avant le premier passage." },
    { q: "Faut-il se méfier d’un matelas récupéré dans la rue ou donné par un ami ?", a: "Oui, moins pour les acariens que pour les punaises de lit, qui voyagent très bien ainsi. Un matelas trouvé sur le trottoir ne devrait pas entrer chez vous. Celui d’un proche peut être gardé après une inspection des coutures, une aspiration minutieuse et un traitement à la vapeur. Dans le doute, envoyez des photos des coins et des étiquettes, nous vous répondons gratuitement." },
    { q: "La climatisation ou un ventilateur aident-ils en été ?", a: "Un ventilateur déplace l’air sans l’assécher : il soulage la chaleur, mais il peut soulever la poussière d’un tapis. Une climatisation retire une partie de l’humidité, à condition que ses filtres soient propres. Dans les deux cas, dépoussiérez l’appareil avant la saison. Le repère reste l’hygromètre : tant qu’il indique une valeur modérée, vous rendez la chambre moins accueillante pour les acariens." },
    { q: "Combien de temps faut-il attendre avant de refaire le lit ?", a: "Après la vapeur sèche, on attend simplement que la surface soit sèche au toucher, fenêtre ouverte. Par temps humide, laissez-lui davantage de marge et relevez le matelas contre un mur. Après une cryogénie, la literie retrouve vite la température de la pièce. Si un acaricide a été appliqué, le technicien vous donne un délai précis avant de réoccuper la chambre, et il faut le respecter." },
    { q: "Exterminateur, désinsectiseur, spécialiste de la literie : qui appeler ?", a: "Un nettoyeur de matelas enlève surtout les taches. Un exterminateur habitué aux rats n’a pas toujours le matériel pour les textiles. Demandez donc trois choses : une aspiration avec filtre HEPA, une vapeur réellement sèche ou de la neige carbonique, et un certificat Certibiocide si un produit doit être employé. Un prix annoncé avant le déplacement et une attestation écrite complètent les bons signes." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.ca.uky.edu/ef646" },
    { label: "Wikipédia, Créteil", url: "https://fr.wikipedia.org/wiki/Cr%C3%A9teil" },
    { label: "Wikipédia, Mont-Mesly", url: "https://fr.wikipedia.org/wiki/Mont-Mesly" },
    { label: "Wikipédia, Choux (Créteil)", url: "https://fr.wikipedia.org/wiki/Les_Choux_de_Cr%C3%A9teil" },
  ],
}

export default fiche
