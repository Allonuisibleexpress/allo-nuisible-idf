// Fourmis à Orly (94310) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94054) et dossier maquettes/outils/derat-blocs/dossiers/orly.txt (extrait Wikipédia).
// Voisines : l’extrait d’Orly n’a pas de rubrique « Communes limitrophes ». Confirmées par d’autres dossiers : Thiais (« Orly au
// sud »), Choisy-le-Roi (« Orly au sud-ouest »), Paray-Vieille-Poste (« au nord-est … Orly », pas de page fourmis : citée sans
// lien), Villeneuve-le-Roi (extrait : « ses voisins, Villeneuve-Saint-Georges et Orly »). Rungis et Ablon non confirmées : écartées.
// Photos : deux libres (église Saint-Germain en été, pelouse du parc Georges-Méliès). Le grand ensemble, la Cité Jardin et les
// bords de Seine ne sont couverts par aucune photo libre : vue aérienne, rue Pierre-Goujon et chemin de halage reprises de la
// page cafards (réutilisation tolérée). Château du parc écarté : peut-être situé dans le même parc que la photo Georges-Méliès.
// Écartés par prudence : nombres de logements sociaux (valeurs manquantes dans l’extrait), mentions « zone sensible » et ZFU,
// club de football, école d’animation, fondation propriétaire du château de Grignon et personnes citées, lien entre le parc
// Georges-Méliès et le château Guérin (non établi par le dossier), exploitant de l’aéroport.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94054', 'Orly')
const WIKI_VILLE = wiki('Orly', 'plaine alluviale, coteau et plateau de Longboyau, aéroport, quartiers, logement en 2019, pavillons de 1910 à 1938, urbanisation de 1956, bords de Seine, transports, église Saint-Germain, château Guérin, hameau de Grignon, climat')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Orly s’allonge depuis la rive de la Seine jusqu’au plateau où s’étendent les pistes de l’aéroport. Sur ce ruban se succèdent berges en friche, immeubles du grand ensemble, vieux bourg autour de son église et lotissements pavillonnaires. Une fourmi noire qui sort d’une haie, une ouvrière blonde dans un appartement chauffé, une charpentière dans une poutre de cave : nous identifions l’espèce, remontons jusqu’à son entrée, puis faisons livrer un gel à la reine par ses propres ouvrières.',
  societe: {
    titre: 'Société de désinsectisation à Orly (94310) : des fourmis entre la Seine et les pistes',
    paras: [
      '**24 658 Orlysiens** vivent sur **6,69 km²**, ce qui représente **3 686 personnes au km²** (Insee, via geo.api.gouv.fr). Wikipédia décrit un territoire étiré perpendiculairement à la rive droite du fleuve : la **plaine alluviale** à l’est, puis le **coteau** du plateau de Longboyau, enfin le plateau lui-même, partiellement couvert par l’**aéroport**. Le parc de 2019 se composait à **80,4 %** d’appartements et à **18,3 %** de maisons. Deux mondes pour les fourmis : la terre des jardins d’un côté, la chaleur constante des immeubles de l’autre.',
      'Une colonie ne se montre jamais en entier. Ce que l’on aperçoit, ce sont des pourvoyeuses qui font la navette entre un nid enfoui (sous une dalle, dans une haie, derrière un doublage, au creux d’un bois mouillé) et la moindre trace de sucre. Les écraser ne coûte rien à la reine. Notre **société de désinsectisation** procède donc en enquêteur : nommer l’espèce, trouver sa porte d’entrée, puis faire transporter au nid un appât que les ouvrières accepteront.',
      'Quelques communes séparent notre base de **Saint-Maurice** d’Orly, ville desservie par le RER C, la ligne 14 et les tramways T7 et T9 ; nos équipes y viennent chaque jour de la semaine, le soir y compris. Elles s’y occupent également des [nids de frelons](/destruction-nid-frelon/orly), des [puces](/puces/orly), des [souris](/souris/orly), des [punaises de lit](/punaises-de-lit/orly) et des rats ([dératisation à Orly](/deratisation/orly)).',
    ],
  },
  chiffres: [
    { valeur: '80,4 %', texte: 'des logements orlysiens étaient des appartements en 2019, selon Wikipédia. Dans un immeuble chauffé toute l’année, une fourmi minuscule et blonde doit faire penser à la pharaon avant toute autre.', source: WIKI_VILLE },
    { valeur: '18,3 %', texte: 'de maisons individuelles complètent le parc (Wikipédia, 2019). Haies, pelouses et terrasses de ces pavillons accueillent surtout les espèces de plein air, noire des jardins et petite brune des dallages.', source: WIKI_VILLE },
    { valeur: '3 à 5 mm', texte: 'mesure l’ouvrière de Lasius niger ; sa société, d’après Wikipédia, oscille entre cinq et quinze mille membres au gré des saisons. La procession sur votre carrelage n’en représente qu’une poignée.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'après la pose d’un appât, d’après les entomologistes californiens, le nombre de fourmis s’effondre. La disparition complète d’une grosse colonie peut prendre quelques semaines de plus.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Orly : du Vieil Orly au chemin de halage, cinq terrains à part',
    intro: 'La liste des quartiers dressée par Wikipédia mêle centre ancien (**Vieil Orly**), lotissements (**Georges Méliès**, **Sentiers**, **Grignon**, **Parc de la Cloche**, **Bas Clos**), habitat collectif (**Fer à Cheval**, grand ensemble) et zones d’activités. Les cinq images suivantes en résument la diversité.',
    zones: [
      {
        nom: 'Le centre ancien : l’église Saint-Germain en été',
        texte: 'Réputée le plus vieil édifice de la ville, l’**église Saint-Germain** se dresse sur la place du Maréchal-Leclerc ; son clocher, une tour carrée, fut ruiné en 1360 durant la guerre de Cent Ans, puis remis en état. Dans une maison ancienne, une poutre de cave qui a bu l’humidité, un linteau sous une gouttière percée : la charpentière n’en demande pas plus. Les vieux murs, eux, offrent à la fourmi noire des fissures où nicher au sec.',
        photo: photoVille('orly', 'eglise-saint-germain-ete.jpg', 'Façade enduite, porte de bois et tour carrée coiffée d’ardoises, église Saint-Germain, Orly', 'Saint-Germain sous le soleil d’été : dans les maisons voisines, une grosse fourmi noire près d’une poutre invite à vérifier les charpentes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Germain_-_Orly_(FR94)_-_2026-08-08_-_1.jpg'),
      },
      {
        nom: 'Le parc Georges-Méliès : une pelouse ronde sous les grands arbres',
        texte: 'Au **parc Georges-Méliès**, une pelouse arrondie s’ouvre entre des allées et une ceinture de grands arbres. Sous un tel tapis d’herbe, des colonies de plein air peuvent travailler sans se faire voir, sauf les jours d’essaimage. L’université du Kentucky rappelle leur utilité : elles aèrent la terre et recyclent les débris végétaux. Personne ne songe à les traiter ici ; chez vous, la même règle vaut tant qu’elles ne franchissent pas le seuil de la maison.',
        photo: photoVille('orly', 'parc-georges-melies-pelouse.jpg', 'Une pelouse arrondie entourée d’allées et de grands arbres au parc Georges-Méliès', 'Pelouse ronde au **parc Georges-Méliès** : sous l’herbe, des fourmilières utiles, à laisser en paix tant qu’elles restent dehors.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Georges_M%C3%A9li%C3%A8s_-_Orly_(FR94)_-_2022-06-05_-_6.jpg'),
      },
      {
        nom: 'Le grand ensemble vu du ciel : Pierre au Prêtre, Calmette, Tilleuls',
        texte: 'Vu d’avion, l’est de la ville aligne barres et tours autour du **parc des sports du Grand-Godet**. Wikipédia rattache au grand ensemble plusieurs quartiers d’habitat collectif, de la **Pierre au Prêtre**, en rénovation, aux **Hautes Bornes**, à **Calmette**, aux **Tilleuls** et aux **Aviateurs**. Dans ces bâtiments chauffés, deux cas de figure. Au pied des immeubles, la fourmi des pelouses peut entrer par un seuil de rez-de-chaussée. Dans les étages, une ouvrière jaune pâle de deux millimètres vit dans le bâtiment : c’est le portrait de la pharaon, dont le traitement se mène logement par logement, avec le bailleur.',
        photo: photoVille('orly', 'vue-aerienne-grand-ensemble.jpg', 'Photographie aérienne des immeubles de l’est d’Orly autour du terrain de sport du Grand-Godet', 'Barres et tours de l’est orlysien : en étage chauffé, une fourmi blonde se règle avec le bailleur, porte après porte.', 'Suaudeau', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue-aerienne-Orly-Grand-godet-Choisy-le-Roi-au-fond.jpg'),
      },
      {
        nom: 'La Cité Jardin, pavillons de l’extrême ouest',
        texte: 'Tout à l’ouest, la **Cité Jardin** forme un îlot pavillonnaire serré, d’après Wikipédia, entre les pistes au sud et le **SENIA** à l’est. Rue Pierre-Goujon, toits de tuiles et haies taillées alternent. Une haie mitoyenne ou un massif qui touche la façade sert d’échelle à la fourmi noire des jardins jusqu’à l’appui d’une fenêtre ou la grille d’une ventilation. Couper ce pont végétal, comme le conseille l’université de Californie, prive la colonne de sa route la plus commode.',
        photo: photoVille('orly', 'cite-jardin-rue-goujon.jpg', 'Maisons couvertes de tuiles et haies taillées le long de la rue Pierre-Goujon, quartier de la Cité Jardin', 'Haies et tuiles rue Pierre-Goujon : quand la verdure touche le mur, la colonne noire grimpe vers les fenêtres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pierre_Goujon_-_Orly_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Le chemin de halage, au bord de la Seine',
        texte: 'À l’est, la plaine alluviale descend jusqu’au fleuve, et Wikipédia évoque la **reconquête des bords de Seine** comme perspective pour la ville. Le **chemin de halage**, gravillonné, file entre hautes herbes et arbres. Des souches et des branches qui restent gorgées d’eau : c’est ce bois-là, et lui seul, que creuse la charpentière. Au jardin d’une maison riveraine, ce sont les planches posées au sol, l’abri et les poteaux de clôture qu’on inspecte en premier.',
        photo: photoVille('orly', 'chemin-de-halage.jpg', 'Chemin de gravier entre herbes hautes et arbres, le long de la Seine à Orly', 'Au bord du fleuve, du bois mort détrempé, idéal pour la charpentière : à la maison, terrasses et abris doivent rester secs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Halage_-_Orly_(FR94)_-_2022-06-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle espèce de fourmi à Orly ? Les quatre profils qui orientent le traitement',
    intro: 'Avant de parler traitement, il faut un nom : longueur, teinte et lieu d’apparition le donnent en général. Un gros plan sur fond blanc, avec un centime pour repère, nous permet de trancher dans bien des cas.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Brun-noir, de **3 à 5 mm**. Chaque nid abrite de **cinq à quinze mille** ouvrières selon les mois, autour d’une reine qui vit **une vingtaine d’années**. Elle s’enterre sous l’herbe, une haie, un bac ou des dalles. Elle s’invite dans les cuisines en procession régulière, en quête de sucré, et rentre chez elle par le même chemin.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : la fourmi des haies et des pelouses de pavillon, qui vise les cuisines de plain-pied à Orly.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'D’un **jaune pâle** presque translucide, elle ne dépasse pas **2,5 mm** (1,5 mm pour les plus petites). Elle ne connaît pas l’extérieur : sa vie entière se déroule dans les **bâtiments chauffés** (immeubles, hôpitaux, résidences), dans l’épaisseur des cloisons, les gaines et les recoins humides. Une pulvérisation tue les éclaireuses et laisse le nid en paix. Le traitement passe par un gel spécifique, déposé dans chaque appartement concerné.',
        photo: { ...PH_PHARAON, legende: 'La **pharaon** : à Orly, une colonne couleur paille qui persiste en janvier, en appartement chauffé, sort de l’épaisseur des murs.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Une géante pour nos régions : l’ouvrière atteint **15 mm** (7 mm au moins), la reine frôle les **19 mm**. Elle aménage son nid dans le bois, qu’elle ne digère pas, et ne retient que les pièces **humides ou déjà altérées**. L’essaimage tombe surtout en **mai et juin**, et déborde parfois sur août. La sciure qui s’accumule au pied d’une poutre, d’un chevron ou d’une lame de terrasse la trahit.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une maison ancienne du Vieil Orly ou près de la Seine, elle désigne un bois qui prend l’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Discrète et **brun sombre**, cette fourmi s’installe sous les **pelouses**, les **dallages** et les **pavés**. Les grains de sable qu’elle remonte entre les joints signalent sa présence. Elle ne gêne personne dehors ; le problème commence quand une fente de seuil la conduit dans une véranda ou une pièce au niveau du jardin.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les dalles d’une terrasse de pavillon à Orly, elle repousse du sable fin entre les joints.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Orly au fil des saisons et de l’histoire : vignes, pavillons, parcs et étangs',
    paras: [
      'Météo-France place Orly en climat **océanique altéré**, avec un printemps peu pluvieux et un **hiver froid** ; la station de référence est à Choisy-le-Roi. Les colonies du dehors se mettent en sommeil quand le froid s’installe. Une colonne toujours active au cœur de janvier, sur le sol d’un logement chauffé, trahit donc une espèce casanière, la pharaon en tête.',
      'Orly fut longtemps un village de cultures : un moulin y est mentionné au Moyen Âge, ainsi qu’un four et un pressoir. De **1910 à 1938**, Orly se couvre de centaines de pavillons, puis, à partir de **1956**, champs de blé, plantes médicinales et vignes cèdent la place aux immeubles. De cette histoire restent des jardins de pavillons, où la fourmi noire des jardins a ses habitudes. Au potager, elle a son utilité ; un traitement anti-fourmis ne devient pertinent qu’une fois le seuil de la maison franchi, ou en cas de dégât.',
      'Le **château Guérin** et son parc appartiennent à la commune, qui y a logé sa mairie de 1949 à 1996 ; son **étang** est alimenté par les sources du plateau de Rungis, et l’ancien verger est devenu un stade. Plus au nord, le **hameau de Grignon**, partagé avec Thiais, a son château et un parc à l’anglaise traversé par une rivière. Près de l’eau, les bois des abris, pontons ou palissades ne sèchent pas toujours : c’est le terrain de la charpentière, qu’on reconnaît à ses copeaux.',
      'Aux beaux jours, reines et mâles ailés quittent les colonies pour essaimer, avec un pic en **mai-juin** pour la charpentière. Voir tournoyer des ailés dehors ne prouve rien sur votre logement. Les voir naître d’un mur, d’un parquet ou d’un fond d’armoire signale, à l’inverse, une colonie installée chez vous : conservez-en quelques-uns dans un bocal fermé pour l’identification ([les fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Orly (94310) : la méthode en quatre étapes',
    etapes: [
      { t: 'Un portrait de l’intruse', x: 'Montrez-nous l’insecte en gros plan, un centime posé à côté, et dites-nous où défile la colonne : nous tenons alors en général l’espèce. Vient ensuite le prix, annoncé avant tout rendez-vous : **120 € TTC** au minimum pour un appartement, et un devis sans frais pour une maison, un terrain ou un local d’entreprise ([grille tarifaire fourmis](/tarifs/fourmis)).' },
      { t: 'La remontée de piste', x: 'Chez vous, le technicien laisse les ouvrières lui montrer le chemin, jusqu’à la fissure où elles plongent : carrelage disjoint, pied de cloison, gaine de câbles, trou de canalisation, glissière de porte-fenêtre. À l’extérieur, il fouille la base des haies, les bacs, les joints du dallage et les bois.' },
      { t: 'Le gel pour la reine', x: 'Sur la trajectoire des fourmis, nous semons des points de **gel appât professionnel** compatible avec l’espèce. Les ouvrières s’en gavent, regagnent le nid et nourrissent la reine. Si le nid se découvre, dehors ou dans une pièce de bois, nous lui réservons un traitement direct. Chaque intervenant détient le **Certibiocide**.' },
      { t: 'Colmatage, contrôle et suivi', x: 'Les fentes trouvées sont refermées ou notées pour vous. Il faut compter en général **48 h** pour constater l’effet, et quelques semaines pour qu’une grosse colonie s’éteigne. Nous repassons vérifier, avec un second traitement si besoin. **Garantie 1 an** ; une attestation peut être établie pour le propriétaire, la copropriété ou l’inspection d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Orly (94310) : cinq cas que l’on nous soumet',
    cas: [
      { t: 'Une procession noire depuis la haie du jardin', x: 'Dans un pavillon, des fourmis sombres rasent le mur de la cuisine depuis la porte côté jardin. La colonie vit au pied de la haie. Le traitement : points de gel jusqu’au seuil, bas de porte calfeutré, conseil de taille pour éloigner la haie de la façade.' },
      { t: 'De petites fourmis blondes dans un appartement du grand ensemble', x: 'Évier, salle d’eau, prise de courant : elles réapparaissent après chaque coup de bombe. Le scénario colle à la pharaon. Uniquement du gel, aucun spray, et un courrier type pour le bailleur si le voisinage de palier est concerné.' },
      { t: 'Des copeaux sous une poutre de cave dans le Vieil Orly', x: 'Une pincée de sciure sous une solive, de grosses ouvrières noires dans le faisceau de la lampe : une charpentière occupe un bois mouillé. Les galeries sont traitées, puis nous cherchons avec vous l’origine de l’eau.' },
      { t: 'Des ailés qui surgissent du séjour en juin', x: 'Plusieurs matins de suite, des fourmis ailées montent du même coin de parquet. La colonie vit donc sous votre toit. Nous identifions l’espèce, localisons le vide qui l’abrite, puis la traitons à cet endroit précis.' },
      { t: 'Une terrasse dallée envahie de monticules', x: 'Cônes de sable entre les dalles, quelques fourmis brunes sur le salon de jardin. Dehors, elles peuvent rester. Dedans, non : gel posé au ras du seuil et joints de la baie repris.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Orly : locataire, bailleur ou syndic, qui finance l’élimination ?',
    paras: [
      'À Orly, **32,5 %** des habitants seulement possèdent leur logement, quand la moyenne du Val-de-Marne atteint 45,1 % (Wikipédia, chiffres de 2019) : savoir qui paie concerne donc une large part des foyers. Côté droit, le bailleur doit un logement **décent** au sens de la loi de 1989 (article 6), et service-public.fr range l’absence de nuisibles parmi les critères. Une infestation déjà là à votre arrivée, ou nourrie par un défaut de construction, incombe donc en principe au **propriétaire**.',
      'Une colonie apparue après la signature du bail et confinée chez vous reste, dans la règle, à la charge du locataire, comme le petit entretien. En revanche, si tout un escalier est touché, situation typique de la pharaon, ou si les fourmis émergent des locaux communs, la commande revient au **bailleur** ou au **syndic**, qui pourra répercuter le coût de la désinsectisation des parties communes dans les charges.',
      'Propriétaire d’une maison, vous financez votre traitement ; restaurateur ou commerçant de l’alimentaire, vous devez en plus pouvoir prouver votre maîtrise des nuisibles. Le document que nous remettons détaille espèce, pièces traitées et fentes relevées, et sert d’appui dans un échange avec un propriétaire ou une copropriété ([location, copropriété : la prise en charge des nuisibles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour chasser les fourmis d’un appartement à Orly ?', a: 'Comptez **120 € TTC** au minimum en appartement. Pavillon et jardin, terrasse, immeuble entier ou local d’entreprise font l’objet d’un chiffrage gratuit sur photos, communiqué avant que nous nous déplacions ([grille fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite la Pierre au Prêtre, en rénovation : à qui signaler des fourmis dans l’immeuble ?', a: 'Au bailleur, par lettre, clichés datés joints. Les espaces communs dépendent de lui, et une colonie qui se promène dans tout le bâtiment ne cède qu’à un passage appartement après appartement, couloirs compris. Mentionnez si d’autres locataires en voient.' },
    { q: 'Dans mon logement aux Aviateurs, de minuscules fourmis jaunes sortent d’une prise : que faire ?', a: 'Ne vaporisez rien. Ce tableau fait penser à la pharaon, hôte des immeubles chauffés, qui chemine le long des gaines électriques. Une photo pour nous, un courrier pour le bailleur : le gel, posé si possible dans chaque logement atteint, fera le reste.' },
    { q: 'Notre pavillon de la Cité Jardin est entre l’aéroport et le SENIA : d’où viennent nos fourmis ?', a: 'Très probablement de votre parcelle ou de la parcelle mitoyenne : une colonie de fourmis noires fourrage à quelques mètres de son nid, sous une haie, une dalle ou un massif. Le traitement consiste à localiser ce nid, à jalonner la piste de gel et à vous désigner la plantation à reculer.' },
    { q: 'Ma maison du Vieil Orly a des poutres et une cave anciennes : risque-t-elle les charpentières ?', a: 'Seulement là où le bois reste mouillé, car c’est le seul qu’elles creusent. Passez en revue solives, linteaux et marches : des copeaux fins et des fourmis noires d’un bon centimètre méritent une photo.' },
    { q: 'Nous habitons près du chemin de halage : les fourmis des berges peuvent-elles entrer chez nous ?', a: 'Celles qui pénètrent dans une maison nichent en général tout près, au jardin ou sous la terrasse, pas sur la berge. Près du fleuve, l’enjeu est plutôt de garder vos bois extérieurs secs : un abri ou une palissade détrempés peuvent loger une charpentière.' },
    { q: 'J’ai un potager dans mon jardin des Sentiers : dois-je détruire les fourmilières ?', a: 'Aucun traitement n’est utile tant qu’elles restent dehors. Au potager, explique l’université du Kentucky, leurs galeries ameublissent la terre et elles font disparaître les débris. Reculez paillis et bacs des murs, et gardez un œil sur les seuils.' },
    { q: 'Je gère un restaurant près de la place Gaston-Viens : comment traitez-vous ?', a: 'Tout établissement alimentaire doit maîtriser les nuisibles, impose le règlement (CE) 852/2004. Notre exterminateur intervient porte close, loge les appâts loin des denrées, arrive en véhicule banalisé à votre demande et vous laisse un justificatif, y compris en urgence à l’approche d’un contrôle.' },
    { q: 'Mon entrepôt est aux Chaudronniers : intervenez-vous en zone d’activités ?', a: 'Oui. Quais, réserves, salles de pause et abords sont inspectés, là où miettes et cartons s’entassent, puis le gel est posé sur les pistes. Chaque visite donne lieu à un rapport écrit ; le devis du traitement est gratuit.' },
    { q: 'Un samedi soir à Orly, une intervention en urgence est-elle possible ?', a: 'Oui, notre planning n’a pas de jour de fermeture, et les soirées restent ouvertes. Une chambre de bébé ou une cuisine professionnelle prises d’assaut sont servies en premier. Téléphone : **07 68 07 72 19**, ou photo sur WhatsApp.' },
    { q: 'Pourquoi le spray et le fumigène n’ont-ils rien changé ?', a: 'L’université de Californie l’explique : le spray n’abat que ce qu’il touche, jamais le nid. Celle du Kentucky ajoute que les diffuseurs automatiques ne pénètrent pas les cachettes. La reine reste indemne, et le produit déposé sur le passage dissuade ensuite les fourmis de goûter au gel.' },
    { q: 'Au bout de combien de jours les fourmis disparaissent-elles ?', a: 'En général, deux jours après le traitement suffisent pour voir une différence. Les spécialistes de Californie situent la chute nette entre cinq et dix jours après la pose d’un appât, l’extinction du nid pouvant réclamer davantage. Un attroupement autour des gouttes au départ indique qu’elles les emportent.' },
    { q: 'Comment dois-je me comporter pendant que l’appât agit ?', a: 'Avec patience : laissez le passage sale, sans produit, et ne bougez pas les gouttes. Mettez par contre sous clé sucreries et croquettes, pour que le gel soit le seul repas disponible.' },
    { q: 'Le gel est-il sans conséquence pour un enfant ou un animal ?', a: 'Nous en déposons des quantités infimes, glissées dans des interstices, sous l’électroménager ou dans des boîtes closes. Signalez au téléphone la présence d’un nourrisson ou d’un animal : les emplacements seront choisis en fonction, et nous vous les indiquerons.' },
    { q: 'Fourmis ou jeunes blattes : comment les distinguer ?', a: 'Taille pincée, antennes en coude, marche en file : c’est une fourmi. Corps trapu, fuite éclair dès que la lampe s’allume : c’est plutôt une jeune blatte, qui se traite autrement (voir notre page [cafards à Orly](/cafards/orly)).' },
    { q: 'Les fourmis ailées sont-elles une autre espèce ?', a: 'Non : ce sont les futures reines et les mâles de la colonie, qui prennent l’air pour essaimer, en mai-juin pour la charpentière. S’ils émergent de l’intérieur plusieurs jours d’affilée, le nid est chez vous.' },
    { q: 'Que garantissez-vous après le traitement ?', a: 'Douze mois de suivi : si la même fourmi revient là où nous sommes passés, nous nous déplaçons de nouveau pour constater et compléter. Deux règles : aucun insecticide sur l’appât, et un appel dès les premières ouvrières.' },
    { q: 'Faut-il calfeutrer soi-même les fentes avant le passage du technicien ?', a: 'Mieux vaut attendre. Une entrée bouchée trop tôt pousse la colonie vers une autre fente, et la piste qui mène au nid se perd. Après la pose de l’appât, nous vous indiquons quoi colmater et avec quel matériau.' },
    { q: 'Travaillez-vous dans les villes qui bordent Orly ?', a: 'Bien sûr : [Thiais](/fourmis/thiais), [Choisy-le-Roi](/fourmis/choisy-le-roi), [Villeneuve-le-Roi](/fourmis/villeneuve-le-roi) et, côté Essonne, Paray-Vieille-Poste. Nous rayonnons aussi sur l’ensemble du Val-de-Marne.' },
    { q: 'Comment demander un devis pour des fourmis à Orly ?', a: 'Une image de la fourmi et de son trajet sur WhatsApp, ou un coup de téléphone au **07 68 07 72 19**. Réponse : le nom de l’espèce, une idée de l’ampleur et un montant par écrit, offert et sans engagement.' },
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
      titre: 'Se débarrasser des fourmis à Orly (94310) : sept points à garder en tête',
      points: [
        '**Budget** : 120 € TTC minimum en appartement ; maison, jardin ou entreprise sur devis gratuit ([grille](/tarifs/fourmis)).',
        '**Quatre profils** : la noire des haies et pelouses, la blonde des immeubles chauffés, la géante du bois mouillé, la petite brune des dallages.',
        '**Pas de produit à l’aveugle** : la colonne est d’abord suivie jusqu’à sa fente.',
        '**Objectif reine** : les ouvrières transportent elles-mêmes le gel professionnel jusqu’au nid.',
        '**Aucun spray** en attendant : le nid n’en souffre pas, l’appât si.',
        '**Douze mois de garantie**, avec attestation pour propriétaire, copropriété ou inspection.',
        '**Sept jours sur sept**, y compris le soir, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Gabarit des espèces, longévité, vitesse d’action des appâts : ces repères viennent de fiches universitaires (Californie, Kentucky) et d’articles encyclopédiques, référencés en pied de page. Sur l’organisation d’une fourmilière, du vol nuptial à la reine : [vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Insecte non identifié ? Quelques questions sur [notre page d’identification](/identifier-nuisible) suffisent ; photos comparées des espèces sur [notre guide des fourmis](/fourmis), protocole complet sur [la page dédiée au traitement](/services/fourmis).',
    methodes: {
      titre: 'Appât, nid, entrées, abords : comment nous traitons les fourmis à Orly',
      intro: 'Haie de la Cité Jardin, tour du grand ensemble, cave du Vieil Orly : les outils restent les mêmes, leur dosage change d’un logement à l’autre.',
      items: [
        { t: 'Le gel ajusté à l’espèce', x: 'Sucré, gras ou protéines : les besoins d’une colonie varient avec l’espèce et la saison, et nous choisissons la formule en conséquence. Les gouttes, discrètes, partent au nid dans le jabot des ouvrières et nourrissent larves et reine.' },
        { t: 'Le nid traité sur place', x: 'Nid visible au pied d’une haie, sous un pavé, dans une solive ? Notre technicien **Certibiocide** l’atteint directement, appât en complément. Avec la charpentière, le produit va droit dans les galeries du bois.' },
        { t: 'Les passages refermés', x: 'Pour l’université du Kentucky, colmater appuis, bas de portes et percements de gaines achève le travail, une fois la piste remontée. Nous dressons la liste de ces points avec vous.' },
        { t: 'Le bois sec et les façades dégagées', x: 'Sans humidité, pas de charpentière ; sans végétation collée aux murs, moins de ponts. L’université de Californie recommande d’éloigner haies, paillis et bacs, et nous l’écrivons dans le compte rendu.' },
        { t: 'Ce que nous évitons', x: 'Toute vaporisation sur le passage pendant l’action de l’appât, et les fumigènes : ils nettoient la vitrine quelques jours, la colonne revient par un autre interstice.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos fourmis à notre société de désinsectisation à Orly',
      items: [
        { t: 'Un tarif clair', x: 'Un plancher connu, 120 € TTC en appartement ; ailleurs, un chiffrage offert à partir de vos images.' },
        { t: 'L’espèce reconnue', x: 'Pas de gel générique : chaque fourmi reçoit l’appât qui lui convient.' },
        { t: 'Le nid ciblé', x: 'La colonie entière est visée, pour un résultat qui tient au-delà du week-end.' },
        { t: 'Des techniciens Certibiocide', x: 'Formation réglementaire, produits homologués, gouttes posées hors d’atteinte.' },
        { t: 'Des conseils sur le bâti', x: 'Haies, seuils, joints, solives : nous montrons par où la colonne passe.' },
        { t: 'Une équipe disponible', x: 'Basés à Saint-Maurice, nous revenons vérifier à Orly sans tarder, du Vieil Orly aux bords de Seine.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Orly : les gestes utiles et ceux à proscrire',
      faire: [
        'Enfermer **sucre, confitures, gâteaux** et céréales dans des récipients clos.',
        'Ôter la **gamelle** de l’animal dès son repas fini.',
        'Suivre des yeux le **parcours** des fourmis jusqu’à son terme.',
        'Prendre une **photo** de près, un centime posé à côté.',
        'Signaler un dépôt de **sciure** ou un essaimage dans la maison.',
      ],
      eviter: [
        'Asperger la colonne d’**insecticide**.',
        'Faire fonctionner un **fumigène** chez soi.',
        'Frotter la piste à l’**eau de Javel** la veille de notre venue.',
        'Éparpiller des **appâts de supermarché** un peu partout.',
        'Combler la fente avant notre diagnostic.',
      ],
      note: 'Cuisine envahie ? Lisez nos conseils : [venir à bout des fourmis de cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Orly, trois paramètres font le prix d’un traitement anti-fourmis : l’espèce, l’étendue à couvrir et l’existence d’un extérieur (jardin, haie, terrasse). Vos photos nous permettent de l’annoncer avant de venir.',
    garantie: {
      titre: 'Les fourmis reviennent à Orly ? Notre garantie en pratique',
      paras: [
        'Derrière un retour de fourmis se cache d’ordinaire l’une de ces causes : une colonie voisine qui a trouvé un nouveau passage (haie, dallage, appartement mitoyen), un bois que rien n’a asséché dans le cas de la charpentière, ou un spray employé sur le trajet, fatal aux ouvrières avant qu’elles aient livré le gel.',
        'Douze mois durant, une réapparition de la même espèce dans les pièces traitées nous fait revenir, constater et compléter. Si l’origine se trouve sur le palier, dans une gaine partagée ou chez un voisin, notre rapport vous donne de quoi réclamer une intervention au bailleur ou au syndic.',
      ],
    },
    pros: {
      titre: 'Bailleurs, entreprises et commerces d’Orly : un plan contre les fourmis',
      intro: 'Grand ensemble, zones d’activités, commerces du centre : chaque site a son protocole, et chaque visite son rapport.',
      items: [
        { t: 'Bailleurs du grand ensemble', x: 'Pierre au Prêtre, Hautes Bornes, Calmette, Tilleuls, Aviateurs : tous les logements signalés d’abord, les parties communes ensuite, ordre impératif face à la pharaon.' },
        { t: 'Zones d’activités', x: 'SENIA, Chaudronniers, Clos Pantin : quais, stocks et réfectoires passés au peigne fin, traitement des pistes au gel, rapport écrit.' },
        { t: 'Restaurants et commerces de bouche', x: 'Place Gaston-Viens, abords des gares : passage hors service, appâts tenus à l’écart des aliments, justificatif conforme au règlement (CE) 852/2004.' },
        { t: 'Établissements publics', x: 'Écoles, gymnases, locaux chauffés : diagnostic rigoureux, gel discret, horaires en dehors du public, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des fourmis à Orly',
      items: [
        { t: 'Les fentes', x: 'Mastic sur les joints de seuil et de plinthe abîmés, mousse ou plâtre autour des tuyaux qui traversent le mur.' },
        { t: 'Les haies et massifs', x: 'Taillez les haies loin de la façade, écartez paillis et jardinières du pied des murs.' },
        { t: 'Le bois', x: 'Une gouttière qui fuit, une cave sans aération, une planche pourrie : trois invitations pour la charpentière, à supprimer.' },
        { t: 'Le plan de travail', x: 'Aucune trace de sirop, pas de corbeille de fruits trop mûrs, sac poubelle descendu le soir.' },
        { t: 'L’œil au printemps', x: 'En avril, une ronde rapide autour des seuils et de la terrasse : une colonne débutante se stoppe sans peine.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Orly (94310) : notre société de désinsectisation intervient rapidement',
      paras: [
        'Restaurant envahi la veille d’une visite sanitaire, fourmis dans un lit de bébé, ailés qui s’échappent d’une cloison : ces **urgences** prennent le pas sur le reste, soirées et week-ends inclus.',
        'Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**, et nous fixons ensemble prix et horaire. L’**exterminateur** part de Saint-Maurice avec un gel pour chacune des quatre fourmis présentes en ville.',
      ],
    },
    mairieNote: 'À Orly, des fourmis qui proviennent des caves, couloirs ou locaux partagés relèvent du bailleur ou du syndic : un courrier daté s’impose en premier. La mairie n’est sollicitée qu’en l’absence de réponse et en cas d’atteinte à la salubrité.',
  },
}

export default fiche
