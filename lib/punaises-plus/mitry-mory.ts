import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77294',
  signes: {
    titre: 'Punaises de lit à Mitry-Mory : ce que la lampe révèle, en six photos légendées',
    intro: 'Du Bourg à Mitry-le-Neuf, l’insecte est le même et ses cachettes se ressemblent. Coupez la grande lumière, gardez une lampe de poche tenue à plat contre la surface : le moindre relief projette une ombre.',
    items: [
      'Un corps aplati, brun roux, qui file vers la fente la plus proche. Dans une maison de la **cité des Cheminots**, vérifiez le côté du lit qui regarde le mur partagé.',
      'Claire au départ, la jeune punaise fonce à chaque repas. Les sangles et les poignées en tissu du matelas lui servent de premier abri.',
      'Une grappe de perles mates, collées au bois brut. Retournez une latte : la face que l’on ne voit jamais est celle qu’elles choisissent.',
      'De l’encre brune, absorbée par la toile, sans relief sous le doigt. Aux **Acacias**, regardez aussi derrière la tringle et le long du câble de la lampe.',
      'La peau témoigne mal : l’un se couvre de boutons, l’autre n’a rien. Un salarié qui dort hors de chez lui doit donc se demander dans quel lit cela a commencé.',
      'Un nid se devine à l’accumulation, dans un angle de caisson ou sous une plinthe. Dans un logement récent de la **Reneuse**, pensez au dos du placard intégré.',
    ],
  },
  chiffres: {
    titre: 'Mitry-Mory : les données Insee utiles pour comprendre une infestation de punaises de lit',
    intro: 'Des maisons, des familles, des habitants enracinés : le portrait statistique de la commune paraît tranquille. Il cache pourtant quelques points d’entrée, que ces lignes aident à repérer.',
    lignes: [
      { i: 'Maisons', v: '5 191, soit 64,4 %', x: 'Presque deux logements sur trois. L’insecte y circule d’une chambre à l’autre sans jamais croiser de voisin.' },
      { i: 'Couples avec enfant(s)', v: '2 877, soit 37,9 % des ménages', x: 'La situation la plus répandue ici : des lits de tailles variées, des doudous et des cartables à surveiller.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 626, soit 34,9 %', x: 'Leur nombre était de 2 165 en 2012. Une pièce ajoutée devient tôt ou tard une chambre d’appoint.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '4 101, soit 54,5 %', x: 'Plus d’un foyer sur deux. Dans ces maisons, le danger vient du voyage ou du cadeau, pas du déménagement.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,2 ans', x: 'Près de deux décennies de meubles : l’inspection prend son temps, armoire après armoire.' },
      { i: 'Locataires', v: '2 927, soit 38,9 %', x: 'Ils étaient 2 393 en 2012. Pour eux, un message écrit au bailleur ouvre le dossier.' },
      { i: 'Habitants de 15 à 24 ans', v: '3 099, soit 15,1 %', x: 'Ils étaient 2 714 en 2017. Une jeunesse qui part en stage, en internat ou chez des amis, puis revient avec son sac.' },
      { i: 'Hôtel trois étoiles', v: '1 établissement, 82 chambres', x: 'À côté des pistes, un lit sert à des voyageurs de passage : le contrôle se cale sur les départs.' },
      { i: 'Bâti de 2006 à 2020', v: '1 269, soit 16,9 %', x: 'Un logement récent a moins de fentes, mais autant à contrôler autour du lit et des plinthes.' },
      { i: 'Studios', v: '332, soit 4,4 %', x: 'Rares dans la commune. Quand l’un d’eux est touché, tout l’espace fait partie de la visite.' },
    ],
    note: 'Valeurs issues du recensement 2023 de l’Insee et de l’inventaire hôtelier au 1er janvier 2026. Elles situent les lieux où l’on dort, elles ne comptent aucune colonie. Les chiffres nationaux de l’Anses sont repris dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Mitry-Mory : un traitement pour chacun des trois secteurs de la ville',
    intro: 'La commune est faite de morceaux que séparent les champs. Les logements aussi diffèrent, du corps de ferme repris au collectif récent. Repérez le vôtre.',
    lignes: [
      { l: 'Maison ancienne du Bourg', risque: 'Escalier, plancher de l’étage, lits hérités', methode: '**Vapeur sèche** sur les bois, froid sur les matelas', preparer: 'Dégager les marches et le palier' },
      { l: 'Petite maison de la cité des Cheminots', risque: 'Pièces étroites, lit collé au mur commun', methode: 'Vapeur au bas des cloisons, contrôle du côté voisin', preparer: 'Avancer le lit d’un pas, prévenir la maison d’à côté' },
      { l: 'Appartement près de la gare de Mitry-Claye', risque: 'Chambre unique, canapé, sac de travail', methode: '**Cryogénie** du couchage et des coussins', preparer: 'Sortir les affaires du coffre, les mettre en sacs clos' },
      { l: 'Logement récent de la Reneuse', risque: 'Placards intégrés, caissons, lit coffre', methode: 'Froid, puis vapeur fine dans les joints', preparer: 'Vider le coffre, laisser les portes coulissantes ouvertes' },
      { l: 'Pavillon de la Villette-aux-Aulnes', risque: 'Trois chambres et un couchage au rez-de-chaussée', methode: 'Inspection entière, traitement des seules pièces atteintes', preparer: 'Dire quelles nuits chacun a passées ailleurs' },
      { l: 'Chambre louée à un salarié de passage', risque: 'Literie qui change d’occupant, valise au pied du lit', methode: '**Neige carbonique** entre deux séjours', preparer: 'Suspendre l’arrivée suivante, garder la chambre fermée' },
    ],
    fin: 'Vous n’êtes pas certain de la catégorie ? Peu importe, une description honnête vaut mieux qu’une case cochée au hasard. Les éléments qui composent la facture sont listés sur la page [prix d’une désinsectisation du lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre près des pistes sans punaises de lit : le guide de Mitry-Mory',
    intro: 'Équipes de nuit, valises, familles réparties dans trois quartiers, chambres louées au mois : la commune a ses habitudes. L’insecte sait en tirer parti, et ces pages expliquent comment l’en empêcher.',
    blocs: [
      {
        t: 'Travailler en horaires décalés : la bonne heure pour chercher',
        paras: [
          'Une partie des pistes de Charles-de-Gaulle se trouve sur le territoire communal, et l’aéroport ne dort jamais. Certains Mitryens se couchent quand d’autres déjeunent, et leurs volets restent fermés en plein midi. Or les conseils habituels parlent toujours de « la nuit ». Traduisons : l’insecte sort quand un dormeur est **immobile depuis un moment dans la pénombre**, quelle que soit l’heure affichée sur le réveil.',
          'Si vous dormez de neuf heures à seize heures, votre heure d’inspection tombe en début d’après-midi. Gardez une lampe sur la table de nuit, éclairez l’oreiller au réveil, avant d’ouvrir les volets. Dans un couple aux rythmes opposés, le lit sert presque vingt heures par jour. La colonie dispose alors de deux repas possibles et les traces apparaissent plus vite. Notez qui a été piqué, et pendant quel sommeil.',
          'Pour la visite, l’essentiel est de nous donner votre planning de la quinzaine. Nous intervenons sept jours sur sept, soirs et week-ends sans supplément, et nous plaçons le rendez-vous quand la chambre est libre. Le second passage se fixe dans la foulée, avant que les plannings ne changent. Un détail encore : prévenez les collègues qui partagent votre vestiaire seulement si une punaise y a été vue. Un doute à la maison se règle d’abord à la maison.',
        ],
      },
      {
        t: 'Louer une chambre chez soi à quelqu’un qui travaille à l’aéroport',
        paras: [
          'Une chambre d’enfant libérée, un salarié en mission de trois mois, un loyer bienvenu : l’arrangement convient à tout le monde. Il réunit cependant deux facteurs de risque relevés par l’Anses, le logement partagé et la location. Autant poser le cadre avant l’arrivée de la première valise, dans la bonne humeur.',
          'Présentez la chambre **lit défait**. Votre locataire voit la literie, soulève le matelas s’il le souhaite, constate son état. Vous prenez une photo ensemble. Fournissez un cintre pour le manteau, une caisse pour les chaussures, une étagère haute pour le sac, et l’usage de la machine le week-end. Expliquez aussi ce que l’on fait en cas de boutons : on le dit le jour venu, sans excuse et sans enquête sur les fautes.',
          'Quand il part, ne relouez pas dans la semaine par automatisme. Retirez les draps en les repliant sur eux-mêmes, regardez la tête de lit, les vis, le tour de la prise. S’il reste un doute, gardez la porte fermée et envoyez-nous une image. Une chambre isolée se traite plus simplement que toute une maison, surtout si personne n’a déplacé la literie dans le couloir. Notre article sur les [locations de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) donne d’autres repères pour les hôtes.',
        ],
      },
      {
        t: 'Trois quartiers, une seule famille : quand l’insecte prend la navette',
        paras: [
          'Les parents au Bourg, un fils aux Acacias, une fille à Mitry-le-Neuf : la plaine sépare les maisons, pas les gens. On se prête une perceuse, un lit parapluie, une valise. On laisse les petits dormir chez l’une pendant que l’autre travaille. Si une punaise s’installe quelque part, elle dispose d’un **réseau familial** plus efficace qu’une ligne de bus.',
          'Quand un foyer est touché, dressez une liste des échanges du dernier mois. Pas pour distribuer les torts : pour savoir où regarder. Le lit parapluie revenu dimanche, le pull oublié et rapporté, l’oreiller qui suit le grand-père partout. Chaque maison de la liste fait ensuite le même contrôle, le même week-end, avec les mêmes photos. Un groupe de messagerie familial n’aura jamais été aussi utile.',
          'Puis on met les prêts en pause. Les repas continuent, les nuits chez les cousins attendent la seconde visite. Si deux logements sont atteints, dites-le-nous dès l’appel : le devis reste séparé pour chaque adresse, mais les dates se rapprochent. Traiter l’un en mars et l’autre en mai ferait repartir l’affaire à la première soirée d’anniversaire. Et si l’un de vous vient d’emménager, commencez par lui, ses cartons ont voyagé davantage que ceux des autres.',
        ],
      },
      {
        t: 'La Reneuse et les immeubles récents : le neuf n’est pas un vaccin',
        paras: [
          'Murs droits, plinthes jointives, odeur de peinture. On se croit protégé dans un logement qui n’a pas vingt ans. L’insecte, lui, ne lit pas la date sur le permis de construire. Il arrive dans un meuble, et le premier meuble qui entre dans un appartement neuf sort bien rarement de l’usine.',
          'Dans ces logements, les cachettes ne sont pas dans les murs mais dans **l’équipement**. Le caisson d’un lit coffre, l’envers d’un panneau de dressing, la rainure d’un rail coulissant, les trous préperforés d’une étagère. Comptez les vis de votre lit : chacune marque un endroit à éclairer. Un tournevis et un quart d’heure suffisent, et vous apprendrez au passage où se loge la poussière.',
          'L’autre piège est l’enchaînement des arrivées. Quand un immeuble se remplit, dix familles déballent en même temps et les cartons s’empilent au local commun. Repliez les vôtres et sortez-les vite, sans les laisser une semaine contre ceux du voisin. N’adoptez pas l’étagère laissée « à prendre » près de l’ascenseur sans l’avoir examinée. Si une trace apparaît, le voisinage étant jeune et connecté, un message clair au syndic évite les rumeurs. La vapeur et le froid conviennent aux finitions récentes et ne laissent ni auréole ni produit sur les façades de placard.',
        ],
      },
      {
        t: 'Un enfant adulte revient à la maison avec tous ses meubles',
        paras: [
          'Fin d’études, fin de contrat, séparation : les retours au domicile familial se font rarement à date choisie. Un samedi, une camionnette se gare devant le pavillon. Il faut caser un canapé, un matelas de deux personnes, neuf cartons et une plante. On empile dans le garage, on installe le lit dans l’ancienne chambre, et la vie reprend.',
          'Avant ce samedi-là, posez deux questions affectueuses et directes. As-tu eu des piqûres ces derniers mois ? D’où venait ton canapé ? Si la réponse hésite, convenez d’un **contrôle au départ**, dans l’ancien logement : il est plus facile d’y laisser un problème que de le sortir de chez vous. Les textiles voyagent lavés à 60 °C, en sacs fermés, et les livres dans des boîtes à couvercle.',
          'À l’arrivée, n’ouvrez qu’un carton à la fois. Le reste patiente dans une seule pièce, jamais dans trois. Le matelas ne passe la porte qu’après examen des quatre côtés, debout, sous une bonne lumière. Et si quelque chose se montre au bout de dix jours, traitez l’affaire en adulte à adulte, sans reproche. L’insecte n’a rien à voir avec la façon de tenir un studio. Nous confirmons sur photo, puis nous venons pour les pièces concernées, y compris le garage si un canapé y sert de couchage.',
        ],
      },
      {
        t: 'Lire au lit : bibliobus, romans et table de chevet',
        paras: [
          'À Mitry-Mory, la bibliothèque a des roues : le bibliobus dessert les quartiers et la sortie des écoles. Les enfants rapportent des albums, les parents des policiers, et tout finit au même endroit, en pile, sous la lampe. On nous demande donc si les livres peuvent transporter l’insecte. C’est possible lorsqu’un ouvrage a séjourné longtemps **contre un lit infesté**. Pour un livre qui passe de main en main à la lumière du jour, le risque reste mince.',
          'La vraie zone à surveiller est la table de chevet. Un tiroir garni de papier, un dos en carton agrafé, quatre pieds près du matelas : l’insecte y trouve une résidence secondaire. Videz-la une fois par saison. Passez un doigt sous la tablette, éclairez les coulisses, regardez la tranche des livres qui n’ont pas bougé depuis l’été.',
          'Si votre chambre est touchée, rendez vos emprunts après les avoir feuilletés page à page, et signalez la situation à la médiathèque avec simplicité. Gardez vos propres livres sur place. Le froid que nous utilisons agit sans mouiller, ce qui évite de jeter une bibliothèque entière. Pour comprendre le principe, lisez la page consacrée à la [cryogénie contre les punaises](/services/cryogenie-punaises-de-lit).',
        ],
      },
      {
        t: 'Entre les deux passages : tenir quinze jours sans se tromper',
        paras: [
          'La première visite est faite, la maison respire, puis un matin un bouton apparaît. La panique revient d’un bloc. C’est le moment le plus délicat du parcours, et personne n’en parle assez. Des œufs présents avant notre venue peuvent éclore en 7 à 15 jours : une jeune larve isolée fait partie du **scénario prévu**, pas d’un échec.',
          'Ne rachetez pas une bombe au supermarché. Ne changez pas de chambre, ne déménagez pas le canapé, ne videz pas les sacs de linge propre dans l’armoire. Dormez dans votre lit, draps clairs, couverture bordée. Écrivez sur une feuille la date et la pièce de chaque observation, et prenez une photo si vous attrapez quelque chose. Cette feuille guidera la seconde visite aussi sûrement qu’un détecteur.',
          'Pensez à la tête autant qu’aux draps. Le manque de sommeil rend irritable, les enfants posent des questions, un conjoint veut tout brûler. Accordez-vous sur une règle : on en parle dix minutes après le dîner, puis plus du tout. Lorsque la seconde date arrive, laissez les lits accessibles et dites tout au technicien, même ce qui vous semble ridicule. Pour situer ces quinze jours dans l’ensemble, voyez [combien de temps il faut pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Mitry-Mory : le film d’un traitement, à partir d’un cas type',
    intro: 'Cas type : une maison du Bourg, un couple dont l’un travaille de nuit, deux enfants, une valise revenue d’un hôtel il y a cinq semaines.',
    etapes: [
      { t: 'Le lien se fait', x: 'Des points bruns sur l’oreiller, puis le souvenir de cette valise restée au pied du lit. Une photo part sur WhatsApp, et nous répondons avec l’identification.' },
      { t: 'Le rendez-vous se cale', x: 'Planning de nuit, école, second passage : tout est posé d’un coup. Le devis gratuit précise la somme, qui ne bouge ni le soir ni le dimanche.' },
      { t: 'La maison se prépare', x: 'Lessives à 60 °C, peluches au congélateur, valise suspecte laissée ouverte dans la chambre pour être examinée avec le reste.' },
      { t: 'La visite initiale', x: 'Le technicien lit les traces, démonte la tête de lit, contrôle les chambres des enfants. Il traite ce qui est atteint, par le froid et la vapeur, et montre ce qu’il a trouvé.' },
      { t: 'La visite de contrôle', x: 'Au bout de dix à quinze jours, même parcours, même exigence. La feuille d’observations de la famille sert de guide.' },
      { t: 'Le retour des nuits calmes', x: 'Attestation remise, garantie d’un an ouverte sur les pièces traitées. La valise, elle, se rangera désormais loin des chambres.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son entreprise contre les punaises de lit à Mitry-Mory : six preuves à demander',
    intro: 'Une affirmation ne coûte rien, une preuve se montre. Pour chaque promesse entendue, voici le papier ou la réponse qui doit l’accompagner.',
    criteres: [
      { t: '« Je connais mon métier »', x: 'La preuve : un **Certibiocide** au nom du technicien, présenté sans détour. Il encadre l’usage des insecticides professionnels.' },
      { t: '« Ce n’est pas cher »', x: 'La preuve : un devis chiffré. Pour un studio ou un T1, notre prix commence à **290 € TTC** ; pour une maison, il dépend des pièces à traiter.' },
      { t: '« Nous revenons »', x: 'La preuve : une date de second passage, sur le même document que la première. Elle est comprise chez nous et ne donne lieu à aucune ligne en plus.' },
      { t: '« C’est garanti »', x: 'La preuve : une durée et un périmètre écrits. Notre garantie court un an, sur les pièces que nous avons traitées.' },
      { t: '« Nous avons la bonne méthode »', x: 'La preuve : une explication que vous pouvez répéter à votre conjoint. Un exterminateur clair dit où va le froid, où va la vapeur, et pourquoi.' },
      { t: '« Vous aurez tous les papiers »', x: 'La preuve : une attestation datée remise à la fin. Une société de désinsectisation la fournit sans qu’il faille la réclamer.' },
    ],
  },
  faq: [
    { q: 'Une valise de cabine peut-elle ramener des punaises de lit d’un vol ?', a: 'Oui, mais l’insecte y est monté le plus probablement à l’hôtel ou dans une chambre d’hôtes, pas dans la soute. Au retour, ouvrez-la dans la salle d’eau, lavez son contenu à 60 °C et inspectez les coutures, les roulettes, les poches. Rangez-la ensuite loin des chambres. Surveillez le lit pendant environ un mois.' },
    { q: 'Faut-il prévenir son employeur quand on a des punaises chez soi ?', a: 'Parlez-en surtout si une punaise a été vue sur votre lieu de travail, ou si vous dormez dans un hébergement fourni par l’entreprise : d’autres personnes pourront alors contrôler leur chambre. Dans les autres cas, gardez votre sac fermé et vos vêtements de travail propres à l’écart du lit, le temps du traitement.' },
    { q: 'Le lit coffre est-il un nid à punaises de lit ?', a: 'Il offre des cachettes, sans attirer l’insecte par lui-même. Le caisson, les vérins et le fond en panneau demandent une inspection soignée. Videz-le avant la visite et rangez son contenu dans des sacs fermés. S’il n’y a aucune trace, vous pouvez continuer à l’utiliser, sans y ranger de valises ni de literie d’occasion.' },
    { q: 'Peut-on recevoir un technicien quand on dort la journée ?', a: 'Oui. Donnez-nous vos horaires au moment du devis : nous venons aussi en soirée et le week-end, au même prix. La chambre doit simplement être libre pendant l’intervention. Après un traitement par le froid ou la vapeur, vous la retrouvez pour votre prochaine période de sommeil. Le second passage est planifié selon le même rythme.' },
    { q: 'Pourquoi un seul membre de la famille est-il piqué ?', a: 'Parce que tout le monde ne réagit pas de la même manière. Une personne peut avoir des boutons marqués pendant que son conjoint, piqué lui aussi, ne remarque rien. L’emplacement compte également : celui qui dort du côté du mur est parfois le premier atteint. Contrôlez donc tous les lits, pas seulement celui de la personne qui se plaint.' },
    { q: 'Une maison proche de l’aéroport a-t-elle davantage de punaises de lit ?', a: 'Aucune donnée présentée ici ne le démontre. Ce qui augmente l’exposition, ce sont les nuits en hébergement, les bagages et les meubles d’occasion, pas le passage des avions au-dessus du toit. Un foyer qui voyage pour son travail a donc intérêt à contrôler ses valises, qu’il habite au bord des pistes ou à l’autre bout du département.' },
  ],
}
export default plus
