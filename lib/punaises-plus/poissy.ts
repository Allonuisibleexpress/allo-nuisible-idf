import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78498',
  signes: {
    titre: 'Punaises de lit à Poissy : six preuves à photographier avant de nous appeler',
    intro: 'Un appareil photo voit mieux qu’un œil fatigué. Prenez la chambre de loin, puis de près, et comparez vos images à celles-ci.',
    items: [
      'Un disque brun-rouge qui se déplace sans sauter ni voler. Dans une tour de **Beauregard**, visez la fente entre le sommier et le montant, côté cloison.',
      'Quatre fois plus petites qu’un adulte au premier stade, presque sans couleur. Le liseré d’un coussin de canapé en garde parfois plusieurs, alignées.',
      'On les prend pour des grains de semoule. Tapotez le support : la semoule tombe, l’œuf reste fixé dans l’angle du bois ou du tissu.',
      'Des pointillés foncés au bas du papier peint ou sur la toile du sommier. Dans une maison en **meulière**, regardez aussi le chambranle de la porte de la chambre.',
      'Elles apparaissent au réveil, sur la peau découverte, et reviennent. Photographiez-les à côté d’un stylo pour garder l’échelle et la date.',
      'Insectes de toutes tailles, peaux vides et taches au même endroit. Refermez doucement ce que vous avez ouvert : l’agitation les fait partir vers la plinthe.',
    ],
  },
  chiffres: {
    titre: 'Poissy grandit, ses logements aussi : dix chiffres à lire avant de chercher des punaises de lit',
    intro: 'Près de deux mille logements occupés de plus entre 2017 et 2023 : la ville se remplit. L’Insee compte des portes, pas des insectes ; à nous d’en tirer une façon d’inspecter.',
    lignes: [
      { i: 'Résidences principales en 2023', v: '18 105', x: 'Elles étaient 16 138 en 2017. Chaque nouvelle porte ouvre sur un lit monté la veille et des cartons à trier.' },
      { i: 'Appartements', v: '15 948, soit 82,4 %', x: 'Le voisin de chambre n’est pas toujours celui du palier : il peut dormir de l’autre côté d’une cloison d’un autre escalier.' },
      { i: 'Logements de trois pièces', v: '6 021, soit 33,3 %', x: 'Le format le plus répandu ici. Deux chambres, un couloir court : le lit d’à côté se contrôle toujours en même temps.' },
      { i: 'Ménages installés depuis deux à quatre ans', v: '4 417, soit 24,4 %', x: 'Un quart des foyers. Les derniers cartons sont encore fermés, et parfois glissés sous le lit.' },
      { i: 'Ancienneté moyenne en HLM', v: '16,1 ans', x: 'Des occupants qui connaissent l’immeuble par cœur : leurs souvenirs de travaux valent un plan de gaines.' },
      { i: 'Habitants de 25 à 39 ans', v: '9 682, soit 23,6 %', x: 'L’âge du premier canapé acheté d’occasion et des nuits d’hôtel pour le travail.' },
      { i: 'Construits de 1946 à 1970', v: '6 130, soit 34,1 %', x: 'Un tiers du parc. Plinthes creuses et tableaux électriques refaits y laissent des ouvertures à regarder.' },
      { i: 'Construits de 2006 à 2020', v: '2 644, soit 14,7 %', x: 'Peu de fissures dans ces murs-là : l’insecte reste collé au lit, ce qui simplifie la recherche.' },
      { i: 'Familles monoparentales', v: '2 466, soit 13,6 %', x: 'Elles étaient 1 730 en 2017. Nous adaptons l’horaire et la préparation à un parent qui fait tout seul.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 99 chambres', x: 'De quoi loger des salariés en mission. La valise du mardi rentre chez elle le vendredi.' },
    ],
    note: 'Tableau établi avec les données Insee du recensement 2023 et du parc hôtelier au 1er janvier 2026. Il éclaire la forme des logements, rien de plus. Pour la part des foyers touchés en France, reportez-vous au [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Poissy, du rez-de-chaussée en brique à la tour : le bon traitement contre les punaises de lit',
    intro: 'Le traitement des punaises de lit se règle sur les murs et sur les habitudes de sommeil. Situations types, pas dossiers réels. Trouvez la vôtre, puis complétez-la avec vos propres mots quand vous nous écrivez.',
    lignes: [
      { l: 'Trois-pièces du Clos d’Arcy', risque: 'Cloison entre les deux chambres, plinthe du couloir', methode: '**Froid** sur les deux lits, vapeur sur la cloison', preparer: 'Dégager le mur commun aux chambres, des deux côtés' },
      { l: 'Tour du plateau de Beauregard', risque: 'Gaine, prises, lits d’enfants rapprochés', methode: 'Protocole **mixte**, voisins visités avec le bailleur', preparer: 'Donner le numéro d’étage et celui de la colonne' },
      { l: 'Pavillon de plain-pied, cité-jardin', risque: 'Chambres ouvertes sur le séjour, planchers, cadres de porte', methode: '**Vapeur sèche** aux chambranles, froid sur la literie', preparer: 'Fermer les pièces saines et garder chaque meuble en place' },
      { l: 'Maison de l’île de Migneaux', risque: 'Chambre d’été, banquette, literie en réserve', methode: 'Tour complet des couchages, traitement ciblé', preparer: 'Ouvrir les coffres et laisser les couvertures dedans' },
      { l: 'Appartement livré récemment', risque: 'Tête de lit, sommier coffre, cartons restants', methode: 'Neige carbonique, sans produit sur les murs neufs', preparer: 'Rassembler les cartons fermés dans une seule pièce' },
      { l: 'Studio d’un salarié en déplacement', risque: 'Valise, dessous de lit, fauteuil à vêtements', methode: 'Froid sur l’ensemble, second passage calé sur l’agenda', preparer: 'Laisser le bagage vide à côté du lit' },
    ],
    fin: 'Deux logements identiques sur le papier peuvent demander un travail différent : tout dépend du temps écoulé depuis la première trace. C’est l’une des questions que nous posons avant de chiffrer, avec celles listées sur la page [prix d’un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Poissy sans punaises de lit : le guide, de la chaîne de montage à la chambre du petit',
    intro: 'Horaires décalés, immeubles des années 1960, maisons de brique, logements flambant neufs : la ville a plusieurs rythmes. Prenez les conseils qui collent au vôtre.',
    blocs: [
      {
        t: 'Vestiaire, sac de travail, horaires décalés : ce qui rentre avec vous',
        paras: [
          'Poissy vit avec son industrie, et bien des sacs font chaque jour le trajet entre un casier et une entrée d’appartement. Un vestiaire n’est pas un lieu de sommeil : la punaise n’a aucune raison de s’y fixer. Elle peut en revanche s’y trouver de passage, dans un blouson posé contre un autre, et rentrer avec vous.',
          'Donnez au sac une place qui ne soit pas la chambre. Un crochet dans l’entrée, une caisse en plastique lisse avec couvercle, cela suffit. La tenue va directement dans la machine, pas sur le dossier de la chaise. Si votre programme le permet, choisissez 60 °C une fois par semaine, et videz le sac à l’envers au-dessus de la baignoire.',
          'Vous dormez en journée après un poste de nuit ? Dites-le quand vous appelez. L’heure à laquelle on trouve des marques change alors, et la question « piqué la nuit ? » n’a plus de sens. Nous intervenons aussi en soirée et le week-end, sans majoration, ce qui évite de sacrifier un repos. Pour un doute né au bureau ou à l’atelier, l’article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) explique à qui en parler.',
        ],
      },
      {
        t: 'Prendre possession d’un appartement neuf : le lit arrive avant l’insecte',
        paras: [
          'Peinture fraîche, joints blancs, pas un trou dans la plinthe : rien ne paraît plus éloigné d’une infestation. Et c’est vrai le premier jour. Un logement livré vide n’a pas de punaises, il a des visiteurs. Livreurs, cousins venus aider, canapé cédé par l’ancien voisin : en une semaine, vingt objets de provenances diverses franchissent la porte.',
          'Faites de cette semaine un tri plutôt qu’une course. Notez au feutre, sur chaque carton, la pièce d’où il **vient** et non seulement celle où il va. Les cartons de chambre s’ouvrent en premier, en plein jour, sur un sol nu. Le lit se monte à dix centimètres du mur, le temps d’un mois d’observation.',
          'L’avantage du neuf est la lisibilité. Une tache noire sur une plinthe blanche se voit à deux mètres, une photo avant et une photo après suffisent à dater. Si la trace apparaît, agissez sans tarder, avant que les voisins ne s’installent à leur tour. Dans une résidence qui se peuple étage après étage, le premier message au syndic protège tout l’escalier. Présentez-vous au passage à vos voisins de palier : vous arrivez tous ensemble, personne n’a encore d’habitudes, et il est plus facile de parler d’un insecte avec quelqu’un dont on connaît déjà le prénom.',
        ],
      },
      {
        t: 'Un bébé dans le trois-pièces : redistribuer les chambres sans déplacer un problème',
        paras: [
          'Le trois-pièces est le logement pisciacais type : 6 021 adresses. Quand un enfant s’annonce, on échange les chambres, on transforme le bureau, on récupère une commode à langer. C’est aussi le moment où un lit bouge pour la première fois depuis des années. Regardez ce qu’il y avait derrière avant de repeindre.',
          'Procédez dans cet ordre. D’abord, contrôlez la pièce qui deviendra celle du bébé, vide, plinthes comprises. Ensuite seulement, entrez le mobilier transmis par la famille, démonté et examiné à la lampe. Enfin, lavez à 60 °C ce qui entoure l’enfant : tour de lit, turbulettes, mobiles en tissu. Un couffin tressé se secoue au-dessus d’un drap blanc, puis se regarde tresse par tresse.',
          'Si vous découvrez une punaise à quelques semaines du terme, ce n’est pas une catastrophe, c’est une priorité à annoncer d’emblée. Une urgence familiale se traite avec du froid et de la vapeur, sans insecticide autour du berceau. Les parents gardent leur chambre, le futur petit lit attend, monté et emballé, dans la pièce contrôlée. Vous retrouverez ces précautions dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Beauregard, la Coudraie, Saint-Exupéry : la mémoire des locataires anciens',
        paras: [
          'Seize ans d’ancienneté en moyenne dans le parc HLM de la ville : ces habitants ont vu passer les plombiers, les électriciens et trois modèles de boîtes aux lettres. Ils savent quel mur sonne creux et quel tuyau traverse le plancher. Lors d’un signalement, **interrogez-les avant le plan** : leur réponse fait gagner une demi-journée.',
          'Un occupant installé de longue date hésite pourtant à parler. Il craint de devoir jeter, déménager, ou passer pour négligent. Prenez les devants avec des faits. L’insecte ne choisit pas un logement d’après son ménage, il ne transmet pas de maladie connue, et le traitement se fait meubles en place. Proposez une main pour écarter le lit, c’est l’aide la plus utile.',
          'Côté bailleur, un bon dossier contient un étage, une colonne, une date et deux photos. Ajoutez les portes où l’on a déjà posé la question, même si la réponse était non. Un « non » écrit évite une visite inutile et précise le contour de la zone. Notre rôle est ensuite de confirmer, de mener le traitement des punaises de lit et de remettre une attestation par logement. Le détail des démarches se trouve dans [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Cinéma, salle d’attente, siège de train : faire la part du risque',
        paras: [
          'Après une soirée au spectacle ou un trajet jusqu’au terminus du RER A, certains se déshabillent sur le paillasson. L’effort est louable, il vise à côté. Un fauteuil public n’accueille pas de dormeur, il ne nourrit donc pas de colonie durable. Le cas d’un insecte isolé, tombé d’un vêtement, reste possible ; il ne justifie pas de vivre sur ses gardes.',
          'Classez les situations par **durée d’immobilité**. Une heure de train : risque faible, on ne pose simplement pas son sac par terre. Une nuit d’hôtel : contrôle du lit en arrivant, valise surveillée. Un mois dans une chambre prêtée : lessive complète au retour. Votre vigilance se concentre ainsi sur trois ou quatre moments de l’année.',
          'Un seul rituel vaut la peine d’être quotidien, et il est minuscule : le manteau et le sac ont leur patère, le lit reste réservé aux dormeurs. Pas de cartable sur la couette, pas de blouson d’invité sur l’oreiller. Si l’actualité vous inquiète, l’article sur les [punaises de lit au cinéma](/blog/punaises-de-lit-cinema) remet les choses à leur place, exemples à l’appui.',
        ],
      },
      {
        t: 'Maisons de brique, île et hameaux : quand toutes les portes donnent sur le séjour',
        paras: [
          'Les pavillons bâtis entre la Seine et la Grande Ceinture sont bas, compacts, avec des chambres qui s’ouvrent presque toutes sur la pièce commune. On croit l’escalier responsable de tous les maux ; ici, il n’y en a pas. L’insecte traverse un seuil, suit une baguette, et passe d’un lit à l’autre par le chemin que prend la famille.',
          'Contrôlez donc les **passages** autant que les couchages : dessous des barres de seuil, cadres de porte, angle du canapé tourné vers la chambre. Le séjour compte comme une pièce à dormir dès que quelqu’un y fait la sieste. Un fauteuil préféré, avec son plaid et son coussin, mérite le même coup de lampe qu’un matelas.',
          'Sur l’île de Migneaux comme dans les hameaux du plateau, la maison sert aussi de point de ralliement. On y garde des lits de camp, des couvertures de pique-nique, un matelas « au cas où ». Faites-en l’inventaire une fois par an et donnez une seule adresse à toute cette literie : une malle fermée, étiquetée, loin des chambres occupées. Ce qui ne sert plus depuis trois étés peut partir.',
        ],
      },
      {
        t: 'Quand une aide entre à la maison : soignant, auxiliaire, voisin serviable',
        paras: [
          'À Poissy, 2 129 habitants ont 80 ans ou plus, et certains ouvrent leur porte plusieurs fois par semaine à des personnes venues les aider. Ces visiteurs voient le lit défait, les bras découverts, le drap à changer. Ils sont les premiers à pouvoir remarquer un point noir, à condition qu’on leur ait dit quoi chercher.',
          'Laissez une feuille près du téléphone, avec une photo de l’insecte et votre numéro. Demandez que toute remarque soit écrite, datée, sans commentaire. Un proche qui passe le dimanche complète par un regard sous le matelas, du côté le moins accessible. Ce relais tranquille vaut mieux qu’une grande inspection annuelle qui épuise la personne âgée. Choisissez un drap clair, sans motif : il aide celui qui regarde, et la nuance de blanc importe peu à celle qui dort.',
          'Si le doute se confirme, prévenez d’abord l’intéressé, puis ceux qui viennent à domicile, afin qu’ils suspendent leurs affaires dans l’entrée. Dites-nous si un lit médicalisé, un fauteuil releveur ou un appareil électrique se trouve dans la chambre : le choix entre froid et vapeur en dépend. Personne n’a besoin de quitter l’appartement quand ces deux méthodes suffisent.',
        ],
      },
      {
        t: 'Couettes d’hiver, linge d’été : le grand échange deux fois l’an',
        paras: [
          'Deux fois par an, on descend une valise de vêtements, on remonte une couette. Tout transite par le lit, parce que c’est la seule surface libre de l’appartement. Dans un trois-pièces, ce ballet concerne en une heure les deux chambres, le couloir et le haut des armoires. Autant en faire le contrôle que l’on ne prend jamais le temps de faire.',
          'Avant d’étaler quoi que ce soit, mettez le lit à nu. Regardez les coutures, l’étiquette, les quatre coins du sommier. Si tout est propre, posez un drap clair par-dessus et travaillez dessus : ce qui tombe se verra. Une boîte en carton ouverte depuis des années se remplace par un bac en plastique à couvercle, dont les parois lisses se nettoient d’un coup d’éponge.',
          'Rangez ensuite selon une règle : **rien de tissé sous le lit**, rien d’ouvert contre la tête de lit. Une couette propre va dans sa housse fermée, un pull lavé dans un sac zippé, un plaid douteux en machine ou trois jours au congélateur. L’étagère du haut convient mieux que le tiroir du bas, trop proche du sommier.',
          'Si vous trouvez une trace à cette occasion, arrêtez l’échange à mi-chemin. Laissez les vêtements d’été dans la chambre où ils se trouvent, même si le couloir est encombré, et écrivez-nous. Le traitement des punaises de lit reste alors limité à cette pièce, au lieu de suivre les piles jusqu’au salon. La marche à suivre pour chaque matière figure dans [traiter les vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter des punaises de lit à Poissy : le déroulement, semaine après semaine',
    intro: 'Prenons un trois-pièces du centre, quatrième étage, une mère et son fils, un salarié de nuit pour voisin et des piqûres depuis quinze jours.',
    etapes: [
      { t: 'Semaine 1, le contact', x: 'Trois photos et quelques mots au 07 68 07 72 19 ou sur WhatsApp. Nous identifions l’insecte et vous demandons vos horaires.' },
      { t: 'Semaine 1, l’accord', x: 'Un devis gratuit, un prix fixé avant le trajet, une date le soir ou le week-end si vous travaillez. Rien n’est lancé sans votre oui.' },
      { t: 'La veille au soir', x: 'Draps et pyjamas à 60 °C, coussins du canapé en sac, espace dégagé autour des deux lits. Le reste du logement ne bouge pas.' },
      { t: 'Première intervention', x: 'La chambre signalée, puis la seconde, puis le séjour. Froid et vapeur en priorité, insecticide dans les fentes si l’ancienneté l’impose.' },
      { t: 'Deux semaines après', x: 'Retour entre le dixième et le quinzième jour. Les œufs pondus avant la première visite ont éclos, c’est le bon moment pour finir.' },
      { t: 'Les mois suivants', x: 'Attestation dans le dossier du logement, garantie d’un an, drap clair sur le lit. Vous nous écrivez seulement si quelque chose change.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Poissy : la grille de lecture en six lignes',
    intro: 'Un traitement des punaises de lit s’achète rarement deux fois : notez chaque réponse par oui ou par non pendant l’appel. Une société de désinsectisation transparente n’aura pas de mal à obtenir six oui.',
    criteres: [
      { t: 'On vous interroge avant de chiffrer', x: 'Étage, nombre de lits, date des premières traces, voisins : un prix lancé sans ces questions ne repose sur rien.' },
      { t: 'Le montant ne bouge pas sur place', x: 'Il est donné avant la venue. Chez nous, **290 € TTC** au départ pour un studio ou un T1, devis gratuit pour les autres surfaces.' },
      { t: 'L’horaire s’adapte au vôtre', x: 'Sept jours sur sept, soirée comprise, au même tarif. Précieux quand on travaille en équipe ou que l’on élève seul un enfant.' },
      { t: 'La certification est montrée', x: 'Le **Certibiocide** du technicien se demande à la porte. C’est la condition pour appliquer un produit professionnel.' },
      { t: 'Le retour est déjà compté', x: 'Un exterminateur doit parler des œufs dès le premier appel et inclure la seconde visite dans son offre. La nôtre l’est.' },
      { t: 'La fin est documentée', x: 'Vous repartez avec une attestation et une garantie écrite d’un an, deux feuilles à conserver aussi longtemps que le bail.' },
    ],
  },
  faq: [
    { q: 'Un casier de vestiaire peut-il abriter des punaises de lit ?', a: 'Une colonie, c’est peu probable, car personne n’y dort. Un insecte de passage, oui, surtout si des vêtements se touchent. Videz votre casier une fois par mois, passez un chiffon dans les angles et gardez vos affaires dans un sac fermé. Si vous trouvez une punaise, prenez une photo et signalez-la à votre employeur, qui fera contrôler le local.' },
    { q: 'Les travaux de l’immeuble peuvent-ils faire sortir des punaises de lit ?', a: 'Ils peuvent les déplacer si un logement était déjà touché. Percer une gaine ou déposer une plinthe ouvre un passage qui n’existait pas. Prévenez le syndic ou le bailleur avant le début du chantier si vous avez un doute. Un contrôle des chambres proches, puis un rebouchage soigné des percements, évite bien des surprises entre étages.' },
    { q: 'Peut-on utiliser le même aspirateur dans toutes les pièces ?', a: 'Oui, si le sac est changé juste après. Fermez-le dans un second sac noué et jetez-le dehors. Pour un modèle sans sac, videz le bac dans un sachet fermé et lavez-le à l’eau chaude. Commencez par les pièces saines, finissez par la chambre suspecte. L’aspirateur aide à réduire le nombre d’insectes ; il ne remplace pas le traitement.' },
    { q: 'Une punaise trouvée dans le salon veut-elle dire que tout l’appartement est touché ?', a: 'Pas nécessairement. Si quelqu’un dort ou s’assoupit sur le canapé, celui-ci peut être le seul point concerné. Inspectez les coutures, le dessous de l’assise et le plaid, puis la chambre la plus proche. Envoyez-nous une photo de la pièce entière : la distance entre le canapé et les lits aide à estimer l’étendue.' },
    { q: 'Dois-je prévenir mon assistante maternelle ou la crèche ?', a: 'Oui, un mot simple suffit, sans attendre d’être certain. Dites que vous faites contrôler le logement et que le linge de l’enfant est lavé à 60 °C. Fournissez un sac de change propre et fermé. Demandez en retour si d’autres familles ont remarqué quelque chose. L’enfant garde sa place : l’insecte ne transmet pas de maladie connue.' },
    { q: 'Comment jeter un sommier infesté à Poissy sans contaminer l’immeuble ?', a: 'Attendez l’avis du technicien, car un sommier peut dans certains cas être traité sur place. S’il doit partir, emballez-le dans la chambre, fermez au ruban adhésif et écrivez qu’il est infesté. Descendez-le le jour de l’enlèvement, pas la veille. Rendez-le inutilisable afin que personne ne le remonte chez soi.' },
  ],
}
export default plus
