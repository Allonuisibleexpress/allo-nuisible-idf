import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93051',
  signes: {
    titre: 'Punaises de lit à Noisy-le-Grand : six observations à faire avant d’appeler',
    intro: 'Éteignez, attendez une heure, rallumez d’un coup en pointant la lampe sur le bord du lit. C’est le test le plus simple. Le jour, ces six images prennent le relais.',
    items: [
      'Sa couleur rappelle celle d’une châtaigne et son corps s’aplatit quand elle a faim. Dans un appartement d’**Abraxas**, cherchez dans l’espace laissé entre un meuble droit et un mur courbe.',
      'Elles passent par cinq tailles avant l’âge adulte. En voir de plusieurs dimensions sur la même latte signifie qu’elles se reproduisent chez vous, et non qu’une seule est entrée.',
      'À l’œil nu, on dirait des grains de semoule collés. Dans un ensemble de **1985**, inspectez la baguette qui cache les fils et l’arrière du thermostat près du lit.',
      'Elles suivent le trajet de l’insecte entre le lit et sa cachette. Au **Champy** comme aux Yvris, observez le bas du mur derrière la tête de lit, puis les trous des chevilles.',
      'La peau raconte peu : un dermatologue lui-même peut hésiter. Relevez plutôt où se trouvaient vos bras et vos jambes, et quel côté du lit ils touchaient.',
      'Un amas brun dans l’angle du sommier, piqué de peaux vides. Dans un pavillon proche de la **Marne**, ouvrez aussi la housse du lit pliant rangé derrière la porte.',
    ],
  },
  chiffres: {
    titre: 'Noisy-le-Grand et ses logements : dix repères utiles face aux punaises de lit',
    intro: 'La ville s’est bâtie vite, en une génération. Cela se lit dans les tableaux de l’Insee, et cela se voit dans les murs. Voici ce que nous en retenons avant une visite, sans prétendre y lire un nombre d’infestations.',
    lignes: [
      { i: 'Logements achevés de 1971 à 1990', v: '12 423, soit 41,4 %', x: 'Le grand chantier de la ville nouvelle. Béton, doublages en plâtre, gaines larges : la punaise y suit les réseaux.' },
      { i: 'Logements achevés de 1991 à 2005', v: '6 466, soit 21,6 %', x: 'Plinthes en médium et parquets flottants. Leur bord libre, sous la plinthe, se contrôle à la carte plastique.' },
      { i: 'Logements achevés avant 1919', v: '285, soit 0,9 %', x: 'Une rareté locale, au cœur du vieux bourg. Boiseries et planchers y demandent une séance de vapeur à part entière.' },
      { i: 'Deux-pièces', v: '6 019, contre 3 407 en 2012', x: 'La progression est nette. Dans ce format, le séjour sert de seconde chambre un week-end sur deux.' },
      { i: 'Ancienneté moyenne des locataires', v: '9,2 ans', x: 'Celle des propriétaires atteint 17,2 ans. Dans une même cage, les uns ont changé trois fois quand les autres n’ont pas bougé.' },
      { i: 'Places en résidence de tourisme', v: '472, dans un seul établissement', x: 'Formateurs, consultants, familles en transit : des séjours de quelques semaines, assez longs pour défaire toute une valise.' },
      { i: 'Chambres d’hôtel', v: '437, dans 4 hôtels', x: 'Près d’une gare et d’une autoroute, elles se remplissent le lundi. Le vendredi est un bon jour pour inspecter.' },
      { i: 'Couples sans enfant', v: '5 994, soit 19,4 % des ménages', x: 'Deux dormeurs, deux peaux, deux réactions. Celui qui ne marque pas doute de l’autre, à tort.' },
      { i: 'Habitants de 65 à 79 ans', v: '7 967, contre 4 884 en 2012', x: 'Des retraités qui voyagent et reçoivent leurs petits-enfants : la chambre d’amis reprend du service.' },
      { i: 'Logements vacants', v: '1 643', x: 'Ils attendent un acheteur ou un locataire. Le contrôle se fait lumière allumée et placards ouverts, avant la peinture.' },
    ],
    note: 'Références : recensement Insee 2023 pour les logements et les habitants, capacité d’accueil touristique au 1er janvier 2026 pour les hébergements. L’ampleur du phénomène en France se lit dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Murs courbes, pavillons, résidences : traiter les punaises de lit à Noisy',
    intro: 'On ne pose pas une tête de lit de la même façon dans un cylindre de béton et dans une maison de bourg. Pour chaque décor, voici la zone à surveiller et l’outil par lequel débute le **traitement des punaises de lit**.',
    lignes: [
      { l: 'Appartement à Abraxas ou au Pavé-Neuf', risque: 'Vide derrière les meubles, coursive, gaine palière', methode: 'Protocole **mixte**, logements contigus vérifiés', preparer: 'Laisser les meubles hauts où ils sont' },
      { l: 'Résidence des années 1990', risque: 'Parquet flottant, plinthe creuse, lit coffre', methode: '**Vapeur sèche** au bord du parquet, froid sur le couchage', preparer: 'Relever les barres de seuil déjà mobiles' },
      { l: 'Maison ancienne du centre-ville', risque: 'Escalier, placard mural, cheminée', methode: 'Chaleur lente sur le bois, étage après étage', preparer: 'Débarrasser les marches et le palier' },
      { l: 'Pavillon en bord de Marne', risque: 'Chambre d’amis, véranda avec banquette', methode: 'Cryogénie des couchages, repérage des textiles prêtés', preparer: 'Rassembler les plaids dans un sac noué' },
      { l: 'Studio meublé pour une mission', risque: 'Valise ouverte en permanence, canapé-lit', methode: '**Froid** dans la pièce entière, en une séance', preparer: 'Refermer la valise et la poser debout dans la douche' },
      { l: 'Appartement livré récemment à Maille Horizon', risque: 'Cartons, meubles repris de l’ancien logement', methode: 'Inspection meuble par meuble', preparer: 'Garder les cartons fermés, notés par pièce' },
    ],
    fin: 'Le prix se fixe à distance, sur photos, avant tout déplacement. Il débute à **290 € TTC** pour un studio ou un T1 ; pour un duplex ou une maison, demandez le devis gratuit après lecture de la [grille des prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Noisy-le-Grand : le guide des nouveaux quartiers et des vieux jardins',
    intro: 'Entre une ville pensée sur plan et un bourg qui descend vers l’eau, les occasions de rencontrer l’insecte diffèrent. Les réflexes aussi.',
    blocs: [
      {
        t: 'Vivre dans une architecture spectaculaire : meubles droits, murs ronds',
        paras: [
          'Les ensembles du Mont d’Est et du Pavé-Neuf ont fait le tour des livres d’architecture. À l’intérieur, il faut bien y loger une armoire. Quand la paroi s’arrondit, un meuble rectangulaire ne la touche qu’en un point et laisse derrière lui un triangle d’ombre. Personne n’y passe le balai, personne n’y voit clair. À quelques pas d’un oreiller, **ce triangle vaut un hôtel** pour l’insecte.',
          'Glissez votre téléphone en mode vidéo, lampe allumée, dans cet espace. Trente secondes de film montrent ce que l’œil ne peut pas atteindre. Regardez les pieds du meuble, le panneau du fond, la plinthe découpée. Si l’image révèle des points foncés, envoyez-nous la séquence telle quelle. Elle nous dira s’il faut une buse longue, un second technicien ou un simple coup de lampe.',
          'Après le traitement, rendez cet endroit lisible. Un lit placé perpendiculairement au mur, tête libre, se contrôle mieux qu’un lit encastré. Une étagère ouverte remplace utilement une commode pleine. Et si vous tenez à votre disposition, prévoyez des patins qui glissent : pouvoir écarter l’armoire d’une main, une fois par mois, fait davantage pour votre tranquillité que n’importe quel spray parfumé vendu comme répulsif.',
        ],
      },
      {
        t: 'Mission de trois mois, badge de visiteur : loger près du Mont d’Est',
        paras: [
          'Une résidence de tourisme de 472 places et quatre hôtels accueillent ceux que le travail amène ici. On y vit à moitié, une valise jamais tout à fait défaite, un costume sur un cintre. Le premier soir, posez les bagages dans la salle d’eau et accordez cinq minutes au lit. Coin du matelas, dessous de la tête de lit, tiroir du chevet. **Si quelque chose vous gêne, changez de chambre avant d’ouvrir la valise.**',
          'Le séjour long a ses propres pièges. La couverture supplémentaire du placard n’est pas forcément lavée entre deux clients ; laissez-la dans son sac. Le fauteuil où l’on jette sa veste mérite un coup d’œil hebdomadaire. Si l’établissement ne passe qu’une fois par semaine, demandez des draps propres et profitez du lit nu pour regarder la toile.',
          'Le vendredi, le train du retour emporte votre sac vers votre propre chambre. Une sacoche réservée aux missions, qui ne dépasse jamais l’entrée du domicile, coupe ce trajet. Le linge file à 60 °C. Si vous découvrez des piqûres une fois rentré, prévenez la réception par écrit, avec le numéro de chambre et les dates ; notre page [punaises à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) dit quelles preuves conserver. Votre employeur, lui, appréciera d’être averti avant le collègue suivant.',
        ],
      },
      {
        t: 'Couple : l’un se gratte, l’autre dort très bien',
        paras: [
          'C’est une scène classique. Elle a douze boutons, lui aucun. Il parle de moustiques, elle change la lessive, chacun s’agace. L’explication tient à la peau : à exposition égale, une personne peut réagir fortement et l’autre pas du tout. L’absence de marques ne prouve donc ni l’absence de piqûres, ni celle de punaises. **Le drap départage mieux que la discussion.**',
          'Prenez un drap uni et clair, repassez-le, posez-le le soir. Au matin, regardez les deux côtés séparément. Des traces du côté de celui qui ne sent rien ? Le cas est réglé. Rien après plusieurs nuits ? Cherchez aussi une autre cause ; notre comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à lire la forme et l’emplacement des boutons.',
          'Une fois l’insecte confirmé, évitez la solution du canapé. Celui qui s’exile emmène une passagère dans le séjour, et l’on se retrouve avec deux pièces atteintes. Restez ensemble dans le même lit, écarté du mur, couette remontée. Partagez les tâches selon les forces plutôt que les reproches : l’un gère les machines, l’autre le tri et le rendez-vous. Quand le traitement commence, les démangeaisons cessent peu à peu, mais la peau met parfois quelques jours à se calmer.',
        ],
      },
      {
        t: 'Jeunes retraités : partir léger, revenir prudents',
        paras: [
          'Les 65 à 79 ans sont 7 967 à Noisy, contre 4 884 en 2012. Croisières, cures, clubs de randonnée, visites aux enfants installés en province : l’agenda se remplit. Chaque nuit ailleurs est une occasion de croiser l’insecte, sans que l’étoile sur la façade y change quoi que ce soit. L’Anses cite d’ailleurs les voyages parmi les facteurs de risque.',
          'Adoptez une valise claire, à coque rigide, plus facile à inspecter qu’un sac à soufflets. À l’arrivée, elle reste fermée et debout. Au retour, elle s’ouvre **sur la terrasse ou sur le carrelage**, jamais dans la chambre où dormiront les petits-enfants le mercredi. Le plaid du car, l’oreiller de voyage et le chapeau passent au sèche-linge chaud ou au congélateur. Rien d’héroïque : trente minutes, un café à côté.',
          'Pensez également au logement que vous laissez vide. Une absence de six semaines n’affame pas une colonie, puisqu’un adulte peut attendre plusieurs mois. Si vous aviez un doute avant de partir, réglez-le avant. Confiez les clés à un voisin en lui demandant d’arroser les plantes, pas de dormir sur place. Et à votre retour, regardez votre propre lit avant de vous y effondrer : c’est le seul que vous connaissez par cœur.',
        ],
      },
      {
        t: 'Copropriété en deux générations : propriétaires fidèles, locataires de passage',
        paras: [
          'Dans une résidence des débuts de la ville nouvelle, le couple du troisième a signé sur plan ; le studio du quatrième a vu défiler plusieurs occupants. L’Insee le confirme à l’échelle de la ville : 17,2 ans d’ancienneté pour les propriétaires, 9,2 pour les locataires. Les premiers connaissent le plombier et l’histoire des dégâts des eaux. Les seconds connaissent peut-être l’insecte, et n’osent rien dire de peur de perdre leur bail.',
          'Au conseil syndical de créer la confiance. Une phrase dans le livret d’accueil fait l’affaire : « **en cas de piqûres, prévenez-nous, vous ne serez pas mis en cause** ». Ajoutez une adresse électronique lue chaque semaine. Un propriétaire bailleur absent doit, lui, savoir qu’un studio signalé se fait inspecter en même temps que ses voisins, et pas après la relocation.',
          'Quand le cas se présente, une réunion de vingt minutes suffit. Qui ouvre, quel jour, dans quel ordre, qui garde les clés des absents. Notre société de désinsectisation remet ensuite un compte rendu par lot, que le syndic classe. Les parties communes se vérifient aussi : local à vélos, banquette du hall, moquette murale des paliers. Pour organiser un suivi à l’année, les gestionnaires trouvent nos formules sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Dans le vieux bourg : une maison sur trois niveaux, un meuble de trop',
        paras: [
          'Rares sont ici les logements d’avant 1919, 285 au dernier recensement. Ils ont des escaliers raides, des placards creusés dans le mur, une pièce sous les tuiles où l’on range ce que l’on ne veut plus voir. L’insecte y trouve du bois brut et de la tranquillité. L’habitant, lui, y perd ses repères : on croit la chambre du haut inoccupée, mais le neveu y a dormi pendant ses révisions.',
          'Commencez par alléger **sans déplacer**. Triez dans la pièce, mettez en sac dans la pièce, étiquetez dans la pièce. Ce qui doit partir attendra le feu vert du technicien. Un lit à rouleaux, une armoire normande ou un coffre à linge se traitent sur place ; les descendre par un escalier étroit ferait tomber des œufs sur chaque marche.',
          'La vapeur sèche a ici son meilleur terrain. Sur une latte ancienne, elle entre dans la fente sans gonfler le bois, à condition d’avancer lentement. Dans le placard mural, le technicien suit la jonction entre l’enduit et la tablette. Profitez de l’intervention pour lui montrer les endroits que vous comptez rénover : une plinthe déposée, un parquet poncé ou une cloison ouverte sont des occasions de voir ce qui se passe derrière, puis de refermer proprement.',
        ],
      },
      {
        t: 'Changer de quartier sans changer de problème',
        paras: [
          'On quitte un deux-pièces au Champy pour un pavillon vers les Yvris, ou l’inverse quand les enfants sont partis. Le déménagement se fait en un week-end, avec des amis, une camionnette et des couvertures de protection prêtées. Regardez ces couvertures. Elles ont emballé d’autres meubles, dans d’autres maisons, et **on y pense rarement**. Préférez des housses neuves, au moins pour la literie et le canapé.',
          'Si l’ancien logement a eu des punaises, attendez la fin du second passage avant de charger. Dix à quinze jours de patience évitent d’ouvrir un second chantier. Si la date ne peut pas bouger, dites-le-nous dès l’appel : nous verrons quoi traiter au départ et quoi contrôler à l’arrivée. Un traitement des punaises de lit mené sur les deux adresses se prépare ensemble, pas en deux urgences séparées.',
          'Une fois installé, gardez le sommier visible pendant un mois. Pas de cache-sommier, pas de coffre rempli, pas de guirlande de coussins. Vérifiez la literie chaque dimanche. Passé ce mois, le temps qu’un œuf devienne adulte dans une chambre chauffée, vous pourrez décorer. Le [cycle de vie de l’insecte](/blog/cycle-de-vie-punaise-de-lit) explique pourquoi cette durée n’a rien d’arbitraire.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De l’appel au dernier contrôle : l’agenda d’un traitement des punaises à Noisy-le-Grand',
    intro: 'Exemple type : un trois-pièces au septième étage d’un ensemble de 1985, un couple locataire, une seule chambre touchée et un voisin inquiet.',
    etapes: [
      { t: 'La vidéo', x: 'Quinze secondes filmées derrière l’armoire. Nous reconnaissons les taches et demandons l’âge du matelas, le nombre de dormeurs et le nom du gestionnaire.' },
      { t: 'L’accord du bailleur', x: 'Le couple transmet notre devis gratuit avec ses photos. La réponse écrite fixe qui règle et autorise la visite des logements voisins.' },
      { t: 'L’avant-veille', x: 'Trois machines à 60 °C, les livres du chevet en sac, l’armoire laissée pleine et immobile. Le voisin dégage lui aussi le tour de son lit.' },
      { t: 'Le premier rendez-vous', x: 'Chambre, séjour, puis gaine palière. Froid sur la literie, vapeur le long du doublage, et quelques fentes traitées à l’insecticide si le foyer est ancien.' },
      { t: 'Le second', x: 'Il tombe 10 à 15 jours après le premier. Le technicien vise les larves tardives, revoit l’armoire et repasse chez le voisin s’il le faut.' },
      { t: 'Le dossier', x: 'Attestation pour le bailleur, copie pour le couple, garantie d’un an. Il ne reste qu’à regarder derrière l’armoire de temps en temps.' },
    ],
  },
  choisir: {
    titre: 'Choisir son spécialiste des punaises de lit à Noisy-le-Grand : six exigences raisonnables',
    intro: 'Un traitement des punaises de lit bien mené repose sur des choses simples : rien d’excessif dans cette liste. Un professionnel la remplit sans effort, et vous dormez mieux avant même sa venue.',
    criteres: [
      { t: 'Un avis avant une facture', x: 'Envoyer une photo ne doit rien coûter. Si l’insecte n’est pas une punaise de lit, on doit vous le dire franchement.' },
      { t: 'Un total, pas une fourchette', x: 'Le montant est arrêté avant la visite. Studio ou T1 : dès **290 € TTC** chez nous. Au-dessus, un devis écrit et gratuit.' },
      { t: 'Un outil par matière', x: 'Tissu, bois, béton : le même appareil ne convient pas partout. Demandez ce qui sera utilisé sur votre parquet et sur votre matelas.' },
      { t: 'Un calendrier complet', x: 'Les **deux passages** ont chacun leur date, écrite dès la réservation, et le second ne se paie pas en plus.' },
      { t: 'Un professionnel reconnu', x: 'Certificat **Certibiocide** à l’appui, votre exterminateur explique où un biocide est utile et où il ne l’est pas.' },
      { t: 'Un engagement dans le temps', x: 'Un an de garantie, des conditions lisibles et un numéro qui répond, le week-end compris. Rangez l’attestation avec vos quittances.' },
    ],
  },
  faq: [
    { q: 'Pourquoi mon conjoint n’est-il pas piqué par les punaises de lit ?', a: 'Il l’est peut-être sans réagir. La sensibilité varie d’une peau à l’autre, et certaines personnes ne présentent aucune marque. Examinez son côté du lit comme le vôtre : taches, peaux vides, insectes. Ne basez jamais la recherche sur les boutons seuls. Le traitement des punaises de lit porte sur le couchage entier, y compris la partie qui paraît tranquille.' },
    { q: 'Une résidence de tourisme peut-elle avoir des punaises de lit malgré un ménage régulier ?', a: 'Oui, car l’insecte arrive avec les bagages et non avec la saleté. Un bon ménage aide à le repérer plus tôt, il ne l’empêche pas d’entrer. À votre arrivée, vérifiez le lit avant d’ouvrir la valise. En cas de doute, demandez une autre chambre, si possible éloignée de la première, et signalez le fait par écrit.' },
    { q: 'Peut-on garder les meubles hauts en place pendant le traitement ?', a: 'Oui, et c’est même préférable jusqu’à l’arrivée du technicien. Leur position aide à comprendre par où circule l’insecte. Il écarte ensuite ceux qui touchent le lit ou un mur suspect. Retirez simplement les objets posés dessus, fragiles ou lourds, et signalez les meubles fixés au mur pour prévoir l’outil adapté.' },
    { q: 'Les punaises de lit passent-elles sous un parquet flottant ?', a: 'Elles peuvent se glisser au bord, dans l’espace de dilatation caché par la plinthe. Le centre du parquet les intéresse moins, car il est loin du dormeur. Une vapeur sèche dirigée le long des murs traite cette bande sans noyer les lames. Il est rarement utile de tout déposer ; le technicien le dira après inspection.' },
    { q: 'Faut-il prévenir son employeur en cas de punaises au retour d’une mission ?', a: 'Oui, si vous pensez les avoir rapportées d’un logement réservé par l’entreprise. Indiquez l’adresse, les dates et joignez vos photos. Cela évite d’envoyer un collègue dans la même chambre. Vous pouvez continuer à travailler : portez des vêtements propres sortis d’un sac fermé et gardez votre sacoche loin du lit.' },
    { q: 'Au bout de combien de temps peut-on racheter un matelas après un traitement ?', a: 'Attendez le second passage, puis quelques semaines sans aucun signe. Acheter trop tôt exposerait le matelas neuf aux derniers insectes. Dans bien des cas, l’ancien peut d’ailleurs être conservé après traitement au froid et à la vapeur. S’il doit partir, emballez-le entièrement avant de le sortir et écrivez clairement qu’il est infesté.' },
  ],
}
export default plus
