// Mites à Suresnes (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/suresnes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92073', 'Suresnes')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Où l’avez-vous vu ? À quelle heure ? Qu’y a-t-il juste en dessous ? À Suresnes, un traitement contre les mites débute par une conversation. Vos réponses, plus une photo, nous orientent vers la farine, le tapis ou le chapeau responsable, dans un immeuble de la cité-jardins comme dans une maison des coteaux.',
  societe: {
    titre: 'Société de désinsectisation à Suresnes (92150) : les bonnes questions pour retrouver vos mites',
    paras: [
      'Un médecin interroge avant d’examiner ; nous faisons pareil. Au téléphone, notre **société de désinsectisation** vous demande la pièce, l’heure, la couleur de l’insecte, ce que contient le meuble le plus proche. Ces détails paraissent anodins. Ils séparent pourtant une **mite alimentaire**, liée à vos provisions, d’une **mite des vêtements**, liée à vos lainages, et ils font gagner du temps une fois sur place.',
      'Suresnes étage **48 956 habitants** sur **3,80 km²** (Insee), depuis les quais jusqu’aux pentes du **mont Valérien**. D’après Wikipédia, **85,4 %** des logements étaient des appartements et **13 %** des maisons en 2009. Une question comme « avez-vous une cave, un grenier, un garage ? » reçoit donc ici des réponses très différentes d’une rue à l’autre, et la suite de l’enquête en dépend.',
      'Le technicien envoyé depuis **Saint-Maurice** est titulaire du **Certibiocide**. Il reprend vos réponses, les confronte aux traces, puis choisit le traitement. Rendez-vous possible tous les jours, soir et dimanche compris, sans majoration. Si vos réponses désignent un autre visiteur, une colonne de petites ouvrières près de l’évier par exemple, il vous orientera vers la bonne page : [fourmis à Suresnes](/fourmis/suresnes).',
    ],
  },
  chiffres: [
    { valeur: '48 956', texte: 'Suresnois sur 3,80 km², soit 12 895 par km² : « et chez vos voisins ? » fait partie des premières choses que nous demandons.', source: GEO },
    { valeur: '13 %', texte: 'de maisons individuelles recensées en 2009 : pour celles-ci, l’entretien porte aussi sur les combles, le sous-sol et les nids d’oiseaux.', source: wiki('Suresnes', 'logement, 2009') },
    { valeur: '12 à 14 mm', texte: 'la taille de la larve de mite alimentaire, blanchâtre ou rosée : « avez-vous vu un ver grimper ? » est une question décisive.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements : un seul lainage oublié, et la réponse à « depuis quand ? » change tout.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Suresnes : la question qui compte dans chaque quartier',
    intro: 'Six quartiers se partagent la commune : **Centre-ville**, **Écluse-Belvédère**, **République**, **Liberté**, **Mont-Valérien** et **Cité-jardins**. Le logement change, l’interrogatoire aussi. Cinq lieux, cinq questions que nous n’oublions jamais de poser.',
    zones: [
      {
        nom: 'La Cité-jardins : « que garde votre placard d’angle ? »',
        texte: 'Bâtie dans l’entre-deux-guerres, la **cité-jardins** forme un ensemble homogène d’immeubles en brique rouge, avec des jardins familiaux. Dans un logement de cette époque, l’angle d’un placard mural échappe facilement au regard. Une réserve de légumes secs, un sachet de graines destinées au potager : la **mite alimentaire** n’en demande pas plus. Nous éclairons le fond, nous sondons les joints, et nous posons la même question pour la cave.',
        photo: photoVille('suresnes', 'cite-jardin.jpg', 'Des immeubles de brique rouge autour d’une cour arborée dans la cité-jardins de Suresnes', 'La **cité-jardins** de Suresnes : dans un placard d’angle, un paquet de légumes secs oublié peut abriter des mites alimentaires.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9-jardin_de_Suresnes_7.jpg'),
      },
      {
        nom: 'Le Village anglais : « qui a vécu ici avant vous ? »',
        texte: 'Ces maisons mitoyennes en brique, datées de **1923**, s’alignent près du quai Gallieni. Dans une maison ancienne, un tapis fixé, une moquette d’escalier ou un coffre repris avec les murs peuvent être plus vieux que votre bail. La **mite des vêtements** apprécie les bords que l’on ne foule pas. Nous demandons donc ce qui a été laissé sur place, puis nous soulevons ce qui peut l’être, marche après marche.',
        photo: photoVille('suresnes', 'village-anglais-pignons.jpg', 'Les maisons mitoyennes à pignons pointus et tuiles brun-rouge du Village anglais de Suresnes, sous un ciel bleu', 'Les pignons du **Village anglais** : un tapis d’escalier en laine repris avec la maison mérite un contrôle contre les mites.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Village_anglais_in_Suresnes_002.jpg'),
      },
      {
        nom: 'Liberté et les coteaux : « entendez-vous des oiseaux sous le toit ? »',
        texte: 'Le quartier **Liberté** est surtout pavillonnaire, et les maisons avec jardin se multiplient à mesure que l’on monte. La question surprend ; elle est pourtant sérieuse. Un **nid abandonné** contient des plumes, que les larves de la mite des vêtements savent digérer. Si votre chambre se trouve juste sous les combles et que des lainages y sont troués, nous proposons d’aller voir au-dessus, lorsque l’accès est praticable.',
        photo: photoVille('suresnes', 'paris-vu.jpg', 'Les toits et les jardins des coteaux de Suresnes, Paris à l’horizon', 'Les toits des **coteaux de Suresnes**, Paris au loin : sous une toiture, un nid vide peut entretenir des mites des vêtements.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_vu_de_Suresnes_4.jpg'),
      },
      {
        nom: 'Écluse-Belvédère : « l’appartement est-il resté chauffé ? »',
        texte: 'Des résidences ont remplacé d’anciennes usines près de l’**écluse** et du tramway T2. Dans un appartement récent, le chauffage reste parfois en marche pendant une absence. Or la mite alimentaire ne donne son papillon qu’aux environs de **20 °C**. Un logement tiède et un paquet de semoule ouvert : au retour, le plafond peut surprendre. Votre réponse nous aide à dater le début de l’affaire et à savoir combien de cocons chercher.',
        photo: photoVille('suresnes', 'ecluse-de-suresnes.jpg', 'Le barrage-écluse de Suresnes sur la Seine, avec des tours à l’horizon', 'L’**écluse de Suresnes** : dans un appartement resté tiède pendant une absence, les mites alimentaires poursuivent leur cycle.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Suresnes_-_%C3%89cluse_de_Suresnes_001.JPG'),
      },
      {
        nom: 'Centre-ville et République : « où faites-vous vos provisions ? »',
        texte: 'Autour de la mairie, immeubles anciens, commerces et marchés composent un quartier vivant. Nous ne soupçonnons aucun commerçant : un paquet peut être atteint à n’importe quelle étape. Savoir ce que vous avez acheté dernièrement, en vrac ou en sachet, réduit la liste des suspects. Riz, noix, épices ou chocolat, le produit le plus récent n’est pas toujours fautif ; celui qui se trouvait derrière l’est parfois.',
        photo: photoVille('suresnes', 'hotel-de-ville.jpg', 'La façade claire de la mairie de Suresnes surmontée de son campanile', 'La **mairie de Suresnes** : dans les cuisines du centre, dresser la liste des derniers achats aide à remonter jusqu’aux mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Suresnes_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre images, quatre questions : nommer les mites de votre logement suresnois',
    intro: 'Prenez votre téléphone, comparez, puis répondez à voix haute. Si vous hésitez entre deux réponses, envoyez votre cliché sur WhatsApp : nous donnons notre avis sans rien vous facturer.',
    items: [
      {
        nom: 'Ses ailes ont-elles deux couleurs ?',
        texte: 'Si oui, vous tenez la **mite alimentaire**. La moitié proche de la tête est d’un gris pâle, l’autre tire vers le **cuivre**. Elle se repose sur un mur ou un meuble de cuisine, ailes repliées. Deuxième question à vous poser : quelle denrée sèche se trouve à portée ? Le papillon ne s’en nourrit pas, mais ses larves, si.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, gris pâle puis cuivre : deux couleurs, une seule réponse, regardez du côté des provisions.' },
      },
      {
        nom: 'Est-il seul, ou y en a-t-il d’autres dans le luminaire ?',
        texte: 'Un spécimen desséché peut dater. Plusieurs, d’âges différents, racontent une suite de générations : l’université du Kentucky rappelle que le nombre d’insectes visibles augmente avec l’ancienneté de l’infestation. Comptez-les avant de les balayer, notez la pièce, puis cherchez au-dessus des meubles des cocons accrochés dans l’angle.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : le nombre d’exemplaires retrouvés renseigne sur l’ancienneté du problème.' },
      },
      {
        nom: 'Vient-il vers la lampe ou s’enfuit-il ?',
        texte: 'La **mite des vêtements** s’enfuit. Dorée, unie, longue de **7 à 10 mm**, elle préfère l’épaisseur d’une manche à la clarté d’une ampoule. On la dérange plus qu’on ne la croise, en tirant un pull ou en roulant un tapis. Elle ne mange pas à l’âge adulte ; le trou que vous regardez a été fait par une larve.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : si le papillon fuit la lampe, interrogez la penderie.' },
      },
      {
        nom: 'De quelle couleur sont les grains autour du trou ?',
        texte: 'S’ils ont la teinte du pull, ce sont les **déjections** des larves, qui prennent la couleur de la fibre avalée. Ajoutez un petit étui ou une nappe de soie, et le doute s’efface. Le trou est-il sous l’aisselle, au col, dans un revers ? Ces endroits retiennent la transpiration et la pénombre, deux atouts pour les larves.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : la couleur des petits grains répond à la question mieux que la forme du trou.' },
      },
    ],
  },
  local: {
    titre: 'Ce que vos réponses nous apprennent sur les mites à Suresnes',
    paras: [
      '**« Depuis quand ? »** Voilà la question la plus utile et la plus difficile. La mite alimentaire boucle d’ordinaire son cycle en une **cinquantaine de jours** ; celle des vêtements peut prendre **un mois comme deux ans**. Un papillon aperçu hier dans la cuisine renvoie donc à un achat des dernières semaines, alors qu’un trou découvert ce matin peut remonter à une saison dont vous ne vous souvenez plus.',
      '**« Qu’avez-vous déjà jeté ? »** Nous le demandons sans jugement, parce qu’un sac parti trop vite emporte l’indice avec lui. Si vous avez vidé la cuisine et que des larves grimpent encore, deux pistes restent ouvertes : une denrée rangée ailleurs, ou des larves déjà sorties de leur paquet au moment du tri. Dans le second cas, elles se transforment en haut des murs et derrière les étagères, loin de la poubelle.',
      '**« Qu’est-ce qui n’a pas bougé depuis un an ? »** Un bouquet d’épis séchés sur un meuble, un tapis sous un lit, un chapeau de feutre dans sa boîte : ce sont des réponses que l’on donne en souriant, avant d’aller vérifier. Les vêtements portés chaque semaine sont peu exposés. L’immobilité, elle, laisse aux larves le calme et l’obscurité dont elles ont besoin.',
      '**« Qui d’autre a vu quelque chose ? »** Dans les résidences du **Mont-Valérien** comme dans les immeubles du bas de la ville, les logements partagent des gaines, des paliers, des caves. Une réponse positive du voisin ne le désigne pas comme source ; elle élargit la recherche. Deux cuisines examinées le même jour donnent un résultat plus lisible que deux enquêtes séparées.',
    ],
  },
  intervention: {
    titre: 'De la question au traitement : l’élimination des mites à Suresnes (92150) en quatre temps',
    etapes: [
      { t: 'L’entretien', x: 'Quelques minutes au téléphone ou sur WhatsApp. Pièce touchée, date, achats, tapis, combles : nous notons tout, puis nous donnons un prix, **dès 120 € TTC** pour une seule pièce. Logement complet ou local professionnel : le devis est gratuit ([combien coûte un traitement contre les mites](/tarifs/mites)).' },
      { t: 'La vérification', x: 'À Suresnes, le technicien contrôle vos réponses sur place. Il ouvre les paquets désignés, puis ceux que vous aviez innocentés. Il passe la lampe sous les tablettes, dans les plis des rideaux de laine, sur l’envers des tapis. Une hypothèse n’est retenue que si une trace la confirme.' },
      { t: 'Le geste technique', x: 'À la source retirée succède le soin de la pièce : aspirateur dans les interstices, **vapeur sèche** sur les surfaces adaptées, froid pour les tissus délicats, **insecticide** limité aux fentes si l’étendue l’exige. Vous savez pourquoi chaque traitement est choisi, et ce que nous laissons de côté.' },
      { t: 'La question de contrôle', x: '« En revoyez-vous depuis le traitement ? » Des pièges à phéromones y répondent mieux que la mémoire, en retenant les mâles encore actifs. Selon ce qu’ils montrent, nous revenons si besoin. La garantie court sur un an, et une attestation est rédigée pour le propriétaire ou le gestionnaire qui la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Suresnes (92150) : cinq dialogues types',
    cas: [
      { t: '« Je n’ai plus rien dans mes placards »', x: 'Et le sac de croquettes, et le café, et la guirlande d’épis au mur ? Dans cet échange imaginé, la réponse change au troisième exemple. Nous retirons la denrée ou le décor en cause, puis nous traitons l’angle du plafond où des cocons attendent.' },
      { t: '« Un seul pull est troué »', x: 'Où était-il rangé, et contre quoi ? Supposons qu’il touchait une étole de soie en bas d’une pile. Nous déplions l’ensemble, car la pièce la moins regardée est celle qui peut porter les fourreaux. Le lavage ou le pressing vient ensuite, selon les étiquettes.' },
      { t: '« Mon tapis perd ses fibres le long du mur »', x: 'Le meuble posé dessus a-t-il bougé récemment ? Cas type d’un tapis de laine rongé là où l’aspirateur ne passe pas. Le technicien traite les deux faces à la vapeur si les teintures l’acceptent, puis nettoie la plinthe et le dessous du meuble.' },
      { t: '« Les papillons sont revenus après les vacances »', x: 'Qu’aviez-vous laissé ouvert ? On peut imaginer un paquet de riz entamé et un radiateur resté tiède. Le paquet part, mais ses occupants l’ont peut-être déjà quitté : tablettes, charnières et corniches sont donc traitées avant de regarnir la cuisine.' },
      { t: '« Mon client a trouvé un ver dans un sachet »', x: 'De quel lot, livré quand, rangé où ? Pour un commerce fictif de produits secs, ces trois réponses délimitent la zone à isoler. L’inspection couvre la réserve et le rayon ; les produits sains restent en vente, les fissures sont soignées portes fermées.' },
    ],
  },
  quiPaie: {
    titre: '« Est-ce à moi de payer ? » Les mites en location et en copropriété à Suresnes',
    paras: [
      'Wikipédia évalue à **38 %** la part de logements sociaux de la commune, et les locataires du parc privé posent la même question. Réponse de principe : une infestation apportée par vos achats ou vos affaires se traite **à vos frais**. Aucun texte n’oblige un bailleur à financer le tri de votre garde-manger.',
      'Contre-question : l’insecte était-il présent à la remise des clés ? Si oui, l’**article 6 de la loi du 6 juillet 1989** joue en votre faveur, puisque le logement doit être livré sans espèces nuisibles ni parasites. L’absence d’animaux nuisibles compte aussi dans la définition du **logement décent** donnée par service-public.fr. Un message daté, accompagné de photos, fixe la situation.',
      'Dernière question : la source se trouve-t-elle dans une partie commune ? Combles collectifs, local à poussettes, loge vide : c’est au **syndic** ou au bailleur social d’agir. La désinsectisation des parties communes figure ensuite parmi les charges récupérables sur les locataires. Vous trouverez d’autres exemples dans [qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quelles questions me poserez-vous si j’appelle pour des mites à Suresnes ?', a: 'La pièce, la date de la première observation, la couleur de l’insecte, ce que contient le meuble voisin, les objets en laine à proximité et ce que vous avez déjà fait. Rien n’est obligatoire : « je ne sais pas » est une réponse acceptable, nous vérifierons.' },
    { q: 'J’ai un jardin familial à la cité-jardins : mes graines peuvent-elles attirer des mites dans l’appartement ?', a: 'Des graines sèches gardées en sachet peuvent convenir à la mite alimentaire. Transvasez-les dans un récipient à couvercle étanche. Un petit sachet douteux passe **4 jours à −18 °C** au congélateur avant d’être conservé.' },
    { q: 'Mon escalier du Village anglais a un tapis de laine : comment savoir s’il est mité ?', a: 'Écartez les bords, là où le pied ne se pose pas. Des poils coupés, des plaques de soie ou de petits grains colorés signalent des larves. Évitez de tirer sur les barres ou les clous : une photo du bord suffit pour un premier avis.' },
    { q: 'Quel budget prévoir pour se débarrasser des mites à Suresnes ?', a: 'Le traitement d’une cuisine ou d’une penderie démarre à **120 € TTC**. Pour une maison entière, une réserve ou une boutique, nous calculons un devis gratuit après vos réponses. Consultez les [tarifs contre les mites](/tarifs/mites).' },
    { q: 'Pourquoi me demander s’il y a des oiseaux sous mon toit ?', a: 'Parce que les plumes d’un nid vide peuvent nourrir des larves de mite des vêtements. Ce n’est qu’une piste parmi d’autres, utile dans les maisons de Liberté ou des coteaux. Tant que le nid est occupé, on n’y touche pas.' },
    { q: 'J’habite une tour du Mont-Valérien : dois-je avertir mes voisins ?', a: 'Oui, si vous n’avez trouvé aucune source chez vous après un tri complet, ou si plusieurs personnes signalent des papillons. Une note dans le hall, sans désigner personne, suffit. Le gestionnaire peut nous demander une inspection groupée sur devis.' },
    { q: 'Je rentre dans mon appartement du Belvédère après une longue absence et des papillons volent : que faire d’abord ?', a: 'Prenez une photo, puis ouvrez les denrées sèches une par une. Tout paquet garni de fils va dans un sac fermé et sort du logement. Attendez notre avis avant de remplir la cuisine.' },
    { q: 'La vigne de Suresnes ou les parcs voisins peuvent-ils envoyer des mites chez moi ?', a: 'Nous n’avons aucune raison de le penser. Les deux espèces dont nous parlons vivent dans nos provisions sèches et nos fibres animales. Si un papillon vous semble venir du jardin, envoyez sa photo avant de vider vos armoires.' },
    { q: 'Comment distinguer une larve de mite alimentaire d’un autre ver ?', a: 'Elle est blanchâtre ou rosée, atteint 12 à 14 mm et laisse des fils derrière elle. On la voit grimper le long d’un mur de cuisine lorsqu’elle cherche où faire son cocon. L’outil [identifier un nuisible](/identifier-nuisible) aide à écarter les sosies.' },
    { q: 'Pourquoi trouve-t-on des cocons loin du paquet infesté ?', a: 'Une fois rassasiée, la larve abandonne la nourriture et part vers la jonction du mur et du plafond. Elle peut donc se transformer à bonne distance du paquet. C’est pour cette raison que jeter la source ne met pas fin aux vols du jour au lendemain.' },
    { q: 'Un pull en coton peut-il être mangé par les mites ?', a: 'Leurs larves recherchent la laine, la soie, la fourrure, les plumes, le feutre et le cuir. Pour un trou dans du coton, posez-vous d’autres questions : accroc, usure, ceinture. Gardez tout de même un œil sur les lainages posés à côté.' },
    { q: 'Les mites des vêtements vivent-elles aussi dans un canapé ?', a: 'Si la garniture contient des plumes, de la laine ou du cuir, la question se pose. Regardez sous les coussins et le long des coutures cachées. Le technicien traite un siège à l’aspirateur puis à la vapeur sèche quand le revêtement s’y prête.' },
    { q: 'Le cèdre protège-t-il vraiment une armoire ?', a: 'Rarement, d’après l’université du Kentucky. Une odeur agréable ne remplace ni le nettoyage des lainages ni la recherche des larves. Si votre armoire est déjà atteinte, un bloc de bois parfumé ne réglera pas la question.' },
    { q: 'J’ai retrouvé d’anciennes boules antimites : puis-je m’en servir ?', a: 'Laissez-les de côté. Celles à base de **paradichlorobenzène** ne sont plus admises comme biocide dans l’Union européenne depuis 2008. Ne les mettez pas au contact des vêtements : c’est la source qu’il faut chercher, pas une odeur plus forte.' },
    { q: 'Puis-je dormir dans une chambre dont la penderie a des mites ?', a: 'Oui, ces insectes ne piquent pas. Des réactions allergiques restent possibles avec la mite des vêtements ; en cas de gêne, parlez-en à un médecin. Des boutons au réveil conduisent à une autre enquête, celle des [punaises de lit](/punaises-de-lit/suresnes).' },
    { q: 'Un lavage normal élimine-t-il les larves ?', a: 'L’université du Kentucky recommande un lavage **à chaud**, un nettoyage à sec ou un passage au sèche-linge. Un cycle froid ne donne pas la même assurance. Pour une pièce qui ne supporte aucune chaleur, le congélateur prend le relais pendant deux semaines au moins.' },
    { q: 'Traiterez-vous mes vêtements ou ma literie avec un insecticide ?', a: 'Non, c’est exclu. Les produits professionnels se limitent aux interstices de la pièce, loin des textiles et de la nourriture. Vous recevez, pour chaque catégorie de linge, la marche à suivre.' },
    { q: 'Que se passe-t-il si vos questions ne mènent à rien ?', a: 'L’inspection continue par élimination : cuisine, réserves, textiles, tapis, combles. Des pièges de surveillance peuvent préciser la pièce où des mâles circulent. L’objectif reste de trouver la source, pas de pulvériser partout en espérant.' },
    { q: 'Vous déplacez-vous dans les communes qui touchent Suresnes ?', a: 'Oui. Nos pages répondent aux questions des habitants de [Puteaux](/mites/puteaux), de [Nanterre](/mites/nanterre), de [Rueil-Malmaison](/mites/rueil-malmaison), de [Saint-Cloud](/mites/saint-cloud) et du [16e arrondissement](/mites/paris-16), sur l’autre rive. Pour la méthode générale, voyez [nos services contre les mites](/services/mites).' },
    { q: 'Comment joindre un exterminateur de mites à Suresnes le week-end ?', a: 'Au **07 68 07 72 19** ou par WhatsApp, le samedi et le dimanche comme en semaine. Décrivez ce que vous voyez, même maladroitement : c’est à nous de poser les bonnes questions. Le devis est gratuit et le tarif du week-end identique.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Suresnes', 'quartiers, cité-jardins, Village anglais, logement, mont Valérien'),
    UKY_609,
    UKY_612,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    WIKI_TINEOLA,
    WIKI_PDB,
    EH_FROID,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites à Suresnes (92150) : sept réponses brèves aux questions qui pressent',
      points: [
        '**Lesquelles ?** Gris et cuivre dans la cuisine, doré uni dans la penderie.',
        '**Qui abîme ?** Les larves uniquement, l’adulte cherche à se reproduire.',
        '**Où chercher ?** Dans ce qui ne bouge pas : fond de placard, dessous de tapis, combles.',
        '**Combien ?** Dès 120 € TTC la pièce, devis gratuit au-delà ([grille des prix](/tarifs/mites)).',
        '**Avec quoi ?** Aspirateur, vapeur sèche, froid, insecticide dans les fentes, piège de contrôle.',
        '**Quand ?** 7j/7, et une **urgence** se signale dès le premier appel.',
        '**Et après ?** Une garantie d’un an et des consignes adaptées à votre logement.',
      ],
    },
    barometre: 'Nos réponses chiffrées renvoient toutes à une source publique, listée au bas de la page. Vos questions portent surtout sur l’armoire ? Lisez [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous ne savez répondre à aucune question ? Commencez par comparer avec les [7 différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference), puis rappelez-nous.',
    methodes: {
      titre: 'Aspirer, chauffer, refroidir, traiter : quelle réponse anti-mites à quelle question ?',
      intro: 'Une méthode n’est ni bonne ni mauvaise dans l’absolu. Elle répond à un problème précis. Voici la question que chacune résout chez vous, et celle qu’elle laisse ouverte.',
      items: [
        { t: '« Comment retirer ce que je ne vois pas ? » L’aspiration', x: 'Un embout étroit extrait les œufs et les cocons des perçages, des rails et du pourtour des tapis. Elle nettoie sans rien assécher ni parfumer ; elle n’empêche pas une nouvelle arrivée.' },
        { t: '« Comment atteindre un joint sans produit ? » La vapeur sèche', x: 'La chaleur pénètre les jonctions et les fibres épaisses, avec très peu d’eau. Nous l’écartons sur une colle fragile ou une teinture instable, après essai dans un coin discret.' },
        { t: '« Comment sauver un tissu qui craint tout ? » Le froid', x: 'Le textile patiente au congélateur, enveloppé, quinze jours au minimum entre −18 et −20 °C. La réponse est lente, mais elle respecte une soie ou une fourrure.' },
        { t: '« Et si elles sont partout ? » L’insecticide professionnel', x: 'Quand les larves ont quitté leur point de départ, un traitement précis des fissures complète le travail. Il est réalisé par un technicien Certibiocide, rayons vidés et denrées à l’abri.' },
        { t: '« Comment savoir si c’est fini ? » Le piège à phéromones', x: 'Il compte, il ne soigne pas. Des captures qui diminuent confirment la bonne direction ; des captures stables nous font rouvrir l’enquête.' },
      ],
    },
    pourquoi: {
      titre: 'Six questions à poser à une société de désinsectisation à Suresnes, et nos réponses',
      items: [
        { t: '« Êtes-vous certifiés ? »', x: 'Oui. Le Certibiocide est exigé pour l’emploi professionnel de ces produits, et nos techniciens en sont titulaires.' },
        { t: '« Le prix peut-il changer le dimanche ? »', x: 'Non. Ni le jour ni l’heure ne modifient le montant annoncé avant notre départ.' },
        { t: '« Traitez-vous les deux mites ? »', x: 'Oui, et nous regardons les deux terrains si vos réponses laissent un doute entre cuisine et penderie.' },
        { t: '« Imposez-vous un insecticide ? »', x: 'Non. Tri, aspiration, vapeur et froid peuvent former l’ensemble du traitement lorsque la situation le permet.' },
        { t: '« Mes voisins sauront-ils ? »', x: 'Seulement si vous leur en parlez. Le véhicule banalisé se demande au moment de fixer le rendez-vous.' },
        { t: '« Que me restera-t-il comme preuve ? »', x: 'Une attestation et une garantie d’un an, à transmettre à qui vous voulez : bailleur, syndic ou service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Préparer ses réponses avant notre venue à Suresnes : ce qui aide, ce qui efface les indices',
      faire: [
        'Écrire la **date** et la **pièce** de chaque observation, même incertaine.',
        'Garder un **spécimen** ou une photo nette, prise de près.',
        'Lister les **derniers achats** secs et les dons de nourriture.',
        'Regarder **sous les tapis** et au-dessus des meubles, sans tout déplacer.',
        'Mettre de côté, en **sac étanche**, le lainage ou le paquet suspect.',
      ],
      eviter: [
        'Tout **jeter** avant d’avoir pris une photo.',
        'Laver l’**angle du plafond** où sont fixés les cocons, avant de nous l’avoir montré.',
        'Vaporiser un **parfum** ou un insecticide au hasard dans l’armoire.',
        'Confier un vêtement atteint à un proche **sans le prévenir**.',
        'Arracher un **tapis d’escalier** pour vérifier dessous.',
      ],
      note: 'Pas de papillon, pas de soie, mais des mues poilues ? La question devient : est-ce un anthrène ? Notre article sur [son origine et son traitement](/blog/anthrenes-origine-traitement) vous donne les critères.',
    },
    tarifsIntro: 'Combien coûte un traitement contre les mites à Suresnes ? Trois réponses suffisent pour l’estimer : quelle espèce, combien de pièces, quels objets à préserver. Nous vous le disons avant de nous déplacer.',
    garantie: {
      titre: '« Et si les mites reviennent à Suresnes ? » Ce que répond notre garantie',
      paras: [
        'Vous nous rappelez, et nous reprenons la conversation là où elle s’était arrêtée. Durant **un an**, une reprise de l’activité donne lieu à une nouvelle recherche, puis à un nouveau passage si besoin. Nous vous demanderons ce qui a changé : un achat, un tapis déplacé, un meuble arrivé d’une autre maison.',
        'Un papillon solitaire peu après le traitement ne répond pas à la question, il la pose. Il provient peut-être d’un cocon formé plus tôt. Observez les pièges, vérifiez que les denrées restent sous couvercle et les lainages propres sous housse. Si des larves se montrent, n’attendez plus.',
      ],
    },
    pros: {
      titre: 'Professionnels de Suresnes : les questions à se poser avant qu’un client voie des mites',
      intro: 'Commerces du centre, bureaux près de la Seine, établissements recevant du public : un contrôle préventif vaut mieux qu’une explication. Nos interventions pour les [professionnels](/professionnels) se font sur devis.',
      items: [
        { t: 'Alimentation et boulangerie : « où dort le fond de sac ? »', x: 'La farine tassée sous une palette ou dans un joint nourrit des larves. Nous nettoyons et traitons ces zones, en cohérence avec les obligations d’hygiène du règlement (CE) n° 852/2004.' },
        { t: 'Restauration : « qui contrôle les livraisons ? »', x: 'Un regard à l’arrivée facilite la détection. Nous vous aidons à repérer les lots douteux, puis le traitement porte sur les fentes de la réserve et des pièges témoins prennent le relais.' },
        { t: 'Bureaux : « à quand remonte le dernier tri ? »', x: 'Moquettes en laine, fauteuils, meuble à café : le technicien passe en dehors de la présence des équipes et limite le traitement aux points confirmés.' },
        { t: 'Accueil et hébergement : « que contient la lingerie ? »', x: 'Couvertures, édredons de plumes, rideaux épais. Les pièces rangées longtemps sont dépliées et examinées avant de retourner dans une chambre.' },
      ],
    },
    prevention: {
      titre: 'Cinq questions à se reposer après l’élimination des mites dans un logement suresnois',
      items: [
        { t: '« Est-ce vraiment fermé ? »', x: 'Un sachet replié ne l’est pas, un carton non plus. Choisissez un récipient en verre ou en plastique épais, avec un couvercle à joint.' },
        { t: '« Vais-je le finir ? »', x: 'Mieux vaut un petit paquet consommé qu’une grande réserve qui vieillit. Placez l’ancien devant, le neuf derrière.' },
        { t: '« Est-ce propre avant d’être rangé ? »', x: 'La trace de sueur invisible sur un col attire les larves. Lavez ou faites nettoyer, laissez sécher, puis fermez la housse.' },
        { t: '« Quand ai-je soulevé ce tapis ? »', x: 'Si la réponse ne vient pas, c’est le moment. L’aspirateur passe sur les bords, puis au revers, puis sous le meuble qui le couvrait.' },
        { t: '« Ai-je encore besoin de ce bouquet sec ? »', x: 'Épis et fleurs séchées peuvent abriter des larves de mites alimentaires. Gardez-les si vous y tenez, mais inspectez-les comme une denrée.' },
      ],
    },
    urgence: {
      titre: 'Est-ce une urgence ? Vos mites à Suresnes (92150) évaluées en un appel',
      paras: [
        'Oui, si des larves tombent dans une cuisine que vous devez utiliser, si un vêtement irremplaçable est atteint ou si votre commerce ouvre demain. Dans ces cas d’**urgence**, nous privilégions deux questions : que faut-il isoler, et quand pouvons-nous entrer ?',
        'Appelez le **07 68 07 72 19**, tous les jours. L’**exterminateur** qui vous répond annonce le prix du traitement, vous guide pour les premiers gestes et fixe la visite à Suresnes. Si l’affaire peut attendre un peu, il vous le dira aussi.',
      ],
    },
    mairieNote: '« Dois-je prévenir la **mairie de Suresnes** ? » Pour vos placards ou votre penderie, non : adressez-vous à votre bailleur ou à votre syndic s’il y a lieu. Le service communal d’hygiène se saisit plutôt d’un logement insalubre ou d’un local abandonné qui touche le voisinage.',
  },
}

export default fiche
