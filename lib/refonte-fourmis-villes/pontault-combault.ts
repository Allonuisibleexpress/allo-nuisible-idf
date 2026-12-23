import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Pontault-Combault, refonte du 23/12/2026. Angle : le tri (laisser, observer, réparer, traiter, alerter le gestionnaire).
// Faits : Insee RP 2023 (77373 : 7 905 maisons, 8 450 appartements, statut, périodes, 3 hôtels et 266 chambres), geo.api.gouv.fr,
// article Wikipédia (occupation des sols 2018, Morbras, forêt Notre-Dame, bois Saint-Martin, lotissements de 1904 à 1910, Val du
// Muguet, Bouquet de Pontault, petit grand ensemble de la fin des années 1960, zone de Pontillault, climat, Berchères).
// 66,5 % = (6 313 + 3 813) / 15 226 résidences principales achevées de 1971 à 2005.
// Limitrophes avec page fourmis : La Queue-en-Brie et Le Plessis-Trévise.
// Écartés : bailleur et promoteurs nommés, écoles portant un nom de personne, clinique, fête annuelle, emplacement exact des photos de rue.
const GEO = geo('77373', 'Pontault-Combault')
const WIKI_VILLE = wiki('Pontault-Combault', 'occupation des sols, Morbras, forêt Notre-Dame, quartiers, lotissements, zone d’activités, climat')
const INSEE_PON = { label: 'Insee, dossier complet, Pontault-Combault (77373) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77373' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Faut-il vraiment traiter ? À Pontault-Combault, la forêt occupe un quart de la commune et près d’un logement sur deux est une maison : on y croise des fourmis sans que cela justifie toujours une intervention. Nous commençons donc par trier. Celles du massif restent au massif ; celles de la cuisine ou de la charpente, nous les traitons jusqu’à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Pontault-Combault (77340) : trier avant de traiter',
    paras: [
      'Vous avez vu des fourmis, et la première envie est de tout éliminer. Prenons deux minutes. Pontault-Combault compte **39 096 habitants**, **7 905 maisons** et **8 450 appartements** (Insee, 2023). En 2018, les forêts couvraient **25,4 %** de son territoire et les zones urbanisées 46,6 %, selon Wikipédia. Dans une commune aussi boisée, une fourmi aperçue dehors est un événement banal. Une file qui revient chaque matin sur l’évier ne l’est plus.',
      'Notre rôle de **société de désinsectisation** consiste à faire la différence, puis à l’assumer devant vous. Nous rangeons chaque situation dans une case : à laisser, à observer, à réparer, à traiter ou à signaler au gestionnaire de l’immeuble. Une photo nette et une réponse à trois questions suffisent en général pour un premier avis. Où sont-elles ? Depuis combien de jours ? Reviennent-elles au même endroit une fois la table débarrassée ?',
      'Quand le traitement se justifie, un technicien vient de **Saint-Maurice**, en semaine, le soir ou le week-end. Il est titulaire du **Certibiocide**. S’il s’avère que l’insecte n’est pas une fourmi, nous vous orientons aussitôt : la page [cafards à Pontault-Combault](/cafards/pontault-combault) concerne ceux qui filent sous le réfrigérateur quand la lumière s’allume, la page [nids de guêpes à Pontault-Combault](/destruction-nid-guepes/pontault-combault) ceux qui volent autour d’un toit.',
    ],
  },
  chiffres: [
    { valeur: '25,4 %', texte: 'de Pontault-Combault était couvert de forêts en 2018 (Wikipédia). Dans un bois, une fourmilière est à sa place : le tri commence par cette évidence.', source: WIKI_VILLE },
    { valeur: '48,1 %', texte: 'des logements pontellois sont des maisons (Insee, 2023). Le chiffre ne mesure ni les jardins ni les fourmis, mais il rappelle que la moitié environ des logements s’inspectent en faisant le tour d’un bâtiment entier.', source: INSEE_PON },
    { valeur: '5 à 10 jours', texte: 'pour voir nettement moins de fourmis avec un appât, d’après l’université de Californie. La colonie complète peut demander plusieurs semaines : juger le résultat au bout d’une nuit n’a pas de sens.', source: UC_IPM_FOURMIS },
    { valeur: '1,5 à 2,5 mm', texte: 'c’est la taille d’une ouvrière pharaon, la seule des quatre espèces de cette page que nous ne vous conseillerons jamais de laisser tranquille.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Pontault-Combault : cinq décors, cinq décisions différentes',
    intro: 'La même file n’appelle pas la même réponse au pied d’un conifère, sur un perron ou dans une salle de bains. Voici cinq endroits de la commune et, pour chacun, la décision que nous prendrions en premier. Aucun de ces lieux n’est présenté comme infesté : ils servent d’exemples de décor.',
    zones: [
      {
        nom: 'Combault, autour de l’hôtel de ville : on laisse',
        texte: 'L’ancien **château de Combault** abrite aujourd’hui la mairie, derrière une pelouse, un grand massif et des conifères. Imaginez le même tableau en réduction devant chez vous. Des fourmis entre les vivaces, un peu de terre fine remontée près d’une bordure : **aucun traitement**. L’université du Kentucky rappelle qu’au jardin elles aèrent le sol et recyclent les débris. Nous ne changerions d’avis que si une file quittait le massif pour rejoindre la façade.',
        photo: photoVille('pontault-combault', 'hdv-massifs.jpg', 'Les massifs fleuris et les arbustes devant l’hôtel de ville de Pontault-Combault', 'Massif et pelouse devant l’**hôtel de ville** : dans un décor comme celui-ci, une fourmilière peut rester où elle est.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Pontault_Combault_8.jpg'),
      },
      {
        nom: 'Val du Muguet et Bouquet de Pontault : on observe trois jours',
        texte: 'Ces quartiers pavillonnaires sont nés de lotissements de la première moitié du XXe siècle ; les premières ventes du **Val du Muguet** ont eu lieu en 1910, d’après Wikipédia. Dans une maison, quelques ouvrières isolées près de la porte ne prouvent pas grand-chose. Rangez, notez l’heure, regardez le lendemain. Si la file se reforme au même point trois jours de suite, un nid alimente ce trajet et il devient logique d’agir. Si plus rien ne passe, vous avez économisé une intervention.',
        photo: photoVille('pontault-combault', 'rue-pavillons.jpg', 'Rue résidentielle bordée de pavillons à portails en fer forgé et de jeunes arbres, à Pontault-Combault', 'Une **rue de pavillons** à Pontault-Combault : entre le portail et la porte d’entrée, c’est la régularité de la file qui décide.', 'AirScott', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pontault-Combault_-_02.jpg'),
      },
      {
        nom: 'Au bord du Morbras : on répare en même temps',
        texte: 'Le lavoir couvert dresse ses poteaux de bois juste au-dessus du **Morbras**, chacun posé sur un dé de maçonnerie. L’idée est bonne à copier : un poteau qui ne touche pas la terre sèche plus vite. Dans un jardin, celui d’un auvent ou d’un abri peut rester mouillé par le pied, s’abîmer, puis accueillir la fourmi **charpentière**. Traiter sans réparer ne tiendrait pas. Notre décision est donc double : les galeries d’abord, la pièce de bois et son humidité juste après.',
        photo: photoVille('pontault-combault', 'lavoir-auvent.jpg', 'L’auvent et la charpente de bois du lavoir de Pontault-Combault au-dessus du Morbras', 'Le **lavoir du Morbras** et ses poteaux surélevés : un détail de construction utile pour garder un auvent au sec.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Pontellois_-_Pontault-Combault_%28FR77%29_-_2023-09-30_-_2.jpg'),
      },
      {
        nom: 'Vers les bois : on éloigne ce qui touche le mur',
        texte: 'La forêt **Notre-Dame** borde le sud de la commune et un morceau du bois Saint-Martin en occupe le nord-ouest. Il serait absurde d’y chercher les fourmis d’une cuisine, et plus encore d’y répandre un produit. Dans une maison proche d’une lisière, nous regardons ce que l’occupant a rapproché du bâtiment : bûches empilées contre l’enduit, feuilles tassées sous une fenêtre, vieille souche conservée en décoration. On déplace, on dégage, puis on vérifie si la file existe toujours.',
        photo: photoVille('pontault-combault', 'route-boisee.jpg', 'Route étroite entre deux lisières boisées, avec des troncs débités sur le bas-côté, à Pontault-Combault', 'Des **troncs débités** au bord d’une route boisée : la même pile contre un mur de maison serait à reculer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_D51_-_Pontault-Combault_(FR77)_-_2023-09-30_-_2.jpg'),
      },
      {
        nom: 'Les résidences du centre : on prévient avant d’appâter',
        texte: 'À la fin des années 1960, un « petit grand ensemble » a été bâti au centre, le long de l’avenue du Pré-Saint-Martin (Wikipédia). D’autres résidences ont suivi dans la ville. En appartement, de très petites fourmis claires autour d’un robinet changent la décision : ni observation prolongée, ni pulvérisation. Le gestionnaire doit le savoir, les voisins aussi, et l’appât se pose une fois l’espèce confirmée. Une file noire venue du balcon, elle, peut se régler dans un seul logement.',
        photo: photoVille('pontault-combault', 'avenue-platanes.jpg', 'Avenue sous une voûte de grands platanes, bordée de pelouses, à Pontault-Combault', 'Une **avenue de platanes** à Pontault-Combault : les fourmis de ces pelouses ne disent rien de celles d’une salle de bains.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Caminha_-_Pontault-Combault_(FR77)_-_2023-08-10_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Pontault-Combault : tolérer, surveiller ou traiter ?',
    intro: 'Le nom de l’espèce fait la moitié du tri. Deux d’entre elles méritent d’être laissées dehors, une troisième annonce un problème de bois, la dernière un problème d’immeuble. Une photo prise à côté d’une règle d’écolier nous aide à trancher.',
    items: [
      {
        nom: 'Lasius niger, la fourmi noire des jardins : tolérée dehors, traitée dedans',
        texte: 'Ouvrière de **3 à 5 mm**, presque noire. Sa colonie rassemble de 5 000 à 15 000 individus selon la saison, autour d’une reine qui peut vivre une vingtaine d’années. Sous un rosier, elle ne pose pas de problème. Dans un placard, elle ne partira pas parce que vous en avez écrasé trente : la reine pond toujours et les pertes sont comblées. C’est à ce stade que l’appât prend tout son intérêt.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** sur sa tige : dehors, nous la laissons ; dans un placard pontellois, nous visons sa reine.' },
      },
      {
        nom: 'Monomorium pharaonis, la fourmi pharaon : jamais tolérée',
        texte: 'Jaune pâle et longue de **1,5 à 2,5 mm**, elle vit toute l’année dans des bâtiments chauffés : immeubles, résidences, hôpitaux. Un gazon ne l’intéresse pas. Pas de demi-mesure ici, ni d’attente, ni de bombe : une pulvérisation tue les ouvrières visibles et laisse le reste derrière la cloison. Nous confirmons l’espèce, nous posons un appât qu’elle accepte et nous demandons si d’autres logements sont concernés.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : en résidence, la voir une fois suffit pour prendre une photo et prévenir le gestionnaire.' },
      },
      {
        nom: 'Camponotus ligniperda, la fourmi charpentière : à traiter, et le bois à revoir',
        texte: 'Une ouvrière mesure de **7 à 15 mm**, la reine environ 19 mm. Seule au milieu d’une terrasse, elle peut simplement passer. Accompagnée de sciure au pied d’un poteau, d’un volet ou d’une poutre, elle signale un bois **humide ou abîmé** dans lequel elle a creusé. L’essaimage a lieu surtout en mai et en juin, parfois jusqu’en août : des ailées sorties d’une boiserie à cette période méritent un appel.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : elle désigne un bois à réparer, bien plus qu’une maison mal tenue.' },
      },
      {
        nom: 'Tetramorium, la fourmi des gazons : tolérée, sauf sous le seuil',
        texte: 'Petite et brun foncé, elle vit dans les pelouses, sous les dalles et entre les pavés. Balayez la terre qu’elle remonte et passez à autre chose. Elle ne change de case que lorsqu’une dalle conduit jusque sous la porte et que des ouvrières entrent. Dans cette situation, nous traitons le passage, pas l’allée.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : un coup de balai dans l’allée suffit, un gel au seuil si elle entre.' },
      },
    ],
  },
  local: {
    titre: 'Vivre avec des fourmis à Pontault-Combault : où placer la limite entre jardin et maison ?',
    paras: [
      'La limite n’est pas la clôture, c’est l’enveloppe du bâtiment. Dehors, les fourmis aèrent la terre et chassent même de petits insectes, selon l’université du Kentucky. Dedans, elles visitent votre nourriture. Entre les deux se trouve une zone grise, large de quelques pas : terrasse, perron, appui de fenêtre, rampe de garage. C’est là que nous passons le plus de temps, car une file tolérable le lundi peut franchir le seuil le jeudi.',
      'Le bâti pontellois est plutôt récent. Près de deux résidences principales sur trois, **66,5 %**, ont été achevées entre 1971 et 2005 (Insee, 2023). À cet âge, les murs sont solides, mais les pièces rapportées fatiguent : joint entre terrasse et façade, mousse autour d’un câble, bavette de porte. L’université du Kentucky conseille justement de calfeutrer les seuils, les fenêtres et les passages de tuyaux ou de câbles, après avoir remonté la piste.',
      'Le climat pousse à un autre malentendu. Météo-France, citée par Wikipédia, décrit ici un printemps peu arrosé et un hiver froid. Après des semaines sans insectes, la première ouvrière d’avril paraît annoncer une invasion. Elle peut n’être qu’une éclaireuse. Débarrassez la table, laissez passer trois matins, comptez. Une présence qui diminue ne réclame rien ; une file qui s’épaissit donne raison à ceux qui voulaient appeler.',
      'Dernier point, la mitoyenneté. Une fourmilière peut se trouver juste derrière la clôture sans qu’aucun voisin soit fautif. Nous déconseillons d’en faire un sujet de dispute et nous n’intervenons jamais chez quelqu’un sans son accord. Votre maison se protège de votre côté, au point exact où les ouvrières entrent. Pour comprendre comment une colonie s’organise, lisez notre article sur [la vie des fourmis et leur reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Pontault-Combault (77340) : quatre décisions prises avec vous',
    etapes: [
      { t: 'Décider s’il faut venir', x: 'Envoyez une photo de l’insecte et une de l’endroit par WhatsApp. Si la réponse est « laissez-les », vous l’aurez sans payer de déplacement. Si un traitement s’impose, l’appartement commence à **120 € TTC** ; pour une maison, un jardin ou un local professionnel, le devis est gratuit. Le détail figure sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Décider où chercher', x: 'Le technicien identifie l’espèce, puis remonte la piste jusqu’au trou d’entrée. Fourmi noire : il sort regarder les dalles et la bordure. Fourmi claire : il reste à l’intérieur, près des arrivées d’eau. Grande fourmi : il sonde les bois. Cette bifurcation évite de déplacer tous les meubles pour rien.' },
      { t: 'Décider quoi poser', x: 'Un **gel appât professionnel** adapté à l’espèce est déposé sur le passage des ouvrières. Elles le rapportent au nid, où il atteint la reine : c’est la voie qui mène à l’élimination de la colonie. Un nid accessible, dans la terre contre la maison ou dans une boiserie, reçoit en plus un traitement ciblé.' },
      { t: 'Décider quand fermer', x: 'Le résultat est en général visible sous **48 heures**, sans que tout soit terminé. Le colmatage attend que la circulation cesse. Si besoin, un contrôle et un second passage sont organisés. Vous gardez une attestation, et la garantie court **un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Pontault-Combault (77340) : cinq situations types et notre verdict',
    cas: [
      { t: 'Situation type 1 : « Il y a des petits tas de terre entre mes pavés »', x: 'Verdict : on laisse. Rien n’entre dans la maison, l’allée ne s’enfonce pas et le balai suffit. Nous proposons seulement de vérifier, au printemps, que le joint sous la porte d’entrée est continu.' },
      { t: 'Situation type 2 : « Elles tournent autour du bol du chien »', x: 'Verdict : on range, puis on compte. Le bol est retiré entre les repas, le sac de croquettes fermé. Si la file persiste après trois jours, le gel est posé dans la fente d’où elle sort, hors de portée de l’animal.' },
      { t: 'Situation type 3 : « De la poudre de bois tombe du poteau de l’auvent »', x: 'Verdict : on traite et on répare. L’exterminateur examine le pied du poteau, cherche les galeries de la charpentière et les traite. Le propriétaire fait ensuite remplacer ou relever la pièce, faute de quoi l’eau reviendrait au même endroit.' },
      { t: 'Situation type 4 : « Elles sont minuscules et presque transparentes »', x: 'Verdict : on traite et on prévient. L’occupant photographie l’insecte près du lavabo, le gestionnaire reçoit un message écrit, et les logements voisins sont interrogés. L’appât est choisi après identification, jamais avant.' },
      { t: 'Situation type 5 : « J’ai trouvé une file dans la réserve de ma boutique »', x: 'Verdict : on traite sans attendre. Les denrées sont écartées, les emballages entamés fermés, et le gel placé loin de toute surface alimentaire. Le commerçant garde l’attestation avec ses documents d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des fourmis à Pontault-Combault : qui décide et qui règle la dépense ?',
    paras: [
      'Celui qui possède décide. À Pontault-Combault, **57,3 %** des ménages sont propriétaires du logement qu’ils occupent (Insee, 2023). S’ils vivent en maison, le choix leur revient pour la terrasse, l’auvent et le jardin. En copropriété, le partage est plus net encore : votre lot vous regarde, les parties communes passent par le **syndic**.',
      'Les locataires représentent **41,4 %** des ménages. Leur bailleur doit fournir un logement **décent**, sans infestation de nuisibles ni de parasites, selon l’article 6 de la loi du 6 juillet 1989. Un bois pourri ou un mur fissuré par lequel entre une colonie se signale donc au propriétaire, par écrit, avec une date et des images. Quand la cause se trouve dans la façon de stocker la nourriture, le raisonnement peut s’inverser.',
      'Pour une gaine, un hall ou un local commun, demandez au gestionnaire ce qui est prévu. La désinsectisation des parties communes compte parmi les **charges récupérables**, d’après service-public.fr. En cas de désaccord, l’ADIL renseigne gratuitement et un conciliateur de justice peut aider. Notre article [nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) propose d’autres exemples.',
    ],
  },
  faq: [
    { q: 'Mon jardin de Pontault-Combault est plein de fourmis : dois-je les faire traiter ?', a: 'Non, pas pour cette seule raison. Elles retournent la terre et font disparaître des débris. Regardez plutôt la façade : si aucune file ne la rejoint, gardez votre argent. Un traitement se discute quand une colonie entre dans la maison, creuse un bois ou s’installe contre un seuil.' },
    { q: 'À partir de combien de fourmis faut-il s’inquiéter dans une cuisine ?', a: 'Le nombre compte moins que la répétition. Dix ouvrières un soir de pique-nique ne prouvent rien. Trois qui reviennent chaque matin par la même fente indiquent un trajet établi. Exception : une seule fourmi jaune pâle et minuscule en appartement mérite déjà une photo.' },
    { q: 'Combien coûte un traitement contre les fourmis à Pontault-Combault ?', a: 'Un appartement est traité **dès 120 € TTC**. Pour un pavillon, une terrasse, un auvent ou un commerce, le tarif s’établit **sur devis**, et ce devis est gratuit. Dites-nous si un bois est touché : l’accès aux galeries change la durée du travail.' },
    { q: 'J’habite à deux pas de la forêt Notre-Dame : aurai-je toujours des fourmis ?', a: 'Dehors, sans doute, et c’est normal. À l’intérieur, rien ne vous y condamne. La forêt n’envoie pas ses colonies vers votre placard : ce sont les abords immédiats de la maison qui comptent. Un tas de bois reculé et un seuil jointif valent mieux qu’une barrière d’insecticide.' },
    { q: 'Les poteaux de mon auvent touchent la terre : est-ce un problème ?', a: 'Oui, à terme. Un pied de poteau qui boit l’humidité peut s’abîmer, et la fourmi charpentière creuse ce type de bois. Faites-le poser sur un support maçonné ou métallique. Si une poudre claire s’accumule déjà au sol, photographiez-la avant de la balayer.' },
    { q: 'Le Morbras attire-t-il les fourmis après une pluie ?', a: 'Non, ce n’est pas lui qu’il faut surveiller. Après une averse, il est plus utile de vérifier vos gouttières, vos bas de volets et le dessous de votre terrasse. C’est l’eau qui stagne dans le bois de la maison qui intéresse la charpentière, pas la proximité d’un cours d’eau.' },
    { q: 'Je loue un appartement au centre : dois-je prévenir le bailleur pour quelques fourmis noires ?', a: 'Prévenez-le si elles reviennent malgré le rangement ou si elles sortent d’un mur. Un message court, daté, avec une photo, vous protège. Précisez l’étage et la pièce. Pour deux ouvrières venues d’une jardinière, commencez par déplacer le pot et observer.' },
    { q: 'Mon voisin traite son terrain chaque année : dois-je faire pareil ?', a: 'Rien ne vous y oblige. Un traitement préventif de pelouse vise des colonies qui ne gênent personne et ne ferme aucune fissure. Consacrez plutôt une demi-heure à vos seuils et à vos fenêtres. Si une file entre malgré tout, elle vous montrera elle-même où intervenir.' },
    { q: 'Une fourmilière sous la balançoire des enfants : que faire ?', a: 'Commencez par déplacer le jeu de quelques mètres si c’est possible. Le nid reste en place et les enfants jouent ailleurs. Si le portique est scellé et que la colonie occupe exactement cette zone, envoyez-nous une vue d’ensemble : nous vous dirons si un traitement localisé se justifie.' },
    { q: 'Les bombes insecticides suffisent-elles pour une petite file ?', a: 'Elles donnent cette impression, car le carrelage se vide. L’université de Californie explique pourtant que les pulvérisations tuent les ouvrières visibles sans toucher au nid. Quant aux diffuseurs automatiques, ils n’atteignent pas les insectes cachés, note l’université du Kentucky. La file peut donc réapparaître.' },
    { q: 'Et si j’attends un mois avant d’appeler ?', a: 'Pour des fourmis de jardin restées dehors, vous pouvez attendre toute l’année. Pour une file intérieure régulière, un mois ne règle rien, puisque la reine continue de pondre. Pour une charpentière dans une poutre ou une pharaon en résidence, n’attendez pas.' },
    { q: 'Comment savoir si la sciure vient d’une fourmi ou d’un autre insecte du bois ?', a: 'Nous comparons la poudre, les trous et l’insecte lui-même. Une photo de la sciure seule laisse un doute ; ajoutez une fourmi capturée sous un verre. Notre [outil d’identification](/identifier-nuisible) aide à écarter quelques confusions avant que nous venions sonder la pièce.' },
    { q: 'Je suis en appartement avec balcon : la jardinière peut-elle abriter le nid ?', a: 'C’est une hypothèse à vérifier. Soulevez le bac et regardez les trous d’écoulement. Si des ouvrières en sortent, éloignez-le de la porte-fenêtre sans le vider dans la cour. Il arrive qu’une simple mise à distance interrompe les visites ; sinon, nous traitons à cet endroit.' },
    { q: 'Combien de temps dois-je laisser le gel en place ?', a: 'Le temps que le technicien vous indique, et sans y toucher. L’université de Californie parle de cinq à dix jours pour constater une nette baisse et de plusieurs semaines pour une colonie entière. Essuyer les gouttes au bout de deux jours reviendrait à interrompre le traitement.' },
    { q: 'Ma fille a deux ans et tout l’attire : où sera placé le produit ?', a: 'Dans des fentes, derrière un élément fixe ou en hauteur, jamais sur une surface de jeu. Dites-nous à quelle pièce elle a accès et où dorment vos animaux. Le technicien vous montre ensuite chaque emplacement. Pour toute question sur le produit, sa notice reste la référence.' },
    { q: 'Venez-vous en urgence le week-end à Pontault-Combault ?', a: 'Oui, l’équipe travaille tous les jours, soirées comprises. Appelez pour une vraie urgence : lit de bébé, cuisine professionnelle, insectes ailés qui sortent d’un mur. Pour une allée envahie, une photo par WhatsApp suffit, et la réponse sera peut-être de ne rien faire.' },
    { q: 'Traitez-vous les fourmis dans les locaux de la zone de Pontillault ?', a: 'Oui, nous intervenons dans les bureaux et les commerces. Le tri est le même qu’à la maison : parterre extérieur, salle de pause ou stock alimentaire n’appellent pas la même réponse. Un devis est préparé après description des lieux, et l’horaire est calé sur votre activité.' },
    { q: 'Peut-on boucher le trou avec du mastic dès aujourd’hui ?', a: 'Non, patientez. Fermer une entrée active prive l’appât de ses transporteuses et peut déplacer la file de quelques centimètres. Marquez l’endroit au crayon, laissez passer les ouvrières et gardez le mastic pour la fin. Le technicien vous dira quel produit convient à la fissure.' },
    { q: 'Et du côté de La Queue-en-Brie ou du Plessis-Trévise ?', a: 'Nous nous y rendons aussi. Ces deux communes du Val-de-Marne touchent Pontault-Combault et ont leur page : [fourmis à La Queue-en-Brie](/fourmis/la-queue-en-brie) et [fourmis au Plessis-Trévise](/fourmis/le-plessis-trevise). Pour Roissy-en-Brie, Émerainville ou Ozoir-la-Ferrière, téléphonez-nous ou partez de la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Vous m’avez conseillé de ne pas traiter, et elles sont entrées : que se passe-t-il ?', a: 'Rappelez-nous avec une nouvelle photo. Un avis donné sur une situation extérieure peut changer si la file franchit le seuil. Nous rouvrons la discussion, sans vous reprocher d’avoir patienté. La garantie d’un an ne concerne, elle, que les zones réellement traitées.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_PON, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Pontault-Combault (77340) : 7 réponses pour décider vite',
      points: [
        '**Au massif ou sur la pelouse ?** Laissez-les, elles travaillent la terre.',
        '**Une ou deux dans l’entrée ?** Rangez, puis observez trois matins de suite.',
        '**Une file qui revient ?** Un traitement par appât se justifie.',
        '**Jaune pâle et minuscule ?** Prévenez le gestionnaire et envoyez une photo.',
        '**De la sciure sous un bois ?** Il faut traiter la galerie et réparer la pièce.',
        '**Quel budget ?** Appartement dès 120 € TTC, devis gratuit pour le reste ([tarifs fourmis](/tarifs/fourmis)).',
        '**Et après ?** Un an de garantie sur les zones traitées, attestation comprise.',
      ],
    },
    barometre: 'Les mesures d’insectes et les délais cités viennent d’universités et d’encyclopédies référencées en bas de page. Les données de la ville décrivent son territoire et ses logements ; aucune ne compte les fourmis de Pontault-Combault.',
    interventionNote: 'Vous hésitez encore entre deux espèces ? Comparez vos photos à celles de la page [fourmis d’Île-de-France](/fourmis). Et si vous préférez un avis humain, écrivez-nous : dire « ne faites rien » fait aussi partie du métier.',
    methodes: {
      titre: 'Traitement anti-fourmis à Pontault-Combault : du plus léger au plus poussé',
      intro: 'Nous montons les marches une par une, et nous nous arrêtons dès que le problème est réglé. Une maison qui n’a besoin que d’un joint et d’un sécateur n’a pas à recevoir de produit.',
      items: [
        { t: 'Marche 1 : ranger et regarder', x: 'La nourriture est fermée, la table essuyée, la gamelle relevée. Vous photographiez le passage pendant trois jours. Cette étape ne coûte rien et elle évite de traiter une simple éclaireuse de printemps.' },
        { t: 'Marche 2 : couper les ponts', x: 'Branche contre un volet, paillis au ras de l’enduit, bûches sous une fenêtre : tout ce qui relie le terrain au mur est écarté. L’université de Californie donne ce conseil, et il s’applique sans aucun outil particulier.' },
        { t: 'Marche 3 : poser l’appât', x: 'Le gel est réservé aux files installées. Déposé dans la fente d’entrée ou derrière une plinthe, il voyage avec les ouvrières jusqu’à la reine. Tant que cela dure, aucun aérosol ne doit passer par là.' },
        { t: 'Marche 4 : traiter le nid', x: 'Lorsque la fourmilière se trouve sous une dalle mobile contre la maison ou dans une boiserie, le technicien intervient directement dessus. Il se limite à ce point et n’étend rien à la pelouse.' },
        { t: 'Marche 5 : remettre en état', x: 'Joint repris, câble calfeutré, bois changé ou relevé du sol. Le traitement règle la colonie présente ; cette dernière marche réduit les occasions pour la suivante. Une liste simple vous est laissée.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des fourmis à Pontault-Combault sans traiter pour rien',
      items: [
        { t: 'Un avis avant un devis', x: 'Vos photos sont examinées gratuitement. Si le jardin est seul en cause, nous vous le disons.' },
        { t: 'Une réponse par espèce', x: 'Noire, jaune, grande ou brune : la décision change, le produit et l’endroit aussi.' },
        { t: 'Des doses à leur place', x: 'Le technicien, certifié Certibiocide, traite un passage ou un nid, jamais une pelouse par principe.' },
        { t: 'Le bois pris au sérieux', x: 'Une charpentière nous amène à chercher l’eau. Vous savez quelle pièce faire réparer.' },
        { t: 'Un document pour la suite', x: 'Bailleur, syndic ou contrôle d’hygiène : l’attestation précise ce qui a été traité.' },
        { t: 'Des horaires de vie réelle', x: 'Du lundi au dimanche, le soir aussi, et en véhicule banalisé si vous préférez.' },
      ],
    },
    attente: {
      titre: 'Avant de nous appeler à Pontault-Combault : le test des trois matins',
      faire: [
        'Le premier soir, **essuyer** la table et fermer les paquets.',
        'Chaque matin, noter l’**heure** et le nombre approximatif d’ouvrières.',
        'Marquer au **crayon** le trou par lequel elles passent.',
        'Photographier une fourmi à côté d’une **règle**.',
        'Faire le **tour de la maison** et regarder ce qui touche la façade.',
      ],
      eviter: [
        'Vider une **bombe** dans la fente avant d’avoir une photo.',
        'Arroser la fourmilière d’**essence** ou de javel.',
        'Installer un **fumigène** dans la cuisine.',
        'Laver la piste juste avant notre **venue**.',
        'Attendre trois matins si une **fourmi pharaon** est probable.',
      ],
      note: 'Le test montre une file régulière sur le plan de travail ? L’article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous guide jusqu’à notre passage.',
    },
    tarifsIntro: 'À Pontault-Combault, le devis dépend de la décision prise : simple appât dans une pièce, nid à traiter sous une dalle, boiserie à sonder ou plusieurs logements à examiner. Une image de l’insecte, une du passage et une de la façade nous permettent de répondre.',
    garantie: {
      titre: 'Garantie fourmis à Pontault-Combault : ce qui est couvert, ce qui ne l’est pas',
      paras: [
        'La garantie dure **un an** et porte sur les zones traitées. Si nous avons appâté la baie du salon et que la même fourmi repasse par cette baie, c’est à nous de revenir et de compléter. L’attestation indique les endroits concernés ; gardez-la avec les photos du premier jour.',
        'Le parterre que nous avons laissé vivre n’est pas couvert, puisque rien n’y a été fait. Une fourmilière peut y réapparaître sans que ce soit un échec. De votre côté, trois réflexes aident : pas de bombe sur un appât, un bois abîmé réparé, un message dès que la file recommence.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bureaux et résidences de Pontault-Combault : fixer un seuil d’alerte',
      intro: 'Dans un lieu ouvert au public, on n’attend pas trois matins. Chaque activité a sa propre limite, et mieux vaut la définir avant la belle saison que devant un client.',
      items: [
        { t: 'Restaurants et commerces alimentaires', x: 'Seuil d’alerte : la première file près des denrées. Le règlement (CE) 852/2004 impose la maîtrise des nuisibles. Nous traitons hors service, à distance des aliments, et remettons une attestation.' },
        { t: 'Hôtels', x: 'La ville en compte trois, pour **266 chambres** (Insee). Seuil d’alerte : une ouvrière signalée deux fois dans la même chambre. Le personnel note le numéro et garde un spécimen sous adhésif transparent.' },
        { t: 'Bureaux', x: 'Seuil d’alerte : une file dans la salle de pause. La vaisselle est rangée le soir, les poubelles vidées, et l’intervention se fait quand les postes sont libres.' },
        { t: 'Syndics et bailleurs', x: 'Seuil d’alerte : deux logements touchés ou une seule fourmi jaune pâle confirmée. Nous examinons les parties communes et les appartements ouverts, puis indiquons lesquels traiter.' },
      ],
    },
    prevention: {
      titre: 'Garder les fourmis dehors à Pontault-Combault : cinq habitudes de propriétaire tranquille',
      items: [
        { t: 'Le tour du samedi', x: 'Au début du printemps, faites le tour de la maison une fois par semaine. Dix minutes suffisent pour voir une file rejoindre la façade.' },
        { t: 'La pile de bois à l’écart', x: 'Stockez les bûches sur des cales, loin du mur. Vous y gagnerez un bois plus sec et une façade visible.' },
        { t: 'Le pied des poteaux', x: 'Auvent, pergola, clôture : grattez la terre qui remonte contre le bois et laissez l’air circuler dessous.' },
        { t: 'Les pots de la terrasse', x: 'Décollez-les de la porte-fenêtre et videz les soucoupes. Un bac se soulève, une file sous un bac se repère.' },
        { t: 'La réserve du garage', x: 'Croquettes, sirops et graines vont dans des bacs fermés. Le garage communique parfois avec la cuisine par une simple gaine.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Pontault-Combault (77340) : trois situations où l’on n’observe plus',
      paras: [
        'Oubliez le test des trois matins dans trois cas : des fourmis dans un lit d’enfant, une file au milieu de denrées destinées à la vente, des insectes ailés qui sortent d’une boiserie ou d’un mur. Ce sont de vraies **urgences**. Éloignez l’enfant ou la nourriture, laissez la piste visible et décrochez votre téléphone.',
        'Le **07 68 07 72 19** répond du lundi au dimanche, et WhatsApp reçoit vos images. Notre exterminateur part de Saint-Maurice. Dites-lui d’emblée ce que vous avez déjà pulvérisé, même si vous n’en êtes pas fier : cette information change l’endroit où l’appât sera placé.',
      ],
    },
    mairieNote: 'Des fourmis dans un square, sur un trottoir ou dans une allée forestière de Pontault-Combault n’appellent en général aucun signalement. Pour un immeuble, écrivez au gestionnaire. La mairie n’a pas à intervenir dans un logement privé, sauf si un problème de salubrité dépasse la question des fourmis.',
  },
}
export default fiche
