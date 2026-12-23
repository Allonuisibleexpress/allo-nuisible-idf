import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91589',
  signes: {
    titre: 'Dans une maison de Savigny-sur-Orge, les punaises de lit laissent six signatures',
    intro: 'Une maison offre de la place, donc des angles morts. Avant de monter au grenier ou de vider le sous-sol, commencez par la chambre où quelqu’un se gratte. Les autres pièces viendront après, dans l’ordre où l’on y dort.',
    items: [
      'Vue de dessus, elle a la forme d’une goutte arrondie ; vue de profil, elle disparaît. Soulevez le tapis de lit sur le **Plateau** comme à Grand-Vaux : elle aime les bords, jamais le milieu.',
      'Une larve à jeun se confond avec le bois clair. Attendez qu’elle bouge, ou promenez un pinceau dans la rainure du cadre : elle en sortira, dérangée, pour filer vers l’ombre.',
      'Collés un à un ou par petits rangs, ils résistent à l’aspirateur. Dans une chambre sous les toits, cherchez-les là où le lambris rejoint la tête du lit.',
      'Elles dessinent un pointillé au bord du sommier, plus dense du côté où l’on pose la tête. Sur un cadre en pin, elles pénètrent et ne s’effacent plus au chiffon.',
      'Chez un couple, l’un peut être couvert de boutons et l’autre n’avoir rien. Ce n’est pas la preuve d’une allergie : les deux ont peut-être été piqués.',
      'Le jour où l’on découvre l’ensemble, la tentation est de tout sortir au jardin. Résistez. Fermez la porte de la chambre et prenez vos photos avant le moindre geste.',
    ],
  },
  chiffres: {
    titre: 'Savigny-sur-Orge vue par ses logements : dix chiffres pour situer le risque de punaises de lit',
    intro: 'Pas un seul hôtel, une maison pour un appartement, des propriétaires installés depuis deux décennies : ce portrait est l’inverse de celui d’une ville de passage. L’insecte y arrive autrement, par la famille, les amis et les objets.',
    lignes: [
      { i: 'Maisons', v: '8 833, soit 50,0 %', x: 'Tout juste la moitié du parc. Deux niveaux, un palier, parfois des combles : l’inspection suit l’escalier.' },
      { i: 'Appartements', v: '8 632, soit 48,9 %', x: 'Ils étaient 7 343 en 2012. La part des logements avec un voisin de palier progresse depuis dix ans.' },
      { i: 'Hôtels et résidences de tourisme', v: '0', x: 'Quand la famille vient de loin, elle dort chez vous. La chambre d’amis remplit le rôle que l’hôtel tient ailleurs.' },
      { i: 'Durée moyenne d’occupation des propriétaires', v: '20,2 ans', x: 'Le même lit, la même moquette, les mêmes habitudes : on regarde moins ce que l’on voit depuis vingt ans.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '8 107, soit 51,4 %', x: 'Un foyer sur deux environ. Ici, un changement de literie est un meilleur moment de contrôle qu’un déménagement.' },
      { i: 'Logements de cinq pièces ou plus', v: '5 211, soit 33,0 %', x: 'Un tiers des résidences principales : le nombre de chambres occupées, et non la surface, guide le devis.' },
      { i: 'Logements d’avant 1919', v: '307, soit 2,0 %', x: 'Une poignée de maisons anciennes, avec planchers de bois et greniers aménagés, qui demandent le plus de patience.' },
      { i: 'Logements de 1919 à 1945', v: '1 868, soit 12,2 %', x: 'L’époque des lotissements de coteau : parquets d’origine et cloisons ajoutées plus tard.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 900, soit 5,1 %', x: 'La peau réagit moins avec l’âge. Un drap clair renseigne mieux qu’une question sur les démangeaisons.' },
      { i: 'Couples avec enfants', v: '4 972, soit 31,6 % des ménages', x: 'Soirées pyjama, camps d’été, internat : les sacs des enfants voyagent davantage que ceux des parents.' },
    ],
    note: 'Toutes ces lignes viennent de l’Insee, recensement de 2023 et tourisme au 1er janvier 2026. Elles parlent de logements et d’habitants. Elles ne permettent pas d’affirmer qu’un quartier est plus touché qu’un autre, et nous ne le ferons pas.',
  },
  logements: {
    titre: 'Maison, barre ou grenier aménagé : le traitement des punaises de lit adapté à Savigny-sur-Orge',
    intro: 'Dans une ville où la maison et l’appartement font jeu égal, la première question n’est pas la surface mais le nombre de lits réellement utilisés. Six cas pour vous situer.',
    lignes: [
      { l: 'Pavillon du Plateau, trois chambres à l’étage', risque: 'Chambre parentale, palier moquetté, lit d’appoint', methode: '**Cryogénie** sur les lits, vapeur le long du palier', preparer: 'Condamner les pièces non touchées, noter les nuits de chacun' },
      { l: 'Chambre sous les combles aux Cherchefeuilles', risque: 'Lambris, sous-pente, coffre de rangement', methode: '**Vapeur sèche** sur les jonctions du bois, froid sur le couchage', preparer: 'Vider la sous-pente à portée de main du lit, pas au-delà' },
      { l: 'Appartement d’une barre de Grand-Vaux', risque: 'Tuyaux traversants, plinthes, chambre d’enfant', methode: 'Protocole **mixte**, étages au contact inspectés', preparer: 'Écrire au bailleur, garder la preuve de l’envoi' },
      { l: 'Résidence des Prés-Saint-Martin', risque: 'Placards d’origine, moquette tendue, radiateur', methode: 'Vapeur en périphérie, neige carbonique sur les tissus', preparer: 'Libérer le bas des placards, laisser les étagères hautes' },
      { l: 'Maison de bourg près de l’église Saint-Martin', risque: 'Marches creuses, plancher à larges lames', methode: 'Chaleur sèche appliquée lentement, lit démonté', preparer: 'Enlever les tapis, les garder roulés dans la chambre' },
      { l: 'Maison où l’on garde des enfants en journée', risque: 'Lits parapluies, matelas de sieste, couvertures', methode: 'Froid et vapeur seulement, hors des heures d’accueil', preparer: 'Une housse lavable et un sac fermé par enfant' },
    ],
    fin: 'Une maison de six pièces dont une seule est atteinte ne se paie pas comme une maison entière. Dites-nous combien de lits ont servi ce mois-ci ; le devis gratuit part de là. Notre page [tarifs](/tarifs/punaises-de-lit) donne la logique du calcul.',
  },
  guide: {
    titre: 'Une maison habitée longtemps : le guide savinien pour tenir les punaises de lit dehors',
    intro: 'Huit pièces, huit histoires possibles. Elles concernent les pavillons du coteau autant que les immeubles des années 1960, avec leurs invités, leurs adolescents et leurs grands-parents.',
    blocs: [
      {
        t: 'Sans hôtel en ville, c’est votre canapé qui reçoit',
        paras: [
          'L’Insee ne recense aucun hôtel à Savigny-sur-Orge. Un cousin de passage, une amie entre deux trains, des grands-parents à Noël : tous dorment chez l’habitant. C’est une belle tradition, et cela fait de la chambre d’amis la seule pièce de la maison où se succèdent des bagages venus de partout.',
          'Accueillez sans soupçonner. Un petit banc ou une chaise solide près de la porte, avec un sourire : « Pose ton sac là, le tapis est fragile. » Le bagage reste loin du lit et personne ne se sent examiné. Mettez aussi une housse de matelas **unie et claire**, bien tendue. Le matin du départ, quand vous défaites les draps, elle vous dit en dix secondes si la nuit a laissé des points.',
          'Entre deux visites, évitez le piège de la pièce oubliée. Un lit qui sert quatre fois par an peut abriter un insecte venu en août et découvert en décembre, car un adulte supporte plusieurs mois sans repas. Inscrivez un contrôle au changement d’heure, deux fois l’an, en même temps que les horloges. Soulevez le matelas, regardez les pieds du lit, passez la main sous le bord du sommier. C’est tout, et c’est assez.',
        ],
      },
      {
        t: 'Le grenier devenu chambre d’ado : lambris, sous-pente et porte fermée',
        paras: [
          'On y monte par un escalier raide, on y vit entre des affiches et des vêtements en tas, et les parents frappent avant d’entrer. Une chambre sous les toits possède tout ce qu’il faut pour qu’un problème passe inaperçu : du bois partout, un lit collé à la pente, un occupant qui ne se plaint pas.',
          'Proposez un marché honnête. Deux fois par trimestre, le lit est tiré, le lambris inspecté sur la longueur du matelas, et le reste du désordre demeure la propriété de l’intéressé. Montrez-lui l’image d’une punaise ; à cet âge, on préfère savoir. Dites-lui aussi qu’il peut parler d’une piqûre **sans déclencher un grand ménage punitif**. Cette phrase-là vous fera gagner des semaines.',
          'Le coffre de la sous-pente demande un geste de plus. Il contient des couettes d’hiver, des déguisements, des sacs de sport. S’il se trouve à la hauteur du lit, videz-le une fois par an, essuyez les angles et rangez les textiles dans des housses transparentes. Une colonie ne s’y nourrit pas, mais elle peut s’y replier après un dérangement. Pour savoir reconnaître ses points noirs, voyez [les taches sur les draps](/blog/taches-noires-draps-punaises-de-lit).',
        ],
      },
      {
        t: 'Garder des enfants chez soi : la sieste de cinq petits voisins',
        paras: [
          'Quand on accueille des tout-petits à la maison, chaque lit parapluie voit passer un doudou, une gigoteuse et une histoire familiale. L’hygiène est déjà réglée au millimètre. Il ne manque que deux habitudes, qui ne prennent pas une minute de plus.',
          'La première : **un couchage par enfant**, jamais échangé, avec un drap marqué à son prénom et lavé à 60 °C chaque semaine. La seconde : un crochet par famille pour les manteaux et les sacs, espacé du suivant d’une largeur de main. Le lit parapluie se plie et se déplie sans cesse ; profitez de ce mouvement pour regarder les coutures du fond et le tissu autour des charnières.',
          'Si vous découvrez une trace, prévenez les parents le soir même, par un message identique pour tous. Dites ce que vous avez vu, ce que vous faites et quand une société de désinsectisation intervient. Les familles pardonnent un insecte ; elles pardonnent moins un silence. De notre côté, nous venons en dehors des heures d’accueil, y compris le samedi, et nous n’employons que le froid et la vapeur dans une pièce où dorment des enfants. Le principe de la [cryogénie](/services/cryogenie-punaises-de-lit) peut se lire avec les parents.',
        ],
      },
      {
        t: 'Acheter une maison à Savigny : trois questions avant le compromis',
        paras: [
          'Le vendeur est là depuis longtemps, le parquet brille, le jardin fait le reste. Personne ne pose la question qui gêne. Osez-la pourtant, au moment où l’on parle du toit et de la chaudière : la maison a-t-elle déjà été traitée contre des punaises, dans quelles pièces, et existe-t-il une attestation ? Une réponse nette, même affirmative, vaut mieux qu’un rire étonné.',
          'Pendant la visite, vous ne pouvez pas retourner le lit d’autrui. Vous pouvez en revanche regarder ce qui restera après son départ. Les plinthes derrière la tête de lit, le bord de la moquette, l’intérieur d’un placard mural : ces surfaces racontent la chambre sans que l’on touche à rien. Avant la visite, relisez [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit). Demandez aussi **quels meubles seront laissés**. Une literie abandonnée « pour vous rendre service » n’en rend aucun.',
          'Entre la remise des clés et votre arrivée, la maison est vide, propre, lumineuse. Offrez-vous une heure d’inspection. S’il y a un doute, c’est le moment idéal : pas de rideaux, pas de cartons, toutes les plinthes à nu. Un traitement des punaises de lit réalisé dans ces conditions est plus simple pour tout le monde, et vos propres matelas n’entreront que dans une maison contrôlée.',
        ],
      },
      {
        t: 'Un voisin absent, un étage muet : le cas de Clair Village et de Grand-Vaux',
        paras: [
          'Vous avez prévenu le bailleur, le palier est d’accord, et une porte reste close. Vacances, hospitalisation, appartement en attente d’un nouveau locataire : l’absence complique tout, car un logement sans dormeur peut pousser les insectes affamés vers la respiration la plus proche. La vôtre, en l’occurrence.',
          'N’essayez pas d’entrer en contact par des moyens détournés. Le gardien ou le bailleur dispose des coordonnées ; à lui de joindre l’occupant et d’obtenir une date. De votre côté, écrivez noir sur blanc ce que vous avez constaté : « logement du dessous fermé depuis tel mois, piqûres depuis telle semaine ». Cette chronologie **oblige à poser la bonne question** sans accuser personne.',
          'En attendant l’ouverture, nous pouvons déjà travailler chez vous et surveiller les points de passage : arrivée du chauffage, tableau électrique, jonction de la plinthe et du mur commun. Le traitement des punaises de lit démarre donc sans lui, et le contrôle du logement manquant s’ajoute dès qu’il devient accessible. Ce n’est pas la situation la plus confortable, elle se gère. L’essentiel est que quelqu’un tienne la liste à jour jusqu’à la dernière porte.',
        ],
      },
      {
        t: 'L’interne du vendredi soir : un sac, cinq nuits ailleurs',
        paras: [
          'Il quitte la maison le lundi avec un sac plein, revient le vendredi avec le même sac, un peu plus lourd et nettement moins plié. Entre les deux, il a dormi dans un dortoir ou une chambre partagée, posé ses affaires sous un lit qui n’est pas le sien, prêté un pull, emprunté un duvet.',
          'Installez un point d’arrivée au rez-de-chaussée. Le sac s’y vide debout, devant la machine, avant le goûter et surtout avant l’étage. Tout ce qui est en coton part à 60 °C ; les chaussures restent en bas ; le duvet, s’il appartient à l’établissement, n’entre pas dans la maison. Achetez deux sacs identiques plutôt qu’un seul : pendant que l’un voyage, l’autre est vide, retourné, **suspendu à l’air et visible**.',
          'Un mot à l’équipe de l’internat n’a rien d’excessif si votre enfant revient piqué deux vendredis de suite. Donnez les dates, joignez une photo, demandez si d’autres familles ont signalé la même chose. Puis regardez son lit à la maison, honnêtement, car l’insecte peut aussi avoir fait le trajet dans l’autre sens. Notre article [comment savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit) vous donnera la méthode.',
        ],
      },
      {
        t: 'Deux lits jumeaux et une aide à domicile : qui verra le premier point noir ?',
        paras: [
          'Dans un pavillon où l’on vieillit à deux, les lits ont été séparés pour mieux dormir. L’un est touché, l’autre pas encore. Ni l’un ni l’autre ne le remarque, car la vue baisse et les boutons ne viennent pas. La personne qui change les draps, elle, passe chaque semaine les mains exactement là où l’insecte se cache.',
          'Donnez-lui les moyens de parler. Une photo de référence dans le tiroir de la cuisine, un numéro à appeler, l’assurance qu’elle ne sera ni soupçonnée ni remplacée. Proposez-lui de poser son manteau et son sac à la patère de l’entrée, comme n’importe quel visiteur. Cette courtoisie **protège les deux maisons**, celle où elle travaille et celle où elle rentre.',
          'Pour l’intervention, inutile de bouleverser les repères de vos parents. Nous indiquons à l’avance ce qu’il faut dégager, et nous nous occupons du lit. Signalez une oxygénothérapie, un lit électrique, une chute récente : ces informations modifient notre organisation et parfois notre méthode. Un traitement des punaises de lit reste une petite épreuve à cet âge : prévoyez la présence d’un proche pendant la première visite, puis un second regard à deux semaines. Vous dormirez mieux, vous aussi.',
        ],
      },
      {
        t: 'Changer de literie après vingt ans : le bon ordre pour ne rien rapporter',
        paras: [
          'Un matelas neuf est livré, l’ancien repart dans le même camion. Pratique, à un détail près : les deux se croisent dans l’escalier. Avant la livraison, inspectez l’ancien. S’il est sain, tout va bien. S’il porte des traces, **annulez l’échange** et parlez-en, car un lit neuf posé dans une chambre infestée risque d’être colonisé à son tour.',
          'Vérifiez ensuite le camion par ses emballages. Un matelas neuf doit arriver sous un film intact, sans déchirure ni ruban recollé. Déballez-le dans la chambre, sommier aspiré et retourné au préalable, puis gardez l’étiquette et la date. Pour un sommier conservé, passez en revue les lattes et leurs embouts : c’est lui, plus que le matelas, qui héberge les vieilles colonies.',
          'Une housse intégrale achetée le même jour a du sens. Elle ne repousse pas l’insecte, elle supprime ses cachettes préférées et rend la surface lisible. Prenez un modèle dont la fermeture se bloque, fait pour enfermer et non pour décorer. Nous expliquons comment la choisir, et ce qu’elle ne sait pas faire, dans notre page sur [la housse anti-punaises](/blog/housse-anti-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un pavillon de Savigny-sur-Orge : un exemple type en six temps',
    intro: 'Imaginons une maison du Plateau, trois chambres à l’étage et un convertible au salon. L’aînée rentre d’internat le vendredi ; ce sont ses draps qui ont parlé.',
    etapes: [
      { t: 'Vendredi : on regarde avant de laver', x: 'La mère voit des points sombres près de l’oreiller. Elle photographie le drap avant la machine, puis le sommier, et nous écrit au 07 68 07 72 19.' },
      { t: 'Samedi : on compte les lits', x: 'Quatre couchages, dont deux utilisés chaque nuit. Le devis gratuit précise les pièces, la méthode et le prix. Aucun déplacement n’est encore engagé.' },
      { t: 'Dans la semaine : on prépare une chambre, pas la maison', x: 'La literie passe à 60 °C, le sac de l’interne reste en bas, les portes de l’étage sont fermées. Personne ne descend dormir au salon.' },
      { t: 'Le rendez-vous : on vérifie tout, on traite juste', x: 'Les trois chambres et le convertible sont inspectés. Deux pièces reçoivent le froid et la vapeur ; les autres sont simplement notées comme saines.' },
      { t: 'Dix à quinze jours : on observe', x: 'L’aînée reprend sa chambre le week-end, avec un sac propre. Un drap clair sur chaque lit permet de lire la moindre trace nouvelle.' },
      { t: 'Le second passage : on referme le dossier', x: 'Les larves nées entre-temps sont traitées. L’attestation rejoint les papiers de la maison ; la garantie couvre les pièces traitées pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Savigny-sur-Orge : six vérifications avant de confier sa maison à une entreprise contre les punaises de lit',
    intro: 'Un propriétaire commande seul et paie seul. Raison de plus pour prendre cinq minutes avant de signer, même quand la fatigue pousse à dire oui au premier numéro composé.',
    criteres: [
      { t: 'Compte-t-elle vos chambres ou vos mètres carrés ?', x: 'Le bon devis part des lits occupés. Facturer toute une maison pour une seule chambre atteinte doit s’expliquer par écrit.' },
      { t: 'Inspecte-t-elle les pièces saines ?', x: 'Constater qu’une chambre n’a rien fait partie du travail. Demandez que ce constat figure dans le compte rendu.' },
      { t: 'Annonce-t-elle son prix à distance ?', x: 'Avec des photos et le nombre de lits, c’est faisable. Pour un studio, nous partons de **290 € TTC**, deux passages compris ; une maison reçoit un devis détaillé.' },
      { t: 'Qui tient le pulvérisateur ?', x: 'S’il faut un insecticide, seul un technicien **Certibiocide** peut l’appliquer. Le certificat est nominatif, il se demande sans gêne.' },
      { t: 'Que vous interdit-elle ?', x: 'Un exterminateur consciencieux vous dit aussi quoi ne pas faire : déplacer, vaporiser, jeter. Une absence totale de consigne n’est pas une bonne nouvelle.' },
      { t: 'Que reste-t-il dans un an ?', x: 'Une garantie écrite, une attestation, un interlocuteur joignable le week-end au même tarif. Glissez le tout dans le dossier de la maison, à portée de main en cas d’urgence.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles vivre dans un grenier ou des combles ?', a: 'Elles s’y maintiennent surtout si quelqu’un y dort. Un grenier de rangement n’a pas de repas à leur offrir, mais il peut abriter quelque temps des insectes cachés dans un matelas ou un tapis stocké. Inspectez tout textile avant de le redescendre. Si les combles servent de chambre, le lambris et la sous-pente se contrôlent comme le lit.' },
    { q: 'Faut-il signaler d’anciennes punaises de lit quand on vend sa maison ?', a: 'La transparence est la meilleure protection. Indiquez la date du traitement et remettez l’attestation à l’acheteur : un problème réglé et documenté inquiète moins qu’une découverte après l’installation. Si l’infestation est encore active, faites traiter avant la remise des clés. Pour vos obligations exactes, interrogez votre notaire, qui connaît le dossier de vente.' },
    { q: 'Une assistante maternelle peut-elle continuer à accueillir des enfants pendant un traitement ?', a: 'Parlez-en d’abord aux parents et au service qui suit votre agrément, puis organisez la visite hors des heures d’accueil. Dans les pièces où dorment les petits, nous privilégions la cryogénie et la vapeur. Chaque enfant garde un couchage personnel, un drap lavé à 60 °C et un sac fermé jusqu’au second passage.' },
    { q: 'Une moquette d’escalier peut-elle contenir des punaises de lit ?', a: 'Oui, dans le pli entre la marche et la contremarche, surtout si l’escalier dessert plusieurs chambres. Ce n’est jamais le premier endroit colonisé, plutôt une halte. Aspirez ce pli avec un embout fin, videz le contenu dehors dans un sac fermé, et signalez-nous la présence de moquette : le technicien l’inclura dans l’inspection.' },
    { q: 'Doit-on traiter le jardin, la terrasse ou l’abri ?', a: 'Non. La punaise de lit vit à proximité immédiate des personnes endormies, pas dans la pelouse ni dans les haies. Les punaises vertes ou brunes que l’on voit sur les plantes sont d’autres espèces, qui ne piquent pas l’homme pour se nourrir. Contrôlez seulement les coussins, transats et matelas rangés dans l’abri avant de les rentrer.' },
    { q: 'Que faire si les parents sont piqués mais pas les enfants ?', a: 'Inspectez tout de même les deux chambres. Certaines personnes réagissent aux piqûres, d’autres pas, et l’absence de bouton ne prouve pas l’absence d’insecte. Commencez par votre lit, puis soulevez les matelas des enfants et regardez les angles. Si seule votre chambre présente des traces, gardez les portes fermées et laissez chacun à sa place.' },
  ],
}
export default plus
