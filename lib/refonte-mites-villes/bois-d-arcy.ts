// Mites à Bois-d’Arcy (25/12/2026). Angle : rembobiner. La ville conserve les archives nationales du film dans une ancienne batterie : on passe l’infestation à l’envers, de la dernière image (le trou, le papillon) à la première (l’objet ou le paquet entré dans le logement).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bois-d-arcy.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78073', 'Bois-d’Arcy')
const INSEE = { label: 'Insee, comparateur de territoires, Bois-d’Arcy (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78073' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Dernière image : un pull percé, ou un papillon posé sur le micro-ondes. Et avant ? À Bois-d’Arcy, où une ancienne batterie militaire abrite des archives du film, nous faisons défiler votre histoire de mites à l’envers, scène après scène, jusqu’à l’instant où un paquet ou un lainage a franchi la porte. C’est là que le traitement commence.',
  societe: {
    titre: 'Société de désinsectisation à Bois-d’Arcy (78390) : passer le film à l’envers',
    paras: [
      'Un spectateur arrivé à la fin ne comprend rien à l’intrigue. Presque tout s’est joué avant le premier trou, et la cause se trouve au début de la bobine. Notre **société de désinsectisation** remonte donc le temps : que voyez-vous aujourd’hui, qu’aviez-vous remarqué le mois dernier, qu’est-ce qui est entré chez vous pendant la saison précédente ?',
      'Deux scénarios se partagent l’affiche. Dans le premier, la **mite alimentaire** sort d’un aliment sec et finit au plafond. Dans le second, la **mite des vêtements** quitte un textile négligé et finit dans votre armoire. Le décor compte peu : la ville a grandi vite, **près d’un tiers** de ses résidences principales datent de 2006 à 2020 (Insee, 2023), et une cuisine récente n’a jamais empêché un sachet contaminé d’y entrer.',
      'Notre équipe, certifiée **Certibiocide**, rejoint la ville depuis Saint-Maurice tous les jours, week-end compris. Si votre film montre plutôt des rongeurs, ouvrez la page [dératisation à Bois-d’Arcy](/deratisation/bois-d-arcy). S’il commence par des piqûres au réveil, ce sera [punaises de lit à Bois-d’Arcy](/punaises-de-lit/bois-d-arcy), car aucune mite ne pique.',
    ],
  },
  chiffres: [
    { valeur: '31,1 %', texte: 'des résidences principales de Bois-d’Arcy ont été construites entre 2006 et 2020 : dans ces murs jeunes, la source est probablement un objet ou un paquet apporté.', source: INSEE },
    { valeur: '16 586', texte: 'habitants, sur un plateau de 5,59 km² entre champs et forêt domaniale.', source: GEO },
    { valeur: '30 à 300 jours', texte: 'pour un tour complet chez la mite alimentaire, de l’œuf au papillon : la première scène peut dater de l’année passée.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'de long pour la mite des vêtements adulte : un second rôle discret, que l’on remarque à la dernière scène.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Bois-d’Arcy : cinq décors et, chaque fois, la scène d’avant',
    intro: 'Un même papillon n’a pas le même passé selon l’adresse. Voici ce que nous cherchons à revoir dans chaque partie de la ville.',
    zones: [
      {
        nom: 'Les résidences récentes',
        texte: 'Murs neufs, placards intégrés, parquet clair : rien ne semble pouvoir cacher un insecte. C’est justement ce qui simplifie l’enquête. Puisque le bâtiment n’a pas d’histoire, celle des mites se confond avec la vôtre. Quels cartons ont suivi le déménagement ? Quel meuble vous a été donné ? Quel paquet de l’ancienne cuisine a repris sa place dans la nouvelle ? Nous suivons ces trois pistes avant d’inspecter les joints.',
      },
      {
        nom: 'Le centre et la ferme de la Tremblaye',
        texte: 'La **ferme de la Tremblaye** fut exploitée jusqu’en 1974, puis transformée en lieu de culture avec cinéma et bibliothèque. Autour, maisons, petits immeubles et commerces se succèdent. Quand une cuisine partage un mur avec une réserve, la question du retour en arrière devient : qui a vu le premier papillon, et quand ? Deux dates comparées valent mieux que deux soupçons. Nous contrôlons ensuite les placards de part et d’autre, si chacun l’accepte.',
      },
      {
        nom: 'Le lotissement Saint-Jean et les rues de maisons',
        texte: 'Le **lotissement Saint-Jean** date de 1931, et les pavillons se sont ajoutés depuis. Une maison garde ses archives : malles, tapis d’une ancienne chambre, manteaux d’une autre époque. Quand la penderie du premier étage se troue, nous remontons vers le grenier ; quand la cuisine se remplit d’ailes cuivrées, nous descendons au garage. Les objets anciens ne sont pas coupables par principe, ils sont seulement les premiers témoins à interroger.',
        photo: photoVille('bois-d-arcy', 'borne.jpg', 'Une borne fleurdelisée au pied des arbres à Bois-d’Arcy', 'Une **borne de l’ancienne forêt royale** : chez vous aussi, un vieil objet peut raconter le début de l’histoire.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Borne_fleurdelys%C3%A9e,_for%C3%AAt_domaniale_de_Bois-d%27Arcy,_Yvelines_1.jpg'),
      },
      {
        nom: 'Le tracé de la rigole',
        texte: 'Creusée pour alimenter les bassins de Versailles, la **rigole des Clayes** est aujourd’hui enterrée dans la ville, et une promenade suit son parcours. Une infestation peut courir de la même façon, sans surface visible : sous un plancher flottant, derrière un caisson, dans la gaine d’un placard. L’indice est alors un filet de soie ou une larve qui rampe. Nous marquons chaque apparition, nous relions les points, puis nous ouvrons à l’endroit utile.',
        photo: photoVille('bois-d-arcy', 'rigole.jpg', 'La rigole des Clayes entre les arbres dans la forêt de Bois-d’Arcy', 'La **rigole des Clayes** : visible en forêt, cachée en ville, comme une infestation derrière un caisson.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rigole_des_Clayes,_for%C3%AAt_domaniale_de_Bois-d%27Arcy,_Yvelines_7.jpg'),
      },
      {
        nom: 'La lisière de la forêt domaniale',
        texte: 'Au bord des arbres, deux flash-back reviennent. Dans l’un, on a rapporté un sac de noix ou rempli une mangeoire, et le reste des graines a passé l’hiver dans la buanderie. Dans l’autre, un couple d’oiseaux a niché sous le débord du toit et n’est jamais revenu : les **plumes du nid** ont nourri des larves. Selon l’espèce identifiée, nous vérifions l’un ou l’autre avant de décider du **traitement**.',
        photo: photoVille('bois-d-arcy', 'foret.jpg', 'Une allée de la forêt domaniale de Bois-d’Arcy', 'La **forêt de Bois-d’Arcy** : graines rapportées ou nid sous le toit, deux débuts possibles pour une histoire de mites.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_domaniale_de_Bois-d%27Arcy_39.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Bois-d’Arcy : la distribution des rôles en quatre plans',
    intro: 'Arrêt sur image. Avant de rembobiner, il faut être certain de l’acteur principal. Voici les quatre plans les plus utiles.',
    items: [
      {
        nom: 'Plan 1 : le papillon de cuisine',
        texte: 'L’aile est coupée en deux, **grise** du côté de la tête, **cuivrée** ensuite. Il s’agit de la **pyrale des fruits secs**, autrement dit la mite alimentaire. Quand elle entre en scène, l’essentiel a déjà eu lieu : un œuf, une larve, un cocon. Une nouvelle ponte peut suivre, de **cent à trois cents œufs**.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : quand on la voit, trois épisodes ont déjà eu lieu dans un paquet.' },
      },
      {
        nom: 'Plan 2 : le figurant au sol',
        texte: 'Le papillon mort permet un gros plan. Ses couleurs sont là, un peu passées. Remontez d’une image : juste avant, il est sorti d’un **cocon**, donc d’un angle ou d’une fente proche. Encore une : la larve, longue de **12 à 14 mm**, venait d’un aliment. Vous avez l’itinéraire.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : ses deux teintes suffisent pour lancer la recherche dans le bon sens.' },
      },
      {
        nom: 'Plan 3 : la silhouette dorée',
        texte: 'Très brève apparition. Une tache **blond doré** glisse sous un col et disparaît, car elle **fuit la lumière**. C’est la mite des vêtements. À l’état adulte, elle n’avale rien. Ses scènes précédentes se sont déroulées sous la soie, parfois pendant **deux ans**, dans un lainage que personne ne regardait.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une apparition courte, une enfance longue dans la laine.' },
      },
      {
        nom: 'Plan 4 : le tissu après coup',
        texte: 'Le trou est la dernière image. Autour, tout le montage est visible : **fourreau de soie** abandonné, **crottes** à la couleur du fil, fibres rasées aux coutures. Des peaux vides et velues, sans soie, changent le générique : ce serait un **anthrène**, dont la recherche suit un autre script.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage après le passage des larves** : les indices restés sur place permettent de remonter le temps.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi l’origine des mites échappe à un logement de Bois-d’Arcy',
    paras: [
      'Le premier coupable s’appelle le **déménagement**. Plus d’un ménage sur trois a emménagé ici depuis moins de cinq ans (Insee, 2023). Dans la précipitation, les fonds de placard ont voyagé avec le reste : riz entamé, tisane d’une autre année, tapis roulé sans être aspiré. Six mois plus tard, on ne fait plus le lien. On accuse la cuisine neuve, alors qu’elle n’a fait que recevoir l’ancienne.',
      'Le deuxième est le **temps mort**. La mite alimentaire peut boucler son cycle en **25 jours** dans une ambiance chaude, ou prendre bien davantage. Celle des lainages prend d’un mois à deux ans. Entre la cause et l’effet, il se passe assez de choses pour oublier la première. D’où nos questions, qui portent sur la saison d’avant autant que sur la veille.',
      'Le troisième, c’est l’**effacement des preuves**. On nettoie, on jette, on lave, puis on appelle. Le geste est bon, l’ordre l’est moins : sans la toile ni le paquet, le début du film manque. Une photo prise avant la poubelle suffit à le conserver. Elle ne coûte rien et peut raccourcir le **traitement** d’autant.',
      'Dernier coupable, le **faux raccord**. Vous achetez un pull neuf, vous découvrez un trou, vous rapprochez les deux. Pourtant, une ponte de la semaine passée ne donne pas un trou aujourd’hui. Pour être juste, il faut accorder les durées : un dégât important signale une présence de plusieurs semaines ou plusieurs mois, donc une source plus ancienne que le dernier achat.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Bois-d’Arcy (78390) : quatre séquences, de la fin au début',
    etapes: [
      { t: 'Séquence 1 : l’image d’aujourd’hui', x: 'Vous envoyez la photo du papillon, de la chenille ou du trou. Nous donnons l’espèce et le prix, soit **120 € TTC au minimum** pour une seule pièce. Si le problème s’étend, ou si vous êtes professionnel, un devis gratuit est préparé ([prix par situation](/tarifs/mites)).' },
      { t: 'Séquence 2 : le retour en arrière', x: 'Sur place, nous posons quelques questions de dates, puis nous suivons la chronologie inverse : adulte, cocon, larve, nourriture. Chaque étape a son lieu. La remontée s’arrête à la denrée, au tissu ou au nid par lequel tout a commencé.' },
      { t: 'Séquence 3 : la coupe', x: 'La source est retirée ou soignée. Le technicien passe l’**aspirateur**, puis la **vapeur sèche**, sur les surfaces concernées. Les textiles qui craignent la chaleur vont au **froid**. Si des larves se sont réfugiées dans les fentes, un **insecticide** y est placé avec précision, loin de vos repas, de vos habits et de votre lit.' },
      { t: 'Séquence 4 : le contrôle du montage', x: 'Nous vérifions que rien ne reprend : **pièges à phéromones** à relever, consignes de rangement, attestation si on vous la réclame. La **garantie d’un an** autorise un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bois-d’Arcy (78390) : cinq histoires fictives, racontées depuis la fin',
    cas: [
      { t: 'Fin : des papillons dans une cuisine toute neuve', x: 'Juste avant : des cocons dans les charnières. Avant encore : un pot de noix de pécan. Au début : un carton « divers cuisine » venu de l’ancien logement. Dans cette situation type, on retire le pot, on aspire les ferrures, puis le traitement vise les trous d’étagère.' },
      { t: 'Fin : un manteau criblé dans l’entrée', x: 'Juste avant : des fourreaux dans la doublure. Avant encore : une écharpe tombée au fond du placard à chaussures. Au début : un hiver doux où rien n’a été porté. Imaginons ce cas : le placard est vidé, aspiré, passé à la vapeur, et l’écharpe part sous sac.' },
      { t: 'Fin : une moquette dégarnie le long du mur', x: 'Juste avant : des larves dans l’angle. Avant encore : un meuble lourd, jamais bougé. Au début : une moquette contenant de la laine et une zone que l’aspirateur ne pouvait atteindre. Le technicien déplace le meuble avec vous et traite la bande découverte.' },
      { t: 'Fin : des chenilles dans la buanderie', x: 'Juste avant : un sac de croquettes entrouvert. Avant encore : une grosse quantité achetée d’un coup. Au début, peut-être, un sac contaminé dès l’achat. Dans un tel scénario, on le jette, on nettoie le sol et les étagères, puis on choisit un contenant hermétique.' },
      { t: 'Fin : un lot de vêtements refusé par un client', x: 'Juste avant : des trous repérés à la livraison. Avant encore : une palette restée longtemps au fond d’un dépôt. Au début : un retour non contrôlé. Pour l’entreprise de cet exemple, nous isolons la palette, traitons la travée vide et proposons un contrôle des retours.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Bois-d’Arcy : avant ou après l’emménagement ? La date désigne le payeur',
    paras: [
      'C’est la question la plus simple et la plus décisive. Si l’histoire débute **après** votre arrivée, avec vos achats ou votre linge, l’occupant finance en général le traitement, qu’il soit locataire ou parmi les **61,6 %** de ménages propriétaires (Insee, 2023).',
      'Si elle débute **avant**, le bailleur est tenu de réagir. La loi du 6 juillet 1989 (article 6) lui impose de remettre un logement que n’infestent ni nuisibles ni parasites ; l’absence d’animaux nuisibles compte aussi parmi les critères de décence. Conservez les images prises à l’entrée, avec leur date, et joignez-les à votre courrier.',
      'Si elle débute **ailleurs**, dans un local commun, un comble collectif ou un nid sous la toiture de l’immeuble, il revient au **syndic** d’organiser l’intervention. Son coût peut être répercuté parmi les charges récupérables. L’attestation que nous remettons décrit la source constatée, ce qui aide chacun à prendre sa part ([règles de partage en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Je viens d’emménager dans un immeuble récent de Bois-d’Arcy et j’ai des mites : d’où viennent-elles ?', a: 'De vos cartons, le plus probablement. Un bâtiment récent n’offre guère de réserve ancienne. Repassez le déménagement en mémoire : provisions transportées, tapis, coussins de laine, meuble donné. Si le logement a eu d’autres occupants avant vous, contrôlez aussi les charnières et les fonds de placard.' },
    { q: 'Combien coûte un traitement contre les mites à Bois-d’Arcy ?', a: 'Le tarif du traitement débute à **120 € TTC** pour une cuisine ou une penderie. Un appartement entier, une maison ou un entrepôt se chiffrent par devis gratuit. Consultez le [barème anti-mites](/tarifs/mites) pour comprendre ce qui le fait évoluer.' },
    { q: 'Comment dater le début d’une infestation de mites alimentaires ?', a: 'Comptez le nombre de papillons, puis regardez l’état des paquets. Quelques fils indiquent un début ; un bloc compact et des cocons au plafond supposent plusieurs semaines au moins. Le cycle varie de **30 à 300 jours**, l’estimation reste donc une fourchette et non une date exacte.' },
    { q: 'Un trou apparu cette semaine peut-il venir d’un vêtement acheté hier ?', a: 'C’est peu vraisemblable. Le temps qu’un œuf éclose et qu’une larve mange assez pour percer la laine, plusieurs semaines passent. Cherchez plutôt parmi les pièces voisines, celles que l’on n’a pas portées depuis longtemps. Le nouveau vêtement a surtout révélé le problème.' },
    { q: 'La forêt domaniale explique-t-elle les papillons que je vois le soir ?', a: 'Ceux de la terrasse, peut-être, mais ce ne sont pas des mites de maison. Une fenêtre éclairée attire toutes sortes d’insectes. Avant de vous inquiéter, comparez l’aile : **deux teintes nettes** pour la mite alimentaire, **un doré uniforme** pour celle des vêtements.' },
    { q: 'Je stocke des graines dans mon garage près de la lisière : quelle précaution prendre ?', a: 'Un bidon rigide avec joint, posé à distance du mur. Avant de le remplir, videz-le, essuyez-le, laissez-le sécher. Un petit sac acheté en trop peut passer **quatre jours à −18 °C**. Dès que des fils relient les graines, tout le lot est à écarter.' },
    { q: 'J’ai une moquette dans un appartement loué : les mites peuvent-elles la manger ?', a: 'Oui si elle contient de la laine. Regardez sous les radiateurs, derrière les portes, au pied des placards. Une moquette synthétique ne les nourrit pas. Prévenez le bailleur par écrit avant toute dépose.' },
    { q: 'Les objets de seconde main sont-ils la première cause de mites des vêtements ?', a: 'Aucune statistique ne nous permet de l’affirmer. Ils méritent cependant un contrôle : coutures, dessous, garniture. Un lavage à chaud, un nettoyage à sec ou un séjour au froid avant l’entrée en penderie évitent d’avoir à demander un traitement plus tard.' },
    { q: 'Combien de temps entre l’œuf et la chenille dans un paquet de farine ?', a: 'De **deux à quatorze jours**, selon la température. C’est pourquoi un paquet sain le dimanche peut contenir de minuscules larves deux semaines plus tard. Transvaser dès l’achat ne supprime pas des œufs déjà présents, mais empêche l’affaire de gagner les voisins.' },
    { q: 'Pourquoi vois-je des mites en janvier ?', a: 'Votre intérieur n’est pas en hiver. À partir d’environ **20 °C**, la mite alimentaire achève sa transformation, quelle que soit la date. Quant à la mite des vêtements, elle poursuit sa vie dans une armoire chauffée comme si de rien n’était.' },
    { q: 'Je n’ai plus vu de papillon depuis dix jours : est-ce fini ?', a: 'Pas nécessairement. Des œufs ou des larves peuvent être en plein développement, loin des regards. Surveillez plusieurs semaines, inspectez de nouveau les aliments secs et relevez les plaquettes. La fin se constate dans la durée, jamais sur une seule bonne semaine.' },
    { q: 'La lessive à basse température tue-t-elle les larves ?', a: 'N’en faites pas votre seule défense. Les recommandations portent sur le lavage **à chaud**, le nettoyage à sec et le sèche-linge. Pour un tricot qui ne supporte rien de tout cela, le froid prolongé prend le relais : deux semaines au moins entre −18 et −20 °C.' },
    { q: 'Mes habits portés tous les jours risquent-ils d’être mangés ?', a: 'Rarement. Les mouvements, la lumière et les lavages leur évitent l’attention des larves. Le risque concerne la tenue de cérémonie, le bonnet de ski, la veste gardée « au cas où ». Avant tout traitement, commencez votre inspection par ce que vous n’avez pas touché depuis un an.' },
    { q: 'Un ancien produit antimites trouvé dans une malle peut-il encore servir ?', a: 'Non, surtout s’il s’agit de boules à forte odeur. Le paradichlorobenzène, longtemps utilisé, est interdit comme biocide dans l’Union européenne depuis 2008. Ouvrez les fenêtres, sortez la malle et ne remettez pas ces boules près du linge.' },
    { q: 'Dois-je vider entièrement la cuisine avant le rendez-vous ?', a: 'Non, et c’est même préférable. Nous avons besoin de voir quels paquets étaient côte à côte. Sortez seulement ce qui est manifestement infesté, sous sac fermé, et prenez une image du placard en l’état. Le reste se vide avec le technicien, étagère par étagère.' },
    { q: 'Comment se débarrasser des mites quand on a des animaux ?', a: 'Dites-nous lesquels et où ils dorment. Leurs croquettes, leurs graines et leur panier entrent dans la recherche. Pendant le traitement, ils restent dans une autre pièce, et si un insecticide est déposé, vous connaissez le moment où ils peuvent revenir.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'Aucune n’est connue pour cela, et ni l’une ni l’autre ne pique. Des personnes sensibles peuvent développer une réaction allergique à la mite des vêtements. Un aliment garni de soie et de crottes se jette tout de même ; pour un symptôme, voyez un professionnel de santé.' },
    { q: 'Traitez-vous une urgence mites pour un entrepôt ou une boutique ?', a: 'Oui, en semaine comme le week-end. Nous fixons l’horaire selon votre activité, tôt le matin ou après la fermeture. Le prix dépend du volume à inspecter et du nombre de foyers, d’où un devis établi avant l’intervention.' },
    { q: 'Et si je vis à côté de Bois-d’Arcy ?', a: 'Trois communes qui touchent la vôtre ont une page dédiée : [mites aux Clayes-sous-Bois](/mites/les-clayes-sous-bois), [mites à Montigny-le-Bretonneux](/mites/montigny-le-bretonneux) et [mites à Saint-Cyr-l’École](/mites/saint-cyr-l-ecole). Pour une autre adresse, partez de la page [service mites](/services/mites).' },
    { q: 'Que préparer avant de vous appeler ?', a: 'Trois dates approximatives : le premier papillon ou trou, le dernier grand rangement, l’entrée du dernier objet textile. Avec une photo, elles nous suffisent pour un avis. Joignez votre **exterminateur** au **07 68 07 72 19**, par téléphone ou WhatsApp ; le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Bois-d’Arcy (Yvelines)', 'plateau, archives du film, ferme de la Tremblaye, lotissement Saint-Jean, rigole des Clayes, forêt'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Bois-d’Arcy (78390) : le résumé en sept plans',
      points: [
        '**Partir de la fin** : trou ou papillon, c’est la dernière image et non la cause.',
        '**Identifier l’acteur** : aile en deux couleurs ou petit papillon doré.',
        '**Remonter à l’entrée** : carton de déménagement, paquet, tapis, nid.',
        '**Montant** : 120 € TTC pour commencer, devis gratuit selon l’étendue ([tarifs](/tarifs/mites)).',
        '**Traitement sur mesure** : aspiration, vapeur, froid, insecticide limité aux fentes.',
        '**Contrôle dans la durée** : des mâles piégés de moins en moins, puis plus du tout.',
        '**Urgence** acceptée tous les jours, suivi garanti une année.',
      ],
    },
    barometre: 'Les durées citées permettent de rembobiner sans se tromper : elles proviennent de sources publiques, énumérées au bas de la page. À voir aussi, [l’histoire d’une infestation en cuisine](/blog/mites-alimentaires-cuisine) et [celle d’une penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’acteur principal reste flou ? Passez d’abord par [identifier un nuisible](/identifier-nuisible), ou par notre article sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference). Un film rembobiné avec le mauvais insecte ne mène nulle part.',
    methodes: {
      titre: 'Élimination des mites : cinq techniques et le moment où chacune entre en scène',
      intro: 'Dans un traitement, l’ordre compte autant que l’outil. Un insecticide posé avant d’avoir retiré la source, c’est la fin projetée avant le début.',
      items: [
        { t: 'D’abord, l’aspiration', x: 'Elle ôte ce qui est vivant et ce qui l’a nourri : poussière, farine, poils, soie. Le sac est fermé puis sorti du logement, sans étape par la poubelle de cuisine.' },
        { t: 'Ensuite, la vapeur sèche', x: 'La chaleur prend le relais dans les coutures, les rainures et les tapis assez robustes. Elle agit pendant le passage, pas après, et demande donc de la méthode.' },
        { t: 'En parallèle, le froid', x: 'Pendant que la pièce est soignée, les textiles fragiles attendent au congélateur, bien emballés, au moins quatorze jours. Les deux chantiers se terminent ensemble ou presque.' },
        { t: 'Si nécessaire, l’insecticide', x: 'Quand des larves ont gagné l’épaisseur d’un mur ou d’un plancher, un technicien Certibiocide applique un produit professionnel en petite quantité, au bon endroit.' },
        { t: 'À la fin, la phéromone', x: 'Le piège n’a rien à faire en vedette. Installé après les autres, il raconte la suite : décroissance, calme, ou reprise à explorer.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société contre les mites à Bois-d’Arcy',
      items: [
        { t: 'Une enquête avant un produit', x: 'Nous vous posons des questions qui semblent sans rapport : ce sont elles qui mènent au premier paquet.' },
        { t: 'Un prix annoncé dès le début', x: 'À partir de 120 € TTC, sans majoration nocturne ni dominicale. Le devis précède toujours la visite.' },
        { t: 'Des solutions pour chaque support', x: 'Meuble neuf, tapis ancien, réserve d’entreprise : le traitement s’adapte, et le choix se fait sur place.' },
        { t: 'Une explication claire', x: 'Vous comprenez comment l’infestation est née. C’est la meilleure façon de ne pas en revoir une deuxième version.' },
        { t: 'Une présence sobre', x: 'Véhicule banalisé si vous le demandez, échange possible par simple message, aucune affiche dans le hall.' },
        { t: 'Douze mois de droit de regard', x: 'Pendant la garantie, vous pouvez nous rappeler dès qu’une image suspecte réapparaît.' },
      ],
    },
    attente: {
      titre: 'D’ici notre venue à Bois-d’Arcy : conserver les images, éviter les coupes',
      faire: [
        'Filmer ou photographier le **placard** avant d’y toucher.',
        'Retrouver les **cartons** jamais ouverts depuis l’emménagement.',
        'Relire les **dates** sur les paquets de farine, de riz et de fruits secs.',
        'Emballer à part les **textiles** qui portent de la soie.',
        'Inspecter le dessous des **meubles donnés** ou achetés d’occasion.',
      ],
      eviter: [
        'Jeter toutes les **preuves** avant de nous avoir écrit.',
        'Transporter un tapis suspect à travers **plusieurs pièces**.',
        'Appliquer un **produit** « au hasard » en espérant tomber juste.',
        'Ranger les affaires d’hiver **sans lavage**, faute de temps.',
        'Conclure à une **invasion du voisin** avant d’avoir vérifié chez soi.',
      ],
      note: 'La dernière image montre une petite larve velue plutôt qu’un papillon ? Changez de film : [l’anthrène a sa propre page](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Bois-d’Arcy suit l’ampleur de l’histoire : un paquet repéré tôt, un placard entier, ou plusieurs pièces touchées. Racontez-la-nous avec deux photos.',
    garantie: {
      titre: 'Une suite non désirée ? La garantie contre les mites à Bois-d’Arcy',
      paras: [
        'Après le générique, il reste parfois un papillon ou deux. Ils sortent de cocons antérieurs et ne signifient pas que la source est revenue. Relevez les pièges, notez la date de chaque capture : la tendance vous renseignera mieux que l’événement.',
        'Si l’histoire recommence vraiment, avec des larves jeunes ou des toiles fraîches, la **garantie d’un an** s’applique. Nous reprenons l’enquête là où elle s’était arrêtée, en cherchant ce qui a pu entrer depuis ou nous échapper, et un nouveau passage est prévu si besoin.',
      ],
    },
    pros: {
      titre: 'Entreprises de Bois-d’Arcy : retrouver l’origine des mites dans un flux de marchandises',
      intro: 'La zone d’activités de la Croix-Bonnet, le centre commercial : ici, les produits entrent et sortent tous les jours. L’origine se cherche dans les mouvements ([solutions pour les professionnels](/professionnels)).',
      items: [
        { t: 'Dépôts et commerces en ligne', x: 'Retours clients, invendus, palettes dormantes : nous repérons les zones à faible rotation, puis nous traitons la travée concernée sans bloquer les autres.' },
        { t: 'Alimentation et restauration', x: 'Le numéro de lot aide à remonter jusqu’au sac d’origine. Nos relevés complètent vos procédures d’hygiène, au titre du règlement (CE) n° 852/2004.' },
        { t: 'Hôtels et résidences de tourisme', x: 'Rideaux, plaids, moquettes : une chambre fermée se contrôle avant réouverture. Le traitement se cale entre deux séjours.' },
        { t: 'Salles de spectacle et associations', x: 'Costumes et décors reposent d’une saison à l’autre. Un examen au moment du rangement évite une mauvaise surprise à la reprise.' },
      ],
    },
    prevention: {
      titre: 'Pour ne pas rejouer la scène : cinq réflexes anti-mites à Bois-d’Arcy',
      items: [
        { t: 'Trier avant le camion', x: 'Lors d’un prochain déménagement, laissez derrière vous les denrées entamées. Aspirez les tapis avant de les rouler, et non à l’arrivée.' },
        { t: 'Mettre un sas aux nouveaux objets', x: 'Un vêtement d’occasion ou un fauteuil offert reste à part jusqu’à son nettoyage. La penderie n’est pas une salle d’attente.' },
        { t: 'Ouvrir les cartons oubliés', x: 'S’il en reste depuis l’emménagement, videz-les cette année. Le carton ne protège ni la laine, ni la semoule.' },
        { t: 'Verser, fermer, dater', x: 'Trois gestes au retour des courses. Le bocal en verre garde le produit, l’étiquette garde la mémoire.' },
        { t: 'Faire défiler la penderie', x: 'À chaque changement de saison, chaque cintre bouge. Ce qui n’a pas quitté sa place depuis un an est examiné, lavé, puis emballé.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bois-d’Arcy (78390) : appuyez sur pause, puis appelez',
      paras: [
        'Un déballage qui libère des papillons plein la cuisine, une commande textile à livrer, une chambre d’enfant dont le tapis grouille : dites-nous qu’il s’agit d’une **urgence**. Nous répondons du lundi au dimanche, sans hausse de prix.',
        'Au **07 68 07 72 19**, un technicien vous indique quoi laisser en place, quoi emballer, quelle porte fermer. Votre photo WhatsApp sert à préparer le traitement avant le trajet vers Bois-d’Arcy.',
      ],
    },
    mairieNote: 'La **mairie** de Bois-d’Arcy n’a pas compétence sur les mites d’un logement privé. Votre interlocuteur est le **bailleur** si l’infestation vous précède, le **syndic** si elle provient des communs ; le service d’hygiène intervient pour un habitat insalubre.',
  },
}

export default fiche
