import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77333',
  signes: {
    titre: 'Punaises de lit à Nemours : six images à comparer avec ce que vous venez de trouver',
    intro: 'Vous tenez un insecte au bout d’un mouchoir, ou une taie tachée dont vous ne savez que penser. Comparez calmement, à la lumière du jour. Dans une maison nemourienne, vieux bois et tissus épais lui offrent de bonnes planques.',
    items: [
      'Un corps rond et plat, strié en travers, sans ailes utiles. Dans une maison à **pans de bois**, on la surprend au dos de la tête de lit, là où elle touche le mur.',
      'Translucides au départ, plus foncées à chaque mue. Faites glisser une feuille blanche sous la couture du matelas, tapotez : les petites tombent sur le papier.',
      'On dirait des perles de colle séchée, un millimètre à peine. Vérifiez les nœuds et les fentes du bois, les trous de clous, le revers de l’étiquette du sommier.',
      'De petits cratères d’encre sur un tissu, une traînée sur du bois verni. Si la marque s’étale au coton mouillé, prenez-la en photo avant de nettoyer le reste.',
      'Elles arrivent sans bruit : aucun bourdonnement, aucune douleur sur le moment. Au réveil, comparez les zones restées découvertes avec celles que couvrait le pyjama.',
      'Le nid n’en est pas vraiment un : juste un recoin où tout s’accumule. Au **Mont Saint-Martin**, il se tient parfois dans la glissière du volet intérieur ou du convertible.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Nemours : le logement local mesuré en dix lignes',
    intro: 'Vieilles pierres d’un côté, grand ensemble de l’autre, hôtels en bord de route : Nemours cumule trois décors que l’on trouve d’habitude séparément. L’Insee les chiffre. À nous d’expliquer ce que chacun change pour la recherche de l’insecte.',
    lignes: [
      { i: 'Logements d’avant 1919', v: '876, soit 15,8 %', x: 'Colombages, planchers cloués, plinthes refaites trois fois : la lampe et la patience comptent plus que le produit.' },
      { i: 'Logements achevés de 1971 à 1990', v: '1 596, soit 28,9 %', x: 'La tranche la plus fournie du parc : murs réguliers, gaines continues, appartements empilés à l’identique.' },
      { i: 'Logements HLM loués vides', v: '1 913, soit 34,3 % des ménages', x: 'Un interlocuteur unique par bâtiment, ce qui permet de regarder plusieurs portes dans la même journée.' },
      { i: 'Ancienneté moyenne de ces locataires', v: '12,1 ans', x: 'On a eu le temps de se connaître entre voisins : un mot échangé sur le palier vaut une enquête.' },
      { i: 'Logements vacants', v: '841, contre 521 en 2012', x: 'Plus de volets clos, donc plus de reprises : chaque réouverture appelle un tour de lampe dans les chambres.' },
      { i: 'Hôtels au 1er janvier 2026', v: '3 établissements, 184 chambres', x: 'Des dormeurs différents chaque soir : une chambre se surveille au rythme des départs, pas une fois par an.' },
      { i: 'Personnes vivant seules', v: '2 411, soit 43,2 % des ménages', x: 'Le fauteuil du soir remplace parfois le lit. Inspectez les deux, le premier d’abord s’il est rembourré.' },
      { i: 'Familles monoparentales', v: '745, soit 13,3 % des ménages', x: 'Le salon y sert parfois de chambre au parent. Le convertible devient alors un vrai lit, à traiter comme tel.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '135, contre 88 en 2012', x: 'Une maison ouverte le vendredi, fermée le dimanche : l’insecte y attend, personne n’observe ses traces.' },
      { i: 'Habitants de moins de 15 ans', v: '2 528, soit 19,6 %', x: 'Peluches, cabanes de couvertures, matelas par terre : un tri à faire avec eux, comme un jeu.' },
    ],
    note: 'Source : Insee, recensement 2023, et hôtels recensés au 1er janvier 2026. Un logement ancien ou vacant n’est pas un logement infesté ; il se contrôle seulement d’une autre manière. Les enquêtes nationales sur l’insecte sont résumées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit : comment nous traitons les logements de Nemours, du château au Mont Saint-Martin',
    intro: 'Le froid, la vapeur et le produit ciblé ont chacun leur domaine. Ce tableau montre lequel nous sortons en premier de la camionnette, selon l’adresse.',
    lignes: [
      { l: 'Maison à colombages du vieux bourg', risque: 'Assemblages, fentes de poutres, lit adossé au bois', methode: '**Vapeur sèche** lente dans chaque joint, froid sur la literie', preparer: 'Décrocher cadres et tentures proches du lit' },
      { l: 'Appartement du Mont Saint-Martin', risque: 'Plinthes, prises, mur commun avec la chambre d’à côté', methode: 'Protocole **mixte**, contrôle au-dessus et au-dessous', preparer: 'Donner au bailleur la date et le numéro de l’étage' },
      { l: 'Chambre d’hôtel sur l’axe de l’ancienne nationale', risque: 'Tête de lit fixe, porte-bagages, fauteuil', methode: '**Neige carbonique**, sans résidu sur les tissus', preparer: 'Sortir la chambre du planning, garder le linge en sac' },
      { l: 'Maison achetée après une longue fermeture', risque: 'Lit laissé sur place, placards, lames de parquet', methode: 'Inspection complète avant travaux, vapeur si besoin', preparer: 'Rétablir l’électricité, ne rien évacuer avant la visite' },
      { l: 'Maison de quai avec chambre d’amis', risque: 'Canapé-lit, édredon, valise de passage', methode: 'Froid sur les textiles, contrôle des autres chambres', preparer: 'Isoler l’édredon, laver les draps à 60 °C' },
      { l: 'Deux-pièces d’une personne seule', risque: 'Fauteuil, plaid, tapis de lit', methode: 'Froid sur le fauteuil et le lit, vapeur au sol', preparer: 'Laisser le fauteuil à sa place habituelle' },
    ],
    fin: 'Aucun de ces portraits ne remplace une description de votre part. Un cliché du couchage et trois phrases suffisent pour orienter le choix, sans engagement. Pour comprendre la composition d’un tarif, voyez la page [prix d’un traitement contre les punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Nemours et les punaises de lit : guide d’une ville de bois, d’étapes et de grands immeubles',
    intro: 'Longtemps, on s’est arrêté à Nemours pour une nuit sur la route des vacances. L’insecte aussi aime les étapes. Voici comment abréger son séjour, dans sept situations typiques de la vallée du Loing.',
    blocs: [
      {
        t: 'Une maison à pans de bois se lit comme un meuble géant',
        paras: [
          'Autour de l’église Saint-Jean-Baptiste, certaines façades ont des siècles. À l’intérieur, rien n’est droit : le plancher penche, la plinthe suit comme elle peut, un jour s’est ouvert entre la poutre et le plâtre. L’insecte, plat comme un ongle, voit là un choix de chambres. Pourtant **il ne s’éloigne guère du dormeur**. Inutile donc de sonder toute la charpente ; commencez à un mètre du lit et tournez autour.',
          'La méthode qui convient au bois est la lenteur. Un jet de vapeur sèche passé trop vite ne chauffe que la surface. Notre technicien suit la fente centimètre après centimètre, revient sur les nœuds, insiste aux angles. La vapeur contient très peu d’eau, ce qui permet d’épargner les vieux assemblages. Les matelas, les oreillers et les tapis relèvent, eux, de la neige carbonique.',
          'Avant notre passage, résistez à l’envie de reboucher. Un joint posé sur une fente habitée enferme une partie de la colonie et masque ses traces, alors qu’un adulte peut patienter plusieurs mois. Traitez d’abord, attendez la seconde visite, bouchez ensuite. Vous gagnerez en confort et vous saurez ce qu’il y avait derrière. Pour les escaliers, même logique : seules les marches proches d’une chambre touchée méritent un examen serré, le reste se parcourt à la lampe. L’article sur la [vapeur sèche contre les punaises](/blog/vapeur-seche-punaises-de-lit) décrit le geste en détail.',
        ],
      },
      {
        t: 'Au Mont Saint-Martin, la première aide habite peut-être en face',
        paras: [
          'Ce grand ensemble, construit entre 1965 et 1979, loge un peu plus de trois mille personnes. Les locataires HLM de Nemours restent en moyenne douze ans dans leur logement. Cela crée des habitudes précieuses : on sait qui travaille de nuit, qui reçoit ses petits-enfants, qui vient d’emménager. **Cette mémoire de palier vaut mieux qu’un formulaire** pour comprendre d’où vient une infestation.',
          'Utilisez-la avec tact. Demandez « avez-vous des piqûres, vous aussi ? », et non « cela vient-il de chez vous ? ». Si deux ou trois foyers répondent oui, écrivez ensemble au bailleur, avec la liste des étages et une photo par logement. Un traitement des punaises de lit demandé par trois foyers à la fois se planifie plus aisément que cinq appels dispersés sur un mois, et les visites peuvent se suivre dans la même journée.',
          'Prévoyez aussi le voisin qui n’ouvrira pas. Il travaille, il a honte, il comprend mal le courrier. Proposez de lui expliquer, d’être présent, de traduire. Un seul appartement oublié peut relancer le problème après des semaines d’efforts. En attendant, chacun garde ses meubles chez soi et ses matelas hors des paliers. Prévenez également le nouvel arrivant du mois : il ignore l’histoire de l’immeuble et installe peut-être son lit contre le mur concerné. Nos conseils pour le [logement social](/blog/punaises-de-lit-hlm-logement-social) détaillent cette coordination.',
        ],
      },
      {
        t: 'Trois hôtels, 184 chambres : l’art de repérer avant le petit déjeuner',
        paras: [
          'La nationale 7 a fait de Nemours une étape, l’autoroute a pris le relais. Un hôtel de passage voit défiler des bagages venus de partout, et le personnel dispose de quelques minutes par chambre. On ne lui demande pas de démonter les sommiers. On lui demande **de regarder toujours les trois mêmes points** : l’angle du matelas côté fenêtre, le haut de la tête de lit, le bord du porte-bagages.',
          'Un code discret aide l’équipe. Une fiche retournée, un point de couleur sur le tableau de service, et la chambre sort des ventes jusqu’à vérification. Celles qui la touchent, à gauche, à droite, au-dessus et au-dessous, sont regardées le matin même de l’alerte. Notez aussi le numéro de la chambre précédente si le client en a changé pendant son séjour. Le client, lui, est relogé ailleurs dans le bâtiment et ses affaires ne transitent pas par le couloir ouvertes.',
          'Pour le traitement, la neige carbonique a un avantage pratique : elle ne laisse ni humidité ni film de produit sur les tissus. L’attestation datée permet ensuite de répondre à un voyageur inquiet avec un document plutôt qu’avec des excuses. Bureaux, foyers, hébergements : la page [professionnels](/professionnels) présente cette organisation, et l’article [punaises de lit introuvables](/blog/punaises-de-lit-introuvables-goulotte-hotel) raconte une cachette surprenante.',
        ],
      },
      {
        t: 'Acheter une vieille maison : la première nuit sur un matelas au milieu du chantier',
        paras: [
          'Nemours compte 841 logements vacants, soit bien plus qu’il y a dix ans. Certains trouvent un acheteur séduit par une cheminée et un escalier. On signe, on prend les clés, on dort sur place dès le vendredi parce que les travaux commencent le samedi. Dans l’enthousiasme, personne ne pense que **l’ancien lit, resté dans la chambre du fond, a peut-être gardé des locataires**.',
          'Accordez une heure à la maison avant de lui confier votre sommeil. Ouvrez les volets, regardez le lit abandonné, les placards, les plinthes de la pièce où l’on dormait. Pas de trace ? Très bien, installez-vous dans une autre pièce tout de même, sur une literie apportée dans sa housse. Des traces ? Ne tirez pas ce lit dans l’escalier : il faut d’abord l’emballer, et idéalement traiter la chambre.',
          'Le calendrier des travaux gagne à intégrer ce point, au même titre que l’électricien : un éventuel traitement des punaises de lit passe avant la ponceuse. On inspecte, on traite, puis on ponce, on peint, on pose. Dans l’ordre inverse, il faudrait revenir dans une pièce terminée. Une maison vide se prête bien à l’intervention, puisque rien ne gêne l’accès aux murs. Si aucune trace n’apparaît mais que l’histoire du logement vous inquiète, demandez un devis de [détection canine](/blog/detection-canine-punaises-de-lit).',
        ],
      },
      {
        t: 'Costumes, tentures, friperie : le tissu ancien mérite un passage au froid',
        paras: [
          'Le premier week-end de juillet, la fête médiévale sort les capes, les bliauds et les chausses de leurs malles. On se les prête, on les stocke en tas, on les rapporte chez soi pour les recoudre. Un vêtement ne nourrit pas la punaise de lit, il la transporte. Le vrai danger se trouve là où ces étoffes ont été rangées : **au pied d’un lit, dans une chambre qui sert de réserve**.',
          'La règle vaut pour toute la garde-robe de seconde main, rideaux et couvre-lits compris. À l’arrivée, le sac reste fermé jusqu’à la machine. Ce qui supporte 60 °C y va directement. La laine épaisse, le velours ou le cuir décoré passent au congélateur, à −20 °C, pendant 72 heures au moins, si la taille de l’appareil le permet. Le reste se contrôle à la lampe, ourlet après ourlet.',
          'Pour une association, une malle hermétique étiquetée par famille simplifie tout. On sait qui l’a eue en dernier et l’on évite de mélanger les lots. Si quelqu’un découvre une punaise, il suffit de contacter les personnes de la liste. Ne vaporisez pas d’insecticide sur une étoffe que l’on portera à même la peau : lisez plutôt notre guide pour [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Le fauteuil du soir : quand la chambre est propre et le salon coupable',
        paras: [
          'Plus de quatre ménages nemouriens sur dix ne comptent qu’une personne. Le soir, le plaid, la télévision, un livre ; on s’assoupit à vingt-deux heures et l’on gagne son lit à une heure. Trois heures immobile dans le même siège, chaque nuit, cela suffit pour nourrir une colonie. Le lendemain, on fouille le matelas, on ne trouve rien, et l’on conclut trop vite à une allergie.',
          'Retournez le fauteuil sur un drap clair. Le voile noir agrafé dessous cache un vide rempli de recoins ; éclairez-le à travers, cherchez des points, des peaux, un mouvement. Glissez les doigts, avec prudence, dans l’espace entre l’assise et l’accoudoir. **Ce sont les zones chaudes, sombres et proches du corps**, les mêmes que l’insecte apprécie dans un lit.',
          'Si le coupable est bien là, le fauteuil reste au salon. Le traitement des punaises de lit s’applique aussi à lui, malgré le nom de l’insecte. Évitez de vous installer ailleurs, car vous seriez suivi. Le froid pénètre les plis et les coutures sans détremper la mousse, si bien que le siège n’a pas à finir sur le trottoir. Le lit, même intact, est contrôlé lors des deux passages. Voyez aussi notre page sur les [punaises de lit dans un canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'La maison du week-end : ce qui se passe entre le dimanche et le vendredi',
        paras: [
          'L’Insee recense ici 135 résidences secondaires et logements occasionnels. On y vient pour le Loing, la forêt, les parents. Puis on tourne la clé. L’inconvénient est simple : **aucune surveillance n’a lieu en votre absence**. Une piqûre du samedi, notée nulle part, semble nouvelle deux semaines plus tard.',
          'Laissez sur place un carnet accroché près de la porte. Y figurent les dates, les personnes, les chambres occupées, toute démangeaison. Faites les lits en blanc. En partant, tirez les draps vers le pied, pour que le matelas soit visible en entier à l’arrivée suivante. Et ne ramenez pas le linge sale dans le coffre sans sac : il ferait le trajet jusqu’à votre résidence principale.',
          'Fermer la maison tout l’hiver ne règle rien. L’adulte jeûne des mois, et le froid d’une chambre non chauffée n’a rien de comparable avec celui d’un congélateur. Un traitement des punaises de lit se programme donc comme un entretien : deux week-ends séparés de dix à quinze jours, au même tarif que la semaine, avec quelqu’un pour ouvrir. Prévenez aussi ceux à qui vous prêtez les clés.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Nemours : une infestation de punaises de lit traitée en six temps dans une maison du centre',
    intro: 'Prenons, à titre d’exemple, une maison étroite sur trois niveaux, planchers anciens, deux chambres. Un couple y vit, le salon est au premier, un oncle a occupé le second en septembre.',
    etapes: [
      { t: 'L’enquête du soir', x: 'Le couple inspecte du haut vers le bas. Des points noirs suivent une planche, au second. La chambre du premier ne montre rien, mais elle reste sur la liste.' },
      { t: 'Le contact', x: 'Une photo de la planche, une autre du lit, un appel au 07 68 07 72 19. Nous demandons l’âge du plancher et la largeur de l’escalier, puis chiffrons par écrit.' },
      { t: 'La mise en ordre', x: 'Les draps tournent à 60 °C, les tentures sont décrochées et ensachées sur place. Aucun meuble ne descend d’étage, même le petit fauteuil de l’oncle.' },
      { t: 'L’intervention', x: 'Vapeur sèche dans les lames et les montants du lit, froid sur le matelas et le fauteuil. Le premier étage est inspecté avant et après.' },
      { t: 'La seconde visite', x: 'Elle tombe dix à quinze jours après, quand les œufs restants ont éclos. Les fentes les plus profondes sont reprises. Le prix annoncé au départ la comprenait déjà.' },
      { t: 'Le temps de reboucher', x: 'Une fois le calme revenu, le couple fait mastiquer les joints. L’attestation rejoint le dossier de la maison, sous garantie pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Six bonnes raisons de dire oui, ou non, à une entreprise anti-punaises de lit à Nemours',
    intro: 'Au sud du département, on craint parfois d’avoir à accepter ce qui se présente. Gardez vos exigences : elles tiennent en six lignes et se vérifient avant le premier rendez-vous.',
    criteres: [
      { t: 'Le trajet ne change pas le prix annoncé', x: 'Exigez un total écrit, connu avant que la camionnette ne prenne l’A6. Notre base est de **290 € TTC** pour un studio ou un T1 ; une maison est chiffrée gratuitement.' },
      { t: 'La visite de contrôle a déjà une date', x: 'Deux passages, dix à quinze jours d’écart, fixés ensemble. Si la seconde date reste floue, le traitement l’est aussi.' },
      { t: 'Le bois ancien est pris au sérieux', x: 'Demandez comment seront traités vos colombages ou vos parquets. Une société de désinsectisation habituée au bâti ancien vous parlera de vapeur sèche et de temps passé.' },
      { t: 'Le certificat est montré, pas récité', x: 'Le **Certibiocide** est un document nominatif. L’exterminateur qui se présente chez vous doit pouvoir le sortir de sa poche.' },
      { t: 'Le week-end reste au tarif normal', x: 'Une urgence du samedi soir ne justifie aucune surprise. Chez nous, soirées, samedis et dimanches se paient comme un mardi matin.' },
      { t: 'La fin est aussi claire que le début', x: 'Une attestation datée et une garantie d’un an, avec la liste des pièces. Un bailleur, un acquéreur ou un voyageur peut vous la demander.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit abîment-elles les poutres et les colombages ?', a: 'Non, elles ne mangent pas le bois. Elles utilisent les fentes pour se cacher et pondre, puis sortent la nuit vers le dormeur. Les galeries et la sciure ont une autre origine, à faire examiner à part. Dans une maison ancienne de Nemours, nous traitons les joints proches du lit à la vapeur sèche, qui apporte très peu d’humidité.' },
    { q: 'J’ai dormi dans un hôtel de passage et j’ai des boutons : ma voiture est-elle concernée ?', a: 'Peut-être, si la valise y est restée ouverte ou si des vêtements portés ont traîné sur la banquette. Contrôlez les coutures des sièges, le coffre et les housses à la lampe. Surtout, ouvrez vos bagages dans une pièce carrelée et lavez le linge à 60 °C. Une piqûre isolée ne prouve pas à elle seule la présence de l’insecte.' },
    { q: 'Peut-on dormir dans une maison en travaux après un traitement ?', a: 'Oui, dans une pièce contrôlée, avec une literie saine. Attendez en revanche le second passage avant de fermer les fentes, de poser un parquet ou de peindre les plinthes de la chambre traitée. Le technicien doit pouvoir revenir sur les mêmes points. Prévenez aussi les artisans, pour qu’ils posent leurs sacs hors de cette pièce.' },
    { q: 'Comment prévenir ses voisins du Mont Saint-Martin quand on parle peu français ?', a: 'Montrez une photo de l’insecte et une date : cela se comprend dans toutes les langues. Un proche, un enfant majeur ou une association peut aider à rédiger le message au bailleur. Lors de notre appel, précisez la langue la plus facile pour vous. Le plus utile reste de transmettre l’étage, le numéro de porte et une image nette.' },
    { q: 'Un vêtement acheté en friperie peut-il infester toute la penderie ?', a: 'C’est possible, mais facile à éviter. Gardez l’achat dans son sac jusqu’au lavage à 60 °C, ou placez-le au congélateur à −20 °C pendant 72 heures au moins si le tissu craint l’eau chaude. Une punaise cherche un dormeur plutôt qu’une étagère : une penderie collée au lit se surveille donc davantage qu’un placard d’entrée.' },
    { q: 'Le chauffage collectif accélère-t-il le développement des punaises de lit ?', a: 'La chaleur d’un logement compte, quel que soit le système. Entre 21 et 27 °C, il faut environ un mois pour passer de l’œuf à l’adulte. Baisser le radiateur ne suffit pas à s’en débarrasser et rend seulement la chambre inconfortable. Mieux vaut consacrer cette énergie à photographier les traces et à programmer un traitement en deux passages.' },
  ],
}
export default plus
