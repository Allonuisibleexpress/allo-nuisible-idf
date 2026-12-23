import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91657',
  signes: {
    titre: 'Vigneux-sur-Seine : distinguer les punaises de lit de tout ce qui leur ressemble',
    intro: 'Entre la forêt, les lacs et les jardins, bien des insectes entrent dans les maisons vigneusiennes sans intention de rester. Celui qui nous occupe laisse des indices particuliers. Les voici, avec leurs sosies.',
    items: [
      'Son sosie est la punaise des arbres, plus grande, anguleuse, capable de voler. La punaise de lit n’a pas d’ailes utilisables et ne s’approche pas des vitres.',
      'Leur sosie est le pou des livres, minuscule et pâle, amateur d’humidité. Une larve de punaise, elle, se trouve près du couchage et rougit après son repas.',
      'Leur sosie est la miette. Essayez de la faire rouler avec un cure-dent : l’œuf résiste, car il a été collé. Regardez dans les perçages d’un lit à étages.',
      'Leur sosie est la moisissure, qui s’étend en nuage et sent le renfermé. Les taches de punaises restent des points séparés, groupés près d’une couture ou d’une vis.',
      'Leur sosie est le moustique des soirées au bord de l’eau. Fenêtres closes depuis une semaine et boutons nouveaux chaque matin ? L’hypothèse du lit gagne du terrain.',
      'Aucun sosie, cette fois. Adultes, mues, œufs et taches au même endroit ne trompent pas. Dans une tour de la **Croix-Blanche**, relevez aussi votre étage et le côté de la façade.',
    ],
  },
  chiffres: {
    titre: 'Vigneux-sur-Seine : dix chiffres sur les familles, les étages et le terrain offert aux punaises de lit',
    intro: 'Ici, on vit à plusieurs. Moins de trois ménages sur dix comptent une seule personne, et les petits logements sont rares. L’insecte ne trouve donc pas un dormeur, il en trouve trois, quatre ou cinq.',
    lignes: [
      { i: 'Ménages formés d’une famille', v: '8 151, soit 69,9 %', x: 'Sept ménages sur dix. Une intervention concerne en général plusieurs lits, avec des horaires d’école à respecter.' },
      { i: 'Couples avec enfants', v: '4 147, soit 35,5 % des ménages', x: 'Le profil le plus présent dans la commune. Le linge de quatre personnes se prépare sur plusieurs jours.' },
      { i: 'Familles monoparentales', v: '1 914, soit 16,4 % des ménages', x: 'Elles étaient 1 540 en 2012. Une aide extérieure la veille de la visite change vraiment la donne.' },
      { i: 'Personnes seules', v: '3 311, soit 28,4 % des ménages', x: 'Une proportion modeste, qui concerne aussi des habitants âgés dont personne ne voit le lit.' },
      { i: 'Logements d’une pièce', v: '534, soit 4,6 %', x: 'Les studios comptent peu ici. Un devis porte sur deux ou trois chambres plutôt que sur une pièce unique.' },
      { i: 'Locataires HLM', v: '4 108 logements, soit 35,0 %', x: 'Plus d’un tiers des résidences principales. L’accord du bailleur ouvre les portes d’un étage entier.' },
      { i: 'Ancienneté de ces locataires', v: '14,6 ans en moyenne', x: 'On se connaît, on se rend service, on se prête une poussette : prévenir ses voisins franchement va de soi.' },
      { i: 'Constructions de 2006 à 2020', v: '3 007, soit 25,8 %', x: 'Un quart du parc est récent. Les meubles, eux, ont suivi leurs propriétaires depuis l’ancien appartement.' },
      { i: 'Constructions de 1919 à 1945', v: '878, soit 7,5 %', x: 'Des pavillons modestes, agrandis au fil des années, où chaque extension a créé un raccord, donc une fente.' },
      { i: 'Offre hôtelière', v: '0 hôtel', x: 'Les proches dorment sur le clic-clac. C’est lui que l’on contrôle après une visite, avant même les valises.' },
    ],
    note: 'Données Insee : recensement de 2023, comparaison avec 2012, tourisme au 1er janvier 2026. Elles éclairent la façon d’habiter Vigneux, sans dire combien de logements ont connu l’insecte. Personne ne dispose de ce total.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Vigneux-sur-Seine : partir du nombre de dormeurs',
    intro: 'Dans une ville de familles, nous raisonnons par couchage. Voici ce que change l’adresse, et comment vous pouvez alléger le jour de la visite.',
    lignes: [
      { l: 'Quatre-pièces dans la tour 27', risque: 'Lits d’enfants, gaine palière, tapis du séjour', methode: 'Protocole **mixte**, étages au-dessus et au-dessous contrôlés', preparer: 'Une bassine de linge par lit, lavée dans l’ordre des chambres' },
      { l: 'Maison de la cité des Castors', risque: 'Cloisons légères, chambre ajoutée, plancher', methode: '**Vapeur sèche** aux raccords, froid sur les couchages', preparer: 'Signaler les pièces agrandies ou modifiées' },
      { l: 'Appartement neuf en lisière de Sénart', risque: 'Lit de bébé, canapé d’angle, valises', methode: 'Cryogénie, sans produit dans la chambre du petit', preparer: 'Sortir les valises de la chambre, fermées' },
      { l: 'Pavillon autour de l’église Saint-Pierre', risque: 'Chambre parentale, combles, literie de réserve', methode: 'Inspection de chaque niveau, traitement des pièces atteintes', preparer: 'Descendre la literie de réserve en sac clos, sans l’ouvrir' },
      { l: 'Logement où vivent trois générations', risque: 'Lit d’appoint, fauteuil de l’aïeul, clic-clac', methode: 'Froid sur tous les couchages lors de la même visite', preparer: 'Prévoir un siège confortable dans la cuisine' },
      { l: 'Résidence de la Prairie de l’Oly', risque: 'Chambres mitoyennes, placard de l’entrée', methode: 'Vapeur sur les plinthes, contrôle du palier avec le bailleur', preparer: 'Vider le placard des couvertures stockées' },
    ],
    fin: 'Plus de dormeurs ne veut pas dire un prix multiplié d’autant. Deux enfants dans la même chambre, c’est une pièce. Demandez votre devis gratuit et jetez un œil à [la page tarifs](/tarifs/punaises-de-lit) pour comprendre le décompte.',
  },
  guide: {
    titre: 'Grandes tablées, petites chambres : le guide vigneusien contre les punaises de lit',
    intro: 'Huit scènes où une famille se demande si elle fait bien. Dans chacune, une réponse simple existe.',
    blocs: [
      {
        t: 'En lisière de Sénart, tout ce qui a six pattes n’est pas une punaise de lit',
        paras: [
          'Octobre arrive, une bestiole brune en forme d’écusson se promène sur le rideau, et l’on appelle au secours. Bonne nouvelle : la punaise de lit ne se montre pas en plein jour sur une fenêtre. Celle-ci vient des arbres, elle cherche un coin sec pour l’hiver. Elle ne pique pas les dormeurs et ne pond pas dans les matelas.',
          'Pour les distinguer, regardez les épaules. Marquées, presque carrées chez l’insecte des arbres ; absentes chez la punaise de lit, dont le corps est ovale et bien plus petit, 5 à 7 mm. Observez aussi sa réaction. La première s’envole ou lâche une odeur forte quand on l’approche ; la seconde court vers l’ombre. Un verre, une feuille de papier, et la visiteuse **retourne au jardin** sans aucun traitement.',
          'Nous préférons vous dire « ce n’est rien » sur photo que de faire route pour rien. Envoyez donc l’image avant de vider la chambre. Si, malgré tout, vous avez des boutons en série le matin, vérifiez le lit pour lui-même : les deux insectes peuvent se trouver dans la même maison sans avoir le moindre rapport. Le détail des espèces du dehors est dans [punaises des bois à la maison](/blog/punaises-des-bois-maison).',
        ],
      },
      {
        t: 'Changer d’appartement sans changer de ville : le relogement, étape par étape',
        paras: [
          'Les tours de la Croix-Blanche ont en partie disparu, d’autres logements ont pris la suite. Quand on quitte un appartement où l’on a vécu quinze ans, on emporte tout, y compris ce que l’on n’a pas regardé depuis quinze ans. Le délai est connu à l’avance ; c’est une chance que les déménagements ordinaires n’offrent pas.',
          'Un mois avant, triez les textiles. Les couvertures du placard d’entrée, les rideaux de l’ancienne chambre, les coussins d’extérieur : lavez ou donnez, mais ne mettez rien en carton « à voir plus tard ». Deux semaines avant, inspectez chaque lit. Si une trace apparaît, dites-le au bailleur **sans craindre pour votre dossier** ; il a tout intérêt à traiter l’ancien logement plutôt que d’en contaminer un neuf.',
          'Le jour du départ, les matelas voyagent en dernier et sous housse. À l’arrivée, ils ne restent pas dans le hall avec ceux des autres. Installez les chambres avant la cuisine, relisez au besoin [d’où viennent les punaises](/blog/comment-attrape-t-on-des-punaises-de-lit), contrôlez une dernière fois les pieds de lit, puis laissez passer deux semaines. Un petit tour à la lampe à cette date, et vous pourrez vraiment vous sentir chez vous. Un traitement des punaises de lit engagé avant le camion demande deux passages ; engagé après, il en demande parfois deux par adresse.',
        ],
      },
      {
        t: 'Le dimanche matin, tout le monde dans le lit des parents',
        paras: [
          'Quatre têtes, deux oreillers, un livre d’images, des miettes : ce moment vaut tous les réveils du monde. Il explique aussi pourquoi, dans une famille, l’insecte ne reste pas sagement dans une chambre. Une larve accrochée à un pyjama change de pièce sans avoir eu besoin de marcher.',
          'Faut-il l’interdire ? Certainement pas, sauf pendant la durée du traitement. Expliquez aux enfants que le lit des parents est « en réparation » pour deux ou trois dimanches, et transportez le rituel ailleurs. Une couverture propre sur le carrelage de la cuisine, un chocolat, et l’on parle encore de ce pique-nique d’intérieur l’année suivante. **Chacun dort dans son lit, tout le monde rit ensemble** : la règle est facile à retenir.',
          'Profitez-en pour regarder votre propre couchage. Les parents contrôlent soigneusement les lits des enfants et oublient le leur, qui est le plus grand, le plus ancien et le plus partagé de la maison. Commencez par la tête de lit, puis par le côté de celui qui réagit aux piqûres. Si deux lits présentent des traces, signalez-le d’emblée. Le devis doit compter toutes les pièces touchées, sinon le second passage servirait à rattraper le premier.',
        ],
      },
      {
        t: 'Trois générations, un seul couloir : organiser sans froisser',
        paras: [
          'La grand-mère occupe la petite chambre, l’oncle dort au salon le temps de trouver mieux, les enfants se partagent la plus grande pièce. Dans un logement si habité, chacun a sa version des faits. L’un accuse les valises, l’autre la lessive, le troisième ne dit rien et change de coussin.',
          'Réunissez tout le monde cinq minutes, sans chercher l’origine. Une seule personne est chargée du dossier : elle appelle le 07 68 07 72 19, elle note, elle garde le devis. Une autre s’occupe du linge, dans un ordre simple, un lit par jour. Les aînés ont droit à une explication complète, dans leur langue si c’est plus facile, car une consigne mal comprise finit par un aérosol vaporisé en cachette. Dites clairement que **personne n’a rapporté la honte à la maison**.',
          'Le jour de la visite, installez les plus fragiles dans la pièce la moins concernée, avec leurs lunettes et leurs médicaments à portée de main. Le technicien traite tous les couchages lors du même passage ; laisser de côté le clic-clac de l’oncle parce qu’il « part bientôt » serait la seule vraie erreur. Si l’appartement appartient à un organisme, il commande et règle l’intervention. Notre article [qui paie en location](/blog/nuisibles-location-copropriete-qui-paie) l’explique.',
        ],
      },
      {
        t: 'L’aîné prend son envol avec le lit de la famille',
        paras: [
          'Premier emploi, premier loyer, et un budget de meubles proche de zéro. On remplit donc une camionnette avec ce que la maison peut céder : le lit d’adolescent, la petite commode, deux chaises, une couette. C’est généreux et sensé. Vérifiez simplement que vous offrez des meubles, et rien d’autre.',
          'Démontez le lit la veille, au calme, en plein jour. Chaque latte est essuyée, chaque vis tombe dans un bocal, chaque trou est éclairé. Un cadre démonté se contrôle en dix minutes ; remonté, il devient une énigme. La couette et l’oreiller passent à 60 °C et voyagent dans un sac neuf. Si vous remarquez la moindre ligne de points noirs, **le lit ne part pas**, et votre propre maison mérite une inspection.',
          'Offrez aussi un petit nécessaire, plus utile qu’un grille-pain : une lampe, une housse de matelas, notre numéro. Dites à votre enfant qu’un premier appartement s’inspecte avant le premier dîner entre amis. Et le jour où il revient le dimanche avec son sac de linge sale, savourez, puis dirigez le sac vers la machine sans passer par sa chambre d’autrefois. L’indépendance commence, la prudence circule dans les deux sens.',
        ],
      },
      {
        t: 'Ce qu’il vaut mieux ne pas acheter quand on dort mal',
        paras: [
          'À deux heures du matin, tout semble indispensable. Une prise à ultrasons, un bracelet, trois sprays aux huiles essentielles, un matelas neuf livré demain. Le panier dépasse vite le prix d’un traitement, et aucun de ces objets n’atteint un œuf caché dans une vis de sommier.',
          'Voici un tri rapide. Utile : des sacs solides qui ferment, un thermomètre pour vérifier le congélateur, une **housse intégrale** une fois l’intervention commencée. Inutile : les ultrasons, les diffuseurs d’odeur, la lampe bleue. Nuisible à votre propre cause : l’aérosol vendu en grande surface, parce qu’il éparpille l’insecte, et le matelas neuf posé trop tôt, parce qu’il sera piégé lui aussi.',
          'Fermez le panier, attendez le matin et envoyez une photo. Vous saurez alors ce que vous avez, combien coûte le traitement des punaises de lit et ce que vous pouvez faire de vos draps. Trois réponses gratuites valent mieux que cinq achats inquiets. Si une publicité promet la disparition des insectes en une nuit, relisez ceci : les œufs mettent de 7 à 15 jours à éclore, et aucune prise électrique n’y change quoi que ce soit. Nous avons examiné ces promesses dans [les répulsifs](/blog/repulsif-punaises-de-lit).',
        ],
      },
      {
        t: 'Des ouvriers dans la gaine, une cloison ouverte : l’immeuble en travaux',
        paras: [
          'Réhabiliter une tour habitée, c’est ouvrir des trappes, percer des dalles, remplacer des colonnes pendant que les gens cuisinent. Ces chantiers améliorent la vie de l’immeuble. Ils dérangent aussi ce qui se tenait tranquille derrière les coffrages. Un passage resté béant une semaine suffit à relier deux chambres qui ne l’étaient pas.',
          'Signalez votre situation **avant** la venue des équipes. Si un traitement des punaises de lit est prévu ou en cours chez vous, le conducteur de travaux doit le savoir pour fixer l’ordre des étages. Demandez que les percements soient rebouchés le soir, ou au moins obturés. Et protégez vos lits du chantier comme du reste : une bâche propre, retirée et jetée en fin de journée, plutôt qu’une vieille couverture du palier.',
          'Après les travaux, prenez dix minutes pour faire le tour des nouveaux raccords. Un joint manquant autour d’un tuyau se note, se photographie et se transmet. Il gêne contre les punaises, contre le bruit, contre les odeurs de cuisine : trois bonnes raisons d’insister. Évitez surtout de faire coïncider la visite et l’ouverture des gaines ; quelques jours d’écart nous permettent de travailler sur une situation stable.',
        ],
      },
      {
        t: 'Un mot dans le cahier : quand la classe s’inquiète',
        paras: [
          'Le message de l’école tient en deux lignes et fait le tour des groupes de parents en dix minutes. « Une punaise a été vue. » Où, quand, laquelle, on ne sait pas. Avant de vider l’armoire, posez ces trois questions à la direction, courtoisement. Une salle de classe n’a pas de dormeurs ; un insecte isolé y arrive dans un sac et n’y fonde pas une colonie.',
          'À la maison, trois gestes suffisent. Le manteau reste à l’entrée, le cartable s’accroche en hauteur, le lit est regardé samedi matin **avec l’enfant**, pour qu’il voie qu’il n’y a rien. Les tout-petits qui font la sieste à l’école ont un drap et un doudou : lavez-les à 60 °C en fin de semaine, comme d’habitude. Pour le reste de l’armoire, notre page [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) évite les excès.',
          'Si c’est chez vous que le problème existe, dites-le à l’enseignant de vive voix. Vous n’avez pas à raconter votre vie. « Nous sommes en cours de traitement, ses affaires sont lavées » suffit et vous honore. L’enfant va en classe, joue avec les autres et n’a pas à porter ce secret. Les moqueries naissent du mystère ; une phrase calme d’un adulte y met fin plus sûrement qu’un silence gêné.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter des punaises de lit en famille à Vigneux-sur-Seine : l’exemple type d’un quatre-pièces',
    intro: 'Prenons une mère, ses trois enfants et leur grand-père, au sixième étage. Deux chambres touchées, un clic-clac à vérifier, un bailleur à convaincre.',
    etapes: [
      { t: 'Mercredi, la découverte', x: 'Le cadet montre « une bête qui court ». Sa mère la pose sous un verre, prend la photo et nous l’envoie. Ce n’est pas une punaise des arbres.' },
      { t: 'Jeudi, le bailleur', x: 'Elle lui adresse les images, son étage, le devis gratuit. Il accepte le contrôle des logements du dessus et du dessous, et fixe la date avec nous.' },
      { t: 'Vendredi à lundi, un lit par jour', x: 'Quatre lessives à 60 °C, quatre sacs fermés. Les peluches occupent le congélateur, à −20 °C pendant 72 heures. Le grand-père surveille les étiquettes.' },
      { t: 'Le jour du premier passage', x: 'Tous les couchages sont traités, clic-clac compris. Le technicien commence par la chambre la plus atteinte et termine par l’entrée. Les enfants rentrent de l’école dans un logement rangé.' },
      { t: 'Deux dimanches sans grand lit', x: 'Pendant 10 à 15 jours, chacun reste dans son lit. Les œufs qui restaient éclosent, une piqûre isolée peut survenir. On la note, on ne panique pas.' },
      { t: 'Le retour, puis le grand lit retrouvé', x: 'Le second passage est compris dans le prix. L’attestation rejoint le dossier du bailleur, la garantie court pendant un an, et le petit-déjeuner du dimanche reprend sa place.' },
    ],
  },
  choisir: {
    titre: 'Vigneux-sur-Seine : reconnaître la bonne entreprise contre les punaises de lit en un seul appel',
    intro: 'Mettez le téléphone sur haut-parleur, faites écouter un proche, et cochez. Six cases, pas une de moins.',
    criteres: [
      { t: 'On vous demande qui dort où', x: 'Avec cinq personnes au foyer, la question est essentielle. Une société de désinsectisation qui l’oublie chiffrera au hasard.' },
      { t: 'On vous annonce un montant', x: 'Chez nous, le premier prix est de **290 € TTC** pour un studio ou un T1, avec les deux visites. Un logement familial reçoit son devis, gratuit et écrit.' },
      { t: 'On vous parle des enfants', x: 'Froid et vapeur dans leur chambre, consignes claires pour les doudous, horaires compatibles avec l’école ou le week-end, sans majoration.' },
      { t: 'On vous donne une qualification', x: 'Le mot attendu est **Certibiocide**. Il concerne la personne qui viendra, pas seulement la société qui l’envoie.' },
      { t: 'On vous dit quand on revient', x: 'Entre dix et quinze jours après. Si l’exterminateur assure qu’un seul passage suffit toujours, demandez-lui ce que deviennent les œufs.' },
      { t: 'On vous laisse réfléchir', x: 'Pas de pression, pas de signature dictée par la peur. Même en cas d’urgence, un devis se relit, une garantie d’un an se vérifie.' },
    ],
  },
  faq: [
    { q: 'Comment différencier une punaise de lit d’une punaise des bois à Vigneux-sur-Seine ?', a: 'La punaise des bois est plus grande, en forme d’écusson, avec des ailes ; on la trouve sur une vitre ou un rideau, surtout à l’automne. La punaise de lit est ovale, brune, sans ailes utilisables, et reste près du couchage. Si vous hésitez, prenez une photo à côté d’une pièce de monnaie et envoyez-la : l’identification est rapide.' },
    { q: 'Les appareils à ultrasons éloignent-ils les punaises de lit ?', a: 'Non, ne comptez pas dessus. L’insecte se dirige vers la chaleur et le gaz carbonique d’un dormeur, et une prise électrique ne l’en détourne pas. Pendant que l’on teste ces appareils, la colonie grandit. Mieux vaut consacrer ce budget à un diagnostic et à un traitement en deux passages, qui prend aussi en compte les œufs.' },
    { q: 'Mon enfant peut-il aller à l’école pendant le traitement ?', a: 'Oui, il n’y a aucune raison de le garder à la maison. Donnez-lui des vêtements sortis de la machine et contrôlez son cartable, que vous suspendrez loin du lit. Si l’établissement vous interroge, dites que l’intervention est programmée. Les punaises de lit ne vivent pas sur les personnes, contrairement aux poux.' },
    { q: 'Faut-il traiter tous les lits si une seule personne est piquée ?', a: 'Il faut tous les inspecter, ce qui est différent. Une personne peut réagir et une autre, piquée elle aussi, ne rien montrer. Après l’inspection, seules les pièces qui présentent des traces sont traitées. Dans une chambre partagée par deux enfants, les deux lits sont pris en charge ensemble, même si un seul semble atteint.' },
    { q: 'Peut-on donner des meubles après un traitement contre les punaises de lit ?', a: 'Attendez la fin du second passage et quelques semaines de surveillance sans trace. Ensuite, un meuble rigide, démonté et contrôlé, peut être donné. Joignez l’explication et la date de l’intervention, le bénéficiaire appréciera. Évitez de céder une literie rembourrée qui a hébergé une colonie, même traitée : personne ne pourra en vérifier l’intérieur.' },
    { q: 'Que faire de la literie de réserve rangée au grenier ?', a: 'Ne l’ouvrez pas au milieu d’une chambre. Descendez-la dans des sacs fermés, puis inspectez-la sur un drap clair, dans une pièce sans lit. Lavez à 60 °C ce qui peut l’être. Si l’ensemble n’a pas servi depuis des années et ne porte aucune tache, une housse neuve et fermée suffit pour la prochaine fois.' },
  ],
}
export default plus
