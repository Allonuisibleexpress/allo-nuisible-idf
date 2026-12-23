import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78517',
  signes: {
    titre: 'Pister les punaises de lit à Rambouillet : six empreintes à savoir lire',
    intro: 'En forêt, on voit rarement l’animal, on voit son passage. Dans une chambre, c’est pareil. Avancez lentement, éclairez de côté, et ne marchez pas sur les indices en refaisant le lit trop vite.',
    items: [
      'L’animal en personne, brun roux, plat comme une feuille de l’automne dernier. Dans une maison du **centre historique**, il se tient dans l’angle du lit, à l’abri du courant d’air de l’escalier.',
      'Les jeunes, si clairs qu’on les prend pour des miettes. Une miette ne s’éloigne pas quand on approche la lampe. Regardez l’ourlet de l’alèse avant d’ouvrir le sommier.',
      'La ponte : des grains blancs d’un millimètre, fixés dans une fente. Sous des **combles aménagés**, contrôlez le bois brut derrière le lit, là où la ponceuse n’est jamais allée.',
      'Les coulées de l’insecte : des points noirs qui se suivent, du mur vers l’oreiller. Remontez la ligne dans l’autre sens, elle mène à la cachette.',
      'La trace laissée sur vous. Après une balade en sous-bois, d’autres insectes peuvent en être la cause ; demandez-vous si les boutons continuent les semaines où vous n’êtes pas sorti.',
      'Le gîte : adultes, mues et taches au même endroit. On ne le détruit pas d’un coup de balai. Une photo, une marque au crayon sur le mur, et l’on referme doucement.',
    ],
  },
  chiffres: {
    titre: 'Rambouillet, ses maisons, ses voyageurs : neuf repères sur les punaises de lit et le logement',
    intro: 'La sous-préfecture vit à la fois comme une petite ville et comme une étape. Les chiffres de l’Insee montrent ces deux visages. Nous les traduisons en réflexes d’inspection.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '3 816, soit 29,4 %', x: 'De vraies maisons de famille. Une chambre fermée depuis le départ du dernier enfant doit figurer sur la liste de contrôle.' },
      { i: 'Logements de deux pièces', v: '2 458, soit 18,9 %', x: 'Ils étaient 2 041 en 2017. La petite surface progresse, et avec elle les couchages qui touchent la penderie.' },
      { i: 'Couples sans enfant', v: '3 134, soit 24,3 % des ménages', x: 'Un seul lit utilisé chaque nuit, plusieurs autres qui attendent. L’insecte se concentre d’abord là où l’on dort.' },
      { i: 'Femmes vivant seules', v: '3 253, soit 25,2 % des ménages', x: 'Un foyer sur quatre. La visite s’organise avec la personne, à l’heure qui la rassure, et avec le proche de son choix.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '17,4 ans', x: 'Le temps de remplir un grenier. Couvertures et matelas de réserve y sont à regarder au moins une fois par an.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,5 ans', x: 'Deux fois moins que chez les propriétaires. Un bail qui commence est l’occasion d’inspecter sans meubles.' },
      { i: 'Hôtels', v: '4 hôtels, 246 chambres', x: 'De deux à quatre étoiles. Promeneurs, familles et salariés s’y croisent, avec des bagages venus d’ailleurs.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 160 places', x: 'On y passe plus d’une nuit. La literie doit être suivie comme celle d’un logement, pas seulement comme celle d’une étape.' },
      { i: 'Résidences secondaires et occasionnelles', v: '412', x: 'Elles étaient 201 en 2012. Un lit resté sans dormeur tout l’hiver se vérifie avant d’être refait.' },
    ],
    note: 'Lecture des données : Insee, recensement de 2023 ; capacités d’hébergement au 1er janvier 2026. Rien ici ne compte des punaises de lit. Pour l’ampleur nationale du sujet, voir le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Rambouillet : à chaque terrain son approche',
    intro: 'Maison étroite du centre, pavillon de l’est, petit collectif du nord : l’insecte change de décor et nous changeons d’itinéraire. La dernière colonne liste ce que vous pouvez faire sans outil.',
    lignes: [
      { l: 'Maison de ville sur trois niveaux', risque: 'Marches en bois, palier, chambre sous le toit', methode: '**Vapeur sèche** marche après marche, froid sur les lits', preparer: 'Libérer l’escalier des piles de linge et de livres' },
      { l: 'Pavillon du Pâtis ou des Éveuses', risque: 'Chambre d’amis, bureau transformé en couchage', methode: 'Traitement des seules chambres touchées, inspection des autres', preparer: 'Laisser fermées les pièces inutilisées' },
      { l: 'Appartement à Grenonvilliers', risque: 'Chambres contre le palier, passages de câbles', methode: 'Protocole **mixte** avec contrôle des voisins', preparer: 'Demander au bailleur qui a les clés du logement vide' },
      { l: 'Studio près de la gare', risque: 'Canapé-lit, patère chargée, sac de travail', methode: '**Neige carbonique** en priorité, vapeur sur les plinthes', preparer: 'Suspendre le sac à la poignée de la porte d’entrée' },
      { l: 'Maison louée par chambres aux voyageurs', risque: 'Tête de lit en bois, coussins décoratifs, fauteuil', methode: 'Froid sur la literie, contrôle de chaque chambre d’hôte', preparer: 'Retirer les coussins, garder le registre des arrivées' },
      { l: 'Maison de famille ouverte aux vacances', risque: 'Lits d’enfants, dortoir, couvertures en laine', methode: 'Inspection lit par lit, puis vapeur et froid selon les supports', preparer: 'Faire la liste des derniers occupants' },
    ],
    fin: 'Comptez à partir de 290 € TTC pour un studio ou un T1. Une maison se chiffre sur devis gratuit, d’après le nombre de lits réellement utilisés. La page des [prix](/tarifs/punaises-de-lit) précise les éléments qui comptent.',
  },
  guide: {
    titre: 'De la forêt à la chambre : le guide rambolitain pour semer les punaises de lit',
    intro: 'Sept sentiers mènent jusqu’à votre matelas. En voici le balisage, avec, à chaque croisement, la direction à prendre et celle qui fait tourner en rond.',
    blocs: [
      {
        t: 'De refuge en gîte : le retour du randonneur',
        paras: [
          'Le GR 1 traverse la commune et la Véloscénie y passe, sur la route du Mont-Saint-Michel. À Rambouillet, on part marcher pour la journée et parfois pour une semaine. La boue des chaussures attire toute l’attention au retour. Le duvet, lui, file dans le placard de la chambre sans un regard, alors qu’il a dormi sur cinq matelas inconnus.',
          'Prévoyez un sas : la buanderie, l’entrée, une terrasse couverte. Videz le sac à dos à cet endroit, poche après poche, en commençant par celle du haut où l’on glisse le bonnet de nuit. Lavez à 60 °C ce qui l’accepte. Pour le reste, regardez les coutures en pleine lumière. **Le sac ne remonte à l’étage qu’une fois vide et brossé.**',
          'Gardez aussi une trace de vos étapes. Le nom du gîte et la date de la nuit tiennent sur une ligne de carnet. Si des boutons apparaissent plus tard, vous saurez qui prévenir, et ce message rendra service aux marcheurs suivants. À l’inverse, n’accusez pas la forêt : une punaise de lit ne se cache ni dans la mousse ni sous l’écorce, elle vit dans les pièces où l’on dort. Celle que vous croisez sur un tronc appartient à une autre famille. L’article sur les [punaises des bois](/blog/punaises-des-bois-maison) montre comment ne pas les confondre.',
        ],
      },
      {
        t: 'Les enfants sont partis, leurs lits sont restés',
        paras: [
          'Dans les quartiers de l’est, la maison achetée pour cinq se vit à deux. La chambre de l’aînée sert de bureau, celle du cadet de réserve à linge. On y entre pour prendre un dossier ou poser un carton, jamais pour y dormir, sauf à Noël et une semaine en août. Ces pièces échappent à toute surveillance parce qu’elles ont l’air inhabitées.',
          'Reprenez-les une par une, un samedi pluvieux. Ôtez les draps qui attendent depuis la dernière visite, placez le matelas debout, éclairez le sommier. Décidez ensuite du sort de chaque couchage : **gardé et suivi, ou donné et parti**. Un lit que l’on garde « au cas où » sans jamais l’ouvrir n’est ni l’un ni l’autre.',
          'Avant de le donner, vérifiez-le comme si c’était vous qui alliez le recevoir, et dites ce que vous avez constaté. Pour les lits conservés, une housse intégrale claire simplifie tout : quand la famille arrive, on retire la poussière, on jette un coup d’œil à la fermeture éclair, on fait le lit. Après les fêtes, on recommence dans l’autre sens. Notre page sur la [housse anti-punaises](/blog/housse-anti-punaises-de-lit) explique ce qu’elle permet et ce qu’elle ne permet pas. Elle facilite la surveillance ; elle ne remplace pas un traitement des punaises de lit quand l’insecte est déjà là.',
        ],
      },
      {
        t: 'Quitter la capitale pour une maison : ce que le camion amène avec lui',
        paras: [
          'On vient à Rambouillet chercher un jardin, des arbres, une chambre pour chacun. Le recensement y compte 1 524 ménages installés depuis moins de deux ans. Dans le déménagement d’un petit appartement vers une grande maison, un piège se referme discrètement : on meuble les pièces vides avec tout ce qui passe.',
          'Le clic-clac du studio devient le lit d’amis, un cousin offre une armoire, une annonce fournit deux sommiers. En un mois, la maison reçoit plus de literies que l’appartement n’en a vu en dix ans. Fixez-vous une règle : **un meuble par jour, contrôlé dehors**. Le garage ou le jardin sert de table d’examen. Rien n’entre à la nuit tombée, quand on ne distingue plus les coutures.',
          'Si le logement quitté avait connu des piqûres, traitez-le avant le départ et non après. Le voyage ne décourage pas l’insecte, il lui offre trois étages. Faites voyager les matelas sous film, notez leur chambre d’origine, puis installez d’abord les lits et laissez les cartons de linge fermés. Pendant le premier mois, réunissez la famille un dimanche soir pour une question toute simple : qui a des boutons ? Une réponse positive ne prouve rien, mais elle désigne le lit à ouvrir en premier. En cas de doute, une photo nous permet de vous orienter avant que la maison ne soit remplie. Gardez aussi une pièce témoin, vide et claire, où poser les objets en attente d’examen : elle servira pendant tout l’hiver, à chaque nouvelle trouvaille.',
        ],
      },
      {
        t: 'Partir avant l’aube, rentrer après le dîner : se faire traiter sans poser une semaine',
        paras: [
          'Une demi-heure de train semi-direct jusqu’à Montparnasse, parfois près d’une heure en omnibus : pour les navetteurs, la journée commence tôt et finit tard. Le rendez-vous avec un technicien paraît impossible à caser. Résultat, on le repousse au mois prochain, et le problème s’étend pendant que l’on cherche une date. Or l’urgence tient en un seul geste, prévenir ; tout le reste s’organise.',
          'Découpez l’affaire en petites tâches. La photo se prend le soir, avant de se coucher. Elle s’envoie le lendemain, depuis le train. Le devis arrive par écrit et se lit au retour. **La préparation tient en deux soirées** : linge un jour, dessous de lit le lendemain. Reste la visite de traitement des punaises de lit, que nous pouvons fixer en soirée, le samedi ou le dimanche, sans majoration.',
          'Pour la seconde, prévoyez-la tout de suite, dans la fenêtre des dix à quinze jours. C’est elle que les agendas chargés sacrifient, et c’est une erreur : les œufs restés collés auront éclos entre-temps. Si personne ne peut être présent, un voisin ou un parent peut ouvrir, à condition d’avoir vu avec vous les endroits à montrer. Laissez un mot sur la table, avec votre numéro et la liste des lits. Et si l’inquiétude vous gagne dans le wagon, souvenez-vous que l’insecte s’y plaît bien moins que dans une chambre : l’article [transports en commun](/blog/punaises-de-lit-transports-en-commun) fait le point.',
        ],
      },
      {
        t: 'L’alternance d’un apprenti : une semaine ici, une semaine ailleurs',
        paras: [
          'La ville possède un centre de formation d’apprentis. Prenons un jeune en alternance : quinze jours en cours, dans une chambre louée ou chez une tante, puis quinze jours en entreprise, chez ses parents. Il change de lit au même rythme que de carnet de liaison. Personne ne suit ses draps, parce que chacun pense que l’autre maison s’en charge.',
          'Donnez-lui les moyens de s’en occuper seul. Un sac à linge lavable, un drap housse blanc à lui, une lampe de poche accrochée aux clés. Montrez-lui une fois comment lever un angle de matelas. **À dix-sept ans, on retient un geste, pas un discours.** Ajoutez votre accord explicite : s’il trouve quelque chose, il ne sera pas grondé, il aura rendu service.',
          'Pour la personne qui l’héberge, le même geste vaut à chaque départ. Matelas découvert, coup d’œil sur le sommier, draps au lavage. Si une trace apparaît, les deux adresses se préviennent et s’inspectent en parallèle ; il est inutile de chercher laquelle a commencé. Nous pouvons établir un devis pour un studio ou une chambre d’étudiant à partir de quelques images, dès 290 € TTC quand il s’agit d’un T1. Si la chambre est louée, le propriétaire doit être averti par écrit : la loi du 6 juillet 1989 lui demande de fournir un logement exempt de nuisibles.',
        ],
      },
      {
        t: 'Cousinade, anniversaire, week-end de fête : douze invités et sept lits',
        paras: [
          'Une grande maison à la lisière des bois attire les réunions de famille. On ajoute deux matelas gonflables, on déplie le canapé, on installe les adolescents dans la mezzanine. Les bagages s’empilent sur le lit des hôtes, faute de place, et chacun cherche son pyjama dans un tas commun. C’est ce tas qui mérite votre attention, bien plus que le nombre d’invités.',
          'Dégagez une pièce sans lit pour les affaires, buanderie, véranda ou bureau, et posez-y une étiquette amusante. Les manteaux restent dans l’entrée. Attribuez un couchage à chacun et notez-le ; ce plan de table des dormeurs vous sera précieux. **Les matelas gonflables se plient et se rangent secs**, après un regard sur la valve, les nervures et la face floquée.',
          'Le lundi, lavez à chaud ce qui a servi et laissez les lits nus jusqu’au soir. Refaites un contrôle au bout de deux semaines, puis un mois environ après la fête, le temps d’un cycle complet entre 21 et 27 °C. Si un invité vous signale un souci chez lui, remerciez-le au lieu de vous alarmer : il vous donne une avance considérable. Vous saurez, grâce au plan, quel lit regarder, et vous n’aurez pas à soupçonner toute la maison. Un traitement des punaises de lit limité à un couchage repéré tôt n’a rien de commun avec celui d’un étage entier découvert au printemps. La mémoire des dormeurs est votre meilleure économie.',
        ],
      },
      {
        t: 'La malle du grenier et les couvertures de laine',
        paras: [
          'Dans les maisons de ville, on descend une fois l’an ouvrir une malle, sortir un édredon, chercher un déguisement. Le grenier est froid, sec, poussiéreux ; les punaises de lit n’y sont pas chez elles, faute de dormeur. Ce qui compte, c’est l’histoire des objets avant qu’on ne les y monte. Une couverture rangée après un hiver de piqûres a pu garder ses passagers quelque temps.',
          'Inspectez au grenier, pas dans la chambre. Étalez un drap clair, dépliez, secouez doucement, regardez ce qui tombe. Suivez les franges et les bordures cousues. Les textiles qui supportent 60 °C passent en machine ; pour une laine fragile, **posez-nous la question avant de la laver** plutôt que de la perdre. Un petit objet peut rester 72 heures au moins dans un congélateur à −20 °C.',
          'Si les combles ont été aménagés en chambre, la règle change : c’est désormais un étage où l’on dort, donc un étage à inspecter. Montrez au technicien la trappe, la cloison basse, le passage de la gaine de cheminée. La vapeur sèche convient au bois brut, la neige carbonique à la literie posée dessous. Quand tout est terminé, étiquetez les sacs avec la date et leur contenu. Vous remercierez votre prudence dans deux hivers, au moment de chercher l’édredon. Entre-temps, laissez l’étiquette bien visible sur le dessus du sac. Notre dossier [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) décrit ce travail lent, fente après fente.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Rambouillet : l’itinéraire type d’un traitement, du départ à l’arrivée',
    intro: 'Exemple type : un couple de navetteurs habite une maison de ville sur trois niveaux. Sa chambre est au premier, un neveu dort sous les toits un week-end sur deux.',
    etapes: [
      { t: 'Départ', x: 'Dimanche soir, une traînée de points noirs au dos de la tête de lit. Photo, message au 07 68 07 72 19. Nous confirmons et demandons qui dort sous les toits.' },
      { t: 'Première balise', x: 'Le devis gratuit arrive par écrit : deux couchages à voir, un escalier en bois, deux dates en soirée. Le couple valide depuis le train.' },
      { t: 'Préparation du sac', x: 'Linge des deux chambres à 60 °C, affaires propres en sacs noués, marches dégagées. Le neveu apporte ses propres draps, dans une pochette fermée.' },
      { t: 'La montée', x: 'Le technicien commence au premier, traite le lit par le froid, puis suit l’escalier à la vapeur jusqu’aux combles. Le lit du neveu montre deux larves : il est traité aussi.' },
      { t: 'Le second passage', x: 'Entre dix et quinze jours après, les larves nées depuis sont éliminées. Le technicien vérifie les marches et le bois brut des rampants.' },
      { t: 'Arrivée et surveillance', x: 'L’attestation est remise, la garantie d’un an débute. Le drap blanc reste en place un mois environ, dans les deux chambres.' },
    ],
  },
  choisir: {
    titre: 'Rambouillet : six balises pour choisir une entreprise contre les punaises de lit',
    intro: 'La ville est à l’écart des grands axes de la petite couronne, ce qui rend la question du déplacement et du prix encore plus importante. Suivez ces six repères avant de vous engager.',
    criteres: [
      { t: 'Le déplacement figure dans le prix', x: 'Demandez si la route jusqu’à Rambouillet s’ajoute à la facture. Notre devis donne le montant à payer, avant que nous ne prenions la N10.' },
      { t: 'Le point de départ est affiché', x: 'Studio ou T1 : à partir de **290 € TTC**. Pour une maison, le chiffre vient de vos photos et du nombre de lits, pas d’une estimation au pied de l’escalier.' },
      { t: 'Le retour est balisé', x: 'Une société de désinsectisation sérieuse fixe la seconde date avant de repartir. Nos deux passages sont compris, à dix ou quinze jours d’intervalle.' },
      { t: 'Le guide a son brevet', x: 'Pour l’insecticide professionnel, il s’appelle **Certibiocide**. Il appartient au technicien qui vient chez vous, et vous avez le droit de le lire.' },
      { t: 'L’itinéraire est expliqué', x: 'Par quel lit commencer, pourquoi la vapeur dans l’escalier, pourquoi le froid sur le matelas : l’exterminateur doit savoir le dire avec des mots simples.' },
      { t: 'La carte vous reste', x: 'Une garantie écrite d’un an et une attestation : avec ces documents, un autre membre de la famille peut reprendre le dossier sans vous.' },
    ],
  },
  faq: [
    { q: 'Peut-on ramener des punaises de lit d’une randonnée ?', a: 'Oui, si vous avez dormi dans un gîte, un refuge ou un hôtel infesté ; la marche elle-même n’y est pour rien. Au retour, videz le sac à dos dans l’entrée, lavez à 60 °C le linge qui le supporte et inspectez les coutures du duvet. Surveillez ensuite votre lit pendant un mois environ, une fois par semaine.' },
    { q: 'Faut-il chauffer ou refroidir une chambre pour chasser les punaises ?', a: 'Non, régler le radiateur ou ouvrir la fenêtre ne règle rien. L’insecte se réfugie dans une fente où la température varie peu. La vapeur sèche et la neige carbonique fonctionnent parce qu’elles sont appliquées au contact, point par point, par un technicien. Gardez une température confortable et concentrez-vous sur le linge et l’accès aux lits.' },
    { q: 'Une chambre inutilisée depuis des années peut-elle être infestée ?', a: 'C’est peu probable si personne n’y a dormi, car les punaises restent près de leur repas. Un adulte supporte toutefois plusieurs mois de jeûne. Si un invité y a couché récemment, ou si une chambre voisine est atteinte, incluez-la dans l’inspection. Un matelas nu et une lampe suffisent pour un premier contrôle.' },
    { q: 'Puis-je confier mes clés à un voisin pour la seconde visite ?', a: 'Oui, si vous l’organisez à l’avance. Donnez au technicien le nom et le téléphone de cette personne, laissez la liste des couchages et signalez toute piqûre survenue depuis le premier passage. Les chambres doivent être accessibles, les lits simplement écartés du mur. Le compte rendu vous est transmis ensuite, et l’attestation suit au nom du logement.' },
    { q: 'Les moutons, chevaux ou poules attirent-ils les punaises de lit ?', a: 'La punaise de lit vit surtout auprès de l’homme, dans les pièces où il dort. La présence d’animaux à proximité n’explique pas une infestation dans une chambre. Cherchez plutôt un voyage, un meuble récupéré ou un invité récent. Si vous trouvez des insectes dans une étable ou un poulailler, il peut s’agir d’une autre espèce : envoyez une photo.' },
    { q: 'Combien de matelas peut-on faire traiter en une fois ?', a: 'Il n’y a pas de limite fixée d’avance. Le devis tient compte du nombre de couchages, de l’étage et de l’état de chaque pièce. Dans une maison de famille, indiquez-nous tous les lits, y compris les gigognes et les matelas de réserve. Seuls ceux qui le nécessitent sont traités, mais tous passent sous la lampe.' },
  ],
}
export default plus
