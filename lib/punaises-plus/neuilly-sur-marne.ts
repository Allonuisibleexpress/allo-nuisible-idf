import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93050',
  signes: {
    titre: 'Six photos pour confirmer des punaises de lit à Neuilly-sur-Marne',
    intro: 'Avant de laver, de jeter ou de déplacer quoi que ce soit, comparez ce que vous voyez avec ces images. Le doute sur une tache se lève aussi avec notre article sur les [traces noires des draps](/blog/taches-noires-draps-punaises-de-lit). À chacune correspond un endroit précis des logements nocéens.',
    items: [
      'Ovale, couleur acajou, elle gonfle et rougit après son repas. Dans une résidence des années 1970, soulevez le capuchon des vis du lit : elle aime ces petits cratères.',
      'Longues de 1,5 à 4,5 mm selon le stade, blondes, plus rapides qu’on ne l’imagine. Suivez la couture du canapé-lit avec l’ongle : elles filent vers le pli le plus proche.',
      'Collés un à un sur le tissu ou le bois, ils résistent au souffle. Dans les maisons du bourg, près de **Saint-Baudile**, examinez le revers des marches et le dessous des lames disjointes.',
      'Une pluie de points sombres, serrés comme du poivre sur une nappe. Sortez le tiroir du chevet et retournez-le : le fond en contreplaqué les montre très bien.',
      'Des boutons qui grattent au réveil, parfois en file sur l’avant-bras. Avant d’accuser la Marne et ses moustiques, regardez si la fenêtre était fermée et si le drap porte une trace.',
      'Peaux vides, œufs et adultes tassés dans la même rainure : la chambre abrite une colonie, pas une passagère. Refermez doucement et gardez la porte close jusqu’au contrôle.',
    ],
  },
  chiffres: {
    titre: 'Neuilly-sur-Marne face aux punaises de lit : le portrait du logement en neuf chiffres',
    intro: 'Aucun organisme ne recense les punaises ville par ville. En revanche, l’Insee décrit très précisément où et comment on habite. À Neuilly-sur-Marne, trois choses ressortent : des immeubles assez jeunes, un parc social qui a grandi et pas une seule chambre d’hôtel.',
    lignes: [
      { i: 'Logements achevés de 1971 à 1990', v: '5 999, soit 39,9 %', x: 'La première tranche d’âge de la ville. Béton, doublages en plâtre et gaines verticales : l’inspection suit les conduits plus que les parquets.' },
      { i: 'Appartements', v: '13 658, soit 82,0 %', x: 'Un cas ne se règle pas porte fermée. Les logements placés au-dessus et au-dessous méritent un coup de lampe.' },
      { i: 'Trois-pièces occupés', v: '5 090, contre 3 494 en 2012', x: 'C’est le format le plus courant ici : une chambre de parents, une chambre d’enfants, un canapé qui dépanne.' },
      { i: 'Locataires HLM', v: '5 900 ménages, contre 4 631 en 2017', x: 'Un parc qui s’agrandit, donc des arrivées groupées dans des immeubles entiers, avec les meubles de l’adresse d’avant.' },
      { i: 'Installés depuis 2 à 4 ans', v: '3 892 ménages, soit 24,5 %', x: 'Assez longtemps pour avoir complété le mobilier par des achats d’occasion, pas assez pour connaître tout l’étage.' },
      { i: 'Familles monoparentales', v: '2 849, soit 17,9 % des ménages', x: 'Un seul adulte pour surveiller, laver, préparer : les consignes doivent rester courtes et réalistes.' },
      { i: 'Habitants de 65 à 79 ans', v: '3 660', x: 'Ils étaient 2 615 en 2012. Un proche qui regarde la literie à chaque visite repère le problème plus tôt.' },
      { i: 'Maisons', v: '2 946, soit 17,7 %', x: 'Aux Fauvettes ou à l’Avenir, le grenier et la chambre inoccupée se contrôlent en dernier, mais se contrôlent.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'Quand un parent vient de loin, il dort chez vous. Le lit d’appoint devient alors la porte d’entrée à surveiller.' },
    ],
    note: 'Valeurs du recensement de 2023 et du parc hôtelier au 1er janvier 2026 (Insee). Elles renseignent sur l’habitat et ne mesurent aucune infestation. Pour des chiffres sur l’insecte lui-même, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Neuilly-sur-Marne : quelle méthode dans quel logement ?',
    intro: 'Six intérieurs que l’on rencontre entre le canal et le plateau d’Avron. Pour chacun, l’endroit à fouiller, le traitement que nous proposons et le geste qui nous fera gagner du temps.',
    lignes: [
      { l: 'Trois-pièces en résidence, années 1971 à 1990', risque: 'Doublage des murs, gaine de la salle d’eau, boîtiers électriques', methode: '**Vapeur** aux jonctions, froid sur la literie, produit ciblé si la colonie est ancienne', preparer: 'Repérer les prises placées derrière les lits' },
      { l: 'Maison du bourg ancien', risque: 'Marches creuses, plancher, lambris', methode: '**Vapeur sèche** à vitesse lente, marche après marche', preparer: 'Débarrasser l’escalier et le palier' },
      { l: 'Pavillon des Fauvettes ou du Pré fleuri', risque: 'Chambre parentale, bureau avec banquette, combles', methode: 'Froid dans les pièces atteintes, contrôle des autres', preparer: 'Dire quelles pièces ont servi à dormir cette année' },
      { l: 'Logement de la cité-jardin', risque: 'Petites chambres, meubles serrés, plinthes repeintes', methode: 'Protocole **mixte**, organisé avec le bailleur', preparer: 'Écarter les meubles d’une largeur de main' },
      { l: 'Studio ou T1 du centre', risque: 'Banquette, rideaux, dessous de la table basse', methode: '**Cryogénie** en une seule séance, puis second passage', preparer: 'Laver tout le linge de lit, y compris l’alèse' },
      { l: 'Appartement neuf d’un ancien domaine hospitalier', risque: 'Sommier coffre, dressing ouvert', methode: 'Neige carbonique, sans humidité sur les revêtements récents', preparer: 'Vider le coffre du lit dans des sacs numérotés' },
    ],
    fin: 'Un doute entre deux méthodes ? Le technicien tranche sur place, lampe en main, et vous explique son choix. Notre comparatif [avec ou sans insecticide](/blog/punaises-de-lit-sans-insecticide) aide à poser les bonnes questions avant sa venue.',
  },
  guide: {
    titre: 'Punaises de lit à Neuilly-sur-Marne : sept situations de la vie courante, sept réponses',
    intro: 'Une ville sans hôtel, des résidences reliées par leurs gaines, des maisons que l’on se transmet. L’insecte n’entre pas partout de la même façon ; ce guide suit ses chemins les plus probables.',
    blocs: [
      {
        t: 'Pas d’hôtel en ville : c’est votre canapé qui reçoit',
        paras: [
          'Au 1er janvier 2026, l’Insee ne compte aucun hôtel à Neuilly-sur-Marne. Pour un mariage, un examen ou quelques jours à Paris, la famille s’installe donc au salon. Le convertible s’ouvre, un matelas gonflable apparaît, deux valises se calent contre le mur. Le dimanche soir, tout le monde repart ; personne ne regarde sous la mousse.',
          'Il ne s’agit pas de soupçonner votre cousine. Un voyageur ignore généralement ce qu’il transporte, d’autant qu’une punaise tient sans peine dans l’ourlet d’un sac. Installez simplement **un coin bagages loin du couchage** : une table pliante dans l’entrée, un portant pour les vestes. Au départ, défaites le lit aussitôt et mettez les draps à laver à 60 °C, sans les secouer sur la moquette.',
          'Une semaine plus tard, ouvrez de nouveau le canapé en plein jour. Regardez la charnière, les sangles, l’envers du tissu qui recouvre le dossier. Recommencez quinze jours après, le temps que d’éventuels œufs aient éclos. Deux contrôles de cinq minutes suffisent à écarter le doute. Si vous trouvez un insecte, ne changez pas de couchage et suivez nos repères sur le [canapé infesté](/blog/punaises-de-lit-canape). Prévenez aussi votre visiteur : il voudra vérifier son propre lit, et vous saurez peut-être de quel côté l’histoire a commencé. Si vous recevez plusieurs fois par an, une housse claire et unie sur la mousse du convertible change la vie : la moindre tache s’y voit, et elle se retire en deux minutes pour passer en machine.',
        ],
      },
      {
        t: 'Résidences des années 1971 à 1990 : ce qui se passe derrière la cloison',
        paras: [
          'Près de 40 % des résidences principales de la ville ont été achevées dans ces vingt années, exactement 39,9 %. Les murs porteurs y sont en béton, mais les cloisons sonnent creux. Entre la plaque de plâtre et le mur court un vide de quelques centimètres, percé d’une prise tous les deux ou trois mètres. Pour une punaise, c’est un couloir chauffé.',
          'Un test simple : éclairez de biais le pourtour des interrupteurs proches du lit, sans rien démonter côté électricité. Des points noirs autour du cache signalent un passage. Notez alors **quel appartement se trouve derrière ce mur**, car il n’est pas toujours celui de votre voisin de palier : dans une résidence à plusieurs cages, la chambre peut toucher un logement dont l’entrée donne sur une autre rue.',
          'Cette subtilité explique des reprises incomprises. On traite le palier, on oublie la cage B, et les piqûres reviennent un mois après. Demandez au syndic ou au bailleur un plan d’étage ; les archives de l’immeuble en gardent parfois un. Le traitement des punaises de lit se cale ensuite sur la géographie réelle des murs, pas sur l’ordre des boîtes aux lettres. Côté occupant, gardez libre l’espace devant ce mur commun : un meuble d’angle rempli jusqu’au plafond empêche de contrôler la plinthe, et c’est justement là que l’insecte change de logement. Si votre voisin s’inquiète, montrez-lui une photo de ce qu’il doit chercher ; il s’en sortira mieux qu’avec une rumeur d’ascenseur.',
        ],
      },
      {
        t: 'Seul avec les enfants : un plan qui tient en quatre soirées',
        paras: [
          'La ville compte 2 849 familles monoparentales. Quand on gère seul les devoirs, le repas et la lessive, une liste de quarante consignes finit à la poubelle. Mieux vaut un plan réduit, réparti sur la semaine, et l’accord de ne rien faire de plus. Prévoyez quatre rouleaux de sacs, un marqueur, un peu de monnaie si vous dépendez d’une laverie : une machine plus grande avale en une fois les couettes de toute la famille.',
          'Lundi, la literie des enfants passe en machine à 60 °C. Mardi, c’est la vôtre. Mercredi, vous remplissez un sac par personne avec les vêtements portés chaque semaine, et vous le fermez. Jeudi, vous dégagez le tour des lits, juste de quoi permettre au technicien de s’agenouiller. **Le reste attend.** Les livres de l’étagère, les placards du couloir et la cuisine n’entrent pas dans l’urgence.',
          'Dites-nous au téléphone que vous êtes seul pour préparer. Nous vous indiquerons quelles pièces doivent absolument être prêtes et lesquelles seront simplement inspectées. Si l’autre parent accueille les enfants le week-end de la visite, prévenez-le de la situation et envoyez-lui la même photo que celle que nous avons reçue. Chacun sait alors quoi chercher. Pour tenir le rythme, imprimez la page [préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit) et rayez tout ce qui ne vous concerne pas. Et si un petit pose des questions, laissez-le tenir la lampe pendant dix minutes : un enfant qui a vu la bestiole en photo la craint bien moins qu’un secret chuchoté derrière la porte.',
        ],
      },
      {
        t: 'Vider la maison d’un parent sans rapporter la colonie chez soi',
        paras: [
          'Dans les lotissements nés au siècle dernier, des pavillons changent de mains à l’intérieur d’une même famille. Vient le week-end où frères et sœurs se partagent l’horloge, le buffet et la chambre à coucher. L’émotion prend toute la place ; l’idée d’un insecte paraît presque déplacée.',
          'Elle mérite pourtant sa demi-heure. Si une chambre a été habitée jusqu’aux derniers mois, un adulte peut y jeûner longtemps, caché dans la tête de lit. Avant de charger la voiture, inspectez **d’abord ce qui entourait le lit** : chevets, fauteuil de lecture, cadres accrochés au-dessus de l’oreiller. Le buffet de la salle à manger présente bien moins de risques que la petite chaise où l’on posait la robe de chambre.',
          'Ce qui est douteux reste sur place, dans la pièce où vous l’avez trouvé. Une seule intervention dans la maison vide coûtera moins de peine que trois appartements contaminés en une journée. Le traitement des punaises de lit y est d’ailleurs plus commode, car le technicien circule librement et peut examiner chaque meuble sous toutes ses faces. Les draps anciens et les rideaux supportant 60 °C se lavent avant le partage. Pour les lettres et les albums, un sac fermé, une étiquette, puis un examen calme, page après page, valent mieux que n’importe quel produit pulvérisé. Si la maison doit être vendue ou relouée, gardez l’attestation avec les diagnostics : le futur occupant saura ce qui a été fait, dans quelles pièces et à quelle date.',
        ],
      },
      {
        t: 'Vendre, donner, jeter : se séparer d’un meuble honnêtement',
        paras: [
          'On met en garde les acheteurs d’occasion ; on parle peu des vendeurs. Un ménage nocéen sur quatre, ou presque, s’est installé il y a deux à quatre ans, soit 24,5 %. C’est le moment où l’on remplace le lit des débuts et où l’on poste une annonce avec trois photos prises à contre-jour.',
          'Si votre logement a connu des punaises, la règle est nette : **rien ne part avant le second passage et le contrôle final**. Après, vous pouvez vendre, à condition de le dire et de montrer l’attestation. L’acheteur appréciera la franchise, et vous dormirez mieux. Un matelas suspect, lui, ne se donne pas, même avec un avertissement griffonné sur un carton que la pluie effacera.',
          'Pour jeter, emballez dans la chambre avec un film épais, scotchez toutes les ouvertures et inscrivez « punaises » en grand. Rendez ensuite l’objet inutilisable, une latte brisée ou un tissu fendu, pour décourager la récupération. Voyez les consignes d’enlèvement des encombrants auprès de la mairie et sortez le tout au dernier moment. Un meuble laissé deux nuits dans le hall fait courir un risque à toute la cage d’escalier. Avant d’en arriver là, demandez-vous s’il faut vraiment [jeter le matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas) : la réponse est non dans bien des cas. Un matelas en bon état se traite au froid sur ses deux faces, coutures comprises, et retrouve son sommier le soir. Le remplacer n’a de sens que s’il était déjà fatigué, et toujours après la fin du traitement.',
        ],
      },
      {
        t: 'Au bord du canal et de la Marne : ne pas se tromper d’insecte',
        paras: [
          'Habiter près de l’eau, c’est vivre avec les moustiques, les moucherons et quelques araignées. En juillet, une série de boutons ne déclenche aucune inquiétude. Tout le piège est là : la punaise profite de l’été pour s’installer sans être reconnue, et on ne la cherche qu’en novembre, quand les moustiques ont disparu et que les démangeaisons, elles, continuent.',
          'Trois questions aident à trancher. **Où êtes-vous piqué ?** Sous le pyjama, le moustique est moins probable ; sur la peau découverte, tout reste possible. Quand ? Une gêne qui revient chaque matin, fenêtre fermée, oriente vers la chambre. Avez-vous entendu quelque chose ? Le moustique bourdonne, la punaise ne vole pas et ne fait aucun bruit.',
          'Aucun de ces indices ne remplace la vue de l’insecte ou de ses taches. Gardez un rouleau d’adhésif transparent près du lit : s’il y a quelque chose qui marche, collez-le dessus et photographiez-le à côté d’une pièce de monnaie. Nous saurons de quoi il s’agit. Notre article [puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) compare les marques, avec leurs limites. Et si la piste s’arrête à un moustique, tant mieux : une moustiquaire suffira, sans devis ni technicien.',
        ],
      },
      {
        t: 'Parent âgé en résidence : la visite du dimanche qui change tout',
        paras: [
          'Imaginons un père de quatre-vingts ans, au quatrième étage, qui dit simplement « mal dormir ». Neuilly-sur-Marne compte 3 660 habitants de 65 à 79 ans et 1 120 de 80 ans ou plus. Certains ne sentent pas les piqûres, d’autres les attribuent à une peau sèche. D’autres encore devinent, mais se taisent, par crainte d’être jugés ou de devoir quitter leur chambre.',
          'Faites le lit avec eux, sans annoncer une inspection. En changeant le drap-housse, regardez les quatre coins, la poignée du matelas et le dossier du fauteuil où ils font la sieste. **Le fauteuil est l’oublié des contrôles**, alors qu’il sert parfois plus que le lit. Si vous découvrez des taches, commencez par rassurer : cela se traite, chez soi, sans jeter les affaires.',
          'Nous organisons ensuite la visite avec l’interlocuteur que la famille choisit. Signalez un lit médicalisé, un appareil respiratoire, un animal ou des difficultés à se lever : ces informations modifient l’ordre du travail et le choix de la méthode. Le froid et la vapeur évitent de laisser un résidu de produit sur un fauteuil utilisé toute la journée. Pour un aîné, le meilleur traitement des punaises de lit est celui qui dérange le moins ses habitudes. Demandez aussi que les consignes soient écrites en gros caractères sur une seule feuille, posée près du téléphone : quand laver, quand refaire le lit, qui appeler. Une aide à domicile qui passe le matin pourra s’y reporter, et la famille n’aura pas à tout répéter. Au second passage, un proche peut être présent pour comparer les draps avant et après.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter un trois-pièces de Neuilly-sur-Marne contre les punaises de lit : les rendez-vous',
    intro: 'Exemple type : une mère et ses deux enfants, deuxième étage d’une résidence achevée dans les années 1970, une chambre atteinte et un canapé suspect.',
    etapes: [
      { t: 'Premier contact', x: 'Vous appelez le 07 68 07 72 19 ou envoyez une image. On vous demande qui dort où, depuis quand cela dure et si un voisin s’est plaint.' },
      { t: 'Accord écrit', x: 'Le devis arrive gratuitement, avec la méthode et les deux visites. Locataire, vous le transmettez au bailleur avant toute dépense.' },
      { t: 'La semaine de préparation', x: 'Un peu de linge chaque soir, des sacs bien fermés, aucun meuble déplacé dans le couloir. Le lit reste monté pour que l’on puisse lire les traces.' },
      { t: 'Jour de traitement', x: 'Chambre d’abord, canapé ensuite, puis les prises et les plinthes du mur mitoyen. Vous recevez les consignes de ménage pour les jours suivants.' },
      { t: 'Retour du technicien', x: 'Dix à quinze jours ont passé, les derniers œufs ont éclos. Les jeunes sont traitées avant d’avoir pu pondre à leur tour.' },
      { t: 'Une année de recul', x: 'L’attestation rejoint le dossier du logement. En cas de trace dans une pièce traitée, un message rouvre le suivi au titre de la garantie.' },
    ],
  },
  choisir: {
    titre: 'À qui confier des punaises de lit à Neuilly-sur-Marne ? La liste à garder près du téléphone',
    intro: 'Lisez ces six points avant de composer un numéro, y compris le nôtre. Une entreprise sûre d’elle répondra à chacun sans détour.',
    criteres: [
      { t: 'Elle demande des photos', x: 'Un professionnel cherche à identifier l’insecte avant de vendre un traitement. S’il ne s’agit pas de punaises, il doit vous le dire.' },
      { t: 'Elle chiffre par écrit', x: 'Chez nous, le premier prix est de **290 € TTC** pour un studio ou un T1. Les surfaces supérieures reçoivent un devis gratuit, communiqué avant la visite.' },
      { t: 'Elle revient', x: 'Deux passages compris, espacés de dix à quinze jours : cette phrase doit figurer sur le document, pas seulement dans la conversation.' },
      { t: 'Elle justifie la chimie', x: 'Un exterminateur certifié **Certibiocide** sait dire pourquoi il emploie un insecticide, à quel endroit, et pourquoi il s’en passe ailleurs.' },
      { t: 'Elle pense à l’immeuble', x: 'Une bonne société de désinsectisation demande ce qu’il y a derrière le mur et propose d’associer syndic ou bailleur.' },
      { t: 'Elle s’engage après', x: 'Un an de garantie, une attestation datée, un numéro qui répond : vérifiez ces trois éléments avant de signer.' },
    ],
  },
  faq: [
    { q: 'Où loger ma famille si mon canapé-lit a des punaises ?', a: 'Reportez la visite si vous le pouvez, jusqu’au second passage. Un invité qui dort sur un couchage infesté risque de ramener l’insecte chez lui dans ses bagages. Neuilly-sur-Marne n’a pas d’hôtel, mais les communes voisines sont accessibles en bus. Expliquez franchement la raison : on vous en voudra moins que d’une surprise au retour.' },
    { q: 'Un matelas gonflable protège-t-il des punaises de lit ?', a: 'Non. Sa surface lisse offre peu de cachettes, mais l’insecte n’a pas besoin d’y vivre : il attend dans la plinthe ou la couette et rejoint le dormeur la nuit. Changer de matelas ne supprime pas la colonie. Seul un traitement des punaises de lit y parvient. Gardez votre lit, écartez-le du mur et faites contrôler la pièce entière.' },
    { q: 'Peut-on garder les meubles d’une maison de famille infestée ?', a: 'Oui, dans bien des cas, à condition de les traiter avant leur départ. Le bois massif se passe à la vapeur sèche, les assises et matelas au froid. Laissez les objets dans leur pièce d’origine, faites intervenir un technicien sur place et attendez le contrôle final. Un partage retardé de quelques semaines évite plusieurs foyers.' },
    { q: 'Les punaises de lit passent-elles par les prises électriques ?', a: 'Elles peuvent s’y cacher et utiliser les vides situés derrière. Ne démontez rien vous-même et n’y pulvérisez jamais de liquide : le danger est électrique. Photographiez les taches visibles autour du cache et montrez-les au technicien. Il inspectera aussi l’autre face de la cloison, avec l’accord de l’occupant concerné.' },
    { q: 'Combien de temps dure une infestation si on ne fait rien ?', a: 'Elle ne s’arrête pas d’elle-même. Une femelle pond entre 200 et 500 œufs, et un mois environ suffit pour passer de l’œuf à l’adulte entre 21 et 27 °C. Une chambre chauffée réunit ces conditions toute l’année. Agir dès les premières traces limite le traitement à une pièce au lieu d’un logement complet.' },
    { q: 'Faut-il couper le chauffage avant votre passage ?', a: 'Non, cela ne change rien au résultat. Un appartement un peu frais ne tue pas l’insecte ; il ralentit seulement son développement. Gardez votre température habituelle, aérez comme d’ordinaire et consacrez plutôt votre énergie au linge et à l’accès aux lits. La vapeur et la neige carbonique agissent par contact, quelle que soit la saison.' },
  ],
}
export default plus
