import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93063',
  signes: {
    titre: 'Vérifier soi-même la présence de punaises de lit à Romainville',
    intro: 'Dans une ville où 29,8 % des logements ont été achevés entre 2006 et 2020, on hésite à y croire. Ces six repères aident à passer du soupçon à la certitude, sans rien démonter. Pour les plus petits indices, voyez aussi [reconnaître les œufs](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer).',
    items: [
      'Six pattes, deux antennes, un corps aplati de 5 à 7 mm. Dans un appartement récent, sans fissure, elle se rabat sur le lit lui-même : regardez sous l’agrafage du sommier tapissier.',
      'Cinq stades séparent la jeune larve de l’adulte, de 1,5 à 4,5 mm. Vérifiez les barreaux et les trous de réglage d’un lit bébé acheté d’occasion : elles y tiennent facilement.',
      'Ils adhèrent à leur support et ne roulent pas sous le doigt, contrairement à un grain de sel. Dans les immeubles anciens près de **Saint-Germain**, scrutez les rainures du parquet sous le lit.',
      'Un semis brun foncé, parfois en ligne droite le long d’un passepoil. Regardez aussi l’intérieur des œillets de rideau si la fenêtre touche la tête de lit.',
      'Le corps répond à sa manière : cloque, simple rougeur ou rien du tout. Demandez aux colocataires s’ils ont changé de crème, de lessive ou de lit avant de tirer des conclusions.',
      'Là où tout se concentre, comptez les emplacements plutôt que les insectes : un seul angle du matelas ou les quatre ? La réponse nous aide à estimer l’étendue du travail.',
    ],
  },
  chiffres: {
    titre: 'Romainville a changé de visage : ce que cela implique face aux punaises de lit',
    intro: 'En six ans, la ville a gagné des milliers de foyers. Le recensement de l’Insee en donne la mesure. Il ne parle pas de punaises, mais il montre à quel point les meubles ont circulé.',
    lignes: [
      { i: 'Ménages installés à Romainville', v: '14 710, contre 10 837 en 2017', x: 'Une ville dans la ville. Chaque foyer supplémentaire est venu avec un lit, un canapé et une histoire antérieure.' },
      { i: 'Logements achevés de 2006 à 2020', v: '4 302, soit 29,8 %', x: 'Première période de construction de la commune, devant les années 1946 à 1970. Un bâtiment jeune n’exclut rien ; il réduit seulement le nombre de fissures.' },
      { i: 'Arrivés depuis 2 à 4 ans', v: '3 863 ménages, soit 26,3 %', x: 'Des voisins qui se croisent sans se connaître. Trouver à qui parler sur le palier fait partie du traitement.' },
      { i: 'Propriétaires occupants', v: '6 043, contre 3 695 en 2017', x: 'Des copropriétés toutes neuves, avec un syndic récent et des procédures à inventer avant le premier signalement.' },
      { i: 'Appartements', v: '12 509, soit 80,5 %', x: 'Murs, planchers et conduits partagés : la visite concerne aussi les logements qui entourent le vôtre.' },
      { i: 'Trois-pièces', v: '5 331, soit 36,2 %', x: 'Une chambre d’enfant, une chambre d’adultes et un séjour où l’on s’endort devant un film : trois lieux à inspecter.' },
      { i: 'Locataires HLM', v: '4 840 ménages, présents depuis 15,1 ans en moyenne', x: 'Ils connaissent l’immeuble par cœur. Leur mémoire des travaux et des fuites aide à trouver les passages entre étages.' },
      { i: 'Habitants de 25 à 39 ans', v: '8 629, soit 23,2 %', x: 'L’âge du premier enfant et des achats de seconde main, du berceau à la commode.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 227 chambres', x: 'Une offre modeste, mais un renouvellement quotidien des dormeurs : la vigilance se joue au moment du ménage.' },
    ],
    note: 'Ces nombres sont ceux du recensement 2023 de l’Insee, complétés par le relevé hôtelier du 1er janvier 2026. Ils parlent d’habitat, pas d’insectes. Les études publiques sur les punaises sont rassemblées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Appartement neuf, cité, maison de pente : traiter les punaises de lit à Romainville',
    intro: 'La colline mélange les époques. D’une rue à l’autre, le technicien ne sort pas le même outil en premier. Retrouvez votre logement et préparez seulement ce qui est indiqué.',
    lignes: [
      { l: 'Trois-pièces en résidence neuve', risque: 'Sommier tapissier, dressing, chaise haute', methode: '**Cryogénie** sur la literie, peu de joints à traiter ailleurs', preparer: 'Réunir les textiles de bébé dans une seule machine à 60 °C' },
      { l: 'Appartement du centre ancien', risque: 'Parquet, moulures basses, cheminée décorative', methode: '**Vapeur sèche** dans les rainures, froid sur les assises', preparer: 'Décaler la bibliothèque si elle touche le lit' },
      { l: 'Logement social du Bas-Pays', risque: 'Chambres, coffrages, passages de tuyaux', methode: 'Protocole **mixte**, coordonné avec le gardien', preparer: 'Donner la liste des travaux récents dans la salle de bains' },
      { l: 'Colocation de trois ou quatre chambres', risque: 'Chaque lit, le canapé commun, l’étendoir', methode: 'Toutes les chambres contrôlées à la même date', preparer: 'Désigner une personne qui nous répond pour le groupe' },
      { l: 'Petite maison sur la pente', risque: 'Chambre mansardée, bureau en demi-niveau', methode: 'Froid et vapeur dans les pièces atteintes seulement', preparer: 'Libérer l’accès aux soupentes' },
      { l: 'Chambre d’hôtel', risque: 'Tête de lit, matelas, chariot de linge', methode: 'Neige carbonique, visite des chambres mitoyennes', preparer: 'Mettre les draps à part et prévenir la blanchisserie' },
    ],
    fin: 'La méthode peut évoluer entre le devis et la visite si l’inspection révèle autre chose. Le technicien vous l’explique alors avant de commencer. Pour comprendre ce que fait le froid sur une literie, lisez [la cryogénie en détail](/services/cryogenie-punaises-de-lit).',
  },
  guide: {
    titre: 'Romainville et les punaises de lit : le guide des nouveaux voisins et des anciens',
    intro: 'Emménager le même mois que tout un immeuble, partager un lit de bébé entre amis, voter en assemblée, redormir enfin : sept chapitres pour une ville qui se peuple vite.',
    blocs: [
      {
        t: 'Livraison d’immeuble : quarante canapés dans le même ascenseur',
        paras: [
          'Le jour de la remise des clés, tout se bouscule. Les camions font la queue, l’ascenseur est capitonné de bâches, un matelas attend contre le mur du hall. Au troisième, on se trompe de porte ; au rez-de-chaussée, un inconnu tient la vôtre avec le pied. Romainville a connu ces scènes plus que d’autres : 4 302 de ses logements ont été achevés entre 2006 et 2020.',
          'C’est précisément là que des mobiliers d’origines très différentes se touchent. **Ne laissez pas votre literie stationner dans les parties communes**, même une heure. Faites-la monter en dernier, quand la chambre est prête à la recevoir, encore sous son film. Si le hall est encombré, gardez-la dans le véhicule plutôt que contre le canapé d’un voisin.',
          'Pensez aussi au local des encombrants. La première semaine, il déborde de cartons, de planches et parfois de meubles entiers dont quelqu’un n’a plus la place. La tentation est grande d’y piocher une étagère. Attendez : un objet abandonné pendant un emménagement collectif n’a pas de propriétaire à interroger. Et si vous êtes celui qui jette, écrivez sur l’objet la raison de son départ. Une mention courte, « punaises, ne pas prendre », peut épargner à un inconnu plusieurs semaines de démangeaisons.',
        ],
      },
      {
        t: 'Berceau prêté, commode à langer d’occasion : la puériculture qui circule',
        paras: [
          'Les 25 à 39 ans forment 23,2 % de la population romainvilloise. Entre amis, on se transmet le lit à barreaux, le couffin, le porte-bébé, puis on les récupère pour le suivant. Cette chaîne est généreuse et économique. Elle relie aussi des chambres qui ne se seraient jamais rencontrées.',
          'Un lit de bébé se vérifie en un quart d’heure, démonté sur un drap blanc. Regardez **les trous de réglage de la hauteur**, les roulettes, le dessous du fond en lattes. Pour le matelas, suivez chaque bordure du bout de l’index ; s’il est taché ou déchiré, prenez-en un neuf. Les textiles partent en machine à 60 °C quand l’étiquette le permet. Ceux qui ne le supportent pas passent 72 heures au moins dans un congélateur à −20 °C, dans un sac fermé.',
          'Prêter demande la même honnêteté que recevoir. Si vous avez eu un cas chez vous pendant la grossesse ou depuis, dites-le, même si tout est réglé. Votre amie pourra inspecter en connaissance de cause. Et si une rougeur apparaît chez un nourrisson, parlez-en d’abord au médecin : la peau d’un tout-petit réagit à mille choses. Nos repères se trouvent dans l’article [bébé et punaises de lit](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Friperie, colis, vide-dressing : quand l’insecte voyage dans une manche',
        paras: [
          'On inspecte un fauteuil, on oublie un manteau. Or un vêtement plié dans l’armoire d’une chambre infestée peut transporter un insecte ou des œufs jusque chez l’acheteur. Le risque reste mesuré, car la punaise préfère la literie à la laine d’un pull. Il devient réel quand le colis s’ouvre sur la couette, un soir de fatigue.',
          'Adoptez un circuit fixe : le paquet s’ouvre dans la salle de bains, l’emballage file directement à la poubelle, le vêtement passe **du carton au tambour sans toucher un lit**. Pour les pièces fragiles, soie ou laine, le congélateur remplace la machine. Contrôlez les ourlets, le col, les poches, l’intérieur d’un sac à main ou d’une paire de bottes.',
          'Si vous vendez, rangez votre stock ailleurs que dans la chambre et sous un couvercle fermé. En cas de cas avéré chez vous, suspendez vos annonces jusqu’à la fin du second passage ; ce n’est qu’une pause de quelques semaines. Notre fiche sur le [traitement des vêtements](/blog/traiter-vetements-punaises-de-lit) récapitule les températures et les durées. Le plaisir de chiner reste entier, avec dix minutes de discipline en plus. Dans une famille, confiez cette étape à une seule personne : les paquets ouverts à la hâte par le premier rentré sont justement ceux qui finissent sur un lit. Et gardez les étiquettes de lavage à portée de main, car un manteau feutré par une machine trop chaude ne console personne.',
        ],
      },
      {
        t: 'Colocation : quatre lits, un canapé et une conversation à avoir',
        paras: [
          'Situation type : quatre personnes, un grand appartement près de Carnot, un tableau de tâches sur le réfrigérateur. L’une d’elles se gratte depuis dix jours. Elle hésite à le dire, craint qu’on la montre du doigt, achète un aérosol en cachette. Quand le groupe l’apprend, deux autres chambres sont touchées.',
          'Une colocation tient avec des règles écrites d’avance. Ajoutez-en une au tableau : **tout insecte trouvé se photographie et se partage dans la conversation commune, sans commentaire**. Ensuite, on répartit. L’un écrit au propriétaire, l’autre regroupe les lessives, le troisième prend rendez-vous avec nous. La personne piquée n’a pas à tout porter.',
          'Le jour du passage, chaque porte doit être ouverte. Un colocataire absent laisse sa clé et prépare sa chambre comme les autres, car traiter trois lits sur quatre reviendrait à garder une réserve. Prévoyez aussi l’ordre de passage, de la chambre la plus calme à la plus atteinte, pour que personne ne transporte ses sacs à travers une pièce déjà terminée. L’étendoir et le canapé commun sont inspectés aussi. Quant à la facture, le bail reste la référence : le propriétaire doit fournir un logement exempt de nuisibles. Si l’un des occupants déménage peu après, il emporte une copie de l’attestation et un conseil simple : inspecter son nouveau lit au bout de quinze jours. Même attention à l’arrivée d’un remplaçant : montrez-lui la chambre vide, matelas relevé, et convenez que son mobilier sera regardé avant de monter. La demande surprend une minute, puis paraît évidente à celui qui a déjà vécu l’épisode ailleurs.',
        ],
      },
      {
        t: 'Copropriété récente : ce qu’il faut voter avant le premier cas',
        paras: [
          'Le nombre de propriétaires occupants est passé de 3 695 à 6 043 entre 2017 et 2023. Cela fait des réunions, donc, où l’on parle du portail, des vélos et des charges. Personne n’inscrit « punaises de lit » à l’ordre du jour, de peur d’inquiéter les acheteurs. Le sujet surgit un soir de janvier, dans une salle tendue, et chacun improvise.',
          'Proposez au conseil syndical une fiche d’une page. Qui reçoit le signalement ? Quels logements sont prévenus, et dans quel délai raisonnable ? Qui paie la vérification des voisins ? La règle courante distingue les parties privées, à la charge de chaque propriétaire, et les parties communes, qui relèvent du syndic. **Écrire cette répartition à froid** évite la dispute à chaud.',
          'Demandez ensuite un devis type à une société de désinsectisation, sans attendre l’urgence. Vous connaîtrez la méthode, le nombre de visites et l’ordre des interventions. Voter le principe d’un traitement des punaises de lit par lot, avec contrôle des mitoyens, évite de réunir une assemblée extraordinaire pour un canapé. Le jour venu, il ne restera qu’à fixer une date. Prévoyez aussi l’accès aux gaines techniques : qui détient la clé, et comment la récupérer un samedi ? Ce détail bloque une visite plus sûrement qu’un désaccord. Un dernier point, délicat mais utile : décidez que le nom de l’appartement concerné ne sera jamais affiché. Les habitants parlent plus tôt quand ils savent que leur porte ne deviendra pas un sujet de conversation. C’est tout l’immeuble qui y gagne, y compris ceux qui ne seront jamais piqués.',
        ],
      },
      {
        t: 'Quinze ans d’étage : les anciens savent par où ça passe',
        paras: [
          'Dans le parc social de Romainville, l’ancienneté moyenne atteint 15,1 ans. Ces habitants se souviennent de la colonne refaite, du dégât des eaux, du trou laissé derrière le radiateur après le remplacement des tuyaux. Aucun plan officiel ne contient ces détails. Pour nous, ils sont précieux.',
          'Avant la visite, faites appel à cette mémoire. Notez les travaux qui ont traversé un mur ou un plancher, même il y a dix ans, et **montrez-nous les rustines** : plaque vissée, mousse expansée, plâtre qui s’effrite. Un passage entre deux appartements se trouve parfois sous l’évier, loin du lit. Le technicien décidera s’il doit être traité ou simplement surveillé. Votre bailleur a lui aussi des archives utiles ; la page [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) explique comment le saisir.',
          'Proposez à une voisine que l’on écoute d’accompagner l’information dans l’escalier. Une parole de confiance ouvre plus de portes qu’une affiche. Elle peut rappeler que l’insecte ne vise ni les pauvres ni les négligents, que les visites sont discrètes, que les affaires ne seront pas jetées. Si une personne refuse par crainte, laissez-lui un peu de temps et une photo de l’insecte. Elle rappellera plus facilement si personne n’a haussé le ton. Quant au rangement, inutile de tout sortir des placards avant que l’on vous le demande : en quinze ans, on accumule, et la priorité reste le périmètre des couchages. Les cartons du haut de l’armoire peuvent attendre le verdict de l’inspection.',
        ],
      },
      {
        t: 'Après le traitement : réapprendre à dormir',
        paras: [
          'On parle des œufs, des plinthes, des sacs. On parle moins de la nuit qui suit, les yeux ouverts, à guetter chaque frisson. Un grain de poussière devient suspect, un fil noir fait bondir. Cette vigilance est normale. Elle s’éteint d’autant plus vite qu’on lui donne **un cadre et une fin**.',
          'Fixez un rendez-vous hebdomadaire avec votre matelas, le dimanche matin par exemple, cinq minutes à la lumière du jour. Le reste de la semaine, ne cherchez pas. Des draps clairs et une housse unie rendent le contrôle facile. Notez « rien » sur un calendrier : voir ces mots s’aligner rassure mieux qu’une énième lessive. Évitez les poudres et répulsifs achetés dans l’angoisse, qui compliquent la lecture des traces. Remettez aussi la chambre dans son état habituel dès que nous vous y autorisons, tableau au mur et livre sur le chevet. Une pièce vidée, aux meubles alignés comme dans un entrepôt, rappelle l’ennemi chaque soir.',
          'Une démangeaison sans trace n’est pas forcément une rechute. La peau peut rester sensible, le stress aussi démange. Si un insecte ou une tache nouvelle apparaît dans une pièce traitée, prévenez-nous : la garantie d’un an existe pour cela. Les causes possibles d’un retour sont expliquées dans [pourquoi les punaises reviennent](/blog/punaises-de-lit-reviennent-apres-traitement). Et si l’inquiétude vous empêche durablement de dormir, parlez-en à votre médecin. Le traitement des punaises de lit s’occupe de la chambre ; votre repos mérite la même attention.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Romainville : un exemple, du doute au dernier contrôle',
    intro: 'Imaginons un couple et son bébé, dans un trois-pièces livré récemment, au quatrième étage. Le lit à barreaux vient d’une amie ; la chambre des parents présente les premières taches.',
    etapes: [
      { t: 'Jour du doute', x: 'Un insecte collé sur un ruban adhésif, une photo, un message. Nous confirmons l’espèce et demandons l’âge de l’enfant, pour adapter la méthode.' },
      { t: 'Proposition chiffrée', x: 'Vous recevez un devis écrit et gratuit. Il précise les pièces, l’outil prévu et les deux visites. Prenez le temps d’en parler à deux.' },
      { t: 'Avant la visite', x: 'Une machine à 60 °C par jour, le berceau laissé monté, les jouets de lit au congélateur. Vous prévenez l’amie qui a prêté le lit.' },
      { t: 'Visite numéro un', x: 'Inspection des deux chambres et du canapé, puis froid et vapeur, sans insecticide près du berceau. Nous vous montrons chaque point traité.' },
      { t: 'Visite numéro deux', x: 'Entre dix et quinze jours après, le technicien reprend les mêmes endroits. Les œufs restants ont éclos, les larves n’ont pas eu le temps de grandir.' },
      { t: 'La vie reprend', x: 'Attestation en main, vous pouvez rendre le lit à barreaux. Durant un an, un signe dans une pièce traitée nous fait revenir au titre de la garantie.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Romainville : comment reconnaître une bonne entreprise',
    intro: 'Un site soigné ne prouve pas grand-chose. Une réponse claire, si. Voici ce qu’il faut entendre avant d’ouvrir sa porte.',
    criteres: [
      { t: '« Montrez-moi l’insecte »', x: 'L’identification vient en premier. Un exterminateur consciencieux préfère perdre un chantier que traiter un appartement pour des moucherons.' },
      { t: '« Voici le prix, par écrit »', x: 'Notre base est de **290 € TTC** pour un studio ou un T1. Pour un trois-pièces, le devis est gratuit et vous parvient avant le déplacement.' },
      { t: '« Nous reviendrons »', x: 'Deux passages compris, à dix à quinze jours d’écart. Si l’on vous assure qu’une seule visite suffit, demandez ce que deviennent les œufs.' },
      { t: '« Pas de produit ici »', x: 'Près d’un berceau ou d’un aquarium, le froid et la vapeur évitent l’insecticide. L’entreprise doit savoir le proposer sans que vous insistiez.' },
      { t: '« Voici mon certificat »', x: 'Le **Certibiocide** atteste une formation à l’emploi des biocides. Le technicien l’a avec lui ou peut l’envoyer avant sa venue.' },
      { t: '« Vous aurez un papier »', x: 'Une attestation avec date, pièces et garantie d’un an. En copropriété, elle rassure le syndic ; en location, elle clôt le dossier.' },
    ],
  },
  faq: [
    { q: 'Un immeuble neuf de Romainville peut-il être infesté dès la livraison ?', a: 'Le bâtiment ne l’est pas, mais les meubles qui y entrent peuvent l’être. Une punaise arrive dans un canapé, un sommier ou un carton de linge, puis gagne la pièce voisine. Contrôlez votre propre literie avant de la monter et signalez tout insecte au syndic. Agir pendant les premières semaines limite la propagation entre logements. Un traitement des punaises de lit porte alors sur une ou deux pièces.' },
    { q: 'Comment vérifier un lit à barreaux d’occasion ?', a: 'Démontez-le entièrement sur un drap blanc, en plein jour. Inspectez les trous de vis, les rainures, les roulettes et le dessous du fond. Lavez les textiles à 60 °C et préférez un matelas neuf si l’ancien est abîmé. Au moindre point noir groupé, laissez le lit hors de la chambre et envoyez-nous une photo.' },
    { q: 'Un vêtement de seconde main peut-il apporter des punaises de lit ?', a: 'Oui, même si la literie reste le moyen de transport le plus classique. Ouvrez les colis loin du lit, vérifiez les coutures, puis lavez à 60 °C. Pour un tissu délicat, un passage au congélateur à −20 °C pendant 72 heures au moins convient. Une fois traité, le vêtement peut rejoindre votre armoire sans autre précaution.' },
    { q: 'La copropriété peut-elle m’obliger à laisser entrer un technicien ?', a: 'Pour une partie privée, l’accord de l’occupant reste la règle ; en cas de blocage, le syndic vous dira quels recours prévoit le règlement. En pratique, mieux vaut accepter un contrôle : il est rapide, ne vous engage à aucun traitement et vous évite de découvrir l’insecte plus tard, une fois bien installé.' },
    { q: 'Je me gratte encore après le traitement : est-ce que tout recommence ?', a: 'Pas nécessairement. Les anciennes piqûres peuvent démanger, et une larve tardive peut éclore avant la deuxième visite. Cherchez une preuve : insecte vivant, mue ou point noir sur un drap propre. Sans trace, attendez le contrôle prévu. Avec une trace, envoyez-nous une photo, et nous vérifierons la pièce concernée.' },
    { q: 'Peut-on faire traiter une seule chambre dans une colocation ?', a: 'Oui, si les autres ont été inspectées et ne montrent aucune trace. Le contrôle, lui, doit porter sur toutes les pièces, canapé commun compris. Les colocataires se prêtent des coussins, regardent un film sur le même lit, partagent la lessive : ne regarder qu’une porte reviendrait à parier sur le silence des autres.' },
  ],
}
export default plus
