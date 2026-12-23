import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Versailles (78000), refonte du 23/12/2026. Fil de la page : les matières (pavé, pierre, bois, terre en pot, gaine chauffée).
// Faits sur la ville : geo.api (78646 : 84 095 habitants, 26,15 km²), Insee RP 2023 (43 246 logements, 38 348 appartements soit 88,7 %,
// 4 363 maisons, 20 224 résidences principales de 1946 à 1990 = 10 115 + 10 109, 17 hôtels et 872 chambres, 50,8 % de locataires) et
// article Wikipédia du dossier derat-blocs (cuvette aux sols sableux à base argileuse, trois avenues bordées de platanes, damier, huit
// quartiers, travail du bois aux Chantiers, Satory en immeubles, ru de Marivel couvert, secteur sauvegardé, communes limitrophes).
// Aucune commune limitrophe n’a de page fourmis : noms sans lien. Page /fourmis/yvelines absente.
// Écartés : « caves voûtées » (sans source), effectif de Satory, emplacement du chemin aux bambous, présence de fourmis dans un lieu nommé,
// lien entre sol sableux et nombre de colonies (non sourcé).
const GEO = geo('78646', 'Versailles')
const WIKI_VILLE = wiki('Versailles', 'cuvette et sols, avenues de platanes, plan en damier, huit quartiers, origine du nom des Chantiers, Satory, espaces verts, secteur sauvegardé, communes limitrophes')
const INSEE_VER = { label: 'Insee, dossier complet, Versailles (78646) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78646' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un petit cône de sable entre deux pavés, une pincée de sciure sous une fenêtre, des grains jaunes qui marchent sur un carrelage tiède : à Versailles, la matière trahit la fourmi. Nous partons de cet indice pour nommer l’espèce, puis nous plaçons l’appât que ses ouvrières rapporteront à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Versailles (78000) : pavé, pierre ou bois, où loge la fourmi ?',
    paras: [
      'Versailles a été bâtie dans une **cuvette** aux sols sableux, posés sur une base argileuse, et ce site était marécageux à l’origine (Wikipédia). Pour qui cherche des fourmis, cette phrase de géographe a un intérêt pratique : elle invite à regarder par terre. Les fourmis du dehors rejettent les grains qu’elles déplacent, et un petit tas clair au bord d’un pavé ou d’une dalle montre l’endroit où elles travaillent. Notre **société de désinsectisation** commence par ce genre de détail, avant d’ouvrir la moindre cartouche de gel.',
      'La ville compte **84 095 habitants** et **43 246 logements**, dont **38 348 appartements** et **4 363 maisons** (Insee, 2023). Tous n’ont pas affaire à la même visiteuse. Au rez-de-chaussée d’une cour, la file peut venir du sol. Sous un toit, un bois qui a pris l’eau mérite d’être sondé. Dans une résidence bien chauffée, une minuscule fourmi pâle peut vivre en toute saison sans jamais voir un brin d’herbe. Trois situations, trois recherches, trois appâts.',
      'Nos techniciens titulaires du **Certibiocide** partent de Saint-Maurice et se déplacent tous les jours, y compris le soir et le week-end. Ils s’occupent aussi des autres insectes de la maison : la page [cafards à Versailles](/cafards/versailles) concerne les bêtes brunes et plates qui filent sous l’évier, et la page [nids de guêpes à Versailles](/destruction-nid-guepes/versailles) les va-et-vient d’insectes ailés sous une tuile. Pour les fourmis, restez ici : tout se joue au ras du sol.',
    ],
  },
  chiffres: [
    { valeur: '88,7 %', texte: 'des logements versaillais sont des appartements (Insee, 2023). Dans un immeuble, la question n’est pas seulement « où est le nid ? », mais aussi « chez qui passe la file ? ».', source: INSEE_VER },
    { valeur: '20 224', texte: 'résidences principales achevées entre 1946 et 1990, soit plus d’une sur deux (Insee, 2023). Versailles ne se résume donc pas à ses vieilles pierres : les gaines, les colonnes d’eau et les paliers d’immeubles d’après-guerre comptent aussi dans notre enquête.', source: INSEE_VER },
    { valeur: '5 000 à 15 000', texte: 'fourmis dans une colonie de Lasius niger, selon la saison. Les vingt ouvrières alignées sur votre évier n’en sont qu’un échantillon : les écraser ne change rien au nid.', source: WIKI_LASIUS },
    { valeur: '1,5 à 2,5 mm', texte: 'la longueur d’une ouvrière pharaon. Sur un marbre clair, elle passe pour une miette ; c’est son déplacement en file qui finit par attirer l’œil.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Versailles : cinq décors, cinq matières à examiner',
    intro: 'La partie urbanisée réunit huit quartiers, hors domaine du château (Wikipédia). Nous ne les classons pas du plus au moins touché, personne n’a compté les colonies. Nous vous montrons plutôt où poser les yeux, selon que votre adresse donne sur un mur ancien, une avenue plantée, un jardin ou un bois.',
    zones: [
      {
        nom: 'Saint-Louis : le vieux mur et l’arbre qui s’y appuie',
        texte: 'Le quartier Saint-Louis abrite la cathédrale, la salle du Jeu de paume et le Potager du Roi (Wikipédia). Chez un particulier, un fruitier ou une vigne palissés sur un mur de clôture créent une situation classique : la plante sert d’escalier entre la terre et l’appui de la fenêtre. Nous regardons alors trois choses, le pied du mur, les joints creusés et le premier rameau qui touche la maçonnerie. Décoller la végétation de quelques centimètres prive la file de sa rampe.',
        photo: photoVille('versailles', 'pommier-mur.jpg', 'Les branches d’un pommier palissé contre un vieux mur de pierre au Potager du Roi de Versailles', 'Un **pommier palissé** au Potager du Roi. Chez vous, une plante conduite ainsi contre un mur peut servir de passerelle vers une fenêtre.', 'Akarikurosaki', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pommier_sur_le_mur_du_Potager_du_Roi.jpg'),
      },
      {
        nom: 'Notre-Dame : la boutique, l’arrière-cour et l’étage',
        texte: 'Rue de la Paroisse, rue Hoche, rue du Maréchal-Foch, place du Marché-Notre-Dame et ses halles : le quartier concentre les rues les plus commerçantes de la ville (Wikipédia). Une pâtisserie, une épicerie ou un salon de thé offre du sucre à longueur de journée. Quand un logement situé au-dessus voit arriver des fourmis, nous vérifions donc les deux niveaux : la réserve en bas, la cuisine en haut, et la colonne d’eau qui les relie peut-être.',
        photo: photoVille('versailles', 'notre-dame-fronton.jpg', 'Le fronton et l’horloge à cadran bleu de l’église Notre-Dame de Versailles, surmontés d’un lanternon', 'L’**église Notre-Dame** a donné son nom au quartier. Entre commerce et logement, nous comparons les deux étages avant de choisir l’appât.', 'Romainbehar', 'CC0', 'https://commons.wikimedia.org/wiki/File:Versailles_-_%C3%89glise_Notre-Dame_-_Fronton_et_horloge.jpg'),
      },
      {
        nom: 'Les trois avenues et les Chantiers : pavés, platanes et bureaux',
        texte: 'De la place d’Armes partent trois larges avenues bordées de platanes : Paris au centre, Saint-Cloud au nord, Sceaux au sud (Wikipédia). Les joints d’un trottoir pavé et les pelouses d’un alignement sont le domaine ordinaire des petites fourmis de surface ; tant qu’elles y restent, personne n’a besoin de nous. Le sujet change si une file franchit la porte d’un hall ou d’un bureau en rez-de-chaussée. Nous cherchons alors le seuil disjoint, pas l’arbre.',
        photo: photoVille('versailles', 'avenue-pelouses.jpg', 'Avenue très large encadrée de doubles rangées d’arbres et de pelouses, avec un trottoir pavé, à Versailles', 'L’**avenue de Paris**, ses pelouses et sa bordure de pavés : dehors, une fourmi est chez elle. Nous traitons à partir du seuil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Paris_-_Versailles_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'Montreuil, Porchefontaine, Clagny-Glatigny : terrasses et murets',
        texte: 'Porchefontaine et Clagny-Glatigny sont décrits comme essentiellement résidentiels, et Montreuil garde sa rue commerçante (Wikipédia). Si vous y avez un bout de jardin, faites le tour des bordures : dessous de pots, première marche du perron, planche posée sur la terre, joint entre la terrasse et la façade. Une haie dense collée à un soubassement cache aussi très bien une file. Les bambous, les lierres et les paillis se taillent ou se reculent, la fissure qu’ils masquaient se rebouche.',
        photo: photoVille('versailles', 'chemin-bambous.jpg', 'Sentier en gravier entre une haie de bambous et un vieux mur de moellons, à Versailles', 'Une **haie de bambous**, un sentier et un mur de moellons à Versailles : au pied d’une façade, la végétation cache les joints ouverts.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Belv%C3%A9d%C3%A8re_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
      {
        nom: 'Jussieu, Picardie, Satory : l’immeuble près des arbres',
        texte: 'Au nord-est, le secteur Bernard-de-Jussieu, Petits-Bois et Picardie est surtout résidentiel ; au sud-ouest, l’habitat de Satory se compose uniquement d’immeubles ; la forêt de Fausses-Reposes borde la commune vers l’est (Wikipédia). Le réflexe serait d’accuser les bois. Il est trompeur : une fourmi de sous-bois n’a guère de raison de monter au troisième étage. Dans un collectif, nous regardons d’abord les gaines, la salle d’eau et le palier, puis le bas de façade.',
        photo: photoVille('versailles', 'fausses-reposes.jpg', 'Un chemin de terre entre de grands arbres dénudés dans la forêt de Fausses-Reposes', 'La **forêt de Fausses-Reposes** en hiver. Si des fourmis circulent chez vous à cette saison, cherchez du côté du chauffage plutôt que des arbres.', 'Paul de Rosanbo', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fausses-reposes.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis possibles à Versailles, et l’indice que chacune laisse derrière elle',
    intro: 'Vous n’avez pas besoin d’une loupe de naturaliste. La taille, la couleur et surtout ce que l’insecte laisse derrière lui (sable, sciure ou rien du tout) suffisent à écarter les mauvaises pistes. Une photo nette, avec une règle ou une pièce pour l’échelle, nous permet de confirmer.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger) : le sucrier',
        texte: 'Ses ouvrières, brun-noir, mesurent **3 à 5 mm** et marchent en file bien visible. Elle s’installe dans la terre, sous une dalle, dans un muret, parfois dans une grande jardinière, et envoie ses éclaireuses vers la confiture ou le miel. Sa reine peut vivre **une vingtaine d’années** : voilà pourquoi la même file réapparaît au même endroit d’un printemps à l’autre quand on se contente de passer l’éponge.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une cour versaillaise, suivez-la du sucrier vers la porte, jamais l’inverse.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis) : la tuyauterie tiède',
        texte: 'Jaune pâle, à peine **1,5 à 2,5 mm**, elle vit à l’année dans les bâtiments chauffés : immeubles, hôpitaux, résidences. On la remarque près d’un lavabo, d’un tableau électrique, d’un passage de tuyau. Elle ne laisse ni sable ni sciure. Un insecticide en aérosol ne tue que celles qu’il touche ; avec elle, nous travaillons uniquement avec un appât, et nous demandons si les voisins ont vu la même chose.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un appartement versaillais au chauffage collectif, elle circule en décembre comme en juin.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda) : la sciure',
        texte: 'Impossible de la confondre : l’ouvrière atteint **7 à 15 mm** et la reine environ **19 mm**. Elle ne mange pas le bois, elle y creuse son logement, à condition qu’il soit **humide ou abîmé**. Un petit tas de sciure sous un appui de fenêtre, une poutre ou une marche extérieure en est la signature. Sa présence vaut avertissement : il y a de l’eau quelque part, et la trouver compte autant que traiter.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous une boiserie versaillaise, sa sciure signale d’abord un bois qui a pris l’eau.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium) : les pavés',
        texte: 'Petite et brun foncé, elle vit parmi les **pelouses, les dalles et les pavés**. Dans une ville qui a gardé des sols pavés, elle est facile à croiser, et nous vous conseillerons en général de la laisser tranquille. Elle devient notre affaire si elle s’engouffre sous une porte-fenêtre ou remonte dans un placard de rez-de-chaussée par un carrelage fendu.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, **fourmi des pavés** : dans une cour de Versailles, laissez-la entre ses joints tant qu’elle ne passe pas la porte.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des fourmis chez vous à Versailles ? Ce que disent le sol, l’eau et le bâti',
    paras: [
      'Commençons par **l’eau**. Le ru de Marivel, qui draine la ville vers l’est, est aujourd’hui entièrement couvert, et le ru de Gally part vers l’ouest depuis le Grand Canal (Wikipédia). Vous ne verrez donc pas de berge au bout de votre rue. Pour les fourmis, l’humidité qui compte est bien plus proche : une gouttière percée au-dessus d’une corniche, un joint de baignoire fatigué, un appui de fenêtre où la pluie stagne. C’est cette eau-là que nous cherchons quand une charpentière se montre.',
      'Vient ensuite **le bois**. Le quartier des Chantiers doit son nom aux activités de travail du bois qui s’y tenaient pendant la construction du château (Wikipédia). L’anecdote est ancienne, le sujet reste actuel : fenêtres, volets, planchers, terrasses en lames, tout ce qui est en bois se surveille aux points où il touche la terre ou reçoit la pluie. Un bois sec et sain n’intéresse pas la charpentière ; un bois ramolli, si.',
      'Puis **la verdure**. Le territoire se compose pour plus de la moitié d’espaces verts, dont le parc du château et les forêts (Wikipédia). Cela ne condamne aucun logement. Au jardin, rappelle l’université du Kentucky, les fourmis aèrent le sol et recyclent les débris ; les combattre partout n’aurait pas de sens. Nous agissons quand elles entrent, ou quand elles abîment quelque chose, et nous laissons le reste vivre sa vie.',
      'Enfin **la chaleur**. Avec 20 224 résidences principales construites de 1946 à 1990 (Insee, 2023), Versailles possède aussi un parc collectif où les réseaux montent d’un étage à l’autre. Une fourmi vue en plein hiver dans une salle de bains intérieure n’a rien à voir avec la pelouse. Notre article [comment vivent et se reproduisent les fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) aide à comprendre pourquoi la date d’apparition vaut presque une carte d’identité.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Versailles (78000) : de l’indice au nid, en quatre gestes',
    etapes: [
      { t: 'Lire la trace', x: 'Vous nous écrivez sur WhatsApp ou au **07 68 07 72 19** avec deux photos : l’insecte de près, puis ce qu’il laisse (sable, sciure, rien). Nous vous disons à quelle espèce cela ressemble et combien coûtera le traitement. Comptez **dès 120 € TTC** pour un appartement ; une maison, un hôtel ou une boutique reçoit un devis gratuit, comme l’explique la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Remonter la file', x: 'Chez vous, le technicien part de la nourriture et marche à reculons jusqu’à l’endroit où les ouvrières disparaissent. Plinthe, joint de dalle, pied de radiateur, dormant de fenêtre : il note chaque passage. Dehors, il observe les pavés, les pots et le bas du mur. Sur un parquet ou une boiserie, rien n’est démonté sans votre accord.' },
      { t: 'Nourrir la colonie avec l’appât', x: 'Quelques gouttes de **gel professionnel**, choisi selon l’espèce, sont glissées dans les fentes proches du trajet. Les ouvrières l’emportent et le partagent, jusqu’à la reine : c’est ainsi que s’obtient l’élimination de la colonie. Si le nid est accessible, dans un sol ou dans un bois ouvert, nous le traitons directement en complément.' },
      { t: 'Fermer et vérifier', x: 'Une fois l’appât consommé, les accès se rebouchent avec une matière adaptée au support. Les files diminuent en général sous **48 h**, et une colonie entière peut demander plusieurs semaines. Un contrôle et un second passage ont lieu si besoin. Vous gardez une attestation et une **garantie d’un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Versailles (78000) : cinq situations types, de la cour au grenier',
    cas: [
      { t: 'Situation type : les petits tas de sable dans la cour', x: 'Une copropriété voit apparaître des cônes de sable clair entre les pavés de sa cour, sans aucune fourmi dans les logements. Notre réponse tient en deux phrases : balayez, et ne payez pas un traitement pour cela. Si un rez-de-chaussée est visité, nous posons l’appât près de son seuil et conseillons au syndic de faire regarnir les joints le long de la façade.' },
      { t: 'Situation type : la sciure sous l’appui de fenêtre', x: 'Au dernier étage, une poudre claire revient chaque semaine sous une fenêtre en bois, et de grandes fourmis sombres sortent le soir. Nous sondons le bois, traitons les galeries, puis désignons l’origine probable de l’eau : mastic fendu, bavette percée, gouttière qui déborde. Le menuisier passe après nous, sur une pièce débarrassée de ses occupantes.' },
      { t: 'Situation type : la chambre d’hôtel et le plateau d’accueil', x: 'Sucre en sachets, biscuits, bouilloire : le plateau posé sur la commode a tout pour plaire. La direction nous montre la chambre, puis celles qui la touchent. Le gel est caché derrière les plinthes et le mobilier fixe, à l’abri des regards et des enfants. Nous convenons avec l’hôtel d’une heure où le couloir est calme.' },
      { t: 'Situation type : l’oranger rentré pour l’hiver', x: 'Un grand pot passe de la terrasse à la véranda en octobre. Quelques jours plus tard, des fourmis noires se promènent autour de la soucoupe. Le nid est peut-être dans la motte, et non dans la maison. Nous isolons le pot, vérifions les racines avec vous, puis traitons seulement ce qui est occupé.' },
      { t: 'Situation type : la salle de bains sans fenêtre', x: 'Dans une résidence des années 1970, de très petites fourmis jaune pâle sortent derrière le lavabo, toute l’année. Un aérosol les a fait disparaître une semaine, puis elles sont revenues près de la baignoire. Nous arrêtons toute pulvérisation, posons un appât adapté et invitons l’habitant à prévenir le gestionnaire, afin que les logements voisins soient contrôlés.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Versailles : qui paie le traitement quand on est locataire, copropriétaire ou commerçant ?',
    paras: [
      'À Versailles, un peu plus d’un ménage sur deux est **locataire** : 50,8 % en 2023 (Insee). Le bailleur doit remettre un logement décent, ce qui comprend l’absence d’animaux nuisibles et de parasites (loi du 6 juillet 1989, article 6, et service-public.fr). Si les fourmis étaient là à votre arrivée, ou si elles profitent d’un défaut du bâtiment comme une fenêtre pourrie, écrivez au propriétaire avec des photos datées. Une file attirée par des denrées laissées ouvertes se discute autrement.',
      'Dans une **copropriété**, la cour, l’escalier, la façade et les gaines communes relèvent du syndic. Un nid logé là n’est pas l’affaire du seul rez-de-chaussée. Lorsque les parties communes d’un immeuble loué sont désinsectisées, une part de la dépense peut figurer dans les charges récupérables auprès des locataires, dans les conditions que détaille service-public.fr.',
      'Le **commerçant** règle le traitement de son local, sauf accord différent dans son bail, et le règlement (CE) 852/2004 lui demande de maîtriser les nuisibles là où il prépare ou vend des aliments. Notre attestation prend place dans son dossier d’hygiène. En cas de désaccord entre les parties, gardez une trace écrite puis tournez-vous vers l’ADIL ou un conciliateur ; notre article [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) donne d’autres exemples.',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement anti-fourmis pour un appartement versaillais ?', a: 'Il commence à **120 € TTC**. Le montant exact dépend de l’espèce et du nombre de pièces parcourues. Pour une maison, une cour de copropriété, un hôtel ou une boutique, nous établissons un devis gratuit à partir de vos photos ([voir les tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Des monticules de sable apparaissent entre les pavés de notre cour : est-ce grave pour le sol ?', a: 'Pas en général : un coup de balai et un joint regarni suffisent. Ce sable montre que des fourmis travaillent dessous, sans dire qu’elles visent vos logements. Faites-nous signe si une dalle s’affaisse, si un rez-de-chaussée est visité ou si la file passe sous une porte.' },
    { q: 'Le gel appât peut-il tacher un parquet ancien ou un marbre ?', a: 'Nous évitons la question en ne le posant jamais sur la surface visible. Les gouttes vont dans une fente, derrière une plinthe ou dans une petite boîte fermée. Signalez-nous les matériaux délicats au moment du devis : le technicien choisit ses emplacements avec vous.' },
    { q: 'J’ai trouvé de la sciure sur le rebord d’une fenêtre en bois : fourmis ou vieux bois qui s’effrite ?', a: 'Balayez et regardez le lendemain. Si la poudre revient et que de grandes fourmis de 7 à 15 mm circulent le soir, la charpentière est une hypothèse sérieuse. Si rien ne bouge, l’origine peut être tout autre. Une photo de la sciure et du bois nous aide à trancher avant de nous déplacer.' },
    { q: 'Mon citronnier en pot passe l’hiver dans la véranda : peut-il amener une colonie à l’intérieur ?', a: 'C’est possible, car une fourmi noire peut nicher dans la terre d’un grand bac. Avant de le rentrer, arrosez-le dehors et observez : des allées et venues continues au ras de la terre font penser à un nid. Laissez alors le pot dehors, protégé du gel, le temps de régler le problème.' },
    { q: 'Une vigne grimpe jusqu’à mon balcon : dois-je l’arracher pour ne plus avoir de fourmis ?', a: 'Inutile d’en arriver là. Il suffit qu’elle ne touche plus l’appui de fenêtre ni le garde-corps. L’université de Californie conseille d’éloigner la végétation des murs ; une taille régulière et un palissage un peu décollé remplissent ce rôle.' },
    { q: 'Mon immeuble est dans le secteur sauvegardé : puis-je faire reboucher les fissures de la façade ?', a: 'Reboucher un passage à l’intérieur, autour d’un tuyau ou sous une plinthe, ne modifie pas la façade. Pour un joint extérieur, voyez d’abord le syndic et renseignez-vous auprès du service d’urbanisme, car des règles particulières existent dans une grande partie de Saint-Louis et de Notre-Dame. Nous vous indiquons le point d’entrée, l’artisan fait le reste.' },
    { q: 'Comment des fourmis peuvent-elles arriver au quatrième étage, sans jardin ni balcon ?', a: 'Par une gaine, un tuyau, une fissure ou une façade végétalisée, si elles viennent du dehors. Mais le nid peut aussi se trouver dans l’immeuble : c’est le cas de la pharaon, qui aime les bâtiments chauffés, ou d’une charpentière installée dans un bois mouillé. La taille de l’insecte donne la première réponse.' },
    { q: 'Le platane devant chez moi grouille de fourmis : pouvez-vous traiter le tronc ?', a: 'Un arbre d’avenue appartient au domaine public : nous n’y touchons pas, et il n’y a pas lieu de s’alarmer. Les fourmis y montent et en descendent sans s’occuper de votre salon. Contrôlez plutôt votre seuil et vos fenêtres ; si une file les franchit, nous traitons ce passage.' },
    { q: 'Je tiens une boutique de bouche près des halles : comment intervenir sans fermer ?', a: 'Nous choisissons un moment hors service, avant l’ouverture ou après la fermeture. L’appât reste loin des denrées, dans des boîtes ou des interstices, et rien n’est pulvérisé sur les surfaces de travail. Vous recevez une attestation à présenter lors d’un contrôle d’hygiène.' },
    { q: 'Dans ma résidence, de minuscules fourmis jaunes sortent l’hiver : est-ce normal ?', a: 'Une fourmi de jardin ne circule guère par grand froid ; une activité continue en hiver oriente donc vers la pharaon. Évitez de vaporiser quoi que ce soit, photographiez-en une à côté d’une pièce et prévenez votre bailleur ou votre syndic : les logements contigus doivent être vérifiés eux aussi.' },
    { q: 'Versailles est bâtie dans une cuvette autrefois marécageuse : mon rez-de-chaussée est-il condamné aux fourmis ?', a: 'Pas du tout. L’histoire du site ne dit rien de l’état de votre logement. Ce qui compte, c’est un seuil qui ferme mal, une dalle fendue ou un bois resté humide. Ces trois points se contrôlent en une visite et se corrigent.' },
    { q: 'Des fourmis ailées sont sorties de la cheminée du salon : que faire tout de suite ?', a: 'Ouvrez la fenêtre, aspirez celles qui restent et gardez-en deux ou trois dans un bocal. Des ailées qui sortent d’un mur peuvent révéler un nid dans la maison ; notre article sur les [fourmis volantes à la maison](/blog/fourmis-volantes-maison) explique la différence avec un vol venu du dehors.' },
    { q: 'J’ai utilisé une bombe achetée en droguerie : ai-je compliqué votre travail ?', a: 'Un peu, mais rien d’irréparable. Le produit a tué des ouvrières sans atteindre le nid, et ses résidus peuvent détourner les autres de l’appât. Dites-nous où et quand vous l’avez utilisé : nous placerons le gel à un autre endroit du trajet.' },
    { q: 'Les fourmis sont plus actives autour des gouttes le lendemain de votre passage : est-ce bon signe ?', a: 'Oui. Elles ont trouvé l’appât et recrutent leurs compagnes. Laissez-les faire, sans nettoyer ni écraser. Avec cette méthode, l’université de Californie observe nettement moins de fourmis au bout de 5 à 10 jours ; la fin complète d’une colonie peut prendre plusieurs semaines.' },
    { q: 'Où placez-vous l’appât quand un jeune enfant joue par terre ?', a: 'Hors de sa portée : derrière un meuble fixe, dans une fente profonde ou dans une boîte fermée. Nous vous montrons chaque point avant de partir. Prévenez-nous aussi si un chien ou un chat vit dans le logement.' },
    { q: 'Quelle photo envoyer pour que vous reconnaissiez l’espèce ?', a: 'Une vue rapprochée, de profil, avec une pièce de monnaie à côté, et une seconde du lieu. Pour comparer vous-même, parcourez la page [les fourmis d’Île-de-France](/fourmis) ou l’outil [identifier un nuisible](/identifier-nuisible).' },
    { q: 'Le syndic veut un justificatif après traitement de la cour : que lui remettez-vous ?', a: 'Une attestation d’intervention, qu’il peut classer avec les documents de l’immeuble. Les passages à reboucher sont montrés pendant la visite, pour que le conseil syndical sache quoi demander à l’artisan.' },
    { q: 'Vous déplacez-vous aussi à Viroflay, au Chesnay-Rocquencourt ou à Buc ?', a: 'Oui, ainsi qu’à Vélizy-Villacoublay, Jouy-en-Josas, Guyancourt, Saint-Cyr-l’École, Bailly, Vaucresson, Marnes-la-Coquette et Ville-d’Avray, qui touchent toutes Versailles. La méthode ne change pas d’une commune à l’autre ; elle est décrite sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Faut-il attendre le printemps suivant pour savoir si le traitement a réussi ?', a: 'Non, l’absence de file pendant plusieurs semaines est déjà un bon signe. Le retour des beaux jours sert de vérification supplémentaire, et la garantie d’un an le couvre pour les zones traitées. Notez la date et l’endroit de toute nouvelle ouvrière, puis envoyez-nous une photo.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_VER, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Versailles (78000) : sept repères avant d’appeler',
      points: [
        '**Du sable entre les pavés** : fourmis du dehors. Pas d’urgence, le traitement n’a de sens que si elles entrent.',
        '**De la sciure sous une boiserie** : charpentière possible, donc bois humide à trouver et à réparer.',
        '**De minuscules fourmis jaunes en hiver** : pharaon probable, voisins à prévenir.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour les autres lieux ([tarifs](/tarifs/fourmis)).',
        '**Le principe** : un gel professionnel que les ouvrières portent elles-mêmes à la reine.',
        '**L’erreur à éviter** : la bombe insecticide sur la file, qui tue les ouvrières visibles et laisse le nid en place.',
        '**La suite** : attestation, garantie d’un an sur les zones traitées, second passage si besoin.',
      ],
    },
    barometre: 'Les tailles, l’âge des reines et les délais cités ici viennent d’articles encyclopédiques et de fiches universitaires, listés en fin de page. Les nombres de logements sont ceux de l’Insee : ils décrivent la ville, jamais une quantité de fourmis.',
    interventionNote: 'Vous hésitez entre une fourmi ailée et un autre insecte ? L’outil [identifier un nuisible](/identifier-nuisible) aide à faire le tri, et la page [traitement des fourmis](/services/fourmis) détaille chaque étape de notre travail.',
    methodes: {
      titre: 'Traitement anti-fourmis à Versailles : une réponse par matière',
      intro: 'On ne traite pas un pavé comme une poutre, ni une gaine comme une jardinière. Voici ce que nous faisons selon le support où la colonie s’est logée, et ce que nous ne faisons pas.',
      items: [
        { t: 'Sous le pavé ou la dalle', x: 'L’appât se place au plus près de l’entrée du logement. Si l’orifice du nid est visible et gênant, il reçoit un traitement ciblé. Le reste de la cour n’est pas arrosé : cela toucherait d’autres insectes pour rien.' },
        { t: 'Dans la pierre et le mortier', x: 'Un joint creusé peut mener loin dans un mur épais. Nous laissons les ouvrières faire le voyage avec le gel, puis nous indiquons les joints à refaire, une fois la circulation arrêtée.' },
        { t: 'Dans le bois', x: 'Sciure, son creux, bois mou sous la pointe d’un outil : ces trois signes localisent la galerie. Le produit y est appliqué directement. Sans réparation de la fuite, le bois restera attirant.' },
        { t: 'Dans la gaine chauffée', x: 'Aucune pulvérisation avec une pharaon. De petits points d’appât sont répartis près des tuyaux, puis contrôlés. Le succès dépend aussi des logements voisins, d’où l’importance de prévenir le gestionnaire.' },
        { t: 'Le fumigène, ailleurs mais pas ici', x: 'Les diffuseurs automatiques vendus en magasin n’atteignent pas les insectes cachés, rappelle l’université du Kentucky. Nous n’en faisons pas un traitement contre les fourmis : le nid resterait intact derrière sa plinthe.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Versailles : ce que vous pouvez exiger de nous',
      items: [
        { t: 'Un avis avant une facture', x: 'Si vos fourmis vivent dehors et ne dérangent personne, nous vous le dirons, sans vendre de traitement.' },
        { t: 'Un nom d’espèce', x: 'Nous identifions la fourmi avant de poser quoi que ce soit. Un appât mal choisi reste intact, et vous auriez payé pour décorer une plinthe.' },
        { t: 'Des gestes propres', x: 'Pas de perçage de moulure, pas de produit sur un tapis ni sur un meuble : le gel se loge dans les interstices.' },
        { t: 'Un technicien qualifié', x: 'Chaque intervenant détient le Certibiocide, exigé pour l’usage professionnel de ces produits.' },
        { t: 'Une arrivée discrète', x: 'Un véhicule banalisé peut se garer devant l’hôtel, la boutique ou l’immeuble, sur simple demande.' },
        { t: 'Un prix connu avant la visite', x: 'Le devis est écrit et gratuit, établi d’après vos photos et la description des lieux.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Versailles : préparer la visite sans effacer les traces',
      faire: [
        'Laisser en place la **sciure** ou le **sable** jusqu’à la photo.',
        'Suivre la file sur deux mètres et marquer son **point de disparition** avec un papier.',
        'Rentrer sucre, miel et fruits mûrs dans des **boîtes fermées**.',
        'Éloigner du mur les **pots** et les jardinières.',
        'Demander aux **voisins** de palier s’ils ont vu la même fourmi.',
      ],
      eviter: [
        'Verser de l’**eau bouillante** entre des pavés ou au pied d’une plante.',
        'Vaporiser un **insecticide** sur la file.',
        'Boucher le trou **avant** la pose de l’appât.',
        'Laver au **vinaigre** le trajet la veille du rendez-vous.',
        'Démonter soi-même une **boiserie** ancienne pour chercher le nid.',
      ],
      note: 'La file va droit au plan de travail ? L’article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne les bons gestes en attendant le technicien.',
    },
    tarifsIntro: 'À Versailles, le devis tient compte de l’espèce, de la surface à inspecter et du support : une cour commune, une boiserie en hauteur ou une suite de chambres ne demandent pas le même travail. Deux photos et votre étage suffisent pour un premier chiffre.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Versailles : comment elle fonctionne',
      paras: [
        'Elle couvre les **zones traitées** pendant douze mois. Si l’espèce visée y reparaît, vous nous envoyez une photo, nous revenons contrôler et nous complétons le traitement. Gardez le devis et l’attestation : ils serviront de point de départ à ce contrôle.',
        'Pour qu’elle joue pleinement son rôle, deux conditions de bon sens : ne pas vaporiser d’insecticide sur les points d’appât, et faire réparer ce qui entretient le problème, par exemple une fenêtre qui prend l’eau. Une autre espèce, dans une autre pièce, donne lieu à un nouvel examen.',
      ],
    },
    pros: {
      titre: 'Hôtels, tables et bureaux de Versailles : garder les fourmis loin du client',
      intro: 'La commune compte 17 hôtels et 872 chambres (Insee, 2023), sans parler des restaurants et des boutiques. Chez un professionnel, le bon traitement est celui que la clientèle ne remarque pas.',
      items: [
        { t: 'Hôtels', x: 'Contrôle de la chambre signalée, de celles qui l’entourent et de l’office d’étage. Aucun produit visible, passage à une heure creuse, véhicule sans marquage si vous le souhaitez.' },
        { t: 'Restaurants et métiers de bouche', x: 'Appâts éloignés des denrées, réserve et arrière-cour inspectées, attestation utile à votre plan d’hygiène (règlement (CE) 852/2004).' },
        { t: 'Bureaux', x: 'Tisanerie, distributeur, tiroirs à biscuits : nous repérons ce qui nourrit la file, avec un passage possible hors des horaires de travail.' },
        { t: 'Ehpad, foyers et résidences', x: 'Recherche de la pharaon dans les pièces d’eau et les offices, appâts hors d’atteinte des résidents, calendrier convenu avec l’établissement.' },
      ],
    },
    prevention: {
      titre: 'Empêcher le retour des fourmis à Versailles : cinq vérifications, du trottoir au toit',
      items: [
        { t: 'Le seuil', x: 'Une barre de porte usée laisse passer une fourmi, mais aussi l’air froid. La remplacer règle deux soucis à la fois.' },
        { t: 'Les pots', x: 'Surélevez-les sur des cales et regardez dessous une fois par mois, surtout avant de les rentrer.' },
        { t: 'Les fenêtres', x: 'Peinture écaillée, mastic fendu, appui qui garde l’eau : une réparation précoce évite d’offrir un logis à la charpentière.' },
        { t: 'Les tuyaux', x: 'Sous l’évier et derrière le lavabo, un joint autour de chaque traversée ferme un passage discret. L’université du Kentucky recommande ce calfeutrage.' },
        { t: 'Le goûter', x: 'Un coup d’éponge après les tartines, une poubelle fermée, un bocal étanche pour le sucre : la première éclaireuse repart sans bonne nouvelle.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Versailles (78000) : quand faut-il appeler sans attendre ?',
      paras: [
        'Une file dans un lit d’enfant, des ailées qui sortent d’un mur, une salle de restaurant qui ouvre dans quelques heures : voilà de vraies **urgences**. Des tas de sable dans la cour n’en sont pas une. Dites-nous simplement ce que vous voyez, nous ferons la différence avec vous.',
        'Le **07 68 07 72 19** répond aussi le soir, le samedi et le dimanche. Une photo envoyée par WhatsApp permet à notre **exterminateur** de venir avec l’appât adapté à l’espèce. En attendant, mettez la nourriture à l’abri et laissez la file tranquille : elle nous conduira à la bonne fissure.',
      ],
    },
    mairieNote: 'Un nid sur un trottoir, dans une pelouse publique ou au pied d’un arbre d’avenue se signale à la mairie de Versailles, si vraiment il gêne. Dans une cour, un hall ou un logement, il faut se tourner vers le syndic, le bailleur ou le propriétaire.',
  },
}

export default fiche
