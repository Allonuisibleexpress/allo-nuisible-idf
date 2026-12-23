import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95063',
  signes: {
    titre: 'Bezons : comment reconnaître les punaises de lit, du neuf au pavillon',
    intro: 'Un appartement livré il y a deux ans peut en abriter, une maison d’avant-guerre aussi. Le bâtiment change la cachette, pas l’allure de l’insecte. Prenez une lampe, retirez les draps, avancez photo par photo.',
    items: [
      'Un insecte brun sans ailes utiles, 5 à 7 mm, qui ressemble à une lentille écrasée. Dans un immeuble récent du **centre**, cherchez-le sous le tissu agrafé du sommier et dans la glissière du lit coffre.',
      'De 1,5 à 4,5 mm, blond pâle. Elles se tiennent dans la fermeture éclair du protège-matelas et sous les étiquettes, à l’abri d’un ourlet cousu trop lâche.',
      'Pondus un par un, longs d’un millimètre, ils résistent au doigt. Sur un meuble en panneaux, regardez la tranche brute, celle que le fabricant n’a pas couverte.',
      'De petites éclaboussures sombres sur le mur blanc, au ras du matelas. Dans le **neuf**, une peinture mate les absorbe : elles ne partent pas à l’éponge comme une trace de doigt.',
      'Rouges, irritantes, en groupe ou alignées. Après une soirée sur le **halage**, donnez-vous quelques jours avant de juger ; une deuxième nuit marquée doit vous faire ouvrir le lit.',
      'Dans un pavillon de l’**Agriculture**, le foyer tient parfois derrière une plinthe descellée. Autour, des mues et des points noirs à foison. Reculez d’un pas et prenez la photo.',
    ],
  },
  chiffres: {
    titre: 'Bezons change vite : dix chiffres utiles contre les punaises de lit',
    intro: 'Des immeubles sortis de terre, des voisins inconnus, des trentenaires qui s’installent : la ville a pris un autre rythme. L’Insee le mesure. Il ne mesure pas les punaises, mais il montre par où elles pourraient entrer.',
    lignes: [
      { i: 'Résidences principales', v: '14 692, contre 11 401 en 2017', x: 'Des milliers de cartons ouverts en peu de temps. Chacun a pu contenir un objet venu d’une chambre à coucher.' },
      { i: 'Habitants de 25 à 39 ans', v: '9 215, soit 25,3 %', x: 'Ils étaient 6 209 en 2012. L’âge du premier achat, du premier enfant et du canapé trouvé sur une application.' },
      { i: 'Construits de 2006 à 2020', v: '3 072, soit 22,6 %', x: 'Des murs lisses et des plinthes collées. L’insecte s’y contente du mobilier, ce qui simplifie la recherche.' },
      { i: 'Construits de 1946 à 1970', v: '4 072, soit 30,0 %', x: 'La tranche la plus fournie. Là où les réseaux ont été refaits, les anciens percements n’ont pas toujours été rebouchés.' },
      { i: 'Emménagés depuis deux à quatre ans', v: '3 879 ménages, soit 26,4 %', x: 'Plus d’un quart des foyers. La garantie du matelas court encore, le souvenir de son trajet aussi.' },
      { i: 'Appartements', v: '11 911, contre 7 206 en 2012', x: 'La ville monte. Un nouveau voisin arrive au-dessus, au-dessous, en face, avec sa propre literie.' },
      { i: 'Maisons', v: '3 979, soit 24,7 % du parc', x: 'L’Agriculture et les rues du plateau gardent leurs pavillons, parfois surélevés, parfois divisés.' },
      { i: 'Trois-pièces', v: '5 414, soit 36,8 %', x: 'Le logement bezonnais par excellence. La petite chambre passe du bureau au berceau en quelques mois.' },
      { i: 'Couples avec enfants', v: '4 646 ménages, soit 31,3 %', x: 'Des lits qui changent de taille et de pièce. Chaque changement donne l’occasion d’inspecter sans y penser.' },
      { i: 'Hôtels', v: '2 établissements, 194 chambres', x: 'Deux trois étoiles au 1er janvier 2026, dans une ville que le T2 relie à La Défense. Le client d’affaires repart tôt et signale peu.' },
    ],
    note: 'Sources : Insee, recensements de 2012, 2017 et 2023 ; parc hôtelier 2026. Une ville qui grandit n’est pas une ville infestée. Pour les chiffres qui parlent réellement de l’insecte, consultez le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Appartement ou maison à Bezons : quel traitement des punaises de lit choisir ?',
    intro: 'Le bon outil dépend de ce que l’on trouve derrière le lit : du placo, du parpaing, une cloison ajoutée, un mur de voisin. Repérez votre cas, puis suivez la dernière colonne.',
    lignes: [
      { l: 'Appartement livré récemment', risque: 'Lit coffre, meubles en panneaux, carton oublié', methode: '**Cryogénie** seule quand le mobilier suffit à expliquer le foyer', preparer: 'Sortir les cartons vides, garder les notices de montage' },
      { l: 'Trois-pièces avec chambre de bébé', risque: 'Table à langer, fauteuil d’allaitement, lit parental', methode: 'Froid sur les deux chambres, aucun insecticide près du berceau', preparer: 'Préparer un change et des draps propres hors de la pièce' },
      { l: 'Résidence du Nouveau Bezons', risque: 'Gaine palière, cloison entre deux chambres', methode: 'Froid et **vapeur sèche**, voisins contrôlés avec le syndic', preparer: 'Demander le nom du gestionnaire avant d’appeler' },
      { l: 'Pavillon divisé en deux logements', risque: 'Plafond commun, ancien escalier condamné', methode: 'Protocole **mixte**, les deux niveaux le même matin', preparer: 'Prévenir l’autre occupant, ouvrir le placard sous l’escalier' },
      { l: 'Immeuble d’après-guerre rénové', risque: 'Percements d’anciens tuyaux, plinthes doublées', methode: 'Vapeur autour des tubes, froid sur la literie', preparer: 'Repérer les trous visibles sans les reboucher' },
      { l: 'Chambre d’hôtel pour voyageurs d’affaires', risque: 'Tête de lit large, bureau, porte-valise', methode: 'Neige carbonique, chambres mitoyennes inspectées', preparer: 'Retirer la chambre de la vente jusqu’au résultat' },
    ],
    fin: 'Décrivez le bâtiment en trois mots, ajoutez deux photos, l’une du matelas, l’autre du mur qui le touche. Le devis est gratuit. Les critères de prix, de l’étage au nombre de lits, sont regroupés sur la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'S’installer, grandir, recevoir à Bezons : le guide contre les punaises de lit',
    intro: 'Huit épisodes de la vie d’une ville qui se construit. On y parle grues, poussettes, garde-meubles et nuits trop chaudes.',
    blocs: [
      { t: 'Votre immeuble a six mois : pourquoi le neuf n’est pas une garantie', paras: [
        'L’appartement sent la peinture, le sol n’a pas une rayure, l’ascenseur porte encore ses protections. Difficile d’imaginer un insecte ici. Il n’est pas dans les murs, en effet ; il peut être dans la housse de couette, dans le chevet récupéré chez une tante, ou dans le matelas de l’ancien logement.',
        'Le neuf a un avantage immense : tout ce qui est suspect se voit. Une tache sur un mur blanc, une peau vide sur un sol clair ne se confondent avec rien. Accordez-vous un contrôle au bout de deux semaines, puis un autre après un mois. Tirez le lit, regardez le mur, regardez la face arrière de la tête de lit, et recommencez dans l’autre chambre. Pour savoir quoi chercher, gardez ouverte notre fiche [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        'Si vous trouvez quelque chose, prévenez le gestionnaire sans craindre de passer pour le responsable. Dans une résidence où tout le monde est arrivé le même trimestre, la question peut concerner n’importe quel étage. Un traitement précoce, au froid, sur le seul mobilier, laisse intacts les sols et les peintures. **Ne percez pas, ne collez pas, ne vaporisez pas** avant l’avis d’un professionnel : une photo suffit pour lancer la suite.',
      ] },
      { t: 'La petite chambre attend un bébé : ordre des opérations', paras: [
        'Le bureau a été vidé, le berceau commandé, une collègue prête sa commode et une cousine son fauteuil. Tout converge vers la même pièce en l’espace de quinze jours. La bonne nouvelle est que vous maîtrisez encore l’ordre des choses, ce qui ne sera plus vrai dans quelques semaines. Affichez une liste sur la porte : objet, provenance, date du contrôle. Elle fera sourire, puis elle servira.',
        'Faites entrer les objets du plus simple au plus rembourré. Le berceau à barreaux, d’abord, vissé devant vous, chaque trou visible. La commode ensuite, tiroirs retournés sur le balcon ou dans l’entrée. Le fauteuil en dernier, et seulement après examen de la sangle inférieure, du passepoil et du dessous des accoudoirs. Le petit linge se lave de toute façon ; choisissez 60 °C quand le tissu l’accepte.',
        'Une punaise dans la chambre parentale alors que l’enfant doit naître bientôt ? Parlez-nous de la date prévue dès le premier message. La neige carbonique et la vapeur sèche permettent de travailler **sans insecticide** sur la literie, et les deux passages, séparés de 10 à 15 jours, peuvent tenir dans le calendrier. Si vous rentrez de la maternité avec un doute, notre article [punaises de lit et bébé](/blog/punaises-de-lit-bebe) vous aidera à garder votre calme.',
      ] },
      { t: 'De La Défense au salon : costume, sacoche et chaise de bureau', paras: [
        'Le tramway vous dépose au pied de la tour en une douzaine de minutes. La journée se passe entre un siège en tissu, une salle de réunion et un vestiaire. Un bureau n’a pas de dormeurs, il n’a donc pas ce qu’une punaise recherche. Une observation isolée y reste possible, apportée par un sac, sans qu’une colonie s’y développe comme dans une chambre.',
        'Regardez plutôt les missions. Deux nuits à Lyon, une semaine à Bruxelles, un séminaire dans un hôtel de campagne : voilà les nuits qui comptent. Au retour, le costume passe par la housse et l’inspection des revers, les chemises vont au lavage, la valise reste dans l’entrée. Ce protocole prend cinq minutes, soit moins que votre file d’attente au café.',
        'Reste le télétravail. La chaise achetée d’occasion à une entreprise qui déménage a vu passer des dizaines de personnes, mais aucune n’y a dormi. Contrôlez la mousse sous l’assise, par acquit de conscience, puis placez-la à distance du lit. **La table à repasser et le lit ne sont pas des bureaux** : un ordinateur, un plaid et un dormeur au même endroit finissent par faire du matelas le centre de toute la maison.',
      ] },
      { t: 'Le box de stockage entre deux adresses', paras: [
        'L’ancien bail finit en mars, l’appartement neuf est livré en juin. Pendant trois mois, le lit, les fauteuils et vingt cartons dorment dans un garde-meubles ou chez un beau-frère. Personne ne se fait piquer, donc personne ne s’inquiète. Une punaise adulte, elle, peut jeûner tout ce temps.',
        'Le contrôle se fait à l’entrée du stockage, pas à la sortie. Passez les couchages en revue avant de les emballer, notez sur chaque housse la date et la chambre d’origine. Séparez ce qui touchait un lit de ce qui n’en a jamais approché : vaisselle, outils et livres de cuisine peuvent voyager sans cérémonie. Le matelas doit être fermé dans une housse étanche, sans déchirure, ruban sur la couture.',
        'Le jour de la livraison, commencez par la chambre. Ouvrez une housse, inspectez, montez, passez à la suivante. Gardez les emballages fermés jusqu’à ce que le précédent soit validé. Prévoyez un cutter, un ruban neuf et une lampe dans la première caisse. Cette lenteur agace les déménageurs, mais elle isole un éventuel problème dans une seule housse. Et si une trace apparaît, refermez aussitôt : un **matelas contenu** se traite bien plus facilement qu’un appartement neuf où tout a déjà été réparti.',
      ] },
      { t: 'Deux trentenaires, deux lits, un seul appartement', paras: [
        'Elle arrive de Nanterre avec un matelas de deux ans, il quitte une colocation avec un canapé et des certitudes. On garde le meilleur de chaque logement, on revend le reste. Dans ce tri romantique, les critères sont le confort, le prix et la couleur. Ajoutez-en un quatrième : l’histoire.',
        'Posez-vous mutuellement trois questions, un soir, sans solennité. D’où vient ce meuble ? As-tu déjà eu des punaises ? As-tu dormi quelque part avec des boutons au réveil cette année ? Plus d’un répondrait oui à la dernière, et ce n’est pas un aveu. C’est une information qui conduit à inspecter un objet plutôt qu’un autre.',
        'Notez les réponses quelque part, sans en faire une affaire. Gardez de préférence le lit le plus lisible : cadre métallique, lattes apparentes, pieds dégagés. Les lits capitonnés à coffre rendent service dans un petit trois-pièces, mais ils demandent un entretien suivi ; ouvrez-les en grand au changement de saison. Et pour le canapé rescapé de la colocation, faites la visite complète **avant de le monter**. S’il cache quelque chose, mieux vaut l’apprendre dans le hall que dans votre premier salon à deux.',
      ] },
      { t: 'Un pavillon coupé en deux : le plafond des uns, le plancher des autres', paras: [
        'Imaginons un pavillon de l’Agriculture partagé en deux, un logement en bas, un autre en haut. L’escalier d’origine a été fermé par une plaque, un compteur a été ajouté, une boîte aux lettres aussi. Administrativement, ce sont deux adresses. Pour l’insecte, c’est toujours la même maison.',
        'La zone sensible est l’ancien passage. Derrière la plaque, les marches existent encore, avec leur vide et leurs contremarches. Si un lit touche cette paroi en bas et un autre en haut, informez-vous mutuellement au premier signe. Tapotez : un son creux localise l’escalier. Notez aussi les points où passent les tuyaux du chauffage, car ils relient les deux logements plus sûrement qu’une marche condamnée. Ne percez pas pour regarder, une photo du mur et une explication suffisent au technicien pour préparer sa visite.',
        'Le propriétaire est le même pour les deux logements ? C’est un avantage. Il reçoit un seul devis, donne un seul accord, et les deux occupants préparent leur linge la même semaine. S’il en loue un et habite l’autre, il doit au locataire un logement exempt de nuisibles, mais il protège aussi sa propre chambre. **Le calendrier commun** est ici plus utile que n’importe quel produit.',
      ] },
      { t: 'Canicule : quand on traîne le matelas sur le balcon', paras: [
        'Les nuits de juillet, certains appartements orientés plein sud deviennent des étuves. On tire le matelas vers la fenêtre, on dort au salon, on s’installe dehors. Au matin, on remet tout en place, en posant au passage la couette sur trois meubles différents. Une chambre infestée devient ainsi un appartement concerné, en une semaine de chaleur.',
        'La température, justement, n’est pas une alliée. Entre 21 et 27 °C, le développement est rapide, un mois environ de l’œuf à l’adulte. Un matelas chauffé d’un côté par le soleil reste tiède au cœur, et l’insecte se déplace vers la face à l’ombre. Il faudrait une chaleur forte et tenue dans toute l’épaisseur, ce que ni un balcon ni un sac noir ne garantit.',
        'Si vous avez le moindre doute, **ne changez pas de pièce** et rafraîchissez celle où vous dormez : volets fermés le jour, drap humide près de la fenêtre, ventilateur. Une fenêtre entrouverte sur la cour fait davantage pour votre sommeil qu’un changement de lit. En dehors de toute infestation, rien ne vous interdit le balcon ; préférez un lit de camp à toile unique, facile à examiner, au matelas principal. Et si les boutons apparaissent justement pendant ces nuits, comparez-les d’abord avec les moustiques, grâce à notre guide des [piqûres](/blog/piqures-punaise-puce-ou-moustique-difference).',
      ] },
      { t: 'Un pont, trois départements et une camionnette prêtée', paras: [
        'À Bezons, déménager de deux kilomètres peut suffire à changer de département. On le fait entre amis, en trois allers-retours, avec une camionnette empruntée et des couvertures qui traînent au fond depuis l’hiver. Ces couvertures ont enveloppé les meubles de tout le monde, du berceau d’un collègue au canapé d’un inconnu. Personne ne les a lavées depuis.',
        'Apportez les vôtres. De vieux draps propres feront l’affaire, puis passeront en machine à 60 °C. Avant de charger, balayez le plancher de l’utilitaire et regardez les rainures ; l’opération prend le temps d’un café. Chargez les couchages en dernier, pour qu’ils sortent en premier et ne servent pas de cale à une commode inconnue.',
        'À l’arrivée, désignez une personne pour répartir les pièces. Ce rôle évite que le sac de la chambre finisse sur le lit des enfants. Après la pizza, faites le tour des matelas avec la lampe, une dernière fois. Si quelque chose vous intrigue, isolez la housse et envoyez une photo le soir. Un traitement des punaises de lit engagé à ce moment-là se concentre sur quelques meubles ; notre page sur les [punaises de lit et la voiture](/blog/punaises-de-lit-voiture) explique ce qu’il faut vérifier dans le véhicule avant de le rendre.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Bezons : l’agenda d’un couple dans le neuf',
    intro: 'Exemple type : un trois-pièces livré récemment, un lit coffre d’occasion, une chambre d’enfant encore vide. Les premiers points noirs datent de dix jours.',
    etapes: [
      { t: 'Lundi soir', x: 'Deux photos sur WhatsApp, l’une du mur, l’autre de la charnière du coffre. Un premier avis suit, avec les questions qui permettent de chiffrer.' },
      { t: 'Le devis', x: 'Gratuit et détaillé : une chambre à traiter, une chambre et un salon à contrôler. Le couple transmet une copie au syndic pour information.' },
      { t: 'La veille', x: 'Le coffre est vidé dans des sacs fermés, les draps lavés à 60 °C. La chambre d’enfant reste close et rien n’y est entreposé.' },
      { t: 'Le jour J', x: 'Le technicien examine tout, traite le lit au froid et les plinthes à la vapeur. Dans ce cas type, aucun insecticide n’est nécessaire.' },
      { t: 'Les nuits suivantes', x: 'On dort dans le même lit, drap uni, coffre vide. La tentation de tout racheter est grande ; elle attendra le résultat.' },
      { t: 'Le second passage', x: 'Il a lieu 10 à 15 jours après. L’attestation est remise, la garantie d’un an débute et le berceau peut enfin être monté.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Bezons : les six qualités d’une entreprise à qui ouvrir sa porte',
    intro: 'On choisit parfois en deux minutes, téléphone à la main, sur le quai du T2. Un traitement des punaises de lit mérite dix minutes de réflexion. Voici de quoi garder les idées claires devant chaque société de désinsectisation.',
    criteres: [
      { t: 'Précise', x: 'Elle demande l’année de l’immeuble, le nombre de lits et la date des premières traces. Ces trois réponses orientent déjà la méthode.' },
      { t: 'Transparente', x: 'Le prix arrive avant le technicien. Un studio ou un T1 démarre à **290 € TTC**, un logement plus grand reçoit un devis écrit.' },
      { t: 'Qualifiée', x: 'Le **Certibiocide** du technicien se vérifie sur présentation. Un exterminateur en règle n’a aucune raison de changer de sujet.' },
      { t: 'Mesurée', x: 'Elle ne vaporise pas par réflexe. Si le froid et la vapeur suffisent, elle le dit ; si un produit s’impose, elle explique où.' },
      { t: 'Constante', x: 'Deux passages compris, 10 à 15 jours d’intervalle, week-ends et soirées sans majoration. Elle tient l’agenda, vous tenez la lampe.' },
      { t: 'Joignable', x: 'Garantie d’un an, attestation, même numéro après l’intervention. Une **urgence** un dimanche mérite mieux qu’un répondeur muet.' },
    ],
  },
  faq: [
    { q: 'Peut-on trouver des punaises de lit dans un immeuble neuf à Bezons ?', a: 'Oui, car elles arrivent avec les affaires et non avec les murs. Un matelas, un chevet ou une valise suffit. Dans le neuf, les traces se repèrent facilement sur les peintures claires. Contrôlez les lits deux semaines après l’emménagement et prévenez le gestionnaire si vous trouvez un indice, même isolé.' },
    { q: 'Le constructeur ou le promoteur est-il responsable en cas de punaises ?', a: 'Dans un logement neuf, l’insecte vient en général du mobilier d’un occupant, pas du chantier. La réponse juridique dépend toutefois des faits : renseignez-vous au 0806 706 806 si vous êtes locataire, ou auprès du syndic si vous êtes propriétaire. L’urgence reste d’identifier l’insecte et de limiter le foyer.' },
    { q: 'Un lit coffre est-il plus exposé qu’un sommier à pieds ?', a: 'Il n’attire pas davantage l’insecte, il le cache mieux. Charnières, vérins, fond en tissu et objets rangés compliquent l’inspection. Videz-le deux fois par an, passez la lampe dans les angles et n’y stockez que du linge fermé en sac. Un sommier à lattes sur pieds se surveille d’un simple regard.' },
    { q: 'Une chaise de bureau d’occasion peut-elle contenir des punaises de lit ?', a: 'C’est possible, mais moins probable qu’avec un canapé ou un lit, puisque personne n’y dort. Retournez-la, inspectez le dessous de l’assise, la jonction des accoudoirs et la housse. Si vous repérez des points noirs groupés, ne la rentrez pas. Une photo nous permet de vous donner un avis.' },
    { q: 'Dois-je prévenir mon employeur si j’ai des punaises de lit chez moi ?', a: 'Un mot discret peut être utile, surtout si vous partagez un vestiaire ou une salle de repos. Gardez manteau et sac loin du lit, portez des vêtements sortis de la machine à 60 °C et évitez de laisser un plaid au bureau. Prévenez votre employeur si vous dormez sur votre lieu de travail ou en foyer.' },
    { q: 'Quand monter le lit de bébé après un traitement ?', a: 'Attendez le second passage si rien ne presse, puis montez le lit dans une chambre contrôlée. Si la naissance est proche, dites-le-nous avant la première visite : le froid et la vapeur ne laissent pas de résidu sur la literie. Le linge du berceau passe à 60 °C et se range en sac fermé.' },
  ],
}
export default plus
