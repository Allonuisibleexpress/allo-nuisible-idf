// Fourmis à Ivry-sur-Seine : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/ivry-sur-seine.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94041', 'Ivry-sur-Seine')
const WIKI_VILLE = wiki('Ivry-sur-Seine', 'géographie, sous-sol et carrières, Seine et crues, climat, quartiers, logement, Ivry Confluences, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Une file noire qui descend d’une jardinière de terrasse jusqu’au plan de travail, au quatrième étage d’un immeuble en gradins ; de minuscules ouvrières couleur paille autour d’un lavabo en janvier ; du sable fin rejeté entre les pavés d’un sentier : à Ivry, ville d’appartements serrée entre la Seine et le plateau, la fourmi dit d’où elle vient à qui sait la regarder. Nous la nommons, puis nous atteignons son nid.',
  societe: {
    titre: 'Société de désinsectisation à Ivry-sur-Seine (94200) : fourmis d’appartement, de terrasse et de bord de Seine',
    paras: [
      'Ivry-sur-Seine loge **65 064 habitants** sur **6,11 km²**, soit **10 641 Ivryens au km²** d’après l’Insee. La commune descend du **plateau de Longboyau** vers la plaine de la **Seine**, qui la borde côté est puis côté nord, jusqu’au confluent avec la Marne. Selon Wikipédia, **87,9 % des logements** y sont des appartements, contre **6,4 %** de maisons. Ici, une piste de fourmis se découvre d’abord dans une cuisine d’immeuble.',
      'Dans un appartement, deux hypothèses s’opposent. Soit les ouvrières montent du dehors, par une façade, un balcon fleuri, une terrasse plantée ou une gaine, et leur nid est dans de la terre ; soit elles n’ont jamais quitté le bâtiment, parce que leur espèce vit au chaud dans les cloisons. Notre **société de désinsectisation** répond à cette question avant de sortir le moindre produit : l’appât, les pièces à traiter et les voisins à prévenir en dépendent.',
      'Nos techniciens partent de **Saint-Maurice**, sur la rive opposée, et entrent dans Ivry par le pont d’Ivry depuis Alfortville ou par les ponts Nelson-Mandela depuis Charenton, en semaine, en soirée ou le dimanche. Les autres nuisibles de la ville ont leur page : [acariens](/acariens/ivry-sur-seine), [punaises de lit](/punaises-de-lit/ivry-sur-seine), [souris](/souris/ivry-sur-seine), [cafards](/cafards/ivry-sur-seine), [nids de guêpes](/destruction-nid-guepes/ivry-sur-seine), et pour les rats la [dératisation à Ivry-sur-Seine](/deratisation/ivry-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '87,9 %', texte: 'des logements d’Ivry sont des appartements (Wikipédia, 2019). Devant une fourmi, on se demande d’abord par où elle entre dans l’immeuble.', source: WIKI_VILLE },
    { valeur: '10 641 hab/km²', texte: 'à Ivry-sur-Seine : des logements empilés et accolés, où une colonie logée dans une cloison peut ressortir chez le voisin du dessus par un passage de canalisation.', source: GEO },
    { valeur: '5 000 à 15 000', texte: 'fourmis noires des jardins composent une même colonie, l’effectif variant avec les saisons. Celles de l’évier n’en sont qu’une infime partie : la reine ne sort jamais.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'pour une ouvrière de fourmi charpentière, la plus massive des fourmis de nos maisons. Elle creuse le bois humide ou abîmé : près des quais, un seuil ou un plancher bas qui a pris l’eau mérite un coup d’œil.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Ivry-sur-Seine : des terrasses du centre aux talus du fort, cinq décors à part',
    intro: 'Six quartiers se partagent Ivry : Petit-Ivry, Centre-ville, Marat-Parmentier, Ivry-Port, Monmousseau-Vérollot et Louis-Bertrand-Mirabeau-Sémard. Pour une colonie, seule compte la matière à portée : terre de jardinière, sable sous dalle, talus, bois humide, cloison chauffée. Cinq décors, cinq façons d’adapter le traitement.',
    zones: [
      {
        nom: 'Le Centre-ville et ses immeubles en gradins',
        texte: 'La rénovation brutaliste des années 1970 a donné au centre ses immeubles anguleux, empilés en gradins, avec des **terrasses plantées** à chaque niveau, des coursives et des parkings. Or un bac en hauteur contient assez de terre pour une colonie de Lasius, qui n’a plus qu’à franchir la porte-fenêtre. Une fourmi noire au cinquième étage ne prouve donc pas qu’il s’agit d’une espèce d’intérieur. Nous inspectons d’abord bacs, pieds de plantes et joints de terrasse, ensuite la cuisine.',
        photo: photoVille('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'Hôtel de ville et immeubles anguleux en gradins au cœur d’Ivry-sur-Seine', 'Les **immeubles anguleux du centre**, près de l’hôtel de ville : sur leurs terrasses plantées, une jardinière peut abriter une colonie de fourmis noires à plusieurs étages du sol.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'Ivry-Port et Ivry Confluences : des résidences neuves près des quais',
        texte: 'Lancé en 2008 pour quinze à vingt ans, le projet **Ivry Confluences** reconstruit l’ancien quartier industriel d’**Ivry-Port**, autour de la place Gambetta, entre les voies ferrées et la Seine, sur environ un cinquième du territoire. Pelouses de pied d’immeuble, dalles neuves, bacs plantés : Tetramorium et Lasius s’y installent vite, creusent sous les revêtements et ressortent par un seuil de rez-de-chaussée.',
        photo: photoVille('ivry-sur-seine', 'ivry-confluences.jpg', 'Immeubles récents du quartier Ivry Confluences près de la place Gambetta', 'Les **résidences récentes d’Ivry Confluences**, vers la place Gambetta : sous les dalles et les pelouses neuves des pieds d’immeubles, les fourmis des gazons trouvent vite leur place.', 'Guillaume70', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ivry_Confluences_Fabien_Gambetta.jpg'),
      },
      {
        nom: 'Monmousseau-Vérollot : résidences et allées d’érables',
        texte: 'Le quartier **Monmousseau-Vérollot** partage son nom avec le **parc Monmousseau**, ses érables et ses allées. Près d’un espace vert, la colonie vit sous la pelouse ou une bordure, et une partie des ouvrières entre au rez-de-chaussée aux beaux jours. Inutile de traiter le parc : il faut couper le chemin entre la terre et la cuisine.',
        photo: photoVille('ivry-sur-seine', 'parc-monmousseau.jpg', 'Les érables et les allées du parc Monmousseau à Ivry-sur-Seine', 'Les **allées du parc Monmousseau** : les fourmis y travaillent le sol sans gêner personne, jusqu’au jour où elles gagnent un logement voisin.', 'Mama citta 94', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Monmousseau_(Ivry-sur-Seine).jpg'),
      },
      {
        nom: 'Le plateau, le fort et ses talus exposés',
        texte: 'Côté plateau, le **calcaire grossier** a été extrait en carrières jusqu’au début du XXe siècle ; une cave-carrière a été redécouverte en 1983 avenue du Général-Leclerc. Autour du **fort d’Ivry**, la promenade du Fort déroule des pelouses en pente bien exposées, terrain rêvé pour les colonies de plein air. Dans les maisons et petits immeubles du plateau, les caves profondes et leurs boiseries humides intéressent plutôt la charpentière.',
        photo: photoVille('ivry-sur-seine', 'promenade-du-fort.jpg', 'La pelouse en pente, les bancs et les grands arbres de la promenade du Fort à Ivry-sur-Seine', 'La **promenade du Fort** et sa pelouse en pente : un sol chauffé par le soleil, que les colonies apprécient et qui ne pose problème qu’au contact des habitations.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Fort_-_Ivry-sur-Seine_(FR94)_-_2021-03-09_-_2.jpg'),
      },
      {
        nom: 'Les sentiers entre murs de pierre et pavillons',
        texte: 'Ivry garde un réseau de **sentiers** étroits, comme ceux des Herbeuses ou des Œillets, pavés ou bordés de vieux murs, de haies et de pavillons : c’est là que se trouve une partie des maisons individuelles de la ville. Pavés disjoints, joints de pierre creusés, portillons et abris de bois : Tetramorium niche entre les pavés, Lasius longe le mur jusqu’au seuil, et la charpentière s’installe si une porte d’abri ou un appui de fenêtre reste mouillé.',
        photo: photoVille('ivry-sur-seine', 'sentier-des-oeillets.jpg', 'Le sentier des Œillets entre un mur de pierre et une haie à Ivry-sur-Seine', 'Le **sentier des Œillets**, entre mur de pierre et haie : joints creux et pieds de murs servent de nid et de chemin aux fourmis jusqu’aux pavillons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_%C5%92illets_-_Ivry-sur-Seine_(FR94)_-_2021-03-09_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Ivry-sur-Seine : reconnaître les 4 espèces avant de traiter',
    intro: 'Taille, couleur, lieu du nid, goût pour le sucre ou les protéines : rien n’est commun aux quatre fourmis que nous croisons en ville. Posez une pièce de monnaie près de l’insecte, faites une photo nette et comparez, car c’est elle qui guide le choix de l’appât. Pour la vie d’une colonie : [fourmis, mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Longue de **3 à 5 mm**, d’un brun presque noir, elle vit en colonies de **5 000 à 15 000 individus** autour d’une reine qui atteint une **vingtaine d’années**. Son nid est dans la terre : pelouse, pied de mur, dessous de dalle et, à Ivry, jardinière de terrasse. Vers les miettes et le sucre, elle trace une colonne régulière qui reprend chaque jour le même itinéraire.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Ivry, elle peut nicher dans la terre d’une terrasse plantée du centre comme sous les pavés d’un sentier.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Elle mesure entre **1,5 et 2,5 mm**, couleur paille claire, et se repère surtout en troupe sur un carrelage blanc. Elle passe ses douze mois à l’intérieur de **bâtiments chauffés** : immeubles d’habitation, résidences, hôpitaux. Un spray abat quelques ouvrières sans toucher au nid ; seul un gel adapté, posé dans chaque logement concerné, la fait reculer.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon**, couleur paille : dans un immeuble chauffé d’Ivry, c’est l’espèce à reconnaître quand une piste tient bon en plein hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ses ouvrières mesurent **7 à 15 mm**, sa reine environ **19 mm**. Elle ne se nourrit pas de bois : elle y taille des galeries pour loger la colonie, à condition qu’il soit **humide ou déjà abîmé**. Les ailés quittent le nid surtout en **mai et juin**, parfois encore en août. Un petit tas de sciure au pied d’une plinthe, d’un seuil ou d’une porte d’abri est l’indice le plus parlant.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : près des quais de Seine ou dans une cave du plateau, elle désigne un bois resté humide.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite, **brun foncé**, elle peuple pelouses, **dalles** et **pavés**. Ses galeries rejettent de minuscules cônes de sable dans les joints, signe d’une colonie installée dessous. Dehors, elle ne dérange personne ; elle devient gênante quand un seuil fendu ou une fissure de dallage lui ouvre un rez-de-chaussée.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons**, sous les dalles neuves d’Ivry Confluences comme entre les pavés des sentiers ivryens.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Ivry-sur-Seine : un sous-sol de carrières, une Seine qui monte et des hivers au chaud',
    paras: [
      'Le sous-sol ivryen superpose remblais, alluvions, argile, marnes, calcaires et sables, sur un socle de craie ; dans la plaine affleure le **sable du lit de la Seine**. De petits monticules de sable fin sur une allée y trahissent une colonie, sans justifier pour autant un traitement. Pour l’université du Kentucky, ces fourmis de plein air rendent service en ameublissant la terre et en décomposant les débris ; on n’intervient que lorsqu’elles pénètrent dans la maison ou abîment quelque chose.',
      'La Seine connaît des **crues importantes** : celle de **1910**, tenue pour centennale, a durement frappé Ivry, et la dernière grande montée date de **1956**. Les barrages-réservoirs construits depuis en amont ont réduit les petites et moyennes crues. Mais dans le bâti ancien proche des quais, un plancher bas, une solive de cave ou un bas de porte qui a connu l’eau reste un bois fragile, celui que recherche la charpentière.',
      'Le climat, classé **océanique altéré** par Météo-France, réserve à Ivry des hivers froids et des printemps peu arrosés. Si des ouvrières circulent encore en janvier au troisième ou au huitième étage, leur nid a toutes les chances d’être au chaud dans le bâtiment, et la pharaon devient le premier suspect. Wikipédia signale aussi que les services municipaux prennent chaque année plus d’une vingtaine d’arrêtés d’insalubrité : fissures et boiseries humides y ouvrent la voie aux insectes.',
      'Au printemps et en été, les colonies lâchent leurs **fourmis ailées**, reines et mâles partis fonder ailleurs. S’ils surgissent chaque matin du même coffre de volet ou du même placard, le nid se trouve dans l’appartement : gardez-en quelques-uns dans un bocal pour l’identification. File partie de l’évier ? Voir [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Ivry-sur-Seine (94200) : quatre temps, de l’étage jusqu’au nid',
    etapes: [
      { t: 'La fourmi en photo', x: 'Photographiez une ouvrière près d’une pièce de monnaie, puis le lieu où passe la file. Couleur, taille et emplacement suffisent en général à distinguer la Lasius d’une terrasse, la pharaon d’un immeuble chauffé, la charpentière d’un bois humide ou la Tetramorium des dalles. Le tarif suit : **dès 120 € TTC** en appartement, sur devis gratuit au-delà ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Le chemin des ouvrières', x: 'Sur place, le technicien remonte la file jusqu’à son point d’entrée : joint de plinthe, passage de tuyau sous l’évier, boîtier électrique, rail de porte-fenêtre. En immeuble, il examine gaines et colonnes ; sur une terrasse, les bacs et les joints du sol ; dans un pavillon, les pavés, les murets et les boiseries.' },
      { t: 'Le gel porté jusqu’à la reine', x: 'Nous déposons un **gel appât de qualité professionnelle, sélectionné selon l’espèce**, en gouttes minuscules sur le parcours. Les fourrageuses l’emportent dans la colonie, où il circule de bouche en bouche jusqu’au couvain et à la reine : c’est ainsi que l’on obtient l’élimination de la colonie. Un nid accessible (jardinière, dessous de dalle, boiserie) reçoit en plus un traitement direct. Techniciens certifiés **Certibiocide**.' },
      { t: 'Calfeutrage, suivi, garantie', x: 'Nous refermons les passages simples et listons les autres pour le syndic. En général, la baisse se voit sous **48 h**, mais venir à bout de toute la colonie demande parfois plusieurs semaines : un second passage est prévu si besoin. **Garantie 1 an** et attestation écrite, à remettre à votre propriétaire, à votre gestionnaire ou à un inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Ivry-sur-Seine (94200) : cinq situations ivryennes',
    cas: [
      { t: 'Une file noire qui descend d’une terrasse plantée', x: 'Dans un immeuble en gradins du centre, les fourmis traversent le séjour depuis la porte-fenêtre. La colonie vit dans un bac de la terrasse. Nous traitons le bac, posons le gel sur la piste intérieure, et vous montrons quel joint ou quel rail calfeutrer pour fermer le passage.' },
      { t: 'Des fourmis dès la première année dans une résidence neuve', x: 'À Ivry Confluences, un rez-de-chaussée voit des fourmis brunes sortir sous la plinthe : les dalles neuves du pied d’immeuble abritent une colonie de Tetramorium. Appât à l’entrée, joint du seuil signalé au gestionnaire, et vérification des logements voisins du même niveau.' },
      { t: 'De toutes petites fourmis jaunes en plein hiver', x: 'Elles longent la baignoire, ressortent d’une prise, et la voisine du dessus en voit également. Tout désigne la pharaon, qui vit dans les murs. Gel sans la moindre pulvérisation, puis un compte rendu adressé au gestionnaire de l’immeuble, à qui revient le traitement de tous les logements concernés.' },
      { t: 'Une boulangerie près de la station Mairie d’Ivry', x: 'Une piste traverse le fournil jusqu’aux sacs de sucre. Intervention avant l’ouverture, gel posé loin des plans de travail et des denrées, passage de câble colmaté, attestation pour l’hygiène : la boutique ouvre à l’heure.' },
      { t: 'De la sciure sous la porte d’un abri, sur un sentier', x: 'Au fond d’un jardinet, de grosses fourmis sombres sortent du bas d’une porte en bois : la charpentière creuse un bois resté humide. Nous traitons la galerie, puis expliquons quelle pièce remplacer et comment éloigner l’eau, sans quoi une autre colonie prendra la place.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Ivry-sur-Seine : locataire, bailleur ou syndic, qui règle le traitement ?',
    paras: [
      'D’après Wikipédia, **30,6 %** seulement des Ivryens possèdent leur logement (45,1 % à l’échelle du Val-de-Marne) : la question du payeur concerne donc une large part des foyers. L’article 6 de la loi du 6 juillet 1989 impose au bailleur de louer un logement **décent**, ce qui exclut la présence d’animaux nuisibles comme de parasites, précise service-public.fr. Des fourmis déjà là à l’entrée dans les lieux, ou entrées par un défaut du bâtiment (joints ouverts, boiserie pourrie), relèvent en principe du **propriétaire**.',
      'Les logements sociaux forment **30,6 %** des résidences principales ivryennes en 2019. Dans ces résidences comme en copropriété, une colonie de pharaon qui circule par les gaines dépasse vite un seul appartement : l’organisation d’une intervention globale revient alors au **bailleur** ou au **syndic**, la part consacrée aux parties communes pouvant être répercutée en charges récupérables. À l’inverse, quelques fourmis apparues en cours de bail dans votre seule cuisine relèvent en principe de l’entretien courant, donc du locataire.',
      'Propriétaire d’un pavillon sur un sentier, vous réglez vous-même l’intervention ; un commerce alimentaire doit, lui, prouver sa maîtrise des nuisibles (règlement (CE) 852/2004). Sur notre attestation figurent l’espèce identifiée, les pièces traitées et les points d’entrée relevés, de quoi étayer un courrier ([qui paie les nuisibles quand on loue ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination d’une colonie de fourmis dans un appartement ivryen ?', a: 'Un traitement anti-fourmis en appartement revient **dès 120 € TTC**. Pavillon, terrasse plantée, commerce ou immeuble entier : devis gratuit sur photos, sans déplacement ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite un immeuble en gradins du centre avec une terrasse plantée : les fourmis viennent-elles de mes bacs ?', a: 'C’est la piste à vérifier en premier si elles sont brun-noir et mesurent entre 3 et 5 mm : la terre d’une jardinière suffit à une colonie de Lasius. Soulevez un bac, regardez le pied des plantes et les joints de la terrasse. Des fourmis minuscules et jaune pâle viendraient plutôt du bâtiment lui-même.' },
    { q: 'Notre résidence d’Ivry Confluences est neuve et nous avons déjà des fourmis : est-ce normal ?', a: 'Cela arrive : pelouses et dalles fraîchement posées au pied des immeubles sont vite colonisées par la fourmi des gazons ou la fourmi noire. Prévenez le syndic ou le gestionnaire, surtout si plusieurs rez-de-chaussée sont touchés. Nous posons l’appât aux entrées et indiquons les joints de seuil à reprendre.' },
    { q: 'Locataire d’un logement social à Ivry-Port, je vois des fourmis jaunes même en hiver : à qui m’adresser ?', a: 'Écrivez au bailleur en joignant photos et dates d’observation. Des fourmis actives en hiver dans un immeuble chauffé font penser à la pharaon, dont les colonies occupent d’ordinaire plusieurs logements. Le traitement doit alors couvrir toute la cage d’escalier, voire l’immeuble, et non un appartement isolé.' },
    { q: 'Ma maison donne sur un sentier pavé et du sable fin s’accumule entre les pavés : faut-il traiter ?', a: 'Non, du moment que la colonie reste à l’extérieur. Ce sable est le déblai de ses galeries, en général celles d’une fourmi des gazons. Un coup de balai suffit. Nous intervenons si elle passe sous la porte, s’installe sous une terrasse en bois ou gagne la cuisine.' },
    { q: 'Mon rez-de-chaussée près des quais de Seine a un vieux plancher : la fourmi charpentière peut-elle s’y installer ?', a: 'Oui, si le bois est **humide ou abîmé** : c’est le seul qu’elle creuse, et les crues de 1910 et 1956 ont marqué le bâti ancien du bord de l’eau. Guettez un petit tas de sciure au pied d’une plinthe ou d’un seuil, et des ouvrières sombres et massives (7 à 15 mm). Envoyez une photo : nous vous dirons si un déplacement se justifie.' },
    { q: 'J’ai une cave sur le plateau, près des anciennes carrières : des fourmis peuvent-elles y nicher ?', a: 'Une cave sèche intéresse peu les fourmis. Une cave humide, avec une étagère, une porte ou une solive en bois qui pourrit, peut en revanche attirer la charpentière. Si de la sciure fine apparaît au pied d’une boiserie, un traitement du bois creusé s’impose, avec la réparation des infiltrations.' },
    { q: 'Je tiens un restaurant près de la place Gambetta : pouvez-vous intervenir sans fermer ?', a: 'C’est notre façon de faire : le technicien passe avant la mise en place ou une fois la salle fermée, dépose le gel hors des zones de préparation et referme les traversées de câbles et de canalisations. Véhicule banalisé sur demande, attestation à présenter en cas d’inspection (règlement (CE) 852/2004).' },
    { q: 'Étudiant en colocation près de la gare RER d’Ivry, j’ai des fourmis dans la cuisine : que faire en attendant ?', a: 'Enfermez le sucré dans des boîtes, videz la poubelle chaque soir, ne pulvérisez rien et prévenez le propriétaire par écrit. Si la colocation règle elle-même, un appartement se traite **dès 120 € TTC**.' },
    { q: 'Des fourmis volantes sur mon balcon côté parc des Cormailles au printemps : d’où viennent-elles ?', a: 'Sans doute des pelouses voisines : à la belle saison, reines et mâles s’envolent pour fonder de nouvelles colonies. L’alerte, ce sont des ailés qui émergent chez vous, toujours au même endroit, un matin après l’autre. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) aide à faire la différence.' },
    { q: 'Comment les fourmis arrivent-elles au dixième étage d’une tour ?', a: 'Deux cas. Noires, elles grimpent depuis un balcon fleuri, une terrasse ou le long d’une gaine, à partir d’un nid dans de la terre. Minuscules et couleur paille, elles vivent dans le bâtiment : c’est le portrait de la pharaon, qui circule dans les cloisons et les gaines des immeubles chauffés.' },
    { q: 'Une urgence fourmis un dimanche soir à Ivry : est-ce possible ?', a: 'Oui : nous intervenons sept jours sur sept, y compris en soirée, et une vraie urgence (chambre de bébé, cuisine avant inspection) passe en tête. Un appel au **07 68 07 72 19** ou une photo sur WhatsApp, et nous fixons un horaire avec le prix.' },
    { q: 'Le fumigène que j’ai acheté n’a rien changé : pourquoi ?', a: 'Selon l’université du Kentucky, ces aérosols qui se vident seuls dans la pièce ne touchent pas les insectes réfugiés dans les fentes et les cloisons, donc ni le nid ni la reine. Le produit resté sur la piste peut même détourner les fourmis de l’appât.' },
    { q: 'Au bout de quel délai la cuisine est-elle débarrassée des fourmis ?', a: 'Comptez en général **48 h** pour voir la différence. D’après l’université de Californie, un appât fait chuter le nombre de fourmis en 5 à 10 jours, alors que la colonie entière peut résister plusieurs semaines. Des ouvrières attroupées sur le gel au début, c’est normal : elles le transportent.' },
    { q: 'Le gel posé chez moi est-il accessible à mon chat ou à mon enfant ?', a: 'Il est déposé en quantités infimes au fond des fentes, sous l’électroménager ou dans des boîtiers fermés. Dites-nous au téléphone si un bébé ou un animal vit au logement : le technicien choisira ses emplacements en conséquence et vous les indiquera en partant. Ensuite, n’y touchez pas.' },
    { q: 'Comment faire la différence entre une fourmi pharaon et une fourmi noire des jardins ?', a: 'La pharaon est jaune pâle et ne dépasse pas 2,5 mm ; la Lasius est brun-noir et nettement plus grande. L’une reste dans les bâtiments chauffés toute l’année, l’autre niche dans la terre et disparaît presque l’hiver. Les photos de notre page [les espèces de fourmis](/fourmis) aident à trancher.' },
    { q: 'Fourmis ou jeunes cafards dans ma cuisine : comment savoir ?', a: 'Regardez la silhouette : la fourmi est pincée entre thorax et abdomen, porte des antennes coudées et avance à la queue leu leu. Le jeune cafard, large et aplati, détale vers l’ombre à la moindre lumière. Pour lui, la méthode n’est pas la même : voir notre page [cafards à Ivry-sur-Seine](/cafards/ivry-sur-seine).' },
    { q: 'Les fourmis reviennent l’été suivant : la garantie joue-t-elle ?', a: 'Oui, elle court **un an**. Si la même espèce se remontre dans les pièces traitées, le technicien revient, cherche la cause et reprend le traitement. Seule condition : ne rien vaporiser sur l’appât et nous appeler sans attendre.' },
    { q: 'Intervenez-vous dans les communes qui bordent Ivry ?', a: 'Oui. Outre Paris au nord, Ivry touche cinq communes que nous couvrons toutes : [Charenton-le-Pont](/fourmis/charenton-le-pont) et [Alfortville](/fourmis/alfortville), sur l’autre rive de la Seine, [Vitry-sur-Seine](/fourmis/vitry-sur-seine) au sud, [Villejuif](/fourmis/villejuif) et [Le Kremlin-Bicêtre](/fourmis/le-kremlin-bicetre) à l’ouest.' },
    { q: 'Par quel moyen demander un devis fourmis à Ivry-sur-Seine ?', a: 'Le plus rapide : deux photos sur WhatsApp, l’une de l’insecte, l’autre de son passage. Vous pouvez aussi téléphoner au **07 68 07 72 19**. En retour, nous indiquons l’espèce probable, la méthode envisagée et un montant écrit, sans frais ni engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Ivry-sur-Seine (94200) : 7 points à retenir',
      points: [
        '**Tarif** : à partir de 120 € TTC en appartement ; pavillon, terrasse, commerce ou immeuble sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Ville d’appartements** : on commence par savoir si la fourmi monte du dehors ou vit dans l’immeuble.',
        '**Terrasses plantées** : une jardinière en étage peut abriter une colonie de fourmis noires.',
        '**Quatre espèces** : Lasius des jardins, pharaon d’intérieur, charpentière des bois mouillés, Tetramorium des dalles.',
        '**Un gel pour la reine**, et ni bombe ni fumigène avant notre venue.',
        '**Plusieurs logements touchés** : écrire au bailleur ou au syndic.',
        '**Garantie 1 an**, attestation, passages 7j/7 au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Mensurations des ouvrières, effectifs des colonies, vitesse d’action des appâts : ces données proviennent de travaux universitaires et d’encyclopédies ; les chiffres sur Ivry, de l’Insee et de Wikipédia. Chaque source figure en bas de page.',
    interventionNote: 'Pas sûr qu’il s’agisse de fourmis ? Notre [outil d’identification des nuisibles](/identifier-nuisible) vous oriente en quelques questions, et la page [traitement des fourmis](/services/fourmis) décrit notre méthode pas à pas.',
    methodes: {
      titre: 'Gel, nid, joints et coordination : nos méthodes contre les fourmis à Ivry',
      intro: 'Une colonie dans une jardinière du centre, une pharaon dans les gaines d’une résidence, une charpentière dans la porte d’un abri : trois nids différents, trois façons de les atteindre.',
      items: [
        { t: 'Un appât qui correspond au menu', x: 'Sucre ou protéines : la colonie ne réclame pas la même chose selon l’espèce et la saison. Le gel est choisi en fonction, puis déposé en gouttes que les fourrageuses ramènent au couvain.' },
        { t: 'Le nid traité à la source', x: 'Bac de terrasse, dessous de dalle, pied de muret, boiserie creusée : dès que le technicien **Certibiocide** localise le nid, il l’attaque sur place, sans attendre l’effet du gel.' },
        { t: 'Les passages refermés', x: 'L’université du Kentucky conseille de suivre la piste jusqu’à l’entrée, puis de calfeutrer seuils, bas de fenêtres et passages de tuyaux ou de câbles. Nous repérons ces points pendant la visite et vous indiquons comment les fermer.' },
        { t: 'Le traitement d’immeuble', x: 'Face à la pharaon, s’occuper d’un seul logement repousse la colonie quelques mètres plus loin. Nous proposons au gestionnaire une campagne coordonnée : appartements signalés, puis gaines et locaux communs, chaque logement recevant son propre rapport.' },
        { t: 'L’humidité et les abords', x: 'Gouttière qui déborde, joint de terrasse fendu, paillage collé au mur : nous signalons ce qui attire ou guide les fourmis. L’université de Californie recommande d’éloigner végétation et paillage des façades.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Ivry-sur-Seine : six raisons de confier le traitement à notre société de désinsectisation',
      items: [
        { t: 'Un montant annoncé d’emblée', x: 'À partir de 120 € TTC en appartement ; ailleurs, chiffrage écrit et gratuit, réalisé sur photo.' },
        { t: 'L’œil sur l’immeuble', x: 'Terrasses, gaines, colonnes, parties communes : nous cherchons le nid là où il est, pas seulement chez vous.' },
        { t: 'L’espèce identifiée', x: 'Fourmi noire, pharaon, charpentière ou fourmi des gazons : à chacune son appât et ses cachettes.' },
        { t: 'La reine dans le viseur', x: 'Nous travaillons pour que la colonie disparaisse, pas pour gagner trois jours de répit.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels, doses minimes posées hors de portée.' },
        { t: 'Une base à quelques minutes', x: 'De Saint-Maurice, nous revenons contrôler à Ivry sans délai, du plateau jusqu’à Ivry-Port.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Ivry : les bons gestes et les erreurs à éviter',
      faire: [
        'Ranger **sucre, confiture, miel** et céréales dans des boîtes qui ferment bien.',
        'Retirer la **gamelle** de l’animal entre deux repas.',
        'Repérer l’**heure** où la colonne est la plus fournie et la fente où elle s’engouffre.',
        'Faire une photo nette d’une ouvrière posée près d’une **pièce**.',
        'En immeuble, interroger le **palier** : les voisins ont-ils les mêmes visiteuses ?',
      ],
      eviter: [
        'Vaporiser une **bombe** insecticide sur la piste.',
        'Déclencher un **fumigène** dans le logement.',
        'Laver le passage à la **Javel** ou au vinaigre la veille du rendez-vous.',
        'Disperser des **pièges du commerce** dans toutes les pièces.',
        'Colmater la fente au mastic avant le diagnostic : la colonie ouvrirait une autre porte.',
      ],
      note: 'Des ailés sortent d’un mur ? Lisez [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) avant de toucher à quoi que ce soit.',
    },
    tarifsIntro: 'À Ivry-sur-Seine, trois éléments fixent le montant : l’espèce en cause, l’étendue des lieux à traiter (une cuisine, un appartement, un immeuble) et la présence d’une terrasse ou d’un jardin. Vous le connaissez sur photo, avant notre venue.',
    garantie: {
      titre: 'Fourmis revenues à Ivry-sur-Seine ? Ce que couvre notre garantie',
      paras: [
        'Un retour s’explique toujours : appartement voisin oublié alors que la pharaon occupe l’immeuble, nouvelle colonie montée d’une terrasse ou d’une pelouse, bois qui n’a jamais séché, ou coup de bombe sur le gel, qui a privé le nid de sa dose.',
        'Pendant **un an**, toute réapparition de la même espèce dans les pièces traitées nous fait revenir : constat, recherche de la cause, nouveau traitement. Lorsque la colonie descend des parties communes ou arrive d’un logement mitoyen, notre rapport écrit appuie votre demande auprès du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, commerces et établissements d’Ivry : un plan contre les fourmis',
      intro: 'Résidences sociales, copropriétés neuves d’Ivry Confluences, commerces du centre, grands établissements comme l’hôpital Charles-Foix : à chaque lieu sa contrainte, et pour chaque visite un document daté.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Logements signalés d’abord, puis halls, caves, gaines et terrasses communes ; rapport par logement, indispensable face à une pharaon.' },
        { t: 'Restaurants et commerces de bouche', x: 'Centre-ville, place Gambetta, abords des stations : traitement hors service, gel loin des denrées, attestation pour vos contrôles (règlement (CE) 852/2004).' },
        { t: 'Gestionnaires de résidences neuves', x: 'Pieds d’immeubles, dalles et bacs fraîchement aménagés : diagnostic, appâts aux entrées et liste des joints à reprendre.' },
        { t: 'Établissements recevant du public', x: 'Bâtiments chauffés en continu, cuisines collectives : espèce confirmée avant d’agir, gel discret, horaires choisis avec vous, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les fourmis loin de chez vous à Ivry',
      items: [
        { t: 'Les terrasses', x: 'Surélevez les bacs, ne laissez pas de terre au contact de la porte-fenêtre, refaites les joints fendus du sol.' },
        { t: 'Les joints intérieurs', x: 'Mastiquez le pourtour des canalisations, les fentes de plinthe et le tour des boîtiers électriques.' },
        { t: 'Les bois', x: 'Faites réparer fuites et gouttières, aérez la cave, remplacez toute boiserie qui reste humide.' },
        { t: 'La cuisine', x: 'Un coup d’éponge après chaque repas, le sucrier fermé, les fruits mûrs rangés au réfrigérateur.' },
        { t: 'Le voisinage', x: 'Prévenez le gestionnaire dès qu’une nouvelle colonne apparaît sur le palier ou dans le hall.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Ivry-sur-Seine (94200) : un exterminateur en route depuis Saint-Maurice',
      paras: [
        'Des fourmis dans un berceau, une cuisine de restaurant envahie la veille d’une inspection, des ailés qui jaillissent d’une plinthe : en cas d’**urgence**, votre appel passe avant le reste du planning, en soirée et le week-end compris.',
        'Écrivez-nous sur WhatsApp avec une photo, ou appelez le **07 68 07 72 19** : nous revenons vers vous avec un prix et un horaire. L’**exterminateur** traverse la Seine avec des gels adaptés aux quatre espèces rencontrées à Ivry.',
      ],
    },
    mairieNote: 'À Ivry-sur-Seine, des fourmis qui sortent du hall, de la cave ou d’une gaine commune relèvent du bailleur ou du syndic : un courrier daté est la première démarche. Un nid dans un square, un parc ou un équipement municipal se signale à la mairie, responsable de ses espaces.',
  },
}

export default fiche
