import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

// Le Perreux-sur-Marne (94170) : faits tirés de infos_caf.py (geo.api.gouv.fr) et du dossier
// maquettes/outils/derat-blocs/dossiers/le-perreux-sur-marne.txt (Wikipédia). Rédigé le 18/12/2026.
const GEO = geo('94058', 'Le Perreux-sur-Marne')
const WIKI = wiki('Le Perreux-sur-Marne', 'Marne, crue de 1910, logement, Parc du Perreux, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Villas et pavillons avec cave, copropriétés du centre, commerces près de la gare RER E, maisons des quais de la Marne : au Perreux-sur-Marne, les cafards vivent aussi bien au sous-sol qu’à la cuisine. Nous reconnaissons l’espèce, remontons jusqu’au nid, puis adaptons le traitement à la maison ou à l’immeuble.',
  societe: {
    titre: 'Société de désinsectisation au Perreux-sur-Marne (94170) : des caves, des villas et la Marne',
    paras: [
      'Le Perreux-sur-Marne réunit **35 260 habitants** sur **3,96 km²** (Insee), soit près de **8 900 habitants au km²**. La ville, surnommée « la Perle de l’Est parisien », est bordée **à l’est et au sud par la Marne** (d’après Wikipédia). Elle s’est surtout construite après l’arrivée du chemin de fer, au XIXe siècle, quand des Parisiens y ont fait bâtir **pavillons et villas**, notamment sur les terrains bas du sud, proches de la gare. Ce bâti ancien, avec ses **caves** et ses **sous-sols**, oriente directement notre façon de chercher les blattes.',
      'Ici, deux espèces se partagent le terrain. La **blatte germanique**, petite et brun clair, colonise les cuisines des appartements, qui représentent **70 %** des logements de la commune. La **blatte orientale**, grosse et presque noire, remonte des canalisations et des caves humides, que nous contrôlons en priorité dans les maisons proches de l’eau. Notre **société de désinsectisation** commence toujours par trancher entre les deux, parce que l’une se traite à hauteur de plan de travail et l’autre au ras du sol, voire sous la maison.',
      'Nous venons de **Saint-Maurice**, tout près en suivant la Marne, 7 jours sur 7, le soir et le week-end au même prix. Au Perreux, nous intervenons aussi pour d’autres nuisibles : [dératisation au Perreux-sur-Marne](/deratisation/le-perreux-sur-marne), [punaises de lit](/punaises-de-lit/le-perreux-sur-marne), [souris](/souris/le-perreux-sur-marne), [fourmis](/fourmis/le-perreux-sur-marne) et [chenilles processionnaires](/chenilles-processionnaires/le-perreux-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '29,1 %', texte: 'des logements du Perreux-sur-Marne sont des maisons individuelles (d’après Wikipédia, chiffres 2023) : près de trois logements sur dix, où une cave ou un sous-sol peut accueillir la blatte orientale.', source: WIKI },
    { valeur: '8 904 hab/km²', texte: 'au Perreux-sur-Marne (35 260 habitants sur 3,96 km²). Les copropriétés du centre restent denses : dans un immeuble, une colonie de blattes germaniques passe d’un appartement à l’autre par les canalisations.', source: GEO },
    { valeur: '18 à 29 mm', texte: 'la longueur d’une blatte orientale adulte, marron foncé à noire et luisante. Elle ne vole pas, se déplace lentement et préfère les caves, les égouts et les canalisations.', source: WIKI_ORIENTALE },
    { valeur: '30 000', texte: 'blattes : voilà ce qu’une unique femelle germanique peut engendrer en douze mois quand rien ne la freine, d’après l’université de Californie. Autrement dit, quelques cafards repérés à l’automne annoncent une véritable colonie au printemps.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards au Perreux-sur-Marne : des quais au Parc, ce que nous inspectons',
    intro: 'Maisons du **quai de Champagne** face à la Marne, terrains bas du **sud** autrefois inondés, pavillons du **Parc du Perreux**, commerces et copropriétés du **centre**, villas du tournant du siècle : au Perreux, le bâti change d’une rue à l’autre, et les cachettes des blattes avec lui.',
    zones: [
      {
        nom: 'Les quais de la Marne, face à Bry',
        texte: 'Le long du **quai de Champagne** et des berges, entre le pont de Bry et la passerelle, nous demandons d’abord si la maison tournée vers la rivière possède une **cave** ou un sous-sol. Humidité, canalisations anciennes, regards mal fermés : la **blatte orientale** n’a pas de meilleur habitat. Nous commençons l’inspection par le bas, siphons de sol, buanderie et passages de tuyaux, avant de monter vers la cuisine.',
        photo: photoVille('le-perreux-sur-marne', 'maison-quai-de-champagne.jpg', 'Une grande maison ancienne derrière sa grille, quai de Champagne au Perreux-sur-Marne', 'Une maison du **quai de Champagne** : au bord de la Marne, caves et sous-sols humides attirent la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_31_quai_Champagne_-_Le_Perreux-sur-Marne_(FR94)_-_2020-08-25_-_2.jpg'),
      },
      {
        nom: 'Le sud et les terrains bas près du viaduc',
        texte: 'Lors de la crue de 1910, **un quart de la commune** s’est retrouvé sous les eaux pendant plusieurs semaines (d’après Wikipédia), surtout dans les quartiers bâtis sur les terrains bas du sud. Ces secteurs, près du viaduc et de la limite avec Nogent, gardent des sous-sols plus frais et plus humides que le reste de la ville. Une salle d’eau en sous-sol peu utilisée, dont le siphon sèche, suffit à ouvrir la porte aux blattes des égouts.',
        photo: photoVille('le-perreux-sur-marne', 'bords-de-marne-viaduc.jpg', 'Les bords de Marne ombragés au pied du viaduc, au Perreux-sur-Marne', 'Les **bords de Marne au pied du viaduc** : dans les quartiers bas du sud, les sous-sols restent humides, un terrain favorable aux cafards des canalisations.', 'Ruyblas13', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bords_de_Marne_Pont_du_Viaduc_01.jpg'),
      },
      {
        nom: 'Le Parc du Perreux, une centaine de pavillons',
        texte: 'Au cœur de la ville, le **Parc du Perreux** est un lotissement d’une centaine de pavillons, aménagé sur le domaine de l’ancien château, dont il ne reste qu’une aile (d’après Wikipédia). Les maisons y sont spacieuses, avec cuisine, arrière-cuisine, cave et parfois dépendances. Traitée tôt, une infestation peut y rester limitée à une ou deux pièces : nous vérifions toute la maison pour ne laisser aucun foyer secondaire.',
        photo: photoVille('le-perreux-sur-marne', 'avenue-du-chateau.jpg', 'L’avenue du Château bordée de grilles et d’arbres, dans le Parc du Perreux-sur-Marne', 'L’**avenue du Château**, dans le Parc du Perreux : en maison, nous contrôlons la cuisine, la cave et les dépendances.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Ch%C3%A2teau_-_Le_Perreux-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Le centre, les commerces et les copropriétés',
        texte: 'Autour de la mairie, des **anciennes halles** et de la gare **Nogent-Le Perreux** desservie par le RER E, à l’ouest du centre-ville, immeubles et commerces se partagent caves, cours et locaux à poubelles. C’est là que la **blatte germanique** domine : cuisines d’appartements reliées par les colonnes, restaurants et commerces de bouche alimentés chaque jour par des livraisons. Les parties communes se traitent avec le **syndic**, les commerces en dehors des heures d’ouverture.',
        photo: photoVille('le-perreux-sur-marne', 'anciennes-halles.jpg', 'Anciennes halles en brique avec toit de tuiles et lames d’aération au Perreux-sur-Marne', 'Les **anciennes halles** du centre : commerces et copropriétés voisines partagent caves et locaux à déchets, terrain de la blatte germanique.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Anciennes_Halles_March%C3%A9_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_1.jpg'),
      },
      {
        nom: 'Les rues de villas anciennes',
        texte: 'Le Perreux conserve des **villas** de la fin du XIXe et du début du XXe siècle, dont plusieurs de style Art nouveau. Au fil des rénovations, cuisine et salle de bains ont pu y être déplacées. Nous cherchons alors les anciens conduits laissés ouverts, les tuyaux passés dans des cloisons creuses, les planchers percés. Ces vides relient les pièces entre elles, de la cave au premier étage. Nous les repérons pendant l’inspection et vous indiquons lesquels refermer.',
        photo: photoVille('le-perreux-sur-marne', 'villa-art-nouveau.jpg', 'La façade décorée d’une villa Art nouveau au Perreux-sur-Marne', 'Une **villa Art nouveau** : dans le bâti ancien, conduits et cloisons creuses servent de couloirs aux blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Jacques_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier votre cafard au Perreux-sur-Marne : 4 photos de référence',
    intro: 'Au Perreux, la question n’est pas seulement « ai-je des cafards ? » mais « lesquels ? ». Dans une maison avec cave, on pense d’abord à la grosse blatte sombre des canalisations ; dans un appartement du centre, à la petite blatte brun clair. Ces quatre clichés vous orientent ; pour une réponse sûre, photographiez l’intrus et adressez-le-nous par WhatsApp.',
    items: [
      {
        nom: 'La blatte germanique, la blatte des cuisines',
        texte: 'Elle ne dépasse guère **13 à 16 mm** ; sa robe caramel est barrée de **deux traits foncés** juste en arrière de la tête. Dehors, elle ne tient pas : il lui faut la tiédeur d’un logement et un point d’eau, d’où ses repaires favoris : moteur du réfrigérateur, dessous de l’évier, arrière du four, lave-vaisselle. Dans les copropriétés du centre, c’est elle que nous cherchons en premier, et nous la traitons avec un gel appât professionnel.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : brun clair, deux bandes sombres, la blatte des appartements.' },
      },
      {
        nom: 'La blatte orientale, la blatte des sous-sols',
        texte: 'Trapue (**18 à 29 mm**), d’un brun si foncé qu’il paraît noir, vernissée, elle se meut avec lenteur et ne s’envole jamais. On la rencontre dans les **sous-sols**, le **réseau d’égout** et les **descentes d’eaux usées** ; elle s’invite chez vous par un siphon sec, une grille de regard ou le pourtour d’un tuyau. Au Perreux, où 29,1 % des logements sont des maisons, elle mérite plus d’attention que dans une ville faite seulement d’immeubles.',
        photo: { ...PH_ORIENTALE, legende: 'Plusieurs **blattes orientales**, noires à l’âge adulte, rougeâtres plus jeunes : des habituées des caves de maisons.' },
      },
      {
        nom: 'L’oothèque, l’enveloppe des œufs',
        texte: 'C’est un petit coffret brun et dur. Chez la germanique, il mesure **6 mm environ**, renferme **une trentaine d’œufs** et voyage sous le ventre de la mère jusqu’à l’éclosion, qui survient au bout d’**un mois environ**. Chez l’orientale, l’oothèque ne contient que **12 à 18 œufs** et reste abandonnée près d’une source de nourriture, par exemple dans un coin de cave. Dans les deux cas, sa présence prouve que les cafards se reproduisent chez vous.',
        photo: { ...PH_OOTHEQUE, legende: '**Blatte germanique** femelle portant son **oothèque**, véritable coque à œufs.' },
      },
      {
        nom: 'Les jeunes, sombres et sans ailes',
        texte: 'À peine écloses, les petites blattes germaniques font **3 mm environ**, sont **foncées** et n’ont **aucune aile**. La moindre fente leur sert d’abri, derrière une plinthe ou dans une charnière. Si vous en observez de tailles variées, c’est que plusieurs pontes se sont déjà succédé ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : foncées, sans ailes, à peine quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Le Perreux-sur-Marne en pratique : maisons, rivière et copropriétés',
    paras: [
      'Avec **29,1 %** de maisons individuelles et une faible part de logements sociaux (moins de 11 % des résidences principales en 2019, d’après Wikipédia), Le Perreux ressemble peu aux villes de grands ensembles. Pour les cafards, cela veut dire moins de colonnes partagées entre des dizaines de logements, mais davantage de **caves**, de **buanderies** et de **sous-sols**. La lutte commence donc sous la maison, là où la blatte orientale trouve fraîcheur et humidité.',
      'La **Marne** longe la commune sur deux côtés. Les maisons des quais et des terrains bas du sud ont connu des sous-sols inondés ; quand leurs réseaux d’évacuation sont anciens ou ont été remaniés, nous les examinons de près. Une canalisation fissurée, un siphon de sol qui sèche dans une cave où l’on descend peu, une grille de regard mal posée : la blatte orientale n’a pas besoin de plus. Remplir les siphons chaque semaine et boucher les trous autour des tuyaux bloque une bonne partie de ses entrées.',
      'Les **appartements** représentent tout de même 70 % des logements ; en copropriété, l’interlocuteur est alors le syndic. Dans ces immeubles, la blatte germanique passe d’un logement à l’autre par les passages de canalisations et les gaines. Comme le **syndic** gère les parties communes, c’est lui qu’il faut alerter quand plusieurs copropriétaires voient des cafards : un traitement coordonné de l’immeuble évite que les blattes ne fassent le tour des appartements.',
      'Enfin, les cafards voyagent avec les objets. Gare RER E de Nogent-Le Perreux, gares de Neuilly-Plaisance et de Val de Fontenay toutes proches, lignes de bus : la ville est bien reliée, et chaque emménagement est une occasion pour les blattes de voyager. **Cartons**, **électroménager d’occasion**, meubles de cuisine démontés sont les véhicules habituels des blattes germaniques. Inspectez à la lampe l’arrière et le moteur de tout appareil récupéré avant de le brancher.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards au Perreux-sur-Marne (94170) : notre méthode en 4 temps',
    etapes: [
      { t: 'Le chiffrage à distance', x: 'Un cliché de l’insecte, de ses crottes ou d’une capsule d’œufs suffit à distinguer l’espèce des cuisines de celle des caves, et à vous annoncer un montant sans déplacement. Le traitement d’un T1 ou d’un T2 commence à **120 € TTC** ; une maison fait l’objet d’un devis gratuit ([prix d’un traitement cafards](/tarifs/cafards)).' },
      { t: 'L’état des lieux, du sous-sol à la cuisine', x: 'Dans une maison, le technicien commence par la cave, la buanderie et les siphons, puis remonte vers la cuisine et les salles d’eau. Dans un appartement, il inspecte l’arrière des appareils, le dessous de l’évier, les charnières et les plinthes, ainsi que les passages de canalisations vers les voisins.' },
      { t: 'Le traitement ciblé', x: 'Contre la blatte germanique, le **gel appât** est posé en points discrets sur ses trajets. Contre la blatte orientale, ou sur une infestation importante, un technicien **Certibiocide** applique un **insecticide professionnel** dans les fentes, les pieds de murs et les passages de tuyaux. Joints et abords des denrées reçoivent, eux, un passage de **vapeur sèche**, sans produit.' },
      { t: 'Contrôle, attestation, garantie', x: 'Des jeunes continueront de naître après notre départ, protégés jusque-là par leur coque : le devis fixe les conditions du contrôle destiné à les éliminer. Un rapport écrit vous est remis pour le propriétaire, le syndic ou l’inspecteur, et chaque pièce traitée bénéficie d’**un an de garantie**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards au Perreux-sur-Marne (94170) : cinq situations types',
    cas: [
      { t: 'La grosse blatte noire dans la cave d’une maison des quais', x: 'Elle apparaît le soir au sous-sol ou dans la buanderie, puis un jour dans la cuisine. Taille, couleur et lieu orientent vers une **blatte orientale** venue des canalisations, ce que la photo confirme. Nous traitons la cave, les pieds de murs et les pièces d’eau, puis faisons le tour des siphons et des regards à fermer ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'L’appartement d’une copropriété du centre', x: 'Quelques petites blattes brun clair autour de l’évier, qui reviennent malgré le ménage. Elles arrivent par le passage des canalisations depuis un logement voisin. Nous traitons au gel, repérons les passages à colmater et vous remettons un rapport écrit, à faire suivre au **syndic** pour qu’il programme un traitement de l’immeuble.' },
      { t: 'La cuisine d’une villa rénovée', x: 'Les cafards semblent sortir des murs : en réalité, ils circulent dans une cloison creuse ou un ancien conduit laissé ouvert lors des travaux. Nous trouvons l’accès, traitons le vide et vous indiquons comment le refermer pour couper la route aux blattes.' },
      { t: 'Le restaurant ou le commerce de bouche', x: 'Chaleur des fours, humidité de la plonge, livraisons quotidiennes : une cuisine professionnelle réunit tout ce qu’aiment les blattes. Nous travaillons pendant la fermeture, revenons selon un calendrier défini et alimentons le cahier de suivi exigé lors des inspections, car le règlement (CE) 852/2004 oblige l’exploitant à maîtriser les nuisibles ([organiser la lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Des cafards jusque dans la chambre', x: 'Quand les blattes s’éloignent de la cuisine, la colonie a déjà grandi ou suit une gaine qui traverse le logement. Nous cherchons la source de chaleur et d’eau la plus proche (salle d’eau, radiateur, appareil électrique) et traitons toutes les pièces concernées ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards au Perreux-sur-Marne : propriétaire, locataire ou syndic, qui paie ?',
    paras: [
      'Si vous habitez la maison dont vous êtes propriétaire, la réponse tient en une ligne : le traitement est à la charge du **propriétaire occupant**. Pour une location, c’est différent : la loi de 1989 sur les rapports locatifs (article 6) exige un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Lorsque les blattes étaient déjà là quand vous êtes entré, le bailleur doit en principe payer : prévenez-le par écrit, avec des photos datées.',
      'Au fil du bail, une invasion cantonnée à votre appartement et liée à la façon dont il est occupé reste généralement à votre charge. Si elle touche plusieurs appartements ou les **parties communes** d’une copropriété (caves, local à poubelles, gaines), c’est au **syndic** de faire intervenir une entreprise. Selon service-public.fr, ce que coûte la désinsectisation des parties communes peut ensuite être réclamé aux locataires au titre des **charges**.',
      'Dans les petites copropriétés du Perreux, une discussion entre voisins peut suffire à lancer un traitement commun, plus cohérent et plus durable que des interventions isolées. Le rapport que nous laissons, avec la liste des pièces traitées et des accès repérés, sert de pièce justificative pour l’assemblée générale ou pour le syndic ([nuisibles en location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte le traitement des cafards au Perreux-sur-Marne ?', a: 'Pour un T1 ou un T2, la facture commence à **120 € TTC**. Pour une maison, un grand appartement ou un commerce, nous établissons un devis gratuit, sur photo ou par téléphone, que vous recevez avant notre venue ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Intervenez-vous en urgence au Perreux, le soir ou le week-end ?', a: 'Oui, tous les jours de la semaine, soirées et week-ends compris, sans supplément. Notre base de Saint-Maurice est proche, en longeant la Marne. Les restaurants sont traités en dehors du service, tôt le matin ou tard le soir.' },
    { q: 'J’ai une maison avec cave près de la Marne : pourquoi des cafards noirs ?', a: 'Parce que la **blatte orientale** aime les sous-sols frais et humides, et circule dans les égouts et les canalisations. Une cave proche de la rivière, avec un siphon de sol qui sèche ou un regard mal fermé, lui offre une entrée facile. Le traitement porte sur la cave et les pièces d’eau, avec fermeture des accès.' },
    { q: 'Ma maison est dans un quartier bas du sud, inondé en 1910 : est-ce un facteur ?', a: 'Indirectement. Un sous-sol humide et un réseau d’évacuation ancien favorisent la blatte orientale, et ces secteurs bas ont été inondés par le passé. Surveillez les siphons des pièces peu utilisées, faites vérifier les canalisations fissurées et bouchez les passages autour des tuyaux.' },
    { q: 'J’habite le Parc du Perreux : un traitement de maison est-il compliqué ?', a: 'Non. Le technicien inspecte toute la maison, de la cave aux étages, et traite toutes les pièces touchées. Dans un pavillon, une infestation prise à temps se concentre sur la cuisine ou le sous-sol, ce qui permet un traitement ciblé : agissez dès les premiers cafards.' },
    { q: 'Ma copropriété du centre a des cafards dans plusieurs appartements : que faire ?', a: 'Prévenir le **syndic** par écrit, idéalement à plusieurs copropriétaires, avec photos. Il peut commander un traitement de l’immeuble, parties communes comprises. Traiter un seul appartement pendant que les voisins restent infestés ne tient pas : les blattes reviennent par les canalisations.' },
    { q: 'Ma villa a été rénovée et les cafards semblent sortir des murs : est-ce possible ?', a: 'Oui. Les rénovations laissent parfois des cloisons creuses, des anciens conduits ou des planchers percés pour le passage des tuyaux. Ces vides relient les pièces et abritent les blattes. Nous les repérons, les traitons et vous indiquons comment les refermer.' },
    { q: 'Traitez-vous les restaurants et commerces du centre du Perreux ?', a: 'Oui. Plan de lutte rédigé, cahier de passages tenu à jour, justificatif prêt pour l’inspection sanitaire : ce dossier vous aide à répondre au règlement (CE) 852/2004, qui impose aux professionnels de l’alimentation de maîtriser les nuisibles. La cadence des visites suit votre volume d’activité.' },
    { q: 'Les cafards peuvent-ils venir des bords de Marne ou de l’île des Loups ?', a: 'La blatte germanique, non : elle vit uniquement dans les bâtiments. La blatte orientale circule par les égouts et les réseaux enterrés, et peut donc entrer dans les maisons proches de l’eau par les sous-sols. Ce ne sont pas les berges elles-mêmes qui posent problème, mais les accès laissés ouverts au niveau des caves.' },
    { q: 'Quelle différence entre le petit cafard brun clair et le gros cafard noir ?', a: 'Le premier, couleur caramel et marqué de deux traits noirs, mesure 13 à 16 mm : c’est la **blatte germanique**, hôte des cuisines. Le second, sombre et long de 18 à 29 mm, est la **blatte orientale**, qui loge au sous-sol. On combat l’une surtout à l’appât, l’autre en s’attaquant à la cave ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Faut-il quitter la maison pendant l’intervention ?', a: 'Pas pour un traitement au gel : vous pouvez rester. Si nous pulvérisons un insecticide, sortez le temps indiqué par le technicien (quelques heures, selon le produit), puis ouvrez grand les fenêtres en rentrant. Nous sommes plus prudents encore en présence d’un nourrisson, d’une femme enceinte, d’un chat ou d’un aquarium.' },
    { q: 'Combien de jours avant d’en être débarrassé ?', a: 'Une bonne semaine au minimum pour une baisse sensible avec un appât, d’après l’université de Californie, et quelques semaines pour terminer. Si des blattes se montrent encore au début, pas d’inquiétude : elles viennent manger le gel, puis meurent cachées.' },
    { q: 'Puis-je utiliser un fumigène avant votre passage ?', a: 'Non, c’est contre-productif. Un fumigène ou une bombe chasse les blattes vers les murs et les pièces voisines, et un gel imprégné d’insecticide n’attire plus les cafards. Si vous en avez déjà utilisé, dites-le au technicien ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Une capsule brune traîne dans un coin de ma cave : de quoi s’agit-il ?', a: 'Probablement une **oothèque**, l’étui des œufs de cafard. Dans une cave, on pense d’abord à celle de la blatte orientale, déposée près de la nourriture et garnie de 12 à 18 œufs. Photographiez-la, jetez-la dans un sac fermé et contactez-nous ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).' },
    { q: 'Les cafards sont-ils un problème pour la santé ?', a: 'Ils passent des égouts et des poubelles au plan de travail, en laissant derrière eux des souillures. Surtout, leurs excréments et leurs mues libèrent des **allergènes** reconnus pour aggraver l’asthme, chez l’enfant en particulier. Dans une maison où vit un enfant asthmatique, il ne faut pas laisser une colonie s’installer.' },
    { q: 'Proposez-vous un traitement sans insecticide ?', a: 'Oui, la **vapeur sèche** détruit blattes et oothèques au contact, dans les joints, sous l’évier ou derrière la cuisinière, sans aucun produit. Elle atteint mal une colonie retranchée dans une cave encombrée ou une cloison creuse : dans ce cas, le technicien la combine avec un appât ou un insecticide localisé.' },
    { q: 'Comment préparer ma maison avant votre venue ?', a: 'Dégagez l’accès à la cave, à la buanderie et au dessous de l’évier, rangez les aliments dans des boîtes fermées et évitez de laver les plinthes à grande eau juste avant. N’appliquez aucun produit dans les jours qui précèdent, et notez les endroits où vous avez vu des cafards.' },
    { q: 'Que couvre votre garantie ?', a: 'Un an, pour chaque pièce traitée. Si des blattes se remontrent dans ce délai, un technicien repasse, cherche la cause et refait le traitement. En contrepartie, nous vous demandons de garder les siphons pleins, la nourriture fermée, de ne rien pulvériser sur le gel et de nous appeler dès les premiers signes.' },
    { q: 'Allez-vous aussi dans les communes qui bordent Le Perreux ?', a: 'Oui, en particulier à [Nogent-sur-Marne](/cafards/nogent-sur-marne), [Fontenay-sous-Bois](/cafards/fontenay-sous-bois), [Bry-sur-Marne](/cafards/bry-sur-marne) et [Champigny-sur-Marne](/cafards/champigny-sur-marne), de l’autre côté de la Marne, et dans le reste du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Que faut-il envoyer pour un devis cafards au Perreux-sur-Marne ?', a: 'Le plus rapide : une photo sur WhatsApp, même floue, d’une blatte, de ses petites crottes noires ou d’une capsule d’œufs. Vous pouvez aussi téléphoner au **07 68 07 72 19**. Nous vous répondons avec l’espèce probable et un prix écrit, gratuitement et sans obligation de nous confier le travail.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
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
      titre: 'Traitement des cafards au Perreux-sur-Marne (94170) : l’essentiel',
      points: [
        '**Tarif** : 120 € TTC minimum pour un T1 ou un T2, chiffrage offert pour une maison ou une boutique ([nos prix](/tarifs/cafards)).',
        '**Deux espèces** : blatte germanique dans les cuisines des appartements, blatte orientale dans les caves et sous-sols des maisons.',
        '**Du bas vers le haut** : en maison, l’inspection commence par la cave, la buanderie et les siphons.',
        '**Gel appât**, **insecticide en pulvérisation ciblée** ou **vapeur sèche**, selon l’espèce et l’ampleur.',
        '**Un an de garantie**, rapport écrit pour le propriétaire, le syndic ou l’inspection.',
        '**En copropriété**, caves, gaines et local à poubelles relèvent du syndic.',
        '**Chaque jour de la semaine**, soirées et dimanches sans supplément, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Taille des blattes, nombre d’œufs, délai d’action du gel : nos chiffres proviennent de sources publiques (universités, Wikipédia, textes officiels). Pour aller plus loin, lisez [cafards dans la salle de bains et les canalisations](/blog/cafards-salle-de-bain-canalisations) et notre page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Des photos de cuisines prises après nos traitements figurent plus bas. Vous hésitez sur l’identité de la bestiole ? Voyez [ces insectes que l’on confond avec des cafards](/blog/insectes-qui-ressemblent-aux-cafards) et [bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Gel, insecticide ou vapeur : quel traitement des cafards au Perreux-sur-Marne ?',
      intro: 'Une cave de maison au bord de la Marne, une cuisine de copropriété et l’arrière-cuisine d’un restaurant du centre réclament chacune leur propre stratégie. Le technicien vous l’expose avant de commencer.',
      items: [
        { t: 'Le gel appât professionnel', x: 'Quelques points de gel sur les chemins des blattes : elles s’en régalent, rentrent au nid, y meurent et empoisonnent leurs voisines. Pour l’université de Californie, cette méthode bat la pulvérisation face à la blatte germanique ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'L’insecticide en pulvérisation ciblée', x: 'Indispensable contre la blatte orientale dans une cave ou sur une infestation importante. Un technicien **Certibiocide** l’applique dans les fissures, les pieds de murs, les passages de tuyaux et les gaines, jamais sur les surfaces alimentaires.' },
        { t: 'La vapeur sèche', x: 'Brûlante et presque sèche, elle tue sur place insectes et coques d’œufs, sans aucun produit. Elle convient aux joints de carrelage, au dessous des éviers, à l’arrière des appareils et aux abords des aliments.' },
        { t: 'Le colmatage des accès', x: 'Siphons secs, grilles de regard, pourtours de canalisations, conduits restés ouverts dans les villas rénovées : fermer ces passages est indispensable pour que le traitement tienne. Nous les relevons et vous expliquons comment les boucher.' },
        { t: 'Ce qu’il vaut mieux éviter', x: 'Bombes, fumigènes et remèdes maison : ils déplacent les blattes ou agissent trop lentement, sans toucher les œufs. Ils retardent le vrai traitement plus qu’ils ne l’aident ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Les atouts de notre société de désinsectisation au Perreux',
      items: [
        { t: 'Un prix annoncé d’avance', x: 'Le montant est fixé à distance, sur photo : 120 € TTC pour démarrer sur un T1 ou un T2, devis offert pour le reste.' },
        { t: 'La bonne blatte identifiée', x: 'Petite blatte des cuisines ou grosse blatte des caves : savoir à qui l’on a affaire détermine où et comment traiter.' },
        { t: 'Une inspection complète', x: 'De la cave aux étages pour une maison, des appareils aux canalisations pour un appartement : nous cherchons tous les foyers.' },
        { t: 'Un savoir-faire encadré', x: 'Chaque technicien détient le **Certibiocide** ; il n’emploie que des produits autorisés en France et les place là où ni un enfant ni un chien ne peut les atteindre.' },
        { t: 'Une attestation détaillée', x: 'Pièces traitées, points d’entrée relevés : un document utile pour un propriétaire, un syndic ou un contrôle sanitaire.' },
        { t: 'Une équipe voisine', x: 'Depuis Saint-Maurice, nous connaissons les maisons des quais comme les copropriétés du centre, et revenons facilement en contrôle.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue au Perreux-sur-Marne : les bons réflexes',
      faire: [
        'Ranger **céréales, sucre, pâtes et croquettes** dans des boîtes hermétiques.',
        'Verser de l’eau dans les **siphons** de la cave et des pièces peu utilisées.',
        'Ne laisser **aucune vaisselle sale** ni miettes pendant la nuit.',
        'Sortir la **poubelle** chaque soir, sac fermé.',
        'Prendre en photo l’**insecte** ou ses traces, utile pour le devis.',
      ],
      eviter: [
        'Vaporiser une **bombe** ou allumer un **fumigène**, qui éparpille la colonie.',
        'Récurer les plinthes et le meuble sous évier **à la veille** de l’intervention.',
        'Stocker des **cartons** à la cave ou au garage.',
        'Déplacer un **appareil** infesté vers une autre pièce.',
        'Penser que **l’hiver** suffira : les maisons et appartements chauffés restent accueillants.',
      ],
      note: 'D’où viennent les blattes d’un appartement ? Réponses dans [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Au Perreux-sur-Marne, nous chiffrons selon la superficie, les pièces atteintes (sous-sol compris), le type de blatte et l’intensité de l’infestation. Le prix vous parvient par écrit, avant la moindre intervention.',
    garantie: {
      titre: 'Les cafards reviennent au Perreux-sur-Marne ? Ce que prévoit notre garantie',
      paras: [
        'Une réapparition a toujours une cause. Dans une maison, nous vérifions trois points : un **siphon** qui s’est asséché, un passage de canalisation resté ouvert ou des oothèques écloses après le traitement. En copropriété, il s’agit plutôt d’un **appartement voisin** ou des parties communes non traités.',
        'Douze mois durant, nous revenons dès qu’une blatte se remontre dans une pièce traitée, pour comprendre et retraiter. Si l’origine se trouve dans l’immeuble, notre constat écrit vous aide à obtenir du **syndic** un traitement de l’ensemble.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces et copropriétés du Perreux : un suivi contre les cafards',
      intro: 'Restaurateurs et commerçants de bouche doivent démontrer, au titre du règlement (CE) 852/2004, qu’ils tiennent les nuisibles en échec. Nous mettons ce dispositif sur pied avec vous, à votre rythme.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Laboratoire, plonge, stockage et groupes froids traités hors service, cahier de suivi tenu pour l’inspecteur.' },
        { t: 'Boutiques alimentaires', x: 'Fournils, rayons frais, arrière-boutiques : inspection des cartons à réception, appâts près des moteurs et des fours, passages programmés toute l’année.' },
        { t: 'Syndics et copropriétés', x: 'Traitement des caves, gaines et locaux à poubelles, coordonné avec les appartements touchés, et compte rendu par logement.' },
        { t: 'Établissements recevant du public', x: 'Cuisines collectives, offices et locaux techniques traités en dehors des heures d’ouverture, avec attestation.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder les cafards loin de votre maison au Perreux',
      items: [
        { t: 'Les siphons', x: 'Remplissez chaque semaine les siphons de la cave, de la buanderie et des salles d’eau peu utilisées : un siphon plein est un bouchon pour la blatte orientale.' },
        { t: 'Les canalisations', x: 'Faites reprendre les tuyaux fissurés, posez des grilles fines sur les regards et bouchez le pourtour des canalisations au mastic.' },
        { t: 'La nourriture', x: 'Boîtes fermées, gamelles rangées le soir, plaques de cuisson et dessous d’appareils nettoyés.' },
        { t: 'Les cartons et le stockage', x: 'Évitez d’entasser cartons et vieux journaux à la cave : chaleur, humidité et abris idéaux pour les blattes.' },
        { t: 'La surveillance', x: 'Un piège collant au sous-sol et un sous l’évier : au moindre retour, vous le voyez tout de suite.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards au Perreux-sur-Marne (94170) : notre société de désinsectisation arrive vite',
      paras: [
        'Cafards qui sortent à la lumière, restaurant à la veille d’une inspection, nourrisson à la maison : ce sont des **urgences**, que nous faisons passer en tête, dimanche compris.',
        'Envoyez un cliché sur WhatsApp ou téléphonez au **07 68 07 72 19** : tarif et rendez-vous vous sont donnés aussitôt. Notre **exterminateur de cafards** quitte Saint-Maurice équipé pour toutes les situations (gel, pulvérisateur, vapeur sèche) : le traitement commence dès son arrivée, sans second rendez-vous pour le matériel.',
      ],
    },
    mairieNote: 'Au Perreux-sur-Marne, le premier interlocuteur pour une cave ou un local à poubelles infesté reste le **syndic**, ou le propriétaire pour un logement loué : écrivez-lui en gardant une copie. Si la situation traîne et menace l’hygiène de l’immeuble, la mairie peut être alertée, puisqu’elle veille à la salubrité sur son territoire.',
  },
}
export default fiche
