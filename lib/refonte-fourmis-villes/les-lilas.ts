// Fourmis aux Lilas (93260) : page refondue le 23/12/2026, écrite pour la ville. Angle : une ville née d’un bois loti,
// ses sentes et ses villas plantées, et le calendrier d’une année de fourmis.
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/les-lilas.txt).
// Aucune mention de Tapinoma. Pas de lien vers la page département (absente).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('93045', 'Les Lilas')
const INSEE = { label: 'Insee, dossier complet, Les Lilas (93045) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93045' }
const WIKI_LIL = wiki('Les Lilas', 'colline de Belleville, point culminant du département, origine du nom, bois défriché et lotissement en étoile, fort de Romainville, climat')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Avant d’être une ville, Les Lilas étaient un bois, puis des jardins fleuris sur une colline. Il en reste des sentes, des villas plantées et des murs sous le lierre. Pour une fourmi, une branche posée sur un appui de fenêtre vaut un pont. Nous retrouvons ce pont, nous identifions l’espèce, puis nous laissons les ouvrières porter l’appât jusqu’à leur reine.',
  societe: {
    titre: 'Société de désinsectisation aux Lilas (93260) : 1,26 km² de maisons, d’immeubles et de passages plantés',
    paras: [
      'Les Lilas tiennent sur **1,26 km²** et comptent **23 843 habitants**, soit près de 19 000 personnes au km². La commune occupe la colline de Belleville et abrite le point le plus haut de Seine-Saint-Denis, à **131 m**. Son nom vient des jardins qui couvraient cette colline sous le Second Empire, et surtout des lilas qui décoraient les guinguettes du lieu.',
      'Le décor a changé, mais pas entièrement. **89,2 %** des logements sont aujourd’hui des appartements, d’après l’Insee, et pourtant la végétation n’a pas quitté les cœurs d’îlot. Entre deux immeubles, on trouve encore des passages étroits, des haies, des palissades et des grimpantes en arche. Une **société de désinsectisation** y lit autre chose qu’un charmant tableau : des plantes appuyées sur des façades, des pavés posés sur la terre, des bois exposés à la pluie. Trois éléments, trois espèces de fourmis possibles, et un traitement différent à chaque fois.',
      'Nos techniciens viennent de **Saint-Maurice**, semaine et week-end. Ils s’occupent aussi des autres indésirables de la commune : [souris aux Lilas](/souris/les-lilas), [punaises de lit aux Lilas](/punaises-de-lit/les-lilas), [puces aux Lilas](/puces/les-lilas), [anthrènes aux Lilas](/anthrenes/les-lilas) et [nids de guêpes aux Lilas](/destruction-nid-guepes/les-lilas).',
    ],
  },
  chiffres: [
    { valeur: '1 133', texte: 'maisons aux Lilas en 2023, soit 9,5 % des 11 969 logements. L’Insee ne recense ni les haies ni les terrasses : c’est notre visite qui montre si la végétation touche le mur.', source: INSEE },
    { valeur: '25,2 %', texte: 'des résidences principales achevées avant 2021 datent d’avant 1946 (2 747 sur 10 906). Un logement ancien se contrôle par le bas : seuils, plinthes, vieux percements.', source: INSEE },
    { valeur: 'Mai et juin', texte: 'sont les grands mois d’envol de la fourmi charpentière, avec des sorties possibles jusqu’en août. Une grosse fourmi ailée dans une chambre à cette période se garde dans un bocal.', source: WIKI_CAMPONOTUS },
    { valeur: '28 ans et 8 mois', texte: 'de vie en laboratoire pour une reine de fourmi noire : c’est le record. La même colonie peut donc accompagner une maison pendant bien des printemps.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis aux Lilas : promenade en cinq arrêts, de la place en étoile au fort',
    intro: 'La ville se traverse à pied sans peine, et le bâti change à chaque coin de rue. Suivez le guide : à chaque arrêt, nous vous disons ce qu’un œil habitué aux fourmis remarquerait en premier.',
    zones: [
      {
        nom: 'La place du Général-de-Gaulle, cœur de l’ancien bois',
        texte: 'Dans les années 1830, on défriche le bois de Romainville et l’on construit des maisons le long d’**allées en étoile**. Leur rond-point est devenu cette place. Des maisons bourgeoises bordent encore le rond-point planté. Dans une demeure de ce type, notre premier regard va au pied de la façade : terre remontée contre l’enduit, dalle descellée, pot posé sur une marche. La fourmi noire des jardins a besoin de peu, un joint creux lui convient.',
        photo: photoVille('les-lilas', 'place-charles-de-gaulle.jpg', 'Le rond-point planté de la place du Général-de-Gaulle, un lampadaire et des maisons bourgeoises', 'La **place du Général-de-Gaulle** : le rond-point des anciennes allées du bois, planté et bordé de maisons bourgeoises.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Charles_Gaulle_-_Les_Lilas_(FR93)_-_2020-10-14_-_2.jpg'),
      },
      {
        nom: 'La villa Chassagnolle, une allée sous les feuilles',
        texte: 'Une haie de lierre d’un côté, une palissade de planches de l’autre, une grimpante au-dessus de la tête. Ce décor réunit presque tout ce que nous passons en revue chez un particulier. Le lierre sert d’échelle, la planche exposée à la pluie peut intéresser la charpentière, le gravier cache le bas du muret. Dans une allée de ce genre, on commence par écarter le feuillage du mur, sur une largeur de main. Une file jusque-là invisible apparaît parfois tout de suite.',
        photo: photoVille('les-lilas', 'villa-chassagnolle.jpg', 'Allée de gravillons entre une haie de lierre et une palissade de planches sur un muret jaune, sous une grimpante en arche, villa Chassagnolle aux Lilas', 'La **villa Chassagnolle** : lierre, planches et muret, trois choses à inspecter lorsqu’une fourmi entre par la fenêtre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Chassagnolle_-_Les_Lilas_(FR93)_-_2021-05-01_-_1.jpg'),
      },
      {
        nom: 'L’ancienne fabrique de boutons et ses verrières',
        texte: 'La commune a compté des ateliers, dont une **fabrique de boutons** coiffée d’une verrière. Un tel bâtiment, une fois habité ou loué en bureaux, garde deux points faibles : le cadre de la verrière, surtout s’il est en bois, et le pied des grandes portes. Si l’eau s’infiltre en haut, une pièce de bois peut s’abîmer sans bruit. Si le joint est usé en bas, la cour entre avec ses fourmis. Nous vérifions les deux, car ils n’appellent ni la même espèce ni le même traitement.',
        photo: photoVille('les-lilas', 'fabrique-boutons.jpg', 'L’ancienne fabrique de boutons à verrière aux Lilas', 'L’**ancienne fabrique de boutons** : sous une verrière, un montant qui prend l’eau mérite d’être sondé chaque année.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fabrique_Boutons_Lilas_-_Les_Lilas_(FR93)_-_2021-05-03_-_1.jpg'),
      },
      {
        nom: 'Le square Henri-Dunant, au pied d’une longue barre',
        texte: 'Des massifs d’arbustes, une allée de béton et, derrière, un immeuble tout en longueur : ici, la distinction entre rez-de-chaussée et étages prend tout son sens. Au niveau du sol, une ouvrière peut venir des plantations. Plus haut, il faut songer à une colonie installée dans le bâtiment. Lors d’une visite en résidence, nous demandons si les fourmis se montrent toute l’année ou seulement aux beaux jours : la réponse sépare bien les deux cas.',
        photo: photoVille('les-lilas', 'square-henri-dunant.jpg', 'Allée de béton le long de massifs d’arbustes, borne d’éclairage et lampadaire devant une longue barre d’immeuble, square Henri-Dunant aux Lilas', 'Le **square Henri-Dunant** : des massifs en bas, des logements chauffés au-dessus, deux milieux qui n’abritent pas les mêmes fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Henri_Dunant_-_Les_Lilas_(FR93)_-_2021-05-01_-_1.jpg'),
      },
      {
        nom: 'Le fort de Romainville, au nord',
        texte: 'Malgré son nom, le **fort de Romainville** se trouve bien aux Lilas. Ses murs de moellons datent du milieu du XIXe siècle. Personne n’a de fort chez soi, mais un muret de clôture ancien pose la même question en petit : des pierres irrégulières, un mortier fatigué, des vides à l’intérieur. Une colonie peut y tenir des années sans gêner quiconque, à l’abri de la pluie et des regards. Elle ne devient votre affaire que si le muret touche la maison et que la file prend ce chemin.',
        photo: photoVille('les-lilas', 'fort-remparts.jpg', 'Porte en pierre de taille du fort de Romainville dans un long mur de moellons, drapeau, arbres nus et base de la tour hertzienne, aux Lilas', 'Le **fort de Romainville** et son mur de moellons : à petite échelle, un vieux muret de jardin se regarde de la même manière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Romainville_-_Les_Lilas_(FR93)_-_2024-02-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis, quatre habitudes : le petit guide de terrain des Lilasiens',
    intro: 'Le mot « fourmi » recouvre des vies très différentes. L’une dépend de la terre, l’autre du chauffage, la troisième du bois mouillé. Avant d’acheter quoi que ce soit, prenez deux minutes pour regarder l’insecte de près.',
    items: [
      {
        nom: 'Lasius niger, la jardinière',
        texte: 'Brun-noir, **3 à 5 mm**, c’est la fourmi noire des jardins. On la rencontre sous un pot, le long d’une bordure, au bas d’un mur. Selon la saison, sa colonie rassemble de **5 000 à 15 000** individus autour d’une reine qui vit une vingtaine d’années. Aux Lilas, une maison au fond d’une allée, avec trois pots devant la porte, lui suffit amplement. Elle passe du jardin à la cuisine quand une entrée se présente et qu’il y a de quoi manger derrière.',
        photo: { ...PH_LASIUS, legende: '**Lasius niger** sur une tige : dans un jardin lilasien, ce ballet se regarde ; dans une cuisine, il se traite.' },
      },
      {
        nom: 'Monomorium pharaonis, la frileuse',
        texte: 'Jaune pâle, **1,5 à 2,5 mm**, la fourmi pharaon vit à l’intérieur, toute l’année, dans les immeubles chauffés. Un lilas en fleur ne lui dit rien ; un tuyau tiède derrière une plinthe, bien davantage. Son allure de grain de semoule la fait passer inaperçue. Un ruban adhésif transparent collé sur une feuille blanche permet d’en capturer une et de la photographier sans l’écraser.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : si vous la voyez aux Lilas en décembre, elle habite l’immeuble, pas le square.' },
      },
      {
        nom: 'Camponotus ligniperda, la menuisière',
        texte: 'On l’appelle fourmi charpentière. L’ouvrière mesure de **7 à 15 mm**, la reine environ **19 mm**. Elle creuse dans un bois **humide ou abîmé** : palissade, pied de pergola, cadre de verrière, appui de fenêtre. Le signe qui ne trompe pas est une petite pluie de sciure, toujours au même endroit. Balayez-la, attendez deux jours, regardez si elle revient.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **charpentière** : une palissade qui boit la pluie peut l’intéresser, une planche saine et sèche bien moins.' },
      },
      {
        nom: 'Tetramorium, la paveuse',
        texte: 'Petite et brun foncé, la fourmi des gazons s’installe dans les pelouses, sous les dalles et entre les pavés. Les sentes et les villas des Lilas ne manquent pas de ces sols à joints. Elle y rejette du sable en petits cônes, que l’on balaie. Aucun traitement n’est utile à ce stade. Si elle entre, nous posons l’appât au seuil et nous laissons l’allée tranquille.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : dans une sente pavée, elle est chez elle ; sur votre parquet, elle ne l’est plus.' },
      },
    ],
  },
  local: {
    titre: 'Une année de fourmis aux Lilas : que surveiller de janvier à décembre ?',
    paras: [
      '**De janvier à mars**, les colonies du dehors tournent au ralenti. Météo-France attribue au secteur un hiver froid et peu de pluie au printemps. Une fourmi vue dans un appartement en plein mois de janvier est donc un indice fort : elle vit probablement avec vous, au chaud. C’est aussi la bonne période pour examiner les bois extérieurs, car les feuilles sont tombées et l’on voit enfin l’état des palissades, des volets et des pieds de poteaux.',
      '**D’avril à juin**, les files se forment. Les premières ouvrières longent une plinthe, trouvent un pot de miel mal fermé, et la cuisine devient une étape. C’est à ce moment que nous intervenons avec le plus de facilité : la piste est nette et les ouvrières actives emportent bien l’appât. En mai et juin s’ajoutent les envols de charpentières. Pour comprendre ces vols et savoir quand s’en soucier, ouvrez notre dossier sur les [fourmis volantes](/blog/fourmis-volantes-maison).',
      '**De juillet à septembre**, les fenêtres restent ouvertes et les plantes ont poussé. Une tige qui n’atteignait pas le balcon en mars s’y appuie en août. L’université de Californie conseille d’éloigner la végétation et le paillage des murs ; dans une ville de haies et de grimpantes, ce conseil vaut de l’or. Un simple coup de sécateur, donné au bon endroit, supprime une route entière. Pensez aussi aux vacances : une cuisine laissée propre et fermée n’offre rien aux éclaireuses.',
      '**D’octobre à décembre**, on rentre les pots. Regardez dessous avant de les poser près d’un radiateur, car une colonie peut faire le voyage dans la motte. C’est enfin la saison des réparations : joint de seuil, tour de tuyau, planche à changer. Pour en savoir plus sur la vie d’une colonie au fil des mois, lisez notre article [tout savoir sur les fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis aux Lilas (93260) : comment se déroule notre visite',
    etapes: [
      { t: 'Avant : une photo, un mois, un étage', x: 'Ces trois informations nous donnent déjà une hypothèse sérieuse. Vous les envoyez sur WhatsApp et vous recevez un devis gratuit. Un appartement est traité **dès 120 € TTC** ; maisons, jardins et locaux professionnels sont chiffrés au cas par cas ([tarifs du traitement des fourmis](/tarifs/fourmis)).' },
      { t: 'Pendant : la lecture des feuilles et des joints', x: 'Le technicien identifie l’espèce et suit la piste. Aux Lilas, il lève aussi les yeux : une branche contre une gouttière, un lierre sur un volet, une glycine le long d’un câble. On cherche parfois au ras du sol une entrée qui se trouve au premier étage.' },
      { t: 'Le geste : un gel, pas un nuage', x: 'Nous déposons un **gel appât professionnel**, adapté à la fourmi identifiée, à proximité de la piste. Les ouvrières s’en chargent, rentrent au nid et nourrissent la reine : voilà le chemin vers l’élimination de la colonie. Un nid visible en terre ou en boiserie reçoit un traitement ciblé. Le technicien possède le **Certibiocide**.' },
      { t: 'Après : l’entrée fermée, le mur dégagé', x: 'La file diminue en général sous **48 h**, puis la colonie s’éteint peu à peu, parfois en plusieurs semaines. Nous colmatons ce qui peut l’être et vous montrons les plantes à tailler. Un contrôle et un second passage suivent si besoin. L’attestation et la **garantie d’un an** complètent l’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis aux Lilas (93260) : cinq situations types au fil des saisons',
    cas: [
      { t: 'Situation type en mars : la cuisine sur cour', x: 'Première journée douce, première file. Elle passe sous la porte d’une cuisine de rez-de-chaussée et vise la gamelle du chat. Le nid se cache entre deux pavés, près du seuil. On pose l’appât, on relève la gamelle entre les repas, puis on change le joint de porte.' },
      { t: 'Situation type en juin : la fenêtre du premier étage', x: 'Des fourmis noires se promènent sur l’appui de fenêtre d’une chambre, sans aucune trace au rez-de-chaussée. Une grimpante relie le jardin au volet. Le traitement se fait à l’étage, à l’endroit où la file entre, et la plante est rabattue pour ne plus toucher la maison.' },
      { t: 'Situation type en juillet : la palissade qui s’effrite', x: 'De grosses fourmis sombres entrent et sortent d’une planche dont le bas trempe dans la terre. La sciure forme un petit tas. Les galeries sont traitées, la planche est remplacée et la nouvelle ne touche plus le sol. La maison, elle, n’a pas été atteinte : inutile d’en faire davantage. On surveille tout de même les volets et l’abri de jardin jusqu’à l’été suivant, car le même sol humide peut abîmer un autre morceau de bois.' },
      { t: 'Situation type en octobre : le citronnier rentré au salon', x: 'La plante a passé l’été dehors. Quelques jours après son retour, des ouvrières tournent autour du pot. La colonie est dans la motte. On isole le pot, on place l’appât à côté et l’on évite de rempoter dans l’urgence, ce qui disperserait la terre et ses habitantes.' },
      { t: 'Situation type en janvier : les fourmis jaunes du troisième', x: 'Il gèle, mais de très petites fourmis parcourent le plan de travail d’un appartement. L’espèce est confirmée sur photo : la pharaon. Le bailleur est averti, les logements voisins sont interrogés, et le même gel est posé partout où elle se montre.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des fourmis aux Lilas : la part du propriétaire, celle du locataire, celle du syndic',
    paras: [
      'Aux Lilas, **39,8 %** des ménages sont propriétaires et **58,2 %** locataires. Pour ces derniers, la loi du 6 juillet 1989 (article 6) prévoit un logement **décent**, sans infestation d’espèces nuisibles ou de parasites. Si vous découvrez des fourmis en entrant dans les lieux, signalez-le aussitôt par courriel ou par lettre, photos à l’appui. La date compte : elle montre que le problème existait déjà.',
      'Quand le bail court depuis longtemps, il faut regarder la cause. **47,4 %** des ménages de la ville ont emménagé depuis dix ans ou plus ; un joint, une huisserie ou une palissade ont eu le temps de vieillir. Une boiserie pourrie ou un défaut du bâtiment se voit avec le propriétaire. Une file attirée par des provisions ouvertes relève plutôt de l’entretien courant. En cas de doute, l’ADIL donne un avis gratuit.',
      'En copropriété, les espaces plantés, le hall et les gaines sont gérés par le **syndic**. C’est à lui de demander un traitement si le nid s’y trouve, et la désinsectisation des parties communes compte parmi les charges récupérables sur les locataires. Notre article [fourmis, punaises, cafards : qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie) donne la marche à suivre.',
    ],
  },
  faq: [
    { q: 'Le lierre de ma maison des Lilas fait-il entrer les fourmis ?', a: 'Il leur facilite la route quand il touche une fenêtre ou une gouttière. Vous n’avez pas besoin de l’arracher : dégagez le tour des ouvertures et le pied du mur. Nous traitons ensuite l’endroit où la file entre, puis nous vérifions que plus aucune tige ne sert de passerelle.' },
    { q: 'Quel budget prévoir contre les fourmis aux Lilas ?', a: 'Pour un appartement, le tarif commence à **120 € TTC**. Pour une maison, un jardin, un commerce ou une copropriété, le devis est gratuit et se fait sur photo. Notre page [combien coûte un traitement des fourmis](/tarifs/fourmis) explique ce qui le fait varier.' },
    { q: 'J’habite dans une sente piétonne : pouvez-vous intervenir sans stationner devant ?', a: 'Oui. Un traitement contre les fourmis demande peu de matériel, transporté à la main. Indiquez-nous seulement le nom du passage, l’accès et un éventuel code. Nous nous garons à proximité et terminons à pied.' },
    { q: 'Les anciens arbres du bois expliquent-ils les fourmis dans nos maisons ?', a: 'Non, ce bois a été défriché à partir des années 1830. Les colonies actuelles vivent dans les jardins, les pavés et les murs d’aujourd’hui. Seule une souche ou une pièce de bois humide, présente chez vous, peut avoir un rapport avec la fourmi charpentière.' },
    { q: 'Mon logement donne sur le parc Lucie-Aubrac : suis-je plus exposé ?', a: 'Pas forcément. Une colonie qui vit dans une pelouse y trouve son compte. Ce qui importe, c’est la distance entre la terre et votre porte. Un rez-de-chaussée avec bac, haie ou allée dallée contre le mur mérite plus d’attention qu’un quatrième étage avec vue.' },
    { q: 'Je vis sous une verrière d’ancien atelier : que dois-je contrôler ?', a: 'Les montants en bois, surtout après une forte pluie. Cherchez une auréole, une zone molle ou un peu de sciure. Regardez aussi le bas des portes sur cour. Une fourmi noire passe par le joint usé ; une charpentière signale un bois qui a pris l’eau.' },
    { q: 'Puis-je garder mes pots de fleurs devant la porte ?', a: 'Oui, en les surélevant et en les déplaçant de temps en temps. Un pot posé toujours au même endroit maintient la dalle humide et abrite la terre remuée par les fourmis. Regardez dessous avant l’été et avant de le rentrer.' },
    { q: 'Y a-t-il une bonne saison pour traiter une colonie ?', a: 'Le printemps est commode, car la piste est visible et les ouvrières actives. Mais n’attendez pas mars si vous avez des fourmis en janvier : dans un immeuble chauffé, la pharaon vit toute l’année. Le bon moment est celui où une file est active.' },
    { q: 'Nous avons un petit immeuble sans syndic professionnel : à qui revient la commande ?', a: 'Au syndic, même bénévole, dès lors que le nid se trouve dans une partie commune. Il nous transmet les photos et reçoit le devis. Si les fourmis ne sont que chez vous, vous pouvez nous solliciter directement pour votre logement.' },
    { q: 'Venez-vous en urgence un soir de semaine aux Lilas ?', a: 'Oui, nous nous déplaçons aussi le soir, ainsi que le samedi et le dimanche. Téléphonez au **07 68 07 72 19**. Précisez s’il y a un nourrisson, une activité alimentaire ou des fourmis ailées dans la pièce, pour que nous comprenions la situation dès l’appel.' },
    { q: 'Un trait de craie ou du citron arrêtent-ils une colonie ?', a: 'Au mieux, la file se décale de quelques centimètres. Le nid, lui, continue sa vie. Ces astuces ont un défaut plus gênant : elles effacent la piste dont nous avons besoin. Si vous voulez agir, rangez les aliments et prenez une photo.' },
    { q: 'Le gel tache-t-il les parquets anciens ?', a: 'Il est posé en petites quantités, dans des fentes ou sous des plinthes, à l’écart des surfaces visibles. Signalez-nous un parquet ciré ou une boiserie fragile : nous pouvons placer l’appât sur un petit support, que l’on retire ensuite.' },
    { q: 'Mes fourmis sont-elles les mêmes que celles du square ?', a: 'Peut-être la même espèce, sans que ce soit la même colonie. Une photo dit l’espèce. Pour situer le nid, nous suivons les ouvrières qui rentrent, pas celles qui sortent. C’est un travail d’observation qui ne demande ni appareil ni démolition.' },
    { q: 'Que faire si je trouve une fourmilière en retournant une dalle ?', a: 'Reposez la dalle et regardez si une file part vers la maison. Si ce n’est pas le cas, laissez la colonie en place : au jardin, elle aère le sol et recycle les débris, note l’université du Kentucky. Si la file entre chez vous, le nid accessible sera traité.' },
    { q: 'Peut-on dormir dans la chambre après le traitement ?', a: 'Oui. L’appât est localisé et nous ne pulvérisons pas la literie. Le technicien vous indique les points posés dans la pièce. Évitez seulement de passer l’aspirateur ou l’éponge à ces endroits pendant que les ouvrières s’en nourrissent.' },
    { q: 'Comment reconnaître une vraie galerie de fourmi charpentière ?', a: 'On voit de la sciure au pied du bois, et de grosses fourmis à proximité. La pièce atteinte est en général humide ou déjà abîmée. Un technicien confirme sur place. Si vous hésitez avec un autre insecte du bois, commencez par notre [guide d’identification](/identifier-nuisible).' },
    { q: 'Que couvre la garantie si ma haie repousse contre le mur ?', a: 'Elle couvre pendant un an le retour des fourmis dans les zones traitées. Une haie qui repousse n’annule rien, mais elle rouvre une route. Nous vous demandons simplement de suivre les conseils de taille remis à la fin de la visite.' },
    { q: 'Faut-il deux rendez-vous pour venir à bout des fourmis ?', a: 'Un seul peut suffire. Un second passage est prévu si besoin, par exemple lorsque la colonie est importante ou que plusieurs logements sont concernés. Nous décidons après contrôle, en regardant si la piste est encore active.' },
    { q: 'Dans quelles communes voisines des Lilas intervenez-vous ?', a: 'Nous avons une page fourmis pour [Pantin](/fourmis/pantin) et une autre pour [Bagnolet](/fourmis/bagnolet), toutes deux limitrophes. Nos techniciens vont aussi à Romainville et dans l’est de Paris. Le devis se demande de la même manière.' },
    { q: 'Quels détails du jardin faut-il photographier ?', a: 'Le mur côté maison, les plantes qui le touchent, le seuil et tout bois en contact avec la terre. Ajoutez un gros plan de l’insecte. Envoyez l’ensemble sur WhatsApp au **07 68 07 72 19** : ces images suffisent en général à établir le devis.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_LIL,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis aux Lilas (93260) : sept points à lire en une minute',
      points: [
        '**Levez les yeux** : lierre, haie ou branche, la route passe parfois par le haut.',
        '**Datez** : des fourmis en plein hiver vivent probablement dans l’immeuble.',
        '**Photographiez** : l’espèce décide de l’appât.',
        '**Ne pulvérisez pas** : la bombe tue les ouvrières visibles et laisse le nid intact.',
        '**Comptez dès 120 € TTC** en appartement ; maison et jardin sur devis gratuit.',
        '**Patientez** : baisse visible en général sous 48 h, plusieurs semaines parfois pour la colonie.',
        '**Conservez l’attestation** : elle va de pair avec la garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Chaque chiffre de cette page a une source : l’Insee pour les logements, Wikipédia et deux universités américaines pour les fourmis. Vous en trouverez la liste tout en bas. Notre page sur les [fourmis de la région](/fourmis) complète ce guide avec d’autres espèces.',
    interventionNote: 'Vous préférez lire la méthode en détail avant de décider ? Rendez-vous sur [notre page consacrée au traitement des fourmis](/services/fourmis), avec les étapes et les précautions.',
    methodes: {
      titre: 'Haie, pot, planche ou plinthe : le traitement anti-fourmis selon la route suivie aux Lilas',
      intro: 'Une fourmi ne traverse pas une maison au hasard, elle suit une route. Repérer celle qu’elle emprunte nous dit quoi traiter et quoi changer.',
      items: [
        { t: 'La route des feuilles', x: 'Appât à l’endroit où la file quitte la plante pour le mur, puis taille. L’ordre a son importance : si l’on coupe d’abord, la piste se perd et les ouvrières cherchent ailleurs.' },
        { t: 'La route des pavés', x: 'La colonie loge sous l’allée ou au bord du seuil. Si le nid est accessible, il est traité directement ; sinon, l’appât posé près de la porte fait le voyage à notre place.' },
        { t: 'La route du bois', x: 'Une palissade ou un montant creusé reçoit un traitement localisé. Le bois est ensuite remplacé ou mis au sec, sans quoi une autre reine pourrait s’y plaire.' },
        { t: 'La route des tuyaux', x: 'C’est celle de la fourmi pharaon, entre deux logements chauffés. Un gel accepté par l’espèce est placé dans chaque cuisine et chaque salle d’eau concernée, en accord avec le gestionnaire.' },
        { t: 'Les impasses', x: 'Un fumigène remplit la pièce et n’atteint pas les insectes cachés, selon l’université du Kentucky. Un insecticide en spray détruit la file du jour et prive l’appât de ses porteuses.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos fourmis à notre société de désinsectisation aux Lilas',
      items: [
        { t: 'Le jardin est respecté', x: 'Nous ne traitons pas une plate-bande où les fourmis rendent service.' },
        { t: 'La cause est nommée', x: 'Une branche, un joint, un pot : vous savez par où elles entraient.' },
        { t: 'Le prix est connu avant', x: 'Un devis gratuit précède toujours la visite, sur la base de vos images.' },
        { t: 'Le produit est maîtrisé', x: 'Appât professionnel, posé par un titulaire du **Certibiocide**, hors de portée des enfants et des animaux.' },
        { t: 'Le calendrier est souple', x: 'Un samedi, un dimanche ou une fin de journée : nous travaillons toute la semaine.' },
        { t: 'Le document existe', x: 'Une attestation est remise, pour le bailleur, le syndic ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage aux Lilas : les bons réflexes au jardin et dans la cuisine',
      faire: [
        'Suivre la file du regard, **jusqu’en haut** du mur s’il le faut.',
        'Refermer **miel, confiture et sirops**, puis essuyer les pots.',
        'Isoler toute **plante** dont la terre bouge.',
        'Ramasser un peu de **sciure** dans une enveloppe si vous en trouvez.',
        'Noter les **heures** où la file est la plus dense.',
      ],
      eviter: [
        'Tailler la **haie** ou le lierre la veille du rendez-vous.',
        'Arroser le mur ou l’appui de fenêtre au **répulsif**.',
        'Lessiver le **sol** à l’endroit où passe la file.',
        'Rempoter une plante occupée au milieu du **salon**.',
        'Reboucher un **trou de façade** sans l’avoir montré.',
      ],
      note: 'Si la file disparaît d’elle-même avant la visite, prévenez-nous : nous verrons ensemble si le déplacement garde un intérêt.',
    },
    tarifsIntro: 'Un studio de la rue de Paris et une maison avec jardin ne demandent pas le même temps. Nous chiffrons selon l’espèce, les pièces atteintes, la hauteur des accès et la présence de boiseries ou de plantes contre la façade.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis aux Lilas : comment elle fonctionne',
      paras: [
        'Vous revoyez la même fourmi dans une zone traitée au cours des douze mois ? Un message avec une photo suffit, et nous revenons. La garantie d’un an s’applique aux **zones traitées**, inscrites sur l’attestation que nous vous laissons.',
        'De votre côté, deux habitudes aident vraiment. Tenez les plantes à l’écart des fenêtres, surtout en été quand elles poussent vite. Et ne laissez pas un bois tremper dans la terre. Une ouvrière égarée sur une terrasse n’est pas un retour de colonie ; une file régulière dans la cuisine, si.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et résidences des Lilas : des fourmis traitées sans gêner l’activité',
      intro: 'De la boutique de la rue de Paris au bureau sous verrière, les contraintes diffèrent. Nous adaptons l’horaire et l’emplacement de l’appât, et nous laissons un écrit.',
      items: [
        { t: 'Commerces de bouche', x: 'Traitement après la fermeture, à distance des aliments. L’attestation appuie votre démarche d’hygiène, prévue par le règlement (CE) 852/2004.' },
        { t: 'Restaurants avec terrasse', x: 'Bacs à plantes, pieds de table et caniveaux sont examinés ; seule la file qui entre en salle ou en cuisine est traitée.' },
        { t: 'Bureaux et ateliers partagés', x: 'Un point café, trois plantes, une verrière : la visite se fait hors présence du public, et les points d’appât vous sont montrés.' },
        { t: 'Syndics et bailleurs', x: 'Espaces plantés, halls et logements sont vus ensemble, car une fourmi noire et une pharaon peuvent cohabiter dans une même résidence.' },
      ],
    },
    prevention: {
      titre: 'Garder ses plantes sans garder les fourmis : cinq gestes pour les maisons des Lilas',
      items: [
        { t: 'Une main d’écart', x: 'Laissez l’espace d’une main entre le feuillage et la façade, tout autour des fenêtres.' },
        { t: 'Un pied de mur nu', x: 'Ni paillage ni terre contre l’enduit : le bas du mur sèche et se surveille d’un coup d’œil.' },
        { t: 'Des planches hors sol', x: 'Une cale ou un support en métal évite au bois de boire l’eau de la terre.' },
        { t: 'Des seuils étanches', x: 'Un joint souple sous la porte et autour des tuyaux ferme les passages connus.' },
        { t: 'Un placard fermé', x: 'Boîtes hermétiques et gamelles relevées : une éclaireuse qui ne trouve rien ne ramène personne.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis aux Lilas (93260) : joindre un technicien le soir ou le week-end',
      paras: [
        'Une file sur la table à langer, des ailées qui tombent d’une verrière, une cuisine de restaurant touchée un vendredi : dans ces moments, vous voulez une voix et une réponse. Composez le **07 68 07 72 19**. Nous vous posons quatre ou cinq questions, nous regardons votre photo et nous fixons un rendez-vous.',
        'Toutes les fourmis ne sont pas une **urgence**. Quelques ouvrières sur une terrasse en mai peuvent attendre, et nous vous le dirons sans détour. Si le traitement est utile, un **exterminateur** se déplace depuis Saint-Maurice, avec un véhicule banalisé si vous le souhaitez.',
      ],
    },
    mairieNote: 'Une colonie dans un square ou sur un trottoir des Lilas se signale à la mairie, qui gère l’espace public. Dans un immeuble, écrivez d’abord au syndic ou au bailleur ; la mairie peut être sollicitée ensuite pour un problème d’hygiène qui dure.',
  },
}

export default fiche
