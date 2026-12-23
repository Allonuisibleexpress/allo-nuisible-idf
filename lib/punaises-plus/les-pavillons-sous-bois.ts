import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93057',
  signes: {
    titre: 'Punaises de lit aux Pavillons-sous-Bois : ce qu’il faut chercher, et sur quel meuble',
    intro: 'Un studio meublé, une chambre d’enfant sous le toit, un lit fabriqué avec des palettes : chaque couchage a ses creux. Prenez une lampe, asseyez-vous par terre et suivez ces six images. La durée d’une remise en ordre complète est abordée dans [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
    items: [
      'Son corps brun est large, ses pattes courtes ; elle marche vite et ne saute pas. Dans un meublé, inspectez le lit fourni avant même d’y poser votre oreiller.',
      'Elles doivent se nourrir pour passer d’un stade à l’autre, cinq fois en tout. Cherchez-les dans les clous et les fentes d’un lit de palettes, au plus près du matelas.',
      'Pas plus gros qu’une tête d’épingle, ils tiennent dans une rayure du bois. Dans les maisons de brique proches de **Notre-Dame-de-Lourdes**, regardez aussi le chant des portes de placard.',
      'Vous passez la main, rien ne s’en va ; vous passez un linge humide, cela déteint. Contrôlez le tissu tendu sous le sommier, ce voile noir que l’on ne regarde jamais.',
      'Certaines personnes marquent en quelques heures, d’autres au bout de plusieurs jours. Notez le lit occupé la veille et l’avant-veille, pas seulement celui de cette nuit.',
      'Une plaque sombre, avec des mues et des insectes de plusieurs tailles, indique le centre de la colonie. Mesurez-la avec une pièce de monnaie sur la photo : cela donne l’échelle à distance.',
    ],
  },
  chiffres: {
    titre: 'Une ville qui loue davantage : les punaises de lit et le logement aux Pavillons-sous-Bois',
    intro: 'La commune garde son image de maisons à jardinet, mais elle change. Plus de studios, plus de locataires, des séjours plus courts. L’Insee le mesure précisément ; à nous d’expliquer ce que ces mouvements entraînent.',
    lignes: [
      { i: 'Ancienneté moyenne des locataires', v: '6,8 ans', x: 'Contre 16,8 ans chez les propriétaires. Les logements loués voient passer plus de literies, et chaque passage appelle un contrôle.' },
      { i: 'Ménages locataires', v: '4 732, contre 3 266 en 2012', x: 'La location gagne du terrain, avec ses états des lieux : le meilleur moment pour regarder derrière un lit.' },
      { i: 'Logements d’une pièce', v: '1 120, contre 746 en 2012', x: 'Lit, cuisine et vêtements dans le même volume. L’avantage, c’est qu’une seule pièce suffit à tout inspecter.' },
      { i: 'Installés depuis moins de deux ans', v: '1 315 ménages, soit 12,8 %', x: 'Un foyer sur huit environ découvre encore son logement. Le doute des premières semaines mérite d’être levé vite.' },
      { i: 'Maisons', v: '4 210, soit 37,9 % des logements', x: 'Le grenier aménagé et la pièce du fond ont remplacé la remise. L’inspection suit les lits, pas le plan d’architecte.' },
      { i: 'Logements achevés de 1919 à 1945', v: '1 689, soit 17,2 %', x: 'La ville des premiers lotissements : briques, portes pleines, parquets étroits, à examiner au ras du sol comme à hauteur d’oreiller.' },
      { i: 'Locataires HLM', v: '1 659 ménages, contre 584 en 2012', x: 'Un parc social jeune, dont les occupants ont encore à apprendre le bon circuit de signalement.' },
      { i: 'Personnes vivant seules', v: '3 495 ménages, soit 34,2 %', x: 'Elles gèrent tout sans relais. Une consigne brève et un interlocuteur unique leur facilitent la préparation.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'Les séjours courts se passent donc chez l’habitant ou dans les villes voisines, et la valise finit chez vous.' },
    ],
    note: 'Données publiques de l’Insee : recensement 2023, hôtels au 1er janvier 2026. Un pourcentage de studios n’est pas un pourcentage d’infestations, et nous ne le ferons jamais dire. Pour l’ampleur du phénomène à l’échelle du pays, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Studio, maison de brique, résidence au bord du canal : traiter les punaises de lit aux Pavillons-sous-Bois',
    intro: 'Six portes, six réponses. Lisez la vôtre, puis appelez avec ces informations sous les yeux : la conversation durera deux minutes au lieu de dix.',
    lignes: [
      { l: 'Studio meublé', risque: 'Lit fourni, canapé, placard mural', methode: '**Cryogénie** de tout le couchage, vapeur au bas des murs', preparer: 'Ressortir l’inventaire du mobilier signé à l’entrée' },
      { l: 'Maison de brique d’un ancien lotissement', risque: 'Parquet étroit, escalier, chambre sous le toit', methode: '**Vapeur sèche** dans les bois, froid sur chaque literie', preparer: 'Dégager les marches et le palier' },
      { l: 'Lit fabriqué ou mezzanine bricolée', risque: 'Vis, équerres, dessous des planches brutes', methode: 'Vapeur face par face, structure montée ou démontée sur place', preparer: 'Réunir les outils de démontage sans rien dévisser' },
      { l: 'Appartement récent près du canal', risque: 'Sommier, tête de lit, rideaux', methode: 'Neige carbonique, contrôle des murs mitoyens', preparer: 'Retrouver la date de livraison des meubles' },
      { l: 'Logement social de la Basoche ou de Chanzy', risque: 'Chambres, gaines, placards d’entrée', methode: 'Protocole **mixte**, avec accord du bailleur', preparer: 'Garder une copie du premier signalement' },
      { l: 'Salle de repos d’une entreprise', risque: 'Canapé, vestiaires, coussins', methode: 'Froid sur les assises, sans immobiliser les bureaux', preparer: 'Choisir un créneau hors de la pause des équipes' },
    ],
    fin: 'Une maison divisée en deux logements compte pour deux lignes, même si l’adresse est la même. Pour un ordre de grandeur et les critères du devis, consultez les [tarifs punaises de lit](/tarifs/punaises-de-lit) ; seul le chiffrage écrit fait foi.',
  },
  guide: {
    titre: 'Louer, bricoler, partir, en parler : le guide pavillonnais des punaises de lit',
    intro: 'Le mobilier d’un meublé, la mezzanine de l’adolescent, le camion d’un samedi, l’aveu à un ami : sept moments où quelques gestes justes font la différence.',
    blocs: [
      {
        t: 'Louer un meublé : ce lit n’est pas le vôtre, inspectez-le comme tel',
        paras: [
          'La ville compte 1 120 logements d’une pièce. Loués avec leurs meubles, ils ont une particularité : le matelas a connu d’autres dormeurs. Vous signez pour un lieu, vous héritez d’une literie. L’agent parle du loyer et de la fibre ; profitez-en pour soulever le coin du matelas, l’air de chercher l’étiquette.',
          'L’état des lieux d’entrée vous protège, à condition d’être précis. Faites écrire l’état du sommier et du canapé, joignez des photos datées, et **signalez toute tache dès le premier jour**. Si vous découvrez une trace la semaine suivante, envoyez un message écrit au bailleur sans attendre la fin du mois. Il doit fournir un logement exempt de nuisibles, meublé ou non.',
          'N’échangez pas le lit contre un autre de votre propre initiative. Il appartient au propriétaire, et le déplacer dans la cour ferait disparaître une preuve tout en exposant les voisins. Demandez une inspection, dormez sur place, gardez votre valise fermée et surélevée. Un studio se traite vite, car tout tient dans une seule pièce : la literie, les textiles et les plinthes sont vus au cours de la même visite. Le traitement des punaises de lit en meublé demande donc peu de logistique, mais un accord rapide du propriétaire. Restez joignable pour le second passage, même si votre bail est court. Une housse blanche, achetée par vos soins ou demandée au propriétaire, vous permettra ensuite de surveiller ce matelas inconnu d’un simple regard, chaque fois que vous changez les draps.',
        ],
      },
      {
        t: 'Palettes, estrade, mezzanine : les lits faits maison ont mille cachettes',
        paras: [
          'Sur les réseaux, un lit en palettes coûte trois planches et un après-midi. Dans une chambre sous le toit, on ajoute une estrade avec des tiroirs, une échelle, une guirlande. C’est ingénieux, et les enfants adorent. Vu de près, c’est aussi un empilement de fentes, de clous et de dessous inaccessibles.',
          'Vous n’êtes pas obligé d’y renoncer. **Poncez, bouchez les nœuds, peignez en clair**, et préférez des boulons que l’on dévisse à des clous que l’on arrache. Laissez assez de place dessous pour y passer la tête et une lampe. Avant de rapporter une palette, demandez d’où elle vient et regardez ses angles ; entreposée dehors, elle présente peu de risques, stockée près d’une literie jetée, elle ne vaut pas le doute.',
          'Si l’insecte s’y est installé, ne démontez pas tout dans la colère. Les planches transportées à travers la maison sèmeraient des insectes dans l’escalier. Montrez-nous l’ouvrage tel qu’il est. La vapeur sèche peut suivre chaque jonction, et le technicien vous dira quelles pièces doivent être ouvertes, dans quel ordre, sur place. Après le second passage, vous pourrez améliorer la structure : un joint souple, un cadre décollé du mur, et le chef-d’œuvre familial reprend du service. Une photo de chaque étape du démontage aide à tout remonter dans l’ordre, équerre par équerre.',
        ],
      },
      {
        t: 'Préavis donné : partir sans laisser ni emporter',
        paras: [
          'Un locataire pavillonnais reste en moyenne 6,8 ans. Puis vient la lettre de préavis, un mois ou trois, et la course aux cartons. Si des traces existent, l’envie de se taire est forte : on craint pour le dépôt de garantie, on se dit que le problème restera derrière. Il monte en général dans le camion.',
          'Traitez **avant** d’emballer, pas après. Deux passages espacés de dix à quinze jours tiennent dans un préavis d’un mois, à condition d’appeler la première semaine. Les pièces encore meublées se contrôlent mieux, et vous partirez avec une attestation à montrer aux deux propriétaires, l’ancien et le nouveau. Le premier vous devait un logement sain ; prévenez-le par écrit dès la découverte. Rappelez-lui aussi qu’un traitement des punaises de lit mené avant votre départ lui évitera de relouer un logement douteux.',
          'Le véhicule de location mérite un coup d’œil. Ses couvertures de protection ont enveloppé les meubles de dizaines d’inconnus : apportez les vôtres ou un film plastique. Chargez la literie en dernier, sous housse fermée, pour la décharger en premier. À l’arrivée, montez les lits, regardez-les, puis ouvrez les cartons de linge. Un coup d’aspirateur dans l’utilitaire avant de rendre les clés rend service au suivant, qui n’en saura jamais rien. Et si vous confiez le trajet à des déménageurs, prévenez-les : ils placeront la literie à part et sauront quoi faire de leurs sangles et de leurs couvertures au retour.',
        ],
      },
      {
        t: 'Faut-il le dire ? Amis, collègues, nouvelle rencontre',
        paras: [
          'On annule un dîner sous un faux prétexte, on refuse une visite, on n’ose plus accepter une invitation. L’isolement s’installe plus vite que l’insecte. Pourtant la maladresse vient surtout du silence : un ami prévenu regarde son manteau et sourit ; un ami qui l’apprend plus tard se demande depuis quand vous saviez.',
          'Choisissez la phrase la plus courte possible. « J’ai des punaises de lit, c’est en cours de traitement, je préviens tout le monde quand ce sera fini. » **La date du second passage** donne un horizon et coupe court aux questions. Vous pouvez continuer à voir du monde dehors, au café ou chez vous dans le séjour s’il n’est pas touché, en laissant vestes et sacs dans l’entrée.',
          'Pour une nuit chez quelqu’un, attendez le contrôle final. Si c’est impossible, arrivez avec des vêtements sortis d’un sac fermé et un bagage réduit, que vous gardez dans la salle de bains. Dans une relation qui commence, dites-le avant le premier week-end : l’embarras dure une minute, la rancune davantage. Rappelez-vous que 11 % des ménages français ont connu cette situation entre 2017 et 2022, selon l’Anses. Votre interlocuteur connaît probablement quelqu’un qui est passé par là. Aux enfants, laissez aussi une phrase toute faite pour la récréation, avec le droit de ne pas répondre aux questions. Et le jour où tout est terminé, invitez : c’est la meilleure manière d’annoncer que la maison a retrouvé sa vie normale.',
        ],
      },
      {
        t: 'Vinaigre, lavande, javel : ce que valent les recettes du forum',
        paras: [
          'À deux heures du matin, tout semble crédible. Un inconnu jure par le vinaigre blanc, un autre par la lavande, un troisième par une poudre répandue jusque dans les prises. Leurs récits finissent bien, car ceux qui ont échoué n’écrivent pas la suite. Le lendemain, votre chambre sent la vinaigrette et la colonie s’est décalée d’un mètre.',
          'Une odeur forte ne pénètre pas dans une couture. La javel tache, irrite, et ne doit **jamais être mélangée à un autre produit**. L’alcool à brûler expose à un incendie. La [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit) agit lentement, se disperse au premier courant d’air, et sa poussière n’est pas faite pour être respirée. Aucune de ces solutions ne traite les œufs, et toutes brouillent les traces que nous cherchons.',
          'Que reste-t-il d’utile à faire soi-même ? Ce qui n’est pas spectaculaire. Laver à 60 °C, congeler les petits objets, aspirer doucement les bords du lit en jetant aussitôt le sac fermé, espacer le sommier du mur, regarder et photographier. Si vous envisagez malgré tout un produit du commerce, lisez d’abord notre mise au point sur les [insecticides contre les punaises](/blog/insecticide-punaises-de-lit) : elle dit ce qu’ils peuvent faire, et surtout où ils s’arrêtent. Si vous avez déjà pulvérisé quelque chose, dites-le-nous franchement, avec le nom du produit. Notez aussi la date, car certaines surfaces gardent une odeur ou un film gras pendant des jours. Personne ne vous fera la leçon ; nous avons simplement besoin de savoir sur quelle surface nous travaillons.',
        ],
      },
      {
        t: 'Tenir un carnet : dix lignes qui font avancer un dossier',
        paras: [
          'Une plainte orale s’oublie, un dossier daté se traite. C’est vrai pour une fuite d’eau, et plus encore pour un insecte que l’on ne voit que la nuit. Que vous soyez locataire à Chanzy ou propriétaire d’une maison louée aux Coquetiers, ouvrez une note dans votre téléphone dès le premier soupçon. Elle vous servira auprès du bailleur, du syndic, de l’assurance si votre contrat prévoit quelque chose, et de nous.',
          'Inscrivez la date, la pièce, ce que vous avez vu et **qui a été prévenu**. Ajoutez les photos avec un objet pour donner l’échelle. Conservez les accusés de réception, les devis, les tickets de laverie. Ne tirez pas de conclusion dans le texte : « trois points noirs, angle gauche du matelas, 8 mars » pèse plus que « l’immeuble est infesté ».',
          'Quand le bailleur tarde, ce carnet se transforme en lettre recommandée en un quart d’heure. Les conseillers du 0806 706 806 vous indiqueront l’étape suivante selon votre situation. Et lorsque le traitement des punaises de lit commence, poursuivez vos notes jusqu’au second passage : une piqûre, une mue, ou simplement « rien cette semaine ». Le technicien lit ces lignes avec attention. Elles lui disent si la pression baisse, si une autre pièce s’éveille, et où insister.',
        ],
      },
      {
        t: 'À la Poudrette et ailleurs : le canapé de la salle de pause',
        paras: [
          'Un bureau, un atelier, un entrepôt n’attirent pas la punaise de lit, faute de dormeurs. Un endroit fait exception : le coin repos où l’on ferme les yeux vingt minutes, avec un canapé offert par un collègue qui refaisait son salon. Il arrive au printemps, sans que personne ne demande son histoire. Six mois après, deux collègues se grattent le lundi, et chacun pense à son propre lit.',
          'Si un salarié signale un insecte, évitez la réunion générale. **Isolez l’assise, prenez une photo, prévenez la direction**, puis faites vérifier les casiers les plus proches. N’exigez pas que chacun raconte ses nuits : la vie privée s’arrête à la porte du vestiaire. Une note neutre rappelle de suspendre les manteaux et de garder les sacs fermés, sans désigner personne.',
          'Nous intervenons dans les bureaux et les foyers comme dans les logements, à un horaire compatible avec l’activité. Le froid convient bien aux assises, car il ne laisse pas d’odeur dans une pièce où l’on déjeune. Pour l’avenir, choisissez un mobilier lisse, sans jupe ni capitonnage, acheté neuf. Notre article sur les [punaises au travail](/blog/punaises-de-lit-au-travail) détaille les responsabilités de chacun et la manière d’en parler. Le meuble douteux, lui, ne repart pas chez son ancien propriétaire : il attend l’avis du technicien dans la pièce, porte fermée, avec une affichette qui interdit simplement de s’y asseoir.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit aux Pavillons-sous-Bois : le parcours d’un studio, de l’alerte à l’attestation',
    intro: 'Exemple imaginé : une locataire seule, un meublé d’une pièce à la Fourche, un lit fourni par le propriétaire et des taches découvertes au bout de dix jours.',
    etapes: [
      { t: 'Alerte', x: 'Elle photographie le dessous du sommier, écrit à son bailleur et nous transmet la même image. Une identification sérieuse évite un litige inutile.' },
      { t: 'Devis', x: 'Le studio relève de notre premier tarif, **290 € TTC**, deux passages compris. Le document part au propriétaire, à qui revient la dépense.' },
      { t: 'Préparation', x: 'Deux lessives à 60 °C, un sac pour la penderie, le canapé écarté du mur. Avec si peu de place, une soirée suffit.' },
      { t: 'Première visite', x: 'Le technicien passe la pièce entière en revue. Neige carbonique sur le lit et l’assise, vapeur sur le tour de la pièce, rien sur la vaisselle.' },
      { t: 'Contrôle', x: 'Dix à quinze jours plus tard, il vérifie les mêmes points et traite les larves nées depuis. La locataire lui montre son carnet.' },
      { t: 'Clôture', x: 'Une attestation pour elle, une copie pour le bailleur. L’année de garantie continue, même si le propriétaire remplace ensuite le matelas.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit : quelle entreprise appeler aux Pavillons-sous-Bois ?',
    intro: 'Vous n’avez pas besoin de dix devis, mais d’un devis compréhensible. Voici comment le reconnaître, que vous louiez un studio ou possédiez une maison.',
    criteres: [
      { t: 'On vous écoute avant de vous vendre', x: 'Les premières questions doivent porter sur l’insecte, le logement et les couchages. Un tarif lancé en dix secondes ne repose sur rien.' },
      { t: 'On vous écrit', x: 'Un devis gratuit, daté, avec les pièces et la méthode. Le nôtre vous parvient avant tout déplacement, et vous restez libre de le refuser.' },
      { t: 'On vous parle des œufs', x: 'Ils éclosent en 7 à 15 jours, d’où l’importance du second passage. S’il manque au document, demandez pourquoi.' },
      { t: 'On adapte l’outil', x: 'Un lit bricolé, une moquette, un canapé en velours ne se traitent pas de la même façon. Un exterminateur attentif regarde la matière avant de brancher sa machine.' },
      { t: 'On montre ses titres', x: 'Le **Certibiocide** se demande sans gêne. Il concerne l’emploi des insecticides professionnels, même si le froid et la vapeur suffisent chez vous.' },
      { t: 'On reste joignable', x: 'Une société de désinsectisation doit répondre après le chantier. Chez nous, la garantie dure un an et le même numéro reste valable, week-end compris.' },
    ],
  },
  faq: [
    { q: 'Mon studio meublé avait déjà des punaises à mon arrivée : que faire ?', a: 'Écrivez aussitôt au propriétaire, avec photos datées et copie de l’état des lieux. Il doit fournir un logement exempt de nuisibles et faire traiter la pièce. Ne jetez pas le lit, qui lui appartient. Gardez vos vêtements en sacs fermés jusqu’à la visite et transmettez notre devis gratuit pour accélérer sa décision.' },
    { q: 'Un lit en palettes attire-t-il les punaises de lit ?', a: 'Non, le bois ne les attire pas ; c’est le dormeur qui les intéresse. En revanche, ses fentes, ses clous et ses angles bruts leur offrent des abris difficiles à contrôler. Poncez, bouchez, peignez en clair et laissez un accès sous la structure. Vous verrez une tache nouvelle bien plus tôt.' },
    { q: 'Peut-on perdre son dépôt de garantie à cause de punaises de lit ?', a: 'Le risque existe si le bailleur vous reproche une dégradation, mais la présence d’insectes ne prouve pas à elle seule votre faute. Signalez le problème par écrit dès sa découverte et conservez l’attestation de traitement. En cas de désaccord, le 0806 706 806 vous orientera vers la conciliation compétente.' },
    { q: 'Le vinaigre blanc tue-t-il les punaises de lit ?', a: 'Non, pas de façon fiable. Il peut gêner un insecte touché directement, sans atteindre ceux qui se cachent dans les coutures ni les œufs. Il risque surtout de déplacer la colonie et de tacher la literie. Lavez à 60 °C ce qui peut l’être, laissez les cachettes en l’état et faites confirmer l’espèce sur photo. Le traitement des punaises de lit viendra ensuite.' },
    { q: 'Puis-je recevoir des amis pendant le traitement ?', a: 'Oui pour quelques heures, dans une pièce non touchée, en laissant sacs et manteaux à l’entrée. Évitez les nuits sur place jusqu’au contrôle du second passage. Prévenez vos invités en une phrase : ils pourront ainsi vérifier leurs affaires en rentrant. Un repas ne présente pas le même risque qu’un couchage partagé.' },
    { q: 'Déménagement dans trois semaines : est-ce une urgence ?', a: 'Oui, car deux visites espacées de dix à quinze jours doivent tenir avant le départ. Appelez dès maintenant au 07 68 07 72 19 et n’emballez pas encore la literie. Nous fixons les deux dates ensemble, soirs et week-ends possibles, pour que les meubles montent dans le camion après le contrôle final.' },
  ],
}
export default plus
