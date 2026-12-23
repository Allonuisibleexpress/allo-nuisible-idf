import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78361',
  signes: {
    titre: 'À quoi ressemblent des punaises de lit dans un logement de Mantes-la-Jolie ?',
    intro: 'Montrez ces six images à toute la famille, aux aînés comme aux enfants. Plus il y a d’yeux dans l’appartement, plus la première trace est trouvée tôt.',
    items: [
      'Rousse, plate, de la largeur d’un petit bouton de chemise. Dans une chambre à trois lits du **Val Fourré**, inspectez d’abord celui qui touche deux murs à la fois.',
      'Pâles et fines, elles mesurent de 1,5 à 4,5 mm. Soulevez le protège-matelas des enfants : l’élastique des coins forme un ourlet qu’elles apprécient.',
      'Blancs, allongés, pas plus gros qu’une tête d’épingle. Ils tiennent sous les lattes et au revers des étiquettes, là où la main ne va jamais.',
      'Des taches brunes de la taille d’un point final. Autour de la **collégiale**, cherchez-les sur l’arête de la plinthe et dans les joints du parquet.',
      'Trois boutons à la suite sur l’avant-bras, un autre à la cheville. Notez le lit et la date, car deux enfants d’une même chambre peuvent réagir très différemment.',
      'Un nid sombre au pli d’un clic-clac ou au dos d’une tête de lit. Laissez-le tel quel, fermez la porte de la pièce et envoyez-nous la photo.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Mantes-la-Jolie : dix données de l’Insee sur les foyers mantais',
    intro: 'Des logements de taille moyenne, des familles présentes depuis longtemps, des enfants dans une grande part des foyers : voilà le décor. Le recensement en donne la mesure ; il ne dit rien de l’insecte.',
    lignes: [
      { i: 'Locataires', v: '11 540 ménages, soit 67,5 %', x: 'Avant toute dépense, un courrier au bailleur. Le constat que nous établissons sert à l’appuyer.' },
      { i: 'Dont logements HLM loués vides', v: '6 247, soit 36,6 %', x: 'Un interlocuteur unique pour des paliers entiers : une visite groupée devient possible sur un simple accord.' },
      { i: 'Habitants de moins de 15 ans', v: '9 528, soit 21,9 %', x: 'Plus d’un Mantais sur cinq. Lits superposés, matelas d’appoint et doudous entrent dans la liste des objets à contrôler.' },
      { i: 'Familles monoparentales', v: '2 684, soit 15,7 % des ménages', x: 'Elles étaient 2 024 en 2012. Quand un seul adulte prépare le logement, nous réduisons la liste à l’essentiel.' },
      { i: 'Logements de trois pièces', v: '5 083, soit 29,8 %', x: 'Deux chambres et un salon qui sert parfois de troisième : c’est ce couchage-là que l’on oublie de signaler.' },
      { i: 'Appartements', v: '14 884, soit 81,2 %', x: 'Un mur mitoyen, un plafond, un plancher : trois directions à vérifier avant de conclure.' },
      { i: 'Construits de 1946 à 1970', v: '5 710, soit 33,7 %', x: 'Reconstruction d’après-guerre et début du Val Fourré. Le béton n’a pas de fente, ses coffrages si.' },
      { i: 'Construits de 2006 à 2020', v: '2 336, soit 13,8 %', x: 'Un immeuble neuf ne protège pas : l’insecte arrive avec les meubles, pas avec le ciment.' },
      { i: 'Logements vacants', v: '1 157', x: 'Contre 757 en 2012. Une porte close sur le palier ne garantit pas une pièce sans punaise.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 44 chambres', x: 'La famille de passage loge donc au salon, sur un couchage qui n’est ni contrôlé ni défait chaque jour.' },
    ],
    note: 'Chiffres Insee : recensement 2023, hôtels au 1er janvier 2026. Un terrain décrit n’est pas un terrain infesté. Les estimations nationales de l’Anses sont reprises, avec leurs sources, dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Val Fourré, Gassicourt, bords de Seine : à chaque logement de Mantes-la-Jolie son traitement des punaises de lit',
    intro: 'Le nombre de lits compte plus que le nombre de mètres carrés. Voici six situations types et la façon de les aborder.',
    lignes: [
      { l: 'Quatre-pièces familial en tour', risque: 'Chambres d’enfants, sous-face des lits, gaine du couloir', methode: 'Protocole **mixte**, toutes les pièces à coucher ensemble', preparer: 'Regrouper le linge par chambre, un sac par personne' },
      { l: 'Salon où dort un proche', risque: 'Clic-clac, couvertures pliées, tapis', methode: '**Froid** sur l’assise et le mécanisme', preparer: 'Laisser le convertible ouvert, coussins à côté' },
      { l: 'Appartement ancien près de la collégiale', risque: 'Joints de parquet, plinthes, placard sous l’escalier', methode: '**Vapeur sèche** dans les bois, froid sur la literie', preparer: 'Pousser les meubles vers le centre sans changer de pièce' },
      { l: 'Immeuble des années 1960 en bord de Seine', risque: 'Coffrages, passages de tuyaux, moquette de chambre', methode: 'Contrôle du logement et des voisins de colonne', preparer: 'Demander au syndic les étages déjà signalés' },
      { l: 'Maison de Gassicourt sur deux niveaux', risque: 'Chambre d’amis, escalier en bois, armoires anciennes', methode: 'Vapeur sur les marches, neige carbonique à l’étage', preparer: 'Rassembler dans l’entrée les clés de toutes les pièces' },
      { l: 'Studio récent près de la gare', risque: 'Lit, valise et canapé côte à côte', methode: 'Neige carbonique sur tout le couchage, puis second passage', preparer: 'Vider la valise dans la douche et la laisser ouverte' },
    ],
    fin: 'Pour un locataire, le devis du traitement des punaises de lit sert aussi de pièce jointe au courrier. Il indique les chambres, la technique et le prix. Les bases de calcul sont exposées sur la page [combien coûte le traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Mantes-la-Jolie : guide pratique pour foyers bien remplis',
    intro: 'Quand on est cinq ou six sous le même toit, les conseils pour célibataire ne servent pas. Ceux-ci partent de la vie réelle d’un appartement mantais.',
    blocs: [
      {
        t: 'Six personnes, trois chambres : mettre de l’ordre sans tout sortir',
        paras: [
          'Les listes de préparation font peur parce qu’elles supposent des placards à moitié vides. Dans un logement familial, il faut raisonner par **ronds de lampe** : on traite d’abord ce qui se trouve dans le halo posé sur l’oreiller, puis le halo suivant. Le lit, le chevet, le tas de vêtements sur la chaise. L’armoire du fond peut attendre notre avis.',
          'Attribuez une couleur de sac à chaque chambre. Le linge de la chambre bleue ne croise jamais celui de la chambre verte, même devant la machine. Une fois lavé à 60 °C, il revient dans un sac neuf, fermé, sans repasser par le canapé. Au bout de deux soirées, vous avez isolé l’essentiel et personne n’a vidé la cuisine.',
          'Confiez une tâche à chacun, selon son âge. Un enfant de huit ans sait compter les peluches et les mettre au congélateur, où elles resteront trois jours à −20 °C. Un adolescent peut photographier les quatre angles de son matelas. Un grand-parent tient la feuille où l’on coche. La préparation avance plus vite, et l’on parle du problème sans que la honte s’installe. Si vous êtes seul avec les enfants, étalez ces gestes sur trois soirs et dites-le nous : mieux vaut deux chambres bien prêtes que quatre à moitié faites. La [check-list complète](/blog/preparer-logement-traitement-punaises-de-lit) s’imprime en une page.',
        ],
      },
      {
        t: 'Un proche au salon pendant trois semaines',
        paras: [
          'Il arrive par le train avec deux valises, un sac de cadeaux et la fatigue du trajet. On lui ouvre le clic-clac, on empile les bagages derrière le rideau. Le salon devient chambre. C’est une habitude généreuse, et le meilleur moment pour installer trois petites règles qui ne froissent personne.',
          'Première règle : les valises dorment dans la salle de bains la première nuit. Deuxième règle : une machine tourne le lendemain matin, pour tout le monde, invité compris. Troisième règle : le canapé se **replie chaque jour après un regard dans le pli**. Un convertible laissé ouvert trois semaines, couvert de plaids, devient un lit permanent que personne ne contrôle.',
          'Au départ, prenez dix minutes avant de refermer. Aspirez le mécanisme, changez la housse, passez la main dans la fente entre l’assise et le dossier avec un chiffon blanc. Si un point sombre apparaît, prévenez aussi votre invité : son propre logement mérite un coup d’œil. Pour savoir jusqu’où regarder, voyez [les cachettes des punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Vêtements transmis, lit à barreaux prêté : la solidarité, avec un tri',
        paras: [
          'Entre cousines, entre voisines, les affaires d’enfants circulent. Une poussette, un manteau, un lit à barreaux dont le petit dernier n’a plus besoin. Cette entraide fait gagner de l’argent et il serait absurde d’y renoncer. Elle demande seulement un passage obligé, au même titre que laver un fruit.',
          'Le textile est simple à régler : sac fermé, machine à 60 °C, sac propre. Pour un tissu qui ne supporte pas cette température, trois jours au congélateur font l’affaire. Le lit à barreaux, lui, se démonte entièrement. Regardez les trous des vis, le dessous du sommier, la gaine en plastique posée sur le bord. Le matelas usagé, en revanche, **ne se transmet pas**.',
          'Pensez aussi à la personne qui donne. Si vous avez des punaises chez vous, ne mettez rien en circulation avant la fin du second passage, même un carton rangé loin des lits. Dites-le simplement : « je te le garde, j’attends un traitement ». Cette phrase évite à une autre famille des semaines de nuits hachées. Notre article sur [les vêtements et les punaises](/blog/traiter-vetements-punaises-de-lit) précise les températures.',
        ],
      },
      {
        t: 'Des Peintres aux Physiciens : signaler vite, signaler juste',
        paras: [
          'Dans un ensemble de huit secteurs, un bailleur reçoit des messages de toute nature. « J’ai des bêtes » se perd dans la pile ; un signalement précis remonte. Donnez le bâtiment, l’étage, la porte, puis la pièce, la date de la première trace et le nombre de lits concernés. Joignez une photo où l’on voit l’insecte à côté d’une pièce de monnaie.',
          'Gardez une copie, notez le nom du service qui a reçu votre courrier et le jour. Si votre voisine de palier vit la même chose, écrivez-lui votre numéro de demande : deux dossiers qui se répondent sont instruits ensemble plus facilement. La loi de 1989 impose au propriétaire de fournir un logement exempt de nuisibles, et le **0806 706 806** répond aux questions sur vos droits.',
          'Quand la date tombe, partagez-la avec les paliers voisins si le bailleur prévoit de les visiter : la clé confiée à une tante ou à un ami évite de décaler toute la série. Précisez où dorment les enfants, car c’est la première pièce que regardera le technicien.',
          'En attendant la visite, protégez l’immeuble. Aucun meuble dans le hall, aucun matelas dans la cage d’escalier, aucun fumigène. Un meuble déposé en bas avec une bonne intention remonte dans l’heure chez quelqu’un d’autre. Si vous devez jeter un sommier, emballez-le, écrivez « punaises » dessus en grand et demandez au gardien où le déposer. Le [guide HLM](/blog/punaises-de-lit-hlm-logement-social) détaille chaque étape du dialogue avec le bailleur.',
        ],
      },
      {
        t: 'Expliquer aux anciens, aux enfants, à ceux qui lisent peu',
        paras: [
          'Une consigne mal comprise fait échouer plus de traitements qu’une méthode mal choisie. Dans une famille où plusieurs langues se mêlent, l’adolescent traduit, résume, oublie un détail. Demandez-nous de faire la démonstration plutôt qu’un discours : ouvrir un sac, montrer la fermeture, poser la main sur la machine à la bonne température.',
          'Fabriquez votre propre affiche avec quatre dessins, collée sur la porte de la chambre. Un lit, une machine, un sac noué, un aérosol barré. Chacun la voit en allant se coucher. L’aérosol barré est le plus important, car l’achat d’une bombe part toujours d’un bon sentiment : quelqu’un veut protéger les petits et disperse les insectes chez les grands.',
          'Aux aînés, posez des questions fermées. « Ça gratte la nuit ? » « Où ? » « Depuis les vacances, depuis l’anniversaire du petit, depuis la rentrée ? » Un événement sert de repère quand les dates se brouillent. Et rassurez : la punaise de lit **ne transmet pas de maladie connue**, sa présence ne dit rien du ménage, et le traitement au froid laisse chacun dans son logement.',
        ],
      },
      {
        t: 'Fermer l’appartement un mois l’été, puis revenir',
        paras: [
          'Certaines familles partent tout le mois d’août. On coupe l’eau, on baisse les volets, on se dit que les bêtes n’auront plus rien à manger. Mauvais calcul : l’adulte peut attendre plusieurs mois. Pire, une chambre chaude laisse les œufs suivre leur cours, avec un cycle bouclé en un mois environ entre 21 et 27 °C.',
          'Si un doute existe avant le départ, traitez le doute, pas le retour. Un message envoyé fin juin laisse le temps de placer les deux passages avant de boucler les valises. À défaut, préparez au moins le lit : literie lavée et mise en sac, matelas nu avec une housse claire, sommier écarté du mur. Au retour, un drap blanc parlera dès la première semaine.',
          'Pensez au voyage lui-même. Les valises rentrent d’une maison où l’on a dormi à dix, parfois sur des matelas de fortune. Elles passent par la salle de bains, le linge par la machine, les sandales par le balcon. Une urgence peut survenir à ce moment-là, quand toute la famille se réveille piquée trois jours après le retour : écrivez-nous sans attendre la rentrée, les soirs et week-ends ne coûtent pas plus cher.',
        ],
      },
      {
        t: 'Gassicourt et le centre reconstruit : ce que l’âge des murs change',
        paras: [
          'Le centre de Mantes a été reconstruit après la guerre, puis les bas-quartiers ont laissé place, dans les années 1960, à des barres et à des plots. À deux rues de là, d’autres immeubles ont gardé leurs planchers. D’une adresse à la suivante, nos techniciens changent donc d’outil : buse de vapeur dans un joint de chêne, neige carbonique et, si la colonie est ancienne, insecticide au fond de la fente d’un coffrage.',
          'À Gassicourt, le tissu se densifie, et de petits immeubles s’élèvent entre les pavillons. Un propriétaire qui divise sa maison en deux logements crée sans y penser une cloison commune, un faux plafond, un passage de câbles. Si l’un des deux occupants signale des punaises, **les deux couchages les plus proches de la cloison** se contrôlent, quel que soit le nom sur la boîte aux lettres.',
          'Acheteur ou nouvel arrivant, demandez l’année de construction et la date des derniers travaux. Un sol refait par-dessus l’ancien cache un vide, une plinthe collée de travers en laisse un autre. Ces indications tiennent dans un message et orientent la visite avant même que nous ayons garé la voiture. Le traitement des punaises de lit commence par cette conversation, pas par une machine.',
        ],
      },
      {
        t: 'Entre les deux visites : dix à quinze jours à vivre normalement',
        paras: [
          'Le technicien est reparti, le lit est remonté, et tout le monde attend. Cette période inquiète plus que le traitement lui-même, parce qu’une piqûre peut encore survenir. Elle s’explique : les œufs éclosent en 7 à 15 jours, et une larve sortie après notre passage cherche à manger. C’est pour elle que la seconde visite existe.',
          'Gardez donc un rythme ordinaire. On dort dans **son** lit, on ne reçoit personne pour la nuit, on ne rapporte aucun meuble. Les draps changent une fois par semaine à 60 °C. Les sacs propres restent fermés dans un coin de la pièce, sans revenir s’empiler contre le sommier. Un drap uni et clair montre mieux qu’un motif ce qui se passe.',
          'Tenez un petit carnet accroché au mur du couloir : date, chambre, ce qui a été vu. Écrivez aussi les jours sans rien, car ils comptent. Lors du retour, ces lignes permettent de commencer par la bonne pièce. Un message « deux points noirs, chambre des filles, jeudi » vaut mieux que « il y en a encore ».',
          'Prévenez également la famille qui comptait passer le week-end. Une visite dans la journée ne pose pas de problème, manteaux dans l’entrée ; une nuit sur le canapé, si. Ces deux semaines passent vite quand la date du retour est affichée sur le réfrigérateur et que chacun sait pourquoi l’on attend.',
          'Enfin, résistez à la tentation d’ajouter votre propre produit par-dessus le nôtre. Vous risqueriez de repousser des insectes vers une pièce saine et de brouiller la lecture du contrôle. Si la situation vous semble anormale, un appel suffit, et nous vous disons s’il faut avancer la visite ou simplement patienter. Pour comprendre les délais, lisez [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Mantes-la-Jolie : les étapes pour une famille du Val Fourré',
    intro: 'Exemple type : un quatre-pièces au septième étage, deux adultes, trois enfants, deux chambres touchées, un bailleur prévenu la veille.',
    etapes: [
      { t: 'Le bon message', x: 'Une photo, l’étage, le nombre de lits. WhatsApp ou téléphone au 07 68 07 72 19, à l’heure qui vous convient, dimanche compris.' },
      { t: 'Le document pour le bailleur', x: 'Le devis gratuit précise pièces, méthode et prix. Vous le transmettez tel quel, avec votre courrier et vos images.' },
      { t: 'Deux soirées de préparation', x: 'Un sac par personne, les draps à 60 °C, les doudous au congélateur. Les lits restent dans leur chambre.' },
      { t: 'Le passage n° 1', x: 'Inspection des cinq couchages et du salon. Froid sur la literie, vapeur ou insecticide dans les fentes si la colonie est ancienne.' },
      { t: 'Le passage n° 2', x: 'Dix à quinze jours plus tard, pour les larves sorties entre-temps. Il est compris, vous n’avez rien à régler de plus.' },
      { t: 'La vie reprend', x: 'Attestation pour vous et pour le bailleur. La garantie court un an ; gardez un drap clair en service pour voir sans chercher.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un problème de punaises de lit à Mantes-la-Jolie : six preuves à demander',
    intro: 'Un traitement des punaises de lit se choisit à froid : un budget familial ne supporte pas deux erreurs de suite. Demandez des preuves plutôt que des promesses, même à nous.',
    criteres: [
      { t: 'Un devis qui nomme vos chambres', x: 'Il doit être lisible par quelqu’un qui n’a pas assisté à la visite, à commencer par le bailleur qui le recevra.' },
      { t: 'Un prix annoncé avant de venir', x: 'Le nôtre part de **290 € TTC** pour un studio ou un T1. Un quatre-pièces est chiffré gratuitement, sur photos et questions.' },
      { t: 'Un certificat en cours', x: 'Pas de produit professionnel sans **Certibiocide**. Un exterminateur en règle le sort de sa poche sans discuter.' },
      { t: 'Une réponse pour chaque âge', x: 'Nourrisson, femme enceinte, aîné : demandez ce qui change. Le froid et la vapeur permettent de se passer d’insecticide dans une chambre d’enfant.' },
      { t: 'Une seconde visite déjà datée', x: 'Deux passages compris, dix à quinze jours d’écart. Notez les deux rendez-vous sur le même calendrier.' },
      { t: 'Un papier à la sortie', x: 'Attestation et garantie d’un an. Toute société de désinsectisation qui a fini son travail peut l’écrire.' },
    ],
  },
  faq: [
    { q: 'Peut-on laver le linge infesté dans une laverie automatique ?', a: 'Oui, à condition de transporter le linge dans des sacs bien fermés et de le verser directement dans le tambour. Choisissez 60 °C, puis un séchage chaud. Repartez avec des sacs neufs, jamais ceux de l’aller. Évitez de poser quoi que ce soit sur les tables de pliage : vous protégez ainsi les clients suivants autant que vous.' },
    { q: 'Mon enfant dort par terre sur un matelas : est-il plus exposé ?', a: 'Le matelas au sol facilite l’accès, car il touche la plinthe et retient la poussière sur tout son pourtour. Relevez-le chaque matin contre un mur, regardez sa face cachée et passez l’aspirateur dessous. Un cadre simple, décollé du mur, rend la surveillance plus facile. En cas de traces, laissez le matelas dans la pièce et appelez-nous.' },
    { q: 'Les punaises de lit peuvent-elles passer par la gaine du vide-ordures ou des poubelles ?', a: 'Une gaine relie des étages et peut servir de passage, mais l’insecte cherche des dormeurs, pas des déchets. Le risque réel vient d’un matelas ou d’un fauteuil déposé dans le local. Emballez tout objet infesté avant de le jeter et prévenez le gardien, qui pourra demander un enlèvement plus rapide.' },
    { q: 'Que faire si un seul lit sur quatre est touché ?', a: 'Traitez ce lit et faites contrôler les trois autres, sans changer les dormeurs de place. L’erreur classique consiste à mettre l’enfant piqué dans la chambre d’à côté. Notez les réveils, lavez les draps à 60 °C, fermez la porte dans la journée. Le devis ne retient que les pièces où l’insecte est présent.' },
    { q: 'Combien de temps doit-on garder les vêtements en sacs après le traitement ?', a: 'Jusqu’au second passage au moins, soit dix à quinze jours après le premier. Sortez seulement ce que vous portez, puis relavez-le. Les sacs propres restent loin des lits et portent une étiquette. Quand le technicien a contrôlé la chambre et remis l’attestation, vous rangez l’armoire, une étagère à la fois.' },
    { q: 'Une aide existe-t-elle pour comprendre ses droits de locataire ?', a: 'Oui, le numéro national 0806 706 806 renseigne locataires et propriétaires sur les punaises de lit. Préparez votre bail, vos photos et la copie du courrier envoyé au bailleur. Le conseiller vous indiquera la marche à suivre selon votre situation. De notre côté, nous fournissons un devis écrit que vous pouvez joindre au dossier.' },
  ],
}
export default plus
