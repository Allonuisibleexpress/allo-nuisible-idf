// Cafards à Maisons-Alfort (94700), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94046) et dossier maquettes/outils/derat-blocs/dossiers/maisons-alfort.txt.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94046', 'Maisons-Alfort')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Pavillons de Charentonneau et des Planètes, immeubles anciens du centre, commerces d’Alfort autour de l’École vétérinaire, résidences de Liberté au bord de la voie ferrée : à Maisons-Alfort, entre Marne et RER D, les cafards changent d’adresse d’un quartier à l’autre. Notre équipe de Saint-Maurice, juste en face sur l’autre rive, les connaît bien.',
  societe: {
    titre: 'Société de désinsectisation à Maisons-Alfort (94700) : une ville en triangle, coupée par l’avenue du Général-Leclerc',
    paras: [
      'Maisons-Alfort, ce sont **56 799 habitants** sur **5,35 km²** (Insee), environ **10 600 habitants au km²**. La commune dessine un triangle sur la plaine basse formée par la Seine et la Marne : la **Marne** au nord, la voie ferrée du **RER D** à l’ouest, qui la sépare d’Alfortville, et Créteil au sud-est. L’ancienne RN 19, devenue **avenue du Général-Leclerc**, la coupe en deux. D’un côté, des rues de **pavillons** jusqu’aux berges ; de l’autre, la mairie, l’**École vétérinaire**, le fort de Charenton et les grands ensembles.',
      'Ce partage change la recherche des cafards. Dans les immeubles, nous pensons d’abord à la **blatte germanique** : un petit insecte brun clair qui ne quitte pas les cuisines et les salles de bains chauffées. Dans les maisons à sous-sol et les caves proches de la rivière, on rencontre davantage la **blatte orientale**, grosse et sombre, qui vit dans l’humidité des réseaux. Pour notre **société de désinsectisation**, savoir laquelle on a devant soi décide de tout le reste.',
      'Nous sommes installés à **Saint-Maurice**, sur la rive opposée de la Marne : Charentonneau et Alfort font partie de nos trajets habituels, y compris le soir et le week-end. À Maisons-Alfort, nous sommes déjà intervenus dans un logement très encombré, pour une dératisation que nous avons filmée ; nous y traitons aussi les rongeurs, les punaises et les souris : [dératisation à Maisons-Alfort](/deratisation/maisons-alfort), [punaises de lit à Maisons-Alfort](/punaises-de-lit/maisons-alfort), [souris à Maisons-Alfort](/souris/maisons-alfort), [nettoyage d’un logement Diogène à Maisons-Alfort](/nettoyage-diogene/maisons-alfort).',
    ],
  },
  chiffres: [
    { valeur: '10 600 hab/km²', texte: 'à Maisons-Alfort (56 799 habitants sur 5,35 km²) : immeubles du centre, résidences et pavillons serrés, où une colonie de blattes trouve vite un logement voisin à coloniser.', source: GEO },
    { valeur: 'Moins de 25 %', texte: 'de logements sociaux : selon Wikipédia, la commune n’atteint pas l’objectif de la loi SRU. Le parc privé pèse donc lourd : en copropriété, c’est le syndic qui organise le traitement des parties communes.', source: wiki('Maisons-Alfort', 'urbanisme, logement social') },
    { valeur: '12 à 18 œufs', texte: 'dans chaque oothèque de blatte orientale, que la femelle dépose près d’une source de nourriture. Une espèce des caves humides, comme celles du bâti proche de la Marne.', source: WIKI_ORIENTALE },
    { valeur: '7 jours', texte: 'au minimum avant qu’un gel appât fasse nettement baisser le nombre de cafards visibles, selon l’université de Californie. Le bilan se fait au bout de deux ou trois semaines.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Maisons-Alfort : ce que nous voyons dans chaque quartier',
    intro: 'La ville se répartit entre **Charentonneau**, **les Planètes**, **les Juilliottes**, **Hector-Berlioz**, **Liberté-Vert-de-Maisons**, **le centre** et **Alfort**. Des quais de la Marne aux résidences longeant le RER D, en passant par les rues commerçantes autour du métro 8, voici les points que nos techniciens examinent selon le secteur.',
    zones: [
      {
        nom: 'Le centre et le Vieux Maisons',
        texte: 'Dans le centre, autour de l’hôtel de ville, et dans le **Vieux Maisons**, ancien quartier industriel, on trouve des immeubles anciens, des **cours intérieures** et des **caves** parfois reliées entre elles. Dans ce bâti, un passage de tuyau mal refermé ou une cave commune suffisent à faire circuler les blattes d’un logement à l’autre. Nous contrôlons d’abord la cuisine et la salle de bains, puis le chemin des conduites vers la cave, d’où remontent parfois des blattes orientales.',
        photo: photoVille('maisons-alfort', 'hotel-de-ville.jpg', 'L’hôtel de ville de Maisons-Alfort, de style Louis XIII', 'L’**hôtel de ville**, au cœur du centre : dans les immeubles anciens qui l’entourent, caves et cours intérieures servent de relais aux cafards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Maisons-Alfort_(FR94)_-_2021-03-05_-_2.jpg'),
      },
      {
        nom: 'Alfort, l’École vétérinaire et le métro 8',
        texte: 'Autour de l’**École vétérinaire** et de sa station de métro, le quartier d’**Alfort** concentre commerces, restaurants, terminus de bus et établissements d’enseignement supérieur. Cuisines de restaurant, réserves d’épicerie, studios d’étudiants : la blatte germanique y trouve de quoi manger toute la journée. Pour un commerce, nous passons avant l’ouverture ou après la fermeture et laissons un registre de suivi.',
        photo: photoVille('maisons-alfort', 'ecole-veterinaire.jpg', 'La cour du bâtiment Blin de l’École vétérinaire d’Alfort', 'L’**École vétérinaire**, cœur du quartier d’Alfort : autour, restaurants et commerces de bouche demandent un suivi régulier contre les blattes.', 'Thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecole_v%C3%A9t%C3%A9rinaire_de_Maisons-Alfort_b%C3%A2timent_Blin.JPG'),
      },
      {
        nom: 'Charentonneau, les Planètes et l’île sur la Marne',
        texte: 'Au nord-est, entre la Marne et Créteil, **Charentonneau** et **les Planètes** se sont bâtis sur d’anciens domaines lotis, face à l’**île de Charentonneau**. Le terrain est bas, la rivière toute proche, et nous vérifions dans chaque maison si le **sous-sol**, le garage ou la cave garde l’humidité. Un sous-sol humide est le milieu de la **blatte orientale**. Nous vérifions les siphons de buanderie, les regards et les traversées de mur, puis traitons le niveau inférieur avant les pièces de vie.',
        photo: photoVille('maisons-alfort', 'moulin-brule-ile-charentonneau.jpg', 'Le parc du Moulin Brûlé sur l’île de Charentonneau à Maisons-Alfort', 'Le **parc du Moulin Brûlé**, sur l’île de Charentonneau : au bord de la Marne, les sous-sols humides attirent plutôt la blatte orientale.', 'thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons-Alfort_France_Le_parc_du_Moulin_Br%C3%BBl%C3%A9_sur_l%27Ile_de_Charentonneau.jpg'),
      },
      {
        nom: 'Liberté-Vert-de-Maisons, le long du RER D',
        texte: 'À l’ouest, ce quartier d’anciens **maraîchers**, loti après la Première Guerre mondiale, longe la voie ferrée et la gare du **Vert de Maisons**. On y trouve des résidences et des tours, autour du parc Liberté et du parc créé en 2005 sur une ancienne imprimerie. Dans un immeuble collectif, une colonie de blattes germaniques peut passer d’une cuisine à l’autre par les gaines et les colonnes : nous traitons le logement et signalons au gestionnaire les appartements voisins à contrôler.',
        photo: photoVille('maisons-alfort', 'parc-liberte-allee.jpg', 'Un chemin de caillebotis en bois entre des pelouses au parc Liberté à Maisons-Alfort, avec des tours au fond', 'Le **parc Liberté** et ses tours : en immeuble collectif, les blattes circulent d’un logement à l’autre par les gaines techniques.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Libert%C3%A9_-_Maisons-Alfort_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Les rues pavillonnaires',
        texte: 'Une bonne partie de la ville, surtout à l’est de l’avenue du Général-Leclerc, est faite de **pavillons** mitoyens ou isolés, avec jardin. Dans une maison, les blattes ne viennent pas de l’étage du dessus : elles arrivent par le bas (cave, vide sanitaire, évacuation de la buanderie) ou avec des objets rapportés, comme un carton de cave, un meuble ou un appareil d’occasion. Nous partons de la pièce où se trouvent l’eau et la nourriture, puis remontons jusqu’à leur point d’entrée.',
        photo: photoVille('maisons-alfort', 'pavillons-avenue-gambetta.jpg', 'Des pavillons mitoyens à toits de tuiles et volets roulants avenue Gambetta à Maisons-Alfort', 'Des **pavillons** avenue Gambetta : dans une maison, les cafards montent plutôt du sous-sol que des voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_48_Avenue_Gambetta_-_Maisons-Alfort_(FR94)_-_2021-02-25_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Blatte germanique ou orientale à Maisons-Alfort ? 4 photos pour trancher',
    intro: 'Dans une résidence de Liberté, le petit cafard brun clair est le premier suspect ; dans le sous-sol d’une maison des Planètes, ce sera plutôt le gros cafard sombre. Avant de parler produit, comparez votre insecte à ces images, ou faites-nous suivre une photo par WhatsApp.',
    items: [
      {
        nom: 'La blatte germanique, l’insecte des cuisines',
        texte: 'Adulte, elle atteint **13 à 16 mm**. Sa couleur va du beige au brun clair, et l’on distingue sur son thorax **deux lignes noires** longitudinales. Elle ne survit qu’en intérieur chauffé : moteur du réfrigérateur, arrière du four, joint d’évier, boîtier de la box internet. C’est elle que nous cherchons en premier dans un appartement maisonnais ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** adulte : brun clair, deux lignes sombres sur le thorax.' },
      },
      {
        nom: 'La blatte orientale, l’habitante des sous-sols',
        texte: 'De **18 à 29 mm**, couleur acajou foncé à noir, l’aspect verni : c’est un cafard lourd, lent, incapable de voler. Elle vit dans les caves, les égouts et les conduites, et pond des oothèques de **12 à 18 œufs** près de ce qui se mange. On la voit surtout la nuit, au sol, dans les maisons et immeubles anciens proches de la Marne ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes très sombres et jeunes brun-rouge.' },
      },
      {
        nom: 'L’oothèque de la blatte germanique',
        texte: 'Ce petit étui brun, de **6 mm environ**, abrite une trentaine d’œufs. La femelle de blatte germanique le garde collé à son abdomen jusqu’à l’éclosion ou presque, ce qui le met à l’abri des produits. Si vous en trouvez dans un placard, un tiroir ou derrière une plinthe, la colonie se reproduit sur place et le traitement devra viser aussi les jeunes à venir.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** porte son **oothèque** jusqu’à l’éclosion.' },
      },
      {
        nom: 'Les bébés cafards',
        texte: 'Ils mesurent **3 mm environ** à la naissance, sont foncés et n’ont pas d’ailes. Plusieurs mues plus tard, ils deviennent adultes. Leur présence, surtout en tailles mélangées, prouve qu’au moins une femelle a pondu chez vous : il ne s’agit plus d’un insecte égaré venu de l’extérieur ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques**, sombres et sans ailes.' },
      },
    ],
  },
  local: {
    titre: 'Maisons-Alfort au quotidien : la Marne, les anciennes carrières et le RER D',
    paras: [
      'Maisons-Alfort est posée sur la **plaine de Créteil**, une étendue plate et basse façonnée par la Seine et la Marne. Le long de la rivière, de Charentonneau aux Planètes, le terrain est bas, et un sous-sol exposé aux inondations peut rester humide longtemps. Pour la blatte orientale, qui a besoin de fraîcheur et d’humidité, c’est un habitat parfait. Une cave encombrée de cartons et de vieux meubles lui sert de refuge, d’où elle remonte la nuit vers la buanderie ou la cuisine.',
      'Aux **Juilliottes**, d’anciennes **champignonnières** et carrières ont été comblées au début des années 1970 pour bâtir logements, bureaux et un petit centre commercial. Ces ensembles récents ont des **parkings souterrains**, des **gaines** techniques et des locaux à déchets communs. La blatte germanique profite de ces circuits fermés et chauffés pour passer d’un logement à l’autre ; un traitement à l’échelle de la cage d’escalier y atteint des foyers qu’une intervention isolée laisserait en place.',
      'Côté transports, la ville est desservie par le **métro 8** (École Vétérinaire, Maisons-Alfort Stade, Les Juilliottes), par deux gares du **RER D** partagées avec Alfortville, et par des lignes de bus, l’École vétérinaire servant de terminus à plusieurs d’entre elles. La future **ligne 15** doit desservir le Vert de Maisons. Les blattes ne voyagent pas sur les gens, mais avec les colis, les marchandises des commerces et les cartons de déménagement.',
      'L’hiver ne règle rien. La blatte germanique cesse presque de se développer sous **15 °C** (université Rutgers, citée dans notre [guide du cycle de vie](/blog/cycle-de-vie-cafard)), mais un appartement chauffé ne descend jamais à cette température. Dans les maisons, la cave reste fraîche, et c’est justement là que la blatte orientale s’installe. Attendre le froid pour se débarrasser des cafards revient à leur laisser plusieurs mois de reproduction.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Maisons-Alfort (94700) : notre méthode en 4 temps',
    etapes: [
      { t: 'Le prix avant le déplacement', x: 'Vous nous adressez une photo de l’insecte, de ses déjections ou d’un étui d’œufs, et le nombre de pièces. Ces éléments suffisent pour nommer l’espèce, jauger l’infestation et chiffrer : **dès 120 € TTC** pour un T1 ou un T2, au-delà sur devis gratuit ([nos prix](/tarifs/cafards)).' },
      { t: 'Le repérage', x: 'Sur place, le technicien sort l’électroménager quand c’est possible, inspecte l’arrière des placards, les plinthes et les passages de canalisations à la lampe. En pavillon, il descend au sous-sol et ouvre les regards ; en immeuble, il contrôle la gaine et, si besoin, la cave ou le local poubelles.' },
      { t: 'L’application', x: 'Le **gel appât professionnel** est posé par petites touches sur les trajets repérés. Si la colonie est importante, un technicien **Certibiocide** pulvérise un **insecticide professionnel** à effet durable dans les fissures et les coffrages, loin des plans de travail. La **vapeur sèche** complète, sans produit, dans les joints et les recoins.' },
      { t: 'Le contrôle', x: 'Des œufs à l’abri dans une oothèque peuvent éclore après notre passage : un contrôle et, si nécessaire, un complément de traitement sont prévus selon les termes du devis. **Garantie 1 an** sur les pièces traitées, et une attestation pour le syndic, le propriétaire ou un contrôle sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Maisons-Alfort (94700) : cinq situations types',
    cas: [
      { t: 'Le sous-sol d’un pavillon près de la Marne', x: 'De gros cafards noirs dans la buanderie ou le garage, surtout la nuit. C’est la **blatte orientale**, sortie des canalisations ou d’une cave humide. Nous traitons le sous-sol et les pièces d’eau, vérifions les siphons de sol et les regards, et vous indiquons les passages à reboucher.' },
      { t: 'La copropriété ancienne du centre', x: 'Plusieurs copropriétaires signalent des blattes, chacun traite de son côté, le problème persiste. Le foyer peut alors se cacher dans une **colonne d’évacuation** ou une cave commune. Nous proposons au syndic un traitement coordonné des logements touchés et des parties communes, avec un compte rendu par appartement.' },
      { t: 'Le restaurant ou la boulangerie d’Alfort', x: 'Chaleur des fours, plonge, réserve de farine : un commerce de bouche attire la blatte germanique. Nous passons hors service, avec un plan de lutte, un cahier de suivi et un justificatif à présenter lors d’une inspection, comme le demande le règlement (CE) 852/2004 ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'La résidence aux gaines partagées', x: 'Dans une résidence des Juilliottes ou de Liberté, des blattes réapparaissent quelques semaines après un traitement. Nous vérifions si elles viennent d’un logement voisin, par la gaine ou le coffrage des tuyaux. Nous traitons, colmatons les passages et rédigeons un constat que vous transmettez au gestionnaire pour une action par colonne.' },
      { t: 'Le logement très encombré', x: 'Dans un logement où les objets s’accumulent, les blattes trouvent abri et nourriture partout, et aucun gel ne peut atteindre tous les recoins. Il faut d’abord dégager les pièces, avec discrétion et en lien avec la famille ou le bailleur, puis traiter. Nous proposons les deux à Maisons-Alfort ([nettoyage Diogène](/nettoyage-diogene/maisons-alfort)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Maisons-Alfort : propriétaire, locataire ou copropriété, qui prend en charge ?',
    paras: [
      'Pour un logement loué, tout part de l’article 6 de la loi du 6 juillet 1989 : le propriétaire doit fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes présentes dès l’état des lieux d’entrée, ou découvertes dans les jours qui suivent, sont donc en principe à sa charge. Prévenez-le par écrit, photos datées à l’appui.',
      'À Maisons-Alfort, où la part de logements sociaux reste sous les 25 % selon Wikipédia, le parc privé et les **copropriétés** pèsent lourd. Quand l’infestation dépasse un appartement et touche les caves, les gaines ou le local à déchets, c’est au **syndic** de mandater une entreprise pour l’ensemble de l’immeuble ; chez un bailleur social, c’est à lui de le faire. Service-public.fr range la désinsectisation des parties communes parmi les **charges récupérables**, refacturables aux locataires.',
      'Pour un pavillon, la situation est plus simple : le propriétaire occupant paie son traitement, le propriétaire bailleur celui d’un logement loué infesté à l’entrée. Si les blattes viennent manifestement d’une maison mitoyenne, parlez-en au voisin : traiter les deux maisons en même temps évite les allers-retours de la colonie ([nuisibles et location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les cafards à Maisons-Alfort ?', a: 'Pour un T1 ou un T2, comptez **120 € TTC** au minimum. Un pavillon, un grand appartement ou un commerce font l’objet d’un devis gratuit, établi sur photo ou par téléphone avant que nous venions ([tarifs détaillés](/tarifs/cafards)).' },
    { q: 'Pouvez-vous intervenir en urgence à Maisons-Alfort le week-end ?', a: 'Oui. Samedi, dimanche ou en soirée, le tarif ne change pas, et il suffit de franchir la Marne depuis Saint-Maurice pour être chez vous. Les restaurateurs peuvent choisir un créneau avant le coup de feu ou après le dernier client.' },
    { q: 'Ma maison à Charentonneau a de gros cafards noirs au sous-sol : que faire ?', a: 'C’est très probablement la **blatte orientale**, qui affectionne les sous-sols humides du bord de Marne. Remplissez d’eau les siphons de sol et de buanderie, fermez les regards, retirez les cartons stockés au sol, puis faites traiter le sous-sol et les pièces d’eau ensemble.' },
    { q: 'Les caves inondables du bord de Marne favorisent-elles les cafards ?', a: 'Elles favorisent surtout la blatte orientale, qui a besoin d’humidité et de fraîcheur. Quand la cave est très humide, ces cafards peuvent remonter vers les pièces du rez-de-chaussée. Une cave rangée, ventilée et dont les canalisations sont bien jointoyées leur offre bien moins d’abris.' },
    { q: 'J’habite une copropriété ancienne du centre : qui doit organiser le traitement ?', a: 'Votre propre logement, c’est vous ou votre propriétaire. Si plusieurs appartements sont touchés ou si les caves et la colonne d’évacuation sont infestées, c’est au **syndic** de faire traiter les parties communes. Écrivez-lui avec photos, et proposez que les logements concernés soient traités le même jour.' },
    { q: 'Je loue un studio près de l’École vétérinaire : est-ce compliqué à traiter ?', a: 'Non : une petite surface s’inspecte vite, et avec le gel seul vous n’avez pas à quitter les lieux. Pensez simplement à dégager l’évier, le réfrigérateur et la plaque. Si les blattes étaient déjà là à votre arrivée, signalez-le au propriétaire par écrit : c’est en principe à lui de payer.' },
    { q: 'Traitez-vous les commerces et restaurants autour du métro École Vétérinaire ?', a: 'Oui : restaurants, boulangeries, épiceries, primeurs. Nous venons rideau baissé, avec un programme de passages, un cahier de suivi et un justificatif destiné aux inspecteurs : c’est ce qu’attend d’un commerce alimentaire le règlement (CE) 852/2004.' },
    { q: 'Ma résidence aux Juilliottes a des parkings souterrains : les cafards passent-ils par là ?', a: 'La blatte germanique reste plutôt dans les logements chauffés, mais elle circule par les **gaines**, les colonnes et les locaux à déchets communs. Le parking lui-même l’intéresse peu, sauf s’il abrite le local poubelles. Le traitement efficace vise les logements touchés et ces circuits communs.' },
    { q: 'J’habite près de la voie ferrée au Vert-de-Maisons : les talus amènent-ils des cafards ?', a: 'Pas la blatte germanique, qui ne vit pas dehors. Les talus et friches attirent surtout les rongeurs ; la blatte orientale, elle, peut circuler dans les regards et canalisations proches. Si vous voyez de petits cafards bruns en cuisine, cherchez plutôt du côté des logements voisins ou d’objets rapportés.' },
    { q: 'Un proche vit dans un logement très encombré infesté de cafards : que proposez-vous ?', a: 'Un traitement seul serait inutile tant que les objets s’entassent. Nous commençons par débarrasser et nettoyer, avec discrétion et l’accord de la personne ou de sa famille, puis nous traitons et contrôlons. Notre page [nettoyage Diogène à Maisons-Alfort](/nettoyage-diogene/maisons-alfort) détaille cette prise en charge.' },
    { q: 'Quand vais-je cesser de voir des cafards ?', a: 'Il faut **une semaine au moins** pour qu’un gel appât fasse reculer nettement les blattes, d’après l’université de Californie, et environ trois semaines pour juger le résultat final. Croiser encore quelques blattes après le passage est normal : elles sortent consommer le gel avant de mourir.' },
    { q: 'Faut-il laisser la maison libre pendant l’intervention ?', a: 'Pas avec le gel seul, qui est posé en petites quantités dans des endroits inaccessibles. En cas de pulvérisation, nous demandons de sortir quelques heures et d’aérer au retour, surtout avec un nourrisson, une femme enceinte ou un animal. La durée exacte dépend du produit, le technicien vous la donne.' },
    { q: 'J’ai déjà utilisé un fumigène : est-ce un problème ?', a: 'Dites-le au technicien. Les fumigènes et aérosols poussent les blattes dans les cloisons et chez les voisins, et leurs résidus rendent le gel moins attirant. Le traitement reste possible, mais il faut parfois nettoyer certaines zones avant de poser le gel ([ce qu’il faut savoir sur les fumigènes](/blog/fumigene-anti-cafard)).' },
    { q: 'Des cafards dans la chambre de mon enfant : pourquoi si loin de la cuisine ?', a: 'Une colonie à l’étroit dans la cuisine se disperse : elle peut suivre une gaine, un tuyau de chauffage ou un mur chaud. Repérez ce qui leur fournit eau ou chaleur à proximité, et bannissez biscuits et goûters de la chambre. Ce signe indique une infestation déjà avancée ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    { q: 'Le bicarbonate ou l’acide borique peuvent-ils suffire ?', a: 'Rarement. Ces remèdes agissent lentement, sur une partie des adultes, et pas du tout sur les œufs protégés par leur étui. Ils peuvent servir à surveiller un tout début, mais pas à éliminer une colonie installée derrière l’électroménager ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Les cafards transmettent-ils des maladies ?', a: 'Ils passent des égouts et des poubelles aux surfaces de cuisine et peuvent souiller les aliments. Les **allergènes** présents dans leurs crottes et leurs peaux de mue sont connus pour aggraver l’asthme, chez l’enfant notamment. Il vaut mieux traiter sans tarder dès qu’ils s’installent près de la nourriture.' },
    { q: 'Proposez-vous une solution sans insecticide ?', a: 'Oui : la **vapeur sèche** vient à bout des blattes et de leurs étuis d’œufs partout où le technicien peut l’envoyer, joints de carrelage, dessous d’évier, arrière de cuisinière. Elle ne suffit pas toujours quand la colonie vit dans une gaine ou un coffrage ; dans ce cas, nous vous expliquons pourquoi un gel ou un insecticide est utile.' },
    { q: 'Que couvre votre garantie à Maisons-Alfort ?', a: 'Elle dure **un an** sur les pièces traitées : en cas de retour des blattes, nous repassons. En contrepartie, gardez les aliments fermés, n’aspergez pas le gel d’insecticide et appelez-nous dès les premiers signes. Une attestation est remise après chaque passage.' },
    { q: 'Intervenez-vous dans les villes voisines de Maisons-Alfort ?', a: 'Oui, dans toutes les communes qui la bordent : [Alfortville](/cafards/alfortville), [Créteil](/cafards/creteil), [Charenton-le-Pont](/cafards/charenton-le-pont), [Saint-Maurice](/cafards/saint-maurice), [Joinville-le-Pont](/cafards/joinville-le-pont) et [Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses), et dans l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un chiffrage pour mes cafards à Maisons-Alfort ?', a: 'Composez le **07 68 07 72 19**, ou faites-nous parvenir par WhatsApp une image de la bête, de ses crottes ou d’un étui d’œufs, en précisant la surface. Vous recevez le nom de l’espèce, une estimation de l’ampleur et un prix écrit, sans frais ni engagement.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    wiki('Maisons-Alfort', 'localisation, quartiers, logement social, transports'),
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
      titre: 'Traitement des cafards à Maisons-Alfort (94700) : les 7 points clés',
      points: [
        '**Tarif maisonnais** : un T1 ou un T2 se traite dès 120 € TTC ; pavillon, grande surface ou boutique, sur devis offert ([tarifs](/tarifs/cafards)).',
        '**Deux espèces** : la blatte germanique en appartement, la blatte orientale dans les sous-sols et caves proches de la Marne.',
        '**Recherche du foyer** : électroménager, évier, gaines, colonnes, caves et regards.',
        '**Gel appât** en premier, **insecticide professionnel** si la colonie est importante, **vapeur sèche** pour traiter sans produit.',
        '**Garantie 1 an** et attestation pour le syndic, le propriétaire ou un contrôle sanitaire.',
        '**Copropriété** : caves, gaines et local à déchets relèvent du syndic.',
        '**Équipe juste en face**, à Saint-Maurice, disponible le soir et le week-end.',
      ],
    },
    barometre: 'Aucun chiffre de cette page n’est une estimation de notre part : tailles, pontes et délais renvoient à des universités ou à des textes publics. Nos méthodes sont décrites sur la page [cafards et blattes](/services/cafards-blattes), et la croissance d’une colonie dans le [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Nos clients nous envoient des photos de leur cuisine une fois traitée : vous les trouverez un peu plus bas. Pour reconnaître ce que vous avez aperçu : [bébé cafard, le reconnaître](/blog/bebe-cafard-reconnaitre) et [le petit cafard marron clair](/blog/petit-cafard-marron-clair).',
    methodes: {
      titre: 'Quel traitement des cafards choisir à Maisons-Alfort ? Gel, insecticide ou vapeur',
      intro: 'La cave d’un pavillon des Planètes, la cuisine d’un appartement du centre et le fournil d’une boulangerie ne se traitent pas de la même manière. Voici les outils dont dispose le technicien, et quand il les utilise.',
      items: [
        { t: 'Le gel appât professionnel', x: 'Il attire les blattes, qui le consomment puis meurent dans leur abri, où d’autres s’intoxiquent à leur tour. L’université de Californie le considère comme plus efficace que les pulvérisations. Ceux du commerce échouent quand ils sont mal placés ou mal dosés ([pourquoi le gel échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'L’insecticide en pulvérisation', x: 'Sur une colonie importante, un technicien **Certibiocide** traite fissures, plinthes, coffrages et arrière des meubles avec un produit professionnel à effet durable, à l’écart des surfaces alimentaires. Le gel est ensuite posé pour les insectes restants.' },
        { t: 'La vapeur sèche', x: 'Projetée à haute température avec très peu d’humidité, elle tue insectes adultes et étuis d’œufs au fond des rainures et derrière les appareils de cuisson. Aucun produit : c’est l’outil des plans de travail, des coins repas et des foyers qui préfèrent réduire les insecticides.' },
        { t: 'Le traitement du sous-sol', x: 'Pour la blatte orientale, la cuisine ne suffit pas : nous traitons la cave, le vide sanitaire ou la buanderie, contrôlons les siphons et les regards, et indiquons les traversées de mur à reboucher.' },
        { t: 'À proscrire', x: 'Bombes et fumigènes : ils déplacent les blattes dans les cloisons ou chez le voisin et rendent le gel moins appétent. Le problème semble disparaître quelques jours, puis revient ailleurs.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de faire appel à notre société de désinsectisation à Maisons-Alfort',
      items: [
        { t: 'Un prix fixé d’avance', x: 'Le montant est connu avant que nous prenions la route : 120 € TTC minimum pour un T1 ou un T2, chiffrage sur photo pour les surfaces plus grandes.' },
        { t: 'Le bon diagnostic', x: 'Nous distinguons la blatte des cuisines de celle des sous-sols, car elles ne se cachent pas au même endroit.' },
        { t: 'Une inspection sérieuse', x: 'Appareils déplacés, plinthes ouvertes, regards soulevés : nous cherchons la colonie avant de traiter.' },
        { t: 'Des produits encadrés', x: 'Nos intervenants sont certifiés **Certibiocide** ; leurs produits, autorisés en France, sont placés là où ni enfant ni animal ne peut les atteindre.' },
        { t: 'Un document pour vos démarches', x: 'Pièces traitées, points d’entrée, recommandations : l’attestation sert de preuve face au syndic, au bailleur ou à un inspecteur.' },
        { t: 'La proximité', x: 'De Saint-Maurice, il suffit de traverser la Marne : nous revenons sans difficulté pour un contrôle.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Maisons-Alfort : les gestes utiles',
      faire: [
        'Mettre **farine, lentilles, biscuits et nourriture du chien** en bocaux fermés.',
        'Ne laisser **aucune vaisselle ni miette** pour la nuit.',
        'Remplir d’eau les **siphons du sous-sol** et de la buanderie.',
        'Retirer les **cartons** posés au sol dans la cave ou le garage.',
        'Prendre une **photo** de l’insecte, de ses traces ou d’une oothèque.',
      ],
      eviter: [
        'Vaporiser un **insecticide** ou lancer un **fumigène** : la colonie s’éparpille.',
        'Lessiver plinthes et dessous d’évier **la veille** du passage.',
        'Jeter une femelle écrasée sans vérifier si elle portait une **oothèque**.',
        'Déplacer un **appareil infesté** dans une autre pièce.',
        'Croire que **l’hiver** va les éliminer : la maison est chauffée.',
      ],
      note: 'Pour comprendre pourquoi les cafards s’installent dans un logement : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Surface, pièces envahies, espèce en cause et, pour une maison, sous-sol à inclure : voilà ce qui fait varier le prix à Maisons-Alfort. Vous le recevez par écrit, sur photo ou après un appel, avant notre venue.',
    garantie: {
      titre: 'Retour des cafards à Maisons-Alfort ? Ce que prévoit notre garantie',
      paras: [
        'Si des blattes reviennent, nous en cherchons d’abord la raison. Dans une copropriété maisonnaise, nous pensons d’abord à un **appartement voisin** ou à une **colonne** non traités ; dans un pavillon, à un **siphon sec** ou un regard ouvert au sous-sol. Parfois, ce sont des oothèques écloses après le passage ou un insecticide pulvérisé sur le gel.',
        'La garantie court sur **douze mois** : des blattes à nouveau visibles dans une pièce traitée, et le technicien repasse vérifier puis reprendre le traitement. Lorsque la colonie loge chez un voisin ou dans les communs, il le consigne par écrit, ce qui pèse dans la discussion avec le **syndic** ou le bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et copropriétés de Maisons-Alfort : un suivi contre les cafards',
      intro: 'Pour les métiers de bouche, la lutte contre les nuisibles est une obligation : le règlement (CE) 852/2004 impose des procédures, que le professionnel doit pouvoir montrer.',
      items: [
        { t: 'Restaurants et brasseries', x: 'Plonge, fourneaux, groupes froids : passages hors service, plan de lutte écrit, registre et attestation.' },
        { t: 'Boulangeries et épiceries', x: 'Fournil, réserve, vitrines réfrigérées : cartons de livraison vérifiés, gel près des sources de chaleur, rythme ajusté à l’activité.' },
        { t: 'Syndics de copropriété', x: 'Traitement coordonné des logements touchés, des caves et des colonnes, avec un compte rendu par lot.' },
        { t: 'Établissements d’enseignement et résidences', x: 'Cuisines collectives, offices, studios : passages organisés pour ne laisser aucun logement infesté entre deux logements traités.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder Maisons-Alfort sans cafards chez vous',
      items: [
        { t: 'Assécher', x: 'Réparez les fuites, essuyez l’évier le soir, ventilez la cave et remplissez les siphons peu utilisés.' },
        { t: 'Fermer la nourriture', x: 'Boîtes hermétiques, gamelles rangées la nuit, plaques et grille-pain débarrassés des miettes.' },
        { t: 'Reboucher', x: 'Mastic autour des tuyaux, grilles sur les regards, joints sur les traversées de mur du sous-sol.' },
        { t: 'Désencombrer la cave', x: 'Cartons et vieux tissus au sol offrent abri et humidité : rangez sur étagères, à distance des murs.' },
        { t: 'Surveiller', x: 'Des pièges collants derrière le réfrigérateur, sous l’évier et au sous-sol signalent le moindre retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Maisons-Alfort (94700) : notre société de désinsectisation arrive vite',
      paras: [
        'Une cuisine de restaurant qui grouille avant une inspection, des cafards dans la chambre d’un nourrisson, un sous-sol envahi de gros cafards noirs : nous traitons ces **urgences** en priorité, tous les jours de la semaine.',
        'Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**, et vous connaissez le tarif comme l’heure de passage. Notre **exterminateur de cafards** traverse la Marne depuis Saint-Maurice avec tout le nécessaire dans son véhicule (gel, pulvérisateur, vapeur) : le traitement démarre dès ce premier passage.',
      ],
    },
    mairieNote: 'À Maisons-Alfort, quand les blattes occupent les communs d’un immeuble, le premier interlocuteur est le **syndic** ou le **bailleur**, à prévenir par écrit. Si rien ne bouge et que l’hygiène de l’immeuble ou d’un logement est en jeu, la mairie, chargée de la salubrité sur la commune, peut être saisie.',
  },
}

export default fiche
