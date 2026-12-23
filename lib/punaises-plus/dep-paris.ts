import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: 'DEP-75',
  signes: {
    titre: 'Punaises de lit à Paris : six indices à chercher entre le lit, la moulure et la mezzanine',
    intro: 'Dans une petite chambre, tout est à portée de bras, y compris les cachettes. Asseyez-vous par terre, à hauteur de matelas, et observez pendant cinq minutes sans rien déplacer. Ces photos vous disent quoi reconnaître, et où.',
    items: [
      'Une adulte à jeun est si mince qu’elle tient derrière un papier peint qui bâille. Dans une chambre mansardée, éclairez la jonction entre la pente du toit et la tête du lit.',
      'Une larve traverse cinq stades et laisse une peau vide à chacun. Sur une **mezzanine**, ces enveloppes légères tombent : cherchez-les au sol, à l’aplomb du matelas.',
      'Un millimètre, blanc laiteux, posé debout ou couché dans une rainure. Regardez la languette d’un parquet disjoint, puis le dos d’un cadre ancien, là où le carton rejoint le bois.',
      'Brunes ou noires, elles s’auréolent sur le tissu et forment une croûte sur le bois. Dans un canapé-lit, dépliez jusqu’au bout et inspectez la toile qui touche l’armature.',
      'La peau raconte une histoire incomplète : l’un gonfle, l’autre ne sent rien. Notez le côté du lit où dort la personne piquée, cela oriente la lampe.',
      'Un foyer occupe parfois l’espace d’un ticket de métro. Derrière une plinthe haute ou dans la gorge d’une moulure, il se devine à une poussière sombre. Photographiez-le, ne le grattez pas.',
    ],
  },
  chiffres: {
    titre: 'Se loger à Paris : dix chiffres de l’Insee utiles face aux punaises de lit',
    intro: 'Les grands totaux figurent plus haut sur cette page. En voici d’autres, moins connus, qui éclairent la vie d’un immeuble : qui part, qui reste, qui prête sa chambre, qui dort en dortoir.',
    lignes: [
      { i: 'Maisons individuelles', v: '10 686, soit 0,8 % des logements', x: 'Une rareté. Villas de la Mouzaïa, maisons voisines du parc Montsouris : même là, un mur peut être commun avec la maison suivante.' },
      { i: 'Logements vacants', v: '139 075 en 2023, contre 100 699 en 2012', x: 'Le voisin silencieux n’est peut-être pas absent : il n’existe pas. Demandez au syndic si l’appartement mitoyen est occupé avant de conclure.' },
      { i: 'Ménages logés gratuitement', v: '54 761, soit 4,9 %', x: 'Studio d’un oncle, chambre contre services, logement de fonction : sans bail écrit, prévenir le propriétaire reste la première démarche.' },
      { i: 'Habitants de 25 à 39 ans', v: '540 940, soit 25,7 %', x: 'L’âge des colocations, des premiers meubles et des départs de dernière minute. Un quart de la ville vit au rythme des cartons.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,2 ans', x: 'Chez les locataires, elle est de 10,4 ans. Dans une même cage d’escalier, le doyen garde la mémoire de l’immeuble : interrogez-le.' },
      { i: 'Femmes vivant seules', v: '347 376 ménages, soit 30,8 %', x: 'Presque un foyer sur trois. Vous pouvez demander qu’une amie, un voisin ou la gardienne assiste à la visite du technicien.' },
      { i: 'Auberges de jeunesse et centres sportifs', v: '23 établissements, 5 692 lits', x: 'Le dortoir réunit des sacs venus de dix pays. Le contrôle y porte sur les couchettes et sur les casiers.' },
      { i: 'Immeubles de l’entre-deux-guerres', v: '195 114 résidences principales, soit 17,4 %', x: 'Brique, petites pièces, placards d’angle : ces bâtiments ont moins de moulures, mais des coffrages de tuyaux qui courent d’un étage à l’autre.' },
      { i: 'Deux arrondissements que tout oppose', v: 'Le 2e bouge, le 19e s’enracine', x: 'Près d’un ménage sur cinq est arrivé depuis moins de deux ans dans le 2e, environ un sur neuf dans le 19e. Là, on se présente ; ici, on se connaît.' },
      { i: 'Les hôtels, d’un quartier à l’autre', v: 'Le 9e en compte le plus, le 19e le moins', x: 'Cent quatre-vingt-trois d’un côté, vingt-cinq de l’autre. Le record de chambres revient pourtant au 8e, où les établissements sont plus grands.' },
    ],
    note: 'Origine des données : recensement de 2023 et parc hôtelier au 1er janvier 2026, Insee. Aucune de ces lignes ne mesure les infestations. Elles rappellent que, dans une ville dense, le traitement se pense à l’échelle de l’immeuble autant que de la chambre.',
  },
  logements: {
    titre: 'Punaises de lit à Paris : quel traitement pour quel logement ?',
    intro: 'Un souplex, une mansarde, un duplex à colimaçon : le plan d’un appartement parisien réserve toujours un recoin. Trouvez le vôtre, il vous indique où porter l’effort.',
    lignes: [
      { l: 'Chambre de bonne avec sanitaires sur le palier', risque: 'Sol continu du couloir, cloison mince, papier peint décollé', methode: '**Froid** sur le lit, vapeur au bas des cloisons', preparer: 'Demander qui occupe les chambres voisines' },
      { l: 'Studio avec mezzanine', risque: 'Fixations murales, matelas posé sur panneau, échelle', methode: 'Neige carbonique par-dessus et par-dessous, vis après vis', preparer: 'Vider le rangement situé sous la mezzanine' },
      { l: 'Appartement haussmannien partagé à quatre', risque: 'Salon transformé en chambre, portes condamnées', methode: '**Vapeur sèche** sur les boiseries, contrôle des quatre lits', preparer: 'Choisir un horaire où les quatre chambres sont ouvertes' },
      { l: 'Appartement en tour, 13e, 15e ou 19e', risque: 'Colonnes techniques, placards d’entrée, coffres de volets', methode: 'Protocole **mixte** et visite des étages voisins', preparer: 'Prévenir le gardien, relever les numéros de porte' },
      { l: 'Rez-de-chaussée sur cour ou souplex', risque: 'Canapé convertible, lit en contrebas, murs doublés', methode: 'Vapeur derrière les doublages accessibles, froid sur les textiles', preparer: 'Éloigner les meubles des murs, aérer la veille' },
      { l: 'Meublé loué au mois ou à la nuit', risque: 'Porte-bagages, couvertures de réserve, tête de lit fixe', methode: '**Cryogénie**, puis contrôle avant la remise des clés', preparer: 'Suspendre les réservations, retrouver les dates de séjour' },
    ],
    fin: 'Votre logement n’entre dans aucune case ? Filmez la chambre en tournant lentement sur vous-même : trente secondes d’images valent un long courriel. Nous vous répondons avec une méthode et un [prix détaillé](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre à Paris sans rapporter de punaises de lit : sept scènes de la vie d’immeuble',
    intro: 'La ville oblige à partager : un couloir, une cave, un canapé, un lit pour l’été. Voici comment garder ces habitudes sans leurs inconvénients. Chaque scène est une situation type, à lire selon vos besoins.',
    blocs: [
      {
        t: 'Vingt candidats dans l’escalier : inspecter un appartement pendant une visite éclair',
        paras: [
          'Le créneau dure dix minutes, l’agence regarde sa montre, quelqu’un mesure déjà la cuisine. Personne n’ose demander s’il y a eu des punaises de lit. Vous pouvez pourtant l’apprendre sans un mot, pendant que les autres comptent les placards. Entrez dans la chambre en premier, et regardez **le mur contre lequel on place le lit**.',
          'Trois endroits suffisent. Le haut de la plinthe, où des points sombres s’alignent. Le pourtour des prises, qui doit être net. Les angles du placard, à hauteur d’épaule. Des traces de mastic toutes fraîches au ras du sol, dans une seule pièce, appellent une question simple : « Quels travaux ont été faits ici ? » Le logement est encore habité ? Jetez un œil à la literie, sans la toucher. Des pieds de lit posés dans des coupelles disent que quelqu’un surveille quelque chose.',
          'Vous signez malgré un doute, parce que l’adresse est idéale : c’est humain. Faites alors inscrire vos observations dans l’état des lieux et prenez des photos avant de recevoir vos meubles. La loi demande au bailleur un logement exempt de nuisibles, meublé ou vide. Une réserve écrite le premier jour pèse davantage qu’un souvenir raconté au bout de six semaines. Et si la chambre est encore vide, un contrôle y est plus rapide que jamais ([les signes à connaître](/blog/comment-savoir-si-on-a-des-punaises-de-lit)).',
        ],
      },
      {
        t: 'Sixième étage, porte gauche : le petit monde des chambres de service',
        paras: [
          'Une dizaine de portes, un robinet, un parquet qui file d’un bout à l’autre sans seuil. Sous les toits du 6e ou du [16e arrondissement](/punaises-de-lit/paris-16), les anciennes chambres de service forment un étage à part. Une infirmière de nuit, un étudiant, un cuisinier, un débarras : on s’y salue sans se connaître. Pour une punaise, ce couloir ressemble à un seul grand logement.',
          'Un traitement des punaises de lit limité à une seule chambre peut suffire, à condition d’avoir regardé les autres. Le difficile est de savoir à qui elles appartiennent. Chaque porte dépend parfois d’un propriétaire différent, installé trois étages plus bas ou à l’étranger. Le **syndic** possède la liste des lots ; demandez-lui de transmettre un avis à tous. De votre côté, notez les habitudes : qui est là le matin, qui rentre à l’aube, quelle porte ne s’ouvre plus.',
          'Dans la chambre elle-même, l’espace joue pour vous. Un lit, une étagère, un lavabo : le technicien voit tout en peu de temps, et le prix reste celui d’une seule pièce. Les points sensibles sont la cloison légère, le dessous de la lucarne et le rideau qui sert de placard. Avant la visite, gardez vos affaires à l’intérieur. Poser des sacs dans le couloir, même une heure, revient à les offrir aux voisins. Si l’un d’eux ne parle pas français, montrez-lui une photo : l’image se passe de traduction.',
        ],
      },
      {
        t: 'Confier son appartement pour l’été : sous-location, échange, prêt entre amis',
        paras: [
          'En juillet, des clés changent de main dans toute la ville. Un couple de Lisbonne dort dans votre lit, vous dormez dans le sien. Une amie garde le chat trois semaines. L’échange est heureux, et chacun ramène quelque chose : du café, une recette, plus rarement un insecte. La difficulté, c’est que deux sommiers entrent en scène au lieu d’un.',
          'Avant le départ, laissez un lit **facile à lire** : draps blancs, matelas sans surmatelas, dessous dégagé. Prenez une photo des quatre angles, datée. Ce n’est pas une marque de défiance, c’est un point de repère pour tout le monde. Glissez dans le mode d’emploi du logement une ligne sur les valises : elles se posent dans l’entrée ou sur le carrelage, pas sur la couette. Demandez que l’on vous prévienne tout de suite au moindre bouton suspect, sans craindre un reproche.',
          'À votre retour, ne vous jetez pas sur le lit. Retirez les draps, comparez avec vos photos, puis défaites vos propres bagages, car le voyageur, c’est aussi vous. Si une trace apparaît, écrivez à vos invités le soir même. Ils ont peut-être transporté l’insecte jusque chez eux et gagneront un temps précieux. Pour une sous-location, vérifiez d’abord que votre bail et votre propriétaire l’autorisent : une infestation est un mauvais moment pour découvrir le contraire.',
        ],
      },
      {
        t: 'Friperies, livres et vinyles : chiner à Paris les yeux ouverts',
        paras: [
          'On chine sous la halle d’Aligre, aux portes du [18e](/punaises-de-lit/paris-18), dans la boîte à livres du square, sur l’application du voisin de quartier. Bonne nouvelle : tous ces objets ne se valent pas aux yeux d’une punaise. Un disque, une lampe, un service en faïence n’ont rien à lui offrir. Un manteau doublé, un tapis, un fauteuil crapaud, si.',
          'Pour un **vêtement**, l’étiquette décide. S’il supporte 60 °C, il va droit du sac à la machine. Sinon, un sachet étanche et trois jours pleins au congélateur, à −20 °C. Refermez le sac vide avant de le jeter. Pour un livre, ouvrez-le en éventail au-dessus d’une feuille claire, puis regardez la gouttière du dos, entre la couverture et les cahiers. Les gros volumes reliés, longtemps rangés près d’un lit, méritent cette minute.',
          'Pour un meuble, imposez-vous un délai. Payez, réservez, mais examinez avant de le monter : tiroirs sortis, fond décollé, pieds dévissés. Un vendeur de bonne foi vous laissera faire. Le fauteuil rembourré demande plus de sévérité, car ses sangles sont invisibles sans ouvrir la toile. Vous hésitez encore ? Renoncez, la ville en proposera un autre dimanche prochain. Et si le meuble est déjà au milieu du salon quand vous découvrez une tache, ne le redescendez pas : il traverserait tout l’immeuble. Isolez-le dans une housse et envoyez-nous une image. Nos conseils pour [les vêtements](/blog/traiter-vetements-punaises-de-lit) valent aussi pour les rideaux et les coussins.',
        ],
      },
      {
        t: 'Deux brosses à dents, deux lits : aimer quelqu’un qui a des punaises',
        paras: [
          'L’une habite Belleville, l’autre les Batignolles. On dort ici le mardi, là le samedi, avec un sac qui ne se défait jamais tout à fait. Puis arrive la phrase que personne n’a envie de prononcer. Bien des silences naissent à cet instant, par peur d’être jugé sale ou d’être quitté. L’Anses est claire sur les causes : voyages, meubles d’occasion, logement partagé. L’hygiène n’y figure pas.',
          'Dites-le simplement, avant la prochaine nuit. « J’en ai trouvé une, je m’en occupe, regardons aussi chez toi. » Cette franchise protège les deux logements et évite de chercher pendant des mois qui a commencé. Personne ne le saura avec certitude, et la réponse n’aide pas à traiter. En revanche, le **calendrier** compte : les deux chambres s’inspectent dans la même période, sinon l’une recharge l’autre.',
          'D’ici là, faut-il ne plus se voir ? Non. Retrouvez-vous à une terrasse, au cinéma, dans une cuisine. Pour les nuits, attendez le second passage dans l’appartement touché. Si vous dormez tout de même ensemble, prévoyez une tenue complète qui reste dans un sac fermé, et une douche avant de vous rhabiller. Les affaires oubliées chez l’autre sont lavées à chaud avant de rentrer. Ces précautions durent quelques semaines ; une rancune, bien plus longtemps. Et si vous envisagiez d’emménager à deux, faites traiter d’abord, déménagez ensuite.',
        ],
      },
      {
        t: 'La cave, le local à vélos, la loge : ces lieux où l’on dépose le problème',
        paras: [
          'Un matelas roulé contre la porte d’une cave, un sommier dressé près des poubelles : dans un immeuble parisien, la place manque et la tentation est grande. Celui qui le dépose croit s’en débarrasser. Il vient d’installer une réserve d’insectes à côté du local à vélos, sur le chemin de tous. L’un frôle la toile avec son manteau, un autre récupère les lattes pour bricoler une étagère.',
          'Le sous-sol n’est pas un refuge durable pour la punaise, puisque nul n’y dort. Mais elle sait **attendre des mois**. Si vous trouvez un couchage abandonné, ne le touchez pas à mains nues, ne le poussez pas du pied dans la cour. Prenez-le en photo et prévenez la gardienne ou le conseil syndical, qui le fera emballer sur place avant l’enlèvement.',
          'La loge mérite aussi un mot. On y dépose des colis, des clés, des sacs de linge, et parfois une famille y habite, dans deux pièces attenantes. La personne qui la tient est la première exposée et la mieux informée de l’immeuble. Associez-la au traitement des punaises de lit : elle connaît les étages bruyants, les volets fermés, les livraisons de meubles. Lorsque le syndic organise une visite, demandez que la loge soit contrôlée au même titre que les appartements. Ce serait un comble que l’on oublie celle qui a ouvert toutes les portes. Un [cas traité dans le 12e](/blog/punaises-de-lit-paris-12-grosse-infestation) montre jusqu’où une situation négligée peut aller.',
        ],
      },
      {
        t: 'Cinquième sans ascenseur : traiter chez un parent âgé sans rien descendre',
        paras: [
          'À Paris, **108 457 habitants** ont 80 ans ou plus. Certains n’ont pas quitté leur étage depuis des mois, parce que l’escalier est devenu une montagne. Le matelas a l’âge des petits-enfants, le lit est entouré de souvenirs, et les visites se font assis, dans le fauteuil du salon. On remarque les médicaments et le frigo ; on ne remarque pas la couture du drap.',
          'Si vous découvrez des punaises de lit, votre premier réflexe sera de tout vider. Résistez. Descendre un sommier par un escalier tournant sème des insectes sur cinq paliers et bouleverse la personne qui dormait dessus. Le traitement des punaises de lit se fait **sur place**. Le froid passe sur le matelas, la vapeur sur le bois, et le lit retrouve son usage le soir. Seul un meuble irrécupérable part, emballé dans la chambre et non sur le palier.',
          'Préparez la visite à deux. L’un reste auprès du parent, dans la cuisine, avec une boisson chaude ; l’autre accompagne le technicien et répond aux questions. Prévenez les personnes qui se relaient à domicile, infirmière, aide-ménagère ou kinésithérapeute, afin qu’elles accrochent leur manteau dans l’entrée. Signalez-nous un appareil respiratoire, un lit médicalisé ou une grande fragilité : la méthode en tient compte. Et choisissez le créneau qui respecte la sieste. Entre les deux passages, un appel tous les trois jours vaut une inspection, si vous posez la bonne question : « As-tu vu une tache nouvelle sur le drap ? » Le récit d’une [intervention chez une personne âgée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) donne une idée du déroulé.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Une chambre infestée à Paris : exemple type, du premier soupçon au dernier jour de garantie',
    intro: 'Situation type : un T1 avec mezzanine dans le 11e, occupé par une jeune femme qui travaille le soir. Tout est imaginé, sauf l’ordre des étapes.',
    etapes: [
      { t: 'La nuit du doute', x: 'Elle rentre tard, allume, voit filer quelque chose sur le mur. Un verre retourné, une feuille glissée dessous : l’insecte est pris, et la photo aussi.' },
      { t: 'L’échange du lendemain', x: 'C’est bien une punaise de lit. Pour une seule pièce, le prix est connu d’emblée : 290 € TTC, deux passages compris. Elle demande un créneau avant son service.' },
      { t: 'Trois sacs et une lampe', x: 'Linge lavé à 60 °C, coin sous la mezzanine dégagé, multiprise débranchée. Elle écrit à son propriétaire et glisse un mot à la voisine de palier.' },
      { t: 'La première visite', x: 'Le nid se trouve dans l’équerre qui tient la mezzanine au mur. Froid sur la literie et les vis, vapeur dans le joint du parquet. Elle retrouve son lit pour la nuit.' },
      { t: 'Deux semaines sans changer de lit', x: 'Une piqûre au sixième jour, notée sans panique. Le second passage tombe entre le dixième et le quinzième jour, quand les derniers œufs ont éclos.' },
      { t: 'L’attestation dans le tiroir', x: 'Une copie part au propriétaire. Pendant un an, toute réapparition dans la pièce traitée nous fait revenir. La lampe, elle, reste près du lit, par habitude.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Paris : comment reconnaître une entreprise de confiance en six points',
    intro: 'Dans une grande ville, les annonces ne manquent pas et la fatigue pousse à cliquer trop vite. Prenez le temps de ces six contrôles avant de donner votre code d’immeuble.',
    criteres: [
      { t: 'Une identité complète', x: 'Raison sociale, numéro SIRET, adresse postale : ces trois lignes doivent figurer sur le devis. Un simple numéro de portable ne suffit pas à engager une société de désinsectisation.' },
      { t: 'Une somme, pas une fourchette', x: 'Pour un studio ou un T1, nous annonçons **290 € TTC**. Pour un logement plus vaste, le devis gratuit fixe le total avant le rendez-vous, second passage compris.' },
      { t: 'Une vraie inspection', x: 'Le technicien doit s’agenouiller, démonter, éclairer. S’il pulvérise dès la porte franchie, demandez-lui ce qu’il a trouvé et où.' },
      { t: 'Une compétence prouvée', x: 'Un exterminateur qui manipule un insecticide professionnel détient un **Certibiocide** en cours de validité. Il vous le montre en deux gestes, sur papier ou sur écran.' },
      { t: 'Une consigne écrite', x: 'La préparation du logement tient sur une page. Si elle vous demande de vider l’appartement, réclamez une explication : trop déplacer nuit à la recherche ([la bonne préparation](/blog/preparer-logement-traitement-punaises-de-lit)).' },
      { t: 'Une garantie que l’on peut lire', x: 'Combien de mois, pour quelles pièces, sur simple photo ou non ? La nôtre dure un an et se trouve sur l’attestation remise à la fin.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles venir d’une boîte à livres ?', a: 'C’est possible, mais inhabituel : un livre n’est un abri que s’il a séjourné près d’un lit infesté. Feuilletez-le dehors, au-dessus d’une surface claire, et regardez le dos de la reliure. En cas de doute, enfermez-le dans un sachet et placez-le au congélateur à −20 °C pendant 72 heures au moins, avant de le poser sur votre chevet.' },
    { q: 'Comment traiter une mezzanine contre les punaises de lit à Paris ?', a: 'Sans la démonter dans un premier temps. Le technicien contrôle les fixations, l’échelle, le panneau et le mur qui longe le couchage, puis applique le froid ou la vapeur sur chaque jonction. Il a besoin d’accéder au dessous : videz le bureau ou la penderie qui s’y trouve. Le matelas se traite sur ses deux faces.' },
    { q: 'Mon colocataire refuse le traitement, que puis-je faire ?', a: 'Rappelez-lui que l’absence de piqûre ne prouve rien et que sa chambre peut servir de réserve. Proposez une simple inspection avant toute décision. S’il refuse encore, informez le propriétaire par écrit : chaque locataire doit permettre l’accès aux travaux nécessaires. Un traitement des punaises de lit limité à une chambre sur deux risque d’être à refaire.' },
    { q: 'Est-il utile de dormir avec la lumière allumée ?', a: 'Non. La punaise de lit préfère l’obscurité, mais la faim la fait sortir même dans une pièce éclairée. Vous y perdriez surtout votre sommeil. Mieux vaut écarter le lit du mur, empêcher les draps de toucher le sol et garder une lampe à portée de main pour photographier ce qui bouge, puis attendre la visite.' },
    { q: 'Faut-il annuler un dîner ou une fête chez soi ?', a: 'Un dîner autour d’une table présente peu de risque : l’insecte se tient près des couchages et fuit l’agitation. Accrochez les manteaux dans l’entrée au lieu de les entasser sur le lit, et fermez la porte de la chambre. Pour une fête où l’on s’assoit partout, ou si le canapé est touché, reportez après le second passage.' },
    { q: 'Urgence à Paris : je dois rendre mon studio dans trois semaines, est-ce faisable ?', a: 'Oui, si vous réagissez dès maintenant. Les deux passages s’espacent de 10 à 15 jours, ce qui tient dans ce délai lorsque le premier a lieu rapidement. Prévenez votre bailleur, ne faites pas les cartons dans la chambre atteinte et donnez-nous la date de l’état des lieux au premier message. L’attestation accompagnera la remise des clés.' },
  ],
}
export default plus
