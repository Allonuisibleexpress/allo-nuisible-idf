import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94071', 'Sucy-en-Brie')
const WIKI_SUCY = wiki('Sucy-en-Brie', 'relief, Morbras, quartiers, logement, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une maison sur deux, un bas de ville bâti sur d’anciens marais, des résidences autour du Rond d’or et un bourg aux maisons anciennes : à Sucy-en-Brie, le cafard peut être petit et clair dans une cuisine d’appartement, ou gros et sombre dans un sous-sol de pavillon. Nous l’identifions sur photo et traitons à la source, sous-sol compris.',
  societe: {
    titre: 'Société de désinsectisation à Sucy-en-Brie (94370) : une ville de maisons, de coteau et de sous-sols',
    paras: [
      'Sucy-en-Brie compte **27 764 habitants** pour **10,39 km²** (Insee), soit environ **2 670 habitants au km²**. Le centre est perché au bord du **plateau de Brie** ; à l’ouest, un coteau descend vers la **Marne**, au nord la vallée du **Morbras** entaille le plateau, et toute la partie est se perd dans la **forêt de Notre-Dame**. D’après Wikipédia, les espaces verts couvrent **35 %** du territoire. Pour un insecte qui cherche la chaleur et l’humidité, ce paysage compte : il fait la différence entre une maison du plateau et une cave du bas de la ville.',
      'À Sucy, les maisons dépassent même de peu les appartements : **51,5 %** des logements sont des maisons individuelles, contre **48,1 %** d’appartements (Wikipédia). Dans les pavillons, nous cherchons d’abord la **blatte orientale**, qui monte des caves et des évacuations ; dans les résidences de la **Fosse-Rouge**, de la **Cité-Verte** ou des **Monrois**, c’est la **blatte germanique**, qui suit les colonnes d’eau d’une cuisine à l’autre. Notre **société de désinsectisation** commence donc par nommer l’espèce, avant de choisir le traitement à appliquer.',
      'Nos techniciens rejoignent Sucy depuis **Saint-Maurice**, en remontant la Marne, et interviennent tous les jours, en soirée comme le week-end, sans majoration. Dans la commune, nous traitons aussi d’autres nuisibles : [rats et souris à Sucy-en-Brie](/deratisation/sucy-en-brie), [punaises de lit à Sucy-en-Brie](/punaises-de-lit/sucy-en-brie), [fourmis à Sucy-en-Brie](/fourmis/sucy-en-brie) et [chenilles processionnaires à Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '51,5 %', texte: 'des logements de Sucy-en-Brie sont des maisons individuelles, d’après Wikipédia. Caves, garages, chaufferies et vides sanitaires : la blatte orientale y trouve la fraîcheur et l’humidité qu’elle recherche.', source: WIKI_SUCY },
    { valeur: '35 %', texte: 'du territoire communal est occupé par des espaces verts (forêt de Notre-Dame, parcs, vallée du Morbras). Les cafards n’y vivent pas : ils restent dans les bâtiments, et c’est dans les maisons et leurs sous-sols qu’il faut les chercher.', source: WIKI_SUCY },
    { valeur: '18 à 29 mm', texte: 'la taille d’une blatte orientale adulte, presque noire et luisante, qui ne vole pas. C’est le « gros cafard » des caves et des canalisations, celui que l’on croise dans les sous-sols des pavillons sucyciens.', source: WIKI_ORIENTALE },
    { valeur: '7 jours', texte: 'au minimum avant qu’un gel appât fasse nettement baisser le nombre de blattes germaniques, selon l’université de Californie. Le bon résultat s’apprécie sur plusieurs semaines, pas dès le lendemain.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Sucy-en-Brie : ce que nous vérifions d’un quartier à l’autre',
    intro: 'Entre le **bourg historique**, les résidences du **Rond d’or**, les pavillons du **Grand-Val**, le quartier du **Fort** et les maisons des **Bruyères** sous les arbres, Sucy offre des logements très différents. Le technicien n’ouvre pas les mêmes portes en premier selon l’endroit.',
    zones: [
      {
        nom: 'La Fosse-Rouge, la Cité-Verte et les Monrois',
        texte: 'Ces quartiers, desservis par le centre commercial et associatif du **Rond d’or**, sont surtout faits de logements locatifs, avec une part importante de logements sociaux. Dans un immeuble, la blatte germanique passe d’un appartement à l’autre par les descentes d’eau, les gaines et les coffrages. Nous traitons la cuisine et la salle de bains touchées, repérons les passages vers les voisins et rédigeons un constat que vous pouvez transmettre au **bailleur** pour obtenir une action sur l’immeuble.',
        photo: photoVille('sucy-en-brie', 'cite-de-la-fosse-rouge.jpg', 'Allée Rubens, cité de la Fosse Rouge à Sucy-en-Brie', 'L’**allée Rubens**, à la Fosse-Rouge : dans les résidences, la blatte germanique circule par les **colonnes** et les gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Rubens_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville et le bourg ancien',
        texte: 'Le **centre-ville** correspond au bourg historique, autour des vieilles rues et de l’**église Saint-Martin**. D’après Wikipédia, le village a été entouré d’une enceinte au XVIe siècle. Maisons de pierre avec caves, commerces de proximité : c’est le terrain de la blatte orientale, qui sort par un regard ou un siphon. Pour les commerces de bouche, nous intervenons avant l’ouverture ou après la fermeture.',
        photo: photoVille('sucy-en-brie', 'rue-des-remparts.jpg', 'Mur de moellons, haie et maisons à toits de tuiles dans la rue des Remparts à Sucy-en-Brie', 'La **rue des Remparts**, dans le bourg : derrière ces murs anciens, les **caves** sont les premières pièces à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Remparts_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Le Grand-Val et la vallée du Morbras',
        texte: 'Le quartier du **Grand-Val**, surtout pavillonnaire, occupe la vallée du **Morbras**, autour du lac du même nom. Près de l’eau, un sous-sol peut rester frais et humide une bonne partie de l’année. Une blatte orientale qui apparaît dans la buanderie ou au pied de la chaudière a pu monter de là. Nous traitons le sous-sol, les pièces d’eau et les passages de canalisations, puis vous montrons les siphons à garder pleins.',
        photo: photoVille('sucy-en-brie', 'lac-du-grand-val.jpg', 'Le lac du Grand-Val bordé d’arbres et de maisons à Sucy-en-Brie', 'Le **lac du Grand-Val**, dans la vallée du Morbras : autour, des pavillons dont les sous-sols, s’ils sont humides, attirent le **gros cafard noir**.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Grand_Val_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Les Bruyères, en lisière de la forêt de Notre-Dame',
        texte: 'Le quartier des **Bruyères**, pavillonnaire, est installé dans le bois de Notre-Dame, sur le plateau. Les cafards ne viennent pas de la forêt : la blatte germanique ne vit qu’en intérieur, et l’orientale préfère les réseaux et les caves. Dans ces maisons, ils arrivent surtout avec un carton entreposé au garage, un meuble ou un appareil récupéré, ou par une évacuation. Nous inspectons garage, chaufferie et cuisine avant de traiter.',
        photo: photoVille('sucy-en-brie', 'allee-dauphine.jpg', 'L’allée Dauphine, chemin rectiligne entre deux lisières boisées de la forêt de Notre-Dame à Sucy-en-Brie', 'L’**allée Dauphine**, dans la forêt de Notre-Dame : aux Bruyères, les blattes viennent des **cartons** et des évacuations, pas des bois.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Dauphine_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Le Fort, ses immeubles et ses pavillons',
        texte: 'Né d’une **ZAC**, le secteur du **Fort** mêle habitat collectif et pavillons autour d’un centre commercial, avec des équipements comme la piscine. Ici, les deux espèces se rencontrent : la germanique dans les cuisines d’appartement et les commerces alimentaires, l’orientale dans les sous-sols des maisons. Le diagnostic décide du traitement : gel dans la cuisine pour l’une, traitement du bas de la maison pour l’autre.',
        photo: photoVille('sucy-en-brie', 'fort-de-sucy.jpg', 'Le portail en pierre daté de 1879 du fort de Sucy, sous un talus herbeux et du lierre', 'Le portail du **fort de Sucy** : dans le quartier du Fort, appartements et pavillons se côtoient, et les deux espèces de **blattes** aussi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Sucy_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier votre cafard à Sucy-en-Brie : 4 photos avant de choisir le traitement',
    intro: 'Dans une ville où une maison voisine avec un immeuble, deux blattes très différentes se partagent le terrain. Celle de la cuisine d’un appartement de la Cité-Verte n’a presque rien à voir avec celle de la cave d’un pavillon du Grand-Val. Regardez ces photos, ou envoyez-nous la vôtre par WhatsApp.',
    items: [
      {
        nom: 'La blatte germanique, l’espèce des cuisines',
        texte: 'Longue de **13 à 16 mm**, brun clair, elle se reconnaît aux **deux bandes foncées** qui courent derrière sa tête. Elle reste à l’intérieur, au chaud, près de l’eau : sous l’évier, derrière le four, dans le moteur du lave-vaisselle. On la trouve surtout dans les appartements et les commerces alimentaires de Sucy, et elle se traite en priorité au **gel appât**.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : petite, claire, deux bandes sombres, toujours près de la cuisine.' },
      },
      {
        nom: 'La blatte orientale, l’espèce des sous-sols',
        texte: 'Elle atteint **18 à 29 mm**, d’un brun presque noir et brillant, avance lentement et **ne vole pas**. Ses lieux de vie : les **caves**, les égouts, les canalisations. Elle entre dans la maison par un siphon desséché, une bonde de garage ou un passage de tuyau. Dans les pavillons du Grand-Val, du bourg ou du bas de la ville, c’est la première espèce à envisager quand l’insecte est gros et noir.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes sombres et jeunes brun-rouge : l’espèce des caves de Sucy.' },
      },
      {
        nom: 'La capsule d’œufs',
        texte: 'La germanique fabrique une oothèque d’**environ 6 mm**, garnie d’une trentaine d’œufs, qu’elle garde accrochée à son abdomen presque jusqu’à l’éclosion (université de Californie). L’orientale, elle, abandonne la sienne, avec **12 à 18 œufs**, près d’une source de nourriture. Trouver une de ces capsules dans un placard ou un coin de cave montre que l’insecte se reproduit chez vous.',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle de **blatte germanique** portant son **oothèque** : une trentaine d’œufs à l’abri.' },
      },
      {
        nom: 'Les jeunes, sans ailes',
        texte: 'À la sortie de l’oothèque, les jeunes mesurent **3 mm environ**, sont **foncés** et n’ont pas d’ailes. Leur petite taille prête à confusion avec d’autres insectes ([les sosies du cafard](/blog/insectes-qui-ressemblent-aux-cafards)). Des jeunes de différentes tailles signalent une colonie bien installée : c’est le moment de faire intervenir un professionnel.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : sombres, sans ailes, à peine quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Sucy-en-Brie en pratique : bas de ville humide, maisons chauffées et gare RER',
    paras: [
      'La partie basse de Sucy, au pied du coteau, correspond à d’**anciennes zones marécageuses** aujourd’hui asséchées. Ce relief a longtemps causé des inondations par fortes pluies, au point qu’un **bassin de rétention** a été construit près de la gare de Sucy-Bonneuil (Wikipédia). Les caves de ce secteur restent sensibles à l’humidité : un milieu qui convient à la blatte orientale. Après un épisode pluvieux, vérifiez les siphons de sol et les regards de cave : des blattes qui envahissent soudain un sous-sol après un orage justifient une intervention en urgence.',
      'À l’inverse, la blatte germanique a besoin de chaleur. L’université Rutgers montre que ses jeunes ne parviennent plus à l’âge adulte **sous 15 °C** : c’est pourquoi elle se cantonne aux cuisines et aux salles de bains chauffées, et non au garage ou à l’abri de jardin. Dans une maison chauffée tout l’hiver, elle se reproduit sans pause. Ne comptez pas sur le froid de janvier pour régler le problème à votre place.',
      'D’après Wikipédia, **65,7 %** des habitants de Sucy sont propriétaires de leur logement. Conséquence pratique : dans un pavillon, c’est le propriétaire occupant qui décide et règle le traitement, et qui peut agir tout de suite sur la cause (siphon, fuite, passage de tuyau). Dans les résidences, la décision se partage avec le bailleur ou le syndic, surtout si les caves et les locaux à déchets sont touchés.',
      'Enfin, la gare **Sucy-Bonneuil** du **RER A**, cœur du réseau de bus et terminus de la ligne 393 vers Thiais, fait du « centre gare » un quartier commerçant animé. Les commerces alimentaires y reçoivent des livraisons chaque jour, et les blattes voyagent très bien dans les cartons et les cagettes. Le contrôle des marchandises à l’arrivée reste la meilleure protection pour un commerçant.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Sucy-en-Brie (94370) : les quatre temps de notre passage',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Une image suffit : l’insecte lui-même, les petites traces noires qu’il laisse ou une oothèque. Nous répondons avec le nom de l’espèce, **germanique** ou **orientale**, et le montant : **dès 120 € TTC** pour un T1 ou un T2, sur devis gratuit pour une maison ou une boutique ([nos prix](/tarifs/cafards)).' },
      { t: 'L’inspection de la maison ou de l’appartement', x: 'En pavillon, le technicien commence par le bas : **cave**, chaufferie, buanderie, siphons de sol, puis cuisine et salle de bains. En appartement, il suit les arrivées d’eau, les plinthes, les charnières de placards et l’arrière de l’électroménager, à la lampe et au miroir.' },
      { t: 'Le traitement ciblé', x: 'Pour la germanique : **gel appât** professionnel posé en points sur les trajets, complété si besoin par une pulvérisation localisée d’insecticide professionnel faite par un technicien **Certibiocide**. Pour l’orientale : traitement du sous-sol, des regards et des pièces d’eau. La **vapeur sèche** complète le travail dans les joints, sans produit.' },
      { t: 'Le contrôle et les documents', x: 'Les œufs déjà pondus peuvent éclore après le passage : nous revenons contrôler selon ce que prévoit le devis et complétons si nécessaire. Vous recevez une **attestation** et bénéficiez d’une **garantie d’un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Sucy-en-Brie (94370) : cinq exemples types',
    cas: [
      { t: 'Le cafard noir dans la cave d’un pavillon', x: 'Au Grand-Val, dans le bourg ou en bas du coteau, un insecte sombre de 2 à 3 cm qui se promène au sous-sol a tout de la **blatte orientale**, ce qu’une photo permet de confirmer. Nous traitons la cave et les pièces d’eau, bouchons ou signalons les passages, et vous expliquons comment garder les siphons en eau ([le cafard noir à la maison](/blog/cafard-noir-maison)).' },
      { t: 'La cuisine d’un appartement près du Rond d’or', x: 'Petits cafards bruns le soir autour de l’évier, un peu plus chaque semaine : une colonie de germaniques s’est installée, parfois venue du logement voisin. Gel, colmatage des passages de tuyaux, conseils de rangement, et un constat pour le bailleur si l’immeuble est concerné.' },
      { t: 'Le commerce de bouche du centre ou du centre gare', x: 'Boulangerie, traiteur, restaurant : chaleur des fours, eau de la plonge, livraisons quotidiennes. Nous traitons hors des heures d’ouverture, tenons un registre et remettons une attestation utile lors d’un contrôle d’hygiène ([plan de lutte contre les nuisibles](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Les blattes dans la salle de bains', x: 'Dans une maison ancienne, des cafards qui apparaissent près de la baignoire ou du lavabo ont pu monter par une évacuation mal étanche ou un siphon peu utilisé. Nous traitons la pièce et contrôlons les joints autour des tuyaux ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'Les remèdes maison qui n’ont pas suffi', x: 'Bicarbonate, acide borique, pièges du commerce : ces solutions ralentissent parfois un début d’infestation, mais n’atteignent pas les œufs protégés dans leur capsule. Quand les cafards reviennent après des semaines d’essais, il est temps d’agir sur les cachettes ([ce que valent les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Sucy-en-Brie : qui prend en charge le traitement ?',
    paras: [
      'Si vous habitez la maison dont vous êtes propriétaire, la question est vite réglée : le traitement est à votre charge, comme l’entretien des canalisations privatives par lesquelles la blatte orientale peut remonter. Pour une maison mitoyenne, prévenir le voisin évite de voir les insectes revenir par la cave commune ou le mur partagé.',
      'Côté location, l’article 6 de la loi du 6 juillet 1989 interdit de louer un logement envahi par une **espèce nuisible ou un parasite**. Des blattes repérées à l’entrée dans les lieux, ou très peu de temps après, sont donc en principe l’affaire du bailleur : écrivez-lui en joignant des photos datées. Une fois le bail bien entamé, si l’infestation reste cantonnée à votre logement, la dépense vous revient en général.',
      'Dans les résidences, si plusieurs logements sont touchés ou si les caves, les gaines et les locaux à déchets sont infestés, c’est au **bailleur** ou au **syndic** d’organiser un traitement d’ensemble. Selon service-public.fr, la désinsectisation des parties communes fait partie des **charges récupérables** auprès des locataires. Notre attestation (espèce, pièces traitées, points d’entrée) appuie votre demande ([qui paie quoi en location](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement anti-cafards à Sucy-en-Brie ?', a: 'Un petit appartement (T1 ou T2) se traite à partir de **120 € TTC**. Pour un pavillon avec cave, une grande surface habitable ou une boutique, nous chiffrons gratuitement sur photo ou au téléphone, et vous recevez ce prix avant de fixer le rendez-vous ([détail des tarifs](/tarifs/cafards)).' },
    { q: 'J’ai un pavillon au Grand-Val : pourquoi les cafards sortent-ils du sous-sol ?', a: 'Dans la vallée du Morbras, un sous-sol proche de l’eau peut rester frais et humide, ce que recherche la **blatte orientale**. Elle remonte par un siphon de sol qui a séché, une bonde de garage ou un joint défait autour d’une canalisation. Remplissez les siphons chaque semaine et faites traiter le sous-sol et les pièces d’eau.' },
    { q: 'Mon logement est dans le bas de la ville, près de la gare : la cave humide attire-t-elle les cafards ?', a: 'Oui, c’est un facteur. Le bas de Sucy est bâti sur d’anciennes zones marécageuses, et les caves y restent sensibles à l’humidité, surtout après de fortes pluies. Aérez la cave, ne stockez pas de cartons au sol et vérifiez les regards : la blatte orientale apprécie ces conditions.' },
    { q: 'J’habite à la Fosse-Rouge ou à la Cité-Verte : faut-il prévenir le bailleur ?', a: 'Oui, surtout si vos voisins voient aussi des cafards. Dans un immeuble, la blatte germanique passe d’une cuisine à l’autre par les colonnes et les gaines : traiter un seul appartement ne suffit pas toujours. Écrivez au bailleur avec photos et dates, et faites traiter votre logement en colmatant les passages.' },
    { q: 'Les Bruyères sont dans la forêt : les cafards viennent-ils des bois ?', a: 'Non. Les blattes des maisons ne vivent pas en forêt : la germanique reste à l’intérieur des bâtiments chauffés, l’orientale dans les caves et les réseaux d’évacuation. Aux Bruyères comme ailleurs, elles arrivent avec des cartons, des meubles ou des appareils récupérés, ou remontent par les canalisations.' },
    { q: 'J’ai une maison ancienne dans le bourg, près de l’église Saint-Martin : par où entrent-ils ?', a: 'Par les caves, les regards et les évacuations anciennes, et parfois par les interstices des murs de pierre au niveau des plinthes. Le technicien commence par le sous-sol, suit le chemin de l’eau jusqu’à la cuisine et la salle de bains, puis traite les zones de passage.' },
    { q: 'Traitez-vous les commerces du centre-ville et du centre gare ?', a: 'Oui, du fournil à la salle de restaurant en passant par l’épicerie fine. Nous venons quand la boutique est fermée, laissons un plan des points traités et un registre, et remettons l’attestation qu’un contrôleur sanitaire peut exiger. Pour tout exploitant alimentaire, le droit européen rend ces mesures obligatoires.' },
    { q: 'Dans le quartier du Fort, je vois des cafards dans mon appartement et mon voisin en maison aussi : est-ce la même espèce ?', a: 'Pas forcément. Dans un appartement, on trouve surtout la blatte germanique, petite et claire ; dans une maison avec sous-sol, plutôt la blatte orientale, grosse et sombre. Envoyez chacun une photo : les deux espèces ne se traitent pas de la même façon.' },
    { q: 'Un cafard de près de 3 cm, noir, qui ne s’envole pas : de quoi s’agit-il ?', a: 'Selon toute vraisemblance, d’une **blatte orientale**, qui mesure 18 à 29 mm et ne vole pas. Elle sort surtout la nuit, des caves et des canalisations. La petite blatte claire des cuisines, elle, ne dépasse pas 16 mm ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Pouvez-vous venir rapidement à Sucy, même un samedi soir ?', a: 'Oui. Nous travaillons 7 jours sur 7, soirées et week-ends compris, au même tarif. En cas d’**urgence**, une photo sur WhatsApp nous permet d’identifier l’espèce et de vous proposer le premier créneau disponible. Pour un commerce, nous venons avant l’ouverture ou après la fermeture.' },
    { q: 'Faut-il quitter la maison pendant le traitement ?', a: 'Avec le gel seul, non : les points sont placés hors de portée. Après une pulvérisation, il faut en général sortir quelques heures et aérer avant de revenir, particulièrement avec un bébé, une femme enceinte ou des animaux. Le technicien vous indique le délai exact pour le produit employé.' },
    { q: 'Quand les cafards auront-ils disparu ?', a: 'Comptez une semaine au moins avant une diminution nette avec un gel, d’après l’université de Californie, et plusieurs semaines pour en voir la fin. Il est normal d’apercevoir encore quelques blattes au début : elles viennent manger l’appât. Le contrôle prévu au devis sert à traiter les naissances tardives.' },
    { q: 'J’ai utilisé un fumigène la semaine dernière : est-ce un problème ?', a: 'Cela peut compliquer les choses. Le fumigène chasse les blattes vers les recoins et les murs, et laisse un dépôt qui rend le gel moins attirant. Prévenez le technicien : il adaptera les zones de traitement ([pourquoi éviter le fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'J’ai trouvé une petite capsule brune à la cave : faut-il s’inquiéter ?', a: 'C’est probablement une oothèque, l’étui des œufs. Celle de la blatte orientale contient 12 à 18 œufs ; la femelle la dépose près d’une source de nourriture, par exemple dans un recoin humide. Jetez-la dans un sac fermé et prenez-la en photo : elle confirme qu’il faut traiter le sous-sol ([les oothèques en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre)).' },
    { q: 'Les cafards sont-ils un risque pour la santé de ma famille ?', a: 'Ils font la navette entre poubelles, égouts et plans de travail, et laissent derrière eux des souillures. Leurs crottes et les restes de leurs mues contiennent des **allergènes** susceptibles d’aggraver un asthme, chez l’enfant en particulier. Raison de plus pour ne pas laisser la colonie grossir.' },
    { q: 'Existe-t-il une solution sans insecticide ?', a: 'Pour les recoins accessibles, oui : la **vapeur sèche** détruit blattes et capsules dans les joints, derrière la cuisinière et autour des machines. Elle ne suffit pas toujours contre une infestation logée dans les murs ou un sous-sol étendu : nous vous dirons honnêtement s’il faut compléter par du gel.' },
    { q: 'Comment préparer la maison avant votre visite ?', a: 'Dégagez le dessous de l’évier et l’accès au sous-sol, rangez la nourriture dans des boîtes fermées, libérez l’espace autour du réfrigérateur et de la cuisinière pour que le technicien puisse les écarter du mur. Évitez de nettoyer les plinthes à grande eau et de pulvériser un produit dans les jours qui précèdent.' },
    { q: 'Quelle garantie offrez-vous après le traitement ?', a: 'Une **garantie d’un an** sur les pièces traitées. En cas de réapparition, nous revenons, recherchons l’origine et traitons de nouveau, à condition que nos conseils aient été suivis et que vous nous préveniez sans tarder.' },
    { q: 'Intervenez-vous autour de Sucy-en-Brie ?', a: 'Oui, dans les communes limitrophes : [Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne), [Boissy-Saint-Léger](/cafards/boissy-saint-leger), [Ormesson-sur-Marne](/cafards/ormesson-sur-marne), [Noiseau](/cafards/noiseau), [Chennevières-sur-Marne](/cafards/chennevieres-sur-marne) et [Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses), de l’autre côté de la Marne, ainsi que dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment demander un devis pour des cafards à Sucy-en-Brie ?', a: 'Écrivez-nous sur WhatsApp avec une photo, ou composez le **07 68 07 72 19**. Vous obtenez le nom de l’insecte, notre avis sur l’ampleur de l’infestation et un tarif ferme, offert et sans obligation, avant toute visite.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    WIKI_SUCY,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Sucy-en-Brie (94370) : 7 points à connaître',
      points: [
        '**Tarif transparent** : 120 € TTC minimum pour un T1 ou un T2, un devis offert pour les maisons, les grands appartements et les commerces ([nos tarifs](/tarifs/cafards)).',
        '**Deux blattes, deux méthodes** : l’orientale dans les sous-sols des pavillons, la germanique dans les cuisines des appartements et des commerces.',
        '**Le sous-sol compte** : à Sucy, plus d’un logement sur deux est une maison ; s’il y a une cave, une chaufferie ou un garage, nous les inspectons aussi.',
        '**Gel appât** pour la germanique, **traitement du bas de la maison** pour l’orientale, **vapeur sèche** quand on veut éviter tout produit.',
        '**Garantie d’un an** et attestation pour un bailleur, un syndic ou un contrôle d’hygiène.',
        '**En résidence**, caves et locaux à déchets relèvent du bailleur ou du syndic.',
        '**7 jours sur 7**, soirs et week-ends, depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Longueur des deux espèces, nombre d’œufs, délai d’action du gel, seuil de température : les chiffres de cette page proviennent de sources publiques (universités, Wikipédia, textes officiels). Pour mieux connaître l’ennemi, lisez le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) et notre dossier [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Les photos de cuisines prises après nos interventions figurent plus bas. Pour mettre un nom sur un petit insecte aperçu près de l’évier, consultez [bébé cafard : comment le reconnaître](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Gel, vapeur ou pulvérisation : comment nous traitons les cafards à Sucy-en-Brie',
      intro: 'Une cave du Grand-Val, la cuisine d’un appartement près du Rond d’or et la réserve d’une boulangerie du bourg ne se traitent pas de la même manière. Le choix dépend d’abord de l’espèce, ensuite de l’endroit.',
      items: [
        { t: 'Le gel appât, pour la germanique', x: 'Placé en petits points sur les passages des blattes, il est consommé puis rapporté dans les cachettes, où il agit aussi sur les autres insectes. L’université de Californie le juge plus efficace que les pulvérisations ([quand le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'Le traitement du sous-sol, pour l’orientale', x: 'Cave, chaufferie, regards, siphons de sol et passages de canalisations sont traités en priorité, car c’est de là que monte la blatte orientale. Les pièces d’eau de la maison suivent.' },
        { t: 'La pulvérisation localisée', x: 'Sur une infestation installée, un technicien **Certibiocide** applique un insecticide professionnel à effet rémanent dans les fentes, derrière les meubles et le long des gaines, loin des surfaces alimentaires.' },
        { t: 'La vapeur sèche', x: 'Une vapeur très chaude et peu humide élimine insectes et capsules dans les joints et derrière les appareils, sans produit chimique. Elle est appréciée près des aliments et dans les foyers qui veulent limiter les insecticides.' },
        { t: 'Le colmatage', x: 'Passages de tuyaux, trous de gaines, bas de portes de cave : ce sont les entrées des blattes. Nous les repérons pendant la visite et vous expliquons comment les fermer durablement.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons d’appeler notre société de désinsectisation à Sucy-en-Brie',
      items: [
        { t: 'Un devis avant le déplacement', x: 'Dès 120 € TTC pour un T1 ou un T2, sur devis gratuit au-delà, à partir d’une simple photo. Aucune surprise le jour du passage.' },
        { t: 'L’espèce identifiée', x: 'Orientale ou germanique : nous le savons avant de traiter, ce qui évite de mettre du gel dans la cuisine quand le problème est à la cave.' },
        { t: 'Un technicien qui fouille', x: 'Lampe, miroir et démontage des caches : nous trouvons les nids derrière les appareils et dans les sous-sols, là où les bombes ne vont pas.' },
        { t: 'Des produits professionnels autorisés', x: 'Techniciens **Certibiocide**, produits autorisés en France, toujours placés hors de portée des enfants et des animaux.' },
        { t: 'Une attestation précise', x: 'Espèce, pièces traitées, points d’entrée : un document utile pour un propriétaire, un syndic ou un contrôle sanitaire.' },
        { t: 'Une équipe du Val-de-Marne', x: 'Depuis Saint-Maurice, nous connaissons Sucy, du bourg au Grand-Val et des Bruyères au Fort, et revenons sans difficulté pour le contrôle.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Sucy-en-Brie : les gestes utiles',
      faire: [
        'Garder **sucre, farine, biscuits et croquettes** dans des boîtes hermétiques.',
        'Ne rien laisser traîner dans l’**évier** la nuit et essuyer le plan de travail.',
        'Remplir d’eau les **siphons de sol** de la cave, du garage et de la buanderie.',
        'Monter la **poubelle** de la cuisine fermée et la sortir chaque soir.',
        'Faire une **photo** d’un cafard ou d’une capsule pour nous l’envoyer.',
      ],
      eviter: [
        'Vider une **bombe insecticide** dans les placards ou à la cave.',
        'Lessiver les plinthes et les étagères **juste avant** notre passage.',
        'Entasser des **cartons** au sous-sol ou dans le garage.',
        'Déplacer un **appareil** infesté vers une autre pièce.',
        'Attendre que **l’hiver** les fasse partir : la maison chauffée les protège.',
      ],
      note: 'Pour comprendre comment une colonie s’installe : [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Sucy-en-Brie, le prix dépend du type de logement (appartement ou maison avec sous-sol), du nombre de pièces concernées, de l’espèce et du niveau d’infestation. Il vous est communiqué sur photo ou par téléphone, avant notre venue.',
    garantie: {
      titre: 'Des cafards reviennent à Sucy-en-Brie ? Ce que prévoit notre garantie',
      paras: [
        'Avant de retraiter, nous cherchons pourquoi les blattes sont revenues. À Sucy, nous vérifions quatre pistes : un siphon de cave redevenu sec, une cave voisine non traitée dans une maison mitoyenne, un appartement voisin infesté en résidence, ou des œufs éclos après le passage.',
        'Pendant **un an**, toute réapparition dans les pièces traitées nous fait revenir pour constater et traiter. Si l’origine est dans les parties communes d’une résidence ou chez un voisin, notre constat écrit vous aide à obtenir un traitement coordonné auprès du **bailleur** ou du **syndic**.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et résidences de Sucy-en-Brie : un suivi anti-cafards',
      intro: 'Du bourg au centre gare et au Fort, les commerces alimentaires de Sucy doivent, selon le règlement européen sur l’hygiène des denrées alimentaires, disposer de procédures de lutte contre les nuisibles.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Cuisine, plonge, chambres froides : traitement hors service, plan de lutte, registre des passages et attestation pour les contrôles.' },
        { t: 'Boulangeries et épiceries', x: 'Fournils, réserves et zones de livraison : inspection des marchandises, gel dans les zones chaudes, suivi régulier.' },
        { t: 'Bailleurs et syndics', x: 'Résidences de la Fosse-Rouge, de la Cité-Verte ou du Fort : traitement par immeuble, caves et locaux à déchets compris, compte rendu par logement.' },
        { t: 'Activités de la Plaine', x: 'Entreprises des zones d’activités : contrôle des réceptions, des locaux sociaux et des espaces de restauration, avec visites programmées.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : éviter le retour des cafards à Sucy-en-Brie',
      items: [
        { t: 'Garder les siphons pleins', x: 'Une fois par semaine, faites couler l’eau dans les siphons de sol et les lavabos peu utilisés : un siphon sec est une porte ouverte pour la blatte orientale.' },
        { t: 'Assainir la cave', x: 'Aérez, surélevez ce qui est stocké, évitez cartons et vieux tissus posés au sol, surtout dans le bas de la ville.' },
        { t: 'Fermer les passages', x: 'Bouchez les trous autour des tuyaux et des gaines, posez une bavette sous la porte de cave.' },
        { t: 'Ranger la nourriture', x: 'Boîtes hermétiques, gamelles des animaux vidées le soir, miettes ramassées sous le grille-pain et les plaques.' },
        { t: 'Surveiller', x: 'Une plaque engluée au sous-sol et une sous l’évier signalent tout de suite un retour, avant qu’une colonie ne se reforme.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Sucy-en-Brie (94370) : notre société de désinsectisation se déplace vite',
      paras: [
        'Cafards qui envahissent la cuisine en plein jour, commerce à la veille d’une inspection, nuisibles dans une chambre de bébé : nous traitons ces **urgences** en priorité, tous les jours de la semaine.',
        'Photo par WhatsApp ou appel au **07 68 07 72 19** : vous repartez avec un tarif et une heure de rendez-vous. Notre **exterminateur de cafards** quitte Saint-Maurice avec gel, pulvérisateur et vapeur à bord, pour régler le problème dès sa première venue.',
      ],
    },
    mairieNote: 'À Sucy-en-Brie, une infestation dans les parties communes d’une résidence (caves, gaines, locaux à déchets) se signale d’abord par écrit au **bailleur** ou au **syndic**. Si la situation persiste et menace la salubrité de l’immeuble, la mairie, garante des règles d’hygiène dans la commune, peut être alertée.',
  },
}
export default fiche
