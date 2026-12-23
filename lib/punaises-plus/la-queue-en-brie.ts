import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94060',
  signes: {
    titre: 'La Queue-en-Brie : six traces de punaises de lit à savoir lire dans une maison',
    intro: 'Une maison caudacienne compte plus de lits que de dormeurs réguliers. Faites le tour dans l’ordre où vous allez vous coucher : l’escalier, le couloir, la chambre, puis l’oreiller.',
    items: [
      'Adulte, elle mesure de 5 à 7 mm et marche sans jamais sauter. Soulevez les **patins de feutre** sous les pieds du lit : elle apprécie cette cachette au ras du sol.',
      'Un corps couleur paille, un ventre qui rougit après le repas. Sur un lit d’enfant en pin clair, il faut une lumière de côté pour les distinguer du bois.',
      'Des ovales blancs d’un millimètre, fixés par une colle solide. Dans un pavillon bâti après 1971, visitez l’arrière des **plinthes en bois** et les trous de chevilles d’une étagère.',
      'Un semis noir qui suit la couture comme une ligne de crayon. Regardez aussi le haut des doubles rideaux, là où le tissu fronce contre le mur.',
      'Trois boutons alignés sur l’avant-bras n’identifient pas l’insecte. Ils indiquent seulement quel lit ouvrir en premier et de quel côté commencer.',
      'Une poche de vie au creux d’un assemblage, avec des peaux claires en paquet. Plus elle est fournie, plus il faut soupçonner **la pièce d’à côté**.',
    ],
  },
  chiffres: {
    titre: 'Une ville de grandes maisons : les punaises de lit à La Queue-en-Brie vues par les chiffres',
    intro: 'Peu de studios, des chambres en nombre, des familles qui restent. Le recensement dessine une commune où l’insecte entre rarement, mais où il trouve de la place une fois entré.',
    lignes: [
      { i: 'Maisons', v: '3 011, soit 65,0 %', x: 'Deux logements sur trois environ. L’enquête se mène à l’intérieur du foyer, du dernier voyage au dernier meuble rentré.' },
      { i: 'Cinq pièces ou plus', v: '1 844, soit 41,4 %', x: 'La surface n’est pas le problème, le nombre de couchages l’est. Comptez-les avant de nous écrire.' },
      { i: 'Construits de 1971 à 1990', v: '2 399, soit 54,6 %', x: 'Plus d’une résidence principale sur deux date de ces vingt années, avec leurs lambris, leurs moquettes et leurs placards à portes pliantes.' },
      { i: 'Dix ans ou plus dans le même logement', v: '2 509 ménages, soit 56,3 %', x: 'On ne voit plus un décor que l’on côtoie depuis dix ans. Un regard extérieur repère mieux la petite tache nouvelle.' },
      { i: 'Couples avec enfants', v: '1 747, soit 39,3 % des ménages', x: 'Trois ou quatre lits occupés chaque nuit, avec des allers-retours nocturnes entre les chambres.' },
      { i: 'Jeunes de 15 à 24 ans', v: '1 669, soit 13,6 %', x: 'Stages, saisons, chambres louées ailleurs : leur sac revient le week-end et repart le dimanche.' },
      { i: 'Appartements', v: '1 558, contre 1 299 en 2012', x: 'Leur nombre progresse. Ici la discussion inclut le palier, ce qu’un propriétaire de pavillon n’a pas à faire.' },
      { i: 'Ancienneté moyenne en HLM', v: '13,4 ans', x: 'Des locataires installés de longue date, qui connaissent l’immeuble mieux que quiconque. Leur mémoire aide à remonter la piste.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 106 chambres', x: 'Des chambres occupées par des clients de passage. Un contrôle au départ vaut mieux qu’une plainte au suivant.' },
    ],
    note: 'Sources : recensement de 2023 pour les logements et les habitants, état du parc au 1er janvier 2026 pour les hôtels. Une maison ancienne ou vaste n’est pas plus infestée qu’une autre, elle est plus longue à inspecter.',
  },
  logements: {
    titre: 'Votre maison à La Queue-en-Brie : quel traitement des punaises de lit ?',
    intro: 'La méthode suit les matériaux et l’usage des pièces. Six configurations caudaciennes, de la plus vaste à la plus petite.',
    lignes: [
      { l: 'Pavillon de cinq pièces bâti entre 1971 et 1990', risque: 'Lambris, moquette d’étage, placards pliants', methode: 'Froid sur les lits, **vapeur sèche** au pied des lambris', preparer: 'Dessiner un plan des couchages, même sommaire' },
      { l: 'Maison du vieux village', risque: 'Plancher bois, escalier étroit, murs irréguliers', methode: '**Vapeur sèche** dans chaque joint accessible', preparer: 'Dégager une bande libre le long des murs' },
      { l: 'Combles transformés en chambre d’ado', risque: 'Lit bas, trappes, isolant derrière la soupente', methode: 'Cryogénie sur le couchage, contrôle des trappes', preparer: 'Ramasser les vêtements au sol dans un sac fermé' },
      { l: 'Appartement en résidence', risque: 'Chambres, plinthe mitoyenne, coffret électrique', methode: 'Protocole **mixte** selon l’ancienneté du foyer', preparer: 'Signaler au bailleur ou au syndic le mur partagé' },
      { l: 'Chambre louée chez l’habitant', risque: 'Lit unique, valise permanente, fauteuil', methode: 'Neige carbonique, vérification des chambres voisines', preparer: 'S’accorder avec l’occupant sur l’heure de passage' },
      { l: 'Chambre d’hôtel de la commune', risque: 'Tête de lit fixe, banquette, moquette', methode: 'Traitement au froid et contrôle des chambres contiguës', preparer: 'Suspendre la réservation et laisser le lit en place' },
    ],
    fin: 'Aucune ligne ne remplace un regard sur place, mais elle vous évite de préparer pour rien. Décrivez les lieux par message, nous vous dirons quelle colonne s’applique et ce que prévoit le [tarif](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Carnet d’une maison caudacienne : tenir les punaises de lit à distance, étage après étage',
    intro: 'Ici, l’infestation se joue rarement sur un palier. Elle se joue sur une marche d’escalier, dans un sac de sport, derrière un lambris posé un été par un beau-frère bricoleur.',
    blocs: [
      {
        t: 'Lambris, moquette et placards pliants : relire une maison d’il y a quarante ans',
        paras: [
          'Plus de la moitié des résidences principales de la commune ont été achevées entre 1971 et 1990. Vingt ans de goûts communs s’y lisent encore : une chambre habillée de lames de pin, un couloir à moquette, un placard dont les portes coulissent sur un rail. Ces matériaux ont bien vieilli. Ils ont surtout pris du jeu. Entre deux lames qui se sont écartées de deux millimètres, une punaise adulte passe à plat.',
          'Faites le test avec une carte postale. Glissez-la le long du lit, entre la plinthe et le lambris, puis tirez doucement. Si elle ressort avec des grains noirs, ne démontez rien. Décrocher un panneau **libère d’un coup ce qui vivait derrière**, et la chambre voisine en hérite. La vapeur sèche sait suivre ces joints sans les ouvrir, à condition d’avancer lentement.',
          'Son fonctionnement est détaillé dans notre article sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit). Pour le rail du placard, prenez l’aspirateur, embout fin, puis un chiffon humide. Videz le sac dehors aussitôt. Vous envisagiez de tout refaire ? Traitez d’abord, rénovez ensuite. Un chantier de peinture entrepris sur une infestation active déplace les lits, ouvre les murs et invite les artisans à transporter quelques passagères dans leurs bâches. Le bon ordre épargne un second traitement des punaises de lit.',
        ],
      },
      {
        t: 'La route de l’escalier : comment une chambre en contamine une autre',
        paras: [
          'On imagine l’insecte partant à la conquête de la maison. En réalité, il s’éloigne peu tant qu’il est bien nourri. Ce sont les habitants qui font le trajet. La couverture que l’on descend pour un film, l’oreiller que l’on remonte, le panier de linge posé une minute sur le lit de l’aînée : trois gestes, trois transferts possibles.',
          'Pendant une semaine de doute, imposez à la maison un petit **sens de circulation**. Le linge de la chambre suspecte descend dans un sac noué, directement jusqu’à la machine. Il ne fait halte nulle part. Le panier en osier, excellent refuge, reste vide et à la lumière. Les couvertures du salon demeurent au salon. Rien de tout cela n’exige de matériel.',
          'Les nuits comptent autant que les journées. Un petit qui rejoint ses parents à trois heures du matin emporte son doudou et repart à l’aube. Notez ces visites, elles expliquent bien des trajets. Au moment de l’inspection, dites au technicien qui dort où, et surtout qui change de lit de temps en temps. Avec cette carte des habitudes, il sait par où commencer et quelles pièces peuvent rester en dehors du traitement.',
        ],
      },
      {
        t: 'Quinze à vingt-quatre ans : un sac, deux adresses',
        paras: [
          'La commune compte 1 669 jeunes de cet âge. Certains partagent un appartement près de leur école, d’autres enchaînent un stage au loin et un été de travail saisonnier. Leur chambre d’enfance reste un port d’attache. Le vendredi, le sac atterrit sur le lit. Le dimanche, il repart plein de linge propre. Entre les deux, il a eu tout le temps de laisser descendre quelqu’un.',
          'Inutile de transformer le retour en fouille douanière. Installez **un crochet dans la buanderie** et convenez que le sac n’ira pas plus loin. Le linge sale passe directement du sac au tambour, à 60 °C pour ce qui le supporte. Les chaussures restent sur le carrelage. Le jeune adulte récupère ses affaires propres dans un autre sac, celui qui ne quitte pas la maison.',
          'Posez aussi la question que personne n’aime entendre : « tu as des boutons dans ton appartement ? » Si la réponse est oui, son logement doit être contrôlé, et votre maison ensuite. Un studio ou un T1 se traite à partir de 290 € TTC, deux passages compris. Commencer le traitement des punaises de lit là-bas a du sens, puisque c’est la source qui alimente les week-ends. S’il est locataire, le propriétaire doit être averti sans attendre.',
        ],
      },
      {
        t: 'Faire venir des artisans, une nounou, une aide : la maison ouverte',
        paras: [
          'Une grande maison reçoit du monde : la personne qui garde les enfants, celle qui repasse, le peintre, le livreur de matelas. Aucun d’eux n’est suspect par nature. Tous passent d’un intérieur à l’autre, comme un médecin ou un professeur de piano. Offrez-leur simplement un endroit où poser leurs affaires. Une chaise en bois ou une patère suffit, à l’écart des canapés et des lits.',
          'Quand une infestation est confirmée chez vous, la loyauté veut que ces personnes l’apprennent **avant leur prochain passage**. On craint de perdre une aide précieuse. C’est l’inverse qui se produit quand elle le découvre seule. Dites quelles pièces sont touchées, à quelle date a lieu le traitement, et proposez de décaler le ménage de ces chambres.',
          'À la livraison d’une literie neuve, demandez que l’ancienne reparte emballée, sinon refusez l’échange tant que votre doute n’est pas levé. Le camion de reprise transporte d’autres matelas. Attendez la fin du second passage avant de déballer le nouveau : vous l’installeriez sinon au milieu d’œufs prêts à éclore. Notre dossier [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas) montre qu’un remplacement est rarement nécessaire.',
        ],
      },
      {
        t: 'Deux hôtels, 106 chambres : la vigilance côté réception',
        paras: [
          'La commune dispose de deux établissements, dont un classé deux étoiles, pour un total de 106 chambres. Une clientèle de passage dort une nuit ou deux, puis repart. Le lit, lui, reste. Pour un exploitant, l’essentiel se joue dans les trente secondes qui suivent le retrait des draps : un regard sur le coin du matelas, un autre sur l’arrière de la tête de lit. Un drap taché ne descend pas en lingerie sans que quelqu’un ait posé la question.',
          'Tenez une fiche par chambre avec une ligne par contrôle. Si une trace apparaît, **fermez aussi les chambres de part et d’autre**, le temps de l’inspection. Une cloison légère, une prise dos à dos, une conduite partagée suffisent à créer un passage. Ne transférez pas le mobilier d’une chambre à l’autre pour satisfaire une réservation : vous installeriez un second foyer.',
          'Un client signale des piqûres ? Remerciez, notez, proposez un échange sans discuter de la cause. Son témoignage vaut plus qu’un geste commercial. Le traitement au froid convient à un établissement occupé, puisqu’il ne laisse pas de produit sur la literie. La marche à suivre pour le voyageur se trouve dans [notre article sur les hôtels](/blog/punaises-de-lit-hotel-que-faire), et celle des exploitants sur notre page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Refaire une chambre pour un bébé ou un parent qui revient',
        paras: [
          'Dans une maison où l’on vit depuis longtemps, les pièces changent de fonction. Le bureau devient nurserie, la chambre d’ami accueille une mère convalescente. Avant de repeindre ou de monter un berceau, profitez de la pièce vide. C’est le seul moment où tout est accessible : les plinthes, les prises, le dessous de la fenêtre, les gonds de la porte.',
          'Si la pièce a servi de débarras, sortez les objets un par un, pas en vrac. Une bergère, une malle de couvertures, un sommier debout contre le mur se regardent à la lampe. Le lit du bébé reste **au centre de la chambre** les premières semaines, sans tissu qui traîne au sol. Vous verrez ainsi immédiatement si quelque chose approche. Nos conseils propres aux [tout-petits](/blog/punaises-de-lit-bebe) complètent ce point.',
          'Pour un parent qui sort d’un séjour de soins, préparez deux tenues propres et un sac neuf. Ce qu’il rapporte passe par la machine avant l’armoire. S’il faut intervenir, prévenez-nous qu’une personne fragile occupera la chambre : cela justifie une demande en urgence et oriente le choix vers le froid et la vapeur. Fixez la date du second passage en même temps que la première, de façon à organiser la convalescence autour.',
        ],
      },
      {
        t: 'Après les travaux du soir : une routine de dix minutes par mois',
        paras: [
          'Personne n’inspecte cinq chambres chaque dimanche. Une méthode tenable consiste à attribuer **une pièce à chaque mois**. En janvier la chambre parentale, en février celle de l’aîné, et ainsi de suite. On soulève le matelas côté mur, on éclaire, on photographie, on remet en place. Au bout de l’année, chaque lit a été vu deux fois et personne n’y a passé un week-end.',
          'Glissez les photos dans un dossier partagé. Une image prise en mars, comparée à celle de septembre, met en évidence une tache que la mémoire aurait laissée passer. Si l’une d’elles vous interroge, transmettez les deux. Repérée à ce stade, une colonie tient dans un seul lit, et la suite se règle avec un traitement limité, sans vider la maison.',
          'Confiez cette tournée à tour de rôle à chacun des habitants. Un enfant de dix ans adore tenir la lampe et repère très bien un point noir ; un adolescent acceptera de vérifier son propre lit plutôt que de vous voir entrer. L’important est que **le savoir ne repose pas sur une seule personne**. Si celle qui surveille part en déplacement, la maison garde ses yeux. Pour la saison des valises, ajoutez un contrôle quinze jours après chaque retour, puis un autre un mois plus tard, le temps qu’un œuf éventuel donne un adulte. Au-delà, sans aucune trace, reprenez le rythme habituel l’esprit léger.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à La Queue-en-Brie : comment cela se passe en maison',
    intro: 'Situation type : cinq pièces sur deux niveaux, un couple, trois enfants, un étudiant qui rentre le week-end. Une chambre piquée, une autre douteuse.',
    etapes: [
      { t: 'Le premier échange', x: 'Vous appelez le 07 68 07 72 19 ou envoyez une image. Nous demandons le nombre de lits, l’étage, et la date du dernier séjour hors de la maison.' },
      { t: 'La proposition écrite', x: 'Elle sépare les pièces à traiter des pièces à contrôler. Si l’inspection change la donne, vous en êtes informé avant tout geste.' },
      { t: 'La maison se prépare', x: 'Le linge descend en sacs noués, l’étudiant dépose le sien à la buanderie. Les lambris restent en place, les lits aussi.' },
      { t: 'Le premier passage', x: 'Le technicien monte par l’escalier en l’inspectant. Froid sur les matelas et les textiles, vapeur au bas des lames de bois, produit ciblé uniquement si le foyer l’impose.' },
      { t: 'L’intervalle', x: 'De 10 à 15 jours, le temps que les œufs éclosent. Chacun garde son lit. Une piqûre isolée durant cette période n’annonce pas un échec.' },
      { t: 'Le retour et la suite', x: 'Second passage, vérification des deux chambres, remise de l’attestation. La garantie d’un an prend le relais, avec votre photo mensuelle comme témoin.' },
    ],
  },
  choisir: {
    titre: 'À qui confier ses punaises de lit à La Queue-en-Brie ? Six preuves à demander',
    intro: 'Une promesse se dit, une preuve se montre. Avant de confier votre maison à une société de désinsectisation, réclamez ces six éléments.',
    criteres: [
      { t: 'La liste des pièces', x: 'Pour une maison, un devis sans pièces nommées ne vaut pas grand-chose. Vous devez savoir laquelle est traitée et laquelle est contrôlée.' },
      { t: 'Deux dates, un seul montant', x: 'Nos deux passages sont compris. Vérifiez que le document le dit, et que l’écart annoncé est bien de 10 à 15 jours.' },
      { t: 'Le Certibiocide', x: 'Il encadre l’emploi des insecticides professionnels. Un exterminateur qui l’a obtenu le montre avec plaisir.' },
      { t: 'Une réponse sur les bois', x: 'Demandez ce qui est prévu pour un lambris, un plancher, un escalier. Une réponse détaillée prouve que l’on a compris votre maison.' },
      { t: 'Un tarif de soirée identique', x: 'Venir un samedi ou après 18 heures ne change rien chez nous : sept jours sur sept, sans majoration. Le premier prix reste **290 € TTC** pour un studio ou un T1.' },
      { t: 'Une garantie datée', x: 'Un an, écrit, avec l’attestation. Le jour où vous vendez la maison, ce papier répond à une question gênante.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit vivent-elles derrière un lambris ?', a: 'Oui, si le lambris se trouve près d’un lit. Les lames écartées et l’espace situé derrière leur offrent un abri sombre et stable. Ne le démontez pas vous-même : vous disperseriez la colonie. La vapeur sèche traite les joints et la plinthe en place. Un démontage partiel ne se décide qu’après inspection, avec l’avis du technicien.' },
    { q: 'Peut-on prévoir un traitement un samedi à La Queue-en-Brie ?', a: 'Oui, nous travaillons sept jours sur sept, soirs et week-ends compris, sans supplément. Le samedi arrange les familles, car chacun peut montrer son lit et répondre aux questions. Appelez dès que la photo est prise pour réserver une date. Pensez à bloquer aussi celle du second passage, dix à quinze jours plus tard.' },
    { q: 'Combien de punaises faut-il pour parler d’infestation ?', a: 'Une seule femelle fécondée suffit à en démarrer une, puisqu’elle peut pondre de 200 à 500 œufs au cours de sa vie. Une punaise trouvée justifie donc une inspection sérieuse du lit et des meubles proches. À l’inverse, une punaise morte et sèche peut être un reste ancien. Photographiez-la et cherchez des traces fraîches autour.' },
    { q: 'Faut-il faire des travaux avant ou après le traitement ?', a: 'Après, sans hésiter. Décoller une moquette, ouvrir un mur ou déplacer les meubles pousse les insectes vers d’autres pièces. Attendez la fin du second passage et quelques semaines calmes. Une fois la chambre rénovée, bouchez les fissures près du lit et choisissez des plinthes bien jointes : chaque joint fermé est un refuge de moins.' },
    { q: 'Le panier à linge peut-il transporter des punaises ?', a: 'Oui, surtout un panier en osier ou en tissu posé dans une chambre. L’insecte s’y accroche et change d’étage avec la lessive. Pendant la période de doute, remplacez-le par des sacs fermés que vous videz directement dans la machine. Passez ensuite le panier à l’aspirateur, tresse par tresse, et rangez-le loin des lits.' },
    { q: 'Mon fils étudiant rentre le week-end : dois-je faire traiter les deux logements ?', a: 'Il faut contrôler les deux, et traiter ceux qui portent des traces. Commencez par celui où il dort le plus. Traiter la maison familiale sans regarder son studio exposerait à un retour chaque vendredi. S’il loue, le propriétaire doit prendre en charge la désinsectisation. Coordonnez les dates pour limiter les allers-retours de linge.' },
  ],
}
export default plus
