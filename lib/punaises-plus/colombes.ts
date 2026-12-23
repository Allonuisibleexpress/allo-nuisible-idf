import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92025',
  signes: {
    titre: 'Maison ou immeuble à Colombes : six traces de punaises de lit à connaître',
    intro: 'Dans un pavillon, on accuse le grenier ; dans un immeuble, le voisin. Commencez plutôt par votre propre lit. Faites-en le tour à genoux, lampe au ras du sol, et arrêtez-vous à chaque point qui ressemble à l’une de ces images.',
    items: [
      'Un insecte adulte se voit très bien à l’œil nu, à condition de regarder au bon endroit. Dans une maison du **Plateau**, éclairez l’envers de la tête de lit adossée au mur mitoyen ou à la cloison du palier.',
      'Elles deviennent rouges après leur repas, puis reprennent leur couleur de paille en digérant. Une larve de 1,5 mm tient dans la rainure d’une vis de sommier.',
      'Cherchez-les dans ce qui ne bouge jamais : cale en bois, équerre, étiquette agrafée. Une femelle en pond de 200 à 500 au cours de sa vie, jamais tous au même endroit.',
      'Elles suivent les chemins de retour vers la cachette. Sur une plinthe peinte en blanc, on les prend pour des éclaboussures ; sur un bois foncé, tenez la lampe de côté.',
      'Elles arrivent après une nuit calme, sans que rien ne vous ait réveillé. Si toute la famille est touchée dans des chambres distinctes, inspectez chaque étage.',
      'Vous voyez plusieurs tailles et des restes de peaux dans une même jointure ? C’est le cœur du problème. Marquez l’endroit avec un ruban de couleur et laissez-nous l’ouvrir.',
    ],
  },
  chiffres: {
    titre: 'Colombes entre pavillons et cités : neuf chiffres pour adapter la lutte contre les punaises de lit',
    intro: 'Deux villes en une, deux manières de chercher. Les données du recensement montrent bien ce partage, et l’évolution récente vers davantage d’appartements.',
    lignes: [
      { i: 'Maisons', v: '9 312, soit 22,7 %', x: 'Elles étaient 9 977 en 2012. La proportion recule, mais près d’une adresse sur quatre garde un escalier, un palier et plusieurs chambres.' },
      { i: 'Appartements', v: '30 944, soit 75,4 %', x: 'Ils étaient 26 375 en 2012. Dans les programmes récents, tout le monde emménage la même année.' },
      { i: 'Logements de cinq pièces ou plus', v: '6 376, soit 16,9 %', x: 'Deux ou trois chambres occupées, une quatrième en réserve : nous demandons un croquis avec le nom des dormeurs.' },
      { i: 'Constructions de 1919 à 1945', v: '7 762 résidences principales, soit 21,1 %', x: 'Un cinquième du parc. Cloisons rajoutées, planchers repris, escaliers coffrés : chaque époque de travaux a laissé ses joints.' },
      { i: 'Ancienneté moyenne en HLM', v: '16,8 ans', x: 'Plus longue que celle des propriétaires, 16,3 ans. Dans ces logements, on demande d’abord ce qui a changé récemment.' },
      { i: 'Familles monoparentales', v: '5 302, soit 14,0 % des ménages', x: 'Elles étaient 4 271 en 2012. Un rendez-vous le soir ou le samedi évite de perdre une journée de travail.' },
      { i: 'Moins de 15 ans', v: '18 749 habitants, soit 20,6 %', x: 'Un Colombien sur cinq. Sorties, stages, nuits chez les copains : les sacs d’enfants méritent une place fixe dans l’entrée.' },
      { i: 'Personnes de 65 à 79 ans', v: '8 414, soit 9,2 %', x: 'Des grands-parents qui reçoivent, gardent et prêtent leur chambre d’ami. Leur lit d’appoint se contrôle avant les vacances scolaires.' },
      { i: 'Hébergement touristique', v: '3 hôtels de 461 chambres et 2 résidences de 772 places', x: 'Peu d’adresses, mais de grandes. Une chambre signalée entraîne le contrôle de celles qui la touchent, sur trois niveaux.' },
    ],
    note: 'Recensement 2023 de l’Insee et capacité d’accueil au 1er janvier 2026. Ces tableaux comptent des logements et des habitants, pas des insectes ; pour l’infestation à l’échelle du pays, reportez-vous au [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Pavillon Loucheur, villa, tour ou écoquartier : traiter les punaises de lit selon votre toit à Colombes',
    intro: 'Un même insecte se cherche à la verticale en immeuble et pièce après pièce en maison. Retrouvez votre cas, puis la seule préparation qui compte vraiment.',
    lignes: [
      { l: 'Pavillon Loucheur agrandi, à l’ouest', risque: 'Raccord entre l’ancien et l’extension, lits de l’étage', methode: '**Vapeur sèche** au raccord, froid sur tous les matelas', preparer: 'Dessiner un plan rapide avec les dormeurs' },
      { l: 'Villa du sud-est, côté Reine-Henriette', risque: 'Lits de famille, fauteuils garnis, tentures', methode: '**Neige carbonique** sur les tissus, vapeur sur les assemblages', preparer: 'Mettre à part les objets fragiles, ne rien cirer avant la visite' },
      { l: 'T4 aux Grèves ou aux Fossés-Jean', risque: 'Chambre partagée, canapé du séjour, gaines', methode: 'Protocole **mixte**, relevé des logements contigus', preparer: 'Transmettre au bailleur le numéro du bâtiment et l’étage' },
      { l: 'Deux-pièces au-dessus d’un commerce, près de la gare', risque: 'Plancher ancien, lit proche de la colonne d’eau', methode: 'Vapeur sur les lames, produit localisé si la fente est profonde', preparer: 'Rouler le tapis dans la pièce et le laisser là' },
      { l: 'Appartement neuf de La Marine', risque: 'Lit coffre, meubles achetés en ligne', methode: 'Cryogénie, avec contrôle du placard intégré', preparer: 'Séparer le neuf de ce qui vient d’un autre logement' },
      { l: 'Annexe ou véranda habitée', risque: 'Banquette, stores, lit d’appoint', methode: 'Même visite que la maison, même second passage', preparer: 'Dire qui y dort, même une nuit par mois' },
    ],
    fin: 'Pour un studio ou un T1, le traitement démarre à 290 € TTC, les deux passages étant compris. Pour une maison, le devis gratuit dépend du nombre de chambres atteintes et non de la taille du jardin : voir les [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'La vie de famille à Colombes, du chantier au tournoi : sept occasions de couper la route aux punaises de lit',
    intro: 'Des chambres qui changent d’occupant, des sacs de sport, un fils qui revient : la maison bouge sans arrêt. Voici comment suivre le mouvement.',
    blocs: [
      {
        t: 'Mamie s’installe au rez-de-chaussée : préparer une arrivée, pas une inspection',
        paras: [
          'On libère le bureau du bas, on pose un lit, on installe une veilleuse. Et l’on veut que tout ce qui compte pour elle la suive : le fauteuil, la courtepointe, la table de nuit. C’est la bonne idée, à condition de regarder ces objets avant le jour du déménagement, chez elle, tranquillement. Une personne âgée réagit parfois peu aux piqûres ; **l’absence de plainte n’est pas une preuve**.',
          'Associez-la plutôt que de décider à sa place. Demandez-lui de vous montrer ce qu’elle préfère, puis retournez ensemble le fauteuil. Ce qui se lave part à la machine avant l’emballage. Le matelas mérite une question franche : a-t-il encore cinq ans de service, ou serait-il plus simple d’en acheter un neuf pour la nouvelle chambre ?',
          'Une fois installée, elle recevra du monde : une infirmière, une aide, des amis de son ancien quartier. Placez le lit pour que l’on puisse en faire le tour, avec un drap clair et une couverture qui ne touche pas le sol. Vous garderez l’habitude de vérifier la couture en changeant les draps. Si une trace se voit, nous traitons cette chambre par le froid et la vapeur, en convenant de l’heure avec elle et avec les soignants. Un cas voisin est raconté dans [une intervention chez une personne âgée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee).',
        ],
      },
      {
        t: 'Le fils revient à la maison après sa colocation',
        paras: [
          'Il avait vingt ans et deux cartons en partant. Il revient avec un canapé, un clic-clac, trois plantes et des sacs non identifiés. Sa chambre sert d’atelier de couture, alors on entasse tout au garage. Retenez cette règle, aussi peu poétique soit-elle : **rien ne franchit le seuil avant d’avoir été ouvert**. L’allée ou la terrasse, par temps sec, font une excellente salle d’examen.',
          'Posez-lui des questions simples, sans interrogatoire. Quelqu’un s’est-il gratté dans l’appartement ? Un colocataire est-il parti précipitamment en laissant son lit ? D’où vient ce canapé ? Un « je crois que oui, mais on n’en a pas parlé » vaut une inspection complète. Un « non » franc ne dispense pas de passer la lampe dans les coutures.',
          'Le linge file à 60 °C, y compris celui qui « est propre ». Les livres se feuillettent, l’ordinateur s’essuie, le sac à dos se retourne. Et pour le canapé, comparez son prix avec celui d’une maison à traiter chambre après chambre. S’il faut le refuser, faites-le maintenant, avant que votre fils et ses parents aient tous dormi dessus. Notre article [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) aide à mesurer l’enjeu. Si le doute porte sur sa seule chambre, faites-la contrôler tout de suite : un traitement des punaises de lit limité à une pièce dérange bien moins la famille.',
        ],
      },
      {
        t: 'Pendant l’extension, tout le monde campe au salon',
        paras: [
          'Colombes agrandit ses maisons : un étage de plus, un toit surélevé, une chambre gagnée sur le jardin. Le chantier dure, et la famille se replie dans deux pièces. Les matelas se posent à même le sol, serrés les uns contre les autres, les vêtements vivent dans des caisses. Un seul couchage atteint, et les autres suivent en quelques nuits, sans avoir à chercher.',
          'Deux précautions suffisent à garder la main. Posez les matelas sur un support, même provisoire, et **laissez un passage entre eux**. Attribuez à chacun son oreiller, sa couette et sa caisse, marqués à son nom. Le soir où l’un des enfants se gratte, vous saurez de quel lit partir au lieu de soupçonner tout le campement.',
          'Prévenez aussi l’entreprise de travaux si vous découvrez une trace. Déposer une cloison ou une plinthe sans le savoir ferait tomber des insectes dans les gravats, puis dans la camionnette. Demandez un arrêt de deux jours dans la pièce concernée, le temps d’un premier passage. Le reste du chantier peut continuer. Quand l’extension est prête, les lits y entrent en dernier, après le second passage, avec des draps propres et des cloisons dont les joints sont terminés. Votre plan de chantier y gagne une étape, pas un retard : le peintre et le menuisier peuvent intervertir leurs semaines si on les prévient assez tôt.',
        ],
      },
      {
        t: 'Fourgon aménagé, caravane, tente de toit : la chambre à roulettes',
        paras: [
          'Dans une ville où l’on a de la place pour se garer, la chambre roulante est tentante. Elle passe l’hiver bâchée au fond de la cour, avec ses banquettes, ses rideaux et ses duvets roulés. On l’oublie dans l’inspection, alors que l’on y dort trois semaines par an, parfois après l’avoir prêtée à des amis ou louée à un inconnu.',
          'Un véhicule rassemble toutes les cachettes d’un studio en quatre mètres : mousse des coussins, contreplaqué, vis apparentes, moquette murale. Ouvrez-le un jour clair, **retirez les coussins de leurs housses** et suivez les baguettes à la lampe. Les housses passent à 60 °C si leur étiquette le permet. Ne comptez ni sur le gel d’une nuit, ni sur un après-midi au soleil, pour régler la question à votre place.',
          'Un doute sur le fourgon doit être mentionné quand vous nous appelez pour la maison, et l’inverse est vrai. Un traitement des punaises de lit mené dans les chambres, avec un nid oublié dans la cour, serait un effort perdu. Donnez-nous la longueur du véhicule, les matières et une photo de l’intérieur ; nous vous dirons ce qui est possible et à quel prix. Dans tous les cas, prenez la route avec des draps fraîchement lavés, et ne rapportez pas les duvets dans les lits au retour.',
        ],
      },
      {
        t: 'Pour ceux qui ont une caisse à outils : démonter un lit dans les règles',
        paras: [
          'Vous savez manier une clé six pans, vous voulez agir. Très bien, mais procédez dans l’ordre. Étalez un drap blanc sous le lit, assez grand pour dépasser d’un bon pas. Déposez les lattes une par une, sans les frapper, en les posant côte à côte dans l’ordre où elles étaient. Ce qui tombe se voit sur le tissu.',
          'Réservez un bocal à vis avec un fond de papier collant. Passez une lame fine, une vieille carte de cantine par exemple, dans chaque fente et essuyez-la sur une feuille. **Photographiez avant d’essuyer.** Une bande adhésive large, appuyée sur le joint puis retirée, ramène des larves et des œufs que l’œil ne distingue pas. Collez-la sur une fiche, datez-la : le technicien saura la lire.',
          'Là s’arrête votre part. Pas de pistolet à colle, pas de décapeur thermique, pas de chalumeau, pas de solvant versé dans les trous. Un remède maison mal choisi peut abîmer le lit, ou brûler celui qui le manie, sans atteindre l’insecte. Remontez le lit au même endroit et dormez-y. Ce travail soigné nous évite une heure de recherche et rend le traitement des punaises de lit plus précis dès la première visite. Nos conseils de tri se trouvent dans [préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit). Gardez enfin le croquis du montage et la liste des vis : ils aideront tout le monde au moment de remonter le lit.',
        ],
      },
      {
        t: 'Tournoi, stage, gymnase : le sac de sport qui dort plus que le joueur',
        paras: [
          'Un samedi à Rouen, une nuit dans un centre d’hébergement, trente sacs jetés en tas dans un couloir. Le sport fait voyager les jeunes, et le stade Yves-du-Manoir rappelle que Colombes a une longue histoire avec le rugby. Le risque ne vient ni du vestiaire ni du terrain, mais de **la nuit passée sur place** et du tas de bagages au pied des lits.',
          'Trois consignes à donner avant le départ. Le sac reste fermé et posé sur une chaise ou un banc. Le duvet s’enroule directement dans sa poche au réveil. Le sale voyage à part, dans un sac noué. Un entraîneur qui les répète une fois au micro du car rend service à toutes les familles, et cela ne prend pas trente secondes.',
          'Au retour, évitez la chambre. Le contenu part au lavage depuis la cuisine ou la buanderie, le sac vidé reste dehors ou dans une baignoire, le temps d’en éclairer les coutures et les poches à chaussures. Refaites un contrôle du lit deux semaines après, puis encore une fois au bout d’un mois. S’il n’y a rien, tout va bien. Et si un autre joueur a trouvé une punaise chez lui, demandez au club de prévenir les parents : ceux qui savent cherchent, ceux qui ignorent attendent.',
        ],
      },
      {
        t: 'Lit superposé, lit cabane, lit gigogne : l’imagination a des recoins',
        paras: [
          'La chambre partagée est la règle dans bien des appartements du nord comme dans les étages des petites maisons. On y installe des structures ingénieuses : deux lits l’un sur l’autre, une cabane en pin, un tiroir qui cache un troisième matelas. Chacune ajoute des tasseaux, des perçages, des échelles. Elles restent très bien, si l’on sait qu’il faudra les visiter.',
          'Descendez du général au particulier. Une fois par mois, retirez la guirlande et les tissus drapés, qui relient le lit au plafond. Regardez **le dessous du couchage du haut**, celui que l’on voit allongé sur celui du bas. Tirez entièrement le lit gigogne : le matelas du tiroir, privé d’air et de lumière, est rarement examiné.',
          'Si un seul enfant porte des boutons, traitez malgré tout la chambre comme un ensemble. Ne le déplacez pas chez son frère aîné ou dans votre lit « pour cette nuit ». Gardez les peluches utiles à l’endormissement, une ou deux, lavées et séchées chaud ; les autres prennent des vacances dans un sac fermé jusqu’à notre avis. Le froid convient bien à un couchage d’enfant : voyez notre [intervention dans un foyer d’enfants](/blog/cryogenie-punaises-de-lit-foyer-enfants). Le traitement des punaises de lit terminé, remettez les décorations une par une, en choisissant celles qui passent en machine.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un pavillon de Colombes face aux punaises de lit : la semaine, la quinzaine, l’année',
    intro: 'Situation type : quatre personnes, deux niveaux, un sous-sol. La fille aînée est rentrée d’un stage sportif il y a cinq semaines. Voici le fil des événements.',
    etapes: [
      { t: 'La semaine du doute', x: 'Boutons, puis points noirs sur la taie. La mère démonte deux lattes, trouve une peau vide et nous envoie la fiche adhésive en photo.' },
      { t: 'L’échange', x: 'Nous demandons l’ordre d’apparition des piqûres : l’aînée, puis le cadet, jamais les parents. Le devis cible l’étage et prévoit le contrôle du reste.' },
      { t: 'La mise en ordre', x: 'Linge de nuit à 60 °C, sacs de sport vidés, peluches triées. Le sous-sol n’est pas rangé : personne n’y dort, il sera seulement visité.' },
      { t: 'Le jour de l’étage', x: 'Deux chambres traitées par le froid et la vapeur, palier compris. Un œil sur la chambre des parents, le canapé et les affaires suspendues dans l’entrée.' },
      { t: 'Le retour du technicien', x: 'Dix à quinze jours ont passé. Les larves nées entre-temps sont détruites, les lattes remontées, les fentes à reboucher désignées.' },
      { t: 'Les quatre saisons suivantes', x: 'L’attestation reste au tableau de la cuisine. Un nouveau stage, un nouveau contrôle : la garantie d’un an couvre les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Pavillon ou appartement : bien choisir son entreprise contre les punaises de lit à Colombes',
    intro: 'Une maison de quatre chambres et un studio près de la gare n’appellent pas la même réponse. Ces six points vous diront si l’on vous propose du sur-mesure ou un forfait plaqué.',
    criteres: [
      { t: 'Le décompte des chambres', x: 'Demandez quelles pièces seront traitées et lesquelles seront seulement contrôlées. Le prix doit suivre cette distinction.' },
      { t: 'L’usage des insecticides', x: 'Une société de désinsectisation doit pouvoir commencer par le froid et la vapeur, puis justifier par écrit tout produit ajouté.' },
      { t: 'La personne habilitée', x: 'Le nom inscrit sur le **Certibiocide** est-il celui du technicien qui viendra ? Posez la question avant de fixer la date.' },
      { t: 'L’accès difficile', x: 'Escalier raide, combles bas, lit scellé : signalez-les. Un exterminateur organisé vient avec le matériel adapté et ne découvre rien sur place.' },
      { t: 'Le tarif du week-end', x: 'Les familles sont disponibles le samedi. Vérifiez que ce créneau ne change pas la facture ; chez nous, il ne la change pas.' },
      { t: 'Le retour et la garantie', x: 'La seconde visite est comprise, la garantie est d’un an. Demandez à voir ces deux lignes sur le devis de chaque entreprise consultée.' },
    ],
  },
  faq: [
    { q: 'Puis-je démonter moi-même un lit infesté avant votre venue ?', a: 'Oui, si vous restez dans la chambre et travaillez au-dessus d’un drap blanc. Photographiez chaque trouvaille, gardez les vis dans un bocal fermé et remontez le lit au même endroit. Ne transportez aucune planche dans une autre pièce. Si vous hésitez, attendez simplement notre visite, nous démontons nous-mêmes les couchages.' },
    { q: 'Les punaises de lit peuvent-elles vivre dans une caravane ou un fourgon aménagé ?', a: 'Oui, dès que quelqu’un y dort de temps en temps. Les coussins de banquette, les baguettes et la moquette murale leur offrent des abris. Contrôlez le véhicule avant et après chaque prêt ou location. En cas de trace, parlez-nous-en avec des photos : il faut le traiter en même temps que la maison.' },
    { q: 'Faut-il interrompre des travaux d’agrandissement si l’on trouve des punaises de lit ?', a: 'Seulement dans la pièce touchée, le temps du premier passage. Prévenez l’artisan pour qu’il ne dépose ni plinthe ni cloison infestée. Les autres zones du chantier peuvent avancer. Attendez le second passage pour installer les lits dans la partie neuve, et profitez de ce délai pour faire terminer les joints.' },
    { q: 'Ma mère emménage chez nous avec ses meubles : comment les vérifier ?', a: 'Faites-le chez elle, avant l’emballage. Retournez le fauteuil, tirez les tiroirs du chevet, éclairez les assemblages du lit. Lavez la literie à 60 °C et rangez-la dans des sacs propres. En cas de doute, une photo nous suffit pour vous répondre, et une détection canine sur devis peut contrôler l’ensemble.' },
    { q: 'Mon enfant part en stage sportif, que mettre dans son sac contre les punaises de lit ?', a: 'Deux grands sacs plastiques et une petite lampe font l’affaire. Le premier sac enferme le linge sale, le second isole le duvet. Dites-lui de poser ses affaires en hauteur, loin des lits. Les sprays parfumés n’apportent rien de fiable. L’essentiel se fait au retour, avec une lessive à 60 °C.' },
    { q: 'Un pavillon entier peut-il être traité en urgence à Colombes ?', a: 'Oui, si l’accès à toutes les chambres est possible. Appelez-nous avec le nombre de niveaux, de lits et la liste des pièces où quelqu’un a été piqué. Nous réservons la durée nécessaire sur le premier créneau disponible, week-end compris. Certaines pièces ne seront peut-être que contrôlées, ce qui allège le devis.' },
  ],
}
export default plus
