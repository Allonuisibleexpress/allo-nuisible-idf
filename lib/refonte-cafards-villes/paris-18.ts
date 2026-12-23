// Cafards à Paris 18e (75018) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-18.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75118', 'Paris 18e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 18e Arrondissement (75118) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75118' }
const WIKI_P18 = wiki('18e arrondissement de Paris', 'quartiers, rues, jardins, limites')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Dans le 18e, tout est affaire de niveaux : on monte à la butte, on descend vers la Chapelle, on empile les cuisines dans des immeubles serrés. Les cafards, eux, suivent les tuyaux d’un palier au suivant. Montmartre, Clignancourt, Goutte-d’Or ou porte de la Chapelle : nous prenons l’escalier dans le bon sens, de la cave au dernier étage, et nous traitons là où ils vivent.',
  societe: {
    titre: 'Société de désinsectisation à Paris 18e (75018) : suivre les cafards étage par étage',
    paras: [
      '**183 127 habitants** sur **5,99 km²** : le 18e serre ses voisins de près, à plus de 30 000 personnes au kilomètre carré. Ajoutez des surfaces modestes et vous obtenez une règle simple. Le cafard d’un palier concerne vite le palier d’à côté, sans que personne ait commis de faute. Traiter une cuisine reste utile ; savoir ce qui se passe au-dessus et au-dessous l’est encore davantage.',
      'Créé en 1860 avec une partie de **Montmartre** et de **la Chapelle**, l’arrondissement a gardé des pentes, des escaliers et des ambiances très contrastées. Notre **société de désinsectisation** ne plaque pas le même scénario sur un deux-pièces de la rue Lamarck et sur une résidence proche des jardins d’Éole. Elle regarde qui habite là, combien de cuisines partagent la colonne et comment entrer chez chacun.',
      'Nos techniciens arrivent de **Saint-Maurice** sept jours sur sept, soirs et week-ends inclus, avec un tarif inchangé. Un autre visiteur vous empoisonne la vie ? Voyez nos pages [rats et souris à Paris 18e](/deratisation/paris-18), [punaises de lit à Paris 18e](/punaises-de-lit/paris-18), [puces à Paris 18e](/puces/paris-18) ou [nettoyage d’un logement encombré à Paris 18e](/nettoyage-diogene/paris-18).',
    ],
  },
  chiffres: [
    { valeur: '37,9 %', texte: 'des résidences principales du 18e ont deux pièces, soit 38 468 logements. Quand le séjour sert de chambre, la cuisine n’est jamais bien loin de l’oreiller.', source: INSEE },
    { valeur: '18 721', texte: 'ménages louent un logement HLM vide, soit 18,4 % du total. Pour une colonne de cuisines, l’accord du bailleur permet de traiter plusieurs portes pendant la même tournée.', source: INSEE },
    { valeur: '18 à 50', texte: 'œufs peuvent tenir dans une seule capsule de blatte germanique. Tuer l’adulte visible sur l’évier ne règle donc que la partie émergée du problème.', source: WIKI_GERMANIQUE },
    { valeur: '13 à 16 mm', texte: 'pour une blatte germanique adulte : à peu près la largeur d’un petit doigt. Assez fine pour disparaître derrière une prise avant que vous ayez attrapé une chaussure.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Paris 18e : des Abbesses à la Chapelle, cinq visites sur le terrain',
    intro: '**Grandes-Carrières**, **Clignancourt**, **Goutte-d’Or** et **la Chapelle** sont les quatre quartiers officiels. Montmartre les domine et mérite son propre arrêt, avec ses restaurants, ses marches et ses murs de soutènement.',
    zones: [
      {
        nom: 'La butte Montmartre et les Abbesses',
        texte: 'Entre la rue Lepic, la **rue des Abbesses** et le Sacré-Cœur, restaurants et logements se partagent des immeubles anciens. Sur un terrain en pente, un rez-de-chaussée côté rue peut devenir un sous-sol côté cour. Nous vérifions ce dénivelé avant de chercher la cave, sinon on passe à côté d’une réserve entière. Chez un restaurateur, l’inspection attend l’extinction des feux et la fin du nettoyage.',
        photo: photoVille('paris-18', 'sacre-coeur.jpg', 'Les coupoles blanches du Sacré-Cœur dominant la butte Montmartre', 'Le **Sacré-Cœur** : sur la butte, la pente nous oblige à repérer les niveaux de l’immeuble avant de poser un appât.', 'Terragio67', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre_-_Paris_-_GT-01_-_2024.jpg'),
      },
      {
        nom: 'Les Grandes-Carrières, de Lamarck à Damrémont',
        texte: 'Le nom du quartier rappelle les carrières de plâtre qui creusaient la butte. Ne cherchez pas la blatte germanique de ce côté : le moteur tiède d’un réfrigérateur lui convient bien mieux. Autour des rues **Lamarck**, **Caulaincourt** et **Damrémont**, nous contrôlons les petites cuisines, la gaine de ventilation et la salle d’eau contiguë. Une photo prise sous l’évier avant la visite nous évite de monter cinq étages sans la bonne lampe.',
        photo: photoVille('paris-18', 'square-carpeaux.jpg', 'Le kiosque à musique du square Carpeaux sous les grands arbres', 'Le **square Carpeaux** : dans les appartements voisins, la gaine et la salle d’eau sont inspectées avec la cuisine.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1340591_Paris_XVIII_square_Carpeaux_kiosque_rwk.jpg'),
      },
      {
        nom: 'Clignancourt, rue Ordener et boulevard Ornano',
        texte: 'Vers **Notre-Dame-de-Clignancourt**, la rue Ordener et le boulevard **Ornano**, commerces et logements s’entremêlent. Le va-et-vient des achats nous intéresse moins que ce qui dort dans la réserve depuis trois mois. Côté habitation, nous demandons si la famille du dessus ou du dessous a posé du gel récemment. Deux traitements faits à des dates différentes, sans se prévenir, peuvent se gêner au lieu de s’additionner.',
        photo: photoVille('paris-18', 'notre-dame-de-clignancourt.jpg', 'Le clocher carré à flèche d’ardoise de l’église Notre-Dame-de-Clignancourt, en contre-jour sur le ciel', 'L’église **Notre-Dame-de-Clignancourt** : dans ce secteur, un mot au voisin du dessous vaut parfois un piège de plus.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Notre-Dame_de_Clignancourt,_Paris_26_December_2016_002.jpg'),
      },
      {
        nom: 'La Goutte-d’Or, Barbès et le square Léon',
        texte: 'Rues étroites, marchés, commerces alimentaires et immeubles anciens donnent à la **Goutte-d’Or** son énergie. Pour un appartement, nous inspectons la cour, la descente d’eaux usées et le mur commun avec le commerce s’il existe. Pour une épicerie, les sacs de riz ou de semoule sont décollés du sol avant notre arrivée. Le gel trouve sa place derrière les rayonnages, jamais au contact des denrées.',
        photo: photoVille('paris-18', 'rue-de-la-goutte-d-or.jpg', 'Une rue pavée de la Goutte-d’Or bordée d’immeubles anciens', 'La **rue de la Goutte-d’Or** : cour, descente d’eaux usées et mur du commerce forment un même parcours d’inspection.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Goutte_Or_-_Paris_XVIII_(FR75)_-_2025-02-01_-_3.jpg'),
      },
      {
        nom: 'La Chapelle, les jardins d’Éole et les résidences',
        texte: 'À l’est, d’anciens terrains ferroviaires ont laissé place aux **jardins d’Éole**, non loin de résidences et d’immeubles. Avec un gardien ou un gestionnaire, une intervention par colonne devient réaliste : affichage, liste des étages, second créneau pour les absents. Nous commençons au local à déchets et montons porte après porte. Le relevé final distingue les cuisines traitées, celles sans trace et celles restées fermées.',
        photo: photoVille('paris-18', 'jardins-d-eole.jpg', 'Les pelouses et la promenade des jardins d’Éole devant des immeubles', 'Les **jardins d’Éole**, à la Chapelle : dans une résidence, un planning par colonne donne sa force au traitement.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1060192_Paris_XVIII_jardins_d%27Eole_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafard de cuisine ou cafard de cave ? Le bon réflexe d’identification à Paris 18e',
    intro: 'Notez deux choses avant toute autre : l’étage et la couleur. Un insecte clair au quatrième et un insecte noir au sous-sol n’appellent ni la même recherche ni le même interlocuteur.',
    items: [
      {
        nom: 'Dans la cuisine : la blatte germanique',
        texte: 'Fine, rapide, brun clair, elle porte **deux lignes parallèles foncées** derrière la tête. Elle aime les endroits tièdes et proches de l’eau : cafetière, four, arrière de l’évier, bloc multiprise. Une température sous **15 °C** empêche ses jeunes de devenir adultes, d’après l’université Rutgers, mais une cuisine habitée en est loin. C’est elle que nous cherchons en premier dans un logement.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : au quatrième comme au premier, l’appareil resté tiède la nuit est son meilleur refuge.' },
      },
      {
        nom: 'Au sous-sol : la blatte orientale',
        texte: 'Noire ou brun foncé, d’une longueur de **18 à 29 mm**, elle paraît énorme au bas d’un escalier. Elle avance lentement, ne vole pas et préfère les lieux sombres et humides. Une grille cassée, un collecteur ou une cave peut l’abriter. Prévenez le syndic avec une photo du lieu entier. Pour aller plus loin : [le cafard noir dans la maison](/blog/cafard-noir-maison).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : en bas de l’escalier, elle met le réseau d’eaux usées sur la liste des contrôles.' },
      },
      {
        nom: 'Entre deux étages : la capsule transportée',
        texte: 'L’oothèque de la blatte germanique, longue d’**environ 6 mm**, voyage avec sa mère jusqu’à l’approche de l’éclosion. Elle peut aussi tomber dans un carton que l’on descend chez un ami ou dans un appareil que l’on remonte. L’emballage suspect ne se secoue pas dans la cage d’escalier : fermez-le, portez-le au local prévu et gardez une image de la capsule.',
        photo: { ...PH_OOTHEQUE, legende: 'La femelle de **blatte germanique** transporte sa capsule : fermez un carton suspect avant de changer d’étage.' },
      },
      {
        nom: 'Partout où il y a une fente : les jeunes',
        texte: 'Trois millimètres environ à la naissance, une couleur foncée, pas d’ailes : la jeune blatte germanique se glisse sous une plinthe comme dans le socle d’une cafetière. Une tache sombre qui court au moment où vous allumez mérite un piège, pas un coup d’éponge. Les images de notre guide [bébé cafard](/blog/bebe-cafard-reconnaitre) facilitent la comparaison.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : une plinthe décollée de quelques millimètres leur suffit pour passer.' },
      },
    ],
  },
  local: {
    titre: 'De la cave aux toits : l’itinéraire d’un cafard dans un immeuble du 18e',
    paras: [
      '**Tout en bas**, nous regardons l’eau et les déchets. Une flaque sous un collecteur, un bac qui ferme mal, un sac de nourriture posé dans une cave : voilà de quoi alimenter une visite nocturne. La présence d’anciennes carrières sous Montmartre n’ajoute pas de preuve. Ce sont les signes dans votre immeuble qui comptent, pas la légende du sous-sol. Une grille défectueuse est notée et photographiée pour le gestionnaire.',
      '**Au rez-de-chaussée**, la question porte sur l’usage. Logement, bar, épicerie ou local fermé, le voisin du pied de l’immeuble peut avoir de l’eau, une machine et des cartons. Nous proposons un contrôle conjoint lorsque des traces convergent vers la même cloison. Dans la partie privée, l’exploitant s’occupe de ses locaux ; dans la gaine commune, le syndic organise l’accès et la réparation.',
      '**Dans les étages**, la surface rapproche les pièces. Parmi les résidences principales du 18e, **24 652** n’en comptent qu’une et **38 468** en comptent deux (Insee). Quand cinq personnes dînent, travaillent et dorment dans peu d’espace, la nourriture suit le mouvement. Nous relevons donc aussi les habitudes : biberon préparé la nuit, bouilloire dans la chambre, panier de linge contre le frigo. Le traitement s’adapte à cette réalité.',
      '**Au dernier niveau**, nous n’imaginons pas une colonie à part. Nous vérifions si une colonne d’eau monte jusque-là, si une chambre possède un lavabo et si un ancien passage a été laissé ouvert. L’Insee recense **35 147** résidences principales construites avant 1919 dans l’arrondissement. Dans un immeuble de ce type comme dans un plus récent, seule l’observation indique où s’arrête réellement le trajet des insectes.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 18e (75018) : monter chaque étage avec un but précis',
    etapes: [
      { t: 'Avant de monter', x: 'Étage, ascenseur, digicode, nombre de pièces, photo : cinq informations qui changent notre matinée. Votre **T1 ou T2 est pris en charge dès 120 € TTC**. Si l’immeuble entier est concerné, nous établissons un devis gratuit par zones ; le [guide des tarifs cafards](/tarifs/cafards) explique ce qui compte.' },
      { t: 'Chez vous', x: 'Nous dégageons les points chauds avec vous, écoutons ce que chacun a vu, enfants compris, puis suivons les tuyaux. Un lit installé dans le séjour ou contre le mur de la cuisine pèse dans le choix du produit.' },
      { t: 'Sur le bon niveau', x: '**Gel appât** près des refuges, **vapeur sèche** sur les surfaces compatibles, **pulvérisation ciblée** seulement si l’infestation le demande. Cette dernière est confiée à un technicien **Certibiocide**, avec des consignes compréhensibles pour tout le foyer.' },
      { t: 'En redescendant', x: 'Nous laissons l’**attestation**, un schéma simple et les rebouchages à demander. Votre **garantie dure un an**. Pour un traitement de colonne, le gestionnaire sait quelles portes sont restées closes ; un contrôle a lieu s’il est prévu au devis.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 18e (75018) : cinq paliers, cinq exemples types',
    cas: [
      { t: 'Premier palier : la famille en deux pièces', x: 'Imaginons deux parents, un bébé et un aîné. Les blattes sortent près du chauffe-biberon. Il faut agir vite sans vider le logement pendant des jours. Nous rangeons d’abord le matériel de l’enfant, posons le gel dans les zones closes, puis proposons un point fixe pour préparer les repas pendant la période de suivi.' },
      { t: 'Deuxième palier : l’épicerie sous l’appartement', x: 'Dans cet exemple type, l’habitant accuse les sacs de farine. L’inspection montre surtout une fuite derrière l’évier de la réserve, sous la colonne qui monte chez lui. Nous traitons les deux niveaux avec l’accord de chacun, et la fuite est signalée pour réparation. Personne n’a besoin de jeter tout un rayon.' },
      { t: 'Troisième palier : la porte qui ne s’ouvre pas', x: 'Une résidence prévoit six cuisines, mais un occupant travaille la nuit. Pour ce cas d’école, le gardien propose un second rendez-vous au lieu de passer son nom sur une affiche. Sa cuisine reste en attente dans notre relevé. La colonne n’est considérée comme contrôlée qu’une fois cette sixième porte ouverte.' },
      { t: 'Quatrième palier : la chambre à côté du four', x: 'Une locataire dort sur un canapé, à deux mètres de l’ancien four. Situation type : les insectes la réveillent et elle pense à son matelas. Les traces sont autour de l’appareil. Nous n’inondons pas le couchage de produit, nous retirons les miettes et traitons la source tiède.' },
      { t: 'Dernier palier : la location entre deux voyageurs', x: 'Un propriétaire de meublé près de la butte découvre une blatte le matin des arrivées. Dans ce scénario inventé, un appât et un nettoyage ne suffisent pas à promettre une cuisine vide le soir. Nous conseillons de reporter l’entrée, d’inspecter les bagages laissés sur place et d’attendre les consignes de réouverture.' },
    ],
  },
  quiPaie: {
    titre: 'Dans un immeuble du 18e, qui doit faire traiter les cafards ?',
    paras: [
      'Près de deux ménages sur trois sont locataires dans le 18e : **65 822** sur 101 488, soit **64,9 %** (Insee). S’ils découvrent des blattes, leur premier geste est d’alerter le propriétaire ou le bailleur. L’article 6 de la loi du 6 juillet 1989 demande la remise d’un logement décent, sans infestation d’espèces nuisibles et parasites. Une déclaration orale au gardien ne remplace pas un message écrit.',
      'Dans un logement social, utilisez le canal de réclamation indiqué et demandez un numéro de suivi. Si plusieurs voisins ont le même problème, chacun peut écrire en donnant son étage. La désinsectisation des parties communes peut faire partie des charges récupérables. L’origine réelle et l’état du logement restent à examiner : ne laissez personne régler la question d’un simple « c’est l’immeuble ».',
      'Le bailleur répond non ou ne répond plus ? Gardez les preuves d’envoi et poursuivez le paiement normal du loyer. L’**ADIL** vous aide à comprendre vos droits sans frais ; un **conciliateur** peut réunir les parties, sans jouer le rôle d’un juge. Notre page [nuisibles, location et copropriété](/blog/nuisibles-location-copropriete-qui-paie) fournit des repères pour préparer cet échange.',
    ],
  },
  faq: [
    { q: 'Combien paie-t-on pour traiter les cafards d’un petit logement du 18e ?', a: 'Notre tarif débute à **120 € TTC** pour un T1 ou un T2. Il ne s’agit pas d’un forfait pour l’immeuble. Si l’inspection concerne aussi une cave, un commerce ou la cuisine du voisin, le devis distingue chaque partie. Il est gratuit et vous prenez le temps de l’étudier avant de fixer la date.' },
    { q: 'Le voisin du dessous a des cafards : dois-je traiter ma cuisine aussi ?', a: 'Pas sans vérifier. Posez un piège près de l’évier et demandez au syndic si la gaine doit être contrôlée. Si des traces existent des deux côtés, un passage coordonné a du sens. Sinon, concentrer le traitement chez lui et surveiller votre logement peut suffire dans un premier temps.' },
    { q: 'Les anciennes carrières de Montmartre font-elles remonter des cafards ?', a: 'Aucune source que nous avons consultée ne l’établit. La blatte orientale vit dans les caves et les égouts, la blatte germanique dans les pièces chaudes et habitées. Regardez plutôt la grille d’évacuation, une fissure visible ou une canalisation qui fuit. Une cavité historique sous la butte ne constitue pas un diagnostic.' },
    { q: 'Je vis près d’un marché à Barbès : dois-je laver mes courses avant de les ranger ?', a: 'Lavez les fruits et légumes pour leur propre hygiène, mais visez surtout les emballages si vous craignez les blattes. Triez les sacs près de l’entrée, videz les cartons et ne les gardez pas sous l’évier. La proximité d’un marché, à elle seule, ne permet pas de conclure à une arrivée d’insectes.' },
    { q: 'Je dors dans la pièce où je cuisine : le traitement est-il possible ?', a: 'Oui. Nous identifions les points d’eau et les appareils avant de regarder le couchage. L’appât se place hors du lit et des vêtements. Si un produit pulvérisé est nécessaire, votre absence doit être organisée pendant la durée indiquée. L’article [cafard dans la chambre](/blog/cafard-dans-la-chambre) traite précisément de cette situation.' },
    { q: 'Mon immeuble à la Goutte-d’Or n’a pas d’ascenseur : pouvez-vous intervenir au dernier étage ?', a: 'Oui, indiquez simplement le nombre d’étages. Cela nous aide à choisir le matériel et à prévoir deux trajets s’il le faut. Donnez aussi l’escalier et la porte, surtout si la cour en dessert plusieurs. Le prix du devis tient compte de l’intervention à réaliser, pas d’une surprise découverte en bas des marches.' },
    { q: 'Le gardien peut-il organiser le passage dans toute notre colonne ?', a: 'Il peut transmettre l’information et relever les disponibilités si cela entre dans sa mission, mais la décision appartient au bailleur ou au syndic. Préparez une liste de volontaires avec leur étage. Nous évitons ainsi d’attribuer tout le problème au premier logement qui a osé le signaler.' },
    { q: 'Notre épicerie du 18e peut-elle rester approvisionnée pendant un traitement ?', a: 'Le stock doit être rangé hors de la zone d’intervention, et les produits alimentaires protégés. Le gel permet en général de travailler hors ouverture sans vider toute la boutique. Pour une application pulvérisée, il faut prévoir une fermeture et respecter le délai de retour. Le règlement 852/2004 exige aussi des procédures contre les nuisibles.' },
    { q: 'Un cafard dans mon meublé à Montmartre : puis-je accueillir les clients ce soir ?', a: 'Attendez l’identification et une inspection avant de confirmer. Un seul insecte n’indique pas toujours une colonie, mais l’ignorer fait courir un risque à vos voyageurs. Si un traitement est effectué, notre consigne de retour passe avant l’heure d’arrivée. Prévenez les prochains occupants plutôt que de cacher un appât visible.' },
    { q: 'Je suis en HLM à la Chapelle : puis-je vous contacter directement ?', a: 'Vous pouvez nous demander un avis et un devis. Pour une intervention financée par le bailleur ou étendue aux voisins, signalez d’abord le problème par écrit et demandez sa procédure. Il pourra nous transmettre les étages concernés. Commander seul un traitement de votre cuisine ne crée pas un accord pour le reste de la résidence.' },
    { q: 'Est-ce une urgence si des blattes courent près du lit de mon bébé ?', a: 'Oui, appelez-nous et éloignez le lit des points de passage en attendant. Retirez les restes de lait et les biscuits, sans pulvériser autour de l’enfant. Le créneau proposé dépend des tournées ; le numéro **07 68 07 72 19** reste joignable en soirée et le week-end. En cas de symptôme, contactez un professionnel de santé.' },
    { q: 'Les insectes du Clos-Montmartre peuvent-ils entrer dans ma cuisine ?', a: 'Un insecte d’extérieur peut se perdre par une fenêtre, mais cela ne fait pas de lui un cafard. La blatte germanique ne s’installe pas dans les vignes pour rejoindre ensuite votre four. Prenez une photo et vérifiez les deux bandes derrière la tête. Une mauvaise identification entraîne un mauvais produit.' },
    { q: 'Le premier jour, je vois plus de cafards qu’avant : le gel les attire-t-il chez moi ?', a: 'Il attire les blattes qui circulent déjà à proximité, sans les faire venir de tout l’immeuble. Un appareil déplacé peut aussi les rendre visibles. Ne retirez pas le gel et n’ajoutez pas d’aérosol. Notez les heures et les pièces ; après une semaine ou davantage, la tendance devient plus facile à interpréter.' },
    { q: 'J’ai mis du gel du commerce depuis un mois, et rien ne change : que faire ?', a: 'Notez son nom et arrêtez d’empiler les gouttes. L’emplacement, les restes d’aliments ou un aérosol utilisé au même endroit peuvent expliquer l’échec. Notre technicien vérifiera la compatibilité des étapes suivantes. Avant sa venue, lisez [pourquoi le gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas), puis conservez les autres produits hors de la cuisine.' },
    { q: 'Le bicarbonate éliminera-t-il une colonie sur plusieurs étages ?', a: 'Non, on ne peut pas compter dessus pour atteindre des refuges cachés et des œufs. Sa présence peut aussi compliquer le nettoyage. Une colonne demande une inspection coordonnée et un traitement ciblé. Les essais domestiques les plus répandus sont passés en revue dans notre dossier sur [les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
    { q: 'Puis-je laisser mon chien pendant la visite dans mon petit appartement ?', a: 'Mieux vaut le confier quelques heures ou l’installer dans une pièce éloignée s’il en existe une. Prévenez-nous avant, avec les emplacements de sa gamelle et de son panier. Le gel sera posé hors de portée. Si une pulvérisation est prévue, le retour du chien attend la fin du délai communiqué.' },
    { q: 'Combien de temps faut-il prévoir entre deux contrôles de pièges ?', a: 'Pour suivre l’évolution, choisissez un jour fixe, par exemple chaque semaine, et ne déplacez pas le piège. L’appât peut demander plus de sept jours avant une baisse nette. Un relevé toutes les heures n’apporte rien. Photographiez les captures, remplacez le piège lorsqu’il est plein et gardez les dates.' },
    { q: 'Mon foyer possède une cuisine partagée : traitez-vous aussi les chambres ?', a: 'Nous inspectons d’abord les chambres reliées aux signalements ou situées autour de la cuisine. Les autres ne sont traitées que si des traces le justifient. La direction reçoit une liste de zones, sans rendre publics les noms des résidents. Les consignes peuvent être expliquées en petit groupe avant l’intervention.' },
    { q: 'Quels autres secteurs du nord de Paris desservez-vous ?', a: 'Nous intervenons au [17e](/cafards/paris-17) vers l’ouest, au [9e](/cafards/paris-9) et au [10e](/cafards/paris-10) au sud, puis au [19e](/cafards/paris-19) à l’est. De l’autre côté du périphérique, la page [Seine-Saint-Denis](/cafards/seine-saint-denis) prend le relais. Pour tous les arrondissements, utilisez [cafards à Paris](/cafards/paris).' },
    { q: 'Comment prendre rendez-vous quand plusieurs langues sont parlées à la maison ?', a: 'Une photo, l’adresse, l’étage et un numéro suffisent pour débuter sur WhatsApp. Une personne de confiance peut aussi appeler le **07 68 07 72 19**. Nous rédigeons des consignes courtes, faciles à traduire, et montrons les points posés. Le devis gratuit reste remis avant l’intervention, avec le même niveau de détail.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P18,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 18e (75018) : l’essentiel en sept niveaux',
      points: [
        '**Rez-de-chaussée** : notez votre étage et la pièce où l’insecte apparaît.',
        '**1er étage** : traitement dès 120 € TTC pour un T1 ou un T2, [autres tarifs](/tarifs/cafards) sur devis.',
        '**2e étage** : demandez aux voisins de la même colonne s’ils ont des signes.',
        '**3e étage** : prévenez le bailleur ou le syndic par écrit, sans attendre la visite.',
        '**4e étage** : rangez les repas et le matériel des enfants, laissez les murs visibles.',
        '**5e étage** : gardez l’appât en place une semaine ou davantage avant de juger.',
        '**Dernier étage** : une attestation et un an de garantie.',
      ],
    },
    barometre: 'La densité et le portrait des logements s’appuient sur le découpage administratif et le recensement de l’Insee ; les quartiers et les rues sur Wikipédia. Nous n’en tirons aucun palmarès des immeubles infestés. Les données sur la croissance des blattes et les appâts proviennent d’universités citées sous la page.',
    interventionNote: 'Les images présentées après cette étape sont des photos réelles de nos chantiers en région parisienne. La page [traitement des cafards et blattes](/services/cafards-blattes) montre comment nous choisissons entre les techniques.',
    methodes: {
      titre: 'À chaque étage du 18e, une technique anti-cafards différente ?',
      intro: 'Pas forcément différente, mais adaptée à la pièce. Un deux-pièces habité, une réserve et une cave ne permettent ni les mêmes gestes ni le même temps d’attente.',
      items: [
        { t: 'Dans la cuisine habitée, le gel', x: 'Il se glisse dans une charnière, au bord d’un moteur ou derrière une plinthe. Les blattes viennent s’y nourrir pendant que vous gardez vos repas à l’écart. Selon l’université de Californie, cette stratégie donne de meilleurs résultats qu’une pulvérisation employée à la place de l’appât.' },
        { t: 'Sur les surfaces lavables, la vapeur', x: 'Nous l’utilisons autour de certaines bondes et rainures, sans la diriger vers l’électricité. Elle agit au contact, ce qui oblige à travailler lentement. Le linge, le matelas et le papier peint restent hors du passage de l’appareil.' },
        { t: 'Dans un refuge étendu, l’insecticide', x: 'Si plusieurs vides sont occupés, une application professionnelle limitée peut s’ajouter. Elle demande que les personnes et les animaux sortent le temps prévu. Un voisin prévenu à l’avance sait ainsi pourquoi une odeur ou une porte fermée l’accueille ce jour-là.' },
        { t: 'Au mur commun, la réparation', x: 'Nous fermons un petit passage privatif après baisse de l’activité. Sur une gaine commune, le défaut est localisé pour le syndic. Une rosace neuve ne doit pas cacher une colonie : la vérification du vide passe avant les finitions.' },
        { t: 'Dans l’escalier, aucun nuage d’aérosol', x: 'Vaporiser les paliers gêne tout le monde et ne répare aucune évacuation. Les insectes peuvent se disperser entre les logements. Informez, fermez les déchets et organisez l’accès aux bonnes cuisines : ces gestes font davantage avancer le traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui sait traiter les cafards sur plusieurs étages du 18e',
      items: [
        { t: 'Nous parlons à tout le foyer', x: 'Les horaires, les repas et la présence d’un bébé comptent. Chacun sait ce qu’il peut toucher après la visite.' },
        { t: 'Nous distinguons les portes', x: 'Traitée, contrôlée sans trace, non ouverte : ces trois états évitent les erreurs dans une résidence.' },
        { t: 'Nous montons équipés', x: 'Lampe, miroir, appâts et protections sont préparés avant le trajet, avec les informations données sur l’accès.' },
        { t: 'Nous écoutons les commerces', x: 'Livraison, fermeture et nettoyage dictent le bon moment. Le technicien explique comment protéger les produits stockés.' },
        { t: 'Nous restons joignables', x: 'Le même tarif s’applique en semaine et le week-end. Vous pouvez poser une question après avoir relu les consignes.' },
        { t: 'Nous travaillons avec un cadre', x: 'Certibiocide, devis préalable, attestation, garantie d’un an : les points essentiels figurent sur vos documents.' },
      ],
    },
    attente: {
      titre: 'Cafards au 18e en attendant la visite : dégager la cuisine, garder l’entraide',
      faire: [
        'Regrouper les **biberons, gamelles et couverts** dans un bac fermé.',
        'Libérer un **passage jusqu’à l’évier**, même dans un petit séjour.',
        'Écrire le nom des **médicaments ou allergies** à signaler au technicien.',
        'Vider les **poubelles** le soir et essuyer sous l’égouttoir.',
        'Prévenir le **voisin de colonne** avec un message simple et daté.',
      ],
      eviter: [
        'Dormir dans une pièce où l’on vient de vider un **aérosol**.',
        'Descendre un **matelas** en pensant qu’il abrite les blattes.',
        'Stocker les **courses sur le palier** pendant la nuit.',
        'Ajouter du **gel du commerce** la veille de notre passage.',
        'Annoncer à tout l’escalier que **le voisin est infesté**.',
      ],
      note: 'Si le logement est très encombré, dites-le sans gêne. Nous définissons d’abord un accès à l’eau, aux appareils et aux sorties, puis la quantité d’affaires à déplacer.',
    },
    tarifsIntro: 'Une chambre au sixième étage, une épicerie et une résidence à la Chapelle ont peu en commun, sinon le besoin d’un accord clair. Le devis précise les étages, les pièces et les accès pris en compte. Pour un T1 ou un T2 du 18e, le point de départ reste identique à celui indiqué plus haut.',
    garantie: {
      titre: 'Cafard revu sur le palier ou dans votre cuisine du 18e : que couvre la garantie ?',
      paras: [
        'Donnez-nous l’endroit exact. Dans votre cuisine traitée, la **garantie d’un an** permet un nouveau contrôle et le complément nécessaire. Sur le palier, l’insecte vient peut-être d’une autre porte ou d’une gaine : nous comparons sa position avec le schéma de départ avant de proposer une action.',
        'Pour une résidence, relisez aussi la liste des absents. Une cuisine qui n’a pas été ouverte ne doit pas disparaître du dossier parce que ses voisins vont mieux. Le gestionnaire peut programmer cet accès, tandis que les occupants déjà traités gardent les appâts et surveillent sans tout nettoyer.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtels, foyers et épiceries du 18e : organiser l’anti-cafards sans bloquer l’activité',
      intro: 'Chaque établissement a son étage critique : réserve en bas, petite cuisine, office ou lingerie. Nous le repérons avec l’équipe, puis nous écrivons un ordre de passage que tout le monde peut suivre.',
      items: [
        { t: 'Hôtels et hébergements', x: 'L’Insee compte **65 hôtels**, **4 222 chambres** et trois auberges de jeunesse ou centres sportifs totalisant **511 places lit**. Le dortoir et la cuisine partagée ne reçoivent pas le même traitement qu’une chambre isolée.' },
        { t: 'Restaurants de Montmartre', x: 'Pour les Abbesses ou les rues de la butte, nous choisissons une heure sans service. Réserve et plonge passent avant la salle ; notre [plan de lutte](/blog/restaurant-plan-lutte-nuisibles) aide à garder les preuves.' },
        { t: 'Épiceries et étals de marché', x: 'Rayon par rayon, nous dégageons le mur et contrôlons les meubles réfrigérés. Les denrées ouvertes sont écartées selon vos procédures avant toute application.' },
        { t: 'Bureaux et foyers', x: 'Coin repas, buanderie ou cuisine collective : la visite suit l’eau et les horaires d’occupation. Les responsables informent les usagers sans pointer une chambre du doigt.' },
      ],
    },
    prevention: {
      titre: 'Après les cafards, cinq gestes de voisinage pour un immeuble du 18e',
      items: [
        { t: 'Garder une boîte à bagages', x: 'Un sac de voyage posé dans un bac se contrôle plus facilement que sur un lit. Regardez ses coutures avant de ranger.' },
        { t: 'Créer un signal simple', x: 'Deux captures dans une colonne : prévenez le gestionnaire. N’attendez pas de reconnaître chaque espèce pour partager l’information.' },
        { t: 'Laisser respirer l’évier', x: 'Un vide sec sous le meuble se nettoie et s’inspecte mieux. Évitez d’y ranger des sacs de courses en papier.' },
        { t: 'Parler des travaux', x: 'Si vous ouvrez une gaine, dites-le à la famille du dessous. Le prochain rebouchage peut être contrôlé avant que la colonie ne change d’étage.' },
        { t: 'Préparer les appareils de passage', x: 'Une friteuse prêtée ou un four récupéré est à examiner dehors. Son usage chez plusieurs voisins ne garantit pas qu’il est vide.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 18e (75018) : donnez l’étage, nous préparons la montée',
      paras: [
        'Au téléphone, dites si l’alerte vient d’un lit d’enfant, d’une cuisine ouverte au public ou d’une cave commune. Une **urgence** ne se prépare pas de la même façon selon le lieu. Notre exterminateur vérifie son planning et vous annonce le premier horaire possible, soir ou week-end compris, au même tarif.',
        'Le **07 68 07 72 19** vous met en relation avec notre équipe. Précisez la porte, l’escalier, l’étage et l’absence éventuelle d’ascenseur. Sur la butte comme près de la porte de la Chapelle, un accès bien expliqué vaut plusieurs minutes. Gardez aussi les emballages des produits déjà utilisés : le technicien voudra lire les étiquettes.',
      ],
    },
    mairieNote: 'La mairie du 18e ne dépêche pas de désinsectiseur dans une cuisine privée. Votre **bailleur**, le **syndic** ou le gestionnaire sont à contacter selon l’étage et la zone. Un défaut d’hygiène durable, ignoré malgré les relances, peut ensuite être porté à la connaissance du service compétent de la Ville.',
  },
}

export default fiche
