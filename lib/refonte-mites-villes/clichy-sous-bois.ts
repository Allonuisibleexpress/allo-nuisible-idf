// Mites à Clichy-sous-Bois (25/12/2026). Angle : le froid. Dans la ville dont le parc garde la butte d’une ancienne glacière, ce que le congélateur fait aux larves, combien de temps, pour quoi, et là où il ne remplace pas un traitement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/clichy-sous-bois.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'
const GEO = geo('93014', 'Clichy-sous-Bois')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Quatre jours au congélateur pour un sachet de graines, deux semaines pour une écharpe de laine : le froid est une arme sérieuse contre les mites, à condition de compter juste. À Clichy-sous-Bois, dont le parc de la mairie garde une ancienne glacière, nous vous disons ce qu’il règle, et nous traitons ce qu’il ne peut pas atteindre.',
  societe: {
    titre: 'Société de désinsectisation à Clichy-sous-Bois (93390) : le froid contre les mites, et ses limites',
    paras: [
      'Dans le parc de la mairie, une butte couverte de feuilles signale une **glacière**, ancêtre de nos congélateurs. Le principe reste d’actualité. Une basse température, tenue assez longtemps, vient à bout des larves cachées dans un petit objet, sans produit et sans abîmer la fibre. Encore faut-il que l’objet entre dans l’appareil, que l’emballage soit étanche et que le délai soit respecté. Un placard de cuisine, une plinthe ou une moquette ne se congèlent pas.',
      'C’est là que commence notre métier. La **mite alimentaire** quitte ses provisions pour se métamorphoser dans un angle de mur ; la **mite des vêtements** laisse des larves sous un tapis ou dans une couture. Pour ces cachettes, il faut une recherche, un aspirateur, parfois de la vapeur, parfois un insecticide posé dans une fente. Notre **société de désinsectisation** associe ces moyens au froid, chacun à sa place.',
      'La commune réunit **29 354 habitants** sur **3,96 km²**, dont 110 hectares de bois. Nos techniciens **Certibiocide** la rejoignent depuis Saint-Maurice, tous les jours, sans majoration de soirée ni de week-end. Précision utile : si vos visiteurs sont de grosses guêpes venues de la lisière, le bon dossier est celui des [nids de guêpes à Clichy-sous-Bois](/destruction-nid-guepes/clichy-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '−18 °C, 4 jours', texte: 'la règle pour un petit sac de graines ou de farine suspect, selon l’université du Kentucky.', source: UKY_612 },
    { valeur: '2 semaines', texte: 'au minimum entre −18 et −20 °C pour un textile sous sac étanche : le lainage réclame plus de patience que le paquet de semoule.', source: EH_FROID },
    { valeur: '7 412 hab./km²', texte: 'à Clichy-sous-Bois, où 29 354 personnes vivent sur 3,96 km² en partie boisés : les logements se concentrent, les cuisines aussi.', source: GEO },
    { valeur: '77,1 %', texte: 'des logements clichois sont des appartements : le congélateur y est rarement assez grand pour toute une penderie.', source: wiki('Clichy-sous-Bois', 'évolution du parc de logements') },
  ],
  quartiers: {
    titre: 'Mites à Clichy-sous-Bois : ce que le froid résout dans chaque quartier, et le reste',
    intro: 'La ville est bâtie sur une colline de gypse, entre forêt, coteau et plateau. Grandes résidences d’un côté, maisons de l’autre : la place disponible, le chauffage et les réserves changent, donc la manière de traiter aussi.',
    zones: [
      {
        nom: 'La mairie, son parc et le cœur ancien',
        texte: 'L’hôtel de ville occupe un château de brique, avec une **orangerie** du XVIIIe siècle et une glacière dans le parc. Les quelques maisons de bourg des environs ont des caves et des murs de pierre. Une cave fraîche n’est pas un congélateur : à quelques degrés au-dessus de zéro, les larves d’un tapis de laine ne sont pas éliminées. Si vous y remisez un textile, nous vérifions son état et l’envers du rouleau avant de décider.',
        photo: photoVille('clichy-sous-bois', 'glaciere-butte-feuilles.jpg', 'Butte de terre couverte de feuilles mortes et de jeunes pousses dans le parc de la mairie de Clichy-sous-Bois', 'La butte de la **glacière**, dans le parc de la mairie : le froid contre les mites demande un vrai −18 °C, pas la fraîcheur d’une cave.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Glaci%C3%A8re_Parc_Mairie_-_Clichy-sous-Bois_(FR93)_-_2025-09-26_-_5.jpg'),
      },
      {
        nom: 'Le Chêne-Pointu et le Bas-Clichy',
        texte: 'Ces grandes copropriétés datent des années 1960. Un appartement chauffé y offre, janvier compris, les **20 °C** environ dont le papillon de la mite alimentaire a besoin pour naître. Le froid du dehors n’y change rien : l’hiver s’arrête à la fenêtre. Nous travaillons donc à l’intérieur, sachet après sachet, puis dans les rainures du meuble et le long du plafond, là où les larves ont pu filer leur cocon.',
        photo: photoVille('clichy-sous-bois', 'tourelle-rocaille-8-mai.jpg', 'Tourelle de pierres poreuses envahie de verdure sur une placette entourée d’immeubles, allée du 8-Mai-1945 à Clichy-sous-Bois', 'Une **tourelle de rocaille** au milieu des immeubles : derrière les façades, une cuisine chauffée laisse la mite alimentaire se reproduire en plein hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tourelle_All%C3%A9e_8_Mai_1945_-_Clichy-sous-Bois_(FR93)_-_2025-09-26_-_1.jpg'),
      },
      {
        nom: 'Le Haut-Clichy, le long du T4',
        texte: 'Le **tram-train T4** relie les quartiers hauts au reste du département. Dans les tours et les barres, un congélateur sert d’abord aux repas : y loger trois manteaux pendant quinze jours relève de l’exploit. Réservez-le aux petites pièces, bonnet, gants, étole. Pour le reste de la penderie, le lavage, le nettoyage à sec et la vapeur prennent le relais, et nous traitons les plinthes et le sol du placard.',
        photo: photoVille('clichy-sous-bois', 'tramway.jpg', 'Une rame du tram-train T4 à Clichy-sous-Bois', 'Le **T4** à Clichy-sous-Bois : en appartement, le congélateur sauve un bonnet, pas toute une penderie infestée par les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rame_SNCF_Class_U_53700_Ligne_4_Tramway_pr%C3%A8s_Station_Romain_Rolland_-_Clichy_Bois_-_2020-08-22_-_3.jpg'),
      },
      {
        nom: 'La Forestière, le Bois du Temple et les lisières',
        texte: 'Ici, la **forêt de Bondy** touche presque les logements. Un oiseau peut nicher sous un toit ou dans un coffre de volet, et un nid délaissé contient assez de plumes pour nourrir des larves de lainages. Une nuit de gel n’assainit pas un nid. Nous le cherchons si les trous se concentrent dans une pièce d’angle ou sous les combles, et nous traitons le passage une fois le nid retiré.',
        photo: photoVille('clichy-sous-bois', 'foret-bondy.jpg', 'Une allée de la forêt régionale de Bondy à Clichy-sous-Bois en automne', 'Une allée de la **forêt régionale de Bondy** en automne : un nid vide sous un toit de lisière peut approvisionner les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_R%C3%A9gionale_Bondy_-_Clichy-sous-Bois_(FR93)_-_2020-12-12_-_6.jpg'),
      },
      {
        nom: 'Les maisons du coteau et de la Dhuis',
        texte: 'Environ un logement sur cinq est une maison. La **promenade de la Dhuis** longe des jardins, et un jardin peut aller de pair avec un sac de graines, un bac de croquettes, un garage. Un garage reste froid l’hiver, sans atteindre pour autant une température utile, et il se réchauffe au printemps. Un sac infesté doit être jeté ou, s’il est petit et seulement suspect, congelé comme il se doit. Le local, lui, se contrôle avec un technicien.',
        photo: photoVille('clichy-sous-bois', 'promenade-dhuis.jpg', 'Le chemin sablé de la promenade de la Dhuis à Clichy-sous-Bois, entre des bas-côtés tondus et des haies', 'La **promenade de la Dhuis** : dans un garage de pavillon, l’hiver ralentit peut-être les mites, mais il ne les élimine pas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Dhuis_-_Clichy-sous-Bois_(FR93)_-_2024-09-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À congeler, à laver ou à traiter ? D’abord, reconnaître la mite de Clichy-sous-Bois',
    intro: 'La durée de froid n’est pas la même pour un aliment et pour un lainage. Tout commence donc par le nom de l’insecte. Voici les deux espèces, une trouvaille de placard et un dégât typique.',
    items: [
      {
        nom: 'La mite des provisions, dite pyrale',
        texte: 'Elle se repose ailes pliées, avec un avant **gris clair** et un arrière couleur de **cuivre**. Vous la croiserez au-dessus d’un plan de travail. Ses larves aiment les **farines grossières**, les graines, les fruits secs, le chocolat. Pour un petit paquet que vous tenez à conserver, retenez quatre jours à −18 °C. Un paquet déjà voilé de soie, lui, prend le chemin de la poubelle.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale** au repos : si elle vole chez vous, congelez le doute, jetez le certain et cherchez le foyer.' },
      },
      {
        nom: 'La trouvaille du fond de placard',
        texte: 'Un papillon desséché, sans que l’on sache depuis quand. Il a pu sortir d’un cocon ancien ou d’un sachet encore actif. La différence se lit dans les grains : **fils**, amas, petite chenille **pâle ou rosée**. Si vous voyez une larve bouger, le froid de l’appareil ne concerne que ce paquet. Les autres larves, celles qui rampent déjà vers le plafond, relèvent du traitement de la pièce.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : elle ne dit pas la date, mais elle dit dans quel placard ouvrir les sachets.' },
      },
      {
        nom: 'La mite des lainages',
        texte: 'Dorée, menue, **sept à dix millimètres**, elle file vers l’ombre. Ses larves se développent au mieux vers **28 °C**, une chaleur que l’on approche derrière un radiateur. Voilà pourquoi un tapis contre une source de chaleur mérite d’être soulevé en premier. Pour une écharpe ou un gilet, deux semaines de congélation sous sac fermé donnent un bon résultat ; pour un canapé, non.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : la chaleur lui profite, un vrai froid prolongé la condamne.' },
      },
      {
        nom: 'Le lainage à trier : sauver ou laisser',
        texte: 'Étalez la pièce à la lumière. Des trous épars, des **étuis** accrochés, des **crottes assorties à la teinte** : l’attaque est réelle, mais l’objet peut encore être sauvé. Au froid, au lavage ou au pressing, puis à la reprise. Des peaux **poilues** et aucune soie orientent vers l’anthrène. Le froid s’applique avec la même rigueur, mais la recherche se fait ailleurs.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu attaqué** : quelques trous n’empêchent pas de le sauver, à condition d’atteindre aussi les larves restées dans la pièce.' },
      },
    ],
  },
  local: {
    titre: 'Froid du dehors, froid du congélateur : ce qui marche contre les mites à Clichy-sous-Bois',
    paras: [
      'L’idée paraît bonne : étendre la couverture sur le balcon une nuit de gel. Mais les recommandations sérieuses parlent d’un froid **constant**, entre **−18 et −20 °C**, pendant **deux semaines au moins**. Une nuit francilienne n’offre ni l’un ni l’autre. L’objet ressort le matin avec ses larves, et il a parfois croisé le palier au passage. Le balcon sert à aérer, pas à traiter.',
      'Le congélateur ménager, lui, convient aux petits volumes. Trois conditions : un **sac étanche**, un appareil réellement réglé à −18 °C, un calendrier respecté. On inscrit la date sur le sac et l’on n’ouvre pas pour vérifier. À la sortie, on attend que l’ensemble soit revenu à la température de la pièce avant de défaire le nœud. Pour des denrées, quatre jours ; pour des lainages, quatorze ou davantage.',
      'Ce que le froid ne fait pas : il ne protège pas pour la suite. Un pull assaini puis reposé sur une étagère infestée se fait reprendre. Une farine congelée puis remise dans un placard où courent des larves aussi. Il faut donc que la **pièce** soit traitée pendant que les objets sont au froid. C’est le bon ordre, et c’est celui que nous suivons.',
      'Dernier point, souterrain celui-là. Clichy-sous-Bois a grandi vite, entre les années 1950 et 1970, avec de grands immeubles dotés de caves. Un tapis de laine roulé en bas depuis des années peut servir de réserve à des larves qui n’ont ni froid ni lumière. Avant d’acheter un second congélateur, descendez voir. Une seule pièce de ce genre, retirée et traitée, change davantage la situation que dix pulls congelés.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Clichy-sous-Bois (93390) : où le froid intervient dans nos quatre étapes',
    etapes: [
      { t: 'Décider ce qui passe au froid', x: 'Sur photo ou au téléphone, nous distinguons déjà les objets à congeler, à laver, à jeter et la pièce à traiter. Le prix est fixé dans la foulée : **dès 120 € TTC** pour une pièce, devis pour davantage ou pour un professionnel ([prix du traitement](/tarifs/mites)).' },
      { t: 'Vider sans disperser', x: 'Le technicien fait passer chaque objet du placard au sac, sans l’épousseter. Les sachets de denrées d’un côté, les étoffes de l’autre. Il examine au passage plafond, rainures, plinthes et dessous de tapis pour trouver où vivent les larves.' },
      { t: 'Traiter la pièce pendant que les objets refroidissent', x: 'Aspiration minutieuse, **vapeur sèche** sur ce qui la tolère, puis, si la dispersion le justifie, **insecticide** dans les seules fentes. Aliments, vêtements et draps n’en reçoivent pas. Les textiles fragiles sont orientés vers le **froid**.' },
      { t: 'Remettre en place et surveiller', x: 'Les objets reviennent quand leur délai est écoulé, dans un meuble assaini. Un **piège à phéromones** compte les mâles qui restent. L’attestation est jointe, la **garantie** court douze mois.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Clichy-sous-Bois (93390) : cinq dilemmes types, froid ou pas froid ?',
    cas: [
      { t: 'Le bonnet en laine et l’écharpe assortie', x: 'Froid, sans hésiter. Deux petites pièces entrent dans un tiroir de congélateur. Dans ce cas type, nous conseillons de les y mettre dès la découverte, puis de regarder la patère, le carton à chapeaux et le sol du placard : l’écharpe oubliée est un point de départ classique.' },
      { t: 'Le sac de dix kilos de riz', x: 'Trop gros pour refroidir vite à cœur, et trop cher pour le jeter sans regarder. Imaginons qu’il présente des fils en surface : il est perdu. S’il est net, il se répartit en bocaux fermés et se surveille. Le meuble qui l’abritait est aspiré et traité.' },
      { t: 'Le tapis du salon', x: 'Pas de congélateur à cette taille. Une moquette ou un tapis se traite sur place : aspiration des deux faces, vapeur si la matière l’accepte, insecticide limité à la plinthe. Le meuble qui couvre un bord est déplacé, car les larves aiment les marges où personne ne marche.' },
      { t: 'Le manteau de fourrure hérité', x: 'Matière rare, volume moyen, valeur sentimentale. Le froid est la voie la plus douce si un appareil assez grand est disponible ; un professionnel du nettoyage est l’autre option. Notre rôle est d’assainir l’armoire et de dire si la pièce vaut la dépense.' },
      { t: 'La réserve d’une épicerie', x: 'Un commerçant pourrait être tenté de congeler tout un rayon. Peu réaliste. Nous séparons les lots atteints, traitons les fentes, contrôlons les cartons proches, puis posons des pièges. La congélation reste possible pour quelques références coûteuses.' },
    ],
  },
  quiPaie: {
    titre: 'À Clichy-sous-Bois, qui prend en charge le traitement des mites ?',
    paras: [
      'Un occupant qui a rapporté un paquet infesté ou laissé un lainage se faire attaquer supporte en principe l’intervention, qu’il soit locataire ou propriétaire. Avec un prix qui démarre à 120 € TTC, l’enjeu est surtout de ne pas attendre que la seconde pièce soit touchée.',
      'Le propriétaire est concerné quand l’infestation précède la location. La remise d’un logement **sans espèces nuisibles ni parasites** est une obligation tirée de l’article 6 de la loi de juillet 1989, et le caractère décent du logement en dépend aussi. Un état des lieux d’entrée qui mentionne des papillons ou des cocons, photos comprises, vaut mieux qu’une longue discussion.',
      'Pour les caves collectives, les couloirs et les locaux communs des grandes résidences, le gestionnaire ou le **syndic** décide. La réglementation range la désinsectisation de ces parties parmi les dépenses que le bailleur peut répercuter. Un tapis abandonné dans une cave commune mérite un signalement écrit : [notre guide sur la prise en charge](/blog/nuisibles-location-copropriete-qui-paie) indique comment procéder.',
    ],
  },
  faq: [
    { q: 'Le congélateur tue-t-il vraiment les larves de mites ?', a: 'Oui, si le froid et la durée y sont. Quatre jours à −18 °C pour un petit sachet de denrées, au moins deux semaines entre −18 et −20 °C pour un textile en sac étanche. En dessous de ces durées, vous n’avez aucune certitude.' },
    { q: 'Et le freezer de mon réfrigérateur ?', a: 'Vérifiez sa température : un petit compartiment intégré n’atteint pas toujours −18 °C. Sans thermomètre, ne vous y fiez pas pour un vêtement de valeur. Un lavage à chaud ou un nettoyage à sec sera plus sûr, si l’étiquette le permet.' },
    { q: 'Puis-je laisser mes pulls une nuit sur le balcon en janvier ?', a: 'Cela les aère, sans plus. Les températures de nos hivers ne descendent pas assez bas ni assez longtemps. Vous risquez surtout de les rentrer avec leurs larves et de croire l’affaire réglée.' },
    { q: 'Quel est le tarif d’un traitement anti-mites à Clichy-sous-Bois ?', a: 'Il débute à **120 € TTC** pour la cuisine ou la penderie. Un appartement entier, une maison ou un commerce sont chiffrés par devis, gratuitement et avant tout engagement. Les détails sont sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Mon immeuble du Chêne-Pointu est chauffé collectivement : l’hiver arrête-t-il les mites ?', a: 'Non. Le papillon alimentaire naît dès que le logement tient environ 20 °C, quelle que soit la saison. La baisse que vous observez parfois tient plutôt au cycle de l’insecte qu’au calendrier.' },
    { q: 'La forêt de Bondy est-elle responsable des petits papillons de mon salon ?', a: 'Un papillon des bois peut entrer par une fenêtre ouverte. Mais des ailes grises et cuivrées, vues plusieurs soirs de suite près de la cuisine, désignent une mite alimentaire née chez vous. Une photo nette lève le doute.' },
    { q: 'J’ai une cave au Bas-Clichy : puis-je y garder un tapis de laine ?', a: 'C’est le scénario à éviter. Un vieux tapis entreposé en cave est cité par l’université du Kentucky comme source d’infestation. Si vous n’avez pas le choix, nettoyez-le, emballez-le hermétiquement et contrôlez-le régulièrement.' },
    { q: 'Intervenez-vous dans les résidences de la Forestière et du Bois du Temple ?', a: 'Oui, dans tous les quartiers, à la demande d’un occupant comme d’un gestionnaire. Pour plusieurs logements d’un même bâtiment, une visite groupée est préférable : elle évite que les papillons passent d’une cuisine traitée à une cuisine oubliée.' },
    { q: 'Mon pavillon a un garage glacial en hiver : les croquettes y sont-elles à l’abri ?', a: 'Pas complètement. Un garage frais n’est pas un congélateur, et il remonte en température dès les beaux jours. Versez les croquettes dans un bac hermétique et regardez au fond avant de le remplir de nouveau.' },
    { q: 'Comment emballer un lainage avant de le congeler ?', a: 'Propre et sec, dans un sac plastique épais, fermé hermétiquement. Notez la date dessus. Ne tassez pas plusieurs grosses pièces ensemble. Après les deux semaines, laissez le tout revenir à la température de la pièce, sac toujours clos.' },
    { q: 'Faut-il congeler tous les aliments après une infestation ?', a: 'Non. Les conserves et les bocaux qui ferment bien n’ont pas besoin d’être touchés. Les paquets visiblement atteints se jettent. Le froid s’adresse à l’entre-deux : le petit sachet encore propre qui se trouvait juste à côté.' },
    { q: 'Que mangent exactement les mites de placard ?', a: 'Du sec : farines, semoule, pâtes, légumes secs, noix, fruits séchés, cacao, chocolat, café, thé, épices, lait en poudre, croquettes et graines. Une composition florale séchée peut aussi leur convenir. Le contenu du réfrigérateur ne les concerne pas.' },
    { q: 'Que mangent les larves de la penderie ?', a: 'De la laine, de la soie, de la fourrure, des plumes, du feutre, du cuir. Elles commencent par les endroits marqués par la transpiration. Une housse fermée ne les gêne que si le vêtement a été nettoyé avant d’y entrer.' },
    { q: 'La vapeur est-elle plus efficace que le froid ?', a: 'Elles ne servent pas au même endroit. La vapeur sèche agit sur une étagère, un tapis, un joint, en quelques passages. Le froid agit au cœur d’un objet que la chaleur abîmerait. Un traitement complet emploie les deux quand la situation le demande.' },
    { q: 'Quand un insecticide devient-il nécessaire ?', a: 'Lorsque les larves sont éparpillées dans des fentes que ni l’aspirateur ni la vapeur n’atteignent. Le technicien l’applique alors par points, loin des denrées et des étoffes. Il vous précise les précautions à suivre dans la pièce.' },
    { q: 'Un placard en cèdre ou des boules blanches font-ils l’affaire ?', a: 'Non. Le cèdre a rarement l’effet promis, note l’université du Kentucky. Les boules anciennes peuvent contenir du paradichlorobenzène, un biocide que l’Union européenne n’autorise plus depuis 2008. Ni l’un ni les autres n’atteignent un foyer installé.' },
    { q: 'Les mites sont-elles dangereuses pour un nourrisson ?', a: 'Ni piqûre ni maladie connue, mais une allergie reste possible avec l’espèce des lainages. Éloignez les textiles infestés de la chambre et jetez un lait en poudre où vous voyez des fils.' },
    { q: 'Les pièges collants font-ils baisser l’infestation ?', a: 'Très peu : ils ne prennent que des mâles. Nous les posons pour lire la tendance, semaine après semaine. Zéro capture pendant un long moment est une bonne nouvelle ; une courbe qui remonte est un motif pour nous rappeler.' },
    { q: 'Allez-vous aussi à Montfermeil, au Raincy ou à Livry-Gargan ?', a: 'Oui. Nos pages détaillent les [mites à Montfermeil](/mites/montfermeil), au [Raincy](/mites/le-raincy), à [Livry-Gargan](/mites/livry-gargan), à [Gagny](/mites/gagny) et à [Coubron](/mites/coubron). La présentation générale se trouve sur [service mites](/services/mites).' },
    { q: 'Que préparer avant de vous appeler ?', a: 'Une photo, la liste des pièces concernées, et la taille des objets à sauver : c’est elle qui dit si le congélateur suffira. Joignez-nous au **07 68 07 72 19** ou sur WhatsApp, le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Clichy-sous-Bois', 'relief, espaces boisés, quartiers, logement, urbanisation'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Clichy-sous-Bois (93390) : ce qu’il faut retenir',
      points: [
        '**Froid, denrées** : −18 °C, 4 jours, petit sachet seulement.',
        '**Froid, lainages** : de −18 à −20 °C, 2 semaines au moins, sac étanche.',
        '**Hors du congélateur** : placards, plinthes, tapis et plafonds demandent un traitement sur place.',
        '**Une source à trouver** : paquet, nid, tapis de cave, couverture oubliée.',
        '**Prix de départ** : 120 € TTC, puis devis gratuit ([voir les tarifs](/tarifs/mites)).',
        '**Protection des affaires** : aucun insecticide sur la nourriture, le linge ou le lit.',
        '**Urgence** : appel possible 7j/7, soirs compris ; garantie d’un an.',
      ],
    },
    barometre: 'Les températures et durées de cette page sont celles d’une université et d’un organisme de conservation du patrimoine, référencés en bas. Compléments : [mites de cuisine, origine et cycle](/blog/mites-alimentaires-cuisine) et [mites de penderie, traitement et prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant de congeler, vérifiez que c’est bien une mite : [notre outil d’identification](/identifier-nuisible) montre les insectes de la maison côte à côte.',
    methodes: {
      titre: 'Froid, chaleur, aspiration, produit : à chaque objet son traitement anti-mites',
      intro: 'Demandez-vous d’abord si l’objet se déplace. S’il tient dans un sac, plusieurs voies s’ouvrent. S’il est fixé au mur ou au sol, c’est à nous de venir à lui.',
      items: [
        { t: 'Ce qui se congèle', x: 'Petits lainages, soie, fourrure, peluches garnies, sachets suspects. Emballage étanche, délai plein, retour lent à température ambiante. Le procédé n’ajoute aucun produit à l’objet.' },
        { t: 'Ce qui se lave', x: 'Un lavage à chaud ou un sèche-linge convient aux textiles robustes. Le nettoyage à sec prend en charge les autres. Suivez l’étiquette, elle prime sur nos conseils.' },
        { t: 'Ce qui s’aspire', x: 'Étagères percées, gonds, tiroirs, bas de mur, lisières de moquette. L’appareil enlève ce que l’on voit et une bonne part de ce que l’on ne voit pas. Le sac est ensuite jeté dehors.' },
        { t: 'Ce qui passe à la vapeur', x: 'Joints, bois peint, tapis solides, assises de fauteuil. La vapeur sèche apporte la chaleur sans détremper. Une matière sensible est exclue d’office.' },
        { t: 'Ce qui reçoit un insecticide', x: 'Des fentes, et rien que des fentes. Le produit professionnel est choisi et dosé par un titulaire du Certibiocide, quand les autres voies ne suffisent plus.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société apporte de plus qu’un congélateur contre vos mites',
      items: [
        { t: 'La recherche du point de départ', x: 'Le froid traite l’objet que vous lui confiez. Nous trouvons celui que vous n’aviez pas soupçonné.' },
        { t: 'Le traitement de la pièce', x: 'Rainures, plafond, sol, dos de meuble : tout ce qui n’entre dans aucun tiroir est pris en charge.' },
        { t: 'Un conseil par matière', x: 'Laine bouillie, soie, plume, cuir : nous indiquons ce que chacune supporte avant que vous ne preniez un risque.' },
        { t: 'Un budget lisible', x: 'Départ à 120 € TTC, devis pour le reste, aucun supplément pour un samedi ou une soirée.' },
        { t: 'Une venue sobre', x: 'Le véhicule peut rester sans marquage si vous le demandez. Vos voisins n’ont pas à connaître la raison du passage.' },
        { t: 'Un an derrière vous', x: 'La garantie couvre douze mois. Une attestation indique ce qui a été traité, où et contre quel insecte.' },
      ],
    },
    attente: {
      titre: 'Avant le technicien : les gestes froids et les faux bons plans à Clichy-sous-Bois',
      faire: [
        'Contrôler que le congélateur affiche bien **−18 °C**.',
        'Congeler les **petites pièces** de laine, datées et en sac étanche.',
        'Fermer les **sachets douteux** et les séparer des bocaux intacts.',
        'Photographier la **larve** ou la soie avant de congeler l’objet.',
        'Rouler un tapis atteint dans un **film fermé** sans le promener dans le logement.',
      ],
      eviter: [
        'Sortir l’objet au bout de **deux jours** parce que l’on a besoin de place.',
        'Compter sur le **balcon**, la cave ou le garage pour faire le travail.',
        'Glisser un lainage **sans emballage** à côté des aliments.',
        'Remettre un pull assaini dans une **armoire non traitée**.',
        'Employer un **aérosol** près des denrées en attendant.',
      ],
      note: 'Des peaux velues, pas un fil, et toujours des trous ? Vous avez peut-être affaire à [un anthrène](/blog/anthrenes-origine-traitement), amateur des mêmes armoires.',
    },
    tarifsIntro: 'À Clichy-sous-Bois, le tarif dépend de ce qu’il reste à faire une fois les petits objets mis au froid : une cuisine, une penderie, plusieurs pièces ou une cave.',
    garantie: {
      titre: 'Après le froid et le traitement : que couvre la garantie d’un an ?',
      paras: [
        'Les semaines qui suivent sont une période d’observation. Un cocon ancien peut encore libérer son papillon, c’est prévu. Gardez les lainages au froid jusqu’à la date inscrite sur le sac, même si plus rien ne vole : raccourcir le délai serait dommage.',
        'Passé ce temps, une larve ou un trou frais doivent nous être signalés. Nous revenons examiner la pièce et complétons le traitement si besoin, sur une durée de **douze mois**. La garantie s’appuie sur deux habitudes simples de votre côté : des denrées enfermées, des lainages propres avant rangement.',
      ],
    },
    pros: {
      titre: 'Commerces, cuisines et résidences de Clichy-sous-Bois : les mites côté professionnel',
      intro: 'Le froid positif d’un frigo de restaurant ne protège pas la réserve sèche voisine. Pour chaque activité, nous établissons un devis et un compte rendu daté.',
      items: [
        { t: 'Restauration', x: 'Contrôle des sacs de farine, de riz et d’épices, traitement des interstices de la réserve, surveillance par pièges. Le texte de référence est le règlement (CE) n° 852/2004.' },
        { t: 'Commerces alimentaires', x: 'Un lot voilé se retire, ses voisins s’ouvrent. Les produits de valeur en petite quantité peuvent passer au froid ; le rayon, lui, se nettoie et se traite.' },
        { t: 'Bailleurs et syndics', x: 'Caves, locaux communs, logements vacants : inspection, retrait des textiles abandonnés avec votre accord, traitement et attestation par bâtiment.' },
        { t: 'Établissements d’accueil', x: 'Couvertures, tapis d’éveil en laine, costumes de scène : nous trions par matière et intervenons quand les salles sont vides.' },
      ],
    },
    prevention: {
      titre: 'Garder l’avantage après l’élimination des mites : cinq usages du froid et du bocal',
      items: [
        { t: 'Le passage préventif des graines', x: 'Un petit sac de graines pour oiseaux peut séjourner quatre jours au congélateur avant de rejoindre son bidon.' },
        { t: 'Le lainage d’occasion', x: 'Un pull chiné commence par un lavage adapté ou deux semaines au froid. L’armoire vient ensuite.' },
        { t: 'Le bocal pour tout le reste', x: 'Farine, pois chiches, amandes : un couvercle étanche fait chaque jour ce que le froid ne fait qu’une fois.' },
        { t: 'Le tri de fin d’hiver', x: 'Au moment de remiser les manteaux, un nettoyage puis une housse fermée. Pas l’inverse.' },
        { t: 'La cave en dernier recours', x: 'Si un textile doit y descendre, qu’il soit propre, emballé, étiqueté et revu de temps en temps.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Clichy-sous-Bois (93390) : quand le délai du congélateur est trop long',
      paras: [
        'Deux semaines de froid, c’est parfait pour une étole. C’est trop pour une cuisine où des larves descendent sur le plan de travail, ou pour une réserve qui doit ouvrir demain. L’**urgence** appelle un traitement sur place, et nous la prenons en charge en semaine, le week-end et les jours fériés.',
        'Votre **exterminateur** se joint au **07 68 07 72 19** ou par WhatsApp. Il vous indique quoi placer au froid sans attendre, vous annonce un prix et réserve votre passage à Clichy-sous-Bois.',
      ],
    },
    mairieNote: 'La **mairie** de Clichy-sous-Bois ne traite pas les armoires ni les placards privés. Pour une cave collective, écrivez au **syndic** ou au **bailleur** ; pour un habitat dégradé qui entretient des insectes, le service communal d’hygiène peut être saisi.',
  },
}

export default fiche
