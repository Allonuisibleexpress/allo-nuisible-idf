import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Sartrouville (78500), refonte du 23/12/2026. Fil de la page : l’itinéraire de la file, du fond du jardin au plan de travail.
// Faits sur la ville : geo.api (78586 : 52 763 habitants, 8,47 km²), Insee RP 2023 (23 357 logements, 8 105 maisons soit 34,7 %,
// 15 106 appartements soit 64,7 %, 12 738 ménages propriétaires soit 58,0 %) et article Wikipédia du dossier
// derat-blocs (plus grand ensemble pavillonnaire des Yvelines et ses sept quartiers, 3 km de rive droite, frange inondable, habitat
// individuel 378 contre 77 pour le collectif, Plateau, gare, vigne près de l’église Saint-Martin, zones industrielles du nord, limitrophes).
// Une seule commune limitrophe a une page fourmis : Houilles. Page /fourmis/yvelines absente.
// Écartés : emplacement des rues photographiées hors légende d’origine, présence de fourmis dans un lieu nommé, effet d’une crue sur les
// colonies (non sourcé), effectif de la Cité des Indes.
const GEO = geo('78586', 'Sartrouville')
const WIKI_VILLE = wiki('Sartrouville', 'ensemble pavillonnaire, quartiers, Plateau, Seine et zones inondables, utilisation du territoire, zones industrielles, vigne, gare, communes limitrophes')
const INSEE_SAR = { label: 'Insee, dossier complet, Sartrouville (78586) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78586' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Elles partent du fond du jardin, longent la terrasse, passent sous la baie, tournent derrière le lave-vaisselle et arrivent au sucre. À Sartrouville, un trajet de fourmis se lit comme un plan. Nous le remontons à l’envers, étape par étape, et nous posons l’appât là où toute la colonie viendra se servir.',
  societe: {
    titre: 'Société de désinsectisation à Sartrouville (78500) : suivre la file plutôt que l’effacer',
    paras: [
      'Devant une colonne de fourmis, le premier réflexe est l’éponge. Le second, la bombe. Les deux effacent la seule information utile : **le chemin**. Une ouvrière qui rentre chargée va tout droit vers le nid, ou du moins vers le trou qui y mène. Notre **société de désinsectisation** travaille donc à rebours. On part du plan de travail, on suit la file dans l’autre sens, et l’on s’arrête quand elle disparaît dans un joint, sous une lame ou dans une gaine.',
      'Ce travail de piste convient bien à Sartrouville. La commune possède le plus important ensemble pavillonnaire des Yvelines, de Montesson à Houilles et à Maisons-Laffitte (Wikipédia), et l’Insee y compte **8 105 maisons** pour **15 106 appartements** en 2023. L’itinéraire n’a pas la même longueur dans les deux cas : quelques mètres de terrasse et un seuil d’un côté, plusieurs étages de tuyaux de l’autre. Les **52 763 habitants** de la ville n’ont donc pas tous besoin du même traitement.',
      'Nos équipes viennent de Saint-Maurice, tous les jours de la semaine, soirée et week-end compris. Les produits sont appliqués par des techniciens titulaires du **Certibiocide**. Si le visiteur du jardin est plus gros et laisse des trous dans la terre, la page [dératisation à Sartrouville](/deratisation/sartrouville) sera plus utile ; s’il saute sur vos chevilles, voyez les [puces à Sartrouville](/puces/sartrouville).',
    ],
  },
  chiffres: [
    { valeur: '8 105', texte: 'maisons à Sartrouville en 2023, soit 34,7 % des logements (Insee). Ce nombre ne dit rien des jardins ni des insectes ; il rappelle qu’environ un logement sur trois possède ses propres murs extérieurs, donc ses propres points d’entrée à contrôler.', source: INSEE_SAR },
    { valeur: '58 %', texte: 'des ménages sont propriétaires de leur logement (Insee, 2023). Quand l’occupant décide seul, le joint de terrasse ou le bas de porte peut être réparé dans la foulée du traitement.', source: INSEE_SAR },
    { valeur: '5 à 10 jours', texte: 'c’est le délai au bout duquel un appât bien placé fait nettement reculer le nombre de fourmis (université de Californie). La colonie entière peut demander plusieurs semaines.', source: UC_IPM_FOURMIS },
    { valeur: '19 mm', texte: 'environ, pour une reine de fourmi charpentière, la plus grande des quatre espèces présentées sur cette page. Si une fourmi vous semble démesurée, mesurez-la avant de l’écraser.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Sartrouville : cinq itinéraires, des bords de Seine au Plateau',
    intro: 'Chaque secteur propose aux fourmis un départ, des étapes et une arrivée. Les cinq parcours ci-dessous sont des repères pour inspecter votre propre maison ou votre immeuble : ils ne désignent aucune rue comme infestée.',
    zones: [
      {
        nom: 'Vieux-Pays : du talus à la fenêtre de cuisine',
        texte: 'Le village d’origine s’est formé autour de l’église Saint-Martin, et quelques pieds de vigne sont encore cultivés à proximité (Wikipédia). Dans une maison ancienne, le parcours type commence dans un joint de vieux mur, suit une marche, puis rejoint une fenêtre basse. Les marches sont précieuses à observer : une ouvrière y est visible de loin, et l’on voit tout de suite si elle monte à vide ou redescend chargée.',
        photo: photoVille('sartrouville', 'vignes.jpg', 'Les rangs de vigne de Sartrouville et l’escalier de pierre qui monte vers l’église Saint-Martin', 'La **vigne et l’escalier de l’église Saint-Martin**. Sur vos propres marches, repérez les ouvrières chargées : elles marchent en direction du nid.', 'Bendk97', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:VignesSartrouville.jpg'),
      },
      {
        nom: 'La Vaudoire : de la pelouse au perron',
        texte: 'Ancien hameau situé au sud-ouest du village, la Vaudoire a donné son nom au château devenu mairie, et ce quartier fait partie du tissu pavillonnaire (Wikipédia). Ici, nous vérifions si la file traverse la pelouse ou si elle en suit le bord. Une bordure en ciment, un tuyau d’arrosage ou un pied de clôture peuvent lui servir de guide. Le perron vient ensuite, puis la barre de seuil. Un appât placé à ce dernier relais est rencontré par toutes les voyageuses.',
        photo: photoVille('sartrouville', 'hotel-de-ville.jpg', 'La cour d’honneur de l’hôtel de ville de Sartrouville, sa pelouse ronde fleurie et sa longue façade claire', 'L’**hôtel de ville**, au château de la Vaudoire. Entre une pelouse et un perron, la bordure sert de route : c’est elle qu’il faut suivre des yeux.', 'BernardM', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Hotel_de_Ville_de_Sartrouville.jpg'),
      },
      {
        nom: 'Les quais : du bois resté humide au plancher bas',
        texte: 'Sartrouville longe la Seine sur environ trois kilomètres, et la frange ouest est exposée aux crues sur une largeur d’au moins 200 mètres (Wikipédia). L’eau n’apporte pas les fourmis. Elle peut en revanche laisser derrière elle une porte de cave gonflée, une lambourde ramollie ou un poteau qui ne sèche plus. Chez les riverains, notre inspection commence donc par le bois bas, avec une lampe et une pointe, avant de s’intéresser à la cuisine.',
        photo: photoVille('sartrouville', 'quai-pont-fer.jpg', 'Le quai de Seine en amont du pont ferroviaire à Sartrouville, piste cyclable rouge et bande enherbée', 'Le **quai près du pont ferroviaire**. Dans une maison riveraine, une porte de cave ou un poteau qui ne sèche pas mérite d’être sondé.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quai_de_Seine_en_amont_du_pont_ferroviaire_%C3%A0_Sartrouville.jpg'),
      },
      {
        nom: 'Dix-Arpents, Plaine, Croix Blanche, Richebourgs, Union : par l’allée et le garage',
        texte: 'Avec le Vieux-Pays et la Vaudoire, ces cinq quartiers composent le grand ensemble pavillonnaire (Wikipédia). Les détours possibles sont légion, mais un raccourci est classique : l’allée dallée, la porte du garage, le mur commun avec la cuisine. Une porte sectionnelle dont le joint s’est aplati ne retient pas une fourmi de 4 mm. Suivez la file jusqu’au garage avant de vider vos placards, vous gagnerez peut-être une matinée.',
        photo: photoVille('sartrouville', 'avenue-plantee.jpg', 'Avenue bordée d’arbres taillés en boule, de pelouses et de barrières en bois, devant des pavillons, à Sartrouville', 'L’**avenue Roger-Salengro** et ses pavillons. Entre la rue et la cuisine, l’allée puis le garage forment un raccourci facile à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Roger_Salengro_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'De la gare au Plateau : à la verticale, de palier en palier',
        texte: 'Le centre s’est déplacé vers la gare avec l’arrivée du chemin de fer ; plus haut, le Plateau associe des pavillons et des groupes d’immeubles, HLM ou résidences privées (Wikipédia). Dans un collectif, la file quitte rarement le mur : elle descend une gaine, traverse une cloison derrière l’évier, ressort dans la salle d’eau. Une fourmi jaune et minuscule sur ce trajet doit faire penser à la pharaon, et donc aux logements du dessus et du dessous.',
        photo: photoVille('sartrouville', 'ecole-gare.jpg', 'L’ancienne école de l’avenue de la Gare à Sartrouville, façade de meulière et de brique sous un clocheton d’ardoise', 'L’**ancienne école de l’avenue de la Gare**. Dans les immeubles, le trajet est vertical : nous interrogeons les voisins des deux étages.', 'Patrice78500', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_%C3%A9cole%2C_avenue_de_la_gare%2C_Sartrouville.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À chaque fourmi son trajet : les quatre espèces à distinguer à Sartrouville',
    intro: 'La façon de circuler en dit long. Certaines défilent en rang, d’autres se montrent une par une, d’autres encore ne s’éloignent guère d’un tuyau. Avant de regarder la couleur, observez deux minutes sans rien toucher : d’où viennent-elles, où vont-elles, et à quelle heure ?',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger) : la voie rapide',
        texte: 'Longue de **3 à 5 mm**, brun-noir, elle trace la file la plus nette, avec des allers et des retours. Son point de départ se cache dans la terre, sous une dalle ou au pied d’un mur ; son terminus est sucré. La colonie rassemble **5 000 à 15 000** individus selon la saison. Bloquer la route avec du ruban ou de la farine la fait dévier d’un mètre, rien de plus.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : entre une terrasse sartrouvilloise et le sucrier, sa route est la plus facile à remonter.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis) : le circuit fermé',
        texte: 'Elle ne vient pas du dehors : cette ouvrière jaune pâle de **1,5 à 2,5 mm** passe l’année entière dans les immeubles chauffés. Son circuit relie une gaine, une plinthe et un point d’eau. On la voit au bord d’une baignoire, dans un placard à pharmacie, autour d’une prise. Un aérosol n’y fait rien de bon ; seul l’appât voyage aussi loin qu’elle.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble sartrouvillois, son trajet suit les tuyaux et ignore les portes palières.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda) : la marcheuse solitaire',
        texte: 'De **7 à 15 mm**, elle se repère à l’œil nu, seule ou par petits groupes. Son nid est creusé dans un bois **humide ou abîmé** : abri de jardin, chevron d’appentis, plancher de véranda. Suivez-la sans la toucher, puis cherchez au pied du bois une fine sciure. Ses reproducteurs ailés sortent surtout en **mai et juin**, parfois jusqu’en août.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : si elle rejoint toujours le même poteau d’appentis, ce bois a sans doute pris l’eau.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium) : le trajet court',
        texte: 'Petite, brun foncé, elle habite **la pelouse, les dalles et les pavés**. Une allée de garage peut lui suffire. On la supporte dehors sans difficulté ; elle ne devient gênante que si son domaine touche le vôtre, par exemple lorsqu’une dalle passe sous la baie vitrée et ressort dans le salon.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, **fourmi des gazons** : sur une allée dallée de Sartrouville, elle peut rester où elle est.' },
      },
    ],
  },
  local: {
    titre: 'De la plaine aux paliers : ce qui rallonge ou raccourcit la route des fourmis à Sartrouville',
    paras: [
      'Un chiffre d’abord : à Sartrouville, l’habitat individuel occupe près de **cinq fois plus de terrain** que l’habitat collectif (d’après les surfaces citées par Wikipédia), alors qu’il réunit moins de logements. Autrement dit, les pavillons s’étalent. Entre deux maisons voisines, une colonie peut parfaitement loger chez l’une et se nourrir chez l’autre. Nous demandons donc toujours ce qu’il y a derrière la clôture.',
      'La **saison** ensuite. Aux premiers beaux jours, les éclaireuses repartent en exploration. Elles avancent au hasard, puis reviennent en ligne dès que l’une d’elles a trouvé de quoi manger. C’est le meilleur moment pour nous appeler : la route est neuve, l’entrée se repère bien, et peu d’appât peut suffire. En plein été, plusieurs accès sont parfois ouverts en même temps, et il faut les traiter ensemble.',
      'Les **aménagements** changent aussi la carte. Une terrasse posée contre la façade, une véranda, une extension de cuisine ajoutent chacune un joint entre deux constructions. Ce joint bouge, se fend, et devient une porte. Rien n’oblige à renoncer aux travaux : il suffit de savoir où regarder l’année suivante, et de reprendre le calfeutrage dès la première ouvrière.',
      'Restent **la plaine** de Montesson, dont une partie cultivée se trouve au sud de la commune, et les bois du nord (Wikipédia). Ces terrains n’envoient pas leurs fourmis en ville : votre file vient en général de quelques mètres, pas d’un champ. Dehors, l’université du Kentucky rappelle d’ailleurs leur utilité, puisqu’elles aèrent la terre et recyclent les débris.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Sartrouville (78500) : le trajet à l’envers, en quatre étapes',
    etapes: [
      { t: 'Départ : votre message', x: 'Écrivez-nous par WhatsApp ou appelez le **07 68 07 72 19**. Une photo de la fourmi, une autre de la file et le nom de la pièce suffisent. L’appartement est traité **dès 120 € TTC** ; pour un pavillon avec extérieurs ou un local, le devis est gratuit et vous le recevez avant toute visite ([tarifs du traitement anti-fourmis](/tarifs/fourmis)).' },
      { t: 'Première halte : le point d’entrée', x: 'Le technicien recule le long de la file, pièce après pièce. Il déplace le lave-vaisselle si l’accès le permet, regarde sous la barre de seuil, puis sort. Sur la terrasse, il cherche la dalle, la lame ou le pot d’où tout part. L’espèce est confirmée à ce moment-là, insecte en main.' },
      { t: 'Deuxième halte : le gel sur la route', x: 'Un **gel appât professionnel** adapté à l’espèce est déposé en points minuscules au bord de la route. Les ouvrières s’y arrêtent, repartent et nourrissent la reine : l’élimination de la colonie se fait depuis l’intérieur. Un nid accessible, sous une lame ou dans un bois, est traité sur place en renfort.' },
      { t: 'Terminus : la route coupée', x: 'On attend que le trafic cesse avant de reboucher. L’amélioration est en général visible sous **48 h**. Nous contrôlons, repassons si besoin, puis vous disposez d’une attestation et d’une **garantie d’un an** sur les zones traitées. Les réparations plus lourdes, comme un bois pourri, vous sont montrées du doigt.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Sartrouville (78500) : cinq trajets types et leur point d’arrêt',
    cas: [
      { t: 'Trajet type n° 1 : terrasse en lames, baie vitrée, îlot de cuisine', x: 'La file sort d’entre deux lames, à l’ombre, et entre par le rail de la baie. Personne ne peut soulever toute la terrasse pour trouver le nid, et ce n’est pas nécessaire. L’appât se place au ras du rail, dedans et dehors. Quand la circulation a cessé, le joint du rail est repris.' },
      { t: 'Trajet type n° 2 : clôture mitoyenne, garage, buanderie', x: 'Les ouvrières arrivent du terrain d’à côté en suivant le muret. Le voisin n’a rien remarqué chez lui. Nous traitons votre côté, puisque l’appât voyagera jusqu’au nid où qu’il soit, et nous vous conseillons d’en parler ensemble. Un paillis repoussé de part et d’autre du mur aide les deux familles.' },
      { t: 'Trajet type n° 3 : appentis, solive, plafond de véranda', x: 'De grosses fourmis marchent au plafond après le dîner. Dans l’appentis collé à la maison, une solive reçoit l’eau d’une tôle percée. Nous traitons la galerie, puis le propriétaire change la tôle et la pièce de bois. Tant que l’eau coule, tout traitement reste provisoire.' },
      { t: 'Trajet type n° 4 : gaine, salle de bains, chambre du dessus', x: 'Dans une résidence, deux familles voient les mêmes points jaunes à quinze jours d’écart. Chacune a acheté sa bombe, et les fourmis ont simplement changé de mur. Il faut une action commune : appât chez les deux, plus une recherche chez les voisins immédiats, avec l’accord du gestionnaire.' },
      { t: 'Trajet type n° 5 : réserve, comptoir, vitrine', x: 'Dans un commerce proche de la gare, une file se montre au moment de lever le rideau. Nous venons en dehors des heures de vente, cherchons le trou dans la réserve et protégeons les points d’appât dans des boîtes. Un carton de sirop entamé, rangé à même le sol, était peut-être tout le motif du voyage.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans un pavillon, une location ou une résidence de Sartrouville : à qui revient la dépense ?',
    paras: [
      'Pour les **58 %** de ménages propriétaires (Insee, 2023), la réponse est simple en maison individuelle : l’occupant paie, choisit la date et fait réparer ce qu’il veut. Quand la colonie loge chez un voisin, rien n’interdit de partager les frais, mais cela relève d’un accord amiable. Commencez par une conversation, une photo à la main.',
      'En **location**, la loi du 6 juillet 1989 demande au bailleur un logement décent, exempt de nuisibles et de parasites, comme le rappelle service-public.fr. Des fourmis déjà présentes à l’entrée dans les lieux, ou logées dans un bois que le propriétaire doit réparer, justifient un courrier daté. Si elles sont venues pour une gamelle ou un sac de sucre éventré, le débat sera différent. L’ADIL peut vous éclairer gratuitement sur votre cas.',
      'Dans un **immeuble**, prévenez le syndic ou le bailleur dès que deux logements sont touchés. Le traitement des parties communes est commandé par le gestionnaire, et une partie de son coût peut être récupérée dans les charges selon les règles exposées par service-public.fr. Pour préparer votre courrier, lisez [location, copropriété et nuisibles : qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'La file fait le tour de mon pavillon : faut-il traiter les quatre façades ?', a: 'Non. Une file qui longe les murs cherche son entrée ou l’a déjà trouvée. Nous repérons l’endroit précis où elle passe à l’intérieur et nous y concentrons l’appât. Arroser tout le tour de la maison coûterait plus cher pour un résultat moins bon.' },
    { q: 'Ma terrasse en bois repose sur des plots : le nid est-il forcément dessous ?', a: 'Pas forcément, même si l’ombre et le calme y conviennent à une colonie. Regardez entre quelles lames les fourmis apparaissent le matin. Si ce sont de grandes fourmis sombres, contrôlez l’état du bois ; si elles mesurent moins de 5 mm, le nid est sans doute dans la terre.' },
    { q: 'Les fourmis passent par le rail de ma véranda : puis-je le boucher moi-même ?', a: 'Attendez la fin du traitement. Un rail bouché trop tôt pousse la file à chercher une autre fissure, que nous devrons retrouver. Gardez aussi les trous d’évacuation d’eau ouverts : ils empêchent le rail de se remplir quand il pleut.' },
    { q: 'Quel budget prévoir pour un pavillon de Sartrouville avec jardin ?', a: 'Il se chiffre par un devis gratuit, établi sur photos, car la terrasse, l’appentis et le nombre de pièces changent le travail. Seul l’appartement a un prix de départ affiché, **120 € TTC**. Les critères sont expliqués sur la page [prix d’un traitement contre les fourmis](/tarifs/fourmis).' },
    { q: 'Ma cave a pris l’eau l’hiver dernier : dois-je craindre les fourmis charpentières ?', a: 'Surveillez, sans vous alarmer. Une fois la cave asséchée, passez la main sur les bas de porte, les étagères et les solives. Un bois redevenu dur ne pose pas de souci. Un bois mou, avec de la sciure au sol, justifie une photo et peut-être une visite.' },
    { q: 'Le nid est chez mon voisin et il refuse d’en parler : que pouvez-vous faire ?', a: 'Traiter chez vous, à l’endroit où la file entre. L’appât est emporté jusqu’au nid, même de l’autre côté d’une clôture. Nous n’allons jamais sur un terrain sans l’accord de son occupant. En cas de conflit qui dure, un conciliateur de justice peut vous aider.' },
    { q: 'Je loue un logement social au Plateau : à qui signaler des fourmis minuscules ?', a: 'À votre bailleur, par écrit, avec le numéro du logement, les pièces concernées et une photo. S’il s’agit de la pharaon, un seul appartement traité ne suffit pas toujours. Demandez à vos voisins de signaler aussi : plusieurs courriers décrivent mieux la situation.' },
    { q: 'J’ai une treille et je n’ose plus manger dehors : les fourmis viennent-elles pour le raisin ?', a: 'Elles profitent surtout des grains tombés ou abîmés, comme de toute source de sucre. Ramassez-les, décollez les rameaux qui touchent la façade et observez la table quelques jours. Aucun traitement n’est utile sur la vigne elle-même si la maison n’est pas visitée.' },
    { q: 'Des fourmis sortent d’une prise électrique : est-ce dangereux ?', a: 'Le danger vient surtout de ce que l’on y ajoute : ne vaporisez jamais rien dans une prise. Coupez le circuit si vous devez y toucher et photographiez les insectes à distance. Une gaine électrique relie des pièces entre elles, c’est pourquoi une petite fourmi peut en sortir loin de son nid. Le technicien posera l’appât à côté, jamais dans l’appareillage.' },
    { q: 'Mon composteur est plein de fourmis : faut-il le déplacer ?', a: 'S’il est au fond du jardin, laissez-le vivre : les fourmis participent au recyclage des débris. S’il est contre la maison, éloignez-le du mur. Leur présence dans le bac ne justifie pas un insecticide, d’autant que vous étalerez ensuite ce compost au potager.' },
    { q: 'Pourquoi les fourmis ont-elles changé de chemin après mon grand ménage ?', a: 'Le ménage a effacé la piste, pas la faim. Les éclaireuses en ont tracé une autre, parfois dans la pièce voisine. Ce n’est pas une seconde colonie. Laissez la nouvelle route en place jusqu’à la pose du gel : c’est là qu’il sera le plus utile.' },
    { q: 'Les boîtes-appâts du supermarché suffisent-elles pour une maison ?', a: 'Parfois, contre une petite colonie de fourmis noires, si la boîte touche la file et si rien d’autre n’est à manger autour. Si les fourmis l’ignorent au bout de quelques jours, l’appât ne leur convient pas ou l’espèce est différente. Inutile d’en ajouter dix.' },
    { q: 'La gamelle du chat est envahie chaque soir : comment l’en protéger ?', a: 'Posez la gamelle dans une assiette creuse avec un fond d’eau, retirez les restes et lavez le sol autour. Ce geste protège le repas, sans supprimer la colonie. Dites-nous où mange l’animal : nous placerons les appâts hors de son atteinte.' },
    { q: 'Un nuage de fourmis ailées s’est posé sur ma terrasse en été : faut-il traiter ?', a: 'Dehors, non. C’est un vol de reproduction, il se termine vite. Fermez les fenêtres et balayez. Si des ailées sortent d’une plinthe ou d’une poutre à l’intérieur, le diagnostic change : l’article sur les [fourmis volantes](/blog/fourmis-volantes-maison) vous aide à comparer.' },
    { q: 'Vivre sur une péniche protège-t-il des fourmis ?', a: 'Moins qu’on ne le croit. Un bac de fleurs, une amarre, une passerelle ou des courses rapportées à bord peuvent en amener. Les boiseries exposées à l’eau se surveillent aussi. Nous intervenons sur les péniches habitées, sur devis, avec les mêmes appâts que dans une maison.' },
    { q: 'Nous venons d’agrandir la cuisine et les fourmis sont arrivées : est-ce un défaut de chantier ?', a: 'Il est trop tôt pour le dire. Une extension crée un raccord entre deux murs, et un petit jour peut subsister autour d’une gaine ou d’un seuil. Montrez-nous cet endroit d’abord. Prévenez aussi l’artisan par écrit si le joint est réellement ouvert.' },
    { q: 'Disparaissent-elles toutes seules en hiver ?', a: 'La fourmi noire des jardins se fait oublier au froid, mais sa reine vit une vingtaine d’années et la colonie reprend au printemps. La pharaon, elle, reste active tant que l’immeuble est chauffé. Une pause hivernale n’est donc pas une guérison.' },
    { q: 'Pouvez-vous venir un dimanche si la file arrive jusqu’au lit du petit ?', a: 'Oui, nous travaillons aussi le dimanche. En attendant, éloignez le lit du mur, relevez les draps, retirez biberons et biscuits de la chambre, et n’utilisez aucun aérosol dans la pièce. Appelez le **07 68 07 72 19** pour convenir d’un horaire.' },
    { q: 'Intervenez-vous contre les fourmis à Houilles, Montesson ou Maisons-Laffitte ?', a: 'Oui. Houilles, au sud-est, a sa propre page : [fourmis à Houilles](/fourmis/houilles). Nous allons aussi à Montesson, Carrières-sur-Seine, Bezons, Argenteuil et Cormeilles-en-Parisis, qui touchent Sartrouville, et à Maisons-Laffitte, sur l’autre rive. Le déroulé est présenté sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que se passe-t-il si la même file revient au printemps prochain ?', a: 'Si elle reparaît dans une zone traitée pendant l’année de garantie, envoyez-nous une photo et ne nettoyez pas. Nous revenons vérifier s’il s’agit de la même espèce et du même passage, puis nous complétons le traitement.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SAR, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Sartrouville (78500) : la feuille de route en sept lignes',
      points: [
        '**Regardez avant d’agir** : deux minutes d’observation donnent le sens de la file et son entrée.',
        '**Ne coupez pas la route** : ni éponge, ni bombe, ni mastic avant la pose du gel.',
        '**Mesurez** : moins de 3 mm et jaune, 3 à 5 mm et noire, plus de 7 mm, ce ne sont pas les mêmes fourmis.',
        '**Budget** : dès 120 € TTC en appartement, devis gratuit pour un pavillon ou un local ([détails](/tarifs/fourmis)).',
        '**Délai** : files réduites en général sous 48 h, colonie éteinte en quelques semaines.',
        '**Garantie** : un an sur les zones traitées, avec attestation.',
        '**Contact** : 07 68 07 72 19 ou WhatsApp, 7j/7, soirs et week-ends compris.',
      ],
    },
    barometre: 'Pour les fourmis, nous citons des universités et des articles encyclopédiques ; pour Sartrouville, l’Insee et Wikipédia. Les références sont données en bas de page. Aucun organisme ne publie de nombre de colonies par ville, et nous n’en affichons donc pas.',
    interventionNote: 'La fourmi a filé avant la photo ? Comparez de mémoire avec les portraits de la page [espèces de fourmis en Île-de-France](/fourmis), ou répondez aux questions de l’outil [quel est ce nuisible ?](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-fourmis à Sartrouville : où intervenir sur le parcours',
      intro: 'Pour un traitement réussi, tout se joue à cinq endroits du trajet. Ils n’ont pas tous la même efficacité, et l’ordre a son importance : fermer la porte avant d’avoir nourri la colonie revient à la perdre de vue.',
      items: [
        { t: 'Au nid, quand il se laisse atteindre', x: 'Sous une lame démontable, dans un vieux poteau, dans un bac : l’application est directe et limitée à cet endroit. C’est la voie la plus courte, mais elle n’existe pas dans chaque maison.' },
        { t: 'Au relais, avec le gel', x: 'Le point d’appât se place entre le nid et la nourriture. Sucré ou protéiné selon l’espèce, il doit être plus tentant que votre cuisine, d’où l’intérêt de tout ranger ce soir-là.' },
        { t: 'À la porte, avec le joint', x: 'Seuil, fenêtre, passage de tuyau et de câble : l’université du Kentucky recommande de les calfeutrer. Nous le faisons, ou vous le conseillons, une fois la file éteinte.' },
        { t: 'Au garde-manger, avec un couvercle', x: 'Une boîte fermée retire l’arrivée du trajet. Ce geste ne tue aucune fourmi, il évite que l’appât ait de la concurrence.' },
        { t: 'Nulle part, avec un fumigène', x: 'Le nuage se dépose sur les surfaces et n’atteint pas les insectes cachés, selon l’université du Kentucky. La colonie, sous sa dalle, ne s’aperçoit de rien.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos fourmis à notre société de désinsectisation à Sartrouville',
      items: [
        { t: 'Le trajet est compris', x: 'Nous vous montrons l’entrée, le relais et la cause. Vous saurez quoi surveiller l’an prochain.' },
        { t: 'La dose reste petite', x: 'Le traitement tient en quelques points de gel au bon endroit, au lieu d’une pulvérisation sur toutes les plinthes.' },
        { t: 'Le jardin est respecté', x: 'Les colonies qui restent dehors sans gêner ne sont pas traitées. Votre pelouse n’est pas une cible.' },
        { t: 'Le devis arrive avant nous', x: 'Photos reçues, prix annoncé par écrit. Vous acceptez, ou non, sans avoir ouvert la porte.' },
        { t: 'Le savoir-faire est certifié', x: 'Le Certibiocide atteste la formation de nos techniciens à l’emploi de ces produits.' },
        { t: 'Le voisinage n’en sait rien', x: 'Demandez un véhicule banalisé au moment de réserver, nous nous garerons sans enseigne.' },
      ],
    },
    attente: {
      titre: 'Une file chez vous à Sartrouville : quoi faire jusqu’à la visite',
      faire: [
        'Filmer la file **dix secondes** : la vidéo montre mieux le sens de circulation.',
        'Coller un bout de **ruban** près du trou, sans le couvrir.',
        'Rentrer le **sac de croquettes** et le sirop dans un bac fermé.',
        'Dégager l’accès au **lave-vaisselle** et au placard de l’évier.',
        'Faire un tour du **garage** et de l’appentis avec une lampe.',
      ],
      eviter: [
        'Tracer une barrière de **craie**, de farine ou de talc.',
        'Injecter de la **mousse expansive** dans l’entrée.',
        'Noyer la terrasse au **tuyau d’arrosage**.',
        'Mélanger une **bombe** et un appât dans la même pièce.',
        'Soulever toutes les **dalles** pour trouver la reine.',
      ],
      note: 'Si la file a élu domicile près de l’évier, suivez les conseils de l’article [se débarrasser des fourmis de cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) en attendant le rendez-vous.',
    },
    tarifsIntro: 'Pour un pavillon sartrouvillois, le devis dépend de la longueur du parcours à inspecter : cuisine seule, garage attenant, terrasse, appentis. En appartement, l’espèce compte davantage, car une pharaon demande un contrôle plus large qu’une fourmi de balcon.',
    garantie: {
      titre: 'Fourmis à Sartrouville : une garantie d’un an sur les zones traitées',
      paras: [
        'Pendant douze mois, si la fourmi traitée reprend sa route dans une zone couverte, vous nous prévenez et nous venons contrôler, puis compléter le traitement. Une simple photo déclenche l’échange. Pas besoin d’attendre que la cuisine soit de nouveau envahie pour nous écrire.',
        'Il arrive qu’une nouvelle venue emprunte un chemin différent : une autre fissure, un pot rapporté d’une jardinerie, une boiserie mouillée depuis. Nous le vérifions sur place, sans vous faire de reproche. Ce que nous vous demandons, c’est de laisser les points d’appât en paix et de signaler le retour assez tôt.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences et bureaux de Sartrouville : couper la route des fourmis sans gêner l’activité',
      intro: 'Des boutiques de la gare aux zones d’activités du Prunay, des Perriers et des Trembleaux, au nord, les horaires et les produits stockés ne se ressemblent pas. Nous adaptons la visite à votre journée de travail.',
      items: [
        { t: 'Boulangeries, épiceries, restaurants', x: 'Recherche de l’entrée dans la réserve, appâts en boîtes loin des denrées, attestation pour vos contrôles au titre du règlement (CE) 852/2004.' },
        { t: 'Syndics et bailleurs', x: 'Colonnes, paliers et logements contigus sont examinés dans la même démarche. Un traitement concerté évite de repousser la pharaon d’un appartement à l’autre.' },
        { t: 'Bureaux et ateliers', x: 'Coin repas, distributeur et vestiaire sont contrôlés. Le passage peut se faire avant l’arrivée des équipes ou un samedi.' },
        { t: 'Ehpad et foyers', x: 'Chambres et offices sont traités sans pulvérisation si la pharaon est en cause, avec des appâts inaccessibles aux résidents.' },
      ],
    },
    prevention: {
      titre: 'Pavillon ou appartement à Sartrouville : cinq façons de décourager la prochaine éclaireuse',
      items: [
        { t: 'Une bande nette au pied des murs', x: 'Gravier propre ou sol nu : sans paillis ni branches contre la façade, la file devient visible et perd son abri.' },
        { t: 'Un garage qui ferme', x: 'Vérifiez le joint bas de la porte avec une lampe posée au sol, dehors. La lumière qui passe montre les jours à combler.' },
        { t: 'Un bois hors d’eau', x: 'Poteaux sur platines, bûches surélevées, tôle réparée : la charpentière cherche l’humide, ne le lui offrez pas.' },
        { t: 'Un évier sec', x: 'Un siphon qui goutte abreuve plus d’un insecte. Resserrez-le et rebouchez le tour du tuyau dans le mur.' },
        { t: 'Un œil en mars', x: 'La première ouvrière du printemps annonce les suivantes. Suivez-la, photographiez son entrée et agissez pendant que la route est encore étroite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Sartrouville (78500) : un appel, une photo, un rendez-vous',
      paras: [
        'Il y a **urgence** quand la file atteint un lit d’enfant, un lieu de soins à domicile ou un comptoir alimentaire, et quand des fourmis ailées sortent d’un plafond. Un trajet qui s’arrête sur la terrasse n’est pas une urgence : vous avez le temps de réfléchir, et nous vous le dirons franchement.',
        'Composez le **07 68 07 72 19**, y compris le soir, le samedi ou le dimanche. Décrivez le parcours comme à un ami : « elles sortent de là, elles vont ici ». Notre **exterminateur** saura déjà par quel bout commencer, et quel appât glisser dans sa mallette.',
      ],
    },
    mairieNote: 'La mairie de Sartrouville s’occupe des espaces publics : une aire de jeux ou un trottoir envahis se signalent auprès d’elle. Pour un jardin privé, un hall ou une gaine d’immeuble, adressez-vous au propriétaire, au bailleur ou au syndic.',
  },
}

export default fiche
