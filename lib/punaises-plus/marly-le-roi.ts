import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78372',
  signes: {
    titre: 'Punaises de lit à Marly-le-Roi : six gros plans à tourner dans votre chambre',
    intro: 'Marly a son festival et son cinéma d’art et d’essai. Empruntez-leur une technique : le plan large pour situer, le gros plan pour prouver. Votre téléphone suffit, à condition de bien choisir le cadre.',
    items: [
      'Le premier rôle : brune, sans ailes utiles, 5 à 7 mm, large d’épaules et mince de profil. Dans un hôtel particulier du **Vieux Marly**, cadrez la jonction entre la tête de lit et le lambris.',
      'Les seconds rôles, de 1,5 à 4,5 mm, passent dans le champ sans être remarqués. Filmez dix secondes la couture du matelas, puis ralentissez l’image : le mouvement se voit mieux qu’à l’œil nu.',
      'Un décor minuscule : des œufs blancs d’un millimètre, posés comme des grains de riz cassé. Dans un appartement des **Grandes Terres**, essayez l’intérieur du caisson de lit et la charnière du placard.',
      'Les taches noires font le meilleur témoin, car elles ne s’enfuient pas. Placez une règle à côté, prenez la photo de face, puis refaites-la la semaine suivante au même endroit.',
      'Les marques sur la peau se photographient aussi, avec la date. Elles ne désignent aucun coupable à elles seules, mais leur chronologie éclaire tout le reste.',
      'La scène complète : insectes, mues, œufs et déjections dans le même cadre. Tournez une seule prise, puis coupez. Chaque manipulation supplémentaire disperse les acteurs dans la pièce.',
    ],
  },
  chiffres: {
    titre: 'Marly-le-Roi vue du recensement : le décor des punaises de lit en neuf séquences',
    intro: 'On retient de la ville son parc et ses façades. L’Insee montre l’envers du décor : des appartements en grand nombre, des vies plus solitaires, des enfants partagés entre deux foyers. Il ne filme jamais les insectes.',
    lignes: [
      { i: 'Appartements', v: '6 628, soit 79,5 %', x: 'Quatre logements sur cinq environ. Derrière l’image de la ville royale, la vie quotidienne se passe en étage, avec des voisins.' },
      { i: 'Logements de trois pièces', v: '2 430, soit 31,7 %', x: 'Le format le plus répandu. Deux chambres, un séjour où l’on s’endort : trois points de contrôle à enchaîner.' },
      { i: 'Hommes vivant seuls', v: '1 220, soit 15,8 % des ménages', x: 'Ils étaient 827 en 2017. Un nouvel intérieur se compose vite, et le canapé y sert parfois de premier lit.' },
      { i: 'Familles monoparentales', v: '874, soit 11,3 %', x: 'Contre 643 en 2012. Des chambres occupées une semaine sur deux, donc des indices qui apparaissent par épisodes.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '17,8 ans', x: 'Une bibliothèque a le temps de grimper jusqu’au plafond, y compris au-dessus de l’oreiller.' },
      { i: 'Résidences principales bâties de 1946 à 1970', v: '2 960, soit 39,4 %', x: 'La période qui a le plus construit, suivie de près par les 2 767 logements des vingt années d’après.' },
      { i: 'Bâties avant 1919', v: '315, soit 4,2 %', x: 'Peu d’adresses, mais des boiseries, des alcôves et des portes doubles : le tournage y dure plus longtemps.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 396, soit 14,3 %', x: 'Un Marlychois sur sept environ. Une bonne lampe et une loupe comptent alors davantage qu’une bonne échelle.' },
      { i: 'Hôtel et résidence de tourisme', v: '16 chambres et 10 places', x: 'Deux petites adresses au 1er janvier 2026. Une seule chambre bloquée y pèse lourd, d’où l’intérêt d’un contrôle régulier.' },
    ],
    note: 'Recensement 2023 pour les habitants et les logements, début 2026 pour l’accueil touristique. Une chambre à moulures n’appelle pas l’insecte, elle rallonge seulement la recherche. Les données sur les ménages touchés sont rassemblées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Marly-le-Roi : le storyboard du traitement, logement par logement',
    intro: 'Six décors, un même intrus, une mise en scène à adapter. Chaque ligne indique où nous dirigeons la lampe, ce que nous sortons du véhicule et ce que vous préparez en coulisses.',
    lignes: [
      { l: 'Hôtel particulier ou maison de caractère', risque: 'Lambris, lit sculpté, alcôve', methode: '**Vapeur sèche** au ras des moulures, froid sur matelas et tissus', preparer: 'Signaler les vernis fragiles et les tentures anciennes' },
      { l: 'Trois-pièces au domaine des Grandes Terres', risque: 'Deux chambres dos à dos, caisson de lit', methode: '**Cryogénie** des couchages, vapeur en pied de cloison', preparer: 'Indiquer l’allée et l’accès le plus proche pour le matériel' },
      { l: 'Appartement d’un parent en garde alternée', risque: 'Chambre d’enfant vide une semaine sur deux', methode: 'Chambres traitées ensemble, même si une seule parle', preparer: 'Laver la literie de l’enfant avant et après son séjour' },
      { l: 'Maison louée meublée pendant une expatriation', risque: 'Mobilier du propriétaire, placard fermé à clé', methode: 'Inspection complète, traitement ciblé selon les traces', preparer: 'Prévoir l’ouverture du placard réservé' },
      { l: 'Chambre-bibliothèque sur le Plateau', risque: 'Étagères au-dessus du lit, piles au sol', methode: 'Froid sur la literie, examen des rayonnages proches', preparer: 'Laisser les livres en place, noter les cartons récents' },
      { l: 'Petit établissement d’accueil', risque: 'Porte-bagages, têtes de lit, chambres contiguës', methode: 'Neige carbonique, contrôle des pièces voisines', preparer: 'Retirer la chambre du planning, fermer le linge en sac' },
    ],
    fin: 'Un studio ou un T1 se traite dès 290 € TTC, second passage compris. Les autres surfaces reçoivent un devis gratuit, établi d’après vos images. La page [tarif des punaises de lit](/tarifs/punaises-de-lit) en donne la lecture détaillée.',
  },
  guide: {
    titre: 'Marlychois et punaises de lit : le guide en sept scènes de la vie courante',
    intro: 'Pas de film catastrophe ici. Des scènes ordinaires, un étui de violon, une valise d’enfant, un livre emprunté, et le détail qui fait basculer l’histoire du bon côté.',
    blocs: [
      {
        t: 'Un domaine sans voitures : le matelas traverse le parc à pied',
        paras: [
          'Aux Grandes Terres, on marche. Les allées remplacent les rues, et chaque meuble livré finit son voyage à bras ou sur un chariot. C’est charmant un dimanche, moins commode quand il faut sortir une literie douteuse. Le trajet dure plusieurs minutes, on se repose sur un banc, on croise dix voisins et un chien curieux.',
          'La première question à se poser est donc simple : ce matelas doit-il vraiment partir ? Dans bien des cas, non, puisqu’il peut être traité dans la chambre. S’il est usé au point d’être remplacé, attendez le technicien et votre second passage. Il sortira enfermé dans une housse, **porté sans halte jusqu’au véhicule**, à une heure calme. Un mot scotché dessus préviendra les amateurs de récupération.',
          'Pour l’arrivée, inversez la prudence. Déballez le meuble neuf ou chiné devant la porte de l’immeuble, là où la lumière est bonne, avant de lui faire prendre l’escalier. Le chariot prêté par un voisin mérite aussi un regard, car il a transporté les affaires de tout le monde. Quant à notre matériel, dites-nous simplement par quelle entrée approcher. Le traitement des punaises de lit n’exige aucun va-et-vient spectaculaire, et un véhicule discret peut être demandé.',
        ],
      },
      {
        t: 'Une semaine avec, une semaine sans : la chambre à éclipses',
        paras: [
          'La chambre de votre fille est pleine de vie du lundi au lundi, puis silencieuse. Vous découvrez une tache pendant la semaine vide et vous vous rassurez : sans personne à piquer, l’insecte finira bien par mourir. C’est mal connaître son endurance. Un adulte patiente plusieurs mois ; sept jours ne lui font pas l’effet d’une disette.',
          'Autre malentendu, les dates. Votre fille se gratte chez son autre parent, qui inspecte et ne trouve rien. Les piqûres dataient de chez vous. Tenez un calendrier partagé, avec trois couleurs : nuits ici, nuits là-bas, marques constatées. **Au bout de quatre semaines, le motif saute aux yeux**, et la discussion porte sur des faits plutôt que sur des reproches.',
          'Pendant la semaine sans enfant, ne prêtez pas cette chambre et n’y stockez pas le linge à repasser. Laissez le lit fait, avec un drap clair, et regardez-le deux fois. Si un traitement des punaises de lit s’impose, faites coïncider la première visite avec une semaine vide : la préparation sera plus légère. Le second passage, dix à quinze jours après, tombera peut-être sur une semaine habitée ; prévoyez un goûter dehors pendant l’intervention. Et donnez une copie de l’attestation à l’autre foyer, même si vous vous parlez peu.',
        ],
      },
      {
        t: 'Violon, violoncelle, sac de partitions : l’étui est aussi une valise',
        paras: [
          'Entre le conservatoire, l’orchestre et les stages d’été, un instrument marlychois voit du pays. Son étui est doublé de velours, compartimenté, fermé dans le noir. On le pose sur le lit pour l’ouvrir, parce que c’est plus pratique, et on l’y laisse le temps d’un appel. Personne ne songerait à le comparer à une valise. Il en a pourtant toutes les qualités.',
          'Prenez l’habitude de l’ouvrir sur une chaise ou sur une table. Après un stage avec hébergement, sortez l’instrument, videz les petites boîtes, passez la lampe le long de la doublure et sous la poignée. Les chiffons et la sangle amovible se lavent à 60 °C. **N’approchez ni aérosol ni chaleur de l’instrument** : le bois et la colle n’ont rien à y gagner.',
          'Si vous voyez une trace dans la doublure, refermez, gardez l’étui dans la pièce où vous l’avez ouvert et envoyez-nous une image. Ne le confiez pas au professeur, ne l’abandonnez pas dans la salle de répétition. Signalez ensuite au technicien ce qui se trouve dans la chambre ; un objet fragile appelle un choix de méthode prudent, discuté avec vous. Une housse en tissu lavable, à enfiler par-dessus l’étui pendant les stages, simplifiera la prochaine rentrée. C’est elle qui touchera le sol du dortoir.',
        ],
      },
      {
        t: 'Lire au lit : que faire des livres qui dorment près de vous ?',
        paras: [
          'Trois romans sur le chevet, une pile au sol, une étagère au-dessus de la tête : certaines chambres sont des bibliothèques où l’on dort. Le papier n’intéresse pas la punaise de lit, qui ne se nourrit que de sang. Ce qui peut lui convenir, c’est l’interstice : le dos d’une reliure, l’arrière d’une étagère collée au mur, l’espace entre deux volumes jamais ouverts.',
          'Commencez par remettre un peu d’air. Descendez l’étagère placée au-dessus de l’oreiller ou videz son premier rang. Gardez deux livres sur la table de nuit, les autres dans le séjour. **Regardez surtout les volumes les plus proches du matelas**, en les feuilletant au-dessus d’une feuille blanche. Ceux du couloir ont peu de raisons d’être concernés.',
          'Les emprunts et les cartons hérités demandent un geste supplémentaire : ouvrez-les à table, pas dans la couette. Un livre suspect, de petit format, peut séjourner dans un sachet étanche au congélateur, à −20 °C pendant 72 heures au moins, si sa valeur n’interdit pas l’expérience. Pour un ouvrage ancien, abstenez-vous et demandez conseil. Un traitement des punaises de lit ne commence pas par un déménagement de bibliothèque : le technicien examinera les rayons voisins du lit et vous dira s’il faut aller plus loin. Les cachettes ordinaires sont décrites dans [où se logent les punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Partir deux ans à l’étranger et louer sa maison avec ses meubles',
        paras: [
          'Une mission à Singapour, une affectation à Montréal, et voilà une maison du Plateau confiée à des inconnus avec ses lits, ses tapis et un placard fermé à clé. Vous serez propriétaire bailleur à dix mille kilomètres. En cas de punaises, il faudra pourtant agir en jours, non en mois : le logement loué doit rester exempt de nuisibles.',
          'Préparez la réponse avant le départ. Faites l’inventaire des couchages en photos, matelas nu, sommier nu, tête de lit de près. Laissez à une personne de confiance une clé, un pouvoir de décision et votre accord écrit pour demander un devis. **Dites aux locataires à qui écrire**, et demandez-leur une image plutôt qu’une description. Un studio, un étage ou la maison entière n’appellent pas le même travail.',
          'Pensez aussi au placard réservé. Il contient vos couvertures, vos manteaux, peut-être un matelas d’enfant ; il doit pouvoir être ouvert le jour d’une inspection. À votre retour, faites l’exercice inverse. Vos cartons ont dormi dans un conteneur, vos valises dans des hôtels. Relisez la maison avec les photos du départ, vérifiez les lits, puis seulement déballez. Entre deux locataires, une [détection canine](/blog/detection-canine-punaises-de-lit) sur devis peut confirmer que la place est nette.',
        ],
      },
      {
        t: 'Quand la vue baisse, inspecter autrement',
        paras: [
          'Les guides demandent de chercher un œuf d’un millimètre. Pour qui voit mal, cette consigne n’a pas de sens. La ville connaît bien ces questions, puisqu’elle accueille un centre de rééducation pour personnes aveugles et malvoyantes. Une inspection reste possible, avec d’autres moyens que l’acuité.',
          'Le téléphone devient votre œil. Photographiez chaque coin du matelas, puis agrandissez l’image, ou envoyez-la à un proche qui la commentera de vive voix. Choisissez des draps unis, très clairs, sur lesquels une tache se détache nettement. Passez une bande de papier adhésif le long d’une couture : ce qu’elle ramasse pourra être regardé par quelqu’un d’autre, plus tard. **Demandez de l’aide pour regarder, pas pour décider.** Vous restez chez vous et vous choisissez la suite.',
          'Lors de notre venue, dites-nous comment vous vous repérez, même si vous nous appelez dans l’urgence. Un fauteuil déplacé de trente centimètres peut faire tomber. Nous pouvons convenir que chaque objet retrouve sa place exacte et décrire à voix haute ce que nous faisons, pièce par pièce. Le devis vous sera lu si vous le souhaitez, avant tout accord. Après le second passage, gardez une personne référente pour un contrôle hebdomadaire pendant un mois : dix minutes, un drap clair, une photo. La surveillance devient un rendez-vous agréable, avec un café au bout.',
        ],
      },
      {
        t: 'Seize chambres, dix places : tenir un petit établissement',
        paras: [
          'La ville n’a qu’un hôtel de 16 chambres et une petite résidence de 10 places. Dans une maison de cette taille, le propriétaire connaît le grincement de chaque porte. C’est une chance : il repère un détail que nul logiciel ne signale. C’est aussi une fragilité, car une chambre fermée représente tout de suite une part sensible du planning.',
          'Installez une routine légère. À chaque départ, la personne qui défait le lit regarde deux coutures et l’arrière de la tête de lit. Une fois par mois, quelqu’un d’autre refait le tour, avec un œil neuf. **Notez la date, la chambre et un prénom**, rien de plus. Choisissez un porte-bagages métallique, une tête de lit que l’on décroche, un rideau qui n’effleure pas le matelas.',
          'Un client se plaint ? Écoutez, proposez une autre chambre qui ne soit ni mitoyenne ni située juste au-dessus, puis enfermez le linge en sac. Le traitement par le froid convient à ces lieux : ni eau, ni odeur, ni dépôt sur les tissus. L’attestation datée vous aidera à répondre avec calme, preuves à l’appui. Notre page [professionnels](/professionnels) détaille l’organisation proposée, et l’article sur la [cryogénie](/blog/cryogenie-punaises-de-lit) explique ce que vos clients n’auront pas à subir.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Marly-le-Roi, exemple type : un traitement des punaises de lit raconté comme un tournage',
    intro: 'Imaginons un père seul dans un trois-pièces, avec son fils une semaine sur deux. Des points noirs sont apparus sur le caisson du petit lit, au retour des vacances.',
    etapes: [
      { t: 'Repérages', x: 'Trois photos et une courte vidéo partent sur WhatsApp, au 07 68 07 72 19. Nous confirmons l’espèce et demandons le calendrier des nuits de l’enfant.' },
      { t: 'Scénario', x: 'Un devis gratuit décrit les deux chambres et le canapé, avec la méthode choisie et le montant. Le père l’accepte par écrit.' },
      { t: 'Décor', x: 'Il lave la literie à 60 °C, range les peluches en sac et laisse le caisson fermé. La visite est calée pendant une semaine sans enfant.' },
      { t: 'Première prise', x: 'Le foyer se cache dans l’angle du caisson. Neige carbonique sur le lit et le matelas, vapeur le long des plinthes ; la chambre du père est indemne.' },
      { t: 'Seconde prise', x: 'Dix à quinze jours après, on reprend la scène au même endroit. Les larves nées des œufs restants n’iront pas plus loin.' },
      { t: 'Générique', x: 'Attestation remise en deux exemplaires, un pour chaque foyer. Drap clair pendant un mois, garantie durant un an sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Distribution des rôles à Marly-le-Roi : quelle entreprise engager contre les punaises de lit ?',
    intro: 'Un bon casting se fait avant le premier jour. Faites passer la même audition à chaque société de désinsectisation, et n’épargnez pas la nôtre.',
    criteres: [
      { t: 'Elle demande à voir', x: 'Des images, une surface, une chronologie. Celui qui propose une date sans rien regarder ne peut pas savoir ce qu’il vient faire.' },
      { t: 'Elle annonce son cachet', x: 'Un prix écrit avant le déplacement. Chez nous, **290 € TTC** au départ pour un studio ou un T1, et un devis gratuit pour tout le reste.' },
      { t: 'Elle connaît le bois ancien', x: 'Lambris ciré, marqueterie, tenture : demandez quel réglage, quelle distance, quel ordre. Un exterminateur attentif répond en pensant à vos murs.' },
      { t: 'Elle présente ses titres', x: 'Le **Certibiocide** autorise l’application d’insecticides professionnels. Il doit être valide et porté par la personne qui intervient.' },
      { t: 'Elle prévoit une seconde prise', x: 'Dix à quinze jours plus tard, dans le même prix. Nos deux passages compris figurent sur une ligne unique du devis.' },
      { t: 'Elle signe la fin', x: 'Attestation datée, pièces citées, garantie d’un an. Vous rangez le document avec ceux de la maison et vous passez à autre chose.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles se cacher dans les livres ?', a: 'Oui, si les livres sont rangés tout près d’un lit infesté. Elles ne mangent pas le papier ; elles profitent d’un dos de reliure ou de l’arrière d’une étagère. Feuilletez les volumes du chevet au-dessus d’une feuille blanche et regardez le mur derrière le meuble. Les rayonnages éloignés sont moins exposés. Ne videz pas la bibliothèque avant l’avis du technicien.' },
    { q: 'Une chambre inoccupée une semaine sur deux peut-elle rester infestée ?', a: 'Oui. Un adulte supporte plusieurs mois sans repas, si bien que quelques nuits de calme ne changent rien. L’occupation alternée rend même les signes plus difficiles à dater. Inspectez le lit pendant la semaine vide et notez les marques de l’enfant sur un calendrier. Si le doute se confirme, faites contrôler toutes les pièces où l’on dort.' },
    { q: 'Un étui d’instrument peut-il rapporter des punaises d’un stage ?', a: 'C’est possible après plusieurs nuits en hébergement collectif, surtout si l’étui restait près des lits. Ouvrez-le sur une table, examinez la doublure et les compartiments, lavez les chiffons à 60 °C. Ne vaporisez rien et n’exposez pas l’instrument à la chaleur. Si vous découvrez des points noirs, laissez l’étui dans la même pièce et envoyez-nous une photo.' },
    { q: 'Comment repérer des punaises de lit quand on est malvoyant ?', a: 'Utilisez la photo agrandie et l’aide d’un tiers. Photographiez les quatre coins du matelas, l’envers du sommier et la tête de lit, puis envoyez les images à un proche ou à nous. Des draps clairs et unis rendent les taches plus visibles. Un ruban adhésif passé le long des coutures peut aussi recueillir une mue, à faire examiner ensuite.' },
    { q: 'Je loue ma maison pendant une expatriation : qui s’occupe des punaises de lit ?', a: 'Le bailleur doit fournir un logement exempt de nuisibles, même s’il vit loin. Désignez avant le départ une personne capable d’ouvrir, d’accepter un devis et de suivre les deux passages. Donnez ses coordonnées aux locataires. Des photos des matelas prises à la remise des clés aideront à comprendre la situation si un signalement survient au cours du bail.' },
    { q: 'Peut-on sortir un matelas infesté à travers une résidence piétonne ?', a: 'Évitez de le faire avant l’intervention. En chemin, des insectes pourraient tomber dans l’escalier ou sur un chariot partagé. Le matelas se traite dans la chambre. S’il doit finalement être remplacé, enfermez-le dans une housse étanche, marquez-la clairement et portez-la sans arrêt jusqu’au point de retrait, dont la mairie ou le gestionnaire vous indiquera les horaires.' },
  ],
}
export default plus
