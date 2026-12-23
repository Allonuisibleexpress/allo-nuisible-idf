import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78640',
  signes: {
    titre: 'Punaises de lit à Vélizy-Villacoublay : la visite prévol de votre chambre',
    intro: 'Un pilote fait le tour de l’appareil avant de décoller, toujours dans le même sens, même quand il est pressé. Votre lit mérite cette visite prévol. Six points, une lampe, cinq minutes.',
    items: [
      'Point 1, l’insecte adulte : plat, brun, entre cinq et sept millimètres. Dans une résidence du **Mail**, inspectez la charnière du canapé-lit autant que le matelas.',
      'Point 2, les larves : cinq stades, donc cinq gabarits. Si vous en voyez de tailles différentes, l’installation ne date pas d’hier.',
      'Point 3, les œufs : un millimètre, blancs, soudés au support. Dans un meublé récent, cherchez-les sous le lit, là où le bois aggloméré n’a pas reçu de revêtement.',
      'Point 4, les déjections : taches noires qui pénètrent le tissu. Regardez l’étiquette du matelas des deux côtés, c’est un bon témoin lumineux.',
      'Point 5, les piqûres : à reporter sur le carnet de bord avec la date. Un vol de nuit à l’hôtel la semaine précédente change l’interprétation ; notez-le aussi.',
      'Point 6, le foyer : si tout est réuni au même endroit, la visite s’arrête là. On ne décolle pas, on ne déplace rien, on appelle.',
    ],
  },
  chiffres: {
    titre: 'Vélizy-Villacoublay, tableau de bord : dix indicateurs pour situer le risque de punaises de lit',
    intro: 'La commune accueille des visiteurs par centaines et renouvelle vite ses jeunes habitants. Les cadrans ci-dessous viennent de l’Insee. Aucun ne s’appelle « punaises », mais tous aident à régler une surveillance.',
    lignes: [
      { i: 'Hôtels', v: '6 hôtels, 788 chambres', x: 'Un parc étonnant pour une ville de 23 011 habitants, dont 468 chambres en quatre étoiles : la clientèle voyage, ses bagages aussi.' },
      { i: 'Résidences de tourisme', v: '2 établissements, 660 places', x: 'Des appartements où l’on vit quelques semaines, avec cuisine, canapé et penderie : plus de cachettes que dans une simple chambre.' },
      { i: 'Habitants de 25 à 39 ans', v: '5 925, soit 25,7 %', x: 'Ils étaient 3 909 en 2012. Premier emploi, premier bail, premier canapé d’occasion : tout arrive la même année.' },
      { i: 'Logements d’une pièce', v: '1 484, soit 14,0 %', x: 'Le nombre a presque doublé depuis 2012, où l’on en comptait 757. Une pièce unique se traite en entier.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 476, soit 14,0 %', x: 'Un foyer sur sept vient de poser ses cartons. Le contrôle d’arrivée fait gagner un temps considérable par la suite.' },
      { i: 'Appartements', v: '10 188, soit 84,0 %', x: 'Avec si peu de maisons, presque chaque chambre a une voisine. On demande toujours qui dort derrière le mur.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '2 336, soit 22,4 %', x: 'Dans un immeuble récent, pensez aussi au parking, à la cave et au local vélos : on y dépose des meubles que l’on oublie.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '3 656, soit 35,0 %', x: 'La première tranche par son importance. Colonnes communes et chambres superposées guident l’ordre de l’inspection.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,7 ans', x: 'Presque le double des locataires, installés depuis 10,0 ans en moyenne. Deux rythmes de vie sur le même palier.' },
      { i: 'Logements vacants', v: '988', x: 'Un appartement vide entre deux occupants doit pouvoir être ouvert : demandez au bailleur qui détient les clés.' },
    ],
    note: 'Source : Insee, recensement de 2023 pour l’habitat, 1er janvier 2026 pour les hôtels et résidences de tourisme. Un grand nombre de chambres ne signifie pas un grand nombre d’infestations ; il invite seulement à regarder ses bagages.',
  },
  logements: {
    titre: 'Punaises de lit à Vélizy-Villacoublay : quel plan de traitement pour votre logement ?',
    intro: 'Chaque appareil a son manuel, chaque logement aussi. Celui-ci tient en six lignes. Il ne remplace pas le diagnostic, il vous évite d’improviser en l’attendant.',
    lignes: [
      { l: 'Studio en résidence pour jeunes actifs', risque: 'Lit-banquette, plan de travail, linge de la laverie', methode: '**Neige carbonique** sur le couchage, contrôle des studios mitoyens', preparer: 'Signaler au gestionnaire le numéro de l’étage' },
      { l: 'Deux-pièces d’un couple à Louvois', risque: 'Deux literies réunies, canapé, dressing', methode: 'Froid sur les meubles, vapeur sur les plinthes', preparer: 'Dire quel meuble vient de quel ancien logement' },
      { l: 'Quatre-pièces au Clos ou à Mozart', risque: 'Chambres d’enfants, gaine du couloir, tête de lit', methode: 'Protocole **mixte** après inspection des voisins', preparer: 'Fermer la chambre touchée sans la vider' },
      { l: 'Appartement neuf avec cave et parking', risque: 'Lit coffre, matelas entreposé au sous-sol', methode: 'Cryogénie, inspection de l’objet stocké', preparer: 'Laisser la cave telle quelle et en préparer la clé' },
      { l: 'Maison du Village ou de Vélizy-Bas', risque: 'Chambres de l’étage, bureau, escalier', methode: '**Vapeur sèche** sur le bois, froid sur la literie', preparer: 'Lister les chambres utilisées ces trois derniers mois' },
      { l: 'Appartement en résidence de tourisme', risque: 'Convertible, valise, rideau occultant', methode: 'Neige carbonique, contrôle des logements autour', preparer: 'Fermer les bagages et attendre dans le séjour' },
    ],
    fin: 'Studio et T1 : à partir de 290 € TTC, les deux passages compris. Les surfaces plus grandes sont chiffrées gratuitement, sur photos. Pour comprendre ce qui fait varier le montant, lisez la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Déplacements, colocation, sous-sols : le manuel vélizien contre les punaises de lit',
    intro: 'Sept fiches, rangées comme dans un classeur de bord. Vous n’aurez pas besoin de toutes, mais vous saurez où les trouver le jour où un voyant s’allume.',
    blocs: [
      {
        t: 'Deux appartements n’en font plus qu’un : l’année où l’on s’installe ensemble',
        paras: [
          'Elle louait un studio près du tramway, lui un meublé dans une commune voisine. Ils signent pour un deux-pièces, et la question du week-end devient : quel lit garde-t-on ? La bonne réponse ne dépend pas seulement du confort. Réunir deux foyers, c’est réunir deux passés de literie, deux canapés et deux séries de voyages.',
          'Avant le déménagement, passez une heure dans chaque logement avec la même lampe. Le lit retenu est inspecté, démonté, transporté sous film. **Le lit écarté l’est aussi**, car il ira chez un ami ou chez un acheteur. Si l’un de vous a eu des piqûres dans les mois précédents, c’est le moment d’en parler, autour d’un café plutôt que devant le camion.',
          'Dans le nouveau logement, laissez une cloison symbolique pendant deux semaines. Ses cartons d’un côté, les vôtres de l’autre, et rien sous le lit. Si une trace apparaît, vous saurez dans quelle direction chercher. Cette précaution ne vise pas à désigner un coupable ; l’Anses compte parmi les facteurs de risque les voyages, les meubles d’occasion et la location, ce qui décrit à peu près tout le monde à trente ans. L’important est d’agir vite. Une inspection de deux pièces à moitié meublées prend moins de temps que celle d’un appartement où tout a trouvé sa place. Et si le traitement des punaises de lit s’avère nécessaire, il se fera autour de cartons encore fermés, ce qui simplifie la préparation pour tout le monde. Pour vérifier un lit pas à pas, suivez [ce guide](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
        ],
      },
      {
        t: 'La laverie de la résidence : cinquante couettes, trois tambours',
        paras: [
          'Dans une résidence pour étudiants ou jeunes actifs, la laverie est la vraie place du village. On y pose son sac sur la table à plier, on y oublie une chaussette, on y attend son tour en bavardant. Le lavage chaud détruit l’insecte. Le problème se situe avant et après, dans le trajet.',
          'Descendez le linge suspect dans un sac fermé, versez-le directement dans le tambour et jetez le sac ou lavez-le avec le reste. Programmez 60 °C. Remontez ensuite le linge propre **dans un autre contenant**, jamais dans celui de l’aller. La table à plier, elle, peut attendre : on plie chez soi, sur le bureau dégagé.',
          'Si vous découvrez un insecte dans la laverie même, ne l’écrasez pas avant de l’avoir photographié. Prévenez le gestionnaire avec l’heure et la machine utilisée. Il pourra faire vérifier la pièce, afficher une consigne sobre et inviter chacun à contrôler son lit. Seuls les studios où l’on trouve une trace auront besoin d’un traitement des punaises de lit. Dans ce genre de bâtiment, l’information circule vite, ce qui peut être une chance si elle est exacte. Proposez une phrase simple : « une punaise de lit a été trouvée, regardez vos matelas, signalez toute trace à l’accueil ». Les pièces très délicates demandent un autre circuit, décrit dans l’article sur les [vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Costume, uniforme, robe de cérémonie : ce qui ne supporte pas 60 °C',
        paras: [
          'Ville de sièges, de laboratoires et d’une base aérienne, Vélizy habille du monde en vêtements qui ne passent pas en machine. Or le conseil universel, laver à 60 °C, laisse désemparé devant une veste doublée ou une tenue de cérémonie. Pas de panique : ces pièces vivent dans une penderie, pas dans un lit, et l’on peut les gérer sans les abîmer.',
          'Commencez par la distance. Une penderie collée au matelas se vide en partie : gardez dehors ce que vous portez cette semaine, enfermez le reste dans des housses zippées. Inspectez ensuite chaque vêtement à la lumière du jour, sous le col, le long des ourlets et dans les poches. **Un vêtement examiné et sain se met de côté, sous housse**, et n’a plus à être manipulé.',
          'Pour les articles qui portent une trace, demandez conseil avant d’essayer un procédé trouvé en ligne. Une petite pièce qui supporte le froid peut séjourner dans un congélateur à −20 °C pendant 72 heures au moins, bien emballée. Si vous confiez un vêtement à un pressing, prévenez la personne au comptoir et transportez-le en sac fermé ; elle vous en saura gré. Enfin, pensez au porte-habits de voyage : sa housse a pendu dans des armoires d’hôtel et retourne chaque semaine à côté de vos chemises. Retournez-la, brossez-la, aérez-la loin du lit. Un cintre dans la salle de bains fera très bien l’affaire pour la nuit.',
        ],
      },
      {
        t: 'Un matelas à la cave « en attendant » : le sous-sol n’est pas une solution',
        paras: [
          'L’immeuble est récent, la cave est sèche, et le vieux matelas prend de la place. On le descend un dimanche, on ferme la porte, on l’oublie. Deux ans plus tard, un neveu cherche un lit pour son premier studio. Il ouvre la cave, se réjouit, et l’histoire repart avec un objet dont plus personne ne connaît l’état.',
          'Un sous-sol ne tue rien. Il prive seulement l’insecte de repas, et une punaise adulte supporte cette attente plusieurs mois. Il peut aussi mettre en contact des affaires qui ne se seraient jamais rencontrées : les grillages entre caves n’arrêtent ni un drap qui dépasse ni un sommier appuyé contre celui du voisin. **Un matelas suspect reste donc dans la chambre où il a servi.**',
          'Si le mal est fait, ne remontez pas tout. Prenez une photo de la cave telle qu’elle est, notez la date du dépôt et signalez-la lors de la demande de devis. Le technicien examinera l’objet sur place et vous dira s’il peut être conservé. Même logique pour le box du parking, où l’on entasse canapé et tapis avant une vente. Étiquetez ce que vous stockez : origine, date, « inspecté » ou « à voir ». Ce petit papier évitera à quelqu’un une mauvaise surprise, et ce quelqu’un sera peut-être vous. Le dossier [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) aide à décider.',
        ],
      },
      {
        t: 'Partir en mission le mardi, rentrer le jeudi : le sac toujours prêt',
        paras: [
          'Pour une partie des Véliziens, le bagage cabine ne se défait plus. Il contient une trousse, deux chemises, un chargeur, et attend près du lit le prochain départ. Cette efficacité a un revers. Un sac qui passe d’un hôtel à une chambre conjugale sans jamais être retourné transporte tout ce qu’on y a laissé entrer.',
          'Créez une aire de stationnement. Un crochet dans l’entrée, un tiroir pour la trousse, une housse pour le sac. Au retour, consacrez-lui trois minutes : fond ouvert, doublure éclairée, roulettes essuyées. **Le linge de la mission va au tambour, pas à la corbeille de la chambre.** À l’hôtel, faites l’inverse du réflexe habituel et laissez le bagage sur une surface dure, à distance du lit.',
          'Si votre entreprise vous loge régulièrement au même endroit, vous disposez d’un poste d’observation. Demandez la même chambre, prenez une photo du sommier au premier séjour, comparez au suivant. Un changement se signale à la réception et à la personne qui réserve pour l’équipe : d’autres collègues dorment là. Une photo datée vaut mieux qu’une impression, surtout quand trois semaines séparent deux séjours. Et si l’insecte est confirmé chez vous après un voyage, dites-nous la date de la dernière mission. Elle aide à estimer où en est le cycle, puisque les œufs éclosent en 7 à 15 jours. Pour les trajets en train ou en avion, l’article [transports](/blog/punaises-de-lit-transports-en-commun) remet le risque à sa juste place.',
        ],
      },
      {
        t: 'Gouvernante, réception, maintenance : une alerte à l’hôtel se gère en équipe',
        paras: [
          'Six hôtels et deux résidences de tourisme accueillent les visiteurs du pôle d’activités : 788 chambres d’un côté, 660 places de l’autre. Dans ces maisons, la première personne à voir une punaise n’est pas le directeur. C’est celle qui fait les lits. Donnez-lui le droit d’arrêter une chambre sans demander trois autorisations. Dans l’urgence d’un samedi complet, ce droit évite de relouer un lit douteux par simple manque d’interlocuteur.',
          'Écrivez une procédure d’une page. Qui bloque la chambre dans le logiciel, qui prévient la maintenance, qui parle au client. Ajoutez un plan des chambres voisines, au-dessus, en dessous, de chaque côté. **On ne reloge jamais un client dans une chambre contiguë**, et son bagage l’accompagne fermé. Le linge est ensaché sur place avant de prendre l’ascenseur de service.',
          'La cryogénie se prête bien à ce contexte, parce que la neige carbonique ne laisse pas de résidu sur la literie. Nous traitons la chambre concernée, vérifions ses voisines, revenons entre dix et quinze jours plus tard, puis remettons une attestation par chambre. Notez dans le registre la date de remise en service et le nom de la personne qui a contrôlé. À la prochaine question d’un client ou d’une plateforme, vous répondrez avec un document. Notre page [professionnels](/professionnels) présente cette organisation, et l’article [location courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) la complète pour les meublés.',
        ],
      },
      {
        t: 'Le jeune locataire, le propriétaire âgé et l’art de se parler sur un palier',
        paras: [
          'D’un côté, un locataire de vingt-huit ans arrivé en septembre. De l’autre, une propriétaire installée depuis bientôt vingt ans. Ils partagent un mur, une gaine et un paillasson. Le premier règle tout par messagerie, la seconde préfère que l’on sonne. Une punaise de lit les oblige à s’entendre sur la manière de se prévenir.',
          'Adaptez-vous à l’autre. Un mot glissé sous la porte avec un numéro de téléphone, écrit gros, rassure davantage une personne âgée qu’un visage inconnu à dix-neuf heures. Pour un jeune voisin rarement là, un message avec une photo suffit. Dans les deux cas, donnez la même information : **ce que vous avez trouvé, quand le technicien vient, ce qu’il faut regarder**. Proposez votre aide pour soulever un matelas, si elle est la bienvenue.',
          'Ne transformez pas cette conversation en enquête. Savoir qui a commencé n’avance à rien ; savoir qui doit être inspecté fait gagner des semaines. Le bailleur du premier et le syndic de la seconde seront informés chacun par leur canal, avec les mêmes dates, afin que les deux inspections puissent tomber le même jour. Le traitement des punaises de lit s’arrête aux logements atteints, mais l’attention, elle, profite aux deux. Et il n’est pas rare qu’après cet épisode les voisins gardent leurs numéros respectifs, ce qui rendra service pour bien d’autres choses.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Plan de vol type d’un traitement des punaises de lit à Vélizy-Villacoublay',
    intro: 'Exemple type : un couple vient de réunir ses meubles dans un deux-pièces de Louvois. Trois semaines après l’emménagement, elle se réveille avec des marques et trouve une mue dans le canapé.',
    etapes: [
      { t: 'Avant le départ', x: 'Une photo de la mue et du canapé part au 07 68 07 72 19. Nous demandons d’où viennent les meubles et depuis quand ils cohabitent.' },
      { t: 'Le plan', x: 'Devis écrit et gratuit : canapé, lit, dressing, deux dates. Le bailleur en reçoit une copie, avec le signalement du couple.' },
      { t: 'L’embarquement', x: 'Linge à 60 °C, sacs fermés, cartons encore clos laissés tels quels. Personne ne dort ailleurs, le canapé ne quitte pas le séjour.' },
      { t: 'Le premier vol', x: 'Le canapé est ouvert, retourné, traité par le froid. Le lit montre un début d’installation, il est traité aussi. La vapeur termine les plinthes.' },
      { t: 'L’escale', x: 'Entre dix et quinze jours. Les œufs restants éclosent, le couple note ce qu’il observe. Aucune bombe, aucun produit ajouté.' },
      { t: 'Le retour au sol', x: 'Second passage, vérification, attestation remise au couple et au bailleur. Le compteur de la garantie tourne pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise contre les punaises de lit à Vélizy : la liste de contrôle en six cases',
    intro: 'Dans un cockpit, une case non cochée interdit le décollage. Soyez aussi strict avec une société de désinsectisation. Il vaut mieux perdre une heure au téléphone qu’un mois avec la mauvaise méthode.',
    criteres: [
      { t: 'Case 1 : identification faite', x: 'Votre photo a été regardée, l’insecte nommé. Sans cela, on traite une supposition.' },
      { t: 'Case 2 : montant communiqué', x: 'Le prix vous parvient avant toute visite. En studio et en T1, le nôtre part de **290 € TTC** ; pour le reste, un devis gratuit.' },
      { t: 'Case 3 : deux dates inscrites', x: 'La première intervention et son contrôle, dix à quinze jours après. Les deux passages sont compris chez nous, vérifiez ailleurs.' },
      { t: 'Case 4 : équipage certifié', x: 'Le technicien appelé à manier un insecticide professionnel détient le **Certibiocide**. L’exterminateur le montre à l’arrivée, comme une carte de métier.' },
      { t: 'Case 5 : instruments adaptés', x: 'Neige carbonique, vapeur sèche, insecticide ou protocole mixte : on doit vous dire lequel et pourquoi, en termes compréhensibles.' },
      { t: 'Case 6 : journal de bord remis', x: 'Attestation et garantie écrite d’un an. Un bailleur, un employeur ou un hôtelier demandera ces deux pièces.' },
    ],
  },
  faq: [
    { q: 'Que faire de ses costumes et vêtements délicats en cas de punaises de lit ?', a: 'Examinez-les un par un à la lumière du jour, sous le col, dans les poches et le long des ourlets, puis placez les pièces saines sous housse fermée. Celles qui portent une trace doivent rester à part, dans un sac étanche, le temps d’un conseil. Une laverie ou un pressing doit être averti avant de recevoir un vêtement suspect.' },
    { q: 'La laverie commune peut-elle contaminer mon linge ?', a: 'Un cycle à 60 °C détruit les insectes présents dans le linge. Le risque se situe plutôt dans le sac de transport et sur la table où l’on trie. Versez votre linge directement dans le tambour, utilisez un second sac propre pour remonter et pliez chez vous. Si vous voyez un insecte sur place, photographiez-le et prévenez le gestionnaire.' },
    { q: 'Mon entreprise peut-elle vérifier l’hôtel où elle loge ses salariés ?', a: 'Elle peut demander à l’établissement comment il contrôle ses chambres, à quelle fréquence et s’il conserve un registre. Elle peut aussi inviter les salariés à signaler toute trace avec une photo et un numéro de chambre. En cas d’alerte, il convient de changer d’étage et d’inspecter le bagage avant le retour à la maison, plutôt que d’attendre des piqûres.' },
    { q: 'Les punaises peuvent-elles passer d’une cave à l’appartement ?', a: 'Pas en nombre et pas d’elles-mêmes sur plusieurs étages, faute de dormeur pour les attirer en bas. C’est l’objet remonté qui pose problème : un matelas, un fauteuil, un sac de couvertures. Inspectez-le au sous-sol, à la lampe, avant de prendre l’ascenseur. Si une cave voisine contient une literie abandonnée, signalez-la au syndic ou au bailleur.' },
    { q: 'Nous emménageons ensemble : lequel de nos deux lits garder ?', a: 'Celui dont vous connaissez l’histoire et qui s’inspecte le mieux : sommier à lattes visibles, matelas sans accroc, peu de tissu agrafé. Contrôlez les deux avant de choisir, dans leur logement d’origine. Si l’un montre des traces, faites-le traiter sur place et reportez le transport. Protégez ensuite le matelas retenu avec une housse intégrale claire.' },
    { q: 'Peut-on être traité entre deux missions professionnelles ?', a: 'Oui, si les deux passages sont fixés dès le devis. Donnez-nous vos jours de présence ; nous intervenons aussi le soir et le week-end, sans majoration. Un proche ou un voisin peut ouvrir si vous êtes absent, à condition que le linge soit prêt et les lits accessibles. Gardez votre valise de mission hors de la chambre entre les deux visites.' },
  ],
}
export default plus
