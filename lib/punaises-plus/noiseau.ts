import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94053',
  signes: {
    titre: 'Noiseau : les six preuves qui trahissent des punaises de lit dans un pavillon',
    intro: 'Un indice seul fait douter, deux font réfléchir, trois décident. Munissez-vous d’un drap clair, d’un tournevis et d’un rouleau de ruban adhésif transparent.',
    items: [
      'Six pattes, deux antennes, pas d’ailes, une robe brun-rouge. Dans une chambre à **parquet flottant**, elle longe le joint de dilatation, juste sous la plinthe.',
      'Cinq stades se succèdent avant l’âge adulte, chacun un peu plus foncé que le précédent. Le ruban adhésif permet d’en capturer une sans la perdre de vue.',
      'Un millimètre à peine, couleur de lait. Dévissez l’équerre qui tient la tête de lit au mur : le trou de cheville est un nid tout prêt.',
      'Du sang digéré, sec, qui laisse une traînée brune si l’on passe un coton mouillé. Sur un **lit à tiroirs**, contrôlez la face cachée du dernier caisson.',
      'Rouges, plates ou gonflées, elles démangent parfois avec plusieurs jours de retard. Remontez donc dans vos souvenirs au-delà de la nuit précédente.',
      'Un amas niché dans une fente large comme une pièce de monnaie. Repérez l’endroit avec un morceau de ruban au sol, le technicien y ira tout droit.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit : Noiseau à travers dix repères du recensement',
    intro: 'Avec 1 871 foyers, la commune tient dans un carnet. Les ordres de grandeur y deviennent parlants : on peut presque mettre un visage derrière chaque ligne.',
    lignes: [
      { i: 'Ensemble des logements', v: '1 964', x: 'Une petite ville où un canapé donné change de rue sans quitter la commune. Le bouche-à-oreille y sert aussi à prévenir.' },
      { i: 'Maisons', v: '1 291, soit 65,7 %', x: 'Un rez-de-chaussée, un étage, parfois des combles : la visite suit la verticale plutôt que le palier.' },
      { i: 'Logements bâtis de 1991 à 2005', v: '627, soit 34,6 %', x: 'Un tiers des résidences principales. Cloisons creuses, sols flottants et dressings encastrés ont remplacé les vieux planchers.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '680, soit 37,5 %', x: 'La tranche la plus fournie. Elle garde des sous-couches et des revêtements posés l’un sur l’autre au fil des décennies.' },
      { i: 'Ménages d’une seule personne', v: '540, soit 28,9 %', x: 'Ils étaient 455 en 2012. Personne à qui demander « et toi, tu es piqué ? » : la photo remplace le témoin.' },
      { i: 'Femmes vivant seules', v: '342', x: 'Porter un matelas ou dévisser un sommier seule n’a rien d’obligatoire. Attendez-nous, le meuble n’ira pas plus loin.' },
      { i: 'Familles monoparentales', v: '259, contre 176 en 2012', x: 'Une organisation serrée, des semaines alternées : la date de l’intervention se choisit avec le calendrier des enfants.' },
      { i: 'Logements HLM loués vides', v: '238, soit 12,7 %', x: 'Un occupant sur huit environ s’adresse à un bailleur social. Sa demande part par écrit, avec photo.' },
      { i: 'Habitants de 55 à 64 ans', v: '687, soit 14,9 %', x: 'L’âge des chambres libérées, des voyages hors saison et des premiers petits-enfants à coucher.' },
      { i: 'Installés depuis moins de deux ans', v: '110 ménages, soit 5,9 %', x: 'Une poignée d’arrivées par an. Accueillir un nouveau voisin, c’est aussi lui donner le nom de quelqu’un à appeler.' },
    ],
    note: 'Toutes les valeurs proviennent du recensement de 2023, avec un rappel de 2012 pour deux d’entre elles. Dans une commune de cette taille, quelques foyers suffisent à faire bouger un pourcentage.',
  },
  logements: {
    titre: 'Pavillon, dressing, petit collectif : adapter le traitement des punaises de lit à Noiseau',
    intro: 'Les intérieurs noiséens datent surtout des années 1971 à 2005. Leurs points faibles sont connus, et chacun appelle un geste différent.',
    lignes: [
      { l: 'Pavillon bâti entre 1991 et 2005', risque: 'Joint du parquet flottant, dressing, plinthes clipsées', methode: '**Vapeur sèche** au ras des plinthes, froid sur la literie', preparer: 'Décrocher les vêtements de la travée la plus proche du lit' },
      { l: 'Maison des années 1970 plusieurs fois rénovée', risque: 'Doubles revêtements, coffres, angles bouchés', methode: 'Protocole **mixte**, avec recherche dans les raccords', preparer: 'Signaler les travaux faits depuis dix ans' },
      { l: 'Maison du vieux village', risque: 'Solives, marches creuses, volets intérieurs', methode: 'Vapeur lente sur le bois, cryogénie sur les tissus', preparer: 'Écarter les meubles d’une main du mur' },
      { l: 'Appartement en petit collectif', risque: 'Chambre, cloison commune, placard technique', methode: 'Froid et vapeur, barrière dans les fentes si nécessaire', preparer: 'Avertir le bailleur ou le syndic avant la visite' },
      { l: 'Chambre d’enfant avec lit à tiroirs', risque: 'Caissons, glissières, peluches', methode: 'Neige carbonique, tiroirs traités un à un', preparer: 'Trier les jouets en deux bacs, lavables ou non' },
      { l: 'Sous-sol ou combles servant de chambre d’appoint', risque: 'Matelas au sol, rideau de séparation, cartons voisins', methode: 'Contrôle complet, traitement au froid si une trace est confirmée', preparer: 'Éloigner les cartons du couchage sans les monter ailleurs' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Le plan de la maison griffonné au dos d’une enveloppe nous aide autant qu’une longue description. Ce qui fait varier la facture est expliqué dans nos [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre à Noiseau et garder les punaises de lit dehors : sept réponses concrètes',
    intro: 'Que faire la première heure ? Qui prévenir quand tout le monde se connaît ? Que devient l’insecte en janvier ? Autant commencer par les questions que l’on se pose vraiment.',
    blocs: [
      {
        t: 'Vous venez d’en trouver une : la première heure',
        paras: [
          'Il est vingt-deux heures, un insecte traverse l’oreiller. Votre première envie est de l’écraser, la seconde de sortir le matelas dans le jardin. Résistez aux deux. Posez un morceau de ruban adhésif dessus, collez-le sur une feuille blanche, écrivez la date et la chambre. Vous tenez là la meilleure pièce du dossier : une image nette, prise de près, évite dix minutes d’explications.',
          'Rallumez ensuite la lumière et observez, sans rien déplacer. Le coin du matelas près de la tête, la couture, la latte la plus proche, l’arrière du chevet. **Quinze minutes, pas davantage**. Si vous trouvez d’autres traces, photographiez-les avec un objet à côté pour l’échelle. Si vous ne trouvez rien, l’insecte est peut-être arrivé la veille, et c’est la meilleure des nouvelles possibles.',
          'Changez les draps, enfermez les anciens dans un sac noué, puis recouchez-vous dans le même lit. Oui, le même. L’insecte vous suivrait dans le canapé, et la maison compterait deux points à surveiller. Le lendemain, à tête reposée, envoyez-nous la feuille et les photos. Une urgence bien décrite se traite mieux qu’une urgence criée, et un traitement des punaises de lit décidé la première semaine concerne rarement plus d’une pièce.',
        ],
      },
      {
        t: 'Prêter, emprunter, rendre : l’économie des voisins',
        paras: [
          'Dans une commune de 1 964 logements, tout circule. Un lit parapluie fait trois maisons en un été, une valise cabine part en voyage sans son propriétaire, un convertible attend un preneur. Cette solidarité est une chance. Il lui manque juste un petit protocole, aussi banal que de rendre un plat propre.',
          'Celui qui prête vérifie avant, celui qui emprunte vérifie après. Pour un lit d’enfant, on regarde les angles du filet et le dessous du matelas pliant. Pour un bagage, on ouvre la doublure et **on passe l’aspirateur dans les roulettes**. Pour un canapé, on refuse à moins de pouvoir retourner l’assise et d’en voir l’armature. Un meuble rigide se contrôle, un meuble rembourré vous demande de faire confiance.',
          'Vous découvrez une punaise après avoir prêté quelque chose ? Un coup de téléphone suffit, le jour où vous l’apprenez. La phrase est désagréable à dire et courte à entendre. Le voisin inspectera un lit, une chambre. S’il apprend la chose par hasard deux mois plus tard, il inspectera toute sa maison et votre amitié avec. Un message simple protège les deux. Dans l’autre sens, si l’on vous prévient, remerciez avant de poser des questions. La personne qui a osé appeler vous a fait gagner plusieurs semaines, et elle hésitera moins la prochaine fois.',
        ],
      },
      {
        t: 'Été, hiver, chauffage : l’insecte ne prend pas de vacances',
        paras: [
          'Au jardin, la mauvaise saison calme les moustiques et les guêpes. On étend le raisonnement à la chambre, à tort. Une maison chauffée offre toute l’année la même douceur. Entre 21 et 27 °C, un œuf donne un adulte en un mois environ, selon des étapes décrites dans [le cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit). Baisser le thermostat ou couper le chauffage une semaine ne détruit pas la colonie : elle ralentit, puis repart.',
          'Les mois changent en revanche **la façon dont l’insecte entre et se révèle**. Juillet apporte les valises, août les cousins, septembre les logements d’étudiants. En hiver, on porte des manches longues au lit, et les piqûres se concentrent sur le visage et les mains. La lessive sèche alors à l’intérieur, sur des étendoirs installés dans les chambres : pensez à les replier après usage.',
          'Les chaleurs de l’été donnent parfois l’idée d’exposer le matelas en plein soleil. Le tissu chauffe en surface, le cœur reste tiède, et les insectes s’y réfugient. Même déception avec une nuit de gel au fond du jardin. La chaleur et le froid sont efficaces quand ils sont maîtrisés : 60 °C dans le tambour, −20 °C pendant 72 heures au moins au congélateur, environ −78 °C au contact de la neige carbonique.',
        ],
      },
      {
        t: 'Maisons des années 1991 à 2005 : le confort a ses coulisses',
        paras: [
          'Un tiers des résidences principales de Noiseau date de cette période. On y trouve des sols posés sans colle, des cloisons alvéolaires, des dressings montés en une journée. Tout cela est pratique et plutôt étanche au bruit de la rue. Mais un sol flottant est entouré d’un vide de quelques millimètres, volontaire, que la plinthe recouvre. Ce couloir fait le tour de la chambre.',
          'Une plinthe clipsée se soulève facilement, et c’est tentant. Contentez-vous d’éclairer par-dessus, avec un miroir de poche, en commençant par le mur contre lequel le lit est appuyé. C’est là, dans les deux premiers mètres, que les traces apparaissent d’abord ; le reste du tour peut attendre notre venue. Si vous voyez des points noirs sur la tranche du parquet, **notez le mur et arrêtez-vous là**. La vapeur sèche se glisse dans ce vide sans démonter la pièce. L’eau, elle, ferait gonfler les lames : laissez la serpillière et le nettoyeur domestique au placard.',
          'Côté dressing, regardez les trous de réglage des tablettes. Chaque montant en compte des dizaines, à la bonne taille pour un œuf ou une jeune larve. Bouchez-les après le traitement des punaises de lit avec des caches en plastique. Avant, vous ne feriez que murer les occupantes. Le dossier [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit) passe en revue d’autres recoins du même genre.',
        ],
      },
      {
        t: 'Ce que l’on achète à tort un samedi matin',
        paras: [
          'La colère pousse à dépenser. Fumigène, huile parfumée, appareil à ultrasons, poudre blanche : le chariot se remplit, la chambre se vide de ses occupants, et les insectes se replient dans la cloison. Un [répulsif](/blog/repulsif-punaises-de-lit) ne tue pas une colonie. Il la pousse à chercher un autre chemin vers le même dormeur, ou vers celui d’à côté.',
          'Le fumigène cumule les défauts. Il monte au plafond quand l’ennemi vit dans les fentes basses, il encrasse la pièce et oblige à tout relaver. [Notre article](/blog/fumigene-punaises-de-lit) explique pourquoi son effet se limite aux insectes de passage. Si vous avez déjà utilisé un produit, **conservez l’emballage** et dites-le au technicien. Il en tiendra compte dans son inspection et dans le choix de la méthode. Aérez longuement la pièce, et ne superposez jamais deux produits : leur mélange n’est pas plus efficace, et il irrite les bronches de toute la famille.',
          'Que faut-il acheter, alors ? Une lampe correcte, des sacs solides, une housse intégrale à fermeture fine, un rouleau de ruban adhésif. L’ensemble tient dans un cabas et sert à toutes les étapes. La [housse](/blog/housse-anti-punaises-de-lit) ne remplace pas une intervention, elle emprisonne ce qui resterait dans le matelas et facilite la surveillance ensuite. Gardez le reste du budget pour un devis, qui est gratuit.',
        ],
      },
      {
        t: 'Seul dans sa maison : se faire aider sans s’épuiser',
        paras: [
          'Cinq cent quarante Noiséens vivent seuls, et certains dans un logement prévu pour quatre. Préparer trois chambres, descendre des sacs, pousser une armoire : l’idée décourage avant même l’appel. Or rien n’exige de tout faire. Le lit où vous dormez, ses abords et les textiles qui le touchent représentent **l’essentiel de la préparation**.',
          'Établissez avec nous une liste réduite. Ce que vous pouvez porter, vous le faites. Ce que vous ne pouvez pas porter, vous le laissez où il est et vous nous le dites. Un voisin peut vous aider pour les sacs, en les fermant bien et en ne les posant ni sur un siège ni dans sa voiture. Aucun meuble lourd ne devrait traverser le couloir avant la visite, même poussé avec les meilleures intentions.',
          'Pour les jours suivants, trouvez-vous un correspondant : une sœur, un ami, une ancienne collègue. Vous lui envoyez chaque dimanche la photo de votre drap, il vous répond « rien » ou « regarde le coin gauche ». Ce rendez-vous paraît dérisoire. Il empêche surtout de ruminer, et un second regard est meilleur que le vôtre quand la fatigue s’en mêle. Conservez ces échanges : ils forment, sans effort, l’historique dont nous aurons besoin.',
        ],
      },
      {
        t: 'Le jour d’après : remettre la maison en route',
        paras: [
          'Le technicien est parti, vous regardez les sacs alignés dans le couloir. Ne les videz pas d’un coup. Le linge de lit du soir d’abord, puis une semaine de vêtements. Le reste attend le second passage, dix à quinze jours plus tard. Vous découvrirez au passage que l’on vit très bien avec un quart de sa garde-robe.',
          'Laissez le lit isolé : pas de couette au sol, pas de coussins contre le mur. Reprenez l’aspirateur en douceur, en évitant les zones que l’on vous a désignées. Si un produit a été appliqué dans les fentes, **ne lavez pas les plinthes** avant le feu vert du technicien. Avec le froid et la vapeur, cette consigne disparaît, et le ménage courant reprend dès le lendemain dans toute la maison.',
          'Après la seconde visite, fixez-vous une date pour en finir avec les précautions. Ouvrez les derniers sacs, rangez, invitez de nouveau. Gardez seulement la housse et un contrôle mensuel. Une maison ne doit pas rester une salle d’attente. La garantie d’un an existe précisément pour que vous puissiez passer à autre chose, en sachant qui rappeler. Et si un enfant demande si « les bêtes vont revenir », répondez-lui la vérité : on a traité, on surveille, et l’on sait maintenant quoi faire. Cette réponse le rassure davantage qu’une promesse.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Le traitement des punaises de lit à Noiseau, semaine par semaine',
    intro: 'Situation type : une mère, deux enfants en semaine alternée, un pavillon des années 1990 à parquet flottant. Une chambre sur trois présente des traces.',
    etapes: [
      { t: 'Semaine 1, lundi', x: 'Un insecte est collé sur une feuille et photographié. Nous confirmons l’espèce et demandons quels soirs les enfants sont présents.' },
      { t: 'Semaine 1, mercredi', x: 'Devis gratuit reçu et relu. Il retient la semaine sans les enfants pour le premier passage, sans supplément si la date tombe un samedi.' },
      { t: 'Semaine 2, la veille', x: 'Le linge est fait, la travée du dressing vidée, le sol dégagé. L’autre parent est informé et regarde les lits chez lui.' },
      { t: 'Semaine 2, l’intervention', x: 'Inspection des trois chambres, froid sur le lit touché, vapeur dans le vide autour du parquet. Les deux autres pièces sont contrôlées et notées.' },
      { t: 'Semaine 4, le retour', x: 'Les œufs éclos depuis ont donné des larves : c’est elles que vise cette visite comprise dans le prix. L’attestation est remise.' },
      { t: 'Les mois suivants', x: 'Une photo du drap une fois par mois, une housse sur chaque matelas. La garantie s’applique pendant un an aux pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Spécialiste des punaises de lit à Noiseau : comment juger une entreprise en six points',
    intro: 'Dans un village, on demande conseil au voisin. C’est un bon début. Complétez son avis par ces vérifications, valables pour n’importe quelle société de désinsectisation.',
    criteres: [
      { t: 'Elle vous écoute d’abord', x: 'Les bonnes questions portent sur les lits, les voyages, les travaux. Si l’on vous donne un chiffre avant de vous avoir interrogé, demandez sur quoi il repose.' },
      { t: 'Elle écrit son prix', x: 'Notre base est de **290 € TTC** pour un studio ou un T1. Une maison se chiffre sur devis, gratuitement, avant tout déplacement.' },
      { t: 'Elle revient', x: 'Un passage unique laisse les œufs libres d’éclore. Chez nous, deux passages compris, séparés de 10 à 15 jours.' },
      { t: 'Elle sait renoncer au produit', x: 'Froid et vapeur suffisent dans certains cas. Un exterminateur compétent explique quand il s’en contente et quand il ajoute un insecticide.' },
      { t: 'Elle est habilitée', x: 'Le **Certibiocide** du technicien se vérifie d’un coup d’œil. Il atteste une formation à l’usage des produits professionnels.' },
      { t: 'Elle s’engage après coup', x: 'Un an de garantie écrite et une attestation datée. Demandez aussi qui joindre un dimanche si une trace réapparaît.' },
    ],
  },
  faq: [
    { q: 'Que faire dans l’heure quand on découvre une punaise de lit à Noiseau ?', a: 'Capturez-la avec du ruban adhésif, collez-la sur une feuille blanche et photographiez-la. Inspectez le lit pendant un quart d’heure sans le déplacer, changez les draps et enfermez les anciens dans un sac. Dormez ensuite au même endroit. Envoyez-nous les images par WhatsApp : nous confirmerons l’espèce et vous dirons quoi faire dès le lendemain.' },
    { q: 'Les punaises de lit disparaissent-elles en hiver ?', a: 'Non. Elles vivent à l’intérieur, à la température de votre chambre, et se reproduisent en toute saison. Un logement moins chauffé ralentit leur cycle sans l’interrompre, puisqu’un adulte peut jeûner plusieurs mois. L’hiver complique même le repérage : les manches longues masquent les piqûres. Regardez donc le drap et les coutures plutôt que la peau.' },
    { q: 'Un parquet flottant infesté doit-il être déposé ?', a: 'Non, ce n’est pas nécessaire dans un cas courant. Les insectes se logent surtout dans le vide périphérique, sous la plinthe, où la vapeur sèche peut être dirigée. Évitez l’eau et les nettoyeurs ménagers, qui font gonfler les lames. Si une zone reste active après le second passage, le technicien réexamine ce raccord en priorité.' },
    { q: 'Peut-on rendre un objet prêté si l’on a des punaises ?', a: 'Attendez qu’il soit contrôlé et nettoyé. Lavez ce qui se lave à 60 °C, passez le reste à l’aspirateur et à la lampe, puis enfermez-le dans un sac propre. Dites la vérité à la personne qui vous l’a prêté : elle pourra regarder chez elle, car il est parfois difficile de savoir dans quel sens l’insecte a voyagé.' },
    { q: 'Un appareil à ultrasons éloigne-t-il les punaises de lit ?', a: 'Ne comptez pas dessus pour régler une infestation. La colonie reste près de son dormeur, attirée par sa chaleur et le gaz carbonique qu’il rejette. L’appareil vous fait surtout perdre des semaines, pendant lesquelles les œufs éclosent. Investissez plutôt dans une housse intégrale et une bonne lampe, puis demandez un avis sur photo.' },
    { q: 'Quand peut-on ranger les vêtements après le traitement ?', a: 'Sortez une semaine de linge propre et gardez les autres sacs fermés jusqu’au second passage. S’il ne révèle rien de nouveau, vous pouvez tout remettre en place, étagère par étagère. Aspirez les fonds de placard avant de ranger. Les vêtements lavés à 60 °C ou passés au congélateur n’ont pas besoin de l’être une nouvelle fois.' },
  ],
}
export default plus
