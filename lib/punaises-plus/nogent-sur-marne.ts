import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94052',
  signes: {
    titre: 'Punaises de lit à Nogent-sur-Marne : que regarder, du sommier à la penderie sur mesure',
    intro: 'Tirez les rideaux, posez le téléphone à plat contre le meuble et laissez la lumière raser le bois : les reliefs apparaissent, les intrus aussi. Six images pour comparer ce que vous voyez dans un logement nogentais.',
    items: [
      'Brune avant le repas, rouge sombre et gonflée après. Dans une chambre à **placards intégrés**, elle aime le jeu de quelques millimètres entre le caisson et le mur.',
      'De 1,5 à 4,5 mm selon l’âge, couleur de paille claire. On les trouve dans le pli du passepoil, à hauteur d’épaule, avant de les voir ailleurs.',
      'Un millimètre, la forme d’un grain de riz miniature. Retournez les **tiroirs de lit** : le fond en contreplaqué, jamais verni, leur sert de support.',
      'Elles ressemblent à des coups de feutre fin. Dans une copropriété du plateau, contrôlez la face arrière de la tête de lit, puis le haut de la plinthe juste dessous.',
      'Des boutons en ligne ou en petit groupe sur une zone découverte. Notez la date et le lit où vous avez dormi, surtout si vous revenez de quelques jours ailleurs.',
      'Taches, coques vides et insectes serrés les uns contre les autres : voilà le cœur de la colonie. Refermez doucement, ne vaporisez rien et prenez **deux photos**, une de près et une de loin.',
    ],
  },
  chiffres: {
    titre: 'Se loger à Nogent-sur-Marne : neuf données publiques à lire avant de traiter des punaises de lit',
    intro: 'Avant de parler de traitement des punaises de lit, parlons des lieux. Une ville de propriétaires installés, de retraités actifs et de logements qui changent de mains : le recensement dessine un public qui vend, loue, voyage et reçoit. Voici ce que nous en retenons.',
    lignes: [
      { i: 'Propriétaires occupants', v: '8 379, soit 54,5 %', x: 'Plus d’un ménage sur deux décide lui-même. Un accord donné le lundi peut lancer la préparation dès le mardi.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '15,7 ans', x: 'En quinze ans, on ajoute une bibliothèque, un lit coffre, un dressing : chaque meuble fixé est une paroi de plus à contrôler.' },
      { i: 'Habitants de 65 à 79 ans', v: '4 290, soit 13,2 %', x: 'Ils étaient 3 169 en 2012. Un âge où l’on part hors saison, à l’hôtel ou en croisière, et où la valise ressort plusieurs fois par an.' },
      { i: 'Logements vacants', v: '1 725', x: 'Entre deux occupants, personne n’est piqué, donc personne ne signale rien. La remise des clés est le bon moment pour vérifier.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '622, contre 256 en 2012', x: 'Un lit utilisé dix nuits par an échappe au regard hebdomadaire. Il demande un contrôle à chaque retour, avant même de refaire le lit.' },
      { i: 'Appartements', v: '15 305, soit 86,4 %', x: 'Avant la visite, repérez les murs partagés avec une chambre voisine : ce sont eux que le technicien examine en premier.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '4 054, soit 26,7 %', x: 'La période la plus représentée. Les tuyaux de chauffage y traversent les dalles dans des fourreaux qu’il faut penser à éclairer.' },
      { i: 'Hôtels et chambres', v: '3 hôtels, 227 chambres', x: 'S’y ajoute une résidence de tourisme de 84 lits. Pour ces adresses, une chambre se contrôle au rythme des départs, avec une fiche signée par la personne qui l’a vue.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 366, soit 15,4 %', x: 'De la place pour isoler une pièce, mais aussi pour laisser une colonie passer inaperçue au fond du couloir. Faites le tour complet, une fois par trimestre.' },
    ],
    note: 'Données Insee : recensement de 2023 pour l’habitat, 1er janvier 2026 pour l’hôtellerie. Elles parlent de murs, d’âges et de baux, jamais d’insectes. Les études nationales sur les punaises de lit sont rassemblées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Nogent-sur-Marne : six décors, six façons de conduire le traitement',
    intro: 'Un lit sur pieds dans une pièce vide et un lit pris dans un meuble sur mesure n’ont rien de commun. Voici comment nous adaptons l’outil au décor.',
    lignes: [
      { l: 'Chambre avec lit pont ou dressing fixé', risque: 'Dos des caissons, rails coulissants, socle', methode: 'Dépose des panneaux accessibles, **vapeur** dans les joints, insecticide ciblé derrière', preparer: 'Vider les étages qui touchent le lit, laisser les portes ouvertes' },
      { l: 'Studio meublé de Beauté-Baltard', risque: 'Clic-clac, voilage, pied de la table basse', methode: '**Cryogénie** sur l’assise, puis vapeur au sol', preparer: 'Déplier le couchage et ôter tous les coussins' },
      { l: 'Appartement familial des Maréchaux', risque: 'Deux chambres mitoyennes et la porte qui les relie', methode: 'Même séance pour les deux pièces, sans décalage', preparer: 'Indiquer où dort chacun et depuis quand' },
      { l: 'Maison de bourg à Nogent Village', risque: 'Marches de bois, palier, chambre basse de plafond', methode: 'Contrôle du haut vers le bas, froid et vapeur', preparer: 'Dégager la cage d’escalier et ses tapis' },
      { l: 'Logement loué, vide entre deux baux', risque: 'Plinthes, prises, placards, vieux rideaux', methode: 'Inspection à nu, protocole **mixte** si un foyer existe', preparer: 'Garder électricité et eau en service' },
      { l: 'Chambre où l’on range la literie du bateau', risque: 'Duvets, taies et coussins revenus du port', methode: 'Contrôle du lit et du placard, froid sur la literie', preparer: 'Laisser les sacs fermés jusqu’à la visite' },
    ],
    fin: 'Le premier prix est de 290 € TTC pour un studio ou un T1, avec deux passages compris. Pour les autres surfaces, trois photos suffisent à établir un devis gratuit ; la page [tarifs punaises de lit](/tarifs/punaises-de-lit) explique ce qui le fait bouger.',
  },
  guide: {
    titre: 'Nogent-sur-Marne au quotidien : sept moments où l’on croise la route des punaises de lit',
    intro: 'Vendre, mettre en location, larguer les amarres, partir en croisière, ouvrir sa porte à une aide-ménagère : la vie nogentaise a ses propres occasions. Pour chacune, ce qui compte vraiment.',
    blocs: [
      {
        t: 'Au port : une couchette est un lit comme un autre',
        paras: [
          'Avec ses 170 emplacements, le port de plaisance abrite aussi des nuits. On dort à bord un week-end, on prête la cabine à un cousin, on remonte ensuite le duvet à l’appartement. La punaise de lit ne craint ni le clapot ni l’étroitesse. Ce qu’elle demande, c’est un dormeur régulier et une fente sèche, et un bateau en offre une bonne dizaine autour de chaque couchette.',
          'Le trajet le plus probable va de la maison vers le bord, dans un sac de couchage ou une taie. Tenez donc **deux jeux de literie distincts**. Celui du bateau reste au bateau, passe à la laverie à 60 °C en fin de saison et voyage dans un sac fermé. Dévissez une fois l’an le fond d’un équipet et passez une lampe derrière la mousse de tête. Les rideaux de hublot et les filets de rangement, toujours en tissu, méritent le même coup d’œil au printemps, avant la première nuit.',
          'Un doute à bord ? N’embarquez pas un fumigène dans un volume aussi réduit. Envoyez-nous une image du coussin et du coin suspect. Nous vous dirons s’il s’agit bien d’une punaise, et s’il faut prévoir un traitement des punaises de lit dans votre chambre à terre, qui reste la première adresse à contrôler. Prévenez aussi l’ami à qui vous avez prêté la cabine le mois précédent : son duvet a suivi le même chemin que le vôtre.',
        ],
      },
      {
        t: 'Vous vendez votre appartement : transformer un souci en dossier propre',
        paras: [
          'Les visites commencent samedi et vous venez de trouver une tache suspecte. Le réflexe est de ranger, d’aérer et de se taire. C’est un mauvais calcul : l’acheteur découvrira le problème dès la première semaine, et la discussion se fera alors par courriers. Un traitement achevé, avec ses dates et son attestation, se défend très bien autour d’une table.',
          'Organisez les choses dans l’ordre. Suspendez les visites le temps du protocole, soit deux rendez-vous séparés de dix à quinze jours. Demandez à l’agence d’éviter que les visiteurs posent leur manteau sur le lit. Rangez le compte rendu avec les diagnostics, et parlez-en à votre notaire, qui vous dira comment le mentionner. Un acquéreur prudent appréciera d’ailleurs de lire, noir sur blanc, quelles pièces ont été vues et à quelles dates.',
          'Si vous déménagez dans la foulée, réservez le camion **après** le second passage. Vos meubles partiront contrôlés, et votre nouvelle adresse commencera sur de bonnes bases. Un canapé fatigué que vous comptiez abandonner aux acheteurs ? Discutez-en franchement : un meuble laissé sur place sans être annoncé devient toujours un sujet.',
        ],
      },
      {
        t: 'Bailleur privé : votre locataire vous écrit à vingt-deux heures',
        paras: [
          'Le message est bref, la photo floue. Votre première réponse fixe le ton des semaines suivantes. Remerciez, demandez une image nette de l’insecte, la date des premières piqûres et le nombre de couchages. N’ouvrez pas le débat sur l’origine : à ce stade, personne ne peut la prouver, et chaque semaine passée à argumenter laisse à la colonie le temps de pondre.',
          'Sur le fond, la règle est connue. La loi du 6 juillet 1989 (article 6) vous oblige à louer un logement exempt de nuisibles. Prenez la main : commandez le traitement des punaises de lit, choisissez une date avec l’occupant, transmettez-lui la liste de préparation. Proposez une aide concrète pour les gros volumes de linge : c’est un geste modeste, qui évite de reporter la visite. S’il travaille en journée, le samedi ou le début de soirée conviennent, sans supplément chez nous.',
          'Conservez ensuite trois pièces dans un même dossier : le signalement, le devis accepté, l’attestation. Elles vous serviront au prochain changement d’occupant et face au syndic. Les questions de répartition sont détaillées dans [qui paie quoi en location](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Le meuble sur mesure : beau, pratique, et fermé à double tour',
        paras: [
          'Dressing toute hauteur, lit encadré de colonnes, estrade à tiroirs : ces aménagements rendent service dans un appartement où chaque mètre compte. Ils créent aussi un **volume mort**, cet espace de deux ou trois centimètres entre le panneau et la maçonnerie, que personne n’a revu depuis le jour de la pose.',
          'Vous n’avez pas à tout démonter vous-même. Cherchez plutôt les indices qui sortent : un liseré sombre au bas du caisson, une peau vide sur le rail, un point noir près d’un cache-vis. Glissez une feuille blanche sous le socle et tapotez le panneau : ce qui tombe dessus se photographie facilement. Retrouvez si possible la facture ou le plan du menuisier. Savoir quel panneau est vissé et lequel est collé nous évite de forcer.',
          'Le jour venu, le technicien ouvre ce qui peut l’être, travaille à la vapeur dans les joints et réserve l’insecticide aux creux inaccessibles, là où nul ne pose la main. Vous projetez un nouveau dressing ? Demandez une plinthe amovible et un fond démontable. Cela coûte une demi-heure à l’artisan et change tout le jour où il faut regarder derrière.',
        ],
      },
      {
        t: 'Partir hors saison : la valise du retraité voyageur',
        paras: [
          'Octobre en Andalousie, février en cure, mai sur un fleuve : quand on dispose de son temps, on dort dans dix lits différents en une année. Le risque ne tient ni à l’âge ni au standing de l’établissement. Il tient au nombre de literies essayées et à l’endroit où l’on ouvre son bagage. Un cinq étoiles n’a pas de barrière invisible, et une cabine de croisière change d’occupant chaque semaine.',
          'Adoptez une routine de trois gestes, toujours les mêmes. À l’arrivée, la valise attend dans la salle d’eau pendant que vous soulevez un angle du drap. Pendant le séjour, elle reste **fermée**, sur un support dur. Au retour, elle passe la nuit sur le balcon ou dans la baignoire, et son contenu va directement au lavage. Pour les vêtements fragiles, voyez [comment traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
          'Entre deux départs, évitez de la glisser sous le lit : c’est l’endroit exact où un insecte rapporté trouve le plus vite son repas. Le haut d’un placard d’entrée fait un meilleur rangement. Et si l’hôtel vous a laissé des boutons, signalez-le-lui avant de partir ; [ce qu’il faut faire à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) tient en quelques lignes.',
        ],
      },
      {
        t: 'Quelqu’un travaille chez vous : organiser la confiance',
        paras: [
          'Aide-ménagère, garde d’enfant, infirmier à domicile : ces personnes passent d’un foyer à l’autre dans la même journée. Elles ne dorment pas chez vous, ce qui limite l’exposition. Reste le sac posé sur la banquette, la blouse roulée en boule, l’aspirateur que l’on prête d’un appartement au suivant.',
          'Si votre logement est touché, dites-le-leur **avant** la prochaine visite. Prévoyez une patère et un bac en plastique à l’entrée, demandez que la chambre concernée soit laissée telle quelle, et videz le sac de l’aspirateur dans un sachet noué. La personne pourra choisir de laver sa tenue en rentrant. Se taire l’exposerait, elle et ses autres employeurs, et vous priverait de son aide au pire moment.',
          'Le signalement peut aussi venir d’elle. Celle qui change les draps voit ce que l’occupant ne regarde plus. Prenez sa remarque au sérieux, même si aucun membre de la famille ne se gratte, et demandez-lui de vous montrer l’endroit. Une photo prise ce jour-là nous fera gagner du temps.',
        ],
      },
      {
        t: 'Le fauteuil du soir : quand la chambre n’est pas le premier foyer',
        paras: [
          'On s’assoupit devant un film, on finit la nuit dans le canapé, on y fait la sieste le dimanche. Pour une punaise, un dormeur est un dormeur, quel que soit le meuble. Des piqûres sur les avant-bras et la nuque, alors que le matelas paraît impeccable, doivent vous conduire au salon.',
          'Retournez l’assise. Sous un fauteuil, une toile noire agrafée ferme le châssis : c’est là que se trouvent les premières traces, avec les roulettes et la poche où glisse la télécommande. Sur un canapé en cuir, regardez les coutures et le velcro des coussins, car la surface lisse ne garde rien. Le mécanisme d’un modèle relax, avec ses ressorts et ses câbles, demande une lampe et un peu de patience. Notre article sur [les punaises dans le canapé](/blog/punaises-de-lit-canape) montre où chercher.',
          'Ne condamnez pas le meuble pour autant. L’assise et le dossier se traitent sur place par le froid, et le plaid ou les housses vont en machine. Pensez à nous signaler vos **habitudes de sieste** quand vous demandez le devis : ce détail vaut une demi-heure de recherche.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Trois pièces, une vente en vue et des punaises de lit à Nogent-sur-Marne : un exemple de planning',
    intro: 'Situation type : un couple de copropriétaires, second étage, une chambre principale équipée d’un dressing et un bureau avec convertible. L’appartement doit être mis en vente au printemps.',
    etapes: [
      { t: 'Lever le doute', x: 'Une photo du liseré noir sous la tête de lit arrive sur WhatsApp. Nous répondons par une identification et demandons une vue du dressing.' },
      { t: 'Fixer le prix', x: 'Le devis gratuit décrit les deux pièces, la dépose de panneaux et les deux visites. Il est accepté avant tout déplacement.' },
      { t: 'Préparer sans vider', x: 'Le linge part en machine, les étagères proches du lit sont dégagées. Le reste du dressing demeure en place, portes ouvertes. L’agence est prévenue : aucune visite pendant trois semaines.' },
      { t: 'Première séance', x: 'Le matelas et le convertible reçoivent la neige carbonique, les rails et les plinthes la vapeur. Derrière les caissons, un insecticide est posé dans les fentes.' },
      { t: 'Deuxième séance', x: 'Dix à quinze jours plus tard, le technicien rouvre les mêmes panneaux et recherche les larves apparues depuis.' },
      { t: 'Clore le dossier', x: 'L’attestation est classée avec les papiers de la vente. La garantie d’un an commence, et les photos de l’annonce peuvent être prises.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise contre les punaises de lit à Nogent-sur-Marne ? Lisez le devis avant la signature',
    intro: 'Un bon devis se comprend sans dictionnaire. Posez-le à côté de cette liste et cochez : si une ligne manque, demandez-la, à nous comme à n’importe quelle société de désinsectisation.',
    criteres: [
      { t: 'Les pièces y sont nommées', x: 'Chambre, bureau, salon : un devis qui parle seulement de mètres carrés ne dit pas ce qui sera inspecté. Vérifiez que le canapé du salon y apparaît, si quelqu’un y dort.' },
      { t: 'La somme est définitive', x: 'Taxes, déplacement et retour doivent figurer dans le total. Le traitement des punaises de lit d’un studio ou d’un T1 démarre chez nous à **290 € TTC**, dimanche compris.' },
      { t: 'L’outil est précisé', x: 'Neige carbonique, vapeur sèche, insecticide : le document indique lequel sert à quoi, et pourquoi il convient à votre mobilier.' },
      { t: 'Le Certibiocide est joint', x: 'Un exterminateur habilité fournit son certificat sur simple demande. Photographiez-le, il a sa place dans vos papiers. Il est attaché à une personne, pas à un logo sur une camionnette.' },
      { t: 'La seconde date existe', x: 'Le rendez-vous de contrôle se fixe en même temps que le premier, dix à quinze jours plus loin, sans ligne supplémentaire.' },
      { t: 'La garantie dit ce qu’elle couvre', x: 'Une durée, les pièces traitées, la marche à suivre en cas de retour. La nôtre dure un an et tient sur une page. Lisez-la avant de signer, pas le jour où vous en avez besoin.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles s’installer sur un bateau ?', a: 'Oui, si quelqu’un y dort. Les coussins de couchette, les coffres et les panneaux de bois leur offrent des abris secs. Elles y montent dans un sac de couchage ou un oreiller venu de la maison. Gardez une literie réservée au bord, lavez-la à 60 °C, et faites contrôler aussi votre chambre à terre si vous trouvez des traces.' },
    { q: 'Puis-je vendre un appartement qui a eu des punaises de lit à Nogent ?', a: 'Oui, et mieux vaut le faire avec un traitement terminé et documenté. Conservez le devis, les deux dates de passage et l’attestation, puis demandez à votre notaire comment les joindre au dossier. Un acheteur informé pose deux questions ; un acheteur qui découvre le problème seul en pose vingt.' },
    { q: 'Faut-il démonter un dressing pour traiter des punaises de lit ?', a: 'Pas entièrement. Les panneaux vissés et les plinthes amovibles sont ouverts quand c’est possible, et les joints reçoivent de la vapeur sèche. Derrière un caisson collé au mur, une application d’insecticide dans la fente prend le relais. Envoyez des photos du meuble dès le premier message pour que le temps nécessaire soit prévu.' },
    { q: 'Mon aide-ménagère peut-elle transporter des punaises chez moi ?', a: 'C’est possible mais limité, car elle ne dort pas sur place. Le contact se fait par un sac, une blouse ou un aspirateur partagé. Une patère à l’entrée, un bac pour ses affaires et votre propre matériel de ménage réduisent l’exposition. Et si votre logement est touché, prévenez-la la première : c’est elle qui circule.' },
    { q: 'Pourquoi suis-je piqué au salon et pas dans mon lit ?', a: 'Parce que vous y passez du temps immobile. La punaise s’installe près de l’endroit où quelqu’un dort ou somnole, fauteuil compris. Examinez la toile sous l’assise, les coutures des coussins et l’arrière du dossier. Si vous trouvez des points noirs, ne déplacez pas le meuble dans une autre pièce et envoyez-nous une photo.' },
    { q: 'Que faire en urgence si des punaises apparaissent la veille d’un état des lieux ?', a: 'Prévenez l’autre partie par écrit le soir même, photos à l’appui, et maintenez le rendez-vous en le consacrant au constat. Laissez les meubles suspects sur place et ne traitez rien vous-même. Appelez ensuite le 07 68 07 72 19 : nous répondons aussi le week-end, et un devis écrit donnera une base claire à la discussion entre bailleur et occupant.' },
  ],
}
export default plus
