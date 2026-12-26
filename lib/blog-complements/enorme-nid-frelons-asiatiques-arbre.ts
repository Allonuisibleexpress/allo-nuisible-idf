import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "« Énorme », c'est combien ? La taille réelle d'un nid de frelons asiatiques" },
    { t: 'p', x: "Vu d'en bas, un nid paraît souvent plus petit qu'il ne l'est. Un gros nid secondaire peut atteindre **un mètre de haut et 80 centimètres de diamètre**. Des chercheurs du Muséum national d'histoire naturelle en ont étudié 77. Leur nid moyen, une fois mature, contient 8 étages d'alvéoles et environ 6 000 cellules, soit trois fois plus que chez le frelon européen. Le plus grand comptait 11 étages." },
    { t: 'table', head: ["Ce que l'on mesure", "Ordre de grandeur", "Source"], rows: [
      ["Dimensions maximales", "1 m de haut, 80 cm de diamètre", "Wikipédia"],
      ["Étages d'alvéoles, nid mature moyen", "8, et 11 au maximum observé", "Muséum"],
      ["Cellules, nid mature moyen", "Environ 6 000", "Muséum"],
      ["Ouvrières présentes en même temps", "1 800 au maximum dans cette étude", "Muséum"],
      ["Individus produits sur toute la saison", "Plus de 13 000", "Muséum"],
      ["Futures reines, par colonie", "Environ 500 en moyenne", "Plan national 2026"],
    ] },
    { t: 'p', x: "Deux nombres se confondent sans cesse : les frelons **nés** dans l'année et ceux qui **vivent ensemble** un jour donné. Une ouvrière vit peu de temps, la colonie se renouvelle, et le total de la saison dépasse largement la population du moment. Le plan national retient d'ailleurs une valeur plus haute que le Muséum, plus de 5 000 ouvrières pour un seul nid. Aucune des deux sources ne permet de deviner, depuis le jardin, combien d'insectes vous avez au-dessus de la tête." },
    { t: 'img', src: '/blog/nid-frelon-asiatique-coupe-etages-alveoles.jpg', alt: "Nid de frelons asiatiques posé dans l'herbe et ouvert, montrant plusieurs étages d'alvéoles vides sous une enveloppe grise déchirée", legende: "Un nid **ouvert, posé dans l'herbe** : les étages d'alvéoles se superposent sous l'enveloppe. Ici, toutes les cellules visibles sont vides.", credit: 'MOSSOT', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nid_de_frelon_asiatique_(Vespa_velutina)_-3.jpg' },

    { t: 'h2', x: "Où regarder dans l'arbre ? Pas seulement tout en haut" },
    { t: 'p', x: "**Sept nids sur dix se trouvent à plus de 10 mètres du sol**, d'après les données présentées par le Muséum. Mais un sur quatre environ est plus bas, et 4 % sont à moins de 2 mètres, à portée de main ou de tondeuse. La même présentation place près de la moitié des nids en milieu urbanisé. Un petit jardin de ville, un arbre d'alignement ou une cour plantée comptent autant qu'un bois." },
    { t: 'ul', items: [
      "**Prenez du recul** : sous l'arbre, les premières branches cachent tout. Regardez depuis une fenêtre d'étage, la rue ou le jardin d'en face, avec l'accord du voisin.",
      "**Choisissez l'heure** : l'activité est plus forte tôt le matin et en fin d'après-midi. Un soleil bas éclaire aussi l'enveloppe claire à travers les feuilles.",
      "**Cherchez une ombre pleine.** Le ciel passe entre les branches, jamais à travers un nid. Une tache ronde qui reste sombre quand le vent agite le feuillage mérite un zoom.",
      "**Repérez le trafic**, pas l'insecte. Des points noirs qui sortent toujours du même côté et filent droit valent mieux qu'un frelon posé sur une branche.",
      "**Élargissez à la rue.** Une jeune ouvrière chasse en moyenne à 350 mètres du nid, une plus âgée à 700 mètres, avec un maximum estimé à 2 kilomètres.",
    ] },
    { t: 'p', x: "Ce dernier point évite bien des déceptions : vos frelons viennent peut-être d'un autre pâté de maisons. Dans ce cas, traiter votre arbre n'aurait aucun sens. Notre guide [tout savoir sur le frelon asiatique](/blog/frelon-asiatique-tout-savoir) explique comment distinguer un frelon qui mange d'un frelon qui rentre. Et si la boule est à hauteur d'homme, dans des branches basses, suivez plutôt les conseils pour [un nid dans une haie ou un buisson](/blog/nids-frelons-buissons-haies-intervention)." },
    { t: 'img', src: '/blog/nid-frelon-asiatique-platane-automne.jpg', alt: "Nid de frelons asiatiques ovale et brun dans un platane presque sans feuilles, entouré de fruits ronds suspendus, sur ciel bleu", legende: "En **automne**, ce nid apparaît au sommet d'un platane, entre les fruits ronds de l'arbre. Photo prise à Saint-Laurent-le-Minier, dans le Gard.", credit: 'Fredciel', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Vespa_velutina_nid.jpg' },

    { t: 'h2', x: "Septembre, novembre, janvier : que se passe-t-il dans ce gros nid ?" },
    { t: 'p', x: "**La taille du nid ne dit pas son âge, la date si.** La même boule, au même endroit, abrite une colonie en pleine production en septembre, quelques ouvrières condamnées en décembre et plus personne en février. Dans environ 70 % des cas, la colonie a d'ailleurs commencé ailleurs, dans un petit nid de printemps, avant de déménager dans votre arbre. Chercher ce premier nid vide sous un abri ou dans un volet n'a donc rien d'urgent." },
    { t: 'table', head: ["Vous le découvrez", "Dans le nid", "Décision raisonnable"], rows: [
      ["En juin ou juillet", "Peu d'ouvrières, croissance rapide", "Traiter tôt, l'accès est souvent plus simple"],
      ["En août", "Colonie nombreuse, chasse intense", "Traiter, surtout près de la maison ou de ruches"],
      ["De septembre à mi-novembre", "Mâles et futures reines en préparation", "Traiter sans attendre leur départ"],
      ["De mi-novembre à décembre", "Reines parties, quelques ouvrières encore là", "Garder ses distances, avis au cas par cas"],
      ["De janvier à mars", "Nid vide", "Laisser, sauf chute possible sur un passage"],
      ["Avril ou mai", "Ancien nid vide, jamais réhabité", "Surveiller plutôt les abris et les auvents"],
    ] },
    { t: 'p', x: "La date du **15 novembre** vient du plan national, qui la donne à titre indicatif et précise qu'elle varie selon les régions. Elle ne signifie pas que le nid est vide le 16. Tant que des insectes entrent et sortent, on ne passe pas la tondeuse dessous et l'on ne monte pas à côté. Pour un nid repéré en plein froid, tout est dans [que faire d'un nid de frelon en hiver](/blog/nid-de-frelon-en-hiver)." },

    { t: 'h2', x: "L'arbre est-il en danger, et faut-il l'abattre ?" },
    { t: 'p', x: "**Non, dans les deux cas.** L'université du Maryland indique que les guêpes sociales qui nichent dans un arbre ne lui causent pas de dégât important. Le nid est accroché aux branches, il ne s'en nourrit pas. En revanche, le frelon européen arrache volontiers l'écorce de jeunes rameaux pour boire la sève, sur le lilas ou le bouleau par exemple. Une branche peut sécher, l'arbre s'en remet presque toujours." },
    { t: 'p', x: "Abattre un arbre pour se débarrasser d'un nid serait la pire réponse possible : des heures de tronçonneuse au pied d'une colonie, puis sa chute au milieu du jardin. L'année suivante, une reine s'installerait simplement dans l'arbre d'à côté. Aucune essence ne protège des frelons, et aucune n'est à bannir de votre jardin pour cette raison. Ce qui compte, c'est de pouvoir **voir** dans la couronne et d'y accéder." },
    { t: 'img', src: '/chantiers/frelons-arbre-echelle.jpg', alt: "Grand arbre sans feuilles dans un jardin clos de murs, une échelle posée contre le tronc et une boule beige dans les hautes branches", legende: "Même sans feuilles, il faut chercher : la **boule beige** se devine dans les hautes branches, à droite. Une échelle est posée contre le tronc.", credit: 'Allo Nuisible IDF', licence: 'photo de chantier' },

    { t: 'h2', x: "Élagage prévu : que demander avant qu'un grimpeur monte ?" },
    { t: 'p', x: "Un élagueur découvre souvent le nid **à sa hauteur**, attaché à une corde, avec une scie en marche. La visite préalable depuis le sol le protège autant que vous. Dites-lui s'il y a eu un va-et-vient pendant l'été, même sans nid visible, et réglez ces points sur le devis plutôt que le matin du chantier :" },
    { t: 'ol', items: [
      "**Qui inspecte la couronne, et quand ?** Le mieux est le jour même, aux jumelles, sur toutes les faces de l'arbre.",
      "**Que se passe-t-il si un nid actif est trouvé ?** Report, autre arbre à la place, ou simple déplacement facturé.",
      "**Le nid a-t-il déjà été traité ?** Montrez l'attestation et le rapport d'intervention, qui précise le produit.",
      "**Peut-il retirer un nid vide pendant la taille ?** En fin d'hiver, c'est l'occasion : il est déjà dans l'arbre.",
      "**L'arbre porte-t-il un nid d'oiseau ?** Les espèces protégées le sont aussi pendant votre chantier.",
    ] },
    { t: 'p', x: "Une taille douce, qui retire le bois mort et aère un peu la couronne, aide à repérer un nid l'été suivant. Elle ne l'empêche pas. Refusez en revanche l'étêtage « contre les frelons » : il abîme l'arbre et provoque une repousse serrée, où l'on voit encore moins bien. Si l'arbre est trop haut ou mal placé pour la perche, l'accès par plateforme est raconté dans [notre intervention en nacelle à 12 mètres](/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne)." },

    { t: 'h2', x: "Détruire un nid dans son jardin, est-ce que cela sert à quelque chose ?" },
    { t: 'p', x: "**Pour votre famille et vos voisins, oui, tout de suite. Pour la région, seulement si beaucoup de monde le fait.** Les chercheurs du Muséum estiment que 30 à 40 % des nids sont détruits en France. D'après leur modèle, il faudrait en détruire 60 % pour freiner la progression de l'espèce, et plus de 95 % pour diviser sa densité par deux en sept ans. Un traitement isolé ne fait donc pas disparaître le frelon asiatique d'une commune, et personne ne devrait vous le promettre." },
    { t: 'p', x: "C'est pour cela que le **signalement** compte autant que la destruction. Un nid déclaré permet à la commune ou au département de voir où la pression augmente. Les démarches sont dans [frelon asiatique, la loi et qui prévenir](/blog/frelon-asiatique-loi-2025-qui-prevenir). De votre côté, une colonie traitée avant le départ des reines, puis un tour des abris au printemps, forment un effort utile et réaliste." },
    { t: 'p', x: "Vous avez repéré une grosse boule dans un arbre ? Envoyez une photo de l'arbre entier et une autre au zoom au 07 68 07 72 19. Notre technicien vous dit si elle doit être traitée, si elle peut attendre ou si elle est déjà vide. L'entreprise de désinsectisation intervient dans toute la région : voir [le service guêpes et frelons](/services/guepes-frelons), [les tarifs](/tarifs/guepes-frelons) ou les pages [Val-de-Marne](/destruction-nid-frelon/val-de-marne), [Sucy-en-Brie](/destruction-nid-frelon/sucy-en-brie) et [Val-d'Oise](/destruction-nid-frelon/val-d-oise)." },
  ],
  faq: [
    { q: "Un nid plus gros rend-il les frelons plus agressifs ?", a: "Pas chaque insecte, mais il y en a davantage pour défendre le nid. Une colonie d'automne réagit en plus grand nombre à une secousse qu'une petite colonie de juin. La règle reste la même quelle que soit la taille : au moins 5 mètres de distance." },
    { q: "Combien de temps faut-il à la colonie pour construire un gros nid ?", a: "Quelques mois. Les ouvrières prennent le relais de la reine vers juin et agrandissent le nid jusqu'à l'automne. Elles peuvent aussi déménager en cours de saison, ce qui explique qu'une boule apparaisse en août dans un arbre vérifié en juin." },
    { q: "Peut-il y avoir deux nids dans le même jardin ?", a: "Oui. L'espèce ne chasse pas systématiquement les autres colonies de son voisinage, et l'on trouve parfois deux nids proches. Il peut aussi s'agir d'un ancien nid de printemps, vide, et du nouveau. Montrez les deux au technicien." },
    { q: "Puis-je pique-niquer à l'autre bout du terrain ?", a: "Si le nid est haut et que personne ne passe dessous, un repas éloigné reste possible en attendant le traitement. Couvrez les boissons sucrées et les fruits, et renoncez aux jeux de ballon ou de drone, qui finissent toujours dans l'arbre." },
    { q: "Les fruits de l'arbre sont-ils bons à manger après le traitement ?", a: "Signalez l'arbre fruitier avant l'intervention, c'est au technicien de vous répondre selon le produit et l'endroit traité. En attendant sa consigne, ne cueillez rien sous le nid et ne ramassez pas les fruits tombés." },
    { q: "Un drone peut-il aider à voir ou à traiter le nid ?", a: "Le plan national cite les drones parmi les moyens d'injecter un produit dans un nid haut placé. C'est un travail de professionnel. N'approchez pas un drone de loisir pour filmer : le souffle et le bruit suffisent à alerter la colonie." },
    { q: "Faut-il garder le nid comme objet de décoration ?", a: "Un nid vide et jamais traité intéresse parfois une école ou un naturaliste. S'il a reçu un insecticide, ne l'exposez pas et ne le confiez pas à des enfants. Demandez au technicien comment le jeter." },
    { q: "Le nid est tombé après une tempête, est-il sans vie ?", a: "Ne partez pas de cette idée entre l'été et la fin de l'automne : une colonie tombée reste capable de se défendre. Éloignez tout le monde, rentrez le chien et observez de loin. Appelez si le moindre insecte bouge autour." },
  ],
  sources: [
    { label: "Muséum national d'histoire naturelle, présentation des recherches sur le frelon asiatique (PDF, FREDON Hauts-de-France)", url: 'https://www.fredon.fr/hauts-de-france/sites/default/files/Rome_Frelon_asiatique.pdf' },
    { label: "Ministère de la Transition écologique, plan national de lutte contre le frelon à pattes jaunes (2026)", url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/26193_PN.frelon-asiatique_BATweb_0.pdf' },
    { label: "Wikipédia, Vespa velutina (dimensions du nid, rayon d'action)", url: 'https://fr.wikipedia.org/wiki/Frelon_asiatique' },
    { label: "Université du Maryland, guêpes sociales, nids et arbres (en anglais)", url: 'https://extension.umd.edu/resource/european-hornets' },
    { label: "Ville de Paris, des frelons à pattes jaunes à Paris", url: 'https://www.paris.fr/pages/des-frelons-a-pattes-jaunes-a-paris-30149' },
  ],
}

export default complement
