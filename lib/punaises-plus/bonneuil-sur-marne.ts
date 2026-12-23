import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94011',
  signes: {
    titre: 'Six preuves de punaises de lit à reconnaître dans un logement de Bonneuil-sur-Marne',
    intro: 'Un bailleur ou un propriétaire réagit plus vite à une image nette qu’à une description. Avant de nettoyer quoi que ce soit, photographiez ce que vous trouvez, une pièce de monnaie posée à côté pour donner l’échelle.',
    items: [
      'De la couleur d’une châtaigne, elle marche mais ne vole ni ne saute. Dans un immeuble de la **cité jaune**, surveillez l’angle où le mur de la chambre rejoint la gaine.',
      'La larve ressemble à un adulte réduit et décoloré. Dans un lit superposé, dévissez le cache de l’échelle : le creux du montant lui convient à merveille.',
      'Leur coque nacrée adhère au support, même après un coup d’aspirateur. Cherchez-les au dos d’un cadre ou sous l’agrafe du tissu de sommier.',
      'Des ponctuations foncées, un peu en relief sur le plastique, en auréole sur le coton. Le rail du rideau au-dessus du lit en montre parfois avant le matelas.',
      'Les marques n’apparaissent pas chez tout le monde, et elles surgissent parfois plusieurs jours après. Dans une fratrie, un seul enfant peut réagir.',
      'Quand la couture du matelas paraît sale sur toute sa longueur, la colonie est bien en place. Refermez le drap, prévenez, et continuez à dormir dans ce lit.',
    ],
  },
  chiffres: {
    titre: 'Bonneuil-sur-Marne et les punaises de lit : le parc de logements passé à la loupe',
    intro: 'Plus de logements sociaux que de propriétaires, des bâtiments du même âge, des familles menées par un seul adulte : trois traits de la commune qui pèsent sur l’organisation d’un traitement. Les voici, chiffres de l’Insee en main.',
    lignes: [
      { i: 'Logements HLM loués vides', v: '3 712, soit 51,1 %', x: 'Un ménage sur deux a le même type d’interlocuteur. Un signalement bien rédigé peut servir à tout un escalier.' },
      { i: 'Même part en 2012', v: '61,7 %', x: 'Le parc social recule en proportion, les copropriétés prennent leur place : le syndic devient un acteur du dossier.' },
      { i: 'Propriétaires', v: '2 395 ménages, contre 1 668 en 2012', x: 'De nouveaux acquéreurs découvrent les charges, l’assemblée générale et les responsabilités qui vont avec.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '2 878, soit 40,4 %', x: 'Quatre logements sur dix datent de la même époque, avec des réseaux verticaux qui relient les étages.' },
      { i: 'Appartements', v: '5 820, soit 76,6 %', x: 'Le mur du voisin commence derrière votre tête de lit. Écarter celle-ci de quelques centimètres facilite déjà le contrôle.' },
      { i: 'Familles monoparentales', v: '1 353 ménages, soit 18,6 %', x: 'Un seul adulte pour porter les sacs et répondre au bailleur : la préparation doit être allégée, pas copiée d’un manuel.' },
      { i: 'Habitants de moins de 15 ans', v: '4 028, soit 22,0 %', x: 'Lits à barreaux, lits gigognes, doudous : autant à vérifier avec des outils sans produit.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 143 chambres', x: 'Des voyageurs professionnels pour quelques nuits, et des valises qui repartent vers d’autres départements.' },
      { i: 'Logements vacants', v: '289', x: 'Un appartement vide au milieu d’un étage touché ne doit pas être sauté lors du contrôle.' },
    ],
    note: 'Ces informations proviennent du recensement de 2023 et du fichier hôtelier de janvier 2026. Nous les utilisons pour décrire le bâti. Pour les données sur l’insecte en France, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Bonneuil-sur-Marne : quelle réponse pour quel logement ?',
    intro: 'Six portes, six dossiers. Pour chacune, l’endroit où nous regardons d’abord, la technique la mieux adaptée et une tâche que vous pouvez accomplir seul.',
    lignes: [
      { l: 'Trois-pièces de la cité Verdun-Saint-Exupéry', risque: 'Chambres mitoyennes, gaine, dessous des radiateurs', methode: 'Protocole **mixte**, puis liste des logements à contrôler', preparer: 'Écrire au bailleur, conserver une copie datée' },
      { l: 'Appartement récent à la cité Fabien', risque: 'Meubles venus de l’ancien logement', methode: '**Neige carbonique** meuble par meuble', preparer: 'Laisser le mobilier au centre des pièces' },
      { l: 'Maison ancienne du Vieux-Bonneuil', risque: 'Lames de plancher, portes de placard, lit en bois', methode: '**Vapeur sèche** dans les joints, froid sur le couchage', preparer: 'Libérer les bas de placard' },
      { l: 'Copropriété autour de la place des Libertés', risque: 'Canapé, cloison du palier, chambre d’enfant', methode: 'Froid et vapeur, compte rendu remis au syndic', preparer: 'Prévenir le conseil syndical par message' },
      { l: 'Chambre d’hôtel', risque: 'Tête de lit fixée au mur, sommier tapissier', methode: 'Cryogénie, chambres mitoyennes inspectées', preparer: 'Fermer la chambre avec sa literie dedans' },
      { l: 'Salle de repos d’une entreprise du port', risque: 'Banquette, casiers, blousons', methode: 'Traitement hors des heures de travail, attestation', preparer: 'Faire vider les casiers la veille' },
    ],
    fin: 'Pour un traitement des punaises de lit, votre situation combine peut-être deux lignes, par exemple une copropriété et un enfant en bas âge. Dites-le dans votre message, le protocole en tiendra compte. Les éléments qui composent le devis sont sur la page [tarif punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Bonneuil-sur-Marne : organiser la riposte sans s’épuiser',
    intro: 'Le plus dur n’est pas l’insecte, c’est le linge, le courrier, le travail qui continue. Ce guide avance par problèmes concrets et propose, pour chacun, une façon de s’en sortir.',
    blocs: [
      {
        t: 'Pas de machine assez grande : réussir sa tournée de laverie',
        paras: [
          'Une couette, quatre parures de draps, les pyjamas de toute une famille : le lave-linge de la cuisine n’y suffit pas. La laverie devient votre alliée, à condition d’y aller avec un plan. Chez vous, remplissez les sacs **au pied du lit**, fermez-les d’un nœud serré, posez-les directement dans le chariot. Rien ne transite par le canapé ni par la banquette de la voiture sans protection.',
          'Sur place, versez le contenu dans le tambour d’un seul geste et jetez aussitôt le sac vide dans une poubelle extérieure. Choisissez le programme à 60 °C, pas une version rapide à basse température. Enchaînez avec le séchoir bien chaud, car la chaleur sèche atteint les coutures épaisses. Pliez ensuite sur une table propre et rangez dans des sacs neufs, d’une couleur différente. On distingue ainsi le propre du reste au premier regard.',
          'De retour à la maison, le linge propre ne regagne pas l’armoire. Il attend dans ses sacs, sur une étagère ou une chaise dégagée, et chacun y pioche sa tenue du jour. Cette vie au ralenti dure jusqu’au second passage. Pour les matières qui craignent la chaleur, la page consacrée aux [vêtements](/blog/traiter-vetements-punaises-de-lit) propose d’autres solutions, dont le froid du congélateur.',
        ],
      },
      {
        t: 'Un seul adulte, trois enfants : la préparation allégée',
        paras: [
          'À Bonneuil, 1 353 familles reposent sur un seul parent. Lui demander de vider quatre pièces entre la sortie de l’école et le dîner n’a aucun sens. Nous préférons fixer un minimum : les lits, ce qu’il y a dessous, et un mètre de passage tout autour. Le reste se décide sur place, selon ce que le technicien trouve.',
          'Confiez une mission à chacun. Le grand photographie les tiroirs avant de les vider, la cadette choisit trois peluches pour le congélateur, le petit colle des gommettes sur les sacs « propres ». Les enfants supportent mieux ce qu’ils comprennent. Dites-leur que ces bêtes se cachent, qu’elles ne donnent pas de maladie connue et qu’un monsieur va venir avec de la neige très froide. **Évitez le mot « sale »**, qui les suivrait jusque dans la cour de récréation.',
          'Demandez de l’aide pour les charges, pas pour les nuits. Envoyer les enfants dormir chez leur tante semble généreux ; cela risque surtout d’emmener l’insecte chez elle. Mieux vaut qu’elle vienne deux heures un samedi, avec des vêtements qu’elle lavera en rentrant. Et si votre budget est serré, commencez par le courrier au propriétaire avant d’avancer la moindre somme : le [guide de la prise en charge](/blog/nuisibles-location-copropriete-qui-paie) explique à qui revient la facture.',
        ],
      },
      {
        t: 'Des ouvriers entrent chez vous : rénover un immeuble habité',
        paras: [
          'Quand un ensemble des années d’après-guerre se rénove, les entreprises percent les murs, ouvrent les gaines, remplacent les tuyaux. Pour des punaises tranquillement installées derrière une plinthe, chaque trou neuf est une porte. Une infestation contenue dans une chambre peut alors surgir deux étages plus haut, chez des gens qui n’avaient rien demandé.',
          'Signalez-la donc **avant** le démarrage du chantier dans votre appartement, même si vous n’êtes sûr de rien. Le bailleur pourra intercaler le traitement entre l’état des lieux technique et les premiers percements. Vous protégez aussi les équipes, qui posent leurs vestes et leurs caisses dans une dizaine de logements par semaine. Offrez-leur une chaise en plastique près de la porte, loin des lits et du canapé ; c’est un geste d’accueil et une précaution à la fois.',
          'Les travaux finis, faites le tour des finitions à la lampe. Un fourreau laissé béant, un tuyau qui traverse la dalle avec du jeu, une plinthe provisoire : listez ces points et demandez leur fermeture. Un bon rebouchage profite à tout le monde, contre les punaises comme contre les [cafards](/cafards/bonneuil-sur-marne), qui empruntent les mêmes passages. Gardez les photos, elles serviront si un doute revient après le départ du chantier.',
        ],
      },
      {
        t: 'Deux hôtels, 143 chambres : ce que voyageur et gérant doivent savoir',
        paras: [
          'La clientèle d’affaires dort peu et repart tôt. Elle n’a pas le temps de démonter un sommier, et c’est normal. Trois gestes lui suffisent : la valise reste sur le carrelage de la salle d’eau, le drap-housse est tiré à la tête du lit, la lampe du téléphone passe derrière le chevet. Si tout est net, les vêtements restent quand même **dans la valise fermée** plutôt que dans l’armoire.',
          'Du côté de l’exploitant, la vitesse de réaction fait la différence. Le personnel d’étage voit chaque lit chaque jour ; aucun outil ne remplace son regard. Montrez-lui des photos de taches et d’œufs, donnez-lui le droit de fermer une chambre sans demander la permission. Un chariot de linge ne devrait jamais passer d’une chambre suspecte à la suivante. Les draps descendent en sac clos, étiqueté.',
          'Le traitement des punaises de lit s’organise ensuite chambre par chambre, avec contrôle de celles qui la touchent. Le froid présente un avantage évident ici, puisque rien n’est mouillé et qu’aucune odeur ne subsiste. Demandez une attestation par numéro de chambre et classez-la. Un client qui réclame six semaines plus tard recevra une réponse documentée. Pour les contrôles réguliers et les interventions en série, voyez [notre offre aux professionnels](/professionnels).',
        ],
      },
      {
        t: 'Vous venez d’acheter en copropriété : votre lot, les parties communes, le syndic',
        paras: [
          'La ville comptait 1 668 ménages propriétaires en 2012 et 2 395 en 2023. Pour un premier achat, la frontière entre « chez moi » et « chez nous » reste floue. Elle est pourtant simple dans le cas des punaises : ce qui se trouve dans votre lot se traite à vos frais, ce qui se trouve dans la gaine, la cave commune ou le local à vélos concerne l’ensemble des copropriétaires.',
          'Écrivez au syndic dès la confirmation, sans attendre l’assemblée générale annuelle. Joignez le compte rendu d’inspection et demandez une chose précise : le contrôle des lots qui touchent le vôtre. Un conseil syndical accepte plus facilement une demande chiffrée et limitée qu’un appel à « faire quelque chose ». Si plusieurs lots sont touchés, une date commune évite que la colonie joue à cache-cache entre deux paliers.',
          'Vous louez votre bien ? Le raisonnement s’inverse, car vous devenez bailleur. La loi du 6 juillet 1989 vous oblige à fournir un logement exempt de nuisibles. Faites passer un technicien entre deux locataires si le précédent a signalé des piqûres, et joignez l’attestation au dossier d’entrée. Un traitement des punaises de lit réalisé dans un logement vide prend moins de temps, mais il exige les **mêmes deux passages**.',
        ],
      },
      {
        t: 'Travailler au port, rentrer chez soi : ce que l’on rapporte, ce que l’on dépose',
        paras: [
          'Une veste de travail passe la journée dans un casier, contre celles des collègues. Le risque reste modeste, il augmente si quelqu’un dort dans la salle de repos ou si une banquette en mousse y a échoué après un déménagement de bureaux. Une housse à vêtements, un sac de sport qui ferme, des chaussures rangées en bas : voilà pour le vestiaire.',
          'Celui qui dort en déplacement, sur la route ou en chantier, contrôle son propre couchage comme un lit de passage : coutures, dessous de matelas, rideau. En rentrant, sa couverture va d’abord en machine. L’insecte aime ce qui ne se lave jamais, et une vieille couverture de voyage répond parfaitement à cette description.',
          'Si vous êtes infesté chez vous, prévenir un responsable demande du courage. Faites-le quand même, en indiquant la date de votre traitement. L’employeur peut vérifier le local et rassurer l’équipe, au lieu de découvrir la chose par la rumeur. L’article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) rappelle les réflexes utiles des deux côtés. Pour nos rendez-vous, un créneau de soirée ou de week-end coûte **le même prix** qu’un mardi matin.',
        ],
      },
      {
        t: 'Un étage touché, quatre portes : quinze minutes pour s’accorder',
        paras: [
          'Dans un escalier, chacun possède une pièce du puzzle. La voisine du troisième a vu un insecte en avril, celle du deuxième a jeté un sommier en juin, le monsieur d’en face ne dit rien parce qu’on ne lui a rien demandé. Proposez une rencontre brève sur le palier, debout, sans café ni chaises. On note les dates, les chambres concernées, les absences prévues.',
          'De cette feuille sort un ordre d’inspection. Elle permet au bailleur de commander une visite groupée, et au technicien d’arriver avec une idée de la colonne à suivre. Convenez aussi de ce qu’il ne faut **plus** faire : ni bombe achetée en ligne, ni matelas posé dans le hall. Une seule de ces initiatives peut brouiller le travail prévu chez les autres. L’aérosol, en particulier, chasse les insectes sans les tuer tous, comme l’explique notre article sur les [fumigènes](/blog/fumigene-punaises-de-lit).',
          'Reste la question des absents, celui qui part un mois chez sa famille, celle qui travaille de nuit et n’entend jamais la sonnette. Glissez-leur un mot cacheté plutôt qu’une affiche à leur nom, avec le numéro du gardien ou du bailleur. Quand la date est arrêtée, demandez à chacun d’ouvrir sa porte ou de confier un double. Un traitement des punaises de lit mené sur quatre logements voisins tient mieux dans le temps que quatre visites étalées sur un semestre.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Bonneuil-sur-Marne : comment se déroule un traitement contre les punaises de lit en HLM',
    intro: 'Imaginons une mère et ses trois enfants dans un quatre-pièces social. Deux chambres montrent des traces, la troisième semble indemne.',
    etapes: [
      { t: 'Première photo, premier avis', x: 'Elle nous envoie une couture tachée. Nous confirmons, puis nous lui indiquons quoi photographier d’autre pour étayer son courrier.' },
      { t: 'Le dossier part chez le bailleur', x: 'Photos, date des premières piqûres, devis gratuit : tout tient en une page. Une copie reste dans le téléphone.' },
      { t: 'Le linge en deux tournées', x: 'La première concerne les lits touchés, la seconde les pyjamas et les doudous. L’armoire du couloir peut attendre.' },
      { t: 'Le technicien au travail', x: 'Il inspecte aussi la chambre réputée saine. Les matelas sont traités au froid, les montants et les plinthes à la vapeur, les fentes profondes au besoin avec un insecticide.' },
      { t: 'Le second rendez-vous', x: 'Fixé 10 à 15 jours après. Les enfants racontent leurs nuits, le technicien reprend les lits un par un et dit quels sacs peuvent être rouverts.' },
      { t: 'L’année qui suit', x: 'L’attestation part chez le bailleur. La famille surveille les coutures une fois par mois ; une rechute dans une pièce traitée relève de la garantie.' },
    ],
  },
  choisir: {
    titre: 'Bonneuil-sur-Marne : comment reconnaître une entreprise fiable contre les punaises de lit ?',
    intro: 'Que la facture revienne au bailleur, au syndic ou à vous-même, les exigences ne changent pas. Voici les nôtres, à appliquer aussi à notre société de désinsectisation.',
    criteres: [
      { t: 'Un devis lisible par un tiers', x: 'Votre bailleur doit le comprendre sans vous. Pièces, méthode, nombre de visites et total y figurent noir sur blanc.' },
      { t: 'Un tarif annoncé à distance', x: 'Studio ou T1 : **dès 290 € TTC**. Au-delà, photo et description suffisent pour établir un devis gratuit avant le moindre déplacement.' },
      { t: 'Une seconde visite programmée', x: 'Réclamez les deux dates en même temps. Chez nous, elles forment un seul prix, et le week-end ne coûte pas plus cher.' },
      { t: 'Une compétence certifiée', x: 'Tout exterminateur qui applique un insecticide professionnel doit détenir le Certibiocide. Notez le nom qui figure sur le certificat et vérifiez qu’il s’agit bien de la personne venue travailler chez vous.' },
      { t: 'Une adaptation aux enfants', x: 'Demandez comment sera traité un lit de bébé. La bonne réponse parle de froid ou de vapeur, avant tout produit.' },
      { t: 'Une garantie que l’on peut relire', x: 'Durée d’un an, pièces concernées, numéro à appeler : ces lignes doivent accompagner l’attestation, pas rester orales.' },
    ],
  },
  faq: [
    { q: 'Comment laver son linge en laverie sans disperser les punaises ?', a: 'Transportez-le dans des sacs bien fermés et videz-les directement dans le tambour. Lavez à 60 °C, passez au séchoir, puis repartez avec des sacs neufs. Jetez les anciens dehors. Ne posez rien sur les bancs ni sur la table avant lavage : ces précautions protègent les autres clients et votre propre linge.' },
    { q: 'Que risque-t-on à attendre l’accord du bailleur à Bonneuil-sur-Marne ?', a: 'Chaque semaine compte, car une femelle pond régulièrement et les œufs éclosent en 7 à 15 jours. Relancez par écrit, avec une date limite, et continuez les lavages à 60 °C. Sans réponse, le 0806 706 806 vous informe sur vos recours. Une urgence, comme un nourrisson piqué, doit figurer dès la première ligne du courrier.' },
    { q: 'Les travaux dans mon immeuble peuvent-ils faire apparaître des punaises ?', a: 'Ils ne les créent pas, mais ils peuvent les déplacer. Percer une gaine ou retirer une plinthe pousse les insectes vers un autre logement. Si des piqûres commencent pendant un chantier, signalez-le à la fois au bailleur et au responsable des travaux, avec la date. Une inspection des appartements reliés par la même gaine permettra de remonter la piste.' },
    { q: 'Un lit superposé est-il difficile à traiter contre les punaises ?', a: 'Il demande plus de temps qu’un lit simple, pas plus de moyens. Les cachettes sont les trous de vis, l’échelle, les lattes et la barrière du haut. Le technicien passe le froid sur les deux matelas et la vapeur dans les assemblages. Dégagez les étagères fixées au lit et retirez les guirlandes ou les tissus accrochés par les enfants.' },
    { q: 'Mon voisin refuse de faire contrôler son appartement : que faire ?', a: 'Restez cordial et laissez l’intermédiaire agir. Un syndic ou un bailleur peut lui écrire, rappeler la gêne causée à l’immeuble et proposer un créneau. De votre côté, faites traiter sans attendre et signalez au technicien le mur mitoyen. Il renforcera cette zone et la contrôlera de près lors du second passage.' },
    { q: 'Combien de temps le linge doit-il rester dans les sacs ?', a: 'Gardez-le ensaché jusqu’au second passage, soit 10 à 15 jours après le premier, puis suivez l’avis du technicien. Le linge lavé à 60 °C est propre, l’enjeu est qu’il ne soit pas réinfesté dans une armoire encore suspecte. Pour gagner de la place, ne lavez au début que les tenues utiles. Les habits hors saison peuvent rester fermés plus longtemps.' },
  ],
}
export default plus
