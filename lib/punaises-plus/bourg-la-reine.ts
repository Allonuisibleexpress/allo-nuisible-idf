import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92014',
  signes: {
    titre: 'Bourg-la-Reine : six signaux de punaises de lit que l’on repère sans rien démonter',
    intro: 'Vous visitez un appartement, vous gardez le lit d’un voisin, vous refaites la chambre d’un parent : en trois minutes et sans tournevis, voici ce qu’un œil averti peut saisir.',
    items: [
      'Surprise par la lumière, elle file vers l’ombre. Soulevez d’un geste vif l’oreiller côté mur : dans un appartement de la **RD 920**, c’est là qu’elle apparaît le plus vite.',
      'Des virgules jaunâtres, presque sans épaisseur. Posez la main à plat sur le matelas et penchez la tête : c’est leur déplacement que l’on perçoit, avant leur forme.',
      'Un semis de points nacrés, de la taille d’un grain de sel, au creux d’une couture. Ceux qui sont déjà éclos paraissent transparents et s’aplatissent.',
      'Des marques d’encre au revers de la taie, au bord du drap-housse, sur le bois du sommier. Un matelas gonflable n’en garde presque pas : inspectez plutôt son sac de rangement.',
      'Une rougeur isolée ne dit rien. Trois ou quatre, apparues la même nuit chez deux dormeurs du même lit, invitent à soulever le drap dès le matin.',
      'Tout se trouve réuni sur quelques centimètres, et parfois hors du lit : pied de table de nuit, plinthe, dos d’une chaise. **Notez l’emplacement avant de prévenir qui que ce soit.**',
    ],
  },
  chiffres: {
    titre: 'Acheter, louer, vieillir à Bourg-la-Reine : neuf chiffres à mettre en face des punaises de lit',
    intro: 'La ville change de mains. Entre 2012 et 2023, elle a gagné des propriétaires et perdu des locataires, et un ménage sur sept environ vient d’arriver. À chaque remise de clés, une chambre change d’histoire.',
    lignes: [
      { i: 'Propriétaires', v: '5 184, soit 54,9 % des ménages', x: 'Ils étaient 4 612 en 2012. Un acheteur a le temps de la visite pour soulever un matelas : qu’il en profite.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 307, soit 13,8 %', x: 'Des lits fraîchement remontés et des caves encore pleines de cartons. La première inspection se fait maintenant.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,8 ans', x: 'Moins de la moitié de celle des propriétaires, à 18,3 ans. Les logements loués voient défiler plus de literies.' },
      { i: 'Logements vacants', v: '820', x: 'On en dénombrait 569 en 2012. Un appartement fermé reste à vérifier : l’insecte sait attendre.' },
      { i: 'Trois-pièces', v: '2 724, soit 28,9 %', x: 'Deux chambres et un séjour : le format le plus répandu, où l’on peut encore contenir un foyer à une seule pièce.' },
      { i: 'Appartements', v: '8 453, soit 80,9 %', x: 'Un départ de voisin, un matelas dans l’ascenseur, un bruit de meubles : la vie de l’immeuble vous concerne.' },
      { i: 'Couples sans enfant', v: '2 311, soit 24,4 % des ménages', x: 'La seconde chambre sert de bureau et de couchage d’appoint. C’est elle que l’on oublie de regarder.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 518, soit 12,0 %', x: 'Des retraités actifs, qui voyagent et reçoivent. Leur valise mérite la même attention que celle d’un cadre.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 355, soit 6,4 %', x: 'Aides et soignants entrent chaque jour chez certains : une information partagée protège tout le monde.' },
    ],
    note: 'Ces données proviennent du recensement de 2023 publié par l’Insee. Elles n’établissent aucun lien de cause à effet avec l’insecte. Pour mesurer le phénomène à l’échelle du pays, consultez les sources rassemblées dans notre [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Avant ou après les clés : choisir le traitement des punaises de lit selon votre logement à Bourg-la-Reine',
    intro: 'Vide, meublé, en vente, prêté : la situation du logement compte presque plus que son plan.',
    lignes: [
      { l: 'Appartement acheté, encore vide', risque: 'Plinthes, prises, placards laissés par le vendeur', methode: 'Inspection, puis **vapeur sèche** ou insecticide en fissure si une trace est confirmée', preparer: 'Repousser la livraison des lits de quelques jours' },
      { l: 'Studio meublé autour de la gare', risque: 'Canapé convertible, matelas du bailleur', methode: '**Neige carbonique** sur les couchages entre deux baux', preparer: 'Couper les relocations jusqu’à la seconde visite' },
      { l: 'Trois-pièces avec chambre d’amis', risque: 'Lit d’appoint, matelas gonflable, sac de couchage', methode: 'Froid sur la literie, contrôle des rangements', preparer: 'Sortir les couchages pliés de leurs sacs, sur place' },
      { l: 'Logement d’une personne aidée chaque jour', risque: 'Lit, fauteuil, linge manipulé par plusieurs personnes', methode: 'Cryogénie et vapeur, sans résidu près du couchage', preparer: 'Afficher la date du passage à côté du téléphone' },
      { l: 'Pavillon de Mirebeau ou du Petit-Chambord', risque: 'Palier, sous-sol habité, chambres d’enfants devenus grands', methode: 'Tour complet des lits, traitement des pièces atteintes', preparer: 'Ouvrir les chambres inoccupées, chauffer normalement' },
      { l: 'Logement social des Bas-Coquarts', risque: 'Chambres contre la gaine, voisin de palier', methode: 'Protocole **mixte** si l’infestation est établie', preparer: 'Transmettre le signalement au bailleur, garder le double' },
    ],
    fin: 'Vous n’avez pas encore signé, ou vous signez demain ? Appelez au 07 68 07 72 19 : le chiffrage est gratuit, et une [détection canine](/blog/detection-canine-punaises-de-lit) peut être proposée sur devis pour lever un doute.',
  },
  guide: {
    titre: 'Sept situations réginaburgiennes et la bonne réponse aux punaises de lit',
    intro: 'D’un compromis de vente à un matelas gonflable, les occasions de croiser l’insecte ne préviennent pas. Celles-ci reviennent à Bourg-la-Reine, et chacune a sa solution.',
    blocs: [
      {
        t: 'Visiter pour acheter : la question à poser entre la chaudière et les charges',
        paras: [
          'On interroge le vendeur sur le ravalement, la taxe foncière, le voisinage. On ose rarement lui demander s’il a déjà eu des punaises de lit. Posez la question calmement, comme les autres. La réponse importe, le ton aussi : une hésitation, un regard vers la chambre, une phrase vague valent une seconde visite.',
          'Lors de celle-ci, demandez à voir la pièce de nuit lit écarté du mur. Un vendeur qui n’a rien à cacher acceptera. Cherchez des points noirs sur la plinthe, une housse intégrale posée sur chaque matelas, des pièges sous les pieds du lit. Une housse n’est pas un aveu, mais elle mérite une explication.',
          'Le logement a été traité par le passé ? Bonne nouvelle, si les documents existent. Une attestation datée, le nombre de passages, le nom des pièces : ces éléments vous renseignent mieux qu’une promesse. En l’absence de papier, faites inspecter avant d’emménager plutôt qu’après. Notre page [traitement des punaises de lit](/services/punaises-de-lit) indique ce que comprend une intervention sérieuse, et vous aide à lire le document que l’on vous tend. Un appartement vide se contrôle vite, et les lits n’y sont pas encore. Si l’acte est déjà signé, ne perdez pas de temps en reproches ; datez vos constats, photographiez, et parlez-en à votre notaire.',
        ],
      },
      {
        t: 'Le voisin déménage : ce que l’on entend à travers la cloison',
        paras: [
          'Des tiroirs, du ruban adhésif, un matelas qui frotte dans l’escalier. L’appartement d’à côté se vide. Ce jour-là, vous avez une fenêtre d’observation que vous ne retrouverez pas avant longtemps. Descendez au local à encombrants : un sommier emballé et marqué « punaises » explique bien des choses.',
          'Privé de son dormeur, l’insecte peut jeûner plusieurs mois, ou chercher un repas ailleurs en suivant un tuyau. Dans les semaines qui suivent le départ, regardez votre propre lit un peu plus attentivement, surtout si votre chambre touche la sienne. Nul besoin d’alarmer l’étage pour autant. Un contrôle par semaine, le même jour, suffit jusqu’à la fin du mois.',
          'Si vous savez que le logement était touché, prévenez le syndic ou le propriétaire **avant** l’arrivée du prochain occupant. Un appartement vide se traite dans de bonnes conditions, sans meuble à déplacer ni famille à reloger dans le salon. La même démarche, menée trois mois plus tard, demandera deux préparations, deux rendez-vous et une conversation bien plus difficile. Rappelez simplement les faits : la date, la chambre concernée, ce que vous avez vu.',
        ],
      },
      {
        t: 'Infirmière, kinésithérapeute, aide de vie : cinq passages par jour dans la même chambre',
        paras: [
          'Quand la dépendance s’installe, la chambre devient un lieu de travail. On y pose une mallette, un blouson, un gilet, on s’assoit au bord du lit pour prendre une tension. Si une punaise est découverte, chacun de ces professionnels doit l’apprendre par la famille, et non par ses propres boutons.',
          'Une affichette suffit, à côté du planning. Elle indique la date du traitement, l’endroit où poser les affaires, la consigne pour le linge. Installez une chaise en plastique et un portemanteau dans l’entrée. Demandez à l’équipe de ne pas emporter de linge souillé d’un domicile à l’autre, et de vous prévenir si une tache nouvelle apparaît sur l’alèse. Le lit médicalisé reste en place : son sommier métallique se nettoie et s’inspecte bien, à condition de pouvoir en faire le tour.',
          'Signalez-nous le matériel présent, matelas à air, lève-personne, perfusion, ainsi que les heures de soin. Le rendez-vous se cale dans un creux de la journée. Les méthodes sans résidu, froid et vapeur, ont ici tout leur intérêt. Prévoyez que la personne s’installe dans une autre pièce le temps de la séance, dans un siège déjà contrôlé, avec quelqu’un qu’elle connaît. Le médecin garde la main sur tout ce qui touche à la peau : un bouton gratté chez un patient fragile se montre sans tarder. Et si la situation relève de l’**urgence**, dites-le dès le premier mot au téléphone.',
        ],
      },
      {
        t: 'Matelas gonflable, futon, lit de camp : la literie qui dort dans un sac',
        paras: [
          'Près d’un ménage sur quatre est ici un couple sans enfant. La deuxième chambre accueille un bureau, un vélo d’appartement et, trois fois l’an, des amis. Dans les pavillons, c’est l’ancienne chambre du fils parti faire ses études, intacte, avec sa couette d’adolescent. On sort alors le matelas gonflable de la penderie, on déroule un futon, on prête un duvet. Le lendemain, tout se replie sans un regard.',
          'Inversez l’ordre. À la fin du séjour, on lave, on vérifie, puis on range. Un matelas gonflable se dégonfle à la lumière, valve et surface floquée comprises ; son sac en toile se retourne. Le futon se bat dehors et s’examine le long des coutures. Les draps partent à 60 °C sans passer par la panière commune.',
          'Écrivez la date sur une étiquette attachée à la poignée. La fois suivante, vous saurez quand la literie a servi et qui l’a utilisée. C’est aussi le moment de se demander si l’objet vaut sa place : un futon hors d’âge, plié depuis dix hivers au fond d’un placard, offre à l’insecte des plis qu’aucun aspirateur n’atteint. Une [housse adaptée](/blog/housse-anti-punaises-de-lit) protège bien le matelas d’un vrai lit d’amis, moins une literie que l’on roule.',
        ],
      },
      {
        t: 'Une inspection d’un quart d’heure, montre en main',
        paras: [
          'Minute zéro : fermez la porte, allumez tout, prenez une lampe et un rouleau de ruban adhésif transparent. Minute deux : l’oreiller, la taie, le coin du drap-housse côté mur. Minute quatre : les quatre angles du matelas, l’étiquette, les poignées cousues. Chaque suspect se colle sur le ruban, que l’on replie sur lui-même.',
          'Minute sept : le sommier. Soulevez, calez, éclairez par-dessous, suivez les agrafes. Minute dix : la tête de lit, puis le chevet, tiroir ôté. Minute douze : la plinthe sur la longueur du lit, la prise la plus proche, le bas du rideau. Minute quinze : photo du ruban sur une feuille blanche, lit remis en place. Gardez la feuille : elle porte la date, l’endroit et la première preuve de votre dossier.',
          'Ne débordez pas. Au-delà d’un quart d’heure, on se met à voir des punaises dans les peluches de laine et les miettes. Si rien n’est apparu, recommencez une semaine après, au même endroit et dans le même ordre. Deux inspections courtes, bien menées, renseignent davantage qu’un après-midi à retourner la pièce. Des grains noirs mais secs, des carapaces rondes, un insecte à longues antennes : envoyez tout de même l’image, l’identification ne coûte rien. Vous pouvez la préparer avec notre article sur les [taches noires](/blog/taches-noires-draps-punaises-de-lit).',
        ],
      },
      {
        t: 'Bailleur d’un studio : passer une nuit dans ce que l’on loue',
        paras: [
          'Vous louez un petit logement près du RER et vous ne l’avez pas vu habité depuis la signature. Entre deux baux, dormez-y. L’idée fait sourire, mais une nuit sur place apprend ce qu’aucune photo d’annonce ne montre : le lit qui grince, la lumière du palier, la plinthe disjointe derrière l’oreiller.',
          'Au réveil, regardez les draps. Ouvrez le convertible, retournez les coussins, notez ce qui serait à remplacer. Emportez aussi une lampe : le dessous d’un évier et l’arrière d’un radiateur racontent l’entretien réel du studio. Un sommier à lattes nues se surveille mieux qu’un modèle tapissé ; une tête de lit lisse, mieux qu’un capiton. Ces choix coûtent peu au moment de renouveler l’équipement.',
          'Si votre locataire vous signale des piqûres, répondez le premier jour. La loi du 6 juillet 1989 vous oblige à fournir un logement exempt de nuisibles, et une réaction rapide limite l’étendue du traitement des punaises de lit. Demandez les photos, faites établir un devis, proposez deux dates. Évitez le débat sur l’origine de l’insecte : il est rarement tranché, et la colonie grandit pendant que l’on argumente. L’attestation remise à la fin rassurera aussi le locataire suivant. Pour le montant à prévoir, la page [prix du traitement](/tarifs/punaises-de-lit) évite les mauvaises surprises.',
        ],
      },
      {
        t: 'Le retraité voyageur : croisière, cure, petits-enfants à l’autre bout du pays',
        paras: [
          'Un habitant sur huit environ a entre 65 et 79 ans, et cet âge est celui des départs hors saison. Autocar, hôtel d’étape, chambre chez les enfants : quinze jours, quatre lits. La même vigilance que pour un voyage d’affaires s’impose, avec plus de temps pour bien faire.',
          'Au départ, choisissez une valise claire et rigide, dont l’intérieur se nettoie d’un coup d’éponge. En route, gardez-la fermée et hors du lit. Au retour, vous avez l’avantage de ne pas devoir travailler le lendemain : défaites le bagage au calme, dans la salle de bains, triez en trois tas, lancez la première machine à 60 °C avant même le courrier.',
          'Le livre du voyage, le chapeau de paille et la trousse de toilette ont eux aussi dormi au pied d’un lit inconnu. Les objets souples et peu fragiles prennent trois jours de congélateur à −20 °C ; les autres s’essuient et s’éclairent. Notez ensuite dans l’agenda une vérification du matelas chaque dimanche pendant un mois. Si les petits-enfants viennent dormir dans l’intervalle, regardez leur lit avant et après, sans leur en faire toute une histoire.',
          'Un doute pendant le séjour ? Demandez une autre chambre et prenez une photo du matelas avant de quitter la première. Vous raconterez l’épisode avec le sourire au repas suivant, et vos amis de croisière penseront à vérifier leurs propres bagages. Les bons gestes sur place sont décrits dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Appartement tout juste acheté à Bourg-la-Reine : les étapes types d’un traitement des punaises de lit',
    intro: 'Imaginons un couple qui reçoit les clés d’un trois-pièces un vendredi. Dans la chambre vide, des points noirs bordent la plinthe.',
    etapes: [
      { t: 'Vendredi, la lampe', x: 'Avant de mesurer les rideaux, ils éclairent les bas de murs et photographient. L’image nous parvient avec le plan du logement.' },
      { t: 'Le camion attendra', x: 'Les lits et le canapé restent dans l’ancien appartement. Un devis gratuit est établi pour les pièces à traiter.' },
      { t: 'Premier passage dans le vide', x: 'Sans meubles, chaque plinthe est accessible. Le technicien traite les fentes, les prises et les placards, puis explique ce qu’il a trouvé.' },
      { t: 'L’emménagement, prudent', x: 'Les meubles arrivent, inspectés un par un. Le couple dort dans sa chambre, afin de ne pas entraîner un survivant vers le salon.' },
      { t: 'Second passage', x: 'Dix à quinze jours après le premier. Le lit, désormais présent, est contrôlé à son tour, et les larves écloses sont visées.' },
      { t: 'Le dossier de l’appartement', x: 'Devis, attestation et garantie d’un an rejoignent l’acte de vente. Ils serviront peut-être au prochain acheteur.' },
    ],
  },
  choisir: {
    titre: 'Bourg-la-Reine : à quoi reconnaît-on une bonne entreprise contre les punaises de lit ?',
    intro: 'Vous avez posé des questions au vendeur, au bailleur, au déménageur. Gardez-en quelques-unes pour l’entreprise.',
    criteres: [
      { t: 'Elle confirme avant de vendre', x: 'Une photo, un insecte sur du ruban : l’identification vient d’abord. Pas de traitement proposé sur la foi d’un seul bouton.' },
      { t: 'Elle chiffre par écrit', x: 'Le devis est gratuit et reçu avant le rendez-vous. Le tarif débute à **290 € TTC** en studio ou T1, second passage compris.' },
      { t: 'Elle sait travailler avec d’autres', x: 'Soignants, syndic, locataire, notaire : une société de désinsectisation organisée adapte ses horaires et ses documents.' },
      { t: 'Elle présente ses certificats', x: 'Le **Certibiocide** concerne la personne qui manipule le produit. Un exterminateur habitué à cette demande la devance.' },
      { t: 'Elle parle du deuxième rendez-vous dès le premier', x: 'Les deux dates figurent dans votre agenda avant que la première séance commence.' },
      { t: 'Elle laisse une trace', x: 'Attestation datée, pièces nommées, garantie d’un an. Vous saurez encore ce qui a été fait lorsque vous vendrez.' },
    ],
  },
  faq: [
    { q: 'Le vendeur d’un appartement doit-il signaler des punaises de lit ?', a: 'La loyauté l’exige, et un silence peut nourrir un litige après la vente. Posez la question pendant la visite et demandez une réponse écrite, avec les attestations s’il y a eu traitement. Pour connaître vos droits dans une situation précise, adressez-vous à votre notaire. De votre côté, faites contrôler le logement vide avant de livrer vos lits.' },
    { q: 'Peut-on faire traiter un appartement vide contre les punaises de lit ?', a: 'Oui, et c’est même un bon moment, car toutes les plinthes sont accessibles. Le technicien inspecte les fissures, les prises et les placards, puis traite les zones suspectes. Les deux passages restent nécessaires. Comme un insecte à jeun peut patienter plusieurs mois, laisser le logement fermé ne remplace jamais l’intervention.' },
    { q: 'Un lit médicalisé peut-il être traité ?', a: 'Un lit placé dans un domicile se contrôle et se traite comme un autre, avec des précautions. Prévenez-nous de la présence d’un moteur ou d’un matelas à air, et demandez l’avis du loueur du matériel. La personne s’installe ailleurs pendant la séance. Le froid et la vapeur évitent de déposer un produit près de sa peau.' },
    { q: 'Où trouve-t-on des punaises sur un matelas gonflable ?', a: 'Plutôt autour que dessus. Vérifiez la valve, les soudures, la surface floquée, puis le sac de rangement et la pompe. Ce type de matelas se pose à même le sol, ce qui rapproche le dormeur des plinthes. Après usage, essuyez-le, examinez-le dégonflé et rangez-le dans un bac fermé plutôt que dans sa toile d’origine.' },
    { q: 'Mon ancien voisin avait des punaises : suis-je concerné ?', a: 'Peut-être, surtout si vos chambres se touchent. Contrôlez votre lit et la plinthe du mur commun, puis recommencez chaque semaine pendant un mois. Informez le syndic ou le propriétaire pour que le logement vide soit examiné avant une nouvelle occupation. Sans trace chez vous, aucun traitement préventif n’est utile.' },
    { q: 'Vaut-il mieux traiter avant ou après les peintures ?', a: 'Avant. Peindre par-dessus une fissure habitée fait disparaître les taches, pas les insectes. Faites inspecter le logement vide, attendez la fin des deux passages, puis rebouchez, enduisez et peignez. Une teinte claire au bas des murs aidera vos contrôles. Prévenez le peintre du calendrier pour qu’il ne ferme pas trop tôt les plinthes.' },
  ],
}
export default plus
