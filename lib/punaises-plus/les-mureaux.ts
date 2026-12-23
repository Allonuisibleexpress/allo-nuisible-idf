import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78440',
  signes: {
    titre: 'Punaises de lit aux Mureaux : l’enquête commence par six détails',
    intro: 'Pas besoin de matériel. Un cintre en fil de fer déplié pour gratter les fentes, une feuille blanche dessous, et l’on avance chambre par chambre.',
    items: [
      'Elle marche, elle ne saute pas, elle préfère l’ombre. Aux **Musiciens**, glissez la feuille sous la charnière du canapé-lit, puis refermez-le d’un coup sec.',
      'On voit parfois leur dernier repas en transparence, un trait rouge dans un corps clair. Contrôlez le tissu tendu sous les sommiers à ressorts.',
      'Rangés comme des graines dans une cosse. Cherchez-les au bord d’une moquette ou dans le filetage des pieds de lit, que l’on dévisse à la main.',
      'Petits cercles sombres, un peu en relief sur le bois, absorbés par le tissu. Dans un **pavillon de bord de Seine**, éclairez aussi les nez de marche.',
      'Une puce pique plutôt le bas des jambes, un moustique frappe au hasard. Ici, ce sont des lignes ou des bouquets sur ce que le drap laissait nu.',
      'Tout au même endroit, du blanc, du brun, du noir. Un tel point signale une présence de plusieurs semaines ; laissez-le au technicien.',
    ],
  },
  chiffres: {
    titre: 'Les Mureaux, de grands foyers dans de grands logements : dix repères pour cerner les punaises de lit',
    intro: 'Presque trois personnes par logement en moyenne, des chambres d’enfants, des familles installées pour longtemps. Le recensement dessine la ville ; il ne sait rien des insectes qui y passent.',
    lignes: [
      { i: 'Ménages avec enfants en couple', v: '4 508, soit 38,8 %', x: 'Ils étaient 3 862 en 2012. Une fratrie, c’est une suite de matelas à retourner, et une équipe pour le faire.' },
      { i: 'Habitants de moins de 15 ans', v: '8 812, soit 25,4 %', x: 'Un Muriautin sur quatre dort dans un lit d’enfant, à hauteur de plinthe et entouré de peluches.' },
      { i: 'Logements de quatre pièces', v: '3 273, soit 28,1 %', x: 'Trois chambres sur un même couloir : la porte d’en face se contrôle avant celle du voisin.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 718, soit 23,3 %', x: 'La préparation se fait par étapes. Nous vous disons par quelle chambre commencer.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '5 939, soit 50,9 %', x: 'La moitié des foyers. Derrière l’armoire de la chambre, personne n’a regardé depuis l’emménagement.' },
      { i: 'Logements HLM loués vides', v: '4 648, soit 39,8 %', x: 'Un bailleur prévenu tôt peut grouper les visites et faire ouvrir les portes le même matin.' },
      { i: 'Maisons', v: '4 121, soit 33,3 %', x: 'Un tiers du parc, avec garage, cellier et débarras où attendent des coussins et des lits pliants.' },
      { i: 'Construits de 1971 à 1990', v: '4 369, soit 37,7 %', x: 'La tranche d’âge la plus représentée. Revêtements collés et cloisons légères laissent un jour au ras du sol.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 378', x: 'Contre 823 en 2012. La vue baisse, le lit bouge peu : un proche doit regarder à leur place.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 41 chambres', x: 'Les équipes en mission y dorment quelques nuits. La valise se contrôle au départ comme au retour.' },
    ],
    note: 'Source unique : Insee, recensement 2023, complété par le parc hôtelier au 1er janvier 2026. À lire comme le portrait d’un parc de logements. Pour savoir combien de foyers français ont été concernés, ouvrez notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Vigne Blanche, Bècheville, bords de Seine : la méthode contre les punaises de lit aux Mureaux',
    intro: 'Dans un traitement des punaises de lit, le plan du logement décide de l’ordre de la visite. Six exemples types pour situer le vôtre.',
    lignes: [
      { l: 'Cinq-pièces à la Vigne Blanche', risque: 'Couloir des chambres, lits d’enfants, gaine des sanitaires', methode: 'Protocole **mixte**, chambres traitées dans l’ordre du couloir', preparer: 'Une chambre rangée par soir, du fond vers l’entrée' },
      { l: 'Trois-pièces à Bècheville', risque: 'Canapé-lit du séjour, cloison entre les chambres', methode: '**Neige carbonique** sur les couchages, vapeur au ras du sol', preparer: 'Déplier le canapé, sortir les coussins de leur housse' },
      { l: 'Appartement réhabilité, écoquartier Molière', risque: 'Plinthes neuves, meubles anciens, tête de lit', methode: 'Froid sur les meubles d’origine, contrôle des murs refaits', preparer: 'Repérer les meubles venus de l’ancien logement' },
      { l: 'Pavillon près du fleuve', risque: 'Marches, chambres sous le toit, cellier', methode: '**Vapeur sèche** dans l’escalier, froid à l’étage', preparer: 'Garder les coussins de jardin dans le cellier' },
      { l: 'Maison ancienne du centre', risque: 'Poutres, plancher, porte entre deux chambres', methode: 'Vapeur dans les fentes, literie traitée sur place', preparer: 'Dégager le dessous des poutres et les seuils' },
      { l: 'Chambre d’un parent âgé accueilli chez ses enfants', risque: 'Lit et fauteuil apportés, couvertures anciennes', methode: 'Froid sur le mobilier, sans quitter la maison', preparer: 'Laisser le fauteuil dans la pièce, vêtements en sac' },
    ],
    fin: 'Plus le logement est vaste, plus il est utile de savoir ce qui est réellement touché. Notre devis gratuit s’en tient à ces pièces-là. Le mode de calcul, studio et T1 dès 290 € TTC compris, est décrit sur la page [prix punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit aux Mureaux : le guide des grandes tribus, des aînés et des équipes en mission',
    intro: 'Huit situations que l’on rencontre dans une ville familiale, avec une idée simple pour chacune. Lisez d’abord celle qui vous concerne ce soir.',
    blocs: [
      {
        t: 'Et si ce n’était pas une punaise ? Éviter la fausse alerte',
        paras: [
          'Un bouton au réveil, une recherche sur le téléphone, et voilà toute la maison convaincue. Avant de vider les armoires, demandez une preuve. Une piqûre est un indice, pas un verdict : moustique, puce, allergie et punaise laissent des marques qui se ressemblent. Seul un insecte, une peau vide ou une série de taches noires permet de conclure.',
          'Faites le test des trois soirs. Le premier, un drap uni et propre. Le deuxième, un tour de lampe le long des coutures et du sommier. Le troisième, une photo de tout ce qui paraît étrange, même un grain de poussière. Si rien n’apparaît, continuez une fois par semaine pendant un mois et cherchez une autre explication, avec votre médecin si les démangeaisons durent. Un mois correspond à peu près au temps qu’il faut à un œuf pour donner un adulte entre 21 et 27 °C ; au-delà, un lit toujours propre est une vraie bonne nouvelle.',
          'Vous avez trouvé un insecte sans savoir le nommer ? Ne l’écrasez pas. Posez un verre dessus, glissez une feuille, prenez la photo de près puis avec une pièce de monnaie. Notre réponse ne coûte rien et peut vous épargner un traitement inutile. En attendant, comparez avec l’article [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit), qui départage deux coupables régulièrement confondus.',
        ],
      },
      {
        t: 'Laver pour six : une organisation de machine à laver',
        paras: [
          'Six dormeurs, ce sont six parures, des taies à la pelle, des pyjamas, des plaids. En une seule journée, c’est intenable. Étalez le lavage sur la semaine qui précède la visite, sans perdre le bénéfice du travail déjà fait. La clé est le **sens unique** : le sale quitte la chambre en sac fermé, le propre revient dans un sac neuf.',
          'Tenez l’ordre suivant. Jour un, le linge du lit où une trace a été vue. Jour deux et trois, les autres lits de la même chambre. Ensuite, les chambres voisines, puis le canapé. Chaque sac porte un prénom. Le propre ne retourne pas dans l’armoire : il attend, fermé, que le technicien ait contrôlé la pièce.',
          'Tout ne va pas à 60 °C, et ce n’est pas grave. Un pull fragile, une robe de fête, une peluche électronique ont droit à trois jours pleins dans un congélateur à −20 °C, à l’abri dans une pochette. Si vous n’avez qu’un petit freezer, faites des tournées, la date au feutre sur chaque sachet. L’article sur les [vêtements](/blog/traiter-vetements-punaises-de-lit) donne la conduite à tenir tissu par tissu.',
        ],
      },
      {
        t: 'Un parent âgé rejoint la famille : son fauteuil arrive avec lui',
        paras: [
          'Les Muriautins de 80 ans et plus étaient 823 en 2012, ils sont 1 378 aujourd’hui. Certains viennent vivre chez leurs enfants, avec leur lit, un fauteuil à oreilles et une valise de couvertures. Ces objets ont une valeur que l’on ne discute pas. Ils ont aussi passé des années au même endroit, sans que personne les retourne.',
          'Organisez la visite de l’ancien logement une semaine avant. Asseyez-vous sur le lit, soulevez la couverture, passez la lampe sous le fauteuil, regardez la toile tendue au dos. Demandez à votre parent s’il se gratte, depuis quand, et ne vous contentez pas d’un « ça va ». La peau marque parfois peu à cet âge, et l’habitude fait le reste.',
          'Un doute ? Traitez là-bas, avant le transport, ou laissez le fauteuil **en quarantaine dans une pièce sans lit** jusqu’à notre passage. Le froid respecte le tissu et ne laisse aucun produit sur les accoudoirs. Ainsi, la personne retrouve son siège, et les petits-enfants gardent leur chambre saine. Un cas réel, chez une cliente âgée, est raconté dans [ce chantier à Ivry](/blog/punaises-de-lit-ivry-sur-seine-personne-agee).',
        ],
      },
      {
        t: 'Partir en mission deux mois : la chambre vide et la valise pleine',
        paras: [
          'Automobile, aéronautique, chantiers : les métiers de la vallée de la Seine envoient des salariés loin de chez eux. Une chambre louée au mois, un hôtel, un appartement partagé avec deux collègues. Les affaires s’installent, les placards se remplissent, et la prudence des premiers soirs s’efface au bout d’une semaine.',
          'Gardez une habitude de la première nuit à la dernière : le linge sale voyage dans un sac étanche, séparé du reste, et la valise dort sur une chaise ou un porte-bagages. Dans un appartement partagé, prévenez vos collègues si vous voyez quelque chose ; le logement partagé est l’un des facteurs de risque relevés par l’Anses. La veille du départ, regardez la valise vide avant de la remplir. Si vous repartez chaque lundi vers la même chambre, laissez sur place un drap clair à vous : vous le connaissez, et la moindre tache nouvelle vous sautera aux yeux.',
          'À la maison, prévenez votre famille de l’heure d’arrivée et de la règle : le bagage reste dans la salle de bains, on se retrouve d’abord, on déballe demain. Si votre conjoint vous annonce des piqûres alors que vous étiez absent, ne cherchez pas du côté de la mission mais d’un visiteur ou d’un meuble récent. Les dates innocentent aussi bien qu’elles désignent. Pour les séjours courts, voyez [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Vendre, donner, débarrasser : penser à celui qui reçoit',
        paras: [
          'On parle toujours de l’acheteur imprudent, jamais du vendeur distrait. Au printemps, les familles des Mureaux vident une chambre d’enfant ou un cellier, et ce qui part d’un appartement entre dans un autre. Avant de publier une annonce ou de porter un carton à une cousine, posez-vous une question : quelqu’un s’est-il gratté chez nous cette année ?',
          'Si la réponse est non, contrôlez quand même les objets de chambre. Une photo du dessous du lit, une autre du fond des tiroirs, et vous rassurez l’acheteur mieux qu’avec une phrase. Si la réponse est oui, **rien ne sort** avant la fin du second passage et le contrôle du technicien. Expliquez-le sans détour : on vous en saura gré. Une date de disponibilité repoussée de trois semaines n’a jamais fait fuir un acheteur sérieux.',
          'Pour ce qui doit être jeté, emballez dans la chambre, fermez, marquez l’emballage d’une croix et du mot « infesté ». Coupez la toile d’un matelas ou d’un fauteuil pour que personne ne le remonte. Le trottoir n’est pas un lieu de don : un canapé posé dehors le vendredi soir a trouvé un salon avant le ramassage. Vous protégez ainsi un voisin que vous ne connaissez pas encore.',
        ],
      },
      {
        t: 'Visite groupée dans l’immeuble : être là, ouvrir, ou confier la clé',
        paras: [
          'Quand plusieurs logements d’une même cage sont à voir, tout se joue sur la présence. Un appartement fermé au milieu d’une série laisse un trou dans l’inspection. Dès que le bailleur ou le syndic annonce une date, notez-la, prévenez l’école ou l’employeur, ou choisissez une personne qui ouvrira à votre place.',
          'Préparez une fiche pour elle. Votre numéro, les pièces où l’on dort, l’endroit de la trace, le nom de l’animal et la pièce où il attendra. Ajoutez ce que vous refusez, par exemple un produit dans la chambre du bébé : le technicien proposera le froid ou la vapeur. La personne n’a rien à décider, elle transmet. Un téléphone allumé suffit si une question se pose.',
          'Après la visite, demandez deux choses : le constat de votre logement et la date du retour, dix à quinze jours plus tard. Remettez une copie au gardien si l’immeuble est géré par un organisme. Un traitement des punaises de lit mené dans un immeuble laisse ainsi une trace que tout le monde peut consulter, même quand le gardien change. Si un voisin n’a pas pu ouvrir, dites-le sans l’accabler et proposez votre aide pour la fois suivante. Une société de désinsectisation traite des chambres ; ce sont les habitants qui rendent l’immeuble accessible. À lire aussi : [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Garage, cellier, coussins de jardin : l’arrière-boutique du pavillon',
        paras: [
          'Dans les 4 121 maisons de la ville, les chambres sont surveillées, les annexes jamais. On y empile les coussins du salon d’été, un lit parapluie, la banquette de l’ancien séjour. Or la punaise ne vit pas dans un garage, faute de dormeur. Elle peut y patienter, si on l’y a transportée, jusqu’au soir où la banquette remonte.',
          'Classez ce stock en deux : le dur et le mou. Le dur, chaises, tables, étagères, se passe d’inquiétude. Le mou demande une décision. Un coussin que personne n’a touché depuis deux ans part, une couverture utile se lave puis se range dans un bac fermé, un matelas de secours se remplace par un modèle neuf plié dans son sac. En une matinée, l’essentiel des cachettes a disparu.',
          'Ne faites pas du garage une salle d’attente pour literie suspecte. L’hiver au bord de la Seine n’a pas la constance d’un congélateur, et la mousse protège ce qu’elle abrite. Un lit touché reste dans sa chambre jusqu’au traitement. C’est la [cryogénie](/services/cryogenie-punaises-de-lit) qui apporte le froid jusqu’à lui, à environ −78 °C, et non l’inverse.',
        ],
      },
      {
        t: 'Garder le moral, garder le sommeil',
        paras: [
          'On n’en parle pas assez : vivre avec des punaises use les nerfs. On sursaute au moindre picotement, on inspecte l’oreiller à trois heures du matin, on s’en veut. Dans une famille, l’inquiétude d’un adulte devient vite celle des enfants. Remettre le problème à sa taille fait partie du traitement des punaises de lit, au même titre que la vapeur.',
          'Fixez une heure pour s’en occuper, par exemple vingt minutes après le dîner, puis passez à autre chose. Un seul carnet, une seule personne qui tient le téléphone avec nous. Le soir, on dort **à sa place**, avec un drap clair et une lampe à portée de main, sans tour de garde. Se relayer pour surveiller n’attrape aucun insecte et fatigue tout le monde.',
          'Dites aussi ce que cet insecte n’est pas. Il ne transmet pas de maladie connue, il n’est pas le signe d’une maison mal tenue, il ne vous suivra pas toute la vie. Nous intervenons en urgence quand la fatigue devient lourde ou qu’un tout-petit est touché, soirs et week-ends au même prix. Demandez-nous aussi ce qui va se passer, étape par étape : l’inconnu pèse plus que l’insecte. Un rendez-vous noté au calendrier, déjà, rend les nuits plus calmes.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit aux Mureaux : à quoi ressemblent les semaines d’un traitement',
    intro: 'Exemple type : un cinq-pièces à Bècheville, deux adultes, quatre enfants, un canapé-lit utilisé tous les soirs, des traces dans deux chambres.',
    etapes: [
      { t: 'J : la confirmation', x: 'L’insecte sous un verre, une photo nette, un appel au 07 68 07 72 19. Nous répondons sur l’espèce avant de parler travaux.' },
      { t: 'Dans la foulée : le chiffrage', x: 'Nombre de couchages, durée, voisins. Le devis est gratuit et le prix fixé avant la visite, que vous payiez ou que le bailleur s’en charge.' },
      { t: 'La semaine d’avant : une chambre par soir', x: 'Lavage à 60 °C, sacs au nom de chacun, dessous de lit libres. Le canapé-lit se prépare en dernier.' },
      { t: 'Premier passage : le couloir d’un bout à l’autre', x: 'Inspection de toutes les chambres et du séjour, traitement des couchages touchés au froid, des fentes à la vapeur ou au produit.' },
      { t: 'Deuxième passage : les retardataires', x: 'Entre dix et quinze jours après. Les dernières larves sont sorties des œufs, le technicien les attend là où il a noté des traces.' },
      { t: 'Ensuite : une année couverte', x: 'Attestation remise, garantie écrite, sacs vidés tranquillement. Une photo mensuelle du lit le plus exposé suffit à vous rassurer.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son entreprise contre les punaises de lit aux Mureaux : six réflexes de consommateur averti',
    intro: 'Dans une grande famille, un traitement des punaises de lit mal engagé se paie en lessives et en nuits. Prenez le temps de ces six vérifications.',
    criteres: [
      { t: 'Faites confirmer l’insecte', x: 'Une entreprise honnête commence par regarder votre photo. Si ce n’est pas une punaise de lit, elle doit vous le dire.' },
      { t: 'Demandez un prix par logement, pas par surprise', x: 'Studio ou T1 à partir de **290 € TTC**, grand logement sur devis gratuit. La somme est connue avant la venue.' },
      { t: 'Vérifiez le calendrier', x: 'Deux passages, dix à quinze jours d’écart, un seul montant. Écrivez les deux dates sur le même papier.' },
      { t: 'Exigez le certificat', x: 'Un exterminateur qui utilise un insecticide professionnel est titulaire du **Certibiocide**. La vérification prend dix secondes.' },
      { t: 'Parlez des plus fragiles', x: 'Bébé, grossesse, grand âge, animal : la réponse doit changer selon les chambres, avec du froid ou de la vapeur quand il le faut.' },
      { t: 'Gardez une preuve', x: 'Attestation et garantie d’un an, à photographier dès leur remise. Le papier se perd, la photo se retrouve.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit vivent-elles dans les cheveux ?', a: 'Non, contrairement aux poux, elles ne s’installent pas sur le corps. Elles viennent se nourrir la nuit, puis retournent se cacher près du lit. Un shampooing ou un traitement antipoux n’y change donc rien. Contrôlez le matelas, le sommier et la tête de lit. Si vous trouvez un insecte dans une chevelure, photographiez-le pour l’identifier.' },
    { q: 'Peut-on prendre son bain ou sa douche pour éviter les piqûres ?', a: 'Se laver ne les éloigne pas, car elles repèrent la respiration et la chaleur d’un dormeur, pas une odeur de peau sale. Gardez vos habitudes, sans vous frotter davantage. Ce qui aide vraiment se passe autour du lit : draps à 60 °C, couette qui ne touche pas le sol, cadre écarté du mur, et un rendez-vous pris sans attendre.' },
    { q: 'Faut-il tout passer à l’eau de Javel avant votre visite ?', a: 'Non, et cela peut gêner l’inspection en effaçant les taches qui nous guident. La javel ne pénètre pas dans les fentes où se trouvent les œufs, et elle abîme les tissus. Contentez-vous du linge à 60 °C, d’un aspirateur dont le sac part aussitôt, et de l’espace libre autour des lits. Le reste est notre travail.' },
    { q: 'Mon canapé-lit sert tous les soirs : puis-je continuer à y dormir ?', a: 'Oui, jusqu’au traitement, pour ne pas transporter les insectes dans une chambre saine. Changez les draps à 60 °C, repliez-le après avoir regardé le mécanisme et gardez les couvertures dans un sac. Dites-nous qu’il sert chaque nuit : il compte alors comme un lit à part entière dans l’inspection et dans le devis.' },
    { q: 'Comment expliquer les punaises de lit à un jeune enfant ?', a: 'Avec des mots simples : de petits insectes se cachent près du lit, ils font des boutons qui grattent, quelqu’un va venir s’en occuper. Évitez le mot invasion et montrez-lui sa peluche au congélateur comme une aventure. Laissez-le dormir dans son lit. Un enfant à qui l’on a parlé signale plus vite une nouvelle marque.' },
    { q: 'Que faire si un voisin des Mureaux refuse la visite ?', a: 'Restez cordial et passez par le bailleur ou le syndic, qui peut lui écrire et lui proposer un autre horaire. Le refus vient parfois d’une gêne ou d’un travail de nuit. De votre côté, faites traiter votre logement et signalez-nous le mur commun. Vos courriers datés seront utiles, et le 0806 706 806 répond aux questions des occupants.' },
  ],
}
export default plus
