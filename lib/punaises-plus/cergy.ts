import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95127',
  signes: {
    titre: 'Punaises de lit à Cergy : les indices, de la chambre étudiante à la ferme du village',
    intro: 'Une chambre meublée se fouille en dix minutes, une maison de Cergy-le-Haut en une soirée. L’ordre ne change pas : le matelas, le cadre, puis tout ce qui touche le mur à moins d’un bras du lit.',
    items: [
      'Ovale, aplatie, 5 à 7 mm, elle file vers l’ombre dès qu’on allume. En **résidence étudiante**, glissez la lampe entre le matelas et le panneau fixé au mur : c’est son premier refuge.',
      'Leur taille va de 1,5 à 4,5 mm, et leur corps laisse voir le sang avalé. Cherchez-les dans les coutures d’un futon ou sous la fermeture éclair d’une housse de couette.',
      'Des perles d’un millimètre, collées une à une. Sur un lit en kit, elles se cachent dans les trous borgnes et sous les pastilles autocollantes qui masquent les vis.',
      'Le cahier posé sur la table de nuit porte des points noirs sur la tranche ? Regardez aussi l’angle du bureau, surtout quand il touche le lit.',
      'Des boutons au réveil, sur les bras ou la nuque. Après une journée aux **étangs**, d’autres insectes peuvent en être l’auteur : seul un indice trouvé dans la chambre tranche.',
      'Œufs, peaux vides et adultes serrés dans la même fente. Dans une maison de **Cergy-Village**, l’assemblage d’une poutre basse peut jouer ce rôle. Une photo, et on ne touche plus à rien.',
    ],
  },
  chiffres: {
    titre: 'Cergy en chiffres : ce que le logement dit de l’exposition aux punaises de lit',
    intro: 'Une ville jeune, locataire et mobile : le portrait que dresse l’Insee explique pourquoi une literie y change vite de propriétaire ou d’adresse. Dix valeurs, et ce qu’elles changent pour vous.',
    lignes: [
      { i: 'Habitants de 15 à 24 ans', v: '12 739, soit 18,0 %', x: 'L’âge des chambres meublées, des sacs posés par terre et des nuits chez les autres. L’âge aussi où l’on demande de l’aide un peu tard.' },
      { i: 'Emménagés depuis moins de deux ans', v: '4 726 ménages, soit 16,3 %', x: 'Chaque rentrée fait tourner les clés. L’état des lieux est l’instant idéal pour lever un matelas devant témoin.' },
      { i: 'Locataires', v: '19 200 ménages, soit 66,2 %', x: 'Ils étaient 14 236 en 2012. Deux foyers sur trois ont donc un interlocuteur à prévenir avant de commander quoi que ce soit.' },
      { i: 'Durée moyenne d’occupation des locataires', v: '8,3 ans', x: 'À comparer aux 15,2 ans des propriétaires. Le mobilier circule plus vite, et les souvenirs du précédent occupant s’effacent.' },
      { i: 'Logements d’une pièce', v: '4 848, soit 16,7 %', x: 'Une seule pièce signifie un seul chantier, mais aussi un frigo, un bureau et des vêtements à protéger au milieu.' },
      { i: 'Construits entre 1971 et 1990', v: '13 652, soit 48,4 %', x: 'La ville nouvelle, presque d’un bloc. Des immeubles jumeaux, où un passage de gaine se retrouve au même endroit d’un étage à l’autre.' },
      { i: 'Construits avant 1919', v: '351, soit 1,2 %', x: 'Le village et ses fermes. Peu de logements, mais du bois partout : la vapeur y remplace les autres outils.' },
      { i: 'Hôtels au 1er janvier 2026', v: '10 établissements, 870 chambres', x: 'Séminaires, stages et visites de famille y laissent défiler les valises. Contrôler entre deux clients devient un métier.' },
      { i: 'Logements vacants', v: '2 610, contre 1 707 en 2012', x: 'Vide ne veut pas dire sain : une punaise adulte peut attendre le prochain occupant pendant des mois, sans bouger de sa fente.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 520 places de lit', x: 'On y pose ses affaires pour des semaines. Plus le séjour dure, plus l’occupant doit savoir qui prévenir.' },
    ],
    note: 'Sources : recensement 2023 et parc d’hébergement au 1er janvier 2026, publiés par l’Insee. Rien, dans ces tableaux, ne compte des insectes : ils décrivent l’âge des murs et le rythme des arrivées. Les données sanitaires nationales sont rassemblées dans notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'À chaque logement de Cergy son traitement des punaises de lit',
    intro: 'Le tableau suit le RER A, puis descend vers l’Oise. Trouvez le décor le plus proche du vôtre : la dernière colonne contient ce que vous pouvez faire ce soir, sans matériel.',
    lignes: [
      { l: 'Chambre meublée en résidence étudiante', risque: 'Panneau mural, tiroir sous le lit, sac à dos', methode: '**Neige carbonique**, sans odeur sur les cours et l’ordinateur', preparer: 'Prévenir le gestionnaire et suspendre le sac' },
      { l: 'Colocation à Saint-Christophe', risque: 'Une chambre touchée, un canapé partagé', methode: 'Froid et vapeur dans la chambre, salon contrôlé à fond', preparer: 'Réunir tout le monde cinq minutes, garder chacun son lit' },
      { l: 'Appartement sur dalle au Grand Centre', risque: 'Placards encastrés, gaine palière, cloison légère', methode: 'Protocole **mixte** quand la colonie est ancienne', preparer: 'Dégager le bas des placards et la trappe technique' },
      { l: 'Maison de ville en bande à Saint-Christophe', risque: 'Mur mitoyen, chambre sous le toit', methode: '**Vapeur sèche** aux jonctions, froid sur la literie', preparer: 'Interroger le voisin dont la chambre touche la vôtre' },
      { l: 'Ferme restaurée du village', risque: 'Poutre basse, plancher, volet intérieur', methode: 'Vapeur appliquée lentement, jamais de jet d’eau', preparer: 'Retirer ce qui est suspendu aux poutres' },
      { l: 'Appartement du port loué en meublé', risque: 'Convertible, linge fourni, valises des clients', methode: '**Cryogénie** entre deux séjours', preparer: 'Isoler le linge propre du linge rendu' },
    ],
    fin: 'Un logement hors cadre, un duplex, une chambre chez l’habitant ? Envoyez la photo du lit et le nombre de couchages, le devis est gratuit. Pour comprendre la technique la plus demandée en petite surface, lisez notre page sur la [cryogénie](/services/cryogenie-punaises-de-lit).',
  },
  guide: {
    titre: 'Cergy, ville de passage : le guide pour vivre, étudier et recevoir sans punaises de lit',
    intro: 'De la rentrée universitaire au retour de stage, huit moments où une punaise peut changer d’adresse. Pour chacun, le geste qui compte et celui que l’on peut oublier.',
    blocs: [
      { t: 'Septembre, une clé, une chambre meublée : l’inspection avant la guirlande lumineuse', paras: [
        'La tentation est grande de tout déballer pour se sentir chez soi avant le premier cours. Attendez une demi-heure. Une chambre de résidence contient un lit, un bureau, une étagère et une penderie ; tout ce qui peut cacher un insecte se vérifie donc sans aide, avec la lampe du téléphone.',
        'Redressez le matelas contre le mur opposé. Regardez son dessous, puis les lattes, puis la rainure du panneau contre lequel reposera votre oreiller. Ouvrez le tiroir du sommier jusqu’à la butée et retirez-le si le rail le permet. Terminez par l’arrière du bureau, qui sert parfois de tête de lit dans ces plans trop bien pensés.',
        'Une tache, une peau vide ? Photographiez avec la date et envoyez l’image au gestionnaire **avant** d’avoir vidé votre valise. Vous n’êtes responsable de rien, et la demande est plus simple quand vos affaires sont encore dans l’entrée. Si tout est propre, gardez vos photos quand même : dans dix mois, au départ, elles raconteront l’arrivée. Et si le doute vient plus tard, la page [comment savoir si on a des punaises de lit](/blog/comment-savoir-si-on-a-des-punaises-de-lit) reprend la fouille pas à pas.',
      ] },
      { t: 'Un dimanche soir, votre fille appelle : aider à distance', paras: [
        '« Maman, j’ai des boutons et j’ai trouvé un truc. » Vous êtes à trois heures de route, elle a un partiel mardi. La première aide consiste à ne pas lui dire de rentrer. Son lit deviendrait vide, l’insecte attendrait, et son sac ferait le trajet jusqu’à votre canapé.',
        'Demandez-lui une photo nette, avec une pièce de monnaie à côté pour l’échelle. Faites-lui ensuite éloigner le lit du mur, ne serait-ce que d’une largeur de main, et glisser la couette sous le matelas pour qu’elle ne touche plus le sol. Le linge sale va dans un sac noué. Voilà pour ce soir ; elle peut dormir et réviser.',
        'Le lundi, un message au gestionnaire ou au propriétaire, avec la photo. Le locataire n’a pas à porter seul la dépense : la loi du **6 juillet 1989** oblige le bailleur à fournir un logement exempt de nuisibles, et le 0806 706 806 renseigne ceux qui se heurtent à un refus. Vous pouvez aussi nous transférer l’image : nous dirons ce que l’on y voit et ce que coûterait l’intervention.',
      ] },
      { t: 'Le colocataire de février remplace celui de septembre', paras: [
        'Dans un appartement partagé, les baux ne finissent jamais ensemble. Une chambre se libère en plein hiver, le suivant arrive trois jours après avec son matelas roulé sous le bras. Entre les deux, personne ne regarde, parce que la chambre n’appartient déjà plus à l’un et pas encore à l’autre.',
        'Faites de ces trois jours un rendez-vous. La pièce est vide, la lumière entre, c’est la seule fois de l’année où l’on voit les quatre plinthes. Une personne éclaire, une autre passe une carte dans les fentes. Ouvrez la penderie, regardez les charnières. S’il reste un sommier du bailleur, retournez-le.',
        'Posez une question au partant, sans détour : a-t-il eu des boutons, a-t-il acheté une bombe ? Un « oui » gêné vaut mieux qu’un silence découvert en avril. Et demandez au nouveau venu d’où viennent ses meubles. Cela n’a rien d’un interrogatoire : dans un logement où l’on partage la salle de bains et le canapé, on partage aussi les conséquences. Terminez par une photo de groupe des quatre lits, un par chambre, rangée dans la conversation commune ; elle servira de point de comparaison au prochain départ.',
      ] },
      { t: 'Ville nouvelle, murs jumeaux : lire un immeuble de Cergy', paras: [
        'Près de la moitié des résidences principales de Cergy, **48,4 %** exactement, datent de 1971 à 1990. Ces immeubles ont des qualités : des plans réguliers, des placards intégrés, des colonnes techniques bien rangées. Pour qui cherche une punaise, cette régularité est une carte. Ce que l’on trouve derrière la trappe du troisième existe aussi derrière celle du quatrième.',
        'Les placards encastrés méritent une attention particulière. Leur fond est une simple plaque, posée contre le mur de la chambre voisine, et leur socle forme une boîte creuse que l’on n’ouvre jamais. Si votre lit s’appuie contre ce placard, retirez les chaussures, puis éclairez le joint entre le socle et le sol.',
        'Quand deux appartements superposés se plaignent, le syndic ou le bailleur gagne à programmer une visite commune. Le gros œuvre en béton n’est pas une passoire : l’insecte franchit les trous percés pour un tube ou un câble, pas la dalle. Cela permet de **cibler** le contrôle plutôt que de mobiliser tout l’escalier. Le comportement d’une colonie qui résiste est expliqué dans [pourquoi les punaises reviennent](/blog/punaises-de-lit-reviennent-apres-traitement).',
      ] },
      { t: 'Six mois d’échange à l’étranger, une valise et quatre auberges', paras: [
        'Un semestre à l’étranger se termine rarement par un vol direct. Il y a eu la chambre louée sur place, deux auberges, le canapé d’un ami, puis le train du retour. Les voyages et l’hébergement partagé figurent parmi les facteurs de risque retenus par l’Anses. Inutile de s’en priver pour autant ; il suffit de soigner l’arrivée.',
        'Prévenez vos parents ou vos colocataires que la valise restera une soirée dans la salle de bains. Tout le textile lavable passe à 60 °C, même ce qui n’a pas été porté. Pour le reste, une veste, un sac de couchage fragile, un carnet relié, le congélateur à −20 °C fait l’affaire pendant 72 heures au moins, à condition que l’objet y entre sans être tassé.',
        'La valise se contrôle vide : fermetures, doublure, logement de la poignée télescopique. Un sac à dos de randonnée demande plus de temps à cause de ses sangles. Ensuite, **surveillez un mois**, en regardant le matelas chaque dimanche plutôt qu’en fouillant toute la chambre chaque soir. C’est environ la durée du passage de l’œuf à l’adulte dans une chambre chauffée entre 21 et 27 °C. Un article entier est consacré au tri du [linge et des vêtements](/blog/traiter-vetements-punaises-de-lit).',
      ] },
      { t: 'Gérer une chambre d’hôtel ou un meublé dans la boucle de l’Oise', paras: [
        'Avec dix hôtels et une résidence de tourisme, Cergy fait dormir des cadres en formation, des équipes sportives et des familles venues voir un enfant étudiant. La clientèle se renouvelle, la chambre reste. Celui qui l’exploite a tout intérêt à en connaître chaque vis.',
        'Tenez une fiche par chambre, une seule page : état du sommier, date du dernier contrôle, nom de la personne qui l’a fait. Le jour où un client écrit qu’il a été piqué, vous savez en trois minutes si la remarque est plausible et quelles chambres sont voisines. Ajoutez-y le parcours du linge : un drap sale qui traverse le couloir dans un chariot ouvert annule une partie de vos efforts. Cette fiche vaut aussi pour un particulier qui loue son deux-pièces de Port-Cergy.',
        'Évitez deux réflexes coûteux. Le premier : reloger le client en emportant ses bagages sur le lit d’en face. Le second : pulvériser un produit de supermarché avant de nous appeler, ce qui éparpille les insectes et complique la lecture. La neige carbonique traite la literie sans la mouiller, et l’attestation remise à la fin se joint à votre dossier. Pour une location de courte durée, voyez [notre article dédié](/blog/punaises-de-lit-airbnb-location-courte-duree) ; pour un suivi régulier, la page [professionnels](/professionnels).',
      ] },
      { t: 'Cergy-le-Haut, premier vrai logement : équiper trois chambres sans se tromper', paras: [
        'On quitte un deux-pièces, on arrive sur le plateau avec une chambre par enfant, et il manque soudain deux lits, une armoire et un bureau. Le budget pousse vers l’occasion. Il n’y a pas de raison de s’interdire le bois massif, le métal ou le plastique, qui se regardent sous toutes les faces.',
        'Rangez les objets en trois familles. Ce qui se lave à chaud entre tout de suite, du tambour à l’armoire. Ce qui se démonte, étagères et lits à barreaux, passe par une inspection sur le balcon ou dans le garage. Ce qui est rembourré sans housse amovible, fauteuil, banquette, tête de lit piquée, reste chez le vendeur, quel que soit le prix.',
        'Ne montez pas tout le même week-end. Commencez par la chambre la plus proche de l’entrée, dormez-y quelques nuits, passez à la suivante. Si un problème apparaît, vous saurez de quel meuble il vient, et le **traitement des punaises de lit** se limitera à une pièce. Gardez les factures et les messages de vente : ils aident à remonter à l’origine, ce qui évite de soupçonner à tort la nounou ou les cousins.',
      ] },
      { t: 'Cergy-Village : une chambre sous une poutre centenaire', paras: [
        'Autour de l’église, les anciennes fermes ont des murs épais, des niveaux décalés et des plafonds où l’on se cogne. L’Insee ne recense que **351** résidences principales d’avant 1919 dans la commune : une exception de pierre au milieu du béton. Leur charme tient au bois apparent, et c’est lui qu’il faut apprendre à regarder.',
        'Une poutre qui sèche se fend dans le sens de la longueur. La fente est profonde, tiède, à un mètre au-dessus du lit en mezzanine ou sous un rampant. L’insecte peut y monter, même s’il préfère de loin la proximité immédiate du matelas. Commencez donc par le lit, comme partout, et ne cherchez dans la charpente que si des taches apparaissent sur le bois ou juste en dessous.',
        'Évitez de colmater, de cirer ou de vernir dans l’urgence. Un produit de finition appliqué sur une fissure habitée emprisonne ce que la vapeur aurait pu atteindre. Les volets intérieurs, les niches et les banquettes maçonnées demandent la même patience : on ouvre, on éclaire, on photographie. Dites-nous aussi si le plancher est chauffant ou si une partie du bois est déjà fragilisée, afin que le geste soit adapté. Une technique sans insecticide reste possible dans ce décor ; notre article sur le [traitement sans insecticide](/blog/punaises-de-lit-sans-insecticide) en pose les limites honnêtement.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Le traitement des punaises de lit à Cergy, semaine après semaine : l’exemple d’une étudiante',
    intro: 'Situation type : un T1 meublé de vingt mètres carrés, un lit, un canapé d’une place, des examens dans trois semaines.',
    etapes: [
      { t: 'Jour de la photo', x: 'L’image arrive sur WhatsApp. Nous disons s’il s’agit bien d’une punaise de lit et demandons l’étage, le mobilier fourni, le nom du payeur.' },
      { t: 'Accord écrit', x: 'Pour un T1, le prix démarre à **290 € TTC**, les deux passages sont compris. Le devis peut être rédigé directement au nom du bailleur.' },
      { t: 'Mise en ordre', x: 'Cours et ordinateur sur le bureau, linge propre en sac noué, sol libre autour du lit. Rien ne sort de la chambre.' },
      { t: 'Premier passage', x: 'Froid sur le matelas, le sommier et le siège ; vapeur le long des plinthes et du panneau mural. Un créneau en soirée ou le week-end ne coûte pas plus cher.' },
      { t: 'Entre les deux dates', x: 'Révisions dans la chambre, sommeil dans son lit. Les œufs éclosent en 7 à 15 jours, d’où l’écart de 10 à 15 jours avant notre retour.' },
      { t: 'Second passage, puis tranquillité', x: 'Contrôle, traitement des larves apparues, remise de l’attestation. La garantie d’un an survit aux examens et couvre la pièce traitée.' },
    ],
  },
  choisir: {
    titre: 'Entreprise anti-punaises de lit à Cergy : six réponses à obtenir avant de dire oui',
    intro: 'Vous n’avez pas à être spécialiste du traitement des punaises de lit. Il suffit de poser ces questions et d’écouter si la réponse est nette. Elles valent pour chaque société de désinsectisation que vous appellerez.',
    criteres: [
      { t: '« Combien, tout compris ? »', x: 'La réponse doit contenir un nombre de pièces, un nombre de visites et une somme. Pas de « on verra sur place » : une photo et la description du mobilier suffisent pour chiffrer un logement.' },
      { t: '« Que mettez-vous près de mon oreiller ? »', x: 'Froid, vapeur ou produit : vous avez le droit de savoir avant. Sur la literie, nous commençons par la neige carbonique.' },
      { t: '« Qui vient ? »', x: 'Un technicien **Certibiocide**, dont vous pouvez demander le certificat. C’est l’autorisation d’employer un insecticide professionnel.' },
      { t: '« Quand revenez-vous ? »', x: 'Notre second rendez-vous se place 10 à 15 jours après le premier et ne donne lieu à aucune facture supplémentaire.' },
      { t: '« Que recevra mon propriétaire ? »', x: 'Un devis à son nom s’il paie, puis une attestation datée. Un exterminateur habitué aux locations connaît ces papiers.' },
      { t: '« Et dans six mois ? »', x: 'La garantie dure un an, elle figure par écrit. En cas d’urgence pendant cette période, le même numéro répond, week-end compris.' },
    ],
  },
  faq: [
    { q: 'Dois-je prévenir l’université si ma chambre a des punaises de lit ?', a: 'Rien ne vous y oblige pour suivre vos cours : prévenez d’abord le gestionnaire de votre logement. Une salle de cours n’a pas de dormeurs, donc peu d’intérêt pour l’insecte. La question se pose autrement si vous dormez dans un foyer ou un internat, où le responsable doit être informé. Gardez votre sac suspendu chez vous, loin du lit, et contrôlez ses coutures avant de le poser chez un ami.' },
    { q: 'Puis-je quitter mon meublé avant la fin du bail à cause des punaises ?', a: 'Partir ne règle ni le bail ni le problème, car l’insecte peut vous suivre dans vos affaires. Signalez d’abord les faits par écrit et demandez le traitement au propriétaire. Pour connaître vos droits exacts, le 0806 706 806 renseigne les locataires. Notre attestation peut compléter votre dossier.' },
    { q: 'Un ordinateur portable peut-il abriter des punaises de lit ?', a: 'C’est possible mais inhabituel, surtout s’il passe ses nuits sur le matelas. Inspectez les grilles et la charnière à la lampe, sans rien vaporiser. Ne le mettez pas au congélateur de votre propre initiative : montrez-nous une photo. Le ranger chaque soir sur un bureau écarté du lit reste la meilleure prévention.' },
    { q: 'Une chambre de 10 m² se traite-t-elle vraiment en deux passages ?', a: 'Oui, la surface ne change rien au cycle de l’insecte. Des œufs peuvent éclore après la première visite, et ce sont ces larves que vise la seconde, 10 à 15 jours plus tard. Une petite chambre se traite plus vite, mais elle a besoin du même calendrier qu’un grand appartement.' },
    { q: 'Que faire de mes meubles si je quitte Cergy avec des punaises de lit ?', a: 'Faites traiter avant le départ, quand les meubles sont encore à leur place. Un camion loué transporterait la colonie, puis un garage la garderait plusieurs mois. Si la date du déménagement approche, parlez-nous-en au premier appel : le second passage doit entrer dans votre calendrier, avant la remise des clés.' },
    { q: 'Les punaises de lit préfèrent-elles certaines personnes dans une colocation ?', a: 'Elles piquent surtout celui qu’elles trouvent le plus près de leur cachette. L’impression d’être « la victime » vient aussi de la peau : certains gardent des boutons plusieurs jours, d’autres ne voient rien. L’absence de marques chez un colocataire ne dispense donc pas de contrôler son lit.' },
  ],
}
export default plus
