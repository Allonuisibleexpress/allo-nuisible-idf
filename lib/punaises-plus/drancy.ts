import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93029',
  signes: {
    titre: 'À Drancy, six signes de punaises de lit et la pièce où les chercher',
    intro: 'Un tournevis, une lampe, un sachet transparent : le nécessaire tient dans la main. Suivez les photos dans l’ordre et mettez dans le sachet tout ce que vous ne savez pas nommer.',
    items: [
      'Brun rouille, ovale, visible sans loupe. Dans une **meulière**, dévissez le cache de l’interrupteur à côté du lit, courant coupé : le vide autour du boîtier est tiède et sombre.',
      'Leur corps laisse voir le dernier repas en transparence. Cherchez-les à moins d’un mètre de l’oreiller, dans la couture du protège-matelas ou le long du passepoil.',
      'Fixés par une colle solide, ils ne roulent pas sous le doigt. Dans une maison de **cité-jardin**, examinez la jonction entre le lambris et la pente du toit.',
      'De petites virgules noires, alignées comme une écriture. Sur un papier peint ancien, elles suivent le raccord entre deux lés ; sur une peinture, l’arête d’une baguette.',
      'Un enfant qui se gratte à l’école aussi peut avoir autre chose. Regardez l’heure : des marques découvertes au lever, trois matins de suite, justifient une inspection.',
      'Ce que nous appelons le foyer. Dans une tour du **centre**, il se niche dans la fente entre la tête de lit et le mur, là où l’on ne passe jamais l’aspirateur.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit : ce que révèlent dix lignes de l’Insee sur les logements de Drancy',
    intro: 'Une ville sans hôtel, avec des propriétaires fidèles et des chambres d’enfants : le portrait drancéen a ses particularités. Nous l’avons lu avec une question en tête, par où l’insecte peut-il entrer ? Le recensement ne le dit pas directement ; il met sur la voie.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'Les visiteurs dorment donc chez l’habitant. Votre canapé-lit fait le travail d’une chambre 12, sans le contrôle qui va avec.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 74 lits', x: 'La seule offre de passage recensée dans la commune. Une petite structure peut examiner chaque lit à chaque départ.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '20,0 ans', x: 'Deux décennies de meubles hérités, prêtés, repris. L’historique du mobilier vaut autant que celui des piqûres.' },
      { i: 'Maisons', v: '10 963, soit 35,3 %', x: 'Elles étaient 11 248 en 2012. Un étage, des combles, un sous-sol : trois niveaux où l’on a pu dormir au moins une fois.' },
      { i: 'Logements achevés de 1919 à 1945', v: '3 503, soit 12,6 %', x: 'Le temps des lotissements. Lattes clouées, cloisons en carreaux de plâtre : la fente fait partie du décor.' },
      { i: 'Logements achevés de 1946 à 1970', v: '9 926, soit 35,7 %', x: 'La période la mieux représentée. Dans les immeubles, une colonne humide relie toutes les salles d’eau.' },
      { i: 'Quatre-pièces', v: '6 495, soit 22,8 %', x: 'Trois chambres, donc trois portes à fermer pendant la visite. Nous passons de l’une à l’autre sans mélanger les sacs.' },
      { i: 'Couples avec enfants', v: '9 132, soit 31,8 % des ménages', x: 'Le calendrier scolaire commande. Nous plaçons les rendez-vous en soirée ou le samedi quand c’est plus simple.' },
      { i: 'Enfants de moins de 15 ans', v: '15 423, soit 21,3 % des habitants', x: 'Doudous, tapis d’éveil, sacs de sport : une longue liste de textiles à passer au chaud ou au froid.' },
      { i: 'Logements vacants', v: '2 222', x: 'Il y en avait 1 850 en 2012. Un logement vide depuis un trimestre se visite comme un logement habité, plinthes comprises.' },
    ],
    note: 'Source : Insee, recensement 2023 pour tous les logements et ménages ; parc touristique au 1er janvier 2026 pour les deux premières lignes. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) rassemble les études portant sur la punaise de lit elle-même.',
  },
  logements: {
    titre: 'Meulière, cité-jardin, tour : le traitement des punaises de lit adapté à Drancy',
    intro: 'Un bon **traitement des punaises de lit** tient compte du bois, du béton et des habitudes. Six exemples types, du sous-sol au dernier étage.',
    lignes: [
      { l: 'Pavillon en meulière', risque: 'Parquet cloué, lambris, placard de palier', methode: '**Vapeur sèche** dans chaque rainure, froid sur les lits', preparer: 'Rouler les tapis sur place, les attacher' },
      { l: 'Maison mitoyenne de cité-jardin', risque: 'Combles communs, mur partagé, petite chambre', methode: 'Contrôle des deux maisons, chaleur sur le bois', preparer: 'Ouvrir la trappe des combles avant la visite' },
      { l: 'Pavillon divisé en plusieurs logements', risque: 'Cloison ajoutée, compteur commun, couloir étroit', methode: 'Tous les logements inspectés le même jour', preparer: 'Réunir les numéros des occupants' },
      { l: 'Quatre-pièces au Petit Drancy ou au centre', risque: 'Chambres d’enfants, colonne, dessous du canapé', methode: 'Protocole **mixte**, lots contigus avec le bailleur', preparer: 'Préparer un sac par personne' },
      { l: 'Studio à l’Économie', risque: 'Lit gigogne, patère, coffre de rangement', methode: '**Neige carbonique** du lit jusqu’à l’entrée', preparer: 'Vider le coffre dans un sac à fermer' },
      { l: 'Appartement après un relogement', risque: 'Literie déménagée, cartons empilés', methode: 'Inspection des meubles, puis traitement ciblé', preparer: 'Laisser l’étiquette d’origine sur les cartons' },
    ],
    fin: 'Un studio ou un T1 se traite dès **290 € TTC**, les deux visites réunies dans ce prix. Tout autre logement drancéen reçoit un devis gratuit ; [cette page](/tarifs/punaises-de-lit) explique les écarts.',
  },
  guide: {
    titre: 'Punaises de lit à Drancy : sept chapitres pour garder la maison tranquille',
    intro: 'Ici, l’insecte ne descend pas d’un car de touristes. Il passe par la famille, le mobilier, le sport ou le mur du voisin. Quatre portes que l’on peut surveiller sans vivre sur ses gardes.',
    blocs: [
      {
        t: 'Pas d’hôtel en ville : votre salon est la chambre d’hôte',
        paras: [
          'Une tante arrive de province pour un examen médical, un ami rate le dernier train, des cousins restent une semaine. Drancy ne compte aucun hôtel au 1er janvier 2026 ; c’est donc le convertible qui sert. Ce meuble accumule les usages : on y mange, on y joue, on y dort, on n’y pense plus. Dépliez-le entièrement deux fois par an et aspirez **la mécanique, pas seulement les coussins**.',
          'Pour accueillir sereinement, préparez un kit dans un bac à couvercle. Une parure claire, une serviette, un sac à linge, une petite lampe. L’invité y trouve tout, et vous lavez l’ensemble à 60 °C après son départ. Le bac referme aussi la question du rangement : la literie d’appoint ne traîne plus dans un placard ouvert pendant six mois.',
          'Le matelas pliant posé derrière une porte mérite une housse. Et si votre hôte vous confie qu’il a des piqûres, remerciez-le avant toute chose. Proposez-lui une douche, un pyjama à vous, une machine immédiate pour ses affaires. Le lendemain, regardez le convertible ensemble. Rien n’oblige à annuler le séjour, mais il restera dans cette pièce, pas dans le lit de votre fils. Notre page consacrée au [canapé](/blog/punaises-de-lit-canape) montre les cinq zones à inspecter.',
        ],
      },
      {
        t: 'La cité-jardin : deux familles, un seul toit',
        paras: [
          'Ces maisons des années 1920 ont été dessinées pour que chacun ait son jardin. Elles partagent en revanche le mur, la charpente et parfois un comble sans séparation. Une punaise n’y voyage pas pour le plaisir ; elle y passe quand une chambre se vide, quand un produit la dérange, ou quand la colonie manque de place. Le voisin découvre alors des piqûres en croyant être le premier.',
          'Frappez à sa porte avec une phrase simple : « nous avons un souci d’insectes, un technicien vient jeudi, voulez-vous qu’il regarde chez vous ? » **Dite ainsi, elle ne vexe personne.** Elle propose un service. Si l’on vous demande à quoi sert cette visite, montrez [les cachettes habituelles de l’insecte](/blog/ou-se-cachent-les-punaises-de-lit). Montez ensuite au grenier, chacun de son côté, et éclairez la limite. Une planche manquante, un trou autour d’un câble, un sac de vieux vêtements : chacun de ces détails se photographie.',
          'Après le traitement, réparez ensemble. Un peu de plâtre, une plaque vissée, un cordon de mastic coûtent moins cher que deux interventions séparées. Et gardez la bonne habitude du jeudi : un voisin qui sait que vous ne jugez pas vous préviendra la prochaine fois en une heure, et non en trois mois. C’est la meilleure barrière que l’on puisse installer entre deux chambres mitoyennes.',
        ],
      },
      {
        t: 'Quitter une tour, arriver dans un immeuble neuf : le relogement',
        paras: [
          'Depuis les années 2000, des immeubles laissent place à d’autres, plus bas. Les familles changent d’adresse avec tout ce qu’elles possèdent. Pour l’insecte, c’est une occasion ; pour vous, c’est **la meilleure date pour s’en débarrasser**. Tout sera de toute façon manipulé, trié, porté. Il suffit d’ajouter un regard à chaque étape, sans attendre d’être dans l’entrée toute blanche.',
          'Demandez au bailleur si une visite des couchages est prévue avant le départ. Sinon, prenez les devants. Le lit se démonte en dernier, dans la chambre d’origine. Les pièces de bois se retournent, les trous s’éclairent, le matelas passe sous film. Un meuble paraît douteux ? Il reste. Personne ne vous demandera de vous séparer du buffet de votre mère, mais il faudra peut-être le traiter avant qu’il monte dans le camion.',
          'À l’arrivée, installez les lits d’abord et le salon ensuite. Ne gardez pas de cartons sous les sommiers en attendant l’étagère. Une [housse intégrale](/blog/housse-anti-punaises-de-lit) sur chaque matelas simplifie la suite. Pendant un mois, un contrôle chaque samedi suffit. Et si une piqûre survient, signalez-la tout de suite : dans un bâtiment qui se remplit, un seul logement est facile à traiter. Trois mois plus tard, les cartons sont dépliés, les voisins ont échangé des chaises, et l’enquête devient plus longue.',
        ],
      },
      {
        t: 'Garder des enfants chez soi : le métier d’assistante maternelle face au doute',
        paras: [
          'Trois lits parapluie, une étagère de couvertures, des sacs qui arrivent le matin et repartent le soir. Quand on accueille des enfants, la moindre rougeur se remarque, et la peur de perdre la confiance des parents aussi. Séparez d’emblée **les textiles de la maison et ceux de l’accueil**. Une gigoteuse par enfant, une boîte par enfant, un crochet par enfant : cette rigueur sert autant contre le rhume que contre la punaise.',
          'Le lit parapluie se contrôle vite. Ses coins renforcés, ses charnières et la fermeture de son matelas sont les seuls endroits où l’insecte pourrait tenir. Passez-y une lampe le vendredi, au moment de plier. Un lit plié propre dans sa housse le reste jusqu’au lundi.',
          'Si vous trouvez une punaise dans une chambre, agissez le soir : photo, message, devis. Prévenez les parents avec les faits et la date du traitement des punaises de lit, sans attendre qu’ils posent la question. Vous pouvez leur dire que cet insecte ne transmet pas de maladie connue, selon l’Anses, et que le traitement par le froid ne laisse pas de produit sur les couchages. Les parents retiendront votre franchise. Demandez-nous une attestation datée ; elle trouve sa place dans votre classeur professionnel.',
        ],
      },
      {
        t: 'Sac de sport, vestiaire, tatami : l’insecte joue rarement en équipe',
        paras: [
          'Un gymnase n’est pas une chambre. Personne n’y dort, la lumière y est forte, les bancs sont lisses. Une punaise n’a aucune raison de s’y installer. Le seul moment où elle peut changer de propriétaire, c’est l’heure du vestiaire, quand vingt sacs sont entassés et que les manteaux s’empilent. Un crochet en hauteur et un sac **toujours refermé** règlent l’essentiel.',
          'À la maison, le sac de sport ne devrait pas connaître la chambre. Videz-le dans la buanderie, retournez-le, laissez-le ouvert dans une pièce sans couchage. Les gants, les protège-tibias et les ceintures n’aiment pas les hautes températures ; un passage prolongé au congélateur, 72 heures au moins à −20 °C, leur convient mieux qu’une machine ([textiles délicats](/blog/traiter-vetements-punaises-de-lit)).',
          'Le cas du tournoi est différent. Deux nuits dans un gymnase, des duvets côte à côte, un car. Au retour, traitez l’affaire comme un voyage : duvet au lavage à 60 °C si l’étiquette le permet, tapis de sol essuyé et inspecté, gourde rincée, sac secoué dehors. Si l’entraîneur apprend qu’un joueur a des punaises chez lui, qu’il en parle à la famille en privé. On ne prive pas un enfant de match pour un insecte qui l’attend dans son lit.',
        ],
      },
      {
        t: 'La nuit, l’inquiétude pique aussi : retrouver le sommeil avant la fin du traitement',
        paras: [
          'On en parle peu, par pudeur : la peur du lit. « Je n’ose plus éteindre. » On sursaute pour un fil, on se relève pour vérifier, on finit la nuit sur une chaise. Cette fatigue compte, au même titre que les boutons. Donnez-vous un cadre : **un seul contrôle, le soir, de cinq minutes**, toujours dans le même ordre. Ensuite, la lampe retourne dans le tiroir.',
          'Aménagez un lit rassurant. Éloignez-le du mur, retirez la jupe de sommier, choisissez des draps unis, rangez la couette pour qu’elle ne touche pas le sol. Ces gestes ne suppriment pas l’infestation, ils réduisent les chemins et rendent visible ce qui bouge. Dites à vos enfants que l’on s’en occupe et que la date est notée sur le calendrier.',
          'Si les démangeaisons vous empêchent de dormir ou si la peau s’infecte, voyez votre médecin ou votre pharmacien ; ce n’est pas à nous de traiter la peau. En revanche, appelez-nous pour tout ce qui concerne la chambre, même entre deux visites. Une question posée vaut mieux qu’un produit pulvérisé à trois heures du matin. Et parlez-en à un proche. L’insecte adore le silence, dans tous les sens du terme.',
        ],
      },
      {
        t: 'Un pavillon partagé en plusieurs logements : chacun son bail, tous le même insecte',
        paras: [
          'Une maison de famille devenue trois appartements garde la mémoire de ses anciennes portes. Derrière une plaque de plâtre, l’escalier d’origine existe encore ; sous une cloison, le parquet continue. Pour une punaise, il s’agit toujours d’un seul bâtiment. Traiter le logement du bas sans ouvrir celui du haut revient à **écoper sans boucher la fuite**.',
          'Locataire, écrivez au propriétaire en rappelant ce détail de construction. Il est le mieux placé pour savoir où passaient les couloirs. Propriétaire, ne demandez pas à chaque occupant de se débrouiller : proposez une seule date, un seul intervenant, un seul compte rendu. Vous y gagnerez en temps, en budget et en crédibilité si l’un d’eux quitte les lieux.',
          'Les espaces communs méritent un inventaire : le couloir avec son portemanteau, la buanderie du sous-sol, le débarras sous l’escalier. Un fauteuil abandonné là « pour qui veut » change de logement chaque hiver. Notre société de désinsectisation inspecte ces zones avec les chambres et indique ce qui doit être retiré ou bouché. Ensuite, une règle affichée près de la machine à laver suffit : linge en sac à l’aller, linge propre au retour, rien qui dorme dans le couloir.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans une cité-jardin de Drancy : le déroulement, pas à pas',
    intro: 'Imaginons deux maisons accolées. Dans la première, un couple et un nourrisson ; dans la seconde, une retraitée. L’insecte est chez les premiers, peut-être chez la seconde.',
    etapes: [
      { t: 'Première photo', x: 'Le père trouve une larve sur le tour de lit et l’envoie par WhatsApp. Nous confirmons et demandons si la maison est mitoyenne.' },
      { t: 'La voisine prévenue', x: 'Elle accepte une inspection. Un devis est établi pour le logement atteint ; le sien reste à confirmer, selon ce que montrera la visite.' },
      { t: 'Préparation en douceur', x: 'Le linge du bébé tourne à 60 °C, les peluches partent au congélateur pour 72 heures. Le petit lit ne bouge pas de sa place.' },
      { t: 'Matin de l’intervention', x: 'Froid sur le lit à barreaux et le matelas des parents, vapeur sur le lambris. Puis tour de la maison d’à côté et des combles, lampe en main.' },
      { t: 'Contrôle', x: 'Le technicien repasse après 10 à 15 jours, chez l’un et chez l’autre si nécessaire. Il cherche des larves, vérifie les fentes et note ce qu’il observe.' },
      { t: 'Dernière page', x: 'Attestation remise, garantie d’un an ouverte, trou des combles à refermer. Les deux voisins gardent le même numéro dans leur téléphone.' },
    ],
  },
  choisir: {
    titre: 'Quelle société appeler contre les punaises de lit à Drancy ? Le test en six points',
    intro: 'Un site bien fait ne prouve rien. Ces six points, si. Appliquez-les à chaque devis de traitement des punaises de lit, y compris le nôtre, même dans l’urgence.',
    criteres: [
      { t: 'La question du voisin', x: 'Vous a-t-on demandé si un mur, un comble ou un palier est partagé ? Sans cela, la moitié du problème peut rester dehors.' },
      { t: 'La ligne du second passage', x: 'Elle doit apparaître noir sur blanc. Les **deux passages** sont compris dans notre prix, à 10 à 15 jours l’un de l’autre.' },
      { t: 'Le choix de la technique', x: 'Le froid n’est pas la réponse à tout, la vapeur non plus. L’exterminateur doit relier chaque outil à une matière de votre logement.' },
      { t: 'La carte professionnelle', x: 'Le **Certibiocide** autorise l’usage d’insecticides réservés aux professionnels. Une photo du certificat peut vous être envoyée avant la visite.' },
      { t: 'Le prix de départ', x: 'Un tarif d’appel sans surface précise n’engage à rien. Le nôtre est clair : dès **290 € TTC** pour un studio ou un T1.' },
      { t: 'Le lendemain de la garantie', x: 'Demandez qui rappeler en cas de retour, et ce qui est couvert. Un an de garantie écrite, avec attestation : c’est notre engagement.' },
    ],
  },
  faq: [
    { q: 'Les combles communs d’une cité-jardin doivent-ils être traités ?', a: 'Pas systématiquement, mais il faut les inspecter. L’insecte n’y vit pas durablement, faute de dormeur, sauf si une literie y est stockée. Le technicien vérifie les passages entre les deux maisons et le mobilier rangé. S’il trouve des traces, il traite les zones concernées et vous indique les ouvertures à fermer ensuite.' },
    { q: 'Une assistante maternelle doit-elle arrêter son activité à cause de punaises de lit ?', a: 'Cela dépend de la situation et des pièces touchées ; votre service de protection maternelle peut vous conseiller. Prévenez les parents, isolez les textiles d’accueil et programmez rapidement un traitement. Le froid et la vapeur ne laissent pas de produit sur les couchages. Une attestation datée vous permettra ensuite de montrer que le nécessaire a été fait.' },
    { q: 'Un lit bébé peut-il héberger des punaises ?', a: 'Oui, dans les assemblages, les vis et la bordure du matelas. Inspectez aussi le tour de lit et la table à langer si elle touche le mur. Le petit lit peut être traité au froid, sans insecticide. Lavez les draps et les pyjamas à 60 °C, et placez les peluches à −20 °C pendant 72 heures au moins.' },
    { q: 'Peut-on être relogé à cause des punaises de lit ?', a: 'C’est rare et cela ne résout pas le problème, car l’insecte suit les meubles et le linge. La bonne démarche consiste à faire traiter le logement, puis à surveiller. Si le bailleur n’agit pas, le 0806 706 806 renseigne sur vos recours. Gardez vos courriers, vos photos et les comptes rendus de visite.' },
    { q: 'Pourquoi ai-je encore des boutons après le premier passage ?', a: 'Des œufs ont pu éclore entre les deux visites, et des insectes affamés sortent encore. C’est précisément la raison du second passage, dix à quinze jours plus tard. Certaines réactions cutanées tardent aussi à apparaître. Notez les dates, photographiez toute trace nouvelle et continuez à dormir dans votre lit jusqu’au rendez-vous.' },
    { q: 'Faut-il refaire les papiers peints d’une chambre infestée ?', a: 'Non, pas avant le traitement. Un papier qui se décolle peut abriter des œufs, et l’arracher les disperserait dans la pièce. Le technicien traite d’abord les bords soulevés par la chaleur. Une fois le second passage terminé et plusieurs semaines écoulées sans signe, vous pouvez rénover. Ce chantier est alors l’occasion de fermer chaque fissure.' },
  ],
}
export default plus
