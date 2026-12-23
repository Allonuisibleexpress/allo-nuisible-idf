// Cafards à Versailles (78000) : page écrite le 23/12/2026 pour la ville. Fil conducteur : le côté façade et le côté service des bâtiments.
// Faits : geo.api.gouv.fr (78646), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/versailles.txt).
// Écartés par prudence : caves voûtées et hôtels particuliers (non sourcés), nombre d’habitants de Satory, nombre de voyageurs des gares.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78646', 'Versailles')
const INSEE = { label: 'Insee, dossier complet, Versailles (78646) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78646' }
const WIKI_VERSAILLES = wiki('Versailles', 'quartiers, secteur sauvegardé, halles Notre-Dame, ru de Marivel, gares')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Versailles, on admire les façades. Les cafards, eux, préfèrent l’envers : l’office, la plonge, la gaine, le dessous d’évier que l’on n’ouvre jamais. Studio du quartier Notre-Dame, chambre d’hôtel, cuisine familiale de Porchefontaine ou stand des halles, nous inspectons ce côté-là, sans abîmer l’autre.',
  societe: {
    titre: 'Société de désinsectisation à Versailles (78000) : intervenir côté service, respecter le côté façade',
    paras: [
      'La préfecture des Yvelines abrite **84 095 habitants** et **43 246 logements**, dont **88,7 % d’appartements** (Insee, 2023). Près d’une résidence principale sur quatre, **9 217** exactement, a été achevée avant 1919. Ces murs ont connu plusieurs cuisines, plusieurs plomberies, parfois plusieurs plans. Chaque raccord ajouté peut avoir laissé un vide, et un cafard n’a besoin que de quelques millimètres.',
      'Le travail de notre **société de désinsectisation** consiste à trouver ce vide sans démolir ce qui l’entoure. Une moulure, un parquet ancien, un carrelage que l’on ne fabrique plus : rien de cela n’a besoin d’être déposé pour placer un appât. Nous passons par les trappes, les plinthes amovibles, les pieds de meubles et les grilles d’appareils, puis nous vous montrons ce que la lampe a révélé.',
      'Notre équipe part de **Saint-Maurice** et rejoint Versailles du lundi au dimanche ; une visite en soirée n’entraîne aucun supplément. Si l’insecte trouvé n’est pas une blatte, d’autres pages vous attendent : [punaises de lit à Versailles](/punaises-de-lit/versailles), [fourmis à Versailles](/fourmis/versailles), [acariens à Versailles](/acariens/versailles), [puces à Versailles](/puces/versailles), ou [souris à Versailles](/souris/versailles) quand les traces sont plus grosses qu’un grain de poivre.',
    ],
  },
  chiffres: [
    { valeur: '24,5 %', texte: 'des résidences principales de Versailles datent d’avant 1919 (9 217 logements). L’âge d’un mur ne crée pas de cafards ; il augmente le nombre de reprises de plomberie à vérifier.', source: INSEE },
    { valeur: '872 chambres', texte: 'réparties dans 17 hôtels versaillais. Pour un établissement, une blatte photographiée par un client compte double : il faut traiter vite et pouvoir prouver ce qui a été fait.', source: INSEE },
    { valeur: '13 à 16 mm', texte: 'pour une blatte germanique adulte : à peine la largeur d’un ongle. Elle se glisse derrière une plinthe que l’on croyait jointive.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'au moins sont nécessaires, d’après l’université de Californie, pour constater une baisse nette avec un gel appât. Le calme du lendemain ne veut donc rien dire, ni l’agitation d’ailleurs.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Des halles Notre-Dame à Satory : les coulisses où nous cherchons les cafards à Versailles',
    intro: 'La ville bâtie compte huit quartiers autour de trois avenues en éventail. Nous les avons regroupés en cinq coulisses, parce qu’une réserve de commerce, une cour d’immeuble et une cuisine de pavillon ne s’inspectent pas dans le même ordre.',
    zones: [
      {
        nom: 'Notre-Dame, l’arrière des boutiques',
        texte: 'Rue de la Paroisse, rue Hoche, rue du Maréchal-Foch, place du Marché-Notre-Dame ceinturée par ses **halles** : c’est le secteur le plus commerçant de Versailles. La vitrine n’intéresse personne à six pattes, la réserve si. Nous regardons les palettes, l’arrière des vitrines réfrigérées, le local où les cartons attendent la collecte. Pour les logements situés au-dessus, la question est simple : un tuyau du commerce traverse-t-il votre plancher ? Si oui, nous posons un piège à cet endroit avant de conclure quoi que ce soit.',
        photo: photoVille('versailles', 'notre-dame-chevet.jpg', 'Le chevet à dôme de l’église Notre-Dame de Versailles entre des immeubles anciens du quartier', 'Autour de l’**église Notre-Dame** : entre commerce et logement, le point à contrôler est le passage du tuyau dans le plancher.', 'Giogo', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_de_Versailles_01.jpg'),
      },
      {
        nom: 'Saint-Louis, les petites cours et les murs communs',
        texte: 'Au sud de l’axe du château, le quartier **Saint-Louis** est tracé en damier autour de son carré. Une large part de ce quartier est couverte par un secteur sauvegardé, d’après Wikipédia : raison de plus pour choisir des gestes réversibles. Aucun perçage en façade, aucun produit projeté sur un enduit ancien. Nous examinons la cour, le regard d’évacuation, le mur partagé avec la maison d’à côté, puis la cuisine. Deux voisins qui comparent leurs dates d’observation nous font gagner un temps précieux.',
        photo: photoVille('versailles', 'carre-saint-louis.jpg', 'Les maisons basses d’un carré du quartier Saint-Louis à Versailles', 'Un **carré Saint-Louis** : maisons basses et voisines, on interroge le mur commun avant d’accuser la rue.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Vue_du_carr%C3%A9_Saint-Louis.JPG'),
      },
      {
        nom: 'Les Chantiers et l’avenue de Paris, entre deux trains',
        texte: 'La **gare des Chantiers** relie Versailles à Montparnasse, à La Défense et bien au-delà. Autour d’elle et de l’avenue de Paris, on déjeune vite, on travaille tard, on rentre avec un sac de voyage. Les endroits sensibles suivent ce rythme : coin café d’un bureau, casier où traîne un sandwich, studio dont l’occupant n’est là que quatre nuits par semaine. Les blattes profitent des lieux que l’on traverse sans les regarder. Un piège daté sous l’évier garde l’œil ouvert à votre place.',
        photo: photoVille('versailles', 'avenue-paris.jpg', 'Le terre-plein central de l’avenue de Paris à Versailles, avec ses arbres d’alignement et sa piste cyclable', 'L’**avenue de Paris** : dans les bureaux et les studios de passage, l’alerte vient d’un piège plutôt que d’un occupant.', 'Cadouf', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Versailles_avenue_de_Paris_terre-plein.jpg'),
      },
      {
        nom: 'Montreuil et Porchefontaine, la buanderie avant le salon',
        texte: 'À l’est, **Montreuil** vit autour de sa rue commerçante ; au sud-est, **Porchefontaine** est surtout résidentiel. Versailles ne compte que **4 363 maisons**, soit 10,1 % de ses logements, et c’est dans ce type d’habitat que l’on nous parle d’une bête noire vue en bas de l’escalier. Nous descendons alors directement : bonde de sol, siphon de lave-linge, porte de cave qui ferme mal. Le jardin vient en dernier, car une blatte orientale qui entre le fait par le bas du bâtiment.',
        photo: photoVille('versailles', 'orangerie-montreuil.jpg', 'L’orangerie jaune du domaine de Montreuil à Versailles devant une pelouse', 'L’**orangerie du domaine de Montreuil** : dans les maisons de l’est versaillais, l’inspection commence par la pièce la plus basse.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Orangerie_Montreuil.jpg'),
      },
      {
        nom: 'Clagny-Glatigny, Jussieu, Satory : les immeubles posés dans la verdure',
        texte: 'Une pelouse devant l’entrée ne change rien à ce qui se passe dans une gaine. L’Insee dénombre **10 115 résidences principales** achevées de 1946 à 1970 et **10 109** de 1971 à 1990 : ensemble, plus de la moitié de celles que compte Versailles. À **Satory**, l’habitat est constitué uniquement d’immeubles. Dans une résidence, nous notons l’étage, la colonne et le côté de la cuisine de chaque logement qui a vu un insecte. Trois croix alignées sur le plan disent où traiter ; trois croix dispersées disent d’attendre les pièges.',
        photo: photoVille('versailles', 'residences.jpg', 'Résidences de six étages en pierre claire, aux volets orangés, au milieu de pelouses arborées, à Versailles', 'Des **résidences** entourées de pelouses : on repère la colonne touchée avant de choisir les appartements à traiter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Tranquillit%C3%A9_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Portraits de cafards versaillais : quatre silhouettes à ne pas confondre',
    intro: 'Inutile d’être entomologiste. Une image nette, prise de dessus, avec un objet courant pour l’échelle, permet déjà de trancher entre une blatte de cuisine et une blatte de sous-sol. Voici ce que nous regardons sur les clichés que l’on nous envoie.',
    items: [
      {
        nom: 'La germanique, habituée des cuisines',
        texte: 'Couleur caramel, corps aplati, **deux lignes sombres** sur le bouclier qui suit la tête. Elle vit dedans toute l’année, près de la chaleur et de l’eau. Ouvrez la porte du meuble sous évier d’un coup sec : si plusieurs insectes filent vers la charnière, leur cachette est probablement toute proche ([reconnaître le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : deux bandes foncées sur fond caramel, la signature des cuisines et des offices.' },
      },
      {
        nom: 'L’orientale, dame des sous-sols',
        texte: 'Noire ou presque, brillante, longue de **18 à 29 mm**, elle marche sans se presser et ne vole pas. Son domaine : caves, égouts, canalisations. Quand un client d’hôtel la croise dans une salle d’eau de rez-de-chaussée, nous commençons par la bonde de douche et la trappe technique, jamais par la literie ([que faire d’un cafard noir](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : vue en rez-de-chaussée ou en cave, elle oriente la recherche vers les évacuations.' },
      },
      {
        nom: 'L’oothèque, le coffret à œufs',
        texte: 'La femelle germanique transporte au bout de l’abdomen un étui brun d’environ **6 mm**, qui renferme en général une trentaine d’œufs. Trouvé vide dans une rainure de tiroir, il raconte le passé ; trouvé plein, il annonce la suite. Dans les deux cas, glissez-le dans une petite boîte et photographiez l’endroit exact où il se trouvait.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : l’emplacement de l’étui nous renseigne autant que l’étui lui-même.' },
      },
      {
        nom: 'La nymphe, miniature sans ailes',
        texte: 'Elle mesure **3 mm** à la naissance, paraît presque noire et court en zigzag. On la prend pour une poussière qui bouge. Une seule nymphe derrière la bouilloire compte plus, pour nous, qu’un adulte isolé près de la porte : elle est née tout près et n’a pas voyagé ([suivre les étapes de la vie d’un cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : là où elles apparaissent, le refuge n’est qu’à quelques pas.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un cafard passe inaperçu si longtemps dans certains logements de Versailles',
    paras: [
      'D’abord parce qu’on y vit seul. **16 087 ménages** versaillais ne comptent qu’une personne, soit 42,6 % du total (Insee, 2023). Une seule paire d’yeux, une seule heure de lever, un seul côté du plan de travail utilisé : la blatte peut occuper l’autre moitié de la cuisine pendant des semaines. Lorsque la rencontre a enfin lieu, l’occupant croit au début de l’histoire, alors qu’il en lit parfois le troisième chapitre.',
      'Ensuite parce que certains appartements dorment. L’Insee recensait **1 214 résidences secondaires et logements occasionnels** à Versailles en 2012, et **2 074** en 2023. S’y ajoutent **3 436 logements vacants**. Personne n’y rallume la lumière la nuit, l’eau des siphons peut s’évaporer, un paquet de biscuits rester ouvert. Si vous possédez un tel pied-à-terre, demandez à la personne qui relève le courrier de jeter un œil sous l’évier et de tirer un peu d’eau ([siphons et canalisations, le détail](/blog/cafards-salle-de-bain-canalisations)).',
      'Il y a aussi une raison de décor. Dans un immeuble ancien rénové, un coffrage peut cacher des tuyaux désaffectés, et une belle cuisine moderne peut tourner le dos à une maçonnerie jamais rebouchée. Nous ne présumons de rien : une lampe et un miroir glissés derrière le socle donnent la réponse. Si le vide est propre et sec, nous passons à autre chose et vous n’aurez rien démonté pour rien.',
      'Reste l’eau que l’on ne voit plus. Le **ru de Marivel**, l’un des deux ruisseaux qui drainent la ville, est devenu un égout entièrement couvert, indique Wikipédia. Faut-il en déduire que les blattes orientales remontent de là ? Non, rien ne le démontre. Mais tout immeuble est relié à un réseau d’assainissement, et la frontière entre ce réseau et votre logement tient à peu de chose : un siphon en eau, un tampon bien posé, un joint en bon état. Voilà ce que nous contrôlons.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Versailles (78000) : quatre temps, et rien d’abîmé',
    etapes: [
      { t: 'Le repérage à distance', x: 'Vous décrivez le lieu, l’étage, l’âge approximatif de la cuisine et vous joignez une image. Nous annonçons l’espèce probable et le budget : **dès 120 € TTC pour un T1 ou un T2**, devis gratuit pour un logement plus grand, un immeuble ou un établissement ([grille des tarifs](/tarifs/cafards)).' },
      { t: 'La visite des coulisses', x: 'Le technicien demande où l’on ne va jamais : dessous de baignoire, dos du four, placard du compteur. Il relève déjections, mues et étuis, puis trace un croquis. Vous savez, à la fin de ce tour, quelle pièce est un refuge et laquelle n’est qu’un passage.' },
      { t: 'Le traitement, choisi pour le support', x: 'Le **gel appât** va dans les fentes des meubles et des appareils. La **vapeur sèche** s’emploie sur carrelage, inox et joints, jamais sur un vernis ancien. Une pulvérisation ciblée d’**insecticide professionnel**, réservée à nos techniciens **Certibiocide**, complète le traitement si la colonie dépasse la cuisine.' },
      { t: 'La fermeture et la preuve', x: 'Quand les insectes ont disparu des pièges, nous comblons les passages repérés avec une matière qui convient au mur. Les contrôles suivent le calendrier inscrit au devis. Vous recevez l’attestation, le croquis et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Versailles (78000) : cinq exemples types, de l’hôtel à la cuisine familiale',
    cas: [
      { t: 'Exemple type : l’hôtel et le plateau du petit déjeuner', x: 'Une femme de chambre signale un insecte sur un plateau revenu de l’étage. La chambre est visitée, mais la piste mène à l’office où l’on empile la vaisselle tiède. Le gel est placé sous le passe-plat et derrière la machine à café. La direction reçoit un compte rendu, la chambre rouvre après contrôle.' },
      { t: 'Exemple type : le studio sous les toits', x: 'Une plaque, un réfrigérateur de poche, une douche dans un angle. Tout tient dans un seul mur technique, et c’est lui que les blattes occupent. On vide l’unique placard, on traite les perçages des tuyaux, on laisse trois pièges. Un logement si petit se traite vite, à condition de ne pas reposer les provisions au même endroit.' },
      { t: 'Exemple type : la grande cuisine familiale rénovée', x: 'Four encastré à mi-hauteur, îlot, cave à vin électrique. L’insecte se montre près de l’îlot, le refuge est dans la colonne du four, tiède en permanence. La grille d’aération suffit à atteindre l’arrière. Aucun meuble n’est descellé.' },
      { t: 'Exemple type : le commerce de bouche et l’arrivage du matin', x: 'Les cageots passent directement du camion à la réserve. Un piège placé au point de dépôt capture deux blattes en une semaine. On isole la marchandise reçue, on traite l’arrière des armoires froides, et l’on change une habitude : déballer sur le seuil, pas dans la réserve.' },
      { t: 'Exemple type : l’appartement prêté à un proche', x: 'Un neveu y loge pendant ses études, la famille propriétaire habite ailleurs. Il voit des insectes et n’ose pas le dire. Une photo envoyée par l’un, un devis validé par l’autre : le traitement a lieu avant les vacances, au lieu d’attendre la rentrée.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Versailles : propriétaire, locataire, occupant gratuit, qui règle la facture ?',
    paras: [
      'Prenons les trois situations que l’Insee distingue. **19 179 ménages** versaillais sont locataires, 16 147 possèdent leur logement et **2 410 sont logés gratuitement** (2023). Pour les premiers, la loi du 6 juillet 1989, article 6, fixe la règle de départ : le bailleur remet un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Si l’infestation vient d’un manque d’entretien de l’occupant, le bailleur peut le faire valoir ; c’est alors une question de faits et de preuves.',
      'La bonne démarche tient dans une enveloppe : une lettre datée, des photos, la liste des pièces touchées, une demande claire. Conservez-en un double. Sans réponse, l’**ADIL** vous explique gratuitement vos droits et le **conciliateur de justice** aide les parties à s’entendre, sans rendre de jugement. Pour un logement de fonction ou prêté, relisez la convention d’occupation, ou demandez à celui qui met le logement à disposition ce qu’elle prévoit.',
      'Le propriétaire occupant commande et règle le traitement chez lui. Dès que l’insecte sort de l’appartement, vers le palier, la gaine ou le sous-sol, la main passe au **syndic**. Les frais de désinsectisation des parties communes font partie des charges qu’un bailleur peut répercuter, rappelle service-public.fr. Notre croquis aide à fixer cette frontière noir sur blanc ([copropriété et location, le guide](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des cafards dans un studio à Versailles ?', a: 'Le traitement démarre à **120 € TTC**, pour un studio comme pour un deux-pièces. Le devis gratuit énumère les gestes prévus et les éventuelles visites de contrôle, si bien que vous savez ce que vous achetez avant de dire oui ([voir tous les tarifs](/tarifs/cafards)).' },
    { q: 'Mon appartement se trouve dans le secteur sauvegardé : le traitement abîme-t-il les boiseries ?', a: 'Non, si l’on choisit la bonne technique. Le gel se dépose en points minuscules dans des endroits cachés, et la vapeur est réservée au carrelage et au métal. Montrez-nous les éléments anciens dès l’arrivée : le technicien vous dira où il compte intervenir avant de sortir son matériel.' },
    { q: 'J’habite au-dessus d’un commerce près du marché Notre-Dame : est-il forcément à l’origine des cafards ?', a: 'Non. L’insecte peut venir du commerce, mais aussi d’un autre étage ou de votre dernier colis. Des pièges posés autour de la canalisation et près de la porte d’entrée départagent ces pistes en quelques nuits. Mieux vaut proposer au commerçant un traitement commun, relevé en main, qu’arriver avec un soupçon.' },
    { q: 'Je dirige un hôtel à Versailles : comment traiter les cafards sans fermer d’étage ?', a: 'Nous travaillons par petits groupes de pièces : office, lingerie, puis les chambres situées sur la même descente d’eau. Un traitement au gel se pose sans évacuer l’étage et laisse le reste de l’établissement ouvert. Une chambre pulvérisée, elle, reste fermée le temps indiqué par le technicien.' },
    { q: 'Un client a photographié un cafard dans sa chambre, que lui répondre ?', a: 'Remerciez-le, changez-le de chambre et notez l’heure et l’endroit. Bloquez la pièce sans la nettoyer à fond, car les traces nous servent. Appelez-nous ensuite. Une attestation d’intervention datée vous permettra de répondre par des faits, y compris en ligne.' },
    { q: 'Les cafards peuvent-ils arriver par la gare des Chantiers dans mes bagages ?', a: 'Oui, un insecte peut voyager dans un sac, même si nous ne pouvons pas en mesurer la probabilité. Après un séjour dans un lieu infesté, ouvrez la valise dans la baignoire, secouez les affaires et videz les poches où il restait à manger. Un piège sous l’évier complète la vérification.' },
    { q: 'Je loue une chambre étudiante à Versailles et la cuisine est partagée : qui fait traiter ?', a: 'La cuisine commune relève du propriétaire ou du gestionnaire. Prévenez-le par écrit, de préférence avec les autres occupants. En attendant, gardez vos aliments dans une boîte à clapets, lavez la vaisselle le soir et n’emportez pas de nourriture ouverte dans la chambre.' },
    { q: 'Dans une résidence de Satory ou de Jussieu, faut-il traiter tous les étages ?', a: 'Pas systématiquement. Nous commençons par les logements signalés et ceux qui leur sont accolés, au-dessus, au-dessous et sur le côté. Si les pièges restent vides chez les voisins, le périmètre s’arrête là. S’ils se remplissent, le gestionnaire dispose d’un relevé pour élargir le traitement.' },
    { q: 'Une bête noire est apparue dans ma cave de Porchefontaine : est-ce une punaise, un cafard, autre chose ?', a: 'Une photo nous le dira. Une blatte orientale est grande, luisante, avec de longues antennes, et reste au sol. Un petit coléoptère de jardin a le dos bombé et des antennes courtes. Le traitement n’est justifié que dans le premier cas ([les sosies du cafard](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Je rouvre un pied-à-terre fermé depuis l’été : comment vérifier avant d’y dormir ?', a: 'Allumez brusquement la cuisine en arrivant, puis ouvrez le meuble sous évier et le bas du réfrigérateur. Faites couler chaque robinet une minute pour remplir les siphons. Si rien ne bouge, laissez tout de même deux pièges pour la nuit : ils verront ce que votre arrivée a fait fuir.' },
    { q: 'Le lave-vaisselle encastré est-il une cachette à cafards ?', a: 'Oui, c’est même l’une des premières que nous ouvrons. Il réunit chaleur, vapeur, restes de repas et obscurité derrière une façade décorative. Retirez la plinthe si elle se déclipse et regardez avec une lampe. N’y versez aucun insecticide : la vaisselle passe par là.' },
    { q: 'Un vide-cave ou une brocante peut-il ramener des cafards à la maison ?', a: 'Oui, surtout avec un petit appareil électrique, un carton ou un meuble de cuisine. Une chaise en bois nettoyée présente peu d’intérêt pour une blatte. Examinez les tiroirs, les dessous et les compartiments à piles avant de monter l’objet chez vous.' },
    { q: 'Pourquoi en vois-je davantage deux jours après la pose du gel ?', a: 'Parce que les insectes intoxiqués perdent leurs réflexes et sortent à la lumière. C’est un effet connu de l’appât, pas un échec. Laissez les points en place, ramassez les cadavres avec un essuie-tout et attendez au moins une semaine avant de juger.' },
    { q: 'Puis-je faire venir mon employé de maison pendant la semaine du traitement ?', a: 'Oui, à condition de lui transmettre deux consignes : ne pas laver l’intérieur des charnières ni les endroits marqués, et n’utiliser aucun aérosol. Le sol, les plans de travail et la vaisselle s’entretiennent comme d’habitude. Nous laissons une feuille à poser sur le réfrigérateur.' },
    { q: 'Le gel présente-t-il un risque pour un jeune enfant ou un chat ?', a: 'Il s’agit d’un produit biocide : il doit donc rester hors de leur portée. Nous le plaçons dans des fentes, derrière des façades ou en boîte fermée, et nous vous indiquons chaque emplacement. Si une boîte se déplace, n’y touchez pas à mains nues et prévenez-nous.' },
    { q: 'Le bicarbonate et l’acide borique suffisent-ils contre une petite infestation ?', a: 'Nous ne vous conseillons pas de compter dessus. L’efficacité dépend de l’endroit, de la dose et de l’humidité, et une poudre répandue dans une cuisine crée d’autres soucis. Notre article sur les [remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate) fait le tri entre ce qui aide et ce qui déplace le problème.' },
    { q: 'Les cafards peuvent-ils gêner une personne qui a de l’asthme ?', a: 'Oui, les blattes laissent des allergènes capables d’aggraver un asthme. Signalez-nous ce point avant la visite : nous privilégierons un appât ou la vapeur, et nous conseillerons un nettoyage à l’aspirateur puis au linge humide une fois l’infestation terminée. Le suivi médical, lui, revient au médecin.' },
    { q: 'Quel est le délai pour une urgence cafards à Versailles un samedi soir ?', a: 'Il dépend des visites en cours, et nous vous le donnons franchement au téléphone. L’équipe travaille le samedi soir et le dimanche au tarif habituel. Précisez s’il s’agit d’un commerce, d’un hôtel ou d’un logement avec un nouveau-né, pour que nous classions l’**urgence** correctement.' },
    { q: 'Traitez-vous les cafards ailleurs dans les Yvelines ?', a: 'Oui. Au sud-ouest, sans toucher Versailles, [Montigny-le-Bretonneux](/cafards/montigny-le-bretonneux) et [Trappes](/cafards/trappes) ont leur page. Pour une commune limitrophe comme Viroflay, Buc, Guyancourt, Saint-Cyr-l’École ou Le Chesnay-Rocquencourt, appelez-nous et consultez la page [cafards dans les Yvelines](/cafards/yvelines).' },
    { q: 'Que dois-je préparer pour obtenir un devis précis ?', a: 'Trois choses : une photo de l’insecte ou des traces, une vue large de la cuisine, et le nombre de pièces. Ajoutez, si vous le savez, l’année des derniers travaux. Envoyez le tout par WhatsApp au **07 68 07 72 19** ; le devis est gratuit et vous restez libre de le refuser.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VERSAILLES,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Versailles (78000) : ce qu’il faut retenir avant d’appeler',
      points: [
        '**Le réflexe** : photographier l’insecte et l’endroit, sans rien vaporiser.',
        '**Le budget** : dès 120 € TTC pour un studio ou un deux-pièces, devis gratuit pour le reste ([tarifs cafards](/tarifs/cafards)).',
        '**Le bâti ancien** : gel et vapeur se choisissent selon le support, rien n’est percé sans votre accord.',
        '**L’hôtel** : on traite l’office et la descente d’eau, pas uniquement la chambre signalée.',
        '**La résidence** : on relève la colonne touchée, puis on décide du nombre de logements.',
        '**Le délai d’action** : une semaine au moins pour voir le gel produire son effet.',
        '**La suite** : croquis des passages, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Les données de logement et d’hôtellerie viennent de l’Insee : elles décrivent la ville, elles ne disent rien du nombre de cuisines infestées à Versailles. Nous ne disposons d’aucun recensement des cafards par commune, et nous préférons l’écrire plutôt que d’en inventer un.',
    interventionNote: 'Vous voulez voir à quoi ressemble un refuge une fois l’appareil déplacé ? Les photos ci-après ont été prises lors de nos passages en Île-de-France. La méthode complète est expliquée sur la page [traitement des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Marbre, inox, parquet : quelle méthode anti-cafards pour quel support à Versailles ?',
      intro: 'Dans une ville où une cuisine d’hôtel voisine avec un appartement ancien, le choix du produit commence par le matériau. Voici comment nous raisonnons, surface par surface.',
      items: [
        { t: 'Bois verni, moulures, placards d’époque : le gel seul', x: 'Une goutte de la taille d’un grain de riz, posée dans une rainure ou contre une charnière, n’atteint pas le décor. L’appât est consommé la nuit, et l’UC IPM lui accorde de meilleurs résultats qu’à la pulvérisation.' },
        { t: 'Inox, carrelage, joints : la vapeur sèche', x: 'Parfaite pour une plonge ou une salle d’eau. La chaleur agit au contact, y compris sur les œufs, puis la surface sèche rapidement. Elle ne protège pas pour la suite, d’où l’intérêt d’un appât posé après elle.' },
        { t: 'Maçonnerie brute, cave, local technique : la pulvérisation', x: 'Les fissures d’un mur de sous-sol se traitent en ligne étroite avec un insecticide professionnel. L’accès est fermé le temps nécessaire. Cette étape vise surtout les blattes orientales et les colonies étendues.' },
        { t: 'Vide derrière un meuble : l’inspection à la lampe', x: 'Avant de traiter un espace inaccessible, nous voulons savoir s’il est habité. Un miroir, une lampe fine, un piège glissé au bout d’une réglette : trois moyens simples de ne pas travailler à l’aveugle.' },
        { t: 'Trou autour d’un tuyau : le rebouchage réversible', x: 'Mortier, mastic ou collerette selon le mur, posés après l’élimination. Dans un immeuble ancien, nous évitons les mousses débordantes et nous signalons au syndic ce qui relève des parties communes.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier le traitement et de nous ouvrir les coulisses de votre logement à Versailles',
      items: [
        { t: 'La discrétion d’un échange direct', x: 'Un numéro, une photo, une personne qui répond. Dans un hôtel ou une copropriété, vous choisissez qui est informé et à quel moment.' },
        { t: 'Le soin des matériaux', x: 'Protection des sols, essai sur une zone cachée en cas de doute, aucun meuble tiré sans vérifier ses pieds.' },
        { t: 'Le croquis des passages', x: 'Un dessin sommaire, mais daté, qui montre refuges et tuyaux. Il servira encore si vous refaites la cuisine dans deux ans.' },
        { t: 'La certification', x: 'Nos applicateurs détiennent le **Certibiocide**, obligatoire pour les produits réservés aux professionnels.' },
        { t: 'La franchise sur l’utilité', x: 'S’il s’agit d’un insecte de passage, nous ne vendons pas de traitement. Un piège et une semaine d’attente suffiront.' },
        { t: 'Le même tarif tous les soirs', x: 'Un rendez-vous à vingt heures ou un dimanche coûte ce que coûte un mardi matin.' },
      ],
    },
    attente: {
      titre: 'Avant la visite cafards à Versailles : les bons gestes et les fausses bonnes idées',
      faire: [
        'Relever l’**étage, la pièce et l’heure** de chaque observation.',
        'Retrouver, si possible, les **photos des derniers travaux** : elles montrent où passent les tuyaux.',
        'Vider le **meuble sous évier** et poser son contenu sur la table.',
        'Prévenir le **gardien ou le syndic** qu’un accès au sous-sol sera peut-être utile.',
        'Signaler les **matériaux fragiles** et les objets que l’on ne doit pas déplacer.',
      ],
      eviter: [
        'Allumer un **fumigène** la veille : les insectes changeraient de pièce.',
        'Décoller une **moulure** ou arracher une plinthe ancienne.',
        'Jeter l’**électroménager** sur le trottoir sans avis.',
        'Masquer les **traces noires** d’un coup de peinture.',
        'Porter les **cartons de vaisselle** dans la chambre.',
      ],
      note: 'La tentation du fumigène est grande avant l’arrivée d’invités. Lisez d’abord [ce qu’un fumigène fait vraiment aux cafards](/blog/fumigene-anti-cafard).',
    },
    tarifsIntro: 'Un deux-pièces de Saint-Louis, une brasserie face aux halles, un immeuble de vingt lots : trois devis, trois logiques. Le prix du traitement dépend des pièces concernées, des accès difficiles et des contrôles nécessaires. Le chiffre est écrit avant que le technicien ne pose sa mallette.',
    garantie: {
      titre: 'Un an de garantie contre les cafards à Versailles : comment la faire jouer',
      paras: [
        'Gardez l’attestation avec les papiers du logement. Si une blatte se montre dans une pièce traitée au cours des **douze mois**, envoyez-nous une image et la date. Nous reprenons le croquis d’origine : même refuge ou nouvelle arrivée ? La réponse détermine le traitement, et un nouveau passage est organisé.',
        'Certains événements méritent un mot de votre part avant même le premier insecte : travaux chez le voisin, changement de locataire, appareil d’occasion, fuite d’eau. Ils n’annulent pas la garantie sur le travail réalisé. Ils nous évitent simplement de chercher longtemps ce que vous saviez déjà.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, halles et bureaux de Versailles : un suivi cafards qui se tient prêt pour le contrôle',
      intro: 'Avec 17 hôtels et un château visité du monde entier, la ville accueille un public qui photographie tout. Le règlement (CE) 852/2004 demande aux exploitants alimentaires des procédures contre les nuisibles ; encore faut-il pouvoir les présenter.',
      items: [
        { t: 'Hôtels de toutes tailles', x: 'Offices, lingerie, local bagages, chambres d’une même colonne. Une fiche navette circule entre la réception et l’étage, et chaque signalement reçoit une réponse écrite.' },
        { t: 'Restaurants et salons de thé', x: 'Plonge, four à pâtisserie, tiroirs réfrigérés. Les passages se calent après le service, et le plan des pièges est affiché en cuisine ([construire son plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Commerçants des halles et des rues voisines', x: 'Contrôle du point de livraison, du stockage des emballages et du dessous des vitrines froides, avant l’ouverture.' },
        { t: 'Foyers, Ehpad et bureaux', x: 'Tisanerie, salle de pause, cuisine centrale : nous fixons avec la direction les horaires et la méthode, en tenant compte des personnes fragiles.' },
      ],
    },
    prevention: {
      titre: 'Garder ses coulisses propres : cinq gestes contre les cafards à Versailles',
      items: [
        { t: 'Ouvrir ce que l’on n’ouvre pas', x: 'Une fois par trimestre, une lampe derrière la plinthe, sous le four et au fond du placard d’angle. Cinq minutes suffisent.' },
        { t: 'Faire vivre les logements vides', x: 'Eau qui coule, placards vidés, piège daté : la personne qui passe pour le courrier peut s’en charger.' },
        { t: 'Laisser les emballages dehors', x: 'Cartons de vin, cagettes du marché, colis : on déballe dans l’entrée et l’on descend le tout avant la nuit.' },
        { t: 'Associer le plombier', x: 'À chaque réparation, demandez-lui de refermer autour du tuyau. Le trou qu’il laisse est une invitation.' },
        { t: 'Prévenir en deux lignes', x: 'Un message au conseil syndical dès le premier insecte. Il en faut deux pour voir apparaître une colonne.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Versailles (78000) : une réception, une ouverture, un nouveau-né',
      paras: [
        'Les blattes choisissent mal leur moment. Si vous devez servir ce soir ou coucher un bébé dans la pièce voisine, traitez d’abord l’immédiat : aliments au froid ou en boîte, poubelle sortie, berceau écarté des murs, porte de cuisine fermée. Gardez un insecte dans un bocal, il nous fera gagner du temps.',
        'Notre ligne, le **07 68 07 72 19**, répond sept jours sur sept. L’**exterminateur** qui se déplace apporte gel, vapeur et pièges, et commence par rendre la pièce critique utilisable. Le traitement de fond et les rebouchages se programment ensuite, à tête reposée.',
      ],
    },
    mairieNote: 'L’hôtel de ville de Versailles n’envoie pas d’équipe pour des cafards chez un particulier. Parlez-en au **bailleur** si vous louez, au **syndic** si l’insecte circule entre les étages. Quand l’insalubrité d’un immeuble entier est en cause, malgré vos courriers, les services municipaux peuvent recevoir votre signalement.',
  },
}

export default fiche
