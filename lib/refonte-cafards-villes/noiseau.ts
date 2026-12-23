// Cafards à Noiseau (94880), page écrite pour la ville le 23/12/2026.
// Faits sur la ville : geo.api.gouv.fr (94053), Insee RP 2023 (logements, ménages), article Wikipédia de la commune (plateau briard,
// Morbras, ru de la Fontaine de Villiers, vieux village, transports, activités d’autrefois) et descriptions des photos Wikimedia.
// Écartés par prudence : hectares du bois et nombre de mares, dates de l’église (contradictoires), commerces actuels non sourcés.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94053', 'Noiseau')
const INSEE = { label: 'Insee, dossier complet, Noiseau (94053) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94053' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un vieux village autour de la rue Léon-Bresset, des pavillons de part et d’autre de l’avenue Pierre-Mendès-France, quelques résidences et le bois Notre-Dame pour voisin : à Noiseau, un cafard peut venir d’un carton comme d’un siphon oublié. Montrez-nous l’insecte en photo, nous vous dirons par quelle pièce commencer.',
  societe: {
    titre: 'Société de désinsectisation à Noiseau (94880) : des pavillons d’abord, un tiers d’appartements ensuite',
    paras: [
      'Noiseau compte **4 628 habitants** sur **4,59 km²** (Insee). Les quartiers habités occupent le haut du **plateau briard** ; à l’ouest, la rue du Général-de-Gaulle descend vers le point où Noiseau touche Sucy-en-Brie et Ormesson-sur-Marne. En 2023, l’Insee y recense **1 291 maisons** et **669 appartements**. Voilà pourquoi nous posons toujours deux questions au téléphone : habitez-vous une maison ou une résidence, et à quel niveau avez-vous vu l’insecte ?',
      'La réponse change la visite. Dans un appartement noiséen, un petit cafard brun clair dans la cuisine nous fait suivre les tuyaux et penser aux voisins de palier. Dans un pavillon, un gros insecte noir près du lave-linge nous envoie d’abord au garage ou au sous-sol. Une **société de désinsectisation** qui pose le même produit partout, sans cette étape, traite au hasard : l’espèce, le lieu et le chemin emprunté passent avant le choix du matériel.',
      'Notre équipe est installée à **Saint-Maurice**, dans le Val-de-Marne. Elle se déplace à Noiseau en semaine, le soir, le samedi et le dimanche, sans changer ses prix. Elle y traite d’autres nuisibles, chacun avec sa page : [rats et souris à Noiseau](/deratisation/noiseau), [punaises de lit à Noiseau](/punaises-de-lit/noiseau), [fourmis à Noiseau](/fourmis/noiseau) et [puces à Noiseau](/puces/noiseau).',
    ],
  },
  chiffres: [
    { valeur: '65,7 %', texte: 'des logements de Noiseau sont des maisons en 2023, et 34,1 % des appartements (Insee). Une visite peut donc commencer par un garage, un cellier ou une gaine d’immeuble, selon votre adresse.', source: INSEE },
    { valeur: '72,1 %', texte: 'des résidences principales noiséennes ont été achevées entre 1971 et 2005 (1 307 sur 1 814, Insee 2023). Ce chiffre parle des murs, pas des insectes : il nous oriente vers les coffrages, les gaines et les cuisines équipées de ces années-là.', source: INSEE },
    { valeur: '30 jours', texte: 'environ : le temps d’incubation des œufs de la blatte germanique, à l’abri de leur capsule. Un traitement réussi doit tenir compte de cette génération encore invisible.', source: UC_IPM },
    { valeur: '12 à 18', texte: 'œufs dans la capsule d’une blatte orientale, déposée près d’une source de nourriture. Au garage, un sac de croquettes ouvert ou une réserve de pommes de terre méritent donc un coup d’œil.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Cafards à Noiseau : du vieux village au bois Notre-Dame, cinq endroits à regarder',
    intro: 'On traverse Noiseau en quelques minutes par la **D136**, mais on y passe d’une maison de brique à un pavillon des années 1970 ou 1980, d’une ferme de pierre à une résidence, d’un ruisseau à un bois. Pour chaque secteur, voici la première porte que nous ouvrons, et pourquoi.',
    zones: [
      {
        nom: 'La rue Léon-Bresset et le vieux village',
        texte: 'C’est le long de la **rue Léon-Bresset** que s’est organisé le vieux village, sur le passage vers Ormesson-sur-Marne. Maisons de brique, toits de tuiles, façades au ras du trottoir : dans une habitation de ce type, on a pu ajouter une salle d’eau, déplacer l’évier, percer un mur pour une évacuation. Chaque reprise peut laisser un vide autour d’un tuyau. Le technicien suit donc la plomberie, de la cuisine jusqu’à la cave s’il y en a une, et dresse la liste des trous à combler.',
        photo: photoVille('noiseau', 'rue-leon-bresset.jpg', 'Maisons de brique et pavillons à toits de tuiles rue Léon-Bresset dans le vieux village de Noiseau', 'La **rue Léon-Bresset** : dans une maison remaniée au fil du temps, le tour des tuyaux se contrôle un par un.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_L%C3%A9on_Bresset_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'La ferme du château et le bâti de pierre',
        texte: 'Noiseau a longtemps vécu du blé et de la betterave ; Wikipédia cite aussi une **distillerie**, une **briqueterie** et une **blanchisserie** parmi ses activités d’autrefois. Les longs bâtiments de la **ferme du château** rappellent ce passé. Un mur épais, une remise fraîche ou un cellier enterré conviennent mieux à la **blatte orientale** qu’à la petite germanique. Si vous habitez une maison de pierre, dites-nous s’il existe une trappe, un regard ou un ancien point d’eau : ce sont les détails qui font gagner du temps.',
        photo: photoVille('noiseau', 'ferme-du-chateau.jpg', 'Les longs bâtiments en pierre de la ferme du château à Noiseau', 'La **ferme du château** : derrière des murs épais, un cellier frais ou un vieux regard peut abriter la grosse blatte noire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Ch%C3%A2teau_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'L’avenue Pierre-Mendès-France et les rues de pavillons',
        texte: 'La **D136** porte ici le nom d’**avenue Pierre-Mendès-France**. Maisons, murets et haies s’y succèdent. Dans un pavillon, le point de départ peut être banal : un réfrigérateur d’appoint installé au garage, une caisse de vaisselle ressortie du grenier, un colis resté fermé une semaine. La blatte germanique n’a pas besoin de plus qu’une fente tiède près d’un moteur. Nous vérifions la cuisine, puis chaque appareil branché ailleurs dans la maison, y compris celui que l’on oublie.',
        photo: photoVille('noiseau', 'derat-avenue-mendes-france.jpg', 'L’avenue Pierre-Mendès-France bordée de maisons, de murets et de haies, à Noiseau', 'L’**avenue Pierre-Mendès-France** : dans un pavillon, le second réfrigérateur du garage se regarde comme celui de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Pierre_Mend%C3%A8s_France_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'La rue du Général-de-Gaulle, vers le Morbras',
        texte: 'La **rue du Général-de-Gaulle** quitte le plateau et descend vers l’ouest. Le **Morbras** coule tout près, dans un lit de pierre, et le **ru de la Fontaine de Villiers** sépare Noiseau de Sucy-en-Brie. Un ruisseau n’apporte pas de cafards dans une cuisine. Ce qui nous intéresse dans une maison en pente, c’est le niveau le plus bas : une évacuation de sol, une douche d’appoint, un évier de buanderie dont le siphon a séché. La blatte orientale, qui vit dans les canalisations, n’a besoin que d’un passage ouvert.',
        photo: photoVille('noiseau', 'ruisseau-morbras.jpg', 'Le ruisseau du Morbras dans un lit de pierre entouré de végétation près de la rue du Général-de-Gaulle à Noiseau', 'Le **Morbras** près de la rue du Général-de-Gaulle : le ruisseau n’est pas en cause, le siphon à sec d’une buanderie peut l’être.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Morbras_pr%C3%A8s_Rue_G%C3%A9n%C3%A9ral_Gaulle_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Les maisons proches du bois Notre-Dame',
        texte: 'Au sud, la commune se termine dans le **bois Notre-Dame**, où passe le **chemin Saint-Nicolas**. Un insecte brun trouvé sur une terrasse, dans une bûche ou contre une baie vitrée n’est pas forcément une blatte domestique : la germanique vit dans les pièces habitées, pas sous les feuilles. Avant d’acheter le moindre produit, photographiez l’insecte à côté d’une pièce de monnaie. Sa taille, sa couleur et la présence de deux rayures derrière la tête suffisent en général pour vous répondre.',
        photo: photoVille('noiseau', 'chemin-saint-nicolas.jpg', 'Allée de terre claire bordée de feuillus, le chemin Saint-Nicolas en forêt Notre-Dame, à Noiseau', 'Le **chemin Saint-Nicolas**, dans le bois Notre-Dame : un insecte des feuilles mortes ne se traite pas comme un cafard de cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Saint_Nicolas_-_Noiseau_(FR94)_-_2022-05-02_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Est-ce bien un cafard ? Quatre photos pour le vérifier à Noiseau',
    intro: 'Près d’un bois et de jardins, le doute est permis : tous les insectes bruns d’une maison noiséenne ne sont pas des blattes. Prenez une minute pour comparer la taille, la couleur et la forme. Si rien ne correspond, l’article sur [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) vous aidera.',
    items: [
      {
        nom: 'La blatte germanique, au chaud dans la cuisine',
        texte: 'Un corps aplati de **13 à 16 mm**, couleur noisette, et deux traits foncés dans le sens de la longueur, juste après la tête. C’est l’espèce d’intérieur par excellence : dessous de lave-vaisselle, bloc moteur d’un réfrigérateur, charnière de placard, meuble de salle de bains. Vous allumez, elle file. La voir de jour ou dans plusieurs pièces est une bonne raison de ne plus attendre ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** se reconnaît à ses deux traits foncés, en long, derrière la tête.' },
      },
      {
        nom: 'La blatte orientale, dans les parties basses',
        texte: 'Nettement plus grande, de **18 à 29 mm**, elle est brun très sombre et paraît vernie. Elle marche plus qu’elle ne court, et ne vole pas. Cherchez-la au garage, à la cave, près d’un regard ou d’une évacuation de sol, là où l’air est frais et le sol humide. Un spécimen dans une douche peu utilisée désigne la canalisation avant le placard ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : corps sombre et verni pour les adultes, teinte rousse pour les jeunes.' },
      },
      {
        nom: 'L’oothèque, une capsule à ne pas aspirer trop vite',
        texte: 'Cette minuscule gousse brune mesure **6 mm environ** chez la germanique et peut contenir de **18 à 50 œufs**. La femelle la garde contre elle presque jusqu’à l’éclosion. Trouvée seule derrière un tiroir, elle peut être pleine ou déjà vide. Photographiez-la avant de la jeter dans un sachet noué : pour le technicien, c’est un indice de premier ordre ([œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'La capsule claire à l’arrière de cette **femelle germanique** protège les œufs jusqu’à leur éclosion.' },
      },
      {
        nom: 'Les nymphes, trois millimètres et déjà cafards',
        texte: 'Sans ailes, sombres, longues d’**environ 3 mm** à la naissance, elles grandissent par mues successives. Leurs peaux vides, légères et translucides, se ramassent au fond des placards. Une seule nymphe ne dit pas combien elles sont ; des tailles différentes au même endroit montrent que plusieurs pontes se sont suivies ([bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes** de blatte germanique : la forme de l’adulte, sans les ailes ni la couleur claire.' },
      },
    ],
  },
  local: {
    titre: 'Ce que Noiseau change pour un traitement des cafards',
    paras: [
      'Première particularité, la taille des logements : **45,3 %** des résidences principales de Noiseau ont cinq pièces ou plus (848 sur 1 871, Insee 2023). Dans une grande maison, l’infestation peut rester discrète, cantonnée à une buanderie où l’on ne passe que cinq minutes par jour. À l’inverse, tout traiter n’aurait pas de sens. Quelques **pièges collants** posés trois ou quatre nuits, datés et numérotés, montrent où se trouvent les insectes et limitent le traitement aux pièces utiles.',
      'Deuxième particularité, la stabilité : **57,8 %** des ménages noiséens occupent leur logement depuis dix ans ou plus (Insee). On finit par ne plus voir ce que l’on n’ouvre jamais : la plinthe derrière le four, la trappe de la baignoire, le carton de l’ancien téléviseur. Avant notre venue, faites ce petit tour. Un joint noirci, des grains comme du café moulu ou une odeur persistante dans un meuble sont des informations précieuses.',
      'Troisième particularité, l’hiver sur le plateau. Un garage non chauffé peut descendre **sous 15 °C**, température à laquelle les nymphes de blatte germanique n’atteignent plus l’âge adulte (université Rutgers). Le froid du garage ralentit la colonie, il ne nettoie pas la maison : quelques mètres plus loin, la cuisine reste tiède. Rentrer un appareil infesté du garage vers la cuisine revient à relancer son développement ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'Enfin, Noiseau est desservie par des **bus**, la gare la plus proche étant celle de Sucy - Bonneuil, sur le RER A (Wikipédia). Livraisons à domicile, courses groupées, meubles d’occasion : regardez surtout ce qui franchit la porte. Un carton se vide sur le seuil, un micro-ondes de seconde main s’inspecte grille par grille. Cinq minutes de contrôle évitent d’offrir un logement à une première femelle et à ses œufs.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Noiseau (94880) : ce qui se passe avant, pendant et après',
    etapes: [
      { t: 'Vous décrivez, nous identifions', x: 'Envoyez une photo sur WhatsApp et dites-nous où, quand et combien. Nous nommons l’insecte si l’image le permet, ou nous vous demandons un autre angle. Un appartement d’une ou deux pièces se traite **dès 120 € TTC** ; un pavillon reçoit un devis gratuit, pièce par pièce ([prix du traitement des cafards](/tarifs/cafards)).' },
      { t: 'Nous cherchons le nid, pas seulement l’insecte', x: 'Le technicien éclaire les moteurs, les dessous d’évier, les passages de gaines et les siphons. En maison, il ajoute garage, sous-sol et vide sanitaire accessible ; en résidence, les cloisons communes avec l’appartement voisin. Il vous montre ce qu’il trouve, crottes et mues comprises.' },
      { t: 'Nous traitons les bons endroits', x: 'Le **gel appât** se dépose en points minuscules près des cachettes. Si la colonie est installée ou si la blatte orientale occupe un sous-sol, un technicien **Certibiocide** pulvérise un **insecticide professionnel** dans les fentes. La **vapeur sèche** agit sur les joints et derrière les meubles, sans produit.' },
      { t: 'Nous vérifions la génération suivante', x: 'Les œufs présents le premier jour peuvent éclore ensuite : le contrôle se fait aux conditions écrites dans le devis. L’**attestation** indique les pièces traitées et les ouvertures à combler. La **garantie** dure un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Noiseau (94880) : cinq exemples types, et notre réponse',
    cas: [
      { t: 'Exemple 1 : le réfrigérateur du garage', x: 'Imaginons un second réfrigérateur, branché toute l’année pour les boissons. On trouve des blattes claires derrière, aucune dans la cuisine. Nous traitons le garage, contrôlons la porte de communication et posons des pièges dans la cuisine pour savoir si la colonie a commencé à bouger. L’appareil reste en place jusqu’au contrôle.' },
      { t: 'Exemple 2 : la résidence où deux voisins en parlent', x: 'Dans une petite copropriété, une famille voit des cafards sous l’évier, puis apprend que l’étage au-dessus en a aussi. Deux traitements séparés, à deux mois d’écart, risquent de se renvoyer la colonie. Nous conseillons de prévenir le syndic par écrit et de regrouper les visites des logements reliés par la même gaine.' },
      { t: 'Exemple 3 : la douche du sous-sol', x: 'Une douche installée pour les retours de jardin, plus jamais utilisée. Un gros insecte noir apparaît sur le carrelage. Le siphon est vide : c’est la première chose à corriger, avec un peu d’eau. Le technicien inspecte ensuite le regard et le tour de la bonde, puis traite si d’autres traces confirment la présence de blattes orientales.' },
      { t: 'Exemple 4 : le meuble de cuisine d’occasion', x: 'Un bloc évier récupéré, posé un samedi ; trois semaines plus tard, des insectes de quelques millimètres dans le tiroir à couverts. Les fonds de meuble, les charnières et les rails se démontent facilement : c’est là que nous regardons, avant de poser le gel et de reboucher l’arrivée d’eau.' },
      { t: 'Exemple 5 : le commerce ou la cuisine professionnelle', x: 'Une vitrine froide, un four, un évier et des livraisons le matin : tout ce qu’une blatte recherche tient dans quelques mètres carrés. L’**exterminateur** vient avant l’ouverture ou après la fermeture, remplit le registre et fixe avec vous la date du passage suivant ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire, locataire, copropriété : qui prend en charge les cafards à Noiseau ?',
    paras: [
      'À Noiseau, **73,9 %** des résidences principales sont occupées par leur propriétaire en 2023 et **24,6 %** par un locataire, dont **12,7 %** dans un logement HLM loué vide (Insee). Pour un propriétaire occupant en maison, rien à répartir : il choisit l’entreprise, reçoit le devis et paie. En copropriété, il règle ce qui concerne son lot et peut demander au syndic de s’occuper du reste.',
      'Pour un logement loué, la loi du 6 juillet 1989 (article 6) prévoit la remise d’un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Si les blattes étaient présentes à votre arrivée, c’est en principe au **bailleur** d’agir. Si elles sont apparues bien après, l’origine se discute : un appareil que vous avez apporté n’a pas la même portée qu’une gaine commune infestée. Écrivez-lui sans attendre, avec la date, les pièces touchées et deux ou trois photos.',
      'Dans une résidence, le local à poubelles, les gaines et les caves dépendent du **syndic** ou du bailleur ; service-public.fr classe la désinsectisation des parties communes parmi les **charges récupérables**. Notre attestation décrit ce que nous avons vu, elle ne désigne pas un responsable. En cas de désaccord, l’**ADIL** du département répond gratuitement aux questions de logement, et un **conciliateur de justice** peut réunir les deux parties sans trancher à leur place ([qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour des cafards à Noiseau ?', a: 'Pour un T1 ou un T2, le prix commence à **120 € TTC**. Pour un pavillon, nous comptons les pièces à traiter, les niveaux et les annexes, puis nous vous adressons un devis gratuit. Vous décidez une fois le montant connu ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Puis-je vous joindre en urgence un dimanche depuis Noiseau ?', a: 'Oui. Le **07 68 07 72 19** répond aussi le dimanche et le soir, et l’intervention coûte le même prix qu’en semaine. Dites-nous d’emblée ce qui rend la situation urgente : jeune enfant, logement à rendre, contrôle dans un commerce.' },
    { q: 'J’habite à côté du bois Notre-Dame : mes cafards viennent-ils de la forêt ?', a: 'Pas s’il s’agit de blattes germaniques : cette espèce vit à l’intérieur des bâtiments. D’autres insectes bruns peuvent entrer par une porte ou avec du bois de chauffage. Comparez avec notre article sur [les insectes confondus avec les cafards](/blog/insectes-qui-ressemblent-aux-cafards), puis envoyez-nous une photo.' },
    { q: 'Un cafard dans le bois de chauffage : faut-il traiter le tas de bûches ?', a: 'Non, pas sans avoir identifié l’insecte. Laissez les bûches dehors, secouez-les avant de les rentrer et ne stockez à l’intérieur que la quantité du soir. Pulvériser un insecticide sur du bois destiné à brûler est à proscrire.' },
    { q: 'Le Morbras et le ru de la Fontaine de Villiers amènent-ils des blattes ?', a: 'Rien ne permet de le dire. La blatte orientale vit dans les caves, les égouts et les canalisations, pas dans le lit d’un ruisseau. Si votre maison est en bas de la rue du Général-de-Gaulle, contrôlez plutôt les évacuations de sol et les regards.' },
    { q: 'J’ai une maison ancienne rue Léon-Bresset ou à côté : faut-il ouvrir les murs ?', a: 'Non, ce n’est pas le point de départ. Un miroir, une lampe et quelques pièges collants renseignent déjà bien. S’il faut démonter un coffrage ou une plinthe pour atteindre un nid, le technicien vous en parle avant, et vous choisissez.' },
    { q: 'Mon pavillon a un vide sanitaire : est-ce une cachette à cafards ?', a: 'Cela peut l’être pour la blatte orientale, si l’endroit est humide et relié à des canalisations. Nous l’inspectons quand une trappe permet d’y accéder. Sinon, nous traitons depuis la maison le tour des gaines et des tuyaux qui en sortent.' },
    { q: 'J’ai vu un cafard dans mon garage, aucun dans la cuisine : dois-je m’inquiéter ?', a: 'Il faut surtout vérifier. Posez un piège collant au garage et un autre derrière le réfrigérateur de la cuisine, puis relevez-les au bout de trois nuits. Rien dans la cuisine : le traitement peut se limiter au garage. Des captures des deux côtés : la visite portera sur toute la maison.' },
    { q: 'Je vis dans une résidence de Noiseau : mes voisins doivent-ils traiter aussi ?', a: 'Pas automatiquement. Il faut d’abord savoir s’ils en ont. Prévenez les voisins qui partagent votre mur de cuisine et le syndic : une simple vérification sous leur évier suffit pour commencer. Si plusieurs logements sont touchés, un traitement le même jour est préférable.' },
    { q: 'Locataire à Noiseau, dois-je appeler l’entreprise ou mon propriétaire en premier ?', a: 'Votre propriétaire, par écrit, avec une date et des photos. Demandez-lui comment il souhaite organiser l’intervention. De notre côté, nous pouvons identifier l’insecte gratuitement sur image et établir un devis à lui transmettre. En cas de blocage, contactez l’ADIL.' },
    { q: 'Peut-on faire traiter une maison de Noiseau avant une vente ou un état des lieux ?', a: 'Oui, et mieux vaut ne pas attendre la dernière semaine, car le gel a besoin de temps. Prévenez-nous de la date de remise des clés. L’attestation précise la date du passage et les pièces traitées ; elle ne certifie pas l’absence définitive d’insectes.' },
    { q: 'Traitez-vous les restaurants, commerces et bureaux de Noiseau ?', a: 'Oui, ainsi que les foyers et les Ehpad du secteur. Pour un métier de l’alimentation, nous préparons les documents demandés par le règlement (CE) n° 852/2004. Pour un bureau, la visite se concentre sur le coin café, la poubelle et le petit réfrigérateur.' },
    { q: 'Combien de temps le gel met-il à agir ?', a: 'L’université de Californie parle de **sept jours ou plus** avant une nette diminution. Entre-temps, ne nettoyez pas les points de gel et ne posez rien d’autre à côté. Si les insectes restent aussi actifs après deux semaines, appelez-nous.' },
    { q: 'Mon gel du commerce n’a rien donné : le vôtre est-il différent ?', a: 'La différence tient d’abord à l’emplacement. Un appât posé au milieu d’un plan de travail, desséché ou recouvert d’un spray n’est plus mangé. Nous le plaçons au bord des cachettes, en plusieurs petits points, après avoir trouvé où se tient la colonie ([pourquoi un gel échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Un fumigène dans tout le pavillon, est-ce une bonne idée ?', a: 'Non. La fumée atteint mal les moteurs et le fond des gaines, elle disperse les insectes vers d’autres pièces et souille l’appât. Dans une maison de cinq pièces, vous risquez de chercher ensuite des cafards là où il n’y en avait pas ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards peuvent-ils rendre malade ?', a: 'Ils peuvent aggraver un **asthme** chez une personne sensible à leurs allergènes, selon Wikipédia. Par précaution, jetez les denrées entamées qu’ils ont touchées, lavez la vaisselle restée dans le placard et parlez à votre médecin en cas de gêne respiratoire.' },
    { q: 'Devons-nous dormir ailleurs après l’intervention ?', a: 'Pas après une pose de gel. Une pulvérisation demande de quitter les pièces traitées pendant quelques heures, puis d’ouvrir les fenêtres ; le délai exact figure dans les consignes remises ce jour-là. Prévoyez aussi une place pour le chien, le chat ou l’aquarium.' },
    { q: 'Existe-t-il un traitement sans insecticide pour une cuisine ?', a: 'Oui, la **vapeur sèche**, sur ce que l’appareil atteint : joints, dessous de meubles, arrière d’une cuisinière. Elle demande un accès direct à l’insecte ou à l’œuf. Pour une colonie cachée dans un moteur, le gel reste plus adapté ; les deux peuvent se compléter.' },
    { q: 'Quelles villes proches de Noiseau desservez-vous pour les cafards ?', a: 'Trois communes qui la touchent : [Sucy-en-Brie](/cafards/sucy-en-brie), [Ormesson-sur-Marne](/cafards/ormesson-sur-marne) et [La Queue-en-Brie](/cafards/la-queue-en-brie). La liste complète se trouve sur la page [cafards dans le Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Quelles informations donner pour recevoir un devis à Noiseau ?', a: 'Une photo, le type de logement, le nombre de pièces et les endroits où vous avez vu des insectes. Ajoutez les produits déjà utilisés, même sans résultat. Tout passe par WhatsApp ou par le **07 68 07 72 19**, et le devis ne vous coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Noiseau', 'plateau briard, Morbras, ru de la Fontaine de Villiers, vieux village, D136, bus et gare la plus proche, activités d’autrefois'),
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
      titre: 'Traitement des cafards à Noiseau (94880) : la page résumée en 7 lignes',
      points: [
        '**Tarif de départ** : 120 € TTC en T1 ou T2 ; pavillon, commerce et bureau sur devis gratuit ([grille cafards](/tarifs/cafards)).',
        '**Petit et rayé** : blatte germanique, on commence par la cuisine et les appareils branchés, garage compris.',
        '**Gros et noir** : blatte orientale, on commence par les siphons, les regards et les niveaux bas.',
        '**Trois nuits de pièges** aident à choisir les pièces à traiter dans une grande maison.',
        '**Gel, pulvérisation ciblée, vapeur sèche** : le choix se fait après l’inspection, jamais avant.',
        '**Un an de garantie** sur les pièces traitées, avec une attestation écrite.',
        '**Sept jours sur sept**, dimanche et soirée au tarif de la semaine.',
      ],
    },
    barometre: 'Les nombres de logements viennent de l’Insee, la biologie des blattes de Wikipédia et des universités de Californie et Rutgers, les règles de textes officiels. Un pourcentage de maisons ne mesure pas un nombre de cafards. Pour une vue d’ensemble, consultez notre page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Vous vivez en résidence ? L’article [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions) explique comment une colonie passe d’une cuisine à la suivante, et quoi demander à votre syndic.',
    methodes: {
      titre: 'Quel traitement contre les cafards à Noiseau : gel, vapeur ou pulvérisation ?',
      intro: 'Un garage encombré, une cuisine ouverte sur le séjour, une salle d’eau d’appartement : trois lieux noiséens, trois contraintes. Voici, outil par outil, ce qui nous fait choisir l’un plutôt que l’autre.',
      items: [
        { t: 'Le gel, quand on connaît la cachette', x: 'La blatte mange l’appât, rentre au nid et y contamine ses congénères. Sa discrétion en fait un bon choix pour une cuisine où l’on continue de vivre. Selon l’université de Californie, les appâts donnent de meilleurs résultats que les produits pulvérisés, à condition d’être patient.' },
        { t: 'La pulvérisation, quand la colonie est étendue', x: 'Un technicien **Certibiocide** l’applique dans les fissures, au bas des murs d’un sous-sol ou autour d’une canalisation. Le produit garde un effet dans le temps. Il ne se dépose ni sur les plans de travail, ni sur les jouets, ni sur la nourriture.' },
        { t: 'La vapeur sèche, quand on veut éviter le produit', x: 'La chaleur tue les insectes et les œufs qu’elle touche. Efficace sur un joint de carrelage ou une charnière, elle reste sans effet derrière une cloison fermée. Nous l’utilisons seule sur un petit foyer visible, ou avant le gel.' },
        { t: 'Le bouchage, pour ne pas recommencer', x: 'Mastic autour des tuyaux, grille sur une aération, bonde refermée, siphon rempli : des gestes modestes, à faire après avoir localisé les passages. Le technicien les classe par ordre d’importance, pour que vous sachiez par où commencer.' },
        { t: 'Le mélange de produits, à éviter', x: 'Un spray au citron, puis de la poudre, puis un gel : chaque ajout brouille les pistes et peut détourner les blattes de l’appât. Les recettes maison n’ont pas d’effet sur les œufs enfermés dans leur capsule ([remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Noiseau : six engagements vérifiables',
      items: [
        { t: 'Le devis avant la visite', x: 'Vous recevez un montant écrit après la photo et quelques questions. Libre à vous d’accepter, de comparer ou d’attendre.' },
        { t: 'Un diagnostic expliqué', x: 'Nous montrons les traces trouvées et disons ce que nous ne savons pas encore. Pas de traitement général « au cas où ».' },
        { t: 'Des pièces choisies', x: 'Dans une grande maison, seules les zones utiles sont traitées, grâce aux pièges et à l’inspection.' },
        { t: 'Un personnel certifié', x: 'Le certificat **Certibiocide** encadre l’usage des insecticides professionnels ; nos techniciens en sont titulaires.' },
        { t: 'Une trace écrite', x: 'Date, espèce, pièces, ouvertures repérées : l’attestation se range avec les papiers du logement.' },
        { t: 'Un suivi d’un an', x: 'Un retour de blattes dans une pièce traitée se signale par téléphone ; nous revenons voir et traiter.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Noiseau : préparer sans tout déménager',
      faire: [
        'Noter sur un papier **où et à quelle heure** les insectes apparaissent.',
        'Débrancher et avancer le **petit électroménager**, sans le changer de pièce.',
        'Verser un verre d’eau dans la **douche du sous-sol** ou l’évier du garage.',
        'Mettre les **croquettes** et les légumes du cellier dans des bacs à couvercle.',
        'Garder une **capsule** ou un insecte mort dans un pot fermé, pour l’identifier.',
      ],
      eviter: [
        'Vider toute la **maison** : une pièce à la fois suffit.',
        'Rentrer du garage un **appareil** où l’on a vu des blattes.',
        'Poser un **spray** sur les traces que nous devons examiner.',
        'Laisser des **cartons pliés** contre le mur du réfrigérateur.',
        'Remettre l’appel au **printemps** parce que le garage est froid.',
      ],
      note: 'Des blattes jusque dans une chambre à l’étage ? Lisez [cafard dans la chambre : que faire](/blog/cafard-dans-la-chambre) avant de déplacer le lit ou les meubles.',
    },
    tarifsIntro: 'À Noiseau, un deux-pièces en résidence et une maison avec garage, sous-sol et buanderie ne se chiffrent pas de la même manière. Le nombre de zones réellement touchées compte plus que la surface habitable, d’où l’utilité de vos photos.',
    garantie: {
      titre: 'Et si les cafards reviennent à Noiseau ? La garantie d’un an',
      paras: [
        'Revoir un insecte dix jours après le passage n’est pas un échec : le gel travaille encore et des œufs ont pu éclore. En revoir plusieurs au bout de deux mois appelle une vérification. Nous regardons alors ce qui a changé : appareil apporté, siphon vide, voisin infesté, produit ajouté par-dessus l’appât.',
        'La garantie porte pendant **un an** sur les pièces inscrites à l’attestation. Elle comprend une nouvelle visite et un nouveau traitement de ces pièces. Si la cause se situe dans une gaine ou un local commun, il faudra aussi que la copropriété intervienne ; notre rapport l’explique noir sur blanc.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, bureaux et foyers de Noiseau : prévenir plutôt que fermer',
      intro: 'Dans une petite commune, une rumeur va vite. Un suivi discret, avec des visites datées et des pièges relevés, permet d’agir au premier insecte et de présenter des documents à jour.',
      items: [
        { t: 'Métiers de bouche', x: 'Fournil, laboratoire, réserve : contrôle des arrivages, des dessous de four et des groupes froids, avant l’arrivée des équipes.' },
        { t: 'Restaurants', x: 'Le règlement (CE) n° 852/2004 demande des procédures contre les nuisibles. Nous fournissons le plan des pièges, le registre et les comptes rendus.' },
        { t: 'Foyers et Ehpad', x: 'Office, cuisine relais, chambres avec réfrigérateur : le passage se prépare avec la direction, en tenant compte des résidents.' },
        { t: 'Syndics et bailleurs', x: 'Vérification des logements reliés, local à poubelles inclus, puis un bilan clair avant de décider de l’étendue du traitement.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : cinq habitudes pour une maison noiséenne',
      items: [
        { t: 'Le tour du garage', x: 'Une fois par saison, avancez le second réfrigérateur, aspirez derrière et vérifiez le joint de la porte.' },
        { t: 'Les évacuations du bas', x: 'Mettez un rappel mensuel : de l’eau dans chaque bonde qui ne sert pas, au sous-sol comme à la buanderie.' },
        { t: 'Le seuil de la maison', x: 'Ouvrez les colis à l’entrée et sortez l’emballage le soir. Pour un meuble d’occasion, retirez les tiroirs avant de le rentrer.' },
        { t: 'Les fentes de la cuisine', x: 'Un joint de mastic entre le plan de travail et le mur, un autre autour du tuyau d’évier : deux cachettes en moins.' },
        { t: 'Un piège témoin', x: 'Laissez une plaque collante derrière le four, avec la date dessus. Vide pendant des mois, elle vous rassure ; occupée, elle vous alerte.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Noiseau (94880) : quand faut-il appeler sans attendre ?',
      paras: [
        'Des insectes visibles en pleine lumière, des nymphes dans la chambre d’un tout-petit, une capsule trouvée dans une cuisine professionnelle, des clés à rendre dans quelques jours : voilà de vraies **urgences**. Dans l’intervalle, fermez les aliments, isolez la pièce la plus touchée et ne pulvérisez rien.',
        'Le **07 68 07 72 19** est ouvert sept jours sur sept, et WhatsApp accepte photos et courtes vidéos. Un **exterminateur** part de Saint-Maurice avec de quoi inspecter et commencer le traitement à la première visite. Vous connaissez le prix avant qu’il prenne la route.',
      ],
    },
    mairieNote: 'La mairie de Noiseau n’intervient pas pour des cafards dans une cuisine privée : c’est l’affaire de l’occupant, du bailleur ou de la copropriété. Si un immeuble mal entretenu met la salubrité en cause et que vos courriers restent sans réponse, vous pouvez en revanche lui signaler la situation.',
  },
}

export default fiche
