import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94016',
  signes: {
    titre: 'Six indices de punaises de lit à relever dans un studio ou une chambre à Cachan',
    intro: 'Dans une petite surface, tout est à moins de deux mètres de l’oreiller. L’avantage : l’examen complet tient en vingt minutes. Gardez ces six repères sous les yeux et avancez du lit vers la porte.',
    items: [
      'Un corps aplati, sans ailes, de la couleur du thé fort. Dans un meublé, dévissez à la main les pieds du sommier : le creux du filetage lui suffit comme refuge.',
      'Cinq stades se succèdent avant l’adulte, chacun un peu plus foncé. Les plus jeunes se logent dans les agrafes sous le tissu du sommier, au contact du bois.',
      'Allongés comme de minuscules grains de semoule, ils adhèrent au support. Cherchez-les dans les trous de réglage d’une **étagère** fixée au-dessus du lit.',
      'Un semis de points bruns au bas du rideau, sur la housse du convertible ou le long d’un câble de chargeur : l’insecte emprunte les mêmes chemins chaque nuit.',
      'Avant-bras, cou, chevilles : la zone dépend de ce qui dépasse de la couette. Un camarade piqué après une nuit chez vous est un indice plus parlant qu’un bouton isolé.',
      'Un amas brun dans l’angle d’une latte, avec des enveloppes vides : le studio entier passe alors au contrôle, bureau et penderie compris. Prévenez le propriétaire avec l’image.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Cachan : neuf données de l’Insee sur une ville qui rajeunit et se loue',
    intro: 'Voilà une commune où les petites surfaces progressent, où l’on arrive avec un bail d’un an et où l’on repart avec le même matelas. Ces mouvements ne créent pas l’insecte. Ils multiplient les occasions de contrôler, ou d’oublier de le faire.',
    lignes: [
      { i: 'Logements d’une pièce', v: '2 630, soit 18,6 %', x: 'Ils étaient 1 683 en 2012. Cuisine, bureau et lit s’y touchent : aucun meuble ne reste hors du périmètre.' },
      { i: 'Habitants de 15 à 24 ans', v: '5 932, soit 19,1 %', x: 'Près d’un Cachanais sur cinq a l’âge du premier bail, donc du premier état des lieux à lire de près.' },
      { i: 'Locataires', v: '8 531 ménages, soit 60,4 %', x: 'Pour eux, le bon ordre est constant : photo, message au bailleur, puis traitement.' },
      { i: 'Emménagés depuis moins de deux ans', v: '1 913 ménages, soit 13,5 %', x: 'Des lits remontés à la hâte, un soir de fatigue. Une lampe posée sur la boîte à outils change tout.' },
      { i: 'Emménagés depuis deux à quatre ans', v: '3 457 ménages, soit 24,5 %', x: 'Le moment où l’on remplace le canapé des débuts : attention à celui qui prend sa place.' },
      { i: 'Personnes vivant seules', v: '6 396, soit 45,2 % des ménages', x: 'Personne pour confirmer un doute au petit matin. Une image envoyée à un professionnel remplace ce second regard.' },
      { i: 'Immeubles et maisons de 1991 à 2005', v: '3 168 résidences principales, soit 22,7 %', x: 'Cloisons légères et gaines droites : on inspecte les prises et les plinthes en plastique, rarement le sol.' },
      { i: 'Autres logements, dont foyers et chambres', v: '566, soit 3,7 %', x: 'Un même couloir, des portes identiques : la chambre voisine se vérifie aussi.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 65 chambres', x: 'De petites structures, où l’hôtelier peut connaître chaque lit et tenir un registre à la main.' },
    ],
    note: 'Origine des valeurs : recensement de la population 2023 et capacité hôtelière au 1er janvier 2026, publiés par l’Insee. L’institut mesure ici des logements et des âges, pas la présence de l’insecte. Ce que l’on sait des punaises en France se lit dans notre [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Cachan : que faire selon la taille et l’âge de votre logement',
    intro: 'Une chambre de neuf mètres carrés et une maison du Coteau ne demandent ni le même temps ni le même matériel. Situez-vous dans cette liste avant d’appeler, vous gagnerez une étape.',
    lignes: [
      { l: 'Studio meublé loué à l’année', risque: 'Clic-clac, étagère murale, rideau épais', methode: '**Neige carbonique** sur l’assise, vapeur sur le cadre', preparer: 'Faire l’inventaire des meubles avec le propriétaire' },
      { l: 'Chambre en résidence étudiante', risque: 'Lit fixé au mur, panneau de liège, chaise en tissu', methode: 'Froid sur le lit, contrôle des deux chambres mitoyennes', preparer: 'Prévenir l’accueil, garder ses affaires sur place' },
      { l: 'Colocation de trois ou quatre chambres', risque: 'Chambres fermées à clé, canapé commun', methode: 'Toutes les pièces à dormir le même jour', preparer: 'S’accorder sur une date où chacun ouvre sa porte' },
      { l: 'Appartement en étage à la Cité-Jardins', risque: 'Colonne de chauffage, bas de cloison', methode: 'Protocole **mixte**, avec barrière dans les fentes', preparer: 'Relever les étages où des voisins se plaignent' },
      { l: 'Logement récent près de la gare', risque: 'Lit coffre, dressing, sommier livré d’occasion', methode: '**Vapeur sèche** sur les coutures, sans mouiller le stratifié', preparer: 'Libérer le dressing sur la première rangée' },
      { l: 'Maison du Coteau avec chambre louée', risque: 'Chambre du locataire, palier, buanderie partagée', methode: 'Traitement de la chambre, inspection des autres', preparer: 'Laver séparément le linge de chaque occupant' },
    ],
    fin: 'Vous hésitez entre deux lignes parce que le salon devient chambre le soir ? Choisissez la plus prudente et décrivez-nous l’usage réel de chaque pièce. Un studio ou un T1 débute à 290 € TTC, les autres surfaces se chiffrent sur [devis gratuit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Étudier, partager, louer à Cachan : la vie de tous les jours sans punaises de lit',
    intro: 'Le calendrier universitaire rythme une partie de la ville. Septembre, janvier, juin : à chaque étape, un geste précis coupe la route à l’insecte. Les propriétaires et les familles du Coteau y trouveront aussi leur chapitre.',
    blocs: [
      {
        t: 'L’état des lieux d’un studio : quatre photos qui valent un long débat',
        paras: [
          'Le jour des clés, on vérifie les plaques, la douche et le nombre de cuillères. Ajoutez quatre clichés à la liste : l’envers du matelas, l’intérieur du convertible déplié, l’arrière de la tête de lit, l’angle de plinthe le plus proche. Datez-les, envoyez-les au bailleur le soir même avec une phrase polie. Si tout est net, vous possédez un point de départ. Si une tache apparaît, vous avez agi à temps.',
          'Trois semaines plus tard, des boutons ? Reprenez les mêmes angles, avec la même lumière. Comparer deux images évite les souvenirs flous, chacun de son côté. Un œuf présent à votre arrivée peut éclore en 7 à 15 jours : une découverte au milieu du premier mois ne prouve donc pas que vous avez apporté l’insecte, ni l’inverse.',
          'Le propriétaire doit un logement exempt de nuisibles, c’est la loi du 6 juillet 1989. Un traitement des punaises de lit entre dans cette obligation. Présentez-lui les faits, proposez deux créneaux et laissez-lui le devis à signer. Si l’appartement est meublé, joignez l’inventaire signé à l’entrée, car il dit à qui appartient le convertible. Ne retenez pas le loyer de votre propre chef : l’écrit et la conciliation sont de meilleurs outils. Le partage des frais est détaillé dans [qui paie, bailleur ou locataire](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Colocation : le canapé commun, ce terrain neutre que personne n’inspecte',
        paras: [
          'Chacun surveille son lit. Le canapé, lui, n’appartient à personne. On y révise, on y dort après une soirée, un ami y passe le week-end. Pour une punaise, c’est un quatrième couchage, avec davantage de replis que les trois autres. Dans un appartement partagé, commencez l’inspection par ce meuble, puis ouvrez les chambres une à une.',
          'Désignez une seule personne pour écrire au propriétaire et pour nous parler. Quatre colocataires qui appellent séparément racontent quatre histoires, et la date de visite se perd. Affichez au contraire une feuille sur le réfrigérateur : chambre, date du premier bouton, déplacements récents, meubles arrivés cette année. En dix minutes, le parcours de l’insecte commence à se dessiner.',
          'Reste la question délicate : celui qui refuse d’ouvrir. Expliquez-lui qu’une chambre oubliée peut relancer toute l’affaire, et que nous n’avons besoin ni de fouiller ses tiroirs ni de voir ses papiers. Le contrôle porte sur le lit, les plinthes, les rideaux. Présenté ainsi, le refus tombe plus facilement qu’avec un ultimatum. Et si une chambre se libère pendant l’année, personne n’y installe son matelas avant la fin du traitement.',
        ],
      },
      {
        t: 'Le linge du dimanche : ne pas rapporter l’insecte dans la maison familiale',
        paras: [
          'Un étudiant rentre chez ses parents le vendredi avec une valise de lessive, repart le dimanche avec des plats préparés. Ce va-et-vient est tendre, et risqué dès qu’un doute existe. Avant de partir, le linge entre dans un sac étanche, fermé dans le studio. À l’arrivée, il passe directement dans la machine, à 60 °C si l’étiquette le permet, et le sac vide finit dehors.',
          'La valise elle-même se tient à l’écart des chambres. Un balcon, un garage carrelé, une baignoire : ces trois endroits offrent peu de cachettes. Le sac à dos reste suspendu. Prévenez vos parents par message plutôt que sur le quai de la gare, ils prépareront un pyjama propre et ne feront pas asseoir l’enfant prodigue sur leur lit.',
          'Pour les pièces fragiles, un congélateur réglé à −20 °C pendant 72 heures au moins prend le relais. Un gros pull met longtemps à refroidir en son centre, mieux vaut répartir les textiles en petits paquets plats. Notre mode d’emploi pour [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) distingue coton, laine, cuir et chaussures.',
        ],
      },
      {
        t: 'Sous-louer l’été, partir en stage, rendre les clés en juin',
        paras: [
          'Entre juin et septembre, des chambres changent de main pour huit semaines. Un remplaçant arrive avec son sac, repart, et le titulaire du bail revient à la rentrée. Si une punaise s’est glissée dans l’échange, l’enquête devient vite un jeu de devinettes. Demandez d’abord l’accord écrit du propriétaire, puis photographiez le couchage à l’aller et au retour, comme pour une voiture de location.',
          'Vous partez six mois à l’étranger et le studio reste fermé ? Ne comptez pas sur la faim. Un adulte peut jeûner plusieurs mois, bien caché, et retrouver l’appétit avec vous. En cas de traces avant le départ, c’est une urgence de calendrier, faites traiter tout de suite : le second passage, dix à quinze jours après le premier, doit tomber avant l’avion ou être confié à une personne qui détient les clés.',
          'Au moment de rendre le logement, ne cachez rien. Une infestation signalée, traitée et prouvée par une attestation se discute sereinement ; la même, découverte par le locataire suivant, tourne au conflit. Le fichier tient en une page : la photo du début, le devis, la date des deux visites, le document final. Gardez-en une copie dans votre boîte mail, avec votre nouveau bail.',
        ],
      },
      {
        t: 'Vous louez une chambre de votre maison du Coteau : fixer les règles à deux',
        paras: [
          'L’Insee compte 2 480 maisons à Cachan. Certaines ont une pièce de trop depuis le départ des enfants, et un étudiant s’y installe pour l’année. Le propriétaire vit alors sous le même toit que son locataire, avec un escalier et parfois une salle d’eau en commun. L’insecte n’a qu’un palier à traverser ; la gêne, elle, peut bloquer la conversation pendant des semaines.',
          'Prévoyez-la dès l’accueil. Un matelas sous housse claire, un lit métallique aux assemblages visibles, un tiroir vide pour ranger la valise ailleurs que sous le sommier. Dites au nouveau venu qu’il peut vous signaler un bouton sans craindre pour son bail. Cette phrase, prononcée en septembre, fait gagner un mois en février. Précisez aussi qui appelle, qui paie et à qui revient l’attestation après un traitement des punaises de lit.',
          'Si l’alerte tombe, résistez à l’envie de déplacer votre locataire dans la chambre d’en face. Il y emmènerait ses draps, son sac et peut-être le reste. Le traitement des punaises de lit commence par la pièce où il dort, puis vient le contrôle de la vôtre, des couloirs et des canapés. Entre les deux passages, partagez la cuisine et les repas, pas les couvertures ni le linge de lit. Un seul devis couvre l’ensemble de la maison, même si l’occupation est partagée.',
        ],
      },
      {
        t: 'Meubler à petit prix : lire un meuble comme un ticket de caisse',
        paras: [
          'Table basse, bibliothèque, matelas presque neuf : la fin de l’année universitaire remplit les annonces. Le vendeur est pressé, l’acheteur aussi. Posez trois questions par message avant de vous déplacer. Où se trouvait le meuble ? Depuis quand est-il en vente ? Peut-on le voir démonté ? Une réponse vague sur un sommier suffit à passer au suivant. Un refus de montrer l’envers aussi : une photo du dessous prend dix secondes à un vendeur qui n’a rien à cacher.',
          'Sur place, ne regardez pas le dessus, déjà nettoyé pour la photo. Mettez-vous au niveau du sol. Les angles intérieurs, les chevilles, le carton agrafé au dos d’une bibliothèque racontent la vie du meuble. Une bande de ruban adhésif appliquée puis retirée ramène les pellicules et les grains sombres : collez-la sur un papier blanc, vous verrez mieux.',
          'Pour la literie, notre avis est plus tranché : achetez neuf, même modeste, et protégez-la. Un matelas rembourré a des coutures que l’on ne peut pas ouvrir en bas d’un immeuble. Rappelez-vous aussi le trajet : un meuble sain transporté dans une camionnette où un canapé infesté a voyagé peut changer de statut en une heure. L’Anses range les meubles d’occasion parmi les facteurs de risque.',
        ],
      },
      {
        t: 'Travailler, dormir, réviser dans la même pièce : garder un studio lisible',
        paras: [
          'Un studio de Cachan sert de bureau, de cuisine et de chambre. Quand les cahiers glissent sous le lit et que la couette frôle la multiprise, une punaise dispose d’une dizaine de passages. Le rangement n’éloigne pas l’insecte, qui se moque de la poussière. Il rend ses traces visibles, et c’est déjà considérable.',
          'Laissez une main d’espace entre le lit et le mur. Supprimez les cartons sous le sommier, remplacez-les par une caisse à couvercle. Fixez les câbles, évitez que le rideau traîne sur l’oreiller. Le bas d’un drap blanc sert de page : chaque dimanche, au moment de changer la taie, regardez ce qui s’y est écrit.',
          'Si les traces se confirment, abandonnez l’idée du spray acheté au coin de la rue. Dans vingt mètres carrés, vous respirez ce que vous vaporisez, et l’insecte repoussé file dans la cloison. Demandez plutôt un traitement des punaises de lit adapté à la pièce : froid sur l’assise, vapeur sur les plinthes. Notre article [éliminer les punaises sans insecticide](/blog/punaises-de-lit-sans-insecticide) explique quand cette voie suffit.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un studio cachanais : les étapes, du premier doute à la rentrée suivante',
    intro: 'Exemple type : une étudiante en meublé, une pièce au deuxième étage, un convertible qui sert de lit et des examens dans trois semaines.',
    etapes: [
      { t: 'Lundi soir', x: 'Elle photographie le pli du convertible et les points sur le drap. L’envoi se fait sur WhatsApp, avec l’adresse et la surface.' },
      { t: 'La réponse', x: 'Nous identifions l’insecte sur l’image et annonçons le montant : dès 290 € TTC pour une pièce. Le devis peut être adressé au propriétaire ou aux parents.' },
      { t: 'La préparation', x: 'Une machine à 60 °C, trois sacs fermés, le bureau dégagé. Les cours et l’ordinateur restent sur place, hors de la zone de travail.' },
      { t: 'La visite', x: 'Le convertible est ouvert, les pieds dévissés, l’étagère inspectée. Froid et vapeur se partagent la pièce ; les livres ne prennent pas l’humidité.' },
      { t: 'La deuxième visite', x: 'Elle a lieu dix à quinze jours plus tard, à une heure compatible avec les cours. On cherche les larves nées des œufs que rien n’avait pu atteindre.' },
      { t: 'Jusqu’à l’été d’après', x: 'L’attestation rejoint le dossier de location. Pendant un an, une nouvelle trace dans le studio traité déclenche la garantie.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un traitement contre les punaises de lit à Cachan ? Six points à demander',
    intro: 'Avec un petit budget ou un bailleur à convaincre, on ne peut pas se tromper deux fois. Lisez cette liste au téléphone, et notez les réponses de la société de désinsectisation que vous appelez.',
    criteres: [
      { t: 'Le total, visites comprises', x: 'Le chiffre annoncé doit couvrir les deux interventions. Faites-le répéter, puis attendez-le par écrit avant de bloquer votre journée.' },
      { t: 'Une identification avant la vente', x: 'Un exterminateur doit commencer par vérifier qu’il s’agit bien de punaises. Une photo nette ou une inspection précède toute proposition.' },
      { t: 'Le Certibiocide', x: 'Ce certificat encadre l’emploi des produits professionnels. Demandez à le voir, même si le traitement prévu se fait au froid.' },
      { t: 'Un matériel adapté aux petites pièces', x: 'Vapeur sèche ou neige carbonique : faites préciser ce qui sera passé sur le lit, sur le mur et près de l’ordinateur.' },
      { t: 'Des horaires réalistes', x: 'Partiels, travail du soir, stage : nous nous déplaçons 7j/7, le soir et le week-end **sans majoration**.' },
      { t: 'Des papiers à votre nom', x: 'Devis, facture et attestation doivent mentionner l’adresse exacte. Sans numéro de studio, un bailleur peut contester la dépense.' },
    ],
  },
  faq: [
    { q: 'Dois-je dire à mes camarades de l’école que j’ai des punaises de lit ?', a: 'Oui à ceux qui ont dormi chez vous ou vous ont prêté des affaires, non à toute la promotion. Un message court suffit, avec une photo de l’insecte et le conseil de regarder leur matelas. En cours, gardez manteau et sac sur votre chaise ou accrochés, pas en tas avec ceux des autres.' },
    { q: 'Un ordinateur portable peut-il transporter des punaises de lit ?', a: 'C’est possible, mais ce n’est pas leur cachette préférée. Le risque augmente si l’appareil passe la nuit sur le lit ou dessous. Secouez la housse, regardez les grilles avec une lampe et rangez-le sur le bureau. Ne mettez jamais un ordinateur au congélateur et n’y vaporisez aucun produit : signalez-le plutôt au technicien.' },
    { q: 'Un propriétaire peut-il refuser un traitement parce que j’ai apporté les meubles ?', a: 'Il doit d’abord un logement exempt de nuisibles, et l’origine exacte d’une infestation reste difficile à démontrer. Répondez-lui par écrit, avec vos photos d’entrée et la date des premiers signes. En cas de blocage, la commission de conciliation du département ou le 0806 706 806 peuvent vous guider avant toute démarche plus lourde.' },
    { q: 'Une laverie automatique convient-elle pour laver du linge infesté ?', a: 'Oui, si vous choisissez un programme à 60 °C et transportez le linge dans un sac bien noué. Videz-le directement dans le tambour, puis jetez-le aussitôt dans une poubelle extérieure. Ne triez rien sur la table commune. Repliez les textiles propres dans un sac neuf, que vous n’ouvrirez qu’au retour, une fois la literie contrôlée.' },
    { q: 'Ma chambre universitaire est minuscule : faut-il vraiment deux passages ?', a: 'Oui, car la durée dépend des œufs et non de la surface. Ils éclosent en 7 à 15 jours, parfois à l’abri dans une vis ou une rainure. La seconde visite élimine les larves sorties entre-temps. Elle fait partie du prix annoncé au départ, y compris pour une seule pièce.' },
    { q: 'Le RER ou la bibliothèque peuvent-ils expliquer mes piqûres ?', a: 'Une rencontre isolée reste possible, mais des piqûres qui se répètent désignent d’abord l’endroit où vous dormez. Inspectez votre lit avant d’accuser le train. Si rien n’apparaît après deux semaines d’observation, pensez aux puces, aux moustiques ou à une allergie, et demandez l’avis d’un pharmacien. Notre page sur les [piqûres](/blog/piqures-de-punaises-de-lit) aide à trier.' },
  ],
}
export default plus
