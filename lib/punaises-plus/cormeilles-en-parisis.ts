import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95176',
  signes: {
    titre: 'Cormeilles-en-Parisis : six traces de punaises de lit à savoir lire',
    intro: 'Une enquête réussie laisse des preuves. Gardez une boîte transparente à portée de main, enfermez-y ce que vous trouvez et notez le meuble d’où cela vient. Les photos ci-dessous vous diront quoi chercher.',
    items: [
      'Un adulte à jeun ressemble à une petite feuille sèche, longue de 5 à 7 mm. Dans un pavillon des **Bois-Rochefort**, retournez d’abord le lit coffre : ses vérins et ses angles agrafés sont des abris commodes.',
      'Couleur ivoire, puis rosée après le repas. Dans une chambre d’étudiant, elles se logent sous le **matelas à housse lisse**, le long de la soudure du plastique.',
      'Vous ne les verrez pas en regardant de face. Penchez la lampe, cherchez de petits reliefs brillants dans la fibre du bois ou sur le carton plié d’un cadre.',
      'Noires, rondes, légèrement en relief. Sur les murs épais des maisons du **bourg**, elles se remarquent près d’une fissure du plâtre, là où la tête de lit laisse un vide.',
      'Des marques qui démangent au réveil et pâlissent en quelques jours. Notez la date et la chambre. L’écart entre deux séries en apprend plus que la forme du bouton.',
      'Tout au même endroit : la colonie s’est fixée, elle ne passe pas par hasard. Placez un drap autour du lit pour éviter d’y poser vos vêtements, et ne démontez rien.',
    ],
  },
  chiffres: {
    titre: 'Combien de chambres, combien d’arrivées ? Les données utiles contre les punaises de lit à Cormeilles-en-Parisis',
    intro: 'Cormeilles a gagné plus de deux mille logements en onze ans, du haut de la butte aux berges. Il a fallu y monter des cartons, livrer des canapés, équiper des chambres. Dix chiffres pour en mesurer la portée.',
    lignes: [
      { i: 'Total des logements', v: '11 839, contre 9 484 en 2012', x: 'Une ville qui grandit vite. Chaque appartement livré reçoit des meubles venus d’ailleurs : l’inspection se fait avant qu’ils n’entrent.' },
      { i: 'Achevés entre 2006 et 2020', v: '2 948, soit 27,3 %', x: 'La période la plus fournie du parc. Peu de fissures dans ces murs, mais des lits coffres et des têtes de lit rembourrées.' },
      { i: 'Achevés avant 1919', v: '463, soit 4,3 %', x: 'Une petite part du parc, que l’on croise en flânant dans le vieux centre. Leurs planchers réclament une vapeur lente et patiente.' },
      { i: 'Cinq pièces ou plus', v: '3 874, soit 35,5 %', x: 'Plus d’un logement sur trois. Un bureau, une salle de jeux, une chambre d’appoint : des pièces en plus où quelqu’un finit par s’assoupir.' },
      { i: 'Deux-pièces', v: '1 965, contre 1 304 en 2012', x: 'La demande de petites surfaces suit la construction. Le canapé-lit y accueille les amis à deux mètres de votre oreiller.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,0 ans', x: 'Contre 16,8 ans chez les propriétaires. Les logements loués changent de mains plus vite et se contrôlent à chaque fois.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 060, soit 9,7 %', x: 'Ils découvrent leur logement et ses voisins. Une photo des sommiers le premier mois sert de point de départ.' },
      { i: 'Couples avec enfant(s)', v: '3 861, soit 35,4 % des ménages', x: 'Goûters, soirées pyjama, vacances chez les grands-parents : les affaires des petits circulent plus que celles des adultes.' },
      { i: 'Logements vacants', v: '772, contre 364 en 2012', x: 'Certains attendent leur premier occupant, d’autres le suivant. Pour ces derniers, le silence de la chambre ne vaut pas certificat.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'La famille de passage dort sur place. Le matelas gonflable ou le convertible fait office de chambre d’hôtel, contrôle compris.' },
    ],
    note: 'Chiffres publiés par l’Insee : recensement de 2023, équipement hôtelier au 1er janvier 2026. Ils comptent des toits et des habitants, pas des insectes. Notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) rassemble les données françaises sur les punaises.',
  },
  logements: {
    titre: 'De la butte aux berges : quel traitement des punaises de lit pour quel logement cormeillais ?',
    intro: 'La pente change le bâti, et le bâti change la façon de travailler. Les six profils suivants couvrent les principales situations de la commune.',
    lignes: [
      { l: 'Appartement neuf au bord de la Seine', risque: 'Meubles livrés en kit, lit coffre, banquette', methode: '**Froid** sur literie et assises, sans insecticide si l’arrivée est récente', preparer: 'Garder les emballages hors des chambres, noter la provenance de chaque meuble' },
      { l: 'Chambre en résidence étudiante', risque: 'Mobilier fixe, sac de voyage, laverie partagée', methode: 'Neige carbonique, contrôle des chambres mitoyennes avec le gestionnaire', preparer: 'Fermer le linge dans des sacs, laisser le bureau en place' },
      { l: 'Maison mitoyenne du vieux centre', risque: 'Mur commun, escalier de bois, plafond bas', methode: '**Vapeur sèche** dans les planchers et les marches', preparer: 'Parler au voisin, libérer le dessous de l’escalier' },
      { l: 'Grande maison sur la pente', risque: 'Trois niveaux, bureau avec divan, suite parentale', methode: 'Méthodes **combinées**, un niveau après l’autre', preparer: 'Indiquer les pièces où l’on fait la sieste' },
      { l: 'Deux-pièces mis en location', risque: 'Literie du bailleur, rideaux, placard de l’entrée', methode: 'Vapeur et froid pendant que le logement est vide', preparer: 'Prévoir la visite entre l’état des lieux et la remise des clés' },
      { l: 'Pavillon en travaux', risque: 'Meubles regroupés, matelas à terre, bâches', methode: 'Traitement avant fermeture des cloisons, puis second passage', preparer: 'Isoler la literie du reste du mobilier' },
    ],
    fin: 'Vous pouvez aussi nous décrire le logement par message, comme vous le feriez à un ami : « deux étages, trois lits, un canapé, un chien ». Le devis est gratuit, et ce qui en modifie le montant est expliqué dans nos [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Cormeilles-en-Parisis pratique : construire, louer, recevoir, sans inviter les punaises de lit',
    intro: 'Ici, on emménage dans du neuf, on agrandit de l’ancien, on loue le petit appartement du rez-de-chaussée. Chacun de ces projets fait bouger des lits. Voici comment garder la main.',
    blocs: [
      { t: 'Premier occupant au bord de l’eau : le lit neuf dans le camion de reprise', paras: [
        'Tout est neuf : les murs, le parquet, l’odeur de peinture. Le quartier des berges de Seine accueille ses habitants par étapes, et les livraisons se succèdent au pied des immeubles. Vous avez commandé un matelas, le vendeur reprend l’ancien. C’est pratique, mais cela signifie que des matelas usagés et des matelas neufs peuvent partager le même véhicule.',
        'L’emballage d’origine fait barrage à condition d’être intact. Inspectez le film plastique sur le palier : une déchirure longue comme la main se photographie devant le livreur et se mentionne sur le bon. **Déballez dans la chambre**, à la lumière, et regardez le passepoil avant de jeter la housse. Pour un lit en kit, les cartons repartent le soir même, car leurs cannelures sont un couloir idéal pour un insecte plat.',
        'Le reste est affaire de calme. Un logement neuf réduit les cachettes, il ne vaccine pas contre une punaise arrivée dans un fauteuil. Notez la provenance de chaque pièce de mobilier rembourrée : magasin, famille, vente en ligne. Si un bouton apparaît dans deux mois, cette petite liste nous fera gagner une heure d’enquête, et vous évitera de soupçonner à tort l’appartement du dessus.',
      ] },
      { t: 'Cent cinquante logements étudiants : l’état des lieux du matelas', paras: [
        'Aux Bois-Rochefort, une résidence réunit 150 logements étudiants. Septembre y fait entrer en quelques jours des valises venues de partout. L’état des lieux d’entrée parle des plaques de cuisson, des murs, du store. Le matelas y tient en un mot : « bon ». Demandez une ligne de plus.',
        'Soulevez-le avec la personne qui fait l’inventaire. Photographiez les quatre angles, le sommier, l’arrière de la tête de lit si elle se décroche. Ces images datées vous protègent, et elles protègent aussi le gestionnaire. Installez ensuite vos affaires en deux temps : le linge dans l’armoire, **la valise vide dans un grand sac fermé**, au sommet du placard plutôt que sous le lit.',
        'La laverie commune n’est pas un lieu à fuir. Apportez votre linge dans un sac noué, choisissez un programme à 60 °C, repartez avec un sac propre. Ne posez rien sur la banquette en attendant. Et si vous découvrez une punaise en pleine période d’examens, écrivez au gestionnaire dès le premier jour. Un étudiant qui se tait pendant un mois finit par gêner tout son couloir. La fiche [reconnaître une punaise](/blog/punaise-de-lit-a-quoi-ca-ressemble) aide à joindre la bonne photo.',
      ] },
      { t: 'Mettre un deux-pièces en location : les trois jours qui comptent', paras: [
        'Vous possédez un appartement que vous louez depuis dix ans. Le locataire part le 30, le suivant arrive le 3. Entre les deux, on repeint une porte et l’on relève le compteur. C’est aussi la seule fenêtre où les murs sont nus, sans lit ni canapé. Prenez vingt minutes pour regarder autrement que d’un œil de peintre.',
        'Longez les plinthes de la chambre avec une lampe tenue à ras du sol. Ouvrez les placards, décollez le bas des rideaux s’ils restent. Louez-vous meublé ? Mettez le sommier debout, à la lumière de la fenêtre. La loi du 6 juillet 1989 vous demande de fournir un logement exempt de nuisibles. Constater l’état des lieux avec soin, **photos datées à l’appui**, évite plus tard une discussion sans fin sur l’origine de l’insecte.',
        'Si vous trouvez des traces, ne décalez pas l’arrivée de six semaines pour rien. Envoyez-les-nous, nous vous dirons si elles sont fraîches. Un traitement des punaises de lit dans un logement vide s’organise rapidement. Prévenez toutefois le nouveau locataire de la seconde visite, 10 à 15 jours après, et remettez-lui une copie de l’attestation avec les clés. La franchise coûte moins cher qu’un litige. La répartition des frais est expliquée dans notre article [location et copropriété : qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
      ] },
      { t: 'La maison en chantier : où dorment les meubles pendant les travaux', paras: [
        'On ouvre une cloison, on aménage le grenier, on refait l’isolation. Le mobilier des chambres part au garage ou dans un box loué. Six mois plus tard, tout revient dans des pièces fraîches. Entre-temps, votre matelas a côtoyé les affaires de quelqu’un d’autre, à quelques centimètres d’une paroi de tôle.',
        'Avant le départ, inspectez chaque lit et emballez-le dans une housse que vous fermez au ruban. Écrivez dessus la date et la pièce d’origine. Au retour, on procède à l’envers : housse ouverte dehors ou au garage, contrôle, **puis seulement la montée à l’étage**. Un meuble qui a voyagé sans protection se vérifie comme un achat d’occasion, même s’il vous appartient depuis toujours.',
        'Les travaux offrent aussi une occasion rare. Plinthes déposées, parquet nu, prises ouvertes : une présence ancienne se voit enfin. Si vos artisans vous signalent des grains noirs derrière un ancien lit, suspendez la pose du nouveau revêtement pour cette pièce seulement. Le traitement des punaises de lit se glisse entre deux corps de métier, et le second passage peut tomber pendant le séchage de la peinture, dans la chambre voisine.',
      ] },
      { t: 'Soirée pyjama : six duvets sur le tapis du salon', paras: [
        'Votre fille fête ses neuf ans. Cinq amies arrivent avec leur oreiller, leur duvet, leur doudou, et le salon devient un campement. Personne n’a envie de demander un certificat aux parents. Vous n’en avez pas besoin : un peu d’organisation suffit, et les enfants n’y voient que du jeu.',
        'Installez les couchages au sol, loin des chambres. Chaque invitée reçoit un grand cabas à son prénom, où ranger ses vêtements et son sac. Le matin, tout y retourne avant le petit déjeuner. Évitez le tas de manteaux et de duvets sur votre lit, vieux réflexe des soirs de fête. Une **invitation précise, « viens avec ton duvet »,** vaut mieux que le prêt de vos propres couvertures, qui repartiraient ensuite au placard sans lavage.',
        'Le lendemain, un coup d’aspirateur sur le tapis et sous les coussins du canapé. Le sac se vide dehors, fermé. C’est tout. Dans l’autre sens, quand votre enfant dort chez une amie, son duvet passe par la buanderie avant de regagner sa chambre. Si une maman vous appelle, gênée, pour parler de punaises, remerciez-la et regardez le lit de votre fille chaque semaine pendant un mois. La conversation sera sans doute plus pénible que la vérification.',
      ] },
      { t: 'Le bureau du télétravailleur, chambre d’appoint qui ne dit pas son nom', paras: [
        'Plus d’un tiers des logements cormeillais ont au moins cinq pièces. La cinquième est devenue un bureau, avec un ordinateur, une plante et un petit divan « au cas où ». On y travaille huit heures, on y fait une sieste de vingt minutes, un ami y dort le samedi. L’insecte s’accommode très bien de cette vie en pointillé.',
        'Le fauteuil mérite l’attention. Rembourré, tiède, occupé chaque jour, il ressemble à un lit assis. Passez une lampe sous l’assise, à la jonction du piètement, puis dans la couture arrière. Regardez aussi le dessous du plateau si vos bras vous démangent après une longue réunion. **Une piqûre reçue le jour, au bureau, reste compatible avec une punaise** dès lors que vous restez immobile longtemps, stores baissés.',
        'Pensez enfin au sac d’ordinateur, qui suit les déplacements professionnels. Il passe la nuit à l’hôtel et la journée contre votre divan. Accrochez-le au mur. En cas de signalement chez votre employeur, ne paniquez pas : informez-vous sur les gestes utiles dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail), inspectez votre siège, et prévenez-nous seulement si une trace apparaît chez vous.',
      ] },
      { t: 'Sur la pente, deux maisons, un seul mur', paras: [
        'Les rues du vieux bourg montent, et les maisons s’épaulent. Le premier étage de l’une correspond parfois au rez-de-chaussée de l’autre. Votre chambre touche donc une cuisine, une remise ou la chambre d’un voisin dont vous ne connaissez pas le plan. Quand un problème apparaît, cette géographie devient importante.',
        'Commencez par votre côté. Repérez les points où le mur commun est percé : ancien conduit, solive, saignée électrique. Si le lit s’y appuie, déplacez-le d’une vingtaine de centimètres sans changer de pièce. Allez ensuite sonner. Proposez au voisin de comparer vos plans sur un coin de table ; on découvre alors que **son placard donne exactement derrière votre oreiller**, et la discussion devient concrète.',
        'Deux maisons, deux propriétaires, deux devis : rien n’oblige à tout mutualiser. Il est en revanche sensé de choisir la même semaine. Nous pouvons inspecter les deux côtés du mur et ne traiter que celui qui le nécessite. Une fois les passages terminés, un joint soigné autour du conduit ou de la solive remplace avantageusement la rancune.',
      ] },
      { t: 'Une nuit à bord ou sous la tente, puis retour à la butte', paras: [
        'La marina a donné des envies de week-end sur l’eau, et le garage abrite déjà une tente et des matelas de mousse. Ces couchages vivent dans un coin sombre onze mois sur douze. On les prête, on les roule humides, on les ressort en juin sans les déplier avant le premier soir.',
        'Nous traitons les péniches habitées comme un logement ; pour un petit bateau de sortie, un premier contrôle est à votre portée. Dépliez les coussins de couchette, tâtez les fermetures à glissière, regardez les coutures à la lumière du jour. Faites de même pour les matelas de camping et les plaids, qui se lavent à 60 °C quand l’étiquette l’autorise. **Le bon moment est le retour**, pas la veille du départ suivant.',
        'Rangez ensuite ces affaires loin des chambres, dans des bacs fermés, avec la date du dernier usage. Un bac transparent se vérifie en passant. Si vous y voyez un jour une peau vide, ne l’ouvrez pas dans la maison : prenez une photo à travers le plastique et envoyez-la-nous. Nous vous dirons s’il s’agit d’une mue de punaise de lit ou de la dépouille d’un insecte de jardin, tombée là pendant l’hiver.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Cormeilles-en-Parisis : le parcours d’un bailleur, cas type',
    intro: 'Imaginons un propriétaire dont le deux-pièces, près de la gare, vient d’être quitté. En retirant le sommier, il trouve une ligne de points noirs. Le prochain locataire attend ses clés.',
    etapes: [
      { t: 'Constater', x: 'Photos du sommier, de la plinthe et du mur, avec la date. Le logement est refermé, rien ne descend à la cave.' },
      { t: 'Faire confirmer', x: 'Les images nous arrivent sur WhatsApp. Traces anciennes ou présence active ? Nous donnons notre avis et, si nécessaire, proposons une inspection.' },
      { t: 'Chiffrer', x: 'Deux pièces vides, un accès simple : le devis gratuit indique la méthode, les deux dates et le prix. Le propriétaire répond par retour de message.' },
      { t: 'Traiter une première fois', x: 'Sans meubles, la vapeur atteint chaque plinthe. Le froid s’occupe du sommier, que l’on garde. Le nouveau locataire est informé du calendrier.' },
      { t: 'Laisser éclore, puis revenir', x: 'Les œufs donnent des larves en 7 à 15 jours. Le retour, 10 à 15 jours après, les vise directement. Il est compris dans le forfait.' },
      { t: 'Remettre les documents', x: 'L’attestation rejoint le dossier de location. La garantie d’un an rassure les deux parties, et la première photo du sommier propre clôt l’échange.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Cormeilles-en-Parisis : six signes d’un travail sérieux',
    intro: 'Un devis se lit comme un contrat. Prenez un stylo et cochez ces points, que vous soyez propriétaire occupant, bailleur ou parent d’un étudiant.',
    criteres: [
      { t: 'Le chiffre est donné d’avance', x: 'Pas de « on verra sur place ». Studio et T1 commencent chez nous à **290 € TTC** ; pour les autres logements, le devis gratuit fixe la somme avant la visite.' },
      { t: 'Le retour a une date', x: 'Un second rendez-vous noté « si besoin » n’est pas un second rendez-vous. Le nôtre est prévu dès le départ et inclus dans le prix.' },
      { t: 'Le diagnostic précède la machine', x: 'Un exterminateur consciencieux regarde avant de brancher quoi que ce soit. Il doit pouvoir vous montrer une trace, un œuf ou une peau vide.' },
      { t: 'La formation est prouvée', x: 'Le Certibiocide n’est pas un argument commercial, c’est une obligation pour l’usage professionnel d’un insecticide. Faites-vous présenter le certificat.' },
      { t: 'Les consignes sont écrites', x: 'Une société de désinsectisation organisée vous envoie une liste claire : quoi laver, quoi laisser, quoi ne pas déplacer. Comparez avec notre [page de préparation](/blog/preparer-logement-traitement-punaises-de-lit).' },
      { t: 'La garantie se lit en une minute', x: 'Durée, pièces, démarche. La nôtre court pendant un an et s’accompagne d’une attestation, utile au propriétaire comme au locataire.' },
    ],
  },
  faq: [
    { q: 'Un matelas neuf peut-il arriver chez moi avec des punaises ?', a: 'C’est peu courant, mais possible si son emballage a été ouvert ou s’il a voyagé près de matelas repris. Vérifiez que le film plastique est intact à la livraison, puis contrôlez les coutures en déballant. En cas d’anomalie, photographiez tout de suite, signalez-la au vendeur et laissez le matelas hors de la chambre.' },
    { q: 'Mon box de stockage risque-t-il de contaminer mes meubles ?', a: 'Le risque existe si un lot voisin est infesté, mais il se réduit facilement. Emballez matelas et canapés dans des housses fermées, surélevez-les et évitez le contact avec les parois. À la sortie, inspectez chaque meuble avant qu’il n’entre chez vous. Les cartons vides, eux, ne reviennent pas dans les chambres.' },
    { q: 'Peut-on être piqué par des punaises dans un fauteuil de bureau ?', a: 'Oui, lorsqu’une punaise s’y est installée et que vous restez assis longtemps sans bouger. Les marques se trouvent alors sur l’arrière des cuisses, le bas du dos ou les avant-bras. Retournez le siège, éclairez les coutures et le piètement. Une photo d’un point noir ou d’un insecte permettra de trancher.' },
    { q: 'Le propriétaire peut-il faire visiter un logement en cours de traitement ?', a: 'Oui, entre les deux passages, à condition que les visiteurs ne s’assoient pas sur la literie et n’y déposent pas leurs affaires. Le plus simple reste d’attendre la fin du suivi. Si vous devez organiser une visite, prévenez les candidats, montrez le devis et limitez le tour à quelques minutes par pièce.' },
    { q: 'Faut-il interdire les soirées pyjama quand il y a des punaises à la maison ?', a: 'Oui, le temps du traitement des punaises de lit. N’accueillez pas d’enfants pour la nuit et n’envoyez pas le vôtre dormir ailleurs avec ses affaires habituelles. Les goûters et les visites de journée restent possibles dans le salon ou au jardin. Vous reprendrez les invitations après le second passage et quelques semaines sans nouvelle trace.' },
    { q: 'Que faire d’une urgence à Cormeilles un dimanche soir ?', a: 'Envoyez une photo au 07 68 07 72 19 et ne touchez plus à la literie. Une découverte tardive ne demande pas de quitter la maison ni de sortir les matelas. Dormez dans votre lit, écarté du mur, avec des draps lavés à 60 °C. Nous répondons 7j/7 et convenons d’un horaire, sans majoration.' },
  ],
}
export default plus
