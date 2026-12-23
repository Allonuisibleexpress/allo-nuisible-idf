import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75115',
  signes: {
    titre: 'Punaises de lit à Paris 15e : l’enquête commence par six petites pièces à conviction',
    intro: 'Un bon enquêteur ne déplace rien avant d’avoir regardé. Mettez des chaussettes claires, posez la couette dans la baignoire et relevez les indices dans l’ordre des photos ci-dessous.',
    items: [
      'Suspect numéro un : ovale, sans ailes, le dos couleur caramel brûlé. Dans une **tour du Front de Seine**, cherchez-le derrière le panneau de tête de lit accroché au mur.',
      'Plus jeunes, plus claires, plus rapides à disparaître. Éclairez l’élastique du drap-housse et les œillets du matelas : une larve s’y tient à l’abri du poids du dormeur.',
      'L’indice le plus discret. Dans un parquet à petits carreaux de l’après-guerre, une lame descellée au pied du lit peut en cacher une rangée.',
      'La signature. Un semis brun sur le bord du sommier, parfois sur le rideau ou l’abat-jour. Un coton humide la fait virer au rouille.',
      'Un témoignage, pas une preuve. Relevez qui est marqué, où et depuis quand : dans une fratrie, l’un peut avoir vingt boutons et l’autre aucun.',
      'La planque. Insectes, débris et pontes mêlés, ici dans un angle de cadre. À **Grenelle**, dans une chambre de service, elle se situe parfois sous le lavabo-meuble voisin du lit.',
    ],
  },
  chiffres: {
    titre: 'Paris 15e à la loupe : ce que ses 125 120 foyers changent à la lutte contre les punaises de lit',
    intro: 'Le 15e est une ville dans la ville. Tout y est présent en grande quantité, familles comme célibataires, tours comme petits immeubles. Le choix ci-dessous retient les grandeurs qui pèsent sur un chantier.',
    lignes: [
      { i: 'Logements de 1946 à 1970', v: '31 221, soit 25,1 %', x: 'Première période de construction de l’arrondissement, de justesse. Parquet collé, radiateurs en niche et coffres de volets orientent la recherche.' },
      { i: 'Logements de 1971 à 1990', v: '31 195, soit 25,0 %', x: 'Presque à égalité avec la précédente : placards sur rail et gaines filantes s’ajoutent à la liste des points d’accès.' },
      { i: 'Chambres d’hôtel', v: '7 704, dans 107 hôtels', x: 'Leur remplissage varie avec les salons. Un contrôle se programme dans le creux entre deux événements.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '20 013, soit 16,0 %', x: 'L’ascenseur porte des meubles chaque week-end. Emballez les vôtres, et n’adossez pas un matelas nu aux parois.' },
      { i: 'Deux-pièces', v: '40 276, soit 32,3 %', x: 'La porte de la chambre reste ouverte et le canapé fait face au lit : les deux se contrôlent dans la même heure.' },
      { i: 'Studios et logements d’une pièce', v: '29 145, soit 23,4 %', x: 'Ils relèvent de notre premier tarif. Leur point faible est le rangement logé sous le lit, à vider en priorité.' },
      { i: 'Femmes seules', v: '40 998, soit 32,8 % des ménages', x: 'Un foyer sur trois environ. Nous portons sommier et armoire, vous n’avez pas à demander de l’aide.' },
      { i: 'Couples avec enfants', v: '19 407, soit 15,5 %', x: 'Autour des enfants gravitent un sac de sport, un doudou, un lit d’ami : dressez l’inventaire avant la visite.' },
      { i: 'Personnes de 80 ans ou plus', v: '13 741, soit 6,0 % des habitants', x: 'Un départ en établissement ou un retour à domicile déplace des meubles anciens, à examiner avant transport.' },
      { i: 'Résidences de tourisme', v: '6 établissements, 1 765 places', x: 'De vrais petits appartements, avec canapé convertible : le contrôle dure plus longtemps que dans une chambre simple.' },
    ],
    note: 'Repères publiés par l’Insee : recensement 2023, hébergements au 1er janvier 2026. Ils situent les lieux où l’on dort, sans rien dire du nombre d’insectes. Pour l’enquête de santé menée à l’échelle du pays, rendez-vous sur le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Paris 15e : une méthode pour chaque type d’appartement',
    intro: 'Dans un arrondissement de cette taille, deux voisins peuvent vivre dans des bâtiments séparés par un siècle. Le tableau relie le bâti, la cachette et l’outil.',
    lignes: [
      { l: 'Appartement en tour, Front de Seine', risque: 'Panneau de lit mural, convecteur, gaine de palier', methode: 'Protocole **mixte**, inspection au-dessus et au-dessous', preparer: 'Demander au syndic l’ouverture de la gaine' },
      { l: 'Chambre de service à Grenelle', risque: 'Lit de quatre-vingt-dix, coin lavabo, couloir partagé', methode: '**Cryogénie** sur l’ensemble du mobilier', preparer: 'Avertir les occupants du même couloir' },
      { l: 'Trois-pièces d’après-guerre, Saint-Lambert', risque: 'Coffre de volet roulant, parquet à petits carreaux, cosy', methode: '**Vapeur sèche** au sol, froid sur les literies', preparer: 'Relever les volets et dégager les niches' },
      { l: 'Résidence récente de Javel', risque: 'Lit-coffre, dressing ouvert, prise derrière le chevet', methode: 'Neige carbonique, sans humidifier les cloisons', preparer: 'Vider le coffre du lit dans des sacs numérotés' },
      { l: 'Hôtel proche de la porte de Versailles', risque: 'Bagagerie, tête de lit, chambres communicantes', methode: 'Froid, puis examen des chambres attenantes', preparer: 'Transmettre le planning et les numéros concernés' },
      { l: 'Logement social près des Maréchaux', risque: 'Lits superposés, canapé du salon, placard d’entrée', methode: 'Traitement de tous les couchages en une visite', preparer: 'Écrire au bailleur, choisir un jour sans école' },
    ],
    fin: 'Pour une seule pièce à vivre, comptez à partir de 290 € TTC, les deux passages compris. Le traitement des punaises de lit d’un appartement familial est évalué sur photos, gratuitement, avant que quiconque ne se déplace. La liste des éléments pris en compte se trouve dans nos [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'La vie de famille, de bureau et de voisinage dans le 15e, sans punaises de lit au programme',
    intro: 'Une soirée pyjama, un canapé livré, une jeune fille au pair, un salon qui remplit les hôtels. Le quotidien de l’arrondissement offre sept occasions de bien faire.',
    blocs: [
      {
        t: 'Samedi, six enfants dorment au salon',
        paras: [
          'Les duvets s’étalent, les oreillers volent, les peluches changent de propriétaire. À minuit, personne ne sait plus à qui appartient le sac à étoiles. Une soirée pyjama ne mérite aucune angoisse, seulement un peu d’organisation en amont, que les enfants accepteront d’autant mieux qu’elle ressemble à un jeu.',
          'Fournissez le couchage au lieu de demander qu’on l’apporte. Des tapis en mousse lisse, des couvertures sorties de la machine, un oreiller par invité. Chacun range ses affaires dans un **grand sac plastique à son prénom**, posé dans l’entrée. Au matin, après les crêpes, tout le linge part ensemble à 60 °C et les tapis s’essuient avant de regagner leur placard.',
          'Si c’est votre enfant qui rentre de chez un copain, demandez-lui où il a dormi, sur quoi, et s’il a prêté son doudou. Vous n’êtes pas obligé d’inspecter ses bras devant lui. Et si, la semaine suivante, un autre parent appelle pour parler de punaises, remerciez-le de sa franchise. Prévenez à votre tour les familles présentes ce soir-là. Un message à cinq destinataires évite cinq histoires racontées à moitié.',
        ],
      },
      {
        t: 'Le canapé arrive, l’ancien repart : ce que fait le camion',
        paras: [
          'La commande est passée en ligne, la livraison prévue entre huit heures et midi. Dans la même tournée, le véhicule dépose des meubles neufs et reprend des matelas usagés. Tous les transporteurs ne les séparent pas de la même façon. Il ne vous coûte rien de poser la question au moment du rendez-vous : la reprise se fait-elle sous housse, dans un compartiment à part ?',
          'À la réception, refusez l’emballage déchiré. Déballez sur le palier ou dans l’entrée, sur un sol dur, et regardez les pieds, la toile de fond et la glissière des housses avant de signer. Un meuble neuf n’a encore servi à personne ; il peut en croiser un **dans le dernier kilomètre**. Cette vérification prend deux minutes et vous laisse une trace écrite en cas de réserve.',
          'Pour l’ancien, soyez loyal. Un canapé suspect ne se cède pas à une association, ne se vend pas sur une application et ne part pas dans une tournée sans avertissement. Emballez-le entièrement, écrivez le motif dessus. Vous hésitez encore à vous en séparer ? Une assise de bonne qualité se traite au froid, comme l’explique notre page sur la [cryogénie](/services/cryogenie-punaises-de-lit).',
        ],
      },
      {
        t: 'Au pair au sixième étage : la chambre du haut fait partie de la famille',
        paras: [
          'Dans les immeubles de rapport de Grenelle et de Vaugirard, la chambre de service loge parfois une jeune personne qui garde les enfants. Elle descend le matin, remonte le soir, plie leur linge sur son lit quand il pleut. Deux logements, un seul foyer. Les punaises, elles, ne font aucune différence entre l’étage noble et les toits.',
          'Le jour de son arrivée, visitez la chambre ensemble, matelas levé, tiroirs ouverts. Montrez-lui une photo de l’insecte : dans son pays, il porte un autre nom, et elle n’osera peut-être pas demander. Dites clairement que signaler un bouton **ne lui sera jamais reproché**. La crainte de perdre sa place fait perdre des semaines, et c’est toute la maisonnée qui les paie en nuits blanches.',
          'Si l’un des deux logements est atteint, contrôlez l’autre le même jour. Le trajet du linge, les livres du soir et le lit d’appoint les relient. Vous fournissez le logement, c’est donc à vous d’organiser la remise en état. Pensez aussi au couloir du dernier étage : ses autres occupants ont le droit d’être prévenus, avec des mots simples et sans indiquer de nom.',
        ],
      },
      {
        t: 'Quatre nuits par semaine à l’hôtel : la vie en valise cabine',
        paras: [
          'Consultants, techniciens, commerciaux, exposants d’un salon : certains habitants du 15e connaissent mieux les couloirs d’hôtel que leur propre cuisine. À ce rythme, l’inspection du matelas devient un geste de métier. Lampe allumée avant de poser quoi que ce soit, coin de drap relevé, coup d’œil derrière le panneau de tête. Quarante secondes, montre en main.',
          'Choisissez une valise à coque, doublure claire, avec le moins de poches possible. Elle reste fermée la nuit, sur le porte-bagages ou dans la salle d’eau. Le costume voyage dans une housse intégrale et passe une nuit dans la salle de bains avant de retrouver l’armoire. Chez vous, attribuez-lui un emplacement définitif **hors de la chambre**, sur une étagère du couloir ou suspendue dans l’entrée, et n’y dérogez pas les soirs de fatigue.',
          'Tenez la liste de vos hébergements, avec les numéros de chambre. Si des marques apparaissent, elle permettra de prévenir le bon établissement et de comprendre la chronologie. Votre conjoint, qui n’a pas bougé, est piqué lui aussi ? L’insecte est probablement déjà chez vous. Dans ce cas, ne repartez pas lundi avec la même valise et lisez [que faire après l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Repeindre, tapisser, remoquetter : dans quel ordre ?',
        paras: [
          'Un appartement de l’après-guerre se rafraîchit bien : on arrache un papier, on change le revêtement, on pose une tête de lit. Ces travaux offrent de belles occasions de boucher des cachettes. Ils peuvent aussi en créer, quand on recouvre sans regarder ou que l’on colle une moquette par-dessus un parquet douteux.',
          'Avant d’ouvrir le premier pot, décollez un angle de papier derrière le lit et démontez les plaques d’interrupteur, courant coupé. S’il y a des traces, tout s’arrête et l’on traite. Une peinture ne tue pas une colonie, elle **efface les indices** dont le technicien a besoin. La moquette neuve, elle, enferme sous sa thibaude un problème qu’il faudra rouvrir au cutter.',
          'Les murs sont sains ? Alors profitez-en. Passez l’aspirateur dans la rainure du parquet avant de remettre les meubles. Rebouchez les trous de chevilles, recollez les plinthes qui bâillent, préférez un sol lisse à une fibre épaisse dans la chambre. Choisissez une couleur claire autour du lit : elle fera ressortir la moindre ponctuation. Si un traitement des punaises de lit vient d’avoir lieu, attendez la seconde visite pour lessiver et peindre, sauf avis contraire du technicien.',
        ],
      },
      {
        t: 'Du grand appartement à la résidence pour seniors : choisir ce qui suit',
        paras: [
          'Quitter quatre pièces pour en occuper une seule oblige à trier une vie. Le lit reste, le voltaire suit, le guéridon aussi. Les enfants organisent, la personne âgée hésite, et le camion est réservé. Une question manque presque à chaque liste : le mobilier qui part là-bas est-il sain ? Une résidence réunit des dizaines de dormeurs, parfois fragiles, et un fauteuil infesté y ferait vite des dégâts.',
          'Prévoyez l’examen quinze jours avant le départ. Matelas, fauteuil, coussins, rideaux et descente de lit passent en premier, le reste ensuite. Si le matelas est fatigué, offrez-en un neuf, livré directement là-bas. En cas de découverte, prévoyez un traitement des punaises de lit sur place et parlez-en à la direction avant d’emménager. **Un décalage de deux semaines** vaut mieux qu’une arrivée remarquée pour de mauvaises raisons.',
          'Reste l’appartement que l’on vide. Des cousins viennent choisir un souvenir, des voisins récupèrent une lampe. Rien de rembourré ne devrait sortir sans contrôle. Donnez les livres du séjour, gardez ceux de la chambre pour une seconde vérification. Et pour la personne qui déménage, préservez un repère : le même couvre-lit, simplement lavé à 60 °C si le tissu l’accepte, aide à trouver le sommeil dans une pièce nouvelle.',
        ],
      },
      {
        t: 'Un questionnaire vaut mieux qu’une rumeur dans une grande copropriété',
        paras: [
          'Sur une dalle, une information traverse les halls en une soirée et change trois fois de version. « La tour est envahie », dit-on, quand deux appartements sont concernés. Le syndic reçoit alors quarante messages et ne sait plus par où commencer. Un formulaire d’une demi-page remet de l’ordre dans ces échanges.',
          'Cinq cases suffisent : piqûres récentes, insecte vu, taches sur le linge de lit, date du début, accord pour une visite. On y ajoute un numéro de lot, connu du seul gestionnaire. Les réponses se reportent sur une coupe de l’immeuble, étage par étage. Cette image montre d’un coup d’œil **une colonne plutôt qu’une tour**. Le devis porte alors sur ce qui est nécessaire, et l’assemblée comprend ce qu’elle vote.',
          'Ce document protège aussi les personnes. Il évite la visite surprise, la remarque dans l’ascenseur, la porte marquée. Joignez la photo d’un insecte et celle d’une tache, pour que chacun réponde en connaissance de cause. Relancez les non-réponses par téléphone, car une case vide ne signifie pas « rien à signaler ». Deux semaines après les interventions, renvoyez le même formulaire : la comparaison dit si l’affaire est close. Les gestionnaires peuvent nous joindre par la page [professionnels](/professionnels).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'L’agenda d’une famille du 15e face aux punaises de lit, de la photo à la garantie',
    intro: 'Exemple choisi : un trois-pièces de l’après-guerre à Saint-Lambert, deux parents, une fille de neuf ans revenue d’un anniversaire, des taches sur deux lits.',
    etapes: [
      { t: 'Mercredi, le constat', x: 'Une image nette, prise au ras du matelas, part sur WhatsApp. Nous demandons ensuite une vue de chaque chambre et du salon.' },
      { t: 'Jeudi, la décision', x: 'Le devis gratuit détaille deux chambres et un canapé. Les parents comparent, posent leurs questions et signent s’ils le souhaitent.' },
      { t: 'Le week-end, le linge', x: 'Une corbeille par lit, un cycle à 60 °C, un sac propre par personne. La fillette choisit la peluche qui passera au congélateur.' },
      { t: 'La visite de départ', x: 'Coffres de volets ouverts, vapeur le long du parquet, froid sur les literies. Les parents voient chaque foyer avant qu’il ne soit traité.' },
      { t: 'La visite de confirmation', x: 'Dix à quinze jours après, le technicien refait le même tour. Les larves nées entre-temps sont éliminées, le canapé est retourné.' },
      { t: 'Une année d’avance', x: 'L’attestation est rangée avec les factures du logement. Un contrôle mensuel de deux minutes et la garantie écrite font le reste.' },
    ],
  },
  choisir: {
    titre: 'Comparer les entreprises contre les punaises de lit à Paris 15e sans se tromper',
    intro: 'Vous avez deux ou trois devis sous les yeux ? Posez-les côte à côte et surlignez ces six points. Le prix n’a de sens qu’une fois les autres cases remplies.',
    criteres: [
      { t: 'Le périmètre', x: 'Quelles pièces, quels meubles, quelles parties communes ? Un devis d’une ligne ne permet pas de comparer, demandez le détail.' },
      { t: 'Le total', x: 'Vérifiez qu’il s’agit d’un prix toutes taxes et pour deux visites. Le nôtre commence à **290 € TTC** pour un studio ou un T1.' },
      { t: 'La technique', x: 'Froid, vapeur, insecticide ou combinaison : une société de désinsectisation doit nommer la méthode et la zone où elle l’applique.' },
      { t: 'L’habilitation', x: 'Numéro de certificat **Certibiocide**, nom de l’intervenant. Un exterminateur en règle l’inscrit ou le montre sans qu’on insiste.' },
      { t: 'La disponibilité', x: 'Soirs et week-ends au même tarif, second rendez-vous fixé d’emblée : essentiel quand deux parents travaillent.' },
      { t: 'Les conditions de garantie', x: 'Durée, pièces, événements exclus. Chez nous, un an, par écrit, avec une attestation remise à la fin.' },
    ],
  },
  faq: [
    { q: 'Un enfant peut-il ramener des punaises d’une soirée pyjama ?', a: 'Oui, si un insecte se glisse dans son duvet ou son sac, mais ce n’est pas la règle. Videz ses affaires dans la salle de bains, lavez le linge à 60 °C et éclairez les coutures du duvet. Surveillez son lit pendant un mois, en vous aidant de la page [taches noires sur les draps](/blog/taches-noires-draps-punaises-de-lit). Inutile de lui interdire la prochaine fête : prêtez-lui simplement un couchage facile à laver.' },
    { q: 'Un canapé neuf livré à Paris 15e peut-il contenir des punaises de lit ?', a: 'Le risque est faible, car il n’a servi à aucun dormeur. Il existe seulement si l’emballage a été ouvert ou si le meuble a voyagé contre une literie usagée. Vérifiez la housse, la toile de fond et les pieds avant de signer le bon. Notez vos réserves et prenez des photos si quelque chose vous semble anormal.' },
    { q: 'Repeindre une chambre suffit-il à supprimer les punaises de lit ?', a: 'Non. La peinture recouvre les taches, pas les insectes logés dans le sommier, les prises ou les plinthes. Elle complique même la recherche en masquant les points de passage. Commencez par un traitement des punaises de lit, attendez la seconde visite, puis rebouchez et peignez. Vous supprimerez alors de vraies cachettes au lieu de les décorer.' },
    { q: 'Ma mère part en résidence : comment vérifier ses meubles ?', a: 'Commencez par ce qui a touché son sommeil : matelas, fauteuil, chevet, coussins. Retournez chaque pièce sous une lumière rasante et photographiez les détails douteux. Prévoyez cela deux semaines avant le transport. Si vous trouvez une trace, informez la résidence et reportez l’entrée des meubles ; la personne peut s’installer avec des affaires propres.' },
    { q: 'Que faire pendant un salon si tous les hôtels du 15e sont pleins et ma chambre infestée ?', a: 'Demandez à la réception une chambre éloignée, sur un autre étage, et inspectez-la avec un employé. Gardez vos bagages fermés dans la salle d’eau. À défaut, tenez vos affaires loin du lit et signalez les faits par écrit. En rentrant, lavez tout à 60 °C et surveillez votre propre matelas pendant plusieurs semaines.' },
    { q: 'Le syndic peut-il demander une intervention en urgence dans toute une tour ?', a: 'Il peut organiser rapidement un contrôle, mais traiter chaque appartement sans inspection n’a pas de sens. On part du logement signalé, puis on élargit aux voisins immédiats selon les réponses. Chaque occupant doit donner son accord pour une visite. Une détection canine, sur devis, aide à trier les étages quand les signalements sont dispersés.' },
  ],
}
export default plus
