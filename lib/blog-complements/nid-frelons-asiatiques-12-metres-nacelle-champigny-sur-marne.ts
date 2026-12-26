import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Un nid à 12 mètres de haut : faut-il vraiment le détruire ?" },
    { t: 'p', x: "**Pas toujours, et un exterminateur de frelons honnête doit vous le dire.** Le plan national de lutte note que le second nid du frelon asiatique se trouve souvent à plus de 10 mètres, et que l'insecte devient agressif à moins de 5 mètres. Un nid au sommet d'un cèdre laisse donc plusieurs mètres de marge à celui qui passe dessous. La question utile n'est pas « à quelle hauteur est-il ? », mais « **qui peut s'en approcher à moins de 5 mètres ?** ». Un balcon, un velux, un élagueur ou un toit voisin changent complètement la réponse." },
    { t: 'table', head: ["Situation du nid", "Notre avis", "Pourquoi"], rows: [
      ["Au-dessus d'une école, d'une aire de jeux, d'une terrasse", "Traiter vite", "Public nombreux, risque de branche cassée ou de projectile"],
      ["Face à un balcon ou à une fenêtre d'étage", "Traiter vite", "Les occupants sont à la hauteur du nid"],
      ["Près de ruches", "Traiter", "Le plan national classe aussi ces nids parmi les priorités"],
      ["Élagage ou travaux prévus dans l'arbre", "Traiter avant le chantier", "Quelqu'un va monter à côté"],
      ["Fond de parc, aucun passage, arbre intact", "À discuter", "Risque faible, à comparer au coût de la nacelle"],
      ["Nid découvert après la mi-novembre", "En général, laisser", "Les futures reines sont déjà parties"],
    ] },
    { t: 'p', x: "Le plan demande d'ailleurs d'adapter l'effort à la densité locale. Là où l'insecte est peu présent, on favorise la destruction. Là où il est très répandu, on réserve l'intervention aux nids qui menacent le public ou des ruches. Une seule colonie peut compter plus de 5 000 ouvrières et produire en moyenne 500 futures reines : traiter en août ou en septembre, avant leur départ, a bien plus de sens qu'en décembre." },

    { t: 'h2', x: "Perche ou nacelle : ce qui décide sur place, bien avant la hauteur" },
    { t: 'p', x: "**L'angle de tir compte davantage que les mètres.** Une longue perche plie, et il faut une ligne dégagée entre le sol et le nid. Dans un conifère touffu, chaque branche dévie la canne. À l'inverse, un nid à 15 mètres dans un bouleau clairsemé se traite parfois depuis la pelouse. Voici ce que le technicien regarde avant de choisir :" },
    { t: 'ul', items: [
      "**La vue du nid** depuis deux ou trois endroits différents. Si l'on ne voit jamais son entrée, la nacelle prend l'avantage.",
      "**Le recul au pied de l'arbre** : une perche se manie de biais, un mur ou une clôture trop proche l'empêche.",
      "**Les lignes électriques.** L'INRS rappelle qu'il faut rester à plus de 3 mètres des fils nus sous tension, et à plus de 5 mètres au-delà de 50 000 volts. La règle compte aussi pour l'outil tenu en main.",
      "**L'état de l'arbre** : bois mort, champignons au tronc, branche fendue. On ne travaille pas dessous sans y regarder à deux fois.",
    ] },
    { t: 'p', x: "Grimper à la corde n'est pas une solution de rechange banale : le Code du travail la réserve aux cas où un équipement collectif est impossible, ou après une évaluation précise du risque. Avec une colonie au bout du trajet, nous préférons la plateforme. Pour voir une perche à l'œuvre sur un nid bien plus bas, lisez [le retrait au-dessus d'une porte](/blog/nid-frelons-porte-hauteur-perche)." },

    { t: 'h2', x: "Votre jardin supporte-t-il un camion nacelle ? Sol, pente et vent" },
    { t: 'p', x: "Un camion nacelle tient debout grâce à ses **stabilisateurs**, ces pieds qui s'écartent et portent tout le poids. Le guide de l'INRS est clair : il faut un sol résistant et presque horizontal, et l'on ne cale jamais sur une plaque d'égout ou une dalle dont on ignore la solidité. Une fosse septique, une cave sous la cour ou une pelouse gorgée d'eau peuvent suffire à tout annuler." },
    { t: 'table', head: ["À vérifier avant le jour J", "Ce qui pose problème", "Ce que vous pouvez préparer"], rows: [
      ["Largeur du portail et de l'allée", "Virage serré, poteau, voiture garée", "Une mesure et une photo avec un repère"],
      ["Nature du sol", "Terre molle, gravier épais, dalle ancienne", "Signaler cave, cuve, regard, fosse"],
      ["Pente", "Au-delà de la limite du constructeur", "Une photo prise de côté"],
      ["Ce qui dépasse", "Fils, balcon, guirlande, branches basses", "Une photo de l'ensemble, arbre compris"],
      ["Place autour", "Passage d'enfants, terrasse ouverte", "Vider la zone et prévenir la maison"],
    ] },
    { t: 'p', x: "Le **vent** a le dernier mot. Chaque machine affiche sa vitesse maximale admissible, et au-delà on ne monte pas, même si le client attend depuis le matin. Une seconde personne reste au sol : elle guide, surveille les abords et peut donner l'alerte. Un report pour cause de rafales est donc une bonne nouvelle, il montre que les règles sont suivies." },

    { t: 'h2', x: "Nacelle garée dans la rue : faut-il une autorisation de la mairie ?" },
    { t: 'p', x: "**Oui, dès que l'engin occupe la voie publique.** Le stationnement d'un camion-nacelle demande un **permis de stationnement**. En agglomération, la demande va le plus souvent à la mairie, parfois à l'intercommunalité. Sur une route départementale, elle va au Département. Si la circulation est touchée, il faut en plus un arrêté pour la signalisation ou l'alternat." },
    { t: 'ul', items: [
      "**Délai** : jusqu'à 2 mois d'instruction. Sans réponse au bout de ce délai, la demande est **refusée**, contrairement à ce que beaucoup imaginent.",
      "**Coût** : une redevance, fixée par la collectivité qui gère la voie.",
      "**Dossier** : la nature et la date des travaux, un plan de situation, un plan précis et une photo de l'emplacement.",
      "**Obligations** : laisser passer les piétons et les secours, puis rendre la chaussée en bon état.",
    ] },
    { t: 'p', x: "Deux mois, c'est long pour une colonie en pleine croissance. Quand le nid menace un trottoir ou une cour d'école, appelez directement la mairie : expliquez le danger et demandez si une procédure plus rapide existe. Demandez aussi, dans votre devis, **qui dépose la demande et qui règle la redevance**. Et si le camion tient dans votre allée, la question disparaît, c'est pourquoi nous la posons dès la première photo. Le coût d'une nacelle reste sur devis, les autres cas sont détaillés dans [nos tarifs guêpes et frelons](/tarifs/guepes-frelons)." },

    { t: 'h2', x: "Le nid est dans l'arbre du voisin ou de la commune : à qui de jouer ?" },
    { t: 'p', x: "On traite un nid avec l'accord de celui qui possède l'arbre, ou qui en a la charge. Vous ne pouvez donc pas nous envoyer chez votre voisin sans lui en parler, même si les frelons plongent sur votre salon de jardin. La première étape est un message simple, avec une photo et l'adresse exacte." },
    { t: 'table', head: ["Où est l'arbre", "Qui contacter", "À savoir"], rows: [
      ["Chez vous", "Une société de destruction de nids", "Prévenez les voisins avant l'intervention"],
      ["Chez un voisin", "Le voisin, puis la mairie s'il ne réagit pas", "Lui seul autorise l'accès à son terrain"],
      ["Dans une copropriété", "Le syndic", "L'arbre d'un jardin commun relève de l'immeuble"],
      ["Rue, square, école publique", "La mairie", "À Paris, la Ville prend en charge les nids de l'espace public municipal"],
      ["Bord de route départementale", "Le Département, ou la mairie qui transmettra", "Donnez un repère précis : numéro, borne, arrêt de bus"],
    ] },
    { t: 'p', x: "À Champigny-sur-Marne, le plus sûr est de téléphoner à la mairie avant toute démarche : chaque commune a sa façon de faire. La loi de 2025 prévoit que le signalement d'un nid de frelons asiatiques peut passer par le maire, ce qui en fait un interlocuteur logique, y compris pour un arbre privé. Le détail se trouve dans [notre article sur la loi et les personnes à prévenir](/blog/frelon-asiatique-loi-2025-qui-prevenir). Les habitants du secteur peuvent aussi consulter [la page nid de frelons en Val-de-Marne](/destruction-nid-frelon/val-de-marne)." },

    { t: 'h2', x: "Après l'hiver, que devient un nid resté à 12 mètres ?" },
    { t: 'p', x: "**Il se défait tout seul.** Ce n'est que du bois mâché : la pluie ramollit l'enveloppe, le vent l'arrache, et les oiseaux l'ouvrent pour manger les larves restées à l'intérieur. Le plan national cite ce repas d'hiver des passereaux parmi les raisons de ne pas traiter un nid trop tard dans la saison. Au printemps, il ne reste souvent qu'un moignon brun entre deux branches." },
    { t: 'img', src: '/blog/nid-frelon-asiatique-ouvert-par-oiseaux-hiver.jpg', alt: "Nid de frelons asiatiques brun, déchiqueté sur toute sa surface, dans les branches nues d'un arbre sur ciel bleu", legende: "Un nid de frelons asiatiques **ouvert par les oiseaux pendant l'hiver**, à Ribérac, en Dordogne. L'enveloppe lisse de l'été a disparu.", credit: 'Père Igor', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Nid_frelons_asiatiques_Rib%C3%A9rac.JPG' },
    { t: 'p', x: "Un nid qui a été **traité** mérite une précaution de plus. Selon le produit employé, il peut rester en place ou doit être décroché et éliminé dans une filière adaptée. S'il reste, le plan demande qu'il soit identifié comme traité. Gardez donc l'attestation de l'intervention et montrez-la à l'élagueur qui montera un jour dans l'arbre : il saura ce qu'il a sous la main." },
    { t: 'img', src: '/blog/nid-frelon-asiatique-abime-arbre-nu.jpg', alt: "Nid de frelons asiatiques abîmé, étages d'alvéoles visibles, accroché entre les branches nues d'un arbre", legende: "Quand l'enveloppe part, les **étages d'alvéoles** apparaissent. Ce nid ne sera plus habité : ce sont les morceaux qui tombent qu'il faut ramasser, avec des gants.", credit: 'Tsaag Valren', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Bois_d%27Amour_Josselin_02.jpg' },
    { t: 'p', x: "Voir l'ancien nid au-dessus de sa tête en mars inquiète, à tort. En revanche, son emplacement vous renseigne : le quartier a nourri une colonie entière l'année précédente. Regardez en avril et en mai sous les auvents, dans l'abri de jardin et dans les buissons, là où une nouvelle reine commence son petit nid, à moins de 5 mètres du sol. C'est aussi à ce stade que l'intervention est la plus simple. Pour décider quoi faire d'une boule repérée en plein hiver, suivez [notre guide du nid de frelon en hiver](/blog/nid-de-frelon-en-hiver)." },
  ],
  faq: [
    { q: "Comment estimer la hauteur d'un nid depuis le sol ?", a: "Prenez en photo l'arbre entier avec une personne debout au pied, à bonne distance du nid. Le technicien compte combien de fois sa taille tient jusqu'à la boule. Une maison voisine sert aussi de repère." },
    { q: "Le nid risque-t-il de tomber sur quelqu'un ?", a: "Un nid habité est entretenu et bien accroché à ses branches. Le risque monte après une tempête, si la branche casse, ou en fin d'hiver quand le papier se délite. Évitez de stationner dessous par grand vent." },
    { q: "Peut-on traiter à la nacelle sous la pluie ?", a: "Une pluie fine n'empêche pas toujours d'agir, mais un sol détrempé, un orage ou des rafales font reporter. C'est la personne qui conduit la nacelle qui tranche le jour même." },
    { q: "Pourquoi ne pas tirer sur le nid pour le faire tomber ?", a: "Un nid percé reste habité, la colonie est dehors et personne ne contrôle plus rien. Le plan national écarte même les billes d'insecticide tirées au lanceur, sauf impasse technique, parce qu'elles dispersent le produit autour." },
    { q: "Faut-il prévenir les voisins avant l'arrivée de la nacelle ?", a: "Oui, la veille si possible. Donnez l'heure prévue, demandez-leur de rentrer enfants, animaux et linge, et de déplacer les voitures qui gênent l'accès." },
    { q: "L'élagueur peut-il couper la branche avec le nid dessus ?", a: "Pas avec une colonie vivante : la scie et la chute de la branche provoqueraient une attaque à hauteur d'homme. On traite d'abord, on attend la fin de l'activité, puis l'élagueur travaille." },
    { q: "Le frelon asiatique est-il plus dangereux qu'un autre à cette hauteur ?", a: "Non. Sa piqûre n'est pas plus dangereuse que celle d'une guêpe ou d'un frelon européen, selon le plan national. Ce sont les piqûres en nombre, près du nid, et les allergies qui font la gravité." },
    { q: "Une photo floue suffit-elle pour demander un devis ?", a: "Oui pour un premier avis. Ajoutez deux vues utiles : l'accès depuis la rue et le pied de l'arbre. C'est souvent le terrain, plus que le nid, qui décide du matériel et donc du prix." },
  ],
  sources: [
    { label: "Ministère de la Transition écologique, plan national de lutte contre le frelon à pattes jaunes (2026)", url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/26193_PN.frelon-asiatique_BATweb_0.pdf' },
    { label: "INRS, plates-formes élévatrices mobiles de personnes, brochure ED 6419 (PDF)", url: 'https://inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6419.pdf' },
    { label: "INRS, réglementation du travail en hauteur", url: 'https://www.inrs.fr/risques/chutes-hauteur/reglementation-travail-hauteur.html' },
    { label: "Justice.fr, permis de stationnement et permission de voirie", url: 'https://www.justice.fr/fiche/permis-stationnement-permission-voirie' },
    { label: "Ville de Paris, des frelons à pattes jaunes à Paris", url: 'https://www.paris.fr/pages/des-frelons-a-pattes-jaunes-a-paris-30149' },
    { label: "Loi n° 2025-237 du 14 mars 2025 sur le frelon asiatique (AIDA, Ineris)", url: 'https://aida.ineris.fr/reglementation/loi-ndeg-2025-237-140325-visant-a-endiguer-proliferation-frelon-asiatique-a' },
  ],
}

export default complement
