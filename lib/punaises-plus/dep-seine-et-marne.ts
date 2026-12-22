import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: 'DEP-77',
  signes: {
    titre: 'Six traces de punaises de lit à savoir lire dans une maison de Seine-et-Marne',
    intro: 'Dans un pavillon, on a vite fait de chercher partout et de ne rien voir. Procédez dans l’ordre : le lit de la personne piquée, sa table de nuit, la plinthe la plus proche, puis le palier. Ces six photos vous disent quoi reconnaître à chaque étape.',
    items: [
      'Brune, ovale, plate comme une lentille avant son repas : l’adulte mesure 5 à 7 mm. En pavillon, retournez d’abord la **latte centrale** du sommier, là où le bois touche le cadre.',
      'De 1,5 à 4,5 mm selon leur âge, elles passent par cinq stades. Leur couleur claire les cache sur un **canapé écru** : cherchez plutôt la peau vide qu’elles abandonnent à chaque mue.',
      'Un millimètre, blanc nacré, collé au support. Les vis d’un **lit superposé** et le dessous d’un tiroir de commode briarde en abritent là où l’éponge ne passe jamais.',
      'Petites, noires, rondes, elles pénètrent le tissu au lieu de rouler sous le doigt. Regardez l’ourlet du **rideau de chambre** et le haut de la plinthe derrière l’oreiller.',
      'Trois boutons alignés sur un avant-bras intriguent, rien de plus. Notez la date et le lit occupé : si l’hôte d’un week-end et l’enfant de la maison se plaignent de la **même pièce**, vous tenez une piste.',
      'Adultes, larves, œufs et taches réunis dans un angle : la colonie est chez elle. Prenez la photo, refermez doucement, et ne transportez rien par **l’escalier** avant la visite.',
    ],
  },
  chiffres: {
    titre: 'La Seine-et-Marne en dix chiffres : le terrain des punaises de lit, vu par l’Insee',
    intro: 'Aucun recensement ne dénombre les insectes. Mais savoir qui habite où, depuis quand et dans combien de pièces aide à comprendre pourquoi une alerte à Melun ne ressemble pas à une alerte à Ozoir-la-Ferrière.',
    lignes: [
      { i: 'Logements dans le département', v: '661 580', x: 'Ils étaient 574 403 en 2012. Chaque programme livré remplit des camions de meubles, et c’est le mobilier qui transporte l’insecte.' },
      { i: 'Maisons', v: '365 163, soit 55,2 %', x: 'Parmi les villes que nous avons comparées, Mitry-Mory arrive en tête : près de deux logements sur trois y sont des maisons. À Melun, c’est l’inverse : plus de huit sur dix sont des appartements.' },
      { i: 'Résidences de cinq pièces ou plus', v: '222 295, soit 37,2 %', x: 'Des lits à passer en revue par trois ou quatre, dont certains servent deux fois par an. À Ozoir, plus de quatre logements sur dix ont cette taille ; à Melun, environ un sur huit.' },
      { i: 'Logements d’une pièce', v: '34 555, soit 5,8 %', x: 'La part grimpe à près d’une résidence sur six à Champs-sur-Marne, ville étudiante. Dans ces studios, le lit, la cuisine et la penderie se traitent ensemble.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '64 024, soit 10,7 %', x: 'Melun et Champs-sur-Marne dépassent nettement cette moyenne, Roissy-en-Brie et Mitry-Mory restent en dessous. Là où l’on s’installe, on contrôle avant de monter le lit.' },
      { i: 'Ménages locataires', v: '221 366, soit 37,1 %', x: 'Plus de sept foyers sur dix à Montereau, un sur trois environ à Ozoir. D’un côté, la première lettre part chez le bailleur ; de l’autre, la décision se prend à la table de la cuisine.' },
      { i: 'Personnes vivant seules', v: '192 705, soit 32,2 % des ménages', x: 'Elles étaient 138 558 en 2012. Sans personne pour comparer ses boutons, on met les piqûres sur le compte d’un moustique, même en décembre.' },
      { i: 'Habitants de 65 à 79 ans', v: '168 837', x: 'Ils étaient 115 720 en 2012. Un fauteuil où l’on fait la sieste chaque jour devient une cachette au même titre qu’un lit.' },
      { i: 'Hôtels au 1er janvier 2026', v: '130 hôtels, 15 304 chambres', x: 'Torcy en compte cinq à elle seule. Un établissement haut de gamme n’est pas épargné : l’insecte choisit une valise, jamais un nombre d’étoiles.' },
      { i: 'Résidences de tourisme', v: '20 établissements, 13 881 lits', x: 'Des appartements où toute une famille défait ses bagages. Canapé-lit du salon compris, chaque couchage doit figurer sur la fiche de contrôle.' },
    ],
    note: 'Logements et ménages : recensement 2023. Hôtels et résidences : 1er janvier 2026. Ces données de l’Insee décrivent l’habitat, pas la présence d’insectes ; les études sur les foyers touchés sont rassemblées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit en Seine-et-Marne : à chaque logement son plan de traitement',
    intro: 'Un grenier aménagé et une chambre d’étudiant n’ont en commun que l’insecte. Lisez votre ligne, elle vous évitera de préparer ce qui n’a pas besoin de l’être.',
    lignes: [
      { l: 'Pavillon à étage, trois chambres ou plus', risque: 'Lits des enfants, palier, clic-clac du bureau', methode: 'Chambres habitées le même jour, **froid** sur les couchages et vapeur sur l’escalier', preparer: 'Dessiner l’étage et marquer les lits où l’on se gratte' },
      { l: 'Maison de bourg ou ancienne ferme', risque: 'Poutres basses, plancher disjoint, lit de famille en bois', methode: '**Vapeur sèche** avancée lentement dans chaque assemblage', preparer: 'Décrocher les tentures, signaler le bois fragile ou ciré' },
      { l: 'Studio meublé vers la Cité Descartes', risque: 'Cadre de lit fourni, chaise de bureau, étagère murale', methode: 'Neige carbonique et contrôle des prises, courant coupé', preparer: 'Photographier l’état du matelas pour le propriétaire' },
      { l: 'Appartement sur un plateau de grand ensemble', risque: 'Mur mitoyen, colonne technique, canapé du salon', methode: 'Protocole **mixte** et visite des logements qui touchent le vôtre', preparer: 'Donner au gardien les étages où l’on se plaint' },
      { l: 'Location de vacances près des parcs', risque: 'Canapé convertible, lits gigognes, moquette du couloir', methode: 'Froid entre deux familles, puis contrôle au drap blanc', preparer: 'Suspendre les arrivées, isoler la literie de rechange' },
      { l: 'Maison de week-end dans le sud du département', risque: 'Couvertures en laine, sommiers anciens, placards fermés', methode: 'Inspection avant tout, traitement limité aux pièces atteintes', preparer: 'Ne pas rapporter les couettes en ville pour les laver' },
    ],
    fin: 'Péniche, mobil-home, logement de fonction ? Il y a une réponse pour ces cas aussi : racontez-nous l’endroit, joignez deux images, et nous vous dirons comment nous procéderions. Les règles de calcul sont détaillées sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre en Seine-et-Marne et tenir les punaises de lit à distance : sept scènes, sept réponses',
    intro: 'Du pavillon qui s’est vidé de ses enfants au studio de première année, voici les moments où l’insecte trouve une ouverture, et ce qui la referme.',
    blocs: [
      {
        t: 'Le pavillon où les enfants ne reviennent que le week-end',
        paras: [
          'La chambre est restée la même : le bureau, les affiches, le lit d’une place. Un vendredi sur deux, l’étudiant y dépose son sac et repart le dimanche soir. Entre les deux, personne n’ouvre la porte. C’est la pièce la moins surveillée de la maison, et celle qui reçoit le plus de linge venu d’ailleurs.',
          'Décidez d’un point d’arrivée. Un tabouret dans la buanderie, un crochet dans le garage, peu importe : le sac s’y arrête, le linge part en machine, et la chambre reste un endroit où l’on dort. Une fois par saison, soulevez le matelas de ce lit-là comme si vous l’achetiez d’occasion. Vous cherchez des points noirs, une peau translucide, un insecte immobile dans une couture.',
          'S’il y a quelque chose, résistez à l’envie de tout descendre. Dans un escalier, un sommier frotte les murs et sème ce qu’il transporte. Fermez la porte, gardez vos habitudes de sommeil et envoyez une image. Dans une maison, un foyer découvert dans une chambre peu utilisée est une bonne nouvelle : le **traitement des punaises de lit** peut encore se limiter à une pièce et à son palier.',
        ],
      },
      {
        t: 'Travailler à l’hôtel, dans les parcs ou à l’aéroport : protéger sa propre maison',
        paras: [
          'Dans le nord et l’ouest du département, l’accueil des voyageurs fait vivre des familles entières : 130 hôtels ici, les pistes de Roissy juste au-dessus. Refaire des lits toute la journée demande un peu plus d’attention que rester à un bureau, sans qu’il y ait de quoi s’alarmer. L’insecte ne s’accroche pas à la peau ; il profite d’un vêtement posé longtemps au mauvais endroit.',
          'Le vestiaire compte donc davantage que la chambre nettoyée. Suspendez vos affaires personnelles au lieu de les laisser au sol près des sacs de linge sale. Gardez une tenue pour le service et une autre pour le trajet. À la maison, la blouse va droit au tambour, à **60 °C** si l’étiquette le permet, sans passer par le fauteuil de la chambre.',
          'Vous voyez un point noir sur un drap en refaisant une chambre ? Dites-le à votre responsable, photo à l’appui. Ce n’est pas une faute, c’est un service rendu à toute l’équipe. L’employeur peut alors faire contrôler la pièce avant l’arrivée suivante. Nous avons consacré un article aux [punaises de lit au travail](/blog/punaises-de-lit-au-travail), utile à glisser dans un livret d’accueil.',
        ],
      },
      {
        t: 'Une année à la Cité Descartes : septembre, Noël, juin',
        paras: [
          'En **septembre**, le propriétaire vous remet les clés d’un studio meublé. Demandez cinq minutes sans lui. Matelas debout contre le mur, lampe rasante sur les lattes, regard dans la fente entre le lit et la cloison. Une réserve écrite sur l’état des lieux ce jour-là vaut mieux que dix messages en novembre.',
          'À **Noël**, le studio se vide et la valise traverse la région. C’est le moment où l’insecte change le plus facilement de foyer, dans un sens comme dans l’autre. Rentrez avec du linge propre, pliez-le dans un sac fermé, et gardez la lessive de la famille séparée de la vôtre jusqu’à la machine. Si vous avez eu des boutons cet automne, prévenez vos parents avant d’arriver : ce sera moins gênant qu’en janvier.',
          'En **juin**, on vend, on donne, on empile sur le trottoir. Un matelas ne se cède pas entre étudiants, même « presque neuf ». Une table, une lampe, une étagère métallique se contrôlent en deux minutes. Et si votre logement a été traité dans l’année, transmettez l’attestation au locataire suivant : il saura quelles pièces surveiller. Pour les symptômes, voyez [ce qui distingue punaise, puce et moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Surville, Beauval, la Plaine du Lys : raisonner par cage d’escalier',
        paras: [
          'À Montereau, à Meaux ou à Dammarie-les-Lys, les grands ensembles ont un avantage que l’on oublie : les appartements se répètent. Même gaine, même cloison, même emplacement de lit d’un étage à l’autre. Quand un foyer est trouvé au quatrième, le technicien sait déjà où regarder au cinquième.',
          'Encore faut-il que les portes s’ouvrent. La gêne en ferme plus que l’absence. Un locataire qui a jeté son lit en cachette n’a pas envie d’en parler dans l’ascenseur. Une réunion au pied de l’immeuble, avec le gardien et une photo agrandie de l’insecte, détend tout le monde : chacun comprend que **l’insecte vient avec les affaires, pas avec les gens**. Les langues se délient, et la liste des logements à voir devient exacte.',
          'Pour le bailleur, l’ordre de passage fait la différence. Nous commençons par l’appartement le plus atteint, puis ses voisins directs, et nous terminons par le palier. Le retour, dix à quinze jours après, suit le même chemin. Les portes restées closes sont notées, car elles expliquent parfois une rechute. Si votre immeuble est géré par un syndic, l’article [location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) fait le tri entre parties communes et privatives.',
        ],
      },
      {
        t: 'Quitter Paris pour une maison : le déménagement que l’on prépare à l’envers',
        paras: [
          'On rêve du jardin, on compte les cartons, et l’on oublie la seule question qui compte : l’appartement que l’on quitte est-il sain ? Une colonie discrète dans un deux-pièces deviendra, un mois plus tard, une colonie répartie dans quatre chambres. Vérifiez donc votre ancien lit **avant** de réserver le camion.',
          'Si tout va bien, protégez ce qui est sain. Un camion loué a pu transporter le canapé de quelqu’un d’autre la veille : balayez le plancher, posez une bâche, emballez matelas et fauteuils avant de les charger. Évitez les couvertures prêtées avec le véhicule contre la literie. À l’arrivée, montez les lits en premier et laissez les cartons dans une seule pièce.',
          'Si vous avez un doute, traitez d’abord, déménagez ensuite. Deux passages espacés de dix à quinze jours se glissent sans peine dans un préavis. C’est aussi plus économique : un petit logement coûte moins cher à traiter qu’un pavillon. Une fois installé, faites le tour de la maison achetée ou louée, volets ouverts, en commençant par la pièce où dormaient les anciens occupants.',
        ],
      },
      {
        t: 'Rouvrir une maison de campagne ou un gîte après des mois de silence',
        paras: [
          'Le département compte 21 438 résidences secondaires et logements occasionnels, contre 17 068 en 2012. Entre deux séjours, les volets se ferment et la température tombe. On imagine que rien ne peut survivre là. La punaise de lit, pourtant, se met au ralenti : sans repas, un adulte tient **plusieurs mois**, et le réveil a lieu avec le premier dormeur.',
          'Réservez la première heure à l’inspection. Avant d’aérer les couettes, avant même de brancher le réfrigérateur, faites le tour des lits avec une lampe. Les maisons anciennes ont leurs cachettes à elles : la rainure d’un lit bateau, le dos d’un cadre accroché trop bas, la boutonnière d’un matelas de laine. Secouez les couvertures au-dessus d’un drap blanc étendu dans l’herbe, et regardez ce qui tombe.',
          'Dans un gîte, tenez un carnet par chambre : date du ménage, date du contrôle, remarque éventuelle du voyageur. Trois lignes suffisent. Le jour où un client écrit qu’il a été piqué, vous pourrez répondre avec des faits. Et si une trace apparaît, mieux vaut fermer une chambre deux semaines que toutes en plein été. La [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) convient bien à ce mobilier, car elle traite le bois sans le détremper.',
        ],
      },
      {
        t: 'Vide-greniers de village : acheter sans rapporter un passager',
        paras: [
          'Dans un département qui compte des centaines de villages, les occasions de chiner ne manquent pas. Un miroir, une malle, une chaise paillée, un lit d’enfant : tout n’a pas le même risque. Classez vos trouvailles en trois groupes. Ce qui se lave passe à 60 °C. Ce qui est lisse s’essuie et s’examine. Ce qui est **rembourré** reste sur le stand, même à un prix dérisoire.',
          'Les cas intermédiaires méritent un peu de patience. Une chaise paillée ou un petit cadre peut séjourner au congélateur, à **−20 °C pendant 72 heures au moins**, si sa taille le permet. Une malle se vide, se retourne et se laisse fermée dans l’abri de jardin le temps d’un vrai examen. Une commode se démonte tiroir par tiroir : c’est sur le chant arrière, jamais verni, que l’on trouve les taches.',
          'Pensez enfin à la voiture. Un fauteuil transporté sur la banquette arrière a pu y laisser un insecte, qui finira dans un manteau. Passez l’aspirateur dans les rails des sièges et le coffre au retour. Notre article sur les [punaises de lit en voiture](/blog/punaises-de-lit-voiture) explique quand s’inquiéter, et quand ne rien faire du tout.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans une maison de Seine-et-Marne : six étapes, du premier doute à l’année suivante',
    intro: 'Situation type : un pavillon de Sénart, deux adultes, deux adolescents, des piqûres dans une chambre puis dans une autre.',
    etapes: [
      { t: 'Le soir du doute', x: 'Vous photographiez la couture du matelas et le bras piqué. Envoi sur WhatsApp, avec le nombre de chambres et d’étages. Personne ne change de lit.' },
      { t: 'La réponse', x: 'Nous confirmons l’espèce, ou nous l’écartons. Pour une maison, un devis gratuit arrive par écrit : pièces concernées, technique prévue, deux passages compris.' },
      { t: 'La veille', x: 'Les ados lavent leur linge à 60 °C et vident le dessous de leur lit. Les parents dégagent les plinthes du palier. Rien ne part au garage.' },
      { t: 'Le premier passage', x: 'Inspection des quatre couchages et du canapé, puis traitement des deux chambres et de l’escalier. Le technicien laisse la liste des endroits où l’insecte a été vu.' },
      { t: 'L’entre-deux', x: 'Dix à quinze jours où l’on note tout : une piqûre, une tache, une nuit calme. Vous gardez le ménage léger, sans lessiver les zones traitées avant le retour du technicien.' },
      { t: 'Le retour, puis l’année', x: 'Le second passage élimine les larves tardives. L’attestation est signée, la garantie d’un an commence, et chaque lit retrouve sa place contre le mur si tout reste propre.' },
    ],
  },
  choisir: {
    titre: 'Quelle société choisir contre les punaises de lit en Seine-et-Marne ? La liste à garder près du téléphone',
    intro: 'Dans un département aussi étendu, la distance sert parfois d’excuse à un tarif flou. Ces six vérifications valent pour toute société de désinsectisation, à commencer par nous.',
    criteres: [
      { t: 'Le déplacement est-il compris ?', x: 'Faites-le préciser en donnant votre commune exacte. Nos devis portent un seul montant, visite de retour incluse, que vous soyez à Chelles ou à Nemours.' },
      { t: 'Le devis compte-t-il les pièces ?', x: 'Une ligne « traitement maison » ne dit rien. Demandez quelles chambres sont prévues et ce qui se passe si une pièce de plus est touchée.' },
      { t: 'Que ferez-vous dans l’escalier ?', x: 'Bonne question piège. Un **exterminateur** habitué aux pavillons parle du palier, des marches et des plinthes, pas seulement des matelas.' },
      { t: 'Qui vient, avec quel certificat ?', x: 'Le nom du technicien et son Certibiocide peuvent être demandés avant le rendez-vous. Pour le froid et la vapeur, faites-vous expliquer le geste.' },
      { t: 'Combien coûte un petit logement ?', x: 'Un tarif d’appel clair est bon signe. Le nôtre : **290 € TTC** pour un studio ou un T1, avec ses deux passages. Au-delà, c’est sur devis.' },
      { t: 'Que reste-t-il après le départ ?', x: 'Une attestation datée, une garantie écrite d’un an et un numéro qui répond. En cas d’urgence, vous saurez qui rappeler sans tout raconter de nouveau.' },
    ],
  },
  faq: [
    { q: 'Peut-on ne traiter qu’une chambre dans une maison à étage ?', a: 'Oui, si l’inspection montre que les autres sont indemnes. Nous contrôlons tous les lits avant de trancher, ainsi que le palier et le canapé. Quand un occupant a changé de chambre à cause des piqûres, la pièce où il s’est réfugié est traitée aussi. Limiter la zone n’a de sens que si personne n’a déménagé d’un lit à l’autre.' },
    { q: 'Une maison non chauffée l’hiver est-elle débarrassée des punaises de lit ?', a: 'Non, il ne faut pas y compter. Le froid d’une pièce fermée ralentit l’insecte sans garantir sa mort, car il reste protégé dans un matelas ou derrière une plinthe. Un adulte supporte plusieurs mois sans repas. Inspectez les lits à la réouverture, et faites traiter avant de réutiliser la chambre si vous trouvez des traces fraîches.' },
    { q: 'Mon camping-car ou ma caravane peut-il abriter des punaises de lit ?', a: 'Oui, comme tout endroit où l’on dort. Les banquettes transformables, les coffres sous les couchettes et les rideaux sont les premiers points à regarder. Si le véhicule a servi pendant une infestation, faites-le contrôler en même temps que la maison. La cryogénie se prête bien à ces petits volumes, sur devis, après envoi de quelques photos.' },
    { q: 'Puis-je garder mes petits-enfants pendant un traitement en cours ?', a: 'Mieux vaut attendre le second passage pour les faire dormir chez vous. En journée, leur visite ne pose pas de problème une fois les pièces rouvertes par le technicien. Demandez simplement que manteaux et sacs restent dans l’entrée. Si vous devez les accueillir la nuit, dites-le-nous avant la première séance : nous adapterons l’ordre des pièces et la méthode.' },
    { q: 'Que vérifier avant d’acheter une maison où quelqu’un vit encore ?', a: 'Demandez si un traitement a eu lieu et si une attestation existe. Pendant la visite, regardez les plinthes et les prises de la chambre, sans toucher à la literie. Après la vente, profitez des pièces vides pour refaire le tour à la lampe. Une détection canine, sur devis, peut compléter ce contrôle si un détail vous inquiète.' },
    { q: 'Pourquoi suis-je le seul de la famille à être piqué ?', a: 'Parce que la peau de chacun réagit à sa façon. Deux personnes peuvent dormir dans le même lit, être piquées toutes les deux, et une seule avoir des boutons. Ne concluez donc pas que les autres chambres sont saines : contrôlez chaque couchage. L’insecte choisit un dormeur proche de sa cachette, pas un membre de la famille en particulier.' },
  ],
}
export default plus
