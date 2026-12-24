// Puces dans les Yvelines (78) : page département écrite le 24/12/2026. Fil conducteur : quatre calendriers d’occupation du logement (le bail des villes
// royales, les promenades de lisière, le grand ensemble habité sans pause, la résidence secondaire) et ce que chacun change au traitement.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et villes comparées), dossier maquettes/outils/derat-blocs/dossiers/yvelines.txt
// (forêts, Seine, jours de gel, départements limitrophes). L’Insee mesure des logements et des ménages, jamais des puces ni des animaux.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('78', 'Yvelines')
const COMMUNES = { label: 'Insee, dossiers complets des villes des Yvelines comparées ici : catégories et types de logements, emménagements, statut d’occupation (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_78 = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 259 communes des Yvelines', url: 'https://geo.api.gouv.fr/departements/78/communes?fields=nom,code,population' }
const WIKI_78 = wiki('Yvelines', 'forêts, cours de la Seine, jours de gel, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Qui était chez vous le mois dernier ? Une famille au complet, un ancien locataire, un chien de retour des bois, ou personne ? Dans les Yvelines, cette question en dit plus long sur les puces que l’adresse. Un logement toujours plein, un bail qui tourne et une maison du dimanche ne s’infestent pas au même rythme, et ne se traitent pas au même moment.',
  societe: {
    titre: 'Société de désinsectisation dans les Yvelines (78) : contre les puces, l’agenda du logement compte',
    paras: [
      'Les Yvelines rassemblent **259 communes**, 1 485 086 habitants et 678 260 logements, dont **58,2 %** d’appartements et 40,4 % de maisons (Insee, 2023). Derrière ces proportions se cachent des emplois du temps très différents. À Trappes, un appartement familial ne se vide jamais longtemps. À Versailles, les clés changent de mains. Près de Rambouillet, des volets restent fermés de novembre à avril. Notre **société de désinsectisation** commence par reconstituer cette chronologie.',
      'Pourquoi tant s’y attacher ? Parce qu’une puce achevée peut patienter dans son cocon jusqu’à ce que la chaleur et des pas lui signalent un repas. Une présence continue la fait sortir au fil de l’eau, une absence la retient, un retour la libère. Le même insecte produit donc une gêne diffuse dans un logement habité et une attaque soudaine dans une maison rouverte. Le **traitement** agit dans les deux cas, à condition que quelqu’un revienne ensuite marcher et aspirer.',
      'Nous venons de **Saint-Maurice**, dans le Val-de-Marne, sept jours sur sept, soirs et week-ends compris, avec des techniciens **Certibiocide**. Nous traitons les sols et les tissus ; l’animal relève de son vétérinaire. Si vos doutes portent sur un autre visiteur, ouvrez plutôt [punaises de lit dans les Yvelines](/punaises-de-lit/yvelines) ou [souris dans les Yvelines](/souris/yvelines). La liste de nos prestations locales est réunie sur la page [nuisibles dans le 78](/zones/yvelines).',
    ],
  },
  chiffres: [
    { valeur: '18 096', texte: 'résidences secondaires et logements occasionnels dans les Yvelines en 2023, contre 13 021 en 2012. Des adresses où une visite de contrôle remplace la surveillance quotidienne.', source: INSEE },
    { valeur: '14,0 % / 7,7 %', texte: 'des ménages installés depuis moins de deux ans : 14,0 % à Versailles, 7,7 % aux Mureaux. Là où l’on arrive, on hérite parfois ; là où l’on reste, on cherche plutôt un nouvel animal.', source: COMMUNES },
    { valeur: '40 022', texte: 'logements vacants dans le département. Sans occupant, rien ne pique, rien ne se plaint, et personne n’aspire : le silence ne prouve pas l’absence.', source: INSEE },
    { valeur: '12 mois', texte: 'c’est le temps qu’une puce formée peut passer dans son cocon lorsqu’il fait frais. Plus long qu’un hiver, qu’un chantier ou qu’une mise en vente.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces dans les Yvelines : sept secteurs et le rythme de vie que chacun évoque',
    intro: 'Un secteur n’a pas un seul calendrier, bien entendu : on trouve des studios loués à Mantes et des familles de cinq à Marly. Nous indiquons celui que les logements suggèrent le plus, avec la page de ville qui répond à la question correspondante.',
    zones: [
      {
        nom: 'Versailles, Viroflay, Le Chesnay-Rocquencourt, Vélizy : au rythme des baux',
        texte: 'À Versailles, **88,7 %** des logements sont des appartements et un ménage sur deux est locataire (50,8 %). Vélizy-Villacoublay partage ce mouvement, avec 14,0 % d’installations récentes. Le Chesnay-Rocquencourt accueille aussi des petits logements : 13,5 % des résidences principales n’ont qu’une pièce. Quand un occupant part en juin et qu’un autre arrive en septembre, les cocons passent l’été seuls. La page [puces à Versailles](/puces/versailles) s’intéresse à ce relais, et surtout aux planchers anciens dont les joints retiennent la poussière.',
        photo: photoVille('versailles', 'avenue-pelouses.jpg', 'Avenue très large encadrée de doubles rangées d’arbres et de pelouses, avec un trottoir pavé, à Versailles', 'L’**avenue de Paris** à Versailles, ses arbres et ses bandes d’herbe. On s’installe en ville avec ses meubles et son chat ; le logement, lui, a déjà une histoire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Paris_-_Versailles_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'Saint-Germain-en-Laye, Marly-le-Roi, Maisons-Laffitte, La Celle-Saint-Cloud : la sortie au bois',
        texte: 'La Seine entoure la forêt de Saint-Germain-en-Laye, et plusieurs communes voisines ont la leur à portée de laisse. Le calendrier est ici celui des promenades : tous les matins, plus longtemps le dimanche, davantage aux beaux jours. S’y ajoute celui des absences, car Saint-Germain compte **936** résidences secondaires ou logements occasionnels. Les deux se rencontrent sur la page [puces à Saint-Germain-en-Laye](/puces/saint-germain-en-laye). Si votre chien rentre chaque jour d’une allée forestière et que vous partez trois semaines en août, lisez-la avant de fermer.',
        photo: photoVille('saint-germain-en-laye', 'avenue-tilleuls.jpg', 'Avenue ombragée bordée de tilleuls taillés en rideau et d’une haie basse, à Saint-Germain-en-Laye', 'L’**avenue Pasteur** à Saint-Germain-en-Laye, entre haie et tilleuls. Le trajet du chien commence au portail, celui des puces finit près de son panier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Pasteur_-_Saint-Germain-en-Laye_(FR78)_-_2026-09-05_-_2.jpg'),
      },
      {
        nom: 'Sartrouville, Houilles, Chatou : le jardin chaque soir, le voisin aussi',
        texte: 'Dans la boucle, la maison tient une bonne place : **42,1 %** des logements à Houilles, 34,7 % à Sartrouville, 27,9 % à Chatou. On rentre du travail, on ouvre la porte du jardin, le chat sort ou celui d’à côté entre. Deux pages prennent le relais. [Puces à Sartrouville](/puces/sartrouville) reconstitue le trajet de l’insecte, de la haie jusqu’au canapé. [Puces à Houilles](/puces/houilles) aide à parler au voisin quand le même animal se partage entre deux salons, sans transformer une question d’hygiène en brouille.',
        photo: photoVille('houilles', 'alignement-platanes.jpg', 'Rue bordée de deux alignements de platanes taillés en rideau, entre pavillons et mur de clôture, à Houilles', 'La **rue Nouvelle** à Houilles, entre portails et longue clôture. Un mur arrête le regard, pas un chat du quartier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Nouvelle_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Poissy, Conflans-Sainte-Honorine, Achères, Carrières-sous-Poissy : habiter près du fleuve, à terre ou à bord',
        texte: 'Du confluent de l’Oise à Poissy, les logements vont du pavillon à la péniche. Conflans a plus de maisons que d’appartements (**52,1 %**) ; Poissy fait l’inverse, avec 82,4 % d’appartements. À bord, on vit toute l’année dans un volume réduit : c’est l’objet, entre autres, de la page [puces à Conflans-Sainte-Honorine](/puces/conflans-sainte-honorine). [Puces à Poissy](/puces/poissy) déroule les premières heures après la découverte : un programme utile à toute personne qui lit ces lignes en se grattant.',
        photo: photoVille('conflans-sainte-honorine', 'centre-historique.jpg', 'Le centre historique de Conflans-Sainte-Honorine vu de la Seine, péniches à quai, maisons étagées, tour Montjoie et clocher', '**Conflans-Sainte-Honorine** depuis la Seine : péniches, quai, maisons en gradins. À chaque niveau, un animal peut tenir lieu de passerelle.', 'Alexandrin', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Centre_historique_de_Conflans-Sainte-Honorine.Yvelines.France.jpg'),
      },
      {
        nom: 'Mantes-la-Jolie, Les Mureaux, Limay et l’aval : des foyers pleins du matin au soir',
        texte: 'Aux Mureaux, seuls **7,7 %** des ménages ont emménagé depuis moins de deux ans ; à Mantes-la-Jolie, 81,2 % des logements sont des appartements. Dans une famille où quelqu’un est toujours là, les puces trouvent un repas à toute heure, mais on les remarque aussi plus tôt. L’enjeu devient l’organisation. [Puces à Mantes-la-Jolie](/puces/mantes-la-jolie) part de la chambre d’enfant, des peluches et du tapis de jeu. [Puces aux Mureaux](/puces/les-mureaux) détaille la préparation d’un appartement avant le traitement, la sortie des occupants et le retour.',
        photo: photoVille('mantes-la-jolie', 'berges-2.jpg', 'Pointe de terre engazonnée entre deux bras de Seine, avec un banc et quelques arbres, à Mantes-la-Jolie', 'Les **berges de la Seine** à Mantes-la-Jolie. Une herbe tondue et exposée retient peu les jeunes puces ; la couverture de pique-nique mérite quand même d’être secouée sur place.', 'Tomtom24', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes_berges3.JPG'),
      },
      {
        nom: 'Trappes, Montigny, Guyancourt, Élancourt, Plaisir : la semaine de travail et le grand ensemble',
        texte: 'Autour de Saint-Quentin-en-Yvelines, une même journée relie logement, bureau et île de loisirs. **64,9 %** des ménages de Trappes sont locataires, 61,7 % à Guyancourt, 43,0 % à Montigny-le-Bretonneux. Les deux pages de ce secteur traitent des questions sans rapport avec la taille du salon : [puces à Trappes](/puces/trappes) montre comment prévenir un bailleur social et garder une trace, [puces à Montigny-le-Bretonneux](/puces/montigny-le-bretonneux) comment savoir si l’on est piqué chez soi ou sur son lieu de travail.',
        photo: photoVille('trappes', 'base-chemin.jpg', 'Sentier sablé entre une prairie et un talus herbu, avec des arbres au fond, sur l’île de loisirs de Saint-Quentin-en-Yvelines à Trappes', 'Un sentier de l’**île de loisirs de Saint-Quentin-en-Yvelines**, à Trappes. Après la promenade, le peigne d’abord, le canapé ensuite.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Base_r%C3%A9gionale_de_loisirs_de_Saint-Quentin-en-Yvelines_%C3%A0_Trappes_le_4_mai_2016_-_20.jpg'),
      },
      {
        nom: 'Rambouillet, vallée de Chevreuse, Houdan, Vexin : la maison que l’on rouvre',
        texte: 'Une bonne partie du département reste rurale (Wikipédia). On y rencontre des familles à l’année, des retraités, et des propriétaires qui n’arrivent que le vendredi soir. Rambouillet compte **412** résidences secondaires ou logements occasionnels, Versailles 2 074 : l’occupation par intermittence n’est donc pas réservée à la campagne. Dans un village, elle s’accompagne parfois d’une grange, d’un tas de bois et d’un chat du voisin qui a pris ses aises. Notez la date de votre dernier séjour, celle du ménage et l’endroit où dorment les bêtes.',
        photo: photoVille('maurepas', 'donjon-eglise.jpg', 'Le vieux village de Maurepas, son clocher et son donjon en ruine, derrière une prairie clôturée', 'Le **vieux village de Maurepas** derrière son pré. Une maison au calme laisse aux cocons ce qu’ils préfèrent : du temps et peu de dérangement.', 'Johann.d', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maurepas_78_Donjon_et_Eglise.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces dans les Yvelines : quatre signes, et ce qu’ils révèlent sur les semaines passées',
    intro: 'Un même indice n’a pas le même sens selon que le logement a été habité hier ou fermé depuis Noël. Pour chacun, posez-vous la question de la date.',
    items: [
      {
        nom: 'L’adulte : il répond à une présence',
        texte: 'Un point brun de **1 à 3 mm**, aplati comme une graine posée sur la tranche, qui disparaît d’un bond. Il en sort plusieurs en même temps dans une maison rouverte, parce que les pas les ont réveillés ensemble. Dans un appartement occupé, on les croise plutôt un par un, près du chat. Collez-en un sous un ruban adhésif transparent : la photo sera nette et la confusion avec un petit scarabée écartée.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat**, qui vit aussi sur les chiens. Une seule ne dit rien de la date ; dix d’un coup font penser à une pièce restée fermée.' },
      },
      {
        nom: 'La larve : elle prouve que la reproduction a lieu ici',
        texte: 'Pâle, mince, remuante, elle vit dans la poussière et se détourne du jour. Si vous en découvrez sous un tapis, l’infestation ne vient pas seulement d’une visite : des œufs ont été déposés, puis ont éclos sur place. Il a donc fallu un animal, présent assez longtemps. Dans un logement tout juste loué, cette découverte oriente vers la période précédente. Photographiez-la avant de nettoyer.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** isolée. Elle signale un endroit où un animal s’est reposé, hier ou quelques semaines plus tôt.' },
      },
      {
        nom: 'Le cocon : il conserve la date et la cache',
        texte: 'Une petite enveloppe couverte de grains de poussière, collée aux fibres ou logée au pied d’un mur. L’insecte y attend le bon moment. C’est le stade qui relie l’été d’un locataire à l’automne d’un autre, ou la Toussaint d’une famille à ses vacances de février. L’aspirateur en décroche une partie, les vibrations en ouvrent d’autres ; il faut donc plusieurs passages, étalés sur deux semaines.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** en bas d’un mur. Dans une résidence secondaire, inspectez cette ligne avant de défaire les bagages.' },
      },
      {
        nom: 'La piqûre : elle donne l’heure, pas le nom',
        texte: 'Plusieurs boutons rapprochés au-dessus du pied, qui démangent. Notez quand ils sont apparus : après la première nuit au village, un soir de semaine devant la télévision, au réveil ? La puce pique surtout près du sol, la punaise plutôt pendant le sommeil, mais il y a des exceptions. Le choix du traitement dépend de la réponse : regardez [les trois types de piqûres](/blog/piqures-punaise-puce-ou-moustique-difference) et demandez l’avis d’un pharmacien si la peau vous inquiète.',
        photo: { ...PH_PIQURES, legende: 'Des **boutons groupés** laissés par des puces. Inscrits sur un agenda, ils indiquent mieux le lieu que n’importe quel souvenir.' },
      },
    ],
  },
  local: {
    titre: 'Quatre calendriers d’occupation dans les Yvelines, quatre façons d’avoir des puces',
    paras: [
      '**Le calendrier du bail, dans les villes royales et leurs voisines.** Un départ, un état des lieux, deux semaines de peinture, une arrivée. Entre les deux, le sol n’a appartenu à personne. À Saint-Germain-en-Laye, **13,2 %** des ménages sont dans les murs depuis moins de deux ans, à Versailles 14,0 %. Le moment décisif est la remise des clés : quand les pièces sont nues, une inspection va vite et un traitement ne gêne personne. Trois jours plus tard, il faut soulever chaque carton. Si vous louez, regardez donc les plinthes avant de choisir la place du lit.',
      '**Le calendrier des sorties, près des forêts.** Les bois couvrent environ 30 % du territoire, ce qui place les Yvelines en tête des départements franciliens (Wikipédia). Un chien de lisière n’a pas de morte-saison. La protection de l’animal doit donc suivre l’année entière, selon les dates fixées par le vétérinaire, et pas seulement les vacances d’été. Dans la maison, rien n’est jamais complètement nouveau ni complètement fini : on entretient. Un couchage lavé chaque semaine et un coup de peigne au retour pèsent plus lourd qu’un grand nettoyage de printemps.',
      '**Le calendrier plein, dans les grands ensembles et les familles.** Personne ne quitte les lieux, ou si peu. Il y a toujours une chambre occupée, un sac au sol, un enfant qui fait la sieste. Les puces n’attendent pas, elles se succèdent. Ici, la difficulté consiste à libérer l’appartement pendant l’application et à préparer toutes les pièces à la fois. Choisissez un jour où chacun peut sortir, confiez les textiles à une seule personne et décidez à l’avance où ira le chat. L’avantage est réel : après le passage, les allées et venues font sortir les dernières.',
      '**Le calendrier à trous, dans les résidences secondaires.** Deux week-ends en mars, une semaine en mai, puis plus rien. Le cycle s’étire entre deux séjours, d’autant plus que les nuits sont fraîches : Wikipédia relève 88 jours de gel par an à Saint-Arnoult-en-Yvelines, contre 40 à Trappes. Le froid d’une maison fermée ralentit les puces sans les supprimer. Prévoyez le traitement au début d’un séjour assez long, pour marcher et aspirer ensuite, car le traitement a besoin de cette présence. Traitée la veille d’un départ, une maison garde ses cocons fermés jusqu’à la prochaine visite.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces dans les Yvelines (78) : quatre temps à inscrire dans votre agenda',
    etapes: [
      { t: 'La date de départ', x: 'Au téléphone (**07 68 07 72 19**) ou par WhatsApp, racontez les deux derniers mois : présences, absences, animaux, travaux, invités. Joignez une photo. Un appartement est traité **dès 120 € TTC** ; pour une maison ou un local professionnel, nous établissons un devis gratuit.' },
      { t: 'Le bon jour', x: 'Nous retenons un créneau pendant lequel les pièces peuvent être dégagées et les occupants sortir. En résidence secondaire, choisissez une date suivie de quelques jours sur place. En location, le meilleur moment se situe avant l’entrée des meubles.' },
      { t: 'La visite', x: 'Le technicien examine couchages, tapis, bas de murs, parquets et canapés, puis cave ou combles si des animaux y circulent. Il applique un insecticide professionnel avec régulateur de croissance et utilise la vapeur sèche sur certains textiles. Il vous dit quand rentrer.' },
      { t: 'La quinzaine utile', x: 'Vivez dans le logement et aspirez tous les jours, ou au moins un jour sur deux. Les puces encore enfermées sortent peu à peu et rencontrent les sols traités. Un second passage peut être prévu si besoin, après avoir regardé avec vous l’évolution.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces dans les Yvelines (78) : cinq cas types, lus sur un calendrier',
    cas: [
      { t: 'Cas type : l’appartement vide de juillet', x: 'À Versailles, un locataire et son chat rendent les clés fin juin. Le suivant arrive en septembre et se fait piquer en montant la bibliothèque. Deux mois sans mouvement, puis des pas et des cartons. Il écrit au bailleur le lendemain, joint ses photos, et le logement est traité avant que les tapis ne soient déroulés.' },
      { t: 'Cas type : le chien des allées de Marly', x: 'Il sort deux fois par jour depuis des années, et son antiparasitaire a pris un mois de retard. Des puces apparaissent sur son coussin, puis dans la chambre. Le vétérinaire reprend le suivi de l’animal, nous traitons les pièces concernées, et la date du prochain rappel est inscrite sur la porte du réfrigérateur.' },
      { t: 'Cas type : six personnes, quatre pièces', x: 'Aux Mureaux, impossible de tout préparer un soir d’école. La famille choisit un samedi, commence le linge le jeudi, vide les dessous de lit le vendredi. Une grand-mère accueille les enfants, prévenue de laisser leurs sacs dans l’entrée. L’appartement est traité d’un seul tenant, sans chambre oubliée.' },
      { t: 'Cas type : la maison de Houdan le vendredi soir', x: 'Le feu est allumé, tout le monde retire ses chaussures, et la soirée tourne court. Le chat du voisin dormait sous l’appentis et entrait par une chatière jamais condamnée. La famille ne rapporte pas les plaids en ville, ferme la chatière et réserve l’intervention pour le premier jour des vacances.' },
      { t: 'Cas type : la chambre qui sert une semaine sur deux', x: 'À Guyancourt, un père reçoit ses enfants et leur chaton une semaine sur deux. Les piqûres reviennent avec eux, puis se calment. L’explication tient dans les deux calendriers superposés : il faut faire voir le chaton, prévenir l’autre domicile et contrôler les deux logements avant de décider lequel traiter.' },
    ],
  },
  quiPaie: {
    titre: 'Bail récent, HLM, maison de famille : qui règle les puces dans les Yvelines ?',
    paras: [
      'La date de la première piqûre compte presque autant que le contrat. Le texte de référence est l’article 6 de la loi du 6 juillet 1989, qui demande au bailleur un logement décent, sans infestation d’espèces nuisibles ou parasites. Un locataire piqué dans les premiers jours, sans animal, a des arguments sérieux ; après deux ans et l’arrivée d’un chiot, la discussion change. Dans tous les cas, écrivez, datez, gardez une copie.',
      'Dans les Yvelines, **39,8 %** des ménages louent leur logement et 18,8 % occupent un logement HLM loué vide. Un organisme possède en principe ses propres circuits de signalement : utilisez-les, puis confirmez par courrier. L’**ADIL** peut relire votre situation. Dans l’immeuble, la cave ou le local à vélos dépendent du **syndic** ou du bailleur, et service-public.fr range la désinsectisation des parties communes parmi les charges récupérables.',
      'Une maison de famille pose une autre question : celle des décisions à plusieurs. Entre frères et sœurs propriétaires, mettez-vous d’accord sur la date, le budget et la personne qui aspirera après nous. Pour une résidence mise en location quelques semaines par an, conservez les dates de séjour des voyageurs et de leurs animaux. L’article [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie) complète ces repères.',
    ],
  },
  faq: [
    { q: 'Intervenez-vous dans tout le département des Yvelines contre les puces ?', a: 'Oui, dans l’ensemble des 259 communes, de Sartrouville à Rambouillet et de Vélizy au Vexin. Indiquez la commune, le type de logement et les jours où quelqu’un peut ouvrir. Nous travaillons aussi le soir et le week-end, ce qui convient aux maisons occupées seulement en fin de semaine.' },
    { q: 'Notre maison de campagne est infestée : faut-il venir exprès pour le rendez-vous ?', a: 'Quelqu’un doit ouvrir le jour du traitement, montrer les pièces et vous représenter pour les choix à faire. Ce peut être un proche ou un voisin de confiance, bien informé. Le mieux reste toutefois d’être là et d’y passer ensuite plusieurs jours, car vos pas et l’aspirateur aident le traitement à atteindre les puces qui sortent tard.' },
    { q: 'Combien de temps des puces peuvent-elles survivre dans une résidence fermée ?', a: 'Jusqu’à douze mois pour une puce déjà formée, restée dans son cocon au frais. Sans hôte, la reproduction s’arrête, mais cette réserve suffit à piquer lors du retour. Fermer la maison « pour les affamer » n’est donc pas une solution. L’article sur [le retour dans un logement vide](/blog/puces-retour-de-vacances-logement-vide) précise le mécanisme.' },
    { q: 'Avons-nous pu ramener des puces de la campagne dans notre appartement ?', a: 'Oui, par l’animal en premier lieu, plus rarement par un plaid ou un tapis roulé dans le coffre. Lavez à 60 °C ce qui revient, aspirez la voiture et contrôlez le panier. Marchez quelques soirs en chaussettes claires dans l’appartement. Si rien n’apparaît, un traitement des deux adresses est inutile.' },
    { q: 'La forêt de Rambouillet ou de Saint-Germain est-elle plus risquée en automne ?', a: 'La saison compte moins que les rencontres du chien. Un abri d’animal sauvage ou un congénère porteur se croisent en mars comme en octobre. La chaleur et l’humidité accélèrent le développement des puces, d’où une vigilance accrue de l’été au début de l’automne. La protection, elle, se poursuit toute l’année selon l’avis du vétérinaire.' },
    { q: 'Je visite un appartement à Versailles demain : que regarder pour les puces ?', a: 'Les bas de murs, les fentes du plancher, une moquette ancienne, les traces de griffes ou une chatière. Demandez depuis quand le logement est libre et si un animal y vivait. Portez des chaussettes claires et montantes. Une visite de dix minutes ne garantit rien, mais elle vous donne des questions à poser avant de signer.' },
    { q: 'Mon logement social à Trappes ou aux Mureaux a des puces : dois-je attendre une réponse ?', a: 'Signalez d’abord le problème, puis agissez sur ce qui dépend de vous : vétérinaire, lavage, aspirateur. Avant de commander une intervention à vos frais, demandez au bailleur ce qu’il prend en charge. La page [puces à Trappes](/puces/trappes) propose un ordre pour ces démarches et explique quelles preuves rassembler.' },
    { q: 'Faut-il éviter de traiter juste avant de partir en vacances ?', a: 'De préférence, oui. Un logement déserté retarde la sortie des dernières puces, et vous les retrouverez au retour. Fixez plutôt l’intervention au moins deux semaines avant le départ. Si ce n’est pas possible, dites-le lors de l’appel : nous verrons ensemble s’il vaut mieux programmer le traitement avant le départ ou au retour.' },
    { q: 'Comment traiter un appartement où il y a toujours quelqu’un ?', a: 'En organisant une sortie collective pendant l’application et le séchage. Prévoyez un sac par personne avec des vêtements propres, le goûter des enfants et les affaires de l’animal. Pour une personne qui se déplace difficilement, prévenez-nous à l’avance : la préparation et l’heure du rendez-vous seront discutées avec vous.' },
    { q: 'Notre chat suit la famille entre Chatou et la maison du week-end : que faire ?', a: 'Considérez les deux maisons comme un même foyer. La protection choisie par le vétérinaire accompagne l’animal partout ; vous lui gardez un couchage lavable dans chacune, et une caisse de transport propre. En cas de puces, comparez les dates des piqûres et des trajets. Elles indiquent en général où l’inspection doit commencer.' },
    { q: 'Une péniche habitée à Conflans se traite-t-elle comme un appartement ?', a: 'Le principe est identique, mais les conditions diffèrent : volumes étroits, planchers amovibles, proximité de l’eau. Nous intervenons dans les péniches habitées, sur devis. Précisez les matériaux, les trappes et les couchages des animaux. La page [Conflans-Sainte-Honorine](/puces/conflans-sainte-honorine) donne plusieurs conseils pour préparer un logement à bord.' },
    { q: 'Quel est le prix pour une maison occupée deux week-ends par mois ?', a: 'Il est fixé sur devis gratuit, comme pour toute maison. Le nombre de séjours n’entre pas dans le calcul ; les pièces concernées, les sols, les textiles et les annexes comptent davantage. Un appartement, qu’il soit principal ou secondaire, est traité dès 120 € TTC. Envoyez des photos prises lors de votre prochain passage.' },
    { q: 'Le gel d’une maison non chauffée tue-t-il les puces ?', a: 'N’y comptez pas. À l’intérieur, la température reste plus douce que dans le jardin, et les cocons profitent de l’abri des tapis et des plinthes. Le froid ralentit surtout le développement. Couper le chauffage pendant l’hiver revient à prolonger l’attente, pas à supprimer la source.' },
    { q: 'Mon voyageur de passage a laissé un avis en parlant de puces : comment réagir ?', a: 'Répondez calmement et bloquez le calendrier du meublé. Demandez une photo de l’insecte et la pièce concernée, puis vérifiez les séjours précédents, animaux compris. Ne renvoyez pas le linge en vrac à la blanchisserie : fermez les sacs et prévenez-la. Nous confirmons l’insecte avant de vous proposer une intervention.' },
    { q: 'Les puces peuvent-elles venir de souris installées pendant notre absence ?', a: 'Oui, des rongeurs peuvent en introduire, et une maison silencieuse leur convient. Cherchez des crottes dans les placards, des graines cachées, un nid dans un vieux textile. Dans ce cas, il faut s’occuper des deux problèmes. La page [dératisation dans les Yvelines](/deratisation/yvelines) explique comment se passe la partie rongeurs.' },
    { q: 'Peut-on laisser un appareil fumigène agir pendant que la maison est vide ?', a: 'Non, l’idée est tentante mais elle ne répond pas au problème. L’université du Kentucky ne recommande pas les fumigènes contre les puces. Et dans une maison vide, personne ne marche ni n’aspire : les puces retardataires attendent le séjour suivant. Un traitement professionnel, suivi de quelques jours de présence, a bien plus de sens.' },
    { q: 'Mon enfant a été piqué chez son autre parent : comment en parler ?', a: 'Avec des faits et sans reproche : les dates, les photos, la présence d’un animal dans chaque logement. Proposez que chacun vérifie ses tapis et que le chat ou le chien voie le vétérinaire. L’enfant change de maison avec un sac propre et fermé. Si les boutons s’étendent ou s’infectent, consultez un médecin.' },
    { q: 'Que risque un chien qui avale des puces en se mordillant ?', a: 'Il peut contracter un ténia, Dipylidium caninum, dont la puce sert d’intermédiaire. L’enfant n’est touché que rarement, lui aussi en avalant une puce. Parlez-en au vétérinaire, qui jugera s’il faut un vermifuge en plus de l’antiparasitaire. Le nettoyage du couchage et le traitement du logement réduisent les occasions.' },
    { q: 'Je gère plusieurs résidences entre Poissy et Mantes : comment suivre les signalements ?', a: 'Tenez un tableau simple : date, bâtiment, étage, animal présent, logement vacant à proximité. Cette dernière colonne est précieuse, car un appartement fermé peut révéler un ancien foyer. Transmettez-le-nous avec quelques photos. Nous établissons un devis gratuit et une attestation d’intervention peut vous être remise.' },
    { q: 'Au retour des vacances, dois-je laisser entrer le chien avant ou après moi ?', a: 'Après. Entrez seul, traversez les pièces en chaussettes montantes claires et passez l’aspirateur dans la chambre et le salon. Observez vos chevilles. S’il n’y a rien, ouvrez au reste de la famille. Si des puces sautent, gardez l’animal dans une pièce au sol dur et appelez-nous.' },
    { q: 'Quelle page consulter à la limite des Yvelines ?', a: 'Selon votre côté : [puces dans le Val-d’Oise](/puces/val-d-oise) au nord, [Hauts-de-Seine](/puces/hauts-de-seine) à l’est, [Essonne](/puces/essonne) au sud-est. Si vous avez un pied-à-terre dans la capitale, la page [puces à Paris](/puces/paris) classe les situations par type de logement.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_78, WIKI_78, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces dans les Yvelines (78) : l’essentiel, selon votre emploi du temps',
      points: [
        '**Vous emménagez** : inspectez les sols nus, écrivez au bailleur dès la première puce.',
        '**Vous vivez près d’un bois** : protection du chien toute l’année, avec le vétérinaire.',
        '**Vous êtes cinq ou six à la maison** : un jour de sortie commun, toutes les pièces prêtes.',
        '**Vous venez le week-end** : traitement au début d’un séjour, jamais la veille du départ.',
        '**Prix** : dès 120 € TTC en appartement, devis gratuit pour une maison.',
        '**Garantie** : un an, avec attestation sur demande.',
        '**Téléphone et WhatsApp** : 07 68 07 72 19, tous les jours.',
      ],
    },
    barometre: 'Les effectifs de logements vacants, secondaires ou loués proviennent de l’Insee, recensement de 2023. Ils décrivent la manière d’habiter le département et n’indiquent pas combien de foyers ont des puces : ce décompte n’existe pas dans les données que nous citons. Les durées de vie de l’insecte ont leurs propres sources, présentées en bas de page.',
    interventionNote: 'Pour comprendre pourquoi deux semaines de présence sont si utiles, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce). Les étapes générales, communes à toute l’Île-de-France, se trouvent sur notre page [désinsectisation des puces](/services/puces).',
    methodes: {
      titre: 'Se débarrasser des puces dans les Yvelines : cinq moyens, chacun à son heure',
      intro: 'Une bonne méthode appliquée au mauvais moment perd une part de son effet. Voici l’ordre que nous conseillons, puis la raison de cet ordre.',
      items: [
        { t: 'D’abord, le rendez-vous vétérinaire', x: 'Prenez-le le jour où vous nous appelez. Un animal soigné trop tard laisse retomber des œufs sur un sol propre ; soigné en même temps, il cesse d’alimenter le foyer.' },
        { t: 'Ensuite, le linge', x: 'Il se lave à 60 °C dans les jours qui précèdent, puis attend en sac fermé. Rien ne sert de le remettre en place avant l’application.' },
        { t: 'La veille, l’aspirateur', x: 'Sur une moquette, il emporte environ 90 % des œufs, mais seulement 15 à 27 % des larves. Il prépare le terrain, sans prétendre le vider.' },
        { t: 'Le jour venu, l’insecticide et la vapeur', x: 'Le technicien traite sols et textiles avec un produit professionnel et un régulateur de croissance, puis réserve la vapeur sèche aux tissus qui la supportent.' },
        { t: 'Après, la présence', x: 'Marcher, vivre, aspirer : ces gestes banals réveillent les cocons pendant que les surfaces sont traitées. Une maison déserte n’offre pas cet avantage.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation face aux puces des Yvelines : six points concrets',
      items: [
        { t: 'Une chronologie avant un produit', x: 'Présences, absences, animaux, travaux : quelques dates suffisent à écarter de mauvaises pistes.' },
        { t: 'Une venue le samedi ou le dimanche', x: 'Les propriétaires d’une maison de week-end n’ont pas à poser un jour de congé pour nous ouvrir.' },
        { t: 'Des applicateurs titulaires du Certibiocide', x: 'Ils emploient des produits professionnels et vous donnent les précautions à suivre, animaux et enfants compris.' },
        { t: 'Un devis gratuit et lisible', x: 'Il se prépare sur photos et décrit les pièces concernées. Vous décidez à tête reposée.' },
        { t: 'Un papier pour votre dossier', x: 'L’attestation d’intervention peut être transmise au bailleur, au syndic ou à un futur locataire.' },
        { t: 'Un stationnement sans logo', x: 'Sur demande, le véhicule est banalisé, dans une résidence comme dans une rue de village.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue dans les Yvelines : tenir un petit journal, éviter les faux départs',
      faire: [
        'Écrire les **dates des séjours, des absences et des piqûres** sur une même feuille.',
        'Garder le logement **chauffé et habité** jusqu’au rendez-vous, si votre santé le permet.',
        'Mettre les **textiles de l’animal** dans un sac fermé, puis les laver à 60 °C.',
        'Prévenir la **personne qui garde les clés** ou qui vient faire le ménage.',
        'Dégager les **bas de murs** d’une largeur de main dans chaque pièce occupée.',
      ],
      eviter: [
        'Partir **quinze jours** en pensant que les puces mourront de faim.',
        'Rapporter en ville les **plaids de la maison de campagne**.',
        'Repeindre ou poncer **sans aspirer** la poussière des plinthes.',
        'Compter sur un **répulsif ou un aérosol du commerce** pour gagner un mois.',
        'Prêter le logement à des **amis** avant la fin du traitement.',
      ],
      note: 'Aucun animal, aucun voyage, et des puces malgré tout ? Passez en revue les autres origines avec notre article [puces sans chien ni chat](/blog/puces-maison-sans-animal).',
    },
    tarifsIntro: 'Dans les Yvelines, un appartement est traité contre les puces à partir de 120 € TTC, de Houilles à Montigny-le-Bretonneux. Une maison, qu’elle serve toute l’année ou six semaines par an, est chiffrée sur devis gratuit. Donnez-nous les dates possibles en plus des photos, pour préparer une intervention utile.',
    garantie: {
      titre: 'Un an de garantie contre les puces dans les Yvelines : que vérifier à chaque retour ?',
      paras: [
        'La garantie dure **un an**, soit à peu près quatre saisons de vie dans le logement. Profitez des moments charnières pour contrôler : première nuit au village, rentrée, départ d’un invité avec son chien, fin d’un chantier. Un tour en chaussettes blanches prend cinq minutes. Durant les deux semaines qui suivent le traitement, l’apparition de quelques adultes reste normale, surtout dans les pièces peu utilisées.',
        'Au-delà de quatre semaines, si vous en voyez encore, appelez-nous et relisez votre feuille de dates. Le logement est-il resté vide ? L’animal a-t-il séjourné ailleurs ? A-t-on rapporté un tapis ? Avec ces réponses, nous distinguons des naissances tardives d’une nouvelle entrée, et nous décidons avec vous de ce qu’il convient de reprendre.',
      ],
    },
    pros: {
      titre: 'Hôtels, résidences, bureaux et foyers des Yvelines : agir entre deux occupations',
      intro: 'Pour un professionnel aussi, tout est affaire de créneau : une chambre libre, un bureau fermé, une salle vide entre deux services.',
      items: [
        { t: 'Hôtels', x: 'Les Yvelines comptent **123 hôtels** et 7 637 chambres (Insee, 1er janvier 2026), dont 17 hôtels à Versailles. Retirez la chambre de la vente, gardez-y le linge et relevez les séjours récents avec animal.' },
        { t: 'Syndics et bailleurs', x: 'Un logement repris après plusieurs mois mérite un contrôle avant la remise des clés. Profitez-en pour regarder la cave et les accès utilisés par les chats ou les rongeurs.' },
        { t: 'Bureaux, commerces et restaurants', x: 'L’intervention peut se dérouler un soir ou un week-end. Signalez les bureaux moquettés, le fauteuil de l’accueil et les chiens qui accompagnent leurs maîtres.' },
        { t: 'Foyers et Ehpad', x: 'La chambre d’un résident est occupée presque en permanence. Pour que le traitement soit possible, prévoyez avec l’équipe un temps d’activité à l’extérieur de la pièce, un relais pour l’animal et des vêtements de rechange.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les puces dans les Yvelines : cinq rendez-vous à noter dans l’année',
      items: [
        { t: 'En janvier, le carnet du vétérinaire', x: 'Reportez les dates de protection de chaque animal sur l’agenda familial. Une échéance visible est rarement oubliée.' },
        { t: 'Au printemps, la maison rouverte', x: 'Aérez, aspirez, puis seulement après, sortez les couvertures. Vérifiez qu’aucun chat n’a passé l’hiver sous l’appentis.' },
        { t: 'Avant l’été, le grand départ', x: 'Lavez le couchage de l’animal, passez l’aspirateur dans chaque pièce et jetez le sac. Un logement propre à la fermeture réserve moins de surprises.' },
        { t: 'En septembre, le nouveau logement', x: 'Étudiant ou jeune actif, inspectez le meublé avant de poser votre sac. Demandez au bailleur si un animal y vivait.' },
        { t: 'En novembre, les bois et les rongeurs', x: 'Contrôlez garage, cellier et tas de bûches. Un nid de souris délogé tôt évite un second problème au coin du feu.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces dans les Yvelines (78) : quand le calendrier ne laisse plus le choix',
      paras: [
        'Des locataires attendus lundi, un nouveau-né qui rentre de la maternité, toute une famille piquée dès l’arrivée à la campagne : ces **urgences** méritent un appel, pas une nuit de recherches. Au **07 68 07 72 19**, annoncez d’abord la date qui vous presse, puis la commune et le type de logement. Une forte réaction, de la fièvre ou une gêne pour respirer relèvent d’un médecin sans attendre.',
        'L’exterminateur vous aidera à distinguer ce qui doit être fait ce soir de ce qui peut patienter. Ce soir : sortir l’animal des chambres, fermer les sacs de linge, porter des chaussettes hautes. Demain : le vétérinaire et le bailleur. L’**urgence** ne justifie ni un départ précipité ni un canapé jeté sur le trottoir, où quelqu’un pourrait le récupérer avec ses occupants.',
      ],
    },
    mairieNote: 'Les mairies des Yvelines ne désinsectisent pas les logements privés, qu’ils soient habités ou fermés une partie de l’année. Vous pouvez leur signaler un chat sans maître ou un dépôt de meubles sur la voie publique. Pour votre intérieur, voyez le bailleur ou le syndic selon le lieu touché, puis demandez-nous un devis.',
  },
}

export default fiche
