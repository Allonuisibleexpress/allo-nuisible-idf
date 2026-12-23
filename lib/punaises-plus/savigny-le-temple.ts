import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77445',
  signes: {
    titre: 'Punaises de lit à Savigny-le-Temple : six choses à regarder, du lit superposé au placard',
    intro: 'Dans une ville de familles, la recherche se fait à plusieurs. Donnez une photo à chacun, une chambre à chacun, et retrouvez-vous dans le couloir dix minutes après.',
    items: [
      'De la taille d’une lentille verte, mais brune et plus plate : de 5 à 7 mm. Dans un pavillon de **Plessis-la-Forêt**, éclairez l’échelle du lit superposé, à l’endroit où elle s’accroche au montant.',
      'Elles ressemblent à l’adulte en miniature, en plus clair : de 1,5 à 4,5 mm. On les trouve dans l’ourlet du drap-housse et sous le tissu tendu du sommier.',
      'Des grains laiteux d’un millimètre, qui tiennent au bois comme une goutte de colle sèche. Ouvrez les portes des **placards intégrés** et regardez les rails.',
      'De petites auréoles brunes, posées en pointillé. Sur un mur peint en blanc, elles se voient mieux que sur un matelas à motifs : commencez par là.',
      'Un enfant les montre au petit-déjeuner, un adulte les remarque sous la douche. Avant d’accuser les moustiques, vérifiez qu’il y en a encore en cette saison.',
      'Quand tout se rassemble au même angle, bêtes, peaux et taches, vous tenez le centre de l’infestation. Prenez la photo de loin, puis de près, et laissez le lit monté.',
    ],
  },
  chiffres: {
    titre: 'Savigny-le-Temple en chiffres : une ville de familles face aux punaises de lit',
    intro: 'De grands logements, des enfants, peu de personnes seules et aucun hôtel. Le portrait que dresse l’Insee ne ressemble pas à celui d’un centre-ville, et la recherche de l’insecte non plus.',
    lignes: [
      { i: 'Couples avec enfants', v: '4 368, soit 40,5 % des ménages', x: 'Le profil le plus répandu ici. Une infestation se vit donc à trois, quatre ou cinq dormeurs, avec des réactions de peau différentes.' },
      { i: 'Moins de 15 ans', v: '7 468 habitants, soit 24,0 %', x: 'Près d’un habitant sur quatre. Chaque enfant ajoute un lit, un sac d’école et des invitations.' },
      { i: 'Logements de cinq pièces ou plus', v: '3 924, soit 36,4 %', x: 'Le devis part du nombre de chambres atteintes, pas de la surface totale de la maison.' },
      { i: 'Taille moyenne des résidences principales', v: '4,0 pièces', x: 'Assez grand pour qu’une chambre infestée passe inaperçue des autres pendant quelque temps.' },
      { i: 'Construction entre 1971 et 1990', v: '5 093, soit 48,6 %', x: 'Presque une résidence sur deux appartient à la première vague de la ville nouvelle, avec ses cloisons et ses rangements d’origine.' },
      { i: 'Logements HLM loués vides', v: '2 630, soit 24,4 %', x: 'Un ménage sur quatre, ou presque, passe par un bailleur social pour organiser le traitement et la visite des voisins.' },
      { i: 'Personnes vivant seules', v: '2 654, soit 24,6 % des ménages', x: 'Elles étaient 1 851 en 2012. Un appel à un proche aide à relire des indices que l’on n’ose plus regarder.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'La ville ne reçoit pas de voyageurs à l’hôtel : ce sont les habitants qui partent, et leurs valises qui reviennent.' },
      { i: 'Logements vacants', v: '384', x: 'Très peu de logements attendent un occupant. Le ménage de départ et l’état des lieux d’arrivée se suivent de près.' },
    ],
    note: 'Chiffres de l’Insee : recensement 2023, sauf les hôtels (1er janvier 2026). Ils servent à comprendre qui dort où, non à compter les foyers infestés. Nos références nationales sur l’insecte sont dans le [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Savigny-le-Temple : votre logement, votre protocole',
    intro: 'Une ville construite par quartiers entiers propose des plans qui se ressemblent. Ces six situations types couvrent les configurations les plus parlantes.',
    lignes: [
      { l: 'Pavillon familial de Plessis-la-Forêt', risque: 'Lits superposés, chambre du bébé, palier', methode: '**Froid** sur les couchages des enfants, vapeur sur les plinthes', preparer: 'Mettre les jouets de sol dans des bacs à couvercle' },
      { l: 'Appartement de Plessis-le-Roi, côté Miroir d’eau', risque: 'Chambres contiguës, gaine de l’entrée', methode: 'Protocole **mixte** si le foyer est ancien, voisins contrôlés', preparer: 'Relever les noms sur l’interphone, écrire au bailleur' },
      { l: 'Résidence de la Grange du Bois', risque: 'Placard mural partagé par deux lits', methode: 'Vapeur dans les rails, neige carbonique sur les matelas', preparer: 'Vider les 50 premiers centimètres du placard, au sol' },
      { l: 'Deux-pièces près de la gare du RER D', risque: 'Lit contre cloison, canapé, sac de travail', methode: 'Cryogénie dans les deux pièces', preparer: 'Dégager les abords du lit et du canapé' },
      { l: 'Maison de village du Bourg', risque: 'Poutres basses, volets intérieurs, parquet', methode: '**Vapeur sèche** dans les assemblages, sans démontage', preparer: 'Ôter les tapis, éclairer les coins sombres' },
      { l: 'Logement récent des Cités-Unies', risque: 'Meubles en kit, lit coffre, cartons gardés', methode: 'Contrôle complet, traitement limité à la chambre atteinte', preparer: 'Se débarrasser des cartons vides, pliés et fermés' },
    ],
    fin: 'Deux maisons identiques peuvent recevoir deux devis différents : l’une a trois lits touchés, l’autre un seul. C’est pourquoi nous demandons des photos avant d’annoncer un montant. Pour vous repérer, la page [prix des punaises de lit](/tarifs/punaises-de-lit) présente les critères.',
  },
  guide: {
    titre: 'Famille, voisins, meubles et voyages : le guide anti-punaises de lit de Savigny-le-Temple',
    intro: 'Le nom de la ville rappelle les Templiers, qui la possédèrent de 1149 à 1307. Eux aussi surveillaient les portes. Voici les vôtres, et la manière de les garder.',
    blocs: [
      {
        t: 'Trois enfants, trois lits : comment enquêter sans affoler la fratrie',
        paras: [
          'À Savigny, quatre ménages sur dix sont des couples avec enfants. Lorsque l’un d’eux se réveille avec des boutons, la question fuse au petit-déjeuner : « Et moi, j’en ai ? » Transformez l’inquiétude en jeu de piste. Les grands tiennent la lampe, les petits comptent les vis du lit, un parent regarde vraiment. Une page de cahier, trois colonnes, un prénom en haut de chacune : on y inscrit les boutons, le jour, l’endroit du corps.',
          'Commencez par celui qui est piqué, mais allez voir **tous** les couchages, y compris ceux des enfants qui n’ont rien. Une peau peut rester muette alors que le matelas est occupé. Dans des lits superposés, inspectez d’abord les jonctions du bas, puis remontez : rails, tasseaux, lattes, et enfin la barrière du haut, là où les autocollants se décollent.',
          'Ne séparez pas la fratrie en catastrophe. Installer le plus jeune sur un matelas dans votre chambre, c’est créer un couchage de plus à surveiller. Changez les draps, écartez le lit de la cloison, et gardez chacun à sa place jusqu’à la visite. Quand un nourrisson partage la pièce, dites-le au téléphone : sa chambre se traite sans insecticide, et notre article [punaises de lit et bébé](/blog/punaises-de-lit-bebe) répond aux questions les plus pressantes.',
        ],
      },
      {
        t: 'Vêtements donnés, poussettes prêtées : l’économie du quartier',
        paras: [
          'Entre parents de la même école, tout circule : le manteau devenu trop court, la poussette, le lit à barreaux, le sac de livres. Cette entraide fait partie du charme des Plessis et de la Grange du Bois. Elle peut continuer, à condition que chaque don fasse une **halte** avant d’entrer dans la chambre.',
          'Pour les habits, la halte est simple. Le sac reste noué jusqu’à la buanderie, son contenu passe directement à 60 °C, et le sac vide part à la poubelle, fermé. Ce qui ne supporte pas cette température, un bonnet en laine ou une peluche fragile, va au congélateur à −20 °C, pendant 72 heures au minimum. Notez la date sur une étiquette pour ne pas la perdre. Et si le congélateur est petit, faites deux fournées plutôt qu’une seule trop tassée.',
          'Le lit à barreaux et la poussette demandent des yeux. Retournez-les dehors, dépliez les housses, passez une lampe dans les tubes et sous les œillets. Les œufs, d’un millimètre, échappent à une inspection pressée ; prenez dix minutes. Et si vous êtes du côté de celui qui donne, soyez aussi clair que vous voudriez qu’on le soit avec vous : après une infestation, on attend la fin du traitement des punaises de lit avant de prêter quoi que ce soit. Personne ne vous en voudra d’avoir tardé à rendre un manteau, surtout quand vous en donnerez la raison.',
        ],
      },
      {
        t: 'Un grand week-end à la maison, dix personnes à coucher',
        paras: [
          'Un baptême, un anniversaire rond, une finale regardée à plusieurs : les grandes maisons de Sénart servent à cela. On sort les matelas gonflables, les duvets du placard, les coussins de la terrasse. Le dimanche soir, tout est replié à la hâte et rangé pour un an, avec ce qui s’y trouve. C’est l’un des scénarios les plus banals : aucun voyage lointain, aucun meuble récupéré, juste une fête réussie.',
          'Avant l’arrivée des invités, aérez et regardez chaque couchage d’appoint à la lumière. Prévoyez un endroit pour les sacs, **au sol dur et loin des lits** : l’entrée, la buanderie, un coin de carrelage. Rien n’oblige à l’expliquer. Une étiquette « bagages ici » amuse tout le monde et fait le travail. Pour les enfants, prévoyez leurs propres oreillers, marqués, qu’ils ne s’échangent pas d’une chambre à l’autre au fil des batailles.',
          'Après le départ, défaites les lits en roulant les draps sur eux-mêmes et enchaînez les lessives. Passez l’aspirateur sur les coutures du matelas gonflable, puis laissez-le ouvert une journée avant de le ranger. Si un cousin vous téléphone la semaine suivante pour vous parler de piqûres, ne cherchez pas qui a commencé. Regardez votre lit, demandez-lui de regarder le sien, et comparez les photos : la suite se décide là-dessus.',
        ],
      },
      {
        t: 'Acheter un pavillon de la ville nouvelle',
        paras: [
          'Les propriétaires savigniens occupent leur logement depuis 16,2 ans en moyenne. Le jour de la vente, les vendeurs laissent parfois un lit, une armoire « qui passe trop bien là », des rideaux sur mesure. On les accepte par gentillesse ou parce que le crédit serre le budget. Regardez-les pourtant avec les mêmes yeux que la chaudière : un meuble offert peut coûter plus cher qu’un meuble acheté. Si vous le refusez, demandez qu’il soit parti avant la remise des clés.',
          'À la seconde visite, demandez à voir les chambres **meubles écartés**. Ouvrez un placard intégré, levez la tête vers le rail supérieur, puis baissez-la vers l’angle du sol. Interrogez les occupants sans détour : y a-t-il eu des punaises, quand, et qui les a traitées ? Une attestation datée est une bonne nouvelle, elle prouve que quelqu’un s’en est occupé. Un vendeur qui la sort de lui-même vous épargne des doutes, et vous donne la date à partir de laquelle surveiller.',
          'Vous avez les clés, la maison est vide, vos cartons n’arrivent que samedi. C’est la meilleure fenêtre pour une inspection : tout est accessible, on entend même les lames du plancher. En cas de doute, une détection canine peut être demandée, sur devis. Et si vous repeignez, faites-le après ce contrôle, car une plinthe fraîchement mastiquée n’apprend plus rien à personne. L’article sur la [détection canine](/blog/detection-canine-punaises-de-lit) explique comment elle se déroule.',
        ],
      },
      {
        t: 'Stage, apprentissage, premier logement : l’équipement du jeune qui part',
        paras: [
          'La ville compte 4 800 habitants de 15 à 24 ans, et ses lycées en envoient une partie en stage loin de chez eux. On dort alors dans une chambre prêtée, un foyer, un logement partagé avec d’autres. L’Anses classe justement le logement partagé et la location parmi les **facteurs de risque**.',
          'Glissez dans la valise un petit nécessaire : deux grands sacs qui ferment, une lampe de poche, un drap clair. Le drap se place par-dessus la literie fournie ; s’il se tache de points sombres, le stagiaire le voit dès la première semaine. Les sacs séparent le linge propre du linge porté, et la valise reste dans le couloir ou sur une étagère métallique. Rien de tout cela n’alourdit le bagage, et le jeune garde la maîtrise de ses affaires.',
          'Convenez aussi d’une règle de retour. On prévient **avant** de rentrer, pas après avoir jeté son sac sur la couette. Tout passe par la machine, le sac est vérifié, et la chambre familiale reste nette. Un jeune qui sait à quoi ressemble l’insecte devient d’ailleurs un excellent observateur pour ses colocataires. Montrez-lui une photo et la page [comment savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit) avant le départ.',
        ],
      },
      {
        t: 'Dans une résidence autour du Miroir d’eau ou de l’étang de la Justice',
        paras: [
          'Les immeubles de la ville nouvelle sont à taille humaine : quelques étages, des halls clairs, des voisins que l’on croise à la boulangerie. C’est un avantage. Quand quelqu’un parle de piqûres, l’information fait le tour en deux jours, et l’on peut agir pendant que **le foyer est encore petit**.',
          'Désignez une personne qui tient la liste, une seule, pour éviter que cinq courriers partent en ordre dispersé. Elle note les appartements qui ont vu quelque chose, ceux qui n’ont rien vu et ceux qui n’ont pas répondu. Le bailleur ou le syndic reçoit cette liste avec les photos, et sait d’emblée combien de portes devront s’ouvrir. Les locataires d’un logement social vivent ici depuis 11,4 ans en moyenne : ils savent en général qui a emménagé, qui est parti, qui est absent.',
          'Le traitement des punaises de lit dans un appartement reste fragile si celui d’à côté est oublié. Nous préférons contrôler une porte de trop que revenir dans deux mois pour la même colonne. Pendant ce temps, laissez vos meubles dans les étages : la cave, le local à vélos et la benne de la résidence ne sont pas des zones d’attente. Un matelas abandonné en bas finit toujours par intéresser quelqu’un, et l’histoire recommence deux entrées plus loin. En cas d’**urgence**, par exemple une personne fragile à l’étage, dites-le dans le premier message.',
        ],
      },
      {
        t: 'Trois semaines d’août, maison fermée',
        paras: [
          'Les volets sont baissés, le voisin arrose les tomates, le chat est chez une amie. Au retour, la première nuit ramène des piqûres, et l’on croit avoir rapporté l’insecte de vacances. C’est possible. Il se peut aussi qu’il ait été là avant le départ, discret, et que votre retour l’ait **remis en appétit**. Une adulte supporte plusieurs mois sans repas ; trois semaines ne la découragent pas.',
          'Pour trancher, faites les choses dans l’ordre. La veille du départ, changez les draps et photographiez le drap-housse propre, tendu, dans chaque chambre. Au retour, avant de poser une valise, reprenez les mêmes photos. Un drap resté net et des bagages contrôlés dans l’entrée séparent clairement les deux pistes. Cela demande cinq minutes et répond à une question qui, sinon, tournera dans votre tête tout le mois de septembre.',
          'Pensez aussi à ceux qui ont eu les clés. Si vous avez prêté la maison à un neveu ou à des amis de passage, demandez dans quels lits ils ont dormi et refaites ces lits-là en premier. Rien d’indiscret : la question se pose comme on demande si le courrier a été relevé. En cas de doute, une image suffit pour que nous vous donnions notre avis.',
        ],
      },
      {
        t: 'Au sud de la départementale : les maisons du Bourg et leurs dépendances',
        paras: [
          'Passé la RD 346, le décor change. Une église, une ferme, une ancienne distillerie, des maisons aux murs épais et des champs. On y stocke plus qu’ailleurs, parce que la place ne manque pas : un matelas dans la grange, un canapé sous une bâche, le berceau de trois générations au fond du grenier.',
          'Ces objets ne sont pas suspects parce qu’ils sont vieux. Ils le deviennent quand ils ont servi récemment, ou quand ils viennent d’un logement touché. Avant de remonter un lit de la grange, posez-vous la question de son **dernier dormeur**. S’il date de l’été, une inspection s’impose. Démontez-le dehors, passez en revue chaque tenon, essuyez, puis faites-le entrer.',
          'À l’intérieur, les vieux escaliers et les planchers disjoints demandent de la patience. La vapeur sèche suit le bois sans le tremper et sans produit, ce qui rassure ceux qui ont de jeunes enfants ou des bêtes à la maison. Comptez en revanche un peu plus de temps que dans un pavillon récent, puisque chaque lame et chaque marche offre deux bords à parcourir. Une dernière chose : les insectes trouvés autour d’une fenêtre, l’automne, au bord des champs, sont rarement ceux que l’on redoute. Une image nette, et vous serez fixé.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Savigny-le-Temple : le parcours d’une famille qui traite ses punaises de lit, exemple type',
    intro: 'Imaginons un pavillon de cinq pièces, deux adultes, trois enfants, des traces dans la chambre des deux aînés. Voici comment se découpe le mois.',
    etapes: [
      { t: 'Lundi, on compare', x: 'Vos photos arrivent sur WhatsApp. Punaise, puce ou simple poussière : nous vous répondons, et nous demandons l’âge des enfants.' },
      { t: 'Mardi, on chiffre', x: 'Le devis gratuit mentionne la chambre à traiter, celles à contrôler, le second passage et la garantie. Vous le lisez à deux, tranquillement.' },
      { t: 'Avant la visite, on trie', x: 'Lessives à 60 °C, bacs à jouets fermés, lits tirés de vingt centimètres. Les enfants choisissent les doudous qui iront au congélateur en premier.' },
      { t: 'Première visite', x: 'Les lits superposés sont inspectés barre par barre, puis traités au froid. Les rails du placard et les plinthes reçoivent la vapeur. Le palier et le canapé du salon sont vérifiés.' },
      { t: 'Seconde visite', x: 'Dix à quinze jours plus tard, le technicien repasse sur les mêmes points. Les larves nées entre-temps n’ont pas eu le mois nécessaire pour devenir adultes.' },
      { t: 'Le reste de l’année', x: 'Une vérification du drap au moment de le changer, rien de plus. L’attestation est rangée, et la garantie d’un an reste active pour les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit : comment reconnaître une entreprise sérieuse à Savigny-le-Temple',
    intro: 'Un traitement des punaises de lit engage votre budget et l’intimité de toute la famille. Ces six points se vérifient avant la signature, avec une feuille et un stylo.',
    criteres: [
      { t: 'La question des enfants', x: 'On doit vous demander leur âge. La méthode change pour une chambre de nourrisson, où nous restons au froid et à la vapeur.' },
      { t: 'Le tarif sans surprise', x: 'Un studio ou un T1 est annoncé **dès 290 € TTC**. Pour un pavillon, le devis est gratuit et précède la visite.' },
      { t: 'Le chiffre deux', x: 'Une seule visite laisse filer les éclosions. Vérifiez que la seconde est datée et qu’elle ne vous sera pas facturée en supplément.' },
      { t: 'La carte du technicien', x: 'Le **Certibiocide** se demande à la porte, sans gêne. Un exterminateur qui le possède le sort de sa poche sans discuter.' },
      { t: 'La consigne écrite', x: 'Une bonne société de désinsectisation envoie une liste courte et claire. Si la préparation tient du déménagement, demandez pourquoi.' },
      { t: 'L’après', x: 'Qui rappeler en cas de doute, pendant combien de temps, pour quelles pièces ? Chez nous : le même numéro, un an, celles qui ont été traitées.' },
    ],
  },
  faq: [
    { q: 'Dois-je prévenir la nounou ou la crèche ?', a: 'Oui, avec un message simple. Indiquez que des punaises ont été trouvées chez vous, qu’un traitement est prévu, et proposez que le sac de change reste accroché loin des lits. L’enfant peut être accueilli normalement. Lavez son sac et ses vêtements à 60 °C la veille, et gardez un doudou différent pour chaque lieu.' },
    { q: 'Un matelas gonflable peut-il abriter des punaises de lit ?', a: 'Moins facilement qu’un sommier, car sa surface est lisse, mais ses coutures, sa valve et surtout son sac de rangement offrent des replis. Après avoir reçu quelqu’un, regardez-le à la lumière avant de le plier. S’il a servi dans une chambre touchée, signalez-le : il fait partie des couchages à contrôler.' },
    { q: 'Combien de chambres faut-il traiter dans une maison de cinq pièces ?', a: 'Celles où l’insecte est présent, ni plus ni moins. Toutes sont inspectées, puis le devis distingue les pièces à traiter et celles à surveiller. Si une seule chambre est atteinte et que personne n’a changé de lit, le travail reste limité. C’est l’une des raisons de ne pas déplacer les dormeurs avant notre visite.' },
    { q: 'Les punaises peuvent-elles se cacher dans des livres ou des jouets ?', a: 'Oui, lorsqu’ils se trouvent près du lit et que la colonie a grandi. La tranche d’un livre, une boîte de jeu ou le creux d’une figurine suffisent. Isolez-les dans un bac fermé sans les changer de pièce, puis montrez-les au technicien. Les petits objets qui le supportent passent au congélateur à −20 °C, 72 heures au moins.' },
    { q: 'Peut-on installer une housse intégrale avant le traitement ?', a: 'Mieux vaut attendre notre avis. Une housse posée trop tôt cache les indices et gêne l’accès au matelas. Après les deux passages, elle devient utile : elle supprime les cachettes et rend la moindre trace visible sur le tissu clair. L’article [housse anti-punaises](/blog/housse-anti-punaises-de-lit) explique laquelle choisir.' },
    { q: 'Pourquoi trouve-t-on des punaises dans une ville sans hôtel ?', a: 'Parce que les habitants voyagent, reçoivent et achètent. L’insecte n’a pas besoin d’un touriste : une nuit chez des amis, un meuble d’occasion ou un logement partagé suffisent. À Savigny-le-Temple comme ailleurs, il circule avec les affaires des gens. Un contrôle des bagages au retour protège donc autant qu’à côté d’une gare parisienne.' },
  ],
}
export default plus
