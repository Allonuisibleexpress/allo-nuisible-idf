import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75118',
  signes: {
    titre: 'Punaises de lit à Paris 18e : les marques à lire dans une petite chambre sous les toits',
    intro: 'Peu de recul, un plafond en pente, des meubles serrés : dans le 18e, on inspecte à genoux. Prenez un coussin, une lampe et votre temps. Chaque photo indique ce que vous cherchez et l’endroit où il se tient.',
    items: [
      'Brune à jeun, bordeaux une fois rassasiée, elle marche comme si elle avait oublié quelque chose. Sur la **butte**, suivez la poutre qui touche la tête de lit, face cachée comprise.',
      'La première larve tiendrait sur le trait d’un stylo. Cherchez-la dans les smocks d’une housse de couette ou sous la languette d’une fermeture à glissière.',
      'Ils adhèrent si bien qu’une brosse souple les épargne. Une tomette fendue au pied du lit, un plâtre écaillé, le revers d’un lé de papier : voilà leurs berceaux.',
      'Un nuage de points près d’un interrupteur, à la hauteur de l’oreiller, vaut un signal. À la **Goutte-d’Or**, regardez aussi le bord du linoléum quand il rebique.',
      'Moustique, puce, tissu irritant : trois explications restent possibles. Dormez en manches longues une nuit ; si les marques se limitent aux mains et au cou, le lit devient suspect.',
      'Le cœur de la colonie. Dans un studio, il occupe parfois l’angle du canapé-lit que l’on ne déplie jamais tout à fait, faute de place contre le mur.',
    ],
  },
  chiffres: {
    titre: 'Deux-pièces, étages et arrivées : le 18e en chiffres pour mieux prévenir les punaises de lit',
    intro: 'Un arrondissement populaire, touristique et jeune, le tout sur une colline. Ces dix lignes de l’Insee expliquent pourquoi un même immeuble peut réunir un ancien du quartier, un visiteur d’une nuit et une famille à l’étroit.',
    lignes: [
      { i: 'Deux-pièces', v: '38 468, soit 37,9 %', x: 'Le logement type du 18e. Quand une famille y vit, le séjour sert de seconde chambre et entre d’office dans le traitement.' },
      { i: 'Quatre pièces', v: '9 581, soit 9,4 %', x: 'Les grandes surfaces sont peu représentées : on dort donc plus près les uns des autres qu’ailleurs.' },
      { i: 'Avant 1919', v: '35 147 logements, soit 34,8 %', x: 'Plus d’un logement sur trois. Escaliers de bois, cloisons de plâtre et sols inégaux réclament une vapeur précise.' },
      { i: 'De 1919 à 1945', v: '19 918 logements, soit 19,7 %', x: 'Des immeubles aux petites chambres et aux couloirs étroits, où l’armoire se pose contre le lit du voisin.' },
      { i: 'Personnes seules', v: '58 469, soit 57,1 % des ménages', x: 'Sans autre avis à la maison, envoyez-nous l’image : une identification lève bien des nuits d’angoisse.' },
      { i: 'Habitants de 25 à 39 ans', v: '57 184, soit 31,2 %', x: 'Concerts, voyages, colocations, déménagements : une vie mobile, donc un sac à surveiller.' },
      { i: 'Résidences secondaires et occasionnels', v: '9 701 en 2023, contre 5 146 en 2012', x: 'La porte d’en face s’ouvre peut-être chaque semaine sur de nouveaux visages. Demandez le contact du gestionnaire.' },
      { i: 'Hôtels', v: '65 établissements, 4 222 chambres', x: 'De la pension modeste à l’adresse étoilée, la même règle : une chambre signalée ne se reloue pas sans examen.' },
      { i: 'Auberges de jeunesse et centres sportifs', v: '3 établissements, 511 places', x: 'Des lits en série et des sacs au sol : la couchette du dessus se contrôle par-dessous.' },
      { i: 'Locataires HLM', v: '18 721 ménages, soit 18,4 %', x: 'Leur ancienneté moyenne atteint 16,5 ans. Le gardien les connaît, c’est par lui que l’information circule le mieux.' },
    ],
    note: 'Recensement 2023 et offre touristique au 1er janvier 2026, d’après l’Insee. Aucun de ces nombres n’indique combien d’appartements abritent des punaises à Paris 18e. Pour cette question, seules des études sanitaires font foi, et notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) les cite.',
  },
  logements: {
    titre: 'Traitement des punaises de lit dans le 18e : partir du logement, pas du produit',
    intro: 'Sur la pente ou dans la plaine, l’accès, le bois et la promiscuité changent la donne. Voici six logements du 18e et ce que nous y ferions en premier.',
    lignes: [
      { l: 'Studio au sixième sans ascenseur', risque: 'Convertible coincé, penderie en tissu, sous-pente', methode: '**Cryogénie** sur place, aucune literie à descendre', preparer: 'Libérer le palier et l’espace devant le canapé' },
      { l: 'Maison ancienne du côté des Abbesses', risque: 'Poutres basses, tomettes, chambre d’enfant mansardée', methode: '**Vapeur sèche** sur bois et joints, froid sur les lits', preparer: 'Décrocher les cadres situés au-dessus des oreillers' },
      { l: 'Deux-pièces familial à la Goutte-d’Or', risque: 'Matelas rangés le jour, armoire commune, rideaux', methode: 'Protocole **mixte** dans les deux pièces à la fois', preparer: 'Lister les couchages du soir, trier le linge par sac' },
      { l: 'Meublé de courte durée sur la butte', risque: 'Lit gigogne, coffre à linge, valises en transit', methode: 'Neige carbonique, contrôle du logement mitoyen', preparer: 'Retirer l’annonce du calendrier, garder les draps sur place' },
      { l: 'Résidence des Grandes-Carrières', risque: 'Colonne technique, plinthes creuses, vieux canapé', methode: 'Froid au salon, insecticide dans les vides si nécessaire', preparer: 'Envoyer au syndic le nom de l’escalier et l’étage' },
      { l: 'Logement social de la Chapelle', risque: 'Chambres partagées, lit de bébé, cartons du dernier emménagement', methode: 'Méthodes à sec autour du berceau, vapeur aux murs', preparer: 'Ouvrir les cartons oubliés, avertir le gardien' },
    ],
    fin: 'Une pièce principale se traite à partir de 290 € TTC, avec deux passages compris. Quand le traitement des punaises de lit concerne une famille, une maison ou un hébergeur, nous préparons un devis gratuit après échange de photos. Les étages sans ascenseur se signalent à l’appel. Voyez aussi [comment se calcule le tarif](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Escaliers, valises, salons-chambres : déjouer les punaises de lit au fil des rues du 18e',
    intro: 'La butte vit au rythme des valises, la plaine au rythme des familles, Pigalle à celui des concerts. Sept morceaux de vie, sept façons de garder sa chambre pour soi.',
    blocs: [
      {
        t: 'Un matelas, six étages, un escalier en colimaçon',
        paras: [
          'Qui a déjà monté un sommier dans un immeuble étroit de Montmartre s’en souvient. On le pose à chaque palier, on souffle, on l’adosse au mur du voisin. À la descente, même cérémonie. Si l’objet abrite des punaises, chaque pause est une chance offerte à un insecte de changer d’étage.',
          'La bonne nouvelle, c’est que **la literie n’a pas besoin de descendre** pour être traitée. Le matériel de cryogénie monte avec le technicien, agit dans la chambre et laisse le matelas où il est. Vous évitez une expédition, des traces sur les murs et un remplacement coûteux. Avant de vous en défaire, lisez [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) Seul un matelas éventré ou hors d’usage mérite le voyage, une fois traité puis enfermé dans une housse étanche, portée et non traînée.',
          'Pensez aussi à ce qui stationne dans l’escalier. Un fauteuil « provisoire » sur le demi-palier, un panier de linge, une poussette garnie de coussins : ces dépôts relient les portes entre elles. Un immeuble sans ascenseur a tout intérêt à garder ses marches nues. Si vous achetez un lit neuf, préférez un modèle en plusieurs éléments, plus facile à monter, à démonter et à inspecter, pièce après pièce, le jour où un doute survient.',
        ],
      },
      {
        t: 'Roulettes sur les pavés : vous habitez à côté d’un meublé touristique',
        paras: [
          'Le bruit commence à onze heures le samedi. Des visiteurs partent, d’autres sonnent à la mauvaise porte, la vôtre. Vous n’êtes ni le loueur ni le voyageur, mais votre chambre touche la leur. Vous avez donc un intérêt direct à ce que ce logement soit bien suivi, et le droit de le dire poliment.',
          'Cherchez d’abord un nom. Le syndic, la boîte aux lettres ou le personnel de ménage vous mèneront au gestionnaire. Demandez-lui une chose simple : être averti si des punaises y sont trouvées, comme vous l’avertiriez dans le cas contraire. **Un échange de numéros vaut mieux** qu’une année de soupçons. Un hébergeur sérieux acceptera, son activité dépend aussi de vous.',
          'De votre côté, surveillez le mur commun. Écartez la tête de lit, faites poser des cache-prises bien ajustés, observez la plinthe au changement de saison. Si des taches se concentrent là, photographiez la zone entière avec un repère de hauteur. Deux logements contrôlés le même jour coûtent moins d’énergie que deux traitements décalés d’un mois. Les obligations du loueur sont résumées dans [location courte durée et punaises](/blog/punaises-de-lit-airbnb-location-courte-duree).',
        ],
      },
      {
        t: 'Le soir, le salon devient chambre : replier sans enfermer',
        paras: [
          'Dans un deux-pièces occupé par quatre personnes, le mobilier travaille deux fois. À vingt-deux heures, on tire la table, on déroule les matelas, on déplie le canapé. À sept heures, tout disparaît dans l’armoire. Cette gymnastique est une solution de bon sens. Elle a un revers : la literie encore tiède se retrouve pressée contre les vêtements de toute la famille.',
          'Quelques aménagements modestes changent nettement la situation. Aérez les couchages vingt minutes avant de les ranger, puis glissez **chacun dans sa propre housse zippée**, de couleur différente. Réservez-leur une étagère, sans manteaux ni linge propre. Le tapis se secoue par la fenêtre du séjour, jamais au-dessus d’un lit. Au moment de plier, le revers du matelas passe sous vos yeux : c’est le contrôle le plus simple du monde.',
          'Si l’un des couchages est atteint, partez du principe que les autres sont à vérifier. Dites-nous combien de personnes dorment là et à quels endroits, sans gêne ni détour : ces éléments servent à dimensionner le travail, à personne d’autre. Un traitement des punaises de lit bien préparé tient dans une matinée, et les enfants retrouvent le soir leur coin habituel, avec la même veilleuse.',
        ],
      },
      {
        t: 'Musiciens, régisseurs, gens du soir : le matériel dort aussi',
        paras: [
          'Une scène à Pigalle, une camionnette pour Lille, une chambre à trois lits offerte par la salle. La tournée promène des étuis, des housses, un sac de costumes et quelques heures de sommeil volées. Au retour, on dépose le tout au pied du lit parce qu’il est quatre heures du matin et que l’on n’a plus de jambes.',
          'Attribuez au matériel un territoire. L’étui rigide se referme aussitôt l’instrument sorti et vit debout, dans l’entrée. La mousse intérieure et la pochette à cordes se passent à la lampe **au réveil, pas à l’aube**. Les costumes de scène restent dans leur housse jusqu’à la machine ou au pressing. Un tabouret de batterie en velours et un ampli à grille de tissu se regardent également, s’ils ont partagé une chambre.',
          'Prévenez l’équipe si vous découvrez quelque chose. Un groupe ressemble à une petite famille : même véhicule, mêmes loges, mêmes canapés d’amis. Une annonce franche, le lendemain, permet à cinq personnes de vérifier leur sac. Pour la camionnette, nul besoin de panique. Personne n’y dort chaque nuit, l’insecte n’a guère de quoi s’y installer, mais les couvertures de transport méritent un lavage à 60 °C. Notre article [punaises et voiture](/blog/punaises-de-lit-voiture) complète ces conseils.',
        ],
      },
      {
        t: 'Un été en famille, loin de Paris : grands cabas à l’aller, grands cabas au retour',
        paras: [
          'Chaque mois de juillet, des familles du 18e partent retrouver les leurs pour plusieurs semaines. Les bagages partent pleins de cadeaux et reviennent chargés d’épices, de tissus, de couvertures brodées par une tante. Ces retrouvailles valent toutes les précautions du monde, à condition que celles-ci restent légères et ne vexent personne.',
          'Sur place, on dort à plusieurs, sur des lits prêtés, et l’on ne va pas inspecter la chambre de sa grand-mère. En revanche, on peut garder ses sacs fermés et suspendus. Au retour, réunissez les bagages dans la salle d’eau et videz-les **un par un, pas tous à la fois**. Le lavable part à 60 °C. Les textiles précieux attendent dans un sac transparent, bien clos, avec une date écrite dessus.',
          'Un appartement resté vide un mois n’est pas purgé pour cela. Des insectes déjà présents avant le départ auront seulement jeûné et vous attendront avec appétit. Si les piqûres commencent dès la première nuit, l’origine est probablement chez vous. Si elles débutent plusieurs jours après, pensez aux bagages. Dans les deux cas, gardez les sacs vides dans leur coin jusqu’à la réponse et évitez de les prêter.',
        ],
      },
      {
        t: 'Quand l’insecte est parti et que la peur est restée',
        paras: [
          'Le traitement des punaises de lit est fini, la chambre est nette, et pourtant vous allumez la lumière à trois heures. Une peluche sur le drap fait bondir le cœur. Vous portez des vêtements clairs, vous refusez les invitations. Cette réaction est banale après des semaines de nuits hachées. Elle ne dit rien de votre solidité, elle demande seulement un cadre.',
          'Remplacez la surveillance permanente par un rendez-vous. Le dimanche matin, en plein jour, dix minutes : couture, lattes, plinthe, housse. Vous notez « rien » dans le calendrier et vous n’y revenez pas avant une semaine. **Une vérification écrite apaise mieux** que vingt regards nocturnes. Évitez les pulvérisations « pour être sûr », qui irritent les bronches et troublent les signes.',
          'Parlez-en autour de vous et, si le sommeil ne revient pas, à votre médecin. De notre côté, une question ou une photo douteuse reste bienvenue après l’intervention : une miette identifiée vaut une bonne nuit. La garantie d’un an sert aussi à cela, savoir que quelqu’un revient si un véritable indice apparaît. Pour les raisons d’une vraie reprise, consultez [pourquoi elles reviennent](/blog/punaises-de-lit-reviennent-apres-traitement), de préférence avant le dîner.',
        ],
      },
      {
        t: 'Rez-de-chaussée, courette, ancienne boutique : dormir au niveau de la rue',
        paras: [
          'Une boutique transformée en logement, une chambre sur courette, un lit installé derrière une vitrine murée : on tire parti de chaque surface. Ces lieux ont changé d’usage avant vous et portent encore des doublages, des rails, une trappe de cave. Autour du couchage, un vide derrière un panneau de plâtre mérite plus d’attention que la porte donnant sur la rue.',
          'La punaise n’entre pas par la fenêtre comme un moustique. Elle ne vient pas davantage des poubelles de la cour. Elle arrive avec un objet, ou par le logement qui partage un mur avec le vôtre. **Ne confondez pas les visiteurs** : au rez-de-chaussée, une blatte, un anthrène ou une punaise des jardins peuvent passer, et chacun demande une réponse différente. Un insecte dans un verre, une photo, et le doute disparaît.',
          'Côté aménagement, fixez le lit loin du doublage ou prévoyez une trappe que l’on ouvre. Évitez l’estrade fermée, tentante dans une pièce haute, puis impossible à vider. Un sol lavable, une plinthe jointoyée et un rideau qui s’arrête avant le parquet forment déjà une bonne défense. Gardez enfin un plan des travaux réalisés : il montrera au technicien où finit le mur et où commence le vide.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 18e : quinze jours et un an de la vie d’un petit deux-pièces',
    intro: 'Prenons un exemple : un couple et un bébé de six mois, au quatrième étage d’un immeuble ancien de Clignancourt, sans ascenseur, avec un canapé-lit pour la grand-mère.',
    etapes: [
      { t: 'La nuit de trop', x: 'La mère trouve une punaise sur le mur, la photographie avec le flash et la garde dans un pot. Personne ne pulvérise quoi que ce soit.' },
      { t: 'L’échange', x: 'Au téléphone, nous notons l’âge du bébé, l’étage et la surface. Le devis gratuit est envoyé au couple, qui le transmet au propriétaire.' },
      { t: 'Deux soirs pour préparer', x: 'Linge du berceau d’abord, à 60 °C. Puis les draps, puis les pyjamas. Le palier reste vide, rien ne descend dans la cour.' },
      { t: 'Première matinée', x: 'Froid et vapeur dans les deux pièces, sans produit autour du berceau. La grand-mère montre l’endroit exact où elle a été piquée.' },
      { t: 'Deuxième matinée', x: 'Entre le dixième et le quinzième jour, contrôle du canapé déplié en grand, des poutres et des plinthes. Les nouvelles larves sont traitées.' },
      { t: 'Et ensuite', x: 'Attestation envoyée au propriétaire, housse claire sur chaque matelas. Le dimanche, un coup de lampe ; toute l’année, la garantie.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Paris 18e : six preuves à exiger de l’entreprise que vous appelez',
    intro: 'La fatigue fait accepter n’importe quel rendez-vous. Gardez cette page ouverte pendant l’appel et ne raccrochez qu’après avoir obtenu six réponses nettes.',
    criteres: [
      { t: 'La preuve du prix', x: 'Un document reçu avant la visite, avec le total TTC. Notre premier palier est à **290 € TTC**, pour un studio ou un T1, soirs et week-ends compris.' },
      { t: 'La preuve de la compétence', x: 'Le **Certibiocide** du technicien, à son nom. Un exterminateur habitué à cette demande le sort en même temps que ses gants.' },
      { t: 'La preuve de l’écoute', x: 'Étage, ascenseur, bébé, asthme, instrument de musique : on doit vous poser ces questions avant de fixer l’heure.' },
      { t: 'La preuve du retour', x: 'Un second passage daté, dix à quinze jours après le premier. S’il est présenté comme une option, demandez pourquoi.' },
      { t: 'La preuve de la méthode', x: 'Une société de désinsectisation expérimentée dit ce qu’elle fera sur la poutre, sur le matelas et dans la gaine, et ce qu’elle ne fera pas.' },
      { t: 'La preuve du résultat', x: 'Attestation signée, garantie d’un an par écrit et numéro à rappeler. Photographiez le tout, le papier se perd dans les déménagements.' },
    ],
  },
  faq: [
    { q: 'Comment traiter un matelas quand il n’y a pas d’ascenseur ?', a: 'Sur place, dans la chambre. Le froid s’applique sur les coutures, les poignées et le sommier, sans rien descendre. Dégagez seulement un passage autour du lit et signalez l’étage à l’appel. Si le matelas est trop abîmé pour être gardé, il doit être traité, enveloppé, puis porté jusqu’au lieu de collecte avec une étiquette visible.' },
    { q: 'Le logement voisin est loué à des touristes : puis-je exiger un contrôle ?', a: 'Vous pouvez le demander, par écrit, au gestionnaire et au syndic, en joignant vos photos. Un accord de l’occupant ou du propriétaire reste nécessaire pour entrer. Faites contrôler votre propre chambre sans attendre : la présence de traces sur le mur commun donnera du poids à votre demande et orientera la recherche.' },
    { q: 'Les punaises de lit peuvent-elles s’installer dans une guitare ou un ampli ?', a: 'Elles peuvent s’y réfugier si l’objet passe ses nuits près d’un lit, surtout dans l’étui et sa mousse. Elles ne s’y nourrissent pas. Contrôlez les coutures, les poches et la grille de tissu, sans chaleur ni humidité. Un instrument de valeur se montre au technicien et, au besoin, à un luthier avant tout traitement.' },
    { q: 'Pourquoi ai-je encore l’impression d’être piqué après le traitement ?', a: 'La peau peut réagir longtemps, et l’attention amplifie la moindre démangeaison. Cherchez un fait : point noir nouveau, insecte, peau vide sur un drap clair. Sans indice, espacez les vérifications. Avec un indice, même petit, envoyez une photo. Un doute persistant sur la peau relève du médecin, car une allergie ou un eczéma donnent des sensations proches.' },
    { q: 'Peut-on expédier un colis de vêtements quand on a des punaises de lit ?', a: 'Oui, si le contenu sort d’un lavage à 60 °C et passe directement dans un carton neuf, scellé aussitôt. Préparez-le hors de la chambre. Reportez l’envoi des objets rembourrés, des couvertures non lavables et des peluches fragiles. Par égard pour les destinataires, prévenez-les : ils ouvriront le colis dans une pièce sans lit.' },
    { q: 'Bébé piqué dans un deux-pièces du 18e : est-ce une urgence ?', a: 'Oui, appelez dès que l’insecte est identifié et précisez l’âge de l’enfant. Aucun aérosol ne doit être employé dans la pièce. Lavez son linge à 60 °C, éloignez le berceau du mur et faites examiner toute lésion qui gonfle ou suinte. Nous intervenons sept jours sur sept, avec des méthodes à sec autour de son couchage.' },
  ],
}
export default plus
