import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91174',
  signes: {
    titre: 'Punaises de lit à Corbeil-Essonnes : les six preuves à photographier avant d’appeler',
    intro: 'Un téléphone, une chaise pour atteindre le haut de la tête de lit, un mètre de couturière : voilà tout le matériel. Prenez deux clichés de chaque trace, l’un de près, l’autre avec un peu de recul, pour que l’on comprenne où elle se trouve.',
    items: [
      'Acajou, ovale, aplatie comme une lentille passée sous un rouleau. Dans une maison ouvrière d’**Essonnes**, elle peut nicher très bas : pied du lit, dernière marche, bord du plancher.',
      'Elles muent cinq fois avant l’âge adulte et abandonnent chaque fois leur peau. Ces enveloppes vides s’accumulent dans les angles du sommier, là où le balai ne va pas.',
      'Regardez sous l’étiquette du fabricant et dans les têtes de vis. Les œufs tiennent au support par une colle : ils ne roulent pas quand on incline la latte.',
      'Une déjection de punaise laisse un point rond, sombre, un peu brillant sur le vernis. Sur un vieux papier peint du **centre-ville**, il s’étale et vire au brun.',
      'Au réveil, comptez les marques et notez leur emplacement. Cou, épaules, chevilles : la peau découverte la nuit est la première servie.',
      'Un angle de matelas noirci, des mues, deux insectes qui filent : c’est le quartier général. Rabattez le drap et prenez la photo de l’ensemble de la pièce, porte comprise.',
    ],
  },
  chiffres: {
    titre: 'Corbeil-Essonnes en dix chiffres : ce que l’âge des murs et la durée des baux changent aux punaises de lit',
    intro: 'Corbeil-Essonnes réunit des logements de toutes les époques, sans qu’aucune ne l’emporte nettement. La maison d’avant 1919 et la résidence livrée hier posent deux problèmes sans rapport. Voici les repères que nous retenons.',
    lignes: [
      { i: 'Logements construits de 2006 à 2020', v: '5 493, soit 25,4 %', x: 'La première tranche du parc, devant toutes les autres. Des cloisons légères, des placards intégrés, et des cartons encore fermés dans la chambre.' },
      { i: 'Logements construits avant 1919', v: '1 419, soit 6,5 %', x: 'Planchers cloués, plinthes hautes, cheminées bouchées : à surface égale, l’inspection y demande nettement plus de temps.' },
      { i: 'Logements construits de 1919 à 1945', v: '1 535, soit 7,1 %', x: 'L’âge des maisons de faubourg, où l’escalier part du séjour et relie toutes les chambres.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '3 147, soit 14,2 %', x: 'Chacune de ces arrivées mérite un contrôle des lits avant l’ouverture des cartons de linge.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '8 428, soit 38,0 %', x: 'Chez eux, l’insecte arrive par un objet ou un visiteur, plus rarement par un déménagement.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,4 ans', x: 'Celle des locataires HLM monte à 12,4 ans : deux publics, donc deux façons de préparer le logement.' },
      { i: 'Familles monoparentales', v: '3 383, soit 15,2 % des ménages', x: 'Un seul adulte pour tout préparer. Nous réduisons la liste à ce qui sert vraiment.' },
      { i: 'Logements vacants', v: '2 562', x: 'Un logement fermé peut abriter des insectes à jeun plusieurs mois. L’absence d’habitant n’est pas un traitement.' },
      { i: 'Enfants de moins de 15 ans', v: '12 621, soit 23,2 % des habitants', x: 'Près d’un habitant sur quatre : le lit d’enfant tient une grande place dans nos inspections.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 127 chambres', x: 'Une offre réduite. Ici, l’invité dort plutôt chez la famille, sur un matelas posé au salon.' },
    ],
    note: 'Source : recensement de 2023 et parc hôtelier 2026, Insee. Aucun de ces nombres ne compte des punaises de lit. Ils décrivent des murs et des ménages, ce qui aide déjà à savoir où chercher.',
  },
  logements: {
    titre: 'De la tour au faubourg : le traitement des punaises de lit selon votre adresse à Corbeil-Essonnes',
    intro: 'Six cas présents dans la ville, avec leurs points faibles. La dernière colonne contient votre part du travail ; elle tient chaque fois en une soirée.',
    lignes: [
      { l: 'Résidence récente, premier occupant', risque: 'Placards encastrés, lit coffre, plinthes collées', methode: '**Cryogénie** sur le lit et le coffre, contrôle des angles', preparer: 'Vider le coffre sans traverser les autres pièces' },
      { l: 'Étage élevé d’une tour des Tarterêts', risque: 'Chambres superposées, passages de tuyaux', methode: 'Protocole **mixte**, logements qui encadrent le vôtre inspectés', preparer: 'Donner au bailleur les dates où vous êtes présent' },
      { l: 'Maison mitoyenne de la plaine d’Essonnes', risque: 'Escalier, mur partagé, chambre sous le toit', methode: '**Vapeur sèche** sur les marches, froid sur la literie', preparer: 'Dégager la cage d’escalier, avertir la maison voisine' },
      { l: 'Deux-pièces ancien près de Saint-Spire', risque: 'Joints de parquet, alcôve, doubles rideaux', methode: 'Vapeur lame par lame, rideaux traités sur leur tringle', preparer: 'Décrocher les cadres, laisser les rideaux en place' },
      { l: 'Pavillon de Moulin-Galant', risque: 'Chambre d’enfant, convertible du bureau', methode: 'Toutes les chambres inspectées, seules les touchées traitées', preparer: 'Fermer les portes des pièces où personne ne dort' },
      { l: 'Logement partagé par une grande famille', risque: 'Matelas au sol, couvertures empilées', methode: 'Froid sur chaque couchage le même matin', preparer: 'Numéroter les sacs de linge selon les lits' },
    ],
    fin: 'Le nombre de lits compte plus que la surface. Indiquez-le en nous écrivant, convertible et matelas d’appoint compris : le devis sera juste du premier coup. Voir aussi [les tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Une ville, deux rivières, huit conseils : empêcher les punaises de lit de s’installer à Corbeil-Essonnes',
    intro: 'Du logement livré la semaine dernière à la maison héritée d’une tante, voici les moments où quelques minutes d’attention évitent des mois de gêne.',
    blocs: [
      {
        t: 'Résidence toute neuve : les punaises de lit n’attendent pas que la peinture sèche',
        paras: [
          'On signe pour un appartement que personne n’a habité et l’on se croit à l’abri. Les murs le sont, pas le camion. Dans une résidence qui se remplit, vingt foyers peuvent emménager au cours du même mois, avec vingt histoires, vingt canapés, vingt matelas venus d’ailleurs. L’ascenseur, habillé de couvertures de protection, les transporte tous.',
          'Demandez au déménageur des couvertures propres ou fournissez les vôtres. Vérifiez vos propres meubles **avant le chargement**, dans l’ancien logement, quand il reste de la place et de la lumière. À l’arrivée, montez les lits en dernier plutôt qu’en premier si le hall est encombré : un sommier posé une heure contre celui d’un inconnu peut récupérer un passager.',
          'Le neuf a un avantage, profitez-en. Tout est clair, lisse, sans trace ancienne : un point noir sur une plinthe blanche ne peut dater que de vous. Faites le tour des chambres avec une lampe quinze jours après l’installation, puis un mois plus tard. Si quelque chose apparaît, prévenez aussitôt le syndic. À ce stade, un seul appartement est concerné et le traitement des punaises de lit reste une affaire de deux visites. Gardez enfin les notices des meubles montés à l’arrivée : le jour où il faut rouvrir une tête de lit ou un coffre, savoir quelle vis retirer évite de forcer un panneau et de disperser ce qui s’y cache.',
        ],
      },
      {
        t: 'Maison de faubourg : l’escalier relie tout, y compris les ennuis',
        paras: [
          'Les anciennes maisons ouvrières de la plaine d’Essonnes sont étroites et hautes. On vit en bas, on dort au premier, parfois sous le toit. L’escalier de bois passe devant chaque chambre, et ses marches comptent plus de fentes que la literie. Un insecte dérangé par un ménage énergique s’y arrête, puis choisit un étage.',
          'Pour le surveiller, choisissez trois marches : la première, celle du milieu, celle du palier. Passez un chiffon blanc sous le nez de chacune, une fois par mois. Un trait sombre et gras n’est que de la cire ; une série de **petits points isolés** doit être regardée de plus près. Ce contrôle prend moins de temps que de descendre la poubelle.',
          'Reste le mur que l’on partage. Entre deux maisons accolées, une poutre commune ou un conduit bouché peut laisser un passage. Si votre voisin vous parle de piqûres, ne changez pas de trottoir : proposez-lui de regarder ensemble les deux chambres qui se touchent. Deux inspections la même semaine valent mieux qu’un traitement des punaises de lit chez l’un, puis chez l’autre, un trimestre plus tard. Pour connaître les abris classiques, lisez [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Un seul parent aux commandes : traiter sans s’épuiser',
        paras: [
          'Travail, école, dîner, et maintenant des piqûres. Quand on élève seul ses enfants, les listes de quarante consignes trouvées en ligne ne sont pas des conseils, ce sont des punitions. Reprenons au plus court. Trois tâches comptent : laver la literie, fermer le linge propre, libérer le dessous des lits. Le reste attend notre inspection.',
          'Répartissez l’effort sur quatre soirs. Les draps le premier, les pyjamas et serviettes le deuxième, les peluches au congélateur le troisième, le dessous des lits le dernier. Confiez à un enfant de huit ans une mission claire : coller une étiquette sur chaque sac. Il participe, il comprend, il a moins peur du soir.',
          'Aux plus jeunes, dites la vérité dans leurs mots. « Une petite bête s’est cachée dans le lit, quelqu’un vient la chercher, tu n’as rien fait de mal. » Évitez de fouiller la chambre devant eux à minuit avec une lampe. Et **ne les prenez pas dans votre lit** chaque nuit : ils y seraient mieux consolés, mais l’insecte suivrait. Si l’un d’eux porte un appareil respiratoire ou souffre d’asthme, signalez-le d’emblée ; froid et vapeur seront alors privilégiés. Côté rendez-vous, un samedi ou une fin de journée coûte le même prix qu’un mardi matin : inutile de poser un congé.',
        ],
      },
      {
        t: 'Pas de machine à la maison : bien utiliser la laverie',
        paras: [
          'Tout le monde ne dispose pas d’un lave-linge dans son studio. La laverie automatique dépanne très bien, à une condition : le linge doit y arriver dans un sac fermé et en repartir dans **un autre sac**. Réutiliser le premier ramènerait dans la chambre ce que la chaleur vient de supprimer.',
          'Sur place, videz le contenu directement dans le tambour, sans le trier sur la table commune. Choisissez 60 °C pour les draps et les serviettes. Ce qui ne supporte pas cette température peut passer au sèche-linge chaud si l’étiquette l’autorise, ou patienter dans un sac au congélateur, à −20 °C pendant 72 heures au moins. Pliez le linge propre sur une surface que vous venez d’essuyer.',
          'Jetez le sac de l’aller dans une poubelle extérieure, noué. À votre retour, ne reposez pas la pile sur le lit suspect. Une étagère de la cuisine ou de la salle de bains fera l’affaire quelques jours. Ces précautions paraissent méticuleuses ; elles évitent simplement de payer trois lessives pour rien. Une rougeur sur le bras vous a poussé à tout laver ? Comparez d’abord avec [les piqûres de puce et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Douze personnes pour un mariage : quand le salon devient dortoir',
        paras: [
          'Une fête de famille, et l’on sort tout : matelas gonflables, couettes du haut du placard, coussins du canapé alignés sur le tapis. Pendant deux nuits, le séjour accueille plus de dormeurs que les chambres. Le lundi, chacun repart, les couvertures sont repliées encore tièdes et retournent dans l’armoire jusqu’à la prochaine occasion.',
          'C’est ce pliage du lundi qu’il faut changer. Secouez les couvertures au-dessus de la baignoire, lavez les housses, dégonflez les matelas et regardez leurs soudures, là où la matière fait un pli. Rangez l’ensemble dans une housse transparente qui se ferme. Si un insecte s’y trouvait, il restera visible et **prisonnier**, au lieu de coloniser l’armoire à linge.',
          'Prévenir les invités après coup demande un peu de courage. Si vous découvrez un foyer la semaine suivante, appelez ceux qui ont dormi chez vous. Ils préféreront une vérification de dix minutes à une surprise au mois de mars. Vous n’avez pas à désigner qui que ce soit : personne ne sait avec certitude d’où vient une punaise de lit après un week-end à douze. Décrivez plutôt ce que vous avez trouvé, envoyez la photo, et proposez de comparer dans un mois. Une conversation aussi simple protège trois ou quatre logements d’un coup, pour le prix d’un appel.',
        ],
      },
      {
        t: 'Hériter d’une chambre complète : le lit de la tante et son armoire',
        paras: [
          'Vider la maison d’un parent, c’est ouvrir des tiroirs pleins de souvenirs. On garde le lit en noyer, la table de nuit, le fauteuil où elle lisait. Ces meubles méritent mieux qu’un voyage à la hâte dans une remorque. Si la chambre est restée fermée longtemps, ne concluez pas qu’elle est saine : un adulte à jeun peut tenir plusieurs mois.',
          'Commencez par le bois. Un cadre ancien s’assemble avec des crochets métalliques glissés dans des fentes profondes ; sortez-les et éclairez l’intérieur. Observez le dos du chevet, rarement verni, où les taches pénètrent et restent. Pour l’armoire, le danger se tient en hauteur, sur la corniche creuse, et en bas, derrière le socle.',
          'Le fauteuil réclame une décision plus froide. Un garnissage épais ne se vérifie pas à l’œil. Soit vous le confiez à un tapissier en lui expliquant vos doutes, soit vous le faites examiner avant son arrivée chez vous. Ne le placez pas « provisoirement » dans une chambre. Le provisoire dure, et **le premier dormeur venu** réveille ce qui attendait. L’article sur [les canapés et fauteuils](/blog/punaises-de-lit-canape) montre les zones à ouvrir.',
        ],
      },
      {
        t: 'Au-dessus d’une boutique : l’immeuble du centre et ses occupants de passage',
        paras: [
          'Dans les rues commerçantes du centre-ville, un immeuble ancien peut réunir un magasin au rez-de-chaussée, deux familles dans les étages et une chambre louée au dernier. Chacun a ses horaires, son propriétaire, parfois son entrée. Quand une punaise de lit se montre, personne ne se sent responsable de l’ensemble.',
          'Désignez un volontaire. Il ne règle rien, il relie. Il note les numéros de téléphone, demande à chacun s’il dort bien, prévient le syndic et les propriétaires avec un seul message. Le commerce n’est pas hors sujet : une réserve où quelqu’un fait la sieste, un canapé d’arrière-boutique, un vestiaire peuvent servir de relais.',
          'L’inspection, elle, commence par la chambre du premier plaignant, puis suit la cage d’escalier. Les planchers anciens ont des vides entre lames et plafond ; la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) y entre lentement, là où un aérosol resterait en surface. Prévoyez que chaque occupant ouvre **sur la même demi-journée**. S’il en manque un, nous adaptons l’ordre, mais nous notons son étage : une porte close n’est pas une porte saine. Les gestionnaires trouveront nos modalités sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Trois semaines à l’étranger : le retour commence dans la salle de bains',
        paras: [
          'Avant de partir, photographiez l’intérieur de votre valise vide. L’idée surprend, elle est utile : au retour, vous saurez distinguer une couture usée d’une tache nouvelle. Glissez aussi deux grands sacs pliés dans la poche extérieure. L’un servira au linge porté, l’autre aux cadeaux textiles.',
          'De retour à Corbeil-Essonnes, ne traversez pas la chambre. Direction la salle de bains, porte fermée. Le linge file en machine, les chaussures sont essuyées, la trousse de toilette est vidée au-dessus du lavabo. Passez l’aspirateur dans les roulettes et sous la doublure de la valise, puis rangez-la **ailleurs que sous le lit**. En haut d’un placard d’entrée, elle ne tient compagnie à personne.',
          'Dans le mois qui suit, observez vos draps. Un œuf ramené dans un ourlet met de 7 à 15 jours à éclore, et la larve qui en sort est si pâle qu’on la manque aisément. Ne paniquez donc pas la première nuit, et ne vous rassurez pas trop vite non plus. Une piqûre survenue trois semaines après l’atterrissage peut très bien appartenir au voyage. Notre dossier sur [les œufs](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer) vous aidera à les repérer.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Corbeil-Essonnes : un exemple type dans une maison mitoyenne',
    intro: 'Prenons une maison étroite de la plaine d’Essonnes : séjour en bas, deux chambres au premier, une troisième sous le toit. La chambre du haut est touchée.',
    etapes: [
      { t: 'On vérifie le bon insecte', x: 'Vous envoyez sur WhatsApp, au 07 68 07 72 19, la photo d’une mue trouvée sur une latte. Elle suffit pour confirmer l’espèce et poser les premières questions, étage par étage.' },
      { t: 'On écrit ce qui sera fait', x: 'Trois chambres, un escalier, un convertible : le devis gratuit les mentionne. Vous l’acceptez, ou non, sans que personne ne soit encore venu.' },
      { t: 'On prévient à côté', x: 'La maison voisine partage un mur avec la chambre du haut. Vos voisins regardent leur lit et vous répondent. Pendant ce temps, vos draps passent à 60 °C.' },
      { t: 'On traite de haut en bas', x: 'Le lit reçoit le froid, le plancher et les marches la vapeur. Le technicien descend palier par palier, pour ne rien repousser vers les autres chambres.' },
      { t: 'On laisse passer dix à quinze jours', x: 'Chacun dort dans sa chambre. Une ligne sur le calendrier de la cuisine suffit : « rien », ou bien « une piqûre, bras gauche ».' },
      { t: 'On contrôle, puis on surveille', x: 'Second passage, attestation, puis un regard aux trois marches témoins chaque mois. Pendant un an, un retour dans une pièce traitée déclenche la garantie.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Corbeil-Essonnes : ce qu’il faut lire, ce qu’il faut entendre',
    intro: 'Trois vérifications se font sur le papier, trois autres à l’oreille. Aucune ne demande d’être expert.',
    criteres: [
      { t: 'À lire : les pièces nommées', x: 'Un devis qui écrit seulement « appartement » ne protège personne. Exigez la liste des pièces et des couchages traités.' },
      { t: 'À lire : les deux dates', x: 'Le retour se programme dès le début, 10 à 15 jours après la première séance. Dans nos devis, il est compris, à partir de **290 € TTC** pour un T1.' },
      { t: 'À lire : la durée d’engagement', x: 'Un an de garantie, une attestation datée, le nom des pièces : votre bailleur ou votre notaire pourra s’en servir.' },
      { t: 'À entendre : des questions avant un tarif', x: 'Combien de lits, quel étage, un bébé, un asthmatique ? Une société de désinsectisation attentive demande avant d’annoncer.' },
      { t: 'À entendre : le mot Certibiocide', x: 'Ce certificat est nécessaire pour appliquer un insecticide professionnel. L’exterminateur doit pouvoir le montrer sans chercher ses mots.' },
      { t: 'À entendre : un « on ne sait pas encore »', x: 'Personne ne connaît l’étendue exacte par téléphone. Méfiez-vous d’une certitude donnée trop vite ; préférez celui qui annonce une inspection complète.' },
    ],
  },
  faq: [
    { q: 'Peut-il y avoir des punaises de lit dans un logement neuf à Corbeil-Essonnes ?', a: 'Oui, dès le premier emménagement, car elles viennent avec les meubles et les bagages, pas avec les murs. Un immeuble récent n’a simplement pas d’infestation ancienne. Inspectez votre literie avant de quitter l’ancien logement, puis contrôlez les chambres deux semaines après l’arrivée. Sur des plinthes neuves et claires, les points noirs se voient bien.' },
    { q: 'Les punaises de lit traversent-elles un mur mitoyen ?', a: 'Elles ne percent rien, mais elles utilisent les ouvertures qui existent : passage de tuyau, fissure, poutre commune, conduit mal fermé. Entre deux maisons accolées, le risque dépend donc de l’état du mur. Le plus sage est d’inspecter les deux chambres qui se touchent à la même période, sans attendre que le voisin soit piqué à son tour.' },
    { q: 'Un lave-linge à 40 °C suffit-il contre les punaises de lit ?', a: 'Non, cette température ne donne pas de garantie sur les œufs. Visez 60 °C pour le linge qui le supporte. Pour la laine ou les matières délicates, la congélation à −20 °C pendant 72 heures au moins est une bonne solution. Dans tous les cas, transportez le linge sale dans un sac clos et rangez le propre dans un autre.' },
    { q: 'Les matelas gonflables peuvent-ils abriter des punaises de lit ?', a: 'Oui, même si la surface lisse leur convient peu. Elles se tiennent dans les plis, autour de la valve et surtout dans la housse ou le sac de rangement. Après le départ des invités, essuyez le matelas gonflé, regardez les soudures, lavez le sac. Rangez le tout dans un contenant fermé et transparent.' },
    { q: 'Quand faut-il considérer que c’est une urgence ?', a: 'Dès qu’une seconde pièce est touchée, qu’un nourrisson est piqué ou qu’un déménagement approche. Dans ces situations, chaque semaine complique le travail. Envoyez-nous une photo, nous répondons aussi le soir et le week-end, sans majoration. Si vous n’avez vu qu’un insecte isolé, conservez-le et faites-le identifier avant de vous lancer dans des frais.' },
    { q: 'Peut-on repeindre une chambre infestée pour éliminer les punaises ?', a: 'Non. La peinture recouvre des taches et bouche au mieux quelques fissures, mais les insectes installés dans le lit continuent de se nourrir. Vous perdriez en plus les indices qui permettent de situer le foyer. Commencez par le traitement des punaises de lit, attendez la fin du second passage, puis rebouchez les fentes et repeignez dans une teinte claire.' },
  ],
}
export default plus
