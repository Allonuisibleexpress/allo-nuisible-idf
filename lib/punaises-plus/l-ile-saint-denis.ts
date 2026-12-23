import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93039',
  signes: {
    titre: 'Punaises de lit à L’Île-Saint-Denis : les traces à chercher, du quai au dernier étage',
    intro: 'Une île se fouille par les bords, un lit aussi. Commencez par le pourtour du matelas, avancez vers le centre, puis passez aux rives : table de nuit, plinthe, rideau. Voici ce que vous pourriez y croiser.',
    items: [
      'Un petit bouclier brun aux bords lisses, à peine plus épais qu’une étiquette. Dans une maison du **quartier ancien**, regardez la jonction entre la marche du haut et la cloison de la chambre.',
      'Couleur paille, 1,5 mm pour les plus jeunes, 4,5 mm juste avant la dernière mue. Dans un canapé convertible, elles se tiennent au creux des sangles, à l’abri des mouvements du mécanisme.',
      'Rien ne les décroche, ni la main, ni l’éponge. Cherchez ces perles d’un millimètre sous les patins de feutre du lit et dans les lèvres d’une housse mal refermée.',
      'Des points sombres qui suivent le galon du matelas, espacés comme des bornes le long d’un chemin de halage. Remontez la file : elle s’épaissit près de la cachette.',
      'Un moustique des berges pique aussi, et laisse un bouton très semblable. La saison ne suffit pas à trancher : fermez la fenêtre, étendez un drap blanc, regardez-le au matin.',
      'Quand le foyer est visible sans rien démonter, il est ancien. Dans un appartement à **terrasse**, pensez au coussin du salon d’extérieur rentré pour l’hiver et posé contre le lit.',
    ],
  },
  chiffres: {
    titre: 'L’Île-Saint-Denis et ses logements : neuf chiffres pour comprendre le risque de punaises de lit',
    intro: 'La commune tient en 3 569 logements. À cette échelle, une nouvelle circule vite et un bailleur pèse lourd. Le recensement montre aussi une population qui change : davantage de couples sans enfant, davantage de propriétaires.',
    lignes: [
      { i: 'Ancienneté moyenne en HLM', v: '19,5 ans', x: 'Presque deux décennies au même étage. Les meubles, les liens entre voisins et les habitudes s’y sont fixés ensemble.' },
      { i: 'Ménages en logement HLM', v: '1 729, soit 51,4 %', x: 'Un sur deux. Une cage entière peut être inspectée si le bailleur reçoit des signalements précis.' },
      { i: 'Couples sans enfant', v: '807, contre 511 en 2017', x: 'La catégorie qui progresse le plus. Des installations récentes, donc des lits et des canapés qui viennent d’arriver.' },
      { i: 'Propriétaires', v: '1 043, contre 755 en 2017', x: 'Ils commandent eux-mêmes l’intervention et préviennent le syndic pour les murs partagés.' },
      { i: 'Logements achevés de 2006 à 2020', v: '538, soit 16,0 %', x: 'Des constructions récentes aux cloisons légères. Les fentes y sont peu visibles, mais le bas des doublages en réserve.' },
      { i: 'Quatre-pièces', v: '1 023, soit 30,4 %', x: 'Trois chambres en général. On demande qui dort où avant même de sortir la lampe.' },
      { i: 'Maisons', v: '211, soit 5,9 %', x: 'Un petit nombre, concentré dans la partie ancienne. Escaliers et planchers y réclament de la chaleur sèche.' },
      { i: 'Habitants de 65 à 79 ans', v: '929, contre 637 en 2017', x: 'L’âge des voyages en groupe et des petits-enfants en vacances. La valise mérite le même contrôle qu’à trente ans.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 hôtel, 140 chambres', x: 'Un seul établissement, mais des lits refaits tous les jours. La personne qui les change est la première vigie.' },
    ],
    note: 'Relevé effectué dans les tableaux communaux de l’Insee : population et logements en 2023, hôtellerie au 1er janvier 2026. Aucun ne porte sur les insectes. Pour connaître la part de ménages touchés en France, reportez-vous au [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traiter les punaises de lit sur l’île : six logements, six façons de s’y prendre',
    intro: 'Entre une maison du vieux quartier et un appartement livré après les Jeux, il n’y a que quelques arrêts de bus, mais aucune matière en commun. Voici ce que cela change pour le traitement.',
    lignes: [
      { l: 'Appartement à terrasse, façon Bocage', risque: 'Murs en biais, niches, voisins difficiles à situer', methode: 'Protocole **mixte** après repérage des mitoyens réels', preparer: 'Faire le tour par l’extérieur et noter qui touche quoi' },
      { l: 'Quartier fluvial, immeuble récent', risque: 'Lit neuf, canapé, bas des doublages', methode: '**Cryogénie** sur la literie, vapeur en pied de cloison', preparer: 'Prévenir le syndic, même pour un cas isolé' },
      { l: 'Maison individuelle du centre', risque: 'Escalier, plancher, chambre sur rue', methode: '**Vapeur sèche** marche après marche, froid sur les lits', preparer: 'Débarrasser le dessous de l’escalier' },
      { l: 'Quatre-pièces d’une grande résidence', risque: 'Trois chambres, gaine, cloison du palier', methode: 'Traitement des pièces atteintes, visite du dessus et du dessous', preparer: 'Transmettre au gardien une fiche par chambre' },
      { l: 'Appartement avant démolition ou relogement', risque: 'Meubles à transporter, cartons, literie', methode: 'Traitement sur place avant le départ des affaires', preparer: 'Communiquer la date du camion dès le premier appel' },
      { l: 'Chambre d’hôtel', risque: 'Tête de lit, banquette, chariot de ménage', methode: 'Froid, puis contrôle des chambres qui l’entourent', preparer: 'Laisser les draps en place et le chariot dans le couloir' },
    ],
    fin: 'Le prix dépend du nombre de pièces et de l’étendue, jamais du pont à traverser. Un studio ou un T1 démarre à 290 € TTC ; pour le reste, le devis est gratuit. Les étapes d’un traitement et sa durée réelle figurent dans [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
  },
  guide: {
    titre: 'Punaises de lit à L’Île-Saint-Denis : le guide d’une commune où tout arrive par les ponts',
    intro: 'Meubles, valises, uniformes de travail, sacs de sport : l’insecte ne nage pas jusqu’ici, il se fait porter. Sept situations îlodionysiennes pour apprendre à filtrer sans se barricader.',
    blocs: [
      {
        t: 'Vivre dans un immeuble en terrasses : mais qui est mon voisin ?',
        paras: [
          'La cité du Bocage empile les logements en décalé, avec des jardins posés sur le toit des autres. C’est une architecture généreuse et un vrai casse-tête pour l’enquêteur. Le mur de votre chambre peut donner sur le séjour d’un appartement dont l’entrée se trouve dans un autre escalier. Prévenir « le voisin de palier » ne suffit plus.',
          'Dressez la liste des contacts réels. Frappez doucement au mur et demandez qui entend, comparez les plans, interrogez le gardien. Trois colonnes suffisent : au-dessus, à côté, en dessous, avec pour chacune **le numéro du logement et non celui de l’étage**. Ce travail d’une demi-heure évite de contrôler les mauvais appartements et d’oublier le bon.',
          'La terrasse ajoute une question. Les punaises de lit ne s’installent pas dans les pots de fleurs, mais un matelas de chaise longue rentré à l’automne, un tapis de jeu ou un hamac peuvent passer des mois contre un lit. Examinez ces textiles avant de les ranger et préférez un coffre fermé à une pile au pied du mur. Pour un traitement des punaises de lit, un logement de cette forme demande plus de repérage que de produit. Le technicien commence par le couchage, mesure les vides, suit les angles aigus où les meubles ne plaquent jamais tout à fait. Puis il vous rend un plan annoté, plus utile que n’importe quelle hypothèse.',
        ],
      },
      {
        t: 'S’installer dans le quartier fluvial : à deux, un premier lit et des murs récents',
        paras: [
          'Les athlètes sont repartis, les habitants sont venus. Entre 2017 et 2023, le nombre de couples sans enfant est passé de 511 à 807 dans la commune. On réunit deux studios en un appartement, deux canapés en un seul, deux passés en un matelas neuf. C’est le moment où l’on trie sans toujours vérifier.',
          'Fixez une règle avant la livraison : chaque meuble apporté par l’un est inspecté par l’autre. Un regard extérieur voit mieux qu’un propriétaire attendri. Le coffre à couvertures de l’ancien studio, le pouf, la tête de lit bricolée passent sous la lampe **dans l’entrée, avant de fouler le parquet neuf**. Ce qui déclenche une hésitation attend dehors, ensaché, le temps d’envoyer une photo.',
          'Une fois installés, profitez des surfaces claires. Le long d’une plinthe blanche, un point noir se remarque de loin ; prenez l’habitude de regarder en passant l’aspirateur. En cas de découverte, informez le syndic même si vous êtes propriétaires de votre lot. La copropriété est jeune, ses habitants se connaissent peu, et personne n’aime ouvrir le bal. Faites-le avec une phrase simple : « nous avons trouvé un insecte, nous faisons traiter, pourriez-vous vérifier votre côté du mur ? ». Un traitement des punaises de lit engagé à ce stade reste limité à une chambre et, parfois, à un canapé.',
        ],
      },
      {
        t: 'Travailler dans les chambres des autres, puis rentrer chez soi',
        paras: [
          'Femme de chambre, agent d’entretien, aide à domicile, lingère : ces métiers font entrer chaque jour dans des pièces où l’on dort. On y change des draps, on y pose un manteau, on y accroche un sac au dos d’une chaise. L’exposition existe, elle se maîtrise, et elle ne doit surtout pas devenir un sujet de honte entre collègues.',
          'Séparez les deux mondes par un vestiaire. Un sac pour la tenue de service, un autre pour les affaires personnelles, tous deux fermés. **La tenue ne traverse pas la chambre au retour** : elle passe de l’entrée au tambour, à 60 °C si le tissu l’accepte. Les chaussures se regardent sous la semelle et autour des lacets. En service, gardez vos effets sur le chariot ou dans un casier, jamais sur un lit défait.',
          'Si vous repérez une punaise sur votre lieu de travail, signalez-la le jour où vous la voyez, avec le numéro de la chambre et une photo. Vous protégez les clients, l’équipe et votre propre foyer. Demandez ensuite quelles pièces voisines ont été contrôlées. À la maison, vérifiez les coutures de votre matelas une fois par semaine, sans vous relever la nuit pour recommencer. Si un doute persiste, envoyez-nous une image ; une réponse claire vaut mieux qu’un mois d’inquiétude. Les droits et les démarches côté employeur sont abordés dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Le jour où il faut quitter l’immeuble : relogement, camion et nouvelle clé',
        paras: [
          'À la cité Marcel-Paul, des tours des années 1970 ont été vidées avant d’être démolies. Partir d’un logement qu’on habite depuis vingt ans n’est jamais un simple déménagement. Il y a les papiers, les adieux, la fatigue. Et parfois, un secret embarrassant dans la chambre du fond, que l’on préférerait laisser derrière soi.',
          'Dites-le. Une colonie ne s’éteint pas parce que l’on change d’adresse : elle suit le sommier jusqu’au nouvel immeuble, chez des voisins qui n’ont rien demandé. **Signalez la situation avant la visite du déménageur**, pas le matin du camion. Le traitement se fait dans l’appartement d’origine, meubles en place, avec un second passage dix à quinze jours plus tard. Il faut donc s’y prendre plusieurs semaines à l’avance.',
          'Pendant l’attente, triez sans précipitation. Trois tas : ce que vous gardez, ce que vous donnez après contrôle, ce que vous jetez sous emballage fermé. Étiquetez les cartons par pièce d’origine ; en cas de doute, on saura lesquels ouvrir en premier. Dans le nouveau logement, montez les lits au centre de la chambre et laissez le tour libre pendant une semaine. Le détail figure dans [le guide du logement social](/blog/punaises-de-lit-hlm-logement-social). Un relogement est aussi une occasion : literie saine, housses claires, moins de meubles près du lit. Un traitement des punaises de lit terminé avant le départ vous offre un vrai recommencement, sans rien à cacher à vos futurs voisins.',
        ],
      },
      {
        t: 'Autocar, club, croisière : les valises des jeunes retraités',
        paras: [
          'Le nombre d’habitants de 65 à 79 ans est passé de 637 à 929 en six ans. Beaux-arts à Florence, cure, visite chez une fille installée loin : on voyage enfin, hors saison, avec du temps. On change aussi de chambre tous les deux soirs pendant un circuit, et la valise descend en soute au milieu de quarante autres.',
          'Ne transformez pas ces séjours en expédition sanitaire. Trois minutes à l’arrivée suivent toujours le même ordre, détaillé dans [que faire à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) : coin du matelas, tête de lit, fauteuil. Une paire de lunettes et une lampe de poche valent mieux qu’un flacon de produit. **Rangez vos vêtements portés dans un sac à fermeture**, laissez la valise debout sur un meuble dur, loin du lit. Si l’hôtel change chaque soir, notez son nom au dos du programme.',
          'Au retour, défaites tout dès le lendemain, pas trois semaines plus tard, quand le carnet de voyage est terminé et que la valise dort sous le lit. La peau, avec les années, réagit parfois moins : l’absence de bouton n’est pas un certificat de santé pour votre chambre. Demandez à un proche plus prompt à marquer s’il se réveille avec des piqûres après une nuit chez vous. Et si vous gardez les petits-enfants entre deux voyages, contrôlez leur lit avant leur venue. Ils arriveront avec leurs propres sacs, qu’il faudra regarder eux aussi, dans la bonne humeur.',
        ],
      },
      {
        t: 'Tournoi, stage, nuit au gymnase : quand l’équipe dort par terre',
        paras: [
          'L’Île-des-Vannes, ses terrains, sa grande nef : le sport fait partie du paysage. Une compétition se joue dans la journée, un stage dure plusieurs nuits. Alors les tapis s’alignent, les sacs s’entassent et vingt maillots se mélangent. Un gymnase n’est pas un logement et la punaise ne s’y établit pas ; elle peut seulement passer d’un bagage à l’autre pendant que tout le monde récupère.',
          'Avant le départ, chacun prépare un sac pour dormir et un sac pour jouer. Sur place, l’entraîneur attribue une zone à chaque joueur, avec un espace entre les couchages. **Les duvets ne s’empilent pas dans le même coin** et les maillots sales vont dans des pochettes nominatives. Rien de compliqué, et le vestiaire y gagne en ordre.',
          'De retour chez soi, le sac de nuit se vide directement dans la machine. Le tapis de sol s’essuie, sa sangle et son étui se regardent. Si un parent signale des punaises dans les jours suivants, le club transmet l’information à l’ensemble du groupe, sans désigner l’enfant. Chaque famille vérifie alors un seul endroit, le lit du joueur, et prévient en cas de trace. Notre équipe peut identifier un insecte à partir d’une photo, ce qui évite de traiter dix maisons pour une coccinelle. Le sport apprend à réagir vite et ensemble ; ici, c’est exactement la qualité requise.',
        ],
      },
      {
        t: 'Une nuit à bord ou une maison d’amis : la question des affaires qui reviennent humides',
        paras: [
          'Sur une île, on connaît toujours quelqu’un qui a un bateau. On y passe une soirée, puis une nuit, dans une couchette étroite, sous une couverture qui a vu passer d’autres invités. Le lendemain, on rapporte un pull, un sac, une serviette. Ces affaires méritent un regard, comme après n’importe quelle nuit hors de chez soi.',
          'L’humidité n’explique rien et ne protège de rien. L’insecte recherche un dormeur et un abri sec tout près de lui. Avant de vous coucher, soulevez l’angle du matelas et éclairez la cloison ; **si vous voyez des points noirs, dites-le à votre hôte sans détour**. Il préférera l’apprendre d’un ami. Nous intervenons dans les logements, pas sur les bateaux, mais nous pouvons vous aider à reconnaître l’insecte sur une photo.',
          'Au retour, la serviette et le pull partent à la lessive, le sac reste dans l’entrée et se contrôle une fois sec. Refaites ce geste chaque fois que vous dormez ailleurs : chez une sœur, à la campagne, dans un gîte. Il finit par devenir aussi machinal que d’essuyer ses pieds. Et si, malgré tout, des marques apparaissent sur vos bras, reprenez la liste des dernières nuits. Trois dates sur un papier, et l’exterminateur qui viendra vous voir saura par où commencer. L’article sur les [traces laissées sur les draps](/blog/taches-noires-draps-punaises-de-lit) vous aidera à lire les vôtres.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'L’Île-Saint-Denis : votre traitement des punaises de lit, d’une rive à l’autre',
    intro: 'Situation type : un quatre-pièces en résidence, une mère aide-soignante, deux adolescents, des points noirs trouvés sur le lit de l’aîné.',
    etapes: [
      { t: 'Reconnaître', x: 'L’aîné photographie la couture. Sa mère écrit au 07 68 07 72 19 pendant sa pause. Nous identifions l’insecte et demandons une vue des autres lits.' },
      { t: 'Prévenir', x: 'Un courrier part vers le bailleur, devis gratuit à l’appui. La famille signale aussi le cas au gardien, qui repère les logements du dessus et du dessous.' },
      { t: 'Préparer', x: 'Une chambre par soirée : draps à 60 °C, sacs noués, sol libre. La tenue de travail change de placard et quitte la chambre.' },
      { t: 'Traiter', x: 'Le technicien ouvre le lit de l’aîné, projette la neige carbonique, reprend les plinthes à la vapeur. Il contrôle les deux autres chambres et le séjour.' },
      { t: 'Revenir', x: 'Le second passage tombe dix à quinze jours après. Les larves nées entre-temps sont cherchées dans les mêmes fentes, puis chez le voisin si besoin.' },
      { t: 'Garder le cap', x: 'Attestation remise, housses claires posées, garantie d’un an ouverte. Un coup d’œil hebdomadaire pendant les premières semaines, puis la routine reprend.' },
    ],
  },
  choisir: {
    titre: 'Société, exterminateur, bailleur : à qui confier ses punaises de lit à L’Île-Saint-Denis ?',
    intro: 'Le bailleur commande, le syndic coordonne, l’entreprise traite. Encore faut-il que la troisième soit à la hauteur. Voici de quoi en juger, que vous payiez vous-même ou non.',
    criteres: [
      { t: 'Elle demande un plan', x: 'Avant de venir, une société de désinsectisation attentive veut savoir combien de pièces, combien de lits et quels murs partagés. Un prix lancé sans ces informations ne repose sur rien.' },
      { t: 'Elle s’engage sur un montant', x: 'Il vous est communiqué avant le déplacement. Repère : **290 € TTC** au départ pour un studio ou un T1, devis gratuit au-delà.' },
      { t: 'Elle adapte son outil', x: 'Bois ancien, cloison légère, canapé neuf : la réponse varie. Demandez ce qui sera fait chez vous, et avec quoi.' },
      { t: 'Elle ne disparaît pas', x: 'Deux passages compris, à dix ou quinze jours l’un de l’autre. Faites écrire les deux dates, y compris si l’une tombe un samedi.' },
      { t: 'Elle est qualifiée', x: 'Le **Certibiocide** du technicien se vérifie en dix secondes. C’est aussi lui qui vous expliquera les précautions en cas d’insecticide.' },
      { t: 'Elle rend compte', x: 'Pièces inspectées, pièces traitées, conseils pour la suite : l’attestation doit parler à quelqu’un qui n’était pas présent. La garantie dure un an.' },
    ],
  },
  faq: [
    { q: 'Je fais le ménage dans un hôtel : puis-je rapporter des punaises de lit chez moi ?', a: 'C’est possible, surtout si votre sac ou votre manteau repose sur un lit pendant le service. Gardez vos affaires dans un casier, rangez la tenue dans un sac fermé et lavez-la à 60 °C quand le tissu le permet. Signalez toute chambre douteuse à votre responsable et contrôlez votre matelas une fois par semaine.' },
    { q: 'Piqûre de moustique ou de punaise de lit : comment savoir au bord de l’eau ?', a: 'Le bouton seul ne permet pas de décider. Cherchez plutôt des preuves dans la chambre : taches noires sur la couture du matelas, peaux vides, insecte caché dans le sommier. Si les marques continuent fenêtre fermée et hors saison des moustiques, inspectez le lit. En cas de réaction importante, demandez l’avis d’un médecin.' },
    { q: 'Mon immeuble va être démoli : faut-il traiter avant de partir ?', a: 'Oui, si des punaises ont été repérées. Elles voyageraient avec les meubles jusqu’au nouveau logement. Prévenez le bailleur dès maintenant, car il faut prévoir deux passages espacés de dix à quinze jours. Le traitement se réalise dans l’appartement encore meublé, puis les affaires peuvent être emballées avec une attestation datée.' },
    { q: 'Les coussins de terrasse peuvent-ils abriter des punaises de lit ?', a: 'Dehors, c’est peu courant, faute de dormeur à proximité. Le risque apparaît quand ces coussins sont rentrés et stockés près d’un lit ou d’un canapé occupé la nuit. Examinez les coutures avant l’hiver, lavez les housses et enfermez-les dans un coffre. Refaites le contrôle avant de les ressortir au printemps.' },
    { q: 'Un club sportif doit-il prévenir les familles en cas de punaises ?', a: 'C’est vivement conseillé après une nuit passée en groupe. Un message bref, sans nom, invite chacun à vérifier le sac de couchage et le lit de l’enfant. Les familles gagnent ainsi un temps précieux. Il n’est pas utile de traiter le gymnase, où personne ne dort toute l’année, mais les tapis peuvent être inspectés.' },
    { q: 'Venez-vous en urgence sur l’île un samedi ou un dimanche ?', a: 'Nous travaillons tous les jours de la semaine, soir et week-end compris, sans majoration. Envoyez une photo de l’insecte ou des traces, la surface et l’étage : le devis gratuit peut ainsi être préparé avant la visite. En attendant, gardez votre lit, ne sortez aucun meuble et n’utilisez pas de bombe.' },
  ],
}
export default plus
