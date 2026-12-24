// Puces à Poissy : refonte des pages puces par ville (24/12/2026). Angle : le premier jour, heure par heure.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/poissy.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78498', 'Poissy')
const WIKI_P = wiki('Poissy', 'centre ancien, plateau de Beauregard, île de Migneaux, pavillons, forêt et gare')
const INSEE = { label: 'Insee, dossier complet, Poissy (78498) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78498' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Vous venez de voir sauter une puce chez vous, à Poissy. Les douze prochaines heures comptent, à condition de les employer dans le bon ordre : vérifier, contenir, appeler, laver, aspirer. Voici ce premier jour heure par heure, puis le traitement qui prend le relais.',
  societe: {
    titre: 'Société de désinsectisation à Poissy (78300) : votre premier jour face aux puces, organisé avec vous',
    paras: [
      'Le jour où l’on découvre des puces, on fait trop de choses à la fois. On lave tout, on déplace le panier du chien, on dort chez un proche, on revient avec un aérosol. Le soir, l’appartement est sens dessus dessous et les puces sont toujours là. Notre **société de désinsectisation** commence donc par une conversation : ce que vous avez vu, à quelle heure, dans quelle pièce, et ce que vous avez déjà touché.',
      'Poissy est une ville d’appartements : **15 948** sur 19 344 logements, soit **82,4 %** (Insee, 2023). Dans un trois-pièces, le terrain est petit et la première journée peut déjà alléger la charge de puces, surtout celle des œufs. Elle ne peut pas atteindre tout le monde : les larves accrochées aux fibres et les puces enfermées dans leur cocon demandent un traitement professionnel.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice et rejoignent la ville par l’A86 puis l’A14, sept jours sur sept, soir et week-end compris. Si vos recherches de la matinée révèlent autre chose qu’une puce, nous traitons aussi les [punaises de lit à Poissy](/punaises-de-lit/poissy) et les [souris à Poissy](/souris/poissy), dont le nid peut héberger des puces.',
    ],
  },
  chiffres: [
    { valeur: '7 141', texte: 'ménages pisciacais se composent d’une seule personne, soit 39,3 %. Tout faire seul en un jour est difficile : notre ordre de marche distingue l’indispensable de ce qui peut attendre demain.', source: INSEE },
    { valeur: '35,4 %', texte: 'des ménages ont emménagé depuis moins de cinq ans. Si votre arrivée est récente, notez-en la date dès le premier matin : l’origine peut précéder votre bail.', source: INSEE },
    { valeur: '90 %', texte: 'environ des œufs partent avec une aspiration de la moquette, contre 15 à 27 % des larves seulement. Voilà pourquoi l’aspirateur sort le premier jour, et pourquoi il ne termine pas le travail.', source: WIKI_FELIS },
    { valeur: '5 %', texte: 'c’est la part des adultes dans une population de puces ; le reste se partage entre œufs (50 %), larves (35 %) et cocons (10 %). Celle que vous avez vue à midi n’est que la partie visible.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Poissy : par où commencer selon que vous habitez le centre, Beauregard ou l’île de Migneaux',
    intro: 'Le programme de la première journée change avec le logement. Un studio près de la gare se passe au peigne fin en une heure ; une maison avec garage réclame un tri. Repérez votre secteur, puis commencez par l’endroit indiqué.',
    zones: [
      {
        nom: 'Le centre ancien, autour de la collégiale Notre-Dame',
        texte: 'Des immeubles de plusieurs époques se côtoient ici : de grands travaux ont transformé le centre à partir de 1959 (Wikipédia). **Commencez par le sol** : un parquet disjoint garde la poussière dont se nourrissent les larves, un sol souple la laisse sur les bords. Le matin, passez la main à plat le long des plinthes côté lumière, puis regardez vos doigts. Des grains sombres qui rougissent sur un papier humide orientent vers la puce. Si vous descendez à la cave ce jour-là, changez de chaussures en remontant.',
        photo: photoVille('poissy', 'immeuble-pignon.jpg', 'Immeuble d’angle en brique à trois étages, garde-corps de fer et pignon pointu à décor de bois blanc, à Poissy', '**Immeuble d’angle en brique** : dans un appartement ancien, la première inspection se fait à genoux, au ras des plinthes.', 'Hydrel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immeuble,_6_rue_du_11-Novembre_(Poissy)_01.JPG'),
      },
      {
        nom: 'Beauregard, sur le plateau',
        texte: 'Au sud de la ville, le plateau de Beauregard réunit des résidences et des maisons autour de l’église Saint-Louis. **Commencez par les textiles** si vous êtes en appartement : tapis du salon, plaid, descente de lit, arbre à chat. En maison, commencez par la porte qu’emprunte l’animal. Dans les deux cas, une seule personne inspecte pendant que les autres restent dans une pièce déjà vérifiée ; marcher à cinq dans le couloir brouille les indices et réveille les cocons.',
        photo: photoVille('poissy', 'beauregard.jpg', 'L’entrée de l’église Saint-Louis de Beauregard à Poissy, façade claire et panneaux de brique, entre deux arbres', 'L’**église Saint-Louis**, repère du plateau de Beauregard : immeubles et maisons s’y mêlent, le point de départ des recherches diffère.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_%C3%89glise_Saint-Louis_de_Beauregard_-_2.jpg'),
      },
      {
        nom: 'Entre la Seine et la Grande Ceinture : les pavillons de brique et de meulière',
        texte: 'Entre le fleuve et la ligne inaugurée en 1881, la ville s’est étendue avec des pavillons de brique et de meulière dont la cité-jardin de l’avenue Robespierre garde un exemple. **Commencez par le bas** : garage, arrière-cuisine, dessous d’escalier. Si la maison possède une cave, ouvrez-la, éclairez, regardez s’il reste une couverture, un nid, des crottes. N’y laissez pas descendre les enfants. La visite de l’étage peut attendre l’après-midi, une fois la porte du bas refermée.',
        photo: photoVille('poissy', 'maison-brique.jpg', 'Maison en brique à décor de losanges, volets bleu-gris et portail blanc, serrée entre de grands immeubles, à Poissy', '**Maison de brique** au bord d’une rue passante : une fois la grille franchie, le garage et l’entrée se contrôlent en premier.', 'Hydrel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maison,_24_Rue_de_la_Lib%C3%A9ration_(Poissy)_01.JPG'),
      },
      {
        nom: 'L’île de Migneaux et les abords du fleuve',
        texte: 'Migneaux est la seule île habitée de Poissy. Jardins, haies et rives ombragées y offrent aux jeunes puces plus de fraîcheur qu’une cour goudronnée. **Commencez par l’animal** : où a-t-il dormi cette nuit, où est-il allé hier, a-t-il croisé un hérisson ou un chat inconnu ? Des rongeurs peuvent aussi apporter des puces près de l’habitation. Des crottes au pied d’un mur se photographient, et le sujet rejoint alors notre page de [dératisation à Poissy](/deratisation/poissy).',
        photo: photoVille('poissy', 'migneaux.jpg', 'Le bras de Seine qui longe l’île de Migneaux à Poissy, avec un saule sur une rive et un bateau à quai sous les arbres', 'Le **bras de Migneaux** : des rives fraîches et ombragées, à garder en tête quand le chien rentre de sa sortie du matin.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_Bras_de_l%27%C3%AEle_Migneaux01.jpg'),
      },
      {
        nom: 'Les avenues et les résidences à balcons',
        texte: 'Entre 1946 et 1970, la ville a gagné une part importante de ses logements : **6 130** résidences principales datent de cette période (Insee). Dans une résidence, **commencez par la porte palière** et le mètre carré qui la suit, là où se posent les sacs, la laisse, les chaussures. Demandez ensuite à un voisin s’il est piqué lui aussi, avant d’alerter toute la cage d’escalier. Sa réponse aidera votre bailleur ou votre syndic à décider s’il faut regarder les parties communes.',
        photo: photoVille('poissy', 'avenue-arbres.jpg', 'Avenue de Poissy bordée d’arbres à gauche et d’un immeuble à balcons à droite, voitures stationnées des deux côtés', '**Une avenue et ses résidences** : au premier jour, l’enquête s’arrête au palier, sauf si un voisin raconte la même chose.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Cep_-_Poissy_(FR78)_-_2025-07-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puce adulte, larve, cocon, piqûre : que chercher dès la première heure à Poissy',
    intro: 'Une lampe, un ruban adhésif transparent, une feuille blanche et votre téléphone : voilà le matériel. Fixez l’insecte sous le ruban, photographiez-le, puis comparez avec les quatre images qui suivent.',
    items: [
      {
        nom: 'La puce adulte, la preuve à conserver',
        texte: 'Entre **1 et 3 mm**, une robe brun foncé, un corps comprimé sur les côtés, aucune aile. Elle ne s’écrase pas sous le doigt comme un moucheron, elle glisse. Attrapez-la avec un adhésif et gardez-la : une seule puce bien photographiée vaut mieux qu’un long récit. Sur les chiens et les chats, plus de neuf puces sur dix sont des puces du chat, quel que soit l’animal qui les porte.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : à Poissy, envoyez-nous ce profil étroit en photo, l’identification commence là.' },
      },
      {
        nom: 'La larve, un indice de quelques semaines ou davantage',
        texte: 'Un petit ver clair, sans pattes, qui fuit la lampe et s’enfonce dans la fibre. Vous la verrez en retournant le tapis, en soulevant le coussin du chat ou au fond d’une rainure. Trouver des larves le premier jour renseigne sur l’ancienneté : une génération est déjà en route ici, l’insecte n’est pas arrivé hier soir avec un visiteur. Dites-le-nous, cela change l’étendue du traitement.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce** : elle se cache de la lumière, soulevez donc les textiles au lieu de balayer du regard.' },
      },
      {
        nom: 'Le cocon, celui que le premier jour ne règle pas',
        texte: 'De la soie, de la poussière, quelques grains de sable, et à l’intérieur une puce presque prête. Le cocon colle à son support : ni le balai ni l’éponge ne l’en délogent à coup sûr. Au frais, l’insecte peut patienter **jusqu’à douze mois**. Ne grattez pas une plinthe pendant des heures dans l’espoir de tout enlever ; notez l’endroit, aspirez-le, et montrez-le au technicien.',
        photo: { ...PH_COCONS, legende: 'Des **cocons le long d’une plinthe** : repérez-les, photographiez-les et laissez le meuble voisin où il est.' },
      },
      {
        nom: 'La piqûre, à dater et à compter',
        texte: 'De petits points rouges, rapprochés, au bas de la jambe ou à la cheville, là où atteint un saut d’environ **18 cm**. Prenez-les en photo au réveil, puis le soir. De nouvelles marques après une journée au travail et rien le week-end à la maison ? L’adresse à inspecter n’est peut-être pas la vôtre. Une peau très gonflée, un enfant fiévreux ou un doute médical : appelez votre médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres groupées** : une photo le matin, une le soir, et la chronologie commence à parler.' },
      },
    ],
  },
  local: {
    titre: 'Puces découvertes ce matin à Poissy : le programme, heure par heure, jusqu’au coucher',
    paras: [
      '**De 7 h à 9 h : vérifier et ne rien déplacer.** Capturez un insecte si vous le pouvez, relevez les pièces où vous avez été piqué, demandez à chacun où il s’est assis la veille. Laissez le panier, les couvertures et les tapis où ils sont. Un linge promené d’une chambre à l’autre sème des œufs partout où il passe. Si vous partez prendre le RER ou la ligne J, secouez vos vêtements dans la baignoire et mettez des chaussures rangées loin du sol.',
      '**De 9 h à 11 h : trois appels.** Le vétérinaire d’abord, car l’animal doit être soigné en même temps que le logement, et le choix du produit lui appartient. Notre équipe ensuite, avec vos photos. Le propriétaire ou l’organisme bailleur enfin, si vous louez : un courriel daté suffit pour commencer. Inutile de passer au magasin entre deux : les fumigènes ne sont pas recommandés contre les puces par l’université du Kentucky, et leur brume retombe sans entrer sous les meubles ni dans les fentes.',
      '**De 11 h à 14 h : le linge.** Refermez chaque couverture sur elle-même, glissez-la dans un sac, portez le sac jusqu’à la machine et videz-le dedans. Le couchage de l’animal se lave à **60 °C** ; ce qui ne le supporte pas reste enfermé en attendant notre avis. Lavez une charge à la fois, en commençant par ce qui touche le chien ou le chat. Les rideaux et les vêtements suspendus peuvent attendre.',
      '**De 14 h à 17 h : l’aspirateur, lentement.** Allez du fond du logement vers la sortie, bandes croisées sur les tapis, suceur plat au pied des murs, puis sous les coussins du canapé. Comptez votre temps en mètres, pas en minutes : un passage rapide laisse les larves cramponnées. Le sac, ou le contenu du bac, part fermé dans la poubelle extérieure aussitôt. Quelques puces peuvent apparaître juste après, réveillées par les vibrations ; ce n’est pas un échec.',
      '**De 18 h au coucher : tenir la soirée.** Dégagez les bas de murs pour le passage du technicien, choisissez une tenue claire et des chaussettes montantes, asseyez-vous sur une chaise plutôt que sur le tapis. Dormez chez vous si votre santé le permet : dans un logement vide, l’éclosion des adultes peut être repoussée jusqu’au retour d’un occupant. La nuit ailleurs ne ferait que déplacer la rencontre, et peut-être une puce dans la valise. Pour comprendre ce calendrier, lisez [les étapes de la vie d’une puce](/blog/cycle-de-vie-puce).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Poissy (78300) : ce que nous faisons après votre première journée',
    etapes: [
      { t: 'Écouter le récit de la journée', x: 'Première piqûre, insecte trouvé, textiles lavés, pièces aspirées : ces quatre points nous suffisent pour préparer la visite. Le devis gratuit s’appuie sur vos photos. Un appartement se traite **dès 120 € TTC**, une maison reçoit un chiffrage à part. Tout est expliqué sur la page des [tarifs du traitement anti-puces](/tarifs/puces).' },
      { t: 'Reprendre l’inspection là où vous l’avez laissée', x: 'Nous repassons derrière vous avec un autre œil. Couchage de l’animal, rainures du parquet, revers des tapis, dessous des coussins : le technicien confirme, corrige ou complète. Il cherche aussi ce qu’on ne pense pas à regarder un jour de stress, comme la cave ou le placard de l’entrée.' },
      { t: 'Appliquer un traitement qui dure plus qu’une journée', x: 'L’insecticide professionnel contient un **régulateur de croissance** : il vise les adultes présents et empêche les jeunes stades d’aboutir. Il se dépose sur les sols et les textiles concernés. La vapeur sèche complète le travail sur le canapé, le matelas ou le tapis qu’on ne peut pas laver.' },
      { t: 'Vous laisser un programme pour les jours suivants', x: 'Aspirer chaque jour ou un jour sur deux, laver de nouveau le couchage, ne pas lessiver les bords traités sans notre accord : la feuille de route est courte. Des puces peuvent encore sortir de leur cocon pendant deux semaines environ. Un second passage est programmé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Poissy (78300) : cinq premiers jours types, et la bonne décision à chaque fois',
    cas: [
      { t: 'Lundi, 6 h 45 : une puce sur le drap blanc', x: 'Situation type d’un studio, sans animal. La tentation est de jeter le matelas. Mieux vaut capturer l’insecte et vérifier qu’il s’agit bien d’une puce, puis se demander qui est venu ce week-end et avec quel compagnon. Une arrivée isolée ne demande pas la même réponse qu’un sol déjà colonisé. Nous regardons les photos avant de proposer quoi que ce soit.' },
      { t: 'Mercredi, midi : les enfants piqués, le chat tranquille', x: 'Le chat ne se gratte pas, on l’innocente. Or certains animaux supportent bien les puces ou les avalent en se léchant. Le peigne, posé sur un papier mouillé, donne une réponse en deux minutes. Dans cette situation type, l’animal passe chez le vétérinaire et nous traitons la chambre, le salon et le couloir qui les relie.' },
      { t: 'Vendredi, 19 h : remise des clés et tapis suspect', x: 'Imaginons un locataire qui entre dans son logement et se fait piquer en posant le premier carton. Il photographie ses chevilles et le sol, écrit au bailleur, puis garde les cartons fermés dans la salle de bains. Moins il déballe, moins il y a de textiles à traiter. L’origine antérieure à son arrivée est alors plus facile à établir.' },
      { t: 'Samedi, 10 h : le pavillon, le garage et l’odeur de nid', x: 'Cas type d’une maison de brique : piqûres au bas de l’escalier, grattements depuis l’hiver. Les puces y accompagnent des rongeurs. Traiter le salon seul serait une erreur, tout comme retirer le nid à mains nues. Nous cherchons les deux nuisibles, dans cet ordre : les rongeurs et leur passage, les puces et leur sol.' },
      { t: 'Dimanche soir : la maison d’un parent absent', x: 'On vient arroser les plantes, on repart avec dix piqûres. Le logement fermé avait ses cocons ; vos pas les ont réveillés. Le bon réflexe consiste à se changer avant de rentrer chez soi et à laver ces vêtements. L’article [puces au retour, logement resté vide](/blog/puces-retour-de-vacances-logement-vide) décrit la suite, et nous pouvons traiter avant le retour de l’occupant.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Poissy : prévenir le bailleur dès le premier jour, et savoir qui paiera',
    paras: [
      'À Poissy, **56,6 %** des ménages sont locataires et 5 341 d’entre eux occupent un logement HLM loué vide (Insee). Pour eux, le message envoyé le premier jour pèse davantage que celui envoyé trois semaines plus tard. Trois lignes suffisent : la date de la découverte, les pièces touchées, une demande de réponse écrite. Ajoutez la photo de l’insecte et, si vous venez d’arriver, l’état des lieux.',
      'La loi du 6 juillet 1989, dans son article 6, oblige le bailleur à remettre un logement exempt de toute infestation de nuisibles et de parasites. Des puces déjà là à l’entrée relèvent donc de lui. Un foyer apparu plus tard avec votre chat relève plutôt de vous. Entre les deux, l’origine se discute, et c’est là que les dates et le constat du professionnel servent.',
      'Pour une cave ou un hall, c’est le syndic ou le bailleur qui commande la désinsectisation, et la dépense peut figurer parmi les charges récupérables. Les **7 526** ménages propriétaires, eux, décident seuls pour leur logement. En cas de désaccord, une lettre recommandée, puis l’ADIL ou un conciliateur de justice : le guide [nuisibles, qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque configuration.',
    ],
  },
  faq: [
    { q: 'J’ai trouvé une seule puce ce matin à Poissy : est-ce déjà une infestation ?', a: 'Pas forcément, mais il faut chercher les autres dans l’heure. Regardez le couchage de l’animal, le tapis le plus utilisé et les plinthes de la pièce. Une puce isolée après une visite peut rester un incident ; des larves, des grains noirs ou plusieurs personnes piquées indiquent que des œufs ont déjà été pondus chez vous.' },
    { q: 'Quel est le tout premier geste, avant même de téléphoner ?', a: 'Attraper l’insecte et le photographier. Un ruban adhésif transparent suffit. Sans identification, on risque de traiter des puces alors qu’il s’agit de punaises ou d’un insecte de passage. Avec elle, vétérinaire, bailleur et technicien parlent du même problème.' },
    { q: 'Puis-je aller travailler en RER sans transporter de puces ?', a: 'Oui, en prenant deux précautions. Habillez-vous avec des vêtements rangés en hauteur et regardez vos chaussettes avant de sortir. La puce préfère un pelage à un pantalon et ne cherche pas à voyager sur vous. Évitez toutefois de poser votre sac sur le tapis de la pièce touchée la veille au soir.' },
    { q: 'Faut-il garder les enfants à la maison ou les envoyer à l’école ?', a: 'Des piqûres de puces, à elles seules, n’empêchent pas d’aller en classe. Donnez des vêtements propres, laissez le doudou à la maison pour un lavage et prévenez simplement l’adulte qui les accueille s’ils se grattent. Une forte réaction ou une plaie qui s’infecte se montre au médecin.' },
    { q: 'Dois-je sortir le chien dès que je découvre les puces ?', a: 'Pour ses besoins, oui, mais pas pour l’exiler. Un chien mis au garage ou confié à un voisin y dépose des œufs. Gardez-le sur un sol lisse, facile à aspirer, jusqu’au rendez-vous vétérinaire. Lavez la laisse textile et la couverture de la voiture avec le reste.' },
    { q: 'J’habite un studio près de la gare de Poissy : combien de pièces faut-il traiter ?', a: 'Tout le studio, puisqu’il ne forme qu’un seul volume. L’avantage est réel : peu de sol, peu de textiles, une préparation courte. Le lit, le canapé et l’entrée étant voisins, un traitement partiel laisserait les puces circuler. Rangez le sol, libérez le tour du lit et envoyez-nous une vue d’ensemble.' },
    { q: 'Une maison de l’île de Migneaux demande-t-elle un traitement du jardin ?', a: 'Pas systématiquement. Le jardin s’examine d’abord : coins ombragés, dessous de terrasse, endroit où dort un chat. Une pelouse au soleil est peu favorable aux jeunes puces. Le premier jour, retirez seulement les coussins et les couvertures restés dehors. Le technicien dira si une zone extérieure entretient le problème.' },
    { q: 'La forêt de Saint-Germain, juste à côté, peut-elle être l’origine ?', a: 'C’est possible, sans être la seule piste. Un chien qui fouille un terrier ou croise un animal sauvage peut revenir avec des puces. Notez la date de la dernière sortie en forêt et brossez l’animal avant de rentrer. Si personne n’y est allé depuis des mois, cherchez plutôt du côté d’un visiteur ou d’un meuble.' },
    { q: 'Mon logement a une cave : dois-je y descendre le premier jour ?', a: 'Une visite courte est utile, lampe en main et bas de pantalon serré. Cherchez une litière, un nid, des crottes ou un vieux tapis. Ne remontez rien. Si l’accès à la cave est commun à l’immeuble, signalez vos observations au syndic ou au bailleur au lieu de traiter vous-même.' },
    { q: 'Mes voisins doivent-ils être prévenus tout de suite ?', a: 'Commencez par un seul, celui de votre palier ou celui dont l’animal vient chez vous. Posez la question sans accuser. S’il n’a rien remarqué, inutile d’afficher un mot dans le hall. S’il est piqué aussi, écrivez ensemble au gestionnaire de l’immeuble : deux témoignages datés pèsent plus qu’un.' },
    { q: 'Que vaut une bombe insecticide achetée dans l’après-midi ?', a: 'Elle ne réglera pas le problème, et ce n’est pas un point de départ. Les fumigènes sont déconseillés contre les puces par l’université du Kentucky, et ce type de brume n’atteint pas l’insecte abrité dans une fente ou dans son cocon. Consacrez plutôt cette heure à l’aspirateur et au linge, puis laissez le traitement à un professionnel certifié.' },
    { q: 'Combien coûte l’intervention à Poissy ?', a: 'Le prix démarre à **120 € TTC** pour un appartement. La surface, les textiles, l’encombrement et la présence d’une cave ou d’un étage font varier le devis, qui est gratuit. Pour une maison, un commerce ou un immeuble, nous chiffrons sur demande à partir de vos photos.' },
    { q: 'Peut-on vous joindre un dimanche soir en urgence ?', a: 'Oui, nous travaillons sept jours sur sept, soirées comprises. En **urgence**, dites-nous d’abord s’il y a un nourrisson, une personne allergique ou un départ prévu le lendemain. Nous vous répondons avec un rendez-vous possible et la liste réduite de ce qu’il faut préparer d’ici là.' },
    { q: 'Est-ce une bonne idée de dormir à l’hôtel la première nuit ?', a: 'Seulement si l’on réagit fortement aux piqûres ou si un avis médical le conseille. Le logement vide ne se débarrasse pas de ses puces : celles qui sont en cocon attendent mieux. Si vous partez, emportez peu, des affaires lavées, et laissez la valise de côté.' },
    { q: 'Le premier jour, puis-je laver le sol à grande eau ?', a: 'Un lavage normal ne gêne pas, une inondation oui. L’eau stagnante abîme un parquet et rend l’air plus humide, ce que les larves apprécient. Aspirez, passez une serpillière bien essorée sur le carrelage, aérez. Après notre passage, en revanche, suivez la consigne du technicien avant de laver les bords.' },
    { q: 'J’ai tout aspiré et j’en vois davantage : ai-je aggravé les choses ?', a: 'Non, vous les avez fait sortir. Les vibrations et la chaleur signalent la présence d’un hôte, et des adultes quittent leur cocon. Recommencez demain au même endroit, avec un sac neuf ou un bac vidé dehors. Cette zone active est précieuse pour la suite : dites au technicien où elle se trouve.' },
    { q: 'Les puces de mon chat peuvent-elles transmettre un ver à mon enfant ?', a: 'C’est rare, mais cela existe. Le ténia Dipylidium caninum se transmet par l’ingestion d’une puce contaminée, surtout chez l’animal qui se mordille. Lavez les mains des petits après les jeux au sol, demandez conseil au vétérinaire pour le chat et à votre médecin si quelque chose vous inquiète chez l’enfant.' },
    { q: 'Comment savoir si ce sont des punaises de lit et non des puces ?', a: 'Une punaise ne saute jamais. Elle est plate de haut en bas, plus large, et laisse des traces sombres près du matelas. La puce est étroite, bondit et pique surtout le bas des jambes. L’outil [reconnaître un nuisible](/identifier-nuisible) et le comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) vous aideront ce matin.' },
    { q: 'Votre exterminateur arrivera-t-il avec un véhicule marqué ?', a: 'Pas si vous demandez de la discrétion. Un véhicule banalisé est possible, il suffit de le préciser à la réservation. Notre **exterminateur** se présente à l’heure convenue, explique ce qu’il fait et vous remet une attestation utile au bailleur ou au syndic.' },
    { q: 'Traitez-vous aussi les communes proches de Poissy ?', a: 'Oui. Nous intervenons par exemple contre les [puces à Saint-Germain-en-Laye](/puces/saint-germain-en-laye), commune limitrophe à l’est, ainsi que du côté d’Achères, de Chambourcy ou de Villennes-sur-Seine. La page [puces dans les Yvelines](/puces/yvelines) présente le reste du département.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_P, INSEE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Poissy : la première journée en sept lignes',
      points: [
        '**Au réveil** : capturer un insecte, le photographier, noter où l’on a été piqué.',
        '**Dans la matinée** : appeler le vétérinaire, puis nous, puis écrire au bailleur si l’on est locataire.',
        '**À midi** : ensacher et laver à 60 °C le couchage de l’animal, une charge à la fois.',
        '**L’après-midi** : aspirer lentement sols, tapis et canapé, et jeter le sac dehors.',
        '**Le soir** : dégager les plinthes et rester chez soi plutôt que laisser le logement vide.',
        '**Ensuite** : un traitement professionnel avec régulateur de croissance, dès 120 € TTC en appartement.',
        '**Après** : deux semaines environ de sorties tardives possibles, et une garantie d’un an.',
      ],
    },
    barometre: 'Les chiffres sur Poissy proviennent du recensement de l’Insee et parlent de logements, pas de puces. Ceux qui concernent l’insecte viennent d’universités et de fiches documentaires, toutes listées en bas de page.',
    interventionNote: 'Votre premier jour est derrière vous et vous cherchez le détail de la prestation ? Il figure sur la page [désinsectisation des puces](/services/puces). Pour une vue d’ensemble de l’insecte, de ses hôtes et de ses cachettes, lisez [tout savoir sur les puces](/blog/puces-tout-savoir).',
    methodes: {
      titre: 'Se débarrasser des puces à Poissy : ce que chaque moyen fait dès le premier jour, et ce qu’il ne fait pas',
      intro: 'Vos gestes et les nôtres ne se remplacent pas. Les premiers allègent l’infestation, les seconds l’arrêtent. Voici où passe la frontière.',
      items: [
        { t: 'L’aspirateur : utile tout de suite', x: 'Il enlève les œufs, la poussière qui nourrit les larves et une partie des adultes. Il laisse la larve agrippée au fond du tapis et le cocon collé. À reprendre tous les jours ou tous les deux jours, avant comme après notre venue.' },
        { t: 'La machine à laver : radicale, mais limitée', x: 'Un cycle à 60 °C convient au couchage, aux plaids et aux housses. Il ne dit rien du parquet sur lequel ces textiles étaient posés. Remettre une couverture propre sur un sol infesté revient à offrir un lit neuf.' },
        { t: 'Le soin de l’animal : indispensable, chez le vétérinaire', x: 'Il coupe la ponte à la source. Mais environ 95 % des puces du foyer se trouvent hors du pelage. Sans traitement des sols, l’animal protégé marche au milieu de la génération suivante.' },
        { t: 'La vapeur sèche : ciblée', x: 'Nous l’employons sur les textiles épais, coutures et plis. Elle agit par la chaleur, là où passe la buse. Elle n’a pas d’effet qui dure ; c’est pourquoi elle accompagne le produit et ne s’y substitue pas.' },
        { t: 'Le produit professionnel : la suite dans le temps', x: 'Appliqué par un technicien certifié, il reste actif sur les surfaces et bloque le développement des stades jeunes. C’est lui qui répond aux éclosions du troisième, du sixième ou du dixième jour.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation joignable au moment où vous découvrez les puces',
      items: [
        { t: 'Une réponse sur photo', x: 'Envoyez l’insecte et la pièce par WhatsApp. Nous vous disons s’il s’agit d’une puce et comment occuper utilement les heures qui viennent.' },
        { t: 'Des consignes triées', x: 'Vous n’avez pas à vider l’appartement. Nous indiquons ce qui sert au traitement, et nous vous épargnons le reste.' },
        { t: 'Un prix annoncé avant de venir', x: 'Le devis est gratuit et vous l’acceptez ou non. Rien n’est lancé sans votre accord.' },
        { t: 'Le soir et le week-end aussi', x: 'Les puces se découvrent rarement un mardi à dix heures. Nos rendez-vous suivent vos horaires, y compris si vous rentrez tard de La Défense ou de Paris.' },
        { t: 'Deux compétences dans la même équipe', x: 'Quand un nid de souris explique les puces, le même interlocuteur organise les deux traitements.' },
        { t: 'Un document à transmettre', x: 'L’attestation d’intervention, datée, complète le courriel envoyé le premier jour à votre bailleur ou à votre syndic.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Poissy : ce qui aide, ce qui gêne',
      faire: [
        'Garder l’insecte capturé dans un **petit bocal fermé** ou sous un adhésif.',
        'Écrire une **chronologie** : première piqûre, dernier visiteur, dernier voyage, dernier achat d’occasion.',
        'Décoller les meubles légers de **dix centimètres** environ, pour libérer les plinthes.',
        'Aspirer aussi **sous le lit** et au fond des placards bas.',
        'Prévoir **où ira l’animal** pendant l’intervention, sans oublier l’aquarium et la cage du lapin.',
      ],
      eviter: [
        'Déménager le **canapé sur le palier** ou à la cave.',
        'Répandre un **produit du commerce**, qui complique notre intervention sans régler le problème.',
        'Transporter du **linge non ensaché** à travers l’appartement ou jusqu’à une laverie.',
        'Coucher le chat dans une **pièce encore épargnée**.',
        'Reporter l’appel au lendemain parce que la **soirée a été calme**.',
      ],
      note: 'Pas d’animal et pas de souvenir de visite ? Ne renoncez pas à l’enquête pour autant : l’article [des puces sans chien ni chat](/blog/puces-maison-sans-animal) passe en revue l’ancien occupant, les rongeurs et les meubles récupérés.',
    },
    tarifsIntro: 'Le prix ne dépend pas de votre inquiétude du premier jour mais de faits simples : la surface à traiter, le nombre de textiles, la présence d’une cave ou d’un étage. Une série de photos prises dans la journée suffit pour recevoir un devis gratuit.',
    garantie: {
      titre: 'Du premier jour au premier mois à Poissy : quand la garantie entre en jeu',
      paras: [
        'Marquez deux dates sur le calendrier : le jour du traitement et la quatrième semaine. Entre les deux, voir quelques puces reste normal, parce que des cocons formés avant notre venue s’ouvrent encore. Leur nombre doit baisser. Un relevé simple, une croix par puce aperçue et le nom de la pièce, montre mieux la tendance qu’une impression.',
        'Au-delà de **quatre semaines**, si le relevé ne descend pas, appelez-nous. La garantie d’un an nous fait revenir, reprendre l’inspection et traiter de nouveau si besoin. Nous vérifions alors les causes possibles : soin de l’animal interrompu, pièce oubliée, rongeur, logement voisin.',
      ],
    },
    pros: {
      titre: 'Entreprises, commerces et gestionnaires de Poissy : le premier jour côté professionnel',
      intro: 'Ville industrielle et commerçante, Poissy compte aussi **deux hôtels et 99 chambres** (Insee). Pour un professionnel, la première journée sert à isoler l’espace touché, à informer les bonnes personnes et à fixer un créneau. Le devis est établi pour le site.',
      items: [
        { t: 'Hôtels', x: 'La chambre signalée se ferme avec sa literie, sans faire tourner le linge dans l’étage. Demandez si le client voyageait avec un animal. Nous traitons la chambre et contrôlons ce qui la prolonge, moquette du couloir comprise.' },
        { t: 'Bureaux', x: 'Des salariés piqués aux chevilles, une moquette, un chien présent à certains jours : trois informations à recueillir avant midi. Le passage se cale hors des heures de présence.' },
        { t: 'Syndics et bailleurs', x: 'Un signalement en cave ou en rez-de-chaussée appelle une question : y a-t-il un chat installé ou des rongeurs ? Nous cherchons la source, traitons les surfaces et remettons une attestation.' },
        { t: 'Commerces et restaurants', x: 'La réserve se contrôle après la fermeture. Si des rongeurs y ont niché, leur traitement et celui des puces se décident ensemble, denrées protégées.' },
      ],
    },
    prevention: {
      titre: 'Pour qu’il n’y ait pas de second premier jour : garder un logement pisciacais sans puces',
      items: [
        { t: 'Un rappel dans le téléphone', x: 'La date du prochain soin de l’animal se note à la sortie du cabinet vétérinaire. Un soin oublié, et la ponte peut reprendre.' },
        { t: 'Un contrôle au retour de forêt', x: 'La forêt de Saint-Germain borde la commune à l’est. Brossez le chien dehors, inspectez l’intérieur des cuisses, essuyez les pattes.' },
        { t: 'Un sas pour les achats d’occasion', x: 'Un fauteuil ou un tapis s’examine avant d’entrer dans le salon : coutures, dessous, plis. Demandez au vendeur s’il a des animaux.' },
        { t: 'Un couchage facile à laver', x: 'Mieux vaut deux housses simples en alternance qu’un grand panier impossible à passer en machine.' },
        { t: 'Une alerte tôt donnée', x: 'Deux piqûres à la cheville, un grain noir sur le plaid : ressortez la lampe. Repérées au début, les puces occupent encore peu de place.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Poissy (78300) : si vous n’avez qu’une heure devant vous',
      paras: [
        'Dix minutes pour capturer et photographier. Vingt pour ensacher le couchage de l’animal et lancer la machine. Vingt autres pour aspirer la chambre où l’on dort ce soir, sac jeté dehors. Les dernières pour nous écrire. Le reste de la liste peut glisser à demain. Devant un gonflement important ou une gêne respiratoire, l’urgence est médicale : composez le 15.',
        'Au **07 68 07 72 19**, par appel ou par WhatsApp, vous parlez à une équipe qui traite des puces toute l’année. L’exterminateur fixe avec vous le rendez-vous, vérifie la préparation et prend en charge l’**élimination** des foyers, pièce après pièce. À vous de garder ensuite le rythme de l’aspirateur.',
      ],
    },
    mairieNote: 'La mairie de Poissy n’a pas à traiter un logement privé. Contactez-la pour un animal errant ou une présence de rongeurs sur la voie publique ; pour un appartement ou une cave, adressez-vous le premier jour au bailleur ou au syndic.',
  },
}

export default fiche
