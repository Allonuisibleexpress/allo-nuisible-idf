// Dépigeonnage à Saint-Maur-des-Fossés (26/12/2026). Angle : la maison et son propriétaire. Faire le tour de chez soi, du portail au faîtage, et séparer le ramier du jardin (qu’on laisse) du biset du toit (qu’on écarte).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-maur-des-fosses.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('94068', 'Saint-Maur-des-Fossés')
const INSEE = { label: 'Insee, dossier complet, Saint-Maur-des-Fossés (94068), RP 2023 : types de logements et statut d’occupation', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94068' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Dans le cerisier, un gros pigeon roucoule : laissez-le chanter. Sous vos tuiles, un autre a trouvé le trou laissé par la dernière tempête : celui-là, parlons-en. À Saint-Maur-des-Fossés et à La Varenne, le dépigeonnage concerne d’abord une maison, son toit, ses lucarnes et son jardin. Nous faisons le tour avec vous, puis nous protégeons ce qui doit l’être.',
  societe: {
    titre: 'Société de dépigeonnage à Saint-Maur-des-Fossés (94100, 94210) : le tour de la maison',
    paras: [
      'Ici, un logement sur trois est une maison, et six ménages sur dix possèdent leurs murs. Cela change la conversation. Pas d’assemblée générale à attendre, pas de gestionnaire à convaincre : **vous décidez, et vous vivez avec le résultat**. En contrepartie, personne ne surveille la toiture à votre place. Notre **société de dépigeonnage** commence donc par une promenade autour du pavillon, le nez en l’air, du portail jusqu’au pignon arrière.',
      'Que cherchons-nous ? Une gouttière qui verdit, une plume collée à une lucarne, une traînée claire sur l’ardoise, une ventilation de comble sans grille. Le toit et la façade d’une maison font partie de ce que nous protégeons nous-mêmes, **sur devis**, comme les balcons, les fenêtres et les cours. L’accès se prépare avant la visite : pente, hauteur, passage dans le jardin, place pour une nacelle si besoin.',
      'Saint-Maurice, notre point de départ, est tout proche de la boucle. Sept jours sur sept, le soir et le week-end coûtent la même chose que le mardi matin. Un grenier visité par des oiseaux peut avoir d’autres pensionnaires : lisez au besoin notre page sur les [souris à Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses) ou sur les [frelons à Saint-Maur-des-Fossés](/destruction-nid-frelon/saint-maur-des-fosses).',
    ],
  },
  chiffres: [
    { valeur: '12 859', texte: 'maisons à Saint-Maur-des-Fossés, un tiers des logements : la question des pigeons se joue donc d’abord sur les toits.', source: INSEE },
    { valeur: '61,7 %', texte: 'des ménages sont propriétaires de leur logement. Celui qui voit le problème est aussi celui qui peut le régler.', source: INSEE },
    { valeur: '35 à 37 jours', texte: 'séparent l’éclosion des premiers vols chez le biset. Un nid de comble découvert trop tard repousse la fermeture d’autant.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes annuelles, au maximum, pour un oiseau : la Ville de Paris signale aussi les gouttières bouchées par les plumes et les nids.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Saint-Maur-des-Fossés : cinq promenades dans la boucle de la Marne',
    intro: 'Huit quartiers, une seule presqu’île, et des toits de tous les âges. Suivez-nous de la place d’Armes à la rivière.',
    zones: [
      {
        nom: 'Le Vieux Saint-Maur et la place d’Armes',
        texte: 'Brique et pierre alternées, souches de cheminée, toitures à plusieurs pans : l’architecture ancienne multiplie les **raccords**. Chaque noue, chaque rencontre entre deux pentes retient feuilles et brindilles, et l’oiseau n’a plus qu’à s’asseoir dessus. Un nettoyage de ces creux précède toute protection. Sur un bâtiment de caractère, nous proposons le dispositif qui se voit le moins, quitte à prévoir plus de fixations.',
        photo: photoVille('saint-maur-des-fosses', 'lycee-teilhard-place-d-armes.jpg', 'Un bâtiment en brique et pierre à hautes toitures sur la place d’Armes pavée de Saint-Maur-des-Fossés', 'La **place d’Armes** : des toits à plusieurs pans, des cheminées, et dans chaque angle un creux possible.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lyc%C3%A9e_Teilhard_Chardin_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2020-08-24_-_1.jpg'),
      },
      {
        nom: 'Adamville, ses commerces et son cinéma',
        texte: 'Autour de la mairie et de la place, la ville devient plus serrée : boutiques en bas, logements au-dessus. Une façade à **fronton, consoles et balustrade**, comme celle du cinéma, montre bien où un pigeon trouverait à se poser. Le propriétaire des murs y surveille les moulures, le commerçant son store. Nous conseillons un seul devis à deux lignes plutôt que deux interventions étrangères l’une à l’autre.',
        photo: photoVille('saint-maur-des-fosses', 'adamville-cinema-lido.jpg', 'La façade à fronton et balustrade du cinéma d’Adamville à Saint-Maur-des-Fossés', 'Le **cinéma d’Adamville** : un fronton, une balustrade, des consoles, soit une leçon de perchoirs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Lido_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_2.jpg'),
      },
      {
        nom: 'Les avenues de pavillons, comme celle des Érables',
        texte: 'Toit mansardé d’un côté, pignon de tuiles de l’autre, garage accolé, arbre dans la cour : la rue résidentielle type. Le **toit bas du garage** est le marchepied, la gouttière le couloir, la lucarne la chambre. En remontant ce chemin, nous trouvons le point où l’interrompre. Il arrive qu’une seule ouverture grillagée fasse plus que cinq mètres de pics posés au mauvais endroit.',
        photo: photoVille('saint-maur-des-fosses', 'maison-avenue-des-erables.jpg', 'Une maison en pierre à toit mansardé et un pignon couvert de tuiles avenue des Érables à Saint-Maur-des-Fossés', 'L’**avenue des Érables** : un toit mansardé, un pignon de tuiles, un garage bas, trois niveaux à inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_15_Avenue_%C3%89rables_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'La Varenne-Saint-Hilaire et les grandes demeures',
        texte: 'Le 94210 rassemble de belles maisons et des jardins profonds. Une couverture d’ardoise percée de **lucarnes en série** ressemble à une rangée de porches minuscules. Chaque avancée abrite un appui, chaque joue de zinc un angle calme. Sur ce type de toit, percer au hasard serait une faute. La protection s’appuie sur l’encadrement des lucarnes ou sur la maçonnerie, jamais sur l’ardoise elle-même.',
        photo: photoVille('saint-maur-des-fosses', 'villa-medicis-musee.jpg', 'La façade de la villa Médicis à Saint-Maur-des-Fossés, son toit d’ardoise et sa rangée de lucarnes', 'La **villa Médicis**, à Saint-Maur : une ligne de lucarnes sur l’ardoise, à examiner une par une.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_M%C3%A9dicis_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_1.jpg'),
      },
      {
        nom: 'Les bords de Marne, de La Pie à Champignol',
        texte: 'La rivière entoure presque toute la commune, doublée d’une bande d’arbres. C’est le royaume des **ramiers**, et nous n’avons rien à y faire. En retrait de la berge, les maisons ouvrent de larges terrasses vers l’eau, et quelques immeubles se dressent du côté de Saint-Maur-Créteil. Là, une pergola, un store coffre ou un balcon d’angle peuvent séduire un couple de bisets qui boit en face.',
        photo: photoVille('saint-maur-des-fosses', 'marne-boucle.jpg', 'La Marne et ses berges boisées au sud de Saint-Maur-des-Fossés', 'La **Marne au sud de la presqu’île** : aux arbres les ramiers, aux terrasses riveraines notre attention.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2026-04-02_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un pigeon au jardin, un autre sur le toit : apprenez à les séparer à Saint-Maur',
    intro: 'Avant de payer quoi que ce soit, sachez lequel vous dérange. L’un des deux n’a peut-être besoin que de votre patience.',
    items: [
      {
        nom: 'Le pigeon du toit : le biset',
        texte: 'Il arpente le faîtage, se glisse sous une tuile, ressort par la lucarne. Son cou brille en **vert et mauve**, son corps est gris, parfois tacheté. Dans la vie sauvage, il pond sur une corniche de falaise ; chez vous, le plancher du grenier fait l’affaire. C’est lui qui laisse des amas de fientes et justifie une fermeture.',
        photo: { ...PH_BISET, legende: 'Le **biset**, même au sol, reste un oiseau de rebord : vérifiez vos combles si le couple est assidu.' },
      },
      {
        nom: 'Le pigeon du jardin : le ramier',
        texte: 'Il pèse sur les branches, picore la pelouse, fait un vacarme en décollant du laurier. La **marque blanche de l’adulte**, visible de part et d’autre du cou, ne trompe pas. Un nid dans un arbre ne met pas la maison en danger. S’il salit la table de la terrasse, déplacez la table le temps de la nichée, et tout rentre dans l’ordre.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** élève ses petits dans les branches : dans un jardin, il est simplement chez lui.' },
      },
      {
        nom: 'Le nid de grenier ou de jardinière',
        texte: 'Vous montez chercher une malle et découvrez deux œufs entre les solives. Redescendez sans rien bouger, refermez la trappe et **notez le jour**. La loi protège cette ponte, quel que soit l’endroit. Nous évaluerons sur photo l’âge probable de la nichée, puis la date à partir de laquelle l’ouverture pourra être grillagée.',
        photo: { ...PH_NID, legende: 'Une **ponte de deux œufs** : dans un pot ou sur un plancher, la règle est la même, on n’y touche pas.' },
      },
      {
        nom: 'Le dépôt qui s’accumule dans les combles',
        texte: 'Sous une poutre de grenier, la couche peut vieillir des années à l’insu de tous. Elle est sèche, légère, et un courant d’air la soulève. Ce sont ces **poussières inhalées** qui exposent à l’ornithose. N’y envoyez ni un enfant ni une personne fragile. Le ramassage se fait à l’humide, avec protection des voies respiratoires.',
        photo: { ...PH_FIENTES, legende: 'Des **fientes anciennes et friables** : on ouvre la trappe, on regarde, on referme et on s’équipe.' },
      },
    ],
  },
  local: {
    titre: 'Dépigeonnage d’une maison à Saint-Maur : le tour du propriétaire en quatre haltes',
    paras: [
      '**Première halte, le trottoir d’en face.** Reculez jusqu’à voir le toit entier. Une ligne blanche sous le faîtage, une tuile de travers, une souche garnie de brindilles se repèrent d’ici, sans échelle. Prenez la photo de cet endroit précis : elle vaut mieux que dix clichés pris du jardin. Regardez aussi les deux maisons voisines, car un toit mitoyen continue le vôtre.',
      '**Deuxième halte, la descente de gouttière.** Un filet d’eau qui coule à côté pendant l’averse, de la mousse le long du mur, un clapotis inhabituel : quelque chose bouche. Il peut s’agir de feuilles, ou d’un nid tombé dans la cuvette. Dans une ville aussi arborée, l’un n’exclut pas l’autre. L’eau qui déborde finit par marquer l’enduit, puis la pièce du dessous.',
      '**Troisième halte, le grenier, en plein jour.** Éteignez la lampe et cherchez les points lumineux. Chaque rayon de soleil indique un passage, et **un pigeon se contente d’un trou qui vous paraît modeste**. Écoutez ensuite. Des pas mous et un roucoulement font penser à un oiseau ; une course nocturne derrière l’isolant désigne un rongeur, et notre page [dératisation à Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses) sera plus utile.',
      '**Dernière halte, le jardin.** Une mangeoire bien garnie, une gamelle dehors, un poulailler, et le voisinage ailé se donne le mot. Rien n’interdit d’aimer les mésanges. Mais une distribution qui profite surtout aux pigeons doit s’arrêter, d’autant que le règlement sanitaire départemental la défend. Un jardin sans buffet et un toit sans trou, voilà l’essentiel de la prévention saint-maurienne.',
    ],
  },
  intervention: {
    titre: 'Votre dépigeonnage à Saint-Maur-des-Fossés (94100, 94210), étape par étape',
    etapes: [
      { t: 'La vue d’en face', x: 'Envoyez l’image du toit ou du balcon, puis un détail du point sali. Pour une petite protection de balcon ou de rebord, le tarif débute **à 150 € TTC avec la pose**. Un toit, une terrasse ou une façade se chiffrent gratuitement, après examen de l’accès ([voir nos tarifs pigeons](/tarifs/pigeons)).' },
      { t: 'Le grenier avant le grillage', x: 'Aucun traitement ne commence par un trou bouché : nous nous assurons d’abord que les combles sont vides. Un adulte se guide vers la sortie ; des œufs ou des petits repoussent la suite. Cette vérification passe avant tout le reste.' },
      { t: 'Le propre', x: 'Plumes, fientes et vieux nids sont mouillés avant d’être retirés. Nous désinfectons ensuite les supports. Si un nid vide encombre la gouttière dans la zone traitée, signalez-le dès le devis pour qu’il soit compris dans le nettoyage.' },
      { t: 'La fermeture et le second regard', x: 'Grillage au comble, pics sur une rive, filet sur le balcon ou la pergola. Puis retour sur le trottoir pour vérifier l’ensemble. **Douze mois de garantie sur la pose** : un oiseau obstiné qui passerait encore nous ramène chez vous.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur dans le jardin ? Cinq histoires de Saint-Maur qui montrent mieux',
    cas: [
      { t: 'Le trou sous la lucarne', x: 'Situation type d’un pavillon mansardé : des pas au-dessus de la chambre, une plume dans l’escalier du grenier. La joue de zinc s’est écartée. Le comble est vérifié vide, nettoyé, puis l’ouverture reçoit un grillage qui laisse passer l’air. Le zinc lui-même revient au couvreur.' },
      { t: 'La pergola face à la Marne', x: 'Imaginons un repas de famille écourté par une pluie de fientes. Les oiseaux dorment sur les poutres, à l’abri du voile. Selon la largeur des bois, des pics discrets ou un filet tendu au-dessus règlent l’affaire. La glycine garde sa place si elle ne tire pas sur les attaches.' },
      { t: 'Le ramier du magnolia', x: 'On nous demande de retirer un nid dans l’arbre. Il est habité, donc protégé, et il ne menace pas la toiture. Nous expliquerions pourquoi ne rien faire, et comment protéger le salon de jardin quelques semaines. Le devis est gratuit, y compris quand il conclut à l’abstention.' },
      { t: 'La maison en travaux de succession', x: 'Cas imaginé : volets clos depuis un an, une vitre de comble brisée, un plancher recouvert. Les héritiers veulent vendre. Le premier devis porte sur le nettoyage humide et la désinfection, le second sur la fermeture. Les visites reprennent dans un grenier présentable.' },
      { t: 'La boutique et l’appartement du dessus', x: 'À Adamville, supposons une enseigne tachée et un balcon habité par le même couple. Traiter la boutique seule ferait monter les pigeons d’un étage. Nous présenterions les deux postes ensemble, chacun libre de payer sa part.' },
    ],
  },
  quiPaie: {
    titre: 'Pavillon, toit mitoyen, location : qui règle le dépigeonnage à Saint-Maur ?',
    paras: [
      '**La maison est à vous** : la dépense aussi, de la gouttière au faîtage. Commencez par ce qui laisse entrer l’eau ou l’oiseau, reportez ce qui n’est qu’inesthétique. Si une tempête a créé l’ouverture, parlez-en à votre assureur avant les réparations et conservez vos photos. Nous ne pouvons pas préjuger de sa réponse.',
      '**Le toit touche celui du voisin** : une rive commune se protège à deux. Présentez-lui le devis avant de le signer, il découvrira peut-être qu’il a la même traînée blanche de son côté. Chacun reste maître de sa couverture, mais une fermeture concertée évite de déplacer les oiseaux de quelques tuiles.',
      '**Vous louez la maison** : l’entretien courant, dont le dégorgement des gouttières et le nettoyage des terrasses, incombe au locataire selon Service-public.fr. Une toiture percée ou un grillage à poser concerne en revanche le bailleur. Notre article [qui règle les nuisibles dans une location](/blog/nuisibles-location-copropriete-qui-paie) aide à écrire la bonne lettre.',
    ],
  },
  faq: [
    { q: 'J’entends roucouler dans mon grenier à Saint-Maur : que faire en premier ?', a: 'Montez de jour, regardez sans déplacer d’objets, cherchez l’ouverture et un éventuel nid. Ne bouchez rien dans la foulée : vous pourriez enfermer un oiseau. Une photo du plancher et une autre du toit nous permettent de vous répondre.' },
    { q: 'Intervenez-vous à La Varenne-Saint-Hilaire (94210) ?', a: 'Oui, c’est la même commune et le même tarif que le 94100. Précisez seulement si la maison dispose d’un accès au jardin par l’arrière, car cela compte pour une éventuelle nacelle.' },
    { q: 'Grimpez-vous sur le toit d’une maison à Saint-Maur ?', a: 'Notre équipe protège elle-même les toitures, sur devis. La façon d’y accéder dépend de la pente, de la hauteur et du terrain. Elle est arrêtée au moment de l’étude, avec une nacelle si besoin, et ne s’improvise jamais.' },
    { q: 'Un ramier niche dans mon arbre, pouvez-vous l’enlever ?', a: 'Pas tant que le nid est occupé : la loi l’interdit. Et hors nichée, un arbre n’est pas un lieu à protéger avec des filets. Si les fientes vous gênent, éloignez la table ou la voiture durant quelques semaines.' },
    { q: 'Quel prix pour fermer un comble aux pigeons ?', a: 'Il n’existe pas de forfait : tout dépend de l’ouverture, de l’accès et du nettoyage à prévoir. Le devis ne coûte rien. À titre de repère, une protection de rebord ou de balcon commence à **150 € TTC**, et la page [prix du dépigeonnage](/tarifs/pigeons) détaille le reste.' },
    { q: 'La Marne attire-t-elle les pigeons dans les jardins de Saint-Maur ?', a: 'L’eau et les arbres conviennent très bien aux ramiers. Le biset, lui, se soucie surtout du bâti. Une maison de berge au toit bien fermé n’a donc pas de raison particulière d’en souffrir davantage qu’une maison du centre.' },
    { q: 'Mon toit est mitoyen, faut-il l’avis du voisin ?', a: 'Pour ce qui se fixe sur votre côté, vous décidez. Pour une rive partagée, son accord est indispensable. Même sans obligation, prévenez-le : il verra du mouvement sur la toiture et pourra faire vérifier la sienne.' },
    { q: 'Une école ou un commerce d’Adamville peut-il demander un devis ?', a: 'Bien sûr. Nous adaptons l’horaire à l’accueil du public, y compris le soir et le week-end, sans hausse de prix. Pour un bâtiment scolaire, la demande émane de la collectivité ou de l’organisme qui le gère.' },
    { q: 'Les pigeons abîment-ils une toiture en ardoise ou en tuile ?', a: 'Leurs fientes sont acides et salissent durablement les matériaux. Le souci principal reste l’eau : un nid dans une noue ou une gouttière la détourne. Nettoyer et empêcher le retour protège donc autant l’intérieur que l’extérieur.' },
    { q: 'Puis-je grillager moi-même une bouche d’aération ?', a: 'Si elle est vide et à portée de main depuis l’intérieur, rien ne l’interdit. Vérifiez deux points : aucun animal derrière, et une maille qui laisse circuler l’air. Dès qu’il faut monter sur la couverture, abstenez-vous et faites appel à nous.' },
    { q: 'Je nourris les oiseaux en hiver, est-ce la cause ?', a: 'Une mangeoire réservée aux petits passereaux ne pose pas la même question qu’un seau de pain. Si les pigeons finissent les graines au sol, ramassez-les ou suspendez la distribution. Leurs restes nourrissent aussi [d’autres visiteurs moins poétiques](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    { q: 'Quand vaut-il mieux fermer un toit ?', a: 'Dès que l’endroit est vide, sans viser un mois idéal. Un couple de bisets peut enchaîner sept ou huit couvées dans l’année, si bien qu’un trou laissé ouvert « jusqu’à l’automne » peut être repris entre-temps.' },
    { q: 'Un filet sur un balcon de caractère gâchera-t-il la façade ?', a: 'Le regard s’arrête d’abord sur la couleur, ensuite sur les plis. Une maille sombre, bien plane, posée en retrait de la balustrade se fait discrète. Sur un simple appui décoré, un fil ou des pics étroits conviennent mieux.' },
    { q: 'Que faire d’un nid vide trouvé dans une lucarne ?', a: 'S’il provient d’un biset et que personne n’y revient, il peut partir, à l’humide et avec des gants. Surveillez-le tout de même sur une journée. Le guide [enlever un nid de pigeon](/blog/nid-de-pigeon-balcon-enlever) rappelle les précautions et la règle.' },
    { q: 'Et si c’est un moineau ou une hirondelle ?', a: 'On ne touche à rien, même une fois l’oiseau parti. Ces espèces sont protégées, leur nid aussi. Certaines maisons anciennes en abritent sous l’avant-toit, et c’est une raison de plus pour identifier avant d’agir.' },
    { q: 'Le nettoyage d’un grenier est-il dangereux ?', a: 'Un dépôt sec dégage des particules qu’il vaut mieux ne pas respirer. Avec un masque FFP2, des gants, une combinaison et de l’eau, l’exposition est limitée. Une personne dont les défenses sont affaiblies doit rester à l’écart. Voyez [comment retirer des fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'La mairie de Saint-Maur-des-Fossés vient-elle dans les jardins ?', a: 'Un terrain privé reste sous la responsabilité de son propriétaire. La commune peut être alertée pour une place, un square ou un nourrissage sur la voie publique. Donnez une adresse et un horaire, plutôt qu’une plainte générale.' },
    { q: 'Avez-vous besoin que je sois présent ?', a: 'Pour un grenier ou un balcon, oui, vous ou une personne de confiance, le temps d’ouvrir et de valider l’endroit. Pour une façade accessible depuis le jardin, nous en convenons ensemble avant le rendez-vous.' },
    { q: 'Quelles communes autour de la boucle desservez-vous ?', a: 'Joinville-le-Pont, Maisons-Alfort, Bonneuil-sur-Marne, Sucy-en-Brie, Chennevières-sur-Marne, avec des pages dédiées aux [pigeons à Créteil](/depigeonnage/creteil) et aux [pigeons à Champigny-sur-Marne](/depigeonnage/champigny-sur-marne). Toute l’Île-de-France est concernée : [en savoir plus sur le service](/services/pigeons).' },
    { q: 'Comment décrire mon toit au téléphone ?', a: 'Dites « tuile » ou « ardoise », le nombre d’étages, la présence d’un garage accolé et le côté où passent les oiseaux. Le **07 68 07 72 19** reçoit aussi les photos par WhatsApp, ce qui évite les longues descriptions.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Saint-Maur-des-Fossés', 'boucle de la Marne, huit quartiers, maisons individuelles, codes postaux'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons d’une maison à Saint-Maur-des-Fossés (94100, 94210)',
      points: [
        '**Arbre** : laissez le ramier. **Toit** : fermez-le au biset.',
        '**Regardez depuis la rue** avant de sortir une échelle.',
        '**Un rayon de lumière** dans le grenier révèle une entrée.',
        '**Aucun trou bouché** sans avoir contrôlé les combles.',
        '**Gouttière qui déborde** : pensez au nid, pas seulement aux feuilles.',
        '**Toiture ou pergola** : étude gratuite, travaux sur devis.',
        '**Rebord ou balcon** : 150 € TTC au départ, matériel et pose ([tarifs pigeons](/tarifs/pigeons)), avec un an de garantie.',
      ],
    },
    barometre: 'Nous donnons l’origine de chaque nombre en fin de page, qu’il touche à l’habitat ou à la vie des oiseaux. Pour les amateurs d’images, un [balcon sali puis protégé](/blog/depigeonnage-balcon-filet-nettoyage) est raconté sur notre blog.',
    interventionNote: 'Les coupes de terre sous un avant-toit et les pailles qui dépassent d’une tuile ne sont pas l’œuvre d’un pigeon. Hirondelles, martinets et moineaux jouissent d’une protection complète. [Notre page d’identification](/identifier-nuisible) lève le doute avant tout devis.',
    methodes: {
      titre: 'Traitement anti-pigeons, du portail au faîtage : ce qui convient à chaque partie',
      intro: 'Une maison se compose de plusieurs supports, parfois à deux mètres l’un de l’autre. Nous montons du plus bas au plus haut.',
      items: [
        { t: 'La terrasse et la pergola : filet ou pics', x: 'Une structure ouverte sur le ciel se couvre d’un filet tendu ; des poutres isolées se contentent d’une rangée de pics en inox. Le choix dépend de la largeur des bois et des plantes en place.' },
        { t: 'L’appui de fenêtre : pics étroits', x: 'La tablette est lavée, séchée, puis équipée sur toute sa longueur. Pensez à nous dire si les volets battants viennent se rabattre dessus : la hauteur du dispositif en tient compte.' },
        { t: 'Le balcon : filet en retrait', x: 'Posé derrière une balustrade ancienne, le filet préserve le dessin de la façade. Son câble fait le tour de l’ouverture et se tend jusqu’à effacer les plis.' },
        { t: 'La rive et le faîtage : fil ou pics', x: 'Le traitement d’une ligne de toit commence par l’inspection du support. Rien ne se fixe dans une tuile fragile. L’accès, nacelle si besoin, figure dans l’étude.' },
        { t: 'Le comble : grillage aéré', x: 'Lucarne, bouche de ventilation ou trou sous rive se ferment avec une maille métallique. La charpente continue de respirer. Le ménage du plancher est prévu avant, à l’humide.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage d’un pavillon à Saint-Maur : six habitudes de notre équipe',
      items: [
        { t: 'Regarder toute la maison', x: 'Vous nous appelez pour la lucarne, nous regardons aussi le garage et la gouttière. Vous restez libre de ne traiter que la première.' },
        { t: 'Ménager le jardin', x: 'Massifs, bassin, mobilier : dites-nous ce qui est fragile. Le passage du matériel se prépare en fonction de votre terrain.' },
        { t: 'Savoir refuser', x: 'Un ramier dans un érable ou une hirondelle sous la rive ne donneront pas lieu à une pose. Vous aurez une explication à la place.' },
        { t: 'Travailler en hauteur nous-mêmes', x: 'La toiture et la façade sont de notre ressort, sur devis. Vous gardez un seul interlocuteur pour le nettoyage et pour la protection.' },
        { t: 'Distinguer notre rôle du couvreur', x: 'Nous empêchons les oiseaux d’entrer. Refaire une noue, changer des ardoises ou reprendre le zinc demande un autre métier, et nous vous le signalons.' },
        { t: 'Épargner les animaux', x: 'Aucun produit mortel, aucune cage. Un grillage ou un filet bien tendu est une barrière, pas un piège, et vos animaux domestiques gardent leur jardin.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Saint-Maur : inspecter sans prendre de risques',
      faire: [
        'Photographier le toit **depuis le trottoir opposé**.',
        'Fermer la **trappe du grenier** et la garder fermée.',
        'Placer un **seau sous la fuite** si la gouttière déborde.',
        'Couvrir le **salon de jardin** pendant une nichée.',
        'Laisser un **passage libre** vers la façade à examiner.',
      ],
      eviter: [
        'Monter à l’**échelle** pour déloger un couple.',
        'Calfeutrer une ouverture **à la nuit tombée**.',
        'Tailler la haie où un **ramier couve**.',
        'Secouer des **cartons souillés** dans le grenier.',
        'Laisser **pain et croquettes** sur la terrasse.',
      ],
      note: 'Pas de plume, mais des bruits de course ou de rongement ? Reportez-vous à [ce guide des bruits de plafond](/blog/bruits-faux-plafond-quel-animal) avant d’accuser un oiseau.',
    },
    tarifsIntro: 'Pour une maison, le prix tient moins à la taille du toit qu’au chemin pour l’atteindre. Un balcon de plain-pied et une lucarne au-dessus d’une véranda ne demandent pas la même organisation.',
    garantie: {
      titre: 'Dépigeonnage garanti un an : refaites le tour à chaque saison',
      paras: [
        'Le lendemain de la pose, l’oiseau revient constater. Il longe la gouttière, tourne la tête, puis cherche ailleurs. Si au bout de quelques jours il a trouvé un accès, retournez sur le trottoir d’en face et refaites la même photo. En comparant les deux images, nous saurons **où corriger**, et cette reprise est couverte pendant un an.',
        'Gardez l’habitude du tour du propriétaire. Un orage déplace une tuile, une branche plie un grillage, un artisan décroche un câble pour repeindre. Aucune protection ne survit à l’oubli. Quatre promenades par an, une à chaque changement de saison, suffisent à repérer ce qui a bougé.',
      ],
    },
    pros: {
      titre: 'Commerces, gérants et associations de Saint-Maur : nos réponses aux professionnels',
      intro: 'La ville n’est pas faite que de pavillons. Rues commerçantes, petites copropriétés et équipements sportifs ont aussi leurs perchoirs.',
      items: [
        { t: 'Boutiques d’Adamville et de La Varenne', x: 'Le store, le bandeau et l’appui du premier étage forment un ensemble. Nous intervenons fermeture faite, afin de ne pas gêner vos clients.' },
        { t: 'Agences et gestionnaires locatifs', x: 'Une maison inoccupée se dégrade sans témoin. Faites vérifier lucarnes et grilles avant la remise en location, puis demandez une étude si des traces apparaissent.' },
        { t: 'Clubs et équipements', x: 'Tribune couverte, préau, vestiaire : la poutre au-dessus des bancs passe en premier. Le dépigeonnage se cale entre deux périodes d’utilisation.' },
        { t: 'Petites copropriétés', x: 'À six ou huit lots, tout le monde se connaît et la décision va vite. Le syndic, même bénévole, reste le signataire. D’autres exemples sont réunis sur [l’espace copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Maison fermée aux pigeons, jardin ouvert aux oiseaux : cinq principes',
      items: [
        { t: 'Vider la gouttière avant l’hiver', x: 'L’eau circule, et le regard de celui qui nettoie découvre au passage la première brindille. Confiez ce travail à une personne équipée.' },
        { t: 'Faire suivre la toiture', x: 'Après chaque coup de vent, un coup d’œil. Une ardoise remplacée dans la semaine n’aura pas le temps de devenir une porte.' },
        { t: 'Choisir la bonne mangeoire', x: 'Un modèle fermé, une petite quantité, un plateau nettoyé. Si le sol se couvre de graines, l’offre est trop généreuse.' },
        { t: 'Aérer sans ouvrir la voie', x: 'Une fenêtre de toit entrebâillée tout l’été mérite un grillage. La chaleur sort, le couple curieux reste dehors.' },
        { t: 'Garder les poutres visibles', x: 'Un grenier encombré cache un nid pendant des mois. Dégagez au moins la zone des ouvertures pour voir le plancher d’un seul regard.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Saint-Maur-des-Fossés (94100, 94210) : l’eau, l’air, l’oiseau',
      paras: [
        'Trois signaux justifient un appel en urgence. **L’eau** : une gouttière obstruée déborde vers l’intérieur. **L’air** : des poussières de fientes tombent dans une pièce habitée. **L’oiseau** : il est prisonnier derrière une lucarne ou dans un filet. Hors de ces cas, prenez le temps de la photo ; l’**urgence** véritable se reconnaît à ce qu’elle empire d’heure en heure.',
        'Composez le **07 68 07 72 19**, dimanche inclus, au tarif habituel. Expliquez l’accès au jardin et la hauteur du toit. Nous dirons franchement si un nid occupé impose d’attendre. Un oiseau blessé trouvera de l’aide auprès d’un centre de soins spécialisé, que nous ne remplaçons pas.',
      ],
    },
    mairieNote: 'La **mairie de Saint-Maur-des-Fossés** intervient sur l’espace public, à Saint-Maur comme à La Varenne. Votre toit, votre terrasse et votre arbre sont **privés**. En location, commencez par le **propriétaire** ; en petite copropriété, par le **syndic**.',
  },
}

export default fiche
