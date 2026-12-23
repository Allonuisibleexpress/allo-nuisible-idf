import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93077',
  signes: {
    titre: 'Punaises de lit à Villemomble : apprendre à les repérer, pièce par pièce',
    intro: 'Les maisons villemombloises d’avant-guerre ont des corniches, des lames, des recoins ; les appartements plus récents ont des coffrages. Voici ce que l’on y découvre, dans l’ordre où il faut regarder. La liste des recoins les plus courants se trouve dans [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
    items: [
      'Le dessus du corps est rayé de fins anneaux et couvert d’un duvet que seule une loupe révèle. Dans une maison de l’entre-deux-guerres, cherchez-la derrière un lambris qui sonne creux.',
      'Elles changent de peau cinq fois avant d’être adultes. Ces enveloppes vides, légères comme une pelure d’oignon, s’accumulent dans le rail du sommier : c’est un indice plus facile à trouver que l’insecte.',
      'Fixés au support par une sorte de colle, ils échappent à l’aspirateur. Regardez le papier peint décollé derrière la tête de lit, surtout dans les angles.',
      'Du sang digéré, qui sèche en noir. Sur un drap elles s’étalent, sur un vernis elles perlent. Examinez l’arrière des livres rangés sur le chevet.',
      'Elles peuvent s’aligner, se grouper ou rester invisibles. Un chien ou un chat dans la maison ? Pensez aussi aux puces, qui visent plutôt les chevilles.',
      'Un foyer se devine parfois à l’œil nu, dans la pliure du matelas côté mur. Dans une chambre mansardée, contrôlez aussi la jonction entre le plancher et le rampant du toit.',
    ],
  },
  chiffres: {
    titre: 'Ce que l’habitat de Villemomble raconte sur le risque de punaises de lit',
    intro: 'Villemomble n’a ni l’âge ni la forme de ses voisines : des maisons anciennes, un propriétaire pour un locataire, de grands logements. Les chiffres de l’Insee le montrent, et chacun se traduit par un conseil très concret.',
    lignes: [
      { i: 'Logements achevés de 1919 à 1945', v: '2 563, soit 21,2 %', x: 'Un cinquième du parc date de l’entre-deux-guerres. Parquets cloués, plinthes hautes et portes moulurées demandent une vapeur lente et patiente.' },
      { i: 'Logements d’avant 1919', v: '1 125, soit 9,3 %', x: 'Murs repris, planchers inégaux, combles transformés : aucune pièce n’a exactement la même cachette que la précédente.' },
      { i: 'Propriétaires et locataires', v: '50,2 % et 48,1 % des ménages', x: 'Deux démarches presque à parts égales. L’un décide seul, l’autre écrit d’abord à son bailleur.' },
      { i: 'Maisons', v: '4 922, soit 36,3 % des logements', x: 'On y dort parfois sur trois niveaux. L’escalier devient la première surface à contrôler entre deux chambres.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 729, soit 22,0 %', x: 'De la place pour les invités et pour les meubles hérités, donc davantage de couchages que d’habitants.' },
      { i: 'Logements vacants', v: '1 054, contre 798 en 2017', x: 'Une chambre laissée vide n’est pas une chambre saine : l’adulte supporte plusieurs mois sans se nourrir.' },
      { i: 'Personnes vivant seules', v: '4 365 ménages, soit 35,1 %', x: 'Quand personne ne partage le lit, personne ne confirme les piqûres. Un drap clair et une photo font office de témoins.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '1 264, soit 10,2 %', x: 'Un ménage sur dix termine à peine ses cartons. C’est la bonne période pour inspecter avant de tout ranger.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 173 chambres', x: 'Des séjours courts, donc un contrôle rapide de la literie entre deux clients plutôt qu’un grand examen annuel.' },
    ],
    note: 'Références : Insee, recensement de la population 2023, et parc hôtelier au 1er janvier 2026. Ils décrivent des murs et des ménages ; ils ne disent rien du nombre de logements touchés. Voyez notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) pour les études consacrées à l’insecte.',
  },
  logements: {
    titre: 'Maison ancienne ou résidence à Villemomble : quel traitement des punaises de lit ?',
    intro: 'Avant de choisir une méthode, le technicien regarde trois choses : les matériaux, le nombre de lits et les murs partagés. Ce tableau vous donne une idée de sa réflexion.',
    lignes: [
      { l: 'Maison de l’entre-deux-guerres', risque: 'Plinthes hautes, parquet cloué, armoire normande', methode: '**Vapeur sèche** dans les joints, froid pour la literie', preparer: 'Suspendre tout projet de peinture jusqu’au contrôle final' },
      { l: 'Pavillon sur la pente d’Avron, chambre en sous-sol', risque: 'Banquette, lambris, matelas d’appoint', methode: 'Froid au sous-sol et à l’étage lors de la même visite', preparer: 'Ouvrir l’accès à la chaufferie si le lit la touche' },
      { l: 'Appartement des Marnaudes', risque: 'Cloisons communes, lits d’enfants', methode: 'Protocole **mixte**, avec information du bailleur', preparer: 'Signaler les interphones ou accès en panne' },
      { l: 'Copropriété de quatre à dix lots', risque: 'Cage d’escalier en bois, paliers étroits', methode: 'Vapeur sur les marches, traitement des lots atteints', preparer: 'Joindre chaque copropriétaire, même celui qui n’habite pas là' },
      { l: 'Deux-pièces d’une personne seule', risque: 'Lit, fauteuil de lecture, panier de l’animal', methode: '**Cryogénie**, sans produit près des gamelles', preparer: 'Prévoir la garde du chat ou du chien pendant la visite' },
      { l: 'Logement vide avant relocation', risque: 'Placards, prises, dessous de parquet', methode: 'Inspection, puis vapeur là où des traces existent', preparer: 'Laisser l’électricité en service pour le matériel' },
    ],
    fin: 'Ces indications restent générales : une maison refaite à neuf peut se comporter comme un appartement, et l’inverse. Envoyez deux photos, l’une du lit, l’autre du mur derrière lui. Les principes de la chaleur sèche sont expliqués dans notre article sur la [vapeur contre les punaises](/blog/vapeur-seche-punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Villemomble : sept chapitres pour les habitants des maisons et des petits immeubles',
    intro: 'Le premier soir, les travaux, les petits-enfants, le chat, les livres, la location, l’immeuble sans syndic professionnel : des sujets concrets, à lire dans l’ordre qui vous arrange.',
    blocs: [
      {
        t: 'Les vingt-quatre premières heures : ce que l’on fait compte moins que ce que l’on évite',
        paras: [
          'Il est vingt-trois heures, vous soulevez l’oreiller, quelque chose court. L’envie est immédiate : arracher les draps, traîner le matelas sur le palier, dormir au salon. Chacun de ces gestes aggrave l’affaire. L’insecte dérangé change de cachette, et le salon devient la deuxième pièce à traiter.',
          'Respirez, allumez la lumière, prenez une photo. Capturez l’insecte avec un verre et une carte postale ou un morceau d’adhésif. Changez les draps **au-dessus du lit, en les roulant vers l’intérieur**, glissez-les dans un sac noué et posez-le près de la machine. Éloignez le sommier du mur de la largeur d’une chaise. Puis recouchez-vous, au même endroit. Personne n’aime entendre ce conseil, mais c’est celui qui garde le problème dans une seule chambre.',
          'Le lendemain, dressez une petite liste : date de la première piqûre, dernier voyage, dernier meuble entré, derniers invités. Regardez ensuite les autres lits à la lumière du jour, un par un, sans les défaire tous. Si les marques sur la peau vous laissent perplexe, notre article sur les [piqûres de punaises de lit](/blog/piqures-de-punaises-de-lit) décrit ce qu’elles disent et ce qu’elles taisent. À midi, vous aurez de quoi nous écrire un message utile. Nous répondons aussi le samedi et le dimanche. Un traitement préparé calmement vaut mieux qu’une nuit de guerre contre les coussins. Et si vous vous êtes trompé d’insecte, une photo nette vous l’apprendra avant que vous n’ayez dépensé quoi que ce soit.',
        ],
      },
      {
        t: 'Refaire la chambre d’une maison de 1919 ou d’après : traiter avant le peintre',
        paras: [
          'Avec 2 563 logements bâtis entre 1919 et 1945, Villemomble est une ville où l’on décape, où l’on ponce, où l’on rebouche. Les travaux révèlent parfois ce que des années de vie avaient dissimulé : en ôtant une plinthe, l’artisan découvre un alignement de points noirs. Le chantier s’arrête, et chacun se demande par quoi continuer.',
          'L’ordre à suivre est simple. **On traite d’abord, on rebouche ensuite, on peint à la fin.** Arracher des lambris infestés disperserait les insectes dans la gaine d’escalier et dans la camionnette. Une couche d’enduit sur une fente occupée ne règle rien non plus : la colonie ressort dix centimètres plus loin. Attendez le contrôle du second passage avant de fermer les murs. Un traitement des punaises de lit réussi se vérifie à découvert, plinthes visibles.',
          'Le moment des travaux a pourtant un avantage. Les meubles sont déjà regroupés, les prises accessibles, les tapis roulés. Profitez-en pour supprimer des refuges : joint souple entre plinthe et parquet, papier peint recollé, trous de cheville bouchés. Demandez aussi aux artisans de ne pas entreposer leurs couvertures de protection sur un lit. Une maison ancienne garde ses irrégularités, et c’est heureux ; l’idée n’est pas de la rendre lisse, seulement de fermer les fentes qui bordent l’oreiller. Gardez enfin quelques photos des murs ouverts : elles montreront plus tard où passent les vides, les conduits et les anciennes portes condamnées.',
        ],
      },
      {
        t: 'Garder les petits-enfants : la chambre du mercredi',
        paras: [
          'Une maison de cinq pièces ou plus, un parc à deux rues, des parents qui travaillent : tout désigne les grands-parents. Le lit pliant est installé en septembre et n’est plus replié jusqu’en juillet. Il accueille un enfant, puis son frère, puis une copine. Les doudous changent, la couverture reste.',
          'Choisissez pour cette pièce un mobilier facile à surveiller. Un lit en métal peint, sans tissu ni capitonnage, se contrôle en deux minutes. Une housse de matelas claire et une couette lavable à 60 °C complètent l’équipement. Gardez aussi une lampe de poche dans le tiroir : le contrôle se fait plus facilement quand l’outil est là. **Évitez les sommiers rembourrés récupérés dans la famille** et les coffres à jouets glissés sous le couchage, qui servent de relais entre le sol et la literie.',
          'Quand les parents annoncent un cas chez eux, ne suspendez pas les visites, adaptez-les. L’enfant arrive avec un change propre dans un sac fermé, ses vêtements passent à la machine, ses chaussures restent dans l’entrée. Et si c’est vous qui trouvez une punaise, dites-le aux parents le soir même. Deux maisons averties réagissent ensemble ; deux maisons qui se ménagent mutuellement se contaminent l’une après l’autre. Personne n’est en faute, pas même la copine. Pour les vacances, quand la maison se remplit d’un coup, numérotez les couchages et notez qui dort où : si un doute survient en août, vous saurez en septembre quel lit regarder en premier.',
        ],
      },
      {
        t: 'Le chat, le chien et le panier : qui pique qui ?',
        paras: [
          'Quand un animal vit dans la maison, le premier réflexe est de l’accuser. Des boutons aux chevilles, un chat qui se gratte : la piste des puces est sérieuse. La punaise de lit laisse un autre tableau, avec des marques sur les bras ou le cou, au réveil, et des taches près du matelas. Les deux peuvent même coexister, ce qui n’arrange rien.',
          'Une punaise ne vit pas dans le pelage. Elle ne s’accroche pas à l’animal comme le ferait une puce, mais elle peut se loger **dans les coutures de son panier**, surtout s’il se trouve au pied du lit. Lavez le coussin à 60 °C, inspectez l’osier ou la caisse, et installez-le quelque temps dans une autre partie de la chambre, pas dans une nouvelle pièce.',
          'N’appliquez jamais sur votre compagnon un produit prévu pour un matelas, et demandez conseil au vétérinaire pour tout traitement de l’animal. Lors de notre visite, prévenez-nous de sa présence, aquarium et cage compris. La neige carbonique et la vapeur sèche ne laissent pas de produit au sol, mais le bruit de l’appareil peut l’effrayer. Prévoyez une promenade ou un voisin complaisant pour quelques heures. Notre comparatif [puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) vous aidera à y voir clair avant d’appeler.',
        ],
      },
      {
        t: 'Livres, disques, tableaux : la chambre des collectionneurs',
        paras: [
          'Dans une maison habitée depuis longtemps, les livres gagnent la chambre. Une bibliothèque contre le lit, une pile sur le parquet, trois cadres au-dessus de l’oreiller. Le papier n’intéresse pas la punaise, qui ne s’en nourrit pas. L’espace entre deux reliures, lui, est exactement à sa taille.',
          'N’emportez pas les volumes à la cave et ne les passez pas au four, comme on le lit parfois : le papier jaunit, les colles fondent, le feu menace. Commencez par **les livres situés à moins d’un mètre du lit**. Feuilletez le dos, l’intérieur de la couverture, la tranche. Une tache noire ronde sur la garde mérite attention. Un ouvrage isolé et sain peut simplement attendre dans une boîte fermée, étiquetée, hors du passage.',
          'Pour les pièces suspectes de petite taille, le congélateur convient : −20 °C, 72 heures au moins, dans un sac étanche que l’on laisse revenir à température avant ouverture. Pour les cadres, dévissez le fond et regardez les angles. Le technicien décidera du reste sur place, car la vapeur ne s’emploie pas sur une aquarelle. Il peut aussi déplacer lui-même une pile après l’avoir examinée, ce qui vous évite de la porter d’une chambre à l’autre. Dites-nous à l’avance si la chambre contient des objets fragiles ou de valeur ; la neige carbonique n’est dirigée que là où elle ne peut rien abîmer.',
        ],
      },
      {
        t: 'Entre deux locataires : 1 054 logements vides, une vérification à prendre au sérieux',
        paras: [
          'Le nombre de logements vacants est passé de 798 à 1 054 entre 2017 et 2023. Pour un propriétaire bailleur, l’appartement vide est synonyme de peinture et de ménage. On oublie d’y chercher un insecte, puisqu’il n’y a plus personne à piquer. Il peut pourtant attendre plusieurs mois dans un placard ou sous une lame.',
          'Prenez vingt minutes le jour de l’état des lieux, avant de rendre le dépôt de garantie. Éclairez la chambre plinthe après plinthe, ouvrez les placards, regardez derrière les radiateurs. **Demandez au locataire sortant s’il a eu un souci**, sans menace : une réponse sincère vous coûtera moins cher qu’un silence. S’il laisse un lit, ne l’incluez pas dans l’annonce sans l’avoir fait contrôler.',
          'La loi du 6 juillet 1989 vous oblige à remettre un logement exempt de nuisibles. Une inspection avant la nouvelle signature protège donc les deux parties. Si des traces apparaissent, le traitement des punaises de lit est plus simple dans des pièces nues ; il demande toujours deux visites, à dix ou quinze jours d’intervalle. Comptez ce délai dans la date d’entrée. L’attestation remise ensuite trouve sa place dans le dossier du bail, à côté des diagnostics. Les règles de prise en charge sont résumées dans [qui paie le traitement ?](/blog/nuisibles-location-copropriete-qui-paie)',
        ],
      },
      {
        t: 'Six appartements, un syndic bénévole : s’organiser à l’échelle d’un escalier',
        paras: [
          'Imaginons une ancienne maison de ville découpée en six lots, près de l’Orangerie. Pas de gardien, pas de cabinet, un copropriétaire dévoué qui tient les comptes sur un cahier. Quand le deuxième étage signale des piqûres, il se retrouve à la fois messager, médiateur et enquêteur.',
          'Donnez-lui un cadre. Un message identique à tous, le même jour : ce qui a été trouvé, sans préciser chez qui, ce qu’il faut regarder, la date de la visite. **Une réponse demandée à chacun, même négative.** Les bailleurs qui n’habitent pas sur place préviennent leur locataire et transmettent un numéro. Le tableau des réponses tient sur une demi-page et montre tout de suite le lot qui manque.',
          'Dans ces bâtiments, l’escalier de bois et les tuyaux apparents relient les étages mieux que n’importe quel couloir. Le technicien contrôle les marches, les paillassons épais et le placard des compteurs. Chaque lot infesté reçoit son propre devis ; les parties communes font l’objet d’une ligne séparée, plus facile à répartir. Réunissez les accords avant la première date, sans quoi un appartement oublié obligera à tout reprogrammer. Au bout du compte, un petit immeuble bien coordonné va plus vite qu’une grande résidence. Le dévoué copropriétaire, lui, peut refermer son cahier : l’attestation remplace trois pages de notes et sert de référence si la question revient à l’assemblée suivante.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De la première photo à la garantie : un traitement des punaises de lit à Villemomble',
    intro: 'Prenons une situation type : une maison ancienne près de l’église Saint-Louis, un couple de retraités, un petit-fils le mercredi, une chambre atteinte au premier étage.',
    etapes: [
      { t: 'Le constat', x: 'Une peau vide sur le drap du lit pliant. Vous la gardez dans une enveloppe, vous la photographiez, et vous nous appelez au 07 68 07 72 19.' },
      { t: 'L’échange', x: 'Nous parlons des matériaux, du nombre de lits, des travaux en cours. Le devis gratuit suit, avec la somme exacte et la méthode envisagée.' },
      { t: 'La mise en ordre', x: 'Vous lavez, vous fermez les sacs, vous dégagez les plinthes. Les parents de l’enfant contrôlent son lit de leur côté pendant ce temps.' },
      { t: 'Le premier passage', x: 'Le technicien commence par la chambre signalée, puis visite l’étage, l’escalier et le salon. Froid sur les couchages, vapeur dans les boiseries.' },
      { t: 'Le second passage', x: 'Au bout de dix à quinze jours, on inspecte à nouveau. Les éclosions tardives sont traitées et les joints peuvent enfin être rebouchés.' },
      { t: 'Le suivi', x: 'L’enfant retrouve son mercredi. Une attestation rappelle les pièces et les dates ; en cas de retour dans l’une d’elles pendant l’année, nous revenons.' },
    ],
  },
  choisir: {
    titre: 'Quelle société contre les punaises de lit à Villemomble ? Six vérifications simples',
    intro: 'Pas besoin d’être spécialiste pour juger une entreprise. Il suffit de lui poser des questions auxquelles elle ne peut pas répondre par un slogan.',
    criteres: [
      { t: 'Que ferez-vous du parquet ?', x: 'Dans une maison ancienne, une société de désinsectisation doit parler de joints, de chaleur et de rythme de travail, pas seulement de pulvérisation.' },
      { t: 'Combien cela coûte-t-il, tout compris ?', x: 'Nos interventions commencent à **290 € TTC** pour un studio ou un T1. Au-delà, vous recevez un devis gratuit avant que nous prenions la route.' },
      { t: 'Quand revenez-vous ?', x: 'La bonne réponse comporte un délai : dix à quinze jours, le temps que les œufs éclosent. Nos deux passages sont compris dans la somme annoncée.' },
      { t: 'Qui viendra chez moi ?', x: 'Demandez le nom et le **Certibiocide** du technicien. Un exterminateur formé vous dira aussi ce que vous ne devez pas faire vous-même.' },
      { t: 'Que couvre la garantie ?', x: 'Durée, pièces, conditions de préparation : lisez avant de signer. La nôtre dure un an et porte sur les pièces traitées.' },
      { t: 'Que me laisserez-vous ?', x: 'Une attestation datée et des consignes écrites. Sans elles, difficile de convaincre un copropriétaire, un locataire ou un futur acheteur.' },
    ],
  },
  faq: [
    { q: 'Mon chat peut-il ramener des punaises de lit à la maison ?', a: 'C’est peu probable. La punaise ne vit pas sur les animaux et ne s’accroche pas à leur pelage comme une puce. Elle arrive plutôt avec une valise, un meuble ou du linge. Contrôlez malgré tout le panier s’il touche votre lit, lavez son coussin à 60 °C et demandez à un vétérinaire d’écarter les puces.' },
    { q: 'Dois-je jeter les livres rangés près du lit ?', a: 'Non. Examinez le dos, les gardes et la tranche des volumes les plus proches du couchage. Ceux qui ne portent aucune trace peuvent rester dans une boîte fermée jusqu’au contrôle final. Un livre suspect passe 72 heures au moins dans un congélateur à −20 °C, sous sac étanche. Ne les chauffez jamais au four.' },
    { q: 'Peut-on repeindre une chambre infestée pour tuer les punaises ?', a: 'Non, la peinture ne les élimine pas et peut enfermer une partie de la colonie dans le mur. Faites traiter la pièce, attendez le second passage et le contrôle, puis rebouchez et repeignez. Vous supprimerez ainsi des cachettes au bon moment, sans gêner l’inspection ni abîmer un travail neuf.' },
    { q: 'Mon petit-fils dort chez nous le mercredi : doit-il cesser de venir ?', a: 'Pas forcément. Prévenez ses parents, organisez sa venue sans nuit sur place jusqu’au second passage et gardez ses affaires dans l’entrée. S’il doit dormir, préparez un change propre et lavez ses vêtements à 60 °C au retour. Évitez surtout de l’installer sur le canapé du salon, qui deviendrait un nouveau couchage à surveiller.' },
    { q: 'Que faire en urgence au milieu de la nuit ?', a: 'Capturez l’insecte, photographiez-le, roulez les draps dans un sac fermé et restez dans votre chambre. N’utilisez pas de bombe et ne sortez pas le matelas. Au matin, contrôlez les autres lits, puis envoyez-nous les images. Ces quelques gestes gardent l’infestation dans une seule pièce et facilitent l’intervention.' },
    { q: 'Comment reconnaître une ancienne infestation dans une maison à vendre ?', a: 'Des taches noires derrière les plinthes, des mues sèches dans les rainures ou des housses intégrales sur chaque lit peuvent l’indiquer. Aucun de ces signes ne prouve qu’elle soit encore active. Demandez l’attestation du traitement et sa date. En cas de doute sérieux, faites inspecter les chambres avant d’y installer votre literie.' },
  ],
}
export default plus
