// Puces à Meaux, refonte du 24/12/2026. Angle : le calendrier d’une infestation, jour par jour puis semaine par semaine.
// Faits sur la ville : geo.api.gouv.fr (77284), Insee RP 2023 (types de logements, vacance, ancienneté d’emménagement, hôtels) et article
// Wikipédia (boucle de la Marne autour du Marché, canal de l’Ourcq, quartiers, plage, port de plaisance, GR1, ligne P, climat, limitrophes).
// Calculs : 38,1 % = (3 094 + 6 114) / 24 175 ménages installés depuis moins de cinq ans ; 174 jours = près de 25 semaines ;
// 25 œufs × 7 jours = 175 œufs. Repères biologiques : cycle de 12 à 174 jours, émergences deux semaines, seuil de 4 semaines, cocon 12 mois.
// Écartés : hôpital, parts anciennes de logements sociaux, démolitions, projets d’aménagement, superlatifs sur la baignade, caves non sourcées.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77284', 'Meaux')
const WIKI_VILLE = wiki('Meaux', 'boucle de la Marne, canal de l’Ourcq, quartiers, port de plaisance et plage, climat, ligne P, communes limitrophes')
const INSEE_MEAUX = { label: 'Insee, dossier complet, Meaux (77284) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77284' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Lundi, une piqûre à la cheville. Jeudi, quatre. Deux semaines plus tard, toute la famille se gratte. Une infestation de puces suit un calendrier, et chaque date dit quelque chose : depuis quand elles sont là, combien de pièces elles occupent, ce qu’il faut faire maintenant. À Meaux, nous commençons par remonter ce fil avant de choisir le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Meaux (77100) : dater l’infestation de puces avant de la traiter',
    paras: [
      'La première question que nous posons n’est pas « combien ? » mais « depuis quand ? ». Des puces remarquées hier et des puces installées depuis la fin de l’été ne se traitent pas dans le même périmètre. Dans le premier cas, le foyer tient parfois autour d’un coussin. Dans le second, les œufs ont roulé partout où l’animal est passé. Notre **société de désinsectisation** reconstitue donc les semaines écoulées avec vous : arrivée d’un chaton, valises posées, clés remises, meuble monté du trottoir.',
      'Cette chronologie a du sens dans une ville où l’on change d’adresse. Meaux réunit **56 905 habitants** (Insee) et **38,1 % des ménages** y occupent leur logement depuis moins de cinq ans. À chaque départ, un appartement se vide ; à chaque arrivée, quelqu’un marche sur une moquette dont il ignore l’histoire. Or la puce sait attendre, bien plus longtemps qu’un délai de préavis.',
      'Nos techniciens **Certibiocide** viennent de Saint-Maurice, tous les jours de la semaine, y compris en soirée. Si l’enquête mène à un rongeur plutôt qu’à un chat, le dossier passe par les [souris à Meaux](/souris/meaux) ou par la [dératisation à Meaux](/deratisation/meaux). Et si les boutons apparaissent sur les bras au réveil, sans rien aux chevilles, regardez d’abord du côté des [punaises de lit à Meaux](/punaises-de-lit/meaux).',
    ],
  },
  chiffres: [
    { valeur: '12 à 174 jours', texte: 'pour boucler un cycle complet, de l’œuf à l’adulte, selon la chaleur et l’humidité. C’est l’écart qui rend une infestation si difficile à dater à l’œil.', source: WIKI_FELIS },
    { valeur: '38,1 %', texte: 'des ménages meldois ont emménagé depuis moins de cinq ans (Insee, 2023). Ce chiffre mesure des déménagements, pas des puces, mais il rappelle combien de logements changent de mains.', source: INSEE_MEAUX },
    { valeur: '1 793', texte: 'logements étaient vacants à Meaux en 2023, sur 26 235. Dans une pièce vide où un animal a vécu, l’éclosion peut être reportée jusqu’à l’arrivée d’un habitant.', source: INSEE_MEAUX },
    { valeur: '4 semaines', texte: 'après un traitement, c’est le repère de l’université du Kentucky : quelques puces avant cette date sont normales, au-delà il faut envisager de recommencer.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Meaux : cinq secteurs, cinq dates où tout commence',
    intro: 'Une infestation a toujours un premier jour. Selon l’endroit où l’on habite, il ne tombe pas au même moment de l’année ni de la vie du logement. Voici, du parvis de la gare aux quais de la Grande-Île, les débuts que nous cherchons à situer quand un Meldois nous appelle.',
    zones: [
      {
        nom: 'La gare : le jour des clés',
        texte: 'Avec la **ligne P**, Paris-Est se rejoint sans changement, et la gare routière dessert les communes voisines (Wikipédia). On s’installe ici pour travailler ailleurs, on repart quand le travail bouge. Le jour des clés est donc notre première hypothèse dans le quartier. Si les boutons arrivent dans la semaine qui suit les cartons, sans animal chez vous, le précédent occupant devient la piste sérieuse : ses puces ont patienté, vos pas les ont réveillées.',
        photo: photoVille('meaux', 'gare.jpg', 'La façade claire de la gare de Meaux, son horloge et les arrêts de bus devant l’entrée', 'La **gare de Meaux** et ses arrêts de bus : on arrive avec ses cartons, et parfois les puces du locataire précédent attendent déjà.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meaux_(77),_gare_SNCF_de_1890_03.jpg'),
      },
      {
        nom: 'Le centre ancien : le mois où l’on ouvre les fenêtres',
        texte: 'Mairie, cathédrale, palais épiscopal, rues piétonnes : le cœur de Meaux concentre commerces et bâti d’autrefois. Dans un appartement ancien, un parquet aux joints ouverts change le calendrier. La poussière s’y tasse, les larves y descendent, et une présence discrète en février peut n’être comprise qu’aux premières chaleurs, quand le développement s’accélère. Nous passons la lampe dans les rainures avant de regarder les tapis.',
        photo: photoVille('meaux', 'hotel-de-ville-facade.jpg', 'La façade à colonnes de l’hôtel de ville de Meaux, avec son horloge et son campanile', 'L’**hôtel de ville**, au cœur du centre ancien : derrière les façades du quartier, ce sont les joints du parquet que nous regardons en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Meaux_%28FR77%29_-_2024-07-20_-_1.jpg'),
      },
      {
        nom: 'Le Marché : le dimanche où l’on rapporte un fauteuil',
        texte: 'La Marne enferme le quartier dans une boucle ; un marché couvert lui a donné son nom. Le début type, ici comme ailleurs, tient en une phrase : on a craqué pour un fauteuil d’occasion. S’il vient d’un foyer où vivait un chat, son assise peut contenir des œufs et des cocons. Notez la date d’entrée de l’objet : quand les premières piqûres se concentrent autour de lui, l’enquête est à moitié faite.',
        photo: photoVille('meaux', 'pont-marche-arches.jpg', 'Les arches basses du pont du Marché sur la Marne à Meaux, sous un ciel bleu', 'Le **pont du Marché** enjambe la boucle de la Marne : un meuble d’occasion rapporté chez soi se vérifie avant de passer la porte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_March%C3%A9_-_Meaux_%28FR77%29_-_2024-07-20_-_1.jpg'),
      },
      {
        nom: 'Beauval, Dunant et l’Ourcq : la semaine où les voisins en parlent',
        texte: '**Beauval** est le quartier le plus peuplé de la ville, composé surtout d’appartements ; à Dunant, d’autres logements collectifs côtoient le parc du Pâtis (Wikipédia). Dans un immeuble, la date qui compte est celle du deuxième foyer touché. Une famille piquée, c’est une affaire privée. Deux paliers piqués le même mois sans animal commun, c’est le signe qu’il faut regarder les locaux partagés. Le chemin du canal, lui, reste une promenade : on y brosse son chien au retour, voilà tout.',
        photo: photoVille('meaux', 'canal-ourcq-gare.jpg', 'Le canal de l’Ourcq à Meaux, son chemin de halage et sa rangée de grands arbres', 'Le **canal de l’Ourcq** et ses talus ombragés : après la balade, un coup de brosse au chien permet de repérer une puce avant qu’elle n’entre.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_pr%C3%A8s_de_la_gare_de_Meaux.jpg'),
      },
      {
        nom: 'La Grande-Île : la rentrée de septembre',
        texte: 'Le secteur Grande-Île-Luxembourg accueille la médiathèque et un IUT. Un logement d’étudiant connaît un rythme à lui : occupé dix mois, silencieux l’été, repris à la rentrée par quelqu’un d’autre. Si le partant avait un chat, la pièce peut sembler nette en août et piquer en septembre. Le nouvel arrivant n’a rien apporté. Il a simplement rallumé la minuterie.',
        photo: photoVille('meaux', 'grande-ile.jpg', 'La Marne vue depuis le quai de la Grande-Île à Meaux, avec un pont et des façades claires sur l’autre rive', 'La **Marne depuis la Grande-Île** : dans un logement repris à la rentrée, l’été sans occupant a pu laisser des cocons en attente.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marne_vue_depuis_quai_Grande_%C3%8Ele_Meaux_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces à Meaux : quatre indices, quatre moments de l’invasion',
    intro: 'Chacun de ces indices apparaît à une étape différente. Les boutons préviennent, l’adulte confirme, la larve et le cocon expliquent pourquoi cela recommence. Photographiez ce que vous trouvez : l’image, envoyée sur WhatsApp, permet de nommer l’insecte et de chiffrer le traitement.',
    items: [
      {
        nom: 'Dès le premier jour : l’adulte qui saute',
        texte: 'Brun sombre, **1 à 3 mm**, le corps plat comme s’il avait été pincé entre deux doigts, aucune aile : voilà l’insecte que l’on aperçoit. Il disparaît d’un bond, jusqu’à **33 cm** en longueur. Neuf fois sur dix et davantage, les puces relevées sur un chien ou un chat sont des **puces du chat**. Ne vous fiez pas au nombre d’adultes visibles : ils pèsent 5 % d’une population, le reste grandit hors de vue.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : à Meaux comme partout, c’est l’étape visible du calendrier, donc la plus petite partie du problème.' },
      },
      {
        nom: 'Dans l’ombre des jours suivants : la larve',
        texte: 'Un fil blanchâtre qui se tortille, sans pattes, à peine perceptible sur une housse foncée. La larve ne pique personne. Elle reste au sol et mange ce qu’elle trouve dans la poussière. Elle compte pour **35 %** de l’effectif, et l’aspirateur ne l’arrache qu’en partie : entre **15 et 27 %** des larves d’une moquette seulement. D’où l’intérêt d’un traitement qui interrompt sa croissance au lieu de la chasser une par une.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : elle travaille en silence dans la moquette, pendant que l’on croit l’invasion terminée.' },
      },
      {
        nom: 'La pause du calendrier : le cocon',
        texte: 'C’est l’étape qui fausse toutes les dates. La larve s’enferme dans une coque de soie où s’agglutinent sable et poussière. Le long d’une plinthe, on jurerait des miettes. L’adulte y est prêt, mais rien ne le presse : au frais, il peut rester enfermé jusqu’à **12 mois**, indique l’université de Californie. Un logement calme pendant un trimestre n’est donc pas forcément un logement débarrassé.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** au pied d’une plinthe : l’étape où le temps s’arrête, dans un appartement meldois resté vide par exemple.' },
      },
      {
        nom: 'Le signal d’alarme : les piqûres basses',
        texte: 'Des points rouges rapprochés, sur la cheville et le bas du mollet : la hauteur d’un saut, **18 cm** environ, dessine la frontière. Tenez un petit relevé : date, pièce, nombre de boutons. En une semaine, il montre dans quelle pièce la pression monte. Pour distinguer ces marques de celles d’un moustique ou d’une punaise, voyez [notre comparatif de piqûres](/blog/piqures-punaise-puce-ou-moustique-difference). Une réaction importante se montre à un médecin ou à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées : noter leur date et la pièce où elles arrivent aide à situer le foyer.' },
      },
    ],
  },
  local: {
    titre: 'Puces à Meaux : le calendrier d’une infestation, du premier soir au sixième mois',
    paras: [
      '**Jours 1 à 3, l’arrivée.** Une puce monte sur le chat pendant une sortie, ou quitte un cocon oublié. Elle se nourrit, s’accouple, puis la femelle pond environ **25 œufs par jour**. Rien ne se voit encore. Lisses, les œufs glissent du pelage et tombent là où l’animal dort, saute, se secoue. C’est le meilleur moment pour agir et le plus rarement saisi, car une seule piqûre passe pour un moustique, surtout dans une ville traversée par une rivière et des canaux.',
      '**Jours 4 à 14, l’accumulation.** Faites le compte : une seule femelle dépasse en théorie les **170 œufs** au bout d’une semaine. Des larves apparaissent dans les tapis. Au plus rapide, dans une pièce chaude et assez humide, un cycle s’achève en **12 jours** : la deuxième semaine peut donc voir naître les premières puces « du logement », qui n’ont jamais connu le pelage d’origine. C’est là que la famille commence à comparer ses chevilles au petit déjeuner.',
      '**Semaines 3 à 8, l’installation.** Les générations se chevauchent. À tout instant, on trouve en moyenne une moitié d’œufs, un gros tiers de larves, un dixième de cocons et quelques adultes. Le canapé, puis la chambre, puis le couloir sont gagnés au rythme des allées et venues de l’animal. Dans un trois-pièces, la catégorie la plus répandue à Meaux avec 7 446 résidences principales (Insee, 2023), tout se touche : on ne peut plus raisonner par pièce isolée.',
      '**Du troisième au sixième mois, le trompe-l’œil.** Les nuits fraîchissent, les fenêtres se ferment, les piqûres s’espacent. On croit avoir gagné. Mais dans des conditions défavorables, le cycle s’étire jusqu’à **174 jours**, presque vingt-cinq semaines. Wikipédia rattache Meaux à une région climatique au « hiver froid » : cela freine les puces du jardin, pas celles d’un salon chauffé. Une accalmie n’est pas une fin. Pour suivre chaque étape en détail, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Meaux (77100) : quatre rendez-vous sur l’agenda',
    etapes: [
      { t: 'Avant : reconstituer les dates', x: 'Par téléphone ou par message, nous dressons ensemble la chronologie : date des premières marques, arrivée d’un animal, vacances, travaux, achat d’un tapis. Une photo aide à confirmer l’insecte. Vous recevez le prix avant tout déplacement : **dès 120 € TTC** pour un appartement, sur devis gratuit pour une maison ou un local. Le détail se trouve sur la page [tarif anti-puces](/tarifs/puces).' },
      { t: 'La veille : libérer le terrain', x: 'Aspirez partout, y compris sous les matelas et au fond des placards bas, puis sortez le sac de l’immeuble. Lavez le couchage de l’animal à 60 °C. Ces deux gestes retirent une bonne part des œufs et ouvrent la voie au produit. De son côté, le vétérinaire s’occupe du chien ou du chat, idéalement dans la même semaine : nous ne traitons pas les animaux.' },
      { t: 'Le jour J : inspecter puis traiter', x: 'Le technicien vérifie d’abord la chronologie sur place : coussin, plinthes, rainures, dessous des meubles. Ensuite, il applique un **insecticide professionnel associé à un régulateur de croissance** sur les sols et les textiles concernés. L’un frappe les adultes, l’autre empêche les jeunes d’arriver à maturité. La **vapeur sèche** complète le travail sur les coussins et les assises.' },
      { t: 'Les deux semaines d’après : aspirer sans laver', x: 'Des adultes sortent encore de leurs coques pendant une quinzaine de jours. Aspirez quotidiennement, à défaut un jour sur deux, et laissez le seau de côté pour ne pas décoller le produit. Notez les puces aperçues : leur nombre doit baisser. Si ce n’est pas le cas passé quatre semaines, la **garantie 1 an** permet de reprendre le dossier.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Meaux (77100) : cinq situations types, lues sur un calendrier',
    cas: [
      { t: 'Jour 6 : les cartons ne sont pas encore ouverts', x: 'Exemple type d’un deux-pièces proche de la gare, sans chien ni chat. Six jours après l’installation, les chevilles sont marquées. Personne n’a eu le temps d’importer quoi que ce soit. Le logement est à examiner en entier, moquette et placards compris, et le bailleur doit être averti par un écrit daté, photos jointes.' },
      { t: 'Jour 15 : le chaton adopté a de la compagnie', x: 'Imaginons un petit chat arrivé au début du mois. Deux semaines passent, puis il se gratte et les enfants aussi. L’infestation est jeune : le vétérinaire prend l’animal en charge, le traitement du logement suit les endroits où il dort et joue. Plus on intervient tôt, plus la zone reste lisible.' },
      { t: 'Semaine 5 : « nous avions pourtant tout nettoyé »', x: 'Cas type : lessives, aspirateur, puis dix jours de calme avant une nouvelle vague. Le ménage a retiré des œufs, mais les cocons collés au sol et les larves enfouies dans la trame sont restés. L’exterminateur ne repart pas de zéro : il profite du nettoyage déjà fait et y ajoute le traitement des sols.' },
      { t: 'Semaine 9 : la voisine du dessous en a aussi', x: 'Dans un immeuble, deux foyers sans lien se font piquer. L’hypothèse d’un local commun (cave, réduit à vélos, gaine) mérite une vérification. Nous examinons votre logement, vous alertez le gestionnaire par écrit, et la recherche de rongeurs se fait si des indices apparaissent.' },
      { t: 'Le 28 août : retour de vacances', x: 'Situation type d’une maison fermée un mois. Le salon s’anime dès le premier soir, parce que votre retour a donné le signal. Inutile d’accuser la valise. Traitez les pièces où l’animal vivait avant le départ, et lisez [puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide) pour comprendre ce réveil groupé.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, propriétaire ou syndic à Meaux : la date d’apparition des puces change tout',
    paras: [
      'À Meaux, **61,1 % des ménages** sont locataires (Insee, 2023). Pour eux, la chronologie n’est pas qu’une curiosité. La loi du 6 juillet 1989, à son article 6, impose au bailleur de remettre un logement décent, indemne d’espèces nuisibles et de parasites. Des puces constatées tout au début du bail, dans un foyer sans animal, orientent donc en principe vers le **propriétaire**.',
      'Si elles surviennent bien plus tard, dans la foulée de l’adoption d’un chien, l’explication penche vers l’**occupant**. Entre les deux, il existe une zone grise que seule la preuve éclaire : état des lieux, dates des photos, messages échangés, constat sur l’origine. Quand le foyer se situe dans des parties communes, le **syndic** ou le bailleur de l’immeuble fait intervenir ; la désinsectisation de ces espaces figure parmi les charges récupérables.',
      'Écrivez tôt, même si vous n’êtes pas sûr de la cause : un courrier daté du huitième jour vaut mieux qu’un long récit au troisième mois. En cas de désaccord, l’ADIL renseigne gratuitement et un conciliateur de justice peut être saisi. Nous vous remettons une attestation d’intervention à joindre au dossier. Pour approfondir : [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Depuis combien de temps ai-je des puces dans mon logement de Meaux ?', a: 'La date des premières piqûres donne un minimum, pas un début exact. Un cycle dure de 12 à 174 jours : des adultes dans plusieurs pièces laissent supposer au moins une génération née sur place. Nous recoupons avec vos dates de déménagement, d’adoption ou de vacances.' },
    { q: 'Quel est le prix d’un traitement anti-puces à Meaux ?', a: 'Il commence à **120 € TTC** pour un appartement. Une maison, un commerce ou un immeuble fait l’objet d’un devis gratuit, établi avant de prendre rendez-vous. Voyez aussi [les tarifs du traitement des puces](/tarifs/puces).' },
    { q: 'J’ai repris un logement près de l’IUT à la rentrée et je suis piqué : que faire cette semaine ?', a: 'Photographiez les marques, capturez une puce sur du ruban adhésif et prévenez le bailleur par écrit sans attendre. Aspirez chaque jour en jetant le sac dehors. Ensuite, faites traiter tout le logement : dans une petite surface, aucune pièce n’est vraiment à l’écart.' },
    { q: 'Mon immeuble de Beauval est grand : les puces passent-elles d’un étage à l’autre ?', a: 'Pas par les murs, comme le ferait un cafard. Elles voyagent sur un animal, un textile ou un rongeur. Si plusieurs paliers sont piqués, cherchez ce qu’ils partagent : cave, local, chat qui circule. Prévenez le gestionnaire avec la liste des dates.' },
    { q: 'Pavillon aux Hauts de Chantereine : le jardin peut-il relancer les puces chaque printemps ?', a: 'Oui, si des chats errants ou de petits mammifères y dorment à l’ombre. Une pelouse en plein soleil les dessèche, un dessous d’abri humide les conserve. Nettoyez ces recoins au début du printemps, et demandez au vétérinaire une protection suivie pour votre animal.' },
    { q: 'Mon chien se promène au parc du Pâtis : faut-il changer de parcours ?', a: 'Non : une promenade n’est pas une infestation, et l’herbe au soleil convient mal aux jeunes puces. Brossez le chien en rentrant, surveillez son cou et la base de sa queue, puis parlez au vétérinaire d’une protection adaptée à ses sorties.' },
    { q: 'Péniche habitée au port de Meaux : une désinsectisation est-elle possible à bord ?', a: 'Oui, nous intervenons dans les péniches habitées. Signalez la nature des sols, la ventilation et les couchages de l’animal. Le prix se fait sur devis, et l’attention se porte sur les planchers, les coffres et les banquettes, où la poussière s’accumule.' },
    { q: 'Les travaux dans un appartement ancien du centre peuvent-ils réveiller des puces ?', a: 'C’est possible si le logement a abrité un animal puis est resté fermé. Bruit, pas et chaleur signalent une présence, et des adultes quittent leur cocon. Avant de poser un nouveau revêtement, faites vérifier l’ancien : un plancher recouvert trop vite garde ses occupants.' },
    { q: 'Faut-il attendre la fin de l’hiver pour faire traiter ?', a: 'Non. Dans un logement chauffé, les puces continuent de se développer en janvier. Attendre leur laisse plusieurs semaines de ponte supplémentaires. Le seul bon calendrier est celui de votre disponibilité et de celle du vétérinaire.' },
    { q: 'À quel moment de la journée les puces piquent-elles le plus ?', a: 'Il n’existe pas d’heure sûre. On les remarque surtout quand on s’assoit pieds nus au salon ou quand on se lève, parce que l’on traverse leur zone. Tenir un relevé de quelques soirs est plus utile que de guetter une heure précise.' },
    { q: 'Combien d’œufs une puce laisse-t-elle dans une vie ?', a: 'Entre **1 000 et 2 000** pour une puce du chat, à raison d’environ 25 par jour. C’est pourquoi une semaine d’hésitation compte. Une moquette aspirée avec soin perd près de 90 % de ses œufs, mais les larves et les cocons résistent, d’où le recours à un traitement professionnel.' },
    { q: 'Je ne vois plus rien depuis quinze jours, est-ce terminé ?', a: 'Pas toujours. Si aucun traitement n’a eu lieu, une pause peut correspondre au stade du cocon. Portez des chaussettes blanches et marchez dix minutes sur les tapis : des points noirs qui s’y accrochent répondent mieux que l’absence de boutons.' },
    { q: 'Un fumigène acheté pour le week-end peut-il régler l’affaire ?', a: 'Nous vous le déconseillons. L’université du Kentucky ne recommande pas ces appareils contre les puces : le nuage retombe sur les surfaces visibles, sans atteindre ce qui se trouve sous les meubles et dans la trame. Vous perdriez surtout du temps, et la ponte continue.' },
    { q: 'Puis-je rester chez moi pendant l’intervention ?', a: 'Mieux vaut sortir avec les enfants et les animaux jusqu’au séchage complet ; le technicien vous dira quand rentrer. Prévenez-nous si vous avez un aquarium, une cage ou un nourrisson, afin d’organiser l’ordre des pièces.' },
    { q: 'Travaillez-vous le samedi à Meaux, ou le soir après le train ?', a: 'Oui, sept jours sur sept et en soirée. Dites-nous à quelle heure vous rentrez, si l’animal peut être gardé ailleurs et si l’accès à l’immeuble demande un code. En cas d’**urgence**, avec un bébé ou une personne fragile, précisez-le dès l’appel.' },
    { q: 'Les puces présentent-elles un danger pour mon chat ?', a: 'Elles l’irritent et peuvent lui transmettre un ténia, **Dipylidium caninum**, s’il en avale une en se léchant. L’enfant est plus rarement concerné. Le vétérinaire décide du soin ; de notre côté, l’élimination des puces du logement réduit l’exposition.' },
    { q: 'Je loue une chambre ou un petit hôtel à Meaux : quand reprendre les réservations ?', a: 'Après le traitement, une fois la pièce sèche, l’aspiration effectuée et l’absence de nouvelle puce vérifiée. Comme des émergences restent possibles pendant deux semaines, nous conseillons de garder une marge avant de remettre la chambre en service.' },
    { q: 'Comment être certain qu’il s’agit bien de puces ?', a: 'Un insecte brun, plat de profil, qui saute quand on approche le doigt : le doute est mince. S’il vole, c’est autre chose ; s’il marche lentement sur un matelas aussi. L’outil [identifier un nuisible](/identifier-nuisible) compare les insectes les plus courants.' },
    { q: 'Allez-vous aussi autour de Meaux ?', a: 'Oui : Villenoy, Crégy-lès-Meaux, Nanteuil-lès-Meaux, Mareuil-lès-Meaux, Trilport, Poincy ou Chambry, toutes limitrophes. Le département est présenté sur la page [puces en Seine-et-Marne](/puces/seine-et-marne). Plus près de Paris, sans toucher Meaux, voyez [Chelles](/puces/chelles), sur la ligne P, et [Villeparisis](/puces/villeparisis).' },
    { q: 'Quelle est la première chose à faire ce soir ?', a: 'Ne déplacez ni le panier ni les tapis : vous sèmeriez des œufs ailleurs. Aspirez autour, fermez le sac, sortez-le. Notez la date et photographiez les boutons. Demain matin, un appel au vétérinaire et un message à une société de désinsectisation suffisent à lancer la suite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_MEAUX,
    WIKI_VILLE,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces à Meaux (77100) : les dates à retenir en sept lignes',
      points: [
        '**Jour 1** : notez la piqûre, la pièce, et tout ce qui est entré récemment chez vous.',
        '**Jour 12** : au plus vite, une nouvelle génération peut déjà être adulte.',
        '**Cette semaine** : vétérinaire pour l’animal, traitement pour le logement, à dates rapprochées.',
        '**Budget** : dès 120 € TTC en appartement, devis gratuit pour le reste ([voir les tarifs](/tarifs/puces)).',
        '**Deux semaines après** : quelques puces tardives, aspiration régulière, pas de lavage à grande eau.',
        '**Quatre semaines après** : s’il en reste, on nous rappelle, le traitement est garanti un an.',
        '**Tous les jours de l’année** : urgence possible le soir et le week-end, véhicule discret sur demande.',
      ],
    },
    barometre: 'Les durées citées ici (12 jours, deux semaines, quatre semaines, douze mois) viennent d’universités et d’encyclopédies publiques, listées en bas de page. Pour une vue d’ensemble, commencez par [tout savoir sur les puces](/blog/puces-tout-savoir).',
    interventionNote: 'La méthode complète, avec les produits employés et les pièces concernées, est décrite sur notre page [traitement des puces](/services/puces). À Meaux, seul l’ordre des visites change : il suit votre chronologie.',
    methodes: {
      titre: 'Se débarrasser des puces à Meaux : le bon outil au bon moment',
      intro: 'Un même geste peut être utile le lundi et contre-productif le vendredi. Voici ce que chaque technique apporte, et surtout quand l’employer.',
      items: [
        { t: 'Avant : l’aspirateur', x: 'Il soulève les fibres, retire la poussière nourricière et emporte des œufs. À passer la veille, lentement, en insistant sous les meubles bas.' },
        { t: 'Avant aussi : le lavage chaud', x: 'Plaids, housses, coussin du chien et tapis de bain passent en machine à 60 °C, puis attendent au propre, loin du sol.' },
        { t: 'Pendant la visite : le produit professionnel', x: 'Insecticide et régulateur de croissance, posés par un technicien Certibiocide sur les sols, les plinthes et les textiles qui le permettent.' },
        { t: 'Dans la foulée : la vapeur sèche', x: 'Elle traite par la chaleur les assises, les coutures et les couchages, là où un liquide n’a pas sa place.' },
        { t: 'Après : la patience organisée', x: 'Aspirer, compter, ne pas laver les sols trop tôt. Le régulateur agit sur la durée, à condition de le laisser en place.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de nous confier vos puces à Meaux',
      items: [
        { t: 'Une enquête avant un produit', x: 'La date d’arrivée et l’origine guident le périmètre. Traiter à l’aveugle coûte plus cher qu’une bonne question.' },
        { t: 'Un devis lisible', x: 'Vous le recevez gratuitement, sur la base de quelques photos et de la surface à traiter.' },
        { t: 'Des horaires de vraie vie', x: 'Soir, samedi, dimanche : vous n’avez pas à poser une journée de congé pour une histoire de puces.' },
        { t: 'Un technicien qualifié', x: 'Le Certibiocide encadre l’emploi des biocides professionnels ; il est détenu par ceux qui viennent chez vous.' },
        { t: 'Un papier pour le bailleur', x: 'L’attestation d’intervention mentionne la date, utile quand la chronologie est discutée.' },
        { t: 'Un an de garantie', x: 'Si les puces persistent, nous reprenons l’inspection et cherchons ce qui a échappé au premier passage.' },
      ],
    },
    attente: {
      titre: 'Puces à Meaux : que faire entre votre appel et notre venue ?',
      faire: [
        'Tenir un **carnet** : date, pièce, nombre de piqûres.',
        'Passer l’aspirateur **chaque jour** et sortir le sac.',
        'Fixer le rendez-vous chez le **vétérinaire**.',
        'Laver le **couchage** de l’animal à 60 °C.',
        'Écrire au **bailleur** si vous venez d’emménager.',
      ],
      eviter: [
        'Dormir dans une **autre pièce** avec le chat.',
        'Donner ou descendre un **tapis infesté** sans l’emballer.',
        'Déclencher un **fumigène** en pensant gagner du temps.',
        'Soigner l’animal avec un reste de produit **non prescrit**.',
        'Attendre « de voir » pendant **un mois entier**.',
      ],
      note: 'Aucun animal à la maison ? Le calendrier se lit autrement, et l’article [des puces sans chien ni chat](/blog/puces-maison-sans-animal) passe en revue les origines possibles.',
    },
    tarifsIntro: 'À Meaux, le prix dépend de la surface, du nombre de pièces où l’animal circule et de l’ancienneté du problème. Trois informations suffisent pour chiffrer : une photo, le type de logement, la date des premières piqûres.',
    garantie: {
      titre: 'Traitement des puces à Meaux : la garantie, semaine après semaine',
      paras: [
        '**Première et deuxième semaines.** Des puces sortent encore des coques fermées avant notre passage. Elles rencontrent le produit resté sur les sols. Ce n’est pas un échec, c’est la fin du stock. Continuez d’aspirer et résistez à l’envie de tout rincer.',
        '**À partir de la cinquième semaine.** Si des piqûres fraîches apparaissent toujours, contactez-nous. Nous passons en revue avec vous la protection de l’animal (a-t-il bien vu le vétérinaire ?), la pièce oubliée, une éventuelle source extérieure, puis un second passage est organisé si besoin. La garantie court un an.',
      ],
    },
    pros: {
      titre: 'Immeubles, hôtels et locaux de Meaux : des puces à gérer sans perturber l’activité',
      intro: 'Quand plusieurs personnes partagent un lieu, une date oubliée suffit à relancer le problème. Nous construisons l’intervention autour de vos horaires d’ouverture et de vos rotations.',
      items: [
        { t: 'Hôtels', x: 'La ville comptait quatre hôtels et 221 chambres selon l’Insee. Une chambre signalée se retire du planning, puis se traite avec ses voisines si l’inspection le justifie.' },
        { t: 'Bailleurs et gestionnaires', x: 'Entre deux locataires, un logement où vivait un animal peut être contrôlé avant l’état des lieux d’entrée.' },
        { t: 'Syndics de copropriété', x: 'Recherche de l’origine dans les locaux partagés, traitement ciblé, attestation à verser au dossier de l’immeuble.' },
        { t: 'Foyers, bureaux, commerces', x: 'Passage hors présence du public, consignes de réouverture données sur place, prix sur devis.' },
      ],
    },
    prevention: {
      titre: 'Une année sans puces à Meaux : cinq rendez-vous à inscrire au calendrier',
      items: [
        { t: 'Chaque semaine', x: 'Aspirez sous le canapé et le long des plinthes. C’est là que tombent les œufs, et c’est là qu’on passe le moins.' },
        { t: 'Chaque mois', x: 'Lavez à chaud le couchage de l’animal et respectez l’échéance de protection fixée par le vétérinaire.' },
        { t: 'Au printemps', x: 'Videz l’abri, dégagez les feuilles sous les haies, laissez entrer la lumière dans les coins humides du jardin.' },
        { t: 'Avant les vacances', x: 'Aspirez à fond la veille du départ et videz l’appareil. Au retour, ouvrez, marchez, observez vos chevilles.' },
        { t: 'À chaque achat d’occasion', x: 'Inspectez coutures et dessous de siège avec une lampe, dehors, avant de monter le meuble.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Meaux (77100) : quand il ne faut pas laisser passer un jour de plus',
      paras: [
        'Certaines situations ne supportent pas d’attendre la semaine suivante : un nourrisson qui dort à hauteur de moquette, une personne alitée, un emménagement bloqué, un hébergement qui doit rouvrir. Expliquez-les dès les premiers mots. Nous organisons les **urgences** tous les jours, soirées et week-ends compris.',
        'Un message WhatsApp avec une photo, ou un appel au **07 68 07 72 19**, et l’**exterminateur de puces** sait quel matériel charger. Pendant ce temps, laissez l’animal dans ses pièces habituelles : le déplacer agrandirait la zone à traiter.',
      ],
    },
    mairieNote: 'À Meaux, un problème de puces dans un logement se règle d’abord avec le bailleur, le syndic ou l’occupant. Si une situation d’insalubrité dure malgré des écrits datés, la mairie peut être informée ; gardez une copie de chaque courrier.',
  },
}

export default fiche
