import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95572',
  signes: {
    titre: 'Saint-Ouen-l’Aumône : six preuves de la présence de punaises de lit',
    intro: 'Un bon signalement tient en deux images : une vue large du lit, une vue rapprochée de la trace. Servez-vous de ces modèles pour cadrer les vôtres, puis envoyez-les sans rien nettoyer.',
    items: [
      'Six pattes, deux antennes, un dos strié : sa silhouette évoque un pépin aplati au fer. Dans un appartement réhabilité de **Chennevières**, contrôlez le bas du doublage posé contre l’ancien mur.',
      'De profil, on dirait un éclat d’ongle. Dans une chambre louée, elles se cachent sous les **patins de feutre** du lit, là où le balai passe sans jamais insister.',
      'Il faut une loupe, ou le zoom du téléphone, pour distinguer le petit couvercle à l’extrémité. Un œuf vide est transparent, un œuf plein reste nacré.',
      'Elles forment un nuage serré autour d’un trou de vis ou d’une étiquette. Dans un logement **au-dessus d’un commerce**, vérifiez aussi le passage du compteur, s’il longe la chambre.',
      'Des plaques rosées le long de l’élastique d’un pyjama orientent vers autre chose. Les punaises visent la peau découverte : avant-bras, cou, chevilles.',
      'Un concentré de tout ce qui précède. S’il se trouve sur le canapé d’une salle de repos ou d’un salon, éloignez les vestes et condamnez le siège avec un simple drap.',
    ],
  },
  chiffres: {
    titre: 'Saint-Ouen-l’Aumône : neuf données sur les logements que visitent les punaises de lit',
    intro: 'Ville récente, ville de passage, ville de travail : les immeubles y ont moins de mémoire qu’ailleurs, et les occupants y bougent davantage. Le recensement le montre ligne après ligne.',
    lignes: [
      { i: 'Hommes vivant seuls', v: '2 000 ménages, contre 1 105 en 2012', x: 'Une progression spectaculaire. Personne pour comparer ses boutons : le drap clair devient le meilleur témoin.' },
      { i: 'Studios et logements d’une pièce', v: '919, contre 383 en 2012', x: 'Plus du double. Lit, repas et télétravail dans le même espace : tout objet posé au sol est à moins de trois pas de l’oreiller.' },
      { i: 'Locataires', v: '5 388 ménages, soit 51,4 %', x: 'Ils dépassent les propriétaires. La première démarche est donc un écrit, adressé à celui qui loue.' },
      { i: 'Achevés après 1990', v: '2 366 jusqu’en 2005, puis 2 198 jusqu’en 2020', x: 'Une ville jeune. Les cloisons légères et les faux plafonds remplacent les parquets disjoints comme points à surveiller.' },
      { i: 'Achevés avant 1919', v: '191, soit 1,8 %', x: 'Une rareté ici, surtout visible du côté de l’ancien faubourg. Ces planchers-là exigent une vapeur très lente.' },
      { i: 'Emménagés depuis moins de deux ans', v: '1 098, soit 10,5 %', x: 'Un ménage sur dix vient de porter ses meubles dans un escalier. Le camion et ses couvertures font partie de l’histoire.' },
      { i: 'Familles monoparentales', v: '1 552, contre 1 103 en 2017', x: 'Un adulte, des enfants, un emploi : la préparation doit tenir en deux soirées, pas en une semaine.' },
      { i: 'Hôtels au 1er janvier 2026', v: '3 établissements, 214 chambres', x: 'Une clientèle en déplacement, présente en semaine. Le contrôle du lundi matin suit le départ des visiteurs du week-end.' },
      { i: 'Ancienneté moyenne d’occupation', v: '12,6 ans', x: 'Tous statuts confondus. Assez pour oublier ce qu’il y a derrière l’armoire, pas assez pour connaître tout l’immeuble.' },
    ],
    note: 'Sources : recensement de 2023 et statistiques du tourisme au 1er janvier 2026, publiés par l’Insee. Ces nombres portent sur l’habitat ; ils ne disent rien du nombre de chambres infestées. Pour cela, voyez les études réunies dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Studio, bureau, pavillon : le traitement des punaises de lit lieu par lieu à Saint-Ouen-l’Aumône',
    intro: 'De la place du marché aux parcs d’activités, on ne dort pas partout, mais on s’assoit partout. Voici comment nous abordons les principales configurations de la commune.',
    lignes: [
      { l: 'Studio au Val de Liesse', risque: 'Canapé-lit, sac de sport, penderie sans porte', methode: '**Neige carbonique** du lit à la penderie, vapeur en plinthe', preparer: 'Réunir le linge dans deux sacs, vider le dessous du canapé' },
      { l: 'Quatre-pièces à Chennevières', risque: 'Doublages, chambres d’enfants alignées, gaine du palier', methode: '**Mixte**, avec visite des appartements contigus', preparer: 'Demander au bailleur la liste des voisins à prévenir' },
      { l: 'Logement au-dessus d’une boutique', risque: 'Escalier commun, réserve, plancher ancien', methode: 'Vapeur sur le plancher, froid sur la literie', preparer: 'Avertir le commerçant, fermer la porte de la réserve' },
      { l: 'Pavillon d’Épluches avec chambre louée', risque: 'Lit du locataire, salle de bains partagée, couloir', methode: 'Froid et vapeur dans la chambre, inspection des autres lits', preparer: 'Choisir ensemble une date et un interlocuteur' },
      { l: 'Salle de repos d’un bureau', risque: 'Canapé, fauteuils, vestiaires en tissu', methode: '**Cryogénie** en dehors des heures de travail', preparer: 'Condamner le siège suspect, garder les vestes à distance' },
      { l: 'Chambre de foyer ou de résidence', risque: 'Lit métallique, table de nuit, effets personnels en sacs', methode: 'Traitement au froid, chambres mitoyennes contrôlées', preparer: 'Prévenir l’équipe, ne pas échanger les matelas' },
    ],
    fin: 'Pour le traitement des punaises de lit d’un local professionnel comme d’un studio, le principe est identique : des photos, un nombre de pièces, un devis gratuit. Les particuliers trouveront les repères de prix dans nos [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Saint-Ouen-l’Aumône : travailler, emménager, louer, le guide des trajets ordinaires',
    intro: 'Un pont, cinq gares, quatre parcs d’activités : ici, les affaires se déplacent autant que les personnes. Huit scènes de la semaine, du camion du samedi au rayon de la médiathèque.',
    blocs: [
      { t: 'Le camion loué pour la journée, et ses couvertures grises', paras: [
        'D’une rive à l’autre de l’Oise, un déménagement se fait en trois allers-retours. On loue un utilitaire le samedi matin, on réunit deux amis, on glisse les meubles entre des couvertures matelassées fournies avec le véhicule. Ces couvertures ont enveloppé le lit de quelqu’un d’autre la veille, et personne ne les lave entre deux clients.',
        'Apportez les vôtres. De vieux draps, propres, suffisent pour protéger une commode. Balayez le plancher de chargement avant d’y poser quoi que ce soit, éclairez les rails d’arrimage et les angles. Puis **enfermez matelas et sommier dans des housses** vendues au rayon déménagement, fermées avec un ruban large. Elles coûtent moins cher que l’essence du trajet et servent encore à l’arrivée.',
        'Chargez la literie en dernier, déchargez-la en premier : elle passera le moins de temps possible au contact du reste. Une fois dans la chambre, retirez la housse au-dessus d’un drap clair et regardez ce qui tombe. Rien, vous montez le lit. Quelque chose, vous refermez, vous photographiez, vous appelez. L’emménagement continue dans les autres pièces, et la soirée pizza aussi.',
      ] },
      { t: 'Trois nuits d’hôtel par semaine : la routine du technicien itinérant', paras: [
        'Les parcs d’activités de la ville emploient des personnes qui ne tiennent pas en place : montage, maintenance, formation, vente. Lundi à Lille, mercredi à Nancy, vendredi à la maison. À ce rythme, on ne fait plus vraiment attention à la chambre. On entre, on jette la sacoche sur le lit, on allume la télévision.',
        'Gagnez ce combat à l’arrivée, pas au retour. Sacoche au crochet de la porte, valise dans la douche, deux minutes pour soulever le drap côté tête. Ensuite seulement, les chaussures. **Laissez la valise fermée quand vous ne vous en servez pas** ; un bagage béant toute la nuit est une invitation. Une poche plastique pour le linge porté complète l’équipement. En cas de découverte sur place, suivez notre fiche [punaises à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        'Le vendredi, le sac s’arrête à la buanderie. Vêtements au lavage chaud, trousse essuyée, valise rangée hors de la chambre. Si vous repartez le lundi, un crochet dans l’entrée fait l’affaire. Cette discipline paraît rigide pendant quinze jours, puis elle devient aussi automatique que la ceinture en voiture. Et si votre conjoint se gratte alors que vous dormiez ailleurs, ne vous croyez pas hors de cause : la valise, elle, était bien là. Regardez-la avant de regarder le chat.',
      ] },
      { t: 'Le canapé de la salle de repos', paras: [
        'Imaginons une entreprise de vingt salariés qui a mis un canapé à côté de la machine à café. Le meuble vient du salon du directeur, il est confortable, tout le monde l’aime. Un matin, quelqu’un photographie un insecte sur l’accoudoir. En dix minutes, la photo a fait le tour des téléphones, et la journée de travail est terminée avant d’avoir commencé.',
        'Prenez la main tout de suite. Couvrez le siège, éloignez les manteaux, identifiez l’insecte. S’il s’agit bien d’une punaise, écrivez aux équipes : ce que l’on a trouvé, ce qui est fait, ce que chacun peut vérifier chez soi. **Ne cherchez pas qui l’a apportée.** Une chasse au coupable pousse les autres à se taire, et vous perdez les informations dont vous avez besoin.',
        'Un bureau sans dormeur ne nourrit guère une colonie, mais un salarié qui fait la sieste ou un veilleur de nuit change la donne. Nous inspectons les sièges rembourrés, les vestiaires et les pièces voisines, puis nous traitons au froid ce qui doit l’être, le soir ou le samedi, sans supplément. Voir nos solutions pour les [professionnels](/professionnels), et notre article sur les [punaises de lit au travail](/blog/punaises-de-lit-au-travail) à partager avec les équipes.',
      ] },
      { t: 'Chennevières et les cités réhabilitées : ce que la rénovation a changé', paras: [
        'Le quartier date du milieu des années 1970 et il a été entièrement réhabilité. Façades, halls, équipements : les habitants ont gagné en confort. Sur le plan des insectes, une rénovation supprime des cachettes et en crée parfois d’autres. Derrière un doublage isolant, entre la plaque et le mur d’origine, il reste un vide de quelques centimètres.',
        'Ce vide ne pose pas de difficulté tant que ses bords sont fermés. Passez la main au ras du sol, derrière le lit. Vous sentez un courant d’air ? Une plinthe qui bouge ? Une prise qui flotte dans son boîtier ? Signalez-les au bailleur au même titre qu’un robinet qui fuit. La réparation est courte et elle profite aussi à votre facture de chauffage.',
        'En cas d’alerte, évitez le bricolage immédiat. Le technicien a besoin de ces ouvertures pour travailler, et le **traitement des punaises de lit** passe avant le mastic. Mentionnez les travaux que l’immeuble a connus et leur année si vous la connaissez. Un appartement voisin qui a gardé ses anciennes cloisons ne se comporte pas comme le vôtre. Pour les démarches avec l’organisme, notre [guide du logement social](/blog/punaises-de-lit-hlm-logement-social) donne des modèles de phrases à reprendre.',
      ] },
      { t: 'Louer une chambre dans son pavillon', paras: [
        'Du côté d’Épluches, une chambre s’est libérée. Vous la louez à un apprenti, à une stagiaire, à un salarié en mission de six mois. Il aura sa clé, un bout d’étagère dans le réfrigérateur et l’accès au jardin. Vous partagez le toit, la machine à laver et, si les choses tournent mal, les insectes.',
        'Préparez la pièce comme une petite location professionnelle. Lit à lattes apparentes plutôt que coffre, matelas sous housse intégrale, chevet lavable, pas de tapis au pied du lit. Remettez des draps clairs. Le jour de l’arrivée, montrez où ranger la valise. **Une clause simple**, « prévenez-moi à la première piqûre, il n’y aura aucun reproche », rend plus de services que trois pages de règlement.',
        'S’il vous alerte, traitez sa chambre comme un logement loué, car c’en est un. Vous devez lui fournir un lieu exempt de nuisibles. Proposez-lui de rester dans son lit jusqu’à la visite, contrôlez le vôtre et celui des enfants. Le couloir et la salle de bains commune se vérifient vite ; le panier de linge partagé, en revanche, se remplace pendant le suivi par deux paniers distincts.',
      ] },
      { t: 'Au-dessus de la boutique, rue du Général-Leclerc', paras: [
        'Dans l’artère commerçante, le rez-de-chaussée vend et l’étage habite. L’escalier est étroit, la réserve donne sur la cour, le plancher de l’appartement est le plafond du magasin. Une cliente ne ramènera pas de punaises en venant chercher du pain. Mais le logement et le commerce se touchent, et leurs occupants n’ont ni les mêmes horaires ni les mêmes intérêts.',
        'Si vous habitez là, parlez au commerçant avant qu’il ne l’apprenne autrement. Dites-lui que seul l’étage est concerné, que l’insecte cherche des dormeurs et que l’intervention aura lieu un jour de fermeture ou en soirée. S’il stocke des vêtements, des coussins ou des meubles d’occasion, la conversation est différente : la réserve mérite alors un coup d’œil, et l’origine peut être en bas.',
        'Côté technique, ces vieux immeubles du faubourg ont peu d’équivalents dans la commune, où 1,8 % seulement des résidences principales datent d’avant 1919. Le plancher demande une **vapeur appliquée avec lenteur**, lame après lame. Un véhicule discret est possible sur demande, ce qui évite d’alimenter les bavardages de la rue un matin de marché.',
      ] },
      { t: 'Livres de la médiathèque, jeux prêtés : faut-il s’en méfier ?', paras: [
        'La Prairie a sa médiathèque, et les enfants rapportent des piles d’albums à la maison. Un livre lu au lit, posé contre l’oreiller, puis rendu : le chemin paraît tout tracé pour une punaise. Dans la réalité, il reste étroit. Un ouvrage manipulé chaque semaine n’est pas un gîte confortable, et l’insecte préfère un sommier immobile.',
        'Une habitude suffit : les livres empruntés dorment sur une étagère, pas dans le lit. Si votre logement est touché, ne rendez rien sans contrôle. Feuilletez l’ouvrage au-dessus d’une surface claire, regardez la gouttière du dos et la couverture plastifiée. En cas de trace, **enfermez-le dans un sachet et prévenez l’accueil** par téléphone avant de vous déplacer.',
        'Les livres supportent bien le grand froid. Glissés dans un sac hermétique, 72 heures au moins à −20 °C, ils ressortent intacts si l’on attend qu’ils reviennent à température avant d’ouvrir. Oubliez le four, le micro-ondes et les sprays. Même chose pour un jeu de société : la boîte en carton se vérifie, les pions n’intéressent personne. Vos affaires de lecture peuvent d’ailleurs rester en place pendant l’intervention, à condition de nous montrer la pile posée au pied du lit.',
      ] },
      { t: 'Un parent seul, deux enfants, deux soirées pour tout préparer', paras: [
        'La liste reçue par message vous décourage déjà. Reprenez-la autrement. Premier soir : les draps des trois lits, une machine à 60 °C, un sac fermé par personne. Second soir : le dessous des lits, le tour des plinthes, le sac d’école accroché à la porte. Le reste peut attendre, y compris la vaisselle et les placards de la cuisine.',
        'Occupez les enfants avec une mission. L’un numérote les sacs, l’autre surveille que rien ne traîne au sol. Expliquez sans effrayer : un petit insecte s’est installé, un technicien vient, la maison ne change pas. **Demandez de l’aide pour une seule chose**, la garde du matin de la séance. Et si la préparation dépasse vos forces, dites-le-nous au moment du devis plutôt que la veille au soir.',
        'Après la séance, la tentation est grande de tout rouvrir et de tout relaver. Résistez. Gardez les sacs propres fermés pendant l’intervalle entre les deux visites, sortez-en trois tenues par enfant et vivez avec. La maison ressemble à un départ en vacances, ce que les petits trouvent plutôt drôle. Chaque dimanche, regardez ensemble le bord des matelas : celui qui tient la lampe devient le responsable officiel. Un rituel de deux minutes les rassure davantage qu’une promesse, et il vous évite de vous relever la nuit pour vérifier.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Chasser les punaises de lit à Saint-Ouen-l’Aumône : l’agenda d’un cas type',
    intro: 'Imaginons un homme de trente-cinq ans, seul dans un studio du Val de Liesse, à l’hôtel trois nuits par semaine pour son travail. Il découvre des taches sur son drap-housse un vendredi.',
    etapes: [
      { t: 'Vendredi soir', x: 'Il n’appelle pas ses amis pour dormir ailleurs. Il photographie le drap, l’angle du matelas et l’intérieur de sa valise, puis envoie le tout au 07 68 07 72 19.' },
      { t: 'Samedi', x: 'Nous confirmons, posons quelques questions sur les hôtels et l’immeuble, puis adressons le devis. Pour un studio, il démarre à **290 € TTC**, second passage compris.' },
      { t: 'Dimanche et lundi', x: 'Deux lessives à 60 °C, la valise dans un sac étanche, le propriétaire informé par courriel. Il part en déplacement avec un autre bagage, contrôlé.' },
      { t: 'Le jeudi de son retour', x: 'Séance en fin de journée. Le canapé-lit s’ouvre, le froid traite les tissus, la vapeur suit les plinthes. La valise passe entre les mains du technicien.' },
      { t: 'La période de surveillance', x: 'De retour chaque week-end, il inspecte le drap témoin. Dix à quinze jours séparent les deux séances, le temps que les œufs restés cachés éclosent.' },
      { t: 'La fin du dossier', x: 'Second passage, attestation remise au locataire et au propriétaire. Les douze mois de garantie commencent, et la valise a désormais sa place dans l’entrée.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Saint-Ouen-l’Aumône : comment choisir votre exterminateur en six questions',
    intro: 'Particulier, bailleur ou chef d’entreprise, le tri se fait de la même manière. Une société de désinsectisation doit accepter ces questions avant l’intervention, pas après.',
    criteres: [
      { t: 'Le devis distingue-t-il les pièces ?', x: 'Chambre, séjour, bureau : chacune doit être nommée. Une ligne unique du type « traitement complet » ne vous apprend rien et vous engage quand même.' },
      { t: 'La somme annoncée est-elle finale ?', x: 'Demandez si le déplacement, le soir ou le dimanche s’ajoutent. Chez nous, non. Au-delà du T1, le montant est fixé par un devis gratuit, avant la visite.' },
      { t: 'Que se passe-t-il quinze jours plus tard ?', x: 'La bonne réponse est : « nous revenons, c’est prévu ». Nos deux passages sont compris, à 10 à 15 jours d’intervalle.' },
      { t: 'Puis-je voir votre Certibiocide ?', x: 'Le certificat est personnel et daté. Il concerne l’emploi des insecticides professionnels, même lorsque la séance commence par du froid.' },
      { t: 'Quelle consigne pour mes enfants et mes voisins ?', x: 'Une réponse précise indique les pièces accessibles, l’heure du retour et les logements à vérifier. Un haussement d’épaules indique le contraire.' },
      { t: 'Quels papiers vais-je garder ?', x: 'Devis, attestation, garantie d’un an. En cas d’urgence ou de litige avec un bailleur, ces trois feuilles remplacent une longue explication.' },
    ],
  },
  faq: [
    { q: 'Les couvertures d’un camion de location peuvent-elles transporter des punaises ?', a: 'C’est possible, puisqu’elles enveloppent des meubles venus de logements différents. Le risque reste limité, mais il se supprime facilement : utilisez vos propres draps et des housses fermées pour la literie. Si vous avez déjà employé celles du loueur, contrôlez les coutures de votre matelas une fois par semaine pendant un mois.' },
    { q: 'Mon entreprise doit-elle fermer si l’on trouve une punaise au bureau ?', a: 'Pas nécessairement. Une punaise isolée dans une salle de repos ne justifie pas d’arrêter l’activité. Condamnez le siège, faites identifier l’insecte et inspecter les assises voisines. Le traitement des punaises de lit peut se dérouler en soirée ou le week-end, sans majoration. Informez les salariés avec des faits simples, pour éviter que la rumeur occupe toute la place.' },
    { q: 'Puis-je demander à mon employeur de changer d’hôtel ?', a: 'Oui, et une photo datée facilite la demande. Signalez le problème à la réception, puis à la personne qui réserve vos nuits. Gardez les vêtements concernés dans un sac fermé jusqu’à la maison et lavez-les à 60 °C. Contrôlez ensuite votre valise, surtout la doublure et l’emplacement des roulettes.' },
    { q: 'Le locataire d’une chambre chez l’habitant a-t-il les mêmes droits ?', a: 'Un logement loué doit être exempt de nuisibles, y compris lorsqu’il s’agit d’une chambre dans la maison du propriétaire. Prévenez celui-ci par écrit, même si vous le croisez chaque matin. Le 0806 706 806 peut vous renseigner sur votre situation précise. Dans la pratique, inspecter tous les lits de la maison règle l’affaire plus vite qu’un débat.' },
    { q: 'Une punaise de lit peut-elle descendre dans la boutique du rez-de-chaussée ?', a: 'Elle n’a guère de raison d’y aller, faute de dormeur. Un magasin de meubles, de literie ou de vêtements d’occasion mérite toutefois une vérification, dans les deux sens. Le plus utile est de traiter vite le logement touché et d’inspecter le plancher commun, l’escalier et la réserve, si elle contient des textiles.' },
    { q: 'Faut-il rendre un livre emprunté si mon logement est infesté ?', a: 'Attendez de l’avoir contrôlé et prévenez l’établissement. Un ouvrage sans trace peut être rendu dans un sachet fermé. Un livre suspect passe au moins 72 heures à −20 °C, emballé. Évitez surtout de le glisser dans la boîte de retour la nuit : il se retrouverait au milieu des autres sans que personne soit informé.' },
  ],
}
export default plus
