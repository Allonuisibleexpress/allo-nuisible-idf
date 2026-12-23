// Cafards à Houilles (78800) : page refondue le 23/12/2026, écrite pour la ville.
// Faits : geo.api.gouv.fr (78311), Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/houilles.txt).
// Écartés par prudence : fréquentation de la gare, prolongement du RER E, base militaire, classement des argiles.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78311', 'Houilles')
const INSEE = { label: 'Insee, dossier complet, Houilles (78311) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78311' }
const WIKI_HOUILLES = wiki('Houilles', 'village, tissu pavillonnaire, quartiers, remontée de nappe, gare')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une maison de ville surélevée, un pavillon agrandi vers le jardin, un appartement au pied du parc : à Houilles, les logements se transforment sans quitter leur parcelle. Chaque extension ajoute une cloison, un tuyau, un vide. C’est là que nous allons chercher les cafards, avant de poser quoi que ce soit dans votre cuisine.',
  societe: {
    titre: 'Société de désinsectisation à Houilles (78800) : les cafards des maisons que l’on agrandit',
    paras: [
      'Sur **4,48 km²**, Houilles loge **33 983 habitants**, soit 7 593 au kilomètre carré, tout en gardant une allure de ville pavillonnaire. Wikipédia attribue aux maisons avec jardin les deux tiers de la superficie, et décrit un bâti que ses propriétaires agrandissent, démolissent, reconstruisent ou divisent. Pour nous, ce mouvement a un sens pratique : une maison ovilloise possède rarement un seul âge.',
      'Un cafard adore les raccords. Là où la cuisine d’origine rejoint l’extension, le mur extérieur est devenu un mur intérieur, avec parfois un ancien soupirail muré ou une évacuation déviée. Notre **société de désinsectisation** vous demande donc l’histoire des travaux avant l’histoire des insectes. Le dessin fait sur un coin de table vaut parfois mieux que dix photos.',
      'Depuis **Saint-Maurice**, nous rejoignons Houilles par l’A86, sept jours sur sept, sans supplément le soir ni le week-end. D’autres ennuis au même endroit ? Nous avons écrit des pages sur la [dératisation à Houilles](/deratisation/houilles), les [souris à Houilles](/souris/houilles), les [punaises de lit à Houilles](/punaises-de-lit/houilles), les [fourmis à Houilles](/fourmis/houilles) et les [nids de guêpes à Houilles](/destruction-nid-guepes/houilles).',
    ],
  },
  chiffres: [
    { valeur: '62,3 %', texte: 'des résidences principales de Houilles sont habitées par leur propriétaire, soit 9 096 sur 14 601. Décider d’un traitement y prend une conversation en famille, pas une assemblée générale.', source: INSEE },
    { valeur: '7 311 puis 8 971', texte: 'appartements en 2012 et en 2023, pendant que les maisons passaient de 6 472 à 6 615. La ville pavillonnaire compte désormais plus d’appartements que de maisons.', source: INSEE },
    { valeur: '2 bandes', texte: 'sombres, parallèles, juste derrière la tête : le signe qui distingue la blatte germanique des petits insectes bruns venus du jardin.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'ou plus sont nécessaires pour voir le nombre de blattes baisser nettement avec un gel appât. Le juger le lendemain matin n’a pas de sens.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Maison de ville, pavillon ou résidence : où regarder quand on a des cafards à Houilles',
    intro: 'La commune se partage en sept quartiers, des Belles-Vues au Tonkin, mais un plan de la ville renseigne moins que la forme de la maison. Voici cinq formes, avec une adresse pour les illustrer et l’outil que le technicien sort en premier.',
    zones: [
      {
        nom: 'La maison alignée du village : sortir la lampe rasante',
        texte: 'Autour de Saint-Nicolas, du marché couvert et de la mairie, les rues étroites gardent des maisons de ville en rang, avec un étage, des combles et une cour intérieure. Certaines, les plus anciennes, associent bois et torchis selon Wikipédia. Une lampe tenue à plat contre le mur révèle les fissures, les plinthes décollées et les traces brunes. Dans la cour, nous soulevons le regard ; à l’intérieur, nous longeons le mur du voisin.',
        photo: photoVille('houilles', 'place-eglise-1.jpg', 'La place de l’Église à Houilles, dallée de gris, plantée de jeunes arbres avec bancs et terrasses', 'La **place de l’Église** : dans le vieux village, l’inspection longe les murs avant d’ouvrir les meubles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_%C3%89glise_-_Houilles_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La maison bourgeoise partagée : sortir le mètre ruban',
        texte: 'Rue Gambetta, entre le centre et la gare, une façade de céramique verte attire l’œil des passants. Quand une grande demeure est divisée en logements, l’épaisseur des cloisons raconte la découpe. Nous mesurons de chaque côté : si dix centimètres manquent, il y a un vide derrière la crédence. Une petite trappe suffit alors à y déposer l’appât sans démonter la cuisine.',
        photo: photoVille('houilles', 'maison-gambetta.jpg', 'Le bâtiment du 18 rue Gambetta à Houilles, façade claire à décor de céramique verte et balcon ouvragé', 'La **rue Gambetta** : quand une grande maison a été divisée, on cherche le vide laissé par les nouvelles cloisons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_18_Rue_Gambetta_-_Houilles_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Le pavillon et son extension : sortir le miroir',
        texte: 'Brique, grille en fer forgé, jardinet : la rue du Docteur-Zamenhof montre le Houilles des pavillons. Derrière, une véranda ou une cuisine ajoutée peut s’appuyer sur l’ancienne façade. Le miroir passe sous l’évier, puis derrière la jonction des deux parties. Si un appui de fenêtre a été noyé dans un meuble, nous le faisons apparaître : il offre un creux sec, tiède, jamais nettoyé.',
        photo: photoVille('houilles', 'rue-grilles.jpg', 'Maison jaune à encadrements de brique derrière un portail en fer forgé, dans une rue de pavillons, à Houilles', 'La **rue du Docteur-Zamenhof** : dans un pavillon agrandi, la limite entre l’ancien et le neuf se contrôle au miroir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Docteur_Zamenhof_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La résidence près du parc : sortir les pièges',
        texte: 'Au nord du parc Charles-de-Gaulle s’élèvent les immeubles les plus visibles de la commune, dont Pharaon et Genêts, livrés en 1982. Une inspection d’une heure n’y dit pas tout. Nous laissons des pièges numérotés dans la cuisine et la salle de bains, et nous proposons d’en glisser chez le voisin. La comparaison, quelques jours après, indique si le foyer est chez vous ou de passage.',
        photo: photoVille('houilles', 'genets-pharaon.jpg', 'Les immeubles des Genêts et du Pharaon à Houilles lors de leur construction', 'Les immeubles **Genêts et Pharaon** pendant leur construction : en résidence, les pièges parlent mieux que la première impression.', 'PharaonHouilles', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Des_G%C3%AAnets-Pharaon.jpg'),
      },
      {
        nom: 'Le petit logement près des trains : sortir le carnet',
        texte: 'RER A, lignes J et L : La Défense est à six minutes de la gare, d’après Wikipédia. Dans un petit logement loué, un locataire part, un autre arrive, et la mémoire du logement se perd. Le technicien note donc ce que l’on sait : date d’entrée, appareils laissés sur place, traitement déjà fait. Un réfrigérateur fourni avec le studio passe avant les meubles neufs, qui viennent d’arriver avec vous.',
        photo: photoVille('houilles', 'gare-2025.jpg', 'Le bâtiment voyageurs de la gare de Houilles - Carrières-sur-Seine, façade crème et encadrements bordeaux', 'La **gare de Houilles - Carrières-sur-Seine** : dans un petit logement loué, on demande d’abord quels appareils étaient déjà là.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Houilles_Carri%C3%A8res_Seine_-_Houilles_%28FR78%29_-_2025-07-14_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Jardin, cave ou cuisine : d’où vient le cafard que vous avez trouvé à Houilles ?',
    intro: 'Avec un jardin de l’autre côté de la vitre, l’erreur d’identification est facile. Procédez par élimination, du plus visible au plus discret : la taille, puis les rayures, puis la réaction à la lumière.',
    items: [
      {
        nom: 'Il a deux rayures : une blatte germanique',
        texte: 'Brun clair, allongée, **13 à 16 mm**, avec deux traits foncés parallèles derrière la tête : cette blatte-là vit chez l’homme, pas sous vos rosiers. La voir sur la terrasse serait surprenant, la voir dans le socle du four ne l’est pas. Elle fuit la lumière et disparaît dans la première fente venue.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : cherchez les deux traits, c’est la vérification la plus rapide.' },
      },
      {
        nom: 'Il est noir et large : une blatte orientale',
        texte: 'Entre **18 et 29 mm**, d’un brun si foncé qu’il paraît noir, avec un reflet verni. Dans un pavillon, sa route passe par la cave, le regard ou l’évacuation de la buanderie. Un carabe du jardin lui ressemble un peu, mais il est chez lui dehors et ne se reproduira pas sous votre lave-linge ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : large, sombre, à rapprocher d’une cave ou d’un regard plutôt que d’un placard.' },
      },
      {
        nom: 'Il ne bouge pas : une oothèque',
        texte: 'Une petite capsule brune et nervurée, d’environ **6 mm**, trouvée derrière une plinthe ou dans une rainure de tiroir : ce n’est ni une graine ni une crotte. Chez la blatte germanique, elle a renfermé une trentaine d’œufs. Ouverte et sèche, elle appartient au passé ; pleine, elle réclame qu’on s’en occupe ([capsules d’œufs : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** portée par la femelle : isolée derrière un meuble, on la prend facilement pour une graine.' },
      },
      {
        nom: 'Il est minuscule et file : une nymphe',
        texte: 'Trois millimètres environ, une teinte sombre, aucune aile. La fourmi, autre habituée des maisons à jardin, avance en file et transporte des miettes ; la nymphe court seule et sans itinéraire apparent. Si vous en comptez plus de trois au même endroit, considérez que les œufs ont éclos tout près.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : elles ne marchent pas en colonne, contrairement aux fourmis.' },
      },
    ],
  },
  local: {
    titre: 'Extensions, télétravail, nappe phréatique : trois réalités de Houilles que les cafards exploitent',
    paras: [
      'L’Insee donne une idée du mélange des âges : **628** résidences principales achevées avant 1919, **2 335** entre les deux guerres, puis **9 714** de 1946 à 2005 et **1 635** entre 2006 et 2020. Ces dates sont celles du logement d’origine, pas celles des cuisines. Une maison de 1930 peut contenir une plomberie de 1975 et des meubles de l’an dernier. Pour une blatte, ces couches successives forment un abri à chaque reprise. Avant le traitement, nous essayons donc de savoir ce qui a été refait, quand, et par où passe l’eau aujourd’hui.',
      'Le télétravail a changé la vie des actifs ovillois, comme le note Wikipédia pour les années 2020. On déjeune à la maison, on grignote près de l’écran, la bouilloire quitte la cuisine pour le bureau. Or un bureau est rarement nettoyé comme une cuisine. Quand un foyer existe déjà, des miettes sous un clavier peuvent prolonger son terrain. Un plateau que l’on rapporte chaque soir à l’évier règle la question.',
      'Aucun cours d’eau ne traverse la commune, mais l’eau peut venir d’en dessous. D’après Wikipédia, le **Tonkin**, point le plus bas, et les **Pierrats** sont exposés aux remontées de nappe, avec des inondations constatées par exemple en 2021. Une cave qui se mouille après de longues pluies mérite un piège collant posé au sec. Si une **blatte orientale** s’y prend, nous examinons les murs et les évacuations avant l’étage.',
      'Reste le garage, qui n’abrite plus toujours une voiture. Congélateur, croquettes, bouteilles, jouets, cartons de déménagement : il sert d’annexe, et chacun l’organise à sa manière. Dans une ville qui compte **6 615 maisons**, la question vaut d’être posée. Nous le visitons systématiquement quand il communique avec la cuisine. Un joint de porte usé, un sac de graines entamé et un moteur qui tourne suffisent à créer un second foyer que l’on ne soupçonnait pas.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Houilles (78800) : quatre rendez-vous avec votre maison',
    etapes: [
      { t: 'Le croquis', x: 'Dessinez votre rez-de-chaussée, même mal, et marquez d’une croix chaque rencontre avec un insecte. Avec une photo, cela permet d’établir le devis gratuit. Nos prix partent de **120 € TTC pour un T1 ou un T2** ; un pavillon se chiffre sur devis, d’après les pièces concernées ([tarifs du traitement cafards](/tarifs/cafards)).' },
      { t: 'La visite', x: 'Le technicien compare le croquis et la réalité : épaisseur des murs, raccord de l’extension, vide sous les meubles, garage. Il vous montre les indices au fur et à mesure. À la fin du tour, vous savez où se trouve le foyer et quelles pièces n’ont besoin de rien.' },
      { t: 'Le traitement', x: 'Il est ciblé. Des points de **gel appât** entourent le refuge ; la **vapeur sèche** passe dans les joints et les charnières ; un **insecticide professionnel** est pulvérisé en bordure de cave ou derrière les meubles si l’ampleur l’exige. Ce dernier reste entre les mains d’un titulaire du **Certibiocide**.' },
      { t: 'Le bouclage', x: 'Vides ouverts, traversées de tuyaux, soupirail mal fermé : nous colmatons ce qui peut l’être et listons le reste pour votre artisan. Un contrôle a lieu s’il figure au devis, en général après l’éclosion des derniers œufs, pour vérifier que les pièges restent vides. L’attestation vous est remise, avec une **garantie d’un an** pour les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Houilles (78800) : cinq situations types derrière une façade tranquille',
    cas: [
      { t: 'Cas d’école : l’appui de fenêtre oublié', x: 'La cuisine a été prolongée de trois mètres sur le jardin. L’ancienne fenêtre est restée dans le mur, masquée par une colonne de rangement. Imaginons des blattes qui en sortent chaque soir : la colonne se décale, le creux est traité au gel, puis fermé par une plaque vissée.' },
      { t: 'Cas d’école : deux maisons de ville, un seul mur', x: 'D’un côté, un évier ; de l’autre, une douche. Les occupants se connaissent à peine. Un piège posé chez chacun désigne la salle d’eau. Un traitement commun d’une demi-journée remplace deux interventions séparées, et chaque maison garde son propre devis.' },
      { t: 'Cas d’école : la grand-mère et son garde-manger', x: 'Bocaux, farine, confitures, vieux journaux au fond de l’étagère. Rien n’est sale, tout est ancien. Le papier est retiré, les denrées passent en boîtes fermées, et le gel prend place dans les angles. On évite de bousculer une personne âgée : un proche peut assister à la visite.' },
      { t: 'Cas d’école : le studio aménagé dans le garage', x: 'Une kitchenette y a été raccordée en passant sous la dalle. Les insectes sont vus dans le studio, mais les nymphes se trouvent du côté de la maison, là où le tuyau démarre. Nous traitons les deux extrémités, sans quoi le petit logement serait réinfesté par le grand.' },
      { t: 'Cas d’école : l’étal et sa chambre froide', x: 'Un artisan de bouche du centre remarque une blatte près du compresseur. Le contrôle a lieu après la vente, vitrine vide. Le gel est posé dans le compartiment technique, loin des produits, et trois pièges restent en surveillance. Le commerce ouvre normalement le lendemain.' },
    ],
  },
  quiPaie: {
    titre: 'Payer un traitement contre les cafards à Houilles : le propriétaire occupant d’abord, mais pas seulement',
    paras: [
      'Le cas le plus répandu à Houilles tient en une ligne : **9 096 ménages** possèdent leur logement (Insee, 2023), donc la dépense et la décision leur reviennent. Profitez de cette liberté pour agir tôt. Vous n’avez à convaincre ni bailleur ni voisin, et une intervention limitée à une cuisine reste moins lourde qu’un traitement de tout un étage. Seule exception, le mur mitoyen : si la colonie le traverse, une date commune avec la maison d’à côté évite de recommencer.',
      'Pour les **5 230 ménages locataires**, la règle vient de la loi du 6 juillet 1989, article 6 : le bailleur doit fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Une lettre ou un courriel daté, des images, une demande claire : voilà le bon départ. En cas de blocage, l’**ADIL** vous informe sans frais ; le **conciliateur de justice**, lui, aide à rapprocher les points de vue mais ne prononce aucune décision.',
      'Et la copropriété ? Dans une résidence, votre cuisine est à vous, la gaine palière est à tous. Le **syndic** fait traiter ce qui est commun, et cette désinsectisation entre dans les charges récupérables listées par service-public.fr. Pour une petite copropriété de deux ou trois lots, née du partage d’une maison, relisez le règlement : la cave ou la cour peut avoir un statut particulier ([le guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif pour traiter les cafards dans un pavillon de Houilles ?', a: 'Un pavillon passe par un devis, gratuit, car tout dépend des pièces atteintes. Le tarif de départ, **120 € TTC**, concerne les T1 et les T2. Une maison où seule la cuisine est touchée revient bien sûr moins cher qu’une maison avec cave et garage à traiter.' },
    { q: 'Ma maison du village touche celle du voisin : les cafards peuvent-ils traverser ?', a: 'Oui, si un passage existe : un tuyau commun, un joint creusé, une poutre qui file d’un côté à l’autre. Un mur plein et bien jointoyé les arrête. Nous examinons la zone la plus proche de l’eau, puis nous vous disons s’il est utile d’aller sonner à côté.' },
    { q: 'J’ai fait agrandir ma cuisine il y a deux ans : est-ce que cela a pu attirer des blattes ?', a: 'Attirer, non ; abriter, oui. Les travaux créent des vides, et des appareils ou des cartons livrés à ce moment-là ont pu contenir des insectes. Montrez-nous les photos du chantier si vous les avez gardées. Elles indiquent où passent les tuyaux désormais cachés.' },
    { q: 'Ma cave du Tonkin prend l’humidité quand la nappe monte : faut-il la traiter chaque année ?', a: 'Non, un traitement répété sans insecte n’a pas d’intérêt. Surveillez plutôt : deux pièges en hauteur, relevés au printemps et à l’automne. Si de grosses blattes noires s’y collent, nous intervenons une fois la cave sèche et nous cherchons par où elles sont entrées.' },
    { q: 'Les cafards vus dans mon jardin des Blanches vont-ils entrer chez moi ?', a: 'Probablement pas. Des insectes de plein air peuvent passer une porte, mais ils ne s’installent pas : ils ont besoin de feuilles et de terre. La blatte germanique, elle, est déjà à l’intérieur quand on la voit. Une photo nette règle le doute en une minute, et vous évite de pulvériser un massif pour rien.' },
    { q: 'Je suis au Pharaon ou aux Genêts : puis-je faire traiter mon seul appartement ?', a: 'Oui, et c’est un bon départ. Nous posons aussi des pièges près de la gaine. S’ils se remplissent, prévenez le syndic avec notre relevé : il pourra organiser un passage dans les logements voisins et dans les parties communes.' },
    { q: 'Mon congélateur de garage est plein : comment le traiter sans tout perdre ?', a: 'Il reste branché et fermé. Les blattes ne sont pas dedans, elles sont autour du moteur, à l’arrière ou dessous. Écartez l’appareil du mur si vous le pouvez sans forcer ; sinon, nous le ferons. Le gel se place près du compresseur, sans contact avec les denrées.' },
    { q: 'Mes poules et leur grain peuvent-ils nourrir des cafards ?', a: 'Oui, si le sac est entreposé dans une pièce tiède, car tout aliment sec les intéresse. Dehors et par temps froid, le risque est faible pour la blatte germanique. Stockez le grain dans un bidon métallique fermé et, si vous nous faites venir, signalez les animaux avant la visite.' },
    { q: 'Je télétravaille dans la cuisine : dois-je m’absenter pendant l’intervention ?', a: 'Pas pour une pose de gel : installez-vous simplement dans une autre pièce. Si nous pulvérisons, prévoyez de sortir quelques heures et d’aérer au retour. Dites-nous quand se tiennent vos réunions, nous choisirons un créneau en conséquence, y compris en fin de journée.' },
    { q: 'Faut-il démonter une cuisine intégrée pour venir à bout des cafards ?', a: 'Non, sauf cas particulier. Les plinthes se déclipsent, un tiroir se sort, une colonne se décale : c’est généralement assez. Si un vide reste inaccessible, un petit perçage derrière un meuble permet d’y introduire l’appât. Nous vous demandons votre accord avant toute ouverture.' },
    { q: 'Un chat ou un chien peut-il se débarrasser des cafards ?', a: 'Non. Un chat en attrape un de temps en temps, par jeu, et disperse les autres. Il peut aussi laisser sa gamelle à leur disposition la nuit. Retirez-la le soir et indiquez-nous où dort l’animal, pour que le gel soit placé hors de sa portée.' },
    { q: 'Les plantes vertes de la véranda abritent-elles des blattes ?', a: 'Rarement les espèces de maison. Un pot peut héberger d’autres insectes bruns, qui vivent dans le terreau. En revanche, une véranda chauffée, avec un réfrigérateur d’appoint, intéresse la blatte germanique. Regardez donc derrière l’appareil avant de rempoter.' },
    { q: 'Combien de visites faut-il prévoir ?', a: 'Cela dépend de l’ampleur, et le devis vous le dit avant de commencer. Un petit foyer de cuisine peut céder à un seul traitement au gel, suivi de pièges. Une infestation étendue demande un contrôle après l’éclosion des derniers œufs, à un mois environ.' },
    { q: 'Est-ce que l’on peut repeindre ou refaire les joints juste après ?', a: 'Attendez la fin du suivi. Une couche de peinture ou un nouveau joint recouvrirait les points de gel et cacherait les traces. Quand les pièges restent vides, vous pouvez y aller. C’est alors un excellent moment pour fermer les fentes que nous vous aurons signalées.' },
    { q: 'Les cafards viennent-ils d’un manque de propreté ?', a: 'Pas nécessairement. Une maison impeccable peut en recevoir par un appareil, un colis ou un mur voisin. Le ménage joue sur la suite : moins il y a de graisse et de miettes accessibles, plus l’appât est consommé. Personne n’a à se sentir coupable d’appeler, et notre technicien ne fera aucun commentaire sur votre intérieur.' },
    { q: 'Que faire si je trouve un cafard dans un meuble acheté sur une brocante ?', a: 'Sortez le meuble au jardin ou au garage, fermez la porte et videz les tiroirs. Inspectez les rainures et le dessous à la lampe. Un insecte isolé s’élimine à l’aspirateur, sac jeté aussitôt. Des capsules ou des points noirs justifient de nous envoyer des photos.' },
    { q: 'Le bruit la nuit dans la cloison, est-ce des cafards ?', a: 'Presque certainement pas : leurs déplacements sont inaudibles pour vous. Un grattement ou une course évoque plutôt un rongeur, et la page [souris à Houilles](/souris/houilles) sera plus utile. Les blattes se trahissent par des points noirs, une odeur ou des capsules vides.' },
    { q: 'Répondez-vous aux urgences à Houilles le week-end ?', a: 'Oui, le samedi comme le dimanche, au **07 68 07 72 19**. Une **urgence** nous amène à réorganiser la tournée, sans promettre une heure avant de l’avoir vérifiée. Dites-nous si un commerce doit ouvrir ou si une personne fragile est concernée : ce sont nos deux priorités.' },
    { q: 'Traitez-vous aussi les cafards dans les villes voisines de Houilles ?', a: 'Oui. Au nord-ouest, la commune limitrophe a sa page : [cafards à Sartrouville](/cafards/sartrouville). Nous allons également à Carrières-sur-Seine et à Bezons. Pour une autre ville du département, partez de la page [cafards dans les Yvelines](/cafards/yvelines).' },
    { q: 'Je veux vendre ma maison de Houilles : l’attestation est-elle utile ?', a: 'Oui, elle montre qu’un problème a été pris au sérieux et traité à une date connue. Elle ne remplace aucun diagnostic obligatoire et n’en fait pas partie. Conservez-la avec les factures de travaux, et parlez-en au notaire si l’infestation est récente.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_HOUILLES,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Votre maison ou votre appartement de Houilles (78800) face aux cafards : le résumé',
      points: [
        '**Premier réflexe** : une photo, un croquis, et aucune bombe.',
        '**Coût** : dès 120 € TTC en T1 ou T2 ; pavillon, commerce ou résidence sur devis gratuit ([tous les tarifs](/tarifs/cafards)).',
        '**Pavillon agrandi** : le raccord entre ancien et neuf est la première zone à ouvrir.',
        '**Maison mitoyenne** : on contrôle le mur partagé côté eau, puis on en parle au voisin.',
        '**Cave humide** : pièges au sec, et traitement seulement si une blatte s’y prend.',
        '**Efficacité** : une semaine au moins pour le gel, environ un mois pour conclure.',
        '**Sécurité du résultat** : passages rebouchés, attestation, garantie d’un an.',
      ],
    },
    barometre: 'L’Insee renseigne sur les murs de Houilles : leur âge, leur taille, leurs occupants. Il ne dit rien des insectes. Nous utilisons ces données pour expliquer nos choix d’inspection, sans en tirer un taux d’infestation que personne n’a mesuré. Les seuls chiffres sur les blattes cités ici ont une source scientifique ou encyclopédique.',
    interventionNote: 'Vous verrez ci-dessous des images prises sur nos chantiers franciliens : dessous d’évier, dos d’appareils, plinthes déposées. Elles donnent une idée fidèle du travail. La page [cafards et blattes : notre service](/services/cafards-blattes) complète cette partie avec le déroulé d’une visite type.',
    methodes: {
      titre: 'La boîte à outils contre les cafards à Houilles : quoi, où, et dans quel ordre',
      intro: 'Une maison laisse plus de liberté qu’un immeuble : on peut écarter un meuble, ouvrir une trappe, travailler au garage. Nous en profitons pour employer peu de produit, au plus près des insectes.',
      items: [
        { t: 'L’observation, toujours', x: 'Lampe, miroir, pièges collants. Cette phase ne tue rien, mais elle fait gagner le plus de temps. Elle évite aussi de traiter une maison pour trois insectes de jardin.' },
        { t: 'Le gel appât, dans la cuisine et les vides', x: 'Des gouttes de la taille d’une tête d’allumette, posées par dizaines. Les travaux de l’université de Californie le placent devant les pulvérisations. Il se glisse derrière une cloison par un trou de perceuse.' },
        { t: 'La vapeur sèche, sur les joints et le mobilier', x: 'Utile sur une cuisine en bois, un buffet ancien ou des tiroirs à glissières. Nous testons d’abord une zone cachée, car certains vernis supportent mal la chaleur.' },
        { t: 'La pulvérisation, à la cave et au garage', x: 'Elle concerne surtout la blatte orientale et les foyers étendus. Le technicien, certifié **Certibiocide**, traite les bas de murs et les fissures, puis fixe la durée d’absence.' },
        { t: 'Le rebouchage, pour finir la rénovation', x: 'Mousse, mortier, grille de soupirail, collerette de tuyau. Ce que l’artisan a laissé ouvert, nous le fermons, ou nous vous indiquons précisément l’endroit.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qui nous distingue quand on cherche une société de désinsectisation à Houilles',
      items: [
        { t: 'Nous lisons les maisons', x: 'Date des travaux, raccords, combles, cave : l’enquête porte sur le bâtiment autant que sur l’insecte.' },
        { t: 'Nous abîmons le moins possible', x: 'Une plinthe se remet, un perçage se cache derrière un meuble. Rien n’est démonté sans votre accord.' },
        { t: 'Nous refusons les traitements inutiles', x: 'Un carabe ou une punaise des bois se remet dehors. Vous n’aurez pas de facture pour cela.' },
        { t: 'Nous tenons compte du voisin', x: 'Si le mur est partagé, nous préparons avec vous un message court, factuel, sans reproche.' },
        { t: 'Nous restons joignables', x: 'Le même numéro sert avant, pendant et après la visite, tous les jours de la semaine.' },
        { t: 'Nous sommes formés', x: 'Le **Certibiocide** autorise nos techniciens à employer des insecticides que le grand public ne peut pas acheter.' },
      ],
    },
    attente: {
      titre: 'Un cafard vu ce matin à Houilles : cinq choses à faire, cinq à laisser de côté',
      faire: [
        'Dessiner le **plan** de la cuisine et y placer les croix.',
        'Retrouver les **photos de chantier** de l’extension.',
        'Déclipser une **plinthe**, si elle vient sans forcer, et éclairer.',
        'Rentrer les **sacs de graines** et de croquettes dans des bacs fermés.',
        'Rapporter les **tasses et assiettes** du bureau à la cuisine.',
      ],
      eviter: [
        'Pulvériser le **jardin** : le foyer n’y est pas.',
        'Fermer un **vide** au plâtre avant que les insectes soient éliminés.',
        'Traiter le **poulailler** avec un insecticide de cuisine.',
        'Entreposer dans la **maison** les cartons du garage.',
        'Compter sur le **froid de l’hiver** : votre cuisine reste chauffée.',
      ],
      note: 'Vous avez envie d’essayer une recette de grand-mère d’abord ? Voyez ce qu’elle vaut dans [remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate).',
    },
    tarifsIntro: 'Dans une ville où maisons et appartements se côtoient, un prix unique n’aurait aucun sens. Un T2 entre dans le tarif de départ ; une maison avec extension, cave et garage fait l’objet d’un devis détaillé, pièce par pièce. Vous pouvez en retirer une ligne ou demander une explication avant de signer. Le montant accepté reste le même, que nous venions un mercredi ou un dimanche.',
    garantie: {
      titre: 'Une garantie d’un an contre les cafards, valable dans votre maison de Houilles',
      paras: [
        'Nous garantissons **pendant un an** les pièces où nous sommes intervenus. Le mode d’emploi est court : une blatte, une photo, un message. Nous regardons si elle appartient à l’ancienne colonie ou si elle vient d’arriver, puis nous repassons traiter les pièces couvertes lorsque c’est nécessaire.',
        'Des travaux réalisés entre-temps changent parfois la donne. Un nouveau percement, une cuisine remplacée, un appareil installé au garage : signalez-les, sans crainte de perdre votre garantie. Nous voulons surtout savoir si un vide a été rouvert, pour le refermer avant que le problème ne s’étende.',
      ],
    },
    pros: {
      titre: 'Commerçants du marché couvert, restaurants et bureaux de Houilles : tenir les cafards à distance',
      intro: 'Le centre réunit le marché couvert, les boutiques et des terrasses, dans des rues bâties bien avant les normes actuelles. Le règlement (CE) n° 852/2004 demande aux professionnels de l’alimentation une organisation contre les nuisibles, pas des murs neufs. Voici la nôtre.',
      items: [
        { t: 'Étals et métiers de bouche', x: 'Comptoir réfrigéré, balance, tiroir-caisse, réserve : contrôle un jour sans vente, et relevé conservé avec vos documents d’hygiène.' },
        { t: 'Restaurants et cafés', x: 'La cuisine d’abord, puis la terrasse couverte et la cave à boissons. Le [plan de lutte contre les nuisibles](/blog/restaurant-plan-lutte-nuisibles) tient sur quelques pages.' },
        { t: 'Bureaux et professions installées en pavillon', x: 'Une ancienne cuisine transformée en salle de réunion garde ses arrivées d’eau. Nous y passons en dehors des rendez-vous.' },
        { t: 'Foyers et Ehpad', x: 'Traitement étalé par secteur, gel et vapeur en priorité, information écrite pour l’équipe de jour comme pour celle de nuit.' },
      ],
    },
    prevention: {
      titre: 'Travaux, livraisons, repas dehors : cinq précautions contre les cafards à Houilles',
      items: [
        { t: 'Avant de fermer un mur', x: 'Photographiez les tuyaux, bouchez les trous et aspirez la poussière. Ce que vous enfermez, vous ne le reverrez plus.' },
        { t: 'À la livraison', x: 'Ouvrez les cartons d’électroménager au garage ou dehors, puis portez-les au recyclage dans la foulée.' },
        { t: 'Au changement de saison', x: 'Vérifiez le bas de la porte du garage et le grillage du soupirail, un tournevis à la main.' },
        { t: 'Après un repas dehors', x: 'Assiettes, barbecue, restes : rien ne passe la nuit sur la table de la véranda.' },
        { t: 'Chaque dimanche', x: 'Un coup d’œil sous l’évier avec le téléphone en mode lampe. Dix secondes suffisent à voir des points noirs.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Houilles (78800) : quand le problème ne peut pas attendre lundi',
      paras: [
        'Invités attendus, bébé qui rampe, étal à préparer pour l’aube : chacun a sa définition de l’**urgence**, et nous prenons la vôtre au sérieux. Éloignez les enfants et les animaux de la pièce, éteignez la lumière, fermez la porte. Moins vous remuez de meubles, plus le traitement sera court.',
        'Téléphonez au **07 68 07 72 19**. Votre **exterminateur** vous rappellera ce qu’il faut laisser en place, puis viendra avec lampe, gel, vapeur et matériel de pulvérisation. En maison, il s’occupe d’abord de la cuisine, ensuite des annexes. Le tarif du dimanche est celui de la semaine.',
      ],
    },
    mairieNote: 'La mairie de Houilles n’intervient pas chez les particuliers contre les cafards. Dans votre pavillon, la décision vous appartient ; en location, écrivez au **bailleur** ; en résidence, au **syndic**. Un logement voisin manifestement abandonné ou insalubre peut, lui, être signalé aux services municipaux.',
  },
}

export default fiche
