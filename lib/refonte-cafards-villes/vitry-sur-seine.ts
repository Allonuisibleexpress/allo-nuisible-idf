import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94081', 'Vitry-sur-Seine')
const WIKI_VITRY = wiki('Vitry-sur-Seine', 'logement, quartiers, Seine, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Résidences bâties entre 1949 et 1974, cité-jardin du Moulin-Vert, maisons en meulière du Port-à-l’Anglais, commerces le long du tram T9 : à Vitry-sur-Seine, les cafards ne s’installent pas partout de la même façon. Nous identifions la blatte, trouvons son refuge, puis traitons au gel ou en pulvérisation ciblée.',
  societe: {
    titre: 'Société de désinsectisation à Vitry-sur-Seine (94400) : la ville la plus peuplée du Val-de-Marne',
    paras: [
      'Avec **93 963 habitants** sur **11,66 km²** (Insee), Vitry-sur-Seine est la commune la plus peuplée du Val-de-Marne, et la plus étendue d’après Wikipédia. Près de **60 % des logements** y ont été construits entre **1949 et 1974**, et l’habitat social représente **plus de 40 %** du parc. Pour un insecte qui passe toute sa vie à l’intérieur des bâtiments, comme la blatte germanique, ce bâti offre tout : des immeubles chauffés, des cuisines superposées, des **colonnes d’eau** et des **coffrages** qui traversent les étages.',
      'Mais Vitry n’est pas qu’une ville de grands ensembles. Le parc privé compte une forte part de **maisons individuelles** (plus de 30 %), du Port-à-l’Anglais au Moulin-Vert, et la commune est bordée par la **Seine** sur 3,8 km. Dans les sous-sols des pavillons anciens et près des réseaux qui descendent vers le fleuve, nous cherchons plutôt la **blatte orientale**, le gros cafard sombre. Notre **société de désinsectisation** commence donc toujours par identifier l’insecte : c’est l’espèce qui dicte le traitement.',
      'Nous partons de **Saint-Maurice**, à environ 5 km à vol d’oiseau, de l’autre côté de la Seine. Nous venons à Vitry 7 jours sur 7, en soirée comme le week-end, sans supplément. Dans la ville, nous traitons aussi les autres nuisibles du quotidien : [dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine), [punaises de lit à Vitry-sur-Seine](/punaises-de-lit/vitry-sur-seine), [souris à Vitry-sur-Seine](/souris/vitry-sur-seine), [puces à Vitry-sur-Seine](/puces/vitry-sur-seine) et [fourmis à Vitry-sur-Seine](/fourmis/vitry-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '93 963', texte: 'habitants à Vitry-sur-Seine sur 11,66 km², soit environ 8 060 au km² : la première ville du département par la population, et des milliers de cuisines où une colonie peut s’installer.', source: GEO },
    { valeur: '60 %', texte: 'des logements vitriots datent de 1949 à 1974, d’après Wikipédia. Dans ces immeubles, gaines techniques et colonnes d’eau relient les appartements : un foyer de blattes peut passer d’un étage à l’autre.', source: WIKI_VITRY },
    { valeur: '18 à 50', texte: 'œufs dans une seule oothèque de blatte germanique, une trentaine en moyenne. La femelle garde cette capsule sur elle presque jusqu’à l’éclosion : les œufs restent à l’abri de bien des produits.', source: UC_IPM },
    { valeur: '15 °C', texte: 'en dessous de cette température, le développement de la blatte germanique s’arrête presque (université Rutgers). Dans une résidence chauffée, elle se reproduit donc de janvier à décembre.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Vitry-sur-Seine : de la Seine au plateau, cinq secteurs, cinq façons de chercher',
    intro: 'Vitry compte **onze quartiers**, du Centre-ville au Moulin-Vert en passant par le Port-à-l’Anglais, Vitry Sud-Ardoines ou Coteau-Malassis. Nous les avons regroupés selon ce qui compte pour un cafard : le type de bâti, l’humidité et la nourriture disponible. Voici où nous regardons d’abord dans chacun.',
    zones: [
      {
        nom: 'Le Port-à-l’Anglais et les quais de Seine',
        texte: 'Entre le **pont suspendu** et le barrage éclusé, achevé en 1864, le quartier mêle maisons en **meulière**, petits collectifs et rues qui descendent vers le fleuve. Les sous-sols y prennent facilement l’humidité et sont raccordés à des réseaux anciens : c’est le terrain de la **blatte orientale**, qui remonte par un regard, un siphon de cave oublié ou une fissure autour d’une canalisation. Nous inspectons la cave, la chaufferie et les pièces d’eau du rez-de-chaussée avant de traiter.',
        photo: photoVille('vitry-sur-seine', 'pont-port-a-l-anglais.jpg', 'Pont suspendu du Port-à-l’Anglais sur la Seine, à Vitry-sur-Seine', 'Le **pont du Port-à-l’Anglais** : près du fleuve, caves et regards attirent la blatte orientale plus que la germanique.', 'Pline', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Suspension_bridge_near_Paris_P1050243.JPG'),
      },
      {
        nom: 'Les cités d’habitat social et les grands ensembles',
        texte: 'Plus de 40 % des logements de Vitry sont des HLM, et la ville compte quatre quartiers prioritaires qui rassemblent environ un quart des habitants. Dans ces immeubles, la blatte germanique suit les **tuyauteries** d’une cuisine à celle du dessus, se loge dans les **coffrages** de salle de bains et prospère dans les **locaux à ordures**. Un appartement traité seul au milieu d’une colonne infestée se réinfeste : nous le disons au locataire, et nous remettons un constat écrit à transmettre au **bailleur**.',
        photo: photoVille('vitry-sur-seine', 'habitations-bon-marche.jpg', 'Immeubles des habitations à bon marché Désiré-Granet, cité des Combattants, à Vitry-sur-Seine', 'Les **habitations à bon marché** de la cité des Combattants : dans l’habitat collectif ancien, les blattes empruntent les colonnes d’une cuisine à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_D%C3%A9sir%C3%A9_Granet_-_Vitry-sur-Seine_(FR94)_-_2021-03-11_-_3.jpg'),
      },
      {
        nom: 'Le centre-ville, la mairie et l’axe du tram T9',
        texte: 'Depuis avril 2021, le **tram T9** coupe la ville en suivant la départementale 5 et dessert la mairie ; autour, le **MAC VAL**, des commerces et les nouvelles résidences construites le long de cet axe. Boulangeries, snacks, épiceries et restaurants y concentrent chaleur, eau et denrées : exactement ce que cherche la blatte germanique. Pour ces professionnels, nous traitons en dehors des heures d’ouverture et laissons une **attestation** et un registre à présenter lors d’un contrôle.',
        photo: photoVille('vitry-sur-seine', 'mac-val.jpg', 'Le bâtiment du MAC VAL, musée d’art contemporain du Val-de-Marne, au centre de Vitry-sur-Seine', 'Le **MAC VAL**, au centre de Vitry : tout autour, commerces de bouche et restaurants gagnent à un suivi régulier contre les cafards.', 'Didier B (Sam67fr)', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Vitry_-_Musee_d%27art_contemporain_00.jpg'),
      },
      {
        nom: 'Le Moulin-Vert, le Plateau et les rues de pavillons',
        texte: 'Côté ouest, près de la nationale 7 et de la station Moulin Vert du tram T7, la **cité-jardin du Moulin-Vert** et les rues pavillonnaires du **Plateau** offrent un autre visage : maisons mitoyennes, caves, garages, buanderies au sous-sol. Les cafards peuvent y arriver avec un meuble, un carton de déménagement ou un appareil d’occasion, ou remonter des canalisations quand un siphon reste sec. Dans une maison, nous traitons la cuisine, mais aussi la chaufferie, la buanderie et les pièces peu utilisées.',
        photo: photoVille('vitry-sur-seine', 'cite-jardin-moulin-vert.jpg', 'Maisons jumelles à toits de tuiles et haie de lierre, rue des Jardins, dans la cité-jardin du Moulin-Vert à Vitry-sur-Seine', 'Maisons jumelles de la **cité-jardin du Moulin-Vert** : en pavillon, les cafards se cachent aussi au sous-sol, près de la chaudière et du lave-linge.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Jardins_Cit%C3%A9_Moulin_Vert_-_Vitry-sur-Seine_(FR94)_-_2021-03-12_-_1.jpg'),
      },
      {
        nom: 'Coteau-Malassis, le Fort et le nord de la ville',
        texte: 'Au nord, le quartier Coteau-Malassis et le secteur du Fort, en lisière du glacis du fort d’Ivry, mêlent résidences, équipements publics et le **parc du Coteau**, l’un des trois grands parcs vitriots. Le sous-sol y est fait de calcaire grossier, matériau longtemps extrait dans la commune, mais pour nous c’est surtout un secteur d’immeubles : la blatte germanique s’y traite cuisine par cuisine, avec une attention particulière aux **caves** et aux **locaux techniques** en pied de bâtiment.',
        photo: photoVille('vitry-sur-seine', 'parc-du-coteau.jpg', 'Un grand cèdre aux branches basses au-dessus des allées du parc du Coteau à Vitry-sur-Seine', 'Le **parc du Coteau**, au nord de Vitry : aux alentours, des résidences où la blatte germanique se traite logement par logement.', 'Mama citta 94', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Coteau,_c%C3%B4t%C3%A9_Est_(Vitry-sur-Seine).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards à Vitry-sur-Seine : les reconnaître en 4 photos avant le traitement',
    intro: 'Petit et clair, ou gros et presque noir ? La réponse change tout le plan de traitement. Dans un F3 d’une cité vitriote, la blatte germanique est la première suspecte ; dans la cave d’une maison en meulière du Port-à-l’Anglais, la blatte orientale devient plus probable. Comparez avec ces photos, ou envoyez la vôtre par WhatsApp.',
    items: [
      {
        nom: 'Blatte germanique : le petit cafard clair des cuisines',
        texte: 'Adulte, elle mesure **13 à 16 mm**, elle est brun clair et porte **deux bandes sombres** sur le bouclier situé derrière la tête. Elle ne quitte jamais l’intérieur des bâtiments : arrière du réfrigérateur, moteur du lave-vaisselle, charnières de placards, joints de la salle de bains. C’est celle que nous cherchons en premier dans les appartements de Vitry, et nous la combattons d’abord au **gel appât**.',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** adulte, l’espèce des appartements vitriots.' },
      },
      {
        nom: 'Blatte orientale : le gros cafard sombre des sous-sols',
        texte: '**18 à 29 mm**, brun très foncé à noire, l’aspect luisant ; elle se déplace lentement et ne vole pas. Elle préfère la fraîcheur humide des **caves**, des **égouts** et des canalisations, et entre par un siphon desséché ou un passage de tuyau mal rebouché. Elle dépose son oothèque, qui contient 12 à 18 œufs, près de la nourriture. À Vitry, on la croise notamment au rez-de-chaussée et dans les sous-sols des maisons anciennes.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, noires et luisantes : le cafard des caves et des sous-sols humides.' },
      },
      {
        nom: 'L’oothèque, ou capsule d’œufs',
        texte: 'Cette capsule brune en forme de petit haricot renferme les œufs. Chez la blatte germanique, elle fait **environ 6 mm**, contient en moyenne une trentaine d’œufs (de 18 à 50) et reste accrochée à la femelle presque jusqu’à l’éclosion, après une incubation d’environ un mois. Une oothèque vide dans un tiroir signifie que des jeunes sont déjà nés chez vous ([les oothèques en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle de **blatte germanique** et son **oothèque** : jusqu’à une cinquantaine d’œufs protégés dans la capsule.' },
      },
      {
        nom: 'Les jeunes blattes',
        texte: 'Les jeunes sortent de l’oothèque à **3 mm environ**, sombres et **dépourvus d’ailes** ; on les prend facilement pour des fourmis ou de petits coléoptères. Quand vous voyez à la fois de tout petits individus et des adultes, la colonie se renouvelle déjà. Pour vous aider à trier, lisez notre guide sur [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
        photo: { ...PH_JEUNES, legende: '**Jeunes blattes germaniques** : quelques millimètres, une teinte sombre et pas encore d’ailes.' },
      },
    ],
  },
  local: {
    titre: 'Vitry-sur-Seine en pratique : immeubles d’après-guerre, Seine et zones d’activités',
    paras: [
      'Le parc vitriot construit entre 1949 et 1974 a ses points faibles : **coffrages** autour des canalisations, plinthes décollées, passages de tuyaux jamais rebouchés derrière l’évier. La blatte germanique s’en sert comme de couloirs. Pendant la visite, nous les repérons un par un et vous indiquons lesquels colmater ; sans cela, les cafards du voisin continuent d’entrer. Le chauffage collectif n’arrange rien : sous 15 °C, cette espèce ne se développe presque plus (université Rutgers, voir notre [guide du cycle de vie](/blog/cycle-de-vie-cafard)), mais un immeuble chauffé ne connaît pas d’hiver.',
      'Côté **Vitry Sud-Ardoines**, autour de la gare RER C des Ardoines, entrepôts, ateliers et quais de livraison voient passer palettes et cartons. Les blattes voyagent dans les **emballages** et les marchandises, pas sur les personnes. Pour une entreprise ou un grossiste, contrôler les livraisons à la réception, ne pas stocker les cartons à même le sol et traiter les salles de pause et les cuisines du personnel réduit le risque qu’une colonie s’installe.',
      'Les **maisons individuelles** représentent près d’un logement sur cinq à Vitry (18,8 % d’après Wikipédia). Dans ces maisons, nous cherchons d’abord l’entrée par le bas : siphon de sol de la cave qui sèche, regard d’eaux usées mal fermé, recoin sous l’escalier où l’on entasse cartons et bouteilles. Faire couler un peu d’eau chaque semaine dans les évacuations peu utilisées coupe l’un des chemins favoris de la blatte orientale.',
      'Enfin, Vitry se transforme : logements neufs le long de la D5 et de l’axe qui relie le centre à la gare, future ligne 15 du métro avec la gare Mairie de Vitry-sur-Seine et l’aménagement de la gare des Ardoines. Un immeuble neuf ne protège de rien : les cafards arrivent avec les **meubles**, les cartons du déménagement et l’**électroménager** de seconde main. Avant de brancher un frigo ou un micro-ondes récupéré, inspectez la grille arrière et le moteur avec une lampe, et ne gardez pas les cartons vides.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Vitry-sur-Seine (94400) : comment se passe notre visite',
    etapes: [
      { t: 'Le devis sur photo', x: 'Un cliché de l’insecte, de ses déjections (ces petits points noirs dans les angles) ou d’une capsule brune, et nous savons à quelle blatte nous aurons affaire. Le tarif est fixé avant que nous prenions la route : à partir de **120 € TTC** pour un T1 ou un T2, au-delà sur devis gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'L’inspection des cachettes', x: 'Le technicien démonte les caches de plinthes, regarde sous l’évier, derrière la cuisinière, dans le moteur du frigo et les charnières des placards, lampe et miroir en main. Dans les immeubles vitriots, il suit aussi les **coffrages** des canalisations ; en maison, il descend au **sous-sol** et contrôle les siphons.' },
      { t: 'Le traitement adapté', x: 'Base du travail, le **gel appât** professionnel : des gouttes de la taille d’une lentille, placées là où passent les blattes, qui l’emportent ensuite dans leurs abris. Face à une colonie très étendue, le technicien **Certibiocide** ajoute une pulvérisation localisée d’**insecticide professionnel** à action prolongée. Pour les joints et les abords des aliments, la **vapeur sèche** fait le travail sans aucun produit.' },
      { t: 'Le suivi et la garantie', x: 'Les oothèques à l’abri éclosent après le premier passage : c’est pourquoi un contrôle est prévu, selon ce que prévoit le devis, pour finir le travail. **Garantie 1 an** sur les pièces traitées, et une attestation pour votre bailleur, votre syndic ou une inspection sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Vitry-sur-Seine (94400) : cinq situations types',
    cas: [
      { t: 'La cuisine d’un HLM où ils reviennent toujours', x: 'Vous avez essayé les pièges et les bombes, les cafards reviennent quelques semaines plus tard. Dans un immeuble de cette époque, ils peuvent vivre dans le **coffrage** commun aux cuisines superposées. Nous traitons votre logement en profondeur, notons les points de passage et rédigeons un constat que vous adressez au bailleur pour qu’il fasse traiter la colonne entière.' },
      { t: 'Le pavillon du Port-à-l’Anglais et ses gros cafards noirs', x: 'Des cafards sombres et lents au rez-de-chaussée, surtout le soir près de la buanderie : c’est le profil de la **blatte orientale**. Elle monte de la cave ou d’un regard. Traitement de la cave et des pièces d’eau, contrôle des siphons, rebouchage des passages de tuyaux ([le cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Le restaurant ou la boulangerie du centre', x: 'Plonge, fournil, dessous de vitrine réfrigérée : la chaleur des moteurs et l’humidité attirent la blatte germanique. Nous intervenons hors service, mettons en place un plan de lutte avec registre et passages réguliers, et remettons les documents demandés lors d’un contrôle d’hygiène ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le local du personnel d’une entreprise des Ardoines', x: 'Un coin repas avec micro-ondes, une machine à café, des cartons de fournitures empilés : il n’en faut pas plus. Nous traitons la cuisine du personnel et les réserves, conseillons sur le stockage des emballages et proposons un suivi adapté au rythme de l’activité.' },
      { t: 'Des cafards dans la salle de bains, pas dans la cuisine', x: 'Quand on les voit surtout près de la baignoire ou du lavabo, ils ont pu suivre les canalisations depuis un logement voisin ou la colonne d’évacuation. Nous traitons les **trappes de visite**, les joints et le dessous de baignoire, puis vous indiquons quels passages boucher ([cafards dans la salle de bains](/blog/cafards-salle-de-bain-canalisations)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Vitry-sur-Seine : locataire, propriétaire ou bailleur social, qui règle le traitement ?',
    paras: [
      'Seuls 36,5 % des Vitriots possèdent leur logement, d’après Wikipédia : la question du partage des frais entre locataire et bailleur se pose donc dans une bonne partie des logements. Le texte de référence est l’article 6 de la loi du 6 juillet 1989, qui oblige le bailleur à remettre un logement exempt de toute infestation d’espèces nuisibles et parasites. Conséquence pratique : si les blattes étaient déjà là à la remise des clés, ou se montrent dès les premières semaines, la dépense revient normalement au **propriétaire**. Gardez des photos datées et écrivez-lui.',
      'Pendant le bail, si l’infestation reste limitée à votre appartement et vient d’un défaut d’entretien, le traitement est généralement à votre charge. Si plusieurs logements sont touchés, ou si les blattes viennent des **parties communes** (local à ordures, vide-ordures, caves, gaines), le bailleur ou le syndic doit organiser une désinsectisation de l’immeuble. Son coût entre dans les **charges récupérables** sur les locataires (service-public.fr).',
      'Dans les grandes résidences vitriotes, le plus efficace est d’agir à plusieurs : un courrier signé par les voisins d’une même colonne pèse plus qu’une plainte isolée, et un traitement coordonné coûte moins cher qu’une succession d’interventions. Notre attestation décrit les pièces traitées et les passages relevés : elle sert de base à cette demande ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-cafards à Vitry-sur-Seine ?', a: 'Comptez **120 € TTC** au minimum pour un T1 ou un T2. Un F4 de cité, un pavillon avec cave ou une boutique font l’objet d’un devis gratuit, établi à distance d’après vos photos ou votre description ([nos tarifs](/tarifs/cafards)).' },
    { q: 'Pouvez-vous venir en urgence à Vitry, un soir ou un dimanche ?', a: 'Oui. Nous travaillons 7 jours sur 7, en soirée et le week-end, sans majoration. Environ 5 km à vol d’oiseau séparent notre base de Saint-Maurice de Vitry. Pour un commerce, nous calons le passage avant l’ouverture ou après la fermeture.' },
    { q: 'J’habite une cité HLM de Vitry : pourquoi mes voisins ont-ils aussi des cafards ?', a: 'Parce que les cuisines superposées partagent les mêmes colonnes d’eau et les mêmes coffrages, et que la blatte germanique circule par ces passages. Traiter votre appartement élimine le foyer chez vous ; pour éviter son retour, demandez au bailleur de traiter toute la colonne et rebouchez les passages de tuyaux.' },
    { q: 'Ma maison du Port-à-l’Anglais a de gros cafards noirs à la cave : que faire ?', a: 'C’est probablement la **blatte orientale**, qui aime les caves humides et les vieilles canalisations. Faites couler de l’eau dans les siphons de sol, bouchez les trous autour des tuyaux et envoyez-nous une photo : le traitement portera sur la cave, la chaufferie et les pièces d’eau.' },
    { q: 'Traitez-vous les commerces autour de la mairie et le long du T9 ?', a: 'Oui : restaurants, snacks, boulangeries, épiceries. Nous intervenons hors des heures d’ouverture, avec un plan de lutte, un registre des passages et une attestation. Le règlement européen 852/2004 sur l’hygiène des denrées impose aux exploitants des procédures contre les nuisibles.' },
    { q: 'Intervenez-vous dans les entreprises et entrepôts des Ardoines ?', a: 'Oui, pour les cuisines du personnel, les réserves, les quais et les bureaux. Nous adaptons la fréquence des passages à l’activité et remettons un compte rendu après chaque visite. Comme les blattes peuvent arriver avec les livraisons, nous vous conseillons aussi sur la réception des marchandises.' },
    { q: 'Le local poubelles de ma résidence est infesté : qui doit agir ?', a: 'Le gestionnaire de l’immeuble, bailleur ou syndic. Le local à ordures et le vide-ordures sont des parties communes : leur désinsectisation lui revient, et le coût entre dans les charges récupérables. Écrivez-lui avec photos et date ; de votre côté, fermez bien vos sacs.' },
    { q: 'Je viens d’emménager dans un immeuble neuf près de la D5 et j’ai des cafards : comment est-ce possible ?', a: 'Un bâtiment neuf n’est pas une protection. Les blattes arrivent dans les cartons, les meubles d’occasion et l’électroménager, chez vous ou chez un voisin. Si elles étaient là avant votre arrivée, prévenez le propriétaire par écrit. Sinon, traiter vite un petit logement évite que le problème gagne tout l’étage.' },
    { q: 'Les cafards disparaissent-ils en hiver à Vitry ?', a: 'Pas dans un logement chauffé. La blatte germanique cesse presque de se développer sous 15 °C (université Rutgers), mais les appartements restent bien au-dessus toute l’année, surtout avec un chauffage collectif. Un cafard aperçu en janvier signale une colonie active : n’attendez pas le printemps.' },
    { q: 'J’ai une maison au Moulin-Vert : par où entrent les cafards ?', a: 'Par le bas, d’abord : canalisations, siphons de la buanderie ou de la cave, passages de tuyaux. Ils peuvent aussi arriver dans un carton ou un meuble. Gardez le sous-sol rangé, sans cartons humides au sol, et vérifiez les joints autour des évacuations.' },
    { q: 'Comment savoir si c’est une blatte germanique ou une autre bête ?', a: 'La germanique est brun clair, de 13 à 16 mm, avec deux bandes sombres derrière la tête. Ses jeunes, sombres et sans ailes, ressemblent parfois à des punaises ou à des fourmis. Envoyez-nous une photo pour en avoir le cœur net ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Le gel du supermarché n’a rien donné : pourquoi ?', a: 'Trois explications possibles : il a été posé au mauvais endroit, en trop grosses quantités, ou à côté d’un insecticide en bombe qui le rend moins appétent. Les blattes doivent le trouver sur leur trajet, près de leur refuge, et un technicien sait où le placer ([pourquoi le gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Faut-il sortir de chez soi pendant l’intervention ?', a: 'Tout dépend de la méthode. Le gel seul ne demande pas de partir. Une pulvérisation impose en revanche de laisser le logement quelques heures et de bien ventiler au retour ; nous insistons sur ce point en présence d’un bébé, d’une grossesse, d’un oiseau ou d’un chat. Le technicien vous indique le délai exact sur place.' },
    { q: 'Au bout de combien de temps les cafards disparaissent-ils ?', a: 'Selon l’université de Californie, un gel appât demande **7 jours ou plus** pour faire nettement baisser leur nombre. Comptez deux à trois semaines pour un résultat complet, le temps que les jeunes issus des oothèques consomment l’appât à leur tour.' },
    { q: 'Les cafards provoquent-ils des allergies ?', a: 'Oui, c’est même l’un des principaux soucis. Les déjections, les mues et les débris de blattes renferment des **allergènes** qui peuvent aggraver l’asthme, notamment chez les plus jeunes. S’y ajoute la question de l’hygiène : un cafard qui sort du siphon puis traverse le plan de travail dépose ce qu’il a ramassé en chemin.' },
    { q: 'Peut-on traiter les cafards sans insecticide ?', a: 'En partie : la **vapeur sèche** détruit blattes et oothèques dans les recoins accessibles, sans produit. Sur une colonie installée dans un coffrage ou une gaine, elle ne suffit pas toujours ; nous vous disons alors franchement si un gel ou une pulvérisation ciblée devient nécessaire.' },
    { q: 'Que préparer avant votre passage ?', a: 'Videz le dessous de l’évier et les placards bas de la cuisine, rangez les aliments dans des boîtes fermées, dégagez l’accès au frigo et à la cuisinière. N’utilisez ni bombe ni fumigène dans les jours qui précèdent ([fumigène anti-cafard : bonne idée ?](/blog/fumigene-anti-cafard)), et ne lessivez pas les plinthes juste avant.' },
    { q: 'Que couvre la garantie d’un an ?', a: 'Les pièces traitées, pendant douze mois : si les blattes réapparaissent, nous revenons constater et retraiter. Elle suppose d’avoir suivi les consignes (nourriture rangée, pas de bombe sur le gel, passages rebouchés) et de nous prévenir rapidement. L’attestation remise après la visite en fait foi.' },
    { q: 'Intervenez-vous autour de Vitry-sur-Seine ?', a: 'Oui, dans toutes les communes limitrophes : [Ivry-sur-Seine](/cafards/ivry-sur-seine) au nord, [Alfortville](/cafards/alfortville) de l’autre côté du pont du Port-à-l’Anglais, [Choisy-le-Roi](/cafards/choisy-le-roi) et [Thiais](/cafards/thiais) au sud, [Chevilly-Larue](/cafards/chevilly-larue) et [Villejuif](/cafards/villejuif) à l’ouest, ainsi que dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un devis pour des cafards à Vitry ?', a: 'Deux options : un appel au **07 68 07 72 19**, ou un message WhatsApp accompagné d’un cliché (insecte, déjections, capsule d’œufs). À partir de là, nous nommons l’espèce, jugeons de l’étendue du problème et chiffrons l’intervention par écrit, gratuitement et sans obligation de votre part.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    WIKI_VITRY,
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
      titre: 'Traitement des cafards à Vitry-sur-Seine (94400) : ce qu’il faut retenir en 7 points',
      points: [
        '**Tarif vitriot** : dès 120 € TTC pour un T1 ou un T2, devis gratuit sur photo pour une maison, un grand logement ou un commerce ([tarifs](/tarifs/cafards)).',
        '**Deux espèces** : la blatte germanique dans les cuisines des immeubles, la blatte orientale dans les caves et les sous-sols des maisons.',
        '**Chercher avant de traiter** : coffrages, colonnes, moteurs d’électroménager, siphons et locaux à ordures.',
        '**Gel appât** d’abord, **pulvérisation ciblée** pour une forte infestation, **vapeur sèche** sans produit près des aliments.',
        '**Garantie 1 an**, attestation pour le bailleur, le syndic ou l’inspection d’hygiène.',
        '**En HLM** : les parties communes et les colonnes relèvent du bailleur, pas du locataire.',
        '**7j/7**, soirs et week-ends au même prix, y compris en urgence, depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Les données chiffrées de cette page (population, date de construction des logements, biologie des blattes, efficacité du gel) sont tirées de l’Insee, de Wikipédia, de travaux universitaires et de textes officiels, listés en bas de page. La méthode détaillée figure sur notre page [traitement des cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Plus bas, les photos de cuisines prises lors de nos traitements montrent où se cachent les blattes ; pour comprendre ce qui les attire chez vous, lisez [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    methodes: {
      titre: 'Cafards à Vitry-sur-Seine : gel, pulvérisation ciblée ou vapeur, quel traitement choisir ?',
      intro: 'Le studio d’une résidence près de la gare, la cave d’un pavillon du Port-à-l’Anglais et la cuisine d’un restaurant du centre n’appellent pas la même méthode. Le technicien vous explique son choix avant de commencer.',
      items: [
        { t: 'Gel appât professionnel', x: 'Déposé en petits points sur les trajets, il est consommé puis rapporté au refuge, où d’autres blattes s’y contaminent. L’université de Californie le juge plus efficace que les pulvérisations, à condition de ne pas le souiller avec une bombe. C’est notre premier choix en appartement.' },
        { t: 'Pulvérisation ciblée', x: 'Quand les blattes se comptent par dizaines, le produit liquide professionnel, à effet durable, est projeté par un technicien **Certibiocide** au ras des plinthes, dans les fentes et à l’intérieur des coffrages, en évitant toute surface où l’on cuisine. Les quelques survivantes trouvent ensuite le gel sur leur route.' },
        { t: 'Vapeur sèche', x: 'Une vapeur à très haute température et peu humide tue blattes et œufs dans les joints, les rails de tiroirs et derrière la cuisinière, sans produit. Elle convient près des aliments et aux foyers qui veulent limiter les insecticides.' },
        { t: 'Colmatage des passages', x: 'Dans les immeubles d’après-guerre, les trous autour des canalisations sont la porte d’entrée des cafards du voisin. Nous les repérons et vous indiquons comment les fermer (mastic, plaque, mousse adaptée), ou nous les traitons pendant la visite.' },
        { t: 'À éviter avant notre venue', x: 'Bombes et fumigènes repoussent les blattes dans les cloisons et chez les voisins, et contaminent le gel, qui devient moins attractif. Le problème se déplace au lieu de disparaître ([remèdes maison : ce qui marche ou pas](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation pour vos cafards à Vitry',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Un tarif annoncé noir sur blanc avant le rendez-vous (à partir de 120 € TTC en T1 ou T2), puis respecté sur place.' },
        { t: 'Une identification sérieuse', x: 'Germanique ou orientale : nous savons laquelle vous avez avant de choisir le produit et l’endroit où le poser.' },
        { t: 'Une vraie recherche du foyer', x: 'Démontage des caches, lampe, miroir : le technicien trouve les colonies dans les moteurs et les coffrages, là où les produits vendus en magasin n’arrivent pas.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du **Certibiocide**, ils utilisent des produits autorisés, placés hors de portée des enfants et des animaux.' },
        { t: 'Des documents utiles', x: 'Attestation et relevé des passages : de quoi appuyer une demande au bailleur ou au syndic, ou répondre à un contrôle d’hygiène.' },
        { t: 'Une équipe proche', x: 'Depuis Saint-Maurice, nous revenons facilement à Vitry pour un contrôle, du Port-à-l’Anglais au Moulin-Vert.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Vitry : quoi faire, quoi éviter',
      faire: [
        'Mettre **farine, riz, céréales et croquettes** dans des boîtes hermétiques.',
        'Laver la vaisselle et **essuyer l’évier** chaque soir.',
        'Descendre la **poubelle** tous les soirs, sac bien fermé.',
        'Vérifier l’arrière des **appareils d’occasion** récemment installés.',
        'Photographier un **cafard, des crottes ou une oothèque** pour le devis.',
      ],
      eviter: [
        'Pulvériser une **bombe** ou lancer un **fumigène**.',
        'Récurer les plinthes et le dessous d’évier **la veille** du traitement.',
        'Laisser une **gamelle** pleine pendant la nuit.',
        'Transporter un **appareil infesté** dans une autre pièce ou chez un proche.',
        'Compter sur **l’hiver** : le chauffage les garde actives.',
      ],
      note: 'Des cafards jusque dans la chambre ? Voici pourquoi, et ce qu’il faut faire : [cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'À Vitry, le prix dépend de la surface traitée, de l’espèce (germanique ou orientale), du niveau d’infestation et du type de lieu : appartement, pavillon avec sous-sol ou commerce. Il vous est donné avant notre venue.',
    garantie: {
      titre: 'Cafards revenus à Vitry après traitement ? Notre garantie d’un an',
      paras: [
        'Avant de remettre du produit, on comprend pourquoi les cafards sont revenus. Dans les barres et les tours vitriotes, le coupable est fréquemment la **colonne** commune ou l’**appartement d’à côté** ; dans un pavillon, une cave restée ouverte ou une évacuation à sec. Il arrive aussi qu’une capsule ait éclos après notre visite, ou qu’une bombe ait gâché le gel.',
        'La garantie court sur **douze mois** : si des blattes se remontrent dans une pièce que nous avons traitée, nous repassons, faisons le point et recommençons le traitement. Quand le foyer est ailleurs (appartement mitoyen, gaine, local commun), notre compte rendu sert de pièce pour réclamer au gestionnaire une opération sur tout l’immeuble.',
      ],
    },
    pros: {
      titre: 'Commerces, entreprises et bailleurs de Vitry : un suivi anti-cafards',
      intro: 'Restaurants du centre, entreprises des Ardoines, grandes résidences : chaque structure a ses contraintes, et le règlement européen sur l’hygiène des denrées impose aux professionnels de l’alimentation une lutte organisée contre les nuisibles.',
      items: [
        { t: 'Restauration et métiers de bouche', x: 'Cuisines, fournils, réserves : traitement hors service, plan de lutte écrit, registre et attestation pour les contrôles.' },
        { t: 'Entreprises et entrepôts', x: 'Coins repas, vestiaires, zones de réception : contrôle des emballages entrants et passages réguliers selon l’activité.' },
        { t: 'Bailleurs et syndics', x: 'Traitement par colonne ou par bâtiment, locaux à ordures compris, avec un relevé pour chaque logement visité.' },
        { t: 'Foyers et structures d’accueil', x: 'Cuisines collectives et chambres : interventions coordonnées pour ne laisser aucun local infesté entre deux pièces traitées.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement vitriot sans cafards',
      items: [
        { t: 'Couper l’eau', x: 'Une fuite sous l’évier ou un joint de douche abîmé suffit à faire vivre une colonie : réparez, et essuyez les surfaces mouillées le soir.' },
        { t: 'Ranger la nourriture', x: 'Boîtes fermées, miettes ramassées sous le grille-pain et le micro-ondes, gamelles vidées avant la nuit.' },
        { t: 'Fermer les passages', x: 'Trous autour des tuyaux, coffrages disjoints, plinthes décollées : un mastic ou une plaque coupe la route aux blattes de l’immeuble.' },
        { t: 'Se débarrasser des cartons', x: 'Ils retiennent chaleur et humidité, et les blattes trouvent un abri dans leurs plis.' },
        { t: 'Surveiller', x: 'Deux pièges collants, l’un derrière le réfrigérateur, l’autre sous l’évier, révèlent tout de suite un éventuel retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Vitry-sur-Seine (94400) : un exterminateur 7 jours sur 7',
      paras: [
        'Des blattes visibles en pleine journée, une cuisine de restaurant à quelques jours d’une inspection, un appartement où vit un nourrisson ou une personne asthmatique : ces **urgences** passent en priorité dans notre planning, y compris le week-end.',
        'Composez le **07 68 07 72 19**, ou faites-nous parvenir par WhatsApp un cliché de l’insecte : prix et horaire vous sont communiqués dans la foulée. Notre **exterminateur de cafards** traverse la Seine depuis Saint-Maurice, équipé pour poser le gel, pulvériser si besoin et passer la vapeur au cours d’une même visite. Notre **société de désinsectisation** couvre aussi Ivry, Alfortville, Choisy-le-Roi, Thiais, Chevilly-Larue et Villejuif.',
      ],
    },
    mairieNote: 'Blattes dans un hall, un local à ordures ou une cave de résidence vitriote ? Le premier interlocuteur reste le **bailleur** (ou le **syndic** en copropriété), saisi par courrier avec photos. Faute de réaction, quand la salubrité du bâtiment est menacée, le secteur Hygiène et Santé de la ville peut être sollicité.',
  },
}
export default fiche
