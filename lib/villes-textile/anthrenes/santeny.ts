import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Si des anthrènes apparaissent alors que vos lainages sont propres, cherchez une source cachée : nid, guêpier vide, mouches mortes, réserve de graines ou cadavre de rongeur.",
    "Nous retirons cette source, puis nous traitons les pièces par vapeur sèche ou cryogénie ; un insecticide professionnel complète si les larves ont gagné plusieurs niveaux.",
    "L’intervention est proposée dès 120 € TTC, avec un devis gratuit et une garantie de 1 an.",
    "Santeny est un village de maisons bordé de forêt : combles, cheminée et dépendances y sont inspectés d’office.",
    "Les larves ne mordent pas. Leurs poils peuvent provoquer des démangeaisons chez certaines personnes.",
  ],
  blocs: [
    { t: "h2", x: "Pas un pull troué, mais des larves : d’où sortent-elles ?" },
    { t: "p", x: "D’un endroit où un animal est mort ou a niché. On oublie que l’anthrène est d’abord un **nettoyeur** : dehors, il fait disparaître plumes, poils et insectes secs. Il fait la même chose sous votre toit. L’université du Kentucky cite les greniers, les cheminées, les sous-sols et les luminaires, où s’accumulent mouches, coccinelles, guêpes et parfois un cadavre de rongeur." },
    { t: "p", x: "Autrement dit, une maison peut nourrir des centaines de larves sans contenir un seul lainage. Les vôtres ne sont que l’étape suivante, quand la réserve s’épuise. Voilà pourquoi un placard traité seul se réinfeste : le ravitaillement vient d’ailleurs." },
    { t: "table", head: ["Source cachée", "Indice", "Bonne période pour l’ôter", "Par qui"], rows: [
      ["Nid d’oiseaux inoccupé", "Brindilles, fientes sur le mur", "Automne, hiver", "Couvreur"],
      ["Guêpier abandonné", "Boule de papier gris", "Décembre à février", "Vous ou un professionnel"],
      ["Mouches mortes en nombre", "Tapis noir sous un velux", "Fin d’hiver", "Vous, à l’aspirateur"],
      ["Rongeur mort", "Odeur, puis mouches", "Dès la découverte", "Dératiseur"],
      ["Graines stockées", "Coques vides, poudre", "Toute l’année", "Vous, en triant"],
      ["Trophée ou peau", "Poils au pied de l’objet", "Dès le premier poil", "Technicien, par le froid"],
    ] },

    { t: "h2", x: "Où se cachent les réserves dans une maison de Santeny ?" },
    { t: "h3", x: "Au-dessus de l’étage" },
    { t: "p", x: "Un comble perdu n’a souvent été visité que le jour de la pose de l’isolant. Prenez une planche de circulation, avancez vers le bas de pente, là où la lumière du jour passe entre les tuiles : c’est l’entrée des oiseaux et des guêpes. Une cheminée inutilisée se contrôle par le bas, trappe ouverte, avec un sac tendu dessous." },
    { t: "h3", x: "Au niveau du sol" },
    { t: "p", x: "Vide sanitaire, soupirail, cave : un hérisson, un mulot ou un oiseau peut y finir ses jours. La forêt de Notre-Dame et les champs amènent les petits animaux jusqu’aux murs, et l’on n’en retrouve qu’une partie. Si vous avez piégé ou empoisonné des rongeurs récemment, dites-le-nous. Notre article sur [l’origine des anthrènes](/blog/anthrenes-origine-traitement) revient sur ces foyers inattendus." },
    { t: "h3", x: "Dans les dépendances" },
    { t: "p", x: "Un box, un atelier ou une grange abrite des sacs, des cordes, du cuir et des toiles d’araignée chargées d’insectes. Ce dernier point surprend : l’université de Californie range ces **toiles** parmi les lieux de ponte. Un coup de balai au plafond, deux fois par an, retire une part réelle du problème." },

    { t: "h2", x: "Des indices fiables pour remonter la piste" },
    { t: "ul", items: [
      "**La direction** : des larves au plafond viennent d’en haut, des larves sur une plinthe viennent du sol ou du tapis.",
      "**La densité** : posez des pièges collants dans quatre pièces ; celle qui en capture le plus est la plus proche du foyer.",
      "**La saison** : en plein janvier, dans une chambre chauffée, la source est à l’intérieur.",
      "**Les restes** : ailes de mouches, brins de plume, fourreaux de graines trouvés avec les mues.",
      "**L’âge** : des mues de tailles différentes prouvent que l’installation dure depuis longtemps.",
    ] },
    { t: "p", x: "Notez vos observations sur un plan sommaire. Avec 5,7 pièces en moyenne par maison à Santeny (Insee, 2023), ce croquis nous fait gagner beaucoup de temps et vous évite de traiter des pièces qui n’ont rien." },

    { t: "h2", x: "Notre intervention : retirer, traiter, refermer" },
    { t: "p", x: "**Retirer.** Équipé d’un masque et de gants, le technicien évacue la matière qui nourrit les larves, en sacs fermés. Un nid encore habité est laissé tranquille jusqu’à l’envol. Si un rongeur mort ou une forte souillure est découvert, une désinfection peut être ajoutée, dès 150 € TTC, après votre accord." },
    { t: "p", x: "**Traiter.** On descend ensuite pièce par pièce. Aspiration à filtre fin, vapeur sèche sur tapis, plinthes et sièges, neige carbonique sur les objets sensibles. Lorsque les larves circulent entre le comble et l’étage, notre **entreprise de désinsectisation** complète avec un produit homologué dans les passages techniques, appliqué par un titulaire du Certibiocide." },
    { t: "p", x: "**Refermer.** Grille sur un soupirail, joint de trappe, brosse de coffre de volet, chapeau de cheminée : le rapport liste ce qui reste ouvert et désigne le corps de métier concerné. Nous revenons ensuite pour un second contrôle. Sans cette dernière étape, le prochain locataire à plumes relance tout." },

    { t: "h2", x: "Trophées, plumes, mouches de pêche : protéger une collection" },
    { t: "p", x: "Une tête naturalisée réunit tout ce que mange une larve : peau, poils et poussière tranquille. L’attaque commence autour des yeux, des oreilles et à la base des plumes. Passez une feuille blanche sous l’objet et tapotez : une poudre brune ou des soies tombées justifient un traitement. La **cryogénie locale** ou un séjour au grand froid, emballage étanche, évitent l’eau et les taches." },
    { t: "p", x: "Pour le congélateur, l’université du Kentucky indique qu’un appareil capable de descendre à -29 °C environ agit en 72 heures, contre une semaine au moins à -18 °C. Laissez revenir l’objet à température ambiante dans son emballage. Les matériels de pêche à la mouche, les flèches empennées et les plumeaux méritent la même attention, dans une boîte à joint." },

    { t: "h2", x: "Avec ou sans insecticide quand la source est dans la toiture ?" },
    { t: "p", x: "Commencez sans. Une fois la réserve sortie, les larves restantes se nourrissent mal et l’aspiration en enlève beaucoup. Ajouter un produit sur un nid encore en place serait du gaspillage. Il trouve son utilité après, dans une gaine ou un vide de plancher où un **technicien** voit des larves sans pouvoir les atteindre. Vous connaissez alors le nom du produit, la zone et la durée d’absence demandée." },

    { t: "h2", x: "Urgence à Santeny : odeur, mouches et larves en même temps" },
    { t: "p", x: "Ce trio signale le plus souvent un animal mort dans un doublage ou sous un plancher. N’ouvrez pas la cloison au hasard et n’y versez rien. Repérez le point où l’odeur est la plus forte, fermez la pièce, aérez par l’extérieur, puis appelez le 07 68 07 72 19. L’**exterminateur** localise, retire et assainit au cours de la même visite quand l’accès le permet, 7j/7, jours fériés inclus." },
    { t: "p", x: "En l’absence d’odeur, l’attente de quelques jours ne change pas grand-chose. Utilisez-la pour placer les pièges collants et préparer votre plan." },

    { t: "h2", x: "Écuries, exploitations, collège : trois inspections types" },
    { t: "p", x: "Dans une écurie, on commence par la sellerie et l’on finit par le grenier à foin, où nichent les hirondelles et les moineaux. Dans une exploitation, priorité aux semences et au local phytosanitaire, dont les gants et tabliers de cuir dorment d’une saison à l’autre. Dans un établissement scolaire, on regarde les éventuels animaux empaillés du laboratoire et les costumes du club de théâtre. Chaque cas donne lieu à un **devis distinct**, une attestation et, si vous le souhaitez, un suivi annuel." },

    { t: "h2", x: "L’année d’après : quatre rendez-vous avec votre maison" },
    { t: "ol", items: [
      "**Après la première gelée** : décrochez le guêpier vide repéré en été, puis brossez l’emplacement.",
      "**Fin février** : aspirez rebords, luminaires et bas de pente avant le réveil des adultes.",
      "**À la mi-mai** : regardez qui se pose sur les vitres, et dans quelle pièce en premier.",
      "**À la fin de l’été** : fermez les accès du toit, une fois les oiseaux partis.",
    ] },
    { t: "p", x: "Ce programme tient en quatre demi-heures. Un doute sur un rongeur ? La page [dératisation à Santeny](/deratisation/santeny) prend le relais, car supprimer les rats et les souris prive aussi les anthrènes de leurs restes. La méthode textile est exposée sur notre [page anthrènes](/services/anthrenes), et une page existe pour les [anthrènes à Marolles-en-Brie](/anthrenes/marolles-en-brie)." },
  ],
  faq: [
    { q: "Le raticide posé l’hiver dernier peut-il expliquer mes anthrènes ?", a: "Indirectement, oui. Un rongeur mort dans un doublage laisse des poils et des tissus secs que les larves consomment, parfois plusieurs mois après l’odeur. Indiquez-nous les dates et les endroits où des appâts ont été placés. Si le cadavre est accessible, nous le retirons. Pour la suite, les pièges mécaniques ou connectés permettent de récupérer l’animal au lieu de le perdre." },
    { q: "Un nid de guêpes vide dans mon grenier doit-il vraiment partir ?", a: "Oui, c’est une bonne habitude. Les guêpes ne le réutiliseront pas, mais les larves d’anthrènes y trouvent des restes d’insectes. Attendez les vraies gelées, vérifiez l’absence d’activité pendant quelques minutes, puis décrochez-le dans un sac. Si vous voyez encore des allées et venues, ou si le nid est très gros, faites intervenir un professionnel équipé." },
    { q: "Mon chat rapporte des oiseaux : peut-il amener des anthrènes ?", a: "Il amène surtout des plumes. Une proie oubliée derrière un canapé ou sous un lit devient un petit foyer en quelques semaines. Inspectez ses cachettes, en particulier sous l’escalier et derrière la chaudière, et aspirez le duvet. Les larves ne vivent pas dans son pelage : si l’animal se gratte, pensez plutôt aux puces et demandez l’avis du vétérinaire." },
    { q: "Une cheminée jamais ramonée peut-elle abriter des larves ?", a: "Oui, si des oiseaux y ont niché. Brindilles, plumes et insectes tombent sur la tablette du conduit, derrière le rideau métallique. Faites ramoner, demandez la pose d’un chapeau grillagé, puis aspirez l’âtre et le tapis de devant. Ne faites pas de feu pour brûler le nid : la matière sèche s’enflamme d’un coup et peut mettre le feu au conduit." },
    { q: "Les coccinelles qui hivernent dans nos fenêtres nourrissent-elles les anthrènes ?", a: "Une fois mortes, oui. Elles se regroupent à l’automne dans les cadres de fenêtres et les coffres de volets, et beaucoup ne repartent pas. Aspirez-les sans les écraser, car elles tachent, puis brossez les rainures. Un joint refait en septembre limite les entrées. C’est un entretien discret, mais il retire une source que l’on soupçonne rarement." },
    { q: "Faut-il traiter le vide sanitaire de notre maison ?", a: "Pas par principe. On l’ouvre, on regarde, on retire ce qui s’y décompose, puis on pose des grilles fines sur les aérations. Un sol de terre propre et ventilé ne nourrit pas de larves. Si l’accès est trop étroit, une caméra ou une lampe sur perche donne souvent une réponse suffisante. Le traitement des étages dépend de ce que l’on y trouve." },
    { q: "Les anthrènes s’attaquent-ils à la charpente ?", a: "Non, ils ne mangent pas le bois. Il arrive que des larves creusent une petite loge dans une matière tendre pour se transformer, sans affaiblir quoi que ce soit. De la sciure fine, des trous ronds et réguliers ou un bois qui sonne creux évoquent d’autres insectes, comme la vrillette ou le capricorne. Envoyez une photo : le traitement est tout à fait différent." },
    { q: "Combien de pièges collants poser dans une grande maison de village ?", a: "Un par pièce suspecte, plus un sur le palier et un près de la trappe du grenier. Placez-les au ras du mur, numérotez-les et relevez-les chaque semaine pendant un mois. Ils servent à mesurer et à localiser, pas à éliminer l’infestation. Gardez-les hors de portée des enfants et des animaux, dont les pattes et les poils s’y collent facilement." },
    { q: "Nous louons une dépendance à l’année : qui prévient qui ?", a: "Le locataire alerte le propriétaire dès les premières larves, par écrit et avec des photos. Le propriétaire fait contrôler ce qui relève du bâtiment, donc toiture, conduits et vide sanitaire. Le locataire s’occupe de ses textiles. Une visite commune évite la discussion : nous montrons la source aux deux et le rapport distingue ce qui concerne chacun." },
    { q: "Après le retrait du nid, dans combien de temps les larves disparaissent-elles ?", a: "Comptez plusieurs semaines, pas un jour. Les plus grosses peuvent survivre un moment sans manger, et certaines vont se transformer en adultes. C’est normal d’en croiser une de temps en temps, à condition que leur nombre baisse d’un relevé à l’autre. Si les pièges restent aussi remplis après un mois, une seconde réserve existe : prévenez-nous, la garantie s’applique." },
  ],
  sources: [
    { label: "Université du Kentucky, Carpet Beetles", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Insee, dossier complet, commune de Santeny (94070), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94070" },
    { label: "Wikipédia, Santeny", url: "https://fr.wikipedia.org/wiki/Santeny" },
  ],
}

export default x
